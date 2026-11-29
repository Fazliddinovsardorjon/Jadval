(function initOpenAudioBooks() {
  let playlist = [];
  let currentTrackIdx = -1;
  let currentBookId = null;
  let currentLang = "uz";
  let isShuffle = false;
  let isRepeat = false;
  const audio = new Audio();

  const LANG_QUERIES = {
        uz: 'mediatype:audio AND (language:uzb OR language:uzbek OR title:("audio kitob" OR "audiokitob" OR "o\'zbek" OR "ozbek" OR "uzbek" OR "hikoya" OR "ertak" OR "qissa"))',

    ru: 'mediatype:audio AND (language:rus OR language:russian) AND (collection:librivoxaudio OR subject:audiobook OR title:"аудиокнига")',
    en: 'mediatype:audio AND (language:eng OR language:english) AND collection:librivoxaudio',
    other: 'mediatype:audio AND collection:librivoxaudio AND NOT language:(eng OR english OR rus OR russian OR uzb OR uzbek)'
  };

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s);
  }

  const style = document.createElement("style");
  style.textContent = `
    #ab-overlay {
      position: fixed;
      inset: 0;
      z-index: 9985;
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      display: none;
      flex-direction: column;
      overflow-y: auto;
      padding: 0 14px 160px;
      box-sizing: border-box;
    }
    #ab-overlay.open { display: flex; }

    .ab-sticky {
      position: sticky;
      top: 0;
      z-index: 20;
      background: var(--bg-color, #ffffff);
      padding: 12px 0 10px;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
      margin-bottom: 12px;
    }
    .ab-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 10px;
    }
    .ab-back {
      border: 1px solid var(--border-color, #d1d5db);
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      padding: 7px 12px;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .ab-title {
      font-size: 16px;
      font-weight: 800;
      margin: 0;
      flex: 1;
      text-align: center;
    }

    .ab-search-row {
      display: flex;
      gap: 6px;
      margin-bottom: 10px;
    }
    .ab-search-wrap {
      position: relative;
      flex: 1;
      display: flex;
      align-items: center;
    }
    .ab-search-icon {
      position: absolute;
      left: 12px;
      font-size: 14px;
      opacity: 0.7;
      pointer-events: none;
    }
    .ab-input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 32px 10px 36px;
      border-radius: 12px;
      border: 1.5px solid var(--border-color, #d1d5db);
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      font-size: 14px;
      outline: none;
    }
    .ab-input:focus { border-color: var(--accent-color, #2481cc); }
    .ab-clear {
      position: absolute;
      right: 8px;
      border: none;
      background: none;
      color: var(--hint-color, #6b7280);
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      display: none;
    }
    .ab-clear.show { display: block; }
    .ab-search-btn {
      padding: 10px 14px;
      border: none;
      border-radius: 12px;
      background: var(--accent-color, #2481cc);
      color: #fff;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      flex-shrink: 0;
    }

    /* TILLAR GURUHI */
    .ab-lang-tabs {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 2px;
    }
    .ab-lang-btn {
      flex: 1;
      white-space: nowrap;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid var(--border-color, #d1d5db);
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .ab-lang-btn.active {
      background: var(--accent-color, #2481cc);
      color: #ffffff;
      border-color: var(--accent-color, #2481cc);
    }

    .ab-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .ab-card {
      border-radius: 14px;
      background: var(--secondary-bg, #f4f5f7);
      border: 1.5px solid var(--border-color, #e5e7eb);
      padding: 12px 14px;
    }
    .ab-card.playing {
      border-color: var(--accent-color, #2481cc);
      background: rgba(36, 129, 204, 0.08);
    }
    .ab-card-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
    }
    .ab-item-title { font-size: 14px; font-weight: 800; line-height: 1.3; }
    .ab-item-author { font-size: 12px; color: var(--hint-color, #6b7280); margin-top: 2px; }
    .ab-play-ic {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: var(--accent-color, #2481cc);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 15px;
      flex-shrink: 0;
    }
    .ab-status {
      text-align: center;
      padding: 28px 12px;
      font-size: 14px;
      color: var(--hint-color, #6b7280);
    }

    /* PASTKI QOTIRILGAN AUDIO PLEYER */
    #ab-bottom-player {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 9990;
      background: var(--secondary-bg, #f4f5f7);
      border-top: 1.5px solid var(--border-color, #d1d5db);
      padding: 10px 14px 14px;
      box-shadow: 0 -4px 18px rgba(0, 0, 0, 0.14);
      display: none;
      flex-direction: column;
      gap: 7px;
    }
    #ab-bottom-player.show { display: flex; }

    .ab-bp-title {
      font-size: 13px;
      font-weight: 800;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .ab-bp-sub {
      font-size: 11px;
      color: var(--hint-color, #6b7280);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .ab-prog-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      color: var(--hint-color, #6b7280);
      font-variant-numeric: tabular-nums;
    }
    .ab-range {
      flex: 1;
      accent-color: var(--accent-color, #2481cc);
      height: 4px;
      cursor: pointer;
    }

    /* 5 TA TUGMA: Aralashtirish | Orqaga | Pauza | Oldiga | Takrorlash */
    .ab-controls {
      display: flex;
      align-items: center;
      justify-content: space-around;
      padding-top: 2px;
    }
    .ab-ctrl-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: none;
      background: transparent;
      color: var(--text-color, #1c1c1e);
      font-size: 19px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ab-ctrl-btn.active {
      color: var(--accent-color, #2481cc);
      background: rgba(36, 129, 204, 0.14);
    }
    .ab-ctrl-play {
      width: 48px;
      height: 48px;
      background: var(--accent-color, #2481cc);
      color: #ffffff;
      font-size: 20px;
      box-shadow: 0 3px 10px rgba(36, 129, 204, 0.35);
    }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "ab-overlay";
  document.body.appendChild(overlay);

  const playerBar = document.createElement("div");
  playerBar.id = "ab-bottom-player";
  playerBar.innerHTML = `
    <div>
      <div class="ab-bp-title" id="ab-bp-title">—</div>
      <div class="ab-bp-sub" id="ab-bp-sub">—</div>
    </div>
    <div class="ab-prog-row">
      <span id="ab-t-cur">00:00</span>
      <input type="range" id="ab-range" class="ab-range" min="0" max="100" value="0">
      <span id="ab-t-dur">00:00</span>
    </div>
    <div class="ab-controls">
      <button type="button" class="ab-ctrl-btn" id="ab-btn-shuffle" title="Aralashtirish">🔀</button>
      <button type="button" class="ab-ctrl-btn" id="ab-btn-prev" title="Orqaga">⏮</button>
      <button type="button" class="ab-ctrl-btn ab-ctrl-play" id="ab-btn-play" title="Pauza / Boshlash">▶</button>
      <button type="button" class="ab-ctrl-btn" id="ab-btn-next" title="Oldiga">⏭</button>
      <button type="button" class="ab-ctrl-btn" id="ab-btn-repeat" title="Takrorlash">🔁</button>
    </div>
  `;
  document.body.appendChild(playerBar);

  function updatePlayUI() {
    const playBtn = document.getElementById("ab-btn-play");
    if (playBtn) playBtn.textContent = audio.paused ? "▶" : "⏸";

    overlay.querySelectorAll(".ab-card").forEach((card) => {
      const isCur = card.getAttribute("data-bid") === currentBookId;
      card.classList.toggle("playing", isCur);
      const ic = card.querySelector(".ab-play-ic");
      if (ic && ic.textContent !== "⏳") {
        ic.textContent = isCur && !audio.paused ? "⏸" : "▶";
      }
    });
  }

  function playTrackAt(idx) {
    if (!playlist.length || idx < 0 || idx >= playlist.length) return;
    currentTrackIdx = idx;
    const track = playlist[idx];

    document.getElementById("ab-bp-title").textContent = track.bookTitle;
    document.getElementById("ab-bp-sub").textContent = `${idx + 1}/${playlist.length} • ${track.trackName}`;

    audio.src = track.url;
    audio.play().catch(() => {});
    playerBar.classList.add("show");
    updatePlayUI();
  }

  function playNext() {
    if (!playlist.length) return;
    if (isShuffle) {
      playTrackAt(Math.floor(Math.random() * playlist.length));
    } else {
      playTrackAt((currentTrackIdx + 1) % playlist.length);
    }
  }

  function playPrev() {
    if (!playlist.length) return;
    const prev = currentTrackIdx > 0 ? currentTrackIdx - 1 : playlist.length - 1;
    playTrackAt(prev);
  }

  document.getElementById("ab-btn-shuffle").onclick = (e) => {
    isShuffle = !isShuffle;
    e.currentTarget.classList.toggle("active", isShuffle);
  };
  document.getElementById("ab-btn-repeat").onclick = (e) => {
    isRepeat = !isRepeat;
    audio.loop = isRepeat;
    e.currentTarget.classList.toggle("active", isRepeat);
  };
  document.getElementById("ab-btn-prev").onclick = playPrev;
  document.getElementById("ab-btn-next").onclick = playNext;
  document.getElementById("ab-btn-play").onclick = () => {
    if (!audio.src) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
    updatePlayUI();
  };

  const rangeEl = document.getElementById("ab-range");
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    document.getElementById("ab-t-cur").textContent = fmtTime(audio.currentTime);
    document.getElementById("ab-t-dur").textContent = fmtTime(audio.duration);
    rangeEl.value = Math.floor((audio.currentTime / audio.duration) * 100);
  });
  audio.addEventListener("play", updatePlayUI);
  audio.addEventListener("pause", updatePlayUI);
  audio.addEventListener("ended", () => {
    if (!isRepeat) playNext();
  });
  rangeEl.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = (rangeEl.value / 100) * audio.duration;
    }
  });

  async function openAndPlayBook(identifier, bookTitle, iconEl) {
    if (currentBookId === identifier && playlist.length) {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
      updatePlayUI();
      return;
    }

    iconEl.textContent = "⏳";
    try {
      const res = await fetch(`https://archive.org/metadata/${encodeURIComponent(identifier)}`);
      const data = await res.json();
      const files = Array.isArray(data.files) ? data.files : [];

      let mp3s = files.filter((f) => f.name && /\.mp3$/i.test(f.name) && !/_64kb\.mp3$/i.test(f.name));
      if (!mp3s.length) {
        mp3s = files.filter((f) => f.name && /\.mp3$/i.test(f.name));
      }

      if (!mp3s.length) {
        iconEl.textContent = "▶";
        alert("Bu kitobda MP3 audio topilmadi. Boshqa kitobni tanlab ko‘ring.");
        return;
      }

      currentBookId = identifier;
      playlist = mp3s.map((f) => ({
        bookTitle: bookTitle,
        trackName: (f.title || f.name).replace(/\.mp3$/i, ""),
        url: `https://archive.org/download/${encodeURIComponent(identifier)}/${encodeURIComponent(f.name)}`
      }));

      iconEl.textContent = "⏸";
      playTrackAt(0);
    } catch (e) {
      iconEl.textContent = "▶";
      alert("Audioni yuklashda xatolik. Internetni tekshiring.");
    }
  }

  async function searchBooks(queryText = "") {
    const box = document.getElementById("ab-list-box");
    if (!box) return;
    box.innerHTML = `<div class="ab-status">⏳ Audio kitoblar yuklanmoqda...</div>`;

    const q = queryText.trim();
    const baseQuery = LANG_QUERIES[currentLang] || LANG_QUERIES.uz;
    const archiveQ = q ? `${baseQuery} AND (${q})` : baseQuery;

    try {
      const apiUrl =
        "https://archive.org/advancedsearch.php?q=" +
        encodeURIComponent(archiveQ) +
        "&fl[]=identifier&fl[]=title&fl[]=creator&rows=35&page=1&output=json";

      const res = await fetch(apiUrl);
      const data = await res.json();
      const docs = data?.response?.docs || [];

      if (!docs.length) {
        box.innerHTML = `<div class="ab-status">😔 Bu tilda hech narsa topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</div>`;
        return;
      }

      box.innerHTML = docs.map((d) => {
        const isCur = d.identifier === currentBookId;
        const ic = isCur && !audio.paused ? "⏸" : "▶";
        return `
          <div class="ab-card ${isCur ? "playing" : ""}" data-bid="${escapeHtml(d.identifier)}">
            <div class="ab-card-row" data-play-id="${escapeHtml(d.identifier)}" data-play-title="${escapeHtml(d.title || "Audio kitob")}">
              <div style="min-width:0;">
                <div class="ab-item-title">${escapeHtml(d.title || "Nomsiz audio kitob")}</div>
                <div class="ab-item-author">✍️ ${escapeHtml(d.creator || "Audio kitob")}</div>
              </div>
              <div class="ab-play-ic">${ic}</div>
            </div>
          </div>
        `;
      }).join("");

      box.querySelectorAll("[data-play-id]").forEach((row) => {
        row.onclick = () => {
          const id = row.getAttribute("data-play-id");
          const title = row.getAttribute("data-play-title");
          const ic = row.querySelector(".ab-play-ic");
          openAndPlayBook(id, title, ic);
        };
      });
    } catch (e) {
      box.innerHTML = `<div class="ab-status">⚠️ Aloqa xatosi. Qayta urinib ko‘ring.</div>`;
    }
  }

  function renderShell() {
    overlay.innerHTML = `
      <div class="ab-sticky">
        <div class="ab-top">
          <button class="ab-back" id="ab-close-btn">← Orqaga</button>
          <h2 class="ab-title">🎧 Audio kitoblar</h2>
          <div style="width:64px;"></div>
        </div>
        <div class="ab-search-row">
          <div class="ab-search-wrap">
            <span class="ab-search-icon">🔍</span>
            <input type="text" id="ab-search-inp" class="ab-input" placeholder="Kitob yoki muallif qidirish...">
            <button type="button" id="ab-clear-btn" class="ab-clear">✕</button>
          </div>
          <button type="button" class="ab-search-btn" id="ab-search-btn">Izlash</button>
        </div>
        <div class="ab-lang-tabs">
          <button type="button" class="ab-lang-btn active" data-lang="uz">🇺🇿 O‘zbekcha</button>
          <button type="button" class="ab-lang-btn" data-lang="ru">🇷🇺 Ruscha</button>
          <button type="button" class="ab-lang-btn" data-lang="en">🇬🇧 Inglizcha</button>
          <button type="button" class="ab-lang-btn" data-lang="other">🌍 Boshqa</button>
        </div>
      </div>
      <div class="ab-list" id="ab-list-box"></div>
    `;

    document.getElementById("ab-close-btn").onclick = () => {
      overlay.classList.remove("open");
      playerBar.classList.remove("show");
      audio.pause();
    };

    const inp = document.getElementById("ab-search-inp");
    const clearBtn = document.getElementById("ab-clear-btn");
    const run = () => searchBooks(inp.value);

    document.getElementById("ab-search-btn").onclick = run;
    inp.addEventListener("input", () => {
      clearBtn.classList.toggle("show", inp.value.length > 0);
    });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") run();
    });
    clearBtn.onclick = () => {
      inp.value = "";
      clearBtn.classList.remove("show");
      searchBooks("");
      inp.focus();
    };

    overlay.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.onclick = () => {
        currentLang = btn.getAttribute("data-lang");
        overlay.querySelectorAll("[data-lang]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        searchBooks(inp.value);
      };
    });

    searchBooks("");
  }

  function openAudioBooks() {
    overlay.classList.add("open");
    if (!overlay.innerHTML.trim()) renderShell();
    if (playlist.length) playerBar.classList.add("show");
  }

  const watcher = setInterval(() => {
    const btn = document.getElementById("hc-btn-audio");
    if (btn && btn.dataset.abBound !== "1") {
      btn.dataset.abBound = "1";
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        openAudioBooks();
      };
      clearInterval(watcher);
    }
  }, 250);

  window.openAudioBooks = openAudioBooks;
})();
