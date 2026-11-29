(function initInternationalExams() {
  const EXAMS = [
    {
      id: "ielts",
      name: "IELTS (Ingliz tili)",
      shortName: "IELTS",
      fullName: "International English Language Testing System",
      flag: "🇬🇧",
      badgeQuestions: "4 bo‘lim (80+ savol)",
      badgeTime: "2 soat 45 daqiqa",
      badgeScore: "Maks: Band 9.0",
      selectLabel: "Turi",
      options: ["Academic (Akademik)", "General Training (Umumiy)"],
      format: "Kompyuter (CD-IELTS) yoki Qog‘oz (PB-IELTS)",
      scoring: "Band 0.0 – 9.0 (0.5 qadam)",
      passRule: "O‘tish bali muassasaga bog‘liq (odatda 5.5 – 7.5+)",
      sections: [
        { name: "1. Listening (Tinglab tushunish)", minutes: 30, desc: "4 ta bo‘lim, 40 ta savol (+10 daq qog‘oz / +2 daq kompyuter).",
          q: "Listening Part 1: Mehmon 'triple room' so‘radi. Bu qanday xona?",
          opts: ["Bir kishilik", "Ikki kishilik", "Uch kishilik", "Lyuks"], ans: 2 },
        { name: "2. Reading (O‘qib tushunish)", minutes: 60, desc: "3 ta katta matn, 40 ta savol.",
          q: "Reading: Matnda narx haqida umuman aytilmagan bo‘lsa, 'The project was expensive' gapi nima bo‘ladi?",
          opts: ["TRUE", "FALSE", "NOT GIVEN", "PARTIALLY TRUE"], ans: 2 },
        { name: "3. Writing (Yozma ish)", minutes: 60, desc: "Task 1 (20 daq, min 150 so‘z) + Task 2 (40 daq, min 250 so‘z).",
          q: "Writing Task 2 da eng kamida nechta so‘z yozish shart?",
          opts: ["150 so‘z", "200 so‘z", "250 so‘z", "350 so‘z"], ans: 2 },
        { name: "4. Speaking (Gapirish)", minutes: 14, desc: "Part 1 (4-5 daq), Part 2 Cue Card (3-4 daq), Part 3 (4-5 daq).",
          q: "Speaking Part 2 (Cue Card) da tayyorlanishga qancha vaqt beriladi?",
          opts: ["30 soniya", "1 daqiqa", "2 daqiqa", "3 daqiqa"], ans: 1 }
      ]
    },
    {
      id: "tys",
      name: "TYS (Turk tili)",
      shortName: "TYS",
      fullName: "Türkçe Yeterlik Sınavı (Yunus Emre Enstitüsü)",
      flag: "🇹🇷",
      badgeQuestions: "4 bo‘lim (3 oturum)",
      badgeTime: "180 daqiqa (3 soat)",
      badgeScore: "Maks: 100 ball (B2–C2)",
      selectLabel: "Maqsad daraja",
      options: ["B2 (55–70 ball)", "C1 (71–88 ball)", "C2 (89–100 ball)"],
      format: "3 ta sessiya (Oturum) — Qog‘oz yoki Kompyuter",
      scoring: "100 ball: 55–70 (B2), 71–88 (C1), 89–100 (C2)",
      passRule: "Har bir ko‘nikmadan kamida 50% olish shart",
      sections: [
        { name: "1-Oturum: Okuma (O‘qish)", minutes: 60, desc: "40 ta test savoli.",
          q: "'Bu kitap çok sürükleyici çıktı.' Gapda 'sürükleyici' nimani bildiradi?",
          opts: ["Zerikarli", "Juda qiziqarli va o‘ziga tortuvchi", "Qimmat", "Qisqa"], ans: 1 },
        { name: "1-Oturum: Dinleme (Tinglash)", minutes: 45, desc: "30 ta test savoli.",
          q: "'Hava parçalı bulutlu olacak' nimani anglatadi?",
          opts: ["Qor yog‘adi", "Havo qisman bulutli bo‘ladi", "Jazirama issiq", "Tuman tushadi"], ans: 1 },
        { name: "2-Oturum: Yazma (Yozish)", minutes: 60, desc: "1-topshiriq (20 daq) + 2-topshiriq (40 daq).",
          q: "TYS Yazma bo‘limi nechta topshiriqdan iborat?",
          opts: ["1 ta", "2 ta", "3 ta", "4 ta"], ans: 1 },
        { name: "3-Oturum: Konuşma (Gapirish)", minutes: 15, desc: "Bağımsız (5 daq) + Karşılıklı (10 daq).",
          q: "TYS da C1 daraja olish uchun kamida necha ball kerak?",
          opts: ["55 ball", "65 ball", "71 ball", "89 ball"], ans: 2 }
      ]
    },
    {
      id: "tomer",
      name: "TÖMER (Ankara Üniversitesi)",
      shortName: "TÖMER",
      fullName: "Ankara Üniversitesi TÖMER Sertifika / Diploma Sınavı",
      flag: "🇹🇷",
      badgeQuestions: "4 ko‘nikma (25×4)",
      badgeTime: "150 – 180 daqiqa",
      badgeScore: "Maks: 100 ball",
      selectLabel: "Daraja",
      options: ["A1 – A2 (Boshlang‘ich)", "B1 – B2 (O‘rta)", "C1 (Diploma Sınavı)"],
      format: "4 ko‘nikma — yuzma-yuz yoki onlayn",
      scoring: "100 ball (har bir ko‘nikma 25 balldan)",
      passRule: "Umumiy kamida 60–65 ball",
      sections: [
        { name: "1. Okuduğunu Anlama", minutes: 45, desc: "Matnlar va grammatik topshiriqlar.",
          q: "'Saat 8’de buluşalım, sakın geç ___!'", opts: ["kalma", "kaldın", "kalacak", "kalıyor"], ans: 0 },
        { name: "2. Dinlediğini Anlama", minutes: 35, desc: "Audio yozuvlar (2 marta eshittiriladi).",
          q: "TÖMER Dinleme bo‘limida audio odatda necha marta qo‘yiladi?",
          opts: ["1 marta", "2 marta", "3 marta", "Cheklanmagan"], ans: 1 },
        { name: "3. Yazılı Anlatım", minutes: 45, desc: "Insho yoki rasmiy/norasmiy xat.",
          q: "TÖMER da har bir ko‘nikma umumiy balning necha foizi?",
          opts: ["10%", "20%", "25%", "50%"], ans: 2 },
        { name: "4. Sözlü Anlatım (Gapirish)", minutes: 15, desc: "Suhbat + mustaqil nutq.",
          q: "TÖMER Diploma Sınavı qaysi darajani tasdiqlaydi?",
          opts: ["A1", "B1", "C1 (Oliy daraja)", "A2"], ans: 2 }
      ]
    },
    {
      id: "torfl",
      name: "TORFL / ТРКИ (Rus tili)",
      shortName: "TORFL",
      fullName: "Тест по русскому языку как иностранному",
      flag: "🇷🇺",
      badgeQuestions: "5 ta subtest",
      badgeTime: "210 – 270 daqiqa",
      badgeScore: "O‘tish: 66%+",
      selectLabel: "Daraja",
      options: ["ТЭУ (A1)", "ТБУ (A2)", "ТРКИ-1 (B1)", "ТРКИ-2 (B2)", "ТРКИ-3 (C1)", "ТРКИ-4 (C2)"],
      format: "5 ta subtest (1 yoki 2 kun davomida)",
      scoring: "Har bir subtest 100% dan baholanadi",
      passRule: "Har bir subtest 66%+ (1 ta subtest 60–65% bo‘lishi mumkin)",
      sections: [
        { name: "1. Лексика. Грамматика", minutes: 60, desc: "B1: 60 daq, B2: 90 daq.",
          q: "'Студент успешно сдал экзамен ___ русскому языку.'", opts: ["по", "на", "в", "о"], ans: 0 },
        { name: "2. Чтение", minutes: 50, desc: "Matnlar tahlili (20–25 savol).",
          q: "ТРКИ da nechta majburiy subtest bor?", opts: ["3 ta", "4 ta", "5 ta", "6 ta"], ans: 2 },
        { name: "3. Аудирование", minutes: 30, desc: "Audio matnlar va dialoglar.",
          q: "ТРКИ dan o‘tish uchun minimal chegara necha foiz?", opts: ["50%", "60%", "66%", "75%"], ans: 2 },
        { name: "4. Письмо", minutes: 60, desc: "Bayon, xat yoki esse.",
          q: "1 ta subtest 62%, qolgan 4 tasi 70%+ bo‘lsa o‘tadimi?",
          opts: ["Ha, o‘tadi", "Yo‘q", "Faqat A1 da", "Sertifikat berilmaydi"], ans: 0 },
        { name: "5. Говорение", minutes: 30, desc: "Dialog va erkin mavzuda suhbat.",
          q: "ТРКИ-2 qaysi CEFR darajasiga teng?", opts: ["A2", "B1", "B2", "C1"], ans: 2 }
      ]
    },
    {
      id: "spbu",
      name: "SPbU / СПбГУ (Davlat sertifikati)",
      shortName: "SPbU",
      fullName: "СПбГУ — ТРКИ (Sankt-Peterburg Davlat Universiteti)",
      flag: "🇷🇺",
      badgeQuestions: "5 ta subtest",
      badgeTime: "210 – 270 daqiqa",
      badgeScore: "QR-sertifikat (66%+)",
      selectLabel: "Daraja",
      options: ["ТЭУ (A1)", "ТБУ (A2)", "ТРКИ-1 (B1)", "ТРКИ-2 (B2)", "ТРКИ-3 (C1)", "ТРКИ-4 (C2)"],
      format: "Onlayn proktoring yoki imtihon markazida — 5 ta subtest",
      scoring: "Har bir subtest 100% (muddatsiz davlat sertifikati)",
      passRule: "Kamida 66% (yiqilgan subtestni alohida qayta topshirish mumkin)",
      sections: [
        { name: "1. Лексика и грамматика", minutes: 60, desc: "B1: 60 daq, B2: 90 daq.",
          q: "'Несмотря ___ плохую погоду, мы пошли гулять.'", opts: ["от", "на", "за", "к"], ans: 1 },
        { name: "2. Чтение", minutes: 50, desc: "Matn mazmunini tushunish.",
          q: "СПбГУ sertifikati qanday tekshiriladi?",
          opts: ["Telefon orqali", "QR-kod va rasmiy reestr orqali", "Tekshirib bo‘lmaydi", "Faqat Rossiyada"], ans: 1 },
        { name: "3. Аудирование", minutes: 30, desc: "Audio yozuvlar bo‘yicha test.",
          q: "1–2 ta subtestdan yiqilsa nima bo‘ladi?",
          opts: ["Hammasi qaytadan", "Faqat yiqilganlari 2 yil ichida qayta topshiriladi", "Bekor qilinadi", "Mumkin emas"], ans: 1 },
        { name: "4. Письмо", minutes: 60, desc: "Yozma topshiriqlar.",
          q: "СПбГУ ТРКИ sertifikatining amal qilish muddati qancha?",
          opts: ["1 yil", "2 yil", "Muddatsiz (бессрочно)", "5 yil"], ans: 2 },
        { name: "5. Говорение", minutes: 30, desc: "Ekzamenator bilan jonli/onlayn suhbat.",
          q: "СПбГУ ТРКИ-3 qaysi daraja?", opts: ["B1", "B2", "C1", "C2"], ans: 2 }
      ]
    },
    {
      id: "topik",
      name: "TOPIK (Koreys tili)",
      shortName: "TOPIK",
      fullName: "Test of Proficiency in Korean (NIIED)",
      flag: "🇰🇷",
      badgeQuestions: "70 – 104 savol",
      badgeTime: "100 / 180 daqiqa",
      badgeScore: "Maks: 200 / 300 ball",
      selectLabel: "Turi",
      options: ["TOPIK I (1–2 daraja • 100 daq)", "TOPIK II (3–6 daraja • 180 daq)"],
      format: "Qog‘oz (PBT) yoki IBT (kompyuter)",
      scoring: "TOPIK I: 200 ball | TOPIK II: 300 ball",
      passRule: "Jami ball bo‘yicha daraja (amal qilish muddati 2 yil)",
      sections: [
        { name: "1. 듣기 (Listening)", minutes: 60, desc: "TOPIK I: 40 daq (30 savol) | TOPIK II: 60 daq (50 savol).",
          q: "'책을 빌리러 왔습니다.' Bu qayer?",
          opts: ["병원 (Shifoxona)", "도서관 (Kutubxona)", "은행 (Bank)", "식당 (Oshxona)"], ans: 1 },
        { name: "2. 쓰기 (Writing — TOPIK II)", minutes: 50, desc: "4 ta savol: 51–52, 53 (200–300 belgi), 54 (600–700 belgi).",
          q: "TOPIK II 54-savol (esse) da qancha belgi yoziladi?",
          opts: ["100–200", "200–300", "600–700", "1000–1200"], ans: 2 },
        { name: "3. 읽기 (Reading)", minutes: 70, desc: "TOPIK I: 60 daq (40 savol) | TOPIK II: 70 daq (50 savol).",
          q: "TOPIK II 6-daraja uchun kamida necha ball kerak?",
          opts: ["150", "190", "210", "230"], ans: 3 }
      ]
    },
    {
      id: "eps-topik",
      name: "EPS-TOPIK (Koreya ishchi viza)",
      shortName: "EPS-TOPIK",
      fullName: "Employment Permit System — TOPIK (HRD Korea)",
      flag: "🇰🇷",
      badgeQuestions: "40 ta savol (2 bo‘lim)",
      badgeTime: "50 daqiqa",
      badgeScore: "Maks: 200 ball",
      selectLabel: "Soha",
      options: ["Ishlab chiqarish", "Qishloq xo‘jaligi", "Qurilish", "Xizmat ko‘rsatish"],
      format: "UBT (Planshet) / CBT + 2-bosqich Skills Test",
      scoring: "200 ball (40 savol × 5 ball)",
      passRule: "Minimal 110/200 ball va kvota bo‘yicha tanlov",
      sections: [
        { name: "1. 읽기 (Reading)", minutes: 25, desc: "20 ta savol (xavfsizlik belgilari, ish joyi qoidalari).",
          q: "'안전모를 쓰세요' nimani bildiradi?",
          opts: ["Qo‘lqop kiying", "Himoya kaskasini kiying", "Chekish taqiqlanadi", "Kirish mumkin emas"], ans: 1 },
        { name: "2. 듣기 (Listening)", minutes: 25, desc: "20 ta savol (dialoglar va ko‘rsatmalar).",
          q: "EPS-TOPIK jami nechta savol va necha daqiqa?",
          opts: ["40 savol, 50 daq", "50 savol, 70 daq", "70 savol, 100 daq", "30 savol, 40 daq"], ans: 0 }
      ]
    },
    {
      id: "sejong",
      name: "Sejong instituti sertifikati (SKA)",
      shortName: "Sejong (SKA)",
      fullName: "Sejong Korean Language Assessment",
      flag: "🇰🇷",
      badgeQuestions: "4 ko‘nikma",
      badgeTime: "145 – 150 daqiqa",
      badgeScore: "Daraja: 1A – 4B",
      selectLabel: "Daraja",
      options: ["1A – 1B (CEFR A1)", "2A – 2B (CEFR A2)", "3A – 3B (CEFR B1)", "4A – 4B (CEFR B2)"],
      format: "IBT (Kompyuter) yoki PBT — 4 ko‘nikma",
      scoring: "4 ko‘nikma bo‘yicha umumiy daraja (1A–4B)",
      passRule: "Amaliy muloqot va gapirish ko‘nikmalarini baholaydi",
      sections: [
        { name: "1. 듣기 (Listening)", minutes: 40, desc: "Kundalik audio topshiriqlar.",
          q: "Sejong (SKA) nechta ko‘nikmani tekshiradi?",
          opts: ["2 ta", "3 ta", "4 ta (Tinglash, O‘qish, Yozish, Gapirish)", "Faqat gapirish"], ans: 2 },
        { name: "2. 읽기 (Reading)", minutes: 50, desc: "Kundalik va ijtimoiy matnlar.",
          q: "SKA ning TOPIK dan asosiy farqi nimada?",
          opts: ["Faqat ishchilar uchun", "Gapirish (Speaking) majburiy", "Yozish yo‘q", "Faqat Koreyada"], ans: 1 },
        { name: "3. 쓰기 (Writing)", minutes: 40, desc: "Amaliy yozma topshiriqlar.",
          q: "Sejong (SKA) darajalari qaysi oraliqda?",
          opts: ["1A – 4B (A1–B2)", "Faqat C1–C2", "1 – 10", "Faqat A1"], ans: 0 },
        { name: "4. 말하기 (Speaking)", minutes: 20, desc: "Mikrofon orqali og‘zaki javoblar.",
          q: "Koreys tilida rasmiy 'Rahmat' qanday aytiladi?",
          opts: ["안녕하세요", "감사합니다", "죄송합니다", "안녕히 가세요"], ans: 1 }
      ]
    },
    {
      id: "alpt",
      name: "ALPT (Arab tili)",
      shortName: "ALPT",
      fullName: "Arabic Language Proficiency Test (Fusha)",
      flag: "🇸🇦",
      badgeQuestions: "5 ta bo‘lim",
      badgeTime: "165 daqiqa (2s 45d)",
      badgeScore: "Shkala: ACTFL",
      selectLabel: "Format",
      options: ["Kompyuter (CBT — Adabiy arab tili / Fusha)"],
      format: "Kompyuter (CBT) — 5 ta bo‘lim",
      scoring: "ACTFL shkalasiga mos daraja (Novice – Superior)",
      passRule: "Barcha 5 ta bo‘lim bo‘yicha umumiy daraja",
      sections: [
        { name: "1. Listening", minutes: 30, desc: "Fusha tilidagi audio dialoglar.",
          q: "ALPT arab tilining qaysi shaklida o‘tkaziladi?",
          opts: ["Misr lahjasida", "Adabiy arab tilida (Fusha)", "Suriya lahjasida", "Faqat qadimgi"], ans: 1 },
        { name: "2. Reading", minutes: 45, desc: "Matnlarni o‘qib tushunish.",
          q: "'الكتاب مفيد' nimani anglatadi?",
          opts: ["Kitob qimmat", "Kitob foydali", "Kitob eski", "Kitob katta"], ans: 1 },
        { name: "3. Structure (Grammatika)", minutes: 30, desc: "Nahv-Sarf va jumla tuzilishi.",
          q: "ALPT nechta asosiy bo‘limdan iborat?",
          opts: ["3 ta", "4 ta", "5 ta", "6 ta"], ans: 2 },
        { name: "4. Writing", minutes: 45, desc: "Arab tilida matn yozish.",
          q: "ALPT qaysi formatda topshiriladi?",
          opts: ["Faqat qog‘oz", "Kompyuterda (CBT)", "Faqat og‘zaki", "Telefon"], ans: 1 },
        { name: "5. Speaking", minutes: 15, desc: "Mikrofon orqali og‘zaki javob.",
          q: "ALPT qaysi xalqaro shkalaga moslashtirilgan?",
          opts: ["IELTS", "ACTFL", "TOPIK", "HSK"], ans: 1 }
      ]
    },
    {
      id: "actfl-arabic",
      name: "ACTFL Arabic (Arab tili)",
      shortName: "ACTFL Arabic",
      fullName: "ACTFL Arabic Proficiency Tests (OPI, WPT, RPT, LPT)",
      flag: "🇺🇸",
      badgeQuestions: "4 ta modul",
      badgeTime: "20 – 125 daqiqa",
      badgeScore: "Novice – Distinguished",
      selectLabel: "Modul",
      options: ["OPI / OPIc (Gapirish • 20–40 daq)", "WPT (Yozish • 80 daq)", "RPT (O‘qish • 50–125 daq)", "LPT (Tinglash • 50–125 daq)"],
      format: "Har bir ko‘nikma alohida sertifikatlanadi",
      scoring: "Novice, Intermediate, Advanced (L/M/H), Superior, Distinguished",
      passRule: "Har bir modul uchun alohida rasmiy daraja",
      sections: [
        { name: "1. OPI / OPIc (Gapirish)", minutes: 30, desc: "20–40 daqiqalik jonli intervyu.",
          q: "ACTFL OPI nimani baholaydi?",
          opts: ["Grammatika", "Og‘zaki nutq (Gapirish)", "Yozish", "Tarjima"], ans: 1 },
        { name: "2. WPT (Yozish)", minutes: 80, desc: "80 daqiqa, 4 ta yozma topshiriq.",
          q: "ACTFL WPT qancha davom etadi?",
          opts: ["40 daq", "60 daq", "80 daq", "120 daq"], ans: 2 },
        { name: "3. RPT (O‘qish)", minutes: 60, desc: "Adaptiv matnlar (50–125 daq).",
          q: "'Advanced High' dan keyingi daraja qaysi?",
          opts: ["Intermediate High", "Superior", "Novice High", "Master"], ans: 1 },
        { name: "4. LPT (Tinglash)", minutes: 60, desc: "Audio yozuvlar (50–125 daq).",
          q: "'Intermediate' nechta kichik darajaga bo‘linadi?",
          opts: ["2 ta", "3 ta (Low, Mid, High)", "4 ta", "Bo‘linmaydi"], ans: 1 }
      ]
    },
    {
      id: "cima",
      name: "CIMA / CGMA (Moliya)",
      shortName: "CIMA",
      fullName: "Chartered Institute of Management Accountants",
      flag: "📊",
      badgeQuestions: "4 bosqich (16 imtihon)",
      badgeTime: "90 / 120 / 180 daq",
      badgeScore: "Maks: 150 ball",
      selectLabel: "Bosqich",
      options: ["Cert BA (BA1–BA4 • 120 daq)", "Operational (E1, P1, F1 + OCS)", "Management (E2, P2, F2 + MCS)", "Strategic (E3, P3, F3 + SCS)"],
      format: "Pearson VUE (Markaz / OnVUE): Objective Tests + Case Study",
      scoring: "0 – 150 shkala (OT o‘tish: 100+, Case Study: 80+)",
      passRule: "OT istalgan vaqtda; Case Study yiliga 4 marta (Fev, May, Avg, Noy)",
      sections: [
        { name: "1. Cert BA (BA1–BA4)", minutes: 120, desc: "4 ta fan, har biri 120 daq, 60 savol.",
          q: "CIMA Objective Test o‘tish bali 150 dan nechta?", opts: ["80", "90", "100", "120"], ans: 2 },
        { name: "2. Operational (E1, P1, F1 + OCS)", minutes: 90, desc: "3 ta OT (90 daq) + OCS (180 daq).",
          q: "E, P, F Objective Testlari qancha davom etadi?", opts: ["60 daq", "90 daq", "120 daq", "180 daq"], ans: 1 },
        { name: "3. Management (E2, P2, F2 + MCS)", minutes: 90, desc: "3 ta OT (90 daq) + MCS (180 daq).",
          q: "CIMA Case Study o‘tish bali 150 dan nechta?", opts: ["60", "70", "80", "100"], ans: 2 },
        { name: "4. Strategic (E3, P3, F3 + SCS)", minutes: 180, desc: "3 ta OT (90 daq) + SCS (180 daq).",
          q: "Case Study yiliga necha marta o‘tkaziladi?",
          opts: ["Har kuni", "2 marta", "4 marta (Fev, May, Avg, Noy)", "1 marta"], ans: 2 }
      ]
    }
  ];

  let curExam = null, curSelectedOpt = "", curSecIdx = 0, score = 0, timerInt = null, secondsLeft = 0;

  const style = document.createElement("style");
  style.textContent = `
    .ie-exam-card {
      background: var(--secondary-bg, #1c1d21);
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.1));
      border-radius: 16px;
      padding: 16px;
      margin-top: 14px;
      box-sizing: border-box;
      width: 100%;
      color: var(--text-color, #ffffff);
    }
    .ie-exam-title {
      font-size: 17px;
      font-weight: 800;
      margin: 0 0 10px 0;
      display: flex;
      align-items: center;
      gap: 8px;
      line-height: 1.3;
    }
    .ie-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 12px;
    }
    .ie-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      font-weight: 700;
      padding: 5px 10px;
      border-radius: 8px;
      background: var(--bg-color, #111215);
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.1));
      color: var(--text-color, #ffffff);
    }
    .ie-select {
      width: 100%;
      padding: 11px 12px;
      border-radius: 11px;
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.14));
      background: var(--bg-color, #111215);
      color: var(--text-color, #ffffff);
      font-size: 13.5px;
      font-weight: 600;
      margin-bottom: 12px;
      box-sizing: border-box;
      outline: none;
    }
    .ie-start-btn {
      width: 100%;
      padding: 12px 14px;
      border-radius: 12px;
      border: none;
      background: var(--accent-color, #2b8cee);
      color: #ffffff;
      font-size: 14.5px;
      font-weight: 800;
      cursor: pointer;
    }
    #ie-overlay {
      position: fixed; inset: 0; z-index: 9995;
      background: var(--bg-color, #111215); color: var(--text-color, #ffffff);
      display: none; flex-direction: column; overflow-y: auto;
      padding: 0 14px 40px; box-sizing: border-box;
    }
    #ie-overlay.open { display: flex; }
    .ie-sticky {
      position: sticky; top: 0; z-index: 15;
      background: var(--bg-color, #111215);
      padding: 12px 0 10px; border-bottom: 1px solid var(--border-color, rgba(255,255,255,0.1));
      margin-bottom: 12px;
    }
    .ie-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .ie-btn {
      border: 1px solid var(--border-color, rgba(255,255,255,0.16));
      background: var(--secondary-bg, #1c1d21); color: var(--text-color, #ffffff);
      padding: 7px 12px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer;
    }
    .ie-title { font-size: 16px; font-weight: 800; margin: 0; text-align: center; flex: 1; }
    .ie-info-box {
      background: var(--secondary-bg, #1c1d21); border: 1px solid var(--border-color, rgba(255,255,255,0.1));
      border-radius: 14px; padding: 13px; margin-bottom: 12px; font-size: 13px; line-height: 1.55;
    }
    .ie-sec-item {
      padding: 10px 12px; border-radius: 11px; background: var(--secondary-bg, #1c1d21);
      border: 1px solid var(--border-color, rgba(255,255,255,0.1)); margin-bottom: 8px;
    }
    .ie-timer {
      font-size: 14px; font-weight: 800; color: #ef4444; background: rgba(239,68,68,0.14);
      padding: 5px 10px; border-radius: 8px; font-variant-numeric: tabular-nums;
    }
    .ie-opt {
      width: 100%; text-align: left; padding: 12px 14px; margin-bottom: 8px; border-radius: 12px;
      border: 1.5px solid var(--border-color, rgba(255,255,255,0.14));
      background: var(--secondary-bg, #1c1d21); color: var(--text-color, #ffffff);
      font-size: 14px; font-weight: 600; cursor: pointer;
    }
    .ie-opt.ok { border-color: #16a34a; background: rgba(22,163,74,0.18); }
    .ie-opt.no { border-color: #dc2626; background: rgba(220,38,38,0.18); }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "ie-overlay";
  document.body.appendChild(overlay);

  function stopTimer() { if (timerInt) { clearInterval(timerInt); timerInt = null; } }
  function fmtTimer(s) { const m = Math.floor(s / 60), r = s % 60; return (m < 10 ? "0" + m : m) + ":" + (r < 10 ? "0" + r : r); }

  function openExam(exam, selectedOpt) {
    stopTimer();
    curExam = exam;
    curSelectedOpt = selectedOpt || exam.options[0];
    overlay.classList.add("open");
    overlay.innerHTML = `
      <div class="ie-sticky">
        <div class="ie-top">
          <button class="ie-btn" id="ie-close">← Orqaga</button>
          <h2 class="ie-title">${exam.flag} ${exam.shortName}</h2>
          <div style="width:62px;"></div>
        </div>
      </div>
      <div class="ie-info-box">
        <div><b>📌 To‘liq nomi:</b> ${exam.fullName}</div>
        <div><b>🎯 Tanlangan ${exam.selectLabel.toLowerCase()}:</b> ${curSelectedOpt}</div>
        <div><b>💻 Shakli:</b> ${exam.format}</div>
        <div><b>⏱ Umumiy vaqt:</b> ${exam.badgeTime}</div>
        <div><b>📊 Baholash:</b> ${exam.scoring}</div>
        <div><b>✅ O‘tish tartibi:</b> ${exam.passRule}</div>
      </div>
      <h3 style="margin:4px 0 8px;font-size:14px;">📋 Rasmiy bo‘limlar tartibi va vaqti:</h3>
      ${exam.sections.map(s => `
        <div class="ie-sec-item">
          <div style="font-weight:800;font-size:13px;">${s.name} <span style="color:var(--accent-color,#2b8cee);">(${s.minutes} daq)</span></div>
          <div style="font-size:12px;color:var(--hint-color,#9ca3af);margin-top:3px;">${s.desc}</div>
        </div>
      `).join("")}
      <button class="ie-start-btn" id="ie-start-sim" style="margin-top:10px;">🚀 Imtihonni boshlash</button>
    `;
    document.getElementById("ie-close").onclick = () => { stopTimer(); overlay.classList.remove("open"); };
    document.getElementById("ie-start-sim").onclick = () => { curSecIdx = 0; score = 0; renderSimSection(); };
  }

  function renderSimSection() {
    stopTimer();
    const sec = curExam.sections[curSecIdx];
    secondsLeft = sec.minutes * 60;
    overlay.innerHTML = `
      <div class="ie-sticky">
        <div class="ie-top">
          <button class="ie-btn" id="ie-quit">✕ Chiqish</button>
          <h2 class="ie-title">${curExam.shortName} (${curSecIdx + 1}/${curExam.sections.length})</h2>
          <span class="ie-timer" id="ie-t">${fmtTimer(secondsLeft)}</span>
        </div>
      </div>
      <div class="ie-info-box">
        <div style="font-weight:800;font-size:14px;">${sec.name}</div>
        <div style="font-size:12px;color:var(--hint-color,#9ca3af);margin-top:4px;">${sec.desc}</div>
      </div>
      <div style="font-size:15px;font-weight:700;margin:10px 0 12px;line-height:1.45;">${sec.q}</div>
      <div>${sec.opts.map((o, i) => `<button class="ie-opt" data-i="${i}">${String.fromCharCode(65 + i)}) ${o}</button>`).join("")}</div>
      <button class="ie-start-btn" id="ie-next" style="display:none;margin-top:10px;">
        ${curSecIdx + 1 < curExam.sections.length ? "Keyingi bo‘lim →" : "Natijani ko‘rish 🏁"}
      </button>
    `;
    timerInt = setInterval(() => {
      secondsLeft--;
      const el = document.getElementById("ie-t");
      if (el) el.textContent = fmtTimer(Math.max(0, secondsLeft));
      if (secondsLeft <= 0) { stopTimer(); nextStep(); }
    }, 1000);
    document.getElementById("ie-quit").onclick = () => openExam(curExam, curSelectedOpt);
    let answered = false;
    overlay.querySelectorAll(".ie-opt").forEach(btn => {
      btn.onclick = () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.getAttribute("data-i"));
        if (chosen === sec.ans) { btn.classList.add("ok"); score++; }
        else {
          btn.classList.add("no");
          const right = overlay.querySelector(`.ie-opt[data-i="${sec.ans}"]`);
          if (right) right.classList.add("ok");
        }
        document.getElementById("ie-next").style.display = "block";
      };
    });
    document.getElementById("ie-next").onclick = nextStep;
  }

  function nextStep() {
    if (curSecIdx + 1 < curExam.sections.length) { curSecIdx++; renderSimSection(); }
    else {
      stopTimer();
      const pct = Math.round((score / curExam.sections.length) * 100);
      overlay.innerHTML = `
        <div class="ie-sticky">
          <div class="ie-top">
            <button class="ie-btn" id="ie-done-back">← Orqaga</button>
            <h2 class="ie-title">🏁 Natija — ${curExam.shortName}</h2>
            <div style="width:62px;"></div>
          </div>
        </div>
        <div class="ie-info-box" style="text-align:center;padding:24px 14px;">
          <div style="font-size:40px;margin-bottom:8px;">${pct >= 70 ? "🏆" : "📘"}</div>
          <div style="font-size:20px;font-weight:800;">${score} / ${curExam.sections.length} (${pct}%)</div>
          <div style="margin-top:8px;font-size:13px;color:var(--hint-color,#9ca3af);">Rasmiy baholash: <b>${curExam.scoring}</b></div>
        </div>
        <button class="ie-start-btn" id="ie-retry">🔄 Qayta topshirish</button>
      `;
      document.getElementById("ie-done-back").onclick = () => overlay.classList.remove("open");
      document.getElementById("ie-retry").onclick = () => { curSecIdx = 0; score = 0; renderSimSection(); };
    }
  }

  function isVisible(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).display !== "none" && getComputedStyle(el).visibility !== "hidden";
  }

  // DTM kartasining ichiga emas, aynan uning tashqarisiga (yonma-yon alohida kartalar qilib) qo'shish
  function injectAsSiblingCards() {
    if (document.querySelector(".ie-exam-card")) return;

    // "DTM imtihonini boshlash" tugmasini topamiz
    const dtmStartBtn = Array.from(document.querySelectorAll("button")).find(btn =>
      isVisible(btn) && !btn.closest("#ie-overlay") && /DTM\s+imtihonini\s+boshlash/i.test(btn.textContent || "")
    );
    if (!dtmStartBtn) return;

    // DTM tugmasidan tepaga chiqib, aynan DTM kartasining o'zini topamiz
    let dtmCard = dtmStartBtn.parentElement;
    while (dtmCard && dtmCard.parentElement && !/DTM\s*\(Oliy/i.test(dtmCard.textContent || "")) {
      dtmCard = dtmCard.parentElement;
    }
    if (!dtmCard || !dtmCard.parentElement) return;

    // Kartalar turgan umumiy ro'yxat konteyneri (DTM kartasining otasi)
    const cardsContainer = dtmCard.parentElement;

    EXAMS.forEach(exam => {
      const card = document.createElement("div");
      card.className = "ie-exam-card";
      card.innerHTML = `
        <div class="ie-exam-title">${exam.flag} ${exam.name}</div>
        <div class="ie-pills">
          <span class="ie-pill">📝 ${exam.badgeQuestions}</span>
          <span class="ie-pill">⏱ ${exam.badgeTime}</span>
          <span class="ie-pill">🎯 ${exam.badgeScore}</span>
        </div>
        <select class="ie-select" id="ie-sel-${exam.id}">
          ${exam.options.map(opt => `<option value="${opt}">${exam.selectLabel}: ${opt}</option>`).join("")}
        </select>
        <button type="button" class="ie-start-btn" data-start="${exam.id}">${exam.shortName} imtihonini boshlash</button>
      `;

      card.querySelector("[data-start]").onclick = () => {
        const sel = card.querySelector(`#ie-sel-${exam.id}`);
        openExam(exam, sel ? sel.value : exam.options[0]);
      };

      cardsContainer.appendChild(card);
    });
  }

  document.addEventListener("click", () => {
    setTimeout(injectAsSiblingCards, 150);
    setTimeout(injectAsSiblingCards, 450);
  }, true);

  setInterval(injectAsSiblingCards, 500);
})();
