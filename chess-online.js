(function initEdvixChessPro() {
  const tg = window.Telegram && window.Telegram.WebApp;
  const user = tg?.initDataUnsafe?.user;
  const myName = user ? [user.first_name, user.last_name].filter(Boolean).join(" ") : "O‘yinchi";

  const LOBBY_PREFIX = "edvix-chess-auto-slot-";
  const MAX_SLOTS = 8;

  const PIECES = {
    wp: "♙", wr: "♖", wn: "♘", wb: "♗", wq: "♕", wk: "♔",
    bp: "♟", br: "♜", bn: "♞", bb: "♝", bq: "♛", bk: "♚"
  };

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  const style = document.createElement("style");
  style.textContent = `
    #edvix-chess-home-card {
      background: #171b24;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 18px;
      padding: 16px;
      margin-top: 12px;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 14px;
      cursor: pointer;
      user-select: none;
    }
    #edvix-chess-home-card:active {
      transform: scale(0.99);
      background: #1c212c;
    }
    .ech-icon {
      width: 46px; height: 46px; border-radius: 14px;
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      display: flex; align-items: center; justify-content: center;
      font-size: 24px; flex-shrink: 0;
    }
    .ech-title { font-size: 17px; font-weight: 800; color: #fff; line-height: 1.25; }
    .ech-sub { font-size: 13px; color: #9ca3af; margin-top: 3px; line-height: 1.35; }

    #edvix-chess-modal {
      position: fixed; inset: 0; background: #0f1218; z-index: 2147483647;
      display: none; flex-direction: column; color: #fff; font-family: inherit;
    }
    #edvix-chess-modal.open { display: flex; }
    .ec-head {
      display: flex; align-items: center; justify-content: space-between;
      padding: 12px 16px; background: #171b24; border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .ec-title { font-size: 16px; font-weight: 800; }
    .ec-close {
      background: rgba(255,255,255,0.1); border: none; color: #fff;
      border-radius: 10px; padding: 6px 12px; font-weight: 700; cursor: pointer;
    }
    .ec-body {
      flex: 1; overflow-y: auto; padding: 14px; max-width: 480px; width: 100%; margin: 0 auto;
      box-sizing: border-box;
    }
    .ec-card {
      background: #171b24; border: 1px solid rgba(255,255,255,0.08);
      border-radius: 16px; padding: 16px; margin-bottom: 12px;
    }
    .ec-btn {
      width: 100%; border: none; border-radius: 12px; padding: 13px;
      font-size: 15px; font-weight: 800; cursor: pointer; margin-top: 8px;
    }
    .ec-btn-primary { background: #2b8cee; color: #fff; }
    .ec-btn-green { background: #16a34a; color: #fff; }
    .ec-btn-sec { background: rgba(255,255,255,0.1); color: #fff; }
    .ec-btn-danger { background: rgba(239,68,68,0.2); color: #f87171; border: 1px solid rgba(239,68,68,0.35); }
    .ec-status {
      text-align: center; font-size: 14px; font-weight: 700;
      padding: 10px; border-radius: 12px; background: #1c212c; margin-bottom: 8px;
    }
    .ec-player-bar {
      display: flex; align-items: center; justify-content: space-between;
      background: #171b24; border: 1px solid rgba(255,255,255,0.08);
      border-radius: 12px; padding: 8px 12px; margin: 6px 0;
    }
    .ec-clock {
      font-family: monospace; font-size: 18px; font-weight: 900;
      padding: 4px 10px; border-radius: 8px; background: #0f1218; color: #9ca3af;
    }
    .ec-clock.active { background: #2b8cee; color: #fff; }
    .ec-clock.low { background: #dc2626; color: #fff; }
    .ec-time-opts { display: flex; gap: 8px; margin-top: 8px; }
    .ec-time-opt {
      flex: 1; padding: 10px 6px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
      background: #0f1218; color: #cbd5e1; font-weight: 800; font-size: 13px; cursor: pointer;
    }
    .ec-time-opt.active { background: #2b8cee; color: #fff; border-color: #2b8cee; }

    .ec-board {
      display: grid;
      grid-template-columns: repeat(8, 1fr);
      grid-template-rows: repeat(8, 1fr);
      width: 100%;
      aspect-ratio: 1 / 1;
      border-radius: 12px;
      overflow: hidden;
      border: 2px solid rgba(255,255,255,0.18);
      user-select: none;
      box-sizing: border-box;
    }
    .ec-sq {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      margin: 0;
      line-height: 1;
      overflow: hidden;
      cursor: pointer;
      position: relative;
      box-sizing: border-box;
    }
    .ec-light { background: #e2e8f0; }
    .ec-dark { background: #64748b; }

    .ec-piece {
      font-size: clamp(24px, 7.8vw, 38px);
      line-height: 1;
      display: inline-block;
      pointer-events: none;
    }
    .ec-piece-w {
      color: #ffffff;
      -webkit-text-stroke: 1.25px #0f172a;
      text-shadow: 0 2px 4px rgba(15, 23, 42, 0.7);
      filter: drop-shadow(0 1px 2px rgba(0,0,0,0.45));
    }
    .ec-piece-b {
      color: #0f172a;
      text-shadow: 0 1px 1px rgba(255, 255, 255, 0.25);
    }

    .ec-sq.selected { background: #facc15 !important; }
    .ec-sq.last-move { box-shadow: inset 0 0 0 3px rgba(37, 99, 235, 0.85); }
    .ec-sq.hint::after {
      content: ""; width: 28%; height: 28%; border-radius: 50%;
      background: rgba(22, 163, 74, 0.88); position: absolute;
      box-shadow: 0 0 0 2px rgba(255,255,255,0.6);
    }
    .ec-row { display: flex; gap: 8px; }
    .ec-row > button { flex: 1; }
    .ec-spinner {
      width: 38px; height: 38px; border: 4px solid rgba(255,255,255,0.15);
      border-top-color: #2b8cee; border-radius: 50%; margin: 14px auto;
      animation: ecSpin 0.9s linear infinite;
    }
    @keyframes ecSpin { to { transform: rotate(360deg); } }
  `;
  document.head.appendChild(style);

  const modal = document.createElement("div");
  modal.id = "edvix-chess-modal";
  modal.innerHTML = `
    <div class="ec-head">
      <div class="ec-title">♟️ Shaxmat</div>
      <button class="ec-close" id="ec-close">✕ Yopish</button>
    </div>
    <div class="ec-body" id="ec-body"></div>
  `;
  document.body.appendChild(modal);

  function injectHomeCard() {
    if (document.getElementById("edvix-chess-home-card")) return;

    const allEls = document.querySelectorAll("div, button, a, section, article");
    for (const el of allEls) {
      if (!el.offsetParent) continue;
      if (el.closest("#edvix-chess-modal") || el.closest("#edvix-chess-home-card")) continue;
      const t = (el.textContent || "").toLowerCase();
      if (t.includes("mantiqiy savollar") && t.includes("200 ta savol") && t.length < 260) {
        let card = el;
        while (card.parentElement && card.parentElement !== document.body) {
          const pText = (card.parentElement.textContent || "").toLowerCase();
          if (pText.includes("testlar") && pText.includes("imtihonlar")) break;
          if ((card.parentElement.textContent || "").length > 320) break;
          card = card.parentElement;
        }
        if (!card || !card.parentElement) continue;

        const chessCard = document.createElement("div");
        chessCard.id = "edvix-chess-home-card";
        chessCard.innerHTML = `
          <div class="ech-icon">♟️</div>
          <div>
            <div class="ech-title">Shaxmat</div>
            <div class="ech-sub">Online 1 vs 1, vaqtli o‘yin va eng kuchli AI bot</div>
          </div>
        `;
        chessCard.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          openChessModal();
        };

        card.parentElement.insertBefore(chessCard, card.nextSibling);
        break;
      }
    }
  }
  setInterval(injectHomeCard, 500);
  injectHomeCard();

  const PIECE_VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
  const PST = {
    p: [[0,0,0,0,0,0,0,0],[50,50,50,50,50,50,50,50],[10,10,20,30,30,20,10,10],[5,5,10,27,27,10,5,5],[0,0,0,24,24,0,0,0],[5,-5,-10,0,0,-10,-5,5],[5,10,10,-20,-20,10,10,5],[0,0,0,0,0,0,0,0]],
    n: [[-50,-40,-30,-30,-30,-30,-40,-50],[-40,-20,0,0,0,0,-20,-40],[-30,0,10,15,15,10,0,-30],[-30,5,15,20,20,15,5,-30],[-30,0,15,20,20,15,0,-30],[-30,5,10,15,15,10,5,-30],[-40,-20,0,5,5,0,-20,-40],[-50,-40,-30,-30,-30,-30,-40,-50]],
    b: [[-20,-10,-10,-10,-10,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,10,10,5,0,-10],[-10,5,5,10,10,5,5,-10],[-10,0,10,10,10,10,0,-10],[-10,10,10,10,10,10,10,-10],[-10,5,0,0,0,0,5,-10],[-20,-10,-10,-10,-10,-10,-10,-20]],
    r: [[0,0,0,0,0,0,0,0],[5,10,10,10,10,10,10,5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[0,0,0,5,5,0,0,0]],
    q: [[-20,-10,-10,-5,-5,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,5,5,5,0,-10],[-5,0,5,5,5,5,0,-5],[0,0,5,5,5,5,0,-5],[-10,5,5,5,5,5,0,-10],[-10,0,5,0,0,0,0,-10],[-20,-10,-10,-5,-5,-10,-10,-20]],
    k: [[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-20,-30,-30,-40,-40,-30,-30,-20],[-10,-20,-20,-20,-20,-20,-20,-10],[20,20,0,0,0,0,20,20],[20,30,10,0,0,10,30,20]]
  };

  function evaluateBoard(g) {
    if (g.in_checkmate()) return g.turn() === "w" ? -99999 : 99999;
    if (g.in_draw() || g.in_stalemate()) return 0;
    const board = g.board();
    let total = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p) continue;
        const base = PIECE_VAL[p.type];
        const pos = p.color === "w" ? PST[p.type][r][c] : PST[p.type][7 - r][c];
        total += p.color === "w" ? (base + pos) : -(base + pos);
      }
    }
    return total;
  }

  function orderMoves(moves) {
    return moves.sort((a, b) => {
      const scoreA = (a.captured ? PIECE_VAL[a.captured] * 10 - PIECE_VAL[a.piece] : 0) + (a.promotion ? 800 : 0);
      const scoreB = (b.captured ? PIECE_VAL[b.captured] * 10 - PIECE_VAL[b.piece] : 0) + (b.promotion ? 800 : 0);
      return scoreB - scoreA;
    });
  }

  function minimax(g, depth, alpha, beta, isMax) {
    if (depth === 0 || g.game_over()) return evaluateBoard(g);
    const moves = orderMoves(g.moves({ verbose: true }));
    if (isMax) {
      let best = -Infinity;
      for (const m of moves) {
        g.move(m);
        const val = minimax(g, depth - 1, alpha, beta, false);
        g.undo();
        if (val > best) best = val;
        if (best > alpha) alpha = best;
        if (beta <= alpha) break;
      }
      return best;
    } else {
      let best = Infinity;
      for (const m of moves) {
        g.move(m);
        const val = minimax(g, depth - 1, alpha, beta, true);
        g.undo();
        if (val < best) best = val;
        if (best < beta) beta = best;
        if (beta <= alpha) break;
      }
      return best;
    }
  }

  function getBestBotMove(g) {
    const moves = orderMoves(g.moves({ verbose: true }));
    if (!moves.length) return null;
    let bestVal = Infinity;
    let bestMove = moves[0];
    const depth = moves.length > 35 ? 2 : 3;
    for (const m of moves) {
      g.move(m);
      const val = minimax(g, depth - 1, -Infinity, Infinity, true);
      g.undo();
      if (val < bestVal) {
        bestVal = val;
        bestMove = m;
      }
    }
    return bestMove;
  }

  let mode = "";
  let peer = null;
  let conn = null;
  let game = null;
  let myColor = "w";
  let oppName = "Raqib";
  let selectedSq = null;
  let lastMove = null;
  let gameOverText = "";
  let inActiveMatch = false;
  let searchingCancelled = false;

  let selectedTimeSec = 300;
  let whiteTime = 300;
  let blackTime = 300;
  let clockInterval = null;

  function stopClock() {
    if (clockInterval) {
      clearInterval(clockInterval);
      clockInterval = null;
    }
  }

  function startClock() {
    stopClock();
    clockInterval = setInterval(() => {
      if (!game || gameOverText || !modal.classList.contains("open")) {
        stopClock();
        return;
      }
      if (game.turn() === "w") {
        whiteTime = Math.max(0, whiteTime - 1);
        if (whiteTime === 0) {
          gameOverText = "⏱️ Oqlarning vaqti tugadi! Qoralar g‘olib!";
          stopClock();
          renderGame();
          return;
        }
      } else {
        blackTime = Math.max(0, blackTime - 1);
        if (blackTime === 0) {
          gameOverText = "⏱️ Qoralarning vaqti tugadi! Oqlar g‘olib!";
          stopClock();
          renderGame();
          return;
        }
      }
      updateClockUI();
    }, 1000);
  }

  function updateClockUI() {
    const oppClock = document.getElementById("ec-opp-clock");
    const myClock = document.getElementById("ec-my-clock");
    if (!oppClock || !myClock || !game) return;
    const mySec = myColor === "w" ? whiteTime : blackTime;
    const oppSec = myColor === "w" ? blackTime : whiteTime;
    myClock.textContent = fmtTime(mySec);
    oppClock.textContent = fmtTime(oppSec);

    const isMyTurn = game.turn() === myColor && !gameOverText;
    myClock.className = "ec-clock" + (mySec <= 30 ? " low" : isMyTurn ? " active" : "");
    oppClock.className = "ec-clock" + (oppSec <= 30 ? " low" : !isMyTurn && !gameOverText ? " active" : "");
  }

  function resetClocks(sec) {
    whiteTime = sec;
    blackTime = sec;
    startClock();
  }

  function cleanupNetwork() {
    stopClock();
    searchingCancelled = true;
    inActiveMatch = false;
    try { conn?.close(); } catch (_) {}
    try { peer?.destroy(); } catch (_) {}
    conn = null;
    peer = null;
    selectedSq = null;
    lastMove = null;
    gameOverText = "";
  }

  modal.querySelector("#ec-close").onclick = () => {
    cleanupNetwork();
    modal.classList.remove("open");
  };

  async function openChessModal() {
    modal.classList.add("open");
    const body = document.getElementById("ec-body");
    body.innerHTML = `<div class="ec-card" style="text-align:center;"><div class="ec-spinner"></div>Shaxmat yuklanmoqda...</div>`;
    try {
      await Promise.all([
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js"),
        loadScript("https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js")
      ]);
      renderMenu();
    } catch (_) {
      body.innerHTML = `<div class="ec-card">Internet aloqasini tekshiring va qayta urinib ko‘ring.</div>`;
    }
  }

  function renderMenu() {
    cleanupNetwork();
    const body = document.getElementById("ec-body");
    body.innerHTML = `
      <div class="ec-card">
        <div style="font-size:15px;font-weight:800;">⏱️ O‘yin vaqtini tanlang</div>
        <div class="ec-time-opts">
          <button class="ec-time-opt ${selectedTimeSec === 180 ? "active" : ""}" data-sec="180">3 daq</button>
          <button class="ec-time-opt ${selectedTimeSec === 300 ? "active" : ""}" data-sec="300">5 daq</button>
          <button class="ec-time-opt ${selectedTimeSec === 600 ? "active" : ""}" data-sec="600">10 daq</button>
        </div>
      </div>
      <div class="ec-card">
        <div style="font-size:17px;font-weight:800;margin-bottom:6px;">🌐 Online o‘ynash</div>
        <div style="font-size:13px;color:#9ca3af;">Hozir online turgan boshqa foydalanuvchi bilan avtomatik ulanasiz va jonli o‘yin boshlanadi.</div>
        <button class="ec-btn ec-btn-green" id="ec-play-online">⚡ Online o‘ynash</button>
      </div>
      <div class="ec-card">
        <div style="font-size:17px;font-weight:800;margin-bottom:6px;">🤖 Bot bilan o‘ynash</div>
        <div style="font-size:13px;color:#9ca3af;">Eng kuchli sun’iy intellekt (Grossmeyster darajasidagi taktika) ga qarshi kuch sinashing.</div>
        <button class="ec-btn ec-btn-primary" id="ec-play-bot">🤖 Bot bilan o‘ynash</button>
      </div>
    `;

    body.querySelectorAll(".ec-time-opt").forEach(btn => {
      btn.onclick = () => {
        selectedTimeSec = Number(btn.dataset.sec);
        body.querySelectorAll(".ec-time-opt").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      };
    });

    body.querySelector("#ec-play-online").onclick = startAutoMatchmaking;
    body.querySelector("#ec-play-bot").onclick = startBotGame;
  }

  function startBotGame() {
    cleanupNetwork();
    mode = "bot";
    myColor = "w";
    oppName = "EDVIX AI Bot (Kuchli)";
    game = new Chess();
    resetClocks(selectedTimeSec);
    renderGame();
  }

  function startAutoMatchmaking() {
    cleanupNetwork();
    searchingCancelled = false;
    mode = "online";
    const body = document.getElementById("ec-body");
    body.innerHTML = `
      <div class="ec-card" style="text-align:center;">
        <div class="ec-spinner"></div>
        <div style="font-size:16px;font-weight:800;">Raqib qidirilmoqda...</div>
        <div style="font-size:13px;color:#9ca3af;margin-top:6px;">Boshqa foydalanuvchi «Online o‘ynash» ni bosishi bilan o‘yin darhol boshlanadi.</div>
        <button class="ec-btn ec-btn-danger" id="ec-cancel-search" style="margin-top:16px;">Bekor qilish</button>
      </div>
    `;
    body.querySelector("#ec-cancel-search").onclick = renderMenu;
    trySlot(1);
  }

  function trySlot(slotNum) {
    if (searchingCancelled) return;
    if (slotNum > MAX_SLOTS) {
      setTimeout(() => trySlot(1), 1500);
      return;
    }

    const slotId = LOBBY_PREFIX + slotNum;
    const hostPeer = new Peer(slotId);

    hostPeer.on("open", () => {
      if (searchingCancelled) { hostPeer.destroy(); return; }
      peer = hostPeer;
      myColor = "w";

      peer.on("connection", (incoming) => {
        if (inActiveMatch) {
          incoming.on("open", () => {
            incoming.send({ type: "busy" });
            setTimeout(() => incoming.close(), 200);
          });
          return;
        }
        inActiveMatch = true;
        conn = incoming;
        setupOnlineConn(true);
      });
    });

    hostPeer.on("error", (err) => {
      hostPeer.destroy();
      if (searchingCancelled) return;
      if (err.type === "unavailable-id") {
        connectAsGuest(slotId, slotNum);
      } else {
        setTimeout(() => trySlot(slotNum + 1), 600);
      }
    });
  }

  function connectAsGuest(slotId, slotNum) {
    if (searchingCancelled) return;
    const guestPeer = new Peer();
    let settled = false;

    const timer = setTimeout(() => {
      if (!settled && !searchingCancelled) {
        settled = true;
        guestPeer.destroy();
        trySlot(slotNum + 1);
      }
    }, 3500);

    guestPeer.on("open", () => {
      if (searchingCancelled) { guestPeer.destroy(); return; }
      const c = guestPeer.connect(slotId, { reliable: true });
      c.on("data", (data) => {
        if (data.type === "busy" && !settled) {
          settled = true;
          clearTimeout(timer);
          c.close();
          guestPeer.destroy();
          trySlot(slotNum + 1);
        } else if (data.type === "start" && !settled) {
          settled = true;
          clearTimeout(timer);
          peer = guestPeer;
          conn = c;
          myColor = "b";
          oppName = data.name || "Raqib";
          selectedTimeSec = data.timeSec || 300;
          inActiveMatch = true;
          game = new Chess();
          selectedSq = null;
          lastMove = null;
          gameOverText = "";
          resetClocks(selectedTimeSec);
          conn.send({ type: "hello", name: myName });
          bindOnlineEvents();
          renderGame();
        }
      });
      c.on("error", () => {
        if (!settled && !searchingCancelled) {
          settled = true;
          clearTimeout(timer);
          guestPeer.destroy();
          trySlot(slotNum + 1);
        }
      });
    });

    guestPeer.on("error", () => {
      if (!settled && !searchingCancelled) {
        settled = true;
        clearTimeout(timer);
        guestPeer.destroy();
        trySlot(slotNum + 1);
      }
    });
  }

  function setupOnlineConn(isHost) {
    conn.on("open", () => {
      game = new Chess();
      selectedSq = null;
      lastMove = null;
      gameOverText = "";
      resetClocks(selectedTimeSec);
      if (isHost) conn.send({ type: "start", name: myName, timeSec: selectedTimeSec });
      bindOnlineEvents();
      renderGame();
    });
  }

  function bindOnlineEvents() {
    conn.on("data", (data) => {
      if (data.type === "hello") {
        oppName = data.name || "Raqib";
        renderGame();
      } else if (data.type === "move") {
        const mv = game.move({ from: data.from, to: data.to, promotion: "q" });
        if (mv) {
          if (typeof data.wTime === "number") whiteTime = data.wTime;
          if (typeof data.bTime === "number") blackTime = data.bTime;
          lastMove = { from: data.from, to: data.to };
          selectedSq = null;
          checkGameEnd();
          renderGame();
        }
      } else if (data.type === "resign") {
        gameOverText = `🏆 ${oppName} taslim bo‘ldi! Siz g‘olibsiz!`;
        stopClock();
        renderGame();
      } else if (data.type === "rematch") {
        game = new Chess();
        selectedSq = null;
        lastMove = null;
        gameOverText = "";
        resetClocks(selectedTimeSec);
        renderGame();
      }
    });

    conn.on("close", () => {
      if (!gameOverText) {
        gameOverText = "⚠️ Raqib o‘yindan chiqib ketdi.";
        stopClock();
        renderGame();
      }
    });
  }

  function checkGameEnd() {
    if (game.in_checkmate()) {
      const winner = game.turn() === "w" ? "Qoralar" : "Oqlar";
      gameOverText = `👑 Shoh va Mot! ${winner} g‘alaba qozondi!`;
      stopClock();
    } else if (game.in_stalemate() || game.in_draw()) {
      gameOverText = "🤝 Durang! O‘yin yakunlandi.";
      stopClock();
    }
  }

  function renderGame() {
    const body = document.getElementById("ec-body");
    const isMyTurn = game.turn() === myColor && !gameOverText;
    let statusText = gameOverText;
    if (!statusText) {
      const checkWarn = game.in_check() ? " • ⚠️ SHOH!" : "";
      if (mode === "bot") {
        statusText = isMyTurn ? `🟢 Sizning navbatingiz (Oq)${checkWarn}` : `🤖 Bot o‘ylamoqda...${checkWarn}`;
      } else {
        statusText = isMyTurn
          ? `🟢 Sizning navbatingiz (${myColor === "w" ? "Oq" : "Qora"})${checkWarn}`
          : `⏳ ${oppName} yurishi kutilmoqda...${checkWarn}`;
      }
    }

    const legalTargets = selectedSq
      ? game.moves({ square: selectedSq, verbose: true }).map(m => m.to)
      : [];

    const files = myColor === "w" ? ["a","b","c","d","e","f","g","h"] : ["h","g","f","e","d","c","b","a"];
    const ranks = myColor === "w" ? [8,7,6,5,4,3,2,1] : [1,2,3,4,5,6,7,8];

    let boardHtml = `<div class="ec-board">`;
    for (let rIdx = 0; rIdx < 8; rIdx++) {
      for (let fIdx = 0; fIdx < 8; fIdx++) {
        const sq = files[fIdx] + ranks[rIdx];
        const isLight = (rIdx + fIdx) % 2 === 0;
        const p = game.get(sq);
        const char = p ? PIECES[p.color + p.type] : "";
        const pieceClass = p ? (p.color === "w" ? "ec-piece ec-piece-w" : "ec-piece ec-piece-b") : "";
        const cls = [
          "ec-sq",
          isLight ? "ec-light" : "ec-dark",
          selectedSq === sq ? "selected" : "",
          lastMove && (lastMove.from === sq || lastMove.to === sq) ? "last-move" : "",
          legalTargets.includes(sq) ? "hint" : ""
        ].join(" ");
        boardHtml += `<div class="${cls}" data-sq="${sq}">${p ? `<span class="${pieceClass}">${char}</span>` : ""}</div>`;
      }
    }
    boardHtml += `</div>`;

    const mySec = myColor === "w" ? whiteTime : blackTime;
    const oppSec = myColor === "w" ? blackTime : whiteTime;

    body.innerHTML = `
      <div class="ec-status">${statusText}</div>
      <div class="ec-player-bar">
        <span style="font-size:13px;font-weight:700;">${mode === "bot" ? "🤖" : "👤"} ${oppName}</span>
        <span id="ec-opp-clock" class="ec-clock">${fmtTime(oppSec)}</span>
      </div>
      ${boardHtml}
      <div class="ec-player-bar">
        <span style="font-size:13px;font-weight:700;color:#60a5fa;">Siz (${myColor === "w" ? "Oq" : "Qora"})</span>
        <span id="ec-my-clock" class="ec-clock">${fmtTime(mySec)}</span>
      </div>
      <div class="ec-row" style="margin-top:8px;">
        ${gameOverText
          ? `<button class="ec-btn ec-btn-primary" id="ec-rematch">🔄 Qayta o‘ynash</button>`
          : `<button class="ec-btn ec-btn-danger" id="ec-resign">🏳️ Taslim bo‘lish</button>`}
        <button class="ec-btn ec-btn-sec" id="ec-leave">🚪 Menyuga</button>
      </div>
    `;
    updateClockUI();

    body.querySelectorAll(".ec-sq").forEach(el => {
      el.onclick = () => {
        if (!isMyTurn) return;
        const sq = el.dataset.sq;
        const piece = game.get(sq);

        if (selectedSq && legalTargets.includes(sq)) {
          const mv = game.move({ from: selectedSq, to: sq, promotion: "q" });
          if (mv) {
            lastMove = { from: selectedSq, to: sq };
            selectedSq = null;
            checkGameEnd();
            if (mode === "online") {
              conn?.send({ type: "move", from: mv.from, to: mv.to, wTime: whiteTime, bTime: blackTime });
              renderGame();
            } else {
              renderGame();
              if (!gameOverText) {
                setTimeout(() => {
                  const botMv = getBestBotMove(game);
                  if (botMv) {
                    game.move(botMv);
                    lastMove = { from: botMv.from, to: botMv.to };
                    checkGameEnd();
                  }
                  renderGame();
                }, 120);
              }
            }
          }
          return;
        }

        if (piece && piece.color === myColor) {
          selectedSq = selectedSq === sq ? null : sq;
          renderGame();
        } else {
          selectedSq = null;
          renderGame();
        }
      };
    });

    const resignBtn = body.querySelector("#ec-resign");
    if (resignBtn) {
      resignBtn.onclick = () => {
        if (confirm("Rostdan ham taslim bo‘lasizmi?")) {
          if (mode === "online") conn?.send({ type: "resign" });
          gameOverText = "🏳️ Siz taslim bo‘ldingiz.";
          stopClock();
          renderGame();
        }
      };
    }

    const rematchBtn = body.querySelector("#ec-rematch");
    if (rematchBtn) {
      rematchBtn.onclick = () => {
        game = new Chess();
        selectedSq = null;
        lastMove = null;
        gameOverText = "";
        resetClocks(selectedTimeSec);
        if (mode === "online") conn?.send({ type: "rematch" });
        renderGame();
      };
    }

    body.querySelector("#ec-leave").onclick = renderMenu;
  }
})();
