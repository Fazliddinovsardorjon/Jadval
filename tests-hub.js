(function initAllTestsHub() {
  let thTimer = null;
  let thState = null;

  const TESTS_DB = [
    // ==================== 1. UMUMTA'LIM FANLARI (10 TA FAN x 25 SAVOL) ====================
    {
      id: "ona_tili", cat: "umumtalim", title: "Ona tili va adabiyot", minutes: 30,
      questions: [
        ["O‘zbek tilida nechta unli tovush bor?", ["5 ta", "6 ta", "7 ta", "8 ta"], 1],
        ["Qaysi qatorda imlo xatosi mavjud?", ["Ma’naviyat", "Tassavvur", "Mas’uliyat", "E’tibor"], 1],
        ["«Kitobni o‘qidi» birikmasida «kitobni» so‘zi qaysi kelishikda?", ["Qaratqich", "Tushum", "Jo‘nalish", "O‘rin-payt"], 1],
        ["O‘zbek tilida nechta kelishik mavjud?", ["5 ta", "6 ta", "7 ta", "8 ta"], 1],
        ["Ma’nodosh so‘zlar tilshunoslikda nima deb ataladi?", ["Omonim", "Sinonim", "Antonim", "Paronim"], 1],
        ["Qarama-qarshi ma’noli so‘zlar qanday ataladi?", ["Sinonim", "Antonim", "Omonim", "Ibora"], 1],
        ["Gapning bosh bo‘laklari qaysilar?", ["Ega va kesim", "Aniqlovchi va hol", "To‘ldiruvchi va ega", "Kesim va hol"], 0],
        ["Fe’lning qaysi mayli buyruq-istak ma’nosini bildiradi?", ["Xabar mayli", "Shart mayli", "Buyruq-istak mayli", "Maqsad mayli"], 2],
        ["Qaysi so‘zda tutuq belgisi noto‘g‘ri qo‘yilgan?", ["Ma’no", "San’at", "Ta’lim", "Mo‘jiza"], 3],
        ["«O‘tkan kunlar» romanining muallifi kim?", ["Cho‘lpon", "Abdulla Qodiriy", "Oybek", "G‘afur G‘ulom"], 1],
        ["Alisher Navoiyning «Xamsa»siga nechta doston kiradi?", ["4 ta", "5 ta", "6 ta", "7 ta"], 1],
        ["«Mehrobdan chayon» asarining bosh qahramonlari kimlar?", ["Otabek va Kumush", "Anvar va Ra’no", "Yo‘lchi va Gulnor", "Elmurod va Gulsum"], 1],
        ["«Kecha va kunduz» romanining muallifi kim?", ["Fitrat", "Abdulhamid Cho‘lpon", "Abdulla Qahhor", "Said Ahmad"], 1],
        ["«Shum bola» qissasining muallifi kim?", ["Oybek", "G‘afur G‘ulom", "O‘tkir Hoshimov", "Tog‘ay Murod"], 1],
        ["«Sariq devni minib» asarining muallifi kim?", ["Xudoyberdi To‘xtaboyev", "Tohir Malik", "Erkin Vohidov", "Abdulla Oripov"], 0],
        ["«Dunyoning ishlari» qissasining muallifi kim?", ["Said Ahmad", "O‘tkir Hoshimov", "Odil Yoqubov", "Pirimqul Qodirov"], 1],
        ["«Yulduzli tunlar» romani qaysi tarixiy shaxs haqida?", ["Amir Temur", "Mirzo Ulug‘bek", "Zahiriddin Muhammad Bobur", "Alisher Navoiy"], 2],
        ["«Qutlug‘ qon» romanining muallifi kim?", ["Muso Toshmuhammad o‘g‘li Oybek", "Abdulla Qodiriy", "Abdulla Qahhor", "Hamid Olimjon"], 0],
        ["Shakldosh so‘zlar nima deb ataladi?", ["Sinonim", "Antonim", "Omonim", "Neologizm"], 2],
        ["«Ufq» trilogiyasining muallifi kim?", ["Said Ahmad", "Asqad Muxtor", "Shukur Xolmirzayev", "O‘lmas Umarbekov"], 0],
        ["O‘zbekiston Davlat madhiyasi matni muallifi kim?", ["Erkin Vohidov", "Abdulla Oripov", "Muhammad Yusuf", "Halima Xudoyberdiyeva"], 1],
        ["Alisher Navoiy qaysi shaharda tug‘ilgan?", ["Samarqand", "Buxoro", "Hirot", "Toshkent"], 2],
        ["«Xamsa»ning birinchi dostoni qaysi?", ["Farhod va Shirin", "Layli va Majnun", "Hayrat ul-abror", "Sab’ayi sayyor"], 2],
        ["Sifat so‘z turkumi qanday so‘roqlarga javob bo‘ladi?", ["Kim? Nima?", "Qanday? Qanaqa?", "Nechta? Qancha?", "Nima qildi?"], 1],
        ["«Daftar hoshiyasidagi bitiklar» asarining muallifi kim?", ["O‘tkir Hoshimov", "Tohir Malik", "Erkin A’zam", "Xurshid Do‘stmuhammad"], 0]
      ]
    },
    {
      id: "matematika", cat: "umumtalim", title: "Matematika", minutes: 30,
      questions: [
        ["2x + 6 = 18 tenglamaning ildizini toping.", ["4", "5", "6", "7"], 2],
        ["Uchburchakning ichki burchaklari yig‘indisi necha gradus?", ["90°", "180°", "270°", "360°"], 1],
        ["√144 + √81 ifodaning qiymatini toping.", ["19", "20", "21", "22"], 2],
        ["Tomoni 7 sm bo‘lgan kvadratning yuzini toping.", ["28 sm²", "49 sm²", "14 sm²", "42 sm²"], 1],
        ["25% ni oddiy kasr ko‘rinishida yozing.", ["1/2", "1/3", "1/4", "1/5"], 2],
        ["3³ + 2⁴ ning qiymati nechaga teng?", ["41", "43", "45", "39"], 1],
        ["Radiusi 5 sm bo‘lgan doiraning diametri qancha?", ["5 sm", "10 sm", "15 sm", "25 sm"], 1],
        ["5! (5 faktorial) nechaga teng?", ["60", "100", "120", "150"], 2],
        ["log₂(32) ning qiymatini toping.", ["4", "5", "6", "8"], 1],
        ["To‘g‘ri to‘rtburchakning tomonlari 6 sm va 8 sm. Perimetrini toping.", ["14 sm", "24 sm", "28 sm", "48 sm"], 2],
        ["Eng kichik tub son qaysi?", ["0", "1", "2", "3"], 2],
        ["12 × 12 nechaga teng?", ["124", "134", "144", "154"], 2],
        ["To‘g‘ri burchakli uchburchakning katetlari 3 sm va 4 sm. Gipotenuzasini toping.", ["5 sm", "6 sm", "7 sm", "8 sm"], 0],
        ["sin(90°) ning qiymati nechaga teng?", ["0", "0.5", "1", "-1"], 2],
        ["cos(0°) ning qiymati nechaga teng?", ["0", "1", "-1", "0.5"], 1],
        ["150 ning 20 foizi nechaga teng?", ["20", "25", "30", "35"], 2],
        ["x² = 49 tenglamaning musbat ildizini toping.", ["6", "7", "8", "9"], 1],
        ["To‘rtburchakning ichki burchaklari yig‘indisi necha gradus?", ["180°", "270°", "360°", "540°"], 2],
        ["Kubning nechta qirrasi bor?", ["6 ta", "8 ta", "12 ta", "16 ta"], 2],
        ["0.75 ni foizda ifodalang.", ["7.5%", "75%", "0.75%", "750%"], 1],
        ["3x - 9 = 12 bo‘lsa, x nechaga teng?", ["5", "6", "7", "8"], 2],
        ["1 kilometr necha metrga teng?", ["100 m", "500 m", "1000 m", "10000 m"], 2],
        ["EKUB(12, 18) nechaga teng?", ["2", "3", "6", "9"], 2],
        ["EKUK(4, 6) nechaga teng?", ["8", "12", "18", "24"], 1],
        ["(a + b)² formulasining yoyilmasi qaysi?", ["a² + b²", "a² + ab + b²", "a² + 2ab + b²", "a² - 2ab + b²"], 2]
      ]
    },
    {
      id: "tarix", cat: "umumtalim", title: "O‘zbekiston tarixi", minutes: 30,
      questions: [
        ["O‘zbekiston Respublikasi Mustaqilligi qachon e’lon qilingan?", ["1991-yil 31-avgust", "1991-yil 8-dekabr", "1992-yil 1-sentabr", "1990-yil 20-iyun"], 0],
        ["Amir Temur qachon tavallud topgan?", ["1334-yil", "1336-yil", "1340-yil", "1370-yil"], 1],
        ["O‘zbekiston Respublikasi Konstitutsiyasi qachon qabul qilingan?", ["1991-yil 1-sentabr", "1992-yil 8-dekabr", "1993-yil 2-iyul", "1992-yil 10-dekabr"], 1],
        ["Mirzo Ulug‘bek rasadxonasi qaysi shaharda qurilgan?", ["Buxoro", "Xiva", "Samarqand", "Toshkent"], 2],
        ["«Boburnoma» asarining muallifi kim?", ["Alisher Navoiy", "Zahiriddin Muhammad Bobur", "Abulg‘ozi Bahodirxon", "Ogahiy"], 1],
        ["O‘zbekiston BMTga qachon a’zo bo‘lgan?", ["1991-yil 31-avgust", "1992-yil 2-mart", "1993-yil 1-yanvar", "1992-yil 8-dekabr"], 1],
        ["Buyuk Ipak yo‘li qaysi asrda shakllangan?", ["Mil. avv. II asr", "Mil. II asr", "Mil. V asr", "Mil. avv. V asr"], 0],
        ["Jaloliddin Manguberdi qaysi davlat shahzodasi bo‘lgan?", ["Qoraxoniylar", "Xorazmshohlar", "Somoniylar", "Temuriylar"], 1],
        ["Buxoro amirligiga qaysi sulola asos solgan?", ["Shayboniylar", "Ashtarxoniylar", "Mang‘itlar", "Qo‘ng‘irotlar"], 2],
        ["O‘zbekistonda milliy valyuta — so‘m qachon muomalaga kiritilgan?", ["1992-yil 1-iyul", "1993-yil 15-noyabr", "1994-yil 1-iyul", "1995-yil 1-yanvar"], 2],
        ["O‘zbekiston Davlat bayrog‘i qachon qabul qilingan?", ["1991-yil 18-noyabr", "1991-yil 31-avgust", "1992-yil 2-iyul", "1992-yil 10-dekabr"], 0],
        ["O‘zbekiston Davlat gerbi qachon qabul qilingan?", ["1991-yil 18-noyabr", "1992-yil 2-iyul", "1992-yil 8-dekabr", "1992-yil 10-dekabr"], 1],
        ["O‘zbekiston Davlat madhiyasi qachon qabul qilingan?", ["1991-yil 18-noyabr", "1992-yil 2-iyul", "1992-yil 8-dekabr", "1992-yil 10-dekabr"], 3],
        ["Amir Temur qaysi yili Movarounnahr hukmdori deb e’lon qilingan?", ["1365-yil", "1370-yil", "1380-yil", "1395-yil"], 1],
        ["«Tib qonunlari» asarining muallifi kim?", ["Al-Xorazmiy", "Al-Beruniy", "Abu Ali ibn Sino", "Al-Farg‘oniy"], 2],
        ["Algebra fanining asoschisi deb tan olingan buyuk alloma kim?", ["Muhammad al-Xorazmiy", "Ahmad al-Farg‘oniy", "Mirzo Ulug‘bek", "Abu Nasr Forobiy"], 0],
        ["«Avesto» qaysi dinning muqaddas kitobi hisoblanadi?", ["Buddaviylik", "Zardushtiylik", "Moniylik", "Shamanizm"], 1],
        ["Toshkent shahrining 2200 yilligi qachon nishonlangan?", ["2005-yil", "2007-yil", "2009-yil", "2011-yil"], 2],
        ["Xiva xonligida qaysi sulola hukmronlik qilgan (1770–1920)?", ["Mang‘itlar", "Minglar", "Qo‘ng‘irotlar", "Shayboniylar"], 2],
        ["Qo‘qon xonligiga qaysi sulola asos solgan?", ["Minglar", "Mang‘itlar", "Qo‘ng‘irotlar", "Temuriylar"], 0],
        ["«Devonu lug‘otit turk» asarining muallifi kim?", ["Yusuf Xos Hojib", "Mahmud Koshg‘ariy", "Ahmad Yugnakiy", "Ahmad Yassaviy"], 1],
        ["«Qutadg‘u bilig» asarining muallifi kim?", ["Mahmud Koshg‘ariy", "Yusuf Xos Hojib", "Alisher Navoiy", "Lutfiy"], 1],
        ["Ikkinchi jahon urushi qaysi yillarda bo‘lib o‘tgan?", ["1914–1918", "1939–1945", "1941–1945", "1936–1942"], 1],
        ["Samarqandda Registon ansamblining birinchi madrasasini kim qurdirgan?", ["Amir Temur", "Mirzo Ulug‘bek", "Yalangto‘sh Bahodir", "Shayboniyxon"], 1],
        ["O‘zbek tiliga Davlat tili maqomi qachon berilgan?", ["1989-yil 21-oktabr", "1990-yil 20-iyun", "1991-yil 31-avgust", "1992-yil 8-dekabr"], 0]
      ]
    },
    {
      id: "fizika", cat: "umumtalim", title: "Fizika", minutes: 30,
      questions: [
        ["Xalqaro birliklar tizimida (SI) kuchning o‘lchov birligi nima?", ["Joul", "Nyuton", "Vatt", "Paskal"], 1],
        ["Yorug‘likning vakuumdagi tezligi taxminan qanchaga teng?", ["300 000 km/s", "150 000 km/s", "30 000 km/s", "3 000 km/s"], 0],
        ["Om qonunining zanjir bir qismi uchun formulasi qaysi?", ["I = U / R", "I = U · R", "U = I / R", "R = I · U"], 0],
        ["Nyutonning ikkinchi qonuni formulasi qaysi?", ["F = m · a", "F = m / a", "a = F · m", "p = m · v"], 0],
        ["Elektr tokining o‘lchov birligi nima?", ["Volt", "Amper", "Om", "Kulon"], 1],
        ["Bosimning SI tizimidagi o‘lchov birligi qaysi?", ["Nyuton", "Paskal", "Vatt", "Joul"], 1],
        ["Quvvatning o‘lchov birligi nima?", ["Joul", "Nyuton", "Vatt", "Gers"], 2],
        ["Suv normal atmosfera bosimida necha gradus Selsiyda qaynaydi?", ["90°C", "100°C", "110°C", "80°C"], 1],
        ["Elektr qarshilikning o‘lchov birligi nima?", ["Amper", "Volt", "Om", "Farad"], 2],
        ["Yer sirtida erkin tushish tezlanishi (g) taxminan nechaga teng?", ["9.8 m/s²", "5.8 m/s²", "12.5 m/s²", "3.14 m/s²"], 0],
        ["Kinetik energiya formulasi qaysi?", ["E = mgh", "E = mv² / 2", "E = mc²", "E = F · s"], 1],
        ["Potensial energiya formulasi qaysi?", ["E = mv² / 2", "E = mgh", "E = U · I", "E = P · t"], 1],
        ["Chastotaning o‘lchov birligi nima?", ["Sekund", "Gers", "Metr", "Vatt"], 1],
        ["Jism zichligining formulasi qaysi?", ["ρ = m / V", "ρ = m · V", "ρ = V / m", "ρ = F / S"], 0],
        ["Atom yadrosi qaysi zarrachalardan tashkil topgan?", ["Faqat elektronlardan", "Proton va neytronlardan", "Faqat protonlardan", "Elektron va neytronlardan"], 1],
        ["Elektron qanday zaryadga ega?", ["Musbat", "Manfiy", "Neytral", "Zaryadsiz"], 1],
        ["Arximed kuchi qaysi muhitda ta’sir qiladi?", ["Faqat vakuumda", "Suyuqlik va gazlarda", "Faqat qattiq jismlarda", "Faqat metallarda"], 1],
        ["Ishning SI tizimidagi o‘lchov birligi nima?", ["Vatt", "Nyuton", "Joul", "Paskal"], 2],
        ["Elektr kuchlanishni o‘lchaydigan asbob nima deyiladi?", ["Ampermetr", "Voltmetr", "Ommetr", "Barometr"], 1],
        ["Atmosfera bosimini o‘lchaydigan asbob qaysi?", ["Termometr", "Barometr", "Dinamometr", "Spidometr"], 1],
        ["Kuchni o‘lchaydigan asbob nima deyiladi?", ["Dinamometr", "Barometr", "Manometr", "Arometr"], 0],
        ["Tovush to‘lqinlari qaysi muhitda tarqalmaydi?", ["Havoda", "Suvda", "Vakuumda", "Temirda"], 2],
        ["Tekis harakatda bosib o‘tilgan yo‘l formulasi qaysi?", ["s = v · t", "s = v / t", "s = a · t", "s = v + t"], 0],
        ["Mutlaq nol harorat Selsiy shkalasida nechaga teng?", ["0°C", "-100°C", "-273.15°C", "-373°C"], 2],
        ["Elektr toki kuchi qaysi asbob bilan o‘lchanadi?", ["Voltmetr", "Ampermetr", "Vattmetr", "Termometr"], 1]
      ]
    },
    {
      id: "kimyo", cat: "umumtalim", title: "Kimyo", minutes: 30,
      questions: [
        ["Suvning kimyoviy formulasi qaysi?", ["H₂O", "CO₂", "NaCl", "H₂SO₄"], 0],
        ["Mendeleyev davriy jadvalidagi 1-element qaysi?", ["Geliy", "Vodorod", "Litiy", "Kislorod"], 1],
        ["Osh tuzining kimyoviy formulasi qaysi?", ["KCl", "NaCl", "CaCO₃", "NaOH"], 1],
        ["Kislorodning kimyoviy belgisi nima?", ["K", "O", "C", "N"], 1],
        ["Oltinning kimyoviy belgisi qaysi?", ["Ag", "Au", "Fe", "Cu"], 1],
        ["Temirning kimyoviy belgisi nima?", ["Ti", "Fe", "Te", "Fr"], 1],
        ["Kumushning kimyoviy belgisi qaysi?", ["Au", "Ag", "Cu", "Al"], 1],
        ["Karbonat angidridning formulasi qaysi?", ["CO", "CO₂", "CH₄", "SO₂"], 1],
        ["Sulfat kislotaning kimyoviy formulasi qaysi?", ["HCl", "HNO₃", "H₂SO₄", "H₃PO₄"], 2],
        ["Xlorid kislotaning formulasi qaysi?", ["HCl", "HF", "HBr", "HI"], 0],
        ["Havo tarkibida eng ko‘p uchraydigan gaz qaysi (78%)?", ["Kislorod", "Azot", "Karbonat angidrid", "Argon"], 1],
        ["Metan gazining formulasi qaysi?", ["C₂H₆", "CH₄", "C₃H₈", "CO₂"], 1],
        ["Neytral muhitda pH qiymati nechaga teng?", ["0", "5", "7", "14"], 2],
        ["Simobning kimyoviy belgisi qaysi?", ["Si", "Hg", "Sb", "Ag"], 1],
        ["Misning kimyoviy belgisi nima?", ["Mi", "Cu", "Co", "Cr"], 1],
        ["Uglerodning kimyoviy belgisi qaysi?", ["U", "C", "Ca", "Cl"], 1],
        ["Avogadro soni taxminan nechaga teng?", ["6.02 × 10²³", "3.14 × 10²³", "9.8 × 10²³", "1.6 × 10¹⁹"], 0],
        ["Natriyning kimyoviy belgisi qaysi?", ["N", "Na", "Ni", "Nb"], 1],
        ["Kalsiyning kimyoviy belgisi nima?", ["K", "Ca", "C", "Cl"], 1],
        ["Kaliyning kimyoviy belgisi qaysi?", ["Ca", "K", "Ka", "Kr"], 1],
        ["Oddiy sharoitda suyuq holatda bo‘ladigan metall qaysi?", ["Temir", "Simob", "Alyuminiy", "Mis"], 1],
        ["Ozon qatlamini hosil qiluvchi gazning formulasi qaysi?", ["O₂", "O₃", "CO₂", "N₂"], 1],
        ["Ammiakning kimyoviy formulasi qaysi?", ["NH₃", "NO₂", "N₂O", "HNO₃"], 0],
        ["Modda miqdorining o‘lchov birligi nima?", ["Gramm", "Litr", "Mol", "Kilogramm"], 2],
        ["Olmos va grafit qaysi kimyoviy elementning allotropik shakl o‘zgarishlari?", ["Kremniy", "Uglerod", "Oltingugurt", "Fosfor"], 1]
      ]
    },
    {
      id: "biologiya", cat: "umumtalim", title: "Biologiya", minutes: 30,
      questions: [
        ["Tirik organizmlarning eng kichik tuzilish va funksional birligi nima?", ["To‘qima", "Hujayra", "Organ", "Molekula"], 1],
        ["O‘simliklarda fotosintez jarayoni qaysi organoidda kechadi?", ["Mitoxondriya", "Xloroplast", "Ribosoma", "Lizosoma"], 1],
        ["Inson yuragi nechta kameradan iborat?", ["2 ta", "3 ta", "4 ta", "5 ta"], 2],
        ["Irsiy axborotni saqlovchi molekula qaysi?", ["Oqsil", "DNK", "Glyukoza", "Kraxmal"], 1],
        ["Qonda kislorod tashish vazifasini qaysi hujayralar bajaradi?", ["Leykotsitlar", "Eritrotsitlar", "Trombotsitlar", "Neyronlar"], 1],
        ["Inson tanasida nechta juft xromosoma mavjud?", ["21 juft", "22 juft", "23 juft", "24 juft"], 2],
        ["Hujayraning «energetik stansiyasi» deb qaysi organoid ataladi?", ["Ribosoma", "Mitoxondriya", "Yadro", "Vakuola"], 1],
        ["O‘simliklarni o‘rganadigan biologiya sohasi nima deyiladi?", ["Zoologiya", "Botanika", "Mikologiya", "Anatomiya"], 1],
        ["Hayvonlarni o‘rganadigan fan qaysi?", ["Botanika", "Zoologiya", "Genetika", "Ekologiya"], 1],
        ["Zamburug‘larni o‘rganadigan fan nima deyiladi?", ["Mikologiya", "Virusologiya", "Sitologiya", "Gistologiya"], 0],
        ["Qon ivishida qaysi qon shaklli elementlari ishtirok etadi?", ["Eritrotsitlar", "Leykotsitlar", "Trombotsitlar", "Plazma"], 2],
        ["Inson organizmidagi eng katta ichki bez qaysi?", ["Oshqozon osti bezi", "Jigar", "Qalqonsimon bez", "Buyrak"], 1],
        ["Fotosintez jarayonida o‘simliklar qaysi gazni ajratib chiqaradi?", ["Karbonat angidrid", "Kislorod", "Azot", "Metan"], 1],
        ["Immunitetni ta’minlovchi oq qon tanachalari nima deyiladi?", ["Eritrotsitlar", "Leykotsitlar", "Trombotsitlar", "Gemoglobin"], 1],
        ["Suyak to‘qimasini mustahkamlashda qaysi vitamin muhim rol o‘ynaydi?", ["A vitamini", "C vitamini", "D vitamini", "K vitamini"], 2],
        ["Nerv sistemasining asosiy hujayrasi nima deyiladi?", ["Nefron", "Neyron", "Leykotsit", "Gepatotsit"], 1],
        ["Inson tanasidagi eng uzun suyak qaysi?", ["Yelka suyagi", "Son suyagi", "Qovurg‘a", "Umurtqa"], 1],
        ["Oqsillar qanday monomerlardan tashkil topgan?", ["Glyukozadan", "Aminokislotalardan", "Yog‘ kislotalaridan", "Nukleotidlardan"], 1],
        ["Bakteriyalar qaysi organizmlar guruhiga kiradi?", ["Eukariotlar", "Prokariotlar", "Zamburug‘lar", "O‘simliklar"], 1],
        ["Qon aylanish tizimini yurakdan olib chiquvchi tomirlar nima deyiladi?", ["Venalar", "Arteriyalar", "Kapillyarlar", "Limfa tomirlari"], 1],
        ["Sog‘lom katta odamda nechta doimiy tish bo‘ladi?", ["28 ta", "30 ta", "32 ta", "36 ta"], 2],
        ["Evolyutsiya nazariyasining asoschisi kim?", ["Gregor Mendel", "Charlz Darvin", "Karl Linney", "Lui Paster"], 1],
        ["Genetika fanining asoschisi kim?", ["Charlz Darvin", "Gregor Mendel", "Ivan Pavlov", "Robert Guk"], 1],
        ["Buyrakning asosiy tuzilish birligi nima?", ["Neyron", "Nefron", "Alveola", "Vorsinka"], 1],
        ["O‘pkada gaz almashinuvi qayerda sodir bo‘ladi?", ["Traxeyada", "Bronxlarda", "Alveolalarda", "Hiqildoqda"], 2]
      ]
    },
    {
      id: "geografiya", cat: "umumtalim", title: "Geografiya", minutes: 30,
      questions: [
        ["Yer sharidagi eng katta okean qaysi?", ["Atlantika okeani", "Tinch okeani", "Hind okeani", "Shimoliy Muz okeani"], 1],
        ["Dunyodagi eng baland tog‘ cho‘qqisi qaysi?", ["Kilimanjaro", "Jomolungma (Everest)", "Elbrus", "Monblan"], 1],
        ["O‘zbekiston hududidan oqib o‘tadigan eng uzun daryo qaysi?", ["Zarafshon", "Sirdaryo", "Amudaryo", "Chirchiq"], 1],
        ["Yer sharida nechta materik mavjud?", ["5 ta", "6 ta", "7 ta", "8 ta"], 1],
        ["Maydoni jihatidan eng katta materik qaysi?", ["Afrika", "Yevrosiyo", "Shimoliy Amerika", "Janubiy Amerika"], 1],
        ["Dunyodagi eng chuqur ko‘l qaysi?", ["Kaspiy", "Baykal", "Viktoriya", "Orol"], 1],
        ["Dunyodagi eng katta cho‘l qaysi?", ["Qizilqum", "Sahroyi Kabir (Saxara)", "Gobi", "Qoraqum"], 1],
        ["O‘zbekiston Respublikasi nechta davlat bilan chegaradosh?", ["4 ta", "5 ta", "6 ta", "7 ta"], 1],
        ["O‘zbekistonning eng baland cho‘qqisi qaysi?", ["Chimyon", "Hazrati Sulton", "Beshbarmoq", "Bobotog‘"], 1],
        ["Yaponiyaning poytaxti qaysi shahar?", ["Kioto", "Osaka", "Tokio", "Yokogama"], 2],
        ["Dunyodagi eng sersuv daryo qaysi?", ["Nil", "Amazonka", "Missisipi", "Yanszi"], 1],
        ["Maydoni jihatidan dunyodagi eng katta davlat qaysi?", ["Kanada", "Xitoy", "Rossiya", "AQSH"], 2],
        ["Eng kichik materik qaysi?", ["Antarktida", "Avstraliya", "Janubiy Amerika", "Yevropa"], 1],
        ["Ekvator chizig‘i Yer sharini qaysi yarim sharlarga ajratadi?", ["Sharqiy va G‘arbiy", "Shimoliy va Janubiy", "Issiq va Sovuq", "Quruqlik va Suv"], 1],
        ["O‘zbekistonda nechta viloyat mavjud?", ["10 ta", "12 ta", "13 ta", "14 ta"], 1],
        ["Dunyodagi eng baland sharshara qaysi?", ["Niagara", "Anxel", "Viktoriya", "Iguasu"], 1],
        ["Mariana botig‘i qaysi okeanda joylashgan?", ["Hind okeanida", "Atlantika okeanida", "Tinch okeanida", "Shimoliy Muz okeanida"], 2],
        ["Turkiyaning poytaxti qaysi shahar?", ["Istanbul", "Anqara", "Izmir", "Antaliya"], 1],
        ["Qozog‘istonning poytaxti qaysi shahar?", ["Olmaota", "Ostona", "Chimkent", "Atirau"], 1],
        ["Dunyodagi eng katta orol qaysi?", ["Madagaskar", "Grenlandiya", "Yangi Gvineya", "Sumatra"], 1],
        ["Atmosferaning Yer yuzasiga eng yaqin qatlami nima deyiladi?", ["Stratosfera", "Troposfera", "Mezosfera", "Termosfera"], 1],
        ["Kompas strelkasi doimo qaysi tomonni ko‘rsatadi?", ["Sharq — G‘arb", "Shimol — Janub", "Faqat Sharq", "Faqat G‘arb"], 1],
        ["O‘zbekistonning eng yirik cho‘li qaysi?", ["Qoraqum", "Qizilqum", "Ustyurt", "Mirzacho‘l"], 1],
        ["Nil daryosi qaysi materikda joylashgan?", ["Osiyo", "Afrika", "Yevropa", "Janubiy Amerika"], 1],
        ["Yerning o‘z o‘qi atrofida to‘liq aylanish vaqti qancha?", ["12 soat", "24 soat", "365 kun", "30 kun"], 1]
      ]
    },
    {
      id: "informatika", cat: "umumtalim", title: "Informatika va AT", minutes: 30,
      questions: [
        ["1 bayt necha bitga teng?", ["4 bit", "8 bit", "16 bit", "32 bit"], 1],
        ["1 kilobayt (KB) necha baytga teng?", ["1000 bayt", "1024 bayt", "512 bayt", "2048 bayt"], 1],
        ["Kompyuterning «miyasi» deb qaysi qurilma ataladi?", ["Monitor", "Markaziy protsessor (CPU)", "Klaviatura", "Printer"], 1],
        ["HTML qisqartmasi nima uchun ishlatiladi?", ["Video montaj uchun", "Veb-sahifalar tuzilishini yaratish uchun", "Antivirus uchun", "Musiqa yozish uchun"], 1],
        ["Tezkor xotira qaysi qisqartma bilan belgilanadi?", ["ROM", "RAM", "HDD", "USB"], 1],
        ["Ikkilik sanoq sistemasida qaysi raqamlar ishlatiladi?", ["0 va 1", "1 va 2", "0 dan 9 gacha", "0 dan 7 gacha"], 0],
        ["Microsoft Excel dasturi qanday maqsadda ishlatiladi?", ["Matn terish", "Elektron jadvallar va hisob-kitoblar bilan ishlash", "Rasm chizish", "Taqdimot yaratish"], 1],
        ["Microsoft PowerPoint dasturi nima uchun mo‘ljallangan?", ["Jadval tuzish", "Taqdimot (slayd) yaratish", "Audio yozish", "Kod kompilyatsiya qilish"], 1],
        ["Nusxalash (Copy) uchun qaysi tugmalar birikmasi bosiladi?", ["Ctrl + V", "Ctrl + C", "Ctrl + X", "Ctrl + Z"], 1],
        ["Oxirgi amalni bekor qilish (Undo) tugmalar birikmasi qaysi?", ["Ctrl + S", "Ctrl + Z", "Ctrl + P", "Ctrl + A"], 1],
        ["Faylni saqlash (Save) tugmalar birikmasi qaysi?", ["Ctrl + C", "Ctrl + S", "Ctrl + F", "Ctrl + N"], 1],
        ["IP-manzil nima?", ["Kompyuter paroli", "Tarmoqdagi qurilmaning noyob raqamli manzili", "Elektron pochta nomi", "Dastur turi"], 1],
        ["Quyidagilardan qaysi biri operatsion tizim hisoblanadi?", ["Google Chrome", "Windows", "Microsoft Word", "Telegram"], 1],
        ["Quyidagilardan qaysi biri dasturlash tili?", ["HTML", "Python", "Excel", "PDF"], 1],
        ["Ma’lumotlarni qog‘ozga chop etuvchi qurilma nima deyiladi?", ["Skaner", "Printer", "Modem", "Mikrofon"], 1],
        ["Qog‘ozdagi rasm yoki matnni kompyuterga kirituvchi qurilma qaysi?", ["Printer", "Skaner", "Proyektor", "Kalonka"], 1],
        ["Kompyuter viruslaridan himoya qiluvchi dasturlar nima deyiladi?", ["Brauzerlar", "Antiviruslar", "Arxivatorlar", "Drayverlar"], 1],
        ["URL nima?", ["Kompyuter virusi", "Internetdagi veb-sahifa manzili", "Fayl formati", "Xotira turi"], 1],
        ["CSS veb-dasturlashda nima uchun ishlatiladi?", ["Ma’lumotlar bazasi uchun", "Veb-sahifaga dizayn va stil berish uchun", "Server sozlash uchun", "Rasm kesish uchun"], 1],
        ["Algoritm nima?", ["Kompyuter o‘yini", "Muammoni hal qilish uchun aniq va ketma-ket buyruqlar majmui", "Tarmoq kabeli", "Fayl nomi"], 1],
        ["10 lik sanoq sistemasidagi 5 soni ikkilikda qanday yoziladi?", ["100", "101", "110", "111"], 1],
        ["Quyidagilardan qaysi biri veb-brauzer?", ["Linux", "Google Chrome", "Photoshop", "Python"], 1],
        ["SSD va HDD kompyuterda qanday vazifani bajaradi?", ["Ovoz chiqaradi", "Ma’lumotlarni doimiy saqlaydi", "Internet tarqatadi", "Tasvir ko‘rsatadi"], 1],
        ["Bulutli texnologiya (Cloud) misoli qaysi?", ["Google Drive", "Klaviatura", "Sichqoncha", "Printer"], 0],
        ["Wi-Fi texnologiyasi nima uchun xizmat qiladi?", ["Simsiz tarmoqqa (internetga) ulanish uchun", "Qog‘oz chop etish uchun", "Ekran yorug‘ligini oshirish uchun", "Batareya quvvatlash uchun"], 0]
      ]
    },
    {
      id: "huquq", cat: "umumtalim", title: "Davlat va huquq asoslari", minutes: 30,
      questions: [
        ["O‘zbekiston Respublikasining Asosiy Qonuni nima?", ["Mehnat kodeksi", "Konstitutsiya", "Jinoyat kodeksi", "Fuqarolik kodeksi"], 1],
        ["O‘zbekiston Respublikasida davlat hokimiyatining birdan-bir manbai kim?", ["Prezident", "Xalq", "Parlament", "Sud"], 1],
        ["O‘zbekiston Respublikasi Konstitutsiyasiga ko‘ra, davlat hokimiyati nechta tarmoqqa bo‘linadi?", ["2 ta", "3 ta (qonun chiqaruvchi, ijro etuvchi, sud)", "4 ta", "5 ta"], 1],
        ["O‘zbekistonda qonun chiqaruvchi oliy organ nima deyiladi?", ["Vazirlar Mahkamasi", "Oliy Majlis", "Oliy sud", "Prokuratura"], 1],
        ["O‘zbekiston Respublikasi Oliy Majlisi nechta palatadan iborat?", ["1 ta", "2 ta (Qonunchilik palatasi va Senat)", "3 ta", "4 ta"], 1],
        ["O‘zbekistonda saylovlarda ovoz berish huquqi necha yoshdan boshlanadi?", ["16 yoshdan", "18 yoshdan", "21 yoshdan", "25 yoshdan"], 1],
        ["O‘zbekiston Respublikasida fuqarolik pasporti / ID-karta majburiy ravishda necha yoshdan beriladi?", ["14 yoshdan", "16 yoshdan", "18 yoshdan", "20 yoshdan"], 1],
        ["Mehnat kodeksiga ko‘ra, ishga qabul qilishga umumiy qoida bo‘yicha necha yoshdan yo‘l qo‘yiladi?", ["14 yoshdan", "16 yoshdan", "18 yoshdan", "20 yoshdan"], 1],
        ["Haftalik normal ish vaqti davomiyligi necha soatdan oshmasligi kerak?", ["36 soat", "40 soat", "45 soat", "48 soat"], 1],
        ["Aybsizlik prezumpsiyasi nimani anglatadi?", ["Har bir gumondor aybdor hisoblanadi", "Shaxsning aybi sud hukmi bilan isbotlanmaguncha u aybsiz hisoblanadi", "Sudsiz jazo berish mumkin", "Faqat advokat aybsiz"], 1],
        ["O‘zbekistonda nikoh yoshi erkaklar va ayollar uchun necha yosh etib belgilangan?", ["16 yosh", "17 yosh", "18 yosh", "20 yosh"], 2],
        ["Bola huquqlari to‘g‘risidagi Konvensiyaga ko‘ra, necha yoshgacha bo‘lgan shaxs bola hisoblanadi?", ["14 yoshgacha", "16 yoshgacha", "18 yoshgacha", "21 yoshgacha"], 2],
        ["O‘zbekiston Respublikasida ijro etuvchi hokimiyatni qaysi organ amalga oshiradi?", ["Oliy Majlis", "Vazirlar Mahkamasi", "Oliy sud", "Markaziy bank"], 1],
        ["Jinoyat qonunchiligida jinoiy javobgarlik umumiy qoida bo‘yicha necha yoshdan boshlanadi?", ["14 yoshdan", "16 yoshdan", "18 yoshdan", "21 yoshdan"], 1],
        ["Ma’muriy javobgarlik necha yoshdan boshlanadi?", ["14 yoshdan", "16 yoshdan", "18 yoshdan", "20 yoshdan"], 1],
        ["O‘zbekiston Respublikasida davlat tili qaysi til?", ["Rus tili", "O‘zbek tili", "Ingliz tili", "Barcha tillar"], 1],
        ["Inson huquqlari umumjahon deklaratsiyasi qaysi yili qabul qilingan?", ["1945-yil", "1948-yil 10-dekabr", "1955-yil", "1991-yil"], 1],
        ["Sud hokimiyati qonun chiqaruvchi va ijro etuvchi hokimiyatlardan:", ["To‘liq bog‘liq", "Mustaqil faoliyat yuritadi", "Faqat hokimga bo‘ysunadi", "Vazirlikka bo‘ysunadi"], 1],
        ["Xususiy mulk O‘zbekiston Respublikasida:", ["Taqiqlangan", "Daxlsiz va davlat himoyasidadir", "Faqat chet elliklarga ruxsat", "Cheklangan"], 1],
        ["Har kimning bilim olish huquqi nimada kafolatlangan?", ["Konstitutsiyada", "Faqat maktab nizomida", "Faqat shartnomada", "Kafolatlanmagan"], 0],
        ["O‘zbekiston Respublikasida umumiy o‘rta ta’lim:", ["Pullik", "Bepul va majburiy", "Ixtiyoriy", "Faqat shaharlarda"], 1],
        ["Fuqaro o‘z huquqlarini himoya qilish uchun qayerga murojaat qilishi mumkin?", ["Faqat qo‘shnisiga", "Sudga, prokuraturaga va vakolatli davlat organlariga", "Hech qayerga", "Faqat ishxonasiga"], 1],
        ["Yangi tahrirdagi O‘zbekiston Respublikasi Konstitutsiyasi qachon referendum orqali qabul qilingan?", ["2021-yil 24-oktabr", "2023-yil 30-aprel", "2022-yil 8-dekabr", "2024-yil 1-yanvar"], 1],
        ["Qonun oldida barcha fuqarolar:", ["Tengdirlar", "Lavozimiga qarab farqlanadi", "Yoshiga qarab farqlanadi", "Boyligiga qarab farqlanadi"], 0],
        ["O‘zbekiston Respublikasi fuqaroligini berish vakolati kimga tegishli?", ["Oliy Majlisga", "O‘zbekiston Respublikasi Prezidentiga", "Oliy sudga", "Hokimga"], 1]
      ]
    },
    {
      id: "jahon_tarixi", cat: "umumtalim", title: "Jahon tarixi", minutes: 30,
      questions: [
        ["Qadimgi Misr piramidalari qaysi shahar yaqinida joylashgan?", ["Aleksandriya", "Giza (Qohira yaqinida)", "Luksor", "Asvon"], 1],
        ["Birinchi jahon urushi qaysi yillarda bo‘lib o‘tgan?", ["1914–1918", "1939–1945", "1905–1907", "1917–1922"], 0],
        ["Birlashgan Millatlar Tashkiloti (BMT) qachon tashkil topgan?", ["1918-yil", "1945-yil 24-oktabr", "1950-yil", "1991-yil"], 1],
        ["Amerika qit’asini 1492-yilda yevropaliklar uchun kim kashf etgan?", ["Vasko da Gama", "Xristofor Kolumb", "Fernan Magellan", "Jeyms Kuk"], 1],
        ["Yer sharini birinchi bo‘lib dengiz orqali aylanib chiqqan ekspeditsiyaga kim boshchilik qilgan?", ["Xristofor Kolumb", "Fernan Magellan", "Marko Polo", "Vasko da Gama"], 1],
        ["Qadimgi Rim davlatiga miloddan avvalgi qaysi yilda asos solingan (afsonaga ko‘ra)?", ["Mil. avv. 753-yil", "Mil. avv. 500-yil", "Mil. avv. 100-yil", "Mil. 476-yil"], 0],
        ["Buyuk Fransuz inqilobi qaysi yili boshlangan?", ["1776-yil", "1789-yil", "1812-yil", "1848-yil"], 1],
        ["AQSH Mustaqillik deklaratsiyasi qachon qabul qilingan?", ["1776-yil 4-iyul", "1789-yil 14-iyul", "1861-yil", "1918-yil"], 0],
        ["Qadimgi Yunonistonda Olimpiya o‘yinlari birinchi marta qachon o‘tkazilgan?", ["Mil. avv. 776-yil", "Mil. avv. 490-yil", "Mil. avv. 330-yil", "Mil. 100-yil"], 0],
        ["Bosmaxona dastgohini XV asrda kim ixtiro qilgan?", ["Leonardo da Vinchi", "Iogann Gutenberg", "Galileo Galiley", "Isaak Nyuton"], 1],
        ["Koinotga uchgan birinchi inson kim?", ["Nil Armstrong", "Yuriy Gagarin", "Aleksey Leonov", "Bazz Oldrin"], 1],
        ["Oyga qadam qo‘ygan birinchi inson kim (1969-yil)?", ["Yuriy Gagarin", "Nil Armstrong", "Jon Glenn", "Alan Shepard"], 1],
        ["Buyuk Xitoy devori qaysi imperator davrida yagona tizimga birlashtirilgan?", ["Sin Shixuandi", "Xubilay", "Konfutsiy", "Li Shimin"], 0],
        ["Usmonli imperiyasi qaysi yili Konstantinopolni (Istanbulni) fath etgan?", ["1389-yil", "1453-yil", "1517-yil", "1683-yil"], 1],
        ["G‘arbiy Rim imperiyasi qaysi yili qulagan?", ["395-yil", "476-yil", "565-yil", "632-yil"], 1],
        ["Aleksandr Makedonskiy qaysi davlat podshohi bo‘lgan?", ["Rim", "Makedoniya", "Eron", "Misr"], 1],
        ["«Mona Liza» asarining muallifi kim?", ["Mikelanjelo", "Leonardo da Vinchi", "Rafael", "Rembrandt"], 1],
        ["Qadimgi Bobil podshohi Hammurapi nimasi bilan mashhur?", ["Piramidalari bilan", "Yozma qonunlar to‘plami bilan", "Dengiz sayohati bilan", "Olimpiya o‘yinlari bilan"], 1],
        ["Berlin devori qaysi yili qulagan?", ["1985-yil", "1989-yil", "1991-yil", "1995-yil"], 1],
        ["Hindistonda Boburiylar saltanatiga kim asos solgan?", ["Akbarshoh", "Zahiriddin Muhammad Bobur", "Shoh Jahon", "Avrangzeb"], 1],
        ["Toj Mahal maqbarasini kim qurdirgan?", ["Bobur", "Akbar", "Shoh Jahon", "Jahongir"], 2],
        ["Napoleon Bonapart qaysi davlat imperatori bo‘lgan?", ["Angliya", "Fransiya", "Ispaniya", "Avstriya"], 1],
        ["SSSR qaysi yili parchalanib ketgan?", ["1989-yil", "1990-yil", "1991-yil", "1992-yil"], 2],
        ["Yevropa Ittifoqining yagona valyutasi — yevro qaysi yili muomalaga kiritilgan?", ["1991-yil", "1999-yil (naqd 2002-yil)", "2008-yil", "1995-yil"], 1],
        ["Qadimgi Misrda yozuv tizimi qanday atalgan?", ["Mixxat", "Iyeroglif", "Lotin", "Kirill"], 1]
      ]
    },

    // ==================== 2. CHET TILLARI (10 TA TIL x 25 SAVOL) ====================
    {
      id: "ingliz_tili", cat: "chet_tillari", title: "Ingliz tili (English)", minutes: 30,
      questions: [
        ["Choose the correct form: She ___ to school every day.", ["go", "goes", "going", "gone"], 1],
        ["What is the past tense of 'write'?", ["writed", "written", "wrote", "writing"], 2],
        ["Choose the synonym of 'happy':", ["Sad", "Glad", "Angry", "Tired"], 1],
        ["There ___ many books on the table.", ["is", "are", "was", "be"], 1],
        ["He is interested ___ learning English.", ["on", "at", "in", "for"], 2],
        ["Choose the correct article: ___ apple a day keeps the doctor away.", ["A", "An", "The", "No article"], 1],
        ["Which word is a noun?", ["Quickly", "Beautiful", "Freedom", "Run"], 2],
        ["They have lived here ___ 2015.", ["for", "since", "from", "at"], 1],
        ["If it rains, we ___ stay at home.", ["would", "will", "did", "had"], 1],
        ["What is the plural of 'child'?", ["childs", "childes", "children", "childrens"], 2],
        ["I ___ my homework yesterday.", ["do", "did", "done", "doing"], 1],
        ["She is ___ than her sister.", ["tall", "taller", "tallest", "more tall"], 1],
        ["What is the opposite of 'cheap'?", ["Big", "Expensive", "Small", "Easy"], 1],
        ["We ___ watching TV right now.", ["is", "am", "are", "be"], 2],
        ["___ you ever been to London?", ["Did", "Have", "Has", "Are"], 1],
        ["This book belongs ___ me.", ["for", "to", "at", "with"], 1],
        ["Choose the correct past participle of 'eat':", ["ate", "eated", "eaten", "eating"], 2],
        ["He can ___ very fast.", ["runs", "running", "run", "to run"], 2],
        ["My birthday is ___ May.", ["on", "at", "in", "to"], 2],
        ["She arrived ___ 5 o'clock.", ["in", "on", "at", "by"], 2],
        ["How ___ money do you need?", ["many", "much", "few", "some"], 1],
        ["How ___ students are in the class?", ["much", "many", "little", "any"], 1],
        ["I look forward to ___ you soon.", ["see", "seeing", "saw", "seen"], 1],
        ["The letter ___ sent yesterday.", ["is", "was", "were", "has"], 1],
        ["Which sentence is correct?", ["He don't like tea.", "He doesn't likes tea.", "He doesn't like tea.", "He not like tea."], 2]
      ]
    },
    {
      id: "rus_tili", cat: "chet_tillari", title: "Rus tili (Русский язык)", minutes: 30,
      questions: [
        ["Сколько букв в русском алфавите?", ["31", "32", "33", "34"], 2],
        ["Сколько падежей в русском языке?", ["5", "6", "7", "8"], 1],
        ["Какого рода слово «окно»?", ["Мужского", "Женского", "Среднего", "Общего"], 2],
        ["Выберите правильный вариант: «Я иду ___ школу».", ["на", "в", "к", "из"], 1],
        ["Антоним к слову «большой»:", ["Огромный", "Маленький", "Высокий", "Длинный"], 1],
        ["Синоним к слову «быстрый»:", ["Медленный", "Скорый", "Тихий", "Слабый"], 1],
        ["Какого рода слово «тетрадь»?", ["Мужского", "Женского", "Среднего", "Множественного"], 1],
        ["Множественное число слова «человек»:", ["Человеки", "Люди", "Человека", "Людей"], 1],
        ["Выберите правильную форму: «У меня нет ___».", ["время", "времени", "времён", "временем"], 1],
        ["На какой вопрос отвечает именительный падеж?", ["Кого? Чего?", "Кто? Что?", "Кому? Чему?", "Кем? Чем?"], 1],
        ["Выберите правильный глагол: «Вчера мы ___ в кино».", ["идём", "ходили", "пойдём", "ходим"], 1],
        ["Слово «кофе» традиционно относится к какому роду?", ["Женскому", "Мужскому", "Среднему", "Нет рода"], 1],
        ["Выберите слово без орфографической ошибки:", ["Малако", "Молоко", "Молако", "Малоко"], 1],
        ["Какая часть речи отвечает на вопрос «что делать?»?", ["Существительное", "Прилагательное", "Глагол", "Наречие"], 2],
        ["Выберите правильный предлог: «Книга лежит ___ столе».", ["в", "на", "под", "за"], 1],
        ["Множественное число слова «ребёнок»:", ["Ребёнки", "Дети", "Ребяты", "Детям"], 1],
        ["Антоним к слову «день»:", ["Утро", "Вечер", "Ночь", "Свет"], 2],
        ["Какого рода слово «солнце»?", ["Мужского", "Женского", "Среднего", "Общего"], 2],
        ["Выберите правильный вариант: «Она хорошо ___ по-русски».", ["говорю", "говорит", "говорим", "говорят"], 1],
        ["На какой вопрос отвечает прилагательное?", ["Кто? Что?", "Какой? Какая? Какое?", "Где? Куда?", "Сколько?"], 1],
        ["Выберите правильное написание:", ["Жизнь", "Жызнь", "Жизна", "Жизн"], 0],
        ["«Ши» и «жи» в русском языке пишутся с буквой:", ["ы", "и", "е", "я"], 1],
        ["Выберите правильную форму: «Я горжусь ___ страной».", ["моя", "моей", "мою", "моё"], 1],
        ["Синоним к слову «друг»:", ["Враг", "Товарищ", "Сосед", "Незнакомец"], 1],
        ["Сколько гласных букв в русском алфавите?", ["6", "8", "10", "12"], 2]
      ]
    },
    {
      id: "nemis_tili", cat: "chet_tillari", title: "Nemis tili (Deutsch)", minutes: 30,
      questions: [
        ["«Salom» so‘zi nemis tilida qanday aytiladi?", ["Tschüss", "Hallo", "Danke", "Bitte"], 1],
        ["«Rahmat» so‘zining nemischa tarjimasi qaysi?", ["Bitte", "Danke", "Nein", "Gut"], 1],
        ["Nemis tilida nechta aniq artikl (rod) bor?", ["2 ta", "3 ta (der, die, das)", "4 ta", "1 ta"], 1],
        ["«Ich ___ aus Usbekistan» — bo‘sh joyga qaysi fe’l qo‘yiladi?", ["bin", "komme", "habe", "gehe"], 1],
        ["«Das Buch» so‘zining tarjimasi nima?", ["Qalam", "Kitob", "Daftar", "Stol"], 1],
        ["«Guten Morgen» qachon aytiladi?", ["Kechqurun", "Ertalab (Xayrli tong)", "Tunda", "Xayrlashganda"], 1],
        ["Nemis tilida «5» soni qanday yoziladi?", ["Vier", "Fünf", "Sechs", "Sieben"], 1],
        ["«Die Schule» so‘zining ma’nosi nima?", ["Uy", "Maktab", "Ko‘cha", "Do‘kon"], 1],
        ["«Ich habe ___ Bruder» — to‘g‘ri artiklni toping.", ["ein", "eine", "einen", "einer"], 2],
        ["«Auf Wiedersehen» nimani anglatadi?", ["Xush kelibsiz", "Ko‘rishguncha (Xayr)", "Kechirasiz", "Marhamat"], 1],
        ["«Der Lehrer» so‘zining tarjimasi qaysi?", ["O‘quvchi", "O‘qituvchi", "Shifokor", "Muhandis"], 1],
        ["«Wasser» so‘zi nimani bildiradi?", ["Non", "Suv", "Sut", "Choy"], 1],
        ["«Wie heißt du?» savolining ma’nosi nima?", ["Qayerdansan?", "Isming nima?", "Yoshing nechada?", "Qalaysan?"], 1],
        ["«Ja» so‘zining antonimi qaysi?", ["Gut", "Nein", "Und", "Aber"], 1],
        ["«Der Freund» so‘zining tarjimasi nima?", ["Dushman", "Do‘st", "Aka", "Qo‘shni"], 1],
        ["«Er ___ Deutsch» — to‘g‘ri fe’l shaklini tanlang.", ["lerne", "lernst", "lernt", "lernen"], 2],
        ["Nemis tilida «10» soni qanday aytiladi?", ["Acht", "Neun", "Zehn", "Elf"], 2],
        ["«Das Haus» so‘zining tarjimasi qaysi?", ["Bino", "Uy", "Xona", "Eshik"], 1],
        ["«Entschuldigung» so‘zi qanday ma’no bildiradi?", ["Rahmat", "Kechirasiz", "Salom", "Xayr"], 1],
        ["«Die Mutter» kim?", ["Ota", "Ona", "Opa", "Buvi"], 1],
        ["«Schwarz» qaysi rang?", ["Oq", "Qora", "Qizil", "Ko‘k"], 1],
        ["«Heute» so‘zining ma’nosi nima?", ["Kecha", "Bugun", "Ertaga", "Hozir"], 1],
        ["«Wir ___ in Taschkent» — to‘g‘ri shaklni toping.", ["wohne", "wohnst", "wohnen", "wohnt"], 2],
        ["«Groß» so‘zining antonimi qaysi?", ["Alt", "Klein", "Neu", "Lang"], 1],
        ["«Ich liebe dich» iborasining tarjimasi nima?", ["Men seni kutaman", "Men seni sevaman", "Men senga ishonaman", "Men ketdim"], 1]
      ]
    },
    {
      id: "fransuz_tili", cat: "chet_tillari", title: "Fransuz tili (Français)", minutes: 30,
      questions: [
        ["«Salom / Xayrli kun» fransuz tilida qanday aytiladi?", ["Merci", "Bonjour", "Au revoir", "Pardon"], 1],
        ["«Rahmat» so‘zi fransuz tilida qanday aytiladi?", ["Oui", "Merci", "Non", "Bien"], 1],
        ["«Au revoir» iborasining ma’nosi nima?", ["Xush kelibsiz", "Ko‘rishguncha (Xayr)", "Kechirasiz", "Yaxshi"], 1],
        ["Fransuz tilida «Ha» so‘zi qanday yoziladi?", ["Non", "Oui", "Si", "Et"], 1],
        ["«Je m'appelle...» nimani anglatadi?", ["Men yashayman...", "Mening ismim...", "Men boraman...", "Men bilaman..."], 1],
        ["«Le livre» so‘zining tarjimasi qaysi?", ["Daftar", "Kitob", "Qalam", "Sumka"], 1],
        ["«L'école» so‘zi nimani bildiradi?", ["Uy", "Maktab", "Shahar", "Bog‘"], 1],
        ["Fransuz tilida «3» soni qanday aytiladi?", ["Un", "Deux", "Trois", "Quatre"], 2],
        ["«La maison» so‘zining ma’nosi nima?", ["Ko‘cha", "Uy", "Deraza", "Eshik"], 1],
        ["«Bonsoir» qachon aytiladi?", ["Ertalab", "Kechqurun (Xayrli kech)", "Tushda", "Tunda"], 1],
        ["«Comment ça va?» savolining tarjimasi qaysi?", ["Ismingiz nima?", "Ishlaringiz qalay?", "Qayerdansiz?", "Soat necha?"], 1],
        ["«L'eau» so‘zining ma’nosi nima?", ["Non", "Suv", "Sut", "Sharbat"], 1],
        ["«Le pain» nimani bildiradi?", ["Suv", "Non", "Go‘sht", "Meva"], 1],
        ["«Je ___ étudiant» — bo‘sh joyga to‘g‘ri fe’lni qo‘ying.", ["es", "suis", "est", "sommes"], 1],
        ["«Rouge» qaysi rang?", ["Ko‘k", "Qizil", "Yashil", "Sariq"], 1],
        ["«S'il vous plaît» iborasining ma’nosi nima?", ["Rahmat", "Iltimos / Marhamat", "Kechirasiz", "Xayr"], 1],
        ["«Un ami» so‘zining tarjimasi nima?", ["O‘qituvchi", "Do‘st", "Aka", "Qo‘shni"], 1],
        ["Fransuz tilida «10» soni qanday yoziladi?", ["Huit", "Neuf", "Dix", "Cinq"], 2],
        ["«La mère» kim?", ["Ota", "Ona", "Singil", "Xola"], 1],
        ["«Le père» kim?", ["Ota", "Ona", "Aka", "Bobo"], 0],
        ["«Grand» so‘zining antonimi qaysi?", ["Bon", "Petit", "Beau", "Vieux"], 1],
        ["«Aujourd'hui» so‘zining ma’nosi nima?", ["Kecha", "Bugun", "Ertaga", "Hozir"], 1],
        ["«Parler» fe’lining tarjimasi nima?", ["Yozmoq", "Gapirmoq", "O‘qimoq", "Yurmoq"], 1],
        ["«La France» poytaxti qaysi shahar?", ["Lion", "Marsel", "Parij", "Nitssa"], 2],
        ["«Je t'aime» iborasining ma’nosi nima?", ["Men seni ko‘raman", "Men seni sevaman", "Men seni kutaman", "Men senga yordam beraman"], 1]
      ]
    },
    {
      id: "turk_tili", cat: "chet_tillari", title: "Turk tili (Türkçe)", minutes: 30,
      questions: [
        ["«Merhaba» so‘zining ma’nosi nima?", ["Xayr", "Salom", "Rahmat", "Kechirasiz"], 1],
        ["«Teşekkür ederim» nimani anglatadi?", ["Marhamat", "Rahmat", "Xush kelibsiz", "Kechirasiz"], 1],
        ["«Başarı» so‘zining o‘zbekcha tarjimasi nima?", ["Boshlanish", "Muvaffaqiyat", "Bilim", "Harakat"], 1],
        ["«Günaydın» qachon aytiladi?", ["Kechqurun", "Xayrli tong", "Xayrli tun", "Xayrlashganda"], 1],
        ["«Okul» so‘zining tarjimasi qaysi?", ["Uy", "Maktab", "Universitet", "Kutubxona"], 1],
        ["«Öğretmen» kim?", ["O‘quvchi", "O‘qituvchi", "Talaba", "Direktor"], 1],
        ["«Öğrenci» kim?", ["O‘qituvchi", "O‘quvchi / Talaba", "Shifokor", "Haydovchi"], 1],
        ["«Nasılsınız?» savolining ma’nosi nima?", ["Ismingiz nima?", "Qalaysiz?", "Qayerdansiz?", "Nima qilyapsiz?"], 1],
        ["«Evet» so‘zining antonimi qaysi?", ["İyi", "Hayır", "Güzel", "Tamam"], 1],
        ["«Su» so‘zining tarjimasi nima?", ["Sut", "Suv", "Choy", "Non"], 1],
        ["«Ekmek» nimani bildiradi?", ["Ovqat", "Non", "Meva", "Shakar"], 1],
        ["«Hoş geldiniz» nimani anglatadi?", ["Xayr", "Xush kelibsiz", "Ko‘rishguncha", "Rahmat"], 1],
        ["«Arkadaş» so‘zining ma’nosi nima?", ["Qo‘shni", "Do‘st", "Aka", "Uka"], 1],
        ["«Kitap» so‘zining ko‘plik shakli qaysi?", ["Kitapler", "Kitaplar", "Kitablar", "Kitapları"], 1],
        ["«Güzel» so‘zining tarjimasi nima?", ["Yomon", "Chiroyli / Go‘zal", "Katta", "Kichik"], 1],
        ["«Büyük» so‘zining antonimi qaysi?", ["Uzun", "Küçük", "Yeni", "Hızlı"], 1],
        ["«Bugün» so‘zining ma’nosi nima?", ["Kecha", "Bugun", "Ertaga", "Hozir"], 1],
        ["«Yarın» so‘zi nimani bildiradi?", ["Kecha", "Bugun", "Ertaga", "O‘tgan kun"], 2],
        ["«Anne» kim?", ["Ota", "Ona", "Opa", "Xola"], 1],
        ["«Baba» kim?", ["Ota", "Bobo", "Aka", "Tog‘a"], 0],
        ["«Görüşürüz» iborasining ma’nosi nima?", ["Salom", "Ko‘rishguncha", "Rahmat", "Kechirasiz"], 1],
        ["«Lütfen» so‘zining tarjimasi nima?", ["Rahmat", "Iltimos", "Albatta", "Yaxshi"], 1],
        ["«Beyaz» qaysi rang?", ["Qora", "Oq", "Qizil", "Sariq"], 1],
        ["«Kırmızı» qaysi rang?", ["Ko‘k", "Qizil", "Yashil", "Oq"], 1],
        ["«Seni seviyorum» nimani anglatadi?", ["Seni kutaman", "Seni sevaman", "Senga ishonaman", "Rahmat"], 1]
      ]
    },
    {
      id: "arab_tili", cat: "chet_tillari", title: "Arab tili (العربية)", minutes: 30,
      questions: [
        ["Arab alifbosida nechta harf bor?", ["26 ta", "28 ta", "30 ta", "32 ta"], 1],
        ["Arab yozuvi qaysi tomondan qaysi tomonga yoziladi?", ["Chapdan o‘ngga", "O‘ngdan chapga", "Tepadan pastga", "Pastdan tepaga"], 1],
        ["«Shukran» (شكراً) so‘zining ma’nosi nima?", ["Salom", "Rahmat", "Kechirasiz", "Xayr"], 1],
        ["«Kitab» (كتاب) so‘zining tarjimasi nima?", ["Qalam", "Kitob", "Daftar", "Maktab"], 1],
        ["«Madrasa» (مدرسة) so‘zi nimani bildiradi?", ["Uy", "Maktab", "Bozor", "Ko‘cha"], 1],
        ["«Qalam» (قلم) so‘zining ma’nosi nima?", ["Kitob", "Qalam / Ruchka", "Stol", "Doska"], 1],
        ["«Na'am» (نعم) so‘zining tarjimasi qaysi?", ["Yo‘q", "Ha", "Yaxshi", "Rahmat"], 1],
        ["«La» (لا) so‘zi nimani bildiradi?", ["Ha", "Yo‘q", "Salom", "Marhamat"], 1],
        ["«Muallim» (معلم) kim?", ["O‘quvchi", "O‘qituvchi", "Shifokor", "Talaba"], 1],
        ["«Tolib» (طالب) kim?", ["O‘qituvchi", "Talaba / O‘quvchi", "Direktor", "Olim"], 1],
        ["«Bayt» (بيت) so‘zining ma’nosi nima?", ["Shahar", "Uy", "Bog‘", "Yo‘l"], 1],
        ["«Ma'» (ماء) so‘zi nimani bildiradi?", ["Non", "Suv", "Sut", "Choy"], 1],
        ["«Sabahul xoyr» (صباح الخير) qachon aytiladi?", ["Kechqurun", "Xayrli tong", "Tunda", "Xayrlashganda"], 1],
        ["«Kayfa haluka?» (كيف حالك؟) savolining ma’nosi nima?", ["Ismingiz nima?", "Ahvolingiz qalay?", "Qayerdansiz?", "Yoshingiz nechada?"], 1],
        ["«Ilm» (علم) so‘zining ma’nosi nima?", ["Ish", "Bilim / Ilm", "Vaqt", "Kuch"], 1],
        ["Arab tilida «1» soni qanday aytiladi?", ["Isnan", "Vahid", "Salasa", "Arba'a"], 1],
        ["Arab tilida «3» soni qanday aytiladi?", ["Vahid", "Isnan", "Salasa", "Xamsa"], 2],
        ["Arab tilida «5» soni qanday aytiladi?", ["Arba'a", "Xamsa", "Sitta", "Sab'a"], 1],
        ["«Umm» (أم) kim?", ["Ota", "Ona", "Aka", "Opa"], 1],
        ["«Ab» (أب) kim?", ["Ota", "Ona", "Bobo", "Uka"], 0],
        ["«Shams» (شمس) so‘zining tarjimasi nima?", ["Oy", "Quyosh", "Yulduz", "Osmon"], 1],
        ["«Qamar» (قمر) so‘zi nimani bildiradi?", ["Quyosh", "Oy", "Bulut", "Yomg‘ir"], 1],
        ["«Sadiq» (صديق) so‘zining ma’nosi nima?", ["Qo‘shni", "Do‘st", "Dushman", "Mehmon"], 1],
        ["«Afvan» (عفواً) so‘zi qanday ma’no bildiradi?", ["Salom", "Arzimaydi / Kechirasiz", "Xayr", "Ha"], 1],
        ["«Ma'as-salama» (مع السلامة) qachon aytiladi?", ["Ko‘rishganda", "Xayrlashganda (Omon bo‘ling)", "Ovqatlanganda", "Uyg‘onganda"], 1]
      ]
    },
    {
      id: "koreys_tili", cat: "chet_tillari", title: "Koreys tili (한국어)", minutes: 30,
      questions: [
        ["Koreys alifbosi qanday nomlanadi?", ["Katakana", "Hangul (한글)", "Hiragana", "Pinyin"], 1],
        ["«Annyeonghaseyo» (안녕하세요) nimani anglatadi?", ["Xayr", "Salom (Assalomu alaykum)", "Rahmat", "Kechirasiz"], 1],
        ["«Kamsahamnida» (감사합니다) so‘zining ma’nosi nima?", ["Kechirasiz", "Rahmat", "Xush kelibsiz", "Yaxshi"], 1],
        ["«Ne» (네) so‘zining tarjimasi qaysi?", ["Yo‘q", "Ha", "Salom", "Rahmat"], 1],
        ["«Aniyo» (아니요) nimani bildiradi?", ["Ha", "Yo‘q", "Yaxshi", "Kechirasiz"], 1],
        ["«Mul» (물) so‘zining ma’nosi nima?", ["Non", "Suv", "Choy", "Sut"], 1],
        ["«Chingu» (친구) so‘zining tarjimasi nima?", ["O‘qituvchi", "Do‘st", "Aka", "Opa"], 1],
        ["«Hakgyo» (학교) so‘zi nimani bildiradi?", ["Uy", "Maktab", "Do‘kon", "Shahar"], 1],
        ["«Seonsaengnim» (선생님) kim?", ["O‘quvchi", "O‘qituvchi", "Talaba", "Shifokor"], 1],
        ["«Haksaeng» (학생) kim?", ["O‘qituvchi", "O‘quvchi / Talaba", "Ishchi", "Rahbar"], 1],
        ["«Chaek» (책) so‘zining tarjimasi nima?", ["Qalam", "Kitob", "Daftar", "Stol"], 1],
        ["«Jip» (집) so‘zi nimani bildiradi?", ["Ko‘cha", "Uy", "Bog‘", "Bozor"], 1],
        ["«Saranghae» (사랑해) iborasining ma’nosi nima?", ["Rahmat", "Seni sevaman", "Kechirasiz", "Ko‘rishguncha"], 1],
        ["«Joesonghamnida» (죄송합니다) nimani anglatadi?", ["Rahmat", "Kechirasiz (Uzr)", "Salom", "Marhamat"], 1],
        ["«Eomma» (엄마) kim?", ["Ota", "Ona", "Buvi", "Opa"], 1],
        ["«Appa» (아빠) kim?", ["Ota", "Aka", "Bobo", "Uka"], 0],
        ["«Hanguk» (한국) qaysi davlat?", ["Yaponiya", "Janubiy Koreya", "Xitoy", "Tailand"], 1],
        ["Janubiy Koreyaning poytaxti qaysi shahar?", ["Pusan", "Seul", "Inchon", "Tegu"], 1],
        ["Koreys tilida «Hana» (하나) qaysi son?", ["1", "2", "3", "4"], 0],
        ["Koreys tilida «Dul» (둘) qaysi son?", ["1", "2", "3", "5"], 1],
        ["«Oneul» (오늘) so‘zining ma’nosi nima?", ["Kecha", "Bugun", "Ertaga", "Hozir"], 1],
        ["«Naeil» (내일) nimani bildiradi?", ["Kecha", "Bugun", "Ertaga", "O‘tgan hafta"], 2],
        ["«Bap» (밥) so‘zining ma’nosi nima?", ["Suv", "Ovqat / Guruch", "Meva", "Non"], 1],
        ["«Keopi» (커피) nima?", ["Choy", "Qahva (Kofe)", "Sharbat", "Sut"], 1],
        ["Hangul alifbosini XV asrda qaysi qirol yaratgan?", ["Qirol Taejo", "Qirol Sejong", "Qirol Gojong", "Qirol Jeongjo"], 1]
      ]
    },
    {
      id: "yapon_tili", cat: "chet_tillari", title: "Yapon tili (日本語)", minutes: 30,
      questions: [
        ["«Konnichiwa» (こんにちは) nimani anglatadi?", ["Xayr", "Salom / Xayrli kun", "Rahmat", "Kechirasiz"], 1],
        ["«Arigatou gozaimasu» (ありがとうございます) ma’nosi nima?", ["Kechirasiz", "Katta rahmat", "Xush kelibsiz", "Xayrli tong"], 1],
        ["«Ohayou gozaimasu» (おはようございます) qachon aytiladi?", ["Kechqurun", "Xayrli tong", "Tunda", "Xayrlashganda"], 1],
        ["«Sayounara» (さようなら) nimani bildiradi?", ["Salom", "Xayr / Alvido", "Rahmat", "Marhamat"], 1],
        ["«Hai» (はい) so‘zining tarjimasi qaysi?", ["Yo‘q", "Ha", "Yaxshi", "Kechirasiz"], 1],
        ["«Iie» (いいえ) nimani bildiradi?", ["Ha", "Yo‘q", "Salom", "Rahmat"], 1],
        ["«Sensei» (先生) kim?", ["O‘quvchi", "O‘qituvchi / Ustoz", "Do‘st", "Shifokor"], 1],
        ["«Gakusei» (学生) kim?", ["O‘qituvchi", "Talaba / O‘quvchi", "Ishchi", "Olim"], 1],
        ["«Gakkou» (学校) so‘zining ma’nosi nima?", ["Uy", "Maktab", "Shahar", "Do‘kon"], 1],
        ["«Hon» (本) so‘zi nimani bildiradi?", ["Qalam", "Kitob", "Daftar", "Stol"], 1],
        ["«Mizu» (水) so‘zining tarjimasi nima?", ["Choy", "Suv", "Sut", "Non"], 1],
        ["«Tomodachi» (友達) kim?", ["Qo‘shni", "Do‘st", "Aka", "Uka"], 1],
        ["«Sumimasen» (すみません) iborasining ma’nosi nima?", ["Rahmat", "Kechirasiz / Uzr", "Xayr", "Salom"], 1],
        ["«Nihon» (日本) qaysi davlat?", ["Xitoy", "Yaponiya", "Koreya", "Vyetnam"], 1],
        ["Yapon tilida «Ichi» (一) qaysi son?", ["1", "2", "3", "4"], 0],
        ["Yapon tilida «Ni» (二) qaysi son?", ["1", "2", "3", "5"], 1],
        ["Yapon tilida «San» (三) qaysi son?", ["2", "3", "4", "6"], 1],
        ["«Konbanwa» (こんばんは) qachon aytiladi?", ["Ertalab", "Kechqurun (Xayrli kech)", "Tushda", "Xayrlashganda"], 1],
        ["«Oyasuminasai» (おやすみなさい) nimani anglatadi?", ["Xayrli tong", "Xayrli tun", "Rahmat", "Xush kelibsiz"], 1],
        ["«Kyou» (今日) so‘zining ma’nosi nima?", ["Kecha", "Bugun", "Ertaga", "Hozir"], 1],
        ["«Ashita» (明日) nimani bildiradi?", ["Kecha", "Bugun", "Ertaga", "O‘tgan kun"], 2],
        ["«Okaasan» (お母さん) kim?", ["Ota", "Ona", "Opa", "Buvi"], 1],
        ["«Otousan» (お父さん) kim?", ["Ota", "Ona", "Aka", "Bobo"], 0],
        ["Yapon yozuvida nechta asosiy yozuv tizimi bor?", ["1 ta", "2 ta", "3 ta (Hiragana, Katakana, Kanji)", "4 ta"], 2],
        ["«Aishiteru» (愛してる) iborasining tarjimasi nima?", ["Rahmat", "Seni sevaman", "Kechirasiz", "Ko‘rishguncha"], 1]
      ]
    },
    {
      id: "xitoy_tili", cat: "chet_tillari", title: "Xitoy tili (中文)", minutes: 30,
      questions: [
        ["«Nǐ hǎo» (你好) nimani anglatadi?", ["Xayr", "Salom", "Rahmat", "Kechirasiz"], 1],
        ["«Xièxie» (谢谢) so‘zining ma’nosi nima?", ["Salom", "Rahmat", "Kechirasiz", "Xayr"], 1],
        ["«Zàijiàn» (再见) qachon aytiladi?", ["Ko‘rishganda", "Xayrlashganda (Ko‘rishguncha)", "Ertalab", "Ovqatlanganda"], 1],
        ["«Duìbuqǐ» (对不起) nimani anglatadi?", ["Rahmat", "Kechirasiz (Uzr)", "Arzimaydi", "Xush kelibsiz"], 1],
        ["«Bù kèqi» (不客气) so‘zining ma’nosi nima?", ["Kechirasiz", "Arzimaydi", "Salom", "Xayr"], 1],
        ["Xitoy (Mandarin) tilida nechta asosiy ohang (ton) bor?", ["2 ta", "3 ta", "4 ta", "6 ta"], 2],
        ["«Shū» (书) so‘zining tarjimasi nima?", ["Qalam", "Kitob", "Daftar", "Maktab"], 1],
        ["«Shuǐ» (水) so‘zi nimani bildiradi?", ["Choy", "Suv", "Sut", "Non"], 1],
        ["«Chá» (茶) nima?", ["Suv", "Choy", "Qahva", "Sharbat"], 1],
        ["«Lǎoshī» (老师) kim?", ["O‘quvchi", "O‘qituvchi", "Talaba", "Shifokor"], 1],
        ["«Xuésheng» (学生) kim?", ["O‘qituvchi", "O‘quvchi / Talaba", "Rahbar", "Ishchi"], 1],
        ["«Xuéxiào» (学校) so‘zining ma’nosi nima?", ["Uy", "Maktab", "Bozor", "Shahar"], 1],
        ["«Péngyou» (朋友) kim?", ["Qo‘shni", "Do‘st", "Aka", "Uka"], 1],
        ["«Zhōngguó» (中国) qaysi davlat?", ["Yaponiya", "Xitoy", "Koreya", "Mo‘g‘uliston"], 1],
        ["Xitoyning poytaxti qaysi shahar?", ["Shanxay", "Pekin (Beijing)", "Guanchjou", "Shenchjen"], 1],
        ["Xitoy tilida «Yī» (一) qaysi son?", ["1", "2", "3", "4"], 0],
        ["Xitoy tilida «Èr» (二) qaysi son?", ["1", "2", "3", "5"], 1],
        ["Xitoy tilida «Sān» (三) qaysi son?", ["2", "3", "4", "6"], 1],
        ["Xitoy tilida «Shí» (十) qaysi son?", ["5", "8", "10", "100"], 2],
        ["«Māma» (妈妈) kim?", ["Ota", "Ona", "Opa", "Buvi"], 1],
        ["«Bàba» (爸爸) kim?", ["Ota", "Ona", "Aka", "Bobo"], 0],
        ["«Jīntiān» (今天) so‘zining ma’nosi nima?", ["Kecha", "Bugun", "Ertaga", "Hozir"], 1],
        ["«Míngtiān» (明天) nimani bildiradi?", ["Kecha", "Bugun", "Ertaga", "Kecha tunda"], 2],
        ["«Wǒ ài nǐ» (我爱你) iborasining ma’nosi nima?", ["Men ketdim", "Men seni sevaman", "Rahmat", "Kechirasiz"], 1],
        ["Xitoy tilining lotin harflaridagi talaffuz tizimi nima deyiladi?", ["Hangul", "Pinyin", "Katakana", "Romaji"], 1]
      ]
    },
    {
      id: "ispan_tili", cat: "chet_tillari", title: "Ispan tili (Español)", minutes: 30,
      questions: [
        ["«Hola» so‘zining ma’nosi nima?", ["Xayr", "Salom", "Rahmat", "Kechirasiz"], 1],
        ["«Gracias» so‘zining tarjimasi qaysi?", ["Iltimos", "Rahmat", "Kechirasiz", "Xayr"], 1],
        ["«Adiós» nimani anglatadi?", ["Salom", "Xayr / Alvido", "Xush kelibsiz", "Rahmat"], 1],
        ["«Buenos días» qachon aytiladi?", ["Kechqurun", "Xayrli tong / kun", "Tunda", "Xayrlashganda"], 1],
        ["«Sí» so‘zining tarjimasi qaysi?", ["Yo‘q", "Ha", "Yaxshi", "Yomon"], 1],
        ["«Por favor» iborasining ma’nosi nima?", ["Rahmat", "Iltimos / Marhamat", "Kechirasiz", "Xayr"], 1],
        ["«El libro» so‘zining tarjimasi nima?", ["Daftar", "Kitob", "Qalam", "Stol"], 1],
        ["«La escuela» so‘zi nimani bildiradi?", ["Uy", "Maktab", "Shahar", "Bog‘"], 1],
        ["«El agua» so‘zining ma’nosi nima?", ["Non", "Suv", "Sut", "Sharbat"], 1],
        ["«Amigo» so‘zining tarjimasi nima?", ["Dushman", "Do‘st", "Qo‘shni", "Aka"], 1],
        ["«La casa» so‘zi nimani bildiradi?", ["Ko‘cha", "Uy", "Bozor", "Maktab"], 1],
        ["«¿Cómo estás?» savolining ma’nosi nima?", ["Isming nima?", "Qalaysan?", "Qayerdansan?", "Yoshing nechada?"], 1],
        ["Ispan tilida «Uno» qaysi son?", ["1", "2", "3", "4"], 0],
        ["Ispan tilida «Cinco» qaysi son?", ["3", "4", "5", "6"], 2],
        ["Ispan tilida «Diez» qaysi son?", ["8", "9", "10", "12"], 2],
        ["«Madre» kim?", ["Ota", "Ona", "Opa", "Buvi"], 1],
        ["«Padre» kim?", ["Ota", "Ona", "Aka", "Bobo"], 0],
        ["«Rojo» qaysi rang?", ["Ko‘k", "Qizil", "Yashil", "Sariq"], 1],
        ["«Blanco» qaysi rang?", ["Qora", "Oq", "Kulrang", "Jigarrang"], 1],
        ["«Grande» so‘zining antonimi qaysi?", ["Alto", "Pequeño", "Bueno", "Nuevo"], 1],
        ["«Hoy» so‘zining ma’nosi nima?", ["Kecha", "Bugun", "Ertaga", "Hozir"], 1],
        ["«Mañana» so‘zi qanday ma’nolarni bildiradi?", ["Kecha", "Ertaga / Ertalab", "Tun", "Hafta"], 1],
        ["«Profesor» kim?", ["O‘quvchi", "O‘qituvchi", "Shifokor", "Haydovchi"], 1],
        ["Ispaniyaning poytaxti qaysi shahar?", ["Barselona", "Madrid", "Valensiya", "Sevilya"], 1],
        ["«Te quiero» iborasining ma’nosi nima?", ["Rahmat", "Seni sevaman / yaxshi ko‘raman", "Kechirasiz", "Ko‘rishguncha"], 1]
      ]
    },

    // ==================== 3. KASB STANDARTI (25 SAVOL) ====================
    {
      id: "kasb_standarti", cat: "kasb_standarti", title: "O‘qituvchi kasb standarti", minutes: 30,
      questions: [
        ["O‘qituvchining kasbiy standarti nimani belgilaydi?", ["Faqat ish haqi miqdorini", "Pedagogning kasbiy kompetensiyalari, bilim va ko‘nikmalariga qo‘yiladigan talablarni", "Maktab binosi talablarini", "O‘quvchilar formasini"], 1],
        ["Kasb standartiga ko‘ra, o‘qituvchi faoliyatining asosiy maqsadi nima?", ["Faqat jurnal to‘ldirish", "O‘quvchilarning har tomonlama rivojlanishi va sifatli ta’lim olishini ta’minlash", "Faqat olimpiada o‘tkazish", "Maktab hujjatlarini saqlash"], 1],
        ["O‘qituvchining axborot-kommunikatsiya (raqamli) kompetensiyasi nimani anglatadi?", ["Kompyuter ta’mirlashni", "Ta’lim jarayonida raqamli texnologiyalar va elektron resurslardan samarali foydalanishni", "Faqat ijtimoiy tarmoqlarda o‘tirishni", "Printerdan foydalanishni"], 1],
        ["Inklyuziv ta’lim sharoitida o‘qituvchi qanday ko‘nikmaga ega bo‘lishi shart?", ["Alohida ta’lim ehtiyojlari bo‘lgan o‘quvchilar bilan ishlash va ularni qo‘llab-quvvatlash", "Faqat iqtidorli bolalar bilan ishlash", "Bunday o‘quvchilarni darsga qo‘ymaslik", "Faqat nazorat ishi olish"], 0],
        ["Kasbiy rivojlanish (malaka oshirish) kasb standartida qanday o‘rin tutadi?", ["Ixtiyoriy va ahamiyatsiz", "Uzluksiz kasbiy o‘sish va o‘z ustida ishlash majburiy talab hisoblanadi", "Faqat 10 yilda bir marta", "Faqat rahbarlar uchun"], 1],
        ["O‘qituvchining ota-onalar bilan hamkorligi qaysi tamoyilga asoslanadi?", ["Buyruqbozlikka", "O‘zaro hurmat, ochiqlik va o‘quvchi manfaatini ustun qo‘yishga", "Faqat shikoyat qilishga", "Muloqot qilmaslikka"], 1],
        ["Xavfsiz va qo‘llab-quvvatlovchi ta’lim muhitini yaratish kimga yuklatilgan?", ["Faqat qorovulga", "O‘qituvchi va ta’lim muassasasi jamoasiga", "Faqat ota-onalarga", "Faqat o‘quvchilarga"], 1],
        ["O‘qituvchining baholash kompetensiyasi nimani o‘z ichiga oladi?", ["Faqat 5 baho qo‘yishni", "O‘quvchilar bilimini xolis, shaffof va mezonlar asosida baholashni", "Baholamaslikni", "Faqat yil oxirida baho qo‘yishni"], 1],
        ["Pedagogik etika (odob-axloq) qoidalari nimani tartibga soladi?", ["Dars jadvalini", "O‘qituvchining o‘quvchilar, hamkasblar va ota-onalar bilan kasbiy munosabatlarini", "Maktab byudjetini", "Darslik nashrini"], 1],
        ["Darsni rejalashtirishda o‘qituvchi birinchi navbatda nimaga tayanadi?", ["Davlat ta’lim standarti (DTS) va o‘quv dasturiga", "Faqat o‘z xohishiga", "O‘tgan yilgi konspektga", "Tasodifiy mavzuga"], 0],
        ["Kasb standartiga ko‘ra, o‘qituvchi o‘quvchining shaxsiy ma’lumotlariga qanday munosabatda bo‘lishi kerak?", ["Hamma bilan bo‘lishishi", "Maxfiylikni saqlashi va bola huquqlarini himoya qilishi", "Internetga joylashi", "E’tibor bermasligi"], 1],
        ["O‘z fanini chuqur bilish va uni zamonaviy metodlar bilan o‘qitish qaysi kompetensiyaga kiradi?", ["Kasbiy-fanga oid kompetensiya", "Maishiy kompetensiya", "Moliyaviy kompetensiya", "Texnik kompetensiya"], 0],
        ["O‘quvchilarda tanqidiy fikrlashni rivojlantirish kasb standartida qanday baholanadi?", ["Keraksiz", "Zamonaviy o‘qituvchining muhim kasbiy ko‘nikmasi", "Faqat oliy ta’lim vazifasi", "Taqiqlangan"], 1],
        ["O‘qituvchi darsda ziddiyatli vaziyat (konflikt) yuzaga kelganda qanday yo‘l tutishi kerak?", ["O‘quvchini sinfdan chiqarib yuborishi", "Vaziyatni bosiqlik bilan, konstruktiv va pedagogik yondashuv asosida hal qilishi", "Baqirishi", "Darsni to‘xtatib ketishi"], 1],
        ["Hamkasblar bilan tajriba almashish (mentorlik, dars kuzatish) nima uchun kerak?", ["Bir-birini tanqid qilish uchun", "Kasbiy mahoratni oshirish va ilg‘or tajribalarni ommalashtirish uchun", "Vaqt o‘tkazish uchun", "Hujjat ko‘paytirish uchun"], 1],
        ["O‘quvchilarning yosh va psixologik xususiyatlarini bilish nima uchun zarur?", ["Darsni ularning qabul qilish darajasiga moslashtirish uchun", "Faqat hisobot uchun", "Zarur emas", "Faqat psixologga kerak"], 0],
        ["Formativ baholashning asosiy vazifasi nima?", ["O‘quvchini jazolash", "O‘quvchiga o‘z kamchiliklarini ko‘rsatib, rivojlanishiga yordam berish (qayta aloqa)", "Faqat chorak baho chiqarish", "Sinfni ajratish"], 1],
        ["O‘qituvchi o‘z faoliyatini tahlil qilishi (o‘zini-o‘zi baholash) nimaga xizmat qiladi?", ["Kasbiy o‘sish yo‘nalishlarini aniqlashga", "Ishdan ketishga", "Maoshni kamaytirishga", "Hech narsaga"], 0],
        ["Ta’lim to‘g‘risidagi qonun hujjatlarini bilish o‘qituvchi uchun:", ["Majburiy kasbiy talabdir", "Faqat yuristlar ishi", "Keraksiz", "Faqat direktor ishi"], 0],
        ["O‘quvchilarni vatanparvarlik va umuminsoniy qadriyatlar ruhida tarbiyalash:", ["O‘qituvchining asosiy tarbiyaviy vazifalaridan biridir", "Faqat oila vazifasi", "Darsdan tashqari ish emas", "Ixtiyoriy"], 0],
        ["Darsda vaqtni samarali boshqarish (taym-menejment) nimani ta’minlaydi?", ["Darsning barcha bosqichlarini to‘liq va sifatli amalga oshirishni", "Darsni erta tugatishni", "Tanaffusni uzaytirishni", "Faqat uy vazifasi tekshirishni"], 0],
        ["O‘qituvchi o‘quvchilar orasida kamsitish (bulling) holatini sezsa nima qilishi kerak?", ["E’tibor bermasligi", "Darhol oldini olishi, psixolog va ota-onalar bilan hamkorlikda chora ko‘rishi", "O‘quvchilarni o‘z holiga tashlab qo‘yishi", "Faqat bir tomonni jazolashi"], 1],
        ["Kreativ (ijodiy) yondashuv o‘qituvchiga nima beradi?", ["Darslarni qiziqarli, samarali va o‘quvchi uchun jozibador qilish imkonini", "Hujjatni ko‘paytirishni", "Vaqtni yo‘qotishni", "Hech qanday foyda bermaydi"], 0],
        ["O‘qituvchining nutq madaniyati qanday bo‘lishi lozim?", ["Tez va tushunarsiz", "Adabiy til me’yorlariga mos, aniq, ravon va ta’sirchan", "Shevada", "Juda past ovozda"], 1],
        ["Kasb standarti natijalariga ko‘ra o‘qituvchi qaysi jarayondan o‘tadi?", ["Malaka toifasi olish (attestatsiya) va kasbiy sertifikatlashdan", "Faqat tibbiy ko‘rikdan", "Hech qanday jarayondan o‘tmaydi", "Faqat suhbatdan"], 0]
      ]
    },

    // ==================== 4. PEDAGOGIK MAHORAT (25 SAVOL) ====================
    {
      id: "ped_mahorat", cat: "ped_mahorat", title: "Pedagogik mahorat va metodika", minutes: 30,
      questions: [
        ["Pedagogik mahorat nima?", ["Faqat diplomga ega bo‘lish", "O‘qituvchining ta’lim-tarbiya jarayonini yuksak darajada, ijodiy va samarali tashkil etish san’ati", "Faqat qattiqqo‘llik", "Darslikni yoddan bilish"], 1],
        ["Ta’lim jarayonida o‘quvchining faolligini oshiruvchi metodlar qanday ataladi?", ["Passiv metodlar", "Interfaol metodlar", "Nazorat metodlari", "Ma’ruza metodi"], 1],
        ["Blum taksonomiyasining eng yuqori bosqichi qaysi?", ["Bilish", "Tushunish", "Qo‘llash", "Yaratish (ijod qilish)"], 3],
        ["Blum taksonomiyasining eng birinchi (quyi) bosqichi qaysi?", ["Tahlil qilish", "Bilish (eslab qolish)", "Baholash", "Qo‘llash"], 1],
        ["«Klaster» metodi asosan qaysi ko‘nikmani rivojlantiradi?", ["Faqat yodlashni", "Mantiqiy bog‘liqlik va fikrni tizimlashtirishni", "Jismoniy faollikni", "Husnixatni"], 1],
        ["«Aqliy hujum» (Brainstorming) metodining asosiy qoidasi nima?", ["Noto‘g‘ri fikrlarni darhol tanqid qilish", "Barcha fikrlarni tanqidsiz qabul qilish va erkin g‘oya bildirishga sharoit yaratish", "Faqat bitta o‘quvchini gapirtirish", "Kitobdan o‘qib berish"], 1],
        ["Dars maqsadini belgilashda SMART qisqartmasidagi «M» (Measurable) nimani anglatadi?", ["Murakkab", "O‘lchanadigan", "Majburiy", "Mavhum"], 1],
        ["«Venn diagrammasi» metodi qanday maqsadda qo‘llaniladi?", ["Ikki yoki undan ortiq tushunchaning o‘xshash va farqli tomonlarini taqqoslash uchun", "Faqat rasm chizish uchun", "Tez o‘qish uchun", "She’r yodlash uchun"], 0],
        ["«BBB» (Bilaman – Bilishni xohlayman – Bilib oldim) jadvali nima uchun ishlatiladi?", ["O‘quvchining mavzu bo‘yicha dastlabki va yakuniy bilimini tizimlashtirish uchun", "Baholarni yozish uchun", "Davomat olish uchun", "Uy vazifasini tekshirish uchun"], 0],
        ["Pedagogik takt (odob) nimani bildiradi?", ["O‘qituvchining o‘quvchi bilan muloqotda me’yor, hurmat va adolatni saqlay bilishi", "Qattiq ovozda gapirishni", "Darsni tez tugatishni", "Jazolash usulini"], 0],
        ["Refleksiya bosqichi darsning qaysi qismida o‘tkaziladi?", ["Dars boshida", "Dars yakunida", "Tanaffusda", "Faqat chorak oxirida"], 1],
        ["O‘quvchiga individual yondashuv nimani anglatadi?", ["Barchaga bir xil topshiriq berish", "Har bir o‘quvchining qobiliyati, qiziqishi va xususiyatini hisobga olish", "Faqat a’lochilar bilan ishlash", "Mustaqil ishni bekor qilish"], 1],
        ["Motivatsiya dars jarayonida qanday vazifani bajaradi?", ["O‘quvchilarda bilimga qiziqish va ichki intilish uyg‘otadi", "Dars vaqtini cho‘zadi", "Faqat o‘yin o‘ynatadi", "Hech qanday vazifa bajarmaydi"], 0],
        ["«Keys-stadi» (Case-study) metodi nimaga asoslanadi?", ["Muammoli hayotiy vaziyatlarni tahlil qilish va yechim topishga", "Faqat test yechishga", "Matnni ko‘chirib yozishga", "Diktant yozishga"], 0],
        ["Qayta aloqa (Feedback) qanday bo‘lishi kerak?", ["Faqat tanqidiy", "Konstruktiv, aniq, o‘z vaqtida va rivojlantiruvchi", "Umumiy va noaniq", "Kechiktirilgan"], 1],
        ["Didaktika pedagogikaning qaysi qismi hisoblanadi?", ["Tarbiya nazariyasi", "Ta’lim va o‘qitish nazariyasi", "Maktab boshqaruvi", "Psixologiya"], 1],
        ["Ko‘rgazmalilik tamoyili nima uchun muhim?", ["O‘quv materiallarini sezgi a’zolari orqali osonroq va mustahkamroq o‘zlashtirish uchun", "Sinfni bezash uchun", "Darsni qisqartirish uchun", "Faqat boshlang‘ich sinf uchun"], 0],
        ["Guruhlarda ishlash (hamkorlikda o‘qitish) o‘quvchilarda nimani rivojlantiradi?", ["Yolg‘iz ishlashni", "Muloqot, jamoaviylik va mas’uliyat ko‘nikmalarini", "Raqobat va nizoni", "Passivlikni"], 1],
        ["Pedagogik texnika tarkibiga nimalar kiradi?", ["O‘qituvchining nutqi, mimikasi, pantomimikasi va o‘z hissiyotlarini boshqarishi", "Faqat proyektor va kompyuter", "Faqat doska va bo‘r", "Maktab jihozlari"], 0],
        ["Avtoritar uslubdagi o‘qituvchiga qaysi xususiyat xos?", ["Hamkorlik va maslahatlashish", "Yakkahokimlik, buyruqbozlik va o‘quvchi fikrini inobatga olmaslik", "Beparvolik", "Erkinlik berish"], 1],
        ["Demokratik uslubdagi o‘qituvchi qanday ishlaydi?", ["O‘quvchilar fikrini hurmat qiladi, tashabbusni qo‘llab-quvvatlaydi va hamkorlik qiladi", "Hamma narsani taqiqlaydi", "Darsni nazorat qilmaydi", "Faqat buyruq beradi"], 0],
        ["«Sinkveyn» metodi nechta qatordan iborat she’riy shaklga asoslanadi?", ["3 qator", "4 qator", "5 qator", "6 qator"], 2],
        ["Summativ baholash qachon o‘tkaziladi?", ["Har bir darsda og‘zaki", "Bob, chorak yoki o‘quv yili yakunida umumiy natijani aniqlash uchun", "Tanaffusda", "Dars boshlanishidan oldin"], 1],
        ["Muammoli ta’limning asosiy mohiyati nimada?", ["Tayyor javobni aytib berishda", "O‘quvchini mustaqil izlanishga va muammoning yechimini topishga yo‘naltirishda", "Matnni yodlatishda", "Faqat uy vazifasi berishda"], 1],
        ["O‘quvchilarning diqqatini darsga jalb qilishning eng samarali usuli qaysi?", ["Ovozlarni ko‘tarib baqirish", "Qiziqarli muammoli savol, hayotiy misol yoki interfaol faoliyatdan foydalanish", "Jazolash bilan qo‘rqitish", "Sinfdan chiqarish"], 1]
      ]
    }
  ];

  function escapeHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? "0" + m : m) + ":" + (r < 10 ? "0" + r : r);
  }

  const style = document.createElement("style");
  style.textContent = `
    #th-overlay { position: fixed; inset: 0; z-index: 9982; background: var(--bg-color, #ffffff); color: var(--text-color, #1c1c1e); display: none; flex-direction: column; overflow-y: auto; padding: 14px 14px 32px; box-sizing: border-box; }
    #th-overlay.open { display: flex; }
    .th-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px; position: sticky; top: 0; background: var(--bg-color, #ffffff); padding: 6px 0 10px; z-index: 10; border-bottom: 1px solid var(--border-color, #e5e7eb); }
    .th-back { border: 1px solid var(--border-color, #d1d5db); background: var(--secondary-bg, #f4f5f7); color: var(--text-color, #1c1c1e); padding: 7px 12px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer; }
    .th-title { font-size: 16px; font-weight: 800; margin: 0; flex: 1; text-align: center; }
    .th-timer { font-size: 14px; font-weight: 800; padding: 6px 10px; border-radius: 10px; background: rgba(46, 204, 113, 0.15); color: #27ae60; font-variant-numeric: tabular-nums; }
    .th-timer.danger { background: rgba(231, 76, 60, 0.16); color: #e74c3c; }
    .th-cat-head { font-size: 14px; font-weight: 800; margin: 14px 0 8px; color: var(--accent-color, #2481cc); }
    .th-list { display: flex; flex-direction: column; gap: 9px; }
    .th-test-card { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px; border-radius: 14px; background: var(--secondary-bg, #f4f5f7); border: 1px solid var(--border-color, #e5e7eb); cursor: pointer; text-align: left; width: 100%; color: var(--text-color, #1c1c1e); box-sizing: border-box; }
    .th-test-card:active { transform: scale(0.98); }
    .th-tc-title { font-size: 15px; font-weight: 800; margin-bottom: 3px; }
    .th-tc-meta { font-size: 12px; color: var(--hint-color, #6b7280); }
    .th-tc-go { padding: 7px 12px; border-radius: 10px; background: var(--accent-color, #2481cc); color: #fff; font-size: 12px; font-weight: 700; flex-shrink: 0; }
    .th-q-grid { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px; border-radius: 12px; background: var(--secondary-bg, #f4f5f7); border: 1px solid var(--border-color, #e5e7eb); margin-bottom: 12px; }
    .th-q-num { width: 30px; height: 30px; border-radius: 8px; border: 1px solid var(--border-color, #d1d5db); background: var(--bg-color, #ffffff); color: var(--text-color, #1c1c1e); font-size: 12px; font-weight: 700; cursor: pointer; }
    .th-q-num.answered { background: var(--accent-color, #2481cc); color: #fff; border-color: var(--accent-color, #2481cc); }
    .th-q-num.current { outline: 2.5px solid #f39c12; outline-offset: 1px; }
    .th-q-box { background: var(--secondary-bg, #f4f5f7); border: 1px solid var(--border-color, #e5e7eb); border-radius: 16px; padding: 16px; margin-bottom: 12px; }
    .th-q-text { font-size: 16px; font-weight: 700; line-height: 1.45; margin-bottom: 14px; }
    .th-opt { width: 100%; display: flex; align-items: center; gap: 10px; padding: 12px; margin-bottom: 8px; border-radius: 12px; border: 1.5px solid var(--border-color, #d1d5db); background: var(--bg-color, #ffffff); color: var(--text-color, #1c1c1e); font-size: 14px; font-weight: 600; text-align: left; cursor: pointer; box-sizing: border-box; }
    .th-opt.selected { border-color: var(--accent-color, #2481cc); background: rgba(36, 129, 204, 0.12); }
    .th-opt-l { width: 26px; height: 26px; border-radius: 8px; background: var(--secondary-bg, #f4f5f7); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px; flex-shrink: 0; }
    .th-opt.selected .th-opt-l { background: var(--accent-color, #2481cc); color: #fff; }
    .th-btn { width: 100%; padding: 13px; border: none; border-radius: 12px; background: var(--accent-color, #2481cc); color: #fff; font-size: 15px; font-weight: 700; cursor: pointer; }
    .th-btn-green { background: #2ecc71; }
    .th-btn-outline { background: var(--secondary-bg, #f4f5f7); color: var(--text-color, #1c1c1e); border: 1px solid var(--border-color, #d1d5db); }
    .th-nav-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px; }
    .th-res-hero { text-align: center; padding: 20px 16px; border-radius: 18px; background: linear-gradient(135deg, #2ecc71, #27ae60); color: #fff; margin-bottom: 12px; }
    .th-stats-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; }
    .th-stat-box { background: var(--secondary-bg, #f4f5f7); border: 1px solid var(--border-color, #e5e7eb); border-radius: 12px; padding: 10px 6px; text-align: center; }
    .th-stat-box strong { display: block; font-size: 18px; }
    .th-stat-box span { font-size: 11px; color: var(--hint-color, #6b7280); }
    .th-rev-item { background: var(--secondary-bg, #f4f5f7); border: 1px solid var(--border-color, #e5e7eb); border-radius: 12px; padding: 12px; margin-bottom: 8px; font-size: 13px; }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "th-overlay";
  document.body.appendChild(overlay);

  function stopTimer() {
    if (thTimer) { clearInterval(thTimer); thTimer = null; }
  }

  function closeHub() {
    stopTimer();
    thState = null;
    overlay.classList.remove("open");
  }

    function renderHub() {
    stopTimer();
    thState = null;

    overlay.innerHTML = `
      <div class="th-top">
        <button class="th-back" id="th-close-btn">← Orqaga</button>
        <h2 class="th-title">📝 Testlar bo‘limi</h2>
        <div style="width:64px;"></div>
      </div>

      <div class="th-list">
        <button type="button" class="th-test-card" id="th-cat-umumtalim">
          <div>
            <div class="th-tc-title">📚 Umumta’lim fanlari</div>
            <div class="th-tc-meta">10 ta fan • har birida 25 ta savol</div>
          </div>
          <span class="th-tc-go">Ochish →</span>
        </button>

        <button type="button" class="th-test-card" id="th-cat-chet">
          <div>
            <div class="th-tc-title">🌍 Chet tillari</div>
            <div class="th-tc-meta">10 ta til • har birida 25 ta savol</div>
          </div>
          <span class="th-tc-go">Ochish →</span>
        </button>

        <button type="button" class="th-test-card" id="th-cat-kasb">
          <div>
            <div class="th-tc-title">📋 Kasb standarti</div>
            <div class="th-tc-meta">25 ta savol • ⏱️ 30 daqiqa</div>
          </div>
          <span class="th-tc-go">Boshlash →</span>
        </button>

        <button type="button" class="th-test-card" id="th-cat-ped">
          <div>
            <div class="th-tc-title">🎓 Pedagogik mahorat</div>
            <div class="th-tc-meta">25 ta savol • ⏱️ 30 daqiqa</div>
          </div>
          <span class="th-tc-go">Boshlash →</span>
        </button>
      </div>
    `;

    document.getElementById("th-close-btn").onclick = closeHub;
    document.getElementById("th-cat-umumtalim").onclick = () => renderCategory("umumtalim", "📚 Umumta’lim fanlari");
    document.getElementById("th-cat-chet").onclick = () => renderCategory("chet_tillari", "🌍 Chet tillari");

    document.getElementById("th-cat-kasb").onclick = () => {
      const t = TESTS_DB.find((x) => x.id === "kasb_standarti");
      if (t) startTest(t);
    };
    document.getElementById("th-cat-ped").onclick = () => {
      const t = TESTS_DB.find((x) => x.id === "ped_mahorat");
      if (t) startTest(t);
    };
  }

  function renderCategory(catKey, catTitle) {
    stopTimer();
    thState = null;

    const items = TESTS_DB.filter((t) => t.cat === catKey);
    const listHtml = items.map((t) => `
      <button type="button" class="th-test-card" data-start-test="${t.id}">
        <div>
          <div class="th-tc-title">${escapeHtml(t.title)}</div>
          <div class="th-tc-meta">📝 ${t.questions.length} ta savol • ⏱️ ${t.minutes} daqiqa</div>
        </div>
        <span class="th-tc-go">Boshlash →</span>
      </button>
    `).join("");

    overlay.innerHTML = `
      <div class="th-top">
        <button class="th-back" id="th-cat-back">← Orqaga</button>
        <h2 class="th-title">${catTitle}</h2>
        <div style="width:64px;"></div>
      </div>
      <div class="th-list">${listHtml}</div>
    `;

    document.getElementById("th-cat-back").onclick = renderHub;
    overlay.querySelectorAll("[data-start-test]").forEach((btn) => {
      btn.onclick = () => {
        const test = TESTS_DB.find((t) => t.id === btn.getAttribute("data-start-test"));
        if (test) startTest(test);
      };
    });
  }

      };
    });
  }

  function startTest(test) {
    stopTimer();
    thState = {
      test: test,
      totalSec: test.minutes * 60,
      leftSec: test.minutes * 60,
      answers: new Array(test.questions.length).fill(null),
      idx: 0
    };

    renderQuestion();

    thTimer = setInterval(() => {
      if (!thState) { stopTimer(); return; }
      thState.leftSec--;
      const tEl = document.getElementById("th-timer-val");
      if (tEl) {
        tEl.textContent = "⏱️ " + formatTime(thState.leftSec);
        tEl.classList.toggle("danger", thState.leftSec <= 180);
      }
      if (thState.leftSec <= 0) {
        stopTimer();
        finishTest();
      }
    }, 1000);
  }

  function renderQuestion() {
    if (!thState) return;
    const { test, answers, idx, leftSec } = thState;
    const q = test.questions[idx];
    const total = test.questions.length;
    const done = answers.filter((a) => a !== null).length;
    const letters = ["A", "B", "C", "D"];

    const gridHtml = test.questions.map((_, i) => {
      const cls = `th-q-num ${answers[i] !== null ? "answered" : ""} ${i === idx ? "current" : ""}`;
      return `<button type="button" class="${cls}" data-q="${i}">${i + 1}</button>`;
    }).join("");

    const optsHtml = q[1].map((opt, oi) => {
      const sel = answers[idx] === oi ? "selected" : "";
      return `
        <button type="button" class="th-opt ${sel}" data-o="${oi}">
          <span class="th-opt-l">${letters[oi]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    }).join("");

    overlay.innerHTML = `
      <div class="th-top">
        <button class="th-back" id="th-exit-btn">← Chiqish</button>
        <div class="th-title" style="font-size:14px;">${escapeHtml(test.title)}</div>
        <div class="th-timer ${leftSec <= 180 ? "danger" : ""}" id="th-timer-val">⏱️ ${formatTime(leftSec)}</div>
      </div>

      <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px; color:var(--hint-color);">
        <span>Savollar</span>
        <strong>Belgilandi: ${done} / ${total}</strong>
      </div>
      <div class="th-q-grid">${gridHtml}</div>

      <div class="th-q-box">
        <div style="font-size:12px; font-weight:700; color:var(--accent-color); margin-bottom:8px;">
          ${idx + 1}-savol • ${escapeHtml(test.title)}
        </div>
        <div class="th-q-text">${escapeHtml(q[0])}</div>
        ${optsHtml}
      </div>

      <div class="th-nav-row">
        <button type="button" class="th-btn th-btn-outline" id="th-prev">← Oldingi</button>
        <button type="button" class="th-btn" id="th-next">${idx < total - 1 ? "Keyingi →" : "1-savolga ↻"}</button>
      </div>
      <button type="button" class="th-btn th-btn-green" id="th-finish">✓ Testni yakunlash</button>
    `;

    document.getElementById("th-exit-btn").onclick = renderHub;
    overlay.querySelectorAll("[data-q]").forEach((b) => {
      b.onclick = () => { thState.idx = Number(b.getAttribute("data-q")); renderQuestion(); };
    });
    overlay.querySelectorAll("[data-o]").forEach((b) => {
      b.onclick = () => { thState.answers[idx] = Number(b.getAttribute("data-o")); renderQuestion(); };
    });
    document.getElementById("th-prev").onclick = () => {
      thState.idx = idx > 0 ? idx - 1 : total - 1;
      renderQuestion();
    };
    document.getElementById("th-next").onclick = () => {
      thState.idx = idx < total - 1 ? idx + 1 : 0;
      renderQuestion();
    };
    document.getElementById("th-finish").onclick = finishTest;
  }

  function finishTest() {
    if (!thState) return;
    stopTimer();

    const { test, answers, totalSec, leftSec } = thState;
    const letters = ["A", "B", "C", "D"];
    let correct = 0, wrong = 0, skipped = 0;

    const revHtml = test.questions.map((q, i) => {
      const u = answers[i];
      let icon = "⚪";
      if (u === null) {
        skipped++;
      } else if (u === q[2]) {
        correct++;
        icon = "✅";
      } else {
        wrong++;
        icon = "❌";
      }

      const uTxt = u === null ? "Javob berilmagan" : `${letters[u]}) ${q[1][u]}`;
      const rTxt = `${letters[q[2]]}) ${q[1][q[2]]}`;

      return `
        <div class="th-rev-item">
          <div style="font-weight:700; margin-bottom:4px;">${icon} ${i + 1}-savol. ${escapeHtml(q[0])}</div>
          <div style="color:var(--hint-color);">Sizning javobingiz: <strong>${escapeHtml(uTxt)}</strong></div>
          <div style="color:#2ecc71;">To‘g‘ri javob: <strong>${escapeHtml(rTxt)}</strong></div>
        </div>
      `;
    }).join("");

    const percent = Math.round((correct / test.questions.length) * 100);
    const earnedPts = correct * 10;

    try {
      const oldS = parseInt(localStorage.getItem("app_score") || "0", 10) || 0;
      const oldT = parseInt(localStorage.getItem("app_tests") || "0", 10) || 0;
      localStorage.setItem("app_score", String(oldS + earnedPts));
      localStorage.setItem("app_tests", String(oldT + 1));
      if (typeof window.updateStatsUI === "function") window.updateStatsUI();
    } catch (e) {}

    overlay.innerHTML = `
      <div class="th-top">
        <button class="th-back" id="th-res-back">← Testlar</button>
        <h2 class="th-title">Natija</h2>
        <div style="width:64px;"></div>
      </div>

      <div class="th-res-hero">
        <div style="font-size:13px; opacity:0.9;">${escapeHtml(test.title)}</div>
        <div style="font-size:34px; font-weight:900; margin:6px 0;">${percent}%</div>
        <div style="font-size:14px; font-weight:700;">+${earnedPts} ball reytingga qo‘shildi!</div>
        <div style="font-size:12px; opacity:0.88; margin-top:6px;">Sarflangan vaqt: ${formatTime(totalSec - leftSec)}</div>
      </div>

      <div class="th-stats-3">
        <div class="th-stat-box"><strong style="color:#2ecc71;">${correct}</strong><span>To‘g‘ri</span></div>
        <div class="th-stat-box"><strong style="color:#e74c3c;">${wrong}</strong><span>Noto‘g‘ri</span></div>
        <div class="th-stat-box"><strong>${skipped}</strong><span>Tashlab ketildi</span></div>
      </div>

      <button type="button" class="th-btn" id="th-again" style="margin-bottom:14px;">Boshqa test tanlash</button>

      <h3 style="font-size:15px; margin:0 0 10px;">📋 Barcha savollar tahlili</h3>
      <div>${revHtml}</div>
    `;

    document.getElementById("th-res-back").onclick = renderHub;
    document.getElementById("th-again").onclick = renderHub;

    if (window.Telegram?.WebApp?.HapticFeedback) {
      window.Telegram.WebApp.HapticFeedback.notificationOccurred("success");
    }
  }

  function openTestsHub() {
    overlay.classList.add("open");
    renderHub();
  }

  const watcher = setInterval(() => {
    const btn = document.getElementById("hc-btn-tests");
    if (btn && btn.dataset.thBound !== "1") {
      btn.dataset.thBound = "1";
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        openTestsHub();
      };
      clearInterval(watcher);
    }
  }, 250);

  window.openTestsHub = openTestsHub;
})();
