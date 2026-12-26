
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Interactive Video Learning Engine
 * Version: 3.0.0
 *
 * Nearpod-inspired student-paced video learning.
 *
 * FEATURES
 * - Embedded YouTube video player
 * - Timed interactive checkpoints
 * - Multiple-choice questions
 * - Written-response questions
 * - Immediate answer feedback
 * - Video progress persistence
 * - Checkpoint answer persistence
 * - Automatic lecture notes
 * - Completion tracking
 * - Lesson-specific video libraries
 * - External academic resource collections
 */

(() => {
  const MODULE_ID = "pnra-interactive-video";

  const PROGRESS_KEY = "pnra_lesson_video_progress_v1";
  const NOTES_KEY = "pnra_lesson_video_notes_v1";
  const ANSWERS_KEY = "pnra_video_checkpoint_answers_v1";

  const LESSONS = {
    origins: "The Origins of Psychological Inquiry",
    physiology: "The Development of Experimental Psychology",
    "scientific-method": "Psychology as a Scientific Discipline",
    "structuralism-functionalism": "Structuralism and Functionalism",
    behaviorism: "Behaviorism and Learning",
    "gestalt-psychoanalytic-humanistic":
      "Gestalt, Psychoanalytic, and Humanistic Psychology",
    "cognitive-revolution": "The Cognitive Revolution",
    "modern-perspectives": "Contemporary Perspectives",
    "levels-analysis": "Levels of Analysis",
    "ethics-replication": "Research Ethics and Replication"
  };

  /*
   * VIDEO LIBRARY
   *
   * videoId must be an individual YouTube video ID.
   * Do not put channel IDs or playlist IDs here.
   */

  const VIDEO_LIBRARY = {
    origins: [
      {
        id: "mit-introduction",
        title: "Introduction to Psychology",
        creator: "MIT OpenCourseWare",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture",
        duration: "49 minutes",
        videoId: "2fbrl6WoIyo",
        description:
          "An academic introduction to psychology and the scientific study of behavior and mental processes.",
        sourceUrl:
          "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
      },
      {
        id: "crash-course-intro",
        title: "Intro to Psychology: Crash Course Psychology #1",
        creator: "Crash Course",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        videoId: "vo4pMVb0R6M",
        description:
          "An introductory overview of psychology and its major questions.",
        sourceUrl:
          "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    physiology: [
      {
        id: "crash-course-chemical-mind",
        title: "The Chemical Mind",
        creator: "Crash Course Psychology",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        description:
          "Explore chemical signaling and its relationship to brain function.",
        externalUrl:
          "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    "scientific-method": [
      {
        id: "mit-research-methods",
        title: "Brain II: Methods of Research",
        creator: "John Gabrieli",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture",
        duration: "71 minutes",
        videoId: "-cK1og4ElKE",
        description:
          "A university lecture introducing methods used in brain and behavioral research.",
        sourceUrl:
          "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
      },
      {
        id: "tim-research-methods",
        title: "Science Practice 2: Research Methods and Design",
        creator: "Tim Steadman",
        source: "Get Psyched",
        level: "AP Psychology",
        type: "Research methods review",
        videoId: "IdxeaNdblvo",
        description:
          "A review of research methods, experimental design, and scientific reasoning.",
        sourceUrl:
          "https://www.getpsychedlearning.com/videos/science-practice-2"
      }
    ],

    "structuralism-functionalism": [
      {
        id: "crash-course-perspectives",
        title: "Introduction to Psychology",
        creator: "Crash Course",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        videoId: "vo4pMVb0R6M",
        description:
          "An introduction to historical psychological perspectives.",
        sourceUrl:
          "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    behaviorism: [
      {
        id: "crash-course-learning",
        title: "Learning and Conditioning",
        creator: "Crash Course",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational collection",
        description:
          "Explore learning, conditioning, and behavioral explanations.",
        externalUrl:
          "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    "gestalt-psychoanalytic-humanistic": [
      {
        id: "ted-psychology",
        title: "TED: Best Talks on Psychology",
        creator: "TED",
        source: "TED",
        level: "Supplemental",
        type: "Research and ideas collection",
        description:
          "A collection of talks exploring psychological research and human behavior.",
        externalUrl:
          "https://www.ted.com/playlists/173/best_ted_talks_on_psychology"
      }
    ],

    "cognitive-revolution": [
      {
        id: "crash-course-memory",
        title: "Memory and Cognition",
        creator: "Crash Course",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational collection",
        description:
          "Explore memory and cognitive processes through introductory psychology resources.",
        externalUrl:
          "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    "modern-perspectives": [
      {
        id: "ted-emotion",
        title: "You Aren't at the Mercy of Your Emotions",
        creator: "Lisa Feldman Barrett",
        source: "TED",
        level: "Supplemental",
        type: "Research-focused talk",
        description:
          "A discussion of emotion, brain processes, and psychological theories.",
        externalUrl:
          "https://www.ted.com/talks/lisa_feldman_barrett_you_aren_t_at_the_mercy_of_your_emotions"
      }
    ],

    "levels-analysis": [
      {
        id: "mit-levels",
        title: "Introduction to Psychology",
        creator: "MIT OpenCourseWare",
        source: "MIT",
        level: "University",
        type: "University lecture",
        duration: "49 minutes",
        videoId: "2fbrl6WoIyo",
        description:
          "A university-level introduction to psychological inquiry.",
        sourceUrl:
          "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
      }
    ],

    "ethics-replication": [
      {
        id: "tim-full-review",
        title: "AP Psychology Full Course Review",
        creator: "Tim Steadman",
        source: "Get Psyched",
        level: "AP Psychology",
        type: "Comprehensive course review",
        videoId: "jQG8XhKgGn4",
        description:
          "A comprehensive AP Psychology review.",
        sourceUrl:
          "https://www.getpsychedlearning.com/videos/full-course-review"
      }
    ]
  };

  /*
   * TIMED CHECKPOINTS
   *
   * Time is measured in seconds.
   *
   * Types:
   * - multiple-choice
   * - written-response
   *
   * Add additional checkpoints after reviewing each video's
   * actual content and timestamps.
   */

  const CHECKPOINTS = {
    "mit-introduction": [
      {
        id: "mit-intro-reflection",
        time: 300,
        type: "written-response",
        title: "Pause and Reflect",
        question:
          "What question about human behavior or mental processes would you most want psychology to investigate?",
        instruction:
          "Write a thoughtful response. Connect your question to something you have learned so far.",
        minimumLength: 15,
        explanation:
          "Psychological inquiry begins with questions that can be investigated systematically."
      }
    ],

    "crash-course-intro": [
      {
        id: "crash-intro-reflection",
        time: 240,
        type: "written-response",
        title: "Concept Reflection",
        question:
          "How would you explain the purpose of psychology to someone who has never studied it?",
        instruction:
          "Use your own words and identify at least one aspect of human behavior or mental processes.",
        minimumLength: 15,
        explanation:
          "A strong explanation recognizes psychology as the scientific study of behavior and mental processes."
      }
    ],

    "mit-research-methods": [
      {
        id: "mit-methods-reflection",
        time: 300,
        type: "written-response",
        title: "Research Reflection",
        question:
          "Why is it important for psychological researchers to use systematic research methods?",
        instruction:
          "Explain your reasoning in your own words.",
        minimumLength: 15,
        explanation:
          "Systematic methods help researchers evaluate evidence, reduce bias, and develop reliable conclusions."
      }
    ],

    "tim-research-methods": [
      {
        id: "tim-methods-reflection",
        time: 180,
        type: "written-response",
        title: "Research Design Reflection",
        question:
          "What is one question you would need to answer before deciding how to investigate a psychological topic?",
        instruction:
          "Think about variables, participants, and how evidence could be collected.",
        minimumLength: 15,
        explanation:
          "Research design requires researchers to consider the question, variables, sample, and appropriate methods."
      }
    ]
  };

  const CHANNEL_LIBRARY = [
    {
      name: "Get Psyched with Tim Steadman",
      description:
        "AP Psychology explanations, unit reviews, and research skills.",
      level: "AP Psychology",
      url: "https://www.youtube.com/@TimSteadman"
    },
    {
      name: "Crash Course Psychology",
      description:
        "A structured introductory psychology video series.",
      level: "Introductory",
      url: "https://thecrashcourse.com/topic/psychology/"
    },
    {
      name: "TED Psychology",
      description:
        "Talks about psychological research, behavior, and the mind.",
      level: "Supplemental",
      url:
        "https://www.ted.com/playlists/173/best_ted_talks_on_psychology"
    },
    {
      name: "MIT OpenCourseWare",
      description:
        "University lectures and academic course materials.",
      level: "University",
      url: "https://ocw.mit.edu/"
    },
    {
      name: "SciShow Psych",
      description:
        "Additional science and psychology explanations.",
      level: "Supplemental",
      url: "https://www.youtube.com/@SciShowPsych"
    }
  ];

  let player = null;
  let activeVideo = null;
  let activePanel = null;
  let progressTimer = null;
  let checkpointTimer = null;
  let apiPromise = null;
  let renderVersion = 0;
  let pendingCheckpoint = null;
  let activeCheckpointIds = new Set();

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn(`[${MODULE_ID}] Storage read failed`, error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`[${MODULE_ID}] Storage write failed`, error);
    }
  }

  function getProgress() {
    return readStorage(PROGRESS_KEY, {});
  }

  function getNotes() {
    return readStorage(NOTES_KEY, {});
  }

  function getAnswers() {
    return readStorage(ANSWERS_KEY, {});
  }

  function getVideoProgress(id) {
    return getProgress()[id] || {
      currentTime: 0,
      duration: 0,
      completed: false,
      watched: false
    };
  }

  function saveProgress(id, values) {
    const all = getProgress();

    all[id] = {
      ...getVideoProgress(id),
      ...values,
      updatedAt: new Date().toISOString()
    };

    writeStorage(PROGRESS_KEY, all);
  }

  function saveAnswer(videoId, checkpointId, answer) {
    const all = getAnswers();

    if (!all[videoId]) all[videoId] = {};

    all[videoId][checkpointId] = {
      ...answer,
      submittedAt: new Date().toISOString()
    };

    writeStorage(ANSWERS_KEY, all);
  }

  function saveNotes(id, value) {
    const all = getNotes();
    all[id] = value;
    writeStorage(NOTES_KEY, all);
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function getLessonVideos(lessonId) {
    return VIDEO_LIBRARY[lessonId] || [];
  }

  function getLessonId(workspace) {
    if (workspace.dataset.lessonId) {
      return workspace.dataset.lessonId;
    }

    const heading = workspace.querySelector(".lesson-header h2");
    if (!heading) return null;

    const title = heading.textContent.trim().toLowerCase();

    return Object.entries(LESSONS).find(
      ([, value]) => value.toLowerCase() === title
    )?.[0] || null;
  }

  function createStyles() {
    if (document.getElementById("pnra-interactive-video-styles")) return;

    const style = document.createElement("style");
    style.id = "pnra-interactive-video-styles";

    style.textContent = `
      .pnra-video-library {
        display: grid;
        gap: 18px;
        margin-top: 18px;
      }

      .pnra-video-heading {
        color: #4e0000;
        font-family: Georgia, serif;
      }

      .pnra-video-intro {
        color: #62584d;
        line-height: 1.65;
      }

      .pnra-video-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit,minmax(245px,1fr));
        gap: 14px;
      }

      .pnra-video-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 17px;
        border: 1px solid #ded3c3;
        border-radius: 12px;
        background: #fffdf8;
      }

      .pnra-video-card h4 {
        margin: 0;
        color: #4e0000;
        line-height: 1.4;
      }

      .pnra-video-card p {
        margin: 0;
        color: #62584d;
        line-height: 1.55;
      }

      .pnra-video-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
      }

      .pnra-video-tag {
        padding: 4px 9px;
        border-radius: 20px;
        background: #f1e9dc;
        color: #4e0000;
        font-size: .75rem;
      }

      .pnra-video-button {
        display: inline-block;
        padding: 10px 15px;
        border: 1px solid #4e0000;
        border-radius: 7px;
        background: #4e0000;
        color: #fffdf8;
        cursor: pointer;
        font: inherit;
        text-align: center;
        text-decoration: none;
      }

      .pnra-video-button:hover {
        background: #390000;
      }

      .pnra-video-player {
        display: grid;
        gap: 17px;
      }

      .pnra-video-frame {
        width: 100%;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        border-radius: 12px;
        background: #171717;
      }

      .pnra-video-frame iframe {
        width: 100%;
        height: 100%;
        border: 0;
      }

      .pnra-video-progress-track {
        height: 9px;
        overflow: hidden;
        border-radius: 20px;
        background: #e4dacb;
      }

      .pnra-video-progress-fill {
        height: 100%;
        width: 0;
        background: #4e0000;
        transition: width .2s;
      }

      .pnra-video-notes {
        width: 100%;
        min-height: 145px;
        box-sizing: border-box;
        padding: 12px;
        resize: vertical;
        border: 1px solid #cbbda9;
        border-radius: 8px;
        background: #fffdf8;
        color: #29231d;
        font: inherit;
        line-height: 1.6;
      }

      .pnra-video-status {
        color: #62584d;
        font-size: .9rem;
      }

      .pnra-video-resource {
        padding: 13px;
        border: 1px solid #ded3c3;
        border-radius: 9px;
        background: #fffdf8;
      }

      .pnra-video-resource a {
        color: #4e0000;
        font-weight: bold;
      }

      .pnra-video-resource p {
        color: #62584d;
      }

      .pnra-checkpoint-overlay {
        padding: 20px;
        border: 1px solid #cbbda9;
        border-radius: 12px;
        background: #f5f0e6;
      }

      .pnra-checkpoint-overlay h4 {
        margin-top: 0;
        color: #4e0000;
      }

      .pnra-checkpoint-question {
        color: #29231d;
        font-size: 1.08rem;
        line-height: 1.6;
      }

      .pnra-checkpoint-option {
        display: block;
        width: 100%;
        margin: 9px 0;
        padding: 12px;
        border: 1px solid #cbbda9;
        border-radius: 8px;
        background: #fffdf8;
        color: #29231d;
        cursor: pointer;
        text-align: left;
        font: inherit;
      }

      .pnra-checkpoint-option:disabled {
        opacity: .7;
        cursor: default;
      }

      .pnra-checkpoint-feedback {
        padding: 12px;
        border-radius: 8px;
        background: #fffdf8;
        line-height: 1.6;
      }

      .pnra-checkpoint-textarea {
        width: 100%;
        min-height: 110px;
        box-sizing: border-box;
        padding: 12px;
        border: 1px solid #cbbda9;
        border-radius: 8px;
        background: #fffdf8;
        font: inherit;
      }

      .pnra-video-empty {
        padding: 20px;
        border: 1px dashed #cbbda9;
        border-radius: 10px;
        background: #fffdf8;
        color: #62584d;
      }

      @media(max-width:650px) {
        .pnra-video-grid {
          grid-template-columns: 1fr;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) {
      return Promise.resolve(window.YT);
    }

    if (apiPromise) return apiPromise;

    apiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        if (typeof previous === "function") previous();
        resolve(window.YT);
      };

      if (!document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      )) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = reject;
        document.head.appendChild(script);
      }
    });

    return apiPromise;
  }

  function stopTimers() {
    if (progressTimer) clearInterval(progressTimer);
    if (checkpointTimer) clearInterval(checkpointTimer);

    progressTimer = null;
    checkpointTimer = null;
  }

  function destroyPlayer() {
    stopTimers();

    if (player) {
      try {
        player.destroy();
      } catch (error) {
        console.warn(`[${MODULE_ID}] Player cleanup failed`, error);
      }
    }

    player = null;
    activeVideo = null;
    activePanel = null;
    pendingCheckpoint = null;
  }

  function renderChannels() {
    return `
      <section>
        <h3 class="pnra-video-heading">Additional Learning Channels</h3>
        <p class="pnra-video-intro">
          Explore additional psychology educators and academic resources.
        </p>

        <div class="pnra-video-grid">
          ${CHANNEL_LIBRARY.map(channel => `
            <article class="pnra-video-resource">
              <h4>${escapeHTML(channel.name)}</h4>
              <p>${escapeHTML(channel.description)}</p>
              <span class="pnra-video-tag">
                ${escapeHTML(channel.level)}
              </span>
              <p>
                <a href="${escapeHTML(channel.url)}"
                   target="_blank"
                   rel="noopener noreferrer">
                  Explore channel or collection
                </a>
              </p>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderCard(video) {
    const progress = getVideoProgress(video.id);
    const percent = progress.duration
      ? Math.min(100, Math.round(
          progress.currentTime / progress.duration * 100
        ))
      : 0;

    return `
      <article class="pnra-video-card">
        <div class="pnra-video-tags">
          <span class="pnra-video-tag">
            ${escapeHTML(video.source)}
          </span>
          <span class="pnra-video-tag">
            ${escapeHTML(video.level)}
          </span>
        </div>

        <h4>${escapeHTML(video.title)}</h4>
        <p>${escapeHTML(video.description)}</p>

        <p class="pnra-video-status">
          ${escapeHTML(video.creator)}
          ${video.duration ? " · " + escapeHTML(video.duration) : ""}
        </p>

        ${
          video.videoId
            ? `<p class="pnra-video-status">
                 ${progress.completed ? "Completed" : percent + "% watched"}
               </p>
               <button class="pnra-video-button"
                 data-open-video="${escapeHTML(video.id)}">
                 ${progress.currentTime > 0 && !progress.completed
                   ? "Resume video"
                   : "Start interactive video"}
               </button>`
            : `<a class="pnra-video-button"
                 href="${escapeHTML(video.externalUrl)}"
                 target="_blank"
                 rel="noopener noreferrer">
                 Open resource
               </a>`
        }
      </article>
    `;
  }

  function renderLibrary(panel, lessonId) {
    destroyPlayer();

    const version = ++renderVersion;
    const videos = getLessonVideos(lessonId);

    const container = document.createElement("div");
    container.className = "pnra-video-library";

    container.innerHTML = `
      <section>
        <h3 class="pnra-video-heading">Interactive Video Lessons</h3>
        <p class="pnra-video-intro">
          Watch the lesson, respond to timed checkpoints, and
          record your notes. Your progress is saved on this device.
        </p>
      </section>

      ${
        videos.length
          ? `<div class="pnra-video-grid">
               ${videos.map(renderCard).join("")}
             </div>`
          : `<div class="pnra-video-empty">
               The video library for this lesson is being developed.
             </div>`
      }

      ${renderChannels()}
    `;

    panel.replaceChildren(container);

    container.querySelectorAll("[data-open-video]").forEach(button => {
      button.addEventListener("click", () => {
        if (version !== renderVersion) return;

        const video = videos.find(
          item => item.id === button.dataset.openVideo
        );

        if (video) renderPlayer(panel, lessonId, video);
      });
    });
  }

  async function renderPlayer(panel, lessonId, video) {
    destroyPlayer();

    const version = ++renderVersion;
    const saved = getVideoProgress(video.id);
    activeVideo = video;
    activePanel = panel;
    activeCheckpointIds = new Set();

    const container = document.createElement("div");
    container.className = "pnra-video-library pnra-video-player";

    const playerId = "pnra-youtube-" + Date.now();

    container.innerHTML = `
      <button class="pnra-video-button pnra-back-button" type="button">
        ← Back to video library
      </button>

      <section>
        <h3 class="pnra-video-heading">
          ${escapeHTML(video.title)}
        </h3>
        <p class="pnra-video-intro">
          ${escapeHTML(video.creator)} · ${escapeHTML(video.level)}
        </p>
      </section>

      <div class="pnra-video-frame">
        <div id="${playerId}"></div>
      </div>

      <section>
        <div class="pnra-video-status pnra-progress-label">
          ${saved.completed ? "Completed" : "Video progress"}
        </div>
        <div class="pnra-video-progress-track">
          <div class="pnra-video-progress-fill"></div>
        </div>
      </section>

      <section>
        <h4 class="pnra-video-heading">Interactive Checkpoints</h4>
        <p class="pnra-video-intro">
          The video will pause when it reaches a checkpoint.
          Complete the activity to continue.
        </p>
        <div class="pnra-checkpoint-area"></div>
      </section>

      <section>
        <h4 class="pnra-video-heading">My Lecture Notes</h4>
        <p class="pnra-video-intro">
          Notes save automatically as you type.
        </p>
        <textarea class="pnra-video-notes"
          placeholder="Write definitions, questions, important findings, examples, and connections..."></textarea>
      </section>

      <section>
        <h4 class="pnra-video-heading">About this resource</h4>
        <p class="pnra-video-intro">
          ${escapeHTML(video.description)}
        </p>
        ${
          video.sourceUrl
            ? `<a href="${escapeHTML(video.sourceUrl)}"
                 target="_blank"
                 rel="noopener noreferrer">
                 Visit original source
               </a>`
            : ""
        }
      </section>
    `;

    panel.replaceChildren(container);

    container.querySelector(".pnra-back-button")
      .addEventListener("click", () => {
        if (version === renderVersion) {
          renderLibrary(panel, lessonId);
        }
      });

    const notes = container.querySelector(".pnra-video-notes");
    notes.value = getNotes()[video.id] || "";

    notes.addEventListener("input", () => {
      saveNotes(video.id, notes.value);
    });

    try {
      const YT = await loadYouTubeAPI();

      if (version !== renderVersion) return;

      player = new YT.Player(playerId, {
        videoId: video.videoId,
        playerVars: {
          start: saved.completed ? 0 : Math.floor(saved.currentTime || 0),
          rel: 0,
          playsinline: 1
        },
        events: {
          onReady: event => {
            if (version !== renderVersion) return;

            if (saved.currentTime > 0 && !saved.completed) {
              event.target.seekTo(saved.currentTime, true);
            }

            startProgressTracking(video, container, version);
            startCheckpointTracking(video, container, version);
          },

          onStateChange: event => {
            if (version !== renderVersion) return;

            if (event.data === YT.PlayerState.ENDED) {
              saveProgress(video.id, {
                currentTime: event.target.getDuration(),
                duration: event.target.getDuration(),
                completed: true,
                watched: true
              });

              container.querySelector(
                ".pnra-progress-label"
              ).textContent = "Video completed";

              container.querySelector(
                ".pnra-video-progress-fill"
              ).style.width = "100%";
            }
          }
        }
      });
    } catch (error) {
      console.error(`[${MODULE_ID}] YouTube player error`, error);

      const errorMessage = document.createElement("div");
      errorMessage.className = "pnra-video-empty";
      errorMessage.textContent =
        "The embedded video could not load. Check your connection or open the original source.";

      container.querySelector(".pnra-video-frame")
        .replaceWith(errorMessage);
    }
  }

  function startProgressTracking(video, container, version) {
    progressTimer = setInterval(() => {
      if (
        version !== renderVersion ||
        !player ||
        typeof player.getCurrentTime !== "function"
      ) return;

      try {
        const currentTime = player.getCurrentTime();
        const duration = player.getDuration();

        if (!duration || !Number.isFinite(currentTime)) return;

        const percent = Math.min(
          100,
          Math.round(currentTime / duration * 100)
        );

        container.querySelector(
          ".pnra-video-progress-fill"
        ).style.width = percent + "%";

        container.querySelector(
          ".pnra-progress-label"
        ).textContent = percent + "% watched";

        saveProgress(video.id, {
          currentTime,
          duration,
          watched: currentTime > 0
        });
      } catch (error) {
        console.warn(`[${MODULE_ID}] Progress update failed`, error);
      }
    }, 1000);
  }

  function startCheckpointTracking(video, container, version) {
    const checkpoints = CHECKPOINTS[video.id] || [];

    if (!checkpoints.length) return;

    const previousAnswers = getAnswers()[video.id] || {};

    checkpoints.forEach(checkpoint => {
      if (previousAnswers[checkpoint.id]) {
        activeCheckpointIds.add(checkpoint.id);
      }
    });

    checkpointTimer = setInterval(() => {
      if (
        version !== renderVersion ||
        !player ||
        pendingCheckpoint
      ) return;

      if (player.getPlayerState() !== window.YT.PlayerState.PLAYING) {
        return;
      }

      const currentTime = player.getCurrentTime();

      const checkpoint = checkpoints.find(item =>
        currentTime >= item.time &&
        !activeCheckpointIds.has(item.id)
      );

      if (!checkpoint) return;

      pendingCheckpoint = checkpoint;
      player.pauseVideo();
      renderCheckpoint(checkpoint, container);
    }, 250);
  }

  function renderCheckpoint(checkpoint, container) {
    const area = container.querySelector(".pnra-checkpoint-area");

    const box = document.createElement("div");
    box.className = "pnra-checkpoint-overlay";

    box.innerHTML = `
      <span class="pnra-video-tag">VIDEO CHECKPOINT</span>
      <h4>${escapeHTML(checkpoint.title || "Knowledge Check")}</h4>
      <p class="pnra-checkpoint-question">
        ${escapeHTML(checkpoint.question)}
      </p>
      <p class="pnra-video-intro">
        ${escapeHTML(checkpoint.instruction || "")}
      </p>
      <div class="pnra-checkpoint-input"></div>
      <div class="pnra-checkpoint-feedback"></div>
    `;

    const inputArea = box.querySelector(".pnra-checkpoint-input");
    const feedback = box.querySelector(".pnra-checkpoint-feedback");

    if (checkpoint.type === "multiple-choice") {
      checkpoint.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "pnra-checkpoint-option";
        button.type = "button";
        button.textContent = answer;

        button.addEventListener("click", () => {
          if (box.dataset.submitted === "true") return;

          box.dataset.submitted = "true";

          const correct = index === checkpoint.correct;

          saveAnswer(activeVideo.id, checkpoint.id, {
            answer,
            correct,
            type: checkpoint.type
          });

          feedback.className = "pnra-checkpoint-feedback";
          feedback.textContent =
            (correct ? "Correct! " : "Not quite. ") +
            checkpoint.explanation;

          inputArea.querySelectorAll("button").forEach(item => {
            item.disabled = true;
          });

          addContinueButton(box, checkpoint);
        });

        inputArea.appendChild(button);
      });
    } else {
      const textarea = document.createElement("textarea");
      textarea.className = "pnra-checkpoint-textarea";
      textarea.placeholder = "Write your response here...";

      const submit = document.createElement("button");
      submit.className = "pnra-video-button";
      submit.type = "button";
      submit.textContent = "Submit response";

      submit.addEventListener("click", () => {
        if (box.dataset.submitted === "true") return;

        const response = textarea.value.trim();
        const minimum = checkpoint.minimumLength || 1;

        if (response.length < minimum) {
          feedback.textContent =
            `Please write at least ${minimum} characters before submitting.`;
          return;
        }

        box.dataset.submitted = "true";

        saveAnswer(activeVideo.id, checkpoint.id, {
          answer: response,
          type: checkpoint.type
        });

        textarea.disabled = true;
        submit.disabled = true;

        feedback.textContent =
          "Response saved. " + checkpoint.explanation;

        addContinueButton(box, checkpoint);
      });

      inputArea.append(textarea, submit);
    }

    area.replaceChildren(box);
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function addContinueButton(box, checkpoint) {
    const button = document.createElement("button");
    button.className = "pnra-video-button";
    button.type = "button";
    button.textContent = "Continue video";

    button.addEventListener("click", () => {
      activeCheckpointIds.add(checkpoint.id);
      pendingCheckpoint = null;
      box.remove();

      if (player) player.playVideo();
    });

    box.appendChild(button);
  }

  function attachToLesson(workspace) {
    if (!workspace || !workspace.isConnected) return;

    const panel = workspace.querySelector(
      '[data-lesson-tab-panel="watch"]'
    );

    if (!panel) return;

    const lessonId = getLessonId(workspace);
    if (!lessonId) return;

    if (panel.dataset.pnraInteractiveVideoReady === "true") {
      return;
    }

    panel.dataset.pnraInteractiveVideoReady = "true";

    createStyles();
    renderLibrary(panel, lessonId);
  }

  function refresh() {
    document.querySelectorAll(".lesson-workspace").forEach(
      attachToLesson
    );
  }

  function initialize() {
    createStyles();
    refresh();

    const observer = new MutationObserver(refresh);

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    window.AcademyLessonVideos = {
      getLessonVideos,
      getProgress,
      getNotes,
      getAnswers,
      refresh
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
