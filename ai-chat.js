const AI_SERVER_URL = "https://script.google.com/macros/s/AKfycbwwgh3YC6vl5OjhknKcJ3ufEff-jPoifAj9FDaQ5gmScCzz_NqvckyPovMPfJQX4MZC/exec";
let aiHistory = [];

function initAiChat() {
  const input = document.querySelector(".chat-input") || document.getElementById("ai-input");
  const sendBtn = document.querySelector(".chat-send") || document.getElementById("ai-send-btn");

  if (!input || !sendBtn) return;

  sendBtn.onclick = sendAiMessage;
  input.onkeydown = function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      sendAiMessage();
    }
  };
}

async function sendAiMessage() {
  const input = document.querySelector(".chat-input") || document.getElementById("ai-input");
  const chatBox = document.querySelector(".chat-box") || document.getElementById("ai-messages");
  const sendBtn = document.querySelector(".chat-send") || document.getElementById("ai-send-btn");

  if (!input || !chatBox || !sendBtn) return;

  const text = input.value.trim();
  if (!text) return;

  appendMessage(chatBox, text, "user");
  aiHistory.push({ role: "user", text: text });

  input.value = "";
  sendBtn.disabled = true;

  const loadingId = "loading-" + Date.now();
  appendMessage(chatBox, "Yozmoqda...", "ai", loadingId);

  try {
    const response = await fetch(AI_SERVER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({ history: aiHistory }),
      redirect: "follow"
    });

    const data = await response.json();
    const loadingEl = document.getElementById(loadingId);
    const botReply = data.reply || data.text || data.answer;

    if (botReply) {
      loadingEl.innerText = botReply;
      aiHistory.push({ role: "model", text: botReply });
    } else {
      loadingEl.innerText = "Xatolik: " + (data.error || "Noma'lum javob");
      aiHistory.pop();
    }
  } catch (error) {
    const loadingEl = document.getElementById(loadingId);
    loadingEl.innerText = "Ulanish xatosi: " + error.message;
    aiHistory.pop();
  } finally {
    sendBtn.disabled = false;
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

function appendMessage(container, text, sender, id = null) {
  const msgDiv = document.createElement("div");
  if (id) msgDiv.id = id;
  msgDiv.className = "msg " + sender;
  msgDiv.style.whiteSpace = "pre-wrap";
  msgDiv.innerText = text;
  container.appendChild(msgDiv);
  container.scrollTop = container.scrollHeight;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAiChat);
} else {
  initAiChat();
}
