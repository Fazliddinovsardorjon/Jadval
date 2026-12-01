(function initEdvixTestsFix() {
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function parseCompactList(list) {
    return list.map(entry => {
      if (typeof entry === "object") return entry;
      const parts = String(entry).split("|");
      const q = parts[0];
      const correct = parts[1];
      const opts = shuffle(parts.slice(1, 5));
      return { q, opts, ans: opts.indexOf(correct) };
    });
  }

  function makeUniqueOptions(correct, wrongs) {
    const set = new Set([String(correct)]);
    for (const w of wrongs) {
      if (set.size >= 4) break;
      if (String(w) !== String(correct)) set.add(String(w));
    }
    let k = 1;
    while (set.size < 4) {
      set.add(String(Number(correct) ? Number(correct) + k : correct + " " + k));
      k++;
    }
    const opts = shuffle(Array.from(set));
    return { opts, ans: opts.indexOf(String(correct)) };
  }

  // Matematika (5-11-sinf)
  function generateMathByGrade(grade) {
    const questions = [];
    const used = new Set();
    function addQ(q, correct, wrongs) {
      if (used.has(q)) return;
      used.add(q);
      const { opts, ans } = makeUniqueOptions(correct, wrongs);
      questions.push({ q, opts, ans });
    }
    let guard = 0;
    while (questions.length < 25 && guard < 600) {
      guard++;
      const r = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
      if (grade === 5) {
        const t = questions.length % 4;
        if (t === 0) { const a = r(12, 45), b = r(6, 19); addQ(`${a} · ${b} nechaga teng?`, a * b, [a * b + a, a * b - b, a * b + 10]); }
        else if (t === 1) { const x = r(8, 50), a = r(15, 60); addQ(`Tenglamani yeching: x + ${a} = ${x + a}`, x, [x + 2, x - 3, x + a]); }
        else if (t === 2) { const a = r(5, 20), b = r(4, 18); addQ(`Tomonlari ${a} sm va ${b} sm bo‘lgan to‘g‘ri to‘rtburchak perimetrini toping.`, 2 * (a + b), [a * b, a + b, 2 * (a + b) + 4]); }
        else { const b = r(3, 12), c = r(5, 25); addQ(`${b * c} : ${b} bo‘linmani hisoblang.`, c, [c + 1, c - 1, c + 2]); }
      } else if (grade === 6) {
        const t = questions.length % 3;
        if (t === 0) { const a = r(10, 40), b = r(15, 55); addQ(`Hisoblang: -${a} + ${b}`, b - a, [a + b, a - b, -(a + b)]); }
        else if (t === 1) { const p = r(1, 9) * 10, n = r(2, 15) * 10, res = (p * n) / 100; addQ(`${n} sonining ${p}% i nechaga teng?`, res, [res + 10, res * 2, Math.max(1, res - 5)]); }
        else { const a = r(2, 9), b = r(3, 12); addQ(`Proporsiyadan x ni toping: x / ${a} = ${b} / 1`, a * b, [a + b, a * b + 2, b]); }
      } else if (grade === 7) {
        const t = questions.length % 3;
        if (t === 0) { const a = r(2, 6), x = r(3, 12), b = r(4, 20); addQ(`Tenglamani yeching: ${a}x - ${b} = ${a * x - b}`, x, [x + 1, x - 2, x + 3]); }
        else if (t === 1) { const a = r(2, 5), m = r(2, 5), n = r(2, 4); addQ(`Soddalashtiring: ${a}^${m} · ${a}^${n}`, `${a}^${m + n}`, [`${a}^${m * n}`, `${a * 2}^${m + n}`, `${a}^${Math.abs(m - n)}`]); }
        else { const a = r(3, 11); addQ(`(${a} + 1)² ifodaning qiymatini toping.`, (a + 1) ** 2, [a ** 2 + 1, a ** 2 + a, (a + 2) ** 2]); }
      } else if (grade === 8) {
        const t = questions.length % 3;
        if (t === 0) { const a = r(4, 18); addQ(`√${a * a} + ${a} ifodaning qiymatini toping.`, 2 * a, [a, a * a, 2 * a + 2]); }
        else if (t === 1) { const x1 = r(1, 8), x2 = r(2, 9); addQ(`x² - ${x1 + x2}x + ${x1 * x2} = 0 tenglama ildizlari yig‘indisini toping.`, x1 + x2, [x1 * x2, -(x1 + x2), x1 + x2 + 1]); }
        else { const k = r(1, 5); addQ(`Katetlari ${3 * k} va ${4 * k} bo‘lgan to‘g‘ri burchakli uchburchak gipotenuzasini toping.`, 5 * k, [7 * k, 6 * k, 5 * k + 1]); }
      } else if (grade === 9) {
        const t = questions.length % 3;
        if (t === 0) { const a1 = r(2, 10), d = r(2, 7), n = r(5, 12), an = a1 + (n - 1) * d; addQ(`Arifmetik progressiyada a₁=${a1}, d=${d}. a_${n} ni toping.`, an, [an + d, an - d, a1 + n * d]); }
        else if (t === 1) { const b1 = r(1, 4), q = r(2, 3), n = r(3, 5), bn = b1 * Math.pow(q, n - 1); addQ(`Geometrik progressiyada b₁=${b1}, q=${q}. b_${n} ni toping.`, bn, [bn * q, Math.floor(bn / q), bn + q]); }
        else { const a = r(2, 6), b = r(4, 18); addQ(`${a}x > ${a * b} tengsizlikning eng kichik butun yechimini toping.`, b + 1, [b, b - 1, b + 2]); }
      } else if (grade === 10) {
        const t = questions.length % 3;
        if (t === 0) { const a = r(2, 9), n = r(2, 6); addQ(`f(x) = ${a}x^${n} funksiyaning hosilasini toping.`, `${a * n}x^${n - 1}`, [`${a}x^${n - 1}`, `${a * n}x^${n}`, `${a + n}x^${n - 1}`]); }
        else if (t === 1) {
          const degs = [["sin(30°)", "0.5", ["1", "0", "√3/2"]], ["cos(60°)", "0.5", ["0", "1", "√2/2"]], ["tg(45°)", "1", ["0", "√3", "0.5"]], ["cos(0°)", "1", ["0", "-1", "0.5"]], ["sin(90°)", "1", ["0", "-1", "0.5"]], ["sin(0°)", "0", ["1", "-1", "0.5"]], ["cos(90°)", "0", ["1", "-1", "0.5"]], ["cos(180°)", "-1", ["1", "0", "0.5"]], ["sin(180°)", "0", ["1", "-1", "0.5"]]];
          const item = degs[r(0, degs.length - 1)];
          addQ(`${item[0]} ning qiymati nechaga teng?`, item[1], item[2]);
        } else { const k = r(2, 12), c = r(3, 15); addQ(`f(x) = ${k}x + ${c} funksiyaning hosilasi f'(x) ni toping.`, k, [c, k + c, 0]); }
      } else {
        const t = questions.length % 3;
        if (t === 0) { const base = r(2, 5), p = r(2, 4); addQ(`log_${base}(${Math.pow(base, p)}) nechaga teng?`, p, [p + 1, p - 1, base]); }
        else if (t === 1) { const a = r(2, 4), x = r(2, 5); addQ(`Ko‘rsatkichli tenglamani yeching: ${a}^x = ${Math.pow(a, x)}`, x, [x + 1, x - 1, a]); }
        else { const n = r(2, 7); addQ(`f(x) = ${n}x^${n - 1} funksiyaning boshlang‘ich funksiyasini toping.`, `x^${n} + C`, [`${n}x^${n} + C`, `x^${n - 1} + C`, `${n - 1}x^${n} + C`]); }
      }
    }
    return questions;
  }

  // Test oynasi UI
  const style = document.createElement("style");
  style.textContent = `
    #edvix-quiz-modal {
      position: fixed; inset: 0; background: #0f1218; z-index: 2147483646;
      display: none; flex-direction: column; color: #fff; font-family: inherit;
    }
    #edvix-quiz-modal.open { display: flex; }
    .eq-head {
      display: flex; align-items: center; justify-content: space-between;
      padding: 14px 16px; background: #171b24; border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .eq-title { font-size: 16px; font-weight: 800; }
    .eq-close {
      background: rgba(255,255,255,0.1); border: none; color: #fff;
      border-radius: 10px; padding: 6px 12px; font-weight: 700; cursor: pointer;
    }
    .eq-body { flex: 1; overflow-y: auto; padding: 18px 16px; max-width: 600px; width: 100%; margin: 0 auto; }
    .eq-progress { font-size: 13px; color: #9ca3af; margin-bottom: 10px; font-weight: 600; }
    .eq-q {
      font-size: 18px; font-weight: 700; line-height: 1.45; margin-bottom: 18px;
      background: #171b24; padding: 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.08);
    }
    .eq-opt {
      width: 100%; text-align: left; background: #1c212c; color: #fff;
      border: 1px solid rgba(255,255,255,0.1); border-radius: 14px;
      padding: 14px 16px; margin-bottom: 10px; font-size: 15px; font-weight: 600; cursor: pointer;
    }
    .eq-opt.correct { background: rgba(34,197,94,0.22); border-color: #22c55e; }
    .eq-opt.wrong { background: rgba(239,68,68,0.22); border-color: #ef4444; }
    .eq-res { text-align: center; padding: 30px 10px; }
    .eq-score { font-size: 42px; font-weight: 900; color: #60a5fa; margin: 10px 0; }
    .eq-btn {
      width: 100%; border: none; border-radius: 14px; padding: 14px;
      background: #2b8cee; color: #fff; font-size: 15px; font-weight: 800; cursor: pointer; margin-top: 12px;
    }
  `;
  document.head.appendChild(style);

  const modal = document.createElement("div");
  modal.id = "edvix-quiz-modal";
  modal.innerHTML = `
    <div class="eq-head">
      <div class="eq-title" id="eq-title">Test</div>
      <button class="eq-close" id="eq-close">✕ Yopish</button>
    </div>
    <div class="eq-body" id="eq-body"></div>
  `;
  document.body.appendChild(modal);
  modal.querySelector("#eq-close").onclick = () => modal.classList.remove("open");

  function startQuiz(title, rawQuestions) {
    const parsed = parseCompactList(rawQuestions);
    const uniqueMap = new Map();
    for (const item of parsed) {
      if (!uniqueMap.has(item.q)) uniqueMap.set(item.q, item);
    }
    const questions = shuffle(Array.from(uniqueMap.values())).slice(0, 25);

    let idx = 0, score = 0, locked = false;
    document.getElementById("eq-title").textContent = title;
    const body = document.getElementById("eq-body");
    modal.classList.add("open");

    function render() {
      if (idx >= questions.length) {
        const pct = Math.round((score / questions.length) * 100);
        body.innerHTML = `
          <div class="eq-res">
            <div style="font-size:48px;">${pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📚"}</div>
            <div style="font-size:20px;font-weight:800;margin-top:8px;">Test yakunlandi!</div>
            <div class="eq-score">${score} / ${questions.length}</div>
            <div style="color:#9ca3af;">Natija: ${pct}%</div>
            <button class="eq-btn" id="eq-done">Bosh menyuga qaytish</button>
          </div>
        `;
        body.querySelector("#eq-done").onclick = () => modal.classList.remove("open");
        return;
      }

      locked = false;
      const cur = questions[idx];
      body.innerHTML = `
        <div class="eq-progress">Savol ${idx + 1} / ${questions.length} • To‘g‘ri: ${score}</div>
        <div class="eq-q">${cur.q}</div>
        <div id="eq-opts"></div>
      `;
      const optsBox = body.querySelector("#eq-opts");
      cur.opts.forEach((optText, i) => {
        const b = document.createElement("button");
        b.className = "eq-opt";
        b.textContent = `${["A", "B", "C", "D"][i]}) ${optText}`;
        b.onclick = () => {
          if (locked) return;
          locked = true;
          const all = optsBox.querySelectorAll(".eq-opt");
          if (i === cur.ans) {
            score++;
            b.classList.add("correct");
          } else {
            b.classList.add("wrong");
            all[cur.ans]?.classList.add("correct");
          }
          setTimeout(() => { idx++; render(); }, 650);
        };
        optsBox.appendChild(b);
      });
    }
    render();
  }

  const LANG_MAP = [
    { key: "ingliz", label: "Ingliz tili", match: "ingliz tili" },
    { key: "rus", label: "Rus tili", match: "rus tili" },
    { key: "turk", label: "Turk tili", match: "turk tili" },
    { key: "koreys", label: "Koreys tili", match: "koreys tili" },
    { key: "arab", label: "Arab tili", match: "arab tili" },
    { key: "nemis", label: "Nemis tili", match: "nemis tili" },
    { key: "fransuz", label: "Fransuz tili", match: "fransuz tili" },
    { key: "xitoy", label: "Xitoy tili", match: "xitoy tili" },
    { key: "yapon", label: "Yapon tili", match: "yapon tili" },
    { key: "ispan", label: "Ispan tili", match: "ispan tili" }
  ];

  const SUBJ_MAP = [
    { key: "onatili", label: "Ona tili", match: "ona tili" },
    { key: "adabiyot", label: "Adabiyot", match: "adabiyot" },
    { key: "matematika", label: "Matematika", match: "matematika" },
    { key: "fizika", label: "Fizika", match: "fizika" },
    { key: "kimyo", label: "Kimyo", match: "kimyo" },
    { key: "biologiya", label: "Biologiya", match: "biologiya" },
    { key: "tarix", label: "Tarix", match: "tarix" },
    { key: "geografiya", label: "Geografiya", match: "geografiya" },
    { key: "informatika", label: "Informatika", match: "informatika" },
    { key: "huquq", label: "Davlat va huquq asoslari", match: "davlat va huquq" }
  ];

  let activeMode = "";
  let activeKey = "";
  let activeLabel = "";

  function matchContextText(low) {
    for (const l of LANG_MAP) {
      if (low.includes(l.match)) {
        activeMode = "lang"; activeKey = l.key; activeLabel = l.label; return true;
      }
    }
    for (const s of SUBJ_MAP) {
      if (low.includes(s.match)) {
        activeMode = "subj"; activeKey = s.key; activeLabel = s.label; return true;
      }
    }
    return false;
  }

  function detectContextFromScreen() {
    const headers = document.querySelectorAll("h1, h2, h3, .modal-title, .header-title, div, span");
    for (const h of headers) {
      if (!h.offsetParent || h.children.length > 1) continue;
      const t = (h.textContent || "").trim().toLowerCase();
      if (t.length > 40) continue;
      if (matchContextText(t)) return;
    }
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("#edvix-quiz-modal")) return;
    const btn = e.target.closest("button, a, div[role='button'], .card, li, div");
    if (!btn) return;
    const txt = (btn.textContent || "").trim();
    const low = txt.toLowerCase();

    if (txt.length <= 100) matchContextText(low);

    // Daraja tugmasi: A, A+, B, B+, C, C+
    if (txt.length <= 20) {
      const cleanLvl = txt.replace(/daraja/i, "").trim().toUpperCase();
      if (["A", "A+", "B", "B+", "C", "C+"].includes(cleanLvl)) {
        detectContextFromScreen();
        const langDb = window.EDVIX_LANG_DB && window.EDVIX_LANG_DB[activeKey];
        if (activeMode === "lang" && langDb && langDb[cleanLvl]) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          startQuiz(`${activeLabel} • ${cleanLvl} daraja`, langDb[cleanLvl]);
          return;
        }
      }
    }

    // Sinf tugmasi: 5-sinf .. 11-sinf
    if (txt.length <= 25) {
      const gradeMatch = low.match(/^([5-9]|10|11)\s*-?\s*sinf$/);
      if (gradeMatch) {
        detectContextFromScreen();
        const g = Number(gradeMatch[1]);
        if (activeMode === "subj" && activeKey === "matematika") {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          startQuiz(`Matematika • ${g}-sinf`, generateMathByGrade(g));
          return;
        }
        const subjDb = window.EDVIX_SUBJ_DB && window.EDVIX_SUBJ_DB[activeKey];
        if (activeMode === "subj" && subjDb && subjDb[g]) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          startQuiz(`${activeLabel} • ${g}-sinf`, subjDb[g]);
        }
      }
    }
  }, true);
})();
