/* Ünite 81: -'s ve of (my sister's phone, my parents' house, the end of the film, the garage door) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [sahip, 's ya da s', nesne, cümle başı, devam, TR] kişi ve hayvan: -'s */
  var KISI = {
    gunluk: [['my neighbour', '’s', 'cat', 'That’s ', '', 'O, komşumun kedisi.'], ['the children', '’s', 'room', 'Don’t go into ', '. It’s a jungle', 'Çocukların odasına girme. Orası orman.'], ['my parents', '’', 'house', 'We spent the weekend at ', '', 'Hafta sonunu annemlerin evinde geçirdik.'], ['Mina', '’s', 'birthday', 'Did you forget ', '?', 'Mina’nın doğum gününü mü unuttun?'], ['my sister', '’s', 'shoes', 'The puppy has eaten ', '', 'Yavru köpek ablamın ayakkabılarını yemiş.']],
    kariyer: [['the manager', '’s', 'office', 'Go straight to ', '', 'Doğruca müdürün odasına git.'], ['our customers', '’', 'names', 'We remember ', '', 'Müşterilerimizin adlarını aklımızda tutarız.'], ['the women', '’s', 'changing room', 'Where’s ', '?', 'Kadınların soyunma odası nerede?'], ['Sam', '’s', 'laptop', 'Somebody’s spilled tea on ', '', 'Biri Sam’in bilgisayarına çay dökmüş.'], ['my boss', '’s', 'chair', 'I accidentally sat in ', '', 'Yanlışlıkla patronumun sandalyesine oturdum.']]
  };
  /* [cümle başı, doğru, sapma1, sapma2, devam, TR] eşya: of */
  var ESYA = [['I don’t remember ', 'the name of the film', 'the film name of', 'the name the film', '', 'Filmin adını hatırlamıyorum.'], ['Write your name at ', 'the top of the page', 'the page of the top', 'the top the page', '', 'Adını sayfanın üstüne yaz.'], ['She was sitting at ', 'the back of the bus', 'the bus of the back', 'the back the bus', '', 'Otobüsün arkasında oturuyordu.'], ['I’ve found ', 'the cause of the problem', 'the problem of the cause', 'the cause the problem', '', 'Sorunun nedenini buldum.'], ['We left before ', 'the end of the match', 'the match of the end', 'the end the match', '', 'Maçın sonundan önce çıktık.'], ['He’s painted ', 'the roof of the old school', 'the old school of the roof', 'the roof the old school', '', 'Eski okulun çatısını boyadı.']];
  /* [cümle başı, zaman sözü, 's/s', nesne, devam, TR] */
  var ZAMAN = [['Have you read ', 'yesterday', '’s', 'newspaper', '?', 'Dünkü gazeteyi okudun mu?'], ['I’m nervous about ', 'tomorrow', '’s', 'exam', '.', 'Yarınki sınav için heyecanlıyım.'], ['', 'Today', '’s', 'soup', ' is lentil.', 'Bugünün çorbası mercimek.'], ['Do you know the date of ', 'next week', '’s', 'concert', '?', 'Gelecek haftaki konserin tarihini biliyor musun?'], ['I still laugh about ', 'last year', '’s', 'holiday', '.', 'Geçen yılki tatile hâlâ gülüyorum.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 81,
    slogan: 'Kedinin kuyruğu, sokağın sonu',
    kesif: {
      tur: 'sinif',
      giris: 'Türkçede hepsi “-nin”: kedinin, sokağın, annemin, filmin. İngilizcede iki ayrı yol var. Sahip **canlı mı, eşya mı**, önce ona bak.',
      soru: 'Sahip kim ya da ne?',
      etiketler: [['can', 'Kişi, hayvan'], ['esya', 'Eşya, yer, olay']],
      maddeler: [
        { f: 'kedinin kuyruğu', tr: 'Kapıya sıkışmış, kedi çok kızgın.', k: 'can', cumle: 'the cat’s tail', ipucu: 'Kuyruk kimin? Miyavlayan birinin.' },
        { f: 'sokağın sonu', tr: 'Fırın orada, ışığı yanıyor.', k: 'esya', cumle: 'the end of the street', ipucu: 'Sokak nefes alır mı?' },
        { f: 'ablamın telefonu', tr: 'Yine çalıyor, yine açmıyor.', k: 'can', cumle: 'my sister’s phone', ipucu: 'Sahibi bir insan.' },
        { f: 'filmin adı', tr: 'Dilinin ucunda ama gelmiyor.', k: 'esya', cumle: 'the name of the film', ipucu: 'Film bir kişi değil.' },
        { f: 'anne babamın evi', tr: 'İki kişi, tek ev, bol yemek.', k: 'can', cumle: 'my parents’ house', ipucu: 'İki sahip var. İkisi de insan.' },
        { f: 'merdivenin altı', tr: 'Kaybolan her şey orada.', k: 'esya', cumle: 'the bottom of the stairs', ipucu: 'Merdiven kimseye ait değil, kimse de değil.' }
      ],
      sonuc: 'Kişi ve hayvan için {’s}: {the cat’s tail}. Çoğul {-s} varsa yalnızca kesme: {my parents’ house}. Eşya, yer, olay için {of}: {the end of the street}.'
    },
    ogren: {
      sezdir: 'Buzdolabında bir kâğıt: {My sister’s cake.} Bir kardeş, bir pasta. Bir gün kesme işareti yer değiştirir: {My sisters’ cake.} Ses aynı, ama artık bütün kız kardeşler pastanın peşinde. İngilizcede kaç kişinin pastaya göz diktiğini o minicik işaret söyler.',
      mantik: [
        'Sahip kişi ya da hayvansa {’s}: {Ali’s car, the dog’s bed}. {-s} ile biten çoğulda yalnızca kesme: {my friends’ names}. Düzensiz çoğulda yine {’s}: {the children’s room, women’s shoes}. İki sahip varsa yalnızca sonuncusu alır: {Ece and Ali’s flat}.',
        'Eşya ve olaylarda çoğu zaman {of}: {the end of the film}. Tür söylüyorsan iki isim yan yana: {the car key, the garage door}. Yer ve kurumlarda ikisi de olur: {the city’s streets / the streets of the city}. Zaman sözleri {’s} alır: {today’s news, a week’s holiday}.'
      ],
      kurulum: [
        ['Tek kişi', 'my brother’s room', 'kişi + ’s + isim'],
        ['Çoğul -s', 'my brothers’ room', 'kişiler + ’ + isim'],
        ['Düzensiz çoğul', 'the children’s toys', 'children, women, people + ’s'],
        ['Eşya, olay', 'the price of the ticket', 'the ... of the ...'],
        ['Zaman', 'yesterday’s bread', 'zaman + ’s + isim']
      ],
      kullanim: [
        { ad: 'Kişi ve hayvan', ac: 'İsimden sonra {’s}, arkasında {the} yok.', gunluk: [['What’s your neighbour’s name?', 'Komşunun adı ne?']], kariyer: [['That was Nora’s idea, not mine.', 'O Nora’nın fikriydi, benim değil.']] },
        { ad: 'Çoğul sahipler', ac: 'Okunuşu aynı, yazımı başka.', gunluk: [['We’re staying at my grandparents’ house.', 'Büyükannemlerin evinde kalıyoruz.']], kariyer: [['The workers’ lunch is at twelve.', 'İşçilerin yemeği on ikide.']] },
        { ad: 'Eşya, olay, fikir', ac: '{of} ile, sıra Türkçenin tersi.', gunluk: [['What was the name of that song?', 'O şarkının adı neydi?']], kariyer: [['We talked about the cost of the project.', 'Projenin maliyetini konuştuk.']] },
        { ad: 'Yer ve kurum', ac: '{the city’s streets} da {the streets of the city} de duyulur; {’s} konuşmada daha kısadır.', gunluk: [['It’s the city’s oldest bakery.', 'Şehrin en eski fırını.']], kariyer: [['The company’s new office is by the sea.', 'Şirketin yeni ofisi deniz kenarında.']] },
        { ad: 'Zaman ve süre', ac: 'Günler, haftalar, süreler {’s} alır.', gunluk: [['Is this today’s bread?', 'Bu bugünün ekmeği mi?']], kariyer: [['I’ve got three weeks’ holiday.', 'Üç haftalık iznim var.']] }
      ],
      yazim: [
        ['my boss’s chair', 'Tekil isim -s ile bitse de ’s eklenir, “bosız” diye okunur.'],
        ['parents’ / parent’s', 'Aynı okunur. Kesme s’den sonraysa sahipler birden çok.']
      ],
      tuzaklar: [
        { yanlis: 'the phone of my sister', dogru: 'my sister’s phone', neden: 'Sahip kişiyse {of} ağır kaçar. Türkçedeki sıra burada işine yarar: önce sahip, sonra eşya.' },
        { yanlis: 'the film of the end', dogru: 'the end of the film', neden: '“Filmin sonu”nda film önde. {of} kurarken sıra döner: önce son, sonra film.' },
        { yanlis: 'my sister her car', dogru: 'my sister’s car', neden: '“Ablamın arabası”ndaki {-sı} eki seni {her} yazmaya iter. {’s} iki eki birden karşılar.' },
        { yanlis: 'the childrens’ room', dogru: 'the children’s room', neden: '{children} zaten çoğul, {-s} almaz. Bu yüzden kesme {s}’den önce gelir.' },
        { yanlis: 'the Ali’s car', dogru: 'Ali’s car', neden: '“Ali’nin arabası” belli bir araba diye {the} koyasın gelir. Kişi adı zaten belirler.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Is this your brother’s jacket?', durum: 'Partinin sonunda Nora elinde bir ceketle geldi. Ne soruyor?', secenekTr: true,
        secenek: ['Bu ceket kardeşinin mi?', ['Bu kardeşin mi?', 'Sorduğu şey {jacket}: kardeşinin ceketi.'], ['Kardeşin ceketli mi?', 'Ceketin sahibini soruyor: {your brother’s jacket}.']],
        tr: 'Bu, kardeşinin ceketi mi?', neden: '{brother’s jacket}: önce sahip, sonra eşya. Sıra Türkçedekiyle aynı.', ipucu: ['{brother} sonundaki {’s} hangi eke benziyor?', 'Elindeki şey cümlenin en sonunda söylendi.'] },
      { id: 'n2', tur: 'sec', durum: 'Masada çalan bir telefon var. Herkes birbirine bakıyor, sen kimin olduğunu biliyorsun.', cumle: 'That’s ___. She never answers it.',
        secenek: ['my sister’s phone', ['my sister phone', 'Sahibi {’s} ile bağlarsın: {my sister’s phone}.'], ['the my sister’s phone', '{my} varsa {the} gelmez: {my sister’s phone}.']],
        tr: 'O, ablamın telefonu. Hiç açmaz.', neden: 'Sahip bir kişi: kişi + {’s} + eşya.', ipucu: ['“Ablam-ın telefon-u”: iki ek, İngilizcede tek işaret.', 'Önce sahip, sonra eşya.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'end', fiil: '? / end / street', durum: 'Bir turist fırını soruyor. Sokağın ta sonunu gösterdin.', cumle: 'It’s at ___, next to the bank.', cevap: ['the end of the street', 'the end of this street'],
        tani: { 'end of the street': 'Belli bir son: {the end of the street}.', 'the end the street': 'Araya {of} girer: {the end of the street}.', 'the street is end': 'Eşya ve yerlerde {of} daha doğal: {the end of the street}.', 'the street of the end': 'Önce son, sonra neyin sonu: {the end of the street}.', 'the end of street': 'Sokak da belli: {of the street}.' },
        tr: 'Sokağın sonunda, bankanın yanında.', neden: 'Sokak bir kişi değil: {the end of the street}. Sıra Türkçenin tersi.', ipucu: ['Sokak canlı değil. Hangi yol: {’s} mi, {of} mu?', 'Önce “son”, sonra “sokak”.'] },
      { id: 'n4', tur: 'diz', durum: 'Annen telefonda, bayramda nerede olacağınızı soruyor.', tr: 'Büyükannemlerin evinde kalacağız.', parca: ['We’re going to stay', 'at', 'my grandparents’', 'house.'], sahte: ['my grandparents', 'of'],
        neden: 'İki sahip, {-s} zaten var: yalnızca kesme eklenir.', ipucu: ['Sahipler kaç kişi?', 'Çoğul {-s} üstüne bir {s} daha gelmez.'] },
      { id: 'n5', tur: 'sec', durum: 'Ayağının altında plastik bir dinozor. Zıpladın, odanın kapısını gösterdin.', cumle: 'Ouch! Please put these in ___!',
        secenek: ['the children’s room', ['the childrens’ room', '{children} zaten çoğul, {-s} almaz: {the children’s room}.'], ['the children room', 'Sahibi {’s} ile bağlarsın: {the children’s room}.']],
        tr: 'Ay! Lütfen bunları çocukların odasına koy!', neden: 'Düzensiz çoğullar {’s} alır: {children’s, women’s, people’s}.', ipucu: ['{children} sonunda çoğul {-s} var mı?', 'Çoğul eki yoksa kesme nerede durur?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'Ali', fiil: '? / car', durum: 'Kapının önünde kırmızı bir araba, içinde uyuyan bir köpek. Sahibi en yakın arkadaşın Ali.', cumle: 'That’s ___, and that’s his dog.', cevap: ['Ali’s car'],
        tani: { 'ali car': 'Sahibi {’s} ile bağlarsın: {Ali’s car}.', 'the car of ali': 'Sahip kişiyse {’s}: {Ali’s car}.', 'the ali is car': 'Kişi adının önüne {the} gelmez: {Ali’s car}.', 'ali his car': '{’s} iki eki de karşılar, {his} gerekmez: {Ali’s car}.' },
        tr: 'O, Ali’nin arabası, bu da köpeği.', neden: 'Kişi adı + {’s} + eşya, başında {the} yok.', ipucu: ['Kişi adının sonuna ne eklenir?', 'İki kelime yeter.'] },
      { id: 'n7', tur: 'sec', durum: 'Fırındasın. Raftaki ekmeğe dokundun, taş gibi.', cumle: 'Excuse me, is this ___?',
        secenek: ['yesterday’s bread', ['yesterday bread', 'Zaman sözleri de {’s} alır: {yesterday’s bread}.'], ['the bread of yesterday’s', 'Tek {’s} yeter ve zaman öne geçer: {yesterday’s bread}.']],
        tr: 'Affedersiniz, bu dünkü ekmek mi?', neden: '“Dünkü, bugünkü, yarınki”: {yesterday’s, today’s, tomorrow’s}.', ipucu: ['“-ki” ekini hangi işaret karşılar?', '{today’s news} hiç duydun mu?'] },
      { id: 'n8', tur: 'diz', durum: 'Kitap elinde, gözlerin kapanıyor. Deniz sana bakıyor.', tr: 'Kitabın adını beğendim ama kendisi çok sıkıcı.', parca: ['I like', 'the name', 'of the book,', 'but it’s', 'really boring.'], sahte: ['the book', 'book name'],
        neden: 'Kitap bir eşya: {the name of the book}.', ipucu: ['Önce “ad”, sonra neyin adı.', 'Kitap canlı değil: {of}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'neighbour', fiil: '? / neighbour / cat', durum: 'Pencerende tekir bir kedi oturuyor, çok rahat görünüyor. Yan dairede tek başına yaşayan bir komşun var.', diyalog: [['Sam', 'I didn’t know you had a cat!'], ['Sen', 'I don’t. That’s ___. He comes here for breakfast.']], cevap: ['my neighbour’s cat', 'our neighbour’s cat'],
        tani: { 'my neighbour cat': 'Sahibi {’s} ile bağlarsın: {my neighbour’s cat}.', 'the cat of my neighbour': 'Sahip kişiyse {’s} daha doğal: {my neighbour’s cat}.', 'my neighbours\' cat': 'O birden çok komşu olurdu. Tek komşu: {my neighbour’s cat}.', 'my neighbours cat': 'Kesme işareti unutulmuş: {my neighbour’s cat}.' },
        tr: 'Yok ki. O, komşumun kedisi. Kahvaltıya bize geliyor.', neden: 'Kedinin tek bir sahibi var. Sahip kişi olunca {of} yerine {’s} gelir.', ipucu: ['Tek komşu var. Kesme {s}’den önce mi, sonra mı?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi apartman girişinde aynı kapıyı gösteriyor.', diyalog: [['Ece', 'That’s my brother’s flat.'], ['Kerem', 'That’s my brothers’ flat.']],
        secenek: ['Ece’nin bir kardeşi, Kerem’in birden çok kardeşi orada oturuyor.', ['Kerem’in bir kardeşi, Ece’nin birden çok kardeşi orada oturuyor.', 'Kesme {s}’den sonraysa sahipler çok. Bu Kerem’in cümlesi.'], ['İkisinin de tek kardeşi var.', 'Kerem’in yazısında kesme {s}’den sonra: birden çok kardeş.']],
        tr: 'Ece: O, kardeşimin dairesi. Kerem: O, kardeşlerimin dairesi.', neden: 'Sesleri aynı, yazıda kesmenin yeri kaç kişi olduğunu söyler.', ipucu: ['Kesmeden önceki kelimeyi tek başına oku.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'top', fiil: '? / top / stairs', durum: 'Mina’nın gözlüğü yine kayıp. Sen onu en üst basamakta gördün.', diyalog: [['Mina', 'Have you seen my glasses?'], ['Sen', 'Yes, they’re at ___. Don’t step on them!']], cevap: ['the top of the stairs'],
        tani: { 'top of the stairs': 'Belli bir yer: {the top of the stairs}.', 'the stairs top': 'Eşyalarda {of}: {the top of the stairs}.', 'the top the stairs': 'Araya {of} girer: {the top of the stairs}.', 'the stairs\' top': 'Merdiven kişi değil: {the top of the stairs}.', 'the top of stairs': 'Merdiven de belli: {the stairs}.' },
        tr: 'Evet, merdivenin başındalar. Üstlerine basma!', neden: 'Merdivenin sahibi olmaz, bir parçası olur. Eşyanın üstü, sonu, arkası {of} ile söylenir.', ipucu: ['Merdiven bir eşya. Önce “üst”, sonra neyin üstü.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora bir aile yemeğine ilk kez geliyor, evdeki her şeyin sahibini soruyor: bu kimin sandalyesi, kimin bardağı, kimin odası?', diyalog: [['Nora', 'Whose chair is this? And whose dog is that?'], ['Sen', '...']],
        olcut: ['En az üç {’s} ya da {s’}, kişi ve hayvanla.', 'En az bir {the ... of the ...}, eşyayla.', 'Bir zaman sözü: {today’s, yesterday’s}.'], ornek: 'That’s my grandfather’s chair, so don’t sit there. Sit at the end of the table, next to me. The dog is my cousins’ dog, but it thinks it’s mine. This is today’s soup, and that’s yesterday’s rice. My uncle’s glass is the big one. He says it’s for water!' },
      { id: 'o5', tur: 'sec', durum: 'Sam yeni evlilerin kapısındaki posta kutusuna bakıyor.', diyalog: [['Sam', 'Is this the right flat?'], ['Sen', 'Yes, it’s ___. Look, both names are here.']],
        secenek: ['Ece and Ali’s flat', ['Ece’s and Ali flat', 'İki sahibin tek evi varsa {’s} sonuncuda: {Ece and Ali’s flat}.'], ['Ece and Ali flat', 'Sahipleri {’s} bağlar: {Ece and Ali’s flat}.']],
        tr: 'Evet, Ece’yle Ali’nin dairesi. Bak, iki ad da burada.', neden: 'Ortak bir ev: {’s} yalnızca son ada gelir.', ipucu: ['“Ece’yle Ali-nin”: Türkçede ek kaç kez geliyor?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'tomorrow', fiil: 'tomorrow / meeting', durum: 'Akşam mesaisi. Kerem çoktan montunu giymiş, telefonuyla oynuyor.', diyalog: [['Müdür', 'Are you ready for ___?'], ['Kerem', 'What meeting?']], cevap: ['tomorrow’s meeting'],
        tani: { 'tomorrow meeting': 'Zaman sözü {’s} alır: {tomorrow’s meeting}.', 'the meeting of tomorrow': 'Zaman öne geçer: {tomorrow’s meeting}.', 'the tomorrow is meeting': 'Başına {the} gelmez: {tomorrow’s meeting}.' },
        tr: 'Yarınki toplantıya hazır mısın?', neden: '“Yarınki toplantı” derken zaman, sahibi gibi davranır. Zaman kelimesi de {’s} alır: {tomorrow’s}.', ipucu: ['“-ki” ekini {’s} karşılar. Önce zaman, sonra toplantı.'] },
      { id: 'o7', tur: 'diz', durum: 'Kuzenin sana eski bir fotoğraf uzattı, üstü lekeli.', tr: 'Bu, büyükbabamın ilk dükkânı.', parca: ['This', 'is', 'my grandfather’s', 'first', 'shop.'], sahte: ['my grandfather', 'the'],
        neden: 'Sahip + {’s}, sonra sıfat, sonra isim. Araya {the} girmez.', ipucu: ['{’s} varsa isimden önce {the} gerekir mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Kayıp eşya bürosunda çalışıyorsun. Bugün gelen tuhaf eşyaları, nerede bulunduklarını ve tahminen kime ait olduklarını anlat.',
        olcut: ['En az dört {’s} ya da {s’}.', 'En az iki {the ... of the ...}.', 'Çoğul bir sahip: {the players’, the children’s}.'], ornek: 'Today’s first box is full of surprises. This is a pirate’s hat. We found it at the back of the bus. The number 12 driver’s sandwich is here, too, and it’s last week’s sandwich. Two women’s shoes arrived this morning, both for the left foot. Somebody left a baby’s spoon at the top of the tower. The football players’ socks are in a separate room, for good reasons. At the bottom of the box there’s a love letter. The writer’s name is on it, but I won’t tell you.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir aile albümünü birine telefonda anlat: kim kimin nesi, kimin evi, hangi fotoğraf nerede çekilmiş?', kariyer: 'Yeni gelen iş arkadaşına ofisi telefonda anlat: kimin masası nerede, hangi oda kimin, önemli şeyler nerede?',
        olcut: ['Kişilerde {’s}, çoğulda {s’}.', 'Yerlerde {of}: {the end of the corridor}.', 'En az bir düzensiz çoğul ya da zaman sözü.'], ornek: 'You’ll see Sam’s desk near the door. The plant isn’t his, it’s my boss’s. The kitchen’s at the end of the corridor. Don’t use the engineers’ coffee machine, please. They count the cups! Your room is next to the women’s changing room. Oh, and today’s lunch is on my desk, so help yourself.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir kesme işareti çalınmış! Dedektifsin. {my sisters room} yazısı yüzünden kaç kişi birbirine girdi, suçlu kim çıktı?',
        olcut: ['Hem {’s} hem {s’} geçiyor, anlam farkıyla.', 'Bir {of} kalıbı.', 'Olay çözülüyor.'], ornek: 'The note on the door said, “My sisters room”. Three sisters were shouting in front of it. “It’s my sister’s room, so it’s only mine,” said the oldest. “No, it’s my sisters’ room, so it’s ours,” said the others. I looked at the bottom of the note and saw a small hole. Someone had eaten the apostrophe! I followed the tail of a mouse behind the wardrobe. The mouse’s face was blue with ink.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dükkân tabelalarında {Women’s, Kids’}, menülerde {Chef’s salad}, filmlerde {the end of ...} geçer. Üç örnek bul ya da hatırla. Sahip kim, işaret nerede?',
        olcut: ['Gerçek örnekler yakaladım.', 'Sahibin kaç kişi olduğunu söyledim.', 'Kendi tabelamı yazdım.'], ornek: 'In a shop I saw: Women’s shoes. “Women” is plural without an “s”, so it’s apostrophe, then “s”. On a menu it says: Today’s soup. That’s time, not a person. On a door I read: Teachers’ room. More than one teacher! My sign for our kitchen: Grandma’s rules. No phones at the table.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'My ___ names are Ada and Defne. They’re twins.', secenek: ['cousins’', ['cousin’s', 'O tek kuzen olurdu. İki kuzen: {cousins’}.'], ['cousins', 'Sahiplik için kesme gerekir: {cousins’}.']], tr: 'Kuzenlerimin adları Ada ve Defne. İkizler.', neden: 'Çoğul {-s} + kesme: birden çok sahip.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'price', fiil: '? / price / ticket', cumle: '___ was higher than the price of my shoes!', cevap: ['The price of the ticket', 'The ticket price'], tani: { 'price of the ticket': 'Belli bir fiyat: {The price of the ticket}.', 'the price the ticket': 'Araya {of} girer: {The price of the ticket}.', 'the price of ticket': 'Bilet de belli: {the ticket}.' }, tr: 'Biletin fiyatı ayakkabılarımın fiyatından yüksekti!', neden: 'Eşyada {of}: {the price of the ticket}. İki isim yan yana da olur: {the ticket price}.' },
      { id: 'h3', tur: 'sec', cumle: 'I need a ___ sleep after this week.', secenek: ['good night’s', ['good night', 'Süre sözleri de {’s} alır: {a good night’s sleep}.'], ['good nights’', 'Tek bir gece: {a good night’s sleep}.']], tr: 'Bu haftadan sonra bana güzel bir gece uykusu lazım.', neden: 'Zaman ve süre {’s} ile bağlanır.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'dog', fiil: '? / dog / name', cumle: 'What’s ___? He’s so friendly!', cevap: ['your dog’s name', 'the dog’s name'], tani: { 'your dog name': 'Hayvanlar da {’s} alır: {your dog’s name}.', 'the name of your dog': 'Olur ama hayvanlarda da {’s} daha doğal: {your dog’s name}.', 'your dogs name': 'Kesme işareti unutulmuş: {your dog’s name}.' }, tr: 'Köpeğinin adı ne? Çok cana yakın!', neden: 'Hayvanlar kişi gibi: {the dog’s name, the cat’s tail}.' },
      { id: 'h5', tur: 'sec', cumle: 'Who’s got ___? I can’t open the car.', secenek: ['the car key', ['the cars key', 'Tür söylerken iki isim yan yana: {the car key}.'], ['the key car', 'Asıl şey sonda: {the car key}.']], tr: 'Araba anahtarı kimde? Arabayı açamıyorum.', neden: 'Eşyanın türü: isim + isim. Bunu bir önceki üniteden tanıyorsun.' },
      { id: 'h6', tur: 'diz', tr: 'Dünkü maçın sonunu kaçırdım.', parca: ['I missed', 'the end', 'of', 'yesterday’s', 'match.'], sahte: ['yesterday', 'the match'], neden: 'Maç bir olay: {the end of}. “Dünkü”: {yesterday’s}.' }
    ],

    uret: [
      function () {
        var o = al(KISI), c = o[0] + o[1] + ' ' + o[2];
        return { tur: 'sec', cumle: bitir(o[3] + '___' + o[4]), secenek: [c, [o[0] + ' ' + o[2], 'Sahibi kesme işareti bağlar: {' + c + '}.'], ['the ' + o[2] + ' ' + o[0], 'Önce sahip, sonra eşya: {' + c + '}.']], tr: o[5], neden: o[1] === '’' ? 'Çoğul {-s} zaten var, yalnızca kesme eklenir.' : 'Kişi ya da hayvan + {’s} + eşya.' };
      },
      function () {
        var o = R.sec(ESYA);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[4]), secenek: [o[1], [o[2], 'Önce parça ya da özellik, sonra {of} + bütün: {' + o[1] + '}.'], [o[3], 'Araya {of} girer: {' + o[1] + '}.']], tr: o[5], neden: 'Sahip bir eşya ya da olay: {the ... of the ...}.' };
      },
      function () {
        var o = R.sec(ZAMAN), c = o[1] + o[2] + ' ' + o[3], k = (o[1] + ' ' + o[3]).toLowerCase(), t = {};
        t[k] = 'Zaman sözü {’s} alır: {' + c + '}.';
        t['the ' + o[3] + ' of ' + o[1].toLowerCase()] = 'Zaman öne geçer: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].toLowerCase(), fiil: o[1].toLowerCase() + ' / ' + o[3], tani: t, cumle: o[0] + '___' + o[4], cevap: [c], tr: o[5], neden: '“-ki” eki yerine {’s}: {' + c + '}.' };
      }
    ]
  });
})();
