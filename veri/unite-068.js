/* Ünite 68: -ing yan cümleleri (sat reading, hurt his knee playing, Having finished, Feeling tired) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [ana cümle, fiil, devam, TR]: iki iş aynı anda ya da iş sırasında */
  var AYNI = {
    gunluk: [
      ['Kerem hurt his back ', 'lift', ' the sofa', 'Kerem kanepeyi kaldırırken belini incitti.'], ['Mina’s on the balcony ', 'drink', ' tea', 'Mina balkonda çay içiyor.'], ['The dog ran out of the kitchen ', 'carry', ' a whole chicken', 'Köpek mutfaktan bütün bir tavuğu taşıyarak fırladı.'],
      ['I burned my hand ', 'make', ' toast', 'Tost yaparken elimi yaktım.'], ['She went out ', 'sing', ' a sad song', 'Hüzünlü bir şarkı söyleyerek çıktı.'], ['Be careful ', 'cross', ' that road', 'O yolu geçerken dikkatli ol.']
    ],
    kariyer: [
      ['Deniz lost his voice ', 'record', ' the album', 'Deniz albümü kaydederken sesini kaybetti.'], ['The boss is in her office ', 'talk', ' to a client', 'Patron ofisinde bir müşteriyle konuşuyor.'], ['We spent the day in the car ', 'look', ' for the address', 'Günü arabada adresi arayarak geçirdik.'],
      ['He met his wife ', 'work', ' in a bakery', 'Eşiyle bir fırında çalışırken tanıştı.'], ['A man came in ', 'wear', ' two hats', 'İçeri iki şapka takmış bir adam girdi.'], ['She fell asleep ', 'write', ' the report', 'Raporu yazarken uyuyakaldı.']
    ]
  };
  /* neden: [boşluk, olumsuz mu, sapma1, neden, sapma2, neden, ana cümle, TR] */
  var NEDEN = [
    ['Feeling tired', 'Felt tired', 'Cümlenin öznesi yok, bu yüzden fiil {-ing} olur: {Feeling tired}.', 'To feel tired', '{to} amaç bildirir. Neden için {Feeling tired}.', 'I went to bed at nine', 'Yorgun hissettiğim için dokuzda yattım.'],
    ['Not knowing the way', 'Not know the way', 'Olumsuzu {not} + {-ing}: {Not knowing}.', 'Don’t knowing the way', '{-ing} yanında {don’t} durmaz: {Not knowing}.', 'we asked a taxi driver', 'Yolu bilmediğimiz için bir taksiciye sorduk.'],
    ['Being a vegetarian', 'Be a vegetarian', 'Yalın fiil cümle başında emir olur. Neden için {Being}.', 'Been a vegetarian', 'Üçüncü biçim tek başına neden söylemez: {Being}.', 'Ece didn’t eat the soup', 'Ece vejetaryen olduğu için çorbayı içmedi.'],
    ['Having no money', 'Have no money', 'Özne yok, fiil {-ing} olur: {Having no money}.', 'Had no money', 'Özne olmadan geçmiş biçim durmaz: {Having no money}.', 'he walked home', 'Parası olmadığı için eve yürüdü.']
  ];
  /* önce / sonra: [fiil, devam, ana cümle, TR] */
  var ONCE = {
    gunluk: [['finish', ' our homework', 'we went out to play', 'Ödevimizi bitirdikten sonra oynamaya çıktık.'], ['find', ' a hotel', 'they looked for a restaurant', 'Bir otel bulduktan sonra lokanta aradılar.'], ['eat', ' all the biscuits', 'the children asked for dinner', 'Bütün bisküvileri yedikten sonra çocuklar akşam yemeğini sordu.']],
    kariyer: [['read', ' the contract', 'she asked three questions', 'Sözleşmeyi okuduktan sonra üç soru sordu.'], ['lose', ' his job', 'he opened a small cafe', 'İşini kaybettikten sonra küçük bir kafe açtı.'], ['write', ' the song', 'they recorded it in a day', 'Şarkıyı yazdıktan sonra bir günde kaydettiler.']]
  };
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 68,
    slogan: 'Yaparken, yaparak, yaptığı için',
    kesif: {
      tur: 'tablo',
      giris: 'İki küçük cümleyi tek cümlede topla. “Topla”ya bastığında neler **düşüyor**, geriye ne kalıyor?',
      gruplar: [['Olay', ['Aynı anda', 'Yaparken', 'Bu yüzden', 'Önce, sonra']], ['Nasıl anlatıyorsun?', ['İki cümle', 'Topla']]],
      kur: function (s) {
        return [
          [{ parca: ['She sat by the fire. She ', ['was reading', 'p-be'], '.'], tr: 'Ateşin yanında oturdu. Kitap okuyordu.' }, { parca: ['She sat by the fire ', ['reading', 'p-ing'], '.'], tr: 'Ateşin yanında oturup kitap okudu.' }],
          [{ parca: ['Ali broke his arm. He ', ['was skiing', 'p-be'], '.'], tr: 'Ali kolunu kırdı. Kayak yapıyordu.' }, { parca: ['Ali broke his arm ', ['skiing', 'p-ing'], '.'], tr: 'Ali kayak yaparken kolunu kırdı.' }],
          [{ parca: ['I ', ['felt', 'p-be'], ' ill, so I went home.'], tr: 'Kendimi kötü hissettim, eve gittim.' }, { parca: [['Feeling', 'p-ing'], ' ill, I went home.'], tr: 'Kendimi kötü hissettiğim için eve gittim.' }],
          [{ parca: ['We ', ['had found', 'p-be'], ' a table. Then we ordered.'], tr: 'Bir masa bulmuştuk. Sonra sipariş verdik.' }, { parca: [['Having found', 'p-ing'], ' a table, we ordered.'], tr: 'Bir masa bulunca sipariş verdik.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Özne bir kez söylendi, ikincisi düştü. {was} da düştü, geriye {-ing} kaldı. İlk iş bittiyse {having} + üçüncü biçim geldi. Türkçede “-ken, -ip, -diği için, -ince” diye ayrılan dört ek burada tek bir biçim.'
    },
    ogren: {
      sezdir: 'Kerem alçılı ayağıyla geldi. “Ne oldu?” “Dans ederken kırdım.” {I broke it dancing.} Hepsi bu. Ne {while} var ne {I was}. Türkçede “-erken” eki iki olayı birbirine iliştirir. İngilizcede o işi tek başına {-ing} görür.',
      mantik: [
        'İki iş aynı kişinin elindeyse ikincisini {-ing} ile iliştir. **Aynı anda:** {She came in laughing.} **Bir iş sırasında:** {I cut my finger chopping onions.} Bir şey daha uzun sürerken araya kısa bir olay girdiyse kısa olan ana cümlede kalır.',
        'Başa geçerse **neden** ya da **önce** bildirir ve virgül alır: {Feeling cold, I closed the window. Having locked the door, she went to bed.} Olumsuzu {Not knowing ...}. Bunlar daha çok yazıda, hikâyede görülür. Konuşurken {because, after} daha doğal. Gizli özne hep ana cümlenin öznesidir.'
      ],
      kurulum: [
        ['-erek, -ip', 'He went out slamming the door.', 'ana cümle + -ing'],
        ['-ken', 'She hurt her foot dancing.', 'ana cümle + -ing (iş sırasında)'],
        ['-diği için', 'Being tired, we took a taxi.', '-ing ... , ana cümle'],
        ['-mediği için', 'Not having a map, I got lost.', 'Not + -ing ... , ana cümle'],
        ['-dikten sonra', 'Having eaten, they felt better.', 'Having + 3. biçim ... , ana cümle']
      ],
      kullanim: [
        { ad: 'Aynı anda', ac: 'Biri asıl iş, öteki ona eşlik ediyor.', gunluk: [['Ece’s in the garden picking apples.', 'Ece bahçede elma topluyor.'], ['The baby woke up smiling.', 'Bebek gülümseyerek uyandı.']], kariyer: [['I spent the morning on a train answering emails.', 'Sabahı trende e-posta cevaplayarak geçirdim.']] },
        { ad: 'İş sırasında', ac: 'Kazalar ve karşılaşmalar için birebir.', gunluk: [['He fell off a ladder painting the ceiling.', 'Tavanı boyarken merdivenden düştü.']], kariyer: [['I met my best friend working in a hotel.', 'En iyi arkadaşımla bir otelde çalışırken tanıştım.']] },
        { ad: 'Neden', ac: 'Başta durur. Hikâye ve yazı dili.', gunluk: [['Not wanting to wake him, I left a note.', 'Onu uyandırmak istemediğim için bir not bıraktım.']], kariyer: [['Knowing the client well, she chose blue.', 'Müşteriyi iyi tanıdığı için maviyi seçti.']] },
        { ad: 'Önce, sonra', ac: '{Having} + üçüncü biçim: ilk iş bitti.', gunluk: [['Having lost my keys, I climbed in through the window.', 'Anahtarımı kaybedince pencereden girdim.']], kariyer: [['Having worked there for years, he knew everybody.', 'Yıllarca orada çalıştığı için herkesi tanıyordu.']] },
        { ad: 'while ve when ile', ac: 'İstersen bağlacı da bırakabilirsin.', gunluk: [['Be careful when opening the door.', 'Kapıyı açarken dikkat et.']], kariyer: [['Don’t eat while using the computer.', 'Bilgisayarı kullanırken yemek yeme.']] }
      ],
      yazim: [
        ['Feeling cold, I ...', 'Başa gelen yan cümleden sonra virgül.'],
        ['She sat reading.', 'Sona gelince çoğu kez virgül gerekmez.']
      ],
      tuzaklar: [
        { yanlis: 'I hurt my knee played football.', dogru: 'I hurt my knee playing football.', neden: 'İkinci iş çekilmez. Özne düştüyse geriye {-ing} kalır.' },
        { yanlis: 'Walking home, the rain started.', dogru: 'Walking home, I got caught in the rain.', neden: 'Eve yürüyen yağmur değil. Gizli özne ile ana cümlenin öznesi aynı kişi olmalı.' },
        { yanlis: 'Don’t knowing what to say, I smiled.', dogru: 'Not knowing what to say, I smiled.', neden: '{-ing} biçiminin olumsuzu her yerde {not} ile kurulur.' },
        { yanlis: 'Having finish my work, I went out.', dogru: 'Having finished my work, I went out.', neden: '{having} da {have} gibi üçüncü biçim ister.' },
        { yanlis: 'Because feeling tired, I went to bed.', dogru: 'Feeling tired, I went to bed.', neden: 'Nedeni {Feeling} zaten taşıyor. {because} istersen özne de gelir: {Because I felt tired}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Sam burned his tongue drinking soup.', durum: 'Sam tuhaf konuşuyor, ağzında buz var. Ne olmuş?', secenekTr: true,
        secenek: ['Çorba içerken dilini yakmış.', ['Dilini yaktıktan sonra çorba içmiş.', 'O sıra {after burning} isterdi. {drinking soup}: çorba içerken.'], ['Çorba yaparken elini yakmış.', '{tongue} dil demek, {drinking} de içmek.']],
        tr: 'Sam çorba içerken dilini yaktı.', neden: 'Sondaki {-ing} kazanın hangi iş sırasında olduğunu söyler.', ipucu: ['Buz ağzında: hangi organ?', '{drinking} bir iş sürerken anlamı taşır.'] },
      { id: 'n2', tur: 'sec', durum: 'Kapı çaldı. Mina’yı soruyorlar.', cumle: 'She’s in the garden ___ the cat.',
        secenek: ['looking for', ['looks for', 'Özne ikinci kez söylenmediği için fiil çekilmez: {looking for}.'], ['look for', 'Yalın fiil iki işi bağlayamaz: {looking for}.']],
        tr: 'Bahçede, kediyi arıyor.', neden: '{She’s in the garden} + {-ing}: nerede ve ne yapıyor, tek cümlede.', ipucu: ['İkinci bir {she} yok. Fiil nasıl gelir?', 'İki bilgi aynı anda doğru: yer ve iş.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'open', fiil: 'open', durum: 'Kerem’in parmağı bantlı. Masada yarım açılmış bir sardalya kutusu var.', cumle: 'Kerem cut his finger ___ a tin of fish.', cevap: ['opening', 'while opening', 'when opening'],
        tani: { opened: 'İkinci iş çekilmez, özne düştü: {opening}.', 'to open': '{to} amaç bildirir: “açmak için parmağını kesti” olur! {opening}.', 'was opening': 'Özne yoksa {was} da düşer: {opening}.', open: 'Yalın fiil iki işi bağlayamaz: {opening}.' },
        tr: 'Kerem bir balık konservesi açarken parmağını kesti.', neden: 'Kaza bir iş sırasında oldu: ana cümle + {-ing}.', ipucu: ['“Açarken”: {-ken} ekinin işini ne görür?', '{he was opening} cümlesinden {he was} düşsün.'] },
      { id: 'n4', tur: 'diz', durum: 'Çocuk doğum gününden döndü. Yüzü boyalı, elinde balon.', tr: 'Şarkı söyleyerek eve geldi.', parca: ['He', 'came', 'home', 'singing.'], sahte: ['sang.', 'to sing.'],
        neden: 'İki iş aynı anda: geldi ve söylüyordu. İkincisi {-ing} ile gelir.', ipucu: ['“Söyleyerek”: ana işe eşlik ediyor.', 'Şarkı söylemek geliş amacı mı?'] },
      { id: 'n5', tur: 'sec', durum: 'Bir hikâyenin ilk satırını yazıyorsun. Kahramanın üşüyor.', cumle: '___ cold, Emma put on her brother’s coat.',
        secenek: ['Feeling', ['Felt', 'Özne olmadan geçmiş biçim durmaz: {Feeling cold}.'], ['Feels', 'Başta özne yok, fiil çekilmez: {Feeling cold}.']],
        tr: 'Üşüdüğü için Emma kardeşinin paltosunu giydi.', neden: 'Başa gelen {-ing} nedeni söyler: {Because she felt cold}.', ipucu: ['Boşluğun önünde özne var mı?', '“Üşüdüğü için” tek kelimeyle başlıyor.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'know', fiil: 'not / know', durum: 'Yeni tanıştığın biri sana sarıldı, adını unuttun.', cumle: '___ what to say, I just smiled.', cevap: ['Not knowing'],
        tani: { 'do not knowing': '{-ing} yanında {don’t} durmaz: {Not knowing}.', 'not know': 'Özne yok, fiil {-ing} olur: {Not knowing}.', 'did not know': 'Özne olmadan çekimli fiil durmaz: {Not knowing}.', 'no knowing': '{-ing} biçiminin olumsuzu {not} ile: {Not knowing}.' },
        tr: 'Ne diyeceğimi bilemediğim için yalnızca gülümsedim.', neden: 'Olumsuz neden: {Not} + {-ing}, ardından virgül.', ipucu: ['{because I didn’t know}: özneyi ve bağlacı at.', '{Not} + {-ing}.'] },
      { id: 'n7', tur: 'sec', durum: 'Bulmacayı üç saatte çözdün. Şimdi dondurma zamanı.', cumle: '___ the puzzle, we went out for ice cream.',
        secenek: ['Having finished', ['Having finish', '{having} üçüncü biçim ister: {Having finished}.'], ['Have finished', 'Özne yok, {have} de {-ing} alır: {Having finished}.']],
        tr: 'Bulmacayı bitirdikten sonra dondurmaya çıktık.', neden: 'İlk iş bitti, ikincisi başladı: {Having} + üçüncü biçim.', ipucu: ['{after we had finished} kısaca nasıl olur?', '{have} hangi biçime girer?'] },
      { id: 'n8', tur: 'diz', durum: 'Haberlerde komik bir görüntü: bankadan biri fırlıyor.', tr: 'Adam bir peruk takmış halde koşarak çıktı.', parca: ['The man', 'ran out', 'wearing', 'a wig.'], sahte: ['wore', 'was'],
        neden: 'Koşarken üstünde peruk vardı: ana cümle + {wearing}.', ipucu: ['Ana iş koşmak. Peruk ona eşlik ediyor.', 'Araya {was} girmez.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'play', fiil: 'play', durum: 'Kuzenin koltuk değnekleriyle geldi. Elinde bir top var.', diyalog: [['Sen', 'What happened to your foot?'], ['Kuzenin', 'I broke it ___ football with my grandmother. She’s really fast.']], cevap: ['playing', 'while playing', 'when playing'],
        tani: { played: 'İkinci iş çekilmez: {playing}.', 'to play': '“Oynamak için kırdım” olur! İş sırasında: {playing}.', 'was playing': 'Özne yoksa {was} da düşer: {playing}.', 'by playing': '{by} yöntem bildirir. Kazada yalın {playing} yeter.' },
        tr: 'Büyükannemle futbol oynarken kırdım. Gerçekten çok hızlı.', neden: 'Kaza, uzun süren bir işin ortasında oldu: {-ing}.', ipucu: ['“Oynarken”: {I was} düşünce geriye ne kalır?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Bir gazetede iki başlık alt alta.', diyalog: [['Ece', 'Walking to work, a dog bit Mr Bell.'], ['Sam', 'Walking to work, Mr Bell was bitten by a dog.']],
        secenek: ['Sam’in başlığında işe yürüyen Bay Bell, Ece’ninkinde köpek.', ['Ece’nin başlığında işe yürüyen Bay Bell, Sam’inkinde köpek.', 'Gizli özne ana cümlenin öznesidir. Ece’de o {a dog}.'], ['İki başlıkta da işe yürüyen köpek.', 'Sam’in ana cümlesi {Mr Bell} ile başlıyor, yürüyen o.']],
        tr: 'Ece: İşe yürürken bir köpek Bay Bell’i ısırdı (yürüyen köpek!). Sam: İşe yürürken Bay Bell’i bir köpek ısırdı.', neden: 'Virgülden sonra gelen özne, baştaki {-ing} işinin de sahibidir.', ipucu: ['Virgülün hemen arkasında kim duruyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'have / already / see', durum: 'Sinema gecesini Nora’ya bir mektupta anlatıyorsun. Mina o filmi daha önce iki kez izlemişti.', cumle: '___ the film twice, Mina fell asleep in the first ten minutes.', cevap: ['Having already seen', 'Having seen'],
        tani: { 'have already seen': 'Özne yok, {have} de {-ing} alır: {Having already seen}.', 'having already saw': '{having} üçüncü biçim ister: {seen}.', 'already seen': 'Başta {Having} gerekir: {Having already seen}.', 'already having seen': '{already} araya girer: {Having already seen}.' },
        tr: 'Filmi zaten iki kez gördüğü için Mina ilk on dakikada uyuyakaldı.', neden: 'Önceden olmuş bir iş neden oluyor: {Having} + üçüncü biçim.', ipucu: ['{Because she had already seen}: özne ve bağlaç düşsün.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ailene ait eski bir fotoğraf albümünü açtı. Her karede kim nerede, ne yapıyor, o gün ne oldu?', diyalog: [['Nora', 'Who’s this man on the donkey? And why is he crying?'], ['Sen', '...']],
        olcut: ['En az üç {-ing} yan cümlesi.', 'Biri bir kazayı anlatıyor: {hurt ... -ing}.', 'Hepsinde özne aynı kişi.'], ornek: 'That’s my uncle showing the village his new car. The donkey was the car! He hurt his back getting off it. This is my mother standing behind the tree eating cherries. She got ill eating too many. And that’s me sitting on the roof wearing a saucepan. I don’t remember why.' },
      { id: 'o5', tur: 'sec', durum: 'Kaya tırmanışı kursu. Eğitmen ipi kontrol ediyor.', diyalog: [['Eğitmen', 'Be very careful ___ down. That’s when accidents happen.'], ['Kerem', 'Can I just live up here?']],
        secenek: ['climbing', ['to climb', 'Bu “inmeye özen göster” olur. İş sırasında: {climbing}.'], ['climb', 'Yalın fiil iki işi bağlayamaz: {climbing}.']],
        tr: 'Aşağı inerken çok dikkatli ol. Kazalar o zaman olur.', neden: '{Be careful} + {-ing}: “-erken dikkat et”.', ipucu: ['“İnerken”: iş sırasında.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'watch', fiil: 'watch', durum: 'Pazar öğleden sonra. Ali’nin annesi arıyor, telefonu sen açtın.', diyalog: [['Annesi', 'What’s my son doing?'], ['Sen', 'He’s on the sofa ___ cartoons.']], cevap: ['watching'],
        tani: { watches: 'İkinci bir özne yok, fiil çekilmez: {watching}.', 'to watch': '{to} amaç bildirir. Aynı anda olan iş: {watching}.', 'is watching': '{is} zaten başta var, bir daha gelmez: {watching}.', 'and watching': '{and} gerekmez: {on the sofa watching}.' },
        tr: 'Kanepede, çizgi film izliyor.', neden: 'Yer + {-ing}: tek {is} iki bilgiye yeter.', ipucu: ['Baştaki {He’s} ikisini birden taşıyor.'] },
      { id: 'o7', tur: 'diz', durum: 'Romanın son sayfası. Dedektif şapkasını alıyor.', tr: 'Katili bulduktan sonra dedektif eve gitti.', parca: ['Having', 'found', 'the killer,', 'the detective', 'went home.'], sahte: ['find', 'Have'],
        neden: 'Bitmiş ilk iş: {Having} + üçüncü biçim, sonra virgül.', ipucu: ['{Having} arkasında {find} hangi biçimde?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Kısa bir hikâye yaz: kahramanın bir gece tuhaf bir sesle uyanıyor. Cümlelerini {-ing} ile birbirine bağla: neyi yaparken ne oldu, ne hissettiği için ne yaptı?',
        olcut: ['Aynı anda olan en az iki iş: {... -ing}.', 'Başta duran bir neden: {Feeling / Not knowing ...}.', 'Bir {Having} + üçüncü biçim.'], ornek: 'Leyla woke up hearing a noise in the kitchen. Feeling brave, she picked up a shoe. She went down the stairs holding it above her head. Not wanting to make a sound, she stopped breathing. She hit her knee opening the door. A small man was sitting on the floor eating her cheese. Having seen the shoe, he put his hands up. “Sorry,” he said smiling, “I’m only the mouse’s uncle.”' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Başına gelen küçük kazaları anlat: neyi yaparken neyini kestin, kırdın, yaktın? Hangisine şimdi gülüyorsun?', kariyer: 'İşte başına gelen küçük aksilikleri anlat: neyi yaparken ne oldu? Hangisine şimdi gülüyorsun?',
        olcut: ['En az üç kaza: ana cümle + {-ing}.', 'Bir {Be careful} + {-ing} uyarısı.', 'Gizli özne hep benim.'], ornek: 'I once broke a chair showing a client how strong it was. I burned my hand making coffee for the boss. Last winter I lost my shoe running for the bus, and I spent the day in one boot. I met my best friend falling down the office stairs. She caught my cake! Be careful working near me.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir spor spikeri gibi evdeki sıradan bir olayı anlat: kardeşin bulaşık yıkıyor, kedi masaya yaklaşıyor, dede kumandayı arıyor.',
        olcut: ['En az üç {-ing} yan cümlesi.', 'Hareketler peş peşe akıyor.', 'Final heyecanlı.'], ornek: 'And here’s Ali standing at the sink holding a dangerous fork! The cat comes in looking hungry. Grandpa’s on the sofa searching for the remote control. Seeing the fish, the cat jumps! Ali turns round dropping a plate. Having caught the plate with his foot, he takes a bow. The cat leaves carrying the fish. What a match!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Fotoğraf altlarında {Me trying to cook}, haberlerde {Man hurt climbing tree}, kitaplarda {Smiling, she closed the door} geçer. Üç örnek bul ya da hatırla. Hangi eki karşılıyor: -ken, -erek, -diği için?',
        olcut: ['Gerçek örnekler yakaladım.', 'Türkçedeki karşılığını söyledim.', 'Kendi fotoğrafıma bir alt yazı yazdım.'], ornek: 'Under a photo I saw: Me pretending to understand maths. It’s two things in one picture. In the news I read: Two people hurt cleaning windows. In Turkish it’s “-ken”. My photo says: Me smiling after losing the match, holding someone else’s cup.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I fell asleep ___ a very exciting film.', secenek: ['watching', ['watched', 'İkinci iş çekilmez: {watching}.'], ['to watch', '{to} amaç bildirir. İş sırasında: {watching}.']], tr: 'Çok heyecanlı bir film izlerken uyuyakaldım.', neden: 'Uzun işin ortasında uyku geldi: ana cümle + {-ing}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be', cumle: '___ very tall, my brother always hits his head on the lamp.', cevap: ['Being'], tani: { be: 'Yalın {be} başta emir olur. Neden için {Being}.', is: 'Özne yok, fiil çekilmez: {Being}.', 'because being': 'Nedeni {Being} zaten taşıyor, {because} gerekmez.' }, tr: 'Çok uzun boylu olduğu için ağabeyim başını hep lambaya çarpar.', neden: '{Because he is} kısalınca {Being} kalır.' },
      { id: 'h3', tur: 'sec', cumle: 'He left the room without ___ a word, slamming the door.', secenek: ['saying', ['say', 'Edattan sonra {-ing}: {without saying}.'], ['said', 'Edattan sonra çekimli fiil gelmez: {saying}.']], tr: 'Kapıyı çarparak tek kelime etmeden odadan çıktı.', neden: '{without saying} edatlı, {slamming} edatsız. İkisi de {-ing}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: 'not / have', cumle: '___ an umbrella, I put a box on my head.', cevap: ['Not having', 'Having no'], tani: { 'do not having': '{-ing} yanında {don’t} durmaz: {Not having}.', 'not have': 'Özne yok, fiil {-ing} olur: {Not having}.', 'having not': '{Not} öne geçer: {Not having}.' }, tr: 'Şemsiyem olmadığı için kafama bir kutu geçirdim.', neden: 'Olumsuz neden: {Not} + {-ing}.' },
      { id: 'h5', tur: 'sec', cumle: 'Having ___ too much, Grandpa went to sleep in his chair.', secenek: ['eaten', ['ate', '{having} üçüncü biçim ister: {eaten}.'], ['eating', '{having} arkasında {-ing} değil üçüncü biçim: {eaten}.']], tr: 'Fazla yiyince dedem koltuğunda uyuyakaldı.', neden: 'Önce yemek, sonra uyku: {Having} + üçüncü biçim.' },
      { id: 'h6', tur: 'diz', tr: 'Kapıda telefonla konuşan bir kadın duruyordu.', parca: ['A woman', 'was standing', 'at the door', 'talking', 'on the phone.'], sahte: ['talked', 'to talk'], neden: 'Tek {was} iki işe yetti: duruyor ve konuşuyor.' }
    ],

    uret: [
      function () {
        var o = al(AYNI), t = {}, c = T.dil.ing(o[1]);
        t['to ' + o[1]] = '{to} amaç bildirir. Aynı anda ya da iş sırasında: {' + c + '}.';
        t[o[1]] = 'Yalın fiil iki işi bağlayamaz: {' + c + '}.';
        if (T.dil.v2(o[1]) !== o[1]) t[T.dil.v2(o[1])] = 'Özne ikinci kez söylenmedi, fiil çekilmez: {' + c + '}.';
        t['was ' + c] = 'Özneyle birlikte {was} da düşer: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: o[1], tani: t, cumle: o[0] + '___' + o[2] + '.', cevap: /^(lift|make|cross|record|work|write)$/.test(o[1]) ? [c, 'while ' + c, 'when ' + c] : [c], tr: o[3], neden: 'İkinci iş ana cümleye {-ing} ile ilişir.' };
      },
      function () {
        var o = R.sec(NEDEN);
        return { tur: 'sec', cumle: '___, ' + o[5] + '.', secenek: [o[0], [o[1], o[2]], [o[3], o[4]]], tr: o[6], neden: 'Başa gelen {-ing} nedeni söyler. Gizli özne ana cümlenin öznesidir.' };
      },
      function () {
        var o = al(ONCE), t = {}, u = T.dil.v3(o[0]), c = 'Having ' + u;
        if (u !== o[0]) t['having ' + o[0]] = '{having} üçüncü biçim ister: {' + u + '}.';
        t['have ' + u] = 'Özne yok, {have} de {-ing} alır: {' + c + '}.';
        t['had ' + u] = 'Özne olmadan {had} durmaz: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[0], fiil: 'have / ' + o[0], tani: t, cumle: '___' + o[1] + ', ' + o[2] + '.', cevap: [c, 'After ' + T.dil.ing(o[0]), 'After having ' + u], tr: o[3], neden: 'Önce bu bitti, sonra öteki başladı: {Having} + üçüncü biçim.' };
      }
    ]
  });
})();
