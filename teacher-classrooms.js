/* ============================================================
   CORCON ACADEMY: TEACHER CLASSROOM MANAGEMENT
   All classroom operations run through the signed-in Supabase
   client and are constrained by database row-level security.
   ============================================================ */
(() => {
  "use strict";

  const account = () => window.CorConAccount;
  const client = () => account()?.getSupabase?.();
  const user = () => account()?.getUser?.();

  const styles = `
    .corcon-classroom-manager{display:grid;gap:18px;margin-top:22px}
    .corcon-classroom-panel{padding:22px;background:var(--color-surface);border:1px solid var(--color-border);border-radius:10px}
    .corcon-classroom-panel h2{margin:0;color:var(--color-heading);font:700 21px/1.35 var(--font-heading,Georgia,serif)}
    .corcon-classroom-panel>p{color:var(--color-text-secondary);font:11px/1.7 var(--font-interface,system-ui)}
    .corcon-classroom-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:15px}
    .corcon-classroom-form label{display:grid;gap:5px;color:var(--color-text);font:600 10px/1.5 var(--font-interface,system-ui)}
    .corcon-classroom-form input,.corcon-classroom-form textarea{width:100%;min-width:0;padding:10px 11px;border:1px solid var(--color-border-dark);border-radius:6px;background:var(--color-background);color:var(--color-text);font:11px/1.5 var(--font-interface,system-ui)}
    .corcon-classroom-form textarea{min-height:74px;resize:vertical}
    .corcon-classroom-form .wide{grid-column:1/-1}
    .corcon-classroom-primary,.corcon-classroom-secondary{padding:10px 13px;border:1px solid var(--color-primary);border-radius:6px;background:var(--color-primary);color:#fff;font:700 10px var(--font-interface,system-ui);cursor:pointer}
    .corcon-classroom-secondary{background:transparent;color:var(--color-primary)}
    .corcon-classroom-primary:disabled,.corcon-classroom-secondary:disabled{opacity:.55;cursor:wait}
    .corcon-classroom-status{min-height:17px;margin:9px 0 0;color:var(--color-text-secondary);font:11px/1.6 var(--font-interface,system-ui)}
    .corcon-classroom-status[data-kind="error"]{color:#a33b36}
    .corcon-classroom-status[data-kind="success"]{color:#4f7548}
    .corcon-classroom-list{display:grid;gap:13px;margin-top:16px}
    .corcon-classroom-card{padding:18px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-background)}
    .corcon-classroom-card.is-archived{opacity:.78}
    .corcon-classroom-card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}
    .corcon-classroom-card h3{margin:0;color:var(--color-heading);font:700 17px/1.35 var(--font-heading,Georgia,serif)}
    .corcon-classroom-meta{margin:6px 0;color:var(--color-text-secondary);font:10px/1.6 var(--font-interface,system-ui)}
    .corcon-classroom-code{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:13px 0;padding:11px 12px;border:1px dashed var(--color-border-dark);border-radius:7px;background:var(--color-surface)}
    .corcon-classroom-code strong{color:var(--color-heading);font:700 17px/1.2 ui-monospace,monospace;letter-spacing:.16em}
    .corcon-classroom-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
    .corcon-classroom-roster{margin-top:12px;padding-top:12px;border-top:1px solid var(--color-border)}
    .corcon-classroom-roster summary{color:var(--color-heading);font:700 10px var(--font-interface,system-ui);cursor:pointer}
    .corcon-classroom-roster-content{margin-top:8px;color:var(--color-text-secondary);font:10px/1.7 var(--font-interface,system-ui)}
    .corcon-classroom-edit{display:none;margin-top:13px;padding-top:13px;border-top:1px solid var(--color-border)}
    .corcon-classroom-edit.is-open{display:block}
    @media(max-width:600px){.corcon-classroom-form{grid-template-columns:1fr}.corcon-classroom-form .wide{grid-column:auto}.corcon-classroom-panel{padding:16px}}
  `;

  const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);

  function status(node, message, kind="info") {
    if (!node) return;
    node.textContent = message;
    node.dataset.kind = kind;
  }

  async function loadRoster(classroomId, target) {
    const db = client();
    const { data, error } = await db.from("classroom_memberships")
      .select("id, joined_at")
      .eq("classroom_id", classroomId)
      .order("joined_at", { ascending: true });
    if (error) {
      target.textContent = "The roster could not be loaded: " + error.message;
      return;
    }
    if (!data?.length) {
      target.textContent = "No students have joined this classroom yet.";
      return;
    }
    target.innerHTML = '<p><strong>' + data.length + '</strong> enrolled student' + (data.length === 1 ? "" : "s") + '.</p>' +
      '<ol>' + data.map((item,index) => '<li>Student ' + (index+1) + ' · joined ' +
        escape(new Date(item.joined_at).toLocaleDateString()) + '</li>').join("") + '</ol>' +
      '<p>Student names will appear here once student profile cards are added.</p>';
  }

  async function loadClassrooms(root) {
    const db = client();
    const list = root.querySelector("#corcon-classroom-list");
    if (!db || !list) return;
    list.innerHTML = '<p class="corcon-classroom-status">Loading classrooms…</p>';
    const { data, error } = await db.from("classrooms")
      .select("id,name,subject,description,academic_level,join_code,archived_at,created_at")
      .order("created_at", { ascending: false });
    if (error) {
      list.innerHTML = '<p class="corcon-classroom-status" data-kind="error">Classroom database setup is not complete, or access was denied. ' + escape(error.message) + '</p>';
      return;
    }
    if (!data?.length) {
      list.innerHTML = '<p class="corcon-classroom-status">You have not created a classroom yet. Use the form above to create your first one.</p>';
      return;
    }
    list.innerHTML = data.map(room => `
      <article class="corcon-classroom-card ${room.archived_at ? "is-archived" : ""}" data-classroom-id="${escape(room.id)}">
        <div class="corcon-classroom-card-head">
          <div><h3>${escape(room.name)}</h3><p class="corcon-classroom-meta">${escape([room.subject,room.academic_level].filter(Boolean).join(" · ") || "CorCon classroom")}</p></div>
          <span class="corcon-teacher-status">${room.archived_at ? "Archived" : "Active"}</span>
        </div>
        ${room.description ? '<p class="corcon-classroom-meta">' + escape(room.description) + '</p>' : ""}
        ${room.archived_at ? "" : '<div class="corcon-classroom-code"><span>JOIN CODE</span><strong>' + escape(room.join_code) + '</strong><button type="button" class="corcon-classroom-secondary" data-copy-code="' + escape(room.join_code) + '">Copy code</button></div>'}
        <div class="corcon-classroom-actions">
          <button type="button" class="corcon-classroom-secondary" data-edit-toggle> Edit details </button>
          <button type="button" class="corcon-classroom-secondary" data-roster-toggle> View roster </button>
          <button type="button" class="corcon-classroom-secondary" data-archive>${room.archived_at ? "Restore classroom" : "Archive classroom"}</button>
        </div>
        <form class="corcon-classroom-edit" data-edit-form>
          <div class="corcon-classroom-form">
            <label>Classroom name<input name="name" required minlength="2" maxlength="120" value="${escape(room.name)}"></label>
            <label>Subject<input name="subject" maxlength="120" value="${escape(room.subject)}"></label>
            <label>Academic level<input name="academic_level" maxlength="80" value="${escape(room.academic_level)}"></label>
            <label class="wide">Description<textarea name="description" maxlength="2000">${escape(room.description)}</textarea></label>
            <button class="corcon-classroom-primary" type="submit">Save changes</button>
          </div>
          <p class="corcon-classroom-status" data-edit-status></p>
        </form>
        <details class="corcon-classroom-roster"><summary>Classroom roster</summary><div class="corcon-classroom-roster-content" data-roster-content>Open to load the roster.</div></details>
      </article>`).join("");

    list.querySelectorAll("[data-copy-code]").forEach(button => {
      button.addEventListener("click", async () => {
        const code = button.dataset.copyCode;
        try {
          await navigator.clipboard.writeText(code);
          button.textContent = "Copied";
        } catch (_) {
          button.textContent = code;
        }
      });
    });

    list.querySelectorAll("[data-edit-toggle]").forEach(button => {
      button.addEventListener("click", () => {
        button.closest(".corcon-classroom-card").querySelector("[data-edit-form]").classList.toggle("is-open");
      });
    });

    list.querySelectorAll("[data-roster-toggle]").forEach(button => {
      button.addEventListener("click", async () => {
        const card=button.closest(".corcon-classroom-card");
        const details=card.querySelector(".corcon-classroom-roster");
        details.open=!details.open;
        if(details.open) await loadRoster(card.dataset.classroomId,card.querySelector("[data-roster-content]"));
      });
    });

    list.querySelectorAll("[data-archive]").forEach(button => {
      button.addEventListener("click", async () => {
        const card=button.closest(".corcon-classroom-card");
        const roomId=card.dataset.classroomId;
        const archived=button.textContent.trim()==="Restore classroom";
        button.disabled=true;
        const {error}=await db.from("classrooms").update({archived_at:archived?null:new Date().toISOString()}).eq("id",roomId);
        if(error){button.disabled=false;alert("Classroom update failed: "+error.message);return;}
        await loadClassrooms(root);
      });
    });

    list.querySelectorAll("[data-edit-form]").forEach(form => {
      form.addEventListener("submit",async event => {
        event.preventDefault();
        const card=form.closest(".corcon-classroom-card");
        const values=new FormData(form);
        const payload={
          name:String(values.get("name")||"").trim(),
          subject:String(values.get("subject")||"").trim(),
          academic_level:String(values.get("academic_level")||"").trim(),
          description:String(values.get("description")||"").trim()
        };
        const button=form.querySelector('[type="submit"]');
        const feedback=form.querySelector("[data-edit-status]");
        button.disabled=true;status(feedback,"Saving changes…");
        const {error}=await db.from("classrooms").update(payload).eq("id",card.dataset.classroomId);
        if(error){status(feedback,error.message,"error");button.disabled=false;return;}
        await loadClassrooms(root);
      });
    });
  }

  function render() {
    if (account()?.getRole?.() !== "teacher") return;
    const section=document.getElementById("teacher-dashboard");
    if(!section) return;
    if(!document.getElementById("corcon-classroom-styles")){
      const style=document.createElement("style");
      style.id="corcon-classroom-styles";
      style.textContent=styles;
      document.head.appendChild(style);
    }
    if(document.getElementById("corcon-classroom-manager")) return;

    const manager=document.createElement("section");
    manager.id="corcon-classroom-manager";
    manager.className="corcon-classroom-manager";
    manager.innerHTML=`
      <section class="corcon-classroom-panel">
        <p class="corcon-teacher-kicker">TEACHING TOOLS / CLASSROOMS</p>
        <h2>My Classrooms</h2>
        <p>Create a classroom for a course or group. Each classroom receives a unique eight-character code that students can use to enroll.</p>
        <form id="corcon-create-classroom" class="corcon-classroom-form">
          <label>Classroom name<input name="name" required minlength="2" maxlength="120" placeholder="e.g. Introduction to Psychology"></label>
          <label>Subject<input name="subject" maxlength="120" placeholder="e.g. Psychology"></label>
          <label>Academic level<input name="academic_level" maxlength="80" placeholder="e.g. High school · Advanced"></label>
          <label class="wide">Description<textarea name="description" maxlength="2000" placeholder="What will students learn in this classroom?"></textarea></label>
          <div class="wide"><button class="corcon-classroom-primary" type="submit">Create classroom</button><p id="corcon-create-classroom-status" class="corcon-classroom-status" role="status"></p></div>
        </form>
      </section>
      <section class="corcon-classroom-panel">
        <h2>Your classrooms</h2>
        <p>Manage active and archived classrooms, copy enrollment codes, and review classroom rosters.</p>
        <div id="corcon-classroom-list" class="corcon-classroom-list"></div>
      </section>`;
    section.appendChild(manager);

    manager.querySelector("#corcon-create-classroom").addEventListener("submit",async event=>{
      event.preventDefault();
      const form=event.currentTarget;
      const values=new FormData(form);
      const currentUser=user();
      const button=form.querySelector('[type="submit"]');
      const feedback=manager.querySelector("#corcon-create-classroom-status");
      if(!currentUser?.id){status(feedback,"Your account session could not be verified.","error");return;}
      const payload={
        teacher_id:currentUser.id,
        name:String(values.get("name")||"").trim(),
        subject:String(values.get("subject")||"").trim(),
        academic_level:String(values.get("academic_level")||"").trim(),
        description:String(values.get("description")||"").trim()
      };
      button.disabled=true;status(feedback,"Creating your classroom…");
      const {error}=await client().from("classrooms").insert(payload);
      if(error){status(feedback,"Classroom could not be created: "+error.message,"error");button.disabled=false;return;}
      form.reset();status(feedback,"Classroom created. Share its join code with your students.","success");
      button.disabled=false;
      await loadClassrooms(manager);
    });
    loadClassrooms(manager);
  }

  document.addEventListener("corcon:academy-ready",render,{once:true});
  window.CorConTeacherClassrooms=Object.freeze({refresh:()=>{const root=document.getElementById("corcon-classroom-manager");if(root)loadClassrooms(root);}});
})();
