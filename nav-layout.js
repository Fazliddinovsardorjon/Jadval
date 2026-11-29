(function initCustomNavLayout() {
  const style = document.createElement("style");
  style.textContent = `
    /* Eski suzuvchi ovozli chat tugmasini yashirish (endi pastki menyuda) */
    #vc-fab {
      display: none !important;
    }

    /* Markaziy kattaroq Ovozli chat tugmasi */
    .nav-voice-center {
      position: relative;
      display: flex !important;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0 4px !important;
      margin-top: -18px;
      z-index: 5;
    }
    .nav-voice-circle {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent-color, #2481cc), #1a73e8);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 23px;
      box-shadow: 0 4px 14px rgba(36, 129, 204, 0.42);
      border: 3px solid var(--bg-color, #ffffff);
      transition: transform 0.15s ease, background 0.2s ease;
    }
    .nav-voice-center:active .nav-voice-circle {
      transform: scale(0.93);
    }
    .nav-voice-center.vc-live .nav-voice-circle {
      background: linear-gradient(135deg, #2ecc71, #27ae60);
      box-shadow: 0 4px 16px rgba(46, 204, 113, 0.55);
    }
    .nav-voice-label {
      font-size: 10px;
      font-weight: 700;
      margin-top: 2px;
      color: var(--accent-color, #2481cc);
      white-space: nowrap;
    }

    /* Asosiy oynadagi Testlar kartasi */
    .home-tests-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 15px 16px;
      margin: 12px 0 14px;
      border-radius: var(--radius, 16px);
      background: linear-gradient(135deg, var(--accent-color, #2481cc), #1a73e8);
      color: #ffffff;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(36, 129, 204, 0.25);
    }
    .home-tests-card:active {
      transform: scale(0.98);
    }
    .home-tests-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .home-tests-icon {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      flex-shrink: 0;
    }
    .home-tests-title {
      font-size: 16px;
      font-weight: 800;
      margin-bottom: 2px;
    }
    .home-tests-sub {
      font-size: 12px;
      opacity: 0.9;
    }
    .home-tests-arrow {
      font-size: 18px;
      font-weight: 700;
      opacity: 0.9;
    }
  `;
  document.head.appendChild(style);

  function applyNewLayout() {
    // 1. Pastki menyu tugmalarini topish
    const navButtons = Array.from(
      document.querySelectorAll("nav button, .bottom-nav button, .nav-bar button, .tab-bar button, nav .nav-item, .bottom-nav .nav-item")
    );
    if (navButtons.length < 5) return;

    const navContainer = navButtons[0].parentElement;
    if (!navContainer || navContainer.dataset.customLayout === "1") return;
    navContainer.dataset.customLayout = "1";

    // Har bir tugmani aniqlash
    const findBtn = (regex) =>
      navButtons.find((b) =>
        regex.test(((b.textContent || "") + " " + (b.getAttribute("onclick") || "") + " " + (b.id || "")).toLowerCase())
      );

    const btnHome = findBtn(/asosiy|home|главная/);
    const btnTests = findBtn(/test|тест/);
    const btnAi = findBtn(/ai|ии/);
    const btnRating = findBtn(/reyting|rating|рейтинг|leader/);
    const btnProfile = findBtn(/profil|profile|профиль/);

    if (!btnHome || !btnTests || !btnAi || !btnRating || !btnProfile) return;

    // 2. Testlar tugmasini pastki menyudan yashirish (lekin bosish funksiyasini saqlab qolish)
    btnTests.style.display = "none";

    // 3. AI tugmasi matnini "AI yordamchi" qilish
    const aiLabel = btnAi.querySelector("span:last-child, div:last-child");
    if (aiLabel && /ai/i.test(aiLabel.textContent)) {
      aiLabel.textContent = "AI yordamchi";
    }

    // 4. Markaziy kattaroq Ovozli chat tugmasini yaratish
    const btnVoice = document.createElement("button");
    btnVoice.type = "button";
    btnVoice.id = "nav-voice-btn";
    btnVoice.className = "nav-voice-center";
    btnVoice.innerHTML = `
      <div class="nav-voice-circle">🎙️</div>
      <span class="nav-voice-label">Ovozli chat</span>
    `;

    btnVoice.addEventListener("click", () => {
      const fab = document.getElementById("vc-fab");
      if (fab) {
        fab.click();
      } else {
        const modal = document.getElementById("vc-modal-bg");
        if (modal) modal.classList.add("open");
      }
    });

    // Ovozli chat ulanganini (yashil rang) kuzatib borish
    setInterval(() => {
      const fab = document.getElementById("vc-fab");
      if (fab) {
        btnVoice.classList.toggle("vc-live", fab.classList.contains("vc-live"));
      }
    }, 500);

    // 5. Tugmalarni yangi tartibda joylashtirish:
    // Asosiy -> AI yordamchi -> Ovozli chat (kattaroq) -> Reyting -> Profil
    navContainer.appendChild(btnHome);
    navContainer.appendChild(btnAi);
    navContainer.appendChild(btnVoice);
    navContainer.appendChild(btnRating);
    navContainer.appendChild(btnProfile);
    navContainer.appendChild(btnTests); // yashirin holatda qoladi

    // 6. Asosiy oynaga "Testlar" kartasini joylashtirish
    const homePage =
      document.getElementById("page-home") ||
      document.getElementById("page-asosiy") ||
      document.querySelector('[id*="home"], [id*="asosiy"]');

    if (homePage && !document.getElementById("home-tests-shortcut")) {
      const card = document.createElement("div");
      card.id = "home-tests-shortcut";
      card.className = "home-tests-card";
      card.innerHTML = `
        <div class="home-tests-left">
          <div class="home-tests-icon">📝</div>
          <div>
            <div class="home-tests-title">Testlar bo‘limi</div>
            <div class="home-tests-sub">Fanlar, DTM, Milliy sertifikat va attestatsiya</div>
          </div>
        </div>
        <div class="home-tests-arrow">→</div>
      `;

      card.addEventListener("click", () => {
        if (window.Telegram?.WebApp?.HapticFeedback) {
          window.Telegram.WebApp.HapticFeedback.impactOccurred("light");
        }
        btnTests.click();
      });

      const welcomeCard = homePage.querySelector(".compact-welcome");
      if (welcomeCard && welcomeCard.parentElement) {
        welcomeCard.insertAdjacentElement("afterend", card);
      } else {
        homePage.prepend(card);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(applyNewLayout, 100));
  } else {
    setTimeout(applyNewLayout, 100);
  }
})();
