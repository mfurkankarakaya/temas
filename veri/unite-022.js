/* Ünite 22: will ve shall 2. Tahmin ve inanç */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  var ZAMAN = [['tomorrow', 'yarın'], ['next week', 'gelecek hafta'], ['this weekend', 'bu hafta sonu']];
  function kur() { var k = R.sec(O.kisiler.slice(2)), e = O.eylem(); return { k: k, e: e, z: R.sec(ZAMAN), ad: /^My/.test(k.en) ? 'my' + k.en.slice(2) : k.en }; }

  T.unite({
    no: 22,
    slogan: 'Bence öyle olacak',
    kesif: {
      tur: 'tablo',
      giris: 'Yarın bir sınav var. Ne kadar eminsin? Eminliği değiştir, cümlenin neresi oynuyor izle.',
      gruplar: [['Kim?', ['Ece', 'Kerem', 'Çocuklar']], ['Ne kadar eminsin?', ['Eminim', 'Büyük olasılıkla', 'Sanmıyorum', 'Büyük olasılıkla hayır']]],
      kur: function (s) {
        var en = ['Ece', 'Kerem', 'the kids'][s[0]], bas = ['Ece', 'Kerem', 'The kids'][s[0]], tr = ['Ece', 'Kerem', 'çocuklar'][s[0]], trB = ['Ece', 'Kerem', 'Çocuklar'][s[0]];
        return [
          { parca: ['I’m sure ' + en + ' ', ['will pass', 'p-be'], '.'], tr: 'Eminim ' + tr + ' geçecek.' },
          { parca: [bas + ' ', ['will', 'p-be'], ' ', ['probably', 'p-ing'], ' ', ['pass', 'p-be'], '.'], tr: trB + ' büyük olasılıkla geçecek.' },
          { parca: ['I ', ['don’t think', 'p-ing'], ' ' + en + ' ', ['will pass', 'p-be'], '.'], tr: 'Bence ' + tr + ' geçemeyecek.' },
          { parca: [bas + ' ', ['probably', 'p-ing'], ' ', ['won’t pass', 'p-be'], '.'], tr: trB + ' büyük olasılıkla geçemeyecek.' }
        ][s[1]];
      },
      sonuc: 'Kişi değişti, {will pass} hiç değişmedi. {probably} olumluda {will}’den **sonra**, olumsuzda {won’t}’tan **önce** durdu. “Sanmıyorum” ise başa geçti: {I don’t think ... will}.'
    },
    ogren: {
      sezdir: 'Arkadaşın yarınki sınavdan korkuyor. Sen onu tanıyorsun: “Geçeceksin, eminim.” {You’ll pass. I’m sure.} Elinde bir plan ya da belge yok. Elinde olan, **inancın**.',
      mantik: [
        '{will}, geleceğe dair bildiğini ya da inandığını söyler: {She’ll love it.} Kimse karar vermedi, sen öngörüyorsun. Kişinin hazır planı içinse Ünite 19–20: {Ece is working tomorrow}, {will work} değil.',
        '{will} şu an için de tahmin yürütür: {Don’t ring now. She’ll be asleep.} “Şimdi uyuyordur.” {I hope} sonrasında ise genellikle present kullanılır: {I hope you like it.}'
      ],
      kurulum: [
        ['Tahmin', 'It’ll be fine. / She won’t mind.', 'bütün kişilerde aynı'],
        ['Soru', 'Do you think it’ll rain? / Where will you be?', 'will öznenin önünde; think varsa sıra düz'],
        ['probably', 'She’ll probably come. / She probably won’t come.', 'will’den sonra, won’t’tan önce'],
        ['hope', 'I hope it goes well.', 'umut: present']
      ],
      kullanim: [
        { ad: 'Bildiğin ve inandığın', ac: 'Kişiyi, eşyayı ya da durumu tanıdığın için öngörüyorsun.', gunluk: [['Try this. You’ll love it.', 'Şunu dene. Bayılacaksın.'], ['Careful, the plate is hot. You’ll burn your hand.', 'Dikkat, tabak sıcak. Elini yakarsın.']], kariyer: [['The client won’t accept that price.', 'Müşteri o fiyatı kabul etmez.']] },
        { ad: 'Eminlik ayarı', ac: '{I’m sure, I think, probably, I don’t think, I wonder}.', gunluk: [['I wonder what she’ll say.', 'Acaba ne diyecek?'], ['We’ll probably be home by ten.', 'Büyük olasılıkla ona kadar evde oluruz.']], kariyer: [['I don’t think it’ll take long.', 'Uzun süreceğini sanmıyorum.']] },
        { ad: 'Şu an için tahmin', ac: 'Türkçedeki “-dır” gibi: şimdi büyük olasılıkla öyledir.', gunluk: [['Don’t knock. The baby will be asleep.', 'Kapıyı çalma. Bebek uyuyordur.']], kariyer: [['It’s nine in London. They’ll be at their desks now.', 'Londra’da saat dokuz. Şimdi masalarının başındadırlar.']] },
        { ad: 'Kişinin kararıysa will değil', ac: 'Birinin hazır planını soruyor ya da söylüyorsan {-ing} ya da {going to}.', gunluk: [['Are you going to watch the match tonight?', 'Bu akşam maçı izleyecek misin? (Niyetin ne?)'], ['Do you think they’ll win?', 'Sence kazanırlar mı? (Tahminin ne?)']], kariyer: [['Mina isn’t working on Monday.', 'Mina pazartesi çalışmıyor. (Plan belli.)']] },
        { ad: 'shall ve hope', ac: '{I shall / we shall} de görülür, ama konuşmada {I’ll / we’ll} çok daha yaygındır. {hope} sonrası present.', gunluk: [['I hope the weather stays nice.', 'Umarım hava güzel kalır.']], kariyer: [['I hope they don’t change the date.', 'Umarım tarihi değiştirmezler.']] }
      ],
      yazim: [
        ['it will → it’ll, there will → there’ll', 'Konuşmada çok hızlı söylenir. İki heceli duyarsın: “it-ıl”.']
      ],
      tuzaklar: [
        { yanlis: 'I think you like this film.', dogru: 'I think you’ll like this film.', neden: 'Filmi henüz izlemedi. “Seversin” derken Türkçe geniş zaman kullanır, İngilizce tahmini {will} ile söyler.' },
        { yanlis: 'She will probably doesn’t come.', dogru: 'She probably won’t come.', neden: 'Olumsuzu {doesn’t} değil {won’t} kurar ve {probably} onun önünde durur.' },
        { yanlis: 'I think it won’t be difficult.', dogru: 'I don’t think it’ll be difficult.', neden: 'Dil bilgisi yönünden kurulur, ama İngilizce “sanmıyorum”u başa almayı seçer: {I don’t think ...}' },
        { yanlis: 'Do you think will it rain?', dogru: 'Do you think it’ll rain?', neden: 'Soru zaten {Do you think} ile kuruldu. İçindeki cümle düz sırayla devam eder.' },
        { yanlis: 'What will you do tonight? Are you busy?', dogru: 'What are you doing tonight? Are you busy?', neden: 'Tahmin değil, hazır planını soruyorsun. Burada doğal olan {are you doing}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Don’t worry. She’ll love it.', durum: 'Ablana aldığın hediyeye bakan arkadaşın bunu söylüyor. Ne demek istedi?', secenekTr: true,
        secenek: ['Bayılacak, bundan emin.', ['Hediyeyi zaten görmüş, bayılmış.', 'O zaman {She loved it} derdi. {She’ll} henüz olmamış bir şeyi öngörüyor.'], ['Bayılmaya karar vermiş.', '{will} burada karar değil, tahmin. Sevmek bir karar işi de değildir.']],
        tr: 'Merak etme. Bayılacak.', neden: '{She’ll} + yalın fiil: konuşanın inancı.', ipucu: ['Ablan hediyeyi gördü mü?', '{She’ll} = {She will}: tahmin.'] },
      { id: 'n2', tur: 'diz', durum: 'Arkadaşın yarınki görüşmesinden korkuyor.', tr: 'Eminim iyi geçecek.', parca: ['I’m sure', 'it', 'will', 'go', 'well.'], sahte: ['goes'],
        neden: 'Bir planı değil, inancını söylüyorsun. {I’m sure} ne kadar emin olduğunu, {will} öngörünü bildirir.', ipucu: ['Görüşme yarın. Henüz olmadı.', '{will} yanında yalın fiil.'] },
      { id: 'n3', tur: 'sec', durum: 'Kardeşin fırından yeni çıkan tepsiye uzanıyor.', cumle: 'Don’t touch that! You ___ yourself.',
        secenek: ['will burn', ['burn', 'Yalın biçim genel bir düzen anlatır. Sen birazdan olabilecek bir şeyi öngörüyorsun.'], ['will burning', '{will} yanında fiil yalın kalır.']],
        tr: 'Ona dokunma! Kendini yakarsın.', neden: 'Yanma henüz olmadı, sen olacağı görüp uyarıyorsun. Uyarının içindeki tahmini {will} taşır.', ipucu: ['“Yakarsın” Türkçede geniş zaman. İngilizcede bu bir tahmin.', '{You’ll} + yalın fiil.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'recognise', fiil: 'will / not / recognise', durum: 'Deniz saçını kestirdi, sakal bıraktı.', cumle: 'Deniz looks very different now. You ___ him.', cevap: ['won’t recognise', 'won’t recognize'],
        tr: 'Deniz şimdi çok farklı görünüyor. Onu tanımayacaksın.', neden: 'Henüz karşılaşmadınız, tanımayacağını tahmin ediyorsun. Tahminin olumsuzu {won’t} ile kurulur.', ipucu: ['{will not} nasıl kısalır?', '{won’t} + yalın fiil.'] },
      { id: 'n5', tur: 'sec', durum: 'Trafik yoğun, evdekilere mesaj yazıyorsun.', cumle: 'I ___ late tonight.',
        secenek: ['will probably be', ['probably be', '{will} eksik. Tahminin taşıyıcısı o.'], ['will be probably being', '{will} yanında tek bir yalın {be} yeter.']],
        tr: 'Bu akşam büyük olasılıkla geç kalacağım.', neden: '“Muhtemelen” derken emin değilsin. {probably} olumluda {will}’den sonra, fiilden önce durur.', ipucu: ['{probably} nerede durur: {will}’den önce mi, sonra mı?', '{late} sıfat, {be} ister.'] },
      { id: 'n6', tur: 'diz', durum: 'Yeni bir uygulama kuracaksın, arkadaşın çekiniyor.', tr: 'Zor olacağını sanmıyorum.', parca: ['I', 'don’t think', 'it’ll', 'be', 'difficult.'], sahte: ['won’t'],
        neden: '“Zor olacağını sanmıyorum” derken Türkçe de olumsuzu sona, “sanmak” fiiline koyar. İngilizcede bu yüzden {I don’t think} başa gelir.', ipucu: ['“Sanmıyorum” İngilizcede cümlenin başında.', 'Olumsuzluk bir kez söylenir.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'will / be', durum: 'Saat gece yarısı. Nora annesini aramak istiyor.', cumle: 'Don’t call her now. She ___ in bed.', cevap: ['will be'],
        tani: { is: 'Kesin biliyorsan olur. Sen saate bakıp tahmin ediyorsun: {will be}.' },
        tr: 'Onu şimdi arama. Yatmıştır.', neden: '{will be} şu an için de tahmin yürütür: “-dır”.', ipucu: ['Onu görmüyorsun, saate bakıp tahmin ediyorsun.', '{will} + {be}.'] },
      { id: 'n8', tur: 'sec', durum: 'Yarın erkenden dağ yoluna çıkacaksınız.', cumle: 'I hope it ___ tonight.',
        secenek: ['doesn’t snow', ['isn’t snow', '{snow} burada fiil. Olumsuzunu {doesn’t} kurar.'], ['not snow', 'Olumsuzluğu taşıyacak yardımcı fiil eksik: {doesn’t}.']],
        tr: 'Umarım bu gece kar yağmaz.', neden: '{I hope} sonrası genellikle present: {doesn’t snow}.', ipucu: ['{I hope} gelecekten söz etse de hangi zamanı seviyordu?', '{it} ile olumsuz: {doesn’t}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'like', fiil: 'will / like', durum: 'Ece’ye bir atkı aldınız, Nora kararsız.', diyalog: [['Nora', 'Is this scarf too bright?'], ['Sen', 'No, it’s perfect. I’m sure she ___ it.']], cevap: ['will like'],
        tani: { likes: '{likes} atkıyı zaten gördüğünü söyler. Henüz görmedi: {will like}.' },
        tr: 'Hayır, tam ona göre. Eminim beğenecek.', neden: 'Ece henüz görmedi, sen öngörüyorsun: {will like}.', ipucu: ['Ece atkıyı gördü mü?'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'you / will / be', durum: 'Sam’le hayaller üzerine konuşuyorsunuz.', diyalog: [['Sen', 'Where ___ five years from now?'], ['Sam', 'I’ll be in my own little restaurant, I hope!']], cevap: ['will you be', 'do you think you will be'],
        tr: 'Beş yıl sonra nerede olacaksın?', neden: 'Geleceği öngörme sorusu: {will} öznenin önünde.', ipucu: ['Sam {I’ll be} dedi. Soruda sıra nasıl?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'İki arkadaş aynı düşünceyi iki ayrı sırayla söyledi.', diyalog: [['Kerem', 'I think it won’t rain.'], ['Mina', 'I don’t think it’ll rain.']],
        secenek: ['Mina’nınki daha doğal. İngilizce “sanmıyorum”u başa alır.', ['Kerem’inki daha doğal. Olumsuzluk hep asıl fiilde kalır.', 'Kerem’in cümlesi anlaşılır, ama {think} ile olumsuzluğu başa almak çok daha yaygındır.'], ['Anlamları farklı. Kerem emin, Mina kararsız.', 'İkisi de aynı tahmini söyler. Fark yalnızca olumsuzluğun yerinde.']],
        tr: 'Yağmur yağacağını sanmıyorum.', neden: '{think} ile olumsuzluk çoğunlukla başta: {I don’t think ... will}.', ipucu: ['Türkçede de “yağmayacağını sanıyorum” yerine ne deriz?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora yeni bir şehre taşınıyor ve gergin. Ona dört tahminde bulun: ikisi rahatlatsın, biri olumsuz olsun, birinde {probably} geçsin.', diyalog: [['Nora', 'I’m moving next week. What if I don’t like it there?'], ['Sen', '...']],
        olcut: ['Tahminlerim {will} ya da {won’t} ile.', '{probably} doğru yerde.', '{I don’t think} ya da {I’m sure} kullandım.'], ornek: 'I’m sure you’ll be fine. You’ll probably miss us at first. But it won’t be difficult to make friends. I don’t think you’ll be bored there!' },
      { id: 'o5', tur: 'sec', durum: 'Bu akşam için izin alabilir misin diye soruluyor. Planı sen değil, Mina yaptı.', diyalog: [['Müdür', 'Is Mina free on Thursday?'], ['Sen', 'No, she ___ a course in Ankara that day.']],
        secenek: ['is doing', ['will do', 'Mina’nın planı hazır, sen tahmin yürütmüyorsun. Hazır plan {is doing} ile söylenir.'], ['is do', '{is} yanında fiil {-ing} ister.']],
        tr: 'Hayır, o gün Ankara’da bir kursa katılıyor.', neden: 'Ayarlanmış plan: {is doing}. {will} inanç ve tahmin içindir.', ipucu: ['Bu senin tahminin mi, Mina’nın planı mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'happen', fiil: 'will / happen', durum: 'Dizinin son bölümüne bir gün kaldı.', diyalog: [['Ece', 'The last episode is tomorrow!'], ['Sen', 'I know! I wonder what ___.']], cevap: ['will happen', 'is going to happen'],
        tr: 'Biliyorum! Acaba ne olacak?', neden: '{I wonder what will happen}: merak edilen gelecek.', ipucu: ['{I wonder} + {what} + ... Henüz kimse bilmiyor.'] },
      { id: 'o7', tur: 'diz', durum: 'Etkinliği kaçırabilecek arkadaşından söz ediyorsunuz.', tr: 'Büyük olasılıkla gelmeyecek.', parca: ['She', 'probably', 'won’t', 'come.'], sahte: ['doesn’t'],
        neden: '{probably} olumluda {will}’den sonra gelir. Olumsuzda ise {won’t} önüne geçer: {probably won’t}.', ipucu: ['{probably}, {won’t}’tan önce mi sonra mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'On yıl sonrasını hayal et: evler, okullar, telefonlar, hava, sen. Beş tahminde bulun, her birinde ne kadar emin olduğunu da söyle.',
        olcut: ['Eminlik derecem belli: {I’m sure, probably, I don’t think}.', 'En az bir {won’t} var.', 'Hazır planlarımı {will} ile anlatmadım.'], ornek: 'I’m sure phones will be smaller. People will probably work from home more. I don’t think schools will disappear. Summers won’t be cooler. I’ll be fifty, and I’ll still play the guitar!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşın büyük bir karar üzerinde: köpek almak, taşınmak, spora başlamak. Neler olacağını iyi ve zor yanlarıyla öngör, sonunda umudunu söyle.', kariyer: 'Ekibin yeni bir araca geçiyor. İlk hafta, ilk ay ve sonrası için neler olacağını öngör, sonunda umudunu söyle.',
        olcut: ['Hem olumlu hem olumsuz tahmin var.', '{probably} iki yerde de doğru durdu.', '{I hope} sonrası present.'], ornek: 'The first week will be hard. People will probably ask a lot of questions. After a month, we won’t need the old system. It’ll save us time. I hope everyone likes it.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Saatine bak. Şu anda başka yerlerdeki dört kişi ne durumda? Görmüyorsun, tahmin ediyorsun: annen, bir arkadaşın, başka bir ülkedeki biri, komşunun kedisi.',
        olcut: ['Şu an için {will be} kullandım.', 'Tahminimin nedenini söyledim (saat, alışkanlık).', 'Emin olduğum bir şey varsa present ile söyledim.'], ornek: 'It’s seven in the evening. My mother will be in the kitchen now. It’s noon in New York, so my cousin will be at work. My neighbour’s cat will be on our balcony. It loves that chair.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Hava durumu, burç, maç yorumu ya da film tanıtımında {will} geçen iki tahmin bul. Hangisi daha emin konuşuyor? Sonra yarınki kendi hava durumunu yaz.',
        olcut: ['İki gerçek tahmin buldum.', 'Eminlik kelimelerini fark ettim.', 'Kendi hava durumum en az iki {will} taşıyor.'], ornek: 'Clouds will disappear by noon: very sure. It will probably rain in the north: less sure. Tomorrow it’ll be cold in the morning, but the sun will come out later.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Take a map. You ___ it.', secenek: ['will need', ['will needs', '{will} yanında {-s} olmaz.'], ['will to need', '{will} yanında {to} olmaz.'], ['needing', '{-ing} tek başına yüklem olmaz; ayrıca {need} durum fiilidir.']], tr: 'Bir harita al. İhtiyacın olacak.', neden: 'Öngörü: {You’ll need}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'take', fiil: 'will / not / take', cumle: 'Sit down, please. This ___ long.', cevap: ['won’t take'], tr: 'Oturun, lütfen. Bu uzun sürmeyecek.', neden: '{won’t} + yalın fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'Do you think ___ the job?', secenek: ['she’ll get', ['will she get', 'Soru {Do you think} ile kuruldu. İçerideki cümle düz sırayla gelir.'], ['she’ll gets', '{will} yanında fiil yalın kalır.'], ['she getting', '{-ing} tek başına yüklem olmaz.']], tr: 'Sence işi alacak mı?', neden: '{Do you think} + düz sıra: {she’ll get}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'enjoy', fiil: 'hope / you / enjoy', cumle: 'Here are your tickets. I ___ the show!', cevap: ['hope you enjoy', 'hope you will enjoy'], tr: 'İşte biletleriniz. Umarım gösteriyi beğenirsiniz!', neden: '{I hope} sonrası genellikle present: {you enjoy}.' },
      { id: 'h5', tur: 'sec', cumle: 'They ___ before midnight. The roads are terrible.', secenek: ['probably won’t arrive', ['probably doesn’t arrive', '{They} ile {doesn’t} gelmez. Ayrıca tahminin olumsuzunu {won’t} kurar.'], ['will probably not arrives', '{will} yanında fiil yalın kalır: {arrive}.'], ['probably don’t will arrive', 'Olumsuzu {don’t} değil {won’t} kurar.']], tr: 'Büyük olasılıkla gece yarısından önce varamayacaklar. Yollar berbat.', neden: 'Olumsuzda {probably won’t}.' },
      { id: 'h6', tur: 'diz', tr: 'Sence geç kalır mıyız?', parca: ['Do', 'you think', 'we’ll', 'be', 'late?'], sahte: ['are'], neden: '{Do you think} + {we’ll be}. {late} sıfatı {be} ister.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, fiil: 'will / ' + x.e.f, cumle: 'I’m sure ' + x.ad + ' ___ ' + x.e.son + ' ' + x.z[0] + '.', cevap: ['will ' + x.e.f], tr: 'Eminim ' + (x.k.trK || x.k.tr) + ' ' + x.z[1] + ' ' + O.tr.gelecek(x.e) + '.', kural: 'Tahmin: {will} + yalın fiil, bütün kişilerde aynı.', neden: '{I’m sure} ile gelen tahmin: {will ' + x.e.f + '}.' };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.',
          secenek: ['will probably ' + x.e.f, ['will probably to ' + x.e.f, '{will} varsa araya {to} girmez.'], ['will probably ' + T.dil.ekS(x.e.f), '{will} varsa fiil {-s} almaz.'], ['probably ' + T.dil.ing(x.e.f), '{will} eksik ve fiil yalın değil.']],
          tr: x.k.tr + ' ' + x.z[1] + ' büyük olasılıkla ' + O.tr.gelecek(x.e) + '.', neden: '{will} + {probably} + yalın fiil.' };
      },
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, fiil: 'will / not / ' + x.e.f, cumle: x.k.en + ' probably ___ ' + x.e.son + ' ' + x.z[0] + '.', cevap: ['won’t ' + x.e.f], tr: x.k.tr + ' ' + x.z[1] + ' büyük olasılıkla ' + O.tr.gelecekDegil(x.e) + '.', neden: 'Olumsuz tahmin: {probably won’t} + yalın fiil.' };
      }
    ]
  });
})();
