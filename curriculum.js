
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Curriculum Module
 * Version: 1.0.0
 *
 * Features:
 * - Searchable course catalogue
 * - Academic-level filtering
 * - Structured modules and lessons
 * - Learning objectives
 * - Persistent lesson completion
 * - Automatic course progress calculations
 */

(() => {
  const STORAGE_KEY = "pnra_curriculum_v1";

  const courses = [
    {
      id: "foundations-psychology",
      title: "Foundations of Psychology",
      department: "Psychology",
      level: "Foundational",
      credits: "Core course",
      description: "Explore the history, philosophical foundations, major schools of thought, and scientific development of modern psychology.",
      status: "Available",
      modules: [
        {
          id: "history",
          title: "Module 1: History and Philosophy of Psychology",
          description: "Understand how psychology developed into an empirical scientific discipline.",
          objectives: [
            "Explain the distinction between philosophical inquiry and empirical psychology.",
            "Describe the influence of early physiological research.",
            "Compare major historical schools of psychological thought."
          ],
          lessons: [
            {
              id: "origins",
              title: "The Origins of Psychological Inquiry",
              description: "Examine early philosophical questions about the mind, behavior, knowledge, and human nature.",
              objectives: [
                "Identify major philosophical questions that shaped psychology.",
                "Explain why introspection alone cannot establish scientific conclusions."
              ],
              vocabulary: ["Empiricism", "Rationalism", "Introspection", "Epistemology"]
            },
            {
              id: "physiology",
              title: "The Development of Experimental Psychology",
              description: "Study the influence of physiology, psychophysics, and laboratory experimentation.",
              objectives: [
                "Explain how physiological research influenced psychology.",
                "Describe the importance of controlled observation and measurement."
              ],
              vocabulary: ["Psychophysics", "Reaction time", "Experimental method", "Measurement"]
            },
            {
              id: "scientific-method",
              title: "Psychology as a Scientific Discipline",
              description: "Examine operational definitions, hypotheses, variables, and falsifiability.",
              objectives: [
                "Distinguish a hypothesis from a theory.",
                "Identify independent and dependent variables.",
                "Explain falsifiability and operational definitions."
              ],
              vocabulary: ["Hypothesis", "Theory", "Operational definition", "Falsifiability"]
            }
          ]
        },
        {
          id: "schools",
          title: "Module 2: Major Schools of Psychological Thought",
          description: "Compare the historical frameworks that shaped contemporary psychology.",
          objectives: [
            "Compare structuralism and functionalism.",
            "Explain the central assumptions of behaviorism.",
            "Describe the contributions of Gestalt, psychoanalytic, and humanistic approaches."
          ],
          lessons: [
            {
              id: "structuralism-functionalism",
              title: "Structuralism and Functionalism",
              description: "Explore early attempts to understand the structure and function of conscious experience.",
              objectives: [
                "Define structuralism and functionalism.",
                "Compare their central research questions."
              ],
              vocabulary: ["Structuralism", "Functionalism", "Consciousness", "Adaptation"]
            },
            {
              id: "behaviorism",
              title: "Behaviorism and Learning",
              description: "Study observable behavior, conditioning, reinforcement, and environmental influence.",
              objectives: [
                "Explain classical and operant conditioning at an introductory level.",
                "Describe the behaviorist emphasis on observable behavior."
              ],
              vocabulary: ["Behaviorism", "Conditioning", "Reinforcement", "Stimulus"]
            },
            {
              id: "gestalt-psychoanalytic-humanistic",
              title: "Gestalt, Psychoanalytic, and Humanistic Psychology",
              description: "Examine three influential perspectives and their different assumptions about human experience.",
              objectives: [
                "Describe the Gestalt principle that organized wholes matter.",
                "Summarize the historical influence of psychoanalytic theory.",
                "Identify central themes of humanistic psychology."
              ],
              vocabulary: ["Gestalt", "Unconscious", "Humanism", "Self-actualization"]
            },
            {
              id: "cognitive-revolution",
              title: "The Cognitive Revolution",
              description: "Understand the shift toward studying internal mental processes using scientific methods.",
              objectives: [
                "Explain why cognitive psychology emerged.",
                "Describe how information-processing models influenced the field."
              ],
              vocabulary: ["Cognitive revolution", "Information processing", "Mental representation"]
            }
          ]
        },
        {
          id: "modern-psychology",
          title: "Module 3: Modern Scientific Psychology",
          description: "Connect historical perspectives to current psychological research.",
          objectives: [
            "Identify major contemporary perspectives.",
            "Explain why psychological questions often require multiple levels of analysis.",
            "Evaluate the importance of replication and research ethics."
          ],
          lessons: [
            {
              id: "modern-perspectives",
              title: "Contemporary Perspectives",
              description: "Explore biological, cognitive, behavioral, developmental, social, and cultural perspectives.",
              objectives: [
                "Distinguish major contemporary perspectives.",
                "Apply multiple perspectives to one psychological question."
              ],
              vocabulary: ["Biopsychosocial", "Cognitive", "Developmental", "Sociocultural"]
            },
            {
              id: "levels-analysis",
              title: "Levels of Analysis",
              description: "Investigate how biological, psychological, and social explanations can complement one another.",
              objectives: [
                "Differentiate biological, psychological, and social levels of analysis.",
                "Explain why complex behavior rarely has one simple explanation."
              ],
              vocabulary: ["Reductionism", "Emergence", "Multilevel analysis"]
            },
            {
              id: "ethics-replication",
              title: "Research Ethics and Replication",
              description: "Learn why ethical oversight, transparent methods, and reproducible findings matter.",
              objectives: [
                "Explain informed consent and confidentiality.",
                "Describe replication and reproducibility.",
                "Identify why research findings require critical evaluation."
              ],
              vocabulary: ["Informed consent", "Confidentiality", "Replication", "Reproducibility"]
            }
          ]
        }
      ]
    },
    {
      id: "biological-psychology",
      title: "Biological Psychology",
      department: "Psychology",
      level: "Intermediate",
      credits: "Core course",
      description: "Study the relationships between nervous-system function, biological processes, cognition, emotion, and behavior.",
      status: "Catalogue entry",
      modules: []
    },
    {
      id: "cognitive-psychology",
      title: "Cognitive Psychology",
      department: "Psychology",
      level: "Intermediate",
      credits: "Core course",
      description: "Explore attention, perception, memory, language, reasoning, decision-making, and consciousness.",
      status: "Catalogue entry",
      modules: []
    },
    {
      id: "developmental-psychology",
      title: "Developmental Psychology",
      department: "Psychology",
      level: "Intermediate",
      credits: "Core course",
      description: "Examine psychological development across the lifespan, including cognitive, emotional, and social change.",
      status: "Catalogue entry",
      modules: []
    },
    {
      id: "neuroscience-foundations",
      title: "Foundations of Neuroscience",
      department: "Neuroscience",
      level: "Foundational",
      credits: "Core course",
      description: "Study neurons, glial cells, neural signaling, nervous-system organization, and foundational neurobiology.",
      status: "Catalogue entry",
      modules: []
    },
    {
      id: "research-methods",
      title: "Research Methods and Scientific Reasoning",
      department: "Research",
      level: "Foundational",
      credits: "Core course",
      description: "Develop skills in research design, measurement, sampling, ethics, evidence evaluation, and scientific reasoning.",
      status: "Catalogue entry",
      modules: []
    }
  ];

  const state = {
    selectedCourse: "foundations-psychology",
    search: "",
    level: "All levels",
    completedLessons: new Set()
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.completedLessons)) {
        state.completedLessons = new Set(saved.completedLessons);
      }
    } catch (error) {
      console.warn("Curriculum progress could not be loaded.", error);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completedLessons: [...state.completedLessons],
        updatedAt: new Date().toISOString()
      }));
    } catch (error) {
      console.error("Curriculum progress could not be saved.", error);
    }
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function getCourseProgress(course) {
    const lessons = course.modules.flatMap(module => module.lessons);
    const completed = lessons.filter(lesson =>
      state.completedLessons.has(lesson.id)
    ).length;

    return {
      total: lessons.length,
      completed,
      percent: lessons.length
        ? Math.round((completed / lessons.length) * 100)
        : 0
    };
  }

  function getAllLessons() {
    return courses.flatMap(course =>
      course.modules.flatMap(module => module.lessons)
    );
  }

  function addStyles() {
    if (document.getElementById("curriculum-module-styles")) return;

    const style = document.createElement("style");
    style.id = "curriculum-module-styles";
    style.textContent = `
      .curriculum-app { color: var(--text-primary, #29231f); }
      .curriculum-heading { margin-bottom: 24px; }
      .curriculum-heading h2 { color: #4e0000; font-family: "Book Antiqua", Georgia, serif; }
      .curriculum-toolbar { display: grid; grid-template-columns: 1fr 220px; gap: 12px; margin: 22px 0; }
      .curriculum-toolbar input, .curriculum-toolbar select {
        width: 100%; padding: 12px; border: 1px solid #ded3c5; border-radius: 8px;
        background: #fffdf8; color: #29231f; font: inherit;
      }
      .curriculum-summary, .curriculum-course-card, .curriculum-detail-card {
        background: #fffdf8; border: 1px solid #ded3c5; border-radius: 12px;
        padding: 20px; box-shadow: 0 3px 12px rgba(55,35,25,.05);
      }
      .curriculum-summary { margin-bottom: 20px; }
      .curriculum-summary-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
      .curriculum-stat strong { display: block; color: #4e0000; font-size: 1.5rem; }
      .curriculum-course-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(240px,1fr)); gap: 16px; }
      .curriculum-course-card { display: flex; flex-direction: column; gap: 10px; }
      .curriculum-course-card h3, .curriculum-detail-card h3 { color: #4e0000; font-family: "Book Antiqua", Georgia, serif; margin: 0; }
      .curriculum-course-card p { line-height: 1.55; }
      .curriculum-meta { color: #766c63; font-size: .88rem; }
      .curriculum-progress-track { height: 9px; background: #eee6d9; border-radius: 20px; overflow: hidden; margin: 8px 0; }
      .curriculum-progress-fill { height: 100%; background: #4e0000; transition: width .2s ease; }
      .curriculum-button { border: 0; border-radius: 7px; background: #4e0000; color: white; padding: 10px 14px; cursor: pointer; font: inherit; }
      .curriculum-button:hover { background: #6a1717; }
      .curriculum-back { margin-bottom: 18px; }
      .curriculum-module { margin: 16px 0; border: 1px solid #ded3c5; border-radius: 10px; background: #fffdf8; overflow: hidden; }
      .curriculum-module summary { padding: 16px; cursor: pointer; color: #4e0000; font-weight: 700; }
      .curriculum-module-content { padding: 0 18px 18px; }
      .curriculum-objectives { background: #f5f0e6; border-radius: 8px; padding: 14px 18px; }
      .curriculum-lesson { display: grid; grid-template-columns: 24px 1fr; gap: 10px; padding: 14px 0; border-bottom: 1px solid #eee6d9; }
      .curriculum-lesson:last-child { border-bottom: 0; }
      .curriculum-lesson input { width: 17px; height: 17px; accent-color: #4e0000; margin-top: 4px; }
      .curriculum-lesson label { cursor: pointer; }
      .curriculum-lesson-title { font-weight: 700; }
      .curriculum-lesson-description { color: #766c63; margin: 5px 0; line-height: 1.5; }
      .curriculum-tags { color: #766c63; font-size: .85rem; }
      .curriculum-empty { padding: 24px; background: #fffdf8; border: 1px dashed #ded3c5; border-radius: 10px; }
      @media(max-width:650px) {
        .curriculum-toolbar, .curriculum-summary-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  function renderCatalogue(container) {
    const filtered = courses.filter(course => {
      const matchesSearch = [
        course.title, course.department, course.description
      ].join(" ").toLowerCase().includes(state.search.toLowerCase());

      const matchesLevel =
        state.level === "All levels" || course.level === state.level;

      return matchesSearch && matchesLevel;
    });

    const totalLessons = getAllLessons().length;
    const completed = state.completedLessons.size;

    container.innerHTML = `
      <div class="curriculum-app">
        <div class="curriculum-heading">
          <h2>Curriculum Department</h2>
          <p>Explore a structured academic programme across psychology, neuroscience, and scientific research.</p>
        </div>

        <div class="curriculum-summary">
          <h3>Curriculum Overview</h3>
          <div class="curriculum-summary-grid">
            <div class="curriculum-stat"><strong>${courses.length}</strong><span>Course entries</span></div>
            <div class="curriculum-stat"><strong>${totalLessons}</strong><span>Available lessons</span></div>
            <div class="curriculum-stat"><strong>${completed}</strong><span>Lessons completed</span></div>
          </div>
        </div>

        <div class="curriculum-toolbar">
          <input id="curriculum-search" type="search" placeholder="Search courses or subjects..." value="${escapeHTML(state.search)}" aria-label="Search courses">
          <select id="curriculum-level" aria-label="Filter by academic level">
            ${["All levels","Foundational","Intermediate","Advanced","Research-level"].map(level =>
              `<option value="${level}" ${state.level === level ? "selected" : ""}>${level}</option>`
            ).join("")}
          </select>
        </div>

        <h3>Course Catalogue</h3>
        <div class="curriculum-course-grid">
          ${filtered.length ? filtered.map(course => {
            const progress = getCourseProgress(course);
            return `
              <article class="curriculum-course-card">
                <div class="curriculum-meta">${escapeHTML(course.department)} · ${escapeHTML(course.level)}</div>
                <h3>${escapeHTML(course.title)}</h3>
                <p>${escapeHTML(course.description)}</p>
                <div class="curriculum-meta">${course.modules.length ? `${progress.completed} of ${progress.total} lessons completed` : "Detailed lessons are scheduled for a future build step."}</div>
                <div class="curriculum-progress-track"><div class="curriculum-progress-fill" style="width:${progress.percent}%"></div></div>
                <div class="curriculum-meta">${progress.percent}% course progress</div>
                <button class="curriculum-button" data-open-course="${course.id}">${course.modules.length ? "Open course" : "View course entry"}</button>
              </article>
            `;
          }).join("") : `<div class="curriculum-empty">No courses match that search. Try another term or academic level.</div>`}
        </div>
      </div>
    `;

    container.querySelector("#curriculum-search").addEventListener("input", event => {
      state.search = event.target.value;
      renderCatalogue(container);
      const search = container.querySelector("#curriculum-search");
      search.focus();
      search.setSelectionRange(search.value.length, search.value.length);
    });

    container.querySelector("#curriculum-level").addEventListener("change", event => {
      state.level = event.target.value;
      renderCatalogue(container);
    });

    container.querySelectorAll("[data-open-course]").forEach(button => {
      button.addEventListener("click", () => {
        state.selectedCourse = button.dataset.openCourse;
        renderCourse(container);
      });
    });
  }

  function renderCourse(container) {
    const course = courses.find(item => item.id === state.selectedCourse);
    if (!course) return renderCatalogue(container);

    if (!course.modules.length) {
      container.innerHTML = `
        <div class="curriculum-app">
          <button class="curriculum-button curriculum-back" id="curriculum-back">← Course catalogue</button>
          <div class="curriculum-detail-card">
            <div class="curriculum-meta">${escapeHTML(course.department)} · ${escapeHTML(course.level)}</div>
            <h2>${escapeHTML(course.title)}</h2>
            <p>${escapeHTML(course.description)}</p>
            <p><strong>Course development status:</strong> Catalogue entry</p>
            <p>This course is part of the planned academy curriculum. Its detailed modules, lessons, resources, and assessments will be added in subsequent development steps.</p>
          </div>
        </div>
      `;
      container.querySelector("#curriculum-back").addEventListener("click", () => renderCatalogue(container));
      return;
    }

    const progress = getCourseProgress(course);

    container.innerHTML = `
      <div class="curriculum-app">
        <button class="curriculum-button curriculum-back" id="curriculum-back">← Course catalogue</button>
        <div class="curriculum-detail-card">
          <div class="curriculum-meta">${escapeHTML(course.department)} · ${escapeHTML(course.level)}</div>
          <h2>${escapeHTML(course.title)}</h2>
          <p>${escapeHTML(course.description)}</p>
          <h3>Course Progress</h3>
          <div class="curriculum-progress-track"><div class="curriculum-progress-fill" style="width:${progress.percent}%"></div></div>
          <p id="curriculum-course-progress">${progress.completed} of ${progress.total} lessons completed · ${progress.percent}%</p>
        </div>

        ${course.modules.map(module => `
          <details class="curriculum-module" open>
            <summary>${escapeHTML(module.title)}</summary>
            <div class="curriculum-module-content">
              <p>${escapeHTML(module.description)}</p>
              <div class="curriculum-objectives">
                <strong>Module learning objectives</strong>
                <ul>${module.objectives.map(objective => `<li>${escapeHTML(objective)}</li>`).join("")}</ul>
              </div>
              <h4>Lessons</h4>
              ${module.lessons.map(lesson => `
                <div class="curriculum-lesson">
                  <input type="checkbox" id="lesson-${lesson.id}" data-lesson-id="${lesson.id}" ${state.completedLessons.has(lesson.id) ? "checked" : ""}>
                  <label for="lesson-${lesson.id}">
                    <span class="curriculum-lesson-title">${escapeHTML(lesson.title)}</span>
                    <p class="curriculum-lesson-description">${escapeHTML(lesson.description)}</p>
                    <span class="curriculum-meta">Learning objectives</span>
                    <ul>${lesson.objectives.map(objective => `<li>${escapeHTML(objective)}</li>`).join("")}</ul>
                    <span class="curriculum-tags">Vocabulary: ${lesson.vocabulary.map(escapeHTML).join(" · ")}</span>
                  </label>
                </div>
              `).join("")}
            </div>
          </details>
        `).join("")}
      </div>
    `;

    container.querySelector("#curriculum-back").addEventListener("click", () => renderCatalogue(container));

    container.querySelectorAll("[data-lesson-id]").forEach(checkbox => {
      checkbox.addEventListener("change", event => {
        const lessonId = event.target.dataset.lessonId;

        if (event.target.checked) state.completedLessons.add(lessonId);
        else state.completedLessons.delete(lessonId);

        saveProgress();
        renderCourse(container);
      });
    });
  }

  function initialize() {
    const container = document.getElementById("curriculum");
    if (!container) {
      console.warn("Curriculum section not found. Module was not initialized.");
      return;
    }

    loadProgress();
    addStyles();
    renderCatalogue(container);

    console.info("Curriculum module initialized successfully.");
  }

  window.CurriculumModule = {
    initialize,
    getCourses: () => courses,
    getCompletedLessons: () => [...state.completedLessons],
    getProgress: () => ({
      completedLessons: state.completedLessons.size,
      totalLessons: getAllLessons().length
    })
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
