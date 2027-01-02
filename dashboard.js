
/* ============================================================
   PSYCHOLOGY & NEUROSCIENCE RESEARCH ACADEMY
   DASHBOARD MODULE
   Version: 1.1.0
   ============================================================ */

"use strict";

const DashboardModule = (() => {

  const STORAGE_KEY = "pnra_dashboard_data";

  const DEFAULT_DATA = {
    dailyGoalMinutes: 60,
    totalStudyMinutes: 0,
    sessions: [],
    tasks: [],
    activity: [],
    completedLessons: 0,
    completedObjectives: 0,
    completedModules: 0
  };

  let data = { ...DEFAULT_DATA, sessions: [], tasks: [], activity: [] };
  let sessionStartedAt = null;
  let sessionInterval = null;
  let elements = {};

  function createId() {
    return window.crypto?.randomUUID
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        data = {
          ...DEFAULT_DATA,
          ...parsed,
          sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
          tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
          activity: Array.isArray(parsed.activity) ? parsed.activity : []
        };
      }
    } catch (error) {
      console.error("Dashboard data loading failed:", error);
    }
    hydrateDashboardTasksFromPlanner();
  }

  function normalizeTask(task) {
    return {
      id: String(task.id || createId()),
      title: String(task.title || "Untitled task"),
      date: String(task.date || ""),
      category: String(task.category || ""),
      priority: ["High", "Normal", "Low"].includes(task.priority) ? task.priority : "Normal",
      description: String(task.description || ""),
      done: Boolean(task.done ?? task.completed),
      completed: Boolean(task.done ?? task.completed),
      createdAt: task.createdAt || new Date().toISOString(),
      updatedAt: task.updatedAt || task.createdAt || new Date().toISOString()
    };
  }

  function readPlannerTaskStore() {
    try {
      const parsed = JSON.parse(localStorage.getItem("pnra_suite_planner_tasks") || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
  }

  function hydrateDashboardTasksFromPlanner() {
    const merged = new Map();
    readPlannerTaskStore().forEach(task => merged.set(String(task.id), normalizeTask(task)));
    (Array.isArray(data.tasks) ? data.tasks : []).forEach(task => {
      const normalized = normalizeTask(task);
      if (!merged.has(normalized.id)) merged.set(normalized.id, normalized);
    });
    data.tasks = [...merged.values()].map(task => ({
      ...task, done: Boolean(task.done), completed: Boolean(task.done)
    }));
    try {
      localStorage.setItem("pnra_suite_planner_tasks", JSON.stringify(data.tasks));
    } catch (error) {
      console.error("Shared study task synchronization failed:", error);
    }
  }

  function saveData() {
    try {
      data.tasks = data.tasks.map(task => ({
        ...normalizeTask(task),
        done: Boolean(task.completed ?? task.done),
        completed: Boolean(task.completed ?? task.done)
      }));
      localStorage.setItem("pnra_suite_planner_tasks", JSON.stringify(data.tasks));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("Dashboard data saving failed:", error);
      return false;
    }
  }

  function todayKey() {
    const date = new Date();

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
  }

  function todayMinutes() {
    return data.sessions
      .filter(session => session.date === todayKey())
      .reduce((sum, session) => sum + Number(session.minutes || 0), 0);
  }

  function element(tag, className = "", content = "") {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;

    return node;
  }

  function sectionHeading(eyebrow, heading, description) {
    const wrapper = element("div", "dashboard-section-heading");

    wrapper.append(
      element("p", "eyebrow", eyebrow),
      element("h2", "", heading),
      element("p", "dashboard-section-description", description)
    );

    return wrapper;
  }

  function makeButton(label, callback, secondary = false) {
    const button = element(
      "button",
      secondary ? "dashboard-button dashboard-button-secondary" : "dashboard-button",
      label
    );

    button.type = "button";
    button.addEventListener("click", callback);

    return button;
  }

  function recordActivity(message) {
    data.activity.unshift({
      id: createId(),
      message,
      timestamp: new Date().toISOString()
    });

    data.activity = data.activity.slice(0, 30);

    saveData();
    renderActivity();
  }

  function createStatCard(label, value, description) {
    const card = element("article", "dashboard-stat-card");

    card.append(
      element("p", "eyebrow", label),
      element("strong", "dashboard-stat-value", String(value)),
      element("p", "dashboard-stat-description", description)
    );

    return card;
  }

  function renderStatistics() {
    const grid = elements.statistics;
    grid.replaceChildren();

    const cards = [
      createStatCard(
        "TOTAL STUDY TIME",
        `${Math.floor(data.totalStudyMinutes / 60)}h ${data.totalStudyMinutes % 60}m`,
        "Total recorded study time"
      ),
      createStatCard(
        "COMPLETED LESSONS",
        window.CurriculumModule?.getProgress?.().completedLessons ?? data.completedLessons,
        "Lessons marked complete"
      ),
      createStatCard(
        "COMPLETED OBJECTIVES",
        data.completedObjectives,
        "Learning objectives achieved"
      ),
      createStatCard(
        "COMPLETED MODULES",
        data.completedModules,
        "Academic modules completed"
      )
    ];

    grid.append(...cards);
  }

  function renderGoal() {
    const minutes = todayMinutes();
    const goal = Math.max(1, Number(data.dailyGoalMinutes) || 60);
    const percentage = Math.min(100, Math.round(minutes / goal * 100));

    elements.goalValue.textContent = `${minutes} / ${goal} minutes`;
    elements.goalProgress.style.width = `${percentage}%`;
    elements.goalProgress.setAttribute("aria-valuenow", String(percentage));

    elements.goalMessage.textContent =
      percentage >= 100
        ? "Your daily study goal has been achieved."
        : `${goal - minutes} minutes remaining to reach your goal.`;

    elements.goalInput.value = goal;
  }

  function renderTasks() {
    const list = elements.taskList;
    list.replaceChildren();

    if (data.tasks.length === 0) {
      list.append(
        element("p", "dashboard-empty-message",
          "No tasks yet. Add your first academic task.")
      );
      return;
    }

    data.tasks.forEach(task => {
      const row = element("div", "dashboard-task-row");
      const label = document.createElement("label");
      label.className = "dashboard-task-label";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(task.completed);

      checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;
        task.done = checkbox.checked;
        task.updatedAt = new Date().toISOString();

        if (task.completed) {
          recordActivity(`Completed task: ${task.title}`);
        }

        saveData();
        renderTasks();
      });

      const title = element(
        "span",
        task.completed ? "dashboard-task-completed" : "",
        task.title
      );

      label.append(checkbox, title);

      const removeButton = makeButton("Remove", () => {
        data.tasks = data.tasks.filter(item => item.id !== task.id);
        saveData();
        renderTasks();
      }, true);

      row.append(label, removeButton);
      list.append(row);
    });
  }

  function renderActivity() {
    const list = elements.activityList;
    list.replaceChildren();

    if (data.activity.length === 0) {
      list.append(
        element("p", "dashboard-empty-message",
          "Your academic activity will appear here.")
      );
      return;
    }

    data.activity.slice(0, 10).forEach(activity => {
      const item = element("article", "dashboard-activity-item");

      const date = new Date(activity.timestamp);

      item.append(
        element("p", "", activity.message),
        element("time", "dashboard-activity-time", date.toLocaleString())
      );

      list.append(item);
    });
  }

  function renderLearningOverview() {
    const root = elements.learningOverview;
    if (!root) return;
    root.replaceChildren();

    const curriculum = window.CurriculumModule;
    if (!curriculum?.getCourses || !curriculum?.getProgress) {
      root.append(element("p", "dashboard-empty-message", "Course progress will appear when the curriculum is ready."));
      return;
    }

    const progress = curriculum.getProgress();
    const completed = new Set(curriculum.getCompletedLessons?.() || []);
    const courses = curriculum.getCourses();
    const nextLesson = courses.flatMap(course => course.modules.flatMap(module =>
      module.lessons.map(lesson => ({ course, module, lesson }))
    )).find(item => !completed.has(item.lesson.id));

    const summary = element("section", "dashboard-feature-panel dashboard-overview-progress");
    summary.append(
      sectionHeading("ACADEMIC PATH", "Course progress", "Track lesson completion across the structured academy curriculum.")
    );
    const progressLabel = element("strong", "dashboard-goal-value",
      progress.completedLessons + " of " + progress.totalLessons + " lessons · " + progress.percent + "%");
    const track = element("div", "dashboard-progress-track");
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", "Structured lesson completion");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    track.setAttribute("aria-valuenow", String(progress.percent));
    const fill = element("div", "dashboard-progress-fill");
    fill.style.width = progress.percent + "%";
    track.append(fill);
    summary.append(progressLabel, track);

    if (nextLesson) {
      const next = element("div", "dashboard-feature-panel");
      next.style.marginTop = "14px";
      next.append(
        element("p", "eyebrow", "CONTINUE LEARNING"),
        element("h3", "", nextLesson.lesson.title),
        element("p", "dashboard-section-description",
          nextLesson.course.title + " · " + nextLesson.module.title)
      );
      next.append(makeButton("Continue learning", () => {
        document.querySelector('a[href="#curriculum"]')?.click();
      }));
      summary.append(next);
    } else {
      summary.append(element("p", "dashboard-empty-message", "You have marked every structured lesson complete. Revisit lessons and use assessments to check retention."));
    }

    const courseGrid = element("div", "dashboard-statistics-grid dashboard-course-grid");
    courses.forEach(course => {
      const courseProgress = curriculum.getCourseProgress(course.id);
      const card = element("article", "dashboard-stat-card dashboard-course-card");
      const courseTrack = element("div", "dashboard-course-track");
      const courseFill = element("span", "dashboard-course-fill");
      courseFill.style.width = courseProgress.percent + "%";
      courseTrack.append(courseFill);
      card.append(
        element("p", "eyebrow", course.department || "ACADEMIC COURSE"),
        element("strong", "dashboard-stat-value", courseProgress.percent + "%"),
        element("p", "dashboard-stat-description",
          course.title + " · " + courseProgress.completed + " / " + courseProgress.total + " lessons"),
        courseTrack
      );
      courseGrid.append(card);
    });
    const courseShelf = element("section", "dashboard-course-shelf");
    courseShelf.append(
      sectionHeading(
        "YOUR COURSE CATALOGUE",
        "Courses in progress",
        "Completion is an activity measure, not a grade or a mastery certification."
      ),
      courseGrid
    );

    const coachPlan = window.CorConLearningIntelligence?.getLocalPlan?.();
    const coachPanel = element("section", "dashboard-feature-panel dashboard-overview-coach");
    coachPanel.append(
      sectionHeading(
        "CORCON LEARNING INTELLIGENCE",
        "Your next study moves",
        "CorCon combines lesson quizzes and practice examinations to identify what is sticking, what needs another pass, and how to study next."
      )
    );
    if (coachPlan?.recommendations?.length) {
      coachPlan.recommendations.slice(0, 2).forEach(item => {
        const row = element("div", "dashboard-activity-item");
        row.append(
          element("strong", "", item.title),
          element("p", "dashboard-section-description", item.reason)
        );
        coachPanel.append(row);
      });
    } else {
      coachPanel.append(element(
        "p",
        "dashboard-empty-message",
        "Complete a lesson Practice quiz or practice examination. The Learning Coach will use your results to suggest focused review."
      ));
    }
    coachPanel.append(makeButton("Open AI Learning Coach", () => {
      window.location.hash = "learning-intelligence";
    }, true));
    root.append(summary, coachPanel, courseShelf);
  }

  function renderAll() {
    renderStatistics();
    renderGoal();
    renderTasks();
    renderActivity();
  }

  function buildInterface() {
    const dashboard = document.getElementById("dashboard");

    if (!dashboard) {
      throw new Error("Dashboard section was not found.");
    }

    if (document.getElementById("dashboard-functional-area")) {
      return;
    }

    const container = element("div", "dashboard-functional-area");
    container.id = "dashboard-functional-area";

    /* ACADEMIC STATISTICS */

    container.append(
      sectionHeading(
        "YOUR ACADEMIC SNAPSHOT",
        "At a glance",
        "A concise snapshot of your learning activity. Open Learning Analytics for the full picture."
      )
    );

    elements.statistics = element("div", "dashboard-statistics-grid");
    container.append(elements.statistics);

    elements.learningOverview = element("div", "dashboard-learning-overview");
    container.append(elements.learningOverview);

    const todayWorkspace = element("section", "dashboard-workspace-group dashboard-today-workspace");
    todayWorkspace.append(
      sectionHeading(
        "TODAY",
        "Plan your study time",
        "Your daily target and active study session belong together."
      )
    );
    const todayGrid = element("div", "dashboard-workspace-grid dashboard-today-grid");
    todayWorkspace.append(todayGrid);

    const organizationWorkspace = element("section", "dashboard-workspace-group dashboard-organization-workspace");
    organizationWorkspace.append(
      sectionHeading(
        "KEEP YOUR WORK MOVING",
        "Tasks & recent activity",
        "Manage upcoming academic work and see what you have already completed."
      )
    );
    const organizationGrid = element("div", "dashboard-workspace-grid dashboard-organization-grid");
    organizationWorkspace.append(organizationGrid);

    /* DAILY STUDY GOAL */

    const goalSection = element("section", "dashboard-feature-panel");

    goalSection.append(
      sectionHeading(
        "DAILY STUDY TARGET",
        "Study Goal",
        "Set a daily target and monitor your recorded study time."
      )
    );

    elements.goalValue = element("strong", "dashboard-goal-value");

    const progressTrack = element("div", "dashboard-progress-track");

    elements.goalProgress = element("div", "dashboard-progress-fill");
    elements.goalProgress.setAttribute("role", "progressbar");
    elements.goalProgress.setAttribute("aria-valuemin", "0");
    elements.goalProgress.setAttribute("aria-valuemax", "100");
    elements.goalProgress.setAttribute("aria-valuenow", "0");

    progressTrack.append(elements.goalProgress);

    elements.goalMessage = element("p", "dashboard-goal-message");

    const goalForm = document.createElement("form");
    goalForm.className = "dashboard-inline-form";

    elements.goalInput = document.createElement("input");
    elements.goalInput.type = "number";
    elements.goalInput.min = "1";
    elements.goalInput.max = "1440";
    elements.goalInput.required = true;
    elements.goalInput.setAttribute("aria-label", "Daily study goal in minutes");

    const goalButton = element("button", "dashboard-button", "Save daily goal");
    goalButton.type = "submit";

    goalForm.append(elements.goalInput, goalButton);

    goalForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!goalForm.reportValidity()) return;

      data.dailyGoalMinutes = Number(elements.goalInput.value);

      saveData();
      renderGoal();
      recordActivity("Updated daily study goal.");
    });

    goalSection.append(
      elements.goalValue,
      progressTrack,
      elements.goalMessage,
      goalForm
    );

    todayGrid.append(goalSection);

    /* STUDY SESSION TRACKER */

    const sessionSection = element("section", "dashboard-feature-panel");

    sessionSection.append(
      sectionHeading(
        "STUDY TRACKER",
        "Study Session",
        "Track the time you spend studying."
      )
    );

    elements.sessionStatus = element(
      "p",
      "dashboard-session-status",
      "No active study session."
    );

    const sessionControls = element("div", "dashboard-session-controls");

    elements.startButton = makeButton("Start study session", startSession);
    elements.stopButton = makeButton("Finish and save session", stopSession, true);
    elements.stopButton.disabled = true;

    sessionControls.append(elements.startButton, elements.stopButton);

    sessionSection.append(elements.sessionStatus, sessionControls);
    todayGrid.append(sessionSection);

    /* TASK MANAGER */

    const taskSection = element("section", "dashboard-feature-panel");

    taskSection.append(
      sectionHeading(
        "ACADEMIC ORGANIZATION",
        "My Study Tasks",
        "Create and manage your academic to-do list."
      )
    );

    const taskForm = document.createElement("form");
    taskForm.className = "dashboard-inline-form";

    elements.taskInput = document.createElement("input");
    elements.taskInput.type = "text";
    elements.taskInput.placeholder = "Enter an academic task...";
    elements.taskInput.maxLength = 160;
    elements.taskInput.required = true;
    elements.taskInput.setAttribute("aria-label", "New academic task");

    const taskButton = element("button", "dashboard-button", "Add task");
    taskButton.type = "submit";

    taskForm.append(elements.taskInput, taskButton);

    taskForm.addEventListener("submit", event => {
      event.preventDefault();
      addTask();
    });

    elements.taskList = element("div", "dashboard-task-list");

    taskSection.append(taskForm, elements.taskList);
    organizationGrid.append(taskSection);

    /* RECENT ACTIVITY */

    const activitySection = element("section", "dashboard-feature-panel");

    activitySection.append(
      sectionHeading(
        "ACADEMIC HISTORY",
        "Recent Activity",
        "Review your recent dashboard actions."
      )
    );

    elements.activityList = element("div", "dashboard-activity-list");

    activitySection.append(elements.activityList);
    organizationGrid.append(activitySection);

    container.append(todayWorkspace, organizationWorkspace);
    dashboard.append(container);
  }

  function addTask() {
    const title = elements.taskInput.value.trim();

    if (!title) return;

    data.tasks.unshift({
      id: createId(),
      title,
      date: "",
      category: "",
      priority: "Normal",
      description: "",
      completed: false,
      done: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    elements.taskInput.value = "";

    saveData();
    renderTasks();
    recordActivity(`Added task: ${title}`);
  }

  function startSession() {
    if (sessionStartedAt !== null) return;

    sessionStartedAt = Date.now();

    elements.startButton.disabled = true;
    elements.stopButton.disabled = false;

    updateSessionClock();

    sessionInterval = window.setInterval(updateSessionClock, 1000);
  }

  function updateSessionClock() {
    if (sessionStartedAt === null) return;

    const elapsed = Math.floor((Date.now() - sessionStartedAt) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;

    elements.sessionStatus.textContent =
      `Study session in progress: ${minutes}m ${seconds}s`;
  }

  function stopSession() {
    if (sessionStartedAt === null) return;

    const elapsedMinutes = Math.max(
      1,
      Math.round((Date.now() - sessionStartedAt) / 60000)
    );

    window.clearInterval(sessionInterval);

    sessionInterval = null;
    sessionStartedAt = null;

    data.totalStudyMinutes += elapsedMinutes;

    data.sessions.push({
      id: createId(),
      date: todayKey(),
      minutes: elapsedMinutes,
      createdAt: new Date().toISOString()
    });

    saveData();

    elements.sessionStatus.textContent =
      `Session saved: ${elapsedMinutes} minutes.`;

    elements.startButton.disabled = false;
    elements.stopButton.disabled = true;

    renderGoal();
    renderStatistics();

    recordActivity(`Recorded a ${elapsedMinutes}-minute study session.`);
  }

  function initialize() {
    const account = window.CorConAccount;
    if (account?.isTeacher?.() || account?.isDeveloper?.() || account?.isClassroomStudent?.()) {
      console.info("Learner study dashboard skipped for this account role.");
      return;
    }

    loadData();
    buildInterface();
    renderAll();
    window.addEventListener("corcon:tasks-updated", () => {
      data.tasks = readPlannerTaskStore().map(normalizeTask);
      saveData();
      renderTasks();
    });
    window.addEventListener("corcon:progress-changed", () => { renderStatistics(); renderLearningOverview(); });
    window.addEventListener("corcon:exam-completed", renderLearningOverview);
    window.addEventListener("corcon:lesson-quiz-completed", renderLearningOverview);
    window.setTimeout(renderLearningOverview, 0);
    document.dispatchEvent(new CustomEvent("corcon:dashboard-ready"));

    console.info("Dashboard module initialized successfully.");
  }

  return {
    initialize,

    getData() {
      return JSON.parse(JSON.stringify(data));
    },

    recordLessonCompletion() {
      data.completedLessons++;
      saveData();
      renderStatistics();
      recordActivity("Completed a lesson.");
    },

    recordObjectiveCompletion() {
      data.completedObjectives++;
      saveData();
      renderStatistics();
      recordActivity("Completed a learning objective.");
    },

    recordModuleCompletion() {
      data.completedModules++;
      saveData();
      renderStatistics();
      recordActivity("Completed an academic module.");
    }
  };

})();


/* ============================================================
   INITIALIZE DASHBOARD AFTER DOCUMENT LOAD
   ============================================================ */

function initializeCorConDashboard() {
  try {
    DashboardModule.initialize();
  } catch (error) {
    console.error("Dashboard initialization failed:", error);
  }
}
document.addEventListener("corcon:academy-ready", initializeCorConDashboard, { once: true });
