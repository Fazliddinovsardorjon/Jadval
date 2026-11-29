// =========================================================
// YOUTUBE AUDIO KITOBLAR RO'YXATI
// Yangi kitob qo'shish uchun pastdagi qatorlardan birini nusxalab,
// YouTube havolasini (url), nomini (title), muallifini (author) va tilini (lang) yozing.
// Tillar: "uz" (O'zbekcha), "ru" (Ruscha), "en" (Inglizcha), "other" (Boshqa)
// =========================================================
const YOUTUBE_BOOKS = [
  {
    title: "O'tkan kunlar (Audio kitob)",
    author: "Abdulla Qodiriy",
    lang: "uz",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" // <-- Shu yerga haqiqiy YouTube havolasini qo'ying
  },
  {
    title: "Sariq devni minib",
    author: "Xudoyberdi To'xtaboyev",
    lang: "uz",
    url: "https://youtu.be/dQw4w9WgXcQ" // <-- Shu yerga haqiqiy YouTube havolasini qo'ying
  }
];

(function initYouTubeAudioBooks() {
  let filteredBooks = [];
  let currentIdx = -1;
  let currentLang = "uz";
  let ytPlayer = null;
  let ytReady = false;
  let pendingVideoId = null;

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function extractYouTubeId(input) {
    const str = String(input || "").trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
    const match = str.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : "";
  }

  // YouTube IFrame API ni yuklash
  if (!window.YT) {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }

  const prevOnReady = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = function () {
    if (typeof prevOnReady === "function") prevOnReady();
    ytReady = true;
    if (pendingVideoId) {
      createOrLoadPlayer(pendingVideoId);
      pendingVideoId = null;
    }
  };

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
      padding: 0 14px 40px;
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
    .ab-title { font-size: 16px; font-weight: 800; margin: 0; flex: 1; text-align: center; }
    .ab-search-wrap { position: relative; display: flex; align-items: center; margin-bottom: 10px; }
    .ab-search-icon { position: absolute; left: 12px; font-size: 14px; opacity: 0.7; pointer-events: none; }
    .ab-input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 34px 10px 36px;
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
      right: 10px;
      border: none;
      background: none;
      color: var(--hint-color, #6b7280);
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      display: none;
    }
    .ab-clear.show { display: block; }
    .ab-lang-tabs { display: flex; gap: 6px; overflow-x: auto; }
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
    #ab-yt-box {
      display: none;
      flex-direction: column;
      gap: 8px;
      background: var(--secondary-bg, #f4f5f7);
      border: 1.5px solid var(--border-color, #d1d5db);
      border-radius: 14px;
      padding: 10px;
      margin-bottom: 12px;
    }
    #ab-yt-box.show { display: flex; }
    .ab-yt-frame-wrap {
      position: relative;
      width: 100%;
      padding-top: 56.25%;
      border-radius: 10px;
      overflow: hidden;
      background: #000;
    }
    .ab-yt-frame-wrap iframe,
    .ab-yt-frame-wrap #ab-yt-player {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }
    .ab-yt-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .ab-yt-now-title { font-size: 13px; font-weight: 800; line-height: 1.3; }
    .ab-yt-now-author { font-size: 11px; color: var(--hint-color, #6b7280); }
    .ab-yt-nav { display: flex; gap: 6px; flex-shrink: 0; }
    .ab-nav-btn {
      border: 1px solid var(--border-color, #d1d5db);
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 14px;
      cursor: pointer;
    }
    .ab-list { display: flex; flex-direction: column; gap: 8px; }
    .ab-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 14px;
      background: var(--secondary-bg, #f4f5f7);
      border: 1.5px solid var(--border-color, #e5e7eb);
      cursor: pointer;
      text-align: left;
      width: 100%;
      color: var(--text-color, #1c1c1e);
      box-sizing: border-box;
    }
    .ab-card.playing {
      border-color: var(--accent-color, #2481cc);
      background: rgba(36, 129, 204, 0.1);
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
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "ab-overlay";
  document.body.appendChild(overlay);

  function createOrLoadPlayer(videoId) {
    if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
      ytPlayer.loadVideoById(videoId);
      return;
    }
    if (!window.YT || !window.YT.Player) {
      pendingVideoId = videoId;
      return;
    }
    ytPlayer = new window.YT.Player("ab-yt-player", {
      videoId: videoId,
      playerVars: {
        autoplay: 1,
        playsinline: 1,
        rel: 0,
        modestbranding: 1
      },
      events: {
        onStateChange: function (e) {
          if (e.data === 0) playNext(); // Tugaganda keyingisiga o'tish
        }
      }
    });
  }

  function playBookAt(idx) {
    if (idx < 0 || idx >= filteredBooks.length) return;
    const book = filteredBooks[idx];
    const videoId = extractYouTubeId(book.url);
    if (!videoId) return;

    currentIdx = idx;
    const ytBox = document.getElementById("ab-yt-box");
    ytBox.classList.add("show");
    document.getElementById("ab-yt-now-title").textContent = book.title;
    document.getElementById("ab-yt-now-author").textContent = "✍️ " + book.author;

    overlay.querySelectorAll(".ab-card").forEach((card) => {
      const isCur = Number(card.getAttribute("data-idx")) === currentIdx;
      card.classList.toggle("playing", isCur);
      const ic = card.querySelector(".ab-play-ic");
      if (ic) ic.textContent = isCur ? "🔊" : "▶";
    });

    createOrLoadPlayer(videoId);
    overlay.scrollTo({ top: 0, behavior: "smooth" });
  }

  function playNext() {
    if (!filteredBooks.length) return;
    playBookAt((currentIdx + 1) % filteredBooks.length);
  }

  function playPrev() {
    if (!filteredBooks.length) return;
    playBookAt(currentIdx > 0 ? currentIdx - 1 : filteredBooks.length - 1);
  }

  function renderList(searchText = "") {
    const box = document.getElementById("ab-list-box");
    if (!box) return;
    const q = searchText.trim().toLowerCase();

    filteredBooks = YOUTUBE_BOOKS.filter((b) => {
      const langOk = (b.lang || "uz") === currentLang;
      const searchOk = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
      return langOk && searchOk;
    });

    if (!filteredBooks.length) {
      box.innerHTML = `<div class="ab-status">Bu bo‘limda hozircha audio kitob yo‘q.</div>`;
      return;
    }

    box.innerHTML = filteredBooks.map((b, i) => `
      <button type="button" class="ab-card ${i === currentIdx ? "playing" : ""}" data-idx="${i}">
        <div style="min-width:0;">
          <div class="ab-item-title">${escapeHtml(b.title)}</div>
          <div class="ab-item-author">✍️ ${escapeHtml(b.author)}</div>
        </div>
        <div class="ab-play-ic">${i === currentIdx ? "🔊" : "▶"}</div>
      </button>
    `).join("");

    box.querySelectorAll("[data-idx]").forEach((btn) => {
      btn.onclick = () => playBookAt(Number(btn.getAttribute("data-idx")));
    });
  }

  function renderShell() {
    overlay.innerHTML = `
      <div class="ab-sticky">
        <div class="ab-top">
          <button class="ab-back" id="ab-close-btn">← Orqaga</button>
          <h2 class="ab-title">🎧 Audio kitoblar</h2>
          <div style="width:64px;"></div>
        </div>
        <div class="ab-search-wrap">
          <span class="ab-search-icon">🔍</span>
          <input type="text" id="ab-search-inp" class="ab-input" placeholder="Kitob yoki muallif qidirish...">
          <button type="button" id="ab-clear-btn" class="ab-clear">✕</button>
        </div>
        <div class="ab-lang-tabs">
          <button type="button" class="ab-lang-btn active" data-lang="uz">🇺🇿 O‘zbekcha</button>
          <button type="button" class="ab-lang-btn" data-lang="ru">🇷🇺 Ruscha</button>
          <button type="button" class="ab-lang-btn" data-lang="en">🇬🇧 Inglizcha</button>
          <button type="button" class="ab-lang-btn" data-lang="other">🌍 Boshqa</button>
        </div>
      </div>

      <div id="ab-yt-box">
        <div class="ab-yt-frame-wrap">
          <div id="ab-yt-player"></div>
        </div>
        <div class="ab-yt-meta">
          <div style="min-width:0;">
            <div class="ab-yt-now-title" id="ab-yt-now-title">—</div>
            <div class="ab-yt-now-author" id="ab-yt-now-author">—</div>
          </div>
          <div class="ab-yt-nav">
            <button type="button" class="ab-nav-btn" id="ab-yt-prev">⏮</button>
            <button type="button" class="ab-nav-btn" id="ab-yt-next">⏭</button>
          </div>
        </div>
      </div>

      <div class="ab-list" id="ab-list-box"></div>
    `;

    document.getElementById("ab-close-btn").onclick = () => {
      overlay.classList.remove("open");
      if (ytPlayer && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
    };
    document.getElementById("ab-yt-prev").onclick = playPrev;
    document.getElementById("ab-yt-next").onclick = playNext;

    const inp = document.getElementById("ab-search-inp");
    const clearBtn = document.getElementById("ab-clear-btn");

    inp.addEventListener("input", () => {
      clearBtn.classList.toggle("show", inp.value.length > 0);
      renderList(inp.value);
    });
    clearBtn.onclick = () => {
      inp.value = "";
      clearBtn.classList.remove("show");
      renderList("");
      inp.focus();
    };

    overlay.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.onclick = () => {
        currentLang = btn.getAttribute("data-lang");
        currentIdx = -1;
        overlay.querySelectorAll("[data-lang]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderList(inp.value);
      };
    });

    renderList("");
  }

  function openAudioBooks() {
    overlay.classList.add("open");
    if (!overlay.innerHTML.trim()) renderShell();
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
