(function cleanEdvixProfile() {
  function applyCleanup() {
    // 1. "Balans" blokini butunlay yashirish
    document.querySelectorAll("div, section").forEach(el => {
      const txt = (el.textContent || "").toLowerCase();
      if (
        txt.includes("balans") &&
        (txt.includes("joriy holati") || txt.includes("to‘ldirish") || txt.includes("to'ldirish")) &&
        !txt.includes("bildirishnomalar") &&
        !txt.includes("mavzu")
      ) {
        el.style.display = "none";
      }
    });

    // 2. "Har bir taklif qilingan do'st uchun: ..." qatorini olib tashlash
    document.querySelectorAll("p, div, span").forEach(el => {
      if (el.children.length > 2) return;
      const txt = (el.textContent || "").toLowerCase();
      if (txt.includes("har bir taklif qilingan")) {
        // Agar alohida qator bo'lsa, o'zini yashiramiz
        if (!txt.includes("taklif qilgan do")) {
          el.style.display = "none";
        } else {
          // Agar bitta element ichida <br> bilan yozilgan bo'lsa, faqat 2-qatorni kesib tashlaymiz
          el.innerHTML = el.innerHTML.replace(/<br\s*\/?>\s*Har bir taklif qilingan[\s\S]*$/i, "");
        }
      }
    });
  }

  applyCleanup();
  setInterval(applyCleanup, 400);
})();
