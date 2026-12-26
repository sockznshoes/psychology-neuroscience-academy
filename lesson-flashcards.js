```javascript
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Lesson Flashcard System
 * Version: 1.1.0
 *
 * Features:
 * - Lesson-specific flashcard collections
 * - Automatic lesson identification by title
 * - Interactive 3D card flipping
 * - Know it / Review again tracking
 * - Persistent review progress
 * - Integration with the lesson Study tab
 * - Expandable flashcard architecture
 */

(() => {
  const STORAGE_KEY = "pnra_lesson_flashcards_v1";

  const progress = loadProgress();

  /*
   * Maps the actual lesson titles in curriculum.js
   * to their corresponding lesson IDs.
   */
  const lessonTitleMap = {
    "The Origins of Psychological Inquiry": "origins",
    "The Development of Experimental Psychology": "physiology",
    "Psychology as a Scientific Discipline": "scientific-method",
    "Structuralism and Functionalism": "structuralism-functionalism",
    "Behaviorism and Learning": "behaviorism",
    "Gestalt, Psychoanalytic, and Humanistic Psychology":
      "gestalt-psychoanalytic-humanistic",
    "The Cognitive Revolution": "cognitive-revolution",
    "Contemporary Perspectives": "modern-perspectives",
    "Levels of Analysis": "levels-analysis",
    "Research Ethics and Replication": "ethics-replication"
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return saved && typeof saved === "object" ? saved : {};
    } catch (error) {
      console.warn("Lesson flashcard progress could not be loaded.", error);
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Lesson flashcard progress could not be saved.", error);
    }
  }

  function createCard(front, back, category = "Lesson content") {
    return { front, back, category };
  }

  const lessonCards = {
    "origins": [
      createCard(
        "What does psychology scientifically study?",
        "Behavior and mental processes."
      ),
      createCard(
        "What distinguishes modern psychology?",
        "Systematic empirical investigation of behavior and mental processes."
      ),
      createCard(
        "Why is psychology interdisciplinary?",
        "It draws on biology, neuroscience, sociology, philosophy, and other fields."
      )
    ],

    "physiology": [
      createCard(
        "What is biological psychology?",
        "The study of biological processes underlying behavior and mental activity."
      ),
      createCard(
        "What is the nervous system?",
        "A network of structures that coordinates communication and activity throughout the body."
      ),
      createCard(
        "What is a neuron?",
        "A specialized cell that receives, processes, and transmits information."
      )
    ],

    "scientific-method": [
      createCard(
        "What is an operational definition?",
        "A precise description of how a variable is measured or manipulated."
      ),
      createCard(
        "What is a hypothesis?",
        "A testable prediction about a relationship or phenomenon."
      ),
      createCard(
        "What is replication?",
        "Repeating a study to evaluate the reliability of its findings."
      )
    ],

    "structuralism-functionalism": [
      createCard(
        "What did structuralism investigate?",
        "The basic components and structures of conscious experience."
      ),
      createCard(
        "What did functionalism investigate?",
        "How mental processes and behavior help organisms adapt."
      )
    ],

    "behaviorism": [
      createCard(
        "What does behaviorism emphasize?",
        "Observable behavior and the effects of environmental learning."
      ),
      createCard(
        "What is classical conditioning?",
        "Learning through associations between stimuli."
      ),
      createCard(
        "What is operant conditioning?",
        "Learning through the consequences of behavior."
      )
    ],

    "gestalt-psychoanalytic-humanistic": [
      createCard(
        "What is the central idea of Gestalt psychology?",
        "Experience is organized into meaningful wholes."
      ),
      createCard(
        "What does psychoanalytic theory emphasize?",
        "Unconscious processes and their influence on behavior."
      ),
      createCard(
        "What does humanistic psychology emphasize?",
        "Personal meaning, agency, growth, and human potential."
      )
    ],

    "cognitive-revolution": [
      createCard(
        "What did the cognitive revolution emphasize?",
        "Scientific investigation of internal mental processes."
      ),
      createCard(
        "What is cognition?",
        "Mental processes involved in acquiring, processing, storing, and using information."
      )
    ],

    "modern-perspectives": [
      createCard(
        "What is the biopsychosocial perspective?",
        "An approach integrating biological, psychological, and social influences."
      ),
      createCard(
        "What is cognitive neuroscience?",
        "The study of neural mechanisms underlying cognitive processes."
      )
    ],

    "levels-analysis": [
      createCard(
        "What are levels of analysis?",
        "Different explanatory levels used to investigate a phenomenon."
      ),
      createCard(
        "Why use multiple levels of analysis?",
        "Complex behavior often requires complementary biological, psychological, and social explanations."
      )
    ],

    "ethics-replication": [
      createCard(
        "Why is informed consent important?",
        "It supports voluntary participation through an understanding of relevant research information."
      ),
      createCard(
        "What is research replication?",
        "Repeating research to assess the consistency and reliability of findings."
      ),
      createCard(
        "Why is research transparency important?",
        "It allows methods and findings to be evaluated and scrutinized."
      )
    ]
  };

  function getCards(lessonId) {
    return lessonCards[lessonId] || [];
  }

  function getLessonProgress(lessonId) {
    const records = progress[lessonId] || {};

    return {
      known: Object.values(records).filter(value => value === "known").length,
      review: Object.values(records).filter(value => value === "review").length,
      total: getCards(lessonId).length
    };
  }

  function recordAnswer(lessonId, cardIndex, result) {
    if (!progress[lessonId]) {
      progress[lessonId] = {};
    }

    progress[lessonId][cardIndex] = result;
    saveProgress();

    return getLessonProgress(lessonId);
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
  }

  function addStyles() {
    if (document.getElementById("lesson-flashcard-styles")) return;

    const style = document.createElement("style");
    style.id = "lesson-flashcard-styles";

    style.textContent = `
      .lesson-flashcard-area {
        display: grid;
        gap: 18px;
        margin-top: 18px;
      }

      .lesson-flashcard {
        min-height: 230px;
        perspective: 1000px;
        cursor: pointer;
        outline-offset: 5px;
      }

      .lesson-flashcard-inner {
        position: relative;
        width: 100%;
        min-height: 230px;
        transform-style: preserve-3d;
        transition: transform .55s ease;
      }

      .lesson-flashcard.flipped .lesson-flashcard-inner {
        transform: rotateY(180deg);
      }

      .lesson-flashcard-face {
        position: absolute;
        inset: 0;
        min-height: 230px;
        display: grid;
        place-content: center;
        padding: 28px;
        border: 1px solid #ded3c5;
        border-radius: 12px;
        background: #fffdf8;
        text-align: center;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
      }

      .lesson-flashcard-front {
        background: #f5f0e6;
      }

      .lesson-flashcard-back {
        transform: rotateY(180deg);
        background: #4e0000;
        color: #fffdf8;
      }

      .lesson-flashcard-face h3 {
        font-family: "Book Antiqua", Georgia, serif;
        line-height: 1.5;
      }

      .lesson-flashcard-back h3 {
        color: #fffdf8;
      }

      .lesson-flashcard-hint {
        font-size: .85rem;
        color: #766c63;
      }

      .lesson-flashcard-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }

      .lesson-flashcard-controls button {
        padding: 11px 18px;
        border: 1px solid #ded3c5;
        border-radius: 7px;
        background: #fffdf8;
        color: #4e0000;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }

      .lesson-flashcard-controls button:hover {
        background: #eee6d9;
      }

      .lesson-flashcard-controls button:disabled {
        opacity: .4;
        cursor: not-allowed;
      }

      .lesson-flashcard-controls .known-button {
        background: #4e0000;
        color: #fffdf8;
      }

      .lesson-flashcard-progress {
        display: flex;
        flex-wrap: wrap;
        gap: 18px;
        color: #594b41;
        font-size: .9rem;
      }

      .lesson-flashcard-empty {
        padding: 20px;
        border: 1px dashed #ded3c5;
        border-radius: 10px;
        background: #f5f0e6;
        line-height: 1.7;
      }

      .lesson-flashcard-counter {
        color: #766c63;
        font-size: .9rem;
      }

      @media (prefers-reduced-motion: reduce) {
        .lesson-flashcard-inner {
          transition: none;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createFlashcardInterface(lessonId) {
    const cards = getCards(lessonId);
    const area = createElement("div", "lesson-flashcard-area");

    if (!cards.length) {
      area.appendChild(createElement(
        "div",
        "lesson-flashcard-empty",
        "Flashcards for this lesson are being developed. Additional lesson collections will be added as the curriculum expands."
      ));

      return area;
    }

    let currentIndex = 0;
    let flipped = false;

    const counter = createElement("p", "lesson-flashcard-counter");
    const progressDisplay = createElement("div", "lesson-flashcard-progress");

    const card = createElement("div", "lesson-flashcard");
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    const inner = createElement("div", "lesson-flashcard-inner");
    const front = createElement("div", "lesson-flashcard-face lesson-flashcard-front");
    const back = createElement("div", "lesson-flashcard-face lesson-flashcard-back");

    const frontHeading = createElement("h3");
    const backHeading = createElement("h3");

    front.appendChild(frontHeading);
    back.appendChild(backHeading);
    inner.append(front, back);
    card.appendChild(inner);

    const hint = createElement(
      "p",
      "lesson-flashcard-hint",
      "Select the card to reveal the answer."
    );

    const controls = createElement("div", "lesson-flashcard-controls");

    const previous = createElement("button", "", "Previous");
    const next = createElement("button", "", "Next");
    const review = createElement("button", "", "Review again");
    const known = createElement("button", "known-button", "✓ Know it");

    previous.type = "button";
    next.type = "button";
    review.type = "button";
    known.type = "button";

    function updateProgress() {
      const stats = getLessonProgress(lessonId);

      progressDisplay.textContent =
        `Known: ${stats.known} · Review again: ${stats.review} · Total: ${stats.total}`;
    }

    function render() {
      const current = cards[currentIndex];

      frontHeading.textContent = current.front;
      backHeading.textContent = current.back;

      counter.textContent = `Card ${currentIndex + 1} of ${cards.length}`;

      card.classList.toggle("flipped", flipped);

      hint.textContent = flipped
        ? "Answer revealed. Rate your recall below."
        : "Select the card to reveal the answer.";

      previous.disabled = currentIndex === 0;
      next.disabled = currentIndex === cards.length - 1;

      card.setAttribute(
        "aria-label",
        flipped
          ? "Answer displayed. Activate to show the question."
          : "Question displayed. Activate to reveal the answer."
      );

      updateProgress();
    }

    function flip() {
      flipped = !flipped;
      render();
    }

    function move(direction) {
      currentIndex = Math.max(
        0,
        Math.min(cards.length - 1, currentIndex + direction)
      );

      flipped = false;
      render();
    }

    function rate(result) {
      recordAnswer(lessonId, currentIndex, result);

      if (currentIndex < cards.length - 1) {
        move(1);
      } else {
        updateProgress();
        hint.textContent = "You've reached the end of this lesson's cards.";
      }
    }

    card.addEventListener("click", flip);

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        flip();
      }
    });

    previous.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    review.addEventListener("click", () => rate("review"));
    known.addEventListener("click", () => rate("known"));

    controls.append(previous, review, known, next);
    area.append(counter, progressDisplay, card, hint, controls);

    render();

    return area;
  }

  /*
   * Identify the current lesson using its title.
   * This avoids depending on a data attribute that
   * curriculum.js does not currently create.
   */
  function getLessonId(workspace) {
    if (workspace.dataset.lessonId) {
      return workspace.dataset.lessonId;
    }

    const title = workspace.querySelector(".lesson-header h2");

    if (!title) return null;

    return lessonTitleMap[title.textContent.trim()] || null;
  }

  function attachToLesson(workspace) {
    if (workspace.dataset.lessonFlashcardsReady === "true") return;

    const studyPanel = workspace.querySelector(
      '[data-lesson-tab-panel="study"]'
    );

    if (!studyPanel) return;

    const lessonId = getLessonId(workspace);

    if (!lessonId) {
      console.warn("Could not identify lesson for flashcards.");
      return;
    }

    const heading = createElement("h3", "", "Lesson Flashcards");

    const description = createElement(
      "p",
      "",
      "Use active recall to strengthen your understanding of this lesson's key concepts."
    );

    studyPanel.append(
      heading,
      description,
      createFlashcardInterface(lessonId)
    );

    workspace.dataset.lessonId = lessonId;
    workspace.dataset.lessonFlashcardsReady = "true";

    console.info(`Flashcards connected to lesson: ${lessonId}`);
  }

  function initialize() {
    addStyles();

    const curriculum = document.getElementById("curriculum");

    if (!curriculum) {
      console.warn("Curriculum section not found. Flashcards were not initialized.");
      return;
    }

    function scan() {
      curriculum.querySelectorAll(".lesson-workspace").forEach(attachToLesson);
    }

    scan();

    const observer = new MutationObserver(scan);

    observer.observe(curriculum, {
      childList: true,
      subtree: true
    });

    window.AcademyLessonFlashcards = {
      getCards,
      getLessonProgress,
      recordAnswer,
      createFlashcardInterface,
      refresh: scan
    };

    console.info("Lesson Flashcards initialized successfully.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
```
