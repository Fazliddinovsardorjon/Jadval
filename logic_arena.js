(function initLogicArena() {
  const ROUND_SIZE = 10;
  const STORAGE_KEY = "edvix_logic_seen_v2";

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickFreshRound() {
    const bank = Array.isArray(window.LOGIC_QUESTIONS_BANK) ? window.LOGIC_QUESTIONS_BANK : [];
    if (bank.length === 0) {
      return [{ id: 0, q: "Savollar bazasi (logic_questions.js) yuklanmadi!", opts: ["Qayta yuklash", "-", "-", "-"], ans: 0, exp: "index.html da logic_questions.js ulanganini tekshiring." }];
    }

    let seen = [];
    try {
      seen = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(seen)) seen = [];
    } catch (e) { seen = []; }

    let unseen = bank.filter(q => !seen.includes(q.id));
    if (unseen.length < ROUND_SIZE) {
      seen = [];
      unseen = bank.slice();
    }

    const picked = shuffle(unseen).slice(0, ROUND_SIZE);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seen.concat(picked.map(q => q.id))));
    } catch (e) {}
    return picked;
  }

  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playTone(freq, duration, type = "sine", vol = 0.25, delay = 0) {
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration);
    } catch (e) {}
  }

  function sfxGong() {
    playTone(220, 1.2, "triangle", 0.35, 0);
    playTone(440, 1.0, "sine", 0.2, 0.05);
    playTone(660, 0.8, "sine", 0.12, 0.1);
  }
  function sfxTick() { playTone(880, 0.08, "square", 0.1, 0); }
  function sfxCorrect() {
    playTone(523.25, 0.2, "sine", 0.25, 0);
    playTone(659.25, 0.2, "sine", 0.25, 0.15);
    playTone(783.99, 0.4, "sine", 0.25, 0.3);
  }
  function sfxWrong() {
    playTone(250, 0.25, "sawtooth", 0.18, 0);
    playTone(180, 0.4, "sawtooth", 0.18, 0.22);
  }

  function speakText(text, onDone) {
    try {
      if (!("speechSynthesis" in window)) {
        if (onDone) setTimeout(onDone, 1200);
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const bestVoice =
        voices.find(v => /^uz/i.test(v.lang)) ||
        voices.find(v => /^tr/i.test(v.lang)) ||
        voices.find(v => /^ru/i.test(v.lang)) ||
        voices[0];
      if (bestVoice) u.voice = bestVoice;
      u.lang = bestVoice ? bestVoice.lang : "uz-UZ";
      u.rate = 0.94;
      u.pitch = 1.0;

      let called = false;
      const finish = () => { if (!called) { called = true; if (onDone) onDone(); } };
      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
      setTimeout(finish, Math.max(3000, text.length * 85));
    } catch (e) {
      if (onDone) setTimeout(onDone, 1200);
    }
  }

  let micStream = null;
  async function openVoiceChat() {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      return true;
    } catch (e) { return false; }
  }
  function closeVoiceChat() {
    if (micStream) {
      micStream.getTracks().forEach(t => t.stop());
      micStream = null;
    }
  }

  const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
  const myName = tgUser?.first_name ? tgUser.first_name.slice(0, 10) : "Siz";

  const PLAYERS = [
    { name: myName, isMe: true, avatar: "👤" },
    { name: "Aziz", isMe: false, avatar: "🧑‍🎓" },
    { name: "Madina", isMe: false, avatar: "👩‍💻" },
    { name: "Jasur", isMe: false, avatar: "🧑‍💼" },
    { name: "Dilnoza", isMe: false, avatar: "👩‍🎓" },
    { name: "Sardor", isMe: false, avatar: "🧠" }
  ];

  let state = { questions: [], idx: 0, score: 0, phase: "idle", sec: 60, selected: -1, timer: null };

  const style = document.createElement("style");
  style.textContent = `
    #la-overlay {
      position: fixed; inset: 0; z-index: 9994;
      background: radial-gradient(circle at top, #182236 0%, #0d1117 100%);
      color: #ffffff; display: none; flex-direction: column;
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
    .la-timer-big { font-size: 34px; font-weight: 900; font-variant-numeric: tabular-nums; line-height: 1; }
    .la-phase-lbl { font-size: 11px; font-weight: 700; color: #cbd5e1; margin-top: 6px; }
    .la-seat { position: absolute; width: 58px; text-align: center; transform: translate(-50%, -50%); }
    .la-avatar {
      width: 44px; height: 44px; border-radius: 50%; margin: 0 auto 3px;
      background: #1f2937; border: 2px solid rgba(255,255,255,0.25);
      display: flex; align-items: center; justify-content: center; font-size: 20px; transition: all 0.25s;
    }
    .la-seat.speaking .la-avatar { border-color: #22c55e; box-shadow: 0 0 14px #22c55e; transform: scale(1.08); }
    .la-seat-name { font-size: 11px; font-weight: 700; color: #e2e8f0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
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

  function clearAllTimers() {
    if (state.timer) { clearInterval(state.timer); state.timer = null; }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    closeVoiceChat();
  }

  function renderArena() {
    const qObj = state.questions[state.idx];
    const seatCoords = [[50, 92], [11, 70], [11, 30], [50, 8], [89, 30], [89, 70]];

    let tableClass = "";
    let tableMain = "🎙️";
    let tableSub = "Savol o‘qilmoqda...";
    if (state.phase === "discuss") {
      tableClass = "discuss";
      tableMain = state.sec + "s";
      tableSub = "🎙️ Muhokama (Ovozli chat ochiq)";
    } else if (state.phase === "answer") {
      tableClass = "answer";
      tableMain = state.sec + "s";
      tableSub = "⏱ Javob belgilang!";
    } else if (state.phase === "result") {
      tableMain = "✅";
      tableSub = "To‘g‘ri javob e’lon qilindi";
    }

    overlay.innerHTML = `
      <div class="la-top">
        <button class="la-btn" id="la-exit">← Chiqish</button>
        <h2 class="la-title">🧠 Mantiqiy savollar (${state.idx + 1}/${state.questions.length})</h2>
        <span class="la-btn">🏆 ${state.score}</span>
      </div>
      <div class="la-arena">
        <div class="la-table ${tableClass}">
          <div class="la-timer-big" id="la-t-num">${tableMain}</div>
          <div class="la-phase-lbl" id="la-t-sub">${tableSub}</div>
        </div>
        ${PLAYERS.map((p, i) => `
          <div class="la-seat ${state.phase === "discuss" ? "speaking" : ""}" style="left:${seatCoords[i][0]}%;top:${seatCoords[i][1]}%;">
            <div class="la-avatar">${p.avatar}</div>
            <div class="la-seat-name">${p.name}</div>
          </div>
        `).join("")}
      </div>
      <div class="la-voice-bar ${state.phase === "discuss" ? "open" : "closed"}">
        ${state.phase === "discuss"
          ? "🟢 Ovozli chat HAMMA UCHUN OCHIQ — 1 daqiqa muhokama qiling!"
          : state.phase === "reading"
            ? "🔊 Boshlovchi savolni ovozli o‘qib eshittirmoqda..."
            : "🔴 Ovozli chat HAMMA UCHUN YOPILDI"
        }
      </div>
      <div class="la-q-card">${state.idx + 1}-savol: ${qObj.q}</div>
      ${state.phase === "answer" || state.phase === "result" ? `
        <div id="la-opts">
          ${qObj.opts.map((o, i) => {
            let cls = "";
            if (state.phase === "answer" && state.selected === i) cls = "picked";
            if (state.phase === "result") {
              if (i === qObj.ans) cls = "correct";
              else if (state.selected === i) cls = "wrong";
            }
            return `<button class="la-opt ${cls}" data-i="${i}" ${state.phase === "result" ? "disabled" : ""}>
              ${String.fromCharCode(65 + i)}) ${o}
            </button>`;
          }).join("")}
        </div>
      ` : ""}
      ${state.phase === "result" ? `
        <div class="la-q-card" style="font-size:13px;font-weight:600;border-color:#22c55e;">
          💡 Izoh: ${qObj.exp}
        </div>
        <button class="la-primary" id="la-next-q">
          ${state.idx + 1 < state.questions.length ? "Keyingi savol →" : "O‘yinni yakunlash 🏁"}
        </button>
      ` : ""}
    `;

    document.getElementById("la-exit").onclick = () => {
      clearAllTimers();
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
        if (state.idx + 1 < state.questions.length) {
          state.idx++;
          startRound();
        } else {
          clearAllTimers();
          overlay.innerHTML = `
            <div class="la-top">
              <button class="la-btn" id="la-fin-exit">← Asosiy</button>
              <h2 class="la-title">🏁 O‘yin yakunlandi</h2>
              <div style="width:62px;"></div>
            </div>
            <div class="la-q-card" style="margin-top:40px;padding:30px 16px;">
              <div style="font-size:48px;margin-bottom:10px;">🏆</div>
              <div style="font-size:22px;font-weight:900;">Natijangiz: ${state.score} / ${state.questions.length}</div>
              <div style="font-size:13px;color:#cbd5e1;margin-top:8px;">Keyingi o‘yinda mutlaqo yangi 10 ta savol tushadi!</div>
            </div>
            <button class="la-primary" id="la-replay">🔄 Yangi 10 ta savol bilan o‘ynash</button>
          `;
          document.getElementById("la-fin-exit").onclick = () => overlay.classList.remove("open");
          document.getElementById("la-replay").onclick = openLogicArena;
        }
      };
    }
  }

  function startRound() {
    clearAllTimers();
    state.selected = -1;
    state.phase = "reading";
    renderArena();
    const qObj = state.questions[state.idx];
    sfxGong();
    speakText(`${state.idx + 1}-savol. ${qObj.q} Muhokama uchun bir daqiqa vaqt ketdi.`, () => {
      startDiscussionPhase();
    });
  }

  async function startDiscussionPhase() {
    state.phase = "discuss";
    state.sec = 60;
    await openVoiceChat();
    renderArena();
    state.timer = setInterval(() => {
      state.sec--;
      const el = document.getElementById("la-t-num");
      if (el) el.textContent = state.sec + "s";
      if (state.sec <= 5 && state.sec > 0) sfxTick();
      if (state.sec <= 0) {
        clearInterval(state.timer);
        state.timer = null;
        closeVoiceChat();
        sfxGong();
        startAnswerPhase();
      }
    }, 1000);
  }

  function startAnswerPhase() {
    state.phase = "answer";
    state.sec = 15;
    renderArena();
    state.timer = setInterval(() => {
      state.sec--;
      const el = document.getElementById("la-t-num");
      if (el) el.textContent = state.sec + "s";
      if (state.sec <= 5 && state.sec > 0) sfxTick();
      if (state.sec <= 0) {
        clearInterval(state.timer);
        state.timer = null;
        showResultPhase();
      }
    }, 1000);
  }

  function showResultPhase() {
    state.phase = "result";
    const qObj = state.questions[state.idx];
    if (state.selected === qObj.ans) {
      state.score++;
      sfxCorrect();
    } else {
      sfxWrong();
    }
    renderArena();
    speakText(`Vaqt tugadi! To‘g‘ri javob: ${qObj.opts[qObj.ans]}. ${qObj.exp}`);
  }

  function openLogicArena() {
    overlay.classList.add("open");
    state.questions = pickFreshRound();
    state.idx = 0;
    state.score = 0;
    startRound();
  }

  window.openLogicArena = openLogicArena;

    function injectHomeCard() {
    if (document.getElementById("la-home-card")) return;

    const allEls = Array.from(document.querySelectorAll("div, button, a, h2, h3, span, p"));
    const imtihonTitle = allEls.find(el => el.children.length === 0 && /^Imtihonlar$/i.test((el.textContent || "").trim()));
    const testlarTitle = allEls.find(el => el.children.length === 0 && /^Testlar$/i.test((el.textContent || "").trim()));
    if (!imtihonTitle || !testlarTitle) return;

    // "Imtihonlar" va "Testlar" kartalarining umumiy ota konteynerini (grid) topamiz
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
      <div style="font-size:12px;color:var(--hint-color,#9ca3af);line-height:1.35;">200 ta savol, yumaloq stol va 1 daqiqa ovozli muhokama</div>
    `;
    card.onclick = openLogicArena;
    gridContainer.appendChild(card);
  }

  setInterval(injectHomeCard, 500);
})();
