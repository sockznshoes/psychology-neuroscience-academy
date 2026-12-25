
/* ============================================================
   PNRA | DASHBOARD MODULE
   Version: 1.0.0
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

  let data = structuredClone(DEFAULT_DATA);
  let sessionStartedAt = null;
  let sessionInterval = null;

  const elements = {};

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        data = {
          ...structuredClone(DEFAULT_DATA),
          ...JSON.parse(saved)
        };
      }
    } catch (error) {
      console.error("Dashboard data could not be loaded:", error);
    }
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("Dashboard data could not be saved:", error);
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
      .reduce((total, session) => total + session.minutes, 0);
  }

  function recordActivity(message) {
    data.activity.unshift({
      id: crypto.randomUUID(),
      message,
      timestamp: new Date().toISOString()
    });

    data.activity = data.activity.slice(0, 30);

    saveData();
    renderActivity();
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
  }

  function createCard(label, value, description) {
    const card = createElement("article", "dashboard-stat-card");

    card.append(
      createElement("p", "eyebrow", label),
      createElement("strong", "dashboard-stat-value", value),
      createElement("p", "dashboard-stat-description", description)
    );

    return card;
  }

  function renderStatistics() {
    const grid = elements.statistics;
    grid.replaceChildren();

    const stats = [
      createCard(
        "TOTAL STUDY TIME",
        `${Math.floor(data.totalStudyMinutes / 60)}h ${data.totalStudyMinutes % 60}m`,
        "Recorded study time"
      ),

      createCard(
        "COMPLETED LESSONS",
        data.completedLessons,
        "Lessons marked complete"
      ),

      createCard(
        "COMPLETED OBJECTIVES",
        data.completedObjectives,
        "Learning objectives achieved"
      ),

      createCard(
        "COMPLETED MODULES",
        data.completedModules,
        "Academic modules completed"
      )
    ];

    grid.append(...stats);
  }

  function renderGoal() {
    const minutes = todayMinutes();
    const goal = Math.max(1, Number(data.dailyGoalMinutes) || 60);
    const percentage = Math.min(100, Math.round(minutes / goal * 100));

    elements.goalValue.textContent =
      `${minutes} / ${goal} minutes`;

    elements.goalProgress.style.width = `${percentage}%`;

    elements.goalProgress.setAttribute(
      "aria-valuenow",
      String(percentage)
    );

    elements.goalMessage.textContent =
      percentage >= 100
        ? "Daily study goal achieved."
        : `${goal - minutes} minutes remaining to reach your goal.`;

    elements.goalInput.value = goal;
  }

  function renderTasks() {
    const list = elements.taskList;
    list.replaceChildren();

    if (data.tasks.length === 0) {
      list.append(
        createElement(
          "p",
          "dashboard-empty-message",
          "No tasks yet. Add your first academic task above."
        )
      );

      return;
    }

    data.tasks.forEach(task => {
      const item = createElement("div", "dashboard-task");

      const label = document.createElement("label");
      label.className = "dashboard-task-label";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;

      checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;

        if (task.completed) {
          recordActivity(`Completed task: ${task.title}`);
        }

        saveData();
        renderTasks();
      });

      const text = createElement(
        "span",
        task.completed ? "is-completed" : "",
        task.title
      );

      label.append(checkbox, text);

      const remove = createElement(
        "button",
        "dashboard-remove-task",
        "Remove"
      );

      remove.type = "button";
      remove.addEventListener("click", () => {
        data.tasks = data.tasks.filter(
          current => current.id !== task.id
        );

        saveData();
        renderTasks();
      });

      item.append(label, remove);
      list.append(item);
    });
  }

  function renderActivity() {
    const list = elements.activityList;
    list.replaceChildren();

    if (data.activity.length === 0) {
      list.append(
        createElement(
          "p",
          "dashboard-empty-message",
          "Your academic activity will appear here."
        )
      );

      return;
    }

    data.activity.slice(0, 8).forEach(activity => {
      const item = createElement("article", "dashboard-activity-item");

      const message = createElement("p", "", activity.message);

      const timestamp = createElement(
        "time",
        "dashboard-activity-time",
        new Date(activity.timestamp).toLocaleString()
      );

      timestamp.dateTime = activity.timestamp;

      item.append(message, timestamp);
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
    const dashboard = document.querySelector("#dashboard");

    if (!dashboard) {
      throw new Error("Dashboard section was not found.");
    }

    const container = createElement("div", "dashboard-functional-area");

    const statisticsHeading = AcademyUI.createSectionHeading({
      eyebrow: "ACADEMIC PERFORMANCE",
      title: "Your Progress",
      description: "A live overview of your recorded academic activity."
    });

    elements.statistics = createElement(
      "div",
      "dashboard-statistics-grid"
    );

    const goalSection = createElement(
      "section",
      "dashboard-feature-panel"
    );

    goalSection.append(
      AcademyUI.createSectionHeading({
        eyebrow: "DAILY STUDY TARGET",
        title: "Study Goal",
        description: "Set a daily target and track your recorded study time."
      })
    );

    elements.goalValue = createElement(
      "strong",
      "dashboard-goal-value",
      "0 / 60 minutes"
    );

    const progressTrack = createElement(
      "div",
      "dashboard-progress-track"
    );

    elements.goalProgress = createElement(
      "div",
      "dashboard-progress-fill"
    );

    elements.goalProgress.setAttribute("role", "progressbar");
    elements.goalProgress.setAttribute("aria-valuemin", "0");
    elements.goalProgress.setAttribute("aria-valuemax", "100");
    elements.goalProgress.setAttribute("aria-valuenow", "0");

    progressTrack.append(elements.goalProgress);

    elements.goalMessage = createElement(
      "p",
      "dashboard-goal-message"
    );

    const goalForm = document.createElement("form");
    goalForm.className = "dashboard-inline-form";

    elements.goalInput = document.createElement("input");
    elements.goalInput.type = "number";
    elements.goalInput.min = "1";
    elements.goalInput.max = "1440";
    elements.goalInput.required = true;
    elements.goalInput.setAttribute("aria-label", "Daily study goal in minutes");

    const goalButton = AcademyUI.createButton({
      label: "Save daily goal",
      onClick: () => {
        if (!elements.goalInput.reportValidity()) return;

        data.dailyGoalMinutes = Number(elements.goalInput.value);

        saveData();
        renderGoal();

        recordActivity("Updated daily study goal.");
      }
    });

    goalForm.addEventListener("submit", event => {
      event.preventDefault();
      goalButton.click();
    });

    goalForm.append(elements.goalInput, goalButton);

    goalSection.append(
      elements.goalValue,
      progressTrack,
      elements.goalMessage,
      goalForm
    );

    const sessionSection = createElement(
      "section",
      "dashboard-feature-panel"
    );

    sessionSection.append(
      AcademyUI.createSectionHeading({
        eyebrow: "STUDY TRACKER",
        title: "Study Session",
        description: "Record a study session when you finish working."
      })
    );

    const sessionControls = createElement(
      "div",
      "dashboard-session-controls"
    );

    elements.sessionStatus = createElement(
      "p",
      "dashboard-session-status",
      "No active study session."
    );

    const startButton = AcademyUI.createButton({
      label: "Start study session",
      onClick: startSession
    });

    elements.stopButton = AcademyUI.createButton({
      label: "Finish and save session",
      variant: "secondary",
      onClick: stopSession
    });

    elements.stopButton.disabled = true;

    sessionControls.append(startButton, elements.stopButton);

    sessionSection.append(
      elements.sessionStatus,
      sessionControls
    );

    const taskSection = createElement(
      "section",
      "dashboard-feature-panel"
    );

    taskSection.append(
      AcademyUI.createSectionHeading({
        eyebrow: "ACADEMIC ORGANIZATION",
        title: "My Study Tasks",
        description: "Create and manage your academic to-do list."
      })
    );

    const taskForm = document.createElement("form");
    taskForm.className = "dashboard-inline-form";

    elements.taskInput = document.createElement("input");
    elements.taskInput.type = "text";
    elements.taskInput.placeholder = "Enter an academic task...";
    elements.taskInput.maxLength = 160;
    elements.taskInput.required = true;
    elements.taskInput.setAttribute("aria-label", "New academic task");

    const addTaskButton = AcademyUI.createButton({
      label: "Add task",
      onClick: addTask
    });

    taskForm.addEventListener("submit", event => {
      event.preventDefault();
      addTask();
    });

    taskForm.append(elements.taskInput, addTaskButton);

    elements.taskList = createElement(
      "div",
      "dashboard-task-list"
    );

    taskSection.append(taskForm, elements.taskList);

    const activitySection = createElement(
      "section",
      "dashboard-feature-panel"
    );

    activitySection.append(
      AcademyUI.createSectionHeading({
        eyebrow: "ACADEMIC HISTORY",
        title: "Recent Activity",
        description: "A record of your recent dashboard actions."
      })
    );

    elements.activityList = createElement(
      "div",
      "dashboard-activity-list"
    );

    activitySection.append(elements.activityList);

    container.append(
      statisticsHeading,
      elements.statistics,
      goalSection,
      sessionSection,
      taskSection,
      activitySection
    );

    dashboard.append(container);
  }

  function addTask() {
    const title = elements.taskInput.value.trim();

    if (!title) return;

    data.tasks.unshift({
      id: crypto.randomUUID(),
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

    elements.sessionStatus.textContent =
      "Study session in progress.";

    elements.stopButton.disabled = false;

    sessionInterval = window.setInterval(() => {
      const elapsed = Math.floor(
        (Date.now() - sessionStartedAt) / 1000
      );

      const minutes = Math.floor(elapsed / 60);
      const seconds = elapsed % 60;

      elements.sessionStatus.textContent =
        `Session in progress: ${minutes}m ${seconds}s`;
    }, 1000);
  }

  function stopSession() {
    if (sessionStartedAt === null) return;

    const elapsedMinutes = Math.max(
      1,
      Math.round((Date.now() - sessionStartedAt) / 60000)
    );

    window.clearInterval(sessionInterval);

    sessionStartedAt = null;
    sessionInterval = null;

    data.totalStudyMinutes += elapsedMinutes;

    data.sessions.push({
      id: crypto.randomUUID(),
      date: todayKey(),
      minutes: elapsedMinutes,
      createdAt: new Date().toISOString()
    });

    saveData();

    elements.sessionStatus.textContent =
      `Session saved: ${elapsedMinutes} minutes.`;

    elements.stopButton.disabled = true;

    renderGoal();
    renderStatistics();

    recordActivity(
      `Recorded a ${elapsedMinutes}-minute study session.`
    );
  }

  function initialize() {
    loadData();
    buildInterface();
    renderAll();

    EventBus.emit("dashboard:initialized");
  }

  return {
    initialize,

    getData() {
      return structuredClone(data);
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
   DASHBOARD INITIALIZATION
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  try {
    DashboardModule.initialize();
    console.info("Dashboard module initialized successfully.");
  } catch (error) {
    console.error("Dashboard initialization failed:", error);
  }
});
