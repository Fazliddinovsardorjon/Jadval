(function initEdvixTestsPro() {
  const GRADES = [5, 6, 7, 8, 9, 10, 11];
  const LEVELS = [
    { id: "A", name: "A (Boshlang‘ich)", desc: "Asosiy so‘zlar va sodda gaplar" },
    { id: "A+", name: "A+ (Boshlang‘ich yuqori)", desc: "Kundalik muloqot va asosiy zamonlar" },
    { id: "B", name: "B (O‘rta)", desc: "Mustaqil muloqot va grammatika" },
    { id: "B+", name: "B+ (O‘rta yuqori)", desc: "Murakkab matnlar va erkin fikr" },
    { id: "C", name: "C (Yuqori)", desc: "Akademik va kasbiy til darajasi" },
    { id: "C+", name: "C+ (Mukammal)", desc: "Oliy darajadagi uslubiy va tahliliy testlar" }
  ];

  const SCHOOL_SUBJECTS = [
    { id: "ona_tili", name: "Ona tili", icon: "📖", desc: "Fonetika, leksikologiya, morfologiya, sintaksis" },
    { id: "adabiyot", name: "Adabiyot", icon: "📚", desc: "O‘zbek va jahon adabiyoti namunalari" },
    { id: "matematika", name: "Matematika", icon: "📐", desc: "Arifmetika, algebra va geometriya" },
    { id: "fizika", name: "Fizika", icon: "⚡", desc: "Mexanika, elektr, optika va kvant fizikasi" },
    { id: "kimyo", name: "Kimyo", icon: "🧪", desc: "Noorganik va organik kimyo asoslari" },
    { id: "biologiya", name: "Biologiya", icon: "🧬", desc: "Botanika, zoologiya, anatomiya va genetika" },
    { id: "tarix", name: "Tarix", icon: "🏛", desc: "O‘zbekiston va jahon tarixi" },
    { id: "geografiya", name: "Geografiya", icon: "🌍", desc: "Tabiiy, iqtisodiy va ijtimoiy geografiya" },
    { id: "informatika", name: "Informatika", icon: "💻", desc: "Algoritmlar, sanoq sistemalari va dasturlash" },
    { id: "huquq", name: "Davlat va huquq asoslari", icon: "⚖️", desc: "Konstitutsiya, fuqarolik va huquqiy asoslar" }
  ];

  const LANGUAGES = [
    { id: "en", name: "Ingliz tili", flag: "🇬🇧" },
    { id: "ru", name: "Rus tili", flag: "🇷🇺" },
    { id: "tr", name: "Turk tili", flag: "🇹🇷" },
    { id: "ko", name: "Koreys tili", flag: "🇰🇷" },
    { id: "ar", name: "Arab tili", flag: "🇸🇦" },
    { id: "de", name: "Nemis tili", flag: "🇩🇪" },
    { id: "fr", name: "Fransuz tili", flag: "🇫🇷" },
    { id: "zh", name: "Xitoy tili", flag: "🇨🇳" },
    { id: "ja", name: "Yapon tili", flag: "🇯🇵" },
    { id: "es", name: "Ispan tili", flag: "🇪🇸" }
  ];

  // Har bir fan va sinf bo'yicha real mavzular bazasi
  const SCHOOL_BANK = {
    ona_tili: [
      { g: [5, 6], q: "O‘zbek tilida nechta unli tovush bor?", opts: ["5 ta", "6 ta", "8 ta", "10 ta"], a: 1 },
      { g: [5, 6], q: "Qaysi qatorda faqat jarangli undoshlar berilgan?", opts: ["p, t, k, s", "b, d, g, z", "f, x, sh, ch", "m, n, p, t"], a: 1 },
      { g: [5, 6], q: "Ma’nosi bir-biriga yaqin so‘zlar nima deyiladi?", opts: ["Omonimlar", "Antonimlar", "Sinonimlar", "Paronimlar"], a: 2 },
      { g: [5, 6], q: "«Kitoblarimizdan» so‘zidagi o‘zakni toping.", opts: ["kitoblar", "kitob", "kitoblarimiz", "dan"], a: 1 },
      { g: [6, 7], q: "Qaysi so‘z turkumi predmetning belgisini bildiradi?", opts: ["Ot", "Sifat", "Son", "Fe’l"], a: 1 },
      { g: [6, 7], q: "«O‘qimoq» fe’lining majhul nisbat shaklini toping.", opts: ["O‘qitmoq", "O‘qilmoq", "O‘qishmoq", "O‘qinmoq"], a: 1 },
      { g: [7, 8], q: "Yordamchi so‘z turkumlari qaysi qatorda to‘g‘ri berilgan?", opts: ["Ot, sifat, son", "Ko‘makchi, bog‘lovchi, yuklama", "Undov, taqlid, modal", "Olmosh, ravish, fe’l"], a: 1 },
      { g: [8, 9], q: "Gapning bosh bo‘laklari qaysilar?", opts: ["Ega va kesim", "Aniqlovchi va to‘ldiruvchi", "Hol va kesim", "Ega va to‘ldiruvchi"], a: 0 },
      { g: [8, 9], q: "«Bahor keldi, gullar ochildi» qanday gap?", opts: ["Sodda gap", "Bog‘lovchisiz qo‘shma gap", "Ergashgan qo‘shma gap", "Atov gap"], a: 1 },
      { g: [9, 10, 11], q: "Nutq uslublari nechta asosiy turga bo‘linadi?", opts: ["3 ta", "4 ta", "5 ta", "6 ta"], a: 2 },
      { g: [10, 11], q: "Rasmiy-idoraviy uslubga xos hujjat qaysi?", opts: ["She’r", "Ariza va qaror", "Hikoya", "Maqol"], a: 1 },
      { g: [10, 11], q: "«Oq oltin» iborasi qaysi ma’no ko‘chish turiga kiradi?", opts: ["Metafora", "Metonimiya", "Sinekdoxa", "Vazifadoshlik"], a: 0 }
    ],
    adabiyot: [
      { g: [5, 6], q: "«Sariq devni minib» romani muallifi kim?", opts: ["O‘tkir Hoshimov", "Xudoyberdi To‘xtaboyev", "G‘afur G‘ulom", "Said Ahmad"], a: 1 },
      { g: [5, 6], q: "«Shum bola» qissasining muallifi kim?", opts: ["G‘afur G‘ulom", "Abdulla Qahhor", "Oybek", "Hamid Olimjon"], a: 0 },
      { g: [6, 7], q: "«Alpomish» dostoni qaysi janrga mansub?", opts: ["Ertak", "Qahramonlik dostoni", "Masal", "G‘azal"], a: 1 },
      { g: [7, 8], q: "Alisher Navoiyning «Xamsa»si nechta dostondan iborat?", opts: ["3 ta", "4 ta", "5 ta", "7 ta"], a: 2 },
      { g: [7, 8], q: "«Boburnoma» asari qaysi janrda yozilgan?", opts: ["Memuar (esdalik)", "Drama", "Komediya", "Doston"], a: 0 },
      { g: [8, 9], q: "«O‘tkan kunlar» romanining bosh qahramonlari kimlar?", opts: ["Otabek va Kumush", "Anvar va Ra’no", "Yo‘lchi va Gulnor", "Elmurod va Gulsum"], a: 0 },
      { g: [9, 10], q: "«Kecha va kunduz» romani muallifi kim?", opts: ["Abdulla Qodiriy", "Cho‘lpon", "Fitrat", "Usmon Nosir"], a: 1 },
      { g: [10, 11], q: "«Dahshat» hikoyasining muallifi kim?", opts: ["Abdulla Qahhor", "Odil Yoqubov", "Pirimqul Qodirov", "Erkin A’zam"], a: 0 },
      { g: [10, 11], q: "«Yulduzli tunlar» romani qaysi tarixiy shaxs haqida?", opts: ["Amir Temur", "Zahiriddin Muhammad Bobur", "Mirzo Ulug‘bek", "Jaloliddin Manguberdi"], a: 1 },
      { g: [10, 11], q: "Frans Kafkaning mashhur «Evrilish» asari bosh qahramoni kim?", opts: ["Gregor Zamza", "Raskolnikov", "Hamlet", "Faust"], a: 0 }
    ],
    fizika: [
      { g: [6, 7], q: "Tezlikning Xalqaro birliklar tizimidagi (SI) birligi nima?", opts: ["km/soat", "m/s", "m/s²", "N"], a: 1 },
      { g: [7, 8], q: "Nyutonning ikkinchi qonuni formulasi qaysi?", opts: ["F = m·a", "v = s/t", "P = F/S", "A = F·s"], a: 0 },
      { g: [8, 9], q: "Om qonuni (zanjirning bir qismi uchun) qanday yoziladi?", opts: ["I = U/R", "I = U·R", "U = I/R", "R = I·U"], a: 0 },
      { g: [9, 10], q: "Yorug‘likning vakuumdagi tezligi taxminan qancha?", opts: ["300 000 m/s", "300 000 km/s", "340 m/s", "150 000 km/s"], a: 1 },
      { g: [10, 11], q: "Foton energiyasi formulasi qaysi?", opts: ["E = mgh", "E = h·ν", "E = mv²/2", "E = qU"], a: 1 }
    ],
    kimyo: [
      { g: [7, 8], q: "Suvning kimyoviy formulasi qaysi?", opts: ["CO₂", "H₂O", "NaCl", "H₂SO₄"], a: 1 },
      { g: [7, 8], q: "Kislorodning kimyoviy belgisi nima?", opts: ["K", "O", "C", "H"], a: 1 },
      { g: [8, 9], q: "Osh tuzining kimyoviy formulasi qaysi?", opts: ["NaCl", "KCl", "NaOH", "CaCO₃"], a: 0 },
      { g: [9, 10], q: "Metan gazining formulasi qaysi?", opts: ["C₂H₆", "CH₄", "C₂H₄", "C₆H₆"], a: 1 },
      { g: [10, 11], q: "Avogadro soni nechaga teng?", opts: ["6.02 × 10²³", "3.14 × 10⁸", "9.81 × 10²", "1.6 × 10⁻¹⁹"], a: 0 }
    ],
    biologiya: [
      { g: [5, 6], q: "O‘simliklarda fotosintez jarayoni qaysi organoidda kechadi?", opts: ["Mitoxondriya", "Xloroplast", "Ribosoma", "Yadro"], a: 1 },
      { g: [7, 8], q: "Odam yuragi nechta kameradan iborat?", opts: ["2 ta", "3 ta", "4 ta", "5 ta"], a: 2 },
      { g: [8, 9], q: "Qonning qaysi hujayralari kislorod tashiydi?", opts: ["Leykotsitlar", "Eritrotsitlar", "Trombotsitlar", "Plazma"], a: 1 },
      { g: [9, 10, 11], q: "Irsiy axborotni saqlovchi molekula nima?", opts: ["DNK", "ATF", "Glyukoza", "Kraxmal"], a: 0 },
      { g: [10, 11], q: "Odam somatik hujayrasida nechta xromosoma bor?", opts: ["23 ta", "44 ta", "46 ta", "48 ta"], a: 2 }
    ],
    tarix: [
      { g: [5, 6], q: "Qadimgi Misr qaysi daryo bo‘yida vujudga kelgan?", opts: ["Dajla", "Nil", "Hind", "Amudaryo"], a: 1 },
      { g: [7, 8], q: "Amir Temur qaysi yilda tug‘ilgan?", opts: ["1336-yil", "1370-yil", "1405-yil", "1441-yil"], a: 0 },
      { g: [8, 9], q: "Mirzo Ulug‘bek rasadxonasi qaysi shaharda qurilgan?", opts: ["Buxoro", "Samarqand", "Xiva", "Toshkent"], a: 1 },
      { g: [9, 10], q: "Ikkinchi jahon urushi qaysi yillarda bo‘lib o‘tgan?", opts: ["1914–1918", "1939–1945", "1941–1945", "1935–1940"], a: 1 },
      { g: [10, 11], q: "O‘zbekiston Respublikasi Mustaqilligi qachon e’lon qilingan?", opts: ["1990-yil 20-iyun", "1991-yil 31-avgust", "1992-yil 8-dekabr", "1991-yil 29-dekabr"], a: 1 }
    ],
    geografiya: [
      { g: [5, 6], q: "Yer yuzidagi eng katta okean qaysi?", opts: ["Atlantika", "Hind", "Tinch okeani", "Shimoliy Muz"], a: 2 },
      { g: [6, 7], q: "Dunyodagi eng baland cho‘qqi qaysi?", opts: ["Kilimanjaro", "Everest (Jomolungma)", "Elbrus", "Monblan"], a: 1 },
      { g: [7, 8], q: "O‘zbekistonning eng uzun daryosi qaysi?", opts: ["Zarafshon", "Sirdaryo", "Amudaryo", "Chirchiq"], a: 1 },
      { g: [8, 9], q: "O‘zbekiston nechta davlat bilan chegaradosh?", opts: ["4 ta", "5 ta", "6 ta", "7 ta"], a: 1 },
      { g: [10, 11], q: "Aholi soni bo‘yicha dunyoda yetakchi davlatlar qaysilar?", opts: ["Hindiston va Xitoy", "AQSh va Braziliya", "Rossiya va Kanada", "Yaponiya va Germaniya"], a: 0 }
    ],
    informatika: [
      { g: [5, 6], q: "1 bayt necha bitga teng?", opts: ["4 bit", "8 bit", "16 bit", "1024 bit"], a: 1 },
      { g: [7, 8], q: "1 kilobayt necha baytga teng?", opts: ["100 bayt", "512 bayt", "1000 bayt", "1024 bayt"], a: 3 },
      { g: [8, 9], q: "Ikkilik sanoq sistemasida qaysi raqamlar ishlatiladi?", opts: ["0 va 1", "1 va 2", "0 dan 9 gacha", "0 dan 7 gacha"], a: 0 },
      { g: [9, 10], q: "Python tilida ekranga chiqarish operatori qaysi?", opts: ["echo()", "print()", "write()", "show()"], a: 1 },
      { g: [10, 11], q: "HTML nimani anglatadi?", opts: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Link", "Hyper Transfer Mail Line"], a: 0 }
    ],
    huquq: [
      { g: [8, 9], q: "O‘zbekiston Respublikasi Konstitutsiyasi ilk bor qachon qabul qilingan?", opts: ["1991-yil 1-sentabr", "1992-yil 8-dekabr", "1993-yil 2-sentabr", "2023-yil 30-aprel"], a: 1 },
      { g: [8, 9], q: "O‘zbekiston Respublikasida davlat hokimiyatining birdan-bir manbai kim?", opts: ["Vazirlar", "Xalq", "Sudlar", "Partiyalar"], a: 1 },
      { g: [9, 10], q: "O‘zbekistonda saylov huquqi necha yoshdan beriladi?", opts: ["16 yoshdan", "18 yoshdan", "21 yoshdan", "25 yoshdan"], a: 1 },
      { g: [10, 11], q: "Yangi tahrirdagi Konstitutsiya qaysi sanada referendum orqali qabul qilindi?", opts: ["2023-yil 30-aprel", "2022-yil 8-dekabr", "2024-yil 1-yanvar", "2021-yil 1-sentabr"], a: 0 },
      { g: [10, 11], q: "Qonun chiqaruvchi oliy organ nima deb ataladi?", opts: ["Vazirlar Mahkamasi", "Oliy Majlis", "Oliy Sud", "Prokuratura"], a: 1 }
    ]
  };

  // 10 ta chet tili uchun lug'at va grammatika bazasi (A dan C+ gacha)
  const LANG_WORDS = {
    en: [
      ["Book", "Kitob"], ["Water", "Suv"], ["Friend", "Do‘st"], ["School", "Maktab"], ["Time", "Vaqt"],
      ["Knowledge", "Bilim"], ["Decision", "Qaror"], ["Environment", "Atrof-muhit"], ["Opportunity", "Imkoniyat"], ["Responsibility", "Mas’uliyat"],
      ["Inevitable", "Muqarrar"], ["Comprehensive", "Keng qamrovli"], ["Ambiguous", "Noaniq"], ["Resilience", "Bardoshlilik"], ["Eloquent", "Fasohatli"]
    ],
    ru: [
      ["Книга", "Kitob"], ["Вода", "Suv"], ["Друг", "Do‘st"], ["Школа", "Maktab"], ["Время", "Vaqt"],
      ["Знание", "Bilim"], ["Решение", "Qaror"], ["Среда", "Muhit"], ["Возможность", "Imkoniyat"], ["Ответственность", "Mas’uliyat"],
      ["Неизбежный", "Muqarrar"], ["Всесторонний", "Har tomonlama"], ["Двусмысленный", "Ikki ma’noli"], ["Устойчивость", "Barqarorlik"], ["Красноречивый", "Notiq"]
    ],
    tr: [
      ["Kitap", "Kitob"], ["Su", "Suv"], ["Arkadaş", "Do‘st"], ["Okul", "Maktab"], ["Zaman", "Vaqt"],
      ["Bilgi", "Bilim"], ["Karar", "Qaror"], ["Çevre", "Atrof-muhit"], ["Fırsat", "Imkoniyat"], ["Sorumluluk", "Mas’uliyat"],
      ["Kaçınılmaz", "Muqarrar"], ["Kapsamlı", "Keng qamrovli"], ["Belirsiz", "Noaniq"], ["Dayanıklılık", "Chidamlilik"], ["Akıcı", "Ravon"]
    ],
    ko: [
      ["책 (Chaek)", "Kitob"], ["물 (Mul)", "Suv"], ["친구 (Chingu)", "Do‘st"], ["학교 (Hakgyo)", "Maktab"], ["시간 (Sigan)", "Vaqt"],
      ["지식 (Jisik)", "Bilim"], ["결정 (Gyeoljeong)", "Qaror"], ["환경 (Hwangyeong)", "Atrof-muhit"], ["기회 (Gihoe)", "Imkoniyat"], ["책임 (Chaegim)", "Mas’uliyat"],
      ["필연적 (Piryeonjeok)", "Muqarrar"], ["포괄적 (Pogwaljeok)", "Keng qamrovli"], ["모호한 (Mohohan)", "Noaniq"], ["회복력 (Hoebongnyeok)", "Tiklanish kuchi"], ["유창한 (Yuchanghan)", "Ravon"]
    ],
    ar: [
      ["كتاب (Kitab)", "Kitob"], ["ماء (Ma’)", "Suv"], ["صديق (Sadiq)", "Do‘st"], ["مدرسة (Madrasa)", "Maktab"], ["وقت (Waqt)", "Vaqt"],
      ["معرفة (Ma’rifa)", "Bilim"], ["قرار (Qarar)", "Qaror"], ["بيئة (Bi’a)", "Atrof-muhit"], ["فرصة (Fursa)", "Imkoniyat"], ["مسؤولية (Mas’uliya)", "Mas’uliyat"],
      ["حتمي (Hatmiy)", "Muqarrar"], ["شامل (Shamil)", "Keng qamrovli"], ["غامض (G‘amid)", "Noaniq"], ["مرونة (Muruna)", "Moslashuvchanlik"], ["فصيح (Fasih)", "Fasohatli"]
    ],
    de: [
      ["Buch", "Kitob"], ["Wasser", "Suv"], ["Freund", "Do‘st"], ["Schule", "Maktab"], ["Zeit", "Vaqt"],
      ["Wissen", "Bilim"], ["Entscheidung", "Qaror"], ["Umwelt", "Atrof-muhit"], ["Möglichkeit", "Imkoniyat"], ["Verantwortung", "Mas’uliyat"],
      ["Unvermeidlich", "Muqarrar"], ["Umfassend", "Keng qamrovli"], ["Mehrdeutig", "Noaniq"], ["Widerstandskraft", "Bardoshlilik"], ["Beredsam", "Fasohatli"]
    ],
    fr: [
      ["Livre", "Kitob"], ["Eau", "Suv"], ["Ami", "Do‘st"], ["École", "Maktab"], ["Temps", "Vaqt"],
      ["Savoir", "Bilim"], ["Décision", "Qaror"], ["Environnement", "Atrof-muhit"], ["Opportunité", "Imkoniyat"], ["Responsabilité", "Mas’uliyat"],
      ["Inévitable", "Muqarrar"], ["Complet", "Keng qamrovli"], ["Ambigu", "Noaniq"], ["Résilience", "Bardoshlilik"], ["Éloquent", "Fasohatli"]
    ],
    zh: [
      ["书 (Shū)", "Kitob"], ["水 (Shuǐ)", "Suv"], ["朋友 (Péngyou)", "Do‘st"], ["学校 (Xuéxiào)", "Maktab"], ["时间 (Shíjiān)", "Vaqt"],
      ["知识 (Zhīshi)", "Bilim"], ["决定 (Juédìng)", "Qaror"], ["环境 (Huánjìng)", "Atrof-muhit"], ["机会 (Jīhuì)", "Imkoniyat"], ["责任 (Zérèn)", "Mas’uliyat"],
      ["必然 (Bìrán)", "Muqarrar"], ["全面 (Quánmiàn)", "Keng qamrovli"], ["模糊 (Móhu)", "Noaniq"], ["韧性 (Rènxìng)", "Bardoshlilik"], ["流利 (Liúlì)", "Ravon"]
    ],
    ja: [
      ["本 (Hon)", "Kitob"], ["水 (Mizu)", "Suv"], ["友達 (Tomodachi)", "Do‘st"], ["学校 (Gakkō)", "Maktab"], ["時間 (Jikan)", "Vaqt"],
      ["知識 (Chishiki)", "Bilim"], ["決定 (Kettei)", "Qaror"], ["環境 (Kankyō)", "Atrof-muhit"], ["機会 (Kikai)", "Imkoniyat"], ["責任 (Sekinin)", "Mas’uliyat"],
      ["必然 (Hitsuzen)", "Muqarrar"], ["包括的 (Hōkatsuteki)", "Keng qamrovli"], ["曖昧 (Aimai)", "Noaniq"], ["回復力 (Kaifukuryoku)", "Bardoshlilik"], ["流暢 (Ryūchō)", "Ravon"]
    ],
    es: [
      ["Libro", "Kitob"], ["Agua", "Suv"], ["Amigo", "Do‘st"], ["Escuela", "Maktab"], ["Tiempo", "Vaqt"],
      ["Conocimiento", "Bilim"], ["Decisión", "Qaror"], ["Medio ambiente", "Atrof-muhit"], ["Oportunidad", "Imkoniyat"], ["Responsabilidad", "Mas’uliyat"],
      ["Inevitable", "Muqarrar"], ["Integral", "Keng qamrovli"], ["Ambiguo", "Noaniq"], ["Resiliencia", "Bardoshlilik"], ["Elocuente", "Fasohatli"]
    ]
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Har qanday fan va sinf uchun aniq 25 ta savol yaratish
  function buildSchoolTest(subjectId, grade) {
    const questions = [];

    if (subjectId === "matematika") {
      for (let i = 0; i < 25; i++) {
        let q = "", ans = 0;
        if (grade <= 6) {
          const a = Math.floor(Math.random() * 40) + 10, b = Math.floor(Math.random() * 30) + 5;
          if (i % 3 === 0) { q = `${grade}-sinf: ${a} + ${b} × 2 nechaga teng?`; ans = a + b * 2; }
          else if (i % 3 === 1) { q = `${grade}-sinf: Tomoni ${b} sm bo‘lgan kvadratning perimetri qancha?`; ans = b * 4; }
          else { q = `${grade}-sinf: ${a * 3} sonini 3 ga bo‘lganda necha chiqadi?`; ans = a; }
        } else if (grade <= 8) {
          const x = Math.floor(Math.random() * 12) + 2, k = Math.floor(Math.random() * 5) + 2, c = Math.floor(Math.random() * 15) + 3;
          if (i % 2 === 0) { q = `${grade}-sinf: ${k}x + ${c} = ${k * x + c} tenglamani yeching. x = ?`; ans = x; }
          else { q = `${grade}-sinf: ${x}² + ${c} ifodaning qiymatini toping.`; ans = x * x + c; }
        } else {
          const x = Math.floor(Math.random() * 10) + 2, b = Math.floor(Math.random() * 6) + 2;
          if (i % 2 === 0) { q = `${grade}-sinf: f(x) = ${b}x² - ${x} funksiyaning x = 2 dagi qiymati?`; ans = b * 4 - x; }
          else { q = `${grade}-sinf: Arifmetik progressiyada a₁ = ${x}, d = ${b}. a₅ ni toping.`; ans = x + 4 * b; }
        }
        const wrong1 = ans + 2, wrong2 = ans - 3 >= 0 ? ans - 3 : ans + 5, wrong3 = ans + 4;
        const opts = shuffle([String(ans), String(wrong1), String(wrong2), String(wrong3)]);
        questions.push({ q, opts, a: opts.indexOf(String(ans)) });
      }
      return questions;
    }

    const bank = SCHOOL_BANK[subjectId] || [];
    const matched = bank.filter(item => item.g.includes(grade));
    const pool = matched.length ? matched.concat(bank.filter(item => !item.g.includes(grade))) : bank;

    for (let i = 0; i < 25; i++) {
      const base = pool[i % pool.length];
      const prefix = i >= pool.length ? `(${grade}-sinf, ${i + 1}-topshiriq) ` : `[${grade}-sinf] `;
      questions.push({ q: prefix + base.q, opts: base.opts.slice(), a: base.a });
    }
    return questions;
  }

  // Har qanday chet tili va daraja (A..C+) uchun aniq 25 ta savol yaratish
  function buildLangTest(langId, levelId) {
    const words = LANG_WORDS[langId] || LANG_WORDS.en;
    const langObj = LANGUAGES.find(l => l.id === langId);
    const levelIdx = LEVELS.findIndex(l => l.id === levelId);
    const start = levelIdx <= 1 ? 0 : levelIdx <= 3 ? 5 : 10;
    const tierWords = words.slice(start, start + 5);
    const questions = [];

    for (let i = 0; i < 25; i++) {
      const pair = tierWords[i % tierWords.length];
      const reverse = i % 2 === 1;
      const others = shuffle(words.filter(w => w[0] !== pair[0])).slice(0, 3);

      if (!reverse) {
        const opts = shuffle([pair[1], others[0][1], others[1][1], others[2][1]]);
        questions.push({
          q: `[${langObj.name} • ${levelId}] «${pair[0]}» so‘zining o‘zbekcha tarjimasini toping:`,
          opts,
          a: opts.indexOf(pair[1])
        });
      } else {
        const opts = shuffle([pair[0], others[0][0], others[1][0], others[2][0]]);
        questions.push({
          q: `[${langObj.name} • ${levelId}] «${pair[1]}» so‘zi ${langObj.name}da qanday bo‘ladi?`,
          opts,
          a: opts.indexOf(pair[0])
        });
      }
    }
    return questions;
  }

  // UI va Holat
  let state = { tab: "school", title: "", questions: [], idx: 0, score: 0, timer: null, sec: 1800 };

  const style = document.createElement("style");
  style.textContent = `
    #tp-overlay {
      position: fixed; inset: 0; z-index: 9992;
      background: var(--bg-color, #111215); color: var(--text-color, #ffffff);
      display: none; flex-direction: column; overflow-y: auto;
      padding: 0 14px 40px; box-sizing: border-box;
    }
    #tp-overlay.open { display: flex; }
    .tp-sticky {
      position: sticky; top: 0; z-index: 20;
      background: var(--bg-color, #111215);
      padding: 12px 0 10px; border-bottom: 1px solid var(--border-color, rgba(255,255,255,0.1));
      margin-bottom: 12px;
    }
    .tp-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
    .tp-btn {
      border: 1px solid var(--border-color, rgba(255,255,255,0.16));
      background: var(--secondary-bg, #1c1d21); color: var(--text-color, #ffffff);
      padding: 7px 12px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer;
    }
    .tp-title { font-size: 16px; font-weight: 800; margin: 0; text-align: center; flex: 1; }
    .tp-tabs { display: flex; gap: 8px; }
    .tp-tab {
      flex: 1; padding: 10px; border-radius: 12px; font-size: 13px; font-weight: 800;
      border: 1px solid var(--border-color, rgba(255,255,255,0.14));
      background: var(--secondary-bg, #1c1d21); color: var(--text-color, #ffffff); cursor: pointer;
    }
    .tp-tab.active { background: var(--accent-color, #2b8cee); border-color: var(--accent-color, #2b8cee); color: #fff; }
    .tp-list { display: flex; flex-direction: column; gap: 9px; }
    .tp-card {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: 14px; border-radius: 14px; background: var(--secondary-bg, #1c1d21);
      border: 1px solid var(--border-color, rgba(255,255,255,0.1));
      color: var(--text-color, #ffffff); text-align: left; width: 100%; cursor: pointer; box-sizing: border-box;
    }
    .tp-card-name { font-size: 15px; font-weight: 800; }
    .tp-card-sub { font-size: 12px; color: var(--hint-color, #9ca3af); margin-top: 2px; }
    .tp-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .tp-grade-btn {
      padding: 16px 12px; border-radius: 14px; background: var(--secondary-bg, #1c1d21);
      border: 1.5px solid var(--border-color, rgba(255,255,255,0.12));
      color: var(--text-color, #ffffff); text-align: center; cursor: pointer;
    }
    .tp-timer {
      font-size: 14px; font-weight: 800; color: #ef4444; background: rgba(239,68,68,0.15);
      padding: 5px 10px; border-radius: 8px; font-variant-numeric: tabular-nums;
    }
    .tp-opt {
      width: 100%; text-align: left; padding: 13px 14px; margin-bottom: 9px; border-radius: 12px;
      border: 1.5px solid var(--border-color, rgba(255,255,255,0.14));
      background: var(--secondary-bg, #1c1d21); color: var(--text-color, #ffffff);
      font-size: 14px; font-weight: 600; cursor: pointer;
    }
    .tp-opt.ok { border-color: #16a34a; background: rgba(22,163,74,0.2); }
    .tp-opt.no { border-color: #dc2626; background: rgba(220,38,38,0.2); }
    .tp-primary {
      width: 100%; padding: 13px; border-radius: 12px; border: none;
      background: var(--accent-color, #2b8cee); color: #fff; font-size: 14px; font-weight: 800; cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "tp-overlay";
  document.body.appendChild(overlay);

  function stopTimer() { if (state.timer) { clearInterval(state.timer); state.timer = null; } }
  function fmt(s) { const m = Math.floor(s / 60), r = s % 60; return (m < 10 ? "0" + m : m) + ":" + (r < 10 ? "0" + r : r); }

  function renderMain() {
    stopTimer();
    overlay.innerHTML = `
      <div class="tp-sticky">
        <div class="tp-top">
          <button class="tp-btn" id="tp-close">← Orqaga</button>
          <h2 class="tp-title">📝 Testlar</h2>
          <div style="width:62px;"></div>
        </div>
        <div class="tp-tabs">
          <button class="tp-tab ${state.tab === "school" ? "active" : ""}" id="tp-tab-school">🏫 Umumta’lim fanlari</button>
          <button class="tp-tab ${state.tab === "lang" ? "active" : ""}" id="tp-tab-lang">🌍 Chet tillari (10)</button>
        </div>
      </div>
      <div class="tp-list" id="tp-body">
        ${state.tab === "school"
          ? SCHOOL_SUBJECTS.map(s => `
              <button class="tp-card" data-sub="${s.id}">
                <div>
                  <div class="tp-card-name">${s.icon} ${s.name}</div>
                  <div class="tp-card-sub">${s.desc} • 5–11 sinflar</div>
                </div>
                <span style="color:var(--accent-color,#2b8cee);font-weight:800;">→</span>
              </button>
            `).join("")
          : LANGUAGES.map(l => `
              <button class="tp-card" data-lang="${l.id}">
                <div>
                  <div class="tp-card-name">${l.flag} ${l.name}</div>
                  <div class="tp-card-sub">Darajalar: A, A+, B, B+, C, C+ • 25 savol</div>
                </div>
                <span style="color:var(--accent-color,#2b8cee);font-weight:800;">→</span>
              </button>
            `).join("")
        }
      </div>
    `;

    document.getElementById("tp-close").onclick = () => overlay.classList.remove("open");
    document.getElementById("tp-tab-school").onclick = () => { state.tab = "school"; renderMain(); };
    document.getElementById("tp-tab-lang").onclick = () => { state.tab = "lang"; renderMain(); };

    overlay.querySelectorAll("[data-sub]").forEach(b => {
      b.onclick = () => renderGrades(SCHOOL_SUBJECTS.find(x => x.id === b.getAttribute("data-sub")));
    });
    overlay.querySelectorAll("[data-lang]").forEach(b => {
      b.onclick = () => renderLevels(LANGUAGES.find(x => x.id === b.getAttribute("data-lang")));
    });
  }

  function renderGrades(sub) {
    overlay.innerHTML = `
      <div class="tp-sticky">
        <div class="tp-top">
          <button class="tp-btn" id="tp-back">← Fanlar</button>
          <h2 class="tp-title">${sub.icon} ${sub.name}</h2>
          <div style="width:62px;"></div>
        </div>
      </div>
      <div style="font-size:13px;color:var(--hint-color,#9ca3af);margin-bottom:12px;">
        Sinfni tanlang — har bir sinfda <b>25 ta savol</b> va <b>30 daqiqa</b> vaqt beriladi:
      </div>
      <div class="tp-grid-2">
        ${GRADES.map(g => `
          <button class="tp-grade-btn" data-g="${g}">
            <div style="font-size:18px;font-weight:800;">${g}-sinf</div>
            <div style="font-size:12px;color:var(--hint-color,#9ca3af);margin-top:4px;">25 savol • 30 daq</div>
          </button>
        `).join("")}
      </div>
    `;
    document.getElementById("tp-back").onclick = renderMain;
    overlay.querySelectorAll("[data-g]").forEach(b => {
      b.onclick = () => {
        const g = Number(b.getAttribute("data-g"));
        startQuiz(`${sub.name} (${g}-sinf)`, buildSchoolTest(sub.id, g), 30 * 60);
      };
    });
  }

  function renderLevels(lang) {
    overlay.innerHTML = `
      <div class="tp-sticky">
        <div class="tp-top">
          <button class="tp-btn" id="tp-back">← Tillar</button>
          <h2 class="tp-title">${lang.flag} ${lang.name}</h2>
          <div style="width:62px;"></div>
        </div>
      </div>
      <div style="font-size:13px;color:var(--hint-color,#9ca3af);margin-bottom:12px;">
        Darajani tanlang — har bir darajada <b>25 ta savol</b> va <b>30 daqiqa</b> vaqt beriladi:
      </div>
      <div class="tp-list">
        ${LEVELS.map(lv => `
          <button class="tp-card" data-lv="${lv.id}">
            <div>
              <div class="tp-card-name">🎯 ${lv.name}</div>
              <div class="tp-card-sub">${lv.desc} • 25 savol</div>
            </div>
            <span style="color:var(--accent-color,#2b8cee);font-weight:800;">Boshlash →</span>
          </button>
        `).join("")}
      </div>
    `;
    document.getElementById("tp-back").onclick = renderMain;
    overlay.querySelectorAll("[data-lv]").forEach(b => {
      b.onclick = () => {
        const lv = b.getAttribute("data-lv");
        startQuiz(`${lang.name} (${lv})`, buildLangTest(lang.id, lv), 30 * 60);
      };
    });
  }

  function startQuiz(title, questions, seconds) {
    stopTimer();
    state.title = title;
    state.questions = questions;
    state.idx = 0;
    state.score = 0;
    state.sec = seconds;
    renderQuestion();
    state.timer = setInterval(() => {
      state.sec--;
      const el = document.getElementById("tp-t");
      if (el) el.textContent = fmt(Math.max(0, state.sec));
      if (state.sec <= 0) { stopTimer(); renderResult(); }
    }, 1000);
  }

  function renderQuestion() {
    const qObj = state.questions[state.idx];
    overlay.innerHTML = `
      <div class="tp-sticky">
        <div class="tp-top">
          <button class="tp-btn" id="tp-quit">✕ Chiqish</button>
          <h2 class="tp-title">${state.idx + 1} / ${state.questions.length}</h2>
          <span class="tp-timer" id="tp-t">${fmt(state.sec)}</span>
        </div>
        <div style="font-size:12px;color:var(--hint-color,#9ca3af);text-align:center;">${state.title}</div>
      </div>
      <div style="font-size:15px;font-weight:700;line-height:1.45;margin:10px 0 14px;">${state.idx + 1}. ${qObj.q}</div>
      <div>
        ${qObj.opts.map((o, i) => `<button class="tp-opt" data-i="${i}">${String.fromCharCode(65 + i)}) ${o}</button>`).join("")}
      </div>
      <button class="tp-primary" id="tp-next" style="display:none;margin-top:10px;">
        ${state.idx + 1 < state.questions.length ? "Keyingi savol →" : "Natijani ko‘rish 🏁"}
      </button>
    `;

    document.getElementById("tp-quit").onclick = renderMain;
    let locked = false;
    overlay.querySelectorAll(".tp-opt").forEach(btn => {
      btn.onclick = () => {
        if (locked) return;
        locked = true;
        const chosen = Number(btn.getAttribute("data-i"));
        if (chosen === qObj.a) { btn.classList.add("ok"); state.score++; }
        else {
          btn.classList.add("no");
          const right = overlay.querySelector(`.tp-opt[data-i="${qObj.a}"]`);
          if (right) right.classList.add("ok");
        }
        document.getElementById("tp-next").style.display = "block";
      };
    });
    document.getElementById("tp-next").onclick = () => {
      if (state.idx + 1 < state.questions.length) { state.idx++; renderQuestion(); }
      else { stopTimer(); renderResult(); }
    };
  }

  function renderResult() {
    const pct = Math.round((state.score / state.questions.length) * 100);
    overlay.innerHTML = `
      <div class="tp-sticky">
        <div class="tp-top">
          <button class="tp-btn" id="tp-done">← Bo‘limlar</button>
          <h2 class="tp-title">🏁 Test natijasi</h2>
          <div style="width:62px;"></div>
        </div>
      </div>
      <div style="background:var(--secondary-bg,#1c1d21);border-radius:16px;padding:24px 16px;text-align:center;margin-bottom:14px;">
        <div style="font-size:44px;margin-bottom:8px;">${pct >= 70 ? "🏆" : "📘"}</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:6px;">${state.title}</div>
        <div style="font-size:24px;font-weight:800;color:var(--accent-color,#2b8cee);">${state.score} / ${state.questions.length} (${pct}%)</div>
      </div>
      <button class="tp-primary" id="tp-again">🔄 Qayta ishlash</button>
    `;
    document.getElementById("tp-done").onclick = renderMain;
    document.getElementById("tp-again").onclick = renderMain;
  }

  function openTestsPro() {
    overlay.classList.add("open");
    renderMain();
  }

  window.openTestsPro = openTestsPro;

  // Bosh ekrandagi "Testlar" kartasini bosganda avtomatik ochilishi uchun ulash
  document.addEventListener("click", (e) => {
    const card = e.target.closest("button, div, a");
    if (!card || card.closest("#tp-overlay") || card.closest("#ie-overlay")) return;
    const txt = (card.textContent || "").trim();
    if (/^(📝)?\s*Testlar(\s|$)/i.test(txt) && txt.length < 80) {
      e.preventDefault();
      e.stopPropagation();
      openTestsPro();
    }
  }, true);
})();
