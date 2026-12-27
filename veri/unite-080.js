/* Ünite 80: isim + isim (a bus driver, a toothbrush, a coffee cup / a cup of coffee, a three-hour journey) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, birleşik isim, ters hâli, of ile sapma, devam, TR] */
  var BIRLIK = {
    gunluk: [['There’s a ', 'bus stop', 'stop bus', 'stop of bus', 'near my house', 'Evimin yakınında bir otobüs durağı var.'], ['I’ve lost my ', 'door key', 'key door', 'key of door', 'again', 'Yine kapı anahtarımı kaybettim.'], ['She makes great ', 'tomato soup', 'soup tomato', 'soup of tomato', '', 'Harika domates çorbası yapar.'], ['We watched a ', 'football match', 'match football', 'match of football', 'in the rain', 'Yağmurda bir futbol maçı izledik.'], ['He never uses the ', 'kitchen table', 'table kitchen', 'table of kitchen', '', 'Mutfak masasını hiç kullanmaz.']],
    kariyer: [['She’s a ', 'taxi driver', 'driver taxi', 'driver of taxi', 'in Bursa', 'Bursa’da taksi şoförü.'], ['The ', 'office door', 'door office', 'door of office', 'is locked', 'Ofisin kapısı kilitli.'], ['I’ve got a ', 'job interview', 'interview job', 'interview of job', 'tomorrow', 'Yarın bir iş görüşmem var.'], ['We need a new ', 'coffee machine', 'machine coffee', 'machine of coffee', '', 'Yeni bir kahve makinesine ihtiyacımız var.'], ['He runs a small ', 'phone company', 'company phone', 'company of phone', '', 'Küçük bir telefon şirketi işletiyor.']]
  };
  /* [tanım, cevap, birinci isim (kök), sapmalar, TR] ilk isim tekil: yaz */
  var TEKIL = [['A shop that sells books is a ___.', 'bookshop', 'book', { 'books shop': 'İlk isim sıfat gibi davranır, tekil kalır: {bookshop}.', bookshops: '{a} var, tek bir dükkân: {bookshop}.', 'shop book': 'Asıl şey sonda durur: {bookshop}.' }, 'Kitap satan dükkâna kitapçı denir.', ['bookshop', 'book shop']], ['A brush for your teeth is a ___.', 'toothbrush', 'tooth', { teethbrush: 'İlk isim tekil kalır: {toothbrush}.', 'teeth brush': 'İlk isim tekil kalır: {toothbrush}.', brushtooth: 'Asıl şey sonda durur: {toothbrush}.' }, 'Dişler için olan fırçaya diş fırçası denir.', ['toothbrush', 'tooth brush']], ['A race for horses is a ___ race.', 'horse', 'horse', { horses: 'İlk isim tekil kalır: {horse race}.' }, 'Atların yarışına at yarışı denir.', ['horse']], ['A story about a ghost is a ___ story.', 'ghost', 'ghost', { ghosts: 'İlk isim tekil kalır: {ghost story}.' }, 'Hayaletli hikâyeye hayalet hikâyesi denir.', ['ghost']], ['A box for matches is a ___.', 'matchbox', 'match', { 'matches box': 'İlk isim tekil kalır: {matchbox}.', 'box match': 'Asıl şey sonda durur: {matchbox}.', 'box of matches': 'O içi dolu bir kutu olurdu. Kutunun türü: {matchbox}.' }, 'Kibrit için olan kutuya kibrit kutusu denir.', ['matchbox', 'match box']]];
  /* [cümle başı, sayı, birim tekil, isim, devam, TR] a three-hour journey */
  var OLCU = [['It’s a ', 'three', 'hour', 'journey', '', 'Üç saatlik bir yolculuk.'], ['We had a ', 'ten', 'minute', 'break', '', 'On dakikalık bir mola verdik.'], ['She climbed a ', 'ninety', 'metre', 'tower', ' on one foot', 'Doksan metrelik bir kuleye tek ayakla çıktı.'], ['They’ve got a ', 'five', 'year', 'plan', '', 'Beş yıllık bir planları var.'], ['I’m on a ', 'four', 'week', 'course', '', 'Dört haftalık bir kurstayım.'], ['He bought a ', 'two', 'metre', 'sofa', ' for a tiny room', 'Minicik bir odaya iki metrelik bir kanepe aldı.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return s.replace(/\s+$/, '') + '.'; }

  T.unite({
    no: 80,
    slogan: 'Sütlü çikolata mı, çikolatalı süt mü?',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı kelime bir önde, bir sonda. Yerini değiştir ve eline ne geçtiğine bak. Hangi kelime **asıl şeyi** söylüyor?',
      gruplar: [['Kelime', ['milk', 'garden', 'horse', 'coffee']], ['Yeri', ['önde', 'sonda']]],
      kur: function (s) {
        return [
          [{ parca: ['This is ', ['milk', 'p-s'], ' ', ['chocolate', 'p-ing'], '.'], tr: 'Bu sütlü çikolata. (Yersin.)' }, { parca: ['This is ', ['chocolate', 'p-s'], ' ', ['milk', 'p-ing'], '.'], tr: 'Bu çikolatalı süt. (İçersin.)' }],
          [{ parca: ['Shut the ', ['garden', 'p-s'], ' ', ['door', 'p-ing'], '.'], tr: 'Bahçe kapısını kapat. (Kapı.)' }, { parca: ['I want a ', ['roof', 'p-s'], ' ', ['garden', 'p-ing'], '.'], tr: 'Bir çatı bahçesi istiyorum. (Bahçe.)' }],
          [{ parca: ['We watched a ', ['horse', 'p-s'], ' ', ['race', 'p-ing'], '.'], tr: 'Bir at yarışı izledik. (Yarış.)' }, { parca: ['He bought a ', ['race', 'p-s'], ' ', ['horse', 'p-ing'], '.'], tr: 'Bir yarış atı aldı. (At.)' }],
          [{ parca: ['I broke a ', ['coffee', 'p-s'], ' ', ['cup', 'p-ing'], '.'], tr: 'Bir kahve fincanı kırdım. (Fincan, belki boş.)' }, { parca: ['I drank a ', ['cup', 'p-ing'], ' of ', ['coffee', 'p-s'], '.'], tr: 'Bir fincan kahve içtim. (İçinde kahve var.)' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Asıl şey hep **sonda** durur, öndeki kelime onun türünü söyler: {milk chocolate} bir çikolata, {chocolate milk} bir süttür. Türkçedeki “at yarışı, yarış atı” gibi.'
    },
    ogren: {
      sezdir: 'Bu konuda Türkçe senden yana. “Otobüs durağı, diş fırçası, iş görüşmesi”: önce tür, sonra asıl şey. İngilizce de aynı sırayı kullanır: {bus stop, toothbrush, job interview}. Tek fark o küçük “-ı, -sı” eki. İngilizce onu atar, iki ismi yan yana bırakır.',
      mantik: [
        'İki isim yan yana gelince birincisi sıfat gibi davranır, asıl şey ikincisidir: {a taxi driver} bir şofördür. Bu yüzden ilk isim çoğul anlam taşısa da **tekil** kalır: {a bookshop, a toothbrush, a horse race}. {a sports shop, a clothes shop} gibi birkaç kalıp dışında.',
        'Sayı + birim de öne geçince tekil kalır ve tireyle bağlanır: {a three-hour journey, a ten-year-old boy, a fifty-euro note}. Ama arkasında isim yoksa çoğul: {The journey takes three hours. She’s ten years old.} Kap ile içindeki karışmasın: {a wine glass} bardak, {a glass of wine} içinde şarap olan bardak.'
      ],
      kurulum: [
        ['Tür + asıl şey', 'a bus driver, a road sign', 'isim + isim'],
        ['İlk isim tekil', 'a shoe shop, an apple pie', 'çoğul anlam, tekil biçim'],
        ['Sayı + birim', 'a two-hour film', 'sayı-birim (tekil) + isim'],
        ['Yaş', 'a five-year-old girl', 'sayı-year-old + isim'],
        ['Kap ve içindeki', 'a tea cup / a cup of tea', 'boş kap / dolu kap']
      ],
      kullanim: [
        { ad: 'Meslek ve yer', ac: 'Türkçedeki “otobüs durağı” gibi, ama ek almadan yan yana. Asıl şey sonda durur.', gunluk: [['Is there a bus stop near here?', 'Yakında otobüs durağı var mı?']], kariyer: [['My brother’s a hotel manager.', 'Kardeşim otel müdürü.']] },
        { ad: 'Yemek', ac: 'Öndeki malzeme, sondaki yemek.', gunluk: [['Grandma’s apple pie is dangerous.', 'Büyükannemin elmalı turtası tehlikeli.']], kariyer: [['Today’s special is fish soup.', 'Günün yemeği balık çorbası.']] },
        { ad: 'Süre, uzunluk, tutar', ac: 'Öne geçince birim tekil.', gunluk: [['We had a six-hour delay.', 'Altı saat rötar yaptık.']], kariyer: [['It’s a two-day course.', 'İki günlük bir kurs.']] },
        { ad: 'Yaş', ac: 'İsim gelirse tekil ve tireli.', gunluk: [['A four-year-old boy fixed my phone.', 'Dört yaşında bir oğlan telefonumu düzeltti.']], kariyer: [['They sell a twenty-year-old cheese.', 'Yirmi yıllık bir peynir satıyorlar.']] },
        { ad: 'Üç isim ve fazlası', ac: 'Asıl şey yine en sonda.', gunluk: [['Where’s the kitchen door key?', 'Mutfak kapısının anahtarı nerede?']], kariyer: [['The hotel reception desk is on the left.', 'Otelin danışma masası solda.']] }
      ],
      yazim: [
        ['bookshop / bus stop', 'Bazısı bitişik, bazısı ayrı yazılır. Emin değilsen sözlüğe bak.'],
        ['BUS stop', 'Vurgu çoğu zaman ilk isimde: BUS stop, TOOTHbrush.']
      ],
      tuzaklar: [
        { yanlis: 'a teeth brush', dogru: 'a toothbrush', neden: 'Bir sürü diş var ama ilk isim tekil kalır. Türkçede de “dişler fırçası” demezsin.' },
        { yanlis: 'the key of the car', dogru: 'the car key', neden: '“Arabanın anahtarı”nı {of} ile çevirmek yorucu durur. Tür söylerken iki ismi yan yana koy.' },
        { yanlis: 'a three-hours journey', dogru: 'a three-hour journey', neden: 'Birim öne geçince sıfat gibi olur, {-s} düşer. {The journey takes three hours} derken durur.' },
        { yanlis: 'My son is five year old.', dogru: 'My son is five years old.', neden: 'Arkasında isim yok, o yüzden çoğul: {years}. İsim gelirse {a five-year-old boy}.' },
        { yanlis: 'I’d like a coffee cup, please.', dogru: 'I’d like a cup of coffee, please.', neden: 'Garson sana boş bir fincan getirir! İçindeki kahveyi istiyorsan {a cup of coffee}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'She’s bought a race horse.', durum: 'Telefonda Nora teyzesini anlatıyor, sesi yarı şaşkın. Teyzesi ne almış?', secenekTr: true,
        secenek: ['Bir yarış atı.', ['At yarışı bileti.', 'Asıl şey sonda: {horse}. {a horse race} yarış olurdu.'], ['Bir oyuncak at.', 'Oyuncak {toy} ile söylenir. Öndeki kelime {race}: yarış atı.']],
        tr: 'Bir yarış atı almış.', neden: 'Sondaki kelime asıl şeyi söyler: {race horse} bir attır.', ipucu: ['İki kelimeden hangisi en sonda?', '“Yarış atı, at yarışı”: Türkçede de sıra anlamı değiştirir.'] },
      { id: 'n2', tur: 'sec', durum: 'Ece kapıda, cepleri boş, çantası yerde.', cumle: 'Oh no! I’ve lost my ___!',
        secenek: ['house keys', ['keys house', 'Asıl şey sonda durur: {house keys}.'], ['houses key', 'İlk isim tekil kalır: {house keys}.']],
        tr: 'Eyvah! Ev anahtarlarımı kaybettim!', neden: 'Önce tür ({house}), sonra asıl şey ({keys}).', ipucu: ['“Ev anahtarı”: Türkçedeki sırayı koru.', 'Kaybolan şey ev mi, anahtar mı? O sona gider.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'tooth', fiil: '? + brush', durum: 'Bavulu açtın, pijama var, terlik var, dişler için bir şey yok.', cumle: 'I’ve forgotten my ___!', cevap: ['toothbrush', 'tooth brush'],
        tani: { 'teeth brush': 'İlk isim tekil kalır: {toothbrush}.', teethbrush: 'İlk isim tekil kalır: {toothbrush}.', 'brush of teeth': 'İki isim yan yana, {of} olmadan: {toothbrush}.', 'tooths brush': 'İlk isim tekil ve eksiz: {toothbrush}.', brush: 'Hangi fırça? Diş fırçası: {toothbrush}.' },
        tr: 'Diş fırçamı unuttum!', neden: 'Bütün dişler için ama ilk isim tekil: {tooth} + {brush}.', ipucu: ['“Diş” kelimesinin tekili ne?', '“Dişler fırçası” demezsin, değil mi?'] },
      { id: 'n4', tur: 'diz', durum: 'Bavulunla kaldırımda duruyorsun, yağmur başladı. Yaşlı bir teyzeye soruyorsun.', tr: 'Buralarda bir otobüs durağı var mı?', parca: ['Is there', 'a', 'bus', 'stop', 'near here?'], sahte: ['of', 'buses'],
        neden: 'İki isim yan yana, araya hiçbir şey girmez: {bus stop}.', ipucu: ['Otobüs durağı bir otobüs mü, bir durak mı?', 'İlk isim tekil kalır.'] },
      { id: 'n5', tur: 'sec', durum: 'Uçaktasın, hostes elinde sıcak bir demlikle yaklaşıyor. Susadın.', cumle: 'Could I have ___, please?',
        secenek: ['a cup of tea', ['a tea cup', 'Boş fincan gelir! İçindeki çayı istiyorsun: {a cup of tea}.'], ['a cup tea', 'Araya {of} girer: {a cup of tea}.']],
        tr: 'Bir fincan çay alabilir miyim lütfen?', neden: '{a cup of tea} çayla dolu, {a tea cup} yalnızca fincanın türü.', ipucu: ['Fincanı mı istiyorsun, içindekini mi?', 'Dolu kap için araya küçük bir kelime girer.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'hour', fiil: 'three / hour', durum: 'Film bitti, salonda herkes esniyor. Kerem saatine baktı.', cumle: 'That was a ___ film! I need a coffee.', cevap: ['three-hour'],
        tani: { 'three hours': 'Öne geçen birim tekil: {a three-hour film}.', 'three hours long': 'O sona gelirdi. İsimden önce {three-hour}.', 'hour three': 'Önce sayı, sonra birim: {three-hour}.' },
        tr: 'Üç saatlik filmdi! Bana kahve lazım.', neden: 'Sayı + birim isimden önce gelince tekil kalır: {three-hour}.', ipucu: ['“Üç saatlik film”: burada saat bir sıfat gibi.', 'Birimin sonundaki {-s} düşer mi?'] },
      { id: 'n7', tur: 'sec', durum: 'Mina telefonda, sesi titriyor. Yarın büyük şirketin kapısını çalacak.', cumle: 'I’ve got a ___ tomorrow. Wish me luck!',
        secenek: ['job interview', ['interview job', 'Asıl şey sonda: görüşme. {job interview}.'], ['jobs interview', 'İlk isim tekil kalır: {job interview}.']],
        tr: 'Yarın iş görüşmem var. Bana şans dile!', neden: '“İş görüşmesi” gibi, asıl şey sonda durur: {interview}. Öndeki {job} yalnızca hangi tür olduğunu söyler.', ipucu: ['Yarın olacak şey iş mi, görüşme mi?', 'Türkçedeki sırayla aynı.'] },
      { id: 'n8', tur: 'diz', durum: 'Okul çıkışı Sam gözlerine inanamıyor, telefonunda bir video.', tr: 'On yaşında bir kız uçak kullanmış!', parca: ['A ten-year-old', 'girl', 'has flown', 'a plane!'], sahte: ['A ten-years-old', 'flew'],
        neden: 'İsimden önce yaş tekil ve tireli: {ten-year-old}.', ipucu: ['Yaş isimden önce: birim ek alır mı?', '{She’s ten years old} derken durum başka.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'shoe', fiil: '? / shop', durum: 'Yağmur sonrası. Sağ ayakkabının tabanı kaldırımda kaldı.', diyalog: [['Nora', 'What happened to your foot?'], ['Sen', 'Don’t ask. Is there a ___ in this street?']], cevap: ['shoe shop', 'shoe store'],
        tani: { 'shoes shop': 'İlk isim tekil kalır: {shoe shop}.', 'shop shoe': 'Asıl şey sonda: {shoe shop}.', 'shop of shoes': 'İki isim yan yana: {shoe shop}.', 'shoes store': 'İlk isim tekil kalır: {shoe store}.' },
        tr: 'Sorma. Bu sokakta ayakkabıcı var mı?', neden: 'Bir sürü ayakkabı satar ama ilk isim tekil: {shoe shop}.', ipucu: ['Bir dükkân arıyorsun: o sona gider. İlk isim tekil.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Mutfakta bir şangırtı koptu. İki kardeş annelerine sesleniyor.', diyalog: [['Ali', 'I’ve dropped a wine glass!'], ['Ece', 'I’ve dropped a glass of water!']],
        secenek: ['Ali’ninki boş olabilir, Ece’ninki kesin dolu.', ['Ece’ninki boş olabilir, Ali’ninki kesin dolu.', '{a glass of water} suyla dolu. Bunu söyleyen Ece.'], ['İkisi de şarap dökmüş.', '{a wine glass} yalnızca bardağın türü. Ece’ninkinde de su var.']],
        tr: 'Ali: Şarap bardağı düşürdüm! Ece: Bir bardak su düşürdüm!', neden: 'İsim + isim kabın türünü, {of} içindekini söyler.', ipucu: ['{of} varsa kabın içinde ne var?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'hour', fiil: 'five / hour', durum: 'Otogarda biletler elinizde. Deniz yastık getirmediği için söyleniyor.', diyalog: [['Deniz', 'How long does it take?'], ['Sen', '___. You’ll need more than one sandwich.']], cevap: ['five hours', 'it takes five hours'],
        tani: { 'five hour': 'Arkasında isim yok, çoğul olur: {five hours}.', 'a five hour': 'İsim yoksa {a} gelmez: {five hours}.', 'five hours journey': 'Olsaydı {a five-hour journey} derdin. Kısaca {five hours}.' },
        tr: 'Beş saat. Sana bir sandviçten fazlası lazım.', neden: 'Arkasında isim yoksa birim çoğul: {five hours}. İsim varsa {a five-hour journey}.', ipucu: ['Bu kez arkasında bir isim var mı?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ile yeni bir lokanta açıyorsunuz. Menüyü ve mutfak alışverişini birlikte uyduruyorsunuz.', diyalog: [['Nora', 'We need a crazy menu! What’s the first dish?'], ['Sen', '...']],
        olcut: ['En az dört isim + isim: {tomato soup, kitchen table ...}.', 'Bir {a cup / glass / bowl of ...}.', 'Bir sayı + birim: {a two-hour lunch}.'], ornek: 'Let’s start with carrot ice cream. Then we’ll serve chicken cake with a glass of cold tomato tea. For children, a banana pizza! We need forty soup bowls, ten coffee pots and a very brave kitchen manager. I’ve found a hundred-year-old table for the garden. Every customer gets a two-hour lunch and a free doctor’s number.' },
      { id: 'o5', tur: 'sec', durum: 'Komşu kapıda, elinde eğri büğrü harflerle yazılmış bir mektup.', diyalog: [['Komşu', 'Who wrote this beautiful letter?'], ['Sam', 'My ___ nephew! He wants his ball back.']],
        secenek: ['six-year-old', ['six-years-old', 'İsimden önce birim tekil: {six-year-old}.'], ['six year', 'Yaş için {old} da gerekir: {six-year-old}.']],
        tr: 'Altı yaşındaki yeğenim! Topunu geri istiyor.', neden: 'İsimden ({nephew}) önce yaş: sayı + {year} + {old}, ek yok.', ipucu: ['Arkasında {nephew} var. {year} ek alır mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'driver', fiil: 'bus / driver', durum: 'Son otobüs durakta bekliyor. Uzun boylu, şapkalı bir kadın direksiyona geçiyor.', diyalog: [['Kerem', 'Who’s that? She waved at you.'], ['Sen', 'That’s my aunt. She’s a ___.']], cevap: ['bus driver'],
        tani: { 'driver bus': 'Asıl şey sonda: o bir şoför. {bus driver}.', 'driver of bus': 'İki isim yan yana, {of} olmadan: {bus driver}.', 'buses driver': 'İlk isim tekil kalır: {bus driver}.', driver: 'Ne şoförü? {bus driver}.' },
        tr: 'O benim teyzem. Otobüs şoförü.', neden: 'Türü {bus}, asıl şey {driver}: otobüs şoförü.', ipucu: ['Teyzen otobüs mü, şoför mü? Kişi sona gider.'] },
      { id: 'o7', tur: 'diz', durum: 'Mina çekmeceleri boşaltıyor, bütün anahtarlar masanın üstünde.', tr: 'Araba anahtarını kahve makinesinin yanında buldum.', parca: ['I found', 'the car key', 'next to', 'the coffee machine.'], sahte: ['the key car', 'the machine coffee.'],
        neden: 'İki tamlamada da asıl şey sonda: {key, machine}.', ipucu: ['Bulduğun şey anahtar: ikinci sırada durur.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Tuhaf icatlar dükkânı açtın. Her ürünün adı iki isimden oluşuyor: {soup umbrella, cat phone ...}. Ürünlerini tanıt, ne işe yaradıklarını anlat.',
        olcut: ['En az beş uydurma isim + isim, asıl şey sonda.', 'İlk isimler tekil.', 'Bir süre, uzunluk ya da yaş: {a two-metre ...}.'], ornek: 'Welcome to my shop! First, look at this soup umbrella. It keeps the rain out of your bowl. The next thing is a cat phone. Your cat can call you, but it never does. Here’s a homework machine for tired teachers. We also have a two-metre pillow for tall people and a ten-minute candle for short dinners. My favourite is the neighbour button. You press it, and the music stops. Everything has a one-year guarantee, except the cat phone.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Odanın bir köşesini, üstünde ne varsa her şeyle anlat. Eşyaların adları isim + isim olsun: neler var, ne kadar eskiler, kimden kaldılar?', kariyer: 'İş yerindeki masanı, üstünde ne varsa her şeyle anlat. Eşyaların adları isim + isim olsun: neler var, ne kadar eskiler, ne işe yararlar?',
        olcut: ['En az beş isim + isim.', 'Bir yaş ya da süre: {a ten-year-old ...}.', 'Bir {a cup of / a box of}.'], ornek: 'My desk is next to the kitchen door. There’s a ten-year-old desk lamp with a broken leg. Behind it I keep a coffee tin full of bus tickets. I don’t know why. There’s always a cup of cold tea somewhere. My phone charger lives in a shoe box with three key rings. The wall clock stopped at two, so it’s always lunch time.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir gün İngilizcedeki bütün tamlamalar ters döndü: {milk chocolate} yerine {chocolate milk}, {race horse} yerine {horse race} ... Sabahını anlat, neler karıştı?',
        olcut: ['En az üç ters dönmüş çift ve sonucu.', 'Doğru hâlleri de geçiyor.', 'Sonunda bir çözüm ya da felaket.'], ornek: 'I woke up and wanted a coffee cup. The machine gave me a cup of coffee with no cup. I asked for milk chocolate, and the shop gave me chocolate milk in my hand. My uncle bought a race horse, but he got a horse race in his garden. Twenty horses ate his flowers. In the evening I opened the bookshop door and found a shop book. I wrote “Please turn over” on it, and everything was fine again.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Paketlerde {orange juice}, tabelalarda {bus stop, car park}, menülerde {fish soup} yazar. Üç örnek bul ya da hatırla. Asıl şey hangisi, öndeki ne söylüyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Asıl şeyi gösterdim.', 'Kendi iki isimli ürünümü uydurdum.'], ornek: 'On a box I read: orange juice. It’s juice, and the orange tells me what kind. At the station there’s a sign: Car park. It’s a place, not a car. A menu says: Three-cheese pizza. “Cheese” has no “s”. My product: a silence button for alarm clocks.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The police found a ___ in the park. It was still running!', secenek: ['race horse', ['horse race', 'O bir yarış olurdu. Bulunan bir at: {race horse}.'], ['races horse', 'İlk isim tekil kalır: {race horse}.']], tr: 'Polis parkta bir yarış atı buldu. Hâlâ koşuyormuş!', neden: 'Asıl şey sonda: bulunan bir at.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'year', fiil: 'eight / year', cumle: 'My cousin’s ___ old, and she beats me at chess.', cevap: ['eight years'], tani: { 'eight year': 'Arkasında isim yok, çoğul olur: {eight years old}.', eight: '{old} varsa {years} da gerekir: {eight years old}.' }, tr: 'Kuzenim sekiz yaşında ve satrançta beni yeniyor.', neden: '{be} + {eight years old}. İsimden önce olsaydı {an eight-year-old girl}.' },
      { id: 'h3', tur: 'sec', cumle: 'We had a ___ delay, so we ate all the airport food.', secenek: ['six-hour', ['six-hours', 'Öne geçen birim tekil: {six-hour}.'], ['hour-six', 'Önce sayı, sonra birim: {six-hour}.']], tr: 'Altı saatlik bir gecikme yaşadık, havaalanındaki bütün yemekleri yedik.', neden: 'Sayı + tekil birim, sıfat gibi: {a six-hour delay}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'soup', fiil: 'fish / soup', cumle: 'Grandma’s ___ smells terrible, but it tastes wonderful.', cevap: ['fish soup'], tani: { 'soup fish': 'Asıl şey sonda: bu bir çorba. {fish soup}.', 'soup of fish': 'İki isim yan yana: {fish soup}.', 'fishes soup': 'İlk isim tekil kalır: {fish soup}.' }, tr: 'Büyükannemin balık çorbası berbat kokar ama tadı harikadır.', neden: 'Malzeme önde, yemek sonda: {fish soup}.' },
      { id: 'h5', tur: 'sec', cumle: 'Careful! There’s ___ on the floor. It’s empty, but it’s sharp.', secenek: ['a broken milk bottle', ['a broken bottle of milk', 'O sütle dolu olurdu. Boş ve kırık: {a milk bottle}.'], ['a broken bottle milk', 'Asıl şey sonda: {milk bottle}.']], tr: 'Dikkat! Yerde kırık bir süt şişesi var. Boş ama keskin.', neden: 'Boş kap isim + isim ile: {a milk bottle}.' },
      { id: 'h6', tur: 'diz', tr: 'Kitapçı, sinemanın yanında.', parca: ['The bookshop', 'is', 'next to', 'the cinema.'], sahte: ['The books shop', 'cinema.'], neden: 'Dükkân bir sürü kitap satar ama ilk isim tekil: {bookshop}.' }
    ],

    uret: [
      function () {
        var o = al(BIRLIK);
        return { tur: 'sec', cumle: bitir(o[0] + '___ ' + o[4]), secenek: [o[1], [o[2], 'Asıl şey sonda durur: {' + o[1] + '}.'], [o[3], 'İki isim yan yana, {of} olmadan: {' + o[1] + '}.']], tr: o[5], neden: 'Önce tür, sonra asıl şey. Türkçedeki sırayla aynı.' };
      },
      function () {
        var o = R.sec(TEKIL);
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: '? (ilk isim tekil)', tani: o[3], cumle: o[0], cevap: o[5], tr: o[4], neden: 'İlk isim sıfat gibi davranır, tekil kalır.' };
      },
      function () {
        var o = R.sec(OLCU), c = o[1] + '-' + o[2];
        return { tur: 'sec', cumle: o[0] + '___ ' + o[3] + o[4] + '.', secenek: [c, [c + 's', 'Öne geçen birim tekil: {' + c + '}.'], [o[2] + '-' + o[1], 'Önce sayı, sonra birim: {' + c + '}.']], tr: o[5], neden: 'İsimden önce sayı + tekil birim: {a ' + c + ' ' + o[3] + '}.' };
      }
    ]
  });
})();
