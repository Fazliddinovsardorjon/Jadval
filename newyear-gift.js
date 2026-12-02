(function initEdvixNewYearGift() {
  const BOT_USERNAME = "EDVIX_bot"; // Botingiz username (@ belgisisiz)
  const tg = window.Telegram && window.Telegram.WebApp;
  const tgUser = tg?.initDataUnsafe?.user;

  const myId = tgUser?.id ? String(tgUser.id) : (localStorage.getItem("edvix_guest_id") || (() => {
    const id = "u" + Math.floor(100000 + Math.random() * 900000);
    localStorage.setItem("edvix_guest_id", id);
    return id;
  })());

  const myName = tgUser
    ? [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ")
    : "Siz (Foydalanuvchi)";

  const STORAGE_KEY = "edvix_ny_state_v1_" + myId;
  const INTRO_SEEN_KEY = "edvix_ny_intro_seen_" + myId;

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
        points: 0,
        tests: 0,
        refs: [],
        referredBy: null
      };
    } catch (_) {
      return { points: 0, tests: 0, refs: [], referredBy: null };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  // Referal parametrini aniqlash (?start=ref_12345 yoki startapp=ref_12345)
  function checkIncomingReferral() {
    const st = loadState();
    if (st.referredBy) return;

    let startParam = tg?.initDataUnsafe?.start_param || "";
    if (!startParam) {
      const urlParams = new URLSearchParams(window.location.search);
      startParam = urlParams.get("tgWebAppStartParam") || urlParams.get("start") || urlParams.get("ref") || "";
    }

    if (startParam && startParam.startsWith("ref_")) {
      const inviterId = startParam.replace("ref_", "").trim();
      if (inviterId && inviterId !== myId) {
        st.referredBy = inviterId;
        st.points += 50; // Yangi foydalanuvchiga start bonusi
        saveState(st);

        // Shu qurilmada test qilinsa ham taklif qiluvchi hisobiga yozish
        const inviterKey = "edvix_ny_state_v1_" + inviterId;
        try {
          const invData = JSON.parse(localStorage.getItem(inviterKey));
          if (invData && !invData.refs.includes(myId)) {
            invData.refs.push(myId);
            invData.points += 100;
            localStorage.setItem(inviterKey, JSON.stringify(invData));
          }
        } catch (_) {}
      }
    }
  }
  checkIncomingReferral();

  // Ilovadagi testlar natijasini real vaqtda ushlash va ball qo'shish
  let lastCapturedResult = "";
  setInterval(() => {
    const resEl = document.querySelector("#edvix-quiz-modal .eq-score");
    if (resEl && resEl.offsetParent) {
      const raw = resEl.textContent.trim(); // masalan: "22 / 25"
      if (raw && raw !== lastCapturedResult) {
        lastCapturedResult = raw;
        const parts = raw.split("/");
        const correct = parseInt(parts[0], 10) || 0;
        const earned = correct * 5; // Har bir to'g'ri javob uchun 5 ball
        const st = loadState();
        st.tests += 1;
        st.points += earned;
        saveState(st);
      }
    } else {
      lastCapturedResult = "";
    }
  }, 600);

  // Asosiy ekrandagi yoki reytingdagi mavjud ball/testlarni o'qib sinxronlash
  function getSyncedStats() {
    const st = loadState();
    let domPoints = 0;
    let domTests = 0;

    document.querySelectorAll("div, span, b, strong").forEach(el => {
      if (el.closest("#edvix-ny-modal") || el.closest("#edvix-ny-banner")) return;
      const t = (el.textContent || "").trim();
      if (t.includes("Sizning natijangiz")) {
        const nums = t.match(/\d+/g);
        if (nums && nums.length >= 3) {
          domPoints = Math.max(domPoints, parseInt(nums[1], 10) || 0);
          domTests = Math.max(domTests, parseInt(nums[2], 10) || 0);
        }
      }
    });

    const totalPoints = Math.max(st.points, domPoints);
    const totalTests = Math.max(st.tests, domTests);
    return {
      points: totalPoints,
      tests: totalTests,
      refCount: st.refs.length
    };
  }

  // Stillar
  const style = document.createElement("style");
  style.textContent = `
    #edvix-ny-banner {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #0b2948 0%, #164e63 45%, #1e3a8a 100%);
      border: 1px solid rgba(147, 197, 253, 0.38);
      border-radius: 18px;
      padding: 14px 16px;
      margin-bottom: 12px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(14, 116, 144, 0.32);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      user-select: none;
    }
    #edvix-ny-banner::before {
      content: "❄️ ✨ ❄️ 🎄 ❄️ ✨";
      position: absolute;
      top: 3px;
      right: 12px;
      font-size: 11px;
      opacity: 0.7;
      letter-spacing: 3px;
      pointer-events: none;
    }
    #edvix-ny-banner:active { transform: scale(0.99); }
    .eny-ban-left { display: flex; align-items: center; gap: 12px; z-index: 1; }
    .eny-ban-ico {
      width: 46px; height: 46px; border-radius: 14px;
      background: linear-gradient(135deg, #ef4444, #dc2626);
      border: 2px solid #fde047;
      display: flex; align-items: center; justify-content: center;
      font-size: 24px; flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.45);
    }
    .eny-ban-title {
      font-size: 16px; font-weight: 900; color: #fff;
      text-shadow: 0 1px 4px rgba(0,0,0,0.4);
    }
    .eny-ban-sub {
      font-size: 12px; color: #bae6fd; margin-top: 2px; font-weight: 600;
    }
    .eny-ban-arrow {
      background: rgba(255,255,255,0.16); color: #fff;
      padding: 6px 10px; border-radius: 10px; font-size: 12px; font-weight: 800; z-index: 1;
    }

    /* MODAL OYNA */
    #edvix-ny-modal {
      position: fixed; inset: 0; z-index: 2147483647;
      background: #0b1120;
      display: none; flex-direction: column; color: #fff; font-family: inherit;
    }
    #edvix-ny-modal.open { display: flex; }

    /* Qishki va Yangi yil shukuhi foni (Intro uchun) */
    #edvix-ny-modal.winter-bg {
      background:
        radial-gradient(circle at 20% 15%, rgba(56, 189, 248, 0.25), transparent 45%),
        radial-gradient(circle at 85% 20%, rgba(250, 204, 21, 0.18), transparent 40%),
        linear-gradient(180deg, #071930 0%, #0f294a 55%, #091526 100%);
    }
    .eny-snow-layer {
      position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 0;
    }
    .eny-flake {
      position: absolute; top: -20px; color: rgba(255,255,255,0.75);
      animation: enySnowFall linear infinite;
    }
    @keyframes enySnowFall {
      0% { transform: translateY(-20px) rotate(0deg); opacity: 0.9; }
      100% { transform: translateY(105vh) rotate(360deg); opacity: 0.2; }
    }

    .eny-head {
      position: relative; z-index: 2;
      display: flex; align-items: center; justify-content: space-between;
      padding: 13px 16px; background: rgba(15, 23, 42, 0.85);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .eny-head-title { font-size: 16px; font-weight: 800; }
    .eny-close {
      background: rgba(255,255,255,0.12); border: none; color: #fff;
      border-radius: 10px; padding: 6px 12px; font-weight: 700; cursor: pointer;
    }
    .eny-body {
      position: relative; z-index: 2;
      flex: 1; overflow-y: auto; padding: 16px; max-width: 520px; width: 100%; margin: 0 auto;
    }

    /* INTRO OYNASI */
    .eny-intro-hero {
      text-align: center; padding: 14px 10px 6px;
    }
    .eny-intro-icons { font-size: 32px; letter-spacing: 6px; margin-bottom: 6px; }
    .eny-intro-big {
      font-size: 26px; font-weight: 900; line-height: 1.2;
      background: linear-gradient(90deg, #ffffff, #fde047, #7dd3fc);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      margin-bottom: 14px;
    }
    .eny-intro-box {
      background: rgba(15, 23, 42, 0.78);
      border: 1px solid rgba(147, 197, 253, 0.28);
      border-radius: 18px; padding: 16px;
      line-height: 1.55; font-size: 14.5px; color: #e2e8f0;
      box-shadow: 0 10px 30px rgba(0,0,0,0.35);
    }
    .eny-prize-pill {
      display: flex; justify-content: space-between; align-items: center;
      background: rgba(255,255,255,0.06); border-radius: 12px;
      padding: 9px 12px; margin-top: 7px; font-weight: 700;
    }
    .eny-start-btn {
      width: 100%; border: none; border-radius: 14px; padding: 15px;
      margin-top: 16px; font-size: 17px; font-weight: 900; color: #0f172a;
      background: linear-gradient(135deg, #fde047, #f59e0b);
      box-shadow: 0 8px 22px rgba(245, 158, 11, 0.45);
      cursor: pointer;
    }

    /* REYTING VA PODIUM (1, 2, 3-O'RINLAR) */
    .eny-stats-card {
      background: #171b24; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px; padding: 14px; margin-bottom: 12px;
    }
    .eny-stats-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 10px;
    }
    .eny-stat-item {
      background: #0f1218; border-radius: 12px; padding: 10px 6px; text-align: center;
      border: 1px solid rgba(255,255,255,0.06);
    }
    .eny-stat-val { font-size: 18px; font-weight: 900; color: #60a5fa; }
    .eny-stat-lbl { font-size: 11px; color: #9ca3af; margin-top: 2px; }

    .eny-ref-card {
      background: #171b24; border: 1px solid rgba(59,130,246,0.3);
      border-radius: 16px; padding: 14px; margin-bottom: 14px;
    }
    .eny-ref-link {
      background: #0f1218; border: 1px dashed rgba(255,255,255,0.2);
      border-radius: 10px; padding: 9px 10px; font-size: 12px; color: #93c5fd;
      word-break: break-all; margin: 8px 0;
    }
    .eny-ref-btns { display: flex; gap: 8px; }
    .eny-btn {
      flex: 1; border: none; border-radius: 11px; padding: 11px;
      font-size: 13.5px; font-weight: 800; cursor: pointer;
    }
    .eny-btn-blue { background: #2b8cee; color: #fff; }
    .eny-btn-dark { background: rgba(255,255,255,0.1); color: #fff; }

    /* 1-O'RIN MAXSUS QISHKI-OLTIN DIZAYN */
    .eny-rank-1 {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, #422006 0%, #854d0e 48%, #064e3b 100%);
      border: 2px solid #fde047;
      border-radius: 18px; padding: 14px; margin-bottom: 10px;
      box-shadow: 0 8px 24px rgba(234, 179, 8, 0.32);
    }
    .eny-rank-1::after {
      content: "🎄 ❄️ 👑 ❄️ ✨";
      position: absolute; top: 6px; right: 10px; font-size: 13px; opacity: 0.9;
    }

    /* 2-O'RIN MAXSUS KUMUSH-MUZLI DIZAYN */
    .eny-rank-2 {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, #0c4a6e 0%, #1e3a8a 55%, #334155 100%);
      border: 2px solid #7dd3fc;
      border-radius: 18px; padding: 14px; margin-bottom: 10px;
      box-shadow: 0 6px 20px rgba(56, 189, 248, 0.25);
    }
    .eny-rank-2::after {
      content: "❄️ ⛄ 🥈 ❄️";
      position: absolute; top: 6px; right: 10px; font-size: 13px; opacity: 0.9;
    }

    /* 3-O'RIN MAXSUS BRONZA-QISHKI DIZAYN */
    .eny-rank-3 {
      position: relative; overflow: hidden;
      background: linear-gradient(135deg, #3b0764 0%, #581c87 50%, #7c2d12 100%);
      border: 2px solid #fdba74;
      border-radius: 18px; padding: 14px; margin-bottom: 12px;
      box-shadow: 0 6px 18px rgba(251, 146, 60, 0.22);
    }
    .eny-rank-3::after {
      content: "🎁 ❄️ 🥉 ❄️";
      position: absolute; top: 6px; right: 10px; font-size: 13px; opacity: 0.9;
    }

    /* 4+ ODDIY O'RINLAR */
    .eny-rank-normal {
      background: #171b24;
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 14px; padding: 12px 14px; margin-bottom: 8px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .eny-top-row {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
    }
    .eny-badge {
      font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 8px;
      background: rgba(0,0,0,0.35); color: #fde047; display: inline-block; margin-top: 4px;
    }
  `;
  document.head.appendChild(style);

  // Modal yaratish
  const modal = document.createElement("div");
  modal.id = "edvix-ny-modal";
  modal.innerHTML = `
    <div class="eny-snow-layer" id="eny-snow"></div>
    <div class="eny-head">
      <div class="eny-head-title">🎁 Yangi yil sovg‘asi</div>
      <button class="eny-close" id="eny-close">✕ Yopish</button>
    </div>
    <div class="eny-body" id="eny-body"></div>
  `;
  document.body.appendChild(modal);

  // Qor parchalari generatsiyasi
  const snowBox = modal.querySelector("#eny-snow");
  const flakes = ["❄", "❅", "❆", "✨"];
  for (let i = 0; i < 22; i++) {
    const f = document.createElement("span");
    f.className = "eny-flake";
    f.textContent = flakes[i % flakes.length];
    f.style.left = Math.random() * 100 + "%";
    f.style.fontSize = (10 + Math.random() * 12) + "px";
    f.style.animationDuration = (5 + Math.random() * 7) + "s";
    f.style.animationDelay = (Math.random() * 5) + "s";
    snowBox.appendChild(f);
  }

  modal.querySelector("#eny-close").onclick = () => {
    modal.classList.remove("open");
  };

  // Asosiy ekranda ob-havo va soat blokining SHUNDOQ TEPASIGA banner joylash
  function injectTopBanner() {
    if (document.getElementById("edvix-ny-banner")) return;

    const allDivs = document.querySelectorAll("div, section, header");
    for (const el of allDivs) {
      if (!el.offsetParent) continue;
      if (el.closest("#edvix-ny-modal") || el.closest("#edvix-ny-banner")) continue;
      const txt = (el.textContent || "").toLowerCase();
      // Soat va ob-havo kartasini aniqlash (masalan: "°c" va "dekabr" yoki soat ":" bor blok)
      if ((txt.includes("°c") || txt.includes("bulutli") || txt.includes("ochiq")) && txt.includes(":") && txt.length < 220) {
        let weatherCard = el;
        while (weatherCard.parentElement && weatherCard.parentElement !== document.body) {
          const pTxt = (weatherCard.parentElement.textContent || "").toLowerCase();
          if (pTxt.includes("imtihonlar") || pTxt.includes("testlar")) break;
          if ((weatherCard.parentElement.textContent || "").length > 260) break;
          weatherCard = weatherCard.parentElement;
        }
        if (!weatherCard || !weatherCard.parentElement) continue;

        const banner = document.createElement("div");
        banner.id = "edvix-ny-banner";
        banner.innerHTML = `
          <div class="eny-ban-left">
            <div class="eny-ban-ico">🎁</div>
            <div>
              <div class="eny-ban-title">Yangi yil sovg‘asi</div>
              <div class="eny-ban-sub">31-dekabrgacha ball to‘plang va pul yuting!</div>
            </div>
          </div>
          <div class="eny-ban-arrow">Ochish →</div>
        `;
        banner.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          openNewYearModal();
        };

        weatherCard.parentElement.insertBefore(banner, weatherCard);
        break;
      }
    }
  }
  setInterval(injectTopBanner, 450);
  injectTopBanner();

  function openNewYearModal() {
    modal.classList.add("open");
    const alreadySeen = localStorage.getItem(INTRO_SEEN_KEY) === "1";
    if (!alreadySeen) {
      renderIntroScreen();
    } else {
      renderLeaderboardScreen();
    }
  }

  // 1-OYNA: FAQAT ILK MARTA KIRGANDA CHIQADIGAN TUSHUNTIRISH OYNASI
  function renderIntroScreen() {
    modal.classList.add("winter-bg");
    snowBox.style.display = "block";
    const body = document.getElementById("eny-body");

    body.innerHTML = `
      <div class="eny-intro-hero">
        <div class="eny-intro-icons">🎄 ❄️ 🎁 ❄️ 🎄</div>
        <div class="eny-intro-big">Yangi yil sovg‘asini olish</div>
      </div>

      <div class="eny-intro-box">
        <div style="font-size:17px;font-weight:900;color:#fde047;margin-bottom:8px;">
          <b>Sovg‘ani qanday olaman?</b>
        </div>
        <div style="margin-bottom:6px;">1. 31-dekabr sanigacha testlarni ishlab, eng kamida 1000 ball to‘plang!</div>
        <div style="margin-bottom:6px;">2. Referal havolangiz orqali ko‘proq do‘stlaringizni taklif qiling!</div>
        <div style="margin-bottom:14px;">3. Ilovada doim faol bo‘ling!</div>

        <div style="font-size:16px;font-weight:900;color:#7dd3fc;margin-bottom:4px;">
          Sovg‘alar:
        </div>
        <div class="eny-prize-pill">
          <span>🥇 1. O‘rin</span>
          <span style="color:#fde047;">100 ming so‘m</span>
        </div>
        <div class="eny-prize-pill">
          <span>🥈 2. O‘rin</span>
          <span style="color:#e2e8f0;">80 ming so‘m</span>
        </div>
        <div class="eny-prize-pill">
          <span>🥉 3. O‘rin</span>
          <span style="color:#fdba74;">70 ming so‘m</span>
        </div>

        <div style="margin-top:14px;font-size:14.5px;color:#fff;">
          Tayyormisiz? Unday bo‘lsa <b>boshlash</b> tugmasini bosing! Biz sizga ishonamiz! Siz albatta sovg‘alardan biriga ega bo‘lasiz!!!
        </div>

        <button class="eny-start-btn" id="eny-start-btn">🚀 Boshlash</button>
      </div>
    `;

    body.querySelector("#eny-start-btn").onclick = () => {
      localStorage.setItem(INTRO_SEEN_KEY, "1");
      renderLeaderboardScreen();
    };
  }

  // 2-OYNA: ASOSIY REYTING (1-2-3 QISHKI BEZAKLI, QOLGANLAR ODDIY) + REFERAL + BALLAR
  function renderLeaderboardScreen() {
    modal.classList.remove("winter-bg");
    snowBox.style.display = "none";

    const stats = getSyncedStats();
    const refLink = `https://t.me/${BOT_USERNAME}?start=ref_${myId}`;
    const needMore = Math.max(0, 1000 - stats.points);

    // Mavjud reyting ishtirokchilarini DOMdan o'qish va o'zingiz bilan birlashtirish
    const map = new Map();
    map.set(myName, {
      name: myName,
      points: stats.points,
      tests: stats.tests,
      refs: stats.refCount,
      isMe: true
    });

    document.querySelectorAll("div").forEach(card => {
      if (card.closest("#edvix-ny-modal")) return;
      const t = (card.textContent || "").trim();
      const m = t.match(/([A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ'\s]{3,32})\s*(?:Siz)?\s*(?:@[A-Za-z0-9_]+\s*[•·]?\s*)?(\d+)\s*ta\s*test\s*(\d+)\s*ball/i);
      if (m) {
        const pName = m[1].trim();
        const pTests = parseInt(m[2], 10) || 0;
        const pPts = parseInt(m[3], 10) || 0;
        if (pName && !map.has(pName)) {
          map.set(pName, { name: pName, points: pPts, tests: pTests, refs: 0, isMe: false });
        }
      }
    });

    const list = Array.from(map.values()).sort((a, b) => b.points - a.points || b.tests - a.tests);
    const myRank = list.findIndex(u => u.isMe) + 1;

    let rankingHtml = "";
    list.forEach((u, idx) => {
      const rank = idx + 1;
      const meTag = u.isMe ? ` <span style="background:#2b8cee;color:#fff;font-size:10px;padding:2px 6px;border-radius:6px;">Siz</span>` : "";

      if (rank === 1) {
        rankingHtml += `
          <div class="eny-rank-1">
            <div class="eny-top-row">
              <div>
                <div style="font-size:16px;font-weight:900;color:#fff;">🥇 1. ${u.name}${meTag}</div>
                <div style="font-size:12px;color:#fef08a;margin-top:3px;">📝 ${u.tests} ta test • 👥 ${u.refs} do‘st</div>
                <div class="eny-badge">🎁 Sovg‘a: 100 ming so‘m</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:22px;font-weight:900;color:#fde047;">${u.points}</div>
                <div style="font-size:11px;color:#fef08a;">ball</div>
              </div>
            </div>
          </div>
        `;
      } else if (rank === 2) {
        rankingHtml += `
          <div class="eny-rank-2">
            <div class="eny-top-row">
              <div>
                <div style="font-size:15.5px;font-weight:900;color:#fff;">🥈 2. ${u.name}${meTag}</div>
                <div style="font-size:12px;color:#bae6fd;margin-top:3px;">📝 ${u.tests} ta test • 👥 ${u.refs} do‘st</div>
                <div class="eny-badge" style="color:#7dd3fc;">🎁 Sovg‘a: 80 ming so‘m</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:21px;font-weight:900;color:#7dd3fc;">${u.points}</div>
                <div style="font-size:11px;color:#bae6fd;">ball</div>
              </div>
            </div>
          </div>
        `;
      } else if (rank === 3) {
        rankingHtml += `
          <div class="eny-rank-3">
            <div class="eny-top-row">
              <div>
                <div style="font-size:15.5px;font-weight:900;color:#fff;">🥉 3. ${u.name}${meTag}</div>
                <div style="font-size:12px;color:#fed7aa;margin-top:3px;">📝 ${u.tests} ta test • 👥 ${u.refs} do‘st</div>
                <div class="eny-badge" style="color:#fdba74;">🎁 Sovg‘a: 70 ming so‘m</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:21px;font-weight:900;color:#fdba74;">${u.points}</div>
                <div style="font-size:11px;color:#fed7aa;">ball</div>
              </div>
            </div>
          </div>
        `;
      } else {
        rankingHtml += `
          <div class="eny-rank-normal">
            <div>
              <div style="font-size:14px;font-weight:700;color:#fff;">${rank}. ${u.name}${meTag}</div>
              <div style="font-size:12px;color:#9ca3af;margin-top:2px;">📝 ${u.tests} ta test</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:16px;font-weight:800;color:#60a5fa;">${u.points}</div>
              <div style="font-size:11px;color:#9ca3af;">ball</div>
            </div>
          </div>
        `;
      }
    });

    const body = document.getElementById("eny-body");
    body.innerHTML = `
      <div class="eny-stats-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:15px;font-weight:800;">📊 Sizning natijangiz</span>
          <span style="font-size:12px;color:${needMore === 0 ? "#4ade80" : "#facc15"};font-weight:700;">
            ${needMore === 0 ? "✅ 1000 ballik shart bajarildi!" : `1000 ballga yana ${needMore} ball qoldi`}
          </span>
        </div>
        <div class="eny-stats-grid">
          <div class="eny-stat-item">
            <div class="eny-stat-val">#${myRank}</div>
            <div class="eny-stat-lbl">O‘rningiz</div>
          </div>
          <div class="eny-stat-item">
            <div class="eny-stat-val">${stats.points}</div>
            <div class="eny-stat-lbl">To‘plangan ball</div>
          </div>
          <div class="eny-stat-item">
            <div class="eny-stat-val">${stats.tests}</div>
            <div class="eny-stat-lbl">Ishlangan test</div>
          </div>
        </div>
      </div>

      <div class="eny-ref-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:14.5px;font-weight:800;">🔗 Shaxsiy referal havolangiz</span>
          <span style="font-size:12px;color:#60a5fa;font-weight:700;">Takliflar: ${stats.refCount} ta</span>
        </div>
        <div class="eny-ref-link">${refLink}</div>
        <div class="eny-ref-btns">
          <button class="eny-btn eny-btn-blue" id="eny-ref-share">📤 Do‘stlarga yuborish</button>
          <button class="eny-btn eny-btn-dark" id="eny-ref-copy">📋 Nusxalash</button>
        </div>
      </div>

      <div style="font-size:15px;font-weight:800;margin-bottom:8px;">🏆 Yangi yil reytingi (31-dekabrgacha)</div>
      ${rankingHtml}
    `;

    body.querySelector("#eny-ref-share").onclick = () => {
      const shareText = `🎁 EDVIX Yangi yil tanlovida qatnashing va 100 000 so‘mgacha yutib oling!\nMening havolam orqali kiring:`;
      const url = `https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent(shareText)}`;
      if (tg?.openTelegramLink) tg.openTelegramLink(url);
      else window.open(url, "_blank");
    };

    const copyBtn = body.querySelector("#eny-ref-copy");
    copyBtn.onclick = () => {
      navigator.clipboard?.writeText(refLink);
      copyBtn.textContent = "✅ Nusxalandi";
      setTimeout(() => (copyBtn.textContent = "📋 Nusxalash"), 1800);
    };
  }
})();
