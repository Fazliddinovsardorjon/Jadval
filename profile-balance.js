(function cleanEdvixProfile() {
  const CARD_NUMBER = "5614 6887 0852 2361";
  const CARD_RAW = "5614688708522361";
  const BOT_USERNAME = "EDVIX_bot"; // Botingiz username (@ belgisisiz)

  const tg = window.Telegram && window.Telegram.WebApp;
  const shareLink = `https://t.me/${BOT_USERNAME}`;

  const style = document.createElement("style");
  style.textContent = `
    #edvix-share-row {
      display: flex; gap: 8px; width: 100%; margin-top: 4px;
    }
    .esr-btn {
      flex: 1; border: none; border-radius: 12px; padding: 12px 10px;
      font-size: 14px; font-weight: 700; cursor: pointer; text-align: center;
    }
    .esr-primary { background: #2b8cee; color: #fff; }
    .esr-sec { background: rgba(255,255,255,0.1); color: #fff; border: 1px solid rgba(255,255,255,0.14); }
  `;
  document.head.appendChild(style);

  function norm(s) {
    return (s || "").toLowerCase().replace(/[\u2018\u2019\u02BB\u02BC'`´]/g, "'").trim();
  }

  function applyCleanup() {
    // 1. "Balans" blokini yashirish
    document.querySelectorAll("div, section").forEach(el => {
      const txt = norm(el.textContent);
      if (
        txt.includes("balans") &&
        (txt.includes("joriy holati") || txt.includes("to'ldirish")) &&
        !txt.includes("bildirishnomalar") &&
        !txt.includes("mavzu")
      ) {
        el.style.display = "none";
      }
    });

    // 2. "0 ta" va do'stlar soni / 2 000 so'm yozuvlarini butunlay yashirish
    document.querySelectorAll("span, p, div").forEach(el => {
      if (el.closest("#edvix-share-row")) return;
      const raw = (el.textContent || "").trim();
      const low = norm(raw);

      if (el.children.length <= 2 && /^\d+\s*ta(\s*[▾▼])?$/i.test(raw)) {
        el.textContent = raw.replace(/\d+\s*ta/gi, "").trim();
      }

      if (
        raw.length < 250 &&
        !el.querySelector("button") &&
        !el.querySelector("#edvix-share-row") &&
        (
          low.includes("taklif qilgan") ||
          low.includes("har bir taklif") ||
          low.includes("2 000 so'm") ||
          low.includes("2000 so'm")
        )
      ) {
        el.style.display = "none";
      }
    });

    // 3. Faqat ICHKI ko'k tugmani "Ulashish" va "Nusxalash" ga almashtirish
    document.querySelectorAll("button").forEach(btn => {
      if (btn.closest("#edvix-share-row") || btn.dataset.edvixShareReplaced === "1") return;
      const raw = (btn.textContent || "").trim();
      const low = norm(raw);

      if (raw.includes("👥") || raw.includes("▾") || raw.includes("▼")) return;

      if (low.includes("do'stlarni taklif qilish")) {
        btn.dataset.edvixShareReplaced = "1";
        btn.style.display = "none";

        if (!document.getElementById("edvix-share-row")) {
          const row = document.createElement("div");
          row.id = "edvix-share-row";
          row.innerHTML = `
            <button type="button" class="esr-btn esr-primary" id="esr-share-btn">📤 Ulashish</button>
            <button type="button" class="esr-btn esr-sec" id="esr-copy-btn">📋 Nusxalash</button>
          `;
          btn.parentElement.insertBefore(row, btn.nextSibling);

          row.querySelector("#esr-share-btn").onclick = () => {
            const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(shareLink)}&text=${encodeURIComponent("EDVIX — aqlli ta'lim ilovasiga qo'shiling!")}`;
            if (tg && tg.openTelegramLink) tg.openTelegramLink(shareUrl);
            else window.open(shareUrl, "_blank");
          };

          const copyBtn = row.querySelector("#esr-copy-btn");
          copyBtn.onclick = () => {
            navigator.clipboard?.writeText(shareLink);
            copyBtn.textContent = "✅ Nusxalandi";
            setTimeout(() => (copyBtn.textContent = "📋 Nusxalash"), 1800);
          };
        }
      }
    });

    // 4. Karta raqamini yangisiga almashtirish
    document.querySelectorAll("div, p, span, b, strong, h3, h4").forEach(el => {
      if (el.children.length === 0) {
        const txt = (el.textContent || "").trim();
        if (txt.includes("8600 0000 0000 0000") || txt.includes("8600000000000000")) {
          el.textContent = txt.replace(/8600\s*0000\s*0000\s*0000/g, CARD_NUMBER);
        }
      }
    });

    // 5. Karta yonidagi "Nusxalash" tugmasini yangi kartaga ulash
    document.querySelectorAll("button").forEach(btn => {
      if (btn.closest("#edvix-share-row") || btn.dataset.edvixCardFixed === "1") return;
      const t = norm(btn.textContent);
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

    // 6. "Qo'llab-quvvatlash summasi (so'm)" maydoni va "To'lash" tugmasini yashirish
    document.querySelectorAll("input").forEach(inp => {
      const ph = norm(inp.placeholder);
      if (ph.includes("summa") || ph.includes("qo'llab-quvvatlash")) {
        inp.style.display = "none";
      }
    });

    document.querySelectorAll("button").forEach(btn => {
      if (norm(btn.textContent) === "to'lash") {
        btn.style.display = "none";
      }
    });

    // 7. Reyting bo'limida foydalanuvchilarning @username qismini yashirish (xavfsizlik uchun)
    document.querySelectorAll("div, p, span").forEach(el => {
      if (el.children.length > 0) return;
      const raw = (el.textContent || "").trim();
      if (raw.includes("@") && /ta\s*test/i.test(raw)) {
        const cleaned = raw.replace(/@[A-Za-z0-9_]+\s*[•·|-]?\s*/g, "").trim();
        if (cleaned !== raw) el.textContent = cleaned;
      }
    });
  }

  applyCleanup();
  setInterval(applyCleanup, 400);
})();
