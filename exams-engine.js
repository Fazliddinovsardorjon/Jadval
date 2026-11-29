(function initOfficialExamsEngine() {
  let timerInterval = null;
  let state = null;

  // === SAVOLLAR BAZASI (Xatosiz va tekshirilgan) ===
  const BANK = {
    onaTili: [
      { q: "Qaysi qatorda imlo xatosi mavjud?", opts: ["Ma’naviyat", "Tassavvur", "Mas’uliyat", "E’tibor"], a: 1 },
      { q: "«Kitobni o‘qidi» birikmasida «kitobni» so‘zi qaysi kelishikda?", opts: ["Qaratqich", "Tushum", "Jo‘nalish", "O‘rin-payt"], a: 1 },
      { q: "«O‘tkan kunlar» romanining muallifi kim?", opts: ["Cho‘lpon", "Abdulla Qodiriy", "Oybek", "G‘afur G‘ulom"], a: 1 },
      { q: "Qaysi so‘zda tutuq belgisi noto‘g‘ri qo‘yilgan?", opts: ["Ma’no", "San’at", "Ta’lim", "Mo‘jiza"], a: 3 },
      { q: "Alisher Navoiyning «Xamsa»siga nechta doston kiradi?", opts: ["4 ta", "5 ta", "6 ta", "7 ta"], a: 1 },
      { q: "Fe’lning qaysi mayli buyruq-istak ma’nosini bildiradi?", opts: ["Xabar mayli", "Shart mayli", "Buyruq-istak mayli", "Maqsad mayli"], a: 2 },
      { q: "«Mehrobdan chayon» asarining bosh qahramonlari kimlar?", opts: ["Otabek va Kumush", "Anvar va Ra’no", "Yo‘lchi va Gulnor", "Elmurod va Gulsum"], a: 1 },
      { q: "Sinonim so‘zlar qatorini toping.", opts: ["Oq — qora", "Katta — ulkan", "Yoz — qish", "Tez — sekin"], a: 1 },
      { q: "Gapning bosh bo‘laklari qaysilar?", opts: ["Ega va kesim", "Aniqlovchi va hol", "To‘ldiruvchi va ega", "Kesim va hol"], a: 0 },
      { q: "«Kecha va kunduz» romanining muallifi kim?", opts: ["Fitrat", "Abdulhamid Cho‘lpon", "Abdulla Qahhor", "Said Ahmad"], a: 1 }
    ],
    matematika: [
      { q: "2x + 6 = 18 tenglamaning ildizini toping.", opts: ["4", "5", "6", "7"], a: 2 },
      { q: "Uchburchakning ichki burchaklari yig‘indisi necha gradus?", opts: ["90°", "180°", "270°", "360°"], a: 1 },
      { q: "√144 + √81 ifodaning qiymatini toping.", opts: ["19", "20", "21", "22"], a: 2 },
      { q: "Tomoni 7 sm bo‘lgan kvadratning yuzini toping.", opts: ["28 sm²", "49 sm²", "14 sm²", "42 sm²"], a: 1 },
      { q: "25% ni oddiy kasr ko‘rinishida yozing.", opts: ["1/2", "1/3", "1/4", "1/5"], a: 2 },
      { q: "3³ + 2⁴ ning qiymati nechaga teng?", opts: ["41", "43", "45", "39"], a: 1 },
      { q: "Radiusi 5 sm bo‘lgan doiraning diametri qancha?", opts: ["5 sm", "10 sm", "15 sm", "25 sm"], a: 1 },
      { q: "5! (5 faktorial) nechaga teng?", opts: ["60", "100", "120", "150"], a: 2 },
      { q: "log₂(32) ning qiymatini toping.", opts: ["4", "5", "6", "8"], a: 1 },
      { q: "To‘g‘ri to‘rtburchakning tomonlari 6 sm va 8 sm. Perimetrini toping.", opts: ["14 sm", "24 sm", "28 sm", "48 sm"], a: 2 }
    ],
    tarix: [
      { q: "O‘zbekiston Respublikasi Mustaqilligi qachon e’lon qilingan?", opts: ["1991-yil 31-avgust", "1991-yil 8-dekabr", "1992-yil 1-sentabr", "1990-yil 20-iyun"], a: 0 },
      { q: "Amir Temur qachon tavallud topgan?", opts: ["1334-yil", "1336-yil", "1340-yil", "1370-yil"], a: 1 },
      { q: "O‘zbekiston Respublikasi Konstitutsiyasi qachon qabul qilingan?", opts: ["1991-yil 1-sentabr", "1992-yil 8-dekabr", "1993-yil 2-iyul", "1992-yil 10-dekabr"], a: 1 },
      { q: "Mirzo Ulug‘bek rasadxonasi qaysi shaharda qurilgan?", opts: ["Buxoro", "Xiva", "Samarqand", "Toshkent"], a: 2 },
      { q: "«Boburnoma» asarining muallifi kim?", opts: ["Alisher Navoiy", "Zahiriddin Muhammad Bobur", "Abulg‘ozi Bahodirxon", "Ogahiy"], a: 1 },
      { q: "O‘zbekiston BMTga qachon a’zo bo‘lgan?", opts: ["1991-yil 31-avgust", "1992-yil 2-mart", "1993-yil 1-yanvar", "1992-yil 8-dekabr"], a: 1 },
      { q: "Buyuk Ipak yo‘li qaysi asrda shakllangan?", opts: ["Mil. avv. II asr", "Mil. II asr", "Mil. V asr", "Mil. avv. V asr"], a: 0 },
      { q: "Jaloliddin Manguberdi qaysi davlat shahzodasi bo‘lgan?", opts: ["Qoraxoniylar", "Xorazmshohlar", "Somoniylar", "Temuriylar"], a: 1 },
      { q: "Buxoro amirligiga qaysi sulola asos solgan?", opts: ["Shayboniylar", "Ashtarxoniylar", "Mang‘itlar", "Qo‘ng‘irotlar"], a: 2 },
      { q: "O‘zbekistonda milliy valyuta — so‘m qachon muomalaga kiritilgan?", opts: ["1992-yil 1-iyul", "1993-yil 15-noyabr", "1994-yil 1-iyul", "1995-yil 1-yanvar"], a: 2 }
    ],
    ingliz: [
      { q: "Choose the correct form: She ___ to school every day.", opts: ["go", "goes", "going", "gone"], a: 1 },
      { q: "What is the past tense of 'write'?", opts: ["writed", "written", "wrote", "writing"], a: 2 },
      { q: "Choose the synonym of 'happy':", opts: ["Sad", "Glad", "Angry", "Tired"], a: 1 },
      { q: "There ___ many books on the table.", opts: ["is", "are", "was", "be"], a: 1 },
      { q: "He is interested ___ learning English.", opts: ["on", "at", "in", "for"], a: 2 },
      { q: "Choose the correct article: ___ apple a day keeps the doctor away.", opts: ["A", "An", "The", "No article"], a: 1 },
      { q: "Which word is a noun?", opts: ["Quickly", "Beautiful", "Freedom", "Run"], a: 2 },
      { q: "They have lived here ___ 2015.", opts: ["for", "since", "from", "at"], a: 1 },
      { q: "If it rains, we ___ stay at home.", opts: ["would", "will", "did", "had"], a: 1 },
      { q: "What is the plural of 'child'?", opts: ["childs", "childes", "children", "childrens"], a: 2 }
    ],
    pedagogika: [
      { q: "Ta’lim jarayonida o‘quvchining faolligini oshiruvchi metodlar qanday ataladi?", opts: ["Passiv metodlar", "Interfaol metodlar", "Nazorat metodlari", "Ma’ruza metodi"], a: 1 },
      { q: "Blum taksonomiyasining eng yuqori bosqichi qaysi?", opts: ["Bilish", "Tushunish", "Qo‘llash", "Yaratish (ijod qilish)"], a: 3 },
      { q: "O‘quvchilarning bilim darajasini dars davomida muntazam kuzatib borish nima deyiladi?", opts: ["Formativ baholash", "Summativ baholash", "Yakuniy imtihon", "Attestatsiya"], a: 0 },
      { q: "«Klaster» metodi asosan qaysi ko‘nikmani rivojlantiradi?", opts: ["Faqat yodlashni", "Mantiqiy bog‘liqlik va fikrni tizimlashtirishni", "Jismoniy faollikni", "Husnixatni"], a: 1 },
      { q: "Darsning maqsadi qaysi mezonlarga (SMART) javob berishi kerak?", opts: ["Aniq, o‘lchanadigan, erishiladigan, dolzarb, vaqt bilan chegaralangan", "Faqat umumiy va qisqa", "Faqat darslikdagi sarlavha", "O‘qituvchi xohishiga ko‘ra"], a: 0 },
      { q: "Pedagogning kasbiy standarti nimani belgilaydi?", opts: ["Faqat ish haqini", "O‘qituvchining kasbiy kompetensiyalari va majburiyatlarini", "Maktab ta’mirini", "Dars jadvalini"], a: 1 },
      { q: "O‘quvchiga individual yondashuv nimani anglatadi?", opts: ["Barchaga bir xil topshiriq berish", "Har bir o‘quvchining qobiliyati va xususiyatini hisobga olish", "Faqat a’lochilar bilan ishlash", "Mustaqil ishni bekor qilish"], a: 1 },
      { q: "Refleksiya bosqichi darsning qaysi qismida o‘tkaziladi?", opts: ["Dars boshida", "Dars yakunida", "Tanaffusda", "Faqat chorak oxirida"], a: 1 }
    ],
    ochiqOnaTili: [
      { q: "«O‘tkan kunlar» romani bosh qahramoni (erkak) ismini yozing:", answers: ["otabek"] },
      { q: "Alisher Navoiy tug‘ilgan shahar nomini yozing:", answers: ["hirot", "xirot"] },
      { q: "O‘zbek tilida nechta kelishik bor? (raqamda yozing):", answers: ["6", "6 ta"] },
      { q: "«Shum bola» qissasining muallifi familiyasini yozing:", answers: ["g'ulom", "gulom", "g‘ulom", "g'afur g'ulom", "gafur gulom"] },
      { q: "Ma’nodosh so‘zlar tilshunoslikda nima deb ataladi?", answers: ["sinonim", "sinonimlar"] },
      { q: "Qarama-qarshi ma’noli so‘zlar nima deb ataladi?", answers: ["antonim", "antonimlar"] },
      { q: "O‘zbek tilida nechta unli tovush bor? (raqamda yozing):", answers: ["6", "6 ta"] },
      { q: "«Sariq devni minib» asarining muallifi familiyasini yozing:", answers: ["to'xtaboyev", "toxtaboyev", "to‘xtaboyev", "xudoyberdi to'xtaboyev"] },
      { q: "Gapda ish-harakatni bajaruvchi shaxs yoki narsani bildiruvchi bosh bo‘lak:", answers: ["ega"] },
      { q: "«Xamsa» so‘zining ma’nosi necha sonini bildiradi? (raqamda):", answers: ["5", "besh"] }
    ],
    ochiqMatematika: [
      { q: "12 × 12 nechaga teng?", answers: ["144"] },
      { q: "3x = 27 bo‘lsa, x ning qiymatini yozing:", answers: ["9"] },
      { q: "To‘g‘ri burchak necha gradusga teng? (faqat son):", answers: ["90"] },
      { q: "100 ning 15 foizi nechaga teng?", answers: ["15"] },
      { q: "√225 ning qiymatini yozing:", answers: ["15"] },
      { q: "2⁵ (2 ning 5-darajasi) nechaga teng?", answers: ["32"] },
      { q: "Tomoni 9 sm bo‘lgan kvadratning perimetri necha sm? (faqat son):", answers: ["36"] },
      { q: "4! (4 faktorial) qiymatini yozing:", answers: ["24"] },
      { q: "x - 14 = 26 tenglamaning ildizini yozing:", answers: ["40"] },
      { q: "1 soat necha daqiqa? (faqat son):", answers: ["60"] }
    ]
  };

  function expandQuestions(list, count, blockName, weight, type = "mcq") {
    const out = [];
    for (let i = 0; i < count; i++) {
      const src = list[i % list.length];
      out.push({
        type: type,
        block: blockName,
        weight: weight,
        q: src.q,
        opts: src.opts ? src.opts.slice() : null,
        a: src.a,
        answers: src.answers ? src.answers.slice() : null
      });
    }
    return out;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normAns(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[‘’`´']/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const pad = (n) => (n < 10 ? "0" + n : "" + n);
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
  }

  // === CSS STILLAR ===
  const style = document.createElement("style");
  style.textContent = `
    #ex-overlay {
      position: fixed;
      inset: 0;
      z-index: 9980;
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      display: none;
      flex-direction: column;
      overflow-y: auto;
      padding: 14px 14px 32px;
      box-sizing: border-box;
    }
    #ex-overlay.open { display: flex; }

    .ex-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 14px;
      position: sticky;
      top: 0;
      background: var(--bg-color, #ffffff);
      padding: 6px 0 10px;
      z-index: 10;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    }
    .ex-back {
      border: 1px solid var(--border-color, #d1d5db);
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      padding: 7px 12px;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .ex-title {
      font-size: 16px;
      font-weight: 800;
      margin: 0;
      flex: 1;
      text-align: center;
    }
    .ex-timer {
      font-size: 14px;
      font-weight: 800;
      padding: 6px 10px;
      border-radius: 10px;
      background: rgba(36, 129, 204, 0.14);
      color: var(--accent-color, #2481cc);
      font-variant-numeric: tabular-nums;
    }
    .ex-timer.danger {
      background: rgba(231, 76, 60, 0.16);
      color: #e74c3c;
    }

    .ex-card {
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 16px;
      padding: 15px;
      margin-bottom: 12px;
    }
    .ex-card-title {
      font-size: 16px;
      font-weight: 800;
      margin: 0 0 6px;
    }
    .ex-meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 8px 0 12px;
    }
    .ex-pill {
      font-size: 11px;
      font-weight: 700;
      padding: 4px 9px;
      border-radius: 8px;
      background: var(--bg-color, #ffffff);
      border: 1px solid var(--border-color, #e5e7eb);
      color: var(--text-color, #1c1c1e);
    }
    .ex-select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--border-color, #d1d5db);
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 10px;
      box-sizing: border-box;
    }
    .ex-btn {
      width: 100%;
      padding: 13px;
      border: none;
      border-radius: 12px;
      background: var(--accent-color, #2481cc);
      color: #ffffff;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
    }
    .ex-btn-green { background: #2ecc71; color: #fff; }
    .ex-btn-outline {
      background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e);
      border: 1px solid var(--border-color, #d1d5db);
    }

    .ex-q-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      max-height: 110px;
      overflow-y: auto;
      padding: 8px;
      border-radius: 12px;
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
      margin-bottom: 12px;
    }
    .ex-q-num {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      border: 1px solid var(--border-color, #d1d5db);
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .ex-q-num.answered {
      background: var(--accent-color, #2481cc);
      color: #fff;
      border-color: var(--accent-color, #2481cc);
    }
    .ex-q-num.current {
      outline: 2.5px solid #f39c12;
      outline-offset: 1px;
    }

    .ex-q-box {
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 16px;
      padding: 16px;
      margin-bottom: 12px;
    }
    .ex-q-badge {
      font-size: 12px;
      font-weight: 700;
      color: var(--accent-color, #2481cc);
      margin-bottom: 8px;
    }
    .ex-q-text {
      font-size: 16px;
      font-weight: 700;
      line-height: 1.45;
      margin-bottom: 14px;
    }
    .ex-opt {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px;
      margin-bottom: 8px;
      border-radius: 12px;
      border: 1.5px solid var(--border-color, #d1d5db);
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      font-size: 14px;
      font-weight: 600;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
    }
    .ex-opt.selected {
      border-color: var(--accent-color, #2481cc);
      background: rgba(36, 129, 204, 0.12);
    }
    .ex-opt-letter {
      width: 26px;
      height: 26px;
      border-radius: 8px;
      background: var(--secondary-bg, #f4f5f7);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 12px;
      flex-shrink: 0;
    }
    .ex-opt.selected .ex-opt-letter {
      background: var(--accent-color, #2481cc);
      color: #fff;
    }
    .ex-open-input {
      width: 100%;
      padding: 12px;
      border-radius: 12px;
      border: 1.5px solid var(--accent-color, #2481cc);
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #1c1c1e);
      font-size: 15px;
      font-weight: 600;
      box-sizing: border-box;
      outline: none;
    }
    .ex-nav-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 10px;
    }

    .ex-res-hero {
      text-align: center;
      padding: 20px 16px;
      border-radius: 18px;
      background: linear-gradient(135deg, var(--accent-color, #2481cc), #1a73e8);
      color: #fff;
      margin-bottom: 12px;
    }
    .ex-res-score { font-size: 32px; font-weight: 900; margin: 6px 0; }
    .ex-res-grade {
      display: inline-block;
      padding: 5px 12px;
      border-radius: 20px;
      background: rgba(255,255,255,0.22);
      font-size: 13px;
      font-weight: 700;
      margin-top: 4px;
    }
    .ex-stats-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }
    .ex-stat-box {
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 12px;
      padding: 10px 6px;
      text-align: center;
    }
    .ex-stat-box strong { display: block; font-size: 18px; }
    .ex-stat-box span { font-size: 11px; color: var(--hint-color, #6b7280); }
    .ex-rev-item {
      background: var(--secondary-bg, #f4f5f7);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 12px;
      padding: 12px;
      margin-bottom: 8px;
      font-size: 13px;
    }
  `;
  document.head.appendChild(style);

  // Overlay konteyneri
  const overlay = document.createElement("div");
  overlay.id = "ex-overlay";
  document.body.appendChild(overlay);

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function closeExams() {
    stopTimer();
    state = null;
    overlay.classList.remove("open");
  }

  // === 1. IMTIHONLAR MENYUSI ===
  function renderHub() {
    stopTimer();
    state = null;

    overlay.innerHTML = `
      <div class="ex-top">
        <button class="ex-back" id="ex-close-btn">← Orqaga</button>
        <h2 class="ex-title">🎓 Rasmiy imtihonlar</h2>
        <div style="width:64px;"></div>
      </div>

      <!-- 1. DTM -->
      <div class="ex-card">
        <h3 class="ex-card-title">🏛️ DTM (Oliy ta’limga kirish)</h3>
        <div class="ex-meta-row">
          <span class="ex-pill">📝 90 ta savol (5 fan)</span>
          <span class="ex-pill">⏱️ 180 daqiqa (3 soat)</span>
          <span class="ex-pill">🎯 Maks: 189.0 ball</span>
        </div>
        <select class="ex-select" id="ex-dtm-dir">
          <option value="filologiya">Yo‘nalish: Ona tili va adabiyot + Ingliz tili</option>
          <option value="iqtisod">Yo‘nalish: Matematika + Ingliz tili</option>
          <option value="huquq">Yo‘nalish: Tarix + Ona tili va adabiyot</option>
        </select>
        <button class="ex-btn" id="ex-start-dtm">DTM imtihonini boshlash</button>
      </div>

      <!-- 2. MILLIY SERTIFIKAT -->
      <div class="ex-card">
        <h3 class="ex-card-title">📜 Milliy sertifikat (Rasch tizimi)</h3>
        <div class="ex-meta-row">
          <span class="ex-pill">📝 45 ta savol (35 yopiq + 10 ochiq)</span>
          <span class="ex-pill">⏱️ 150 daqiqa</span>
          <span class="ex-pill">🏅 A+ / A / B+ / B / C+ / C</span>
        </div>
        <select class="ex-select" id="ex-cert-subj">
          <option value="onaTili">Fan: Ona tili va adabiyot</option>
          <option value="matematika">Fan: Matematika</option>
        </select>
        <button class="ex-btn" id="ex-start-cert">Milliy sertifikatni boshlash</button>
      </div>

      <!-- 3. TOIFA (ATTESTATSIYA) -->
      <div class="ex-card">
        <h3 class="ex-card-title">👩‍🏫 Malaka toifasi (Attestatsiya)</h3>
        <div class="ex-meta-row">
          <span class="ex-pill">📝 50 ta savol</span>
          <span class="ex-pill">⏱️ 90 daqiqa</span>
          <span class="ex-pill">🎯 Maks: 100 ball (Oliy/1/2-toifa)</span>
        </div>
        <select class="ex-select" id="ex-toifa-subj">
          <option value="onaTili">Mutaxassislik: Ona tili va adabiyot</option>
          <option value="matematika">Mutaxassislik: Matematika</option>
          <option value="tarix">Mutaxassislik: Tarix</option>
          <option value="ingliz">Mutaxassislik: Ingliz tili</option>
        </select>
        <button class="ex-btn" id="ex-start-toifa">Toifa imtihonini boshlash</button>
      </div>
    `;

    document.getElementById("ex-close-btn").onclick = closeExams;

    // DTM boshlash
    document.getElementById("ex-start-dtm").onclick = () => {
      const dir = document.getElementById("ex-dtm-dir").value;
      let sub1Name = "Ona tili va adabiyot", sub1Bank = BANK.onaTili;
      let sub2Name = "Ingliz tili", sub2Bank = BANK.ingliz;

      if (dir === "iqtisod") {
        sub1Name = "Matematika"; sub1Bank = BANK.matematika;
        sub2Name = "Ingliz tili"; sub2Bank = BANK.ingliz;
      } else if (dir === "huquq") {
        sub1Name = "Tarix"; sub1Bank = BANK.tarix;
        sub2Name = "Ona tili va adabiyot"; sub2Bank = BANK.onaTili;
      }

      const questions = [
        ...expandQuestions(BANK.onaTili, 10, "Majburiy: Ona tili (1.1 ball)", 1.1, "mcq"),
        ...expandQuestions(BANK.matematika, 10, "Majburiy: Matematika (1.1 ball)", 1.1, "mcq"),
        ...expandQuestions(BANK.tarix, 10, "Majburiy: O‘zbekiston tarixi (1.1 ball)", 1.1, "mcq"),
        ...expandQuestions(sub1Bank, 30, "1-asosiy fan: " + sub1Name + " (3.1 ball)", 3.1, "mcq"),
        ...expandQuestions(sub2Bank, 30, "2-asosiy fan: " + sub2Name + " (2.1 ball)", 2.1, "mcq")
      ];

      startExam({
        mode: "dtm",
        title: "DTM Imtihoni",
        durationSec: 180 * 60,
        questions: questions
      });
    };

    // Milliy sertifikat boshlash
    document.getElementById("ex-start-cert").onclick = () => {
      const subj = document.getElementById("ex-cert-subj").value;
      const isMath = subj === "matematika";
      const mcqBank = isMath ? BANK.matematika : BANK.onaTili;
      const openBank = isMath ? BANK.ochiqMatematika : BANK.ochiqOnaTili;
      const subjTitle = isMath ? "Matematika" : "Ona tili va adabiyot";

      const questions = [
        ...expandQuestions(mcqBank, 35, subjTitle + " • Yopiq test (1–35)", 1.5, "mcq"),
        ...expandQuestions(openBank, 10, subjTitle + " • Ochiq yozma savol (36–45)", 2.25, "open")
      ];

      startExam({
        mode: "cert",
        title: "Milliy sertifikat: " + subjTitle,
        durationSec: 150 * 60,
        questions: questions
      });
    };

    // Toifa (Attestatsiya) boshlash
    document.getElementById("ex-start-toifa").onclick = () => {
      const subj = document.getElementById("ex-toifa-subj").value;
      const map = {
        onaTili: { name: "Ona tili va adabiyot", bank: BANK.onaTili },
        matematika: { name: "Matematika", bank: BANK.matematika },
        tarix: { name: "Tarix", bank: BANK.tarix },
        ingliz: { name: "Ingliz tili", bank: BANK.ingliz }
      };
      const chosen = map[subj] || map.onaTili;

      const questions = [
        ...expandQuestions(chosen.bank, 35, "Mutaxassislik: " + chosen.name + " (2 ball)", 2, "mcq"),
        ...expandQuestions(BANK.pedagogika, 10, "Pedagogik mahorat (2 ball)", 2, "mcq"),
        ...expandQuestions(BANK.pedagogika, 5, "Kasb standarti (2 ball)", 2, "mcq")
      ];

      startExam({
        mode: "toifa",
        title: "Attestatsiya: " + chosen.name,
        durationSec: 90 * 60,
        questions: questions
      });
    };
  }

  // === 2. IMTIHON JARAYONI ===
  function startExam(config) {
    stopTimer();
    state = {
      mode: config.mode,
      title: config.title,
      totalSec: config.durationSec,
      leftSec: config.durationSec,
      questions: config.questions,
      answers: new Array(config.questions.length).fill(null),
      currentIdx: 0
    };

    renderExamScreen();

    timerInterval = setInterval(() => {
      if (!state) { stopTimer(); return; }
      state.leftSec--;
      const tEl = document.getElementById("ex-timer-val");
      if (tEl) {
        tEl.textContent = "⏱️ " + formatTime(state.leftSec);
        tEl.classList.toggle("danger", state.leftSec <= 300);
      }
      if (state.leftSec <= 0) {
        stopTimer();
        finishExam();
      }
    }, 1000);
  }

  function renderExamScreen() {
    if (!state) return;
    const idx = state.currentIdx;
    const q = state.questions[idx];
    const total = state.questions.length;
    const answeredCount = state.answers.filter((a) => a !== null && String(a).trim() !== "").length;
    const letters = ["A", "B", "C", "D"];

    const qGridHtml = state.questions.map((_, i) => {
      const isAns = state.answers[i] !== null && String(state.answers[i]).trim() !== "";
      const cls = `ex-q-num ${isAns ? "answered" : ""} ${i === idx ? "current" : ""}`;
      return `<button type="button" class="${cls}" data-qidx="${i}">${i + 1}</button>`;
    }).join("");

    let bodyHtml = "";
    if (q.type === "mcq") {
      bodyHtml = q.opts.map((opt, oi) => {
        const sel = state.answers[idx] === oi ? "selected" : "";
        return `
          <button type="button" class="ex-opt ${sel}" data-opt="${oi}">
            <span class="ex-opt-letter">${letters[oi]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      }).join("");
    } else {
      const val = state.answers[idx] ? String(state.answers[idx]) : "";
      bodyHtml = `
        <input type="text" id="ex-open-inp" class="ex-open-input" placeholder="Javobingizni yozing..." value="${escapeHtml(val)}">
      `;
    }

    overlay.innerHTML = `
      <div class="ex-top">
        <button class="ex-back" id="ex-exit-btn">← Chiqish</button>
        <div class="ex-title" style="font-size:14px;">${escapeHtml(state.title)}</div>
        <div class="ex-timer ${state.leftSec <= 300 ? "danger" : ""}" id="ex-timer-val">⏱️ ${formatTime(state.leftSec)}</div>
      </div>

      <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px; color:var(--hint-color);">
        <span>Savollar (istalganiga o‘ting)</span>
        <strong>Belgilandi: ${answeredCount} / ${total}</strong>
      </div>
      <div class="ex-q-grid" id="ex-q-grid">${qGridHtml}</div>

      <div class="ex-q-box">
        <div class="ex-q-badge">${idx + 1}-savol • ${escapeHtml(q.block)}</div>
        <div class="ex-q-text">${escapeHtml(q.q)}</div>
        ${bodyHtml}
      </div>

      <div class="ex-nav-row">
        <button type="button" class="ex-btn ex-btn-outline" id="ex-prev-btn">← Oldingi</button>
        <button type="button" class="ex-btn" id="ex-next-btn">${idx < total - 1 ? "Keyingi →" : "1-savolga ↻"}</button>
      </div>
      <button type="button" class="ex-btn ex-btn-green" id="ex-finish-btn">✓ Imtihonni yakunlash</button>
    `;

    document.getElementById("ex-exit-btn").onclick = () => {
      renderHub();
    };

    overlay.querySelectorAll("[data-qidx]").forEach((btn) => {
      btn.onclick = () => {
        state.currentIdx = Number(btn.getAttribute("data-qidx"));
        renderExamScreen();
      };
    });

    if (q.type === "mcq") {
      overlay.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.onclick = () => {
          state.answers[idx] = Number(btn.getAttribute("data-opt"));
          renderExamScreen();
        };
      });
    } else {
      const inp = document.getElementById("ex-open-inp");
      if (inp) {
        inp.addEventListener("input", () => {
          state.answers[idx] = inp.value;
        });
      }
    }

    document.getElementById("ex-prev-btn").onclick = () => {
      state.currentIdx = idx > 0 ? idx - 1 : total - 1;
      renderExamScreen();
    };

    document.getElementById("ex-next-btn").onclick = () => {
      state.currentIdx = idx < total - 1 ? idx + 1 : 0;
      renderExamScreen();
    };

    document.getElementById("ex-finish-btn").onclick = () => {
      finishExam();
    };
  }

  // === 3. NATIJA VA RASMIY BAHOLASH ===
  function finishExam() {
    if (!state) return;
    stopTimer();

    const letters = ["A", "B", "C", "D"];
    let correct = 0, wrong = 0, skipped = 0;
    let earnedWeight = 0, maxWeight = 0;

    const reviewHtml = state.questions.map((q, i) => {
      maxWeight += q.weight;
      const uAns = state.answers[i];
      let status = "skip";

      if (q.type === "mcq") {
        if (uAns === null) {
          skipped++;
        } else if (uAns === q.a) {
          correct++;
          earnedWeight += q.weight;
          status = "ok";
        } else {
          wrong++;
          status = "bad";
        }
      } else {
        const clean = normAns(uAns);
        if (!clean) {
          skipped++;
        } else if (q.answers.some((a) => normAns(a) === clean)) {
          correct++;
          earnedWeight += q.weight;
          status = "ok";
        } else {
          wrong++;
          status = "bad";
        }
      }

      const icon = status === "ok" ? "✅" : status === "bad" ? "❌" : "⚪";
      const rightText = q.type === "mcq" ? `${letters[q.a]}) ${q.opts[q.a]}` : q.answers[0];
      const userText = uAns === null || String(uAns).trim() === ""
        ? "Javob berilmagan"
        : (q.type === "mcq" ? `${letters[uAns]}) ${q.opts[uAns]}` : String(uAns));

      return `
        <div class="ex-rev-item">
          <div style="font-weight:700; margin-bottom:4px;">${icon} ${i + 1}-savol. ${escapeHtml(q.q)}</div>
          <div style="color:var(--hint-color);">Sizning javobingiz: <strong>${escapeHtml(userText)}</strong></div>
          <div style="color:#2ecc71;">To‘g‘ri javob: <strong>${escapeHtml(rightText)}</strong></div>
        </div>
      `;
    }).join("");

    let mainScoreText = "";
    let gradeText = "";

    if (state.mode === "dtm") {
      const dtmBall = Math.round(earnedWeight * 10) / 10;
      mainScoreText = `${dtmBall.toFixed(1)} / 189.0 ball`;
      gradeText = dtmBall >= 150 ? "🏆 Grantga yuqori imkoniyat!" : dtmBall >= 100 ? "👍 Kontrakt / yaxshi natija" : "📚 Yanada ko‘proq tayyorlaning";
    } else if (state.mode === "cert") {
      const rasch = Math.round((earnedWeight / maxWeight) * 75 * 10) / 10;
      mainScoreText = `${rasch.toFixed(1)} ball (Rasch)`;
      if (rasch >= 70) gradeText = "A+ daraja (100% maksimal ball)";
      else if (rasch >= 65) gradeText = "A daraja (100% maksimal ball)";
      else if (rasch >= 60) gradeText = "B+ daraja";
      else if (rasch >= 55) gradeText = "B daraja";
      else if (rasch >= 50) gradeText = "C+ daraja";
      else if (rasch >= 46) gradeText = "C daraja";
      else gradeText = "Sertifikat berilmaydi (<46)";
    } else {
      const toifaBall = Math.round(earnedWeight * 10) / 10;
      mainScoreText = `${toifaBall} / 100 ball`;
      if (toifaBall >= 80) gradeText = "🏆 Oliy malaka toifasi (80+)";
      else if (toifaBall >= 70) gradeText = "🥇 Birinchi malaka toifasi (70–79)";
      else if (toifaBall >= 60) gradeText = "🥈 Ikkinchi malaka toifa (60–69)";
      else gradeText = "Attestatsiyadan o‘tmadi (<60)";
    }

    // Reyting va statistika uchun ballni saqlash
    try {
      const oldScore = parseInt(localStorage.getItem("app_score") || "0", 10) || 0;
      const oldTests = parseInt(localStorage.getItem("app_tests") || "0", 10) || 0;
      localStorage.setItem("app_score", String(oldScore + correct * 10));
      localStorage.setItem("app_tests", String(oldTests + 1));
      if (typeof window.updateStatsUI === "function") window.updateStatsUI();
    } catch (e) {}

    const spentSec = state.totalSec - state.leftSec;

    overlay.innerHTML = `
      <div class="ex-top">
        <button class="ex-back" id="ex-res-hub">← Imtihonlar</button>
        <h2 class="ex-title">Natija tahlili</h2>
        <div style="width:64px;"></div>
      </div>

      <div class="ex-res-hero">
        <div style="font-size:13px; opacity:0.9;">${escapeHtml(state.title)}</div>
        <div class="ex-res-score">${mainScoreText}</div>
        <div class="ex-res-grade">${gradeText}</div>
        <div style="font-size:12px; opacity:0.85; margin-top:8px;">Sarflangan vaqt: ${formatTime(spentSec)}</div>
      </div>

      <div class="ex-stats-3">
        <div class="ex-stat-box"><strong style="color:#2ecc71;">${correct}</strong><span>To‘g‘ri</span></div>
        <div class="ex-stat-box"><strong style="color:#e74c3c;">${wrong}</strong><span>Noto‘g‘ri</span></div>
        <div class="ex-stat-box"><strong>${skipped}</strong><span>Tashlab ketildi</span></div>
      </div>

      <button type="button" class="ex-btn" id="ex-again-btn" style="margin-bottom:14px;">Boshqa imtihon tanlash</button>

      <h3 style="font-size:15px; margin:0 0 10px;">📋 Savollar tahlili</h3>
      <div>${reviewHtml}</div>
    `;

    document.getElementById("ex-res-hub").onclick = renderHub;
    document.getElementById("ex-again-btn").onclick = renderHub;

    if (window.Telegram?.WebApp?.HapticFeedback) {
      window.Telegram.WebApp.HapticFeedback.notificationOccurred("success");
    }
  }

  function openExamsHub() {
    overlay.classList.add("open");
    renderHub();
  }

  // home-catalog.js dagi "Imtihonlar" tugmasiga avtomatik ulanish
  function attachToExamsButton() {
    const btn = document.getElementById("hc-btn-exams");
    if (btn && btn.dataset.examBound !== "1") {
      btn.dataset.examBound = "1";
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        openExamsHub();
      };
    }
  }

  const watcher = setInterval(() => {
    attachToExamsButton();
    const btn = document.getElementById("hc-btn-exams");
    if (btn && btn.dataset.examBound === "1") {
      clearInterval(watcher);
    }
  }, 250);

  window.openOfficialExams = openExamsHub;
})();
