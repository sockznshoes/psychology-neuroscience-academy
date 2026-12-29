/* CorCon Navigation Experience
   Search-first navigation, off-canvas department explorer, and route motion. */
(() => {
  "use strict";
  const $=(selector,root=document)=>root.querySelector(selector);
  const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
  const app=$("#app");
  if(!app || $("#corcon-command-overlay")) return;

  const nav=$("#academy-navigation");
  const links=nav ? $$("a[href^='#']",nav).filter(a=>!a.hidden) : [];
  const overlay=$("#corcon-command-overlay");
  const input=$("#corcon-command-input");
  const results=$("#corcon-command-results");
  const dockLabel=$("#corcon-dock-label");
  const routeTitles=()=>new Map(links.map(a=>[a.getAttribute("href").slice(1),a.textContent.replace(/^\s*\d+\s*/,"").trim()]));
  let selectedIndex=0;
  let filtered=[];

  function menu(open){
    document.body.classList.toggle("corcon-menu-open",open);
    const button=$("#corcon-menu-toggle");
    if(button) button.setAttribute("aria-expanded",String(open));
    const side=$("#academy-sidebar");
    if(side){side.setAttribute("aria-hidden",String(!open));side.inert=!open;}
  }
  function command(open){
    overlay.classList.toggle("is-open",open);
    overlay.setAttribute("aria-hidden",String(!open));
    if(open){menu(false);renderResults("");setTimeout(()=>input.focus(),40);}
    else input.value="";
  }
  function renderResults(query){
    const q=query.trim().toLowerCase();
    filtered=links.filter(a=>!a.hidden && a.getAttribute("href")!=="#developer-dashboard" || (a.getAttribute("href")==="#developer-dashboard" && !a.hidden));
    filtered=filtered.filter(a=>!q || a.textContent.toLowerCase().includes(q) || a.getAttribute("href").toLowerCase().includes(q));
    selectedIndex=0;
    results.replaceChildren();
    if(!filtered.length){const empty=document.createElement("div");empty.className="corcon-command-empty";empty.textContent="No departments match that search.";results.append(empty);return;}
    filtered.forEach((a,index)=>{
      const button=document.createElement("button");button.type="button";button.className="corcon-command-result";button.setAttribute("role","option");button.setAttribute("aria-selected",String(index===0));
      const label=document.createElement("span");label.textContent=a.textContent.trim().replace(/^\d+\s*/,"");
      const hint=document.createElement("small");hint.textContent="OPEN DEPARTMENT";
      button.append(label,hint);button.addEventListener("click",()=>go(a.getAttribute("href").slice(1)));results.append(button);
    });
  }
  function go(route){command(false);menu(false);location.hash=route;}
  function updateRoute(){
    const route=location.hash.slice(1)||"dashboard";
    const active=links.find(a=>a.getAttribute("href")==="#"+route);
    if(dockLabel) dockLabel.textContent=active?active.textContent.trim().replace(/^\d+\s*/,""):"CorCon Academy";
    const section=$("#"+CSS.escape(route));
    if(section){section.classList.remove("corcon-page-refresh");void section.offsetWidth;section.classList.add("corcon-page-refresh");}
  }
  $("#corcon-menu-toggle")?.addEventListener("click",()=>menu(!document.body.classList.contains("corcon-menu-open")));
  $("#corcon-search-toggle")?.addEventListener("click",()=>command(true));
  $("#corcon-nav-backdrop")?.addEventListener("click",()=>menu(false));
  $("#corcon-menu-close")?.addEventListener("click",()=>menu(false));
  $("#corcon-command-close")?.addEventListener("click",()=>command(false));
  overlay.addEventListener("click",event=>{if(event.target===overlay)command(false);});
  input.addEventListener("input",()=>renderResults(input.value));
  input.addEventListener("keydown",event=>{
    if(event.key==="ArrowDown"||event.key==="ArrowUp"){event.preventDefault();selectedIndex=(selectedIndex+(event.key==="ArrowDown"?1:-1)+filtered.length)%filtered.length;$$(".corcon-command-result",results).forEach((b,i)=>b.setAttribute("aria-selected",String(i===selectedIndex)));$$(".corcon-command-result",results)[selectedIndex]?.focus();}
    if(event.key==="Enter"){event.preventDefault();const target=filtered[selectedIndex];if(target)go(target.getAttribute("href").slice(1));}
  });
  document.addEventListener("keydown",event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();command(true);}
    if(event.key==="Escape"){command(false);menu(false);}
  });
  links.forEach(a=>a.addEventListener("click",()=>menu(false)));
  $$(".corcon-dock-button").forEach(button=>button.addEventListener("click",()=>{
    const action=button.dataset.action;
    if(action==="menu")menu(!document.body.classList.contains("corcon-menu-open"));
    if(action==="search")command(true);
    if(action==="home")go("dashboard");
    if(action==="top")window.scrollTo({top:0,behavior:"smooth"});
  }));
  window.addEventListener("hashchange",updateRoute);
  document.addEventListener("corcon:portal-ready",updateRoute);
  updateRoute();
})();
