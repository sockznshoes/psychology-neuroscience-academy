
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Lesson Experience and Navigation Module
 * Version: 3.0.0
 *
 * Dynamically identifies lessons through CurriculumModule.
 * Provides six separate learning tabs for every curriculum lesson.
 */

(() => {
  const MODULE_ID = "pnra-lesson-experience";

  const legacyLessonIds = {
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

  const tabs = [
    { id: "learn", label: "Learn" },
    { id: "watch", label: "Watch" },
    { id: "study", label: "Study" },
    { id: "practice", label: "Practice" },
    { id: "apply", label: "Apply" },
    { id: "review", label: "Review" }
  ];

  function normalizeTitle(value) {
    return String(value || "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  /*
   * Read the authoritative curriculum rather than maintaining
   * a separate list of lesson titles.
   */
  function getCurriculumLessons() {
    const curriculum = window.CurriculumModule;

    if (!curriculum || typeof curriculum.getCourses !== "function") {
      return [];
    }

    const courses = curriculum.getCourses();
    const lessons = [];

    courses.forEach(course => {
      (course.modules || []).forEach(module => {
        (module.lessons || []).forEach(lesson => {
          lessons.push({
            ...lesson,
            courseId: course.id,
            courseTitle: course.title,
            moduleId: module.id,
            moduleTitle: module.title
          });
        });
      });
    });

    return lessons;
  }

  function findCurriculumLessonByTitle(title) {
    const normalized = normalizeTitle(title);

    if (!normalized) return null;

    return getCurriculumLessons().find(
      lesson => normalizeTitle(lesson.title) === normalized
    ) || null;
  }

  function findCurriculumLessonById(id) {
    if (!id) return null;

    return getCurriculumLessons().find(
      lesson => lesson.id === id
    ) || null;
  }

  function addStyles() {
    if (document.getElementById("lesson-experience-styles")) return;

    const style = document.createElement("style");
    style.id = "lesson-experience-styles";

    style.textContent = `
      .lesson-workspace .lesson-content-grid {
        display: block !important;
      }

      .lesson-workspace .lesson-main {
        display: block !important;
        min-width: 0;
      }

      .lesson-workspace .lesson-sidebar {
        display: none !important;
      }

      .lesson-tab-navigation {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 18px 0;
        padding: 10px;
        background: #f5f0e6;
        border: 1px solid #ded3c5;
        border-radius: 12px;
      }

      .lesson-tab-button {
        flex: 1 1 100px;
        min-width: 90px;
        padding: 12px 15px;
        border: 1px solid #ded3c5;
        border-radius: 8px;
        background: #fffdf8;
        color: #4e0000;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
        transition: background .2s ease, color .2s ease;
      }

      .lesson-tab-button:hover {
        background: #eee6d9;
      }

      .lesson-tab-button[aria-selected="true"] {
        background: #4e0000;
        border-color: #4e0000;
        color: #fffdf8;
      }

      .lesson-tab-panel {
        display: block;
        width: 100%;
        min-width: 0;
        animation: lessonTabFade .2s ease;
      }

      .lesson-tab-panel[hidden] {
        display: none !important;
      }

      .lesson-tab-panel > .lesson-panel {
        margin-bottom: 16px;
      }

      .lesson-tab-placeholder {
        padding: 24px;
        margin-bottom: 16px;
        border: 1px dashed #cdbda9;
        border-radius: 12px;
        background: #fffdf8;
      }

      .lesson-tab-placeholder h3 {
        margin-top: 0;
        color: #4e0000;
        font-family: "Book Antiqua", Georgia, serif;
      }

      .lesson-tab-placeholder p {
        line-height: 1.7;
      }


      .lesson-application-studio { display: grid; gap: 18px; }
      .lesson-application-intro, .lesson-application-objectives, .lesson-application-card, .lesson-application-rubric { padding: 20px; border: 1px solid #ded3c5; border-radius: 12px; background: #fffdf8; min-width: 0; }
      .lesson-application-intro h3, .lesson-application-objectives h4, .lesson-application-card h4, .lesson-application-rubric h4 { color: #4e0000; font-family: "Book Antiqua", Georgia, serif; }
      .lesson-application-intro p, .lesson-application-card p, .lesson-application-objectives li, .lesson-application-rubric p { line-height: 1.7; }
      .lesson-application-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 310px), 1fr)); gap: 16px; align-items: start; }
      .lesson-application-card { display: flex; flex-direction: column; gap: 12px; }
      .lesson-application-card-header { display: flex; align-items: center; gap: 12px; }
      .lesson-application-card-header h4 { margin: 0; }
      .lesson-application-number { display: inline-grid; place-items: center; flex: 0 0 38px; width: 38px; height: 38px; border-radius: 50%; background: #eee6d9; color: #4e0000; font-weight: 700; }
      .lesson-application-context { padding: 14px; border-radius: 9px; background: #f5f0e6; }
      .lesson-application-context p { margin-bottom: 10px; }
      .lesson-application-context p:last-child { margin-bottom: 0; }
      .lesson-application-deliverable { font-weight: 700; }
      .lesson-application-response-label { display: grid; gap: 8px; font-weight: 700; }
      .lesson-application-response { width: 100%; min-height: 170px; box-sizing: border-box; padding: 12px; border: 1px solid #cdbda9; border-radius: 8px; background: #fff; color: #29231d; font: inherit; line-height: 1.6; resize: vertical; }
      .lesson-application-save-status, .lesson-application-progress, .lesson-application-note { font-size: .92rem; color: #65594d; }
      .lesson-application-rubric-list { display: grid; gap: 10px; }
      .lesson-application-rubric-item { display: flex; align-items: flex-start; gap: 10px; line-height: 1.55; }
      .lesson-application-rubric-item input { margin-top: 4px; accent-color: #4e0000; }
      @media(max-width: 600px) { .lesson-application-intro, .lesson-application-objectives, .lesson-application-card, .lesson-application-rubric { padding: 15px; } }

      .lesson-tab-panel:focus {
        outline: none;
      }

      @keyframes lessonTabFade {
        from {
          opacity: 0;
          transform: translateY(4px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @media(max-width: 600px) {
        .lesson-tab-navigation {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .lesson-tab-button {
          width: 100%;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function makePlaceholder(title, description) {
    const section = document.createElement("section");
    section.className = "lesson-tab-placeholder";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    section.append(heading, paragraph);

    return section;
  }

  function getLessonId(workspace) {
    const existingId = workspace.dataset.lessonId;

    if (existingId) {
      return existingId;
    }

    const heading = workspace.querySelector(".lesson-header h2");
    const title = heading?.textContent.trim();

    if (!title) return "";

    const curriculumLesson = findCurriculumLessonByTitle(title);

    if (curriculumLesson) {
      return curriculumLesson.id;
    }

    // Backward compatibility with the original ten lessons.
    return legacyLessonIds[title] || "";
  }

  function createTabNavigation(main) {
    const navigation = document.createElement("div");

    navigation.className = "lesson-tab-navigation";
    navigation.setAttribute("role", "tablist");
    navigation.setAttribute("aria-label", "Lesson sections");

    const panels = {};

    tabs.forEach((tab, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "lesson-tab-button";
      button.id = `lesson-tab-${tab.id}`;
      button.textContent = tab.label;

      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", `lesson-panel-${tab.id}`);
      button.setAttribute(
        "aria-selected",
        index === 0 ? "true" : "false"
      );

      button.tabIndex = index === 0 ? 0 : -1;

      const panel = document.createElement("div");

      panel.className = "lesson-tab-panel";
      panel.id = `lesson-panel-${tab.id}`;
      panel.dataset.lessonTabPanel = tab.id;

      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", button.id);

      panel.tabIndex = 0;
      panel.hidden = index !== 0;

      button.addEventListener("click", () => {
        activateTab(navigation, panels, tab.id);
      });

      button.addEventListener("keydown", event => {
        const currentIndex = tabs.findIndex(
          item => item.id === tab.id
        );

        let nextIndex = currentIndex;

        if (event.key === "ArrowRight") {
          nextIndex = (currentIndex + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        } else {
          return;
        }

        event.preventDefault();

        const nextTab = tabs[nextIndex];

        navigation
          .querySelector(`#lesson-tab-${nextTab.id}`)
          .focus();

        activateTab(navigation, panels, nextTab.id);
      });

      navigation.appendChild(button);
      panels[tab.id] = panel;
    });

    main.parentNode.insertBefore(navigation, main);

    return { navigation, panels };
  }

  function activateTab(navigation, panels, activeId) {
    tabs.forEach(tab => {
      const button = navigation.querySelector(
        `#lesson-tab-${tab.id}`
      );

      const panel = panels[tab.id];
      const isActive = tab.id === activeId;

      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;

      panel.hidden = !isActive;
    });
  }

  function findPanel(main, headingText) {
    return [...main.children].find(panel =>
      panel.querySelector("h3")?.textContent.trim() === headingText
    );
  }

  function organizeLesson(workspace) {
    if (workspace.dataset.lessonExperienceReady === "true") {
      return;
    }

    const main = workspace.querySelector(".lesson-main");
    const sidebar = workspace.querySelector(".lesson-sidebar");

    if (!main || !sidebar) {
      console.warn(
        "Lesson experience could not find the expected lesson layout.",
        workspace
      );

      return;
    }

    const lessonId = getLessonId(workspace);

    const introduction = findPanel(main, "Lesson introduction");
    const instruction = findPanel(main, "Instructional content");
    const example = findPanel(main, "Applied example");
    const takeaways = findPanel(main, "Key takeaways");
    const knowledgeCheck = findPanel(main, "Knowledge check");

    const objectives = findPanel(
      sidebar,
      "Learning objectives"
    );

    const vocabulary = findPanel(
      sidebar,
      "Key vocabulary"
    );

    const notes = [...sidebar.children].find(panel =>
      panel.classList.contains("lesson-notes")
    );

    const { panels } = createTabNavigation(main);

    // LEARN
    if (introduction) panels.learn.appendChild(introduction);
    if (instruction) panels.learn.appendChild(instruction);

    // WATCH
    panels.watch.appendChild(
      makePlaceholder(
        "Video lessons",
        "Explore curated educational videos, university lectures, and interactive checkpoint activities connected to this lesson."
      )
    );

    // STUDY
    if (vocabulary) {
      panels.study.appendChild(vocabulary);
    } else {
      panels.study.appendChild(
        makePlaceholder(
          "Lesson vocabulary",
          "Lesson-specific vocabulary and study materials will appear here."
        )
      );
    }

    // PRACTICE
    if (knowledgeCheck) {
      panels.practice.appendChild(knowledgeCheck);
    }

    // APPLY
    if (example) {
      panels.apply.appendChild(example);
    }

    if (window.AcademyLessonApplications &&
        typeof window.AcademyLessonApplications.render === "function") {
      panels.apply.appendChild(window.AcademyLessonApplications.render(lessonId));
    } else {
      panels.apply.appendChild(makePlaceholder(
        "Applied learning activities unavailable",
        "The application activity module did not load. Refresh the page and try opening this lesson again."
      ));
    }

    // REVIEW
    if (objectives) panels.review.appendChild(objectives);
    if (takeaways) panels.review.appendChild(takeaways);
    if (notes) panels.review.appendChild(notes);

    // Move all six panels into the lesson workspace.
    tabs.forEach(tab => {
      main.appendChild(panels[tab.id]);
    });

    sidebar.remove();

    /*
     * Every lesson now exposes its actual curriculum ID.
     * Other modules can use this shared identity.
     */
    if (lessonId) {
      workspace.dataset.lessonId = lessonId;

      const curriculumLesson = findCurriculumLessonById(lessonId);

      if (curriculumLesson) {
        workspace.dataset.courseId = curriculumLesson.courseId;
        workspace.dataset.moduleId = curriculumLesson.moduleId;
      }
    }

    workspace.dataset.lessonExperienceReady = "true";

    console.info(
      `Lesson tabs initialized: ${lessonId || "unidentified lesson"}`,
      MODULE_ID
    );
  }

  function scanLessons(root = document) {
    if (root.matches?.(".lesson-workspace")) {
      organizeLesson(root);
    }

    root.querySelectorAll?.(".lesson-workspace").forEach(
      organizeLesson
    );
  }

  function initialize() {
    addStyles();
    scanLessons();

    const observer = new MutationObserver(records => {
      records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            scanLessons(node);
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    console.info("Lesson experience module initialized.");
  }

  window.AcademyLessonExperience = {
    initialize,
    refresh: scanLessons,
    getTabs: () => tabs.map(tab => ({ ...tab })),
    getLessonId,
    getCurriculumLessons
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
