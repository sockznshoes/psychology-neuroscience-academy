(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s), esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const stages=[["frame","Frame","Focus the question, constructs, scope, and purpose."],["context","Context","Map developmental, social, institutional, and environmental conditions."],["evidence","Evidence","Compare source quality, methods, findings, and uncertainty."],["design","Design","Align sampling, measurement, study design, and safeguards."],["analysis","Analysis","Plan data preparation, assumptions, and analytic decisions."],["interpret","Interpret","Separate results from interpretation and test alternatives."],["translate","Translate","Communicate implications responsibly and identify next steps."]];
const skills=["Research question development","Literature searching and source appraisal","Construct operationalization","Measurement reliability and validity","Experimental and quasi-experimental design","Qualitative and mixed-methods reasoning","Statistical reasoning and effect sizes","Research ethics and participant protection","Scientific writing and APA style","Critical interpretation and reproducibility"];
const brain=[
["Prefrontal cortex","Executive and control networks","Supports goal maintenance, planning, working-memory operations, response selection, and flexible regulation. These functions arise from interacting networks, not one isolated control center.","How might task demands and environmental context change executive-control processes?"],
["Hippocampal formation","Medial temporal memory system","Contributes to relational and episodic memory, spatial representation, and organizing experiences across contexts. It interacts with distributed cortical and subcortical systems.","How could a study distinguish encoding, consolidation, and retrieval?"],
["Amygdala","Salience and affective-learning networks","Participates in detecting behaviorally relevant information, affective learning, and coordinating responses with other systems. It is not simply a fear center.","How could attention, prior learning, and context shape responses to salient information?"],
["Cerebellum","Coordination and prediction networks","Contributes to movement coordination and timing, and participates in cognitive and affective networks through connections with distributed cortical systems.","What evidence could distinguish motor from non-motor contributions to a task?"],
["Striatum","Cortico-basal ganglia loops","Participates in action selection, reinforcement learning, habit formation, and motivated behavior through parallel loops with cortical and midbrain systems.","How might reinforcement schedules influence learning and response persistence?"],
["Thalamus","Cortical communication and state regulation","A collection of nuclei involved in routing and coordinating information across cortical and subcortical networks, attention, and state-dependent processing.","Why is it misleading to describe the thalamus as only a passive relay?"]
];
const chemicals=[
["Dopamine","Motivation, reinforcement learning, movement, and prediction-error signalling.","Not simply a pleasure chemical. Effects depend on pathway, receptor, timing, and learning context."],
["Serotonin","Mood-related processes, sleep, appetite, and behavioral regulation.","Diverse receptor families and distributed effects mean one chemical cannot explain a complex psychological state."],
["Acetylcholine","Attention, learning, memory, and neuromuscular signaling.","Its roles differ across central and peripheral nervous systems."],
["GABA","A principal inhibitory neurotransmitter in much of the adult brain.","Inhibition shapes network timing and selectivity; it is not synonymous with sedation."],
["Glutamate","A principal excitatory neurotransmitter in much of the adult brain.","Central to synaptic plasticity and communication, with effects shaped by receptor subtype and location."],
["Norepinephrine","Arousal, vigilance, attention, and adaptive responses to changing demands.","Effects vary with concentration, receptor distribution, and task context."]
];
let db,user,projects=[],evidence=[],notes=[],portfolio=[],publications=[],projectStages=[],lifecycleSchemaAvailable=false,progress,profile,selectedProject=null,selectedLifecycleStage="frame",initializing=false,initialized=false;
const say=(root,msg,kind="info")=>{const n=$(".cx-status",root);if(n){n.textContent=msg;n.dataset.kind=kind;}};
const summary=()=>'<div class="cx-metrics"><div><strong>'+projects.length+'</strong><span>Projects</span></div><div><strong>'+evidence.length+'</strong><span>Evidence records</span></div><div><strong>'+notes.length+'</strong><span>Fieldnotes</span></div><div><strong>'+portfolio.length+'</strong><span>Portfolio items</span></div></div>';
async function loadData(){
 const a=window.CorConAccount;db=a?.getSupabase?.();user=a?.getUser?.();if(!db||!user)throw Error("Sign in to open your private research workspace.");
 const [p,e,n,po,pu,pr,rf]=await Promise.all([
 db.from("corcon_research_projects").select("*").order("updated_at",{ascending:false}),
 db.from("corcon_research_evidence").select("*").order("created_at",{ascending:false}),
 db.from("corcon_research_fieldnotes").select("*").order("created_at",{ascending:false}),
 db.from("corcon_portfolio_items").select("*").order("updated_at",{ascending:false}),
 db.from("corcon_publication_records").select("*").order("updated_at",{ascending:false}),
 db.from("corcon_pathway_progress").select("*").eq("user_id",user.id).eq("pathway_id","corcon-inquiry-cycle").maybeSingle(),
 db.from("corcon_researcher_profiles").select("*").eq("user_id",user.id).maybeSingle()
 ]);
 for(const r of [p,e,n,po,pu,pr,rf])if(r.error)throw r.error;
 projects=p.data||[];evidence=e.data||[];notes=n.data||[];portfolio=po.data||[];publications=pu.data||[];
 const stageResult=await db.from("corcon_research_project_stages").select("*").order("updated_at",{ascending:false});
 if(stageResult.error){
  lifecycleSchemaAvailable=false;projectStages=[];
  if(stageResult.error.code!=="42P01")console.warn("[CorCon project lifecycle] Optional migration 029 is not available:",stageResult.error.message);
 }else{lifecycleSchemaAvailable=true;projectStages=stageResult.data||[];}
 progress=pr.data||{completed_steps:[],current_step:"frame"};profile=rf.data||{research_interests:"",competencies:[],development_goals:"",reflection:""};
}
function renderPathway(root){
 const done=new Set(progress.completed_steps||[]),pct=Math.round(done.size/7*100);
 root.innerHTML='<div class="cx-hero"><div><p class="cx-eyebrow">CORCON RESEARCH PATHWAY</p><h2>From curiosity to defensible research.</h2><p>Move through the seven stages of the CorCon Inquiry Cycle. Your progress is private and saved to your account.</p></div><div class="cx-progress-ring" style="--cx-progress:'+pct+'%"><strong>'+pct+'%</strong><span>complete</span></div></div><section class="cx-panel cx-curriculum-bridge"><p class="cx-eyebrow">ADVANCED RESEARCH CURRICULUM</p><h3>Build the methods behind the project</h3><div class="cx-course-links"><a href="#curriculum"><strong>Advanced Research Design & Methodology</strong><span>Constructs, validity, sampling, causal inference, qualitative and mixed methods.</span></a><a href="#curriculum"><strong>Quantitative Analysis & Statistical Modeling</strong><span>Estimation, effect sizes, regression, missing data, power, and meta-analysis.</span></a><a href="#curriculum"><strong>Prevention Science & Program Evaluation</strong><span>Etiology, intervention theory, implementation, and outcome evaluation.</span></a><a href="#curriculum"><strong>Research Integrity & Open Science</strong><span>Preregistration, reproducibility, measurement fairness, missing-data reasoning, and publication bias.</span></a></div></section>'+summary()+'<div class="cx-stage-grid">'+stages.map((s,i)=>'<button class="cx-stage '+(done.has(s[0])?'is-complete':'')+'" data-stage="'+s[0]+'" type="button"><span>0'+(i+1)+'</span><div><h3>'+s[1]+'</h3><p>'+s[2]+'</p><small>'+(done.has(s[0])?'COMPLETED':'OPEN STAGE')+'</small></div></button>').join("")+'</div><section class="cx-stage-detail"><p class="cx-eyebrow">SELECTED INQUIRY STAGE</p><h3 data-title>Frame</h3><p data-copy>'+stages[0][2]+'</p><div class="cx-stage-actions"><button class="cx-primary" data-toggle type="button">Mark stage complete</button><a class="cx-secondary" href="#project-studio">Open Project Studio ↗</a></div></section><p class="cx-status" role="status"></p>';
 let chosen=stages.find(s=>s[0]===progress.current_step)||stages[0];
 const refresh=()=>{root.querySelector("[data-title]").textContent=chosen[1];root.querySelector("[data-copy]").textContent=chosen[2];root.querySelector("[data-toggle]").textContent=done.has(chosen[0])?"Mark stage incomplete":"Mark stage complete";};
 root.querySelectorAll("[data-stage]").forEach(b=>b.addEventListener("click",()=>{chosen=stages.find(s=>s[0]===b.dataset.stage);root.querySelectorAll("[data-stage]").forEach(x=>x.classList.toggle("is-selected",x===b));refresh();}));
 root.querySelector("[data-toggle]").addEventListener("click",async()=>{done.has(chosen[0])?done.delete(chosen[0]):done.add(chosen[0]);const next=stages.find(s=>!done.has(s[0]))||stages[6];const row={user_id:user.id,pathway_id:"corcon-inquiry-cycle",completed_steps:[...done],current_step:next[0],updated_at:new Date().toISOString()};const {error}=await db.from("corcon_pathway_progress").upsert(row,{onConflict:"user_id,pathway_id"});if(error)return say(root,error.message,"error");progress=row;renderPathway(root);});refresh();
}
function syncProjectSelectors(){
 document.querySelectorAll('#fieldnotes-app select[name="project_id"],#journal-center-app select[name="project_id"],#researcher-profile-app select[name="project_id"]').forEach(select=>{
  const prior=select.value;
  while(select.options.length>1)select.remove(1);
  projects.forEach(project=>{
   const option=document.createElement("option");
   option.value=project.id;option.textContent=project.title;
   select.append(option);
  });
  if(selectedProject&&projects.some(project=>project.id===selectedProject))select.value=selectedProject;
  else if(projects.some(project=>project.id===prior))select.value=prior;
 });
}
function lifecycleMarkup(p){
 if(!lifecycleSchemaAvailable)return '<section class="cx-panel cx-lifecycle-empty"><p class="cx-eyebrow">PROJECT LIFECYCLE</p><h3>Project connections are ready to activate</h3><p>Apply Supabase migration 029 to enable saved stage notes and project links between evidence, publications, and portfolio items. Your existing research workspaces remain available. After applying it, refresh CorCon to activate the connected workflow.</p></section>';
 if(!p)return '<section class="cx-panel cx-lifecycle-empty"><p class="cx-eyebrow">PROJECT LIFECYCLE</p><h3>A connected research journey</h3><p>Create or select a project to work through its seven stages and connect evidence, fieldnotes, references, and outputs.</p></section>';
 const records=projectStages.filter(x=>x.project_id===p.id);
 const complete=new Set(records.filter(x=>x.is_complete).map(x=>x.stage));
 const completed=complete.size,percentage=Math.round(completed/stages.length*100);
 const chosen=stages.find(x=>x[0]===selectedLifecycleStage)||stages.find(x=>x[0]===p.stage)||stages[0];
 const record=records.find(x=>x.stage===chosen[0]);
 const counts={
  evidence:evidence.filter(x=>x.project_id===p.id).length,
  notes:notes.filter(x=>x.project_id===p.id).length,
  references:publications.filter(x=>x.project_id===p.id).length,
  portfolio:portfolio.filter(x=>x.project_id===p.id).length
 };
 return '<section class="cx-panel cx-lifecycle"><div class="cx-lifecycle-heading"><div><p class="cx-eyebrow">CONNECTED RESEARCH PROJECT</p><h3>Project lifecycle</h3><p>Develop one project across seven stages. Notes, evidence, references, and portfolio outputs stay linked to this project.</p></div><div class="cx-lifecycle-progress"><strong>'+percentage+'%</strong><span>'+completed+' of 7 stages complete</span></div></div><div class="cx-lifecycle-track"><span style="width:'+percentage+'%"></span></div><div class="cx-lifecycle-stages">'+stages.map((s,i)=>'<button class="cx-lifecycle-stage '+(s[0]===chosen[0]?'is-active ':'')+(complete.has(s[0])?'is-complete':'')+'" data-lifecycle-stage="'+s[0]+'" type="button"><span class="cx-lifecycle-stage-number">'+(complete.has(s[0])?'✓':String(i+1).padStart(2,"0"))+'</span><strong>'+esc(s[1])+'</strong><small>'+(complete.has(s[0])?'COMPLETE':(s[0]===p.stage?'CURRENT STAGE':'OPEN'))+'</small></button>').join("")+'</div><form id="cx-lifecycle-form" class="cx-lifecycle-detail"><div><p class="cx-eyebrow">STAGE '+String(stages.findIndex(x=>x[0]===chosen[0])+1).padStart(2,"0")+' / 07</p><h4>'+esc(chosen[1])+'</h4><p>'+esc(chosen[2])+'</p></div><label>Working notes for this stage<textarea name="stage_notes" rows="4" maxlength="12000" placeholder="Record the decisions, reasoning, and remaining questions for this stage...">'+esc(record?.notes||"")+'</textarea></label><div class="cx-lifecycle-detail-footer"><label class="cx-lifecycle-complete"><input type="checkbox" name="is_complete" '+(complete.has(chosen[0])?'checked':'')+'> Mark this stage complete</label><button class="cx-primary" type="submit">Save stage</button></div><p class="cx-status" role="status"></p></form><div class="cx-lifecycle-connections"><div><span>Evidence matrix</span><strong>'+counts.evidence+'</strong><a href="#project-studio">Manage evidence</a></div><div><span>Fieldnotes</span><strong>'+counts.notes+'</strong><a href="#fieldnotes">Open fieldnotes</a></div><div><span>Linked references</span><strong>'+counts.references+'</strong><a href="#journal-center">Open journal</a></div><div><span>Portfolio outputs</span><strong>'+counts.portfolio+'</strong><a href="#researcher-profile">Open portfolio</a></div></div><div class="cx-lifecycle-next"><a href="#research">Research Laboratory ↗</a><a href="#statistics">Statistics Laboratory ↗</a><a href="#corcon-institute">CorCon Institute ↗</a></div></section>';
}
function bindLifecycle(root,p){
 if(!p)return;
 root.querySelectorAll("[data-lifecycle-stage]").forEach(button=>button.addEventListener("click",async()=>{
  const stage=button.dataset.lifecycleStage;
  const {error}=await db.from("corcon_research_projects").update({stage,updated_at:new Date().toISOString()}).eq("id",p.id).eq("owner_id",user.id);
  if(error)return say(root,error.message,"error");
  projects=projects.map(x=>x.id===p.id?{...x,stage}:x);
  selectedProject=p.id;selectedLifecycleStage=stage;renderProjects(root);
 }));
 const form=root.querySelector("#cx-lifecycle-form");
 if(form)form.addEventListener("submit",async event=>{
  event.preventDefault();
  const data=new FormData(form),now=new Date().toISOString();
  const prior=projectStages.find(x=>x.project_id===p.id&&x.stage===selectedLifecycleStage);
  const isComplete=data.get("is_complete")==="on";
  const row={owner_id:user.id,project_id:p.id,stage:selectedLifecycleStage,notes:String(data.get("stage_notes")||"").trim(),is_complete:isComplete,completed_at:isComplete?(prior?.completed_at||now):null,updated_at:now};
  const result=await db.from("corcon_research_project_stages").upsert(row,{onConflict:"project_id,stage"}).select().single();
  if(result.error)return say(root,result.error.message,"error");
  projectStages=projectStages.filter(x=>!(x.project_id===p.id&&x.stage===selectedLifecycleStage));
  projectStages.push(result.data);
  renderProjects(root);
  const status=root.querySelector("#cx-lifecycle-form .cx-status");
  if(status){status.textContent="Project stage saved.";status.dataset.kind="success";}
 });
}
function renderProjects(root){
 const priorSelection=selectedProject;const p=selectedProject==="new"?null:(projects.find(x=>x.id===selectedProject)||projects[0]||null);if(p&&priorSelection!==p.id)selectedLifecycleStage=p.stage||"frame";selectedProject=p?.id||"new";if(p)syncProjectSelectors();
 root.innerHTML='<div class="cx-hero"><div><p class="cx-eyebrow">RESEARCH PROJECT STUDIO</p><h2>A working research desk.</h2><p>Take one research question through evidence, design, analysis, interpretation, and scholarly communication. Your project connects the work you create across CorCon.</p></div><div class="cx-hero-mark">CC<br><small>STUDIO</small></div></div>'+summary()+'<div class="cx-two-col"><section class="cx-panel"><p class="cx-eyebrow">PROJECT REGISTER</p><div class="cx-panel-heading"><h3>Your projects</h3><button class="cx-secondary" id="cx-new" type="button">＋ New project</button></div><div class="cx-project-list">'+(projects.length?projects.map(x=>'<button class="cx-project-row '+(x.id===selectedProject?'is-active':'')+'" data-project="'+x.id+'" type="button"><strong>'+esc(x.title)+'</strong><span>'+(lifecycleSchemaAvailable?projectStages.filter(r=>r.project_id===x.id&&r.is_complete).length+'/7 stages':'lifecycle setup pending')+' · '+esc(x.status)+'</span></button>').join(""):'<p class="cx-empty">Your project register is ready for its first research question.</p>')+'</div></section><section class="cx-panel"><p class="cx-eyebrow">PROJECT WORKSHEET</p><h3>'+(p?esc(p.title):"Start a project")+'</h3><form id="cx-project-form" class="cx-form"><label>Project title<input name="title" required maxlength="180" value="'+esc(p?.title||"")+'"></label><label>Research question<textarea name="research_question" rows="3">'+esc(p?.research_question||"")+'</textarea></label><label>Working hypothesis<textarea name="hypothesis" rows="2">'+esc(p?.hypothesis||"")+'</textarea></label><label>Population or context<input name="population" value="'+esc(p?.population||"")+'"></label><label>Variables and operational definitions<input name="variables" value="'+esc((p?.variables||[]).join(", "))+'" placeholder="Predictor, outcome, operational definition"></label><label>Study design<select name="study_design">'+["","Randomized experiment","Quasi-experimental","Longitudinal","Cross-sectional","Correlational","Qualitative","Mixed methods","Systematic review","Other"].map(v=>'<option value="'+v+'" '+(v===(p?.study_design||"")?"selected":"")+'>'+v+'</option>').join("")+'</select></label><label>Inquiry stage<select name="stage">'+stages.map(s=>'<option value="'+s[0]+'" '+(s[0]===(p?.stage||"frame")?"selected":"")+'>'+s[1]+'</option>').join("")+'</select></label><label>Ethics and safeguards<textarea name="ethics_plan" rows="3">'+esc(p?.ethics_plan||"")+'</textarea></label><div class="cx-form-actions"><button class="cx-primary" type="submit">'+(p?"Save project":"Create project")+'</button>'+(p?'<button class="cx-danger" id="cx-delete" type="button">Delete project</button>':"")+'</div><p class="cx-status" role="status"></p></form></section></div>'+lifecycleMarkup(p)+'<section class="cx-panel"><p class="cx-eyebrow">EVIDENCE MATRIX</p><h3>Attach and appraise a scholarly source</h3><form id="cx-evidence-form" class="cx-form cx-form-grid cx-evidence-form"><label>Source title<input name="source_title" required maxlength="300" placeholder="Article or report title"></label><label>Author(s)<input name="authors" placeholder="Author(s)"></label><label>Publication year<input name="publication_year" type="number" min="1500" max="2200" placeholder="Year"></label><label>Source type<select name="source_type">'+["journal article","book","book chapter","report","conference paper","dataset","webpage"].map(x=>'<option>'+x+'</option>').join("")+'</select></label><label>DOI or stable URL<input name="doi_url" placeholder="https://doi.org/..."></label><label>Design and sample<input name="design_sample" placeholder="Design, sample, or materials"></label><label class="cx-span-2">Central finding<textarea name="central_finding" rows="2"></textarea></label><label>Limitations<textarea name="limitations" rows="2"></textarea></label><label>Relevance to this project<textarea name="project_relevance" rows="2"></textarea></label><div class="cx-span-2"><button class="cx-primary" '+(!p?"disabled":"")+' type="submit">Add to project evidence</button></div></form><div class="cx-evidence-list">'+evidence.filter(x=>x.project_id===selectedProject).map(x=>'<article><div><strong>'+esc(x.source_title)+'</strong><span>'+esc(x.authors)+' · '+esc(x.publication_year||"")+'</span><p>'+esc(x.central_finding||"No finding recorded yet.")+'</p><small>'+esc(x.project_relevance||"")+'</small></div></article>').join("")+'</div></section><p class="cx-safety-note">Educational planning only. Do not enter names, contact details, clinical information, or sensitive participant data. This workspace does not grant ethics approval or authorize recruitment or data collection.</p>';
 root.querySelector("#cx-new").onclick=()=>{selectedProject="new";selectedLifecycleStage="frame";renderProjects(root);};
 root.querySelectorAll("[data-project]").forEach(b=>b.onclick=()=>{selectedProject=b.dataset.project;selectedLifecycleStage=projects.find(x=>x.id===selectedProject)?.stage||"frame";renderProjects(root);});
 root.querySelector("#cx-project-form").onsubmit=async ev=>{ev.preventDefault();const f=new FormData(ev.currentTarget),row={owner_id:user.id,title:f.get("title").trim(),research_question:f.get("research_question").trim(),hypothesis:f.get("hypothesis").trim(),population:f.get("population").trim(),variables:f.get("variables").split(",").map(x=>x.trim()).filter(Boolean),study_design:f.get("study_design"),stage:f.get("stage"),ethics_plan:f.get("ethics_plan").trim(),updated_at:new Date().toISOString()};const res=p?await db.from("corcon_research_projects").update(row).eq("id",p.id).select().single():await db.from("corcon_research_projects").insert(row).select().single();if(res.error)return say(root,res.error.message,"error");if(p)projects=projects.map(x=>x.id===p.id?res.data:x);else projects.unshift(res.data);selectedProject=res.data.id;selectedLifecycleStage=res.data.stage||"frame";syncProjectSelectors();renderProjects(root);};
 root.querySelector("#cx-evidence-form").onsubmit=async ev=>{ev.preventDefault();if(!p)return;const f=new FormData(ev.currentTarget),res=await db.from("corcon_research_evidence").insert({owner_id:user.id,project_id:p.id,source_title:f.get("source_title").trim(),authors:f.get("authors").trim(),publication_year:f.get("publication_year")?Number(f.get("publication_year")):null,source_type:f.get("source_type"),doi_url:f.get("doi_url").trim(),design_sample:f.get("design_sample").trim(),central_finding:f.get("central_finding").trim(),limitations:f.get("limitations").trim(),project_relevance:f.get("project_relevance").trim()}).select().single();if(res.error)return say(root,res.error.message,"error");evidence.unshift(res.data);renderProjects(root);};
 bindLifecycle(root,p);
 const del=$("#cx-delete",root);if(del)del.onclick=async()=>{if(!confirm("Delete this project? Its linked evidence, fieldnotes, and stage notes will be deleted. Publications and portfolio items will be kept but detached from the project."))return;const {error}=await db.from("corcon_research_projects").delete().eq("id",p.id);if(error)return say(root,error.message,"error");projects=projects.filter(x=>x.id!==p.id);evidence=evidence.filter(x=>x.project_id!==p.id);notes=notes.filter(x=>x.project_id!==p.id);publications=publications.map(x=>x.project_id===p.id?{...x,project_id:null}:x);portfolio=portfolio.map(x=>x.project_id===p.id?{...x,project_id:null}:x);selectedProject=null;selectedLifecycleStage="frame";projectStages=projectStages.filter(x=>x.project_id!==p.id);syncProjectSelectors();renderProjects(root);};
}
function renderBrain(root){
 root.innerHTML='<div class="cx-hero"><div><p class="cx-eyebrow">INTERACTIVE NEUROSCIENCE CENTER</p><h2>Explore systems, not isolated labels.</h2><p>Select a structure or signaling system to examine function, network context, and research questions.</p></div><div class="cx-hero-mark">NEURO<br><small>ATLAS</small></div></div><div class="cx-brain-layout"><div class="cx-brain-map">'+brain.map((x,i)=>'<button type="button" data-brain="'+i+'" class="'+(!i?"is-selected":"")+'"><span>0'+(i+1)+'</span>'+x[0]+'</button>').join("")+'</div><article class="cx-brain-detail"><p class="cx-eyebrow">BRAIN SYSTEM</p><h3 data-btitle>'+brain[0][0]+'</h3><p class="cx-system-label" data-bsystem>'+brain[0][1]+'</p><p data-bdetail>'+brain[0][2]+'</p><div class="cx-question"><strong>Research question</strong><p data-bquestion>'+brain[0][3]+'</p></div></article></div><section class="cx-panel"><p class="cx-eyebrow">NEUROCHEMICAL SIGNALING</p><h3>Neurotransmitter explorer</h3><div class="cx-transmitter-grid">'+chemicals.map((x,i)=>'<button type="button" data-chem="'+i+'"><strong>'+x[0]+'</strong><span>'+x[1]+'</span></button>').join("")+'</div><article class="cx-transmitter-detail"><strong>Dopamine</strong><p>'+chemicals[0][2]+'</p></article></section><p class="cx-safety-note">Brain functions emerge from distributed, interacting systems. No single region or neurotransmitter explains a complex behavior on its own.</p>';
 root.querySelectorAll("[data-brain]").forEach(b=>b.onclick=()=>{const x=brain[Number(b.dataset.brain)];root.querySelectorAll("[data-brain]").forEach(y=>y.classList.toggle("is-selected",y===b));root.querySelector("[data-btitle]").textContent=x[0];root.querySelector("[data-bsystem]").textContent=x[1];root.querySelector("[data-bdetail]").textContent=x[2];root.querySelector("[data-bquestion]").textContent=x[3];});
 root.querySelectorAll("[data-chem]").forEach(b=>b.onclick=()=>{const x=chemicals[Number(b.dataset.chem)];root.querySelectorAll("[data-chem]").forEach(y=>y.classList.toggle("is-selected",y===b));root.querySelector(".cx-transmitter-detail").innerHTML="<strong>"+esc(x[0])+"</strong><p>"+esc(x[2])+"</p>";});
}
function renderJournal(root){
 root.innerHTML='<div class="cx-hero"><div><p class="cx-eyebrow">ACADEMIC JOURNAL & PUBLICATION CENTER</p><h2>Build a traceable evidence shelf.</h2><p>Save references, track reading, and record critical appraisal notes before relying on a finding.</p></div><div class="cx-hero-mark">APA<br><small>7TH ED.</small></div></div><div class="cx-metrics"><div><strong>'+publications.length+'</strong><span>References</span></div><div><strong>'+publications.filter(x=>x.reading_status==="appraised").length+'</strong><span>Appraised</span></div><div><strong>'+publications.filter(x=>x.reading_status==="cited").length+'</strong><span>Cited</span></div><div><strong>'+publications.filter(x=>x.reading_status==="reading").length+'</strong><span>In progress</span></div></div><section class="cx-panel"><p class="cx-eyebrow">ADD A SOURCE</p><form id="cx-pub-form" class="cx-form cx-form-grid"><label>Title<input name="title" required></label><label>Author(s)<input name="authors"></label><label>Year<input name="publication_year" type="number" min="1500" max="2200"></label><label>Journal / publisher<input name="venue"></label><label>Source type<select name="record_type">'+["journal article","book","book chapter","report","conference paper","dataset","webpage"].map(x=>'<option>'+x+'</option>').join("")+'</select></label><label>DOI or stable URL<input name="doi_url"></label><label>Reading status<select name="reading_status">'+["to read","reading","appraised","cited"].map(x=>'<option>'+x+'</option>').join("")+'</select></label>'+(lifecycleSchemaAvailable?'<label>Linked project<select name="project_id"><option value="">Independent source</option>'+projects.map(x=>'<option value="'+x.id+'" '+(x.id===selectedProject?'selected':'')+'>'+esc(x.title)+'</option>').join("")+'</select></label>':"")+'<label class="cx-span-2">Abstract / appraisal note<textarea name="abstract_note" rows="3"></textarea></label><button class="cx-primary" type="submit">Save reference</button><p class="cx-status" role="status"></p></form></section><section class="cx-panel"><div class="cx-panel-heading"><h3>Your library</h3><input id="cx-search" type="search" placeholder="Search references"></div><div class="cx-source-list" id="cx-source-list"></div></section>';
 const list=$("#cx-source-list",root),draw=q=>{const rows=publications.filter(x=>(x.title+" "+x.authors+" "+x.venue).toLowerCase().includes(q||""));list.innerHTML=rows.length?rows.map(x=>'<article><div><strong>'+esc(x.title)+'</strong><span>'+esc(x.authors)+' · '+esc(x.publication_year||"n.d.")+' · '+esc(x.reading_status)+'</span><p>'+esc(x.abstract_note)+'</p><small>'+esc(x.project_id?(projects.find(q=>q.id===x.project_id)?.title||"Linked project"):"Independent source")+'</small></div><div class="cx-source-actions">'+(x.project_id?'<button data-open-project="'+x.project_id+'">Open project</button>':"")+'<button data-copy="'+x.id+'">Copy citation</button><button data-next="'+x.id+'">Update status</button><button data-remove="'+x.id+'">Delete</button></div></article>').join(""):'<p class="cx-empty">No references match this search.</p>';};
 draw("");$("#cx-search",root).oninput=e=>draw(e.target.value.toLowerCase());
 root.querySelector("#cx-pub-form").onsubmit=async ev=>{ev.preventDefault();const f=new FormData(ev.currentTarget),row={owner_id:user.id,title:f.get("title").trim(),authors:f.get("authors").trim(),publication_year:f.get("publication_year")?Number(f.get("publication_year")):null,venue:f.get("venue").trim(),record_type:f.get("record_type"),doi_url:f.get("doi_url").trim(),reading_status:f.get("reading_status"),abstract_note:f.get("abstract_note").trim(),updated_at:new Date().toISOString()};if(lifecycleSchemaAvailable)row.project_id=f.get("project_id")||null;const res=await db.from("corcon_publication_records").insert(row).select().single();if(res.error)return say(root,res.error.message,"error");publications.unshift(res.data);renderJournal(root);};
 list.onclick=async ev=>{const b=ev.target.closest("button");if(!b)return;if(b.dataset.openProject){selectedProject=b.dataset.openProject;selectedLifecycleStage=projects.find(x=>x.id===selectedProject)?.stage||"frame";window.location.hash="project-studio";renderProjects($("#project-studio-app"));return;}const id=b.dataset.copy||b.dataset.next||b.dataset.remove,p=publications.find(x=>x.id===id);if(!p)return;if(b.dataset.copy){const cite=(p.authors||"Author")+(p.publication_year?" ("+p.publication_year+"). ":" (n.d.). ")+p.title+". "+(p.venue?p.venue+". ":"")+(p.doi_url||"");try{await navigator.clipboard.writeText(cite);b.textContent="Copied";}catch(_){say(root,cite);}}else if(b.dataset.next){const order=["to read","reading","appraised","cited"],next=order[(order.indexOf(p.reading_status)+1)%4],res=await db.from("corcon_publication_records").update({reading_status:next,updated_at:new Date().toISOString()}).eq("id",id);if(res.error)return say(root,res.error.message,"error");p.reading_status=next;draw($("#cx-search",root).value.toLowerCase());}else{const {error}=await db.from("corcon_publication_records").delete().eq("id",id);if(error)return say(root,error.message,"error");publications=publications.filter(x=>x.id!==id);draw($("#cx-search",root).value.toLowerCase());}};
}
function renderProfile(root){
 const chosen=new Set(profile.competencies||[]);
 root.innerHTML='<div class="cx-hero"><div><p class="cx-eyebrow">RESEARCHER DEVELOPMENT PROFILE</p><h2>Your scholarship, made visible.</h2><p>Track developing competencies, research interests, goals, and work that demonstrates your academic growth.</p><button class="cx-secondary" id="cx-export" type="button">Export research archive</button></div><div class="cx-hero-mark">CC<br><small>SCHOLAR</small></div></div>'+summary()+'<div class="cx-two-col"><section class="cx-panel"><p class="cx-eyebrow">RESEARCH IDENTITY</p><h3>Interests and direction</h3><form id="cx-profile-form" class="cx-form"><label>Research interests<textarea name="research_interests" rows="4">'+esc(profile.research_interests)+'</textarea></label><label>Development goals<textarea name="development_goals" rows="4">'+esc(profile.development_goals)+'</textarea></label><label>Research reflection<textarea name="reflection" rows="4">'+esc(profile.reflection)+'</textarea></label><button class="cx-primary">Save profile</button><p class="cx-status" role="status"></p></form></section><section class="cx-panel"><p class="cx-eyebrow">COMPETENCY MAP</p><h3>Skills in development</h3><p>Self-reflection record, not external certification.</p><div class="cx-check-grid">'+skills.map((x,i)=>'<label><input type="checkbox" data-skill="'+i+'" '+(chosen.has(x)?"checked":"")+'> '+esc(x)+'</label>').join("")+'</div><button class="cx-primary" id="cx-skills" type="button">Save competencies</button><p class="cx-status" role="status"></p></section></div><section class="cx-panel"><p class="cx-eyebrow">ACADEMIC PORTFOLIO</p><h3>Curated work and evidence of learning</h3><form id="cx-portfolio-form" class="cx-form cx-form-grid"><label>Title<input name="title" required></label><label>Work type<select name="item_type">'+["research project","literature review","coursework","presentation","reflection","other"].map(x=>'<option>'+x+'</option>').join("")+'</select></label>'+(lifecycleSchemaAvailable?'<label>Linked project<select name="project_id"><option value="">Independent portfolio item</option>'+projects.map(x=>'<option value="'+x.id+'" '+(x.id===selectedProject?'selected':'')+'>'+esc(x.title)+'</option>').join("")+'</select></label>':"")+'<label class="cx-span-2">Summary<textarea name="summary" rows="3"></textarea></label><label>Skills demonstrated<input name="skills" placeholder="Critical appraisal, APA, methods"></label><label>Artifact link<input name="artifact_url" type="url"></label><button class="cx-primary">Add portfolio item</button><p class="cx-status" role="status"></p></form><div class="cx-portfolio-list">'+portfolio.map(x=>'<article><div><strong>'+esc(x.title)+'</strong><span>'+esc(x.item_type)+'</span><p>'+esc(x.summary)+'</p><small>'+esc((x.skills||[]).join(" · "))+'</small><small>'+esc(x.project_id?(projects.find(q=>q.id===x.project_id)?.title||"Linked project"):"Independent item")+'</small></div>'+(x.project_id?'<button data-open-portfolio-project="'+x.project_id+'" type="button">Open project</button>':"")+'<button data-portfolio-remove="'+x.id+'" type="button">Remove</button></article>').join("")+'</div></section><p class="cx-safety-note">Portfolio records are private to your account. Do not add another person&#39;s private information or sensitive research data.</p>';
 root.querySelector("#cx-export").onclick=()=>{const archive={exported_at:new Date().toISOString(),profile,projects,evidence,fieldnotes:notes,portfolio,publications,projectStages,pathway};const blob=new Blob([JSON.stringify(archive,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="corcon-research-archive.json";a.click();URL.revokeObjectURL(url);};
 root.querySelector("#cx-profile-form").onsubmit=async ev=>{ev.preventDefault();const f=new FormData(ev.currentTarget),row={user_id:user.id,research_interests:f.get("research_interests").trim(),development_goals:f.get("development_goals").trim(),reflection:f.get("reflection").trim(),competencies:[...chosen],updated_at:new Date().toISOString()};const {error}=await db.from("corcon_researcher_profiles").upsert(row,{onConflict:"user_id"});if(error)return say(root,error.message,"error");profile=row;say(root,"Researcher profile saved.","success");};
 root.querySelector("#cx-skills").onclick=async()=>{const row={...profile,user_id:user.id,competencies:[...root.querySelectorAll("[data-skill]:checked")].map(x=>skills[Number(x.dataset.skill)]),updated_at:new Date().toISOString()};const {error}=await db.from("corcon_researcher_profiles").upsert(row,{onConflict:"user_id"});if(error)return say(root,error.message,"error");profile=row;say(root,"Competency map saved.","success");};
 root.querySelector("#cx-portfolio-form").onsubmit=async ev=>{ev.preventDefault();const f=new FormData(ev.currentTarget),row={owner_id:user.id,title:f.get("title").trim(),item_type:f.get("item_type"),summary:f.get("summary").trim(),skills:f.get("skills").split(",").map(x=>x.trim()).filter(Boolean),artifact_url:f.get("artifact_url").trim(),updated_at:new Date().toISOString()};if(lifecycleSchemaAvailable)row.project_id=f.get("project_id")||null;const res=await db.from("corcon_portfolio_items").insert(row).select().single();if(res.error)return say(root,res.error.message,"error");portfolio.unshift(res.data);renderProfile(root);};
 root.querySelectorAll("[data-open-portfolio-project]").forEach(b=>b.onclick=()=>{selectedProject=b.dataset.openPortfolioProject;selectedLifecycleStage=projects.find(x=>x.id===selectedProject)?.stage||"frame";window.location.hash="project-studio";renderProjects($("#project-studio-app"));});
 root.querySelectorAll("[data-portfolio-remove]").forEach(b=>b.onclick=async()=>{const {error}=await db.from("corcon_portfolio_items").delete().eq("id",b.dataset.portfolioRemove);if(error)return say(root,error.message,"error");portfolio=portfolio.filter(x=>x.id!==b.dataset.portfolioRemove);renderProfile(root);});
}
function renderNotes(root){
 root.innerHTML='<div class="cx-hero"><div><p class="cx-eyebrow">RESEARCH FIELDNOTES</p><h2>Keep the reasoning, not just the result.</h2><p>Record research decisions, questions, reflections, and next steps in a private dated log.</p></div><div class="cx-hero-mark">LOG<br><small>BOOK</small></div></div><section class="cx-panel"><form id="cx-note-form" class="cx-form"><label>Note title<input name="title" required></label><label>Linked project<select name="project_id"><option value="">No linked project</option>'+projects.map(x=>'<option value="'+x.id+'" '+(x.id===selectedProject?'selected':'')+'>'+esc(x.title)+'</option>').join("")+'</select></label><label>Note type<select name="note_type">'+["research decision","observation","question","reflection","next step"].map(x=>'<option>'+x+'</option>').join("")+'</select></label><label>Fieldnote<textarea name="body" rows="5" required></textarea></label><button class="cx-primary">Save fieldnote</button><p class="cx-status" role="status"></p></form></section><div class="cx-fieldnote-list">'+notes.map(x=>'<article><div><p class="cx-eyebrow">'+esc(x.note_type)+' · '+new Date(x.created_at).toLocaleDateString()+'</p><h3>'+esc(x.title)+'</h3><p>'+esc(x.body)+'</p></div><button data-note-remove="'+x.id+'" type="button">Delete</button></article>').join("")+'</div>';
 root.querySelector("#cx-note-form").onsubmit=async ev=>{ev.preventDefault();const f=new FormData(ev.currentTarget),res=await db.from("corcon_research_fieldnotes").insert({owner_id:user.id,project_id:f.get("project_id")||null,title:f.get("title").trim(),note_type:f.get("note_type"),body:f.get("body").trim()}).select().single();if(res.error)return say(root,res.error.message,"error");notes.unshift(res.data);renderNotes(root);};
 root.querySelectorAll("[data-note-remove]").forEach(b=>b.onclick=async()=>{const {error}=await db.from("corcon_research_fieldnotes").delete().eq("id",b.dataset.noteRemove);if(error)return say(root,error.message,"error");notes=notes.filter(x=>x.id!==b.dataset.noteRemove);renderNotes(root);});
}
function mount(){
 const main=$("#main-content"),nav=$("#academy-navigation");if(!main||!nav)return;
 const pages=[["research-pathway","RESEARCH DEVELOPMENT / CONNECTED PROGRESSION","Research Pathway","Move through the seven-stage CorCon Inquiry Cycle.","research-pathway-app"],["project-studio","RESEARCH DEVELOPMENT / INDEPENDENT INQUIRY","Research Project Studio","Develop a research question, design, safeguards, evidence, and interpretation.","project-studio-app"],["fieldnotes","RESEARCH DEVELOPMENT / TRANSPARENT PROCESS","Research Fieldnotes","A private, dated record of research decisions, questions, and reflections.","fieldnotes-app"],["journal-center","SCHOLARLY COMMUNICATION / EVIDENCE MANAGEMENT","Journal & Publication Center","Organize references, appraise evidence, and manage citation records.","journal-center-app"],["researcher-profile","SCHOLARSHIP / SKILLS & PORTFOLIO","Researcher Development Profile","Track research interests, competencies, goals, and selected academic work.","researcher-profile-app"],["neuroscience-explorer","BIOLOGICAL SCIENCES / INTERACTIVE SYSTEMS","Interactive Neuroscience Explorer","Explore neural systems, brain structures, neurotransmitters, and research questions.","neuroscience-explorer-app"]];
 pages.forEach(p=>{if($("#"+p[0]))return;const s=document.createElement("section");s.id=p[0];s.className="page-section";s.hidden=true;s.innerHTML='<p class="eyebrow">'+p[1]+'</p><h1>'+p[2]+'</h1><p>'+p[3]+'</p><div id="'+p[4]+'" aria-live="polite"></div>';main.append(s);});
 if(!nav.dataset.cxExpansion){nav.dataset.cxExpansion="true";const alreadyPresent=pages.every(p=>nav.querySelector('a[href="#'+p[0]+'"]'));if(!alreadyPresent){const h=document.createElement("div");h.className="sidebar-heading";h.textContent="RESEARCH DEVELOPMENT";nav.append(h);pages.forEach((p,i)=>{const a=document.createElement("a");a.className="nav-link";a.href="#"+p[0];const n=document.createElement("span");n.textContent=String(i+21).padStart(2,"0");a.append(n,document.createTextNode(p[2]));nav.append(a);});}}
}
async function initialize(){
 if(initialized||initializing)return;
 initializing=true;
 mount();
 const roots={pathway:$("#research-pathway-app"),projects:$("#project-studio-app"),brain:$("#neuroscience-explorer-app"),journal:$("#journal-center-app"),profile:$("#researcher-profile-app"),notes:$("#fieldnotes-app")};
 window.CorConAcademicExpansion={
  refresh:initialize,
  getProjects:()=>projects.map(project=>({...project,variables:Array.isArray(project.variables)?[...project.variables]:[]})),
  getProjectSummary:id=>({
   evidence:evidence.filter(item=>item.project_id===id).length,
   fieldnotes:notes.filter(item=>item.project_id===id).length,
   publications:publications.filter(item=>item.project_id===id).length,
   portfolio:portfolio.filter(item=>item.project_id===id).length,
   completedStages:projectStages.filter(item=>item.project_id===id&&item.is_complete).length
  }),
  addProjectEvidence:async(projectId,source={})=>{
   const project=projects.find(item=>item.id===projectId);
   if(!project||!db||!user)throw new Error("Choose a saved shared project before linking this evidence.");
   const title=String(source.title||"").trim();
   if(!title)throw new Error("A source title is required.");
   const row={
    owner_id:user.id,project_id:projectId,source_title:title.slice(0,300),
    authors:String(source.authors||"").trim().slice(0,2000),
    publication_year:Number.isInteger(source.publication_year)?source.publication_year:null,
    source_type:String(source.source_type||"journal article").slice(0,80),
    doi_url:String(source.doi_url||"").trim().slice(0,2000),
    design_sample:String(source.design_sample||"").trim().slice(0,5000),
    central_finding:String(source.central_finding||"").trim().slice(0,5000),
    limitations:String(source.limitations||"").trim().slice(0,5000),
    project_relevance:String(source.project_relevance||"").trim().slice(0,5000)
   };
   const result=await db.from("corcon_research_evidence").insert(row).select().single();
   if(result.error)throw result.error;
   evidence.unshift(result.data);
   const root=$("#project-studio-app");if(root)renderProjects(root);
   return result.data;
  },
  addProjectFieldnote:async(projectId,note={})=>{
   const project=projects.find(item=>item.id===projectId);
   if(!project||!db||!user)throw new Error("Choose a saved shared project before linking this fieldnote.");
   const title=String(note.title||"Research note").trim().slice(0,180);
   const body=String(note.body||"").trim();
   if(!body)throw new Error("A fieldnote needs a body.");
   const allowed=["research decision","observation","question","reflection","next step"];
   const noteType=allowed.includes(note.note_type)?note.note_type:"observation";
   const result=await db.from("corcon_research_fieldnotes").insert({
    owner_id:user.id,project_id:projectId,title,note_type:noteType,body:body.slice(0,12000)
   }).select().single();
   if(result.error)throw result.error;
   notes.unshift(result.data);
   const projectRoot=$("#project-studio-app");if(projectRoot)renderProjects(projectRoot);
   const notesRoot=$("#fieldnotes-app");if(notesRoot)renderNotes(notesRoot);
   return result.data;
  },
  openProject:id=>{
   const project=projects.find(item=>item.id===id);
   if(!project)return false;
   selectedProject=project.id;selectedLifecycleStage=project.stage||"frame";
   const root=$("#project-studio-app");
   if(root)renderProjects(root);
   if(window.location.hash!=="#project-studio")window.location.hash="project-studio";
   return true;
  },
  getCounts:()=>({projects:projects.length,evidence:evidence.length,fieldnotes:notes.length,portfolio:portfolio.length,publications:publications.length,projectStages:projectStages.length,completedProjectStages:projectStages.filter(x=>x.is_complete).length})
 };
 try{
  await loadData();
  renderPathway(roots.pathway);renderProjects(roots.projects);renderBrain(roots.brain);renderJournal(roots.journal);renderProfile(roots.profile);renderNotes(roots.notes);
  initialized=true;
  document.documentElement.dataset.cxExpansion="ready";
  document.dispatchEvent(new Event("corcon:research-projects-ready"));
 }catch(error){
  Object.values(roots).forEach(r=>{
   if(!r)return;
   r.innerHTML='<div class="cx-migration-notice"><p class="cx-eyebrow">DATABASE SETUP REQUIRED</p><h2>Connect your private research workspaces.</h2><p>Migration 026 must be applied before projects, notes, progress, and publications can be saved. Your existing academy data has not been changed.</p><p class="cx-status" role="status">'+esc(error.message)+'</p><button class="cx-primary" type="button" data-cx-retry>Retry workspace connection</button></div>';
   r.querySelector("[data-cx-retry]")?.addEventListener("click",initialize);
  });
  console.warn("[CorCon academic expansion]",error);
 }finally{initializing=false;}
}
document.addEventListener("corcon:academy-ready",initialize,{once:true});
})();
