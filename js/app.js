(function () {
  "use strict";

  const catalog = window.TOLC_CATALOG;
  if (!catalog || !Array.isArray(catalog.sections)) {
    return;
  }

  const sectionMap = new Map();
  const allAreas = [];

  catalog.sections.forEach((sec) => {
    sectionMap.set(sec.id, sec);
    sec.areas.forEach((area) => {
      allAreas.push({ section: sec, area: area });
    });
  });

  const state = {
    expandedSections: new Set(catalog.sections.map((s) => s.id)),
    activeSectionId: "all", // "all" | section.id
    statusFilter: "all", // "all" | "available" | "planned" | "not-started" | "in-progress" | "completed"
    searchQuery: ""
  };

  // DOM references
  const sidebarEl = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const menuToggleBtn = document.getElementById("menu-toggle");
  const sidebarNav = document.getElementById("sidebar-nav");
  const sidebarAllBtn = document.getElementById("sidebar-all-btn");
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

  function normalizeText(str) {
    return String(str == null ? "" : str)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function formatDuration(minutes) {
    if (!minutes || minutes <= 0) return "—";
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h === 0) return `${m}m`;
    if (m === 0) return `${h}h`;
    return `${h}h ${m}m`;
  }

  function readAreaCompletedCount(area) {
    if (!area || area.status !== "available" || !area.storageKey) {
      return 0;
    }
    try {
      const raw = window.localStorage.getItem(area.storageKey);
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return 0;
      const uniqueCount = new Set(parsed.filter((item) => typeof item === "string" && item.length > 0)).size;
      return Math.min(uniqueCount, area.lessonsCount);
    } catch (_err) {
      return 0;
    }
  }

  function getGlobalMetrics() {
    let availableAreas = 0;
    let totalModules = 0;
    let totalLessons = 0;
    let totalIntegrations = 0;
    let totalMinutes = 0;
    let completedLessons = 0;

    allAreas.forEach(({ area }) => {
      if (area.status === "available") {
        availableAreas += 1;
        totalModules += area.modulesCount;
        totalLessons += area.lessonsCount;
        totalIntegrations += area.integrationsCount;
        totalMinutes += area.totalMinutes;
        completedLessons += readAreaCompletedCount(area);
      }
    });

    const progressPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    return {
      totalAreas: allAreas.length,
      availableAreas,
      plannedAreas: allAreas.length - availableAreas,
      totalModules,
      totalLessons,
      totalIntegrations,
      totalMinutes,
      completedLessons,
      progressPct
    };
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

  function parseRouteFromHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#section\/([a-z0-9-]+)$/i);
    if (match && sectionMap.has(match[1])) {
      return match[1];
    }
    return "all";
  }

  function setActiveSection(sectionId, updateHash) {
    const validId = sectionId !== "all" && sectionMap.has(sectionId) ? sectionId : "all";
    state.activeSectionId = validId;
    if (validId !== "all") {
      state.expandedSections.add(validId);
    }
    if (updateHash) {
      const targetHash = validId === "all" ? "#all" : `#section/${encodeURIComponent(validId)}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }
    renderBreadcrumb();
    renderSidebar();
    syncToolbarButtons();
    renderCatalogResults();
  }

  function updateProgressUI(metrics) {
    progressText.textContent = `${metrics.completedLessons} / ${metrics.totalLessons} completate`;
    progressFill.style.width = `${metrics.progressPct}%`;
    progressTrack.setAttribute("aria-valuenow", String(metrics.progressPct));

    const statProgVal = document.getElementById("stat-progress-value");
    const statProgSub = document.getElementById("stat-progress-sub");
    if (statProgVal) {
      statProgVal.textContent = `${metrics.completedLessons} / ${metrics.totalLessons}`;
    }
    if (statProgSub) {
      statProgSub.textContent = `${metrics.progressPct}% completato`;
    }
  }

  function renderBreadcrumb() {
    if (state.activeSectionId === "all") {
      breadcrumbEl.innerHTML = `
        <span>TOLC-I</span>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">Indice delle macroaree</span>
      `;
      return;
    }
    const sec = sectionMap.get(state.activeSectionId);
    breadcrumbEl.innerHTML = `
      <span>TOLC-I</span>
      <span class="breadcrumb-sep">/</span>
      <a href="#all" data-reset-section="true">Indice delle macroaree</a>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">${escapeHtml(sec.title)}</span>
    `;
  }

  function renderSidebar() {
    const metrics = getGlobalMetrics();
    updateProgressUI(metrics);

    sidebarAllBtn.classList.toggle("is-active", state.activeSectionId === "all");

    const html = catalog.sections
      .map((sec) => {
        const isExpanded = state.expandedSections.has(sec.id);
        const availCount = sec.areas.filter((a) => a.status === "available").length;
        const itemsHtml = sec.areas
          .map((area) => {
            if (area.status === "available") {
              const done = readAreaCompletedCount(area);
              const isFull = area.lessonsCount > 0 && done >= area.lessonsCount;
              const isStarted = done > 0 && !isFull;
              const cls = `nav-lesson-link${isFull ? " is-done" : ""}${isStarted ? " is-started" : ""}`;
              return `
                <li>
                  <a href="${escapeHtml(area.href)}" class="${cls}">
                    <span class="nav-status-dot" aria-hidden="true">${isFull ? "✓" : ""}</span>
                    <span class="nav-lesson-title">${escapeHtml(area.title)}</span>
                    <span class="nav-mini-meta">${done}/${area.lessonsCount}</span>
                  </a>
                </li>
              `;
            }

            return `
              <li>
                <span class="nav-lesson-link is-planned" aria-disabled="true" title="Piattaforma in preparazione">
                  <span class="nav-status-dot" aria-hidden="true"></span>
                  <span class="nav-lesson-title">${escapeHtml(area.title)}</span>
                  <span class="nav-wip-tag">In prep.</span>
                </span>
              </li>
            `;
          })
          .join("");

        return `
          <div class="nav-module">
            <button type="button" class="nav-module-toggle" data-section-id="${escapeHtml(sec.id)}" aria-expanded="${isExpanded}">
              <span class="nav-module-heading">
                <span class="nav-module-num">${escapeHtml(sec.code)}</span>${escapeHtml(sec.title)}
              </span>
              <span class="nav-module-count">${availCount}/${sec.areas.length}<span class="nav-module-chevron">${isExpanded ? "▾" : "▸"}</span></span>
            </button>
            <ul class="nav-lesson-list"${isExpanded ? "" : " hidden"}>
              ${itemsHtml}
            </ul>
          </div>
        `;
      })
      .join("");

    sidebarNav.innerHTML = html;
  }

  function areaMatchesSearch(sec, area, normQuery) {
    if (!normQuery) return true;
    const haystack = normalizeText(
      [
        sec.title,
        area.title,
        area.code,
        area.description,
        area.folder,
        (area.modules || []).join(" "),
        (area.recommendedPrereqs || []).join(" ")
      ].join(" ")
    );
    return haystack.includes(normQuery);
  }

  function areaMatchesStatus(area) {
    if (state.statusFilter === "all") return true;
    if (state.statusFilter === "available") return area.status === "available";
    if (state.statusFilter === "planned") return area.status === "planned";
    if (area.status !== "available") return false;
    const done = readAreaCompletedCount(area);
    if (state.statusFilter === "not-started") return done === 0;
    if (state.statusFilter === "in-progress") return done > 0 && done < area.lessonsCount;
    if (state.statusFilter === "completed") return area.lessonsCount > 0 && done >= area.lessonsCount;
    return true;
  }

  function renderAreaCard(area) {
    if (area.status === "available") {
      const done = readAreaCompletedCount(area);
      const pct = area.lessonsCount > 0 ? Math.round((done / area.lessonsCount) * 100) : 0;
      const isFull = area.lessonsCount > 0 && done >= area.lessonsCount;
      const isStarted = done > 0 && !isFull;
      const stateCls = isFull ? " is-completed" : isStarted ? " is-started" : "";
      const statusBadge = isFull
        ? `<span class="badge badge-available">Completata</span>`
        : isStarted
          ? `<span class="badge badge-started">Avviata · ${pct}%</span>`
          : `<span class="badge badge-available">Disponibile</span>`;

      const intBadge =
        area.integrationsCount > 0
          ? `<span class="badge badge-integration">${area.integrationsCount} integrazioni TOLC-I</span>`
          : "";

      const modulePills = area.modules
        .map((title) => `<span class="subtopic-pill">${escapeHtml(title)}</span>`)
        .join("");

      const prereqText =
        area.recommendedPrereqs && area.recommendedPrereqs.length > 0
          ? `<span><strong>Prerequisiti consigliati:</strong> ${escapeHtml(area.recommendedPrereqs.join(", "))}</span>`
          : `<span><strong>Prerequisiti:</strong> nessuno (punto di ingresso)</span>`;

      return `
        <article class="area-card is-available${stateCls}">
          <div class="area-card-main">
            <div class="area-card-top">
              <span class="area-code-tag">${escapeHtml(area.code)}</span>
              <a href="${escapeHtml(area.href)}" class="area-card-title">${escapeHtml(area.title)}</a>
              ${statusBadge}
              ${intBadge}
            </div>
            <p class="area-card-desc">${escapeHtml(area.description)}</p>
            <div class="module-pills" aria-label="Moduli contenuti">
              ${modulePills}
            </div>
            <div class="area-card-meta">
              <span>${area.modulesCount} moduli · ${area.lessonsCount} lezioni</span>
              ${prereqText}
              <span><code>${escapeHtml(area.folder)}</code></span>
            </div>
          </div>
          <div class="area-card-side">
            <div class="area-progress-box">
              <div class="area-progress-meta">
                <span>Progresso</span>
                <strong>${done} / ${area.lessonsCount}</strong>
              </div>
              <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
                <div class="progress-fill" style="width: ${pct}%;"></div>
              </div>
              <div class="area-duration">Stima studio: ~${formatDuration(area.totalMinutes)}</div>
            </div>
            <a href="${escapeHtml(area.href)}" class="open-area-btn">Apri macroarea →</a>
          </div>
        </article>
      `;
    }

    const prereqText =
      area.recommendedPrereqs && area.recommendedPrereqs.length > 0
        ? `<span><strong>Prerequisiti consigliati:</strong> ${escapeHtml(area.recommendedPrereqs.join(", "))}</span>`
        : `<span><strong>Prerequisiti:</strong> nessuno</span>`;

    return `
      <article class="area-card is-planned">
        <div class="area-card-main">
          <div class="area-card-top">
            <span class="area-code-tag">${escapeHtml(area.code)}</span>
            <span class="area-card-title">${escapeHtml(area.title)}</span>
            <span class="badge badge-planned">In preparazione</span>
          </div>
          <p class="area-card-desc">${escapeHtml(area.description)}</p>
          <div class="area-card-meta">
            ${prereqText}
            <span><code>${escapeHtml(area.folder)}</code></span>
          </div>
        </div>
        <div class="area-card-side">
          <span class="planned-pill">In preparazione</span>
          <p class="planned-side-note">La cartella è predisposta ma non contiene ancora un sito didattico generato.</p>
        </div>
      </article>
    `;
  }

  function renderCatalogResults() {
    const container = document.getElementById("catalog-results");
    const countEl = document.getElementById("results-count");
    if (!container) return;

    const normQuery = normalizeText(state.searchQuery.trim());
    let matchedCount = 0;

    const blocksHtml = catalog.sections
      .filter((sec) => state.activeSectionId === "all" || sec.id === state.activeSectionId)
      .map((sec) => {
        const filteredAreas = sec.areas.filter(
          (area) => areaMatchesStatus(area) && areaMatchesSearch(sec, area, normQuery)
        );
        if (filteredAreas.length === 0) return "";
        matchedCount += filteredAreas.length;

        const availInSec = sec.areas.filter((a) => a.status === "available").length;
        const cardsHtml = filteredAreas.map(renderAreaCard).join("");

        return `
          <section class="section-block" aria-labelledby="sec-title-${escapeHtml(sec.id)}">
            <div class="section-block-header">
              <h2 class="section-block-title" id="sec-title-${escapeHtml(sec.id)}">
                <span class="section-code-tag">${escapeHtml(sec.code)}</span>
                <span>${escapeHtml(sec.title)}</span>
              </h2>
              <div class="section-exam-meta">
                <span class="meta-chip">${sec.questions} quesiti · ${sec.minutes} min</span>
                <span>${availInSec} / ${sec.areas.length} attive</span>
              </div>
            </div>
            <div class="area-cards">
              ${cardsHtml}
            </div>
          </section>
        `;
      })
      .join("");

    if (countEl) {
      countEl.textContent = `${matchedCount} / ${allAreas.length} macroaree`;
    }

    if (matchedCount === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Nessuna macroarea corrisponde ai filtri o alla ricerca corrente.</p>
          <button type="button" class="reset-filters-btn" id="empty-reset-btn">Ripristina filtri</button>
        </div>
      `;
      const resetBtn = document.getElementById("empty-reset-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", resetFilters);
      }
      return;
    }

    container.innerHTML = blocksHtml;
  }

  function syncToolbarButtons() {
    document.querySelectorAll("[data-status-filter]").forEach((btn) => {
      const active = btn.getAttribute("data-status-filter") === state.statusFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-section-filter]").forEach((btn) => {
      const active = btn.getAttribute("data-section-filter") === state.activeSectionId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function resetFilters() {
    state.statusFilter = "all";
    state.searchQuery = "";
    const input = document.getElementById("search-input");
    if (input) {
      input.value = "";
    }
    setActiveSection("all", true);
  }

  function buildMainShell() {
    const metrics = getGlobalMetrics();
    const totalQuestions = catalog.sections.reduce((acc, s) => acc + s.questions, 0);
    const totalExamMinutes = catalog.sections.reduce((acc, s) => acc + s.minutes, 0);

    const examRowsHtml = catalog.sections
      .map(
        (sec) => `
          <tr>
            <td><strong>${escapeHtml(sec.title)}</strong></td>
            <td>${sec.questions}</td>
            <td>${sec.minutes} min</td>
            <td>${escapeHtml(sec.scoring)}</td>
            <td><code>${escapeHtml(sec.folder)}</code></td>
          </tr>
        `
      )
      .join("");

    const sectionChipsHtml = [
      `<button type="button" class="filter-btn" data-section-filter="all">Tutte le sezioni</button>`
    ]
      .concat(
        catalog.sections.map(
          (sec) =>
            `<button type="button" class="filter-btn" data-section-filter="${escapeHtml(sec.id)}">${escapeHtml(sec.title)}</button>`
        )
      )
      .join("");

    const activeSubLabel =
      metrics.plannedAreas === 0
        ? "Tutte le 5 sezioni coperte"
        : `${metrics.plannedAreas} in preparazione`;

    const statusChipsHtml =
      metrics.plannedAreas === 0
        ? `
            <button type="button" class="filter-btn" data-status-filter="all">Tutte</button>
            <button type="button" class="filter-btn" data-status-filter="not-started">Da iniziare</button>
            <button type="button" class="filter-btn" data-status-filter="in-progress">In corso</button>
            <button type="button" class="filter-btn" data-status-filter="completed">Completate</button>
          `
        : `
            <button type="button" class="filter-btn" data-status-filter="all">Tutte</button>
            <button type="button" class="filter-btn" data-status-filter="available">Disponibili</button>
            <button type="button" class="filter-btn" data-status-filter="planned">In preparazione</button>
            <button type="button" class="filter-btn" data-status-filter="in-progress">Avviate</button>
          `;

    appView.innerHTML = `
      <header class="summary-header">
        <p class="eyebrow">${escapeHtml(catalog.edition)}</p>
        <h1 class="page-title">${escapeHtml(catalog.title)}</h1>
        <p class="page-lead">${escapeHtml(catalog.subtitle)}</p>

        <div class="stats-row" aria-label="Riepilogo piattaforma">
          <div class="stat-card">
            <div class="stat-value">${metrics.availableAreas} / ${metrics.totalAreas}</div>
            <div class="stat-label">Macroaree attive</div>
            <div class="stat-sub">${activeSubLabel}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${metrics.totalLessons}</div>
            <div class="stat-label">Lezioni disponibili</div>
            <div class="stat-sub">${metrics.totalModules} moduli · ${metrics.totalIntegrations} integrazioni</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="stat-progress-value">${metrics.completedLessons} / ${metrics.totalLessons}</div>
            <div class="stat-label">Avanzamento studio</div>
            <div class="stat-sub" id="stat-progress-sub">${metrics.progressPct}% completato</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${totalQuestions} quesiti</div>
            <div class="stat-label">Esame TOLC-I</div>
            <div class="stat-sub">${totalExamMinutes} minuti complessivi</div>
          </div>
        </div>
      </header>

      <details class="exam-details">
        <summary>Struttura ufficiale e criteri di punteggio TOLC-I</summary>
        <div class="exam-details-body">
          <div class="exam-table-wrap">
            <table class="exam-table">
              <thead>
                <tr>
                  <th>Sezione</th>
                  <th>Quesiti</th>
                  <th>Tempo</th>
                  <th>Punteggio (✓ / – / ✗)</th>
                  <th>Cartella</th>
                </tr>
              </thead>
              <tbody>
                ${examRowsHtml}
              </tbody>
            </table>
          </div>
          <p class="exam-note">
            <strong>Regole CISIA:</strong> ${escapeHtml(catalog.examInfo.standardSummary)} (${escapeHtml(catalog.examInfo.standardScoring)}).
            ${escapeHtml(catalog.examInfo.englishSummary)} (${escapeHtml(catalog.examInfo.englishScoring)}).
          </p>
        </div>
      </details>

      <section class="toolbar" aria-label="Ricerca e filtri macroaree">
        <div class="search-input-wrap">
          <input
            type="search"
            id="search-input"
            class="search-input"
            placeholder="Cerca macroarea, modulo, prerequisito o cartella..."
            aria-label="Cerca tra le macroaree"
            autocomplete="off"
          >
        </div>
        <div class="filter-row">
          <div class="filter-chips" role="group" aria-label="Filtra per stato">
            <span class="filter-group-label">Stato</span>
            ${statusChipsHtml}
          </div>
          <span class="results-count" id="results-count" aria-live="polite"></span>
        </div>
        <div class="filter-row">
          <div class="filter-chips" role="group" aria-label="Filtra per sezione">
            <span class="filter-group-label">Sezione</span>
            ${sectionChipsHtml}
          </div>
        </div>
      </section>

      <div id="catalog-results"></div>

      <footer class="portal-footer">
        <p>Piattaforma autonoma compatibile con apertura diretta offline (<code>file://</code>) senza server né dipendenze esterne.</p>
        <p>I progressi sono letti automaticamente dal <code>localStorage</code> del browser per ciascuna macroarea.</p>
      </footer>
    `;

    // Bind toolbar events once (preserves #search-input focus during typing)
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        renderCatalogResults();
      });
    }

    appView.querySelectorAll("[data-status-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.statusFilter = btn.getAttribute("data-status-filter") || "all";
        syncToolbarButtons();
        renderCatalogResults();
      });
    });

    appView.querySelectorAll("[data-section-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const secId = btn.getAttribute("data-section-filter") || "all";
        setActiveSection(secId, true);
      });
    });
  }

  function refreshProgressAndViews() {
    renderSidebar();
    renderCatalogResults();
  }

  // Event delegation for sidebar section expand/collapse
  sidebarNav.addEventListener("click", (ev) => {
    const toggleBtn = ev.target.closest(".nav-module-toggle");
    if (toggleBtn) {
      const secId = toggleBtn.getAttribute("data-section-id");
      if (!secId) return;
      if (state.expandedSections.has(secId)) {
        state.expandedSections.delete(secId);
      } else {
        state.expandedSections.add(secId);
      }
      renderSidebar();
      return;
    }

    const link = ev.target.closest("a.nav-lesson-link");
    if (link) {
      closeMobileSidebar();
    }
  });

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

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && sidebarEl.classList.contains("is-open")) {
      closeMobileSidebar();
    }
  });

  // Hash navigation (brand link, "Tutte le sezioni", breadcrumb)
  window.addEventListener("hashchange", () => {
    const secId = parseRouteFromHash();
    setActiveSection(secId, false);
    closeMobileSidebar();
  });

  // Sync progress automatically when returning from a macroarea or other tab
  window.addEventListener("storage", refreshProgressAndViews);
  window.addEventListener("focus", refreshProgressAndViews);
  window.addEventListener("pageshow", refreshProgressAndViews);

  // Initialize
  state.activeSectionId = parseRouteFromHash();
  buildMainShell();
  renderBreadcrumb();
  renderSidebar();
  syncToolbarButtons();
  renderCatalogResults();
})();
