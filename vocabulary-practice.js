
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Vocabulary Practice Lab
 * Version: 2.1.0
 *
 * Features:
 * - Interactive horizontal 3D flip cards
 * - Academic definitions and applied examples
 * - Related academic concepts
 * - Keyboard-accessible card interaction
 * - Know it / Review again tracking
 * - Persistent review progress
 * - Randomized practice sessions
 * - Automatic panel recovery after curriculum re-rendering
 */

(() => {
  const STORAGE_KEY = "pnra_vocabulary_practice_v1";
  const STYLE_ID = "pnra-vocabulary-practice-styles";
  const PANEL_ID = "flashcard-practice-studio";

  let terms = [];
  let currentIndex = 0;
  let revealed = false;
  let sessionTerms = [];
  let panelObserver = null;

  function loadProgress() {
    const defaults = {
      mastered: [],
      review: [],
      reviewed: 0
    };

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

      return {
        mastered: Array.isArray(saved?.mastered) ? saved.mastered : [],
        review: Array.isArray(saved?.review) ? saved.review : [],
        reviewed: Number.isFinite(saved?.reviewed) ? saved.reviewed : 0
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

      .pnra-practice-instructions {
        margin: 18px 0 10px;
        color: #766c63;
        font-size: 0.9rem;
        text-align: center;
      }

      .pnra-practice-card {
        width: 100%;
      }

      .pnra-flip-scene {
        width: 100%;
        min-height: 320px;
        margin: 18px 0;
        perspective: 1200px;
        cursor: pointer;
        outline: none;
      }

      .pnra-flip-scene:focus-visible {
        outline: 3px solid #9c7777;
        outline-offset: 5px;
        border-radius: 10px;
      }

      .pnra-flip-card {
        position: relative;
        width: 100%;
        min-height: 320px;
        transform-style: preserve-3d;
        transition: transform 650ms cubic-bezier(.2,.7,.2,1);
      }

      .pnra-flip-card.is-flipped {
        transform: rotateY(180deg);
      }

      .pnra-flip-face {
        position: absolute;
        inset: 0;
        min-height: 320px;
        padding: 28px;
        border: 1px solid #ded3c5;
        border-radius: 10px;
        background: #f5f0e6;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        overflow-wrap: anywhere;
        box-shadow: 0 5px 16px rgba(41, 35, 31, .06);
      }

      .pnra-flip-front {
        background: linear-gradient(145deg, #fffdf8 0%, #f5f0e6 100%);
      }

      .pnra-flip-back {
        transform: rotateY(180deg);
        background: #eee6d9;
        text-align: left;
        align-items: stretch;
        justify-content: flex-start;
        overflow-y: auto;
      }

      .pnra-flip-term {
        margin: 14px 0;
        color: #4e0000;
        font-family: Georgia, serif;
        font-size: clamp(1.6rem, 4vw, 2.4rem);
        line-height: 1.25;
      }

      .pnra-flip-number {
        color: #766c63;
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: .1em;
        text-transform: uppercase;
      }

      .pnra-flip-prompt {
        max-width: 440px;
        color: #766c63;
        line-height: 1.7;
      }

      .pnra-flip-hint {
        margin-top: 22px;
        color: #4e0000;
        font-size: .85rem;
        font-weight: 700;
      }

      .pnra-flip-back .pnra-practice-label {
        margin: 10px 0 4px;
        color: #766c63;
        font-size: .72rem;
        font-weight: 700;
        letter-spacing: .08em;
        text-transform: uppercase;
      }

      .pnra-flip-back h3 {
        margin: 5px 0 12px;
        font-size: 1.5rem;
      }

      .pnra-flip-back p:not(.pnra-practice-label) {
        margin: 5px 0 12px;
        color: #29231f;
        line-height: 1.7;
      }

      .pnra-flip-related {
        color: #766c63 !important;
        font-size: .9rem;
      }

      .pnra-practice-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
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

      .pnra-practice-button:hover {
        filter: brightness(1.12);
      }

      .pnra-practice-button:focus-visible {
        outline: 3px solid #9c7777;
        outline-offset: 3px;
      }

      .pnra-practice-message {
        min-height: 24px;
        margin-top: 12px;
        color: #766c63;
        text-align: center;
      }

      @media (prefers-reduced-motion: reduce) {
        .pnra-flip-card {
          transition: none;
        }
      }

      @media (max-width: 560px) {
        .pnra-practice-stats {
          grid-template-columns: 1fr;
        }

        .pnra-practice-panel {
          padding: 16px;
        }

        .pnra-flip-face {
          padding: 20px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = String(text);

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
    button.addEventListener("click", event => {
      event.stopPropagation();
      callback();
    });

    return button;
  }

  function flipCard(container) {
    if (currentIndex >= sessionTerms.length) return;

    revealed = !revealed;

    const flipCardElement = container.querySelector(".pnra-flip-card");
    const scene = container.querySelector(".pnra-flip-scene");

    if (!flipCardElement || !scene) return;

    flipCardElement.classList.toggle("is-flipped", revealed);

    scene.setAttribute(
      "aria-label",
      revealed
        ? "Vocabulary card showing the answer. Activate to return to the question."
        : "Vocabulary card showing the question. Activate to reveal the answer."
    );

    renderActions(container);
  }

  function renderActions(container) {
    const actions = container.querySelector(".pnra-practice-actions");
    if (!actions) return;

    actions.replaceChildren();

    if (currentIndex >= sessionTerms.length) return;

    if (revealed) {
      actions.append(
        createButton("Know it", () => markTerm("mastered", container)),
        createButton(
          "Review again",
          () => markTerm("review", container),
          true
        )
      );
    } else {
      actions.append(
        createButton("Flip card to reveal", () => flipCard(container))
      );
    }
  }

  function renderCard(container) {
    const card = container.querySelector(".pnra-practice-card");
    const message = container.querySelector(".pnra-practice-message");

    if (!card || !message) return;

    card.replaceChildren();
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

      container.querySelector(".pnra-practice-actions").replaceChildren(
        createButton("Start another session", () => startSession(container))
      );

      updateStats(container);
      return;
    }

    const term = sessionTerms[currentIndex];
    const data = window.AcademyVocabulary.getDefinition(term);

    if (!data) {
      card.append(
        createElement("p", "pnra-practice-label", "VOCABULARY ERROR"),
        createElement("p", "", `Could not find the definition for: ${term}`)
      );

      container.querySelector(".pnra-practice-actions").replaceChildren(
        createButton("Skip term", () => {
          currentIndex++;
          revealed = false;
          renderCard(container);
        })
      );

      updateStats(container);
      return;
    }

    const scene = createElement("div", "pnra-flip-scene");
    scene.tabIndex = 0;
    scene.setAttribute("role", "button");
    scene.setAttribute(
      "aria-label",
      "Vocabulary card showing the question. Activate to reveal the answer."
    );

    const flipCardElement = createElement("div", "pnra-flip-card");

    const front = createElement("div", "pnra-flip-face pnra-flip-front");

    front.append(
      createElement(
        "p",
        "pnra-flip-number",
        `TERM ${currentIndex + 1} OF ${sessionTerms.length}`
      ),
      createElement("h3", "pnra-flip-term", term),
      createElement(
        "p",
        "pnra-flip-prompt",
        "Try to recall the definition. Think about what this concept means and how it could appear in a psychology study."
      ),
      createElement(
        "p",
        "pnra-flip-hint",
        "CLICK CARD TO REVEAL ANSWER"
      )
    );

    const back = createElement("div", "pnra-flip-face pnra-flip-back");

    back.append(
      createElement("p", "pnra-practice-label", "ACADEMIC DEFINITION"),
      createElement("h3", "", term),
      createElement("p", "", data.definition),
      createElement("p", "pnra-practice-label", "APPLIED EXAMPLE"),
      createElement("p", "", data.example),
      createElement("p", "pnra-practice-label", "RELATED CONCEPTS"),
      createElement(
        "p",
        "pnra-flip-related",
        Array.isArray(data.related) ? data.related.join(" · ") : ""
      ),
      createElement(
        "p",
        "pnra-practice-label",
        "CLICK CARD TO FLIP BACK"
      )
    );

    flipCardElement.append(front, back);
    scene.append(flipCardElement);
    card.append(scene);

    scene.addEventListener("click", () => flipCard(container));

    scene.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        flipCard(container);
      }
    });

    renderActions(container);
    updateStats(container);
  }

  function markTerm(category, container) {
    const term = sessionTerms[currentIndex];

    if (!term) return;

    progress.mastered = progress.mastered.filter(item => item !== term);
    progress.review = progress.review.filter(item => item !== term);

    if (category === "mastered") {
      progress.mastered.push(term);
    } else {
      progress.review.push(term);
    }

    progress.reviewed += 1;

    saveProgress();

    currentIndex++;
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

  function createPanel() {
    const panel = createElement("section", "pnra-practice-panel");
    panel.id = PANEL_ID;

    panel.append(
      createElement("p", "eyebrow", "VOCABULARY DECK"),
      createElement("h2", "", "Vocabulary Flashcards"),
      createElement(
        "p",
        "pnra-practice-description",
        "Practice the Academy glossary through active recall, applied examples, and structured review."
      ),
      createElement(
        "p",
        "pnra-practice-instructions",
        "Try to define each term from memory, then flip the card to reveal its definition, example, and related concepts."
      ),
      createElement("div", "pnra-practice-stats"),
      createElement("div", "pnra-practice-card"),
      createElement("div", "pnra-practice-actions"),
      createElement("p", "pnra-practice-message")
    );

    startSession(panel);
    updateStats(panel);

    return panel;
  }

  function mountPanel() {
    const flashcardsPage = document.getElementById("flashcards");

    if (!flashcardsPage) return;

    const existingPanel = document.getElementById(PANEL_ID);

    if (existingPanel) return;

    const panel = createPanel();
    flashcardsPage.append(panel);
  }

  function watchForFlashcardPageChanges() {
    if (panelObserver) return;

    const flashcardsPage = document.getElementById("flashcards");
    if (!flashcardsPage) return;

    panelObserver = new MutationObserver(() => {
      if (!document.getElementById(PANEL_ID)) {
        mountPanel();
      }
    });

    panelObserver.observe(flashcardsPage, {
      childList: true
    });
  }

  function initialize() {
    if (!window.AcademyVocabulary) {
      console.warn("Flashcard Studio is waiting for AcademyVocabulary.");
      return;
    }

    terms = window.AcademyVocabulary
      .getTerms()
      .map(entry => typeof entry === "string" ? entry : entry.term)
      .filter(term => typeof term === "string" && term.length > 0);

    if (!terms.length) {
      console.warn("No vocabulary terms were found.");
      return;
    }

    addStyles();
    mountPanel();
    watchForFlashcardPageChanges();

    console.info(
      "Flashcard Studio initialized successfully:",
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
