/* ============================================================
   CORCON ACADEMY: TEACHER CLASSROOM HUBS
   Each classroom has its own selection card, access code, QR code,
   roster, assignments, student analytics, and class analytics.
   All records are read and written through the authenticated
   Supabase client and protected by database row-level security.
   ============================================================ */
(() => {
  "use strict";

  const account = () => window.CorConAccount;
  const client = () => account()?.getSupabase?.();
  const user = () => account()?.getUser?.();
  let selectedClassroomId = null;
  let activeDestination = "classrooms";

  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[character]);

  const styles = `
    .corcon-classroom-manager{display:grid;gap:17px;margin:18px 0}
    .corcon-classroom-panel{padding:18px;background:var(--color-surface);border:1px solid var(--color-border);border-radius:10px}
    .corcon-classroom-panel h2{margin:0;color:var(--color-heading);font:700 21px/1.35 var(--font-heading,Georgia,serif)}
    .corcon-classroom-panel>p{color:var(--color-text-secondary);font:11px/1.7 var(--font-interface,system-ui)}
    .corcon-classroom-overview{display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap}
    .corcon-classroom-overview p{margin:5px 0 0;color:var(--color-text-secondary);font:10px/1.6 var(--font-interface,system-ui)}
    .corcon-classroom-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:13px;margin-top:16px}
    .corcon-classroom-tile{display:flex;min-height:170px;flex-direction:column;align-items:flex-start;justify-content:space-between;padding:16px;text-align:left;background:var(--color-background);border:1px solid var(--color-border);border-radius:10px;color:var(--color-text);cursor:pointer;transition:transform 180ms ease,box-shadow 180ms ease,border-color 180ms ease}
    .corcon-classroom-tile:hover,.corcon-classroom-tile:focus-visible{transform:scale(1.035);border-color:var(--color-primary);box-shadow:0 9px 24px rgba(41,35,31,.11);z-index:1}
    .corcon-classroom-tile strong{display:block;color:var(--color-heading);font:700 18px/1.3 var(--font-heading,Georgia,serif)}
    .corcon-classroom-tile small{display:block;margin-top:6px;color:var(--color-text-secondary);font:10px/1.55 var(--font-interface,system-ui)}
    .corcon-classroom-tile-index{color:var(--color-primary);font:700 8px var(--font-interface,system-ui);letter-spacing:.14em;text-transform:uppercase}
    .corcon-classroom-tile-count{margin-top:12px;color:var(--color-text-secondary);font:9px var(--font-interface,system-ui)}
    .corcon-classroom-tile-create{align-items:center;justify-content:center;text-align:center;border-style:dashed;background:var(--color-surface-secondary)}
    .corcon-classroom-create-symbol{display:grid;width:42px;height:42px;place-items:center;margin:0 auto 12px;border:1px solid var(--color-border-dark);border-radius:50%;color:var(--color-primary);font:26px/1 Arial,sans-serif}
    .corcon-classroom-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
    .corcon-classroom-form label{display:grid;gap:5px;color:var(--color-text);font:600 10px/1.5 var(--font-interface,system-ui)}
    .corcon-classroom-form input,.corcon-classroom-form textarea,.corcon-assignment-form input,.corcon-assignment-form textarea{width:100%;min-width:0;padding:9px 10px;border:1px solid var(--color-border-dark);border-radius:6px;background:var(--color-background);color:var(--color-text);font:11px/1.5 var(--font-interface,system-ui)}
    .corcon-classroom-form textarea{min-height:70px;resize:vertical}
    .corcon-classroom-form .wide{grid-column:1/-1}
    .corcon-classroom-primary,.corcon-classroom-secondary{padding:9px 12px;border:1px solid var(--color-primary);border-radius:6px;background:var(--color-primary);color:#fff;font:700 10px var(--font-interface,system-ui);cursor:pointer}
    .corcon-classroom-secondary{background:transparent;color:var(--color-primary)}
    .corcon-classroom-primary:disabled,.corcon-classroom-secondary:disabled{opacity:.55;cursor:wait}
    .corcon-classroom-status{min-height:16px;margin:8px 0 0;color:var(--color-text-secondary);font:10px/1.6 var(--font-interface,system-ui)}
    .corcon-classroom-status[data-kind="error"]{color:#a33b36}
    .corcon-classroom-status[data-kind="success"]{color:#4f7548}
    .corcon-classroom-create-form{display:none;margin-top:15px;padding-top:14px;border-top:1px solid var(--color-border)}
    .corcon-classroom-create-form.is-open{display:block}
    .corcon-classroom-detail{display:grid;gap:14px}
    .corcon-classroom-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}
    .corcon-classroom-detail-head h2{margin:3px 0}
    .corcon-classroom-detail-head p{margin:0;color:var(--color-text-secondary);font:10px/1.6 var(--font-interface,system-ui)}
    .corcon-classroom-access{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:center;padding:14px;background:var(--color-background);border:1px solid var(--color-border);border-radius:9px}
    .corcon-classroom-code-label{color:var(--color-text-secondary);font:700 8px var(--font-interface,system-ui);letter-spacing:.14em}
    .corcon-classroom-code-value{display:block;margin:6px 0;color:var(--color-heading);font:700 25px/1.2 ui-monospace,monospace;letter-spacing:.17em;overflow-wrap:anywhere}
    .corcon-classroom-qr{width:142px;height:142px;object-fit:contain;padding:6px;background:white;border:1px solid var(--color-border);border-radius:7px}
    .corcon-classroom-actions button:hover,.corcon-classroom-actions button:focus-visible{transform:translateY(-2px) scale(1.045);box-shadow:0 5px 13px rgba(41,35,31,.14);}
    .corcon-classroom-tabs{display:flex;gap:7px;flex-wrap:wrap;border-bottom:1px solid var(--color-border);padding-bottom:9px}
    .corcon-classroom-tab[aria-pressed="true"]{background:var(--color-primary);color:white}
    .corcon-classroom-view{display:none;padding-top:3px}
    .corcon-classroom-view.is-active{display:block}
    .corcon-classroom-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
    .corcon-classroom-metric{padding:12px;background:var(--color-background);border:1px solid var(--color-border);border-radius:7px;min-width:0}
    .corcon-classroom-metric span{display:block;color:var(--color-text-secondary);font:700 8px/1.5 var(--font-interface,system-ui);letter-spacing:.08em;text-transform:uppercase}
    .corcon-classroom-metric strong{display:block;margin-top:6px;color:var(--color-heading);font:700 23px/1.2 var(--font-heading,Georgia,serif);overflow-wrap:anywhere}
    .corcon-classroom-table-wrap{width:100%;overflow-x:auto;margin-top:12px}
    .corcon-classroom-table{width:100%;border-collapse:collapse;font:10px/1.5 var(--font-interface,system-ui)}
    .corcon-classroom-table th,.corcon-classroom-table td{padding:9px 8px;text-align:left;border-bottom:1px solid var(--color-border);vertical-align:top}
    .corcon-classroom-table th{color:var(--color-text-secondary);font-size:8px;letter-spacing:.07em;text-transform:uppercase}
    .corcon-classroom-muted{color:var(--color-text-secondary);font:10px/1.7 var(--font-interface,system-ui)}
    .corcon-classroom-assignments{display:grid;gap:10px;margin-top:12px}
    .corcon-assignment-form{display:grid;gap:8px;padding:13px;background:var(--color-background);border:1px solid var(--color-border);border-radius:8px}
    .corcon-assignment-item{padding:12px;background:var(--color-background);border:1px solid var(--color-border);border-radius:8px}
    .corcon-assignment-item h3{margin:0;color:var(--color-heading);font:700 14px var(--font-heading,Georgia,serif)}
    .corcon-assignment-submission{margin-top:9px;padding:10px;background:var(--color-surface);border-radius:6px}
    .corcon-assignment-submission p{white-space:pre-wrap;overflow-wrap:anywhere;font:10px/1.7 var(--font-interface,system-ui)}
    .corcon-grade-form{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}
    .corcon-grade-form input{width:90px;padding:7px;border:1px solid var(--color-border-dark);border-radius:5px;background:var(--color-surface);color:var(--color-text);font:10px var(--font-interface,system-ui)}
    .corcon-classroom-edit{display:none;padding-top:12px;border-top:1px solid var(--color-border)}
    .corcon-classroom-edit.is-open{display:block}
    .corcon-classroom-archived{opacity:.72}
    @media(max-width:700px){.corcon-classroom-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.corcon-classroom-access{grid-template-columns:1fr}.corcon-classroom-qr{width:125px;height:125px}.corcon-classroom-form{grid-template-columns:1fr}.corcon-classroom-form .wide{grid-column:auto}}
  `;

  async function copyText(value){
    const text=String(value??"");
    if(!text)throw new Error("There is nothing to copy.");
    if(navigator.clipboard?.writeText && window.isSecureContext){
      try{await navigator.clipboard.writeText(text);return;}
      catch(_){}
    }
    const field=document.createElement("textarea");
    field.value=text;
    field.setAttribute("readonly","");
    field.style.position="fixed";
    field.style.opacity="0";
    field.style.pointerEvents="none";
    document.body.append(field);
    field.focus();
    field.select();
    field.setSelectionRange(0,field.value.length);
    let copied=false;
    try{copied=document.execCommand("copy");}
    finally{field.remove();}
    if(!copied)throw new Error("Your browser blocked clipboard access. Please copy the value manually.");
  }

  function setStatus(node,message,kind="info"){
    if(!node)return;
    node.textContent=message;
    node.dataset.kind=kind;
  }

  function metric(label,value){
    return '<div class="corcon-classroom-metric"><span>'+escape(label)+'</span><strong>'+escape(value)+'</strong></div>';
  }

  async function fetchClassrooms(){
    const db=client();
    if(!db)throw new Error("Your signed-in database session is unavailable.");
    const {data,error}=await db.from("classrooms")
      .select("id,name,subject,description,academic_level,join_code,archived_at,created_at")
      .order("created_at",{ascending:false});
    if(error)throw error;
    return data||[];
  }

  async function fetchClassroomData(classroomId){
    const db=client();
    const [membersResult,assignmentsResult,lessonsResult]=await Promise.all([
      db.from("classroom_memberships").select("id,student_id,joined_at").eq("classroom_id",classroomId).order("joined_at",{ascending:true}),
      db.from("classroom_assignments").select("id,title,instructions,resource_url,due_at,published,created_at").eq("classroom_id",classroomId).order("created_at",{ascending:false}),
      db.from("classroom_lessons").select("id,title,status,created_at").eq("classroom_id",classroomId).order("created_at",{ascending:true})
    ]);
    if(membersResult.error)throw membersResult.error;
    if(assignmentsResult.error)throw assignmentsResult.error;
    if(lessonsResult.error)throw lessonsResult.error;
    const assignments=assignmentsResult.data||[];
    const lessons=lessonsResult.data||[];
    let submissions=[];
    if(assignments.length){
      const {data,error}=await db.from("assignment_submissions")
        .select("id,assignment_id,student_id,response_text,submitted_at,grade,feedback")
        .in("assignment_id",assignments.map(item=>item.id));
      if(error)throw error;
      submissions=data||[];
    }
    let lessonProgress=[];
    if(lessons.length){
      const {data,error}=await db.from("corcon_student_lesson_progress")
        .select("student_id,lesson_id,status,started_at,completed_at,updated_at")
        .eq("classroom_id",classroomId);
      if(error)throw error;
      lessonProgress=data||[];
    }
    return {members:membersResult.data||[],assignments,submissions,lessons,lessonProgress};
  }

  function renderLessonAnalytics(lessons,progress,members){
    const published=lessons.filter(lesson=>lesson.status==="published");
    if(!published.length)return '<p class="corcon-classroom-muted">Publish classroom lessons to see lesson engagement.</p>';
    const startedStudents=new Set(progress.map(item=>item.student_id));
    const completed=progress.filter(item=>item.status==="completed");
    const inProgress=progress.filter(item=>item.status==="in_progress");
    const rows=published.map(lesson=>{
      const records=progress.filter(item=>item.lesson_id===lesson.id);
      const done=records.filter(item=>item.status==="completed").length;
      const active=records.filter(item=>item.status==="in_progress").length;
      const untouched=Math.max(0,members.length-done-active);
      return '<tr><td>'+escape(lesson.title)+'</td><td>'+done+' / '+members.length+'</td><td>'+active+'</td><td>'+untouched+'</td></tr>';
    }).join("");
    return '<div class="corcon-classroom-metrics">'+
      metric("Published lessons",published.length)+
      metric("Students with activity",startedStudents.size)+
      metric("Completed lesson records",completed.length)+
      metric("In-progress lesson records",inProgress.length)+
      '</div><div class="corcon-classroom-table-wrap"><table class="corcon-classroom-table"><thead><tr><th>Lesson</th><th>Completed</th><th>In progress</th><th>Not started</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
      '<p class="corcon-classroom-muted">Counts reflect explicit student progress actions. Comprehension response text is private and is not included in teacher analytics.</p>';
  }

  function renderFollowUpOpportunities(members,lessons,progress,assignments,submissions,profileMap=new Map()){
    if(!members.length)return '<p class="corcon-classroom-muted">Follow-up indicators will appear after students enroll.</p>';
    const now=Date.now();
    const overdue=assignments.filter(item=>item.due_at&&new Date(item.due_at).getTime()<now);
    const publishedLessons=lessons.filter(item=>item.status==="published");
    const rows=members.map((member,index)=>{
      const records=progress.filter(item=>item.student_id===member.student_id);
      const completed=records.filter(item=>item.status==="completed").length;
      const active=records.filter(item=>item.status==="in_progress").length;
      const missingOverdue=overdue.filter(assignment=>!submissions.some(work=>work.assignment_id===assignment.id&&work.student_id===member.student_id)).length;
      const noLessonActivity=publishedLessons.length>0&&records.length===0;
      const signals=[];
      if(noLessonActivity)signals.push("No lesson progress recorded");
      if(missingOverdue)signals.push(missingOverdue+" overdue assignment(s) not submitted");
      if(!signals.length)return "";
      return '<tr><td>'+escape(profileMap.get(member.student_id)||("Student "+(index+1)))+'</td><td>'+completed+' completed · '+active+' in progress</td><td>'+escape(signals.join("; "))+'</td></tr>';
    }).filter(Boolean).join("");
    return rows
      ? '<div class="corcon-classroom-table-wrap"><table class="corcon-classroom-table"><thead><tr><th>Student account</th><th>Lesson activity</th><th>Possible follow-up</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="corcon-classroom-muted">These are activity indicators, not judgments about ability or effort. Check in with students to understand their circumstances.</p>'
      : '<p class="corcon-classroom-muted">No current follow-up indicators from lesson activity or overdue written assignments.</p>';
  }

  async function renderAnalytics(data){
    const {members,assignments,submissions,lessons=[],lessonProgress=[]}=data;
    const published=assignments.filter(item=>item.published);
    const expected=members.length*published.length;
    const submitted=submissions.filter(item=>published.some(a=>a.id===item.assignment_id));
    const graded=submitted.filter(item=>item.grade!==null);
    const average=graded.length?Math.round((graded.reduce((sum,item)=>sum+Number(item.grade),0)/graded.length)*10)/10:null;
    const completion=expected?Math.round((submitted.length/expected)*100):0;

    const classroom=document.getElementById("corcon-classroom-analytics");
    const assignmentPerformance=published.map(assignment=>{
      const work=submitted.filter(item=>item.assignment_id===assignment.id);
      const scored=work.filter(item=>item.grade!==null);
      const mean=scored.length?Math.round(scored.reduce((sum,item)=>sum+Number(item.grade),0)/scored.length*10)/10:null;
      const percent=members.length?Math.round(work.length/members.length*100):0;
      return `<tr><td>${escape(assignment.title)}</td><td>${work.length} / ${members.length}</td><td>${members.length?percent+"%":"N/A"}</td><td>${scored.length}</td><td>${mean===null?"N/A":mean+"/100"}</td></tr>`;
    }).join("");
    const profileMap=new Map();
    if(members.length){
      const profileResult=await client().from("corcon_user_profiles")
        .select("user_id,display_name")
        .in("user_id",members.map(member=>member.student_id));
      if(!profileResult.error){
        (profileResult.data||[]).forEach(profile=>profileMap.set(profile.user_id,profile.display_name));
      }
    }

    classroom.innerHTML=`
      <div class="corcon-classroom-metrics">
        ${metric("Enrolled students",members.length)}
        ${metric("Published assignments",published.length)}
        ${metric("Submissions received",submitted.length)}
        ${metric("Submission completion",expected?completion+"%":"N/A")}
      </div>
      <div class="corcon-classroom-metrics">
        ${metric("Graded submissions",graded.length)}
        ${metric("Average recorded grade",average===null?"N/A":average+"/100")}
        ${metric("Awaiting grading",submitted.length-graded.length)}
        ${metric("Expected submissions",expected)}
      </div>
      <h3>Assignment performance</h3>
      ${published.length?`<div class="corcon-classroom-table-wrap"><table class="corcon-classroom-table"><thead><tr><th>Assignment</th><th>Submissions</th><th>Completion</th><th>Graded</th><th>Average</th></tr></thead><tbody>${assignmentPerformance}</tbody></table></div>`:'<p class="corcon-classroom-muted">Publish assignments to begin tracking classroom performance.</p>'}
      <p class="corcon-classroom-muted">${expected?"Completion is calculated from published assignments and current enrollment.":"Classroom completion becomes available after students enroll and assignments are published."} Only recorded submissions and grades are included.</p>
      <h3>Classroom lesson engagement</h3>
      ${renderLessonAnalytics(lessons,lessonProgress,members)}
      <h3>Follow-up opportunities</h3>
      ${renderFollowUpOpportunities(members,lessons,lessonProgress,published,submissions,profileMap)}
    `;

    const progressMap=new Map();
    const curriculumApi=window.CurriculumModule;
    const courseDefinitions=curriculumApi?.getCourses?.()||[];
    const lessonDefinitions=curriculumApi?.getAllLessons?.()||[];
    const totalCurriculumLessons=lessonDefinitions.length;
    let progressAvailable=false;
    if(members.length){
      const progressResult=await client().from("corcon_learner_progress")
        .select("user_id,completed_lessons,updated_at")
        .in("user_id",members.map(member=>member.student_id));
      if(!progressResult.error){
        progressAvailable=true;
        (progressResult.data||[]).forEach(progress=>progressMap.set(progress.user_id,progress));
      }else{
        console.info("Independent curriculum progress is not available for this classroom yet.",progressResult.error.message);
      }
    }
    const studentName=(member,index)=>profileMap.get(member.student_id)||("Student "+(index+1));
    const byStudent=members.map((member,index)=>{
      const work=submissions.filter(item=>item.student_id===member.student_id && published.some(a=>a.id===item.assignment_id));
      const scored=work.filter(item=>item.grade!==null);
      const avg=scored.length?Math.round(scored.reduce((sum,item)=>sum+Number(item.grade),0)/scored.length*10)/10:null;
      const progress=progressMap.get(member.student_id)||null;
      const completedIds=new Set(Array.isArray(progress?.completed_lessons)?progress.completed_lessons:[]);
      const validCompleted=lessonDefinitions.filter(lesson=>completedIds.has(lesson.id)).length;
      const courseProgress=courseDefinitions.map(course=>{
        const lessons=course.modules.flatMap(module=>module.lessons);
        const completed=lessons.filter(lesson=>completedIds.has(lesson.id)).length;
        return {title:course.title,completed,total:lessons.length,percent:lessons.length?Math.round(completed/lessons.length*100):0};
      });
      return {member,index,work,scored,avg,name:studentName(member,index),progress,validCompleted,courseProgress};
    });
    const studentTarget=document.getElementById("corcon-student-analytics");
    const studentRows=byStudent.map(item=>{
      const breakdown=published.map(assignment=>{
        const work=item.work.find(submission=>submission.assignment_id===assignment.id);
        const status=work?"Submitted":"Not submitted";
        const grade=work&&work.grade!==null?escape(work.grade)+"/100":"Not graded";
        const feedback=work?escape(work.feedback||""):"";
        return "<tr><td>"+escape(assignment.title)+"</td><td>"+status+"</td><td>"+grade+"</td><td>"+feedback+"</td></tr>";
      }).join("");
      const assignmentDetails=published.length
        ? "<details><summary>Assignment history</summary><div class=\"corcon-classroom-table-wrap\"><table class=\"corcon-classroom-table\"><thead><tr><th>Assignment</th><th>Status</th><th>Grade</th><th>Feedback</th></tr></thead><tbody>"+breakdown+"</tbody></table></div></details>"
        : "No published assignments yet.";
      const courseRows=item.courseProgress.map(course=>"<tr><td>"+escape(course.title)+"</td><td>"+course.completed+" / "+course.total+"</td><td>"+course.percent+"%</td></tr>").join("");
      const curriculumDetails=item.progress
        ? "<details><summary>Course-by-course progress</summary><p class=\"corcon-classroom-muted\">"+item.validCompleted+" of "+totalCurriculumLessons+" structured lessons completed across the academy. This is completion activity, not a mastery score.</p><div class=\"corcon-classroom-table-wrap\"><table class=\"corcon-classroom-table\"><thead><tr><th>Course</th><th>Completed</th><th>Progress</th></tr></thead><tbody>"+courseRows+"</tbody></table></div><p class=\"corcon-classroom-muted\">Last synced: "+escape(item.progress.updated_at?new Date(item.progress.updated_at).toLocaleString():"Not recorded")+"</p></details>"
        : progressAvailable ? "<span class=\"corcon-classroom-muted\">No independent curriculum progress synced</span>" : "<span class=\"corcon-classroom-muted\">Requires learner progress database migration</span>";
      const curriculumSummary=item.progress
        ? (totalCurriculumLessons?Math.round(item.validCompleted/totalCurriculumLessons*100)+"%":"N/A")
        : "Not synced";
      return "<tr><td>"+escape(item.name)+"<br><span class=\"corcon-classroom-muted\">Account · "+escape(item.member.student_id.slice(0,8))+"</span></td><td>"+escape(new Date(item.member.joined_at).toLocaleDateString())+"</td><td>"+item.work.length+" / "+published.length+"</td><td>"+item.scored.length+"</td><td>"+(item.avg===null?"Not graded":item.avg+"/100")+"</td><td>"+escape(curriculumSummary)+"<br>"+curriculumDetails+"</td><td>"+assignmentDetails+"</td></tr>";
    }).join("");
    studentTarget.innerHTML=byStudent.length
      ? "<div class=\"corcon-classroom-table-wrap\"><table class=\"corcon-classroom-table\"><thead><tr><th>Student</th><th>Joined</th><th>Submitted</th><th>Graded</th><th>Average grade</th><th>Independent curriculum</th><th>Assignment detail</th></tr></thead><tbody>"+studentRows+"</tbody></table></div>"
      : '<p class="corcon-classroom-muted">No students have enrolled yet. Student-level analytics will appear after enrollment.</p>';

    const roster=document.getElementById("corcon-classroom-roster");
    roster.innerHTML=members.length?`
      <div class="corcon-classroom-table-wrap"><table class="corcon-classroom-table">
        <thead><tr><th>Student</th><th>Account reference</th><th>Enrollment date</th></tr></thead>
        <tbody>${members.map((member,index)=>`<tr><td>${escape(studentName(member,index))}</td><td>${escape(member.student_id.slice(0,8))}</td><td>${escape(new Date(member.joined_at).toLocaleDateString())}</td></tr>`).join("")}</tbody>
      </table></div>`:'<p class="corcon-classroom-muted">No students have joined this classroom yet.</p>';

    const assignmentOverview=document.getElementById("corcon-classroom-assignment-overview");
    assignmentOverview.innerHTML=assignments.length?assignments.map(assignment=>{
      const work=submissions.filter(item=>item.assignment_id===assignment.id);
      const awaiting=work.filter(item=>item.grade===null).length;
      const submissionRows=work.length?work.map(submission=>{
        const studentIndex=members.findIndex(member=>member.student_id===submission.student_id);
        const name=studentName({student_id:submission.student_id},Math.max(0,studentIndex));
        return `<div class="corcon-assignment-submission">
          <strong>${escape(name)} · ${escape(new Date(submission.submitted_at).toLocaleString())}</strong>
          <p>${escape(submission.response_text||"No written response.")}</p>
          <p class="corcon-classroom-muted">${submission.grade===null?"Awaiting grading":"Graded · "+escape(submission.grade)+"/100"}</p>
        </div>`;
      }).join(""):'<p class="corcon-classroom-muted">No student submissions have been received yet.</p>';
      return `<article class="corcon-assignment-item">
        <h3>${escape(assignment.title)}</h3>
        <p class="corcon-classroom-muted">${assignment.published?"Published":"Draft"}${assignment.due_at?" · Due "+escape(new Date(assignment.due_at).toLocaleString()):""} · ${work.length} submission(s) · ${awaiting} awaiting grading</p>
        <p class="corcon-classroom-muted">${escape(assignment.instructions)}</p>
        ${assignment.resource_url?'<p><a href="'+escape(assignment.resource_url)+'" target="_blank" rel="noopener noreferrer">Open learning resource</a></p>':""}
        <h4>Student submissions</h4>${submissionRows}
      </article>`;
    }).join(""):'<p class="corcon-classroom-muted">No assignments have been created for this classroom yet.</p>';

    const gradebookTarget=document.getElementById("corcon-classroom-gradebook-list");
    gradebookTarget.innerHTML=assignments.length?assignments.map(assignment=>{
      const work=submissions.filter(item=>item.assignment_id===assignment.id);
      return `<article class="corcon-assignment-item" data-assignment-id="${escape(assignment.id)}">
        <h3>${escape(assignment.title)}</h3>
        <p class="corcon-classroom-muted">${assignment.published?"Published":"Draft"}${assignment.due_at?" · Due "+escape(new Date(assignment.due_at).toLocaleString()):""} · ${work.length} submission(s)</p>
        ${work.length?work.map(submission=>{
          const studentIndex=members.findIndex(member=>member.student_id===submission.student_id);
          const studentLabel=escape(studentName({student_id:submission.student_id},Math.max(0,studentIndex)));
          return `
          <div class="corcon-assignment-submission">
            <strong>${studentLabel} · ${escape(new Date(submission.submitted_at).toLocaleString())}</strong>
            <p>${escape(submission.response_text||"No written response.")}</p>
            <form class="corcon-grade-form" data-grade-form>
              <input name="grade" type="number" min="0" max="100" step="0.5" placeholder="Grade / 100" value="${submission.grade===null?"":escape(submission.grade)}" required>
              <input name="feedback" type="text" maxlength="10000" placeholder="Feedback" value="${escape(submission.feedback||"")}">
              <button class="corcon-classroom-secondary" type="submit">${submission.grade===null?"Save grade":"Update grade"}</button>
            </form>
            <p class="corcon-classroom-status" data-grade-status></p><span hidden data-submission-id="${escape(submission.id)}"></span>
          </div>`;
        }).join(""):'<p class="corcon-classroom-muted">No submissions yet for this assignment.</p>'}
      </article>`;
    }).join(""):'<p class="corcon-classroom-muted">No assignments have been created for this classroom yet.</p>';

    const exportGradebook=document.getElementById("corcon-export-gradebook");
    const exportStatus=document.getElementById("corcon-gradebook-export-status");
    if(exportGradebook&&exportGradebook.dataset.exportBound!=="true"){
      exportGradebook.dataset.exportBound="true";
      exportGradebook.addEventListener("click",()=>{
      const csvCell=value=>{
        const text=String(value??"");
        // spreadsheet-formula-injection guard: keep formula-like cells as text.
        const safe=/^[\s\u0000-\u001f\u007f]*[=+\-@]/.test(text)?"'"+text:text;
        return '"'+safe.replace(/"/g,'""')+'"';
      };
      const rows=[["Student","Assignment","Submission status","Submitted at","Grade out of 100","Feedback","Due date"]];
      members.forEach((member,index)=>{
        published.forEach(assignment=>{
          const submission=submissions.find(item=>item.assignment_id===assignment.id&&item.student_id===member.student_id);
          rows.push([
            studentName(member,index),
            assignment.title,
            submission?"Submitted":"Not submitted",
            submission?.submitted_at?new Date(submission.submitted_at).toISOString():"",
            submission?.grade===null||!submission?"":submission.grade,
            submission?.feedback||"",
            assignment.due_at?new Date(assignment.due_at).toISOString():""
          ]);
        });
      });
      const csv="\uFEFF"+rows.map(row=>row.map(csvCell).join(",")).join("\r\n");
      const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});
      const url=URL.createObjectURL(blob);
      const link=document.createElement("a");
      const classroomLabel=document.querySelector(".corcon-classroom-detail-head h2")?.textContent||"classroom";
      const filename=classroomLabel.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"classroom";
      link.href=url;
      link.download="corcon-"+filename+"-gradebook.csv";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(()=>URL.revokeObjectURL(url),1000);
      if(exportStatus)exportStatus.textContent=rows.length>1
        ?"CSV gradebook prepared with "+(rows.length-1)+" student-assignment records. Written response text is not included."
        :"No student-assignment records are available yet. A header-only CSV was prepared.";
      });

    }

    gradebookTarget.querySelectorAll("[data-grade-form]").forEach(form=>{
      form.addEventListener("submit",async event=>{
        event.preventDefault();
        const box=form.closest(".corcon-assignment-submission");
        const values=new FormData(form);
        const button=form.querySelector("button");
        const feedback=box.querySelector("[data-grade-status]");
        button.disabled=true;
        try{
          const {error}=await client().rpc("corcon_grade_submission",{
            p_submission_id:box.querySelector("[data-submission-id]").textContent,
            p_grade:Number(values.get("grade")),
            p_feedback:String(values.get("feedback")||"")
          });
          if(error){setStatus(feedback,error.message,"error");button.disabled=false;return;}
          setStatus(feedback,"Grade saved.","success");
          await refreshSelectedClassroom();
        }catch(error){
          setStatus(feedback,"Grade could not be saved: "+error.message,"error");
          button.disabled=false;
        }
      });
    });
  }

  function showView(name){
    document.querySelectorAll("[data-classroom-view]").forEach(view=>{
      view.classList.toggle("is-active",view.dataset.classroomView===name);
    });
    document.querySelectorAll("[data-classroom-tab]").forEach(button=>{
      button.setAttribute("aria-pressed",String(button.dataset.classroomTab===name));
    });
  }

  async function refreshSelectedClassroom(){
    const root=document.getElementById("corcon-classroom-detail");
    if(!root||!selectedClassroomId)return;
    try{
      const data=await fetchClassroomData(selectedClassroomId);
      await renderAnalytics(data);
    }catch(error){
      const target=document.getElementById("corcon-classroom-analytics");
      if(target)target.innerHTML='<p class="corcon-classroom-status" data-kind="error">'+escape(error.message)+'</p>';
    }
  }

  async function openClassroom(room){
    selectedClassroomId=room.id;
    const root=document.getElementById("corcon-classroom-hub");
    const detail=document.getElementById("corcon-classroom-detail");
    const tiles=document.getElementById("corcon-classroom-tiles");
    if(!root||!detail||!tiles)return;
    tiles.hidden=true;
    detail.hidden=false;
    const qrUrl="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data="+encodeURIComponent(room.join_code);
    detail.innerHTML=`
      <section class="corcon-classroom-detail">
        <div class="corcon-classroom-detail-head">
          <div><p class="corcon-teacher-kicker">YOUR CLASSROOM</p><h2>${escape(room.name)}</h2><p>${escape([room.subject,room.academic_level].filter(Boolean).join(" · ")||"CorCon classroom")}</p></div>
          <div class="corcon-classroom-actions"><button type="button" class="corcon-classroom-secondary" data-back-classrooms>← All classrooms</button><button type="button" class="corcon-classroom-secondary" data-edit-room>Edit details</button><button type="button" class="corcon-classroom-secondary" data-archive-room>Archive classroom</button></div>
        </div>
        <section class="corcon-classroom-access">
          <div><span class="corcon-classroom-code-label">UNIQUE CLASSROOM JOIN CODE</span><strong class="corcon-classroom-code-value">${escape(room.join_code)}</strong><div class="corcon-classroom-actions"><button type="button" class="corcon-classroom-primary" data-copy-join-code>Copy join code</button><button type="button" class="corcon-classroom-secondary" data-copy-qr-link>Copy QR image link</button></div><p class="corcon-classroom-muted">Students sign in to their CorCon student accounts and enter this code to enroll. The QR code contains the same unique classroom code.</p><p class="corcon-classroom-status" data-classroom-copy-status role="status" aria-live="polite"></p></div>
          <img class="corcon-classroom-qr" src="${qrUrl}" alt="QR code for classroom join code ${escape(room.join_code)}" loading="lazy">
        </section>
        <form class="corcon-classroom-edit" data-edit-room-form>
          <div class="corcon-classroom-form">
            <label>Classroom name<input name="name" required minlength="2" maxlength="120" value="${escape(room.name)}"></label>
            <label>Subject<input name="subject" maxlength="120" value="${escape(room.subject)}"></label>
            <label>Academic level<input name="academic_level" maxlength="80" value="${escape(room.academic_level)}"></label>
            <label class="wide">Description<textarea name="description" maxlength="2000">${escape(room.description)}</textarea></label>
            <button class="corcon-classroom-primary" type="submit">Save classroom details</button>
          </div><p class="corcon-classroom-status" data-edit-status></p>
        </form>
        <nav class="corcon-classroom-tabs" aria-label="Classroom sections">
          <button class="corcon-classroom-secondary corcon-classroom-tab" data-classroom-tab="overview" aria-pressed="true" type="button">Classroom Analytics</button>
          <button class="corcon-classroom-secondary corcon-classroom-tab" data-classroom-tab="students" aria-pressed="false" type="button">Student Analytics</button>
          <button class="corcon-classroom-secondary corcon-classroom-tab" data-classroom-tab="roster" aria-pressed="false" type="button">Student Roster</button>
          <button class="corcon-classroom-secondary corcon-classroom-tab" data-classroom-tab="assignments" aria-pressed="false" type="button">Assignments & Submissions</button>
          <button class="corcon-classroom-secondary corcon-classroom-tab" data-classroom-tab="grading" aria-pressed="false" type="button">Grading & Gradebook</button>
        </nav>
        <section class="corcon-classroom-view is-active" data-classroom-view="overview"><h3>Classroom Analytics</h3><div id="corcon-classroom-analytics"><p class="corcon-classroom-muted">Loading recorded classroom activity…</p></div></section>
        <section class="corcon-classroom-view" data-classroom-view="students"><h3>Student Analytics</h3><p class="corcon-classroom-muted">Review submission activity and recorded grades for each enrolled student.</p><div id="corcon-student-analytics"></div></section>
        <section class="corcon-classroom-view" data-classroom-view="roster"><h3>Student Roster</h3><div id="corcon-classroom-roster"></div></section>
        <section class="corcon-classroom-view" data-classroom-view="assignments"><h3>Assignments & Submissions</h3>
          <form class="corcon-assignment-form" id="corcon-create-assignment">
            <strong>Create a classroom assignment</strong>
            <label>Start from a CorCon assignment template
              <select id="corcon-assignment-template" name="template">
                <option value="">Start from a blank assignment</option>
                <option value="critical-reading">Critical reading &amp; article appraisal</option>
                <option value="research-proposal">Research proposal</option>
                <option value="data-analysis">Data analysis &amp; interpretation</option>
                <option value="case-synthesis">Case study synthesis</option>
                <option value="literature-review">Literature review synthesis</option>
                <option value="seminar">Seminar discussion brief</option>
              </select>
            </label>
            <input name="title" required minlength="2" maxlength="180" placeholder="Assignment title">
            <textarea name="instructions" maxlength="8500" placeholder="Instructions for students"></textarea>
            <label>Evaluation rubric (visible to students)
              <textarea name="rubric" maxlength="3500" placeholder="List criteria and describe what strong work demonstrates."></textarea>
            </label>
            <input name="resource_url" type="url" maxlength="2000" placeholder="Optional lesson or resource URL">
            <label>Due date <input name="due_at" type="datetime-local"></label>
            <p class="corcon-classroom-muted">Templates provide a starting structure. Edit the instructions and rubric to match the course, level, accessibility needs, and learning objectives.</p>
            <button class="corcon-classroom-primary" type="submit">Publish assignment</button><p class="corcon-classroom-status" id="corcon-assignment-status"></p>
          </form>
          <div id="corcon-classroom-assignment-overview" class="corcon-classroom-assignments"><p class="corcon-classroom-muted">Loading assignments…</p></div>
        </section>
        <section class="corcon-classroom-view" data-classroom-view="grading"><h3>Grading & Gradebook</h3>
          <p class="corcon-classroom-muted">Review submitted responses, record grades out of 100, and provide individual feedback.</p>
          <div class="corcon-classroom-actions"><button type="button" class="corcon-classroom-secondary" id="corcon-export-gradebook">Export gradebook CSV</button></div>
          <p class="corcon-classroom-status" id="corcon-gradebook-export-status" role="status" aria-live="polite"></p>
          <div id="corcon-classroom-gradebook-list" class="corcon-classroom-assignments"><p class="corcon-classroom-muted">Loading student work…</p></div>
        </section>
      </section>`;

    detail.querySelector("[data-back-classrooms]").addEventListener("click",()=>{
      selectedClassroomId=null;detail.hidden=true;tiles.hidden=false;
    });
    detail.querySelector(".corcon-classroom-tabs").addEventListener("click",event=>{const button=event.target.closest("[data-classroom-tab]");if(button)showView(button.dataset.classroomTab);});
    detail.querySelector("[data-copy-join-code]").addEventListener("click",async event=>{
      const button=event.currentTarget;
      const originalLabel="Copy join code";
      button.disabled=true;
      try{
        await copyText(room.join_code);
        button.textContent="Copied!";
      }catch(error){
        button.textContent="Copy failed";
        setStatus(detail.querySelector("[data-classroom-copy-status]"),error.message,"error");
      }finally{
        window.setTimeout(()=>{button.textContent=originalLabel;button.disabled=false;},1800);
      }
    });
    detail.querySelector("[data-copy-qr-link]").addEventListener("click",async event=>{
      const button=event.currentTarget;
      const originalLabel="Copy QR image link";
      button.disabled=true;
      try{
        await copyText(qrUrl);
        button.textContent="Link copied!";
      }catch(error){
        button.textContent="Copy failed";
        setStatus(detail.querySelector("[data-classroom-copy-status]"),error.message,"error");
      }finally{
        window.setTimeout(()=>{button.textContent=originalLabel;button.disabled=false;},1800);
      }
    });
    detail.querySelector("[data-edit-room]").addEventListener("click",()=>{
      detail.querySelector("[data-edit-room-form]").classList.toggle("is-open");
    });
    detail.querySelector("[data-edit-room-form]").addEventListener("submit",async event=>{
      event.preventDefault();
      const form=event.currentTarget,values=new FormData(form),button=form.querySelector("button");
      const feedback=form.querySelector("[data-edit-status]");
      button.disabled=true;setStatus(feedback,"Saving classroom details…");
      const {error}=await client().from("classrooms").update({
        name:String(values.get("name")||"").trim(),
        subject:String(values.get("subject")||"").trim(),
        academic_level:String(values.get("academic_level")||"").trim(),
        description:String(values.get("description")||"").trim()
      }).eq("id",room.id);
      if(error){setStatus(feedback,error.message,"error");button.disabled=false;return;}
      room.name=String(values.get("name")||"").trim();
      room.subject=String(values.get("subject")||"").trim();
      room.academic_level=String(values.get("academic_level")||"").trim();
      room.description=String(values.get("description")||"").trim();
      setStatus(feedback,"Classroom details saved.","success");
      detail.querySelector(".corcon-classroom-detail-head h2").textContent=room.name;
      button.disabled=false;
      await renderTiles();
    });
    detail.querySelector("[data-archive-room]").addEventListener("click",async event=>{
      const button=event.currentTarget;button.disabled=true;
      const {error}=await client().from("classrooms").update({archived_at:new Date().toISOString()}).eq("id",room.id);
      if(error){button.disabled=false;alert("Classroom could not be archived: "+error.message);return;}
      selectedClassroomId=null;detail.hidden=true;tiles.hidden=false;await renderTiles();
    });
    const assignmentTemplates={
      "critical-reading":{
        title:"Critical Reading & Article Appraisal",
        instructions:"Purpose: Evaluate a scholarly source by examining its question, theoretical context, methods, evidence, and limitations.\n\n1. Provide the full source citation and identify the research question.\n2. Summarize the theoretical or conceptual framework.\n3. Describe the design, sample, measures, and analytic approach.\n4. Summarize the findings without extending beyond what the authors report.\n5. Evaluate at least two strengths and two limitations.\n6. Explain how the source informs or challenges a broader research question.\n7. Identify one question that remains unanswered.\n\nUse your own words. Distinguish the authors' claims from your evaluation and cite the source accurately.",
        rubric:"Research question and conceptual clarity: 0–4 points\nMethod and sample description: 0–4 points\nAccurate summary of findings: 0–4 points\nCritical evaluation of strengths and limitations: 0–4 points\nCitation quality and organization: 0–4 points"
      },
      "research-proposal":{
        title:"Research Proposal",
        instructions:"Purpose: Develop a feasible, evidence-informed research proposal. This is a planning exercise, not permission to recruit participants or collect data.\n\n1. State the research problem and specific question.\n2. Summarize relevant literature and identify the knowledge gap.\n3. Present a theoretical rationale and testable hypothesis or qualitative aims.\n4. Specify the proposed design, population, sampling approach, variables, and measures.\n5. Explain the analysis plan and how uncertainty will be communicated.\n6. Identify ethical considerations, privacy protections, and required review.\n7. Discuss limitations, feasibility, and alternative explanations.\n\nDo not contact participants or collect identifiable or sensitive data as part of this assignment.",
        rubric:"Research question and rationale: 0–4 points\nEvidence synthesis and theory: 0–4 points\nDesign, sampling, and measurement alignment: 0–4 points\nAnalysis and interpretation plan: 0–4 points\nEthics, limitations, and feasibility: 0–4 points"
      },
      "data-analysis":{
        title:"Data Analysis & Interpretation",
        instructions:"Purpose: Analyze the supplied course dataset and communicate what the results do and do not establish. Use only the dataset attached or provided by the instructor.\n\n1. Identify the research question, variables, and units of analysis.\n2. Describe the sample and inspect distributions or category counts.\n3. Justify the statistical method in relation to the design and data structure.\n4. Report the estimate, uncertainty, and relevant effect-size information.\n5. Include an appropriate table or figure with clear labels.\n6. Interpret the result in plain language.\n7. Discuss assumptions, limitations, missing data, and plausible alternative explanations.\n\nDo not describe an association as causal without a design and assumptions that justify that interpretation.",
        rubric:"Data description and quality checks: 0–4 points\nMethod choice and justification: 0–4 points\nAccuracy of calculations and presentation: 0–4 points\nInterpretation and uncertainty: 0–4 points\nLimitations and responsible conclusions: 0–4 points"
      },
      "case-synthesis":{
        title:"Case Study Evidence Synthesis",
        instructions:"Purpose: Integrate information from a fictional educational or research case using a contextual, evidence-informed framework.\n\n1. Identify the central question presented by the case.\n2. Separate observable information from assumptions and interpretations.\n3. Organize relevant biological, cognitive, developmental, relational, and environmental context where appropriate.\n4. Compare at least two plausible explanations supported by the supplied evidence.\n5. Identify what additional information would be needed before drawing stronger conclusions.\n6. Discuss limitations, uncertainty, and ethical considerations.\n7. Recommend appropriate research or support questions without making a diagnosis.\n\nUse only the fictional case materials supplied for this exercise. Do not add real identifying information.",
        rubric:"Accurate case summary and evidence separation: 0–4 points\nCortex and Context integration: 0–4 points\nComparison of explanations: 0–4 points\nUncertainty and information gaps: 0–4 points\nEthical, contextual, and evidence-based reasoning: 0–4 points"
      },
      "literature-review":{
        title:"Literature Review Synthesis",
        instructions:"Purpose: Synthesize a body of scholarly literature around a focused question. This is not a sequence of unrelated article summaries.\n\n1. Define the question and scope of the review.\n2. Explain the source-selection approach and inclusion boundaries.\n3. Organize sources into themes, methods, or competing explanations.\n4. Compare similarities and differences in populations, measures, and findings.\n5. Evaluate the strength and limitations of the available evidence.\n6. Identify agreements, disagreements, and unresolved gaps.\n7. Explain what future research would help resolve the uncertainty.\n\nCite sources and make clear when a statement comes from a source versus your synthesis.",
        rubric:"Question and review scope: 0–4 points\nSource selection and documentation: 0–4 points\nCross-source synthesis: 0–4 points\nCritical evaluation and research gaps: 0–4 points\nCitation accuracy and academic organization: 0–4 points"
      },
      "seminar":{
        title:"Research Seminar Discussion",
        instructions:"Purpose: Prepare a focused, evidence-based contribution to an academic discussion.\n\n1. State the central idea or question in one or two sentences.\n2. Present one claim supported by a credible source or course reading.\n3. Explain the evidence and identify an important limitation.\n4. Connect the topic to a second concept, method, or context.\n5. Pose one open-ended question that invites critical discussion.\n6. Respond respectfully to alternative interpretations and distinguish disagreement from evidence quality.",
        rubric:"Clear central claim: 0–4 points\nUse of relevant evidence: 0–4 points\nCritical attention to limitations: 0–4 points\nConceptual connection: 0–4 points\nDiscussion question and academic communication: 0–4 points"
      }
    };
    const assignmentForm=detail.querySelector("#corcon-create-assignment");
    const templateSelect=assignmentForm.querySelector("#corcon-assignment-template");
    templateSelect.addEventListener("change",()=>{
      const template=assignmentTemplates[templateSelect.value];
      if(!template)return;
      const title=assignmentForm.querySelector('[name="title"]');
      const instructions=assignmentForm.querySelector('[name="instructions"]');
      const rubric=assignmentForm.querySelector('[name="rubric"]');
      if(!title.value.trim()||title.value==="Untitled assignment")title.value=template.title;
      instructions.value=template.instructions;
      rubric.value=template.rubric;
      setStatus(detail.querySelector("#corcon-assignment-status"),"Template loaded. Review and adapt the instructions and rubric before publishing.","info");
    });
    assignmentForm.addEventListener("submit",async event=>{
      event.preventDefault();
      const form=event.currentTarget,values=new FormData(form),button=form.querySelector('button[type="submit"]');
      const feedback=detail.querySelector("#corcon-assignment-status");
      const currentUser=user(),due=String(values.get("due_at")||"");
      const coreInstructions=String(values.get("instructions")||"").trim();
      const rubric=String(values.get("rubric")||"").trim();
      const combinedInstructions=coreInstructions+(rubric?"\n\nEVALUATION RUBRIC\n"+rubric:"");
      if(combinedInstructions.length>10000){setStatus(feedback,"Instructions and rubric together must be no more than 10,000 characters.","error");return;}
      if(!coreInstructions){setStatus(feedback,"Add assignment instructions before publishing.","error");return;}
      button.disabled=true;setStatus(feedback,"Publishing assignment…");
      const {error}=await client().from("classroom_assignments").insert({
        classroom_id:room.id,teacher_id:currentUser.id,
        title:String(values.get("title")||"").trim(),
        instructions:combinedInstructions,
        resource_url:String(values.get("resource_url")||"").trim(),
        due_at:due?new Date(due).toISOString():null,published:true
      });
      if(error){setStatus(feedback,error.message,"error");button.disabled=false;return;}
      form.reset();setStatus(feedback,"Assignment published.","success");button.disabled=false;
      await refreshSelectedClassroom();
    });
    await refreshSelectedClassroom();
    document.dispatchEvent(new CustomEvent("corcon:classroom-opened",{detail:{classroom:room}}));
  }

  async function renderTiles(){
    const tiles=document.getElementById("corcon-classroom-tiles");
    if(!tiles)return;
    tiles.innerHTML='<p class="corcon-classroom-status">Loading your classrooms…</p>';
    try{
      const rooms=await fetchClassrooms();
      const active=rooms.filter(room=>!room.archived_at);
      const archived=rooms.filter(room=>room.archived_at);
      tiles.innerHTML=active.map((room,index)=>`
        <button type="button" class="corcon-classroom-tile" data-open-classroom="${escape(room.id)}">
          <span class="corcon-classroom-tile-index">CLASSROOM ${String(index+1).padStart(2,"0")}</span>
          <span><strong>${escape(room.name)}</strong><small>${escape([room.subject,room.academic_level].filter(Boolean).join(" · ")||"CorCon classroom")}</small></span>
          <span class="corcon-classroom-tile-count">Open classroom →</span>
        </button>`).join("")+
        '<button type="button" class="corcon-classroom-tile corcon-classroom-tile-create" data-open-create><span><span class="corcon-classroom-create-symbol">+</span><strong>Create Classroom</strong><small>Set up another course or class</small></span></button>'+
        (archived.length?'<p class="corcon-classroom-muted" style="grid-column:1/-1">Archived classrooms: '+archived.map(room=>'<button type="button" class="corcon-classroom-secondary" data-restore-classroom="'+escape(room.id)+'">'+escape(room.name)+' · Restore</button>').join(" ")+'</p>':"");
      tiles.querySelectorAll("[data-open-classroom]").forEach(button=>{
        button.addEventListener("click",async()=>{
          const room=rooms.find(item=>item.id===button.dataset.openClassroom);
          if(!room)return;
          try{
            await openClassroom(room);
            if(activeDestination!=="classrooms")showView(activeDestination);
          }catch(error){
            tiles.hidden=false;
            setStatus(tiles,"Unable to open this classroom: "+error.message,"error");
          }
        });
      });
      tiles.querySelector("[data-open-create]").addEventListener("click",()=>{
        const form=document.getElementById("corcon-classroom-create-form");
        form.classList.toggle("is-open");
        if(form.classList.contains("is-open"))form.querySelector("input[name=name]").focus();
      });
      tiles.querySelectorAll("[data-restore-classroom]").forEach(button=>{
        button.addEventListener("click",async()=>{
          button.disabled=true;
          const {error}=await client().from("classrooms").update({archived_at:null}).eq("id",button.dataset.restoreClassroom);
          if(error){button.disabled=false;alert("Classroom could not be restored: "+error.message);return;}
          await renderTiles();
        });
      });
    }catch(error){
      const recursive=/infinite recursion detected in policy for relation ["']classrooms["']/i.test(error.message||"");
      const message=recursive
        ? "The Supabase classroom security policies are still recursive. Apply migration 202612260005_corcon_fix_classroom_rls_recursion.sql in the Supabase SQL Editor, then reload CorCon."
        : "Classrooms could not be loaded: "+error.message;
      tiles.innerHTML='<p class="corcon-classroom-status" data-kind="error">'+escape(message)+'</p>';
    }
  }

  function render(){
    if(account()?.getRole?.()!=="teacher")return;
    const routeIds=new Set(["teacher-classrooms","teacher-rosters","teacher-assignments","teacher-grading","teacher-classroom-analytics","teacher-student-analytics","teacher-lessons","teacher-announcements","teacher-discussions"]);
    const activeRoute=window.location.hash.slice(1);
    const section=document.getElementById(routeIds.has(activeRoute)?activeRoute:"teacher-classrooms");
    if(!section)return;
    const existingManager=document.getElementById("corcon-classroom-manager");
    if(existingManager){
      if(existingManager.parentElement!==section)section.append(existingManager);
      return;
    }
    if(!document.getElementById("corcon-classroom-hub-styles")){
      const style=document.createElement("style");
      style.id="corcon-classroom-hub-styles";style.textContent=styles;document.head.append(style);
    }
    const manager=document.createElement("section");
    manager.id="corcon-classroom-manager";manager.className="corcon-classroom-manager";
    manager.innerHTML=`
      <section class="corcon-classroom-panel" id="corcon-classroom-hub">
        <div class="corcon-classroom-overview"><div><p class="corcon-teacher-kicker">YOUR TEACHING SPACES</p><h2>My Classrooms</h2><p>Select a classroom to open its roster, join code, QR code, assignments, and analytics.</p></div><button type="button" class="corcon-classroom-primary" id="corcon-create-classroom-toggle">+ Create Classroom</button></div>
        <form id="corcon-classroom-create-form" class="corcon-classroom-create-form">
          <div class="corcon-classroom-form">
            <label>Classroom name<input name="name" required minlength="2" maxlength="120" placeholder="e.g. Introduction to Psychology"></label>
            <label>Subject<input name="subject" maxlength="120" placeholder="e.g. Psychology"></label>
            <label>Academic level<input name="academic_level" maxlength="80" placeholder="e.g. High school · Advanced"></label>
            <label class="wide">Description<textarea name="description" maxlength="2000" placeholder="What will students learn in this classroom?"></textarea></label>
            <div class="wide"><button class="corcon-classroom-primary" type="submit">Create classroom</button><button type="button" class="corcon-classroom-secondary" id="corcon-cancel-create">Cancel</button><p class="corcon-classroom-status" id="corcon-create-classroom-status" role="status"></p></div>
          </div>
        </form>
        <div id="corcon-classroom-tiles" class="corcon-classroom-tiles"></div>
        <section id="corcon-classroom-detail" hidden></section>
      </section>`;
    section.append(manager);

    const createForm=manager.querySelector("#corcon-classroom-create-form");
    manager.querySelector("#corcon-create-classroom-toggle").addEventListener("click",()=>{
      createForm.classList.toggle("is-open");
      if(createForm.classList.contains("is-open"))createForm.querySelector("input[name=name]").focus();
    });
    manager.querySelector("#corcon-cancel-create").addEventListener("click",()=>{
      createForm.classList.remove("is-open");createForm.reset();
      setStatus(manager.querySelector("#corcon-create-classroom-status"),"");
    });
    createForm.addEventListener("submit",async event=>{
      event.preventDefault();
      const values=new FormData(createForm),button=createForm.querySelector('[type="submit"]');
      const currentUser=user(),feedback=manager.querySelector("#corcon-create-classroom-status");
      if(!currentUser?.id){setStatus(feedback,"Your account session could not be verified.","error");return;}
      button.disabled=true;setStatus(feedback,"Creating your classroom…");
      const {error}=await client().from("classrooms").insert({
        teacher_id:currentUser.id,
        name:String(values.get("name")||"").trim(),
        subject:String(values.get("subject")||"").trim(),
        academic_level:String(values.get("academic_level")||"").trim(),
        description:String(values.get("description")||"").trim()
      });
      if(error){setStatus(feedback,"Classroom could not be created: "+error.message,"error");button.disabled=false;return;}
      createForm.reset();createForm.classList.remove("is-open");
      setStatus(feedback,"Classroom created.","success");button.disabled=false;
      await renderTiles();
    });
    renderTiles();
  }

  const routeDestinations = {"teacher-classrooms":"classrooms","teacher-rosters":"roster","teacher-assignments":"assignments","teacher-grading":"grading","teacher-classroom-analytics":"overview","teacher-student-analytics":"students","teacher-lessons":"lessons","teacher-announcements":"announcements","teacher-discussions":"discussions"};
  document.addEventListener("corcon:academy-ready",()=>{
    render();
    const destination=routeDestinations[window.location.hash.slice(1)];
    if(destination&&destination!=="classrooms")navigateTo(destination);
  },{once:true});
  async function navigateTo(destination){
    render();
    const manager=document.getElementById("corcon-classroom-manager");
    const tiles=document.getElementById("corcon-classroom-tiles");
    const detail=document.getElementById("corcon-classroom-detail");
    if(!manager||!tiles||!detail)return;

    const allowed=new Set(["classrooms","overview","students","roster","assignments","grading","lessons","announcements","discussions"]);
    activeDestination=allowed.has(destination)?destination:"classrooms";

    const intro=manager.querySelector(".corcon-classroom-overview p");
    const destinationNames={
      classrooms:"Select a classroom to manage its settings, join code, QR code, and enrollment.",
      roster:"Choose the classroom whose student roster you want to review.",
      assignments:"Choose the classroom where you want to create assignments and review submission status.",
      grading:"Choose the classroom whose student work you want to grade.",
      overview:"Choose a classroom to review its overall learning and assignment analytics.",
      students:"Choose a classroom to review individual student analytics.",
      lessons:"Choose a classroom where you want to create and publish lessons.",
      announcements:"Choose a classroom where you want to publish announcements.",
      discussions:"Choose a classroom where you want to manage academic discussions."
    };
    if(intro)intro.textContent=destinationNames[activeDestination];

    selectedClassroomId=null;
    detail.hidden=true;
    tiles.hidden=false;

    if(activeDestination==="classrooms"){
      manager.scrollIntoView({behavior:"smooth",block:"start"});
      return;
    }

    try{
      const rooms=await fetchClassrooms();
      const active=rooms.filter(room=>!room.archived_at);
      if(!active.length){
        const form=document.getElementById("corcon-classroom-create-form");
        if(form){
          form.classList.add("is-open");
          form.scrollIntoView({behavior:"smooth",block:"center"});
          form.querySelector('input[name="name"]')?.focus();
        }else{
          manager.scrollIntoView({behavior:"smooth",block:"start"});
        }
        return;
      }

      if(active.length===1){
        await openClassroom(active[0]);
        showView(activeDestination);
        detail.scrollIntoView({behavior:"smooth",block:"start"});
      }else{
        tiles.scrollIntoView({behavior:"smooth",block:"start"});
      }
    }catch(error){
      tiles.hidden=false;
      tiles.innerHTML='<p class="corcon-classroom-status" data-kind="error">Unable to load your classrooms: '+escape(error.message)+'</p>';
      tiles.scrollIntoView({behavior:"smooth",block:"start"});
    }
  }

  window.addEventListener("hashchange",()=>{
    const destination=routeDestinations[window.location.hash.slice(1)];
    if(!destination)return;
    activeDestination=destination;
    render();
    const manager=document.getElementById("corcon-classroom-manager");
    const tiles=document.getElementById("corcon-classroom-tiles");
    const detail=document.getElementById("corcon-classroom-detail");
    if(!manager||!tiles||!detail)return;
    if(destination==="classrooms"){
      selectedClassroomId=null;
      detail.hidden=true;
      tiles.hidden=false;
    }else if(selectedClassroomId){
      showView(destination);
    }else{
      detail.hidden=true;
      tiles.hidden=false;
    }
  });

  window.CorConTeacherClassrooms=Object.freeze({
    refresh:()=>renderTiles(),
    render,
    navigateTo,
    open:async id=>{const rooms=await fetchClassrooms();const room=rooms.find(item=>item.id===id);if(room)await openClassroom(room);}
  });
})();
