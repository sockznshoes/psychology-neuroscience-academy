
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Vocabulary Practice Lab
 * Version: 1.1.0
 *
 * Features:
 * - Active-recall vocabulary practice
 * - Revealable academic definitions
 * - Applied examples
 * - Related academic concepts
 * - Know it / Review again tracking
 * - Persistent review progress
 * - Randomized practice sessions
 */

(() => {
  const STORAGE_KEY = "pnra_vocabulary_practice_v1";
  const STYLE_ID = "pnra-vocabulary-practice-styles";

  let terms = [];
  let currentIndex = 0;
  let revealed = false;
  let sessionTerms = [];

  function loadProgress() {
    const defaults = {
      mastered: [],
      review: [],
      reviewed: 0
    };

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

      if (!saved || typeof saved !== "object") {
        return defaults;
      }

      return {
        mastered: Array.isArray(saved.mastered) ? saved.mastered : [],
        review: Array.isArray(saved.review) ? saved.review : [],
        reviewed: Number.isFinite(saved.reviewed) ? saved.reviewed : 0
      };
    } catch {
      return defaults;
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Could not save vocabulary progress:", error);
    }
  }

  function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      .pnra-practice-panel {
        margin: 28px 0;
        padding: 24px;
        border: 1px solid #ded3c5;
        border-radius: 9px;
        background: #fffdf8;
      }

      .pnra-practice-panel h2,
      .pnra-practice-panel h3 {
        color: #4e0000;
        font-family: Georgia, serif;
      }

      .pnra-practice-description {
        color: #766c63;
        line-height: 1.6;
      }

      .pnra-practice-stats {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
        margin: 18px 0;
      }

      .pnra-practice-stat {
        padding: 14px;
        border: 1px solid #ded3c5;
        border-radius: 7px;
        background: #f5f0e6;
      }

      .pnra-practice-stat strong {
        display: block;
        color: #4e0000;
        font-size: 1.45rem;
      }

      .pnra-practice-stat span {
        color: #766c63;
        font-size: 0.8rem;
      }

      .pnra-practice-card {
        margin: 18px 0;
        padding: 25px;
        border: 1px solid #ded3c5;
        border-radius: 8px;
        background: #f5f0e6;
      }

      .pnra-practice-term {
        margin: 8px 0 18px;
        color: #4e0000;
        font-family: Georgia, serif;
        font-size: clamp(1.4rem, 4vw, 2rem);
      }

      .pnra-practice-answer {
        padding-top: 16px;
        border-top: 1px solid #ded3c5;
        line-height: 1.7;
      }

      .pnra-practice-label {
        color: #766c63;
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .pnra-practice-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 18px;
      }

      .pnra-practice-button {
        padding: 11px 16px;
        border: 1px solid #4e0000;
        border-radius: 5px;
        background: #4e0000;
        color: white;
        font: inherit;
        cursor: pointer;
      }

      .pnra-practice-button.secondary {
        background: #fffdf8;
        color: #4e0000;
      }

      .pnra-practice-button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .pnra-practice-button:focus-visible {
        outline: 3px solid #9c7777;
        outline-offset: 3px;
      }

      .pnra-practice-message {
        min-height: 24px;
        margin-top: 12px;
        color: #766c63;
      }

      @media (max-width: 560px) {
        .pnra-practice-stats {
          grid-template-columns: 1fr;
        }

        .pnra-practice-panel {
          padding: 16px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined) {
      element.textContent = String(text);
    }

    return element;
  }

  function createStat(label, value) {
    const card = createElement("div", "pnra-practice-stat");

    card.append(
      createElement("strong", "", value),
      createElement("span", "", label)
    );

    return card;
  }

  function updateStats(container) {
    const stats = container.querySelector(".pnra-practice-stats");

    if (!stats) return;

    stats.replaceChildren(
      createStat("Mastered", progress.mastered.length),
      createStat("Review again", progress.review.length),
      createStat("Total terms", terms.length)
    );
  }

  function createButton(label, callback, secondary = false) {
    const button = createElement(
      "button",
      `pnra-practice-button${secondary ? " secondary" : ""}`,
      label
    );

    button.type = "button";
    button.addEventListener("click", callback);

    return button;
  }

  function renderCard(container) {
    const card = container.querySelector(".pnra-practice-card");
    const message = container.querySelector(".pnra-practice-message");
    const actions = container.querySelector(".pnra-practice-actions");

    if (!card || !message || !actions) return;

    card.replaceChildren();
    actions.replaceChildren();
    message.textContent = "";

    if (!sessionTerms.length || currentIndex >= sessionTerms.length) {
      card.append(
        createElement("p", "pnra-practice-label", "SESSION COMPLETE"),
        createElement(
          "h3",
          "",
          "You've reached the end of this practice session."
        ),
        createElement(
          "p",
          "",
          "Your review progress has been saved. You can start another session whenever you're ready."
        )
      );

      actions.append(
        createButton("Start another session", () => {
          startSession(container);
        })
      );

      updateStats(container);
      return;
    }

    const term = sessionTerms[currentIndex];

    // Each session entry is now a term string, not an entire object.
    const data = window.AcademyVocabulary.getDefinition(term);

    if (!data) {
      card.append(
        createElement("p", "pnra-practice-label", "VOCABULARY ERROR"),
        createElement("p", "", `Could not find the definition for: ${term}`)
      );

      actions.append(
        createButton("Skip term", () => {
          currentIndex += 1;
          revealed = false;
          renderCard(container);
        })
      );

      updateStats(container);
      return;
    }

    card.append(
      createElement(
        "p",
        "pnra-practice-label",
        `TERM ${currentIndex + 1} OF ${sessionTerms.length}`
      ),
      createElement("h3", "pnra-practice-term", term)
    );

    if (revealed) {
      const answer = createElement("div", "pnra-practice-answer");

      answer.append(
        createElement("p", "pnra-practice-label", "ACADEMIC DEFINITION"),
        createElement("p", "", data.definition),
        createElement("p", "pnra-practice-label", "APPLIED EXAMPLE"),
        createElement("p", "", data.example),
        createElement("p", "pnra-practice-label", "RELATED CONCEPTS"),
        createElement(
          "p",
          "",
          Array.isArray(data.related) ? data.related.join(" · ") : ""
        )
      );

      card.append(answer);

      actions.append(
        createButton("Know it", () => {
          markTerm("mastered", container);
        }),
        createButton(
          "Review again",
          () => {
            markTerm("review", container);
          },
          true
        )
      );
    } else {
      card.append(
        createElement(
          "p",
          "",
          "Try to recall the definition. Think about what the concept means and how it could appear in a psychology study."
        )
      );

      actions.append(
        createButton("Reveal definition", () => {
          revealed = true;
          renderCard(container);
        })
      );
    }

    updateStats(container);
  }

  function markTerm(category, container) {
    const term = sessionTerms[currentIndex];

    progress.mastered = progress.mastered.filter(item => item !== term);
    progress.review = progress.review.filter(item => item !== term);

    if (category === "mastered") {
      progress.mastered.push(term);
    } else {
      progress.review.push(term);
    }

    progress.reviewed += 1;

    saveProgress();

    currentIndex += 1;
    revealed = false;

    renderCard(container);
  }

  function startSession(container) {
    const reviewTerms = terms.filter(term =>
      progress.review.includes(term)
    );

    const unmasteredTerms = terms.filter(term =>
      !progress.mastered.includes(term)
    );

    const selectedTerms = reviewTerms.length
      ? [
          ...reviewTerms,
          ...unmasteredTerms.filter(term => !reviewTerms.includes(term))
        ]
      : unmasteredTerms;

    sessionTerms = shuffle(selectedTerms.length ? selectedTerms : terms);

    currentIndex = 0;
    revealed = false;

    renderCard(container);
  }

  function buildInterface() {
    const curriculum = document.getElementById("curriculum");

    if (!curriculum || curriculum.querySelector(".pnra-practice-panel")) {
      return;
    }

    const panel = createElement("section", "pnra-practice-panel");
    panel.id = "vocabulary-practice";

    panel.append(
      createElement("p", "eyebrow", "ACTIVE RECALL"),
      createElement("h2", "", "Vocabulary Practice Lab"),
      createElement(
        "p",
        "pnra-practice-description",
        "Strengthen your academic vocabulary through active recall, applied examples, and structured review."
      )
    );

    panel.append(createElement("div", "pnra-practice-stats"));

    const card = createElement("div", "pnra-practice-card");
    card.setAttribute("aria-live", "polite");
    panel.append(card);

    panel.append(createElement("div", "pnra-practice-actions"));
    panel.append(createElement("p", "pnra-practice-message"));

    curriculum.append(panel);

    startSession(panel);
    updateStats(panel);
  }

  function initialize() {
    if (!window.AcademyVocabulary) {
      console.warn(
        "Vocabulary Practice Lab is waiting for AcademyVocabulary."
      );
      return;
    }

    // IMPORTANT FIX:
    // Convert vocabulary objects into their actual term strings.
    terms = window.AcademyVocabulary
      .getTerms()
      .map(entry => entry.term)
      .filter(term => typeof term === "string" && term.length > 0);

    if (!terms.length) {
      console.warn("No vocabulary terms were found.");
      return;
    }

    addStyles();
    buildInterface();

    console.info(
      "Vocabulary Practice Lab initialized successfully:",
      terms.length,
      "terms loaded."
    );
  }

  window.AcademyVocabularyPractice = {
    initialize,
    getProgress: () => ({
      mastered: [...progress.mastered],
      review: [...progress.review],
      reviewed: progress.reviewed
    })
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
