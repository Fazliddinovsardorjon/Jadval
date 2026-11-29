(function initAudioBooksHub() {
  // === O'ZBEKCHA MASHHUR AUDIO KITOBLAR (MUTOLAA KATALOGI) ===
  const MUTOLAA_BOOKS = [
    { title: "O‘tkan kunlar", author: "Abdulla Qodiriy", tag: "Roman" },
    { title: "Mehrobdan chayon", author: "Abdulla Qodiriy", tag: "Roman" },
    { title: "Kecha va kunduz", author: "Abdulhamid Cho‘lpon", tag: "Roman" },
    { title: "Dunyoning ishlari", author: "O‘tkir Hoshimov", tag: "Qissa" },
    { title: "Ikki eshik orasi", author: "O‘tkir Hoshimov", tag: "Roman" },
    { title: "Daftar hoshiyasidagi bitiklar", author: "O‘tkir Hoshimov", tag: "Hikmatlar" },
    { title: "Shum bola", author: "G‘afur G‘ulom", tag: "Qissa" },
    { title: "Yulduzli tunlar", author: "Pirimqul Qodirov", tag: "Tarixiy roman" },
    { title: "Qutlug‘ qon", author: "Oybek", tag: "Roman" },
    { title: "Navoiy", author: "Oybek", tag: "Roman" },
    { title: "Shaytanat", author: "Tohir Malik", tag: "Detektiv" },
    { title: "Ufq", author: "Said Ahmad", tag: "Trilogiya" },
    { title: "Sariq devni minib", author: "Xudoyberdi To‘xtaboyev", tag: "Sarguzasht" },
    { title: "Otamdan qolgan dalalar", author: "Tog‘ay Murod", tag: "Roman" },
    { title: "Dahshat", author: "Abdulla Qahhor", tag: "Hikoya" },
    { title: "Boburnoma", author: "Zahiriddin Muhammad Bobur", tag: "Tarixiy asar" },
    { title: "Xamsa", author: "Alisher Navoiy", tag: "Dostonlar" },
    { title: "Atom odatlar", author: "Jeyms Klir", tag: "Shaxsiy rivojlanish" },
    { title: "Boy ota, kambag‘al ota", author: "Robert Kiyosaki", tag: "Moliya" },
    { title: "Alkimyogar", author: "Paulo Koelo", tag: "Jahon adabiyoti" }
  ];

  let currentTab = "mutolaa";

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // CSS stillar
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
      padding: 0 14px 36px;
      box-sizing: border-box;
    }
    #ab-overlay.open { display: flex; }

    /* Eng yuqorida qotirilgan Sarlavha + Qidiruv + Bo'limlar */
    .ab-sticky-header {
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

    /* Yuqoridagi qidiruv paneli */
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
      left: 11px;
      font-size: 14px;
      pointer-events: none;
      opacity: 0.7;
    }
    .ab-input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 32px 10px 34px;
      border-radius: 12px;
      border: 1.5px solid var(--border-color, #d1d5db);
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      font-size: 14px;
      outline: none;
    }
    .ab-input:focus {
      border-color: var(--accent-color, #2481cc);
    }
    .ab-clear-btn {
      position: absolute;
      right: 8px;
      border: none;
      background: none;
      color: var(--hint-color, #6b7280);
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      display: none;
      padding: 2px 5px;
    }
    .ab-clear-btn.show { display: block; }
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

    .ab-tabs {
      display: flex;
      gap: 6px;
      overflow-x: auto;
    }
    .ab-tab {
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
    .ab-tab.active {
      background: var(--accent-color, #2481cc);
      color: #fff;
      border-color: var(--accent-color, #2481cc);
    }

    .ab-player {
      display: none;
      padding: 12px;
      border-radius: 14px;
      background: var(--secondary-bg, #f4f5f7);
      border: 1.5px solid var(--accent-color, #2481cc);
      margin-bottom: 12px;
    }
    .ab-player.show { display: block; }
    .ab-player-title {
      font-size: 13px;
      font-weight: 800;
      margin-bottom: 6px;
      color: var(--accent-color, #2481cc);
    }

    .ab-list {
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .ab-card {
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 14px;
      padding: 13px;
    }
    .ab-card-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .ab-book-title { font-size: 14px; font-weight: 800; line-height: 1.3; }
    .ab-book-meta { font-size: 12px; color: var(--hint-color, #6b7280); margin-top: 3px; }

    .ab-action-btn {
      padding: 8px 12px;
      border: none;
      border-radius: 10px;
      background: var(--accent-color, #2481cc);
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      flex-shrink: 0;
    }
    .ab-action-mutolaa {
      background: linear-gradient(135deg, #9b59b6, #8e44ad);
    }

    .ab-tracks {
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid var(--border-color, #e5e7eb);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .ab-track-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 8px 10px;
      border-radius: 9px;
      border: 1px solid var(--border-color, #d1d5db);
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      text-align: left;
      box-sizing: border-box;
    }
    .ab-status {
      text-align: center;
      padding: 24px 12px;
      font-size: 14px;
      color: var(--hint-color, #6b7280);
    }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "ab-overlay";
  document.body.appendChild(overlay);

  function openExternalUrl(url) {
    if (window.Telegram?.WebApp?.openLink) {
      window.Telegram.WebApp.openLink(url);
    } else {
      window.open(url, "_blank");
    }
  }

  function playTrack(title, mp3Url) {
    const playerBox = document.getElementById("ab-player-box");
    const titleEl = document.getElementById("ab-player-title");
    const audioEl = document.getElementById("ab-audio-el");
    if (!playerBox || !audioEl) return;

    titleEl.textContent = "🎧 " + title;
    audioEl.src = mp3Url;
    playerBox.classList.add("show");
    audioEl.play().catch(() => {});
  }

  async function loadTracksForBook(identifier, bookTitle, containerEl, btnEl) {
    if (containerEl.dataset.loaded === "1") {
      containerEl.style.display = containerEl.style.display === "none" ? "flex" : "none";
      return;
    }

    btnEl.disabled = true;
    btnEl.textContent = "⏳";

    try {
      const res = await fetch(`https://archive.org/metadata/${encodeURIComponent(identifier)}`);
      const data = await res.json();
      const files = Array.isArray(data.files) ? data.files : [];

      const mp3s = files.filter((f) =>
        f.name && /\.mp3$/i.test(f.name) && !/_64kb\.mp3$/i.test(f.name)
      );
      const list = mp3s.length
        ? mp3s
        : files.filter((f) => f.name && /\.mp3$/i.test(f.name));

      if (!list.length) {
        containerEl.innerHTML = `<div style="font-size:12px; color:var(--hint-color);">MP3 fayl topilmadi.</div>`;
      } else {
        containerEl.innerHTML = list.slice(0, 25).map((f, idx) => {
          const cleanName = (f.title || f.name).replace(/\.mp3$/i, "");
          const url = `https://archive.org/download/${encodeURIComponent(identifier)}/${encodeURIComponent(f.name)}`;
          return `
            <button type="button" class="ab-track-btn" data-mp3="${escapeHtml(url)}" data-tname="${escapeHtml(bookTitle + " — " + cleanName)}">
              <span>${idx + 1}. ${escapeHtml(cleanName.slice(0, 48))}</span>
              <span>▶</span>
            </button>
          `;
        }).join("");

        containerEl.querySelectorAll("[data-mp3]").forEach((tBtn) => {
          tBtn.onclick = () => {
            playTrack(tBtn.getAttribute("data-tname"), tBtn.getAttribute("data-mp3"));
          };
        });
      }

      containerEl.dataset.loaded = "1";
      containerEl.style.display = "flex";
      btnEl.textContent = "Boblar ▾";
    } catch (e) {
      containerEl.innerHTML = `<div style="font-size:12px; color:#e74c3c;">Yuklashda xatolik yuz berdi.</div>`;
      containerEl.style.display = "flex";
      btnEl.textContent = "Qayta";
    } finally {
      btnEl.disabled = false;
    }
  }

  async function fetchArchiveBooks(query) {
    const listEl = document.getElementById("ab-list-box");
    if (!listEl) return;
    listEl.innerHTML = `<div class="ab-status">⏳ Audio kitoblar bazadan qidirilmoqda...</div>`;

    try {
      const apiUrl =
        "https://archive.org/advancedsearch.php?q=" +
        encodeURIComponent(query) +
        "&fl[]=identifier&fl[]=title&fl[]=creator&rows=30&page=1&output=json";

      const res = await fetch(apiUrl);
      const data = await res.json();
      const docs = data?.response?.docs || [];

      if (!docs.length) {
        listEl.innerHTML = `<div class="ab-status">😔 Hech narsa topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</div>`;
        return;
      }

      listEl.innerHTML = docs.map((d, idx) => `
        <div class="ab-card">
          <div class="ab-card-row">
            <div>
              <div class="ab-book-title">${escapeHtml(d.title || "Nomsiz audio kitob")}</div>
              <div class="ab-book-meta">✍️ ${escapeHtml(d.creator || "Muallif ko‘rsatilmagan")}</div>
            </div>
            <button type="button" class="ab-action-btn" data-open-id="${escapeHtml(d.identifier)}" data-open-idx="${idx}" data-open-title="${escapeHtml(d.title || "")}">
              ▶ Tinglash
            </button>
          </div>
          <div class="ab-tracks" id="ab-tracks-${idx}" style="display:none;"></div>
        </div>
      `).join("");

      listEl.querySelectorAll("[data-open-id]").forEach((btn) => {
        btn.onclick = () => {
          const id = btn.getAttribute("data-open-id");
          const idx = btn.getAttribute("data-open-idx");
          const title = btn.getAttribute("data-open-title");
          const box = document.getElementById("ab-tracks-" + idx);
          loadTracksForBook(id, title, box, btn);
        };
      });
    } catch (e) {
      listEl.innerHTML = `<div class="ab-status">⚠️ Internet aloqasini tekshirib, qayta urinib ko‘ring.</div>`;
    }
  }

  function renderMutolaaList(filterText = "") {
    const listEl = document.getElementById("ab-list-box");
    if (!listEl) return;

    const raw = filterText.trim();
    const q = raw.toLowerCase();
    const filtered = MUTOLAA_BOOKS.filter(
      (b) => !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );

    if (!filtered.length) {
      const directUrl = "https://mutolaa.com/uz/search?q=" + encodeURIComponent(raw);
      listEl.innerHTML = `
        <div class="ab-status">
          <div style="margin-bottom:12px;">«<strong>${escapeHtml(raw)}</strong>» tezkor katalogda yo‘q, lekin Mutolaa’dan to‘g‘ridan-to‘g‘ri qidirishingiz mumkin:</div>
          <button type="button" class="ab-action-btn ab-action-mutolaa" id="ab-direct-mutolaa" style="padding:11px 18px; font-size:13px;">
            🔍 Mutolaa’dan qidirish
          </button>
        </div>
      `;
      document.getElementById("ab-direct-mutolaa").onclick = () => openExternalUrl(directUrl);
      return;
    }

    listEl.innerHTML = filtered.map((b) => {
      const mutolaaSearchUrl = "https://mutolaa.com/uz/search?q=" + encodeURIComponent(b.title);
      return `
        <div class="ab-card">
          <div class="ab-card-row">
            <div>
              <div class="ab-book-title">${escapeHtml(b.title)}</div>
              <div class="ab-book-meta">✍️ ${escapeHtml(b.author)} • ${escapeHtml(b.tag)}</div>
            </div>
            <button type="button" class="ab-action-btn ab-action-mutolaa" data-mutolaa-url="${escapeHtml(mutolaaSearchUrl)}">
              🎧 Mutolaa
            </button>
          </div>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll("[data-mutolaa-url]").forEach((btn) => {
      btn.onclick = () => openExternalUrl(btn.getAttribute("data-mutolaa-url"));
    });
  }

  function loadCurrentTab(searchQuery = "") {
    const q = searchQuery.trim();

    if (currentTab === "mutolaa") {
      renderMutolaaList(q);
    } else if (currentTab === "uz_live") {
      const archiveQuery = q
        ? `mediatype:audio AND (${q})`
        : `mediatype:audio AND (uzbek OR ozbek OR "audio kitob" OR "audiokitob")`;
      fetchArchiveBooks(archiveQuery);
    } else {
      const archiveQuery = q
        ? `mediatype:audio AND collection:librivoxaudio AND (${q})`
        : `mediatype:audio AND collection:librivoxaudio`;
      fetchArchiveBooks(archiveQuery);
    }
  }

  function renderShell() {
    overlay.innerHTML = `
      <div class="ab-sticky-header">
        <div class="ab-top">
          <button class="ab-back" id="ab-close-btn">← Orqaga</button>
          <h2 class="ab-title">🎧 Audio kitoblar</h2>
          <div style="width:64px;"></div>
        </div>

        <div class="ab-search-row">
          <div class="ab-search-wrap">
            <span class="ab-search-icon">🔍</span>
            <input type="text" id="ab-search-inp" class="ab-input" placeholder="Kitob yoki muallif qidirish...">
            <button type="button" id="ab-clear-btn" class="ab-clear-btn">✕</button>
          </div>
          <button type="button" class="ab-search-btn" id="ab-search-btn">Izlash</button>
        </div>

        <div class="ab-tabs">
          <button type="button" class="ab-tab ${currentTab === "mutolaa" ? "active" : ""}" data-ab-tab="mutolaa">🇺🇿 Mutolaa</button>
          <button type="button" class="ab-tab ${currentTab === "uz_live" ? "active" : ""}" data-ab-tab="uz_live">🎧 O‘zbekcha baza</button>
          <button type="button" class="ab-tab ${currentTab === "world" ? "active" : ""}" data-ab-tab="world">🌍 Jahon (10 000+)</button>
        </div>
      </div>

      <div class="ab-player" id="ab-player-box">
        <div class="ab-player-title" id="ab-player-title">🎧 Ijro etilmoqda...</div>
        <audio id="ab-audio-el" controls style="width:100%;"></audio>
      </div>

      <div class="ab-list" id="ab-list-box"></div>
    `;

    document.getElementById("ab-close-btn").onclick = () => {
      overlay.classList.remove("open");
    };

    const inp = document.getElementById("ab-search-inp");
    const clearBtn = document.getElementById("ab-clear-btn");
    const runSearch = () => loadCurrentTab(inp.value);

    document.getElementById("ab-search-btn").onclick = runSearch;

    inp.addEventListener("input", () => {
      clearBtn.classList.toggle("show", inp.value.length > 0);
      if (currentTab === "mutolaa") {
        renderMutolaaList(inp.value);
      }
    });

    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") runSearch();
    });

    clearBtn.onclick = () => {
      inp.value = "";
      clearBtn.classList.remove("show");
      loadCurrentTab("");
      inp.focus();
    };

    overlay.querySelectorAll("[data-ab-tab]").forEach((btn) => {
      btn.onclick = () => {
        currentTab = btn.getAttribute("data-ab-tab");
        overlay.querySelectorAll("[data-ab-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        loadCurrentTab(inp.value);
      };
    });

    loadCurrentTab("");
  }

  function openAudioBooks() {
    overlay.classList.add("open");
    if (!overlay.innerHTML.trim()) {
      renderShell();
    }
  }

  // home-catalog.js dagi "Audio kitoblar" tugmasiga avtomatik ulanish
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
