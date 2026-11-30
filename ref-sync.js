(function initEdvixRefSync() {
  const REF_API_URL = "https://script.google.com/macros/s/AKfycbz0J7DB9WElNOWSQADc7_PAQb8mBU0K7WXax_wWtwWvfTz01Ad4B5onvEJoZvQWtb7hHw/exec";
  const PROFILE_KEY = "edvix_ref_profile_v1";
  const UNLOCK_KEY = "edvix_unlocked_sections_v1";

  const tg = window.Telegram && window.Telegram.WebApp;
  const tgUser = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
  const userId = tgUser.id;
  if (!userId) return;

  function formatSum(n) {
    return Number(n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
  }

  function updateAllBalanceTexts(balance) {
    const formatted = formatSum(balance);
    const epb = document.getElementById("epb-bal-val");
    if (epb) epb.textContent = formatted;

    // Profil sahifasidagi "0 so'm" yozuvlarini haqiqiy balansga almashtirish
    document.querySelectorAll("div, span, p, b, strong, h2, h3").forEach(el => {
      if (el.children.length === 0) {
        const t = (el.textContent || "").trim();
        if (/^\d[\d\s]*so['‘’]m$/i.test(t) && !el.closest("#edvix-pw-overlay") && !el.closest("#edvix-ref-panel")) {
          el.textContent = formatted;
        }
      }
    });
  }

  async function loadFromServer() {
    try {
      const res = await fetch(`${REF_API_URL}?action=get&userId=${encodeURIComponent(userId)}`);
      const data = await res.json();
      if (typeof data.balance === "number") {
        localStorage.setItem(PROFILE_KEY, JSON.stringify({
          balance: data.balance,
          refs: data.refs || 0
        }));
        if (Array.isArray(data.unlocked)) {
          localStorage.setItem(UNLOCK_KEY, JSON.stringify(data.unlocked));
        }
        updateAllBalanceTexts(data.balance);
      }
    } catch (e) {}
  }

  // Bo'lim ochilganda serverga ham yozib qo'yish
  const origSetItem = localStorage.setItem.bind(localStorage);
  localStorage.setItem = function (key, val) {
    origSetItem(key, val);
    if (key === UNLOCK_KEY) {
      try {
        const list = JSON.parse(val || "[]");
        const lastSec = list[list.length - 1];
        const prices = { imtihonlar: 5000, testlar: 2500, mantiqiy: 7500, ai: 5000, ovozli: 5000 };
        if (lastSec && prices[lastSec]) {
          fetch(REF_API_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "unlock",
              userId: String(userId),
              sectionId: lastSec,
              price: prices[lastSec]
            })
          }).catch(() => {});
        }
      } catch (e) {}
    }
  };

  loadFromServer();
  setInterval(() => {
    try {
      const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
      if (typeof p.balance === "number") updateAllBalanceTexts(p.balance);
    } catch (e) {}
  }, 800);
})();
