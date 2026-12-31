(() => {
  const course = window.JP_COURSE;
  const STORAGE_KEY = "jp_travel_practice_v1";

  const state = {
    lessonId: null,
    mode: "study", // "study" | "quiz"
    speed: 1.0,
    showRomaji: true,
    theme: "light",
    mastered: {},
    expanded: {},
    quizIndex: 0,
    quizRevealed: false,
    quizSelected: null,
  };

  let currentAudio = null;
  let playingKey = null;
  let loopingKey = null;
  let loopTimer = null;
  let playAllQueue = null;

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.mastered && typeof saved.mastered === "object") state.mastered = saved.mastered;
      if (typeof saved.showRomaji === "boolean") state.showRomaji = saved.showRomaji;
      if (typeof saved.speed === "number") state.speed = saved.speed;
      if (saved.theme === "dark" || saved.theme === "light") state.theme = saved.theme;
      if (saved.lessonId) state.lessonId = saved.lessonId;
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mastered: state.mastered,
          showRomaji: state.showRomaji,
          speed: state.speed,
          theme: state.theme,
          lessonId: state.lessonId,
        })
      );
    } catch (_) {}
  }

  function getAllReadyLessons() {
    const list = [];
    for (const sc of course.scenarios) {
      for (const ls of sc.lessons) {
        if (ls.status === "ready") list.push({ scenario: sc, lesson: ls });
      }
    }
    return list;
  }

  function findLesson(lessonId) {
    for (const sc of course.scenarios) {
      for (const ls of sc.lessons) {
        if (ls.id === lessonId && ls.status === "ready") {
          return { scenario: sc, lesson: ls };
        }
      }
    }
    return getAllReadyLessons()[0] || null;
  }

  function setStatus(msg) {
    const el = document.getElementById("status-bar");
    if (el) el.textContent = msg;
  }

  function stopAudio(clearStatus = false) {
    if (loopTimer) {
      clearTimeout(loopTimer);
      loopTimer = null;
    }
    playAllQueue = null;
    loopingKey = null;
    playingKey = null;
    if (currentAudio) {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    updatePlayingUI();
    if (clearStatus) setStatus("");
  }

  function updatePlayingUI() {
    document.querySelectorAll("[data-audio-card]").forEach((card) => {
      const key = card.getAttribute("data-audio-card");
      const isPlaying = key === playingKey;
      card.classList.toggle("playing", isPlaying);
      const icon = card.querySelector(".play-circle");
      if (icon) icon.textContent = isPlaying ? "🔊" : "▶";
    });
    document.querySelectorAll("[data-loop-btn]").forEach((btn) => {
      const key = btn.getAttribute("data-loop-btn");
      const isLoop = key === loopingKey;
      btn.classList.toggle("looping", isLoop);
      btn.textContent = isLoop ? "⏹ 停止循環" : "🔁 循環跟唸";
    });
    document.querySelectorAll("[data-tip-key]").forEach((btn) => {
      const key = btn.getAttribute("data-tip-key");
      btn.classList.toggle("playing", key === playingKey);
    });
  }

  function playSrc(src, key, { loop = false, onFinish = null } = {}) {
    if (loopTimer) {
      clearTimeout(loopTimer);
      loopTimer = null;
    }
    if (currentAudio) {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio = null;
    }

    playingKey = key;
    loopingKey = loop ? key : null;
    updatePlayingUI();

    const audio = new Audio(src);
    audio.playbackRate = state.speed;
    currentAudio = audio;

    setStatus(
      loop
        ? `🔁 循環跟唸中（${state.speed}x），每遍結束停 1.4 秒讓你跟著唸...`
        : `🔊 正在播放日語男聲（${state.speed}x）...`
    );

    audio.onended = () => {
      if (loop && loopingKey === key) {
        setStatus("🗣️ 換你唸一遍...");
        loopTimer = setTimeout(() => {
          if (loopingKey === key) {
            playSrc(src, key, { loop: true });
          }
        }, 1400);
        return;
      }
      playingKey = null;
      currentAudio = null;
      updatePlayingUI();
      if (onFinish) {
        onFinish();
      } else {
        setStatus("播放完畢，可以再點一次或開啟「循環跟唸」多練習！");
      }
    };

    audio.onerror = () => {
      stopAudio();
      setStatus("音檔播放失敗，請確認 audio 資料夾的 mp3 檔案完整。");
    };

    audio.play().catch((err) => {
      stopAudio();
      setStatus("瀏覽器暫時阻擋自動播放，請再點一次播放鍵。（" + err.message + "）");
    });
  }

  function playAllLessonAudio(lesson) {
    stopAudio();
    const queue = [];
    (lesson.keywords || []).forEach((k) => queue.push({ src: k.audio, key: "kw-" + k.id }));
    if (lesson.userFirst) {
      (lesson.userLines || []).forEach((u) => queue.push({ src: u.audio, key: "user-" + u.id }));
      (lesson.clerkLines || []).forEach((c) => queue.push({ src: c.audio, key: "clerk-" + c.id }));
    } else {
      (lesson.clerkLines || []).forEach((c) => queue.push({ src: c.audio, key: "clerk-" + c.id }));
      (lesson.userLines || []).forEach((u) => queue.push({ src: u.audio, key: "user-" + u.id }));
    }
    if (!queue.length) return;

    playAllQueue = queue;
    let idx = 0;
    const step = () => {
      if (!playAllQueue || idx >= playAllQueue.length) {
        playAllQueue = null;
        setStatus("本課全部句子播放完畢！");
        return;
      }
      const item = playAllQueue[idx++];
      playSrc(item.src, item.key, {
        loop: false,
        onFinish: () => {
          if (!playAllQueue) return;
          loopTimer = setTimeout(step, 900);
        },
      });
    };
    step();
  }

  function applyGlobalUI() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.body.classList.toggle("hide-romaji", !state.showRomaji);

    document.querySelectorAll(".speed-btn").forEach((btn) => {
      const spd = Number(btn.getAttribute("data-speed"));
      btn.classList.toggle("active", Math.abs(spd - state.speed) < 0.01);
    });

    const romajiBtn = document.getElementById("toggle-romaji");
    if (romajiBtn) {
      romajiBtn.classList.toggle("active", state.showRomaji);
      romajiBtn.textContent = state.showRomaji ? "顯示羅馬拼音" : "隱藏羅馬拼音";
    }

    const themeBtn = document.getElementById("toggle-theme");
    if (themeBtn) {
      themeBtn.textContent = state.theme === "dark" ? "☀️ 淺色" : "🌙 深色";
    }

    const ready = getAllReadyLessons();
    const doneCount = ready.filter((x) => state.mastered[x.lesson.id]).length;
    const pill = document.getElementById("progress-pill");
    if (pill) {
      pill.textContent = `已練熟 ${doneCount} / ${ready.length} 課`;
    }
  }

  function renderSidebar() {
    const nav = document.getElementById("sidebar-nav");
    nav.innerHTML = "";

    const activeFound = findLesson(state.lessonId);
    const activeLessonId = activeFound ? activeFound.lesson.id : null;

    course.scenarios.forEach((sc) => {
      const isOpen = Boolean(state.expanded[sc.id]);
      const hasActive = sc.lessons.some((l) => l.id === activeLessonId);
      const readyCount = sc.lessons.filter((l) => l.status === "ready").length;

      const group = document.createElement("div");
      group.className = "scenario-group" + (isOpen ? " open" : "") + (hasActive ? " has-active" : "");

      const head = document.createElement("button");
      head.type = "button";
      head.className = "scenario-head";
      head.setAttribute("aria-expanded", String(isOpen));
      head.innerHTML = `
        <span>${sc.icon}</span>
        <span>${sc.title}</span>
        <span class="scenario-meta">
          <span class="scenario-count">${readyCount > 0 ? `${readyCount} 課` : "待解鎖"}</span>
          <span class="scenario-chevron">▸</span>
        </span>
      `;
      head.addEventListener("click", () => {
        state.expanded[sc.id] = !state.expanded[sc.id];
        renderSidebar();
      });
      group.appendChild(head);

      const ul = document.createElement("ul");
      ul.className = "lesson-list";

      sc.lessons.forEach((ls) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lesson-nav-btn";
        const isReady = ls.status === "ready";
        if (!isReady) btn.disabled = true;
        if (ls.id === activeLessonId) btn.classList.add("active");

        const badge = isReady
          ? state.mastered[ls.id]
            ? `<span class="lesson-badge done">✓ 已練熟</span>`
            : `<span class="lesson-badge">可練習</span>`
          : `<span class="lesson-badge">待解鎖</span>`;

        btn.innerHTML = `<span>${ls.stepNumber}. ${ls.title}</span>${badge}`;
        if (isReady) {
          btn.addEventListener("click", () => {
            stopAudio(true);
            state.lessonId = ls.id;
            state.expanded[sc.id] = true;
            state.mode = "study";
            state.quizIndex = 0;
            state.quizRevealed = false;
            state.quizSelected = null;
            savePrefs();
            renderAll();
          });
        }
        li.appendChild(btn);
        ul.appendChild(li);
      });

      group.appendChild(ul);
      nav.appendChild(group);
    });
  }

  function renderStudyMode(lesson) {
    const keywordsHtml = (lesson.keywords || [])
      .map(
        (kw) => `
        <div class="phrase-card keyword-card" data-audio-card="kw-${kw.id}">
          <button type="button" class="play-circle" data-play-src="${kw.audio}" data-play-key="kw-${kw.id}" aria-label="播放關鍵字">▶</button>
          <div class="phrase-body">
            <div class="phrase-meta"><span class="tag accent">🎯 聽力關鍵字</span></div>
            <div class="jp-text">${kw.jp}</div>
            <div class="romaji-text">${kw.romaji}</div>
            <div class="meaning-text">${kw.meaning}</div>
          </div>
          <button type="button" class="loop-btn" data-loop-btn="kw-${kw.id}" data-loop-src="${kw.audio}">🔁 循環跟唸</button>
        </div>`
      )
      .join("");

    const clerkHtml = (lesson.clerkLines || [])
      .map(
        (line) => `
        <div class="phrase-card" data-audio-card="clerk-${line.id}">
          <button type="button" class="play-circle" data-play-src="${line.audio}" data-play-key="clerk-${line.id}" aria-label="播放店員句子">▶</button>
          <div class="phrase-body">
            <div class="phrase-meta"><span class="tag">${line.tag}</span></div>
            <div class="jp-text">${line.jpHtml}</div>
            <div class="romaji-text">${line.romaji}</div>
            <div class="meaning-text">${line.meaning}</div>
          </div>
          <button type="button" class="loop-btn" data-loop-btn="clerk-${line.id}" data-loop-src="${line.audio}">🔁 循環跟唸</button>
        </div>`
      )
      .join("");

    const userHtml = (lesson.userLines || [])
      .map(
        (line) => `
        <div class="phrase-card" data-audio-card="user-${line.id}">
          <button type="button" class="play-circle" data-play-src="${line.audio}" data-play-key="user-${line.id}" aria-label="播放回答句子">▶</button>
          <div class="phrase-body">
            <div class="phrase-meta"><span class="tag ${line.tone === "positive" ? "positive" : ""}">${line.badge}</span></div>
            <div class="jp-text">${line.jp}</div>
            <div class="romaji-text">${line.romaji}</div>
            <div class="meaning-text">${line.meaning}</div>
          </div>
          <button type="button" class="loop-btn" data-loop-btn="user-${line.id}" data-loop-src="${line.audio}">🔁 循環跟唸</button>
        </div>`
      )
      .join("");

    const kwContainerClass = (lesson.keywords || []).length >= 2 ? "phrase-grid" : "phrase-list";
    const clerkSection = `
      <div class="section">
        <div class="section-label">${lesson.clerkSectionLabel || "👂 店員會這樣問（多聽幾次，訓練耳朵自動抓關鍵字）"}</div>
        <div class="phrase-list">${clerkHtml}</div>
      </div>`;
    const userSection = `
      <div class="section">
        <div class="section-label">${lesson.userSectionLabel || "🗣️ 你的萬用回答（開啟「循環跟唸」大聲說出來！）"}</div>
        <div class="phrase-grid">${userHtml}</div>
      </div>`;

    return `
      <div class="section">
        <div class="section-label">🎯 先記住這課的聽力關鍵字</div>
        <div class="${kwContainerClass}">${keywordsHtml}</div>
      </div>

      ${lesson.userFirst ? userSection + clerkSection : clerkSection + userSection}

      ${
        lesson.tip
          ? `<div class="section"><div class="tip-box"><strong>💡 老師小筆記 <span class="tip-hint">點擊日文詞即可聽發音</span></strong><div>${lesson.tip}</div></div></div>`
          : ""
      }
    `;
  }

  function renderQuizMode(lesson) {
    const items = lesson.roleplay || [];
    if (!items.length) {
      return `<p>本課尚未加入測驗題目。</p>`;
    }
    const q = items[state.quizIndex];
    const showTranscript = state.quizRevealed || state.quizSelected !== null;

    const optsHtml = q.options
      .map((opt, idx) => {
        let cls = "quiz-opt";
        if (state.quizSelected === idx) {
          cls += opt.correct ? " correct" : " wrong";
        }
        return `
          <button type="button" class="${cls}" data-quiz-opt="${idx}">
            <div class="jp-text">${opt.text}</div>
            <div class="romaji-text">${opt.romaji}</div>
          </button>`;
      })
      .join("");

    let feedbackHtml = "";
    if (state.quizSelected !== null) {
      const chosen = q.options[state.quizSelected];
      feedbackHtml = `
        <div class="quiz-feedback ${chosen.correct ? "correct" : "wrong"}">
          ${chosen.correct ? "🎉 " : "💡 "}${chosen.feedback}
        </div>`;
    }

    return `
      <div class="quiz-card">
        <div class="quiz-progress">情境盲聽題 ${state.quizIndex + 1} / ${items.length}</div>
        <p class="quiz-scene">${q.scene}</p>
        <div class="quiz-audio-row">
          <button type="button" class="btn-primary" id="quiz-play-clerk">🔊 聽店員說的話</button>
          <button type="button" class="btn-outline" id="quiz-toggle-text">
            ${showTranscript ? "🙈 隱藏店員原文" : "👀 聽不懂，偷看原文"}
          </button>
        </div>

        ${
          showTranscript
            ? `<div class="transcript-box">
                <div class="jp-text">${q.transcriptHtml}</div>
                <div class="romaji-text">${q.transcriptRomaji || ""}</div>
                <div class="meaning-text">${q.transcriptMeaning}</div>
              </div>`
            : ""
        }

        <div class="quiz-question">${q.question}</div>
        <div class="quiz-options">${optsHtml}</div>
        ${feedbackHtml}

        <div class="quiz-nav">
          ${
            state.quizIndex > 0
              ? `<button type="button" class="btn-outline" id="quiz-prev">← 上一題</button>`
              : ""
          }
          ${
            state.quizIndex < items.length - 1
              ? `<button type="button" class="btn-primary" id="quiz-next">下一題 →</button>`
              : `<button type="button" class="btn-outline" id="quiz-restart">🔄 再練一次</button>`
          }
        </div>
      </div>
    `;
  }

  function renderLesson() {
    const found = findLesson(state.lessonId);
    if (!found) return;
    const { scenario, lesson } = found;
    state.lessonId = lesson.id;

    const isMastered = Boolean(state.mastered[lesson.id]);
    const container = document.getElementById("lesson-view");
    container.innerHTML = `
      <div class="lesson-header">
        <div>
          <div class="crumb">${scenario.icon} ${scenario.title} · 第 ${lesson.stepNumber} 步</div>
          <h2>${lesson.title}</h2>
          <p>${lesson.subtitle}</p>
        </div>
        <div class="header-actions">
          <button type="button" class="btn-primary" id="play-all-btn">▶ 連續聽本課全部</button>
          <button type="button" class="btn-outline ${isMastered ? "mastered" : ""}" id="master-btn">
            ${isMastered ? "✅ 已練熟" : "☐ 標記已練熟"}
          </button>
        </div>
      </div>

      <div class="mode-tabs">
        <button type="button" class="tab-btn ${state.mode === "study" ? "active" : ""}" data-mode="study">📖 聽讀跟唸</button>
        <button type="button" class="tab-btn ${state.mode === "quiz" ? "active" : ""}" data-mode="quiz">🎧 情境盲聽測驗</button>
      </div>

      ${state.mode === "study" ? renderStudyMode(lesson) : renderQuizMode(lesson)}
    `;

    // Bind header actions
    document.getElementById("play-all-btn").addEventListener("click", () => {
      playAllLessonAudio(lesson);
    });

    document.getElementById("master-btn").addEventListener("click", () => {
      state.mastered[lesson.id] = !state.mastered[lesson.id];
      savePrefs();
      renderAll();
    });

    // Mode tabs
    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAudio(true);
        state.mode = btn.getAttribute("data-mode");
        renderLesson();
      });
    });

    // Study mode bindings
    container.querySelectorAll("[data-play-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-play-src");
        const key = btn.getAttribute("data-play-key");
        playAllQueue = null;
        if (playingKey === key && !loopingKey) {
          stopAudio(true);
        } else {
          playSrc(src, key, { loop: false });
        }
      });
    });

    container.querySelectorAll("[data-loop-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-loop-src");
        const key = btn.getAttribute("data-loop-btn");
        playAllQueue = null;
        if (loopingKey === key) {
          stopAudio(true);
        } else {
          playSrc(src, key, { loop: true });
        }
      });
    });

    container.querySelectorAll("[data-tip-audio]").forEach((btn, idx) => {
      const key = "tip-" + idx;
      btn.setAttribute("data-tip-key", key);
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-tip-audio");
        playAllQueue = null;
        playSrc(src, key, { loop: false });
      });
    });

    // Quiz bindings
    const q = (lesson.roleplay || [])[state.quizIndex];
    if (state.mode === "quiz" && q) {
      const playClerk = document.getElementById("quiz-play-clerk");
      if (playClerk) {
        playClerk.addEventListener("click", () => {
          playSrc(q.audio, "quiz-clerk", { loop: false });
        });
      }
      const toggleText = document.getElementById("quiz-toggle-text");
      if (toggleText) {
        toggleText.addEventListener("click", () => {
          state.quizRevealed = !state.quizRevealed;
          renderLesson();
        });
      }
      container.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-quiz-opt"));
          state.quizSelected = idx;
          const opt = q.options[idx];
          if (opt.audio) playSrc(opt.audio, "quiz-opt-" + idx, { loop: false });
          renderLesson();
        });
      });
      const prevBtn = document.getElementById("quiz-prev");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          stopAudio(true);
          state.quizIndex -= 1;
          state.quizRevealed = false;
          state.quizSelected = null;
          renderLesson();
        });
      }
      const nextBtn = document.getElementById("quiz-next");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          stopAudio(true);
          state.quizIndex += 1;
          state.quizRevealed = false;
          state.quizSelected = null;
          renderLesson();
        });
      }
      const restartBtn = document.getElementById("quiz-restart");
      if (restartBtn) {
        restartBtn.addEventListener("click", () => {
          stopAudio(true);
          state.quizIndex = 0;
          state.quizRevealed = false;
          state.quizSelected = null;
          renderLesson();
        });
      }
    }

    updatePlayingUI();
  }

  function renderAll() {
    applyGlobalUI();
    renderSidebar();
    renderLesson();
  }

  function init() {
    loadPrefs();
    document.getElementById("course-title").textContent = course.title;
    document.getElementById("course-subtitle").textContent = course.subtitle;

    document.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.speed = Number(btn.getAttribute("data-speed"));
        if (currentAudio) currentAudio.playbackRate = state.speed;
        savePrefs();
        applyGlobalUI();
      });
    });

    document.getElementById("toggle-romaji").addEventListener("click", () => {
      state.showRomaji = !state.showRomaji;
      savePrefs();
      applyGlobalUI();
    });

    document.getElementById("toggle-theme").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      savePrefs();
      applyGlobalUI();
    });

    renderAll();
  }

  init();
})();
