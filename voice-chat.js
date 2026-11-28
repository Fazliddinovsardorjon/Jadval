import { joinRoom } from "https://esm.sh/trystero@0.20.1/mqtt";

(function initVoiceChat() {
  const APP_ID = "talim-mini-app-uz-voice-v1";
  const ROOM_ID = "umumiy-ovozli-chat";

  let room = null;
  let localStream = null;
  let isJoined = false;
  let isMuted = false;
  const peers = new Map(); // peerId -> { name, audioEl, muted }

  function getMyInfo() {
    const u = window.Telegram?.WebApp?.initDataUnsafe?.user;
    if (u && u.id) {
      const fullName = [u.first_name, u.last_name].filter(Boolean).join(" ").trim();
      return {
        name: fullName || u.username || "Foydalanuvchi",
        username: u.username ? "@" + u.username : ""
      };
    }
    return { name: "Mehmon #" + Math.floor(100 + Math.random() * 900), username: "" };
  }

  const myInfo = getMyInfo();

  const style = document.createElement("style");
  style.textContent = `
    #vc-fab {
      position: fixed;
      right: 16px;
      bottom: 78px;
      z-index: 9990;
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: none;
      background: linear-gradient(135deg, #2481cc, #1a73e8);
      color: #fff;
      font-size: 22px;
      box-shadow: 0 4px 14px rgba(36, 129, 204, 0.45);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #vc-fab.vc-live {
      background: linear-gradient(135deg, #2ecc71, #27ae60);
      box-shadow: 0 4px 14px rgba(46, 204, 113, 0.5);
      animation: vcPulse 1.8s infinite;
    }
    @keyframes vcPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.07); }
    }
    #vc-modal-bg {
      position: fixed;
      inset: 0;
      z-index: 9995;
      background: rgba(0, 0, 0, 0.55);
      display: none;
      align-items: flex-end;
      justify-content: center;
    }
    #vc-modal-bg.open { display: flex; }
    .vc-sheet {
      width: 100%;
      max-width: 480px;
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      border-radius: 20px 20px 0 0;
      padding: 18px 16px 24px;
      box-sizing: border-box;
      max-height: 80vh;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .vc-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .vc-title {
      font-size: 18px;
      font-weight: 800;
      margin: 0;
    }
    .vc-close {
      border: none;
      background: var(--secondary-bg, #f0f0f0);
      color: var(--text-color, #1c1c1e);
      width: 32px;
      height: 32px;
      border-radius: 50%;
      font-size: 16px;
      cursor: pointer;
    }
    .vc-status {
      font-size: 13px;
      color: var(--hint-color, #6b7280);
    }
    .vc-users {
      display: flex;
      flex-direction: column;
      gap: 8px;
      overflow-y: auto;
      max-height: 42vh;
      padding: 4px 0;
    }
    .vc-user-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      border-radius: 12px;
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
    }
    .vc-user-name { font-size: 14px; font-weight: 700; }
    .vc-user-tag { font-size: 11px; color: var(--hint-color, #6b7280); }
    .vc-mic-state { font-size: 16px; }
    .vc-actions {
      display: flex;
      gap: 10px;
      margin-top: 4px;
    }
    .vc-btn {
      flex: 1;
      padding: 13px;
      border: none;
      border-radius: 14px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
    }
    .vc-btn-join { background: #2ecc71; color: #fff; }
    .vc-btn-mute { background: var(--secondary-bg, #e5e7eb); color: var(--text-color, #1c1c1e); border: 1px solid var(--border-color, #d1d5db); }
    .vc-btn-mute.muted { background: #f39c12; color: #fff; border-color: #f39c12; }
    .vc-btn-leave { background: #e74c3c; color: #fff; }
  `;
  document.head.appendChild(style);

  // Suzuvchi tugma va oyna yaratish
  const fab = document.createElement("button");
  fab.id = "vc-fab";
  fab.title = "Ovozli chat";
  fab.textContent = "🎙️";
  document.body.appendChild(fab);

  const modalBg = document.createElement("div");
  modalBg.id = "vc-modal-bg";
  modalBg.innerHTML = `
    <div class="vc-sheet">
      <div class="vc-top">
        <h2 class="vc-title">🎙️ Jonli ovozli chat</h2>
        <button class="vc-close" id="vc-close-btn">✕</button>
      </div>
      <div class="vc-status" id="vc-status-text">Onlayn foydalanuvchilar bilan jonli muloqot xonasi</div>
      <div class="vc-users" id="vc-users-list"></div>
      <div class="vc-actions" id="vc-actions-bar"></div>
    </div>
  `;
  document.body.appendChild(modalBg);

  // Audio elementlar konteyneri
  const audioContainer = document.createElement("div");
  audioContainer.style.display = "none";
  document.body.appendChild(audioContainer);

  function escapeHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderUI() {
    const usersEl = document.getElementById("vc-users-list");
    const actionsEl = document.getElementById("vc-actions-bar");
    const statusEl = document.getElementById("vc-status-text");

    fab.classList.toggle("vc-live", isJoined);

    if (!isJoined) {
      statusEl.textContent = "Qo‘shilish tugmasini bosing va onlayn foydalanuvchilar bilan gaplashing.";
      usersEl.innerHTML = `
        <div class="vc-user-row">
          <div>
            <div class="vc-user-name">${escapeHtml(myInfo.name)}</div>
            <div class="vc-user-tag">Hali ulanmagansiz</div>
          </div>
          <span class="vc-mic-state">🔇</span>
        </div>
      `;
      actionsEl.innerHTML = `<button class="vc-btn vc-btn-join" id="vc-join-btn">🎙️ Ovozli chatga qo‘shilish</button>`;
      document.getElementById("vc-join-btn").onclick = joinVoiceRoom;
      return;
    }

    const totalOnline = peers.size + 1;
    statusEl.textContent = `🟢 Ulangan • Hozir xonada ${totalOnline} kishi onlayn`;

    let html = `
      <div class="vc-user-row" style="border-color: var(--accent-color, #2481cc);">
        <div>
          <div class="vc-user-name">${escapeHtml(myInfo.name)} (Siz)</div>
          <div class="vc-user-tag">${isMuted ? "Mikrofon o‘chiq" : "Gapiryapsiz..."}</div>
        </div>
        <span class="vc-mic-state">${isMuted ? "🔇" : "🟢🎙️"}</span>
      </div>
    `;

    peers.forEach((p) => {
      html += `
        <div class="vc-user-row">
          <div>
            <div class="vc-user-name">${escapeHtml(p.name)}</div>
            <div class="vc-user-tag">${p.muted ? "Mikrofon o‘chiq" : "Onlayn"}</div>
          </div>
          <span class="vc-mic-state">${p.muted ? "🔇" : "🔊"}</span>
        </div>
      `;
    });

    usersEl.innerHTML = html;

    actionsEl.innerHTML = `
      <button class="vc-btn vc-btn-mute ${isMuted ? "muted" : ""}" id="vc-mute-btn">
        ${isMuted ? "🔇 Yoqish" : "🎙️ O‘chirish"}
      </button>
      <button class="vc-btn vc-btn-leave" id="vc-leave-btn">🚪 Chiqish</button>
    `;

    document.getElementById("vc-mute-btn").onclick = toggleMute;
    document.getElementById("vc-leave-btn").onclick = leaveVoiceRoom;
  }

  let sendMetaFn = null;

  async function joinVoiceRoom() {
    const statusEl = document.getElementById("vc-status-text");
    statusEl.textContent = "⏳ Mikrofonga ruxsat so‘ralmoqda...";

    try {
      localStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        },
        video: false
      });
    } catch (err) {
      statusEl.textContent = "⚠️ Mikrofonga ruxsat berilmadi. Telegram sozlamalaridan mikrofonga ruxsat bering.";
      return;
    }

    isJoined = true;
    isMuted = false;

    room = joinRoom({ appId: APP_ID }, ROOM_ID);
    const [sendMeta, getMeta] = room.makeAction("meta");
    sendMetaFn = sendMeta;

    room.addStream(localStream);

    room.onPeerJoin((peerId) => {
      if (!peers.has(peerId)) {
        peers.set(peerId, { name: "Foydalanuvchi", audioEl: null, muted: false });
      }
      sendMeta({ name: myInfo.name, muted: isMuted }, peerId);
      if (localStream) room.addStream(localStream, peerId);
      renderUI();
    });

    room.onPeerLeave((peerId) => {
      const p = peers.get(peerId);
      if (p && p.audioEl) p.audioEl.remove();
      peers.delete(peerId);
      renderUI();
    });

    getMeta((data, peerId) => {
      const existing = peers.get(peerId) || { name: "Foydalanuvchi", audioEl: null, muted: false };
      existing.name = data.name || existing.name;
      existing.muted = Boolean(data.muted);
      peers.set(peerId, existing);
      renderUI();
    });

    room.onPeerStream((stream, peerId) => {
      const existing = peers.get(peerId) || { name: "Foydalanuvchi", audioEl: null, muted: false };
      if (existing.audioEl) existing.audioEl.remove();

      const audio = document.createElement("audio");
      audio.srcObject = stream;
      audio.autoplay = true;
      audio.playsInline = true;
      audioContainer.appendChild(audio);
      audio.play().catch(() => {});

      existing.audioEl = audio;
      peers.set(peerId, existing);
      renderUI();
    });

    renderUI();
  }

  function toggleMute() {
    if (!localStream) return;
    isMuted = !isMuted;
    localStream.getAudioTracks().forEach((t) => (t.enabled = !isMuted));
    if (sendMetaFn) sendMetaFn({ name: myInfo.name, muted: isMuted });
    renderUI();
  }

  function leaveVoiceRoom() {
    if (room) {
      try { room.leave(); } catch (e) {}
      room = null;
    }
    if (localStream) {
      localStream.getTracks().forEach((t) => t.stop());
      localStream = null;
    }
    peers.forEach((p) => {
      if (p.audioEl) p.audioEl.remove();
    });
    peers.clear();
    isJoined = false;
    isMuted = false;
    sendMetaFn = null;
    renderUI();
  }

  fab.onclick = () => {
    modalBg.classList.add("open");
    renderUI();
  };

  document.getElementById("vc-close-btn").onclick = () => {
    modalBg.classList.remove("open");
  };

  modalBg.onclick = (e) => {
    if (e.target === modalBg) modalBg.classList.remove("open");
  };

  renderUI();
})();
