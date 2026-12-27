/* Ünite 32: must, mustn't, needn't */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [sahne, fiil, devamı, yasak mı, sahne TR, sonuç TR] */
  var SAHNE = {
    gunluk: [['The baby is asleep. We', 'make', 'any noise', true, 'Bebek uyuyor.', 'Hiç gürültü yapmamalıyız.'], ['We have a lot of food. You', 'bring', 'anything', false, 'Bir sürü yiyeceğimiz var.', 'Bir şey getirmene gerek yok.'], ['It’s a surprise. You', 'tell', 'her', true, 'Bu bir sürpriz.', 'Ona sakın söyleme.'], ['The bus isn’t until ten. We', 'hurry', '', false, 'Otobüs onda.', 'Acele etmemize gerek yok.'], ['That plate is very hot. You', 'touch', 'it', true, 'O tabak çok sıcak.', 'Sakın dokunma.']],
    kariyer: [['This file is private. You', 'share', 'it', true, 'Bu dosya gizli.', 'Sakın paylaşma.'], ['I’ve already booked the room. You', 'call', 'them', false, 'Salonu çoktan ayırttım.', 'Onları aramana gerek yok.'], ['They’re recording in there. You', 'open', 'the door', true, 'İçeride kayıt yapıyorlar.', 'Kapıyı sakın açma.'], ['The report is only for me. You', 'print', 'it', false, 'Rapor yalnızca benim için.', 'Yazdırmana gerek yok.'], ['The client is very important. We', 'be', 'late', true, 'Müşteri çok önemli.', 'Geç kalmamalıyız.']]
  };
  /* Yaptın ama gerekmezmiş: [sahne, fiil, devamı, sahne TR, sonuç TR] */
  var BOSUNA = [['The cafe was empty. We', 'book', 'a table', 'Kafe bomboştu.', 'Masa ayırtmamıza gerek yokmuş.'], ['It was a warm night. I', 'take', 'a coat', 'Ilık bir geceydi.', 'Mont almama gerek yokmuş.'], ['There was food on the plane. You', 'make', 'sandwiches', 'Uçakta yemek vardı.', 'Sandviç yapmana gerek yokmuş.'], ['The exam was easy. She', 'worry', '', 'Sınav kolaydı.', 'Endişelenmesine gerek yokmuş.'], ['The shop was open until ten. We', 'run', '', 'Dükkân ona kadar açıktı.', 'Koşmamıza gerek yokmuş.']];
  function sahne() { return R.sec(SAHNE[T.ayar.oku('baglam')] || SAHNE.gunluk); }

  T.unite({
    no: 32,
    slogan: 'Sakın mı, gerek yok mu?',
    kesif: {
      tur: 'sinif',
      giris: 'Altı durum. Her birinde kendine sor: yaparsam **kötü bir şey olur mu**, yoksa yalnızca **boşuna mı** olur?',
      soru: 'Sakın mı, gerek yok mu?',
      etiketler: [['yasak', 'Sakın'], ['gereksiz', 'Gerek yok']],
      maddeler: [
        { f: 'wake the baby', tr: 'bebeği uyandırmak', k: 'yasak', cumle: 'You mustn’t wake the baby.', ipucu: 'Bebek uyanırsa ne olur?' },
        { f: 'wash the clean cups', tr: 'temiz fincanları yıkamak', k: 'gereksiz', cumle: 'You needn’t wash them. They’re clean.', ipucu: 'Yıkarsan kötü bir şey olur mu, yoksa boşuna mı uğraşırsın?' },
        { f: 'tell the secret', tr: 'sırrı söylemek', k: 'yasak', cumle: 'You mustn’t tell anyone.', ipucu: 'Söylersen biri incinir mi?' },
        { f: 'bring an umbrella', tr: 'şemsiye getirmek (hava açık)', k: 'gereksiz', cumle: 'You needn’t bring an umbrella.', ipucu: 'Getirsen de zararı yok. Yalnızca yük olur.' },
        { f: 'swim after dark here', tr: 'burada karanlıkta yüzmek', k: 'yasak', cumle: 'You mustn’t swim here at night.', ipucu: 'Tehlike var mı?' },
        { f: 'pay for the bread', tr: 'ekmek için ödemek (ücretsiz)', k: 'gereksiz', cumle: 'You needn’t pay for the bread.', ipucu: 'Ekmek zaten ikram.' }
      ],
      sonuc: '{mustn’t}: sakın yapma. {needn’t}: yapmana gerek yok, istersen yap. Türkçede ikisi de “-mene gerek yok, -memelisin” diye yakın durur, İngilizcede aralarında duvar var.'
    },
    ogren: {
      sezdir: 'Komşunun köpeğine bakıyorsun, buzdolabında bir not: {You mustn’t give him chocolate. You needn’t wash him.} Birincisini çiğnersen köpek hastalanır. İkincisini çiğnersen yalnızca ıslanırsın.',
      mantik: [
        '{must} “yapmalısın”, {mustn’t} “sakın yapma”. {needn’t} ise zorunluluğu kaldırır: “gerek yok”. {needn’t} yanında {to} yoktur; {don’t need to} yanında vardır: {You needn’t wait. / You don’t need to wait.}',
        'Boşuna yapılmış işe {needn’t have} + üçüncü biçim: {You needn’t have waited} “beklemene gerek yokmuş” (ama bekledin). {didn’t need to wait} ise yalnızca gerekmediğini söyler; bekleyip beklemediğin belli değildir.'
      ],
      kurulum: [
        ['Yapmalı', 'We must be quiet.', 'must + yalın fiil'],
        ['Sakın', 'You mustn’t be late.', 'must not = mustn’t'],
        ['Gerek yok', 'You needn’t come. / You don’t need to come.', 'needn’t’te to yok'],
        ['Boşuna olmuş', 'You needn’t have come.', 'geldin ama gerekmezmiş']
      ],
      kullanim: [
        { ad: 'mustn’t: sakın', ac: 'Sır, tehlike, kural, söz.', gunluk: [['We mustn’t forget the tickets.', 'Biletleri unutmamalıyız.']], kariyer: [['You mustn’t share this password with anyone.', 'Bu şifreyi kimseyle paylaşmamalısın.']] },
        { ad: 'needn’t: rahat ol', ac: 'Karşındakinin üstünden bir yük alırsın. {don’t have to} ve {don’t need to} ile aynı anlamda; konuşmada bu ikisi daha sık.', gunluk: [['You needn’t shout. I can hear you.', 'Bağırmana gerek yok. Seni duyuyorum.'], ['You don’t need to thank me.', 'Bana teşekkür etmene gerek yok.']], kariyer: [['You needn’t print it. I’ve got a copy.', 'Yazdırmana gerek yok. Bende bir kopya var.']] },
        { ad: 'needn’t have done: boşunaymış', ac: 'İş yapıldı, sonra gereksiz olduğu anlaşıldı.', gunluk: [['We needn’t have taken a taxi. The hotel was round the corner!', 'Taksiye binmemize gerek yokmuş. Otel hemen köşedeymiş!']], kariyer: [['I needn’t have worried about the interview.', 'Görüşme için endişelenmeme gerek yokmuş.']] },
        { ad: 'didn’t need to: gerekmiyordu', ac: 'Yapılıp yapılmadığını söylemez; bağlam söyler.', gunluk: [['I didn’t need to cook, so I read a book.', 'Yemek yapmam gerekmiyordu, ben de kitap okudum.']], kariyer: [['We didn’t need to sign anything.', 'Bir şey imzalamamız gerekmedi.']] }
      ],
      yazim: [
        ['mustn’t', 'Ortadaki t okunmaz: “masınt”. Yazıda durur.'],
        ['needn’t go / don’t need to go', 'Birinde to yok, ötekinde var.']
      ],
      tuzaklar: [
        { yanlis: 'You mustn’t bring food. We have a lot.', dogru: 'You needn’t bring food. We have a lot.', neden: '“Getirmemelisin” diye düşününce {mustn’t} gelir. Oysa yasak yok, yalnızca gerek yok.' },
        { yanlis: 'You needn’t to wait.', dogru: 'You needn’t wait.', neden: '{needn’t} de {must} gibi yalın fiil ister. {to} yalnızca {don’t need to} içinde vardır.' },
        { yanlis: 'You don’t need wait.', dogru: 'You don’t need to wait.', neden: 'Burada {need} sıradan bir fiil. Arkasına {to} ister.' },
        { yanlis: 'You didn’t need have cooked.', dogru: 'You needn’t have cooked.', neden: 'İki yapı karışmış. Boşuna yapılmış iş: {needn’t have} + üçüncü biçim.' },
        { yanlis: 'He mustn’t to know.', dogru: 'He mustn’t know.', neden: '{mustn’t} ile fiil arasında {to} olmaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'You mustn’t open this box.', durum: 'Arkadaşın sana bir kutu bırakıp bunu söylüyor. Kutuyu açabilir misin?', secenekTr: true,
        secenek: ['Hayır, açmamı istemiyor.', ['Evet, istersem açarım, ama gerek yok.', 'O zaman {You needn’t open it} derdi. {mustn’t} kapıyı kapatır.'], ['Evet, mutlaka açmalıyım.', 'O zaman {You must open it} derdi. Olumsuz eki kulağından kaçmış.']],
        tr: 'Bu kutuyu sakın açma.', neden: '{mustn’t}: sakın. {t} okunmaz, bu yüzden {n} sesine dikkat et.', ipucu: ['“masınt” duydun mu, “mast” mı?', '{mustn’t}: serbest mi, yasak mı?'] },
      { id: 'n2', tur: 'diz', durum: 'Sürpriz parti yarın. Kerem hiçbir şey bilmiyor.', tr: 'Kerem’e söylememelisin.', parca: ['You', 'mustn’t', 'tell', 'Kerem.'], sahte: ['needn’t'],
        neden: 'Söylersen sürpriz bozulur, yani bu bir “sakın”. Yasağı {mustn’t} söyler; {needn’t} yalnızca “gerek yok” olurdu.', ipucu: ['Söylersen kötü bir şey olur mu?', 'Sakın: hangi olumsuz?'] },
      { id: 'n3', tur: 'sec', durum: 'Arkadaşın telaşla hazırlanıyor, oysa daha iki saatiniz var.', cumle: 'We have plenty of time. You ___.',
        secenek: ['needn’t hurry', ['mustn’t hurry', '{mustn’t} “sakın acele etme” der. Vakit bol, yalnızca gerek yok.'], ['needn’t to hurry', '{needn’t} yanında {to} olmaz.']],
        tr: 'Bol bol vaktimiz var. Acele etmene gerek yok.', neden: 'Gerek yok: {needn’t} + yalın fiil. {don’t need to hurry} de olurdu.', ipucu: ['Acele etse bir zararı olur mu?', '{needn’t} yanında {to} var mıydı?'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'must / not / be', durum: 'Yarın sabah altıda uçağınız var. Kendine hatırlatıyorsun.', cumle: 'Our flight is at six. We ___ late!', cevap: ['mustn’t be', 'can’t be'],
        tani: { 'need not be': '“Geç kalmamıza gerek yok” anlam vermez. Geç kalmak tehlikeli: {mustn’t be}.', 'do not have to be': 'Bu “geç kalmak zorunda değiliz” der. Sakın geç kalmayalım: {mustn’t be}.' },
        tr: 'Uçağımız altıda. Geç kalmamalıyız!', neden: 'Geç kalırsanız uçak kaçar: {mustn’t be}.', ipucu: ['Geç kalırsanız ne olur?', '{late} sıfat, {be} ister.'] },
      { id: 'n5', tur: 'sec', durum: 'Sana kocaman bir tabak hazırlamışlar, sen zaten yemiştin. Ev sahibine sıcak bir dille söylüyorsun.', cumle: 'This looks wonderful, but you ___ all this!',
        secenek: ['needn’t have cooked', ['needn’t cooked', 'İş yapılmış bile. {needn’t} ile üçüncü biçim arasında {have} gerekir.'], ['mustn’t have cook', 'Yasak konuşulmuyor; ayrıca {have} yanında üçüncü biçim gelir.']],
        tr: 'Harika görünüyor ama bunca şeyi pişirmenize gerek yoktu!', neden: 'Pişirdi, ama gerekmezmiş: {needn’t have} + üçüncü biçim.', ipucu: ['Yemek yapıldı mı, yapılmadı mı?', '{have} yanında hangi biçim?'] },
      { id: 'n6', tur: 'diz', durum: 'Misafirin bulaşıklara el atıyor, makine var.', tr: 'Onları yıkamana gerek yok.', parca: ['You', 'don’t', 'need to', 'wash', 'them.'], sahte: ['need'],
        neden: '{don’t need} sıradan fiil gibi davranır ve {to} ister.', ipucu: ['{needn’t} yanında {to} yoktu. Burada {don’t} var.', '{don’t need} + {to} + yalın fiil.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'worry', fiil: 'need / not / worry', durum: 'Oğlunun ateşi düştü. Eşini telefonda rahatlatıyorsun.', cumle: 'He’s fine now. You ___.', cevap: ['needn’t worry', 'don’t need to worry', 'don’t have to worry'],
        tani: { 'must not worry': 'Bu “endişelenmen yasak” gibi sert duyulur. Rahatlatmak için {needn’t worry}.', 'need not to worry': '{needn’t} yanında {to} olmaz: {needn’t worry}.', 'do not need worry': '{don’t need} yanında {to} gerekir: {don’t need to worry}.' },
        tr: 'Şimdi iyi. Endişelenmene gerek yok.', neden: 'Yükü kaldırıyorsun: {needn’t worry} ya da {don’t need to worry}.', ipucu: ['İki yol var: biri {to} ister, öteki istemez.', '{needn’t} + yalın fiil.'] },
      { id: 'n8', tur: 'sec', durum: 'Kütüphanenin sessiz çalışma salonundasınız.', cumle: 'We ___ quiet in here. People are studying.',
        secenek: ['must be', ['must are', '{must} yanında {are} yalın hâline döner: {be}.'], ['needn’t be', 'Bu “sessiz olmamıza gerek yok” der. İnsanlar ders çalışıyor.']],
        tr: 'Burada sessiz olmalıyız. İnsanlar ders çalışıyor.', neden: 'Salonda ders çalışanlar var, sessizlik burada kural. Olumlu gereklilik {must} + yalın fiil: {must be}.', ipucu: ['İnsanlar ders çalışıyor: sessizlik gerekli mi?', '{must} + yalın {be}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'forget', fiil: 'must / not / forget', durum: 'Yarın annenin doğum günü. Ece’yle hediye konuşuyorsunuz.', diyalog: [['Ece', 'It’s Mum’s birthday tomorrow.'], ['Sen', 'I know! We ___ the flowers.']], cevap: ['mustn’t forget', 'can’t forget'],
        tani: { 'need not forget': '“Unutmamıza gerek yok” anlam vermez. Sakın unutmayalım: {mustn’t forget}.', 'do not have to forget': '“Unutmak zorunda değiliz” olur. Sakın: {mustn’t forget}.' },
        tr: 'Biliyorum! Çiçekleri unutmamalıyız.', neden: 'Unutmanın bedeli var: Anneniz üzülür. “Sakın unutmayalım” {mustn’t forget} ile söylenir.', ipucu: ['Unutmak bir seçenek mi, felaket mi?'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'come', fiil: 'need / not / come', durum: 'Sam arabayla gelip seni almak istiyor, ama durak kapının önünde.', diyalog: [['Sam', 'I’ll pick you up at six.'], ['Sen', 'Thanks, but you ___. The bus stops right here.']], cevap: ['needn’t come', 'don’t need to come', 'don’t have to come'],
        tani: { 'must not come': 'Bu “sakın gelme” der, Sam kırılabilir. Gerek yok: {needn’t come}.', 'need not to come': '{needn’t} yanında {to} olmaz: {needn’t come}.' },
        tr: 'Sağ ol ama gelmene gerek yok. Otobüs tam burada duruyor.', neden: 'Nazikçe yükü kaldırıyorsun: {needn’t come}.', ipucu: ['Gelmesi kötü olur mu, yalnızca gereksiz mi?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'İki arkadaş dün geceki yemeği anlatıyor.', diyalog: [['Kerem', 'I needn’t have booked a table. The place was empty.'], ['Mina', 'I didn’t need to book a table, so I just walked in.']],
        secenek: ['Kerem masa ayırtmış, Mina ayırtmamış.', ['İkisi de masa ayırtmamış.', '{needn’t have booked} işin yapıldığını, sonra gereksiz çıktığını söyler. Kerem ayırtmış.'], ['İkisi de masa ayırtmış.', 'Mina {so I just walked in} dedi: gerekmiyordu, o da ayırtmadı.']],
        tr: 'Kerem: Masa ayırtmama gerek yokmuş. Mina: Masa ayırtmam gerekmiyordu, girdim.', neden: '{needn’t have done}: yapıldı, boşunaymış. {didn’t need to}: gerekmiyordu, gerisini bağlam söyler.', ipucu: ['Hangisinde bir pişmanlık tonu var?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora hafta sonu senin evinde kalacak, sen yoksun. Ona mesaj yaz: neyi mutlaka yapmalı, neyi sakın yapmamalı, neye gerek yok?', diyalog: [['Nora', 'Thanks for the keys! Anything I should know?'], ['Sen', '...']],
        olcut: ['{must}, {mustn’t} ve {needn’t} ya da {don’t need to} üçü de geçti.', 'Yasak ile gereksizi karıştırmadım.', 'Mesajım sıcak bir cümleyle bitiyor.'], ornek: 'You must lock the balcony door at night. You mustn’t let the cat out. You needn’t water the plants because Ece does it. And you don’t need to bring towels. Enjoy the sea!' },
      { id: 'o5', tur: 'sec', durum: 'Mutfakta gaz kokusu var. Deniz çakmağına uzanıyor.', diyalog: [['Deniz', 'It’s dark in here. I’ll light a candle.'], ['Sen', 'Stop! You ___ that!']],
        secenek: ['mustn’t light', ['needn’t light', 'Bu “yakmana gerek yok” der. Gaz varken bu hafif kalır; tehlike var.'], ['mustn’t to light', '{mustn’t} yanında {to} olmaz.']],
        tr: 'Dur! Onu yakmamalısın!', neden: 'Gaz kokusu var, kibrit çakmak felaket olur. “Sakın” anlamını {mustn’t} verir, {needn’t} vermez.', ipucu: ['Yakarsa ne olur?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'bring', fiil: 'need / not / have / bring', durum: 'Kampta herkes çadır getirmiş, meğer kulübeler varmış.', diyalog: [['Ece', 'Look, there are cabins with beds!'], ['Sen', 'Oh no! We ___ our tents.']], cevap: ['needn’t have brought'],
        tani: { 'did not need to bring': 'Doğru bir cümle: gerekmiyordu. “Getirdik ama boşunaymış” duygusunu {needn’t have brought} verir.', 'need not bring': 'Çadırlar burada bile. Olmuş iş için {needn’t have brought}.' },
        tr: 'Eyvah! Çadırlarımızı getirmemize gerek yokmuş.', neden: 'Getirdiniz, boşunaymış: {needn’t have} + üçüncü biçim.', ipucu: ['Çadırlar yanınızda. {bring, brought, ...}'] },
      { id: 'o7', tur: 'diz', durum: 'Müşteriyle konuşmadan önce ekibe son uyarı.', tr: 'Fiyattan söz etmemeliyiz.', parca: ['We', 'mustn’t', 'talk', 'about', 'the price.'], sahte: ['to talk'],
        neden: 'Sakıncalı bir konu: {mustn’t} + yalın fiil.', ipucu: ['{mustn’t} ile fiil arasına {to} girer mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Çocukluğundan, okuldan ya da işinden altı kural düşün: ikisi “mutlaka”, ikisi “sakın”, ikisi “gerek yok”. Sonra hangisini en çok çiğnediğini söyle.',
        olcut: ['Üç küme de var ve doğru yapıda.', '{needn’t} yanında {to} yok, {don’t need to} yanında var.', 'Kuralı çiğneyince ne olduğunu anlattım.'], ornek: 'We must be on time. We must listen to each other. We mustn’t eat in the studio. We mustn’t touch the red button. We needn’t wear a tie. We don’t need to ask before a break. I once touched the red button, and all the lights went out!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşın ilk kez uçağa binecek ve fazla hazırlanmış: üç bavul, yastık, sandviçler, su. Ona neyin yasak, neyin gereksiz, neyin şart olduğunu anlat.', kariyer: 'Yeni bir iş arkadaşı ilk müşteri toplantısına fazla hazırlanmış: elli sayfa çıktı, takım elbise, hediye. Ona neyin sakıncalı, neyin gereksiz, neyin şart olduğunu anlat.',
        olcut: ['Yasak {mustn’t}, gereksiz {needn’t / don’t need to}.', 'Şart olan {must} ya da {have to}.', 'Sözlerim onu rahatlatıyor.'], ornek: 'Relax! You needn’t print fifty pages. You don’t need to wear a suit because they’re very relaxed. You mustn’t give them a present. It’s against the rules. But you must know their names. Read this page tonight, and you’ll be fine.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Boşuna yaptığın üç şeyi anlat: fazla para, fazla telaş, fazla eşya. Her birinde neden gerekmediğini nasıl anladın?',
        olcut: ['{needn’t have} + üçüncü biçim en az iki kez.', 'Nedenini past simple ile söyledim.', 'Üçüncü biçimlerimi kontrol ettim.'], ornek: 'I needn’t have bought a new camera. My phone takes better photos! I needn’t have worried about my exam. It was easy. We needn’t have packed so many clothes. We wore the same shirts every day.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tabelalarda {must not} ve {no need to} ara: {You must not enter}, {No need to call}. İki örnek bul, konuşma diline çevir. Sonra kendi kapına asacağın iki satırlık bir not yaz.',
        olcut: ['İki gerçek örnek buldum.', 'Konuşma diline {mustn’t} ve {don’t need to} ile çevirdim.', 'Kendi notumda bir yasak, bir serbestlik var.'], ornek: 'You must not enter: You mustn’t go in there. No need to call: You don’t need to call. My door: You must knock. You don’t need to take your shoes off.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'These pills are dangerous. Children ___ them.', secenek: ['mustn’t touch', ['needn’t touch', 'Bu “dokunmalarına gerek yok” der. Tehlike varsa {mustn’t}.'], ['mustn’t to touch', '{mustn’t} yanında {to} olmaz.'], ['mustn’t touching', '{mustn’t} yanında fiil yalın kalır.']], tr: 'Bu haplar tehlikeli. Çocuklar onlara dokunmamalı.', neden: 'Tehlike: {mustn’t} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'wait', fiil: 'need / not / wait', cumle: 'I’ll be another hour. You ___ for me.', cevap: ['needn’t wait', 'don’t need to wait', 'don’t have to wait'], tani: { 'need not to wait': '{needn’t} yanında {to} olmaz.', 'must not wait': 'Bu “sakın bekleme” der. Serbest bırakıyorsun: {needn’t wait}.' }, tr: 'Bir saat daha işim var. Beni beklemene gerek yok.', neden: 'Gerek yok, istersen beklersin: {needn’t wait}.' },
      { id: 'h3', tur: 'sec', cumle: 'You ___ me a present, but I love it!', secenek: ['needn’t have bought', ['needn’t have buy', '{have} yanında üçüncü biçim gelir: {bought}.'], ['needn’t bought', '{needn’t} ile üçüncü biçim arasında {have} gerekir.'], ['mustn’t bought', 'Yasak yok; yapı da eksik.']], tr: 'Bana hediye almana gerek yoktu ama bayıldım!', neden: 'Aldı bile: {needn’t have bought}. Hediye alınca çok söylenen bir söz.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'tell', fiil: 'must / not / tell', cumle: 'Please keep this between us. You ___ anyone.', cevap: ['mustn’t tell', 'can’t tell'], tani: { 'need not tell': 'Bu “söylemene gerek yok” der. Sır saklanacak: {mustn’t tell}.', 'do not have to tell': 'Bu serbest bırakır. Sır saklanacak: {mustn’t tell}.' }, tr: 'Lütfen bu aramızda kalsın. Kimseye söylememelisin.', neden: 'Sır: {mustn’t tell}.' },
      { id: 'h5', tur: 'sec', cumle: 'The museum is free, so you ___ a ticket.', secenek: ['don’t need to buy', ['don’t need buy', '{don’t need} yanında {to} gerekir.'], ['needn’t to buy', '{needn’t} yanında {to} olmaz.'], ['mustn’t buy', 'Bilet almak yasak değil, yalnızca gereksiz.']], tr: 'Müze ücretsiz, bilet almana gerek yok.', neden: 'Gerek yok: {don’t need to buy} ya da {needn’t buy}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu kadar erken gelmemize gerek yokmuş.', parca: ['We', 'needn’t', 'have', 'come', 'so early.'], sahte: ['came'], neden: 'Geldiniz, boşunaymış: {needn’t have} + {come} (üçüncü biçim).' }
    ],

    uret: [
      function () {
        var s = sahne(), m = s[3], c = s[1] + (s[2] ? ' ' + s[2] : '');
        return { tur: 'sec', cumle: s[0] + ' ___.',
          secenek: [(m ? 'mustn’t ' : 'needn’t ') + c, [(m ? 'needn’t ' : 'mustn’t ') + c, m ? 'Bu “gerek yok” der. Sahnede bir sakınca var: {mustn’t}.' : 'Bu “sakın” der. Sahnede sakınca yok, yalnızca gerek yok: {needn’t}.'], [(m ? 'mustn’t to ' : 'needn’t to ') + c, '{' + (m ? 'mustn’t' : 'needn’t') + '} yanında {to} olmaz.']],
          tr: s[4] + ' ' + s[5], neden: m ? 'Yaparsan kötü bir şey olur: {mustn’t}.' : 'Yapmasan da olur: {needn’t} ({don’t need to}).' };
      },
      function () {
        var s = sahne(), m = s[3], t = {};
        t[(m ? 'need not ' : 'must not ') + s[1]] = m ? 'Bu “gerek yok” der. Sahnede bir sakınca var: {mustn’t ' + s[1] + '}.' : 'Bu “sakın” der. Sahnede yalnızca gerek yok: {needn’t ' + s[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: s[1], fiil: 'mustn’t ya da needn’t / ' + s[1], tani: t, cumle: s[0] + ' ___' + (s[2] ? ' ' + s[2] : '') + '.', cevap: m ? ['mustn’t ' + s[1], 'can’t ' + s[1]] : ['needn’t ' + s[1], 'don’t need to ' + s[1], 'don’t have to ' + s[1]], tr: s[4] + ' ' + s[5], neden: m ? 'Sakıncası var: {mustn’t} + yalın fiil.' : 'Gerek yok: {needn’t} + yalın fiil.' };
      },
      function () {
        var b = R.sec(BOSUNA), v3 = T.dil.v3(b[1]);
        return { tur: 'yaz', zaman: 'kalip', kok: b[1], fiil: 'need / not / have / ' + b[1], cumle: b[0] + ' ___' + (b[2] ? ' ' + b[2] : '') + '.', cevap: ['needn’t have ' + v3], tr: b[3] + ' ' + b[4], kural: 'İş yapılmış, boşunaymış: {needn’t have} + üçüncü biçim.', neden: 'Yapıldı ama gerekmezmiş: {needn’t have} + {' + v3 + '}.' };
      }
    ]
  });
})();
