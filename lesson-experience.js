
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Lesson Experience Module
 * Version: 1.0.0
 *
 * Features:
 * - Structured lesson navigation
 * - Dedicated Learn, Watch, Study, Practice, Apply, and Review areas
 * - Preserves existing curriculum content
 * - Reuses existing lesson knowledge checks
 * - Reuses existing vocabulary and lesson notes
 * - Responsive lesson interface
 * - Designed for future video, flashcard, and assessment integrations
 */

(() => {
  const MODULE_ID = "pnra-lesson-experience";

  const tabs = [
    { id: "learn", label: "Learn" },
    { id: "watch", label: "Watch" },
    { id: "study", label: "Study" },
    { id: "practice", label: "Practice" },
    { id: "apply", label: "Apply" },
    { id: "review", label: "Review" }
  ];

  function addStyles() {
    if (document.getElementById(`${MODULE_ID}-styles`)) return;

    const style = document.createElement("style");
    style.id = `${MODULE_ID}-styles`;

    style.textContent = `
      .lesson-experience {
        margin-top: 20px;
      }

      .lesson-tab-navigation {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 10px;
        margin-bottom: 18px;
        background: #eee6d9;
        border: 1px solid #ded3c5;
        border-radius: 10px;
      }

      .lesson-tab-button {
        padding: 11px 17px;
        border: 1px solid transparent;
        border-radius: 7px;
        background: transparent;
        color: #594b41;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
        transition: background .2s ease, color .2s ease;
      }

      .lesson-tab-button:hover {
        background: #fffdf8;
      }

      .lesson-tab-button.active {
        background: #4e0000;
        color: #fffdf8;
        border-color: #4e0000;
      }

      .lesson-tab-panel {
        display: none;
        min-width: 0;
      }

      .lesson-tab-panel.active {
        display: grid;
        gap: 16px;
      }

      .lesson-tab-panel > .lesson-panel {
        margin: 0;
      }

      .lesson-feature-introduction {
        padding: 20px;
        background: #f5f0e6;
        border: 1px solid #ded3c5;
        border-radius: 10px;
      }

      .lesson-feature-introduction h3 {
        margin-top: 0;
        color: #4e0000;
        font-family: "Book Antiqua", Georgia, serif;
      }

      .lesson-feature-introduction p {
        line-height: 1.7;
      }

      .lesson-feature-status {
        display: inline-block;
        margin-top: 8px;
        padding: 5px 9px;
        border-radius: 5px;
        background: #eee6d9;
        color: #594b41;
        font-size: .82rem;
      }

      .lesson-feature-list {
        display: grid;
        gap: 12px;
      }

      .lesson-feature-item {
        padding: 15px;
        background: #fffdf8;
        border: 1px solid #ded3c5;
        border-radius: 8px;
      }

      .lesson-feature-item h4 {
        margin-top: 0;
        color: #4e0000;
      }

      .lesson-feature-item p {
        line-height: 1.6;
      }

      .lesson-tab-panel .lesson-notes {
        display: block;
      }

      @media (max-width: 600px) {
        .lesson-tab-navigation {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }

        .lesson-tab-button {
          padding: 10px 6px;
          font-size: .88rem;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
  }

  function createWatchPanel() {
    const panel = createElement("section", "lesson-panel");

    const heading = createElement("h3", "", "Curated video lessons");
    const description = createElement(
      "p",
      "",
      "This area will contain selected educational videos from universities, research institutions, and established academic educators."
    );

    const list = createElement("div", "lesson-feature-list");

    const item = createElement("article", "lesson-feature-item");
    item.appendChild(createElement("h4", "", "Video learning library"));

    item.appendChild(createElement(
      "p",
      "",
      "Video resources will be selected for their academic relevance, educational quality, and connection to the lesson objectives."
    ));

    item.appendChild(createElement(
      "span",
      "lesson-feature-status",
      "Video integration planned"
    ));

    const checkpoint = createElement("article", "lesson-feature-item");
    checkpoint.appendChild(createElement("h4", "", "Interactive video checkpoints"));

    checkpoint.appendChild(createElement(
      "p",
      "",
      "Future video lessons will include questions throughout the viewing experience. Students will be able to respond to checkpoints, receive feedback, and track their progress."
    ));

    checkpoint.appendChild(createElement(
      "span",
      "lesson-feature-status",
      "Interactive checkpoints planned"
    ));

    list.append(item, checkpoint);
    panel.append(heading, description, list);

    return panel;
  }

  function createStudyPanel(vocabularyPanel) {
    if (vocabularyPanel) return vocabularyPanel;

    const panel = createElement("section", "lesson-panel");
    panel.appendChild(createElement("h3", "", "Lesson vocabulary"));

    panel.appendChild(createElement(
      "p",
      "",
      "Lesson-specific vocabulary and connected flashcard activities will appear here."
    ));

    return panel;
  }

  function createTabPanel(id) {
    const panel = createElement("div", "lesson-tab-panel");
    panel.dataset.lessonTabPanel = id;
    panel.id = `lesson-tab-${id}`;
    panel.setAttribute("role", "tabpanel");
    return panel;
  }

  function activateTab(workspace, tabId) {
    workspace.querySelectorAll(".lesson-tab-button").forEach(button => {
      const active = button.dataset.lessonTab === tabId;

      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });

    workspace.querySelectorAll(".lesson-tab-panel").forEach(panel => {
      const active = panel.dataset.lessonTabPanel === tabId;

      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
  }

  function organizeLesson(workspace) {
    if (workspace.dataset.lessonExperienceReady === "true") return;

    const main = workspace.querySelector(".lesson-main");
    const sidebar = workspace.querySelector(".lesson-sidebar");

    if (!main || !sidebar) return;

    const existingPanels = [...main.querySelectorAll(":scope > .lesson-panel")];

    if (existingPanels.length < 5) return;

    const introduction = existingPanels.find(panel =>
      panel.querySelector("h3")?.textContent.trim() === "Lesson introduction"
    );

    const instructional = existingPanels.find(panel =>
      panel.querySelector("h3")?.textContent.trim() === "Instructional content"
    );

    const example = existingPanels.find(panel =>
      panel.querySelector("h3")?.textContent.trim() === "Applied example"
    );

    const takeaways = existingPanels.find(panel =>
      panel.querySelector("h3")?.textContent.trim() === "Key takeaways"
    );

    const quiz = existingPanels.find(panel =>
      panel.querySelector("h3")?.textContent.trim() === "Knowledge check"
    );

    const objectives = sidebar.querySelector(".lesson-panel:not(.lesson-notes):has(h3)");
    const vocabulary = [...sidebar.querySelectorAll(".lesson-panel")].find(panel =>
      panel.querySelector("h3")?.textContent.trim() === "Key vocabulary"
    );

    const notes = sidebar.querySelector(".lesson-notes");

    if (!introduction || !instructional || !example || !takeaways || !quiz) {
      return;
    }

    const experience = createElement("div", "lesson-experience");
    const navigation = createElement("nav", "lesson-tab-navigation");

    navigation.setAttribute("aria-label", "Lesson sections");
    navigation.setAttribute("role", "tablist");

    const panels = {};

    tabs.forEach(tab => {
      const button = createElement(
        "button",
        "lesson-tab-button",
        tab.label
      );

      button.type = "button";
      button.dataset.lessonTab = tab.id;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", `lesson-tab-${tab.id}`);
      button.setAttribute("aria-selected", "false");

      button.addEventListener("click", () => {
        activateTab(workspace, tab.id);
      });

      button.addEventListener("keydown", event => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
          return;
        }

        event.preventDefault();

        const currentIndex = tabs.findIndex(item => item.id === tab.id);
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
        const nextTab = tabs[nextIndex];

        activateTab(workspace, nextTab.id);

        navigation.querySelector(
          `[data-lesson-tab="${nextTab.id}"]`
        )?.focus();
      });

      navigation.appendChild(button);
      panels[tab.id] = createTabPanel(tab.id);
    });

    panels.learn.append(introduction, instructional);

    panels.watch.appendChild(createWatchPanel());

    panels.study.appendChild(createStudyPanel(vocabulary));

    panels.practice.appendChild(quiz);

    panels.apply.appendChild(example);

    panels.review.appendChild(takeaways);

    if (objectives) panels.review.appendChild(objectives);
    if (notes) panels.review.appendChild(notes);

    const panelContainer = createElement("div", "lesson-tab-panels");

    tabs.forEach(tab => {
      panelContainer.appendChild(panels[tab.id]);
    });

    experience.append(navigation, panelContainer);

    main.replaceChildren(experience);

    workspace.dataset.lessonExperienceReady = "true";

    activateTab(workspace, "learn");
  }

  function scan() {
    addStyles();

    document.querySelectorAll(".lesson-workspace").forEach(workspace => {
      organizeLesson(workspace);
    });
  }

  function initialize() {
    addStyles();
    scan();

    const curriculum = document.getElementById("curriculum");

    if (!curriculum) {
      console.warn("Lesson Experience: Curriculum section not found.");
      return;
    }

    const observer = new MutationObserver(() => {
      scan();
    });

    observer.observe(curriculum, {
      childList: true,
      subtree: true
    });

    console.info("Lesson Experience module initialized successfully.");
  }

  window.LessonExperience = {
    initialize,
    refresh: scan,
    getTabs: () => tabs.map(tab => ({ ...tab }))
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
