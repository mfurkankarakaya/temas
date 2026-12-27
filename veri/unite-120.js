/* Ünite 120: by ve until (en geç; -e kadar sürekli); by the time; not until */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var HANGI = {
    gunluk: [['Please be home ', 'by', 'until', 'Eve varmak tek bir an, en geç on bir: {by}.', 'since', '{since} geçmişte bir başlangıç söyler. En geç: {by}.', ' eleven.', 'Lütfen en geç on birde evde ol.'], ['We stayed up ', 'until', 'by', 'Ayakta kalmak süren bir iş: {until}.', 'during', '{during} olay adı ister. “Üçe kadar”: {until}.', ' three.', 'Üçe kadar ayakta kaldık.'], ['Can I borrow this ', 'until', 'by', 'Ödünç sende kalacak, süren bir hâl: {until}.', 'since', '{since} geçmişte bir başlangıç söyler. “Pazara kadar”: {until}.', ' Sunday?', 'Bunu pazara kadar ödünç alabilir miyim?'], ['The cake will be ready ', 'by', 'until', 'Hazır olmak tek bir an, en geç dört: {by}.', 'since', '{since} geçmişte bir başlangıç söyler. En geç dört: {by}.', ' four o’clock.', 'Pasta en geç dörtte hazır olur.']],
    kariyer: [['Send me the file ', 'by', 'until', 'Göndermek tek bir iş, en geç cuma: {by}.', 'since', '{since} geçmişte bir başlangıç söyler. Son tarih: {by}.', ' Friday, please.', 'Dosyayı en geç cumaya kadar gönder lütfen.'], ['The office is closed ', 'until', 'by', 'Kapalı olmak süren bir hâl: {until}.', 'during', '{during} olay adı ister. “Pazartesiye kadar”: {until}.', ' Monday.', 'Ofis pazartesiye kadar kapalı.'], ['We need an answer ', 'by', 'until', 'Cevap tek bir an, en geç öğlen: {by}.', 'since', '{since} geçmişte bir başlangıç söyler. Son tarih: {by}.', ' noon.', 'En geç öğlene kadar bir cevaba ihtiyacımız var.'], ['She’s working from home ', 'until', 'by', 'Çalışmak süren bir iş: {until}.', 'since', '{since} geçmişte bir başlangıç söyler. “Çarşambaya kadar”: {until}.', ' Wednesday.', 'Çarşambaya kadar evden çalışıyor.']]
  };
  /* [cümle başı, fiil, cevap, sapma, neden, devam, TR] by the time */
  var TIME = [['By the time we ', 'arrive', ['arrived', 'got there'], 'will arrive', 'Hikâye geçmişte: {arrived}.', ', the food was cold.', 'Biz vardığımızda yemek çoktan soğumuştu.'], ['It’ll be dark by the time you ', 'get home', ['get home'], 'will get home', '{by the time} arkasında {will} gelmez: {get home}.', '.', 'Sen eve varana kadar hava kararmış olur.'], ['By the time the police came, the thief ', 'leave', ['had left', 'had gone'], 'has left', 'Polis geldiğinde çoktan bitmişti: {had left}.', '.', 'Polis gelene kadar hırsız kaçmıştı.'], ['By the time I ', 'find my glasses', ['found my glasses'], 'find my glasses', 'Hikâye geçmişte: {found}.', ', the film had finished.', 'Gözlüğümü bulana kadar film bitmişti.'], ['We’ll have eaten everything by the time she ', 'finish work', ['finishes work'], 'will finish work', '{by the time} arkasında {will} gelmez: {finishes work}.', '!', 'O işini bitirene kadar her şeyi yemiş oluruz!']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] not until, by then, until + cümle */
  var OTEKI = [['Don’t open it ', 'until', 'by', 'Beklemek süren bir hâl: {Don’t ... until}.', 'by the time', '“Ben söyleyene kadar bekle”: {until}. {by the time} “-diğinde çoktan” der.', ' I say!', 'Ben söyleyene kadar açma!'], ['I’ll be back at nine. You’ll be asleep ', 'by then', 'until then', '{until then} “o zamana kadar uyumaya devam” der. “O zamana çoktan”: {by then}.', 'by that', '“O zamana” {by then}.', '.', 'Dokuzda dönerim. O zamana uyumuş olursun.'], ['She didn’t stop crying ', 'until', 'by', '{didn’t stop ... until}: “-ene kadar durmadı”.', 'by the time', '{by the time} “-diğinde çoktan” der. “-ene kadar”: {until}.', ' we gave her a biscuit.', 'Ona bisküvi verene kadar ağlamayı kesmedi.'], ['He left an hour ago. He should be there ', 'by now', 'until now', '{until now} “şimdiye kadar oradaydı” der. “Şimdiye varmıştır”: {by now}.', 'by the time', '{by the time} arkasına cümle ister. Tek başına {by now}.', '.', 'Bir saat önce çıktı. Şimdiye oraya varmış olmalı.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 120,
    slogan: 'En geç cuma, cumaya kadar',
    kesif: {
      tur: 'sinif',
      giris: 'Türkçede “cumaya kadar” iki şey demek: işi **en geç** cuma bitir, ya da cumaya **dek sürsün**. İngilizce ikisini ayırır. Bir an mı, süren bir hâl mi?',
      soru: 'Son tarih mi, süren iş mi?',
      etiketler: [['by', 'En geç: by'], ['until', 'O zamana dek sürer: until']],
      maddeler: [
        { f: 'Bring the book back ... Friday.', tr: 'Geç kalırsan ceza var.', k: 'by', cumle: 'Bring the book back by Friday.', ipucu: 'Getirmek tek bir an.' },
        { f: 'You can keep the book ... Friday.', tr: 'Bütün hafta sende.', k: 'until', cumle: 'You can keep the book until Friday.', ipucu: 'Sende kalmak süren bir hâl.' },
        { f: 'I must finish this ... midnight.', tr: 'Gece on ikide sistem kapanıyor.', k: 'by', cumle: 'I must finish this by midnight.', ipucu: 'Bitirmek tek bir an. Son tarih var.' },
        { f: 'The shop’s open ... midnight.', tr: 'Bu saatte bile çikolata alabilirsin.', k: 'until', cumle: 'The shop’s open until midnight.', ipucu: 'Açık olmak sürüyor.' },
        { f: 'We waited ... he came.', tr: 'Üç kahve içtik, bir kitap bitirdik.', k: 'until', cumle: 'We waited until he came.', ipucu: 'Beklemek süren bir iş.' },
        { f: 'Call me ... six, or I’ll worry.', tr: 'Altıdan sonra aramak yok.', k: 'by', cumle: 'Call me by six, or I’ll worry.', ipucu: 'Aramak tek bir an, altı son saat.' }
      ],
      sonuc: '{by}: “en geç”, işin **bitmesi** ya da **olması** için son an. {until}: “o zamana kadar”, süren bir iş ya da hâl. Türkçede ikisi de “-e kadar”.'
    },
    ogren: {
      sezdir: 'Patron “Cumaya kadar” dedi. Ne demek istedi? Raporu en geç cuma mı istiyor, yoksa cumaya kadar her gün çalışmanı mı? İngilizcede bu soru sorulmaz: {Finish it by Friday}, {Work here until Friday}. Tek bir kelime seçerek sınırı ya da süreyi göstermiş olursun.',
      mantik: [
        '{by} + zaman: “en geç”. Tek seferlik, bitecek ya da olacak işler: {finish, send, arrive, be ready, pay}. {until} + zaman ya da cümle: süren hâl: {wait, stay, sleep, be open, keep}. Olumsuzda {until}: {Don’t open it until Friday}, “cumaya kadar açma”.',
        '{by the time} + cümle: “-diğinde çoktan, -ene kadar”: {By the time we arrived, the food was cold.} Gelecekte {will} yok: {by the time you get home}. {by then}: “o zamana”. {until now}: “şimdiye kadar öyleydi”, {by now}: “artık çoktan”.'
      ],
      kurulum: [
        ['Son an', 'Pay by Friday.', 'by + zaman'],
        ['Süren hâl', 'Wait until Friday.', 'until + zaman'],
        ['until + cümle', 'Wait until I come back.', 'until + geniş zaman'],
        ['by the time', 'By the time he came, we’d left.', 'by the time + cümle'],
        ['O zamana', 'I’ll be home by then.', 'by then / until then']
      ],
      kullanim: [
        { ad: 'Son tarih', ac: '“En geç” demek: Daha erken olabilir, geç olamaz.', gunluk: [['We have to be there by six.', 'En geç altıda orada olmalıyız.']], kariyer: [['Please reply by the end of the day.', 'Lütfen gün sonuna kadar cevap verin.']] },
        { ad: 'Ne zamana kadar sürüyor?', ac: 'Açık, kapalı, bekliyor, kalıyor.', gunluk: [['The museum’s open until eight.', 'Müze sekize kadar açık.']], kariyer: [['I’m in a meeting until three.', 'Üçe kadar toplantıdayım.']] },
        { ad: '-ene kadar yapma', ac: '{Don’t ... until ...}.', gunluk: [['Don’t eat until everybody’s here.', 'Herkes gelene kadar yeme.']], kariyer: [['Don’t send it until I’ve read it.', 'Ben okuyana kadar gönderme.']] },
        { ad: '-diğinde çoktan', ac: 'Sen vardığında öbür iş çoktan bitmişti: {by the time} + cümle.', gunluk: [['By the time I woke up, it was noon.', 'Uyandığımda öğlen olmuştu.']], kariyer: [['The job will be finished by the time you’re back.', 'Sen dönene kadar iş bitmiş olur.']] },
        { ad: 'Şimdi', ac: '{by now} ile {until now}.', gunluk: [['They should be home by now.', 'Şimdiye evde olmalılar.']], kariyer: [['Until now, nobody has complained.', 'Şimdiye kadar kimse şikâyet etmedi.']] }
      ],
      yazim: [
        ['until / till', 'Aynı kelime. till konuşma dilinde ve kısa: wait till Monday. Tek l ile until!'],
        ['by the time', 'Üç kelime ve cümle ister: by the time you read this.']
      ],
      tuzaklar: [
        { yanlis: 'Finish it until Friday.', dogru: 'Finish it by Friday.', neden: '“Cumaya kadar bitir”deki “kadar” {until} çağırır. Ama bitirmek bir an: son tarih {by}.' },
        { yanlis: 'I’ll wait by six.', dogru: 'I’ll wait until six.', neden: 'Beklemek süren bir iş. {by}, altıdan önce bir anda olup bitecek işler içindir: {I’ll finish by six}.' },
        { yanlis: 'By the time you’ll arrive, we’ll be gone.', dogru: 'By the time you arrive, we’ll be gone.', neden: 'Gelecek ana cümlede kalır. {by the time} arkasında geniş zaman, {when, if} gibi.' },
        { yanlis: 'Wait until I will call.', dogru: 'Wait until I call.', neden: '“Arayana kadar”: {until} arkasında {will} yok, geniş zaman var.' },
        { yanlis: 'I’m here until 2019.', dogru: 'I’ve been here since 2019.', neden: '“2019’dan beri” geçmişteki başlangıç: {since}. {until} bitişi söyler.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'We’ve got to be there by seven.', durum: 'Düğün daveti elinizde, Mina saçını kuruturken sesleniyor. Ne dedi?', secenekTr: true,
        secenek: ['En geç yedide orada olmalıyız.', ['Yediye kadar orada kalmalıyız.', 'Kalmak süren bir iş: {until} olurdu. {by}: en geç.'], ['Yediden sonra orada olmalıyız.', 'Sonra {after} olurdu. {by seven}: yedide ya da önce.']],
        tr: 'En geç yedide orada olmalıyız.', neden: '{by} + saat: “en geç”. Yetişmek bir an.', ipucu: ['{by} bir bitiş çizgisi çizer.', 'Mina neden acele ediyor?'] },
      { id: 'n2', tur: 'sec', durum: 'Kütüphaneci kitabı damgaladı. Tarihe bakıp gözlüğünü indirdi.', cumle: 'You have to bring it back ___ the 14th.',
        secenek: ['by', ['until', 'Geri getirmek tek bir an, en geç 14: {by}. {until} süren hâller için.'], ['since', '{since} geçmişte bir başlangıç söyler. Son tarih: {by}.']],
        tr: 'En geç ayın 14’ünde geri getirmelisin.', neden: 'Getirmek tek bir an ve bir son tarihi var: {by the 14th}.', ipucu: ['Getirmek kaç kere, ne kadar sürer?', '“En geç” için iki harfli kelime.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'until', fiil: 'until / midnight', durum: 'Komşu bütün gece davul çaldı. Sabah asansörde yüzleştiniz.', cumle: 'You played the drums ___!', cevap: ['until midnight', 'till midnight'],
        tani: { 'by midnight': 'Çalmak süren bir iş: {until midnight}.', 'to midnight': '“Gece yarısına kadar”: {until midnight}.', 'untill midnight': 'Tek {l}: {until}.', 'since midnight': '{since} başlangıç söyler: {until midnight}.' },
        tr: 'Gece yarısına kadar davul çaldın!', neden: 'Süren iş + bitiş anı: {until}. {till} de olur.', ipucu: ['Çalmak süren bir iş mi, tek bir an mı?', 'Yazılışı: sonunda tek {l}.'] },
      { id: 'n4', tur: 'diz', durum: 'Ali gözlerini kapadı, elini uzattı. Hediyeyi arkanda saklıyorsun.', tr: 'Ben söyleyene kadar açma!', parca: ['Don’t open', 'your eyes', 'until', 'I say!'], sahte: ['by', 'I’ll say!'],
        neden: '{Don’t ... until} + geniş zaman: “-ene kadar yapma”.', ipucu: ['Gözlerin kapalı kalması süren bir hâl.', '{will} bu kalıba girmez.'] },
      { id: 'n5', tur: 'sec', durum: 'Pastaneci kutuya bakıyor, sen saatine.', cumle: 'I need it ___ five. The party starts at half past.',
        secenek: ['by', ['until', '{until five} dersen beşte pastayı geri vermen gerekir! En geç beş: {by}.'], ['since', '{since} geçmişte bir başlangıç söyler. Son an: {by}.']],
        tr: 'En geç beşte almam lazım. Parti beş buçukta başlıyor.', neden: 'Pastayı teslim almanın son anı beş: {by five}.', ipucu: ['Partiden sonra geri mi vereceksin?', 'Bir bitiş çizgisi arıyorsun.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'come', fiil: 'until / you / come', durum: 'Bebek uyumuyor. Annesi eczaneye koşuyor, sen kapıdasın.', cumle: 'Don’t worry. I’ll stay here ___ back.', cevap: ['until you come', 'till you come', 'until you get'],
        tani: { 'until you will come': '{until} arkasında {will} gelmez: {until you come}.', 'by you come': 'Kalmak süren bir iş: {until you come}.', 'until you came': 'Daha dönmedi: {until you come}.', 'by the time you come': 'Kalmak süren bir iş: {until you come}.' },
        tr: 'Merak etme. Sen dönene kadar burada kalırım.', neden: '{until} + geniş zaman: “sen dönene kadar”.', ipucu: ['“Dön-ene kadar”: süren iş, {will} yok.', 'Üç kelime: köprü, özne, fiil.'] },
      { id: 'n7', tur: 'sec', durum: 'Sam fırına girdi. Tezgâh boş, zil çaldı.', cumle: '___ we got there, there was only one roll left.',
        secenek: ['By the time', ['By', '{By} zaman ister: {by nine}. Arkada cümle var: {By the time}.'], ['During', '{During} isim ister. Arkada cümle var: {By the time}.']],
        tr: 'Biz vardığımızda yalnızca bir simit kalmıştı.', neden: '{by the time} + cümle: “-diğinde çoktan”.', ipucu: ['{we got there}: özne ve fiil. Tek kelime yetmez.', '“Biz varana kadar iş işten geçmişti.”'] },
      { id: 'n8', tur: 'diz', durum: 'Annen telefonda, akşam yemeğini soruyor. Trafik felç.', tr: 'Beni bekleme. En geç sekizde orada olurum.', parca: ['Don’t', 'wait for me.', 'I’ll be', 'there by eight.'], sahte: ['there until eight.', 'there since eight.'],
        neden: 'Varmak bir an: {by eight}. {until eight} dersen sekizde çıkarsın!', ipucu: ['Varacaksın, kalmayacaksın.', '“En geç sekiz.”'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'time', fiil: 'by / time / I / wake', durum: 'Nora cumartesi gününü anlatıyor. Alarm kurmamış.', diyalog: [['Sam', 'Did you see the sunrise?'], ['Nora', '___ up, it was lunchtime!']], cevap: ['By the time I woke'],
        tani: { 'by the time i wake': 'Hikâye geçmişte: {By the time I woke}.', 'until i woke': '“Çoktan öğle olmuştu”: {By the time I woke}.', 'by i woke': '{By} zaman ister. Cümle için {By the time}.', 'by the time i waked': 'Düzensiz fiil: {woke}.' },
        tr: 'Ben uyandığımda öğle olmuştu!', neden: '{By the time} + geçmiş: “-diğinde çoktan”.', ipucu: ['“-diğinde çoktan”: üç kelimelik kalıp, sonra {wake} kelimesinin geçmişi.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki öğrenci aynı ödevi konuşuyor.', diyalog: [['Ali', 'We have to do it by Monday.'], ['Nora', 'We have to do it until Monday.']],
        secenek: ['Ali’ye göre en geç pazartesi bitmeli, Nora’ya göre pazartesiye kadar sürekli yapacaklar.', ['Nora’ya göre en geç pazartesi bitmeli, Ali’ye göre pazartesiye kadar sürekli yapacaklar.', '{by Monday}: en geç pazartesi. Bunu söyleyen Ali.'], ['İkisi de ödevin pazartesi verileceğini söylüyor.', 'Verilme gününden söz eden yok. Biri son tarihi, öbürü süreyi söylüyor.']],
        tr: 'Ali: En geç pazartesiye kadar yapmalıyız. Nora: Pazartesiye kadar yapıp durmalıyız.', neden: 'Türkçede ikisi de “pazartesiye kadar”. İngilizcede tek kelime her şeyi değiştirir.', ipucu: ['Hangisi pazar günü biterse rahatlar?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'then', fiil: 'by / then', durum: 'Deniz sınav gününü soruyor. İki ay var, sen her gün çalışıyorsun.', diyalog: [['Deniz', 'The exam’s in June. Are you ready?'], ['Sen', 'Not yet, but I will be ___.']], cevap: ['by then'],
        tani: { 'until then': '“O zamana kadar” süren hâl için. Hazır olmak bir an: {by then}.', 'by that': 'Kalıp {by then}.', 'by the time': 'Arkasına cümle ister. Tek başına {by then}.', 'by june': 'Anlamı doğru. Burada {then} ile: {by then}.' },
        tr: 'Daha değil, ama o zamana hazır olurum.', neden: '{by then}: “o zamana, o zamana kadar”.', ipucu: ['“O zamana”: iki kelime, ikincisi {then}.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ile hafta sonu gezisini planlıyorsunuz. Tren sabah dokuzda. Kim neyi ne zamana kadar yapacak, kim ne zamana kadar bekleyecek?', diyalog: [['Nora', 'We must leave the house by eight!'], ['Sen', '...']],
        olcut: ['Bir {by} + zaman.', 'Bir {until} + zaman ya da cümle.', 'Bir {by the time} ya da {by then}.'], ornek: 'Then I’ll be up by seven. By then you should be ready, too. I’ll make sandwiches while you shower. Don’t lock the door until I’ve found my keys. By the time we get to the station, there’ll be a queue. Can you buy the tickets online tonight? We’re staying until Sunday, right? My mum needs the car by Monday morning.' },
      { id: 'o5', tur: 'sec', durum: 'Kapının önü. Koli elinde, nakliyeci terli.', diyalog: [['Nakliyeci', 'I can wait in the van ___ you’re ready.'], ['Mina', 'Ten minutes, I promise!']],
        secenek: ['until', ['by', 'Beklemek süren bir iş, arkada da cümle var: {until}.'], ['by the time', '{by the time} “-diğinde çoktan” der. “Siz hazır olana kadar”: {until}.']],
        tr: 'Siz hazır olana kadar kamyonette bekleyebilirim.', neden: 'Bekleme iş bitene dek sürecek. Süren iş {until} ister, {by} “en geç” demek olurdu.', ipucu: ['Beklemek ne kadar sürecek: bir an mı, bir süre mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'finish', fiil: 'finish / by / Friday', durum: 'Usta banyoyu üç haftadır yapıyor. Duş hâlâ mutfakta.', diyalog: [['Usta', 'It’s nearly done!'], ['Sen', 'You said that last week. Please ___!']], cevap: ['finish it by Friday'],
        tani: { 'finish it until friday': 'Bitirmek bir an: {by Friday}.', 'finish by friday': 'Neyi? {finish it by Friday}.', 'finish it at friday': 'En geç cuma: {by Friday}.', 'finish it for friday': 'Buna da rastlarsın. Son tarih için {by Friday}.' },
        tr: 'Lütfen en geç cumaya bitirin!', neden: 'Son tarih: {by Friday}. Bitirmek bir an.', ipucu: ['“En geç cuma.” Neyi bitirecek: {it} araya girer.'] },
      { id: 'o7', tur: 'diz', durum: 'Sam yola çıkarken Kerem mesaj attı: “Ne zaman gelirsin?”', tr: 'Sen filmi bitirene kadar orada olurum.', parca: ['I’ll be there', 'by the time', 'you finish', 'the film.'], sahte: ['until', 'you’ll finish'], alternatif: ['By the time you finish the film, I’ll be there.'],
        neden: 'Varmak bir an, arkada cümle: {by the time} + geniş zaman.', ipucu: ['Varmak bir an. Arkada cümle var: tek kelime yetmez.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Sindirella modern dünyada: araba gece yarısı balkabağına dönüşecek, ama trafik var. Hikâyeyi kendi saatleriyle anlat.',
        olcut: ['En az iki {by} + zaman.', 'En az iki {until}.', 'Bir {by the time} + cümle.'], ornek: '“You must be home by midnight,” said her godmother. “The app won’t work after that.” Ella danced until eleven thirty. By the time she found her coat, half of the guests were asleep. The taxi waited until twenty to twelve, but there was a football match in the city. “I can’t get home by twelve!” she cried. The prince ran after her until his shoes broke. At midnight she was sitting on a pumpkin in the middle of the road. He sat next to her. They stayed there until morning, and by then they’d ordered pizza.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Partiye gelecek arkadaşlarına bir mesaj yaz: kim ne zamana kadar ne getirecek, kim ne zamana kadar kalabilir?', kariyer: 'Ekibine proje takvimini yaz: kim neyi hangi tarihe bitirecek, ne zamana kadar bekleyeceğiz?',
        olcut: ['İki {by} + tarih.', 'Bir {until} + zaman ya da cümle.', 'Bir {by then} ya da {by the time}.'], ornek: 'Hi team, here’s the plan. Please send me your numbers by Tuesday. Ece needs the photos by Thursday at noon. Don’t show anything to the client until I’ve checked it. We’ll keep the old website until the end of the month. By then the new one will be ready. By the time the boss comes back from holiday, we’ll have finished. If we haven’t, I’ll be on holiday until she calms down.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir kaplumbağa ile bir sinek son teslim tarihi konuşuyor. Bir kitabı birlikte yazıyorlar.',
        olcut: ['Kaplumbağa ve sinek en az bir {by}, bir {until} söylüyor.', 'Bir {by the time}.', 'Sonunda kitap ne oldu?'], ornek: 'Fly: We must finish by five o’clock! Tortoise: By the time you say “five”, I’ll have written a word. Fly: I can’t wait until tomorrow. I only live for a day! Tortoise: Then write the first chapter. I’ll work until the end. Fly: Will it be ready by then? Tortoise: By then you’ll be a legend. The fly wrote until sunset. The tortoise finished the book in 2041. The first chapter’s the best one.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Etiketlerde {use by}, kapılarda {Open until 10}, e-postada {by the end of the week} yazar. Üç örnek bul ya da hatırla. Son an mı, süren hâl mi?',
        olcut: ['Gerçek örnekler yakaladım.', '{by} ile {until} seçiminin nedenini söyledim.', 'Kendi etiketimi yazdım.'], ornek: 'On some cheese I read: Use by 3 May. That’s the last day. A shop says: Open until 10. It stays open. An email told me: Please answer by the end of the week. It means Friday at the latest. My own label for my birthday cake is: Look at it until eight. Eat it by nine.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’ll pay you back ___ the end of the month. I promise.', secenek: ['by', ['until', 'Ödemek tek bir an: en geç ay sonu, {by}.'], ['since', '{since} geçmişte bir başlangıç söyler. Son tarih: {by}.']], tr: 'En geç ay sonunda sana geri öderim. Söz.', neden: 'Son tarih: {by the end of the month}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'until', fiil: 'until / it / stop', cumle: 'Let’s stay in the cafe ___ raining.', cevap: ['until it stops', 'till it stops', 'until it has stopped'], tani: { 'until it will stop': '{until} arkasında {will} gelmez: {until it stops}.', 'by it stops': 'Kalmak süren bir iş: {until it stops}.', 'until it stop': '{it} ile {-s}: {until it stops}.', 'until it stopped': 'Yağmur hâlâ yağıyor: {until it stops}.' }, tr: 'Yağmur dinene kadar kafede kalalım.', neden: '{until} + geniş zaman: “dinene kadar”.' },
      { id: 'h3', tur: 'sec', cumle: 'It’s midnight. The children must be asleep ___.', secenek: ['by now', ['until now', '{until now} “şimdiye kadar uyudular, artık değil” der. “Çoktan”: {by now}.'], ['by the time', '{by the time} arkasına cümle ister. “Şimdiye”: {by now}.']], tr: 'Gece yarısı oldu. Çocuklar çoktan uyumuştur.', neden: '{by now}: “şimdiye, artık çoktan”.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'until', fiil: 'until / Monday', cumle: 'We’re on holiday ___, so don’t call us.', cevap: ['until Monday', 'till Monday'], tani: { 'by monday': 'Tatilde olmak süren bir hâl: {until Monday}.', 'to monday': '“Pazartesiye kadar”: {until Monday}.', 'since monday': '{since} başlangıç söyler: {until Monday}.' }, tr: 'Pazartesiye kadar tatildeyiz, bizi arama.', neden: 'Süren hâl: {until Monday}.' },
      { id: 'h5', tur: 'sec', cumle: 'You’ll have forgotten my name ___ we meet again!', secenek: ['by the time', ['by', '{by} zaman ister. Arkada cümle var: {by the time}.'], ['until', '“Çoktan unutmuş olursun”: {by the time}. {until} süren hâl ister.']], tr: 'Tekrar karşılaşana kadar adımı unutmuş olursun!', neden: '{will have} + {by the time} + geniş zaman.' },
      { id: 'h6', tur: 'diz', tr: 'Saat dokuza kadar uyudum.', parca: ['I slept', 'until', 'nine', 'o’clock.'], sahte: ['by', 'since'], neden: 'Uyumak süren bir iş, dokuz da bittiği an: {until nine}.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'by' ? 'Tek bir an, son sınır: {by}, “en geç”.' : 'Süren hâl: {until}.' };
      },
      function () {
        var o = R.sec(TIME), t = {};
        t[o[3]] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0] + '___' + o[5], cevap: o[2].slice(), tr: o[6], neden: '{by the time} + geniş zaman (gelecek) ya da geçmiş (hikâye). {will} gelmez.' };
      },
      function () {
        var o = R.sec(OTEKI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{not ... until}, {by then}, {by now}, {by the time}: sınır mı, süre mi?' };
      }
    ]
  });
})();
