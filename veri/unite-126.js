/* Ünite 126: to, at, in, into (gidiş ve varış) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] to, at, in, into */
  var G1 = {
    gunluk: [['We arrived ___ the party with a huge cake.', 'at', 'to', '{arrive} {to} almaz. Olaylarda {at}.', 'in', 'Parti bir olay: {arrive at}.', 'Partiye kocaman bir pastayla vardık.'], ['I’m going ___ the dentist on Monday.', 'to', 'at', '{at the dentist’s} orada durmak. Gidiş: {to}.', 'in', 'Gidiş için {to}: {go to the dentist}.', 'Pazartesi dişçiye gidiyorum.'], ['The frog jumped ___ the water.', 'into', 'at', '{at} hedef almak gibi. Suyun içine: {into}.', 'for', '{for} yer değiştirmeyi anlatmaz. İçine: {into}.', 'Kurbağa suya atladı.'], ['When did they arrive ___ Türkiye?', 'in', 'to', '{arrive} {to} almaz. Ülkelerde {in}.', 'at', 'Ülke bir nokta değil, geniş: {in}.', 'Türkiye’ye ne zaman vardılar?']],
    kariyer: [['Our guests arrive ___ the airport at ten.', 'at', 'to', '{arrive} {to} almaz. Havaalanı bir nokta: {at}.', 'on', 'Yüzeye değil, bir noktaya varılır: {arrive at}.', 'Misafirlerimiz havaalanına onda varıyor.'], ['Can you come ___ my office, please?', 'to', 'at', '{at my office} orada durmak. Gelmek: {come to}.', 'for', '{for} amaç söyler: {come for tea}. Hedef: {come to}.', 'Ofisime gelir misiniz lütfen?'], ['She walked ___ the room and everybody stopped talking.', 'into', 'at', 'Kapıdan içeri: {into}.', 'for', 'Kapıdan içeri girmek: {into}.', 'Odaya girdi ve herkes sustu.'], ['The new boss arrives ___ Izmir tomorrow.', 'in', 'to', '{arrive} {to} almaz. Şehirlerde {in}.', 'at', 'Şehir geniş: {arrive in}.', 'Yeni patron yarın İzmir’e varıyor.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] fiiliyle yaz */
  var G2 = [['What time do you ___ work?', 'get / work', ['get to'], 'arrive to', '{arrive} {to} almaz. Burada {get to}.', 'İşe kaçta varıyorsun?'], ['Have you ever ___ London?', 'be / London', ['been to'], 'been in', 'Gidip gördün mü? {been to}.', 'Hiç Londra’ya gittin mi?'], ['Text me when you ___.', 'get / home', ['get home'], 'get to home', '{home} önüne {to} almaz.', 'Eve varınca bana yaz.'], ['It’s hot. Let’s ___ the pool!', 'jump / the pool', ['jump into', 'jump in'], 'jump at', 'Suyun içine: {jump into}.', 'Hava sıcak. Hadi havuza atlayalım!']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] binmek, inmek, çıkmak */
  var G3 = [['Get ___ the bus at the next stop.', 'off', 'out', '{get out of} araba için. Otobüsten inmek: {get off}.', 'from', 'Kalıp {get off the bus}.', 'Bir sonraki durakta otobüsten in.'], ['She got ___ the taxi and lost a shoe.', 'out of', 'off', '{get off} otobüs, tren, uçak için. Taksiden: {out of}.', 'from', 'Kalıp {get out of} + araba.', 'Taksiden indi ve bir ayakkabısını kaybetti.'], ['We got ___ the wrong train again!', 'on', 'at', 'Trene binmek: {get on}.', 'to', '{get to} varmak demek. Binmek: {get on}.', 'Yine yanlış trene bindik!'], ['Take the cake ___ the oven, please.', 'out of', 'off', 'Fırının içinden: {out of}.', 'out', '{of} gerekir: {out of the oven}.', 'Pastayı fırından çıkar lütfen.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 126,
    slogan: 'Eve git, otele var, arabaya bin',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı yolculuk, dört kelime. Bir **ok** çizebilirsin, bir **nokta** koyabilirsin, bir **kapıdan** girebilirsin. Fiili değiştir, edata ne oluyor bak.',
      gruplar: [['Fiil', ['go', 'arrive', 'get']], ['Nereye?', ['otel', 'Ankara', 'ev']]],
      kur: function (s) {
        return [
          [{ parca: ['We ', ['went', 'p-ing'], ' ', ['to', 'p-s'], ' the hotel.'], tr: 'Otele gittik. (ok: hedefe doğru)' }, { parca: ['We ', ['went', 'p-ing'], ' ', ['to', 'p-s'], ' Ankara.'], tr: 'Ankara’ya gittik.' }, { parca: ['We ', ['went', 'p-ing'], ' home.'], tr: 'Eve gittik. (edat yok!)' }],
          [{ parca: ['We ', ['arrived', 'p-ing'], ' ', ['at', 'p-s'], ' the hotel.'], tr: 'Otele vardık. (nokta)' }, { parca: ['We ', ['arrived', 'p-ing'], ' ', ['in', 'p-s'], ' Ankara.'], tr: 'Ankara’ya vardık. (şehir geniş)' }, { parca: ['We ', ['arrived', 'p-ing'], ' home.'], tr: 'Eve vardık. (edat yok!)' }],
          [{ parca: ['We ', ['got', 'p-ing'], ' ', ['to', 'p-s'], ' the hotel at six.'], tr: 'Otele altıda vardık. (konuşma dili)' }, { parca: ['We ', ['got', 'p-ing'], ' ', ['to', 'p-s'], ' Ankara at six.'], tr: 'Ankara’ya altıda vardık.' }, { parca: ['We ', ['got', 'p-ing'], ' home at six.'], tr: 'Eve altıda vardık. (edat yok!)' }]
        ][s[0]][s[1]];
      },
      sonuc: '{go / come / get} + {to}: hedefe giden **ok**. {arrive} + {at} (yer, bina, olay) ya da {in} (şehir, ülke): varılan **nokta**. {home} önünde hiçbiri yok. İçeri girmek {into}.'
    },
    ogren: {
      sezdir: 'Türkçede “otele gittim” de, “otele vardım” da aynı ekle biter. O yüzden dile ilk gelen {arrive to} olur. İngilizcede {arrive} varışı bir ok değil, ayağını bastığın yer gibi görür: {arrive at the hotel}, {arrive in Rome}. Ok çizen fiiller {go, come, get, travel}: {to}.',
      mantik: [
        'Ayırt eden soru: **Yolu mu çiziyorsun, vardığın yeri mi söylüyorsun?** Yol çizen fiil {to} ister: {go to}. Varış ise bir yerdir; {arrive} bu yüzden yerin kelimesini alır: {at} ya da {in}. Bir eşikten geçiyorsan {into}.',
        '{to}: hedef. {go to work, come to the party, welcome to Bursa, a trip to Rome}. Deneyimde de {to}: {I’ve been to Rome} (gittim, döndüm). {arrive at the airport}, {arrive in Italy}. {get to} aynı işi konuşma dilinde görür: {How do I get to the station?}',
        '{into}: dışarıdan içeriye. {go into the room, get into the car, fall into the water}. Tersi {out of}: {get out of the car}. Otobüs, tren, uçak için {get on} ve {get off}. {home, here, there} yalın: {go home, come here, get there}.'
      ],
      kurulum: [
        ['Hedef', 'go to school, come to Izmir', 'fiil + to + yer'],
        ['Varış', 'arrive at the station / in Izmir', 'arrive + at / in'],
        ['Konuşma dili', 'get to the station', 'get to + yer'],
        ['İçeri, dışarı', 'get into, out of the car', 'into / out of'],
        ['Yalın', 'go home, get there', 'home, here, there']
      ],
      kullanim: [
        { ad: 'Bir yere gitmek', ac: 'Okul, iş, parti, ülke: hedefte {to} var.', gunluk: [['Are you coming to the party?', 'Partiye geliyor musun?']], kariyer: [['I go to work by bus.', 'İşe otobüsle gidiyorum.']] },
        { ad: 'Varmak', ac: '{arrive}: bina ve olayda {at}, şehir ve ülkede {in}.', gunluk: [['We arrived in Rome at midnight.', 'Roma’ya gece yarısı vardık.']], kariyer: [['The boxes arrived at the office today.', 'Koliler ofise bugün ulaştı.']] },
        { ad: 'Yol sormak', ac: 'Konuşurken {get to} en kolayı.', gunluk: [['How do I get to the museum?', 'Müzeye nasıl giderim?']], kariyer: [['What time do you get to work?', 'İşe kaçta varıyorsun?']] },
        { ad: 'Girmek, binmek', ac: '{into} ve {out of}, araçlarda {on} ve {off}.', gunluk: [['The cat ran into the kitchen.', 'Kedi mutfağa koştu.']], kariyer: [['Get off the train at the next stop.', 'Bir sonraki durakta trenden inin.']] },
        { ad: 'Gidip görmüş olmak', ac: '{have been to}: gittim, döndüm.', gunluk: [['Have you ever been to Venice?', 'Hiç Venedik’e gittin mi?']], kariyer: [['I’ve never been to that office.', 'O ofise hiç gitmedim.']] }
      ],
      yazim: [
        ['into', 'Tek kelime. in to iki ayrı iş: She came in to say hello.'],
        ['on to / onto', 'Yüzeye doğru hareket: The cat jumped onto the table.']
      ],
      tuzaklar: [
        { yanlis: 'We arrived to the airport late.', dogru: 'We arrived at the airport late.', neden: '“Havaalanına vardık”taki “-a” eki {to} çağırır. {arrive} varılan noktayı söyler: {at}.' },
        { yanlis: 'I’m tired. Let’s go to home.', dogru: 'I’m tired. Let’s go home.', neden: '{home} “eve” anlamını içinde taşır. Önüne edat almaz: {go home, get home}.' },
        { yanlis: 'Have you ever been in Paris? Just for a holiday?', dogru: 'Have you ever been to Paris? Just for a holiday?', neden: '“Gidip gördün mü?” diye soruyorsan {been to}. {in} o sırada orada olmaktır.' },
        { yanlis: 'He got in the bus and fell asleep.', dogru: 'He got on the bus and fell asleep.', neden: 'İçinde yürünen araca {get on}, küçük arabaya {get in / into}.' },
        { yanlis: 'She went to there alone.', dogru: 'She went there alone.', neden: '{there} ve {here} “oraya, buraya” demek. {to} zaten içlerinde.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Kerem mesaj attı, arkadan bavul tekerleği sesi geliyor. Ne diyor?', dinle: 'We’ve just arrived at the station.',
        secenek: ['İstasyona az önce vardık.', ['İstasyona gitmek üzere yola çıkıyoruz.', '{arrive} varmak demek. Yola çıkmak {leave} olurdu.'], ['İstasyondan az önce ayrıldık.', 'Ayrılmak {leave the station}. {arrive at}: ayağını oraya bastın.']],
        tr: 'İstasyona az önce vardık.', neden: '{arrive at} + yer: “-e varmak”. Yolun bittiği yer.', ipucu: ['{arrive}: yolun sonu mu, başı mı?', '{at} varılan noktayı gösteriyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Nora valizini sürüklüyor, gözleri yarı kapalı. Üç uçak değiştirmiş.', cumle: 'I arrived ___ Ankara at four in the morning.',
        secenek: ['in', ['to', '{arrive} yanına {to} almaz. Şehirler geniş: {in Ankara}.'], ['on', 'Şehrin üstüne değil, içine varılır: {arrive in Ankara}.']],
        tr: 'Ankara’ya sabahın dördünde vardım.', neden: '{arrive in} + şehir ya da ülke. Bina olsaydı {at} derdik.', ipucu: ['Türkçedeki “-ya” ekine güvenme.', 'Şehir bir nokta mı, alan mı?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get / the castle', durum: 'Turist elinde harita, sana doğru geliyor. Haritayı ters tutuyor.', cumle: 'Excuse me, how do I ___ the castle?', cevap: ['get to'],
        tani: { 'arrive to': '{arrive} {to} almaz. Yol sorarken {get to} kullan.', 'get': 'Hedef için {to} gerekir: {get to the castle}.', 'get in': 'İçeri girmek değil, oraya ulaşmak: {get to}.', 'get at': 'Hedefe giden ok: {get to}.' },
        tr: 'Affedersiniz, kaleye nasıl giderim?', neden: '{get to} + yer: “-e ulaşmak”. Yol sormanın en doğal hâli.', ipucu: ['Üç harfli bir fiil, iki harfli bir edat.', 'Hedefe bir ok çiz.'] },
      { id: 'n4', tur: 'diz', durum: 'Gece on iki. Partide yalnızca sen, Ece ve bir palyaço kaldınız.', tr: 'Çok geç oldu. Hadi eve gidelim.', parca: ['It’s really late.', 'Let’s', 'go', 'home.'], sahte: ['to', 'at'],
        neden: '{home} yönü içinde taşır, edat istemez: {go home}.', ipucu: ['“Eve” kelimesinin eki {home} içinde saklı.', 'Fazladan iki küçük parça var, ikisini de kullanma.'] },
      { id: 'n5', tur: 'sec', durum: 'Kuş açık pencereden girdi, avizenin etrafında dönüyor.', cumle: 'A bird has just flown ___ my bedroom!',
        secenek: ['into', ['at', '{fly at} üstüne saldırmak olurdu. Dışarıdan içeriye: {into}.'], ['on', 'Odanın üstüne konmadı, içine girdi: {into}.']],
        tr: 'Az önce yatak odama bir kuş girdi!', neden: '{into}: dışarıdan içeriye hareket. Tersi {out of}.', ipucu: ['Pencereden odaya: sınırı geçti.', '{in} ile {to} birleşince ne olur?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be / Japan', durum: 'Uçakta tanıştığın kadın seyahat dergisi yazarı. Sen de anlatıyorsun.', cumle: 'I’ve never ___ Japan, but I love the food.', cevap: ['been to'],
        tani: { 'been in': 'Hiç gitmedin: ziyaret için {been to}.', 'been': 'Yer adından önce {to} gerekir: {been to Japan}.', 'gone to': '{gone to} “gitti, hâlâ orada” demek. Deneyim: {been to}.' },
        tr: 'Japonya’ya hiç gitmedim ama yemeklerine bayılırım.', neden: 'Deneyim: {have been to}. Gittim ve döndüm.', ipucu: ['{be} fiilinin üçüncü biçimi.', 'Ziyaret edilen yer bir hedef: ok işareti.'] },
      { id: 'n7', tur: 'sec', durum: 'Taksi durdu, sürücü kapıyı açtı. Yağmur yağıyor, elinde altı poşet var.', cumle: 'Quick, get ___ the car!',
        secenek: ['into', ['on', '{get on} otobüs, tren, uçak için. Küçük arabaya {get into} ya da {get in}.'], ['at', 'Arabanın içine gireceksin: {get into}.']],
        tr: 'Çabuk, arabaya bin!', neden: 'Arabaya, taksiye binmek: {get into}. İnmek {get out of}.', ipucu: ['Eğilip içine giriyorsun.', 'Otobüsteki kelime burada olmaz.'] },
      { id: 'n8', tur: 'diz', durum: 'Rehber mikrofonu aldı, gülümsedi. Otobüsün camında deniz var.', tr: 'Dünyanın en küçük köyüne hoş geldiniz!', parca: ['Welcome', 'to', 'the smallest village', 'in the world!'], sahte: ['at', 'into'],
        neden: '{welcome to} + yer: “-e hoş geldiniz”.', ipucu: ['“Köy-**e** hoş geldiniz”: hedef var.', '{Welcome} tek başına başta, arkasından ok gelir.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'arrive', fiil: 'arrive / the hotel', durum: 'Mina uçaktan indi. Annesi uyumamış, telefonun başında bekliyor.', diyalog: [['Anne', 'Did you have a good flight?'], ['Mina', 'Yes, we ___ the hotel ten minutes ago.']], cevap: ['arrived at'],
        tani: { 'arrived to': '{arrive} {to} almaz. Otel bir nokta: {arrived at}.', 'arrived in': 'Şehirde {in}, otelde {at}: {arrived at}.', 'arrive at': 'On dakika önce oldu: {arrived at}.', 'arrived': 'Yer adından önce edat gerekir: {arrived at the hotel}.' },
        tr: 'Evet, otele on dakika önce vardık.', neden: '{arrive at} + bina. {ago} da geçmişi getirir.', ipucu: ['Fiil geçmişte, otel bir nokta.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi Roma’dan söz ediyor. Birinin valizi hâlâ kapıda duruyor.', diyalog: [['Sam', 'Ece’s been to Rome.'], ['Nora', 'Ece’s gone to Rome.']],
        secenek: ['Sam’a göre Ece gidip dönmüş, Nora’ya göre şu an orada.', ['Nora’ya göre Ece gidip dönmüş, Sam’a göre şu an orada.', '{been to}: gitti ve döndü. Bunu söyleyen Sam.'], ['İkisine göre de Ece Roma’ya hiç gitmemiş.', '{never} yok. İki cümlede de yolculuk gerçekleşmiş.']],
        tr: 'Sam: Ece Roma’ya gitmişliği var. Nora: Ece Roma’ya gitti (dönmedi).', neden: '{been to} deneyim, {gone to} yokluk bildirir.', ipucu: ['Hangisi Ece’yi bugün arasa kapıda bulur?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get / the bus', durum: 'Otobüste yanındaki yolcu telaşla camdan bakıyor. Sen yolu biliyorsun.', diyalog: [['Yolcu', 'Is this the stop for the hospital?'], ['Sen', 'Yes, you have to ___ here!']], cevap: ['get off', 'get off the bus'],
        tani: { 'get out': 'Büyük araçtan inmek {get off}. {get out} araba için.', 'get out of the bus': 'Büyük araçtan inmek {get off}. {get out of} araba için.', 'get down': 'Türkçedeki “inmek” gibi düşünme: {get off}.', 'go off': 'Araçtan inmek: {get off}.' },
        tr: 'Evet, burada inmeniz lazım!', neden: 'Otobüs, tren, uçak: {get on} bin, {get off} in.', ipucu: ['{get on}un tersi. İki kelime.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ilk kez şehrine geliyor. Ona adım adım anlat: nereye varacak, neye binecek, nerede inecek, senin evine nasıl gelecek?', diyalog: [['Nora', 'How do I get to your place?'], ['Sen', '...']], 
        olcut: ['Bir {arrive at} ya da {arrive in}.', '{get on} ve {get off}, ya da {get into} ve {get out of}.', 'Bir {get to} ve edatsız {home} ya da {there}.'], ornek: 'You’ll arrive in Izmir at noon. First, get on the blue train and get off at the third stop. Then go to the bus stop outside. When you get to the park, call me. Don’t get into a taxi, because it’s only five minutes on foot. My cat will run out of the house. Don’t worry, she always comes home. You’ll be there by one!' },
      { id: 'o5', tur: 'sec', durum: 'Müdür yardımcısı kolundaki saate bakıyor. Öğretmenler odası boş.', diyalog: [['Müdür', 'What time do you usually get ___ school?'], ['Kerem', 'At eight. Well, ten past eight.']],
        secenek: ['to', ['at', '{at school} orada olmaktır. Varış için {get to}.'], ['in', '{get in} içeri girmek olurdu. “Okula varmak”: {get to school}.']],
        tr: 'Okula genelde kaçta varırsın?', neden: '{get to}: bir yere varmak. {arrive at} ile aynı iş.', ipucu: ['{get} hedefe ok çizer. {arrive} ise nokta koyar.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get / home', durum: 'Ece bütün gün gezdi, ayakkabılarını eline aldı. Kapıda babası var.', diyalog: [['Baba', 'When did you ___?'], ['Ece', 'Two minutes ago. Can I sleep now?']], cevap: ['get home'],
        tani: { 'get to home': '{home} önüne {to} almaz: {get home}.', 'get at home': 'Varış yalın: {get home}.', 'got home': '{did} geçmişi taşıyor, fiil yalın: {get home}.', 'arrive to home': '{home} önüne edat almaz: {arrive home}, burada {get home}.' },
        tr: 'Eve ne zaman geldin?', neden: '“Eve vardın” derken “-e” eki {to} dedirtir. {home} yönü kendi içinde taşır, edat almaz.', ipucu: ['Eve varmak. Fiil {did} yüzünden yalın.'] },
      { id: 'o7', tur: 'diz', durum: 'Ali kahvesini gazeteye döktü. Kedi koşarak kaçıyor.', tr: 'Kedi kutudan atladı ve pencereye koştu.', parca: ['The cat jumped', 'out of', 'the box and ran', 'to the window.'], sahte: ['out from of', 'at'],
        neden: 'Kedi önce kutudan çıktı, sonra pencereye yöneldi. Çıkışı {out of}, varılacak yeri {to} söyler.', ipucu: ['“-dan dışarı”: iki kelime. Hedef için ayrı bir edat.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir mektup postadan evine kadar yolculuk ediyor. Yolunu mektubun ağzından anlat: nerelere gitti, neye bindi, ne zaman vardı?', 
        olcut: ['Bir {into} ve bir {out of}.', 'Bir {arrive at} ve bir {arrive in}.', 'Bir {get to} ve edatsız {home} ya da {there}.'], ornek: 'I fell into a red box on a Tuesday. It was dark. A man took me out of the box and put me into a bag. We went to a big building with a thousand other letters. I got on a plane and arrived in Berlin. Nobody wanted me there. Wrong city! I went back to Ankara and arrived at a small post office. When I finally got to the right house, the family wasn’t there. They’d gone to Berlin.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına evine nasıl geleceğini anlatan bir mesaj yaz: araç, durak, kapı, komik bir işaret.', kariyer: 'Yurt dışından gelen bir müşteriye havaalanından ofise yolu tarif et.', 
        olcut: ['{get on, get off} ya da {get into, get out of}.', '{arrive at} ya da {arrive in}.', '{get to} ve {there} ya da {here}.'], ornek: 'Welcome to Izmir! When you arrive at the airport, don’t get into the first taxi. Go to exit three and get on the train. Get off at the fourth stop. When you come out of the station, you’ll see a giant blue shoe. Our office is behind it. If you get there early, ask for Mina. She’ll take you to the best breakfast in town.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir ev ile bir otel konuşuyor. Biri “bana dönerler”, öbürü “bana gelirler” diyor.', 
        olcut: ['Ev {come home, get home} diyor.', 'Otel {arrive at, come to} diyor.', 'Bir {go into} ya da {out of}.'], ornek: 'Hotel: Two hundred people arrived at my door today! House: Four people came home to me. Hotel: They come to me from all over the world. House: They go to you for a week. They come back to me for ever. Hotel: I’ve got a pool. House: I’ve got a dog. He runs out of the door when they get home. Hotel: Nobody runs when they arrive here. They ask for the wifi.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tabelalarda {Welcome to ...}, uygulamalarda {You have arrived at ...}, metroda {get off here for ...} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Ok mu, nokta mı, kapı mı, söyledim.', 'Kendi tabelamı yazdım.'], ornek: 'A sign at the airport says: Welcome to Istanbul. It’s an arrow to a place. My phone told me: You’ll arrive at your destination in four minutes. It’s a point. On the train I heard: Get off here for the museum. My own sign for my room: Welcome to the jungle. Don’t fall into the laundry.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'What time does your plane arrive ___ Paris?',  secenek: ['in', ['to', '{arrive} {to} almaz. Şehirlerde {in}: {arrive in Paris}.'], ['on', 'Şehir bir yüzey değil, geniş bir alan: {arrive in}.']],  tr: 'Uçağın Paris’e kaçta varıyor?', neden: '{arrive in} + şehir, ülke. Bina ve olayda {at}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'out', fiil: 'out / my pocket', cumle: 'The keys fell ___ my pocket.', cevap: ['out of'],  tani: { 'out from': 'Kalıp {out of}: içeriden dışarıya.', 'out': '{of} gerekir: {out of my pocket}.', 'from': 'Doğru bir cümle olur. Verilen {out} ile: {out of}.' },  tr: 'Anahtarlar cebimden düştü.', neden: '{out of}: içeriden dışarıya. Tersi {into}.' },
      { id: 'h3', tur: 'sec', cumle: 'Ali’s gone ___ the bank. He’ll be back soon.',  secenek: ['to', ['at', 'Giden bir ok var: {gone to}. {at the bank} orada durmak.'], ['for', '{for} amaç söyler. Gidilen yer: {gone to the bank}.']],  tr: 'Ali bankaya gitti. Birazdan döner.', neden: '{go to} + yer: hedef. Hâlâ orada.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'jump', fiil: 'jump / the box', cumle: 'The cat jumped ___ the box, and now I can’t see her.', cevap: ['into', 'in'],  tani: { 'on': 'Kutunun üstünde olsaydı görürdün: {into}.', 'at': 'Dışarıdan içeriye: {into}.', 'to': '{to} yalnızca yönü söyler. Kedi kutunun içinde: {into}.', 'onto': 'Üstüne çıksaydı görürdün. İçine: {into}.' },  tr: 'Kedi kutunun içine atladı, artık onu göremiyorum.', neden: 'Dışarıdan içeriye hareket: {into}. Tek kelime yazılır.' },
      { id: 'h5', tur: 'sec', cumle: 'Everybody got ___ the plane, but the pilot was missing.',  secenek: ['on', ['to', '{get to} “varmak” demek. Uçağa binmek: {get on}.'], ['at', 'Uçağa binmek: {get on}.']],  tr: 'Herkes uçağa bindi, ama pilot yoktu.', neden: 'İçinde yürünen araca {get on}, inerken {get off}.' },
      { id: 'h6', tur: 'diz', tr: 'Daha önce buraya hiç gelmedim.', parca: ['I’ve never', 'been', 'here', 'before.'], sahte: ['to', 'in'],  neden: '{here} yönü içinde taşır, {to} almaz.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Hedefe giden ok {to}, {arrive} sonrası {at} ya da {in}, kapıdan içeri {into}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{get to}, {get home}, {been to}: fiil ve edat tek parça gibi öğrenilir.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Büyük araçta {on / off}, arabada {into / out of}.' };
      }
    ]
  });
})();
