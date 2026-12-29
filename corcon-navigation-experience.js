
/* CorCon Navigation Experience
   Search-first navigation, editorial department transitions, and route context. */
(() => {
  "use strict";
  const $=(selector,root=document)=>root.querySelector(selector);
  const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
  const app=$("#app");
  if(!app || $("#corcon-command-overlay")?.dataset.initialized==="true") return;
  const nav=$("#academy-navigation");
  const getLinks=()=>nav ? Array.from(nav.querySelectorAll("a.nav-link")) : [];

  const departmentParents=Object.freeze({
    "knowledge-base":"encyclopedia","concept-maps":"encyclopedia",
    "researchers":"academic-library","case-studies":"academic-library",
    "planner":"analytics","statistics":"research"
  });
  const departmentParentNames=Object.freeze({
    encyclopedia:"Knowledge Studio","academic-library":"Evidence Library",
    analytics:"Progress Center",research:"Research Laboratory"
  });
  const workspaceCollections={
    encyclopedia:[
      {route:"encyclopedia",label:"Encyclopedia",root:"encyclopedia-app",description:"Psychological theories, concepts, conditions, and academic terminology."},
      {route:"knowledge-base",label:"Knowledge Base",root:"knowledge-base-app",description:"Definitions, explanations, references, and connected concepts."},
      {route:"concept-maps",label:"Concept Maps",root:"concept-maps-app",description:"Visual relationships between theories, mechanisms, and ideas."}
    ],
    "academic-library":[
      {route:"academic-library",label:"Academic Sources",root:"academic-library-app",description:"Research papers, academic publications, textbooks, and citations."},
      {route:"researchers",label:"Researchers",root:"researchers-app",description:"Psychologists, neuroscientists, institutions, and scholarly contributions."},
      {route:"case-studies",label:"Case Studies",root:"case-studies-app",description:"Educational applications of psychological and neurological evidence."}
    ],
    analytics:[
      {route:"analytics",label:"Progress Overview",root:"analytics-app",description:"Learning, assessment, study activity, and knowledge retention."},
      {route:"planner",label:"Study Planner",root:"planner-app",description:"Goals, tasks, deadlines, and study sessions in one connected plan."}
    ],
    research:[
      {route:"research",label:"Research Workspace",root:"research-app",description:"Research questions, study design, literature reviews, and methodology."},
      {route:"statistics",label:"Statistics Lab",root:"statistics-app",description:"Data analysis, statistical reasoning, assumptions, and interpretation."}
    ]
  };
  const navigationGroups = [];
  let navigationSearch = null;
  function organizeNavigation() {
    if (!nav || nav.dataset.organized === "true") return;
    const children = Array.from(nav.children);
    let title = "ACADEMY";
    let headingId = "";
    let groupLinks = [];
    const finish = () => {
      if (!groupLinks.length) return;
      const details = document.createElement("details");
      details.className = "corcon-nav-group";
      details.open = true;
      const summary = document.createElement("summary");
      summary.className = "corcon-nav-group-title";
      summary.textContent = title;
      if (headingId) summary.id = headingId;
      const count = document.createElement("span");
      count.className = "corcon-nav-group-count";
      count.textContent = String(groupLinks.length).padStart(2, "0");
      summary.append(count);
      const list = document.createElement("div");
      list.className = "corcon-nav-group-links";
      groupLinks.forEach(link => list.append(link));
      details.append(summary, list);
      nav.append(details);
      navigationGroups.push({details, links: groupLinks.slice(), summary});
      groupLinks = [];
    };
    children.forEach(node => {
      if (node.classList && node.classList.contains("sidebar-heading")) {
        finish();
        title = node.textContent.trim();
        headingId = node.id || "";
        node.remove();
      } else if (node.matches && node.matches("a.nav-link")) {
        node.classList.add("corcon-nav-group-link");
        groupLinks.push(node);
      } else {
        finish();
        nav.append(node);
      }
    });
    finish();
    if (!navigationSearch) {
      const wrap = document.createElement("div");
      wrap.className = "corcon-nav-search";
      const label = document.createElement("label");
      label.htmlFor = "corcon-department-filter";
      label.textContent = "FIND A DEPARTMENT";
      const field = document.createElement("input");
      field.id = "corcon-department-filter";
      field.type = "search";
      field.placeholder = "Search the academy...";
      field.autocomplete = "off";
      field.setAttribute("aria-label", "Filter academy departments");
      const status = document.createElement("p");
      status.className = "corcon-nav-search-status";
      status.setAttribute("aria-live", "polite");
      status.textContent = "Browse by academic area";
      wrap.append(label, field, status);
      nav.parentNode.insertBefore(wrap, nav);
      navigationSearch = {field, status};
      field.addEventListener("input", () => filterNavigation(field.value));
    }
    nav.dataset.organized = "true";
    refreshNavigationGroups();
  }
  function refreshNavigationStructure() {
    if (!nav) return;
    if (!nav.querySelector(".corcon-nav-group")) {
      if(navigationSearch)navigationSearch.field.value="";
      nav.dataset.organized = "";
      navigationGroups.length = 0;
      organizeNavigation();
    } else {
      refreshNavigationGroups();
    }
  }
  function filterNavigation(query) {
    const q = String(query || "").trim().toLowerCase();
    let matches = 0;
    navigationGroups.forEach(record => {
      let count = 0;
      record.links.forEach(link => {
        const match = !q || link.textContent.toLowerCase().includes(q) || link.getAttribute("href").toLowerCase().includes(q);
        link.classList.toggle("corcon-nav-filtered-out", !match);
        if (match && !link.hidden) count++;
      });
      record.details.hidden = count === 0;
      if (q && count) record.details.open = true;
      matches += count;
    });
    if (navigationSearch) navigationSearch.status.textContent = q ? matches + " departments found" : "Browse by academic area";
  }
  function refreshNavigationGroups() {
    navigationGroups.forEach(record => {
      const activeRoute = record.links.some(link => link.getAttribute("href") === location.hash);
      if (activeRoute) record.details.open = true;
      const count = record.links.filter(link => !link.hidden).length;
      record.details.hidden = count === 0;
      record.summary.querySelector(".corcon-nav-group-count").textContent = String(count).padStart(2, "0");
    });
    if (navigationSearch) filterNavigation(navigationSearch.field.value);
  }

  const overlay=$("#corcon-command-overlay");
  const input=$("#corcon-command-input");
  const results=$("#corcon-command-results");
  const dockLabel=$("#corcon-dock-label");
  const activeLabel=$("#corcon-active-department");
  const progress=$("#corcon-route-progress-fill");
  let selectedIndex=0,filtered=[];
  let previousRouteIndex=null;
  let flowNavigation=null;
  overlay.dataset.initialized="true";
  const visibleLinks=()=>getLinks().filter(a=>(!a.hidden && a.getAttribute("href")!=="#developer-dashboard")||(a.getAttribute("href")==="#developer-dashboard"&&!a.hidden));
  const routeName=a=>a?.textContent.trim().replace(/^\d+\s*/,"").replace(/^(?:↳|→)\s*/,"")||"CorCon Academy";
  const routeId=a=>a?.getAttribute("href")?.slice(1)||"dashboard";
  function menu(open){
    const desktop=window.matchMedia("(min-width: 1000px)").matches;
    const drawerOpen=desktop?false:open;
    document.body.classList.toggle("corcon-menu-open",drawerOpen);
    const button=$("#corcon-menu-toggle"),side=$("#academy-sidebar");
    if(button)button.setAttribute("aria-expanded",String(drawerOpen));
    if(side){
      side.setAttribute("aria-hidden",String(desktop?false:!drawerOpen));
      side.inert=desktop?false:!drawerOpen;
    }
  }
  function command(open){
    overlay.classList.toggle("is-open",open);overlay.setAttribute("aria-hidden",String(!open));
    if(open){menu(false);renderResults("");setTimeout(()=>input.focus(),40);}else input.value="";
  }
  function renderResults(query){
    const q=query.trim().toLowerCase();
    filtered=getLinks().filter(a=>a.getAttribute("href")!=="#developer-dashboard" && (!q||a.textContent.toLowerCase().includes(q)||a.getAttribute("href").toLowerCase().includes(q)));
    selectedIndex=0;results.replaceChildren();
    if(!filtered.length){const empty=document.createElement("div");empty.className="corcon-command-empty";empty.textContent="No departments match that search.";results.append(empty);return;}
    filtered.forEach((a,index)=>{
      const button=document.createElement("button");button.type="button";button.className="corcon-command-result";button.setAttribute("role","option");button.setAttribute("aria-selected",String(index===0));
      const label=document.createElement("span");label.textContent=routeName(a);
      const hint=document.createElement("small");hint.textContent="OPEN DEPARTMENT";
      button.append(label,hint);button.addEventListener("click",()=>go(routeId(a)));results.append(button);
    });
  }
  function go(route){command(false);menu(false);if(location.hash==="#"+route){updateRoute();return;}location.hash=route;}

  function initializeRouteExplorer(){
    const explorer=$("#corcon-route-explorer");
    if(!explorer || explorer.dataset.initialized==="true")return;
    const steps=$$(".corcon-route-step",explorer);
    const number=$("[data-route-detail-number]",explorer);
    const label=$("[data-route-detail-label]",explorer);
    const title=$("[data-route-detail-title]",explorer);
    const description=$("[data-route-detail-description]",explorer);
    const action=$("[data-route-detail-link]",explorer);
    const map=$(".corcon-route-map",explorer);
    if(!steps.length || !number || !label || !title || !description || !action || !map)return;
    function selectStep(step,animate=true){
      const index=steps.indexOf(step);
      if(index<0)return;
      steps.forEach(item=>{
        const active=item===step;
        item.classList.toggle("is-active",active);
        item.setAttribute("aria-pressed",String(active));
      });
      number.textContent=String(index+1).padStart(2,"0");
      label.textContent=step.dataset.routeLabel||"ACADEMIC PATHWAY";
      title.textContent=step.dataset.routeTitle||"Explore CorCon";
      description.textContent=step.dataset.routeCopy||"Choose a department and begin exploring.";
      action.href=step.dataset.routeHref||"#dashboard";
      action.firstChild.textContent=step.dataset.routeAction||"Open department";
      map.style.setProperty("--corcon-route-progress-width",(index/(steps.length-1||1)*76.4)+"%");
      explorer.dataset.activeStage=String(index);
      const detail=$(".corcon-route-detail",explorer);
      if(detail && animate){
        detail.classList.remove("is-changing");
        void detail.offsetWidth;
        detail.classList.add("is-changing");
      }
    }
    steps.forEach(step=>step.addEventListener("click",()=>selectStep(step)));
    explorer.dataset.initialized="true";
    explorer.selectRouteStage=selectStep;
    selectStep(steps[0],false);
  }
  function syncRouteExplorer(route){
    const explorer=$("#corcon-route-explorer");
    if(!explorer || typeof explorer.selectRouteStage!=="function")return;
    const step=$$(".corcon-route-step",explorer).find(item=>item.dataset.routeHref==="#"+route);
    if(step)explorer.selectRouteStage(step,false);
  }


  const departmentConnections = {
    curriculum:["library","flashcards","examinations"],
    library:["curriculum","academic-library","encyclopedia"],
    encyclopedia:["neuroscience","knowledge-base","case-studies"],
    neuroscience:["brain-atlas","encyclopedia","case-studies"],
    "brain-atlas":["neuroscience","encyclopedia","case-studies"],
    flashcards:["curriculum","knowledge-base","examinations"],
    examinations:["curriculum","analytics","flashcards"],
    research:["corcon-institute","academic-library","statistics"],
    "corcon-institute":["research","statistics","academic-library"],
    statistics:["corcon-institute","research","analytics"],
    "academic-library":["research","researchers","case-studies"],
    researchers:["academic-library","encyclopedia","case-studies"],
    "case-studies":["research","encyclopedia","corcon-institute"],
    "research-pathway":["project-studio","curriculum","corcon-institute"],
    "project-studio":["research-pathway","research","journal-center"],
    fieldnotes:["project-studio","researcher-profile","notebook"],
    "journal-center":["academic-library","project-studio","researchers"],
    "researcher-profile":["portfolio","research-pathway","journal-center"],
    "neuroscience-explorer":["neuroscience","brain-atlas","research"],
    "concept-maps":["knowledge-base","neuroscience","curriculum"],
    "knowledge-base":["encyclopedia","concept-maps","notebook"],
    notebook:["planner","portfolio","research"],
    planner:["notebook","analytics","curriculum"],
    analytics:["examinations","planner","statistics"],
    portfolio:["notebook","research","corcon-institute"],
    "research-pathway":["project-studio","curriculum","corcon-institute"],
    "project-studio":["research-pathway","research","journal-center"],
    fieldnotes:["project-studio","researcher-profile","notebook"],
    "journal-center":["academic-library","project-studio","researchers"],
    "researcher-profile":["portfolio","research-pathway","journal-center"],
    "neuroscience-explorer":["neuroscience","brain-atlas","research"],
    settings:["dashboard","portfolio","notebook"],
    "developer-dashboard":["analytics","settings","dashboard"]
  };
  const departmentProfiles = {
    curriculum:{code:"02",kind:"COURSEWORK",title:"Build a connected foundation",mission:"Move through structured courses, modules, and lessons with a clear sense of what comes next.",accent:"#76516c",tint:"#f3eaf1",prompt:"Choose one lesson. Before opening the next one, write down the central claim, one piece of supporting evidence, and one question you still have."},
    library:{code:"03",kind:"RECORDED LEARNING",title:"Follow the evidence in motion",mission:"Use recorded lectures to connect explanations, methods, and real academic conversations.",accent:"#a56c48",tint:"#f7eee6",prompt:"After a recording, summarize the main claim, the method or evidence behind it, and one limitation worth investigating."},
    encyclopedia:{code:"04",kind:"CONCEPT EXPLORATION",title:"Make concepts connect",mission:"Trace psychological terms into theories, mechanisms, examples, and neighboring ideas.",accent:"#66806d",tint:"#edf2ec",prompt:"Choose a term and connect it to one theory, one mechanism, and one real-world example. Note where the example does not fully explain the concept."},
    neuroscience:{code:"05",kind:"BIOLOGICAL FOUNDATIONS",title:"Trace systems across levels",mission:"Move from neural structures and processes to cognition, behavior, and context.",accent:"#4f817c",tint:"#e9f2f0",prompt:"Follow one neural process from structure to function, then identify the behavior or cognitive process it may help support."},
    "brain-atlas":{code:"06",kind:"INTERACTIVE ANATOMY",title:"Explore structure in context",mission:"Use spatial exploration to understand where structures sit and how they relate to wider systems.",accent:"#71608b",tint:"#efedf5",prompt:"Select one structure, locate its neighbors, and record one functional relationship and one reason not to treat that structure as acting alone."},
    flashcards:{code:"07",kind:"ACTIVE RECALL",title:"Retrieve, reflect, reinforce",mission:"Practice recalling terminology and relationships before revealing the answer.",accent:"#b66b63",tint:"#f8ece9",prompt:"Try to define a term before flipping the card. After revealing it, explain the concept in your own words and connect it to a related term."},
    examinations:{code:"08",kind:"PRACTICE & ASSESSMENT",title:"Turn feedback into progress",mission:"Use practice questions and explanations to locate what needs another round of study.",accent:"#98545b",tint:"#f5eaeb",prompt:"For each missed question, identify whether the gap involved recall, interpretation, method selection, or application. Return to the relevant lesson before retrying."},
    research:{code:"09",kind:"RESEARCH DESIGN",title:"Turn curiosity into a study",mission:"Shape researchable questions and align evidence, design, measurement, and interpretation.",accent:"#7d7950",tint:"#f2f0e5",prompt:"Write the research question first. Then identify the population, key variables, study design, and one alternative explanation the design must address."},
    "corcon-institute":{code:"10",kind:"CORCON INQUIRY CYCLE",title:"Follow the full evidence trail",mission:"Use both Cortex and Context lenses across the seven stages of scholarly inquiry.",accent:"#8a5a43",tint:"#f5ece5",prompt:"Take one research idea through Frame, Context, Evidence, Design, Analysis, Interpret, and Translate. Note which stage needs the strongest justification."},
    statistics:{code:"11",kind:"QUANTITATIVE METHODS",title:"Make the numbers answerable",mission:"Connect statistical choices to research questions, measurement, assumptions, and interpretation.",accent:"#4f817d",tint:"#eaf2f0",prompt:"Before choosing a statistical test, name the research question, outcome variable, predictor or grouping variable, measurement level, and relevant assumptions."},
    "academic-library":{code:"12",kind:"SCHOLARLY SOURCES",title:"Build a reliable evidence shelf",mission:"Find, appraise, cite, and organize academic sources with attention to provenance.",accent:"#aa8854",tint:"#f5f0e5",prompt:"For one source, record its research question, design, sample or materials, central finding, and a limitation before adding it to your references."},
    researchers:{code:"13",kind:"PEOPLE IN SCIENCE",title:"Follow the ideas behind the field",mission:"Explore researchers through their questions, methods, collaborations, and scholarly contributions.",accent:"#a56c52",tint:"#f6ece7",prompt:"Compare two researchers by the questions they ask, the methods they use, and how their contributions connect or differ."},
    "case-studies":{code:"14",kind:"APPLIED SCIENCE",title:"Reason carefully from cases",mission:"Use structured cases to distinguish observations, explanations, missing information, and ethical boundaries.",accent:"#8a7661",tint:"#f1ece6",prompt:"Separate what the case directly tells you from what you infer. List missing information and at least one alternative explanation."},
    "concept-maps":{code:"15",kind:"VISUAL KNOWLEDGE",title:"See the relationships, not just the terms",mission:"Build concept networks that make connections, mechanisms, and distinctions visible.",accent:"#88709a",tint:"#f1edf5",prompt:"Add a relationship label to every important connection in a concept map. Use precise links such as predicts, moderates, mediates, depends on, or differs from."},
    "knowledge-base":{code:"16",kind:"KNOWLEDGE MANAGEMENT",title:"Create a connected reference system",mission:"Organize explanations and definitions so ideas can be found and understood in context.",accent:"#6c8668",tint:"#edf2e9",prompt:"For one entry, add a concise definition, a boundary or exception, an example, and links to two related concepts."},
    notebook:{code:"17",kind:"PERSONAL SCHOLARSHIP",title:"Give your thinking somewhere to grow",mission:"Capture notes, annotations, questions, and reflections as your ideas develop.",accent:"#a87855",tint:"#f5eee7",prompt:"Write one note in three parts: what you observed, what you think it means, and what evidence or question should come next."},
    planner:{code:"18",kind:"ACADEMIC ORGANIZATION",title:"Turn intentions into a workable plan",mission:"Connect study goals to small, scheduled actions and visible milestones.",accent:"#63816c",tint:"#eaf1eb",prompt:"Take one academic goal and convert it into a task that can be started in fifteen minutes. Give it a clear finish condition."},
    analytics:{code:"19",kind:"LEARNING ANALYTICS",title:"Read patterns, not isolated scores",mission:"Use progress, study activity, and assessment history to guide the next learning decision.",accent:"#5c8290",tint:"#eaf0f3",prompt:"Look for a pattern across multiple learning activities. Separate what the data show from what they cannot establish."},
    portfolio:{code:"20",kind:"ACADEMIC RECORD",title:"Make your work legible",mission:"Present projects and learning evidence through questions, methods, contributions, and reflection.",accent:"#995c70",tint:"#f4eaf0",prompt:"For one portfolio item, explain the question, your contribution, the process or method, what changed in your thinking, and what you would do next."},
    "research-pathway":{code:"23",kind:"RESEARCH PROGRESSION",title:"Move from curiosity to research",mission:"Connect advanced coursework with each stage of the CorCon Inquiry Cycle.",accent:"#8a5a43",tint:"#f5ece5",prompt:"Choose a stage and record the strongest justification, evidence, or decision needed to move forward."},
    "project-studio":{code:"24",kind:"INDEPENDENT INQUIRY",title:"Build a defensible project",mission:"Keep questions, constructs, variables, design, and safeguards connected in one research workspace.",accent:"#7d7950",tint:"#f2f0e5",prompt:"Check that each variable has an operational definition and that the proposed design can answer the stated question."},
    fieldnotes:{code:"25",kind:"RESEARCH PROCESS",title:"Make the reasoning visible",mission:"Record research decisions, questions, and reflections in a private, dated fieldnote log.",accent:"#8a7661",tint:"#f1ece6",prompt:"Separate what a source directly reports from your interpretation and the next question it raises."},
    "journal-center":{code:"26",kind:"SCHOLARLY COMMUNICATION",title:"Keep an evidence trail",mission:"Organize references and critical appraisal notes so sources can be checked and reused.",accent:"#aa8854",tint:"#f5f0e5",prompt:"Record the source design, sample, central finding, limitation, and relevance before citing it."},
    "researcher-profile":{code:"27",kind:"RESEARCHER DEVELOPMENT",title:"Track the development of your scholarship",mission:"Curate research interests, competencies, goals, and academic work over time.",accent:"#995c70",tint:"#f4eaf0",prompt:"Choose one competency and identify a concrete piece of work that demonstrates practice with it."},
    "neuroscience-explorer":{code:"28",kind:"INTERACTIVE NEUROSCIENCE",title:"Explore neural systems in context",mission:"Connect brain structures and signaling systems to network-level function and testable questions.",accent:"#4f817c",tint:"#eaf2f0",prompt:"Explain one structure's contribution while naming at least one interacting system and a limitation of a simplified explanation."},
    settings:{code:"21",kind:"PERSONAL CONFIGURATION",title:"Shape a workspace that supports study",mission:"Adjust reading, accessibility, motion, and account preferences with intention.",accent:"#82786d",tint:"#f0ede9",prompt:"Review one preference and ask whether it improves clarity, accessibility, or concentration. Keep reduced-motion and readability needs in mind."},
    "developer-dashboard":{code:"22",kind:"PLATFORM STEWARDSHIP",title:"Maintain the academic infrastructure",mission:"Review platform state, account access, and operational changes through a controlled workflow.",accent:"#965b51",tint:"#f3ebe8",prompt:"Before changing platform access, confirm the target account, the requested action, the authorization boundary, and the expected audit trail."}
  };

  const pinnedDepartmentKey = "pnra_pinned_departments";
  let currentDepartmentSection = null;
  let pageProgressFrame = 0;

  function readPinnedDepartments(){
    try{
      const value=JSON.parse(localStorage.getItem(pinnedDepartmentKey)||"[]");
      return Array.isArray(value)?[...new Set(value.filter(item=>typeof item==="string"))]:[];
    }catch(_){return [];}
  }

  function writePinnedDepartments(items){
    try{localStorage.setItem(pinnedDepartmentKey,JSON.stringify([...new Set(items)]));return true;}
    catch(error){console.warn("CorCon saved spaces could not be stored:",error);return false;}
  }

  function renderPinnedSpaces(toolbar,all){
    const list=$(".corcon-pinned-space-list",toolbar);
    const status=$(".corcon-pinned-space-empty",toolbar);
    const pinned=readPinnedDepartments();
    if(!list)return;
    const available=pinned.map(id=>all.find(link=>routeId(link)===id)).filter(Boolean);
    const signature=available.map(link=>routeId(link)).join("|");
    if(list.dataset.signature===signature){
      if(status)status.hidden=available.length>0;
      const existingCount=$(".corcon-pinned-count",toolbar);
      if(existingCount)existingCount.textContent=String(available.length);
      return;
    }
    list.dataset.signature=signature;
    if(status)status.hidden=available.length>0;
    list.replaceChildren();
    available.forEach(link=>{
      const anchor=document.createElement("a");
      anchor.className="corcon-pinned-space-link";
      anchor.href=link.getAttribute("href");
      anchor.textContent=routeName(link);
      list.append(anchor);
    });
    const count=$(".corcon-pinned-count",toolbar);
    if(count)count.textContent=String(available.length);
  }

  function refreshDepartmentPin(toolbar,route){
    const button=$('[data-corcon-action="pin"]',toolbar);
    if(!button)return;
    const pinned=readPinnedDepartments().includes(route);
    button.setAttribute("aria-pressed",String(pinned));
    button.textContent=pinned?"★ Saved space":"☆ Pin space";
    button.classList.toggle("is-pinned",pinned);
  }

  function refreshDepartmentTopics(section,toolbar){
    const rail=$(".corcon-department-topic-links",toolbar);
    const navRail=$(".corcon-department-topic-rail",toolbar);
    if(!rail || !navRail)return;
    const headings=$$("h2,h3",section).filter(heading=>!heading.closest(".corcon-department-controlbar,.corcon-department-masthead,.corcon-related-spaces,.corcon-flow-navigation"));
    const signature=headings.map(heading=>heading.textContent.trim()).join("|");
    if(rail.dataset.signature===signature){
      headings.slice(0,9).forEach((heading,index)=>{
        if(!heading.id)heading.id="corcon-topic-"+section.id+"-"+(index+1);
      });
      return;
    }
    rail.dataset.signature=signature;
    rail.replaceChildren();
    headings.slice(0,9).forEach((heading,index)=>{
      if(!heading.id)heading.id="corcon-topic-"+section.id+"-"+(index+1);
      const anchor=document.createElement("a");
      anchor.href="#"+heading.id;
      anchor.className="corcon-department-topic-link";
      anchor.textContent=heading.textContent.trim().replace(/\s+/g," ").slice(0,54);
      anchor.setAttribute("aria-label","Jump to "+heading.textContent.trim());
      rail.append(anchor);
    });
    navRail.hidden=headings.length===0;
  }

  function setReadingFocus(enabled){
    document.body.classList.toggle("corcon-reading-focus",enabled);
    $$(".corcon-department-controlbar [data-corcon-action='focus']").forEach(button=>{
      button.setAttribute("aria-pressed",String(enabled));
      button.textContent=enabled?"Exit focus":"Focus mode";
    });
  }

  function updateDepartmentProgress(){
    const section=currentDepartmentSection;
    if(!section)return;
    const track=$(".corcon-page-progress-track",section);
    const value=$(".corcon-page-progress-value",section);
    const fill=$(".corcon-page-progress-fill",section);
    if(!track || !value || !fill)return;
    const rect=section.getBoundingClientRect();
    const scrollable=Math.max(section.scrollHeight-window.innerHeight,1);
    const percent=Math.max(0,Math.min(100,Math.round(Math.max(0,-rect.top)/scrollable*100)));
    fill.style.width=percent+"%";
    track.setAttribute("aria-valuenow",String(percent));
    value.textContent=percent+"%";
  }

  function scheduleDepartmentProgress(){
    if(pageProgressFrame)return;
    pageProgressFrame=window.requestAnimationFrame(()=>{
      pageProgressFrame=0;
      updateDepartmentProgress();
    });
  }

  function createDepartmentExperience(section,route,all){
    if(!section || route==="dashboard")return;
    const profile=departmentProfiles[route]||{
      code:"↗",kind:"ACADEMIC WORKSPACE",
      title:"Explore this workspace",
      mission:"Use the connected tools and references in this space to move your work forward.",
      accent:"#8a765b",tint:"#f2eee7",
      prompt:"State the question you are working on, identify the evidence you need, and choose one useful next action."
    };
    section.dataset.corconDepartment=route;
    section.style.setProperty("--corcon-space-accent",profile.accent);
    section.style.setProperty("--corcon-space-tint",profile.tint);

    let toolbar=$(":scope > .corcon-department-controlbar",section);
    if(!toolbar){
      toolbar=document.createElement("section");
      toolbar.className="corcon-department-controlbar";
      toolbar.setAttribute("aria-label",profile.kind+" workspace controls");

      const header=document.createElement("div");
      header.className="corcon-department-control-header";
      const identity=document.createElement("div");
      identity.className="corcon-department-control-identity";
      const mark=document.createElement("span");
      mark.className="corcon-department-control-mark";
      mark.setAttribute("aria-hidden","true");
      mark.textContent=profile.code;
      const copy=document.createElement("div");
      copy.className="corcon-department-control-copy";
      const kicker=document.createElement("span");
      kicker.className="corcon-department-control-kicker";
      kicker.textContent=profile.kind;
      const title=document.createElement("strong");
      title.textContent=profile.title;
      const mission=document.createElement("p");
      mission.textContent=profile.mission;
      copy.append(kicker,title,mission);
      identity.append(mark,copy);

      const actions=document.createElement("div");
      actions.className="corcon-department-control-actions";
      const parentRoute=departmentParents[route];
      if(parentRoute){
        const parentLink=document.createElement("a");
        parentLink.href="#"+parentRoute;
        parentLink.className="corcon-department-parent-link";
        parentLink.textContent="← "+(departmentParentNames[parentRoute]||"Connected space");
        actions.append(parentLink);
      }
      const pin=document.createElement("button");
      pin.type="button";pin.dataset.corconAction="pin";
      pin.addEventListener("click",()=>{
        const items=readPinnedDepartments();
        const next=items.includes(route)?items.filter(item=>item!==route):[...items,route];
        if(!writePinnedDepartments(next))return;
        refreshDepartmentPin(toolbar,route);
        $$(".corcon-department-controlbar").forEach(item=>renderPinnedSpaces(item,getLinks()));
      });
      const focus=document.createElement("button");
      focus.type="button";focus.dataset.corconAction="focus";
      focus.textContent=document.body.classList.contains("corcon-reading-focus")?"Exit focus":"Focus mode";
      focus.setAttribute("aria-pressed",String(document.body.classList.contains("corcon-reading-focus")));
      focus.addEventListener("click",()=>setReadingFocus(!document.body.classList.contains("corcon-reading-focus")));
      const overview=document.createElement("a");
      overview.href="#dashboard";
      overview.className="corcon-department-overview-link";
      overview.textContent="Learning Overview ↗";
      actions.append(pin,focus,overview);
      header.append(identity,actions);

      const progressRow=document.createElement("div");
      progressRow.className="corcon-page-progress";
      const progressLabel=document.createElement("span");
      progressLabel.textContent="PAGE PROGRESS";
      const progressValue=document.createElement("strong");
      progressValue.className="corcon-page-progress-value";
      progressValue.textContent="0%";
      const progressTrack=document.createElement("div");
      progressTrack.className="corcon-page-progress-track";
      progressTrack.setAttribute("role","progressbar");
      progressTrack.setAttribute("aria-label","Current page reading progress");
      progressTrack.setAttribute("aria-valuemin","0");
      progressTrack.setAttribute("aria-valuemax","100");
      progressTrack.setAttribute("aria-valuenow","0");
      const progressFill=document.createElement("span");
      progressFill.className="corcon-page-progress-fill";
      progressTrack.append(progressFill);
      progressRow.append(progressLabel,progressTrack,progressValue);

      const topics=document.createElement("nav");
      topics.className="corcon-department-topic-rail";
      topics.setAttribute("aria-label","Jump to a section in this workspace");
      const topicCaption=document.createElement("span");
      topicCaption.className="corcon-department-topic-caption";
      topicCaption.textContent="ON THIS PAGE";
      const topicLinks=document.createElement("div");
      topicLinks.className="corcon-department-topic-links";
      topics.append(topicCaption,topicLinks);

      const utilities=document.createElement("div");
      utilities.className="corcon-department-control-utilities";
      const fieldNote=document.createElement("details");
      fieldNote.className="corcon-department-field-note";
      const noteSummary=document.createElement("summary");
      noteSummary.textContent="FIELD NOTE · TRY A FOCUSED TASK";
      const noteBody=document.createElement("div");
      noteBody.className="corcon-department-field-note-body";
      const noteText=document.createElement("p");
      noteText.textContent=profile.prompt;
      const copyPrompt=document.createElement("button");
      copyPrompt.type="button";
      copyPrompt.textContent="Copy this prompt";
      const copyStatus=document.createElement("span");
      copyStatus.className="corcon-copy-prompt-status";
      copyStatus.setAttribute("aria-live","polite");
      copyPrompt.addEventListener("click",async()=>{
        try{
          if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(profile.prompt);
          else{
            const temporary=document.createElement("textarea");
            temporary.value=profile.prompt;
            temporary.style.position="fixed";temporary.style.opacity="0";
            document.body.append(temporary);temporary.select();
            const copied=document.execCommand("copy");temporary.remove();
            if(!copied)throw new Error("Copy unavailable");
          }
          copyStatus.textContent="Prompt copied.";
        }catch(_){copyStatus.textContent="Select the prompt above to copy it.";}
      });
      noteBody.append(noteText,copyPrompt,copyStatus);
      fieldNote.append(noteSummary,noteBody);

      const pinnedDetails=document.createElement("details");
      pinnedDetails.className="corcon-pinned-spaces";
      const pinnedSummary=document.createElement("summary");
      pinnedSummary.append(document.createTextNode("YOUR SAVED SPACES "));
      const pinnedCount=document.createElement("span");
      pinnedCount.className="corcon-pinned-count";
      pinnedCount.textContent="0";
      pinnedSummary.append(pinnedCount);
      const pinnedEmpty=document.createElement("p");
      pinnedEmpty.className="corcon-pinned-space-empty";
      pinnedEmpty.textContent="Pin a department to keep it close at hand.";
      const pinnedList=document.createElement("div");
      pinnedList.className="corcon-pinned-space-list";
      pinnedDetails.append(pinnedSummary,pinnedEmpty,pinnedList);
      utilities.append(fieldNote,pinnedDetails);

      toolbar.append(header,progressRow,topics,utilities);
      const masthead=$(":scope > .corcon-department-masthead",section);
      if(masthead)masthead.insertAdjacentElement("afterend",toolbar);
      else section.insertBefore(toolbar,section.firstChild);
    }

    refreshDepartmentPin(toolbar,route);
    renderPinnedSpaces(toolbar,getLinks());
    refreshDepartmentTopics(section,toolbar);
    return toolbar;
  }

  function copyPagePrompt(prompt){return navigator.clipboard?.writeText?.(prompt);}

  function createDepartmentHub(section,route){
    const items=workspaceCollections[route];
    if(!section || !items)return;
    let shell=$(":scope > .corcon-workspace-tabs",section);
    if(!shell){
      shell=document.createElement("section");
      shell.className="corcon-workspace-tabs";
      shell.setAttribute("aria-label",route+" workspace tools");
      const tablist=document.createElement("div");
      tablist.className="corcon-workspace-tablist";
      tablist.setAttribute("role","tablist");
      tablist.setAttribute("aria-label","Choose a workspace tool");
      const panels=document.createElement("div");
      panels.className="corcon-workspace-panels";
      shell.append(tablist,panels);
      const toolbar=$(":scope > .corcon-department-controlbar",section);
      const masthead=$(":scope > .corcon-department-masthead",section);
      if(toolbar)toolbar.insertAdjacentElement("afterend",shell);
      else if(masthead)masthead.insertAdjacentElement("afterend",shell);
      else section.insertBefore(shell,section.firstChild);
    }
    const tablist=$(".corcon-workspace-tablist",shell);
    const panels=$(".corcon-workspace-panels",shell);
    items.forEach(item=>{
      let panel=$("#corcon-workspace-panel-"+item.route);
      if(!panel){
        panel=document.createElement("section");
        panel.className="corcon-workspace-panel";
        panel.id="corcon-workspace-panel-"+item.route;
        panel.setAttribute("role","tabpanel");
        panel.setAttribute("aria-labelledby","corcon-workspace-tab-"+item.route);
        panel.dataset.workspaceRoute=item.route;
        panels.append(panel);
      }
      const root=$("#"+CSS.escape(item.root));
      if(root && root.parentElement!==panel)panel.append(root);
      let tab=$("#corcon-workspace-tab-"+item.route,tablist);
      if(!tab){
        tab=document.createElement("button");
        tab.type="button";
        tab.className="corcon-workspace-tab";
        tab.id="corcon-workspace-tab-"+item.route;
        tab.setAttribute("role","tab");
        tab.setAttribute("aria-controls",panel.id);
        tab.dataset.workspaceRoute=item.route;
        tab.addEventListener("click",()=>go(item.route));
        tab.addEventListener("keydown",event=>{
          const currentIndex=items.findIndex(entry=>entry.route===item.route);
          let nextIndex=currentIndex;
          if(event.key==="ArrowRight")nextIndex=(currentIndex+1)%items.length;
          else if(event.key==="ArrowLeft")nextIndex=(currentIndex-1+items.length)%items.length;
          else if(event.key==="Home")nextIndex=0;
          else if(event.key==="End")nextIndex=items.length-1;
          else return;
          event.preventDefault();
          const destination=items[nextIndex];
          $("#corcon-workspace-tab-"+destination.route,tablist)?.focus();
          go(destination.route);
        });
        tablist.append(tab);
      }
      tab.textContent=item.label;
      let note=$(":scope > .corcon-workspace-panel-description",panel);
      if(!note){
        note=document.createElement("p");
        note.className="corcon-workspace-panel-description";
        note.textContent=item.description;
        panel.insertBefore(note,panel.firstChild);
      }
    });
    const requested=location.hash.slice(1)||route;
    const activeRoute=items.some(item=>item.route===requested)?requested:route;
    items.forEach(item=>{
      const active=item.route===activeRoute;
      const tab=$("#corcon-workspace-tab-"+item.route,tablist);
      const panel=$("#corcon-workspace-panel-"+item.route,panels);
      if(tab){
        tab.classList.toggle("is-active",active);
        tab.setAttribute("aria-selected",String(active));
        tab.tabIndex=active?0:-1;
      }
      if(panel)panel.hidden=!active;
    });
  }

  function prepareWorkspaceConsolidation(){
    Object.keys(workspaceCollections).forEach(route=>{
      const section=$("#"+CSS.escape(route));
      if(section)createDepartmentHub(section,route);
    });
  }

  function createDepartmentConnections(section,route,all){
    if(!section || workspaceCollections[route] || departmentParents[route] || section.querySelector(":scope > .corcon-related-spaces"))return;
    const ids=departmentConnections[route]||["curriculum","library","research"];
    const destinations=ids.map(id=>all.find(link=>routeId(link)===id)).filter(Boolean);
    if(!destinations.length)return;
    const nav=document.createElement("nav");
    nav.className="corcon-related-spaces";
    nav.setAttribute("aria-label","Related academic departments");
    const header=document.createElement("div");
    header.className="corcon-related-heading";
    const intro=document.createElement("div");
    const eyebrow=document.createElement("p");
    eyebrow.className="eyebrow";
    eyebrow.textContent="CONNECTED SPACES";
    const title=document.createElement("strong");
    title.textContent="Continue the inquiry";
    intro.append(eyebrow,title);
    const hint=document.createElement("span");
    hint.textContent="EXPLORE LATERALLY";
    header.append(intro,hint);
    const list=document.createElement("div");
    list.className="corcon-related-list";
    destinations.forEach((destination,index)=>{
      const anchor=document.createElement("a");
      anchor.className="corcon-related-link";
      anchor.href=destination.getAttribute("href");
      anchor.setAttribute("aria-label","Explore related department: "+routeName(destination));
      const number=document.createElement("span");
      number.className="corcon-related-number";
      number.textContent=String(index+1).padStart(2,"0");
      const name=document.createElement("strong");
      name.textContent=routeName(destination);
      const arrow=document.createElement("span");
      arrow.className="corcon-related-arrow";
      arrow.setAttribute("aria-hidden","true");
      arrow.textContent="↗";
      anchor.append(number,name,arrow);
      list.append(anchor);
    });
    nav.append(header,list);
    const masthead=section.querySelector(":scope > .corcon-department-masthead");
    if(masthead)masthead.insertAdjacentElement("afterend",nav);
    else section.insertBefore(nav,section.firstChild);
  }


  function prepareToolWorkspaces(){
    $$("#main-content div[id$='-app']").forEach(root=>{
      root.classList.add("corcon-tool-workspace");
      root.dataset.corconWorkspace=root.id.replace(/-app$/,"");
    });
  }

  function prepareFlowMotion(section){
    if(!section || section.hidden || section.dataset.corconFlowPrepared==="true")return;
    section.dataset.corconFlowPrepared="true";
    const reduced=Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ||
      document.body.classList.contains("pnra-reduced-motion")
    );
    Array.from(section.children).forEach((node,index)=>{
      if(node.dataset.corconFlowMotion==="true")return;
      node.dataset.corconFlowMotion="true";
      node.classList.add("corcon-flow-reveal","is-in-view");
      node.style.setProperty("--corcon-flow-delay",reduced?"0ms":Math.min(index%4,3)*24+"ms");
    });
  }

  function prepareDepartments(){
    const all=getLinks();
    const visible=visibleLinks();
    all.forEach((link,index)=>{
      const route=routeId(link);
      const section=$("#"+CSS.escape(route));
      if(!section || section.id==="dashboard" || departmentParents[route])return;
      const navIndex=visible.findIndex(item=>routeId(item)===(departmentParents[route]||route));
      const displayIndex=navIndex>=0?navIndex+1:visible.length+index+1;
      let masthead=$(":scope > .corcon-department-masthead",section);
      if(!masthead){
        const eyebrow=$(":scope > .eyebrow",section);
        const heading=$(":scope > h1",section);
        const description=heading?.nextElementSibling;
        if(eyebrow && heading && description && description.tagName==="P"){
          masthead=document.createElement("header");
          masthead.className="corcon-department-masthead";
          masthead.dataset.index=String(displayIndex).padStart(2,"0");
          const indexLabel=document.createElement("div");
          indexLabel.className="corcon-department-index";
          const number=document.createElement("strong");
          number.textContent=String(displayIndex).padStart(2,"0")+" / "+String(visible.length).padStart(2,"0");
          const caption=document.createElement("span");
          caption.textContent=departmentParents[route]?"CONNECTED TOOL":"ACADEMIC SPACE";
          indexLabel.append(number,caption);
          masthead.append(eyebrow,heading,description,indexLabel);
          section.insertBefore(masthead,section.firstChild);
          heading.id=heading.id||"corcon-heading-"+section.id;
          section.setAttribute("aria-labelledby",heading.id);
        }
      }
      createDepartmentExperience(section,route,all);
      createDepartmentHub(section,route);
      createDepartmentConnections(section,route,all);
    });
  }

  function updateRoute(){
    const route=location.hash.slice(1)||"dashboard";
    const all=visibleLinks();
    const parentRoute=departmentParents[route]||route;
    const current=all.find(a=>routeId(a)===parentRoute)||getLinks().find(a=>routeId(a)===route);
    const index=Math.max(0,all.indexOf(current));
    const section=$("#"+CSS.escape(parentRoute));
    const pageTitle=section?.querySelector("h1")?.textContent?.trim()||routeName(current);
    if(dockLabel)dockLabel.textContent=pageTitle;
    if(activeLabel)activeLabel.textContent=pageTitle.toUpperCase();
    if(progress)progress.style.width=((index+1)/Math.max(all.length,1)*100)+"%";
    getLinks().forEach(a=>{
      const active=routeId(a)===parentRoute;
      a.classList.toggle("active",active);
      if(active)a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
    syncRouteExplorer(parentRoute);
    if(section){
      currentDepartmentSection=section;
      createDepartmentExperience(section,parentRoute,getLinks());
      createDepartmentHub(section,parentRoute);
    }else currentDepartmentSection=null;
    setReadingFocus(parentRoute==="dashboard"?false:document.body.classList.contains("corcon-reading-focus"));
    navigationGroups.forEach(record=>{if(current && record.links.includes(current))record.details.open=true;});
    refreshNavigationGroups();
    updateFlowNavigator(all,current,index);
    if(section){
      const direction=previousRouteIndex===null || index>=previousRouteIndex ? "forward" : "backward";
      section.classList.remove("corcon-page-refresh","corcon-flow-enter-forward","corcon-flow-enter-backward");
      section.classList.add("corcon-flow-enter-"+direction);
      section.setAttribute("data-flow-direction",direction);
    }
    if(previousRouteIndex!==null && previousRouteIndex!==index)window.scrollTo(0,0);
    previousRouteIndex=index;
    menu(false);
    window.requestAnimationFrame(()=>prepareFlowMotion(section));
  }

  function createFlowNavigator(){
    if(flowNavigation)return;
    const main=$("#main-content");
    if(!main)return;
    const wrapper=document.createElement("nav");
    wrapper.className="corcon-flow-navigation";
    wrapper.setAttribute("aria-label","Continue through the Academy");
    const heading=document.createElement("div");
    heading.className="corcon-flow-heading";
    const kicker=document.createElement("span");
    kicker.textContent="THE ACADEMIC ROUTE";
    const step=document.createElement("span");
    step.className="corcon-flow-step";
    heading.append(kicker,step);
    const journey=document.createElement("div");
    journey.className="corcon-flow-journey";
    const previous=document.createElement("a");
    previous.className="corcon-flow-destination corcon-flow-previous";
    const previousLabel=document.createElement("span");
    previousLabel.textContent="PREVIOUS SPACE";
    const previousName=document.createElement("strong");
    previous.append(previousLabel,previousName);
    const center=document.createElement("div");
    center.className="corcon-flow-current";
    const track=document.createElement("span");
    track.className="corcon-flow-track";
    const fill=document.createElement("span");
    track.append(fill);
    const group=document.createElement("small");
    const currentName=document.createElement("strong");
    const currentHint=document.createElement("span");
    currentHint.textContent="Continue exploring the connected Academy";
    center.append(track,group,currentName,currentHint);
    const next=document.createElement("a");
    next.className="corcon-flow-destination corcon-flow-next";
    const nextLabel=document.createElement("span");
    nextLabel.textContent="NEXT SPACE";
    const nextName=document.createElement("strong");
    next.append(nextLabel,nextName);
    journey.append(previous,center,next);
    wrapper.append(heading,journey);
    main.append(wrapper);
    flowNavigation={wrapper,step,previous,previousName,next,nextName,group,currentName,fill};
  }
  function updateFlowNavigator(all,current,index){
    if(!flowNavigation)createFlowNavigator();
    if(!flowNavigation)return;
    const total=all.length;
    const previous=all[index-1];
    const next=all[index+1];
    flowNavigation.wrapper.hidden=!current;
    flowNavigation.step.textContent=String(index+1).padStart(2,"0")+" / "+String(total).padStart(2,"0");
    flowNavigation.group.textContent=current?.closest(".corcon-nav-group")?.querySelector("summary")?.firstChild?.textContent?.trim()||"ACADEMY";
    flowNavigation.currentName.textContent=routeName(current);
    flowNavigation.fill.style.width=((index+1)/Math.max(total,1)*100)+"%";
    flowNavigation.previous.hidden=!previous;
    flowNavigation.next.hidden=!next;
    if(previous){
      flowNavigation.previous.href=previous.getAttribute("href");
      flowNavigation.previousName.textContent=routeName(previous);
      flowNavigation.previous.setAttribute("aria-label","Previous department: "+routeName(previous));
    }
    if(next){
      flowNavigation.next.href=next.getAttribute("href");
      flowNavigation.nextName.textContent=routeName(next);
      flowNavigation.next.setAttribute("aria-label","Next department: "+routeName(next));
    }
  }

  function moveRoute(direction){
    const all=visibleLinks(),route=location.hash.slice(1)||"dashboard",parentRoute=departmentParents[route]||route,index=all.findIndex(a=>routeId(a)===parentRoute),next=Math.min(all.length-1,Math.max(0,index+direction));
    if(all[next])go(routeId(all[next]));
  }
  window.addEventListener("scroll",scheduleDepartmentProgress,{passive:true});
  window.addEventListener("resize",scheduleDepartmentProgress,{passive:true});
  $("#corcon-menu-toggle")?.addEventListener("click",()=>menu(!document.body.classList.contains("corcon-menu-open")));
  $("#corcon-search-toggle")?.addEventListener("click",()=>command(true));
  $("#corcon-nav-backdrop")?.addEventListener("click",()=>menu(false));
  $("#corcon-menu-close")?.addEventListener("click",()=>menu(false));
  $("#corcon-command-close")?.addEventListener("click",()=>command(false));
  overlay.addEventListener("click",event=>{if(event.target===overlay)command(false);});
  input.addEventListener("input",()=>renderResults(input.value));
  input.addEventListener("keydown",event=>{
    if((event.key==="ArrowDown"||event.key==="ArrowUp")&&filtered.length){event.preventDefault();selectedIndex=(selectedIndex+(event.key==="ArrowDown"?1:-1)+filtered.length)%filtered.length;$$(".corcon-command-result",results).forEach((b,i)=>b.setAttribute("aria-selected",String(i===selectedIndex)));$$(".corcon-command-result",results)[selectedIndex]?.focus();}
    if(event.key==="Enter"){event.preventDefault();if(filtered[selectedIndex])go(routeId(filtered[selectedIndex]));}
  });
  document.addEventListener("keydown",event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();command(true);}
    if(event.key==="Escape"){command(false);menu(false);if(document.body.classList.contains("corcon-reading-focus"))setReadingFocus(false);}
    if(event.altKey&&event.key==="ArrowRight"){event.preventDefault();moveRoute(1);}
    if(event.altKey&&event.key==="ArrowLeft"){event.preventDefault();moveRoute(-1);}
  });
  nav?.addEventListener("click",event=>{
    if(event.target.closest("a.nav-link"))menu(false);
  });
  $$(".corcon-dock-button").forEach(button=>button.addEventListener("click",()=>{
    const action=button.dataset.action;
    if(action==="menu")menu(!document.body.classList.contains("corcon-menu-open"));
    if(action==="search")command(true);
    if(action==="home")go("dashboard");
    if(action==="top")window.scrollTo({top:0,behavior:"smooth"});
    if(action==="previous")moveRoute(-1);
    if(action==="next")moveRoute(1);
  }));
  organizeNavigation();
  initializeRouteExplorer();
  createFlowNavigator();
  prepareDepartments();
  prepareWorkspaceConsolidation();
  prepareToolWorkspaces();
  window.addEventListener("resize",()=>menu(false),{passive:true});
  window.addEventListener("hashchange",updateRoute);
  document.addEventListener("corcon:academy-ready",()=>{
    refreshNavigationStructure();
    prepareDepartments();
    prepareWorkspaceConsolidation();
    prepareToolWorkspaces();
    updateRoute();
  });
  document.addEventListener("corcon:portal-ready",()=>{
    refreshNavigationStructure();
    prepareDepartments();
    prepareWorkspaceConsolidation();
    prepareToolWorkspaces();
    updateRoute();
  });
  updateRoute();
  scheduleDepartmentProgress();
})();
