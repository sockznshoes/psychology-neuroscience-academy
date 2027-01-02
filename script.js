
/* ============================================================
   PSYCHOLOGY & NEUROSCIENCE RESEARCH ACADEMY
   APPLICATION CORE
   Version: 2.0.0
   ============================================================ */

"use strict";

/* ------------------------------------------------------------
   01. APPLICATION CONFIGURATION
   ------------------------------------------------------------ */

const APP_CONFIG = Object.freeze({
  name: "Cortex over Context | CorCon Academy",
  version: "2.0.0",
  storagePrefix: "pnra_",
  defaultRoute: "dashboard",

  departments: [
    "dashboard",
    "learning-intelligence",
    "curriculum",
    "library",
    "encyclopedia",
    "neuroscience",
    "brain-atlas",
    "flashcards",
    "examinations",
    "research",
    "corcon-institute",
    "statistics",
    "academic-library",
    "researchers",
    "case-studies",
    "concept-maps",
    "knowledge-base",
    "notebook",
    "planner",
    "analytics",
    "portfolio",
    "research-pathway",
    "project-studio",
    "fieldnotes",
    "journal-center",
    "researcher-profile",
    "neuroscience-explorer",
    "settings",
    "developer-dashboard",
    "teacher-dashboard",
    "teacher-classrooms",
    "teacher-rosters",
    "teacher-assignments",
    "teacher-grading",
    "teacher-classroom-analytics",
    "teacher-student-analytics",
    "teacher-lessons",
    "teacher-announcements",
    "teacher-discussions"
  ]
});


const DEPARTMENT_NAV_PARENTS = Object.freeze({
  "knowledge-base":"encyclopedia",
  "concept-maps":"encyclopedia",
  "researchers":"academic-library",
  "case-studies":"academic-library",
  "planner":"analytics",
  "statistics":"research"
});

/* ------------------------------------------------------------
   02. CENTRAL APPLICATION STATE
   ------------------------------------------------------------ */

const AppState = {
  initialized: false,

  currentRoute: APP_CONFIG.defaultRoute,

  user: {
    displayName: "",
    preferences: {}
  },

  progress: {
    completedObjectives: [],
    completedLessons: [],
    completedModules: []
  },

  learning: {
    decks: [],
    cards: [],
    reviewHistory: []
  },

  research: {
    projects: [],
    papers: [],
    citations: []
  },

  workspace: {
    notes: [],
    glossary: [],
    conceptMaps: []
  },

  planner: {
    tasks: [],
    goals: [],
    sessions: []
  },

  settings: {
    theme: "light-academia",
    primaryColor: "#4e0000",
    reducedMotion: false
  }
};


/* ------------------------------------------------------------
   03. STORAGE SERVICE
   ------------------------------------------------------------ */

const StorageService = {

  getKey(key) {
    return APP_CONFIG.storagePrefix + key;
  },

  save(key, value) {
    try {
      localStorage.setItem(
        this.getKey(key),
        JSON.stringify(value)
      );

      return {
        success: true,
        error: null
      };

    } catch (error) {
      console.error("Storage save failed:", error);

      return {
        success: false,
        error: error.message
      };
    }
  },

  load(key, fallback = null) {
    try {
      const stored = localStorage.getItem(
        this.getKey(key)
      );

      if (stored === null) {
        return fallback;
      }

      return JSON.parse(stored);

    } catch (error) {
      console.error("Storage load failed:", error);
      return fallback;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(this.getKey(key));
      return true;

    } catch (error) {
      console.error("Storage removal failed:", error);
      return false;
    }
  },

  exists(key) {
    try {
      return localStorage.getItem(this.getKey(key)) !== null;
    } catch (error) {
      console.error("Storage check failed:", error);
      return false;
    }
  }
};


/* ------------------------------------------------------------
   04. APPLICATION STATE PERSISTENCE
   ------------------------------------------------------------ */

const StateService = {

  save() {
    return StorageService.save(
      "application_state",
      AppState
    );
  },

  restore() {
    const savedState = StorageService.load(
      "application_state"
    );

    if (!savedState || typeof savedState !== "object") {
      return false;
    }

    Object.assign(AppState, savedState);

    // Initialization must run again after every page load.
    AppState.initialized = false;

    return true;
  },

  update(section, property, value) {
    if (
      !Object.prototype.hasOwnProperty.call(
        AppState,
        section
      )
    ) {
      console.error("Unknown state section:", section);
      return false;
    }

    if (
      !AppState[section] ||
      typeof AppState[section] !== "object"
    ) {
      console.error("Invalid state section:", section);
      return false;
    }

    AppState[section][property] = value;

    return this.save().success;
  }
};


/* ------------------------------------------------------------
   05. APPLICATION EVENT SYSTEM
   ------------------------------------------------------------ */

const EventBus = {

  events: new Map(),

  on(eventName, callback) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }

    this.events.get(eventName).add(callback);

    return () => {
      this.off(eventName, callback);
    };
  },

  off(eventName, callback) {
    this.events.get(eventName)?.delete(callback);
  },

  emit(eventName, payload = {}) {
    const listeners = this.events.get(eventName);

    if (!listeners) return;

    listeners.forEach(callback => {
      try {
        callback(payload);

      } catch (error) {
        console.error(
          `Event listener failed: ${eventName}`,
          error
        );
      }
    });
  }
};


/* ------------------------------------------------------------
   06. ROUTING AND NAVIGATION SYSTEM
   Supports all academy destinations, including grouped specialist tools.
   ------------------------------------------------------------ */

const Router = {

  routes: new Set(APP_CONFIG.departments),

  navigate(route) {
    if (!this.routes.has(route)) {
      console.warn("Route not registered:", route);
      return false;
    }

    if (route === "developer-dashboard" && !window.CorConAccount?.isDeveloper?.()) {
      console.warn("Developer Dashboard access denied.");
      return this.navigate(APP_CONFIG.defaultRoute);
    }

    AppState.currentRoute = route;

    if (window.location.hash !== `#${route}`) {
      window.location.hash = route;
    }

    this.render(route);

    return true;
  },

  render(route) {
    if (!this.routes.has(route)) {
      route = APP_CONFIG.defaultRoute;
    }

    if (route === "developer-dashboard" && !window.CorConAccount?.isDeveloper?.()) {
      route = APP_CONFIG.defaultRoute;
      const safeHash = "#" + route;
      if (window.location.hash !== safeHash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search + safeHash);
      }
    }

    // Specialist tools open inside their parent workspace.
    const displayRoute = DEPARTMENT_NAV_PARENTS[route] || route;
    document.querySelectorAll(".page-section").forEach(section => {
      section.hidden = section.id !== displayRoute;
    });

    // Update active sidebar navigation. Grouped tools highlight their parent destination.
    const primaryNavigationRoute = DEPARTMENT_NAV_PARENTS[route] || route;
    document.querySelectorAll(".sidebar-navigation a").forEach(link => {
      const active =
        link.getAttribute("href") === `#${primaryNavigationRoute}`;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    AppState.currentRoute = displayRoute;

    // Notify independent application modules.
    EventBus.emit("navigation:changed", {
      route,
      timestamp: AppUtils.getTimestamp()
    });
  },

  initialize() {
    // Respond to browser back and forward navigation.
    window.addEventListener("hashchange", () => {
      const requestedRoute =
        window.location.hash.slice(1);

      if (this.routes.has(requestedRoute)) {
        this.render(requestedRoute);
      } else {
        this.navigate(APP_CONFIG.defaultRoute);
      }
    });

    // Support direct links and page refreshes.
    const requestedRoute =
      window.location.hash.slice(1);

    const initialRoute = this.routes.has(requestedRoute)
      ? requestedRoute
      : APP_CONFIG.defaultRoute;

    this.navigate(initialRoute);
  }
};


/* ------------------------------------------------------------
   07. VALIDATION UTILITIES
   ------------------------------------------------------------ */

const Validation = {

  isNonEmptyString(value) {
    return (
      typeof value === "string" &&
      value.trim().length > 0
    );
  },

  isValidArray(value) {
    return Array.isArray(value);
  },

  isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  },

  isValidIdentifier(value) {
    return (
      typeof value === "string" &&
      /^[a-zA-Z0-9_-]+$/.test(value)
    );
  }
};


/* ------------------------------------------------------------
   08. APPLICATION UTILITIES
   ------------------------------------------------------------ */

const AppUtils = {

  generateId() {
    if (window.crypto?.randomUUID) {
      return window.crypto.randomUUID();
    }

    return [
      Date.now().toString(36),
      Math.random().toString(36).slice(2)
    ].join("-");
  },

  getTimestamp() {
    return new Date().toISOString();
  },

  formatDate(date) {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(new Date(date));
  },

  escapeHTML(value) {
    const element = document.createElement("div");

    element.textContent = String(value ?? "");

    return element.innerHTML;
  }
};


/* ------------------------------------------------------------
   09. MODULE REGISTRY
   Allows independent departments to register functionality.
   ------------------------------------------------------------ */

const ModuleRegistry = {

  modules: new Map(),

  register(name, module) {
    if (!Validation.isNonEmptyString(name)) {
      throw new Error(
        "Module name must be a non-empty string."
      );
    }

    if (this.modules.has(name)) {
      throw new Error(
        `Module already registered: ${name}`
      );
    }

    this.modules.set(name, module);

    EventBus.emit("module:registered", { name });
  },

  get(name) {
    return this.modules.get(name) ?? null;
  },

  list() {
    return Array.from(this.modules.keys());
  }
};


/* ------------------------------------------------------------
   10. APPLICATION ERROR HANDLING
   ------------------------------------------------------------ */

const ErrorHandler = {

  report(error, context = "Application") {
    console.error(`[${context}]`, error);

    EventBus.emit("application:error", {
      message: error.message || String(error),
      context,
      timestamp: AppUtils.getTimestamp()
    });
  }
};


/* ------------------------------------------------------------
   11. REUSABLE USER INTERFACE COMPONENT SYSTEM
   ------------------------------------------------------------ */

const AcademyUI = {

  createElement(tag, options = {}) {
    const element = document.createElement(tag);

    if (options.className) {
      element.className = options.className;
    }

    if (options.text !== undefined) {
      element.textContent = String(options.text);
    }

    if (options.attributes) {
      Object.entries(options.attributes).forEach(
        ([name, value]) => {
          if (value !== null && value !== undefined) {
            element.setAttribute(name, String(value));
          }
        }
      );
    }

    if (options.children) {
      options.children.forEach(child => {
        if (child instanceof Node) {
          element.appendChild(child);
        } else {
          element.appendChild(
            document.createTextNode(String(child))
          );
        }
      });
    }

    return element;
  },

  clear(container) {
    if (!(container instanceof Element)) {
      throw new TypeError(
        "A valid DOM container is required."
      );
    }

    container.replaceChildren();
  },

  createCard({
    eyebrow,
    title,
    description,
    className = ""
  }) {
    const card = this.createElement("article", {
      className: `academy-card ${className}`.trim()
    });

    if (eyebrow) {
      card.appendChild(
        this.createElement("p", {
          className: "eyebrow",
          text: eyebrow
        })
      );
    }

    if (title) {
      card.appendChild(
        this.createElement("h3", {
          text: title
        })
      );
    }

    if (description) {
      card.appendChild(
        this.createElement("p", {
          text: description
        })
      );
    }

    return card;
  },

  createSectionHeading({
    eyebrow,
    title,
    description
  }) {
    const wrapper = this.createElement("header", {
      className: "academy-section-heading"
    });

    if (eyebrow) {
      wrapper.appendChild(
        this.createElement("p", {
          className: "eyebrow",
          text: eyebrow
        })
      );
    }

    wrapper.appendChild(
      this.createElement("h2", {
        text: title
      })
    );

    if (description) {
      wrapper.appendChild(
        this.createElement("p", {
          text: description
        })
      );
    }

    return wrapper;
  },

  createButton({
    label,
    onClick,
    variant = "primary"
  }) {
    if (typeof onClick !== "function") {
      throw new TypeError(
        "A button requires an onClick function."
      );
    }

    const button = this.createElement("button", {
      className: `academy-button academy-button--${variant}`,
      text: label,
      attributes: {
        type: "button"
      }
    });

    button.addEventListener("click", onClick);

    return button;
  },

  createEmptyState({
    title,
    description
  }) {
    const container = this.createElement("div", {
      className: "academy-empty-state"
    });

    container.appendChild(
      this.createElement("h3", {
        text: title
      })
    );

    container.appendChild(
      this.createElement("p", {
        text: description
      })
    );

    return container;
  },

  createField({
    label,
    name,
    type = "text",
    placeholder = ""
  }) {
    const wrapper = this.createElement("div", {
      className: "academy-field"
    });

    const id = `field-${AppUtils.generateId()}`;

    const fieldLabel = this.createElement("label", {
      text: label,
      attributes: {
        for: id
      }
    });

    const input = this.createElement("input", {
      attributes: {
        id,
        name,
        type,
        placeholder
      }
    });

    wrapper.append(fieldLabel, input);

    return {
      wrapper,
      input,
      label: fieldLabel
    };
  }
};


// Register reusable interface components.
ModuleRegistry.register("ui", AcademyUI);


/* ------------------------------------------------------------
   12. ACADEMY APPLICATION CONTROLLER
   ------------------------------------------------------------ */

const Academy = {

  initialize() {
    if (AppState.initialized) {
      return;
    }

    try {
      // Restore previously saved application state.
      StateService.restore();

      // Initialize department navigation.
      Router.initialize();

      AppState.initialized = true;

      StateService.save();

      EventBus.emit("application:initialized", {
        version: APP_CONFIG.version,
        timestamp: AppUtils.getTimestamp()
      });

      console.info(
        `${APP_CONFIG.name} initialized successfully.`
      );

    } catch (error) {
      ErrorHandler.report(
        error,
        "Application Initialization"
      );
    }
  }
};


/* ------------------------------------------------------------
   13. START APPLICATION
   ------------------------------------------------------------ */

document.addEventListener("corcon:academy-ready", () => Academy.initialize(), { once: true });


/* ============================================================
   END OF APPLICATION CORE
   ============================================================ */
