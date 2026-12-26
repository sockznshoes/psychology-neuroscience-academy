
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Lesson Experience and Tab Navigation
 * Version: 2.0.0
 *
 * Features:
 * - Six separate lesson tabs
 * - Learn, Watch, Study, Practice, Apply, Review
 * - Preserves existing lesson content
 * - Integrates with lesson flashcards and quizzes
 * - Accessible tab navigation
 * - Supports dynamically loaded lessons
 */

(function () {
  const MODULE_ID = "pnra-lesson-experience";
  const READY_ATTRIBUTE = "lessonExperienceReady";

  const TAB_DEFINITIONS = [
    { id: "learn", label: "Learn", description: "Lesson instruction and teaching material." },
    { id: "watch", label: "Watch", description: "Educational videos and guided viewing." },
    { id: "study", label: "Study", description: "Vocabulary and lesson-specific flashcards." },
    { id: "practice", label: "Practice", description: "Knowledge checks and lesson quizzes." },
    { id: "apply", label: "Apply", description: "Applied examples, activities, and assignments." },
    { id: "review", label: "Review", description: "Learning objectives, takeaways, and notes." }
  ];

  const STYLE_ID = "pnra-lesson-experience-styles";

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      .lesson-experience {
        width: 100%;
        min-width: 0;
      }

      .lesson-tab-navigation {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        width: 100%;
        margin: 0 0 24px;
        padding: 8px;
        border: 1px solid rgba(78, 0, 0, 0.16);
        border-radius: 12px;
        background: rgba(78, 0, 0, 0.035);
      }

      .lesson-tab-button {
        flex: 1 1 100px;
        min-width: 0;
        padding: 12px 15px;
        border: 1px solid transparent;
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease,
                    border-color 0.2s ease;
      }

      .lesson-tab-button:hover {
        background: rgba(78, 0, 0, 0.08);
      }

      .lesson-tab-button[aria-selected="true"] {
        background: #4e0000;
        color: #fffaf0;
        border-color: #4e0000;
      }

      .lesson-tab-button:focus-visible {
        outline: 3px solid #b58b55;
        outline-offset: 3px;
      }

      .lesson-tab-panels {
        width: 100%;
        min-width: 0;
      }

      .lesson-tab-panel {
        width: 100%;
        min-width: 0;
        animation: lessonPanelAppear 0.18s ease;
      }

      .lesson-tab-panel[hidden] {
        display: none !important;
      }

      .lesson-tab-panel > .lesson-panel {
        margin-bottom: 20px;
      }

      .lesson-tab-description {
        margin: 0 0 20px;
        color: inherit;
        opacity: 0.72;
        font-size: 0.95rem;
        line-height: 1.6;
      }

      .lesson-tab-empty {
        padding: 24px;
        margin: 12px 0;
        border: 1px dashed rgba(78, 0, 0, 0.25);
        border-radius: 10px;
        background: rgba(78, 0, 0, 0.025);
      }

      .lesson-tab-empty h3 {
        margin-top: 0;
        color: #4e0000;
      }

      .lesson-tab-empty p {
        margin-bottom: 0;
        line-height: 1.65;
      }

      @keyframes lessonPanelAppear {
        from {
          opacity: 0;
          transform: translateY(4px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @media (max-width: 600px) {
        .lesson-tab-navigation {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .lesson-tab-button {
          width: 100%;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .lesson-tab-panel {
          animation: none;
        }

        .lesson-tab-button {
          transition: none;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function getHeading(panel) {
    const heading = panel.querySelector("h1, h2, h3, h4");
    return heading ? heading.textContent.trim().toLowerCase() : "";
  }

  function findPanel(panels, phrases) {
    return panels.find(function (panel) {
      const heading = getHeading(panel);
      return phrases.some(function (phrase) {
        return heading.includes(phrase);
      });
    });
  }

  function createPlaceholder(title, description) {
    const container = document.createElement("section");
    container.className = "lesson-tab-empty";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    container.append(heading, paragraph);
    return container;
  }

  function makeTabButton(tab, tabList, panelsContainer, panelMap) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lesson-tab-button";
    button.textContent = tab.label;
    button.id = "lesson-tab-" + tab.id;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "lesson-tab-panel-" + tab.id);
    button.setAttribute("aria-selected", "false");
    button.setAttribute("tabindex", "-1");

    button.addEventListener("click", function () {
      activateTab(tab.id, tabList, panelMap);
    });

    button.addEventListener("keydown", function (event) {
      const buttons = Array.from(
        tabList.querySelectorAll('[role="tab"]')
      );

      const currentIndex = buttons.indexOf(button);
      let nextIndex = currentIndex;

      if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % buttons.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = buttons.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      buttons[nextIndex].focus();
      buttons[nextIndex].click();
    });

    return button;
  }

  function activateTab(tabId, tabList, panelMap) {
    TAB_DEFINITIONS.forEach(function (tab) {
      const button = tabList.querySelector(
        '[data-lesson-tab="' + tab.id + '"]'
      );

      const panel = panelMap[tab.id];
      const isActive = tab.id === tabId;

      if (button) {
        button.setAttribute("aria-selected", String(isActive));
        button.setAttribute("tabindex", isActive ? "0" : "-1");
      }

      if (panel) {
        panel.hidden = !isActive;
      }
    });
  }

  function organizeLesson(workspace) {
    if (!workspace || workspace.dataset[READY_ATTRIBUTE] === "true") {
      return;
    }

    const main = workspace.querySelector(".lesson-main");

    if (!main) return;

    if (main.querySelector(".lesson-experience")) {
      workspace.dataset[READY_ATTRIBUTE] = "true";
      return;
    }

    const sidebar = workspace.querySelector(".lesson-sidebar");

    /*
     * Collect the original lesson panels before moving anything.
     * Existing content is moved, not deleted.
     */

    const panels = Array.from(
      workspace.querySelectorAll(".lesson-panel")
    );

    const introduction = findPanel(panels, [
      "lesson introduction",
      "introduction",
      "overview"
    ]);

    const instruction = findPanel(panels, [
      "instructional content",
      "lesson content",
      "teaching content",
      "lesson material"
    ]);

    const vocabulary = findPanel(panels, [
      "key vocabulary",
      "vocabulary"
    ]);

    const knowledgeCheck = findPanel(panels, [
      "knowledge check",
      "knowledge quiz",
      "quick check"
    ]);

    const appliedExample = findPanel(panels, [
      "applied example",
      "application",
      "real-world example",
      "case example"
    ]);

    const takeaways = findPanel(panels, [
      "key takeaways",
      "takeaways",
      "lesson summary",
      "summary"
    ]);

    const notes = workspace.querySelector(".lesson-notes");

    /*
     * Learning objectives may be in the sidebar rather than main.
     */

    let objectives = findPanel(panels, [
      "learning objectives",
      "lesson objectives",
      "objectives"
    ]);

    if (!objectives && sidebar) {
      objectives = findPanel(
        Array.from(sidebar.querySelectorAll(".lesson-panel")),
        ["learning objectives", "lesson objectives", "objectives"]
      );
    }

    const experience = document.createElement("div");
    experience.className = "lesson-experience";

    const tabList = document.createElement("div");
    tabList.className = "lesson-tab-navigation";
    tabList.setAttribute("role", "tablist");
    tabList.setAttribute("aria-label", "Lesson sections");

    const panelsContainer = document.createElement("div");
    panelsContainer.className = "lesson-tab-panels";

    const panelMap = {};

    TAB_DEFINITIONS.forEach(function (tab) {
      const panel = document.createElement("section");
      panel.className = "lesson-tab-panel";
      panel.id = "lesson-tab-panel-" + tab.id;
      panel.dataset.lessonTabPanel = tab.id;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", "lesson-tab-" + tab.id);
      panel.tabIndex = 0;
      panel.hidden = true;

      const description = document.createElement("p");
      description.className = "lesson-tab-description";
      description.textContent = tab.description;
      panel.appendChild(description);

      panelMap[tab.id] = panel;
      panelsContainer.appendChild(panel);
      tabList.appendChild(
        makeTabButton(tab, tabList, panelsContainer, panelMap)
      );
    });

    /*
     * LEARN
     * Original lesson introduction and instructional content.
     */

    if (introduction) {
      panelMap.learn.appendChild(introduction);
    }

    if (instruction && instruction !== introduction) {
      panelMap.learn.appendChild(instruction);
    }

    if (!panelMap.learn.children.length ||
        panelMap.learn.children.length === 1) {
      if (!introduction && !instruction) {
        panelMap.learn.appendChild(
          createPlaceholder(
            "Lesson content",
            "The instructional material for this lesson will appear here."
          )
        );
      }
    }

    /*
     * WATCH
     * Reserved for curated educational videos and checkpoints.
     */

    panelMap.watch.appendChild(
      createPlaceholder(
        "Video lessons",
        "This section is reserved for educational videos, guided viewing, and interactive checkpoint questions."
      )
    );

    /*
     * STUDY
     * Existing lesson vocabulary stays here.
     * The flashcard module can append its deck to this panel.
     */

    if (vocabulary) {
      panelMap.study.appendChild(vocabulary);
    } else {
      panelMap.study.appendChild(
        createPlaceholder(
          "Lesson vocabulary",
          "Vocabulary for this lesson will appear here alongside its lesson-specific flashcards."
        )
      );
    }

    /*
     * PRACTICE
     * Preserve the original knowledge check.
     * The quiz engine can append its assessment here.
     */

    if (knowledgeCheck) {
      panelMap.practice.appendChild(knowledgeCheck);
    }

    /*
     * APPLY
     * Preserve the existing applied example.
     */

    if (appliedExample) {
      panelMap.apply.appendChild(appliedExample);
    }

    panelMap.apply.appendChild(
      createPlaceholder(
        "Applied learning activities",
        "This section is reserved for assignments, practical activities, case applications, and research exercises."
      )
    );

    /*
     * REVIEW
     * Key takeaways, objectives, and notes.
     */

    if (takeaways) {
      panelMap.review.appendChild(takeaways);
    }

    if (objectives &&
        objectives !== takeaways &&
        objectives !== vocabulary) {
      panelMap.review.appendChild(objectives);
    }

    if (notes && !panelMap.review.contains(notes)) {
      panelMap.review.appendChild(notes);
    }

    if (!takeaways && !objectives && !notes) {
      panelMap.review.appendChild(
        createPlaceholder(
          "Lesson review",
          "Learning objectives, key takeaways, and lesson notes will be collected here."
        )
      );
    }

    /*
     * Add the navigation and panels to the existing lesson main area.
     * Any unclassified original panels are preserved in Review.
     */

    const assignedPanels = new Set([
      introduction,
      instruction,
      vocabulary,
      knowledgeCheck,
      appliedExample,
      takeaways,
      objectives
    ].filter(Boolean));

    if (notes) {
      assignedPanels.add(notes);
    }

    panels.forEach(function (panel) {
      if (!assignedPanels.has(panel) &&
          !experience.contains(panel)) {
        panelMap.review.appendChild(panel);
      }
    });

    experience.append(tabList, panelsContainer);

    main.replaceChildren(experience);

    activateTab("learn", tabList, panelMap);

    workspace.dataset[READY_ATTRIBUTE] = "true";
  }

  function scanForLessons() {
    document.querySelectorAll(".lesson-workspace").forEach(function (workspace) {
      organizeLesson(workspace);
    });
  }

  function initialize() {
    addStyles();
    scanForLessons();

    /*
     * Curriculum lessons may be created after page load.
     * Observe the curriculum area so each new lesson receives tabs.
     */

    const observer = new MutationObserver(function () {
      scanForLessons();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  window.AcademyLessonExperience = {
    refresh: scanForLessons,
    getTabs: function () {
      return TAB_DEFINITIONS.map(function (tab) {
        return {
          id: tab.id,
          label: tab.label
        };
      });
    }
  };
})();
