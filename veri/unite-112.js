/* Ünite 112: even (bile, hatta; even + karşılaştırma; even when, even if, even though; not even) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var YER = {
    gunluk: [['He’s so tired he ', 'can’t even', 'not even', 'Yanında yalın fiil var: olumsuzu {can’t} taşır.', 'can’t also', '“Bile” {even}, {also} “de, da” ekler.', ' take his shoes off.', 'O kadar yorgun ki ayakkabılarını bile çıkaramıyor.'], ['She ', 'didn’t even', 'didn’t too', '“Bile” {even}. {too} sona gelir ve “de” der.', 'even not', 'Olumsuzu {didn’t} taşır, {even} arkasında.', ' say goodbye.', 'Hoşça kal bile demedi.'], ['He ', 'even irons', 'does even irons', '{irons} zaten çekilmiş, {does} istemez: {even irons}.', 'is even iron', '{iron} kendi başına fiil, {is} istemez: {even irons}.', ' his socks.', 'Çoraplarını bile ütüler.'], ['They ', 'don’t even', 'don’t also', '“Bile” {even}. {also} “de, da” ekler ve olumsuzu sevmez.', 'not even', 'Yanında yalın fiil var: olumsuzu {don’t} taşır.', ' know my name.', 'Adımı bile bilmiyorlar.']],
    kariyer: [['She ', 'didn’t even', 'didn’t too', '“Bile” {even}. {too} sona gelir ve “de” der.', 'even not', 'Olumsuzu {didn’t} taşır, {even} arkasında.', ' open the email.', 'E-postayı açmadı bile.'], ['We ', 'haven’t even', 'haven’t also', '“Bile” {even}. {also} “de, da” ekler.', 'not even', '{started} yanında {haven’t} gerekir, {even} arkasında.', ' started yet.', 'Daha başlamadık bile.'], ['The boss ', 'even brought', 'even bring', '{The boss} tekil ve pasta çoktan masada: {even brought}.', 'did even brought', '{brought} zaten geçmiş, {did} istemez: {even brought}.', ' a cake.', 'Patron pasta bile getirdi.'], ['He ', 'can’t even', 'can’t too', '“Bile” {even}. {too} sona gelir ve “de” der.', 'isn’t even', '{use} bir fiil: “kullanamıyor” için {can’t}.', ' use the printer.', 'Yazıcıyı bile kullanamıyor.']]
  };
  /* [cümle başı, sıfat, cevap, sapma, neden, devam, TR] even + karşılaştırma */
  var KARS = [['It was hot yesterday, but it’s ', 'hot', 'even hotter', 'even hot', 'Karşılaştırma ister: {even hotter}.', ' today.', 'Dün sıcaktı ama bugün daha da sıcak.'], ['Your idea’s good, but Nora’s is ', 'good', 'even better', 'even good', 'Karşılaştırma ister: {good → better}: {even better}.', '.', 'Senin fikrin iyi ama Nora’nınki daha da iyi.'], ['The first test was hard. The second was ', 'hard', 'even harder', 'even hard', 'Karşılaştırma ister: {even harder}.', '.', 'İlk sınav zordu. İkincisi daha da zordu.'], ['This hotel’s ', 'expensive', 'even more expensive', 'even expensive', 'Karşılaştırma ister: {even more expensive}.', ' than the last one!', 'Bu otel bir öncekinden bile pahalı!'], ['He was late on Monday and ', 'late', 'even later', 'even late', 'Karşılaştırma ister: {even later}.', ' on Tuesday.', 'Pazartesi geç kaldı, salı daha da geç geldi.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] even if / even when / even though */
  var BAG = [['', 'Even if', 'Even', '{even} tek başına iki cümleyi bağlamaz: {even if}.', 'Even than', '{than} karşılaştırır. “-se bile”: {even if}.', ' it rains, we’ll have the picnic.', 'Yağmur yağsa bile piknik yapacağız.'], ['He never turns the heating on, ', 'even when', 'even', '{even} tek başına iki cümleyi bağlamaz: {even when}.', 'even as well', '“-ken bile”: {even when}. {as well} sona gelir.', ' it’s snowing.', 'Kaloriferi hiç açmaz, kar yağarken bile.'], ['She knew my name, ', 'even though', 'even', '{even} tek başına iki cümleyi bağlamaz: {even though}.', 'even but', '{even} ile {but} yan yana bağlamaz: {even though}.', ' we’d never met.', 'Hiç tanışmamış olsak da adımı biliyordu.'], ['I wouldn’t eat that ', 'even if', 'even', '{even} tek başına iki cümleyi bağlamaz: {even if}.', 'even so', '{even so} “yine de” demek, yeni cümle başlatır. Burada {even if}.', ' you paid me.', 'Bana para versen bile onu yemem.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 112,
    slogan: 'Kedi bile şaşırdı',
    kesif: {
      tur: 'esle',
      giris: '“Bile” şaşkınlığın kelimesi: beklemediğin şeyi gösterir. Kim şaşırttı, ne şaşırttı? {even} hangi kelimenin **önünde** duruyor?',
      ciftler: [
        ['Dedem hayatında hiç dans etmemişti. Düğünde pistin ortasında.', 'Even my grandfather danced.', '✓ Şaşırtan kişi: Even başta, dedenin önünde.'],
        ['Ali o kadar yorgun ki ayakkabılarıyla uyumuş.', 'He didn’t even take his shoes off.', '✓ Şaşırtan iş: even, didn’t ile fiilin arasında.'],
        ['Dün 38 dereceydi. Bugün 41.', 'It’s even hotter today.', '✓ even + karşılaştırma: “daha da sıcak”.'],
        ['Kar, fırtına, elektrik yok. Postacı kapıda.', 'He comes even when it snows.', '✓ even when: “-ken bile”. even tek başına cümle bağlamaz.']
      ],
      sonuc: '{even} şaşırtan parçanın **önünde** durur: {even my grandfather, didn’t even, even hotter}. İki cümle bağlarken yanına bir eş alır: {even when, even if, even though}.'
    },
    ogren: {
      sezdir: 'Partide herkes dans etti. “Kedi bile dans etti” dersen herkes güler: kediden bunu beklemezdin. Türkçede “bile” şaşırtan kelimenin **arkasına** yapışır. İngilizcede {even} onun **önüne** geçer: {Even the cat danced.} Aynı kelime olumsuzda da çok sert: {He didn’t even say hello.}',
      mantik: [
        'Şaşırtan özne ise başta: {Even my boss laughed.} Şaşırtan iş ise orta koltukta: tek fiilin önünde ({She even speaks Latin}), {be} ya da yardımcının arkasında ({I can’t even remember}). {even} + karşılaştırma “daha da”: {even better, even more difficult}.',
        '{even} tek başına iki cümleyi bağlamaz. {even though}: gerçek ama şaşırtıcı ({I can’t drive, even though I have a car}). {even when}: “-ken bile”. {even if}: “-se bile”, belki olur belki olmaz: {I’ll go even if it rains}.'
      ],
      kurulum: [
        ['Kişi şaşırttı', 'Even the dog was bored.', 'even + özne'],
        ['İş şaşırttı', 'He didn’t even call.', 'yardımcı + even + fiil'],
        ['Daha da', 'It’s even colder now.', 'even + karşılaştırma'],
        ['-se bile', 'I’ll come even if I’m tired.', 'even if + cümle'],
        ['-dığı hâlde', 'He’s happy even though he lost.', 'even though + cümle']
      ],
      kullanim: [
        { ad: 'Şaşkınlık', ac: 'Beklemediğin kişi, eşya ya da yer.', gunluk: [['Even my dad liked the film.', 'Filmi babam bile beğendi.']], kariyer: [['Even the new people know the rules.', 'Kuralları yeni gelenler bile biliyor.']] },
        { ad: 'En azını bile yapmadı', ac: '{not even}: sitemin kelimesi.', gunluk: [['You didn’t even ask me!', 'Bana sormadın bile!']], kariyer: [['They didn’t even read my letter.', 'Mektubumu okumadılar bile.']] },
        { ad: 'Daha da', ac: '{much} farkı büyütür, {even} şaşırtır.', gunluk: [['Your soup’s even better than Mum’s!', 'Senin çorban anneminkinden bile iyi!']], kariyer: [['Next year will be even busier.', 'Gelecek yıl daha da yoğun olacak.']] },
        { ad: '-se bile', ac: 'Koşul ne olursa olsun sonuç aynı.', gunluk: [['I’ll love you even if you snore.', 'Horlasan bile seni severim.']], kariyer: [['Call me even if it’s late.', 'Geç olsa bile ara beni.']] },
        { ad: 'Yine de', ac: '{Even so}: yeni cümlenin başında.', gunluk: [['He’s rude. Even so, I like him.', 'Kaba biri. Yine de severim onu.']], kariyer: [['It was expensive. Even so, we bought it.', 'Pahalıydı. Yine de aldık.']] }
      ],
      yazim: [
        ['even', 'Okunuşu “iivın”. evening ile karıştırma: “iivning”.'],
        ['even though', 'İki kelime. even through diye yazma, through “içinden” demek.']
      ],
      tuzaklar: [
        { yanlis: 'My grandfather even he danced at the wedding.', dogru: 'Even my grandfather danced at the wedding.', neden: '“Dedem bile”de “bile” dededen sonra gelir. İngilizcede şaşırtan kişinin önüne geçer.' },
        { yanlis: 'He even didn’t say hello.', dogru: 'He didn’t even say hello.', neden: '“Merhaba bile demedi”: olumsuz yardımcı önde, {even} onunla fiilin arasında.' },
        { yanlis: 'Even he was ill, he went to work.', dogru: 'Even though he was ill, he went to work.', neden: '{even} tek başına iki cümleyi bağlayamaz. Yanına {though}, {when} ya da {if} ister.' },
        { yanlis: 'It’s more better even.', dogru: 'It’s even better.', neden: '“Daha da iyi”deki “daha” {better} içinde zaten var. {even} yeter.' },
        { yanlis: 'Even if I was tired, I finished it.', dogru: 'Even though I was tired, I finished it.', neden: 'Yorgun olduğun kesin: {even though}. {even if} “olsa bile” der, olup olmadığı belli değildir.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'She didn’t even look at me.', durum: 'Kerem partiden suratı asık döndü. Ne anlatıyor?', secenekTr: true,
        secenek: ['Bana bakmadı bile.', ['Bana bile baktı.', '{didn’t}: bakmadı. {even} o işi vurguluyor: “bakmadı bile”.'], ['O bile bana bakmadı.', 'O zaman {Even she didn’t look} derdi. Burada şaşırtan iş, kişi değil.']],
        tr: 'Bana bakmadı bile.', neden: '{even}, {didn’t} ile {look} arasında: beklenen en küçük iş bile olmadı.', ipucu: ['{even} kimin önünde: kişinin mi, işin mi?', 'Suratı neden asık? Olması gereken en küçük şey olmamış.'] },
      { id: 'n2', tur: 'sec', durum: 'Sam’in annesinin mutfağı. Çorbayı içtin, gözlerin doldu.', cumle: 'Wow! It’s ___ than last time!',
        secenek: ['even better', ['even good', '{than} karşılaştırma bekliyor: {good → better}.'], ['more even better', '{better} zaten “daha iyi”. {more} fazla: {even better}.']],
        tr: 'Vay! Geçen seferkinden bile iyi!', neden: '{even} + karşılaştırma: “daha da”. Zaten iyiydi, şimdi daha iyi.', ipucu: ['{than} varsa sıfat kılık değiştirir.', '“Daha da”daki “daha” sıfatın içinde.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'even', fiil: 'even', durum: 'Ali matematik dersinde altı kere elini kaldırdı. Öğretmen de iç çekti.', cumle: 'This problem’s so hard. ___ the teacher can’t do it!', cevap: ['Even'],
        tani: { also: '“De, da” ekler. Şaşırtmak için {Even}.', 'even if': 'Arkada bir kişi var, cümle değil: {Even}.', too: '{too} sona gelir. Başta {Even}.', 'even though': 'Arkada bir kişi var, bağlanacak cümle yok: {Even}.' },
        tr: 'Bu problem çok zor. Öğretmen bile çözemiyor!', neden: 'Şaşırtan kişi özne: {even} onun önünde, cümlenin başında.', ipucu: ['“Öğretmen bile”: beklenmedik kişi.', '“Bile” onun önüne geçer.'] },
      { id: 'n4', tur: 'diz', durum: 'Dün doğum günündü. Telefon bütün gün sustu.', tr: 'Annem bile unuttu!', parca: ['Even', 'my mum', 'forgot!'], sahte: ['Also', 'too!'],
        neden: 'Şaşırtan kişi özne: {Even my mum}. “Bile” İngilizcede kişinin önünde.', ipucu: ['Şaşırtan kişi kim?', '“Bile” onun önüne geçiyor.'] },
      { id: 'n5', tur: 'sec', durum: 'Kar fırtınası var. Komşun şort ve terlikle çöpü çıkarıyor.', cumle: 'He wears shorts ___ it’s snowing!',
        secenek: ['even when', ['even', '{even} iki cümleyi tek başına bağlamaz. “Yağarken bile”: {even when}.'], ['even than', '{than} karşılaştırır. “Yağarken bile”: {even when}.']],
        tr: 'Kar yağarken bile şort giyer!', neden: 'Kar yağarken şort giymesi şaşırtıyor. {even} bu şaşkınlığı, {when} zamanı söyler: “-ken bile”.', ipucu: ['Arkada tam bir cümle var: özne + fiil.', '“-ken bile”: iki kelime.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'even', fiil: 'even / know', durum: 'İnternette seni takip eden biri sokakta kahkahalarla sarıldı.', cumle: 'I don’t ___ his name!', cevap: ['even know'],
        tani: { 'know even': '{even} fiilin önünde: {even know}.', 'also know': '“Bile” {even}: {even know}.', know: '“Bile”yi de söyle: {even know}.', 'even knows': '{don’t} yanında yalın fiil: {even know}.' },
        tr: 'Adını bile bilmiyorum!', neden: '{don’t} + {even} + yalın fiil: en küçük bilgi bile yok.', ipucu: ['Olumsuz yardımcı önde, “bile” arkada.', '{don’t} yanında fiil yalın.'] },
      { id: 'n7', tur: 'sec', durum: 'Ece’nin ayağı alçıda ama bilet çoktan alınmış. Gözlerinde kararlılık var.', cumle: 'I’m going to that concert ___ I have to jump on one leg!',
        secenek: ['even if', ['even', '{even} iki cümleyi tek başına bağlamaz. “-se bile”: {even if}.'], ['even so', '{even so} “yine de” der ve yeni bir cümle başlatır. Burada {even if}.']],
        tr: 'Tek ayak üstünde zıplamam gerekse bile o konsere gidiyorum!', neden: '{even if} + cümle: “-se bile”. Koşul ne olursa olsun.', ipucu: ['Zıplamak zorunda kalacağı kesin mi?', '“-se bile”nin içinde bir {if} var.'] },
      { id: 'n8', tur: 'diz', durum: 'Mina iki dili konuşuyor. Bugün üçüncüsünü duydun.', tr: 'Japonca bile konuşuyor!', parca: ['She', 'even', 'speaks', 'Japanese!'], sahte: ['also', 'speak'],
        neden: 'Şaşırtan şey yaptığı iş: {even} tek fiilin önünde.', ipucu: ['Tek fiil var: zarf önünde.', '“Bile” hangisi, “de” hangisi?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'even', fiil: 'even though', durum: 'Sam marketten iki kilo dondurmayla döndü. Eli yanağında, dişi ağrıyor.', diyalog: [['Nora', 'Why did you buy ice cream?'], ['Sam', 'I love it, ___ it hurts my teeth.']], cevap: ['even though', 'though', 'although'],
        tani: { even: '{even} iki cümleyi tek başına bağlamaz: {even though}.', 'even if': 'Ağrıttığı kesin: {even though}.', 'even through': 'Yazılışı {though}: {even though}.', but: 'Anlamı yakın, ama kelimeyi {even} ile kur: {even though}.' },
        tr: 'Bayılıyorum, dişlerimi ağrıtsa da.', neden: 'Gerçek ama şaşırtıcı: {even though}. {though} tek başına daha hafif.', ipucu: ['Dişi gerçekten ağrıyor. {if} değil. “-dığı hâlde.”'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı partiyi anlatıyor.', diyalog: [['Ali', 'Even Kerem danced.'], ['Nora', 'Kerem even danced.']],
        secenek: ['Ali Kerem’in dans etmesine, Nora Kerem’in bir de dans etmesine şaşırıyor.', ['Nora Kerem’in dans etmesine, Ali Kerem’in bir de dans etmesine şaşırıyor.', '{Even Kerem}: şaşırtan kişi. Bunu söyleyen Ali.'], ['İkisi de Kerem’in gelmediğini söylüyor.', 'Kerem orada, dans da etmiş. Şaşırtan ne, o farklı.']],
        tr: 'Ali: Kerem bile dans etti. Nora: Kerem bir de dans etti.', neden: '{even} neyin önündeyse şaşırtan odur: Ali için kişi, Nora için iş.', ipucu: ['{even} kimin önünde, neyin önünde?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'even', fiil: 'even / bad', durum: 'Geçen yılki tatilde bavulun kaybolmuştu. Bu yıl uçak da kaçtı.', diyalog: [['Mina', 'How was the holiday this time?'], ['Sen', '___ than last year!']], cevap: ['Even worse', 'It was even worse', 'Much worse'],
        tani: { 'even bad': '{than} karşılaştırma bekliyor: {bad → worse}.', 'even badder': '{bad} kılık değiştirir: {Even worse}.', worse: '“Bile”yi de ekle: {Even worse}.', 'worse even': '{even} önde: {Even worse}.' },
        tr: 'Geçen yıldan bile kötü!', neden: '{even} + {worse}: “bile kötü”, kötünün üstüne kötü.', ipucu: ['Karşılaştırmanın önünde “bile”. {bad} kılık değiştiriyor.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora mahalledeki tuhaf bir geceyi soruyor: elektrik gitti, komşular sokağa döküldü. Kim bile geldi, ne bile oldu?', diyalog: [['Nora', 'I heard the whole street was outside last night!'], ['Sen', '...']],
        olcut: ['{even} bir kere öznenin önünde.', '{even} bir kere {didn’t / can’t} arkasında.', 'Bir {even though / even if / even when} ya da {even better}.'], ornek: 'It was the best night ever! Even Mrs Green came down, and she never leaves her flat. Somebody brought a guitar. Ali can’t even sing, but he sang for an hour. It got even better when the baker opened his shop. We ate warm bread by candle light. Nobody went inside, even when the lights came back. Did you hear about the goat?' },
      { id: 'o5', tur: 'sec', durum: 'Ofiste Deniz’e şirketi övüyorsun. Fazla ileri gittin galiba.', diyalog: [['Deniz', 'Would you stay if they cut your pay?'], ['Sen', '___ they paid me in potatoes!']],
        secenek: ['Even if', ['Even', '{even} iki cümleyi tek başına bağlamaz: {Even if}.'], ['Even so', '{Even so} “yine de” der. “Patatesle ödeseler bile”: {Even if}.']],
        tr: 'Bana patatesle ödeseler bile!', neden: '{even if} + {-ed}: hayali koşul, sonuç değişmiyor.', ipucu: ['Sorunun içinde bir {if} var. Cevap ona yaslanıyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'even', fiil: 'have / not / even / start', durum: 'Öğretmen kapıda. Ödev iki hafta önce verilmişti, sayfa bembeyaz.', diyalog: [['Öğretmen', 'Have you finished your project?'], ['Sen', 'Finished? I ___ it!']], cevap: ['haven’t even started'],
        tani: { 'even have not started': '{even} {haven’t} kelimesinin arkasında: {haven’t even started}.', 'have not started even': '{even} fiilin önünde: {haven’t even started}.', 'have not even start': '{haven’t} yanında üçüncü biçim: {started}.', 'did not even start': 'Bugüne bağlı: {haven’t even started}.' },
        tr: 'Bitirmek mi? Daha başlamadım bile!', neden: 'Bitirmek ne kelime, başlamadı bile. {even}, {haven’t} ile fiilin arasına girer.', ipucu: ['Olumsuz yardımcı, “bile”, üçüncü biçim. Bu sırayla.'] },
      { id: 'o7', tur: 'diz', durum: 'Kedinin tatil fotoğrafları: plajda, uçakta, lokantada.', tr: 'Kedimin bile benden çok takipçisi var!', parca: ['Even', 'my cat', 'has', 'more followers', 'than me!'], sahte: ['Also', 'more even'],
        neden: 'Şaşırtan özne kedi: {Even my cat}. Karşılaştırma ardında.', ipucu: ['Şaşırtan kim? “Bile” önünde.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dünyanın en sıkıcı kasabasında bir gün bir fil ortaya çıktı. Kasaba halkının tepkisini anlat.',
        olcut: ['{even} bir kere öznenin önünde.', 'Bir {didn’t even / can’t even}.', 'Bir {even though, even when, even if} ve bir {even + karşılaştırma}.'], ornek: 'Nothing ever happens in Greyhill. Even the clocks fall asleep. One Tuesday an elephant walked down the high street. Nobody screamed. The baker didn’t even look up from his bread. The elephant sat in front of the bank, even though it was closed. A small boy offered it an apple. It ate the apple and the box. Then it did something even stranger: it smiled. The next day it came back, even though it was raining. On Wednesday the town had a new mayor. He’s heavy, but he’s better than the last one.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Sana çok yardım eden birine, küçük şeyleri de unutmayan bir teşekkür mektubu yaz.', kariyer: 'Emekli olan bir çalışma arkadaşın için kısa bir veda konuşması yaz. Küçük şeyleri de unutma.',
        olcut: ['Bir {even} + özne ya da {didn’t even}.', 'Bir {even when / even though}.', 'Bir {even} + karşılaştırma.'], ornek: 'Nora has worked here for thirty years. She never got angry, even when the coffee machine died. Even the difficult customers asked for her by name. On her first day she fixed the lift. On her second day she did something even better: she brought soup. She remembered every birthday, even though she always forgot her own. Nora, we’re not ready for Monday. We don’t even know where the keys are.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir yarışma: en abartılı şikâyet kazanıyor. Konu: “Dünyanın en kötü oteli.”',
        olcut: ['En az üç {even}.', 'Biri karşılaştırmanın önünde.', 'Biri {not} ile.'], ornek: 'The room was dark, but the bathroom was even darker. There wasn’t even a door. Even the spiders complained. The shower was cold, and the soup was even colder. I asked for a towel, and they brought me a photo of one. The pillow snored. The manager didn’t even say sorry. He said, “This is our best room.” I gave the hotel one star. The star fell off.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Reklamlarda {now even better}, yorumlarda {I can’t even}, haberde {even experts disagree} geçer. Üç örnek bul ya da hatırla. {even} neyi şaşırtıcı gösteriyor?',
        olcut: ['Gerçek örnekler yakaladım.', '{even} kelimesinin neyin önünde durduğunu gösterdim.', 'Kendi reklamımı yazdım.'], ornek: 'On a box of cereal I read: Now even better! They say the old one was good, too. My friend always writes: I can’t even! She means she has no words. In the news I saw: Even experts disagree. The experts are the surprise. My own advert is: Our bread’s so soft that even the knife cries.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The box was so light that ___ a child could carry it.', secenek: ['even', ['also', '{also} “de, da” ekler. Şaşırtmak için {even}.'], ['even if', '{even if} cümle ister. Burada bir isim var: {even a child}.']], tr: 'Kutu o kadar hafifti ki bir çocuk bile taşıyabilirdi.', neden: 'Beklenmedik özne: {even a child}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'even', fiil: 'even / not / smile', cumle: 'I told her my best joke, and she ___!', cevap: ['didn’t even smile'], tani: { 'even did not smile': '{even} {didn’t} kelimesinin arkasında: {didn’t even smile}.', 'did not even smiled': '{didn’t} yanında fiil yalın: {smile}.', 'did not smile even': '{even} fiilin önünde: {didn’t even smile}.', 'even not smile': 'Olumsuzu {didn’t} taşır: {didn’t even smile}.' }, tr: 'Ona en iyi şakamı anlattım, gülümsemedi bile!', neden: '{didn’t even} + yalın fiil: beklenen en küçük tepki bile yok.' },
      { id: 'h3', tur: 'sec', cumle: 'I know this song ___ I’ve never heard this singer.', secenek: ['even though', ['even so', '{even so} “yine de” der ve yeni bir cümle başlatır: {even though}.'], ['even', '{even} iki cümleyi tek başına bağlamaz: {even though}.']], tr: 'Bu şarkıcıyı hiç dinlemediğim hâlde bu şarkıyı biliyorum.', neden: 'Gerçek ama şaşırtıcı: {even though}. {even if} belirsiz koşullar için.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'even', fiil: 'even / interesting', cumle: 'The book’s great, and the author’s life is ___.', cevap: ['even more interesting'], tani: { 'even interesting': 'Karşılaştırma ister: {even more interesting}.', 'even interestinger': 'Uzun sıfat {more} alır: {even more interesting}.', 'more even interesting': 'Sıra {even} + {more} + sıfat: {even more interesting}.', 'more interesting': '“Daha da” için {even} gerekir.' }, tr: 'Kitap harika, yazarın hayatı daha da ilginç.', neden: 'Uzun sıfat: {even} + {more} + sıfat.' },
      { id: 'h5', tur: 'sec', cumle: 'It was an awful film. ___, I watched it to the end.', secenek: ['Even so', ['Even if', '{Even if} arkasına cümle ister. Yeni cümle başında “yine de”: {Even so}.'], ['Even', '{even} tek başına cümle başlatıp bağlamaz. “Yine de”: {Even so}.']], tr: 'Berbat bir filmdi. Yine de sonuna kadar izledim.', neden: '{Even so} yeni cümlenin başında, virgülle: “yine de”.' },
      { id: 'h6', tur: 'diz', tr: 'Evde bir çatal bile yok!', parca: ['There', 'isn’t', 'even', 'a fork', 'in the house!'], sahte: ['also', 'any even'], neden: '{There isn’t even a ...}: en küçük şey bile yok.' }
    ],

    uret: [
      function () {
        var o = al(YER);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{even} orta zarfı: tek fiilin önünde, {can’t, didn’t, haven’t} arkasında.' };
      },
      function () {
        var o = R.sec(KARS), t = {};
        t[o[3]] = o[4];
        t[o[2].replace(/^even /, '')] = '“Daha da” için {even} gerekir: {' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: 'even', fiil: 'even / ' + o[1], tani: t, cumle: o[0] + '___' + o[5], cevap: [o[2]], tr: o[6], neden: '{even} + karşılaştırma: “daha da”.' };
      },
      function () {
        var o = R.sec(BAG);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{even} iki cümle bağlarken eş ister: {if}, {when} ya da {though}.' };
      }
    ]
  });
})();
