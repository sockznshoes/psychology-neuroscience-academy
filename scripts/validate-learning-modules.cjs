"use strict";
const fs=require("node:fs");
const read=file=>fs.readFileSync(file,"utf8");
const errors=[];
const html=read("index.html");
const catalog=read("lesson-video-catalog.js");
const quizzes=read("lesson-quizzes.js");
const library=read("learning-library.js");
const exam=read("examination-center.js");
const videoIds=[...catalog.matchAll(/"videoId"\s*:\s*"([^"]+)"/g)].map(x=>x[1]);
if(videoIds.length<200)errors.push("Expected at least 200 catalogue video records; found "+videoIds.length);
if(new Set(videoIds).size!==videoIds.length)errors.push("Duplicate video IDs detected in source catalogue.");
if(!quizzes.includes("getQuestionBanks: () => questionBanks"))errors.push("Lesson quiz question-bank API is unavailable.");
if(!html.includes('src="learning-library.js"')||!html.includes('id="learning-library-app"'))errors.push("Learning Library is not connected in index.html.");
if(!html.includes('src="examination-center.js"')||!html.includes('id="examination-center-app"'))errors.push("Examination Center is not connected in index.html.");
if(!library.includes("window.AcademyLearningLibrary")||!exam.includes("window.AcademyExaminationCenter"))errors.push("A department public API is missing.");
if(errors.length){errors.forEach(x=>console.error("[learning-modules-audit]",x));process.exit(1);}
console.log("[learning-modules-audit] "+videoIds.length+" unique video records found.");
console.log("[learning-modules-audit] Learning Library and Examination Center are connected.");
