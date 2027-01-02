/* CorCon first-login tutorial and replayable guided tour. */
(() => {
  "use strict";

  const VERSION = 1;
  const overlay = document.getElementById("corcon-tour-overlay");
  const card = document.getElementById("corcon-tour-card");
  const spotlight = document.getElementById("corcon-tour-spotlight");
  const launchButton = document.getElementById("corcon-tour-launch");

  if (!overlay || !card || !spotlight || !launchButton || overlay.dataset.tutorialInitialized === "true") return;
  overlay.dataset.tutorialInitialized = "true";

  const titleNode = document.getElementById("corcon-tour-title");
  const descriptionNode = document.getElementById("corcon-tour-description");
  const tipNode = document.getElementById("corcon-tour-tip");
  const stepNode = document.getElementById("corcon-tour-step");
  const progressNode = document.getElementById("corcon-tour-progress");
  const nextButton = document.getElementById("corcon-tour-next");
  const backButton = document.getElementById("corcon-tour-back");
  const skipButton = document.getElementById("corcon-tour-skip");
  const closeButton = document.getElementById("corcon-tour-close");

  const steps = [
    {
      route: "dashboard",
      target: ".corcon-welcome-band",
      title: "Welcome to CorCon",
      description: "This is your Learning Overview. It is the home base for your academic journey, with routes into the curriculum, research, and your own scholarship.",
      tip: "You can always return here by choosing Learning Overview in the Start Here section.",
      kicker: "YOUR ACADEMIC HOME"
    },
    {
      route: "dashboard",
      target: "#academy-sidebar",
      title: "Explore the academy",
      description: "The Explore panel organizes CorCon by academic area. Open a section to move between learning, neuroscience, research, and your personal workspaces.",
      tip: "On smaller screens, use the Explore button to open the navigation panel. You can also search the department list.",
      kicker: "NAVIGATION"
    },
    {
      route: "curriculum",
      target: "#curriculum",
      title: "Follow the curriculum",
      description: "The Curriculum is the structured learning path. Courses are organized into modules and lessons so you can build knowledge in sequence rather than jumping between disconnected topics.",
      tip: "Start with a course that interests you. Use its lesson objectives to understand what you should be able to explain or apply.",
      kicker: "COURSES & LESSONS"
    },
    {
      route: "library",
      target: "#library",
      title: "Learn from recorded material",
      description: "The Learning Library brings recorded learning into your study process. Video lessons include checkpoint questions that let you pause and think about the material as you go.",
      tip: "Treat a checkpoint as a chance to explain the idea in your own words, not just guess an answer.",
      kicker: "VIDEO LEARNING"
    },
    {
      route: "flashcards",
      target: "#flashcards",
      title: "Practice what you learn",
      description: "Flashcard Studio supports active recall. The Examination Center gives you a place to test understanding and use feedback to decide what to review next.",
      tip: "Try to retrieve an answer before revealing it. When you miss a question, return to the relevant concept or lesson and try again.",
      kicker: "PRACTICE & ASSESSMENT"
    },
    {
      route: "neuroscience",
      target: "#neuroscience",
      title: "Explore the mind and brain",
      description: "Knowledge Studio, the Neuroscience Center, and the Interactive Brain Atlas help connect psychological concepts with neural structures, processes, theories, and evidence.",
      tip: "Look for relationships between levels of explanation. A brain structure rarely explains a complex behavior all by itself.",
      kicker: "PSYCHOLOGY & NEUROSCIENCE"
    },
    {
      route: "research",
      target: "#research",
      title: "Move from learning to research",
      description: "The Research Laboratory connects research questions, study design, literature review, evidence, and quantitative reasoning. Related spaces support source evaluation and statistical interpretation.",
      tip: "A strong project begins with an answerable question and a clear explanation of how the evidence could address it.",
      kicker: "RESEARCH & EVIDENCE"
    },
    {
      route: "research-pathway",
      target: "#research-pathway",
      title: "Develop as a researcher",
      description: "Research Development brings together the Research Pathway, Project Studio, Fieldnotes, Journal and Publications, and Researcher Profile. These spaces help you build a research project and document your development.",
      tip: "Use the pathway to see how advanced methods, research integrity, and prevention science fit into a longer learning journey.",
      kicker: "RESEARCH DEVELOPMENT"
    },
    {
      route: "notebook",
      target: "#notebook",
      title: "Keep your scholarship connected",
      description: "The Academic Notebook and Academic Portfolio give your ideas a place to grow. Keep notes, organize reflections, and collect work that represents your developing academic interests.",
      tip: "A useful research note separates what a source says, what you infer from it, and what question you want to investigate next.",
      kicker: "YOUR WORK"
    },
    {
      route: "settings",
      target: "#corcon-search-toggle",
      title: "Find your way around",
      description: "Use Find a Space to search for a department without browsing the full navigation. Settings is where you can adjust available preferences and personalize your workspace.",
      tip: "The Guided tour button in the header will always let you replay this walkthrough.",
      kicker: "QUICK ACCESS"
    },
    {
      route: null,
      target: null,
      title: "Would you like to end Tutorial Mode?",
      description: "You have now seen the main learning, research, and scholarship spaces in CorCon. End the tutorial and continue exploring at your own pace.",
      tip: "Your tutorial completion is saved to your account. You can start the walkthrough again any time with Guided tour in the header.",
      kicker: "TUTORIAL COMPLETE",
      ending: true
    }
  ];

  let currentIndex = 0;
  let currentTarget = null;
  let originalRoute = "dashboard";
  let returnFocus = launchButton;
  let isOpen = false;
  let busy = false;
  let currentUser = null;
  let activeClient = null;

  const wait = milliseconds => new Promise(resolve => window.setTimeout(resolve, milliseconds));
  const getRoute = () => (window.location.hash || "#dashboard").slice(1) || "dashboard";
  const accountStorageKey = userId => "corcon_tutorial_completed_" + String(userId || "unknown");

  function accountApi() {
    return window.CorConAccount || null;
  }

  async function readAccount() {
    const account = accountApi();
    if (!account || account.isClassroomStudent?.()) return null;
    const client = account.getSupabase?.();
    if (!client?.auth?.getUser) return null;
    const response = await client.auth.getUser();
    if (response.error || !response.data?.user) return null;
    activeClient = client;
    currentUser = response.data.user;
    return currentUser;
  }

  function isCompleted(user) {
    if (!user) return false;
    const metadata = user.user_metadata || {};
    if (Number(metadata.corcon_tutorial_version || 0) >= VERSION) return true;
    try {
      return localStorage.getItem(accountStorageKey(user.id)) === String(VERSION);
    } catch (_) {
      return false;
    }
  }

  async function saveCompletion() {
    if (!currentUser) return;
    const completedAt = new Date().toISOString();
    try {
      localStorage.setItem(accountStorageKey(currentUser.id), String(VERSION));
    } catch (_) {}
    if (!activeClient?.auth?.updateUser) return;
    try {
      if (!activeClient?.auth?.updateUser) return;
      const result = await activeClient.auth.updateUser({
        data: {
          corcon_tutorial_version: VERSION,
          corcon_tutorial_completed_at: completedAt
        }
      });
      if (result.error) {
        console.warn("[CorCon tutorial] Completion could not be synced to the account profile:", result.error.message);
      } else if (result.data?.user) {
        currentUser = result.data.user;
      }
    } catch (error) {
      console.warn("[CorCon tutorial] Completion was saved in this browser but could not be synced to the account profile:", error);
    }
  }

  function setCopy(step, index) {
    const total = steps.length;
    const kicker = card.querySelector(".corcon-tour-kicker");
    if (kicker) kicker.textContent = step.kicker || "CORCON ORIENTATION";
    titleNode.textContent = step.title;
    descriptionNode.textContent = step.description;
    tipNode.textContent = step.tip;
    stepNode.textContent = step.ending ? "READY TO EXPLORE" : String(index + 1).padStart(2, "0") + " / " + String(total - 1).padStart(2, "0");
    progressNode.style.width = (step.ending ? 100 : ((index + 1) / total) * 100) + "%";
    backButton.disabled = index === 0;
    nextButton.innerHTML = step.ending ? "Yes, end tutorial <span>✓</span>" : (index === 0 ? "Begin <span>→</span>" : "Next <span>→</span>");
    skipButton.textContent = step.ending ? "Review steps" : "End tutorial";
    backButton.textContent = step.ending ? "Back" : "Back";
  }

  function findTarget(step) {
    if (!step.target) return null;
    return document.querySelector(step.target);
  }

  function closeMobileMenuIfNeeded() {
    const close = document.getElementById("corcon-menu-close");
    const toggle = document.getElementById("corcon-menu-toggle");
    if (window.matchMedia("(max-width: 999px)").matches && toggle?.getAttribute("aria-expanded") === "true") {
      close?.click();
    }
  }

  async function navigateForStep(step) {
    if (step.route && getRoute() !== step.route) {
      closeMobileMenuIfNeeded();
      window.location.hash = step.route;
      await wait(220);
    }
    if (step.target === "#academy-sidebar" && window.matchMedia("(max-width: 999px)").matches) {
      const toggle = document.getElementById("corcon-menu-toggle");
      if (toggle?.getAttribute("aria-expanded") !== "true") toggle?.click();
      await wait(180);
    }
  }

  function clearTarget() {
    if (currentTarget) currentTarget.classList.remove("corcon-tour-target");
    currentTarget = null;
    spotlight.hidden = true;
  }

  function positionSpotlight() {
    if (!currentTarget || !isOpen) return;
    const rect = currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      spotlight.hidden = true;
      return;
    }
    const pad = 7;
    spotlight.hidden = false;
    spotlight.style.top = Math.max(5, rect.top - pad) + "px";
    spotlight.style.left = Math.max(5, rect.left - pad) + "px";
    spotlight.style.width = Math.max(0, Math.min(window.innerWidth - 10, rect.width + pad * 2)) + "px";
    spotlight.style.height = Math.max(0, Math.min(window.innerHeight - 10, rect.height + pad * 2)) + "px";
  }

  async function showStep(index) {
    if (!steps[index] || busy) return;
    busy = true;
    currentIndex = index;
    overlay.classList.remove("is-open");
    document.body.classList.remove("corcon-tour-open");
    clearTarget();

    const step = steps[index];
    await navigateForStep(step);
    const target = findTarget(step);
    if (target) {
      target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center", inline: "nearest" });
      await wait(220);
      currentTarget = target;
      currentTarget.classList.add("corcon-tour-target");
    }

    setCopy(step, index);
    overlay.classList.toggle("is-ending", Boolean(step.ending));
    overlay.inert = false;
    overlay.setAttribute("aria-hidden", "false");
    overlay.classList.add("is-open");
    document.body.classList.add("corcon-tour-open");
    isOpen = true;
    positionSpotlight();
    busy = false;
    nextButton.focus({ preventScroll: true });
  }

  async function finishTutorial() {
    if (busy) return;
    busy = true;
    closeMobileMenuIfNeeded();
    await saveCompletion();
    isOpen = false;
    overlay.classList.remove("is-open", "is-ending");
    overlay.setAttribute("aria-hidden", "true");
    overlay.inert = true;
    document.body.classList.remove("corcon-tour-open");
    clearTarget();
    if (originalRoute && getRoute() !== originalRoute) {
      window.location.hash = originalRoute;
    }
    returnFocus?.focus?.({ preventScroll: true });
    busy = false;
  }

  async function next() {
    if (busy) return;
    if (currentIndex >= steps.length - 1) {
      await finishTutorial();
      return;
    }
    await showStep(currentIndex + 1);
  }

  async function previous() {
    if (busy || currentIndex <= 0) return;
    await showStep(currentIndex - 1);
  }

  async function startTutorial(automatic) {
    if (busy || isOpen) return;
    returnFocus = document.activeElement || launchButton;
    originalRoute = getRoute();
    if (automatic) originalRoute = "dashboard";
    await showStep(0);
  }

  function endEarly() {
    if (!isOpen || busy) return;
    finishTutorial();
  }

  function onKeydown(event) {
    if (!isOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      endEarly();
      return;
    }
    if (event.key === "ArrowRight" && event.target === document.body) {
      event.preventDefault();
      next();
      return;
    }
    if (event.key === "ArrowLeft" && event.target === document.body) {
      event.preventDefault();
      previous();
      return;
    }
    if (event.key === "Tab") {
      const focusable = Array.from(card.querySelectorAll("button:not(:disabled)"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  launchButton.addEventListener("click", () => startTutorial(false));
  nextButton.addEventListener("click", next);
  backButton.addEventListener("click", previous);
  skipButton.addEventListener("click", () => {
    if (steps[currentIndex]?.ending) {
      showStep(0);
      return;
    }
    endEarly();
  });
  closeButton.addEventListener("click", endEarly);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) endEarly();
  });
  document.addEventListener("keydown", onKeydown);
  window.addEventListener("resize", positionSpotlight, { passive: true });
  window.addEventListener("scroll", positionSpotlight, { passive: true, capture: true });

  document.addEventListener("corcon:academy-ready", () => {
    window.setTimeout(async () => {
      const user = await readAccount();
      if (!user || isCompleted(user)) return;
      await startTutorial(true);
    }, 650);
  }, { once: true });

  window.CorConTutorial = Object.freeze({
    start: () => startTutorial(false),
    end: finishTutorial,
    getCurrentStep: () => currentIndex + 1,
    getTotalSteps: () => steps.length - 1
  });
})();