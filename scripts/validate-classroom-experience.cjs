"use strict";

const fs = require("node:fs");
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const read = path => fs.readFileSync(path, "utf8");

const html = read("index.html");
const loader = read("supabase-auth.js");
const teacherWorkspace = read("teacher-application.js");
const teacherClassrooms = read("teacher-classrooms.js");
const classroomLearning = read("classroom-learning.js");
const classroomMigration = read("supabase/migrations/202612260004_corcon_classroom_instruction_and_communication.sql");
const rolePortalStyles = read("role-portal-enhancements.css");
const navigationStyles = read("corcon-navigation-experience.css");
const themeStyles = read("style.css");

check(loader.includes("classroom-learning.js?"), "Classroom learning module must be loaded by the authenticated application.");
check(loader.includes("teacher-classrooms.js?"), "Teacher classroom module must be loaded by the authenticated application.");
check(teacherWorkspace.includes('"teacher-lessons"') && teacherWorkspace.includes('"teacher-announcements"') && teacherWorkspace.includes('"teacher-discussions"'), "Teacher workspace must expose Lesson Studio, Announcements, and Discussions destinations.");
check(teacherWorkspace.includes('"teacher-classroom-analytics"') && teacherWorkspace.includes('"teacher-student-analytics"'), "Teacher workspace must expose classroom and student analytics destinations.");
check(teacherClassrooms.includes('data-classroom-tab="overview"') && teacherClassrooms.includes('data-classroom-tab="students"') && teacherClassrooms.includes('data-classroom-tab="roster"'), "Teacher classroom detail must provide analytics and roster views.");
check(teacherClassrooms.includes('data-classroom-tab="assignments"') && teacherClassrooms.includes('data-classroom-tab="grading"'), "Teacher classroom detail must provide assignment and grading views.");
check([
  "critical-reading", "research-proposal", "data-analysis",
  "case-synthesis", "literature-review", "seminar"
].every(template => teacherClassrooms.includes('"' + template + '"')),
"Teacher classroom must provide all six CorCon assignment templates.");
check(teacherClassrooms.includes("EVALUATION RUBRIC") &&
  teacherClassrooms.includes("combinedInstructions") &&
  teacherClassrooms.includes("values.get(\"rubric\")") &&
  teacherClassrooms.includes("10,000 characters"),
"Teacher assignment templates must publish their editable rubric within the existing instructions field.");

check(teacherClassrooms.includes('new CustomEvent("corcon:classroom-opened"'), "Opening a classroom must notify dependent classroom modules.");
check(classroomLearning.includes('document.addEventListener("corcon:classroom-opened"'), "Classroom learning module must attach teacher tools when a classroom opens.");
check(classroomLearning.includes('data-classroom-tab="lessons"') && classroomLearning.includes('data-classroom-tab="announcements"') && classroomLearning.includes('data-classroom-tab="discussions"'), "Teacher classroom module must mount Lesson Studio, Announcements, and Discussions tabs.");
check(classroomLearning.includes('from("classroom_lessons").insert') && classroomLearning.includes('from("classroom_lessons").update') && classroomLearning.includes('from("classroom_lessons").delete'), "Lesson Studio must support creating, editing, and deleting lessons.");
check(classroomLearning.includes('from("classroom_announcements").insert') && classroomLearning.includes('from("classroom_announcements").delete'), "Announcements must support publishing and deleting teacher updates.");
check(classroomLearning.includes('from("classroom_discussions").insert') && classroomLearning.includes('from("classroom_discussions").update'), "Discussions must support opening and closing discussion prompts.");
check(classroomLearning.includes('.select("id,title,status,created_at").single()') && classroomLearning.includes('.select("id,status").eq("id",r.data.id).maybeSingle()') && classroomLearning.includes('actualStatus!=="open"') && classroomLearning.includes("fresh database read"), "Discussion creation must independently re-read and verify its persisted status before reporting that a discussion is open.");
check(classroomLearning.includes("Discussion could not be confirmed:"), "Discussion creation must surface verification failures instead of reporting success.");
check(classroomLearning.includes('from("classroom_discussion_posts").insert') && classroomLearning.includes('async function posts('), "Teacher and student discussion replies must be persisted and retrieved.");
check(classroomLearning.includes('async function studentRender()') && classroomLearning.includes('account()?.isClassroomStudent?.()'), "Student classroom learning must be restricted to the classroom-student portal.");
check(classroomLearning.includes('id="corcon-student-lessons"') && classroomLearning.includes('id="corcon-student-announcements"') && classroomLearning.includes('id="corcon-student-discussions"'), "Student portal must provide lessons, announcements, and discussions destinations.");
check(classroomLearning.includes('rpc("corcon_submit_assignment"'), "Student written assignment submissions must use the validated database RPC.");
check(loader.includes('else if(!data)') && loader.includes("Repeated incorrect attempts temporarily pause enrollment"), "Student enrollment must handle the rate-limited invalid-code response without reporting a false success.");
check(classroomLearning.includes('from("corcon_student_lesson_progress").upsert') && classroomLearning.includes('from("corcon_student_lesson_responses").upsert'), "Student lesson progress and private comprehension responses must be persisted.");
check(classroomMigration.includes("create table if not exists public.classroom_lessons") && classroomMigration.includes("create table if not exists public.classroom_announcements") && classroomMigration.includes("create table if not exists public.classroom_discussions") && classroomMigration.includes("create table if not exists public.classroom_discussion_posts"), "Classroom instruction and communication tables must exist in the source migration.");
check(classroomMigration.includes("d.status='open'") && classroomMigration.includes("author_id=auth.uid()"), "Discussion replies must be limited to the authenticated author and open discussions.");
check(classroomMigration.includes("public.corcon_is_teacher()") && classroomMigration.includes("teacher_id=auth.uid()"), "Teacher classroom content writes must be ownership-checked.");
check(html.includes('id="main-content"'), "The application must retain its main content landmark.");
check(["academia-dark","botanical-dark","oxblood-dark","slate-dark","violet-dark"].every(theme => rolePortalStyles.includes('body[data-theme="' + theme + '"] .sidebar')), "Every dark theme must explicitly preserve readable sidebar surfaces across account roles.");
check(rolePortalStyles.includes('body[data-theme$="-dark"] .corcon-role-hero') && rolePortalStyles.includes('body[data-theme$="-dark"] .corcon-role-action'), "Role portal hero and action cards must use dark theme surfaces and readable text.");
check([
  'body[data-theme$="-dark"] .sidebar .corcon-nav-group',
  'body[data-theme$="-dark"] .sidebar .corcon-nav-group-title',
  'body[data-theme$="-dark"] .sidebar .corcon-nav-group-link.active',
  'body[data-theme$="-dark"] .sidebar .corcon-nav-search input'
].every(selector => navigationStyles.includes(selector)), "Dark themes must keep navigation groups, headings, active links, and search controls on dark surfaces.");
check(["academia-dark","botanical-dark","oxblood-dark","slate-dark","violet-dark"].every(theme => {
  const start = themeStyles.indexOf('body[data-theme="' + theme + '"]');
  const end = themeStyles.indexOf("\n}", start);
  const block = start >= 0 ? themeStyles.slice(start, end) : "";
  return block.includes("--color-background: #") &&
    block.includes("--color-surface: #") &&
    block.includes("--color-sidebar: #") &&
    block.includes("--color-text: #") &&
    block.includes("--color-text-secondary: #") &&
    block.includes("--color-border: #");
}), "Every dark theme must define complete dark surfaces, text, and border tokens.");

console.log("[classroom-audit] Teacher routes, classroom tools, and student learning surfaces checked.");
console.log("[classroom-audit] Lessons, announcements, discussions, assignment submissions, and progress persistence checked.");
console.log("[classroom-audit] Classroom ownership and discussion reply policy source checked.");
for (const error of errors) console.error("[classroom-audit] ERROR: " + error);
if (errors.length) process.exit(1);
console.log("[classroom-audit] Classroom experience audit passed.");
