(() => {
"use strict";
const account=()=>window.CorConAccount;
const db=()=>account()?.getSupabase?.();
const user=()=>account()?.getUser?.();
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const css=`
.corcon-assessment-layout{display:grid;gap:14px;margin-top:12px}
.corcon-assessment-panel{padding:14px;background:var(--color-background);border:1px solid var(--color-border);border-radius:8px}
.corcon-assessment-panel h4{margin:0 0 8px;color:var(--color-heading);font:700 15px var(--font-heading,Georgia,serif)}
.corcon-assessment-form{display:grid;gap:9px}
.corcon-assessment-form label{display:grid;gap:5px;color:var(--color-text);font:600 10px/1.5 var(--font-interface,system-ui)}
.corcon-assessment-form input,.corcon-assessment-form select,.corcon-assessment-form textarea{width:100%;padding:9px 10px;border:1px solid var(--color-border-dark);border-radius:6px;background:var(--color-surface);color:var(--color-text);font:11px/1.5 var(--font-interface,system-ui)}
.corcon-assessment-form textarea{min-height:75px;resize:vertical}
.corcon-assessment-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.corcon-assessment-question{padding:12px;border:1px solid var(--color-border);border-radius:7px;background:var(--color-surface);display:grid;gap:8px}
.corcon-assessment-question h5{margin:0;font:700 12px var(--font-heading,Georgia,serif)}
.corcon-assessment-actions{display:flex;gap:7px;flex-wrap:wrap}
.corcon-assessment-status{min-height:16px;color:var(--color-text-secondary);font:10px/1.6 var(--font-interface,system-ui)}
.corcon-assessment-status[data-kind="error"]{color:#a33b36}
.corcon-assessment-status[data-kind="success"]{color:#4f7548}
.corcon-assessment-item{padding:12px;border:1px solid var(--color-border);border-radius:8px;background:var(--color-surface);display:grid;gap:8px}
.corcon-assessment-item h5{margin:0;color:var(--color-heading);font:700 14px var(--font-heading,Georgia,serif)}
.corcon-assessment-muted{color:var(--color-text-secondary);font:10px/1.6 var(--font-interface,system-ui)}
.corcon-assessment-question label{display:flex;align-items:flex-start;gap:7px;font:11px/1.5 var(--font-interface,system-ui)}
.corcon-assessment-question input[type=radio],.corcon-assessment-question input[type=checkbox]{width:auto;margin-top:2px}
@media(max-width:650px){.corcon-assessment-grid{grid-template-columns:1fr}}
`;
function styles(){if(document.getElementById("corcon-assessment-styles"))return;const s=document.createElement("style");s.id="corcon-assessment-styles";s.textContent=css;document.head.append(s);}
function status(node,message,kind="info"){if(node){node.textContent=message;node.dataset.kind=kind;}}
function lessonCatalog(){
 const banks=window.AcademyLessonQuizzes?.getQuestionBanks?.()||{};
 const lessons=window.CurriculumModule?.getAllLessons?.()||[];
 return Object.entries(banks).filter(([,qs])=>Array.isArray(qs)&&qs.length).map(([id,qs])=>{
  const record=window.CurriculumModule?.getLesson?.(id);
  const lesson=record?.lesson||lessons.find(x=>x.id===id)||{};
  const course=record?.course||{};
  const module=record?.module||{};
  return {lesson_id:id,title:lesson.title||id,description:lesson.description||"",subject:course.department||"Psychology",topic:module.title||lesson.title||id,academic_level:course.level||"All levels",
   questions:qs.map(q=>({question:q.question||q.prompt||"",answers:Array.isArray(q.answers)?q.answers:[],correct:Number(q.correct??0),explanation:q.explanation||""}))};
 });
}
async function syncCatalog(target){
  if(!target)throw new Error("The catalog status area is unavailable.");
  if(!account()?.isDeveloper?.())throw new Error("Developer access is required to update the shared Academy assessment catalog.");
  status(target,"Preparing the trusted Independent Learner question bank…");
  const catalog=lessonCatalog();
  if(!catalog.length)throw new Error("The lesson question bank is not available yet. Reload the academy and try again.");
  const {data,error}=await db().rpc("corcon_sync_academy_assessments",{p_catalog:catalog});
  if(error)throw new Error(error.message||"The Academy assessment catalog could not be synchronized.");
  status(target,"Academy catalog synchronized: "+data+" lesson assessment(s) are available.","success");
  return Number(data)||0;
}
function mountTeacher(detail,room){
 if(!detail||!room||detail.querySelector('[data-classroom-tab="assessments"]'))return;
 styles();
 const nav=detail.querySelector(".corcon-classroom-tabs");
 const host=detail.querySelector(".corcon-classroom-detail");
 if(!nav||!host)return;
 nav.insertAdjacentHTML("beforeend",'<button class="corcon-classroom-secondary corcon-classroom-tab" data-classroom-tab="assessments" aria-pressed="false" type="button">Assessments</button>');
 host.insertAdjacentHTML("beforeend",`
 <section class="corcon-classroom-view" data-classroom-view="assessments">
  <h3>Quizzes & Tests</h3>
  <p class="corcon-classroom-muted">Assign a premade Academy assessment or build your own quiz, unit test, or comprehensive exam.</p>
  <div class="corcon-assessment-layout">
   <section class="corcon-assessment-panel">
    <h4>Academy assessment library</h4>
     <p class="corcon-assessment-muted">The shared Academy question bank is maintained centrally by a Developer. Teachers can assign published Academy assessments here or create their own classroom assessments.</p>
     <div class="corcon-assessment-actions"><button type="button" class="corcon-classroom-secondary" data-assessment-reload>Refresh library</button></div>
    <div data-assessment-library>Loading assessment library…</div>
   </section>
   <section class="corcon-assessment-panel">
    <h4>Create your own assessment</h4>
    <form class="corcon-assessment-form" data-assessment-create>
     <div class="corcon-assessment-grid">
      <label>Assessment title<input name="title" required minlength="2" maxlength="220" placeholder="e.g. Research Methods Unit Test"></label>
      <label>Assessment type<select name="assessment_type"><option value="quiz">Quiz</option><option value="unit_test">Unit test</option><option value="comprehensive_exam">Comprehensive exam</option></select></label>
      <label>Subject<input name="subject" required maxlength="120" placeholder="Psychology"></label>
      <label>Topic / unit<input name="topic" maxlength="180" placeholder="Research methods"></label>
      <label>Academic level<input name="academic_level" maxlength="120" placeholder="AP / introductory / advanced"></label>
      <label>Difficulty<select name="difficulty"><option value="introductory">Introductory</option><option value="intermediate" selected>Intermediate</option><option value="advanced">Advanced</option></select></label>
     </div>
     <label>Description<textarea name="description" maxlength="4000" placeholder="Learning objectives and assessment scope"></textarea></label>
     <div data-question-builder>
      <div class="corcon-assessment-question" data-builder-question>
       <h5>Question 1</h5>
       <label>Question type<select name="question_type"><option value="multiple_choice">Multiple choice</option><option value="multiple_select">Select all that apply</option><option value="true_false">True / false</option><option value="short_response">Short response</option><option value="essay">Written response / essay</option></select></label>
       <label>Prompt<textarea name="prompt" required maxlength="10000"></textarea></label>
       <div data-options-editor>
        <label>Answer options, one per line<textarea name="options" required placeholder="Option A&#10;Option B&#10;Option C&#10;Option D"></textarea></label>
        <label>Correct option number (start at 1)<input name="correct" type="number" min="1" value="1"></label>
       </div>
       <label>Points<input name="points" type="number" min="0.01" max="1000" step="0.5" value="1" required></label>
       <label>Explanation / marking guidance<textarea name="explanation" maxlength="5000"></textarea></label>
      </div>
     </div>
     <div class="corcon-assessment-actions"><button type="button" class="corcon-classroom-secondary" data-add-question>+ Add question</button><button type="submit" class="corcon-classroom-primary">Save assessment</button></div>
     <p class="corcon-assessment-status" data-create-status role="status"></p>
    </form>
   </section>
   <section class="corcon-assessment-panel">
    <h4>Assigned assessments and attempts</h4>
    <div data-assessment-assigned>Loading assigned assessments…</div>
   </section>
  </div>
 </section>`);
 const section=host.querySelector('[data-classroom-view="assessments"]');
 section.dataset.classroomId=room.id;
 section.querySelector("[data-assessment-reload]").addEventListener("click",()=>loadTeacher(section,room.id));
 section.querySelector("[data-add-question]").addEventListener("click",()=>{
  const n=section.querySelectorAll("[data-builder-question]").length+1;
  section.querySelector("[data-question-builder]").insertAdjacentHTML("beforeend",builderQuestion(n));
 });
 section.querySelector("[data-question-builder]").addEventListener("change",e=>{
  if(e.target.name==="question_type")updateQuestionEditor(e.target.closest("[data-builder-question]"));
 });
 section.querySelector("[data-assessment-create]").addEventListener("submit",e=>createAssessment(e,section));
 loadTeacher(section,room.id);
}
function builderQuestion(n){return `<div class="corcon-assessment-question" data-builder-question><h5>Question ${n}</h5><label>Question type<select name="question_type"><option value="multiple_choice">Multiple choice</option><option value="multiple_select">Select all that apply</option><option value="true_false">True / false</option><option value="short_response">Short response</option><option value="essay">Written response / essay</option></select></label><label>Prompt<textarea name="prompt" required maxlength="10000"></textarea></label><div data-options-editor><label>Answer options, one per line<textarea name="options" required placeholder="Option A&#10;Option B&#10;Option C&#10;Option D"></textarea></label><label>Correct option number (start at 1)<input name="correct" type="number" min="1" value="1"></label></div><label>Points<input name="points" type="number" min="0.01" max="1000" step="0.5" value="1" required></label><label>Explanation / marking guidance<textarea name="explanation" maxlength="5000"></textarea></label></div>`;}
function updateQuestionEditor(card){
 const type=card.querySelector('[name="question_type"]').value,box=card.querySelector("[data-options-editor]");
 if(type==="true_false"){box.innerHTML='<label>Correct answer<select name="correct_bool"><option value="true">True</option><option value="false">False</option></select></label>';}
 else if(type==="short_response"||type==="essay"){box.innerHTML='<p class="corcon-assessment-muted">This response will be manually graded by the teacher.</p>';}
 else{box.innerHTML='<label>Answer options, one per line<textarea name="options" required placeholder="Option A&#10;Option B&#10;Option C&#10;Option D"></textarea></label><label>Correct option number(s), starting at 1<input name="correct" type="text" value="1" placeholder="1 or 1,3"></label>';}
}
async function createAssessment(e,root){
 e.preventDefault();const form=e.currentTarget,button=form.querySelector('[type="submit"]'),f=new FormData(form),questions=[];
 for(const card of form.querySelectorAll("[data-builder-question]")){
  const type=card.querySelector('[name="question_type"]').value,prompt=card.querySelector('[name="prompt"]').value.trim(),points=Number(card.querySelector('[name="points"]').value);
  if(!prompt||!Number.isFinite(points)||points<=0){status(form.querySelector("[data-create-status]"),"Every question needs a prompt and a positive point value.","error");return;}
  let options=[],correct=null;
  if(type==="true_false"){correct=card.querySelector('[name="correct_bool"]').value==="true";}
  else if(type==="multiple_choice"||type==="multiple_select"){
   const labels=card.querySelector('[name="options"]').value.split("\n").map(x=>x.trim()).filter(Boolean);
   if(labels.length<2){status(form.querySelector("[data-create-status]"),"Each choice question needs at least two answer options.","error");return;}
   options=labels.map((label,index)=>({value:index,label}));
   const indices=String(card.querySelector('[name="correct"]').value||"1").split(",").map(x=>Number(x.trim())-1);
   if(indices.some(i=>!Number.isInteger(i)||i<0||i>=labels.length)){status(form.querySelector("[data-create-status]"),"Correct option numbers must match the listed options.","error");return;}
   correct=type==="multiple_select"?indices:indices[0];
  }
  questions.push({question_type:type,prompt,options,correct_answer:correct,points,explanation:card.querySelector('[name="explanation"]').value.trim()});
 }
 button.disabled=true;status(form.querySelector("[data-create-status]"),"Saving assessment…");
 const payload={title:String(f.get("title")).trim(),description:String(f.get("description")||""),subject:String(f.get("subject")).trim(),topic:String(f.get("topic")||""),academic_level:String(f.get("academic_level")||""),difficulty:String(f.get("difficulty")),assessment_type:String(f.get("assessment_type")),questions};
 const {data,error}=await db().rpc("corcon_create_assessment",{p_assessment:payload});
 if(error){status(form.querySelector("[data-create-status]"),"Assessment could not be saved: "+error.message,"error");button.disabled=false;return;}
 status(form.querySelector("[data-create-status]"),"Assessment saved. You can now assign it to this classroom.","success");
 form.reset();form.querySelector("[data-question-builder]").innerHTML=builderQuestion(1);button.disabled=false;
 await loadTeacher(root,root.dataset.classroomId);
}
async function loadTeacher(root,classroomId){
 if(!root)return;
 const library=root.querySelector("[data-assessment-library]"),assigned=root.querySelector("[data-assessment-assigned]");
 const [libraryResult,assignmentResult]=await Promise.all([
  db().from("corcon_assessments").select("id,title,description,subject,topic,academic_level,difficulty,assessment_type,source").eq("status","published").order("subject").order("title"),
  db().from("classroom_assessment_assignments").select("id,title,instructions,due_at,time_limit_minutes,max_attempts,published,assessment_id,created_at").eq("classroom_id",classroomId).order("created_at",{ascending:false})
 ]);
 if(libraryResult.error){library.innerHTML='<p class="corcon-assessment-status" data-kind="error">'+esc(libraryResult.error.message)+'</p>';}
 else{
  const list=libraryResult.data||[];
  library.innerHTML=list.length?list.map(a=>`<article class="corcon-assessment-item"><strong>${esc(a.title)}</strong><p class="corcon-assessment-muted">${esc([a.subject,a.topic,a.academic_level,a.difficulty,a.assessment_type.replaceAll("_"," ")].filter(Boolean).join(" · "))} · ${a.source==="academy"?"Academy library":"Teacher-created"}</p><p class="corcon-assessment-muted">${esc(a.description)}</p><form class="corcon-assessment-form" data-assign-assessment data-assessment-id="${esc(a.id)}"><label>Instructions<textarea name="instructions" maxlength="10000" placeholder="What should students focus on?"></textarea></label><div class="corcon-assessment-grid"><label>Due date<input name="due_at" type="datetime-local"></label><label>Time limit (minutes)<input name="time_limit" type="number" min="1" max="600" placeholder="No limit"></label><label>Allowed attempts<input name="attempts" type="number" min="1" max="20" value="1"></label></div><button class="corcon-classroom-primary" type="submit">Assign to this classroom</button><p class="corcon-assessment-status" data-assign-status></p></form></article>`).join(""):'<p class="corcon-assessment-muted">The Academy library is maintained centrally by a Developer. You can create a private assessment here or ask your Academy Developer to refresh the shared catalog.</p>';
  library.querySelectorAll("[data-assign-assessment]").forEach(form=>form.addEventListener("submit",async e=>{
   e.preventDefault();const f=new FormData(form),b=form.querySelector("button"),due=String(f.get("due_at")||"");b.disabled=true;status(form.querySelector("[data-assign-status]"),"Assigning assessment…");
   const {data,error}=await db().rpc("corcon_assign_assessment",{p_classroom_id:classroomId,p_assessment_id:form.dataset.assessmentId,p_title:null,p_instructions:String(f.get("instructions")||""),p_due_at:due?new Date(due).toISOString():null,p_time_limit_minutes:f.get("time_limit")?Number(f.get("time_limit")):null,p_max_attempts:Number(f.get("attempts")||1)});
   if(error){status(form.querySelector("[data-assign-status]"),error.message,"error");b.disabled=false;return;}
   status(form.querySelector("[data-assign-status]"),"Assessment assigned to this classroom.","success");b.disabled=false;await loadTeacher(root,classroomId);
  }));
 }
 if(assignmentResult.error){assigned.innerHTML='<p class="corcon-assessment-status" data-kind="error">'+esc(assignmentResult.error.message)+'</p>';return;}
 const assignments=assignmentResult.data||[];
 if(!assignments.length){assigned.innerHTML='<p class="corcon-assessment-muted">No quizzes or tests have been assigned yet.</p>';return;}
 const attemptResult=await db().from("corcon_assessment_attempts").select("id,assignment_id,student_id,attempt_number,status,started_at,submitted_at,score,total_points,percentage,manual_grading_pending").in("assignment_id",assignments.map(x=>x.id)).order("submitted_at",{ascending:false});
 const attempts=attemptResult.data||[];
 if(attemptResult.error){
  assigned.innerHTML='<p class="corcon-assessment-status" data-kind="error">Assessment attempts could not be loaded: '+esc(attemptResult.error.message)+'</p>';
  return;
 }
 const submittedAttempts=attempts.filter(t=>(t.status==="submitted"||t.status==="graded")&&!t.manual_grading_pending);
 let questionInsights=[];
 if(submittedAttempts.length){
  const answerResult=await db().from("corcon_assessment_answers")
   .select("attempt_id,question_id,is_correct,corcon_assessment_questions(prompt,question_type)")
   .in("attempt_id",submittedAttempts.map(t=>t.id));
  if(!answerResult.error){
   const grouped=new Map();
   (answerResult.data||[]).forEach(answer=>{
    if(typeof answer.is_correct!=="boolean")return;
    const question=answer.corcon_assessment_questions||{};
    if(["short_response","essay"].includes(question.question_type))return;
    const key=answer.question_id;
    const item=grouped.get(key)||{prompt:question.prompt||"Question",responses:0,incorrect:0};
    item.responses++;
    if(!answer.is_correct)item.incorrect++;
    grouped.set(key,item);
   });
   questionInsights=[...grouped.values()].filter(item=>item.responses>=2)
    .sort((a,b)=>(b.incorrect/b.responses)-(a.incorrect/a.responses));
  }else{
   console.info("Question-level analytics are unavailable for this classroom.",answerResult.error.message);
  }
 }
 const profileIds=[...new Set(attempts.map(x=>x.student_id))];let names=new Map();
 if(profileIds.length){const pr=await db().from("corcon_user_profiles").select("user_id,display_name").in("user_id",profileIds);if(!pr.error)(pr.data||[]).forEach(x=>names.set(x.user_id,x.display_name));}
 const submitted=attempts.filter(t=>t.status==="submitted"||t.status==="graded");
 const pending=attempts.filter(t=>t.manual_grading_pending);
 const scored=submitted.filter(t=>t.percentage!==null);
 const average=scored.length?Math.round(scored.reduce((sum,t)=>sum+Number(t.percentage),0)/scored.length*10)/10:null;
 const assignmentPerformance=assignments.map(a=>{
  const records=submitted.filter(t=>t.assignment_id===a.id);
  const numeric=records.filter(t=>t.percentage!==null);
  const mean=numeric.length?Math.round(numeric.reduce((sum,t)=>sum+Number(t.percentage),0)/numeric.length*10)/10:null;
  return '<tr><td>'+esc(a.title)+'</td><td>'+records.length+'</td><td>'+records.filter(t=>t.manual_grading_pending).length+'</td><td>'+(mean===null?'N/A':mean+'%')+'</td></tr>';
 }).join("");
 const performanceTable='<h5>Assessment performance by assignment</h5><div class="corcon-classroom-table-wrap"><table class="corcon-classroom-table"><thead><tr><th>Assessment</th><th>Submitted attempts</th><th>Awaiting review</th><th>Average score</th></tr></thead><tbody>'+assignmentPerformance+'</tbody></table></div>';
 const questionAnalysis=questionInsights.length
  ? '<h5>Questions students found challenging</h5><p class="corcon-assessment-muted">Objective questions only. Results include submitted attempts with automatically scored responses; at least two responses are required before a question is shown.</p><div class="corcon-classroom-table-wrap"><table class="corcon-classroom-table"><thead><tr><th>Question</th><th>Responses</th><th>Incorrect</th><th>Miss rate</th></tr></thead><tbody>'+questionInsights.slice(0,12).map(item=>'<tr><td>'+esc(item.prompt)+'</td><td>'+item.responses+'</td><td>'+item.incorrect+'</td><td>'+Math.round(item.incorrect/item.responses*100)+'%</td></tr>').join('')+'</tbody></table></div>'
  : '<p class="corcon-assessment-muted">Question-level patterns will appear after at least two automatically scored responses are recorded for a question.</p>';
 assigned.innerHTML=performanceTable+'<div class="corcon-classroom-metrics"><div class="corcon-classroom-metric"><span>Assigned assessments</span><strong>'+assignments.length+'</strong></div><div class="corcon-classroom-metric"><span>Total attempts</span><strong>'+attempts.length+'</strong></div><div class="corcon-classroom-metric"><span>Awaiting review</span><strong>'+pending.length+'</strong></div><div class="corcon-classroom-metric"><span>Average submitted score</span><strong>'+(average===null?'N/A':average+'%')+'</strong></div></div><div class="corcon-assessment-grid"><label>Search attempts<input type="search" data-attempt-search placeholder="Search assessment or student"></label><label>Filter attempts<select data-attempt-filter><option value="all">All attempts</option><option value="pending">Awaiting manual grading</option><option value="graded">Scored attempts</option><option value="progress">In progress</option></select></label></div><p class="corcon-assessment-muted" data-attempt-count></p><div data-assignment-attempt-list></div>'+questionAnalysis;
 const attemptList=assigned.querySelector("[data-assignment-attempt-list]"),search=assigned.querySelector("[data-attempt-search]"),filter=assigned.querySelector("[data-attempt-filter]"),count=assigned.querySelector("[data-attempt-count]");
 function renderAssignedAttempts(){
  const query=search.value.trim().toLowerCase(),selected=filter.value;
  const visible=attempts.filter(t=>{
   const assignment=assignments.find(a=>a.id===t.assignment_id),student=names.get(t.student_id)||("Student "+t.student_id.slice(0,8));
   const matchesStatus=selected==="all"||(selected==="pending"&&t.manual_grading_pending)||(selected==="graded"&&t.percentage!==null)||(selected==="progress"&&t.status==="in_progress");
   return matchesStatus&&(!query||[assignment?.title,student].some(value=>String(value||"").toLowerCase().includes(query)));
  });
  count.textContent="Showing "+visible.length+" of "+attempts.length+" attempts.";
  attemptList.innerHTML=assignments.map(a=>{
   const work=visible.filter(t=>t.assignment_id===a.id);
   if(!work.length)return "";
   return `<article class="corcon-assessment-item"><h5>${esc(a.title)}</h5><p class="corcon-assessment-muted">${a.published?"Published":"Draft"} · ${work.length} matching attempt(s)${a.due_at?" · Due "+esc(new Date(a.due_at).toLocaleString()):""} · ${a.max_attempts} allowed attempt(s)</p>${work.map(t=>`<div class="corcon-assessment-question"><strong>${esc(names.get(t.student_id)||("Student "+t.student_id.slice(0,8)))} · Attempt ${t.attempt_number}</strong><p class="corcon-assessment-muted">${esc(t.status)} · ${t.percentage===null?"Awaiting manual grading":esc(t.percentage)+"%"} · ${esc(t.score)}/${esc(t.total_points)}</p><button type="button" class="corcon-classroom-secondary" data-review-attempt="${esc(t.id)}">Review answers</button><div data-attempt-review="${esc(t.id)}"></div></div>`).join("")}</article>`;
  }).join("")||'<p class="corcon-assessment-muted">No attempts match this filter.</p>';
  attemptList.querySelectorAll("[data-review-attempt]").forEach(button=>button.addEventListener("click",()=>reviewAttempt(button,button.dataset.reviewAttempt)));
 }
 search.addEventListener("input",renderAssignedAttempts);filter.addEventListener("change",renderAssignedAttempts);renderAssignedAttempts();
}
async function reviewAttempt(button,attemptId){
 const box=button.parentElement.querySelector("[data-attempt-review]");
 if(box.dataset.loaded==="yes"){box.hidden=!box.hidden;return;}
 box.hidden=false;box.innerHTML="Loading submitted answers…";
 const {data,error}=await db().from("corcon_assessment_answers").select("id,attempt_id,question_id,response,awarded_points,is_correct,teacher_feedback,graded_at,corcon_assessment_questions(prompt,question_type,points,options,correct_answer,explanation)").eq("attempt_id",attemptId);
 if(error){box.innerHTML='<p class="corcon-assessment-status" data-kind="error">'+esc(error.message)+'</p>';return;}
 const answers=data||[];
 box.innerHTML=answers.map(a=>{
  const q=a.corcon_assessment_questions||{},response=JSON.stringify(a.response??"");
  const manual=["short_response","essay"].includes(q.question_type);
  const optionRows=Array.isArray(q.options)?q.options:[];
  const optionLabel=value=>{const match=optionRows.find(option=>String(option.value)===String(value));if(match)return match.label;const index=Number(value);return Number.isInteger(index)&&optionRows[index]?optionRows[index].label:String(value);};
  let correctLabel="";
  if(q.question_type==="multiple_choice")correctLabel=optionLabel(q.correct_answer);
  else if(q.question_type==="multiple_select")correctLabel=(Array.isArray(q.correct_answer)?q.correct_answer:[]).map(optionLabel).join(", ");
  else if(q.question_type==="true_false")correctLabel=q.correct_answer===true?"True":"False";
  return `<article class="corcon-assessment-question"><strong>${esc(q.prompt||"Question")}</strong><p class="corcon-assessment-muted">Student response: ${esc(response)}</p><p class="corcon-assessment-muted">${esc(a.awarded_points)}/${esc(q.points)} points ${a.is_correct===null?"· Manual grading":a.is_correct?"· Correct":"· Incorrect"}</p>${!manual?'<p class="corcon-assessment-muted">Correct answer: '+esc(correctLabel)+'</p>':""}${manual?`<form class="corcon-assessment-form" data-manual-grade data-answer-id="${esc(a.id)}"><label>Points awarded (maximum ${esc(q.points)})<input name="points" type="number" min="0" max="${esc(q.points)}" step="0.5" value="${esc(a.awarded_points)}" required></label><label>Feedback<textarea name="feedback" maxlength="5000">${esc(a.teacher_feedback||"")}</textarea></label><button class="corcon-classroom-primary" type="submit">Save grade</button><p class="corcon-assessment-status"></p></form>`:""}${q.explanation?'<p class="corcon-assessment-muted">Explanation: '+esc(q.explanation)+'</p>':""}</article>`;
 }).join("")||'<p class="corcon-assessment-muted">No answer records were found for this attempt.</p>';
 box.dataset.loaded="yes";
 box.querySelectorAll("[data-manual-grade]").forEach(form=>form.addEventListener("submit",async e=>{
  e.preventDefault();const f=new FormData(form),b=form.querySelector("button");b.disabled=true;
  const {error}=await db().rpc("corcon_grade_assessment_answer",{p_answer_id:form.dataset.answerId,p_points:Number(f.get("points")),p_feedback:String(f.get("feedback")||"")});
  if(error){status(form.querySelector(".corcon-assessment-status"),error.message,"error");b.disabled=false;return;}
  status(form.querySelector(".corcon-assessment-status"),"Grade saved.","success");b.disabled=false;
 }));
}
async function renderStudent(){
 if(!account()?.isClassroomStudent?.())return;
 const home=document.querySelector("#dashboard .corcon-student-home");if(!home)return;
 if(!document.getElementById("corcon-student-assessment-area"))home.insertAdjacentHTML("beforeend",'<section class="corcon-student-learning" id="corcon-student-assessment-area"><section><p class="eyebrow">ASSESSMENTS</p><h2>My Quizzes & Tests</h2><div data-student-assessment-list>Loading assigned assessments…</div></section></section>');
 const root=document.querySelector("[data-student-assessment-list]");
 const {data,error}=await db().from("classroom_assessment_assignments").select("id,title,instructions,due_at,time_limit_minutes,max_attempts,published").eq("published",true).order("due_at",{ascending:true});
 if(error){root.innerHTML='<p class="corcon-assessment-status" data-kind="error">'+esc(error.message)+'</p>';return;}
 const assignments=data||[];
 if(!assignments.length){root.innerHTML='<p class="corcon-assessment-muted">Your teachers have not assigned a quiz or test yet.</p>';return;}
 const results=await Promise.all(assignments.map(async a=>{const r=await db().rpc("corcon_student_assessment_results",{p_assignment_id:a.id});return [a,r.data||[],r.error];}));
 root.innerHTML=results.map(([a,attempts,err])=>{
  const latest=attempts[0],used=attempts.length,remaining=Math.max(0,Number(a.max_attempts)-used);
  const history=attempts.map(t=>'<div class="corcon-assessment-question"><strong>Attempt '+esc(t.attempt_number)+' · '+esc(t.status)+'</strong><p class="corcon-assessment-muted">'+(t.submitted_at?'Submitted '+esc(new Date(t.submitted_at).toLocaleString()):'Not submitted')+' · '+(t.percentage===null?'Awaiting teacher grading':esc(t.percentage)+'%')+' · '+esc(t.score)+' / '+esc(t.total_points)+'</p>'+(t.teacher_feedback?'<p><strong>Teacher feedback:</strong> '+esc(t.teacher_feedback)+'</p>':'')+(t.status==='submitted'||t.status==='graded'?'<button type="button" class="corcon-classroom-secondary" data-review-student-attempt="'+esc(t.attempt_number)+'" data-attempt-id="'+esc(t.attempt_id)+'">Review answers & explanations</button>':'')+'<div data-student-review="'+esc(t.attempt_number)+'"></div></div>').join('');
  return `<article class="corcon-assessment-item" data-student-assignment="${esc(a.id)}" data-used-attempts="${used}" data-max-attempts="${a.max_attempts}"><h5>${esc(a.title)}</h5><p class="corcon-assessment-muted">${a.due_at?"Due "+esc(new Date(a.due_at).toLocaleString()):"No due date"} · ${a.time_limit_minutes?esc(a.time_limit_minutes)+" minute limit":"No time limit"} · ${a.max_attempts} attempt(s) allowed · ${remaining} remaining</p><p>${esc(a.instructions)}</p>${err?'<p class="corcon-assessment-status" data-kind="error">'+esc(err.message)+'</p>':latest?'<p class="corcon-assessment-muted">Latest attempt: '+esc(latest.status)+' · '+(latest.percentage===null?"Awaiting teacher grading":esc(latest.percentage)+"%")+'</p>':""}<div data-student-assessment-history>${history}</div><div data-student-assessment-work></div><button type="button" class="corcon-classroom-primary" data-start-assessment>${latest?.status==="in_progress"?"Continue assessment":used?"Retry assessment":"Start assessment"}</button><p class="corcon-assessment-status" data-student-assessment-status></p></article>`;
 }).join("");
 root.querySelectorAll("[data-student-assignment]").forEach(card=>{
  const id=card.dataset.studentAssignment,button=card.querySelector("[data-start-assessment]");
  if(Number(card.dataset.usedAttempts)>=Number(card.dataset.maxAttempts)){button.disabled=true;button.textContent="All attempts used";}
  button.addEventListener("click",async()=>{
   button.disabled=true;status(card.querySelector("[data-student-assessment-status]"),"Opening assessment…");
   const {data,error}=await db().rpc("corcon_start_assessment",{p_assignment_id:id});
   if(error){status(card.querySelector("[data-student-assessment-status]"),error.message,"error");button.disabled=false;return;}
   renderAttempt(card,data);
  });
  card.querySelectorAll("[data-review-student-attempt]").forEach(reviewButton=>reviewButton.addEventListener("click",async()=>{
   const attemptNumber=reviewButton.dataset.reviewStudentAttempt,box=card.querySelector('[data-student-review="'+attemptNumber+'"]');
   if(box.dataset.loaded==="yes"){box.hidden=!box.hidden;return;}
   reviewButton.disabled=true;box.hidden=false;box.textContent="Loading your answer review…";
   const {data,error}=await db().rpc("corcon_student_assessment_review",{p_attempt_id:reviewButton.dataset.attemptId});
   if(error){box.textContent="Review unavailable: "+error.message;reviewButton.disabled=false;return;}
   box.dataset.loaded="yes";reviewButton.disabled=false;
   box.innerHTML=(data||[]).map((q,index)=>{
     const options=q.question_type==="true_false"&&(!Array.isArray(q.options)||!q.options.length)
      ?[{value:true,label:"True"},{value:false,label:"False"}]:(q.options||[]);let answer="";
    if(q.answer_revealed!==true)answer="Your teacher has not enabled answer explanations for this assessment.";
    else if(q.question_type==="multiple_choice"||q.question_type==="true_false")answer=options.find(o=>String(o.value)===String(q.correct_answer))?.label??String(q.correct_answer);
    else if(q.question_type==="multiple_select"){const keys=Array.isArray(q.correct_answer)?q.correct_answer:[];answer=keys.map(key=>options.find(o=>String(o.value)===String(key))?.label??String(key)).join(", ");}
    else answer=String(q.correct_answer||"Review your teacher's marking guidance.");
    return '<article class="corcon-assessment-question"><strong>Question '+(index+1)+': '+esc(q.prompt)+'</strong><p><strong>Your answer:</strong> '+esc(JSON.stringify(q.response??"No response"))+'</p><p><strong>'+(q.answer_revealed===true?'Correct answer / guidance':'Answer review')+':</strong> '+esc(answer)+'</p><p class="corcon-assessment-muted">'+esc(q.awarded_points)+' / '+esc(q.points)+' points · '+(q.is_correct===null?'Awaiting teacher review':q.is_correct?'Correct':'Needs review')+'</p>'+(q.answer_revealed===true&&q.explanation?'<p><strong>Explanation:</strong> '+esc(q.explanation)+'</p>':'')+(q.teacher_feedback?'<p><strong>Teacher feedback:</strong> '+esc(q.teacher_feedback)+'</p>':'')+'</article>';
   }).join("")||"No answer details are available.";
  }));
 });
}
function renderAttempt(card,attempt){
 const work=card.querySelector("[data-student-assessment-work]"),button=card.querySelector("[data-start-assessment]");
 button.hidden=true;
 const questions=attempt.questions||[];
 work.innerHTML='<form class="corcon-assessment-form" data-student-attempt><p class="corcon-assessment-muted">Attempt '+esc(attempt.attempt_number)+' of '+esc(attempt.max_attempts)+(attempt.time_limit_minutes?" · "+esc(attempt.time_limit_minutes)+" minute limit":"")+'</p>'+questions.map((q,i)=>{
   const options=q.question_type==="true_false"&&(!Array.isArray(q.options)||!q.options.length)
    ?[{value:true,label:"True"},{value:false,label:"False"}]:(q.options||[]);
  let controls="";
   const requiredAttr=q.required===false?"":" required";
  if(q.question_type==="multiple_choice"||q.question_type==="true_false"){
   controls=options.map((o,j)=>'<label><input type="radio" name="q_'+esc(q.id)+'" value="'+esc(JSON.stringify(o.value))+'"' +requiredAttr+'> '+esc(o.label)+'</label>').join("");
  }else if(q.question_type==="multiple_select"){
   controls=options.map(o=>'<label><input type="checkbox" name="q_'+esc(q.id)+'" value="'+esc(JSON.stringify(o.value))+'"> '+esc(o.label)+'</label>').join("");
  }else{
   controls='<textarea name="q_'+esc(q.id)+'"'+requiredAttr+' maxlength="20000" placeholder="Write your response…"></textarea>';
  }
  return '<section class="corcon-assessment-question"><h5>Question '+(i+1)+' · '+esc(q.points)+' point(s)</h5><strong>'+esc(q.prompt)+'</strong>'+controls+'</section>';
 }).join("")+'<button class="corcon-classroom-primary" type="submit">Submit assessment</button><p class="corcon-assessment-status" data-submit-status></p></form>';
 const form=work.querySelector("[data-student-attempt]");
 form.addEventListener("submit",async e=>{
  e.preventDefault();const submit=form.querySelector('[type="submit"]');submit.disabled=true;status(form.querySelector("[data-submit-status]"),"Submitting your answers…");
   const answers=questions.map(q=>{
    const name="q_"+q.id,radios=form.querySelectorAll('input[name="'+name+'"][type="radio"]'),checks=form.querySelectorAll('input[name="'+name+'"][type="checkbox"]');
    let response=null;
    if(radios.length){const selected=[...radios].find(x=>x.checked);if(selected){try{response=JSON.parse(selected.value);}catch(_){response=selected.value;}}}
    else if(checks.length){response=[...checks].filter(x=>x.checked).map(x=>{try{return JSON.parse(x.value);}catch(_){return x.value;}});}
    else{const field=form.elements[name];response=field?.value?.trim()||null;}
    return {question_id:q.id,response};
   });
   const unanswered=answers.find((answer,index)=>{
    if(questions[index]?.required!==true)return false;
    const response=answer.response;
    return response===null||response===undefined||(typeof response==="string"&&!response.trim())||(Array.isArray(response)&&response.length===0);
   });
   if(unanswered){status(form.querySelector("[data-submit-status]"),"Answer every required question before submitting.","error");submit.disabled=false;return;}
  const {data,error}=await db().rpc("corcon_submit_assessment",{p_attempt_id:attempt.attempt_id,p_answers:answers});
  if(error){status(form.querySelector("[data-submit-status]"),error.message,"error");submit.disabled=false;return;}
  form.innerHTML='<h4>Assessment submitted</h4><p>'+(data.percentage===null?"Your objective answers have been scored. Written responses are awaiting teacher review.":"Score: "+esc(data.score)+" / "+esc(data.total_points)+" · "+esc(data.percentage)+"%")+'</p><p class="corcon-assessment-muted">'+(data.manual_grading_pending?"Your teacher will grade the written responses.":"Your result has been recorded.")+'</p>';
  const refreshButton=button.cloneNode(true);button.replaceWith(refreshButton);refreshButton.hidden=false;refreshButton.textContent="Refresh assessment status";refreshButton.disabled=false;refreshButton.addEventListener("click",()=>renderStudent());
 });
}
window.CorConAssessmentUI=Object.freeze({mountTeacher,refreshTeacher:(room)=>{const root=document.querySelector('[data-classroom-view="assessments"]');return root?loadTeacher(root,room.id):Promise.resolve();},syncAcademyCatalog:syncCatalog,renderStudent});
})();