/* Ünite 13: Present perfect ile past simple 1. Şu anki sonuç, eski olaylar, haber ve ayrıntı */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  /* [yalın fiil, nesne, sonuç sürüyor, sonuç değişti, Türkçe nesne, -di, sürüyor TR, değişti TR] */
  var ISLER = [
    ['wash', 'the car', 'It’s very clean now', 'it’s dirty again now', 'arabayı', 'yıkadı', 'Şimdi tertemiz', 'şimdi yine kirli'],
    ['clean', 'the kitchen', 'It looks great now', 'it’s dirty again now', 'mutfağı', 'temizledi', 'Şimdi harika görünüyor', 'şimdi yine kirli'],
    ['lose', 'the keys', 'Nobody can find them', 'they’re back on the table now', 'anahtarları', 'kaybetti', 'Kimse bulamıyor', 'şimdi yine masanın üstünde'],
    ['repair', 'the radio', 'It’s working now', 'it’s broken again now', 'radyoyu', 'onardı', 'Şimdi çalışıyor', 'şimdi yine bozuk'],
    ['open', 'the window', 'It’s cold in here now', 'it’s closed again now', 'pencereyi', 'açtı', 'Şimdi içerisi soğuk', 'şimdi yine kapalı'],
    ['break', 'the lamp', 'We can’t use it now', 'it’s working again now', 'lambayı', 'kırdı', 'Şimdi kullanamıyoruz', 'şimdi yine çalışıyor']
  ];
  function kur() {
    var k = R.sec(O.kisiler.filter(function (x) { return x.uc; })), i = R.sec(ISLER);
    return { k: k, i: i, v2: T.dil.v2(i[0]), v3: T.dil.v3(i[0]) };
  }

  /* yıkadı → yıkamıştı */
  function misti(d) { return d.slice(0, -2) + (/ı$/.test(d) ? 'mıştı' : 'mişti'); }

  T.unite({
    no: 13,
    slogan: 'Şu an hâlâ öyle mi?',
    kesif: {
      tur: 'tablo',
      giris: 'Olay aynı, bugünkü durum farklı. “Artık değil”e geçince fiile ne oluyor?',
      gruplar: [['Ne oldu?', ['Lamba kırıldı', 'Dükkân kapandı', 'Kerem çıktı']], ['Şu an?', ['Hâlâ öyle', 'Artık değil']]],
      kur: function (s) {
        return [
          [{ parca: ['Mina ', ['has broken', 'p-ing'], ' the lamp. It’s dark in here.'], tr: 'Mina lambayı kırdı. İçerisi karanlık.' }, { parca: ['Mina ', ['broke', 'p-s'], ' the lamp, but it’s working again now.'], tr: 'Mina lambayı kırmıştı ama şimdi yine çalışıyor.' }],
          [{ parca: ['The shop ', ['has closed', 'p-ing'], '. We can’t buy bread.'], tr: 'Dükkân kapandı. Ekmek alamıyoruz.' }, { parca: ['The shop ', ['closed', 'p-s'], ' for a week, but it’s open again now.'], tr: 'Dükkân bir hafta kapandı ama şimdi yine açık.' }],
          [{ parca: ['Kerem ', ['has gone', 'p-ing'], ' out. He isn’t here.'], tr: 'Kerem çıktı. Burada değil.' }, { parca: ['Kerem ', ['went', 'p-s'], ' out, but he’s back now.'], tr: 'Kerem çıkmıştı ama döndü.' }]
        ][s[0]][s[1]];
      },
      sonuc: '{has broken, has closed, has gone} geçmişten söz etti ama **şu anı** anlattı. Durum değişince geriye yalnızca geçmişte kalan olay kaldı: {broke, closed, went}.'
    },
    ogren: {
      sezdir: 'Fincan yere düştü, parçalar hâlâ yerde: {I’ve broken your cup!} Bir hafta sonra fincan yapıştırılmış, masada duruyor: {I broke your cup, but I’ve repaired it.} Kırılma aynı kırılma. Değişen, **şu anki durum**.',
      mantik: [
        '{present perfect} geçmişteki olaydan söz ederken aslında bugünü anlatır: sonucu hâlâ geçerlidir. {past simple} yalnızca geçmişi anlatır; bugün hakkında söz vermez.',
        'Yeni haber çoğunlukla {present perfect} ile verilir. Haberin **ayrıntısına** geçince (nerede, nasıl, kim) {past simple} gelir. Yeni olmayan, tarihe karışmış olaylarda da {past simple} kullanılır.'
      ],
      kurulum: [
        ['Sonuç sürüyor', 'He has gone out.', 'şu an burada değil'],
        ['Sonuç değişti', 'He went out, but he’s back now.', 'yalnızca geçmiş'],
        ['Haber, sonra ayrıntı', 'I’ve found your ring! I found it under the bed.', 'önce perfect, sonra past']
      ],
      kullanim: [
        { ad: 'Sonuç hâlâ geçerli', ac: 'Şu anki hâli görüyor ya da biliyorsun.', gunluk: [['I’ve put your coat in the car. It’s there.', 'Montunu arabaya koydum. Orada.']], kariyer: [['They’ve cancelled the meeting. We’re free now.', 'Toplantıyı iptal ettiler. Artık boşuz.']] },
        { ad: 'Sonuç değişti', ac: 'Olay oldu ama bugün durum başka.', gunluk: [['The lights went out, but they’re on again now.', 'Işıklar gitti ama şimdi yine yanıyor.']], kariyer: [['The website crashed this morning, but it’s fine now.', 'Site bu sabah çöktü ama şimdi iyi.']] },
        { ad: 'Eski olaylar, tarih, köken', ac: 'Haber değeri kalmamış, zamanı geçmişte kapanmış.', gunluk: [['My father grew up in Kars.', 'Babam Kars’ta büyüdü.'], ['Who wrote this old song?', 'Bu eski şarkıyı kim yazdı?']], kariyer: [['The first modern Olympic Games took place in Athens in 1896.', 'İlk modern Olimpiyat Oyunları 1896’da Atina’da yapıldı.']] },
        { ad: 'Haberden ayrıntıya', ac: 'İlk cümle haberi verir. Sonraki sorular ve cevaplar past simple olur.', gunluk: [['I’ve cut my finger. How did you do that? I was chopping onions.', 'Parmağımı kestim. Nasıl oldu? Soğan doğruyordum.']], kariyer: [['We’ve hired someone. Where did you find her?', 'Birini işe aldık. Onu nereden buldunuz?']] },
        { ad: 'İkisi de olur mu?', ac: 'Yeni olaylarda çoğu kez evet. Sonucu öne çıkarmak istersen perfect.', gunluk: [['I’ve repaired the tap. / I repaired the tap. It’s working now.', 'Musluğu onardım. Artık çalışıyor. (İkisi de olur.)']], kariyer: [['Mina has sent the file. / Mina sent the file. You can open it.', 'Mina dosyayı gönderdi. Açabilirsin. (İkisi de olur.)']] }
      ],
      yazim: [
        ['grow – grew – grown, draw – drew – drawn', 'Aynı ses değişimi: -ew, -wn.'],
        ['find – found – found, lose – lost – lost', 'İkinci ve üçüncü biçim aynı. Farkı yalnızca have gösterir.']
      ],
      tuzaklar: [
        { yanlis: 'Who has painted the Mona Lisa?', dogru: 'Who painted the Mona Lisa?', neden: 'Tablo yüzyıllar önce yapıldı. Yeni bir haber değil, tarihî bir bilgi: past simple.' },
        { yanlis: 'He has gone out, but he is back now.', dogru: 'He went out, but he is back now.', neden: '{has gone} “şu an burada değil” demektir. İkinci yarı ise burada olduğunu söylüyor. İkisi çatışır.' },
        { yanlis: 'You’ve broken it! How have you done that?', dogru: 'You’ve broken it! How did you do that?', neden: 'Haber perfect ile verildi. Nasıl olduğunu sorarken o ana dönüyorsun: past simple.' },
        { yanlis: 'My mother has grown up in a village.', dogru: 'My mother grew up in a village.', neden: 'Büyüme dönemi çoktan kapandı. “Büyüdü” derken Türkçe ikisini ayırmaz, İngilizce ayırır.' },
        { yanlis: 'I have been born in 1990.', dogru: 'I was born in 1990.', neden: 'Doğum tek ve bitmiş bir olay, tarihi de belli. Kalıbı {was born}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Someone has taken my umbrella.', durum: 'Kapıdaki arkadaşın bunu söylüyor. Şemsiye şu an nerede?', secenekTr: true,
        secenek: ['Yerinde yok.', ['Alınmış ama geri konmuş.', 'O zaman {Someone took my umbrella, but it’s back} denirdi. {has taken} şu an olmadığını söyler.'], ['Her gün biri onu ödünç alıyor.', 'Bu bir düzen olurdu: {Someone takes my umbrella every day.}']],
        tr: 'Biri şemsiyemi almış.', neden: '{has taken}: olay geçmişte, sonucu şu anda.', ipucu: ['{has} + üçüncü biçim: sonuca bak.', 'Şemsiye şu an yerinde mi?'] },
      { id: 'n2', tur: 'sec', durum: 'Kerem bir saat dışarıdaydı, az önce döndü. Yanında oturuyor.', cumle: 'Kerem ___ out, but he’s back now.',
        secenek: ['went', ['has gone', '{has gone out} “şu an burada değil” demektir. Oysa Kerem döndü.'], ['goes', 'Yalın biçim alışkanlık anlatır. Burada bir kez olmuş bir olay var.']],
        tr: 'Kerem çıkmıştı ama şimdi döndü.', neden: 'Sonuç değişti, geriye yalnızca geçmiş kaldı: {went}.', ipucu: ['Kerem şu an nerede?', 'Sonucu artık geçerli değilse hangi zaman?'] },
      { id: 'n3', tur: 'sec', durum: 'Yere su döktün, zemin hâlâ ıslak. Gelenleri uyarıyorsun.', cumle: 'Be careful! I ___ some water on the floor.',
        secenek: ['have dropped', ['have drop', '{have} yanında üçüncü biçim gelir: {dropped}.'], ['has dropped', '{I} ile {has} değil {have} gelir.']],
        tr: 'Dikkat et! Yere su döktüm.', neden: 'Islaklık şu an yerde: {have} + üçüncü biçim.', ipucu: ['Uyarı neden gerekli? Sonuç hâlâ yerde.', '{I} + {have} + {drop} fiilinin üçüncü biçimi.'] },
      { id: 'n4', tur: 'yaz', zaman: 'gecmis', kok: 'write', durum: 'Radyoda 1950’lerden kalma bir şarkı çalıyor.', cumle: 'Who ___ this song? It’s very old.', cevap: ['wrote'],
        tani: { 'has written': 'Şarkı yıllar önce yazılmış, yeni bir haber değil. Eski olaylarda past simple gelir: {wrote}.', 'did write': 'Soru özneyi soruyor. O zaman {did} gerekmez: {Who wrote ... ?}' },
        tr: 'Bu şarkıyı kim yazdı? Çok eski.', neden: 'Tarihte kalmış bir iş: past simple. {write} → {wrote}.', ipucu: ['Yeni bir haber mi, eski bir bilgi mi?', '{write} fiilinin ikinci biçimi {written} değil.'] },
      { id: 'n5', tur: 'diz', durum: 'Ailenden söz ediyorsun.', tr: 'Anneannem bir adada büyüdü.', parca: ['My grandmother', 'grew up', 'on an island.'], sahte: ['has', 'grown up'],
        neden: 'Çocukluğu çoktan kapanmış bir dönem: {grew up}.', ipucu: ['Büyüme dönemi sürüyor mu?', 'Kapanmış dönemde {has} gerekmez.'] },
      { id: 'n6', tur: 'sec', durum: 'Mina kaybolan yüzüğünü bulmuş. Haberi aldın, ayrıntıyı soruyorsun.', diyalog: [['Mina', 'I’ve found your ring!'], ['Sen', 'Really? Where ___ it?']],
        secenek: ['did you find', ['have you found', 'Haber verildi. Şimdi o ana dönüp yerini soruyorsun: past simple.'], ['do you find', 'Yalın biçim genel düzeni sorar. Yüzük bir kez bulundu.']],
        tr: 'Gerçekten mi? Nerede buldun?', neden: 'Haber perfect ile, ayrıntı past simple ile: {did you find}.', ipucu: ['Birinci cümle haber, ikinci cümle ayrıntı.', '{Where} sorusu bulunduğu ana dönüyor.'] },
      { id: 'n7', tur: 'yaz', zaman: 'perfect', kok: 'arrive', fiil: 'have / arrive', durum: 'Kurye kapıya bir kutu bıraktı. Kutu orada duruyor.', cumle: 'Come to the door! Your parcel ___.', cevap: ['has arrived'],
        tr: 'Kapıya gel! Paketin geldi.', neden: 'Yeni haber, sonucu kapıda: {has arrived}.', ipucu: ['{Your parcel} = {it}: {have} mi, {has} mi?', '{arrive} düzenli bir fiil.'] },
      { id: 'n8', tur: 'sec', durum: 'Asansör dün bozulmuştu, bugün çalışıyor.', cumle: 'The lift ___ yesterday, but it’s working again now.',
        secenek: ['stopped', ['has stopped', '{yesterday} bitmiş bir zaman, sonuç da değişmiş. İkisi de past simple istiyor.'], ['stops', 'Yalın biçim alışkanlık anlatır. Bu dün bir kez oldu.']],
        tr: 'Asansör dün durdu ama şimdi yine çalışıyor.', neden: 'Bitmiş zaman ve değişmiş sonuç: {stopped}.', ipucu: ['Asansör şu an çalışıyor mu?', '{yesterday} hangi zamanı ister?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'perfect', kok: 'break', fiil: 'have / break', durum: 'Mutfaktan bir şangırtı geldi. Parçalar yerde.', diyalog: [['Nora', 'What was that noise?'], ['Sen', 'Sorry! I ___ a glass.'], ['Nora', 'Don’t move. I’ll bring a brush.']], cevap: ['have broken'],
        tr: 'Kusura bakma! Bir bardak kırdım.', neden: 'Yeni haber, parçalar hâlâ yerde: {have broken}.', ipucu: ['Nora neden süpürge getiriyor? Sonuç şu anda orada.'] },
      { id: 'o2', tur: 'yaz', zaman: 'gecmis', kok: 'pay', fiil: 'you / pay', durum: 'Ece müjdeyi verdi. Ayrıntıyı sen sor.', diyalog: [['Ece', 'I’ve bought a bike!'], ['Sen', 'Great! How much ___ for it?'], ['Ece', 'Not much. It’s second-hand.']], cevap: ['did you pay'],
        tani: { 'have you paid': 'Haber verildi, şimdi satın alma anına dönüyorsun. Ayrıntı past simple ister: {did you pay}.' },
        tr: 'Harika! Ona ne kadar ödedin?', neden: 'Haberden ayrıntıya geçildi: {did you pay}.', ipucu: ['Ödeme bir kez oldu ve bitti.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Musluk az önce onarıldı. İki arkadaş bunu farklı söylüyor.', diyalog: [['Ece', 'I’ve repaired the tap. It’s working now.'], ['Deniz', 'I repaired the tap. It’s working now.']],
        secenek: ['İkisi de doğru. Yeni bir olayda iki biçim de kullanılabilir.', ['Yalnızca Ece’ninki. Sonuç ortadaysa past simple olmaz.', 'Sonuç ortadayken past simple da kurulur. Perfect yalnızca sonucu daha çok öne çıkarır.'], ['Yalnızca Deniz’inki. İş bittiyse past simple gerekir.', 'Perfect de bitmiş işi anlatır; sonucu bugüne bağlar.']],
        tr: 'Musluğu onardım. Artık çalışıyor.', neden: 'Yeni ve sonucu görünen işlerde ikisi de doğrudur. Bitmiş zaman ({yesterday}) söylenseydi yalnızca past simple kalırdı.', ipucu: ['Cümlede {yesterday} gibi bitmiş bir zaman var mı?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora’ya bir haber ver, sonra onun sorabileceği ayrıntıları da anlat: nerede, nasıl, kiminle?', diyalog: [['Nora', 'You look excited! What’s happened?'], ['Sen', '...']],
        olcut: ['İlk cümlem {have/has} ile bir haber veriyor.', 'Ayrıntılar past simple.', 'Son cümlem şu anki durumu söylüyor.'], ornek: 'I’ve found a new job! A friend told me about it last week. I had an interview on Monday, and they called me this morning. I’m so happy!' },
      { id: 'o5', tur: 'sec', durum: 'Eski bir köprünün üstündesiniz.', diyalog: [['Sen', 'This bridge is four hundred years old.'], ['Nora', 'Wow! Who ___ it?']],
        secenek: ['built', ['has built', 'Köprü dört yüz yıllık. Yeni bir haber değil, tarihî bir bilgi.'], ['builds', 'Yalın biçim genel düzeni anlatır. Köprü bir kez yapıldı.']],
        tr: 'Vay! Kim yapmış?', neden: 'Köprü dört yüz yıl önce bitti, yeni bir haber değil. Tarihte kalmış iş past simple ister: {built}.', ipucu: ['Dört yüz yıl önce olan bir iş haber sayılır mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'gecmis', kok: 'go', durum: 'Mina az önce çıkmıştı, ama sesi yine odasından geliyor.', diyalog: [['Müdür', 'Is Mina in her office?'], ['Sen', 'Yes. She ___ out, but she’s back now.']], cevap: ['went'],
        tani: { 'has gone': '{has gone} dersen Mina hâlâ dışarıda demek olur. Döndüğüne göre: {went}.' },
        tr: 'Evet. Çıkmıştı ama şimdi döndü.', neden: '{She has gone out} “şu an dışarıda” demek olurdu. Mina döndüğü için çıkış geçmişte kaldı: {went}.', ipucu: ['Mina şu an nerede?'] },
      { id: 'o7', tur: 'diz', durum: 'Bir saat aradın, sonunda koltuğun altından çıktı.', tr: 'Gözlüğümü kaybetmiştim ama buldum.', parca: ['I lost', 'my glasses,', 'but', 'I’ve', 'found', 'them.'], sahte: ['find'],
        neden: 'Kaybetme artık geçerli değil: {lost}. Bulma yeni ve sonucu elinde: {have found}.', ipucu: ['Şu an geçerli olan hangisi: kayıp olması mı, bulunmuş olması mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Üç şey düşün: bir kez olmuş ama artık öyle değil (bozuldu, onarıldı; gitti, döndü). Her birinde önce olayı, sonra şu anki durumu söyle.',
        olcut: ['Değişen sonuçlarda past simple kullandım.', 'Şu anki durumu {now} ile söyledim.', 'En az bir yerde yeni sonucu {have/has} ile verdim.'], ornek: 'My phone stopped last night. It’s fine now. I lost my watch. I’ve found it. My neighbours went away in May. They’re back now.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Arkadaşına telefonda büyük bir haber ver. O sana üç ayrıntı sorsun; soruları da cevapları da sen yaz.', kariyer: 'Ekibine önemli bir gelişmeyi duyur. Sonra gelebilecek üç soruyu ve cevaplarını yaz.',
        olcut: ['Haber cümlesi perfect, sorular {did} ile.', 'Cevaplarda past simple var.', 'İki sesi de canlandırarak okudum.'], ornek: 'We’ve won the contract! When did they decide? They decided this morning. Who told you? Their manager called me. What did she say? She said our plan was the best.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Yaşadığın yerin geçmişini anlat: eski bir binayı kim yaptı, ne zaman açıldı, ailen nerede büyüdü? Sonra son zamanlarda değişen bir şeyi ekle.',
        olcut: ['Eski olaylar past simple.', 'Yeni değişiklik {have/has} ile.', 'Emin olmadığım bir bilgiyi {I think} ile söyledim.'], ornek: 'My grandfather built our house. I think the school opened in 1960. My parents grew up on the same street. Recently they’ve closed the old cinema, and a bank has opened there.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir haber sitesinde ya da bildirimde ilk cümle çoğunlukla perfect ile başlar, ayrıntılar past simple ile sürer. Bir haber bul ve iki zamanı işaretle. Sonra kendi gününden iki cümlelik bir haber yaz.',
        olcut: ['İlk cümle ile ayrıntıyı ayırdım.', 'Zamanın neden değiştiğini söyledim.', 'Kendi haberimde de aynı geçiş var.'], ornek: 'A lion has escaped from a zoo. It jumped over a wall last night. My cat has escaped again! She jumped out of the window this morning.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The baby ___ asleep, so please be quiet.', secenek: ['has fallen', ['has fell', '{fell} ikinci biçim. {has} yanında {fallen} gelir.'], ['have fallen', '{The baby} ile {have} değil {has} gelir.'], ['has fall', '{has} yanında üçüncü biçim gelir: {fallen}.']], tr: 'Bebek uyudu, lütfen sessiz ol.', neden: 'Uykuya daldı ve şu an uyuyor: {has fallen}.' },
      { id: 'h2', tur: 'yaz', zaman: 'gecmis', kok: 'live', cumle: 'My great-grandfather ___ in this house a hundred years ago.', cevap: ['lived'], tani: { 'has lived': '{a hundred years ago} bitmiş bir zaman: past simple, {lived}.' }, tr: 'Büyük dedem yüz yıl önce bu evde yaşadı.', neden: 'Çok önce kapanmış bir dönem: {lived}.' },
      { id: 'h3', tur: 'sec', cumle: 'I ___ my password, so I can’t open my email.', secenek: ['have forgotten', ['forget', 'Yalın biçim alışkanlık anlatır. Bu, şu anki sorunun nedeni olan tek bir olay.'], ['have forgetting', '{have} yanında {-ing} değil üçüncü biçim gelir.'], ['am forgotten', 'Bu “unutuldum” demek olurdu.']], tr: 'Şifremi unuttum, bu yüzden e-postamı açamıyorum.', neden: 'Sonucu şu anda: {have forgotten}.' },
      { id: 'h4', tur: 'yaz', zaman: 'perfect', kok: 'invent', fiil: 'have / invent', cumle: 'Good news! Someone ___ a battery that lasts for a year.', cevap: ['has invented'], tr: 'İyi haber! Biri bir yıl dayanan bir pil icat etmiş.', neden: 'Yeni haber: {has invented}.' },
      { id: 'h5', tur: 'sec', cumle: 'I ___ my arm when I was ten. It’s fine now.', secenek: ['broke', ['have broken', '{when I was ten} bitmiş bir zaman, sonuç da değişmiş.'], ['was break', '{was} ile yalın fiil yan yana gelmez.'], ['broken', '{broken} üçüncü biçim, tek başına yüklem olmaz.']], tr: 'On yaşındayken kolumu kırdım. Şimdi iyi.', neden: 'Bitmiş zaman: {broke}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu resmi kim çizdi?', parca: ['Who', 'drew', 'this picture?'], sahte: ['did'], neden: '{Who} özneyi soruyorsa {did} gerekmez: {Who drew ... ?}' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'perfect', kok: x.i[0], fiil: 'have / ' + x.i[0], cumle: x.k.en + ' ___ ' + x.i[1] + '. ' + x.i[2] + '.', cevap: ['has ' + x.v3], tr: x.k.tr + ' ' + x.i[4] + ' ' + x.i[5] + '. ' + x.i[6] + '.', neden: 'Sonuç şu anda ortada: {has} + {' + x.v3 + '}.' };
      },
      function () {
        var x = kur(), t = {};
        t['has ' + x.v3] = 'Perfect sonucu bugüne bağlar. Burada sonuç değişmiş, geriye yalnızca geçmiş kalmış: {' + x.v2 + '}.';
        return { tur: 'yaz', zaman: 'gecmis', kok: x.i[0], tani: t, cumle: x.k.en + ' ___ ' + x.i[1] + ', but ' + x.i[3] + '.', cevap: [x.v2], tr: x.k.tr + ' ' + x.i[4] + ' ' + misti(x.i[5]) + ' ama ' + x.i[7] + '.', neden: '{but} sonrası durumun değiştiğini söylüyor: past simple, {' + x.v2 + '}.' };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.i[1] + ', but ' + x.i[3] + '.',
          secenek: [x.v2, ['has ' + x.v3, 'Perfect “şu an hâlâ öyle” der. İkinci yarı ise durumun değiştiğini söylüyor.'], ['has ' + x.i[0], '{has} yanında üçüncü biçim gelir; ayrıca sonuç değiştiği için burada past simple gerekir.'], [x.i[0], 'Yalın biçim geçmişi göstermiyor.']],
          tr: x.k.tr + ' ' + x.i[4] + ' ' + misti(x.i[5]) + ' ama ' + x.i[7] + '.', neden: 'Sonuç artık geçerli değil: {' + x.v2 + '}.' };
      }
    ]
  });
})();
