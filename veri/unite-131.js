/* Ünite 131: sıfat + edat 2 (good at, afraid of, interested in, famous for) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] sıfat + edat */
  var G1 = {
    gunluk: [['My grandmother’s brilliant ___ chess.', 'at', 'in', 'Beceri {at} alır: {brilliant at}.', 'on', 'Beceri {at} alır.', 'Ninem satrançta müthiştir.'], ['The cat’s scared ___ cucumbers.', 'of', 'from', '“-den korkmak” {from} değil: {scared of}.', 'with', 'Korku {of} alır.', 'Kedi salatalıktan korkuyor.'], ['Is your house similar ___ ours?', 'to', 'with', 'Benzerlik {to}: {similar to}.', 'from', '{different from}, ama {similar to}.', 'Eviniz bizimkine benziyor mu?'], ['My pockets are full ___ sand.', 'of', 'with', '{filled with}, ama {full of}.', 'from', 'Doluluk {of} alır.', 'Ceplerim kum dolu.']],
    kariyer: [['Are you interested ___ working abroad?', 'in', 'with', '“-le ilgili” {with} değil: {interested in}.', 'at', 'İlgi {in} alır: {interested in}.', 'Yurt dışında çalışmak ilgini çeker mi?'], ['Who’s responsible ___ this project?', 'for', 'from', '“-den sorumlu” {from} değil: {for}.', 'of', 'Sorumluluk {for} alır.', 'Bu projeden kim sorumlu?'], ['We’re very proud ___ our team.', 'of', 'with', '“-le gurur” {with} değil: {proud of}.', 'from', 'Gurur {of} alır.', 'Ekibimizle gurur duyuyoruz.'], ['The hotel’s famous ___ its breakfast.', 'for', 'with', 'Ünün nedeni {for}.', 'from', 'Ünün nedeni {for}.', 'Otel kahvaltısıyla ünlüdür.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] sıfat ve edatını yaz */
  var G2 = [['He’s ___ a famous singer.', 'married', ['married to'], 'married with', '“-le evli” {with} değil: {married to}.', 'Ünlü bir şarkıcıyla evli.'], ['I’m ___ this song. Play something else!', 'tired', ['tired of'], 'tired from', 'Bıkkınlık: {tired of}.', 'Bu şarkıdan bıktım. Başka bir şey çal!'], ['My phone’s ___ yours. It’s got a real keyboard!', 'different', ['different from', 'different to', 'different than'], 'different of', 'Fark {from} alır: {different from}.', 'Telefonum seninkinden farklı. Gerçek tuşları var!'], ['Is she ___ art?', 'interested', ['interested in'], 'interested with', 'İlgi alanı {in}: {interested in}.', 'Sanatla ilgileniyor mu?'], ['The baby’s ___ loud noises.', 'afraid', ['afraid of'], 'afraid from', 'Korku {of} alır.', 'Bebek yüksek sesten korkuyor.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] sıfat + edat + -ing */
  var G3 = [['I’m tired ___ the same story.', 'of hearing', 'of hear', 'Edattan sonra {-ing}: {of hearing}.', 'to hear', 'Bıkkınlık {of} + {-ing}: {tired of hearing}.', 'Aynı hikâyeyi duymaktan bıktım.'], ['She’s very good ___ secrets.', 'at keeping', 'at keep', 'Edattan sonra {-ing}: {at keeping}.', 'for keeping', 'Beceri {at} alır: {good at keeping}.', 'Sır saklamakta çok iyidir.'], ['He’s afraid ___ his hair.', 'of losing', 'of lose', 'Edattan sonra {-ing}: {of losing}.', 'from losing', 'Korku {of} alır: {afraid of losing}.', 'Saçını kaybetmekten korkuyor.'], ['Are you interested ___ our choir?', 'in joining', 'in join', 'Edattan sonra {-ing}: {in joining}.', 'for joining', 'İlgi {in} alır: {interested in joining}.', 'Koromuza katılmak ister misin?']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 131,
    slogan: 'Matematikte iyi, örümcekten korkar',
    kesif: {
      tur: 'esle',
      giris: 'Bir iş ilanı, altı aday. Her birinin bir **özelliği** var. Tanımı oku, cümlesini bul. Sıfatın arkasındaki küçük kelimeye dikkat et.',
      ciftler: [
        ['Kafasından üç basamaklı sayıları çarpıyor.', 'He’s good at maths.', 'Beceri: good at, bad at, brilliant at, hopeless at.'],
        ['Köpek görünce ağaca çıkıyor.', 'She’s afraid of dogs.', 'Korku: afraid of, scared of, frightened of.'],
        ['Odası gezegen posterleriyle dolu, elinde teleskop.', 'He’s interested in space.', 'İlgi: interested in. Tek başına gezer.'],
        ['İkizi yan odada. Annesi bile karıştırıyor.', 'She’s very similar to her sister.', 'Benzerlik: similar to. Fark ise different from.'],
        ['Kasabada herkes onu turşusuyla tanıyor.', 'He’s famous for his pickles.', 'Ün ve sorumluluk: famous for, responsible for.']
      ],
      sonuc: '{good / bad at}: beceri. {of}: korku, kıskançlık, gurur, doluluk ({afraid of, jealous of, proud of, full of}). {to}: bağ ({similar to, married to}). {in}: {interested in}. {for}: {famous for, responsible for}. {from}: {different from}. {on}: {keen on}.'
    },
    ogren: {
      sezdir: 'Türkçede korktuğun şey “-den”, ilgilendiğin “-le”, evlendiğin “-le”, benzediğin “-e” alır. İngilizce bunların hiçbirine uymaz: {afraid of, interested in, married to, similar to}. Çeviriden gitmek seni her seferinde başka kapıya çıkarır. Sıfatı edatıyla tek kelime gibi duy: {afraidof}.',
      mantik: [
        'Tek bir soru burada her şeyi çözmez, çünkü her sıfat edatını yanında getirir. Yine de üç küme işini kolaylaştırır: **beceri** {at}, **duygunun kaynağı** {of}, **bağ ve benzerlik** {to}. Kümeye girmeyeni bir örnek cümleyle birlikte öğren.',
        '{at}: beceri ({good at, bad at, brilliant at}). {of}: {afraid, scared, proud, jealous, tired, full, short, aware, capable, typical} + {of}. {to}: {married to, similar to}. {for}: {famous for, responsible for}. {in}: {interested in}. {on}: {keen on}. {from}: {different from}.',
        'Edatın arkasına fiil gelirse {-ing}: {good at cooking, tired of waiting, interested in learning}. {good for} başka: “-e iyi gelir” ({Carrots are good for you}). {sure of} ve {sure about} ikisi de olur.'
      ],
      kurulum: [
        ['Beceri', 'good at chess', 'good, bad, brilliant + at'],
        ['Korku, gurur, doluluk', 'afraid of, proud of, full of', 'sıfat + of'],
        ['Bağ', 'married to, similar to', 'sıfat + to'],
        ['Ün, sorumluluk', 'famous for, responsible for', 'sıfat + for'],
        ['Fiille', 'good at drawing', 'edat + -ing']
      ],
      kullanim: [
        { ad: 'Neyde iyisin?', ac: 'Beceri {at}: dersler, spor, müzik, işler.', gunluk: [['I’m terrible at remembering names.', 'İsimleri aklımda tutmakta berbatım.']], kariyer: [['She’s very good at her job.', 'İşinde çok iyi.']] },
        { ad: 'Korku ve bıkkınlık', ac: '{afraid of, scared of, tired of}.', gunluk: [['My dog’s scared of the vacuum cleaner.', 'Köpeğim elektrikli süpürgeden korkar.']], kariyer: [['I’m tired of these long meetings.', 'Bu uzun toplantılardan yoruldum.']] },
        { ad: 'Benzer ve farklı', ac: '{similar to}, ama {different from}.', gunluk: [['Your bag’s similar to mine.', 'Çantan benimkine benziyor.']], kariyer: [['This plan’s different from the first one.', 'Bu plan ilkinden farklı.']] },
        { ad: 'İlgi ve merak', ac: '{interested in}, {keen on}.', gunluk: [['Are you interested in old cars?', 'Eski arabalara ilgin var mı?']], kariyer: [['They’re interested in our new product.', 'Yeni ürünümüzle ilgileniyorlar.']] },
        { ad: 'Ün ve sorumluluk', ac: 'Neyle ünlü, neden sorumlu? {for}.', gunluk: [['Rize’s famous for its tea.', 'Rize çayıyla ünlüdür.']], kariyer: [['Who’s responsible for the keys?', 'Anahtarlardan kim sorumlu?']] }
      ],
      yazim: [
        ['different to / than', 'İngiltere’de different to, ABD’de different than da duyulur. Her yerde güvenli olan different from.'],
        ['full of / filled with', 'İki yol: full of water, filled with water.']
      ],
      tuzaklar: [
        { yanlis: 'My sister’s married with a pilot.', dogru: 'My sister’s married to a pilot.', neden: '“Pilotla evli”deki “-la” {with} değil. İki kişinin bağı {to}: {married to}.' },
        { yanlis: 'Are you interested with music?', dogru: 'Are you interested in music?', neden: '“Müzikle ilgili” seni {with} edatına götürür. İlgi alanının içine girersin: {interested in}.' },
        { yanlis: 'I’m not good in cooking.', dogru: 'I’m not good at cooking.', neden: '“Yemekte iyi”deki “-te” {in} gibi gelir. Beceri {at} ister: {good at}.' },
        { yanlis: 'He’s afraid from the dark.', dogru: 'He’s afraid of the dark.', neden: '“Karanlıktan” {from} çağırır. Korku {of} alır: {afraid of, scared of}.' },
        { yanlis: 'I’m tired of wait.', dogru: 'I’m tired of waiting.', neden: 'Edat arkasına fiil gelirse {-ing}: {tired of waiting, good at waiting}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Nora mikrofonu eline aldı. Sam kulaklarını kapatıp fısıldadı. Ne dedi?', dinle: 'She isn’t very good at singing.',
        secenek: ['Pek iyi şarkı söyleyemez.', ['Şarkı söylemek ona pek iyi gelmez.', 'İyi gelmek {good for} olurdu. {good at}: beceri.'], ['Şarkı söylemeyi pek sevmez.', 'Sevmek {like} ya da {keen on}. {good at} beceriden söz eder.']],
        tr: 'Pek iyi şarkı söyleyemez.', neden: '{good at} + {-ing}: bir işte becerikli olmak.', ipucu: ['Sam neden kulaklarını kapattı?', '{good for} ile karıştırma.'] },
      { id: 'n2', tur: 'sec', durum: 'Banyodan bir çığlık geldi. Kerem küvetin kenarında ayakta duruyor.', cumle: 'Kerem’s afraid ___ spiders. Even small ones!',
        secenek: ['of', ['from', '“Örümcek-**ten**” {from} değil. Korku {of} alır: {afraid of}.'], ['with', 'Korku {of} alır: {afraid of, scared of}.']],
        tr: 'Kerem örümceklerden korkar. Küçüklerinden bile!', neden: '{afraid of, scared of, frightened of}: korkunun edatı {of}.', ipucu: ['Türkçedeki “-den” ekini unut.', '{full of, proud of} ile aynı aile.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'marry', fiil: 'married / a sailor', durum: 'Düğün fotoğrafında Ece’nin ablası. Yanında bembeyaz üniformalı biri.', cumle: 'She’s ___ a sailor. He’s never home!', cevap: ['married to'],
        tani: { 'married with': '“Denizciyle”deki “-le” {with} değil: {married to}.', 'marry to': 'Durum: {married to}. Fiil olsaydı edatsız: {marry a sailor}.', 'married': 'Kiminle? Edat gerekir: {married to a sailor}.' },
        tr: 'Bir denizciyle evli. Adam hiç evde değil!', neden: 'Türkçede “denizciyle evli” deriz, akla {with} gelir. İngilizcede evlilik {to} ister: {married to}.', ipucu: ['İki kişiyi bağlayan edat.', '{with} değil, iki harfli bir kelime.'] },
      { id: 'n4', tur: 'diz', durum: 'Müzayedede bir adam eli çenesinde vazoya bakıyor.', tr: 'Eski mobilyalarla ilgileniyor musunuz?', parca: ['Are you', 'interested', 'in', 'old furniture?'], sahte: ['with', 'interesting'],
        neden: '{interested in}: ilgi alanının içinde olmak.', ipucu: ['İlgi bir alana girmektir.', 'İlgilenen kişi: {-ed} biçimi.'] },
      { id: 'n5', tur: 'sec', durum: 'Uçak dergisinde şehir tanıtımı var. Sayfada kocaman bir kebap fotoğrafı.', cumle: 'Adana’s famous ___ its food.',
        secenek: ['for', ['with', '“Yemeğiyle ünlü”deki “-yle” {with} değil: {famous for}.'], ['of', 'Ünün nedeni {for}: {famous for}.']],
        tr: 'Adana yemekleriyle ünlüdür.', neden: '{famous for}: ününü neye borçlu? {for} nedeni gösterir.', ipucu: ['Ünün sebebi ne?', '{responsible} da aynı edatı alır.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'similar', fiil: 'similar / your brother', durum: 'Kapıyı iki kişi açtı: aynı burun, aynı gözlük, aynı kahkaha.', cumle: 'You’re very ___ your brother!', cevap: ['similar to'],
        tani: { 'similar with': 'Benzerlik {to}: {similar to}.', 'similar from': '{different from}, ama {similar to}.', 'similar': 'Kime? Edat gerekir: {similar to your brother}.', 'similar as': '{the same as}, ama {similar to}.' },
        tr: 'Kardeşine çok benziyorsun!', neden: '{similar to}, ama {different from}, {the same as}. Üç kelime, üç edat.', ipucu: ['Kime benziyor? Bir yön var.', '{married} hangi edatı alıyordu?'] },
      { id: 'n7', tur: 'sec', durum: 'Buzdolabını açtın. Bir kapak bile sığmaz.', cumle: 'The fridge is full ___ lemons. Why?',
        secenek: ['of', ['with', '{filled with}, ama {full of}. Sıfat {full}: {of}.'], ['from', 'Doluluk {of}: {full of}.']],
        tr: 'Buzdolabı limon dolu. Neden?', neden: '{full of}: “-le dolu”. {short of} ise “-si eksik”.', ipucu: ['{fill} fiili başka edat alır, {full} sıfatı başka.', 'Doluluk, korku, gurur aynı edatta.'] },
      { id: 'n8', tur: 'diz', durum: 'Mina karnesini uzattı. Babası gözlüğünü siliyor.', tr: 'Seninle gurur duyuyorum.', parca: ['I’m', 'so', 'proud', 'of you.'], sahte: ['with you.', 'for you.'],
        neden: '{proud of} + kişi ya da iş: gurur duymak.', ipucu: ['Gururun edatı korkununkiyle aynı.', '“Seninle”deki ek seni şaşırtmasın.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'tired', fiil: 'tired / sit', durum: 'Ali sekiz saattir bekleme salonunda. Uçağın saati yine değişti.', diyalog: [['Nora', 'Are you OK?'], ['Ali', 'No. I’m ___ here!']], cevap: ['tired of sitting'],
        tani: { 'tired from sitting': '{tired from} beden yorgunluğu. Bıktığını söylüyor: {tired of sitting}.', 'tired of sit': 'Edattan sonra {-ing}: {tired of sitting}.', 'tired sitting': '{of} gerekir: {tired of sitting}.', 'tired to sit': 'Bıkkınlık: {tired of} + {-ing}.' },
        tr: 'Hayır. Burada oturmaktan bıktım!', neden: '{tired of} + {-ing}: “-mekten bıkmak”.', ipucu: ['Edat + fiil: fiil hangi eki alır?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Aşçılık kursunda iki öğrenci çikolatadan söz ediyor.', diyalog: [['Mina', 'Chocolate’s good for me.'], ['Sam', 'I’m good at chocolate!']],
        secenek: ['Mina çikolatanın ona iyi geldiğini, Sam çikolata yapmakta usta olduğunu söylüyor.', ['Sam çikolatanın ona iyi geldiğini, Mina çikolata yapmakta usta olduğunu söylüyor.', '{good for}: iyi gelmek. Bunu söyleyen Mina.'], ['İkisi de çikolatayı bırakmak istediğini söylüyor.', 'Bırakmaktan söz yok. Biri yarar, öbürü beceri anlatıyor.']],
        tr: 'Mina: Çikolata bana iyi geliyor. Sam: Çikolata işinde iyiyimdir!', neden: '{good for}: yararlı. {good at}: becerikli.', ipucu: ['Hangisi mutfakta işe yarar?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'scared', fiil: 'scared / fall', durum: 'Kütüphanede çocuk rafların en üstüne tırmanmış. Görevli kolunu uzatıyor.', diyalog: [['Görevli', 'Come down! Aren’t you ___ falling?'], ['Çocuk', 'No, I’m a cat.']], cevap: ['scared of'],
        tani: { 'scared from': '“Düşmekten” {from} değil: {scared of}.', 'scared to': '{scared to} + yalın fiil. Arkada {falling} var: {scared of}.', 'scary of': 'Korkan sen: {scared}. Yükseklik {scary}.', 'scared about': 'Korku {of} alır: {scared of falling}.' },
        tr: 'İn aşağı! Düşmekten korkmuyor musun? — Hayır, ben bir kediyim.', neden: 'Korkunun kaynağı düşmek. Duygunun kaynağını {of} söyler, arkasındaki iş {-ing} alır.', ipucu: ['Cümlede {falling} hazır. Eksik olan sıfat ve edatı.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora seni bir arkadaşıyla tanıştırmak istiyor. Kendini anlat: neyde iyisin, neyden korkarsın, neye ilgin var, neyle ünlüsün?', diyalog: [['Nora', 'What shall I tell her about you?'], ['Sen', '...']], 
        olcut: ['{good at} ya da {bad at} + isim ya da {-ing}.', 'Bir {of}: {afraid of, tired of, proud of}.', 'Bir {interested in}, {famous for} ya da {similar to}.'], ornek: 'Tell her I’m good at cooking and terrible at washing up. I’m interested in old maps. I’m a bit afraid of birds, so no parks, please. In my family I’m famous for my bad jokes. People say I’m similar to my grandfather, but he’s got more hair. I’m proud of my tomatoes. Is she keen on tomatoes?' },
      { id: 'o5', tur: 'sec', durum: 'Mimar iki planı yan yana koydu. Müşteri bir ona, bir buna bakıyor.', diyalog: [['Müşteri', 'They look the same.'], ['Mimar', 'No, this one’s very different ___ the old one. It’s got a door.']],
        secenek: ['from', ['with', 'Fark {from}: {different from}.'], ['of', 'Fark {from}: {different from}. {to} da duyulur, {of} duyulmaz.']],
        tr: 'Hayır, bu eskisinden çok farklı. Kapısı var.', neden: '{different from}: burada Türkçedeki “-den” sonunda işe yarıyor!', ipucu: ['Bu sefer Türkçedeki ek sana yardım ediyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'responsible', fiil: 'responsible / the roof', durum: 'Su borusu patladı. Apartman yöneticisi mutfakta, dizine kadar suda.', diyalog: [['Komşu', 'Whose job is this?'], ['Yönetici', 'I’m ___ the roof, not the pipes!']], cevap: ['responsible for'],
        tani: { 'responsible from': '“Çatıdan sorumlu” {from} değil: {responsible for}.', 'responsible of': 'Sorumluluk {for} alır: {responsible for}.', 'responsible to': '{responsible to} kime hesap verdiğini söyler. Neyden? {responsible for}.' },
        tr: 'Ben çatıdan sorumluyum, borulardan değil!', neden: '{responsible for}: “-den sorumlu”. {famous for} ile aynı edat.', ipucu: ['Türkçe “-den” diyor, İngilizce başka.'] },
      { id: 'o7', tur: 'diz', durum: 'Doktor kahve fincanlarını saydı: dokuz. Ece gülümsüyor.', tr: 'Kahvenin zararlarının farkındayım, ama teşekkürler.', parca: ['I’m', 'aware', 'of the problem,', 'but thanks.'], sahte: ['from the problem,', 'with the problem,'],
        neden: '{aware of}: farkında olmak. {of} ailesinden.', ipucu: ['Farkındalık, gurur, korku: üçü aynı edatta.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir ejderha iş arıyor. Özgeçmişini ya da görüşmedeki tanıtım konuşmasını yaz: neyde iyi, neyden korkuyor, neyle ünlü?', 
        olcut: ['{good at} ve {bad at}.', 'En az iki {of}: {afraid of, proud of, tired of, full of}.', '{famous for, interested in, similar to} arasından iki tane.'], ornek: 'Good morning. I’m a dragon, and I’m interested in your job. I’m good at flying and brilliant at barbecues. I’m not very good at quiet meetings. My family’s famous for its bad temper, but I’m different from them. I’m afraid of mice. I’m tired of sleeping on gold, because it’s hard. I’m proud of my teeth. My old boss was a king. I was responsible for the castle. It’s not there any more.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına yeni komşunu anlat: neyde iyi, neye benziyor, neyle ünlü?', kariyer: 'Yeni bir iş için kendini tanıtan kısa bir mesaj yaz: becerilerin, ilgin, sorumlulukların.', 
        olcut: ['{good at} + {-ing}.', '{interested in} ya da {responsible for}.', 'Bir {of} sıfatı.'], ornek: 'Hello, my name’s Deniz, and I’m interested in the job at your bookshop. I’m good at talking to people, even before coffee. In my last job I was responsible for the children’s books. I’m not afraid of hard work or heavy boxes. I’m proud of my window displays. One of them was famous for its real snow. Your shop’s similar to the one in my dreams.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'İki kaktüs aynı pencerede yaşıyor. Biri kendinden çok emin, biri her şeyden korkuyor. Konuştur.', 
        olcut: ['Bir {afraid of} ya da {scared of}.', 'Bir {good at} ya da {famous for}.', 'Bir {tired of} + {-ing}.'], ornek: 'Big Cactus: I’m famous for my flowers. Small Cactus: I’m scared of the cat. Big Cactus: The cat’s scared of you! Small Cactus: Really? But I’m not good at fighting. Big Cactus: You’re full of needles. You don’t have to be good at anything. Small Cactus: I’m tired of being alone. Nobody hugs us. Big Cactus: I’m proud of that. That night the cat sat on Small Cactus. They’re both famous now.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. İlanlarda {responsible for}, turizm sayfalarında {famous for}, sitelerde {You may be interested in} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Sıfatı edatıyla birlikte söyledim.', 'Kendi ilanımı yazdım.'], ornek: 'A shopping site told me: You may be interested in these shoes. They were for dogs. A travel page says: The town is famous for its cheese. A job advert says: You’ll be responsible for ten people. My own advert: Lazy cat looking for a home. Good at sleeping. Not afraid of fish.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'He’s not very keen ___ vegetables, but he eats carrots.',  secenek: ['on', ['at', '{good at}, ama {keen on}: “-e düşkün”.'], ['of', '{fond of}, ama {keen on}.']],  tr: 'Sebzeye pek düşkün değil, ama havuç yer.', neden: '{keen on}: sevmek, düşkün olmak. {on} alan nadir sıfatlardan.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'jealous', fiil: 'jealous / your brother', cumle: 'Don’t be ___ your brother. You’ve got your own bike.', cevap: ['jealous of'],  tani: { 'jealous from': '“Kardeşini kıskanma”: {jealous of}.', 'jealous to': 'Kıskançlık {of} alır: {jealous of}.', 'jealous with': 'Kıskançlık {of} alır: {jealous of}.' },  tr: 'Kardeşini kıskanma. Senin de kendi bisikletin var.', neden: '{jealous of, proud of, afraid of}: duygular {of} ile.' },
      { id: 'h3', tur: 'sec', cumle: 'Fresh air’s good ___ you. Open the window!',  secenek: ['for', ['at', '{good at} beceri. İyi gelmek: {good for}.'], ['to', '{good to me} iyi davranmak olurdu. Yarar: {good for}.']],  tr: 'Temiz hava sana iyi gelir. Pencereyi aç!', neden: '{good for / bad for}: yararlı, zararlı.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'bad', fiil: 'bad / park', cumle: 'I’m ___ parking. Can you do it?', cevap: ['bad at'],  tani: { 'bad in': 'Beceri {at} alır: {bad at}.', 'bad for': '{bad for} zararlı demek. Beceri: {bad at}.', 'bad with': 'Araç gereçle {bad with money} denir. Bir işte: {bad at}.' },  tr: 'Park etmekte kötüyüm. Sen yapar mısın?', neden: '{bad at} + {-ing}: beceriksizlik.' },
      { id: 'h5', tur: 'sec', cumle: 'It’s typical ___ him to forget his own birthday.',  secenek: ['of', ['with', 'Kalıp {typical of}: “tam ondan beklenen”.'], ['from', 'Kalıp {typical of} + kişi.']],  tr: 'Kendi doğum gününü unutmak tam ona göre.', neden: '{typical of} + kişi + {to do}: “tam onun işi”.' },
      { id: 'h6', tur: 'diz', tr: 'Sütümüz azaldı.', parca: ['We’re', 'short', 'of', 'milk.'], sahte: ['from', 'with'],  neden: '{short of}: “-si az kalmış”. {full of} sıfatının tersi.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Sıfatı edatıyla öğren: {good at, afraid of, interested in, similar to, famous for}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Edatı sıfat seçer, Türkçedeki ek değil. Fiil gelirse {-ing}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Edattan sonra gelen fiil {-ing} alır: {good at cooking, tired of waiting}.' };
      }
    ]
  });
})();
