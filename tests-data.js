window.TESTS_DB = {
  // 1. UMUMTA'LIM FANLARI (10 ta fan x 10 savol = 100 savol)
  schoolSubjects: [
    {
      id: "ona_tili",
      name: "Ona tili va adabiyot",
      icon: "📖",
      questions: [
        ["O‘zbek tilida nechta unli tovush bor?", ["5 ta", "6 ta", "7 ta", "8 ta"], 1],
        ["Alisher Navoiyning «Xamsa» asari nechta dostondan iborat?", ["3 ta", "4 ta", "5 ta", "7 ta"], 2],
        ["«O‘tkan kunlar» romanining muallifi kim?", ["Abdulla Qodiriy", "Cho‘lpon", "Oybek", "Abdulla Qahhor"], 0],
        ["Qaysi qatorda sifat so‘z turkumiga oid so‘z berilgan?", ["Yugurmoq", "Kitob", "Baland", "Tezda"], 2],
        ["«Kelajak» so‘zida nechta bo‘g‘in bor?", ["2 ta", "3 ta", "4 ta", "1 ta"], 1],
        ["«Boburnoma» asari qaysi janrda yozilgan?", ["Memuar (esdalik)", "Drama", "Doston", "Masal"], 0],
        ["Qaratqich kelishigi qo‘shimchasi qaysi?", ["-ni", "-ga", "-dan", "-ning"], 3],
        ["Cho‘lponning mashhur romani qaysi?", ["«Scorpion»", "«Kecha va kunduz»", "«Navoiy»", "«Sarob»"], 1],
        ["«Boshini egmoq» iborasi qanday ma’noni bildiradi?", ["Xursand bo‘lmoq", "Shoshilmoq", "Bo‘ysunmoq, itoat qilmoq", "G‘azablanmoq"], 2],
        ["Gapning bosh bo‘laklari qaysilar?", ["Ega va kesim", "Aniqlovchi va hol", "To‘ldiruvchi va ega", "Kesim va hol"], 0]
      ]
    },
    {
      id: "matematika",
      name: "Matematika",
      icon: "📐",
      questions: [
        ["2x + 6 = 18 tenglamaning ildizi nechaga teng?", ["4", "6", "8", "12"], 1],
        ["Uchburchakning ichki burchaklari yig‘indisi nechaga teng?", ["90°", "120°", "180°", "360°"], 2],
        ["144 ning kvadrat ildizi (√144) nechaga teng?", ["12", "14", "11", "16"], 0],
        ["250 sonining 20 foizi nechaga teng?", ["25", "40", "50", "60"], 2],
        ["Kvadratning tomoni 7 sm bo‘lsa, uning yuzi qancha?", ["14 sm²", "28 sm²", "42 sm²", "49 sm²"], 3],
        ["3 ning 4-darajasi (3⁴) nechaga teng?", ["27", "81", "64", "12"], 1],
        ["Eng kichik tub son qaysi?", ["2", "1", "3", "0"], 0],
        ["(a + b)² ifodasining yoyilmasi qaysi?", ["a² + b²", "a² - 2ab + b²", "a² + 2ab + b²", "2a + 2b"], 2],
        ["Aylana uzunligini topish formulasi qaysi?", ["πr²", "2πr", "πd²", "4πr"], 1],
        ["3/4 + 1/2 yig‘indisi o‘nli kasrda nechaga teng?", ["0.75", "1.0", "1.5", "1.25"], 3]
      ]
    },
    {
      id: "tarix",
      name: "Tarix",
      icon: "🏛️",
      questions: [
        ["Amir Temur qaysi yilda tug‘ilgan?", ["1336-yil", "1370-yil", "1405-yil", "1320-yil"], 0],
        ["O‘zbekiston mustaqilligi qachon e’lon qilingan?", ["1990-yil 20-iyun", "1991-yil 1-sentabr", "1991-yil 31-avgust", "1992-yil 8-dekabr"], 2],
        ["O‘zbekiston Konstitutsiyasi ilk bor qachon qabul qilingan?", ["1991-yil 31-avgust", "1992-yil 8-dekabr", "1993-yil 2-sentabr", "1992-yil 2-mart"], 1],
        ["Mirzo Ulug‘bek rasadxonasi qaysi shaharda qurilgan?", ["Samarqand", "Buxoro", "Xiva", "Toshkent"], 0],
        ["Jaloliddin Manguberdi qaysi davlat shahzodasi bo‘lgan?", ["Somoniylar", "Temuriylar", "Qoraxoniylar", "Xorazmshohlar"], 3],
        ["Buyuk Ipak yo‘li qaysi davrda shakllana boshlagan?", ["Mil. avv. V asr", "Mil. avv. II asr", "Milodiy III asr", "Milodiy VII asr"], 1],
        ["O‘zbekiston BMTga qachon a’zo bo‘lgan?", ["1991-yil 29-dekabr", "1992-yil 8-dekabr", "1992-yil 2-mart", "1993-yil 1-may"], 2],
        ["«Avesto» qaysi dinning muqaddas kitobi hisoblanadi?", ["Zardushtiylik", "Buddaviylik", "Moniylik", "Shomonizm"], 0],
        ["Ikkinchi jahon urushi qaysi yillarda bo‘lib o‘tgan?", ["1914–1918-yillar", "1939–1945-yillar", "1941–1945-yillar", "1935–1942-yillar"], 1],
        ["Qo‘qon xonligiga kim asos solgan?", ["Muhammad Rahimbiy", "Umarxon", "Shayboniyxon", "Shohruxbiy"], 3]
      ]
    },
    {
      id: "fizika",
      name: "Fizika",
      icon: "⚡",
      questions: [
        ["Kuchning SI tizimidagi o‘lchov birligi nima?", ["Joul (J)", "Nyuton (N)", "Paskal (Pa)", "Vatt (Vt)"], 1],
        ["Yorug‘likning vakuumdagi tezligi taxminan qancha?", ["300 000 km/s", "150 000 km/s", "30 000 km/s", "340 m/s"], 0],
        ["Zanjirning bir qismi uchun Om qonuni formulasi qaysi?", ["I = U · R", "U = I / R", "I = U / R", "R = I · U"], 2],
        ["Suv normal atmosfera bosimida necha gradusda qaynaydi?", ["80 °C", "90 °C", "120 °C", "100 °C"], 3],
        ["Elektr tok kuchini o‘lchaydigan asbob nima deyiladi?", ["Voltmetr", "Ampermetr", "Ommetr", "Termometr"], 1],
        ["Massaning SI tizimidagi asosiy birligi qaysi?", ["Kilogramm (kg)", "Gramm (g)", "Tonna (t)", "Nyuton (N)"], 0],
        ["Yer sirtida erkin tushish tezlanishi taxminan nechaga teng?", ["6.8 m/s²", "12.5 m/s²", "9.8 m/s²", "3.14 m/s²"], 2],
        ["Quvvatning o‘lchov birligi nima?", ["Joul", "Amper", "Volt", "Vatt"], 3],
        ["Tekis harakatda tezlik formulasi qaysi?", ["v = s / t", "v = s · t", "v = t / s", "v = a · t²"], 0],
        ["Atmosfera bosimi qaysi asbob bilan o‘lchanadi?", ["Dinamometr", "Barometr", "Spidometr", "Gigrometr"], 1]
      ]
    },
    {
      id: "kimyo",
      name: "Kimyo",
      icon: "🧪",
      questions: [
        ["Suvning kimyoviy formulasi qaysi?", ["CO₂", "H₂O", "O₂", "H₂O₂"], 1],
        ["Davriy jadvalda 1-tartib raqamli element qaysi?", ["Vodorod (H)", "Geliy (He)", "Kislorod (O)", "Litiy (Li)"], 0],
        ["Oltinning kimyoviy belgisi qaysi?", ["Ag", "Al", "Au", "Cu"], 2],
        ["Osh tuzining kimyoviy formulasi qaysi?", ["KCl", "CaCO₃", "NaOH", "NaCl"], 3],
        ["Havo tarkibida eng katta ulushga ega gaz qaysi?", ["Kislorod", "Azot", "Karbonat angidrid", "Argon"], 1],
        ["Kislorodning davriy jadvaldagi tartib raqami nechaga teng?", ["6", "7", "8", "16"], 2],
        ["Neytral eritmaning pH qiymati nechaga teng?", ["7", "1", "14", "5"], 0],
        ["Temirning kimyoviy belgisi qaysi?", ["Ti", "Cu", "Zn", "Fe"], 3],
        ["Karbonat angidridning formulasi qaysi?", ["CO", "CO₂", "CH₄", "SO₂"], 1],
        ["Sulfat kislotaning formulasi qaysi?", ["H₂SO₄", "HCl", "HNO₃", "H₂CO₃"], 0]
      ]
    },
    {
      id: "biologiya",
      name: "Biologiya",
      icon: "🧬",
      questions: [
        ["Tirik organizmlarning eng kichik tuzilish birligi nima?", ["Hujayra", "To‘qima", "Organ", "Molekula"], 0],
        ["O‘simliklarda fotosintez qaysi organoidda kechadi?", ["Ribosoma", "Vakuola", "Xloroplast", "Lizosoma"], 2],
        ["Odam yuragi nechta kameradan iborat?", ["2 ta", "4 ta", "3 ta", "5 ta"], 1],
        ["Irsiy axborotni saqlovchi molekula qaysi?", ["ATF", "Oqsil", "Glyukoza", "DNK"], 3],
        ["Qonda kislorod tashuvchi hujayralar qaysilar?", ["Eritrotsitlar", "Leykotsitlar", "Trombotsitlar", "Neyronlar"], 0],
        ["Kattta yoshli odam skeletida taxminan nechta suyak bor?", ["150 ta", "180 ta", "206 ta", "300 ta"], 2],
        ["Qaysi vitamin quyosh nuri ta’sirida terida sintezlanadi?", ["A vitamini", "D vitamini", "C vitamini", "K vitamini"], 1],
        ["O‘simliklarni o‘rganadigan fan bo‘limi nima deyiladi?", ["Botanika", "Zoologiya", "Mikologiya", "Anatomiya"], 0],
        ["Hujayraning «energetik stansiyasi» qaysi organoid?", ["Yadro", "Golji majmuasi", "Ribosoma", "Mitoxondriya"], 3],
        ["Odam organizmidagi eng katta ichki bez qaysi?", ["Oshqozon osti bezi", "Qalqonsimon bez", "Jigar", "Buyrak usti bezi"], 2]
      ]
    },
    {
      id: "geografiya",
      name: "Geografiya",
      icon: "🌍",
      questions: [
        ["Dunyodagi eng katta okean qaysi?", ["Atlantika okeani", "Tinch okeani", "Hind okeani", "Shimoliy Muz okeani"], 1],
        ["O‘zbekiston nechta davlat bilan chegaradosh?", ["4 ta", "6 ta", "5 ta", "7 ta"], 2],
        ["Yer yuzidagi eng baland tog‘ cho‘qqisi qaysi?", ["Everest (Jomolungma)", "Kilimanjaro", "Elbrus", "Monblan"], 0],
        ["Nil daryosi qaysi materikda joylashgan?", ["Osiyo", "Janubiy Amerika", "Yevropa", "Afrika"], 3],
        ["O‘zbekistondagi hududi eng katta viloyat qaysi?", ["Qashqadaryo", "Navoiy", "Buxoro", "Samarqand"], 1],
        ["Ekvator Yer sharini qaysi ikki qismga ajratadi?", ["Shimoliy va Janubiy yarimshar", "Sharqiy va G‘arbiy yarimshar", "Quruqlik va okean", "Tropik va qutb"], 0],
        ["O‘zbekistonning eng baland cho‘qqisi qaysi?", ["Katta Chimyon", "Bobotog‘", "Hazrati Sulton", "Beshtor"], 2],
        ["Dunyodagi eng chuqur ko‘l qaysi?", ["Kaspiy", "Viktoriya", "Issiqko‘l", "Baykal"], 3],
        ["Avstraliyaning poytaxti qaysi shahar?", ["Sidney", "Kanberra", "Melburn", "Brisben"], 1],
        ["Amudaryo va Sirdaryo qaysi havzaga tegishli?", ["Orol dengizi", "Kaspiy dengizi", "Hind okeani", "Qora dengiz"], 0]
      ]
    },
    {
      id: "informatika",
      name: "Informatika va AT",
      icon: "💻",
      questions: [
        ["1 bayt necha bitga teng?", ["4 bit", "16 bit", "8 bit", "32 bit"], 2],
        ["Veb-sahifalarning asosiy belgilash tili qaysi?", ["HTML", "SQL", "Excel", "PDF"], 0],
        ["Kompyuterning hisoblash va boshqaruv markazi nima?", ["Monitor", "Protsessor (CPU)", "Printer", "Klaviatura"], 1],
        ["RAM qanday xotira turi hisoblanadi?", ["Doimiy xotira", "Tashqi xotira", "Optik xotira", "Tezkor xotira"], 3],
        ["1 kilobayt ikkilik tizimda necha baytga teng?", ["1000 bayt", "512 bayt", "1024 bayt", "2048 bayt"], 2],
        ["Quyidagilardan qaysi biri dasturlash tili?", ["Python", "Windows", "Google Chrome", "Photoshop"], 0],
        ["Ctrl + C tugmalar birikmasi nima vazifa bajaradi?", ["Saqlash", "Nusxa olish", "O‘chirish", "Chop etish"], 1],
        ["Ikkilik sanoq sistemasida qaysi raqamlar ishlatiladi?", ["0 va 1", "1 va 2", "0 dan 9 gacha", "0, 1 va 2"], 0],
        ["Elektron jadvallar bilan ishlovchi dastur qaysi?", ["MS Word", "MS Paint", "Notepad", "MS Excel"], 3],
        ["HTTP protokoli nima uchun xizmat qiladi?", ["Fayl arxivlash", "Virusdan himoya", "Veb-sahifa ma’lumotlarini uzatish", "Matn terish"], 2]
      ]
    },
    {
      id: "huquq",
      name: "Huquqshunoslik",
      icon: "⚖️",
      questions: [
        ["O‘zbekistonning oliy yuridik kuchga ega asosiy qonuni nima?", ["Konstitutsiya", "Farmon", "Nizom", "Kodeks"], 0],
        ["O‘zbekistonda qonun chiqaruvchi oliy organ qaysi?", ["Vazirlar Mahkamasi", "Oliy sud", "Oliy Majlis", "Prokuratura"], 2],
        ["Saylovda ovoz berish huquqi necha yoshdan boshlanadi?", ["16 yoshdan", "18 yoshdan", "21 yoshdan", "25 yoshdan"], 1],
        ["Yangi tahrirdagi Konstitutsiya qachon referendumda qabul qilindi?", ["2021-yil 24-oktabr", "2022-yil 8-dekabr", "2024-yil 1-yanvar", "2023-yil 30-aprel"], 3],
        ["Bola huquqlari to‘g‘risidagi Konvensiya qaysi tashkilot hujjati?", ["BMT", "YUNESKO", "SHHT", "MDH"], 0],
        ["Davlat hokimiyati qaysi uch tarmoqqa bo‘linadi?", ["Markaziy, viloyat, tuman", "Qonun chiqaruvchi, ijro etuvchi, sud", "Siyosiy, iqtisodiy, madaniy", "Ichki, tashqi, harbiy"], 1],
        ["Aybsizlik prezumpsiyasi nimani bildiradi?", ["Har kim soliq to‘lashi shart", "Barcha qonun oldida teng", "Aybi sudda isbotlanmaguncha shaxs aybsizdir", "Sud majlisi ochiq o‘tadi"], 2],
        ["Umumiy o‘rta ta’lim Konstitutsiyada qanday belgilangan?", ["Majburiy va bepul", "Ixtiyoriy va pullik", "Faqat grant asosida", "Faqat xususiy"], 0],
        ["Fuqarolik kodeksi qanday munosabatlarni tartibga soladi?", ["Jinoyat va jazoni", "Soliq tizimini", "Diplomatik aloqalarni", "Mulkiy va shaxsiy nomulkiy munosabatlarni"], 3],
        ["O‘zbekiston Respublikasining davlat tili qaysi?", ["Turkiy til", "O‘zbek tili", "Barcha tillar", "Lotin tili"], 1]
      ]
    },
    {
      id: "tarbiya",
      name: "Tarbiya",
      icon: "🌱",
      questions: [
        ["«Bir bolaga yetti mahalla ota-ona» maqoli nimani targ‘ib qiladi?", ["Yolg‘izlikni", "Jamoaviy mas’uliyat va hamjihatlikni", "Raqobatni", "Tejamkorlikni"], 1],
        ["Halollikning asosiy mohiyati nima?", ["Rostgo‘ylik va birovning haqiga xiyonat qilmaslik", "Tez boyib ketish", "Faqat o‘zini o‘ylash", "Ko‘p gapirish"], 0],
        ["Empatiya tushunchasi nimani anglatadi?", ["O‘ziga ishonchsizlik", "Tanqid qilish", "Boshqalarning his-tuyg‘ularini tushunish va hamdardlik", "Beparvolik"], 2],
        ["Nizoli vaziyatni hal qilishning eng to‘g‘ri yo‘li qaysi?", ["Baqirib yengish", "Gaplashmay qo‘yish", "Aybdor izlash", "Sokin muloqot va o‘zaro kelishuv"], 3],
        ["«Vatan ostonadan boshlanadi» hikmati nimani bildiradi?", ["Vatanga mehr oila va o‘z uyini qadrlashdan boshlanadi", "Faqat sayohat qilish kerak", "Uydan chiqmaslik kerak", "Katta shaharda yashash kerak"], 0],
        ["Vaqtni to‘g‘ri rejalashtirishning asosiy foydasi nima?", ["Ko‘proq uxlash", "Maqsadlarga samarali va stresssiz erishish", "Hech narsa qilmaslik", "Do‘stlarni kamaytirish"], 1],
        ["Raqamli madaniyatga qaysi odat kiradi?", ["Parolni hammaga aytish", "Salbiy izoh yozish", "Internetda hurmat saqlash va shaxsiy ma’lumotni asrash", "Tekshirilmagan xabar tarqatish"], 2],
        ["Ekologik madaniyat qanday namoyon bo‘ladi?", ["Tabiatni asrash, suv va energiyani tejashda", "Ko‘proq plastik ishlatishda", "Daraxt kesishda", "Chiqindini istalgan joyga tashlashda"], 0],
        ["Haqiqiy liderning eng muhim fazilati qaysi?", ["Buyruqbozlik", "Xatoni birovga ag‘darish", "Yolg‘iz ishlash", "Mas’uliyat olish va jamoani ilhomlantirish"], 3],
        ["Kitobxonlik insonda nimani rivojlantiradi?", ["Faqat tez yozishni", "Dunyoqarash, nutq va tanqidiy fikrlashni", "Charchoqni", "E’tiborsizlikni"], 1]
      ]
    }
  ],

  // 2. CHET TILLARI (10 ta til x 10 savol = 100 savol)
  languages: [
    {
      id: "en",
      name: "Ingliz tili (English)",
      icon: "🇬🇧",
      questions: [
        ["«She ___ a teacher» gapiga to‘g‘ri fe’lni qo‘ying:", ["am", "is", "are", "be"], 1],
        ["«Knowledge» so‘zining o‘zbekcha tarjimasi nima?", ["Bilim", "Kitob", "Maktab", "Savol"], 0],
        ["«Go» fe’lining o‘tgan zamon (Past Simple) shakli qaysi?", ["goed", "gone", "went", "going"], 2],
        ["«Thank you very much» iborasi nimani bildiradi?", ["Kechirasiz", "Xayrli tong", "Salom", "Katta rahmat"], 3],
        ["«Child» so‘zining ko‘plik shakli qaysi?", ["childs", "children", "childes", "childrens"], 1],
        ["«I have ___ apple» gapiga qaysi artikl mos keladi?", ["an", "a", "the", "artikl kerak emas"], 0],
        ["«Always» so‘zining ma’nosi nima?", ["Hech qachon", "Ba’zan", "Har doim", "Kecha"], 2],
        ["«Where are you from?» savoli nimani so‘raydi?", ["Yoshingiz nechada?", "Ismingiz nima?", "Nima ish qilasiz?", "Qayerdansiz?"], 3],
        ["«Good» sifatining qiyosiy (Comparative) darajasi qaysi?", ["gooder", "better", "more good", "best"], 1],
        ["«To improve» fe’li qanday ma’noni bildiradi?", ["Yaxshilamoq, takomillashtirmoq", "Unutmoq", "Buzmoq", "Yopmoq"], 0]
      ]
    },
    {
      id: "ru",
      name: "Rus tili (Русский)",
      icon: "🇷🇺",
      questions: [
        ["«Доброе утро» iborasining tarjimasi nima?", ["Xayrli kech", "Xayrli tong", "Xayrli tun", "Salom"], 1],
        ["«Книга» so‘zi rus tilida qaysi jinsga (rod) kiradi?", ["Женский род (ayol)", "Мужской род (erkak)", "Средний род (o‘rta)", "Ko‘plik"], 0],
        ["«Я ___ студентом» (Men talabaman — o‘tgan/kelasi emas, hozirgi): to‘g‘ri shakl?", ["быть", "являешься", "являюсь", "есть"], 2],
        ["«Спасибо» so‘zining ma’nosi nima?", ["Iltimos", "Kechirasiz", "Marhamat", "Rahmat"], 3],
        ["«Большой» so‘zining antonimi (qarama-qarshisi) qaysi?", ["Высокий", "Маленький", "Новый", "Старый"], 1],
        ["«Сколько времени?» savoli nimani bildiradi?", ["Soat necha bo‘ldi?", "Necha pul?", "Qachon kelasiz?", "Yoshingiz nechada?"], 0],
        ["«Учитель» so‘zining ko‘plik shakli qaysi?", ["Учители", "Учительи", "Учителя", "Учител"], 2],
        ["«Я иду ___ школу» (Men maktabga ketyapman) — to‘g‘ri predlog:", ["на", "из", "под", "в"], 3],
        ["«Дружба» so‘zining o‘zbekcha ma’nosi nima?", ["Mehnat", "Do‘stlik", "Oilaviy", "Bilim"], 1],
        ["«Извините» so‘zi qachon ishlatiladi?", ["Uzr so‘rashda / kechirasiz", "Xayrlashishda", "Tabriklashda", "Rahmat aytishda"], 0]
      ]
    },
    {
      id: "de",
      name: "Nemis tili (Deutsch)",
      icon: "🇩🇪",
      questions: [
        ["Nemis tilida «Salom» qanday aytiladi?", ["Tschüss", "Hallo", "Danke", "Bitte"], 1],
        ["«Buch» (kitob) so‘zining aniq artikli qaysi?", ["das", "der", "die", "den"], 0],
        ["«Ich ___ aus Usbekistan» (Men O‘zbekistondanman):", ["bin", "bist", "komme", "kommst"], 2],
        ["«Danke schön» iborasi nimani bildiradi?", ["Kechirasiz", "Xayr", "Marhamat", "Katta rahmat"], 3],
        ["Nemis tilida «Guten Abend» qaysi vaqtda aytiladi?", ["Ertalab", "Kechqurun", "Tushda", "Tunda"], 1],
        ["«Schule» so‘zining tarjimasi nima?", ["Maktab", "Uy", "Shahar", "Dars"], 0],
        ["Nemis tilida «10» soni qanday yoziladi?", ["fünf", "acht", "zehn", "zwölf"], 2],
        ["«Wie heißt du?» savoli nimani so‘raydi?", ["Yoshing nechada?", "Qayerda yashaysan?", "Nima qilyapsan?", "Isming nima?"], 3],
        ["«Lernen» fe’lining ma’nosi nima?", ["Yozmoq", "O‘rganmoq", "O‘qimoq", "Gapirmoq"], 1],
        ["«Auf Wiedersehen» qanday tarjima qilinadi?", ["Ko‘rishguncha xayr", "Xush kelibsiz", "Xayrli tong", "Kechirasiz"], 0]
      ]
    },
    {
      id: "fr",
      name: "Fransuz tili (Français)",
      icon: "🇫🇷",
      questions: [
        ["«Bonjour» so‘zining ma’nosi nima?", ["Xayr", "Salom / Xayrli kun", "Rahmat", "Kechirasiz"], 1],
        ["«Merci beaucoup» iborasi nimani bildiradi?", ["Katta rahmat", "Iltimos", "Ko‘rishguncha", "Xush kelibsiz"], 0],
        ["«Je ___ étudiant» (Men talabaman) — «être» fe’lining shakli:", ["es", "est", "suis", "sommes"], 2],
        ["«Livre» so‘zining o‘zbekcha tarjimasi nima?", ["Qalam", "Daftar", "Maktab", "Kitob"], 3],
        ["Fransuz tilida «Ha» so‘zi qanday aytiladi?", ["Non", "Oui", "Peut-être", "Bien"], 1],
        ["«Au revoir» iborasi qachon ishlatiladi?", ["Xayrlashganda", "Salomlashganda", "Tanishganda", "Uzr so‘raganda"], 0],
        ["«Comment ça va?» savoli nimani anglatadi?", ["Ismingiz nima?", "Soat necha?", "Ishlaringiz qalay?", "Qayerdansiz?"], 2],
        ["Fransuz tilida «5» soni qanday aytiladi?", ["deux", "trois", "quatre", "cinq"], 3],
        ["«S'il vous plaît» iborasining ma’nosi nima?", ["Rahmat", "Iltimos / Marhamat", "Kechirasiz", "Xayrli tun"], 1],
        ["«École» so‘zi nimani bildiradi?", ["Maktab", "O‘qituvchi", "Sinf", "Imtihon"], 0]
      ]
    },
    {
      id: "tr",
      name: "Turk tili (Türkçe)",
      icon: "🇹🇷",
      questions: [
        ["«Günaydın» so‘zining ma’nosi nima?", ["Xayrli kech", "Xayrli tong", "Xayrli tun", "Salom"], 1],
        ["«Teşekkür ederim» iborasi qanday tarjima qilinadi?", ["Rahmat", "Uzr so‘rayman", "Xush kelibsiz", "Xayr"], 0],
        ["«Nasılsınız?» savoli nimani bildiradi?", ["Ismingiz nima?", "Qayerdansiz?", "Ahvolingiz qalay?", "Nechaga kirdingiz?"], 2],
        ["«Öğretmen» so‘zi o‘zbek tilida nima?", ["O‘quvchi", "Talaba", "Direktor", "O‘qituvchi"], 3],
        ["«Hoşça kal» iborasi qachon aytiladi?", ["Salomlashganda", "Xayrlashganda", "Tabriklaganda", "Ovqatlanganda"], 1],
        ["«Kitap okuyorum» gapi qaysi zamonda?", ["Hozirgi davomli zamon", "O‘tgan zamon", "Kelasi zamon", "Buyruq mayli"], 0],
        ["«Evet» so‘zining qarama-qarshisi (Yo‘q) qaysi?", ["Tamam", "Lütfen", "Hayır", "Güzel"], 2],
        ["«Okul» so‘zining ma’nosi nima?", ["Uy", "Ko‘cha", "Bozor", "Maktab"], 3],
        ["«Lütfen» so‘zi nimani anglatadi?", ["Rahmat", "Iltimos", "Albatta", "Kechirasiz"], 1],
        ["«Başarı» so‘zining tarjimasi nima?", ["Muvaffaqiyat", "Boshlanish", "Sinov", "Bilim"], 0]
      ]
    },
    {
      id: "ar",
      name: "Arab tili (العربية)",
      icon: "🇸🇦",
      questions: [
        ["Arab alifbosida nechta harf bor?", ["26 ta", "28 ta", "30 ta", "24 ta"], 1],
        ["«شُكْرًا» (Shukran) so‘zining ma’nosi nima?", ["Rahmat", "Salom", "Xayr", "Iltimos"], 0],
        ["Arab yozuvi qaysi tomondan o‘qiladi va yoziladi?", ["Chapdan o‘ngga", "Yuqoridan pastga", "O‘ngdan chapga", "Pastdan yuqoriga"], 2],
        ["«كِتَاب» (Kitab) so‘zining tarjimasi nima?", ["Qalam", "Maktab", "Ustoz", "Kitob"], 3],
        ["«صَبَاحُ الخَيْر» (Sabahul xayr) nimani bildiradi?", ["Xayrli kech", "Xayrli tong", "Xush kelibsiz", "Ko‘rishguncha"], 1],
        ["«مَدْرَسَة» (Madrasa) so‘zining ma’nosi nima?", ["Maktab", "Masjid", "Kutubxona", "Shahar"], 0],
        ["«نَعَم» (Na'am) so‘zi nimani bildiradi?", ["Yo‘q", "Balki", "Ha", "Yaxshi"], 2],
        ["«مُعَلِّم» (Muallim) kim?", ["Talaba", "Shifokor", "Muhandis", "O‘qituvchi"], 3],
        ["«عِلْم» (Ilm) so‘zining ma’nosi nima?", ["Amal", "Bilim, ilm", "So‘z", "Vaqt"], 1],
        ["«مَعَ السَّلَامَة» (Ma'as-salama) qachon aytiladi?", ["Xayrlashganda (Omon bo‘ling)", "Ertalab", "Kechirim so‘raganda", "Rahmat aytganda"], 0]
      ]
    },
    {
      id: "ko",
      name: "Koreys tili (한국어)",
      icon: "🇰🇷",
      questions: [
        ["Koreys alifbosi nima deb ataladi?", ["Kanji", "Hangul (한글)", "Pinyin", "Hiragana"], 1],
        ["«안녕하세요» (Annyeonghaseyo) nimani bildiradi?", ["Assalomu alaykum / Salom", "Rahmat", "Kechirasiz", "Xayr"], 0],
        ["«감사합니다» (Kamsahamnida) qanday tarjima qilinadi?", ["Iltimos", "Salom", "Rahmat", "Xush kelibsiz"], 2],
        ["«학생» (Haksaeng) so‘zining ma’nosi nima?", ["O‘qituvchi", "Maktab", "Kitob", "O‘quvchi / Talaba"], 3],
        ["Koreys tilida «네» (Ne) so‘zi nimani anglatadi?", ["Yo‘q", "Ha", "Yaxshi", "Yomon"], 1],
        ["«책» (Chaek) so‘zining ma’nosi nima?", ["Kitob", "Qalam", "Stol", "Suv"], 0],
        ["«죄송합니다» (Joesonghamnida) qachon ishlatiladi?", ["Rahmat aytishda", "Salomlashishda", "Kechirim so‘rashda", "Tabriklashda"], 2],
        ["«학교» (Hakgyo) so‘zi nimani bildiradi?", ["Uy", "Do‘kon", "Kutubxona", "Maktab"], 3],
        ["«선생님» (Seonsaengnim) kimga nisbatan aytiladi?", ["Do‘stga", "O‘qituvchiga / Ustozga", "Ukaga", "Qo‘shniga"], 1],
        ["«사랑» (Sarang) so‘zining tarjimasi nima?", ["Sevgi / Mehr", "Do‘stlik", "Baxt", "Orzu"], 0]
      ]
    },
    {
      id: "zh",
      name: "Xitoy tili (中文)",
      icon: "🇨🇳",
      questions: [
        ["«你好» (Nǐ hǎo) iborasining ma’nosi nima?", ["Rahmat", "Salom", "Xayr", "Kechirasiz"], 1],
        ["«谢谢» (Xièxie) so‘zi qanday tarjima qilinadi?", ["Rahmat", "Iltimos", "Salom", "Ha"], 0],
        ["Xitoy tilining lotin harflaridagi talaffuz tizimi nima deyiladi?", ["Hangul", "Katakana", "Pinyin", "Romaji"], 2],
        ["«再见» (Zàijiàn) qachon ishlatiladi?", ["Salomlashganda", "Uzr so‘raganda", "Rahmat aytganda", "Xayrlashganda (Ko‘rishguncha)"], 3],
        ["«老师» (Lǎoshī) so‘zining ma’nosi nima?", ["Talaba", "O‘qituvchi", "Maktab", "Kitob"], 1],
        ["Xitoy mandarin tilida nechta asosiy ohang (ton) bor?", ["4 ta", "2 ta", "6 ta", "8 ta"], 0],
        ["«书» (Shū) iyeroglifi nimani bildiradi?", ["Suv", "Qalam", "Kitob", "Odam"], 2],
        ["«对不起» (Duìbuqǐ) iborasi nimani anglatadi?", ["Arzimaydi", "Xush kelibsiz", "Yaxshi", "Kechirasiz"], 3],
        ["«学生» (Xuésheng) kim?", ["O‘qituvchi", "O‘quvchi / Talaba", "Shifokor", "Ota-ona"], 1],
        ["«学习» (Xuéxí) fe’lining ma’nosi nima?", ["O‘qimoq, o‘rganmoq", "Uxlamoq", "Ishlamoq", "Yurmoq"], 0]
      ]
    },
    {
      id: "ja",
      name: "Yapon tili (日本語)",
      icon: "🇯🇵",
      questions: [
        ["«こんにちは» (Konnichiwa) nimani bildiradi?", ["Xayrli tun", "Salom / Xayrli kun", "Rahmat", "Kechirasiz"], 1],
        ["«ありがとう» (Arigatou) so‘zining tarjimasi nima?", ["Rahmat", "Salom", "Xayr", "Iltimos"], 0],
        ["Yapon tilida nechta asosiy yozuv tizimi bor (Hiragana, Katakana, Kanji)?", ["1 ta", "2 ta", "3 ta", "5 ta"], 2],
        ["«先生» (Sensei) so‘zi nimani anglatadi?", ["O‘quvchi", "Maktab", "Kitob", "O‘qituvchi / Ustoz"], 3],
        ["«おはよう» (Ohayou) qaysi paytda aytiladi?", ["Kechqurun", "Ertalab (Xayrli tong)", "Tunda", "Xayrlashganda"], 1],
        ["«さようなら» (Sayounara) nimani bildiradi?", ["Alvido / Xayr", "Xush kelibsiz", "Kechirasiz", "Rahmat"], 0],
        ["«はい» (Hai) so‘zining ma’nosi nima?", ["Yo‘q", "Balki", "Ha", "Yaxshi"], 2],
        ["«本» (Hon) so‘zining tarjimasi nima?", ["Qalam", "Maktab", "Suv", "Kitob"], 3],
        ["«すみません» (Sumimasen) qanday ma’noda qo‘llanadi?", ["Tabriklayman", "Kechirasiz / Uzr", "Xayrli kun", "Ko‘rishguncha"], 1],
        ["«学校» (Gakkou) so‘zi nimani bildiradi?", ["Maktab", "Uy", "Shahar", "Ishxona"], 0]
      ]
    },
    {
      id: "es",
      name: "Ispan tili (Español)",
      icon: "🇪🇸",
      questions: [
        ["Ispan tilida «Salom» qanday aytiladi?", ["Adiós", "Hola", "Gracias", "Por favor"], 1],
        ["«Muchas gracias» iborasining tarjimasi nima?", ["Katta rahmat", "Kechirasiz", "Xayrli tong", "Iltimos"], 0],
        ["«Buenos días» qaysi vaqtda aytiladi?", ["Kechqurun", "Tunda", "Ertalab / Kunduzi", "Xayrlashganda"], 2],
        ["«Libro» so‘zining o‘zbekcha ma’nosi nima?", ["Maktab", "Qalam", "Daftar", "Kitob"], 3],
        ["«Por favor» iborasi nimani anglatadi?", ["Rahmat", "Iltimos", "Kechirasiz", "Xayr"], 1],
        ["«¿Cómo estás?» savoli nimani so‘raydi?", ["Ahvoling qalay?", "Isming nima?", "Qayerdansan?", "Yoshing nechada?"], 0],
        ["«Sí» so‘zining qarama-qarshisi (Yo‘q) qaysi?", ["Bien", "Mal", "No", "Nada"], 2],
        ["«Escuela» so‘zi nimani bildiradi?", ["Uy", "Do‘kon", "Shahar", "Maktab"], 3],
        ["«Profesor» kim?", ["Talaba", "O‘qituvchi", "Muhandis", "Shifokor"], 1],
        ["«Hasta luego» iborasi qanday tarjima qilinadi?", ["Keyinroq ko‘rishguncha", "Xush kelibsiz", "Xayrli tun", "Uzr so‘rayman"], 0]
      ]
    }
  ],

  // 3. PEDAGOGIK MAHORAT (10 savol)
  pedMahorat: [
    ["Zamonaviy ta’limdagi «4K» modeli qaysi ko‘nikmalarni o‘z ichiga oladi?", ["Kuzatish, ko‘chirish, kelishish, ko‘rsatish", "Kollaboratsiya, kommunikatsiya, kreativlik, kritik fikrlash", "Kitob, konspekt, korreksiya, kontrol", "Kuch, ko‘nikma, kasb, kamolot"], 1],
    ["Blum taksonomiyasining eng yuqori darajasi qaysi?", ["Bilish", "Qo‘llash", "Yaratish (Ijod qilish)", "Tushunish"], 2],
    ["Formativ baholashning asosiy maqsadi nima?", ["O‘quvchining o‘rganish jarayonini qo‘llab-quvvatlash va qayta aloqa berish", "Faqat choraklik yakuniy baho qo‘yish", "O‘quvchilarni reyting bo‘yicha ajratish", "Maktab hisobotini to‘ldirish"], 0],
    ["Differensial (tabaqalashtirilgan) yondashuv nimani anglatadi?", ["Hamma o‘quvchiga bir xil murakkablikdagi topshiriq berish", "Faqat a’lochilar bilan ishlash", "Faqat nazariy ma’ruza o‘qish", "O‘quvchilarning qobiliyati va ehtiyojiga mos topshiriqlar berish"], 3],
    ["Dars yakunidagi «refleksiya» bosqichi nima uchun kerak?", ["Uy vazifasini tekshirish uchun", "O‘quvchilarning o‘z o‘rganishini tahlil qilishi va xulosa chiqarishi uchun", "Dars vaqtini to‘ldirish uchun", "Yangi mavzuni boshlash uchun"], 1],
    ["Inklyuziv ta’limning bosh tamoyili qaysi?", ["Alohida ta’lim ehtiyoji bor bolalarni teng huquqli ta’limga jalb etish", "Bolalarni alohida yopiq sinflarga ajratish", "Faqat sport to‘garaklarini ko‘paytirish", "Onlayn darslarni bekor qilish"], 0],
    ["«Aqliy hujum» (Brainstorming) metodining asosiy qoidasi qaysi?", ["Noto‘g‘ri fikrni darhol tanqid qilish", "Faqat bitta o‘quvchini tinglash", "Fikrlarni erkin to‘plash va muhokama chog‘ida tanqid qilmaslik", "Darslikdan so‘zma-so‘z o‘qitish"], 2],
    ["O‘quvchida ichki motivatsiyani kuchaytiruvchi omil qaysi?", ["Faqat jazo qo‘llash", "Boshqalar bilan salbiy taqqoslash", "Qattiq nazorat va qo‘rquv", "Qiziqarli muammoli topshiriq va muvaffaqiyat hissi"], 3],
    ["Pedagogik takt (odob) deganda nima tushuniladi?", ["Qattiq ovozda gapirish", "O‘quvchi sha’nini hurmat qilgan holda oqilona muloqot me’yori", "Darsni faqat bir uslubda o‘tish", "O‘quvchilar bilan masofa saqlamaslik"], 1],
    ["«Klaster» (tarmoqlash) metodi o‘quvchida nimani rivojlantiradi?", ["Tushunchalar o‘rtasidagi mantiqiy bog‘liqlik va tizimli fikrlashni", "Faqat xusnixatni", "Tez hisoblashni", "Yodlash tezligini"], 0]
  ],

  // 4. KASB STANDARTI (10 savol)
  kasbStandarti: [
    ["O‘zbekistonda «Pedagogning maqomi to‘g‘risida»gi Qonun raqami qaysi?", ["O‘RQ-637", "O‘RQ-901", "O‘RQ-512", "O‘RQ-780"], 1],
    ["Pedagogning kasbiy standarti qaysi maqsadda joriy etilgan?", ["Pedagogning kasbiy kompetensiyalariga qo‘yiladigan yagona talablarni belgilash", "Faqat oylik maoshni kamaytirish", "Dars soatlarini qisqartirish", "O‘quvchilar sonini cheklash"], 0],
    ["Pedagogni kasbiy faoliyatiga bog‘liq bo‘lmagan ishlarga jalb qilish qonunan qanday baholanadi?", ["Direktor ruxsati bilan mumkin", "Faqat ta’til paytida mumkin", "Qat’iyan taqiqlanadi va javobgarlikka sabab bo‘ladi", "Ixtiyoriy tartibda majburiy"], 2],
    ["Kasbiy standartga ko‘ra pedagogning asosiy mehnat vazifalaridan biri qaysi?", ["Maktab binosini ta’mirlash", "Obodonlashtirish ishlarini tashkil etish", "Soliq yig‘ishda yordam berish", "O‘quv jarayonini rejalashtirish va xavfsiz ta’lim muhitini yaratish"], 3],
    ["Pedagogning uzluksiz kasbiy rivojlanishi nimani anglatadi?", ["Bir marta diplom olib to‘xtash", "Bilim, metodika va raqamli ko‘nikmalarini muntazam oshirib borish", "Faqat darslikni yodlash", "Har yili ish joyini o‘zgartirish"], 1],
    ["O‘qituvchining axborot-kommunikatsiya (AKT) kompetensiyasi nimada namoyon bo‘ladi?", ["Ta’lim jarayonida raqamli resurslar va interaktiv vositalardan samarali foydalanishda", "Faqat ijtimoiy tarmoqlarda vaqt o‘tkazishda", "Kompyuter sotib olishda", "Darsni to‘liq videoga almashtirishda"], 0],
    ["O‘qituvchi ota-onalar bilan qanday tamoyil asosida hamkorlik qilishi lozim?", ["Faqat shikoyat qilish asosida", "Muloqotdan qochish asosida", "O‘zaro hurmat, ochiqlik va bola manfaatini ustun qo‘yish asosida", "Faqat yil oxirida uchrashish asosida"], 2],
    ["O‘quvchilarning shaxsiy ma’lumotlari va baholari bo‘yicha pedagogdan nima talab etiladi?", ["Hamma oldida e’lon qilib uyaltirish", "Ijtimoiy tarmoqlarga joylash", "E’tiborsiz qoldirish", "Maxfiylik va pedagogik etikaga qat’iy rioya qilish"], 3],
    ["Pedagogning baholash kompetensiyasi nimani qamrab oladi?", ["Faqat yuqori baho qo‘yishni", "Mezonlarga asoslangan, xolis va shaffof baholashni", "Kayfiyatga qarab baholashni", "Baholashdan voz kechishni"], 1],
    ["Qaysi qonuniy kafolat pedagogning kasbiy erkinligiga kiradi?", ["Dars o‘tishda zamonaviy metod va o‘quv materiallarini mustaqil tanlash", "Dars jadvalini o‘zboshimchalik bilan bekor qilish", "O‘quv dasturini bajarmaslik", "Baholash mezonlarini rad etish"], 0]
  ],

  // 5. MILLIY SERTIFIKAT OCHIQ TOPSHIRIQLARI (yozma javobli mashqlar)
  certOpenTasks: {
    ona_tili: [
      { q: "«O‘zbekiston» so‘zida nechta harf bor? (Faqat raqam yozing)", answers: ["10", "10 ta"] },
      { q: "«Farhod va Shirin» dostonining muallifi kim? (Ism va familiya)", answers: ["alisher navoiy", "navoiy"] },
      { q: "«Oq» so‘zining antonimini yozing:", answers: ["qora"] },
      { q: "O‘zbek tilida nechta kelishik bor? (Raqam yozing)", answers: ["6", "6 ta"] },
      { q: "«Sariq devni minib» asarining muallifi kim?", answers: ["xudoyberdi toxtaboyev", "xudoyberdi to'xtaboyev", "to'xtaboyev", "toxtaboyev"] }
    ],
    matematika: [
      { q: "15 × 6 nechaga teng?", answers: ["90"] },
      { q: "3x - 9 = 12 tenglamaning ildizini yozing:", answers: ["7", "x=7"] },
      { q: "To‘g‘ri burchak necha gradusga teng? (Faqat raqam)", answers: ["90", "90°"] },
      { q: "5! (5 faktorial) qiymatini yozing:", answers: ["120"] },
      { q: "Radiusi 5 sm bo‘lgan aylananing diametri necha sm? (Faqat raqam)", answers: ["10", "10 sm"] }
    ],
    tarix: [
      { q: "Amir Temur qaysi yilda Movarounnahr hukmdori bo‘lgan? (Yilni yozing)", answers: ["1370", "1370-yil"] },
      { q: "O‘zbekiston Respublikasi Davlat bayrog‘i qaysi yilda qabul qilingan?", answers: ["1991", "1991-yil"] },
      { q: "Zahiddin Muhammad Bobur qaysi shaharda tug‘ilgan?", answers: ["andijon", "andijonda"] },
      { q: "Buyuk ipak yo‘lini birinchi bo‘lib ochgan xitoylik sayyoh kim?", answers: ["chjan syan", "chjan syan'"] },
      { q: "O‘zbekiston so‘mi muomalaga qaysi yilda kiritilgan?", answers: ["1994", "1994-yil"] }
    ],
    fizika: [
      { q: "Suv normal bosimda necha gradusda muzlaydi? (Faqat raqam)", answers: ["0", "0°c", "0 c"] },
      { q: "1 kilometr necha metrga teng? (Faqat raqam)", answers: ["1000", "1000 m"] },
      { q: "Kuchlanishning o‘lchov birligi nima? (Nomini yozing)", answers: ["volt", "v"] },
      { q: "Qarshilikning o‘lchov birligi nima?", answers: ["om", "ohm"] },
      { q: "Jismning massasi 4 kg, tezlanishi 3 m/s² bo‘lsa, kuch necha Nyuton?", answers: ["12", "12 n"] }
    ],
    kimyo: [
      { q: "Kislorodning kimyoviy belgisini yozing:", answers: ["o", "o2"] },
      { q: "Vodorodning kimyoviy belgisini yozing:", answers: ["h", "h2"] },
      { q: "Uglerodning kimyoviy belgisi nima?", answers: ["c"] },
      { q: "Suvning molyar massasi nechaga teng? (g/mol)", answers: ["18"] },
      { q: "Natriyning kimyoviy belgisini yozing:", answers: ["na"] }
    ],
    biologiya: [
      { q: "Inson tana haroratining normal ko‘rsatkichi necha gradus? (masalan: 36.6)", answers: ["36.6", "36,6"] },
      { q: "Odamda nechta juft xromosoma bor? (Faqat raqam)", answers: ["23", "23 juft"] },
      { q: "Qon aylanishining nechta doirasi mavjud? (Faqat raqam)", answers: ["2", "2 ta"] },
      { q: "O‘simliklarga yashil rang beruvchi pigment nomi nima?", answers: ["xlorofill"] },
      { q: "Odamda nechta asosiy qon guruhi bor? (Faqat raqam)", answers: ["4", "4 ta"] }
    ],
    geografiya: [
      { q: "Yer sayyorasida nechta materik bor? (Faqat raqam)", answers: ["6", "6 ta"] },
      { q: "O‘zbekistonning poytaxti qaysi shahar?", answers: ["toshkent"] },
      { q: "Dunyodagi eng katta cho‘l qaysi?", answers: ["sahroi kabir", "saxara", "sahara"] },
      { q: "Yaponiyaning poytaxti qaysi shahar?", answers: ["tokio", "tokyo"] },
      { q: "Yer o‘z o‘qi atrofida necha soatda to‘liq aylanadi? (Faqat raqam)", answers: ["24", "24 soat"] }
    ],
    informatika: [
      { q: "2 bayt necha bitga teng? (Faqat raqam)", answers: ["16", "16 bit"] },
      { q: "Ikkilik tizimdagi 101 soni o‘nlik tizimda nechaga teng?", answers: ["5"] },
      { q: "WWW qisqartmasi qaysi tarmoqni bildiradi? (3 ta inglizcha so‘z yoki 'internet')", answers: ["world wide web", "internet"] },
      { q: "Faylni saqlash uchun Ctrl bilan qaysi harf bosiladi?", answers: ["s"] },
      { q: "Veb-sahifaga dizayn beruvchi til qisqartmasi nima?", answers: ["css"] }
    ]
  }
};
