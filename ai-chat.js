// 1. SHU YERGA O'ZINGIZNING CLOUDFLARE WORKER HAVOLANGIZNI QO'YING:
const AI_SERVER_URL = "https://script.google.com/macros/s/AKfycbwFhDSs6M5692hDzlZx8Ix7IdjjeFQ3f6wmYLix5n5aPLE6sseHl6SJBgnolMN1dm3xnA/exec";

(function initGeminiAssistant() {
  const STORAGE_KEY = "gemini_chat_history_v1";
  let chatHistory = [];
  let isSending = false;

  // Dizaynni avtomatik qo'shish
  const style = document.createElement("style");
  style.textContent = `
    .ai-header-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    .ai-badge-live {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      color: #2ecc71;
      background: rgba(46, 204, 113, 0.12);
      padding: 4px 10px;
      border-radius: 20px;
    }
    .ai-badge-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #2ecc71;
    }
    .ai-clear-btn {
      border: 1px solid var(--border-color);
      background: var(--secondary-bg);
      color: var(--text-color);
      padding: 6px 10px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .ai-chat-area {
      display: flex;
      flex-direction: column;
      gap: 10px;
      height: calc(100vh - 255px);
      min-height: 320px;
      overflow-y: auto;
      padding: 12px;
      background-color: var(--secondary-bg);
      border-radius: var(--radius);
      border: 1px solid var(--border-color);
      margin-bottom: 10px;
      scroll-behavior: smooth;
    }
    .ai-msg-wrap {
      display: flex;
      flex-direction: column;
      max-width: 88%;
    }
    .ai-msg-wrap.user { align-self: flex-end; align-items: flex-end; }
    .ai-msg-wrap.model { align-self: flex-start; align-items: flex-start; }

    .ai-bubble {
      padding: 10px 14px;
      border-radius: 16px;
      font-size: 14px;
      line-height: 1.5;
      word-break: break-word;
    }
    .ai-msg-wrap.user .ai-bubble {
      background-color: var(--accent-color);
      color: var(--accent-text);
      border-bottom-right-radius: 4px;
      white-space: pre-wrap;
    }
    .ai-msg-wrap.model .ai-bubble {
      background-color: var(--bg-color);
      color: var(--text-color);
      border: 1px solid var(--border-color);
      border-bottom-left-radius: 4px;
    }
    .ai-bubble strong { font-weight: 700; }
    .ai-bubble h3, .ai-bubble h4 { margin: 8px 0 4px; font-size: 15px; }
    .ai-bubble ul, .ai-bubble ol { padding-left: 18px; margin: 6px 0; }
    .ai-bubble li { margin-bottom: 4px; }
    .ai-bubble code {
      background: rgba(128,128,128,0.16);
      padding: 1px 5px;
      border-radius: 5px;
      font-family: monospace;
      font-size: 13px;
    }
    .ai-bubble pre {
      background: #1e1e24;
      color: #f4f4f6;
      padding: 10px;
      border-radius: 10px;
      overflow-x: auto;
      margin: 8px 0;
      font-size: 12px;
    }
    .ai-bubble pre code {
      background: none;
      padding: 0;
      color: inherit;
    }
    .ai-copy-btn {
      margin-top: 4px;
      background: none;
      border: none;
      color: var(--hint-color);
      font-size: 11px;
      cursor: pointer;
      padding: 2px 4px;
    }
    .ai-quick-chips {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 6px;
      margin-bottom: 8px;
      scrollbar-width: none;
    }
    .ai-quick-chips::-webkit-scrollbar { display: none; }
    .ai-input-bar {
      display: flex;
      align-items: flex-end;
      gap: 8px;
    }
    .ai-textarea {
      flex: 1;
      padding: 10px 14px;
      border-radius: 14px;
      border: 1px solid var(--border-color);
      background-color: var(--secondary-bg);
      color: var(--text-color);
      font-size: 14px;
      line-height: 1.4;
      resize: none;
      max-height: 110px;
      outline: none;
      font-family: inherit;
    }
    .ai-send-btn {
      height: 42px;
      padding: 0 16px;
      border: none;
      border-radius: 14px;
      background-color: var(--accent-color);
      color: var(--accent-text);
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      flex-shrink: 0;
    }
    .ai-send-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .typing-dots {
      display: inline-flex;
      gap: 4px;
      align-items: center;
      padding: 4px 2px;
    }
    .typing-dots span {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent-color);
      animation: aiBounce 1.2s infinite ease-in-out;
    }
    .typing-dots span:nth-child(2) { animation-delay: 0.2s; }
    .typing-dots span:nth-child(3) { animation-delay: 0.4s; }
    @keyframes aiBounce {
      0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
      40% { transform: scale(1); opacity: 1; }
    }
  `;
  document.head.appendChild(style);

  // Xavfsiz Markdown -> HTML tarjimon
  function formatMarkdown(text) {
    let safe = String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Kod bloklari ```...```
    const codeBlocks = [];
    safe = safe.replace(/```[\w]*\n?([\s\S]*?)```/g, (_, code) => {
      codeBlocks.push(`<pre><code>${code.trim()}</code></pre>`);
      return `@@CODEBLOCK_${codeBlocks.length - 1}@@`;
    });

    // Qator ichidagi kod `...`
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");

    // Sarlavhalar
    safe = safe.replace(/^###\s+(.+)$/gm, "<h4>$1</h4>");
    safe = safe.replace(/^##\s+(.+)$/gm, "<h3>$1</h3>");

    // Qalin va kursiv
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");

    // Ro'yxatlar
    safe = safe.replace(/^\s*[-*]\s+(.+)$/gm, "<li>$1</li>");
    safe = safe.replace(/(<li>[\s\S]*?<\/li>)/g, "<ul>$1</ul>");
    safe = safe.replace(/<\/ul>\s*<ul>/g, "");

    // Qator tashlash
    safe = safe.replace(/\n/g, "<br>");
    safe = safe.replace(/<\/(h3|h4|ul|pre)><br>/g, "</$1>");

    // Kod bloklarini qaytarish
    codeBlocks.forEach((html, i) => {
      safe = safe.replace(`@@CODEBLOCK_${i}@@`, html);
    });

    return safe;
  }

  // AI oynasini qayta qurish
  function buildAiPage() {
    const page = document.getElementById("page-ai");
    if (!page) return;

    page.innerHTML = `
      <div class="ai-header-bar">
        <div>
          <h1 class="page-title" style="margin-bottom: 4px;">✨ Gemini AI</h1>
          <span class="ai-badge-live"><span class="ai-badge-dot"></span>Onlayn yordamchi</span>
        </div>
        <button class="ai-clear-btn" id="ai-reset-btn">🗑️ Yangi suhbat</button>
      </div>

      <div class="ai-chat-area" id="gemini-chat-area"></div>

      <div class="ai-quick-chips" id="ai-quick-chips">
        <button class="chip" data-prompt="O‘zbek tilidagi kelishiklarni misollar bilan tushuntirib ber">📖 Ona tili qoidasi</button>
        <button class="chip" data-prompt="Kvadrat tenglama yechish formulasini oson tushuntir">📐 Matematika</button>
        <button class="chip" data-prompt="Ingliz tilini tez o‘rganish uchun 5 ta amaliy maslahat ber">🇬🇧 Ingliz tili</button>
        <button class="chip" data-prompt="O‘qituvchining asosiy huquqlari haqida qisqacha ma’lumot ber">⚖️ Huquqiy savol</button>
      </div>

      <div class="ai-input-bar">
        <textarea id="gemini-input" class="ai-textarea" rows="1" placeholder="Istalgan savolingizni yozing..."></textarea>
        <button id="gemini-send-btn" class="ai-send-btn">Yuborish</button>
      </div>
    `;

    // Eski suhbat tarixini yuklash
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) chatHistory = saved;
    } catch {
      chatHistory = [];
    }

    renderAllMessages();

    const input = document.getElementById("gemini-input");
    const sendBtn = document.getElementById("gemini-send-btn");
    const resetBtn = document.getElementById("ai-reset-btn");

    input.addEventListener("input", () => {
      input.style.height = "auto";
      input.style.height = Math.min(input.scrollHeight, 110) + "px";
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendGeminiMessage();
      }
    });

    sendBtn.addEventListener("click", () => sendGeminiMessage());

    resetBtn.addEventListener("click", () => {
      if (chatHistory.length === 0 || confirm("Suhbat tarixini tozalab yangi suhbat boshlaysizmi?")) {
        chatHistory = [];
        localStorage.removeItem(STORAGE_KEY);
        renderAllMessages();
      }
    });

    document.querySelectorAll("#ai-quick-chips .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.getAttribute("data-prompt");
        sendGeminiMessage();
      });
    });
  }

  function appendMessageBubble(role, text, saveScroll = true) {
    const area = document.getElementById("gemini-chat-area");
    if (!area) return;

    const wrap = document.createElement("div");
    wrap.className = "ai-msg-wrap " + role;

    const bubble = document.createElement("div");
    bubble.className = "ai-bubble";

    if (role === "user") {
      bubble.textContent = text;
    } else {
      bubble.innerHTML = formatMarkdown(text);
    }

    wrap.appendChild(bubble);

    if (role === "model") {
      const copyBtn = document.createElement("button");
      copyBtn.className = "ai-copy-btn";
      copyBtn.textContent = "📋 Nusxalash";
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(text).then(() => {
          copyBtn.textContent = "✓ Nusxalandi";
          setTimeout(() => (copyBtn.textContent = "📋 Nusxalash"), 1500);
        });
      };
      wrap.appendChild(copyBtn);
    }

    area.appendChild(wrap);
    if (saveScroll) area.scrollTop = area.scrollHeight;
  }

  function renderAllMessages() {
    const area = document.getElementById("gemini-chat-area");
    if (!area) return;
    area.innerHTML = "";

    appendMessageBubble(
      "model",
      "Assalomu alaykum! Men **Gemini AI** yordamchingizman. Fan, imtihon, dasturlash, tarjima yoki istalgan mavzuda savol bering — batafsil javob beraman.",
      false
    );

    chatHistory.forEach((msg) => appendMessageBubble(msg.role, msg.text, false));
    area.scrollTop = area.scrollHeight;
  }

  function showTypingIndicator() {
    const area = document.getElementById("gemini-chat-area");
    const wrap = document.createElement("div");
    wrap.id = "ai-typing-indicator";
    wrap.className = "ai-msg-wrap model";
    wrap.innerHTML = `
      <div class="ai-bubble">
        <div class="typing-dots"><span></span><span></span><span></span></div>
      </div>`;
    area.appendChild(wrap);
    area.scrollTop = area.scrollHeight;
  }

  function removeTypingIndicator() {
    const el = document.getElementById("ai-typing-indicator");
    if (el) el.remove();
  }

  async function sendGeminiMessage() {
    if (isSending) return;
    const input = document.getElementById("gemini-input");
    const sendBtn = document.getElementById("gemini-send-btn");
    const text = input.value.trim();
    if (!text) return;

    if (AI_SERVER_URL.includes("sizning-nomingiz")) {
      appendMessageBubble("user", text);
      input.value = "";
      input.style.height = "auto";
      appendMessageBubble(
        "model",
        "⚠️ **Sozlash yakunlanmagan:** `ai-chat.js` faylining 2-qatoriga o‘zingizning Cloudflare Worker havolangizni kiriting."
      );
      return;
    }

    isSending = true;
    sendBtn.disabled = true;
    input.value = "";
    input.style.height = "auto";

    chatHistory.push({ role: "user", text });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chatHistory.slice(-30)));
    appendMessageBubble("user", text);

    if (window.Telegram?.WebApp?.HapticFeedback) {
      window.Telegram.WebApp.HapticFeedback.impactOccurred("light");
    }

    showTypingIndicator();

    try {
      const response = await fetch(AI_SERVER_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ history: chatHistory.slice(-20) }),
      });

      const data = await response.json();
      removeTypingIndicator();

      if (!response.ok || data.error) {
        const errText = data.error || "Server bilan bog‘lanishda xatolik yuz berdi.";
        appendMessageBubble("model", "⚠️ " + errText);
      } else {
        chatHistory.push({ role: "model", text: data.reply });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(chatHistory.slice(-30)));
        appendMessageBubble("model", data.reply);
        if (window.Telegram?.WebApp?.HapticFeedback) {
          window.Telegram.WebApp.HapticFeedback.notificationOccurred("success");
        }
      }
    } catch (err) {
      removeTypingIndicator();
      appendMessageBubble(
        "model",
        "⚠️ Internet yoki server aloqasida xatolik yuz berdi. Birozdan so‘ng qayta urinib ko‘ring."
      );
    } finally {
      isSending = false;
      sendBtn.disabled = false;
    }
  }

  window.sendAiMessage = sendGeminiMessage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildAiPage);
  } else {
    buildAiPage();
  }
})();
