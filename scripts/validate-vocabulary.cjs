"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const errors = [];
const report = message => console.log("[vocabulary-audit] " + message);
const fail = message => errors.push(message);

const window = {};
const document = {
  readyState: "loading",
  addEventListener() {},
  getElementById() { return null; },
  createElement() { return { style: {}, appendChild() {} }; },
  head: { appendChild() {} }
};
const sandbox = {
  window,
  document,
  console: { info() {}, warn() {}, error() {} }
};

try {
  vm.runInNewContext(read("vocabulary.js"), sandbox, {
    filename: "vocabulary.js",
    timeout: 5000
  });
  vm.runInNewContext(read("vocabulary-expanded.js"), sandbox, {
    filename: "vocabulary-expanded.js",
    timeout: 5000
  });
  vm.runInNewContext(read("vocabulary-research-expansion.js"), sandbox, {
    filename: "vocabulary-research-expansion.js",
    timeout: 5000
  });
} catch (error) {
  console.error("[vocabulary-audit] Could not load vocabulary modules:", error);
  process.exit(1);
}

const database = window.AcademyVocabulary;
if (!database) fail("The base vocabulary database did not initialize.");
if (typeof database?.addTerms !== "function") {
  fail("The vocabulary database is missing its controlled expansion API.");
}

if (database) {
  const terms = database.getTerms();
  const names = terms.map(item => String(item.term || "").trim().toLowerCase());
  const duplicates = names.filter((name, index) => names.indexOf(name) !== index);
  const allowedLevels = new Set(database.getLevels());
  const validCategories = new Set(database.getCategories());

  if (terms.length < 390) {
    fail("Expected at least 390 vocabulary entries after the CorCon research expansion; found " + terms.length + ".");
  }

  if (new Set(names).size !== terms.length) {
    fail("Vocabulary terms contain duplicate normalized names.");
  }

  for (const item of terms) {
    const name = item.term || "(unnamed term)";
    if (!item.term || !item.category || !item.definition || !item.example) {
      fail("Vocabulary entry has an incomplete core field: " + name);
    }
    if (!allowedLevels.has(item.level)) {
      fail("Vocabulary entry has an unrecognized academic level: " + name);
    }
    if (!validCategories.has(item.category)) {
      fail("Vocabulary entry has an unrecognized category: " + name);
    }
    if (!Array.isArray(item.related) || item.related.length === 0 ||
        item.related.some(value => typeof value !== "string" || !value.trim())) {
      fail("Vocabulary entry has missing related concepts: " + name);
    }
  }

  const stats = database.getStatistics();
  const levels = Object.keys(stats.levelCounts);
  for (const expected of ["Foundational", "Intermediate", "Advanced", "Research-level"]) {
    if (!levels.includes(expected) || !stats.levelCounts[expected]) {
      fail("The vocabulary library is missing terms at level: " + expected);
    }
  }

  if (stats.totalCategories < 15) {
    fail("Expected broad subject coverage across at least 15 categories.");
  }

  const neuroSearch = database.search("synaptic vesicle");
  const methodSearch = database.search("preregistration");
  const preventionSearch = database.search("implementation science");
  if (!neuroSearch.some(item => item.term === "Synaptic vesicle")) {
    fail("Search cannot locate a core neuroscience entry.");
  }
  if (!methodSearch.some(item => item.term === "Preregistration")) {
    fail("Search cannot locate a research-methods entry.");
  }
  if (!preventionSearch.some(item => item.term === "Implementation science")) {
    fail("Search cannot locate a prevention-science entry.");
  }

  const filtered = database.getTerms({ category: "Statistics" });
  if (!filtered.length || filtered.some(item => item.category !== "Statistics")) {
    fail("Category filtering returned incorrect vocabulary entries.");
  }

  const levelFiltered = database.getTerms({ level: "Research-level" });
  if (!levelFiltered.length || levelFiltered.some(item => item.level !== "Research-level")) {
    fail("Academic-level filtering returned incorrect vocabulary entries.");
  }

  const countBeforeDuplicateCheck = terms.length;
  let duplicateRejected = false;
  try {
    database.addTerms([{
      term: terms[0].term,
      category: terms[0].category,
      level: terms[0].level,
      definition: terms[0].definition,
      example: terms[0].example,
      related: [...terms[0].related]
    }]);
  } catch {
    duplicateRejected = true;
  }
  if (!duplicateRejected || database.getStatistics().totalTerms !== countBeforeDuplicateCheck) {
    fail("The database did not safely reject a duplicate vocabulary entry.");
  }

  const coreSource = read("script.js");
  const practiceSource = read("vocabulary-practice.js");
  const indexPage = read("index.html");

  if (!practiceSource.includes("function getDueTerms") ||
      !practiceSource.includes("intervals = [1, 3, 7, 14, 30, 60, 90]") ||
      !practiceSource.includes('createButton("Study due terms"') ||
      !practiceSource.includes('createButton("Recommended session"') ||
      !practiceSource.includes('createButton("Study all terms"') ||
      !practiceSource.includes("dueAt: dueAt.toISOString()")) {
    fail("Vocabulary practice must provide persisted spaced-repetition schedules and due/recommended/all study modes.");
  }
  if (!practiceSource.includes("dueTerms: getDueTerms()")) {
    fail("Vocabulary practice must expose due-term status for learning analytics.");
  }
  if (!practiceSource.includes('setAttribute("aria-pressed", String(revealed))') ||
      !practiceSource.includes('setAttribute("aria-keyshortcuts", "Enter Space")') ||
      !practiceSource.includes('setAttribute("aria-live", "polite")')) {
    fail("Vocabulary flashcards must expose their flip state and status updates to assistive technology.");
  }
  if (!practiceSource.includes("pnra-practice-progress") ||
      !practiceSource.includes("aria-valuetext") ||
      !practiceSource.includes("This session")) {
    fail("Vocabulary practice must provide an accessible session progress indicator.");
  }
  if (!practiceSource.includes("No terms are due right now.") ||
      !practiceSource.includes("Study all terms")) {
    fail("An empty due queue must explain its state and offer a useful next action.");
  }

  if (coreSource.includes('"vocabulary"') ||
      indexPage.includes('href="#vocabulary"') ||
      indexPage.includes('<section id="vocabulary"')) {
    fail("Vocabulary should be integrated into Psychology Encyclopedia, not remain a separate route.");
  }

  if (!indexPage.includes('href="#encyclopedia"') ||
      !indexPage.includes('<section id="encyclopedia" class="page-section" hidden>')) {
    fail("Psychology Encyclopedia route is missing.");
  }

  function indexContainsFlashcardsRoute() {
    const page = read("index.html");
    return page.includes('href="#flashcards"') &&
      page.includes('<section id="flashcards" class="page-section" hidden>');
  }

  if (!indexContainsFlashcardsRoute()) {
    fail("The Flashcard Studio navigation link or independent page section is missing.");
  }

  if (practiceSource.includes('getElementById("vocabulary")') ||
      !practiceSource.includes('getElementById("flashcards")') ||
      !practiceSource.includes('flashcardsPage.append(panel)') ||
      !practiceSource.includes('const PANEL_ID = "flashcard-practice-studio"')) {
    fail("The flashcard practice system is not mounted inside the separate Flashcard Studio page.");
  }

  const explorerSource = read("vocabulary-explorer.js");
  if (!explorerSource.includes('getElementById("encyclopedia")') ||
      !explorerSource.includes('id = "vocabulary-explorer"')) {
    fail("The searchable terminology catalogue is not mounted inside Psychology Encyclopedia.");
  }

  if (!explorerSource.includes('pageSize: 24') ||
      !explorerSource.includes('id="ve-pagination"') ||
      !explorerSource.includes('data-page-action="previous"') ||
      !explorerSource.includes('data-page-action="next"') ||
      !explorerSource.includes('a.term.localeCompare(b.term)')) {
    fail("The integrated terminology catalogue is missing alphabetical pagination or navigation controls.");
  }

  const searchPosition = explorerSource.indexOf('id="ve-search"');
  const statisticsPosition = explorerSource.indexOf('id="ve-total"');
  const resultsPosition = explorerSource.indexOf('id="ve-results"');
  if (searchPosition < 0 || statisticsPosition < 0 ||
      resultsPosition < 0 ||
      !(searchPosition < statisticsPosition && statisticsPosition < resultsPosition)) {
    fail("Terminology search controls must appear above the catalogue statistics and terms.");
  }

  const index = read("index.html");
  const scriptNames = [
    "vocabulary.js",
    "vocabulary-expanded.js",
    "vocabulary-research-expansion.js",
    "vocabulary-explorer.js",
    "vocabulary-practice.js"
  ];
  const directPositions = scriptNames.map(file =>
    index.indexOf('<script src="' + file + '"')
  );
  const authLoader = read("supabase-auth.js");
  const deferredPositions = scriptNames.map(file =>
    authLoader.indexOf('"' + file)
  );
  const positions = directPositions.every(position => position >= 0)
    ? directPositions
    : deferredPositions;
  if (positions.some(position => position < 0)) {
    fail("One or more vocabulary modules are not loaded by index.html or the authenticated module loader.");
  } else if (positions.some((position, index) =>
    index > 0 && position <= positions[index - 1]
  )) {
    fail("Vocabulary scripts must load database, expansion, explorer, then practice.");
  }

  report("Vocabulary terms: " + stats.totalTerms);
  report("Subject categories: " + stats.totalCategories);
  report("Academic levels: " + JSON.stringify(stats.levelCounts));
  report("Expanded terms added: " + (window.AcademyVocabularyExpansion?.added ?? 0));
  report("Research terms added: " + (window.AcademyResearchVocabularyExpansion?.added ?? 0));
  report("Incomplete entries: " + terms.filter(item =>
    !item.term || !item.definition || !item.example || !item.related?.length
  ).length);
  report("Duplicate terms: " + duplicates.length);
}

if (errors.length) {
  errors.forEach(message => console.error("[vocabulary-audit] ERROR: " + message));
  process.exit(1);
}
report("Vocabulary validation passed.");
