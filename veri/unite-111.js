/* Ünite 111: still, yet, already, any more / any longer / no longer */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var HANGI = {
    gunluk: [['It’s eleven o’clock and he’s ', 'still', 'yet', 'Durum sürüyor, cümle olumlu: “hâlâ” {still}.', 'any more', '{any more} olumsuzda “artık” demek. Sürüyorsa {still}.', ' in bed.', 'Saat on bir ve hâlâ yatakta.'], ['Has the rain stopped ', 'yet', 'still', '{still} bu soruda sona gelmez. “-di mi, oldu mu?” {yet}.', 'any more', '{any more} olumsuzda “artık” demek. Beklenen şey: {yet}.', '?', 'Yağmur durdu mu?'], ['We’ve ', 'already', 'yet', '{yet} olumsuzda ve soruda. Olumluda “çoktan” {already}.', 'any more', '{any more} olumsuz ister. “Çoktan”: {already}.', ' seen that film. Let’s choose another one.', 'O filmi çoktan gördük. Başka bir tane seçelim.'], ['She doesn’t live here ', 'any more', 'still', '{still} olumsuzun önüne geçer ve “hâlâ” der. “Artık değil”: {any more}.', 'already', '{already} “çoktan” demek. “Artık değil”: {any more}.', '. She moved to Rize.', 'Artık burada oturmuyor. Rize’ye taşındı.']],
    kariyer: [['Is the office ', 'still', 'yet', 'Açık olma durumu sürüyor mu? “Hâlâ” {still}.', 'any more', '{any more} olumsuzda “artık” demek. Burada {still}.', ' open? I need ten minutes.', 'Ofis hâlâ açık mı? On dakikaya ihtiyacım var.'], ['The report isn’t ready ', 'yet', 'already', '{already} olumluda “çoktan”. “Daha değil”: {yet}.', 'still', '{still} olumsuzun önüne geçer. Sonda {yet}.', '. Give me an hour.', 'Rapor daha hazır değil. Bana bir saat ver.'], ['Don’t send it again. I’ve ', 'already', 'yet', '{yet} olumsuzda ve soruda. Olumluda “çoktan” {already}.', 'any more', '{any more} olumsuz ister. “Çoktan”: {already}.', ' got it.', 'Bir daha gönderme. Bana çoktan ulaştı.'], ['We don’t use that machine ', 'any more', 'already', '{already} “çoktan” demek. “Artık değil”: {any more}.', 'still', '{still} “hâlâ” der. “Artık değil”: {any more}.', '. It’s too old.', 'O makineyi artık kullanmıyoruz. Çok eski.']]
  };
  /* [cümle başı, zarf, cevap, sapma, neden, devam, TR] yaz */
  var KUR = [['I ', 'still / not / find', 'still haven’t found', 'haven’t still found', '{still} olumsuzun önüne geçer: {still haven’t found}.', ' my keys! I’ve looked everywhere.', 'Hâlâ anahtarlarımı bulamadım! Her yere baktım.', 'find'], ['No cake for me, thanks. I ', 'already / have / eat', ['have already eaten', 'have eaten already'], 'already have eaten', 'Zarf {have} kelimesinin arkasına sızar: {have already eaten}.', '.', 'Bana pasta verme, sağ ol. Ben çoktan yedim.', 'eat'], ['Ali ', 'no longer / work', 'no longer works', 'doesn’t no longer work', '{no longer} zaten olumsuz: {no longer works}.', ' here.', 'Ali artık burada çalışmıyor.', 'work'], ['Wait! I ', 'not / finish', 'haven’t finished', 'didn’t finished', '{yet} varken {have} ile: {haven’t finished}.', ' yet.', 'Bekle! Daha bitirmedim.', 'finish'], ['It’s midnight and they ', 'still / be', 'are still', 'still are', 'Düz cümlede {be} öne geçer: {are still}.', ' at the party.', 'Gece yarısı oldu, hâlâ partideler.', 'be']];
  /* [durum, cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var DURUM = [['Trafik ışığı hâlâ kırmızı.', 'We can’t go ', 'yet', 'any more', '{any more} “eskiden gidebilirdik” der. Işık yanınca gideceksiniz: {yet}.', 'still', '{still} olumsuzun önüne geçer: {We still can’t go}. Sonda {yet}.', '.', 'Daha gidemeyiz.'], ['Diz ameliyatı oldun, futbol bitti.', 'I can’t play football ', 'any more', 'yet', '{yet} “daha değil, yakında” der. Futbol bitti: {any more}.', 'already', '{already} “çoktan” demek ve olumluda gelir.', '.', 'Artık futbol oynayamıyorum.'], ['Yemek altıdaydı, saat beş buçuk, herkes masada.', 'Everybody’s ', 'already', 'any more', '{any more} olumsuz ister. Beklenenden erken: {already}.', 'yet', '{yet} olumsuzda ve soruda. Olumluda {already}.', ' here!', 'Herkes çoktan gelmiş!'], ['Sınavın sonucu bir ay önce gelecekti.', 'They ', 'still haven’t', 'already haven’t', '{already} olumsuzla gelmez. “Hâlâ -medi”: {still haven’t}.', 'haven’t any more', '{any more} “artık” der. Hâlâ bekliyorsun: {still haven’t}.', ' told us the result.', 'Bize hâlâ sonucu söylemediler.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 111,
    slogan: 'Hâlâ mı? Daha değil. Çoktan!',
    kesif: {
      tur: 'tahmin',
      giris: 'Dört küçük kelime, dört saat ayarı. Durumu oku, cümlenin havasını duy.',
      belirtiler: [
        { tr: 'Taksi beşte gelecekti. Saat altı, kaldırımda bavulunla duruyorsun.', secenek: ['The taxi still hasn’t come.', 'The taxi has already come.'], ipucu: 'Beklediğin şey oldu mu? Sinirli misin?', not: '✓ still + olumsuz: “hâlâ gelmedi”. Sabırsızlık var.' },
        { tr: 'Annen “ödevini yap” diye seslendi. Kalemini bir saat önce bırakmıştın.', secenek: ['I’ve already done it!', 'I haven’t done it yet.'], ipucu: 'İş annenin sandığından önce bitti.', not: '✓ already: “çoktan”. Beklenenden erken.' },
        { tr: 'Çocukken her gün süt içerdin. Şimdi süt görünce yüzünü buruşturuyorsun.', secenek: ['I don’t drink milk any more.', 'I still drink milk.'], ipucu: 'Eski alışkanlık sürüyor mu?', not: '✓ not ... any more: “artık değil”. Eskiden vardı, bitti.' }
      ],
      sonuc: '{still}: durum sürüyor (hâlâ). {yet}: daha değil, ama bekleniyor. {already}: beklenenden erken (çoktan). {not ... any more}: eskiden vardı, artık yok.'
    },
    ogren: {
      sezdir: 'Fırının önünde annen ile sen. Annen: “Hâlâ pişmedi mi?” Sen: “Daha değil.” Beş dakika sonra: “Çoktan pişmiş, yanıyor!” Türkçede de bu kelimeler saatle değil **beklentiyle** ilgili. İngilizce her birine ayrı bir kelime ve ayrı bir koltuk verir.',
      mantik: [
        '{still} ve {already} cümlenin ortasında: {It’s still raining. I’ve already paid.} {yet} ve {any more} sonda: {Have you eaten yet? He doesn’t smoke any more.} {still} olumsuzda önce gelir: {She still hasn’t called.}',
        '{yet} soruda “-di mi?”, olumsuzda “daha değil”: {I’m not ready yet.} {any more} eski bir durumun bittiğini söyler. Aynı işi {no longer} ortada yapar: {We no longer live there.} {I still haven’t} ile {I haven’t ... yet} yakın, ama {still} daha sabırsız.'
      ],
      kurulum: [
        ['still, ortada', 'He’s still asleep. I still love it.', 'be / yardımcı + still, still + fiil'],
        ['still + olumsuz', 'She still hasn’t answered.', 'still + hasn’t / can’t / doesn’t'],
        ['yet, sonda', 'Have you finished yet? Not yet.', 'soru / olumsuz + yet'],
        ['already, ortada', 'We’ve already met.', 'have + already + üçüncü biçim'],
        ['artık', 'I don’t eat meat any more.', 'olumsuz + any more = no longer']
      ],
      kullanim: [
        { ad: 'Sürüyor', ac: 'Bitmesini beklerdin ama sürüyor: {still}, cümlenin ortasında.', gunluk: [['Are you still hungry?', 'Hâlâ aç mısın?'], ['I still love that song.', 'O şarkıyı hâlâ severim.']], kariyer: [['I’m still waiting for an answer.', 'Hâlâ cevap bekliyorum.']] },
        { ad: 'Daha değil', ac: 'Olmadı ama olmasını bekliyorsun: {yet}, olumsuzda ve cümlenin sonunda.', gunluk: [['Don’t open it yet!', 'Daha açma!']], kariyer: [['We haven’t decided yet.', 'Daha karar vermedik.'], ['Has Ece left yet?', 'Ece çıktı mı?']] },
        { ad: 'Çoktan', ac: 'Beklediğinden erken oldu, küçük bir şaşkınlık taşır: {already}.', gunluk: [['It’s already dark!', 'Hava çoktan kararmış!']], kariyer: [['I’ve already sent the bill.', 'Faturayı çoktan gönderdim.']] },
        { ad: 'Artık değil', ac: 'Eskiden vardı, bitti: {any more} olumsuz cümlenin sonuna gelir.', gunluk: [['We’re not friends any more.', 'Artık arkadaş değiliz.'], ['I’m not hungry any more.', 'Artık aç değilim.']], kariyer: [['She no longer works for us.', 'Artık bizde çalışmıyor.'], ['We don’t use paper any more.', 'Artık kâğıt kullanmıyoruz.']] },
        { ad: 'Kısa cevap', ac: 'Tek başına da yeter.', gunluk: [['“Ready?” “Not yet!”', '“Hazır mısın?” “Daha değil!”']], kariyer: [['“Is he on holiday?” “Not any more.”', '“Tatilde mi?” “Artık değil.”']] }
      ],
      yazim: [
        ['any more / anymore', 'İngiliz yazımında any more, ABD’de anymore. İkisi de “artık değil”.'],
        ['already', 'Tek kelime. “all ready” iki kelime olunca “hepsi hazır” demek.']
      ],
      tuzaklar: [
        { yanlis: 'I yet live in Bursa.', dogru: 'I still live in Bursa.', neden: '“Hâlâ” için hep {still}. {yet} olumsuzda “daha, henüz” ya da soruda “-di mi” der.' },
        { yanlis: 'He already hasn’t come.', dogru: 'He hasn’t come yet.', neden: '“Daha gelmedi”: {already} olumsuzu sevmez. {yet} sona gelir.' },
        { yanlis: 'I still didn’t finish.', dogru: 'I still haven’t finished.', neden: '“Hâlâ bitirmedim” bugüne bağlı. {still} ve {yet} ile {have} daha güvenli.' },
        { yanlis: 'She doesn’t no longer work here.', dogru: 'She no longer works here.', neden: '{no longer} zaten “artık değil” demek. İkinci olumsuz anlamı düğümler.' },
        { yanlis: 'I don’t drink coffee no more.', dogru: 'I don’t drink coffee any more.', neden: 'Şarkılarda duyarsın ama gündelik doğru biçimi {not ... any more}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’ve already paid. Let’s go!', durum: 'Lokantada cüzdanını çıkardın. Ece ceketini giyiyor. Ne dedi?', secenekTr: true,
        secenek: ['Hesabı çoktan ödedim. Hadi!', ['Hesabı daha ödemedim. Bekle!', '{already}: çoktan. Ödenmemiş olsaydı {I haven’t paid yet} derdi.'], ['Hâlâ hesabı bekliyorum. Hadi!', 'Hâlâ {still} olurdu. {already}: iş bitmiş.']],
        tr: 'Hesabı çoktan ödedim. Hadi gidelim!', neden: '{already}: beklediğinden erken oldu. Cüzdanı çıkarmana gerek yok.', ipucu: ['Ece neden ceketini giyiyor?', 'Ortadaki kelime “çoktan” demek.'] },
      { id: 'n2', tur: 'sec', durum: 'Saat gece iki. Komşunun matkabı sekizde başlamıştı.', cumle: 'I can’t believe it! He’s ___ working!',
        secenek: ['still', ['yet', '{yet} olumsuz ve soru cümlesi ister. Süren iş için {still}.'], ['any more', '{any more} olumsuzda “artık” demek. Süren iş için {still}.']],
        tr: 'İnanamıyorum! Hâlâ çalışıyor!', neden: 'Bitmesi gerekirdi, bitmedi: {still}. Cümle olumlu, zarf ortada.', ipucu: ['İş bitti mi, sürüyor mu?', '“Hâlâ” için ortada duran kelime.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'yet', fiil: 'not / yet', durum: 'Çocuklar arka koltukta, yola çıkalı on dakika oldu. Ağızlarında aynı soru.', cumle: '“Are we there?” “No, ___!”', cevap: ['not yet'],
        tani: { yet: 'Cevap olumsuz: {not} de gerekir.', 'yet not': '{not} önde: {not yet}.', 'not already': '{already} olumluda “çoktan” demek. Burada {not yet}.', 'not still': '{still} burada kısa cevap kurmaz: {not yet}.', 'not any more': 'Daha varmadınız: {not yet}.' },
        tr: '“Vardık mı?” “Hayır, daha değil!”', neden: '{Not yet}: tek başına da tam bir cevap. “Daha değil, ama olacak.”', ipucu: ['İki kelime, ilki olumsuzluk.', '“Daha değil”deki “daha” hangisi?'] },
      { id: 'n4', tur: 'diz', durum: 'Garson hesabı getirdi. Sam’in tabağında yarım köfte, elinde çatal var.', tr: 'Özür dilerim, daha bitirmedim.', parca: ['Sorry,', 'I haven’t', 'finished', 'yet.'], sahte: ['still.', 'already.'],
        neden: 'Bitmedi ama bitecek, garson beklemeli. {yet} olumsuz cümlenin en sonunda durur.', ipucu: ['“Daha” cümlenin hangi ucunda?', '{have} yanında üçüncü biçim.'] },
      { id: 'n5', tur: 'sec', durum: 'Eski arkadaşın seni sigara molasına çağırdı. Üç yıldır içmiyorsun.', cumle: 'Thanks, but I don’t smoke ___.',
        secenek: ['any more', ['yet', '{yet} “daha başlamadım ama başlayacağım” der! Bıraktın: {any more}.'], ['still', '{still} olumsuzun önüne geçer ve “hâlâ” der. Bitmiş alışkanlık: {any more}.']],
        tr: 'Sağ ol ama artık sigara içmiyorum.', neden: '{not ... any more}: eskiden vardı, bitti.', ipucu: ['Eskiden içiyordun, şimdi bitti.', '{yet} desen arkadaşın ne anlardı?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'still', fiil: 'still / have not / call', durum: 'Kedi üç gündür kayıp. Telefonun ekranına bakıp duruyorsun.', cumle: 'The vet ___. I’m getting worried.', cevap: ['still hasn’t called', 'has still not called'],
        tani: { 'has not still called': '{still} olumsuzun önüne geçer: {still hasn’t called}.', 'still have not called': '{The vet} tekil: {hasn’t}.', 'has not called': '“Hâlâ”yı da söyle: {still hasn’t called}.', 'still did not call': 'Bugüne bağlı: {still hasn’t called}.' },
        tr: 'Veteriner hâlâ aramadı. Kaygılanmaya başladım.', neden: '{still} olumsuzun önüne geçer: {still hasn’t called}. Sabırsızlık taşır.', ipucu: ['“Hâlâ” {hasn’t} kelimesinin önünde.', '{have} yanında üçüncü biçim gerekir.'] },
      { id: 'n7', tur: 'sec', durum: 'Mina sana yeni bir dizi önerdi. İki sezonu dün gece bitirmiştin.', cumle: 'I’ve ___ seen it. All of it!',
        secenek: ['already', ['yet', '{yet} olumsuz ve soru cümlesi ister. Olumluda “çoktan” {already}.'], ['any more', '{any more} olumsuz ister. “Çoktan”: {already}.']],
        tr: 'Onu çoktan izledim. Hepsini!', neden: 'Beklenenden erken: {already}, {have} ile üçüncü biçimin arasında.', ipucu: ['Mina’nın bilmediği şey: iş bitmiş.', '{have} ile {seen} arasına giren kelime.'] },
      { id: 'n8', tur: 'diz', durum: 'Eski evinin önünden geçiyorsunuz, balkonda yabancı çamaşırlar.', tr: 'Artık burada oturmuyoruz.', parca: ['We', 'don’t', 'live here', 'any more.'], sahte: ['no more.', 'yet.'],
        neden: 'Eskiden orada yaşardınız, bitti. {any more} olumsuz cümlenin sonuna gelir: “artık”.', ipucu: ['Olumsuzu {don’t} taşıyor.', '“Artık değil” cümlenin sonunda.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'no longer', fiil: 'no longer / sell', durum: 'Market görevlisi boş rafı gösterip özür diliyor. Sevdiğin sabun eski ambalajıyla yok.', diyalog: [['Sen', 'Where’s the lemon soap?'], ['Görevli', 'Sorry, we ___ it.']], cevap: ['no longer sell'],
        tani: { 'do not no longer sell': '{no longer} zaten olumsuz: {no longer sell}.', 'sell no longer': 'Zarf fiilin önünde: {no longer sell}.', 'no longer sells': '{we} ile {-s} yok: {no longer sell}.', 'no longer selling': 'Geniş zaman: {no longer sell}.' },
        tr: 'Özür dilerim, onu artık satmıyoruz.', neden: '{no longer} ortada oturur, olumsuzluğu tek başına taşır. {don’t ... any more} ile aynı.', ipucu: ['“Artık değil” iki kelime ve fiilin önünde.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı filmi soruyor.', diyalog: [['Ali', 'Have you seen it yet?'], ['Nora', 'Have you seen it already?']],
        secenek: ['Ali izleyip izlemediğini merak ediyor, Nora bu kadar çabuk izlemene şaşırmış.', ['Nora izleyip izlemediğini merak ediyor, Ali bu kadar çabuk izlemene şaşırmış.', '{yet} sıradan bir soru: “izledin mi?” Bunu soran Ali.'], ['İkisi de filmi izlemeni istemiyor.', 'İzleme diyen yok. Biri soruyor, öbürü şaşırıyor.']],
        tr: 'Ali: Onu izledin mi? Nora: Onu şimdiden izledin mi?', neden: 'Soruda {yet} düz merak, {already} şaşkınlık: “bu kadar erken mi?”', ipucu: ['{already} “beklediğimden erken” demekti. Kim kaşlarını kaldırıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'still', fiil: 'still / be', durum: 'Okul arkadaşların yıllar sonra buluştu. Biri Sam’le Ece’nin ayrıldığını sanıyor.', diyalog: [['Deniz', 'Did Sam and Ece get divorced?'], ['Sen', 'No, no! They ___ together. They’ve got four cats.']], cevap: ['are still'],
        tani: { 'still are': 'Düz cümlede {be} öne geçer: {are still}.', 'still be': 'Özneye uyan biçim {are}: {are still}.', 'are yet': 'Süren durum: {are still}.', 'are already': '{already} “çoktan” demek. Süren durum: {are still}.' },
        tr: 'Yok yok! Hâlâ birlikteler. Dört kedileri var.', neden: 'Ayrıldıklarını sanıyordu, oysa sürüyor. {still}, {be} fiilinin hemen arkasına gelir.', ipucu: ['{be} önde, “hâlâ” arkada.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sana telefonda tatil hazırlığını soruyor. Uçak dört saat sonra, bavul yarım. Neyi çoktan yaptın, neyi daha yapmadın, ne hâlâ kayıp?', diyalog: [['Nora', 'Are you ready? The flight’s in four hours!'], ['Sen', '...']],
        olcut: ['Bir {already}, bir {yet}, bir {still}.', 'Bir {any more} ya da {no longer}.', 'Hepsi kendi koltuğunda.'], ornek: 'Almost! I’ve already packed three hats. I haven’t packed any trousers yet. I still can’t find my passport. It isn’t in the drawer any more, and Mum says she hasn’t touched it. Have you called a taxi yet? Good. The cat’s already asleep in my suitcase. I think she’s coming with us. Oh! She’s sitting on my passport!' },
      { id: 'o5', tur: 'sec', durum: 'Garson boş tabaklara uzandı ama Kerem elini kaldırdı.', diyalog: [['Garson', 'Can I take your plate?'], ['Kerem', 'No, I’m ___ eating!']],
        secenek: ['still', ['yet', '{yet} olumsuz ve soru ister. Süren iş için {still}.'], ['any more', '{any more} olumsuz ister ve “artık” der. Tabağını koruyor: {still}.']],
        tr: 'Hayır, hâlâ yiyorum!', neden: 'İş sürüyor: {I’m still eating}. Lokantada en çok işe yarayan cümlelerden.', ipucu: ['Kerem bitirdi mi? Elini neden kaldırdı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'already', fiil: 'already / have / tell', durum: 'Mina aynı hikâyeyi anlatmaya başlıyor: tavuk, bisiklet, belediye başkanı ...', diyalog: [['Mina', 'So there was this chicken, and ...'], ['Sen', 'Mina, you ___ me this story! Twice!']], cevap: ['have already told'],
        tani: { 'already told': 'Kısa konuşmada duyulur. Tam hâli {have already told}.', 'have told already': '{me} araya girecek, zarf ortada kalsın: {have already told}.', 'already have told': 'Zarf {have} kelimesinin arkasına sızar: {have already told}.', 'have already tell': '{have} yanında üçüncü biçim: {told}.', 'have yet told': 'Olumluda “çoktan” {already}: {have already told}.' },
        tr: 'Mina, bu hikâyeyi bana çoktan anlattın! İki kere!', neden: 'Mina’nın beklemediği şey: Hikâyeyi çoktan biliyorsun. {already}, {have} ile üçüncü biçimin arasına girer.', ipucu: ['“Çoktan” {have} ile üçüncü biçimin arasına girer.'] },
      { id: 'o7', tur: 'diz', durum: 'Salonda reklamlar dönüyor, arkadaşın hâlâ bilet kuyruğunda. Mesaj atıyorsun.', tr: 'Film daha başlamadı. Koş!', parca: ['The film', 'hasn’t', 'started', 'yet.', 'Run!'], sahte: ['any more.', 'still'],
        neden: '{yet} olumsuz cümlenin sonunda: “daha başlamadı ama başlayacak”.', ipucu: ['“Daha” sona gider. {any more} deseydin film bir daha başlamazdı.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Yüz yıldır uyuyan bir prens uyandı. Yatağın başında sen varsın. Ona neyin hâlâ durduğunu, neyin artık olmadığını, neyin çoktan bittiğini anlat.',
        olcut: ['{still} ve {already} en az birer kere.', '{yet} ve {any more / no longer} en az birer kere.', 'Prens de bir şey soruyor.'], ornek: '“Good morning,” I said. “You’ve already missed breakfast. About thirty-six thousand times.” “Is my father still the king?” he asked. “There’s no king any more. There’s a car park.” He sat up. “Has my horse come back yet?” “No, but we no longer use horses.” “Are people still in love?” “Yes, that hasn’t changed.” He smiled and lay down again. “Then call me when the coffee’s ready.” I told him it was already on the table. We still haven’t found his crown.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yıl sonu yaklaşıyor. Ocakta kendine söz verdiklerinin listesini aç: neyi yaptın, neyi yapmadın, neyden vazgeçtin?', kariyer: 'Yöneticine bir projenin durumunu yaz: ne bitti, ne bitmedi, ne hâlâ bekliyor, neye artık gerek yok?',
        olcut: ['Bir {already} ve bir {yet}.', 'Bir {still}, tercihen olumsuzla.', 'Bir {any more} ya da {no longer}.'], ornek: 'Hi Ece, here’s where we are. We’ve already finished the first two parts, and the client likes them. We haven’t tested the app yet, but Deniz will start on Monday. I’m still waiting for the photos. The photographer still hasn’t answered my emails. We no longer need the second meeting room, so you can have it. The budget isn’t a problem any more, thanks to you.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Sabırsız bir çocuk ile yavaş bir pasta fırında konuşuyor. Çocuk soruyor, pasta cevap veriyor.',
        olcut: ['Çocuk en az iki kere {yet} ya da {still} dedi.', 'Pasta {not yet} ya da {already} dedi.', 'Komik bir son.'], ornek: 'Child: Are you ready yet? Cake: Not yet. I’m still flat. Child: You were flat an hour ago! Cake: I’m not flat any more on this side. Look! Child: Can I eat you now? Cake: You’ve already eaten the chocolate. I saw you. Child: I’m still hungry. Cake: Good. Then you won’t notice that I’m a bit black. Mum’s still on the phone.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Ekranlarda {Still loading}, kapıda {We’re not open yet}, uygulamada {You’ve already used this code} yazar. Üç örnek bul ya da hatırla. Sürüyor mu, bitti mi, bekleniyor mu?',
        olcut: ['Gerçek örnekler yakaladım.', 'Her kelimenin beklentisini açıkladım.', 'Kendi uyarımı yazdım.'], ornek: 'A website told me: You’ve already used this code. It means I did it before. A game says: Still loading. That one never ends. On a new cafe I read: Not open yet. So it’ll open soon. My own note on the fridge is: This cake no longer belongs to you.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Grandad’s ninety, but he ___ swims every morning.', secenek: ['still', ['yet', '{yet} olumsuz ve soru ister. Süren alışkanlık: {still}.'], ['any more', '{any more} olumsuz ister. Süren alışkanlık: {still}.']], tr: 'Dedem doksan yaşında ama hâlâ her sabah yüzer.', neden: 'Beklenmedik biçimde sürüyor: {still}, tek fiilin önünde.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'any more', fiil: 'any more', cumle: 'I’ve told her everything. It isn’t a secret ___.', cevap: ['any more', 'anymore', 'any longer'], tani: { 'no more': 'Olumsuzu {isn’t} taşıyor: {any more}.', yet: 'Sır eskiden vardı, bitti: {any more}.', still: '{still} “hâlâ” der. “Artık değil”: {any more}.' }, tr: 'Ona her şeyi anlattım. Artık sır değil.', neden: '{isn’t ... any more}: eskiden öyleydi, bitti. ABD’de bitişik yazılır: {anymore}.' },
      { id: 'h3', tur: 'sec', cumle: 'It’s only October, and the shops have ___ got New Year trees!', secenek: ['already', ['yet', '{yet} olumsuz ve soru ister. Beklenenden erken: {already}.'], ['any more', '{any more} olumsuz ister. Beklenenden erken: {already}.']], tr: 'Daha ekim ayındayız, dükkânlara çoktan yılbaşı ağaçları gelmiş!', neden: 'Beklenenden erken: {already}, {have} ile {got} arasında.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'eat', fiil: 'have / you / eat', cumle: '___ yet? There’s soup.', cevap: ['Have you eaten'], tani: { 'did you eat': 'ABD’de duyulur. Burada {have} ile: {Have you eaten}.', 'have you ate': '{have} yanında üçüncü biçim: {eaten}.', 'have you eat': '{have} yanında üçüncü biçim: {eaten}.', 'you have eaten': 'Soruda {have} öne geçer: {Have you eaten}.' }, tr: 'Yemek yedin mi? Çorba var.', neden: 'Soruda {yet}: “bugüne kadar oldu mu?” {Have you ... yet?}' },
      { id: 'h5', tur: 'sec', cumle: 'Mina doesn’t know the news ___. I’ll tell her tonight.', secenek: ['yet', ['any more', '{any more} “eskiden biliyordu” der. Bu akşam öğrenecek: {yet}.'], ['already', '{already} olumlu cümlede “çoktan” demek. “Daha”: {yet}.']], tr: 'Mina haberi daha bilmiyor. Ona bu akşam söyleyeceğim.', neden: 'Daha değil, ama yakında: {not ... yet}.' },
      { id: 'h6', tur: 'diz', tr: 'Hâlâ o şarkıyı unutamıyorum.', parca: ['I', 'still', 'can’t', 'forget', 'that song.'], sahte: ['yet', 'already'], neden: '{still} olumsuzun önünde: {I still can’t}.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: { still: 'Süren durum: {still}, cümlenin ortasında.', yet: 'Beklenen şey: {yet}, soruda ve olumsuzda, sonda.', already: 'Beklenenden erken: {already}, olumluda, ortada.', 'any more': 'Eskiden vardı, bitti: {not ... any more}.' }[o[1]] };
      },
      function () {
        var o = R.sec(KUR), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[7], fiil: o[1], tani: t, cumle: o[0] + '___' + o[5], cevap: [].concat(o[2]), tr: o[6], neden: '{still} olumsuzun önünde, {already} {have} arkasında, {no longer} fiilin önünde.' };
      },
      function () {
        var o = R.sec(DURUM);
        return { tur: 'sec', durum: o[0], cumle: o[1] + '___' + o[7], secenek: [o[2], [o[3], o[4]], [o[5], o[6]]], tr: o[8], neden: 'Olacak mı, bitti mi, erken mi, gecikti mi? Kelimeyi beklenti seçer.' };
      }
    ]
  });
})();
