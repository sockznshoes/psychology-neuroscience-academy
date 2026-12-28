import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json"
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: corsHeaders });

const fail = (message: string, status = 400) => json({ error: message }, status);

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

Deno.serve(async request => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (request.method !== "POST") return fail("Method not allowed.", 405);

  const authorization = request.headers.get("Authorization") || "";
  if (!authorization.startsWith("Bearer ")) return fail("A signed-in session is required.", 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const readKey = (keyMapName: string, legacyName: string): string | null => {
    const keyMapRaw = Deno.env.get(keyMapName);
    if (keyMapRaw) {
      try {
        const keyMap = JSON.parse(keyMapRaw);
        const defaultKey = keyMap && typeof keyMap.default === "string"
          ? keyMap.default
          : null;
        if (defaultKey) return defaultKey;
        console.error("[corcon-admin] The default key is missing from:", keyMapName);
      } catch {
        console.error("[corcon-admin] Could not parse Supabase key map:", keyMapName);
      }
    }

    // Legacy variables are retained only as a compatibility fallback.
    return Deno.env.get(legacyName) || null;
  };

  const anonKey = readKey("SUPABASE_PUBLISHABLE_KEYS", "SUPABASE_ANON_KEY");
  const serviceRoleKey = readKey("SUPABASE_SECRET_KEYS", "SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    console.error("[corcon-admin] Required Supabase function secrets are missing.");
    return fail("The secure administration service is not configured yet.", 503);
  }

  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
  // New sb_secret keys must be sent in the apikey header only.
  // supabase-js normally mirrors its key into Authorization, so remove that
  // header for server-admin requests and let Supabase authorize via apikey.
  const serviceFetch: typeof fetch = (input, init = {}) => {
    const headers = new Headers(init.headers);
    headers.delete("Authorization");
    return fetch(input, { ...init, headers });
  };

  const serviceClient = createClient(supabaseUrl, serviceRoleKey, {
    global: { fetch: serviceFetch },
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });

  const { data: authData, error: authError } = await userClient.auth.getUser();
  const actor = authData?.user;
  if (authError || !actor) return fail("Your sign-in session could not be verified.", 401);

  let parsedBody: unknown;
  try {
    parsedBody = await request.json();
  } catch {
    return fail("Request body must be valid JSON.");
  }

  if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
    return fail("Request body must be an object.");
  }

  const body = parsedBody as Record<string, unknown>;
  const action = String(body.action || "");

  if (action === "get_my_teacher_application") {
    const { data, error } = await serviceClient
      .from("teacher_applications")
      .select("id,display_name,institution,subject_areas,application_note,status,created_at,reviewed_at")
      .eq("user_id", actor.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) {
      console.error("[corcon-admin] Own teacher application lookup failed:", error.message);
      return fail("Your teacher application status could not be loaded.", 500);
    }
    return json({ application: data || null });
  }

  if (action === "submit_teacher_application") {
    const { data: applicantRole, error: applicantRoleError } = await serviceClient
      .from("user_roles").select("role").eq("user_id", actor.id).maybeSingle();
    if (applicantRoleError) return fail("Your account role could not be checked.", 500);
    if (String(applicantRole?.role || "").toLowerCase() !== "student") {
      return fail("Only student accounts may submit a teacher application.", 403);
    }
    const displayName = String(body.display_name || "").trim();
    const institution = String(body.institution || "").trim();
    const applicationNote = String(body.application_note || "").trim();
    const rawSubjectAreas = Array.isArray(body.subject_areas)
      ? body.subject_areas as unknown[]
      : [];
    const subjectAreas = rawSubjectAreas
      .map((value: unknown) => String(value).trim())
      .filter(value => value.length > 0)
      .slice(0, 12);

    if (displayName.length < 2 || displayName.length > 120) {
      return fail("Enter a name between 2 and 120 characters.");
    }
    if (institution.length > 180 || applicationNote.length > 3000) {
      return fail("One of the application fields is too long.");
    }
    if (subjectAreas.some((value: string) => value.length > 80)) {
      return fail("A subject area is too long.");
    }

    const { data, error } = await serviceClient
      .from("teacher_applications")
      .insert({
        user_id: actor.id,
        display_name: displayName,
        institution,
        subject_areas: subjectAreas,
        application_note: applicationNote
      })
      .select("id,status,created_at")
      .single();

    if (error) {
      if (error.code === "23505") return fail("You already have a pending teacher application.", 409);
      console.error("[corcon-admin] Teacher application insert failed:", error.message);
      return fail("Your teacher application could not be saved.", 500);
    }
    return json({ application: data });
  }

  const { data: actorRole, error: actorRoleError } = await serviceClient
    .from("user_roles")
    .select("role")
    .eq("user_id", actor.id)
    .maybeSingle();

  if (actorRoleError) {
    // Log database diagnostics only. Never log API keys, bearer tokens, or request headers.
    console.error("[corcon-admin] Developer role lookup failed:", {
      code: actorRoleError.code || null,
      message: actorRoleError.message || "Unknown database error",
      details: actorRoleError.details || null,
      hint: actorRoleError.hint || null
    });
    return fail("The administration service could not verify your Developer role. Check the corcon-admin function logs for the database error.", 500);
  }

  const verifiedRole = String(actorRole?.role || "").trim().toLowerCase();
  if (verifiedRole !== "developer") {
    console.error("[corcon-admin] Authenticated account does not have the required Developer role.");
    return fail("Developer authorization is required for this action.", 403);
  }

  if (action === "list_users") {
    const page = Math.max(1, Math.min(500, Number.parseInt(String(body.page ?? ''), 10) || 1));
    const perPage = Math.max(1, Math.min(100, Number.parseInt(String(body.per_page ?? ''), 10) || 50));
    const search = String(body.search ?? "").trim().toLowerCase();

    const { data, error } = await serviceClient.auth.admin.listUsers({ page, perPage });
    if (error) {
      console.error("[corcon-admin] User listing failed:", error.message);
      return fail("User accounts could not be loaded.", 500);
    }

    const users = data.users || [];
    const ids = users.map(user => user.id);
    const { data: roles, error: rolesError } = ids.length
      ? await serviceClient.from("user_roles").select("user_id,role").in("user_id", ids)
      : { data: [], error: null };

    if (rolesError) {
      console.error("[corcon-admin] Role listing failed:", rolesError.message);
      return fail("Account roles could not be loaded.", 500);
    }

    const roleById = new Map((roles || []).map(row => [row.user_id, row.role]));
    const mapped = users.map(user => ({
      id: user.id,
      email: user.email || "",
      created_at: user.created_at,
      last_sign_in_at: user.last_sign_in_at,
      banned_until: user.banned_until || null,
      role: roleById.get(user.id) || "unassigned"
    })).filter(user => !search ||
      user.email.toLowerCase().includes(search) ||
      user.id.toLowerCase().includes(search)
    );

    return json({
      users: mapped,
      page,
      per_page: perPage,
      returned: mapped.length,
      has_more: users.length === perPage
    });
  }

  if (action === "set_user_role") {
    const userId = String(body.user_id || "");
    const role = String(body.role || "").toLowerCase();
    if (!uuidPattern.test(userId)) return fail("Choose a valid account.");
    if (!["student", "teacher", "developer"].includes(role)) {
      return fail("Role must be student, teacher, or developer.");
    }
    if (userId === actor.id && role !== "developer") {
      return fail("You cannot remove your own Developer role.");
    }

    const { data: targetRole, error: targetError } = await serviceClient
      .from("user_roles").select("role").eq("user_id", userId).maybeSingle();
    if (targetError) return fail("The target account role could not be checked.", 500);

    if (String(targetRole?.role || "").toLowerCase() === "developer" && role !== "developer") {
      const { count, error: countError } = await serviceClient
        .from("user_roles").select("user_id", { count: "exact", head: true }).eq("role", "developer");
      if (countError) return fail("Developer account safety could not be checked.", 500);
      if ((count || 0) <= 1) return fail("CorCon must retain at least one Developer account.", 409);
    }

    const { error: updateError } = await serviceClient
      .from("user_roles").update({ role }).eq("user_id", userId);
    if (updateError) {
      console.error("[corcon-admin] Role update failed:", updateError.message);
      return fail("The account role could not be updated.", 500);
    }
    if (!targetRole) {
      const { error: insertError } = await serviceClient
        .from("user_roles").insert({ user_id: userId, role });
      if (insertError) {
        console.error("[corcon-admin] Role insert failed:", insertError.message);
        return fail("The role row could not be created.", 500);
      }
    }
    return json({ success: true, user_id: userId, role });
  }

  if (action === "set_user_status") {
    const userId = String(body.user_id || "");
    const status = String(body.status || "");
    if (!uuidPattern.test(userId)) return fail("Choose a valid account.");
    if (!["active", "suspended"].includes(status)) return fail("Status must be active or suspended.");
    if (userId === actor.id && status === "suspended") return fail("You cannot suspend your own active session.");

    if (status === "suspended") {
      const { data: targetRoleForStatus, error: targetRoleStatusError } = await serviceClient
        .from("user_roles").select("role").eq("user_id", userId).maybeSingle();
      if (targetRoleStatusError) {
        return fail("The target account role could not be checked before suspension.", 500);
      }
      if (String(targetRoleForStatus?.role || "").trim().toLowerCase() === "developer") {
        return fail("A Developer account must be reassigned before it can be suspended.", 409);
      }
    }

    const { data, error } = await serviceClient.auth.admin.updateUserById(userId, {
      ban_duration: status === "suspended" ? "876000h" : "none"
    });
    if (error || !data?.user) {
      console.error("[corcon-admin] Account status update failed:", error?.message);
      return fail("The account status could not be updated.", 500);
    }
    return json({ success: true, user_id: userId, status, banned_until: data.user.banned_until || null });
  }

  if (action === "list_teacher_applications") {
    const requestedStatus = String(body.status ?? "");
    const status = ["pending", "approved", "rejected", "all"].includes(requestedStatus)
      ? requestedStatus : "pending";
    let query = serviceClient
      .from("teacher_applications")
      .select("id,user_id,display_name,institution,subject_areas,application_note,status,created_at,reviewed_at,reviewed_by")
      .order("created_at", { ascending: false })
      .limit(100);
    if (status !== "all") query = query.eq("status", status);
    const { data, error } = await query;
    if (error) {
      console.error("[corcon-admin] Teacher applications query failed:", error.message);
      return fail("Teacher applications could not be loaded.", 500);
    }
    return json({ applications: data || [] });
  }

  if (action === "review_teacher_application") {
    const applicationId = String(body.application_id || "");
    const decision = String(body.decision || "");
    if (!uuidPattern.test(applicationId)) return fail("Choose a valid teacher application.");
    if (!["approved", "rejected"].includes(decision)) return fail("Decision must be approved or rejected.");

    const { data, error } = await serviceClient.rpc("corcon_review_teacher_application", {
      p_application_id: applicationId,
      p_actor_user_id: actor.id,
      p_decision: decision
    });
    if (error) {
      console.error("[corcon-admin] Teacher review failed:", error.message);
      return fail(error.message.includes("already been reviewed") ? error.message : "The teacher application could not be reviewed.", 409);
    }
    return json({ application: data });
  }

  return fail("Unknown administrative action.", 400);
});
