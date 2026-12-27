/* Ünite 30: may ve might 2. Belki: gelecek */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  var ZAMAN = [['tomorrow', 'yarın'], ['this weekend', 'bu hafta sonu'], ['next week', 'gelecek hafta']];
  function dar(u) { return 'aı'.indexOf(u) > -1 ? 'ı' : 'ei'.indexOf(u) > -1 ? 'i' : 'ou'.indexOf(u) > -1 ? 'u' : 'ü'; }
  /* pişirebilir, sulayabilirim / pişirmeyebilir */
  function ebil(e, k, olumsuz) {
    var kok = e.kok.replace(/et$/, olumsuz ? 'et' : 'ed'), a = 'aıou'.indexOf(kok.match(/[aıoueiöü]/g).pop()) > -1 ? 'a' : 'e';
    if (olumsuz) kok += 'm' + a;
    return e.trOn + ' ' + kok + (/[aıoueiöü]$/.test(kok) ? 'y' : '') + a + 'bilir' + (k === 'ben' ? 'im' : k === 'biz' ? 'iz' : '');
  }
  function kur() { var k = R.sec(O.kisiler), e = O.eylem(); return { k: k, e: e, z: R.sec(ZAMAN), m: R.sec(['might', 'may']) }; }
  function kisi(x) { return x.k.k ? '' : x.k.tr + ' '; }

  T.unite({
    no: 30,
    slogan: 'Belki giderim, belki gitmem',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı tatil, dört ayrı eminlik. Seçimi değiştir ve Türkçesiyle birlikte oku. Hangi yapı kapıyı aralık bırakıyor?',
      gruplar: [['Nereye?', ['Kars', 'Deniz kenarı']], ['Karar ne durumda?', ['Bilet alındı', 'Karar verildi', 'Belli değil', 'Büyük olasılıkla hayır']]],
      kur: function (s) {
        var en = ['to Kars', 'to the coast'][s[0]], tr = ['Kars’a', 'deniz kenarına'][s[0]], trB = ['Kars’a', 'Deniz kenarına'][s[0]];
        return [
          { durum: 'Cebinde bilet var.', parca: ['I’', ['m going', 'p-ing'], ' ' + en + ' in May.'], tr: 'Mayısta ' + tr + ' gidiyorum.' },
          { durum: 'Kararlısın, bilet henüz yok.', parca: ['I’', ['m going to go', 'p-ing'], ' ' + en + ' in May.'], tr: 'Mayısta ' + tr + ' gideceğim.' },
          { durum: 'Düşünüyorsun.', parca: ['I ', ['might go', 'p-be'], ' ' + en + ' in May.'], tr: 'Mayısta ' + tr + ' gidebilirim, belli değil.' },
          { durum: 'Paran da vaktin de az.', parca: ['I ', ['might not go', 'p-be'], ' ' + en + ' this year.'], tr: trB + ' bu yıl gitmeyebilirim.' }
        ][s[1]];
      },
      sonuc: 'Plan ve kararda {am going, am going to go}. Belli olmayınca {might go}, belki olmayacaksa {might not go}. {might} geleceğe bakıyor ama söz vermiyor.'
    },
    ogren: {
      sezdir: '“Yazın ne yapıyorsun?” Bilmiyorsun ki. {I might go to the coast. I might just stay at home.} İki kapı da aralık. Kimseye söz vermeden konuşabilmenin en kısa yolu bu.',
      mantik: [
        '{may} ve {might} + yalın fiil gelecekteki olasılığı da anlatır: “belki giderim, gidebilirim”. Olumsuzu {may not, might not}: “gitmeyebilirim”. Çoğu yerde ikisi birbirinin yerine geçer.',
        'Gerçek olmayan bir durumda {may} değil {might}: {If I had more time, I might learn Italian.} {might be} + {-ing} gelecekte o anda sürüyor olabilecek işi ya da olası planı söyler. {might as well} ise “madem öyle, yapalım bari” demektir.'
      ],
      kurulum: [
        ['Belki olur', 'It might rain. / I may be late.', 'may/might + yalın fiil'],
        ['Belki olmaz', 'She might not come. / There may not be time.', 'not sonra'],
        ['O sırada belki', 'I might be working at eight.', 'be + -ing'],
        ['Bari yapalım', 'We might as well walk.', 'might as well + yalın fiil']
      ],
      kullanim: [
        { ad: 'Kesinleşmemiş plan', ac: '{I’m not sure, I haven’t decided} ile çok gelir.', gunluk: [['I haven’t decided yet. I might make lasagne.', 'Daha karar vermedim. Lazanya yapabilirim.']], kariyer: [['We may move the meeting to Friday.', 'Toplantıyı cumaya alabiliriz.']] },
        { ad: 'Olabilecek bir şey', ac: 'Uyarırken ve hazırlık yaparken.', gunluk: [['Take a coat. It might get cold.', 'Yanına mont al. Soğuk olabilir.']], kariyer: [['There may not be enough chairs.', 'Yeterince sandalye olmayabilir.']] },
        { ad: 'might be + -ing', ac: 'O saatte sürüyor olabilir ya da olası bir plan.', gunluk: [['Don’t call at nine. I might be bathing the baby.', 'Dokuzda arama. Bebeği yıkıyor olabilirim.']], kariyer: [['I might be starting a new project soon.', 'Yakında yeni bir projeye başlıyor olabilirim.']] },
        { ad: 'might have to, might be able to', ac: '{might} yanında {must} ve {can} duramaz, yerlerine bunlar gelir.', gunluk: [['We might have to walk home.', 'Eve yürümemiz gerekebilir.']], kariyer: [['I might be able to finish it tonight.', 'Bu gece bitirebilirim belki.']] },
        { ad: 'might as well', ac: 'Daha iyi bir seçenek yok, bir sakıncası da yok. {may as well} de denir.', gunluk: [['The film is terrible. We might as well go home.', 'Film berbat. Eve gidelim bari.']], kariyer: [['Everyone is here, so we might as well start.', 'Herkes geldiğine göre başlayalım bari.']] }
      ],
      yazim: [
        ['might not → mightn’t', 'Seyrek duyulur. may not ise kısaltılmaz.']
      ],
      tuzaklar: [
        { yanlis: 'I might to go to Izmir.', dogru: 'I might go to Izmir.', neden: '{might} yanında {to} olmaz. {can, will, must} ile aynı aileden.' },
        { yanlis: 'It will may rain tomorrow.', dogru: 'It may rain tomorrow.', neden: '“Yağabilecek” gibi iki ek üst üste gelmez. {may} geleceği zaten kapsıyor, {will} gerekmez.' },
        { yanlis: 'She might comes later.', dogru: 'She might come later.', neden: '{might} bütün kişilerde aynı, yanındaki fiil de yalın kalır.' },
        { yanlis: 'We might must cancel it.', dogru: 'We might have to cancel it.', neden: 'İki kip fiili yan yana durmaz. {must} yerini {have to}’ya bırakır.' },
        { yanlis: 'If I were you, I may buy the blue one.', dogru: 'If I were you, I might buy the blue one.', neden: 'Sen o değilsin; durum hayalî. Gerçek olmayan durumda yalnızca {might} kullanılır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I might be a bit late tonight.', durum: 'Akşam yemeğine gelecek arkadaşın bunu söylüyor. Ne yapmalısın?', secenekTr: true,
        secenek: ['Geç kalabilir, buna hazır olmalısın.', ['Kesin geç kalacak, yemeği ertelemelisin.', 'O zaman {I’ll be late} derdi. {might} yalnızca bir olasılık.'], ['Geç kalmayacağına söz veriyor.', 'O zaman {I won’t be late} derdi.']],
        tr: 'Bu akşam biraz geç kalabilirim.', neden: '{might be}: belki. Söz de yok, kesinlik de.', ipucu: ['{might} ne kadar kesin?', 'Belki geç kalır, belki kalmaz.'] },
      { id: 'n2', tur: 'diz', durum: 'Dışarı çıkıyorsunuz, gökyüzü yarı bulutlu.', tr: 'Şemsiye al. Yağmur yağabilir.', parca: ['Take an umbrella.', 'It', 'might', 'rain.'], sahte: ['rains'],
        neden: 'Bulut var ama kesinlik yok. Gelecekteki olasılık {might} + yalın fiil ile söylenir.', ipucu: ['{might} yanında fiil yalın kalır.', '{it} ile bile {-s} yok.'] },
      { id: 'n3', tur: 'sec', durum: 'Yaz planın sorulunca omuz silktin.', cumle: 'I haven’t decided yet. I ___ my uncle in Germany.',
        secenek: ['might visit', ['am visiting', 'Bu, planın ayarlandığını söyler. {I haven’t decided yet} ile çatışır.'], ['might visiting', '{might} yanında fiil yalın kalır: {visit}.']],
        tr: 'Daha karar vermedim. Almanya’daki amcamı ziyaret edebilirim.', neden: '{I haven’t decided yet} kararı açık bıraktı. Ona uyan biçim {might visit}.', ipucu: ['{I haven’t decided yet}: karar var mı?', '{might} + yalın fiil.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'come', fiil: 'might / not / come', durum: 'Ece yorgun görünüyordu, bu akşam gelip gelmeyeceği belirsiz.', cumle: 'Ece is very tired. She ___ tonight.', cevap: ['might not come', 'may not come'],
        tani: { 'will not come': 'Bu kesin bir “gelmeyecek”. Belirsizliği {might not come} verir.', 'cannot come': 'Bu “gelemez” der. Belki gelmez: {might not come}.' },
        tr: 'Ece çok yorgun. Bu akşam gelmeyebilir.', neden: '“Gelmeyebilir”: {might not} + yalın fiil.', ipucu: ['Kesin değil, belki gelmez.', '{not}, {might}’tan sonra.'] },
      { id: 'n5', tur: 'sec', durum: 'Hastanede sıra uzun. Annene haber veriyorsun.', cumle: 'We ___ wait for an hour or two.',
        secenek: ['might have to', ['might must', 'İki kip fiili yan yana durmaz. {must} yerini {have to}’ya bırakır.'], ['might has to', '{might} yanında yalın biçim gelir: {have}.']],
        tr: 'Bir iki saat beklememiz gerekebilir.', neden: '“Gerekebilir” iki anlamı birleştirir: belki ({might}) ve zorunluluk ({have to}).', ipucu: ['“Gerekebilir” = belki + zorunluluk.', '{might} yanında {must} olur mu?'] },
      { id: 'n6', tur: 'diz', durum: 'Son otobüsü kaçırdınız, hava güzel, ev yakın.', tr: 'Yürüyelim bari.', parca: ['We', 'might', 'as well', 'walk.'], sahte: ['walking'],
        neden: 'Daha iyi seçenek yok, sakıncası da yok: {might as well} + yalın fiil.', ipucu: ['“Bari” anlamını üç kelime taşıyor.', '{might as well} + yalın fiil.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'need', fiil: 'may / need', durum: 'Kampa gidiyorsunuz. Hava tahmini kararsız.', cumle: 'Take a warm coat. You ___ it at night.', cevap: ['may need', 'might need', 'could need'],
        tani: { 'will need': 'Emin olsaydın olurdu. Hava kararsız: {may need}.' },
        tr: 'Kalın bir mont al. Gece ihtiyacın olabilir.', neden: 'Hava kararsız, ihtiyaç da belirsiz. Olasılığa karşı hazırlık: {may need}.', ipucu: ['İhtiyacı kesin mi, belki mi?', '{may} + yalın fiil.'] },
      { id: 'n8', tur: 'sec', durum: 'Yarın sekizde aranmak istemiyorsun, o saatte belki yoldasın.', cumle: 'Don’t call me at eight. I ___ then.',
        secenek: ['might be driving', ['might driving', '{might} ile {-ing} arasında {be} gerekir.'], ['might be drive', '{be} yanında fiil {-ing} ister.']],
        tr: 'Beni sekizde arama. O sırada araba kullanıyor olabilirim.', neden: 'O anda sürüyor olabilir: {might be driving}.', ipucu: ['Ünite 24’teki {will be driving} bir basamak daha az emin.', '{might} + {be} + {-ing}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'stay', fiil: 'might / stay', durum: 'Nora hafta sonunu soruyor. Kesin bir planın yok, evde kalma ihtimalin var.', diyalog: [['Nora', 'Any plans for the weekend?'], ['Sen', 'Not really. I ___ at home and read.']], cevap: ['might stay', 'may stay', 'might just stay', 'might be staying'],
        tani: { 'will stay': '{Not really} dedin, karar yok. Belirsizlik için {might stay}.', 'am staying': 'Bu ayarlanmış bir plan olurdu. {Not really} dedin: {might stay}.' },
        tr: 'Pek yok. Evde kalıp kitap okuyabilirim.', neden: '{Not really} kesin plan olmadığını söyledi: {might stay}.', ipucu: ['{Not really}: kesin plan yok.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'start', fiil: 'might as well / start', durum: 'Toplantıya herkes geldi, daha beş dakika var ama beklemenin anlamı yok.', diyalog: [['Mina', 'Everybody’s here already.'], ['Sen', 'Then we ___.']], cevap: ['might as well start', 'may as well start'],
        tani: { 'might start': '{might start} “belki başlarız” der. “Başlayalım bari” için {might as well start}.' },
        tr: 'O zaman başlayalım bari.', neden: 'Beklemenin bir yararı yok: {might as well} + yalın fiil.', ipucu: ['“Bari” diyorsun. Üç kelimelik kalıp.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'İki arkadaş akşamki maç için konuşuyor.', diyalog: [['Kerem', 'We’re going to win tonight.'], ['Mina', 'We might win tonight.']],
        secenek: ['Kerem neredeyse emin, Mina yalnızca bir olasılık görüyor.', ['İkisi de aynı derecede emin.', '{might} kapıyı aralık bırakır. {are going to} ise sonucu görmüş gibi konuşur.'], ['Mina daha emin.', 'Tersi. {might} listenin en temkinli kelimelerinden biri.']],
        tr: 'Kerem: Bu akşam kazanacağız. Mina: Bu akşam kazanabiliriz.', neden: '{going to} güçlü beklenti, {might} olasılık.', ipucu: ['Hangisi yanılırsa daha çok mahcup olur?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora gelecek yılı soruyor. Kesin olan bir şeyi, belki olacak iki şeyi ve belki olmayacak bir şeyi anlat.', diyalog: [['Nora', 'What are your plans for next year?'], ['Sen', '...']],
        olcut: ['Kesin olan {going to} ya da {-ing} ile.', 'Belirsizler {might/may} + yalın fiil.', 'Bir {might not} cümlem var.'], ornek: 'I’m going to finish my master’s degree. After that, I might look for a job abroad. I may stay here and teach. I might not have much free time, but I’ll visit you!' },
      { id: 'o5', tur: 'sec', durum: 'Hava raporu fırtına ihtimalinden söz ediyor. Açık hava konseri planlıyorsunuz.', diyalog: [['Müdür', 'Is everything ready for Saturday?'], ['Sen', 'Almost. But it ___, so we need a second plan.']],
        secenek: ['may rain', ['may rains', '{may} yanında fiil yalın kalır, {-s} almaz.'], ['will may rain', '{may} geleceği zaten kapsar. {will} ile yan yana gelmez.']],
        tr: 'Neredeyse. Ama yağmur yağabilir, ikinci bir plana ihtiyacımız var.', neden: 'Yağmur kesin değil, ama ikinci plan gerektirecek kadar olası: {may rain}.', ipucu: ['İkinci plan neden gerekli? Kesin değil, belki.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'might / be able to / help', durum: 'Sam eski bir fotoğraf makinesini onarmak istiyor. Dayın bu işlerden biraz anlar.', diyalog: [['Sam', 'I need someone who understands old cameras.'], ['Sen', 'Talk to my uncle. He ___ you.']], cevap: ['might be able to help', 'may be able to help', 'could help', 'might help'],
        tani: { 'might can help': '{might} yanında {can} duramaz: {might be able to help}.' },
        tr: 'Dayımla konuş. Belki sana yardım edebilir.', neden: '“Belki” + “-ebilir”: {might be able to help}.', ipucu: ['Ünite 26: {can} başka bir kipin yanında neye dönüşüyordu?'] },
      { id: 'o7', tur: 'diz', durum: 'Etkinliğe beklenenden çok kişi yazılmış.', tr: 'Herkes için yeterli yer olmayabilir.', parca: ['There', 'might', 'not', 'be', 'enough room', 'for everyone.'], sahte: ['isn’t'],
        neden: '“Yer olmayabilir” var olma cümlesidir, {There} ile başlar. {might} yanında {is} yalın hâline döner: {be}.', ipucu: ['{There} + {might not} + ...: {is} neye dönüşür?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Önündeki bir kararı masaya yatır (tatil, iş, taşınma, kurs). İki seçenek seç; her biri için ne olabileceğini ve ne olmayabileceğini söyle. Sonunda ne yöne eğildiğini belirt.',
        olcut: ['Olasılıklar {might, may} ile.', 'En az iki {might not} var.', 'Eğilimim {I think I’ll} ya da {I’m going to} ile.'], ornek: 'I might take the job in Ankara. The money may be better, but I might not have time for music. If I stay here, I might feel bored. I may not learn anything new. It’s hard. I think I’ll try Ankara for a year.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yaşlı bir akrabanı ilk uçak yolculuğuna hazırla. Neler olabilir, neye hazır olmalı? Onu korkutma, rahatlat.', kariyer: 'Yeni başlayan bir iş arkadaşını yoğun bir haftaya hazırla. Neler olabilir, neye hazır olmalı? Onu korkutma, rahatlat.',
        olcut: ['Olasılıklar {might/may} ile.', '{might have to} kullandım.', 'Rahatlatan en az bir {won’t} ya da {will} cümlem var.'], ornek: 'It might be noisy on Monday. You might have to answer a few difficult calls. Some customers may be angry, but it won’t be about you. You might feel tired by Wednesday. Ask me anything. I’ll be at the next desk.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Boş bir öğleden sonra, planlar suya düştü. {might as well} ile dört “bari” cümlesi kur ve her birinin nedenini söyle.',
        olcut: ['{might as well} + yalın fiil.', 'Her birinin nedeni belli ({so, because}).', 'Hepsi gerçekten “başka iyi seçenek yok” durumu.'], ornek: 'The match is cancelled, so we might as well watch a film. The shops are closed, so we might as well eat at home. I’m awake, so I might as well get up. It’s raining, so we might as well clean the kitchen.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Hava durumunda ve uygulama uyarılarında {may} ile {might} ara: {You may lose your changes.} Bir örnek bul, sonra {will} ile değiştir. Ton nasıl değişti? Kendi yarının için iki {might} cümlesi yaz.',
        olcut: ['Gerçek bir örnek buldum.', '{will} ile ton farkını söyledim.', 'Kendi cümlelerim yalın fiille kurulu.'], ornek: 'You may lose your changes: a warning. You will lose your changes: it’s certain, I’m scared! Tomorrow I might bake a cake. It might not be beautiful.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I don’t know what to wear. I ___ my green dress.', secenek: ['might wear', ['might to wear', '{might} yanında {to} olmaz.'], ['might wearing', '{might} yanında fiil yalın kalır.'], ['might wore', 'Geçmiş yok burada; {might} yanında yalın fiil gelir.']], tr: 'Ne giyeceğimi bilmiyorum. Yeşil elbisemi giyebilirim.', neden: '{I don’t know} dedikten sonra aklından geçen bir seçenek: {might wear}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'may / not / be', cumle: 'Let’s book now. There ___ any tickets tomorrow.', cevap: ['may not be', 'might not be'], tani: { 'will not be': 'Kesin olurdu. “Olmayabilir” için {may not be}.' }, tr: 'Şimdi ayırtalım. Yarın bilet olmayabilir.', neden: '“Olmayabilir”: {may not be}.' },
      { id: 'h3', tur: 'sec', cumle: 'The bus isn’t coming. We ___ take a taxi.', secenek: ['might as well', ['might well as', 'Kelimelerin sırası sabit: {might as well}.'], ['might as good', 'Kalıp {well} ile kurulur.'], ['might as well to', '{might as well} yanında {to} olmaz.']], tr: 'Otobüs gelmiyor. Taksiye binelim bari.', neden: 'Daha iyi seçenek yok: {might as well}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'learn', fiil: 'might / learn', cumle: 'If I had more free time, I ___ Italian.', cevap: ['might learn', 'would learn', 'could learn'], tani: { 'may learn': 'Durum hayalî: fazla vaktin yok. Gerçek olmayan durumda {might} kullanılır.' }, tr: 'Daha çok boş vaktim olsaydı belki İtalyanca öğrenirdim.', neden: 'Hayalî durum: {may} değil {might}.' },
      { id: 'h5', tur: 'sec', cumle: 'Ask your boss. She ___ you leave early.', secenek: ['may let', ['may lets', '{may} yanında {-s} olmaz.'], ['may letting', '{may} yanında fiil yalın kalır.'], ['will may let', '{will} ile {may} yan yana gelmez.']], tr: 'Patronuna sor. Erken çıkmana izin verebilir.', neden: 'Patronun ne diyeceği belli değil, izin çıkabilir: {may let}.' },
      { id: 'h6', tur: 'diz', tr: 'Sam bizimle gelmeyebilir.', parca: ['Sam', 'might', 'not', 'come', 'with us.'], sahte: ['doesn’t'], neden: '“Gelmeyebilir”: {might} + {not} + yalın fiil. {Sam} için de {-s} yok.' }
    ],

    uret: [
      function () {
        var x = kur(), o = x.m === 'might' ? 'may' : 'might';
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, fiil: x.m + ' / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + ', but it isn’t certain.', cevap: [x.m + ' ' + x.e.f, o + ' ' + x.e.f, 'could ' + x.e.f], tr: O.bas(kisi(x) + x.z[1] + ' ' + ebil(x.e, x.k.k)) + ' ama kesin değil.', kural: 'Olasılık: {might/may} + yalın fiil.', neden: 'Kesin değil: {' + x.m + '} + yalın fiil.' };
      },
      function () {
        var x = kur(), o = x.m === 'might' ? 'may' : 'might';
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, fiil: x.m + ' / not / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '. It depends.', cevap: [x.m + ' not ' + x.e.f, o + ' not ' + x.e.f], tr: O.bas(kisi(x) + x.z[1] + ' ' + ebil(x.e, x.k.k, true)) + '. Duruma bağlı.', kural: '“-meyebilir”: {might not} + yalın fiil.', neden: 'Belki olmaz: {' + x.m + ' not} + yalın fiil.' };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: 'I’m not sure. ' + x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.',
          secenek: [x.m + ' ' + x.e.f, [x.m + ' to ' + x.e.f, '{' + x.m + '} yanında {to} olmaz.'], [x.m + ' ' + T.dil.ing(x.e.f), '{' + x.m + '} yanında fiil yalın kalır; {-ing} için araya {be} gerekir.'], ['will ' + x.m + ' ' + x.e.f, '{' + x.m + '} geleceği zaten kapsar, {will} ile yan yana gelmez.']],
          tr: 'Emin değilim. ' + O.bas(kisi(x) + x.z[1] + ' ' + ebil(x.e, x.k.k)) + '.', neden: '{I’m not sure}: {' + x.m + '} + yalın fiil.' };
      }
    ]
  });
})();
