/* Ünite 29: may ve might 1. Belki: şimdi ve geçmiş */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  var KISI = O.kisiler.filter(function (k) { return !k.k; });
  /* pişiriyor olabilir / pişirmiş olabilir */
  function mis(e) { return O.tr.misti(e).replace(/t[iıuü]$/, ''); }
  function kur() { var k = R.sec(KISI), e = O.eylem(); return { k: k, e: e, m: R.sec(['might', 'may']), ing: T.dil.ing(e.f), v3: T.dil.v3(e.f) }; }

  T.unite({
    no: 29,
    slogan: 'Belki de öyledir',
    kesif: {
      tur: 'sinif',
      giris: 'Kapı çaldı ama kimin geldiğini görmüyorsun. Her ipucu seni üç yerden birine götürür: **kesin o**, **belki o**, **o olamaz**.',
      soru: 'Ne kadar eminsin?',
      etiketler: [['must', 'Kesin'], ['might', 'Belki'], ['cant', 'Olamaz']],
      maddeler: [
        { f: 'Ece’s special knock', tr: 'Ece’nin kendine özgü kapı vuruşu', k: 'must', cumle: 'It must be Ece.', ipucu: 'Bu vuruş yalnızca ona ait.' },
        { f: 'One long ring', tr: 'tek bir uzun zil sesi', k: 'might', cumle: 'It might be Ece.', ipucu: 'Tek zil birini ele veriyor mu?' },
        { f: 'Ece is calling from Ankara', tr: 'Ece şu anda Ankara’dan arıyor', k: 'cant', cumle: 'It can’t be Ece.', ipucu: 'Ankara’daki biri kapında olabilir mi?' },
        { f: 'A parcel, today or tomorrow', tr: 'bugün ya da yarın gelecek bir paket', k: 'might', cumle: 'It may be the courier.', ipucu: 'Bugün mü, yarın mı belli değil.' },
        { f: 'A voice: “Parcel for you!”', tr: 'bir ses: “Paketiniz var!”', k: 'must', cumle: 'It must be the courier.', ipucu: 'Kendisi söylüyor. Başka açıklama var mı?' },
        { f: 'Sunday, eleven at night', tr: 'pazar, gece on bir', k: 'cant', cumle: 'It can’t be the postman.', ipucu: 'Bu saatte dağıtım yapılır mı?' }
      ],
      sonuc: 'Kanıt güçlüyse {must} ya da {can’t} (Ünite 28). Kanıt yetmiyorsa {may} ya da {might}: “belki öyledir, belki değildir”.'
    },
    ogren: {
      sezdir: 'Kerem’i soruyorlar. Bilmiyorsun, ama fikrin var: “Ofistedir belki.” {He might be in his office.} “Öğle yemeği yiyor olabilir.” {He may be having lunch.} Kapıyı aralık bırakıyorsun; ne evet ne hayır.',
      mantik: [
        '{may} ve {might} “belki, -ebilir” der ve bu anlamda birbirinin yerine geçer. Yanlarında yalın fiil ({be, know}) ya da {be} + {-ing} gelir. Bütün kişilerde aynı kalırlar.',
        'Geçmiş için {may have / might have} + üçüncü biçim: “-miş olabilir”. {might not} “belki değildir” der; {can’t} ise “olamaz”. Aradaki uçurumu karıştırma: {She might not know} (belki bilmiyor), {She can’t know} (bilmesi olanaksız).'
      ],
      kurulum: [
        ['Şimdi', 'She may be ill. / They might know.', 'yalın fiil'],
        ['Şu an sürüyor olabilir', 'He might be sleeping.', 'be + -ing'],
        ['Belki değil', 'It may not be true. / He might not be at home.', 'not, may/might’tan sonra'],
        ['Geçmiş', 'I might have left it at home.', 'have + üçüncü biçim']
      ],
      kullanim: [
        { ad: 'Şu anda belki öyledir', ac: '{may} ile {might} arasında burada önemli bir fark yok.', gunluk: [['Try the kitchen. Your keys might be there.', 'Mutfağa bak. Anahtarların orada olabilir.']], kariyer: [['Ask Mina. She may know the password.', 'Mina’ya sor. Şifreyi biliyor olabilir.']] },
        { ad: 'Şu anda belki sürüyordur', ac: '{might be} + {-ing}.', gunluk: [['She isn’t answering. She might be driving.', 'Açmıyor. Araba kullanıyor olabilir.']], kariyer: [['Don’t go in. They may be recording.', 'İçeri girme. Kayıt yapıyor olabilirler.']] },
        { ad: 'Belki değildir', ac: 'Kısaltması seyrektir; çoğunlukla {may not, might not} diye söylenir.', gunluk: [['He might not like fish. Let’s ask him.', 'Balık sevmiyor olabilir. Ona soralım.']], kariyer: [['The numbers may not be final.', 'Sayılar kesinleşmemiş olabilir.']] },
        { ad: 'Geçmişe bakan belki', ac: '“-miş olabilir”: açıklama arıyorsun.', gunluk: [['I can’t find my hat. I might have left it on the bus.', 'Şapkamı bulamıyorum. Otobüste bırakmış olabilirim.']], kariyer: [['Why wasn’t she at the talk? She may not have seen the invitation.', 'Konuşmada neden yoktu? Daveti görmemiş olabilir.']] },
        { ad: 'could da aynı kapıya çıkar', ac: 'Olumluda {could} = {might}. Olumsuzda ayrılırlar: {couldn’t} “olamaz”, {might not} “belki değil”.', gunluk: [['It could be true. / It might be true.', 'Doğru olabilir. (İkisi de olur.)']], kariyer: [['There could be a problem with the server.', 'Sunucuda bir sorun olabilir.']] }
      ],
      yazim: [
        ['may be / maybe', 'She may be ill: fiil, iki kelime. Maybe she’s ill: “belki”, tek kelime.']
      ],
      tuzaklar: [
        { yanlis: 'She maybe at home.', dogru: 'She may be at home.', neden: 'Bitişik {maybe} “belki” demek; cümlede fiil kalmaz. Ayrı yazılınca {may} + {be} olur.' },
        { yanlis: 'He might is sleeping.', dogru: 'He might be sleeping.', neden: '{might} yanında {is} yalın hâline döner: {be}.' },
        { yanlis: 'I might left my phone at home.', dogru: 'I might have left my phone at home.', neden: '“Bırakmış olabilirim” geçmişe bakar. {have} + üçüncü biçim gerekir.' },
        { yanlis: 'Maybe she might be ill.', dogru: 'She might be ill.', neden: 'İkisi de “belki” diyor. Biri yeter: {Maybe she’s ill} ya da {She might be ill}.' },
        { yanlis: 'Sam didn’t answer. He couldn’t have heard me, I’m not sure.', dogru: 'Sam didn’t answer. He might not have heard me.', neden: '{couldn’t have} “duymuş olamaz” der ve kesindir. Emin değilsen {might not have}: “duymamış olabilir”.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Mina might be in the garden.', durum: 'Mina’yı arıyorsun, ev arkadaşı bunu söylüyor. Ne biliyor?', secenekTr: true,
        secenek: ['Emin değil, bahçede olabileceğini düşünüyor.', ['Mina’yı bahçede görmüş.', 'O zaman {She’s in the garden} derdi. {might} kapıyı aralık bırakır.'], ['Mina’nın bahçede olamayacağını düşünüyor.', 'O zaman {She can’t be in the garden} derdi.']],
        tr: 'Mina bahçede olabilir.', neden: '{might be}: belki öyle, belki değil.', ipucu: ['{might} ne kadar emin?', 'Görmüş mü, tahmin mi ediyor?'] },
      { id: 'n2', tur: 'diz', durum: 'Ece bugün derse gelmedi, nedenini bilmiyorsunuz.', tr: 'Hasta olabilir.', parca: ['She', 'might', 'be', 'ill.'], sahte: ['is'],
        neden: 'Nedenini bilmiyorsun, yalnızca tahmin ediyorsun. {might} “belki” der, yanındaki fiil de yalın kalır: {be}.', ipucu: ['{might} yanında {is} mi durur, yalın biçimi {be} mi?', '“Olabilir” demek için iki kelime: {might be}.'] },
      { id: 'n3', tur: 'sec', durum: 'Deniz telefonu açmıyor. Bu saatte genellikle spor yapar, ama emin değilsin.', cumle: 'He isn’t answering. He ___ exercising.',
        secenek: ['may be', ['maybe', 'Bitişik {maybe} “belki” demek. Burada {may} + {be} gerekiyor.'], ['may is', '{may} yanında {is} yalın hâline döner: {be}.']],
        tr: 'Açmıyor. Spor yapıyor olabilir.', neden: '{may} + {be} + {-ing}: şu anda sürüyor olabilir.', ipucu: ['Buradaki “olabilir” tek kelime mi, iki kelime mi yazılır?', '{exercising} önünde hangi fiil gerekir?'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'know', fiil: 'might / know', durum: 'Sam bir adres arıyor. Komşun mahalleyi iyi tanır, ama bilip bilmediğinden emin değilsin.', cumle: 'Ask my neighbour. She ___ the street.', cevap: ['might know', 'may know', 'could know'],
        tani: { 'must know': '{must} neredeyse emin olduğunu söyler. Emin değilsin: {might know}.' },
        tr: 'Komşuma sor. Sokağı biliyor olabilir.', neden: 'Bilip bilmediğinden emin değilsin. {might} kapıyı aralık bırakır, yanındaki fiil {-s} almaz: {know}.', ipucu: ['“Belki bilir.”', '{might} yanında {-s} ya da {to} olur mu?'] },
      { id: 'n5', tur: 'sec', durum: 'Cüzdanın yok. Son olarak takside çıkarmıştın.', cumle: 'I can’t find my wallet. I ___ it in the taxi.',
        secenek: ['might have left', ['might left', 'Geçmişe bakan “belki” için araya {have} gerekir.'], ['might have leave', '{have} yanında üçüncü biçim gelir: {left}.']],
        tr: 'Cüzdanımı bulamıyorum. Takside bırakmış olabilirim.', neden: '“-miş olabilir”: {might have left}.', ipucu: ['Bırakma işi geçmişte kaldı. Araya hangi kelime girer?', '{have} yanında: {leave, left, ...}'] },
      { id: 'n6', tur: 'diz', durum: 'Bir haber okudun, kaynağı belirsiz.', tr: 'Bu doğru olmayabilir.', parca: ['This', 'may', 'not', 'be', 'true.'], sahte: ['isn’t'],
        neden: '“Olmayabilir”: {not}, {may}’den hemen sonra gelir: {may not be}.', ipucu: ['{not} hangi kelimeden sonra?', '“Olmayabilir” = {may not be}.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'sleep', fiil: 'might / be / sleep', durum: 'Nora’nın saatiyle şu an sabah altı. Aramak istiyorsun.', cumle: 'Don’t call Nora now. She ___.', cevap: ['might be sleeping', 'may be sleeping', 'could be sleeping', 'might still be sleeping', 'may still be sleeping'],
        tani: { 'might sleep': 'Bu “uyuyabilir” gibi, geleceğe bakar. Şu an süren iş için {might be sleeping}.' },
        tr: 'Nora’yı şimdi arama. Uyuyor olabilir.', neden: 'Şu anda sürüyor olabilir: {might be} + {-ing}.', ipucu: ['Uyku şu anda sürüyor olabilir, bitmiş bir iş değil.', 'Üç parça: {might} + {be} + {-ing}.'] },
      { id: 'n8', tur: 'sec', durum: 'Kerem’e seslendin, dönmedi. Kulaklığı takılı mıydı, emin değilsin.', cumle: 'Kerem didn’t turn round. He ___ me.',
        secenek: ['might not have heard', ['might have not hear', '{have} yanında üçüncü biçim gelir: {heard}. {not} da {might}’tan sonra durur.'], ['might not heard', '{might not} ile üçüncü biçim arasında {have} gerekir.']],
        tr: 'Kerem dönmedi. Beni duymamış olabilir.', neden: '“Duymamış olabilir”: {might not have heard}.', ipucu: ['“-memiş olabilir”: olumsuz, geçmiş.', 'Sıra: {might} + {not} + {have} + üçüncü biçim.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'might / be', durum: 'Ece şemsiyesini arıyor. Arabada görmüş olabilirsin, emin değilsin.', diyalog: [['Ece', 'Have you seen my umbrella?'], ['Sen', 'I’m not sure. It ___ in the car.']], cevap: ['might be', 'may be', 'could be'],
        tani: { 'must be': '{I’m not sure} dedin. {must} neredeyse kesinlik bildirir: {might be}.', maybe: 'Bitişik {maybe} fiil değildir. Ayrı yazılır: {may be}.' },
        tr: 'Emin değilim. Arabada olabilir.', neden: 'Emin değilsin: {might be} ya da {may be}.', ipucu: ['{I’m not sure} hangi kipi çağırıyor?'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'miss', fiil: 'might / have / miss', durum: 'Sam yirmi dakika gecikti. Hep otobüsle gelir.', diyalog: [['Mina', 'Where’s Sam? He’s never late.'], ['Sen', 'He ___ the bus.']], cevap: ['might have missed', 'may have missed', 'could have missed'],
        tani: { 'might miss': 'Bu geleceğe bakar: belki kaçıracak. Gecikti bile: {might have missed}.' },
        tr: 'Otobüsü kaçırmış olabilir.', neden: 'Gecikmeye geçmişten bir açıklama: {might have missed}.', ipucu: ['Sam zaten gecikti. Neden geçmişte.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'İki arkadaş aynı konuda iki ayrı cümle kurdu: Ece davetiyeyi aldı mı?', diyalog: [['Kerem', 'She can’t have got the invitation.'], ['Mina', 'She might not have got the invitation.']],
        secenek: ['Farklılar. Kerem emin (almış olamaz), Mina değil (almamış olabilir).', ['Aynı şeyi söylüyorlar. İkisi de olumsuz.', 'Olumsuzluk ortak, eminlik farklı. {can’t have} kapıyı kapatır, {might not have} aralık bırakır.'], ['Farklılar. Mina daha emin.', 'Tersi. {might} “belki”dir; {can’t} ise “olanaksız” der.']],
        tr: 'Kerem: Davetiyeyi almış olamaz. Mina: Davetiyeyi almamış olabilir.', neden: '{can’t have} olanaksızlık, {might not have} olasılık.', ipucu: ['Hangisi kapıyı tamamen kapatıyor?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora otelde anahtar kartını bulamıyor. Ona dört olasılık söyle: ikisi şu an için, ikisi geçmişe bakan. Birinde {might not} kullan.', diyalog: [['Nora', 'My room card has disappeared! I had it an hour ago.'], ['Sen', '...']],
        olcut: ['Şimdi için {might/may} + yalın fiil.', 'Geçmiş için {might have} + üçüncü biçim.', '{may be} ile {maybe}’yi karıştırmadım.'], ornek: 'It might be in your coat. You may have left it in the restaurant. You might not have taken it with you at all. Someone may have found it, so let’s ask at the desk.' },
      { id: 'o5', tur: 'sec', durum: 'Toplantı odasının kapısı kapalı, içeriden hafif sesler geliyor.', diyalog: [['Ece', 'Can we go in?'], ['Sen', 'Let’s wait. They ___ an interview.']],
        secenek: ['might be having', ['might having', '{might} ile {-ing} arasında {be} gerekir.'], ['might be have', '{be} yanında fiil {-ing} ister.']],
        tr: 'Bekleyelim. Görüşme yapıyor olabilirler.', neden: 'Şu an sürüyor olabilir: {might be having}. {have an interview} etkinlik olduğu için {-ing} alır.', ipucu: ['{might} + ... + {-ing}: ortada ne var?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'like', fiil: 'might / not / like', durum: 'Sam’e baharatlı bir yemek hazırlıyorsunuz. Damak tadını bilmiyorsunuz.', diyalog: [['Kerem', 'Shall I add more pepper?'], ['Sen', 'Wait. Sam ___ hot food.']], cevap: ['might not like', 'may not like'],
        tani: { 'cannot like': '“Sevmesi olanaksız” demek olurdu. Bilmiyorsun: {might not like}.', 'does not like': 'Kesin biliyorsan olur. Bilmiyorsun: {might not like}.' },
        tr: 'Dur. Sam acı yemek sevmiyor olabilir.', neden: 'Belki sevmiyordur: {might not like}.', ipucu: ['Sevip sevmediğini bilmiyorsun.'] },
      { id: 'o7', tur: 'diz', durum: 'Komşunun köpeği bütün gece havlamış.', tr: 'Bir kedi görmüş olabilir.', parca: ['It', 'may', 'have', 'seen', 'a cat.'], sahte: ['saw'],
        neden: 'Geçmişe bakan “belki”: {may have seen}.', ipucu: ['{have} yanında {saw} mı, {seen} mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Pencereden bak. Gördüğün üç kişi ya da eşya hakkında “belki” ile tahmin yürüt: kim olabilir, nereye gidiyor olabilir, az önce ne yapmış olabilir?',
        olcut: ['Üç zaman var: {might be}, {might be -ing}, {might have done}.', '{maybe} ile {might}’ı aynı cümlede kullanmadım.', 'Tahminlerimi kesinmiş gibi sunmadım.'], ornek: 'There’s a man with a suitcase. He might be a tourist. He may be looking for a hotel. He might have just arrived. The woman next to him may not know him.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşın iki gündür mesajlarına cevap vermiyor ve üzgünsün. Kendini rahatlat: beş masum açıklama bul.', kariyer: 'Önemli bir müşteri iki gündür cevap vermiyor ve ekip gergin. Ekibi rahatlat: beş makul açıklama bul.',
        olcut: ['Açıklamaların en az ikisi geçmişe bakıyor.', '{might not have} kullandım.', 'Tonum sakin ve umutlu.'], ornek: 'They might be very busy this week. The manager may be on holiday. They might not have seen our email. It may have gone to the wrong folder. They might be talking about our offer right now!' },
      { id: 'z3', tur: 'uret', enAz: 6, durum: 'Eminlik merdiveni kur. Bir gizem seç (kayıp kazak, bozulan saat, gece gelen ses). İki şey için {can’t}, iki şey için {might}, iki şey için {must} kullan ve basamak basamak çözüme yaklaş.',
        olcut: ['Üç eminlik derecesi de var.', 'Her basamakta bir kanıt söyledim.', 'Geçmişe bakanlarda {have} + üçüncü biçim.'], ornek: 'I heard a noise at three. It can’t have been the neighbours because they’re away. It can’t have been the wind. It might have been a cat. It may have come in through the kitchen. The milk is gone, so it must have been hungry. It must have been my own cat!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uyarı yazılarında {may} çok geçer: {May contain nuts}, {This may take a few minutes}. İki örnek bul. Neden {will} değil {may}? Sonra odandaki bir eşya için dürüst bir uyarı yaz.',
        olcut: ['İki gerçek {may} buldum.', '{may} yerine {will} olsaydı ne değişirdi, söyledim.', 'Kendi uyarım yalın fiille kurulu.'], ornek: 'May contain nuts: perhaps there are nuts, perhaps not. This may take a few minutes: they aren’t sure. My chair: This chair may make strange noises. It might not like heavy people!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’m not sure, but that ___ my old teacher over there.', secenek: ['might be', ['maybe', 'Bitişik {maybe} fiil değildir. Cümlede fiil kalmaz.'], ['might is', '{might} yanında yalın {be} gelir.'], ['might to be', '{might} yanında {to} olmaz.']], tr: 'Emin değilim ama şuradaki eski öğretmenim olabilir.', neden: '{I’m not sure} + {might be}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'go', fiil: 'may / have / go', cumle: 'Mina’s bag isn’t here. She ___ home.', cevap: ['may have gone', 'might have gone', 'could have gone', 'must have gone'], tr: 'Mina’nın çantası burada değil. Eve gitmiş olabilir.', neden: 'Geçmişe bakan olasılık: {may have gone}. Çok eminsen {must have gone} da denir.' },
      { id: 'h3', tur: 'sec', cumle: 'Why was Ali so quiet last night? He ___ tired.', secenek: ['might have been', ['might be', 'Dün gece kapandı. Geçmiş için {have been} gerekir.'], ['might been', '{might} ile {been} arasında {have} gerekir.'], ['might has been', '{might} yanında {has} değil {have} gelir.']], tr: 'Ali dün gece neden o kadar sessizdi? Belki yorgundu.', neden: 'Dün geceye bakan olasılık: {might have been}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'work', fiil: 'may / not / work', cumle: 'This charger is very old. It ___.', cevap: ['may not work', 'might not work'], tani: { 'cannot work': '“Çalışması olanaksız” olurdu. Belki çalışmaz: {may not work}.' }, tr: 'Bu şarj aleti çok eski. Çalışmayabilir.', neden: 'Belki çalışmaz: {may not} + yalın fiil.' },
      { id: 'h5', tur: 'sec', cumle: 'Turn the music down. The neighbours ___ to sleep.', secenek: ['may be trying', ['may trying', '{may} ile {-ing} arasında {be} gerekir.'], ['maybe trying', 'Bitişik {maybe} fiil değildir. {may be} ayrı yazılır.'], ['may be try', '{be} yanında fiil {-ing} ister.']], tr: 'Müziğin sesini kıs. Komşular uyumaya çalışıyor olabilir.', neden: 'Şu an sürüyor olabilir: {may be trying}.' },
      { id: 'h6', tur: 'diz', tr: 'Evde olmayabilirler.', parca: ['They', 'might', 'not', 'be', 'at home.'], sahte: ['aren’t'], neden: '{might} + {not} + {be}: “olmayabilir”.' }
    ],

    uret: [
      function () {
        var x = kur(), o = x.m === 'might' ? 'may' : 'might';
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, fiil: x.m + ' / be / ' + x.e.f, cumle: 'I’m not sure, but ' + O.bas(x.k.en).replace(/^My/, 'my') + ' ___ ' + x.e.son + ' now.', cevap: [x.m + ' be ' + x.ing, o + ' be ' + x.ing, 'could be ' + x.ing], tr: 'Emin değilim ama ' + (x.k.trK || x.k.tr) + ' şimdi ' + O.tr.surer(x.e) + ' olabilir.', kural: 'Şu an sürüyor olabilir: {might be} + {-ing}.', neden: 'Eminlik yok, iş şu anda: {' + x.m + ' be} + {' + x.ing + '}.' };
      },
      function () {
        var x = kur(), o = x.m === 'might' ? 'may' : 'might';
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, fiil: x.m + ' / have / ' + x.e.f, cumle: 'I’m not sure, but ' + O.bas(x.k.en).replace(/^My/, 'my') + ' ___ ' + x.e.son + ' yesterday.', cevap: [x.m + ' have ' + x.v3, o + ' have ' + x.v3, 'could have ' + x.v3], tr: 'Emin değilim ama ' + (x.k.trK || x.k.tr) + ' dün ' + mis(x.e) + ' olabilir.', kural: 'Geçmişe bakan “belki”: {might have} + üçüncü biçim.', neden: '“-miş olabilir”: {' + x.m + ' have} + {' + x.v3 + '}.' };
      },
      function () {
        var x = kur(), g = R.tam(2) === 1, d = g ? x.m + ' have ' + x.v3 : x.m + ' be ' + x.ing;
        return { tur: 'sec', cumle: 'I don’t know. ' + x.k.en + ' ___ ' + x.e.son + (g ? ' yesterday.' : ' right now.'),
          secenek: [d, g ? [x.m + ' ' + x.v3, '{' + x.m + '} ile üçüncü biçim arasında {have} gerekir.'] : [x.m + ' ' + x.ing, '{' + x.m + '} ile {-ing} arasında {be} gerekir.'], g ? [x.m + ' has ' + x.v3, '{' + x.m + '} yanında {has} değil {have} gelir.'] : [x.m + ' ' + x.k.be + ' ' + x.ing, '{' + x.m + '} yanında {' + x.k.be + '} yalın hâline döner: {be}.'], g ? [x.m + ' have ' + x.ing, '{have} yanında {-ing} değil üçüncü biçim gelir.'] : ['maybe ' + x.ing, 'Bitişik {maybe} fiil değildir.']],
          tr: 'Bilmiyorum. ' + O.bas((x.k.trK || x.k.tr) + (g ? ' dün ' + mis(x.e) : ' şu anda ' + O.tr.surer(x.e))) + ' olabilir.', neden: g ? 'Geçmişe bakan olasılık: {have} + üçüncü biçim.' : 'Şu an süren olasılık: {be} + {-ing}.' };
      }
    ]
  });
})();
