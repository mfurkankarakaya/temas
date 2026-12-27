/* Ünite 87: much, many, a lot of, little, few, a little, a few, plenty of */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, much/many, isim + devam, TR] */
  var MM = {
    gunluk: [['We haven’t got ', 'much', ' time', 'Pek vaktimiz yok.'], ['I don’t know ', 'many', ' people here', 'Burada çok kişi tanımıyorum.'], ['There wasn’t ', 'much', ' food at the party', 'Partide pek yemek yoktu.'], ['You’ve bought too ', 'many', ' tomatoes', 'Fazla domates almışsın.'], ['He puts too ', 'much', ' salt on everything', 'Her şeye fazla tuz atar.']],
    kariyer: [['We don’t have ', 'many', ' customers in January', 'Ocakta pek müşterimiz olmaz.'], ['There isn’t ', 'much', ' work today', 'Bugün pek iş yok.'], ['She asked too ', 'many', ' questions', 'Fazla soru sordu.'], ['I didn’t get ', 'much', ' help', 'Pek yardım almadım.'], ['How ', 'many', ' hours do you work', 'Kaç saat çalışıyorsun?']]
  };
  /* [cümle başı, doğru, sapma (a'lı/a'sız), isim, devam, TR, neden] few / a few, little / a little */
  var AZ = [['It’s a sad village. ', 'Few', 'A few', ' people live there now', 'Hüzünlü bir köy. Artık orada pek az kişi yaşıyor.', 'Yetersiz, üzücü bir azlık'], ['Don’t go yet! We’ve got ', 'a little', 'little', ' time', 'Daha gitme! Biraz vaktimiz var.', 'Az ama yeterli, iyi haber'], ['I’m not alone here. I’ve got ', 'a few', 'few', ' friends', 'Burada yalnız değilim. Birkaç arkadaşım var.', 'Az ama var, iyi haber'], ['I can’t pay the rent. I’ve got very ', 'little', 'a little', ' money', 'Kirayı ödeyemiyorum. Çok az param var.', 'Yetersiz, kötü haber'], ['Good news! There are still ', 'a few', 'few', ' tickets left', 'İyi haber! Hâlâ birkaç bilet var.', 'Az ama var, iyi haber'], ['The plants died because there was ', 'little', 'a little', ' rain', 'Bitkiler kurudu çünkü pek az yağmur yağdı.', 'Yetersiz, kötü haber']];
  /* [cümle, cevap, kök isim, sayılır mı, TR] a few / a little: yaz */
  var BIRAZ = [['Can I have ___ milk in my coffee?', 'a little', 'milk', 'Kahveme biraz süt alabilir miyim?'], ['I’ll be there in ___ minutes.', 'a few', 'minutes', 'Birkaç dakikaya oradayım.'], ['She speaks ___ Turkish. She understood my joke!', 'a little', 'Turkish', 'Biraz Türkçe biliyor. Şakamı anladı!'], ['We stayed in Rize for ___ days.', 'a few', 'days', 'Rize’de birkaç gün kaldık.'], ['Put ___ lemon juice on the fish.', 'a little', 'juice', 'Balığın üstüne biraz limon suyu sık.'], ['I’ve got ___ questions before we start.', 'a few', 'questions', 'Başlamadan önce birkaç sorum var.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /^How /.test(s) ? s + '?' : s + '.'; }

  T.unite({
    no: 87,
    slogan: 'Az var mı, az mı var?',
    kesif: {
      tur: 'sinif',
      giris: 'Bardakta iki parmak su. Biri “biraz su var” diye seviniyor, öteki “pek az su kalmış” diye üzülüyor. Küçücük bir {a} kelimesi yüzü değiştiriyor. Konuşan hangi yüzde?',
      soru: 'Konuşan memnun mu, dertli mi?',
      etiketler: [['iyi', 'Neyse ki var'], ['kotu', 'Yetmiyor']],
      maddeler: [
        { f: 'We’ve got a little money. Let’s have an ice cream!', tr: 'Cepteki bozukluklar şıngırdıyor.', k: 'iyi', cumle: 'a little money: az ama yeter.', ipucu: 'İkinci cümle bir davet mi, bir dert mi?' },
        { f: 'We’ve got little money. We can’t pay the rent.', tr: 'Aynı cep, başka bir gün.', k: 'kotu', cumle: 'little money: neredeyse yok.', ipucu: 'Kirayı ödeyebiliyorlar mı?' },
        { f: 'I’ve got a few friends in this city.', tr: 'Hafta sonu planı bile yapmış.', k: 'iyi', cumle: 'a few friends: birkaç arkadaş, yalnız değil.', ipucu: 'Yalnız biri hafta sonu planı yapar mı?' },
        { f: 'She has few friends, and she’s lonely.', tr: 'Telefonu günlerdir susuyor.', k: 'kotu', cumle: 'few friends: pek az, yetmiyor.', ipucu: 'Cümlenin sonundaki kelimeye bak.' },
        { f: 'He speaks a little Turkish.', tr: 'Bakkalda “kolay gelsin” dedi, herkes gülümsedi.', k: 'iyi', cumle: 'a little Turkish: biraz, işini görüyor.', ipucu: 'Bakkal neden gülümsedi?' },
        { f: 'There’s little hope.', tr: 'Dağcıları arayalı altı gün oldu.', k: 'kotu', cumle: 'little hope: neredeyse hiç.', ipucu: 'Altı gün uzun bir süre mi?' }
      ],
      sonuc: '{a little, a few}: “biraz, birkaç”, **var işte**. {little, few}: “pek az”, **yetmiyor**. {little} sayılmayanla, {few} sayılanla gelir.'
    },
    ogren: {
      sezdir: 'Bavulunu tartıyorlar. Görevli: {You have too much luggage.} Sen: {But I haven’t got many clothes!} Aynı bavul, iki ayrı “çok”. Türkçede ikisi de “çok, fazla”. İngilizce önce sorar: sayabiliyor musun? Giysileri sayarsın, bagajı tartarsın.',
      mantik: [
        '{many, few} sayılanlarla ({many friends, few cars}), {much, little} sayılmayanlarla ({much time, little money}). {a lot of, lots of, plenty of} ikisiyle de olur. Olumlu cümlede {much} ağır durur, konuşurken yerine {a lot of} gelir: {We spent a lot of money.} {too much, so much, as much as} ise olumluda da doğal.',
        '{little} ve {few} olumsuz bir tat bırakır: “pek az, yetersiz”. Başına {a} gelince hava döner: {a little, a few} “biraz, birkaç”. Konuşurken yalın {little, few} yerine çoğu zaman {not much, not many} ya da {very little, very few} duyarsın.'
      ],
      kurulum: [
        ['Sayılan', 'I haven’t got many friends here.', 'many + çoğul'],
        ['Sayılmayan', 'We haven’t got much time.', 'much + tekil'],
        ['İkisi de', 'a lot of people / a lot of noise', 'a lot of, plenty of'],
        ['Biraz, birkaç', 'a little sugar / a few biscuits', 'a little + tekil, a few + çoğul'],
        ['Pek az', 'very little sleep / very few buses', 'little + tekil, few + çoğul']
      ],
      kullanim: [
        { ad: 'Soru ve olumsuz', ac: '{much, many} en çok burada yaşar.', gunluk: [['How much sugar do you want?', 'Ne kadar şeker istersin?'], ['There aren’t many trees here.', 'Burada pek ağaç yok.']], kariyer: [['We didn’t make much progress.', 'Pek ilerleyemedik.']] },
        { ad: 'Olumluda a lot of', ac: 'Olumlu cümlede {much} kulağa ağır gelir; konuşurken {a lot of} dersin.', gunluk: [['He tells a lot of lies.', 'Çok yalan söyler.']], kariyer: [['We’ve had a lot of calls today.', 'Bugün çok telefon geldi.']] },
        { ad: 'too much, too many', ac: 'Çok değil, gereğinden çok; içinde bir yakınma var. Sayılanda {many}, sayılmayanda {much}.', gunluk: [['There are too many shoes in this house.', 'Bu evde fazla ayakkabı var.']], kariyer: [['I’ve had too much coffee.', 'Fazla kahve içtim.']] },
        { ad: 'plenty of', ac: 'Bol bol, yeter de artar.', gunluk: [['Relax, we’ve got plenty of time.', 'Rahat ol, bol bol vaktimiz var.']], kariyer: [['There are plenty of chairs in the next room.', 'Yan odada bol bol sandalye var.']] },
        { ad: 'Biraz ve birkaç', ac: '{a} olunca bardağın dolu yanını görürsün: “az ama var”. İkramda ve ricada çok işe yarar.', gunluk: [['Just a little for me, please.', 'Bana azıcık lütfen.']], kariyer: [['Can we talk for a few minutes?', 'Birkaç dakika konuşabilir miyiz?']] }
      ],
      yazim: [
        ['a lot of', 'a ile lot ayrı yazılır. Tek başına kalırsa of düşer: Thanks a lot.'],
        ['few', '“fyuu” diye okunur; view kelimesine benzer.']
      ],
      tuzaklar: [
        { yanlis: 'I don’t have much friends.', dogru: 'I don’t have many friends.', neden: 'Türkçede “çok” her isimle gelir. Arkadaş sayılır: {many}.' },
        { yanlis: 'We have few minutes, sit down!', dogru: 'We have a few minutes, sit down!', neden: '“Birkaç dakikamız var” iyi haber. {a} düşünce “neredeyse hiç vaktimiz yok” olur.' },
        { yanlis: 'There’s a few milk.', dogru: 'There’s a little milk.', neden: '“Biraz” tek kelime, İngilizcede iki yol. Süt sayılmaz: {a little}.' },
        { yanlis: 'Thanks a lot of!', dogru: 'Thanks a lot!', neden: 'Arkasında isim yoksa {of} de düşer.' },
        { yanlis: 'There are plenty books.', dogru: 'There are plenty of books.', neden: '“Bol kitap” araya bir şey almaz. İngilizcede {plenty} isimden önce {of} ister.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'We’ve got plenty of time.', durum: 'Tren garında Nora sakin, sen telaşlısın. Ne dedi?', secenekTr: true,
        secenek: ['Bol bol vaktimiz var.', ['Çok az vaktimiz var.', '“Pek az” {little time} olurdu. {plenty}: yeter de artar.'], ['Treni kaçırdık.', 'Kaçırmak {miss} ile söylenir. {plenty of time}: bol vakit.']],
        tr: 'Bol bol vaktimiz var.', neden: '{plenty of}: gereken kadar, üstüne biraz daha.', ipucu: ['Nora neden bu kadar sakin?', '{plenty} iyi haber verir.'] },
      { id: 'n2', tur: 'sec', durum: 'Yeni şehir, ikinci hafta. Annen telefonda soruyor, sen dürüstsün.', cumle: 'I don’t know ___ people here yet.',
        secenek: ['many', ['much', '{people} sayılır ve çoğuldur: {many people}.'], ['little', '{little} sayılmayanla gelir. Olumsuzda {many people}.']],
        tr: 'Burada henüz pek kimseyi tanımıyorum.', neden: 'Kişileri tek tek sayabilirsin: {many people}. Olumsuzda “pek” anlamı verir.', ipucu: ['{people} sayılır mı?', 'Bir kişi, iki kişi ...'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'little', fiil: '? / sugar', durum: 'Kahven acı geldi. Kaşığı uzattılar, parmağınla “azıcık” işareti yapıyorsun.', cumle: 'Just ___, please.', cevap: ['a little sugar'],
        tani: { 'little sugar': '{a} düşünce “pek az, yetmez” olur. İstediğin “biraz”: {a little sugar}.', 'a few sugar': 'Şeker burada sayılmaz: {a little sugar}.', 'a little sugars': '{sugar} {-s} almaz: {a little sugar}.', 'a few sugars': 'Küp şeker sayıyorsan olur. Toz şekerde {a little sugar}.', 'little of sugar': 'Araya {of} girmez: {a little sugar}.' },
        tr: 'Azıcık şeker lütfen.', neden: 'Toz şeker sayılmaz. Sayılmayan isimle “biraz, azıcık”: {a little}.', ipucu: ['“Biraz” derken baştaki küçük kelimeyi unutma.', 'Şeker sayılmaz: {few} mu, {little} mı?'] },
      { id: 'n4', tur: 'diz', durum: 'Taksici radyoyu kıstı, aynadan güldü. Yol bomboş.', tr: 'Bugün pek trafik yok.', parca: ['There', 'isn’t', 'much', 'traffic', 'today.'], sahte: ['many', 'aren’t'],
        neden: '{traffic} sayılmaz: {much}. Fiil de tekil: {isn’t}.', ipucu: ['Trafik sayılan bir isim mi?', '“Pek ... yok”: olumsuz + {much} ya da {many}.'] },
      { id: 'n5', tur: 'sec', durum: 'Kerem kapıda, on poşet taşıyor. Evde iki kişisiniz.', cumle: 'You’ve bought too ___ bananas!',
        secenek: ['many', ['much', 'Muzlar sayılır: {too many bananas}.'], ['lot of', '{too} yanında {many} gelir: {too many}.']],
        tr: 'Fazla muz almışsın!', neden: 'Muzlar sayılır. “Gereğinden fazla” + sayılan çoğul: {too many}.', ipucu: ['Muzları tek tek sayabilir misin?', '{too} arkasında {much} mı, {many} mi?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'few', fiil: '? / minute', durum: 'Arkadaşın kapıda ayakkabılarını giymiş bekliyor. Sen hâlâ çorap arıyorsun.', cumle: 'I’ll be ready in ___!', cevap: ['a few minutes', 'a few more minutes'],
        tani: { 'few minutes': '“Birkaç”: {a few minutes}. {a} olmadan “pek az” olur.', 'a little minutes': 'Dakika sayılır: {a few minutes}.', 'a few minute': 'Birkaç tane: {a few minutes}.', 'some minutes': 'Anlaşılır ama gündelik söyleyiş {a few minutes}.' },
        tr: 'Birkaç dakikaya hazırım!', neden: 'Dakikalar sayılır. Sayılan çoğul isimle “birkaç”: {a few}.', ipucu: ['Dakikalar sayılır mı?', '“Birkaç”: {a} + ?'] },
      { id: 'n7', tur: 'sec', durum: 'Pazardasın. Satıcı kirazları tartıyor, etikette fiyat yok.', cumle: 'How ___ are these?',
        secenek: ['much', ['many', 'Kaç tane olduğunu değil fiyatı soruyorsun: {How much}.'], ['a lot', 'Fiyat sorusu {How much} ile başlar.']],
        tr: 'Bunlar ne kadar?', neden: 'Fiyat sorusunda hep {How much}: para sayılmaz.', ipucu: ['Satıcıdan ne öğrenmek istiyorsun?', 'Paranın miktarını soruyorsun.'] },
      { id: 'n8', tur: 'diz', durum: 'Ece esneyerek geldi, gözlerinin altı mor. Bebek yine uyanmış.', tr: 'Dün gece çok az uyudum.', parca: ['I got', 'very', 'little', 'sleep', 'last night.'], sahte: ['few', 'sleeps'],
        neden: 'Uyku sayılmaz: {very little sleep}, “çok az uyku”.', ipucu: ['Uykuyu tane tane sayar mısın?', '{very} arkasında {little} mı, {few} mu?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'much', fiil: 'too / ? / noise', durum: 'Gece iki. Sen alt komşusun, terlikle merdivendesin.', diyalog: [['Komşu', 'Is there a problem?'], ['Sen', 'Yes! You’re making ___! It’s two in the morning!']], cevap: ['too much noise', 'far too much noise'],
        tani: { 'too many noise': 'Gürültü burada sayılmaz: {too much noise}.', 'much noise': '“Fazla” için {too}: {too much noise}.', 'too noise': 'İsimden önce {much} da gerekir: {too much noise}.', 'too much noises': 'Genel gürültü sayılmaz: {too much noise}.' },
        tr: 'Evet! Çok fazla gürültü yapıyorsunuz! Saat gecenin ikisi!', neden: '“Fazla” + sayılmayan isim: {too much}.', ipucu: ['{too} + ? + {noise}. Gürültü sayılır mı?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki ada sakini kışı anlatıyor.', diyalog: [['Ali', 'We have a few visitors in winter.'], ['Mina', 'We have few visitors in winter.']],
        secenek: ['Ali gelenlerden memnun, Mina’ya göre neredeyse kimse gelmiyor.', ['Mina gelenlerden memnun, Ali’ye göre neredeyse kimse gelmiyor.', '{a few}: birkaç kişi, iyi haber. Bunu söyleyen Ali.'], ['İkisine göre de ada kışın dolup taşıyor.', '{few} de {a few} de az sayıda demek.']],
        tr: 'Ali: Kışın birkaç ziyaretçimiz olur. Mina: Kışın pek az ziyaretçimiz olur.', neden: 'Sayı aynı olabilir. {a} iyimser, {a} yoksa kötümser.', ipucu: ['Hangisinin cümlesinde o küçük {a} var?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'many', fiil: 'how / ? / sugar / do', durum: 'Çaylar geldi, şekerler küp küp. Misafire soruyorsun.', diyalog: [['Sen', '___ you want?'], ['Misafir', 'Two, please. And a big spoon.']], cevap: ['How many sugars do', 'How many do'],
        tani: { 'how much sugar do': 'Cevap “iki tane”. Küpleri sayıyorsun: {How many sugars do}.', 'how much sugars do': 'Küpler sayılır: {How many sugars do}.', 'how many sugar do': 'Çoğul gerekir: {How many sugars do}.', 'how many sugars': 'Yardımcı fiil eksik: {How many sugars do}.' },
        tr: 'Kaç şeker istersiniz?', neden: 'Cevap sayı ({Two}): küpleri sayıyorsun, {How many}.', ipucu: ['Misafir “iki” dedi. Soru sayı soruyordu.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora bir haftalığına köyde kalacak. Orada neyin çok, neyin az, neyin bol olduğunu, yanına ne kadar ne almasını söyle.', diyalog: [['Nora', 'What’s it like there? What should I bring?'], ['Sen', '...']],
        olcut: ['{much} ve {many} doğru isimlerle.', '{a little} ya da {a few}.', 'Bir {plenty of} ya da {a lot of}.'], ornek: 'There aren’t many shops, so bring a few snacks. You won’t need much money because there’s nothing to buy. There’s plenty of fresh milk and too much honey. Everybody will give you some. Bring a little patience, too. There are a lot of chickens, and they get up early. Very few people speak English, but they all speak tea.' },
      { id: 'o5', tur: 'sec', durum: 'Sınavdan bir gün önce. Kitap hiç açılmamış gibi duruyor.', diyalog: [['Sam', 'Are you ready for the exam?'], ['Deniz', 'No. I’ve done very ___ work.']],
        secenek: ['little', ['few', '{work} sayılmaz: {very little work}.'], ['many', '{very many} burada uymaz, {work} de sayılmaz: {very little work}.']],
        tr: 'Hayır. Çok az çalıştım.', neden: '{work} “iş, çalışma” anlamında sayılmaz: “çok az” için {very little}.', ipucu: ['{work} tane tane sayılır mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'lot', fiil: 'a / ? / of / people', durum: 'Konserden mesaj atıyorsun, arka plan uğultulu.', diyalog: [['Ece', 'Is it busy?'], ['Sen', 'Very! There are ___ here, and they’re all taller than me.']], cevap: ['a lot of people', 'lots of people', 'so many people'],
        tani: { 'a lot people': 'İsimden önce {of} gerekir: {a lot of people}.', 'much people': '{people} sayılır. Olumluda en doğalı {a lot of people}.', 'a lot of peoples': '{people} zaten çoğul: {a lot of people}.', 'many people': 'Olur. Konuşurken olumluda {a lot of people} daha sık.' },
        tr: 'Hem de nasıl! Burada bir sürü insan var ve hepsi benden uzun.', neden: 'Olumlu cümlede konuşma dilinin “çok”u: {a lot of}.', ipucu: ['{a lot} ile isim arasına küçük bir kelime girer.'] },
      { id: 'o7', tur: 'diz', durum: 'Fırıncı son iki simidi gösteriyor.', tr: 'Yalnızca birkaç tane kaldı.', parca: ['There are', 'only', 'a few', 'left.'], sahte: ['a little', 'is'],
        neden: 'Simitler sayılır: {a few}. {only} azlığı vurgular.', ipucu: ['Simitleri sayabiliyorsun. Hangi “birkaç”?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir mucit “mutluluk çorbası”nın tarifini veriyor. İçine neyden çok, neyden az, neyden birazcık koyuyor? Fazla koyunca ne oluyor?',
        olcut: ['{much, many, a little, a few} dördü de var.', '{too much} ya da {too many} bir kez.', '{plenty of} ya da {a lot of} bir kez.'], ornek: 'Take a big pot and put plenty of sunshine in it. Add a few good friends and a little salt. How much laughter do you need? As much as you can find! Don’t use many rules, because they taste bitter. Add a little rain, or the soup will be boring. My uncle once used too much honey, and he hugged a policeman. Very few people know the last secret. You need a lot of time and two spoons.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir haftanı rakamsız anlat: ne kadar uyudun, kaç kişi gördün, ne kadar para harcadın, ne kadar boş vaktin oldu?', kariyer: 'Bir iş haftanı rakamsız anlat: ne kadar iş çıktı, kaç toplantı oldu, ne kadar kahve içtin, ne kadar yardım aldın?',
        olcut: ['Sayılan ve sayılmayan isimler doğru eşleşti.', '{little / few} ile {a little / a few} farklı duygularla.', 'Olumlu cümlede {a lot of}.'], ornek: 'I had a lot of meetings this week and very little sleep. Few people came to the first one, so we ate all the biscuits. I drank too much coffee, but I didn’t get much help. On Thursday I had a few quiet hours, and I finished everything! I’ve still got a little energy left. Not many people can say that on a Friday.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'İyimser ve kötümser iki kardeş aynı buzdolabına bakıyor. Biri {a little, a few} diyor, öteki {little, few}. Konuştur onları.',
        olcut: ['İyimser: {a little / a few}.', 'Kötümser: {little / few} ya da {not much / not many}.', 'Aynı eşyadan söz ediyorlar.'], ornek: '“There’s little milk,” said Gloomy Gül. “There’s a little milk!” said Happy Hasan. “We can have tea!” “We have few eggs,” said Gül. “We have a few eggs!” said Hasan. “That’s an omelette!” “There isn’t much light in this kitchen,” said Gül. Hasan opened the curtain. “There’s plenty of sun.” Gül looked at the sun. “It won’t last,” she said, and she ate the omelette.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda {a little ...}, mağazada {How much?}, paketlerde {too much, a few minutes} geçer. Üç örnek bul ya da hatırla. İsim sayılıyor mu?',
        olcut: ['Gerçek örnekler yakaladım.', 'Sayılıp sayılmadığını söyledim.', 'Kendi uyarımı yazdım.'], ornek: 'On a soup packet I read: Cook for a few minutes. Minutes are counted. In a film a man asks: How much is this car? He means money. A sign at the pool says: Too many people in the water is dangerous. My sign for the fridge: Very few olives left. Take a little cheese instead.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'There’s too ___ sugar in this lemonade.', secenek: ['much', ['many', 'Şeker burada sayılmaz: {too much sugar}.'], ['lots', '{too} yanında {much} gelir: {too much}.']], tr: 'Bu limonatada fazla şeker var.', neden: 'Sayılmayan isim + “fazla”: {too much}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'plenty', fiil: '? / of / food', cumle: 'Stay for dinner! We’ve got ___.', cevap: ['plenty of food'], tani: { 'plenty food': 'İsimden önce {of} gerekir: {plenty of food}.', 'plenty of foods': '{food} burada sayılmaz: {plenty of food}.', 'a plenty of food': '{plenty} başına {a} almaz: {plenty of food}.' }, tr: 'Yemeğe kal! Bol bol yemeğimiz var.', neden: '{plenty of} hem sayılan hem sayılmayanla gelir: “yeter de artar”.' },
      { id: 'h3', tur: 'sec', cumle: 'She’s lucky. She has ___ good friends, and they always help.', secenek: ['a few', ['few', '“Pek az” olurdu, şanslı denmezdi: {a few}.'], ['a little', 'Arkadaşlar sayılır: {a few}.']], tr: 'Şanslı. Birkaç iyi arkadaşı var ve hep yardım ederler.', neden: 'İyi haber, sayılan isim: {a few}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'much', fiil: 'how / ? / be', cumle: '___ this hat? I love the feathers!', cevap: ['How much is'], tani: { 'how many is': 'Fiyat sorusu: {How much is}.', 'how much': 'Fiil eksik: {How much is}.', 'how much are': 'Tek şapka: {How much is}.' }, tr: 'Bu şapka ne kadar? Tüylerine bayıldım!', neden: 'Fiyat sorusu: {How much is / are ...?}' },
      { id: 'h5', tur: 'sec', cumle: 'We got lost because there were very ___ road signs.', secenek: ['few', ['little', 'Tabelalar sayılır: {very few signs}.'], ['much', '{very much} isimden önce gelmez: {very few signs}.']], tr: 'Kaybolduk çünkü pek az yol tabelası vardı.', neden: 'Sayılan çoğulla “pek az”: {very few}.' },
      { id: 'h6', tur: 'diz', tr: 'Ne kadar zamana ihtiyacın var?', parca: ['How', 'much', 'time', 'do you', 'need?'], sahte: ['many', 'are you'], neden: 'Zaman burada sayılmaz: {How much time}.' }
    ],

    uret: [
      function () {
        var o = al(MM), y = o[1] === 'much' ? 'many' : 'much', z = o[1] === 'much' ? 'few' : 'little';
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: [o[1], [y, (o[1] === 'much' ? 'Bu isim sayılmaz: ' : 'Bu isim sayılır: ') + '{' + o[1] + '}.'], [z, 'Hem anlam hem isim uymuyor. “Çok” için {' + o[1] + '}.']], tr: o[3], neden: o[1] === 'much' ? 'Sayılmayan isimle {much}.' : 'Sayılan çoğul isimle {many}.' };
      },
      function () {
        var o = R.sec(AZ), z = /few/i.test(o[1]) ? 'much' : 'many';
        return { tur: 'sec', cumle: o[0] + '___' + o[3] + '.', secenek: [o[1], [o[2], o[5] + ': {' + o[1].toLowerCase() + '}.'], [/^[A-Z]/.test(o[1]) ? 'Much' : z, 'Bu isimle gelmez, anlamı da “çok”: {' + o[1].toLowerCase() + '}.']], tr: o[4], neden: o[5] + ': {' + o[1].toLowerCase() + '}.' };
      },
      function () {
        var o = R.sec(BIRAZ), few = o[1] === 'a few', t = {};
        t[few ? 'a little' : 'a few'] = few ? 'Bu isim sayılır: {a few}.' : 'Bu isim sayılmaz: {a little}.';
        t.some = 'Anlamı tutar. Burada {little} ile {few} arasında seçiyoruz: {' + o[1] + '}.';
        t[few ? 'few' : 'little'] = '{a} düşünce “pek az, yetmez” olur: {' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: few ? 'few' : 'little', fiil: 'a + little mı, few mu?', tani: t, cumle: o[0], cevap: [o[1]], tr: o[3], neden: few ? 'Sayılan çoğulla “birkaç”: {a few}.' : 'Sayılmayanla “biraz”: {a little}.' };
      }
    ]
  });
})();
