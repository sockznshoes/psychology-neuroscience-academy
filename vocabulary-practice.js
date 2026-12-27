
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
      reviewed: 0,
      schedule: {},
      lastReviewedAt: null
    };

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

      return {
        mastered: Array.isArray(saved?.mastered) ? saved.mastered : [],
        review: Array.isArray(saved?.review) ? saved.review : [],
        reviewed: Number.isFinite(saved?.reviewed) ? saved.reviewed : 0,
        schedule: saved?.schedule && typeof saved.schedule === "object" && !Array.isArray(saved.schedule) ? saved.schedule : {},
        lastReviewedAt: typeof saved?.lastReviewedAt === "string" ? saved.lastReviewedAt : null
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

      .pnra-practice-session-controls{display:flex;flex-wrap:wrap;gap:9px;margin:14px 0}
      .pnra-practice-session-controls .pnra-practice-button{flex:1 1 150px}
      .pnra-practice-stats {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 12px;
        margin: 18px 0;
      }

      .pnra-practice-progress-wrap {
        margin: 16px 0 22px;
        padding: 13px 15px;
        border: 1px solid #ded3c5;
        border-radius: 7px;
        background: #fffdf8;
      }

      .pnra-practice-progress-heading {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 8px;
        color: #4e0000;
        font: 700 11px/1.5 system-ui, sans-serif;
      }

      .pnra-practice-progress {
        display: block;
        width: 100%;
        height: 10px;
        accent-color: #6e2938;
      }

      .pnra-practice-progress::-webkit-progress-bar {
        border-radius: 99px;
        background: #e9dfd2;
      }

      .pnra-practice-progress::-webkit-progress-value {
        border-radius: 99px;
        background: #6e2938;
      }

      .pnra-practice-progress::-moz-progress-bar {
        border-radius: 99px;
        background: #6e2938;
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
          grid-template-columns: repeat(2, minmax(0, 1fr));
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
      createStat("Self-marked", progress.mastered.length),
      createStat("Due now", getDueTerms().length),
      createStat("This session", sessionTerms.length
        ? Math.min(currentIndex, sessionTerms.length) + " / " + sessionTerms.length
        : "0 / 0"),
      createStat("Total terms", terms.length)
    );

    const progressBar = container.querySelector(".pnra-practice-progress");
    const progressLabel = container.querySelector(".pnra-practice-progress-label");
    if (progressBar && progressLabel) {
      const total = sessionTerms.length;
      const completed = total ? Math.min(currentIndex, total) : 0;
      progressBar.max = Math.max(total, 1);
      progressBar.value = completed;
      progressBar.setAttribute(
        "aria-valuetext",
        total ? completed + " of " + total + " terms completed" : "No terms in this session"
      );
      progressLabel.textContent = total
        ? completed + " of " + total
        : "No terms queued";
    }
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
    scene.setAttribute("aria-pressed", String(revealed));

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
      const heading = createElement(
        "h3",
        "",
        sessionTerms.length
          ? "You've reached the end of this practice session."
          : "No terms are due right now."
      );
      heading.tabIndex = -1;

      card.append(
        createElement("p", "pnra-practice-label", sessionTerms.length ? "SESSION COMPLETE" : "REVIEW SCHEDULE"),
        heading,
        createElement(
          "p",
          "",
          sessionTerms.length
            ? "Your review progress has been saved. Your next review dates are scheduled automatically."
            : "Your scheduled review queue is clear. You can start a recommended session or study the full vocabulary deck."
        )
      );

      container.querySelector(".pnra-practice-actions").replaceChildren(
        createButton("Start recommended session", () => startSession(container, "recommended")),
        createButton("Study all terms", () => startSession(container, "all"), true)
      );

      updateStats(container);
      if (document.contains(heading)) heading.focus();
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
    scene.setAttribute("aria-pressed", "false");
    scene.setAttribute("aria-keyshortcuts", "Enter Space");
    scene.setAttribute("aria-describedby", "pnra-practice-instructions");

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
    if (document.contains(scene) && currentIndex > 0) scene.focus();
  }

  function markTerm(category, container) {
    const term = sessionTerms[currentIndex];

    if (!term) return;

    const previous = progress.schedule[term] || {};
    const repetitions = category === "mastered" ? Math.max(0, Number(previous.repetitions) || 0) + 1 : 0;
    const intervals = [1, 3, 7, 14, 30, 60, 90];
    const intervalDays = category === "mastered" ? intervals[Math.min(repetitions - 1, intervals.length - 1)] : 1;
    const reviewedAt = new Date();
    const dueAt = new Date(reviewedAt.getTime() + intervalDays * 24 * 60 * 60 * 1000);

    progress.mastered = progress.mastered.filter(item => item !== term);
    progress.review = progress.review.filter(item => item !== term);
    if (category === "mastered") progress.mastered.push(term);
    else progress.review.push(term);

    progress.schedule[term] = {
      repetitions,
      intervalDays,
      lastReviewedAt: reviewedAt.toISOString(),
      dueAt: dueAt.toISOString(),
      status: category === "mastered" ? "learning" : "review"
    };
    progress.lastReviewedAt = reviewedAt.toISOString();
    progress.reviewed += 1;

    saveProgress();

    currentIndex++;
    revealed = false;

    renderCard(container);
    const message = container.querySelector(".pnra-practice-message");
    if (message) {
      message.textContent = category === "mastered"
        ? term + " marked as self-mastered. Your next review is scheduled in " + intervalDays + " day" + (intervalDays === 1 ? "" : "s") + "."
        : term + " added to your review queue. It will be due tomorrow.";
    }
  }

  function getDueTerms(now = Date.now()) {
    return terms.filter(term => {
      const item = progress.schedule[term];
      return Boolean(item) && (!Number.isFinite(Date.parse(item.dueAt)) || Date.parse(item.dueAt) <= now);
    });
  }

  function startSession(container, mode = "recommended") {
    const dueTerms = getDueTerms();
    const unmasteredTerms = terms.filter(term => !progress.mastered.includes(term));
    let selectedTerms = terms;
    if (mode === "due") selectedTerms = dueTerms;
    else if (mode === "recommended") selectedTerms = [...dueTerms, ...unmasteredTerms.filter(term => !dueTerms.includes(term))];

    sessionTerms = shuffle(selectedTerms.length ? selectedTerms : (mode === "due" ? [] : terms));
    currentIndex = 0;
    revealed = false;
    renderCard(container);
    updateStats(container);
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
      (() => {
        const instructions = createElement(
          "p",
          "pnra-practice-instructions",
          "Try to define each term from memory, then flip the card to reveal its definition, example, and related concepts."
        );
        instructions.id = "pnra-practice-instructions";
        return instructions;
      })(),
      createElement("div", "pnra-practice-stats"),
      (() => {
        const wrap = createElement("div", "pnra-practice-progress-wrap");
        const heading = createElement("div", "pnra-practice-progress-heading");
        heading.append(
          createElement("span", "", "Session progress"),
          createElement("span", "pnra-practice-progress-label", "0 of 0")
        );
        const progressBar = document.createElement("progress");
        progressBar.className = "pnra-practice-progress";
        progressBar.max = 1;
        progressBar.value = 0;
        progressBar.setAttribute("aria-label", "Vocabulary practice session progress");
        progressBar.setAttribute("aria-valuetext", "No terms in this session");
        wrap.append(heading, progressBar);
        return wrap;
      })(),
      createElement("div", "pnra-practice-session-controls"),
      createElement("div", "pnra-practice-card"),
      createElement("div", "pnra-practice-actions"),
      (() => {
        const message = createElement("p", "pnra-practice-message");
        message.setAttribute("role", "status");
        message.setAttribute("aria-live", "polite");
        message.setAttribute("aria-atomic", "true");
        return message;
      })()
    );

    const controls = panel.querySelector(".pnra-practice-session-controls");
    controls.append(
      createButton("Study due terms", () => startSession(panel, "due")),
      createButton("Recommended session", () => startSession(panel, "recommended"), true),
      createButton("Study all terms", () => startSession(panel, "all"), true)
    );
    startSession(panel, "recommended");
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
      reviewed: progress.reviewed,
      dueTerms: getDueTerms(),
      schedule: { ...progress.schedule },
      lastReviewedAt: progress.lastReviewedAt
    }),
    getDueTerms
  };

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
})();
