/* Ünite 26: can, could ve be able to */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  /* Beceriler: [İngilizce fiil, devamı, -emiyordu biçimi, -ebiliyordu biçimi] */
  var BECERI = [['swim', '', 'yüzemiyordu', 'yüzebiliyordu'], ['read', 'music', 'nota okuyamıyordu', 'nota okuyabiliyordu'], ['ride', 'a bike', 'bisiklete binemiyordu', 'bisiklete binebiliyordu'], ['speak', 'English', 'İngilizce konuşamıyordu', 'İngilizce konuşabiliyordu'], ['cook', 'an omelette', 'omlet yapamıyordu', 'omlet yapabiliyordu'], ['draw', 'faces', 'yüz çizemiyordu', 'yüz çizebiliyordu']];
  /* Son zamanlarda yapılamayanlar */
  var SON = { gunluk: [['sleep', 'well', 'iyi uyuyamadı'], ['see', 'her friends', 'arkadaşlarını göremedi'], ['find', 'a flat', 'bir daire bulamadı'], ['play', 'football', 'futbol oynayamadı']], kariyer: [['finish', 'the report', 'raporu bitiremedi'], ['reach', 'the client', 'müşteriye ulaşamadı'], ['open', 'the file', 'dosyayı açamadı'], ['find', 'a new assistant', 'yeni bir yardımcı bulamadı']] };
  /* Zor ama başarıldı */
  var BASARI = [['The door was stuck, but', 'open', 'it', 'Kapı sıkışmıştı ama', 'sonunda açabildi'], ['The hill was very steep, but', 'climb', 'it', 'Tepe çok dikti ama', 'sonunda çıkabildi'], ['It was a hard question, but', 'answer', 'it', 'Zor bir soruydu ama', 'sonunda cevaplayabildi'], ['The phone was in the snow, but', 'find', 'it', 'Telefon karın içindeydi ama', 'sonunda bulabildi']];
  var KISI = [['Ece', 'Ece', 'she', 'her'], ['Kerem', 'Kerem', 'he', 'his'], ['Mina', 'Mina', 'she', 'her'], ['Deniz', 'Deniz', 'he', 'his']];

  T.unite({
    no: 26,
    slogan: 'can yetmediğinde',
    kesif: {
      tur: 'tablo',
      giris: '“Yüzebilmek” hep aynı beceri. Zamanı değiştir: {can} nereye kadar geliyor, nerede yerini başkasına bırakıyor?',
      gruplar: [['Kim?', ['Ece', 'Ben']], ['Ne zaman?', ['Şimdi', 'Altı yaşındayken', 'Kazadan beri', 'Yaza kadar']]],
      kur: function (s) {
        var b = s[0], k = ['Ece ', 'I '][b], tr = ['Ece ', ''][b];
        function buyuk(x) { return x.charAt(0).toLocaleUpperCase('tr') + x.slice(1); }
        return [
          { parca: [k, ['can', 'p-be'], ' swim.'], tr: buyuk(tr + ['yüzebiliyor.', 'yüzebiliyorum.'][b]) },
          { parca: [k, ['could', 'p-s'], ' swim at the age of six.'], tr: buyuk(tr + ['altı yaşında yüzebiliyordu.', 'altı yaşında yüzebiliyordum.'][b]) },
          { parca: [k, [b ? 'haven’t been able to' : 'hasn’t been able to', 'p-ing'], ' swim since the accident.'], tr: buyuk(tr + ['kazadan beri yüzemiyor.', 'kazadan beri yüzemiyorum.'][b]) },
          { parca: [k, ['will be able to', 'p-ing'], ' swim again by summer.'], tr: buyuk(tr + ['yaza kadar yeniden yüzebilecek.', 'yaza kadar yeniden yüzebileceğim.'][b]) }
        ][s[1]];
      },
      sonuc: '{can} yalnızca iki biçime sahip: şimdi {can}, geçmişte {could}. {have ... been} ya da {will ... be} gerektiğinde yerini {able to} alır: {hasn’t been able to, will be able to}.'
    },
    ogren: {
      sezdir: 'Türkçede “-ebil” her zamana girer: yüzebilirim, yüzebildim, yüzebileceğim. İngilizcedeki {can} ise dar bir gömlek; yalnızca şimdiye ve ({could} olarak) geçmişe uyar. Öteki zamanlarda gardıroptan {be able to} çıkar.',
      mantik: [
        '{can} yetenek, olanak ve izin anlatır; yanında yalın fiil gelir, {-s} ve {to} almaz. {be able to} aynı anlamdadır ama her zamana girer: {might be able to, have been able to, to be able to}. Şimdiki zamanda {can} daha doğaldır.',
        '{could}, geçmişteki **genel** beceriyi anlatır: {She could read at four.} Tek bir olayda “zordu ama başardı” demek için {was able to} ya da {managed to} gerekir: {The door was locked, but we managed to open it.} Olumsuzda ise {couldn’t} her yerde olur.'
      ],
      kurulum: [
        ['Şimdi', 'I can swim. / She can’t drive. / Can you hear me?', 'yalın fiil, -s yok'],
        ['Geçmişte genel beceri', 'He could run very fast.', 'could'],
        ['Tek olayda başarı', 'We were able to find a taxi. / We managed to find a taxi.', 'could değil'],
        ['Öteki zamanlar', 'I’ll be able to help. / I haven’t been able to call her.', 'be able to']
      ],
      kullanim: [
        { ad: 'can: yetenek, olanak, izin', ac: 'Şu an ya da yakın gelecek için.', gunluk: [['You can see the whole city from our roof.', 'Çatımızdan bütün şehri görebilirsin.'], ['Can I use your charger?', 'Şarj aletini kullanabilir miyim?']], kariyer: [['I can send it to you this afternoon.', 'Bunu size öğleden sonra gönderebilirim.']] },
        { ad: 'could: geçmişte genel beceri ve duyular', ac: '{see, hear, smell, feel, remember} ile çok sık.', gunluk: [['We could hear the sea from our room.', 'Odamızdan denizi duyabiliyorduk.'], ['My grandmother could speak three languages.', 'Büyükannem üç dil konuşabiliyordu.']], kariyer: [['I could understand the question, but not the answer.', 'Soruyu anlayabiliyordum ama cevabı değil.']] },
        { ad: 'was able to, managed to: o kez başardı', ac: '{manage to} “zor oldu ama” anlamını daha açık verir.', gunluk: [['It rained all day, but we managed to light a fire.', 'Bütün gün yağmur yağdı ama ateş yakmayı başardık.']], kariyer: [['The printer broke, but Mina was able to fix it before nine.', 'Yazıcı bozuldu ama Mina dokuzdan önce onu tamir edebildi.']] },
        { ad: 'couldn’t: her durumda', ac: 'Genel yetersizlikte de tek olayda da.', gunluk: [['I looked everywhere, but I couldn’t find my glasses.', 'Her yere baktım ama gözlüğümü bulamadım.']], kariyer: [['We couldn’t reach the client yesterday.', 'Dün müşteriye ulaşamadık.']] },
        { ad: 'be able to: can’in giremediği yerler', ac: '{will, might, have} ve {to} yanında.', gunluk: [['You might be able to get a cheaper ticket online.', 'İnternetten daha ucuz bilet bulabilirsin belki.']], kariyer: [['I’d like to be able to speak without notes.', 'Notlara bakmadan konuşabilmek isterdim.']] }
      ],
      yazim: [
        ['can’t = cannot', 'Bitişik yazılır. can not yalnızca çok özel vurgularda ayrılır.'],
        ['manage to + yalın fiil', 'managed to find: manage geçmişe girer, find yalın kalır.']
      ],
      tuzaklar: [
        { yanlis: 'She can to drive.', dogru: 'She can drive.', neden: '{can} yardımcı fiil. Yanına doğrudan yalın fiil gelir; {to} yalnızca {able to} içinde vardır.' },
        { yanlis: 'I will can come tomorrow.', dogru: 'I’ll be able to come tomorrow.', neden: '“Gelebileceğim” tek kelime olduğu için iki yardımcı üst üste biner. İngilizcede {will} ile {can} yan yana gelmez.' },
        { yanlis: 'The road was closed, but we could find another way.', dogru: 'The road was closed, but we managed to find another way.', neden: 'Tek bir olayda başardınız. “Bulabildik” derken {could} akla gelir, ama o genel beceriyi anlatır.' },
        { yanlis: 'I haven’t could call her.', dogru: 'I haven’t been able to call her.', neden: '{could} üçüncü biçim değildir. {have} yanında {been able to} gelir.' },
        { yanlis: 'He cans play the guitar.', dogru: 'He can play the guitar.', neden: '{can} bütün kişilerde aynı kalır, {-s} almaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’m sorry, I can’t hear you.', durum: 'Kalabalık bir istasyondan arayan arkadaşın bunu söylüyor. Ne istiyor olabilir?', secenekTr: true,
        secenek: ['Sesini duyamıyor, daha yüksek konuşmanı istiyor.', ['Seni dinlemek istemiyor.', 'O zaman {I don’t want to listen} derdi. {can’t} istememeyi değil, yapamamayı anlatır.'], ['Dün seni duyamamış.', 'O zaman {I couldn’t hear you} derdi. {can’t} şu an için.']],
        tr: 'Kusura bakma, seni duyamıyorum.', neden: '{can’t} + yalın fiil: şu an yapamıyor.', ipucu: ['{can’t}: istemiyor mu, yapamıyor mu?', 'İstasyon gürültülü.'] },
      { id: 'n2', tur: 'diz', durum: 'Odanın penceresinden manzara harika.', tr: 'Buradan dağları görebilirsin.', parca: ['You', 'can', 'see', 'the mountains', 'from here.'], sahte: ['to see'],
        neden: '{can} yanında yalın fiil, araya {to} girmez.', ipucu: ['{can} ile fiil arasında bir şey var mı?', 'Olanak: {can} + yalın fiil.'] },
      { id: 'n3', tur: 'sec', durum: 'Dedenin gençliğinden söz ediyorsun.', cumle: 'My grandfather ___ five kilometres in the sea when he was young.',
        secenek: ['could swim', ['can swim', 'Beceri geçmişte kaldı: {when he was young}. {can} şimdiyi anlatır.'], ['could swam', 'Geçmişi {could} taşıyor. Fiil yalın kalır: {swim}.']],
        tr: 'Dedem gençken denizde beş kilometre yüzebiliyordu.', neden: 'Geçmişteki genel beceri: {could} + yalın fiil.', ipucu: ['Bugünkü bir beceri mi, eski bir beceri mi?', '{could} yanında fiil hangi biçimde?'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'come', fiil: 'will / be able to / come', durum: 'Nora cumartesi doğum günü yapıyor. O gün boşsun.', cumle: 'Great news! I ___ to your party.', cevap: ['will be able to come'],
        tani: { 'can come': 'Bu da doğru ve doğal. Burada {can}’in {will} ile giremediği kalıbı çalışıyoruz: {will be able to come}.', 'will can come': '{will} ile {can} yan yana gelmez. {can} yerini {be able to}’ya bırakır.' },
        tr: 'Harika haber! Partine gelebileceğim.', neden: '“Gelebileceğim” iki bilgiyi üst üste koyar. {will} ile {can} yan yana gelemediği için {be able to} devreye girer.', ipucu: ['{will} yanında {can} duramaz.', '{will} + {be able to} + yalın fiil.'] },
      { id: 'n5', tur: 'sec', durum: 'Asansör bozulmuştu, içeridekiler bir saat bekledi. Sonra kapı açıldı.', cumle: 'The lift stopped, but everyone ___ out in the end.',
        secenek: ['managed to get', ['could get', 'Tek bir olayda, zorlukla başarılmış bir iş var. {could} genel beceriyi anlatır.'], ['managed get', '{manage} ile fiil arasında {to} gerekir.']],
        tr: 'Asansör durdu ama sonunda herkes çıkmayı başardı.', neden: 'O kez, zor da olsa: {managed to get}. {was able to get} de olurdu.', ipucu: ['Genel bir beceri mi, o günkü bir başarı mı?', '“Başardı” = {manage}.'] },
      { id: 'n6', tur: 'diz', durum: 'Arkadaşın seni neden parkta koşarken görmediğini soruyor.', tr: 'Son zamanlarda spor yapamıyorum.', parca: ['I', 'haven’t', 'been able to', 'exercise', 'recently.'], sahte: ['can’t'],
        neden: '{recently} geçmişten bugüne uzanır: {haven’t been able to}.', ipucu: ['{recently} hangi zamanı çağırıyordu?', '{haven’t} yanında {can} olmaz.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'find', fiil: 'could / not / find', durum: 'Dün evi altüst ettin, kumanda yok.', cumle: 'I looked everywhere, but I ___ the remote.', cevap: ['couldn’t find', 'wasn’t able to find'],
        tani: { 'cannot find': 'Aramak dün oldu ve bitti: {looked}. Geçmişte {couldn’t}.', 'did not find': 'Doğru bir cümle. “Bulamadım” demek için {couldn’t find}.' },
        tr: 'Her yere baktım ama kumandayı bulamadım.', neden: 'Olumsuzda {couldn’t} tek olay için de kullanılır.', ipucu: ['{looked} geçmişte. {can’t} nasıl değişir?', '{could} + {not} + yalın fiil.'] },
      { id: 'n8', tur: 'sec', durum: 'İş ilanını okuyorsun.', cumle: 'You must ___ two languages for this job.',
        secenek: ['be able to speak', ['can speak', '{must} yanında ikinci bir yardımcı fiil, {can}, duramaz.'], ['able to speak', '{able} bir sıfat. Önünde {be} gerekir.']],
        tr: 'Bu iş için iki dil konuşabilmelisin.', neden: '{must} ile {can} yan yana duramaz. “-ebilmek” anlamını burada {be able to} taşır.', ipucu: ['{must} ile {can} yan yana gelir mi?', '{able} sıfatının önünde hangi fiil durur?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'might / be able to / help', durum: 'Sam’in bilgisayarı açılmıyor. Ece bu işlerden anlar ama emin değilsin.', diyalog: [['Sam', 'My laptop won’t start.'], ['Sen', 'Ask Ece. She ___ you.']], cevap: ['might be able to help'],
        tani: { 'might can help': '{might} ile {can} yan yana gelmez. {can} yerini {be able to}’ya bırakır.', 'can help': 'Emin olsaydın olurdu. “Belki yardım edebilir” için {might be able to help}.', 'might help': 'Doğru bir cümle: belki yardım eder. “Edebilir” anlamı için {might be able to help}.' },
        tr: 'Ece’ye sor. Belki sana yardım edebilir.', neden: '“Belki yardım edebilir” derken {might} yanına {can} gelemez. Yerini {be able to} alır.', ipucu: ['“Belki” + “-ebilir”. İki yardımcı yan yana gelmiyor.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'you / could / see', durum: 'Nora tatilde kaldığı oteli anlatıyor. Denizi görüp göremediklerini sor.', diyalog: [['Nora', 'Our hotel was right on the beach.'], ['Sen', 'Lucky you! ___ the sea from your room?'], ['Nora', 'Yes, every morning!']], cevap: ['Could you see', 'Were you able to see'],
        tani: { 'can you see': 'Tatil bitti, {was} dedi. Geçmişte {Could you see}.', 'did you see': 'Bu “gördün mü” der. “Görebiliyor muydun” için {Could you see}.' },
        tr: 'Ne şanslısınız! Odanızdan denizi görebiliyor muydunuz?', neden: 'Geçmişte duyu fiiliyle: {Could you see}.', ipucu: ['Nora {was} dedi. {can} geçmişte ne olur?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem dünkü maçı anlatıyor. Zor bir rakipti ama kazandılar.', diyalog: [['Kerem', '{They were very good, but we could beat them} dedim.', 'tr'], ['Mina', 'Yenebilecek güçte miydiniz, yoksa gerçekten yendiniz mi?', 'tr']],
        secenek: ['Yendiler. O tek maç için {we managed to beat them} gerekir.', ['Kerem’in cümlesi tamam. “Yenebildik” {could beat} demektir.', '{could} “gücümüz yeterdi” der, sonucu söylemez. Türkçe “-ebildik” iki anlamı birden taşır.'], ['İkisi de değil. {we can beat them} olmalı.', 'Maç dün oynandı. {can} şimdiyi anlatır.']],
        tr: 'Çok iyiydiler ama onları yenmeyi başardık.', neden: 'Tek olayda gerçekleşen başarı: {managed to} ya da {were able to}.', ipucu: ['Mina’nın sorusu iki anlamı ayırıyor.'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora kendi becerilerini üç zamanda anlattı. Sen de aynısını yap: çocukken yapabildiğin, şimdi yapamadığın, ileride yapabilmek istediğin bir şey.', diyalog: [['Nora', 'I could climb trees when I was six. Now I can’t even climb the stairs!'], ['Sen', '...']],
        olcut: ['Eski beceri {could}.', 'Şimdiki {can} ya da {can’t}.', 'İleridekinde {be able to} var.'], ornek: 'I could draw very well when I was a child. Now I can’t draw a cat! I can cook, though. One day I’d like to be able to play the violin.' },
      { id: 'o5', tur: 'sec', durum: 'Ofisteki toplantı uzadı. Sen yarını düşünüyorsun.', diyalog: [['Müdür', 'Can you finish it today?'], ['Sen', 'No, but I ___ it tomorrow.']],
        secenek: ['will be able to finish', ['will can finish', '{will} ile {can} yan yana gelmez.'], ['will able to finish', '{able} sıfatının önünde {be} gerekir.']],
        tr: 'Hayır ama yarın bitirebilirim.', neden: '{will be able to}. {I can finish it tomorrow} da çok doğal olurdu.', ipucu: ['{able} yalnız kalmaz. Önünde ne olmalı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'fix', fiil: 'managed to / fix', durum: 'Musluk üç gündür akıyordu. Baban iki saat uğraştı, artık akmıyor.', diyalog: [['Ece', 'Is the tap still leaking?'], ['Sen', 'No. It was difficult, but Dad ___ it last night.']], cevap: ['managed to fix', 'was able to fix'],
        tani: { 'could fix': 'O gece zorlukla başarmış. {could} genel beceriyi anlatır: {managed to fix}.' },
        tr: 'Hayır. Zordu ama babam dün gece onarmayı başardı.', neden: 'İki saat uğraştı ve sonunda oldu. Zorlanarak başarılan tek bir iş {managed to} ile anlatılır.', ipucu: ['{manage} geçmişe girer, asıl fiil yalın kalır.'] },
      { id: 'o7', tur: 'diz', durum: 'Konserden en arkada yer bulmuştunuz.', tr: 'Sahneyi görebiliyorduk ama sözleri duyamıyorduk.', parca: ['We could', 'see', 'the stage,', 'but', 'we couldn’t', 'hear', 'the words.'], sahte: ['heard'],
        neden: 'Duyu fiilleriyle geçmişte {could} ve {couldn’t}. Fiiller yalın.', ipucu: ['Geçmişi {could} taşıyor. Fiiller nasıl kalır?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Kendi beceri haritanı çiz: şu an yapabildiklerin, eskiden yapabildiğin ama artık yapamadığın, son zamanlarda yapamadığın, bir yıl sonra yapabileceğin.',
        olcut: ['{can, could, haven’t been able to, will be able to} dördü de geçti.', 'Hiçbir yerde iki yardımcı fiil üst üste gelmedi.', '{can} yanında {to} yok.'], ornek: 'I can play the guitar. I could run five kilometres ten years ago, but I can’t now. I haven’t been able to read much this month. In a year I’ll be able to have a real conversation in English. I might be able to sing in English, too.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Zor bir yolculuğu ya da ters giden bir günü anlat: neyi yapamadınız, sonunda neyi başardınız?', kariyer: 'İşte ters giden bir günü anlat: neyi yapamadınız, sonunda neyi başardınız?',
        olcut: ['Olmayanlar {couldn’t} ile.', 'Zorlukla olanlar {managed to} ya da {was able to} ile.', 'Olumlu tek olayda {could} kullanmadım.'], ornek: 'The internet stopped at nine. We couldn’t open any files. I couldn’t call the client because my phone was dead. Mina managed to find an old printed list. In the end we were able to answer every customer.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Telefonsuz, internetsiz bir gün geçirdiğini düşün. Neleri yine yapabilirdin, neleri yapamazdın? Büyükannenin gençliğiyle karşılaştır.',
        olcut: ['Bugün için {can} ve {can’t}.', 'Büyükannenin gençliği için {could} ve {couldn’t}.', 'En az bir karşılaştırma kurdum.'], ornek: 'I can’t find any address without my phone. My grandmother could remember fifty phone numbers. She couldn’t send photos, but she could write beautiful letters. I can type fast, but I can’t write a letter like her!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulama tanıtımları {can} ve {be able to} ile doludur: {You can now ...}, {You won’t be able to ...}. İki örnek bul. Neden biri {can}, öteki {be able to}? Sonra kendi telefonun için bir uyarı yaz.',
        olcut: ['İki gerçek örnek buldum.', '{will} ya da {won’t} yanındaki {be able to}’yu fark ettim.', 'Kendi uyarım iki yapıyı da içeriyor.'], ornek: 'You can now share your screen. If you leave, you won’t be able to come back: here “can” is impossible after “won’t”. My warning: You can use this phone in the rain, but you won’t be able to use it under water!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I ___ smell something. Is the oven on?', secenek: ['can', ['am can', '{can} kendisi yardımcı fiildir, önüne {am} almaz.'], ['can to', '{can} yanında {to} olmaz.'], ['cans', '{can} hiçbir kişide {-s} almaz.']], tr: 'Bir koku alıyorum. Fırın açık mı?', neden: 'Duyu fiillerinde o an için {I can smell}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'drive', fiil: 'to / be able to / drive', cumle: 'I’d love ___, but I haven’t got a licence.', cevap: ['to be able to drive'], tani: { 'to drive': 'Doğru bir cümle: sürmek isterdim. “Sürebilmek” için {to be able to drive}.', 'to can drive': '{to} yanında {can} olmaz: {to be able to drive}.' }, tr: 'Araba sürebilmek isterdim ama ehliyetim yok.', neden: '{to} yanında {can} yerine {be able to}.' },
      { id: 'h3', tur: 'sec', cumle: 'The exam was very hard, but I ___ it.', secenek: ['managed to pass', ['could pass', 'O sınavı geçtin: tek bir başarı. {could} genel beceriyi anlatır.'], ['managed pass', '{manage} ile fiil arasında {to} gerekir.'], ['manage to passed', 'Geçmişe {manage} girer, {pass} yalın kalır.']], tr: 'Sınav çok zordu ama geçmeyi başardım.', neden: 'Zor + o kez oldu: {managed to pass}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'read', fiil: 'could / read', cumle: 'Deniz was a clever child. He ___ when he was only four.', cevap: ['could read', 'was able to read'], tani: { 'can read': '{was} ve {when he was four}: beceri geçmişte. {could read}.', read: 'Bu “okudu” olur. Beceriyi {could} anlatır.' }, tr: 'Deniz zeki bir çocuktu. Daha dört yaşındayken okuyabiliyordu.', neden: 'Geçmişte genel beceri: {could read}.' },
      { id: 'h5', tur: 'sec', cumle: 'Ali hasn’t ___ since he hurt his back.', secenek: ['been able to work', ['can work', '{hasn’t} yanında {can} duramaz.'], ['could work', '{could} üçüncü biçim değildir. {hasn’t} yanında {been able to} gelir.'], ['be able to work', '{hasn’t} üçüncü biçim ister: {been}.']], tr: 'Ali sırtını incittiğinden beri çalışamıyor.', neden: '{hasn’t} + {been able to} + yalın fiil.' },
      { id: 'h6', tur: 'diz', tr: 'Beni bu kadar uzaktan duyabiliyor musun?', parca: ['Can', 'you', 'hear', 'me', 'from there?'], sahte: ['Do'], neden: '{can} soruyu kendisi kurar, {do} gerekmez.' }
    ],

    uret: [
      function () {
        var k = R.sec(KISI), b = R.sec(BECERI), olumsuz = R.tam(2) === 1, c = (olumsuz ? 'couldn’t ' : 'could ') + b[0], yas = R.sec([['four', 'dört'], ['five', 'beş'], ['six', 'altı']]);
        return { tur: 'yaz', zaman: 'kalip', kok: b[0], fiil: 'could / ' + (olumsuz ? 'not / ' : '') + b[0], cumle: k[0] + ' ___ ' + (b[1] ? b[1] + ' ' : '') + 'when ' + k[2] + ' was ' + yas[0] + '.', cevap: [c, (olumsuz ? 'wasn’t' : 'was') + ' able to ' + b[0]], tr: k[1] + ' ' + yas[1] + ' yaşındayken ' + b[olumsuz ? 2 : 3] + '.', kural: 'Geçmişte genel beceri {could} + yalın fiil.', neden: 'Eski beceri: {' + c + '}. {could} geçmişi taşır, fiil yalın kalır.' };
      },
      function () {
        var k = R.sec(KISI), s = R.sec(SON[T.ayar.oku('baglam')] || SON.gunluk), devam = s[1].replace('her ', k[3] + ' '), t = {};
        t['been ' + T.dil.v3(s[0])] = '{been} tamam. “-ebilmek” için {able to} da gerekir.';
        return { tur: 'sec', cumle: k[0] + ' hasn’t ___ ' + devam + ' this month.',
          secenek: ['been able to ' + s[0], ['can ' + s[0], '{hasn’t} yanında {can} duramaz.'], ['could ' + s[0], '{could} üçüncü biçim değildir. {hasn’t} yanında {been able to} gelir.'], ['been able ' + s[0], '{able} ile fiil arasında {to} gerekir.']],
          tr: k[1] + ' bu ay ' + s[2] + '.', neden: '{hasn’t} + {been able to} + yalın fiil: “-emedi”.' };
      },
      function () {
        var k = R.sec(KISI), b = R.sec(BASARI), t = {};
        t['could ' + b[1]] = 'O kez zorlukla başarılmış. {could} genel beceriyi anlatır: {managed to ' + b[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: b[1], fiil: 'managed to / ' + b[1], tani: t, cumle: b[0] + ' ' + k[0] + ' ___ ' + b[2] + ' in the end.', cevap: ['managed to ' + b[1], 'was able to ' + b[1]], tr: b[3] + ' ' + k[1] + ' ' + b[4] + '.', neden: 'Zordu ama o kez oldu: {managed to} + yalın fiil.' };
      }
    ]
  });
})();
