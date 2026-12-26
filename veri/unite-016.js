/* Ünite 16: Past perfect continuous */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  var SURE = [['for two hours', 'iki saattir'], ['for an hour', 'bir saattir'], ['since nine o’clock', 'saat dokuzdan beri']];

  function kur() {
    var k = R.sec(O.kisiler), e = O.eylem();
    return { k: k, e: e, hv: k.uc ? 'has' : 'have', was: k.be === 'are' ? 'were' : 'was', ing: T.dil.ing(e.f), s: R.sec(SURE), z: k.k ? ['When you arrived', 'Sen geldiğinde'] : ['When I arrived', 'Ben geldiğimde'] };
  }
  function kisi(x) { return x.k.k ? '' : (x.k.trK || x.k.tr) + ' '; }
  function ozne(x) { return /^(My|We)\b/.test(x.k.en) ? x.k.en.charAt(0).toLowerCase() + x.k.en.slice(1) : x.k.en; }

  T.unite({
    no: 16,
    slogan: 'O ana kadar sürüyordu',
    kesif: {
      tur: 'tablo',
      giris: 'Otobüs bekliyorsun. Bekleyişi bir durakta, bir de akşam evde anlat. Hangi parça değişiyor, hangisi yerinde kalıyor?',
      gruplar: [['Ne zaman anlatıyorsun?', ['Şu an, durakta', 'Akşam, evde']], ['Ne kadar bekledin?', ['On dakika', 'Yarım saat', 'Bir saat']]],
      kur: function (s) {
        var en = ['ten minutes', 'half an hour', 'an hour'][s[1]], tr = ['On dakikadır', 'Yarım saattir', 'Bir saattir'][s[1]];
        return s[0]
          ? { durum: 'Otobüs geldi, gün bitti.', parca: ['When the bus came, I ', ['had been', 'p-be'], ' ', ['waiting', 'p-ing'], ' for ' + en + '.'], tr: 'Otobüs geldiğinde ' + tr.charAt(0).toLocaleLowerCase('tr') + tr.slice(1) + ' bekliyordum.' }
          : { durum: 'Otobüs hâlâ yok.', parca: ['I ', ['have been', 'p-be'], ' ', ['waiting', 'p-ing'], ' for ' + en + '.'], tr: tr + ' bekliyorum.' };
      },
      sonuc: 'Bekleyiş ve süresi aynı kaldı: {been waiting for ...}. Baktığın yer değişti: şu andan geriye {have been}, geçmişteki bir andan geriye {had been}.'
    },
    ogren: {
      sezdir: 'Dün akşam Mina’ya uğradın. Gözleri kıpkırmızıydı, tezgâhta soğan kabukları vardı. {She had been chopping onions.} Sen geldiğinde doğramıyordu, iş bitmişti. Ama izi hâlâ yüzündeydi.',
      mantik: [
        'Adı {past perfect continuous}: {had been} + {-ing}. Geçmişteki bir ana kadar **sürmüş** bir işi anlatır. Ünite 9’daki yapının bir adım geçmişe taşınmış hâlidir.',
        'İki yerde işe yarar: o anda gördüğün izi açıklarken ({Her eyes were red. She had been crying.}) ve bir olaya kadar ne kadar sürdüğünü söylerken ({I had been waiting for an hour when it came.}).'
      ],
      kurulum: [
        ['Olumlu', 'I had been working. / She had been running.', 'Bütün kişilerde aynı'],
        ['Olumsuz', 'They hadn’t been listening.', 'had + not + been'],
        ['Soru', 'How long had you been waiting?', 'had öznenin önünde']
      ],
      kullanim: [
        { ad: 'O anda görülen iz', ac: 'İş durmuştu ama etkisi ortadaydı.', gunluk: [['The children’s boots were wet. They had been playing by the river.', 'Çocukların botları ıslaktı. Nehir kenarında oynamışlardı.']], kariyer: [['His voice was almost gone. He’d been teaching all day.', 'Sesi neredeyse kısılmıştı. Bütün gün ders anlatmıştı.']] },
        { ad: 'Bir olaya kadar geçen süre', ac: '{for} ya da {since} ile, çoğunlukla {when} yanında.', gunluk: [['We’d been walking for two hours when we saw the sea.', 'Denizi gördüğümüzde iki saattir yürüyorduk.']], kariyer: [['She’d been working there for a year when they made her manager.', 'Müdür yapıldığında bir yıldır orada çalışıyordu.']] },
        { ad: 'have been ile had been', ac: 'Bugünden bakıyorsan {have been}, geçmişteki andan bakıyorsan {had been}.', gunluk: [['I’m tired. I’ve been painting.', 'Yorgunum. Boya yapıyordum.'], ['I was tired. I’d been painting.', 'Yorgundum. Boya yapmıştım.']], kariyer: [['The team looks happy. They’ve been celebrating.', 'Ekip mutlu görünüyor. Kutlama yapıyorlardı.'], ['The team looked happy. They’d been celebrating.', 'Ekip mutlu görünüyordu. Kutlama yapmışlardı.']] },
        { ad: 'was doing ile had been doing', ac: '{was raining}: tam o anda yağıyordu. {had been raining}: önceden yağmıştı ya da bir süredir yağıyordu.', gunluk: [['It was raining, so I opened my umbrella.', 'Yağmur yağıyordu, şemsiyemi açtım.'], ['It had been raining, so the grass was wet.', 'Yağmur yağmıştı, bu yüzden çimenler ıslaktı.']], kariyer: [['He was speaking when I walked in.', 'İçeri girdiğimde konuşuyordu.'], ['He’d been speaking for an hour when I walked in.', 'İçeri girdiğimde bir saattir konuşuyordu.']] },
        { ad: 'Durum fiilleri', ac: '{know, have} (sahip olmak), {be, like} burada da {-ing} almaz.', gunluk: [['We’d known each other for years before we became friends.', 'Arkadaş olmadan önce birbirimizi yıllardır tanıyorduk.']], kariyer: [['The company had had the same logo since 1970.', 'Şirket 1970’ten beri aynı logoyu kullanıyordu.']] }
      ],
      yazim: [
        ['I had been waiting → I’d been waiting', '’d arkasından been geliyorsa had’dir.']
      ],
      tuzaklar: [
        { yanlis: 'I was waiting for an hour when the bus came.', dogru: 'I had been waiting for an hour when the bus came.', neden: '“Otobüs geldiğinde bir saattir bekliyordum” derken “-yordu” {was} dedirtiyor. O ana kadar geçen süreyi {had been} taşır.' },
        { yanlis: 'He was tired because he has been working.', dogru: 'He was tired because he had been working.', neden: 'Yorgunluk geçmişte ({was}). Ondan öncesine {has} değil {had} götürür.' },
        { yanlis: 'They had working all day.', dogru: 'They had been working all day.', neden: '{had} ile {-ing} doğrudan yan yana gelmez. Aradaki köprü yine {been}.' },
        { yanlis: 'We had been knowing each other for years.', dogru: 'We had known each other for years.', neden: '“Yıllardır tanıyorduk” süren bir iş gibi duyulur. {know} durum fiili: {had known}.' },
        { yanlis: 'How long were you waiting when I called?', dogru: 'How long had you been waiting when I called?', neden: '{How long ... when} o ana kadar geçen süreyi sorar. {were} yalnızca o anı gösterir.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Mina’s hands were white. She had been baking.', durum: 'Mina’ya uğrayan arkadaşın bunu anlatıyor. Ne olmuş?', secenekTr: true,
        secenek: ['Mina hamur işiyle uğraşmış, un ellerinde kalmış.', ['Arkadaşı girdiğinde Mina tam hamur yoğuruyormuş.', 'O zaman {She was baking} denirdi. {had been baking} önceden süren işin izini anlatır.'], ['Mina birazdan ekmek yapacakmış.', 'İş henüz başlamamış olurdu. {had been} geçmişten de öncesine bakar.']],
        tr: 'Mina’nın elleri bembeyazdı. Hamur işiyle uğraşmıştı.', neden: '{were white} o anki iz, {had been baking} izin nedeni.', ipucu: ['Beyazlık neyin izi?', '{had been} + {-ing}: o andan önce süren iş.'] },
      { id: 'n2', tur: 'diz', durum: 'Doktorun kapısı sonunda açıldığında ne kadar geçmişti?', tr: 'Bir saattir bekliyorduk.', parca: ['We', 'had been', 'waiting', 'for', 'an hour.'], sahte: ['were', 'since'],
        neden: 'O ana kadar geçen süre: {had been waiting}. “Bir saat” miktar: {for}.', ipucu: ['“-yordu” deyince {were} akla gelir. Ama süre var.', '{for} mu, {since} mi? “Bir saat” ölçülür.'] },
      { id: 'n3', tur: 'sec', durum: 'Sabah çıktığında güneş vardı, yol ise ıslaktı.', cumle: 'The road was wet because it ___.',
        secenek: ['had been raining', ['has been raining', '{was wet} geçmişte. O andan öncesine {has} değil {had} götürür.'], ['had raining', '{had} ile {-ing} arasında {been} gerekir.']],
        tr: 'Yol ıslaktı çünkü yağmur yağmıştı.', neden: 'Islaklık, önceden süren yağmurun izi: {had been raining}.', ipucu: ['Anlatının anı {was}. Yağmur ondan önce.', '{had} + {been} + {-ing}.'] },
      { id: 'n4', tur: 'yaz', zaman: 'pastPerfectSurer', kok: 'drive', fiil: 'had been / drive', durum: 'Tatil yolunda araba bozuldu. O ana kadar beş saat yol almıştınız.', cumle: 'We ___ for five hours when the car broke down.', cevap: ['had been driving'],
        tr: 'Araba bozulduğunda beş saattir yoldaydık.', neden: 'Arızaya kadar süren iş: {had been driving}.', ipucu: ['{had} + {been} + {-ing}.', '{drive}: sondaki {-e} düşer.'] },
      { id: 'n5', tur: 'sec', durum: 'Pencereden baktın, tam o anda yağmur yağıyordu. Şemsiyeni aldın.', cumle: 'When I looked out, it ___, so I took my umbrella.',
        secenek: ['was raining', ['had raining', '{had} ile {-ing} arasında {been} gerekir; ayrıca yağmur tam o anda sürüyordu.'], ['has been raining', '{looked} geçmişte. {has} bugünden bakar.']],
        tr: 'Dışarı baktığımda yağmur yağıyordu, ben de şemsiyemi aldım.', neden: 'Yağmur tam o anda sürüyordu, süre söylenmiyor: {was raining}.', ipucu: ['Şemsiyeyi neden aldın? O anda ne oluyordu?', 'Süre ya da iz yoksa {was} + {-ing} yeter.'] },
      { id: 'n6', tur: 'diz', durum: 'Geçen haftayı anlatıyorsun. Geceler kötü geçmişti.', tr: 'Yorgundum çünkü iyi uyumuyordum.', parca: ['I was tired', 'because', 'I hadn’t been', 'sleeping', 'well.'], sahte: ['I haven’t been'],
        neden: 'Yorgunluk geçmişte, nedeni ondan önce sürüyordu: {hadn’t been sleeping}.', ipucu: ['{was tired} geçmişte. Öncesi {have} mi, {had} mi?', 'Olumsuzda {not}, {had} ile {been} arasında.'] },
      { id: 'n7', tur: 'yaz', zaman: 'pastPerfect', kok: 'know', fiil: 'had / know', durum: 'Evlenmeden önce uzun yıllar arkadaştınız.', cumle: 'We got married in 2010. We ___ each other for years.', cevap: ['had known'],
        tani: { 'had been knowing': 'Süreyi doğru gördün. {know} durum fiili olduğu için burada da {-ing} almaz: {had known}.', knew: '{knew} tek başına “yıllardır” bilgisini taşımaz. O ana kadarki süre için {had known}.' },
        tr: '2010’da evlendik. Birbirimizi yıllardır tanıyorduk.', neden: 'Süre var, fiil durum fiili: {had known}.', ipucu: ['{know} {-ing} alır mıydı?', '{had} + üçüncü biçim.'] },
      { id: 'n8', tur: 'sec', durum: 'Arkadaşların sonunda ev buldu. Aramanın ne kadar sürdüğünü soruyorsun.', cumle: 'How long ___ when you found the house?',
        secenek: ['had you been looking', ['were you looking', '{were} yalnızca o anı gösterir. {How long ... when} o ana kadarki süreyi sorar.'], ['have you been looking', '{found} geçmişte. {have} bugünden bakar.']],
        tr: 'Evi bulduğunuzda ne zamandır arıyordunuz?', neden: 'Bulma anına kadar geçen süre: {had you been looking}.', ipucu: ['{found} geçmişte bir an.', '{had} + özne + {been} + {-ing}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'pastPerfectSurer', kok: 'carry', fiil: 'had been / carry', durum: 'Nora dün akşamki hâlini soruyor. Bütün gün koli taşımıştın.', diyalog: [['Nora', 'You looked exhausted last night!'], ['Sen', 'I was. I ___ boxes all day.']], cevap: ['had been carrying'],
        tr: 'Öyleydim. Bütün gün koli taşımıştım.', neden: 'Dün akşamki yorgunluğun nedeni ondan önce sürdü: {had been carrying}.', ipucu: ['{was} geçmişte. Koliler ondan önce.'] },
      { id: 'o2', tur: 'yaz', zaman: 'pastPerfectSurer', kok: 'practise', fiil: 'you / had been / practise', durum: 'Sam dün ehliyet sınavını geçti. O güne kadarki hazırlığını sor.', diyalog: [['Sam', 'I passed my driving test yesterday!'], ['Sen', 'Well done! How long ___ for it?'], ['Sam', 'For about six months.']], cevap: ['had you been practising', 'had you been practicing'],
        tr: 'Tebrikler! Ona ne zamandır çalışıyordun?', neden: 'Sınav gününe kadar geçen süre: {had you been practising}.', ipucu: ['Sınav dün bitti. Süre o güne kadar.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem dünkü bekleyişini anlatıyor.', diyalog: [['Kerem', '{I was waiting for an hour when you called} dedim.', 'tr'], ['Mina', 'Süre söylediysen {was} az kalıyor bence.', 'tr']],
        secenek: ['Mina haklı. {I had been waiting for an hour when you called} olmalı.', ['Kerem haklı. “Bekliyordum” {was waiting} demektir.', 'Süresiz söyleseydi doğruydu: {I was waiting when you called.} {for an hour} o ana kadar geçen süreyi ekliyor.'], ['İkisi de değil. {I have been waiting for an hour when you called} olmalı.', '{called} geçmişte. {have been} bugünden bakar.']],
        tr: 'Sen aradığında bir saattir bekliyordum.', neden: '{when} ile verilen ana kadar geçen süreyi {had been} + {-ing} söyler.', ipucu: ['{for an hour} olmasaydı ne derdin?'] },
      { id: 'o4', tur: 'uret', kontrol: 'pastPerfectSurer', enAz: 3, durum: 'Hikâyeyi sürdür: Eve vardığında evdekilerin hâli nasıldı, sen gelmeden önce neyle uğraşmışlardı, ne kadar sürmüştü?', diyalog: [['Nora', 'What was it like when you got home?'], ['Sen', '...']],
        olcut: ['O anki hâli {was/were} ile anlattım.', 'Nedenini {had been} + {-ing} ile söyledim.', 'Bir yerde süre verdim.'], ornek: 'Everyone was covered in flour. They had been making pizza since five o’clock. My father was asleep on the sofa. He had been cleaning the oven for an hour!' },
      { id: 'o5', tur: 'sec', durum: 'Kerem’le buluşmaya bir saat geç kaldınız.', diyalog: [['Ece', 'Why was Kerem so angry?'], ['Sen', 'Because he ___ for us for an hour.']],
        secenek: ['had been waiting', ['has been waiting', '{was angry} geçmişte. O andan öncesine {had} götürür.'], ['had been wait', '{been} tamam ama fiil {-ing} almamış.']],
        tr: 'Çünkü bir saattir bizi bekliyordu.', neden: 'Kızgınlığa kadar süren bekleyiş: {had been waiting}.', ipucu: ['Ece {was} ile sordu. Öncesi hangi yardımcı fiille?'] },
      { id: 'o6', tur: 'yaz', zaman: 'pastPerfectSurer', kok: 'work', fiil: 'had been / work', durum: 'Bilgisayar öğlen birden kapandı. Sabahtan beri hiçbir sorun yoktu.', diyalog: [['Müdür', 'Why did the computer stop?'], ['Sen', 'I don’t know. It ___ perfectly all morning.']], cevap: ['had been working'],
        tr: 'Bilmiyorum. Bütün sabah kusursuz çalışıyordu.', neden: 'Kapanma anına kadar süren durum: {had been working}.', ipucu: ['{all morning}: kapanma anına kadar geçen süre.'] },
      { id: 'o7', tur: 'diz', durum: 'Gece gelen telefonu anlatıyorsun.', tr: 'Telefon çaldığında iki saattir uyuyordum.', parca: ['I had been', 'sleeping', 'for two hours', 'when', 'the phone rang.'], sahte: ['I was'], alternatif: ['When the phone rang I had been sleeping for two hours'],
        neden: 'Telefona kadar geçen süre: {had been sleeping}. Çalma kısa olay: {rang}.', ipucu: ['“İki saattir” söylenmeseydi {I was} yeterdi.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', kontrol: 'pastPerfectSurer', enAz: 6, durum: 'Üç an düşün: yorgun, kirli ya da mutlu olduğun üç an. Her birinde önce hâlini, sonra o ana kadar neyle uğraştığını söyle.',
        olcut: ['Hâlimi {was} ile anlattım.', 'Uğraşı {had been} + {-ing} ile söyledim.', 'Durum fiillerine {-ing} eklemedim.'], ornek: 'My back hurt. I had been working in the garden. My shoes were full of sand. We had been walking on the beach. I was very happy. I had been talking to an old friend for hours.' },
      { id: 'z2', tur: 'uret', kontrol: 'pastPerfectSurer', enAz: 5, gunluk: 'Uzun bekleyişin ya da uzun arayışın sonunda gelen güzel bir anı anlat: ne zamandır bekliyordun, o an ne oldu, sonra ne yaptın?', kariyer: 'Uzun süren bir işin sonuçlandığı günü anlat: ekip ne zamandır uğraşıyordu, o gün ne oldu, sonra ne yaptınız?',
        olcut: ['{for} ya da {since} ile süre verdim.', '{when} ile o anı bağladım.', 'Sonrasını past simple ile sırayla anlattım.'], ornek: 'We had been working on the bridge for three years. We hadn’t been sleeping much. One morning the last piece arrived. When we put it in place, everybody stopped and looked. Then somebody started to sing.' },
      { id: 'z3', tur: 'uret', kontrol: 'pastPerfectSurer', enAz: 4, durum: 'Aynı bekleyişi üç kez anlat: önce hâlâ beklerken, sonra telefon tam o sırada çalmış gibi, son olarak iş bittikten sonra. Hangi biçim hangisine uydu?',
        olcut: ['{have been waiting}, {was waiting} ve {had been waiting} geçti.', 'Süreyi yalnızca perfect biçimlerle söyledim.', 'Farkı kendime sesli açıkladım.'], ornek: 'I’ve been waiting for forty minutes, and I’m cold. I was waiting at the gate when you called. The bus finally came. I had been waiting for an hour.' },
      { id: 'z4', tur: 'uret', kontrol: 'pastPerfectSurer', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir biyografide, haberde ya da film özetinde {had been} + {-ing} geçen bir cümle bul. Bulamazsan sevdiğin bir hikâye kahramanını anlat: hikâye başladığında ne zamandır ne yapıyordu?',
        olcut: ['O anı ve ondan önce süren işi ayırdım.', '{had been} sonrası {-ing} mi, üçüncü biçim mi diye baktım (üçüncü biçim edilgendir, Ünite 43).', 'Aynı kalıpla kendimden bir cümle kurdum.'], ornek: 'When the story begins, the girl had been living with her aunt for a year. When I found this town, I had been looking for a quiet place for ages.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Her eyes were red. ___?', secenek: ['Had she been crying', ['Had she crying', '{had} ile {-ing} arasında {been} gerekir.'], ['Had she been cry', '{been} tamam ama fiil {-ing} almamış.'], ['Has she been crying', '{were red} geçmişte. {Has} bugünden bakar.']], tr: 'Gözleri kızarmıştı. Ağlamış mıydı?', neden: 'O anki izin nedeni soruluyor: {Had she been crying}.' },
      { id: 'h2', tur: 'yaz', zaman: 'pastPerfectSurer', kok: 'live', fiil: 'had been / live', cumle: 'They ___ there for a year when they bought the house.', cevap: ['had been living', 'had lived'], tr: 'Evi satın aldıklarında bir yıldır orada yaşıyorlardı.', neden: 'Satın alma anına kadar: {had been living}. {live} ile {had lived} de olur.' },
      { id: 'h3', tur: 'sec', cumle: 'I lost my watch last week. I ___ it for twenty years.', secenek: ['had had', ['had been having', 'Buradaki {have} sahip olmak. Durum fiili {-ing} almaz.'], ['have had', 'Saat artık sende değil. Kaybettiğin andan geriye {had} bakar.'], ['was having', '{have} burada durum fiili. {was -ing} süreyi de taşımaz.']], tr: 'Geçen hafta saatimi kaybettim. Yirmi yıldır bendeydi.', neden: 'Kaybedene kadar süren sahiplik: {had had}.' },
      { id: 'h4', tur: 'yaz', zaman: 'pastPerfectSurer', kok: 'snow', fiil: 'had been / snow', cumle: 'The sky was blue, but everything was white. It ___ all night.', cevap: ['had been snowing'], tr: 'Gökyüzü maviydi ama her yer beyazdı. Bütün gece kar yağmıştı.', neden: 'O sabahtan önce süren kar: {had been snowing}.' },
      { id: 'h5', tur: 'sec', cumle: 'The children were dirty because they ___ in the garden.', secenek: ['had been playing', ['have been playing', '{were dirty} geçmişte. O andan öncesine {had} götürür.'], ['had playing', '{had} ile {-ing} arasında {been} gerekir.'], ['had been play', '{been} tamam ama fiil {-ing} almamış.']], tr: 'Çocuklar kirliydi çünkü bahçede oynamışlardı.', neden: 'Kirin nedeni önceden süren oyun: {had been playing}.' },
      { id: 'h6', tur: 'diz', tr: 'Öğleden beri çalışıyorlardı.', parca: ['They', 'had been', 'working', 'since', 'lunchtime.'], sahte: ['were', 'for'], neden: 'Geçmişteki bir ana kadar geçen süre: {had been working since}.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'pastPerfectSurer', kok: x.e.f, fiil: 'had been / ' + x.e.f, cumle: x.z[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + ' ' + x.s[0] + '.', cevap: ['had been ' + x.ing], tr: x.z[1] + ' ' + kisi(x) + x.s[1] + ' ' + O.tr.surerdi(x.e, x.k.k) + '.', neden: 'O ana kadar geçen süre söyleniyor: {had been} + {' + x.ing + '}.' };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: x.z[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + ' ' + x.s[0] + '.',
          secenek: ['had been ' + x.ing, [x.hv + ' been ' + x.ing, 'Geliş geçmişte. {' + x.hv + '} bugünden bakar, burada {had} gerekir.'], ['had ' + x.ing, '{had} ile {-ing} arasında {been} gerekir.'], [x.was + ' ' + x.ing, '{' + x.was + '} yalnızca o anı gösterir. {' + x.s[0] + '} o ana kadarki süreyi ekliyor.']],
          tr: x.z[1] + ' ' + kisi(x) + x.s[1] + ' ' + O.tr.surerdi(x.e, x.k.k) + '.', neden: 'Geçmişteki an + ona kadarki süre: {had been} + {-ing}.' };
      },
      function () {
        var k = R.sec(O.kisiler.filter(function (x) { return x.uc; })), e = O.eylem(), ad = /^My/.test(k.en) ? 'my' + k.en.slice(2) : k.en;
        return { tur: 'yaz', zaman: 'pastPerfectSurer', kok: e.f, fiil: ad + ' / had been / ' + e.f, cumle: 'How long ___ ' + e.son + ' when you called?', cevap: ['had ' + ad + ' been ' + T.dil.ing(e.f)], tr: 'Sen aradığında ' + (k.trK || k.tr) + ' ne zamandır ' + O.tr.surerdi(e) + '?', neden: 'Aramaya kadar geçen süre: {had ' + ad + ' been} + {-ing}.' };
      }
    ]
  });
})();
