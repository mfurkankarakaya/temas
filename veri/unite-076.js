/* Ünite 76: the 4 (the giraffe = tür, the bicycle = buluş, play the piano, the old, the French) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, isim, a/an, devam, TR] tekil isim bütün türü ya da buluşu anlatır */
  var TUR = {
    gunluk: [['', 'giraffe', 'a', ' is the tallest animal in the world', 'Zürafa dünyanın en uzun hayvanıdır.'], ['When was ', 'bicycle', 'a', ' invented?', 'Bisiklet ne zaman icat edildi?'], ['', 'blue whale', 'a', ' is the biggest animal on earth', 'Mavi balina yeryüzünün en büyük hayvanıdır.'], ['', 'octopus', 'an', ' has three hearts', 'Ahtapotun üç kalbi vardır.'], ['Who invented ', 'zip', 'a', '?', 'Fermuarı kim icat etti?']],
    kariyer: [['Who invented ', 'telephone', 'a', '?', 'Telefonu kim icat etti?'], ['', 'smartphone', 'a', ' has changed the way we work', 'Akıllı telefon çalışma biçimimizi değiştirdi.'], ['Before the invention of ', 'light bulb', 'a', ', people went to bed early', 'Ampulün icadından önce insanlar erken yatardı.'], ['', 'wheel', 'a', ' was invented thousands of years ago', 'Tekerlek binlerce yıl önce icat edildi.'], ['Before the invention of ', 'fridge', 'a', ', people used ice', 'Buzdolabının icadından önce insanlar buz kullanırdı.']]
  };
  /* [cümle başı, sıfat, devam, TR] the + sıfat = insan grubu */
  var GRUP = [['These seats are for ', 'elderly', '.', 'Bu koltuklar yaşlılar için.'], ['The charity gives hot meals to ', 'homeless', '.', 'Yardım kuruluşu evsizlere sıcak yemek verir.'], ['This hospital is only for ', 'rich', '.', 'Bu hastane yalnızca zenginler için.'], ['The ambulance took ', 'injured', ' to hospital.', 'Ambulans yaralıları hastaneye götürdü.'], ['The new law helps ', 'unemployed', '.', 'Yeni yasa işsizlere yardım ediyor.'], ['There’s a special school for ', 'deaf', ' near here.', 'Yakında sağırlar için özel bir okul var.']];
  /* [halk adı, devam, TR] -sh, -ch, -ese, -ss ile bitenler: the + yalın, çoğul fiil */
  var HALK = [['French', ' celebrate their national day in July', 'Fransızlar ulusal bayramlarını temmuzda kutlar.'], ['Dutch', ' cycle to work in the rain', 'Hollandalılar yağmurda bile işe bisikletle gider.'], ['Japanese', ' take off their shoes at the door', 'Japonlar ayakkabılarını kapıda çıkarır.'], ['Swiss', ' have four national languages', 'İsviçrelilerin dört ulusal dili vardır.'], ['Irish', ' have their own language, too', 'İrlandalıların kendi dili de var.'], ['Chinese', ' celebrate New Year in winter', 'Çinliler yeni yılı kışın kutlar.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }
  function buyuk(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  T.unite({
    no: 76,
    slogan: 'Bir zürafa mı, bütün zürafalar mı?',
    kesif: {
      tur: 'sinif',
      giris: 'Altı cümlede de {the} var. Bazısı parmakla **tek bir şeyi** gösteriyor, bazısı **bütün bir türü ya da grubu**. Hangisi hangisi?',
      soru: 'Kimi, neyi anlatıyor?',
      etiketler: [['tek', 'Belli biri'], ['hepsi', 'Bütün tür, grup']],
      maddeler: [
        { f: 'The camel in the garden is eating my hat.', tr: 'Şapkan bahçede, devenin ağzında.', k: 'tek', cumle: 'The camel in the garden: şu deve.', ipucu: 'Kaç deve şapka yiyor?' },
        { f: 'The camel can live without water for days.', tr: 'Belgeselde çöl görünüyor.', k: 'hepsi', cumle: 'The camel: bir tür olarak deve.', ipucu: 'Anlatıcı tek bir deveden mi söz ediyor?' },
        { f: 'The bicycle changed everything.', tr: 'Müzede eski bir afişin önündesin.', k: 'hepsi', cumle: 'The bicycle: bir buluş olarak bisiklet.', ipucu: 'Tek bir bisiklet her şeyi değiştirebilir mi?' },
        { f: 'The bicycle’s got a flat tyre.', tr: 'Kerem kaldırımda, elinde pompa.', k: 'tek', cumle: 'The bicycle: Kerem’in bisikleti.', ipucu: 'Pompa kaç bisiklet için?' },
        { f: 'The rich live on the hill.', tr: 'Tepedeki evlerin havuzu var.', k: 'hepsi', cumle: 'The rich: zengin insanlar.', ipucu: 'Zengin bir sıfat. Arkasında bir isim görüyor musun?' },
        { f: 'She plays the piano.', tr: 'Komşunun duvarından müzik geliyor.', k: 'hepsi', cumle: 'The piano: çalgı olarak piyano.', ipucu: 'Belli bir piyanoyu mu biliyor, piyano çalmayı mı?' }
      ],
      sonuc: '{the} + **tekil isim** bazen bütün bir türü, buluşu, çalgıyı anlatır: {the camel, the bicycle, the piano}. {the} + **sıfat** ise o insanların hepsi: {the rich}.'
    },
    ogren: {
      sezdir: 'Belgeselde o derin ses başlar: {The wolf hunts at night.} Hangi kurt? Hiçbiri, hepsi. Türkçede de “Kurt gece avlanır” dersin, tek kurt sanan olmaz. Türkçe çıplak tekille yapar bunu, İngilizce {the} ile.',
      mantik: [
        '{the} + tekil isim bir **tür** ({the giraffe}), bir **buluş** ({the telephone}) ya da bir **çalgı** ({play the piano}) olabilir. Günlük konuşmada tür için çoğul daha sık: {Giraffes are tall.} Bütün insanlık anlamındaki {man} yalın kalır: {the history of man}. Gündelik karşılığı {people} ya da {humans}.',
        '{the} + sıfat bir **insan grubu** olur: {the rich, the old, the homeless, the sick}. Çoğuldur, {-s} almaz: {The rich are ...} Tek kişi için isim gerekir: {a rich man}. Halk adları da böyle: {the French, the Dutch, the Japanese}. Ötekiler {-s} alır: {Turks, Italians, Russians}.'
      ],
      kurulum: [
        ['Tür', 'The giraffe is the tallest animal.', 'the + tekil hayvan'],
        ['Buluş', 'Who invented the telephone?', 'the + tekil buluş'],
        ['Çalgı', 'I play the guitar.', 'play the + çalgı'],
        ['İnsan grubu', 'The rich live on the hill.', 'the + sıfat, çoğul fiil'],
        ['Halk', 'The French love good bread.', 'the + -sh / -ch / -ese']
      ],
      kullanim: [
        { ad: 'Hayvan türü', ac: 'Belgesel, ansiklopedi, müze dili.', gunluk: [['The cheetah is faster than any other land animal.', 'Çita bütün kara hayvanlarından hızlıdır.']], kariyer: [['The bee is important for farmers.', 'Arı, çiftçiler için önemlidir.']] },
        { ad: 'Buluş', ac: 'Bir tanesi değil, fikrin kendisi.', gunluk: [['Life before the fridge was hard.', 'Buzdolabından önce hayat zordu.']], kariyer: [['The computer has changed our jobs.', 'Bilgisayar işlerimizi değiştirdi.']] },
        { ad: 'Çalgı', ac: '{play} ve {learn} yanında {the}.', gunluk: [['Kerem’s learning the drums. Sorry!', 'Kerem davul öğreniyor. Kusura bakmayın!']], kariyer: [['She teaches the violin.', 'Keman dersi veriyor.']] },
        { ad: 'İnsan grubu', ac: 'Arkasında isim yok, fiil çoğul.', gunluk: [['The young don’t listen, and the old don’t stop talking.', 'Gençler dinlemiyor, yaşlılar susmuyor.']], kariyer: [['We cook for the homeless on Sundays.', 'Pazarları evsizler için yemek yaparız.']] },
        { ad: 'Halklar', ac: '{-sh, -ch, -ese, -ss} ile bitenler {the} ister.', gunluk: [['The Dutch are very tall.', 'Hollandalılar çok uzun boylu.']], kariyer: [['Most of our customers are Germans.', 'Müşterilerimizin çoğu Alman.']] }
      ],
      yazim: [
        ['the old', '“dhi ould”: ünlü sesin önünde the, “dhi” olur.'],
        ['the French', 'Halk adları hep büyük harfle: the French, the Swiss, Turks.']
      ],
      tuzaklar: [
        { yanlis: 'I play piano.', dogru: 'I play the piano.', neden: '“Piyano çalarım” Türkçede yalın. İngiltere İngilizcesinde çalgı {the} ister. Spor ise yalın: {play tennis}.' },
        { yanlis: 'The riches live on the hill.', dogru: 'The rich live on the hill.', neden: '“Zenginler”deki {-ler} seni {-s} yazmaya iter. Sıfat {-s} almaz, {the} çoğulu taşır.' },
        { yanlis: 'The old is waiting.', dogru: 'The old man is waiting.', neden: 'Türkçede “yaşlı bekliyor” tek kişi olabilir. İngilizcede tek kişi için isim gerekir.' },
        { yanlis: 'The French is friendly.', dogru: 'The French are friendly.', neden: 'Bir halk çok kişidir: {are}. Tek kişi {a Frenchman}, dilse yalın {French}.' },
        { yanlis: 'Who invented telephone?', dogru: 'Who invented the telephone?', neden: '“Telefonu”daki {-u} yerine {the}. Tekil sayılan isim çıplak kalmaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Do you play the guitar?', durum: 'Kampta ateşin başında Nora sana dönüyor. Ne soruyor?', secenekTr: true,
        secenek: ['Gitar çalabiliyor musun?', ['Şu gitarı bana verir misin?', '{play} “çalmak”. Gitarı istemedi, çalıp çalmadığını sordu.'], ['Gitar mı satıyorsun?', 'Satmak {sell} olurdu. {play the guitar}: gitar çalmak.']],
        tr: 'Gitar çalar mısın?', neden: '{play the guitar} bir beceriyi anlatır, belli bir gitarı değil.', ipucu: ['{play} fiilini müzikle birlikte düşün.', 'Ateşin başında müzik iyi gider, değil mi?'] },
      { id: 'n2', tur: 'sec', durum: 'Belgeselin adını söyleyen ses kalın ve ağır. Ekranda upuzun bir boyun var.', cumle: '___ is the tallest animal in the world.',
        secenek: ['The giraffe', ['Giraffe', 'Tekil sayılan isim çıplak kalmaz: {The giraffe}.'], ['A giraffes', '{A} çoğul isimle gelmez. Tür için {The giraffe}.']],
        tr: 'Zürafa dünyanın en uzun hayvanıdır.', neden: 'Tek bir zürafa değil, bütün tür: {the} + tekil isim.', ipucu: ['Ekrandaki zürafa mı, bütün zürafalar mı?', 'Fiil {is}: tekil bir isim gerek.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'piano', fiil: 'play / piano', durum: 'Otelin salonunda boş bir piyano var. Görevli gözlerini Mina’ya dikti.', cumle: 'Mina can ___! Ask her!', cevap: ['play the piano'],
        tani: { 'play piano': 'Amerika’da böyle de duyulur. Her yerde geçen kalıp {the} ile: {play the piano}.', 'plays the piano': '{can} arkasında fiil yalın: {play the piano}.', 'to play the piano': '{can} yanında {to} olmaz: {play the piano}.', 'play a piano': 'Beceriyi anlatırken {the}: {play the piano}.' },
        tr: 'Mina piyano çalabiliyor! Ona sorun!', neden: 'Çalgı {the} ile gelir, spor yalın: {play the piano, play tennis}.', ipucu: ['Çalgıların önüne küçük bir kelime gelir.', '{can} + yalın fiil + ? + çalgı.'] },
      { id: 'n4', tur: 'diz', durum: 'Müzede eski bir fotoğraf makinesinin önünde çocuk babasına soruyor.', tr: 'Fotoğraf makinesini kim icat etti?', parca: ['Who', 'invented', 'the', 'camera?'], sahte: ['did', 'cameras?'],
        neden: 'Camdaki makineyi değil, buluşun kendisini soruyor: {the camera}.', ipucu: ['Soru {who} öznesiyle başlıyor, {did} gerekmez.', 'Buluşlar hangi küçük kelimeyle gelir?'] },
      { id: 'n5', tur: 'sec', durum: 'Otobüste ön koltukların üstünde bir yazı. Ayağa kalkıp yaşlı bir amcaya yer verdin.', cumle: 'Please keep these seats for ___.',
        secenek: ['the elderly', ['the elderlies', 'Sıfat {-s} almaz: {the elderly}.'], ['elderly', 'Sıfat tek başına grup olmaz, {the} gerekir: {the elderly}.']],
        tr: 'Lütfen bu koltukları yaşlılara bırakın.', neden: '{the} + sıfat o insanların hepsini anlatır.', ipucu: ['“Yaşlılar” derken arkasında isim var mı?', '{the} + sıfat, hiçbir ek almadan.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'homeless', fiil: '? / homeless', durum: 'Pazar sabahı kocaman bir tencere, uzun bir sıra. Ece kepçeyi salladı.', cumle: 'We cook for ___ every Sunday.', cevap: ['the homeless', 'homeless people', 'the homeless people'],
        tani: { homeless: 'Sıfat tek başına kalmaz: {the homeless}.', 'the homelesses': 'Sıfat {-s} almaz: {the homeless}.', 'a homeless': 'Tek kişi için isim gerekir. Grup: {the homeless}.', 'homelesses': 'Sıfat {-s} almaz: {the homeless}.' },
        tr: 'Her pazar evsizler için yemek yapıyoruz.', neden: '{the homeless} evsiz insanların hepsi demek.', ipucu: ['“Evsizler”: {-ler} yerine başa gelen bir kelime.', '{the rich, the old} gibi kurulur.'] },
      { id: 'n7', tur: 'sec', durum: 'Amsterdam’da yağmur yağıyor, herkes yine de pedalda. Sam şapkasını çıkardı.', cumle: 'Look at that! ___ cycle in any weather!',
        secenek: ['The Dutch', ['The Dutches', '{-ch} ile biten halk adı {-es} almaz: {The Dutch}.'], ['A Dutch', 'Bir halk çok kişidir, {A} olmaz: {The Dutch}.']],
        tr: 'Şuna bak! Hollandalılar her havada bisiklete biniyor!', neden: '{-sh, -ch, -ese} ile bitenler {the} ile, eksiz.', ipucu: ['{the French} nasıl kuruluyorsa öyle.', 'Fiil {cycle}: özne çoğul sayılıyor.'] },
      { id: 'n8', tur: 'diz', durum: 'Kerem tepedeki havuzlu evlere bakıp iç geçirdi.', tr: 'Zenginler her zaman mutlu değil.', parca: ['The rich', 'aren’t', 'always', 'happy.'], sahte: ['isn’t', 'The riches'],
        neden: '{The rich} çoğul bir grup, fiili de çoğul: {aren’t}.', ipucu: ['Bir kişi mi, bir grup mu?', 'Grup çoğul fiil ister.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'telephone', fiil: 'invent / telephone', durum: 'Aile albümü açık. Ali tozlu bir fotoğraftaki bıyıklı adamı gösteriyor.', diyalog: [['Nora', 'Who’s this?'], ['Ali', 'My grandfather’s uncle. He told everybody that he ___. Nobody called him to check.']], cevap: ['invented the telephone', 'had invented the telephone'],
        tani: { 'invented telephone': 'Buluş {the} ister: {invented the telephone}.', 'invent the telephone': 'Çok önce oldu: {invented}.', 'invented a telephone': 'Bir tanesini değil, buluşun kendisini: {the telephone}.', 'has invented the telephone': 'Çoktan ölmüş birinin sözü, geçmişte kaldı: {invented the telephone}.', 'invented telephones': 'Buluşu anlatırken {the} + tekil: {the telephone}.' },
        tr: 'Dedemin dayısı. Telefonu kendisinin icat ettiğini söylermiş. Kimse arayıp sormamış.', neden: 'Buluşlar {the} + tekil isimle anılır.', ipucu: ['Fiil geçmişte. Buluşun önüne ne gelir?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu merdivende dertleşiyor.', diyalog: [['Ece', 'The old man needs help.'], ['Nora', 'The old need help.']],
        secenek: ['Ece tek bir yaşlı adamdan, Nora bütün yaşlılardan söz ediyor.', ['Nora tek bir yaşlı adamdan, Ece bütün yaşlılardan söz ediyor.', '{The old} + {need}: çoğul grup. Bunu söyleyen Nora.'], ['İkisi de aynı komşuyu anlatıyor.', 'Nora’nın cümlesinde isim yok, fiil de çoğul: {need}. Bu bir grup.']],
        tr: 'Ece: Yaşlı adamın yardıma ihtiyacı var. Nora: Yaşlıların yardıma ihtiyacı var.', neden: 'Tek kişi için isim gerekir, {the} + sıfat ise bütün gruptur.', ipucu: ['Fiillere bak: {needs} mi, {need} mi?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be', durum: 'Haber spikeri kazadan sonra hastanenin önünden bildiriyor.', diyalog: [['Stüdyo', 'Do we know anything more?'], ['Muhabir', 'Yes. The injured ___ all in hospital now, and nobody’s in danger.']], cevap: ['are'],
        tani: { is: '{The injured} yaralı insanların hepsi, çoğul: {are}.', were: '{now} şu anı anlatıyor: {are}.', was: 'Hem çoğul hem şu an: {are}.' },
        tr: 'Evet. Yaralıların hepsi şu an hastanede, kimsenin hayati tehlikesi yok.', neden: '{the} + sıfat grubu çoğul fiil alır.', ipucu: ['Kaç yaralı? {all} sana bir şey söylüyor.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora soruyor: “Hayatımızı en çok hangi buluş değiştirdi?” Bir buluş seç, onu savun. Bir hayvanın da sırrını anlat.', diyalog: [['Nora', 'I think the phone is the most important invention. You?'], ['Sen', '...']],
        olcut: ['En az iki buluş {the} + tekil isimle.', 'Bir hayvan türü {the} ile ya da çoğulla.', 'Bir çalgı ya da bir insan grubu: {the piano, the old}.'], ornek: 'I don’t agree. For me it’s the fridge. Without the fridge we’d eat soup every day. The bicycle is second. It’s cheap, and even the old can use it. The octopus has three hearts, but it can’t open a fridge. Well, maybe it can. It’s very clever!' },
      { id: 'o5', tur: 'sec', durum: 'Trende yan koltuktaki yolcuyla sohbet ediyorsun.', diyalog: [['Yolcu', 'Where are your neighbours from?'], ['Sen', 'Rome. ___ talk with their hands, just like us!']],
        secenek: ['Italians', ['Italian', 'Halkı anlatırken {-an} ile biten ad {-s} alır: {Italians}.'], ['An Italians', '{An} çoğulla gelmez: {Italians}.']],
        tr: 'Romalı. İtalyanlar da elleriyle konuşur, tıpkı bizim gibi!', neden: '{-an} ile biten halk adları sıradan isim gibi {-s} alır.', ipucu: ['{the French} eksiz ama {Turks, Germans} nasıl?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'violin', fiil: 'learn / violin', durum: 'Gece on birde duvarın arkasından kedi miyavlamasına benzer bir ses geliyor.', diyalog: [['Sam', 'Is that a cat?'], ['Sen', 'No, my neighbour ___. It’s her first week.']], cevap: ['is learning the violin'],
        tani: { 'is learning violin': 'Amerika’da böyle de duyulur. Her yerde geçen kalıp {the} ile: {is learning the violin}.', 'learns the violin': 'Şu an süren bir şey: {is learning the violin}.', 'learning the violin': '{is} eksik: {is learning the violin}.', 'is learning a violin': 'Tek bir kemanı değil, çalmayı: {the violin}.' },
        tr: 'Yok, komşum keman öğreniyor. İlk haftası.', neden: '{learn the violin}: çalmayı öğrenmek, çalgı {the} ile.', ipucu: ['İlk haftası sürüyor: hangi zaman? Çalgının önünü de unutma.'] },
      { id: 'o7', tur: 'diz', durum: 'Belgesel bitti, Deniz öğrendiğini hemen paylaşıyor.', tr: 'Mavi balina yeryüzünün en büyük hayvanı.', parca: ['The blue whale', 'is', 'the biggest animal', 'on earth.'], sahte: ['Blue whale', 'are'],
        neden: 'Bütün tür anlatılıyor: {the blue whale}.', ipucu: ['Tek bir balina mı, bütün tür mü? Fiil tekil.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Belgesel sesi olma sırası sende. Doğada değil, evinde çekim yapıyorsun: evdeki bir hayvanı ya da bir aile bireyini vahşi bir tür gibi anlat.',
        olcut: ['En az üç kez {the} + tekil tür adı.', 'Bir buluş: {the fridge, the sofa ...}.', 'Bir {the} + sıfat grubu: {the young, the hungry}.'], ornek: 'The uncle is a large and quiet animal. It lives on the sofa and moves only at night. The uncle can hear the fridge from three rooms away. It eats cheese, cold rice and other people’s cake. The young are afraid of its voice, but the hungry follow it to the kitchen. In spring the uncle goes outside for ten minutes. Then it comes back and sleeps again. Please don’t feed it.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yaşadığın yerde kimlerin işi zor? Yaşlılar, gençler, işsizler, engelliler için ne eksik? Belediye başkanına kısa bir mesaj yaz.', kariyer: 'Bir yardım kuruluşu kuruyorsun. Kimler için, ne yapacak? Destek istemek için kısa bir tanıtım yaz.',
        olcut: ['En az üç {the} + sıfat grubu, {-s} olmadan.', 'Bu gruplarla çoğul fiil.', 'Tek bir kişi örneği, isimle: {an old man}.'], ornek: 'Hello! There isn’t one bench in our street. The old need a place to sit. An old man from my building rests on a flower pot! The young have nowhere to meet, so they stand outside the bakery. The disabled can’t get on the bus because the step’s too high. We don’t want a statue. We want three benches and a lower bus.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Yıl 2300. Müze rehberisin, bugünün eşyalarını anlatıyorsun: şemsiye, kumanda, çalar saat ... İnsanlar bunları neden icat etmişti?',
        olcut: ['Buluşlar {the} + tekil isimle.', 'En az bir geçmiş zaman: {invented, used, thought}.', 'Bir insan grubu ya da halk adı.'], ornek: 'Welcome! This is the umbrella. People invented the umbrella because they didn’t like water on their heads. Then they forgot it on buses. Next to it you can see the alarm clock. It was a small machine that made the tired angry. The remote control was very powerful. Families fought over it every evening, and the oldest always won.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Belgesellerde {The lion ...}, filmlerde {The Good, the Bad ...}, tabelalarda {for the elderly} geçer. Üç örnek bul ya da hatırla. {the} tek bir şeyi mi, bütün grubu mu gösteriyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Tür, buluş ya da grup olduğunu söyledim.', 'Kendi belgesel cümlemi kurdum.'], ornek: 'On the bus it says: These seats are for the elderly. It means all old people. In a film about animals I heard: The lion sleeps twenty hours a day. That’s not one lion. In a museum I read: the history of the wheel. My sentence: The student sleeps five hours and dreams about lions.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Life was very different before ___.', secenek: ['the internet', ['internet', 'Ağın adı {the} ile: {the internet}.'], ['an internet', 'Tek bir internet var, {an} olmaz: {the internet}.']], tr: 'İnternetten önce hayat çok farklıydı.', neden: 'Buluş ve tek bir ağ olarak hep {the internet}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'young', fiil: '? / young', cumle: 'This music isn’t only for ___. My grandfather loves it!', cevap: ['the young', 'young people', 'the young people'], tani: { young: 'Sıfat tek başına grup olmaz: {the young}.', 'the youngs': 'Sıfat {-s} almaz: {the young}.', youngs: 'Sıfat {-s} almaz: {the young}.' }, tr: 'Bu müzik yalnızca gençler için değil. Dedem bayılıyor!', neden: '{the} + sıfat: genç insanların hepsi.' },
      { id: 'h3', tur: 'sec', cumle: 'The French ___ hundreds of different cheeses.', secenek: ['make', ['makes', 'Bir halk çok kişidir: {The French make}.'], ['is making', 'Halk çoğul, üstelik bu genel bir bilgi: {make}.']], tr: 'Fransızlar yüzlerce çeşit peynir yapar.', neden: '{The French} çoğul özne sayılır, fiil {-s} almaz.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'tennis', fiil: 'play / tennis', cumle: 'We ___ every Saturday, and I always lose.', cevap: ['play tennis'], tani: { 'play the tennis': 'Çalgı {the} alır, spor almaz: {play tennis}.', 'plays tennis': '{We} ile yalın: {play tennis}.', 'play a tennis': 'Spor adı yalın gelir: {play tennis}.' }, tr: 'Her cumartesi tenis oynarız, hep ben yenilirim.', neden: '{play the piano} ama {play tennis}: sporda {the} yok.' },
      { id: 'h5', tur: 'sec', cumle: 'I met ___ on the train. She taught me to say “good morning” in Japanese.', secenek: ['a Japanese woman', ['the Japanese', 'O bütün halk olurdu. Tek kişi: {a Japanese woman}.'], ['a Japanese women', '{a} tekil ister: {a Japanese woman}.']], tr: 'Trende Japon bir kadınla tanıştım. Bana Japonca “günaydın” demeyi öğretti.', neden: 'Tek kişi için sıfatın arkasına isim gelir.' },
      { id: 'h6', tur: 'diz', tr: 'Hastalar iyi bir doktora ihtiyaç duyar, iyi bir şakaya da.', parca: ['The sick', 'need', 'a good doctor', 'and', 'a good joke.'], sahte: ['needs', 'Sicks'], neden: '{The sick} çoğul grup: fiil {need}.' }
    ],

    uret: [
      function () {
        var o = al(TUR), bas = !o[0], d = 'the ' + o[1], y = o[1], s = o[2] + ' ' + o[1] + (/s$/.test(o[1]) ? 'es' : 's');
        if (bas) { d = buyuk(d); y = buyuk(y); s = buyuk(s); }
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[3]), secenek: [d, [y, 'Tekil sayılan isim çıplak kalmaz: {' + d + '}.'], [s, '{a} çoğulla gelmez, üstelik bütün tür anlatılıyor: {' + d + '}.']], tr: o[4], neden: 'Bütün tür ya da buluşun kendisi: {the} + tekil isim.' };
      },
      function () {
        var o = R.sec(GRUP), c = 'the ' + o[1], t = {};
        t[o[1]] = 'Sıfat tek başına grup olmaz: {' + c + '}.';
        t['the ' + o[1] + 's'] = 'Sıfat {-s} almaz: {' + c + '}.';
        t['a ' + o[1]] = 'Bir kişi değil, bütün grup: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: '? / ' + o[1], tani: t, cumle: o[0] + '___' + o[2], cevap: [c, o[1] + ' people', c + ' people'], tr: o[3], neden: '{the} + sıfat o insanların hepsini anlatır.' };
      },
      function () {
        var o = R.sec(HALK), c = 'The ' + o[0];
        return { tur: 'sec', cumle: '___' + o[1] + '.', secenek: [c, ['The ' + o[0] + (/(ch|sh|ss)$/.test(o[0]) ? 'es' : 's'), 'Bu halk adları ek almaz: {' + c + '}.'], [(/^I/.test(o[0]) ? 'An ' : 'A ') + o[0], 'Bir halk çok kişidir, fiil de çoğul: {' + c + '}.']], tr: o[2], neden: '{-sh, -ch, -ese, -ss}: {the} ile, eksiz ve çoğul.' };
      }
    ]
  });
})();
