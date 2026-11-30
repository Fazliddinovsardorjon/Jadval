(function initEdvixStrictPaywall() {
  const BOT_USERNAME = "EDVIX_bot"; // Botingiz username (@ belgisisiz)
  const PROFILE_KEY = "edvix_ref_profile_v1";
  const UNLOCK_KEY = "edvix_unlocked_sections_v1";

  const SECTIONS = [
    { id: "imtihonlar", name: "Imtihonlar", price: 5000, keys: ["imtihonlar", "imtihon"] },
    { id: "testlar", name: "Testlar", price: 2500, keys: ["testlar", "test yechish"] },
    { id: "mantiqiy", name: "Mantiqiy savollar", price: 7500, keys: ["mantiqiy savollar", "mantiqiy"] },
    { id: "ai", name: "AI yordamchi", price: 5000, keys: ["ai yordamchi", "ai yordami", "gemini ai"] },
    { id: "ovozli", name: "Ovozli chat", price: 5000, keys: ["ovozli chat"] }
  ];

  // Ruxsat etilgan (qulflanmaydigan) tugmalar
  const SAFE_KEYS = ["asosiy", "reyting", "profil", "yangiliklar", "huquqiy", "yopish", "nusxalash"];

  const tg = window.Telegram && window.Telegram.WebApp;
  const tgUser = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
  const userId = tgUser.id || "guest";
  const refLink = `https://t.me/${BOT_USERNAME}?start=ref_${userId}`;

  function getProfile() {
    try {
      const s = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
      return { refs: Number(s.refs) || 0, balance: Number(s.balance) || 0 };
    } catch (e) {
      return { refs: 0, balance: 0 };
    }
  }

  function saveProfile(p) {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    } catch (e) {}
  }

  function getUnlocked() {
    try {
      const arr = JSON.parse(localStorage.getItem(UNLOCK_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveUnlocked(arr) {
    try {
      localStorage.setItem(UNLOCK_KEY, JSON.stringify(arr));
    } catch (e) {}
  }

  function isUnlocked(secId) {
    return getUnlocked().includes(secId);
  }

  function formatSum(n) {
    return Number(n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
  }

  function goHome() {
    const navItems = document.querySelectorAll("button, a, div, li");
    for (const el of navItems) {
      if (el.closest("#edvix-pw-overlay")) continue;
      const t = (el.textContent || "").trim().toLowerCase();
      if (t === "asosiy" && el.children.length <= 2) {
        el.click();
        return;
      }
    }
  }

  // Modal dizayni
  const style = document.createElement("style");
  style.textContent = `
    #edvix-pw-overlay {
      position: fixed; inset: 0; background: rgba(10,12,16,0.92);
      backdrop-filter: blur(8px); z-index: 2147483647;
      display: none; align-items: center; justify-content: center; padding: 18px;
      font-family: inherit;
    }
    #edvix-pw-overlay.open { display: flex; }
    .epw-box {
      width: 100%; max-width: 360px; background: #181b22;
      border: 1px solid rgba(255,255,255,0.14); border-radius: 20px;
      padding: 22px 20px; color: #fff; text-align: center;
      box-shadow: 0 20px 50px rgba(0,0,0,0.75);
    }
    .epw-icon { font-size: 40px; margin-bottom: 8px; }
    .epw-title { font-size: 18px; font-weight: 800; margin-bottom: 6px; }
    .epw-sub { font-size: 13px; color: #9ca3af; line-height: 1.45; margin-bottom: 14px; }
    .epw-info {
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
      border-radius: 14px; padding: 12px; margin-bottom: 14px;
      display: flex; justify-content: space-between; font-size: 13px;
    }
    .epw-info b { font-size: 15px; display: block; margin-top: 2px; }
    .epw-price { color: #fbbf24; }
    .epw-bal { color: #60a5fa; }
    .epw-need {
      font-size: 12px; color: #f87171; background: rgba(248,113,113,0.12);
      padding: 8px 10px; border-radius: 10px; margin-bottom: 12px; font-weight: 600;
    }
    .epw-btn {
      width: 100%; border: none; border-radius: 12px; padding: 12px;
      font-size: 14px; font-weight: 800; cursor: pointer; margin-bottom: 8px;
    }
    .epw-btn-unlock { background: #22c55e; color: #fff; }
    .epw-btn-ref { background: #2b8cee; color: #fff; }
    .epw-btn-close { background: rgba(255,255,255,0.08); color: #cbd5e1; margin-bottom: 0; }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "edvix-pw-overlay";
  overlay.innerHTML = `<div class="epw-box" id="epw-box"></div>`;
  document.body.appendChild(overlay);

  let currentSecId = null;

  function openPaywallModal(sec, triggerEl, forceHomeOnClose) {
    if (overlay.classList.contains("open") && currentSecId === sec.id) return;
    currentSecId = sec.id;

    const profile = getProfile();
    const canBuy = profile.balance >= sec.price;
    const need = Math.max(0, sec.price - profile.balance);
    const box = document.getElementById("epw-box");

    box.innerHTML = `
      <div class="epw-icon">🔒</div>
      <div class="epw-title">${sec.name} bo‘limi qulflangan</div>
      <div class="epw-sub">Ushbu bo‘limni ochish uchun do‘stlaringizni taklif qilib yetarli balans to‘plang.</div>
      <div class="epw-info">
        <div style="text-align:left;">
          <span style="color:#9ca3af;">Bo‘lim narxi:</span>
          <b class="epw-price">${formatSum(sec.price)}</b>
        </div>
        <div style="text-align:right;">
          <span style="color:#9ca3af;">Sizning balansingiz:</span>
          <b class="epw-bal">${formatSum(profile.balance)}</b>
        </div>
      </div>
      ${canBuy
        ? `<button class="epw-btn epw-btn-unlock" id="epw-do-unlock">🔓 Bo‘limni ochish (-${formatSum(sec.price)})</button>`
        : `<div class="epw-need">⚠️ Ochish uchun yana ${formatSum(need)} kerak</div>
           <button class="epw-btn epw-btn-ref" id="epw-do-ref">📤 Do‘st taklif qilish</button>`
      }
      <button class="epw-btn epw-btn-close" id="epw-do-close">Yopish</button>
    `;

    overlay.classList.add("open");

    box.querySelector("#epw-do-close").onclick = () => {
      overlay.classList.remove("open");
      currentSecId = null;
      if (forceHomeOnClose) goHome();
    };

    const unlockBtn = box.querySelector("#epw-do-unlock");
    if (unlockBtn) {
      unlockBtn.onclick = () => {
        const cur = getProfile();
        if (cur.balance < sec.price) return;
        cur.balance -= sec.price;
        saveProfile(cur);

        const list = getUnlocked();
        if (!list.includes(sec.id)) {
          list.push(sec.id);
          saveUnlocked(list);
        }

        overlay.classList.remove("open");
        currentSecId = null;
        if (triggerEl && !forceHomeOnClose) triggerEl.click();
      };
    }

    const refBtn = box.querySelector("#epw-do-ref");
    if (refBtn) {
      refBtn.onclick = () => {
        const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent("EDVIX — aqlli ta'lim ilovasiga qo'shiling!")}`;
        if (tg && tg.openTelegramLink) tg.openTelegramLink(shareUrl);
        else window.open(shareUrl, "_blank");
      };
    }
  }

  // 1-QAVAT: Element va uning ota-elementlari bo'yicha qat'iy tekshirish
  function findLockedSectionFromTarget(target) {
    let el = target;
    let depth = 0;

    while (el && el !== document.body && depth < 6) {
      if (el.id === "edvix-pw-overlay") return null;

      const txt = (el.textContent || "").trim().toLowerCase().replace(/\s+/g, " ");
      const onclickAttr = (el.getAttribute && (el.getAttribute("onclick") || "")) || "";
      const combined = (txt + " " + onclickAttr.toLowerCase()).trim();

      // Agar ruxsat etilgan tugma bo'lsa, to'xtatamiz
      if (SAFE_KEYS.includes(txt)) return null;

      if (txt.length > 0 && txt.length <= 150) {
        for (const sec of SECTIONS) {
          for (const k of sec.keys) {
            if (combined.includes(k)) {
              return { sec, el };
            }
          }
        }
      }

      el = el.parentElement;
      depth++;
    }
    return null;
  }

  function blockIfLocked(e) {
    if (e.target && e.target.closest && e.target.closest("#edvix-pw-overlay")) return;
    const found = findLockedSectionFromTarget(e.target);
    if (!found) return;
    if (isUnlocked(found.sec.id)) return;

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    if (e.type === "click") {
      openPaywallModal(found.sec, found.el, false);
    }
  }

  // Bosishni eng boshida ushlab qolish
  document.addEventListener("click", blockIfLocked, true);

  // 2-QAVAT: Agar qulflangan sahifa baribir ochilib qolsa, darhol qulflash
  function guardVisibleScreens() {
    if (overlay.classList.contains("open")) return;

    const headings = document.querySelectorAll("h1, h2, h3, .section-title, .header-title");
    for (const h of headings) {
      if (h.closest("#edvix-pw-overlay")) continue;
      // Element ekranda haqiqatdan ko'rinib turganini tekshirish
      if (!h.offsetParent) continue;

      const txt = (h.textContent || "").trim().toLowerCase();
      for (const sec of SECTIONS) {
        if (isUnlocked(sec.id)) continue;
        for (const k of sec.keys) {
          if (txt.includes(k)) {
            openPaywallModal(sec, null, true);
            return;
          }
        }
      }
    }
  }

  setInterval(guardVisibleScreens, 300);
})();
