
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
      details.open = navigationGroups.length === 0;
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
  const routeName=a=>a?.textContent.trim().replace(/^\d+\s*/,"")||"CorCon Academy";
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
    filtered=visibleLinks().filter(a=>!q||a.textContent.toLowerCase().includes(q)||a.getAttribute("href").toLowerCase().includes(q));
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
    "concept-maps":["knowledge-base","neuroscience","curriculum"],
    "knowledge-base":["encyclopedia","concept-maps","notebook"],
    notebook:["planner","portfolio","research"],
    planner:["notebook","analytics","curriculum"],
    analytics:["examinations","planner","statistics"],
    portfolio:["notebook","research","corcon-institute"],
    settings:["dashboard","portfolio","notebook"],
    "developer-dashboard":["analytics","settings","dashboard"]
  };
  function createDepartmentConnections(section,route,all){
    if(!section || section.querySelector(":scope > .corcon-related-spaces"))return;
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
    $("#main-content .page-section > div[id$='-app']").forEach(root=>{
      root.classList.add("corcon-tool-workspace");
      root.dataset.corconWorkspace=root.id.replace(/-app$/,"");
    });
  }

  const flowSurfaceSelector=[
    ".corcon-learning-overview-shell",".corcon-signature-entry",".corcon-route-explorer",
    ".corcon-quick-destinations",".corcon-related-spaces",".corcon-department-masthead",
    ".corcon-tool-workspace > *",".dashboard-feature-panel",".dashboard-stat-card",
    ".dashboard-course-card",".dashboard-card",".lesson-card",".module-card",
    ".resource-card",".pnra-suite-card",".cci-project-card",".cci-evidence-card",
    ".cci-journal-card",".cci-note-card",".cci-method-card",".pnra-library-card",
    ".pnra-exam-stat",".corcon-role-action",".corcon-role-section"
  ].join(",");
  let flowObserver=null;

  function prepareFlowMotion(section){
    if(!section || section.hidden)return;
    const reduced=Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ||
      document.body.classList.contains("pnra-reduced-motion")
    );
    if(!reduced && !flowObserver && "IntersectionObserver" in window){
      flowObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(!entry.isIntersecting)return;
          entry.target.classList.add("is-in-view");
          flowObserver.unobserve(entry.target);
        });
      },{threshold:.08,rootMargin:"0px 0px -38px 0px"});
    }
    $(flowSurfaceSelector,section).forEach((node,index)=>{
      if(node.dataset.corconFlowMotion==="true")return;
      node.dataset.corconFlowMotion="true";
      node.classList.add("corcon-flow-reveal");
      node.style.setProperty("--corcon-flow-delay",Math.min(index%7,6)*48+"ms");
      if(reduced || !flowObserver)node.classList.add("is-in-view");
      else flowObserver.observe(node);
    });
  }

  function observeFlowContent(){
    const main=$("#main-content");
    if(!main || !("MutationObserver" in window))return;
    const observer=new MutationObserver(()=>{
      const active=$(".page-section:not([hidden])",main);
      if(active)prepareFlowMotion(active);
    });
    observer.observe(main,{childList:true,subtree:true});
  }

  function prepareDepartments(){
    const all=visibleLinks();
    all.forEach((link,index)=>{
      const section=$("#"+CSS.escape(routeId(link)));
      if(!section || section.id==="dashboard")return;
      let masthead=$(":scope > .corcon-department-masthead",section);
      if(!masthead){
        const eyebrow=$(":scope > .eyebrow",section);
        const heading=$(":scope > h1",section);
        const description=heading?.nextElementSibling;
        if(eyebrow && heading && description && description.tagName==="P"){
          masthead=document.createElement("header");
          masthead.className="corcon-department-masthead";
          masthead.dataset.index=String(index+1).padStart(2,"0");
          const indexLabel=document.createElement("div");
          indexLabel.className="corcon-department-index";
          const number=document.createElement("strong");
          number.textContent=String(index+1).padStart(2,"0")+" / "+String(all.length).padStart(2,"0");
          const caption=document.createElement("span");
          caption.textContent="ACADEMIC DEPARTMENT";
          indexLabel.append(number,caption);
          masthead.append(eyebrow,heading,description,indexLabel);
          section.insertBefore(masthead,section.firstChild);
          heading.id=heading.id||"corcon-heading-"+section.id;
          section.setAttribute("aria-labelledby",heading.id);
        }
      }
      createDepartmentConnections(section,routeId(link),all);
    });
  }

  function updateRoute(){
    const route=location.hash.slice(1)||"dashboard",all=visibleLinks(),current=all.find(a=>routeId(a)===route),index=Math.max(0,all.indexOf(current));
    if(dockLabel)dockLabel.textContent=routeName(current);
    if(activeLabel)activeLabel.textContent=routeName(current).toUpperCase();
    if(progress)progress.style.width=((index+1)/Math.max(all.length,1)*100)+"%";
    getLinks().forEach(a=>{const active=routeId(a)===route;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
    const section=$("#"+CSS.escape(route));
    syncRouteExplorer(route);
    navigationGroups.forEach(record=>{if(current && record.links.includes(current))record.details.open=true;});
    refreshNavigationGroups();
    updateFlowNavigator(all,current,index);
    if(section){
      const direction=previousRouteIndex===null || index>=previousRouteIndex ? "forward" : "backward";
      section.classList.remove("corcon-page-refresh","corcon-flow-enter-forward","corcon-flow-enter-backward");
      void section.offsetWidth;
      section.classList.add("corcon-flow-enter-"+direction);
      section.setAttribute("data-flow-direction",direction);
    }
    if(previousRouteIndex!==null && previousRouteIndex!==index)window.scrollTo({top:0,behavior:"smooth"});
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
    const all=visibleLinks(),route=location.hash.slice(1)||"dashboard",index=all.findIndex(a=>routeId(a)===route),next=Math.min(all.length-1,Math.max(0,index+direction));
    if(all[next])go(routeId(all[next]));
  }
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
    if(event.key==="Escape"){command(false);menu(false);}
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
  prepareToolWorkspaces();
  observeFlowContent();
  window.addEventListener("resize",()=>menu(false),{passive:true});
  window.addEventListener("hashchange",updateRoute);
  document.addEventListener("corcon:academy-ready",()=>{
    refreshNavigationStructure();
    prepareDepartments();
    prepareToolWorkspaces();
    updateRoute();
  });
  document.addEventListener("corcon:portal-ready",()=>{
    refreshNavigationStructure();
    prepareDepartments();
    prepareToolWorkspaces();
    updateRoute();
  });
  updateRoute();
})();
