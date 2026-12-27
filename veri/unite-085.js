/* Ünite 85: some ve any (some, any; somebody, anything; any = hangisi olursa) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, some/any, isim, TR, neden] */
  var OL = {
    gunluk: [['We need ', 'some', 'tomatoes', '', 'Bize biraz domates lazım.', 'Olumlu cümle, birkaç tane'], ['There isn’t ', 'any', 'bread', '. The birds ate it', 'Hiç ekmek yok. Kuşlar yedi.', 'Olumsuz cümle'], ['I’ve bought you ', 'some', 'socks', '', 'Sana çorap aldım.', 'Olumlu cümle, birkaç tane'], ['She never drinks ', 'any', 'water', '', 'Hiç su içmez.', '{never} cümleyi olumsuz yapar'], ['They left without ', 'any', 'money', '', 'Yanlarına hiç para almadan çıktılar.', '{without} olumsuz bir anlam taşır']],
    kariyer: [['I’ve got ', 'some', 'questions', '', 'Birkaç sorum var.', 'Olumlu cümle, birkaç tane'], ['We haven’t had ', 'any', 'customers', ' today', 'Bugün hiç müşterimiz olmadı.', 'Olumsuz cümle'], ['There’s hardly ', 'any', 'paper', ' in the printer', 'Yazıcıda neredeyse hiç kâğıt yok.', '{hardly} “neredeyse hiç” demek'], ['He finished the job without ', 'any', 'help', '', 'İşi hiç yardım almadan bitirdi.', '{without} olumsuz bir anlam taşır'], ['She gave me ', 'some', 'good ideas', '', 'Bana birkaç iyi fikir verdi.', 'Olumlu cümle, birkaç tane']]
  };
  /* [cümle başı, doğru, kök, tani, devam, TR] birleşikler */
  var BIRI = [['I’m not hungry. I don’t want ', 'anything', 'thing', { something: 'Olumsuz cümle: {anything}.', nothing: '{don’t} zaten olumsuz. İkinci olumsuz fazla: {anything}.' }, ' to eat.', 'Aç değilim. Hiçbir şey yemek istemiyorum.', 'not ... any- + thing'], ['Shh! There’s ', 'somebody', 'body', { anybody: 'Olumlu cümle: {somebody}.', nobody: 'Kimse yoksa neden susalım? {somebody}.', something: 'Bir kişi: {somebody}.' }, ' behind that door.', 'Şşş! O kapının arkasında biri var.', '? + body'], ['It’s so dark that I can’t see ', 'anything', 'thing', { nothing: '{can’t} zaten olumsuz: {anything}.', something: 'Olumsuz cümle: {anything}.' }, '.', 'O kadar karanlık ki hiçbir şey göremiyorum.', '? + thing'], ['She said ', 'something', 'thing', { anything: 'Olumlu cümle: {something}.', nothing: 'Bir şey söyledi, sen duyamadın: {something}.' }, ', but the music was too loud.', 'Bir şey söyledi ama müzik çok yüksekti.', '? + thing'], ['I called twice, but there wasn’t ', 'anybody', 'body', { somebody: 'Olumsuz cümle: {anybody}.', nobody: '{wasn’t} zaten olumsuz: {anybody}.' }, ' at home.', 'İki kez aradım ama evde kimse yoktu.', '? + body']];
  /* [cümle başı, isim, devam, TR] any = hangisi olursa */
  var HANGI = [['You can take ', 'bus', ' from here. They all go to the centre', 'Buradan hangi otobüse binersen bin. Hepsi merkeze gider.'], ['Come ', 'day', ' you like. I’m always at home', 'İstediğin gün gel. Hep evdeyim.'], ['Choose ', 'card', '. I won’t look', 'Bir kart seç, hangisi olursa. Bakmayacağım.'], ['', 'child', ' can play this game. It’s so easy', 'Bu oyunu her çocuk oynayabilir. Çok kolay.'], ['Call me at ', 'time', '. I don’t sleep much', 'Beni ne zaman istersen ara. Pek uyumam.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function buyuk(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  T.unite({
    no: 85,
    slogan: 'Biraz mı, hiç mi, hangisi olursa mı?',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı kelimeler, üç hava: **var**, **yok**, **hangisi olursa**. Havayı değiştir, {some} ile {any} nasıl yer değiştiriyor?',
      gruplar: [['Ne?', ['ekmek', 'kişi', 'şey', 'yer']], ['Hava', ['var', 'yok', 'hangisi olursa']]],
      kur: function (s) {
        return [
          [{ parca: ['We’ve got ', ['some', 'p-s'], ' bread.'], tr: 'Biraz ekmeğimiz var.' }, { parca: ['We haven’t got ', ['any', 'p-ing'], ' bread.'], tr: 'Hiç ekmeğimiz yok.' }, { parca: [['Any', 'p-be'], ' bread is fine.'], tr: 'Hangi ekmek olursa olur.' }],
          [{ parca: [['Somebody', 'p-s'], ' called.'], tr: 'Biri aradı.' }, { parca: ['I don’t know ', ['anybody', 'p-ing'], ' here.'], tr: 'Burada kimseyi tanımıyorum.' }, { parca: [['Anybody', 'p-be'], ' can do it.'], tr: 'Bunu herkes yapabilir. (Kim olsa.)' }],
          [{ parca: ['I’ve got ', ['something', 'p-s'], ' for you.'], tr: 'Sana bir şeyim var.' }, { parca: ['I didn’t say ', ['anything', 'p-ing'], '.'], tr: 'Hiçbir şey söylemedim.' }, { parca: ['He eats ', ['anything', 'p-be'], '.'], tr: 'Ne olsa yer.' }],
          [{ parca: ['It’s ', ['somewhere', 'p-s'], ' in the car.'], tr: 'Arabada bir yerlerde.' }, { parca: ['I can’t find it ', ['anywhere', 'p-ing'], '.'], tr: 'Hiçbir yerde bulamıyorum.' }, { parca: ['Sit ', ['anywhere', 'p-be'], ' you like.'], tr: 'İstediğin yere otur.' }]
        ][s[0]][s[1]];
      },
      sonuc: '**Var**: {some, somebody}. **Yok**: {not ... any, anybody}. **Hangisi olursa olsun**: yine {any}, ama bu kez olumlu cümlede ve sesli söylenir.'
    },
    ogren: {
      sezdir: 'Garson soruyor: {Would you like some tea?} “Hayır” deme olasılığın var ama o bardağı şimdiden eline vermiş gibi soruyor. {Do you have any allergies?} derken ise cevabı bilmiyor. Aynı soru işareti, iki ayrı beklenti. {some} gülümser, {any} kaşını kaldırır.',
      mantik: [
        '{some} olumlu cümlede “biraz, birkaç”: {I’ve got some news.} {any} olumsuzda “hiç”: {I haven’t got any news.} Olumsuz anlam taşıyan {never, without, hardly} de {any} ister. Soruda çoğunlukla {any}; ama ikram ederken, rica ederken {some}: {Can I have some water?}',
        '{any} olumlu cümlede “hangisi olursa”: {Take any seat.} {if} yanında da {any} gelir: {If you have any questions, ask me.} {somebody, anything, somewhere} aynı kurala uyar. {somebody} ve {anybody} tekil fiil alır ama zamiri {they}: {Somebody’s left their bag.} İki olumsuz yan yana gelmez: {I didn’t see anybody}.'
      ],
      kurulum: [
        ['Olumlu', 'I bought some milk.', 'some + isim'],
        ['Olumsuz', 'I didn’t buy any milk.', 'not / never / without + any'],
        ['Soru', 'Is there any milk?', 'any: cevabı bilmiyorum'],
        ['İkram, rica', 'Would you like some milk?', 'some: evet bekliyorum'],
        ['Hangisi olursa', 'Any milk is OK.', 'any + isim, olumlu cümle']
      ],
      kullanim: [
        { ad: 'some: biraz, birkaç', ac: 'Var ve az çok biliyorsun.', gunluk: [['There’s some soup in the pot.', 'Tencerede biraz çorba var.']], kariyer: [['I need some time to think.', 'Düşünmek için biraz zaman lazım.']] },
        { ad: 'any: hiç', ac: '{not, never, without, hardly} ile.', gunluk: [['I can’t find any clean socks.', 'Hiç temiz çorap bulamıyorum.'], ['He went out without saying anything.', 'Hiçbir şey demeden çıktı.']], kariyer: [['We’ve hardly had any problems.', 'Neredeyse hiç sorun yaşamadık.']] },
        { ad: 'Soruda some', ac: 'İkram ederken ya da rica ederken “evet” beklersin; soru olsa da {some} kalır.', gunluk: [['Do you want some cake?', 'Pasta ister misin?']], kariyer: [['Could you give me some advice?', 'Bana biraz akıl verebilir misin?']] },
        { ad: 'any: hangisi olursa', ac: 'Seçim serbest, olumlu cümle.', gunluk: [['You can come any time.', 'Ne zaman istersen gel.']], kariyer: [['Any shop on this street sells it.', 'Bu sokaktaki hangi dükkâna gitsen satıyor.']] },
        { ad: 'somebody ... they', ac: 'Kişi belli değilse {they, their}.', gunluk: [['Somebody’s forgotten their umbrella.', 'Biri şemsiyesini unutmuş.']], kariyer: [['If anybody calls, tell them I’m out.', 'Arayan olursa dışarıda olduğumu söyle.']] }
      ],
      yazim: [
        ['some', 'Miktar derken zayıf: “sım”. Birleşikte vurgu başta: SOMEbody.'],
        ['anybody / anyone', 'İkisi aynı anlamda. somebody = someone, anybody = anyone.']
      ],
      tuzaklar: [
        { yanlis: 'I didn’t see nobody.', dogru: 'I didn’t see anybody.', neden: 'Türkçede “kimseyi görmedim” iki olumsuzla kurulur. İngilizcede biri yeter: {didn’t ... anybody}.' },
        { yanlis: 'I don’t have some money.', dogru: 'I don’t have any money.', neden: '“Biraz” kelimesi aklında kalmış. Cümle olumsuzsa {some} yerini {any} alır.' },
        { yanlis: 'Do you want any tea?', dogru: 'Do you want some tea?', neden: 'Kurala bakılırsa soru, yani {any}. Ama ikram ediyorsun, “evet” bekliyorsun: {some} daha sıcak.' },
        { yanlis: 'She went out without some money.', dogru: 'She went out without any money.', neden: 'Cümlede {not} yok, ama {without} olumsuz anlamı taşıyor.' },
        { yanlis: 'Somebody have called you.', dogru: 'Somebody has called you.', neden: 'Kim olduğu belli değil ama tek kişi gibi çekilir: {somebody has}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'You can sit anywhere you like.', durum: 'Salon bomboş. Görevli eliyle koltukları gösterdi. Ne dedi?', secenekTr: true,
        secenek: ['İstediğin yere oturabilirsin.', ['Hiçbir yere oturamazsın.', '{You can}: olumlu. {anywhere} burada “neresi olursa”.'], ['Şu yere oturmalısın.', 'Tek bir yer göstermiyor: {anywhere you like}.']],
        tr: 'İstediğiniz yere oturabilirsiniz.', neden: 'Olumlu cümlede {any-}: hangisi, neresi olursa.', ipucu: ['{can} mı duydun, {can’t} mi?', 'Salon boş. Seçim kimin?'] },
      { id: 'n2', tur: 'sec', durum: 'Kahvaltı masası. Kavanoz boş, Ali kaşığı yalıyor.', cumle: 'Sorry, there isn’t ___ honey left.',
        secenek: ['any', ['some', '{isn’t} cümleyi olumsuz yapıyor, “hiç” için {any} gelir.'], ['no', '{isn’t} zaten olumsuz, ikincisi fazla: {any}.']],
        tr: 'Kusura bakma, hiç bal kalmadı.', neden: '{isn’t} olumsuzluğu taşır, {any} ona “hiç” anlamını ekler.', ipucu: ['{isn’t}: cümle olumlu mu, olumsuz mu?', '“Hiç” anlamına gelen kelime.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'body', fiil: '? + body', durum: 'Kapı zili çaldı, Mina banyoda, sen telefondasın.', cumle: 'Mina! There’s ___ at the door!', cevap: ['somebody', 'someone'],
        tani: { anybody: 'Olumlu cümle, biri var: {somebody}.', nobody: 'Zil çaldı, biri olmalı: {somebody}.', 'some body': 'Tek kelime: {somebody}.', something: 'Bir kişi: {somebody}.', anyone: 'Olumlu cümle, biri var: {someone}.' },
        tr: 'Mina! Kapıda biri var!', neden: 'Olumlu cümlede kim olduğu bilinmeyen “biri”: {somebody} ya da {someone}.', ipucu: ['Biri var mı, yok mu? Zil çaldı.', '{some} mı, {any} mi?'] },
      { id: 'n4', tur: 'diz', durum: 'Deniz eve yeni döndü. Sen “Partide kimler vardı?” diye sordun.', tr: 'Kimseyi tanımıyordum.', parca: ['I', 'didn’t', 'know', 'anybody.'], sahte: ['nobody.', 'knew'],
        neden: 'İngilizcede tek olumsuz yeter: {didn’t ... anybody}.', ipucu: ['Türkçede iki olumsuz var, İngilizcede kaç tane?', '{didn’t} arkasında yalın fiil.'] },
      { id: 'n5', tur: 'sec', durum: 'Misafir kapıdan girer girmez çaydanlığı eline aldın.', cumle: 'Would you like ___ tea? I’ve just made it.',
        secenek: ['some', ['a few', '{tea} burada sayılmaz: {some tea}.'], ['many', '{tea} sayılmaz, {many} çoğul ister: {some tea}.']],
        tr: 'Çay ister misin? Yeni demledim.', neden: 'İkramda soru bile olsa {some}: “evet” bekliyorsun.', ipucu: ['İkram ediyorsun, cevabı neredeyse biliyorsun.', 'Çay sayılır mı?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'any', fiil: 'without / ? / help', durum: 'Beş yaşındaki kuzenin ayakkabı bağını kendi bağladı, yüzü ışıl ışıl.', cumle: 'Look! He’s done it ___!', cevap: ['without any help', 'without anybody’s help'],
        tani: { 'without some help': '{without} olumsuz bir anlam taşır: {without any help}.', 'without no help': 'Tek olumsuz yeter: {without any help}.', 'without help': 'Olur. “Hiç” vurgusuyla: {without any help}.', 'with any help': '“Yardımsız”: {without any help}.' },
        tr: 'Bak! Hiç yardım almadan yaptı!', neden: '{without} zaten “-siz” diyor, olumsuzluk onda. Yanına {no} değil {any} gelir.', ipucu: ['{without} cümleyi olumlu mu bırakır?', '“Hiç yardım olmadan”.'] },
      { id: 'n7', tur: 'sec', durum: 'Sihirbaz desteyi yelpaze gibi açtı. Bütün salon sustu.', cumle: 'Take ___ card. It doesn’t matter which one.',
        secenek: ['any', ['some', 'Sihirbaz seçimi sana bırakıyor. Hangisi olursa: {any card}.'], ['many', '{card} tekil, {many} çoğul ister: {any card}.']],
        tr: 'Bir kart çek, hangisi olursa. Fark etmez.', neden: 'Olumlu cümlede {any} + tekil: “hangisi olursa”.', ipucu: ['{It doesn’t matter} sana ne söylüyor?', 'Belirli bir kart mı istiyor?'] },
      { id: 'n8', tur: 'diz', durum: 'Çantan sırtında, öksürük geçmiyor. Kerem eczaneyi gösterdi.', tr: 'Biraz ilaç alıp eve gitmem lazım.', parca: ['I need', 'to buy', 'some medicine', 'and', 'go home.'], sahte: ['any medicine', 'buying'],
        neden: 'Cümle olumlu, miktar belirsiz: “biraz, birkaç” için {some medicine}.', ipucu: ['Cümlede olumsuz bir kelime var mı?', '{need} arkasında {to} + fiil.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'thing', fiil: 'say / ? + thing', durum: 'Annen kaşlarını çattı, vazo yerde. Sen kapıdasın, kardeşin koltuğun arkasında.', diyalog: [['Kardeşin', 'Did you tell her about the vase?'], ['Sen', 'No, I didn’t ___! She has eyes, you know.']], cevap: ['say anything'],
        tani: { 'say nothing': '{didn’t} zaten olumsuz: {say anything}.', 'say something': 'Olumsuz cümle: {say anything}.', 'said anything': '{didn’t} arkasında yalın fiil: {say anything}.', 'tell anything': '{tell} kime olduğunu ister: {tell her anything}. Burada {say anything}.' },
        tr: 'Yok, hiçbir şey söylemedim! Kadının gözü var, biliyorsun.', neden: 'Olumsuzluğu {didn’t} taşıdı. İkinci bir olumsuz kelime gerekmez, {nothing} yerine {anything} gelir.', ipucu: ['“Hiçbir şey”: cümlede olumsuz zaten var.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş müzik zevkini konuşuyor.', diyalog: [['Nora', 'I like some music.'], ['Sam', 'I like any music.']],
        secenek: ['Sam ne çalsan dinler, Nora yalnızca bazılarını sever.', ['Nora ne çalsan dinler, Sam yalnızca bazılarını sever.', '{any}: hangisi olursa. Bunu söyleyen Sam.'], ['İkisi de müzik sevmez.', 'İki cümle de olumlu: {I like}.']],
        tr: 'Nora: Bazı müzikleri severim. Sam: Hangi müzik olursa severim.', neden: 'Olumlu cümlede {some} bazıları, {any} hangisi olursa.', ipucu: ['Hangisi seçiyor, hangisi her şeye razı?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'where', fiil: '? + where', durum: 'Ece’nin çantası boşaltılmış, halının üstü eşya dolu.', diyalog: [['Sam', 'What are you looking for?'], ['Ece', 'My keys! I’ve looked everywhere, and I can’t find them ___.']], cevap: ['anywhere'],
        tani: { nowhere: '{can’t} zaten olumsuz: {anywhere}.', somewhere: 'Olumsuz cümle: {anywhere}.', everywhere: 'O az önce söylendi. “Hiçbir yerde”: {anywhere}.', 'any where': 'Tek kelime: {anywhere}.' },
        tr: 'Anahtarlarımı! Her yere baktım, hiçbir yerde bulamıyorum.', neden: '{can’t} olumsuzluğu taşıyor, “hiçbir yerde” için {anywhere} yeter.', ipucu: ['{can’t} var. {some} mı, {any} mi?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora bu akşam sana yemek yapacak, telefonda dolabını soruyor. Neler var, neler yok, ne getirsin, ne olsa yersin?', diyalog: [['Nora', 'What have you got in the fridge?'], ['Sen', '...']],
        olcut: ['En az iki {some}, olumlu cümlede.', 'En az iki {not ... any}.', 'Bir “hangisi olursa” {any} ya da {anything}.'], ornek: 'I’ve got some eggs and some very old cheese. There isn’t any butter, and I haven’t got any vegetables. Could you bring some onions? Any colour is fine. I’ll eat anything except mushrooms. Oh, and if you see any chocolate on the way, you know what to do!' },
      { id: 'o5', tur: 'sec', durum: 'Kütüphane kapanıyor. Masada tek bir eldiven kalmış.', diyalog: [['Görevli', 'Somebody’s left ___ glove here.'], ['Mina', 'It’s mine! Thank you!']],
        secenek: ['their', ['they', 'Eldivenin sahibini söylüyorsun, iyelik gerekir: {their glove}.'], ['theirs', 'Arkasında {glove} var. {theirs} tek başına durur: {their glove}.']],
        tr: 'Biri burada eldivenini unutmuş.', neden: 'Kim olduğu belli değilse {somebody ... their}.', ipucu: ['Kadın mı, erkek mi belli değil. Hangi iyelik?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'question', fiil: 'any / question', durum: 'Kurs bitti, öğretmen kapıda, montunu giyiyor.', diyalog: [['Öğretmen', 'If you have ___, send me a message.'], ['Kerem', 'Just one. When’s the next holiday?']], cevap: ['any questions', 'any more questions', 'any other questions'],
        tani: { 'any question': 'Kaç tane olacağı belli değil, çoğul: {any questions}.', 'some questions': 'Olabilir. {if} ile soru olup olmadığını bilmiyorsan {any questions}.', 'questions any': '{any} isimden önce: {any questions}.' },
        tr: 'Sorunuz olursa bana mesaj atın.', neden: '{if} ile “varsa, olursa” derken var mı bilmiyorsun: {any}.', ipucu: ['{If}: soru var mı bilmiyor. Kaç soru olabilir?'] },
      { id: 'o7', tur: 'diz', durum: 'Otobüs yok, hava kararıyor. Sam telefonun şarjına bakıyor.', tr: 'Neredeyse hiç şarjım kalmadı.', parca: ['I’ve got', 'hardly', 'any', 'battery', 'left.'], sahte: ['some', 'haven’t'],
        neden: '{hardly any}: neredeyse hiç. {hardly} olumsuz sayılır.', ipucu: ['{hardly} “neredeyse hiç” demek. Eşi hangisi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dedektifsin ve olay yerindesin: müzeden bir şey çalınmış ama kimse bir şey görmemiş. Tanıklarla konuş, ipuçlarını topla.',
        olcut: ['En az üç birleşik: {somebody, anything, somewhere, nobody}.', '{not ... any} çift olumsuz olmadan.', 'Bir “hangisi olursa” {any}.'], ornek: 'Somebody has stolen the king’s spoon. I asked the guard, but he hadn’t seen anything. He was watching a football match. There weren’t any broken windows. There was some rice on the floor, and there was some more on the stairs. Anybody can buy rice, so it wasn’t easy. I followed it to the kitchen. The cook didn’t say anything. He was eating soup with a very old spoon. “I couldn’t find any others,” he said.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Hasta bir komşuna mesaj yaz: bir şeye ihtiyacı var mı, evde neler var, ne zaman arayabilir?', kariyer: 'Yeni bir müşteriye e-posta yaz: soruları varsa ne yapsın, elinizde neler var, neler kalmadı, ne zaman gelebilir?',
        olcut: ['İkram ya da ricada {some}.', '{if you need / have any ...}.', '{any time, any day} gibi bir “hangisi olursa”.'], ornek: 'Hi Mrs Kaya! How are you feeling today? I’ve made some soup, and I can bring you some. Do you need anything from the shop? I’m going at four. If you have any pain, please call the doctor. Don’t carry anything heavy. You can ring me any time, even at night. There’s always somebody at home here.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Dünyanın en kötü otelinin yorumlarını yazıyorsun. Neler yoktu, neler fazlaydı, kim ne dedi?',
        olcut: ['En az üç {not ... any / hardly any}.', 'Bir {some} şaşırtıcı bir şey için.', 'Bir {somebody} ve {their / they}.'], ornek: 'There wasn’t any hot water, but there was some in the ceiling lamp. There were hardly any lights, so I brushed my teeth with hand cream. Somebody had left their sandwich in my bed. I told the manager, and he said, “Did you eat any of it?” I didn’t get any sleep because a goose lived next door. If you see any stars on their website, they’re from the hole in the roof.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uçakta {Would you like some water?}, formlarda {Any other comments?}, şarkılarda {somebody} geçer. Üç örnek bul ya da hatırla. Neden {some}, neden {any}?',
        olcut: ['Gerçek örnekler yakaladım.', '{some} ile {any} seçimini açıkladım.', 'Kendi sorumu yazdım.'], ornek: 'On the plane they asked: Would you like some water? It’s an offer, so it’s “some”. On a form I read: Any other comments? They don’t know if I have one. A sign in the park says: Don’t leave any food here. My question to my cat: Do you want any breakfast before you eat mine?' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: '___ can learn to cook. My father did, and he was 70.', secenek: ['Anybody', ['Nobody', 'Babası öğrenmiş! Kim olsa öğrenir: {Anybody}.'], ['Any people', 'Tekil birleşik gerekir: {Anybody}.']], tr: 'Yemek yapmayı kim olsa öğrenir. Babam öğrendi, yetmişindeydi.', neden: 'Olumlu cümlede {anybody}: kim olursa olsun.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'some', fiil: '? / water', cumle: 'Could I have ___, please? This soup is very hot!', cevap: ['some water', 'some more water', 'some cold water'], tani: { 'any water': 'Rica ederken “evet” beklersin: {some water}.', 'a water': 'Kafede duyulur. Burada {some water}.', water: '“Biraz” anlamı için {some water}.', 'some waters': '{water} burada sayılmaz: {some water}.' }, tr: 'Biraz su alabilir miyim lütfen? Bu çorba çok acı!', neden: 'Rica ederken soru bile olsa {some}: cevabın “evet” olmasını bekliyorsun.' },
      { id: 'h3', tur: 'sec', cumle: 'She walked past me without saying ___.', secenek: ['anything', ['nothing', '{without} zaten olumsuz bir anlam taşıyor, ikincisi fazla: {anything}.'], ['something', '{without} olumsuz anlam taşır: {anything}.']], tr: 'Hiçbir şey demeden yanımdan geçti.', neden: '{without ... anything}: “hiçbir şey ... -meden”.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'where', fiil: '? + where', cumle: 'Let’s go ___ quiet. I can’t hear you here.', cevap: ['somewhere'], tani: { anywhere: 'Belli bir özellikte bir yer arıyorsun: {somewhere quiet}.', nowhere: 'O zaman gitmezdiniz! {somewhere}.', 'some where': 'Tek kelime: {somewhere}.' }, tr: 'Sessiz bir yere gidelim. Burada seni duyamıyorum.', neden: 'Olumlu bir öneride “bir yer” {somewhere}. Sıfat hemen arkasına gelir.' },
      { id: 'h5', tur: 'sec', cumle: 'Somebody ___ eaten my sandwich! It had my name on it!', secenek: ['has', ['have', 'Kim olduğu belli olmasa da tek kişi gibi çekilir: {has}.'], ['are', 'Sandviç bitti, iş tamamlandı: {has} + üçüncü biçim, {has eaten}.']], tr: 'Biri sandviçimi yemiş! Üstünde adım yazıyordu!', neden: '{somebody, anybody, everybody} tekil fiil alır.' },
      { id: 'h6', tur: 'diz', tr: 'Bu şehirde hiç arkadaşım yok.', parca: ['I haven’t got', 'any', 'friends', 'in this city.'], sahte: ['some', 'friend'], neden: 'Olumsuz cümlede “hiç arkadaş”: {any} + çoğul isim, {any friends}.' }
    ],

    uret: [
      function () {
        var o = al(OL), y = o[1] === 'some' ? 'any' : 'some';
        return { tur: 'sec', cumle: o[0] + '___ ' + o[2] + o[3] + '.', secenek: [o[1], [y, o[5] + ': {' + o[1] + '}.'], [o[1] === 'any' ? 'no' : 'much', o[1] === 'any' ? 'Tek olumsuz yeter: {any}.' : '{much} olumluda çoğulla gelmez: {some}.']], tr: o[4], neden: o[5] + ': {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec(BIRI);
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: '? + ' + o[2], tani: o[3], cumle: o[0] + '___' + o[4], cevap: o[2] === 'body' ? [o[1], o[1].replace('body', 'one')] : [o[1]], tr: o[5], neden: 'Olumluda {some-}, olumsuzda {any-}. İki olumsuz yan yana gelmez.' };
      },
      function () {
        var o = R.sec(HANGI), bas = !o[0], d = bas ? 'Any' : 'any', g = function (s) { return bas ? buyuk(s) : s; };
        return { tur: 'sec', cumle: o[0] + '___ ' + o[1] + o[2] + '.', secenek: [d, [g('all'), '{all} çoğul ister. Hangisi olursa: {' + d + '}.'], [g('many'), '{many} çoğul ister. Hangisi olursa: {' + d + '}.']], tr: o[3], neden: 'Olumlu cümlede {any} + tekil: “hangisi olursa olsun”.' };
      }
    ]
  });
})();
