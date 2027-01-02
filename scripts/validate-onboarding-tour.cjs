"use strict";

const fs = require("node:fs");
const errors = [];
const read = path => fs.readFileSync(path, "utf8");
const check = (ok, message) => { if (!ok) errors.push(message); };

const html = read("index.html");
const tour = read("corcon-onboarding-tour.js");
const navigationCss = read("corcon-navigation-experience.css");

check(html.includes('src="corcon-onboarding-tour.js?v=') && html.includes('corcon-onboarding-tour.js?v=guided-tour-overlay-cutout-20270101" defer'),
  "The versioned first-login tutorial module must load after the Supabase authentication bootstrap.");
check(html.includes("corcon-navigation-experience.css?v=guided-tour-layering-fix-20270101"),
  "The corrected guided-tour layering stylesheet must be cache-busted in the page bootstrap.");
for (const id of [
  "corcon-tour-overlay", "corcon-tour-spotlight", "corcon-tour-card", "corcon-tour-title",
  "corcon-tour-description", "corcon-tour-tip", "corcon-tour-step", "corcon-tour-progress",
  "corcon-tour-next", "corcon-tour-back", "corcon-tour-skip", "corcon-tour-close", "corcon-tour-launch"
]) check(html.includes('id="' + id + '"'), "The tutorial interface is missing #" + id + ".");

for (const feature of [
  "Learning Overview", "Explore the academy", "Follow the curriculum", "Learning Library",
  "Flashcard Studio", "Examination Center", "Knowledge Studio", "Neuroscience Center",
  "Research Laboratory", "Research Development", "Academic Notebook", "Academic Portfolio",
  "Find a Space", "Would you like to end Tutorial Mode?"
]) check(tour.toLowerCase().includes(feature.toLowerCase()), "The guided tutorial is missing coverage for: " + feature + ".");

for (const behavior of [
  "corcon_tutorial_version", "corcon_tutorial_completed_at", "auth.getUser",
  "auth.updateUser", "corcon:academy-ready", "corcon-tour-target",
  "prefers-reduced-motion", "ArrowRight", "ArrowLeft", "Escape"
]) check(tour.includes(behavior), "The first-login/replay tutorial is missing required behavior: " + behavior + ".");

check(tour.includes("isClassroomStudent") && tour.includes("getSupabase"),
  "Tutorial eligibility must respect the active authenticated account and restricted classroom portal.");
check(tour.includes("getTotalSteps") && tour.includes("Guided tour"),
  "The tutorial must expose its replay entry point and step count.");

const targetRule = navigationCss.match(/\\.corcon-tour-target\\s*\\{([^}]*)\\}/);
const overlayRule = navigationCss.match(/\\.corcon-tour-overlay\\s*\\{([^}]*)\\}/);
const spotlightRule = navigationCss.match(/\\.corcon-tour-spotlight\\s*\\{([^}]*)\\}/);
check(Boolean(targetRule) && !/z-index\\s*:/i.test(targetRule[1]),
  "A highlighted tutorial target must not be raised above the tour overlay and cover its controls.");
check(Boolean(overlayRule) && /background\\s*:\\s*transparent/i.test(overlayRule[1]),
  "The tutorial overlay must leave a transparent spotlight cutout over the highlighted feature.");
check(Boolean(spotlightRule) && /box-shadow\\s*:/i.test(spotlightRule[1]),
  "The spotlight must dim the rest of the page without raising the highlighted target.");
check(navigationCss.includes(".corcon-tour-overlay.is-ending"),
  "The final tutorial confirmation screen must use a separate dimmed overlay state.");
check(tour.includes('if (steps[currentIndex]?.ending)') && tour.includes('showStep(0);'),
  "The final-screen Review steps control must restart the tutorial rather than end it.");

if (errors.length) {
  errors.forEach(error => console.error("[onboarding-tour-audit] ERROR: " + error));
  process.exit(1);
}
console.log("[onboarding-tour-audit] First-login trigger, account-scoped completion, replay control, accessible navigation, and academy feature coverage passed.");
console.log("[onboarding-tour-audit] Static validation does not replace signed-in browser testing.");
