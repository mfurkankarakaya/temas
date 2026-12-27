/* Ünite 108: En üstünlük (the longest, the most useful, best, worst; in ve of; ... I’ve ever ...) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, sıfat, cevap, sapma, neden, devam, TR] */
  var EN = [['It’s ', 'long', 'the longest', 'the most long', 'Tek hece {-est} alır: {the longest}.', ' bridge in the country.', 'Ülkenin en uzun köprüsü.'], ['Who’s ', 'funny', 'the funniest', 'the most funny', '{-y} ile biten {-iest} olur: {the funniest}.', ' person in your family?', 'Ailenizde en komik kişi kim?'], ['That was ', 'bad', 'the worst', 'the baddest', '{bad} kılık değiştirir: {the worst}.', ' coffee in the world.', 'Dünyanın en kötü kahvesiydi.'], ['This is ', 'good', 'the best', 'the goodest', '{good} kılık değiştirir: {the best}.', ' seat in the cinema.', 'Sinemanın en iyi yeri burası.'], ['August is ', 'hot', 'the hottest', 'the hotest', '{t} ikizleşir: {the hottest}.', ' month here.', 'Burada en sıcak ay ağustostur.'], ['Ankara’s ', 'big', 'the second biggest', 'second the biggest', 'Sıra sayısı {the} ile sıfatın arasına girer: {the second biggest}.', ' city in Türkiye.', 'Ankara Türkiye’nin ikinci büyük şehri.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var UZUN = {
    gunluk: [['It’s ', 'the most comfortable', 'the more comfortable', 'İkiden fazlası arasında {more} değil {most}: {the most comfortable}.', 'most comfortable', 'İsimle birlikte {the} de gerekir: {the most comfortable}.', ' sofa in the shop.', 'Dükkândaki en rahat kanepe.'], ['What’s ', 'the cheapest', 'the most cheap', 'Tek hece {-est} alır: {the cheapest}.', 'cheapest', 'İsimle birlikte {the} de gerekir: {the cheapest way}.', ' way to get there?', 'Oraya gitmenin en ucuz yolu ne?'], ['He’s ', 'the laziest', 'the most lazy', '{-y} ile biten {-iest} olur: {the laziest}.', 'the lazyest', '{y} → {i}: {the laziest}.', ' cat in the building.', 'Apartmanın en tembel kedisi.'], ['It was ', 'the happiest', 'the most happy', '{-y} ile biten {-iest} olur: {the happiest}.', 'the happyest', '{y} → {i}: {the happiest}.', ' day of my life.', 'Hayatımın en mutlu günüydü.']],
    kariyer: [['This is ', 'the most important', 'the more important', 'Hepsinin içinde “en”: {the most important}.', 'the importantest', 'Uzun sıfat kuyruk almaz: {the most important}.', ' meeting of the year.', 'Yılın en önemli toplantısı bu.'], ['Friday’s ', 'the busiest', 'the most busy', '{-y} ile biten {-iest} olur: {the busiest}.', 'the busyest', '{y} → {i}: {the busiest}.', ' day of the week.', 'Haftanın en yoğun günü cuma.'], ['She’s ', 'the most experienced', 'the experiencedest', 'Uzun sıfat kuyruk almaz: {the most experienced}.', 'most experienced', 'İsimle birlikte {the} de gerekir: {the most experienced}.', ' person on the team.', 'Ekibin en deneyimli kişisi o.'], ['They sell ', 'the freshest', 'the most fresh', 'Tek hece {-est} alır: {the freshest}.', 'the fresher', 'Hepsinin içinde “en”: {the freshest}.', ' bread in town.', 'Şehrin en taze ekmeğini satıyorlar.']]
  };
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] in, of, ever */
  var YER = [['It’s the tallest building ', 'in', 'of', 'Yer ve topluluk {in} ister: {in the world}.', 'from', '“Dünya-nın en ...” için {in}: {in the world}.', ' the world.', 'Dünyanın en yüksek binası.'], ['It was the shortest day ', 'of', 'in', 'Süreyi {of} bağlar: {of the year}.', 'from', '“Yıl-ın en ...” için {of}: {of the year}.', ' the year.', 'Yılın en kısa günüydü.'], ['Lake Van is the biggest lake ', 'in', 'of', '“Türkiye’nin”deki “-nin” {of} çağırır ama yer {in} ister.', 'from', '{from} geldiği yeri söyler. “Türkiye’nin en ...”: {in Türkiye}.', ' Türkiye.', 'Van Gölü Türkiye’nin en büyük gölüdür.'], ['It’s the best soup ', 'I’ve ever had', 'I’ve never had', '{never} “hiç yemedim” der. Yedin, hem de en iyisini: {ever}.', 'I ever have', 'Bugüne kadarki hayatın: {I’ve ever had}.', '!', 'Hayatımda içtiğim en iyi çorba!'], ['That’s the strangest thing ', 'he’s ever said', 'he’s never said', '{never} “hiç söylemedi” der. Söyledi: {ever}.', 'he ever says', 'Bugüne kadarki hayatı: {he’s ever said}.', '.', 'Söylediği en tuhaf şey bu.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 108,
    slogan: 'Hayatımın en uzun filmi',
    kesif: {
      tur: 'sinif',
      giris: 'Rekorlar kitabı hazırlıyoruz. Her sıfatın önünde {the} hazır bekliyor. Kuyruğu {-est} mi olsun, yardımcısı {most} mu?',
      soru: '-est mi, most mu?',
      etiketler: [['est', 'Kuyruk: -est'], ['most', 'Yardımcı: most']],
      maddeler: [
        { f: 'old', tr: 'en yaşlı', k: 'est', cumle: 'the oldest tree in the village', ipucu: 'Tek hece.' },
        { f: 'beautiful', tr: 'en güzel', k: 'most', cumle: 'the most beautiful beach in Muğla', ipucu: 'Üç hece: kuyruk taşıyamaz.' },
        { f: 'dirty', tr: 'en kirli', k: 'est', cumle: 'the dirtiest car in the street', ipucu: 'İki hece ama son harfi y.' },
        { f: 'useful', tr: 'en yararlı', k: 'most', cumle: 'the most useful app on my phone', ipucu: 'Sonu -ful. Kuyruk takınca dilin dolanıyor.' },
        { f: 'loud', tr: 'en gürültülü', k: 'est', cumle: 'the loudest neighbour in the world', ipucu: 'Tek hece.' },
        { f: 'expensive', tr: 'en pahalı', k: 'most', cumle: 'the most expensive tea in Ankara', ipucu: 'Uzun kelime yardımcı ister.' }
      ],
      sonuc: 'Kısa sıfat {the ... -est}, uzun sıfat {the most ...}. Kural karşılaştırmadakiyle aynı: {-er} yerine {-est}, {more} yerine {most}. Başta {the} var, çünkü “en” olan **tektir**.'
    },
    ogren: {
      sezdir: 'Annen fotoğraf albümünü açtı: “Bu da hayatımın en uzun yolculuğu.” Türkçede her sıfatın önüne “en” koyarsın. İngilizcede “en” iki parça: başta {the}, sonda {-est} ya da önde {most}. {the longest journey} dediğinde herkes hangi yolculuktan söz ettiğini bilir, çünkü ondan bir tane var.',
      mantik: [
        'Kısa: {the oldest, the biggest, the easiest}. Uzun: {the most important}. Asiler: {the best, the worst, the furthest}. Az olan: {the least expensive}. {my, his, our} varsa {the} çekilir: {my best friend}. Sıralama: {the second biggest}.',
        'Neyin içinde en? Yer ve topluluk {in}: {in the world, in my family}. Süre ve sayı {of}: {of the year, of the three}. Hayatının rekoru: {the best film I’ve ever seen}. Burada {ever} “bugüne dek” demek. {never} dersen anlam tersine döner.'
      ],
      kurulum: [
        ['Kısa', 'It’s the oldest house here.', 'the + sıfat + -est'],
        ['Uzun', 'It’s the most useful app.', 'the most + sıfat'],
        ['Asiler', 'the best, the worst, the furthest', 'good, bad, far'],
        ['Nerede', 'the tallest man in the world', 'in + yer / topluluk, of + süre'],
        ['Bugüne dek', 'the best film I’ve ever seen', '... + have ever + üçüncü biçim']
      ],
      kullanim: [
        { ad: 'Öneri istemek', ac: 'Turistin ilk cümlesi budur.', gunluk: [['What’s the best place to eat here?', 'Burada yemek yenecek en iyi yer neresi?']], kariyer: [['What’s the fastest way to the airport?', 'Havaalanına en hızlı nasıl gidilir?']] },
        { ad: 'Abartmak', ac: 'İngilizcede de herkes abartır.', gunluk: [['You’re the kindest person in the world!', 'Dünyanın en iyi insanısın!']], kariyer: [['This is the longest meeting ever.', 'Bu gelmiş geçmiş en uzun toplantı.']] },
        { ad: 'Hayatının rekoru', ac: '{the ... -est + I’ve ever ...}', gunluk: [['It’s the saddest song I’ve ever heard.', 'Duyduğum en hüzünlü şarkı.']], kariyer: [['It’s the hardest thing we’ve ever done.', 'Yaptığımız en zor iş bu.']] },
        { ad: 'Benim en ...', ac: '{my, your, his} gelince {the} çekilir.', gunluk: [['Ece’s my oldest friend.', 'Ece benim en eski arkadaşım.']], kariyer: [['Who’s your best customer?', 'En iyi müşteriniz kim?']] },
        { ad: 'En az', ac: '{the least} + uzun sıfat.', gunluk: [['I bought the least expensive one.', 'En ucuzunu aldım.']], kariyer: [['It’s the least interesting part of my job.', 'İşimin en sıkıcı yanı bu.']] }
      ],
      yazim: [
        ['the most', 'Konuşurken the ağzı kapalı “dı”, the oldest gibi ünlü önünde “di”.'],
        ['big → biggest', 'Tek harf ikizleşir: hottest, thinnest. -y → -iest: easiest, laziest.']
      ],
      tuzaklar: [
        { yanlis: 'It’s most beautiful place.', dogru: 'It’s the most beautiful place.', neden: 'Türkçede “en” yeter. İngilizcede tek olduğunu {the} söyler, o düşerse kalıp eksik kalır.' },
        { yanlis: 'the biggest city of Türkiye', dogru: 'the biggest city in Türkiye', neden: '“Türkiye’nin en büyük şehri”ndeki “-nin” {of} çağırır. Yerlerde {in} gelir.' },
        { yanlis: 'It’s the best film I’ve never seen.', dogru: 'It’s the best film I’ve ever seen.', neden: '“Hiç görmediğim kadar iyi” derken {never} dökülür. Ama filmi gördün: {ever}, “bugüne dek”.' },
        { yanlis: 'She’s the my best friend.', dogru: 'She’s my best friend.', neden: '{my} zaten hangisi olduğunu söylüyor. {the} ile yan yana durmaz.' },
        { yanlis: 'What’s the more important thing?', dogru: 'What’s the most important thing?', neden: 'İki şey arasında {more}. Hepsinin içinde “en” diyorsan {most}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'It’s the oldest building in the city.', durum: 'Rehber taş bir kapının önünde durdu, herkes telefonunu çıkardı. Ne dedi?', secenekTr: true,
        secenek: ['Şehrin en eski binası.', ['Şehrin en yüksek binası.', '{old}: eski. En yüksek {the tallest} olurdu.'], ['Bu bina eskisinden daha eski.', '{-est}: hepsinin içinde en eski. İkili karşılaştırma {older than} olurdu.']],
        tr: 'Şehrin en eski binası.', neden: '{the oldest}: “en eski”. {in the city}: nerede en eski, onu söyler.', ipucu: ['Kelimenin sonundaki kuyruk “en” diyor.', 'Taş kapı ne ipucu veriyor?'] },
      { id: 'n2', tur: 'sec', durum: 'Kedi üç gündür aynı minderde. Mama kabını ona sen götürüyorsun.', cumle: 'He’s ___ cat in the world.',
        secenek: ['the laziest', ['the most lazy', '{-y} ile biten iki heceli sıfat kuyruk alır: {the laziest}.'], ['laziest', 'Dünyada bir tane “en tembel” var, onu {the} söyler: {the laziest}.']],
        tr: 'Dünyanın en tembel kedisi.', neden: '{lazy → the laziest}: {y} harfi {i} olur, başa {the} gelir.', ipucu: ['İki hece, son harf {y}.', 'Tek olanın önünde hangi küçük kelime durur?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'good', fiil: 'good', durum: 'Lokantanın kapısında üç turist haritaya bakıyor. Sen buralısın.', cumle: 'Try the fish! It’s ___ in town.', cevap: ['the best'],
        tani: { best: 'Başına {the} gelir: {the best}.', 'the most good': '{good} kılık değiştirir: {the best}.', 'the goodest': '{good} kılık değiştirir: {the best}.', 'the better': 'Hepsinin içinde “en”: {the best}.', 'most good': '{good} kılık değiştirir: {the best}.' },
        tr: 'Balığı deneyin! Şehrin en iyisi.', neden: '{good → better → the best}. İsim söylenmese de {the} kalır.', ipucu: ['{good, better, ...}: üçüncüsü ne?', 'Başına {the} koymayı unutma.'] },
      { id: 'n4', tur: 'diz', durum: 'Doğum günü pastası masadan yere, köpeğin önüne kaydı. Çocuk ağlıyor.', tr: 'Bu, hayatımın en kötü günü!', parca: ['This is', 'the worst', 'day', 'of', 'my life!'], sahte: ['in', 'the baddest'],
        neden: '{bad → the worst}. Hayat bir süre: {of my life}.', ipucu: ['{bad} kuyruk takmaz, kılık değiştirir.', 'Süre ile hangi küçük kelime gelir?'] },
      { id: 'n5', tur: 'sec', durum: 'Yolda bir köy: iki ev, bir çeşme, seni karşılayan ciddi bir eşek. Levhada “Nüfus 9” yazıyor.', cumle: 'This must be the smallest village ___ the world!',
        secenek: ['in', ['of', '“Dünya-nın en ...” derken “-nın” {of} çağırır. Dünya bir yer: {in the world}.'], ['from', '{from} geldiği yeri söyler. Dünyada en küçük: {in the world}.']],
        tr: 'Burası dünyanın en küçük köyü olmalı!', neden: 'Yer ve topluluk {in} ister: {in the world, in Türkiye}. Süre {of} alır.', ipucu: ['Dünya bir yer mi, bir süre mi?', '“Dünya-da en küçük”: içinde.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'expensive', fiil: 'expensive', durum: 'Vitrinde bir çanta. Etiketteki sayıyı iki kere okudun, sonra telefon numarası sandın.', cumle: 'That’s ___ bag in the shop!', cevap: ['the most expensive'],
        tani: { 'the expensivest': 'Uzun sıfat kuyruk almaz: {the most expensive}.', 'most expensive': 'Başına {the} gelir: {the most expensive}.', 'the more expensive': 'Hepsinin içinde “en”: {the most expensive}.', 'the most expensivest': '“En” iki kere söylenmiş: {the most expensive}.' },
        tr: 'Dükkânın en pahalı çantası bu!', neden: 'Uzun sıfat: {the most} + sıfat. Kuyruk yok.', ipucu: ['Üç hece: yardımcı kelime gerekir.', '{more} değil, onun “en” hâli.'] },
      { id: 'n7', tur: 'sec', durum: 'Nora ninenin mantısını tattı, gözlerini kapadı, kaşığı bırakmadı.', cumle: 'Wow! This is the best food I’ve ___ eaten!',
        secenek: ['ever', ['never', '{never} “hiç yemedim” der. Yiyor, hem de en iyisini: {ever}.'], ['always', '{always} “her zaman” demek. Bugüne dek yediklerinin en iyisi: {ever}.']],
        tr: 'Vay! Bugüne kadar yediğim en iyi yemek bu!', neden: 'Bugüne dek yediğin bütün yemekleri ölçü alıyorsun. “En ... olanı”ndan sonra bu anlamı {ever} taşır.', ipucu: ['Nora mantıyı yedi mi, yemedi mi?', '“Bugüne dek” dört harfli bir kelime.'] },
      { id: 'n8', tur: 'diz', durum: 'Sınıf arkadaşların evlenmiş, sırada fotoğraflar var. Birini gösteriyorsun.', tr: 'Bu benim en eski arkadaşım.', parca: ['This is', 'my', 'oldest', 'friend.'], sahte: ['the', 'most old'],
        neden: '{my} varsa {the} çekilir: {my oldest friend}.', ipucu: ['{my} ile {the} yan yana durur mu?', 'Tek hece: kuyruk.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'easy', fiil: 'easy', durum: 'Sam haritayı ters tutuyor. Müzeye yürüyecek.', diyalog: [['Sam', 'How do I get to the museum?'], ['Sen', 'Follow the river. It’s ___ way.']], cevap: ['the easiest'],
        tani: { 'the most easy': '{-y} ile biten kuyruk alır: {the easiest}.', easiest: 'Başına {the} gelir: {the easiest}.', 'the easyest': '{y} → {i}: {the easiest}.', 'the easier': 'Bütün yolların içinde “en”: {the easiest}.' },
        tr: 'Nehri takip et. En kolay yol o.', neden: 'Birçok yoldan en kolayı bu. {easy} kısa sayılır, {y} harfi {i} olup {-est} alır.', ipucu: ['İki hece, son harf {y}. {the} unutulmasın.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı konserden çıktı.', diyalog: [['Ali', 'It’s the best concert I’ve ever been to.'], ['Nora', 'It’s one of the longest concerts I’ve ever been to.']],
        secenek: ['Ali hayran kalmış, Nora biraz sıkılmış olabilir.', ['Nora hayran kalmış, Ali biraz sıkılmış olabilir.', '{the best}: Ali için rekor. Nora yalnızca uzunluğundan söz ediyor.'], ['İkisi de konserin çok kısa olduğunu düşünüyor.', '{one of the longest}: en uzunlardan biri. Kısa diyen yok.']],
        tr: 'Ali: Gittiğim en iyi konserdi. Nora: Gittiğim en uzun konserlerden biriydi.', neden: '{one of the longest} + çoğul: “en uzunlardan biri”. Övgü mü, şikâyet mi, sıfat söyler.', ipucu: ['Nora iyi mi, uzun mu dedi?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'big / I / ever / see', durum: 'Ece akvaryumdan döndü, kollarını iki yana açabildiği kadar açtı.', diyalog: [['Ece', 'There was an octopus! It was ___!'], ['Mina', 'Did it wave back?']], cevap: ['the biggest I have ever seen', 'the biggest one I have ever seen'],
        tani: { 'the biggest i have never seen': 'Gördün, hem de en büyüğünü: {ever}.', 'the biggest i ever saw': 'Duyarsın. Bugüne kadarki hayatın için {I’ve ever seen}.', 'biggest i have ever seen': 'Başına {the} gelir.', 'the most big i have ever seen': 'Tek hece {-est} alır: {the biggest}.', 'the biggest i have ever saw': '{have} yanında üçüncü biçim: {seen}.' },
        tr: 'Bir ahtapot vardı! Gördüğüm en büyüğüydü!', neden: '{the biggest} + {I’ve ever} + üçüncü biçim. İsim belliyse söylenmeyebilir.', ipucu: ['Kuyruklu sıfat, ardından {I’ve ever} ve üçüncü biçim.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ilk kez şehrine geliyor, iki günü var. En iyi, en ucuz, en tuhaf yerleri anlat ve ona bir şey sor.', diyalog: [['Nora', 'I’ve only got two days! Where should I go?'], ['Sen', '...']],
        olcut: ['En az iki {-est}, iki {the most}.', 'En az bir {in} + yer ya da {of} + süre.', 'Bir {I’ve ever ...}.'], ornek: 'Start at the old market. It’s the cheapest place in the city, and the noisiest. Then go to the castle. It’s the best view I’ve ever seen, but it’s also the longest walk. The most interesting museum is the one with nobody in it. The best soup’s at the bus station. I’m serious! Friday’s the busiest day of the week, so come on Sunday. What’s the strangest thing you’ve ever eaten?' },
      { id: 'o5', tur: 'sec', durum: 'Yarış bitti. Kerem podyumda, gümüş madalyası göğsünde.', diyalog: [['Deniz', 'So you didn’t win.'], ['Kerem', 'No, but I’m ___ runner in Bursa!']],
        secenek: ['the second fastest', ['second the fastest', '{the} başta durur, sayı ardından gelir: {the second fastest}.'], ['the fastest second', 'Sayı sıfattan önce gelir: {the second fastest}.']],
        tr: 'Hayır, ama Bursa’nın en hızlı ikinci koşucusuyum!', neden: '“En hızlı ikinci” derken sıra sayısı, “en”in önüne geçer. {the} ise yalnızca bir kez, başta gelir.', ipucu: ['Üç parça: {the}, sayı, kuyruklu sıfat.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'one', fiil: 'one / popular', durum: 'Kuaförde bekliyorsun. Dergideki dizi oyuncusunu her yerde görüyorsun.', diyalog: [['Sam', 'Who’s he?'], ['Sen', 'Really? He’s ___ actors in Türkiye!']], cevap: ['one of the most popular'],
        tani: { 'one the most popular': '“-lerden biri” için {of}: {one of the most popular}.', 'one of most popular': '{the} de gerekir: {one of the most popular}.', 'the most popular': '“Biri” diyorsun: {one of the most popular}.', 'one of the popularest': 'Uzun sıfat {most} alır: {one of the most popular}.' },
        tr: 'Ciddi misin? Türkiye’nin en sevilen oyuncularından biri!', neden: '{one of the most popular} + çoğul isim: “en ...lerden biri”.', ipucu: ['“En ...lerden biri”: {one} ile başla, {the} de içinde.'] },
      { id: 'o7', tur: 'diz', durum: 'Mina bilgi yarışmasında soruyor. Süre üç saniye.', tr: 'Yılın en uzun günü hangisi?', parca: ['What’s', 'the longest', 'day', 'of', 'the year?'], sahte: ['in', 'longer'],
        neden: '“Yılın” bir süre: {of the year}. Yer olsaydı {in} gelirdi.', ipucu: ['Yıl bir yer mi, süre mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dünya Rekorları Kitabı’nın yeni sayısında ailen var. Her birinin tuhaf bir rekoru olsun.',
        olcut: ['En az üç {-est}, iki {the most}.', 'Bir {in the world} ya da {of the year}.', 'Bir {I’ve ever ...} ya da {one of the ...}.'], ornek: 'My grandfather holds the record for the longest nap in the world. It started in 1998. My aunt has the loudest phone voice in Europe, and she doesn’t need the phone. My brother told the least funny joke of the year, twice. Our cat’s the most suspicious animal I’ve ever met. My mum has the biggest collection of plastic bags in Türkiye, inside another plastic bag. My dad’s one of the slowest drivers on the road. He once got a letter from a snail. And me? I’m the most normal person in the book.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bu yılın özetini yaz: en iyi, en kötü, en şaşırtıcı anların. Bir de gelecek yıl için bir söz.', kariyer: 'Bu yılki işini özetle: en zor proje, en iyi gün, en iyi karar. Bir de gelecek yıl için bir hedef.',
        olcut: ['En az üç “en”.', 'Bir {of the year}.', 'Bir {I’ve ever ...}.'], ornek: 'The hardest project of the year was the move to the new office. We lost the printer for two weeks. The best day was the last one. It was also the funniest, because we found the printer in the lift. The most useful thing I’ve ever learned is to write names on boxes. My biggest mistake was saying yes to every meeting. Next year I’ll take the longest holiday in the company’s history.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir müzede “Dünyanın En ...” salonundasın ama her şey abartısız biçimde yanlış etiketlenmiş. Etiketleri oku.',
        olcut: ['En az dört “en”: kuyruk ve {most} karışık.', '{in} ve {of} en az birer kere.', 'Etiketler ciddi, eşyalar komik.'], ornek: 'This is the smallest umbrella in the world. It’s for one raindrop. Next is the most honest mirror in history. Nobody has ever visited it twice. Here you can see the oldest sandwich of the last century. Please don’t touch it. It’s asleep. On the wall is the shortest painting I’ve ever seen. It’s one line, and it’s sorry. The quietest object in the room is this drum. It’s on holiday.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dükkânlarda {the best in town}, haberde {the hottest summer on record}, kartlarda {World’s Best Dad} yazar. Üç örnek bul ya da hatırla. {the} nerede, kimin içinde “en”?',
        olcut: ['Gerçek örnekler yakaladım.', '{-est} ya da {most} biçimini gösterdim.', 'Kendi etiketimi yazdım.'], ornek: 'A cafe near my house says: The best coffee in town. There are three cafes with that sign! In the news I read: The hottest summer on record. My friend’s cup says: World’s Best Dad. There’s no “the” because “World’s” tells us which one. My own sign for my kitchen is: The slowest food in the building.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'She’s the youngest pilot ___ the country.', secenek: ['in', ['of', '“Ülkenin en genci”ndeki “-nin” {of} çağırır. Yer {in} ister.'], ['from', '{from} nereden geldiğini söyler. Ülkede en genç: {in the country}.']], tr: 'Ülkenin en genç pilotu.', neden: 'Yer: {in the country, in the world}. Süre: {of the year}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'far', fiil: 'far', cumle: 'What’s ___ you’ve ever run?', cevap: ['the furthest', 'the farthest'], tani: { 'the most far': '{far} asi: {the furthest}.', 'the farest': '{far} asi: {the furthest}.', furthest: 'Başına {the} gelir: {the furthest}.', 'the further': 'Bugüne dek “en”: {the furthest}.' }, tr: 'Bugüne kadar koştuğun en uzun mesafe ne?', neden: '{far → further → the furthest}. {the farthest} de olur.' },
      { id: 'h3', tur: 'sec', cumle: 'I’ve read thirty books this year. This is ___ interesting one.', secenek: ['the most', ['the more', 'Bu yılki bütün kitapların içinde “en”: {the most}.'], ['most', 'Tek olanın önünde {the} durur: {the most interesting}.']], tr: 'Bu yıl otuz kitap okudum. En ilginci bu.', neden: 'Otuz kitabın içinde “en”: {the most} + sıfat. {the more} iki şey arasında olurdu.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'close', fiil: 'close', cumle: 'Ece’s my ___ friend. I tell her everything.', cevap: ['closest', 'best'], tani: { 'most close': 'Tek hece {-est} alır: {closest}.', 'the closest': '{my} varken {the} çekilir: {my closest friend}.', closeest: '{e} bir kere yazılır: {closest}.' }, tr: 'Ece en yakın arkadaşım. Ona her şeyi anlatırım.', neden: '{my closest friend}: {my} varken {the} yok.' },
      { id: 'h5', tur: 'sec', cumle: 'It was ___ idea we had, but it was the only one.', secenek: ['the worst', ['the baddest', '{bad} kılık değiştirir: {the worst}.'], ['the most bad', '{bad} kılık değiştirir, {most} istemez: {the worst}.']], tr: 'Elimizdeki en kötü fikirdi ama başkası da yoktu.', neden: '{bad → worse → the worst}: asi üçlüden biri.' },
      { id: 'h6', tur: 'diz', tr: 'Bugüne kadar gördüğüm en küçük köpek.', parca: ['It’s', 'the smallest dog', 'I’ve', 'ever', 'seen.'], sahte: ['never', 'saw.'], neden: '{the smallest ... I’ve ever seen}: {ever} “bugüne dek”.' }
    ],

    uret: [
      function () {
        var o = R.sec(EN), t = {}, y = o[2].replace(/^the /, '');
        t[o[3]] = o[4];
        if (!/second/.test(o[2])) t[y] = 'Başına {the} gelir: {' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: (/second/.test(o[2]) ? 'second / ' : '') + o[1], tani: t, cumle: o[0] + '___' + o[5], cevap: [o[2]], tr: o[6], neden: 'Kısa sıfat: {the ... -est}. Asiler: {the best, the worst}.' };
      },
      function () {
        var o = al(UZUN);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: /most/.test(o[1]) ? 'Uzun sıfat: {the most} + sıfat.' : 'Kısa sıfat ve {-y} ile bitenler: {the ... -est}.' };
      },
      function () {
        var o = R.sec(YER);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: /ever/.test(o[1]) ? '{the ... -est} + {have ever} + üçüncü biçim: “bugüne dek”.' : 'Yer ve topluluk {in}, süre {of}.' };
      }
    ]
  });
})();
