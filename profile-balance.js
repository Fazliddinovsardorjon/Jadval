(function initEdvixProfile() {
  // === SOZLAMALAR (O'ZINGIZNIKIGA O'ZGARTIRING) ===
  const CARD_NUMBER = "5614 6887 0852 2361"; // Karta raqamingiz
  const CARD_OWNER  = "Sardorjon Fazliddinov"; // Karta egasi
  const BOT_USERNAME = "EDVIX_bot"; // Botingiz username (@ belgisisiz)
  const REF_REWARD  = 5000; // Har bir taklif qilingan do'st uchun so'm
  // ================================================

  const STORAGE_KEY = "edvix_ref_profile_v1";

  const tg = window.Telegram && window.Telegram.WebApp;
  const tgUser = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
  const userId = tgUser.id || "guest";

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        refs: Number(saved.refs) || 0,
        balance: Number(saved.balance) || 0
      };
    } catch (e) {
      return { refs: 0, balance: 0 };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function formatSum(n) {
    return Number(n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
  }

  // Keraksiz tugmalarni (To'ldirish, Chiqarish, To'lash) yashirish
  function hidePaymentButtons() {
    const btns = document.querySelectorAll("button, a, div[role='button']");
    btns.forEach(btn => {
      if (btn.closest("#edvix-ref-box") || btn.closest("#edvix-support-box")) return;
      const txt = (btn.textContent || "").trim().toLowerCase();
      if (
        txt === "to'ldirish" || txt === "to‘ldirish" || txt.includes("balansni to'ldirish") || txt.includes("balansni to‘ldirish") ||
        txt === "chiqarish" || txt.includes("pul chiqarish") || txt.includes("yechib olish") ||
        txt === "to'lash" || txt === "to‘lash" || txt.includes("qo'llab-quvvatlash uchun to'lash")
      ) {
        btn.style.display = "none";
      }
    });
  }

  const style = document.createElement("style");
  style.textContent = `
    .epb-card {
      background: #1c1f26; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px; padding: 16px; margin-top: 14px; color: #fff;
      font-family: inherit;
    }
    .epb-title { font-size: 15px; font-weight: 800; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }
    .epb-desc { font-size: 13px; color: #9ca3af; line-height: 1.45; margin-bottom: 12px; }
    .epb-bal-row {
      display: flex; justify-content: space-between; align-items: center;
      background: rgba(43,140,238,0.12); border: 1px solid rgba(43,140,238,0.3);
      padding: 12px 14px; border-radius: 12px; margin-bottom: 12px;
    }
    .epb-bal-val { font-size: 20px; font-weight: 900; color: #60a5fa; }
    .epb-ref-count { font-size: 12px; color: #cbd5e1; font-weight: 600; }
    .epb-actions { display: flex; gap: 8px; }
    .epb-btn {
      flex: 1; border: none; border-radius: 12px; padding: 11px 12px;
      font-size: 13px; font-weight: 700; cursor: pointer; text-align: center;
    }
    .epb-btn-primary { background: #2b8cee; color: #fff; }
    .epb-btn-sec { background: rgba(255,255,255,0.08); color: #e5e7eb; border: 1px solid rgba(255,255,255,0.14); }
    .epb-card-num {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      background: rgba(255,255,255,0.05); border: 1px dashed rgba(255,255,255,0.2);
      padding: 12px 14px; border-radius: 12px; margin-top: 8px;
    }
    .epb-num-text { font-size: 16px; font-weight: 800; letter-spacing: 0.8px; color: #f8fafc; }
    .epb-owner { font-size: 12px; color: #9ca3af; margin-top: 4px; }
  `;
  document.head.appendChild(style);

  function mountProfileWidgets() {
    hidePaymentButtons();

    const profileContainer =
      document.getElementById("profile-view") ||
      document.getElementById("profile-section") ||
      document.querySelector("[data-tab='profile']") ||
      Array.from(document.querySelectorAll("h1, h2, h3")).find(el => /profil/i.test(el.textContent || ""))?.parentElement;

    if (!profileContainer || document.getElementById("edvix-ref-box")) return;

    const st = loadState();
    const refLink = `https://t.me/${BOT_USERNAME}?start=ref_${userId}`;

    // 1. Referal orqali balans bloki
    const refBox = document.createElement("div");
    refBox.id = "edvix-ref-box";
    refBox.className = "epb-card";
    refBox.innerHTML = `
      <div class="epb-title">🎁 Balans va do‘stlarni taklif qilish</div>
      <div class="epb-desc">Balans faqat do‘stlaringizni taklif qilish orqali oshadi. Har bir taklif qilingan do‘st uchun <b>+${formatSum(REF_REWARD)}</b> qo‘shiladi.</div>
      <div class="epb-bal-row">
        <div>
          <div style="font-size:11px;color:#9ca3af;">Joriy balans</div>
          <div class="epb-bal-val" id="epb-bal-val">${formatSum(st.balance)}</div>
        </div>
        <div class="epb-ref-count">👥 Takliflar: <b id="epb-ref-cnt">${st.refs}</b></div>
      </div>
      <div class="epb-actions">
        <button class="epb-btn epb-btn-primary" id="epb-share-btn">📤 Do‘stga ulashish</button>
        <button class="epb-btn epb-btn-sec" id="epb-copy-ref">📋 Havolani nusxalash</button>
      </div>
    `;

    // 2. Loyihani qo'llab-quvvatlash (faqat karta raqam)
    const supportBox = document.createElement("div");
    supportBox.id = "edvix-support-box";
    supportBox.className = "epb-card";
    supportBox.innerHTML = `
      <div class="epb-title">🤝 Loyihani qo‘llab-quvvatlash</div>
      <div class="epb-desc">EDVIX ta’lim loyihasi rivojiga hissa qo‘shmoqchi bo‘lsangiz, quyidagi karta raqamidan foydalanishingiz mumkin:</div>
      <div class="epb-card-num">
        <div>
          <div class="epb-num-text">${CARD_NUMBER}</div>
          <div class="epb-owner">${CARD_OWNER}</div>
        </div>
        <button class="epb-btn epb-btn-sec" style="flex:0 0 auto;padding:8px 12px;" id="epb-copy-card">📋 Nusxalash</button>
      </div>
    `;

    profileContainer.appendChild(refBox);
    profileContainer.appendChild(supportBox);

    // Ulashish tugmasi
    refBox.querySelector("#epb-share-btn").onclick = () => {
      const shareText = encodeURIComponent("EDVIX — aqlli ta'lim ilovasiga qo'shiling!");
      const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${shareText}`;
      if (tg && tg.openTelegramLink) {
        tg.openTelegramLink(shareUrl);
      } else {
        window.open(shareUrl, "_blank");
      }
    };

    // Referal havolani nusxalash
    const copyRefBtn = refBox.querySelector("#epb-copy-ref");
    copyRefBtn.onclick = () => {
      navigator.clipboard?.writeText(refLink);
      copyRefBtn.textContent = "✅ Nusxalandi";
      setTimeout(() => (copyRefBtn.textContent = "📋 Havolani nusxalash"), 1800);
    };

    // Karta raqamini nusxalash
    const copyCardBtn = supportBox.querySelector("#epb-copy-card");
    copyCardBtn.onclick = () => {
      navigator.clipboard?.writeText(CARD_NUMBER.replace(/\s+/g, ""));
      copyCardBtn.textContent = "✅ Nusxalandi";
      setTimeout(() => (copyCardBtn.textContent = "📋 Nusxalash"), 1800);
    };
  }

  setInterval(mountProfileWidgets, 500);
})();
