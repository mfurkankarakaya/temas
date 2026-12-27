/* Ünite 100: Sıfat ve zarf 1 (quick ile quickly) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, sıfat, zarf, zarf mı?, devam, TR, neden, isim hâli] */
  var SZ = {
    gunluk: [['She closed the door ', 'quiet', 'quietly', 1, '.', 'Kapıyı sessizce kapattı.', 'Kapatmak nasıl oldu?', 'quietness'], ['He’s a very ', 'careful', 'carefully', 0, ' driver.', 'Çok dikkatli bir şofördür.', 'Nasıl bir şoför?', 'care'], ['It’s raining ', 'heavy', 'heavily', 1, '.', 'Şiddetli yağmur yağıyor.', 'Nasıl yağıyor?', 'heaviness'], ['Please be ', 'quiet', 'quietly', 0, '. The baby’s asleep.', 'Lütfen sessiz ol. Bebek uyuyor.', '{be} arkasında: sen nasıl ol?', 'quietness'], ['They ran down the stairs ', 'quick', 'quickly', 1, '.', 'Merdivenden hızla indiler.', 'Nasıl indiler?', 'quickness']],
    kariyer: [['Please read the contract ', 'careful', 'carefully', 1, '.', 'Lütfen sözleşmeyi dikkatle oku.', 'Okumak nasıl olsun?', 'care'], ['We need a ', 'quick', 'quickly', 0, ' answer.', 'Hızlı bir cevaba ihtiyacımız var.', 'Nasıl bir cevap?', 'quickness'], ['She answered every question ', 'honest', 'honestly', 1, '.', 'Her soruyu dürüstçe cevapladı.', 'Nasıl cevapladı?', 'honesty'], ['There’s been a ', 'serious', 'seriously', 0, ' mistake with the order.', 'Siparişte ciddi bir hata oldu.', 'Nasıl bir hata?', 'seriousness'], ['The new manager speaks very ', 'slow', 'slowly', 1, '.', 'Yeni müdür çok yavaş konuşur.', 'Nasıl konuşur?', 'slowness']]
  };
  /* [sıfat, zarf, yazım nedeni, cümle başı, devam, TR] */
  var LY = [['angry', 'angrily', '{y} → {i}: {angrily}.', 'He looked at me ', ' and ate my chips.', 'Bana öfkeyle baktı ve patateslerimi yedi.'], ['happy', 'happily', '{y} → {i}: {happily}.', 'The dog slept ', ' in my suitcase.', 'Köpek bavulumda mutlu mutlu uyudu.'], ['terrible', 'terribly', '{-le} → {-ly}: {terribly}.', 'I’m ', ' sorry about your hat.', 'Şapkan için çok çok özür dilerim.'], ['careful', 'carefully', 'Sona {-ly}, iki {l} olur: {carefully}.', 'She carried the cake ', ' to the car.', 'Pastayı arabaya dikkatle taşıdı.'], ['easy', 'easily', '{y} → {i}: {easily}.', 'We found your house ', '. It’s the pink one.', 'Evini kolayca bulduk. Pembe olan.'], ['complete', 'completely', '{e} kalır: {completely}.', 'I ', ' forgot your birthday!', 'Doğum gününü tamamen unuttum!']];
  /* [cümle başı, doğru, sapma, devam, TR] zarf + sıfat / zarf + üçüncü biçim */
  var DERECE = [['It’s ', 'reasonably cheap', 'reasonable cheap', ' for a hotel with a pool.', 'Havuzlu bir otel için makul ölçüde ucuz.'], ['The exam was ', 'surprisingly easy', 'surprising easy', '.', 'Sınav şaşırtıcı derecede kolaydı.'], ['He was ', 'seriously ill', 'serious ill', ' last winter.', 'Geçen kış ciddi şekilde hastaydı.'], ['Your answer was ', 'perfectly clear', 'perfect clear', '.', 'Cevabın gayet açıktı.'], ['The street was ', 'completely empty', 'complete empty', '.', 'Sokak bomboştu.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 100,
    slogan: 'Sessiz komşu, sessizce',
    kesif: {
      tur: 'sinif',
      giris: 'Boşluktaki kelime neyi süslüyor: bir **ismi** mi (nasıl bir şey?), yoksa bir **işi** mi (nasıl yapıyor?)',
      soru: 'Neyi anlatıyor?',
      etiketler: [['sifat', 'İsmi: quiet'], ['zarf', 'İşi: quietly']],
      maddeler: [
        { f: 'Our neighbours are very ... people.', tr: 'Komşularımız çok sessiz insanlar.', k: 'sifat', cumle: 'Our neighbours are very quiet people.', ipucu: 'Nasıl insanlar? Bir ismi anlatıyorsun.' },
        { f: 'He opened the biscuits ... at midnight.', tr: 'Gece yarısı bisküviyi sessizce açtı.', k: 'zarf', cumle: 'He opened the biscuits quietly at midnight.', ipucu: 'Bisküvi mi sessiz, açma işi mi?' },
        { f: 'The library’s always ...', tr: 'Kütüphane her zaman sessizdir.', k: 'sifat', cumle: 'The library’s always quiet.', ipucu: 'Bir iş yok ortada: kütüphane nasıl bir yer?' },
        { f: 'She was singing ... to the baby.', tr: 'Bebeğe usulca şarkı söylüyordu.', k: 'zarf', cumle: 'She was singing quietly to the baby.', ipucu: 'Nasıl söylüyordu?' },
        { f: 'I need a ... place to work.', tr: 'Çalışmak için sessiz bir yer lazım.', k: 'sifat', cumle: 'I need a quiet place to work.', ipucu: 'Nasıl bir yer?' },
        { f: 'The cat moved ... towards the fish.', tr: 'Kedi balığa doğru sessizce ilerledi.', k: 'zarf', cumle: 'The cat moved quietly towards the fish.', ipucu: 'Nasıl ilerledi?' }
      ],
      sonuc: 'İsmi anlatan {quiet}: {a quiet place, It’s quiet}. İşi anlatan {quietly}: {She was singing quietly}. Türkçede “sessiz” ile “sessiz-ce” arasındaki fark, İngilizcede {-ly}.'
    },
    ogren: {
      sezdir: 'Türkçede “hızlı araba” da dersin, “hızlı koştu” da: aynı kelime iki işi görür. İngilizce ayrı kelime ister: {a quick lunch}, {She ate quickly}. Birini acele ettirirken tek başına {Quick!} diyebilirsin, ama bir işin nasıl yapıldığını anlatırken o {-ly} aranır.',
      mantik: [
        'Sor: neyi anlatıyorum? **İsmi** ya da {be} arkasında **özneyi** anlatıyorsan sıfat: {a careful driver, She’s careful}. **Fiili** anlatıyorsan zarf: {She drives carefully}. Zarfın yeri çoğu zaman cümlenin sonu, nesneden sonra: {He read the letter slowly}.',
        'Zarf başka bir **sıfatı** da açar: “ne kadar, hangi açıdan?” {surprisingly cheap, completely empty, terribly sorry}. Üçüncü biçimi de: {badly planned, well-known}. Bir uyarı: {friendly, lovely, lonely, silly, lively} {-ly} ile biter ama sıfattır.'
      ],
      kurulum: [
        ['Sıfat', 'a quick lunch / It was quick.', 'sıfat + isim, be + sıfat'],
        ['Zarf', 'We ate quickly.', 'fiil + ... + -ly'],
        ['Nesneyle', 'She opened the box slowly.', 'fiil + nesne + zarf'],
        ['Zarf + sıfat', 'It’s surprisingly cheap.', '-ly + sıfat'],
        ['Zarf + üçüncü biçim', 'The room was badly painted.', '-ly + üçüncü biçim']
      ],
      kullanim: [
        { ad: 'Nasıl yapıyor?', ac: 'İşi anlat: “-ce, -le, ... bir şekilde”.', gunluk: [['He plays the drums loudly at night.', 'Geceleri gürültüyle davul çalar.']], kariyer: [['Please check the list carefully.', 'Lütfen listeyi dikkatle kontrol et.']] },
        { ad: 'Nasıl bir şey?', ac: 'Bir ismi anlatıyorsan sıfat yeter, {-ly} gerekmez.', gunluk: [['That was a sudden change.', 'Ani bir değişiklikti.']], kariyer: [['Can I make a quick call?', 'Kısa bir telefon edebilir miyim?']] },
        { ad: 'Ne kadar?', ac: 'Zarf sıfatın sesini açar ya da kısar.', gunluk: [['I’m terribly sorry I’m late.', 'Geç kaldım, çok çok özür dilerim.']], kariyer: [['The test was surprisingly easy.', 'Sınav şaşırtıcı derecede kolaydı.']] },
        { ad: 'Cümlenin havası', ac: 'Başta durur, senin tavrını söyler.', gunluk: [['Luckily, nobody was hurt.', 'Neyse ki kimseye bir şey olmadı.']], kariyer: [['Unfortunately, we’re full tonight.', 'Ne yazık ki bu akşam doluyuz.']] },
        { ad: '-ly’li sıfatlar', ac: '{friendly, lovely, lonely, silly} zarf değil.', gunluk: [['What a friendly dog!', 'Ne cana yakın bir köpek!']], kariyer: [['She’s got a lovely voice.', 'Çok güzel bir sesi var.']] }
      ],
      yazim: [
        ['angry → angrily', 'Sondaki y harfi i olur: easily, happily, heavily.'],
        ['terrible → terribly', '-le gider, -ly gelir: simply, gently. Ama careful → carefully, iki l.']
      ],
      tuzaklar: [
        { yanlis: 'She speaks very slow and quiet.', dogru: 'She speaks very slowly and quietly.', neden: 'Türkçede “yavaş konuşur” derken ek yok. İngilizce fiili anlatırken {-ly} ister.' },
        { yanlis: 'He’s a carefully driver.', dogru: 'He’s a careful driver.', neden: '{driver} bir isim: “dikkatli” sıfat. {-ly} yalnızca “dikkatle sürer” derken.' },
        { yanlis: 'She read slowly the letter.', dogru: 'She read the letter slowly.', neden: 'Zarf fiille nesnesinin arasına girmez. Önce ne okudu, sonra nasıl.' },
        { yanlis: 'It’s surprising cheap.', dogru: 'It’s surprisingly cheap.', neden: '“Şaşırtıcı derecede ucuz”: sıfatı açan kelime zarf olur.' },
        { yanlis: 'He smiled friendly.', dogru: 'He smiled in a friendly way.', neden: '{friendly} zarfa benzer ama sıfattır. Fiille {in a friendly way}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'She closed the door quietly.', durum: 'Bebek nihayet uyudu. Annesi odadan çıkarken ne yapmış?', secenekTr: true,
        secenek: ['Kapıyı sessizce kapatmış.', ['Kapıyı hızla kapatmış.', 'O {quickly} olurdu. {quietly}: sessizce.'], ['Sessiz bir kapı almış.', '{closed the door}: kapıyı kapattı. {quietly} işi anlatıyor.']],
        tr: 'Kapıyı sessizce kapattı.', neden: '{quietly}: kapatmanın nasıl olduğunu söyler.', ipucu: ['Son kelime işin nasıl yapıldığını söylüyor.', 'Bebeği uyandırmamak için ne gerekir?'] },
      { id: 'n2', tur: 'sec', durum: 'Taksidesin, şoför her kavşakta iki kere bakıyor. İçin rahat.', cumle: 'He’s a very ___ driver.',
        secenek: ['careful', ['carefully', 'Nasıl bir şoför? İsmi anlatıyorsun: {careful}.'], ['care', '{care} isim ya da fiil. İsimden önce sıfat: {careful}.']],
        tr: 'Çok dikkatli bir şoför.', neden: '{driver} isim, onu anlatan sıfat: {careful}. İş anlatsaydın: {He drives carefully}.', ipucu: ['Boşluktan sonraki kelime bir isim.', '“Nasıl bir şoför?”'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'slow', fiil: 'slow', durum: 'Yeni başladığın dilde biri sana makine gibi konuşuyor. Elini kaldırıyorsun.', cumle: 'Sorry, could you speak more ___, please?', cevap: ['slowly'],
        tani: { slow: 'Konuşma işini anlatıyorsun: {slowly}.', slower: '{more} zaten var: {more slowly}.', slowy: '{slow} + {-ly}: {slowly}.', sloly: '{w} kalır: {slowly}.' },
        tr: 'Pardon, biraz daha yavaş konuşabilir misiniz lütfen?', neden: 'Fiili anlatan {-ly}: {speak slowly}. Yolda kaldığında can simidi cümle.', ipucu: ['“Nasıl konuş?”: işi anlatıyorsun.', 'Köke iki harf ekle.'] },
      { id: 'n4', tur: 'diz', durum: 'Ece mektubu iki kez katlayıp açtı. Acele etmiyor.', tr: 'Mektubu yavaşça açtı.', parca: ['She', 'opened', 'the letter', 'slowly.'], sahte: ['slow.', 'slowness'],
        neden: 'Önce ne açtı ({the letter}), sonra nasıl ({slowly}).', ipucu: ['Fiil ile nesnesini ayırma.', '“Yavaş-ça”: hangi biçim?'] },
      { id: 'n5', tur: 'sec', durum: 'Lokantanın camı kirli, sandalyeler farklı renklerde. Ama ilk lokmada gözlerin açıldı.', cumle: 'Wow, the food here is ___ good!',
        secenek: ['surprisingly', ['surprising', '“Ne kadar iyi?” sıfatı açan kelime zarf olur: {surprisingly good}.'], ['surprised', 'Şaşıran sensin, yemek değil. Burada {surprisingly good}.']],
        tr: 'Vay, buranın yemeği şaşırtıcı derecede iyi!', neden: 'Yemek iyi, ama sen bunu beklemiyordun. Bir sıfatı anlatan kelime {-ly} alır: {surprisingly good}.', ipucu: ['Boşluk {good} kelimesini açıyor: ne kadar iyi?', 'Sıfatı açan kelime {-ly} alır.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'heavy', fiil: 'heavy', durum: 'Pencereden dışarı baktın: sokak dereye dönmüş, bir terlik yüzüyor.', cumle: 'It’s raining ___. Look, there’s a slipper going past!', cevap: ['heavily'],
        tani: { heavy: 'Yağma işini anlatıyorsun: {heavily}.', heavyly: '{y} → {i}: {heavily}.', heavly: '{y} kaybolmaz, {i} olur: {heavily}.' },
        tr: 'Şiddetli yağıyor. Bak, bir terlik geçiyor!', neden: 'Burada ismi değil, yağma işini anlatıyorsun. {heavy rain} ama {rain heavily}.', ipucu: ['“Nasıl yağıyor?”', 'Sondaki {y} harfine dikkat et.'] },
      { id: 'n7', tur: 'sec', durum: 'Barınaktaki en büyük köpek. Kuyruğu bütün gün pervane gibi.', cumle: 'He looks scary, but he’s a really ___ dog.',
        secenek: ['friendly', ['friend', 'İsimden önce sıfat gerekir: {friendly}.'], ['friendlily', '{friendly} zaten sıfat, ek istemez: {a friendly dog}.']],
        tr: 'Korkutucu görünüyor ama gerçekten cana yakın bir köpek.', neden: '{friendly} {-ly} ile biter ama sıfattır: {a friendly dog}.', ipucu: ['{-ly} her zaman zarf demek değil.', '“Nasıl bir köpek?”'] },
      { id: 'n8', tur: 'diz', durum: 'Bisikletten düştü, ayağa kalktı, tozunu silkeledi.', tr: 'Neyse ki ciddi şekilde yaralanmadı.', parca: ['Luckily,', 'he', 'wasn’t', 'seriously', 'injured.'], sahte: ['Lucky,', 'serious'],
        neden: 'Cümlenin havası başta: {Luckily}. {injured} kelimesini açan da zarf: {seriously}.', ipucu: ['İki zarf var: biri bütün cümleyi, biri {injured} kelimesini anlatıyor.', '“Ciddi şekil-de”: {-ly}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'terrible', fiil: 'terrible', durum: 'Yanlış kişinin kahvesini içmişsin. Bardağın üstünde koca harflerle adı yazıyor.', diyalog: [['Kerem', 'Is that my coffee?'], ['Sen', 'Oh! I’m ___ sorry! I thought it was mine.']], cevap: ['terribly'],
        tani: { terrible: '{sorry} kelimesini açıyorsun: {terribly sorry}.', terriblely: '{-le} gider, {-ly} gelir: {terribly}.', terribley: '{-le} gider, {-ly} gelir: {terribly}.' },
        tr: 'Ah! Çok çok özür dilerim! Benim sandım.', neden: '{terribly sorry}: “korkunç derecede üzgün”. Kibar bir özür kalıbı.', ipucu: ['Ne kadar üzgünsün? Sıfatı açan kelime gerek.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı şarkıcıyı dinledi.', diyalog: [['Ali', 'She sang a sad song.'], ['Nora', 'She sang the song sadly.']],
        secenek: ['Ali’ye göre şarkı hüzünlü, Nora’ya göre söyleyiş hüzünlü.', ['Nora’ya göre şarkı hüzünlü, Ali’ye göre söyleyiş hüzünlü.', '{a sad song}: şarkının kendisi hüzünlü. Bunu söyleyen Ali.'], ['İkisi de konseri kötü bulmuş.', 'Kötü diyen yok. {sad} hüzünlü demek.']],
        tr: 'Ali: Hüzünlü bir şarkı söyledi. Nora: Şarkıyı hüzünle söyledi.', neden: '{sad} ismi ({song}) anlatır, {sadly} işi ({sang}).', ipucu: ['Neşeli bir şarkı da hüzünle söylenebilir. Hangisi o?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'complete', fiil: 'complete', durum: 'Kız kardeşin kapıda, elinde kendi aldığı doğum günü pastası.', diyalog: [['Mina', 'So ... do you know what day it is?'], ['Sen', 'Oh no. I ___ forgot. Happy birthday!']], cevap: ['completely'],
        tani: { complete: 'Unutmayı anlatıyorsun: {completely}.', completly: '{e} kalır: {completely}.', completelly: 'Tek {l}: {completely}.' },
        tr: 'Eyvah. Tamamen unuttum. İyi ki doğdun!', neden: '{completely} fiilin önünde: “tamamen unutmak”.', ipucu: ['“Tamamen unuttum”: hangi kelimeyi açıyorsun? Sondaki {e} kalıyor.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora dün metroda gördüğün tuhaf adamı soruyor: nasıl yürüyor, nasıl konuşuyor, ne kadar tuhaftı?', diyalog: [['Nora', 'What was he like? What did he do?'], ['Sen', '...']],
        olcut: ['En az üç fiil + {-ly}.', 'En az iki sıfat, isim ya da {be} ile.', 'Bir zarf + sıfat: {strangely calm}.'], ornek: 'He was a tall, thin man with a huge empty cage. He walked slowly down the train and looked carefully under every seat. “Has anyone seen my bird?” he asked politely. Everybody smiled nervously. Suddenly, something in my bag moved. I opened it quietly. The bird was completely calm. He thanked me and left quickly.' },
      { id: 'o5', tur: 'sec', durum: 'Fırındaki kek sönmüş, evi alarm sesi sarmış.', diyalog: [['Ali', 'What happened to the cake?'], ['Ece', 'I followed the recipe ___! It says two hours. Or minutes.']],
        secenek: ['carefully', ['careful', 'Tarife uyma işini anlatıyor: {carefully}.'], ['with careful', '{with care} olurdu. Tek kelimeyle {carefully}.']],
        tr: 'Tarife dikkatle uydum! İki saat diyor. Ya da dakika.', neden: 'Tarifin değil, izleme işinin nasıl olduğunu söylüyorsun. Zarf, fiil ile nesnenin arasına girmez, sona gelir.', ipucu: ['Tarif mi dikkatli, uyma işi mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'easy', fiil: 'easy', durum: 'Misafir ilk kez geliyor. Evin çatısında kocaman, şişme bir flamingo var.', diyalog: [['Sen', 'Did you find the house OK?'], ['Sam', 'Yes, very ___. The flamingo helped.']], cevap: ['easily'],
        tani: { easy: 'Bulma işini anlatıyorsun: {easily}.', easyly: '{y} → {i}: {easily}.', easly: '{y} kaybolmaz, {i} olur: {easily}.' },
        tr: 'Evet, çok kolay. Flamingo işe yaradı.', neden: '“Kolayca” evi değil, bulma işini anlatıyor. Fiili anlatan kelime {-ly} alır: {easily}.', ipucu: ['“Kolay-ca”: köke ne ekleniyor, {y} ne oluyor?'] },
      { id: 'o7', tur: 'diz', durum: 'Komşu davul çalıyor, saat ikiyi geçmiş.', tr: 'Lütfen davulunu sessizce çalabilir misin?', parca: ['Could you', 'play', 'your drums', 'quietly,', 'please?'], sahte: ['quiet,', 'silent,'],
        neden: 'Davulun değil, çalmanın sessiz olmasını istiyorsun. “Nasıl” bilgisi nesneden sonra gelir.', ipucu: ['Önce neyi, sonra nasıl.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Müzeden tek bir şey çalmaya gelmiş, dünyanın en kibar hırsızısın. Geceyi anlat: nasıl girdin, nasıl yürüdün, kim uyandı, nasıl çıktın?',
        olcut: ['En az dört fiil + {-ly}.', 'En az bir zarf + sıfat: {surprisingly heavy}.', 'Bir de cümle başında: {Luckily, Unfortunately, Suddenly}.'], ornek: 'I knocked politely, but nobody answered. I opened the window slowly and wiped my shoes carefully on the mat. The museum was beautifully quiet. I moved quietly past the kings and queens. The golden spoon was surprisingly heavy. Suddenly, a light came on. An old guard was looking at me sadly. “Good evening,” I said nervously. “Tea?” he asked. We talked happily until four. Unfortunately, I left without the spoon. Luckily, he gave me a biscuit.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Ailendeki birinin araba kullanışını, yemek yapışını ya da telefonda konuşuşunu dürüstçe anlat. Nasıl yapar, ne kadar iyi ya da tuhaftır?', kariyer: 'Birlikte çalıştığın birinin iş yapışını dürüst ama nazik biçimde anlat: nasıl konuşur, nasıl çözer, ne kadar düzenlidir?',
        olcut: ['En az üç fiil + {-ly}, nesneden sonra.', 'En az iki sıfat, isimle.', 'Bir zarf + sıfat.'], ornek: 'Nora speaks quietly, but everybody listens carefully. She’s an extremely honest person, so ask her only if you want the truth. She answers messages quickly and never writes angrily. Her desk is strangely empty. There’s one pencil on it. She solves problems slowly, but she solves them completely. Unfortunately, she sings terribly, and she sings every morning.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Hayatın bir belgesel. Spiker seni fısıldayarak anlatıyor: sabah mutfakta, buzdolabının önünde, avını arayan bir yaratık.',
        olcut: ['En az dört {-ly}.', 'Fiil, nesne, zarf sırası doğru.', 'Sonunda av bulundu ya da kaçtı.'], ornek: 'Here we see her in the early morning. She moves slowly across the kitchen. Her eyes are only partly open. She opens the fridge quietly, because the others are asleep. She looks at the cheese hungrily. But wait! A cat is watching her carefully from the table. It jumps suddenly, takes the cheese easily, and disappears. She stands there sadly. Nature is terribly cruel.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Yolda {Drive carefully}, kutularda {Open slowly}, uygulamalarda {Successfully sent} yazar. Üç örnek bul ya da hatırla. Zarf neyi anlatıyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Zarfın fiili mi, sıfatı mı anlattığını söyledim.', 'Kendi tabelamı yazdım.'], ornek: 'On a road sign I read: Please drive carefully. It describes the driving. On a parcel: Open slowly. That describes the opening. My phone says: Successfully sent. It describes “sent”. A restaurant says: freshly made bread. It describes “made”. My sign for my bedroom door: Knock quietly. Leave quickly.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The bus stopped ___ and my soup went everywhere.', secenek: ['suddenly', ['sudden', 'Durma işini anlatıyorsun: {suddenly}.'], ['a sudden', 'İsim yok ki sıfat gelsin. İşi anlatan: {suddenly}.']], tr: 'Otobüs aniden durdu, çorbam her yere döküldü.', neden: '{a sudden stop} (isim) ama {stopped suddenly} (fiil).' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'happy', fiil: 'happy', cumle: 'They lived ___ ever after.', cevap: ['happily'], tani: { happy: 'Yaşama işini anlatıyorsun: {happily}.', happyly: '{y} → {i}: {happily}.', happly: '{y} kaybolmaz, {i} olur: {happily}.' }, tr: 'Sonsuza dek mutlu yaşadılar.', neden: 'Masalların son cümlesi: {They lived happily ever after}.' },
      { id: 'h3', tur: 'sec', cumle: 'Your English is ___. Where did you learn it?', secenek: ['perfect', ['perfectly', '{is} arkasında özneyi anlatıyorsun: {perfect}. Fiille {You speak English perfectly}.'], ['perfection', 'Bu bir isim. {is} + sıfat: {perfect}.']], tr: 'İngilizcen kusursuz. Nerede öğrendin?', neden: '{be} + sıfat. Fiili anlatsaydın {perfectly} olurdu.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'bad', fiil: 'bad', cumle: 'The team played ___ and lost 7–0.', cevap: ['badly'], tani: { bad: 'Oynama işini anlatıyorsun: {badly}.', 'very badly': 'Güzel, bu da olur. Burada tek kelime: {badly}.', baddly: 'Tek {d}: {badly}.' }, tr: 'Takım kötü oynadı ve 7-0 kaybetti.', neden: '{a bad team} ama {played badly}.' },
      { id: 'h5', tur: 'sec', cumle: 'I ___ yesterday.', secenek: ['cleaned the kitchen quickly', ['cleaned quickly the kitchen', 'Zarf fiille nesnesinin arasına girmez: {cleaned the kitchen quickly}.'], ['cleaned the kitchen quick', 'Temizleme işini anlatıyorsun: {quickly}.']], tr: 'Dün mutfağı hızlıca temizledim.', neden: 'Fiil + nesne + zarf.' },
      { id: 'h6', tur: 'diz', tr: 'Kapı yavaşça açıldı ve bir ördek içeri girdi.', parca: ['The door', 'opened slowly', 'and a duck', 'walked in.'], sahte: ['opened slow', 'was slowly'], neden: '“Yavaşça açıldı”: fiili anlatan {slowly}.' }
    ],

    uret: [
      function () {
        var o = al(SZ), d = o[3] ? o[2] : o[1], y = o[3] ? o[1] : o[2];
        return { tur: 'sec', cumle: o[0] + '___' + o[4], secenek: [d, [y, o[6] + ' ' + (o[3] ? 'İşi anlatan zarf' : 'Sıfat') + ' gerekir: {' + d + '}.'], [o[7], '{' + o[7] + '} bir isim. ' + (o[3] ? 'İşi anlatan' : 'Sıfat olan') + ' biçim: {' + d + '}.']], tr: o[5], neden: o[3] ? 'Fiili anlatıyor: {-ly}.' : 'İsmi ya da özneyi anlatıyor: sıfat.' };
      },
      function () {
        var o = R.sec(LY), t = {}, h = o[0] + 'ly';
        t[o[0]] = 'İsim yok, işi ya da sıfatı anlatıyorsun: {' + o[1] + '}.';
        if (h !== o[1]) t[h] = o[2];
        return { tur: 'yaz', zaman: 'kalip', kok: o[0], fiil: o[0], tani: t, cumle: o[3] + '___' + o[4], cevap: [o[1]], tr: o[5], neden: o[2] };
      },
      function () {
        var o = R.sec(DERECE), k = o[1].split(' ');
        return { tur: 'sec', cumle: o[0] + '___' + o[3], secenek: [o[1], [o[2], 'Sıfatı açan kelime zarf olur: {' + k[0] + '}.'], [k[1] + ' ' + k[0], 'Zarf önce gelir, sonra sıfat: {' + o[1] + '}.']], tr: o[4], neden: 'Zarf + sıfat: “ne kadar?”' };
      }
    ]
  });
})();
