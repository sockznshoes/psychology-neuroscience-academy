
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Interactive Video Timeline Extension
 * Version: 2.0.0
 *
 * Curriculum-wide dynamic checkpoint navigation.
 *
 * FEATURES
 * - Dynamically discovers curriculum lesson IDs
 * - Prioritizes the currently open lesson
 * - Maps YouTube IDs to Academy video IDs
 * - Clickable checkpoint navigation
 * - Saved-response review
 * - Completed checkpoint indicators
 * - Written-response indicators
 * - Responsive timeline
 * - Dynamic video duration detection
 * - Backward compatibility with existing lessons
 */

(() => {
  const MODULE_ID = "pnra-video-timeline";
  const STYLE_ID = "pnra-video-timeline-styles";

  const LEGACY_LESSON_IDS = [
    "origins",
    "physiology",
    "scientific-method",
    "structuralism-functionalism",
    "behaviorism",
    "gestalt-psychoanalytic-humanistic",
    "cognitive-revolution",
    "modern-perspectives",
    "levels-analysis",
    "ethics-replication"
  ];

  const VIDEO_DURATIONS = {
    "crash-course-intro": 654,
    "crash-course-research": 651,
    "crash-course-chemical-mind": 614,
    "crash-course-brain": 754,
    "crash-course-perception": 646
  };

  let observer = null;
  let refreshQueued = false;

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function formatTime(seconds) {
    const total = Math.max(0, Math.floor(Number(seconds) || 0));
    const minutes = Math.floor(total / 60);
    const remainder = total % 60;

    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function getAcademyAPI() {
    return window.AcademyLessonVideos || null;
  }

  /*
   * Read the duration from metadata such as:
   * "10:54", "49 minutes", or "71 min".
   */
  function parseDuration(value) {
    if (typeof value === "number" && value > 0) {
      return value;
    }

    if (!value) return 0;

    const text = String(value).trim();

    const clockMatch = text.match(
      /^(\d+):(\d{1,2})(?::(\d{1,2}))?$/
    );

    if (clockMatch) {
      if (clockMatch[3] !== undefined) {
        return (
          Number(clockMatch[1]) * 3600 +
          Number(clockMatch[2]) * 60 +
          Number(clockMatch[3])
        );
      }

      return (
        Number(clockMatch[1]) * 60 +
        Number(clockMatch[2])
      );
    }

    const minuteMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:minutes|min)\b/i);

    if (minuteMatch) {
      return Math.round(Number(minuteMatch[1]) * 60);
    }

    const hourMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:hours|hour|hr)\b/i);

    if (hourMatch) {
      return Math.round(Number(hourMatch[1]) * 3600);
    }

    return 0;
  }

  function getCurrentYouTubeId(workspace) {
    const iframe = workspace.querySelector(
      ".pnra-video-frame iframe"
    );

    if (!iframe) return null;

    const source = iframe.getAttribute("src") || "";

    const match = source.match(
      /youtube(?:-nocookie)?\.com\/embed\/([^?&/]+)/
    );

    return match ? match[1] : null;
  }

  /*
   * DYNAMIC CURRICULUM DISCOVERY
   *
   * Sources:
   * 1. The current lesson workspace.
   * 2. AcademyLessonExperience curriculum data.
   * 3. CurriculumModule course data.
   * 4. Legacy lesson IDs as a compatibility fallback.
   */

  function getCurriculumLessonIds(workspace) {
    const ids = [];
    const seen = new Set();

    function add(id) {
      if (!id || typeof id !== "string" || seen.has(id)) {
        return;
      }

      seen.add(id);
      ids.push(id);
    }

    // Always prioritize the lesson currently being viewed.
    if (workspace && workspace.dataset.lessonId) {
      add(workspace.dataset.lessonId);
    }

    // Discover lessons through the lesson experience module.
    const experience = window.AcademyLessonExperience;

    if (
      experience &&
      typeof experience.getCurriculumLessons === "function"
    ) {
      try {
        const lessons = experience.getCurriculumLessons();

        if (Array.isArray(lessons)) {
          lessons.forEach(lesson => add(lesson.id));
        }
      } catch (error) {
        console.warn(
          `[${MODULE_ID}] Lesson experience discovery failed`,
          error
        );
      }
    }

    // Discover lessons directly through the curriculum module.
    const curriculum = window.CurriculumModule;

    if (
      curriculum &&
      typeof curriculum.getCourses === "function"
    ) {
      try {
        const courses = curriculum.getCourses();

        if (Array.isArray(courses)) {
          courses.forEach(course => {
            (course.modules || []).forEach(module => {
              (module.lessons || []).forEach(lesson => {
                add(lesson.id);
              });
            });
          });
        }
      } catch (error) {
        console.warn(
          `[${MODULE_ID}] Curriculum discovery failed`,
          error
        );
      }
    }

    // Discover lesson IDs already present in the page.
    document.querySelectorAll(
      ".lesson-workspace[data-lesson-id]"
    ).forEach(item => {
      add(item.dataset.lessonId);
    });

    // Preserve compatibility with the original ten lessons.
    LEGACY_LESSON_IDS.forEach(add);

    return ids;
  }

  /*
   * IMPORTANT:
   * A YouTube ID is not the Academy video ID.
   *
   * Resolve the current YouTube ID against the current lesson
   * first, then search the remaining curriculum.
   */

  function findVideoContext(workspace, api) {
    const youtubeId = getCurrentYouTubeId(workspace);

    if (!youtubeId) return null;

    const lessonIds = getCurriculumLessonIds(workspace);

    for (const lessonId of lessonIds) {
      const videos = api.getLessonVideos(lessonId);

      if (!Array.isArray(videos)) continue;

      for (const video of videos) {
        if (video.videoId !== youtubeId) continue;
        if (!video.id) continue;

        const checkpoints = api.getCheckpoints(video.id);

        if (!Array.isArray(checkpoints) || !checkpoints.length) {
          continue;
        }

        return {
          lessonId,
          youtubeId,
          videoId: video.id,
          video,
          checkpoints
        };
      }
    }

    return null;
  }

  function getDuration(context, api) {
    const progress = api.getProgress() || {};
    const saved = progress[context.videoId];

    if (saved && Number(saved.duration) > 0) {
      return Number(saved.duration);
    }

    if (VIDEO_DURATIONS[context.videoId]) {
      return VIDEO_DURATIONS[context.videoId];
    }

    const metadataDuration = parseDuration(
      context.video.duration
    );

    if (metadataDuration > 0) {
      return metadataDuration;
    }

    /*
     * A temporary scale allows a timeline to render when
     * checkpoints exist but the full duration is unknown.
     *
     * It is explicitly labeled approximate.
     */
    const latestCheckpoint = Math.max(
      ...context.checkpoints.map(item => Number(item.time) || 0)
    );

    return latestCheckpoint > 0
      ? latestCheckpoint + 60
      : 0;
  }

  function isApproximateDuration(context, api) {
    const progress = api.getProgress() || {};
    const saved = progress[context.videoId];

    return !(
      (saved && Number(saved.duration) > 0) ||
      VIDEO_DURATIONS[context.videoId] ||
      parseDuration(context.video.duration)
    );
  }

  function sendPlayerCommand(workspace, command, args = []) {
    const iframe = workspace.querySelector(
      ".pnra-video-frame iframe"
    );

    if (!iframe || !iframe.contentWindow) {
      return false;
    }

    iframe.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func: command,
        args
      }),
      "*"
    );

    return true;
  }

  function pauseVideo(workspace) {
    sendPlayerCommand(workspace, "pauseVideo");
  }

  function resumeVideo(workspace) {
    sendPlayerCommand(workspace, "playVideo");
  }

  function seekToCheckpoint(workspace, checkpoint) {
    const sent = sendPlayerCommand(
      workspace,
      "seekTo",
      [Number(checkpoint.time), true]
    );

    if (!sent) return;

    window.setTimeout(() => {
      sendPlayerCommand(workspace, "playVideo");
    }, 350);
  }

  function createStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      .pnra-timeline-shell {
        display: grid;
        gap: 12px;
        padding: 18px;
        border: 1px solid #ded3c3;
        border-radius: 11px;
        background: #fffdf8;
      }

      .pnra-timeline-rail {
        position: relative;
        height: 42px;
        margin: 8px 9px 22px;
        border-bottom: 5px solid #e5dacb;
        isolation: isolate;
      }

      .pnra-timeline-marker {
        position: absolute;
        top: 50%;
        display: grid;
        width: 34px;
        height: 34px;
        padding: 0;
        place-items: center;
        transform: translate(-50%, -50%);
        border: 2px solid #a99a86;
        border-radius: 50%;
        background: #fffdf8;
        color: #4e0000;
        cursor: pointer;
        font: inherit;
        font-size: .78rem;
        font-weight: 700;
        transition:
          background .15s ease,
          border-color .15s ease,
          transform .15s ease;
        z-index: 5;
        pointer-events: auto;
        touch-action: manipulation;
      }

      .pnra-timeline-marker:hover,
      .pnra-timeline-marker:focus-visible {
        border-color: #4e0000;
        outline: 3px solid rgba(78,0,0,.15);
        transform: translate(-50%, -50%) scale(1.12);
      }

      .pnra-timeline-marker.is-complete {
        border-color: #668363;
        background: #eaf1e6;
        color: #355333;
      }

      .pnra-timeline-marker.is-written::after {
        content: "W";
        position: absolute;
        right: -5px;
        bottom: -7px;
        display: grid;
        width: 15px;
        height: 15px;
        place-items: center;
        border: 1px solid #cbbda9;
        border-radius: 50%;
        background: #f1e9dc;
        color: #4e0000;
        font-size: 9px;
      }

      .pnra-timeline-labels {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        color: #766b5e;
        font-size: .76rem;
      }

      .pnra-timeline-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        color: #62584d;
        font-size: .8rem;
      }

      .pnra-timeline-legend span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      .pnra-legend-dot {
        width: 10px;
        height: 10px;
        border: 1px solid #a99a86;
        border-radius: 50%;
        background: #fffdf8;
      }

      .pnra-legend-dot.complete {
        border-color: #668363;
        background: #eaf1e6;
      }

      .pnra-legend-dot.written {
        border-color: #cbbda9;
        background: #f1e9dc;
      }

      .pnra-timeline-review {
        display: grid;
        gap: 12px;
        padding: 19px;
        border: 1px solid #cbbda9;
        border-radius: 10px;
        background: #f5f0e6;
      }

      .pnra-timeline-review h4 {
        margin: 0;
        color: #4e0000;
        font-family: Georgia, serif;
      }

      .pnra-timeline-review p {
        margin: 0;
        color: #40372e;
        line-height: 1.65;
        overflow-wrap: anywhere;
      }

      .pnra-timeline-review-answer {
        display: grid;
        gap: 7px;
        padding: 12px;
        border: 1px solid #ded3c3;
        border-radius: 8px;
        background: #fffdf8;
      }

      .pnra-timeline-review-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 9px;
      }

      .pnra-timeline-review button {
        padding: 10px 14px;
        border: 1px solid #4e0000;
        border-radius: 7px;
        background: #4e0000;
        color: #fffdf8;
        cursor: pointer;
        font: inherit;
      }

      .pnra-timeline-review button.secondary {
        background: #fffdf8;
        color: #4e0000;
      }

      .pnra-timeline-marker:focus-visible,
      .pnra-timeline-review button:focus-visible {
        outline: 3px solid rgba(78,0,0,.25);
        outline-offset: 3px;
      }

      @media(max-width:600px) {
        .pnra-timeline-shell {
          padding: 12px;
        }

        .pnra-timeline-marker {
          width: 29px;
          height: 29px;
          font-size: .7rem;
        }

        .pnra-timeline-rail {
          margin-left: 5px;
          margin-right: 5px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function renderReview(workspace, checkpoint, answer) {
    const area = workspace.querySelector(
      ".pnra-checkpoint-area"
    );

    if (!area) return;

    pauseVideo(workspace);

    const box = document.createElement("section");
    box.className = "pnra-timeline-review";

    const correctLabel = answer.type === "multiple-choice"
      ? answer.correct
        ? "Correct"
        : "Incorrect"
      : "Written response saved";

    box.innerHTML = `
      <span class="pnra-video-tag">CHECKPOINT REVIEW</span>

      <p class="pnra-video-status">
        ${formatTime(checkpoint.time)}
      </p>

      <h4>${escapeHTML(checkpoint.title)}</h4>

      <p><strong>${escapeHTML(checkpoint.question)}</strong></p>

      <div class="pnra-timeline-review-answer">
        <p><strong>Your saved response</strong></p>
        <p>${escapeHTML(answer.answer)}</p>
        <p><strong>Result:</strong> ${correctLabel}</p>
      </div>

      <div class="pnra-timeline-review-answer">
        <p><strong>Explanation</strong></p>
        <p>${escapeHTML(checkpoint.explanation)}</p>
      </div>

      <div class="pnra-timeline-review-actions">
        <button type="button" data-timeline-resume>
          Resume video
        </button>

        <button type="button"
          class="secondary"
          data-timeline-close>
          Close review
        </button>
      </div>
    `;

    area.replaceChildren(box);

    box.querySelector("[data-timeline-resume]")
      .addEventListener("click", () => {
        box.remove();
        resumeVideo(workspace);
      });

    box.querySelector("[data-timeline-close]")
      .addEventListener("click", () => {
        box.remove();
      });

    box.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }

  function handleMarkerClick(workspace, videoId, checkpoint) {
    const api = getAcademyAPI();

    if (!api) return;

    const allAnswers = api.getAnswers() || {};
    const answers = allAnswers[videoId] || {};
    const savedAnswer = answers[checkpoint.id];

    if (savedAnswer) {
      renderReview(workspace, checkpoint, savedAnswer);
      return;
    }

    const area = workspace.querySelector(
      ".pnra-checkpoint-area"
    );

    if (area) {
      area.innerHTML = `
        <div class="pnra-video-empty">
          Jumping to ${formatTime(checkpoint.time)}.
          The checkpoint will appear when the video reaches its timestamp.
        </div>
      `;
    }

    pauseVideo(workspace);
    seekToCheckpoint(workspace, checkpoint);
  }

  function renderTimeline(workspace, context, timeline) {
    const api = getAcademyAPI();

    if (!api) return;

    const answersByVideo = api.getAnswers() || {};
    const answers = answersByVideo[context.videoId] || {};
    const duration = getDuration(context, api);

    if (!duration) return;

    const approximate = isApproximateDuration(context, api);

    const signature = [
      context.lessonId,
      context.videoId,
      duration,
      ...context.checkpoints.map(checkpoint =>
        `${checkpoint.id}:${Boolean(answers[checkpoint.id])}`
      )
    ].join("|");

    if (
      timeline.dataset.timelineSignature === signature &&
      timeline.querySelector(".pnra-timeline-marker")
    ) {
      return;
    }

    const shell = document.createElement("div");
    shell.className = "pnra-timeline-shell";

    const description = document.createElement("p");
    description.className = "pnra-video-status";
    description.textContent = approximate
      ? "Select a checkpoint to jump to its question or review a completed response. The timeline scale is approximate until the video duration is recorded."
      : "Select a checkpoint to jump to its question or review a completed response.";

    const rail = document.createElement("div");
    rail.className = "pnra-timeline-rail";
    rail.setAttribute("role", "group");
    rail.setAttribute(
      "aria-label",
      "Interactive video checkpoint timeline"
    );

    context.checkpoints.forEach((checkpoint, index) => {
      const button = document.createElement("button");
      const isComplete = Boolean(answers[checkpoint.id]);

      button.type = "button";
      button.className = "pnra-timeline-marker";

      if (isComplete) {
        button.classList.add("is-complete");
      }

      if (
        checkpoint.type === "written-response" ||
        checkpoint.type === "free-response"
      ) {
        button.classList.add("is-written");
      }

      const percentage = Math.max(
        0,
        Math.min(100, Number(checkpoint.time) / duration * 100)
      );

      button.style.left = `${percentage}%`;
      button.textContent = isComplete ? "✓" : String(index + 1);

      button.setAttribute(
        "aria-label",
        `Checkpoint ${index + 1}: ${checkpoint.title}, at ${formatTime(checkpoint.time)}. ${isComplete ? "Completed. Review saved response." : "Not completed. Jump to checkpoint."}`
      );

      button.title =
        `${checkpoint.title} · ${formatTime(checkpoint.time)}`;

      button.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();

        handleMarkerClick(
          workspace,
          context.videoId,
          checkpoint
        );
      });

      rail.appendChild(button);
    });

    const labels = document.createElement("div");
    labels.className = "pnra-timeline-labels";
    labels.innerHTML = `
      <span>0:00</span>
      <span>${formatTime(duration)}${approximate ? " approx." : ""}</span>
    `;

    const legend = document.createElement("div");
    legend.className = "pnra-timeline-legend";
    legend.innerHTML = `
      <span>
        <i class="pnra-legend-dot"></i>
        Not completed
      </span>
      <span>
        <i class="pnra-legend-dot complete"></i>
        Completed
      </span>
      <span>
        <i class="pnra-legend-dot written"></i>
        Written response
      </span>
    `;

    shell.append(
      description,
      rail,
      labels,
      legend
    );

    timeline.replaceChildren(shell);
    timeline.dataset.timelineSignature = signature;
    timeline.dataset.timelineEnhanced = "true";
  }

  function enhanceWorkspace(workspace) {
    if (!workspace || !workspace.isConnected) return;

    const api = getAcademyAPI();

    if (!api) return;

    const iframe = workspace.querySelector(
      ".pnra-video-frame iframe"
    );

    if (!iframe) return;

    const timeline = workspace.querySelector(
      ".pnra-checkpoint-timeline"
    );

    if (!timeline) return;

    const context = findVideoContext(workspace, api);

    if (!context) return;

    renderTimeline(workspace, context, timeline);
  }

  function refresh() {
    document.querySelectorAll(
      ".pnra-video-library.pnra-video-player"
    ).forEach(enhanceWorkspace);
  }

  function queueRefresh() {
    if (refreshQueued) return;

    refreshQueued = true;

    window.requestAnimationFrame(() => {
      refreshQueued = false;
      refresh();
    });
  }

  function initialize() {
    createStyles();
    refresh();

    observer = new MutationObserver(queueRefresh);

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    window.AcademyVideoTimeline = {
      refresh,
      getCurriculumLessonIds,
      findVideoContext,
      version: "2.0.0"
    };

    console.info(
      `[${MODULE_ID}] Curriculum-wide timeline extension initialized.`
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialize,
      { once: true }
    );
  } else {
    initialize();
  }
})();
