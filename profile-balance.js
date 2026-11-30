(function initEdvixProfileFix() {
  const CARD_NUMBER = "5614 6887 0852 2361";
  const CARD_RAW = "5614688708522361";
  const BOT_USERNAME = "EDVIX_bot"; // Botingiz username (@ belgisisiz)
  const REF_REWARD = 50000;          // 1 do'st uchun mukofot (so'm)

  const tg = window.Telegram && window.Telegram.WebApp;
  const tgUser = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
  const userId = tgUser.id || "guest";
  const refLink = `https://t.me/${BOT_USERNAME}?start=ref_${userId}`;

  const style = document.createElement("style");
  style.textContent = `
    #edvix-ref-panel {
      margin-top: 12px; padding: 12px; border-radius: 12px;
      background: rgba(43,140,238,0.1); border: 1px solid rgba(43,140,238,0.28);
    }
    .erp-text { font-size: 13px; color: #cbd5e1; line-height: 1.45; margin-bottom: 10px; }
    .erp-btns { display: flex; gap: 8px; }
    .erp-btn {
      flex: 1; border: none; border-radius: 10px; padding: 10px 12px;
      font-size: 13px; font-weight: 700; cursor: pointer; text-align: center;
    }
    .erp-primary { background: #2b8cee; color: #fff; }
    .erp-sec { background: rgba(255,255,255,0.1); color: #fff; }
  `;
  document.head.appendChild(style);

  function cleanProfileUI() {
    // 1. Eski "8600 0000 0000 0000" karta raqamini yangisiga almashtirish
    document.querySelectorAll("div, p, span, b, strong, h3, h4").forEach(el => {
      if (el.children.length === 0) {
        const txt = (el.textContent || "").trim();
        if (txt.includes("8600 0000 0000 0000") || txt.includes("8600000000000000")) {
          el.textContent = txt
            .replace(/8600\s*0000\s*0000\s*0000/g, CARD_NUMBER);
        }
      }
    });

    // 2. Karta yonidagi "Nusxalash" tugmasini yangi kartaga ulash
    document.querySelectorAll("button").forEach(btn => {
      if (btn.closest("#edvix-ref-panel") || btn.dataset.edvixCardFixed === "1") return;
      const t = (btn.textContent || "").trim().toLowerCase();
      if (t === "nusxalash") {
        const parentText = (btn.parentElement && btn.parentElement.textContent) || "";
        if (parentText.includes("5614") || parentText.includes("8600") || parentText.includes("Fazliddinov")) {
          const freshBtn = btn.cloneNode(true);
          freshBtn.dataset.edvixCardFixed = "1";
          freshBtn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            navigator.clipboard?.writeText(CARD_RAW);
            freshBtn.textContent = "✅ Nusxalandi";
            setTimeout(() => (freshBtn.textContent = "Nusxalash"), 1800);
          };
          btn.replaceWith(freshBtn);
        }
      }
    });

    // 3. "+ To'ldirish", "- Chiqarish" va "To'lash" tugmalarini yashirish
    document.querySelectorAll("button, a, div[role='button']").forEach(el => {
      if (el.closest("#edvix-ref-panel")) return;
      const t = (el.textContent || "").toLowerCase().replace(/[‘’`']/g, "'").trim();
      if (
        (t.includes("to'ldirish") && !t.includes("balans")) ||
        t.includes("chiqarish") ||
        t === "to'lash" ||
        t.includes("to'lov qilish")
      ) {
        el.style.display = "none";
      }
    });

    // 4. "To'ldirish summasi (so'm)" kiritish maydonini yashirish
    document.querySelectorAll("input").forEach(inp => {
      const ph = (inp.placeholder || "").toLowerCase().replace(/[‘’`']/g, "'");
      if (ph.includes("to'ldirish") || ph.includes("summa") || ph.includes("chiqarish")) {
        inp.style.display = "none";
      }
    });

    // 5. Balans ichiga "Do'stlarni taklif qilish" blokini qo'shish
    if (!document.getElementById("edvix-ref-panel")) {
      const joriyEl = Array.from(document.querySelectorAll("div, p, span"))
        .find(el => el.children.length === 0 && /^joriy holati/i.test((el.textContent || "").trim()));

      if (joriyEl && joriyEl.parentElement) {
        const panel = document.createElement("div");
        panel.id = "edvix-ref-panel";
        panel.innerHTML = `
          <div class="erp-text">
            🎁 <b>Balans faqat do‘stlarni taklif qilish orqali oshadi.</b><br>
            Har bir taklif qilingan do‘st uchun <b>+${REF_REWARD.toLocaleString("ru-RU")} so‘m</b> qo‘shiladi.
          </div>
          <div class="erp-btns">
            <button class="erp-btn erp-primary" id="erp-share">📤 Do‘stga ulashish</button>
            <button class="erp-btn erp-sec" id="erp-copy">📋 Havolani nusxalash</button>
          </div>
        `;

        const balBox = joriyEl.parentElement;
        balBox.insertBefore(panel, balBox.children[2] || null);

        panel.querySelector("#erp-share").onclick = () => {
          const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent("EDVIX — aqlli ta'lim ilovasiga qo'shiling!")}`;
          if (tg && tg.openTelegramLink) tg.openTelegramLink(shareUrl);
          else window.open(shareUrl, "_blank");
        };

        const copyBtn = panel.querySelector("#erp-copy");
        copyBtn.onclick = () => {
          navigator.clipboard?.writeText(refLink);
          copyBtn.textContent = "✅ Nusxalandi";
          setTimeout(() => (copyBtn.textContent = "📋 Havolani nusxalash"), 1800);
        };
      }
    }
  }

  setInterval(cleanProfileUI, 400);
})();
