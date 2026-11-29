(function initInternationalExams() {
  const EXAMS = [
    {
      id: "ielts",
      name: "IELTS",
      fullName: "International English Language Testing System",
      category: "Ingliz tili",
      flag: "🇬🇧",
      types: "Academic / General Training",
      format: "Kompyuter (CD-IELTS) yoki Qog‘oz (PB-IELTS)",
      totalTime: "2 soat 45 daqiqa",
      scoring: "Band 0.0 – 9.0 (0.5 qadam bilan)",
      passRule: "O‘tish bali muassasaga bog‘liq (odatda 5.5 – 7.5+)",
      sections: [
        { name: "1. Listening (Tinglab tushunish)", minutes: 30, desc: "4 ta bo‘lim, 40 ta savol. Qog‘ozda +10 daq javob ko‘chirish, kompyuterda +2 daq tekshirish.",
          q: "Listening Part 1: Mehmonxona bron qilishda mehmon 'triple room' so‘radi. Bu qanday xona?",
          opts: ["Bir kishilik xona", "Ikki kishilik xona", "Uch kishilik xona", "Lyuks xona"], ans: 2 },
        { name: "2. Reading (O‘qib tushunish)", minutes: 60, desc: "3 ta katta matn, 40 ta savol (True/False/Not Given, Matching, Gap-fill).",
          q: "Reading (Academic): Matnda 'The study did not mention the cost of the project' deyilsa, 'The project was expensive' gapi nima bo‘ladi?",
          opts: ["TRUE", "FALSE", "NOT GIVEN", "PARTIALLY TRUE"], ans: 2 },
        { name: "3. Writing (Yozma ish)", minutes: 60, desc: "Task 1 (20 daq, min 150 so‘z: grafik/xat) + Task 2 (40 daq, min 250 so‘z: esse).",
          q: "Writing Task 2 da eng kamida nechta so‘z yozish talab etiladi?",
          opts: ["150 so‘z", "200 so‘z", "250 so‘z", "350 so‘z"], ans: 2 },
        { name: "4. Speaking (Gapirish)", minutes: 14, desc: "3 qism: Part 1 (4-5 daq suhbat), Part 2 (3-4 daq Cue Card), Part 3 (4-5 daq muhokama).",
          q: "Speaking Part 2 (Cue Card) da tayyorlanish uchun nomzodga qancha vaqt beriladi?",
          opts: ["30 soniya", "1 daqiqa", "2 daqiqa", "3 daqiqa"], ans: 1 }
      ]
    },
    {
      id: "tys",
      name: "TYS",
      fullName: "Türkçe Yeterlik Sınavı (Yunus Emre Enstitüsü)",
      category: "Turk tili",
      flag: "🇹🇷",
      types: "Yagona ko‘p darajali imtihon (B2, C1, C2)",
      format: "3 ta sessiya (Oturum) — Qog‘oz yoki Kompyuter",
      totalTime: "180 daqiqa (3 soat)",
      scoring: "100 ballik tizim: 55–70 (B2), 71–88 (C1), 89–100 (C2)",
      passRule: "Har bir ko‘nikmadan (Okuma, Dinleme, Yazma, Konuşma) kamida 50% olish shart",
      sections: [
        { name: "1-Oturum: Okuma (O‘qish)", minutes: 60, desc: "40 ta test savoli (matn tahlili, mazmun va grammatika).",
          q: "Okuma: 'Bu kitap beklediğimden çok daha sürükleyici çıktı.' Gapda 'sürükleyici' so‘zi nimani bildiradi?",
          opts: ["Zerikarliligini", "Juda qiziqarli va o‘ziga tortuvchiligini", "Qimmatligini", "Qisqaligini"], ans: 1 },
        { name: "1-Oturum: Dinleme (Tinglash)", minutes: 45, desc: "30 ta test savoli (dialoglar, e’lonlar, akademik nutq).",
          q: "Dinleme: 'Yarın hava parçalı bulutlu olacak' iborasi nimani anglatadi?",
          opts: ["Kuchli qor yog‘adi", "Havo qisman bulutli bo‘ladi", "Jazirama issiq bo‘ladi", "Tuman tushadi"], ans: 1 },
        { name: "2-Oturum: Yazma (Yozish)", minutes: 60, desc: "2 ta topshiriq: 1-topshiriq (20 daq, qisqa matn/xat) + 2-topshiriq (40 daq, esse).",
          q: "TYS Yazma bo‘limi nechta topshiriqdan iborat?",
          opts: ["1 ta", "2 ta", "3 ta", "4 ta"], ans: 1 },
        { name: "3-Oturum: Konuşma (Gapirish)", minutes: 15, desc: "Bağımsız konuşma (5 daq) + Karşılıklı konuşma (10 daq).",
          q: "TYS da C1 daraja olish uchun umumiy kamida necha ball to‘plash kerak?",
          opts: ["55 ball", "65 ball", "71 ball", "89 ball"], ans: 2 }
      ]
    },
    {
      id: "tomer",
      name: "TÖMER",
      fullName: "Ankara Üniversitesi TÖMER Sertifika / Diploma Sınavı",
      category: "Turk tili",
      flag: "🇹🇷",
      types: "A1, A2, B1, B2, C1 darajalari",
      format: "4 ko‘nikma (5 ta kichik bo‘lim), yuzma-yuz yoki onlayn",
      totalTime: "150 – 180 daqiqa",
      scoring: "100 ball (har bir ko‘nikma 25 balldan)",
      passRule: "Umumiy kamida 60–65 ball (har bir bo‘limdan minimal chegara bilan)",
      sections: [
        { name: "1. Okuduğunu Anlama (O‘qish)", minutes: 45, desc: "Matnlar bo‘yicha savollar, bo‘shliqlarni to‘ldirish va to‘g‘ri/noto‘g‘ri.",
          q: "TÖMER: 'Saat 8’de buluşalım, sakın geç ___!' Bo‘sh joyga qaysi shakl to‘g‘ri?",
          opts: ["kalma", "kaldın", "kalacak", "kalıyor"], ans: 0 },
        { name: "2. Dinlediğini Anlama (Tinglash)", minutes: 35, desc: "Audio yozuvlarni 2 marta tinglab savollarga javob berish.",
          q: "TÖMER Dinleme bo‘limida audio yozuvlar odatda necha marta qo‘yiladi?",
          opts: ["1 marta", "2 marta", "3 marta", "Cheklanmagan"], ans: 1 },
        { name: "3. Yazılı Anlatım (Yozma nutq)", minutes: 45, desc: "Berilgan mavzu bo‘yicha insho yoki rasmiy/norasmiy xat yozish.",
          q: "TÖMER da har bir asosiy ko‘nikma umumiy balning necha foizini tashkil qiladi?",
          opts: ["10%", "20%", "25%", "50%"], ans: 2 },
        { name: "4. Karşılıklı ve Sözlü Anlatım (Gapirish)", minutes: 15, desc: "Suhbat (5-10 daq) + mustaqil nutq (5-10 daq).",
          q: "TÖMER Diploma Sınavı qaysi darajani tasdiqlaydi?",
          opts: ["Faqat A1", "B1", "C1 (Oliy akademik daraja)", "Faqat A2"], ans: 2 }
      ]
    },
    {
      id: "torfl",
      name: "TORFL (ТРКИ)",
      fullName: "Тест по русскому языку как иностранному",
      category: "Rus tili",
      flag: "🇷🇺",
      types: "ТЭУ (A1), ТБУ (A2), ТРКИ-1 (B1), ТРКИ-2 (B2), ТРКИ-3 (C1), ТРКИ-4 (C2)",
      format: "5 ta subtest (1 yoki 2 kun davomida)",
      totalTime: "3 soat 30 daqiqa – 4 soat 30 daqiqa",
      scoring: "Har bir subtest 100% dan baholanadi",
      passRule: "Har bir subtest kamida 66% (bitta subtest 60–65% bo‘lsa ham o‘tadi)",
      sections: [
        { name: "1. Лексика. Грамматика", minutes: 60, desc: "B1 da 60 daq (165 savol), B2 da 90 daq (150 savol).",
          q: "ТРКИ-1 (B1): 'Студент успешно сдал экзамен ___ русскому языку.'",
          opts: ["по", "на", "в", "о"], ans: 0 },
        { name: "2. Чтение (O‘qish)", minutes: 50, desc: "Matnlar tahlili va asosiy ma’noni topish (20–25 savol).",
          q: "ТРКИ da nechta majburiy subtest mavjud?",
          opts: ["3 ta", "4 ta", "5 ta", "6 ta"], ans: 2 },
        { name: "3. Аудирование (Tinglash)", minutes: 30, desc: "Audio matnlar, dialoglar va yangiliklar (25–30 savol).",
          q: "ТРКИ dan o‘tish uchun har bir subtestdan kamida necha foiz olish kerak?",
          opts: ["50%", "60%", "66%", "75%"], ans: 2 },
        { name: "4. Письмо (Yozish)", minutes: 60, desc: "Matn asosida bayon (изложение), rasmiy/shaxsiy xat yoki esse.",
          q: "Agar 4 ta subtest 66% dan yuqori, 1 ta subtest esa 62% bo‘lsa, nomzod imtihondan o‘tadimi?",
          opts: ["Ha, o‘tadi (60–65% ruxsat etiladi)", "Yo‘q, qaytadan topshiradi", "Faqat A1 da o‘tadi", "Sertifikat berilmaydi"], ans: 0 },
        { name: "5. Говорение (Gapirish)", minutes: 30, desc: "Dialoglar, matnni qayta so‘zlab berish va erkin mavzuda suhbat.",
          q: "ТРКИ-2 qaysi CEFR darajasiga teng?",
          opts: ["A2", "B1", "B2", "C1"], ans: 2 }
      ]
    },
    {
      id: "spbu",
      name: "SPbU (СПбГУ)",
      fullName: "СПбГУ — ТРКИ (Sankt-Peterburg Davlat Universiteti)",
      category: "Rus tili",
      flag: "🇷🇺",
      types: "A1 (ТЭУ) – C2 (ТРКИ-4) rasmiy davlat sertifikati",
      format: "Onlayn proktoring (kompyuter) yoki imtihon markazida — 5 ta subtest",
      totalTime: "3 soat 30 daqiqa – 4 soat 30 daqiqa",
      scoring: "Har bir subtest 100% (QR-kodli elektron va qog‘oz sertifikat)",
      passRule: "Kamida 66% (1 ta subtest 60–65% bo‘lishi mumkin); qolganini alohida qayta topshirsa bo‘ladi",
      sections: [
        { name: "1. Лексика и грамматика", minutes: 60, desc: "B1: 60 daq, B2: 90 daq — grammatik shakllar va so‘z boyligi.",
          q: "СПбГУ ТРКИ-2: 'Несмотря ___ плохую погоду, мы пошли гулять.'",
          opts: ["от", "на", "за", "к"], ans: 1 },
        { name: "2. Чтение", minutes: 50, desc: "B1: 50 daq, B2: 60 daq — matn mazmunini to‘liq tushunish.",
          q: "СПбГУ sertifikatining haqiqiyligi qanday tekshiriladi?",
          opts: ["Faqat telefon orqali", "QR-kod va rasmiy reestr orqali", "Tekshirib bo‘lmaydi", "Faqat Rossiyada"], ans: 1 },
        { name: "3. Аудирование", minutes: 30, desc: "Audio yozuvlarni tinglab test topshirish.",
          q: "СПбГУ ТРКИ da 1 yoki 2 ta subtestdan yiqilsa nima bo‘ladi?",
          opts: ["Hamma 5 ta subtest qaytadan topshiriladi", "Faqat yiqilgan subtestlarni 2 yil ichida qayta topshirsa bo‘ladi", "Imtihon bekor qilinadi", "Qayta topshirish mumkin emas"], ans: 1 },
        { name: "4. Письмо", minutes: 60, desc: "Yozma topshiriqlar (xat, annotatsiya, fikr bildirish).",
          q: "СПбГУ ТРКИ sertifikatining amal qilish muddati qancha?",
          opts: ["1 yil", "2 yil", "Muddatsiz (бессрочно)", "5 yil"], ans: 2 },
        { name: "5. Говорение", minutes: 30, desc: "Ekzamenator bilan jonli/onlayn og‘zaki suhbat.",
          q: "СПбГУ ТРКИ-3 qaysi CEFR darajasiga to‘g‘ri keladi?",
          opts: ["B1", "B2", "C1", "C2"], ans: 2 }
      ]
    },
    {
      id: "topik",
      name: "TOPIK (I & II)",
      fullName: "Test of Proficiency in Korean (NIIED)",
      category: "Koreys tili",
      flag: "🇰🇷",
      types: "TOPIK I (1–2 daraja) va TOPIK II (3–6 daraja)",
      format: "Qog‘oz (PBT) yoki IBT (kompyuter)",
      totalTime: "TOPIK I: 100 daq | TOPIK II: 180 daq",
      scoring: "TOPIK I: 200 ball (80+: 1, 140+: 2) | TOPIK II: 300 ball (120+: 3, 150+: 4, 190+: 5, 230+: 6)",
      passRule: "Jami ball bo‘yicha daraja beriladi (amal qilish muddati 2 yil)",
      sections: [
        { name: "1. 듣기 (Listening — Tinglash)", minutes: 60, desc: "TOPIK I: 40 daq (30 savol) | TOPIK II: 60 daq (50 savol).",
          q: "TOPIK I: '여기가 어디입니까? — 책을 빌리러 왔습니다.' Bu qayer?",
          opts: ["병원 (Shifoxona)", "도서관 (Kutubxona)", "은행 (Bank)", "식당 (Oshxona)"], ans: 1 },
        { name: "2. 쓰기 (Writing — Faqat TOPIK II)", minutes: 50, desc: "4 ta savol: 51–52 (bo‘shliq to‘ldirish), 53 (grafik, 200–300 belgi), 54 (esse, 600–700 belgi).",
          q: "TOPIK II Writing 54-savol (esse) da qancha belgi yozish talab qilinadi?",
          opts: ["100–200 belgi", "200–300 belgi", "600–700 belgi", "1000–1200 belgi"], ans: 2 },
        { name: "3. 읽기 (Reading — O‘qish)", minutes: 70, desc: "TOPIK I: 60 daq (40 savol) | TOPIK II: 70 daq (50 savol).",
          q: "TOPIK II da 6-daraja (eng yuqori) olish uchun 300 balldan kamida nechta olish kerak?",
          opts: ["150 ball", "190 ball", "210 ball", "230 ball"], ans: 3 }
      ]
    },
    {
      id: "eps-topik",
      name: "EPS-TOPIK",
      fullName: "Employment Permit System — TOPIK (HRD Korea)",
      category: "Koreys tili",
      flag: "🇰🇷",
      types: "Ishchi viza (E-9) uchun (Ishlab chiqarish, Qishloq xo‘jaligi, Qurilish va b.)",
      format: "UBT (Planshet) / CBT (Kompyuter) + 2-bosqich Ko‘nikma testi (Skills Test)",
      totalTime: "50 daqiqa (tanaffussiz)",
      scoring: "200 ball (40 ta savol × 5 ball)",
      passRule: "Minimal 110/200 ball va kvota bo‘yicha eng yuqori ball olganlar tanlanadi",
      sections: [
        { name: "1. 읽기 (Reading — O‘qish)", minutes: 25, desc: "20 ta savol (rasmlar, xavfsizlik belgilari, ish joyi qoidalari, qisqa matnlar).",
          q: "EPS-TOPIK: '안전모를 쓰세요' yozuvi nimani bildiradi?",
          opts: ["Qo‘lqop kiying", "Himoya kaskasini kiying", "Chekish taqiqlanadi", "Kirish mumkin emas"], ans: 1 },
        { name: "2. 듣기 (Listening — Tinglash)", minutes: 25, desc: "20 ta savol (so‘z tanish, dialoglar, ish joyidagi ko‘rsatmalar).",
          q: "EPS-TOPIK imtihoni jami nechta savol va necha daqiqadan iborat?",
          opts: ["40 savol, 50 daqiqa", "50 savol, 70 daqiqa", "70 savol, 100 daqiqa", "30 savol, 40 daqiqa"], ans: 0 }
      ]
    },
    {
      id: "sejong",
      name: "Sejong (SKA)",
      fullName: "Sejong Korean Language Assessment (King Sejong Institute)",
      category: "Koreys tili",
      flag: "🇰🇷",
      types: "1A, 1B, 2A, 2B, 3A, 3B, 4A, 4B (CEFR A1 – B2)",
      format: "IBT (Kompyuter) yoki PBT — 4 ta ko‘nikma",
      totalTime: "145 – 150 daqiqa",
      scoring: "Har bir ko‘nikma bo‘yicha ball va umumiy daraja (1A–4B)",
      passRule: "Muloqot va amaliy til ko‘nikmalariga yo‘naltirilgan",
      sections: [
        { name: "1. 듣기 (Listening)", minutes: 40, desc: "Kundalik va ijtimoiy hayotga oid audio topshiriqlar.",
          q: "Sejong instituti sertifikati (SKA) nechta ko‘nikmani tekshiradi?",
          opts: ["2 ta (O‘qish, Tinglash)", "3 ta", "4 ta (Tinglash, O‘qish, Yozish, Gapirish)", "Faqat gapirish"], ans: 2 },
        { name: "2. 읽기 (Reading)", minutes: 50, desc: "E’lonlar, xabarlar va kundalik matnlarni tushunish.",
          q: "SKA ning asosiy farqi TOPIK dan nimada?",
          opts: ["Faqat ishchilar uchun", "Gapirish (Speaking) bo‘limi majburiy kiritilgan", "Yozish bo‘limi yo‘q", "Faqat Koreyada o‘tkaziladi"], ans: 1 },
        { name: "3. 쓰기 (Writing)", minutes: 40, desc: "Amaliy yozma topshiriqlar (xabar, fikr bayoni).",
          q: "Sejong (SKA) darajalari qaysi oraliqni qamrab oladi?",
          opts: ["1A dan 4B gacha (A1–B2)", "Faqat C1–C2", "1 dan 10 gacha", "Faqat A1"], ans: 0 },
        { name: "4. 말하기 (Speaking)", minutes: 20, desc: "Mikrofon orqali (IBT) yoki suhbat shaklida og‘zaki javoblar.",
          q: "Koreys tilida 'Rahmat' (rasmiy hurmat shakli) qanday aytiladi?",
          opts: ["안녕하세요", "감사합니다", "죄송합니다", "안녕히 가세요"], ans: 1 }
      ]
    },
    {
      id: "alpt",
      name: "ALPT",
      fullName: "Arabic Language Proficiency Test (Arab Academy / IAO)",
      category: "Arab tili",
      flag: "🇸🇦",
      types: "Modern Standard Arabic (Fusha) — Novice, Intermediate, Advanced, Superior",
      format: "Kompyuter (CBT) — 5 ta bo‘lim",
      totalTime: "165 daqiqa (2 soat 45 daqiqa)",
      scoring: "ACTFL shkalasiga mos daraja sertifikati",
      passRule: "Barcha 5 ta bo‘lim natijasi asosida umumiy daraja belgilanadi",
      sections: [
        { name: "1. Listening Comprehension", minutes: 30, desc: "Fusha tilidagi audio dialoglar va yangiliklar.",
          q: "ALPT imtihoni arab tilining qaysi shaklida o‘tkaziladi?",
          opts: ["Misr lahjasida", "Adabiy arab tilida (Modern Standard Arabic / Fusha)", "Suriya lahjasida", "Faqat Qur’on arabchasida"], ans: 1 },
        { name: "2. Reading Comprehension", minutes: 45, desc: "Matnlarni o‘qib tushunish va tahlil qilish.",
          q: "Arab tilida 'الكتاب مفيد' (Al-kitabu mufidun) nimani anglatadi?",
          opts: ["Kitob qimmat", "Kitob foydali", "Kitob eski", "Kitob katta"], ans: 1 },
        { name: "3. Structure (Grammatika / Nahv-Sarf)", minutes: 30, desc: "Arab tili grammatikasi va jumla tuzilishi.",
          q: "ALPT imtihoni nechta asosiy bo‘limdan iborat?",
          opts: ["3 ta", "4 ta", "5 ta (Listening, Reading, Structure, Writing, Speaking)", "6 ta"], ans: 2 },
        { name: "4. Writing (Yozish)", minutes: 45, desc: "Berilgan mavzularda arab tilida matn yozish.",
          q: "ALPT qaysi formatda topshiriladi?",
          opts: ["Faqat qog‘ozda", "Kompyuterda (CBT)", "Faqat og‘zaki", "Telefon orqali"], ans: 1 },
        { name: "5. Speaking (Gapirish)", minutes: 15, desc: "Mikrofon orqali og‘zaki savollarga javob yozib olish.",
          q: "ALPT baholash tizimi qaysi xalqaro shkalaga moslashtirilgan?",
          opts: ["IELTS Band", "ACTFL", "TOPIK", "HSK"], ans: 1 }
      ]
    },
    {
      id: "actfl-arabic",
      name: "ACTFL Arabic",
      fullName: "ACTFL Arabic Proficiency Tests (OPI, WPT, RPT, LPT)",
      category: "Arab tili",
      flag: "🇺🇸",
      types: "Modulli: OPI/OPIc (Gapirish), WPT (Yozish), RPT (O‘qish), LPT (Tinglash)",
      format: "Har bir ko‘nikma alohida sertifikatlanadi (Onlayn proktoring / Telefon)",
      totalTime: "OPI: 20–40 daq | WPT: 80 daq | RPT: 50–125 daq | LPT: 50–125 daq",
      scoring: "Novice (Low/Mid/High), Intermediate (L/M/H), Advanced (L/M/H), Superior, Distinguished",
      passRule: "Har bir test bo‘yicha alohida rasmiy ACTFL darajasi beriladi",
      sections: [
        { name: "1. OPI / OPIc (Oral Proficiency Interview)", minutes: 30, desc: "Sertifikatlangan suhbatdosh bilan 20–40 daq jonli intervyu (yoki OPIc kompyuterda).",
          q: "ACTFL OPI (Oral Proficiency Interview) nimani baholaydi?",
          opts: ["Faqat grammatikani", "Og‘zaki nutq (Gapirish) darajasini", "Yozish tezligini", "Tarjimani"], ans: 1 },
        { name: "2. WPT (Writing Proficiency Test)", minutes: 80, desc: "80 daqiqa, 4 ta yozma topshiriq (turli darajadagi vaziyatlar).",
          q: "ACTFL WPT imtihoni qancha davom etadi?",
          opts: ["40 daqiqa", "60 daqiqa", "80 daqiqa", "120 daqiqa"], ans: 2 },
        { name: "3. RPT (Reading Proficiency Test)", minutes: 60, desc: "Adaptiv yoki daraja bo‘yicha tanlangan matnlar (50–125 daq).",
          q: "ACTFL shkalasida 'Advanced High' dan keyingi daraja qaysi?",
          opts: ["Intermediate High", "Superior", "Novice High", "Master"], ans: 1 },
        { name: "4. LPT (Listening Proficiency Test)", minutes: 60, desc: "Turli mavzulardagi audio yozuvlarni tushunish (50–125 daq).",
          q: "ACTFL da 'Intermediate' daraja nechta kichik darajaga bo‘linadi?",
          opts: ["2 ta", "3 ta (Low, Mid, High)", "4 ta", "Bo‘linmaydi"], ans: 1 }
      ]
    },
    {
      id: "cima",
      name: "CIMA (CGMA)",
      fullName: "Chartered Institute of Management Accountants",
      category: "Moliya va Buxgalteriya",
      flag: "📊",
      types: "4 bosqich (16 imtihon): Cert BA (4), Operational (4), Management (4), Strategic (4)",
      format: "Pearson VUE (Markaz / OnVUE onlayn): Objective Tests + Case Study Exams",
      totalTime: "Cert BA: 120 daq | OT (E/P/F): 90 daq | Case Study: 180 daq (3 soat)",
      scoring: "0 – 150 shkala | OT o‘tish bali: 100/150 | Case Study o‘tish bali: 80/150",
      passRule: "Objective Testlar yil davomida istalgan vaqtda; Case Study yiliga 4 marta (Fev, May, Avg, Noy)",
      sections: [
        { name: "1. Cert BA (BA1–BA4 Objective Tests)", minutes: 120, desc: "4 ta fan (Iqtisod, Menejment hisobi, Moliyaviy hisob, Etika/Huquq). Har biri 120 daq, 60 savol.",
          q: "CIMA Objective Test (OT) dan o‘tish uchun 150 ballik shkalada kamida necha ball kerak?",
          opts: ["80 ball", "90 ball", "100 ball", "120 ball"], ans: 2 },
        { name: "2. Operational Level (E1, P1, F1 + OCS)", minutes: 90, desc: "3 ta OT (har biri 90 daq, 60 savol) + Operational Case Study (180 daq, 4 × 45 daq).",
          q: "Operational, Management va Strategic darajadagi Objective Testlar (E, P, F) qancha davom etadi?",
          opts: ["60 daqiqa", "90 daqiqa", "120 daqiqa", "180 daqiqa"], ans: 1 },
        { name: "3. Management Level (E2, P2, F2 + MCS)", minutes: 90, desc: "3 ta OT (90 daq) + Management Case Study (180 daq).",
          q: "CIMA Case Study imtihonidan o‘tish bali 150 dan nechta?",
          opts: ["60 ball", "70 ball", "80 ball", "100 ball"], ans: 2 },
        { name: "4. Strategic Level (E3, P3, F3 + SCS)", minutes: 180, desc: "3 ta OT (90 daq) + Strategic Case Study (180 daq, 3 ta 60 daqiqalik topshiriq).",
          q: "CIMA Case Study imtihonlari bir yilda necha marta o‘tkaziladi?",
          opts: ["Har kuni", "2 marta", "4 marta (Fevral, May, Avgust, Noyabr)", "1 marta"], ans: 2 }
      ]
    }
  ];

  let activeCat = "Barchasi";
  let curExam = null;
  let curSecIdx = 0;
  let score = 0;
  let timerInt = null;
  let secondsLeft = 0;

  const style = document.createElement("style");
  style.textContent = `
    #ie-overlay {
      position: fixed; inset: 0; z-index: 9988;
      background: var(--bg-color, #ffffff); color: var(--text-color, #1c1c1e);
      display: none; flex-direction: column; overflow-y: auto;
      padding: 0 14px 40px; box-sizing: border-box;
    }
    #ie-overlay.open { display: flex; }
    .ie-sticky {
      position: sticky; top: 0; z-index: 15;
      background: var(--bg-color, #ffffff);
      padding: 12px 0 10px; border-bottom: 1px solid var(--border-color, #e5e7eb);
      margin-bottom: 12px;
    }
    .ie-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
    .ie-btn {
      border: 1px solid var(--border-color, #d1d5db); background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e); padding: 7px 12px; border-radius: 10px;
      font-size: 13px; font-weight: 700; cursor: pointer;
    }
    .ie-btn-primary {
      background: var(--accent-color, #2481cc); color: #fff; border-color: var(--accent-color, #2481cc);
      width: 100%; padding: 12px; font-size: 14px; border-radius: 12px; font-weight: 800; cursor: pointer; border: none;
    }
    .ie-title { font-size: 16px; font-weight: 800; margin: 0; text-align: center; flex: 1; }
    .ie-cats { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px; }
    .ie-cat {
      white-space: nowrap; padding: 6px 11px; border-radius: 9px; font-size: 12px; font-weight: 700;
      border: 1px solid var(--border-color, #d1d5db); background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e); cursor: pointer;
    }
    .ie-cat.active { background: var(--accent-color, #2481cc); color: #fff; border-color: var(--accent-color, #2481cc); }
    .ie-grid { display: flex; flex-direction: column; gap: 9px; }
    .ie-card {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: 13px 14px; border-radius: 14px; background: var(--secondary-bg, #f4f5f7);
      border: 1.5px solid var(--border-color, #e5e7eb); cursor: pointer; text-align: left; width: 100%;
      color: var(--text-color, #1c1c1e); box-sizing: border-box;
    }
    .ie-card-name { font-size: 15px; font-weight: 800; }
    .ie-card-sub { font-size: 12px; color: var(--hint-color, #6b7280); margin-top: 2px; }
    .ie-badge { font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 8px; background: rgba(36,129,204,0.12); color: var(--accent-color, #2481cc); white-space: nowrap; }
    .ie-info-box {
      background: var(--secondary-bg, #f4f5f7); border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 14px; padding: 13px; margin-bottom: 12px; font-size: 13px; line-height: 1.5;
    }
    .ie-sec-item {
      padding: 10px 12px; border-radius: 11px; background: var(--bg-color, #ffffff);
      border: 1px solid var(--border-color, #e5e7eb); margin-bottom: 8px;
    }
    .ie-timer {
      font-size: 14px; font-weight: 800; color: #ef4444; background: rgba(239,68,68,0.12);
      padding: 5px 10px; border-radius: 8px; font-variant-numeric: tabular-nums;
    }
    .ie-opt {
      width: 100%; text-align: left; padding: 12px 14px; margin-bottom: 8px; border-radius: 12px;
      border: 1.5px solid var(--border-color, #d1d5db); background: var(--secondary-bg, #f4f5f7);
      color: var(--text-color, #1c1c1e); font-size: 14px; font-weight: 600; cursor: pointer;
    }
    .ie-opt.ok { border-color: #16a34a; background: rgba(22,163,74,0.15); }
    .ie-opt.no { border-color: #dc2626; background: rgba(220,38,38,0.15); }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "ie-overlay";
  document.body.appendChild(overlay);

  function stopTimer() { if (timerInt) { clearInterval(timerInt); timerInt = null; } }
  function fmtTimer(s) {
    const m = Math.floor(s / 60), r = s % 60;
    return (m < 10 ? "0" + m : m) + ":" + (r < 10 ? "0" + r : r);
  }

  function renderHome() {
    stopTimer();
    const cats = ["Barchasi", "Ingliz tili", "Turk tili", "Rus tili", "Koreys tili", "Arab tili", "Moliya va Buxgalteriya"];
    const list = activeCat === "Barchasi" ? EXAMS : EXAMS.filter(e => e.category === activeCat);

    overlay.innerHTML = `
      <div class="ie-sticky">
        <div class="ie-top">
          <button class="ie-btn" id="ie-close">← Orqaga</button>
          <h2 class="ie-title">🌍 Xalqaro imtihonlar (${EXAMS.length})</h2>
          <div style="width:62px;"></div>
        </div>
        <div class="ie-cats">
          ${cats.map(c => `<button class="ie-cat ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}
        </div>
      </div>
      <div class="ie-grid">
        ${list.map(e => `
          <button class="ie-card" data-id="${e.id}">
            <div style="min-width:0;">
              <div class="ie-card-name">${e.flag} ${e.name}</div>
              <div class="ie-card-sub">${e.fullName}</div>
              <div class="ie-card-sub">⏱ ${e.totalTime} • ${e.sections.length} bo‘lim</div>
            </div>
            <span class="ie-badge">Kirish →</span>
          </button>
        `).join("")}
      </div>
    `;

    document.getElementById("ie-close").onclick = () => overlay.classList.remove("open");
    overlay.querySelectorAll("[data-cat]").forEach(b => {
      b.onclick = () => { activeCat = b.getAttribute("data-cat"); renderHome(); };
    });
    overlay.querySelectorAll("[data-id]").forEach(b => {
      b.onclick = () => renderDetail(EXAMS.find(x => x.id === b.getAttribute("data-id")));
    });
  }

  function renderDetail(exam) {
    stopTimer();
    curExam = exam;
    overlay.innerHTML = `
      <div class="ie-sticky">
        <div class="ie-top">
          <button class="ie-btn" id="ie-back-list">← Ro‘yxat</button>
          <h2 class="ie-title">${exam.flag} ${exam.name}</h2>
          <div style="width:62px;"></div>
        </div>
      </div>
      <div class="ie-info-box">
        <div><b>📌 To‘liq nomi:</b> ${exam.fullName}</div>
        <div><b>📂 Turlari:</b> ${exam.types}</div>
        <div><b>💻 Shakli:</b> ${exam.format}</div>
        <div><b>⏱ Umumiy vaqt:</b> ${exam.totalTime}</div>
        <div><b>📊 Baholash:</b> ${exam.scoring}</div>
        <div><b>✅ O‘tish tartibi:</b> ${exam.passRule}</div>
      </div>
      <h3 style="margin:4px 0 8px;font-size:14px;">📋 Rasmiy bo‘limlar tartibi va vaqti:</h3>
      ${exam.sections.map(s => `
        <div class="ie-sec-item">
          <div style="font-weight:800;font-size:13px;">${s.name} <span style="color:var(--accent-color,#2481cc);">(${s.minutes} daq)</span></div>
          <div style="font-size:12px;color:var(--hint-color,#6b7280);margin-top:3px;">${s.desc}</div>
        </div>
      `).join("")}
      <button class="ie-btn-primary" id="ie-start-sim" style="margin-top:10px;">🚀 Rasmiy tartibda sinov imtihonini boshlash</button>
    `;

    document.getElementById("ie-back-list").onclick = renderHome;
    document.getElementById("ie-start-sim").onclick = () => {
      curSecIdx = 0; score = 0; renderSimSection();
    };
  }

  function renderSimSection() {
    stopTimer();
    const sec = curExam.sections[curSecIdx];
    secondsLeft = sec.minutes * 60;

    overlay.innerHTML = `
      <div class="ie-sticky">
        <div class="ie-top">
          <button class="ie-btn" id="ie-quit">✕ Chiqish</button>
          <h2 class="ie-title">${curExam.name} (${curSecIdx + 1}/${curExam.sections.length})</h2>
          <span class="ie-timer" id="ie-t">${fmtTimer(secondsLeft)}</span>
        </div>
      </div>
      <div class="ie-info-box">
        <div style="font-weight:800;font-size:14px;">${sec.name}</div>
        <div style="font-size:12px;color:var(--hint-color,#6b7280);margin-top:4px;">${sec.desc}</div>
      </div>
      <div style="font-size:15px;font-weight:700;margin:10px 0 12px;line-height:1.45;">${sec.q}</div>
      <div id="ie-opts">
        ${sec.opts.map((o, i) => `<button class="ie-opt" data-i="${i}">${String.fromCharCode(65 + i)}) ${o}</button>`).join("")}
      </div>
      <button class="ie-btn-primary" id="ie-next" style="display:none;margin-top:10px;">
        ${curSecIdx + 1 < curExam.sections.length ? "Keyingi bo‘lim →" : "Natijani ko‘rish 🏁"}
      </button>
    `;

    timerInt = setInterval(() => {
      secondsLeft--;
      const el = document.getElementById("ie-t");
      if (el) el.textContent = fmtTimer(Math.max(0, secondsLeft));
      if (secondsLeft <= 0) { stopTimer(); nextStep(); }
    }, 1000);

    document.getElementById("ie-quit").onclick = () => renderDetail(curExam);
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
    if (curSecIdx + 1 < curExam.sections.length) {
      curSecIdx++;
      renderSimSection();
    } else {
      stopTimer();
      const pct = Math.round((score / curExam.sections.length) * 100);
      overlay.innerHTML = `
        <div class="ie-sticky">
          <div class="ie-top">
            <button class="ie-btn" id="ie-done-back">← Ro‘yxat</button>
            <h2 class="ie-title">🏁 Natija — ${curExam.name}</h2>
            <div style="width:62px;"></div>
          </div>
        </div>
        <div class="ie-info-box" style="text-align:center;padding:24px 14px;">
          <div style="font-size:40px;margin-bottom:8px;">${pct >= 70 ? "🏆" : "📘"}</div>
          <div style="font-size:20px;font-weight:800;">${score} / ${curExam.sections.length} (${pct}%)</div>
          <div style="margin-top:8px;font-size:13px;color:var(--hint-color,#6b7280);">
            Rasmiy baholash tizimi: <b>${curExam.scoring}</b>
          </div>
        </div>
        <button class="ie-btn-primary" id="ie-retry">🔄 Qayta topshirish</button>
      `;
      document.getElementById("ie-done-back").onclick = renderHome;
      document.getElementById("ie-retry").onclick = () => { curSecIdx = 0; score = 0; renderSimSection(); };
    }
  }

  function openInternationalExams() {
    overlay.classList.add("open");
    renderHome();
  }

  window.openInternationalExams = openInternationalExams;

  // Ilovadagi Imtihonlar / Testlar bo'limiga avtomatik tugma qo'shish
  const injectTimer = setInterval(() => {
    if (document.getElementById("ie-launch-card")) { clearInterval(injectTimer); return; }
    const target = document.querySelector("#tests-view, #exams-view, .tests-container, main") || document.body;
    if (target) {
      const btn = document.createElement("button");
      btn.id = "ie-launch-card";
      btn.type = "button";
      btn.style.cssText = "display:flex;align-items:center;justify-content:space-between;width:calc(100% - 24px);margin:10px auto;padding:14px 16px;border-radius:14px;border:none;background:linear-gradient(135deg,#2481cc,#1b629c);color:#fff;font-size:14px;font-weight:800;cursor:pointer;box-shadow:0 4px 12px rgba(36,129,204,0.28);";
      btn.innerHTML = `<span>🌍 Xalqaro imtihonlar (IELTS, TYS, TÖMER, TORFL, TOPIK, CIMA...)</span><span>→</span>`;
      btn.onclick = openInternationalExams;
      target.prepend(btn);
      clearInterval(injectTimer);
    }
  }, 500);
})();
