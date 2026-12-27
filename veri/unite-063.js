/* Ünite 63: there's no point in, it's worth, have trouble, spend / waste time, busy, go swimming + -ing */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, fiil, devam, kalıp, TR] */
  var KALIP = {
    gunluk: [
      ['There’s no point in ', 'call', ' him. His phone’s off', 'there’s no point in', 'Onu aramanın anlamı yok. Telefonu kapalı.'], ['This film is worth ', 'watch', ' twice', 'be worth', 'Bu film iki kez izlenmeye değer.'], ['I had trouble ', 'find', ' your street', 'have trouble', 'Sokağını bulmakta zorlandım.'],
      ['It’s no use ', 'cry', '. The ice cream’s on the floor', 'it’s no use', 'Ağlamanın faydası yok. Dondurma yerde.'], ['Mina’s busy ', 'make', ' a cake for Sam', 'busy', 'Mina Sam’e pasta yapmakla meşgul.'], ['We spent the whole day ', 'look', ' for the cat', 'spend + zaman', 'Bütün günü kediyi aramakla geçirdik.']
    ],
    kariyer: [
      ['There’s no point in ', 'print', ' it. It’s got a mistake', 'there’s no point in', 'Yazdırmanın anlamı yok. İçinde bir hata var.'], ['Her offer is worth ', 'think', ' about', 'be worth', 'Teklifi üzerinde düşünmeye değer.'], ['They had difficulty ', 'read', ' my handwriting', 'have difficulty', 'El yazımı okumakta güçlük çektiler.'],
      ['Don’t waste time ', 'write', ' a long email', 'waste + zaman', 'Uzun bir e-posta yazarak vakit kaybetme.'], ['Everyone’s busy ', 'prepare', ' for the concert', 'busy', 'Herkes konsere hazırlanmakla meşgul.'], ['He spends hours ', 'talk', ' to clients', 'spend + zaman', 'Müşterilerle konuşarak saatler geçirir.']
    ]
  };
  /* go + -ing: [cümle, doğru, sapma1, neden, sapma2, neden, TR] */
  var GO = [
    ['It’s hot. Let’s', 'go swimming', 'go to swimming', '{go} ile etkinlik arasına {to} girmez: {go swimming}.', 'go swim to', 'Etkinlik {-ing} ile gelir: {go swimming}.', 'Hava sıcak. Hadi yüzmeye gidelim.'],
    ['We had no food, so we', 'went shopping', 'went to shopping', '{go shopping} kalıbında {to} yok.', 'made shopping', '“Alışveriş yapmak” burada {go shopping}: {went shopping}.', 'Evde yiyecek yoktu, alışverişe gittik.'],
    ['There’s snow on the mountains. Shall we', 'go skiing', 'go to skiing', '{go} yanında etkinlik {to} almadan gelir: {go skiing}.', 'go for skiing', '{for} gerekmez: {go skiing}.', 'Dağlarda kar var. Kayağa gidelim mi?'],
    ['My grandfather', 'goes fishing', 'goes to fishing', '{go fishing}: araya {to} girmez.', 'goes for fishing', '{for} gerekmez: {goes fishing}.', 'Dedem balığa gider.']
  ];
  var GO_SON = ['', '', '?', ' every Sunday'];
  /* worth mü, no point mi: [durum, değer mi, fiil + devam, TR] */
  var DEGER = [['The museum’s tiny, but it’s beautiful.', 1, 'visiting', 'Müze küçücük ama çok güzel. Gezmeye değer.'], ['The shop closed an hour ago.', 0, 'going there now', 'Dükkân bir saat önce kapandı. Şimdi oraya gitmenin anlamı yok.'], ['The book’s long, but you’ll love it.', 1, 'reading', 'Kitap uzun ama bayılacaksın. Okumaya değer.'], ['He never listens to anybody.', 0, 'arguing with him', 'Kimseyi dinlemez. Onunla tartışmanın anlamı yok.'], ['The old bike only needs a new wheel.', 1, 'repairing', 'Eski bisiklete yalnızca yeni bir tekerlek gerek. Tamir etmeye değer.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 63,
    slogan: 'Değer mi, boşuna mı?',
    kesif: {
      tur: 'sinif',
      giris: 'Altı küçük sahne. Kendine sor: bu işe kalkışmaya **değer mi**, yoksa **boşuna mı**? Seçince İngilizcesi görünsün.',
      soru: 'Değer mi, boşuna mı?',
      etiketler: [['deger', 'Değer'], ['bos', 'Boşuna']],
      maddeler: [
        { f: 'A two-hour queue for the best soup in town', tr: 'Çorbayı içen herkes gülümseyerek çıkıyor.', k: 'deger', cumle: 'It’s worth waiting.', ipucu: 'Çıkanların yüzüne bak.' },
        { f: 'A letter to a friend who has moved', tr: 'Eski adresi var elinde, yenisi yok.', k: 'bos', cumle: 'There’s no point in sending it there.', ipucu: 'Mektup kime ulaşır?' },
        { f: 'An old castle on a hill', tr: 'Yol dik ama tepeden bütün deniz görünüyor.', k: 'deger', cumle: 'The castle is worth visiting.', ipucu: 'Tepede seni ne bekliyor?' },
        { f: 'A conversation with a parrot about money', tr: 'Papağan yalnızca “merhaba” diyor.', k: 'bos', cumle: 'It’s no use asking him.', ipucu: 'Papağan sana ne cevap verir?' },
        { f: 'A long film with a brilliant ending', tr: 'Herkes son sahneyi anlatmamak için dilini ısırıyor.', k: 'deger', cumle: 'It’s worth watching to the end.', ipucu: 'Son sahne için ne diyorlar?' },
        { f: 'Your keys, inside the locked car', tr: 'Cama vurup duruyorsun. Araba boş.', k: 'bos', cumle: 'There’s no point in knocking.', ipucu: 'İçeride açacak biri var mı?' }
      ],
      sonuc: 'Değse de boşuna da olsa iş hep {-ing} ile geldi: {worth waiting, no point in sending, no use asking}. Bu ünitedeki kalıpların ortak yanı bu. Çoğunda arada edat bile yok.'
    },
    ogren: {
      sezdir: 'Yağmur başladı, sen çamaşırları yeni astın. Balkona koşuyorsun, annen koltuktan sesleniyor: “Boşuna uğraşma, sırılsıklam oldular bile.” İngilizcesi hazır bir kalıp: {There’s no point in running. They’re already wet.} Türkçedeki “-manın anlamı yok”, İngilizcede {no point in} + {-ing}.',
      mantik: [
        'Bazı kalıplar arkasındaki işi hep {-ing} ile ister. **Değer, değmez:** {it’s worth seeing, it isn’t worth seeing}. **Boşuna:** {there’s no point in waiting, it’s no use / no good waiting}. **Zorlanmak:** {have trouble / difficulty / a problem finding}. Burada {to find} kurulmaz.',
        '**Zaman:** {spend an hour cooking, waste time arguing}. **Meşgul olmak:** {busy working}. **Etkinliğe gitmek:** {go swimming, go shopping, go skiing}; araya {to} girmez. {worth} cümlesinde şey başa da geçebilir: {It’s worth reading this book. / This book is worth reading.}'
      ],
      kurulum: [
        ['-meye değer', 'The view is worth seeing.', 'be worth + -ing'],
        ['-menin anlamı yok', 'There’s no point in arguing.', 'there’s no point in + -ing'],
        ['-mekte zorlanmak', 'I had trouble sleeping.', 'have trouble / difficulty + -ing'],
        ['... -erek zaman geçirmek', 'She spends hours reading.', 'spend / waste + zaman + -ing'],
        ['-meye gitmek', 'We’re going skiing.', 'go + -ing (to yok)']
      ],
      kullanim: [
        { ad: 'worth', ac: 'Emeğe, paraya, yola değen şey.', gunluk: [['It’s an old car, but it’s worth keeping.', 'Eski bir araba ama elde tutmaya değer.'], ['Is that new place worth trying?', 'O yeni yer denemeye değer mi?']], kariyer: [['This idea is worth discussing.', 'Bu fikir konuşmaya değer.']] },
        { ad: 'no point, no use', ac: 'Sonuç vermeyecek iş. İkisi de çok sık duyulur.', gunluk: [['There’s no point in getting angry.', 'Kızmanın anlamı yok.'], ['It’s no use shouting. She can’t hear you.', 'Bağırmanın faydası yok. Seni duyamıyor.']], kariyer: [['There’s no point in having a meeting without her.', 'O olmadan toplantı yapmanın anlamı yok.']] },
        { ad: 'trouble, difficulty', ac: 'Bir işi yaparken zorlanmak.', gunluk: [['Did you have any trouble parking?', 'Park ederken zorlandın mı?']], kariyer: [['New staff often have difficulty understanding him.', 'Yeni çalışanlar onu anlamakta çoğu kez güçlük çeker.']] },
        { ad: 'spend, waste, busy', ac: 'Zamanın nereye gittiğini söyler.', gunluk: [['I wasted an hour looking for my glasses.', 'Gözlüğümü arayarak bir saat harcadım.'], ['He’s busy fixing his bike.', 'Bisikletini tamir etmekle meşgul.']], kariyer: [['We spent all morning answering calls.', 'Bütün sabahı telefonlara cevap vererek geçirdik.']] },
        { ad: 'go + -ing', ac: 'Dışarıda yapılan etkinlikler: {swimming, shopping, fishing, dancing, camping}.', gunluk: [['Do you want to go dancing on Friday?', 'Cuma dansa gitmek ister misin?']], kariyer: [['I went running with a client this morning.', 'Bu sabah bir müşteriyle koşuya çıktım.']] }
      ],
      yazim: [
        ['worth', 'Yazı “o” ile, ses “ö” ile: “wörth”.'],
        ['skiing', 'İki i yan yana: ski + ing.']
      ],
      tuzaklar: [
        { yanlis: 'It’s worth to visit the castle.', dogru: 'It’s worth visiting the castle.', neden: '“Gezmeye değer”deki “-meye” akla {to} getirir. {worth} yanında hep {-ing}.' },
        { yanlis: 'I spent two hours to clean the kitchen.', dogru: 'I spent two hours cleaning the kitchen.', neden: '“Temizlemek için” gibi düşünülür. {spend} + süre + {-ing}.' },
        { yanlis: 'Let’s go to shopping.', dogru: 'Let’s go shopping.', neden: 'Türkçedeki “alışveriş**e** gitmek” bir {to} aratır. Bu kalıpta araya hiçbir şey girmez.' },
        { yanlis: 'I had difficulty to understand him.', dogru: 'I had difficulty understanding him.', neden: '{have difficulty} arkasında iş {-ing} ile gelir.' },
        { yanlis: 'There is no meaning to wait.', dogru: 'There’s no point in waiting.', neden: '“Anlamı yok” kelime kelime çevrilmez. Kalıp hazır: {no point in} + {-ing}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'There’s no point in running.', durum: 'Metronun kapıları gözünüzün önünde kapandı. Deniz ne demek istiyor?', secenekTr: true,
        secenek: ['Koşmak boşuna, tren kaçtı.', ['Koşmaya değer, yetişebilirler.', 'Değseydi {it’s worth running} derdi. {no point}: anlamı yok.'], ['Koşmak yasak, yavaş yürümeliler.', 'Yasak {mustn’t} ile söylenir. Deniz işin sonuç vermeyeceğini söylüyor.']],
        tr: 'Koşmanın anlamı yok.', neden: '{There’s no point in} + {-ing}: iş sonuç vermeyecek.', ipucu: ['Tren hâlâ kapıda mı?', '{no point} “anlamı yok, boşuna” demek.'] },
      { id: 'n2', tur: 'sec', durum: 'Sinemadan çıktınız. Ece’nin gözleri hâlâ yaşlı, gülümsüyor.', cumle: 'You must go and see it. It’s really worth ___.',
        secenek: ['watching', ['to watch', '{worth} yanında {to} gelmez: {worth watching}.'], ['watch', '{worth} yalın fiil almaz: {worth watching}.']],
        tr: 'Mutlaka git, gör. Gerçekten izlemeye değer.', neden: '“-meye değer”: {worth} arkasında hep {-ing}.', ipucu: ['“İzlemeye” kelimesindeki “-ye” ekini çevirme.', '{worth} bu ünitedeki öbür kalıplar gibi davranır.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'open', fiil: 'have trouble / open', durum: 'Kavanoz elden ele dolaştı. Sonunda büyükannen tek hamlede açtı.', cumle: 'Everybody ___ that jar. Grandma did it in two seconds.', cevap: ['had trouble opening'],
        tani: { 'had trouble to open': '{have trouble} yanında {to} gelmez: {had trouble opening}.', 'had trouble open': 'İkinci fiil {-ing} alır: {opening}.', 'has trouble opening': 'Olay bitti, geçmişte: {had}.', 'had trouble with opening': 'Kısa biçimi yeter: {had trouble opening}.' },
        tr: 'O kavanozu açmakta herkes zorlandı. Büyükannem iki saniyede açtı.', neden: '“-mekte zorlanmak”: {have trouble} + {-ing}, arada bir şey yok.', ipucu: ['{have} geçmişte ne olur?', '{trouble} arkasındaki fiil {-ing} alır.'] },
      { id: 'n4', tur: 'diz', durum: 'Kerem’in Pazar planı belli: iki kitap, bir hamak.', tr: 'Kerem pazar günlerini kitap okuyarak geçirir.', parca: ['Kerem', 'spends', 'his Sundays', 'reading', 'books.'], sahte: ['to read', 'reads'],
        neden: '{spend} + zaman + {-ing}: “-erek zaman geçirmek”.', ipucu: ['Önce zaman, sonra iş.', '“Okuyarak”: hangi biçim?'] },
      { id: 'n5', tur: 'sec', durum: 'Buzdolabında yalnızca bir limon var. Misafirler akşama geliyor.', cumle: 'We need food. Let’s go ___.',
        secenek: ['shopping', ['to shopping', '{go} ile etkinlik arasına {to} girmez: {go shopping}.'], ['for shop', 'Etkinlik {-ing} ile gelir: {go shopping}.']],
        tr: 'Yiyecek lazım. Hadi alışverişe gidelim.', neden: '{go} + {-ing}: alışveriş, yüzme, balık, kamp hep böyle.', ipucu: ['“Alışverişe” kelimesindeki “-e” ekini bırak.', '{go} + {-ing}.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'ask', fiil: 'no point / ask', durum: 'Mina yol tarifi için Sam’e dönüyor. Sam bu şehre dün geldi.', cumle: 'There’s ___ Sam. He only arrived yesterday!', cevap: ['no point in asking', 'no point asking'],
        tani: { 'no point to ask': 'Bu kalıpta {to} yok: {no point in asking}.', 'no point in ask': 'Edattan sonra {-ing}: {asking}.', 'not point in asking': 'İsmin önünde {no} gerekir: {no point}.' },
        tr: 'Sam’e sormanın anlamı yok. Daha dün geldi!', neden: '{There’s no point in} + {-ing}. Konuşurken {in} düşebilir.', ipucu: ['“Anlamı yok” kalıbı {There’s no ...} diye başlar.', '{point} + {in} + {-ing}.'] },
      { id: 'n7', tur: 'sec', durum: 'Deniz’i arıyorsun. Annesi açıyor, arkadan matkap sesi geliyor.', cumle: 'He can’t come to the phone. He’s busy ___ a shelf.',
        secenek: ['putting up', ['to put up', '{busy} yanında iş {-ing} ile gelir: {busy putting up}.'], ['put up', 'Yalın fiil olmaz: {busy putting up}.']],
        tr: 'Telefona gelemez. Raf takmakla meşgul.', neden: '“-mekle meşgul”: {busy} + {-ing}, arada edat yok.', ipucu: ['Deniz şu anda bir işin ortasında.', '{busy} arkasına {-ing} doğrudan gelir.'] },
      { id: 'n8', tur: 'diz', durum: 'Otomat parayı yuttu ama çikolata düşmedi. Sam makineye bağırıyor.', tr: 'Makineye bağırmanın faydası yok.', parca: ['It’s', 'no use', 'shouting', 'at the machine.'], sahte: ['to shout', 'not'],
        neden: '{It’s no use} + {-ing}: “faydası yok, boşuna”.', ipucu: ['“Faydası yok” burada üç kelimelik bir başlangıç.', '{no use} arkasında {-ing}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'keep', fiil: 'worth / keep', durum: 'Taşınıyorsunuz. Mina kırık bir lambayı havaya kaldırdı.', diyalog: [['Mina', 'Shall we throw this away?'], ['Sen', 'No! It was my grandfather’s. It’s ___.']], cevap: ['worth keeping'],
        tani: { 'worth to keep': '{worth} yanında {to} gelmez: {worth keeping}.', 'worth keep': '{worth} arkasında {-ing}: {keeping}.', 'worth to be kept': 'Edilgene gerek yok, kısa yolu {worth keeping}.' },
        tr: 'Hayır! Dedemindi. Saklamaya değer.', neden: 'Lamba saklanacak olan şey ama {worth keeping} yeter; edilgen kurulmaz.', ipucu: ['“-maya değer”: tek kelime + {-ing}.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Aynı lokanta, iki yorum. Gitsek mi, gitmesek mi?', diyalog: [['Ece', 'It’s a long way, but it’s worth going.'], ['Sam', 'There’s no point in going without a reservation.']],
        secenek: ['Ece gitmeyi öneriyor, Sam önce yer ayırtın diyor.', ['Sam gitmeyi öneriyor, Ece önce yer ayırtın diyor.', '{reservation} Sam’in cümlesinde. Ece yola değer diyor.'], ['İkisi de lokantanın kötü olduğunu düşünüyor.', '{worth going} övgüdür. Sam de yemeği değil, yersiz gitmeyi boşuna buluyor.']],
        tr: 'Ece: Yolu uzun ama gitmeye değer. Sam: Yer ayırtmadan gitmenin anlamı yok.', neden: '{worth} değerini, {no point} sonuç vermeyeceğini söyler. İkisi birbirini tutabilir.', ipucu: ['Sam hangi şartta “boşuna” diyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'look', fiil: 'two hours / look', durum: 'Ece’nin gözlüğü bütün sabah başının üstündeydi.', diyalog: [['Kerem', 'Why are you so late?'], ['Ece', 'I spent ___ for my glasses. Don’t laugh!']], cevap: ['two hours looking'],
        tani: { 'two hours to look': '{spend} + süre arkasında {to} gelmez: {two hours looking}.', 'two hours look': 'İkinci fiil {-ing} alır: {looking}.', 'looking two hours': 'Önce süre, sonra iş: {two hours looking}.', 'two hours for looking': '{for} gerekmez: {two hours looking}.' },
        tr: 'İki saatimi gözlüğümü arayarak geçirdim. Gülme!', neden: '{spend} + süre + {-ing}. Türkçedeki “-erek” işini {-ing} görür.', ipucu: ['Önce süre gelir, hemen arkasından {-ing}.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora bir hafta sonu için şehrine geliyor. Neyi görmeye değer, neyin anlamı yok, nerede zorlanır, ne yapmaya gidebilirsiniz?', diyalog: [['Nora', 'I’ve only got two days. Should I see the old castle, the market and the new shopping centre?'], ['Sen', '...']],
        olcut: ['Bir {worth} + {-ing} ve bir {no point in} + {-ing}.', 'Bir {have trouble} + {-ing}.', 'Bir {go} + {-ing} önerisi.'], ornek: 'The castle is worth seeing, but go early. The market is worth visiting, too. There’s no point in going to the shopping centre. It’s the same everywhere! You’ll have trouble finding a taxi, so bring good shoes. On Sunday we can go swimming. Don’t spend too much time packing!' },
      { id: 'o5', tur: 'sec', durum: 'Yaşlı televizyon üçüncü kez bozuldu. Tamirci başını sallıyor.', diyalog: [['Tamirci', 'I can fix it, but it’ll cost more than a new one.'], ['Sen', 'Then it’s not worth ___.']],
        secenek: ['repairing', ['to repair', '{worth} yanında {to} gelmez: {worth repairing}.'], ['being repair', '{worth} arkasında yalnızca {-ing}: {repairing}.']],
        tr: 'O zaman tamir ettirmeye değmez.', neden: 'Onarmak yenisinden pahalı, yani değmez. {worth} arkasındaki işi hep {-ing} ile alır.', ipucu: ['{worth} olumlu da olsa olumsuz da olsa aynı şeyi ister.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'swim', fiil: 'go / swim', durum: 'Haziran, okulun son günü. Hava otuz sekiz derece.', diyalog: [['Ali', 'What did you do after school?'], ['Sen', 'We ___ in the lake. The water was freezing!']], cevap: ['went swimming', 'swam'],
        tani: { 'went to swimming': '{go} ile etkinlik arasına {to} girmez: {went swimming}.', 'go swimming': 'Olay geçmişte: {went}.', 'went swim': 'Etkinlik {-ing} ile gelir: {went swimming}.', 'went to swim': 'Bu “yüzmek için gittik” olur. Etkinliğin kalıbı {went swimming}.' },
        tr: 'Göle yüzmeye gittik. Su buz gibiydi!', neden: '{go swimming} geçmişte {went swimming} olur. {to} yok.', ipucu: ['{go} geçmişe girsin, etkinlik {-ing} kalsın.'] },
      { id: 'o7', tur: 'diz', durum: 'Yeni komşun çok hızlı konuşuyor. Başını sallayıp gülümsüyorsun.', tr: 'Onu anlamakta güçlük çekiyorum.', parca: ['I', 'have', 'difficulty', 'understanding', 'him.'], sahte: ['to understand', 'difficult'],
        neden: 'Zorluk, anlama işinin içinde yaşanıyor. {have difficulty} bu işi {-ing} ile söyler, {to} ile değil.', ipucu: ['{have} yanında isim mi gelir, sıfat mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Kendi yaşadığın yer için dürüst bir gezi rehberi yaz: neler görmeye değer, neler vakit kaybı, turist nerede zorlanır, zamanını nasıl geçirsin?',
        olcut: ['En az iki {worth} + {-ing}.', 'Bir {no point in} ya da {no use} + {-ing}.', '{have trouble, spend, waste} arasından en az ikisi.'], ornek: 'Welcome to my town! The old bridge is worth seeing, especially at night. The museum is worth visiting if you like stones. There’s no point in looking for a beach. We haven’t got one. You’ll have trouble understanding the bus drivers, but they’re kind. Don’t waste time queuing for the famous kebab place. The one next door is better. Spend your last evening sitting in the tea garden and watching people. You can also go fishing with my uncle, but he talks a lot.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Geçen haftana bak: zamanını ne yaparak geçirdin, neyi yaparken vakit kaybettin, hangisi gerçekten değdi?', kariyer: 'Geçen iş haftana bak: zamanını ne yaparak geçirdin, neyi yaparken vakit kaybettin, hangisi gerçekten değdi?',
        olcut: ['Bir {spent} + süre + {-ing}.', 'Bir {wasted} + süre + {-ing}.', 'Bir {worth} ya da {no point} yargısı.'], ornek: 'I spent four hours answering emails on Monday. I wasted a whole morning waiting for a call. On Wednesday we were busy moving desks. I had trouble finding my chair after that. But on Friday I spent an hour helping a new colleague, and that was worth doing. There’s no point in counting the rest.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Süper kahraman emekli oluyor ve yerine geçecek kişiye öğüt bırakıyor. Neye değer, neyin faydası yok, nelerde zorlanacak?',
        olcut: ['Bir {It’s no use} + {-ing}.', 'Bir {have trouble / difficulty} + {-ing}.', 'Son cümle gülümsetti.'], ornek: 'Dear new hero, it’s no use hiding your face. My mother knew me on the first day. You’ll have difficulty finding a place to change your clothes. Don’t spend too much money on boots. The city is worth saving, but the pigeons aren’t. There’s no point in flying to work, because you still can’t park your cape anywhere.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Yorum sitelerinde {It’s worth visiting}, dizilerde {There’s no point in arguing}, reklamlarda {Go camping!} geçer. Üç örnek bul ya da hatırla. Kalıbı göster, sonra bir film ya da yer için kendi yorumunu yaz.',
        olcut: ['Gerçek örnekler yakaladım.', 'Kalıbı ve {-ing} fiilini gösterdim.', 'Kendi yorumum bir cümleyle bitti.'], ornek: 'On a travel page I read: The tower is worth climbing. In a series a mother says: There’s no point in lying to me. The pattern is “no point in” and then “lying”. My review of my own cooking: It isn’t worth trying, but the bread is good.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'It’s no good ___ to me about the noise. I’m the one with the drums!', secenek: ['complaining', ['to complain', '{It’s no good} arkasında {-ing} gelir: {complaining}.'], ['complain', '{no good} yalın fiil almaz: {complaining}.']], tr: 'Gürültüyü bana şikâyet etmenin faydası yok. Davul benim!', neden: '{It’s no good} da {It’s no use} gibi {-ing} ister.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'argue', fiil: 'argue', cumle: 'Don’t waste your time ___ with a cat. You can’t win.', cevap: ['arguing'], tani: { 'to argue': '{waste time} arkasında {to} gelmez: {arguing}.', argue: 'İkinci fiil {-ing} alır: {arguing}.', 'on arguing': '{on} gerekmez: {waste time arguing}.' }, tr: 'Bir kediyle tartışarak vaktini harcama. Kazanamazsın.', neden: '{waste time} + {-ing}: “-erek vakit kaybetmek”.' },
      { id: 'h3', tur: 'sec', cumle: 'Did you have any problems ___ the hotel?', secenek: ['finding', ['to find', '{have problems} arkasında {-ing} gelir: {finding}.'], ['for finding', '{for} gerekmez: {problems finding}.']], tr: 'Oteli bulmakta zorlandın mı?', neden: '{have problems / trouble / difficulty} üçü de {-ing} alır.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'fish', fiil: 'go / fish', cumle: 'On Sundays my uncle ___ and always comes home with a pizza.', cevap: ['goes fishing'], tani: { 'goes to fishing': '{go} ile etkinlik arasına {to} girmez: {goes fishing}.', 'go fishing': '{my uncle} tekil: {goes}.', 'goes fish': 'Etkinlik {-ing} ile gelir: {fishing}.', 'goes to fish': 'Etkinliğin kalıbı {goes fishing}.' }, tr: 'Dayım pazarları balığa gider ve eve hep pizzayla döner.', neden: '{go fishing} bir bütün. Yalnızca {go} çekilir.' },
      { id: 'h5', tur: 'sec', cumle: 'This bread is a week old. It isn’t ___ eating.', secenek: ['worth', ['value', '{value} bir isim. “Değmez” için {isn’t worth} + {-ing}.'], ['point', '{point} {There’s no point in} kalıbında gelir. Burada {worth}.']], tr: 'Bu ekmek bir haftalık. Yemeye değmez.', neden: '{be worth} + {-ing}. {worth} bir fiil değil, {be} ister.' },
      { id: 'h6', tur: 'diz', tr: 'Bütün gece ders çalışmakla meşguldüm.', parca: ['I was', 'busy', 'studying', 'all night.'], sahte: ['to study', 'with'], neden: '{busy} + {-ing}: arada edat yok.' }
    ],

    uret: [
      function () {
        var o = al(KALIP), t = {}, g = T.dil.ing(o[1]);
        t['to ' + o[1]] = '{' + o[3].replace(/ \+.*/, '') + '} kalıbında {to} gelmez: {' + g + '}.';
        t[o[1]] = 'Bu kalıp yalın fiil almaz: {' + g + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: o[1], tani: t, cumle: o[0] + '___' + o[2] + '.', cevap: [g], tr: o[4], neden: '{' + o[3].replace(/ \+.*/, '') + '} arkasındaki iş {-ing} ile gelir.' };
      },
      function () {
        var i = R.sec([0, 1, 2, 3]), o = GO[i];
        return { tur: 'sec', cumle: o[0] + ' ___' + (GO_SON[i] === '?' ? '?' : GO_SON[i] + '.'), secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: i === 3 ? 'Dedem her pazar balığa gider.' : o[6], neden: 'Etkinliğe gitmek: {go} + {-ing}, araya {to} girmez.' };
      },
      function () {
        var o = R.sec(DEGER), d = o[1] ? 'It’s worth' : 'There’s no point in';
        return { tur: 'sec', cumle: o[0] + ' ___ ' + o[2] + '.',
          secenek: [d, o[1] ? ['There’s no point in', 'İlk cümle övüyor. Boşuna değil: {It’s worth}.'] : ['It’s worth', 'İlk cümle sonuç çıkmayacağını gösteriyor: {There’s no point in}.'], ['It’s no point', 'Kalıp {There’s} ile başlar: {There’s no point in}. ' + (o[1] ? 'Burada ise {It’s worth}.' : '')]],
          tr: o[3], neden: o[1] ? 'Emeğe değiyor: {It’s worth} + {-ing}.' : 'Sonuç vermeyecek: {There’s no point in} + {-ing}.' };
      }
    ]
  });
})();
