// === AUDIO KITOBLAR RO'YXATI (keyinchalik o'zingiz yangi MP3 havola qo'shishingiz mumkin) ===
const AUDIO_BOOKS = [
  {
    title: "O‘tkan kunlar",
    author: "Abdulla Qodiriy",
    duration: "1-bob • Kirish",
    url: "" // Bu yerga MP3 havola qo'ysangiz to'g'ridan-to'g'ri ijro etadi
  },
  {
    title: "Daftar hoshiyasidagi bitiklar",
    author: "O‘tkir Hoshimov",
    duration: "Tanlangan hikmatlar",
    url: ""
  },
  {
    title: "Atom odatlar",
    author: "Jeyms Klir",
    duration: "Qisqacha audio-tahlil",
    url: ""
  },
  {
    title: "Shaytanat",
    author: "Tohir Malik",
    duration: "1-qism",
    url: ""
  }
];

(function initHomeCatalog() {
  const style = document.createElement("style");
  style.textContent = `
    /* Avvalgi vaqtinchalik test kartasini yashirish */
    #home-tests-shortcut {
      display: none !important;
    }

    /* 2 ustunli (AB / DE / FG) Katalog */
    .hc-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-top: 14px;
      padding-bottom: 20px;
    }
    .hc-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 122px;
      padding: 16px 14px;
      border-radius: 18px;
      border: 1px solid var(--border-color, #e5e7eb);
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      cursor: pointer;
      text-align: left;
      transition: transform 0.14s ease;
      box-sizing: border-box;
    }
    .hc-card:active {
      transform: scale(0.96);
    }
    .hc-icon {
      width: 44px;
      height: 44px;
      border-radius: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      margin-bottom: 12px;
      color: #fff;
    }
    .hc-ic-exam { background: linear-gradient(135deg, #2481cc, #1a73e8); }
    .hc-ic-test { background: linear-gradient(135deg, #2ecc71, #27ae60); }
    .hc-ic-law  { background: linear-gradient(135deg, #f39c12, #e67e22); }
    .hc-ic-audio{ background: linear-gradient(135deg, #9b59b6, #8e44ad); }

    .hc-title {
      font-size: 15px;
      font-weight: 800;
      line-height: 1.25;
      margin-bottom: 4px;
    }
    .hc-sub {
      font-size: 11px;
      color: var(--hint-color, #6b7280);
      line-height: 1.3;
    }

    /* Ichki oynalar (Huquqiy savodxonlik / Audio kitoblar) */
    .hc-subview {
      display: none;
      margin-top: 12px;
      padding-bottom: 24px;
    }
    .hc-subview.active {
      display: block;
    }
    .hc-back-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 14px;
    }
    .hc-back-btn {
      border: 1px solid var(--border-color, #d1d5db);
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      padding: 7px 12px;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .hc-subview-title {
      font-size: 17px;
      font-weight: 800;
      margin: 0;
    }

    /* Audio kitoblar dizayni */
    .hc-audio-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .hc-audio-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 13px 14px;
      border-radius: 14px;
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
    }
    .hc-audio-title { font-size: 14px; font-weight: 700; }
    .hc-audio-meta { font-size: 12px; color: var(--hint-color, #6b7280); margin-top: 2px; }
    .hc-play-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: none;
      background: var(--accent-color, #2481cc);
      color: #fff;
      font-size: 16px;
      cursor: pointer;
      flex-shrink: 0;
    }
    .hc-player-box {
      margin-bottom: 12px;
      padding: 12px;
      border-radius: 14px;
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--accent-color, #2481cc);
      display: none;
    }
  `;
  document.head.appendChild(style);

  function openTestsPage() {
    const testBtn = Array.from(document.querySelectorAll("button, .nav-item")).find((b) =>
      /page-tests|showpage\(['"]tests/i.test(b.getAttribute("onclick") || "") ||
      /testlar/i.test(b.textContent || "")
    );
    if (testBtn) {
      testBtn.click();
    } else if (typeof window.showPage === "function") {
      window.showPage("tests");
    }
  }

  function buildCatalog() {
    const homePage =
      document.getElementById("page-home") ||
      document.getElementById("page-asosiy") ||
      document.querySelector('[id*="home"], [id*="asosiy"]');

    if (!homePage || document.getElementById("hc-catalog-grid")) return;

    // 1. Soat va ob-havo blokini topish (uni qoldiramiz)
    const citySelect = document.getElementById("city-select");
    let weatherBlock = null;
    if (citySelect) {
      let el = citySelect;
      while (el && el.parentElement !== homePage) {
        el = el.parentElement;
      }
      weatherBlock = el;
    } else {
      weatherBlock = homePage.firstElementChild;
    }

    // 2. Huquqiy savodxonlik blokini alohida ichki oynaga ko'chirish
    const lawView = document.createElement("div");
    lawView.id = "hc-subview-law";
    lawView.className = "hc-subview";
    lawView.innerHTML = `
      <div class="hc-back-bar">
        <button class="hc-back-btn" id="hc-law-back">← Orqaga</button>
        <h2 class="hc-subview-title">⚖️ Huquqiy savodxonlik</h2>
      </div>
      <div id="hc-law-content"></div>
    `;
    const lawContent = lawView.querySelector("#hc-law-content");

    let collectLaw = false;
    const children = Array.from(homePage.children);

    children.forEach((child) => {
      if (child === weatherBlock) return;

      const text = (child.textContent || "").toLowerCase();
      if (text.includes("huquqiy savodxonlik") || child.querySelector("#lex-search-input")) {
        collectLaw = true;
      }

      if (collectLaw) {
        lawContent.appendChild(child);
      } else {
        // Yangiliklar, salomlashuv va boshqa eski bloklarni yashirish
        child.style.display = "none";
      }
    });

    // 3. 2 ustunli (AB / DE) Katalog yaratish
    const grid = document.createElement("div");
    grid.id = "hc-catalog-grid";
    grid.className = "hc-grid";
    grid.innerHTML = `
      <button type="button" class="hc-card" id="hc-btn-exams">
        <div class="hc-icon hc-ic-exam">🎓</div>
        <div>
          <div class="hc-title">Imtihonlar</div>
          <div class="hc-sub">DTM, Milliy sertifikat va attestatsiya</div>
        </div>
      </button>

      <button type="button" class="hc-card" id="hc-btn-tests">
        <div class="hc-icon hc-ic-test">📝</div>
        <div>
          <div class="hc-title">Testlar</div>
          <div class="hc-sub">Barcha fanlardan onlayn testlar</div>
        </div>
      </button>

      <button type="button" class="hc-card" id="hc-btn-law">
        <div class="hc-icon hc-ic-law">⚖️</div>
        <div>
          <div class="hc-title">Huquqiy savodxonlik</div>
          <div class="hc-sub">Qonunlar, qarorlar va Lex.uz</div>
        </div>
      </button>

      <button type="button" class="hc-card" id="hc-btn-audio">
        <div class="hc-icon hc-ic-audio">🎧</div>
        <div>
          <div class="hc-title">Audio kitoblar</div>
          <div class="hc-sub">Adabiyot va foydali audio asarlar</div>
        </div>
      </button>
    `;

    // 4. Audio kitoblar ichki oynasi
    const audioView = document.createElement("div");
    audioView.id = "hc-subview-audio";
    audioView.className = "hc-subview";
    audioView.innerHTML = `
      <div class="hc-back-bar">
        <button class="hc-back-btn" id="hc-audio-back">← Orqaga</button>
        <h2 class="hc-subview-title">🎧 Audio kitoblar</h2>
      </div>
      <div class="hc-player-box" id="hc-player-box">
        <div id="hc-now-playing" style="font-size:13px; font-weight:700; margin-bottom:6px;"></div>
        <audio id="hc-audio-el" controls style="width:100%;"></audio>
      </div>
      <div class="hc-audio-list" id="hc-audio-list"></div>
    `;

    // Sahifaga joylashtirish
    if (weatherBlock && weatherBlock.parentElement === homePage) {
      weatherBlock.insertAdjacentElement("afterend", grid);
      grid.insertAdjacentElement("afterend", lawView);
      lawView.insertAdjacentElement("afterend", audioView);
    } else {
      homePage.appendChild(grid);
      homePage.appendChild(lawView);
      homePage.appendChild(audioView);
    }

    // Audio kitoblar ro'yxatini chiqarish
    const audioListEl = document.getElementById("hc-audio-list");
    const playerBox = document.getElementById("hc-player-box");
    const nowPlaying = document.getElementById("hc-now-playing");
    const audioEl = document.getElementById("hc-audio-el");

    audioListEl.innerHTML = AUDIO_BOOKS.map((book, idx) => `
      <div class="hc-audio-card">
        <div>
          <div class="hc-audio-title">${book.title}</div>
          <div class="hc-audio-meta">${book.author} • ${book.duration}</div>
        </div>
        <button type="button" class="hc-play-btn" data-audio-idx="${idx}">▶</button>
      </div>
    `).join("");

    audioListEl.querySelectorAll("[data-audio-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const book = AUDIO_BOOKS[Number(btn.getAttribute("data-audio-idx"))];
        if (!book.url) {
          alert(`"${book.title}" audio fayli tez orada yuklanadi!`);
          return;
        }
        nowPlaying.textContent = "🎧 " + book.title + " — " + book.author;
        audioEl.src = book.url;
        playerBox.style.display = "block";
        audioEl.play().catch(() => {});
      });
    });

    // Katalog va ichki oynalar o'rtasida o'tish
    function showCatalogMain() {
      grid.style.display = "grid";
      lawView.classList.remove("active");
      audioView.classList.remove("active");
    }

    document.getElementById("hc-btn-exams").onclick = () => openTestsPage();
    document.getElementById("hc-btn-tests").onclick = () => openTestsPage();

    document.getElementById("hc-btn-law").onclick = () => {
      grid.style.display = "none";
      audioView.classList.remove("active");
      lawView.classList.add("active");
    };

    document.getElementById("hc-btn-audio").onclick = () => {
      grid.style.display = "none";
      lawView.classList.remove("active");
      audioView.classList.add("active");
    };

    document.getElementById("hc-law-back").onclick = showCatalogMain;
    document.getElementById("hc-audio-back").onclick = showCatalogMain;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(buildCatalog, 160));
  } else {
    setTimeout(buildCatalog, 160);
  }
})();
