(function () {
  "use strict";

  const syllabus = window.TOLC_SYLLABUS;
  if (!syllabus || !Array.isArray(syllabus.modules)) {
    return;
  }

  window.TOLC_LESSONS = window.TOLC_LESSONS || {};

  // Flatten lessons for quick lookup and prev/next navigation
  const allLessons = [];
  const lessonMap = new Map();
  const moduleMap = new Map();

  syllabus.modules.forEach((mod) => {
    moduleMap.set(mod.id, mod);
    mod.lessons.forEach((lesson) => {
      allLessons.push(lesson);
      lessonMap.set(lesson.id, lesson);
    });
  });

  // Persistent study progress (with in-memory fallback for restricted file:// contexts)
  let memoryCompleted = new Set();

  function loadCompleted() {
    try {
      const raw = window.localStorage.getItem(syllabus.storageKey);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      return new Set(parsed.filter((id) => lessonMap.has(id)));
    } catch (_err) {
      return new Set(memoryCompleted);
    }
  }

  function saveCompleted(set) {
    memoryCompleted = new Set(set);
    try {
      window.localStorage.setItem(syllabus.storageKey, JSON.stringify(Array.from(set)));
    } catch (_err) {
      // Fallback silently to memory when localStorage is unavailable
    }
  }

  const state = {
    completed: loadCompleted(),
    expandedModules: new Set(syllabus.modules.map((m) => m.id)),
    searchQuery: "",
    filter: "all", // "all" | "pending" | "done" | "integration"
    activeRoute: { type: "summary", lessonId: null }
  };

  // DOM references
  const sidebarEl = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const menuToggleBtn = document.getElementById("menu-toggle");
  const sidebarNav = document.getElementById("sidebar-nav");
  const sidebarSummaryBtn = document.getElementById("sidebar-summary-btn");
  const progressText = document.getElementById("sidebar-progress-text");
  const progressFill = document.getElementById("sidebar-progress-fill");
  const progressTrack = document.getElementById("sidebar-progress-track");
  const breadcrumbEl = document.getElementById("breadcrumb");
  const appView = document.getElementById("app-view");

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isLessonDone(id) {
    return state.completed.has(id);
  }

  function toggleLessonDone(id) {
    if (!lessonMap.has(id)) return;
    if (state.completed.has(id)) {
      state.completed.delete(id);
    } else {
      state.completed.add(id);
    }
    saveCompleted(state.completed);
    renderSidebar();
    if (state.activeRoute.type === "summary") {
      renderSummary();
    } else if (state.activeRoute.lessonId === id) {
      const btn = document.getElementById("lesson-done-btn");
      if (btn) {
        const done = isLessonDone(id);
        btn.classList.toggle("is-done", done);
        btn.setAttribute("aria-pressed", String(done));
        btn.textContent = done ? "✓ Completata" : "Segna come completata";
      }
    }
  }

  function closeMobileSidebar() {
    sidebarEl.classList.remove("is-open");
    sidebarBackdrop.hidden = true;
    if (menuToggleBtn) {
      menuToggleBtn.setAttribute("aria-expanded", "false");
    }
  }

  function openMobileSidebar() {
    sidebarEl.classList.add("is-open");
    sidebarBackdrop.hidden = false;
    if (menuToggleBtn) {
      menuToggleBtn.setAttribute("aria-expanded", "true");
    }
  }

  function renderMath(container) {
    if (!container) return;
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: "ignore"
      });
    } else if (!container.querySelector(".katex-warning")) {
      const warn = document.createElement("div");
      warn.className = "katex-warning";
      warn.textContent =
        "KaTeX non è raggiungibile (connessione offline o CDN bloccato): le formule matematiche vengono mostrate in sintassi LaTeX grezza.";
      container.prepend(warn);
    }
  }

  function updateProgressUI() {
    const total = allLessons.length;
    const done = state.completed.size;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    progressText.textContent = `${done} / ${total} completate`;
    progressFill.style.width = `${pct}%`;
    progressTrack.setAttribute("aria-valuenow", String(pct));
  }

  function renderSidebar() {
    updateProgressUI();
    sidebarSummaryBtn.classList.toggle("is-active", state.activeRoute.type === "summary");

    const html = syllabus.modules
      .map((mod) => {
        const isExpanded = state.expandedModules.has(mod.id);
        const modDone = mod.lessons.filter((l) => isLessonDone(l.id)).length;
        const itemsHtml = mod.lessons
          .map((lesson) => {
            const active = state.activeRoute.type === "lesson" && state.activeRoute.lessonId === lesson.id;
            const done = isLessonDone(lesson.id);
            const intTag = lesson.isIntegration ? `<span class="nav-int-dot" title="Integrazione TOLC-I">INT</span>` : "";
            return `
              <li>
                <a href="#lesson/${encodeURIComponent(lesson.id)}" class="nav-lesson-link${active ? " is-active" : ""}${done ? " is-done" : ""}">
                  <span class="nav-status-dot" aria-hidden="true">${done ? "✓" : ""}</span>
                  <span class="nav-lesson-code">${escapeHtml(lesson.code)}</span>
                  <span class="nav-lesson-title">${escapeHtml(lesson.title)}${intTag}</span>
                </a>
              </li>
            `;
          })
          .join("");

        return `
          <div class="nav-module">
            <button type="button" class="nav-module-toggle" data-module-id="${escapeHtml(mod.id)}" aria-expanded="${isExpanded}">
              <span class="nav-module-heading">
                <span class="nav-module-num">M${mod.number}</span>${escapeHtml(mod.title)}
              </span>
              <span class="nav-module-count">${modDone}/${mod.lessons.length}<span class="nav-module-chevron">${isExpanded ? "▾" : "▸"}</span></span>
            </button>
            <ul class="nav-lesson-list"${isExpanded ? "" : " hidden"}>${itemsHtml}</ul>
          </div>
        `;
      })
      .join("");

    sidebarNav.innerHTML = html;

    sidebarNav.querySelectorAll(".nav-module-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modId = btn.getAttribute("data-module-id");
        if (state.expandedModules.has(modId)) {
          state.expandedModules.delete(modId);
        } else {
          state.expandedModules.add(modId);
        }
        renderSidebar();
      });
    });

    sidebarNav.querySelectorAll(".nav-lesson-link").forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileSidebar();
      });
    });
  }

  function renderBreadcrumb() {
    if (state.activeRoute.type === "summary") {
      breadcrumbEl.innerHTML = `
        <span>${escapeHtml(syllabus.section)}</span>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${escapeHtml(syllabus.macroarea)} — Sommario</span>
      `;
      return;
    }

    const lesson = lessonMap.get(state.activeRoute.lessonId);
    if (!lesson) {
      breadcrumbEl.innerHTML = `<a href="#summary">${escapeHtml(syllabus.macroarea)}</a>`;
      return;
    }
    const mod = moduleMap.get(lesson.moduleId);
    breadcrumbEl.innerHTML = `
      <a href="#summary">${escapeHtml(syllabus.macroarea)}</a>
      <span class="breadcrumb-sep">/</span>
      <span>Modulo ${mod ? mod.number : ""}: ${escapeHtml(mod ? mod.title : "")}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">${escapeHtml(lesson.code)} — ${escapeHtml(lesson.title)}</span>
    `;
  }

  function matchesFilterAndSearch(lesson, mod) {
    const done = isLessonDone(lesson.id);
    if (state.filter === "pending" && done) return false;
    if (state.filter === "done" && !done) return false;
    if (state.filter === "integration" && !lesson.isIntegration) return false;

    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;

    const haystack = [
      lesson.code,
      lesson.title,
      lesson.subtitle,
      mod.title,
      ...(lesson.subtopics || [])
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function renderSummaryResults() {
    const resultsContainer = document.getElementById("summary-modules");
    if (!resultsContainer) return;

    let visibleCount = 0;
    const html = syllabus.modules
      .map((mod) => {
        const filtered = mod.lessons.filter((l) => matchesFilterAndSearch(l, mod));
        if (filtered.length === 0) return "";
        visibleCount += filtered.length;

        const modDone = mod.lessons.filter((l) => isLessonDone(l.id)).length;
        const cardsHtml = filtered
          .map((lesson) => {
            const done = isLessonDone(lesson.id);
            const hasContent = Boolean(window.TOLC_LESSONS[lesson.id]);
            const prereqLinks =
              lesson.prerequisites.length > 0
                ? lesson.prerequisites
                    .map((pid) => {
                      const p = lessonMap.get(pid);
                      return p ? `<a href="#lesson/${encodeURIComponent(pid)}">${escapeHtml(p.code)}</a>` : escapeHtml(pid);
                    })
                    .join(", ")
                : "nessuno";
            const unlockLinks =
              lesson.unlocks.length > 0
                ? lesson.unlocks
                    .map((uid) => {
                      const u = lessonMap.get(uid);
                      return u ? `<a href="#lesson/${encodeURIComponent(uid)}">${escapeHtml(u.code)}</a>` : escapeHtml(uid);
                    })
                    .join(", ")
                : "nessuna";

            return `
              <article class="lesson-card${done ? " is-done" : ""}">
                <div class="lesson-card-main">
                  <div class="lesson-card-top">
                    <span class="lesson-code-tag">${escapeHtml(lesson.code)}</span>
                    <a class="lesson-card-title" href="#lesson/${encodeURIComponent(lesson.id)}">${escapeHtml(lesson.title)}</a>
                    ${lesson.isIntegration ? `<span class="badge badge-integration">Integrazione TOLC-I</span>` : ""}
                    ${!hasContent ? `<span class="badge badge-pending-content">In preparazione</span>` : ""}
                  </div>
                  <p class="lesson-card-subtitle">${escapeHtml(lesson.subtitle)}</p>
                  <div class="subtopic-list">
                    ${(lesson.subtopics || []).map((st) => `<span class="subtopic-pill">${escapeHtml(st)}</span>`).join("")}
                  </div>
                  <div class="lesson-card-deps">
                    <span><strong>Prerequisiti:</strong> ${prereqLinks}</span>
                    <span><strong>Sblocca →</strong> ${unlockLinks}</span>
                  </div>
                </div>
                <div class="lesson-card-side">
                  <span class="duration-label">~${lesson.estimatedMinutes} min</span>
                  <button type="button" class="done-toggle-btn${done ? " is-done" : ""}" data-toggle-done="${escapeHtml(lesson.id)}" aria-pressed="${done}">
                    ${done ? "✓ Completata" : "Segna completata"}
                  </button>
                </div>
              </article>
            `;
          })
          .join("");

        return `
          <section class="module-block">
            <div class="module-block-header">
              <h2 class="module-block-title">Modulo ${mod.number} — ${escapeHtml(mod.title)}</h2>
              <span class="module-block-meta">${modDone} / ${mod.lessons.length} completate</span>
            </div>
            <p class="module-block-desc">${escapeHtml(mod.description)}</p>
            <div class="lesson-cards">${cardsHtml}</div>
          </section>
        `;
      })
      .join("");

    if (visibleCount === 0) {
      resultsContainer.innerHTML = `
        <div class="empty-state">
          <p><strong>Nessuna lezione corrisponde ai filtri attuali.</strong></p>
          <p>Prova a modificare la ricerca oppure a selezionare il filtro "Tutte".</p>
        </div>
      `;
    } else {
      resultsContainer.innerHTML = html;
      resultsContainer.querySelectorAll("[data-toggle-done]").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleLessonDone(btn.getAttribute("data-toggle-done"));
        });
      });
    }
  }

  function renderSummary() {
    const totalLessons = allLessons.length;
    const totalModules = syllabus.modules.length;
    const totalIntegrations = allLessons.filter((l) => l.isIntegration).length;
    const totalDone = state.completed.size;

    appView.innerHTML = `
      <header class="summary-header">
        <p class="eyebrow">${escapeHtml(syllabus.section)}</p>
        <h1 class="page-title">${escapeHtml(syllabus.macroarea)}</h1>
        <p class="page-lead">${escapeHtml(syllabus.description)}</p>
        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-value">${totalModules}</div>
            <div class="stat-label">Moduli progressivi</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${totalLessons}</div>
            <div class="stat-label">Lezioni complete</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${totalIntegrations}</div>
            <div class="stat-label">Integrazioni TOLC-I</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${totalDone} / ${totalLessons}</div>
            <div class="stat-label">Completate da te</div>
          </div>
        </div>
      </header>

      <div class="toolbar">
        <div class="search-input-wrap">
          <input id="summary-search" class="search-input" type="search" placeholder="Cerca per titolo, codice o sottoargomento (es. retta, parabola, dominio, logaritmi, trasformazioni)..." value="${escapeHtml(state.searchQuery)}" aria-label="Cerca nel sommario">
        </div>
        <div class="filter-row">
          <div class="filter-chips" role="group" aria-label="Filtra lezioni">
            <button type="button" class="filter-btn${state.filter === "all" ? " is-active" : ""}" data-filter="all">Tutte (${totalLessons})</button>
            <button type="button" class="filter-btn${state.filter === "pending" ? " is-active" : ""}" data-filter="pending">Da studiare (${totalLessons - totalDone})</button>
            <button type="button" class="filter-btn${state.filter === "done" ? " is-active" : ""}" data-filter="done">Completate (${totalDone})</button>
            <button type="button" class="filter-btn${state.filter === "integration" ? " is-active" : ""}" data-filter="integration">Integrazioni TOLC-I (${totalIntegrations})</button>
          </div>
          ${totalDone > 0 ? `<button type="button" class="reset-progress-btn" id="reset-progress-btn">Azzera avanzamento</button>` : ""}
        </div>
      </div>

      <div id="summary-modules"></div>
    `;

    renderSummaryResults();

    const searchInput = document.getElementById("summary-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderSummaryResults();
      });
    }

    appView.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-filter");
        appView.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderSummaryResults();
      });
    });

    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.completed.clear();
        saveCompleted(state.completed);
        renderSidebar();
        renderSummary();
      });
    }
  }

  function levelBadge(level) {
    if (level === "base") return `<span class="badge badge-base">Livello Base</span>`;
    if (level === "intermedio") return `<span class="badge badge-intermedio">Livello Intermedio</span>`;
    return `<span class="badge badge-tolc">Stile TOLC-I</span>`;
  }

  function renderLesson(lessonId) {
    const meta = lessonMap.get(lessonId);
    if (!meta) {
      appView.innerHTML = `
        <div class="empty-state">
          <p><strong>Lezione non trovata.</strong></p>
          <p><a href="#summary">Torna al sommario di ${escapeHtml(syllabus.macroarea)}</a></p>
        </div>
      `;
      return;
    }

    // Auto-expand current module in sidebar
    state.expandedModules.add(meta.moduleId);

    const mod = moduleMap.get(meta.moduleId);
    const data = window.TOLC_LESSONS[lessonId];
    const done = isLessonDone(lessonId);

    const idx = allLessons.findIndex((l) => l.id === lessonId);
    const prevLesson = idx > 0 ? allLessons[idx - 1] : null;
    const nextLesson = idx >= 0 && idx < allLessons.length - 1 ? allLessons[idx + 1] : null;

    const prereqHtml =
      meta.prerequisites.length > 0
        ? meta.prerequisites
            .map((pid) => {
              const p = lessonMap.get(pid);
              return p
                ? `<a class="dep-chip" href="#lesson/${encodeURIComponent(pid)}">${escapeHtml(p.code)} — ${escapeHtml(p.title)}</a>`
                : `<span class="dep-none">${escapeHtml(pid)}</span>`;
            })
            .join("")
        : `<span class="dep-none">Nessun prerequisito interno</span>`;

    const unlocksHtml =
      meta.unlocks.length > 0
        ? meta.unlocks
            .map((uid) => {
              const u = lessonMap.get(uid);
              return u
                ? `<a class="dep-chip" href="#lesson/${encodeURIComponent(uid)}">${escapeHtml(u.code)} — ${escapeHtml(u.title)}</a>`
                : `<span class="dep-none">${escapeHtml(uid)}</span>`;
            })
            .join("")
        : `<span class="dep-none">Lezione conclusiva della macroarea</span>`;

    const headerHtml = `
      <header class="lesson-header">
        <div class="lesson-header-top">
          <div class="lesson-meta-tags">
            <span class="lesson-code-tag">${escapeHtml(meta.code)}</span>
            <span>Modulo ${mod ? mod.number : ""}: ${escapeHtml(mod ? mod.title : "")}</span>
            <span>· ~${meta.estimatedMinutes} min</span>
            ${meta.isIntegration ? `<span class="badge badge-integration">Integrazione TOLC-I</span>` : ""}
          </div>
          <button type="button" id="lesson-done-btn" class="done-toggle-btn${done ? " is-done" : ""}" aria-pressed="${done}">
            ${done ? "✓ Completata" : "Segna come completata"}
          </button>
        </div>
        <h1 class="lesson-title">${escapeHtml(meta.title)}</h1>
        <p class="lesson-subtitle">${escapeHtml(meta.subtitle)}</p>
        <div class="deps-bar">
          <div class="deps-group"><span class="deps-label">Prerequisiti:</span>${prereqHtml}</div>
          <div class="deps-group"><span class="deps-label">Sblocca →</span>${unlocksHtml}</div>
        </div>
      </header>
    `;

    const footerNavHtml = `
      <nav class="lesson-footer-nav" aria-label="Navigazione tra lezioni">
        ${
          prevLesson
            ? `<a class="footer-nav-btn prev" href="#lesson/${encodeURIComponent(prevLesson.id)}">
                 <span class="footer-nav-kicker">← Lezione precedente</span>
                 <span class="footer-nav-label">${escapeHtml(prevLesson.code)} — ${escapeHtml(prevLesson.title)}</span>
               </a>`
            : `<div></div>`
        }
        <a class="footer-nav-btn center" href="#summary">Torna al sommario</a>
        ${
          nextLesson
            ? `<a class="footer-nav-btn next" href="#lesson/${encodeURIComponent(nextLesson.id)}">
                 <span class="footer-nav-kicker">Lezione successiva →</span>
                 <span class="footer-nav-label">${escapeHtml(nextLesson.code)} — ${escapeHtml(nextLesson.title)}</span>
               </a>`
            : `<div></div>`
        }
      </nav>
    `;

    if (!data || !data.sections) {
      appView.innerHTML = `
        ${headerHtml}
        <div class="empty-state">
          <p><strong>Contenuto della lezione non ancora disponibile.</strong></p>
          <p>Il file <code>js/lessons/${escapeHtml(meta.id)}.js</code> non è ancora stato caricato.</p>
        </div>
        ${footerNavHtml}
      `;
      const doneBtn = document.getElementById("lesson-done-btn");
      if (doneBtn) doneBtn.addEventListener("click", () => toggleLessonDone(lessonId));
      return;
    }

    const exercises = Array.isArray(data.exercises) ? data.exercises : [];

    const exercisesHtml = exercises
      .map((ex, i) => {
        const num = i + 1;
        const optionsHtml =
          Array.isArray(ex.options) && ex.options.length > 0
            ? `<ul class="tolc-options">${ex.options
                .map((opt) => `<li><strong>${escapeHtml(opt.label)})</strong> ${opt.text}</li>`)
                .join("")}</ul>`
            : "";
        return `
          <article class="exercise-card" id="ex-${num}">
            <div class="exercise-head">
              <div class="exercise-title-group">
                <span>Esercizio ${num}</span>
                ${levelBadge(ex.level)}
              </div>
              <a href="#sol-${num}" class="jump-solution-link" data-open-solution="${num}">Vai alla soluzione ↓</a>
            </div>
            <div class="exercise-prompt">${ex.prompt}</div>
            ${optionsHtml}
          </article>
        `;
      })
      .join("");

    const solutionsHtml = exercises
      .map((ex, i) => {
        const num = i + 1;
        const answerBanner = ex.correctOption
          ? `<div class="solution-answer-banner">Risposta corretta: ${escapeHtml(ex.correctOption)}</div>`
          : ex.answer
            ? `<div class="solution-answer-banner">Risultato: ${ex.answer}</div>`
            : "";
        return `
          <div class="solution-card" id="sol-${num}">
            <button type="button" class="solution-toggle" aria-expanded="false" aria-controls="sol-body-${num}" data-sol-index="${num}">
              <span>Soluzione Esercizio ${num}</span>
              <span class="solution-toggle-meta">
                ${levelBadge(ex.level)}
                <span class="solution-action-label">Mostra soluzione</span>
              </span>
            </button>
            <div class="solution-body" id="sol-body-${num}" hidden>
              ${answerBanner}
              <div>${ex.solution}</div>
            </div>
          </div>
        `;
      })
      .join("");

    const sectionTitles = [
      "Introduzione e obiettivi didattici",
      "Spiegazione teorica approfondita",
      "Definizioni e terminologia specifica",
      "Formule, proprietà, regole e relativi ambiti di applicazione",
      "Dimostrazioni e motivazioni teoriche",
      "Esempi svolti passo-passo",
      "Rappresentazioni visive e schemi didattici",
      "Errori frequenti e relative spiegazioni",
      "Esercizi progressivi",
      "Soluzioni consultabili separatamente",
      "Riepilogo dei concetti fondamentali"
    ];

    const tocHtml = `
      <nav class="lesson-toc" aria-label="Indice delle sezioni">
        <p class="lesson-toc-title">Struttura della lezione (11 sezioni)</p>
        <ol class="lesson-toc-list">
          ${sectionTitles
            .map((title, i) => `<li><a href="#sec-${i + 1}">${i + 1}. ${escapeHtml(title)}</a></li>`)
            .join("")}
        </ol>
      </nav>
    `;

    appView.innerHTML = `
      ${headerHtml}
      ${tocHtml}

      <section class="lesson-section" id="sec-1">
        <h2><span class="section-num">1</span> ${escapeHtml(sectionTitles[0])}</h2>
        ${data.sections.intro}
      </section>

      <section class="lesson-section" id="sec-2">
        <h2><span class="section-num">2</span> ${escapeHtml(sectionTitles[1])}</h2>
        ${data.sections.theory}
      </section>

      <section class="lesson-section" id="sec-3">
        <h2><span class="section-num">3</span> ${escapeHtml(sectionTitles[2])}</h2>
        ${data.sections.definitions}
      </section>

      <section class="lesson-section" id="sec-4">
        <h2><span class="section-num">4</span> ${escapeHtml(sectionTitles[3])}</h2>
        ${data.sections.formulas}
      </section>

      <section class="lesson-section" id="sec-5">
        <h2><span class="section-num">5</span> ${escapeHtml(sectionTitles[4])}</h2>
        ${data.sections.proofs}
      </section>

      <section class="lesson-section" id="sec-6">
        <h2><span class="section-num">6</span> ${escapeHtml(sectionTitles[5])}</h2>
        ${data.sections.examples}
      </section>

      <section class="lesson-section" id="sec-7">
        <h2><span class="section-num">7</span> ${escapeHtml(sectionTitles[6])}</h2>
        ${data.sections.visuals}
      </section>

      <section class="lesson-section" id="sec-8">
        <h2><span class="section-num">8</span> ${escapeHtml(sectionTitles[7])}</h2>
        ${data.sections.errors}
      </section>

      <section class="lesson-section" id="sec-9">
        <h2><span class="section-num">9</span> ${escapeHtml(sectionTitles[8])}</h2>
        ${exercisesHtml}
      </section>

      <section class="lesson-section" id="sec-10">
        <h2><span class="section-num">10</span> ${escapeHtml(sectionTitles[9])}</h2>
        <div class="solutions-toolbar">
          <p class="solutions-note">Le soluzioni sono nascoste di default per permetterti di provare prima in autonomia.</p>
          <button type="button" class="btn-secondary" id="toggle-all-solutions" data-expanded="false">Mostra tutte le soluzioni</button>
        </div>
        ${solutionsHtml}
      </section>

      <section class="lesson-section" id="sec-11">
        <h2><span class="section-num">11</span> ${escapeHtml(sectionTitles[10])}</h2>
        ${data.sections.summary}
      </section>

      ${footerNavHtml}
    `;

    // Render KaTeX across visible content
    renderMath(appView);

    // Wire internal TOC links with smooth scrolling (without breaking hash routing)
    appView.querySelectorAll('.lesson-toc a[href^="#sec-"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href").slice(1);
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Wire lesson completion toggle
    const doneBtn = document.getElementById("lesson-done-btn");
    if (doneBtn) {
      doneBtn.addEventListener("click", () => toggleLessonDone(lessonId));
    }

    // Wire individual solution toggles
    function setSolutionOpen(btn, open) {
      const targetId = btn.getAttribute("aria-controls");
      const body = document.getElementById(targetId);
      const label = btn.querySelector(".solution-action-label");
      btn.setAttribute("aria-expanded", String(open));
      if (body) {
        body.hidden = !open;
        if (open) renderMath(body);
      }
      if (label) label.textContent = open ? "Nascondi soluzione" : "Mostra soluzione";
    }

    function syncMasterButton() {
      const master = document.getElementById("toggle-all-solutions");
      if (!master) return;
      const toggles = Array.from(appView.querySelectorAll(".solution-toggle"));
      const allOpen = toggles.length > 0 && toggles.every((b) => b.getAttribute("aria-expanded") === "true");
      master.setAttribute("data-expanded", String(allOpen));
      master.textContent = allOpen ? "Nascondi tutte le soluzioni" : "Mostra tutte le soluzioni";
    }

    appView.querySelectorAll(".solution-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        setSolutionOpen(btn, !isOpen);
        syncMasterButton();
      });
    });

    const masterBtn = document.getElementById("toggle-all-solutions");
    if (masterBtn) {
      masterBtn.addEventListener("click", () => {
        const shouldOpen = masterBtn.getAttribute("data-expanded") !== "true";
        appView.querySelectorAll(".solution-toggle").forEach((btn) => setSolutionOpen(btn, shouldOpen));
        syncMasterButton();
      });
    }

    // Jump links from exercise to solution automatically open the target solution
    appView.querySelectorAll("[data-open-solution]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const num = link.getAttribute("data-open-solution");
        const solCard = document.getElementById(`sol-${num}`);
        const solBtn = solCard ? solCard.querySelector(".solution-toggle") : null;
        if (solBtn) {
          setSolutionOpen(solBtn, true);
          syncMasterButton();
        }
        if (solCard) {
          solCard.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function isInternalAnchorHash(raw) {
    return /^(sec|ex|sol)-\d+$/.test(raw);
  }

  function parseHash() {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw || raw === "summary") {
      return { type: "summary", lessonId: null };
    }
    if (raw.startsWith("lesson/")) {
      const id = decodeURIComponent(raw.slice("lesson/".length));
      if (lessonMap.has(id)) {
        return { type: "lesson", lessonId: id };
      }
    }
    return { type: "summary", lessonId: null };
  }

  function handleRouteChange() {
    const raw = window.location.hash.replace(/^#/, "");
    if (state.activeRoute.type === "lesson" && isInternalAnchorHash(raw)) {
      const target = document.getElementById(raw);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    state.activeRoute = parseHash();
    if (state.activeRoute.type === "lesson") {
      const meta = lessonMap.get(state.activeRoute.lessonId);
      if (meta) {
        state.expandedModules.add(meta.moduleId);
        document.title = `${meta.code} ${meta.title} — ${syllabus.macroarea}`;
      }
      renderLesson(state.activeRoute.lessonId);
    } else {
      document.title = `${syllabus.macroarea} — Piattaforma Didattica TOLC-I`;
      renderSummary();
    }
    renderBreadcrumb();
    renderSidebar();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  // Mobile sidebar controls
  if (menuToggleBtn) {
    menuToggleBtn.addEventListener("click", () => {
      if (sidebarEl.classList.contains("is-open")) {
        closeMobileSidebar();
      } else {
        openMobileSidebar();
      }
    });
  }
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", closeMobileSidebar);
  }

  window.addEventListener("hashchange", handleRouteChange);
  handleRouteChange();
})();
