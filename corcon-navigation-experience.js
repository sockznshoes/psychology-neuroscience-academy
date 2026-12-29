
/* CorCon Navigation Experience
   Search-first navigation, editorial department transitions, and route context. */
(() => {
  "use strict";
  const $=(selector,root=document)=>root.querySelector(selector);
  const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
  const app=$("#app");
  if(!app || $("#corcon-command-overlay")?.dataset.initialized==="true") return;
  const nav=$("#academy-navigation");
  const links=nav?$$("a[href^='#']",nav):[];
  const overlay=$("#corcon-command-overlay");
  const input=$("#corcon-command-input");
  const results=$("#corcon-command-results");
  const dockLabel=$("#corcon-dock-label");
  const activeLabel=$("#corcon-active-department");
  const progress=$("#corcon-route-progress-fill");
  let selectedIndex=0,filtered=[];
  overlay.dataset.initialized="true";
  const visibleLinks=()=>links.filter(a=>(!a.hidden && a.getAttribute("href")!=="#developer-dashboard")||(a.getAttribute("href")==="#developer-dashboard"&&!a.hidden));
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
  function prepareDepartments(){
    const all=visibleLinks();
    all.forEach((link,index)=>{
      const section=$("#"+CSS.escape(routeId(link)));
      if(!section||section.id==="dashboard"||section.querySelector(":scope > .corcon-department-masthead"))return;
      const eyebrow=$(":scope > .eyebrow",section),heading=$(":scope > h1",section),description=heading?.nextElementSibling;
      if(!eyebrow||!heading||!description||description.tagName!=="P")return;
      const masthead=document.createElement("header");masthead.className="corcon-department-masthead";masthead.dataset.index=String(index+1).padStart(2,"0");
      const indexLabel=document.createElement("div");indexLabel.className="corcon-department-index";
      const number=document.createElement("strong");number.textContent=String(index+1).padStart(2,"0")+" / "+String(all.length).padStart(2,"0");
      const caption=document.createElement("span");caption.textContent="ACADEMIC DEPARTMENT";
      indexLabel.append(number,caption);masthead.append(eyebrow,heading,description,indexLabel);
      section.insertBefore(masthead,section.firstChild);
      heading.id=heading.id||"corcon-heading-"+section.id;section.setAttribute("aria-labelledby",heading.id);
    });
  }
  function updateRoute(){
    const route=location.hash.slice(1)||"dashboard",all=visibleLinks(),current=all.find(a=>routeId(a)===route),index=Math.max(0,all.indexOf(current));
    if(dockLabel)dockLabel.textContent=routeName(current);
    if(activeLabel)activeLabel.textContent=routeName(current).toUpperCase();
    if(progress)progress.style.width=((index+1)/Math.max(all.length,1)*100)+"%";
    links.forEach(a=>{const active=routeId(a)===route;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
    const section=$("#"+CSS.escape(route));
    if(section){section.classList.remove("corcon-page-refresh");void section.offsetWidth;section.classList.add("corcon-page-refresh");}
    menu(false);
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
  links.forEach(a=>a.addEventListener("click",()=>menu(false)));
  $$(".corcon-dock-button").forEach(button=>button.addEventListener("click",()=>{
    const action=button.dataset.action;
    if(action==="menu")menu(!document.body.classList.contains("corcon-menu-open"));
    if(action==="search")command(true);
    if(action==="home")go("dashboard");
    if(action==="top")window.scrollTo({top:0,behavior:"smooth"});
    if(action==="previous")moveRoute(-1);
    if(action==="next")moveRoute(1);
  }));
  prepareDepartments();
  window.addEventListener("resize",()=>menu(false),{passive:true});
  window.addEventListener("hashchange",updateRoute);
  document.addEventListener("corcon:portal-ready",()=>{prepareDepartments();updateRoute();});
  updateRoute();
})();
