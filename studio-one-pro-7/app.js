(() => {
  const DATA = window.STUDIO_ONE_DATA;
  const STORAGE_KEY = "studio_one_pro_7_hub_v1";

  const defaultState = {
    activeTab: "challenge",
    activeDay: 1,
    activeChapter: 1,
    osMode: "win",
    constraints: {
      title: "",
      bpm: 95,
      key: "C Major / A Minor",
      lead: "Voice",
      ref: "",
    },
    notes: {
      worked: "",
      fought: "",
      next: "",
    },
    checkedSteps: {},      // { "d1-b1-0": true }
    completedDays: {},     // { "1": true }
    completedExercises: {},// { "1": true }
    watchedVideos: {},     // { videoId: true }
    quizBestStreak: 0,
  };

  let state = loadState();
  const videoMap = Object.fromEntries(DATA.videos.map(v => [v.id, v]));

  // Active block timers: { blockId: { remainingSec, intervalId, running } }
  const timers = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        constraints: { ...defaultState.constraints, ...(parsed.constraints || {}) },
        notes: { ...defaultState.notes, ...(parsed.notes || {}) },
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateProgressCounters();
  }

  // ==================== WEB AUDIO (METRONOME + TIMER CHIME) ====================
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playClick(accent = false) {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = accent ? 1200 : 820;
    gain.gain.setValueAtTime(accent ? 0.22 : 0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  }

  function playChime() {
    const ctx = getAudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.16, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.48);
    });
  }

  // Metronome + Tap Tempo
  let metroTimer = null;
  let metroBeat = 0;
  let tapTimes = [];

  function setBpm(val) {
    const clamped = Math.max(60, Math.min(160, Math.round(Number(val) || 95)));
    state.constraints.bpm = clamped;
    document.getElementById("songBpmSlider").value = clamped;
    document.getElementById("songBpmInput").value = clamped;
    document.getElementById("bpmReadout").textContent = `${clamped} BPM`;
    saveState();
    if (metroTimer) {
      stopMetronome();
      startMetronome();
    }
  }

  function startMetronome() {
    metroBeat = 0;
    const ms = 60000 / state.constraints.bpm;
    playClick(true);
    metroBeat = 1;
    metroTimer = setInterval(() => {
      playClick(metroBeat % 4 === 0);
      metroBeat = (metroBeat + 1) % 4;
    }, ms);
    document.getElementById("metronomeToggleBtn").textContent = "⏹ Stop";
    document.querySelector(".metronome-widget").classList.add("playing");
  }

  function stopMetronome() {
    clearInterval(metroTimer);
    metroTimer = null;
    document.getElementById("metronomeToggleBtn").textContent = "▶ Click";
    document.querySelector(".metronome-widget").classList.remove("playing");
  }

  // ==================== TABS & PROGRESS ====================
  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll(".nav-tab").forEach(btn => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach(p => {
      p.classList.toggle("active", p.id === `tab-${tabName}`);
    });
    window.scrollTo({ top: 0 });
    saveState();
  }

  function updateProgressCounters() {
    const daysDone = DATA.challengeDays.filter(d => state.completedDays[d.day]).length;
    const totalSteps = DATA.challengeDays.reduce((s, d) => s + d.blocks.reduce((bs, b) => bs + b.steps.length, 0), 0);
    const doneSteps = Object.values(state.checkedSteps).filter(Boolean).length;
    const exDone = DATA.chapters.filter(c => state.completedExercises[c.num]).length;
    const vidsDone = DATA.videos.filter(v => state.watchedVideos[v.id]).length;

    document.getElementById("navChallengeCount").textContent = `${daysDone}/7`;
    document.getElementById("navGuideCount").textContent = `${exDone}/12`;
    document.getElementById("navVideosCount").textContent = `${vidsDone}/${DATA.videos.length}`;

    const totalItems = totalSteps + 12 + DATA.videos.length;
    const doneItems = doneSteps + exDone + vidsDone;
    const pct = Math.round((doneItems / totalItems) * 100);
    document.getElementById("globalProgressText").textContent = `${pct}% Complete`;
    document.getElementById("globalProgressFill").style.width = `${pct}%`;
  }

  // ==================== VIDEO CARD HELPER ====================
  function renderVideoCard(v) {
    const watched = !!state.watchedVideos[v.id];
    const verClass = v.version === "7.2" ? "v72" : (v.version === "7" ? "v7" : "v-old");
    const verLabel = v.version === "General" ? "General" : `S1 ${v.version}`;
    const chTags = v.chapters.map(c => `<span class="v-badge">Ch. ${c}</span>`).join("");

    return `
      <div class="video-card ${watched ? "watched" : ""}">
        <div>
          <div class="video-card-title">${escapeHtml(v.title)}</div>
          <div class="video-meta" style="margin-top:0.45rem;">
            <span class="v-badge ${verClass}">${verLabel}</span>
            ${v.duration ? `<span class="v-badge">⏱ ${v.duration}</span>` : ""}
            ${chTags}
          </div>
        </div>
        <div class="video-actions">
          <a href="${v.url}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">▶ Watch on YouTube</a>
          <label class="toggle-check">
            <input type="checkbox" data-watch-vid="${v.id}" ${watched ? "checked" : ""} />
            <span>${watched ? "Watched" : "Mark watched"}</span>
          </label>
        </div>
      </div>
    `;
  }

  // ==================== TAB 1: 7-DAY CHALLENGE ====================
  function renderChallenge() {
    // Constraints inputs
    document.getElementById("songTitleInput").value = state.constraints.title;
    document.getElementById("songBpmSlider").value = state.constraints.bpm;
    document.getElementById("songBpmInput").value = state.constraints.bpm;
    document.getElementById("bpmReadout").textContent = `${state.constraints.bpm} BPM`;
    document.getElementById("songKeySelect").value = state.constraints.key;
    document.getElementById("songLeadSelect").value = state.constraints.lead;
    document.getElementById("songRefInput").value = state.constraints.ref;
    document.getElementById("noteWorked").value = state.notes.worked;
    document.getElementById("noteFought").value = state.notes.fought;
    document.getElementById("noteNext").value = state.notes.next;

    // 7-day strip
    const strip = document.getElementById("dayStrip");
    strip.innerHTML = DATA.challengeDays.map(d => {
      const totalSteps = d.blocks.reduce((sum, b) => sum + b.steps.length, 0);
      const doneSteps = d.blocks.reduce((sum, b) => sum + b.steps.filter((_, idx) => state.checkedSteps[`${b.id}-${idx}`]).length, 0);
      const pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;
      const isDone = !!state.completedDays[d.day];
      const isActive = state.activeDay === d.day;
      return `
        <button class="day-card-btn ${isActive ? "active" : ""} ${isDone ? "completed" : ""}" data-select-day="${d.day}">
          <div class="day-card-top">
            <span>DAY ${d.day}</span>
            <span>${isDone ? "✓ Done" : `${doneSteps}/${totalSteps}`}</span>
          </div>
          <div class="day-card-title">${escapeHtml(d.title)}</div>
          <div class="day-mini-bar"><div class="day-mini-fill" style="width:${isDone ? 100 : pct}%"></div></div>
        </button>
      `;
    }).join("");

    // Active day details
    const day = DATA.challengeDays.find(d => d.day === state.activeDay) || DATA.challengeDays[0];
    const totalMins = day.blocks.reduce((s, b) => s + b.minutes, 0);
    const isDayDone = !!state.completedDays[day.day];

    const blocksHtml = day.blocks.map(b => {
      if (!timers[b.id]) {
        timers[b.id] = { remainingSec: b.minutes * 60, intervalId: null, running: false };
      }
      const t = timers[b.id];
      const stepsHtml = b.steps.map((step, idx) => {
        const key = `${b.id}-${idx}`;
        const checked = !!state.checkedSteps[key];
        return `
          <label class="step-item ${checked ? "checked" : ""}">
            <input type="checkbox" data-step-key="${key}" ${checked ? "checked" : ""} />
            <span class="step-text">${formatInlineKeys(escapeHtml(step))}</span>
          </label>
        `;
      }).join("");

      return `
        <div class="block-card">
          <div class="block-header">
            <h3>${escapeHtml(b.title)} <span class="muted">(${b.minutes} min)</span></h3>
            <div class="timer-box ${t.running ? "running" : ""} ${t.remainingSec === 0 ? "done" : ""}" data-timer-box="${b.id}">
              <span class="timer-display" id="timer-${b.id}">${formatTime(t.remainingSec)}</span>
              <button class="btn btn-secondary btn-sm" data-timer-toggle="${b.id}">${t.running ? "Pause" : "Start"}</button>
              <button class="btn btn-ghost btn-sm" data-timer-reset="${b.id}" data-timer-mins="${b.minutes}">Reset</button>
            </div>
          </div>
          <div class="step-list">${stepsHtml}</div>
        </div>
      `;
    }).join("");

    const chPills = day.guideChapters.map(chNum => {
      const ch = DATA.chapters.find(c => c.num === chNum);
      return `<button class="chapter-pill" data-jump-chapter="${chNum}">📘 Guide Ch. ${chNum}: ${escapeHtml(ch ? ch.title : "")}</button>`;
    }).join("");

    const watchHtml = day.videoIds
      .map(id => videoMap[id])
      .filter(Boolean)
      .map(renderVideoCard)
      .join("");

    document.getElementById("dayContent").innerHTML = `
      <div class="day-header-card">
        <div class="day-header-top">
          <div>
            <h2>Day ${day.day}: ${escapeHtml(day.title)}</h2>
            <p class="day-goal">${escapeHtml(day.goal)}</p>
          </div>
          <span class="badge-pro">~${totalMins} MIN SESSION</span>
        </div>
        <div class="chapter-pills">
          <span class="muted" style="margin:0 0.25rem 0 0;">Linked chapters:</span>
          ${chPills}
        </div>
      </div>

      ${blocksHtml}

      <div class="done-gate">
        <div>
          <h4>✅ Deliverable &amp; "Done When" Test</h4>
          <p><strong>Deliverable:</strong> ${escapeHtml(day.deliverable)}</p>
          <p><strong>Done when:</strong> ${escapeHtml(day.doneWhen)}</p>
        </div>
        <label class="bounce-toggle">
          <input type="checkbox" data-complete-day="${day.day}" ${isDayDone ? "checked" : ""} />
          <span>${escapeHtml(day.bounceFile)} exported &amp; Day ${day.day} Complete</span>
        </label>
      </div>

      <div class="watch-strip">
        <h3>🎬 Watch Before Session or on Break (Quanta Playlist)</h3>
        <div class="watch-cards">${watchHtml}</div>
      </div>
    `;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function toggleBlockTimer(blockId) {
    const t = timers[blockId];
    if (!t) return;
    if (t.running) {
      clearInterval(t.intervalId);
      t.intervalId = null;
      t.running = false;
    } else {
      if (t.remainingSec <= 0) return;
      t.running = true;
      t.intervalId = setInterval(() => {
        t.remainingSec = Math.max(0, t.remainingSec - 1);
        const disp = document.getElementById(`timer-${blockId}`);
        if (disp) disp.textContent = formatTime(t.remainingSec);
        if (t.remainingSec === 0) {
          clearInterval(t.intervalId);
          t.intervalId = null;
          t.running = false;
          playChime();
          const box = document.querySelector(`[data-timer-box="${blockId}"]`);
          if (box) { box.classList.remove("running"); box.classList.add("done"); }
          const btn = document.querySelector(`[data-timer-toggle="${blockId}"]`);
          if (btn) btn.textContent = "Done!";
        }
      }, 1000);
    }
    const box = document.querySelector(`[data-timer-box="${blockId}"]`);
    if (box) box.classList.toggle("running", t.running);
    const btn = document.querySelector(`[data-timer-toggle="${blockId}"]`);
    if (btn) btn.textContent = t.running ? "Pause" : "Start";
  }

  function resetBlockTimer(blockId, mins) {
    const t = timers[blockId];
    if (!t) return;
    clearInterval(t.intervalId);
    t.intervalId = null;
    t.running = false;
    t.remainingSec = mins * 60;
    const disp = document.getElementById(`timer-${blockId}`);
    if (disp) disp.textContent = formatTime(t.remainingSec);
    const box = document.querySelector(`[data-timer-box="${blockId}"]`);
    if (box) { box.classList.remove("running", "done"); }
    const btn = document.querySelector(`[data-timer-toggle="${blockId}"]`);
    if (btn) btn.textContent = "Start";
  }

  // ==================== TAB 2: 12-CHAPTER GUIDE ====================
  function renderGuide() {
    const query = (document.getElementById("guideSearchInput").value || "").trim().toLowerCase();
    const listEl = document.getElementById("chapterList");
    const metaEl = document.getElementById("guideSearchMeta");

    const matchingChapters = DATA.chapters.filter(c => {
      if (!query) return true;
      const blob = JSON.stringify(c).toLowerCase();
      return blob.includes(query);
    });

    metaEl.textContent = query ? `${matchingChapters.length} of 12 chapters match "${query}"` : "12 chapters · 76 sections";

    listEl.innerHTML = matchingChapters.map(c => {
      const active = c.num === state.activeChapter;
      const done = !!state.completedExercises[c.num];
      return `
        <button class="chapter-btn ${active ? "active" : ""}" data-select-chapter="${c.num}">
          <span><span class="ch-num">${String(c.num).padStart(2, "0")}</span>${escapeHtml(c.title)}</span>
          ${done ? `<span class="ch-done-dot" title="Exercise completed">✓</span>` : ""}
        </button>
      `;
    }).join("");

    const ch = matchingChapters.find(c => c.num === state.activeChapter) || matchingChapters[0];
    const reader = document.getElementById("guideReader");
    if (!ch) {
      reader.innerHTML = `<p class="muted">No chapters match "${escapeHtml(query)}".</p>`;
      return;
    }

    const renderBlocks = (blocks) => blocks.map(b => {
      if (b.type === "p") return `<p>${highlightText(formatInlineKeys(escapeHtml(b.text)), query)}</p>`;
      if (b.type === "subhead") return `<div class="guide-subhead">${highlightText(escapeHtml(b.text), query)}</div>`;
      if (b.type === "ol") return `<ol>${b.items.map(it => `<li>${highlightText(formatInlineKeys(escapeHtml(it)), query)}</li>`).join("")}</ol>`;
      if (b.type === "ul") return `<ul>${b.items.map(it => `<li>${highlightText(formatInlineKeys(escapeHtml(it)), query)}</li>`).join("")}</ul>`;
      return "";
    }).join("");

    const sectionsHtml = ch.sections.map(s => `
      <div class="guide-section" id="${s.id}">
        <h3>${escapeHtml(s.num)} ${highlightText(escapeHtml(s.title), query)}</h3>
        ${renderBlocks(s.blocks)}
      </div>
    `).join("");

    const exDone = !!state.completedExercises[ch.num];
    const watchHtml = ch.videoIds.map(id => videoMap[id]).filter(Boolean).map(renderVideoCard).join("");

    reader.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <h2>Chapter ${ch.num}: ${escapeHtml(ch.title)}</h2>
        <span class="badge-pro">PDF ${ch.pages}</span>
      </div>
      <div class="guide-intro">${renderBlocks(ch.intro)}</div>

      <div class="chapter-pills" style="margin-top:0.9rem;">
        ${ch.sections.map(s => `<a class="chapter-pill" href="#${s.id}">${escapeHtml(s.num)} ${escapeHtml(s.title)}</a>`).join("")}
      </div>

      ${sectionsHtml}

      ${ch.shortcuts.length ? `
        <div class="guide-shortcuts-box">
          <h4>⌨️ Key Shortcuts &amp; Settings</h4>
          <ul>${ch.shortcuts.map(s => `<li>${formatInlineKeys(escapeHtml(s))}</li>`).join("")}</ul>
        </div>
      ` : ""}

      ${ch.exercise ? `
        <div class="guide-exercise-box">
          <h4>
            <span>🧪 Hands-On Exercise</span>
            <label class="toggle-check" style="color:#fff;">
              <input type="checkbox" data-complete-ex="${ch.num}" ${exDone ? "checked" : ""} />
              <span>${exDone ? "Completed!" : "Mark exercise done"}</span>
            </label>
          </h4>
          <p style="margin:0;">${highlightText(escapeHtml(ch.exercise), query)}</p>
        </div>
      ` : ""}

      ${ch.closingNote ? `
        <div class="guide-shortcuts-box" style="border-color:rgba(59,158,255,0.4);">
          <h4 style="color:var(--accent);">📌 Closing Note (Fender Studio Pro 8)</h4>
          <p style="margin:0;">${escapeHtml(ch.closingNote)}</p>
        </div>
      ` : ""}

      <div class="watch-strip" style="margin-top:1.5rem;">
        <h3>🎬 Chapter ${ch.num} Source Videos (Quanta)</h3>
        <div class="watch-cards">${watchHtml}</div>
      </div>
    `;
  }

  // ==================== TAB 3: CHEAT SHEET & TRAINER ====================
  let quizActive = false;
  let quizStreak = 0;
  let quizCurrent = null;

  function renderCheatSheet() {
    const q = (document.getElementById("cheatSearchInput").value || "").trim().toLowerCase();
    const os = state.osMode;

    document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b.dataset.os === os));

    const grid = document.getElementById("cheatGrid");
    grid.innerHTML = DATA.cheatSheet.map(cat => {
      const items = cat.items.filter(it => {
        if (!q) return true;
        return (it[os] + " " + it.action + " " + cat.category).toLowerCase().includes(q);
      });
      if (!items.length) return "";
      return `
        <div class="cheat-card" style="border-top-color:${cat.color};">
          <h3 style="color:${cat.color};">${escapeHtml(cat.category)}</h3>
          ${items.map(it => `
            <div class="cheat-row">
              <div><kbd>${escapeHtml(it[os])}</kbd></div>
              <div>${escapeHtml(it.action)}</div>
            </div>
          `).join("")}
        </div>
      `;
    }).join("") || `<p class="muted">No shortcuts match "${escapeHtml(q)}".</p>`;
  }

  function startQuizQuestion() {
    const pool = DATA.cheatSheet.flatMap(c => c.items.filter(i => i.quiz).map(i => ({ ...i, category: c.category })));
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors = pool
      .filter(i => i[state.osMode] !== target[state.osMode])
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    quizCurrent = { target, options, answered: false };

    const panel = document.getElementById("quizPanel");
    panel.innerHTML = `
      <div class="quiz-top">
        <span class="badge-pro">${escapeHtml(target.category)} · ${state.osMode.toUpperCase()} KEYS</span>
        <div style="display:flex; gap:1rem; font-size:0.86rem;">
          <span>🔥 Streak: <strong>${quizStreak}</strong></span>
          <span>🏆 Best: <strong>${state.quizBestStreak}</strong></span>
        </div>
      </div>
      <div class="muted">What is the Studio One Pro 7 shortcut for:</div>
      <div class="quiz-prompt">${escapeHtml(target.action)}</div>
      <div class="quiz-options">
        ${options.map((opt, idx) => `
          <button class="quiz-opt" data-quiz-idx="${idx}">${escapeHtml(opt[state.osMode])}</button>
        `).join("")}
      </div>
      <div class="quiz-feedback" id="quizFeedback"></div>
    `;
  }

  // ==================== TAB 4: 63-VIDEO LIBRARY ====================
  function initVideoFilters() {
    const chSelect = document.getElementById("videoChapterFilter");
    DATA.chapters.forEach(c => {
      const opt = document.createElement("option");
      opt.value = String(c.num);
      opt.textContent = `Ch. ${c.num}: ${c.title}`;
      chSelect.appendChild(opt);
    });
  }

  function renderVideos() {
    const q = (document.getElementById("videoSearchInput").value || "").trim().toLowerCase();
    const ver = document.getElementById("videoVersionFilter").value;
    const ch = document.getElementById("videoChapterFilter").value;
    const unwatchedOnly = document.getElementById("videoUnwatchedOnly").checked;

    const totalMins = DATA.videos.reduce((s, v) => s + (v.minutes || 0), 0);
    const watchedList = DATA.videos.filter(v => state.watchedVideos[v.id]);
    const watchedMins = watchedList.reduce((s, v) => s + (v.minutes || 0), 0);

    document.getElementById("videoStatsBar").innerHTML = `
      <div class="stat-chip"><strong>${watchedList.length} / ${DATA.videos.length}</strong> videos watched</div>
      <div class="stat-chip"><strong>${(watchedMins / 60).toFixed(1)}h</strong> of <strong>${(totalMins / 60).toFixed(1)}h</strong> completed</div>
      <div class="stat-chip muted" style="margin:0;">All 63 source videos from the Quanta playlist</div>
    `;

    const filtered = DATA.videos.filter(v => {
      if (q && !v.title.toLowerCase().includes(q)) return false;
      if (ver === "7.2" && v.version !== "7.2") return false;
      if (ver === "7" && v.version !== "7") return false;
      if (ver === "older" && (v.version === "7.2" || v.version === "7" || v.version === "General")) return false;
      if (ch !== "all" && !v.chapters.includes(Number(ch))) return false;
      if (unwatchedOnly && state.watchedVideos[v.id]) return false;
      return true;
    });

    document.getElementById("videoGrid").innerHTML = filtered.length
      ? filtered.map(renderVideoCard).join("")
      : `<p class="muted">No videos match the current filters.</p>`;
  }

  // ==================== TAB 5: TROUBLESHOOTER & REVIEW ====================
  let wizardIdx = 0;
  let wizardShowFix = false;

  function renderTroubleshooter() {
    const wiz = document.getElementById("midiWizard");
    if (wizardIdx >= DATA.midiTroubleshooter.length) {
      wiz.innerHTML = `
        <div class="wizard-done">
          <strong>All 7 MIDI checkpoints passed!</strong>
          <p style="margin:0.4rem 0 0;">MIDI is arriving and your instrument is active. If you still hear nothing, play back an existing audio track to verify your audio interface / speaker output path.</p>
        </div>
      `;
    } else {
      const cur = DATA.midiTroubleshooter[wizardIdx];
      wiz.innerHTML = `
        <div class="wizard-step">
          <div class="wizard-step-num">Step ${cur.step} of ${DATA.midiTroubleshooter.length}</div>
          <div class="wizard-q">${escapeHtml(cur.question)}</div>
          <p class="muted" style="color:#cbd5e1;">${escapeHtml(cur.check)}</p>
          <div class="wizard-btns">
            <button class="btn btn-success btn-sm" id="wizYesBtn">✓ Yes — Next Step</button>
            <button class="btn btn-danger btn-sm" id="wizNoBtn">✕ No — Show Fix</button>
          </div>
          ${wizardShowFix ? `<div class="wizard-fix"><strong>Fix:</strong> ${escapeHtml(cur.fixIfNo)}</div>` : ""}
        </div>
      `;
    }

    document.getElementById("mysteryGrid").innerHTML = DATA.mysteryFeatures.map((m, i) => `
      <div class="mystery-card" data-mystery="${i}">
        <div class="mystery-symptom">
          <span>❓ ${escapeHtml(m.symptom)}</span>
          <span class="muted" style="margin:0;">Click</span>
        </div>
        <div class="mystery-answer hidden" id="mystery-ans-${i}">
          <div class="mystery-cause">Feature: ${escapeHtml(m.cause)}</div>
          <div style="margin-top:0.25rem;">${escapeHtml(m.fix)}</div>
        </div>
      </div>
    `).join("");

    document.getElementById("reviewAuditList").innerHTML = DATA.reviewAudit.map(a => `
      <div class="audit-item">
        <span class="audit-badge ${a.severity}">${a.severity === "fixed" ? "Fixed" : "Clarified"}</span>
        <strong>${escapeHtml(a.where)}</strong>
        <div>
          <div><strong>Found:</strong> ${escapeHtml(a.issue)}</div>
          <div class="muted" style="color:#cbd5e1; margin-top:0.2rem;"><strong>Resolution:</strong> ${escapeHtml(a.fix)}</div>
        </div>
      </div>
    `).join("");
  }

  // ==================== UTILITIES ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineKeys(html) {
    return html.replace(
      /\b(Ctrl\+Shift\+[A-Z]|Ctrl\+Alt\+[A-Z]|Ctrl\+,|Ctrl\+[A-Z]|Shift\+[A-Z]|Alt\+[A-Z]|Alt\+Num[12]|Caps Lock|Spacebar|F[235]|Num \*)\b/g,
      "<kbd>$1</kbd>"
    );
  }

  function highlightText(html, query) {
    if (!query || query.length < 2) return html;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return html.replace(new RegExp(`(${escaped})(?![^<]*>)`, "gi"), '<span class="highlight-mark">$1</span>');
  }

  // ==================== EVENT LISTENERS ====================
  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest(".nav-tab");
    if (tabBtn) { switchTab(tabBtn.dataset.tab); return; }

    const dayBtn = e.target.closest("[data-select-day]");
    if (dayBtn) { state.activeDay = Number(dayBtn.dataset.selectDay); saveState(); renderChallenge(); return; }

    const jumpCh = e.target.closest("[data-jump-chapter]");
    if (jumpCh) {
      state.activeChapter = Number(jumpCh.dataset.jumpChapter);
      switchTab("guide");
      renderGuide();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const chBtn = e.target.closest("[data-select-chapter]");
    if (chBtn) {
      state.activeChapter = Number(chBtn.dataset.selectChapter);
      saveState();
      renderGuide();
      return;
    }

    const tToggle = e.target.closest("[data-timer-toggle]");
    if (tToggle) { toggleBlockTimer(tToggle.dataset.timerToggle); return; }

    const tReset = e.target.closest("[data-timer-reset]");
    if (tReset) { resetBlockTimer(tReset.dataset.timerReset, Number(tReset.dataset.timerMins)); return; }

    const segBtn = e.target.closest(".seg-btn");
    if (segBtn) {
      state.osMode = segBtn.dataset.os;
      saveState();
      renderCheatSheet();
      if (quizActive) startQuizQuestion();
      return;
    }

    const quizOpt = e.target.closest("[data-quiz-idx]");
    if (quizOpt && quizCurrent && !quizCurrent.answered) {
      quizCurrent.answered = true;
      const chosen = quizCurrent.options[Number(quizOpt.dataset.quizIdx)];
      const isRight = chosen[state.osMode] === quizCurrent.target[state.osMode];
      const fb = document.getElementById("quizFeedback");
      document.querySelectorAll(".quiz-opt").forEach((b, i) => {
        b.disabled = true;
        if (quizCurrent.options[i][state.osMode] === quizCurrent.target[state.osMode]) b.classList.add("correct");
      });
      if (isRight) {
        quizStreak++;
        if (quizStreak > state.quizBestStreak) { state.quizBestStreak = quizStreak; saveState(); }
        fb.innerHTML = `<span style="color:var(--green);">✓ Spot on!</span> <button class="btn btn-primary btn-sm" id="nextQuizBtn" style="margin-left:0.6rem;">Next Shortcut →</button>`;
      } else {
        quizOpt.classList.add("wrong");
        quizStreak = 0;
        fb.innerHTML = `<span style="color:#fca5a5;">Not quite — it's <kbd>${escapeHtml(quizCurrent.target[state.osMode])}</kbd>.</span> <button class="btn btn-primary btn-sm" id="nextQuizBtn" style="margin-left:0.6rem;">Next Shortcut →</button>`;
      }
      return;
    }

    if (e.target.id === "nextQuizBtn") { startQuizQuestion(); return; }

    if (e.target.id === "wizYesBtn") { wizardIdx++; wizardShowFix = false; renderTroubleshooter(); return; }
    if (e.target.id === "wizNoBtn") { wizardShowFix = true; renderTroubleshooter(); return; }
    if (e.target.id === "resetWizardBtn") { wizardIdx = 0; wizardShowFix = false; renderTroubleshooter(); return; }

    const mys = e.target.closest("[data-mystery]");
    if (mys) {
      const ans = document.getElementById(`mystery-ans-${mys.dataset.mystery}`);
      if (ans) ans.classList.toggle("hidden");
      return;
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.stepKey) {
      state.checkedSteps[t.dataset.stepKey] = t.checked;
      saveState();
      renderChallenge();
      return;
    }
    if (t.dataset.completeDay) {
      state.completedDays[t.dataset.completeDay] = t.checked;
      if (t.checked) playChime();
      saveState();
      renderChallenge();
      return;
    }
    if (t.dataset.completeEx) {
      state.completedExercises[t.dataset.completeEx] = t.checked;
      saveState();
      renderGuide();
      return;
    }
    if (t.dataset.watchVid) {
      state.watchedVideos[t.dataset.watchVid] = t.checked;
      saveState();
      renderVideos();
      if (state.activeTab === "challenge") renderChallenge();
      if (state.activeTab === "guide") renderGuide();
      return;
    }
  });

  // Constraints & notes bindings
  document.getElementById("songTitleInput").addEventListener("input", e => { state.constraints.title = e.target.value; saveState(); });
  document.getElementById("songBpmSlider").addEventListener("input", e => setBpm(e.target.value));
  document.getElementById("songBpmInput").addEventListener("change", e => setBpm(e.target.value));
  document.getElementById("songKeySelect").addEventListener("change", e => { state.constraints.key = e.target.value; saveState(); });
  document.getElementById("songLeadSelect").addEventListener("change", e => { state.constraints.lead = e.target.value; saveState(); });
  document.getElementById("songRefInput").addEventListener("input", e => { state.constraints.ref = e.target.value; saveState(); });
  document.getElementById("noteWorked").addEventListener("input", e => { state.notes.worked = e.target.value; saveState(); });
  document.getElementById("noteFought").addEventListener("input", e => { state.notes.fought = e.target.value; saveState(); });
  document.getElementById("noteNext").addEventListener("input", e => { state.notes.next = e.target.value; saveState(); });

  // Metronome & Tap Tempo
  document.getElementById("metronomeToggleBtn").addEventListener("click", () => {
    if (metroTimer) stopMetronome(); else startMetronome();
  });

  document.getElementById("tapTempoBtn").addEventListener("click", () => {
    const now = performance.now();
    playClick(false);
    if (tapTimes.length && now - tapTimes[tapTimes.length - 1] > 2000) tapTimes = [];
    tapTimes.push(now);
    if (tapTimes.length > 6) tapTimes.shift();
    if (tapTimes.length >= 2) {
      const diffs = [];
      for (let i = 1; i < tapTimes.length; i++) diffs.push(tapTimes[i] - tapTimes[i - 1]);
      const avg = diffs.reduce((a, b) => a + b, 0) / diffs.length;
      setBpm(60000 / avg);
    }
  });

  // Search & filter bindings
  document.getElementById("guideSearchInput").addEventListener("input", renderGuide);
  document.getElementById("cheatSearchInput").addEventListener("input", renderCheatSheet);
  document.getElementById("videoSearchInput").addEventListener("input", renderVideos);
  document.getElementById("videoVersionFilter").addEventListener("change", renderVideos);
  document.getElementById("videoChapterFilter").addEventListener("change", renderVideos);
  document.getElementById("videoUnwatchedOnly").addEventListener("change", renderVideos);

  document.getElementById("toggleQuizBtn").addEventListener("click", () => {
    quizActive = !quizActive;
    const panel = document.getElementById("quizPanel");
    panel.classList.toggle("hidden", !quizActive);
    document.getElementById("toggleQuizBtn").textContent = quizActive ? "✕ Close Quiz" : "🎯 Practice Quiz Mode";
    if (quizActive) startQuizQuestion();
  });

  document.getElementById("printCheatBtn").addEventListener("click", () => window.print());

  // Export / Import progress
  document.getElementById("exportProgressBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "studio-one-training-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("importProgressInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        state = { ...structuredClone(defaultState), ...imported };
        saveState();
        renderAll();
        alert("Progress restored!");
      } catch {
        alert("Invalid progress file.");
      }
    };
    reader.readAsText(file);
  });

  function renderAll() {
    switchTab(state.activeTab);
    renderChallenge();
    renderGuide();
    renderCheatSheet();
    renderVideos();
    renderTroubleshooter();
    updateProgressCounters();
  }

  // Boot
  initVideoFilters();
  renderAll();
})();
