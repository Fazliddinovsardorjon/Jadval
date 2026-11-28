const AI_SERVER_URL = "https://script.google.com/macros/s/AKfycbwwgh3YC6vl5OjhknKcJ3ufEff-jPoifAj9FDaQ5gmScCzz_NqvckyPovMPfJQX4MZC/exec";
let aiHistory = [];

async function sendAiMessage() {
  const input = document.getElementById("ai-input");
  const chatBox = document.getElementById("ai-messages");
  const sendBtn = document.getElementById("ai-send-btn");

  const text = input.value.trim();
  if (!text) return;

  appendMessage(chatBox, text, "user");
  aiHistory.push({ role: "user", text: text });

  input.value = "";
  sendBtn.disabled = true;

  const loadingId = "loading-" + Date.now();
  appendMessage(chatBox, "Yozmoqda...", "bot", loadingId);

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
  msgDiv.style.cssText = sender === "user"
    ? "align-self: flex-end; background: #2AABEE; color: #fff; padding: 10px 14px; border-radius: 14px 14px 2px 14px; max-width: 80%; margin: 6px 0; white-space: pre-wrap;"
    : "align-self: flex-start; background: #2c2c2e; color: #fff; padding: 10px 14px; border-radius: 14px 14px 14px 2px; max-width: 85%; margin: 6px 0; white-space: pre-wrap;";
  msgDiv.innerText = text;
  container.appendChild(msgDiv);
  container.scrollTop = container.scrollHeight;
}
