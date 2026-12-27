/* Ünite 118: as if, as though, like (sanki; -mış gibi); look / sound / feel + sıfat, + like + isim, + as if + cümle */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] sıfat mı, isim mi, cümle mi? */
  var HANGI = {
    gunluk: [['You look ', 'as if', 'as', '{as} tek başına yetmez. Arkada cümle var: {as if}.', 'as like', '{as} ile {like} yan yana gelmez: {as if}.', ' you’ve seen a ghost!', 'Hayalet görmüş gibisin!'], ['He looks ', 'tired', 'like tired', '{like} isimle gelir. Sıfat doğrudan: {looks tired}.', 'tiredly', 'Duyu fiilinden sonra sıfat: {looks tired}.', ' today.', 'Bugün yorgun görünüyor.'], ['That sounds ', 'like', 'as if', '{as if} cümle ister. Arkada isim var: {like}.', 'as', 'Duyu fiili + isim için {like}.', ' a train!', 'Bu bir tren sesi gibi!'], ['I feel ', 'as if', 'as like', '{as} ile {like} yan yana gelmez: {as if}.', 'if', '{if} tek başına koşul söyler. “Sanki”: {as if}.', ' I’m floating.', 'Kendimi süzülüyormuş gibi hissediyorum.']],
    kariyer: [['The boss sounds ', 'angry', 'like angry', '{like} isimle gelir. Sıfat doğrudan: {sounds angry}.', 'angrily', 'Duyu fiilinden sonra sıfat: {sounds angry}.', '.', 'Patronun sesi kızgın geliyor.'], ['It looks ', 'as if', 'as', '{as} tek başına yetmez. Arkada cümle var: {as if}.', 'like if', '{like} ile {if} yan yana gelmez: {as if}.', ' we’re going to be late.', 'Geç kalacağız gibi görünüyor.'], ['This desk feels ', 'like', 'as though', '{as though} cümle ister. Arkada isim var: {like}.', 'as', 'Duyu fiili + isim için {like}.', ' ice.', 'Bu masa buz gibi.'], ['She talks ', 'as though', 'like though', '{though} yanında {as}: {as though}.', 'as', '{as} “-dığı gibi” der: gerçekten patron olurdu! “-mış gibi”: {as though}.', ' she runs the company.', 'Şirketi o yönetiyormuş gibi konuşuyor.']]
  };
  /* [cümle başı, fiil, cevap[], sapma, neden, devam, TR] gerçek değil: as if + geçmiş */
  var SANKI = [['He isn’t rich, but he spends money as if he ', 'be / rich', ['was rich', 'were rich'], 'is rich', 'Zengin değil, düşünü kuruyoruz: {was / were rich}.', '.', 'Zengin değil ama zenginmiş gibi para harcıyor.', 'be'], ['They’re my cousins, but they talk to me as if they ', 'not / know me', ['didn’t know me'], 'don’t know me', 'Tanıyorlar aslında, gerçek değil: {didn’t know me}.', '.', 'Kuzenlerim ama beni tanımıyormuş gibi konuşuyorlar.', 'know'], ['It’s only a mouse! Don’t scream as if it ', 'be / a tiger', ['was a tiger', 'were a tiger'], 'is a tiger', 'Kaplan değil: {was / were a tiger}.', '!', 'Yalnızca bir fare! Kaplanmış gibi bağırma!', 'be'], ['She’s five, but she drives her toy car as if she ', 'have / a job', ['had a job'], 'has a job', 'İşi yok aslında: {had a job}.', '.', 'Beş yaşında ama bir işi varmış gibi oyuncak arabasını sürüyor.', 'have'], ['We’ve met before! Why do you look at me as if we ', 'never / meet', ['had never met'], 'have never met', 'Tanıştınız aslında, bir adım geriye: {had never met}.', '?', 'Daha önce tanıştık! Niye hiç tanışmamışız gibi bakıyorsun?', 'meet']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] it looks as if */
  var LOOK = [['It smells ', 'as if', 'as', 'Arkada cümle var: {as if}.', 'like if', '{like} ile {if} yan yana gelmez: {as if}.', ' somebody’s burning toast.', 'Biri ekmek yakıyormuş gibi kokuyor.'], ['Listen! It sounds ', 'as though', 'though', '{though} tek başına “yine de” der: {as though}.', 'like though', '{though} yanında {as}: {as though}.', ' they’re dancing upstairs.', 'Dinle! Yukarıda dans ediyorlarmış gibi bir ses var.'], ['Your hands feel ', 'cold', 'coldly', 'Duyu fiilinden sonra sıfat: {feel cold}.', 'like cold', '{like} isimle gelir. Sıfat doğrudan: {feel cold}.', '.', 'Ellerin soğuk.'], ['It looks ', 'like', 'as', 'Duyu fiili + isim için {like}.', 'as if', '{as if} cümle ister. Arkada isim var: {like}.', ' rain.', 'Yağmur yağacak gibi görünüyor.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 118,
    slogan: 'Hayalet görmüş gibisin',
    kesif: {
      tur: 'tablo',
      giris: '“Görünüyor” dedin. Arkasına ne koyacaksın: bir **sıfat**, bir **isim**, yoksa koca bir **cümle**? Köprü ona göre değişiyor.',
      gruplar: [['Fiil', ['look', 'sound', 'feel']], ['Arkada', ['sıfat', 'isim', 'cümle']]],
      kur: function (s) {
        return [
          [{ parca: ['You look ', ['happy', 'p-ing'], '.'], tr: 'Mutlu görünüyorsun. (köprü yok)' }, { parca: ['You look ', ['like', 'p-s'], ' ', ['a pirate', 'p-ing'], '.'], tr: 'Korsan gibi görünüyorsun.' }, { parca: ['You look ', ['as if', 'p-s'], ' ', ['you’ve won the lottery', 'p-ing'], '.'], tr: 'Piyangoyu kazanmış gibi görünüyorsun.' }],
          [{ parca: ['It sounds ', ['strange', 'p-ing'], '.'], tr: 'Kulağa tuhaf geliyor. (köprü yok)' }, { parca: ['It sounds ', ['like', 'p-s'], ' ', ['a bee', 'p-ing'], '.'], tr: 'Arı gibi ses çıkarıyor.' }, { parca: ['It sounds ', ['as if', 'p-s'], ' ', ['somebody’s crying', 'p-ing'], '.'], tr: 'Biri ağlıyormuş gibi bir ses.' }],
          [{ parca: ['I feel ', ['cold', 'p-ing'], '.'], tr: 'Üşüyorum. (köprü yok)' }, { parca: ['I feel ', ['like', 'p-s'], ' ', ['a queen', 'p-ing'], '.'], tr: 'Kendimi kraliçe gibi hissediyorum.' }, { parca: ['I feel ', ['as if', 'p-s'], ' ', ['I’ve slept for a week', 'p-ing'], '.'], tr: 'Bir hafta uyumuş gibi hissediyorum.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Sıfat: köprüsüz ({look happy}). İsim: {like} ({look like a pirate}). Cümle: {as if} ({look as if you’ve won}). {as though} da aynı iş. Konuşurken {like} cümle de taşır.'
    },
    ogren: {
      sezdir: 'Arkadaşın sabah kapıda: saçı dağınık, gömleği ters. “Kavgadan çıkmış **gibisin**.” Türkçede “gibi” isimle de cümleyle de gelir. İngilizcede isimse {like}: {You look like a pirate}. Cümleyse {as if}: {You look as if you’ve been in a fight}. Sokakta bunun yerine {You look like you’ve been in a fight} de duyarsın.',
      mantik: [
        '{look, sound, feel, smell, taste} + sıfat: köprü yok. + isim: {like}. + cümle: {as if / as though}. {It looks as if it’s going to rain}: gerçek bir ihtimal, sıradan zamanlar. Konuşurken {It looks like it’s going to rain} da çok doğal.',
        'Gerçek **olmadığını** bile bile “sanki”: {as if} + geçmiş. {He talks as if he knew everything} (bilmiyor). {She treats me as if I were a child} (çocuk değilim; {was} de olur). Bir adım geriye: {as if we’d never met}. Geçmiş biçim burada zaman değil, düş.'
      ],
      kurulum: [
        ['Sıfat', 'You look tired.', 'duyu fiili + sıfat'],
        ['İsim', 'You look like your mum.', 'duyu fiili + like + isim'],
        ['Cümle', 'You look as if you need a coffee.', 'duyu fiili + as if / as though + cümle'],
        ['Konuşurken', 'It looks like we’re late.', 'like + cümle'],
        ['Gerçek değil', 'He acts as if he were the king.', 'as if + geçmiş']
      ],
      kullanim: [
        { ad: 'Yüze bakıp anlamak', ac: '{You look as if ...}', gunluk: [['You look as if you haven’t slept.', 'Uyumamış gibisin.']], kariyer: [['You sound as if you’ve got a cold.', 'Nezle olmuş gibi geliyor sesin.']] },
        { ad: 'Durumu okumak', ac: '{It looks as if ...}: “galiba”.', gunluk: [['It looks as if the party’s over.', 'Parti bitmiş galiba.']], kariyer: [['It looks as if we’ll finish early.', 'Erken bitireceğiz gibi görünüyor.']] },
        { ad: 'Konuşma dili', ac: 'Konuşurken {as if} yerine {like} + cümle duyarsın; resmî yazıda {as if} daha güvenlidir.', gunluk: [['I feel like I’ve been here before.', 'Buraya daha önce gelmiş gibiyim.']], kariyer: [['It sounds like they’ve agreed.', 'Anlaşmışlar gibi görünüyor.']] },
        { ad: 'Sanki öyleymiş gibi', ac: 'Gerçek değil: geçmiş biçim.', gunluk: [['Don’t look at me as if I were a thief!', 'Hırsızmışım gibi bakma bana!']], kariyer: [['He speaks as if he owned the place.', 'Yerin sahibiymiş gibi konuşuyor.']] },
        { ad: 'Kısa ve net', ac: 'Arkasından isim ya da cümle gelmiyorsa {like} gerekmez, sıfat yeter.', gunluk: [['That smells amazing!', 'Harika kokuyor!']], kariyer: [['The plan sounds good.', 'Plan kulağa iyi geliyor.'], ['You look busy. I’ll come back.', 'Meşgul görünüyorsun. Sonra gelirim.']] }
      ],
      yazim: [
        ['as if / as though', 'İkisi aynı. as though yazıda biraz daha şık.'],
        ['as if he were', '“Gerçek değil” derken were her kişiyle: if I were you gibi. was da konuşulur.']
      ],
      tuzaklar: [
        { yanlis: 'You look like tired.', dogru: 'You look tired.', neden: '“Yorgun gibi”deki “gibi” {like} çağırır. Sıfatla köprü yok.' },
        { yanlis: 'He looks as he’s ill.', dogru: 'He looks as if he’s ill.', neden: '“Hasta-ymış gibi”de “sanki” saklı. {as} tek başına yetmez, {if} ister.' },
        { yanlis: 'It looks like as if it’ll rain.', dogru: 'It looks as if it’ll rain.', neden: '“Gibi” iki kere söylenmiş. {like} ya da {as if}, ikisi birden değil.' },
        { yanlis: 'She acts as if she is the boss, but she isn’t.', dogru: 'She acts as if she were the boss, but she isn’t.', neden: 'Patron olmadığını biliyorsun. “-ymış gibi”deki o düş, geçmiş biçimle anlatılır.' },
        { yanlis: 'It sounds as a train.', dogru: 'It sounds like a train.', neden: 'Arkada yalnızca isim var. Duyu fiiliyle “gibi” {like}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'You look as if you need a holiday.', durum: 'İş çıkışı asansörde Kerem yüzüne baktı. Ne dedi?', secenekTr: true,
        secenek: ['Tatile ihtiyacın var gibi görünüyorsun.', ['Tatilden yeni dönmüş gibisin.', '{need a holiday}: tatile ihtiyacın var. Dönmek söz konusu değil.'], ['Tatile çıkarsan iyi görünürsün.', '{as if} koşul değil, “sanki, -mış gibi” demek.']],
        tr: 'Tatile ihtiyacın var gibi görünüyorsun.', neden: '{look as if} + cümle: yüzden okunan bir tahmin.', ipucu: ['{as if} iki kelime birlikte: “sanki”.', '{need}: neye ihtiyacın var?'] },
      { id: 'n2', tur: 'sec', durum: 'Fotoğrafta çocukluğun. Eşin albümü kapattı, güldü.', cumle: 'You look ___ your sister in this one!',
        secenek: ['like', ['as', 'Görünüş + isim: {look like}. {as} burada “olarak” derdi.'], ['as if', '{as if} cümle ister. Arkada isim var: {like}.']],
        tr: 'Bunda kız kardeşine benziyorsun!', neden: 'Arkada bir kişi var, sıfat değil. {look} ile isim arasına {like} girer: {look like your sister}.', ipucu: ['{your sister}: isim mi, cümle mi?', 'Benzemek için iki kelimelik fiil.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'look', fiil: 'look / happy', durum: 'Ece telefonu kapattı, sessizce zıplıyor.', cumle: 'You ___! What did they say?', cevap: ['look happy', 'look so happy', 'look very happy'],
        tani: { 'look like happy': 'Sıfatla köprü yok: {look happy}.', 'look happily': '{look} burada “görünmek”, sıfat ister: {look happy}.', 'are look happy': 'Tek fiil yeter: {look happy}.', 'look as happy': 'Sıfat doğrudan: {look happy}.' },
        tr: 'Mutlu görünüyorsun! Ne dediler?', neden: 'Arkada yalnızca sıfat var, köprü gerekmez: {look happy}.', ipucu: ['Sıfatla “gibi” gerekmez.', '“Görünmek” fiili + sıfat.'] },
      { id: 'n4', tur: 'diz', durum: 'Bulutlar karardı, rüzgâr çamaşırları savuruyor.', tr: 'Yağmur yağacak gibi görünüyor.', parca: ['It looks', 'as if', 'it’s going', 'to rain.'], sahte: ['as', 'rain it.'],
        neden: 'Arkada tam cümle var: {as if} + {it’s going to rain}.', ipucu: ['Arkada özne ve fiil var.', '{as} tek başına yetmez.'] },
      { id: 'n5', tur: 'sec', durum: 'Nora yeni aldığı peyniri uzattı. Koku odayı ele geçirdi.', cumle: 'It smells ___ old socks!',
        secenek: ['like', ['as', 'Duyu fiili + isim için {like}.'], ['as if', '{as if} cümle ister. {old socks} isim: {like}.']],
        tr: 'Eski çorap gibi kokuyor!', neden: 'Peynir çorap değil, onun gibi kokuyor. Arkada isim olunca {smell} yanına {like} ister.', ipucu: ['{old socks}: isim.', 'Duyu fiillerinin yanındaki “gibi”.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'as if / you / see', durum: 'Kardeşin mutfaktan bembeyaz döndü, ağzı açık.', cumle: 'You look ___ a ghost! What happened?', cevap: ['as if you have seen', 'like you have seen', 'as though you have seen', 'as if you saw', 'like you saw'],
        tani: { 'as if you see': 'Görme çoktan oldu, yüzünde izi var: {as if you’ve seen}.', 'as you have seen': '{if} düşmüş: {as if you’ve seen}.', 'like as if you have seen': '“Gibi” iki kere: {as if you’ve seen}.' },
        tr: 'Hayalet görmüş gibisin! Ne oldu?', neden: 'Hayalet görmedi, görmüş gibi duruyor. Arkada özneli bir cümle varsa benzetmeyi {as if} kurar.', ipucu: ['“Gör-müş gibi”: iz bugüne kalmış.', 'Köprü iki kelime, sonra özne ve {have}.'] },
      { id: 'n7', tur: 'sec', durum: 'Sam beş kilo pirinç taşıyarak merdivenden çıktı. Yüzü mosmor.', cumle: 'You sound ___ you’ve run a marathon!',
        secenek: ['as if', ['as', 'Arkada tam cümle var, {as} tek başına “sanki” demez: {as if}.'], ['as like', '{as} ile {like} yan yana gelmez: {as if}.']],
        tr: 'Maraton koşmuş gibi soluyorsun!', neden: 'Arkada özne ve fiil var, köprü iki kelime: {sound as if you’ve run}.', ipucu: ['{you’ve run}: özne ve fiil var.', '“Sanki” iki kelime.'] },
      { id: 'n8', tur: 'diz', durum: 'Deniz masajdan döndü, yüzünde aptal bir gülümseme.', tr: 'Kendimi yeni bir insan gibi hissediyorum.', parca: ['I feel', 'like', 'a new', 'person.'], sahte: ['as if', 'than'],
        neden: 'Arkada bir isim var: {a new person}. İsimle {like}, cümleyle {as if} gelir.', ipucu: ['{a new person}: isim.', '“Gibi” için hangi köprü?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'as if / he / be / king', durum: 'Kedin koltuğun ortasında, sen yerde oturuyorsun. Mama kabı gümüş.', diyalog: [['Mina', 'Why are you on the floor?'], ['Sen', 'He behaves ___ of the house!']], cevap: ['as if he were the king', 'as if he was the king', 'as though he were the king', 'like he was the king', 'as if he were king'],
        tani: { 'as if he is the king': 'Kral değil, sanki öyle: {were} ya da {was}.', 'as he were the king': '{if} düşmüş: {as if he were the king}.', 'like the king': 'Anlamı yakın. Cümleyle kur: {as if he were the king}.' },
        tr: 'Evin kralıymış gibi davranıyor!', neden: 'Gerçek değil: {as if} + {were / was}.', ipucu: ['“-ymış gibi”: gerçek değil. {be} hangi biçimde?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi yeni gelen adamı anlatıyor.', diyalog: [['Ali', 'He talks as if he knows her.'], ['Nora', 'He talks as if he knew her.']],
        secenek: ['Ali adamın kadını tanıyabileceğini düşünüyor, Nora tanımadığını biliyor.', ['Nora adamın kadını tanıyabileceğini düşünüyor, Ali tanımadığını biliyor.', '{knew}: “tanıyormuş gibi”, ama tanımıyor. Bunu söyleyen Nora.'], ['İkisi de adamın kadını eskiden tanıdığını söylüyor.', 'Nora’nın {knew} kelimesi geçmişi değil, gerçek olmayanı anlatıyor.']],
        tr: 'Ali: Onu tanıyor gibi konuşuyor. Nora: Onu tanıyormuş gibi konuşuyor.', neden: '{as if} + geçmiş, “sanki öyleymiş, ama değil” der.', ipucu: ['{knew} burada dünü mü anlatıyor, bir düşü mü?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'taste', fiil: 'taste / like', durum: 'Sam’in “kendi icadı” yeşil içecek. Bir yudum aldın, durdun.', diyalog: [['Sam', 'So? What do you think?'], ['Sen', 'It ___ a swimming pool.']], cevap: ['tastes like'],
        tani: { 'tastes as': 'Duyu fiili + isim: {tastes like}.', 'taste like': '{It} ile {-s}: {tastes like}.', 'is tasting like': 'Bu anlamda {-ing} almaz: {tastes like}.', 'tastes as if': 'Arkada isim var: {tastes like}.', tastes: '“Gibi” de gerekir: {tastes like}.' },
        tr: 'Tadı yüzme havuzu gibi.', neden: 'Arkada bir isim var, “gibi” burada {like}: {taste like a pool}.', ipucu: ['Tadı neye benziyor? Duyu fiili + “gibi”.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sana evinin fotoğraflarını gösteriyor. Her odadan garip bir hava yayılıyor. İkiniz birlikte tahmin edin: burada ne olmuş?', diyalog: [['Nora', 'Look at this room. Isn’t it strange?'], ['Sen', '...']],
        olcut: ['Bir {look} + sıfat.', 'Bir {look / sound / smell like} + isim.', 'İki {as if / like} + cümle.'], ornek: 'It looks as if somebody left in a hurry. The table looks sad. That lamp looks like a giraffe. It feels as if someone’s watching us from the photo. Is that a cup of tea? It looks like it’s still warm! It sounds crazy, but I think your cat lives there without you. Does the kitchen smell like fish?' },
      { id: 'o5', tur: 'sec', durum: 'Araba garajda homurdandı, sustu. Tamirci kaşını kaldırdı.', diyalog: [['Tamirci', 'What’s it doing?'], ['Mina', 'It sounds ___ it’s coughing.']],
        secenek: ['as though', ['like though', '{though} yanında {as}: {as though}. {like} tek başına olurdu.'], ['though', '{though} tek başına “yine de” der. “Sanki”: {as though}.']],
        tr: 'Öksürüyormuş gibi ses çıkarıyor.', neden: 'Araba öksürmez, öksürüyor gibi ses çıkarıyor. Arkada özneli bir cümle olduğu için {as though} gelir.', ipucu: ['{though} yanında hangi kelimeyle “sanki” olur?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'meet', fiil: 'as if / we / never / meet', durum: 'Eski sevgilin düğünde sana elini uzatıp adını söyledi. Dört yıl birlikteydiniz.', diyalog: [['Deniz', 'What did he do?'], ['Sen', 'He said hello ___ before!']], cevap: ['as if we had never met', 'as though we had never met', 'like we had never met'],
        tani: { 'as if we have never met': 'Hikâye geçmişte, üstelik gerçek değil: {had never met}.', 'as if we never met': 'Bir adım geriye: {had never met}.', 'as we had never met': '{if} düşmüş: {as if we had never met}.', 'as if we had never meet': '{had} yanında üçüncü biçim: {met}.' },
        tr: 'Daha önce hiç tanışmamışız gibi merhaba dedi!', neden: 'Gerçek olmayan geçmiş: {as if} + {had} + üçüncü biçim.', ipucu: ['Gerçek değil, hem de o andan önce: {had}.'] },
      { id: 'o7', tur: 'diz', durum: 'Kiracılar gürültücü. Tavana bakıyorsun.', tr: 'Yukarıda mobilya taşıyorlar gibi bir ses geliyor.', parca: ['It sounds', 'as if', 'they’re moving', 'furniture upstairs.'], sahte: ['as', 'like if'],
        neden: 'Arkada tam cümle: {as if}. {like if} diye bir köprü yok.', ipucu: ['{they’re moving}: cümle. Köprü iki kelime.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Eşyaların insanmış gibi davrandığı bir evde yaşıyorsun: buzdolabı küs, ütü âşık, halı uykusuz. Bir gününü anlat.',
        olcut: ['En az iki {as if} + geçmiş (gerçek değil).', 'En az iki {look / sound / feel} + sıfat ya da {like} + isim.', 'Bir {it looks as if ...}.'], ornek: 'My fridge sounds sad this week. He opens his door as if he had a broken heart. The iron keeps looking at my shirts as if they were letters. The carpet looks tired, because everyone walks on it. This morning the lamp smelled of roses. It looks as if she’s in love, too. I said good morning, and the kettle screamed like a baby. Only the chair feels normal. He acts as if he were a chair. I think he’s the strangest one.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Uzun süredir görmediğin bir arkadaşınla görüntülü konuşuyorsun. Yüzünden, evinden, sesinden tahminler yap.', kariyer: 'Yeni işine başlayan bir meslektaşına yazıyorsun. Söylenenlerden ve fotoğraflardan tahminler yap: nasıl gidiyor gibi?',
        olcut: ['Bir {You look / sound} + sıfat.', 'İki {as if} ya da {like} + cümle.', 'Bir {like} + isim.'], ornek: 'Hi Ali! The photos look great. Your new office looks like a hotel. You sound happier in your messages, too. It looks as if they gave you a real chair this time! It sounds like you’ve already made friends. In the last picture you’re laughing as if you were on holiday. Your old desk feels empty. Deniz sits there now, but she looks at it as if it were haunted.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Müzedeki bir tablo değişmiş: içindeki kişi yavaş yavaş yer değiştiriyor. Müze müdürüne ne gördüğünü anlat.',
        olcut: ['Bir {it looks as if}.', 'Bir {like} + isim.', 'Bir {as if} + gerçek olmayan.'], ornek: 'Sir, I don’t want to sound crazy, but the woman in room six has moved. Yesterday she was sitting. Today she looks as if she’s leaving. There’s a coat on her arm. Her eyes look tired, and the room behind her smells like coffee. Yes, I smelled the painting. She looks at the door as if someone had called her name. I think it was the man in room nine.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Reklamda {feels like silk}, dizide {You look like you’ve seen a ghost}, haberde {looks set to} geçer. Üç örnek bul ya da hatırla. Arkada sıfat mı, isim mi, cümle mi var?',
        olcut: ['Gerçek örnekler yakaladım.', 'Köprüyü ve arkasındakini gösterdim.', 'Kendi benzetmemi yazdım.'], ornek: 'An advert for a shirt says: Feels like silk. After “like” there’s a noun. In a series someone says: You look like you’ve seen a ghost. After “like” there’s a sentence. It’s spoken English. On my phone I read: Looks good! It’s only an adjective. My own one is: My room looks as if a small war had just ended.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'That cake looks ___! Can I have a piece?', secenek: ['delicious', ['like delicious', '{like} isimle gelir. Sıfat doğrudan: {looks delicious}.'], ['deliciously', 'Duyu fiilinden sonra sıfat: {delicious}.']], tr: 'O pasta nefis görünüyor! Bir dilim alabilir miyim?', neden: 'Arkada yalnızca sıfat var, köprü gerekmez: {looks delicious}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'as if / it / be', cumle: 'It’s June, but it’s ten degrees. It feels ___ winter!', cevap: ['as if it were', 'as if it was', 'like it was', 'as though it were'], tani: { 'as if it is': 'Kış değil, sanki öyle: {were / was}.', 'as it were': '{if} düşmüş: {as if it were}.', 'like if it were': '{like} ile {if} yan yana gelmez: {as if it were}.' }, tr: 'Haziran ama hava on derece. Kışmış gibi!', neden: 'Gerçek değil: {as if} + {were / was}.' },
      { id: 'h3', tur: 'sec', cumle: 'Nobody’s answering. It looks ___ they’ve gone out.', secenek: ['as if', ['as', '{as} tek başına yetmez. Arkada cümle var: {as if}.'], ['as like', '{as} ile {like} yan yana gelmez: {as if}.']], tr: 'Kimse cevap vermiyor. Dışarı çıkmışlar galiba.', neden: '{It looks as if} + cümle: “galiba, -mış gibi”.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'sound', fiil: 'sound / like / dream', cumle: 'A week by the sea? That ___!', cevap: ['sounds like a dream'], tani: { 'sounds a dream': 'İsimle {like} gerekir: {sounds like a dream}.', 'sounds as a dream': 'Duyu fiili + isim: {sounds like}.', 'sound like a dream': '{That} tekil: {sounds like a dream}.', 'sounds like dream': 'Tekil isim {a} ister: {a dream}.' }, tr: 'Deniz kenarında bir hafta mı? Rüya gibi!', neden: '{a dream} bir isim: {sound like a dream}. Sevinçli bir “evet”.' },
      { id: 'h5', tur: 'sec', cumle: 'She’s ninety, but she dances as if she ___ twenty.', secenek: ['were', ['is', 'Yirmi yaşında değil. Gerçek olmayan: {were} ya da {was}.'], ['be', '{as if} arkasında çekimli fiil gelir. Gerçek olmayan: {were}.']], tr: 'Doksan yaşında ama yirmisindeymiş gibi dans ediyor.', neden: '{as if} + {were}: “-miş gibi”, ama değil.' },
      { id: 'h6', tur: 'diz', tr: 'Bu şarkı 80’lerden kalma gibi.', parca: ['This song', 'sounds', 'like', 'something from the 80s.'], sahte: ['as if', 'as'], neden: '{something from the 80s} bir isim: {like}.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Sıfat: köprüsüz. İsim: {like}. Cümle: {as if / as though}.' };
      },
      function () {
        var o = R.sec(SANKI), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[7], fiil: o[1], tani: t, cumle: o[0] + '___' + o[5], cevap: o[2].slice(), tr: o[6], neden: 'Gerçek değil: {as if} + geçmiş biçim. Zaman değil, düş.' };
      },
      function () {
        var o = R.sec(LOOK);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Arkaya bak: sıfat, isim, cümle. Köprüyü o seçer.' };
      }
    ]
  });
})();
