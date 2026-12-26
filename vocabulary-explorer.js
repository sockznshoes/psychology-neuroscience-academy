
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Vocabulary Explorer Module
 * Version: 1.0.0
 *
 * Features:
 * - Searchable academic vocabulary catalogue
 * - Subject category filtering
 * - Academic level filtering
 * - Definition and example display
 * - Related concept display
 * - Live result counts
 * - Integration with AcademyVocabulary
 */

(() => {
  const MODULE_ID = "pnra-vocabulary-explorer";

  const state = {
    search: "",
    category: "",
    level: ""
  };

  const escapeHTML = (value) => {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  };

  function addStyles() {
    if (document.getElementById(`${MODULE_ID}-styles`)) return;

    const style = document.createElement("style");
    style.id = `${MODULE_ID}-styles`;

    style.textContent = `
      #vocabulary-explorer {
        margin: 34px 0;
        padding: 28px;
        background: var(--surface, #fffdf8);
        border: 1px solid var(--border, #ded3c5);
        border-radius: 12px;
      }

      #vocabulary-explorer .ve-heading {
        margin-bottom: 8px;
        color: var(--text, #29231f);
        font-family: "Libre Baskerville", Georgia, serif;
        font-size: 1.65rem;
      }

      #vocabulary-explorer .ve-description {
        max-width: 760px;
        margin-bottom: 22px;
        color: var(--muted, #766c63);
        line-height: 1.7;
      }

      #vocabulary-explorer .ve-statistics {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin: 20px 0 24px;
      }

      #vocabulary-explorer .ve-stat {
        min-width: 125px;
        padding: 13px 16px;
        background: var(--secondary, #eee6d9);
        border-radius: 8px;
      }

      #vocabulary-explorer .ve-stat strong {
        display: block;
        color: var(--accent, #4e0000);
        font-family: "Libre Baskerville", Georgia, serif;
        font-size: 1.5rem;
      }

      #vocabulary-explorer .ve-stat span {
        color: var(--muted, #766c63);
        font-size: 0.76rem;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      #vocabulary-explorer .ve-controls {
        display: grid;
        grid-template-columns: minmax(180px, 2fr) repeat(2, minmax(150px, 1fr));
        gap: 12px;
        margin-bottom: 18px;
      }

      #vocabulary-explorer .ve-controls input,
      #vocabulary-explorer .ve-controls select {
        width: 100%;
        min-width: 0;
        padding: 12px 13px;
        color: var(--text, #29231f);
        background: var(--surface, #fffdf8);
        border: 1px solid var(--border, #ded3c5);
        border-radius: 7px;
        font: inherit;
      }

      #vocabulary-explorer .ve-controls input:focus,
      #vocabulary-explorer .ve-controls select:focus {
        outline: 2px solid var(--accent, #4e0000);
        outline-offset: 2px;
      }

      #vocabulary-explorer .ve-results-heading {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 8px;
        margin: 20px 0 14px;
        color: var(--muted, #766c63);
        font-size: 0.88rem;
      }

      #vocabulary-explorer .ve-results {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
        gap: 15px;
      }

      #vocabulary-explorer .ve-term-card {
        padding: 19px;
        background: var(--background, #f5f0e6);
        border: 1px solid var(--border, #ded3c5);
        border-radius: 9px;
      }

      #vocabulary-explorer .ve-term-name {
        margin: 0 0 10px;
        color: var(--accent, #4e0000);
        font-family: "Libre Baskerville", Georgia, serif;
        font-size: 1.08rem;
        line-height: 1.45;
      }

      #vocabulary-explorer .ve-metadata {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
        margin-bottom: 13px;
      }

      #vocabulary-explorer .ve-tag {
        padding: 5px 8px;
        color: var(--muted, #766c63);
        background: var(--surface, #fffdf8);
        border: 1px solid var(--border, #ded3c5);
        border-radius: 20px;
        font-size: 0.7rem;
      }

      #vocabulary-explorer .ve-field-label {
        display: block;
        margin: 13px 0 5px;
        color: var(--accent, #4e0000);
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
      }

      #vocabulary-explorer .ve-definition,
      #vocabulary-explorer .ve-example,
      #vocabulary-explorer .ve-related {
        margin: 0;
        color: var(--text, #29231f);
        font-size: 0.9rem;
        line-height: 1.65;
      }

      #vocabulary-explorer .ve-empty {
        grid-column: 1 / -1;
        padding: 30px 20px;
        color: var(--muted, #766c63);
        background: var(--background, #f5f0e6);
        border: 1px dashed var(--border, #ded3c5);
        border-radius: 9px;
        text-align: center;
        line-height: 1.6;
      }

      @media (max-width: 700px) {
        #vocabulary-explorer {
          padding: 19px;
        }

        #vocabulary-explorer .ve-controls {
          grid-template-columns: 1fr;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function getDatabase() {
    if (!window.AcademyVocabulary) {
      throw new Error("AcademyVocabulary is not available.");
    }

    return window.AcademyVocabulary;
  }

  function createInterface() {
    if (document.getElementById("vocabulary-explorer")) return;

    const curriculum = document.getElementById("curriculum");
    if (!curriculum) return;

    const explorer = document.createElement("section");
    explorer.id = "vocabulary-explorer";
    explorer.setAttribute("aria-labelledby", "ve-title");

    explorer.innerHTML = `
      <p class="eyebrow">ACADEMIC TERMINOLOGY DATABASE</p>
      <h2 class="ve-heading" id="ve-title">Vocabulary Explorer</h2>
      <p class="ve-description">
        Explore psychological science, neuroscience, research methodology,
        statistics, and related academic terminology. Search definitions,
        examples, and connected concepts across the Academy vocabulary database.
      </p>

      <div class="ve-statistics" aria-live="polite">
        <div class="ve-stat">
          <strong id="ve-total">0</strong>
          <span>Database terms</span>
        </div>
        <div class="ve-stat">
          <strong id="ve-matches">0</strong>
          <span>Matching results</span>
        </div>
        <div class="ve-stat">
          <strong id="ve-categories">0</strong>
          <span>Subject categories</span>
        </div>
      </div>

      <div class="ve-controls">
        <input
          id="ve-search"
          type="search"
          placeholder="Search terms, definitions, examples..."
          aria-label="Search academic vocabulary"
        >

        <select id="ve-category" aria-label="Filter by subject category">
          <option value="">All subject categories</option>
        </select>

        <select id="ve-level" aria-label="Filter by academic level">
          <option value="">All academic levels</option>
        </select>
      </div>

      <div class="ve-results-heading">
        <strong>Vocabulary catalogue</strong>
        <span id="ve-result-label" aria-live="polite">Loading terms...</span>
      </div>

      <div class="ve-results" id="ve-results" aria-live="polite"></div>
    `;

    const practicePanel = document.getElementById("vocabulary-practice");

    if (practicePanel && practicePanel.parentElement === curriculum) {
      curriculum.insertBefore(explorer, practicePanel);
    } else {
      curriculum.appendChild(explorer);
    }

    populateFilters();
    attachEvents();
    render();
  }

  function populateFilters() {
    const database = getDatabase();

    const categorySelect = document.getElementById("ve-category");
    const levelSelect = document.getElementById("ve-level");

    database.getCategories().forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categorySelect.appendChild(option);
    });

    database.getLevels().forEach((level) => {
      const option = document.createElement("option");
      option.value = level;
      option.textContent = level;
      levelSelect.appendChild(option);
    });
  }

  function attachEvents() {
    document.getElementById("ve-search").addEventListener("input", (event) => {
      state.search = event.target.value.trim().toLowerCase();
      render();
    });

    document.getElementById("ve-category").addEventListener("change", (event) => {
      state.category = event.target.value;
      render();
    });

    document.getElementById("ve-level").addEventListener("change", (event) => {
      state.level = event.target.value;
      render();
    });
  }

  function getFilteredTerms() {
    const database = getDatabase();

    return database.getTerms({
      category: state.category,
      level: state.level
    }).filter((term) => {
      if (!state.search) return true;

      const searchableText = [
        term.term,
        term.category,
        term.level,
        term.definition,
        term.example,
        ...(Array.isArray(term.related) ? term.related : [term.related])
      ].join(" ").toLowerCase();

      return searchableText.includes(state.search);
    });
  }

  function renderTerm(term) {
    const related = Array.isArray(term.related)
      ? term.related.join(", ")
      : (term.related || "No related concepts listed.");

    return `
      <article class="ve-term-card">
        <h3 class="ve-term-name">${escapeHTML(term.term)}</h3>

        <div class="ve-metadata">
          <span class="ve-tag">${escapeHTML(term.category)}</span>
          <span class="ve-tag">${escapeHTML(term.level)}</span>
        </div>

        <span class="ve-field-label">Academic definition</span>
        <p class="ve-definition">${escapeHTML(term.definition)}</p>

        <span class="ve-field-label">Applied example</span>
        <p class="ve-example">${escapeHTML(term.example || "No example currently available.")}</p>

        <span class="ve-field-label">Related concepts</span>
        <p class="ve-related">${escapeHTML(related)}</p>
      </article>
    `;
  }

  function render() {
    const database = getDatabase();
    const statistics = database.getStatistics();
    const terms = getFilteredTerms();

    document.getElementById("ve-total").textContent = statistics.totalTerms;
    document.getElementById("ve-matches").textContent = terms.length;
    document.getElementById("ve-categories").textContent = statistics.totalCategories;

    document.getElementById("ve-result-label").textContent =
      `Showing ${terms.length} of ${statistics.totalTerms} terms`;

    const results = document.getElementById("ve-results");

    if (terms.length === 0) {
      results.innerHTML = `
        <div class="ve-empty">
          <strong>No matching vocabulary terms.</strong>
          <p>Try a different search phrase or adjust the category and academic-level filters.</p>
        </div>
      `;
      return;
    }

    results.innerHTML = terms.map(renderTerm).join("");
  }

  function initialize() {
    try {
      addStyles();
      createInterface();

      console.info("Vocabulary Explorer initialized successfully.");
    } catch (error) {
      console.error("Vocabulary Explorer initialization failed:", error);
    }
  }

  window.AcademyVocabularyExplorer = {
    initialize,
    refresh: render,
    getState: () => ({ ...state })
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
