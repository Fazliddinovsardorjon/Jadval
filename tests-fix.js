(function initEdvixTestsFix() {
  // === 1. YORDAMCHI FUNKSIYALAR (TAKRORLANISHNI 100% OLDINI OLISH) ===
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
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

  // === 2. MATEMATIKA: HAR BIR SINF (5-11) UCHUN 25 TA NOYOB SAVOL ===
  function generateMathByGrade(grade) {
    const questions = [];
    const used = new Set();

    function addQ(q, correct, wrongs) {
      if (used.has(q)) return false;
      used.add(q);
      const { opts, ans } = makeUniqueOptions(correct, wrongs);
      questions.push({ q, opts, ans });
      return true;
    }

    let guard = 0;
    while (questions.length < 25 && guard < 500) {
      guard++;
      const r = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

      if (grade === 5) {
        // 5-sinf: Natural sonlar, ko'paytirish, oddiy tenglamalar, perimetr
        const type = questions.length % 4;
        if (type === 0) {
          const a = r(12, 45), b = r(6, 19);
          addQ(`${a} · ${b} nechaga teng?`, a * b, [a * b + a, a * b - b, a * b + 10]);
        } else if (type === 1) {
          const x = r(8, 50), a = r(15, 60);
          addQ(`Tenglamani yeching: x + ${a} = ${x + a}`, x, [x + 2, x - 3, x + a]);
        } else if (type === 2) {
          const a = r(5, 20), b = r(4, 18);
          addQ(`Tomonlari ${a} sm va ${b} sm bo‘lgan to‘g‘ri to‘rtburchak perimetrini toping.`, 2 * (a + b), [a * b, a + b, 2 * (a + b) + 4]);
        } else {
          const b = r(3, 12), c = r(5, 25);
          addQ(`${b * c} : ${b} bo‘linmani hisoblang.`, c, [c + 1, c - 1, c + 2]);
        }
      } else if (grade === 6) {
        // 6-sinf: Manfiy sonlar, foizlar, nisbat va proporsiya
        const type = questions.length % 3;
        if (type === 0) {
          const a = r(10, 40), b = r(15, 55);
          addQ(`Hisoblang: -${a} + ${b}`, b - a, [a + b, a - b, -(a + b)]);
        } else if (type === 1) {
          const p = r(1, 9) * 10, n = r(2, 15) * 10;
          const res = (p * n) / 100;
          addQ(`${n} sonining ${p}% i nechaga teng?`, res, [res + 10, res * 2, Math.max(1, res - 5)]);
        } else {
          const a = r(2, 9), b = r(3, 12);
          addQ(`Proporsiyadan x ni toping: x / ${a} = ${b} / 1`, a * b, [a + b, a * b + 2, b]);
        }
      } else if (grade === 7) {
        // 7-sinf: Darajalar, chiziqli tenglamalar, qisqa ko'paytirish
        const type = questions.length % 3;
        if (type === 0) {
          const a = r(2, 6), x = r(3, 12), b = r(4, 20);
          addQ(`Tenglamani yeching: ${a}x - ${b} = ${a * x - b}`, x, [x + 1, x - 2, x + 3]);
        } else if (type === 1) {
          const a = r(2, 5), m = r(2, 5), n = r(2, 4);
          addQ(`Soddalashtiring: ${a}^${m} · ${a}^${n}`, `${a}^${m + n}`, [`${a}^${m * n}`, `${a * 2}^${m + n}`, `${a}^${Math.abs(m - n)}`]);
        } else {
          const a = r(3, 11);
          addQ(`(${a} + 1)² ifodaning qiymatini toping.`, (a + 1) ** 2, [a ** 2 + 1, a ** 2 + a, (a + 2) ** 2]);
        }
      } else if (grade === 8) {
        // 8-sinf: Kvadrat ildizlar, kvadrat tenglamalar (Viyet), Pifagor
        const type = questions.length % 3;
        if (type === 0) {
          const a = r(4, 18);
          addQ(`√${a * a} + ${a} ifodaning qiymatini toping.`, 2 * a, [a, a * a, 2 * a + 2]);
        } else if (type === 1) {
          const x1 = r(1, 8), x2 = r(2, 9);
          addQ(`x² - ${x1 + x2}x + ${x1 * x2} = 0 tenglama ildizlari yig‘indisini toping.`, x1 + x2, [x1 * x2, -(x1 + x2), x1 + x2 + 1]);
        } else {
          const k = r(1, 5);
          addQ(`Katetlari ${3 * k} va ${4 * k} bo‘lgan to‘g‘ri burchakli uchburchak gipotenuzasini toping.`, 5 * k, [7 * k, 6 * k, 5 * k + 1]);
        }
      } else if (grade === 9) {
        // 9-sinf: Arifmetik/geometrik progressiya, tengsizliklar
        const type = questions.length % 3;
        if (type === 0) {
          const a1 = r(2, 10), d = r(2, 7), n = r(5, 12);
          const an = a1 + (n - 1) * d;
          addQ(`Arifmetik progressiyada a₁=${a1}, d=${d}. a_${n} ni toping.`, an, [an + d, an - d, a1 + n * d]);
        } else if (type === 1) {
          const b1 = r(1, 4), q = r(2, 3), n = r(3, 5);
          const bn = b1 * Math.pow(q, n - 1);
          addQ(`Geometrik progressiyada b₁=${b1}, q=${q}. b_${n} ni toping.`, bn, [bn * q, Math.floor(bn / q), bn + q]);
        } else {
          const a = r(2, 6), b = r(4, 18);
          addQ(`${a}x > ${a * b} tengsizlikning eng kichik butun yechimini toping.`, b + 1, [b, b - 1, b + 2]);
        }
      } else if (grade === 10) {
        // 10-sinf: Trigonometriya, hosila (oddiy darajali)
        const type = questions.length % 3;
        if (type === 0) {
          const a = r(2, 9), n = r(2, 6);
          addQ(`f(x) = ${a}x^${n} funksiyaning hosilasini toping.`, `${a * n}x^${n - 1}`, [`${a}x^${n - 1}`, `${a * n}x^${n}`, `${a + n}x^${n - 1}`]);
        } else if (type === 1) {
          const degs = [
            ["sin(30°)", "0.5", ["1", "0", "√3/2"]],
            ["cos(60°)", "0.5", ["0", "1", "√2/2"]],
            ["tg(45°)", "1", ["0", "√3", "0.5"]],
            ["cos(0°)", "1", ["0", "-1", "0.5"]],
            ["sin(90°)", "1", ["0", "-1", "0.5"]],
            ["sin(0°)", "0", ["1", "-1", "0.5"]],
            ["cos(90°)", "0", ["1", "-1", "0.5"]],
            ["cos(180°)", "-1", ["1", "0", "0.5"]],
            ["sin(180°)", "0", ["1", "-1", "0.5"]]
          ];
          const item = degs[r(0, degs.length - 1)];
          addQ(`${item[0]} ning qiymati nechaga teng?`, item[1], item[2]);
        } else {
          const k = r(2, 12), c = r(3, 15);
          addQ(`f(x) = ${k}x + ${c} funksiyaning hosilasi f'(x) ni toping.`, k, [c, k + c, 0]);
        }
      } else {
        // 11-sinf: Logarifm, boshlang'ich funksiya (integral), ko'rsatkichli tenglama
        const type = questions.length % 3;
        if (type === 0) {
          const base = r(2, 5), p = r(2, 4);
          addQ(`log_${base}(${Math.pow(base, p)}) nechaga teng?`, p, [p + 1, p - 1, base]);
        } else if (type === 1) {
          const a = r(2, 4), x = r(2, 5);
          addQ(`Ko‘rsatkichli tenglamani yeching: ${a}^x = ${Math.pow(a, x)}`, x, [x + 1, x - 1, a]);
        } else {
          const n = r(2, 7);
          addQ(`f(x) = ${n}x^${n - 1} funksiyaning boshlang‘ich funksiyasini toping.`, `x^${n} + C`, [`${n}x^${n} + C`, `x^${n - 1} + C`, `${n - 1}x^${n} + C`]);
        }
      }
    }
    return questions;
  }

  // === 3. INGLIZ TILI: A (OSON), B (O'RTA), C (QIYIN) — HAR BIRI ALOHIDA ===
  const ENGLISH_BANK = {
    A: [
      { q: "She ___ a student.", opts: ["is", "are", "am", "be"], ans: 0 },
      { q: "They ___ from Uzbekistan.", opts: ["are", "is", "am", "was"], ans: 0 },
      { q: "I ___ got two brothers.", opts: ["have", "has", "am", "is"], ans: 0 },
      { q: "What is the plural of 'child'?", opts: ["children", "childs", "childes", "childrens"], ans: 0 },
      { q: "He ___ to school every day.", opts: ["goes", "go", "going", "gone"], ans: 0 },
      { q: "___ you like apples?", opts: ["Do", "Does", "Are", "Is"], ans: 0 },
      { q: "There ___ a book on the table.", opts: ["is", "are", "were", "be"], ans: 0 },
      { q: "My birthday is ___ May.", opts: ["in", "on", "at", "to"], ans: 0 },
      { q: "We go to school ___ Monday.", opts: ["on", "in", "at", "by"], ans: 0 },
      { q: "Opposite of 'hot' is ___.", opts: ["cold", "warm", "big", "fast"], ans: 0 },
      { q: "I ___ playing football now.", opts: ["am", "is", "are", "do"], ans: 0 },
      { q: "She ___ not like coffee.", opts: ["does", "do", "is", "has"], ans: 0 },
      { q: "___ is your name?", opts: ["What", "Where", "When", "Who"], ans: 0 },
      { q: "This is ___ umbrella.", opts: ["an", "a", "the", "-"], ans: 0 },
      { q: "Yesterday I ___ to the park.", opts: ["went", "go", "gone", "going"], ans: 0 },
      { q: "How ___ books do you have?", opts: ["many", "much", "any", "little"], ans: 0 },
      { q: "He is taller ___ me.", opts: ["than", "then", "that", "as"], ans: 0 },
      { q: "Can you ___ English?", opts: ["speak", "speaks", "speaking", "spoke"], ans: 0 },
      { q: "Look! It ___ raining.", opts: ["is", "are", "was", "be"], ans: 0 },
      { q: "I wake up ___ 7 o'clock.", opts: ["at", "in", "on", "for"], ans: 0 },
      { q: "They ___ watching TV right now.", opts: ["are", "is", "am", "do"], ans: 0 },
      { q: "Opposite of 'happy' is ___.", opts: ["sad", "glad", "kind", "good"], ans: 0 },
      { q: "She has ___ red car.", opts: ["a", "an", "some", "any"], ans: 0 },
      { q: "Where ___ you live?", opts: ["do", "does", "are", "is"], ans: 0 },
      { q: "We ___ friends.", opts: ["are", "is", "am", "has"], ans: 0 }
    ],
    B: [
      { q: "If it rains tomorrow, we ___ at home.", opts: ["will stay", "stayed", "would stay", "staying"], ans: 0 },
      { q: "I have lived in Tashkent ___ 2018.", opts: ["since", "for", "from", "during"], ans: 0 },
      { q: "She ___ her homework before dinner.", opts: ["had finished", "finishes", "is finishing", "will finish"], ans: 0 },
      { q: "The book ___ by Alisher Navoiy.", opts: ["was written", "wrote", "is writing", "has wrote"], ans: 0 },
      { q: "If I ___ rich, I would travel the world.", opts: ["were", "am", "will be", "have been"], ans: 0 },
      { q: "He asked me where I ___.", opts: ["lived", "live", "living", "do live"], ans: 0 },
      { q: "You ___ wear a seatbelt while driving.", opts: ["must", "might", "could", "would"], ans: 0 },
      { q: "I look forward to ___ from you.", opts: ["hearing", "hear", "heard", "to hear"], ans: 0 },
      { q: "Despite ___ tired, he kept working.", opts: ["being", "be", "was", "to be"], ans: 0 },
      { q: "That's the man ___ car was stolen.", opts: ["whose", "who", "which", "whom"], ans: 0 },
      { q: "She is used to ___ early.", opts: ["waking up", "wake up", "woke up", "waken"], ans: 0 },
      { q: "We ___ each other for five years.", opts: ["have known", "know", "are knowing", "knew"], ans: 0 },
      { q: "Neither Ali ___ Vali was at the meeting.", opts: ["nor", "or", "and", "but"], ans: 0 },
      { q: "He suggested ___ to the cinema.", opts: ["going", "to go", "go", "went"], ans: 0 },
      { q: "By next year, I ___ my degree.", opts: ["will have completed", "complete", "completed", "am completing"], ans: 0 },
      { q: "This film is much ___ than the last one.", opts: ["more interesting", "interestinger", "most interesting", "interesting"], ans: 0 },
      { q: "I wish I ___ speak French fluently.", opts: ["could", "can", "will", "may"], ans: 0 },
      { q: "The meeting was put ___ until Friday.", opts: ["off", "out", "away", "down"], ans: 0 },
      { q: "She made me ___ for an hour.", opts: ["wait", "to wait", "waiting", "waited"], ans: 0 },
      { q: "Although it was cold, ___ we went out.", opts: ["-", "but", "however", "so"], ans: 0 },
      { q: "He denied ___ the window.", opts: ["breaking", "to break", "break", "broke"], ans: 0 },
      { q: "You had better ___ a doctor.", opts: ["see", "to see", "seeing", "saw"], ans: 0 },
      { q: "The more you practice, the ___ you get.", opts: ["better", "good", "best", "well"], ans: 0 },
      { q: "Hardly anyone came, ___?", opts: ["did they", "didn't they", "did he", "was it"], ans: 0 },
      { q: "I'd rather you ___ here tonight.", opts: ["stayed", "stay", "will stay", "staying"], ans: 0 }
    ],
    C: [
      { q: "Not only ___ the exam, but she also won a scholarship.", opts: ["did she pass", "she passed", "she did pass", "passed she"], ans: 0 },
      { q: "Had I known about the traffic, I ___ earlier.", opts: ["would have left", "would leave", "will have left", "left"], ans: 0 },
      { q: "Scarcely ___ the station when the train departed.", opts: ["had we reached", "we had reached", "did we reached", "we reached"], ans: 0 },
      { q: "It is imperative that he ___ present at the hearing.", opts: ["be", "is", "was", "will be"], ans: 0 },
      { q: "Little ___ that the decision would change his life.", opts: ["did he know", "he knew", "he did know", "knew he"], ans: 0 },
      { q: "Were it not for your help, I ___ succeeded.", opts: ["would not have", "will not have", "had not", "did not"], ans: 0 },
      { q: "The committee's findings were ___ to the public.", opts: ["tantamount", "ubiquitous", "ephemeral", "ambiguous"], ans: 3 },
      { q: "Her ___ remarks alienated several colleagues.", opts: ["acerbic", "altruistic", "benevolent", "amiable"], ans: 0 },
      { q: "No sooner ___ down than the phone rang.", opts: ["had I sat", "I had sat", "did I sit", "I sat"], ans: 0 },
      { q: "The treaty was ___ by all member states.", opts: ["ratified", "rectified", "ramified", "rarefied"], ans: 0 },
      { q: "Under no circumstances ___ this password be shared.", opts: ["should", "it should", "is", "will it"], ans: 0 },
      { q: "His argument was so ___ that nobody could refute it.", opts: ["cogent", "specious", "tenuous", "vacuous"], ans: 0 },
      { q: "She is ___ to believing everything she reads online.", opts: ["prone", "apt", "liable", "all of these"], ans: 0 },
      { q: "The professor's lecture was replete ___ historical references.", opts: ["with", "of", "by", "in"], ans: 0 },
      { q: "By the time the rescue team arrived, the hikers ___ for three days.", opts: ["had been missing", "were missing", "have been missing", "missed"], ans: 0 },
      { q: "Only after reading the report ___ the severity of the issue.", opts: ["did they realize", "they realized", "they did realize", "realized they"], ans: 0 },
      { q: "The policy had a ___ effect on small businesses.", opts: ["deleterious", "salutary", "auspicious", "propitious"], ans: 0 },
      { q: "Be that as it ___, we must adhere to the deadline.", opts: ["may", "might", "can", "will"], ans: 0 },
      { q: "He was acquitted ___ all charges due to lack of evidence.", opts: ["of", "from", "with", "for"], ans: 0 },
      { q: "The artist's work is characterized by a ___ use of color.", opts: ["prodigious", "parsimonious", "perfunctory", "pedestrian"], ans: 0 },
      { q: "So complex ___ that few experts could decipher it.", opts: ["was the code", "the code was", "did the code", "is the code"], ans: 0 },
      { q: "I can't help but ___ at her resilience.", opts: ["marvel", "marveling", "to marvel", "marveled"], ans: 0 },
      { q: "The witness gave a ___ account of the incident.", opts: ["corroborated", "fabricated", "convoluted", "cursory"], ans: 0 },
      { q: "Far from ___ the problem, the measure exacerbated it.", opts: ["alleviating", "alleviate", "alleviated", "to alleviate"], ans: 0 },
      { q: "Suffice it ___ that the project exceeded all expectations.", opts: ["to say", "saying", "say", "said"], ans: 0 }
    ]
  };

  // === 4. TEST OYNASI (UI) ===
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
    // Har bir savol va uning variantlarini aralashtirish (takrorlanishsiz)
    const questions = shuffle(rawQuestions).slice(0, 25).map(item => {
      const correctText = item.opts[item.ans];
      const shuffledOpts = shuffle(item.opts);
      return { q: item.q, opts: shuffledOpts, ans: shuffledOpts.indexOf(correctText) };
    });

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

  // === 5. SINF (5-11) VA DARAJA (A-C) BOSILISHINI USHLASH ===
  let activeSubject = "";

  document.addEventListener("click", (e) => {
    if (e.target.closest("#edvix-quiz-modal")) return;
    const btn = e.target.closest("button, a, div[role='button'], .card, li, div");
    if (!btn) return;
    const txt = (btn.textContent || "").trim();
    const low = txt.toLowerCase();

    if (txt.length > 40) return;

    // Fanni eslab qolish
    if (low.includes("matematika")) activeSubject = "matematika";
    else if (low.includes("ingliz")) activeSubject = "ingliz";

    // Matematika + sinf (5-sinf ... 11-sinf)
    const gradeMatch = low.match(/^([5-9]|10|11)\s*-?\s*sinf$/);
    if (gradeMatch && activeSubject === "matematika") {
      e.preventDefault();
      e.stopPropagation();
      const g = Number(gradeMatch[1]);
      startQuiz(`Matematika • ${g}-sinf`, generateMathByGrade(g));
      return;
    }

    // Ingliz tili + daraja (A, A1, A2, B, B1, B2, C, C1, C2)
    const lvlMatch = txt.match(/^([ABC])[12+]?$/i);
    if (lvlMatch && activeSubject === "ingliz") {
      e.preventDefault();
      e.stopPropagation();
      const lvl = lvlMatch[1].toUpperCase();
      startQuiz(`Ingliz tili • ${txt.toUpperCase()} daraja`, ENGLISH_BANK[lvl]);
    }
  }, true);
})();
