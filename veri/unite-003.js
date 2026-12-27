/* Ünite 3: Present continuous ile present simple arasındaki seçim 1 */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  function kur() { var k = R.sec(O.kisiler), e = O.eylem(); return { k: k, e: e, su: k.be + ' ' + T.dil.ing(e.f), ge: k.uc ? T.dil.ekS(e.f) : e.f, simdi: R.tam(2) === 1 }; }

  T.unite({
    no: 3,
    slogan: 'Fotoğraf mı, düzen mi?',
    kesif: {
      tur: 'mercek',
      giris: 'Aynı kişi, iki ayrı bilgi. Her cümle bir **fotoğraf** mı (şu sıra ne oluyor), yoksa bir **kimlik** mi (genelde nasıl)?',
      kisiler: [
        { tr: 'Elif pilot. Bugün izinli, bahçede.', cumleler: [['Elif flies planes.', 'kimlik'], ['Elif is watering the flowers.', 'foto']] },
        { tr: 'Kerem şarkı yazar. Şu an elinde tornavida var.', cumleler: [['Kerem is fixing a chair.', 'foto'], ['Kerem writes songs.', 'kimlik']] },
        { tr: 'Nora Kanada’da yaşar. Bu ay teyzesinin evinde.', cumleler: [['Nora is staying with her aunt.', 'foto'], ['Nora lives in Canada.', 'kimlik']] }
      ],
      sonuc: 'Türkçede ikisine de “-yor” diyebiliriz: “Pilotluk yapıyor”, “çiçek suluyor”. İngilizce seni seçmeye zorlar: fotoğrafsa {is ... -ing}, kimlikse yalın fiil.'
    },
    ogren: {
      sezdir: '“Bursa’da oturuyorum.” “Şu an koltukta oturuyorum.” Türkçede fiil de ek de aynı. İngilizcede iki ayrı cümle: {I live in Bursa.} {I’m sitting on the sofa.} Dilin senden istediği şey yeni bir ek değil, yeni bir soru.',
      mantik: [
        'Fiilden önce kendine şunu sor: **Bu, şu sıralar süren bir şey mi, yoksa genel düzen mi?**',
        'Cümlene “şu sıralar” eklemek anlamı bozmuyorsa {am/is/are + -ing}. “Genelde, her zaman” daha iyi oturuyorsa yalın fiil.'
      ],
      kurulum: [
        ['Şu sıralar', 'I’m working. / She’s working. / Are they working?', 'now, at the moment, today, this week, Look!'],
        ['Genelde', 'I work. / She works. / Do they work?', 'usually, every day, on Mondays, never']
      ],
      kullanim: [
        { ad: 'Şu an ile genel', ac: 'Aynı fiil, iki ayrı bilgi.', gunluk: [['It’s snowing! It never snows here.', 'Kar yağıyor! Buraya hiç kar yağmaz.'], ['I’m drinking coffee, but I usually drink tea.', 'Kahve içiyorum ama genelde çay içerim.']], kariyer: [['She teaches biology. Right now she’s marking exams.', 'Biyoloji öğretmenidir. Şu an sınav okuyor.'], ['The printer usually works, but it’s making a strange noise.', 'Yazıcı genelde çalışır ama garip bir ses çıkarıyor.']] },
        { ad: 'Geçici ile kalıcı', ac: 'Süre sınırlı görünüyorsa {-ing}, uzun süreliyse yalın fiil.', gunluk: [['We’re living with my parents until the flat is ready.', 'Daire hazır olana kadar annemlerle yaşıyoruz.'], ['They live in a village.', 'Bir köyde yaşarlar.']], kariyer: [['I’m covering for Sam this week.', 'Bu hafta Sam’in yerine bakıyorum.'], ['I work in the sales team.', 'Satış ekibinde çalışırım.']] },
        { ad: 'always ile iki ton', ac: '{I always do} = her seferinde yaparım. {He’s always doing} = gereğinden sık yapıyor. İkincisinde çoğunlukla bir yakınma sezilir.', gunluk: [['I always lock the door.', 'Kapıyı her seferinde kilitlerim.'], ['You’re always leaving the lights on!', 'Işıkları hep açık bırakıyorsun!']], kariyer: [['She always checks her work.', 'Yaptığı işi her zaman kontrol eder.'], ['He’s always changing the plan.', 'Planı sürekli değiştirip duruyor.']] }
      ],
      yazim: [],
      tuzaklar: [
        { yanlis: 'Look! The bus comes.', dogru: 'Look! The bus is coming.', neden: '{Look!} şu anı gösteriyor. “Otobüs geliyor” bir fotoğraf.' },
        { yanlis: 'I am taking the bus every day.', dogru: 'I take the bus every day.', neden: '“Her gün otobüse biniyorum” derken “-yor” kullanırız, ama {every day} bir düzendir.' },
        { yanlis: 'What are you doing? I’m a nurse.', dogru: 'What do you do? I’m a nurse.', neden: '{What are you doing?} “Şu an ne yapıyorsun?” demektir. Meslek sormak için {What do you do?}' },
        { yanlis: 'I’m always having breakfast at seven.', dogru: 'I always have breakfast at seven.', neden: 'Sıradan bir alışkanlık yalın fiille anlatılır. {always} + {-ing}, “bu kadarı da fazla” tonu taşır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Kerem drives a taxi.', durum: 'Kerem hakkında ne öğrendin?', secenekTr: true,
        secenek: ['Mesleği taksi şoförlüğü.', ['Şu anda direksiyonda.', '{is driving} olurdu. {drives} genel bilgi verir; Kerem şu an evde olabilir.'], ['Bugün bir taksi kiraladı.', 'Bugüne özel bir durum {-ing} ile anlatılırdı.']],
        tr: 'Kerem taksi kullanır.', neden: '{drives}: kimlik bilgisi, genel düzen.', ipucu: ['Fotoğraf mı, kimlik mi?', '{drives} içinde {-ing} yok.'] },
      { id: 'n2', tur: 'sec', dinle: 'Mina is staying with her aunt.', durum: 'Mina hakkında ne öğrendin?', secenekTr: true,
        secenek: ['Bir süreliğine teyzesinde kalıyor.', ['Teyzesiyle yaşar, evi orası.', 'Kalıcı durum yalın fiille anlatılırdı: {She lives with her aunt.}'], ['Teyzesini sık sık ziyaret eder.', 'Tekrarlanan ziyaret {She often visits her aunt} olurdu.']],
        tr: 'Mina teyzesinde kalıyor.', neden: '{is staying}: geçici, süren bir durum.', ipucu: ['{-ing} duydun. Fotoğraf mı, kimlik mi?', 'Bu ev Mina’nın sürekli evi mi?'] },
      { id: 'n3', tur: 'sec', durum: 'Deniz’i evde bulamıyorsun.', diyalog: [['Sen', 'Where’s Deniz?'], ['Ece', 'In the garden. He ___ the flowers.']],
        secenek: ['is watering', ['waters', '{waters} genelde yaptığı işi anlatır. Sen şu anı sordun.'], ['is water', '{is} var ama fiil {-ing} almamış. İkisi birlikte olmadan “sürüyor” anlamı çıkmaz.']],
        tr: 'Bahçede. Çiçekleri suluyor.', neden: 'Soru şu anı soruyor. Cevap bir fotoğraf.', ipucu: ['Deniz şu an nerede ve ne yapıyor?', 'Fotoğrafsa {is} + {-ing}.'] },
      { id: 'n4', tur: 'sec', durum: 'Bu kez Deniz’in alışkanlığından söz ediliyor.', cumle: 'Deniz ___ the flowers every evening.',
        secenek: ['waters', ['is watering', '{every evening} bir düzen gösteriyor. Tek bir fotoğraf değil.'], ['water', '{Deniz} = {he}. Fiil {-s} ister.']],
        tr: 'Deniz çiçekleri her akşam sular.', neden: '{every evening}: tekrar eden düzen.', ipucu: ['{every evening} bir an mı, düzen mi?', 'Özne {he}: fiilin sonuna bak.'] },
      { id: 'n5', tur: 'yaz', zaman: 'simdi', kok: 'eat', durum: 'Piknikte arkadaşın arkasını döndü. Köpek masada.', cumle: 'Careful! The dog ___ your sandwich!', cevap: ['is eating'],
        tr: 'Dikkat! Köpek sandviçini yiyor!', neden: '{Careful!} şu anı gösteriyor, köpek sandviçi o sırada yiyor. Gözünün önündeki iş {is} + {-ing} ile söylenir.', ipucu: ['{Careful!} hangi zamanı gösteriyor?', '{The dog} = {it}: {is} + {-ing}.'] },
      { id: 'n6', tur: 'yaz', zaman: 'genis', kok: 'sleep', durum: 'Kedilerden genel olarak söz ediyorsun.', cumle: 'Cats ___ a lot.', cevap: ['sleep'],
        tr: 'Kediler çok uyur.', neden: 'Bütün kediler için geçerli, genel bir bilgi. {Cats} = {they}: fiil yalın.', ipucu: ['Belirli bir kedi mi, bütün kediler mi?', '{they} ile fiil ek almaz.'] },
      { id: 'n7', tur: 'diz', durum: 'Komşun seni yürürken gördü, şaşırdı.', tr: 'Genelde otobüse binerim ama bugün yürüyorum.', parca: ['I usually', 'take', 'the bus,', 'but today', 'I’m walking.'], sahte: ['I walk.', 'taking'],
        neden: 'İlk yarı düzen ({usually}), ikinci yarı bugüne özel. Tek cümlede iki yapı.', ipucu: ['{usually} yanındaki fiil yalın kalır.', 'Bugünkü istisna {-ing} ister.'] },
      { id: 'n8', tur: 'sec', durum: 'Otel resepsiyonundasın.', cumle: 'Excuse me, ___ English?',
        secenek: ['do you speak', ['are you speaking', 'Bu, “Şu an İngilizce mi konuşuyorsunuz?” demek. Sen genel bir beceriyi soruyorsun.'], ['are you speak', '{are} ile yalın fiil yan yana gelmez.']],
        tr: 'Pardon, İngilizce biliyor musunuz?', neden: 'Dil bilmek genel bir özelliktir: {do you speak}.', ipucu: ['Kişinin bir becerisini soruyorsun.', 'Genel bilgi sorusunu {do} kurar.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'genis', kok: 'finish', durum: 'Nora seni öğle saatinde evde buldu.', diyalog: [['Nora', 'You’re home early!'], ['Sen', 'I usually ___ at six, but the office is closed today.']], cevap: ['finish', 'finish work', 'stop'],
        tr: 'Genelde altıda çıkarım ama bugün ofis kapalı.', neden: '{usually} her günkü düzeni anlatır, bugünkü tatil ise bir istisna. Düzen yalın fiil ister.', ipucu: ['{usually} yanındaki fiil hangi biçimde?'] },
      { id: 'o2', tur: 'yaz', zaman: 'simdi', kok: 'do', fiil: 'he / do', durum: 'Pencereden Kerem’i merdivenle görüyorsunuz.', diyalog: [['Sen', 'Look at Kerem! What ___ with that ladder?'], ['Mina', 'I think he’s saving the cat.']], cevap: ['is he doing'],
        tr: 'Kerem’e bak! O merdivenle ne yapıyor?', neden: '{Look!} şu anı gösterir. Soruda {is} öne geçer.', ipucu: ['Mina’nın cevabındaki {he’s saving} hangi yapıda?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Altı aylık bir proje için İzmir’desin, sonra döneceksin. İki arkadaşın hangi cümlenin sana uyduğunu tartışıyor.',
        diyalog: [['Ece', 'I live in İzmir.'], ['Deniz', 'I’m living in İzmir.']],
        secenek: ['Deniz’in cümlesi: geçici olduğunu da söylüyor.', ['Ece’nin cümlesi: oturmak zaten sürekli bir iştir.', 'Ece’nin cümlesi doğru İngilizce, ama dinleyen seni kalıcı olarak İzmirli sanır.'], ['Fark yok, ikisi aynı şeyi söylüyor.', 'İkisi de doğru cümle, ama verdikleri bilgi farklı: biri kalıcı, öbürü geçici.']],
        tr: 'İzmir’de yaşıyorum. (Şimdilik.)', neden: 'Dilbilgisi ikisine de izin verir. Seçimi gerçek durum yapar.', ipucu: ['Altı ay sonra ne olacak?'] },
      { id: 'o4', tur: 'sec', secenekTr: true, durum: 'Mina komşusunu anlatıyor. Sesinden ne anlıyorsun?', diyalog: [['Mina', 'My neighbour is always borrowing my things.']],
        secenek: ['Bu iş fazla sık oluyor, Mina bundan bıkmış.', ['Komşusuna eşya vermeyi seviyor.', '{is always borrowing} çoğunlukla yakınma tonu taşır.'], ['Komşusu şu anda bir şey ödünç alıyor.', '{always} olduğu için tek bir an anlatılmıyor.']],
        tr: 'Komşum sürekli bir şeylerimi ödünç alıp duruyor.', neden: '{always} + {-ing}: “bu kadarı da fazla”. Tarafsız söylemek için {always borrows}.', ipucu: ['{always} ile {-ing} yan yana. Bu sıradan bir alışkanlık cümlesi mi?'] },
      { id: 'o5', tur: 'sec', durum: 'Bir konferansta kahve molası. Elinde çay var.', diyalog: [['Sam', 'So, what do you do?'], ['Sen', '___']],
        secenek: ['I teach music.', ['I’m drinking tea.', 'Bu, {What are you doing?} sorusunun cevabı. Sam mesleğini soruyor.'], ['I’m teach music.', '{am} ile yalın fiil yan yana gelmez.']],
        tr: 'Müzik öğretmeniyim.', neden: '{What do you do?} genel düzeni, yani mesleği sorar.', ipucu: ['Sam’in sorusunda {-ing} var mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'simdi', kok: 'look', durum: 'Eski iş arkadaşın kardeşini soruyor. Geçen ay işten ayrılmıştı.', diyalog: [['Nora', 'How’s your brother?'], ['Sen', 'He’s fine. He ___ for a new job these days.']], cevap: ['is looking'],
        tr: 'İyi. Bu aralar yeni bir iş arıyor.', neden: '{these days}: geçici ve süren bir durum.', ipucu: ['{these days} fotoğraf mı, kimlik mi?'] },
      { id: 'o7', tur: 'uret', kontrol: 'ikisi', enAz: 2, durum: 'Nora’nın cümlesindeki karşıtlığı sen kendi hayatınla kur: genelde nasıl, bu hafta nasıl? Nedenini de ekle.', diyalog: [['Nora', 'I usually cook at home, but this week I’m eating out.'], ['Sen', '...']],
        olcut: ['Bir cümlem genel düzeni anlatıyor.', 'Bir cümlem bu haftaya özel ve {-ing} almış.', 'Neden değiştiğini söyledim.'], ornek: 'I usually go to the gym after work, but this week I’m staying at home. My back hurts, so I’m resting.' }
    ],

    zor: [
      { id: 'z1', tur: 'uret', kontrol: 'ikisi', enAz: 4, durum: 'Telefonundan bir insanın olduğu bir fotoğraf aç. Kişi fotoğrafta ne yapıyor? Peki genelde nasıl biri, ne yapar? İkişer cümle kur.',
        olcut: ['Fotoğraftaki anı {is/are + -ing} ile anlattım.', 'Genel bilgileri yalın fiille verdim.', 'İkisini karıştırdığım yer olduysa düzelttim.'], ornek: 'My cousin is laughing and holding a big fish. My friend is taking the photo. My cousin lives in Trabzon. He works in a bank, but he goes fishing every Sunday.' },
      { id: 'z2', tur: 'uret', kontrol: 'ikisi', enAz: 4, gunluk: 'Uzun süredir görmediğin bir arkadaşına sesli mesaj bırak: hayatın genelde nasıl, bu aralar neler oluyor?', kariyer: 'Yeni bir iş arkadaşına bölümünü anlat: genelde ne yaparsınız, bu hafta ne üzerinde çalışıyorsunuz?',
        olcut: ['Genel düzenden en az iki şey söyledim.', 'Bu aralar sürenden en az iki şey söyledim.', 'Mesajı baştan sona bir kez sesli söyledim.'], ornek: 'I still work at the library and I love it. I don’t travel much. These days I’m learning the guitar. My sister is staying with us this month.' },
      { id: 'z3', tur: 'uret', kontrol: 'ikisi', enAz: 2, durum: 'Seni kızdıran ama güldüren bir alışkanlıktan yakın: biri sürekli ne yapıp duruyor? Sonra aynı kişinin her zaman yaptığı güzel bir şeyi söyle.',
        olcut: ['Yakınmada {always} + {-ing} kullandım.', 'Güzel alışkanlığı {always} + yalın fiille anlattım.', 'Ton farkını sesime yansıttım.'], ornek: 'My brother is always eating my chocolate! But he always calls me on my birthday.' },
      { id: 'z4', tur: 'uret', kontrol: 'ikisi', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir uygulama, site, bildirim veya reklamda bir “fotoğraf” cümlesi ({Your order is arriving}) ve bir “kimlik” cümlesi ({We deliver every day}) bul. Yaz ve seçimin nedenini söyle.',
        olcut: ['İki gerçek örnek buldum.', 'Neden bu biçimin seçildiğini kendime anlattım.', 'Her birini kendi hayatıma uyarladım.'], ornek: 'Your battery is running low: it’s happening now. This app uses your location: it’s always true.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Let’s stay in. It ___ hard outside.', secenek: ['is snowing', ['snows', '{snows} genel iklimi anlatır. Burada şu anki hava yüzünden evde kalıyorsunuz.'], ['snowing', '{is} eksik.'], ['is snow', '{is} var ama fiil {-ing} almamış. İkisi birlikte olmadan “sürüyor” anlamı çıkmaz.']], tr: 'Evde kalalım. Dışarıda yoğun kar yağıyor.', neden: 'Kararın nedeni şu anki hava: fotoğraf.' },
      { id: 'h2', tur: 'yaz', zaman: 'genis', kok: 'rise', cumle: 'The sun ___ later in winter.', cevap: ['rises'], tr: 'Kışın güneş daha geç doğar.', neden: 'Her kış tekrar eden genel bir doğru.' },
      { id: 'h3', tur: 'sec', cumle: 'I ___ my grandmother’s old bike until mine is fixed.', secenek: ['am using', ['use', 'Kalıcı bir düzen gibi duyulurdu. {until} geçici olduğunu söylüyor.'], ['using', '{am} eksik.'], ['uses', '{I} ile fiil {-s} almaz.']], tr: 'Benimki tamir edilene kadar anneannemin eski bisikletini kullanıyorum.', neden: '{until mine is fixed}: geçici durum.' },
      { id: 'h4', tur: 'yaz', zaman: 'simdi', kok: 'wait', fiil: 'they / wait', cumle: 'Look at that queue! What ___ for?', cevap: ['are they waiting'], tr: 'Şu kuyruğa bak! Ne bekliyorlar?', neden: '{Look!} şu anı gösterir, soruda {are} öne geçer.' },
      { id: 'h5', tur: 'sec', cumle: 'You ___ your keys! That’s the third time this week.', secenek: ['are always losing', ['always losing', '{are} eksik.'], ['are always lose', '{are} varken fiil {-ing} ister.'], ['always loses', '{you} ile fiil {-s} almaz.']], tr: 'Anahtarlarını sürekli kaybediyorsun! Bu hafta üçüncü kez.', neden: '{always} + {-ing}: gereğinden sık, yakınma tonu.' },
      { id: 'h6', tur: 'yaz', zaman: 'genis', kok: 'close', fiil: 'the library / close', cumle: 'What time ___ on Saturdays?', cevap: ['does the library close'], tr: 'Kütüphane cumartesileri kaçta kapanıyor?', neden: '{on Saturdays}: tekrar eden düzen. Türkçedeki “kapanıyor” seni yanıltmasın.' }
    ],

    uret: [
      function () {
        var x = kur(), i = x.simdi ? O.simdi(x.k) : R.sec(O.siklik), t = O.tr;
        return x.simdi
          ? { tur: 'sec', cumle: i[0] + ' ' + x.k.en + ' ___ ' + x.e.son + '.', secenek: [x.su, [x.ge, '{' + x.ge + '} genel düzeni anlatır. {' + i[0] + '} şu anı gösteriyor.'], [x.k.be + ' ' + x.e.f, '{am/is/are} ile yalın fiil yan yana gelmez.']], tr: i[1] + ' ' + O.bas((x.k.k ? '' : x.k.tr + ' ') + t.surer(x.e, x.k.k)) + '.', neden: '{' + i[0] + '} şu anı gösteriyor: fotoğraf.' }
          : { tur: 'sec', cumle: x.k.en + ' ___ ' + x.e.son + ' ' + i[0] + '.', secenek: [x.ge, [x.su, 'Bu biçim şu sıralar süren bir işi anlatır. {' + i[0] + '} ise bir düzen.'], [x.k.be + ' ' + x.e.f, '{am/is/are} ile yalın fiil yan yana gelmez.']], tr: i[1] + ' ' + (x.k.k ? '' : (x.k.trK || x.k.tr) + ' ') + t.genel(x.e, x.k.k) + '.', neden: '{' + i[0] + '} tekrarı gösteriyor: genel düzen.' };
      },
      function () {
        var x = kur(), i = x.simdi ? O.simdi(x.k) : R.sec(O.siklik), t = O.tr;
        return x.simdi
          ? { tur: 'yaz', zaman: 'simdi', kok: x.e.f, cumle: i[0] + ' ' + x.k.en + ' ___ ' + x.e.son + '.', cevap: [x.su], tr: i[1] + ' ' + O.bas((x.k.k ? '' : x.k.tr + ' ') + t.surer(x.e, x.k.k)) + '.', neden: '{' + i[0] + '} şu anı gösteriyor: fotoğraf.' }
          : { tur: 'yaz', zaman: 'genis', kok: x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + i[0] + '.', cevap: [x.ge], tr: i[1] + ' ' + (x.k.k ? '' : (x.k.trK || x.k.tr) + ' ') + t.genel(x.e, x.k.k) + '.', neden: '{' + i[0] + '} tekrarı gösteriyor: genel düzen.' };
      }
    ]
  });
})();
