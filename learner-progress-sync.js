(function () {
  "use strict";

  let account = null;
  let client = null;
  let userId = null;
  let curriculum = null;
  let timer = null;
  let syncing = false;
  let pendingSnapshot = null;
  let warned = false;

  function publishStatus(status, message) {
    window.dispatchEvent(new CustomEvent("corcon:progress-sync-status", {
      detail: { status, message: message || "" }
    }));
  }

  function currentSnapshot() {
    return curriculum?.getProgressSnapshot?.() || null;
  }

  async function writeSnapshot(snapshot) {
    if (!snapshot || !client || !userId) return;
    const { error } = await client
      .from("corcon_learner_progress")
      .upsert({
        user_id: userId,
        completed_lessons: Array.isArray(snapshot.completedLessons) ? snapshot.completedLessons : [],
        notes: snapshot.notes && typeof snapshot.notes === "object" ? snapshot.notes : {},
        quiz_results: snapshot.quizResults && typeof snapshot.quizResults === "object" ? snapshot.quizResults : {},
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });

    if (error) throw error;
  }

  async function flushQueue() {
    if (syncing || !pendingSnapshot) return;
    const snapshot = pendingSnapshot;
    pendingSnapshot = null;
    syncing = true;

    try {
      await writeSnapshot(snapshot);
      warned = false;
      publishStatus("synced", "Your learning progress is synced to your account.");
    } catch (error) {
      pendingSnapshot = snapshot;
      if (!warned) {
        console.warn("CorCon account progress sync is unavailable. Local progress remains saved.", error.message || error);
        warned = true;
      }
      publishStatus("local-only", "Progress is saved on this device. Account sync is waiting for the progress database migration.");
      clearTimeout(timer);
      timer = setTimeout(flushQueue, 5000);
    } finally {
      syncing = false;
      if (pendingSnapshot && !timer) {
        timer = setTimeout(() => {
          timer = null;
          flushQueue();
        }, 800);
      }
    }
  }

  function queueSnapshot(snapshot) {
    pendingSnapshot = snapshot || currentSnapshot();
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      flushQueue();
    }, 900);
  }

  async function initialize() {
    if (account) return;
    account = window.CorConAccount || null;
    if (!account?.isIndividualLearner?.()) return;

    client = account.getSupabase?.() || null;
    userId = account.getUser?.()?.id || null;
    curriculum = window.CurriculumModule || null;

    if (!client || !userId || !curriculum?.getProgressSnapshot || !curriculum?.importProgress) {
      publishStatus("unavailable", "Account progress sync could not initialize.");
      return;
    }

    try {
      publishStatus("syncing", "Checking your saved learning progress.");
      const { data, error } = await client
        .from("corcon_learner_progress")
        .select("completed_lessons, notes, quiz_results, updated_at")
        .eq("user_id", userId)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        curriculum.importProgress({
          completedLessons: data.completed_lessons || [],
          notes: data.notes || {},
          quizResults: data.quiz_results || {},
          updatedAt: data.updated_at || null
        });
      }

      await writeSnapshot(currentSnapshot());
      warned = false;
      publishStatus("synced", "Your learning progress is synced to your account.");
    } catch (error) {
      if (!warned) {
        console.warn("CorCon progress sync is waiting for its database migration or a network connection. Local progress is preserved.", error.message || error);
        warned = true;
      }
      publishStatus("local-only", "Progress is saved on this device. Account sync will activate when the database is ready.");
    }
  }

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
  window.addEventListener("corcon:progress-changed", event => {
    if (!account || !account.isIndividualLearner?.()) return;
    queueSnapshot(event.detail || currentSnapshot());
  });
})();