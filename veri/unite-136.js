/* Ünite 136: fiil + edat 5: in, into, with, to, on (believe in, crash into, fill with, belong to, concentrate on) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] in, into, with, to, on */
  var G1 = {
    gunluk: [['I ran ___ my neighbour at the airport. What a surprise!', 'into', 'on', 'Hesapta yokken karşılaşmak: {run into}.', 'at', 'Rastlamak: {run into}.', 'Havaalanında komşuma rastladım. Ne sürpriz!'], ['Children believe ___ dragons.', 'in', 'to', '“-e inanmak” {to} değil: {believe in}.', 'on', 'Varlığına inanmak: {believe in}.', 'Çocuklar ejderhalara inanır.'], ['He filled the bath ___ ice.', 'with', 'by', 'Malzeme {with} ile: {fill with}.', 'of', '{full of}, ama {fill with}.', 'Küveti buzla doldurdu.'], ['Does this umbrella belong ___ you?', 'to', 'with', 'Ait olmak {belong to}.', 'for', 'Ait olmak {belong to}.', 'Bu şemsiye senin mi?']],
    kariyer: [['We spent the whole budget ___ chairs.', 'on', 'for', 'Harcama {on} ile, “için” değil.', 'to', 'Harcama {on} ile.', 'Bütün bütçeyi sandalyelere harcadık.'], ['The course is divided ___ three parts.', 'into', 'to', 'Parçalara bölmek: {divide into}.', 'with', 'Parçalara bölmek: {divide into}.', 'Kurs üç bölüme ayrılıyor.'], ['Please concentrate ___ your own work.', 'on', 'to', 'Dikkat üstüne konur: {on}.', 'at', 'Dikkat üstüne konur: {on}.', 'Lütfen kendi işine odaklan.'], ['They provide every student ___ a laptop.', 'with', 'by', 'Verilen şey {with} ile: {provide with}.', 'of', 'Verilen şey {with} ile.', 'Her öğrenciye bir dizüstü veriyorlar.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] fiili ve edatını yaz */
  var G2 = [['The rain ___ snow.', 'turn / ?', ['turned into', 'turned to'], 'turned', 'Dönüşmek: {turn into}.', 'Yağmur kara dönüştü.'], ['I ___ dogs. Sorry, Rex!', 'prefer / cats', ['prefer cats to'], 'prefer cats than', '{prefer} {to} ister, {than} yok.', 'Kedileri köpeklere tercih ederim. Kusura bakma Rex!'], ['These boots ___ my grandfather. He was a farmer.', 'belong / ?', ['belonged to'], 'belonged', '“Dedeme ait”: {belong to}.', 'Bu çizmeler dedeme aitti. Çiftçiydi.'], ['A drone ___ our window last night.', 'crash / ?', ['crashed into'], 'crashed to', 'Çarpmak: {crash into}.', 'Dün gece penceremize bir drone çarptı.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] eşik mi, hedef mi? */
  var G3 = [['Can you translate this sign ___ Turkish?', 'into', 'at', 'Bir dilden öbürüne geçiş: {into}.', 'on', 'Bir dilden öbürüne geçiş: {into}.', 'Bu tabelayı Türkçeye çevirir misin?'], ['Cut the apple ___ quarters.', 'into', 'to', 'Parçalara: {cut into}.', 'with', '{with a knife} alet olurdu. Parçalara: {into}.', 'Elmayı dörde böl.'], ['He finally succeeded ___ opening the jar.', 'in', 'to', '{succeed in} + {-ing}, {to} yok.', 'at', '{succeed in} + {-ing}.', 'Sonunda kavanozu açmayı başardı.'], ['I walked ___ a glass door in front of everybody.', 'into', 'for', 'Çarpmak, içine girer gibi: {walk into}.', 'at', 'Çarpmak: {walk into}.', 'Herkesin önünde cam bir kapıya çarptım.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 136,
    slogan: 'Ağaca çarptı, hayaletlere inanır',
    kesif: {
      tur: 'tablo',
      giris: '{into} bir **değişim ya da çarpma**, {with} **birlikte ya da malzeme**, {to} **ait olduğu yer**. Pastayı eline al, ona neler olabileceğini dene.',
      gruplar: [['Ne oluyor?', ['bölmek', 'doldurmak', 'ait olmak']], ['Neyle ilgili?', ['pasta', 'oda']]],
      kur: function (s) {
        return [
          [{ parca: ['She ', ['cut', 'p-ing'], ' the cake ', ['into', 'p-s'], ' ', ['six pieces', 'p-be'], '.'], tr: 'Pastayı altı parçaya böldü.' }, { parca: ['They ', ['divided', 'p-ing'], ' the room ', ['into', 'p-s'], ' ', ['two parts', 'p-be'], '.'], tr: 'Odayı ikiye böldüler.' }],
          [{ parca: ['He ', ['filled', 'p-ing'], ' the cake ', ['with', 'p-s'], ' ', ['chocolate', 'p-be'], '.'], tr: 'Pastayı çikolatayla doldurdu.' }, { parca: ['Laughter ', ['filled', 'p-ing'], ' the room. It was filled ', ['with', 'p-s'], ' ', ['people', 'p-be'], '.'], tr: 'Kahkaha odayı doldurdu. Oda insan doluydu.' }],
          [{ parca: ['This cake ', ['belongs', 'p-ing'], ' ', ['to', 'p-s'], ' ', ['me', 'p-be'], '!'], tr: 'Bu pasta bana ait!' }, { parca: ['The room ', ['belongs', 'p-ing'], ' ', ['to', 'p-s'], ' ', ['my sister', 'p-be'], '.'], tr: 'Oda kız kardeşimin.' }]
        ][s[0]][s[1]];
      },
      sonuc: '{into}: çarpmak, bölmek, çevirmek ({crash into, cut into, translate into}). {with}: {fill with, provide with}. {to}: {belong to, happen to, prefer tea to coffee}. {in}: {believe in, specialise in}. {on}: {concentrate on, spend money on}.'
    },
    ogren: {
      sezdir: 'Araba ağaca çarptı: ağacın içine girer gibi, {crash into}. Kitap Türkçeye çevrildi: bir dilden çıkıp öbürüne girdi, {translate into}. Pasta altı parçaya bölündü, artık altı şey: {cut into}. {into} hep bir eşikten geçişi anlatır. Eşiği gördüysen edatı da buldun.',
      mantik: [
        'Ayırt eden soru: **Sonunda başka bir şeye mi dönüştü?** Dönüştüyse {into}: pasta dilim oldu, cümle başka dile geçti. İçini dolduruyor ya da eline veriyorsan {with}. Sahibine, hedefine bağlıyorsan {to}. Aklını ya da paranı üstüne koyuyorsan {on}.',
        '{into}: {crash into, bump into, run into, cut into, divide into, translate into, turn into}. {in}: {believe in, succeed in, specialise in}. {believe} + kişi “sözüne inanmak”, {believe in} + şey “varlığına ya da doğruluğuna inanmak”.',
        '{with}: {fill something with, provide somebody with, collide with}. {to}: {belong to, happen to, invite somebody to, prefer A to B}. {on}: {concentrate on, insist on, spend money on}. {prefer tea to coffee}: sevdiğin önde, {than} yok.'
      ],
      kurulum: [
        ['Çarpma, bölme', 'crash into a tree, cut into pieces', 'fiil + into'],
        ['Dil değiştirme', 'translate it into Turkish', 'translate + into'],
        ['Doldurmak', 'fill the glass with water', 'fill, provide + with'],
        ['Ait olmak', 'This belongs to me.', 'belong, happen + to'],
        ['Odak ve para', 'concentrate on it, spend money on it', 'concentrate, spend + on']
      ],
      kullanim: [
        { ad: 'İnanmak', ac: 'Varlığına, doğruluğuna: {believe in}.', gunluk: [['Do you believe in ghosts?', 'Hayaletlere inanır mısın?']], kariyer: [['We believe in this project.', 'Bu projeye inanıyoruz.']] },
        { ad: 'Çarpmak ve rastlamak', ac: '{crash into} çarpmak, {bump into} rastlamak da olur.', gunluk: [['I bumped into Nora at the market.', 'Pazarda Nora’ya rastladım.']], kariyer: [['The van crashed into our gate.', 'Kamyonet kapımıza çarptı.']] },
        { ad: 'Bölmek ve çevirmek', ac: 'Sonunda ne oldu? {into}.', gunluk: [['Cut the pizza into eight.', 'Pizzayı sekize böl.']], kariyer: [['Can you translate this into English?', 'Bunu İngilizceye çevirir misin?']] },
        { ad: 'Ait olmak ve tercih', ac: '{belong to}, {prefer A to B}.', gunluk: [['Who does this shoe belong to?', 'Bu ayakkabı kimin?']], kariyer: [['I prefer emails to phone calls.', 'E-postayı telefona tercih ederim.']] },
        { ad: 'Odaklanmak ve harcamak', ac: 'Dikkat ve para bir şeyin üstüne: {on}.', gunluk: [['He spends all his money on records.', 'Bütün parasını plaklara harcıyor.']], kariyer: [['I can’t concentrate on this report.', 'Bu rapora odaklanamıyorum.']] }
      ],
      yazim: [
        ['translate from ... into', 'Dil çifti: from Turkish into English. to da duyulur.'],
        ['spend time', 'Zamanda edat düşebilir: spend time reading, ama spend money on books.']
      ],
      tuzaklar: [
        { yanlis: 'The bus crashed to a wall.', dogru: 'The bus crashed into a wall.', neden: '“Duvara”daki “-a” {to} çağırır. Çarpmak içine girer gibi: {crash into}.' },
        { yanlis: 'This bag belongs me.', dogru: 'This bag belongs to me.', neden: '“Bana ait”: köprü şart, {belong to}. Durum fiili olduğu için {-ing} de almaz.' },
        { yanlis: 'I prefer tea than coffee.', dogru: 'I prefer tea to coffee.', neden: '{than} karşılaştırma sıfatlarıyla gelir. {prefer} ise {to} ister: sevdiğin önde.' },
        { yanlis: 'She spends a lot of money for shoes.', dogru: 'She spends a lot of money on shoes.', neden: '“Ayakkabı için” {for} çağırır. Para ayakkabının üstüne konur: {spend on}.' },
        { yanlis: 'Do you believe to ghosts?', dogru: 'Do you believe in ghosts?', neden: '“Hayaletlere”deki “-e” {to} değil. Varlığına inanmak {believe in}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Kerem dükkânın önünde kasketini düzeltiyor, yüzünde kocaman bir gülüş. Ne dedi?', dinle: 'I bumped into my old teacher this morning!',
        secenek: ['Eski öğretmenine rastlamış.', ['Eski öğretmenini aramış.', 'Aramak {look for} ya da {call}. {bump into}: hesapta yokken karşılaşmak.'], ['Eski öğretmeniyle kavga etmiş.', 'Kavga {argue with} olurdu. {bump into} burada karşılaşmak.']],
        tr: 'Bu sabah eski öğretmenime rastladım!', neden: '{bump into somebody}: tesadüfen karşılaşmak. Eşyaya ise çarpmak.', ipucu: ['Kerem gülüyor: canı yanmamış.', 'Planlanmamış bir karşılaşma.'] },
      { id: 'n2', tur: 'sec', durum: 'Kamp ateşi sönüyor. Ali feneri yüzüne tuttu, sesini kalınlaştırdı.', cumle: 'Do you believe ___ ghosts?',
        secenek: ['in', ['to', '“Hayaletlere”deki “-e” {to} değil. Varlığına inanmak: {believe in}.'], ['at', 'Varlığına inanmak: {believe in}.']],
        tr: 'Hayaletlere inanır mısın?', neden: '{believe in} + varlık, fikir. {believe somebody}: sözüne inanmak.', ipucu: ['Hayalet gerçekten var mı?', '{succeed} fiili de bu edatı alır.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'belong', fiil: 'belong / me', durum: 'Kayıp eşya bürosu. Görevli pembe bir tavuk şapkası kaldırdı.', cumle: 'Oh! That ___ me. It’s a long story.', cevap: ['belongs to'],
        tani: { 'belongs': '“Bana”: {belongs to me}.', 'belong to': '{that} ile {-s}: {belongs to}.', 'is belonging to': 'Durum fiili, {-ing} almaz: {belongs to}.', 'belongs with': 'Ait olmak {to} ile: {belongs to}.' },
        tr: 'Ah! O bana ait. Uzun hikâye.', neden: '{belong to} + kişi: ait olmak. Durum fiili, geniş zaman.', ipucu: ['Şapkanın sahibi sensin.', '{it, that} ile fiilin sonuna dikkat.'] },
      { id: 'n4', tur: 'diz', durum: 'Pasta geldi. Masada sekiz kişi, bir bıçak ve büyük bir gerilim var.', tr: 'Onu sekiz eşit parçaya böl.', parca: ['Cut it', 'into', 'eight', 'equal pieces.'], sahte: ['to', 'with'],
        neden: 'Sonunda ne oluyor? {cut into}: bir bütünden parçalara.', ipucu: ['Pasta eşikten geçip sekiz şey oluyor.', '“Parça-**ya**” {to} değil.'] },
      { id: 'n5', tur: 'sec', durum: 'Sınav salonu. Dışarıda düğün var, davul camı titretiyor.', cumle: 'I can’t concentrate ___ the questions!',
        secenek: ['on', ['to', '“Sorulara”daki “-a” {to} değil. Dikkat üstüne konur: {on}.'], ['at', 'Dikkat bir şeyin üstünde toplanır: {concentrate on}.']],
        tr: 'Sorulara odaklanamıyorum!', neden: '{concentrate on, focus on}: dikkatini üstüne vermek.', ipucu: ['Dikkatin bir masa gibi neyin üstünde duruyor?', '{depend} hangi edatı alıyordu?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'translate', fiil: 'translate / it', durum: 'Nora sana tuhaf bir şiir gösteriyor. Harfler yabancı, resim güzel.', cumle: 'Can you ___ English for me?', cevap: ['translate it into', 'translate it to'],
        tani: { 'translate into': 'Neyi? {translate it into English}.', 'translate it in': 'Bir dilden öbürüne geçiş: {translate it into}.', 'translate to it': 'Önce şey, sonra edat: {translate it into}.', 'translate it': 'Hangi dile? {translate it into English}.' },
        tr: 'Benim için İngilizceye çevirir misin?', neden: '{translate something into} + dil: öbür dile geçiş.', ipucu: ['Önce {it}, sonra hedef dil.', 'Bir dilden çıkıp öbürüne giriyor.'] },
      { id: 'n7', tur: 'sec', durum: 'Haberlerde bozuk bir çit ve üzgün bir inek görünüyor.', cumle: 'A bus full of clowns has crashed ___ a farm gate!',
        secenek: ['into', ['to', '“Kapıya”daki “-ya” {to} değil: {crash into}.'], ['on', 'Çarpmak içine girer gibi: {crash into}.']],
        tr: 'Palyaço dolu bir otobüs çiftlik kapısına çarptı!', neden: '{crash into, bump into, run into}: çarpma ya da karşılaşma.', ipucu: ['Otobüs kapının içine girdi.', 'Bölmek ve çevirmek de aynı edatı alır.'] },
      { id: 'n8', tur: 'diz', durum: 'Garson iki bardak getirdi, biri sıcak, biri soğuk.', tr: 'Çayı kahveye tercih ederim.', parca: ['I prefer', 'tea', 'to', 'coffee.'], sahte: ['than', 'from'],
        neden: '{prefer A to B}: sevdiğin önde, {than} yok.', ipucu: ['Sevdiğin içecek önce gelir.', 'Karşılaştırma var ama {than} yok.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'fill', fiil: 'fill / them', durum: 'Mina balonları şişirmek yerine musluğu açtı. Çocuklar bahçede bekliyor.', diyalog: [['Ece', 'What are you doing with those balloons?'], ['Mina', 'I’m ___ water! Hide!']], cevap: ['filling them with'],
        tani: { 'filling them by': 'Neyle? Malzeme {with} ile: {fill with}.', 'filling with': 'Neyi? {filling them with}.', 'filling them of': '{full of}, ama {fill with}.', 'fill them with': 'Şu an sürüyor: {filling them with}.' },
        tr: 'İçlerini suyla dolduruyorum! Saklan!', neden: '{fill something with}: neyle doldurduğun {with} ile.', ipucu: ['{full of} sıfattı. Fiilin edatı başka.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Parkta bir adam uçan daire gördüğünü anlattı. Mina ile Sam dönüyor.', diyalog: [['Mina', 'I believe him.'], ['Sam', 'I believe in him.']],
        secenek: ['Mina adamın sözüne inanıyor, Sam adama güveniyor, başaracağını düşünüyor.', ['Sam adamın sözüne inanıyor, Mina adama güveniyor, başaracağını düşünüyor.', '{believe somebody}: doğru söylüyor. Bunu söyleyen Mina.'], ['İkisi de adamın yalan söylediğini düşünüyor.', '{don’t} yok. İkisi de olumlu bir şey söylüyor.']],
        tr: 'Mina: Ona inanıyorum (doğru söylüyor). Sam: Ona güveniyorum (başarır).', neden: '{believe}: sözüne. {believe in}: kendisine, varlığına.', ipucu: ['Hangisi uçan daireyi de kabul ediyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'spend', fiil: 'spend / your money', durum: 'Ay sonu. Kerem’in banka hesabı üç lira, çantasında yeni bir drone var.', diyalog: [['Annesi', 'What did you ___ this time?'], ['Kerem', 'Only important things!']], cevap: ['spend your money on'],
        tani: { 'spend your money for': '“Ne için” {for} çağırır. Harcama {on} ile: {spend on}.', 'spend your money': 'Neye? Edat sonda kalır: {spend your money on}.', 'spent your money on': '{did} geçmişi taşıyor: {spend}.', 'spend your money to': 'Harcama {on} ile: {spend on}.' },
        tr: 'Bu sefer paranı neye harcadın? — Yalnızca önemli şeylere!', neden: '{spend money on something}. Soruda edat sona kaçar.', ipucu: ['{What ... on?} Edat en sonda.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora akşam komşunun arabasının neden senin çitinde olduğunu soruyor. Kim neye çarptı, ne kime ait, kim neye para harcadı?', diyalog: [['Nora', 'Why’s there a car in your garden?'], ['Sen', '...']], 
        olcut: ['{crash into} ya da {bump into}.', '{belong to} ya da {happen to}.', '{fill with, cut into, spend on, concentrate on} arasından biri.'], ornek: 'He was singing, so he couldn’t concentrate on the road. He crashed into my fence and then into the pond. Nothing happened to him, but the car’s filled with fish now. The car doesn’t belong to him. It belongs to his mother! He spent all his money on a new guitar, so he can’t pay. We cut the fence into small pieces for the fire. Do you want a fish?' },
      { id: 'o5', tur: 'sec', durum: 'Doktor kapıya yeni bir tabela astırdı. Hasta okumaya çalışıyor.', diyalog: [['Hasta', 'Are you a heart doctor?'], ['Doktor', 'No, I specialise ___ feet.']],
        secenek: ['in', ['on', 'Uzmanlık bir alanın içinde: {specialise in}.'], ['with', 'Uzmanlık bir alanın içinde: {specialise in}.']],
        tr: 'Hayır, benim uzmanlığım ayaklar.', neden: 'Doktor bir alanın içinde derinleşmiş. {in} bu alanı gösterir: {specialise in}.', ipucu: ['Bir alana girip orada kalmak.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'divide', fiil: 'divide / the flat', durum: 'Ev arkadaşların temizlik listesi yaptı. Kimse banyoyu istemiyor.', diyalog: [['Ali', 'How shall we do this?'], ['Ece', 'Let’s ___ four parts. One for each of us.']], cevap: ['divide the flat into'],
        tani: { 'divide the flat to': '“Dört parçaya”daki “-ya” {to} değil: {divide into}.', 'divide into the flat': 'Önce neyi, sonra {into}: {divide the flat into}.', 'divide the flat in': 'Buna da rastlarsın. Yerleşik kalıp {divide into}.', 'divide the flat with': 'Bölünen parçalar {into} ile.' },
        tr: 'Daireyi dörde bölelim. Herkese bir parça.', neden: '{divide something into}: önce bütün, sonra parçalar.', ipucu: ['{cut} pastada hangi edatı aldıysa.'] },
      { id: 'o7', tur: 'diz', durum: 'Sihirbaz şapkasına üfledi. Çocuklar nefesini tuttu.', tr: 'Kurbağa bir prense dönüştü.', parca: ['The frog', 'turned', 'into', 'a prince.'], sahte: ['to', 'with'],
        neden: '{turn into}: bir şeyden başka bir şeye geçiş.', ipucu: ['Kurbağa eşikten geçti, başka biri oldu.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir robot insan olmayı öğreniyor. İlk haftasında neye inandı, neye çarptı, parasını neye harcadı? Kendi ağzından yaz.', 
        olcut: ['İki {into}: {crash into, turn into, translate into, cut into}.', 'İki {to}: {belong to, happen to, prefer ... to}.', '{believe in} ve {spend on} ya da {concentrate on}.'], ornek: 'On Monday I crashed into a door. Humans open them first. On Tuesday I translated a baby’s words into English. It was one word: milk. A man cut a cake into pieces and gave me one. I put it in my pocket. I prefer oil to cake. I spent all my money on a warm hat, but my head doesn’t get cold. Does the moon belong to anybody? A child told me she believes in me. Something happened to my left eye. It filled with water.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına yeni hobini anlat: neye para harcıyorsun, neyi neye tercih ediyorsun, neye inanıyorsun?', kariyer: 'Şirketinin sitesi için kısa bir tanıtım yaz: hangi alanda uzman, neye inanıyor, neye odaklanıyor?', 
        olcut: ['{specialise in} ya da {believe in}.', '{concentrate on} ya da {spend on}.', '{prefer ... to, translate into, provide ... with} arasından biri.'], ornek: 'We’re a small team from Bursa, and we specialise in old books. We believe in paper! We translate forgotten stories into six languages. We concentrate on one book at a time, so it takes a while. We provide schools with free copies. We prefer slow work to big numbers. Last year a letter fell out of a book. It belonged to a sailor. We found his granddaughter.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir kumbara ile bir cüzdan konuşuyor. Biri biriktirmeyi, öbürü harcamayı seviyor.', 
        olcut: ['{spend on} iki kez.', '{believe in} ya da {prefer ... to}.', '{fill with} ya da {belong to}.'], ornek: 'Money box: Fill me with coins, and we’ll be rich! Wallet: He spent forty lira on a balloon today. Money box: A balloon? Wallet: It crashed into a tree. Money box: I believe in tomorrow. Wallet: I believe in ice cream. Money box: Do you prefer ice cream to a house by the sea? Wallet: What happened to the last box? Money box: We don’t talk about that.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Çeviri uygulamasında {Translate into}, müzede {This belongs to}, tariflerde {cut into slices} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Fiili edatıyla birlikte söyledim.', 'Kendi tarif cümlemi yazdım.'], ornek: 'My phone asks: Translate this page into Turkish? It goes from one language to another. A recipe says: Cut the bread into thick slices. One thing becomes many things. A game says: You bumped into a wall! My own recipe: Fill the bowl with chocolate. Concentrate on the spoon. Don’t share it.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'What’s happened ___ the garden? It was green yesterday!',  secenek: ['to', ['for', 'Olay bir şeyin başına gelir: {happen to}.'], ['at', 'Olay bir şeyin başına gelir: {happen to}.']],  tr: 'Bahçeye ne olmuş? Dün yemyeşildi!', neden: '{happen to}: başına gelmek.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'bump', fiil: 'bumped / a policeman', cumle: 'I tripped and ___ a policeman.', cevap: ['bumped into'],  tani: { 'bumped to': '“Polise”deki “-e” {to} değil: {bumped into}.', 'bumped': 'Çarpılan kişi {into} ile: {bumped into}.', 'bump into': '{tripped} geçmişte: {bumped into}.' },  tr: 'Ayağım takıldı, bir polise çarptım.', neden: '{bump into}: çarpmak ya da karşılaşmak.' },
      { id: 'h3', tur: 'sec', cumle: 'My father insists ___ driving at forty.',  secenek: ['on', ['to', '{insist} dayanır: {insist on} + {-ing}.'], ['in', '{insist} dayanır: {insist on} + {-ing}.']],  tr: 'Babam kırkla gitmekte ısrar ediyor.', neden: '{insist on, concentrate on, spend on}: {on} ailesi.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'spend', fiil: 'spent / 300 lira', cumle: 'He ___ a new hat for his cat.', cevap: ['spent 300 lira on'],  tani: { 'spent lira for': 'Harcama {on} ile: {spent on}.', 'spent lira': 'Neye? {spent 300 lira on}.', 'spend lira on': 'Olay geçmişte: {spent}.', 'spent lira to': 'Harcama {on} ile.' },  tr: 'Kedisine yeni bir şapka için 300 lira harcadı.', neden: '{spend money on} + şey ya da {-ing}.' },
      { id: 'h5', tur: 'sec', cumle: 'The hotel provided us ___ towels, but no water.',  secenek: ['with', ['by', 'Verilen şey {with} ile: {provide somebody with}.'], ['of', 'Verilen şey {with} ile.']],  tr: 'Otel bize havlu verdi ama su yoktu.', neden: '{provide somebody with something}: {fill} ile aynı edat.' },
      { id: 'h6', tur: 'diz', tr: 'Beni düğüne davet etmediler.', parca: ['They didn’t invite', 'me', 'to', 'the wedding.'], sahte: ['for', 'into'],  neden: '{invite somebody to} + etkinlik. {an invitation to} gibi.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Geçiş ve çarpma {into}, malzeme {with}, ait olma {to}, odak ve para {on}, inanç ve uzmanlık {in}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{prefer A to B}, {belong to}, {turn into}, {insist on}: edat fiilin parçası.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Sonunda başka bir şey oluyor ya da çarpıyorsa {into}. Türkçedeki “-e, -a” seni hep {to} edatına götürmesin.' };
      }
    ]
  });
})();
