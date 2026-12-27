/* Ünite 99: Sıfat sırası (a nice new house) ve look, feel, smell ile sıfat (you look tired) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [görüş, boy, yaş, renk, nereli, neyden, isim, TR] boş olan null */
  var ISIM = [
    ['a beautiful', null, 'old', null, null, 'wooden', 'table', 'eski, güzel, ahşap bir masa'],
    ['a lovely', 'little', null, null, null, 'glass', 'bird', 'minik, şirin, cam bir kuş'],
    ['a horrible', null, null, 'green', null, 'plastic', 'chair', 'yeşil, berbat, plastik bir sandalye'],
    ['a nice', null, 'new', 'blue', null, null, 'bike', 'güzel, yeni, mavi bir bisiklet'],
    ['a strange', 'tall', null, null, null, 'stone', 'house', 'uzun, tuhaf, taş bir ev'],
    ['an expensive', null, null, null, 'Italian', 'leather', 'bag', 'pahalı, İtalyan, deri bir çanta'],
    ['a funny', 'little', 'old', null, null, null, 'man', 'ufak tefek, yaşlı, komik bir adam'],
    ['a delicious', 'big', null, null, 'Turkish', null, 'breakfast', 'kocaman, nefis bir Türk kahvaltısı']
  ];
  var AD = ['görüş', 'boy', 'yaş', 'renk', 'nereli', 'neyden'];
  /* [cümle başı, sıfat, zarf, devam, TR] */
  var DUYU = {
    gunluk: [['This soup tastes ', 'strange', 'strangely', '.', 'Bu çorbanın tadı tuhaf.'], ['You look ', 'happy', 'happily', '. What’s happened?', 'Mutlu görünüyorsun. Ne oldu?'], ['The flowers smell ', 'wonderful', 'wonderfully', '.', 'Çiçekler harika kokuyor.'], ['Your hands feel ', 'cold', 'coldly', '. Here, take my gloves.', 'Ellerin buz gibi. Al, eldivenlerimi giy.'], ['That song sounds ', 'sad', 'sadly', '.', 'O şarkı kulağa hüzünlü geliyor.']],
    kariyer: [['Your plan sounds ', 'perfect', 'perfectly', '.', 'Planın kulağa kusursuz geliyor.'], ['The boss looks ', 'angry', 'angrily', ' this morning.', 'Patron bu sabah kızgın görünüyor.'], ['The new office feels ', 'strange', 'strangely', ' without you.', 'Yeni ofis sensiz bir tuhaf.'], ['The coffee here tastes ', 'terrible', 'terribly', '.', 'Buradaki kahvenin tadı berbat.'], ['Everyone seemed ', 'nervous', 'nervously', ' before the meeting.', 'Toplantıdan önce herkes gergin görünüyordu.']]
  };
  /* [cümle başı, doğru sıra, ters sıra, neden, devam, TR] yaz */
  var IKILI = [['She’s got ', 'big brown eyes', 'brown big eyes', 'Boy renkten önce: {big brown}.', 'brown, big', '.', 'Kocaman kahverengi gözleri var.'], ['He drives ', 'an old red van', 'a red old van', 'Yaş renkten önce: {old red}.', 'red, old', '.', 'Eski, kırmızı bir minibüs kullanır.'], ['They live in ', 'a small stone cottage', 'a stone small cottage', 'Neyden yapıldığı isme en yakın: {small stone}.', 'stone, small', '.', 'Küçük, taş bir kulübede oturuyorlar.'], ['I bought ', 'a cheap plastic umbrella', 'a plastic cheap umbrella', 'Görüş önde, malzeme isme bitişik: {cheap plastic}.', 'plastic, cheap', '.', 'Ucuz, plastik bir şemsiye aldım.'], ['It was ', 'a lovely sunny day', 'a sunny lovely day', 'Görüş en önde: {lovely sunny}.', 'sunny, lovely', '.', 'Güneşli, çok güzel bir gündü.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function an(s) { return s.replace(/^an? /, ''); }

  T.unite({
    no: 99,
    slogan: 'Küçük eski kırmızı araba',
    kesif: {
      tur: 'tablo',
      giris: 'Bir bitpazarındasın, satıcı eşyayı övdükçe övüyor. Sıfat ekle, **nereye girdiğine** bak. Hangisi hep en önde, hangisi isme yapışık?',
      gruplar: [['Eşya', ['araba', 'kutu', 'çizme']], ['Kaç sıfat?', ['bir', 'iki', 'üç', 'dört']]],
      kur: function (s) {
        return [
          [{ parca: ['a ', ['red', 'p-be'], ' car'], tr: 'kırmızı bir araba' }, { parca: ['an ', ['old', 'p-ing'], ' ', ['red', 'p-be'], ' car'], tr: 'eski, kırmızı bir araba' }, { parca: ['a ', ['small', 'p-ing'], ' ', ['old', 'p-ing'], ' ', ['red', 'p-be'], ' car'], tr: 'küçük, eski, kırmızı bir araba' }, { parca: ['a ', ['lovely', 'p-s'], ' ', ['small', 'p-ing'], ' ', ['old', 'p-ing'], ' ', ['red', 'p-be'], ' car'], tr: 'küçük, eski, kırmızı, şirin bir araba' }],
          [{ parca: ['a ', ['wooden', 'p-be'], ' box'], tr: 'ahşap bir kutu' }, { parca: ['a ', ['black', 'p-be'], ' ', ['wooden', 'p-be'], ' box'], tr: 'siyah, ahşap bir kutu' }, { parca: ['a ', ['big', 'p-ing'], ' ', ['black', 'p-be'], ' ', ['wooden', 'p-be'], ' box'], tr: 'büyük, siyah, ahşap bir kutu' }, { parca: ['a ', ['strange', 'p-s'], ' ', ['big', 'p-ing'], ' ', ['black', 'p-be'], ' ', ['wooden', 'p-be'], ' box'], tr: 'büyük, siyah, ahşap, tuhaf bir kutu' }],
          [{ parca: [['leather', 'p-be'], ' boots'], tr: 'deri çizme' }, { parca: [['Spanish', 'p-be'], ' ', ['leather', 'p-be'], ' boots'], tr: 'İspanyol deri çizme' }, { parca: [['new', 'p-ing'], ' ', ['Spanish', 'p-be'], ' ', ['leather', 'p-be'], ' boots'], tr: 'yeni, İspanyol deri çizme' }, { parca: [['gorgeous', 'p-s'], ' ', ['new', 'p-ing'], ' ', ['Spanish', 'p-be'], ' ', ['leather', 'p-be'], ' boots'], tr: 'yeni, İspanyol, deri, nefis bir çizme' }]
        ][s[0]][s[1]];
      },
      sonuc: '**Senin görüşün** en önde: {lovely, strange}. Ortada ölçülebilenler, boy sonra yaş: {small old}. İsme yakın olan **değişmeyenler**: renk, nereli, neyden: {black Spanish leather}.'
    },
    ogren: {
      sezdir: 'Kayıp çantanı görevliye anlatıyorsun: büyük, eski, kahverengi, deri. Türkçede sırayı istediğin gibi karıştırabilirsin. İngilizcede {a leather brown old big bag} dersen görevli seni anlar ama kaşını kaldırır. Sırayı kimse kuraldan öğrenmez, kulak öğrenir: {a big old brown leather bag}.',
      mantik: [
        'Dışarıdan içeriye: **görüş → boy → yaş → renk → nereli → neyden → isim**. Tartışılabilen en uzakta, eşyanın özü isme en yakın. Gerçek hayatta iki üç sıfat yeter: {a nice little cafe}. Dördü birden bitpazarı şiiridir.',
        'Sıfat isimden önce gelir, bir de {be, look, feel, sound, smell, taste, seem} ardından: {You look tired. It smells good.} Bu fiiller eylem anlatmaz, araya {is} koyar gibi durur. O yüzden arkalarında zarf değil **sıfat** var: {It smells good}, “kokusu iyi”.'
      ],
      kurulum: [
        ['Görüş önde', 'a nice new house', 'görüş + ölçülebilen'],
        ['Boy, yaş, renk', 'a big old black dog', 'boy + yaş + renk'],
        ['Nereli, neyden', 'a Turkish silver ring', 'nereli + malzeme + isim'],
        ['İki renk', 'a black and white cat', 'renk + and + renk'],
        ['Duyu fiilleri', 'You look tired. It sounds great.', 'look / sound / feel ... + sıfat']
      ],
      kullanim: [
        { ad: 'Eşya tarif ederken', ac: 'Kayıp eşya, alışveriş, bitpazarı.', gunluk: [['It’s a small black leather purse.', 'Küçük, siyah, deri bir cüzdan.']], kariyer: [['We need a big round table.', 'Büyük, yuvarlak bir masaya ihtiyacımız var.']] },
        { ad: 'İnsan tarif ederken', ac: 'Birden çok sıfat yan yana gelince sıra bellidir: önce boy, sonra yaş, sonra renk.', gunluk: [['He’s got long dark hair.', 'Uzun, koyu renk saçları var.']], kariyer: [['Look for a tall young man in a suit.', 'Takım elbiseli, uzun boylu, genç bir adam ara.']] },
        { ad: 'look, seem + sıfat', ac: 'Yapılan işi değil, dışarıdan görünen hâli anlatırsın; bu yüzden zarf değil sıfat gelir.', gunluk: [['You look different. New glasses?', 'Farklı görünüyorsun. Yeni gözlük mü?']], kariyer: [['The client seemed pleased.', 'Müşteri memnun görünüyordu.']] },
        { ad: 'smell, taste, feel, sound', ac: 'Burun, dil, el, kulak.', gunluk: [['Something smells delicious!', 'Bir şey nefis kokuyor!']], kariyer: [['That sounds reasonable.', 'Kulağa makul geliyor.']] },
        { ad: 'first, next, last + sayı', ac: 'Türkçede “iki ilk gün” demeyiz, İngilizcede de sayı arkada kalır: {the first two days}.', gunluk: [['The first two days were cold.', 'İlk iki gün soğuktu.']], kariyer: [['Please read the last three pages.', 'Lütfen son üç sayfayı oku.']] }
      ],
      yazim: [
        ['a big old brown bag', 'Farklı türden sıfatların arasına and girmez. Virgül de çoğu zaman gerekmez.'],
        ['a black and white film', 'Aynı türden iki sıfat, iki renk: aralarına and gelir.']
      ],
      tuzaklar: [
        { yanlis: 'a red small car', dogru: 'a small red car', neden: 'Türkçede “kırmızı küçük araba” olur. İngilizcede boy hep renkten önce durur.' },
        { yanlis: 'It smells well.', dogru: 'It smells good.', neden: '“İyi kokuyor”daki “iyi” {well} çağırır. Ama kokunun kendisi iyi: {smell} + sıfat.' },
        { yanlis: 'You look tiredly.', dogru: 'You look tired.', neden: '{look} burada “bakmak” değil “görünmek”. Araya {are} koyar gibi düşün: sıfat gelir.' },
        { yanlis: 'cars reds', dogru: 'red cars', neden: 'Sıfat hep isimden önce ve hiç {-s} almaz, isim çoğul olsa bile.' },
        { yanlis: 'the two first weeks', dogru: 'the first two weeks', neden: '“İlk iki hafta” gibi, sıra aynı: {first, next, last} önde, sayı arkada.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’ve lost a big old brown bag.', durum: 'Kayıp eşya bürosunda önündeki kadın çantasını anlatıyor. Ne kaybetmiş?', secenekTr: true,
        secenek: ['Büyük, eski, kahverengi bir çanta.', ['Büyük, yeni, kahverengi bir çanta.', '{old}: eski. Yeni olsaydı {new} duyardın.'], ['Büyük, eski, siyah bir çanta.', '{brown}: kahverengi. Siyah {black} olurdu.']],
        tr: 'Büyük, eski, kahverengi bir çanta kaybettim.', neden: 'Boy, yaş, renk: {big old brown}. Kulağın bu sırayı bekler.', ipucu: ['Üç sıfat var: boy, yaş, renk.', 'Çantadan hemen önceki kelime rengi söylüyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Kuzenin yeni arabasını gönderdi. Kibrit kutusu kadar, kıpkırmızı.', cumle: 'Look! He’s bought ___!',
        secenek: ['a small red car', ['a red small car', 'Boy renkten önce gelir: {small red}.'], ['a car small red', 'Sıfatlar isimden önce durur: {a small red car}.']],
        tr: 'Bak! Küçük, kırmızı bir araba almış!', neden: 'Birden çok sıfatın sırası bellidir: Önce boy, sonra renk gelir, isim en sonda kalır.', ipucu: ['Biri boy, biri renk. Hangisi arabaya daha yakın?', 'Renk değişmez, isme yakın durur.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'look', fiil: 'look / tired', durum: 'Ece kapıda. Gözlerinin altı mosmor, ayakkabısının tekini ters giymiş.', cumle: 'Oh, Ece. You ___! Sit down.', cevap: ['look tired'],
        tani: { 'look tiredly': '{look} “görünmek” olunca sıfat ister: {look tired}.', 'look like tired': '{like} isimden önce gelir. Sıfatla yalnızca {look tired}.', 'are look tired': 'Tek fiil yeter: {look tired}.', 'look tiring': 'Yorulan o: {tired}.', 'looks tired': '{You} yanında {-s} olmaz: {look tired}.' },
        tr: 'Ah Ece. Yorgun görünüyorsun! Otur.', neden: 'Ece bir iş yapmıyor, dışarıdan öyle görünüyor. {look} bu anlamda zarf değil sıfat ister: {tired}.', ipucu: ['“Yorgun görün-”: araya hiçbir şey girmez.', '{You are tired}: {are} yerine {look} koy.'] },
      { id: 'n4', tur: 'diz', durum: 'Dedenin sandığından bir kutu çıktı. İçinden toz ve bir masal kokusu yayılıyor.', tr: 'Eski, güzel, ahşap bir kutu buldum.', parca: ['I found', 'a beautiful', 'old', 'wooden', 'box.'], sahte: ['woods', 'oldly'],
        neden: 'Görüş ({beautiful}), yaş ({old}), neyden ({wooden}), sonra isim.', ipucu: ['Senin görüşün en önde.', 'Neyden yapıldığı isme en yakın.'] },
      { id: 'n5', tur: 'sec', durum: 'Mutfaktan tarçın ve tereyağı kokusu geliyor. Burnun seni ele verdi.', cumle: 'Mmm! That smells ___!',
        secenek: ['good', ['well', '“İyi” kokunun kendisi: sıfat gerekir, {good}.'], ['goodly', 'İngilizcede bu işi {good} yapar: {smells good}.']],
        tr: 'Mmm! Çok güzel kokuyor!', neden: '{smell} + sıfat. Koku nasıl? İyi: {good}.', ipucu: ['{That is ...} deseydin ne gelirdi?', 'Koklama işini anlatmıyorsun, kokuyu anlatıyorsun.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'black, long', fiil: 'long / black / hair', durum: 'Polis, bisikletini çalan kişiyi soruyor. Sırtından gördün, saçları beline kadardı.', cumle: 'She had ___.', cevap: ['long black hair'],
        tani: { 'black long hair': 'Uzunluk renkten önce: {long black hair}.', 'a long black hair': '{a} koyarsan tek tel saç olur! {long black hair}.', 'long black hairs': 'Saçın tamamı sayılmaz: {hair}.', 'long and black hair': 'Farklı türden sıfatların arasına {and} girmez: {long black hair}.' },
        tr: 'Uzun, siyah saçları vardı.', neden: 'Boy → renk → isim. {hair} burada sayılmaz.', ipucu: ['Biri uzunluk, biri renk. Hangisi saça daha yakın?', '{hair} başına {a} almaz.'] },
      { id: 'n7', tur: 'sec', durum: 'Grup buluşma saatini öneriyor: Cuma, sekiz, çatıda.', cumle: 'Friday at eight, on the roof? That ___!',
        secenek: ['sounds great', ['sounds greatly', '{sound} burada “kulağa gelmek”, sıfat ister: {sounds great}.'], ['hears great', 'Duyduğun şey nasıl? {sound}: {sounds great}.']],
        tr: 'Cuma sekizde, çatıda mı? Kulağa harika geliyor!', neden: '{That sounds great!} Bir öneriye en doğal evet.', ipucu: ['“Kulağa ... geliyor” tek fiil.', 'O fiilin arkasında sıfat gelir.'] },
      { id: 'n8', tur: 'diz', durum: 'Bir arkadaşın tatilini soruyor. Yağmurla başladı.', tr: 'İlk iki gün korkunçtu.', parca: ['The first', 'two days', 'were', 'awful.'], sahte: ['awfully.', 'day'],
        neden: '{first} önde, sayı arkada: Türkçeyle aynı sıra. {were} arkasında sıfat.', ipucu: ['“İlk iki”: Türkçedeki sırayı koru.', '{were} arkasında sıfat gelir.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'green, tiny', fiil: 'tiny / green / plastic / frog', durum: 'Kayıp eşya bürosu. Görevli sabırla yazıyor, sen de ciddisin.', diyalog: [['Görevli', 'So, what have you lost?'], ['Sen', 'It’s a ___. His name’s Kevin.']], cevap: ['tiny green plastic frog'],
        tani: { 'green tiny plastic frog': 'Boy renkten önce: {tiny green}.', 'plastic tiny green frog': 'Neyden yapıldığı isme en yakın: {plastic frog}.', 'plastic green tiny frog': 'Tam tersi sıra: {tiny green plastic frog}.', 'tiny plastic green frog': 'Renk malzemeden önce: {green plastic}.', 'green plastic tiny frog': 'Boy en önde: {tiny green plastic frog}.' },
        tr: 'Minicik, yeşil, plastik bir kurbağa. Adı Kevin.', neden: 'Boy → renk → neyden → isim.', ipucu: ['Üç sıfat: boy, renk, malzeme. Hangisi kurbağaya yapışık?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı aşçıyı konuşuyor.', diyalog: [['Ali', 'He tasted the soup. He looked awful.'], ['Mina', 'He tasted the soup. It looked awful.']],
        secenek: ['Ali’ye göre aşçının hâli kötüydü, Mina’ya göre çorbanın.', ['Mina’ya göre aşçının hâli kötüydü, Ali’ye göre çorbanın.', '{He looked awful}: kötü görünen kişi. Bunu söyleyen Ali.'], ['İkisine göre de aşçı kötü bir bakış attı.', '{look} + sıfat “bakmak” değil “görünmek”.']],
        tr: 'Ali: Çorbanın tadına baktı. Berbat görünüyordu (aşçı). Mina: Çorbanın tadına baktı. Berbat görünüyordu (çorba).', neden: '{look} arkasındaki sıfat özneyi anlatır: {He} aşçı, {It} çorba. Türkçede ikisi de “görünüyordu”.', ipucu: ['İkinci cümlelerin ilk kelimesi kimi, neyi gösteriyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'feel', fiil: 'feel / terrible', durum: 'Telefonda sesin kısık, burnun akıyor. Patron da hattın öbür ucunda.', diyalog: [['Patron', 'Are you coming in today?'], ['Sen', 'I’m sorry, no. I ___.']], cevap: ['feel terrible', 'am feeling terrible'],
        tani: { 'feel terribly': '{feel} arkasında sıfat: {feel terrible}.', 'feel myself terrible': '“Kendimi kötü hissediyorum”daki “kendimi” İngilizcede yok: {feel terrible}.', 'am feeling terribly': '{feel} arkasında sıfat: {feeling terrible}.', 'am feel terrible': 'Ya {feel} ya {am feeling}: {I feel terrible}.' },
        tr: 'Üzgünüm, hayır. Kendimi berbat hissediyorum.', neden: '{feel} + sıfat. “Kendimi” söylenmez.', ipucu: ['“Kendimi” kelimesini at, geriye ne kalıyor?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Bitpazarında satıcı sensin. Nora elinde tuhaf bir eşya tutuyor. Onu sat: nasıl görünüyor, neyden yapılmış, nasıl kokuyor, başka ne var?', diyalog: [['Nora', 'What on earth is this?'], ['Sen', '...']],
        olcut: ['En az üç eşya, ikişer üçer sıfatla.', 'Görüş önde, malzeme isme yakın.', 'En az iki duyu fiili + sıfat: {looks, smells, feels}.'], ornek: 'Ah, that’s a wonderful old silver spoon with a hole in it. It looks useless, but it’s perfect for people on a diet. Smell it! It smells terrible, I know. That’s history. I’ve also got a pair of small red leather shoes and a strange little wooden dog. The dog feels warm in winter. You look interested. Shall we say ten euros?' },
      { id: 'o5', tur: 'sec', durum: 'Çorbadan bir kaşık aldın. Kaşlar kalktı, sofra sustu.', diyalog: [['Ece', 'Well? Be honest.'], ['Sen', 'It tastes ... ___. Is there chocolate in it?']],
        secenek: ['interesting', ['interestingly', '{taste} arkasında sıfat: {tastes interesting}.'], ['interested', 'Çorba ilgi duymaz! İlgi çekiyor: {interesting}.']],
        tr: 'Tadı ... ilginç. İçinde çikolata mı var?', neden: '{taste} + sıfat. Üstelik “ilginç” burada kibar bir kaçış.', ipucu: ['{It is ...} deseydin ne gelirdi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'last', fiil: 'last / three', durum: 'Kitabı ödünç vermiştin. Arkadaşın geri getirdi, yüzü kireç gibi.', diyalog: [['Deniz', 'I’m so sorry. My dog ate ___ pages.'], ['Sen', 'What? So who was the killer?']], cevap: ['the last three'],
        tani: { 'the three last': '{last} önde, sayı arkada: {the last three}.', 'last three': 'Hangi sayfalar belli: başına {the}: {the last three}.', 'last the three': '{the} en başta: {the last three}.' },
        tr: 'Çok özür dilerim. Köpeğim son üç sayfayı yedi.', neden: '{the} + {last} + sayı + isim. Türkçedeki “son üç” ile aynı sıra.', ipucu: ['“Son üç sayfa”: Türkçedeki sıra burada işe yarıyor.'] },
      { id: 'o7', tur: 'diz', durum: 'Nora sana kafenin yerini anlatıyor.', tr: 'Köprünün yanında şirin, küçük bir İtalyan kafesi var.', parca: ['There’s', 'a lovely', 'little', 'Italian', 'cafe', 'by the bridge.'], sahte: ['Italy', 'a lovelily'],
        neden: 'Görüş ({lovely}), boy ({little}), nereli ({Italian}), isim.', ipucu: ['Görüş önde. “İtalyan” kafeye yapışık.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hayaletli bir köşkte açık artırma var ve eşyalar sahibini kendi seçiyor. Üç eşyayı tarif et: nasıl görünüyorlar, neyden yapılmışlar, nasıl kokup ses çıkarıyorlar?',
        olcut: ['En az üç eşya, ikişer ya da üçer sıfatla, doğru sırada.', 'En az üç duyu fiili + sıfat.', 'Eşyalardan biri birini seçti.'], ornek: 'The first thing was a huge black piano. It looked asleep. When I touched it, it felt warm, like a cat. Next came a pretty little silver bell. It sounded angry, and nobody wanted it. Then they brought in an ugly old green armchair. It smelled strange, a bit like rain and old soup. Everybody laughed, but the chair walked across the room and stopped behind me. I sat down. It felt perfect. I didn’t buy it. It bought me.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Satılık bir eşyan için dürüst bir ilan yaz: neye benziyor, neyden, kaç yaşında, nasıl kokuyor? Kusurunu da söyle.', kariyer: 'İş yerinde ikinci el satılacak bir eşya için dürüst bir ilan yaz: neye benziyor, neyden, kaç yaşında, nasıl hissettiriyor? Kusurunu da söyle.',
        olcut: ['En az üç kez iki üç sıfatlı isim.', 'En az iki duyu fiili + sıfat.', 'Dürüst bir kusur.'], ornek: 'For sale: a comfortable old leather sofa. It looks tired, but it feels wonderful. It’s got four strong wooden legs, and one of them is shorter than the others. It smells a little sweet because my son dropped honey on it in 2019. There’s also a small round hole at the back. Free delivery, but please bring two tall friends.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir parfüm markası hayatının kokularını istiyor: çocukluğunun sokağı, dolmuş, pazar sabahı, ilk günün gerginliği. Beş kokuyu anlat: nasıl koku, nasıl hissettiriyor?',
        olcut: ['En az dört {smells / feels} + sıfat.', 'En az iki sıfatlı isimlerle görüntü.', 'Bir de beklenmedik koku.'], ornek: 'Number one: a hot old bus in August. It smells human. Number two: Sunday morning at home. It smells sweet, and it feels slow. Number three: my grandmother’s small blue kitchen. It smells green, because of the mint. Number four: the first day at a new job. It smells clean and a bit frightened. Number five: rain on a warm stone road. It feels like the end of a good film.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Menülerde {fresh Turkish bread}, şampuanlarda {feels soft}, ilanlarda {lovely big flat} yazar. Üç örnek bul ya da hatırla. Sıfatlar hangi sırada?',
        olcut: ['Gerçek örnekler yakaladım.', 'Sıfatların türünü söyledim: görüş, boy, renk ...', 'Kendi ilanımı yazdım.'], ornek: 'On a menu I read: crispy golden chips. First opinion, then colour. My shampoo says: Your hair feels soft. After “feels” there’s an adjective. A flat advert says: lovely big sunny rooms. Opinion comes first again. My advert: Ugly little yellow car. Sounds terrible, looks funny, never stops.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'She gave me ___ for my birthday.', secenek: ['a nice warm jumper', ['a warm nice jumper', 'Görüş önde: {nice warm}.'], ['a jumper nice warm', 'Sıfatlar isimden önce durur: {a nice warm jumper}.']], tr: 'Doğum günümde bana sıcacık, güzel bir kazak verdi.', neden: 'Görüş ({nice}) önde, eşyanın özelliği ({warm}) arkada.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'sound', fiil: 'sound / strange', cumle: 'Your voice ___ today. Have you got a cold?', cevap: ['sounds strange'], tani: { 'sounds strangely': '{sound} arkasında sıfat: {sounds strange}.', 'sound strange': '{Your voice} tekil: {sounds strange}.', 'is sounding strange': 'Bu fiil burada geniş zamanda: {sounds strange}.', 'sounds like strange': '{like} isimden önce gelir: {sounds strange}.' }, tr: 'Bugün sesin tuhaf geliyor. Üşüttün mü?', neden: '{sound} + sıfat: “kulağa ... gelmek”.' },
      { id: 'h3', tur: 'sec', cumle: 'The ___ weeks of a new job are the hardest.', secenek: ['first three', ['three first', '{first} önde, sayı arkada: {first three}.'], ['firsts three', 'Sıfat {-s} almaz: {first three}.']], tr: 'Yeni bir işin ilk üç haftası en zorudur.', neden: '{first, next, last} + sayı: Türkçeyle aynı sıra.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'black, white', fiil: 'black / white', cumle: 'They only watch old ___ films, never colour ones.', cevap: ['black and white'], tani: { 'black white': 'İki renk arasına {and} gelir: {black and white}.', 'white and black': 'Kalıbın sırası sabit: {black and white}.', 'blacks and whites': 'Sıfat {-s} almaz: {black and white}.' }, tr: 'Yalnızca eski siyah beyaz filmler izlerler, renklileri asla.', neden: 'Aynı türden iki sıfat {and} ile bağlanır.' },
      { id: 'h5', tur: 'sec', cumle: 'Don’t worry. Everything will look ___ in the morning.', secenek: ['different', ['differently', '{look} “görünmek”: sıfat ister, {different}.'], ['difference', 'Bu bir isim. {look} + sıfat: {different}.']], tr: 'Merak etme. Sabah her şey farklı görünecek.', neden: '{look} + sıfat.' },
      { id: 'h6', tur: 'diz', tr: 'Uzun boylu, yaşlı bir adam sana bu mektubu bıraktı.', parca: ['A tall', 'old man', 'left', 'you', 'this letter.'], sahte: ['man old', 'leaved'], neden: 'Boy ({tall}), yaş ({old}), isim ({man}).' }
    ],

    uret: [
      function () {
        var o = R.sec(ISIM), i, d = [], a, b, k;
        for (i = 0; i < 6; i++) if (o[i]) d.push([an(o[i]), AD[i]]);
        function kur(x) { var ilk = x[0]; return (/^[aeiouAEIOU]/.test(ilk) ? 'an ' : 'a ') + x.join(' ') + ' ' + o[6]; }
        a = d.map(function (x) { return x[0]; });
        b = a.slice().reverse();
        k = a.slice(1).concat(a[0]);
        return { tur: 'sec', cumle: 'Look, it’s ___!', secenek: [kur(a), [kur(b), 'Sıra tersine dönmüş: ' + d.map(function (x) { return x[1]; }).join(' → ') + '.'], [kur(k), 'Görüş en önde durur: {' + a[0] + '}.']], tr: 'Bak, ' + o[7] + '!', neden: d.map(function (x) { return x[1] + ' {' + x[0] + '}'; }).join(' → ') + ' → isim.' };
      },
      function () {
        var o = al(DUYU);
        return { tur: 'sec', cumle: o[0] + '___' + o[3], secenek: [o[1], [o[2], 'Bu fiil burada {be} gibi davranır, arkasında sıfat gelir: {' + o[1] + '}.'], ['like ' + o[1], '{like} isimden önce gelir. Sıfat doğrudan bağlanır: {' + o[1] + '}.']], tr: o[4], neden: '{look, sound, feel, smell, taste, seem} + sıfat.' };
      },
      function () {
        var o = R.sec(IKILI), t = {};
        t[o[2]] = o[3];
        return { tur: 'yaz', zaman: 'kalip', kok: o[4], fiil: o[4] + ' + ' + o[1].split(' ').pop(), tani: t, cumle: o[0] + '___' + o[5], cevap: [o[1]], tr: o[6], neden: o[3] };
      }
    ]
  });
})();
