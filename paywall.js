(function initEdvixPaywall() {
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
    syncBalanceUI(p.balance);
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

  function syncBalanceUI(bal) {
    const formatted = formatSum(bal);
    const el = document.getElementById("epb-bal-val");
    if (el) el.textContent = formatted;
  }

  // Modal oynasi dizayni
  const style = document.createElement("style");
  style.textContent = `
    #edvix-pw-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.75);
      backdrop-filter: blur(4px); z-index: 99999;
      display: none; align-items: center; justify-content: center; padding: 18px;
      font-family: inherit;
    }
    #edvix-pw-overlay.open { display: flex; }
    .epw-box {
      width: 100%; max-width: 360px; background: #181b22;
      border: 1px solid rgba(255,255,255,0.12); border-radius: 20px;
      padding: 20px; color: #fff; text-align: center;
      box-shadow: 0 20px 50px rgba(0,0,0,0.6);
    }
    .epw-icon { font-size: 38px; margin-bottom: 8px; }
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

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("open");
  });

  function openPaywallModal(sec, triggerEl) {
    const profile = getProfile();
    const canBuy = profile.balance >= sec.price;
    const need = Math.max(0, sec.price - profile.balance);
    const box = document.getElementById("epw-box");

    box.innerHTML = `
      <div class="epw-icon">🔒</div>
      <div class="epw-title">${sec.name} bo‘limi</div>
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

    box.querySelector("#epw-do-close").onclick = () => overlay.classList.remove("open");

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
        if (triggerEl) triggerEl.click();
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

  function matchSection(el) {
    const clickable = el.closest("button, a, [role='button'], .nav-item, .card, li, div");
    if (!clickable || clickable.closest("#edvix-pw-overlay")) return null;

    // Juda katta konteynerlarni (butun sahifani) ushlab qolmaslik uchun
    const txt = (clickable.textContent || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (!txt || txt.length > 60) return null;

    for (const sec of SECTIONS) {
      for (const k of sec.keys) {
        if (txt === k || txt.startsWith(k + " ") || txt.endsWith(" " + k) || txt.includes(k)) {
          return { sec, el: clickable };
        }
      }
    }
    return null;
  }

  // Bosishlarni ushlab qolish (Capture phase)
  document.addEventListener("click", (e) => {
    const found = matchSection(e.target);
    if (!found) return;
    if (isUnlocked(found.sec.id)) return;

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    openPaywallModal(found.sec, found.el);
  }, true);
})();
