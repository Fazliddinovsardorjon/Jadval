(function initTestConfetti() {
  let lastBurst = 0;

  // Profil yangilangani sababli updateStatsUI xato berib test yakunlanishini to'xtatmasligi uchun himoya
  function patchStatsUpdater() {
    if (typeof window.updateStatsUI === "function" && !window.updateStatsUI._patched) {
      const orig = window.updateStatsUI;
      const safeFn = function () {
        try {
          orig.apply(this, arguments);
        } catch (e) {
          const s = localStorage.getItem("app_score") || "0";
          const t = localStorage.getItem("app_tests") || "0";
          const sEl = document.getElementById("stat-score");
          const tEl = document.getElementById("stat-tests");
          if (sEl) sEl.textContent = s;
          if (tEl) tEl.textContent = t;
        }
      };
      safeFn._patched = true;
      window.updateStatsUI = safeFn;
    }
  }
  patchStatsUpdater();

  const style = document.createElement("style");
  style.textContent = `
    #confetti-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 99998;
    }
    @keyframes congratsPop {
      0% { transform: scale(0.88); opacity: 0.4; }
      60% { transform: scale(1.03); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    .congrats-pop-anim {
      animation: congratsPop 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }
  `;
  document.head.appendChild(style);

  function launchConfetti() {
    const now = Date.now();
    if (now - lastBurst < 1500) return;
    lastBurst = now;

    try {
      if (window.Telegram?.WebApp?.HapticFeedback) {
        window.Telegram.WebApp.HapticFeedback.notificationOccurred("success");
      }
    } catch (e) {}

    const card = document.querySelector("#tests-result-view .congrats-card");
    if (card) {
      card.classList.remove("congrats-pop-anim");
      void card.offsetWidth;
      card.classList.add("congrats-pop-anim");
    }

    const oldCanvas = document.getElementById("confetti-canvas");
    if (oldCanvas) oldCanvas.remove();

    const canvas = document.createElement("canvas");
    canvas.id = "confetti-canvas";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const colors = [
      "#ff3b30", "#ff9500", "#ffcc00", "#34c759",
      "#00c7be", "#32ade6", "#007aff", "#af52de", "#ff2d55"
    ];

    const particles = [];
    const W = canvas.width;
    const H = canvas.height;

    for (let i = 0; i < 90; i++) {
      const fromLeft = i % 2 === 0;
      particles.push({
        x: fromLeft ? 0 : W,
        y: H * 0.72,
        vx: (fromLeft ? 1 : -1) * (4 + Math.random() * 9),
        vy: -(10 + Math.random() * 11),
        size: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        shape: Math.random() > 0.35 ? "rect" : "circle",
        gravity: 0.28,
        drag: 0.985,
        alpha: 1
      });
    }

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * W,
        y: -20 - Math.random() * 180,
        vx: (Math.random() - 0.5) * 4,
        vy: 2 + Math.random() * 4,
        size: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 10,
        shape: Math.random() > 0.4 ? "rect" : "circle",
        gravity: 0.08,
        drag: 0.995,
        alpha: 1
      });
    }

    const startTime = performance.now();
    const duration = 3600;

    function animate(time) {
      const elapsed = time - startTime;
      ctx.clearRect(0, 0, W, H);

      let alive = false;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        if (elapsed > 2400) {
          p.alpha = Math.max(0, 1 - (elapsed - 2400) / 1200);
        }

        if (p.y < H + 40 && p.alpha > 0.01) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;

          if (p.shape === "rect") {
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (alive && elapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        canvas.remove();
      }
    }

    requestAnimationFrame(animate);
  }

  function watchResultView() {
    patchStatsUpdater();
    const resView = document.getElementById("tests-result-view");
    if (!resView) return;

    const obs = new MutationObserver(() => {
      if (resView.querySelector(".congrats-card")) {
        setTimeout(launchConfetti, 80);
      }
    });
    obs.observe(resView, { childList: true, subtree: true });

    if (typeof window.showTestView === "function") {
      const origShow = window.showTestView;
      window.showTestView = function (viewId) {
        const res = origShow.apply(this, arguments);
        if (viewId === "tests-result-view") {
          setTimeout(launchConfetti, 100);
        }
        return res;
      };
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchResultView);
  } else {
    watchResultView();
  }
})();
