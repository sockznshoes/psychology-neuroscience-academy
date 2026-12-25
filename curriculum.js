
/* ============================================================
   PSYCHOLOGY & NEUROSCIENCE RESEARCH ACADEMY
   CURRICULUM MANAGEMENT SYSTEM
   Version: 1.0.0
   ============================================================ */

"use strict";

const CurriculumModule = (() => {

  const STORAGE_KEY = "pnra_curriculum_v1";

  const LEVELS = [
    "Foundational",
    "Intermediate",
    "Advanced",
    "Upper-Level",
    "Research"
  ];

  const SUBJECTS = [
    "Psychology",
    "Neuroscience",
    "Clinical & Developmental Psychology",
    "Forensic Psychology",
    "Research & Prevention Science"
  ];

  const COURSES = [

    {
      id: "psych-101",
      title: "Introduction to Psychological Science",
      subject: "Psychology",
      level: "Foundational",
      credits: 3,
      description: "Scientific foundations of behavior, cognition, emotion, and mental processes.",
      prerequisites: [],
      modules: [
        {
          id: "psych-101-m1",
          title: "Foundations of Psychology",
          objectives: [
            "Define psychology as a scientific discipline.",
            "Distinguish major psychological perspectives.",
            "Explain the relationship between theory and empirical evidence."
          ],
          lessons: [
            "What Is Psychology?",
            "History of Psychological Science",
            "Major Perspectives in Psychology",
            "Psychology as an Empirical Science"
          ]
        },
        {
          id: "psych-101-m2",
          title: "Research and Scientific Thinking",
          objectives: [
            "Differentiate hypotheses, theories, and operational definitions.",
            "Identify independent and dependent variables.",
            "Explain why correlation does not establish causation."
          ],
          lessons: [
            "The Scientific Method",
            "Hypotheses and Operational Definitions",
            "Variables and Measurement",
            "Correlation and Causation"
          ]
        },
        {
          id: "psych-101-m3",
          title: "Learning and Memory",
          objectives: [
            "Describe classical and operant conditioning.",
            "Explain major models of human memory.",
            "Distinguish encoding, storage, and retrieval."
          ],
          lessons: [
            "Classical Conditioning",
            "Operant Conditioning",
            "Observational Learning",
            "Memory Systems and Processes"
          ]
        },
        {
          id: "psych-101-m4",
          title: "Cognition and Emotion",
          objectives: [
            "Explain attention and perception.",
            "Describe basic cognitive processes.",
            "Compare major theories of emotion."
          ],
          lessons: [
            "Attention and Perception",
            "Thinking and Problem Solving",
            "Language and Cognition",
            "Theories of Emotion"
          ]
        }
      ]
    },

    {
      id: "neuro-101",
      title: "Foundations of Neuroscience",
      subject: "Neuroscience",
      level: "Foundational",
      credits: 3,
      description: "Introduction to the nervous system, neural communication, and brain organization.",
      prerequisites: [],
      modules: [
        {
          id: "neuro-101-m1",
          title: "Organization of the Nervous System",
          objectives: [
            "Distinguish the central and peripheral nervous systems.",
            "Describe major divisions of the brain.",
            "Explain the organization of the spinal cord."
          ],
          lessons: [
            "Introduction to Neuroscience",
            "Central Nervous System",
            "Peripheral Nervous System",
            "Spinal Cord Organization"
          ]
        },
        {
          id: "neuro-101-m2",
          title: "Neurons and Glial Cells",
          objectives: [
            "Identify the major structures of a neuron.",
            "Explain the functions of glial cells.",
            "Describe the role of myelin in neural communication."
          ],
          lessons: [
            "Neuron Anatomy",
            "Types of Neurons",
            "Astrocytes and Oligodendrocytes",
            "Myelination and Neural Support"
          ]
        },
        {
          id: "neuro-101-m3",
          title: "Neural Communication",
          objectives: [
            "Explain resting membrane potential.",
            "Describe the phases of an action potential.",
            "Explain chemical synaptic transmission."
          ],
          lessons: [
            "Membrane Potentials",
            "Action Potentials",
            "Synaptic Transmission",
            "Neurotransmitter Systems"
          ]
        },
        {
          id: "neuro-101-m4",
          title: "Brain Structure and Function",
          objectives: [
            "Identify the major cerebral lobes.",
            "Describe major subcortical structures.",
            "Explain functional specialization and neural networks."
          ],
          lessons: [
            "Frontal and Parietal Lobes",
            "Temporal and Occipital Lobes",
            "Limbic System",
            "Brain Networks and Integration"
          ]
        }
      ]
    },

    {
      id: "clinical-201",
      title: "Introduction to Clinical Psychology",
      subject: "Clinical & Developmental Psychology",
      level: "Intermediate",
      credits: 3,
      description: "Psychopathology, clinical assessment, psychological models, and evidence-based interventions.",
      prerequisites: ["psych-101"],
      modules: [
        {
          id: "clinical-201-m1",
          title: "Foundations of Clinical Psychology",
          objectives: [
            "Distinguish clinical psychology from related disciplines.",
            "Explain the biopsychosocial model.",
            "Describe the role of evidence-based practice."
          ],
          lessons: [
            "History of Clinical Psychology",
            "The Biopsychosocial Model",
            "Clinical Assessment",
            "Evidence-Based Practice"
          ]
        },
        {
          id: "clinical-201-m2",
          title: "Psychopathology and Classification",
          objectives: [
            "Explain the purpose and limitations of diagnostic classification.",
            "Distinguish symptoms, syndromes, and diagnoses.",
            "Discuss cultural considerations in assessment."
          ],
          lessons: [
            "Understanding Psychopathology",
            "Diagnostic Classification Systems",
            "Assessment and Differential Diagnosis",
            "Culture and Mental Health"
          ]
        },
        {
          id: "clinical-201-m3",
          title: "Developmental Psychopathology",
          objectives: [
            "Explain developmental risk and protective factors.",
            "Describe developmental pathways.",
            "Distinguish risk markers from causal mechanisms."
          ],
          lessons: [
            "Developmental Frameworks",
            "Risk and Protective Factors",
            "Developmental Pathways",
            "Resilience and Adaptation"
          ]
        }
      ]
    },

    {
      id: "forensic-201",
      title: "Foundations of Forensic Psychology",
      subject: "Forensic Psychology",
      level: "Intermediate",
      credits: 3,
      description: "Psychological science in legal contexts, assessment, memory, decision-making, and ethics.",
      prerequisites: ["psych-101"],
      modules: [
        {
          id: "forensic-201-m1",
          title: "Introduction to Forensic Psychology",
          objectives: [
            "Define forensic psychology.",
            "Identify major applications of psychology in legal systems.",
            "Explain professional and ethical responsibilities."
          ],
          lessons: [
            "What Is Forensic Psychology?",
            "Psychology and the Legal System",
            "Forensic Assessment",
            "Professional Ethics"
          ]
        },
        {
          id: "forensic-201-m2",
          title: "Eyewitness Memory and Cognition",
          objectives: [
            "Explain reconstructive memory.",
            "Describe factors affecting eyewitness reliability.",
            "Evaluate the limitations of confidence as an indicator of accuracy."
          ],
          lessons: [
            "How Memory Works",
            "Eyewitness Identification Research",
            "Memory Distortion and Suggestibility",
            "Evaluating Eyewitness Evidence"
          ]
        },
        {
          id: "forensic-201-m3",
          title: "Decision-Making and Legal Psychology",
          objectives: [
            "Describe cognitive biases.",
            "Explain psychological influences on legal decision-making.",
            "Evaluate the importance of empirical evidence."
          ],
          lessons: [
            "Cognitive Biases",
            "Judgment and Decision-Making",
            "Jury Psychology",
            "Evidence and Scientific Reasoning"
          ]
        }
      ]
    },

    {
      id: "research-301",
      title: "Research Methods and Prevention Science",
      subject: "Research & Prevention Science",
      level: "Advanced",
      credits: 4,
      description: "Research design, quantitative and qualitative methods, ethics, and prevention frameworks.",
      prerequisites: ["psych-101"],
      modules: [
        {
          id: "research-301-m1",
          title: "Research Design",
          objectives: [
            "Compare experimental and observational designs.",
            "Distinguish internal and external validity.",
            "Identify common sources of research bias."
          ],
          lessons: [
            "Experimental Research",
            "Observational Research",
            "Validity and Reliability",
            "Bias and Confounding Variables"
          ]
        },
        {
          id: "research-301-m2",
          title: "Research Ethics",
          objectives: [
            "Explain informed consent and voluntary participation.",
            "Describe confidentiality and data protection.",
            "Explain institutional research oversight."
          ],
          lessons: [
            "Ethical Principles",
            "Informed Consent",
            "Confidentiality and Privacy",
            "Research Oversight"
          ]
        },
        {
          id: "research-301-m3",
          title: "Prevention Science",
          objectives: [
            "Distinguish primary, secondary, and tertiary prevention.",
            "Identify evidence-based risk and protective factors.",
            "Explain the importance of evaluating prevention programs."
          ],
          lessons: [
            "Foundations of Prevention Science",
            "Risk and Protective Factors",
            "Prevention Program Design",
            "Program Evaluation"
          ]
        },
        {
          id: "research-301-m4",
          title: "Translating Research into Practice",
          objectives: [
            "Explain implementation science.",
            "Distinguish intervention efficacy from effectiveness.",
            "Describe the importance of long-term evaluation."
          ],
          lessons: [
            "Implementation Science",
            "Efficacy and Effectiveness",
            "Knowledge Translation",
            "Long-Term Program Evaluation"
          ]
        }
      ]
    },

    {
      id: "neuro-401",
      title: "Cognitive Neuroscience",
      subject: "Neuroscience",
      level: "Upper-Level",
      credits: 4,
      description: "Neural mechanisms of cognition, attention, memory, emotion, and executive function.",
      prerequisites: ["neuro-101", "psych-101"],
      modules: [
        {
          id: "neuro-401-m1",
          title: "Neural Systems of Cognition",
          objectives: [
            "Describe major cognitive networks.",
            "Explain distributed neural processing.",
            "Interpret basic cognitive neuroscience findings."
          ],
          lessons: [
            "Cognitive Neuroscience Foundations",
            "Functional Brain Networks",
            "Neural Representation",
            "Methods in Cognitive Neuroscience"
          ]
        },
        {
          id: "neuro-401-m2",
          title: "Memory and Learning Mechanisms",
          objectives: [
            "Explain neural plasticity.",
            "Describe hippocampal contributions to memory.",
            "Distinguish major forms of memory."
          ],
          lessons: [
            "Synaptic Plasticity",
            "Hippocampal Function",
            "Memory Consolidation",
            "Learning and Neural Adaptation"
          ]
        },
        {
          id: "neuro-401-m3",
          title: "Emotion and Executive Function",
          objectives: [
            "Describe neural systems involved in emotion.",
            "Explain executive control.",
            "Evaluate interactions between cognition and emotion."
          ],
          lessons: [
            "Neural Systems of Emotion",
            "Prefrontal Cortex",
            "Executive Function",
            "Emotion and Decision-Making"
          ]
        }
      ]
    },

    {
      id: "research-501",
      title: "Advanced Research Seminar",
      subject: "Research & Prevention Science",
      level: "Research",
      credits: 4,
      description: "Advanced scientific reasoning, literature synthesis, research proposals, and critical evaluation.",
      prerequisites: ["research-301", "neuro-401"],
      modules: [
        {
          id: "research-501-m1",
          title: "Advanced Literature Review",
          objectives: [
            "Develop a focused research question.",
            "Synthesize findings across multiple studies.",
            "Identify gaps and limitations in existing research."
          ],
          lessons: [
            "Research Question Development",
            "Systematic Literature Searching",
            "Evidence Synthesis",
            "Identifying Research Gaps"
          ]
        },
        {
          id: "research-501-m2",
          title: "Research Proposal Development",
          objectives: [
            "Develop a testable research hypothesis.",
            "Justify a suitable research methodology.",
            "Identify ethical and practical limitations."
          ],
          lessons: [
            "Proposal Structure",
            "Hypothesis Development",
            "Methodology Selection",
            "Limitations and Ethics"
          ]
        },
        {
          id: "research-501-m3",
          title: "Scientific Communication",
          objectives: [
            "Interpret research findings critically.",
            "Communicate evidence accurately.",
            "Develop a structured academic research presentation."
          ],
          lessons: [
            "Scientific Writing",
            "Interpreting Findings",
            "Academic Presentations",
            "Research Dissemination"
          ]
        }
      ]
    }

  ];

  let progress = {
    completedLessons: [],
    completedObjectives: [],
    completedCourses: []
  };

  let selectedLevel = "All";
  let selectedSubject = "All";
  let selectedCourse = null;

  const escapeHTML = value => {
    const node = document.createElement("span");
    node.textContent = String(value ?? "");
    return node.innerHTML;
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "null"
      );

      if (saved) {
        progress = {
          completedLessons: Array.isArray(saved.completedLessons)
            ? saved.completedLessons : [],
          completedObjectives: Array.isArray(saved.completedObjectives)
            ? saved.completedObjectives : [],
          completedCourses: Array.isArray(saved.completedCourses)
            ? saved.completedCourses : []
        };
      }
    } catch (error) {
      console.error("Curriculum progress loading failed:", error);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      return true;
    } catch (error) {
      console.error("Curriculum progress saving failed:", error);
      return false;
    }
  }

  function courseLessonCount(course) {
    return course.modules.reduce(
      (total, module) => total + module.lessons.length, 0
    );
  }

  function courseCompletedCount(course) {
    return course.modules.reduce(
      (total, module) =>
        total + module.lessons.filter(
          lesson => progress.completedLessons.includes(
            `${course.id}:${module.id}:${lesson}`
          )
        ).length,
      0
    );
  }

  function courseProgress(course) {
    const total = courseLessonCount(course);

    return total
      ? Math.round(courseCompletedCount(course) / total * 100)
      : 0;
  }

  function getCourses() {
    return COURSES.filter(course => {
      const levelMatches =
        selectedLevel === "All" || course.level === selectedLevel;

      const subjectMatches =
        selectedSubject === "All" || course.subject === selectedSubject;

      return levelMatches && subjectMatches;
    });
  }

  function recordDashboardCompletion(type) {
    if (typeof DashboardModule === "undefined") return;

    if (type === "lesson") {
      DashboardModule.recordLessonCompletion();
    } else if (type === "objective") {
      DashboardModule.recordObjectiveCompletion();
    } else if (type === "course") {
      DashboardModule.recordModuleCompletion();
    }
  }

  function markLesson(course, module, lesson) {
    const id = `${course.id}:${module.id}:${lesson}`;

    if (progress.completedLessons.includes(id)) return;

    progress.completedLessons.push(id);
    saveProgress();

    recordDashboardCompletion("lesson");
    render();
  }

  function markObjective(course, module, objective) {
    const id = `${course.id}:${module.id}:${objective}`;

    if (progress.completedObjectives.includes(id)) return;

    progress.completedObjectives.push(id);
    saveProgress();

    recordDashboardCompletion("objective");
    render();
  }

  function markCourseComplete(course) {
    if (progress.completedCourses.includes(course.id)) return;

    const allLessons = course.modules.every(module =>
      module.lessons.every(lesson =>
        progress.completedLessons.includes(
          `${course.id}:${module.id}:${lesson}`
        )
      )
    );

    const allObjectives = course.modules.every(module =>
      module.objectives.every(objective =>
        progress.completedObjectives.includes(
          `${course.id}:${module.id}:${objective}`
        )
      )
    );

    if (!allLessons || !allObjectives) {
      window.alert(
        "Complete every lesson and learning objective before completing this course."
      );
      return;
    }

    progress.completedCourses.push(course.id);
    saveProgress();

    recordDashboardCompletion("course");
    render();
  }

  function createElement(tag, className, content) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;

    return node;
  }

  function renderOverview(container) {
    const heading = createElement("div", "curriculum-heading");

    heading.append(
      createElement("p", "eyebrow", "ACADEMIC PROGRAM"),
      createElement("h2", "", "Your Academic Curriculum"),
      createElement(
        "p",
        "curriculum-description",
        "Explore structured courses spanning psychological science, neuroscience, clinical psychology, forensic psychology, research methodology, and prevention science."
      )
    );

    container.append(heading);

    const summary = createElement("div", "curriculum-summary");

    const completed = progress.completedCourses.length;
    const lessons = progress.completedLessons.length;
    const objectives = progress.completedObjectives.length;

    [
      ["AVAILABLE COURSES", COURSES.length],
      ["COMPLETED COURSES", completed],
      ["COMPLETED LESSONS", lessons],
      ["LEARNING OBJECTIVES", objectives]
    ].forEach(([label, value]) => {
      const card = createElement("article", "curriculum-summary-card");

      card.append(
        createElement("p", "eyebrow", label),
        createElement("strong", "", String(value))
      );

      summary.append(card);
    });

    container.append(summary);
  }

  function renderFilters(container) {
    const filters = createElement("div", "curriculum-filters");

    const levelLabel = createElement("label", "", "Academic level");
    const levelSelect = document.createElement("select");

    ["All", ...LEVELS].forEach(level => {
      const option = document.createElement("option");
      option.value = level;
      option.textContent = level === "All" ? "All levels" : level;
      option.selected = selectedLevel === level;
      levelSelect.append(option);
    });

    levelSelect.addEventListener("change", () => {
      selectedLevel = levelSelect.value;
      selectedCourse = null;
      render();
    });

    levelLabel.append(levelSelect);

    const subjectLabel = createElement("label", "", "Discipline");
    const subjectSelect = document.createElement("select");

    ["All", ...SUBJECTS].forEach(subject => {
      const option = document.createElement("option");
      option.value = subject;
      option.textContent = subject === "All" ? "All disciplines" : subject;
      option.selected = selectedSubject === subject;
      subjectSelect.append(option);
    });

    subjectSelect.addEventListener("change", () => {
      selectedSubject = subjectSelect.value;
      selectedCourse = null;
      render();
    });

    subjectLabel.append(subjectSelect);

    filters.append(levelLabel, subjectLabel);
    container.append(filters);
  }

  function renderCourseCards(container) {
    const grid = createElement("div", "curriculum-course-grid");

    getCourses().forEach(course => {
      const card = createElement("article", "curriculum-course-card");

      const percentage = courseProgress(course);

      card.append(
        createElement("p", "eyebrow", course.subject),
        createElement("h3", "", course.title),
        createElement("span", "curriculum-level", course.level),
        createElement("p", "curriculum-course-description", course.description),
        createElement(
          "p",
          "curriculum-course-meta",
          `${course.credits} credits · ${course.modules.length} modules · ${courseLessonCount(course)} lessons`
        )
      );

      const track = createElement("div", "curriculum-progress-track");
      const fill = createElement("div", "curriculum-progress-fill");
      fill.style.width = `${percentage}%`;
      track.append(fill);

      card.append(
        track,
        createElement("p", "curriculum-progress-label", `${percentage}% complete`)
      );

      const button = createElement(
        "button",
        "dashboard-button",
        "Open course"
      );

      button.type = "button";
      button.addEventListener("click", () => {
        selectedCourse = course.id;
        render();
      });

      card.append(button);

      if (progress.completedCourses.includes(course.id)) {
        card.append(
          createElement("p", "curriculum-completed-label", "COURSE COMPLETED")
        );
      }

      grid.append(card);
    });

    if (grid.children.length === 0) {
      grid.append(
        createElement("p", "dashboard-empty-message", "No courses match these filters.")
      );
    }

    container.append(grid);
  }

  function renderCourseDetail(container, course) {
    const back = createElement(
      "button",
      "dashboard-button dashboard-button-secondary",
      "← Back to all courses"
    );

    back.type = "button";
    back.addEventListener("click", () => {
      selectedCourse = null;
      render();
    });

    container.append(back);

    container.append(
      createElement("p", "eyebrow", course.subject),
      createElement("h2", "", course.title),
      createElement("p", "curriculum-course-description", course.description),
      createElement(
        "p",
        "curriculum-course-meta",
        `${course.level} · ${course.credits} credits`
      )
    );

    if (course.prerequisites.length) {
      const names = course.prerequisites.map(id =>
        COURSES.find(item => item.id === id)?.title || id
      );

      container.append(
        createElement(
          "p",
          "curriculum-prerequisites",
          `Prerequisites: ${names.join(", ")}`
        )
      );
    }

    const percentage = courseProgress(course);

    const progressPanel = createElement("div", "curriculum-detail-progress");

    progressPanel.append(
      createElement("strong", "", `${percentage}% complete`),
      createElement(
        "p",
        "",
        `${courseCompletedCount(course)} of ${courseLessonCount(course)} lessons completed`
      )
    );

    const track = createElement("div", "curriculum-progress-track");
    const fill = createElement("div", "curriculum-progress-fill");
    fill.style.width = `${percentage}%`;
    track.append(fill);

    progressPanel.append(track);
    container.append(progressPanel);

    course.modules.forEach((module, index) => {
      const moduleCard = createElement("article", "curriculum-module-card");

      moduleCard.append(
        createElement("p", "eyebrow", `MODULE ${String(index + 1).padStart(2, "0")}`),
        createElement("h3", "", module.title)
      );

      const objectiveHeading = createElement("h4", "", "Learning objectives");
      moduleCard.append(objectiveHeading);

      const objectiveList = createElement("div", "curriculum-objectives");

      module.objectives.forEach(objective => {
        const id = `${course.id}:${module.id}:${objective}`;
        const label = createElement("label", "curriculum-objective");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = progress.completedObjectives.includes(id);

        checkbox.addEventListener("change", () => {
          if (checkbox.checked) {
            markObjective(course, module, objective);
          }
        });

        label.append(
          checkbox,
          createElement("span", "", objective)
        );

        objectiveList.append(label);
      });

      moduleCard.append(objectiveList);

      moduleCard.append(
        createElement("h4", "curriculum-lessons-heading", "Lessons")
      );

      const lessonList = createElement("div", "curriculum-lessons");

      module.lessons.forEach((lesson, lessonIndex) => {
        const id = `${course.id}:${module.id}:${lesson}`;
        const completed = progress.completedLessons.includes(id);

        const lessonRow = createElement("div", "curriculum-lesson-row");

        const lessonName = createElement(
          "span",
          completed ? "curriculum-lesson-completed" : "",
          `${lessonIndex + 1}. ${lesson}`
        );

        const lessonButton = createElement(
          "button",
          completed
            ? "dashboard-button dashboard-button-secondary"
            : "dashboard-button",
          completed ? "Completed" : "Mark complete"
        );

        lessonButton.type = "button";
        lessonButton.disabled = completed;

        lessonButton.addEventListener("click", () => {
          markLesson(course, module, lesson);
        });

        lessonRow.append(lessonName, lessonButton);
        lessonList.append(lessonRow);
      });

      moduleCard.append(lessonList);
      container.append(moduleCard);
    });

    const completeButton = createElement(
      "button",
      "dashboard-button",
      "Complete course"
    );

    completeButton.type = "button";
    completeButton.disabled = progress.completedCourses.includes(course.id);

    completeButton.addEventListener("click", () => {
      markCourseComplete(course);
    });

    container.append(completeButton);
  }

  function render() {
    const container = document.getElementById("curriculum-interface");

    if (!container) return;

    container.replaceChildren();

    renderOverview(container);

    if (selectedCourse) {
      const course = COURSES.find(item => item.id === selectedCourse);

      if (course) {
        renderCourseDetail(container, course);
        return;
      }
    }

    renderFilters(container);
    renderCourseCards(container);
  }

  function initialize() {
    const section = document.getElementById("curriculum");

    if (!section) {
      throw new Error("Curriculum section was not found.");
    }

    loadProgress();

    let container = document.getElementById("curriculum-interface");

    if (!container) {
      container = createElement("div", "curriculum-interface");
      container.id = "curriculum-interface";
      section.append(container);
    }

    render();

    console.info("Curriculum module initialized successfully.");
  }

  return {
    initialize,
    getCourses: () => COURSES,
    getProgress: () => JSON.parse(JSON.stringify(progress)),
    getLevels: () => [...LEVELS],
    getSubjects: () => [...SUBJECTS]
  };

})();


document.addEventListener("DOMContentLoaded", () => {
  try {
    CurriculumModule.initialize();
  } catch (error) {
    console.error("Curriculum initialization failed:", error);
  }
});
