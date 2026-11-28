(function initOnboardingAndI18n() {
  const LANG_KEY = "app_lang";
  const DONE_KEY = "app_onboarded_v1";

  // 3 ta til uchun to'liq lug'at (Asosiy, Testlar, AI, Reyting, Profil)
  const DICT = {
    ru: {
      // Pastki menyu
      "Asosiy": "Главная",
      "Testlar": "Тесты",
      "AI yordami": "ИИ помощь",
      "Reyting": "Рейтинг",
      "Profil": "Профиль",

      // Asosiy oyna
      "Bugungi kun unumli o‘tsin": "Продуктивного вам дня",
      "Bugungi kun unumli o'tsin": "Продуктивного вам дня",
      "Yangiliklar": "Новости",
      "Yangilash ↻": "Обновить ↻",
      "Ta'limga oid eng so'nggi yangiliklar yuklanmoqda...": "Загрузка последних новостей образования...",
      "Huquqiy savodxonlik": "Правовая грамотность",
      "Qonun, qaror yoki kalit so‘z...": "Закон, постановление или ключевое слово...",
      "Izlash": "Поиск",
      "Barchasi": "Все",
      "O‘quvchi": "Ученик",
      "O'quvchi": "Ученик",
      "Abituriyent": "Абитуриент",
      "Talaba": "Студент",
      "O‘qituvchi": "Учитель",
      "O'qituvchi": "Учитель",
      "Ball": "Баллы",
      "Test": "Тесты",

      // AI yordami oynasi
      "Onlayn yordamchi": "Онлайн помощник",
      "🗑️ Yangi suhbat": "🗑️ Новый чат",
      "Istalgan savolingizni yozing...": "Напишите любой ваш вопрос...",
      "Yuborish": "Отправить",
      "📋 Nusxalash": "📋 Копировать",
      "✓ Nusxalandi": "✓ Скопировано",
      "📖 Ona tili": "📖 Родной язык",
      "📐 Matematika": "📐 Математика",
      "🇬🇧 Ingliz tili": "🇬🇧 Английский",
      "⚖️ Huquqiy savol": "⚖️ Правовой вопрос",
      "Assalomu alaykum! Men Gemini AI yordamchingizman. Fan, imtihon, dasturlash, tarjima yoki istalgan mavzuda savol bering — batafsil javob beraman.":
        "Здравствуйте! Я ваш помощник Gemini AI. Задавайте вопросы по учебе, экзаменам, программированию, переводам или на любую другую тему — отвечу подробно.",

      // Reyting oynasi
      "🏆 Jonli reyting": "🏆 Живой рейтинг",
      "🔄 Yangilash": "🔄 Обновить",
      "Yuklanmoqda...": "Загрузка...",
      "Reyting yuklanmoqda...": "Загрузка рейтинга...",
      "Sizning natijangiz": "Ваш результат",
      "O‘rin": "Место",
      "ball": "баллов",
      "Siz": "Вы",
      "nafar ishtirokchi": "участников",
      "ta test": "тестов",

      // Testlar va Profil
      "Testlar menyusi": "Меню тестов",
      "Qayta topshirish": "Пройти заново",
      "Boshqa test tanlash": "Выбрать другой тест",
      "To'g'ri": "Верно",
      "Noto'g'ri": "Неверно",
      "Tashlab ketildi": "Пропущено",
      "Barcha savollar va to'g'ri javoblar tahlili": "Разбор всех вопросов и правильных ответов",
      "Ilova tili": "Язык приложения"
    },

    en: {
      // Bottom nav
      "Asosiy": "Home",
      "Testlar": "Tests",
      "AI yordami": "AI Help",
      "Reyting": "Rating",
      "Profil": "Profile",

      // Home page
      "Bugungi kun unumli o‘tsin": "Have a productive day",
      "Bugungi kun unumli o'tsin": "Have a productive day",
      "Yangiliklar": "News",
      "Yangilash ↻": "Refresh ↻",
      "Ta'limga oid eng so'nggi yangiliklar yuklanmoqda...": "Loading latest education news...",
      "Huquqiy savodxonlik": "Legal Literacy",
      "Qonun, qaror yoki kalit so‘z...": "Law, decree, or keyword...",
      "Izlash": "Search",
      "Barchasi": "All",
      "O‘quvchi": "Pupil",
      "O'quvchi": "Pupil",
      "Abituriyent": "Applicant",
      "Talaba": "Student",
      "O‘qituvchi": "Teacher",
      "O'qituvchi": "Teacher",
      "Ball": "Points",
      "Test": "Tests",

      // AI Chat
      "Onlayn yordamchi": "Online assistant",
      "🗑️ Yangi suhbat": "🗑️ New chat",
      "Istalgan savolingizni yozing...": "Type any question...",
      "Yuborish": "Send",
      "📋 Nusxalash": "📋 Copy",
      "✓ Nusxalandi": "✓ Copied",
      "📖 Ona tili": "📖 Native Lang",
      "📐 Matematika": "📐 Math",
      "🇬🇧 Ingliz tili": "🇬🇧 English",
      "⚖️ Huquqiy savol": "⚖️ Legal Question",
      "Assalomu alaykum! Men Gemini AI yordamchingizman. Fan, imtihon, dasturlash, tarjima yoki istalgan mavzuda savol bering — batafsil javob beraman.":
        "Hello! I am your Gemini AI assistant. Ask me anything about subjects, exams, coding, translation, or any topic — I will give you a detailed answer.",

      // Rating
      "🏆 Jonli reyting": "🏆 Live Leaderboard",
      "🔄 Yangilash": "🔄 Refresh",
      "Yuklanmoqda...": "Loading...",
      "Reyting yuklanmoqda...": "Loading leaderboard...",
      "Sizning natijangiz": "Your result",
      "O‘rin": "Rank",
      "ball": "pts",
      "Siz": "You",
      "nafar ishtirokchi": "participants",
      "ta test": "tests",

      // Tests & Profile
      "Testlar menyusi": "Tests Menu",
      "Qayta topshirish": "Retake Test",
      "Boshqa test tanlash": "Choose another test",
      "To'g'ri": "Correct",
      "Noto'g'ri": "Wrong",
      "Tashlab ketildi": "Skipped",
      "Barcha savollar va to'g'ri javoblar tahlili": "Review of all questions and answers",
      "Ilova tili": "App Language"
    }
  };

  // Dizayn (CSS)
  const style = document.createElement("style");
  style.textContent = `
    #ob-overlay {
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 28px 20px 24px;
      box-sizing: border-box;
      overflow-y: auto;
      animation: obFadeIn 0.25s ease;
    }
    @keyframes obFadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .ob-dots {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-bottom: 16px;
    }
    .ob-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--border-color, #d1d5db);
      transition: all 0.25s ease;
    }
    .ob-dot.active {
      width: 24px;
      border-radius: 10px;
      background: var(--accent-color, #2481cc);
    }
    .ob-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      max-width: 420px;
      width: 100%;
      margin: 0 auto;
    }
    .ob-emoji {
      font-size: 56px;
      margin-bottom: 16px;
    }
    .ob-title {
      font-size: 24px;
      font-weight: 800;
      margin: 0 0 12px;
      line-height: 1.25;
    }
    .ob-text {
      font-size: 16px;
      line-height: 1.55;
      margin: 0 0 12px;
      opacity: 0.92;
    }
    .ob-list {
      text-align: left;
      width: 100%;
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 16px;
      padding: 14px 16px;
      margin: 10px 0 14px;
      list-style: none;
    }
    .ob-list li {
      font-size: 15px;
      padding: 6px 0;
      border-bottom: 1px solid var(--border-color, rgba(0,0,0,0.06));
    }
    .ob-list li:last-child { border-bottom: none; }
    .ob-btn {
      width: 100%;
      max-width: 420px;
      margin: 16px auto 0;
      padding: 15px;
      border: none;
      border-radius: 14px;
      background: var(--accent-color, #2481cc);
      color: var(--accent-text, #ffffff);
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
    }
    .ob-lang-grid {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;
      margin-top: 16px;
    }
    .ob-lang-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 18px;
      border-radius: 16px;
      border: 1.5px solid var(--border-color, #d1d5db);
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
    }
    .ob-lang-btn:active {
      transform: scale(0.98);
      border-color: var(--accent-color, #2481cc);
    }
    .lang-switch-card {
      background: var(--secondary-bg);
      border: 1px solid var(--border-color);
      border-radius: var(--radius, 14px);
      padding: 14px;
      margin-top: 12px;
    }
    .lang-switch-row {
      display: flex;
      gap: 8px;
      margin-top: 10px;
    }
    .lang-pill {
      flex: 1;
      padding: 9px 6px;
      border-radius: 10px;
      border: 1px solid var(--border-color);
      background: var(--bg-color);
      color: var(--text-color);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .lang-pill.active {
      background: var(--accent-color);
      color: var(--accent-text, #fff);
      border-color: var(--accent-color);
    }
  `;
  document.head.appendChild(style);

  // Tarjima funksiyasi
  function translateText(str, lang) {
    if (!lang || lang === "uz" || !DICT[lang]) return str;
    const map = DICT[lang];
    const trimmed = str.trim();
    if (map[trimmed]) {
      return str.replace(trimmed, map[trimmed]);
    }
    let out = str;
    // Qisman mos keladigan dinamik matnlar (masalan: "5 nafar ishtirokchi", "3 ta test", "Salom, ...")
    if (lang === "ru") {
      out = out.replace(/nafar ishtirokchi/g, "участников")
               .replace(/ta test/g, "тестов")
               .replace(/^Salom,/g, "Привет,");
    } else if (lang === "en") {
      out = out.replace(/nafar ishtirokchi/g, "participants")
               .replace(/ta test/g, "tests")
               .replace(/^Salom,/g, "Hello,");
    }
    return out;
  }

  function applyLanguage(lang) {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;

    if (lang === "uz") return;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement) continue;
      const tag = node.parentElement.tagName;
      if (tag === "SCRIPT" || tag === "STYLE") continue;
      if (node.parentElement.closest("#ob-overlay")) continue;

      const orig = node.nodeValue;
      if (orig && orig.trim()) {
        const translated = translateText(orig, lang);
        if (translated !== orig) {
          node.nodeValue = translated;
        }
      }
    }

    // Input placeholderlarni tarjima qilish
    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
      const ph = el.getAttribute("placeholder");
      const tr = translateText(ph, lang);
      if (tr !== ph) el.setAttribute("placeholder", tr);
    });
  }

  // Dinamik yuklanadigan bo'limlar (AI, Reyting, Testlar) uchun kuzatuvchi
  function startTranslatorObserver() {
    let timer = null;
    const obs = new MutationObserver(() => {
      const lang = localStorage.getItem(LANG_KEY) || "uz";
      if (lang === "uz") return;
      clearTimeout(timer);
      timer = setTimeout(() => applyLanguage(lang), 80);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  // Profil sahifasiga til almashtirish blokini qo'shish
  function injectProfileLanguageSwitcher() {
    const profilePage = document.getElementById("page-profile") || document.querySelector('[id*="profile"], [id*="profil"]');
    if (!profilePage || document.getElementById("app-lang-switcher")) return;

    const current = localStorage.getItem(LANG_KEY) || "uz";
    const card = document.createElement("div");
    card.id = "app-lang-switcher";
    card.className = "lang-switch-card";
    card.innerHTML = `
      <div style="font-size:14px; font-weight:700;">🌐 Ilova tili</div>
      <div class="lang-switch-row">
        <button class="lang-pill ${current === "uz" ? "active" : ""}" data-set-lang="uz">🇺🇿 O‘zbek</button>
        <button class="lang-pill ${current === "ru" ? "active" : ""}" data-set-lang="ru">🇷🇺 Русский</button>
        <button class="lang-pill ${current === "en" ? "active" : ""}" data-set-lang="en">🇬🇧 English</button>
      </div>
    `;
    profilePage.appendChild(card);

    card.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-set-lang");
        localStorage.setItem(LANG_KEY, chosen);
        location.reload();
      });
    });
  }

  // 4 bosqichli tanishuv va til tanlash oynasi
  function showOnboarding() {
    let step = 1;
    const overlay = document.createElement("div");
    overlay.id = "ob-overlay";
    document.body.appendChild(overlay);

    function renderStep() {
      const dots = [1, 2, 3, 4]
        .map((n) => `<span class="ob-dot ${n === step ? "active" : ""}"></span>`)
        .join("");

      if (step === 1) {
        overlay.innerHTML = `
          <div class="ob-dots">${dots}</div>
          <div class="ob-body">
            <div class="ob-emoji">👋</div>
            <h1 class="ob-title">Safimizga xush kelibsiz!</h1>
            <p class="ob-text">Aynan siz bizga kerakli insonsiz!</p>
            <p class="ob-text" style="font-weight:700;">Nima uchun biz?</p>
            <p class="ob-text"><strong>"Keyingi"</strong> tugmasini bosish orqali o‘zingiz bilib oling!</p>
          </div>
          <button class="ob-btn" id="ob-next-btn">Keyingisi</button>
        `;
      } else if (step === 2) {
        overlay.innerHTML = `
          <div class="ob-dots">${dots}</div>
          <div class="ob-body">
            <div class="ob-emoji">🚀</div>
            <h1 class="ob-title">Bot orqali siz:</h1>
            <ul class="ob-list">
              <li>1. 📰 Ta’limga oid yangiliklar</li>
              <li>2. ⚖️ Huquqiy savodxonlik</li>
              <li>3. 📝 Aynan sizga kerakli testlar</li>
              <li>4. ✨ AI yordami</li>
              <li>5. 🏆 Darajangizni aniqlashingiz uchun reyting</li>
              <li>6. 📱 Qulay interfeys</li>
            </ul>
            <p class="ob-text">Va boshqa ko‘plab imkoniyatlardan foydalanishingiz mumkin!</p>
          </div>
          <button class="ob-btn" id="ob-next-btn">Keyingisi</button>
        `;
      } else if (step === 3) {
        overlay.innerHTML = `
          <div class="ob-dots">${dots}</div>
          <div class="ob-body">
            <div class="ob-emoji">🎯</div>
            <h1 class="ob-title">Tayyormisiz?</h1>
            <p class="ob-text" style="font-size:19px; font-weight:700;">Qani unda ketdik!!!</p>
          </div>
          <button class="ob-btn" id="ob-next-btn">Boshlash</button>
        `;
      } else if (step === 4) {
        overlay.innerHTML = `
          <div class="ob-dots">${dots}</div>
          <div class="ob-body">
            <div class="ob-emoji">🌐</div>
            <h1 class="ob-title">Tilni tanlang</h1>
            <p class="ob-text">Выберите язык / Choose your language</p>
            <div class="ob-lang-grid">
              <button class="ob-lang-btn" data-lang="uz"><span>🇺🇿 O‘zbek tili</span><span>→</span></button>
              <button class="ob-lang-btn" data-lang="ru"><span>🇷🇺 Русский язык</span><span>→</span></button>
              <button class="ob-lang-btn" data-lang="en"><span>🇬🇧 English</span><span>→</span></button>
            </div>
          </div>
          <div style="height:10px;"></div>
        `;
      }

      const nextBtn = document.getElementById("ob-next-btn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (window.Telegram?.WebApp?.HapticFeedback) {
            window.Telegram.WebApp.HapticFeedback.impactOccurred("light");
          }
          step++;
          renderStep();
        });
      }

      overlay.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosenLang = btn.getAttribute("data-lang");
          localStorage.setItem(LANG_KEY, chosenLang);
          localStorage.setItem(DONE_KEY, "1");
          overlay.remove();
          applyLanguage(chosenLang);
          injectProfileLanguageSwitcher();
        });
      });
    }

    renderStep();
  }

  function start() {
    const savedLang = localStorage.getItem(LANG_KEY);
    const done = localStorage.getItem(DONE_KEY);

    if (!done || !savedLang) {
      showOnboarding();
    } else {
      applyLanguage(savedLang);
    }

    injectProfileLanguageSwitcher();
    startTranslatorObserver();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
