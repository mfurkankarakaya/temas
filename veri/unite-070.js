/* Ünite 70: Sayılan ve sayılmayan 2 (a paper / paper, a hair / hair; advice, news, furniture) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, isim, some mı, devam, TR, çoğul sapma] hiç sayılmayanlar */
  var HIC = {
    gunluk: [['Can you give me ', 'some advice', 'an advice', 'some advices', '? I’ve got a problem', 'Bana biraz akıl verir misin? Bir derdim var.'], ['We’ve bought ', 'some furniture', 'a furniture', 'some furnitures', ' for the balcony', 'Balkon için mobilya aldık.'], ['I’ve got ', 'some good news', 'a good news', 'some good new', ' for you', 'Sana iyi haberlerim var.'], ['They’ve got ', 'a lot of luggage', 'a luggage', 'a lot of luggages', '', 'Çok bagajları var.'], ['We had ', 'terrible weather', 'a terrible weather', 'terrible weathers', ' on holiday', 'Tatilde hava berbattı.']],
    kariyer: [['I need ', 'some information', 'an information', 'some informations', ' about the job', 'İş hakkında bilgiye ihtiyacım var.'], ['You’re making ', 'good progress', 'a good progress', 'good progresses', ' with your English', 'İngilizcende iyi ilerliyorsun.'], ['There’s ', 'too much traffic', 'a traffic', 'too many traffics', ' in the mornings', 'Sabahları çok fazla trafik var.'], ['He gave me ', 'some useful advice', 'a useful advice', 'some useful advices', '', 'Bana işe yarar öğütler verdi.'], ['I’ve got ', 'a lot of work', 'a work', 'a lot of works', ' to do', 'Yapacak çok işim var.']]
  };
  /* iki yüzlü isimler: [cümle başı, tekil biçim, miktar biçimi, hangisi doğru (0/1), devam, TR, neden] */
  var IKI = [
    ['There’s ', 'a hair', 'hair', 0, ' in my soup!', 'Çorbamda bir kıl var!', 'Tek bir tel'], ['She’s got long black ', 'hairs', 'hair', 1, '.', 'Uzun siyah saçları var.', 'Başındaki saçın bütünü'], ['I want to buy ', 'a paper', 'paper', 0, ' to read the news.', 'Haberleri okumak için bir gazete almak istiyorum.', '{a paper} gazete demek'],
    ['The printer needs more ', 'papers', 'paper', 1, '.', 'Yazıcıya daha çok kâğıt lazım.', 'Malzeme olarak kâğıt'], ['Can you turn on ', 'a light', 'light', 0, '? It’s dark in here.', 'Bir ışık açar mısın? İçerisi karanlık.', 'Tek bir lamba'], ['Plants need ', 'a light', 'light', 1, ' to grow.', 'Bitkilerin büyümek için ışığa ihtiyacı var.', 'Güneşten gelen ışık'],
    ['Is there ', 'a room', 'room', 1, ' for my bag in the car?', 'Arabada çantama yer var mı?', 'Boş yer'], ['This flat has ', 'a room', 'room', 0, ' with a sea view.', 'Bu dairenin deniz manzaralı bir odası var.', 'Evdeki bir oda'], ['Skydiving was ', 'an amazing experience', 'amazing experience', 0, '.', 'Paraşütle atlamak inanılmaz bir deneyimdi.', 'Yaşanmış tek bir olay'], ['You need ', 'an experience', 'experience', 1, ' for this job.', 'Bu iş için deneyim gerekiyor.', 'Yılların bilgisi']
  ];
  /* tekil fiil: [isim, devam (is), sapma, TR] */
  var FIIL = [['The news', 'was', 'were', ' very good', 'Haberler çok iyiydi.'], ['Your luggage', 'is', 'are', ' in the car', 'Bagajın arabada.'], ['The furniture', 'was', 'were', ' too expensive', 'Mobilyalar fazla pahalıydı.'], ['This information', 'is', 'are', ' very old', 'Bu bilgiler çok eski.'], ['Her hair', 'is', 'are', ' still wet', 'Saçları hâlâ ıslak.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 70,
    slogan: 'Çorbamda bir kıl, başımda saç',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı kelime iki kılıkta dolaşıyor. Önüne {a} koy, sonra kaldır. Gözünün önüne gelen şey nasıl değişiyor?',
      gruplar: [['Kelime', ['hair', 'paper', 'room', 'light']], ['Kılığı', ['a ile', 'yalın']]],
      kur: function (s) {
        return [
          [{ parca: ['There’s ', ['a hair', 'p-ing'], ' in my soup!'], tr: 'Çorbamda bir kıl var! (Tek bir tel.)' }, { parca: ['She’s got beautiful ', ['hair', 'p-s'], '.'], tr: 'Çok güzel saçları var. (Hepsi.)' }],
          [{ parca: ['I’m reading ', ['a paper', 'p-ing'], '.'], tr: 'Bir gazete okuyorum.' }, { parca: ['I need some ', ['paper', 'p-s'], ' to write on.'], tr: 'Üstüne yazacak kâğıt lazım.' }],
          [{ parca: ['Do you have ', ['a room', 'p-ing'], ' for tonight?'], tr: 'Bu gece için bir odanız var mı?' }, { parca: ['Is there ', ['room', 'p-s'], ' for one more?'], tr: 'Bir kişilik daha yer var mı?' }],
          [{ parca: ['There’s ', ['a light', 'p-ing'], ' on upstairs.'], tr: 'Üst katta bir ışık yanıyor. (Bir lamba.)' }, { parca: ['The plant needs more ', ['light', 'p-s'], '.'], tr: 'Bitkinin daha çok ışığa ihtiyacı var. (Güneş.)' }]
        ][s[0]][s[1]];
      },
      sonuc: '{a} görünce gözüne **tek bir şey** gelsin: bir tel, bir gazete, bir oda, bir lamba. Yalınsa **malzeme ya da bütün**: saç, kâğıt, yer, ışık.'
    },
    ogren: {
      sezdir: 'Garsonu çağırdın: {Excuse me, there’s hair in my soup!} Garson bembeyaz oldu. Sen bir tel demek istedin, o bir peruk hayal etti. Seni kurtaracak tek bir harf vardı: {a hair}. İngilizcede bazı isimler {a} ile bambaşka bir şeye dönüşür.',
      mantik: [
        'Bir grup isim iki türlü kullanılır. {a paper} gazete, {paper} kâğıt; {a room} oda, {room} boş yer; {an experience} başından geçen olay, {experience} deneyim; {three times} üç kez, {time} vakit. Kafede {a coffee, two teas} da olur: bir fincanı kastediyorsun.',
        'Bir grup isim ise Türkçede sayılır, İngilizcede **hiç sayılmaz**: {advice, information, news, furniture, luggage, traffic, weather, work, progress, bread, luck}. {a} almaz, {-s} almaz, fiili tekildir: {The news is good.} Saymak istersen {a piece of advice}. {a job} sayılır, {work} sayılmaz.'
      ],
      kurulum: [
        ['Tek bir tane', 'I had an interesting experience.', 'a / an + isim'],
        ['Malzeme, bütün', 'Do you have any experience?', 'yalın isim'],
        ['Hiç sayılmayan', 'She gave me some advice.', 'some + advice / news / furniture'],
        ['Saymak istersen', 'Here’s a piece of advice.', 'a piece of + isim'],
        ['Fiil tekil', 'The news is good. / Your luggage is here.', 'sayılmayan + is / was']
      ],
      kullanim: [
        { ad: 'İki yüzlü isimler', ac: '{hair, paper, room, light, time, experience}.', gunluk: [['I’ve seen this film three times.', 'Bu filmi üç kez gördüm.'], ['Hurry up, we haven’t got time!', 'Acele et, vaktimiz yok!']], kariyer: [['They wanted somebody with experience.', 'Deneyimli birini istediler.']] },
        { ad: 'Öğüt, bilgi, haber', ac: 'Türkçede çoğul olur, İngilizcede olmaz.', gunluk: [['Let me give you some advice.', 'Sana bir öğüt vereyim.'], ['Is there any news from Ece?', 'Ece’den haber var mı?']], kariyer: [['Where can I find more information?', 'Daha fazla bilgiyi nerede bulabilirim?']] },
        { ad: 'Eşya', ac: '{furniture, luggage}: takım olarak düşün.', gunluk: [['We only had two pieces of luggage.', 'Yalnızca iki parça bagajımız vardı.']], kariyer: [['The office furniture is brand new.', 'Ofis mobilyaları yepyeni.']] },
        { ad: 'Hava, trafik, iş', ac: 'Sıfat alırlar ama {a} almazlar.', gunluk: [['What lovely weather!', 'Ne güzel hava!']], kariyer: [['I’ve got too much work this week.', 'Bu hafta çok fazla işim var.']] },
        { ad: 'Kafede', ac: 'Sipariş verirken bardağı söylemeden sayarsın.', gunluk: [['Two coffees and an orange juice, please.', 'İki kahve ve bir portakal suyu lütfen.']], kariyer: [['Can I get you a tea?', 'Size bir çay getireyim mi?']] }
      ],
      yazim: [
        ['advice / advise', 'İsim advice (s sesi), fiil advise (z sesi).'],
        ['news', 'Sonundaki s çoğul eki değil. It’s good news.']
      ],
      tuzaklar: [
        { yanlis: 'She gave me a good advice.', dogru: 'She gave me some good advice.', neden: '“Bir öğüt” Türkçede sayılır. {advice} sayılmaz: {some advice} ya da {a piece of advice}.' },
        { yanlis: 'The news are terrible.', dogru: 'The news is terrible.', neden: '“Haberler” çoğul, {news} tekil. Sondaki {s} kelimenin kendi harfi.' },
        { yanlis: 'I need informations about the course.', dogru: 'I need some information about the course.', neden: '“Bilgiler” diye çoğul düşünülür. {information} {-s} almaz.' },
        { yanlis: 'She has long hairs.', dogru: 'She has long hair.', neden: '“Saçları uzun”daki “-ları” çevrilmez. {hairs} tek tek teller demek.' },
        { yanlis: 'I’m looking for a work.', dogru: 'I’m looking for a job.', neden: '{work} sayılmaz. Bir iş yeri, bir görev için {a job}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Is there room for my bike?', durum: 'Nora minibüsün kapısında, elinde bisikleti. Ne soruyor?', secenekTr: true,
        secenek: ['Bisikletim için yer var mı?', ['Bisikletim için bir oda var mı?', '{a room} oda olurdu. Yalın {room} “boş yer” demek.'], ['Bisikletimi odaya koydun mu?', 'Bir soru ama {put} yok. {Is there room}: yer var mı?']],
        tr: 'Bisikletim için yer var mı?', neden: '{a} yoksa {room} oda değil, boş yerdir.', ipucu: ['{room} önünde {a} duydun mu?', 'Minibüste oda olur mu?'] },
      { id: 'n2', tur: 'sec', durum: 'İki teklif arasında kaldın. Ablanın kapısını çaldın.', cumle: 'I need ___. Have you got five minutes?',
        secenek: ['some advice', ['an advice', '{advice} sayılmaz, {an} almaz: {some advice}.'], ['some advices', '{advice} {-s} almaz: {some advice}.']],
        tr: 'Bana biraz akıl lazım. Beş dakikan var mı?', neden: 'Türkçede “bir öğüt, öğütler” olur. {advice} hiçbir zaman sayılmaz.', ipucu: ['{advice} bu ünitedeki sayılmayanlar listesinde.', '{an} ve {-s} ikisi de uymaz.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'hair', fiil: '? / hair', durum: 'Lokantadasın. Çorbanda ince, siyah bir şey yüzüyor.', cumle: 'Excuse me, there’s ___ in my soup.', cevap: ['a hair'],
        tani: { hair: 'Yalın {hair} başındaki bütün saç gibi. Tek bir tel: {a hair}.', hairs: '{there’s} tek bir tel gösteriyor: {a hair}.', 'some hair': 'Bir tutam gibi olur! Tek tel: {a hair}.', 'one hair': 'Sayıyı vurgulamadan {a hair}.' },
        tr: 'Affedersiniz, çorbamda bir kıl var.', neden: '{a} ile tek bir tel, {a} olmadan bütün saç.', ipucu: ['Çorbada bir tel mi var, bir peruk mu?', 'Tek bir tane: önüne ne gelir?'] },
      { id: 'n4', tur: 'diz', durum: 'Telefon kapandı. Ali yüzünde kocaman bir gülümsemeyle döndü.', tr: 'Haberler çok iyi!', parca: ['The', 'news', 'is', 'very good!'], sahte: ['are', 'new'],
        neden: '{news} tekildir. Sondaki {s} çoğul eki değil.', ipucu: ['“Haberler” çoğul ama {news}?', 'Fiil tekil gelir.'] },
      { id: 'n5', tur: 'sec', durum: 'Havaalanı, valiz bandının önü. Deniz’in altı valizi var.', cumle: 'Is all this ___ yours?',
        secenek: ['luggage', ['luggages', '{luggage} İngilizcede sayılmaz, çoğul {-s} almaz. Parçaları {bags} ile sayarsın.'], ['suitcase', '{all this} bir bütün ister. Sayılan olsaydı {all these suitcases} gelirdi.']],
        tr: 'Bütün bu bagaj senin mi?', neden: '{luggage} valizlerin toplamı. {this} ve {is} ile, tekil gibi davranır.', ipucu: ['{this} ve {Is}: tekil bir şey bekliyor.', 'Bagaj bir takım olarak düşünülür.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'work', fiil: 'a lot of / work', durum: 'Arkadaşın akşam için arıyor. Masan kâğıt içinde.', cumle: 'Sorry, I can’t. I’ve got ___ to do.', cevap: ['a lot of work', 'lots of work', 'too much work', 'so much work', 'some work'],
        tani: { 'a lot of works': '{work} {-s} almaz: {a lot of work}.', 'a work': '{work} sayılmaz: {a lot of work}.', 'many works': '{works} sanat eserleri demek! {a lot of work}.', 'much work': 'Olumlu cümlede {a lot of work} daha doğal.' },
        tr: 'Kusura bakma, gelemem. Yapacak çok işim var.', neden: '{work} “iş, uğraş” anlamında sayılmaz. {a lot of} ikisiyle de gelir.', ipucu: ['“İşlerim var” derken {-s} gelir mi?', '{a lot of} + yalın isim.'] },
      { id: 'n7', tur: 'sec', durum: 'Mina dağdan döndü, yanakları güneşten kızarmış, ama yağmurluğu ıslak.', cumle: 'We had ___, but it was fun.',
        secenek: ['terrible weather', ['a terrible weather', '{weather} sıfat alsa da {a} almaz.'], ['terrible weathers', '{weather} sayılmaz. “Berbat havalar” Türkçede olur, İngilizcede tekil kalır.']],
        tr: 'Hava berbattı ama eğlenceliydi.', neden: 'Sıfat gelince {a} eklemek akla yatar ama {weather} hiç sayılmaz.', ipucu: ['{a terrible day} olur. Peki {weather}?', 'Sayılmayan isim sıfatla da değişmez.'] },
      { id: 'n8', tur: 'diz', durum: 'İş görüşmesinin ilk sorusu. Karşındaki gülümsüyor.', tr: 'Bu işte deneyiminiz var mı?', parca: ['Do you', 'have', 'any experience', 'in this job?'], sahte: ['an experience', 'experiences'],
        neden: 'Yılların bilgisi sayılmaz: {experience}. Tek bir olay {an experience} olurdu.', ipucu: ['Başından geçen bir olayı mı soruyor, bilgini mi?', '{any} + yalın isim.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'information', fiil: 'some / information', durum: 'Turizm bürosundasın. Görevli başını kaldırdı.', diyalog: [['Görevli', 'Hello! How can I help?'], ['Sen', 'Hi, I’d like ___ about boat trips, please.']], cevap: ['some information'],
        tani: { 'an information': '{information} sayılmaz: {some information}.', 'some informations': '{information} {-s} almaz.', informations: '{information} {-s} almaz: {some information}.', information: 'Olur ama kibar istekte {some} daha doğal.' },
        tr: 'Merhaba, tekne turları hakkında bilgi almak istiyorum lütfen.', neden: '“Bilgiler” çoğul, {information} hep yalın. Miktar için {some}.', ipucu: ['{information} çoğul olur mu? Önüne {an} gelir mi?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu yeni gelen kiracıyı anlatıyor.', diyalog: [['Ece', 'He’s got grey hair.'], ['Sam', 'He’s got a grey hair.']],
        secenek: ['Ece’ye göre saçları kır, Sam’e göre tek bir beyaz teli var.', ['Sam’e göre saçları kır, Ece’ye göre tek bir beyaz teli var.', '{a grey hair} tek bir tel. Bunu söyleyen Sam.'], ['İkisine göre de adam kel.', 'İki cümlede de saçı var. Fark {a} kelimesinde.']],
        tr: 'Ece: Saçları kır. Sam: Bir tane beyaz teli var.', neden: 'Yalın {hair} başındaki her şey, {a hair} yalnızca bir tel.', ipucu: ['{a} görünce tek bir şey hayal et.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be', durum: 'Taşınma günü. Kapıcı soruyor, kamyon kapıda.', diyalog: [['Kapıcı', 'Where’s all your furniture?'], ['Sen', 'It ___ still in the truck. It’s only two chairs and a bed!']], cevap: ['is'],
        tani: { are: '{furniture} tekil sayılır, yerine {it} geldi: {is}.', were: '{still} şu anı anlatıyor, {it} de tekil: {is}.' },
        tr: 'Hâlâ kamyonda. Yalnızca iki sandalye bir yatak!', neden: 'Üç parça bile olsa {furniture} tekildir: {it is}.', ipucu: ['{furniture} yerine {It} geldi. Fiil hangisi?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora şehrine taşınmayı düşünüyor. Hava, trafik, iş, ev eşyası, saç kestirmek ... Ona dürüst bilgiler ver.', diyalog: [['Nora', 'I need some advice before I move. What’s it like there?'], ['Sen', '...']],
        olcut: ['En az dört sayılmayan isim: {weather, traffic, work, furniture, advice ...}.', 'Hiçbirinde {a} ya da {-s} yok.', 'Bir {a piece of} kalıbı.'], ornek: 'The weather is lovely, but the traffic is terrible. There’s a lot of work in tourism if you have some experience. Don’t bring much furniture. You can find cheap tables here. One piece of advice: learn to drink tea. Oh, and I’ve got some good news. There’s room in my flat!' },
      { id: 'o5', tur: 'sec', durum: 'Kafede kasadasın, arkanda uzun bir kuyruk.', diyalog: [['Kasiyer', 'What can I get you?'], ['Sen', '___, please. One with milk.']],
        secenek: ['Two coffees', ['Two coffee', 'Fincanları sayıyorsun, çoğul olur: {Two coffees}.'], ['Two cup coffee', '{Two cups of coffee} ya da kısaca {Two coffees}.']],
        tr: 'İki kahve lütfen. Biri sütlü.', neden: 'Kafede kahve sayılır, çünkü fincanı kastediyorsun.', ipucu: ['Burada kahveyi değil fincanı sayıyorsun. İki tane.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'time', fiil: 'three / time', durum: 'Kerem ehliyet sınavından çıktı, bu kez gülüyor.', diyalog: [['Mina', 'Did you pass?'], ['Kerem', 'Yes! I failed ___ before, but not today!']], cevap: ['three times'],
        tani: { 'three time': '“Kez” anlamında {time} sayılır, çoğul olur: {three times}.', three: '“Kez” sözcüğü eksik kaldı: {three times}.', 'third time': '“Üç kez”: {three times}. {the third time} üçüncü kez demek.' },
        tr: 'Evet! Daha önce üç kez kaldım ama bugün değil!', neden: '{time} vakitken sayılmaz, “kez” olunca sayılır: {three times}.', ipucu: ['“Üç kez”: burada {time} sayılıyor mu?'] },
      { id: 'o7', tur: 'diz', durum: 'Mezuniyet günü. Büyükbaban sana kulağına bir şey fısıldadı.', tr: 'Sana bir öğüt vereyim.', parca: ['Let me', 'give you', 'a piece', 'of', 'advice.'], sahte: ['an advice.', 'advices.'],
        neden: 'Tek bir öğüt saymak istersen {a piece of advice}.', ipucu: ['{advice} sayılmaz, {piece} sayılır.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Haber spikerisin. Yaşadığın yerden bu akşamın haberlerini sun: hava, trafik, işler, şehirdeki tuhaf bir olay ve izleyiciye bir öğüt.',
        olcut: ['En az beş sayılmayan isim, {a} ve {-s} olmadan.', '{news} tekil fiille geldi.', 'İki yüzlü bir isim iki anlamıyla: {a light / light, a paper / paper ...}.'], ornek: 'Good evening. Here is the news, and tonight the news is wet. We’ve had terrible weather all day, and there’s heavy traffic on the bridge. A man lost all his furniture when the river came into his house. He saved only a paper and a lot of paper. The police need more information about a goat in the library. There’s good progress on the new park, but there’s no light there yet. Our advice for tomorrow: take a boat to work.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yolculuğa çıkacak bir arkadaşına mesaj yaz: bagajı, havası, trafiği, yanına alacağı para ve bir öğüt.', kariyer: 'İşe başvuracak bir arkadaşına mesaj yaz: deneyimi, şirket hakkında bilgi, işin miktarı ve bir öğüt.',
        olcut: ['{advice, information, experience, work, luggage, traffic} içinden en az dördü.', '{much} ya da {a lot of} doğru yerde.', '{a job} ile {work} ayrıldı.'], ornek: 'Hi Ali! I found some information about the company. It’s a good job, but there’s a lot of work in summer. They want somebody with experience, so tell them about the hotel. You had an amazing experience there with the famous singer! One piece of advice: arrive early. The traffic is awful. Good luck, and send me the news!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Kel bir berber, saçsız bir şehirde dükkân açıyor. Neler yaşar? İçinde hem {a hair} hem {hair}, hem {a room} hem {room} geçsin.',
        olcut: ['{hair} ve {a hair} ayrı anlamlarda.', '{room} ve {a room} ayrı anlamlarda.', 'Bir sayılmayan isim daha: {advice, luck, work ...}.'], ornek: 'Bob opened his shop in a town where nobody had any hair. There was room for ten customers, but nobody came. He rented a room upstairs and waited. He had no luck and no work. One morning an old man ran in shouting, “I’ve got a hair! Just one, behind my ear!” The whole town came to see it. Bob gave him some advice: “Don’t cut it. Sell tickets!”' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tabelalarda {Information, Left luggage}, haberlerde {Breaking news}, ilanlarda {No experience needed} yazar. Üç örnek bul ya da hatırla. Türkçesi çoğul mu, İngilizcesi neden değil?',
        olcut: ['Gerçek örnekler yakaladım.', 'Türkçesiyle farkını gösterdim.', 'Kendi tabelamı yazdım.'], ornek: 'At the airport I saw a sign: Tourist information. In Turkish we can say “bilgiler”, but in English there’s no “s”. On TV it says: Breaking news. The “s” is part of the word. My sign for my grandmother’s house: Free food, free advice, no parking.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'We wish you good ___ in your new job!', secenek: ['luck', ['lucks', '{luck} sayılmaz, {-s} almaz.'], ['a luck', '{luck} {a} almaz: {good luck}.']], tr: 'Yeni işinde bol şans dileriz!', neden: '{luck} sayılmaz: {good luck, some luck, bad luck}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'progress', fiil: 'good / progress', cumle: 'Your piano teacher says you’re making ___.', cevap: ['good progress'], tani: { 'a good progress': '{progress} sayılmaz, sıfatla da {a} almaz.', 'good progresses': '{progress} {-s} almaz.', progress: 'Nasıl bir ilerleme? {good progress}.' }, tr: 'Piyano öğretmenin iyi ilerlediğini söylüyor.', neden: '{make progress}: {progress} hep yalın kalır.' },
      { id: 'h3', tur: 'sec', cumle: 'My aunt has very curly ___.', secenek: ['hair', ['hairs', '{hairs} tek tek teller. Bütün saç: {hair}.'], ['a hair', '{a hair} tek bir tel demek.']], tr: 'Teyzemin saçları çok kıvırcık.', neden: 'Türkçede “saçları” çoğul, İngilizcede yalın {hair}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'paper', fiil: '? / paper', cumle: 'Every morning my grandfather buys ___ and reads only the sports pages.', cevap: ['a paper', 'the paper', 'a newspaper'], tani: { paper: 'Yalın {paper} kâğıt demek. Gazete: {a paper}.', papers: 'Her sabah bir tane: {a paper}.', 'some paper': 'Bu “biraz kâğıt” olur. Gazete: {a paper}.' }, tr: 'Dedem her sabah bir gazete alır, yalnızca spor sayfalarını okur.', neden: '{a paper} gazete, {paper} kâğıt.' },
      { id: 'h5', tur: 'sec', cumle: 'The traffic ___ terrible, so we walked.', secenek: ['was', ['were', '{traffic} tekildir: {was}.'], ['have been', '{traffic} tekildir ve olay bitti: {was}.']], tr: 'Trafik berbattı, biz de yürüdük.', neden: 'Yüzlerce araba var ama {traffic} tek bir isim, tekil fiil alır.' },
      { id: 'h6', tur: 'diz', tr: 'Sana kötü bir haberim var.', parca: ['I’ve got', 'some', 'bad', 'news', 'for you.'], sahte: ['a', 'new'], neden: '{news} sayılmaz: {some bad news} ya da {a piece of bad news}.' }
    ],

    uret: [
      function () {
        var o = al(HIC);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[4]), secenek: [o[1], [o[2], 'Bu isim hiç sayılmaz, {a / an} almaz: {' + o[1] + '}.'], [o[3], /new$/.test(o[3]) ? '{news} kelimesinin {s} harfi kendi harfi, düşmez.' : 'Bu isim {-s} almaz: {' + o[1] + '}.']], tr: o[5], neden: 'Türkçede sayılsa da İngilizcede yalın kalır.' };
      },
      function () {
        var o = R.sec(IKI), d = o[3] ? o[2] : o[1], y = o[3] ? o[1] : o[2];
        return { tur: 'sec', cumle: o[0] + '___' + o[4], secenek: [d, [y, o[6] + ' anlatılıyor: {' + d + '}.'], [/^an? /.test(o[1]) ? o[1] + 's' : 'a ' + o[1], '{a} ile {-s} aynı isimde yan yana durmaz: {' + d + '}.']], tr: o[5], neden: o[6] + ': {' + d + '}.' };
      },
      function () {
        var o = R.sec(FIIL), t = {};
        t[o[2]] = 'Bu isim İngilizcede tekildir: {' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: o[1] === 'was' ? 'be (geçmiş)' : 'be (şimdi)', tani: t, cumle: o[0] + ' ___' + o[3] + '.', cevap: [o[1]], tr: o[4], neden: 'Sayılmayan isim tekil fiil alır.' };
      }
    ]
  });
})();
