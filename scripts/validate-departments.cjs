"use strict";
const fs=require("node:fs");
const html=fs.readFileSync("index.html","utf8");
const source=fs.readFileSync("academy-departments.js","utf8");
const ids=["encyclopedia","neuroscience","brain-atlas","research","statistics","academic-library","researchers","case-studies","concept-maps","knowledge-base","notebook","planner","analytics","settings"];
const errors=[];
for(const id of ids)if(!html.includes('id="'+id+'-app"'))errors.push("Missing application mount: "+id);
if(!html.includes('src="academy-departments.js"'))errors.push("Department suite script is not loaded.");
for(const marker of ["renderCatalogue","renderAtlas","renderStatistics","renderResearch","renderMaps","renderPlanner","renderAnalytics","renderSettings","renderWorkspace","renderCitationBuilder"])
 if(!source.includes(marker))errors.push("Missing department feature: "+marker);
if(!source.includes("localStorage")||!source.includes("Export Academy workspace"))errors.push("Workspace persistence/export is missing.");
if(!source.includes("Pearson correlation")||!source.includes("Cohen's d"))errors.push("Advanced statistics tools are missing.");
if(!source.includes("Research design builder")||!source.includes("APA 7 reference builder"))errors.push("Research planning or citation builder is missing.");
if(!source.includes("Save analysis")||!source.includes("Saved study outlines"))errors.push("Case analysis or research outline persistence is missing.");
if(!source.includes("saved_citations")||!source.includes("pnra_examination_center_history_v1"))errors.push("Workspace backup is missing saved citations or exam history.");
const countBetween=(start,end)=>{const a=source.indexOf(start),b=source.indexOf(end,a);return a<0||b<0?0:(source.slice(a,b).match(/^\s*\["/gm)||[]).length;};
if(countBetween("encyclopedia: [","    neuroscience: [")<25)errors.push("Psychology Encyclopedia needs a broader reference collection.");
if(countBetween("neuroscience: [","    researchers: [")<25)errors.push("Neuroscience Center needs a broader reference collection.");
if(countBetween("researchers: [","    cases: [")<20)errors.push("Researcher Database needs a broader reference collection.");
if(countBetween("cases: [","    library: [")<10)errors.push("Case Study Library needs more learning scenarios.");
if(!source.includes("Crossref")||!source.includes("EQUATOR Network"))errors.push("Academic Library research resources are incomplete.");
if(!source.includes("pnra-dark-academia")||!source.includes("pnra-large-text")||!source.includes("pnra-reduced-motion"))errors.push("Appearance and accessibility settings are incomplete.");
if(!source.includes("AcademyVocabularyPractice")||!source.includes("AcademyLessonVideos")||!source.includes("CurriculumModule")||!source.includes("DashboardModule"))errors.push("Progress analytics is not connected to all learning systems.");
if(!source.includes("academy_progress")||!source.includes("pnra_video_checkpoint_answers_v1"))errors.push("Full learning-progress backup and restore is incomplete.");
if(errors.length){errors.forEach(x=>console.error("[department-audit]",x));process.exit(1);}
console.log("[department-audit] All "+ids.length+" department mounts are connected.");
console.log("[department-audit] Research, statistics, citation, atlas, case analysis, planner, and workspace tools detected.");
