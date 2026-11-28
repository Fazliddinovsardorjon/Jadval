const AI_SERVER_URL = "https://script.google.com/macros/s/AKfycbzV2GmKCyaSh6jlVx6fDIam18uQ7WLz5zQ5f4aGZa4lb_oyMaiaxEX1-4zBch2lNGPr/exec k";

async function sendAiMessage() {
  const input = document.getElementById("ai-input") || document.querySelector(".chat-input");
  const chatBox = document.getElementById("chat-box") || document.querySelector(".chat-box");
  const sendBtn = document.querySelector(".chat-send") || document.getElementById("ai-send-btn");

  if (!input || !chatBox) return;

  const text = input.value.trim();
  if (!text) return;

  appendMessage(chatBox, text, "user");
  input.value = "";
  if (sendBtn) sendBtn.disabled = true;

  const loadingId = "loading-" + Date.now();
  appendMessage(chatBox, "Yozmoqda...", "ai", loadingId);

  try {
    const response = await fetch(AI_SERVER_URL + "?q=" + encodeURIComponent(text));
    const data = await response.json();
    const loadingEl = document.getElementById(loadingId);

    if (data.reply) {
      loadingEl.innerText = data.reply;
    } else {
      loadingEl.innerText = "Xatolik: " + (data.error || "Noma'lum javob");
    }
  } catch (error) {
    const loadingEl = document.getElementById(loadingId);
    loadingEl.innerText = "Ulanish xatosi: " + error.message;
  } finally {
    if (sendBtn) sendBtn.disabled = false;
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
