"use strict";

(() => {
  const ROOT_ID = "learning-library-app";
  const PAGE_SIZE = 18;
  let query = "";
  let selectedSubject = "all";
  let selectedLevel = "all";
  let page = 1;
  let records = [];
  let selectedCollection = "all";
  let watchlist = readWatchlist();

  function readWatchlist() {
    try { const value=JSON.parse(localStorage.getItem("pnra_library_watchlist_v1")||"[]"); return Array.isArray(value)?value:[]; }
    catch (_) { return []; }
  }

  function saveWatchlist() {
    try { localStorage.setItem("pnra_library_watchlist_v1",JSON.stringify(watchlist)); }
    catch (error) { console.error("[Learning Library] Watchlist could not be saved.",error); }
  }

  const $ = (selector, root = document) => root.querySelector(selector);

  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = String(value);
    return node;
  }

  function buildRecords() {
    const library = window.PNRA_UNIQUE_VIDEO_LIBRARY || {};
    const curriculum = window.CurriculumModule;
    const output = [];
    Object.entries(library).forEach(([lessonId, videos]) => {
      const record = curriculum && curriculum.getLesson ? curriculum.getLesson(lessonId) : null;
      const lesson = record && record.lesson;
      const course = record && record.course;
      const module = record && record.module;
      videos.forEach(video => output.push({
        ...video,
        lessonId,
        lessonTitle: lesson ? lesson.title : lessonId.replace(/-/g, " "),
        courseTitle: course ? course.title : "Academy video collection",
        subject: course ? course.department : "Psychology & Neuroscience",
        moduleTitle: module ? module.title : "",
        searchable: [video.title, video.creator, video.source, video.description,
          lessonId, lesson && lesson.title, course && course.title, course && course.department]
          .filter(Boolean).join(" ").toLowerCase()
      }));
    });
    return output;
  }

  function filteredRecords() {
    return records.filter(item =>
      (!query || item.searchable.includes(query)) &&
      (selectedSubject === "all" || item.subject === selectedSubject) &&
      (selectedLevel === "all" || item.level === selectedLevel) &&
      (selectedCollection === "all" || watchlist.includes(item.videoId))
    );
  }

  function makeSelect(label, options, value, callback) {
    const wrapper = el("label", "pnra-library-filter");
    wrapper.appendChild(el("span", "", label));
    const select = document.createElement("select");
    options.forEach(option => {
      const item = document.createElement("option");
      item.value = option.value;
      item.textContent = option.label;
      select.appendChild(item);
    });
    select.value = value;
    select.addEventListener("change", event => callback(event.target.value));
    wrapper.appendChild(select);
    return wrapper;
  }

  function showVideo(video) {
    closeVideo();
    const overlay = el("div", "pnra-library-modal");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", video.title);
    const panel = el("div", "pnra-library-modal-panel");
    const header = el("div", "pnra-library-modal-header");
    const heading = document.createElement("div");
    heading.append(el("p", "eyebrow", video.courseTitle), el("h2", "", video.title));
    const close = el("button", "pnra-library-close", "Close");
    close.type = "button";
    close.addEventListener("click", closeVideo);
    header.append(heading, close);

    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(video.videoId) + "?autoplay=1&rel=0";
    frame.title = video.title;
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";

    const details = el("p", "pnra-library-modal-details",
      (video.creator || video.source) + " · " + video.lessonTitle);
    const source = document.createElement("a");
    source.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(video.videoId);
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = "Open on YouTube";
    panel.append(header, frame, details, source);
    overlay.appendChild(panel);
    overlay.addEventListener("click", event => {
      if (event.target === overlay) closeVideo();
    });
    document.body.appendChild(overlay);
    close.focus();
    document.addEventListener("keydown", handleEscape);
  }

  function handleEscape(event) {
    if (event.key === "Escape") closeVideo();
  }

  function closeVideo() {
    document.querySelector(".pnra-library-modal")?.remove();
    document.removeEventListener("keydown", handleEscape);
  }

  function render() {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;
    root.replaceChildren();
    if (!records.length) {
      root.appendChild(el("p", "pnra-library-empty",
        "The video catalogue is not available. Reload after the Academy modules finish loading."));
      return;
    }

    const subjects = [...new Set(records.map(item => item.subject))].sort();
    const levels = [...new Set(records.map(item => item.level).filter(Boolean))].sort();
    const toolbar = el("div", "pnra-library-toolbar");
    const searchLabel = el("label", "pnra-library-search");
    searchLabel.appendChild(el("span", "", "Search videos"));
    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "Try memory, cognition, research methods...";
    search.value = query;
    search.setAttribute("aria-label", "Search learning videos");
    search.addEventListener("input", event => {
      query = event.target.value.trim().toLowerCase();
      page = 1;
      renderResults();
    });
    searchLabel.appendChild(search);

    toolbar.append(
      searchLabel,
      makeSelect("Subject", [{ value: "all", label: "All subjects" }]
        .concat(subjects.map(value => ({ value, label: value }))),
        selectedSubject, value => { selectedSubject = value; page = 1; renderResults(); }),
      makeSelect("Level", [{ value: "all", label: "All levels" }]
        .concat(levels.map(value => ({ value, label: value }))),
        selectedLevel, value => { selectedLevel = value; page = 1; renderResults(); }),
      makeSelect("Collection", [{value:"all",label:"All videos"},{value:"saved",label:"My watchlist ("+watchlist.length+")"}],
        selectedCollection, value => { selectedCollection=value;page=1;renderResults(); })
    );

    const stats = el("div", "pnra-library-stats");
    stats.append(el("strong", "", records.length),
      el("span", "", "distinct videos in the Academy catalogue"));
    const results = el("div", "");
    results.id = "pnra-library-results";
    root.append(toolbar, stats, results);
    renderResults();
  }

  function renderResults() {
    const root = document.getElementById("pnra-library-results");
    if (!root) return;
    root.replaceChildren();
    const matches = filteredRecords();
    const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
    page = Math.min(page, totalPages);
    root.appendChild(el("p", "pnra-library-result-count",
      matches.length + " " + (matches.length === 1 ? "video" : "videos") + " found"));
    const grid = el("div", "pnra-library-grid");
    const visible = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    visible.forEach(video => {
      const card = el("article", "pnra-library-card");
      const play = el("button", "pnra-library-thumbnail");
      play.type = "button";
      play.setAttribute("aria-label", "Play " + video.title);
      const image = document.createElement("img");
      image.src = "https://img.youtube.com/vi/" + encodeURIComponent(video.videoId) + "/hqdefault.jpg";
      image.alt = "";
      image.loading = "lazy";
      play.append(image, el("span", "pnra-library-play", "Play video"));
      play.addEventListener("click", () => showVideo(video));

      const body = el("div", "pnra-library-card-body");
      body.append(
        el("p", "eyebrow", video.subject),
        el("h3", "", video.title),
        el("p", "pnra-library-meta", (video.creator || video.source) + " · " + (video.level || "All levels")),
        el("p", "pnra-library-description", video.description || "Educational video selected for this lesson."),
        el("p", "pnra-library-lesson", "Lesson: " + video.lessonTitle)
      );
      const bookmark=el("button","pnra-library-page-button",watchlist.includes(video.videoId)?"Remove from watchlist":"Save to watchlist");
      bookmark.type="button";
      bookmark.addEventListener("click",()=>{
        if(watchlist.includes(video.videoId))watchlist=watchlist.filter(id=>id!==video.videoId);
        else watchlist=[...watchlist,video.videoId];
        saveWatchlist();renderResults();
      });
      body.append(bookmark);
      card.append(play, body);
      grid.appendChild(card);
    });

    if (!matches.length) grid.appendChild(el("p", "pnra-library-empty",
      "No videos match those filters. Try a broader search or reset a filter."));

    const pagination = el("div", "pnra-library-pagination");
    const previous = el("button", "pnra-library-page-button", "Previous");
    previous.type = "button";
    previous.disabled = page <= 1;
    previous.addEventListener("click", () => { page--; renderResults(); });
    const label = el("span", "", "Page " + page + " of " + totalPages);
    const next = el("button", "pnra-library-page-button", "Next");
    next.type = "button";
    next.disabled = page >= totalPages;
    next.addEventListener("click", () => { page++; renderResults(); });
    pagination.append(previous, label, next);
    root.append(grid, pagination);
  }

  function addStyles() {
    if ($("#pnra-learning-library-styles")) return;
    const style = document.createElement("style");
    style.id = "pnra-learning-library-styles";
    style.textContent = `
      .pnra-library-toolbar{display:grid;grid-template-columns:minmax(220px,2fr) repeat(2,minmax(150px,1fr));gap:12px;margin:26px 0 18px;padding:18px;background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-large)}
      .pnra-library-search,.pnra-library-filter{display:grid;gap:6px;font-family:var(--font-interface);font-size:11px;font-weight:700;color:var(--color-text-secondary)}
      .pnra-library-search input,.pnra-library-filter select{width:100%;min-height:42px;padding:9px 11px;border:1px solid var(--color-border-dark);border-radius:6px;background:#fffdf8;color:var(--color-text);font:inherit}
      .pnra-library-stats{display:flex;align-items:baseline;gap:9px;margin:18px 0;color:var(--color-text-secondary)}
      .pnra-library-stats strong{font-family:var(--font-heading);font-size:28px;color:var(--color-heading)}
      .pnra-library-result-count{color:var(--color-text-secondary);font-size:12px}
      .pnra-library-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px}
      .pnra-library-card{overflow:hidden;border:1px solid var(--color-border);border-radius:9px;background:var(--color-surface);box-shadow:var(--shadow-subtle)}
      .pnra-library-thumbnail{position:relative;display:block;width:100%;padding:0;border:0;background:#211d1a;aspect-ratio:16/9;overflow:hidden}
      .pnra-library-thumbnail img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .2s ease}
      .pnra-library-thumbnail:hover img{transform:scale(1.035)}
      .pnra-library-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:8px 14px;border-radius:5px;background:rgba(45,0,0,.88);color:#fff;font:600 11px Arial,sans-serif}
      .pnra-library-card-body{padding:15px}.pnra-library-card-body h3{margin:6px 0 9px;font-size:17px;line-height:1.4}
      .pnra-library-meta,.pnra-library-description,.pnra-library-lesson{font-size:11px;line-height:1.65;color:var(--color-text-secondary)}
      .pnra-library-description{min-height:54px}.pnra-library-lesson{margin:10px 0 0;padding-top:9px;border-top:1px solid var(--color-border)}
      .pnra-library-pagination{display:flex;justify-content:center;align-items:center;gap:18px;margin:24px 0}
      .pnra-library-page-button,.pnra-library-close{padding:9px 14px;border:1px solid var(--color-primary);border-radius:5px;background:var(--color-primary);color:white;font:12px Arial,sans-serif}
      .pnra-library-page-button:disabled{opacity:.4;cursor:not-allowed}
      .pnra-library-empty{padding:24px;border:1px dashed var(--color-border-dark);border-radius:8px;background:var(--color-surface)}
      .pnra-library-modal{position:fixed;z-index:1000;inset:0;display:grid;place-items:center;padding:24px;background:rgba(20,15,12,.82)}
      .pnra-library-modal-panel{width:min(100%,1000px);padding:20px;background:var(--color-surface);border-radius:10px;box-shadow:0 20px 80px rgba(0,0,0,.3)}
      .pnra-library-modal-header{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
      .pnra-library-modal-header h2{margin:5px 0 14px;font-size:22px}
      .pnra-library-modal-panel iframe{display:block;width:100%;aspect-ratio:16/9;border:0;background:#111}
      .pnra-library-modal-details{margin:12px 0 4px;color:var(--color-text-secondary);font-size:12px}
      .pnra-library-modal-panel a{color:var(--color-primary);font-weight:700}
      @media(max-width:1000px){.pnra-library-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:650px){.pnra-library-toolbar{grid-template-columns:1fr}.pnra-library-grid{grid-template-columns:1fr}.pnra-library-modal{padding:10px}.pnra-library-modal-panel{padding:12px}}
    `;
    document.head.appendChild(style);
  }

  function initialize() {
    addStyles();
    records = buildRecords();
    render();
    window.AcademyLearningLibrary = {
      getCount: () => records.length,
      getVideos: () => records.map(({ searchable, ...video }) => ({ ...video })),
      getWatchlist: () => watchlist.slice(),
      refresh: () => { records = buildRecords(); watchlist=readWatchlist(); render(); }
    };
    console.info("[Learning Library]", records.length, "distinct videos loaded.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else initialize();
})();
