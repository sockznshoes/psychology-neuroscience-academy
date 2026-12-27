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
    .corcon-classroom-assignments{margin-top:12px;padding-top:12px;border-top:1px solid var(--color-border)}
    .corcon-classroom-assignments summary{color:var(--color-heading);font:700 10px var(--font-interface,system-ui);cursor:pointer}
    .corcon-assignment-form{display:grid;gap:8px;margin:12px 0}
    .corcon-assignment-form input,.corcon-assignment-form textarea{width:100%;padding:9px;border:1px solid var(--color-border-dark);border-radius:5px;background:var(--color-surface);color:var(--color-text);font:10px var(--font-interface,system-ui)}
    .corcon-assignment-item{margin-top:10px;padding:12px;border:1px solid var(--color-border);border-radius:7px;background:var(--color-surface)}
    .corcon-assignment-item h4{margin:0;color:var(--color-heading);font:700 13px Georgia,serif}
    .corcon-assignment-submission{margin-top:9px;padding:10px;background:var(--color-background);border-radius:6px}
    .corcon-assignment-submission p{white-space:pre-wrap;overflow-wrap:anywhere;font:10px/1.7 var(--font-interface,system-ui)}
    .corcon-grade-form{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}
    .corcon-grade-form input{width:75px;padding:7px;border:1px solid var(--color-border-dark);border-radius:5px;background:var(--color-surface);color:var(--color-text)}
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

  async function loadAssignments(classroomId, target) {
    const db=client();
    const {data,error}=await db.from("classroom_assignments")
      .select("id,title,instructions,resource_url,due_at,published,created_at")
      .eq("classroom_id",classroomId).order("created_at",{ascending:false});
    if(error){target.innerHTML='<p class="corcon-classroom-status" data-kind="error">'+escape(error.message)+'</p>';return;}
    if(!data?.length){target.innerHTML='<p class="corcon-classroom-status">No assignments have been created for this classroom yet.</p>';return;}
    const html=[];
    for(const assignment of data){
      const {data:submissions, error:submissionError}=await db.from("assignment_submissions")
        .select("id,student_id,response_text,submitted_at,grade,feedback")
        .eq("assignment_id",assignment.id).order("submitted_at",{ascending:true});
      html.push(`
        <article class="corcon-assignment-item" data-assignment-id="${escape(assignment.id)}">
          <h4>${escape(assignment.title)}</h4>
          <p class="corcon-classroom-meta">${assignment.published?"Published":"Draft"}${assignment.due_at?" · Due "+escape(new Date(assignment.due_at).toLocaleString()):""}</p>
          <p>${escape(assignment.instructions)}</p>
          ${assignment.resource_url?'<p><a href="'+escape(assignment.resource_url)+'" target="_blank" rel="noopener noreferrer">Open learning resource</a></p>':""}
          ${submissionError?'<p class="corcon-classroom-status">Submissions could not be loaded.</p>':(submissions?.length?submissions.map((submission,index)=>`
            <div class="corcon-assignment-submission">
              <strong>Student ${index+1} · ${escape(new Date(submission.submitted_at).toLocaleString())}</strong>
              <p>${escape(submission.response_text||"No written response.")}</p>
              ${submission.grade===null?'<form class="corcon-grade-form" data-grade-form><input name="grade" type="number" min="0" max="100" step="0.5" placeholder="Grade" required><input name="feedback" type="text" maxlength="10000" placeholder="Feedback"><button class="corcon-classroom-secondary" type="submit">Save grade</button></form>':'<p><strong>Grade: '+escape(submission.grade)+'/100</strong><br>'+escape(submission.feedback)+'</p>'}
              <p class="corcon-classroom-status" data-grade-status></p>
              <span hidden data-submission-id="${escape(submission.id)}"></span>
            </div>`).join(""):'<p class="corcon-classroom-status">No submissions yet.</p>')}
        </article>`);
    }
    target.innerHTML=html.join("");
    target.querySelectorAll("[data-grade-form]").forEach(form=>{
      form.addEventListener("submit",async event=>{
        event.preventDefault();
        const box=form.closest(".corcon-assignment-submission");
        const values=new FormData(form);
        const grade=Number(values.get("grade"));
        const feedback=String(values.get("feedback")||"");
        const button=form.querySelector("button");
        const message=box.querySelector("[data-grade-status]");
        button.disabled=true;
        const {error}=await db.rpc("corcon_grade_submission",{
          p_submission_id:box.querySelector("[data-submission-id]").textContent,
          p_grade:grade,
          p_feedback:feedback
        });
        if(error){status(message,error.message,"error");button.disabled=false;return;}
        status(message,"Grade saved.","success");
        await loadAssignments(classroomId,target);
      });
    });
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
        <details class="corcon-classroom-assignments"><summary>Assignments & submissions</summary>
          <form class="corcon-assignment-form" data-assignment-form>
            <input name="title" required minlength="2" maxlength="180" placeholder="Assignment title">
            <textarea name="instructions" maxlength="10000" placeholder="Instructions for students"></textarea>
            <input name="resource_url" type="url" maxlength="2000" placeholder="Optional lesson or resource URL">
            <label>Due date <input name="due_at" type="datetime-local"></label>
            <button class="corcon-classroom-primary" type="submit">Publish assignment</button>
            <p class="corcon-classroom-status" data-assignment-status></p>
          </form>
          <div data-assignment-list><p class="corcon-classroom-status">Loading assignments…</p></div>
        </details>
      </article>`).join("");

    list.querySelectorAll("[data-assignment-form]").forEach(form=>{
      const card=form.closest(".corcon-classroom-card");
      const classroomId=card.dataset.classroomId;
      const target=card.querySelector("[data-assignment-list]");
      loadAssignments(classroomId,target);
      form.addEventListener("submit",async event=>{
        event.preventDefault();
        const values=new FormData(form);
        const currentUser=user();
        const button=form.querySelector("button");
        const feedback=form.querySelector("[data-assignment-status]");
        const due=String(values.get("due_at")||"");
        const payload={
          classroom_id:classroomId,
          teacher_id:currentUser.id,
          title:String(values.get("title")||"").trim(),
          instructions:String(values.get("instructions")||"").trim(),
          resource_url:String(values.get("resource_url")||"").trim(),
          due_at:due?new Date(due).toISOString():null,
          published:true
        };
        button.disabled=true;status(feedback,"Publishing assignment…");
        const {error}=await db.from("classroom_assignments").insert(payload);
        if(error){status(feedback,error.message,"error");button.disabled=false;return;}
        form.reset();status(feedback,"Assignment published to this classroom.","success");
        button.disabled=false;await loadAssignments(classroomId,target);
      });
    });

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
    const existingGrid=section.querySelector(".corcon-teacher-grid");
    if(existingGrid) section.insertBefore(manager,existingGrid);
    else section.appendChild(manager);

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
