/* Ünite 132: fiil + edat 1: to ve at */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] to mu, at mi? */
  var G1 = {
    gunluk: [['Are you talking ___ me or the dog?', 'to', 'at', 'Söz karşıya ulaşır: {talk to}.', 'for', 'Söz karşıya ulaşır: {talk to}.', 'Benimle mi konuşuyorsun, köpekle mi?'], ['Everybody laughed ___ my new hat.', 'at', 'to', 'Gülmenin hedefi {at}.', 'on', 'Gülmenin hedefi {at}.', 'Herkes yeni şapkama güldü.'], ['Look ___ the moon! It’s huge tonight.', 'at', 'to', 'Bakışın hedefi {at}.', 'on', 'Bakışın hedefi {at}.', 'Aya bak! Bu akşam kocaman.'], ['I love listening ___ the rain.', 'to', 'at', 'Ses kulağa ulaşır: {listen to}.', 'of', '{listen} hep {to} ile gelir.', 'Yağmuru dinlemeye bayılırım.']],
    kariyer: [['Can I speak ___ the director, please?', 'to', 'at', '{speak at} bir toplantıda. Kişiyle: {speak to}.', 'for', '{speak for} birinin adına. Kişiyle: {speak to}.', 'Müdürle görüşebilir miyim lütfen?'], ['You should apologise ___ the client.', 'to', 'from', '“Müşteriden” {from} değil: {apologise to}.', 'at', 'Özür karşıya ulaşır: {to}.', 'Müşteriden özür dilemelisin.'], ['The boss never shouts ___ us.', 'at', 'for', 'Kızgın ses hedef alır: {shout at}.', 'on', 'Kızgın ses hedef alır: {shout at}.', 'Patron bize hiç bağırmaz.'], ['She explained the contract ___ the team.', 'to', 'at', 'Bilgi karşıya ulaşır: {explain to}.', 'with', 'Açıklama kişiye {to} ile gider: {explain to}.', 'Sözleşmeyi ekibe açıkladı.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] edatlı mı, edatsız mı? */
  var G2 = [['Did you ___ last night?', 'call / Ece', ['call Ece'], 'call to Ece', 'Telefon etmek edatsız: {call Ece}.', 'Dün gece Ece’yi aradın mı?'], ['Shh! I’m trying to ___ the news.', 'listen / the news', ['listen to'], 'listen', '{listen} köprüsünü ister: {listen to}.', 'Şşş! Haberleri dinlemeye çalışıyorum.'], ['Please ___ my email.', 'answer / my email', ['answer'], 'answer to', 'Fiil edatsız: {answer my email}.', 'Lütfen e-postamı cevapla.'], ['Don’t ___ the sun!', 'look / the sun', ['look at', 'stare at'], 'look to', 'Bakışın hedefi {at}.', 'Güneşe bakma!']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] niyet farkı */
  var G3 = [['He was furious. He threw his phone ___ the wall!', 'at', 'to', 'Duvar tutamaz! Hedef alıp fırlattı: {throw at}.', 'for', 'Hedef alıp fırlattı: {throw at}.', 'Çok kızgındı. Telefonunu duvara fırlattı!'], ['Throw the rope ___ me, and I’ll pull you out.', 'to', 'at', 'Tutmak istiyor: {throw to}.', 'for', 'Tutsun diye: {throw to}.', 'İpi bana at, seni çekeyim.'], ['Don’t be sad. I’m not shouting ___ you. I’m angry with the printer!', 'at', 'of', 'Kızgın sesin hedefi {at}.', 'from', 'Kızgın sesin hedefi {at}.', 'Üzülme. Sana bağırmıyorum. Yazıcıya kızgınım!'], ['The police officer pointed ___ my broken light.', 'at', 'of', 'Parmağın hedefi {at} (ya da {to}).', 'for', 'Parmağın hedefi {at} (ya da {to}).', 'Polis memuru kırık farımı gösterdi.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 132,
    slogan: 'Bana bağırma, bana seslen',
    kesif: {
      tur: 'tahmin',
      giris: 'Aynı fiil, iki edat, iki niyet. {to} **ulaştırır**: karşıdaki duysun, tutsun. {at} **hedef alır**. Sahneyi oku, niyeti seç.',
      belirtiler: [
        { tr: 'Kerem yağmurda, karşı kaldırımda. Seni duymuyor, el sallıyorsun.', secenek: ['She shouted to him across the street.', 'She shouted at him across the street.'], not: 'Sesini ulaştırmak istedi: shout to.', ipucu: 'Kızgın değilsin, duymasını istiyorsun.' },
        { tr: 'Ayakkabılar yine halının üstünde. Annenin kaşları çatık.', secenek: ['She shouted at me for an hour.', 'She shouted to me for an hour.'], not: 'Kızgınlık bir hedef arar: shout at.', ipucu: 'Sen zaten yanındasın. Sesini duyurmak için bağırmıyor.' },
        { tr: 'Parkta çocuklar top oynuyor. Sıra küçük kızda, kollarını açtı.', secenek: ['He threw the ball to her.', 'He threw the ball at her.'], not: 'Tutsun diye attı: throw to.', ipucu: 'Kız kollarını neden açtı?' },
        { tr: 'Kar yağdı. Ali’nin ensesine buz gibi bir şey geldi, arkasından gülüşmeler.', secenek: ['They threw a snowball at Ali.', 'They threw a snowball to Ali.'], not: 'Vurmak için attılar: throw at.', ipucu: 'Ali onu tutmaya hazır mıydı?' }
      ],
      sonuc: '{to}: ulaştırmak ({talk to, listen to, explain to, throw to}). {at}: bakışın, sesin, elin hedefi ({look at, laugh at, shout at, throw at, point at}). {call, phone, answer, ask, thank} edatsız: {call me, answer the question}.'
    },
    ogren: {
      sezdir: '“Bana baktı”, “bana bağırdı”, “bana güldü”, “bana açıkladı”. Türkçede dördü de “-a”. İngilizce niyete bakar: gözü, sesi, kahkahayı bir hedefe çevirirsen {at}; bir şeyi karşıya ulaştırırsan {to}. Bir hedef tahtası mı, bir posta kutusu mu?',
      mantik: [
        'Ayırt eden soru: **Karşındaki alıyor mu, yalnızca hedef mi?** {talk to me}: söz bana ulaşır. {shout at me}: ses üstüme gelir. {shout to me} de vardır: uzaktasın, duyayım diye seslenirsin. Biri öfke, öbürü seslenmek.',
        '{to}: {talk to, speak to, listen to, write to, apologise to, explain something to somebody, describe to, happen to}. {at}: {look at, stare at, smile at, laugh at, shout at, point at, aim at, throw at, shoot at}.',
        'Edatsız olanlar: {call / phone / text somebody, answer somebody, ask somebody, thank somebody, tell somebody}. {explain} ve {describe} iki nesneyi yan yana almaz: {Explain it to me}, {Explain me it} olmaz.'
      ],
      kurulum: [
        ['Ulaştırmak', 'listen to me, talk to him', 'fiil + to'],
        ['Hedef almak', 'look at this, laugh at him', 'fiil + at'],
        ['Şeyi kişiye', 'explain the plan to us', 'fiil + şey + to + kişi'],
        ['Edatsız', 'call me, answer him', 'fiil + kişi'],
        ['Niyet farkı', 'shout to / shout at', 'ulaşmak / kızmak']
      ],
      kullanim: [
        { ad: 'Konuşmak ve dinlemek', ac: 'Söz karşıya ulaşır: {talk to, listen to, speak to}.', gunluk: [['Are you listening to me?', 'Beni dinliyor musun?']], kariyer: [['I need to talk to the manager.', 'Müdürle konuşmam lazım.']] },
        { ad: 'Bakmak ve gülmek', ac: 'Bakışın, kahkahanın bir hedefi var: {at}.', gunluk: [['Look at that cloud! It’s a rabbit.', 'Şu buluta bak! Tavşan gibi.']], kariyer: [['Everybody looked at the screen.', 'Herkes ekrana baktı.']] },
        { ad: 'Açıklamak', ac: 'Önce şey, sonra {to} + kişi.', gunluk: [['Can you explain the rules to me?', 'Bana kuralları açıklar mısın?']], kariyer: [['She explained the problem to the client.', 'Sorunu müşteriye açıkladı.']] },
        { ad: 'Atmak', ac: 'Tutsun diye {to}, vurmak için {at}.', gunluk: [['Throw the keys to me!', 'Anahtarları bana at! (tutayım)']], kariyer: [['Somebody threw a shoe at the speaker!', 'Biri konuşmacıya ayakkabı fırlattı!']] },
        { ad: 'Edatsız konuşmalar', ac: '{call, answer, ask, tell, thank}.', gunluk: [['Call me when you land.', 'İnince beni ara.']], kariyer: [['Nobody’s answered my email.', 'E-postama kimse cevap vermedi.']] }
      ],
      yazim: [
        ['laugh at', 'Birine gülmek, bazen alay. Birlikte gülmek: laugh with somebody.'],
        ['listen / hear', 'Kulak vermek listen to, işitmek yalnızca hear: I heard a noise.']
      ],
      tuzaklar: [
        { yanlis: 'Listen me!', dogru: 'Listen to me!', neden: 'Türkçede “beni dinle” edatsız. {listen} ise köprüsünü ister: {listen to}.' },
        { yanlis: 'Look to this photo!', dogru: 'Look at this photo!', neden: '“Fotoğrafa bak”taki “-a” {to} çağırır. Bakışın hedefi {at}.' },
        { yanlis: 'Can you explain me this word?', dogru: 'Can you explain this word to me?', neden: '{explain} kişiyi hemen arkasına almaz. Önce açıklanan şey, sonra {to me}.' },
        { yanlis: 'I called to my mother last night.', dogru: 'I called my mother last night.', neden: 'Telefon etmek edatsız: {call my mother, phone her, text him}.' },
        { yanlis: 'Please answer to my question.', dogru: 'Please answer my question.', neden: '{answer} fiili edatsız. {to} ismin yanında gelir: {the answer to my question}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Mina’nın elinde eski bir okul fotoğrafı var, omuzları sarsılıyor. Ne dedi?', dinle: 'Look at my hair! Don’t laugh at me!',
        secenek: ['Saçıma bak! Bana gülme!', ['Saçımı ara! Benimle gülme!', 'Aramak {look for} olurdu. {look at}: bakmak.'], ['Saçıma iyi bak! Beni güldürme!', 'Birinin bakımını yapmak {look after}. Güldürmek {make me laugh}.']],
        tr: 'Saçıma bak! Bana gülme!', neden: '{look at} bakmak, {laugh at} birine gülmek. İkisinde de hedef var.', ipucu: ['{at} iki kez geçiyor: iki hedef.', 'Mina kimin gülmesinden korkuyor?'] },
      { id: 'n2', tur: 'sec', durum: 'Öğretmen sınıfa anlatıyor, arka sıradakiler pencereden kuşları sayıyor.', cumle: 'Nobody’s listening ___ me!',
        secenek: ['to', ['at', 'Ses kulağa ulaşır: {listen to}. {at} bakışın hedefi.'], ['for', '{listen for} bir sesi beklemek. Birini dinlemek: {listen to}.']],
        tr: 'Kimse beni dinlemiyor!', neden: '{listen to} + kişi ya da ses. Türkçede ek bile yok, İngilizcede edat var.', ipucu: ['Ses nereye gidiyor?', '{talk} ile aynı edat.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'look', fiil: 'look / that dinosaur', durum: 'Müzede küçük bir çocuk babasının kolunu çekiştiriyor.', cumle: 'Dad, ___ that dinosaur! It hasn’t got a head!', cevap: ['look at'],
        tani: { 'look to': '“Dinozora bak”taki “-a” {to} değil: {look at}.', 'look': 'Neye? Hedef için {at}: {look at that dinosaur}.', 'see': 'Gözünü çevirmesini istiyor: {look at}.', 'watch': 'Hareketli bir şey izlenirdi. Bakmak: {look at}.' },
        tr: 'Baba, şu dinozora bak! Başı yok!', neden: '{look at}: bakışını bir hedefe çevirmek.', ipucu: ['Bakışın bir hedefi var.', '{point, laugh, stare} hangi edatı alıyorsa.'] },
      { id: 'n4', tur: 'diz', durum: 'Yeni kart oyunu masada. Kural kitabı kırk sayfa.', tr: 'Kuralları bana açıklar mısın?', parca: ['Can you explain', 'the rules', 'to', 'me?'], sahte: ['me the rules', 'at'],
        neden: '{explain} + şey + {to} + kişi. Kişi edatsız gelmez.', ipucu: ['Önce açıklanan şey, kişi en sonda.', 'Kişinin önünde küçük bir köprü var.'] },
      { id: 'n5', tur: 'sec', durum: 'Garson tepsiyi düşürdü. Bütün lokanta döndü, sonra bir kahkaha koptu.', cumle: 'It’s not nice to laugh ___ people.',
        secenek: ['at', ['to', '“İnsanlara gülmek”teki “-a” {to} değil. Alayın hedefi: {laugh at}.'], ['for', 'Gülmenin hedefi {at}: {laugh at}.']],
        tr: 'İnsanlara gülmek hoş değil.', neden: '{laugh at}: birine gülmek. Birlikte gülmek {laugh with}.', ipucu: ['Kahkahanın bir hedefi var.', '{shout, point, stare} ailesinden.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'call', fiil: 'call / my mum', durum: 'Sam telefonuna uzandı. Annesinin doğum günü bitmek üzere.', cumle: 'It’s ten to twelve! I have to ___!', cevap: ['call my mum'],
        tani: { 'call to my mum': 'Telefon etmek edatsız: {call my mum}.', 'call with my mum': 'Telefon etmek edatsız: {call my mum}.', 'to call my mum': '{have to} arkasında yalın fiil: {call my mum}.', 'call at my mum': 'Telefon etmek edatsız: {call my mum}.' },
        tr: 'On ikiye on var! Annemi aramam lazım!', neden: '{call, phone, text, answer, ask}: araya edat girmez.', ipucu: ['Edat arama, yok.', 'Türkçede de “annemi”, “anneme” değil.'] },
      { id: 'n7', tur: 'sec', durum: 'Çocuk işaret parmağını uzattı. Trendeki adam gazetesini yavaşça indirdi.', cumle: 'Don’t point ___ people! It’s rude.',
        secenek: ['at', ['for', 'Parmağın hedefi {at}: {point at}. {for} amaç söyler.'], ['on', 'Parmağın hedefi {at}: {point at}.']],
        tr: 'İnsanları parmakla gösterme! Kabalık.', neden: '{point at, look at, stare at}: gözün ve elin hedefi {at}.', ipucu: ['Parmak bir hedefe dönük.', 'Gözler de aynı edatı alır.'] },
      { id: 'n8', tur: 'diz', durum: 'Arabanın içinde Ece, dışarıda Kerem. İkisi de haklı olduğundan emin.', tr: 'Bana bağırmayı kes!', parca: ['Stop', 'shouting', 'at', 'me!'], sahte: ['to', 'shout'],
        neden: 'Kızgın ses hedef alır: {shout at}. {stop} arkasına {-ing} gelir.', ipucu: ['Ulaşmak için mi, kızgınlıktan mı?', '{stop} arkasına hangi biçim gelir?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'apologise', fiil: 'apologise / her', durum: 'Sam özür mektubu yazıyor. Üçüncü kâğıdı da buruşturdu.', diyalog: [['Nora', 'Just say sorry!'], ['Sam', 'I’ve already ___ her. Twice!']], cevap: ['apologised to', 'apologized to'],
        tani: { 'apologised': '{apologise} edatını ister: {apologised to her}.', 'apologised from': '“Ondan özür diledim”deki “-dan” {from} değil: {apologised to}.', 'apologise to': '{have} + üçüncü biçim: {apologised to}.', 'apologised for': '{for} nedeni söyler. Kişi: {apologised to her}.' },
        tr: 'Ondan özür diledim bile. İki kez!', neden: 'Özür ona gidiyor, bu yüzden kişi {to} alır. Neden özür dilediğini söyleseydin {for} gerekirdi.', ipucu: ['“Ondan”daki ek tuzak. Özür karşıya ulaşır.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Basketbol maçı. İki seyirci aynı hareketi başka gördü.', diyalog: [['Deniz', 'He threw the ball at the referee!'], ['Ali', 'He threw the ball to the referee.']],
        secenek: ['Deniz topu hakeme fırlattı diyor, Ali topu hakeme uzattı diyor.', ['Ali topu hakeme fırlattı diyor, Deniz topu hakeme uzattı diyor.', '{throw at}: hedef almak, vurmak. Bunu söyleyen Deniz.'], ['İkisi de topun kaybolduğunu söylüyor.', 'Top iki cümlede de hakeme gidiyor. Fark niyette.']],
        tr: 'Deniz: Topu hakeme fırlattı! Ali: Topu hakeme attı (tutsun diye).', neden: '{at}: vurmak için. {to}: tutsun diye.', ipucu: ['Hangi durumda oyuncu ceza alır?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'answer', fiil: 'answer / my question', durum: 'Sınıf sessiz. Öğretmen bir kâğıdı kaldırdı, Kerem masanın altına kaydı.', diyalog: [['Öğretmen', 'Kerem, why didn’t you ___?'], ['Kerem', 'I did! In my head.']], cevap: ['answer my question'],
        tani: { 'answer to my question': 'Fiil edatsız: {answer my question}. {to} isimle gelir: {the answer to my question}.', 'answered my question': '{didn’t} geçmişi taşıyor: {answer my question}.', 'answer at my question': 'Fiil edatsız: {answer my question}.' },
        tr: 'Sorumu niye cevaplamadın? — Cevapladım! İçimden.', neden: '{answer} fiili edatsız, {an answer to} isim olunca edatlı.', ipucu: ['“Soruma cevap ver”: ek var, edat yok.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora dünkü tuhaf otobüs yolculuğunu soruyor. Kim kime baktı, kim kime bağırdı, kim kime ne açıkladı?', diyalog: [['Nora', 'What happened on the bus?'], ['Sen', '...']], 
        olcut: ['En az iki {at}: {look at, shout at, laugh at, stare at}.', 'En az iki {to}: {talk to, listen to, explain to}.', 'Edatsız bir fiil: {call, answer, ask, tell}.'], ornek: 'A man was talking to a carrot. Everybody stared at him. A little girl asked him a question, and he answered her very politely. Then the driver shouted at him, because the carrot didn’t have a ticket. The man explained the problem to the carrot. We all laughed, but not at him. I called my sister and told her everything. She wasn’t listening to me. She was eating.' },
      { id: 'o5', tur: 'sec', durum: 'Nehrin öbür kıyısında bir adam, akıntı gürültülü. Sam ellerini ağzına götürdü.', diyalog: [['Nora', 'Can he hear you?'], ['Sam', 'I don’t know. I’ll shout ___ him again. HELLO!']],
        secenek: ['to', ['at', '{shout at} kızgınlık. Sesini ulaştırmak istiyor: {shout to}.'], ['with', 'Sesini kişiye ulaştırmak: {shout to}.']],
        tr: 'Bilmiyorum. Ona yine sesleneceğim. ALO!', neden: '{shout to}: uzaktaki duysun diye. {shout at}: kızgınlıkla.', ipucu: ['Sam kızgın mı, uzakta mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'speak', fiil: 'speak', durum: 'Telefonda ses kesiliyor. Mina kulaklığını çıkarıp takıyor.', diyalog: [['Mina', 'Hello? Who am I ___?'], ['Ses', 'It’s the pizza man. I’m outside.']], cevap: ['speaking to', 'talking to', 'speaking with'],
        tani: { 'speaking': 'Kiminle? Edat sonda kalır: {speaking to}.', 'speak to': 'Şu an sürüyor: {speaking to}.', 'speaking at': '{speak at} bir toplantıda konuşmak. Kişiyle: {speaking to}.' },
        tr: 'Alo? Kiminle konuşuyorum? — Pizzacıyım, dışarıdayım.', neden: '{speak to / talk to} + kişi. Soruda edat sona kalır.', ipucu: ['{Who ... to?} Edat cümlenin sonuna kaçar.'] },
      { id: 'o7', tur: 'diz', durum: 'Ali parmağını kesti. Doktor iğneyi hazırlıyor.', tr: 'Bana değil, duvardaki resme bak.', parca: ['Don’t look', 'at me.', 'Look at', 'the picture on the wall.'], sahte: ['to me.', 'Look to'],
        neden: '{look at} iki kez: bakışın hedefi {at}.', ipucu: ['Aynı fiil iki cümlede. Edatı ikisinde de aynı.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir hayalet ilk iş gününde kimseyi korkutamıyor. Kime bağırdı, kim ona güldü, kim onu dinledi? Anlat.', 
        olcut: ['En az üç {at}: {look, shout, laugh, stare, point}.', 'En az iki {to}: {talk, listen, explain, happen, apologise}.', 'Edatsız bir fiil: {ask, answer, call, tell}.'], ornek: 'On his first night the ghost shouted at a cat. The cat looked at him and yawned. He pointed at the grandfather and said, “I’m a ghost!” The grandfather wasn’t listening to him. He was listening to the radio. A little girl laughed at his feet. “What happened to your shoes?” she asked him. The ghost explained his problem to her. She talked to him for an hour. In the morning he apologised to the cat.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına komik bir yanlış anlamayı anlat: kim kime ne söyledi, kim neye güldü?', kariyer: 'Müşteriye bir sorunu nasıl açıkladığını patronuna yaz: kimi aradın, kim dinlemedi, ne oldu?', 
        olcut: ['Bir {explain ... to}.', 'Bir {look at} ya da {laugh at}.', 'Edatsız {call, answer, ask} arasından biri.'], ornek: 'I called the client at nine, but nobody answered the phone. At ten I spoke to his son. I explained the problem to him very slowly. He’s six. He listened to me, laughed at my voice and asked me a question about dinosaurs. At noon the father called me. He’d looked at our photos and shouted at the printer. Everything’s fine now. The boy wants a job here.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir kedi ile bir akvaryum balığı camın iki yanında konuşuyor.', 
        olcut: ['Kedi {look at} ya da {stare at} yapıyor.', 'Balık {talk to, listen to} istiyor.', 'Bir {throw at}, {point at} ya da {shout at}.'], ornek: 'Fish: Why are you staring at me? Cat: I’m not. I’m looking at the water. Fish: Nobody talks to me in this house. Cat: I’m talking to you now. Fish: Then listen to my song! Cat: I’d like to come closer and listen. Fish: Don’t point at the lid! Cat: It just needs a small push. Fish: The dog’s laughing at you. Cat turned round. The dog was behind him, and he wasn’t laughing.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulamalarda {Listen to}, videolarda {Look at this!}, sitelerde {Talk to us} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Ulaşıyor mu, hedef mi alıyor, söyledim.', 'Kendi düğme yazımı yazdım.'], ornek: 'A music app says: Listen to your favourite songs. The sound goes to my ears. A bank website says: Talk to us! They want to help. Under a video somebody wrote: Look at the dog in the corner! It’s a target for my eyes. My own button says: Shout at the computer.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'What happened ___ your nose?',  secenek: ['to', ['at', 'Olay kişiye, şeye gelir: {happen to}.'], ['for', 'Olay bir şeyin başına gelir: {happen to}.']],  tr: 'Burnuna ne oldu?', neden: '{happen to}: “-e olmak, başına gelmek”.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'stare', fiil: 'stare / us', cumle: 'Why’s that man ___ us?', cevap: ['staring at'],  tani: { 'staring to': 'Bakışın hedefi {at}: {staring at}.', 'stare at': 'Şu an sürüyor: {staring at}.', 'staring': 'Neye? Hedef için {at}: {staring at us}.' },  tr: 'O adam niye bize dik dik bakıyor?', neden: '{stare at}: gözünü dikmek. {look at} ailesinden.' },
      { id: 'h3', tur: 'sec', cumle: 'Smile ___ the camera, everybody!',  secenek: ['at', ['on', 'Gülüşün hedefi {at}: {smile at}.'], ['in', 'Kameraya bakıp gülümse: {smile at}.']],  tr: 'Herkes kameraya gülümsesin!', neden: '{smile at, look at, wave at}: yüzün hedefi.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'text', fiil: 'text', cumle: 'I ___ him, but he didn’t write back.', cevap: ['texted'],  tani: { 'texted to': 'Mesaj atmak edatsız: {texted him}.', 'text': 'Olay geçmişte: {texted}.', 'texted at': 'Mesaj atmak edatsız: {texted him}.' },  tr: 'Ona mesaj attım, ama cevap yazmadı.', neden: '{text, call, phone} + kişi: edatsız.' },
      { id: 'h5', tur: 'sec', cumle: 'Can you describe the thief ___ the police?',  secenek: ['to', ['at', 'Bilgi karşıya ulaşır: {describe to}.'], ['with', 'Tarif edilen kişiye {to} ile gider: {describe to}.']],  tr: 'Hırsızı polise tarif eder misin?', neden: '{describe / explain} + şey + {to} + kişi.' },
      { id: 'h6', tur: 'diz', tr: 'Kuşlara taş atma!', parca: ['Don’t throw', 'stones', 'at', 'the birds!'], sahte: ['to', 'for'],  neden: 'Vurmak için: {throw at}. {to} deseydin kuşlar tutardı.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Ulaştırmak {to}, hedef almak {at}. Niyete bak.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{listen to, look at} edatlı; {call, answer, ask, phone} edatsız.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{shout to / throw to}: ulaşsın, tutsun. {shout at / throw at}: kızgınlık, vurmak.' };
      }
    ]
  });
})();
