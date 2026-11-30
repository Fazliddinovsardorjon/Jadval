(function initEdvixAIChat() {
  const AI_API_URL = "https://script.google.com/macros/s/AKfycbww4BABHbBY3TNHbZUkqQ3R3kuHzb7-3COBeNoE84kMa2_Peji6mrnfkGih6iPvtxz9yw/exec";
  const HISTORY_KEY = "edvix_ai_chat_history_v2";

  let chatHistory = [];
  try {
    chatHistory = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    if (!Array.isArray(chatHistory)) chatHistory = [];
  } catch (e) { chatHistory = []; }

  function saveHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(chatHistory.slice(-12)));
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
      .replace(/\n/g, "<br>");
  }

  const style = document.createElement("style");
  style.textContent = `
    #edvix-ai-root {
      display: flex; flex-direction: column; height: calc(100vh - 125px);
      max-width: 600px; margin: 0 auto; color: #fff; font-family: inherit;
    }
    .eai-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 6px 4px 12px;
    }
    .eai-brand { display: flex; flex-direction: column; gap: 4px; }
    .eai-title { font-size: 20px; font-weight: 800; display: flex; align-items: center; gap: 6px; }
    .eai-badge {
      display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700;
      color: #4ade80; background: rgba(34,197,94,0.14); border: 1px solid rgba(34,197,94,0.3);
      padding: 3px 10px; border-radius: 999px; width: fit-content;
    }
    .eai-clear-btn {
      background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15);
      color: #e5e7eb; padding: 7px 12px; border-radius: 10px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .eai-messages {
      flex: 1; overflow-y: auto; padding: 12px; border-radius: 18px;
      background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
      display: flex; flex-direction: column; gap: 12px;
    }
    .eai-msg {
      max-width: 86%; padding: 12px 14px; border-radius: 16px;
      font-size: 14px; line-height: 1.48; word-break: break-word;
    }
    .eai-msg.bot {
      align-self: flex-start; background: #1c1f26; border: 1px solid rgba(255,255,255,0.08); color: #f3f4f6;
    }
    .eai-msg.user {
      align-self: flex-end; background: #2b8cee; color: #fff; font-weight: 600;
    }
    .eai-copy {
      margin-top: 8px; display: inline-block; font-size: 11px; color: #9ca3af;
      background: none; border: none; padding: 0; cursor: pointer;
    }
    .eai-chips {
      display: flex; gap: 8px; overflow-x: auto; padding: 10px 2px 8px;
      scrollbar-width: none;
    }
    .eai-chip {
      flex-shrink: 0; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12);
      color: #e5e7eb; padding: 7px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; cursor: pointer;
    }
    .eai-form { display: flex; gap: 8px; padding-top: 4px; }
    .eai-input {
      flex: 1; background: #1c1f26; border: 1px solid rgba(255,255,255,0.14);
      color: #fff; padding: 12px 14px; border-radius: 14px; font-size: 14px; outline: none;
    }
    .eai-send {
      background: #2b8cee; color: #fff; border: none; padding: 0 18px;
      border-radius: 14px; font-size: 14px; font-weight: 800; cursor: pointer;
    }
    .eai-send:disabled { opacity: 0.5; }
  `;
  document.head.appendChild(style);

  function mountChat(container) {
    if (!container || container.dataset.eaiMounted === "1") return;
    container.dataset.eaiMounted = "1";

    container.innerHTML = `
      <div id="edvix-ai-root">
        <div class="eai-header">
          <div class="eai-brand">
            <div class="eai-title">✨ Gemini AI</div>
            <div class="eai-badge">● Onlayn yordamchi</div>
          </div>
          <button class="eai-clear-btn" id="eai-clear">🗑 Yangi suhbat</button>
        </div>

        <div class="eai-messages" id="eai-msgs"></div>

        <div class="eai-chips">
          <button class="eai-chip" data-q="Bugun qaysi sana va soat necha?">📅 Bugungi sana</button>
          <button class="eai-chip" data-q="Ona tilidan asosiy imlo qoidalarini tushuntir">📖 Ona tili</button>
          <button class="eai-chip" data-q="Kvadrat tenglama yechish formulalarini yozib ber">📐 Matematika</button>
          <button class="eai-chip" data-q="Ingliz tilida Present Perfect zamonini tushuntir">🇬🇧 Ingliz tili</button>
        </div>

        <form class="eai-form" id="eai-form">
          <input class="eai-input" id="eai-input" type="text" placeholder="Istalgan savolingizni yozing..." autocomplete="off" />
          <button class="eai-send" id="eai-send" type="submit">Yuborish</button>
        </form>
      </div>
    `;

    const msgsEl = container.querySelector("#eai-msgs");
    const inputEl = container.querySelector("#eai-input");
    const sendBtn = container.querySelector("#eai-send");
    const formEl = container.querySelector("#eai-form");
    const clearBtn = container.querySelector("#eai-clear");

    function appendBubble(role, text, isLoading = false) {
      const div = document.createElement("div");
      div.className = "eai-msg " + (role === "user" ? "user" : "bot");
      div.innerHTML = escapeHtml(text);

      if (role === "bot" && !isLoading) {
        const copyBtn = document.createElement("button");
        copyBtn.className = "eai-copy";
        copyBtn.textContent = "📋 Nusxalash";
        copyBtn.onclick = () => {
          navigator.clipboard?.writeText(text);
          copyBtn.textContent = "✅ Nusxalandi";
          setTimeout(() => copyBtn.textContent = "📋 Nusxalash", 1500);
        };
        div.appendChild(document.createElement("br"));
        div.appendChild(copyBtn);
      }

      msgsEl.appendChild(div);
      msgsEl.scrollTop = msgsEl.scrollHeight;
      return div;
    }

    function renderAll() {
      msgsEl.innerHTML = "";
      appendBubble("bot", "Assalomu alaykum! Men **Gemini AI** yordamchingizman. Real vaqtda ishlayman — fan, imtihon, dasturlash, tarjima yoki bugungi yangiliklar haqida istalgan savol bering.");
      chatHistory.forEach(item => appendBubble(item.role, item.text));
    }

    async function sendMessage(text) {
      const clean = text.trim();
      if (!clean) return;

      inputEl.value = "";
      sendBtn.disabled = true;

      appendBubble("user", clean);
      const loadingBubble = appendBubble("bot", "⏳ Javob yozilmoqda...", true);

      try {
        const res = await fetch(AI_API_URL, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            message: clean,
            history: chatHistory.slice(-8)
          })
        });

        const data = await res.json();
        const reply = data.reply || "Javob bo‘sh keldi.";
        loadingBubble.remove();
        appendBubble("bot", reply);

        chatHistory.push({ role: "user", text: clean });
        chatHistory.push({ role: "bot", text: reply });
        saveHistory();
      } catch (err) {
        loadingBubble.remove();
        appendBubble("bot", "⚠️ Ulanish xatosi: " + err.message);
      } finally {
        sendBtn.disabled = false;
        inputEl.focus();
      }
    }

    formEl.onsubmit = (e) => {
      e.preventDefault();
      sendMessage(inputEl.value);
    };

    clearBtn.onclick = () => {
      chatHistory = [];
      saveHistory();
      renderAll();
    };

    container.querySelectorAll(".eai-chip").forEach(btn => {
      btn.onclick = () => sendMessage(btn.getAttribute("data-q"));
    });

    renderAll();
  }

    function findAndMount() {
    if (document.getElementById("edvix-ai-root")) return;

    const allEls = Array.from(document.querySelectorAll("h1, h2, h3, div, p, span"));
    const titleEl = allEls.find(el => el.children.length === 0 && /^AI yordami$/i.test((el.textContent || "").trim()));
    if (!titleEl) return;

    const inputEl = document.querySelector('input[placeholder*="Savolingizni"], textarea[placeholder*="Savolingizni"]');
    let container = titleEl.parentElement;
    if (inputEl) {
      while (container && container !== document.body && !container.contains(inputEl)) {
        container = container.parentElement;
      }
    }
    if (container && container !== document.body) {
      mountChat(container);
    }
  }

  setInterval(findAndMount, 400);
})();
