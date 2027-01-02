import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://sockznshoes.github.io",
  "https://corconacademy.pages.dev",
  "http://localhost:8000",
  "http://127.0.0.1:8000"
]);
const requestCounts = new Map<string, { count: number; resetAt: number }>();

function headers(origin: string) {
  return {
    "Access-Control-Allow-Origin": allowedOrigins.has(origin) ? origin : "https://sockznshoes.github.io",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
    "Content-Type": "application/json"
  };
}
function respond(body: unknown, origin: string, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: headers(origin) });
}
function fail(message: string, origin: string, status = 400) {
  return respond({ error: message }, origin, status);
}
function publishableKey(): string | null {
  const raw = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (raw) {
    try {
      const map = JSON.parse(raw);
      if (typeof map?.default === "string") return map.default;
    } catch {
      console.error("[corcon-learning-intelligence] Supabase publishable-key map could not be parsed.");
    }
  }
  return Deno.env.get("SUPABASE_ANON_KEY") || null;
}
function clean(value: unknown, max: number): string {
  return String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}
function permittedByRateLimit(userId: string): boolean {
  const now = Date.now();
  const existing = requestCounts.get(userId);
  if (!existing || existing.resetAt <= now) {
    requestCounts.set(userId, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (existing.count >= 4) return false;
  existing.count += 1;
  return true;
}
function normalizeLessons(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  if (input.schemaVersion !== 1 || !Array.isArray(input.lessons) || input.lessons.length > 20) return null;
  const ids = new Set<string>();
  const lessons = [];
  for (const raw of input.lessons) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const item = raw as Record<string, unknown>;
    const id = clean(item.lessonId, 90);
    const responses = Number(item.responses);
    const attempts = Number(item.attempts);
    const accuracy = Number(item.accuracy);
    if (!/^[a-z0-9-]{2,90}$/i.test(id) || ids.has(id) ||
        !Number.isInteger(responses) || responses < 0 || responses > 500 ||
        !Number.isInteger(attempts) || attempts < 0 || attempts > 100 ||
        !Number.isFinite(accuracy) || accuracy < 0 || accuracy > 100) return null;
    ids.add(id);
    const recent = item.recentAccuracy === null || item.recentAccuracy === undefined ? null : Number(item.recentAccuracy);
    const trend = item.trend === null || item.trend === undefined ? null : Number(item.trend);
    lessons.push({
      lessonId: id,
      title: clean(item.title, 140),
      course: clean(item.course, 140),
      subject: clean(item.subject, 80),
      level: clean(item.level, 40),
      attempts,
      responses,
      accuracy,
      recentAccuracy: recent !== null && Number.isFinite(recent) ? Math.max(0, Math.min(100, recent)) : null,
      trend: trend !== null && Number.isFinite(trend) ? Math.max(-100, Math.min(100, trend)) : null,
      status: ["priority", "strengthen", "early-signal", "improving", "steady"].includes(String(item.status)) ? String(item.status) : "early-signal",
      missedConcepts: Array.isArray(item.missedConcepts) ? item.missedConcepts.slice(0, 4).map(value => clean(value, 70)).filter(Boolean) : []
    });
  }
  return lessons;
}
function extractText(payload: Record<string, unknown>): string {
  if (typeof payload.output_text === "string" && payload.output_text.trim()) return payload.output_text;
  const output = Array.isArray(payload.output) ? payload.output : [];
  for (const item of output) {
    if (!item || typeof item !== "object") continue;
    const content = (item as Record<string, unknown>).content;
    if (!Array.isArray(content)) continue;
    for (const part of content) {
      if (part && typeof part === "object" && (part as Record<string, unknown>).type === "output_text") {
        const text = (part as Record<string, unknown>).text;
        if (typeof text === "string" && text.trim()) return text;
      }
    }
  }
  return "";
}

const outputSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    overview: { type: "string" },
    strengths: { type: "array", items: { type: "string" } },
    recommendations: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          lesson_id: { type: "string" },
          action: { type: "string", enum: ["lesson_review", "vocabulary_practice", "focused_exam", "video_review", "spaced_review"] },
          minutes: { type: "integer" },
          reason: { type: "string" },
          steps: { type: "string" }
        },
        required: ["lesson_id", "action", "minutes", "reason", "steps"]
      }
    }
  },
  required: ["overview", "strengths", "recommendations"]
};

Deno.serve(async request => {
  const origin = request.headers.get("Origin") || "";
  if (request.method === "OPTIONS") return new Response("ok", { headers: headers(origin) });
  if (request.method !== "POST") return fail("Method not allowed.", origin, 405);
  if (!allowedOrigins.has(origin)) return fail("This CorCon origin is not permitted.", origin, 403);

  const authorization = request.headers.get("Authorization") || "";
  if (!authorization.startsWith("Bearer ")) return fail("A signed-in Independent Learner account is required.", origin, 401);
  if (Deno.env.get("CORCON_LEARNING_AI_ENABLED") !== "true" ||
      Deno.env.get("CORCON_LEARNING_AI_GUARDIAN_PERMISSION_CONFIRMED") !== "true" ||
      Deno.env.get("CORCON_LEARNING_AI_DATA_RETENTION_REVIEWED") !== "true") {
    return fail("Generative AI coaching has not completed the required adult-operator permission and data-retention review. Your adaptive recommendations remain available.", origin, 503);
  }

  const url = Deno.env.get("SUPABASE_URL");
  const key = publishableKey();
  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!url || !key || !apiKey) {
    console.error("[corcon-learning-intelligence] Secure service configuration is incomplete.");
    return fail("The secure AI service is not fully configured. Adaptive recommendations remain available.", origin, 503);
  }

  const userClient = createClient(url, key, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
  const { data: authData, error: authError } = await userClient.auth.getUser();
  const actor = authData?.user;
  if (authError || !actor) return fail("Your sign-in session could not be verified.", origin, 401);

  const checks = await Promise.all([
    userClient.from("user_roles").select("role").eq("user_id", actor.id).maybeSingle(),
    userClient.from("user_learning_profiles").select("learning_mode").eq("user_id", actor.id).maybeSingle()
  ]);
  if (checks[0].error || checks[1].error) {
    return fail("CorCon could not verify the Independent Learner workspace.", origin, 503);
  }
  if (String(checks[0].data?.role || "").toLowerCase() !== "student" ||
      checks[1].data?.learning_mode !== "individual") {
    return fail("The Secretary is available only in the Independent Learner workspace.", origin, 403);
  }
  if (!permittedByRateLimit(actor.id)) return fail("The AI coach has reached its short-term request limit. Try again later.", origin, 429);

  try {
    const raw = await request.text();
    if (raw.length > 18_000) return fail("The assessment summary is too large to process.", origin, 413);
    const body = JSON.parse(raw);
    const lessons = normalizeLessons(body?.snapshot);
    if (!lessons || lessons.length === 0) return fail("A valid assessment summary is required before generating a plan.", origin, 400);
    const allowedIds = new Set(lessons.map(item => item.lessonId));
    const summary = {
      assessmentCounts: body.snapshot.assessmentCounts || {},
      lessons
    };
    const instructions = [
      "You are The Secretary, CorCon Academy’s academic study-planning assistant for an Independent Learner studying psychology and neuroscience.",
      "Create a supportive, age-appropriate, practical study plan from the assessment summary.",
      "Treat scores as limited evidence about performance on these practice items, never as intelligence, potential, diagnosis, predicted grades, or fixed ability.",
      "Do not shame, rank, pressure, or label the learner. Explain uncertainty when evidence is sparse.",
      "Only recommend lesson_id values in the supplied lessons array. Do not invent lessons, links, resources, or scores.",
      "Use missedConcepts only as possible review topics. Never infer personal, health, family, or identity information.",
      "Recommend two to four short actions when evidence allows. Select an action from the supplied action list and give clear next steps.",
      "Return JSON that follows the supplied schema exactly."
    ].join(" ");
    const model = Deno.env.get("CORCON_LEARNING_AI_MODEL") || "gpt-6.1-terra";
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + apiKey },
      body: JSON.stringify({
        model,
        store: false,
        max_output_tokens: 1100,
        reasoning: { effort: "low" },
        input: [
          { role: "system", content: [{ type: "input_text", text: instructions }] },
          { role: "user", content: [{ type: "input_text", text: JSON.stringify(summary) }] }
        ],
        text: {
          format: {
            type: "json_schema",
            name: "corcon_learning_plan",
            strict: true,
            schema: outputSchema
          }
        }
      }),
      signal: AbortSignal.timeout(25_000)
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error("[corcon-learning-intelligence] Model request failed.", response.status, detail.slice(0, 350));
      return fail("The AI coach could not complete this request. Your adaptive plan is still available.", origin, 502);
    }
    const payload = await response.json();
    if (payload?.status === "incomplete" || payload?.incomplete_details) {
      return fail("The AI study plan was incomplete. Try again later.", origin, 502);
    }
    const rawPlan = extractText(payload);
    if (!rawPlan) return fail("The AI coach did not return a usable study plan.", origin, 502);
    const plan = JSON.parse(rawPlan) as {
      overview?: unknown;
      strengths?: unknown[];
      recommendations?: Array<Record<string, unknown>>;
    };
    if (typeof plan.overview !== "string" || !Array.isArray(plan.strengths) || !Array.isArray(plan.recommendations)) {
      return fail("The AI coach returned an incomplete study plan.", origin, 502);
    }
    const recommendations = plan.recommendations.slice(0, 4).filter((item: Record<string, unknown>) =>
      item && allowedIds.has(String(item.lesson_id)) &&
      ["lesson_review", "vocabulary_practice", "focused_exam", "video_review", "spaced_review"].includes(String(item.action)) &&
      Number.isInteger(item.minutes) && Number(item.minutes) >= 5 && Number(item.minutes) <= 30
    ).map((item: Record<string, unknown>) => ({
      lesson_id: String(item.lesson_id),
      action: String(item.action),
      minutes: Number(item.minutes),
      reason: clean(item.reason, 360),
      steps: clean(item.steps, 500)
    }));
    if (!recommendations.length) return fail("The AI coach did not return recommendations tied to your studied lessons.", origin, 502);
    return respond({
      plan: {
        overview: clean(plan.overview, 700),
        strengths: plan.strengths.slice(0, 3).map((value: unknown) => clean(value, 240)),
        recommendations
      },
      model
    }, origin);
  } catch (error) {
    console.error("[corcon-learning-intelligence] Request failed.", error instanceof Error ? error.message : "Unknown error");
    return fail("The AI coach is temporarily unavailable. Your adaptive plan is still available.", origin, 502);
  }
});
