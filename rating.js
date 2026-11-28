// SHU YERGA REYTING SERVERINGIZNING /exec HAVOLASINI QO'YING:
const RATING_SERVER_URL = "https://script.google.com/macros/s/AKfycbyMHTdOMlXlDMzgWKNSRRm8_UU0_1iK9h7mj8l2PaWYxkG2pXHmlFMOswyctDlSGQlZ/exec";

(function initLiveRating() {
  let refreshTimer = null;
  let lastSyncedScore = null;
  let lastSyncedTests = null;
  let isFetching = false;

  const style = document.createElement("style");
  style.textContent = `
    .rt-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .rt-live-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      color: #2ecc71;
      background: rgba(46, 204, 113, 0.12);
      padding: 4px 10px;
      border-radius: 20px;
    }
    .rt-live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #2ecc71;
      animation: rtPulse 1.6s infinite;
    }
    @keyframes rtPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(0.8); }
    }
    .rt-refresh-btn {
      border: 1px solid var(--border-color);
      background: var(--secondary-bg);
      color: var(--text-color);
      padding: 6px 12px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .rt-my-card {
      background: linear-gradient(135deg, var(--accent-color), #1a73e8);
      color: #fff;
      border-radius: var(--radius);
      padding: 14px;
      margin-bottom: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .rt-my-card-title { font-size: 12px; opacity: 0.9; margin-bottom: 3px; }
    .rt-my-card-name { font-size: 16px; font-weight: 700; }
    .rt-my-stats { display: flex; gap: 14px; text-align: center; }
    .rt-my-stats strong { display: block; font-size: 17px; }
    .rt-my-stats span { font-size: 11px; opacity: 0.88; }
    .rt-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .rt-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 11px 12px;
      background: var(--secondary-bg);
      border: 1px solid var(--border-color);
      border-radius: 14px;
    }
    .rt-row.is-me {
      border: 1.5px solid var(--accent-color);
      background: rgba(36, 129, 204, 0.08);
    }
    .rt-rank {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 14px;
      background: var(--bg-color);
      flex-shrink: 0;
    }
    .rt-rank.top1 { background: rgba(255, 215, 0, 0.22); font-size: 18px; }
    .rt-rank.top2 { background: rgba(192, 192, 192, 0.25); font-size: 18px; }
    .rt-rank.top3 { background: rgba(205, 127, 50, 0.22); font-size: 18px; }
    .rt-user-info { flex: 1; min-width: 0; }
    .rt-user-name {
      font-size: 14px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .rt-user-sub {
      font-size: 11px;
      color: var(--hint-color);
      margin-top: 2px;
    }
    .rt-score-box {
      text-align: right;
      flex-shrink: 0;
    }
    .rt-score-val {
      font-size: 15px;
      font-weight: 800;
      color: var(--accent-color);
    }
    .rt-score-lbl {
      font-size: 10px;
      color: var(--hint-color);
    }
    .rt-empty {
      text-align: center;
      padding: 28px 16px;
      background: var(--secondary-bg);
      border: 1px solid var(--border-color);
      border-radius: var(--radius);
      color: var(--hint-color);
      font-size: 13px;
      line-height: 1.5;
    }
    .rt-me-tag {
      display: inline-block;
      font-size: 10px;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 6px;
      background: var(--accent-color);
      color: #fff;
      margin-left: 5px;
      vertical-align: middle;
    }
  `;
  document.head.appendChild(style);

  function getTgUser() {
    const u = window.Telegram?.WebApp?.initDataUnsafe?.user;
    if (!u || !u.id) return null;
    const name = [u.first_name, u.last_name].filter(Boolean).join(" ").trim() || u.username || "Foydalanuvchi";
    return {
      id: String(u.id),
      name: name,
      username: u.username || ""
    };
  }

  function getLocalProgress() {
    const score = Math.max(0, parseInt(localStorage.getItem("app_score") || "0", 10) || 0);
    const tests = Math.max(0, parseInt(localStorage.getItem("app_tests") || "0", 10) || 0);
    return { score, tests };
  }

  function escapeStr(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function findRatingPage() {
    return (
      document.getElementById("page-rating") ||
      document.getElementById("page-leaderboard") ||
      document.getElementById("page-reyting") ||
      document.querySelector('[id*="rating"], [id*="reyting"], [id*="leader"]')
    );
  }

  function buildRatingLayout() {
    const page = findRatingPage();
    if (!page) return false;

    page.innerHTML = `
      <div class="rt-header">
        <div>
          <h1 class="page-title" style="margin-bottom: 4px;">🏆 Jonli reyting</h1>
          <span class="rt-live-badge"><span class="rt-live-dot"></span><span id="rt-total-count">Yuklanmoqda...</span></span>
        </div>
        <button class="rt-refresh-btn" id="rt-refresh-btn">🔄 Yangilash</button>
      </div>

      <div id="rt-my-summary"></div>
      <div class="rt-list" id="rt-list-container">
        <div class="rt-empty">Reyting yuklanmoqda...</div>
      </div>
    `;

    const btn = document.getElementById("rt-refresh-btn");
    if (btn) {
      btn.addEventListener("click", () => {
        syncAndLoad(false, true);
      });
    }
    return true;
  }

  function renderLeaderboard(data) {
    const listEl = document.getElementById("rt-list-container");
    const totalEl = document.getElementById("rt-total-count");
    const myEl = document.getElementById("rt-my-summary");
    if (!listEl) return;

    const tgUser = getTgUser();
    const list = Array.isArray(data.leaderboard) ? data.leaderboard : [];
    const total = Number(data.totalUsers) || list.length;

    if (totalEl) {
      totalEl.textContent = total + " nafar ishtirokchi";
    }

    if (myEl) {
      if (tgUser && data.me) {
        myEl.innerHTML = `
          <div class="rt-my-card">
            <div>
              <div class="rt-my-card-title">Sizning natijangiz</div>
              <div class="rt-my-card-name">${escapeStr(data.me.name)}</div>
            </div>
            <div class="rt-my-stats">
              <div><strong>#${data.myRank || "-"}</strong><span>O‘rin</span></div>
              <div><strong>${data.me.score}</strong><span>Ball</span></div>
              <div><strong>${data.me.tests}</strong><span>Test</span></div>
            </div>
          </div>
        `;
      } else if (!tgUser) {
        myEl.innerHTML = `
          <div class="rt-empty" style="margin-bottom:10px; padding:10px 12px;">
            Reytingda ishtirok etish uchun ilovani Telegram bot orqali oching.
          </div>
        `;
      } else {
        myEl.innerHTML = "";
      }
    }

    if (!list.length) {
      listEl.innerHTML = `
        <div class="rt-empty">
          Hozircha reytingda ishtirokchilar yo‘q.<br>
          Birinchi bo‘lib test yechib ball to‘plang!
        </div>
      `;
      return;
    }

    listEl.innerHTML = list.map((u, idx) => {
      const rank = idx + 1;
      const isMe = tgUser && String(u.id) === tgUser.id;
      const rankClass = rank === 1 ? "top1" : rank === 2 ? "top2" : rank === 3 ? "top3" : "";
      const rankIcon = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : rank;
      const subText = (u.username ? "@" + escapeStr(u.username) + " • " : "") + u.tests + " ta test";

      return `
        <div class="rt-row ${isMe ? "is-me" : ""}">
          <div class="rt-rank ${rankClass}">${rankIcon}</div>
          <div class="rt-user-info">
            <div class="rt-user-name">
              ${escapeStr(u.name)}${isMe ? '<span class="rt-me-tag">Siz</span>' : ""}
            </div>
            <div class="rt-user-sub">${subText}</div>
          </div>
          <div class="rt-score-box">
            <div class="rt-score-val">${u.score}</div>
            <div class="rt-score-lbl">ball</div>
          </div>
        </div>
      `;
    }).join("");
  }

  async function syncAndLoad(forceReset = false, manual = false) {
    if (RATING_SERVER_URL.includes("BU_YERGA")) {
      const listEl = document.getElementById("rt-list-container");
      if (listEl) {
        listEl.innerHTML = `<div class="rt-empty">⚠️ <code>rating.js</code> faylining 2-qatoriga Reyting server havolangizni kiriting.</div>`;
      }
      return;
    }

    if (isFetching && !forceReset) return;
    isFetching = true;

    const btn = document.getElementById("rt-refresh-btn");
    if (btn && manual) btn.textContent = "⏳...";

    try {
      const tgUser = getTgUser();
      const { score, tests } = getLocalProgress();
      let res;

      if (tgUser) {
        lastSyncedScore = score;
        lastSyncedTests = tests;
        res = await fetch(RATING_SERVER_URL, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "sync",
            id: tgUser.id,
            name: tgUser.name,
            username: tgUser.username,
            score: score,
            tests: tests,
            reset: forceReset
          })
        });
      } else {
        res = await fetch(RATING_SERVER_URL + "?t=" + Date.now(), {
          method: "GET",
          redirect: "follow"
        });
      }

      const data = await res.json();
      if (data && data.ok) {
        renderLeaderboard(data);
        // Serverdagi ball local'dan katta bo'lsa (boshqa qurilmadan kirganda), local'ni yangilab qo'yish
        if (!forceReset && data.me && data.me.score > score) {
          localStorage.setItem("app_score", String(data.me.score));
          localStorage.setItem("app_tests", String(data.me.tests));
          if (typeof window.updateStatsUI === "function") {
            try { window.updateStatsUI(); } catch (e) {}
          }
        }
      }
    } catch (err) {
      const listEl = document.getElementById("rt-list-container");
      if (listEl && manual) {
        listEl.innerHTML = `<div class="rt-empty">⚠️ Reytingni yuklashda aloqa xatosi yuz berdi. Qayta urinib ko‘ring.</div>`;
      }
    } finally {
      isFetching = false;
      if (btn && manual) btn.textContent = "🔄 Yangilash";
    }
  }

  function watchScoreChanges() {
    // Har 3 soniyada test yechilib ball o'zgarganini avtomatik tekshirish
    setInterval(() => {
      const { score, tests } = getLocalProgress();
      if (lastSyncedScore !== null && (score !== lastSyncedScore || tests !== lastSyncedTests)) {
        const isReset = score === 0 && tests === 0 && lastSyncedScore > 0;
        syncAndLoad(isReset, false);
      }
    }, 3000);

    // Har 15 soniyada jonli reytingni yangilab turish (faqat Reyting oynasi ochiq bo'lsa)
    refreshTimer = setInterval(() => {
      const page = findRatingPage();
      if (page && page.offsetParent !== null) {
        syncAndLoad(false, false);
      }
    }, 15000);

    // Pastki menyudan Reyting bosilganda darhol yangilash
    document.addEventListener("click", (e) => {
      const navBtn = e.target.closest("button, .nav-item, [onclick]");
      if (navBtn && /reyting|rating|leader/i.test((navBtn.textContent || "") + " " + (navBtn.getAttribute("onclick") || ""))) {
        setTimeout(() => syncAndLoad(false, false), 150);
      }
    });
  }

  function start() {
    buildRatingLayout();
    syncAndLoad(false, false);
    watchScoreChanges();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
