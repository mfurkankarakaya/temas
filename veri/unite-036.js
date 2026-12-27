/* Ünite 36: would. Hayalî durum, geçmişten bakan will, eski alışkanlık */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* Yapardım ama ...: [fiil, devamı, engel, -rdım TR, engel TR, geçmiş engel, -mıştım TR, geçmiş engel TR] */
  var AMA = {
    gunluk: [['call', 'Mina', 'I don’t have her number', 'Mina’yı arardım', 'numarası yok', 'I didn’t have her number', 'numarası yoktu'], ['walk', 'home', 'it’s too far', 'Eve yürürdüm', 'çok uzak', 'it was too far', 'çok uzaktı'], ['buy', 'this coat', 'it’s too expensive', 'Bu montu alırdım', 'çok pahalı', 'it was too expensive', 'çok pahalıydı'], ['cook', 'something', 'the kitchen is full', 'Bir şeyler pişirirdim', 'mutfak dolu', 'the kitchen was full', 'mutfak doluydu']],
    kariyer: [['take', 'the job', 'the office is in another city', 'İşi kabul ederdim', 'ofis başka bir şehirde', 'the office was in another city', 'ofis başka bir şehirdeydi'], ['help', 'them', 'I’m too busy', 'Onlara yardım ederdim', 'çok meşgulüm', 'I was too busy', 'çok meşguldüm'], ['print', 'the plans', 'the printer isn’t working', 'Planları yazdırırdım', 'yazıcı çalışmıyor', 'the printer wasn’t working', 'yazıcı çalışmıyordu'], ['ask', 'the manager', 'she’s on holiday', 'Müdüre sorardım', 'tatilde', 'she was on holiday', 'tatildeydi']]
  };
  /* Bir türlü olmadı: [özne, fiil, TR] */
  var INAT = [['The car', 'start', 'Araba bir türlü çalışmadı.'], ['The key', 'turn', 'Anahtar bir türlü dönmedi.'], ['The baby', 'sleep', 'Bebek bir türlü uyumadı.'], ['The window', 'open', 'Pencere bir türlü açılmadı.'], ['My brother', 'listen', 'Kardeşim bir türlü dinlemedi.']];
  function ama() { return R.sec(AMA[T.ayar.oku('baglam')] || AMA.gunluk); }

  T.unite({
    no: 36,
    slogan: 'Yapardım, ama ...',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı istek, üç ayrı gerçek. “Engel”i değiştir. {will} ne zaman {would} oluyor, ne zaman arkasına {have} takıyor?',
      gruplar: [['İstek', ['Biraz daha kalmak', 'Ece’yi aramak']], ['Durum', ['Engel yok', 'Şu an engel var', 'O gün engel vardı']]],
      kur: function (s) {
        return [
          [{ durum: 'Vaktin bol. Gerçekten kalacaksın.', parca: ['I’', ['ll stay', 'p-be'], ' a bit longer.'], tr: 'Biraz daha kalırım.' }, { durum: 'Son otobüs kalkıyor.', parca: ['I’', ['d stay', 'p-s'], ' a bit longer, but I have to go.'], tr: 'Biraz daha kalırdım ama gitmem gerek.' }, { durum: 'Dün akşam erken çıktın.', parca: ['I’', ['d have stayed', 'p-ing'], ' longer, but I had to go.'], tr: 'Daha uzun kalırdım ama gitmem gerekiyordu.' }],
          [{ durum: 'Telefon elinde, numara kayıtlı.', parca: ['I’', ['ll call', 'p-be'], ' Ece.'], tr: 'Ece’yi ararım.' }, { durum: 'Telefonunun şarjı bitik.', parca: ['I’', ['d call', 'p-s'], ' Ece, but my phone is dead.'], tr: 'Ece’yi arardım ama telefonumun şarjı bitik.' }, { durum: 'Dün şarjın bitmişti.', parca: ['I’', ['d have called', 'p-ing'], ' Ece, but my phone was dead.'], tr: 'Ece’yi arardım ama telefonumun şarjı bitmişti.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Gerçekten olacaksa {will}. Şu an yalnızca **hayalse** {would}. O gün olmadıysa {would have} + üçüncü biçim. Türkçede son ikisi de “arardım” olur, İngilizce onları ayırır.'
    },
    ogren: {
      sezdir: 'Vitrinde bir gitar. “Ne güzel olurdu…” {It would be lovely to have it.} Cebinde para yok, gitar da camın arkasında. {would}, gerçekleşmeyen bir sahneyi kafanda canlandırırken kullandığın kelimedir.',
      mantik: [
        '{would} + yalın fiil **şimdi** hayal ettiğin, gerçek olmayan durumu anlatır: “yapardım, olurdu”. {would have} + üçüncü biçim geçmişte **olmamış** olanı: {I would have helped you} “yardım ederdim (ama etmedim)”.',
        '{would} aynı zamanda {will}’in geçmişten görünüşüdür: {She said she would call.} Eşyanın ve insanların inadı da geçmişe böyle taşınır: {The door wouldn’t open.} Son olarak, geçmişte sık sık tekrarlanan işleri anlatır: {Every summer we would sleep on the roof.}'
      ],
      kurulum: [
        ['Hayal', 'It would be fun. / I wouldn’t say that.', 'would + yalın fiil'],
        ['Olmamış geçmiş', 'You would have loved it.', 'would have + üçüncü biçim'],
        ['Geçmişten bakan will', 'He said he would come.', 'will → would'],
        ['Eski alışkanlık', 'We would play outside all day.', 'used to gibi']
      ],
      kullanim: [
        { ad: 'Hayal: şimdi', ac: '“-rdı, -rdım.” Çoğu kez arkasında bir “ama” vardır.', gunluk: [['I’d love a coffee, but it’s too late.', 'Bir kahveye bayılırdım ama çok geç.'], ['A bigger kitchen would be nice.', 'Daha büyük bir mutfak güzel olurdu.']], kariyer: [['I wouldn’t send that email now. Wait until tomorrow.', 'O e-postayı şimdi göndermezdim. Yarını bekle.']] },
        { ad: 'Hayal: geçmiş', ac: 'Olmadı, ama olsaydı nasıl olurdu?', gunluk: [['Why didn’t you come? You’d have loved the music.', 'Neden gelmedin? Müziğe bayılırdın.']], kariyer: [['Thanks! I wouldn’t have finished it without you.', 'Teşekkürler! Sensiz bitiremezdim.']] },
        { ad: 'Geçmişten bakan will', ac: 'Birinin sözünü ya da tahminini aktarırken.', gunluk: [['You said you’d be here at eight!', 'Sekizde burada olacağını söylemiştin!']], kariyer: [['They promised that it wouldn’t take long.', 'Uzun sürmeyeceğine söz verdiler.']] },
        { ad: 'wouldn’t: bir türlü yanaşmadı', ac: 'Ünite 21’deki {won’t}’un geçmişi.', gunluk: [['I pushed and pushed, but the drawer wouldn’t open.', 'İttim de ittim, çekmece bir türlü açılmadı.']], kariyer: [['He wouldn’t tell us the price.', 'Fiyatı bir türlü söylemedi.']] },
        { ad: 'Eski günlerde: would', ac: 'Tekrarlanan **işler** için. Durumlarda ({be, have, live}) yalnızca {used to}.', gunluk: [['On Sundays my grandfather would tell us stories.', 'Pazarları dedem bize hikâye anlatırdı.'], ['We used to live in Kars.', 'Eskiden Kars’ta yaşardık. (would olmaz.)']], kariyer: [['In my first job, we would eat together every day.', 'İlk işimde her gün birlikte yerdik.']] }
      ],
      yazim: [
        ['I would → I’d, she would → she’d', '’d hem had hem would. Arkasında yalın fiil varsa would’dur.'],
        ['would', 'l okunmaz: “vud”.']
      ],
      tuzaklar: [
        { yanlis: 'It will be nice to live by the sea, but we can’t.', dogru: 'It would be nice to live by the sea, but we can’t.', neden: '{but we can’t} bunun hayal olduğunu söylüyor. Gerçekleşecek işe {will}, hayale {would}.' },
        { yanlis: 'I would helped you yesterday.', dogru: 'I would have helped you yesterday.', neden: '“Yardım ederdim” dün için de bugün için de aynı söylenir. İngilizcede geçmiş hayal {have} + üçüncü biçim ister.' },
        { yanlis: 'She said she will call me, but she didn’t.', dogru: 'She said she would call me, but she didn’t.', neden: 'Söz geçmişte kaldı. {said} ile birlikte {will} de bir adım geri gider: {would}.' },
        { yanlis: 'We would have a dog when I was small.', dogru: 'We used to have a dog when I was small.', neden: 'Köpek sahibi olmak bir durum. Eski durumlar için {would} değil {used to}.' },
        { yanlis: 'The car didn’t want to start.', dogru: 'The car wouldn’t start.', neden: 'Eşyanın inadı geçmişte {wouldn’t} ile söylenir: “bir türlü çalışmadı”.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’d come with you, but I’m working.', durum: 'Konsere çağırdığın arkadaşın bunu söylüyor. Geliyor mu?', secenekTr: true,
        secenek: ['Hayır, gelmek isterdi ama çalışıyor.', ['Evet, işten sonra gelecek.', 'O zaman {I’ll come} derdi. {I’d come, but ...} yalnızca hayal.'], ['Hayır, gelmek istemiyor.', '{I’d come} isteğini gösteriyor. Engel işi.']],
        tr: 'Seninle gelirdim ama çalışıyorum.', neden: '{I’d} = {I would}: gerçek olmayan durum. Ardından {but} geliyor.', ipucu: ['{I’ll} mi duydun, {I’d} mi?', '{but} neyi haber veriyor?'] },
      { id: 'n2', tur: 'diz', durum: 'Balkonda oturmuş hayal kuruyorsunuz.', tr: 'Burada bir ağaç güzel olurdu.', parca: ['A tree', 'would', 'be', 'nice', 'here.'], sahte: ['will'],
        neden: 'Ağaç yok, hayal ediyorsun: {would} + yalın fiil.', ipucu: ['Ağaç gerçekten dikilecek mi?', '“Olurdu” = {would be}.'] },
      { id: 'n3', tur: 'sec', durum: 'Arkadaşın yeni bir mont deniyor, sana fikrini soruyor. Pahalı buldun.', cumle: 'It’s nice, but I ___ it. It’s too expensive.',
        secenek: ['wouldn’t buy', ['won’t buy', 'Alacak olan sen değilsin. “Yerinde olsam almazdım” hayalî bir durumdur: {wouldn’t}.'], ['wouldn’t to buy', '{wouldn’t} yanında {to} olmaz.']],
        tr: 'Güzel ama ben almazdım. Fazla pahalı.', neden: '“Senin yerinde olsam”: {I wouldn’t} + yalın fiil.', ipucu: ['Montu sen mi alacaksın, o mu?', '“Almazdım” = {wouldn’t} + ...'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'would / help', durum: 'Kerem dolap taşıyor. Senin kolun alçıda.', cumle: 'I ___ you, but I’ve broken my arm.', cevap: ['would help'],
        tani: { 'will help': '{but I’ve broken my arm}: yardım edemeyeceksin. Gerçek olmayana {would}.', 'can help': 'Kolun kırık, yardım edemiyorsun. “Yardım ederdim” = {would help}.' },
        tr: 'Sana yardım ederdim ama kolumu kırdım.', neden: 'İstek var, engel var: {would} + yalın fiil. Konuşurken {I’d help}.', ipucu: ['Gerçekten yardım edecek misin?', '“Ederdim, ama ...”'] },
      { id: 'n5', tur: 'sec', durum: 'Mina dün geceki konsere gelmedi. Müziği tam ona göreydi.', cumle: 'It was a great concert. You ___ it!',
        secenek: ['would have loved', ['would love', 'Konser dün bitti. Geçmişteki hayal {have} + üçüncü biçim ister.'], ['would have love', '{have} yanında üçüncü biçim gelir: {loved}.']],
        tr: 'Harika bir konserdi. Bayılırdın!', neden: 'Gelmedi, olmadı: {would have} + üçüncü biçim.', ipucu: ['Konser ne zamandı?', '{would} + {have} + üçüncü biçim.'] },
      { id: 'n6', tur: 'diz', durum: 'Bu sabah kar vardı, kontak çevirdin durdun.', tr: 'Araba bir türlü çalışmadı.', parca: ['The car', 'wouldn’t', 'start.'], sahte: ['won’t'],
        neden: 'Araba bu sabah inat etti. Şimdiki inat {won’t start}, geçmişteki inat {wouldn’t start}.', ipucu: ['Ünite 21’deki inat, bu kez geçmişte.', '{won’t} geçmişte neye dönüşür?'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'would / be', durum: 'Saat dokuz, Sam sekizde gelecekti.', cumle: 'Where’s Sam? He said he ___ here at eight.', cevap: ['would be'],
        tani: { 'will be': 'Söz geçmişte verildi: {said}. {will} de bir adım geri gider: {would be}.', was: 'Bu “sekizde buradaydı” olur. Verilen sözü aktarıyorsun: {would be}.' },
        tr: 'Sam nerede? Sekizde burada olacağını söylemişti.', neden: 'Geçmişten bakan {will}: {said ... would}.', ipucu: ['Sam’in ağzından çıkan söz: {I’ll be there at eight.}', '{said} varsa {will} neye dönüşür?'] },
      { id: 'n8', tur: 'sec', durum: 'Çocukluğunun yazlarını anlatıyorsun.', cumle: 'Every evening, my grandmother ___ us a story.',
        secenek: ['would tell', ['will tell', 'Anlattığın yıllar geçmişte. {will} geleceğe bakar.'], ['would telling', '{would} yanında fiil yalın kalır.']],
        tr: 'Büyükannem her akşam bize bir hikâye anlatırdı.', neden: 'Geçmişte tekrarlanan iş: {would} + yalın fiil. {used to tell} de olur.', ipucu: ['“Anlatırdı”: her akşam, o yıllarda.', '{would} yanında fiilin hangi biçimi gelir?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'stay', fiil: 'would / stay', durum: 'Nora seni bırakmak istemiyor, ama yarın erken kalkacaksın.', diyalog: [['Nora', 'Don’t go yet! It’s only ten.'], ['Sen', 'I ___, but I have to be up at five.']], cevap: ['would stay', 'would love to stay', 'would like to stay'],
        tani: { 'will stay': 'Kalmıyorsun: {but I have to be up at five}. Gerçek olmayana {would}.' },
        tr: 'Kalırdım ama beşte kalkmam gerekiyor.', neden: 'İstek var, gerçekleşmiyor: {I’d stay, but ...}', ipucu: ['{but} kararını ele veriyor: kalmıyorsun.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'you / would / do', durum: 'Kararsız kaldın. Sam’e onun ne yapacağını soruyorsun.', diyalog: [['Sen', 'Two job offers! What ___ in my place?'], ['Sam', 'I’d take the one near the sea.']], cevap: ['would you do'],
        tani: { 'will you do': 'Sam gerçekten senin yerinde değil. Hayalî soruda {would you do}.', 'do you do': 'Bu “ne iş yaparsın” demek. {would you do}.' },
        tr: 'İki iş teklifi! Benim yerimde sen ne yapardın?', neden: '{in my place}: hayalî durum. {would} öznenin önüne geçer.', ipucu: ['Sam {I’d take} ile cevap veriyor.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem çocukluğunu anlatırken bir cümle kurdu, Mina durdurdu.', diyalog: [['Kerem', '“Küçükken bir köpeğimiz vardı” için {We would have a dog} dedim.', 'tr'], ['Mina', 'Köpeğin olması bir iş mi, bir durum mu?', 'tr']],
        secenek: ['Mina haklı. Eski durumlarda {used to have} gerekir.', ['Kerem haklı. {would} geçmişteki her şeyi anlatır.', 'Eski günlerdeki {would} yalnızca tekrarlanan işler içindir: {We would walk him every day}.'], ['İkisi de değil. {We will have a dog} olmalı.', '{will} geleceğe bakar. Köpek geçmişte kaldı.']],
        tr: 'Küçükken bir köpeğimiz vardı.', neden: 'Durum: {used to have}. Tekrarlanan iş: {would walk} ya da {used to walk}.', ipucu: ['Mina’nın sorusu cevabı içinde taşıyor.'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora sana hayalî bir soru sordu. Üç şey anlat: ne yapardın, ne yapmazdın, kiminle paylaşırdın?', diyalog: [['Nora', 'Imagine a week without any work. What would you do?'], ['Sen', '...']],
        olcut: ['Hepsi {would} ya da {wouldn’t} + yalın fiil.', 'Gerçekle hayali ayıran bir {but} var.', 'Nora’ya aynı soruyu geri sordum.'], ornek: 'I’d take my guitar and go to the mountains. I wouldn’t look at my phone. My sister would come with me because she loves walking. It would be perfect, but I’ve got exams! What would you do?' },
      { id: 'o5', tur: 'sec', durum: 'Kutlamada ekip arkadaşına teşekkür ediyorsun.', diyalog: [['Ece', 'Congratulations! The project looks great.'], ['Sen', 'Thank you! I ___ it without your help.']],
        secenek: ['wouldn’t have finished', ['wouldn’t finish', 'Proje bitti. Geçmişteki hayal {have} + üçüncü biçim ister.'], ['wouldn’t have finish', '{have} yanında üçüncü biçim gelir: {finished}.']],
        tr: 'Teşekkürler! Yardımın olmasa bitiremezdim.', neden: 'Gerçekte bitti; yardımsız bir geçmişi hayal ediyorsun: {wouldn’t have finished}.', ipucu: ['Proje ne zaman bitti? Hayal geçmişte mi, şimdide mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'listen', fiil: 'would / not / listen', durum: 'Deniz merdivenden düştü. Onu uyarmıştın.', diyalog: [['Nora', 'Didn’t you warn him?'], ['Sen', 'I did, twice! But he ___.']], cevap: ['wouldn’t listen', 'didn’t listen'],
        tani: { 'will not listen': 'Olay geçmişte: {I did}. {won’t} bir adım geri gider: {wouldn’t listen}.' },
        tr: 'Uyardım, hem de iki kez! Ama bir türlü dinlemedi.', neden: 'Geçmişteki direniş: {wouldn’t} + yalın fiil.', ipucu: ['“Dinlemeye yanaşmadı.” {won’t}’un geçmişi.'] },
      { id: 'o7', tur: 'diz', durum: 'Kargo şirketiyle konuştun, arkadaşına aktarıyorsun.', tr: 'Paketin bugün geleceğini söylediler.', parca: ['They said', 'the parcel', 'would', 'arrive', 'today.'], sahte: ['will'],
        neden: 'Söz geçmişte verildi: {said ... would arrive}.', ipucu: ['{They said} geçmişte. {will} neye dönüşür?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Başka bir yüzyılda ya da başka bir ülkede bir gün geçirdiğini hayal et. Nerede olurdun, ne giyerdin, ne yerdin, neyi özlerdin?',
        olcut: ['Hepsi {would} + yalın fiil.', 'En az bir {wouldn’t} var.', 'Gerçekle karşılaştıran bir cümle ekledim.'], ornek: 'I’d go to Istanbul in 1600. I’d wear a long coat and a big hat. I’d eat fish by the water every day. I wouldn’t understand all the languages in the streets. I’d miss my music, but I’d listen to live musicians!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Çocukluğundaki bir bayram ya da yaz gününü anlat: her yıl neler yapılırdı? Tekrarlanan işlerle durumları doğru ayır.', kariyer: 'İlk iş yerindeki sıradan bir günü anlat: her gün neler yapılırdı? Tekrarlanan işlerle durumları doğru ayır.',
        olcut: ['Tekrarlanan işlerde {would} kullandım.', 'Durumlarda ({be, have, live}) {used to} ya da past simple.', 'Bir dakika boyunca sesli anlattım.'], ornek: 'I used to work in a small bookshop. It had one window and a very old cat. Every morning the owner would make tea for everyone. We would talk about books until the first customer arrived. In the evening, the cat would sit on the money box!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Verilen ama tutulmayan sözler: bir arkadaş, bir tamirci, bir uygulama, kendin. Her birinin ne söz verdiğini ve ne olduğunu anlat.',
        olcut: ['Sözler {said/promised ... would} ile.', 'Sonuçlar past simple ile.', 'Kendi sözümü de dürüstçe ekledim.'], ornek: 'My friend said she would call on Sunday, but she forgot. The repairman promised he would come at nine. He came at four! The app said it would take two minutes. It took an hour. I said I would stop eating chocolate. I didn’t.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda, röportajlarda {I would} ve {I’d} çok geçer. Kısa bir örnek bul: hayal mi, eski alışkanlık mı, geçmişten bakan {will} mi? Sonra her türden bir cümle de sen yaz.',
        olcut: ['Gerçek bir {would} ya da {’d} buldum.', 'Üç görevden hangisi olduğunu söyledim.', 'Kendi üç cümlem üç ayrı görevi gösteriyor.'], ornek: 'In an interview: As a child, I would sing all day. It’s an old habit. I’d love to meet that singer. He said he would come to Turkey. When I was ten, I would sing his songs, too.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I ___ a taxi, but I’ve got no money.', secenek: ['would take', ['will take', '{but I’ve got no money}: binmeyeceksin. Gerçek olmayana {would}.'], ['would taking', '{would} yanında fiil yalın kalır.'], ['would took', '{would} yanında fiil yalın kalır: {take}.']], tr: 'Taksiye binerdim ama hiç param yok.', neden: 'Engel var, hayal: {would} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'enjoy', fiil: 'would / have / enjoy', cumle: 'Why didn’t you come to the picnic? You ___ it.', cevap: ['would have enjoyed'], tani: { 'would enjoy': 'Piknik bitti. Geçmişteki hayal: {would have enjoyed}.' }, tr: 'Pikniğe neden gelmedin? Hoşuna giderdi.', neden: 'Olmadı, olsaydı: {would have} + üçüncü biçim.' },
      { id: 'h3', tur: 'sec', cumle: 'Mum was angry because my little brother ___ his vegetables.', secenek: ['wouldn’t eat', ['won’t eat', '{was angry} geçmişte. {won’t} da bir adım geri gider.'], ['wouldn’t ate', '{wouldn’t} yanında fiil yalın kalır.'], ['wouldn’t to eat', '{wouldn’t} yanında {to} olmaz.']], tr: 'Annem kızgındı çünkü küçük kardeşim sebzesini bir türlü yemedi.', neden: 'Geçmişteki direniş: {wouldn’t eat}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'rain', fiil: 'would / rain', cumle: 'We took umbrellas because the radio said it ___.', cevap: ['would rain', 'was going to rain', 'might rain'], tani: { 'will rain': '{said} geçmişte. Tahmin de geri gider: {would rain}.' }, tr: 'Şemsiye aldık çünkü radyo yağmur yağacağını söyledi.', neden: 'Geçmişten bakan tahmin: {would rain}.' },
      { id: 'h5', tur: 'sec', cumle: 'It ___ nice to see you, but we’re away that week.', secenek: ['would be', ['will be', '{but we’re away}: buluşamayacaksınız. Hayal {would} ister.'], ['would being', '{would} yanında yalın {be} gelir.'], ['would is', '{would} yanında yalın {be} gelir.']], tr: 'Seni görmek güzel olurdu ama o hafta burada değiliz.', neden: 'Nazik bir “olmayacak”: {It would be nice, but ...}' },
      { id: 'h6', tur: 'diz', tr: 'Ben ona hiçbir şey söylemezdim.', parca: ['I', 'wouldn’t', 'tell', 'him', 'anything.'], sahte: ['to tell'], neden: '“Yerinde olsam söylemezdim”: {wouldn’t} + yalın fiil.' }
    ],

    uret: [
      function () {
        var a = ama(), t = {};
        t['will ' + a[0]] = '{but} engeli söylüyor. Gerçekleşmeyecek işe {would}.';
        return { tur: 'yaz', zaman: 'kalip', kok: a[0], fiil: 'would / ' + a[0], tani: t, cumle: 'I ___ ' + a[1] + ', but ' + a[2] + '.', cevap: ['would ' + a[0]], tr: a[3] + ' ama ' + a[4] + '.', neden: 'Şu an engel var, hayal: {would} + yalın fiil.' };
      },
      function () {
        var a = ama(), v3 = T.dil.v3(a[0]), t = {};
        t['would ' + a[0]] = 'Engel geçmişte kaldı. Geçmişteki hayal: {would have ' + v3 + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: a[0], fiil: 'would / have / ' + a[0], tani: t, cumle: 'Yesterday I ___ ' + a[1] + ', but ' + a[5] + '.', cevap: ['would have ' + v3], tr: 'Dün ' + a[3].charAt(0).toLocaleLowerCase('tr').replace('m', a[3].charAt(0) === 'M' && /^Mina/.test(a[3]) ? 'M' : 'm') + a[3].slice(1) + ' ama ' + a[6] + '.', neden: 'Engel dündü, iş olmadı: {would have} + {' + v3 + '}.' };
      },
      function () {
        var i = R.sec(INAT);
        return { tur: 'sec', cumle: 'We tried for an hour yesterday, but ' + i[0].charAt(0).toLowerCase() + i[0].slice(1) + ' ___.',
          secenek: ['wouldn’t ' + i[1], ['won’t ' + i[1], '{yesterday}: olay geçmişte. {won’t} da bir adım geri gider: {wouldn’t}.'], ['wouldn’t ' + T.dil.ing(i[1]), '{wouldn’t} yanında fiil yalın kalır.'], ['wouldn’t to ' + i[1], '{wouldn’t} yanında {to} olmaz.']],
          tr: 'Dün bir saat uğraştık. ' + i[2], neden: 'Geçmişteki inat: {wouldn’t} + yalın fiil.' };
      }
    ]
  });
})();
