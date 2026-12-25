
/* ============================================================
   PSYCHOLOGY & NEUROSCIENCE RESEARCH ACADEMY
   APPLICATION CORE
   Version: 1.0.0
   ============================================================ */

"use strict";


/* ------------------------------------------------------------
   01. APPLICATION CONFIGURATION
   ------------------------------------------------------------ */

const APP_CONFIG = Object.freeze({
  name: "Psychology & Neuroscience Research Academy",
  version: "1.0.0",
  storagePrefix: "pnra_",
  defaultRoute: "dashboard",

  departments: [
    "psychology",
    "neuroscience",
    "research",
    "statistics",
    "prevention"
  ]
});


/* ------------------------------------------------------------
   02. APPLICATION STATE
   Central source of truth for application data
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
   Browser storage for the initial prototype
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
    return localStorage.getItem(this.getKey(key)) !== null;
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

    // Initialization must run again on every page load.
    AppState.initialized = false;

    return true;
  },

  update(section, property, value) {
    if (!Object.prototype.hasOwnProperty.call(AppState, section)) {
      console.error("Unknown state section:", section);
      return false;
    }

    AppState[section][property] = value;

    return this.save().success;
  }
};


/* ------------------------------------------------------------
   05. EVENT SYSTEM
   Allows independent application modules to communicate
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
   06. ROUTING SERVICE
   Initial section navigation using URL fragments
   ------------------------------------------------------------ */


const Router = {
  routes: new Set([
    "dashboard",
    "curriculum",
    "library",
    "encyclopedia",
    "neuroscience",
    "brain-atlas",
    "flashcards",
    "examinations",
    "research",
    "statistics",
    "academic-library",
    "researchers",
    "case-studies",
    "concept-maps",
    "knowledge-base",
    "notebook",
    "planner",
    "analytics",
    "settings"
  ]),

  navigate(route) {
    if (!this.routes.has(route)) {
      console.warn("Route not registered:", route);
      return false;
    }

    AppState.currentRoute = route;

    if (window.location.hash !== `#${route}`) {
      window.location.hash = route;
    }

    this.render(route);
    return true;
  },

  render(route) {
    document.querySelectorAll(".page-section").forEach(section => {
      section.hidden = section.id !== route;
    });

    document.querySelectorAll(".sidebar-navigation .nav-link").forEach(link => {
      const active = link.getAttribute("href") === `#${route}`;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    EventBus.emit("navigation:changed", { route });
  },

  initialize() {
    const requestedRoute = window.location.hash.slice(1);

    const initialRoute = this.routes.has(requestedRoute)
      ? requestedRoute
      : APP_CONFIG.defaultRoute;

    window.addEventListener("hashchange", () => {
      const route = window.location.hash.slice(1);

      if (this.routes.has(route)) {
        AppState.currentRoute = route;
        this.render(route);
      }
    });

    this.navigate(initialRoute);
  }
};


    return true;
  },

  render(route) {
    document.querySelectorAll("main section").forEach(section => {
      section.hidden = section.id !== route;
    });

    document.querySelectorAll(".main-navigation a").forEach(link => {
      const active = link.getAttribute("href") === `#${route}`;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    EventBus.emit("navigation:changed", { route });
  },

  initialize() {
    const requestedRoute = window.location.hash.slice(1);

    const initialRoute = this.routes.has(requestedRoute)
      ? requestedRoute
      : APP_CONFIG.defaultRoute;

    window.addEventListener("hashchange", () => {
      const route = window.location.hash.slice(1);

      if (this.routes.has(route)) {
        AppState.currentRoute = route;
        this.render(route);
      }
    });

    this.navigate(initialRoute);
  }
};


/* ------------------------------------------------------------
   07. VALIDATION UTILITIES
   ------------------------------------------------------------ */

const Validation = {

  isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  },

  isValidArray(value) {
    return Array.isArray(value);
  },

  isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  },

  isValidIdentifier(value) {
    return typeof value === "string" &&
      /^[a-zA-Z0-9_-]+$/.test(value);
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
   Future departments register themselves here
   ------------------------------------------------------------ */

const ModuleRegistry = {

  modules: new Map(),

  register(name, module) {
    if (!Validation.isNonEmptyString(name)) {
      throw new Error("Module name must be a non-empty string.");
    }

    if (this.modules.has(name)) {
      throw new Error(`Module already registered: ${name}`);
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
   10. ERROR HANDLING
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
   11. APPLICATION INITIALIZATION
   ------------------------------------------------------------ */

const Academy = {

  initialize() {
    if (AppState.initialized) {
      return;
    }

    try {
      StateService.restore();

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
      ErrorHandler.report(error, "Initialization");
    }
  }
};


/* ------------------------------------------------------------
   12. START APPLICATION
   ------------------------------------------------------------ */

document.addEventListener("DOMContentLoaded", () => {
  Academy.initialize();
});


/* ============================================================
   END OF APPLICATION CORE
   ============================================================ */
