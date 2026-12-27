/* Ünite 10: Present perfect continuous ile present perfect simple */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  /* Sayılabilen işler: [yalın fiil, çoğul nesne, Türkçe nesne, -di biçimi, -yor biçimi] */
  var ISLER = {
    gunluk: [['clean', 'windows', 'pencere', 'temizledi', 'temizliyor'], ['wash', 'plates', 'tabak', 'yıkadı', 'yıkıyor'], ['make', 'cakes', 'kek', 'yaptı', 'yapıyor'], ['write', 'letters', 'mektup', 'yazdı', 'yazıyor'], ['read', 'poems', 'şiir', 'okudu', 'okuyor']],
    kariyer: [['answer', 'emails', 'e-posta', 'yanıtladı', 'yanıtlıyor'], ['write', 'reports', 'rapor', 'yazdı', 'yazıyor'], ['check', 'orders', 'sipariş', 'kontrol etti', 'kontrol ediyor'], ['record', 'songs', 'şarkı', 'kaydetti', 'kaydediyor'], ['test', 'computers', 'bilgisayar', 'denedi', 'deniyor']]
  };
  var SAYI = [['three', 'üç'], ['five', 'beş'], ['ten', 'on'], ['twelve', 'on iki']], BASLA = [['since nine o’clock', 'Saat dokuzdan beri'], ['since this morning', 'Bu sabahtan beri']];
  function kur() {
    var k = R.sec(O.kisiler.filter(function (x) { return !x.k; })), i = R.sec(ISLER[T.ayar.oku('baglam')] || ISLER.gunluk), hv = k.uc ? 'has' : 'have';
    return { k: k, ad: k.trK || k.tr, hv: hv, ters: hv === 'has' ? 'have' : 'has', f: i[0], son: i[1], tr: i[2], d: i[3], y: i[4], v2: T.dil.v2(i[0]), v3: T.dil.v3(i[0]), ing: T.dil.ing(i[0]), n: R.sec(SAYI), z: R.sec(BASLA) };
  }

  T.unite({
    no: 10,
    slogan: 'Süreç mi, sonuç mu?',
    kesif: {
      tur: 'sayac',
      giris: 'Mina sandalye boyuyor. Düğmeye bas ve iki cümleyi izle. Hangisi değişiyor, hangisi yerinde duruyor?',
      sonuc: '{has been painting} **uğraşın kendisine** baktı ve hiç değişmedi. {has painted} **bitmiş işi** saydı: her sandalyede sayı arttı.'
    },
    ogren: {
      sezdir: 'Eve geldin, Kerem’in elleri boya içinde: {I’ve been painting the door.} Kapı bitti mi, belli değil. Bir saat sonra sesleniyor: {I’ve painted the door!} Bu kez kalkıp kapıya bakıyorsun.',
      mantik: [
        'İki yapı da geçmişi bugüne bağlar. Fark, nereye baktığındadır. {have been doing} işin **kendisine ve süresine**, {have done} **bitmiş sonucuna** bakar.',
        'Kendine sor: “Ne zamandır?”, “Neden bu hâldesin?” süreci sorar. “Bitti mi?”, “Kaç tane?”, “Kaç kez?” sonucu sorar. {know, have, own} gibi durum fiilleri ise süre söylerken bile {-ing} almaz.'
      ],
      kurulum: [
        ['Süreç', 'I’ve been writing emails all morning.', 'how long: ne zamandır'],
        ['Sonuç', 'I’ve written ten emails.', 'how many, how much, how many times'],
        ['Durum fiili', 'I’ve known Ece for ten years.', 'süre var ama -ing yok']
      ],
      kullanim: [
        { ad: 'Uğraş ile bitmiş iş', ac: 'Uğraş anlatılırken iş yarım olabilir. Sonuç söylenirken iş tamamdır.', gunluk: [['My hands are oily. I’ve been repairing my bike.', 'Ellerim yağlı. Bisikletimi onarıyordum.'], ['You can ride it now. I’ve repaired it.', 'Artık binebilirsin. Onardım.']], kariyer: [['I’ve been preparing the slides. They’re not ready yet.', 'Slaytları hazırlıyorum. Henüz hazır değil.'], ['I’ve prepared the slides. Do you want to see them?', 'Slaytları hazırladım. Görmek ister misin?']] },
        { ad: 'Ne zamandır, kaç tane?', ac: 'Süre sürece, sayı sonuca gider.', gunluk: [['She’s been reading that book for weeks.', 'O kitabı haftalardır okuyor.'], ['She’s read two hundred pages.', 'İki yüz sayfa okudu.']], kariyer: [['They’ve been interviewing people since Monday.', 'Pazartesiden beri görüşme yapıyorlar.'], ['They’ve interviewed eleven people.', 'On bir kişiyle görüştüler.']] },
        { ad: 'Durum fiilleri', ac: '{know, have} (sahip olmak), {own, like, belong}: süre söylesen de {have} + üçüncü biçim.', gunluk: [['I’ve had this coat for years.', 'Bu mont yıllardır bende.'], ['How long have you known each other?', 'Birbirinizi ne zamandır tanıyorsunuz?']], kariyer: [['We’ve owned this shop since 2008.', 'Bu dükkân 2008’den beri bizim.']] },
        { ad: 'İki küçük istisna', ac: '{want} ve {mean} durum fiilidir ama bu yapıda {-ing} alabilir. {live} ve {work} ile süre söylerken iki biçim de olur.', gunluk: [['I’ve been meaning to call you.', 'Kaç zamandır seni arayacaktım.'], ['I’ve lived here for years. / I’ve been living here for years.', 'Yıllardır burada yaşıyorum. (İkisi de olur.)']], kariyer: [['She’s been wanting to change jobs.', 'Bir süredir iş değiştirmek istiyor.']] }
      ],
      yazim: [],
      tuzaklar: [
        { yanlis: 'I’ve been knowing him for years.', dogru: 'I’ve known him for years.', neden: '“Yıllardır tanıyorum” hem süre hem “-yor” taşıyor. Yine de {know} durum fiili: {-ing} almaz.' },
        { yanlis: 'I’ve been writing ten emails today.', dogru: 'I’ve written ten emails today.', neden: '“On tane” bitmiş işleri sayıyor. Sayı varsa sonuca bakılır.' },
        { yanlis: 'How long have you been having this car?', dogru: 'How long have you had this car?', neden: 'Buradaki {have} sahip olmak. Durum fiili olduğu için süre sorusunda bile {-ing} almaz.' },
        { yanlis: 'I’m free now. I’ve been finishing my homework.', dogru: 'I’m free now. I’ve finished my homework.', neden: 'Boş olmanın nedeni işin **bitmiş** olması. Bitişi {have finished} söyler.' },
        { yanlis: 'How many pages have you been reading?', dogru: 'How many pages have you read?', neden: '{How many} sayı sorar. Sayı, tamamlanan sayfalara bakar.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Mina has painted the kitchen.', durum: 'Telefonda bunu duydun. Mina’nın mutfağı şu an nasıl?', secenekTr: true,
        secenek: ['Boya işi bitmiş, mutfak yeni rengiyle duruyor.', ['İş yarım, Mina hâlâ boyuyor olabilir.', 'O zaman {Mina has been painting the kitchen} denirdi. {has painted} bitişi söyler.'], ['Mina yakında boyamaya başlayacak.', 'İş henüz başlamamış olurdu. {has painted} tamamlanmış bir işi anlatır.']],
        tr: 'Mina mutfağı boyadı.', neden: '{has painted}: sonuç ortada, iş tamam.', ipucu: ['{been} ve {-ing} duydun mu?', 'Süreç mi anlatılıyor, sonuç mu?'] },
      { id: 'n2', tur: 'sec', dinle: 'Mina has been painting the kitchen.', durum: 'Bu kez bunu duydun. Kesin olarak ne biliyorsun?', secenekTr: true,
        secenek: ['Mina boya işiyle uğraşıyormuş; bitip bitmediği söylenmedi.', ['Mutfağın tamamı boyanmış.', 'Bunu {has painted} söylerdi. Duyduğun cümle işin kendisine bakıyor.'], ['Mina mutfağı her yıl boyar.', 'Bu bir düzen olurdu: {Mina paints the kitchen every year.}']],
        tr: 'Mina mutfağı boyuyordu.', neden: '{has been painting}: uğraşın kendisi. Sonuç hakkında söz vermez.', ipucu: ['Bu kez {been} ve {-ing} var.', 'Cümle işin bittiğini söylüyor mu?'] },
      { id: 'n3', tur: 'sec', durum: 'Kermes için mutfaktasınız. Tezgâhta üç kek hazır.', cumle: 'We ___ three cakes so far.',
        secenek: ['have made', ['have been making', '“Üç kek” bitmiş işi sayıyor. Sayı varsa sonuca bakan biçim gelir: {have made}.'], ['have make', '{have} yanında üçüncü biçim gelir: {made}.']],
        tr: 'Şimdiye kadar üç kek yaptık.', neden: 'Sayı var: {three cakes}. Sonuç: {have made}.', ipucu: ['Cümlede süre mi var, sayı mı?', 'Sayı, tamamlanan işlere bakar.'] },
      { id: 'n4', tur: 'sec', durum: 'Çocuklar hâlâ dışarıda, burunları kıpkırmızı.', cumle: 'The children ___ in the snow for two hours.',
        secenek: ['have been playing', ['are playing', '{for two hours} geriye uzanan süreyi istiyor. {are playing} yalnızca şu ana bakar.'], ['have been play', '{been} tamam ama fiil {-ing} almamış.']],
        tr: 'Çocuklar iki saattir karda oynuyor.', neden: 'Süre var, uğraş sürüyor: {have been playing}.', ipucu: ['Cümlede süre mi var, sayı mı?', 'Süre, uğraşın kendisine bakar: {been} + {-ing}.'] },
      { id: 'n5', tur: 'yaz', zaman: 'perfect', kok: 'know', fiil: 'have / know', durum: 'Ece’yle ilkokuldan beri arkadaşsınız.', cumle: 'I ___ Ece since primary school.', cevap: ['have known'],
        tani: { 'have been knowing': 'Süreyi doğru gördün. Ama {know} durum fiili: süre söylerken bile {-ing} almaz.', know: 'Yalnızca bugünü anlatır. {since} geriye uzanan süreyi istiyor: {have known}.', 'am knowing': '{know} durum fiili, {-ing} almaz. Süre için de {have} + üçüncü biçim gerekir.' },
        tr: 'Ece’yi ilkokuldan beri tanıyorum.', neden: 'Süre var ama {know} durum fiili: {have known}. {know, knew, known}.', ipucu: ['{know} {-ing} alan bir fiil miydi?', '{have} + üçüncü biçim: {know, knew, ...}'] },
      { id: 'n6', tur: 'diz', durum: 'Arkadaşın masasında dizi dizi boş bardak var.', tr: 'Bugün kaç fincan çay içtin?', parca: ['How many cups of tea', 'have', 'you', 'drunk', 'today?'], sahte: ['been drinking'],
        neden: 'Bardakları sayıyorsun, sayı bitmiş işe bakar. {have} yanında üçüncü biçim gelir: {drink, drank, drunk}.', ipucu: ['“Kaç fincan?” süreç mi soruyor, sayı mı?', 'Sayı sorusunda {been} gerekmez.'] },
      { id: 'n7', tur: 'yaz', zaman: 'perfect', kok: 'finish', fiil: 'have / finish', durum: 'Ödünç aldığın kitabı geri veriyorsun. Son sayfasına kadar okudun.', cumle: 'Here’s your book. I ___ it.', cevap: ['have finished'],
        tr: 'İşte kitabın. Bitirdim.', neden: 'Geri vermenin nedeni işin bitmesi: sonuç. {have finished}.', ipucu: ['Kitap bitti mi, yarım mı?', 'Bitişi söylerken {been} + {-ing} gerekmez.'] },
      { id: 'n8', tur: 'sec', durum: 'Duvarın yarısı hâlâ eski renginde. Kerem mola vermiş, üstü başı boya.', cumle: 'Kerem ___ the wall. Half of it is still white.',
        secenek: ['has been painting', ['has painted', 'Bu, duvarın bittiğini söyler. Oysa yarısı hâlâ beyaz.'], ['has been paint', '{been} tamam ama fiil {-ing} almamış.']],
        tr: 'Kerem duvarı boyuyor. Yarısı hâlâ beyaz.', neden: 'İş yarım: uğraşa bakan biçim {has been painting}.', ipucu: ['İkinci cümle işin bittiğini mi, yarım olduğunu mu söylüyor?', 'Yarım iş, süreç.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'perfectSurer', kok: 'practise', fiil: 'have been / practise', durum: 'Nora ilerlemeni fark etti. Her gün düzenli çalışıyorsun.', diyalog: [['Nora', 'Your English is getting better!'], ['Sen', 'Thanks! I ___ every day this month.']], cevap: ['have been practising', 'have been practicing'],
        tr: 'Teşekkürler! Bu ay her gün çalışıyorum.', neden: 'Tekrarlanan ve süren bir uğraş, sonucu da konuşmanda: {have been practising}.', ipucu: ['Bir kez bitmiş bir işi mi, süren bir uğraşı mı anlatıyorsun?'] },
      { id: 'o2', tur: 'yaz', zaman: 'perfect', kok: 'write', fiil: 'you / have / write', durum: 'Sam roman yazıyor. Kaç sayfa olduğunu sor.', diyalog: [['Sam', 'I’m writing a novel.'], ['Sen', 'Great! How many pages ___?'], ['Sam', 'About sixty.']], cevap: ['have you written'],
        tani: { 'have you been writing': '{How many} sayı soruyor. Sayı bitmiş sayfalara bakar: {have you written}.' },
        tr: 'Harika! Kaç sayfa yazdın?', neden: 'Sayfa sayısı ortaya çıkan sonucu sorar, uğraşı değil. {have} öne geçer, fiil üçüncü biçimde kalır: {written}.', ipucu: ['Sam’in cevabı bir süre mi, bir sayı mı?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Arkadaşının verdiği kitabın yarısındasın. İki arkadaşın hangi cümleyi söylemen gerektiğini tartışıyor.', diyalog: [['Ece', 'I’ve read your book.'], ['Deniz', 'I’ve been reading your book.']],
        secenek: ['Deniz’in cümlesi: okuma sürüyor, kitap bitmedi.', ['Ece’nin cümlesi: kitabı okuyorsun, o yeter.', 'Ece’nin cümlesi doğru İngilizce ama arkadaşın kitabı bitirdiğini sanır.'], ['İkisi de aynı anlama gelir.', 'Biri bitişi, öteki uğraşı anlatır. Arkadaşın birinde kitabı geri ister.']],
        tr: 'Kitabını okuyorum.', neden: '{have read}: baştan sona bitti. {have been reading}: elimde, sürüyor.', ipucu: ['Son sayfayı gördün mü?'] },
      { id: 'o4', tur: 'uret', kontrol: 'perfectSurer', enAz: 3, durum: 'Nora’ya son zamanlarda neyle uğraştığını anlat. Sonra bu uğraşın somut bir sonucunu, sayıyla söyle.', diyalog: [['Nora', 'What have you been doing lately?'], ['Sen', '...']],
        olcut: ['Uğraşımı {have been} + {-ing} ile anlattım.', 'Sonucu {have} + üçüncü biçim ve bir sayı ile verdim.', 'İkisi arasındaki farkı kendime söyledim.'], ornek: 'I’ve been learning to bake. I’ve made four cakes so far, and I’ve burnt two of them! I’ve been watching videos, too.' },
      { id: 'o5', tur: 'sec', durum: 'Ece’nin deri ceketi eski ama çok güzel.', diyalog: [['Sen', 'I love your jacket! How long ___ it?'], ['Ece', 'For about fifteen years.']],
        secenek: ['have you had', ['have you been having', 'Buradaki {have} sahip olmak. Durum fiili olduğu için {-ing} almaz.'], ['do you have', 'Bu yalnızca bugünü sorar. {How long} geriye uzanan süreyi istiyor.']],
        tr: 'Ceketine bayıldım! Ne zamandır sende?', neden: 'Buradaki {have} “sahip olmak”, yani bir durum. Süre sorarken bile {-ing} almaz: {have you had}.', ipucu: ['“Sahip olmak” bir uğraş mı, durum mu?'] },
      { id: 'o6', tur: 'yaz', zaman: 'perfect', kok: 'close', fiil: 'have / close', durum: 'Evden çıkıyorsunuz. Pencerelerin hepsi kapalı.', diyalog: [['Ece', 'Can we go now?'], ['Sen', 'Yes. I ___ all the windows.']], cevap: ['have closed'],
        tani: { 'have been closing': 'Bu, hâlâ pencerelerle uğraştığını düşündürür. Çıkmaya hazırsanız önemli olan bitmiş olması: {have closed}.' },
        tr: 'Evet. Bütün pencereleri kapattım.', neden: 'Çıkabilmenizin nedeni işin tamam olması: sonuç.', ipucu: ['{all the windows}: hepsi bitti mi?'] },
      { id: 'o7', tur: 'diz', durum: 'Günün yarısı geçti, işler yavaş ilerliyor.', tr: 'Bütün sabah yazıyorum ama yalnızca bir sayfa bitirdim.', parca: ['I’ve', 'been writing', 'all morning,', 'but', 'I’ve only', 'finished', 'one page.'], sahte: ['been finishing'],
        neden: 'İlk yarı süreç ve süre: {been writing all morning}. İkinci yarı sonuç ve sayı: {finished one page}.', ipucu: ['{all morning} süre, {one page} sayı. Hangisi {-ing} ister?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', kontrol: 'perfectSurer', enAz: 4, durum: 'Bugünü iki gözle anlat. Önce neyle uğraştığını ve ne zamandır sürdüğünü söyle. Sonra bitmiş işleri say.',
        olcut: ['Süre verdiğim cümlelerde {been} + {-ing} var.', 'Sayı verdiğim cümlelerde {-ing} yok.', 'Durum fiillerini ayırdım.'], ornek: 'I’ve been cleaning the house since ten. I’ve washed three loads of clothes. I’ve been listening to the radio, too. I’ve heard the same song five times!' },
      { id: 'z2', tur: 'uret', kontrol: 'perfectSurer', enAz: 5, gunluk: 'Bir uğraşını hiç bilmeyen birine anlat: ne zamandır yapıyorsun, şimdiye kadar neler ortaya çıktı, kaç tane, kaç kez?', kariyer: 'Yöneticine proje raporu ver: ekip ne zamandır ne üzerinde çalışıyor, şimdiye kadar neler tamamlandı, kaç tane kaldı?',
        olcut: ['Süreç cümlem ve sonuç cümlem yan yana.', '{for} veya {since} kullandım.', 'Raporu bir kez bakmadan söyledim.'], ornek: 'We’ve been working on the new website since March. We’ve finished twelve pages. We’ve tested eight of them. Ece has been writing the texts. She has written nine so far.' },
      { id: 'z3', tur: 'uret', kontrol: 'perfectSurer', enAz: 4, durum: 'Hayatındaki bir kişiyi, bir eşyayı ve bir uğraşı seç. Kişiyi ne zamandır tanıyorsun, eşya ne zamandır sende, uğraş ne zamandır sürüyor?',
        olcut: ['Kişi için {have known}, eşya için {have had} kullandım.', 'Uğraş için {have been} + {-ing} kullandım.', 'Bu farkın nedenini kendime anlattım.'], ornek: 'I’ve known Deniz for twenty years. I’ve had this watch since my birthday in 2010. I’ve been collecting old records for years. I’ve collected about ninety.' },
      { id: 'z4', tur: 'uret', kontrol: 'perfectSurer', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Adımsayar, oyun, müzik veya dil uygulamaları şunları sayar: {You’ve walked ...}, {You’ve completed ...}. Bir sonuç cümlesi bul, sonra onun arkasındaki süreci sen yaz.',
        olcut: ['Gerçek bir sayı cümlesi buldum.', 'Arkasındaki uğraşı {have been} + {-ing} ile kurdum.', 'Neden iki ayrı biçim gerektiğini söyledim.'], ornek: 'You’ve completed 40 lessons → I’ve been studying with this app since summer. You’ve walked 6,000 steps → I’ve been walking around the city all day.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I ___ my leg, so I can’t play on Saturday.', secenek: ['have broken', ['have been breaking', 'Kırılma bir uğraş değil, bir anda olan bir sonuç.'], ['have broke', '{broke} ikinci biçim. {have} yanında {broken} gelir.'], ['has broken', '{I} ile {has} değil {have} gelir.']], tr: 'Bacağımı kırdım, bu yüzden cumartesi oynayamam.', neden: 'Bugünkü sonucu olan tek bir olay.' },
      { id: 'h2', tur: 'yaz', zaman: 'perfect', kok: 'tell', fiil: 'have / tell', cumle: 'Deniz ___ the same joke three times today.', cevap: ['has told'], tani: { 'has been telling': '“Üç kez” bir sayı. Sayı, bitmiş işlere bakar: {has told}.' }, tr: 'Deniz bugün aynı fıkrayı üç kez anlattı.', neden: '{three times}: kaç kez? Sonuç: {has told}.' },
      { id: 'h3', tur: 'sec', cumle: 'You look hot and tired. ___?', secenek: ['Have you been running', ['Have you been run', '{been} tamam ama fiil {-ing} almamış.'], ['Are you been running', '{been} yanında {are} değil {have} gelir.'], ['Have you running', '{have you} ile {-ing} arasında {been} gerekir.']], tr: 'Terli ve yorgun görünüyorsun. Koştun mu?', neden: 'Yorgunluk, uğraşın izi: {have you been running}.' },
      { id: 'h4', tur: 'yaz', zaman: 'perfect', kok: 'own', fiil: 'you / have / own', cumle: 'How long ___ this house?', cevap: ['have you owned'], tani: { 'have you been owning': '{own} durum fiili: sahip olmak. Süre sorsan da {-ing} almaz.', 'do you own': 'Bu yalnızca bugünü sorar. {How long} geriye uzanan süreyi istiyor.' }, tr: 'Bu ev ne zamandır sizin?', neden: '{own} durum fiili: {have} + özne + {owned}.' },
      { id: 'h5', tur: 'sec', cumle: 'I’ve been ___ to phone you all week. How are you?', secenek: ['meaning', ['mean', '{been} yanında yalın fiil durmaz.'], ['to mean', '{been} ile fiil arasına {to} girmez. Süren niyet {-ing} ister.'], ['means', '{been} yanında {-s} alan biçim durmaz.']], tr: 'Bütün hafta seni aramayı düşünüyordum. Nasılsın?', neden: '{mean} durum fiili olduğu hâlde bu kalıpta {-ing} alabilir: {I’ve been meaning to}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu yıl iki kez taşındık.', parca: ['We', 'have', 'moved house', 'twice', 'this year.'], sahte: ['been'], alternatif: ['This year we have moved house twice'], neden: '{twice} bir sayı: sonuç biçimi {have moved}.' }
    ],

    uret: [
      function () {
        var x = kur(), t = {};
        t[x.hv + ' been ' + x.ing] = '“' + x.n[1].charAt(0).toLocaleUpperCase('tr') + x.n[1].slice(1) + ' tane” bitmiş işleri sayıyor. Sayı varsa sonuca bakan biçim gelir: {' + x.hv + ' ' + x.v3 + '}.';
        return { tur: 'yaz', zaman: 'perfect', kok: x.f, fiil: 'have / ' + x.f, tani: t, cumle: x.k.en + ' ___ ' + x.n[0] + ' ' + x.son + ' so far.', cevap: [x.hv + ' ' + x.v3], tr: 'Şimdiye kadar ' + x.ad + ' ' + x.n[1] + ' ' + x.tr + ' ' + x.d + '.', neden: 'Sayı var ({' + x.n[0] + '}): sonuç. {' + x.hv + '} + {' + x.v3 + '}.' };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.n[0] + ' ' + x.son + ' so far.',
          secenek: [x.hv + ' ' + x.v3, [x.hv + ' been ' + x.ing, 'Bu biçim uğraşın kendisine bakar. {' + x.n[0] + ' ' + x.son + '} ise bitmiş işleri sayıyor.'], [x.ters + ' ' + x.v3, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.hv + '} uyar.'], [x.k.be + ' ' + x.ing, '{so far} şimdiye kadarki toplamı söyler. {' + x.k.be + ' ' + x.ing + '} yalnızca şu ana bakar.']],
          tr: 'Şimdiye kadar ' + x.ad + ' ' + x.n[1] + ' ' + x.tr + ' ' + x.d + '.', neden: '{How many?} sorusunun cevabı: sonuç biçimi.' };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.son + ' ' + x.z[0] + '.',
          secenek: [x.hv + ' been ' + x.ing, [x.k.be + ' ' + x.ing, 'Yalnızca şu ana bakar. {' + x.z[0] + '} geriye uzanan süreyi istiyor.'], [x.hv + ' ' + x.ing, '{' + x.hv + '} ile {-ing} arasında {been} gerekir.'], [x.ters + ' been ' + x.ing, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.hv + '} uyar.']],
          tr: x.z[1] + ' ' + x.ad + ' ' + x.tr + ' ' + x.y + '.', neden: '{How long?} sorusunun cevabı: süreç biçimi, {' + x.hv + ' been} + {-ing}.' };
      }
    ]
  });
})();
