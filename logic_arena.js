(function initLogicArena() {
  const GAS_URL = "https://script.google.com/macros/s/AKfycbwfWWXK3aDffF9DLjWLzk69touCXPdyKlYADyQROAxm4ZpVgzpBEweaHDukrEc1jLy9gg/exec";
  const MAX_PLAYERS = 6;

  const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
  const myId = tgUser?.id ? String(tgUser.id) : ("guest_" + (localStorage.getItem("edvix_gid") || (() => { const g = Math.floor(Math.random() * 1e9); localStorage.setItem("edvix_gid", g); return g; })()));
  const myName = tgUser?.first_name ? tgUser.first_name.slice(0, 12) : "Foydalanuvchi";

  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function playTone(freq, duration, type = "sine", vol = 0.25, delay = 0) {
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay); osc.stop(ctx.currentTime + delay + duration);
    } catch (e) {}
  }
  function sfxGong() { playTone(220, 1.2, "triangle", 0.35, 0); playTone(440, 1.0, "sine", 0.2, 0.05); }
  function sfxTick() { playTone(880, 0.08, "square", 0.1, 0); }
  function sfxCorrect() { playTone(523.25, 0.2, "sine", 0.25, 0); playTone(659.25, 0.2, "sine", 0.25, 0.15); playTone(783.99, 0.4, "sine", 0.25, 0.3); }
  function sfxWrong() { playTone(250, 0.25, "sawtooth", 0.18, 0); playTone(180, 0.4, "sawtooth", 0.18, 0.22); }

  function speakText(text, onDone) {
    try {
      if (!("speechSynthesis" in window)) { if (onDone) setTimeout(onDone, 1200); return; }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const v = voices.find(x => /^uz/i.test(x.lang)) || voices.find(x => /^tr/i.test(x.lang)) || voices.find(x => /^ru/i.test(x.lang)) || voices[0];
      if (v) u.voice = v;
      u.lang = v ? v.lang : "uz-UZ"; u.rate = 0.94;
      let done = false;
      const fin = () => { if (!done) { done = true; if (onDone) onDone(); } };
      u.onend = fin; u.onerror = fin;
      window.speechSynthesis.speak(u);
      setTimeout(fin, Math.max(3000, text.length * 85));
    } catch (e) { if (onDone) setTimeout(onDone, 1200); }
  }

  let micStream = null;
  async function openVoiceChat() { try { micStream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) {} }
  function closeVoiceChat() { if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; } }

  let state = {
    players: [],
    questions: [],
    idx: 0,
    score: 0,
    phase: "waiting", // waiting | reading | discuss | answer | result
    sec: 60,
    selected: -1,
    timer: null,
    pollTimer: null
  };

  const style = document.createElement("style");
  style.textContent = `
    #la-overlay {
      position: fixed; inset: 0; z-index: 9994;
      background: radial-gradient(circle at top, #182236 0%, #0d1117 100%);
      color: #fff; display: none; flex-direction: column;
      overflow-y: auto; padding: 12px 14px 30px; box-sizing: border-box;
    }
    #la-overlay.open { display: flex; }
    .la-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .la-btn { border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.08); color: #fff; padding: 7px 12px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer; }
    .la-title { font-size: 16px; font-weight: 800; margin: 0; }
    .la-arena { position: relative; width: 290px; height: 290px; margin: 14px auto 16px; flex-shrink: 0; }
    .la-table {
      position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
      width: 176px; height: 176px; border-radius: 50%;
      background: radial-gradient(circle, #1e3a5f 0%, #0f1f38 100%);
      border: 4px solid #3b82f6;
      box-shadow: 0 0 28px rgba(59,130,246,0.35), inset 0 0 20px rgba(0,0,0,0.5);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; padding: 12px; box-sizing: border-box;
    }
    .la-table.discuss { border-color: #22c55e; box-shadow: 0 0 32px rgba(34,197,94,0.45); }
    .la-table.answer { border-color: #f59e0b; box-shadow: 0 0 32px rgba(245,158,11,0.45); }
    .la-timer-big { font-size: 32px; font-weight: 900; font-variant-numeric: tabular-nums; line-height: 1; }
    .la-phase-lbl { font-size: 11px; font-weight: 700; color: #cbd5e1; margin-top: 6px; }
    .la-seat { position: absolute; width: 64px; text-align: center; transform: translate(-50%, -50%); }
    .la-avatar {
      width: 44px; height: 44px; border-radius: 50%; margin: 0 auto 3px;
      background: #1f2937; border: 2px solid rgba(255,255,255,0.25);
      display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; transition: all 0.25s;
    }
    .la-seat.empty .la-avatar { border-style: dashed; border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.04); color: #64748b; }
    .la-seat.speaking .la-avatar { border-color: #22c55e; box-shadow: 0 0 14px #22c55e; transform: scale(1.08); }
    .la-seat-name { font-size: 11px; font-weight: 700; color: #e2e8f0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .la-seat.empty .la-seat-name { color: #64748b; font-weight: 500; }
    .la-q-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 14px; margin-bottom: 12px; font-size: 15px; font-weight: 700; line-height: 1.45; text-align: center; }
    .la-voice-bar { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 14px; border-radius: 12px; margin-bottom: 12px; font-size: 13px; font-weight: 700; }
    .la-voice-bar.open { background: rgba(34,197,94,0.18); border: 1px solid #22c55e; color: #86efac; }
    .la-voice-bar.closed { background: rgba(239,68,68,0.16); border: 1px solid #ef4444; color: #fca5a5; }
    .la-opt { width: 100%; text-align: left; padding: 13px 14px; margin-bottom: 8px; border-radius: 12px; border: 1.5px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.07); color: #fff; font-size: 14px; font-weight: 700; cursor: pointer; }
    .la-opt.picked { border-color: #3b82f6; background: rgba(59,130,246,0.28); }
    .la-opt.correct { border-color: #22c55e; background: rgba(34,197,94,0.28); }
    .la-opt.wrong { border-color: #ef4444; background: rgba(239,68,68,0.28); }
    .la-primary { width: 100%; padding: 13px; border-radius: 12px; border: none; background: #2b8cee; color: #fff; font-size: 14px; font-weight: 800; cursor: pointer; }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "la-overlay";
  document.body.appendChild(overlay);

  function stopAll() {
    if (state.timer) { clearInterval(state.timer); state.timer = null; }
    if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    closeVoiceChat();
  }

  async function callLobby(action) {
    if (!GAS_URL || GAS_URL.indexOf("http") !== 0) return null;
    try {
      const url = `${GAS_URL}?action=${action}&uid=${encodeURIComponent(myId)}&name=${encodeURIComponent(myName)}`;
      const res = await fetch(url);
      return await res.json();
    } catch (e) { return null; }
  }

  function renderArena() {
    const seatCoords = [[50, 92], [11, 70], [11, 30], [50, 8], [89, 30], [89, 70]];
    const seatsHtml = seatCoords.map((pos, i) => {
      const pl = state.players[i];
      if (!pl) {
        return `<div class="la-seat empty" style="left:${pos[0]}%;top:${pos[1]}%;">
          <div class="la-avatar">+</div>
          <div class="la-seat-name">Bo‘sh joy</div>
        </div>`;
      }
      const letter = (pl.name || "F").charAt(0).toUpperCase();
      return `<div class="la-seat ${state.phase === "discuss" ? "speaking" : ""}" style="left:${pos[0]}%;top:${pos[1]}%;">
        <div class="la-avatar">${letter}</div>
        <div class="la-seat-name">${pl.name}${pl.id === myId ? " (Siz)" : ""}</div>
      </div>`;
    }).join("");

    if (state.phase === "waiting") {
      overlay.innerHTML = `
        <div class="la-top">
          <button class="la-btn" id="la-exit">← Chiqish</button>
          <h2 class="la-title">🧠 Mantiqiy savollar</h2>
          <span class="la-btn">👥 ${state.players.length}/${MAX_PLAYERS}</span>
        </div>
        <div class="la-arena">
          <div class="la-table">
            <div class="la-timer-big">${state.players.length}/${MAX_PLAYERS}</div>
            <div class="la-phase-lbl">Real o‘yinchilar kutilmoqda...</div>
          </div>
          ${seatsHtml}
        </div>
        <div class="la-q-card">
          Stol atrofida <b>6 ta real foydalanuvchi</b> yig‘ilishi bilan o‘yin hamma uchun avtomatik boshlanadi!
        </div>
      `;
      document.getElementById("la-exit").onclick = async () => {
        stopAll();
        await callLobby("logic_leave");
        overlay.classList.remove("open");
      };
      return;
    }

    const qObj = state.questions[state.idx];
    let tableClass = "", tableMain = "🎙️", tableSub = "Savol o‘qilmoqda...";
    if (state.phase === "discuss") { tableClass = "discuss"; tableMain = state.sec + "s"; tableSub = "🎙️ Muhokama (Ovozli chat ochiq)"; }
    else if (state.phase === "answer") { tableClass = "answer"; tableMain = state.sec + "s"; tableSub = "⏱ Javob belgilang!"; }
    else if (state.phase === "result") { tableMain = "✅"; tableSub = "To‘g‘ri javob e’lon qilindi"; }

    overlay.innerHTML = `
      <div class="la-top">
        <button class="la-btn" id="la-exit">← Chiqish</button>
        <h2 class="la-title">🧠 Savol ${state.idx + 1}/${state.questions.length}</h2>
        <span class="la-btn">🏆 ${state.score}</span>
      </div>
      <div class="la-arena">
        <div class="la-table ${tableClass}">
          <div class="la-timer-big" id="la-t-num">${tableMain}</div>
          <div class="la-phase-lbl">${tableSub}</div>
        </div>
        ${seatsHtml}
      </div>
      <div class="la-voice-bar ${state.phase === "discuss" ? "open" : "closed"}">
        ${state.phase === "discuss" ? "🟢 Ovozli chat HAMMA UCHUN OCHIQ (1 daqiqa)" : state.phase === "reading" ? "🔊 Savol ovozli o‘qilmoqda..." : "🔴 Ovozli chat HAMMA UCHUN YOPILDI"}
      </div>
      <div class="la-q-card">${state.idx + 1}-savol: ${qObj.q}</div>
      ${state.phase === "answer" || state.phase === "result" ? `
        <div>${qObj.opts.map((o, i) => {
          let cls = "";
          if (state.phase === "answer" && state.selected === i) cls = "picked";
          if (state.phase === "result") { if (i === qObj.ans) cls = "correct"; else if (state.selected === i) cls = "wrong"; }
          return `<button class="la-opt ${cls}" data-i="${i}" ${state.phase === "result" ? "disabled" : ""}>${String.fromCharCode(65 + i)}) ${o}</button>`;
        }).join("")}</div>
      ` : ""}
      ${state.phase === "result" ? `
        <div class="la-q-card" style="font-size:13px;font-weight:600;border-color:#22c55e;">💡 Izoh: ${qObj.exp}</div>
        <button class="la-primary" id="la-next-q">${state.idx + 1 < state.questions.length ? "Keyingi savol →" : "O‘yinni yakunlash 🏁"}</button>
      ` : ""}
    `;

    document.getElementById("la-exit").onclick = async () => {
      stopAll();
      await callLobby("logic_leave");
      overlay.classList.remove("open");
    };

    if (state.phase === "answer") {
      overlay.querySelectorAll(".la-opt").forEach(btn => {
        btn.onclick = () => {
          state.selected = Number(btn.getAttribute("data-i"));
          overlay.querySelectorAll(".la-opt").forEach(b => b.classList.remove("picked"));
          btn.classList.add("picked");
        };
      });
    }

    const nextBtn = document.getElementById("la-next-q");
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (state.idx + 1 < state.questions.length) { state.idx++; startRound(); }
        else {
          stopAll();
          callLobby("logic_leave");
          overlay.innerHTML = `
            <div class="la-top">
              <button class="la-btn" id="la-fin-exit">← Asosiy</button>
              <h2 class="la-title">🏁 O‘yin yakunlandi</h2>
              <div style="width:62px;"></div>
            </div>
            <div class="la-q-card" style="margin-top:40px;padding:30px 16px;">
              <div style="font-size:48px;margin-bottom:10px;">🏆</div>
              <div style="font-size:22px;font-weight:900;">Natijangiz: ${state.score} / ${state.questions.length}</div>
            </div>
            <button class="la-primary" id="la-replay">🔄 Yangi stolga qo‘shilish</button>
          `;
          document.getElementById("la-fin-exit").onclick = () => overlay.classList.remove("open");
          document.getElementById("la-replay").onclick = openLogicArena;
        }
      };
    }
  }

  function startRound() {
    if (state.timer) { clearInterval(state.timer); state.timer = null; }
    state.selected = -1;
    state.phase = "reading";
    renderArena();
    const qObj = state.questions[state.idx];
    sfxGong();
    speakText(`${state.idx + 1}-savol. ${qObj.q} Muhokama uchun bir daqiqa vaqt ketdi.`, startDiscussionPhase);
  }

  async function startDiscussionPhase() {
    state.phase = "discuss"; state.sec = 60;
    await openVoiceChat();
    renderArena();
    state.timer = setInterval(() => {
      state.sec--;
      const el = document.getElementById("la-t-num");
      if (el) el.textContent = state.sec + "s";
      if (state.sec <= 5 && state.sec > 0) sfxTick();
      if (state.sec <= 0) { clearInterval(state.timer); state.timer = null; closeVoiceChat(); sfxGong(); startAnswerPhase(); }
    }, 1000);
  }

  function startAnswerPhase() {
    state.phase = "answer"; state.sec = 15;
    renderArena();
    state.timer = setInterval(() => {
      state.sec--;
      const el = document.getElementById("la-t-num");
      if (el) el.textContent = state.sec + "s";
      if (state.sec <= 5 && state.sec > 0) sfxTick();
      if (state.sec <= 0) { clearInterval(state.timer); state.timer = null; showResultPhase(); }
    }, 1000);
  }

  function showResultPhase() {
    state.phase = "result";
    const qObj = state.questions[state.idx];
    if (state.selected === qObj.ans) { state.score++; sfxCorrect(); } else { sfxWrong(); }
    renderArena();
    speakText(`Vaqt tugadi! To‘g‘ri javob: ${qObj.opts[qObj.ans]}. ${qObj.exp}`);
  }

  async function openLogicArena() {
    stopAll();
    overlay.classList.add("open");
    state.phase = "waiting";
    state.players = [{ id: myId, name: myName }];
    state.idx = 0; state.score = 0;
    renderArena();

    const sync = async (act) => {
      const room = await callLobby(act);
      if (!room) return;
      state.players = room.players || [];
      if (room.status === "playing" && state.phase === "waiting" && state.players.length >= MAX_PLAYERS) {
        clearInterval(state.pollTimer); state.pollTimer = null;
        const bank = window.LOGIC_QUESTIONS_BANK || [];
        state.questions = (room.qIds || []).map(id => bank.find(q => q.id === id)).filter(Boolean);
        if (state.questions.length === 0) state.questions = bank.slice(0, 10);
        startRound();
      } else if (state.phase === "waiting") {
        renderArena();
      }
    };

    await sync("logic_join");
    state.pollTimer = setInterval(() => sync("logic_status"), 3000);
  }

  window.openLogicArena = openLogicArena;

  function injectHomeCard() {
    if (document.getElementById("la-home-card")) return;
    const allEls = Array.from(document.querySelectorAll("div, button, a, h2, h3, span, p"));
    const imtihonTitle = allEls.find(el => el.children.length === 0 && /^Imtihonlar$/i.test((el.textContent || "").trim()));
    const testlarTitle = allEls.find(el => el.children.length === 0 && /^Testlar$/i.test((el.textContent || "").trim()));
    if (!imtihonTitle || !testlarTitle) return;

    let imtihonCard = imtihonTitle;
    while (imtihonCard.parentElement && !imtihonCard.parentElement.contains(testlarTitle)) {
      imtihonCard = imtihonCard.parentElement;
    }
    const gridContainer = imtihonCard.parentElement;
    if (!gridContainer) return;

    const card = document.createElement("div");
    card.id = "la-home-card";
    card.className = imtihonCard.className || "";
    card.style.cssText = "grid-column: 1 / -1; cursor: pointer; padding: 16px; border-radius: 18px; background: var(--secondary-bg, #1c1d21); border: 1px solid var(--border-color, rgba(255,255,255,0.1)); display: flex; flex-direction: column; gap: 8px; box-sizing: border-box;";
    card.innerHTML = `
      <div style="width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,#8b5cf6,#6366f1);display:flex;align-items:center;justify-content:center;font-size:22px;">🧠</div>
      <div style="font-size:16px;font-weight:800;color:var(--text-color,#fff);">Mantiqiy savollar</div>
      <div style="font-size:12px;color:var(--hint-color,#9ca3af);line-height:1.35;">6 ta real o‘yinchi, 200 ta savol va 1 daqiqa ovozli muhokama</div>
    `;
    card.onclick = openLogicArena;
    gridContainer.appendChild(card);
  }

  setInterval(injectHomeCard, 500);
})();
