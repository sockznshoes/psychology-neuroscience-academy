"use strict";
const fs=require("node:fs");
const html=fs.readFileSync("index.html","utf8");
const source=fs.readFileSync("academy-departments.js","utf8");
const ids=["encyclopedia","neuroscience","brain-atlas","research","statistics","academic-library","researchers","case-studies","concept-maps","knowledge-base","notebook","planner","analytics","settings"];
const errors=[];
for(const id of ids){
 if(!html.includes('id="'+id+'-app"'))errors.push("Missing application mount: "+id);
}
if(!html.includes('src="academy-departments.js"'))errors.push("Department suite script is not loaded.");
for(const marker of ["renderCatalogue","renderAtlas","renderStatistics","renderResearch","renderMaps","renderPlanner","renderAnalytics","renderSettings","renderWorkspace"])
 if(!source.includes(marker))errors.push("Missing department feature: "+marker);
if(!source.includes("localStorage")||!source.includes("Export Academy workspace"))errors.push("Workspace persistence/export is missing.");
if(!source.includes("Cognitive dissonance")||!source.includes("Prefrontal cortex")||!source.includes("Mary Ainsworth"))errors.push("Core academic reference content is missing.");
if(errors.length){errors.forEach(x=>console.error("[department-audit]",x));process.exit(1);}
console.log("[department-audit] All "+ids.length+" department mounts are connected.");
console.log("[department-audit] Catalogue, atlas, calculator, project workspace, maps, planner, analytics, and settings features detected.");
