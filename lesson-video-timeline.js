
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Interactive Video Timeline Extension
 * Version: 1.0.0
 *
 * Adds:
 * - Positioned checkpoint markers
 * - Clickable checkpoint navigation
 * - Completed checkpoint indicators
 * - Saved-response review
 * - Video seeking
 * - Keyboard-accessible controls
 *
 * Designed to extend lesson-videos.js without
 * replacing its existing storage or assessment engine.
 */

(() => {
  const MODULE_ID = "pnra-video-timeline";

  const STYLE_ID = "pnra-video-timeline-styles";

  const VIDEO_DURATIONS = {
    "crash-course-intro": 654,
    "crash-course-research": 651,
    "crash-course-chemical-mind": 614,
    "crash-course-brain": 754,
    "crash-course-perception": 646
  };

  let observer = null;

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
    const total = Math.max(0, Math.floor(seconds || 0));
    const minutes = Math.floor(total / 60);
    const remainder = total % 60;

    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function getAcademyAPI() {
    return window.AcademyLessonVideos || null;
  }

  function getCurrentVideoId(workspace) {
    const iframe = workspace.querySelector(
      ".pnra-video-frame iframe"
    );

    if (!iframe) return null;

    const source = iframe.getAttribute("src") || "";

    const match = source.match(/youtube(?:-nocookie)?\.com\/embed\/([^?&/]+)/);

    return match ? match[1] : null;
  }

  function getDuration(videoId, api) {
    const saved = api.getProgress()[videoId];

    if (saved && Number(saved.duration) > 0) {
      return Number(saved.duration);
    }

    return VIDEO_DURATIONS[videoId] || 0;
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
      "https://www.youtube.com"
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
      [checkpoint.time, true]
    );

    if (sent) {
      sendPlayerCommand(workspace, "playVideo");
    }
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
        z-index: 2;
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

      .pnra-timeline-marker.is-current {
        border-color: #4e0000;
        background: #4e0000;
        color: #fffdf8;
        box-shadow: 0 0 0 5px rgba(78,0,0,.13);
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

  function renderReview(workspace, videoId, checkpoint, answer) {
    const area = workspace.querySelector(".pnra-checkpoint-area");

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

    const answers = api.getAnswers()[videoId] || {};
    const savedAnswer = answers[checkpoint.id];

    if (savedAnswer) {
      renderReview(
        workspace,
        videoId,
        checkpoint,
        savedAnswer
      );

      return;
    }

    const area = workspace.querySelector(".pnra-checkpoint-area");

    if (area) {
      area.innerHTML = `
        <div class="pnra-video-empty">
          Jumping to ${formatTime(checkpoint.time)}.
          The checkpoint will appear when the video reaches its timestamp.
        </div>
      `;
    }

    seekToCheckpoint(workspace, checkpoint);
  }

  function renderTimeline(workspace, videoId) {
    const api = getAcademyAPI();

    if (!api) return;

    const timeline = workspace.querySelector(
      ".pnra-checkpoint-timeline"
    );

    if (!timeline) return;

    const checkpoints = api.getCheckpoints(videoId);

    if (!checkpoints || !checkpoints.length) return;

    const duration = getDuration(videoId, api);

    if (!duration) return;

    const answers = api.getAnswers()[videoId] || {};

    const shell = document.createElement("div");
    shell.className = "pnra-timeline-shell";

    const rail = document.createElement("div");
    rail.className = "pnra-timeline-rail";
    rail.setAttribute("role", "group");
    rail.setAttribute("aria-label", "Interactive video checkpoint timeline");

    checkpoints.forEach((checkpoint, index) => {
      const button = document.createElement("button");

      const isComplete = Boolean(answers[checkpoint.id]);

      button.type = "button";
      button.className = "pnra-timeline-marker";

      if (isComplete) {
        button.classList.add("is-complete");
      }

      if (checkpoint.type === "written-response") {
        button.classList.add("is-written");
      }

      const percentage = Math.max(
        0,
        Math.min(100, checkpoint.time / duration * 100)
      );

      button.style.left = percentage + "%";

      button.textContent = isComplete
        ? "✓"
        : String(index + 1);

      button.setAttribute(
        "aria-label",
        `Checkpoint ${index + 1}: ${checkpoint.title}, at ${formatTime(checkpoint.time)}${isComplete ? ", completed, review response" : ", not completed, jump to checkpoint"}`
      );

      button.title =
        `${checkpoint.title} · ${formatTime(checkpoint.time)}`;

      button.addEventListener("click", () => {
        handleMarkerClick(
          workspace,
          videoId,
          checkpoint
        );
      });

      rail.appendChild(button);
    });

    const labels = document.createElement("div");
    labels.className = "pnra-timeline-labels";

    labels.innerHTML = `
      <span>0:00</span>
      <span>${formatTime(duration)}</span>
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

    const description = document.createElement("p");
    description.className = "pnra-video-status";
    description.textContent =
      "Select any marker to jump to an upcoming checkpoint or review a completed response.";

    shell.append(
      description,
      rail,
      labels,
      legend
    );

    timeline.replaceChildren(shell);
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

    const videoId = getCurrentVideoId(workspace);

    if (!videoId) return;

    const timeline = workspace.querySelector(
      ".pnra-checkpoint-timeline"
    );

    if (!timeline) return;

    if (timeline.dataset.timelineEnhanced === "true") {
      return;
    }

    renderTimeline(workspace, videoId);
  }

  function refresh() {
    document.querySelectorAll(
      ".pnra-video-library.pnra-video-player"
    ).forEach(enhanceWorkspace);
  }

  function initialize() {
    createStyles();

    refresh();

    observer = new MutationObserver(() => {
      refresh();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    window.AcademyVideoTimeline = {
      refresh,
      version: "1.0.0"
    };

    console.info(`[${MODULE_ID}] Timeline extension initialized.`);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
