/* Ünite 9: Present perfect continuous */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  var SURE = [['for two hours', 'iki saattir'], ['since nine o’clock', 'saat dokuzdan beri'], ['for an hour', 'bir saattir']];

  function kur() {
    var k = R.sec(O.kisiler), e = O.eylem(), hv = k.uc ? 'has' : 'have';
    return { k: k, e: e, hv: hv, ters: hv === 'has' ? 'have' : 'has', ing: T.dil.ing(e.f), yalin: k.uc ? T.dil.ekS(e.f) : e.f, z: R.sec(SURE) };
  }
  function kisi(x) { return x.k.k ? '' : x.k.tr + ' '; }
  /* "Ece iki saattir akşam yemeği pişiriyor" */
  function tr(x) { return O.bas(kisi(x) + x.z[1] + ' ' + O.tr.surer(x.e, x.k.k)) + '.'; }
  function neden(x) { return 'Süre söyleniyor ve iş hâlâ sürüyor: {' + x.hv + ' been} + {' + x.ing + '}.'; }

  T.unite({
    no: 9,
    slogan: 'Ne zamandır sürüyor?',
    kesif: {
      tur: 'suredir',
      giris: 'Saati ilerlet, yağmuru durdur, süreyi iki ayrı yoldan söyle. Üstteki cümle neyi söylüyor, alttaki ona ne ekliyor?',
      sonuc: 'Üstteki cümle yalnızca **şu anı** gösterdi. Alttaki geriye uzandı ve süreyi söyledi: {has been} + {-ing}. Yağmur durduktan sonra bile izini anlatmak için geçerli kaldı.'
    },
    ogren: {
      sezdir: 'Arkadaşın yarım saat geç geldi. {I’ve been waiting for half an hour!} Beklediğini zaten görüyor. Senin söylemek istediğin, bu bekleyişin **ne kadar uzadığı**.',
      mantik: [
        'Adı {present perfect continuous}: {have/has been} + {-ing}. Geçmişte başlayıp şu ana kadar uzanan bir işi anlatır. İş ya hâlâ sürüyordur ya da az önce bitmiştir.',
        '“İki saattir çalışıyorum” derken Türkçe yine “-yor” kullanır. İngilizcede süre söylediğin an {I am working} yetmez: {I’ve been working for two hours.}'
      ],
      kurulum: [
        ['Olumlu', 'I have been working. / She has been working.', 'have/has + been + -ing'],
        ['Olumsuz', 'I haven’t been sleeping well.', 'not, have/has’tan sonra'],
        ['Soru', 'Have you been waiting long? / How long has it been raining?', 'have/has öznenin önünde']
      ],
      kullanim: [
        { ad: 'Hâlâ süren işin süresi', ac: '{for} + ne kadar: {for two hours, for years}. {since} + ne zamandan beri: {since Monday, since 2020}. Soru: {How long ... ?}', gunluk: [['We’ve been driving for five hours.', 'Beş saattir yoldayız.'], ['How long have you been learning English?', 'Ne zamandır İngilizce öğreniyorsun?']], kariyer: [['She’s been talking to that client since ten.', 'Saat ondan beri o müşteriyle konuşuyor.'], ['They’ve been building the bridge for three years.', 'Köprüyü üç yıldır yapıyorlar.']] },
        { ad: 'Yeni biten, izi duran iş', ac: 'İş durmuş olabilir. Yorgunluğu, kiri, kokusu hâlâ orada.', gunluk: [['Your hands are dirty. Have you been gardening?', 'Ellerin kirli. Bahçeyle mi uğraştın?'], ['I’m hot because I’ve been running.', 'Koştuğum için terledim.']], kariyer: [['Sorry about the noise. We’ve been moving the desks.', 'Gürültü için kusura bakma. Masaları taşıyorduk.']] },
        { ad: 'Bir süredir tekrarlanan iş', ac: 'Kesintisiz olması gerekmez. Ara ara, ama o zamandan beri.', gunluk: [['He’s been playing chess since he was six.', 'Altı yaşından beri satranç oynuyor.']], kariyer: [['I’ve been taking online courses recently.', 'Son zamanlarda çevrimiçi kurslara katılıyorum.']] },
        { ad: 'I’m doing ile farkı', ac: '{I’m working} yalnızca şu ana bakar. {I’ve been working} geriye uzanır.', gunluk: [['Take an umbrella. It’s raining.', 'Şemsiye al. Yağmur yağıyor.'], ['Be careful, the road is wet. It’s been raining.', 'Dikkat et, yol ıslak. Yağmur yağmış.']], kariyer: [['Don’t come in. We’re having a meeting.', 'İçeri girme. Toplantıdayız.'], ['We’re tired. We’ve been having meetings all day.', 'Yorgunuz. Bütün gün toplantı yaptık.']] }
      ],
      yazim: [
        ['he’s been working = he has been working', 'Buradaki ’s, is değil has. Arkasından been geliyorsa has’tır.'],
        ['drive → been driving, run → been running', '-ing yazım kuralları Ünite 1 ile aynı.']
      ],
      tuzaklar: [
        { yanlis: 'I am waiting for two hours.', dogru: 'I’ve been waiting for two hours.', neden: '“İki saattir bekliyorum” cümlesindeki “-yorum” {I am} dedirtiyor. Süre girdiği an {have been} gerekir.' },
        { yanlis: 'How long are you learning English?', dogru: 'How long have you been learning English?', neden: '“Ne zamandır öğreniyorsun?” geçmişten bugüne uzanan süreyi sorar. {are} yalnızca şu ana bakar.' },
        { yanlis: 'It has raining all day.', dogru: 'It has been raining all day.', neden: '{has} ile {-ing} doğrudan yan yana gelmez. Aradaki köprü {been}.' },
        { yanlis: 'I’ve been waiting since two hours.', dogru: 'I’ve been waiting for two hours.', neden: '“İki saattir” bir miktar: {for}. {since} bir başlangıç noktası ister: {since two o’clock}.' },
        { yanlis: 'She has been work here since May.', dogru: 'She has been working here since May.', neden: '{been} tamam ama fiil {-ing} almadan “sürüyor” anlamı çıkmaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Deniz has been working in the garden.', durum: 'Deniz içeri giriyor, elleri toprak içinde. Annesi bunu söylüyor. Ne anladın?', secenekTr: true,
        secenek: ['Bir süredir bahçede çalışıyormuş; toprak bunun izi.', ['Mesleği bahçıvanlık.', 'Meslek olsaydı genel düzenle anlatılırdı: {Deniz works in a garden.}'], ['Birazdan bahçede çalışacak.', 'İş henüz başlamamış olurdu. {has been working} geçmişte başlamış bir işi anlatır.']],
        tr: 'Deniz bahçede çalışıyordu.', neden: '{has been working}: şu ana kadar uzanan iş, izi ellerinde.', ipucu: ['İş ne zaman başladı: önceden mi, sonra mı?', 'Ellerindeki toprak neyin izi?'] },
      { id: 'n2', tur: 'diz', durum: 'Duraktasınız. Geç kalan arkadaşına mesaj yazıyorsun.', tr: 'Bir saattir bekliyoruz!', parca: ['We', 'have been', 'waiting', 'for', 'an hour!'], sahte: ['are', 'since'],
        neden: 'Süre var: {have been waiting}. “Bir saat” bir miktar: {for}.', ipucu: ['Süre söylüyorsun. {are} yeter mi?', '“Bir saat” miktar mı, başlangıç noktası mı?'] },
      { id: 'n3', tur: 'sec', durum: 'Sabahtan beri camdan aynı manzara.', cumle: 'It ___ since this morning.',
        secenek: ['has been raining', ['is raining', '{is raining} yalnızca şu anı gösterir. {since this morning} sabahtan bugüne uzanan süreyi söylüyor.'], ['rains', '{rains} genel iklimi anlatır.']],
        tr: 'Sabahtan beri yağmur yağıyor.', neden: '{since} başlangıcı verdi. İş hâlâ sürüyor: {has been} + {-ing}.', ipucu: ['{since this morning}: sabahtan beri.', 'Süre varsa {is} yetmez.'] },
      { id: 'n4', tur: 'yaz', zaman: 'perfectSurer', kok: 'cry', fiil: 'you / have been / cry', durum: 'Arkadaşının gözleri kıpkırmızı. Meğer soğan doğramış.', cumle: 'Your eyes are red. ___?', cevap: ['Have you been crying'],
        tr: 'Gözlerin kızarmış. Ağladın mı?', neden: 'Kızarıklık, az önceki işin izi. Soruda {have} öne geçer: {have you been crying}.', ipucu: ['{have} + özne + {been} + {-ing}.', '{cry}: {y} yerinde kalır, {crying}.'] },
      { id: 'n5', tur: 'sec', durum: 'Kendi öğrenme serüvenini anlatıyorsun. Başlangıç yılın 2022.', cumle: 'I’ve been learning English ___ 2022.',
        secenek: ['since', ['for', '{for} bir miktar ister: {for three years}. 2022 ise bir başlangıç noktası.'], ['during', '{during} bir dönemin içini anlatır. “-den beri” için {since} gerekir.']],
        tr: '2022’den beri İngilizce öğreniyorum.', neden: '2022 bir süre değil, takvimdeki başlangıç noktası. Başlangıcı {since} gösterir, süreyi {for}.', ipucu: ['2022 bir miktar mı, bir nokta mı?', '“-den beri” hangisi?'] },
      { id: 'n6', tur: 'diz', durum: 'Yeni komşunla tanışıyorsun.', tr: 'Ne zamandır burada yaşıyorsun?', parca: ['How long', 'have', 'you', 'been', 'living', 'here?'], sahte: ['are'],
        neden: 'Süre sorusu: {How long have you been} + {-ing}. {are} yalnızca şu ana bakar.', ipucu: ['{How long} süre sorar. Yardımcı fiil {are} mı, {have} mi?', '{have} + {you} + {been} + {-ing}.'] },
      { id: 'n7', tur: 'yaz', zaman: 'perfectSurer', kok: 'drive', fiil: 'have been / drive', durum: 'Kerem sabah erkenden yola çıktı. Yeni vardı, gözleri kapanıyor.', cumle: 'Kerem is very tired. He ___ all day.', cevap: ['has been driving'],
        tr: 'Kerem çok yorgun. Bütün gün araba kullandı.', neden: 'Yorgunluk, gün boyu süren işin izi: {has been driving}.', ipucu: ['{He} ile {have} mi, {has} mi?', '{drive}: sondaki {-e} düşer.'] },
      { id: 'n8', tur: 'sec', durum: 'Telefonun geçen haftadan beri kendiliğinden kapanıyor.', cumle: 'My phone ___ properly since last week.',
        secenek: ['hasn’t been working', ['isn’t working', 'Yalnızca şu an için doğru olurdu. {since last week} geçen haftadan bugüne uzanan süreyi istiyor.'], ['hasn’t been work', '{been} tamam ama fiil {-ing} almamış.']],
        tr: 'Telefonum geçen haftadan beri düzgün çalışmıyor.', neden: 'Süren bir sorunun süresi: {hasn’t been} + {-ing}.', ipucu: ['{since} gördün. Hangi yapı geriye uzanır?', '{hasn’t} + {been} + {-ing}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'perfectSurer', kok: 'work', fiil: 'have been / work', durum: 'Garajdan çıktın, üstün başın yağ içinde. Nora şaşkın.', diyalog: [['Nora', 'Why are your clothes so dirty?'], ['Sen', 'I ___ in the garage.']], cevap: ['have been working'],
        tr: 'Garajda çalışıyordum.', neden: 'Yağ lekeleri az önceki işin izi: {have been working}.', ipucu: ['Şu an garajda değilsin ama izi üstünde.'] },
      { id: 'o2', tur: 'yaz', zaman: 'perfectSurer', kok: 'play', fiil: 'you / have been / play', durum: 'Sam piyano çalıyor. Ne zamandır çaldığını sor.', diyalog: [['Sen', 'You’re very good! How long ___ the piano?'], ['Sam', 'Since I was ten.']], cevap: ['have you been playing'],
        tr: 'Çok iyisin! Ne zamandır piyano çalıyorsun?', neden: 'Sam {since} ile cevap verdi: süre soruluyor.', ipucu: ['Sam’in cevabı bir başlangıç noktası. {are you playing} süreyi sorar mı?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem yeni tanıştığı birine kurduğu cümleyi düşünüyor.', diyalog: [['Kerem', '{I’m living here for five years} dedim.', 'tr'], ['Mina', 'Süre söylediysen {I’m} yetmez bence.', 'tr']],
        secenek: ['Mina haklı. {I’ve been living here for five years} olmalı.', ['Kerem haklı. Hâlâ orada yaşadığına göre {I’m living} doğru.', 'Hâlâ yaşıyor olması doğru. Ama {for five years} geriye uzanan süreyi ekliyor ve {have been} istiyor.'], ['İkisi de değil. {I live here for five years} olmalı.', 'Yalın fiil genel durumu anlatır, süreyi taşımaz.']],
        tr: 'Beş yıldır burada yaşıyorum.', neden: 'Süre + hâlâ süren durum = {have been} + {-ing}. {live} ve {work} ile {I’ve lived here for five years} de denebilir.', ipucu: ['{for five years} cümleye ne ekliyor?'] },
      { id: 'o4', tur: 'uret', kontrol: 'perfectSurer', enAz: 2, durum: 'Nora’ya neden yorgun olduğunu açıkla: neyle uğraşıyordun, ne zamandır sürüyor?', diyalog: [['Nora', 'You look tired!'], ['Sen', '...']],
        olcut: ['{have been} + {-ing} kullandım.', '{for} veya {since} ile süre verdim.', 'Şimdi ne yapmak istediğimi de söyledim.'], ornek: 'I am! I’ve been painting my room since eight o’clock. I’ve been working without a break, and now I need some tea.' },
      { id: 'o5', tur: 'sec', durum: 'Ece perdeyi açtı. Yağmur yok ama yerler parlıyor.', diyalog: [['Ece', 'Is it raining?'], ['Sen', 'No, but it ___. Look at the street.']],
        secenek: ['has been raining', ['is raining', 'Az önce {No} dedin. Şu an yağmıyor.'], ['rains', '{rains} genel iklimi anlatır. Sokağın ıslaklığını açıklamaz.']],
        tr: 'Hayır ama yağmış. Sokağa bak.', neden: 'Yağmur durdu, izi sokakta: {has been raining}.', ipucu: ['Şu an yağmıyor. Islaklık neyin izi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'perfectSurer', kok: 'talk', fiil: 'have been / talk', durum: 'Mina bir saattir aynı müşteriyle telefonda.', diyalog: [['Müdür', 'Is Mina still on the phone?'], ['Sen', 'Yes. She ___ to that customer for an hour.']], cevap: ['has been talking'],
        tr: 'Evet. Bir saattir o müşteriyle konuşuyor.', neden: 'Hâlâ sürüyor ve süresi söyleniyor: {has been talking}.', ipucu: ['{for an hour} varken {is talking} yeter mi?'] },
      { id: 'o7', tur: 'diz', durum: 'Bir müzisyen kendini tanıtıyor.', tr: 'Dokuz yaşımdan beri gitar çalıyorum.', parca: ['I’ve', 'been', 'playing', 'the guitar', 'since', 'I was nine.'], sahte: ['for'],
        neden: '“Dokuz yaşımdan beri” bir başlangıç noktası: {since} + past simple cümle.', ipucu: ['{I was nine} bir miktar mı, bir başlangıç mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', kontrol: 'perfectSurer', enAz: 4, durum: 'Hayatında uzun süredir sürdürdüğün üç şeyi anlat: bir alışkanlık, bir uğraş, bir iş. Ne zamandır sürüyor? Birinde {for}, birinde {since} kullan.',
        olcut: ['Üçü de gerçekten sürüyor.', '{for} yanında miktar, {since} yanında başlangıç var.', '{know, have} gibi durum fiillerine {-ing} eklemedim.'], ornek: 'I’ve been drinking tea without sugar for ten years. I’ve been learning English since last winter. I’ve been teaching music since 2015. It still makes me happy.' },
      { id: 'z2', tur: 'uret', kontrol: 'perfectSurer', enAz: 4, gunluk: 'Uzun süredir konuşmadığın bir arkadaşın arıyor: “Görüşmeyeli neler yapıyorsun?” Neyle uğraştığını, ne zamandır sürdüğünü ve onun ne yaptığını sor.', kariyer: 'Ekibe yeni katılan birine süren işleri anlat: kim neyle uğraşıyor, ne zamandır? Sonra ona ne zamandır bu işi yaptığını sor.',
        olcut: ['En az bir cümlemin öznesi {he/she} ve {has been} doğru.', '{How long have you been ... ?} ile soru sordum.', 'Konuşmayı baştan sona sesli yaptım.'], ornek: 'I’ve been working on an old boat since spring. My brother has been helping me. We’ve been sleeping in the garage! And you? What have you been doing? How long have you been living there?' },
      { id: 'z3', tur: 'uret', kontrol: 'perfectSurer', enAz: 3, durum: 'Dedektif ol. Çevrendeki insanlarda ya da eşyalarda üç iz bul veya hayal et: ıslak saç, boyalı parmak, dağınık masa... Her birinin ardındaki işi söyle.',
        olcut: ['Önce izi, sonra işi söyledim.', '{has been} ve {have been} özneye uyuyor.', 'Bitmiş bir sonuç değil, bir uğraş anlattım.'], ornek: 'Her hair is wet. She’s been swimming. His fingers are blue. He’s been painting. My desk is full of paper because I’ve been looking for an old letter.' },
      { id: 'z4', tur: 'uret', kontrol: 'perfectSurer', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir kafe tabelası, ürün kutusu veya site tanıtımında {since 1985} ya da {for 20 years} gibi bir süre bul. O işletme ne zamandır ne yapıyor? Tam cümleyle anlat, sonra kendin için benzer bir cümle kur.',
        olcut: ['Gerçek bir süre ifadesi buldum.', 'Gizli fiili ben ekledim.', '{for} ve {since} seçimimin nedenini söyledim.'], ornek: 'Fresh bread since 1985 → They have been baking bread since 1985. I’ve been buying my bread there for five years.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'She ___ maths at this school since 2015.', secenek: ['has been teaching', ['is teaching', '{since 2015} geriye uzanan süreyi istiyor. {is teaching} yalnızca şu ana bakar.'], ['teaches', 'Yalın biçim genel durumu anlatır, süreyi taşımaz.'], ['has teaching', '{has} ile {-ing} arasında {been} gerekir.']], tr: '2015’ten beri bu okulda matematik öğretiyor.', neden: 'Başlangıcı belli, hâlâ süren bir iş.' },
      { id: 'h2', tur: 'yaz', zaman: 'perfectSurer', kok: 'look', fiil: 'have been / look', cumle: 'There you are! I ___ for you since lunch.', cevap: ['have been looking'], tr: 'İşte buradasın! Öğle yemeğinden beri seni arıyorum.', neden: '{since lunch}: aramanın başlangıcı. {have been looking}.' },
      { id: 'h3', tur: 'sec', cumle: 'I’m out of breath because I ___.', secenek: ['have been running', ['run', 'Yalın biçim alışkanlık anlatır. Nefes nefese oluşun az önceki koşunun izi.'], ['have running', '{have} ile {-ing} arasında {been} gerekir.'], ['am run', '{am} ile yalın fiil yan yana gelmez.']], tr: 'Nefes nefeseyim çünkü koşuyordum.', neden: 'Yeni biten işin izi hâlâ üstünde.' },
      { id: 'h4', tur: 'yaz', zaman: 'perfectSurer', kok: 'argue', fiil: 'have been / argue', cumle: 'Those two ___ since yesterday.', cevap: ['have been arguing'], tani: { 'have been argueing': 'Yapı doğru. Yazımda {-ue} sonundaki {e} düşer: {arguing}.' }, tr: 'O ikisi dünden beri tartışıyor.', neden: '{Those two} = {they}: {have been arguing}.' },
      { id: 'h5', tur: 'sec', cumle: 'They’ve been building that hotel ___ three years.', secenek: ['for', ['since', '{since} başlangıç noktası ister: {since 2021}. “Üç yıl” bir miktar.'], ['ago', '{ago} geriye sayar ve past simple ister: {three years ago}.'], ['during', '{during} bir dönemin içini anlatır, süreyi ölçmez.']], tr: 'O oteli üç yıldır yapıyorlar.', neden: '“Üç yıl” bir miktar: {for}.' },
      { id: 'h6', tur: 'diz', tr: 'Bütün sabah telefon çalıyor.', parca: ['The phone', 'has been', 'ringing', 'all morning.'], sahte: ['is'], neden: '{all morning}: sabahtan şu ana kadar. Süre varsa {has been}.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'perfectSurer', kok: x.e.f, fiil: 'have been / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.', cevap: [x.hv + ' been ' + x.ing], tr: tr(x), neden: neden(x) };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.',
          secenek: [x.hv + ' been ' + x.ing, [x.k.be + ' ' + x.ing, 'Yalnızca şu ana bakar. {' + x.z[0] + '} geriye uzanan süreyi istiyor.'], [x.hv + ' ' + x.ing, '{' + x.hv + '} ile {-ing} arasında {been} gerekir.'], [x.ters + ' been ' + x.ing, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.hv + '} uyar.']],
          tr: tr(x), neden: neden(x) };
      },
      function () {
        var k = R.sec(O.kisiler.filter(function (x) { return x.uc; })), e = O.eylem(), ad = /^My/.test(k.en) ? 'my' + k.en.slice(2) : k.en;
        return { tur: 'yaz', zaman: 'perfectSurer', kok: e.f, fiil: ad + ' / have been / ' + e.f, cumle: 'How long ___ ' + e.son + '?', cevap: ['has ' + ad + ' been ' + T.dil.ing(e.f)], tr: k.tr + ' ne zamandır ' + O.tr.surer(e) + '?', neden: 'Süre sorusunda {has} öznenin önüne geçer: {has ' + ad + ' been} + {-ing}.' };
      }
    ]
  });
})();
