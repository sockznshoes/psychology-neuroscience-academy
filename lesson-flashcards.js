
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Lesson Flashcard System
 * Version: 1.2.0
 *
 * Features:
 * - 80 lesson-specific academic flashcards
 * - Definitions, theories, researchers, and applications
 * - Conceptual distinctions and scientific principles
 * - Interactive 3D card flipping
 * - Know it / Review again tracking
 * - Persistent review progress
 * - Integration with the lesson Study tab
 * - Expandable lesson-specific architecture
 */

(() => {
  const STORAGE_KEY = "pnra_lesson_flashcards_v1";

  const progress = loadProgress();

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

  function createCard(front, back, category = "Core concepts") {
    return { front, back, category };
  }

  /*
   * Existing cards remain in their original positions.
   * New cards are appended to preserve saved review indexes.
   */

  const lessonCards = {
    origins: [
      createCard("What does psychology scientifically study?",
        "Behavior and mental processes."),
      createCard("What distinguishes modern psychology?",
        "Systematic empirical investigation of behavior and mental processes."),
      createCard("Why is psychology interdisciplinary?",
        "It draws on biology, neuroscience, sociology, philosophy, and other fields."),

      createCard("What is empiricism?",
        "The view that knowledge develops through observation and experience.",
        "Philosophy"),
      createCard("How did philosophy contribute to psychology?",
        "It raised questions about the mind, knowledge, consciousness, and human nature.",
        "History"),
      createCard("What is rationalism?",
        "The view that reason is a major source of knowledge.",
        "Philosophy"),
      createCard("Why is introspection historically important?",
        "It was used to examine and describe conscious experience.",
        "Historical methods"),
      createCard("Why did psychology develop as a separate science?",
        "Researchers began systematically testing questions about mind and behavior.",
        "History")
    ],

    physiology: [
      createCard("What is biological psychology?",
        "The study of biological processes underlying behavior and mental activity."),
      createCard("What is the nervous system?",
        "A network of structures that coordinates communication and activity throughout the body."),
      createCard("What is a neuron?",
        "A specialized cell that receives, processes, and transmits information."),

      createCard("Who established the first experimental psychology laboratory?",
        "Wilhelm Wundt, in Leipzig, Germany, in 1879.",
        "Researchers"),
      createCard("What is psychophysics?",
        "The study of relationships between physical stimuli and psychological experience.",
        "Research traditions"),
      createCard("What is a sensory threshold?",
        "The boundary at which a stimulus becomes detectable or distinguishable.",
        "Sensation"),
      createCard("What is reaction time?",
        "The interval between presentation of a stimulus and a response.",
        "Experimental methods"),
      createCard("How did physiology influence psychology?",
        "It demonstrated that sensation and behavior could be investigated experimentally.",
        "Historical contributions")
    ],

    "scientific-method": [
      createCard("What is an operational definition?",
        "A precise description of how a variable is measured or manipulated."),
      createCard("What is a hypothesis?",
        "A testable prediction about a relationship or phenomenon."),
      createCard("What is replication?",
        "Repeating a study to evaluate the reliability of its findings."),

      createCard("What is a theory in science?",
        "An organized explanation supported by evidence and used to generate predictions.",
        "Scientific reasoning"),
      createCard("What is a variable?",
        "A characteristic or condition that can take different values.",
        "Research methods"),
      createCard("What is an independent variable?",
        "The variable manipulated or used to define groups in an experiment.",
        "Experimental design"),
      createCard("What is a dependent variable?",
        "The measured outcome in a study.",
        "Experimental design"),
      createCard("What is falsifiability?",
        "The possibility that evidence could demonstrate a claim is incorrect.",
        "Scientific reasoning")
    ],

    "structuralism-functionalism": [
      createCard("What did structuralism investigate?",
        "The basic components and structures of conscious experience."),
      createCard("What did functionalism investigate?",
        "How mental processes and behavior help organisms adapt."),

      createCard("Who is associated with structuralism?",
        "Edward Titchener, who developed structuralist psychology.",
        "Researchers"),
      createCard("Who is associated with functionalism?",
        "William James, an influential early American psychologist.",
        "Researchers"),
      createCard("What method did structuralists emphasize?",
        "Trained introspection to describe elements of conscious experience.",
        "Historical methods"),
      createCard("What influenced functionalist thinking?",
        "Evolutionary ideas about adaptation and the usefulness of mental activity.",
        "Theoretical foundations"),
      createCard("How did structuralism and functionalism differ?",
        "Structuralism examined mental components; functionalism examined their purposes.",
        "Conceptual distinctions"),
      createCard("What is adaptation in functionalist thinking?",
        "Adjustment that helps an organism respond to environmental demands.",
        "Core concepts")
    ],

    behaviorism: [
      createCard("What does behaviorism emphasize?",
        "Observable behavior and the effects of environmental learning."),
      createCard("What is classical conditioning?",
        "Learning through associations between stimuli."),
      createCard("What is operant conditioning?",
        "Learning through the consequences of behavior."),

      createCard("Who is associated with classical conditioning?",
        "Ivan Pavlov, whose research examined learned stimulus associations.",
        "Researchers"),
      createCard("Who developed the law of effect?",
        "Edward Thorndike, who studied how consequences influence behavior.",
        "Researchers"),
      createCard("Who is strongly associated with operant conditioning?",
        "B. F. Skinner, a major figure in experimental behavior analysis.",
        "Researchers"),
      createCard("What is reinforcement?",
        "A consequence that increases the future likelihood of a behavior.",
        "Learning principles"),
      createCard("What is punishment?",
        "A consequence that decreases the future likelihood of a behavior.",
        "Learning principles")
    ],

    "gestalt-psychoanalytic-humanistic": [
      createCard("What is the central idea of Gestalt psychology?",
        "Experience is organized into meaningful wholes."),
      createCard("What does psychoanalytic theory emphasize?",
        "Unconscious processes and their influence on behavior."),
      createCard("What does humanistic psychology emphasize?",
        "Personal meaning, agency, growth, and human potential."),

      createCard("What does the Gestalt principle of proximity describe?",
        "The tendency to perceive nearby elements as belonging together.",
        "Perception"),
      createCard("What does the Gestalt principle of similarity describe?",
        "The tendency to group elements that share visual characteristics.",
        "Perception"),
      createCard("Who founded psychoanalysis?",
        "Sigmund Freud, who emphasized unconscious psychological processes.",
        "Researchers"),
      createCard("Who is associated with person-centered therapy?",
        "Carl Rogers, a major humanistic psychologist.",
        "Researchers"),
      createCard("What is self-actualization?",
        "The development and expression of an individual's potential.",
        "Humanistic concepts")
    ],

    "cognitive-revolution": [
      createCard("What did the cognitive revolution emphasize?",
        "Scientific investigation of internal mental processes."),
      createCard("What is cognition?",
        "Mental processes involved in acquiring, processing, storing, and using information."),

      createCard("What is information processing?",
        "The study of how information is received, transformed, stored, and retrieved.",
        "Core concepts"),
      createCard("What is working memory?",
        "A limited-capacity system for temporarily holding and manipulating information.",
        "Memory"),
      createCard("What is attention?",
        "The selection of information for enhanced cognitive processing.",
        "Cognition"),
      createCard("What is a cognitive schema?",
        "An organized mental framework used to interpret information.",
        "Cognition"),
      createCard("How did computers influence cognitive psychology?",
        "They provided models for studying information processing and computation.",
        "Historical influences"),
      createCard("Why was the cognitive revolution significant?",
        "It restored internal mental processes as legitimate scientific subjects.",
        "Historical significance")
    ],

    "modern-perspectives": [
      createCard("What is the biopsychosocial perspective?",
        "An approach integrating biological, psychological, and social influences."),
      createCard("What is cognitive neuroscience?",
        "The study of neural mechanisms underlying cognitive processes."),

      createCard("What is evolutionary psychology?",
        "The study of psychological processes in relation to evolutionary principles.",
        "Contemporary perspectives"),
      createCard("What is cultural psychology?",
        "The study of how culture and psychological processes influence one another.",
        "Contemporary perspectives"),
      createCard("What is behavioral genetics?",
        "The study of genetic and environmental contributions to behavioral variation.",
        "Biological perspectives"),
      createCard("What is computational neuroscience?",
        "The use of mathematical and computational models to study nervous systems.",
        "Neuroscience"),
      createCard("What is social neuroscience?",
        "The study of neural, hormonal, and biological processes in social behavior.",
        "Interdisciplinary perspectives"),
      createCard("Why do modern psychologists use multiple perspectives?",
        "Different approaches reveal complementary aspects of complex phenomena.",
        "Scientific integration")
    ],

    "levels-analysis": [
      createCard("What are levels of analysis?",
        "Different explanatory levels used to investigate a phenomenon."),
      createCard("Why use multiple levels of analysis?",
        "Complex behavior often requires complementary biological, psychological, and social explanations."),

      createCard("What is a biological explanation?",
        "An account involving genes, brain activity, hormones, or physiology.",
        "Explanatory levels"),
      createCard("What is a psychological explanation?",
        "An account involving cognition, emotion, motivation, or learning.",
        "Explanatory levels"),
      createCard("What is a social explanation?",
        "An account involving relationships, groups, institutions, and social environments.",
        "Explanatory levels"),
      createCard("What is reductionism?",
        "Explaining a complex phenomenon primarily through simpler components.",
        "Philosophy of science"),
      createCard("What is an integrative explanation?",
        "An explanation combining evidence across multiple levels of analysis.",
        "Scientific reasoning"),
      createCard("Why is correlation across levels not automatically causation?",
        "An observed relationship does not establish which process causes another.",
        "Research reasoning")
    ],

    "ethics-replication": [
      createCard("Why is informed consent important?",
        "It supports voluntary participation through an understanding of relevant research information."),
      createCard("What is research replication?",
        "Repeating research to assess the consistency and reliability of findings."),
      createCard("Why is research transparency important?",
        "It allows methods and findings to be evaluated and scrutinized."),

      createCard("What is confidentiality in research?",
        "Protecting participants' identifiable information from unauthorized disclosure.",
        "Research ethics"),
      createCard("What is an institutional review board?",
        "A committee that reviews research involving human participants for ethical protections.",
        "Research oversight"),
      createCard("What is the right to withdraw?",
        "A participant's ability to leave a study without penalty.",
        "Participant protections"),
      createCard("What is preregistration?",
        "Recording research questions and planned methods before analyzing results.",
        "Open science"),
      createCard("What is publication bias?",
        "The tendency for studies with certain results to be published more often.",
        "Research integrity")
    ]
  };

  const generatedCardCache = Object.create(null);

  function compactCardText(value, limit = 520) {
    const text = String(value || "").replace(/\s+/g, " ").trim();
    if (text.length <= limit) return text;
    const shortened = text.slice(0, limit - 1);
    const lastSpace = shortened.lastIndexOf(" ");
    return shortened.slice(0, lastSpace > limit * 0.72 ? lastSpace : shortened.length) + "…";
  }

  function getCurriculumLesson(lessonId) {
    try {
      const lessons = window.CurriculumModule?.getAllLessons?.();
      return Array.isArray(lessons)
        ? lessons.find(lesson => lesson.id === lessonId) || null
        : null;
    } catch (error) {
      console.warn("Could not retrieve curriculum content for flashcards.", error);
      return null;
    }
  }

  function buildSupplementalCards(lessonId) {
    const lesson = getCurriculumLesson(lessonId);
    if (!lesson) return [];

    const content = lesson.content || {};
    const sections = Array.isArray(content.sections) ? content.sections : [];
    const cards = [];
    const seen = new Set();

    function add(front, back, category) {
      const question = compactCardText(front, 180);
      const answer = compactCardText(back, 560);
      if (!question || !answer) return;

      const signature = (question + "|" + answer).toLowerCase();
      if (seen.has(signature)) return;

      seen.add(signature);
      cards.push(createCard(question, answer, category || "Lesson review"));
    }

    const vocabulary = window.AcademyVocabulary;
    const terms = Array.isArray(lesson.vocabulary) ? lesson.vocabulary : [];

    terms.forEach(term => {
      const entry = vocabulary?.getDefinition?.(term);

      if (entry?.definition) {
        const answer = [
          entry.definition,
          entry.example ? "Example: " + entry.example : ""
        ].filter(Boolean).join(" ");
        add("What is " + (entry.term || term) + "?", answer,
          entry.category || "Lesson vocabulary");
        return;
      }

      const normalizedTerm = String(term).toLowerCase();
      const contextualParagraph = sections
        .flatMap(section => Array.isArray(section.paragraphs) ? section.paragraphs : [])
        .find(paragraph => String(paragraph).toLowerCase().includes(normalizedTerm));

      if (contextualParagraph) {
        add("How is " + term + " used in this lesson?", contextualParagraph,
          "Vocabulary in context");
      }
    });

    sections.slice(0, 5).forEach(section => {
      const explanation = compactCardText(
        (Array.isArray(section.paragraphs) ? section.paragraphs : []).join(" "),
        520
      );
      if (section.title && explanation) {
        add("Explain the central idea of " + section.title + ".", explanation,
          "Lesson comprehension");
      }
    });

    const knowledgeCheck = content.question;
    if (knowledgeCheck?.prompt && Array.isArray(knowledgeCheck.options)) {
      const correctIndex = Number(knowledgeCheck.answer);
      const correctAnswer = knowledgeCheck.options[correctIndex];
      if (correctAnswer) {
        add(knowledgeCheck.prompt,
          [correctAnswer, knowledgeCheck.explanation || ""].filter(Boolean).join(" "),
          "Knowledge check review");
      }
    }

    if (cards.length < 5 && Array.isArray(content.keyTakeaways)) {
      content.keyTakeaways.forEach((takeaway, index) => {
        if (cards.length >= 8) return;
        add("Recall a key takeaway from " + lesson.title + " · " + (index + 1),
          takeaway, "Key takeaways");
      });
    }

    if (cards.length < 5 && content.introduction) {
      add("What is the overall focus of this lesson?",
        content.introduction, "Lesson overview");
    }

    if (cards.length < 5 && lesson.description) {
      add("What does this lesson examine?",
        lesson.description, "Lesson overview");
    }

    return cards.slice(0, 18);
  }

  function getCards(lessonId) {
    const curated = lessonCards[lessonId] || [];

    if (!Object.prototype.hasOwnProperty.call(generatedCardCache, lessonId)) {
      generatedCardCache[lessonId] = buildSupplementalCards(lessonId);
    }

    return curated.concat(generatedCardCache[lessonId]);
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
        min-height: 250px;
        perspective: 1000px;
        cursor: pointer;
        outline-offset: 5px;
      }

      .lesson-flashcard:focus-visible {
        outline: 3px solid #a9824c;
        outline-offset: 5px;
      }

      .lesson-flashcard-inner {
        position: relative;
        width: 100%;
        min-height: 250px;
        transform-style: preserve-3d;
        transition: transform .55s ease;
      }

      .lesson-flashcard.flipped .lesson-flashcard-inner {
        transform: rotateY(180deg);
      }

      .lesson-flashcard-face {
        position: absolute;
        inset: 0;
        min-height: 250px;
        display: grid;
        align-content: center;
        justify-items: center;
        gap: 14px;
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
        margin: 0;
      }

      .lesson-flashcard-back h3 {
        color: #fffdf8;
      }

      .lesson-flashcard-category {
        font-size: .76rem;
        letter-spacing: .12em;
        text-transform: uppercase;
        font-weight: 700;
        color: #806b58;
      }

      .lesson-flashcard-back .lesson-flashcard-category {
        color: #e7d5c5;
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
        "This lesson's study content could not be loaded. Return to the Curriculum, reopen the lesson, and refresh the page if the study set remains unavailable."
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
    card.setAttribute("aria-pressed", "false");

    const inner = createElement("div", "lesson-flashcard-inner");
    const front = createElement("div", "lesson-flashcard-face lesson-flashcard-front");
    const back = createElement("div", "lesson-flashcard-face lesson-flashcard-back");

    const frontCategory = createElement("span", "lesson-flashcard-category");
    const backCategory = createElement("span", "lesson-flashcard-category");
    const frontHeading = createElement("h3");
    const backHeading = createElement("h3");

    front.append(frontCategory, frontHeading);
    back.append(backCategory, backHeading);
    inner.append(front, back);
    card.appendChild(inner);

    const hint = createElement(
      "p",
      "lesson-flashcard-hint",
      "Select the card to reveal the answer."
    );
    hint.setAttribute("role", "status");
    hint.setAttribute("aria-live", "polite");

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

      frontCategory.textContent = current.category;
      backCategory.textContent = current.category;
      frontHeading.textContent = current.front;
      backHeading.textContent = current.back;

      counter.textContent = `Card ${currentIndex + 1} of ${cards.length}`;

      card.classList.toggle("flipped", flipped);
      card.setAttribute("aria-pressed", String(flipped));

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
      "Build active recall through lesson-specific questions covering core concepts, theories, researchers, and applications."
    );

    studyPanel.append(
      heading,
      description,
      createFlashcardInterface(lessonId)
    );

    workspace.dataset.lessonId = lessonId;
    workspace.dataset.lessonFlashcardsReady = "true";

    console.info(
      `Flashcards connected to lesson: ${lessonId} (${getCards(lessonId).length} cards)`
    );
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

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
})();
