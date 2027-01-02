"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const errors = [];
const warnings = [];
const report = message => console.log("[video-audit] " + message);
const fail = message => errors.push(message);

const sandbox = {
  window: {},
  console: {
    info() {},
    warn() {},
    error() {}
  }
};

try {
  vm.runInNewContext(read("lesson-video-catalog.js"), sandbox, {
    filename: "lesson-video-catalog.js",
    timeout: 5000
  });
  vm.runInNewContext(read("lesson-video-checkpoints.js"), sandbox, {
    filename: "lesson-video-checkpoints.js",
    timeout: 5000
  });
  vm.runInNewContext(read("lesson-video-checkpoints-expanded.js"), sandbox, {
    filename: "lesson-video-checkpoints-expanded.js",
    timeout: 5000
  });
} catch (error) {
  console.error("[video-audit] Could not load catalogue modules:", error);
  process.exit(1);
}

const library = sandbox.window.PNRA_UNIQUE_VIDEO_LIBRARY;
const banks = sandbox.window.PNRA_VIDEO_CHECKPOINT_BANKS;
const checkpointSources = sandbox.window.PNRA_VIDEO_CHECKPOINT_SOURCES || {};
const timingBasis = sandbox.window.PNRA_VIDEO_CHECKPOINT_TIMING_BASIS || {};

if (!library || !banks) {
  fail("The video catalogue or checkpoint-bank module did not expose its data.");
} else {
  const curriculumSource = read("curriculum.js");
  const curriculumIds = [...curriculumSource.matchAll(/makeLesson\(\s*"([^"]+)"/g)]
    .map(match => match[1]);
  const catalogueLessonIds = Object.keys(library);
  const addedVideoLessonIds = ["social-schemas-impression-formation","groups-and-social-identity","personality-measurement-assessment","clinical-foundations","stereotypes-prejudice-intergroup-relations","major-personality-theories","attitudes-and-behavior","persuasion-and-attitude-change","personality-concepts-and-traits","big-five-trait-model","person-situation-interaction","classification-and-diagnosis","preregistration-registered-reports","reproducible-workflows-open-materials","measurement-invariance-fair-assessment","missing-data-mechanisms-responsible-analysis","bayesian-evidence-updating","publication-bias-evidence-synthesis","qualitative-methods-reflexivity","theory-driven-research-questions","prevention-theory-pathways","sampling-representativeness-selection","reliability-measurement-error","construct-operationalization-validity"];
  const curriculumSet = new Set(curriculumIds);

  if (curriculumSet.size !== curriculumIds.length) {
    fail("The curriculum contains duplicate lesson IDs.");
  }

  for (const lessonId of addedVideoLessonIds) {
    if (!curriculumSource.includes('"' + lessonId + '"')) {
      fail("New video lesson missing from curriculum: " + lessonId);
    }
    curriculumSet.add(lessonId);
  }

  for (const lessonId of curriculumSet) {
    if (!Object.prototype.hasOwnProperty.call(library, lessonId)) {
      fail("A curriculum lesson has no video catalogue: " + lessonId);
    }
  }

  for (const lessonId of catalogueLessonIds) {
    if (!curriculumSet.has(lessonId)) {
      fail("The video catalogue contains a lesson that is not in the curriculum: " + lessonId);
    }
  }

  const allVideos = Object.entries(library).flatMap(([lessonId, videos]) =>
    videos.map(video => ({ ...video, lessonId }))
  );
  const ids = allVideos.map(video => video.videoId);
  const uniqueIds = new Set(ids);
  const duplicateIds = [...uniqueIds].filter(id =>
    ids.filter(candidate => candidate === id).length > 1
  );

  if (curriculumSet.size !== 70) {
    fail("Expected 70 video-integrated curriculum lessons in this validation scope; found " + curriculumSet.size + ".");
  }

  const expandedResearchLessons = new Set([
    "sampling-distributions-p-values",
    "effect-sizes-confidence-intervals",
    "validity-in-research",
    "confounding-causal-designs",
    "qualitative-research-thematic-analysis",
    "mixed-methods-systematic-reviews"
  ]);
  const curatedSingleVideoLessons = new Set(addedVideoLessonIds);
  const reducedLegacyVideoMinimums = new Map([["cog-reasoning",2],["cog-attention",4]]);

  for (const [lessonId, videos] of Object.entries(library)) {
    if (!Array.isArray(videos) || videos.length < (expandedResearchLessons.has(lessonId) || curatedSingleVideoLessons.has(lessonId) ? 1 : (reducedLegacyVideoMinimums.get(lessonId) || 5))) {
      fail("Lesson has too few individual videos for its curriculum tier: " + lessonId);
      continue;
    }

    const localIds = new Set();
    for (const video of videos) {
      if (!video || typeof video.videoId !== "string" ||
          !/^[A-Za-z0-9_-]{11}$/.test(video.videoId)) {
        fail("Invalid individual YouTube video ID in lesson: " + lessonId);
        continue;
      }

      if (video.id !== video.videoId) {
        fail("Video record ID must equal its unique YouTube ID: " + video.videoId);
      }

      if (localIds.has(video.videoId)) {
        fail("A recording is repeated within lesson: " + lessonId + " / " + video.videoId);
      }
      localIds.add(video.videoId);

      if (!video.title || !video.source || !video.sourceUrl || !video.description) {
        fail("Incomplete catalogue metadata: " + video.videoId);
      }
    }
  }

  if (duplicateIds.length) {
    fail("Duplicate recordings found: " + duplicateIds.join(", "));
  }

  const catalogIdSet = new Set(ids);
  const bankIds = Object.keys(banks);
  const danglingBanks = bankIds.filter(id => !catalogIdSet.has(id));

  if (danglingBanks.length) {
    fail("Checkpoint banks are not connected to catalogue videos: " + danglingBanks.join(", "));
  }

  let multipleChoiceCount = 0;
  let writtenResponseCount = 0;
  let questionCount = 0;
  const allQuestionIds = new Set();

  for (const [videoId, questions] of Object.entries(banks)) {
    if (!Array.isArray(questions) || questions.length < 2) {
      fail("Checkpoint bank needs at least two questions: " + videoId);
      continue;
    }

    let previousTime = -1;
    for (const question of questions) {
      questionCount += 1;

      if (!question || typeof question.id !== "string" ||
          !question.id.trim() || allQuestionIds.has(question.id)) {
        fail("Missing or duplicate checkpoint question ID: " + videoId);
      } else {
        allQuestionIds.add(question.id);
      }

      if (!Number.isFinite(question.time) || question.time < 0 ||
          question.time <= previousTime) {
        fail("Checkpoint times must be nonnegative and strictly increasing: " + videoId);
      }
      previousTime = question.time;

      if (!question.question || !question.title || !question.explanation) {
        fail("Checkpoint is missing its question, title, or explanation: " + videoId);
      }

      if (question.type === "multiple-choice") {
        multipleChoiceCount += 1;
        if (!Array.isArray(question.answers) || question.answers.length < 4 ||
            !Number.isInteger(question.correct) || question.correct < 0 ||
            question.correct >= question.answers.length) {
          fail("Malformed multiple-choice checkpoint: " + videoId + " / " + question.id);
        }
      } else if (question.type === "written-response") {
        writtenResponseCount += 1;
        if (!Number.isFinite(question.minimumLength) || question.minimumLength < 1) {
          fail("Malformed written-response checkpoint: " + videoId + " / " + question.id);
        }
      } else {
        fail("Unknown checkpoint type: " + videoId + " / " + question.id);
      }
    }
  }

  const engineSource = read("lesson-videos.js");
  const timelineSource = read("lesson-video-timeline.js");
  const indexSource = read("index.html");

  const requiredVideoModules = [
    "lesson-video-catalog.js",
    "lesson-video-checkpoints.js",
    "lesson-video-checkpoints-expanded.js",
    "lesson-videos.js",
    "lesson-video-timeline.js"
  ];
  const directScriptOrder = requiredVideoModules.map(file =>
    indexSource.indexOf('<script src="' + file + '"')
  );
  const authLoaderSource = read("supabase-auth.js");
  const deferredScriptOrder = requiredVideoModules.map(file =>
    authLoaderSource.indexOf('"' + file)
  );
  const scriptOrder = directScriptOrder.every(position => position >= 0)
    ? directScriptOrder
    : deferredScriptOrder;

  if (scriptOrder.some(position => position < 0)) {
    fail("One or more video modules are not loaded by index.html or the authenticated module loader.");
  } else if (scriptOrder.some((position, index) =>
    index > 0 && position <= scriptOrder[index - 1]
  )) {
    fail("Video modules must load in catalog, checkpoints, engine, timeline order.");
  }

  if (!engineSource.includes("if (window.PNRA_UNIQUE_VIDEO_LIBRARY)") ||
      !engineSource.includes("VIDEO_LIBRARY[lessonId] = [")) {
    fail("The video engine is not replacing legacy embedded recordings with the unique catalogue.");
  }
  if (!engineSource.includes("Object.assign(CHECKPOINTS, window.PNRA_VIDEO_CHECKPOINT_BANKS)")) {
    fail("The video engine is not loading the checkpoint banks.");
  }

  if (!engineSource.includes("function jumpToCheckpoint(videoRecordId, checkpointId)")) {
    fail("The video engine is missing direct checkpoint navigation.");
  }
  if (!engineSource.includes("      jumpToCheckpoint,") ||
      !engineSource.includes("function jumpToTimestamp(videoRecordId, time)") ||
      !engineSource.includes("      jumpToTimestamp,")) {
    fail("The video engine does not expose both direct checkpoint and timestamp navigation.");
  }
  if (!timelineSource.includes("api.jumpToCheckpoint(context.videoId, checkpoint.id)") ||
      !timelineSource.includes("api.jumpToTimestamp?.(context.videoId, checkpoint.time)")) {
    fail("The timeline is not opening the exact selected unanswered checkpoint.");
  }
  if (!engineSource.includes("Video · checkpoints pending") ||
      !engineSource.includes('"Start video"')) {
    fail("Videos without question banks are incorrectly labelled as interactive.");
  }
  const legacyBanksStart = engineSource.indexOf("  const CHECKPOINTS = {");
  const legacyBanksEnd = engineSource.indexOf("  if (window.PNRA_VIDEO_CHECKPOINT_BANKS)", legacyBanksStart);
  const legacyMapStart = engineSource.indexOf("  const CHECKPOINT_YOUTUBE_IDS = {");
  const legacyMapEnd = engineSource.indexOf("  };", legacyMapStart);
  const legacyBankSource = legacyBanksStart >= 0 && legacyBanksEnd > legacyBanksStart
    ? engineSource.slice(legacyBanksStart, legacyBanksEnd)
    : "";
  const legacyMapSource = legacyMapStart >= 0 && legacyMapEnd > legacyMapStart
    ? engineSource.slice(legacyMapStart, legacyMapEnd)
    : "";
  const legacyMatches = [...legacyMapSource.matchAll(/"([^"]+)"\s*:\s*"([^"]+)"/g)];
  const legacyVideoIds = [];

  for (const [, legacyId, youtubeId] of legacyMatches) {
    if (legacyBankSource.includes('"' + legacyId + '": [')) {
      if (!catalogIdSet.has(youtubeId)) {
        fail("A legacy checkpoint mapping points to a missing video: " + youtubeId);
      } else if (banks[youtubeId]) {
        fail("A video has two competing checkpoint banks: " + youtubeId);
      } else {
        legacyVideoIds.push(youtubeId);
      }
    } else {
      fail("A legacy checkpoint mapping has no question bank: " + legacyId);
    }
  }

  for (const videoId of Object.keys(timingBasis)) {
    const questions = banks[videoId] || [];
    const mcCount = questions.filter(question => question.type === "multiple-choice").length;
    const writtenCount = questions.filter(question => question.type === "written-response").length;
    if (!catalogIdSet.has(videoId)) {
      fail("A timing-basis entry points to a video outside the catalogue: " + videoId);
    }
    if (questions.length !== 4 || mcCount !== 3 || writtenCount !== 1) {
      fail("Each expanded video bank must contain three multiple-choice and one written-response checkpoint: " + videoId);
    }
    if (!checkpointSources[videoId]) {
      fail("An expanded checkpoint bank is missing its source URL: " + videoId);
    }
  }

  // These two recordings expose publisher-provided chapter markers. Keep
  // each checkpoint on its corresponding chapter boundary and label it as
  // chapter-based rather than estimated.
  const publishedChapterAnchors = {
    "_g5G01xOmMo": [48, 558, 1220, 1542],
    "38AAVQoXaBE": [24, 135, 214, 302],
    "dvBC6ic0ebs": [0, 1165, 2024, 2678]
  };

  for (const [videoId, expectedTimes] of Object.entries(publishedChapterAnchors)) {
    const questions = banks[videoId] || [];
    const actualTimes = questions.map(question => question.time);
    if (JSON.stringify(actualTimes) !== JSON.stringify(expectedTimes)) {
      fail("Published chapter checkpoints do not match the source markers: " + videoId);
    }
    if (questions.some(question => question.timingBasis !== "chapter")) {
      fail("Published chapter checkpoints are incorrectly labeled as estimated: " + videoId);
    }
  }

  const bankedVideoIds = new Set([...bankIds, ...legacyVideoIds]);
  const missingVideos = allVideos.filter(video => !bankedVideoIds.has(video.videoId));
  const coverage = allVideos.length
    ? Math.round((bankedVideoIds.size / allVideos.length) * 100)
    : 0;

  if (missingVideos.length) {
    fail("Checkpoint coverage is incomplete: " + missingVideos.length + " videos have no checkpoint bank.");
  }

  if (bankedVideoIds.size !== allVideos.length) {
    fail("The total number of banked videos does not equal the catalogue video count.");
  }

  if (multipleChoiceCount <= writtenResponseCount) {
    fail("Multiple-choice questions should be the majority of checkpoint questions.");
  }

  if (Object.keys(checkpointSources).some(id => !banks[id])) {
    fail("A transcript source is recorded for a video with no checkpoint bank.");
  }

  if (!allVideos.length || uniqueIds.size !== allVideos.length) {
    fail("The catalogue does not contain globally unique video IDs.");
  }

  if (missingVideos.length) {
    warnings.push(
      missingVideos.length + " videos still need their own checkpoint bank."
    );
  }

  if (!engineSource.includes("onError: event =>") || !engineSource.includes("This video owner does not allow playback inside CorCon.") || !engineSource.includes("Open the original source")) {
    fail("The video player must handle unavailable embeds and offer a safe original-source fallback.");
  }
  if (!engineSource.includes("playerReadyTimer = setTimeout") ||
      !engineSource.includes("The video player did not finish initializing.") ||
      !engineSource.includes("Your saved notes and checkpoint responses are still available.") ||
      !engineSource.includes("if (playerReadyTimer) clearTimeout(playerReadyTimer)")) {
    fail("A stalled embedded player must time out, preserve learner notes/responses, and offer an original-source fallback.");
  }

  report("Curriculum lessons: " + curriculumSet.size);
  report("Individual video placements: " + allVideos.length);
  report("Globally unique recordings: " + uniqueIds.size);
  report("Repeated recordings: " + duplicateIds.length);
  report("Minimum videos in any lesson: " +
    Math.min(...Object.values(library).map(videos => videos.length)));
  report("Checkpoint banks in separate module: " + bankIds.length);
  report("Legacy checkpoint banks connected: " + legacyVideoIds.length);
  report("Videos with checkpoints: " + bankedVideoIds.size + " / " + allVideos.length +
    " (" + coverage + "%)");
  report("Checkpoint questions in separate module: " + questionCount);
  report("Multiple-choice questions: " + multipleChoiceCount);
  report("Written-response questions: " + writtenResponseCount);
  report("Videos still missing checkpoints: " + missingVideos.length);

  if (missingVideos.length) {
    console.warn("[video-audit] Videos missing checkpoint banks:");
    missingVideos.forEach(video =>
      console.warn("  - " + video.lessonId + " | " + video.videoId + " | " + video.title)
    );
  }
}

warnings.forEach(message => console.warn("[video-audit] WARNING: " + message));
if (errors.length) {
  errors.forEach(message => console.error("[video-audit] ERROR: " + message));
  process.exit(1);
}

report("Structural validation passed. Missing checkpoint banks are reported separately.");
