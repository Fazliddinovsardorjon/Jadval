// === SHU YERGA O'ZINGIZNING KARTA RAQAMINGIZNI YOZING ===
const AUTHOR_CARD_NUMBER = "8600 0000 0000 0000";
const AUTHOR_FULL_NAME = "Fazliddinov Sardorjon";
const AUTHOR_USERNAME = "Sardorjon_Fazliddinov";
const BOT_USERNAME = "Testlaruchunbotlar";
const REFERRAL_BONUS = 2000;

(function initProfilePage() {
  const THEME_KEY = "app_theme";
  const LANG_KEY = "app_lang";
  const BALANCE_KEY = "app_balance";
  const REF_COUNT_KEY = "app_ref_count";
  const NOTIF_KEY = "app_notifications_v1";

  let mediaRecorder = null;
  let audioChunks = [];
  let recordedAudioUrl = null;
  let isRecording = false;

  const style = document.createElement("style");
  style.textContent = `
    html[data-theme="light"] {
      --bg-color: #ffffff !important;
      --secondary-bg: #f4f5f7 !important;
      --text-color: #1c1c1e !important;
      --hint-color: #6b7280 !important;
      --border-color: #e5e7eb !important;
      --accent-color: #2481cc !important;
      --accent-text: #ffffff !important;
    }
    html[data-theme="dark"] {
      --bg-color: #121214 !important;
      --secondary-bg: #1e1e22 !important;
      --text-color: #f4f4f6 !important;
      --hint-color: #9ca3af !important;
      --border-color: #2e2e36 !important;
      --accent-color: #3390ec !important;
      --accent-text: #ffffff !important;
    }
    html[data-theme="dark"] body {
      background-color: #121214 !important;
      color: #f4f4f6 !important;
    }
    html[data-theme="light"] body {
      background-color: #ffffff !important;
      color: #1c1c1e !important;
    }

    .pr-user-banner {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border-radius: 16px;
      background: linear-gradient(135deg, var(--accent-color, #2481cc), #1a73e8);
      color: #fff;
      margin-bottom: 14px;
    }
    .pr-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: rgba(255,255,255,0.22);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: 800;
      flex-shrink: 0;
    }
    .pr-user-name { font-size: 16px; font-weight: 800; }
    .pr-user-id { font-size: 12px; opacity: 0.9; margin-top: 2px; }

    .pr-menu {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding-bottom: 24px;
    }
    .pr-item {
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 14px;
      overflow: hidden;
    }
    .pr-head {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 13px 14px;
      background: none;
      border: none;
      color: var(--text-color, #1c1c1e);
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      text-align: left;
    }
    .pr-head-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .pr-head-right {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: var(--hint-color, #6b7280);
      font-weight: 600;
    }
    .pr-badge {
      background: #e74c3c;
      color: #fff;
      font-size: 11px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 20px;
    }
    .pr-body {
      display: none;
      padding: 0 14px 14px;
      border-top: 1px solid var(--border-color, #e5e7eb);
      padding-top: 12px;
    }
    .pr-item.open .pr-body { display: block; }

    .pr-balance-num {
      font-size: 24px;
      font-weight: 800;
      color: var(--accent-color, #2481cc);
      margin-bottom: 10px;
    }
    .pr-btn-row {
      display: flex;
      gap: 8px;
      margin-bottom: 10px;
    }
    .pr-btn {
      flex: 1;
      padding: 11px 12px;
      border: none;
      border-radius: 12px;
      background: var(--accent-color, #2481cc);
      color: #fff;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
    }
    .pr-btn-outline {
      background: var(--bg-color, #fff);
      color: var(--text-color, #1c1c1e);
      border: 1px solid var(--border-color, #d1d5db);
    }
    .pr-btn-green { background: #2ecc71; color: #fff; }
    .pr-btn-red { background: #e74c3c; color: #fff; }

    .pr-subbox {
      background: var(--bg-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 12px;
      padding: 12px;
      margin-top: 8px;
    }
    .pr-card-display {
      background: linear-gradient(135deg, #1e293b, #334155);
      color: #fff;
      padding: 14px;
      border-radius: 12px;
      margin-bottom: 10px;
    }
    .pr-card-num {
      font-size: 17px;
      font-weight: 800;
      letter-spacing: 1px;
      margin-bottom: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .pr-copy-mini {
      background: rgba(255,255,255,0.2);
      border: none;
      color: #fff;
      padding: 4px 8px;
      border-radius: 8px;
      font-size: 11px;
      cursor: pointer;
    }
    .pr-card-owner { font-size: 13px; opacity: 0.9; }

    .pr-input, .pr-textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--border-color, #d1d5db);
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      font-size: 14px;
      margin-bottom: 8px;
      font-family: inherit;
      outline: none;
    }
    .pr-notif-item {
      padding: 10px;
      border-radius: 10px;
      background: var(--bg-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      margin-bottom: 8px;
    }
    .pr-notif-title { font-size: 13px; font-weight: 700; margin-bottom: 3px; }
    .pr-notif-text { font-size: 12px; color: var(--hint-color, #6b7280); line-height: 1.4; }
    .pr-notif-time { font-size: 10px; color: var(--hint-color, #9ca3af); margin-top: 4px; }

    .pr-ref-box {
      padding: 10px;
      border-radius: 10px;
      background: var(--bg-color, #fff);
      border: 1px dashed var(--accent-color, #2481cc);
      font-size: 12px;
      word-break: break-all;
      margin: 8px 0;
    }
    .pr-mic-btn {
      width: 100%;
      padding: 11px;
      border-radius: 12px;
      border: 1.5px solid var(--accent-color, #2481cc);
      background: transparent;
      color: var(--accent-color, #2481cc);
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      margin-top: 6px;
    }
    .pr-mic-btn.recording {
      background: #e74c3c;
      border-color: #e74c3c;
      color: #fff;
    }
    .pr-note {
      font-size: 12px;
      color: var(--hint-color, #6b7280);
      line-height: 1.45;
      margin-bottom: 8px;
    }
    .pr-author-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px;
      border-radius: 12px;
      background: var(--bg-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      color: var(--accent-color, #2481cc);
      text-decoration: none;
      font-weight: 700;
      font-size: 15px;
    }
  `;
  document.head.appendChild(style);

  function applyTheme(mode) {
    localStorage.setItem(THEME_KEY, mode);
    document.documentElement.setAttribute("data-theme", mode);
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  }

  function getTgUser() {
    const u = window.Telegram?.WebApp?.initDataUnsafe?.user;
    if (u && u.id) {
      return {
        id: String(u.id),
        name: [u.first_name, u.last_name].filter(Boolean).join(" ").trim() || u.username || "Foydalanuvchi",
        username: u.username ? "@" + u.username : ""
      };
    }
    return { id: "guest", name: "Foydalanuvchi", username: "" };
  }

  function getBalance() {
    return Math.max(0, parseInt(localStorage.getItem(BALANCE_KEY) || "0", 10) || 0);
  }

  function getRefCount() {
    return Math.max(0, parseInt(localStorage.getItem(REF_COUNT_KEY) || "0", 10) || 0);
  }

  function getNotifications() {
    try {
      const saved = JSON.parse(localStorage.getItem(NOTIF_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch {}
    const defaults = [
      {
        type: "Ilova yangiligi",
        title: "🎉 Xush kelibsiz!",
        text: "Ilovaga AI yordami, jonli reyting va ovozli chat bo‘limlari qo‘shildi.",
        time: "Bugun",
        unread: true
      },
      {
        type: "Muallifdan xabar",
        title: "👋 Muallifdan salom",
        text: "Taklif va mulohazalaringizni 'Izoh qoldirish' bo‘limi orqali yuboring — albatta javob beramiz!",
        time: "Bugun",
        unread: true
      }
    ];
    localStorage.setItem(NOTIF_KEY, JSON.stringify(defaults));
    return defaults;
  }

  function addNotification(type, title, text) {
    const list = getNotifications();
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    list.unshift({ type, title, text, time: "Bugun, " + timeStr, unread: true });
    localStorage.setItem(NOTIF_KEY, JSON.stringify(list.slice(0, 20)));
    renderNotifications();
  }

  function renderNotifications() {
    const box = document.getElementById("pr-notif-list");
    const badge = document.getElementById("pr-notif-badge");
    const list = getNotifications();
    const unreadCount = list.filter((n) => n.unread !== false).length;

    if (badge) {
      if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.style.display = "inline-block";
      } else {
        badge.style.display = "none";
      }
    }
    if (!box) return;
    box.innerHTML = list.map((n) => `
      <div class="pr-notif-item">
        <div class="pr-notif-title">${n.title}</div>
        <div class="pr-notif-text">${n.text}</div>
        <div class="pr-notif-time">${n.type} • ${n.time}</div>
      </div>
    `).join("");
  }

  function copyText(text, btnEl) {
    navigator.clipboard.writeText(text).then(() => {
      if (!btnEl) return;
      const old = btnEl.textContent;
      btnEl.textContent = "✓ Nusxalandi";
      setTimeout(() => (btnEl.textContent = old), 1500);
    });
  }

  function formatSum(n) {
    return Number(n || 0).toLocaleString("ru-RU") + " so‘m";
  }

  function findProfilePage() {
    return (
      document.getElementById("page-profile") ||
      document.getElementById("page-profil") ||
      document.querySelector('[id*="profile"], [id*="profil"]')
    );
  }

  function buildProfile() {
    const page = findProfilePage();
    if (!page) return;

    const user = getTgUser();
    const balance = getBalance();
    const refCount = getRefCount();
    const currentTheme = localStorage.getItem(THEME_KEY) || "light";
    const currentLang = localStorage.getItem(LANG_KEY) || "uz";
    const refLink = `https://t.me/${BOT_USERNAME}?start=ref_${user.id}`;

    page.innerHTML = `
      <div class="pr-user-banner">
        <div class="pr-avatar">${(user.name[0] || "F").toUpperCase()}</div>
        <div>
          <div class="pr-user-name">${user.name}</div>
          <div class="pr-user-id">${user.username ? user.username + " • " : ""}ID: ${user.id}</div>
        </div>
      </div>

      <div class="pr-menu">

        <!-- 1. BALANS -->
        <div class="pr-item open" data-acc="balance">
          <button class="pr-head">
            <span class="pr-head-left">💳 Balans</span>
            <span class="pr-head-right"><span id="pr-bal-head">${formatSum(balance)}</span> ▾</span>
          </button>
          <div class="pr-body">
            <div class="pr-note">Joriy holati:</div>
            <div class="pr-balance-num" id="pr-bal-main">${formatSum(balance)}</div>
            <div class="pr-btn-row">
              <button class="pr-btn pr-btn-green" id="pr-open-topup">➕ To‘ldirish</button>
              <button class="pr-btn pr-btn-outline" id="pr-open-withdraw">➖ Chiqarish</button>
            </div>

            <div id="pr-topup-box" class="pr-subbox" style="display:none;">
              <div class="pr-card-display">
                <div class="pr-card-num">
                  <span>${AUTHOR_CARD_NUMBER}</span>
                  <button class="pr-copy-mini" id="pr-copy-topup-card">Nusxalash</button>
                </div>
                <div class="pr-card-owner">${AUTHOR_FULL_NAME}</div>
              </div>
              <input type="number" id="pr-topup-amount" class="pr-input" placeholder="To‘ldirish summasi (so‘m)">
              <button class="pr-btn pr-btn-green" id="pr-topup-submit" style="width:100%;">To‘lash</button>
            </div>

            <div id="pr-withdraw-box" class="pr-subbox" style="display:none;">
              <div class="pr-note">Pul chiqarish uchun o‘zingizning karta raqamingiz va yechiladigan summani kiriting:</div>
              <input type="text" id="pr-withdraw-card" class="pr-input" placeholder="Karta raqamingiz (8600 / 9860 ...)">
              <input type="number" id="pr-withdraw-amount" class="pr-input" placeholder="Yechiladigan summa (so‘m)">
              <button class="pr-btn" id="pr-withdraw-submit" style="width:100%;">Yechish</button>
            </div>
          </div>
        </div>

        <!-- 2. BILDIRISHNOMALAR -->
        <div class="pr-item" data-acc="notif">
          <button class="pr-head">
            <span class="pr-head-left">🔔 Bildirishnomalar</span>
            <span class="pr-head-right"><span class="pr-badge" id="pr-notif-badge" style="display:none;">0</span> ▾</span>
          </button>
          <div class="pr-body">
            <div id="pr-notif-list"></div>
          </div>
        </div>

        <!-- 3. MAVZU (KUN / TUN) -->
        <div class="pr-item" data-acc="theme">
          <button class="pr-head">
            <span class="pr-head-left">🎨 Mavzu</span>
            <span class="pr-head-right">${currentTheme === "dark" ? "🌙 Tun" : "☀️ Kun"} ▾</span>
          </button>
          <div class="pr-body">
            <div class="pr-btn-row" style="margin-bottom:0;">
              <button class="pr-btn ${currentTheme === "light" ? "" : "pr-btn-outline"}" id="pr-theme-light">☀️ Kun</button>
              <button class="pr-btn ${currentTheme === "dark" ? "" : "pr-btn-outline"}" id="pr-theme-dark">🌙 Tun</button>
            </div>
          </div>
        </div>

        <!-- 4. TIL -->
        <div class="pr-item" data-acc="lang">
          <button class="pr-head">
            <span class="pr-head-left">🌐 Til</span>
            <span class="pr-head-right">${currentLang === "ru" ? "Русский" : currentLang === "en" ? "English" : "O‘zbek"} ▾</span>
          </button>
          <div class="pr-body">
            <div class="pr-btn-row" style="margin-bottom:0;">
              <button class="pr-btn ${currentLang === "uz" ? "" : "pr-btn-outline"}" data-pr-lang="uz">🇺🇿 O‘zbek</button>
              <button class="pr-btn ${currentLang === "ru" ? "" : "pr-btn-outline"}" data-pr-lang="ru">🇷🇺 Русский</button>
              <button class="pr-btn ${currentLang === "en" ? "" : "pr-btn-outline"}" data-pr-lang="en">🇬🇧 English</button>
            </div>
          </div>
        </div>

        <!-- 5. DO'STLARNI TAKLIF QILISH -->
        <div class="pr-item" data-acc="ref">
          <button class="pr-head">
            <span class="pr-head-left">👥 Do‘stlarni taklif qilish</span>
            <span class="pr-head-right">${refCount} ta ▾</span>
          </button>
          <div class="pr-body">
            <div class="pr-note">
              Taklif qilgan do‘stlaringiz soni: <strong>${refCount} nafar</strong><br>
              Har bir taklif qilingan do‘st uchun: <strong>${formatSum(REFERRAL_BONUS)}</strong>!
            </div>
            <button class="pr-btn" id="pr-show-ref-btn" style="width:100%;">🔗 Do‘stlarni taklif qilish</button>
            <div id="pr-ref-area" style="display:none;">
              <div class="pr-ref-box" id="pr-ref-link">${refLink}</div>
              <button class="pr-btn pr-btn-green" id="pr-copy-ref-btn" style="width:100%;">📋 Havolani nusxalash</button>
            </div>
          </div>
        </div>

        <!-- 6. IZOH QOLDIRISH -->
        <div class="pr-item" data-acc="feedback">
          <button class="pr-head">
            <span class="pr-head-left">💬 Izoh qoldirish</span>
            <span class="pr-head-right">▾</span>
          </button>
          <div class="pr-body">
            <div class="pr-note">
              Ilova haqida talab va takliflaringiz bo‘lsa shu yerga yozing! Biz o‘rganib chiqib sizga natijasini ma’lum qilamiz!
            </div>
            <textarea id="pr-fb-text" class="pr-textarea" rows="3" placeholder="Talab va taklifingizni yozing..."></textarea>
            <button class="pr-btn" id="pr-fb-send" style="width:100%;">📩 Izoh yuborish</button>

            <button class="pr-mic-btn" id="pr-fb-mic">🎙️ Ovozli xabar orqali izoh qoldirish</button>
            <div id="pr-fb-audio-box" style="display:none; margin-top:8px;">
              <audio id="pr-fb-audio-player" controls style="width:100%; margin-bottom:6px;"></audio>
              <button class="pr-btn pr-btn-green" id="pr-fb-voice-send" style="width:100%;">📤 Ovozli izohni yuborish</button>
            </div>
          </div>
        </div>

        <!-- 7. MUALLIFGA MUROJAAT -->
        <div class="pr-item" data-acc="author">
          <button class="pr-head">
            <span class="pr-head-left">👨‍💻 Muallifga murojaat</span>
            <span class="pr-head-right">▾</span>
          </button>
          <div class="pr-body">
            <div class="pr-note">Loyiha muallifi:</div>
            <a class="pr-author-link" href="https://t.me/${AUTHOR_USERNAME}" target="_blank" id="pr-author-a">
              <span>@${AUTHOR_USERNAME}</span>
              <span>Yozish →</span>
            </a>
          </div>
        </div>

        <!-- 8. LOYIHANI QO'LLAB-QUVVATLASH -->
        <div class="pr-item" data-acc="support">
          <button class="pr-head">
            <span class="pr-head-left">❤️ Loyihani qo‘llab-quvvatlash</span>
            <span class="pr-head-right">▾</span>
          </button>
          <div class="pr-body">
            <div class="pr-card-display">
              <div class="pr-card-num">
                <span>${AUTHOR_CARD_NUMBER}</span>
                <button class="pr-copy-mini" id="pr-copy-sup-card">Nusxalash</button>
              </div>
              <div class="pr-card-owner">${AUTHOR_FULL_NAME}</div>
            </div>
            <input type="number" id="pr-sup-amount" class="pr-input" placeholder="Qo‘llab-quvvatlash summasi (so‘m)">
            <button class="pr-btn pr-btn-green" id="pr-sup-submit" style="width:100%;">To‘lash</button>
          </div>
        </div>

      </div>
    `;

    // Akkordeon ochish/yopish + Bildirishnomalarni o'qildi deb belgilash
    page.querySelectorAll(".pr-head").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".pr-item");
        item.classList.toggle("open");

        if (item.getAttribute("data-acc") === "notif" && item.classList.contains("open")) {
          const list = getNotifications().map((n) => ({ ...n, unread: false }));
          localStorage.setItem(NOTIF_KEY, JSON.stringify(list));
          const badge = document.getElementById("pr-notif-badge");
          if (badge) badge.style.display = "none";
        }
      });
    });

    // 1. Balans tugmalari
    const topupBox = document.getElementById("pr-topup-box");
    const withdrawBox = document.getElementById("pr-withdraw-box");

    document.getElementById("pr-open-topup").onclick = () => {
      withdrawBox.style.display = "none";
      topupBox.style.display = topupBox.style.display === "none" ? "block" : "none";
    };
    document.getElementById("pr-open-withdraw").onclick = () => {
      topupBox.style.display = "none";
      withdrawBox.style.display = withdrawBox.style.display === "none" ? "block" : "none";
    };

    document.getElementById("pr-copy-topup-card").onclick = (e) => copyText(AUTHOR_CARD_NUMBER, e.target);
    document.getElementById("pr-copy-sup-card").onclick = (e) => copyText(AUTHOR_CARD_NUMBER, e.target);

    document.getElementById("pr-topup-submit").onclick = () => {
      const amount = parseInt(document.getElementById("pr-topup-amount").value, 10);
      if (!amount || amount < 1000) {
        alert("Iltimos, kamida 1 000 so‘m kiriting.");
        return;
      }
      addNotification(
        "Balans",
        "💳 To‘ldirish so‘rovi yuborildi",
        `${formatSum(amount)} to‘ldirish so‘rovingiz qabul qilindi. To‘lov tasdiqlangach balansingizga tushadi.`
      );
      document.getElementById("pr-topup-amount").value = "";
      alert("So‘rov qabul qilindi! Karta raqamiga o‘tkazma qilganingizdan so‘ng muallif (@" + AUTHOR_USERNAME + ") tasdiqlaydi.");
    };

    document.getElementById("pr-withdraw-submit").onclick = () => {
      const card = document.getElementById("pr-withdraw-card").value.trim();
      const amount = parseInt(document.getElementById("pr-withdraw-amount").value, 10);
      if (card.replace(/\s+/g, "").length < 16) {
        alert("Iltimos, 16 xonali karta raqamingizni to‘g‘ri kiriting.");
        return;
      }
      if (!amount || amount < 1000) {
        alert("Iltimos, yechiladigan summani kiriting.");
        return;
      }
      if (amount > getBalance()) {
        alert("Balansingizda yetarli mablag‘ mavjud emas.");
        return;
      }
      addNotification(
        "Balans",
        "➖ Pul chiqarish so‘rovi",
        `${card} kartasiga ${formatSum(amount)} chiqarish so‘rovi yuborildi.`
      );
      document.getElementById("pr-withdraw-amount").value = "";
      alert("Chiqarish so‘rovi qabul qilindi! Tez orada ko‘rib chiqiladi.");
    };

    // 2. Bildirishnomalar
    renderNotifications();

    // 3. Mavzu (Kun / Tun)
    document.getElementById("pr-theme-light").onclick = () => {
      applyTheme("light");
      buildProfile();
    };
    document.getElementById("pr-theme-dark").onclick = () => {
      applyTheme("dark");
      buildProfile();
    };

    // 4. Til
    page.querySelectorAll("[data-pr-lang]").forEach((btn) => {
      btn.onclick = () => {
        const lang = btn.getAttribute("data-pr-lang");
        localStorage.setItem(LANG_KEY, lang);
        location.reload();
      };
    });

    // 5. Do'stlarni taklif qilish
    document.getElementById("pr-show-ref-btn").onclick = () => {
      const area = document.getElementById("pr-ref-area");
      area.style.display = area.style.display === "none" ? "block" : "none";
    };
    document.getElementById("pr-copy-ref-btn").onclick = (e) => copyText(refLink, e.target);

    // 6. Izoh qoldirish (Matn + Ovozli xabar)
    document.getElementById("pr-fb-send").onclick = () => {
      const txtEl = document.getElementById("pr-fb-text");
      const val = txtEl.value.trim();
      if (!val) {
        alert("Iltimos, avval izoh matnini yozing.");
        return;
      }
      addNotification("Muallifga izoh", "✅ Izohingiz qabul qilindi", `Sizning taklifingiz: "${val.slice(0, 80)}". Tez orada javob beramiz!`);
      txtEl.value = "";
      alert("Rahmat! Izohingiz qabul qilindi.");
    };

    const micBtn = document.getElementById("pr-fb-mic");
    const audioBox = document.getElementById("pr-fb-audio-box");
    const audioPlayer = document.getElementById("pr-fb-audio-player");

    micBtn.onclick = async () => {
      if (!isRecording) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          audioChunks = [];
          mediaRecorder = new MediaRecorder(stream);
          mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) audioChunks.push(e.data);
          };
          mediaRecorder.onstop = () => {
            const blob = new Blob(audioChunks, { type: "audio/webm" });
            recordedAudioUrl = URL.createObjectURL(blob);
            audioPlayer.src = recordedAudioUrl;
            audioBox.style.display = "block";
            stream.getTracks().forEach((t) => t.stop());
          };
          mediaRecorder.start();
          isRecording = true;
          micBtn.classList.add("recording");
          micBtn.textContent = "⏹️ Yozishni to‘xtatish...";
        } catch {
          alert("Mikrofonga ruxsat berilmadi. Telegram sozlamalaridan mikrofonga ruxsat bering.");
        }
      } else {
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
          mediaRecorder.stop();
        }
        isRecording = false;
        micBtn.classList.remove("recording");
        micBtn.textContent = "🎙️ Qayta ovozli izoh yozish";
      }
    };

    document.getElementById("pr-fb-voice-send").onclick = () => {
      addNotification("Ovozli izoh", "🎙️ Ovozli izohingiz qabul qilindi", "Ovozli xabaringiz muallifga yetkazildi. O‘rganib chiqib natijasini ma’lum qilamiz!");
      audioBox.style.display = "none";
      alert("Ovozli izohingiz muvaffaqiyatli yuborildi!");
    };

    // 7. Muallifga murojaat
    document.getElementById("pr-author-a").onclick = (e) => {
      if (window.Telegram?.WebApp?.openTelegramLink) {
        e.preventDefault();
        window.Telegram.WebApp.openTelegramLink("https://t.me/" + AUTHOR_USERNAME);
      }
    };

    // 8. Loyihani qo'llab-quvvatlash
    document.getElementById("pr-sup-submit").onclick = () => {
      const amount = parseInt(document.getElementById("pr-sup-amount").value, 10);
      if (!amount || amount < 1000) {
        alert("Iltimos, kamida 1 000 so‘m kiriting.");
        return;
      }
      addNotification("Qo‘llab-quvvatlash", "❤️ Katta rahmat!", `Loyihani ${formatSum(amount)} bilan qo‘llab-quvvatlash istagingiz uchun tashakkur!`);
      document.getElementById("pr-sup-amount").value = "";
      alert("Qo‘llab-quvvatlaganingiz uchun katta rahmat! Karta raqami orqali o‘tkazma qilishingiz mumkin.");
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildProfile);
  } else {
    buildProfile();
  }
})();
