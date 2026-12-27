/* Ünite 92: ilgi cümleleri 1 (the woman who lives next door, a machine that makes ice) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, kişi mi, yan cümle devamı, sapma zamir, TR] */
  var KIM = {
    gunluk: [['I’ve got a neighbour ', 1, ' sings in the lift', 'he', 'Asansörde şarkı söyleyen bir komşum var.'], ['Where’s the milk ', 0, ' was in the fridge?', 'it', 'Dolaptaki süt nerede?'], ['She has a key ', 0, ' opens every door', 'it', 'Her kapıyı açan bir anahtarı var.'], ['The man ', 1, ' sat next to me fell asleep', 'he', 'Yanımda oturan adam uyuyakaldı.'], ['I like stories ', 0, ' make me laugh', 'they', 'Beni güldüren hikâyeleri severim.']],
    kariyer: [['We need somebody ', 1, ' speaks German', 'he', 'Bize Almanca bilen biri lazım.'], ['The bus ', 0, ' goes to the airport is late', 'it', 'Havaalanına giden otobüs gecikti.'], ['I spoke to the woman ', 1, ' runs the hotel', 'she', 'Oteli işleten kadınla konuştum.'], ['They make machines ', 0, ' wash dishes', 'they', 'Bulaşık yıkayan makineler yapıyorlar.'], ['The people ', 1, ' work here are very kind', 'they', 'Burada çalışan insanlar çok nazik.']]
  };
  /* [tanımlanan, who/that, fiil öbeği (yalın), doğru biçim, TR] yaz */
  var TANIM = [['A baker is somebody ', 'make bread', 'makes bread', 'Fırıncı, ekmek yapan kişidir.'], ['A liar is a person ', 'tell lies', 'tells lies', 'Yalancı, yalan söyleyen kişidir.'], ['A vegetarian is somebody ', 'not / eat meat', 'doesn’t eat meat', 'Vejetaryen, et yemeyen kişidir.'], ['A pilot is a person ', 'fly planes', 'flies planes', 'Pilot, uçak kullanan kişidir.'], ['A dentist is somebody ', 'look after teeth', 'looks after teeth', 'Diş hekimi, dişlerle ilgilenen kişidir.']];
  /* [cümle başı, doğru yan cümle, sapma (fazladan zamir), sapma (zamirsiz), devam, TR] */
  var ZAMIR = [['The girl ', 'who won the race', 'who she won the race', 'won the race', ' is my cousin.', 'Yarışı kazanan kız benim kuzenim.'], ['The key ', 'that opens this door', 'that it opens this door', 'opens this door', ' is lost.', 'Bu kapıyı açan anahtar kayıp.'], ['I know a man ', 'who has six cats', 'who he has six cats', 'has six cats', '.', 'Altı kedisi olan bir adam tanıyorum.'], ['The letter ', 'that came this morning', 'that it came this morning', 'came this morning', ' was for you.', 'Bu sabah gelen mektup sanaydı.'], ['We need a car ', 'that starts in winter', 'that it starts in winter', 'starts in winter', '.', 'Kışın çalışan bir arabaya ihtiyacımız var.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 92,
    slogan: 'Hangi komşu? Hani şu şarkı söyleyen',
    kesif: {
      tur: 'esle',
      giris: 'Kalabalık bir düğün. Nora kimseyi tanımıyor, sen parmağını uzatıp tarif ediyorsun. Türkçede tarif **önce**, kişi sonra gelir. İngilizcede nasıl?',
      ciftler: [
        ['Pistte tek başına dönen, kravatı omzunda bir adam.', 'The man who’s dancing is my uncle.', '✓ Önce the man, sonra who ile tarifi.'],
        ['Üç katlı, tepesinde şeker gelin olan bir pasta.', 'That’s the cake that cost a fortune.', '✓ Eşya için that: hangi pasta?'],
        ['Kapıda herkesi öpen, kokusu iki metreden gelen teyze.', 'The woman who’s kissing everybody is my aunt.', '✓ Kişi için who: hangi kadın?'],
        ['Masanın altında kıpırdayan, kuyruklu bir şey.', 'That’s the dog that ate the flowers.', '✓ Hayvan için de that: hangi köpek?']
      ],
      sonuc: 'Türkçe tarifi ismin **önüne** koyar: “dans eden adam”. İngilizce ismi söyler, tarifi **arkasına** takar: {the man who’s dancing}. Köprü kişide {who}, eşyada {that}.'
    },
    ogren: {
      sezdir: '“Asansörde şarkı söyleyen komşu.” Türkçe önce sahneyi kurar, kişiyi en sona saklar. İngilizce sabırsızdır: {a neighbour} der, sen “hangisi?” diye bakarken {who sings in the lift} diye ekler. O {who}, “hani şu ...” demenin İngilizcesi.',
      mantik: [
        'Bir ismi tarif eden küçük cümle, isimden hemen sonra gelir. Kişi için {who}, eşya ve hayvan için {that} ya da {which}: {the woman who called, the bus that goes to Bursa}. Kişide de {that} duyulur. Türkçedeki “-en, -an” ekinin işini bu köprüler yapar.',
        'Köprü aynı zamanda **öznedir**, {he, she, it, they} yerine geçer. İkisi bir arada durmaz: {the man who lives here}. Fiil de tarif edilen isme uyar: {people who live, a man who lives}. Bu köprü özneyken atılamaz: {the man lives here is ...} kurulmaz.'
      ],
      kurulum: [
        ['Kişi', 'the woman who lives next door', 'kişi + who + fiil'],
        ['Eşya', 'the bus that goes to Bursa', 'eşya + that / which + fiil'],
        ['Cümle ortasında', 'The man who called is outside.', 'isim + tarif + asıl fiil'],
        ['Cümle sonunda', 'I know a man who has a boat.', '... + isim + tarif'],
        ['Tanım', 'A liar is a person who tells lies.', 'somebody who, something that']
      ],
      kullanim: [
        { ad: 'Hangi kişi?', ac: 'Kalabalığın içinden birini ayırırken.', gunluk: [['The boy who broke the window ran away.', 'Camı kıran çocuk kaçtı.']], kariyer: [['The woman who interviewed me was lovely.', 'Benimle görüşen kadın çok hoştu.']] },
        { ad: 'Hangi eşya?', ac: '{that} konuşurken, {which} yazarken daha sık.', gunluk: [['Is this the bus that goes to the beach?', 'Sahile giden otobüs bu mu?']], kariyer: [['We need a printer that works.', 'Bize çalışan bir yazıcı lazım.']] },
        { ad: 'Kelimeyi bilmiyorsan', ac: 'Aklına kelime gelmezse susma, tarif et: {a thing that ..., a person who ...}.', gunluk: [['It’s a thing that opens bottles.', 'Şişe açan bir şey.']], kariyer: [['I need the person who fixes the lights.', 'Bana ışıkları tamir eden kişi lazım.']] },
        { ad: 'anybody, everything ...', ac: 'Belirsiz kelimelerden sonra da.', gunluk: [['Everybody who tasted it was ill.', 'Tadına bakan herkes hastalandı.']], kariyer: [['Is there anybody who can drive a van?', 'Minibüs kullanabilen biri var mı?']] },
        { ad: 'Zevkler', ac: 'Ne tür insanlar, ne tür şeyler?', gunluk: [['I like people who laugh at themselves.', 'Kendine gülebilen insanları severim.']], kariyer: [['I want a job that never gets boring.', 'Hiç sıkıcı olmayan bir iş istiyorum.']] }
      ],
      yazim: [
        ['who’s / whose', 'who’s = who is ya da who has. whose ise “-in, kimin”.'],
        ['that', 'Bu köprüde that zayıf okunur: “dhıt”.']
      ],
      tuzaklar: [
        { yanlis: 'the man who he lives here', dogru: 'the man who lives here', neden: 'Türkçede “o” zaten görünmez. İngilizcede {who} o adamın yerine geçti, {he} fazla.' },
        { yanlis: 'I know a man has a boat.', dogru: 'I know a man who has a boat.', neden: '“Teknesi olan bir adam”da köprü bir ek, gözden kaçıyor. İngilizcede {who} şart.' },
        { yanlis: 'the machine who makes ice', dogru: 'the machine that makes ice', neden: '“-an” hem kişiye hem eşyaya gelir. {who} yalnız kişiler için, eşyada {that}.' },
        { yanlis: 'The people who works here are kind.', dogru: 'The people who work here are kind.', neden: '“Çalışan insanlar”da fiil değişmez. İngilizcede fiil {people} kelimesine uyar.' },
        { yanlis: 'The next door living woman is a pilot.', dogru: 'The woman who lives next door is a pilot.', neden: 'Türkçenin sırası: tarif önce. İngilizcede önce kişi, tarif arkasında.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'The boy who broke the window is under the table.', durum: 'Komşu elinde topla kapıda. Sam mutfağı gösterdi. Ne dedi?', secenekTr: true,
        secenek: ['Camı kıran çocuk masanın altında.', ['Çocuk masanın altında cam kırdı.', 'Cam daha önce kırıldı. {who broke the window} çocuğu tarif ediyor.'], ['Kırık cam masanın altında.', 'Masanın altındaki {the boy}. Cam yalnızca tarifte geçiyor.']],
        tr: 'Camı kıran çocuk masanın altında.', neden: '{who broke the window}: hangi çocuk? Camı kıran.', ipucu: ['Masanın altında kim ya da ne var?', '{who} ile başlayan parça kimi anlatıyor?'] },
      { id: 'n2', tur: 'sec', durum: 'Apartman toplantısı. Kapıdan peruklu, elinde mikrofonla biri girdi.', cumle: 'That’s the neighbour ___ sings at three in the morning.',
        secenek: ['who', ['who he', '{who} zaten o komşunun yerine geçti, {he} fazla: {who sings}.'], ['which', '{which} eşya ve hayvan için. Kişide {who}.']],
        tr: 'Sabahın üçünde şarkı söyleyen komşu bu.', neden: 'Kişiyi tarif eden köprü {who}, aynı zamanda özne.', ipucu: ['Tarif edilen bir kişi mi, bir eşya mı?', 'Köprüden sonra bir zamire daha gerek var mı?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'open', fiil: '? / open', durum: 'Nalbur dükkânındasın. Kelimeyi unuttun, elinle şişe açar gibi yapıyorsun.', cumle: 'I need a thing ___ bottles.', cevap: ['that opens', 'which opens', 'to open'],
        tani: { opens: 'Araya köprü gerekir: {a thing that opens bottles}.', 'who opens': '{who} kişiler için. Eşyada {that}: {that opens}.', 'that open': 'Tek bir şey: {that opens}.', 'that it opens': '{that} zaten o şeyin yerine geçti, {it} fazla: {that opens}.' },
        tr: 'Bana şişe açan bir şey lazım.', neden: 'Eşyayı tarif ederken {that} + tekil fiil. Kelimeyi bilmediğinde can simidi.', ipucu: ['“Şişe aç-an şey”: “-an” yerine hangi köprü gelir?', 'Eşya için {who} olmaz. Fiil de tekil.'] },
      { id: 'n4', tur: 'diz', durum: 'Otobüs durağında tabelaya bakan yaşlı bir adam sana soruyor.', tr: 'Hastaneye giden otobüs bu mu?', parca: ['Is this', 'the bus', 'that', 'goes to', 'the hospital?'], sahte: ['who', 'go to'],
        neden: 'Önce otobüs, sonra tarifi: {the bus that goes to ...}', ipucu: ['İngilizcede tarif isimden önce mi, sonra mı?', 'Eşya için köprü: {that}.'] },
      { id: 'n5', tur: 'sec', durum: 'Lokantada bir masa boş, garson iki elini açtı.', cumle: 'The people ___ sat here left without paying.',
        secenek: ['who', ['they', 'İki cümle birbirine bağlanmadı. Köprü gerekir: {the people who sat here}.'], ['which', 'Kişilerden söz ediyor: {who}.']],
        tr: 'Burada oturan insanlar ödemeden gitti.', neden: '{who} özne olduğu için atılamaz ve {they} yerine geçer.', ipucu: ['“Burada otur-an”: bağlayan kelime eksik.', '{they} iki cümleyi bağlayabilir mi?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'live', fiil: '? / live', durum: 'Merdivende sana kurabiye uzatan kadını ablana anlatıyorsun. Üst katta oturuyor.', cumle: 'She’s the woman ___ upstairs.', cevap: ['who lives', 'that lives'],
        tani: { lives: 'Araya köprü gerekir: {the woman who lives upstairs}.', 'who live': 'Tek kişi: {who lives}.', 'who she lives': '{who} zaten kadının yerine geçti, {she} fazla: {who lives}.', 'which lives': 'Kişi için {who}: {who lives}.', living: 'Olur, kısa yolu bu. Burada köprüyle kuruyoruz: {who lives}.' },
        tr: 'O, üst katta oturan kadın.', neden: 'Kişi + {who} + tekil fiil: “otur-an”.', ipucu: ['“Oturan kadın”: önce kadın, sonra köprü.', 'Tek kişi: fiil {-s} alır.'] },
      { id: 'n7', tur: 'sec', durum: 'Arabanı tamirciden aldın, yine çalışmıyor. Satıcıya gittin.', cumle: 'I want a car ___ in winter!',
        secenek: ['that starts', ['that it starts', '{that} zaten arabanın yerine geçti, {it} fazla: {that starts}.'], ['who starts', '{who} kişiler için. Araba: {that starts}.']],
        tr: 'Kışın çalışan bir araba istiyorum!', neden: '{that} özne görevinde: arkasına hemen fiil gelir.', ipucu: ['Araba bir eşya: hangi köprü?', 'Köprüden sonra {it} gerekir mi?'] },
      { id: 'n8', tur: 'diz', durum: 'Kuzenin elinde bulmaca, kalemiyle seni dürtüyor: “Pilot ne demek?”', tr: 'Pilot, uçak kullanan kişidir.', parca: ['A pilot', 'is a person', 'who', 'flies', 'planes.'], sahte: ['fly', 'he'],
        neden: 'Tanım yaparken {a person who} + tekil fiil.', ipucu: ['Önce “bir kişidir”, sonra ne yaptığı.', '{a person} tekil: fiil nasıl biter?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'call', fiil: '? / call', durum: 'Telefon sessizdeydi, on iki cevapsız çağrı var. Mina notlara bakıyor.', diyalog: [['Sen', 'Did anybody leave a message?'], ['Mina', 'The man ___ this morning wants his goat back.']], cevap: ['who called', 'that called', 'who rang', 'who phoned'],
        tani: { called: 'Cümlede iki fiil var, köprü gerekir: {The man who called ... wants}.', 'who he called': '{who} adamın yerine geçti, {he} fazla: {who called}.', 'who calls': '{this morning}: arama bitti, {who called}.', 'which called': 'Kişi için {who}: {who called}.' },
        tr: 'Bu sabah arayan adam keçisini geri istiyor.', neden: 'Asıl fiil {wants}. {who called this morning} yalnızca hangi adam olduğunu söyler.', ipucu: ['“Bu sabah ara-yan adam”: köprü + geçmiş fiil.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kardeş kapıdaki köpekleri anlatıyor.', diyalog: [['Ali', 'The dog that has one ear is mine.'], ['Ece', 'The dog has one ear.']],
        secenek: ['Ali hangi köpeğin onunki olduğunu, Ece köpeğin nasıl olduğunu söylüyor.', ['Ece hangi köpeğin onunki olduğunu, Ali köpeğin nasıl olduğunu söylüyor.', '{that has one ear ... is mine}: hangi köpek? Bunu söyleyen Ali.'], ['İkisi de köpeğin kendisine ait olduğunu söylüyor.', 'Ece sahiplikten söz etmedi, yalnız {has one ear} dedi.']],
        tr: 'Ali: Tek kulaklı köpek benim. Ece: Köpeğin tek kulağı var.', neden: '{that} varsa tarif, asıl haber cümlenin gerisinde. Yoksa cümle haberin kendisi.', ipucu: ['Hangi cümle bitince bir haber daha geliyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'somebody', fiil: 'somebody / ? / can', durum: 'Piyano üçüncü katta, asansör bozuk. Kapıcı başını kaşıyor.', diyalog: [['Kapıcı', 'So what do you need?'], ['Sen', 'I need ___ carry a piano. Or a very big window.']], cevap: ['somebody who can', 'someone who can', 'somebody that can', 'someone that can'],
        tani: { 'somebody can': 'Araya köprü gerekir: {somebody who can}.', 'somebody who he can': '{he} fazla: {somebody who can}.', 'somebody which can': 'Kişi için {who}: {somebody who can}.', 'somebody who': '“Taşıyabilen”: {can} de gerekir, {somebody who can}.' },
        tr: 'Piyano taşıyabilecek biri lazım. Ya da çok büyük bir pencere.', neden: '{somebody, anybody, everybody} arkasında da köprü {who}.', ipucu: ['“Taşı-yabil-en biri”: biri + köprü + {can}.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ile tabu oynuyorsunuz. Sen beş şeyi ya da kişiyi adını söylemeden tarif edeceksin, o bulacak.', diyalog: [['Nora', 'Ready? Give me the first one!'], ['Sen', '...']],
        olcut: ['Kişilerde {who}, eşyalarda {that / which}.', 'Köprüden sonra fazladan {he, she, it} yok.', 'Fiiller tekil ya da çoğul, isme uygun.'], ornek: 'It’s a person who puts out fires. No? OK, the next one. It’s an animal that sleeps all day and wants breakfast at five. Yes, a cat! Now, it’s a thing that wakes you up and makes you angry. Right! The next one is somebody who cuts hair and asks about your holiday. The last one is easy. It’s a friend who never lets me win!' },
      { id: 'o5', tur: 'sec', durum: 'Kayıp eşya bürosu. Raflarda yüzlerce şemsiye.', diyalog: [['Görevli', 'Which umbrella is yours?'], ['Sam', 'The one ___ a duck’s head on it.']],
        secenek: ['that has', ['that it has', '{that} zaten şemsiyenin yerine geçti, {it} fazla: {that has}.'], ['who has', 'Şemsiye bir eşya: {that has}.']],
        tr: 'Üstünde ördek başı olan.', neden: '{The one that ...}: “şu ... olan”. Eşya için {that}.', ipucu: ['“Ördek başı ol-an”: eşya için hangi köprü?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'everybody', fiil: 'everybody / ? / eat', durum: 'Partinin ertesi günü. Hastane koridorunda tanıdık yüzler var, mantarlı turta masada.', diyalog: [['Doktor', 'Who’s feeling ill?'], ['Ece', '___ the mushroom pie. That’s all of us!']], cevap: ['Everybody who ate', 'Everyone who ate', 'Everybody that ate', 'Everyone that ate'],
        tani: { 'everybody ate': 'Köprü olmadan “herkes yedi” olur. “Yiyen herkes”: {Everybody who ate}.', 'everybody who eat': 'Dün gece yediler: {Everybody who ate}.', 'everybody who they ate': '{they} fazla: {Everybody who ate}.', 'everybody which ate': 'Kişiler için {who}: {Everybody who ate}.' },
        tr: 'Mantarlı turtayı yiyen herkes. Yani hepimiz!', neden: '“Yi-yen herkes”: {everybody} + {who} + geçmiş fiil.', ipucu: ['“Yiyen herkes”: İngilizcede herkes önce söylenir.'] },
      { id: 'o7', tur: 'diz', durum: 'Kerem evlilik teklifinden önce pratik yapıyor, karşısında ayna var.', tr: 'Kendine gülebilen insanları severim.', parca: ['I like', 'people', 'who', 'laugh at', 'themselves.'], sahte: ['laughs at', 'they'],
        neden: '{people} çoğul: {who laugh}. {who} varken {they} gelmez.', ipucu: ['{people} çoğul. Fiil {-s} alır mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hayalî bir apartmanı kat kat anlat. Her katta tuhaf biri ya da tuhaf bir şey var. Kapıcı yeni gelen postacıya tarif ediyor.',
        olcut: ['En az üç kişi {who} ile.', 'En az iki eşya ya da hayvan {that / which} ile.', 'Köprüden sonra fazladan zamir yok.'], ornek: 'On the ground floor there’s a man who collects doors. Don’t ring his bell, because he’ll want yours. The woman who lives on the first floor has a parrot that answers the phone. On the second floor you’ll find two brothers who haven’t spoken since 1998. The lift that goes to the third floor only works on Tuesdays. There’s a family who eat dinner on the stairs. The person who lives at the top is a mystery. Nobody has seen him, but the light that burns in his window never goes out.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Hayalindeki ev arkadaşını anlat: nasıl biri olsun, nasıl biri olmasın? Evde nasıl şeyler olsun?', kariyer: 'Hayalindeki iş arkadaşını ve patronu anlat: nasıl biri olsun, nasıl biri olmasın? Nasıl bir ofis istersin?',
        olcut: ['{somebody who, people who} en az üç kez.', 'Bir olumsuz: {who doesn’t, who never}.', 'Eşya ya da yer için bir {that}.'], ornek: 'I’d like to work with people who say good morning. I don’t need a boss who knows everything. I need one who listens. I can’t work next to somebody who eats soup at the desk. The office should have windows that open and a coffee machine that works. And please, no meetings that start at five on a Friday!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir dedektif, odaya giren beş şüpheliyi tek tek tarif ediyor: hangisi yalan söylüyor, hangisi titriyor? Sonunda suçluyu buluyor.',
        olcut: ['Şüpheliler {the man who / the one who} ile ayrıldı.', 'Bir ipucu {that} ile anlatıldı.', 'Sonuç net.'], ornek: 'There were five people in the room. The man who smiled too much was a dentist. The woman who was shaking was only cold. The one who asked for a lawyer had stolen a pen, but not the diamond. Then I saw the shoes that had flour on them. “The thief is the person who made these biscuits,” I said. The cook dropped the plate. The diamond was in the biscuit that nobody wanted.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Film adlarında {The Man Who ...}, reklamlarda {... that works}, sözlüklerde {a person who ...} geçer. Üç örnek bul ya da hatırla. Köprü kimi ya da neyi tarif ediyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Tarif edilen ismi gösterdim.', 'Kendi sözlük tanımımı yazdım.'], ornek: 'A dictionary says: A plumber is a person who repairs pipes. “Who” describes the person. On a box I read: The glue that never lets go. “That” describes the glue. A film title starts with: The Man Who. My own word: A snoozer is a person who has six alarms and hears none of them.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I don’t trust people ___ don’t like dogs.', secenek: ['who', ['which', 'Kişiler için {who}: {people who}.'], ['who they', '{who} zaten insanların yerine geçti, {they} fazla.']], tr: 'Köpek sevmeyen insanlara güvenmem.', neden: 'Kişi + {who} + fiil: “sevme-yen insanlar”.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'cost', fiil: '? / cost', cumle: 'She’s wearing shoes ___ more than my car!', cevap: ['that cost', 'which cost'], tani: { 'that costs': '{shoes} çoğul: {that cost}.', 'who cost': 'Ayakkabı eşya: {that cost}.', cost: 'Araya köprü gerekir: {shoes that cost}.', 'that they cost': '{they} fazla: {that cost}.' }, tr: 'Arabamdan pahalıya mal olan ayakkabılar giyiyor!', neden: 'Çoğul eşya + {that} + çoğul fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'The noise ___ woke me up was my own stomach.', secenek: ['that', ['it', 'Köprü gerekir, {it} iki cümleyi bağlamaz: {the noise that woke me}.'], ['who', 'Ses bir kişi değil: {that}.']], tr: 'Beni uyandıran ses kendi karnımdı.', neden: 'Asıl cümle {The noise was my own stomach}. {that woke me up} tarifi.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'work', fiil: '? / work', cumle: 'The people ___ in this cafe never smile, but the cat does.', cevap: ['who work', 'that work'], tani: { 'who works': '{people} çoğul: {who work}.', work: 'Araya köprü gerekir: {The people who work}.', 'who they work': '{they} fazla: {who work}.', 'which work': 'Kişiler için {who}: {who work}.' }, tr: 'Bu kafede çalışan insanlar hiç gülmez ama kedi güler.', neden: '{people} çoğul, köprüden sonra fiil de çoğul: {who work}.' },
      { id: 'h5', tur: 'sec', cumle: 'The book ___ fell on my head was about safety.', secenek: ['that', ['it', 'İki cümle bağlanmadı, köprü gerekir: {the book that fell}.'], ['who', 'Kitap bir eşya: {that}. {who} kişiler için.']], tr: 'Kafama düşen kitap güvenlik hakkındaydı.', neden: '“Düş-en kitap”: eşya + {that} + geçmiş fiil.' },
      { id: 'h6', tur: 'diz', tr: 'Saçını kesen kuaför uyuyakalmış.', parca: ['The hairdresser', 'who', 'cut your hair', 'fell asleep.'], sahte: ['she', 'which'], neden: 'Tarif ortada: {who cut your hair}. Asıl haber sonda: {fell asleep}.' }
    ],

    uret: [
      function () {
        var o = al(KIM), d = o[1] ? 'who' : 'that';
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: [d, [o[1] ? 'which' : 'who', (o[1] ? 'Kişi için {who}' : 'Eşya ve hayvan için {that}') + ': {' + d + '}.'], [d + ' ' + o[3], '{' + d + '} zaten onun yerine geçti, {' + o[3] + '} fazla.']], tr: o[4], neden: (o[1] ? 'Kişi: {who}' : 'Eşya ve hayvan: {that}') + ', hemen arkasından fiil.' };
      },
      function () {
        var o = R.sec(TANIM), t = {};
        t[T.dil.duzle(o[2])] = 'Araya köprü gerekir: {who ' + o[2] + '}.';
        t[T.dil.duzle('who he ' + o[2])] = '{he} fazla: {who ' + o[2] + '}.';
        t[T.dil.duzle('which ' + o[2])] = 'Kişi için {who}: {who ' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0] === 'not' ? 'eat' : o[1].split(' ')[0], fiil: '? / ' + o[1], tani: t, cumle: o[0] + '___.', cevap: ['who ' + o[2], 'that ' + o[2]], tr: o[3], neden: 'Tanım: {somebody who} + tekil fiil.' };
      },
      function () {
        var o = R.sec(ZAMIR);
        return { tur: 'sec', cumle: o[0] + '___' + o[4], secenek: [o[1], [o[2], 'Köprü zaten öznenin yerine geçti, ikinci zamir fazla: {' + o[1] + '}.'], [o[3], 'İki cümle bağlanmadı, köprü gerekir: {' + o[1] + '}.']], tr: o[5], neden: 'İsim + köprü + fiil. Köprü öznedir, atılamaz.' };
      }
    ]
  });
})();
