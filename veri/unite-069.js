/* Ünite 69: Sayılan ve sayılmayan isimler 1 (a banana, bananas, rice, a bowl of rice) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, sayılan tekil, a/an, devam, TR] */
  var TEKIL = {
    gunluk: [['There’s ', 'mouse', 'a', ' in the kitchen', 'Mutfakta bir fare var.'], ['I need ', 'umbrella', 'an', '. It’s raining', 'Bana şemsiye lazım. Yağmur yağıyor.'], ['She’s wearing ', 'hat', 'a', '', 'Şapka takıyor.'], ['He eats ', 'egg', 'an', ' every morning', 'Her sabah yumurta yer.'], ['We live in ', 'old house', 'an', '', 'Eski bir evde oturuyoruz.']],
    kariyer: [['I’ve got ', 'idea', 'an', '', 'Bir fikrim var.'], ['There’s ', 'mistake', 'a', ' in this letter', 'Bu mektupta bir hata var.'], ['She’s looking for ', 'job', 'a', '', 'İş arıyor.'], ['We need ', 'answer', 'an', ' by Friday', 'Cumaya kadar bir cevap lazım.'], ['He works in ', 'office', 'an', ' near the port', 'Limana yakın bir ofiste çalışıyor.']]
  };
  /* [cümle başı, sayılmayan isim, sapma çoğul/tekil, devam, TR] */
  var YALIN = {
    gunluk: [['Do you want ', 'rice', 'rices', 'a rice', ' with your fish?', 'Balığın yanında pilav ister misin?'], ['There’s ', 'sand', 'sands', 'a sand', ' in my shoes', 'Ayakkabılarımda kum var.'], ['I never put ', 'salt', 'salts', 'a salt', ' on my chips', 'Patates kızartmama hiç tuz dökmem.'], ['We listen to ', 'music', 'musics', 'a music', ' in the car', 'Arabada müzik dinleriz.']],
    kariyer: [['The machine needs ', 'electricity', 'electricities', 'an electricity', '', 'Makinenin elektriğe ihtiyacı var.'], ['There was ', 'blood', 'bloods', 'a blood', ' on his shirt', 'Gömleğinde kan vardı.'], ['We need ', 'petrol', 'petrols', 'a petrol', ' for the van', 'Minibüse benzin lazım.'], ['We haven’t got ', 'enough water', 'enough waters', 'an enough water', ' for the plants', 'Bitkiler için yeterince suyumuz yok.']]
  };
  /* [ölçü, isim, sapma ölçü, neden, cümle başı, devam, TR] */
  var OLCU = [['a bowl of', 'soup', 'a slice of', '{slice} ince dilim: ekmek, peynir, pasta.', 'I’d like ', ', please', 'Bir kâse çorba istiyorum lütfen.'], ['a slice of', 'bread', 'a bowl of', '{bowl} kâse: çorba, pilav.', 'Can you cut me ', '?', 'Bana bir dilim ekmek keser misin?'], ['a piece of', 'music', 'a glass of', '{glass} bardak: su, süt.', 'She played ', ' by Mozart', 'Mozart’tan bir parça çaldı.'], ['a game of', 'chess', 'a drop of', '{drop} damla: su, kan.', 'Shall we have ', '?', 'Bir el satranç oynayalım mı?'], ['a glass of', 'water', 'a piece of', '{piece} parça: müzik, kâğıt, peynir.', 'He drank ', ' in one second', 'Bir bardak suyu bir saniyede içti.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /\?$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 69,
    slogan: 'Say bakalım: bir pirinç, iki müzik?',
    kesif: {
      tur: 'sinif',
      giris: 'Pazardasın. Eline al ve say: “bir, iki, üç ...” Bazı şeyler sayılıyor, bazıları avucundan akıp gidiyor. Hangisi hangisi?',
      soru: 'Tek tek sayılır mı?',
      etiketler: [['say', 'Sayılır'], ['ak', 'Sayılmaz']],
      maddeler: [
        { f: 'egg', tr: 'Bir düzine istiyorsun, satıcı tek tek koyuyor.', k: 'say', cumle: 'an egg, two eggs, some eggs', ipucu: 'Satıcı ne yapıyor?' },
        { f: 'rice', tr: 'Çuvaldan kürekle dolduruyor.', k: 'ak', cumle: 'some rice, a bowl of rice', ipucu: 'Taneleri tek tek sayar mısın?' },
        { f: 'music', tr: 'Köşede biri saz çalıyor.', k: 'ak', cumle: 'some music, a piece of music', ipucu: '“İki müzik” der misin?' },
        { f: 'idea', tr: 'Aklına akşam için üç yemek geldi.', k: 'say', cumle: 'an idea, three ideas', ipucu: '“Üç fikrim var” denir mi?' },
        { f: 'blood', tr: 'Domates değil, parmağın kesilmiş.', k: 'ak', cumle: 'some blood, a drop of blood', ipucu: 'Damlayı sayarsın, kanı sayar mısın?' },
        { f: 'problem', tr: 'Cüzdanı evde unuttun, yağmur da başladı.', k: 'say', cumle: 'a problem, two problems', ipucu: 'Kaç dert oldu?' }
      ],
      sonuc: 'Sayılanlar {a / an} ve {-s} alır: {an egg, two eggs}. Sayılmayanlar ikisini de almaz: {rice, music, blood}. Onları saymak istersen eline bir **kap** alırsın: {a bowl of, a piece of, a drop of}.'
    },
    ogren: {
      sezdir: 'Bakkala giriyorsun: “Ekmek, yumurta, süt alacağım.” Üçü de çıplak, üçü de sorunsuz. İngilizcede bakkal seni durdurur: “Yumurta kaç tane?” Tek bir {egg} çıplak dolaşamaz. Ya {an egg} ya {some eggs}. {bread} ile {milk} ise rahat, onlara kimse karışmaz.',
      mantik: [
        '**Sayılan** isim tekilken yalnız kalamaz. Önünde bir şey ister: {a dog, my dog, the dog, this dog}. Çoğulda yalnız gelebilir: {I like dogs.} **Sayılmayan** isim {a/an} ve çoğul {-s} almaz ama yalnız durabilir: {I like rice. There’s sand in my shoes.}',
        '{some} ve {any} ikisiyle de olur: {some apples, some water; any eggs, any milk}. {many, a few} sayılanlarla, {much, a little} sayılmayanlarla gelir. Sayılmayanı saymak için ölçü kullanılır: {a glass of water, two slices of bread, a piece of music, a game of tennis}.'
      ],
      kurulum: [
        ['Bir tane', 'I’ve got a problem.', 'a / an + sayılan tekil'],
        ['Birkaç tane', 'She bought some oranges.', 'some + çoğul'],
        ['Biraz', 'There’s some juice in the fridge.', 'some + sayılmayan'],
        ['Genel olarak', 'I love apples. / I love music.', 'çoğul ya da sayılmayan, yalnız'],
        ['Ölçüyle', 'two cups of coffee, a bar of chocolate', 'ölçü + of + isim']
      ],
      kullanim: [
        { ad: 'Tekil yalnız kalmaz', ac: 'Türkçedeki “arabam var, iş arıyorum” burada {a} ister.', gunluk: [['Have you got a car?', 'Araban var mı?'], ['There’s been an accident.', 'Bir kaza olmuş.']], kariyer: [['She’s looking for a job.', 'İş arıyor.']] },
        { ad: 'Çoğul, genel', ac: 'Bir türün hepsinden söz ederken.', gunluk: [['Do you like olives?', 'Zeytin sever misin?']], kariyer: [['We make shoes for dancers.', 'Dansçılar için ayakkabı yapıyoruz.']] },
        { ad: 'Sayılmayan', ac: 'Sıvı, toz, malzeme, soyut şeyler.', gunluk: [['Is there any milk left?', 'Süt kaldı mı?'], ['This soup needs salt.', 'Bu çorbaya tuz lazım.']], kariyer: [['We haven’t got much time.', 'Pek vaktimiz yok.']] },
        { ad: 'Ölçüler', ac: 'Kabı say, içindekini sayma.', gunluk: [['Can I have two glasses of water?', 'İki bardak su alabilir miyim?']], kariyer: [['He wrote it on a piece of paper.', 'Onu bir kâğıda yazdı.']] },
        { ad: 'much ve many', ac: 'Sayılana {many}, sayılmayana {much}.', gunluk: [['How many eggs and how much flour?', 'Kaç yumurta, ne kadar un?']], kariyer: [['There isn’t much traffic, but there are many buses.', 'Pek trafik yok ama çok otobüs var.']] }
      ],
      yazim: [
        ['a / an', 'Harfe değil sese bakılır: an hour, a university.'],
        ['a cup of tea', 'Hızlı konuşmada of zayıflar: “a kappı tii”.']
      ],
      tuzaklar: [
        { yanlis: 'I’m looking for job.', dogru: 'I’m looking for a job.', neden: '“İş arıyorum” çıplak durur, {job} duramaz. Tekil ve sayılan isim {a} ister.' },
        { yanlis: 'We bought three breads.', dogru: 'We bought three loaves of bread.', neden: 'Türkçede “üç ekmek” olur. {bread} sayılmaz, somunu sayarsın: {loaf, loaves}.' },
        { yanlis: 'I like apple.', dogru: 'I like apples.', neden: '“Elma severim” derken İngilizce çoğul ister. {I like apple} “elma etini severim” gibi kalır.' },
        { yanlis: 'She gave me a money.', dogru: 'She gave me some money.', neden: 'Paranın kendisi sayılmaz, liraları sayarsın: {some money, ten lira}.' },
        { yanlis: 'How much apples do you want?', dogru: 'How many apples do you want?', neden: '“Ne kadar, kaç” ayrımı: sayılana {many}, sayılmayana {much}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Could I have some more rice, please?', durum: 'Sofrada Nora tabağını uzatıyor. Ne istiyor?', secenekTr: true,
        secenek: ['Biraz daha pilav.', ['Bir tane daha pirinç tanesi.', '{rice} sayılmaz. {some more rice} bir miktar demek.'], ['Daha büyük bir tabak.', 'Tabaktan söz etmedi: {some more rice}.']],
        tr: 'Biraz daha pilav alabilir miyim lütfen?', neden: '{some} sayılmayan isimle “biraz” anlamına gelir. {rice} {-s} almaz.', ipucu: ['{rice} sonunda bir {-s} duydun mu?', '{some more}: miktar.'] },
      { id: 'n2', tur: 'sec', durum: 'Uçakta yanındaki soruyor: “What do you do?”', cumle: 'I’m ___ in a small town.',
        secenek: ['a teacher', ['teacher', 'Tekil ve sayılan isim çıplak kalmaz: {a teacher}.'], ['some teacher', 'Mesleğini söylerken {a}: {I’m a teacher}.']],
        tr: 'Küçük bir kasabada öğretmenim.', neden: 'Türkçede “öğretmenim” yeter. İngilizcede tekil isim {a} ister.', ipucu: ['{teacher} sayılır mı?', 'Tekse önünde ne durur?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'umbrella', fiil: '? / umbrella', durum: 'Kapıdasın, dışarısı sağanak. Ablan içeriden soruyor: “Neden bekliyorsun?”', cumle: 'I need ___!', cevap: ['an umbrella'],
        tani: { umbrella: 'Tekil ve sayılan isim çıplak kalmaz: {an umbrella}.', 'a umbrella': 'Ünlü sesle başlıyor: {an umbrella}.', 'one umbrella': 'Sayıyı vurgulamıyorsun, yalnızca {an}.', 'some umbrella': '{some} çoğul ya da sayılmayan ister: {an umbrella}.' },
        tr: 'Bana şemsiye lazım!', neden: 'Tek ve sayılan bir şey: ünlü sesin önünde {an}.', ipucu: ['“Şemsiye” Türkçede yalnız. İngilizcede?', '{u} burada “a” sesiyle başlıyor.'] },
      { id: 'n4', tur: 'diz', durum: 'Kahvaltı. Sam mutfakta yumurtaları ararken sen dolabı açtın.', tr: 'Süt var ama yumurta yok.', parca: ['There’s', 'some milk,', 'but there aren’t', 'any eggs.'], sahte: ['a milk,', 'any egg.'],
        neden: 'Sayılmayan {milk} yalın kalır, sayılan {eggs} çoğul olur.', ipucu: ['{milk} önüne {a} gelir mi?', '{any} arkasında sayılan isim tekil mi, çoğul mu?'] },
      { id: 'n5', tur: 'sec', durum: 'Kerem plajdan döndü. Halı bembeyaz.', cumle: 'Kerem! There’s ___ all over the carpet!',
        secenek: ['sand', ['a sand', '{sand} sayılmaz, {a} almaz.'], ['sands', '{sand} sayılmaz, burada {-s} almaz.']],
        tr: 'Kerem! Halının her yeri kum!', neden: 'Taneleri saymıyoruz, bir yığın olarak görüyoruz: {sand} yalnız kalabilir.', ipucu: ['Kumu tek tek sayar mısın?', 'Sayılmayan isim {a} da {-s} de almaz.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'bread', fiil: 'slice / bread', durum: 'Tost makinesi hazır. İki kişisiniz, birer dilim yetecek.', cumle: 'Can you cut ___ for the toast?', cevap: ['two slices of bread', 'two slices of the bread'],
        tani: { 'two breads': '{bread} sayılmaz, dilimi sayarsın: {two slices of bread}.', 'two slice of bread': 'Dilim iki tane: {slices}.', 'two slices bread': 'Araya {of} girer: {two slices of bread}.', 'two slices of breads': '{bread} {-s} almaz.', 'slices of bread': 'Kaç dilim? {two slices of bread}.' },
        tr: 'Tost için iki dilim ekmek keser misin?', neden: 'Ölçü çoğul olur, isim yalın kalır: {two slices of bread}.', ipucu: ['Ekmeği değil dilimi say.', 'Sayı + {slices} + {of} + ...'] },
      { id: 'n7', tur: 'sec', durum: 'Sinemada sırada bekliyorsunuz. Filmin başlamasına üç dakika var.', cumle: 'Hurry up! We haven’t got ___ time!',
        secenek: ['much', ['many', '{time} burada sayılmaz: {much time}.'], ['a few', '{a few} sayılanlarla gelir: {a few minutes}. {time} için {much}.']],
        tr: 'Acele et! Pek vaktimiz yok!', neden: 'Sayılmayan isimle olumsuzda {much}. Dakikalar olsaydı {many minutes}.', ipucu: ['{time} mı sayılır, {minutes} mı?', '{many} çoğul bir isim arar.'] },
      { id: 'n8', tur: 'diz', durum: 'Doktorun önünde tahliller. Sana bir soru soruyor.', tr: 'Günde kaç fincan kahve içiyorsunuz?', parca: ['How many', 'cups', 'of coffee', 'do you drink', 'a day?'], sahte: ['How much', 'coffees'],
        neden: 'Fincan sayılır: {how many cups}. Kahve {of} arkasında yalın.', ipucu: ['Sayılan şey kahve mi, fincan mı?', '{How many} arkasında çoğul gelir.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'accident', fiil: '? / accident', durum: 'Yol kapalı, ışıklar yanıp sönüyor. Taksici camdan uzanıp polise sordu.', diyalog: [['Ece', 'Why have we stopped?'], ['Taksici', 'There’s been ___ on the bridge. Nobody’s hurt.']], cevap: ['an accident'],
        tani: { accident: 'Tekil ve sayılan isim çıplak kalmaz: {an accident}.', 'a accident': 'Ünlü sesin önünde {an}.', accidents: '{There’s been} tek bir kaza: {an accident}.' },
        tr: 'Köprüde kaza olmuş. Yaralanan yok.', neden: '“Kaza olmuş” Türkçede yalın. {accident} sayılır, tekken {an} ister.', ipucu: ['Kaç kaza? Ünlüyle mi başlıyor?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki misafir aynı tabağa bakıyor.', diyalog: [['Ali', 'I’d like a chicken.'], ['Mina', 'I’d like some chicken.']],
        secenek: ['Mina biraz tavuk eti istiyor, Ali bütün bir tavuk.', ['Ali biraz tavuk eti istiyor, Mina bütün bir tavuk.', '{a chicken} sayılıyor: bütün bir hayvan. Bunu söyleyen Ali.'], ['İkisi de çiftlikten canlı tavuk almak istiyor.', 'Mina’nın {some chicken} dediği et, bir miktar.']],
        tr: 'Ali: Bütün bir tavuk istiyorum. Mina: Biraz tavuk istiyorum.', neden: 'Aynı kelime {a} ile bütün bir şey, {some} ile bir miktar malzeme olur.', ipucu: ['{a} sayar, {some} (tekille) miktar bildirir.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'water', fiil: 'bottle / water', durum: 'Uzun bir yürüyüş, güneş tepede. Bakkalın önünde durdunuz, üç kişisiniz.', diyalog: [['Sen', 'Three ___, please.'], ['Bakkal', 'Cold ones? Here you are.']], cevap: ['bottles of water'],
        tani: { waters: 'Kafede “three waters” duyulur. Burada şişeyi say: {bottles of water}.', 'bottle of water': 'Üç tane: {bottles}.', 'bottles water': 'Araya {of} girer: {bottles of water}.', 'bottles of waters': 'İçindeki sayılmaz: {water}.' },
        tr: 'Üç şişe su lütfen.', neden: 'Şişe sayılır ve çoğul olur, su yalın kalır.', ipucu: ['Neyi sayıyorsun: şişeyi mi, suyu mu?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ilk kez menemen yapacak. Dolabına baktırıp eksiklerini söylüyor. Ona ne kadar ne lazım, anlat.', diyalog: [['Nora', 'I’ve got two tomatoes and some butter. What else do I need?'], ['Sen', '...']],
        olcut: ['Sayılanlar {a / an} ya da çoğul.', 'Sayılmayanlarda {a} ve {-s} yok.', 'Bir ölçü kalıbı: {a spoon of, a piece of ...}.'], ornek: 'You need four eggs, two green peppers and a little salt. An onion? Some people say no, but I say yes! Put a spoon of oil in the pan. Don’t use much water. You also need a loaf of fresh bread and a very big appetite. How many people are coming? Then buy more tomatoes!' },
      { id: 'o5', tur: 'sec', durum: 'Kerem gitar çalmayı bıraktı, komşu kapıda.', diyalog: [['Komşu', 'Please don’t stop! What was that?'], ['Kerem', 'Just ___ I wrote last night.']],
        secenek: ['a piece of music', ['a music', '{music} sayılmaz. Tek parça için {a piece of music}.'], ['musics', '{music} {-s} almaz: {a piece of music}.']],
        tr: 'Dün gece yazdığım bir parça, o kadar.', neden: 'Müziği değil parçayı sayarsın: {a piece of music}.', ipucu: ['“Bir müzik” yerine neyi saymalı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'cat', fiil: '? / cat', durum: 'Mina’nın bütün bluzları tüy içinde. Sam şaşkın.', diyalog: [['Sam', 'Do you like animals?'], ['Mina', 'I love ___! I’ve got seven.']], cevap: ['cats'],
        tani: { cat: 'Bütün türden söz ederken çoğul: {cats}.', 'the cats': 'Belirli kediler değil, genel olarak: {cats}.', 'a cat': 'Bir tanesini değil hepsini seviyor: {cats}.' },
        tr: 'Kedilere bayılırım! Yedi tane var.', neden: 'Genel zevk: sayılan isim çoğul ve yalnız gelir.', ipucu: ['“Kedi severim”: İngilizce burada çoğul ister.'] },
      { id: 'o7', tur: 'diz', durum: 'Ali yağmurlu günlerin planını biliyor, tahtayı çıkarıyor.', tr: 'Bir el satranç oynayalım mı?', parca: ['Shall', 'we have', 'a game', 'of', 'chess?'], sahte: ['a chess?', 'some games'],
        neden: 'Satranç sayılmaz, eli sayılır: {a game of chess}.', ipucu: ['“Bir el”: hangi ölçü kelimesi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Buzdolabını açtın. İçinde ne var, ne yok, ne kadar kalmış? Bunlarla dünyanın en tuhaf akşam yemeğini yarat ve tarifini yaz.',
        olcut: ['En az üç sayılan: {a / an} ya da çoğul.', 'En az üç sayılmayan: {some, any, a little, much}.', 'En az iki ölçü kalıbı.'], ornek: 'There’s half a melon, some old cheese and an egg in my fridge. There isn’t any milk. I haven’t got much hope! First, cut two slices of melon and put a piece of cheese on them. Then boil the egg. Add a drop of honey and a little salt. I found a bar of chocolate behind the olives, so I put that in, too. My guests ate a lot of bread. Nobody asked for the recipe.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Hafta sonu için alışveriş listeni sesli bir mesaja dök: neler lazım, kaç tane, ne kadar? Neyi kesinlikle almasınlar?', kariyer: 'Ofis için alışveriş listeni sesli bir mesaja dök: neler lazım, kaç tane, ne kadar? Neyi kesinlikle almasınlar?',
        olcut: ['Tekil sayılan isimlerin önü boş değil.', '{many} ile {much} doğru yerde.', 'Bir {any} ile olumsuz cümle.'], ornek: 'Hi Ali! We need some coffee and two packets of sugar. Please buy a new lamp for the meeting room. We’ve got too many pens, but we haven’t got much paper. Get a box of biscuits, but don’t buy any with nuts. Oh, and an extra key for the kitchen. How much money have you got?' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir ejderha lokantaya geliyor ve sipariş veriyor. Neyi kaç tane, neyi ne kadar ister? Garson ne der?',
        olcut: ['Hem sayılan hem sayılmayan isimler var.', 'Bir ölçü kalıbı abartılı: {fifty bowls of ...}.', '{a} ve {some} doğru yerde.'], ornek: '“Good evening. I’d like fifty bowls of soup, some fire and a chair, please.” “We haven’t got much fire, sir, but we have hot peppers.” “How many?” “Two kilos.” “Then bring me a bucket of peppers and a little water. I’m on a diet.” “Would you like any bread?” “Only a slice. Bread makes me sleepy.”' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tariflerde {a cup of flour}, menülerde {a glass of wine}, paketlerde {no added sugar} yazar. Üç örnek bul ya da hatırla. Hangisi sayılıyor, hangisi sayılmıyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Sayılanı ve sayılmayanı ayırdım.', 'Kendi tarifimden bir satır yazdım.'], ornek: 'On a packet I read: Contains milk and eggs. Milk isn’t counted, so there’s no “s”. Eggs are counted. In a recipe it says: Add a cup of flour. We count the cup, not the flour. My recipe: Take a kilo of patience and three phone calls to your mother.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Is there ___ in the fridge? I want to make an omelette.', secenek: ['any butter', ['a butter', '{butter} sayılmaz, {a} almaz: {any butter}.'], ['any butters', '{butter} {-s} almaz: {any butter}.']], tr: 'Dolapta tereyağı var mı? Omlet yapmak istiyorum.', neden: 'Soruda sayılmayan isim {any} ile gelir, {a} ve {-s} almaz.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'hour', fiil: '? / hour', cumle: 'The film starts in ___, so we’ve got time for dinner.', cevap: ['an hour', 'one hour'], tani: { 'a hour': '{h} okunmaz, ünlü sesle başlar: {an hour}.', hour: 'Tekil isim çıplak kalmaz: {an hour}.' }, tr: 'Film bir saat sonra başlıyor, yemeğe vaktimiz var.', neden: 'Harfe değil sese bak: {hour} “auır” diye başlar.' },
      { id: 'h3', tur: 'sec', cumle: 'How ___ people came to your wedding?', secenek: ['many', ['much', '{people} sayılır ve çoğuldur: {how many people}.'], ['long', 'Süre değil sayı soruluyor: {how many}.']], tr: 'Düğününe kaç kişi geldi?', neden: 'Sayı sorusu, çoğul isim: {how many}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: '? / help', cumle: 'This sofa is heavy. Can you give me ___?', cevap: ['some help'], tani: { 'a help': '{help} burada sayılmaz: {some help}.', help: 'Kalıp {give me some help}.', 'some helps': '{help} {-s} almaz.', 'any help': 'Rica ederken olumlu cevap beklersin: {some help}.' }, tr: 'Bu kanepe ağır. Bana biraz yardım eder misin?', neden: 'Yardım bir miktardır, tane değil: {some help}.' },
      { id: 'h5', tur: 'sec', cumle: 'My little brother never eats ___.', secenek: ['vegetables', ['vegetable', 'Bütün türden söz ederken çoğul: {vegetables}.'], ['a vegetables', '{a} tekil isimle gelir. Genel konuşurken {vegetables}.']], tr: 'Küçük kardeşim hiç sebze yemez.', neden: 'Türkçede “sebze” tekil durur, İngilizcede genel konuşurken çoğul olur.' },
      { id: 'h6', tur: 'diz', tr: 'Bir bardak su alabilir miyim?', parca: ['Can I', 'have', 'a glass', 'of water,', 'please?'], sahte: ['a water,', 'waters,'], neden: 'Bardağı sayıyorsun: {a glass of water}.' }
    ],

    uret: [
      function () {
        var o = al(TEKIL), t = {}, c = o[2] + ' ' + o[1];
        t[o[1]] = 'Tekil ve sayılan isim çıplak kalmaz: {' + c + '}.';
        t[(o[2] === 'a' ? 'an ' : 'a ') + o[1]] = 'İlk sese bak: {' + c + '}.';
        t['some ' + o[1]] = '{some} çoğul ya da sayılmayan ister. Bir tane için {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: '? / ' + o[1], tani: t, cumle: o[0] + '___' + o[3] + '.', cevap: [c], tr: o[4], neden: 'Türkçede yalın durabilir, İngilizcede tekil isim {a / an} ister.' };
      },
      function () {
        var o = al(YALIN);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[4]), secenek: [o[1], [o[2], 'Sayılmayan isim {-s} almaz: {' + o[1] + '}.'], [o[3], 'Sayılmayan isim {a / an} almaz: {' + o[1] + '}.']], tr: o[5], neden: 'Tek tek sayılmayan şey {a} ve {-s} olmadan, yalnız durur.' };
      },
      function () {
        var o = R.sec(OLCU), c = o[0];
        return { tur: 'sec', cumle: bitir(o[4] + '___ ' + o[1] + o[5]), secenek: [c, [o[2], o[3] + ' Burada {' + c + '}.'], [c.replace(' of', ''), 'Ölçü ile isim arasına {of} girer: {' + c + ' ' + o[1] + '}.']], tr: o[6], neden: 'İsmi değil ölçüyü sayarsın: {' + c + ' ' + o[1] + '}.' };
      }
    ]
  });
})();
