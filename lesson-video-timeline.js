
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Dynamic Interactive Video Timeline
 * Version: 1.5.0
 *
 * Supports dynamically discovered curriculum lessons.
 * Preserves checkpoint navigation, saved-answer review,
 * YouTube seeking, and existing progress data.
 */

(() => {
  const MODULE_ID = "pnra-video-timeline";

  if (window.AcademyVideoTimeline &&
      window.AcademyVideoTimeline.version === "1.5.0") {
    return;
  }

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

  const STYLE_ID = "pnra-video-timeline-styles";

  let refreshQueued = false;

  function getAcademyAPI() {
    return window.AcademyLessonVideos || null;
  }

  function getLessonIds(workspace) {
    const ids = [];

    function add(id) {
      if (typeof id === "string" && id.trim() && !ids.includes(id)) {
        ids.push(id);
      }
    }

    // Always prioritize the lesson currently being viewed.
    add(workspace?.dataset?.lessonId);

    // Discover lessons through the lesson experience module.
    const experience = window.AcademyLessonExperience;

    if (experience &&
        typeof experience.getCurriculumLessons === "function") {
      try {
        experience.getCurriculumLessons().forEach(lesson => {
          add(lesson.id);
        });
      } catch (error) {
        console.warn("Could not discover lesson experience lessons.", error);
      }
    }

    // Discover lessons directly from the curriculum.
    const curriculum = window.CurriculumModule;

    if (curriculum &&
        typeof curriculum.getCourses === "function") {
      try {
        curriculum.getCourses().forEach(course => {
          (course.modules || []).forEach(module => {
            (module.lessons || []).forEach(lesson => {
              add(lesson.id);
            });
          });
        });
      } catch (error) {
        console.warn("Could not discover curriculum lessons.", error);
      }
    }

    // Retain compatibility with the original lesson collection.
    LEGACY_LESSON_IDS.forEach(add);

    return ids;
  }

  function getCurrentYouTubeId(workspace) {
    const iframe = workspace.querySelector(
      ".pnra-video-frame iframe"
    );

    if (!iframe || !iframe.src) return null;

    try {
      const url = new URL(iframe.src);
      const parts = url.pathname.split("/").filter(Boolean);
      const embedIndex = parts.indexOf("embed");

      if (embedIndex !== -1 && parts[embedIndex + 1]) {
        return parts[embedIndex + 1];
      }

      return url.searchParams.get("v");
    } catch {
      const match = iframe.src.match(
        /(?:youtube\.com\/embed\/|youtube-nocookie\.com\/embed\/)([^?&/]+)/
      );

      return match ? match[1] : null;
    }
  }

  function findVideoContext(workspace, api) {
    const youtubeId = getCurrentYouTubeId(workspace);

    if (!youtubeId) return null;

    const lessonIds = getLessonIds(workspace);

    for (const lessonId of lessonIds) {
      const videos = api.getLessonVideos(lessonId) || [];

      for (const video of videos) {
        if (video.videoId !== youtubeId || !video.id) {
          continue;
        }

        return {
          lessonId,
          youtubeId,
          videoId: video.id,
          video,
          checkpoints: api.getCheckpoints(video.id) || []
        };
      }
    }

    return null;
  }

  function getDuration(context, api) {
    // Prefer the active YouTube player's true duration. Some course
    // records use descriptive labels such as "49 minutes", which are
    // not reliable enough for timeline positioning.
    const liveDuration = Number(
      api.getCurrentDuration?.(context.videoId) || 0
    );

    if (Number.isFinite(liveDuration) && liveDuration > 0) {
      return liveDuration;
    }

    const progress = api.getProgress?.() || {};
    const saved = progress[context.videoId];

    if (saved && Number(saved.duration) > 0) {
      return Number(saved.duration);
    }

    if (VIDEO_DURATIONS[context.videoId]) {
      return VIDEO_DURATIONS[context.videoId];
    }

    const videoDuration = context.video.duration;

    if (typeof videoDuration === "number" && videoDuration > 0) {
      return videoDuration;
    }

    if (typeof videoDuration === "string") {
      const parts = videoDuration.split(":").map(Number);

      if (parts.length === 2 && parts.every(Number.isFinite)) {
        return parts[0] * 60 + parts[1];
      }

      if (parts.length === 3 && parts.every(Number.isFinite)) {
        return parts[0] * 3600 + parts[1] * 60 + parts[2];
      }

      const hours = videoDuration.match(/(\d+)\s*(?:hours?|hrs?)/i);
      const minutes = videoDuration.match(/(\d+)\s*(?:minutes?|mins?)/i);
      const seconds = videoDuration.match(/(\d+)\s*(?:seconds?|secs?)/i);

      if (hours || minutes || seconds) {
        return (Number(hours?.[1] || 0) * 3600) +
          (Number(minutes?.[1] || 0) * 60) +
          Number(seconds?.[1] || 0);
      }
    }

    // Do not invent a video duration when no reliable value exists.
    return null;
  }

  function getAnswers(api, videoId) {
    const allAnswers = api.getAnswers?.() || {};
    return allAnswers[videoId] || {};
  }

  function sendPlayerCommand(workspace, command, args = []) {
    const iframe = workspace.querySelector(
      ".pnra-video-frame iframe"
    );

    if (!iframe || !iframe.contentWindow) return;

    iframe.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func: command,
        args
      }),
      "*"
    );
  }

  function formatTime(seconds) {
    const value = Math.max(0, Math.floor(seconds));
    const minutes = Math.floor(value / 60);
    const remaining = value % 60;

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  }

  function createStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      .pnra-dynamic-timeline {
        margin: 18px 0;
        padding: 16px;
        background: #f8f3e9;
        border: 1px solid #dfd2bd;
        border-radius: 12px;
        color: #3b2925;
      }

      .pnra-dynamic-timeline-title {
        font-family: Georgia, serif;
        font-weight: 700;
        margin-bottom: 14px;
      }

      .pnra-dynamic-timeline-track {
        position: relative;
        height: 12px;
        margin: 25px 8px 18px;
        background: #ded4c6;
        border-radius: 20px;
      }

      .pnra-dynamic-timeline-marker {
        position: absolute;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 23px;
        height: 23px;
        padding: 0;
        border: 3px solid #fffaf1;
        border-radius: 50%;
        background: #790d19;
        cursor: pointer;
        box-shadow: 0 1px 4px rgba(0,0,0,.2);
      }

      .pnra-dynamic-timeline-marker:hover,
      .pnra-dynamic-timeline-marker:focus-visible {
        outline: 3px solid #b98b58;
        outline-offset: 3px;
      }

      .pnra-dynamic-timeline-marker.is-complete {
        background: #416b50;
      }

      .pnra-dynamic-timeline-marker.is-incomplete {
        background: #9a5d28;
      }

      .pnra-dynamic-timeline-marker.is-written {
        border-radius: 5px;
        transform: translate(-50%, -50%) rotate(45deg);
      }

      .pnra-dynamic-timeline-labels {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: #76675b;
      }

      .pnra-dynamic-timeline-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        margin-top: 14px;
        font-size: 12px;
        color: #65574d;
      }

      .pnra-dynamic-timeline-legend span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      .pnra-dynamic-timeline-dot {
        display: inline-block;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #790d19;
      }

      .pnra-dynamic-timeline-dot.complete {
        background: #416b50;
      }

      .pnra-dynamic-timeline-dot.incomplete {
        background: #9a5d28;
      }

      .pnra-dynamic-timeline-review {
        margin-top: 14px;
        padding: 14px;
        background: #fffaf1;
        border: 1px solid #dfd2bd;
        border-radius: 9px;
      }

      .pnra-dynamic-timeline-review button {
        margin: 8px 8px 0 0;
        padding: 8px 13px;
        border: 0;
        border-radius: 6px;
        background: #790d19;
        color: white;
        cursor: pointer;
      }

      .pnra-dynamic-timeline-message {
        margin-top: 12px;
        font-size: 13px;
        color: #65574d;
      }
    `;

    document.head.appendChild(style);
  }

  function renderReview(workspace, checkpoint, answer, context, api) {
    const timeline = workspace.querySelector(
      ".pnra-dynamic-timeline"
    );

    if (!timeline) return;

    let review = timeline.querySelector(
      ".pnra-dynamic-timeline-review"
    );

    if (!review) {
      review = document.createElement("div");
      review.className = "pnra-dynamic-timeline-review";
      timeline.appendChild(review);
    }

    const response = answer.response ??
      answer.answer ??
      answer.selectedAnswer ??
      "Response recorded.";

    const explanation = checkpoint.explanation || "";

    review.replaceChildren();

    const heading = document.createElement("strong");
    heading.textContent = "Checkpoint review";

    const question = document.createElement("p");
    question.textContent = checkpoint.question || "Checkpoint";

    const responseLabel = document.createElement("strong");
    responseLabel.textContent = "Your saved response";

    const responseText = document.createElement("p");
    responseText.textContent = typeof response === "string"
      ? response
      : JSON.stringify(response);

    review.append(heading, question, responseLabel, responseText);

    if (explanation) {
      const explanationText = document.createElement("p");
      explanationText.textContent = explanation;
      review.appendChild(explanationText);
    }

    const jump = document.createElement("button");
    jump.textContent = `Jump to ${formatTime(checkpoint.time)}`;
    jump.addEventListener("click", () => {
      review.remove();

      if (api.jumpToTimestamp?.(context.videoId, checkpoint.time)) {
        return;
      }

      sendPlayerCommand(workspace, "pauseVideo");
      sendPlayerCommand(workspace, "seekTo", [checkpoint.time, true]);

      window.setTimeout(() => {
        sendPlayerCommand(workspace, "playVideo");
      }, 350);
    });

    const resume = document.createElement("button");
    resume.textContent = "Resume video";
    resume.addEventListener("click", () => {
      review.remove();
      sendPlayerCommand(workspace, "playVideo");
    });

    const close = document.createElement("button");
    close.textContent = "Close review";
    close.addEventListener("click", () => review.remove());

    review.append(jump, resume, close);
  }

  function handleMarkerClick(workspace, checkpoint, context, api) {
    const answers = getAnswers(api, context.videoId);
    const answer = answers[checkpoint.id];

    if (answer) {
      renderReview(
        workspace,
        checkpoint,
        answer,
        context,
        api
      );
      return;
    }

    // Ask the video engine to display this exact checkpoint. This
    // avoids stopping at an earlier unanswered checkpoint when a learner
    // selects a later marker on the timeline.
    if (typeof api.jumpToCheckpoint === "function" &&
        api.jumpToCheckpoint(context.videoId, checkpoint.id)) {
      return;
    }

    const timeline = workspace.querySelector(
      ".pnra-dynamic-timeline"
    );

    const message = timeline?.querySelector(
      ".pnra-dynamic-timeline-message"
    );

    if (message) {
      message.textContent =
        `Jumping to checkpoint at ${formatTime(checkpoint.time)}...`;
    }

    sendPlayerCommand(workspace, "pauseVideo");
    sendPlayerCommand(workspace, "seekTo", [
      checkpoint.time,
      true
    ]);

    window.setTimeout(() => {
      sendPlayerCommand(workspace, "playVideo");
    }, 350);
  }

  function renderTimeline(workspace, context, api) {
    const duration = getDuration(context, api);

    if (!duration || duration <= 0 || !context.checkpoints.length) {
      return;
    }

    const player = workspace.querySelector(
      ".pnra-video-library.pnra-video-player"
    );

    if (!player) return;

    let timeline = player.querySelector(
      ".pnra-dynamic-timeline"
    );

    if (!timeline) {
      timeline = document.createElement("div");
      timeline.className = "pnra-dynamic-timeline";

      const existingTimeline = player.querySelector(
        ".pnra-checkpoint-timeline"
      );

      if (existingTimeline) {
        existingTimeline.insertAdjacentElement("afterend", timeline);
      } else {
        player.appendChild(timeline);
      }
    }

    const answers = getAnswers(api, context.videoId);

    const signature = JSON.stringify({
      videoId: context.videoId,
      duration,
      checkpoints: context.checkpoints.map(checkpoint => ({
        id: checkpoint.id,
        time: checkpoint.time,
        answered: Boolean(answers[checkpoint.id])
      }))
    });

    if (timeline.dataset.signature === signature) return;

    timeline.dataset.signature = signature;
    timeline.replaceChildren();

    const title = document.createElement("div");
    title.className = "pnra-dynamic-timeline-title";
    title.textContent = "Interactive video timeline";

    const track = document.createElement("div");
    track.className = "pnra-dynamic-timeline-track";

    context.checkpoints.forEach(checkpoint => {
      if (typeof checkpoint.time !== "number" ||
          checkpoint.time < 0 ||
          checkpoint.time > duration) {
        return;
      }

      const marker = document.createElement("button");
      const answer = answers[checkpoint.id];
      const isWritten =
        checkpoint.type === "written" ||
        checkpoint.type === "free-response" ||
        checkpoint.type === "text";

      marker.type = "button";
      marker.className = "pnra-dynamic-timeline-marker";
      marker.classList.add(answer ? "is-complete" : "is-incomplete");

      if (isWritten) {
        marker.classList.add("is-written");
      }

      marker.style.left =
        `${(checkpoint.time / duration) * 100}%`;

      marker.title =
        `${formatTime(checkpoint.time)}: ${checkpoint.question || "Checkpoint"}`;

      marker.setAttribute(
        "aria-label",
        `Checkpoint at ${formatTime(checkpoint.time)}, ${answer ? "completed" : "incomplete"}`
      );

      marker.addEventListener("click", () => {
        handleMarkerClick(
          workspace,
          checkpoint,
          context,
          api
        );
      });

      track.appendChild(marker);
    });

    const labels = document.createElement("div");
    labels.className = "pnra-dynamic-timeline-labels";

    const start = document.createElement("span");
    start.textContent = "0:00";

    const end = document.createElement("span");
    end.textContent = formatTime(duration);

    labels.append(start, end);

    const legend = document.createElement("div");
    legend.className = "pnra-dynamic-timeline-legend";

    legend.innerHTML = `
      <span><i class="pnra-dynamic-timeline-dot"></i> Upcoming checkpoint</span>
      <span><i class="pnra-dynamic-timeline-dot complete"></i> Completed checkpoint</span>
      <span><i class="pnra-dynamic-timeline-dot incomplete"></i> Incomplete checkpoint</span>
      <span>◆ Written response</span>
    `;

    const message = document.createElement("div");
    message.className = "pnra-dynamic-timeline-message";
    message.textContent =
      "Completed markers open your saved response and a jump option. Incomplete markers jump to the question in the video.";

    timeline.append(title, track, labels, legend, message);
  }

  function enhanceWorkspace(workspace) {
    const api = getAcademyAPI();

    if (!api) return;

    const iframe = workspace.querySelector(
      ".pnra-video-frame iframe"
    );

    if (!iframe) return;

    const context = findVideoContext(workspace, api);

    if (!context) return;

    createStyles();
    renderTimeline(workspace, context, api);
  }

  function refresh() {
    document.querySelectorAll(
      ".pnra-video-library.pnra-video-player"
    ).forEach(player => {
      const workspace = player.closest(".lesson-workspace");

      if (workspace) {
        enhanceWorkspace(workspace);
      }
    });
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

    if (window.MutationObserver) {
      const observer = new MutationObserver(queueRefresh);

      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["src"]
      });
    }

    console.info(
      `[${MODULE_ID}] Dynamic video timeline initialized.`
    );
  }

  window.AcademyVideoTimeline = {
    initialize,
    refresh,
    version: "1.5.0"
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
