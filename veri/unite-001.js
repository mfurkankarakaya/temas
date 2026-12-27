/* Ünite 1: Present continuous. Soru alanları README.md içinde açıklanır. */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  function kur() { var k = R.sec(O.kisiler), e = O.eylem(); return { k: k, e: e, ing: T.dil.ing(e.f), s: T.dil.ekS(e.f) }; }
  var NEDEN = 'İş şu anda sürüyor. {am/is/are} kişiyi ve şu sırayı, {-ing} işin bitmediğini söyler.';

  T.unite({
    no: 1,
    slogan: 'Başladı, henüz bitmedi',
    kesif: {
      tur: 'cizgi',
      giris: 'Çizgiyi kaydır, kişiyi değiştir. Cümlenin hangi parçası neye göre değişiyor?',
      kisiler: [['I', 'am', 'Ben', 'um'], ['Deniz', 'is', 'Deniz', ''], ['Mina and Kerem', 'are', 'Mina ile Kerem', '']],
      sonuc: 'Kişi değişince {am/is/are} değişti. İş sürdüğü sürece {-ing} yerinde kaldı. Bu yapının tamamı bu iki parçadan oluşur.'
    },
    ogren: {
      sezdir: 'Ellerin hamurlu, telefon çalıyor. “Ne yapıyorsun?” diyor karşıdaki. Cevabın: {I’m making bread.} Ortada henüz ekmek yok. İşin tam ortasındasın.',
      mantik: [
        'Adı {present continuous}. Başlamış ama bitmemiş işi anlatır.',
        'İki parça birlikte çalışır: {am/is/are} kimin yaptığını ve şu sırayı, {-ing} işin sürdüğünü söyler. Biri eksikse cümle yarım kalır.'
      ],
      kurulum: [
        ['Olumlu', 'I am working. / She is working. / They are working.', 'Kısası: I’m, she’s, they’re'],
        ['Olumsuz', 'I am not working. / She isn’t working. / They aren’t working.', 'not, am/is/are’dan sonra gelir'],
        ['Soru', 'Are you working? / Is she working? / What are they doing?', 'am/is/are öznenin önüne geçer']
      ],
      kullanim: [
        { ad: 'Tam şu anda olan', ac: 'Konuşurken gözünün önünde sürüyor.', gunluk: [['Turn the volume down. The baby is sleeping.', 'Sesi kıs. Bebek uyuyor.'], ['Where are you? I’m waiting at the gate.', 'Neredesin? Kapıda bekliyorum.']], kariyer: [['Can I call you back? I’m talking to a customer.', 'Seni sonra arayabilir miyim? Bir müşteriyle konuşuyorum.'], ['She’s setting up the microphones.', 'Mikrofonları kuruyor.']] },
        { ad: 'Bu aralar süren', ac: 'Tam konuştuğun anda yapmıyor olabilirsin. İş yarım, o kadarı yeter.', gunluk: [['I’m reading a book about birds.', 'Kuşlarla ilgili bir kitap okuyorum. (Şu an elinde olmayabilir.)'], ['Ece is learning to drive.', 'Ece araba kullanmayı öğreniyor.']], kariyer: [['We’re working on a new website.', 'Yeni bir web sitesi üzerinde çalışıyoruz.'], ['Kerem is writing his thesis.', 'Kerem tezini yazıyor.']] },
        { ad: 'today, this week, this year ile', ac: 'Söz edilen dönem henüz kapanmadı.', gunluk: [['You’re eating very little today.', 'Bugün çok az yiyorsun.']], kariyer: [['Mina isn’t teaching this week.', 'Mina bu hafta ders vermiyor.']] },
        { ad: 'Değişen durumlar', ac: 'get, become, grow, improve gibi fiillerle: adım adım oluyor.', gunluk: [['It’s getting dark. Let’s go home.', 'Hava kararıyor. Eve gidelim.']], kariyer: [['Our team is growing.', 'Ekibimiz büyüyor.']] }
      ],
      yazim: [
        ['make → making, drive → driving', 'Sondaki sessiz -e düşer.'],
        ['run → running, sit → sitting', 'Tek heceli fiil tek ünlü + tek ünsüzle bitiyorsa ünsüz ikizlenir. w, x, y ikizlenmez: play → playing.'],
        ['lie → lying', '-ie, -y olur.']
      ],
      tuzaklar: [
        { yanlis: 'I working at home.', dogru: 'I’m working at home.', neden: 'Türkçede kişi bilgisi fiilin sonunda gizlidir: çalışıyor**um**. Bu yüzden {am} gözden kaçar. İngilizcede o bilgi ayrı bir kelimedir.' },
        { yanlis: 'She is cook dinner.', dogru: 'She is cooking dinner.', neden: '{is} tek başına “-yor” demek değildir. “Sürüyor” anlamı {-ing} ile gelir.' },
        { yanlis: 'What you are doing?', dogru: 'What are you doing?', neden: 'Türkçede soru eki sırayı bozmaz: “Ne yapıyorsun?” İngilizcede soruyu soran şey sıranın kendisidir: {are} öne geçer.' },
        { yanlis: 'He doesn’t sleeping.', dogru: 'He isn’t sleeping.', neden: '{don’t/doesn’t} genel düzen içindir. Süren işte olumsuzu {am/is/are} + {not} kurar.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'The baby is sleeping.', durum: 'Bir cümle duyuyorsun. Hangi durumu anlatıyor?', secenekTr: true,
        secenek: ['Bebek şu an uykuda.', ['Bebek genelde öğlenleri uyur.', 'Bu bir alışkanlık olurdu: {The baby sleeps after lunch.} Duyduğun cümlede {is ... -ing} var.'], ['Bebek birazdan uyuyacak.', 'Uyku henüz başlamamış olurdu. {is sleeping} başlamış ve süren bir işi anlatır.']],
        tr: 'Bebek uyuyor.', neden: '{is} + {sleeping}: uyku başladı, sürüyor.', ipucu: ['{sleeping} kelimesinin sonuna dikkat et. {-ing} sana ne söylüyor?', 'İş başlamış ama bitmemiş.'] },
      { id: 'n2', tur: 'diz', durum: 'Pencereden bakıyorsun ve haber veriyorsun.', tr: 'Yine yağmur yağıyor.', parca: ['It', 'is', 'raining', 'again.'], sahte: ['rains'],
        neden: 'Havadan söz ederken özne {it} olur. Sonra {is}, sonra {-ing} alan fiil gelir.', ipucu: ['Türkçede özne yağmur, İngilizcede {It}. Onunla başla.', '{It} için {am/is/are} üçlüsünden hangisi uygun?'] },
      { id: 'n3', tur: 'sec', durum: 'Kapıda kurye var. Deniz’i soruyor.', diyalog: [['Kurye', 'Is Deniz at home?'], ['Sen', 'Yes, but he ___ a shower.']],
        secenek: ['is having', ['has', '{He has a shower} “duş alır” demek: alışkanlık. Kurye şu anı soruyor.'], ['having', '{is} eksik. {-ing} tek başına cümle kuramaz.']],
        tr: 'Evet ama duş alıyor.', neden: 'Duş başladı, bitmedi. Bu yüzden {is having}.', ipucu: ['Deniz şu an duşun neresinde: öncesinde mi, ortasında mı?', 'İki parça gerekiyor: {is} ve {-ing}.'] },
      { id: 'n4', tur: 'yaz', zaman: 'simdi', kok: 'try', durum: 'Radyoda haberler var, odada gürültü.', cumle: 'Please be quiet. I ___ to hear the news.', cevap: ['am trying'],
        tr: 'Lütfen sessiz ol. Haberleri duymaya çalışıyorum.', neden: 'Duymaya çalışma işi tam şu anda sürüyor. {I} ile {am} gelir.', ipucu: ['{I} hangi parçayla gelir: {am}, {is}, {are}?', 'Şimdi {try} fiiline {-ing} ekle. {y} yerinde kalır.'] },
      { id: 'n5', tur: 'diz', durum: 'Arkadaşın garajda bir şeylerle uğraşıyor. Merak ettin.', tr: 'Orada ne yapıyorsun?', parca: ['What', 'are', 'you', 'doing', 'in there?'], sahte: ['do'],
        neden: 'Soruda {are}, öznenin önüne geçer: {are you}.', ipucu: ['Soru kelimesi en başa gelir.', 'Sonra {you are} değil, tersi.'] },
      { id: 'n6', tur: 'sec', durum: 'Az önce çocuklar uyuyordu, fısıltıyla konuşuyordunuz. Artık uyandılar.', cumle: 'You can talk normally. The kids ___ now.',
        secenek: ['aren’t sleeping', ['don’t sleep', '{don’t sleep} “uyumazlar” demek. Çocuklar uyur; yalnızca şu an uyumuyorlar.'], ['aren’t sleep', '{aren’t} tamam ama fiil {-ing} almamış.']],
        tr: 'Normal konuşabilirsin. Çocuklar şu an uyumuyor.', neden: 'Olumsuzda yalnızca {not} eklenir: {are not sleeping}.', ipucu: ['Cümlenin sonundaki {now} şu anı gösteriyor.', 'Olumsuz: {are} + {not} + {-ing}.'] },
      { id: 'n7', tur: 'yaz', zaman: 'simdi', kok: 'work', durum: 'Kerem normalde ofiste. Bu hafta ev boyanıyor, ustaların başında duruyor.', cumle: 'Kerem ___ from home this week.', cevap: ['is working'],
        tr: 'Kerem bu hafta evden çalışıyor.', neden: '{this week} henüz bitmedi. Bu haftaya özel, süren bir durum.', ipucu: ['{Kerem} yerine {he} koy. {he} ile hangisi gelir?', '{is} + {work}{-ing}'] },
      { id: 'n8', tur: 'sec', dinle: 'It’s getting late.', durum: 'Misafirlikte biri saate bakıp bunu söylüyor. Ne demek istiyor?', secenekTr: true,
        secenek: ['Vakit ilerliyor, kalksak iyi olur.', ['Geç kaldık.', '{We’re late} olurdu. {getting} bir değişimin sürdüğünü söyler.'], ['Buraya hep geç geliyoruz.', 'Bu bir alışkanlık olurdu. Duyduğun cümle şu an değişen bir durumu anlatıyor.']],
        tr: 'Geç oluyor.', neden: '{get} + sıfat, “-leşmek, -olmak” demektir. {is getting} ile değişim sürüyor.', ipucu: ['{It’s} = {It is}. Ardından {-ing} geliyor.', 'Bir durum adım adım değişiyor.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'simdi', kok: 'cook', durum: 'Nora arıyor. Ocağın başındasın.', diyalog: [['Nora', 'Hi! Can you talk?'], ['Sen', 'Can I call you later? I ___ dinner.'], ['Nora', 'Of course. Enjoy your meal!']], cevap: ['am cooking', 'am making', 'am preparing'],
        tr: 'Seni sonra arasam? Akşam yemeği pişiriyorum.', neden: 'Yemek ocakta, pişirme işi konuştuğun anda sürüyor. Süren iş {am} + {-ing} ister.', ipucu: ['Neden konuşamadığını söylüyorsun: şu an süren bir iş var.'] },
      { id: 'o2', tur: 'yaz', zaman: 'simdi', kok: 'look', fiil: 'you / look', durum: 'Mina bilgisayar başında, bir alışveriş sitesinde. Sohbeti sen sürdür.', diyalog: [['Mina', 'I’m on a shopping site.'], ['Sen', 'What ___ for?'], ['Mina', 'A desk lamp.']], cevap: ['are you looking'],
        tr: 'Ne arıyorsun?', neden: 'Arama işi sürüyor ve bu bir soru: {are}, {you}’nun önüne geçer.', ipucu: ['Mina’nın cevabı “masa lambası”. Demek ki soru “ne arıyorsun?”'] },
      { id: 'o3', tur: 'sec', durum: 'Deniz ile Kerem fırında sırada. Bir cümlede anlaşamıyorlar. Sen ne dersin?', secenekTr: true,
        diyalog: [['Deniz', 'I’m reading a great book these days.'], ['Kerem', 'Ama elinde kitap yok, ekmek alıyorsun. {-ing} olmaz ki.', 'tr']],
        secenek: ['Cümle doğru. Kitap yarım, okuma işi bu aralar sürüyor.', ['Kerem haklı. {-ing} yalnızca tam o anda yapılan iş içindir.', 'Bu yapı “bu aralar yarım olan” işleri de anlatır. {these days} de bunu gösteriyor.'], ['Deniz {I read a great book these days} demeliydi.', '{I read} okuma alışkanlığını anlatır. Burada tek ve yarım bir kitap var.']],
        tr: 'Bu aralar harika bir kitap okuyorum.', neden: 'Ölçü, işin o saniyede yapılması değil; başlamış ve bitmemiş olması.', ipucu: ['Deniz kitabı bitirdi mi?'] },
      { id: 'o4', tur: 'uret', kontrol: 'simdi', enAz: 1, durum: 'Nora sana bir cümle bıraktı. Onu iki bilgiyle genişlet: neden ve bu aralar nasıl gidiyor?',
        diyalog: [['Nora', 'I’m learning English.'], ['Sen', '...']],
        olcut: ['Neden öğrendiğimi söyledim.', 'En az bir süren işi {am/is/are + -ing} ile anlattım.', 'Cümlemi sesli okudum.'], ornek: 'I’m learning English because I want to travel. It’s getting easier, and I’m watching films without subtitles.' },
      { id: 'o5', tur: 'sec', durum: 'Ece’nin yeni işinin ikinci haftası. İlk günler zordu.', diyalog: [['Sen', 'How’s the new job?'], ['Ece', 'It was hard at first, but I ___ to enjoy it.']],
        secenek: ['am starting', ['start', '{I start} her zamanki düzeni anlatır. Burada yeni başlayan bir değişim var.'], ['starting', '{am} eksik kalmış: {I’m starting}.']],
        tr: 'Başta zordu ama sevmeye başlıyorum.', neden: 'Duygu adım adım değişiyor. Değişim sürerken bu yapı kullanılır.', ipucu: ['“Başta ... ama şimdi” bir değişim anlatıyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'simdi', kok: 'work', fiil: 'not / work', durum: 'Toplantı odasındasınız. Projektör ışık vermiyor.', diyalog: [['Sam', 'Shall we start?'], ['Sen', 'Not yet. The projector ___.']], cevap: ['isn’t working', 'is not working'],
        tr: 'Henüz değil. Projektör çalışmıyor.', neden: 'Makineler için de {work} kullanılır. Şu anki geçici arıza: {isn’t working}.', ipucu: ['{projector} yerine {it} koy, sonra olumsuz yap.'] },
      { id: 'o7', tur: 'diz', durum: 'Markette fiyat etiketine bakıyorsunuz.', tr: 'Fiyatlar yine artıyor.', parca: ['Prices', 'are', 'going up', 'again.'], sahte: ['is', 'go up'],
        neden: '{Prices} çoğul, bu yüzden {are}. Artış sürüyor: {going up}.', ipucu: ['{Prices} yerine {they} koyup dene.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', kontrol: 'simdi', enAz: 3, durum: 'Bulunduğun yere bak ve dinle. Şu anda olan en az üç şeyi önce sesli söyle, sonra yaz.',
        olcut: ['Üçü de gerçekten şu an oluyor.', 'Her cümlede {am/is/are} ve {-ing} birlikte.', 'En az birinin öznesi {I} değil.'], ornek: 'A dog is barking outside. My neighbour is moving furniture. I’m sitting by the window.' },
      { id: 'z2', tur: 'uret', kontrol: 'simdi', enAz: 2, gunluk: 'Arkadaşın arıyor ama şu an konuşamıyorsun. Nerede olduğunu, ne yaptığını ve ne zaman arayacağını söyle.', kariyer: 'Müdürün arıyor ama bir işin ortasındasın. Ne yaptığını, kiminle olduğunu ve ne zaman arayacağını söyle.',
        olcut: ['Neden konuşamadığım anlaşılıyor.', 'Ne zaman arayacağımı söyledim.', 'Bir kez kâğıda bakmadan söyledim.'], ornek: 'Sorry, I can’t talk now. I’m driving and my son is sleeping in the back. I’ll call you at six.' },
      { id: 'z3', tur: 'uret', kontrol: 'simdi', enAz: 3, gunluk: 'Bu aralar hayatında yarım olan iki işi ve değişmekte olan bir şeyi anlat.', kariyer: 'Bu hafta üzerinde çalıştığın iki işi ve işyerinde değişmekte olan bir şeyi anlat.',
        olcut: ['İki iş de gerçekten yarım.', 'Değişimi {getting, growing, changing} gibi bir fiille anlattım.', '{these days} veya {this week} kullandım.'], ornek: 'I’m painting my room these days. I’m also learning to swim. The weather is getting warmer, so it’s a good time.' },
      { id: 'z4', tur: 'uret', kontrol: 'simdi', enAz: 1, durum: 'Çevrendeki gerçek İngilizceyi avla. Telefon, bilgisayar, araba, oyun ya da tabela: {-ing} ile biten iki ifade bul ({Loading}, {Now playing} gibi). Her birini tam cümleye çevir.',
        olcut: ['İki gerçek ifade buldum.', 'Eksik özneyi ve {am/is/are} parçasını ben ekledim.', '{No smoking} gibi süren iş anlatmayan bir {-ing} gördüysem farkını düşündüm.'], ornek: 'Loading... → The page is loading. Now playing → The phone is playing my favourite song.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Take an umbrella. It ___.', secenek: ['is raining', ['rains', '{It rains} yağmurun genelde yağdığını söyler. Şemsiye şu an gerekiyor.'], ['raining', '{is} eksik.'], ['is rain', 'Fiil {-ing} almamış.']], tr: 'Şemsiye al. Yağmur yağıyor.', neden: NEDEN },
      { id: 'h2', tur: 'yaz', zaman: 'simdi', kok: 'lie', durum: 'Kedi halının üstünde.', cumle: 'The cat ___ on my jacket!', cevap: ['is lying'], tani: { 'is lieing': 'Yapı doğru. Yazımda {-ie}, {-y} olur: {lying}.' }, tr: 'Kedi ceketimin üstünde yatıyor!', neden: '{lie} → {lying}: {-ie}, {-y} olur.' },
      { id: 'h3', tur: 'sec', cumle: 'Why ___ so fast? We have time.', secenek: ['are you walking', ['you are walking', 'Sıra düz cümlenin sırası. Soruda {are} öne geçer.'], ['do you walking', '{do} ile {-ing} birlikte gelmez.'], ['are you walk', 'Fiil {-ing} almamış.']], tr: 'Neden bu kadar hızlı yürüyorsun? Vaktimiz var.', neden: 'Soru sırası: soru kelimesi + {are} + özne + {-ing}.' },
      { id: 'h4', tur: 'yaz', zaman: 'simdi', kok: 'get', cumle: 'Hurry up! Your tea ___ cold.', cevap: ['is getting'], tr: 'Acele et! Çayın soğuyor.', neden: 'Soğuma sürüyor. {get} → {getting}: ünsüz ikizlenir.' },
      { id: 'h5', tur: 'sec', cumle: 'My parents ___ in a hotel this week.', secenek: ['are staying', ['is staying', '{My parents} = {they}. {they} ile {are} gelir.'], ['staying', '{are} eksik.'], ['are stay', 'Fiil {-ing} almamış.']], tr: 'Annemle babam bu hafta otelde kalıyor.', neden: '{this week}: geçici ve süren bir durum.' },
      { id: 'h6', tur: 'diz', tr: 'Bugün ofise gelmiyorum.', parca: ['I’m', 'not', 'coming', 'to the office', 'today.'], sahte: ['don’t'], neden: 'Olumsuzda {not}, {am} ile fiilin arasına girer.' }
    ],

    uret: [
      function () {
        var x = kur(), g = O.simdi(x.k);
        return { tur: 'yaz', zaman: 'simdi', kok: x.e.f, cumle: g[0] + ' ' + x.k.en + ' ___ ' + x.e.son + '.', cevap: [x.k.be + ' ' + x.ing], tr: g[1] + ' ' + O.bas((x.k.k ? '' : x.k.tr + ' ') + O.tr.surer(x.e, x.k.k)) + '.', neden: NEDEN };
      },
      function () {
        var x = kur(), g = O.simdi(x.k), yanlisBe = x.k.be === 'is' ? 'are' : 'is';
        return { tur: 'sec', cumle: g[0] + ' ' + x.k.en + ' ___ ' + x.e.son + '.',
          secenek: [x.k.be + ' ' + x.ing, [x.ing, '{' + x.k.be + '} eksik. {-ing} tek başına cümle kuramaz.'], [x.k.be + ' ' + x.e.f, 'Fiil {-ing} almamış.'], [yanlisBe + ' ' + x.ing, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.k.be + '} uyar.']],
          tr: g[1] + ' ' + O.bas((x.k.k ? '' : x.k.tr + ' ') + O.tr.surer(x.e, x.k.k)) + '.', neden: NEDEN };
      },
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'simdi', kok: x.e.f, fiil: 'not / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' at the moment.', cevap: [x.k.be + ' not ' + x.ing], tr: 'Şu anda ' + (x.k.k ? '' : (x.k.trK || x.k.tr) + ' ') + O.tr.surerDegil(x.e, x.k.k) + '.', neden: 'Süren işin olumsuzu: {am/is/are} + {not} + {-ing}.' };
      }
    ]
  });
})();
