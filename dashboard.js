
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
  }

  function saveData() {
    try {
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
        data.completedLessons,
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
        "ACADEMIC PERFORMANCE",
        "Your Progress",
        "A live overview of your recorded academic activity."
      )
    );

    elements.statistics = element("div", "dashboard-statistics-grid");
    container.append(elements.statistics);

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

    container.append(goalSection);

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
    container.append(sessionSection);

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
    container.append(taskSection);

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
    container.append(activitySection);

    dashboard.append(container);
  }

  function addTask() {
    const title = elements.taskInput.value.trim();

    if (!title) return;

    data.tasks.unshift({
      id: createId(),
      title,
      completed: false,
      createdAt: new Date().toISOString()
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
    loadData();
    buildInterface();
    renderAll();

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
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeCorConDashboard, { once: true });
} else {
  initializeCorConDashboard();
}
