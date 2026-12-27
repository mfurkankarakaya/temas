/* Ünite 7: Present perfect 1. Yeni olan ve sonucu şu anda görülen işler; just, already, yet; gone ve been */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  function kur() {
    var k = R.sec(O.kisiler), e = O.eylem(), hv = k.uc ? 'has' : 'have';
    return { k: k, e: e, hv: hv, ters: hv === 'has' ? 'have' : 'has', v2: T.dil.v2(e.f), v3: T.dil.v3(e.f), ing: T.dil.ing(e.f) };
  }
  function kisi(x) { return x.k.k ? '' : x.k.tr + ' '; }

  T.unite({
    no: 7,
    slogan: 'Geçmişte oldu, sonucu burada',
    kesif: {
      tur: 'esle',
      giris: 'Solda şu an gördüğün izler var. Bir ize dokun, sonra onu açıklayan cümleyi seç.',
      ciftler: [
        ['Ayağın alçıda, güçlükle yürüyorsun.', 'I’ve broken my leg.', '✓ Kırılma geçmişte kaldı, alçı şu an ayağında.'],
        ['Duvar ıslak, “dokunma” yazıyor.', 'They’ve painted the wall.', '✓ Boya işi bitti, ıslaklığı hâlâ duruyor.'],
        ['Kerem’in masası boş, montu askıda değil.', 'Kerem has gone home.', '✓ Gitti ve şu an burada değil.'],
        ['Mutfaktan güzel kokular geliyor, sofra hazır.', 'Mina has made dinner.', '✓ Yemek yapıldı, şimdi sofrada.']
      ],
      sonuc: 'Dört cümle de geçmişte olan bir işi anlattı ama hiçbiri “ne zaman?” demedi. {have/has} + üçüncü biçim, geçmişteki işi **şu anki sonucuna** bağladı.'
    },
    ogren: {
      sezdir: 'Arkadaşın kapıda, kolu alçıda: {I’ve broken my arm!} Ne zaman kırıldığını söylemedi. Söylemek istediği şu: kolum **şu an** kırık.',
      mantik: [
        'Adı {present perfect}: {have/has} + fiilin üçüncü biçimi. Geçmişte olan bir işi şu anki sonucuna bağlar. Yeni haber verirken en sık bu yapı duyulur.',
        'Türkçede tek bir karşılığı yok: “Kırdım” da “kırmışım” da denebilir. Bu yüzden eke değil, şu soruya bak: **Bu olayın sonucu şu anda burada mı?**'
      ],
      kurulum: [
        ['Olumlu', 'I have finished. / She has finished.', 'Kısası: I’ve, she’s (= she has)'],
        ['Olumsuz', 'I haven’t finished. / She hasn’t finished.', 'have/has + not'],
        ['Soru', 'Have you finished? / Has she finished?', 'have/has öznenin önünde']
      ],
      kullanim: [
        { ad: 'Yeni haber', ac: 'Karşındakinin henüz bilmediği bir şey.', gunluk: [['Guess what! We’ve found a new flat.', 'Bil bakalım ne oldu! Yeni bir daire bulduk.']], kariyer: [['Good news. They’ve accepted our offer.', 'İyi haber. Teklifimizi kabul ettiler.']] },
        { ad: 'Sonucu şu an görülen iş', ac: 'Olay geçmişte, etkisi burada.', gunluk: [['I can’t read this. I’ve lost my glasses.', 'Bunu okuyamıyorum. Gözlüğümü kaybettim.'], ['The cat has eaten your sandwich!', 'Kedi sandviçini yemiş!']], kariyer: [['The printer is working again. Sam has repaired it.', 'Yazıcı yeniden çalışıyor. Sam onardı.'], ['I can’t open the file. Someone has changed the password.', 'Dosyayı açamıyorum. Biri şifreyi değiştirmiş.']] },
        { ad: 'just, already, yet', ac: '{just}: az önce. {already}: beklenenden önce, çoktan. {yet}: şu ana kadar; soruda ve olumsuzda, cümlenin sonunda.', gunluk: [['The rain has just stopped.', 'Yağmur az önce dindi.'], ['Have you fed the cat yet?', 'Kediyi besledin mi?']], kariyer: [['I’ve already sent the email.', 'E-postayı çoktan gönderdim.'], ['They haven’t replied yet.', 'Henüz yanıt vermediler.']] },
        { ad: 'gone to ve been to', ac: '{gone to}: gitti, şu an orada ya da yolda. {been to}: gitti ve döndü.', gunluk: [['Ece has gone to the market. She’ll be back soon.', 'Ece pazara gitti. Birazdan döner.'], ['I’ve been to the market. Look at these peaches!', 'Pazara gidip geldim. Şu şeftalilere bak!']], kariyer: [['The manager has gone to Ankara. She’s back on Friday.', 'Müdür Ankara’ya gitti. Cuma günü burada.']] },
        { ad: 'Past simple da olur mu?', ac: 'Bu sayfadaki pek çok cümlede past simple da duyarsın; Amerikan İngilizcesinde daha sık. Ama **bitmiş bir zaman** söylüyorsan tek seçenek past simple olur.', gunluk: [['I’ve just had lunch. / I just had lunch.', 'Öğle yemeğini yeni yedim. (İkisi de olur.)'], ['I lost my glasses yesterday.', 'Gözlüğümü dün kaybettim. (yesterday: yalnızca past simple)']], kariyer: [['We finished the project last week.', 'Projeyi geçen hafta bitirdik. (last week: yalnızca past simple)']] }
      ],
      yazim: [
        ['finish – finished – finished, stop – stopped – stopped', 'Düzenli fiillerde ikinci ve üçüncü biçim aynı.'],
        ['buy – bought – bought, make – made – made', 'Kural dışı ama son ikisi aynı.'],
        ['go – went – gone, see – saw – seen, write – wrote – written', 'Üçü de farklı. En çok bunlar karışır.'],
        ['put – put – put, cut – cut – cut', 'Üçü de aynı.']
      ],
      tuzaklar: [
        { yanlis: 'I have finished it yesterday.', dogru: 'I finished it yesterday.', neden: '{yesterday} kapısı kapanmış bir zaman. {have} ise olayı şu ana bağlar. İkisi aynı cümlede çatışır.' },
        { yanlis: 'She has went home.', dogru: 'She has gone home.', neden: '{have/has} yanında ikinci biçim değil, üçüncü biçim gelir: {go, went, gone}.' },
        { yanlis: 'I am finished my homework.', dogru: 'I have finished my homework.', neden: '“Bitirdim” derken yardımcı fiil olarak {am} akla gelir. Bu yapının yardımcı fiili {have/has}’tir.' },
        { yanlis: 'Did you have eaten yet?', dogru: 'Have you eaten yet?', neden: 'Bir cümleye tek soru kurucu yeter. Burada soruyu {have} kurar, {did} gerekmez.' },
        { yanlis: 'I haven’t finish yet.', dogru: 'I haven’t finished yet.', neden: '{don’t} yanında fiil yalındır, {haven’t} yanında ise üçüncü biçimde kalır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Ece has gone to the shop.', durum: 'Kapıyı ev arkadaşı açıyor ve bunu söylüyor. Ne anladın?', secenekTr: true,
        secenek: ['Ece şu an evde değil.', ['Ece dükkâna gidip dönmüş.', 'Dönmüş olsaydı {Ece has been to the shop} derdi.'], ['Ece her gün dükkâna gider.', 'Bu bir düzen olurdu: {Ece goes to the shop every day.}']],
        tr: 'Ece dükkâna gitti.', neden: '{has gone to}: gitti ve şu an orada ya da yolda.', ipucu: ['Gitmesinin şu anki sonucu ne?', '{gone}: henüz dönmedi.'] },
      { id: 'n2', tur: 'diz', durum: 'Artık boşsun, arkadaşına haber veriyorsun.', tr: 'Ödevimi bitirdim.', parca: ['I', 'have', 'finished', 'my homework.'], sahte: ['am'],
        neden: 'Bitti ve şu an boşsun. Yardımcı fiil {have}, ardından üçüncü biçim.', ipucu: ['Bu yapının yardımcı fiili {am} değil.', '{have} + üçüncü biçim: {finished}.'] },
      { id: 'n3', tur: 'sec', durum: 'Telefon elinden düştü. Ekranı boydan boya çatlak.', cumle: 'Oh no! I ___ my phone.',
        secenek: ['have broken', ['have broke', '{broke} ikinci biçim. {have} yanında üçüncü biçim gelir: {broken}.'], ['has broken', '{has}, {he/she/it} içindir. {I} ile {have} gelir.']],
        tr: 'Olamaz! Telefonumu kırdım.', neden: 'Kırılma az önce oldu, çatlak ekran elinde: {have broken}.', ipucu: ['{I} ile {have} mi, {has} mi?', '{break, broke, ...}: üçüncüsü hangisi?'] },
      { id: 'n4', tur: 'yaz', zaman: 'perfect', kok: 'forget', fiil: 'have / forget', durum: 'Biri sana bir film önermişti. Adı bir türlü aklına gelmiyor.', cumle: 'Nora recommended a film, but I ___ the title.', cevap: ['have forgotten'],
        tr: 'Nora bir film önerdi ama adını unuttum.', neden: 'Unuttun ve şu an hatırlamıyorsun. {forget, forgot, forgotten}.', ipucu: ['{I} ile {have}.', 'Üçüncü biçim {-en} ile biter: {forgott..}'] },
      { id: 'n5', tur: 'sec', durum: 'Salona geç kaldığını sanan arkadaşını rahatlatıyorsun.', cumle: 'Don’t worry. The film hasn’t started ___.',
        secenek: ['yet', ['just', '{just}, “az önce” demek ve {has} ile fiilin arasına girer: {has just started}.'], ['ago', '{ago} geriye doğru süre ister ve past simple ile gelir: {ten minutes ago}.']],
        tr: 'Merak etme. Film henüz başlamadı.', neden: '{yet} olumsuz cümlenin sonunda “henüz” anlamı verir.', ipucu: ['Cümle olumsuz ve boşluk sonda.', '“Henüz” hangisi?'] },
      { id: 'n6', tur: 'diz', durum: 'Arkadaşın rapordan söz etti, merak ettin.', tr: 'Raporu gönderdin mi?', parca: ['Have', 'you', 'sent', 'the report', 'yet?'], sahte: ['Are'],
        neden: 'Soruda {have} öznenin önüne geçer. {yet} sona gelir.', ipucu: ['Soruyu kuran yardımcı fiil başta.', '{have} yanında üçüncü biçim: {send, sent, sent}.'] },
      { id: 'n7', tur: 'yaz', zaman: 'perfect', kok: 'buy', fiil: 'buy', durum: 'Markete girmek üzere olan arkadaşını durduruyorsun.', cumle: 'Don’t buy any bread. Kerem has already ___ some.', cevap: ['bought'],
        tr: 'Ekmek alma. Kerem çoktan aldı.', neden: 'Ekmek alındı, sonucu evde duruyor. {has} yanında fiil üçüncü biçime geçer: {buy, bought, bought}.', ipucu: ['{has} zaten cümlede. Yalnızca fiilin üçüncü biçimi eksik.', '{buy} fiilinde ikinci ve üçüncü biçim aynı.'] },
      { id: 'n8', tur: 'sec', durum: 'Nora döndü, çantasından makarna ve hediyeler çıkarıyor.', cumle: 'Nora is back! She ___ to Italy.',
        secenek: ['has been', ['has gone', '{has gone} dersen Nora hâlâ İtalya’da ya da yolda demek olur. Oysa karşında.'], ['have been', '{She} ile {have} değil {has} gelir.']],
        tr: 'Nora döndü! İtalya’ya gidip geldi.', neden: 'Nora artık burada, yani gitti ve döndü. Hâlâ İtalya’da olsaydı {has gone} derdin.', ipucu: ['Nora şu an nerede?', 'Gidip dönen için {gone} mu, {been} mi?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'perfect', kok: 'see', fiil: 'have / see', durum: 'Sam seni sinemaya çağırıyor ama o filmi biliyorsun.', diyalog: [['Sam', 'Do you want to watch the new space film tonight?'], ['Sen', 'No, thanks. I ___ it.'], ['Sam', 'OK. Let’s choose another one.']], cevap: ['have seen', 'have already seen'],
        tr: 'Hayır, teşekkürler. Onu izledim.', neden: 'Filmi izledin, sonucu şimdi önemli: yeniden izlemek istemiyorsun. {see, saw, seen}.', ipucu: ['{I} ile {have}. {see} fiilinin üçüncü biçimi {saw} değil.'] },
      { id: 'o2', tur: 'yaz', zaman: 'perfect', kok: 'see', fiil: 'you / have / see', durum: 'Gözlüğünü arıyorsun. Ece gülümsüyor.', diyalog: [['Sen', 'Where are my glasses? ___ them?'], ['Ece', 'Yes. They’re on your head!']], cevap: ['Have you seen'],
        tr: 'Gözlüğüm nerede? Gördün mü?', neden: 'Şu anki yerini soruyorsun: {have} + özne + üçüncü biçim.', ipucu: ['Soruda {have} öznenin önüne geçer.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem bir mesaj yazdı, göndermeden önce sana gösteriyor.', diyalog: [['Kerem', '{I have lost my phone yesterday} yazdım. Olmuş mu?', 'tr'], ['Mina', 'Bence {yesterday} ile {have lost} yan yana durmuyor.', 'tr']],
        secenek: ['Mina haklı. Zaman söyleyecekse {I lost my phone yesterday}, söylemeyecekse {I’ve lost my phone}.', ['Kerem haklı. Telefon hâlâ kayıpsa {have lost} her durumda kullanılır.', 'Telefonun kayıp olması {have lost} için iyi bir neden. Ama {yesterday} eklenince olay kapanmış bir zamana bağlanır.'], ['İkisi de değil. {I was lost my phone yesterday} olmalı.', '{was} burada fazla. Geçmişi {lost} tek başına taşır.']],
        tr: 'Telefonumu kaybettim.', neden: 'Present perfect ile {yesterday, last week, ago} gibi bitmiş zamanlar birlikte kullanılmaz.', ipucu: ['{yesterday} kapısı kapanmış bir zaman mı?'] },
      { id: 'o4', tur: 'uret', enAz: 3, durum: 'Nora sevinçli. Haberine karşılık ver ve sen de iki yeni haber anlat: biri iyi, biri biraz can sıkıcı olsun.', diyalog: [['Nora', 'I’ve finished all my exams!'], ['Sen', '...']],
        olcut: ['Haberlerimde {have/has} + üçüncü biçim var.', 'Bitmiş bir zaman söylediğim yerde past simple kullandım.', 'Nora’nın haberine tepki verdim.'], ornek: 'That’s great! We’ve found a house by the sea. But I’ve broken my favourite cup. It fell off the table this morning.' },
      { id: 'o5', tur: 'sec', durum: 'Toplantıdan önce müdürün raporu istiyor.', diyalog: [['Müdür', 'Can I see the report?'], ['Sen', 'I ___ it, but I haven’t printed it yet.']],
        secenek: ['have written', ['have wrote', '{wrote} ikinci biçim. {have} yanında {written} gelir.'], ['am written', 'Bu yapının yardımcı fiili {have}. {am} burada kullanılmaz.']],
        tr: 'Yazdım ama henüz çıktısını almadım.', neden: 'Rapor hazır, sonucu elinde. {have} üçüncü biçim ister: {write, wrote, written}.', ipucu: ['İkinci yarıdaki {haven’t printed} hangi yapıda?'] },
      { id: 'o6', tur: 'yaz', zaman: 'perfect', kok: 'go', fiil: 'have / go', durum: 'Ece Kerem’i soruyor. Kerem az önce montunu alıp çıktı.', diyalog: [['Ece', 'Is Kerem at his desk?'], ['Sen', 'No, he ___ home.'], ['Ece', 'OK, I’ll call him.']], cevap: ['has gone', 'has just gone', 'has already gone'],
        tr: 'Hayır, eve gitti.', neden: 'Gitti ve şu an burada değil: {has gone}.', ipucu: ['{he} ile {have} mi, {has} mi? {go} fiilinin üçüncü biçimi {went} değil.'] },
      { id: 'o7', tur: 'diz', durum: 'Arkadaşın telefonda önemli bir haber verdi, eve koşup anlatıyorsun.', tr: 'Haberi az önce duydum!', parca: ['I', 'have', 'just', 'heard', 'the news!'], sahte: ['hear'],
        neden: '{just}, {have} ile fiilin arasına girer. {hear, heard, heard}.', ipucu: ['{just} nerede durur: {have}’den önce mi, sonra mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 4, durum: 'Bugün için aklında olan işleri düşün. Hangilerini çoktan yaptın, hangilerini henüz yapmadın? Önce sesli say, sonra yaz.',
        olcut: ['{already} ile en az iki cümle kurdum.', '{yet} olumsuz cümlemin sonunda.', 'Üçüncü biçimlerimi kontrol ettim.'], ornek: 'I’ve already washed the dishes. I’ve already called my mother. I haven’t bought the tickets yet. I haven’t answered Sam’s message yet.' },
      { id: 'z2', tur: 'uret', enAz: 4, gunluk: 'Evden bir hafta uzak kalan birine telefonda evdeki yenilikleri anlat: neler değişti, neler henüz yapılmadı?', kariyer: 'İzinden dönen iş arkadaşına durumu özetle: neler tamamlandı, neler henüz bitmedi, kim nereye gitti?',
        olcut: ['Hepsinin sonucu şu an görülebiliyor.', '{gone} veya {been} kullandım ve farkını düşündüm.', 'Zaman verdiğim cümlede past simple’a geçtim.'], ornek: 'We’ve painted the kitchen, and it looks bigger. The cat has had three kittens! Dad hasn’t repaired the door yet. Deniz has gone to Bursa for a week.' },
      { id: 'z3', tur: 'uret', enAz: 3, durum: 'İz sürücü ol. Bulunduğun yerde üç iz bul: boş bir fincan, açık bir pencere, yeri değişmiş bir eşya... Her iz için ne olduğunu söyle.',
        olcut: ['Her cümle şu an görebildiğim bir sonuca dayanıyor.', 'En az birinin öznesi {someone} veya bir kişi adı.', 'Cümlelerimi sesli okudum.'], ornek: 'My cup is empty. I’ve drunk all my tea. The window is open. Someone has opened it. My keys aren’t here. I’ve left them in the car.' },
      { id: 'z4', tur: 'uret', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Telefon, oyun veya uygulama bildirimlerinde {You’ve ...} ya da {... has ...} ile başlayan iki ifade bul. {have been saved} gibi edilgen olanlara da rastlayabilirsin; onları Ünite 43’te açacağız.',
        olcut: ['İki gerçek bildirim buldum.', 'Şu anki sonucunu söyledim.', 'Birini kendi günüme uyarladım.'], ornek: 'You’ve reached your goal! It means my walk is enough for today. I’ve reached my goal at work, too: my desk is clean.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Where’s the cheese? ___ all of it?', secenek: ['Have you eaten', ['Have you ate', '{ate} ikinci biçim. {have} yanında {eaten} gelir.'], ['Has you eaten', '{you} ile {has} değil {have} gelir.'], ['Are you eaten', 'Bu yapının yardımcı fiili {have}.']], tr: 'Peynir nerede? Hepsini yedin mi?', neden: 'Peynir şu an yok. Sonucu bugünde olan bir iş soruluyor.' },
      { id: 'h2', tur: 'yaz', zaman: 'perfect', kok: 'drop', fiil: 'have / drop', cumle: 'Look! Someone ___ a wallet on the floor.', cevap: ['has dropped'], tani: { 'has droped': 'Yapı doğru. Yazımda ünsüz ikizlenir: {dropped}.' }, tr: 'Bak! Biri yere cüzdan düşürmüş.', neden: '{Someone} = {he/she}: {has}. Cüzdan şu an yerde.' },
      { id: 'h3', tur: 'sec', cumle: 'I’ve ___ arrived. I’m still wearing my coat.', secenek: ['just', ['yet', '{yet} soruda ve olumsuzda, cümlenin sonunda gelir.'], ['ago', '{ago} bir süreden sonra ve past simple ile gelir.'], ['ever', '{ever} “hiç” demek ve daha çok soruda kullanılır.']], tr: 'Yeni geldim. Montum hâlâ üstümde.', neden: '{just}: az önce. {have} ile fiilin arasına girer.' },
      { id: 'h4', tur: 'yaz', zaman: 'perfect', kok: 'make', fiil: 'have / not / make', cumle: 'They ___ a decision yet.', cevap: ['haven’t made', 'have not made'], tr: 'Henüz bir karar vermediler.', neden: '{They} + {haven’t} + üçüncü biçim. {make, made, made}.' },
      { id: 'h5', tur: 'sec', cumle: 'Mina isn’t here. She ___ to the dentist.', secenek: ['has gone', ['has been', '{has been to} dönmüş olduğunu söyler. Mina şu an burada değil.'], ['has went', '{went} ikinci biçim. {has} yanında {gone} gelir.'], ['is go', '{is} ile yalın fiil yan yana gelmez.']], tr: 'Mina burada değil. Dişçiye gitti.', neden: 'Gitti, henüz dönmedi: {has gone to}.' },
      { id: 'h6', tur: 'diz', tr: 'Kapıyı kilitledin mi?', parca: ['Have', 'you', 'locked', 'the door?'], sahte: ['Are'], neden: 'Şu an kilitli olup olmadığını soruyorsun: {Have} + özne + üçüncü biçim.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'perfect', kok: x.e.f, fiil: 'have / not / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' yet.', cevap: [x.hv + 'n’t ' + x.v3], tr: O.bas(kisi(x) + 'henüz ' + O.tr.gecmisDegil(x.e, x.k.k)) + '.', neden: '{yet}: şu ana kadar. {' + x.hv + 'n’t} + üçüncü biçim: {' + x.v3 + '}.' };
      },
      function () {
        var x = kur(), ayri = x.v3 !== x.v2;
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.e.son + ' yet.',
          secenek: [x.hv + 'n’t ' + x.v3, [x.ters + 'n’t ' + x.v3, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.hv + 'n’t} uyar.'], [x.hv + 'n’t ' + x.e.f, '{' + x.hv + 'n’t} yanında fiilin üçüncü biçimi gelir: {' + x.v3 + '}.'], ayri ? [x.hv + 'n’t ' + x.v2, '{' + x.v2 + '} ikinci biçim. Burada üçüncü biçim gerekir: {' + x.v3 + '}.'] : [x.hv + 'n’t ' + x.ing, '{' + x.hv + 'n’t} yanında {-ing} değil, üçüncü biçim gelir.']],
          tr: O.bas(kisi(x) + 'henüz ' + O.tr.gecmisDegil(x.e, x.k.k)) + '.', neden: '{yet} “henüz” anlamı verir: iş şu ana kadar olmadı.' };
      },
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'perfect', kok: x.e.f, fiil: 'have / ' + x.e.f, cumle: 'At last! ' + x.k.en + ' ___ ' + x.e.son + '.', cevap: [x.hv + ' ' + x.v3], tr: 'Nihayet! ' + O.bas(kisi(x) + O.tr.gecmis(x.e, x.k.k)) + '.', neden: 'Yeni haber, sonucu şu anda: {' + x.hv + '} + {' + x.v3 + '}.' };
      }
    ]
  });
})();
