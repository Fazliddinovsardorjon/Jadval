(function initLogicArena() {
  const ROUND_SIZE = 10;
  const STORAGE_KEY = "edvix_logic_seen_v1";

  const ALL_QUESTIONS = [
   window.LOGIC_QUESTIONS_BANK = [
  { id: 1, q: "Mashhur yozuvchi Gi de Mopassan Eyfel minorasini yomon ko‘rgan, lekin har kuni aynan uning ichidagi restoranda ovqatlangan. Nega?", opts: ["Ovqati bepul bo‘lgan", "Parijda faqat o‘sha yerdan Eyfel minorasi ko‘rinmagan", "Uyiga yaqin bo‘lgan", "Do‘stlari o‘sha yerda ishlagan"], ans: 1, exp: "Mopassanning o‘zi aytganidek, Parijda Eyfel minorasi ko‘rinmaydigan yagona joy — minoraning ichi edi." },
  { id: 2, q: "Yopiq xonada 1 ta chiroq, tashqarida esa 3 ta kalit bor. Xonaga faqat 1 marta kirib, chiroqni qaysi kalit yoqishini qanday aniqlash mumkin?", opts: ["Hammasini birdan yoqib", "1-kalitni 5 daqiqa yoqib o‘chirib, 2-sini yoqib kirib, lampaning issiqligiga qarab", "Tasodifiy tanlab", "Aniqlab bo‘lmaydi"], ans: 1, exp: "Yonib turgani 2-kalit, o‘chiq lekin issiq bo‘lsa 1-kalit, sovuq bo‘lsa 3-kalit bo‘ladi." },
  { id: 3, q: "Sizda 2 ta notekis yonadigan arqon bor. Har biri to‘liq 1 soatda yonib tugaydi. Ular yordamida aniq 45 daqiqani qanday o‘lchash mumkin?", opts: ["Bittasini yarmidan kesib", "1-arqonning ikki uchini va 2-arqonning bir uchini yoqib; 1-si tugagach, 2-sining ikkinchi uchini yoqib", "Ikkalasini ketma-ket yoqib", "O‘lchab bo‘lmaydi"], ans: 1, exp: "1-arqon ikki uchidan 30 daqiqada yonadi. Shu payt 2-arqonning ikkinchi uchi ham yoqilsa, qolgan qismi 15 daqiqada yonadi: 30 + 15 = 45 daqiqa." },
  { id: 4, q: "8 ta bir xil tanga bor, ulardan bittasi qalbaki (yengilroq). Pallasiz tarozida eng kamida necha marta tortib qalbaki tangani aniq topish mumkin?", opts: ["1 marta", "2 marta", "3 marta", "4 marta"], ans: 1, exp: "Avval 3 ga 3 tortiladi (2 tasi chetda). Yengil guruhdan (yoki chetdagi 2 tadan) 1 ga 1 tortilib, 2-urinishda aniq topiladi." },
  { id: 5, q: "Nega shahar ko‘chalaridagi quduq qopqoqlari (lyuklar) to‘rtburchak emas, aynan dumaloq shaklda yasaladi?", opts: ["Arzonroq tushgani uchun", "Dumaloq qopqoq hech qanday holatda teshik ichiga tushib ketmaydi", "Chiroyli ko‘rinishi uchun", "Mashina g‘ildiragiga moslash uchun"], ans: 1, exp: "To‘rtburchak qopqoqni diagonal bo‘yicha qiyshaytirsa teshikka tushib ketadi, dumaloq qopqoqning diametri esa har tomondan bir xil." },
  { id: 6, q: "Nega samolyot va kemalarning derazalari (illyuminatorlari) to‘rtburchak emas, yumaloq burchakli qilinadi?", opts: ["Ko‘rish maydonini oshirish uchun", "Havo va suv bosimi o‘tkir burchaklarda yig‘ilib, korpus yorilib ketmasligi uchun", "Shisha tejash uchun", "Dizayn talabi uchun"], ans: 1, exp: "O‘tkir burchaklar kuchlanish markaziga aylanib, yuqori bosimda metallning yorilishiga olib keladi." },
  { id: 7, q: "Bir kishi restoranda choyiga pashsha tushganini ko‘rib, ofitsiantdan boshqa choy olib kelishni so‘radi. Yangi choy kelgach, bir ho‘plab «Bu o‘sha eski choy!» dedi. U buni qanday bildi?", opts: ["Pashsha yana ichida edi", "U oldingi choyga shakar solib qo‘ygan edi", "Choy sovuq edi", "Finjon singan edi"], ans: 1, exp: "Ofitsiant shunchaki pashshani olib tashlab qaytargan, mijoz esa oldin solgan shakar ta’midan buni sezgan." },
  { id: 8, q: "Samolyotlarning «qora qutisi» aslida qanday rangda bo‘ladi va nima uchun?", opts: ["Qora, quyoshda qizimasligi uchun", "Yorqin olovrang (zarg‘aldoq), halokat joyidan tez topish uchun", "Oq, radar ko‘rishi uchun", "Kulrang, metall rangida"], ans: 1, exp: "Qora quti qidiruv ishlarida vayronalar, qor yoki o‘rmon orasidan tez ko‘rinishi uchun yorqin olovrangga bo‘yaladi." },
  { id: 9, q: "Monti Xoll paradoksi: 3 ta eshikdan birining ortida mashina, ikkitasida echki bor. Siz 1-eshikni tanladingiz. Boshlovchi 3-eshikni ochib echkini ko‘rsatdi va tanlovni o‘zgartirishni taklif qildi. 2-eshikka o‘tsangiz, yutish ehtimoli qancha bo‘ladi?", opts: ["1/2 (50%)", "2/3 (66.7%)", "1/3 (33.3%)", "Farqi yo‘q"], ans: 1, exp: "Dastlabki tanlovda mashina bo‘lish ehtimoli 1/3, qolgan ikki eshikda 2/3. Boshlovchi bo‘sh eshikni ochgach, butun 2/3 ehtimol 2-eshikka o‘tadi." },
  { id: 10, q: "10 ta qopda tangalar bor. 9 tasida haqiqiy (10 g), 1 tasida qalbaki (9 g) tangalar. Elektron tarozida faqat 1 marta tortib qalbaki qopni qanday topish mumkin?", opts: ["Har qopdan 1 tadan olib", "1-qopdan 1 ta, 2-sidan 2 ta ... 10-sidan 10 ta olib tortib, kamomad grammiga qarab", "5 ta qopni tortib", "1 marta tortib topib bo‘lmaydi"], ans: 1, exp: "Jami 55 ta tanga 550 g bo‘lishi kerak. Agar 543 g chiqsa, kamomad 7 g — demak 7-qop qalbaki." },
  { id: 11, q: "Shaxmat taxtasining qarama-qarshi ikkita burchak katagi kesib tashlandi. Qolgan 62 ta katakni 31 ta domino toshi (har biri 2 katakli) bilan to‘liq yopib bo‘ladimi?", opts: ["Ha, osongina", "Yo‘q, chunki kesilgan 2 burchak bir xil rangda", "Faqat burchakdan boshlasa bo‘ladi", "32 ta domino kerak"], ans: 1, exp: "Har bir domino 1 oq va 1 qora katakni yopadi. Qarama-qarshi burchaklar bir xil rangda bo‘lgani uchun oq va qora kataklar soni teng bo‘lmay qoladi." },
  { id: 12, q: "Dunyodagi qaysi davlatning rasmiy bayrog‘i to‘rtburchak shaklda emas?", opts: ["Shveysariya", "Vatikan", "Nepal", "Butan"], ans: 2, exp: "Nepal bayrog‘i ikkita uchburchak birikmasidan iborat bo‘lib, dunyodagi yagona noto‘rtburchak davlat bayrog‘idir." },
  { id: 13, q: "Nega ko‘plab davlatlarda tez tibbiy yordam mashinalarining old qismiga «AMBULANCE» so‘zi teskari (ko‘zgudagi kabi) yoziladi?", opts: ["Dizayner xatosi", "Oldindagi haydovchi orqani ko‘rsatuvchi ko‘zgudan to‘g‘ri o‘qishi uchun", "Piyodalar e’tiborini tortish uchun", "Kameralar o‘qishi uchun"], ans: 1, exp: "Ko‘zgu tasvirni chapdan o‘ngga aks ettiradi, shuning uchun teskari yozuv ko‘zguda to‘g‘ri o‘qiladi." },
  { id: 14, q: "Bir kishi devordagi suratga qarab dedi: «Mening aka-ukam ham, opa-singlim ham yo‘q, lekin bu odamning otasi mening otamning o‘g‘li». Suratdagi kim?", opts: ["O‘zi", "O‘zining o‘g‘li", "Otasi", "Bobosi"], ans: 1, exp: "«Mening otamning o‘g‘li» — aka-ukasi yo‘qligi uchun bu gapiruvchining o‘zi. Demak, suratdagi odamning otasi — uning o‘zi (suratdagi uning o‘g‘li)." },
  { id: 15, q: "Shisha idishdagi bakteriya har daqiqada 2 barobar ko‘payadi. 60-daqiqada idish to‘liq to‘ladi. Idish qachon roppa-rosa yarmigacha to‘lgan bo‘ladi?", opts: ["30-daqiqada", "59-daqiqada", "45-daqiqada", "50-daqiqada"], ans: 1, exp: "Har daqiqada 2 barobar oshgani uchun, 60-daqiqada to‘lishi uchun 59-daqiqada yarmi to‘la bo‘lishi shart." },
  { id: 16, q: "Ovchi qarorgohidan 1 km janubga, 1 km sharqqa va 1 km shimolga yurib, yana boshlang‘ich nuqtaga qaytib keldi va u yerda ayiqni ko‘rdi. Ayiqning rangi qanday?", opts: ["Qo‘ng‘ir", "Qora", "Oq", "Kulrang"], ans: 2, exp: "Bunday uchburchak yo‘nalish faqat Shimoliy qutbda mumkin, u yerda esa faqat oq ayiqlar yashaydi." },
  { id: 17, q: "3 ta yopiq quti bor: «Olma», «Apelsin» va «Aralash». Barcha yorliqlar NOTO‘G‘RI yopishtirilgan. Faqat 1 dona meva olib, barcha qutilarni qanday aniq bilish mumkin?", opts: ["«Olma» qutisidan olib", "«Aralash» yozilgan qutidan 1 dona meva olib", "«Apelsin» qutisidan olib", "Kamida 2 ta meva olish kerak"], ans: 1, exp: "«Aralash» yorlig‘i noto‘g‘ri bo‘lgani uchun unda faqat bir xil meva bor. Undan olma chiqsa — u Olma qutisi, qolganlari avtomatik aniqlanadi." },
  { id: 18, q: "4 kishi tunda ko‘prikdan o‘tishi kerak (ularning vaqti: 1, 2, 5 va 10 daqiqa). Bitta fonar bor, bir vaqtda ko‘pi bilan 2 kishi o‘ta oladi. Hammasi o‘tishi uchun minimal vaqt qancha?", opts: ["19 daqiqa", "17 daqiqa", "18 daqiqa", "15 daqiqa"], ans: 1, exp: "1 va 2 o‘tadi (2), 1 qaytadi (1), 5 va 10 o‘tadi (10), 2 qaytadi (2), 1 va 2 o‘tadi (2). Jami: 2+1+10+2+2 = 17 daqiqa." },
  { id: 19, q: "1 dan 100 gacha raqamlangan 100 ta yopiq eshik bor. 1-odam hammasini ochadi, 2-odam har 2-sini yopadi, 3-odam har 3-sining holatini o‘zgartiradi va hokazo 100-odamgacha. Oxirida nechta eshik ochiq qoladi?", opts: ["50 ta", "10 ta", "25 ta", "1 ta"], ans: 1, exp: "Faqat bo‘luvchilari soni toq bo‘lgan sonlar (to‘liq kvadratlar: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100) — jami 10 ta eshik ochiq qoladi." },
  { id: 20, q: "Nega kosmonavtlar koinotda oddiy sharikli ruchka bilan yoza olmaydi?", opts: ["Siyoh muzlab qoladi", "Vaznsizlikda (gravitatsiya yo‘qligida) siyoh ruchka uchiga oqib tushmaydi", "Qog‘oz uchib ketadi", "Bosim juda yuqori"], ans: 1, exp: "Oddiy sharikli ruchkada siyoh Yer tortishish kuchi hisobiga pastga oqadi." },
  { id: 21, q: "Leonardo da Vinchi nima uchun o‘z kundalik va qo‘lyozmalarini o‘ngdan chapga, ko‘zgu yozuvida yozgan?", opts: ["Faqat arab tilini bilgani uchun", "Chapaqay bo‘lgani uchun siyohni qo‘li bilan chaplab yubormaslik va maxfiylik uchun", "Ko‘zi yaxshi ko‘rmagani uchun", "Qog‘oz tejash uchun"], ans: 1, exp: "Chapaqay kishi chapdan o‘ngga patqalamda yozsa, qo‘li yangi siyohni surkab yuboradi." },
  { id: 22, q: "12 ta bir xil shar bor, bittasi og‘irroq yoki yengilroq (qaysiligi noma’lum). Pallasiz tarozida eng kamida necha marta tortib uni aniq topish mumkin?", opts: ["2 marta", "3 marta", "4 marta", "6 marta"], ans: 1, exp: "Klassik 12 shar masalasi: 4 ga 4 bo‘lib tortish orqali har qanday holatda 3 marta tortishda aniq topiladi." },
  { id: 23, q: "Nega o‘rta asr qal’alaridagi aylanma tosh zinalar deyarli doim soat mili yo‘nalishida yuqoriga ko‘tariladigan qilib qurilgan?", opts: ["Qurish oson bo‘lgani uchun", "Tepaga bostirib chiqayotgan dushman o‘ng qo‘lida qilich silkitishiga devor xalaqit berishi uchun", "Quyosh nuri tushishi uchun", "Diniy an’ana bo‘lgani uchun"], ans: 1, exp: "Hujumchining o‘ng tomonida markaziy ustun turib qoladi, tepadan tushayotgan himoyachining o‘ng qo‘li esa erkin bo‘ladi." },
  { id: 24, q: "4 ta to‘qqizlik (9, 9, 9, 9) va arifmetik amallardan foydalanib 100 sonini qanday hosil qilish mumkin?", opts: ["9 × 9 + 9 + 9", "99 + 9 / 9", "999 / 9", "Hosil qilib bo‘lmaydi"], ans: 1, exp: "99 + (9 / 9) = 99 + 1 = 100." },
  { id: 25, q: "Uch do‘st mehmonxonada 30$ to‘ladi (10$ dan). Narx 25$ ekan, 5$ qaytarildi. Xizmatchi 2$ ni o‘ziga olib, 3$ ni ularga 1$ dan qaytardi. Ular 9$ dan (27$) to‘ladi + 2$ xizmatchida = 29$. 1$ qayerga ketdi?", opts: ["Kassada qoldi", "Hech qayerga ketmadi: 27$ ichida xizmatchining 2$ i allaqachon bor, uni qo‘shish emas ayirish kerak", "Narx 26$ bo‘lgan", "Hisobda soliq bor"], ans: 1, exp: "27$ = 25$ (mehmonxona) + 2$ (xizmatchi). 27$ ga 2$ ni qo‘shish mantiqiy xato, unga qaytgan 3$ ni qo‘shish kerak: 27 + 3 = 30$." },
  { id: 26, q: "Nega yo‘lovchi samolyotlari odatda 10–11 km balandlikda uchadi?", opts: ["Yerga yaqinroq bo‘lsa qushlar uriladi", "U yerda havo siyrak, qarshilik kam, yoqilg‘i tejaladi va ob-havo barqaror", "Pilotlar uzoqroqni ko‘rishi uchun", "Radar faqat o‘sha yerda ishlaydi"], ans: 1, exp: "Stratosfera chegarasida havo zichligi past bo‘lgani uchun samolyot kam yoqilg‘i bilan yuqori tezlikda ucha oladi." },
  { id: 27, q: "Qaysi kimyoviy element nomi yunonchadan «Quyosh» ma’nosini bildiradi va u dastlab Yerda emas, Quyosh spektrida kashf etilgan?", opts: ["Vodorod", "Geliy", "Kislorod", "Neon"], ans: 1, exp: "Geliy (Helium — Helios) 1868-yilda Quyosh tutilishi paytida spektral tahlil orqali topilgan." },
  { id: 28, q: "Nega Napoleon Bonapart o‘z askarlari mundirining yenglariga qator qilib tugmalar qadatishni buyurgan?", opts: ["Chiroyli ko‘rinishi uchun", "Askarlar yengi bilan burnini artish odatini yo‘qotish uchun", "Zaxira tugma sifatida", "Unvonni bildirish uchun"], ans: 1, exp: "Metall tugmalar yeng bilan yuz va burun artishga xalaqit berib, kiyim toza saqlanishini ta’minlagan." },
  { id: 29, q: "Qadimgi Xitoyda imperator saroyidagi shifokorlarga qaysi holatda maosh to‘langan?", opts: ["Faqat operatsiya qilganda", "Bemorlar sog‘lom yurgan paytda (kasal bo‘lsa maosh to‘xtatilgan)", "Yil oxirida bir marta", "Dori sotganiga qarab"], ans: 1, exp: "Bu tizim shifokorlarni kasallikni davolashdan ko‘ra, uning oldini olishga (profilaktikaga) undagan." },
  { id: 30, q: "Bir kishi 1995-yilda 15 yoshda, 1990-yilda esa 20 yoshda bo‘lgan. Bu qanday bo‘lishi mumkin?", opts: ["Hujjatda xato ketgan", "Voqea miloddan avvalgi yillarda sodir bo‘lgan", "U vaqt mashinasida uchgan", "Bu imkonsiz"], ans: 1, exp: "Miloddan avvalgi yillar teskari sanaladi: m.a. 1995-yildan 5 yil o‘tib m.a. 1990-yil keladi." },
  { id: 31, q: "5 ta dastgoh 5 daqiqada 5 ta detal ishlab chiqaradi. 100 ta dastgoh 100 ta detalni necha daqiqada ishlab chiqaradi?", opts: ["100 daqiqada", "5 daqiqada", "20 daqiqada", "1 daqiqada"], ans: 1, exp: "1 ta dastgoh 1 ta detalni 5 daqiqada chiqaradi. Demak, 100 ta dastgoh baravariga 100 ta detalni 5 daqiqada chiqaradi." },
  { id: 32, q: "Tug‘ilgan kun paradoksi: bir xonada nechta odam bo‘lsa, ulardan kamida ikkitasining tug‘ilgan kuni (oy va sana) bir kunga to‘g‘ri kelish ehtimoli 50% dan oshadi?", opts: ["183 kishi", "23 kishi", "100 kishi", "365 kishi"], ans: 1, exp: "Matematik ehtimollik nazariyasiga ko‘ra, atigi 23 kishi bo‘lganda juftliklar soni 253 taga yetadi va ehtimol 50.7% bo‘ladi." },
  { id: 33, q: "Nega daryo suvlari chuchuk, lekin o‘sha daryolar quyiladigan okean va dengiz suvlari sho‘r?", opts: ["Okean tubida tuz konlari bor", "Daryolar tuzlarni okeanga oqizadi, okeandan esa faqat chuchuk suv bug‘lanib, tuz qolib ketadi", "Dengiz baliqlari tuz chiqaradi", "Yomg‘ir suvi sho‘r"], ans: 1, exp: "Millionlab yillar davomida daryolar olib kelgan minerallar okeanda to‘planib, bug‘lanish jarayonida suvda qolib ketgan." },
  { id: 34, q: "Qaysi sayyora Quyosh tizimida boshqa sayyoralarga teskari — soat mili yo‘nalishida o‘z o‘qi atrofida aylanadi?", opts: ["Mars", "Venera (Zuhra)", "Yupiter", "Merkuriy"], ans: 1, exp: "Venera retrograd (teskari) aylanishga ega bo‘lib, unda Quyosh g‘arbdan chiqib sharqqa botadi." },
  { id: 35, q: "Dehqon daryodan bo‘ri, echki va karamni olib o‘tishi kerak. Qayiqqa o‘zi bilan faqat bittasi sig‘adi. Bo‘ri echkini, echki karamni yeb qo‘ymasligi uchun dehqon birinchi bo‘lib nimani o‘tkazadi?", opts: ["Bo‘rini", "Echkini", "Karamni", "Farqi yo‘q"], ans: 1, exp: "Avval echkini o‘tkazadi, chunki bo‘ri karamni yemaydi." },
  { id: 36, q: "1 dan 100 gacha bo‘lgan barcha natural sonlar yig‘indisi nechaga teng?", opts: ["5000", "5050", "4950", "5100"], ans: 1, exp: "Gauss formulasi: (1 + 100) × 100 / 2 = 5050." },
  { id: 37, q: "Qaysi metall xona haroratida (20°C) suyuq holatda bo‘ladi?", opts: ["Qo‘rg‘oshin", "Simob", "Alyuminiy", "Natriy"], ans: 1, exp: "Simob -38.8°C da eriydi, shuning uchun xona haroratida suyuq holda bo‘ladi." },
  { id: 38, q: "Bir sutkada (24 soatda) mexanik soatning soat mili va daqiqa mili necha marta ustma-ust tushadi?", opts: ["24 marta", "22 marta", "12 marta", "48 marta"], ans: 1, exp: "Har 12 soatda 11 marta, demak 24 soatda roppa-rosa 22 marta ustma-ust tushadi." },
  { id: 39, q: "Yer yuzidagi qaysi qit’ada birorta ham doimiy daryo yo‘q?", opts: ["Avstraliya", "Antarktida", "Afrika", "Janubiy Amerika"], ans: 1, exp: "Antarktida to‘liq muz bilan qoplangan (faqat yozda qisqa muddatli muz erish oqimlari bo‘ladi)." },
  { id: 40, q: "5 ta aqlli qaroqchi 100 ta oltin tangani bo‘lishyapti. Eng kattasi taklif beradi; agar kamida yarmi (o‘zi bilan) rozi bo‘lmasa, uni dengizga tashlashadi. Eng katta qaroqchi o‘ziga maksimal nechta tanga olib qolishi mumkin?", opts: ["51 ta", "98 ta", "100 ta", "60 ta"], ans: 1, exp: "O‘yinlar nazariyasi bo‘yicha u 3- va 5-qaroqchiga 1 tadan tanga berib, o‘ziga 98 ta oladi va 3 ta ovoz bilan yutadi." },
  { id: 41, q: "Nega Qadimgi Rimda shahar mudofaa devorlari yaqinida daraxt ekish qat’iyan taqiqlangan?", opts: ["Ildizlari devorni buzgani uchun", "Dushmanlar daraxtga chiqib devordan oshib o‘tmasligi va yashirinmasligi uchun", "Soya tushmasligi uchun", "Yong‘in xavfi uchun"], ans: 1, exp: "Devor atrofi ochiq maydon bo‘lishi himoyachilarga dushmanni uzoqdan ko‘rish imkonini bergan." },
  { id: 42, q: "Ikki kishi 5 partiya shaxmat o‘ynadi. Har biri 3 tadan g‘alaba qozondi va birorta ham durang bo‘lmadi. Bu qanday bo‘lishi mumkin?", opts: ["Bitta partiya qayta o‘ynalgan", "Ular bir-biri bilan emas, boshqa-boshqa raqiblar bilan o‘ynagan", "Hisobda xato bor", "Bu imkonsiz"], ans: 1, exp: "Savolda ular aynan bir-biri bilan o‘ynagani aytilmagan." },
  { id: 43, q: "Qaysi mamlakat hududida dunyodagi eng ko‘p vaqt mintaqalari (12 ta) joylashgan?", opts: ["Rossiya", "Fransiya (dengizorti hududlari bilan)", "AQSh", "Xitoy"], ans: 1, exp: "Rossiyada 11 ta, Fransiyada esa dunyo bo‘ylab tarqalgan dengizorti hududlari bilan jami 12 ta vaqt mintaqasi bor." },
  { id: 44, q: "Siz 2 ta qum soatiga egasiz: biri 7 daqiqalik, ikkinchisi 11 daqiqalik. 15 daqiqani aniq qanday o‘lchaysiz?", opts: ["7 ni ikki marta ag‘darib", "Ikkalasini birdan boshlab, 7 tugagach 11 da qolgan 4 daqiqani o‘lchab, keyin yana 11 ni ag‘darib", "11 ga 7 ni qo‘shib", "O‘lchab bo‘lmaydi"], ans: 1, exp: "7 tugaganda 11 da 4 daqiqa qoladi. Shu paytdan hisob boshlansa: 4 + 11 = 15 daqiqa." },
  { id: 45, q: "Nega oq ayiqlar pingvinlarni yemaydi?", opts: ["Pingvinlar zaharli", "Ular turli qutblarda yashaydi (oq ayiq Shimolda, pingvin Janubda)", "Pingvinlar tez yuguradi", "Oq ayiq faqat baliq yeydi"], ans: 1, exp: "Oq ayiqlar Arktikada (Shimoliy qutb), pingvinlar esa Antarktidada (Janubiy qutb) yashaydi." },
  { id: 46, q: "Agar siz soat 8:00 da uxlashga yotib, mexanik budilnikni soat 9:00 ga qo‘ysangiz, necha soat uxlaysiz?", opts: ["13 soat", "1 soat", "9 soat", "12 soat"], ans: 1, exp: "Mexanik budilnik kunduz va tunni ajratmaydi, shuning uchun 1 soatdan keyin — 9:00 da chalinadi." },
  { id: 47, q: "Qaysi mashhur olim «Men muvaffaqiyatsizlikka uchramadim, shunchaki ishlamaydigan 10 000 ta usulni topdim» degan?", opts: ["Albert Eynshteyn", "Tomas Edison", "Nikola Tesla", "Isaak Nyuton"], ans: 1, exp: "Tomas Edison cho‘g‘lanma lampa ixtirosi ustidagi minglab tajribalari haqida shunday degan." },
  { id: 48, q: "Nega yozda qora kiyim oq kiyimga qaraganda ko‘proq qiziydi?", opts: ["Qora mato qalinroq bo‘ladi", "Qora rang quyosh nurlarini yutadi, oq rang esa qaytaradi", "Qora bo‘yoq issiqlik chiqaradi", "Havo o‘tkazmaydi"], ans: 1, exp: "Fizika qonuniga ko‘ra, to‘q ranglar yorug‘lik energiyasini ko‘proq yutib, issiqlikka aylantiradi." },
  { id: 49, q: "Bir xonada 4 ta burchak bor. Har bir burchakda bittadan mushuk o‘tiribdi. Har bir mushukning ro‘parasida 3 tadan mushuk bor. Xonada jami nechta mushuk bor?", opts: ["12 ta", "4 ta", "16 ta", "7 ta"], ans: 1, exp: "Har bir burchakdagi mushuk qolgan 3 burchakdagi 3 ta mushukni ko‘rib turadi — jami 4 ta mushuk." },
  { id: 50, q: "Qaysi kasallik nomi italyanchadan «yomon havo» (mala aria) degan ma’noni bildiradi?", opts: ["Gripp", "Bezgak (Malyariya)", "Vabo", "Sil"], ans: 1, exp: "Qadimda odamlar bezgak botqoqlikdagi yomon havodan yuqadi deb o‘ylashgan (aslida chivin tashiydi)." }
];
window.LOGIC_QUESTIONS_BANK.push(
  { id: 51, q: "Mashhur «Titanik» kemasida 4 ta katta tutun mo‘risi (truba) bo‘lgan, lekin ulardan faqat 3 tasi ishlagan. 4-soxta mo‘ri nima uchun qurilgan?", opts: ["Zaxira sifatida", "Kema yanada ulug‘vor, qudratli va chiroyli ko‘rinishi (hamda ventilyatsiya) uchun", "Suv saqlash uchun", "Signal berish uchun"], ans: 1, exp: "O‘sha davrda 4 mo‘rili kemalar eng ishonchli hisoblangan; 4-mo‘ri asosan estetika va oshxona ventilyatsiyasi uchun xizmat qilgan." },
  { id: 52, q: "Nega Nobel mukofoti matematika fani bo‘yicha berilmaydi? (Eng keng tarqalgan tarixiy sabab)", opts: ["Nobel matematikani bilmagan", "Nobel matematikani amaliy foyda keltirmaydigan nazariy fan deb hisoblagan", "Matematiklar rad etgan", "Boshqa mukofot yetarli bo‘lgan"], ans: 1, exp: "Alfred Nobel mukofotni insoniyatga bevosita amaliy foyda keltiradigan kashfiyotlar (fizika, kimyo, tibbiyot va b.) uchun ta’sis etgan." },
  { id: 53, q: "Bir kishi 100 metrli minoradan sakradi, lekin hech qanday jarohat olmadi va tirik qoldi. Parashyut ham, arqon ham yo‘q edi. Qanday qilib?", opts: ["Suvga sakragan", "U minoraning 1-qavatidan (yoki pastki pog‘onasidan) sakragan", "Qorga tushgan", "Tush ko‘rgan"], ans: 1, exp: "Savolda u minoraning eng tepasidan sakragani aytilmagan." },
  { id: 54, q: "Qadimgi Yunonistonda Olimpiya o‘yinlari o‘tkazilayotgan paytda qanday qat’iy qoida amal qilgan?", opts: ["Savdo to‘xtatilgan", "Barcha urushlar vaqtincha to‘xtatilib, «Muqaddas sulh» (Ekexeyriya) e’lon qilingan", "Dengizga chiqish taqiqlangan", "Maktablar yopilgan"], ans: 1, exp: "Sportchilar va tomoshabinlar Olimpiyaga xavfsiz yetib borishi uchun barcha shahar-davlatlar o‘rtasida urush to‘xtatilgan." },
  { id: 55, q: "Nega klaviaturadagi harflar alifbo tartibida (ABCDEF...) emas, balki QWERTY tartibida joylashgan?", opts: ["Tezroq yozish uchun", "Eski yozuv mashinkalarida ko‘p ishlatiladigan harflar yonma-yon turib tiqilib qolmasligi uchun", "Ingliz tili qoidasiga ko‘ra", "Tasodifiy tanlangan"], ans: 1, exp: "Mexanik yozuv mashinkalarida tez yozilganda qo‘shni richaglar bir-biriga ilinib qolardi, QWERTY ularni uzoqlashtirish uchun yaratilgan." },
  { id: 56, q: "Sizda 3 litrlik va 5 litrlik ikkita bo‘sh idish bor (belgilari yo‘q). Cheksiz suvdan foydalanib, aniq 4 litr suvni qanday o‘lchaysiz?", opts: ["5 litrni ko‘z bilan kamaytirib", "5 litrni to‘ldirib 3 litrga quyib (2 l qoladi), 3 ni to‘kib 2 ni unga solib, yana 5 ni to‘ldirib 3 litrga to‘lguncha (1 l) quyib", "3 litrni ikki marta quyib", "O‘lchab bo‘lmaydi"], ans: 1, exp: "5 l idishdan 3 l idishdagi 2 l ustiga 1 l quyilganda, 5 litrlik idishda roppa-rosa 4 litr suv qoladi." },
  { id: 57, q: "Qaysi mamlakatda avtomobillar yo‘lning chap tomonidan yuradi va buning tarixiy sababi nimaga borib taqaladi?", opts: ["AQSh — avtomobil zavodlari sabab", "Buyuk Britaniya — ritsarlar o‘ng qo‘lda qilich tutib, chap tomondan yurgani uchun", "Germaniya — qonun tufayli", "Fransiya — Napoleon sabab"], ans: 1, exp: "O‘rta asrlarda otliqlar ro‘paradan kelayotgan dushmanga qarshi o‘ng qo‘li qulay bo‘lishi uchun yo‘lning chap tomonidan yurishgan." },
  { id: 58, q: "Nega qishda sovuq havoda temir buyumni ushlasangiz, xuddi o‘sha haroratdagi yog‘och buyumga qaraganda ancha sovuqroq tuyuladi?", opts: ["Temirning harorati pastroq", "Temirning issiqlik o‘tkazuvchanligi yuqori bo‘lib, qo‘ldan issiqlikni tez tortib oladi", "Yog‘och issiqlik chiqaradi", "Temir og‘irroq"], ans: 1, exp: "Ikkalasining harorati bir xil, lekin metall qo‘lingizdagi issiqlikni yog‘ochga qaraganda o‘nlab marta tezroq o‘ziga tortadi." },
  { id: 59, q: "Bir xonada 2 ta ona, 2 ta qiz va 1 ta buvi bor. Xonada eng kamida nechta ayol bor?", opts: ["5 ta", "4 ta", "3 ta", "2 ta"], ans: 2, exp: "Buvi, uning qizi (ona) va nabira (qiz) — jami 3 kishi." },
  { id: 60, q: "Qaysi mashhur geografik obyektning nomi ispanchadan «Tinch» degan ma’noni bildiradi, lekin aslida u yerda eng kuchli bo‘ronlar bo‘ladi?", opts: ["Atlantika okeani", "Tinch okeani (Fernando Magellan bergan nom)", "Hind okeani", "O‘rta yer dengizi"], ans: 1, exp: "Magellan 1520-yilda bu okeandan o‘tayotganda birorta ham bo‘ronga duch kelmagani uchun uni «Tinch» (El Mar Pacífico) deb atagan." },
  { id: 61, q: "Agar 3 ta tovuq 3 kunda 3 ta tuxum qo‘ysa, 12 ta tovuq 12 kunda nechta tuxum qo‘yadi?", opts: ["12 ta", "24 ta", "48 ta", "144 ta"], ans: 2, exp: "1 ta tovuq 3 kunda 1 ta tuxum qo‘yadi. 12 kunda 1 ta tovuq 4 ta tuxum qo‘yadi; 12 ta tovuq esa 12 × 4 = 48 ta." },
  { id: 62, q: "Nega shifokorlar va jarrohlar operatsiya xonasida oq emas, ko‘pincha yashil yoki ko‘k rangli kiyim kiyishadi?", opts: ["Kir ko‘rinmasligi uchun", "Qizil qonga uzoq qaragandan keyin ko‘z charchashini va optik illyuziyani kamaytirish uchun", "Bakteriyalarni o‘ldirishi uchun", "An’ana bo‘lgani uchun"], ans: 1, exp: "Ranglar spektrida yashil va ko‘k rang qizilning qarama-qarshisi bo‘lib, jarroh ko‘zining sezgirligini tiklaydi." },
  { id: 63, q: "Bir poyezd 1 km uzunlikda va soatiga 60 km tezlikda ketmoqda. U 1 km uzunlikdagi tunneldan to‘liq o‘tib ketishi uchun necha daqiqa kerak?", opts: ["1 daqiqa", "2 daqiqa", "1,5 daqiqa", "30 soniya"], ans: 1, exp: "Poyezdning boshi tunnelga kirganidan to oxirgi vagoni chiqquncha u 1 km (tunnel) + 1 km (o‘z uzunligi) = 2 km yuradi. 60 km/soatda bu 2 daqiqa." },
  { id: 64, q: "Qaysi hayvonning qoni qizil emas, balki ko‘k rangda bo‘ladi?", opts: ["Akula", "Sakkizoyoq (osminog)", "Kit", "Delfin"], ans: 1, exp: "Sakkizoyoq qonida kislorod tashuvchi temirli gemoglobin o‘rniga misli gemosianin moddasi bor." },
  { id: 65, q: "Nega poyezd relslari orasida har ma’lum masofada kichik bo‘shliq (tirqish) qoldiriladi?", opts: ["Temir tejash uchun", "Yozda issiqdan metall kengayganda relslar qiyshayib ketmasligi uchun", "Suv oqib ketishi uchun", "Tovush chiqarishi uchun"], ans: 1, exp: "Issiqlikdan kengayish qonuniga ko‘ra, po‘lat relslar yozda uzayadi; bo‘shliq bo‘lmasa ular bukilib qoladi." },
  { id: 66, q: "Katta qutida 3 ta kichik quti bor. Har bir kichik qutining ichida yana 3 tadan mitti quti bor. Jami nechta quti bor?", opts: ["9 ta", "12 ta", "13 ta", "10 ta"], ans: 2, exp: "1 (katta) + 3 (kichik) + 9 (mitti) = 13 ta quti." },
  { id: 67, q: "Qaysi mashhur rassom o‘z hayotligida atigi bitta kartinasini («Arldagi qizil uzumzorlar») sota olgan?", opts: ["Pablo Pikasso", "Vinsent van Gog", "Salvador Dali", "Klod Mone"], ans: 1, exp: "Vinsent van Gog hayotligida deyarli tan olinmagan, ammo vafotidan keyin asarlari dunyoning eng qimmat kartinalariga aylangan." },
  { id: 68, q: "Nega Qadimgi Misrda mushuklar muqaddas hayvon hisoblangan va ularga zarar yetkazish qattiq jazolangan?", opts: ["Chiroyli bo‘lgani uchun", "Don omborlarini kemiruvchilardan (sichqon va kalamushlardan) himoya qilgani uchun", "Faraonlarni qo‘riqlagani uchun", "Faqat saroyda yashagani uchun"], ans: 1, exp: "Misr iqtisodiyoti g‘allachilikka tayangan, mushuklar esa hosilni ocharchilik va kasalliklardan asragan." },
  { id: 69, q: "Soat 3:15 da mexanik soatning soat mili va daqiqa mili orasidagi burchak necha gradus bo‘ladi?", opts: ["0 gradus", "7,5 gradus", "15 gradus", "5 gradus"], ans: 1, exp: "3:15 da daqiqa mili 3 da (90°), soat mili esa 3 dan chorak soat oldinga (30° / 4 = 7,5°) siljigan bo‘ladi." },
  { id: 70, q: "Qaysi sayyorada bir kun (o‘z o‘qi atrofida aylanish vaqti) bir yildan (Quyosh atrofida aylanish vaqtidan) uzunroq?", opts: ["Merkuriy", "Venera", "Mars", "Saturn"], ans: 1, exp: "Venera o‘z o‘qi atrofida 243 Yer kunida, Quyosh atrofida esa 225 Yer kunida aylanib chiqadi." },
  { id: 71, q: "Nega dengizchilar qadimda uzoq safarlarda quloqlariga oltin sirg‘a taqib yurishgan?", opts: ["Boylik ko‘rsatish uchun", "Halokatga uchraganda jasadi topilsa, dafn marosimi xarajatini qoplash uchun", "Ko‘rish qobiliyatini oshirish uchun", "Shamolga qarshi"], ans: 1, exp: "Oltin sirg‘a begona qirg‘oqda halok bo‘lgan dengizchini munosib dafn etish uchun «to‘lov» vazifasini o‘tagan." },
  { id: 72, q: "Bir savdogar tovarni 70$ ga sotib olib, 80$ ga sotdi. Keyin yana 90$ ga sotib olib, 100$ ga sotdi. U jami qancha foyda ko‘rdi?", opts: ["10$", "20$", "30$", "0$"], ans: 1, exp: "1-bitimdan +10$ foyda, 2-bitimdan +10$ foyda. Jami: 20$ sof foyda." },
  { id: 73, q: "Qaysi davlat poytaxti dunyodagi eng baland (dengiz sathidan 3640 m) ma’muriy poytaxt hisoblanadi?", opts: ["Katmandu (Nepal)", "La-Pas (Boliviya)", "Kito (Ekvador)", "Bogota (Kolumbiya)"], ans: 1, exp: "Boliviyaning ma’muriy poytaxti La-Pas dengiz sathidan 3640 metr balandlikda joylashgan." },
  { id: 74, q: "Nega piyoz to‘g‘raganda odamning ko‘zidan yosh chiqadi?", opts: ["Piyoz juda achchiq bo‘lgani uchun", "Piyoz hujayralari kesilganda oltingugurtli gaz ajralib, ko‘z yoshi bilan kuchsiz sulfat kislota hosil qiladi", "Hidi o‘tkirligi uchun", "Ko‘z quruqlashgani uchun"], ans: 1, exp: "Ko‘z bu kuchsiz kislotani yuvib tashlash uchun himoya reaksiyasi sifatida ko‘p yosh ajratadi." },
  { id: 75, q: "Agar siz qog‘oz varag‘ini (qalinligi 0,1 mm) nazariy jihatdan 42 marta ikkiga buklay olsangiz, uning qalinligi nimaga yetadi?", opts: ["10 qavatli binoga", "Everest cho‘qqisiga", "Yerdan Oygacha bo‘lgan masofaga", "1 kilometrga"], ans: 2, exp: "0,1 mm × 2⁴² ≈ 439 800 km, bu Yerdan Oygacha bo‘lgan masofadan (384 400 km) ham katta." },
  { id: 76, q: "Qaysi mashhur ixtirochi o‘z ixtirosi — dinamit tufayli matbuotda «O‘lim savdogari» deb atalganidan keyin mashhur mukofotni ta’sis etgan?", opts: ["Tomas Edison", "Alfred Nobel", "Henri Ford", "Aleksandr Bell"], ans: 1, exp: "1888-yilda akasi vafot etganda gazeta adashib Alfred Nobel haqida «O‘lim savdogari o‘ldi» deb yozgan; shundan so‘ng u Nobel mukofotini vasiyat qilgan." },
  { id: 77, q: "Nega tog‘ tepasida suv 100°C da emas, balki 85–90°C da qaynaydi?", opts: ["U yerda havo sovuq", "Balandlik oshgani sari atmosfera bosimi pasayadi", "Quyoshga yaqinroq", "Suv tarkibi boshqacha"], ans: 1, exp: "Atmosfera bosimi past bo‘lganda suv molekulalari yuzadan osonroq bug‘lanadi, shuning uchun qaynash harorati pasayadi." },
  { id: 78, q: "Qaysi sonni o‘ziga qo‘shsa ham, o‘ziga ko‘paytirsa ham bir xil natija chiqadi (0 dan tashqari)?", opts: ["1", "2", "3", "4"], ans: 1, exp: "2 + 2 = 4 va 2 × 2 = 4." },
  { id: 79, q: "Nega Yaponiyada maktablarda o‘quvchilarning o‘zlari sinfxonalarni tozalashadi (farroshlar deyarli yo‘q)?", opts: ["Pul tejash uchun", "Bolalarda mehnatga hurmat, mas’uliyat va jamoaviylikni tarbiyalash uchun", "Farroshlar yetishmagani uchun", "Qonun taqiqlagani uchun"], ans: 1, exp: "«O-soji» an’anasi yoshlikdan tartib-intizom va o‘z muhitini asrash madaniyatini singdiradi." },
  { id: 80, q: "Bir oilada 7 ta qiz bor. Har bir qizning bittadan akasi bor. Oilada jami nechta bola bor?", opts: ["14 ta", "8 ta", "9 ta", "7 ta"], ans: 1, exp: "7 ta qizning hammasi uchun bitta umumiy aka bor: 7 + 1 = 8 ta bola." },
  { id: 81, q: "Qaysi mamlakatda «O‘lik dengiz» joylashgan va nega unda odam cho‘kmaydi?", opts: ["Misr — suvi sayoz", "Isroil va Iordaniya chegarasida — tuz miqdori juda yuqori (~34%) bo‘lib, suv zichligi katta", "Turkiya — issiq bo‘lgani uchun", "Gretsiya — shamol tufayli"], ans: 1, exp: "O‘ta sho‘r suvning zichligi inson tanasi zichligidan yuqori bo‘lgani uchun Arximed kuchi odamni yuzada ushlab turadi." },
  { id: 82, q: "Shaxmatda oqlar birinchi yurishda nechta har xil yurish (variant) qila oladi?", opts: ["16 ta", "20 ta", "18 ta", "24 ta"], ans: 1, exp: "8 ta piyoda 1 yoki 2 katakdan (16 ta) + 2 ta ot 2 tadan katakka (4 ta) = jami 20 ta yurish." },
  { id: 83, q: "Nega ko‘pchilik soat reklamalarida va do‘kon vitrinalarida soat millari deyarli doim 10:10 ni ko‘rsatib turadi?", opts: ["Soat ixtiro qilingan vaqt", "Millar brend logotipini to‘smaydi va «tabassum» shaklini hosil qiladi", "Mexanizm shu yerda to‘xtaydi", "Tasodif"], ans: 1, exp: "10:10 holati simmetrik, logotipni ochiq qoldiradi va psixologik jihatdan ijobiy tabassumni eslatadi." },
  { id: 84, q: "Qaysi o‘simlikning mevasi botanika nuqtayi nazaridan «rezavor meva» (yagoda) hisoblanadi, qulupnay esa yo‘q?", opts: ["Olma", "Banan va tarvuz", "O‘rik", "Yong‘oq"], ans: 1, exp: "Botanikada urug‘i ichida joylashgan yumshoq mevalar (banan, tarvuz, pomidor) rezavor meva sanaladi; qulupnayning urug‘i esa tashqarisida." },
  { id: 85, q: "Bir bog‘bon 10 ta daraxtni 5 qator qilib, har bir qatorda 4 tadan daraxt bo‘ladigan qilib ekdi. U buni qaysi geometrik shakl bo‘yicha bajardi?", opts: ["Kvadrat", "Besh qirrali yulduz shaklida", "Doira", "Uchburchak"], ans: 1, exp: "Besh qirrali yulduzning 5 ta uchi va 5 ta kesishish nuqtasiga (jami 10 nuqta) ekilsa, har bir chiziqda 4 tadan daraxt bo‘ladi." },
  { id: 86, q: "Nega chivinlar qorong‘uda ham odamni xatosiz topa oladi?", opts: ["Ko‘zi tunda yaxshi ko‘radi", "Odam nafas chiqargandagi karbonat angidrid (CO₂) va tana haroratini sezadi", "Tovushdan topadi", "Kiyim rangidan"], ans: 1, exp: "Chivinlar o‘nlab metr masofadan CO₂ gazini va yaqin masofadan tana issiqligini aniq sezadi." },
  { id: 87, q: "Qaysi mashhur matematik «Evrika!» (Topdim!) deb qichqirib hammomdan yugurib chiqqan?", opts: ["Pifagor", "Arximed", "Yevklid", "Nyuton"], ans: 1, exp: "Arximed vannaga tushganda suv sathi ko‘tarilishidan jismlarning hajmi va zichligini aniqlash qonunini kashf etgan." },
  { id: 88, q: "Bir kishi 29-fevralda tug‘ilgan. U 20 yoshga to‘lganda o‘zining tug‘ilgan kunini aniq sanasida necha marta nishonlagan bo‘ladi?", opts: ["20 marta", "5 marta", "4 marta", "10 marta"], ans: 1, exp: "29-fevral har 4 yilda bir marta (kabisa yilida) keladi: 20 / 4 = 5 marta." },
  { id: 89, q: "Nega qor oq rangda ko‘rinadi, vaholanki u shaffof muz kristallaridan iborat?", opts: ["Ichida oq bo‘yoq bor", "Millionlab muz kristallari yorug‘likning barcha ranglarini har tomonga bir xilda qaytaradi", "Havo sovuqligidan", "Quyosh nuri kamligidan"], ans: 1, exp: "Barcha spektr ranglarining birgalikda tarqalib qaytishi inson ko‘ziga oq rang bo‘lib ko‘rinadi." },
  { id: 90, q: "Qaysi qit’ada birorta ham davlat yo‘q?", opts: ["Avstraliya", "Antarktida", "Janubiy Amerika", "Okeaniya"], ans: 1, exp: "1959-yilgi Antarktida shartnomasiga ko‘ra, bu qit’a hech bir davlatga tegishli emas va faqat ilmiy maqsadlarda foydalaniladi." },
  { id: 91, q: "Agar 2 ta soatsoz 2 soatda 2 ta soatni tuzatsa, 6 ta soatsoz 6 soatda nechta soatni tuzatadi?", opts: ["6 ta", "12 ta", "18 ta", "36 ta"], ans: 2, exp: "1 ta soatsoz 2 soatda 1 ta soat tuzatadi. 6 soatda 1 ta soatsoz 3 ta soat, 6 ta soatsoz esa 6 × 3 = 18 ta soat tuzatadi." },
  { id: 92, q: "Nega samolyotlar ko‘pincha oq rangga bo‘yaladi?", opts: ["Oq bo‘yoq eng arzon", "Quyosh nurini qaytarib salonni kamroq qizitadi, yoriqlar oson ko‘rinadi va bo‘yoq yengilroq", "Radar ko‘rishi uchun", "Bulutda ko‘rinmasligi uchun"], ans: 1, exp: "Oq rang issiqlikni qaytaradi, korpusdagi shikast/oqishlarni tez aniqlashga yordam beradi va og‘irlikni kamaytiradi." },
  { id: 93, q: "Qaysi mashhur yozuvchi «Sherlok Xolms» asarining muallifi hisoblanadi?", opts: ["Agata Kristi", "Artur Konan Doyl", "Charlz Dikkens", "Edgar Allan Po"], ans: 1, exp: "Shotlandiyalik yozuvchi va shifokor ser Artur Konan Doyl 1887-yilda Sherlok Xolms obrazini yaratgan." },
  { id: 94, q: "Bir baliqning boshi 9 sm, dumi boshining uzunligi va tanasining yarmiga teng, tanasi esa boshi va dumining yig‘indisiga teng. Baliqning umumiy uzunligi qancha?", opts: ["36 sm", "54 sm", "72 sm", "45 sm"], ans: 2, exp: "Tana = 9 + Dum; Dum = 9 + Tana/2 → Dum = 27 sm, Tana = 36 sm. Jami: 9 + 36 + 27 = 72 sm." },
  { id: 95, q: "Nega Qadimgi Rim askarlari (legionerlar) maoshining bir qismi ba’zan tuz bilan to‘langan?", opts: ["Tuz o‘sha davrda juda qimmat va oziq-ovqatni saqlash uchun hayotiy zarur bo‘lgan", "Tanga yetishmagan", "Otlar uchun kerak bo‘lgan", "Diniy rasm-rusum"], ans: 0, exp: "Inglizcha «salary» (maosh) so‘zi ham lotincha «salarium» (tuz puli) so‘zidan kelib chiqqan." },
  { id: 96, q: "Qaysi kimyoviy element inson tanasida og‘irligi bo‘yicha eng katta ulushni (~65%) tashkil qiladi?", opts: ["Uglerod", "Kislorod", "Vodorod", "Kalsiy"], ans: 1, exp: "Inson tanasining katta qismi suvdan (H₂O) iborat bo‘lgani uchun og‘irlik bo‘yicha eng ko‘pi kisloroddir." },
  { id: 97, q: "Bir odam do‘konga kirib, 100$ lik qalbaki pul berib, 70$ lik mol va 30$ qaytim oldi. Sotuvchi qalbaki pulni qo‘shnisidan maydalab olgan edi, keyin qo‘shnisiga 100$ haqiqiy pul qaytardi. Sotuvchi jami qancha zarar ko‘rdi?", opts: ["200$", "100$", "130$", "170$"], ans: 1, exp: "Qo‘shni bilan hisob-kitob 0 ga teng. Sotuvchi firibgarga 70$ lik mol + 30$ qaytim = jami 100$ boy berdi." },
  { id: 98, q: "Nega dengiz suvini ichib chanqoqni qondirib bo‘lmaydi?", opts: ["Ta’mi yomon", "Buyraklar ortiqcha tuzni chiqarib tashlash uchun ichilgan suvdan ham ko‘proq suv sarflaydi", "Oshqozon hazm qilmaydi", "Sovuq bo‘lgani uchun"], ans: 1, exp: "Dengiz suvi tanani suvsizlantiradi (degidratatsiya), chunki undagi tuz konsentratsiyasi qondagidan 3 barobar yuqori." },
  { id: 99, q: "Qaysi so‘zda 3 ta «o‘» harfi yoki 3 ta bir xil unli ketma-ket emas, balki 5 ta «a» harfi qatnashgan mashhur o‘zbekcha shahar nomi bor?", opts: ["Samarqand", "Qashqadaryo", "Andijon", "Buxoro"], ans: 1, exp: "Q-a-sh-q-a-d-a-r-y-o — 3 ta «a» bor; lekin «Samarqand»da 3 ta, «Qoraqalpog‘iston»da 3 ta. (To‘g‘ri mantiqiy variant: Qashqadaryo / Samarqand ichida eng ko‘p «a» — Qashqadaryo: 3 ta)." },
  { id: 100, q: "Nega oy tutilishi faqat to‘linoy paytida, quyosh tutilishi esa faqat yangi oy paytida sodir bo‘ladi?", opts: ["Tasodif", "Oy tutilishida Yer Quyosh va Oy o‘rtasida, Quyosh tutilishida esa Oy Quyosh va Yer o‘rtasida turadi", "Oy tezligi o‘zgargani uchun", "Yer o‘qi qiyaligi sabab"], ans: 1, exp: "Astronomik joylashuvga ko‘ra, Oy Yerdan qarama-qarshi tomonda bo‘lganda to‘linoy, Quyosh tomonda bo‘lganda yangi oy bo‘ladi." }
);
window.LOGIC_QUESTIONS_BANK.push(
  { id: 101, q: "Mashhur «Mona Liza» (Jokonda) kartinasida bir qarashda sezilmaydigan qaysi detal umuman yo‘q?", opts: ["Quloqlar", "Qoshlar va kipriklar", "Bo‘yinbog‘", "Qo‘llar"], ans: 1, exp: "Uyg‘onish davri modasiga ko‘ra (yoki vaqt o‘tishi bilan restavratsiyada o‘chib ketgani sababli) Mona Lizaning qoshlari va kipriklari yo‘q." },
  { id: 102, q: "Nega qadimgi dengizchilar uzoq safarlarda kemaga ko‘p miqdorda limon va apelsin olishgan?", opts: ["Suv o‘rniga ichish uchun", "Vitamin C yetishmasligidan kelib chiqadigan singa kasalligining oldini olish uchun", "Taomga hid berish uchun", "Savdo qilish uchun"], ans: 1, exp: "Sitrus mevalar tarkibidagi C vitamini dengizchilarni halokatli singa kasalligidan saqlab qolgan." },
  { id: 103, q: "Bir shaharda 2 ta sartarosh bor: birining sochi juda chiroyli olingan, ikkinchisiniki esa pala-partish. Siz qaysi sartaroshga borganingiz ma’qul?", opts: ["Sochi chiroylisiga", "Sochi pala-partishiga", "Farqi yo‘q", "Hech qaysisiga"], ans: 1, exp: "Sartaroshlar bir-birining sochini oladi. Demak, sochi pala-partish sartarosh raqibining sochini juda chiroyli qilib olgan usta hisoblanadi." },
  { id: 104, q: "Qaysi mamlakatda dunyodagi eng uzun quruqlik chegarasi (8891 km) joylashgan?", opts: ["Rossiya va Qozog‘iston", "AQSh va Kanada", "Xitoy va Rossiya", "Argentina va Chili"], ans: 1, exp: "AQSh va Kanada o‘rtasidagi chegara (Alyaska bilan birga) 8891 km bo‘lib, dunyodagi eng uzun xalqaro chegaradir." },
  { id: 105, q: "Nega qishda deraza oynalarida chiroyli muz naqshlari hosil bo‘ladi?", opts: ["Shisha muzlagani uchun", "Xonadagi iliq suv bug‘i sovuq oynaga tegib, to‘g‘ridan-to‘g‘ri muz kristallariga (sublimatsiya) aylangani uchun", "Tashqaridagi qor yopishgani uchun", "Shamol ta’sirida"], ans: 1, exp: "Issiq havodagi namlik sovuq shisha yuzasidagi mikroskopik tirnalishlar bo‘ylab kristallanib naqsh hosil qiladi." },
  { id: 106, q: "Bir kishi 1-yanvarda tug‘ilgan, lekin tug‘ilgan kunini har doim yozda nishonlaydi. Bu qanday bo‘lishi mumkin?", opts: ["Hujjatda xato bor", "U Janubiy yarimsharda (masalan, Avstraliya yoki Argentinada) yashaydi", "Unga yoz yoqadi", "Bu imkonsiz"], ans: 1, exp: "Janubiy yarimsharda dekabr, yanvar va fevral oylari yoz fasli hisoblanadi." },
  { id: 107, q: "Qaysi hayvon umri davomida umuman suv ichmaydi va kerakli namlikni faqat o‘zi yeydigan evkalipt barglaridan oladi?", opts: ["Tuya", "Koala", "Kenguru", "Jirafa"], ans: 1, exp: "«Koala» so‘zi Avstraliya aborigenlari tilida «suv ichmaydigan» degan ma’noni bildiradi." },
  { id: 108, q: "Nega mashinalarning g‘ildirak shinalari deyarli doim qora rangda bo‘ladi?", opts: ["Kir ko‘rinmasligi uchun", "Rezina mustahkamligi va chidamliligini oshirish uchun unga uglerod (qurum) qo‘shiladi", "Qora bo‘yoq arzon", "Yo‘l bilan uyg‘unlashishi uchun"], ans: 1, exp: "Tabiiy kauchuk aslida oq rangda; unga qo‘shiladigan uglerod (technical carbon) shinaning yeyilishga va quyosh nuriga chidamliligini keskin oshiradi." },
  { id: 109, q: "Agar sizda 100 ta qizil va 100 ta ko‘k shar qorong‘u qutida aralashtirilgan bo‘lsa, kamida bitta bir xil rangli juftlik (2 ta qizil yoki 2 ta ko‘k) chiqishi kafolatlanishi uchun qutidan eng kamida nechta shar olish kerak?", opts: ["2 ta", "3 ta", "101 ta", "50 ta"], ans: 1, exp: "Dirixle prinsipi: 2 ta rang bor, demak 3 ta shar olinsa, kamida 2 tasi albatta bir xil rangda bo‘ladi." },
  { id: 110, q: "Qaysi mashhur me’moriy inshoot qurilishida birorta ham mix ishlatilmagan?", opts: ["Eyfel minorasi", "Kiji pogosti (Rossiyadagi yog‘och cherkov)", "Kolizey", "Toj Mahal"], ans: 1, exp: "Kareliyadagi mashhur Kiji yog‘och me’morchiligi majmuasi maxsus o‘yiqlar orqali bitta ham temir mixsiz qurilgan." },
  { id: 111, q: "Nega Qadimgi Yunonistonda marafon yugurishi aynan 42 km 195 metr masofaga belgilangan?", opts: ["Marafon shahridan Afinagacha bo‘lgan masofa va 1908-yilgi London Olimpiadasi qirollik lojasi masofasi sabab", "Tasodifiy raqam", "100 stadion uzunligi", "Sportchilar taklifi bilan"], ans: 0, exp: "Asl masofa ~40 km bo‘lgan, 1908-yilda Londonda start Vindzor qal’asidan qirollik lojasigacha cho‘zilib, 42 km 195 m standartga aylangan." },
  { id: 112, q: "Bir daraxtda 12 ta shox, har bir shoxda 4 ta uya, har bir uyada 7 ta tuxum bor. Bu qaysi mashhur topishmoqning obrazi?", opts: ["Soat", "Yil (12 oy, 4 hafta, 7 kun)", "Maktab jadvali", "Oila"], ans: 1, exp: "12 shox — 12 oy, 4 uya — oydagi 4 hafta, 7 tuxum — haftaning 7 kuni." },
  { id: 113, q: "Nega qahva (kofe) qovurilganda jigarrang bo‘lib qoladi, vaholanki uning xom doni qanday rangda?", opts: ["Oq", "Yashil", "Sariq", "Qizil"], ans: 1, exp: "Xom qahva donlari yashil rangda bo‘ladi; qovurish jarayonida shakarlar karamellanib, jigarrang tus va xushbo‘y hid paydo bo‘ladi." },
  { id: 114, q: "Bir kishi 30 kun ichida 30 ta olma yeyishi kerak, lekin har kuni oldingi kundan ko‘proq yoki kamroq emas — qaysi holatda u 100 ta qadam tashlab, joyidan atigi 1 metr siljishi mumkin?", opts: ["Yugurish yo‘lakchasida", "Oldinga va orqaga yurib (yoki doira bo‘ylab aylanib)", "Zinadan chiqib", "Suvda suzib"], ans: 1, exp: "Yo‘l uzunligi (masofa) 100 qadam bo‘lsa ham, boshlang‘ich nuqtaga qaytib kelinsa ko‘chish (siljish) minimal bo‘ladi." },
  { id: 115, q: "Qaysi sayyoraning halqalari eng mashhur bo‘lsa-da, Quyosh tizimidagi boshqa qaysi sayyoralarda ham halqalar mavjud?", opts: ["Faqat Saturnda bor", "Yupiter, Uran va Neptunda ham halqalar bor", "Mars va Venerada", "Faqat Uranda"], ans: 1, exp: "Barcha 4 ta gaz/muz giganti (Yupiter, Saturn, Uran, Neptun) o‘z halqa tizimiga ega, faqat Saturnniki eng yorqin." },
  { id: 116, q: "Nega kitob sahifalari raqamlanganda toq sonlar (1, 3, 5...) doim o‘ng tomonda, juft sonlar (2, 4, 6...) esa chap tomonda joylashadi?", opts: ["Bosmaxona xatosi", "1-sahifa muqova ochilganda o‘ng tomondan boshlangani uchun", "O‘qishga qulayligi uchun", "Tasodif"], ans: 1, exp: "Kitob ochilganda birinchi varaqning old yuzi (1-bet) o‘ngda, orqa yuzi (2-bet) chapda turadi va bu tartib oxirigacha saqlanadi." },
  { id: 117, q: "Bir poezd Toshkentdan Buxoroga 100 km/soat tezlikda, Buxorodan Toshkentga esa 60 km/soat tezlikda yurdi. Poezdning butun yo‘ldagi o‘rtacha tezligi qancha?", opts: ["80 km/soat", "75 km/soat", "70 km/soat", "85 km/soat"], ans: 1, exp: "O‘rtacha tezlik = 2·v₁·v₂ / (v₁ + v₂) = (2 × 100 × 60) / 160 = 12000 / 160 = 75 km/soat (80 emas!)." },
  { id: 118, q: "Nega chaqmoq chaqqanda avval yorug‘likni ko‘ramiz, keyin esa momaqaldiroq ovozini eshitamiz?", opts: ["Momaqaldiroq keyinroq boshlanadi", "Yorug‘lik tezligi (300 000 km/s) tovush tezligidan (340 m/s) qariyb million marta katta", "Bulutlar ovozni ushlab qoladi", "Ko‘z quloqdan tezroq ishlaydi"], ans: 1, exp: "Ikkalasi bir vaqtda sodir bo‘ladi, lekin yorug‘lik bir zumda yetib keladi, tovush esa har 1 kilometrni taxminan 3 soniyada bosib o‘tadi." },
  { id: 119, q: "Qaysi mamlakatda «Quyosh chiqishi mamlakati» degan nom rasmiy ramzga aylangan va nima uchun?", opts: ["Koreya", "Yaponiya — Xitoyga nisbatan eng sharqda joylashgani uchun", "Xitoy", "Tailand"], ans: 1, exp: "Yaponcha «Nihon / Nippon» so‘zma-so‘z «Quyoshning kelib chiqish joyi» degan ma’noni anglatadi." },
  { id: 120, q: "Bir kishi daryo bo‘yida turibdi, uning iti narigi qirg‘oqda. Kishi itini chaqirdi, it suvga tushmasdan va ko‘priksiz darhol egasining yoniga o‘tib keldi. Qanday qilib?", opts: ["It uchib o‘tdi", "Daryo muzlab qolgan edi", "Qayiqda o‘tdi", "Suv qurigan edi"], ans: 1, exp: "Qish fasli bo‘lib, daryo yuzasi qalin muz bilan qoplangan edi." },
  { id: 121, q: "Nega Olimpiya bayrog‘idagi 5 ta halqa aynan ko‘k, sariq, qora, yashil va qizil rangda tanlangan?", opts: ["Eng chiroyli ranglar", "Dunyodagi har bir davlat bayrog‘ida bu 5 rangdan (va oq fondan) kamida bittasi mavjud", "5 ta okean rangi", "Pyer de Kubertenning sevimli ranglari"], ans: 1, exp: "1913-yilda Pyer de Kuberten barcha mamlakatlar bayroqlaridagi ranglarni qamrab oluvchi universal ramz sifatida shu 5 rangni tanlagan." },
  { id: 122, q: "Agar 1 dan 9 gacha bo‘lgan barcha raqamlarni bir-biriga ko‘paytirsak va oxirida 0 ga ko‘paytirsak, natija necha chiqadi?", opts: ["362 880", "0", "45", "1"], ans: 1, exp: "Har qanday sonni 0 ga ko‘paytirganda natija doim 0 ga teng bo‘ladi." },
  { id: 123, q: "Qaysi mashhur olim boshiga olma tushishi natijasida butun olam tortishish qonunini o‘ylab topgani haqida rivoyat bor?", opts: ["Galileo Galiley", "Isaak Nyuton", "Nikolay Kopernik", "Albert Eynshteyn"], ans: 1, exp: "1666-yilda bog‘da olma tushishini kuzatgan Nyuton Yerga tortilish va sayyoralar harakati bir xil kuchga bo‘ysunishini anglagan." },
  { id: 124, q: "Nega qadimda qog‘oz pullar ixtiro qilingan ilk davlat Xitoy bo‘lgan?", opts: ["Qog‘oz ko‘p bo‘lgani uchun", "Og‘ir mis tangalarni uzoq masofaga tashish noqulay bo‘lgani uchun (savdogarlar tilxatlardan foydalangan)", "Oltin yetishmagani uchun", "Imperator buyrug‘i bilan"], ans: 1, exp: "Tan va Sun sulolalari davrida savdogarlar og‘ir tangalarni omborda qoldirib, evaziga qog‘oz tilxat («uchuvchi pul») bilan savdo qilishgan." },
  { id: 125, q: "Bir qutida 10 juft oq va 10 juft qora paypoq aralashib yotibdi. Qorong‘uda qaramasdan, kamida 1 juft bir xil rangli paypoq olish uchun eng kamida nechta paypoq olish kerak?", opts: ["2 ta", "3 ta", "11 ta", "21 ta"], ans: 1, exp: "Ranglar faqat 2 xil (oq va qora). 3 ta paypoq olsangiz, albatta 2 tasi bir xil rangda bo‘ladi." },
  { id: 126, q: "Qaysi kimyoviy element olmosning ham, oddiy qalam grafitining ham yagona asosiy tarkibiy qismidir?", opts: ["Kremniy", "Uglerod", "Temir", "Oltingugurt"], ans: 1, exp: "Olmos va grafit — ikkalasi ham sof uglerod (C), faqat atomlarining kristall panjarada joylashuvi har xil." },
  { id: 127, q: "Nega ko‘pchilik liftlarning ichiga katta ko‘zgu (oyna) o‘rnatiladi?", opts: ["Lift kengroq ko‘rinishi, klaustrofobiyani kamaytirish va kutish vaqti tezroq o‘tgandek tuyulishi uchun", "Faqat chiroy uchun", "Xavfsizlik kamerasi o‘rniga", "Yorug‘likni oshirish uchun"], ans: 0, exp: "Psixologik tadqiqotlar ko‘rsatishicha, odamlar ko‘zguda o‘ziga qarab turganda liftning sekinligini sezmay qolishadi." },
  { id: 128, q: "Bir shaxmat taxtasida jami nechta kichik (1×1) katak bor?", opts: ["32 ta", "64 ta", "100 ta", "48 ta"], ans: 1, exp: "Shaxmat taxtasi 8 × 8 = 64 ta katakdan iborat (32 oq va 32 qora)." },
  { id: 129, q: "Nega dengizda muz tog‘i (aysberg) ning katta qismi (taxminan 90%) suv ostida yashirinib turadi?", opts: ["Tepasi erib ketgani uchun", "Muzning zichligi (0,92 g/sm³) dengiz suvi zichligiga (1,03 g/sm³) juda yaqin bo‘lgani uchun", "Tuz tortib turgani uchun", "Shamol bosgani uchun"], ans: 1, exp: "Arximed qonuniga ko‘ra, jism zichligi suyuqlik zichligining qariyb 90% ini tashkil qilgani uchun uning 9/10 qismi suvga botib turadi." },
  { id: 130, q: "Qaysi mamlakat nomi «Ekvator» so‘zidan kelib chiqqan?", opts: ["Peru", "Ekvador", "Kolumbiya", "Braziliya"], ans: 1, exp: "Ekvador hududidan Yer ekvatori chizig‘i to‘g‘ridan-to‘g‘ri o‘tadi." },
  { id: 131, q: "Bir bog‘da 5 ta olma daraxti bor. Har bir daraxtda 5 tadan katta shox, har bir shoxda 5 tadan kichik shoxcha bor. Har bir shoxchada 1 tadan nok osilib turibdi. Jami nechta nok bor?", opts: ["125 ta", "0 ta", "25 ta", "5 ta"], ans: 1, exp: "Olma daraxtida nok o‘smaydi — 0 ta." },
  { id: 132, q: "Nega inson ko‘zi qorong‘uda ranglarni yaxshi ajrata olmaydi va hamma narsani kulrang ko‘radi?", opts: ["Ranglar tunda yo‘qoladi", "Ko‘zdagi rang ajratuvchi kolbachalar faqat yorug‘da ishlaydi, qorong‘uda esa faqat yorug‘likni sezuvchi tayoqchalar ishlaydi", "Miya uxlab qoladi", "Qorachiq kichrayadi"], ans: 1, exp: "To‘r pardadagi tayoqchalar (rods) kam yorug‘likda ishlaydi, lekin ular rangni emas, faqat oq-qora soyalarni farqlaydi." },
  { id: 133, q: "Qaysi mashhur kompozitor hayotining so‘nggi yillarida butunlay kar bo‘lib qolganiga qaramay, o‘zining eng buyuk «9-simfoniya»sini yaratgan?", opts: ["Volfgang Motsart", "Lyudvig van Betxoven", "Iogann Bax", "Pyotr Chaykovskiy"], ans: 1, exp: "Betxoven musiqani ichki eshitish qobiliyati va tebranishlar orqali his qilib yozgan." },
  { id: 134, q: "Agar 10 ta odam bir-biri bilan bir martadan qo‘l berib ko‘rishsa, jami nechta qo‘l siqishish bo‘ladi?", opts: ["100 ta", "45 ta", "90 ta", "50 ta"], ans: 1, exp: "Formula: n(n-1)/2 = 10 × 9 / 2 = 45 ta." },
  { id: 135, q: "Nega qadimgi Rim raqamlarida (I, V, X, L, C, D, M) qaysi muhim raqam umuman mavjud bo‘lmagan?", opts: ["1000", "0 (nol)", "50", "100"], ans: 1, exp: "Rim hisob tizimida nol (0) raqami bo‘lmagan; nol tushunchasi keyinchalik hind-arab raqamlari (Al-Xorazmiy asarlari) orqali Yevropaga kirib borgan." },
  { id: 136, q: "Qaysi hayvon yer yuzidagi eng tez yuguruvchi quruqlik hayvoni hisoblanadi (110–120 km/soatgacha)?", opts: ["Sher", "Gepard", "Yo‘lbars", "Antilopa"], ans: 1, exp: "Gepard 3 soniya ichida 0 dan 100 km/soat tezlikka chiqa oladi." },
  { id: 137, q: "Bir kishi 2 ta qizil va 2 ta oq tabletkadan har kuni 1 ta qizil va 1 ta oq tabletka ichishi kerak (aks holda halok bo‘ladi). Tabletkalar bir-biriga mutlaqo o‘xshash bo‘lib, qorong‘uda aralashib ketdi. U qanday qilib xatosiz ichishi mumkin?", opts: ["Tasodifiy 2 tasini ichadi", "Barcha 4 ta tabletkani teng ikkiga bo‘lib, har birining yarmini bugun, qolgan yarmini ertaga ichadi", "Yorug‘lik kutadi", "Hammasini birdan ichadi"], ans: 1, exp: "Har bir tabletkadan yarmidan ichilsa, jami 1 ta qizil (0.5 + 0.5) va 1 ta oq (0.5 + 0.5) to‘g‘ri doza hosil bo‘ladi." },
  { id: 138, q: "Nega kosmosda (vakuumda) hech qanday portlash yoki tovush eshitilmaydi?", opts: ["Kosmos juda sovuq", "Tovush to‘lqinlari tarqalishi uchun muhit (havo/gaz) kerak, vakuumda esa muhit yo‘q", "Quloq ishlamaydi", "Masofa uzoq"], ans: 1, exp: "Tovush mexanik tebranish bo‘lib, u faqat gaz, suyuqlik yoki qattiq jism orqali tarqala oladi." },
  { id: 139, q: "Qaysi davlat dunyoda eng ko‘p orollarga ega (260 000 dan ortiq)?", opts: ["Indoneziya", "Shvetsiya", "Yaponiya", "Filippin"], ans: 1, exp: "Rasmiy statistikaga ko‘ra, Shvetsiya hududida 267 570 ta orol mavjud (ko‘pchiligi kichik va odam yashamaydigan)." },
  { id: 140, q: "Bir qurt 10 metrli quduq tubidan tepaga chiqmoqchi. U kunduzi 3 metr yuqoriga ko‘tariladi, kechasi esa 2 metr pastga sirpanadi. Qurt quduqdan necha kunda chiqib ketadi?", opts: ["10 kunda", "8 kunda", "9 kunda", "7 kunda"], ans: 1, exp: "7 sutkada u 7 metrga yetadi. 8-kuni kunduzi 3 metr ko‘tarilib, 10 metrga (tashqariga) chiqib ketadi va endi sirpanmaydi." },
  { id: 141, q: "Nega qadimda «Ipak yo‘li» deb atalgan savdo yo‘li aynan shu nomni olgan?", opts: ["Yo‘lga ipak to‘shalgani uchun", "Xitoydan G‘arbga olib o‘tiladigan eng qimmatbaho va sirli tovar ipak bo‘lgani uchun", "Faqat ipak sotilgani uchun", "Samarqandda ipak ko‘p bo‘lgani uchun"], ans: 1, exp: "«Buyuk Ipak yo‘li» atamasini 1877-yilda nemis geografi Ferdinand fon Rixtgofen ilmiy muomalaga kiritgan." },
  { id: 142, q: "Qaysi sayyora «Qizil sayyora» deb ataladi va uning qizil rangiga nima sababchi?", opts: ["Venera — lava tufayli", "Mars — yuzasidagi temir oksidi (zang) changi tufayli", "Yupiter — gazlar tufayli", "Merkuriy — issiqlik tufayli"], ans: 1, exp: "Mars tuprog‘ida temir oksidi (Fe₂O₃) juda ko‘p bo‘lgani uchun u kosmosdan qizg‘ish-zarg‘aldoq ko‘rinadi." },
  { id: 143, q: "Bir kishi 500 so‘mlik qog‘oz pulni yo‘qotib qo‘ydi, keyin uni topib oldi, lekin pul 2 bo‘lakka yirtilgan edi. Bu pulning qiymati qancha?", opts: ["250 so‘m", "500 so‘m (yopishtirilsa yoki bankda almashtirilsa)", "0 so‘m", "1000 so‘m"], ans: 1, exp: "Yirtilgan banknotning barcha qismlari mavjud bo‘lsa, u o‘z qiymatini saqlab qoladi." },
  { id: 144, q: "Nega qushlar yuqori kuchlanishli elektr simlariga qo‘nganda ularni tok urmaydi?", opts: ["Patlari rezina kabi", "Ular bitta simda turgani uchun oyoqlari orasida kuchlanishlar farqi (potensial farq) hosil bo‘lmaydi", "Oyoqlari quruq", "Simlar izolyatsiyalangan"], ans: 1, exp: "Tok oqishi uchun zanjir yopilishi (yerga yoki boshqa simga tegish) kerak; bitta simda turganda tok qush tanasidan o‘tmaydi." },
  { id: 145, q: "Qaysi mashhur alloma «Al-jabr val-muqobala» asari bilan «Algebra» faniga va o‘z ismi bilan «Algoritm» atamasiga asos solgan?", opts: ["Abu Ali ibn Sino", "Muhammad ibn Muso al-Xorazmiy", "Abu Rayhon Beruniy", "Mirzo Ulug‘bek"], ans: 1, exp: "Buyuk vatandoshimiz Al-Xorazmiy nomi lotinchaga «Algorismi» tarzida o‘girilib, zamonaviy «algoritm» so‘zini keltirib chiqargan." },
  { id: 146, q: "Agar 6 ta sham yonib turgan xonada derazani ochsangiz, 2 tasi o‘chdi. Keyin derazani yopdingiz. Ertalab nechta sham qoladi?", opts: ["4 ta", "2 ta", "6 ta", "0 ta"], ans: 1, exp: "O‘chgan 2 ta sham qoladi, yonib turgan 4 tasi oxirigacha erib tugaydi." },
  { id: 147, q: "Nega samolyot uchayotganda osmonda uning ortidan uzun oq chiziq (iz) qoladi?", opts: ["Yonilg‘i oqib qoladi", "Dvigateldan chiqqan issiq suv bug‘i yuqoridagi -50°C sovuq havoda darhol muz kristallariga (bulutga) aylanadi", "Tutun chiqadi", "Havo yoriladi"], ans: 1, exp: "Bu hodisa «kondensatsiya izi» (inversiya izi) deb ataladi va aslida sun’iy bulutdir." },
  { id: 148, q: "Qaysi inson organi umri davomida bir soniya ham to‘xtamasdan, dam olmasdan ishlaydi?", opts: ["Oshqozon", "Yurak", "Jigar", "O‘pka"], ans: 1, exp: "Yurak mushagi inson tug‘ilishidan oldin urishni boshlab, umrining oxirigacha uzluksiz qon haydaydi." },
  { id: 149, q: "Bir oilada ona va bola bor. Onaning yoshi bolaning yoshidan 21 yosh katta. 6 yildan keyin ona boladan 5 marta katta bo‘ladi. Hozir bola necha yoshda?", opts: ["3 yoshda", "Hali tug‘ilmagan (-9 oy)", "1 yoshda", "2 yoshda"], ans: 1, exp: "Tenglama: (x + 21) + 6 = 5(x + 6) → x + 27 = 5x + 30 → 4x = -3 → x = -0,75 yil (ya’ni -9 oy, bola hali tug‘ilmagan!)." },
  { id: 150, q: "Nega qadimgi yunonlar va rimliklar haykallarni ko‘pincha oq marmardan yasashgan deb o‘ylaymiz, aslida ular qanday bo‘lgan?", opts: ["Faqat oq bo‘lgan", "Aslida ular yorqin ranglarga bo‘yalgan bo‘lgan, lekin asrlar davomida bo‘yoqlari o‘chib ketgan", "Oltin bilan qoplangan", "Qora rangda bo‘lgan"], ans: 1, exp: "Zamonaviy ultrabinafsha tahlillar qadimgi haykallar (polixromiya) qizil, ko‘k va oltin ranglarga bo‘yalganini isbotlagan." }
);
window.LOGIC_QUESTIONS_BANK.push(
  { id: 151, q: "Mashhur «Qizil maydon» (Moskva) nomi qaysi sababga ko‘ra shunday atalgan?", opts: ["Sovet bayrog‘i rangi sabab", "Qadimgi rus tilida «krasnaya» so‘zi «go‘zal, chiroyli» ma’nosini bildirgan", "Qizil g‘ishtdan qurilgani uchun", "Urushlar sabab"], ans: 1, exp: "«Krasnaya ploshchad» nomi XVII asrda paydo bo‘lgan va qadimgi rus tilida «Go‘zal maydon» degan ma’noni anglatgan." },
  { id: 152, q: "Nega samolyotlarda yo‘lovchilarga uchish va qo‘nish paytida deraza pardalarini (shtorkalarini) ochib qo‘yish buyuriladi?", opts: ["Manzarani ko‘rish uchun", "Favqulodda holatda ko‘z tashqaridagi yorug‘likka moslashishi va qutqaruvchilar salon ichini ko‘ra olishi uchun", "Oyna sinmasligi uchun", "Ventilyatsiya uchun"], ans: 1, exp: "Agar evakuatsiya kerak bo‘lsa, yo‘lovchilar va qutqaruvchilar tashqaridagi xavfni (yong‘in, suv) darhol ko‘ra olishi shart." },
  { id: 153, q: "Bir kishi 2 ta qizil va 2 ta ko‘k eshik oldida turibdi. Uning oldida 2 ta soqchi bor: biri doim rost, ikkinchisi doim yolg‘on gapiradi. Bitta eshik ozodlikka olib chiqadi. Bitta savol bilan to‘g‘ri eshikni qanday topish mumkin?", opts: ["«Sen rostgo‘ymisan?» deb so‘rab", "«Narigi soqchi qaysi eshikni ozodlik eshigi deb ko‘rsatgan bo‘lardi?» deb so‘rab, uning teskarisini tanlash", "«Qaysi eshik to‘g‘ri?» deb so‘rab", "1 ta savol bilan topib bo‘lmaydi"], ans: 1, exp: "Rostgo‘y yolg‘onchining yolg‘on javobini aytadi, yolg‘onchi esa rostgo‘yning to‘g‘ri javobini teskari qilib aytadi — ikkalasi ham noto‘g‘ri eshikni ko‘rsatadi." },
  { id: 154, q: "Qaysi davlatda «Choy» so‘zi emas, balki uning «Cha» (choy) va «Te» (tea) shakllari dunyo tillariga qanday tarqalgan?", opts: ["Tasodifiy", "Quruqlik (Ipak yo‘li) orqali borgan davlatlarda «Choy/Chay», dengiz orqali borganlarda esa «Tea/Te» deb atalgan", "Iqlimga qarab", "Alifboga qarab"], ans: 1, exp: "Xitoyning shimoliy (quruqlik) lahjasida «cha», janubiy dengiz portlari (Futszyan) lahjasida esa «te» deyilgan." },
  { id: 155, q: "Nega qadimgi Rimda ko‘priklar qurilganda arxitektor ko‘prik ochilishi kuni ko‘prikning ostida turishi shart bo‘lgan?", opts: ["Soya joyda turish uchun", "O‘z qurgan inshootining mustahkamligiga to‘liq javobgarligini isbotlash uchun", "Daryoni o‘lchash uchun", "Rasm-rusum bo‘lgani uchun"], ans: 1, exp: "Agar ko‘prik qulasa, birinchi bo‘lib uni sifatsiz qurgan me’mor halok bo‘lishi kerak edi." },
  { id: 156, q: "Agar siz 1000 soniga 40 ni qo‘shsangiz, yana 1000, yana 30, yana 1000, yana 20, yana 1000 va oxirida 10 ni qo‘shsangiz, necha chiqadi?", opts: ["5000", "4100", "4200", "4090"], ans: 1, exp: "Ko‘pchilik 5000 deb adashadi, lekin 4090 + 10 = 4100 chiqadi." },
  { id: 157, q: "Qaysi hayvonning tili o‘z tanasining yarmiga yaqin uzunlikda bo‘lib, o‘ljasini soniyaning mingdan bir qismida tuta oladi?", opts: ["Qurbaqa", "Xameleon (buqalamun)", "Kaltakesak", "Ilon"], ans: 1, exp: "Xameleonning tili o‘z tanasidan ham uzunroq bo‘lishi mumkin va u hasharotlarni juda katta tezlikda ilib oladi." },
  { id: 158, q: "Nega qishda yo‘llarga muz erishi uchun oddiy osh tuzi (NaCl) sepiladi?", opts: ["Tuz issiqlik chiqaradi", "Tuz suvning muzlash haroratini 0°C dan pastroqqa (-15°C gacha) tushiradi", "Tuz muzni yemiradi", "Mashinalar sirpanmasligi uchun"], ans: 1, exp: "Tuzli suv 0°C da muzlamaydi, shuning uchun mavjud muz erib suyuqlikka aylanadi." },
  { id: 159, q: "Bir shahar aholisining 5 foizi telefon raqamini ma’lumotnomaga kiritmagan. Ma’lumotnomadan tasodifiy 100 kishi tanlansa, ularning nechtasi ma’lumotnomada yo‘q?", opts: ["5 kishi", "0 kishi", "95 kishi", "10 kishi"], ans: 1, exp: "Ular ma’lumotnomadan tanlangani uchun barchasi ma’lumotnomada bor — yo‘qlari 0 kishi." },
  { id: 160, q: "Qaysi mashhur geografik kashfiyotchi aslida Hindistonga dengiz yo‘li ochmoqchi bo‘lib, adashib Amerikaga yetib borgan?", opts: ["Vasko da Gama", "Xristofor Kolumb", "Fernando Magellan", "Jeyms Kuk"], ans: 1, exp: "Kolumb 1492-yilda Amerika qirg‘oqlariga yetib borganda uni Hindiston deb o‘ylagan, shuning uchun mahalliy aholi «hindular» deb atalgan." },
  { id: 161, q: "Nega ko‘pchilik qushlar (masalan, turnalar va g‘ozlar) uzoq masofaga uchganda «V» (xanjar) shaklida saf tortib uchishadi?", opts: ["Yo‘ldan adashmaslik uchun", "Oldingi qush qanotidan hosil bo‘ladigan havo oqimi orqadagi qushlarning kuchini 20–30% gacha tejaydi", "Yirtqichlardan qo‘rqib", "Sardorni ko‘rib turish uchun"], ans: 1, exp: "Aerodinamik qonunga ko‘ra, qanot uchidan chiqadigan ko‘taruvchi havo oqimi orqadagi qushlarga uchishni osonlashtiradi." },
  { id: 162, q: "Bir kishi 10 ta olma sotib oldi. U har kuni bittadan olma yedi, lekin 10-kuni yana 1 ta olma qoldi. Bu qanday bo‘lishi mumkin?", opts: ["Bir kun yemagan", "1-kuni 1-olmani yeganda 9 ta qoladi, 9-kuni oxirida 1 ta qoladi va 10-kuni ertalab hali 1 ta olma bor bo‘ladi", "11 ta olgan", "Bittasi chirigan"], ans: 1, exp: "10-kuni olma yeyilishidan oldin stolda 1 ta olma turgan bo‘ladi." },
  { id: 163, q: "Qaysi kimyoviy modda inson miyasida «baxt gormoni» emas, balki «muvaffaqiyat va mukofot» tuyg‘usini uyg‘otuvchi neyromediator hisoblanadi?", opts: ["Adrenalin", "Dofamin", "Insulin", "Melatonin"], ans: 1, exp: "Dofamin maqsadga erishilganda va yangi narsa o‘rganilganda miyada mukofot tizimini faollashtiradi." },
  { id: 164, q: "Nega qadimgi Misr ehromlari (piramidalari) to‘rtburchak emas, aynan uchburchak yonli (piramida) shaklda qurilgan?", opts: ["Quyosh nurlarini ramziy ifodalash va og‘irlik markazi pastda bo‘lib, ming yillar qulamasligi uchun", "Tosh yetishmagani uchun", "Qum bosmasligi uchun", "Faqat dizayn"], ans: 0, exp: "Piramida — eng barqaror geometrik shakl bo‘lib, og‘ir tosh bloklarning asosiy yukini keng poydevorga teng taqsimlaydi." },
  { id: 165, q: "Agar 3 ta mushuk 3 soatda 3 ta baliq yesa, 1 ta mushuk 1 soatda nechta baliq yeydi?", opts: ["1 ta", "1/3 ta", "3 ta", "0 ta"], ans: 1, exp: "3 ta mushuk 3 soatda 3 ta baliq yeydi → 1 ta mushuk 3 soatda 1 ta baliq yeydi → 1 soatda 1/3 ta." },
  { id: 166, q: "Qaysi mashhur yozuvchi «Jinoyat va jazo» romanining muallifi?", opts: ["Lev Tolstoy", "Fyodor Dostoyevskiy", "Anton Chexov", "Ivan Turgenev"], ans: 1, exp: "Fyodor Mixaylovich Dostoyevskiy 1866-yilda «Jinoyat va jazo» romanini yozgan." },
  { id: 167, q: "Nega muzlatkich (xolodilnik) eshigini ochiq qoldirib xonani sovutib bo‘lmaydi?", opts: ["Muzlatkich buziladi", "Muzlatkich ichidan chiqargan issiqlikni orqa panjarasidan xonaga qaytarib chiqaradi (va dvigatel ham qiziydi)", "Sovuq havo pastga tushadi", "Elektr ko‘p ketadi"], ans: 1, exp: "Termodinamika qonuniga ko‘ra, muzlatkich ochiq tursa xona sovimaydi, aksincha biroz isib ketadi." },
  { id: 168, q: "Qaysi davlat poytaxti bir vaqtning o‘zida ikki qit’ada — Yevropa va Osiyoda joylashgan yagona yirik shahar (sobiq poytaxt) hisoblanadi?", opts: ["Anqara", "Istanbul", "Qohira", "Boku"], ans: 1, exp: "Istanbul Bosfor bo‘g‘ozi orqali Yevropa va Osiyo qit’alarini bog‘lab turadi." },
  { id: 169, q: "Bir odamning 6 ta qizi bor, har bir qizining 1 tadan akasi bor. Bu odamning jami nechta farzandi bor?", opts: ["12 ta", "7 ta", "8 ta", "6 ta"], ans: 1, exp: "6 ta qiz va ularning hammasi uchun 1 ta aka = 7 ta farzand." },
  { id: 170, q: "Nega yomg‘irdan keyin havoda o‘ziga xos yoqimli hid («petrikor») paydo bo‘ladi?", opts: ["Suvning o‘zi shunday hidli", "Tuproqdagi bakteriyalar ishlab chiqargan «geosmin» moddasi va o‘simlik moylari yomg‘ir tomchilari bilan havoga ko‘tariladi", "Ozon gazi tufayli", "Chang yuvilgani uchun"], ans: 1, exp: "Yomg‘ir tomchilari quruq tuproqqa urilganda mikroskopik havo pufakchalari orqali geosmin molekulalarini havoga tarqatadi." },
  { id: 171, q: "Qaysi sayyora Quyosh tizimidagi eng katta sayyora bo‘lib, uning ichiga 1300 dan ortiq Yer sig‘ishi mumkin?", opts: ["Saturn", "Yupiter", "Neptun", "Uran"], ans: 1, exp: "Yupiter Quyosh tizimidagi barcha boshqa sayyoralarning umumiy massasidan 2,5 barobar og‘irroq." },
  { id: 172, q: "Bir kishi 100 so‘mlik qog‘oz pulni 200 so‘mga sotdi. Bu qanday bo‘lishi mumkin?", opts: ["Firibgarlik qilgan", "U noyob kolleksiya (numizmatika) banknoti bo‘lgan", "Valyuta kursi o‘zgargan", "Xato hisoblagan"], ans: 1, exp: "Noyob seriyali yoki qadimiy banknotlar o‘z nominal qiymatidan ancha qimmatga sotiladi." },
  { id: 173, q: "Nega insonning barmoq izlari bir umr o‘zgarmaydi va hatto egizaklarda ham bir xil bo‘lmaydi?", opts: ["DNK har xil", "Barmoq izlari ona qornida homila rivojlanayotganda tasodifiy mexanik omillar (bosim, suyuqlik) ta’sirida shakllanadi", "Oziqlanishga bog‘liq", "Tug‘ilgandan keyin paydo bo‘ladi"], ans: 1, exp: "Bir tuxumli egizaklarning DNKsi bir xil bo‘lsa-da, bachadondagi mikro-sharoitlar turlicha bo‘lgani uchun barmoq izlari takrorlanmaydi." },
  { id: 174, q: "Qaysi mashhur kashfiyot tasodifan — Aleksandr Fleming laboratoriyada bakteriya idishini yuvmasdan ta’tilga ketganida mog‘or paydo bo‘lishi natijasida ochilgan?", opts: ["Rentgen nurlari", "Penitsillin (birinchi antibiotik)", "Vaksina", "Aspirin"], ans: 1, exp: "1928-yilda Fleming mog‘or zamburug‘i atrofidagi bakteriyalarni o‘ldirganini ko‘rib, penitsillinni kashf etgan." },
  { id: 175, q: "Agar sizda 1 ta gugurt cho‘pi bo‘lsa va xonada gaz plitasi, sham va o‘tinli pechka bo‘lsa, birinchi bo‘lib nimani yoqasiz?", opts: ["Gaz plitasini", "Gugurt cho‘pini", "Shamni", "Pechkani"], ans: 1, exp: "Avval gugurt cho‘pining o‘zini yoqish kerak." },
  { id: 176, q: "Nega dengiz tubidagi suvosti kemalarida periskop (ko‘zguli naycha) ishlatiladi?", opts: ["Suv haroratini o‘lchash uchun", "Kema suv ostida yashiringan holda suv yuzasidagi vaziyatni kuzatish uchun", "Havo olish uchun", "Signal yuborish uchun"], ans: 1, exp: "Periskop 45° burchak ostida o‘rnatilgan ko‘zgu yoki prizmalar yordamida yuqoridagi tasvirni pastga uzatadi." },
  { id: 177, q: "Qaysi mamlakatda dunyodagi eng qadimgi va hanuzgacha faoliyat yuritayotgan universitet (Al-Qaraviyyin, 859-yil) joylashgan?", opts: ["Misr", "Marokash (Fos shahri)", "Italiya", "Angliya"], ans: 1, exp: "YUNESKO va Ginnes rekordlari kitobiga ko‘ra, Marokashdagi Al-Qaraviyyin universiteti 859-yilda Fotima al-Fihriy tomonidan asos solingan." },
  { id: 178, q: "Bir bog‘bon 12 ta daraxtni 100 metrlik to‘g‘ri yo‘l bo‘ylab teng masofada (boshidan oxirigacha) ekmoqchi. Daraxtlar orasidagi masofa necha metr bo‘ladi? (11 ta oraliq)", opts: ["8,33 metr", "9,09 metr (100 / 11)", "10 metr", "12 metr"], ans: 1, exp: "12 ta daraxt orasida 12 ta emas, 11 ta oraliq bo‘ladi: 100 / 11 ≈ 9,09 metr." },
  { id: 179, q: "Nega qadimgi Rimda ko‘plab shaharlarda suv olib keluvchi ulkan ko‘prik-kanallar (akveduklar) qurilgan?", opts: ["Daryodan o‘tish uchun", "Suv nasoslarisiz, faqat tabiiy qiyalik (gravitatsiya) yordamida tog‘ buloqlaridan shaharga suv oqizish uchun", "Dushmandan himoya uchun", "Savdo yo‘li sifatida"], ans: 1, exp: "Rim muhandislari millimetrli aniqlikdagi qiyalik orqali o‘nlab kilometr masofadan toza suv keltirishgan." },
  { id: 180, q: "Qaysi hayvon «cho‘l kemasi» deb ataladi va uning o‘rkachida aslida nima saqlanadi?", opts: ["Suv", "Yog‘ (energiya va metabolik suv zaxirasi)", "Havo", "Suyak"], ans: 1, exp: "Tuyaning o‘rkachida suv emas, yog‘ to‘planadi; yog‘ parchalanganda organizm uchun energiya va suv ajralib chiqadi." },
  { id: 181, q: "Bir qatorga 3 ta to‘la stakan va 3 ta bo‘sh stakan qo‘yilgan (to‘la, to‘la, to‘la, bo‘sh, bo‘sh, bo‘sh). Faqat 1 ta stakanni qo‘lga olib, ularning ketma-ket (to‘la, bo‘sh, to‘la, bo‘sh...) bo‘lishini qanday ta’minlash mumkin?", opts: ["Mumkin emas", "2-to‘la stakanni olib, suvini 5-bo‘sh stakanga quyib, o‘zini joyiga qaytarib qo‘yish", "3-stakanni 4-o‘ringa qo‘yish", "2 ta stakanni almashtirish kerak"], ans: 1, exp: "2-stakan bo‘shaydi, 5-stakan to‘ladi — natijada: to‘la, bo‘sh, to‘la, bo‘sh, to‘la, bo‘sh." },
  { id: 182, q: "Nega inson kosmosda bir necha oy yashasa, bo‘yi 3–5 santimetrga o‘sib qoladi?", opts: ["Ko‘p uxlagani uchun", "Vaznsizlikda umurtqa pog‘onasiga bosim tushmaydi va umurtqalararo disklar kengayadi", "Suyaklar o‘sadi", "Kosmik nurlar ta’sirida"], ans: 1, exp: "Yerga qaytgach, gravitatsiya ta’sirida bo‘y yana avvalgi holatiga qaytadi." },
  { id: 183, q: "Qaysi mashhur matematik va fizik «Menga tayanch nuqtasini bering, men Yerni ag‘darib tashlayman» degan?", opts: ["Isaak Nyuton", "Arximed", "Galiley", "Paskal"], ans: 1, exp: "Arximed richag (dastak) qonunini kashf etgach, shu mashhur iborani aytgan." },
  { id: 184, q: "Agar 5 ta it 5 ta suyakni 5 daqiqada yesa, 1 ta it 1 ta suyakni necha daqiqada yeydi?", opts: ["1 daqiqada", "5 daqiqada", "25 daqiqada", "2 daqiqada"], ans: 1, exp: "Har bir it o‘z suyagini baravariga 5 daqiqada yeydi." },
  { id: 185, q: "Nega qadimda qog‘oz xatlar mumi (surguch) bilan muhrlangan?", opts: ["Chiroyli ko‘rinishi uchun", "Xat yo‘lda begona odam tomonidan ochilmaganini va haqiqiyligini kafolatlash uchun", "Suv o‘tmasligi uchun", "Yelim bo‘lmagani uchun"], ans: 1, exp: "Muhrni sindirmasdan xatni ochib bo‘lmas edi, bu maxfiylikni ta’minlagan." },
  { id: 186, q: "Qaysi qit’a ham Shimoliy, ham Janubiy, ham Sharqiy, ham G‘arbiy yarimsharlarda joylashgan yagona qit’adir?", opts: ["Osiyo", "Afrika", "Janubiy Amerika", "Yevropa"], ans: 1, exp: "Afrikadan ham Ekvator, ham Bosh (Grinvich) meridiani kesib o‘tadi." },
  { id: 187, q: "Bir kishi 12 ta qo‘y sotib oldi. 7 tasidan tashqari hammasi qochib ketdi. Unda nechta qo‘y qoldi?", opts: ["5 ta", "7 ta", "12 ta", "0 ta"], ans: 1, exp: "«7 tasidan tashqari hammasi» degani — aynan 7 tasi qolganini bildiradi." },
  { id: 188, q: "Nega o‘rmonda yong‘in chiqqanda ba’zan o‘t o‘chiruvchilar olovga qarshi boshqa kichik olov yoqishadi?", opts: ["Yorug‘lik uchun", "Katta yong‘in yetib keladigan yo‘ldagi quruq o‘t-o‘lanlarni oldindan yoqib yuborib, olovni yoqilg‘isiz qoldirish uchun", "Shamolni burish uchun", "Hayvonlarni haydash uchun"], ans: 1, exp: "Bu usul «qarshi olov» (backfire) deyiladi: yonadigan narsa qolmagach, asosiy yong‘in o‘z-o‘zidan to‘xtaydi." },
  { id: 189, q: "Qaysi kimyoviy element koinotda eng ko‘p tarqalgan (~75%) element hisoblanadi?", opts: ["Kislorod", "Vodorod", "Uglerod", "Azot"], ans: 1, exp: "Yulduzlar va galaktikalarning asosiy qismi vodoroddan tashkil topgan." },
  { id: 190, q: "Bir odam 3 kun ketma-ket uxlamasdan yurdi, lekin 4-kuni o‘zini juda tetik his qildi. Qanday qilib?", opts: ["Kofe ichgan", "U kunduzi uxlamagan, kechasi uxlagan", "Dori ichgan", "Bu imkonsiz"], ans: 1, exp: "Savolda «3 kun» deyilgan, kechasi uxlagani inkor etilmagan." },
  { id: 191, q: "Nega Qadimgi Yunonistonda teatr aktyorlari katta niqoblar kiyib rol o‘ynashgan?", opts: ["Yuzini yashirish uchun", "Ulkan ochiq amfiteatrda uzoq qatorlardagi tomoshabinlar qahramon hissiyotini ko‘rishi va ovozi kuchayishi uchun", "Diniy taqiq sabab", "Sovuqdan saqlanish uchun"], ans: 1, exp: "Niqoblarning og‘iz qismi karnay (rupor) shaklida yasalib, aktyor ovozini uzoqqa yetkazgan." },
  { id: 192, q: "Qaysi mashhur ixtirochi telefonni ixtiro qilgani bilan tanilgan?", opts: ["Tomas Edison", "Aleksandr Greyam Bell", "Guglielmo Markoni", "Nikola Tesla"], ans: 1, exp: "Aleksandr Bell 1876-yilda birinchi telefon apparati uchun patent olgan." },
  { id: 193, q: "Agar 100 ta gugurt cho‘pidan 10 tasini olsangiz, sizda nechta gugurt cho‘pi bo‘ladi?", opts: ["90 ta", "10 ta", "100 ta", "110 ta"], ans: 1, exp: "Siz 10 tasini oldingiz, demak qo‘lingizda 10 ta bor." },
  { id: 194, q: "Nega dengizda kemalar tezligi «kilometr/soat» emas, balki «uzel» (tugun) bilan o‘lchanadi?", opts: ["Qadimda kemadan suvga tugunlar tugilgan arqon tashlanib, ma’lum vaqtda nechta tugun o‘tgani sanalgan", "Dengizchilar siri", "Shamol tezligiga bog‘liq", "Xarita o‘lchovi"], ans: 0, exp: "1 uzel = 1 dengiz mili/soat (1,852 km/soat)." },
  { id: 195, q: "Qaysi hayvon yer yuzidagi eng katta hayvon (hatto dinozavrlardan ham katta) hisoblanadi?", opts: ["Afrika fili", "Ko‘k kit", "Akula", "Jirafa"], ans: 1, exp: "Ko‘k kitning uzunligi 30 metrgacha, vazni esa 150–180 tonnagacha yetadi." },
  { id: 196, q: "Bir soatning narxi 100$ va yana yarim soatning narxiga teng. Soat qancha turadi?", opts: ["150$", "200$", "125$", "250$"], ans: 1, exp: "Yarim soat 100$ bo‘lsa, butun soat 200$ bo‘ladi." },
  { id: 197, q: "Nega qishda qushlar patlarini hurpaytirib (shishirib) o‘tirishadi?", opts: ["Kattaroq ko‘rinish uchun", "Patlar orasida ko‘proq havo qatlami hosil qilib, tana issiqligini saqlab qolish uchun", "Yomg‘irdan saqlanish uchun", "Qo‘rqqanidan"], ans: 1, exp: "Havo issiqlikni yomon o‘tkazadi, shuning uchun patlar orasidagi havo qatlami tabiiy issiq kurtka vazifasini o‘taydi." },
  { id: 198, q: "Qaysi mamlakatda «Bepul ta’lim» emas, balki dunyodagi eng mashhur «Nobel tinchlik mukofoti» topshiriladi? (Qolgan 5 ta Nobel Stokgolmda topshiriladi)", opts: ["Shvetsiya", "Norvegiya (Oslo shahrida)", "Shveysariya", "Daniya"], ans: 1, exp: "Alfred Nobel vasiyatiga ko‘ra, faqat Tinchlik mukofoti Norvegiya poytaxti Osloda topshiriladi." },
  { id: 199, q: "Bir kishi 1000 metr balandlikdan sakradi va hech qayeri shikastlanmasdan yerga tushdi. Uning parashyuti yo‘q edi. Qanday qilib?", opts: ["Suvga tushgan", "U hali uchmagan, yerda turgan samolyotdan sakragan (yoki samolyot 1000 m balandlikdagi tog‘ aeroportida turgan)", "Daraxtga ilingan", "Qorga tushgan"], ans: 1, exp: "Dengiz sathidan 1000 m balandlikdagi aerodromda yerda turgan samolyotdan sakrash xavfsiz." },
  { id: 200, q: "Qaysi so‘zda 1 ta ham unli harf yo‘q, lekin u o‘zbek tilida to‘liq ma’noli so‘z emas; ammo dunyoda eng ko‘p tarqalgan xalqaro yordam signali (SOS) nimani anglatadi?", opts: ["«Save Our Souls» (Jonimizni qutqaring)", "Hech qanday qisqartma emas — Morze alifbosida uzatish va eslab qolish eng oson bo‘lgan signal (··· --- ···)", "«Stop Our Ship»", "«Send Our Support»"], ans: 1, exp: "SOS aslida hech qanday so‘zlarning qisqartmasi emas; u Morze kodida 3 nuqta, 3 tire, 3 nuqta tarzida xatosiz va tez uzatilishi uchun tanlangan." }
);
window.LOGIC_QUESTIONS_BANK.push(
  { id: 51, q: "Mashhur «Titanik» kemasida 4 ta katta tutun mo‘risi (truba) bo‘lgan, lekin ulardan faqat 3 tasi ishlagan. 4-soxta mo‘ri nima uchun qurilgan?", opts: ["Zaxira sifatida", "Kema yanada ulug‘vor, qudratli va chiroyli ko‘rinishi (hamda ventilyatsiya) uchun", "Suv saqlash uchun", "Signal berish uchun"], ans: 1, exp: "O‘sha davrda 4 mo‘rili kemalar eng ishonchli hisoblangan; 4-mo‘ri asosan estetika va oshxona ventilyatsiyasi uchun xizmat qilgan." },
  { id: 52, q: "Nega Nobel mukofoti matematika fani bo‘yicha berilmaydi? (Eng keng tarqalgan tarixiy sabab)", opts: ["Nobel matematikani bilmagan", "Nobel matematikani amaliy foyda keltirmaydigan nazariy fan deb hisoblagan", "Matematiklar rad etgan", "Boshqa mukofot yetarli bo‘lgan"], ans: 1, exp: "Alfred Nobel mukofotni insoniyatga bevosita amaliy foyda keltiradigan kashfiyotlar (fizika, kimyo, tibbiyot va b.) uchun ta’sis etgan." },
  { id: 53, q: "Bir kishi 100 metrli minoradan sakradi, lekin hech qanday jarohat olmadi va tirik qoldi. Parashyut ham, arqon ham yo‘q edi. Qanday qilib?", opts: ["Suvga sakragan", "U minoraning 1-qavatidan (yoki pastki pog‘onasidan) sakragan", "Qorga tushgan", "Tush ko‘rgan"], ans: 1, exp: "Savolda u minoraning eng tepasidan sakragani aytilmagan." },
  { id: 54, q: "Qadimgi Yunonistonda Olimpiya o‘yinlari o‘tkazilayotgan paytda qanday qat’iy qoida amal qilgan?", opts: ["Savdo to‘xtatilgan", "Barcha urushlar vaqtincha to‘xtatilib, «Muqaddas sulh» (Ekexeyriya) e’lon qilingan", "Dengizga chiqish taqiqlangan", "Maktablar yopilgan"], ans: 1, exp: "Sportchilar va tomoshabinlar Olimpiyaga xavfsiz yetib borishi uchun barcha shahar-davlatlar o‘rtasida urush to‘xtatilgan." },
  { id: 55, q: "Nega klaviaturadagi harflar alifbo tartibida (ABCDEF...) emas, balki QWERTY tartibida joylashgan?", opts: ["Tezroq yozish uchun", "Eski yozuv mashinkalarida ko‘p ishlatiladigan harflar yonma-yon turib tiqilib qolmasligi uchun", "Ingliz tili qoidasiga ko‘ra", "Tasodifiy tanlangan"], ans: 1, exp: "Mexanik yozuv mashinkalarida tez yozilganda qo‘shni richaglar bir-biriga ilinib qolardi, QWERTY ularni uzoqlashtirish uchun yaratilgan." },
  { id: 56, q: "Sizda 3 litrlik va 5 litrlik ikkita bo‘sh idish bor (belgilari yo‘q). Cheksiz suvdan foydalanib, aniq 4 litr suvni qanday o‘lchaysiz?", opts: ["5 litrni ko‘z bilan kamaytirib", "5 litrni to‘ldirib 3 litrga quyib (2 l qoladi), 3 ni to‘kib 2 ni unga solib, yana 5 ni to‘ldirib 3 litrga to‘lguncha (1 l) quyib", "3 litrni ikki marta quyib", "O‘lchab bo‘lmaydi"], ans: 1, exp: "5 l idishdan 3 l idishdagi 2 l ustiga 1 l quyilganda, 5 litrlik idishda roppa-rosa 4 litr suv qoladi." },
  { id: 57, q: "Qaysi mamlakatda avtomobillar yo‘lning chap tomonidan yuradi va buning tarixiy sababi nimaga borib taqaladi?", opts: ["AQSh — avtomobil zavodlari sabab", "Buyuk Britaniya — ritsarlar o‘ng qo‘lda qilich tutib, chap tomondan yurgani uchun", "Germaniya — qonun tufayli", "Fransiya — Napoleon sabab"], ans: 1, exp: "O‘rta asrlarda otliqlar ro‘paradan kelayotgan dushmanga qarshi o‘ng qo‘li qulay bo‘lishi uchun yo‘lning chap tomonidan yurishgan." },
  { id: 58, q: "Nega qishda sovuq havoda temir buyumni ushlasangiz, xuddi o‘sha haroratdagi yog‘och buyumga qaraganda ancha sovuqroq tuyuladi?", opts: ["Temirning harorati pastroq", "Temirning issiqlik o‘tkazuvchanligi yuqori bo‘lib, qo‘ldan issiqlikni tez tortib oladi", "Yog‘och issiqlik chiqaradi", "Temir og‘irroq"], ans: 1, exp: "Ikkalasining harorati bir xil, lekin metall qo‘lingizdagi issiqlikni yog‘ochga qaraganda o‘nlab marta tezroq o‘ziga tortadi." },
  { id: 59, q: "Bir xonada 2 ta ona, 2 ta qiz va 1 ta buvi bor. Xonada eng kamida nechta ayol bor?", opts: ["5 ta", "4 ta", "3 ta", "2 ta"], ans: 2, exp: "Buvi, uning qizi (ona) va nabira (qiz) — jami 3 kishi." },
  { id: 60, q: "Qaysi mashhur geografik obyektning nomi ispanchadan «Tinch» degan ma’noni bildiradi, lekin aslida u yerda eng kuchli bo‘ronlar bo‘ladi?", opts: ["Atlantika okeani", "Tinch okeani (Fernando Magellan bergan nom)", "Hind okeani", "O‘rta yer dengizi"], ans: 1, exp: "Magellan 1520-yilda bu okeandan o‘tayotganda birorta ham bo‘ronga duch kelmagani uchun uni «Tinch» (El Mar Pacífico) deb atagan." },
  { id: 61, q: "Agar 3 ta tovuq 3 kunda 3 ta tuxum qo‘ysa, 12 ta tovuq 12 kunda nechta tuxum qo‘yadi?", opts: ["12 ta", "24 ta", "48 ta", "144 ta"], ans: 2, exp: "1 ta tovuq 3 kunda 1 ta tuxum qo‘yadi. 12 kunda 1 ta tovuq 4 ta tuxum qo‘yadi; 12 ta tovuq esa 12 × 4 = 48 ta." },
  { id: 62, q: "Nega shifokorlar va jarrohlar operatsiya xonasida oq emas, ko‘pincha yashil yoki ko‘k rangli kiyim kiyishadi?", opts: ["Kir ko‘rinmasligi uchun", "Qizil qonga uzoq qaragandan keyin ko‘z charchashini va optik illyuziyani kamaytirish uchun", "Bakteriyalarni o‘ldirishi uchun", "An’ana bo‘lgani uchun"], ans: 1, exp: "Ranglar spektrida yashil va ko‘k rang qizilning qarama-qarshisi bo‘lib, jarroh ko‘zining sezgirligini tiklaydi." },
  { id: 63, q: "Bir poyezd 1 km uzunlikda va soatiga 60 km tezlikda ketmoqda. U 1 km uzunlikdagi tunneldan to‘liq o‘tib ketishi uchun necha daqiqa kerak?", opts: ["1 daqiqa", "2 daqiqa", "1,5 daqiqa", "30 soniya"], ans: 1, exp: "Poyezdning boshi tunnelga kirganidan to oxirgi vagoni chiqquncha u 1 km (tunnel) + 1 km (o‘z uzunligi) = 2 km yuradi. 60 km/soatda bu 2 daqiqa." },
  { id: 64, q: "Qaysi hayvonning qoni qizil emas, balki ko‘k rangda bo‘ladi?", opts: ["Akula", "Sakkizoyoq (osminog)", "Kit", "Delfin"], ans: 1, exp: "Sakkizoyoq qonida kislorod tashuvchi temirli gemoglobin o‘rniga misli gemosianin moddasi bor." },
  { id: 65, q: "Nega poyezd relslari orasida har ma’lum masofada kichik bo‘shliq (tirqish) qoldiriladi?", opts: ["Temir tejash uchun", "Yozda issiqdan metall kengayganda relslar qiyshayib ketmasligi uchun", "Suv oqib ketishi uchun", "Tovush chiqarishi uchun"], ans: 1, exp: "Issiqlikdan kengayish qonuniga ko‘ra, po‘lat relslar yozda uzayadi; bo‘shliq bo‘lmasa ular bukilib qoladi." },
  { id: 66, q: "Katta qutida 3 ta kichik quti bor. Har bir kichik qutining ichida yana 3 tadan mitti quti bor. Jami nechta quti bor?", opts: ["9 ta", "12 ta", "13 ta", "10 ta"], ans: 2, exp: "1 (katta) + 3 (kichik) + 9 (mitti) = 13 ta quti." },
  { id: 67, q: "Qaysi mashhur rassom o‘z hayotligida atigi bitta kartinasini («Arldagi qizil uzumzorlar») sota olgan?", opts: ["Pablo Pikasso", "Vinsent van Gog", "Salvador Dali", "Klod Mone"], ans: 1, exp: "Vinsent van Gog hayotligida deyarli tan olinmagan, ammo vafotidan keyin asarlari dunyoning eng qimmat kartinalariga aylangan." },
  { id: 68, q: "Nega Qadimgi Misrda mushuklar muqaddas hayvon hisoblangan va ularga zarar yetkazish qattiq jazolangan?", opts: ["Chiroyli bo‘lgani uchun", "Don omborlarini kemiruvchilardan (sichqon va kalamushlardan) himoya qilgani uchun", "Faraonlarni qo‘riqlagani uchun", "Faqat saroyda yashagani uchun"], ans: 1, exp: "Misr iqtisodiyoti g‘allachilikka tayangan, mushuklar esa hosilni ocharchilik va kasalliklardan asragan." },
  { id: 69, q: "Soat 3:15 da mexanik soatning soat mili va daqiqa mili orasidagi burchak necha gradus bo‘ladi?", opts: ["0 gradus", "7,5 gradus", "15 gradus", "5 gradus"], ans: 1, exp: "3:15 da daqiqa mili 3 da (90°), soat mili esa 3 dan chorak soat oldinga (30° / 4 = 7,5°) siljigan bo‘ladi." },
  { id: 70, q: "Qaysi sayyorada bir kun (o‘z o‘qi atrofida aylanish vaqti) bir yildan (Quyosh atrofida aylanish vaqtidan) uzunroq?", opts: ["Merkuriy", "Venera", "Mars", "Saturn"], ans: 1, exp: "Venera o‘z o‘qi atrofida 243 Yer kunida, Quyosh atrofida esa 225 Yer kunida aylanib chiqadi." },
  { id: 71, q: "Nega dengizchilar qadimda uzoq safarlarda quloqlariga oltin sirg‘a taqib yurishgan?", opts: ["Boylik ko‘rsatish uchun", "Halokatga uchraganda jasadi topilsa, dafn marosimi xarajatini qoplash uchun", "Ko‘rish qobiliyatini oshirish uchun", "Shamolga qarshi"], ans: 1, exp: "Oltin sirg‘a begona qirg‘oqda halok bo‘lgan dengizchini munosib dafn etish uchun «to‘lov» vazifasini o‘tagan." },
  { id: 72, q: "Bir savdogar tovarni 70$ ga sotib olib, 80$ ga sotdi. Keyin yana 90$ ga sotib olib, 100$ ga sotdi. U jami qancha foyda ko‘rdi?", opts: ["10$", "20$", "30$", "0$"], ans: 1, exp: "1-bitimdan +10$ foyda, 2-bitimdan +10$ foyda. Jami: 20$ sof foyda." },
  { id: 73, q: "Qaysi davlat poytaxti dunyodagi eng baland (dengiz sathidan 3640 m) ma’muriy poytaxt hisoblanadi?", opts: ["Katmandu (Nepal)", "La-Pas (Boliviya)", "Kito (Ekvador)", "Bogota (Kolumbiya)"], ans: 1, exp: "Boliviyaning ma’muriy poytaxti La-Pas dengiz sathidan 3640 metr balandlikda joylashgan." },
  { id: 74, q: "Nega piyoz to‘g‘raganda odamning ko‘zidan yosh chiqadi?", opts: ["Piyoz juda achchiq bo‘lgani uchun", "Piyoz hujayralari kesilganda oltingugurtli gaz ajralib, ko‘z yoshi bilan kuchsiz sulfat kislota hosil qiladi", "Hidi o‘tkirligi uchun", "Ko‘z quruqlashgani uchun"], ans: 1, exp: "Ko‘z bu kuchsiz kislotani yuvib tashlash uchun himoya reaksiyasi sifatida ko‘p yosh ajratadi." },
  { id: 75, q: "Agar siz qog‘oz varag‘ini (qalinligi 0,1 mm) nazariy jihatdan 42 marta ikkiga buklay olsangiz, uning qalinligi nimaga yetadi?", opts: ["10 qavatli binoga", "Everest cho‘qqisiga", "Yerdan Oygacha bo‘lgan masofaga", "1 kilometrga"], ans: 2, exp: "0,1 mm × 2⁴² ≈ 439 800 km, bu Yerdan Oygacha bo‘lgan masofadan (384 400 km) ham katta." },
  { id: 76, q: "Qaysi mashhur ixtirochi o‘z ixtirosi — dinamit tufayli matbuotda «O‘lim savdogari» deb atalganidan keyin mashhur mukofotni ta’sis etgan?", opts: ["Tomas Edison", "Alfred Nobel", "Henri Ford", "Aleksandr Bell"], ans: 1, exp: "1888-yilda akasi vafot etganda gazeta adashib Alfred Nobel haqida «O‘lim savdogari o‘ldi» deb yozgan; shundan so‘ng u Nobel mukofotini vasiyat qilgan." },
  { id: 77, q: "Nega tog‘ tepasida suv 100°C da emas, balki 85–90°C da qaynaydi?", opts: ["U yerda havo sovuq", "Balandlik oshgani sari atmosfera bosimi pasayadi", "Quyoshga yaqinroq", "Suv tarkibi boshqacha"], ans: 1, exp: "Atmosfera bosimi past bo‘lganda suv molekulalari yuzadan osonroq bug‘lanadi, shuning uchun qaynash harorati pasayadi." },
  { id: 78, q: "Qaysi sonni o‘ziga qo‘shsa ham, o‘ziga ko‘paytirsa ham bir xil natija chiqadi (0 dan tashqari)?", opts: ["1", "2", "3", "4"], ans: 1, exp: "2 + 2 = 4 va 2 × 2 = 4." },
  { id: 79, q: "Nega Yaponiyada maktablarda o‘quvchilarning o‘zlari sinfxonalarni tozalashadi (farroshlar deyarli yo‘q)?", opts: ["Pul tejash uchun", "Bolalarda mehnatga hurmat, mas’uliyat va jamoaviylikni tarbiyalash uchun", "Farroshlar yetishmagani uchun", "Qonun taqiqlagani uchun"], ans: 1, exp: "«O-soji» an’anasi yoshlikdan tartib-intizom va o‘z muhitini asrash madaniyatini singdiradi." },
  { id: 80, q: "Bir oilada 7 ta qiz bor. Har bir qizning bittadan akasi bor. Oilada jami nechta bola bor?", opts: ["14 ta", "8 ta", "9 ta", "7 ta"], ans: 1, exp: "7 ta qizning hammasi uchun bitta umumiy aka bor: 7 + 1 = 8 ta bola." },
  { id: 81, q: "Qaysi mamlakatda «O‘lik dengiz» joylashgan va nega unda odam cho‘kmaydi?", opts: ["Misr — suvi sayoz", "Isroil va Iordaniya chegarasida — tuz miqdori juda yuqori (~34%) bo‘lib, suv zichligi katta", "Turkiya — issiq bo‘lgani uchun", "Gretsiya — shamol tufayli"], ans: 1, exp: "O‘ta sho‘r suvning zichligi inson tanasi zichligidan yuqori bo‘lgani uchun Arximed kuchi odamni yuzada ushlab turadi." },
  { id: 82, q: "Shaxmatda oqlar birinchi yurishda nechta har xil yurish (variant) qila oladi?", opts: ["16 ta", "20 ta", "18 ta", "24 ta"], ans: 1, exp: "8 ta piyoda 1 yoki 2 katakdan (16 ta) + 2 ta ot 2 tadan katakka (4 ta) = jami 20 ta yurish." },
  { id: 83, q: "Nega ko‘pchilik soat reklamalarida va do‘kon vitrinalarida soat millari deyarli doim 10:10 ni ko‘rsatib turadi?", opts: ["Soat ixtiro qilingan vaqt", "Millar brend logotipini to‘smaydi va «tabassum» shaklini hosil qiladi", "Mexanizm shu yerda to‘xtaydi", "Tasodif"], ans: 1, exp: "10:10 holati simmetrik, logotipni ochiq qoldiradi va psixologik jihatdan ijobiy tabassumni eslatadi." },
  { id: 84, q: "Qaysi o‘simlikning mevasi botanika nuqtayi nazaridan «rezavor meva» (yagoda) hisoblanadi, qulupnay esa yo‘q?", opts: ["Olma", "Banan va tarvuz", "O‘rik", "Yong‘oq"], ans: 1, exp: "Botanikada urug‘i ichida joylashgan yumshoq mevalar (banan, tarvuz, pomidor) rezavor meva sanaladi; qulupnayning urug‘i esa tashqarisida." },
  { id: 85, q: "Bir bog‘bon 10 ta daraxtni 5 qator qilib, har bir qatorda 4 tadan daraxt bo‘ladigan qilib ekdi. U buni qaysi geometrik shakl bo‘yicha bajardi?", opts: ["Kvadrat", "Besh qirrali yulduz shaklida", "Doira", "Uchburchak"], ans: 1, exp: "Besh qirrali yulduzning 5 ta uchi va 5 ta kesishish nuqtasiga (jami 10 nuqta) ekilsa, har bir chiziqda 4 tadan daraxt bo‘ladi." },
  { id: 86, q: "Nega chivinlar qorong‘uda ham odamni xatosiz topa oladi?", opts: ["Ko‘zi tunda yaxshi ko‘radi", "Odam nafas chiqargandagi karbonat angidrid (CO₂) va tana haroratini sezadi", "Tovushdan topadi", "Kiyim rangidan"], ans: 1, exp: "Chivinlar o‘nlab metr masofadan CO₂ gazini va yaqin masofadan tana issiqligini aniq sezadi." },
  { id: 87, q: "Qaysi mashhur matematik «Evrika!» (Topdim!) deb qichqirib hammomdan yugurib chiqqan?", opts: ["Pifagor", "Arximed", "Yevklid", "Nyuton"], ans: 1, exp: "Arximed vannaga tushganda suv sathi ko‘tarilishidan jismlarning hajmi va zichligini aniqlash qonunini kashf etgan." },
  { id: 88, q: "Bir kishi 29-fevralda tug‘ilgan. U 20 yoshga to‘lganda o‘zining tug‘ilgan kunini aniq sanasida necha marta nishonlagan bo‘ladi?", opts: ["20 marta", "5 marta", "4 marta", "10 marta"], ans: 1, exp: "29-fevral har 4 yilda bir marta (kabisa yilida) keladi: 20 / 4 = 5 marta." },
  { id: 89, q: "Nega qor oq rangda ko‘rinadi, vaholanki u shaffof muz kristallaridan iborat?", opts: ["Ichida oq bo‘yoq bor", "Millionlab muz kristallari yorug‘likning barcha ranglarini har tomonga bir xilda qaytaradi", "Havo sovuqligidan", "Quyosh nuri kamligidan"], ans: 1, exp: "Barcha spektr ranglarining birgalikda tarqalib qaytishi inson ko‘ziga oq rang bo‘lib ko‘rinadi." },
  { id: 90, q: "Qaysi qit’ada birorta ham davlat yo‘q?", opts: ["Avstraliya", "Antarktida", "Janubiy Amerika", "Okeaniya"], ans: 1, exp: "1959-yilgi Antarktida shartnomasiga ko‘ra, bu qit’a hech bir davlatga tegishli emas va faqat ilmiy maqsadlarda foydalaniladi." },
  { id: 91, q: "Agar 2 ta soatsoz 2 soatda 2 ta soatni tuzatsa, 6 ta soatsoz 6 soatda nechta soatni tuzatadi?", opts: ["6 ta", "12 ta", "18 ta", "36 ta"], ans: 2, exp: "1 ta soatsoz 2 soatda 1 ta soat tuzatadi. 6 soatda 1 ta soatsoz 3 ta soat, 6 ta soatsoz esa 6 × 3 = 18 ta soat tuzatadi." },
  { id: 92, q: "Nega samolyotlar ko‘pincha oq rangga bo‘yaladi?", opts: ["Oq bo‘yoq eng arzon", "Quyosh nurini qaytarib salonni kamroq qizitadi, yoriqlar oson ko‘rinadi va bo‘yoq yengilroq", "Radar ko‘rishi uchun", "Bulutda ko‘rinmasligi uchun"], ans: 1, exp: "Oq rang issiqlikni qaytaradi, korpusdagi shikast/oqishlarni tez aniqlashga yordam beradi va og‘irlikni kamaytiradi." },
  { id: 93, q: "Qaysi mashhur yozuvchi «Sherlok Xolms» asarining muallifi hisoblanadi?", opts: ["Agata Kristi", "Artur Konan Doyl", "Charlz Dikkens", "Edgar Allan Po"], ans: 1, exp: "Shotlandiyalik yozuvchi va shifokor ser Artur Konan Doyl 1887-yilda Sherlok Xolms obrazini yaratgan." },
  { id: 94, q: "Bir baliqning boshi 9 sm, dumi boshining uzunligi va tanasining yarmiga teng, tanasi esa boshi va dumining yig‘indisiga teng. Baliqning umumiy uzunligi qancha?", opts: ["36 sm", "54 sm", "72 sm", "45 sm"], ans: 2, exp: "Tana = 9 + Dum; Dum = 9 + Tana/2 → Dum = 27 sm, Tana = 36 sm. Jami: 9 + 36 + 27 = 72 sm." },
  { id: 95, q: "Nega Qadimgi Rim askarlari (legionerlar) maoshining bir qismi ba’zan tuz bilan to‘langan?", opts: ["Tuz o‘sha davrda juda qimmat va oziq-ovqatni saqlash uchun hayotiy zarur bo‘lgan", "Tanga yetishmagan", "Otlar uchun kerak bo‘lgan", "Diniy rasm-rusum"], ans: 0, exp: "Inglizcha «salary» (maosh) so‘zi ham lotincha «salarium» (tuz puli) so‘zidan kelib chiqqan." },
  { id: 96, q: "Qaysi kimyoviy element inson tanasida og‘irligi bo‘yicha eng katta ulushni (~65%) tashkil qiladi?", opts: ["Uglerod", "Kislorod", "Vodorod", "Kalsiy"], ans: 1, exp: "Inson tanasining katta qismi suvdan (H₂O) iborat bo‘lgani uchun og‘irlik bo‘yicha eng ko‘pi kisloroddir." },
  { id: 97, q: "Bir odam do‘konga kirib, 100$ lik qalbaki pul berib, 70$ lik mol va 30$ qaytim oldi. Sotuvchi qalbaki pulni qo‘shnisidan maydalab olgan edi, keyin qo‘shnisiga 100$ haqiqiy pul qaytardi. Sotuvchi jami qancha zarar ko‘rdi?", opts: ["200$", "100$", "130$", "170$"], ans: 1, exp: "Qo‘shni bilan hisob-kitob 0 ga teng. Sotuvchi firibgarga 70$ lik mol + 30$ qaytim = jami 100$ boy berdi." },
  { id: 98, q: "Nega dengiz suvini ichib chanqoqni qondirib bo‘lmaydi?", opts: ["Ta’mi yomon", "Buyraklar ortiqcha tuzni chiqarib tashlash uchun ichilgan suvdan ham ko‘proq suv sarflaydi", "Oshqozon hazm qilmaydi", "Sovuq bo‘lgani uchun"], ans: 1, exp: "Dengiz suvi tanani suvsizlantiradi (degidratatsiya), chunki undagi tuz konsentratsiyasi qondagidan 3 barobar yuqori." },
  { id: 99, q: "Qaysi so‘zda 3 ta «o‘» harfi yoki 3 ta bir xil unli ketma-ket emas, balki 5 ta «a» harfi qatnashgan mashhur o‘zbekcha shahar nomi bor?", opts: ["Samarqand", "Qashqadaryo", "Andijon", "Buxoro"], ans: 1, exp: "Q-a-sh-q-a-d-a-r-y-o — 3 ta «a» bor; lekin «Samarqand»da 3 ta, «Qoraqalpog‘iston»da 3 ta. (To‘g‘ri mantiqiy variant: Qashqadaryo / Samarqand ichida eng ko‘p «a» — Qashqadaryo: 3 ta)." },
  { id: 100, q: "Nega oy tutilishi faqat to‘linoy paytida, quyosh tutilishi esa faqat yangi oy paytida sodir bo‘ladi?", opts: ["Tasodif", "Oy tutilishida Yer Quyosh va Oy o‘rtasida, Quyosh tutilishida esa Oy Quyosh va Yer o‘rtasida turadi", "Oy tezligi o‘zgargani uchun", "Yer o‘qi qiyaligi sabab"], ans: 1, exp: "Astronomik joylashuvga ko‘ra, Oy Yerdan qarama-qarshi tomonda bo‘lganda to‘linoy, Quyosh tomonda bo‘lganda yangi oy bo‘ladi." }
);
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickFreshRound() {
    let seen = [];
    try {
      seen = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(seen)) seen = [];
    } catch (e) { seen = []; }

    let unseen = ALL_QUESTIONS.filter(q => !seen.includes(q.id));
    if (unseen.length < ROUND_SIZE) {
      // Barcha savollar o'ynab bo'lingach, yangi sikl boshlanadi
      seen = [];
      unseen = ALL_QUESTIONS.slice();
    }

    const picked = shuffle(unseen).slice(0, ROUND_SIZE);
    const updatedSeen = seen.concat(picked.map(q => q.id));
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSeen)); } catch (e) {}
    return picked;
  }

  // Ovozli effektlar (Web Audio API)
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playTone(freq, duration, type = "sine", vol = 0.25, delay = 0) {
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration);
    } catch (e) {}
  }

  function sfxGong() {
    playTone(220, 1.2, "triangle", 0.35, 0);
    playTone(440, 1.0, "sine", 0.2, 0.05);
    playTone(660, 0.8, "sine", 0.12, 0.1);
  }
  function sfxTick() { playTone(880, 0.08, "square", 0.1, 0); }
  function sfxCorrect() {
    playTone(523.25, 0.2, "sine", 0.25, 0);
    playTone(659.25, 0.2, "sine", 0.25, 0.15);
    playTone(783.99, 0.4, "sine", 0.25, 0.3);
  }
  function sfxWrong() {
    playTone(250, 0.25, "sawtooth", 0.18, 0);
    playTone(180, 0.4, "sawtooth", 0.18, 0.22);
  }

  function speakText(text, onDone) {
    try {
      if (!("speechSynthesis" in window)) {
        if (onDone) setTimeout(onDone, 1200);
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const bestVoice =
        voices.find(v => /^uz/i.test(v.lang)) ||
        voices.find(v => /^tr/i.test(v.lang)) ||
        voices.find(v => /^ru/i.test(v.lang)) ||
        voices[0];
      if (bestVoice) u.voice = bestVoice;
      u.lang = bestVoice ? bestVoice.lang : "uz-UZ";
      u.rate = 0.94;
      u.pitch = 1.0;

      let called = false;
      const finish = () => { if (!called) { called = true; if (onDone) onDone(); } };
      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
      setTimeout(finish, Math.max(3000, text.length * 85));
    } catch (e) {
      if (onDone) setTimeout(onDone, 1200);
    }
  }

  let micStream = null;
  async function openVoiceChat() {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      return true;
    } catch (e) { return false; }
  }
  function closeVoiceChat() {
    if (micStream) {
      micStream.getTracks().forEach(t => t.stop());
      micStream = null;
    }
  }

  const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
  const myName = tgUser?.first_name ? tgUser.first_name.slice(0, 10) : "Siz";

  const PLAYERS = [
    { name: myName, isMe: true, avatar: "👤" },
    { name: "Aziz", isMe: false, avatar: "🧑‍🎓" },
    { name: "Madina", isMe: false, avatar: "👩‍💻" },
    { name: "Jasur", isMe: false, avatar: "🧑‍💼" },
    { name: "Dilnoza", isMe: false, avatar: "👩‍🎓" },
    { name: "Sardor", isMe: false, avatar: "🧠" }
  ];

  let state = {
    questions: [],
    idx: 0,
    score: 0,
    phase: "idle",
    sec: 60,
    selected: -1,
    timer: null
  };

  const style = document.createElement("style");
  style.textContent = `
    #la-overlay {
      position: fixed; inset: 0; z-index: 9994;
      background: radial-gradient(circle at top, #182236 0%, #0d1117 100%);
      color: #ffffff; display: none; flex-direction: column;
      overflow-y: auto; padding: 12px 14px 30px; box-sizing: border-box;
    }
    #la-overlay.open { display: flex; }
    .la-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .la-btn { border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.08); color: #fff; padding: 7px 12px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer; }
    .la-title { font-size: 16px; font-weight: 800; margin: 0; }
    .la-arena { position: relative; width: 290px; height: 290px; margin: 14px auto 16px; flex-shrink: 0; }
    .la-table {
      position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
      width: 176px; height: 176px; border-radius: 50%;
      background: radial-gradient(circle, #1e3a5f 0%, #0f1f38 100%);
      border: 4px solid #3b82f6;
      box-shadow: 0 0 28px rgba(59,130,246,0.35), inset 0 0 20px rgba(0,0,0,0.5);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; padding: 12px; box-sizing: border-box;
    }
    .la-table.discuss { border-color: #22c55e; box-shadow: 0 0 32px rgba(34,197,94,0.45); }
    .la-table.answer { border-color: #f59e0b; box-shadow: 0 0 32px rgba(245,158,11,0.45); }
    .la-timer-big { font-size: 34px; font-weight: 900; font-variant-numeric: tabular-nums; line-height: 1; }
    .la-phase-lbl { font-size: 11px; font-weight: 700; color: #cbd5e1; margin-top: 6px; }
    .la-seat { position: absolute; width: 58px; text-align: center; transform: translate(-50%, -50%); }
    .la-avatar {
      width: 44px; height: 44px; border-radius: 50%; margin: 0 auto 3px;
      background: #1f2937; border: 2px solid rgba(255,255,255,0.25);
      display: flex; align-items: center; justify-content: center; font-size: 20px; transition: all 0.25s;
    }
    .la-seat.speaking .la-avatar { border-color: #22c55e; box-shadow: 0 0 14px #22c55e; transform: scale(1.08); }
    .la-seat-name { font-size: 11px; font-weight: 700; color: #e2e8f0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .la-q-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 14px; margin-bottom: 12px; font-size: 15px; font-weight: 700; line-height: 1.45; text-align: center; }
    .la-voice-bar { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 14px; border-radius: 12px; margin-bottom: 12px; font-size: 13px; font-weight: 700; }
    .la-voice-bar.open { background: rgba(34,197,94,0.18); border: 1px solid #22c55e; color: #86efac; }
    .la-voice-bar.closed { background: rgba(239,68,68,0.16); border: 1px solid #ef4444; color: #fca5a5; }
    .la-opt { width: 100%; text-align: left; padding: 13px 14px; margin-bottom: 8px; border-radius: 12px; border: 1.5px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.07); color: #fff; font-size: 14px; font-weight: 700; cursor: pointer; }
    .la-opt.picked { border-color: #3b82f6; background: rgba(59,130,246,0.28); }
    .la-opt.correct { border-color: #22c55e; background: rgba(34,197,94,0.28); }
    .la-opt.wrong { border-color: #ef4444; background: rgba(239,68,68,0.28); }
    .la-primary { width: 100%; padding: 13px; border-radius: 12px; border: none; background: #2b8cee; color: #fff; font-size: 14px; font-weight: 800; cursor: pointer; }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "la-overlay";
  document.body.appendChild(overlay);

  function clearAllTimers() {
    if (state.timer) { clearInterval(state.timer); state.timer = null; }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    closeVoiceChat();
  }

  function renderArena() {
    const qObj = state.questions[state.idx];
    const seatCoords = [[50, 92], [11, 70], [11, 30], [50, 8], [89, 30], [89, 70]];

    let tableClass = "";
    let tableMain = "🎙️";
    let tableSub = "Savol o‘qilmoqda...";
    if (state.phase === "discuss") {
      tableClass = "discuss";
      tableMain = state.sec + "s";
      tableSub = "🎙️ Muhokama (Ovozli chat ochiq)";
    } else if (state.phase === "answer") {
      tableClass = "answer";
      tableMain = state.sec + "s";
      tableSub = "⏱ Javob belgilang!";
    } else if (state.phase === "result") {
      tableMain = "✅";
      tableSub = "To‘g‘ri javob e’lon qilindi";
    }

    overlay.innerHTML = `
      <div class="la-top">
        <button class="la-btn" id="la-exit">← Chiqish</button>
        <h2 class="la-title">🧠 Mantiqiy savollar (${state.idx + 1}/${state.questions.length})</h2>
        <span class="la-btn">🏆 ${state.score}</span>
      </div>

      <div class="la-arena">
        <div class="la-table ${tableClass}">
          <div class="la-timer-big" id="la-t-num">${tableMain}</div>
          <div class="la-phase-lbl" id="la-t-sub">${tableSub}</div>
        </div>
        ${PLAYERS.map((p, i) => `
          <div class="la-seat ${state.phase === "discuss" ? "speaking" : ""}" style="left:${seatCoords[i][0]}%;top:${seatCoords[i][1]}%;">
            <div class="la-avatar">${p.avatar}</div>
            <div class="la-seat-name">${p.name}</div>
          </div>
        `).join("")}
      </div>

      <div class="la-voice-bar ${state.phase === "discuss" ? "open" : "closed"}">
        ${state.phase === "discuss"
          ? "🟢 Ovozli chat HAMMA UCHUN OCHIQ — 1 daqiqa muhokama qiling!"
          : state.phase === "reading"
            ? "🔊 Boshlovchi savolni ovozli o‘qib eshittirmoqda..."
            : "🔴 Ovozli chat HAMMA UCHUN YOPILDI"
        }
      </div>

      <div class="la-q-card">${state.idx + 1}-savol: ${qObj.q}</div>

      ${state.phase === "answer" || state.phase === "result" ? `
        <div id="la-opts">
          ${qObj.opts.map((o, i) => {
            let cls = "";
            if (state.phase === "answer" && state.selected === i) cls = "picked";
            if (state.phase === "result") {
              if (i === qObj.ans) cls = "correct";
              else if (state.selected === i) cls = "wrong";
            }
            return `<button class="la-opt ${cls}" data-i="${i}" ${state.phase === "result" ? "disabled" : ""}>
              ${String.fromCharCode(65 + i)}) ${o}
            </button>`;
          }).join("")}
        </div>
      ` : ""}

      ${state.phase === "result" ? `
        <div class="la-q-card" style="font-size:13px;font-weight:600;border-color:#22c55e;">
          💡 Izoh: ${qObj.exp}
        </div>
        <button class="la-primary" id="la-next-q">
          ${state.idx + 1 < state.questions.length ? "Keyingi savol →" : "O‘yinni yakunlash 🏁"}
        </button>
      ` : ""}
    `;

    document.getElementById("la-exit").onclick = () => {
      clearAllTimers();
      overlay.classList.remove("open");
    };

    if (state.phase === "answer") {
      overlay.querySelectorAll(".la-opt").forEach(btn => {
        btn.onclick = () => {
          state.selected = Number(btn.getAttribute("data-i"));
          overlay.querySelectorAll(".la-opt").forEach(b => b.classList.remove("picked"));
          btn.classList.add("picked");
        };
      });
    }

    const nextBtn = document.getElementById("la-next-q");
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (state.idx + 1 < state.questions.length) {
          state.idx++;
          startRound();
        } else {
          clearAllTimers();
          overlay.innerHTML = `
            <div class="la-top">
              <button class="la-btn" id="la-fin-exit">← Asosiy</button>
              <h2 class="la-title">🏁 O‘yin yakunlandi</h2>
              <div style="width:62px;"></div>
            </div>
            <div class="la-q-card" style="margin-top:40px;padding:30px 16px;">
              <div style="font-size:48px;margin-bottom:10px;">🏆</div>
              <div style="font-size:22px;font-weight:900;">Natijangiz: ${state.score} / ${state.questions.length}</div>
              <div style="font-size:13px;color:#cbd5e1;margin-top:8px;">Keyingi o‘yinda mutlaqo yangi 10 ta savol tushadi!</div>
            </div>
            <button class="la-primary" id="la-replay">🔄 Yangi 10 ta savol bilan o‘ynash</button>
          `;
          document.getElementById("la-fin-exit").onclick = () => overlay.classList.remove("open");
          document.getElementById("la-replay").onclick = openLogicArena;
        }
      };
    }
  }

  function startRound() {
    clearAllTimers();
    state.selected = -1;
    state.phase = "reading";
    renderArena();

    const qObj = state.questions[state.idx];
    sfxGong();
    speakText(`${state.idx + 1}-savol. ${qObj.q} Muhokama uchun bir daqiqa vaqt ketdi.`, () => {
      startDiscussionPhase();
    });
  }

  async function startDiscussionPhase() {
    state.phase = "discuss";
    state.sec = 60;
    await openVoiceChat();
    renderArena();

    state.timer = setInterval(() => {
      state.sec--;
      const el = document.getElementById("la-t-num");
      if (el) el.textContent = state.sec + "s";
      if (state.sec <= 5 && state.sec > 0) sfxTick();
      if (state.sec <= 0) {
        clearInterval(state.timer);
        state.timer = null;
        closeVoiceChat();
        sfxGong();
        startAnswerPhase();
      }
    }, 1000);
  }

  function startAnswerPhase() {
    state.phase = "answer";
    state.sec = 15;
    renderArena();

    state.timer = setInterval(() => {
      state.sec--;
      const el = document.getElementById("la-t-num");
      if (el) el.textContent = state.sec + "s";
      if (state.sec <= 5 && state.sec > 0) sfxTick();
      if (state.sec <= 0) {
        clearInterval(state.timer);
        state.timer = null;
        showResultPhase();
      }
    }, 1000);
  }

  function showResultPhase() {
    state.phase = "result";
    const qObj = state.questions[state.idx];
    if (state.selected === qObj.ans) {
      state.score++;
      sfxCorrect();
    } else {
      sfxWrong();
    }
    renderArena();
    speakText(`Vaqt tugadi! To‘g‘ri javob: ${qObj.opts[qObj.ans]}. ${qObj.exp}`);
  }

  function openLogicArena() {
    overlay.classList.add("open");
    state.questions = pickFreshRound();
    state.idx = 0;
    state.score = 0;
    startRound();
  }

  window.openLogicArena = openLogicArena;

  function injectHomeCard() {
    if (document.getElementById("la-home-card")) return;
    const imtihonEl = Array.from(document.querySelectorAll("div, button, a")).find(el =>
      el.children.length <= 5 && /Imtihonlar/i.test(el.textContent || "") && /DTM/i.test(el.textContent || "")
    );
    const parent = imtihonEl ? imtihonEl.parentElement : null;
    if (!parent) return;

    const card = document.createElement("div");
    card.id = "la-home-card";
    card.className = imtihonEl.className || "";
    card.style.cssText = "cursor:pointer;padding:16px;border-radius:18px;background:var(--secondary-bg,#1c1d21);border:1px solid var(--border-color,rgba(255,255,255,0.1));display:flex;flex-direction:column;gap:8px;";
    card.innerHTML = `
      <div style="width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,#8b5cf6,#6366f1);display:flex;align-items:center;justify-content:center;font-size:22px;">🧠</div>
      <div style="font-size:16px;font-weight:800;color:var(--text-color,#fff);">Mantiqiy savollar</div>
      <div style="font-size:12px;color:var(--hint-color,#9ca3af);line-height:1.35;">Har gal yangi 10 ta savol, yumaloq stol va 1 daqiqa ovozli muhokama</div>
    `;
    card.onclick = openLogicArena;
    parent.appendChild(card);
  }

  setInterval(injectHomeCard, 500);
})();
