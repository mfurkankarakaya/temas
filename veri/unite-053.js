/* Ünite 53: Fiil + -ing (enjoy doing, stop doing, suggest doing ...) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, ilk fiil kalıbı, ikinci fiil, devamı, TR] */
  var ING = {
    gunluk: [
      ['Mina enjoys ', 'enjoy', 'cook', ' for ten people', 'Mina on kişilik yemek yapmaktan keyif alır.'], ['Have you finished ', 'finish', 'eat', ' that apple?', 'O elmayı yemeyi bitirdin mi?'], ['My neighbour never stops ', 'stop', 'talk', ' about his car', 'Komşum arabasından söz etmeyi hiç bırakmaz.'],
      ['Would you mind ', 'mind', 'close', ' the window?', 'Pencereyi kapatmanızda sakınca var mı?'], ['Sam gave up ', 'give up', 'run', ' after two days', 'Sam koşmayı iki günde bıraktı.'], ['Can you imagine ', 'imagine', 'live', ' on a boat?', 'Bir teknede yaşadığını hayal edebiliyor musun?']
    ],
    kariyer: [
      ['Deniz suggested ', 'suggest', 'change', ' the logo', 'Deniz logoyu değiştirmeyi önerdi.'], ['We’ve finished ', 'finish', 'write', ' the report', 'Raporu yazmayı bitirdik.'], ['He avoids ', 'avoid', 'answer', ' the phone', 'Telefona bakmaktan kaçınır.'],
      ['Do you mind ', 'mind', 'work', ' at weekends?', 'Hafta sonu çalışmak senin için sorun olur mu?'], ['They kept ', 'keep', 'send', ' us the same email', 'Bize aynı e-postayı göndermeyi sürdürdüler.'], ['She enjoys ', 'enjoy', 'meet', ' new clients', 'Yeni müşterilerle tanışmaktan keyif alır.']
    ]
  };
  /* [durum, ilk fiil, doğru, TR]: olumsuz -ing */
  var DEGIL = [['It’s Sunday!', 'I enjoy ', 'not ', 'get', ' up early', 'Bugün pazar! Erken kalkmamak hoşuma gidiyor.'], ['The film’s in French.', 'I don’t mind ', 'not ', 'understand', ' every word', 'Film Fransızca. Her kelimeyi anlamamak beni rahatsız etmiyor.'], ['She’s on holiday.', 'She enjoys ', 'not ', 'have', ' a plan', 'Tatilde. Planı olmaması hoşuna gidiyor.']];
  /* [öneri cümlesi, kişi, fiil, devam, sapma eki, TR] */
  var ONERI = {
    gunluk: [['“Why don’t we take a taxi?”', 'Ece', 'take', 'a taxi', 'Ece taksiye binmeyi önerdi.'], ['“Let’s eat outside!”', 'Kerem', 'eat', 'outside', 'Kerem dışarıda yemeyi önerdi.'], ['“Shall we go home?”', 'Nora', 'go', 'home', 'Nora eve gitmeyi önerdi.']],
    kariyer: [['“Let’s start again.”', 'The manager', 'start', 'again', 'Müdür baştan başlamayı önerdi.'], ['“Why don’t we ask the client?”', 'Sam', 'ask', 'the client', 'Sam müşteriye sormayı önerdi.'], ['“Shall we meet online?”', 'Deniz', 'meet', 'online', 'Deniz çevrim içi buluşmayı önerdi.']]
  };
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /\?$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 53,
    slogan: 'Yapmayı severim, yapmayı bıraktım',
    kesif: {
      tur: 'tablo',
      giris: 'Önce fiili, sonra işi değiştir. Türkçedeki “-maktan, -mayı, -mak” ekleri dönüp duruyor. İngilizcede işin kılığı değişiyor mu?',
      gruplar: [['Fiil', ['enjoy', 'stop', 'don’t mind', 'suggest']], ['İş', ['cook', 'wait', 'sing']]],
      kur: function (s) {
        var f = [['I ', ['enjoy', 'p-be'], ' '], ['I’ve ', ['stopped', 'p-be'], ' '], ['I ', ['don’t mind', 'p-be'], ' '], ['Ece ', ['suggested', 'p-be'], ' ']][s[0]], i = [['cooking', ' together.'], ['waiting', ' outside.'], ['singing', ' in the car.']][s[1]];
        var tr = [['Birlikte yemek yapmaktan keyif alırım.', 'Dışarıda beklemekten keyif alırım.', 'Arabada şarkı söylemekten keyif alırım.'], ['Birlikte yemek yapmayı bıraktım.', 'Dışarıda beklemeyi bıraktım.', 'Arabada şarkı söylemeyi bıraktım.'], ['Birlikte yemek yapmak bana uyar.', 'Dışarıda beklemek bana uyar.', 'Arabada şarkı söylemek bana uyar.'], ['Ece birlikte yemek yapmayı önerdi.', 'Ece dışarıda beklemeyi önerdi.', 'Ece arabada şarkı söylemeyi önerdi.']][s[0]][s[1]];
        return { parca: f.concat([[i[0], 'p-ing'], i[1]]), tr: tr };
      },
      sonuc: 'Türkçede ek değişip durdu, İngilizcede iş hep {-ing} ile kaldı. Bu fiiller arkalarındaki işi bir **isim** gibi görür: zaten bilinen, süren ya da akla gelen bir etkinlik.'
    },
    ogren: {
      sezdir: 'Yeni yıl kararı: “Şekeri bıraktım, koşmayı severim, erken kalkmak bana uyar.” Üç ay sonra yalnızca ilk cümle doğru. İngilizcesi: {I’ve given up eating sugar. I enjoy running. I don’t mind getting up early.} Üç cümle, üç {-ing}.',
      mantik: [
        'Bazı fiiller yanındaki işi {-ing} ile ister: {enjoy, mind, stop, finish, suggest, avoid, imagine, keep, give up, put off, admit, deny, risk}. Çoğunda iş zaten **ortada**: sürüyor, bitti ya da akılda canlanıyor. Yine de listeyi örneklerle birlikte öğrenmek en kısa yol.',
        'Olumsuzu {not} + {-ing}: {I enjoy not working.} Edilgeni {being} + üçüncü biçim: {I don’t mind being asked.} {suggest} özellikle dikkat ister: “gitmeyi önerdi” {suggested going}; “gitmemi önerdi” {suggested that I go}. {suggested me to go} kurulmaz.'
      ],
      kurulum: [
        ['Yapmaktan keyif almak', 'I enjoy walking in the rain.', 'fiil + -ing'],
        ['Yapmayı bırakmak', 'She’s stopped smoking.', 'stop, give up + -ing'],
        ['Yapıp durmak', 'He keeps losing his keys.', 'keep (on) + -ing'],
        ['Yapmamak', 'I love not having a phone.', 'not + -ing'],
        ['...-ılmak', 'I don’t mind being called Ali.', 'being + 3. biçim']
      ],
      kullanim: [
        { ad: 'Duygu', ac: '{enjoy, mind, can’t stand}. {mind} daha çok soruda ve olumsuzda.', gunluk: [['Do you mind waiting a minute?', 'Bir dakika beklemende sakınca var mı?'], ['I can’t stand waiting in a queue.', 'Kuyrukta beklemeye dayanamam.']], kariyer: [['I enjoy working with young people.', 'Gençlerle çalışmaktan keyif alıyorum.']] },
        { ad: 'Başlayıp bitmek', ac: '{stop, finish, give up, keep, go on, carry on}.', gunluk: [['Keep going! You’re nearly there.', 'Devam et! Neredeyse vardın.'], ['The baby finally stopped crying.', 'Bebek sonunda ağlamayı bıraktı.']], kariyer: [['We finished packing the orders at midnight.', 'Siparişleri paketlemeyi gece yarısı bitirdik.']] },
        { ad: 'Kaçmak, ertelemek', ac: '{avoid, put off, risk}.', gunluk: [['I keep putting off going to the dentist.', 'Diş hekimine gitmeyi erteleyip duruyorum.']], kariyer: [['Try to avoid sending emails at night.', 'Gece e-posta göndermekten kaçınmaya çalış.']] },
        { ad: 'Söylemek', ac: '{suggest, admit, deny}: önermek, kabul etmek, inkâr etmek.', gunluk: [['Kerem admitted eating the last biscuit.', 'Kerem son bisküviyi yediğini itiraf etti.']], kariyer: [['Mina suggested having the meeting outside.', 'Mina toplantıyı dışarıda yapmayı önerdi.']] },
        { ad: 'Hayal etmek', ac: '{imagine} + (kişi) + {-ing}.', gunluk: [['Imagine having breakfast on the moon!', 'Ayda kahvaltı ettiğini düşünsene!'], ['I can’t imagine Sam riding a horse.', 'Sam’i ata binerken hayal edemiyorum.']], kariyer: [['Can you imagine working without computers?', 'Bilgisayarsız çalıştığını düşünebiliyor musun?']] }
      ],
      yazim: [
        ['stop → stopping, run → running', 'Tek ünlü + tek ünsüzle biten kısa fiilde son harf ikizleşir.'],
        ['enjoy myself / enjoy it', 'enjoy tek başına kalmaz: I enjoyed it. “Eğlendim” için I enjoyed myself.']
      ],
      tuzaklar: [
        { yanlis: 'I enjoy to swim in the sea.', dogru: 'I enjoy swimming in the sea.', neden: '“Yüzmeyi” kelimesindeki “-mey-” akla {to} getirir. {enjoy} ise {-ing} ister.' },
        { yanlis: 'She suggested me to see a doctor.', dogru: 'She suggested that I see a doctor.', neden: '{suggest} kişi + {to} almaz. Ya {suggested seeing} ya da {suggested that I see}.' },
        { yanlis: 'Would you mind to open the door?', dogru: 'Would you mind opening the door?', neden: '{mind} yanında hep {-ing}. Cevap “hayır” ise iyi haber: {No, not at all.}' },
        { yanlis: 'He gave up to play football.', dogru: 'He gave up playing football.', neden: '{give up} “bırakmak” demek ve {stop} gibi {-ing} ister.' },
        { yanlis: 'I enjoy don’t have homework.', dogru: 'I enjoy not having homework.', neden: '{-ing} biçiminin olumsuzu yalnızca {not} ile kurulur: {not having}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Would you mind moving your bag?', durum: 'Otobüste biri boş koltuğa bakıyor. Senden ne istiyor?', secenekTr: true,
        secenek: ['Çantanı çekmeni.', ['Çantasını taşımana izin vermeni.', '{your bag}: çanta senin. Onu oynatmanı rica ediyor.'], ['Çantanın hareket edip etmediğini söylemeni.', '{Would you mind ...-ing} bir rica kalıbı: “... sakıncası var mı?”']],
        tr: 'Çantanızı çekmenizde sakınca var mı?', neden: '“Sakıncası var mı?” diye soruyor, aslında rica ediyor. {mind} arkasından yapılacak iş {-ing} ile gelir.', ipucu: ['{mind} burada “sakıncası olmak”.', 'Yolcu oturmak istiyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Ece her sabah altıda, buz gibi denizde.', cumle: 'Ece enjoys ___ before breakfast.',
        secenek: ['swimming', ['to swim', '{enjoy} yanında {to} değil {-ing} gelir: {swimming}.'], ['swim', 'İki fiil yan yana yalın kalmaz: {enjoys swimming}.']],
        tr: 'Ece kahvaltıdan önce yüzmekten keyif alır.', neden: '{enjoy} arkasından gelen işi hep {-ing} ile alır. “Yüzmekten” derken {to swim} akla gelir ama burada olmaz.', ipucu: ['{enjoy} arkasındaki işi bir isim gibi görür.', '“Yüzme”den keyif alıyor.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'rain', fiil: 'stop / rain', durum: 'Pencereden bakıyorsun. Bulutlar açıldı, damla yok.', cumle: 'Great! It’s ___. Let’s go out!', cevap: ['stopped raining'],
        tani: { 'stopped to rain': '{stop} “bırakmak” anlamında {-ing} ister: {stopped raining}.', 'stopped rain': 'İkinci fiil {-ing} alır: {raining}.', 'stopping raining': '{It’s} burada {It has}: üçüncü biçim {stopped}.', 'stop raining': '{It’s} burada {It has}: {stopped raining}.' },
        tr: 'Harika! Yağmur durdu. Hadi çıkalım!', neden: '{It has stopped} + {raining}: süren iş kesildi.', ipucu: ['{It’s} burada {It is} mi, {It has} mı?', '{stop} + {-ing}.'] },
      { id: 'n4', tur: 'diz', durum: 'Sam anahtarını bu hafta üçüncü kez arıyor.', tr: 'Sam anahtarlarını kaybedip duruyor.', parca: ['Sam', 'keeps', 'losing', 'his keys.'], sahte: ['to lose', 'lose'],
        neden: '{keep} + {-ing}: bir işin tekrarlanıp durması.', ipucu: ['“-ip durmak” hangi fiille söylenir?', '{keeps} + {-ing}.'] },
      { id: 'n5', tur: 'sec', durum: 'Hafta sonu planı yok. Mina bir fikir atıyor ortaya.', cumle: 'Mina suggested ___ to the lake.',
        secenek: ['going', ['to go', '{suggest} yanında {to} gelmez: {suggested going}.'], ['us to go', '{suggest} kişi + {to} almaz: {suggested going} ya da {suggested that we go}.']],
        tr: 'Mina göle gitmeyi önerdi.', neden: '{suggest} + {-ing}: birlikte yapılacak bir öneri.', ipucu: ['{suggest} hangi fiillerin ailesinden: {enjoy} mı, {want} mı?', 'Öneri bir etkinlik: “gitme”.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'read', fiil: 'finish / read', durum: 'Arkadaşın üç aydır aynı romanı çantasında taşıyor.', cumle: 'Have you ___ that book yet?', cevap: ['finished reading'],
        tani: { 'finished to read': '{finish} yanında {-ing} gelir: {finished reading}.', 'finish reading': '{Have you} yanında üçüncü biçim: {finished}.', 'finished read': 'İkinci fiil {-ing} alır: {reading}.' },
        tr: 'O kitabı okumayı bitirdin mi artık?', neden: '{finish} + {-ing}. İlk fiil zamanı taşır, ikincisi {-ing} kalır.', ipucu: ['{Have you} + üçüncü biçim.', 'Sonra {-ing}.'] },
      { id: 'n7', tur: 'sec', durum: 'Tatilin ilk günü. Alarm kapalı, perde kapalı.', cumle: 'I love ___ a plan!',
        secenek: ['not having', ['don’t having', '{-ing} biçimi {don’t} almaz: {not having}.'], ['no having', 'Olumsuzu {not} kurar: {not having}.']],
        tr: 'Planımın olmamasına bayılıyorum!', neden: 'Plan yapmamayı seviyorsun, sevmediğin bir şey yok. Olumsuzluk işe ait olduğu için {not}, {-ing} önüne gelir.', ipucu: ['{having} nasıl olumsuz olur?', '{do} yardımcısı yalnızca çekimli fiile gelir.'] },
      { id: 'n8', tur: 'diz', durum: 'Kerem altı aydır dişini tutarak dolaşıyor.', tr: 'Kerem diş hekimine gitmeyi erteleyip duruyor.', parca: ['Kerem', 'keeps', 'putting off', 'going', 'to the dentist.'], sahte: ['to go', 'put off'],
        neden: 'Erteleme sürüp gidiyor: {keep}. {keep} de {put off} da arkasındaki işi {-ing} ile ister.', ipucu: ['{put off} “ertelemek”. O da {-ing} ister.', '{keeps} + {-ing} + {-ing}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'turn', fiil: 'mind / turn down', durum: 'Yarın sınavın var. Yan odada davul çalışması sürüyor.', diyalog: [['Sen', 'Would you ___ the music?'], ['Kardeşin', 'It isn’t music, it’s art. But OK.']], cevap: ['mind turning down'],
        tani: { 'mind to turn down': '{mind} yanında {-ing} gelir: {mind turning down}.', 'mind turn down': 'İkinci fiil {-ing} alır: {turning down}.', 'mind turning': '“Kısmak” {turn down}: {mind turning down}.' },
        tr: 'Müziği kısmanda sakınca var mı?', neden: '{Would you mind} + {-ing}. {-ing} fiile eklenir, {down} yerinde kalır.', ipucu: ['{turn down} iki kelime. {-ing} hangisine gelir?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Ece yeni bir spor salonuna başladı. İki arkadaşı iki ayrı şey aktarıyor.', diyalog: [['Sam', 'Ece suggested going together.'], ['Nora', 'Ece suggested that I go.']],
        secenek: ['Sam’e göre Ece de gelecek, Nora’ya göre yalnızca Nora gidecek.', ['Sam’e göre yalnızca Sam gidecek, Nora’ya göre Ece de gelecek.', '{that I go}: giden yalnızca “ben”, yani Nora.'], ['İkisine göre de Ece kimseyi istemiyor.', '{suggest} “önermek” demek. İkisi de gitmek üzerine bir öneri.']],
        tr: 'Sam: Ece birlikte gitmeyi önerdi. Nora: Ece benim gitmemi önerdi.', neden: '{suggested going}: ortak iş. {suggested that I go}: işi yapacak kişi ayrıca söylenir.', ipucu: ['İkinci cümlede gidecek olan kim yazıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'eat', fiil: 'give up / eat', durum: 'Kerem’in dolabında yalnızca salatalık kalmış.', diyalog: [['Ece', 'Chocolate cake?'], ['Kerem', 'No, thanks. I’ve ___ sugar. Please take it away!']], cevap: ['given up eating'],
        tani: { 'gave up eating': '{I’ve} yanında üçüncü biçim: {given up}.', 'given up to eat': '{give up} yanında {-ing} gelir: {given up eating}.', 'given up eat': 'İkinci fiil {-ing} alır: {eating}.' },
        tr: 'Yok, sağ ol. Şeker yemeyi bıraktım. Lütfen götür onu!', neden: 'Kerem şeker yemeyi bıraktı. {give up} iki parçalıdır, {have} yanında yalnızca {give} değişir: {given up}.', ipucu: ['{I’ve} + üçüncü biçim + {up} + ...'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sağlıklı yaşamaya karar verdi ve senden dürüst bir liste istiyor: nelerden keyif alırsın, neyi bıraktın, neyi hep ertelersin?', diyalog: [['Nora', 'I’ve given up drinking cola and I enjoy cycling to work. What about you?'], ['Sen', '...']],
        olcut: ['En az dört ayrı fiil + {-ing}.', 'Bir {keep} + {-ing} cümlesi.', 'Bir {not} + {-ing}.'], ornek: 'I’ve stopped taking the lift, but I live on the first floor. I enjoy walking by the sea. I keep putting off buying new trainers. I can’t imagine giving up bread. And at weekends I really enjoy not doing anything!' },
      { id: 'o5', tur: 'sec', durum: 'Fotoğrafçı düğünde herkesi çekiyor. Büyükannen saçını düzeltiyor.', diyalog: [['Fotoğrafçı', 'Is it OK if I take one more?'], ['Büyükannen', 'Of course! I don’t mind ___ at all.']],
        secenek: ['being photographed', ['photographing', 'Fotoğrafı çeken büyükanne değil. Çekiliyor: {being photographed}.'], ['be photographed', '{mind} yanında {-ing}: {being}.']],
        tr: 'Tabii! Fotoğrafımın çekilmesi beni hiç rahatsız etmez.', neden: 'Büyükannen çekmiyor, çekiliyor. {mind} ise {-ing} ister; ikisi birleşince {being photographed} olur.', ipucu: ['Büyükanne çeken mi, çekilen mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'break', fiil: 'admit / break', durum: 'Vazo yerde. Üç kardeş sorguda, sonunda biri konuştu.', diyalog: [['Annen', 'So, who was it?'], ['Sen', 'Ali. He’s ___ it.']], cevap: ['admitted breaking', 'admitted having broken'],
        tani: { 'admitted to break': '{admit} yanında {-ing}: {admitted breaking}.', 'admitted break': 'İkinci fiil {-ing} alır: {breaking}.', 'admitting breaking': '{He’s} burada {He has}: {admitted}.', 'admitted to breaking': 'Bu da duyulur. Kısa biçimi {admitted breaking}.' },
        tr: 'Ali. Kırdığını itiraf etti.', neden: '{admit} + {-ing}: yaptığını kabul etmek.', ipucu: ['{He’s} = {He has}. Sonra {admit} + {-ing}.'] },
      { id: 'o7', tur: 'diz', durum: 'Dağın yarısındasınız. Deniz yere oturdu, vazgeçmek üzere.', tr: 'Yürümeye devam et! Neredeyse vardık.', parca: ['Keep', 'walking!', 'We’re', 'nearly', 'there.'], sahte: ['to walk!', 'Walk'],
        neden: '{keep} + {-ing}: durma, sürdür.', ipucu: ['“Devam et” burada hangi fiille?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Kendine dürüst bir mektup yaz: yapmaktan keyif aldıkların, bıraktıkların, erteleyip durdukların ve hayal bile edemediklerin.',
        olcut: ['En az beş ayrı fiil + {-ing}.', 'Bir {not} + {-ing}.', 'Son cümlede kendine bir öneri var.'], ornek: 'Dear me, you enjoy cooking, but you avoid washing up. You gave up learning the guitar after two songs. You keep buying books and you never finish reading them. You put off calling old friends. You can’t imagine living far from the sea. You love not having a plan. I suggest starting with one phone call today.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Ev arkadaşı arıyorsun. İlanında dürüst ol: neyi seversin, neye dayanamazsın, ev arkadaşından ne rica edersin?', kariyer: 'Yeni bir ekip arkadaşı arıyorsunuz. İlanda dürüst ol: ekip nelerden keyif alır, neye dayanamaz, yeni gelenden ne rica eder?',
        olcut: ['{enjoy, can’t stand, mind, avoid} fiillerinden en az üçü.', 'Bir {Would you mind} sorusu.', '{to} yerine {-ing} kullandığımı kontrol ettim.'], ornek: 'We’re a small team and we enjoy laughing at work. We can’t stand having long meetings. We avoid sending emails after six. Would you mind sharing a desk with a dog? If not, stop reading and call us!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Kahramanın bir şeyi yapmayı bırakamıyor: konuşmayı, dans etmeyi ya da kapıları saymayı. Bir gününü anlat. Sonunda ne oldu?',
        olcut: ['{keep, stop, go on} yanında {-ing}.', 'Bir {suggest} cümlesi.', 'Sonu şaşırttı.'], ornek: 'Mr Green couldn’t stop dancing. He kept dancing in the bank and on the bus. His doctor suggested wearing heavy shoes. It didn’t help. He went on dancing, only louder. Then a famous theatre called him. Now he can’t imagine sitting down!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. {Keep smiling!, Stop talking!, Would you mind waiting?} afişlerde ve dizilerde bol. İki örnek bul ya da hatırla. Birinci fiili değiştirip yeni bir cümle kur.',
        olcut: ['Gerçek örnekler yakaladım.', 'Birinci fiili gösterdim.', 'Yeni cümlemde {-ing} korundu.'], ornek: 'On a T-shirt I read: Keep smiling! The first verb is “keep”. In a film a teacher shouts: Stop talking! My new sentence is: I suggest smiling and I don’t mind talking.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'If you drive that fast, you risk ___ your licence.', secenek: ['losing', ['to lose', '{risk} yanında {-ing} gelir: {losing}.'], ['lose', 'İkinci fiil {-ing} alır: {losing}.']], tr: 'O kadar hızlı sürersen ehliyetini kaybetme riskin var.', neden: '{risk} + {-ing}: başına gelebilecek iş.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'laugh', fiil: 'stop / laugh', cumle: 'The film was so funny that we couldn’t ___.', cevap: ['stop laughing'], tani: { 'stop to laugh': 'Bu “gülmek için durmak” olur: {stop laughing}.', 'stopped laughing': '{couldn’t} yanında yalın fiil: {stop}.', 'stop laugh': 'İkinci fiil {-ing} alır: {laughing}.' }, tr: 'Film öyle komikti ki gülmeyi durduramadık.', neden: '{couldn’t} + yalın {stop} + {-ing}.' },
      { id: 'h3', tur: 'sec', cumle: 'The boy denied ___ the ball over the wall.', secenek: ['kicking', ['to kick', '{deny} yanında {-ing} gelir: {kicking}.'], ['not kicking', '{deny} zaten “yapmadım demek”. {not} anlamı tersine çevirir.']], tr: 'Çocuk topu duvarın üstünden attığını inkâr etti.', neden: '{deny} + {-ing}: yaptığını kabul etmemek.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'ask', fiil: 'mind / ask', cumle: 'I don’t ___ how old I am. I’m proud of it!', cevap: ['mind being asked'], tani: { 'mind asking': 'Soran sen değilsin, sana soruluyor: {mind being asked}.', 'mind to be asked': '{mind} yanında {-ing}: {being asked}.', 'mind be asked': '{be} de {-ing} alır: {being asked}.' }, tr: 'Kaç yaşında olduğumun sorulması beni rahatsız etmez. Yaşımla gurur duyuyorum!', neden: 'Edilgen {-ing}: {being} + üçüncü biçim.' },
      { id: 'h5', tur: 'sec', cumle: 'I can’t imagine my father ___ a pink suit!', secenek: ['wearing', ['to wear', '{imagine} + kişi + {-ing}: {wearing}.'], ['wears', 'İkinci fiil {-ing} alır: {wearing}.']], tr: 'Babamı pembe bir takım elbiseyle hayal edemiyorum!', neden: '{imagine} + kişi + {-ing}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu düğmeye dokunmaktan kaçının.', parca: ['Avoid', 'touching', 'this', 'button.'], sahte: ['to touch', 'touch'], neden: '{avoid} + {-ing}: uyarı yazılarının sevdiği kalıp.' }
    ],

    uret: [
      function () {
        var o = al(ING), t = {}, c = T.dil.ing(o[2]);
        t['to ' + o[2]] = '{' + o[1] + '} yanında {to} değil {-ing} gelir: {' + c + '}.';
        t[o[2]] = 'İkinci fiil yalın kalmaz: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: o[2], tani: t, cumle: bitir(o[0] + '___' + o[3]), cevap: [c], tr: o[4], neden: '{' + o[1] + '} + {-ing}: ikinci fiil isim gibi davranır.' };
      },
      function () {
        var o = R.sec(DEGIL), c = 'not ' + T.dil.ing(o[3]);
        return { tur: 'sec', cumle: o[0] + ' ' + o[1] + '___' + o[4] + '.',
          secenek: [c, ['don’t ' + o[3], '{-ing} isteyen fiilin yanında {don’t} kalamaz: {' + c + '}.'], ['not to ' + o[3], 'Baştaki fiil {-ing} ister: {' + c + '}.']],
          tr: o[5], neden: '{-ing} biçiminin olumsuzu: {not} + {-ing}.' };
      },
      function () {
        var o = al(ONERI), t = {}, c = 'suggested ' + T.dil.ing(o[2]);
        t['suggested to ' + o[2]] = '{suggest} yanında {to} gelmez: {' + c + '}.';
        t['suggested us to ' + o[2]] = '{suggest} kişi + {to} almaz: {' + c + '}.';
        t['suggested ' + o[2]] = 'İkinci fiil {-ing} alır: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: 'suggest / ' + o[2], tani: t, cumle: o[0] + ' ' + o[1] + ' ___ ' + o[3] + '.', cevap: [c], tr: o[4], neden: 'Ortak öneri: {suggested} + {-ing}.' };
      }
    ]
  });
})();
