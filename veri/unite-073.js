/* Ünite 73: the 1 (the sun, the same, the best; the sea, the radio; breakfast, Room 12) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, isim, devam, TR, neden] the ister */
  var THE = {
    gunluk: [['', 'moon', ' is huge tonight', 'Bu gece ay kocaman.', 'Bizim için tek bir ay var'], ['They live on ', 'top floor', '', 'En üst katta oturuyorlar.', 'Bir binanın tek en üst katı olur'], ['You’re wearing ', 'same socks', ' again', 'Yine aynı çorapları giyiyorsun.', '{same} hep {the} ister'], ['Stay out of ', 'sun', '. You’re already red', 'Güneşte durma. Zaten kızarmışsın.', 'Tek bir güneş var'], ['I love walking by ', 'sea', ' in winter', 'Kışın deniz kenarında yürümeye bayılırım.', '{the sea, the sky} hep böyle']],
    kariyer: [['You’re ', 'only person', ' who understands this machine', 'Bu makineden anlayan tek kişi sensin.', '{only} + isim “tek” demek'], ['We’re going to be ', 'first shop', ' in this street', 'Bu sokaktaki ilk dükkân olacağız.', 'Sıralamada {the first, the last}'], ['She made ', 'best offer', '', 'En iyi teklifi o yaptı.', '“En” hep {the} ister'], ['Read ', 'last page', ' again', 'Son sayfayı yeniden oku.', 'Bir metnin tek son sayfası olur'], ['We both had ', 'same idea', '', 'İkimizin de aklına aynı fikir geldi.', '{same} hep {the} ister']]
  };
  /* [cümle başı, doğru (yalın), devam, TR, neden] the istemez */
  var YOK = {
    gunluk: [['What did you have for ', 'breakfast', '?', 'Kahvaltıda ne yedin?', 'Öğün adları genelde yalın'], ['How many hours of ', 'TV', ' do you watch a day?', 'Günde kaç saat televizyon izliyorsun?', '{watch TV} kalıbı yalın'], ['What time do you usually have ', 'dinner', '?', 'Akşam yemeğini genelde kaçta yersin?', 'Öğün adları genelde yalın'], ['There are millions of stars in ', 'space', '', 'Uzayda milyonlarca yıldız var.', 'Uzay anlamındaki {space} yalın']],
    kariyer: [['The meeting’s in ', 'Room 12', '', 'Toplantı 12 numaralı odada.', 'İsim + sayı bir ad gibi davranır'], ['Your train leaves from ', 'Platform 5', '', 'Trenin 5. perondan kalkıyor.', 'İsim + sayı bir ad gibi davranır'], ['The answer’s on ', 'page 40', '', 'Cevap 40. sayfada.', 'İsim + sayı bir ad gibi davranır'], ['I only had an apple for ', 'lunch', '', 'Öğle yemeğinde yalnızca bir elma yedim.', 'Öğün adları genelde yalın']]
  };
  /* [ad, TR] en üstünlük: yaz */
  var EN = [['What’s ___ in your city?', 'old', 'oldest', 'building', 'Şehrindeki en eski bina hangisi?'], ['This is ___ of the year.', 'cold', 'coldest', 'day', 'Bu, yılın en soğuk günü.'], ['She lives in ___ in the street.', 'small', 'smallest', 'house', 'Sokaktaki en küçük evde oturuyor.'], ['He bought ___ in the shop.', 'cheap', 'cheapest', 'hat', 'Dükkândaki en ucuz şapkayı aldı.'], ['That was ___ of my life.', 'long', 'longest', 'night', 'Hayatımın en uzun gecesiydi.'], ['Which is ___ in the world?', 'high', 'highest', 'mountain', 'Dünyadaki en yüksek dağ hangisi?']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }
  function buyuk(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  T.unite({
    no: 73,
    slogan: 'Gökte bir ay, sofrada kahvaltı',
    kesif: {
      tur: 'sinif',
      giris: 'Pencereden bak, sonra sofraya, sonra biletine. Bu şeylerin hangisi {the} ile geziyor, hangisi {the} istemiyor? Kulağına güven.',
      soru: 'Önüne the gelir mi?',
      etiketler: [['the', 'the ile'], ['yok', 'the yok']],
      maddeler: [
        { f: '___ sky is grey today.', tr: 'Başını kaldırdın. Kaç gökyüzü var?', k: 'the', cumle: 'The sky is grey today.', ipucu: 'Tek olan, herkesin bildiği şeyler ne ister?' },
        { f: 'I had soup for ___ lunch.', tr: 'Öğle yemeği, her günkü gibi.', k: 'yok', cumle: 'I had soup for lunch.', ipucu: 'Öğün adları gündelik ve yalındır.' },
        { f: 'We’ve got ___ same bag!', tr: 'Havaalanında iki ikiz çanta.', k: 'the', cumle: 'We’ve got the same bag!', ipucu: '“Aynı” tek bir şeyi gösterir.' },
        { f: 'Go to ___ Gate 14.', tr: 'Uçağa binmek üzeresin, anons sana sesleniyor.', k: 'yok', cumle: 'Go to Gate 14.', ipucu: 'Kapının numarası var, artık adı gibi.' },
        { f: 'It’s ___ best soup in town.', tr: 'Kuyruk köşeyi dönmüş.', k: 'the', cumle: 'It’s the best soup in town.', ipucu: 'Kaç tane “en iyi” olur?' },
        { f: 'She never watches ___ TV.', tr: 'Ekranı değil, izlemeyi anlatıyor.', k: 'yok', cumle: 'She never watches TV.', ipucu: 'Duvardaki aletten mi söz ediyor, izlemekten mi?' }
      ],
      sonuc: '**Tek olan** {the} ister: {the sky, the same bag, the best soup}. **Öğünler, numaralı şeyler ve watch TV** istemez: {lunch, Gate 14, TV}.'
    },
    ogren: {
      sezdir: 'Gökyüzüne bakıp “Hangi ay?” diye soran olmaz. Bir tane var, hepimizin. İngilizce bu ortak bilgiyi {the} ile gösterir: {the moon, the sun, the sky, the world}. “En”li sözler de öyle: en uzun gece bir tanedir, {the longest night}.',
      mantik: [
        'Tek olduğu belli olanlar {the} alır: {the sun, the earth, the sky, the sea, the ground, the country(side)}; {the same, the only, the first, the last, the next}; “en”ler: {the best, the oldest}; bir şeyin ucu, ortası: {the top, the end, the middle}.',
        '{the} almayanlar: öğünler ({breakfast, lunch, dinner}), {watch TV}, uzay anlamında {space}, numaralı şeyler ({Room 12, Platform 5, page 40, size 38}). Sıfat gelirse öğün {a} alabilir: {a big breakfast}. Alet olan televizyon {the TV}: {Turn off the TV.} Radyo hep {the radio}.'
      ],
      kurulum: [
        ['Dünyada tek', 'The sun’s hot today.', 'the sun / the sky / the sea'],
        ['Aynı, tek, ilk', 'We live in the same street.', 'the same / the only / the first'],
        ['En', 'It’s the best day of my life.', 'the + en üstünlük'],
        ['Öğün', 'Dinner’s ready!', 'the yok'],
        ['Numara', 'I’m in Room 12.', 'isim + sayı, the yok']
      ],
      kullanim: [
        { ad: 'Doğadaki tekler', ac: '{the sea, the sky, the ground, the country}.', gunluk: [['The sea’s too cold.', 'Deniz fazla soğuk.'], ['He fell asleep on the ground.', 'Yerde uyuyakaldı.']], kariyer: [['We’re moving to the country.', 'Kırsala taşınıyoruz.']] },
        { ad: 'the same', ac: 'Hiç {a same} olmaz.', gunluk: [['Your coat’s the same colour as mine.', 'Paltonun rengi benimkiyle aynı.']], kariyer: [['We start at the same time every day.', 'Her gün aynı saatte başlarız.']] },
        { ad: 'cinema, theatre, radio', ac: 'Gidilen, dinlenen şeyler {the} ile.', gunluk: [['Let’s go to the cinema.', 'Sinemaya gidelim.']], kariyer: [['I heard it on the radio.', 'Radyoda duydum.']] },
        { ad: 'TV ve the TV', ac: 'İzlemek yalın, alet {the} ile.', gunluk: [['We watched TV all evening.', 'Bütün akşam televizyon izledik.'], ['Who broke the TV?', 'Televizyonu kim kırdı?']], kariyer: [['Can you move the TV to the left?', 'Televizyonu sola çeker misin?']] },
        { ad: 'Öğünler', ac: 'Yalın. Sıfat gelirse {a}.', gunluk: [['What’s for dinner?', 'Akşam yemeğinde ne var?'], ['We had a wonderful lunch.', 'Harika bir öğle yemeği yedik.']], kariyer: [['Shall we meet for lunch?', 'Öğle yemeğinde buluşalım mı?']] }
      ],
      yazim: [
        ['the end', 'Ünlü sesin önünde the, “dhi” gibi: the end, the only one.'],
        ['Room 12', 'Numaralı ad büyük harfle yazılır: Room, Gate, Platform. page ve size küçük kalır.']
      ],
      tuzaklar: [
        { yanlis: 'We have same problem.', dogru: 'We have the same problem.', neden: 'Türkçede “aynı” tek başına yeter. {same} hiçbir zaman {the} olmadan gezmez.' },
        { yanlis: 'What time do you have the breakfast?', dogru: 'What time do you have breakfast?', neden: '“Kahvaltıyı kaçta yaparsın?” derken {-yı} eki {the} çağırıyor gibi. Öğün adları yalın.' },
        { yanlis: 'My room is the Room 7.', dogru: 'My room is Room 7.', neden: 'Numara alınca isim özel ad gibi davranır, {the} düşer.' },
        { yanlis: 'It’s best film of the year.', dogru: 'It’s the best film of the year.', neden: 'Türkçede “en” yeter. İngilizcede “en”li sıfat {the} ile başlar.' },
        { yanlis: 'Astronauts live in the space.', dogru: 'Astronauts live in space.', neden: '“Uzayda” derken {space} yalın. {the space} “boş yer, aralık” gibi duyulur.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Dinner’s ready!', durum: 'Mutfaktan ses geldi, kaşıklar şıkırdıyor. Ne oldu?', secenekTr: true,
        secenek: ['Akşam yemeği hazır.', ['Akşam yemeği okunuyor.', '{ready} “hazır” demek, {read} ile ilgisi yok.'], ['Akşam yemeğine kimse gelmedi.', 'Olumsuz bir söz yok: {Dinner’s ready}.']],
        tr: 'Yemek hazır!', neden: 'Öğün adları genel konuşurken yalın gelir. {the dinner} belli bir yemekli davet gibi duyulurdu.', ipucu: ['{Dinner} önünde bir şey duydun mu?', '{ready} “hazır” demek. Bir çağrı bu.'] },
      { id: 'n2', tur: 'sec', durum: 'Kapıyı açtın. Komşunla göz göze geldiniz, sonra ceketlere baktınız.', cumle: 'Oh no! We’re wearing ___!',
        secenek: ['the same jacket', ['same jacket', '{same} hep {the} ister: {the same jacket}.'], ['a same jacket', '“Aynı” olan tek bir şeydir, birçoğundan biri değil. {a same} bu yüzden olmaz: {the same jacket}.']],
        tr: 'Olamaz! Aynı ceketi giymişiz!', neden: '“Aynı” tek bir modeli gösterir, bu yüzden {the}.', ipucu: ['“Aynı” Türkçede yalnız gezer. {same} de öyle mi?', '{a same} diye bir şey hiç duydun mu?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'old', fiil: 'old / tree', durum: 'Köy meydanı. Dede kocaman çınara eliyle vurdu.', cumle: 'This is ___ in the village. It’s 600 years old.', cevap: ['the oldest tree'],
        tani: { 'oldest tree': '“En”li sıfat {the} ister: {the oldest tree}.', 'the most old tree': 'Kısa sıfat {-est} alır: {the oldest tree}.', 'the old tree': '“En” anlamı kayboldu: {the oldest tree}.', 'an oldest tree': '“En” tektir: {the oldest tree}.', 'the older tree': '“En”: {the oldest tree}.' },
        tr: 'Bu, köyün en yaşlı ağacı. Altı yüz yaşında.', neden: 'Bir köyde “en yaşlı” ağaç tek: {the} + {-est}.', ipucu: ['“En” için sıfata ne eklenir?', '“En” olan tek bir tanedir. Önüne hangi kelime gelir?'] },
      { id: 'n4', tur: 'diz', durum: 'Otelin resepsiyonu. Anahtarı uzatan görevli gülümsedi.', tr: 'Odanız 9 numara, kahvaltı yedide.', parca: ['You’re in', 'Room 9,', 'and', 'breakfast', 'is at seven.'], sahte: ['the Room 9,', 'the breakfast'],
        neden: 'Numara odayı zaten belli ediyor, ayrıca {the} gerekmez. Öğün adları da yalın kalır.', ipucu: ['Numara alan oda bir ad gibi davranır.', 'Öğün adı gündelik konuşmada yalın gelir.'] },
      { id: 'n5', tur: 'sec', durum: 'Kampta sırtüstü yatıyorsunuz. Mina yukarıyı gösterdi.', cumle: 'Look at ___! It’s full of stars.',
        secenek: ['the sky', ['sky', 'Bir gökyüzü var, hepimiz biliyoruz: {the sky}.'], ['a sky', '{a sky} birçok gökyüzü varmış gibi duyulur. Tek olduğu için {the sky}.']],
        tr: 'Gökyüzüne bak! Yıldız dolu.', neden: 'Tek olduğu belli şeyler: {the sky, the moon, the sun}.', ipucu: ['Kaç gökyüzü var? Mina hangisini gösteriyor?', '{the sun, the moon} dediğin gibi.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'TV', fiil: 'watch / TV', durum: 'Bayram ziyareti. Dayın bütün gün aynı koltukta, gözü ekranda, tek kelime etmedi.', cumle: 'My uncle just ___ all day yesterday.', cevap: ['watched tv', 'watched television'],
        tani: { 'watched the tv': 'İzlemekten söz ederken yalın: {watched TV}.', 'watch tv': '{yesterday} geçmiş istiyor: {watched TV}.', 'watched a tv': 'Kalıp yalın: {watched TV}.', 'looked tv': 'Televizyon için fiil {watch}: {watched TV}.' },
        tr: 'Dayım dün bütün gün televizyon izledi.', neden: '{watch TV} kalıbında {the} yok. {the TV} alet olurdu.', ipucu: ['Aletten mi söz ediyorsun, izlemekten mi?', 'Dün oldu: fiilin geçmişi.'] },
      { id: 'n7', tur: 'sec', durum: 'Havaalanı. Kerem ekrana koşup geldi, nefes nefese.', cumle: 'We need ___. Run!',
        secenek: ['Gate 31', ['the Gate 31', 'Numaralı isim ad gibi davranır, {the} almaz: {Gate 31}.'], ['a Gate 31', 'Tek bir 31. kapı var ve adı bu: {Gate 31}.']],
        tr: 'Bize 31. kapı lazım. Koş!', neden: 'Numara kapıyı zaten tek yapıyor, {the} gerekmez: {Gate 31, Room 12, page 40}.', ipucu: ['Numara verilince o kapının adı oldu.', 'Kişi adının önüne {the} koyar mısın?'] },
      { id: 'n8', tur: 'diz', durum: 'Ece balkondan denize bakıyor, elinde havlu.', tr: 'Denizde yüzmek dünyanın en güzel şeyi.', parca: ['Swimming', 'in the sea', 'is', 'the best thing', 'in the world.'], sahte: ['best thing', 'in sea'],
        neden: 'Deniz de dünya da herkes için tek, “en iyi” de öyle. Tek olduğu bilinen şey {the} alır.', ipucu: ['Parçaların içinde üç tane {the} olacak.', '{Swimming} cümlenin öznesi, en başta durur.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'only', fiil: 'only / person', durum: 'Düğün bitti, pist boş. Ortada Kerem hâlâ dans ediyor.', diyalog: [['Sam', 'Has everybody gone home?'], ['Ece', 'Almost. Kerem’s ___ on the dance floor.']], cevap: ['the only person', 'the only one'],
        tani: { 'only person': '“Tek kişi”: {the only person}.', 'an only person': '{an only child} olur ama burada tek kalan kişi: {the only person}.', 'the alone person': '“Tek, biricik” {only}: {the only person}.', 'only the person': '{the} başa geçer: {the only person}.' },
        tr: 'Neredeyse. Pistteki tek kişi Kerem.', neden: '{only} + isim “biricik” demek ve {the} ister.', ipucu: ['“Tek, biricik” olan belli biridir. Başına ne gelir?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Tamirci iki kardeşe sordu: “Dün akşam ne yaptınız?”', diyalog: [['Ali', 'I watched TV.'], ['Mina', 'I watched the TV fall off the wall.']],
        secenek: ['Ali bir şeyler izlemiş, Mina aletin düşüşünü görmüş.', ['Mina bir şeyler izlemiş, Ali aletin düşüşünü görmüş.', '{the TV} alet. Onu söyleyen Mina.'], ['İkisi de aynı diziyi izlemiş.', 'Mina için {the TV} bir eşya: duvardan düşmüş.']],
        tr: 'Ali: Televizyon izledim. Mina: Televizyonun duvardan düşüşünü izledim.', neden: '{watch TV} etkinlik, {the TV} duvardaki alet.', ipucu: ['{the} varsa gözünün önüne bir eşya gelsin.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'end', fiil: '? / end / film', durum: 'Sinema çıkışı. Nora’nın gözleri şiş, mendili ıslak.', diyalog: [['Sen', 'Why are you crying?'], ['Nora', 'Because of ___. They all died!']], cevap: ['the end of the film', 'the end of the movie', 'the film’s end'],
        tani: { 'end of the film': 'Filmin tek sonu var: {the end of the film}.', 'the end of film': 'Film de belli: {the film}.', 'the end the film': 'Araya {of} girer: {the end of the film}.', 'the film end': '“Filmin sonu”: {the end of the film}.' },
        tr: 'Filmin sonu yüzünden. Hepsi öldü!', neden: 'Bir filmin tek bir sonu olur, hangisi olduğu belli. Bir şeyin başı, ortası, sonu {the} ile gelir.', ipucu: ['“Filmin sonu”: İngilizcede önce son, sonra film gelir.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora yaşadığın yeri merak ediyor. “En”leriyle, tekleriyle anlat: en eski, en iyi, tek, ilk, aynı ...', diyalog: [['Nora', 'What’s special about your town?'], ['Sen', '...']],
        olcut: ['En az üç “en”li sıfat {the} ile.', '{the same}, {the only} ya da {the first} geçiyor.', 'Bir öğün adı, {the} olmadan.'], ornek: 'It has the oldest bridge in the country and the worst parking in the world. We only have one bakery, but it makes the best bread. Everybody goes there at the same time, just before breakfast. The first bus comes at six and the last one at seven. The sea is five minutes away. My uncle is the only taxi driver, and he’s usually asleep.' },
      { id: 'o5', tur: 'sec', durum: 'Çocuk yarışması, süre akıyor. Kuzenin parmağını çoktan kaldırdı.', diyalog: [['Sunucu', 'Where do astronauts work?'], ['Kuzenin', 'In ___! My aunt wants to go there!']],
        secenek: ['space', ['the space', '{the space} “şu boşluk” demek olur. Uzayın kendisi yalın gelir: {in space}.'], ['a space', '{a space} “boş bir yer” olur: {in space}.']],
        tr: 'Uzayda! Teyzem oraya gitmek istiyor!', neden: 'Uzay anlamındaki {space} tek olsa da {the} almaz.', ipucu: ['{the sky, the moon} {the} ister, ama uzayın kendisi yalın gezer.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'time', fiil: 'same / time', durum: 'İki arkadaş telefonda birbirinin sözünü kesti.', diyalog: [['Deniz', 'Sorry, go on!'], ['Ali', 'No, you first. We always speak at ___.']], cevap: ['the same time', 'exactly the same time'],
        tani: { 'same time': '{same} hep {the} ister: {the same time}.', 'a same time': '{a same} olmaz: {the same time}.' },
        tr: 'Yok, önce sen. Hep aynı anda konuşuyoruz.', neden: '“Aynı” olan tek bir an var, o yüzden belli. {same} her zaman {the} ile gelir.', ipucu: ['“Aynı anda”: {same} önünde hep aynı kelimeyi ister.'] },
      { id: 'o7', tur: 'diz', durum: 'Öğretmen sınıfa girdi, kitabını havaya kaldırdı.', tr: 'Lütfen 40. sayfayı açın ve ilk soruya bakın.', parca: ['Open your books', 'at page 40', 'and look at', 'the first question.'], sahte: ['the page 40', 'first question.'],
        neden: 'Numaralı sayfa {the} almaz, {first} ise alır.', ipucu: ['{page 40} bir ad gibi yalın. Peki sıralama sözü {first}?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Kendi rekorlar kitabını yaz. Ailende, sokağında, dolabında kim ya da ne “en”? Kim ilk, kim son, kim tek?',
        olcut: ['En az dört “en”li sıfat {the} ile.', '{the first / the last / the only / the same} içinden ikisi.', 'Öğün ya da numara {the} olmadan.'], ornek: 'My sister has the longest hair in the family and the shortest temper. We all have dinner at the same time, but never at the same table. My father is the only person who likes cold soup for breakfast. The oldest thing in our fridge is a lemon from last summer. We live at number 9, and the people at number 11 have the same car, the same dog and the same name. My grandmother is always the first to arrive and the last to leave. The best cook is my brother, but he only cooks at midnight.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir tatil gününü sabahtan geceye anlat: öğünler, deniz ya da gökyüzü, oda numarası, izlediklerin.', kariyer: 'Bir iş gezisinin gününü sabahtan geceye anlat: öğünler, peron ya da kapı, oda numarası, son toplantı.',
        olcut: ['En az iki öğün adı {the} olmadan.', 'Bir numaralı isim: {Room 12, Gate 4}.', 'En az iki {the}: {the sea, the last train, the best ...}.'], ornek: 'I had breakfast at six because my train left from Platform 2 at seven. I read the news and slept. The first meeting was in Room 12, and it was the longest meeting of my life. We had a very late lunch by the sea. I caught the last train home. I didn’t have dinner, but I watched TV with a big bowl of olives.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Ay bir gün gökten iniyor, çünkü canı sıkılmış. Yeryüzünde ne yapar, kiminle konuşur, geri döner mi?',
        olcut: ['Doğadaki tekler {the} ile: {the moon, the sky, the sea, the ground}.', '{space} yalın.', 'Bir öğün adı {the} olmadan.'], ornek: 'One night the moon came down from the sky. It was lonely in space. It sat on the ground next to a baker and asked for breakfast. “You’re the first customer today,” he said. “And the brightest!” The sea stopped moving because it was so surprised. The dogs didn’t know what to sing to. In the end the moon went back, but it took ten loaves of bread. That’s why it gets bigger every month.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Film sonunda {The End}, havaalanında {Gate 14}, reklamlarda {the best ...} görürsün. Üç örnek bul ya da hatırla. {the} var mı, yok mu, neden?',
        olcut: ['Gerçek örnekler yakaladım.', '{the} olan ve olmayan birer örnek var.', 'Kendi reklamımı yazdım.'], ornek: 'At the airport I heard: Go to Gate 14. It has a number, so there’s no “the”. An old film says: The End. A film has only one end. On a box I read: The best tea in town. My advert: The worst singer in the world. Only tonight, in Room 3!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Write your name at ___ of the page.', secenek: ['the top', ['top', 'Sayfanın tek üstü var: {the top of the page}.'], ['a top', '{a top} bir bluz olur! {the top}.']], tr: 'Adını sayfanın en üstüne yaz.', neden: 'Bir şeyin tepesi, sonu, ortası: {the top, the end, the middle}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'cinema', fiil: '? / cinema', cumle: 'We went to ___ last night, but Sam slept through the film.', cevap: ['the cinema'], tani: { cinema: 'Gidilen yer {the} ile söylenir: {the cinema}.', 'a cinema': 'Alışılmış söyleyiş {go to the cinema}.' }, tr: 'Dün gece sinemaya gittik ama Sam film boyunca uyudu.', neden: '{go to the cinema, go to the theatre}: kalıp {the} ile.' },
      { id: 'h3', tur: 'sec', cumle: 'I never eat ___, but I’m always hungry by ten.', secenek: ['breakfast', ['the breakfast', '{the breakfast} belli bir sofrayı gösterir. Genel olarak öğün adı yalın gelir: {breakfast}.'], ['a breakfast', 'Sıfat yoksa {a} gelmez: {breakfast}.']], tr: 'Hiç kahvaltı etmem ama saat ona varmadan hep acıkırım.', neden: 'Öğün adları genel konuşurken yalın.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'radio', fiil: '? / radio', cumle: 'I heard my own song on ___ this morning!', cevap: ['the radio'], tani: { radio: '{TV} yalın olur ama {radio} {the} ister: {on the radio}.', 'a radio': 'Kalıp {on the radio}.' }, tr: 'Bu sabah radyoda kendi şarkımı duydum!', neden: '{on the radio} ama {on TV}.' },
      { id: 'h5', tur: 'sec', cumle: 'Do you take ___? These shoes are the last pair.', secenek: ['size 38', ['the size 38', 'Numara bedeni zaten belli eder, {the} gerekmez: {size 38}.'], ['size of 38', 'Türkçede de “38’in bedeni” demeyiz. Numara ismin hemen arkasına gelir: {size 38}.']], tr: '38 numara mı giyiyorsunuz? Bu ayakkabılar son çift.', neden: 'İsim + sayı yalın: {size 38, page 40}.' },
      { id: 'h6', tur: 'diz', tr: 'Harika bir öğle yemeği yedik.', parca: ['We', 'had', 'a', 'wonderful', 'lunch.'], sahte: ['the', 'did'], neden: 'Öğün yalındır ama sıfat gelince {a} alır: {a wonderful lunch}.' }
    ],

    uret: [
      function () {
        var o = al(THE), bas = !o[0], d = 'the ' + o[1], y = o[1], a = 'a ' + o[1];
        if (bas) { d = buyuk(d); y = buyuk(y); a = buyuk(a); }
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: [d, [y, o[4] + ': {' + d + '}.'], [a, 'Birçoğundan biri değil: {' + d + '}.']], tr: o[3], neden: o[4] + '.' };
      },
      function () {
        var o = al(YOK);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: [o[1], ['the ' + o[1], o[4] + ': {' + o[1] + '}.'], ['a ' + o[1], 'Burada {a} da gelmez: {' + o[1] + '}.']], tr: o[3], neden: o[4] + '.' };
      },
      function () {
        var o = R.sec(EN), c = 'the ' + o[2] + ' ' + o[3], t = {};
        t[o[2] + ' ' + o[3]] = '“En”li sıfat {the} ister: {' + c + '}.';
        t['the ' + o[1] + ' ' + o[3]] = '“En” anlamı eksik: {' + c + '}.';
        t['the most ' + o[1] + ' ' + o[3]] = 'Kısa sıfat {-est} alır: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: o[1] + ' / ' + o[3], tani: t, cumle: o[0], cevap: [c], tr: o[4], neden: '“En” tektir: {the} + {-est}.' };
      }
    ]
  });
})();
