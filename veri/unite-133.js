/* Ünite 133: fiil + edat 2: about, for, of, after (talk about, look for, take care of, look after) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] for, about, after, of */
  var G1 = {
    gunluk: [['We waited ___ the rain to stop.', 'for', 'to', 'Beklenen {for} ile gelir: {wait for}.', 'about', 'Beklenen {for} ile gelir.', 'Yağmurun durmasını bekledik.'], ['Who’s looking ___ the baby tonight?', 'after', 'about', 'Bakımını üstlenmek: {look after}.', 'to', '“Bebeğe”deki “-e” {to} değil: {look after}.', 'Bu akşam bebeğe kim bakıyor?'], ['The film’s ___ a talking fridge.', 'about', 'for', 'Konu {about} ile.', 'of', 'Konu {about} ile.', 'Film konuşan bir buzdolabını anlatıyor.'], ['He asked ___ a bigger spoon.', 'for', 'to', 'Bir şey istemek: {ask for}.', 'of', 'Bir şey istemek: {ask for}.', 'Daha büyük bir kaşık istedi.']],
    kariyer: [['She’s applied ___ three jobs this week.', 'for', 'about', 'İstenen iş {for} ile.', 'at', 'İstenen iş {for} ile: {apply for}.', 'Bu hafta üç işe başvurdu.'], ['We need to talk ___ the budget.', 'about', 'of', 'Konu {about} ile: {talk about}.', 'for', 'Konu {about} ile.', 'Bütçeyi konuşmamız lazım.'], ['Ece takes care ___ our foreign clients.', 'of', 'for', '{care for}, ama {take care of}.', 'about', '{care about}, ama {take care of}.', 'Yabancı müşterilerimizle Ece ilgileniyor.'], ['The company’s looking ___ a new office.', 'for', 'after', '{look after} bakmak. Aramak: {look for}.', 'of', 'Aramak: {look for}.', 'Şirket yeni bir ofis arıyor.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] fiili ve edatını yaz */
  var G2 = [['I’ve been ___ you for an hour!', 'wait / you', ['waiting for'], 'waiting', '{wait} beklenen kişiyi {for} ile alır.', 'Bir saattir seni bekliyorum!'], ['Can you ___ my bag for a minute?', 'look / my bag', ['look after'], 'look to', 'Göz kulak olmak: {look after}.', 'Bir dakika çantama bakar mısın?'], ['Let’s ___ something else.', 'talk / something else', ['talk about'], 'talk', 'Konu {about} ister: {talk about}.', 'Başka bir şey konuşalım.'], ['Don’t ___ more money!', 'ask / more money', ['ask for'], 'ask', 'Bir şey istemek: {ask for}.', 'Daha fazla para isteme!'], ['They’re ___ a cheaper flat.', 'look / a cheaper flat', ['looking for'], 'looking', 'Aramak için {for} şart.', 'Daha ucuz bir daire arıyorlar.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] ikizler: look, care, ask */
  var G3 = [['The police are looking ___ the man in this photo.', 'for', 'after', '{look after} ona bakım yapmak olurdu! Aramak: {look for}.', 'about', 'Aramak: {look for}.', 'Polis bu fotoğraftaki adamı arıyor.'], ['Does he care ___ other people’s feelings?', 'about', 'of', '{take care of}, ama {care about}.', 'from', '{care from} diye bir öbek yok. Önemsediğin şey {about} ile gelir: {care about}.', 'Başkalarının duygularını önemsiyor mu?'], ['Nora hopes you’re better. She always asks ___ you.', 'about', 'for', '{ask for you} seni çağırtmak olurdu. Merak edip hâlini soruyor: {about}.', 'of', 'Hakkında soru sormak: {ask about}.', 'Nora iyileştiğini umuyor. Hep seni soruyor.'], ['We should do something ___ this noise.', 'about', 'for', '{do something about}: soruna el atmak.', 'of', '{do something about}: soruna el atmak.', 'Bu gürültü için bir şey yapmalıyız.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 133,
    slogan: 'Kediye bak, ama önce kediyi ara',
    kesif: {
      tur: 'tablo',
      giris: '{look} tek bir göz hareketi. Arkasına küçük bir kelime takınca bambaşka işlere dönüşüyor. Aynısı {ask} ve {care} için de geçerli. Birleştir, bak.',
      gruplar: [['Fiil', ['look', 'ask', 'care']], ['Küçük kelime', ['for', 'after / about']]],
      kur: function (s) {
        return [
          [{ parca: ['I’m ', ['looking', 'p-ing'], ' ', ['for', 'p-s'], ' the cat.'], tr: 'Kediyi arıyorum. (kayıp)' }, { parca: ['I’m ', ['looking', 'p-ing'], ' ', ['after', 'p-s'], ' the cat.'], tr: 'Kediye bakıyorum. (mama, su, sevgi)' }],
          [{ parca: ['He ', ['asked', 'p-ing'], ' ', ['for', 'p-s'], ' a map.'], tr: 'Bir harita istedi.' }, { parca: ['He ', ['asked', 'p-ing'], ' ', ['about', 'p-s'], ' the map.'], tr: 'Haritayı sordu, merak etti.' }],
          [{ parca: ['She ', ['cares', 'p-ing'], ' ', ['for', 'p-s'], ' her old aunt.'], tr: 'Yaşlı teyzesine bakıyor. (bakımını yapıyor)' }, { parca: ['She ', ['cares', 'p-ing'], ' ', ['about', 'p-s'], ' the planet.'], tr: 'Gezegeni önemsiyor.' }]
        ][s[0]][s[1]];
      },
      sonuc: '{for}: istediğin, aradığın, beklediğin şey ({look for, ask for, wait for, apply for}). {about}: konu ve önemseme ({talk about, ask about, care about}). {after}: {look after}, birine bakmak. {of}: {take care of}. {discuss} edatsız.'
    },
    ogren: {
      sezdir: 'Arkadaşın tatile gidiyor, kedisini sana bırakıyor: {look after the cat}. İkinci gün kedi ortada yok: {look for the cat}. Türkçede bile iki ayrı fiil: bakmak, aramak. İngilizcede fiil aynı kalır, işi küçük kelime değiştirir. Kedinin kaderi o küçük kelimeye bağlı.',
      mantik: [
        'Ayırt eden soru: **Elinde mi, değil mi?** Aradığın, beklediğin, istediğin şey henüz sende yok: {for}. Sende olan ve koruduğun şey: {look after}. Üzerine konuştuğun şey: {about}.',
        '{for}: elinde olmayan ama istediğin. {look for a job, search for the keys, wait for the bus, ask for help, apply for a job, leave for Paris}. {about}: konu. {talk about, read about, know about, do something about, care about}.',
        'Bakım: {look after somebody} = {take care of somebody}. Önemsemek {care about}. {I don’t care} tek başına “umurumda değil”. {discuss} konuyu doğrudan alır: {discuss the plan}, araya {about} girmez. İsmi ise alır: {a discussion about}.'
      ],
      kurulum: [
        ['Aramak', 'look for a flat', 'look / search + for'],
        ['Bakmak', 'look after a baby', 'look after = take care of'],
        ['Beklemek, istemek', 'wait for me, ask for help', 'wait, ask, apply + for'],
        ['Konu', 'talk about it', 'talk, read, ask + about'],
        ['Edatsız', 'discuss the plan', 'discuss + konu']
      ],
      kullanim: [
        { ad: 'Aramak', ac: 'Kayıp ya da istenen şey: {look for}.', gunluk: [['I’m looking for my other glove.', 'Öbür eldivenimi arıyorum.']], kariyer: [['We’re looking for a new driver.', 'Yeni bir şoför arıyoruz.']] },
        { ad: 'Bakmak, ilgilenmek', ac: '{look after} ile {take care of} aynı.', gunluk: [['Can you look after my plants?', 'Çiçeklerime bakar mısın?']], kariyer: [['Who takes care of the website?', 'Web sitesiyle kim ilgileniyor?']] },
        { ad: 'İstemek ve sormak', ac: '{ask for}: ver. {ask about}: anlat.', gunluk: [['The baby’s asking for more cake.', 'Bebek daha çok pasta istiyor.']], kariyer: [['Two people asked about the price.', 'İki kişi fiyatı sordu.']] },
        { ad: 'Konuşmak', ac: '{talk about}, ama {discuss} edatsız.', gunluk: [['We talked about the holiday all night.', 'Bütün gece tatili konuştuk.']], kariyer: [['Let’s discuss the problem tomorrow.', 'Sorunu yarın görüşelim.']] },
        { ad: 'Beklemek ve başvurmak', ac: '{wait for}, {apply for}: istenen şey {for}.', gunluk: [['Wait for me! I can’t find my shoe.', 'Beni bekle! Ayakkabımı bulamıyorum.']], kariyer: [['She’s applied for a job in Berlin.', 'Berlin’de bir işe başvurdu.']] }
      ],
      yazim: [
        ['look after / look out', 'look after bakmak, look out dikkat etmek: Look out! There’s a step.'],
        ['take care', 'Vedalaşırken tek başına: Take care! Kendine iyi bak!']
      ],
      tuzaklar: [
        { yanlis: 'I’m waiting the bus.', dogru: 'I’m waiting for the bus.', neden: '“Otobüsü bekliyorum” edatsız. {wait} beklenen şeyi {for} ile alır.' },
        { yanlis: 'Let’s discuss about it tomorrow.', dogru: 'Let’s discuss it tomorrow.', neden: '“Onun hakkında tartışalım” {about} çağırır. {discuss} konuyu doğrudan alır.' },
        { yanlis: 'I’m looking my keys.', dogru: 'I’m looking for my keys.', neden: '{look} göz çevirmek. Aramak için {for} şart: {looking for}.' },
        { yanlis: 'Can you look to my son for an hour?', dogru: 'Can you look after my son for an hour?', neden: '“Oğluma bak”taki “-a” {to} değil. Bakımını üstlenmek: {look after}.' },
        { yanlis: 'I asked a glass of water, but he didn’t hear me.', dogru: 'I asked for a glass of water, but he didn’t hear me.', neden: 'Suya soru sormadın! Bir şey istemek: {ask for}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Komşu kapıda, elinde tasma ve bir avuç mama var. Ne istiyor?', dinle: 'Could you look after my dog this weekend?',
        secenek: ['Hafta sonu köpeğine bakmanı.', ['Hafta sonu köpeğini aramanı.', 'Aramak {look for} olurdu. {look after}: bakımını üstlenmek.'], ['Hafta sonu köpeğini izlemeni.', 'İzlemek {watch} ya da {look at}. Mama ve tasma başka bir iş anlatıyor.']],
        tr: 'Bu hafta sonu köpeğime bakar mısın?', neden: '{look after} = {take care of}: beslemek, gezdirmek, ilgilenmek.', ipucu: ['Komşunun elindekilere bak.', '{after} burada “sonra” demek değil.'] },
      { id: 'n2', tur: 'sec', durum: 'Sam yastıkları kaldırıyor, halının altına bakıyor, saçını yoluyor.', cumle: 'I’m looking ___ the remote. Are you sitting on it?',
        secenek: ['for', ['after', 'Kumandanın bakıma ihtiyacı yok! Aramak: {look for}.'], ['at', '{look at} bakıyor olurdun, yani bulmuşsun. Aramak: {look for}.']],
        tr: 'Kumandayı arıyorum. Üstünde mi oturuyorsun?', neden: '{look for}: elinde olmayanı aramak. {search for} da olur.', ipucu: ['Kumanda kayıp mı, hasta mı?', 'İstenen ama elde olmayan şey: hangi edat?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'wait', fiil: 'wait / me', durum: 'Otobüs kapısını kapattı. Ece yokuş yukarı koşuyor, şapkası uçtu.', cumle: 'Stop! Please ___!', cevap: ['wait for me'],
        tani: { 'wait me': '“Beni bekle” edatsız, {wait} ise edatlı: {wait for me}.', 'wait to me': 'Beklenen {for} ile gelir: {wait for me}.', 'waiting for me': 'Rica: yalın fiil, {wait for me}.', 'wait on me': '{wait on} garsonluk etmek! Beklemek: {wait for me}.' },
        tr: 'Durun! Lütfen beni bekleyin!', neden: '{wait for} + beklenen kişi ya da şey.', ipucu: ['Türkçede “beni”, İngilizcede araya küçük bir kelime girer.', '{look} ararken hangi kelimeyi alıyordu?'] },
      { id: 'n4', tur: 'diz', durum: 'Patron kapıyı kapattı, perdeyi çekti. Herkes dik oturuyor.', tr: 'Yeni logoyu görüşmemiz gerekiyor.', parca: ['We need', 'to discuss', 'the new', 'logo.'], sahte: ['about', 'of'],
        neden: '{discuss} konuyu doğrudan alır, araya edat girmez.', ipucu: ['{talk} ile {discuss} bu konuda ayrı düşünüyor.', 'Fazladan iki edat var, ikisi de misafir.'] },
      { id: 'n5', tur: 'sec', durum: 'Dede bahçede konuşuyor. Karşısında kimse yok, yalnızca domatesler.', cumle: 'He cares ___ his tomatoes more than football.',
        secenek: ['about', ['from', '{care from} diye bir öbek yok. Önemsediğin şey {about} ile gelir: {care about}.'], ['with', 'Önemsemek: {care about}. {with} bu fiille gelmez.']],
        tr: 'Domateslerini futboldan çok önemsiyor.', neden: '{care about}: önemsemek. {care for}: birinin bakımını yapmak.', ipucu: ['Önemsediği konu ne?', '{talk, ask, read} fiillerindeki “hakkında” kelimesi.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'ask', fiil: 'ask / the manager', durum: 'Lokantadasınız. Çorban soğudu, garson telefonuna bakıyor.', cumle: 'I’m going to ___ the manager!', cevap: ['ask for'],
        tani: { 'ask': '{ask the manager} ona soru sormak. Müdürü istemek, çağırtmak: {ask for}.', 'ask to': 'Birini, bir şeyi istemek: {ask for}.', 'ask about': '{ask about} onun hakkında soru sormak. Çağırtmak: {ask for}.', 'ask after': 'Hâlini hatırını sormak olurdu! Çağırtmak: {ask for}.' },
        tr: 'Müdürü çağırtacağım!', neden: '{ask for}: bir şeyi ya da birini istemek.', ipucu: ['Soru sormayacaksın, müdürü isteyeceksin.', '{look} ararken aldığı edat.'] },
      { id: 'n7', tur: 'sec', durum: 'Mina iş ilanını buzdolabına yapıştırdı. Yanına da bir uğur böceği.', cumle: 'I’m going to apply ___ that job at the zoo.',
        secenek: ['for', ['on', 'İstediğin şey {for} ile: {apply for a job}.'], ['about', 'İstediğin şey {for} ile: {apply for a job}.']],
        tr: 'Hayvanat bahçesindeki o işe başvuracağım.', neden: '{apply for} + iş, burs, vize. {apply to} + şirket, okul.', ipucu: ['İstediği şey bir iş.', '{ask, wait, look} hangi edatı alıyorsa.'] },
      { id: 'n8', tur: 'diz', durum: 'Gazetede bir kuyruklu yıldız fotoğrafı var. Deniz çok heyecanlı.', tr: 'Bunu dün internette okudum.', parca: ['I read', 'about it', 'on the internet', 'yesterday.'], sahte: ['of it', 'in the internet'], alternatif: ['Yesterday I read about it on the internet.'],
        neden: '{read about}: “-i, hakkında okumak”. Zaman sonda.', ipucu: ['Yıldızın kendisini değil, onunla ilgili bir şey okudu.', 'Yayın ve ağ hangi edatı alıyordu?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'take', fiil: 'take / care / Mozart', durum: 'Nora bir haftalığına Roma’ya gidiyor. Balığı kavanozda sana bakıyor.', diyalog: [['Nora', 'Will you ___ Mozart while I’m away?'], ['Sen', 'Of course. Does he like music?']], cevap: ['take care of'],
        tani: { 'take care': 'Kime? {of} gerekir: {take care of Mozart}.', 'take care for': '{care for}, ama {take care of}.', 'take care about': '{care about}, ama {take care of}.', 'take care to': 'Birine bakmak: {take care of}.' },
        tr: 'Ben yokken Mozart’a bakar mısın?', neden: '{take care of} = {look after}. Üç kelime, tek iş.', ipucu: ['{care for}, {care about} derken bu kalıp başka bir edat seçiyor.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Turist danışmasında iki görevli molada konuşuyor.', diyalog: [['Kerem', 'A man asked for the castle.'], ['Ece', 'A man asked about the castle.']],
        secenek: ['Kerem’e göre adam kaleyi istemiş, Ece’ye göre kale hakkında soru sormuş.', ['Ece’ye göre adam kaleyi istemiş, Kerem’e göre kale hakkında soru sormuş.', '{ask for}: istemek. Bunu söyleyen Kerem.'], ['İkisine göre de adam kalenin yolunu bulamamış.', 'Yol sormak {ask the way to}. Burada biri istiyor, biri merak ediyor.']],
        tr: 'Kerem: Bir adam kaleyi istedi. Ece: Bir adam kaleyi sordu.', neden: '{for}: ver bana. {about}: anlat bana.', ipucu: ['Hangi adam cüzdanını çıkarmış olabilir?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'do / something', durum: 'Tavandan su damlıyor. Kova doldu, ikinci kova da doldu.', diyalog: [['Mina', 'The roof’s been like this for a month!'], ['Kerem', 'OK, OK. I’ll ___ it today.']], cevap: ['do something about'],
        tani: { 'do something': 'Neyi düzelteceksin? {do something about it}.', 'do something for': '{for} yararına yapmak. Soruna el atmak: {do something about}.', 'do something to': '{do something to} ona bir zarar vermek gibi. Soruna el atmak: {about}.', 'do something with': 'Soruna el atmak: {do something about}.' },
        tr: 'Tamam, tamam. Bugün bir çaresine bakarım.', neden: '{do something about} + sorun: çaresine bakmak.', ipucu: ['Sorun bir konu. Hangi edat “ilgili” diyordu?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora gelecek hafta senin evinde kalacak, sen yoksun. Ona bir not yaz: neye baksın, neyi arasın, kimi beklesin?', diyalog: [['Nora', 'Is there anything I should know?'], ['Sen', '...']], 
        olcut: ['{look after} ya da {take care of}.', '{look for}, {wait for} ya da {ask for}.', '{talk about, care about} ya da edatsız {discuss}.'], ornek: 'Please look after the cat and the plants. If you can’t find the cat, look for her in the oven. It’s off, don’t worry! Wait for the post on Tuesday, because I’ve asked for new keys. Take care of the green plant, but don’t talk to it. My neighbour will talk about politics. You don’t have to discuss it with him. He only cares about cheese.' },
      { id: 'o5', tur: 'sec', durum: 'Kütüphanede bir çocuk elinde kopmuş kapakla duruyor. Görevli gülümsüyor.', diyalog: [['Çocuk', 'Do you have a book ___ pirates?'], ['Görevli', 'Who ate the last one?']],
        secenek: ['about', ['at', '{at} yer ya da hedef söyler. Konu: {a book about}.'], ['for', '{for} kime ya da neye yönelik olduğunu söyler. Konu: {about}.']],
        tr: 'Korsanlarla ilgili bir kitabınız var mı?', neden: 'Kitap korsanlara ait değil, onları anlatıyor. Konu {about} ile söylenir.', ipucu: ['Kitabın konusu ne?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'leave / Paris', durum: 'Havaalanında son çağrı yapılıyor. Kerem hâlâ simit yiyor.', diyalog: [['Mina', 'When does the plane ___ Paris?'], ['Kerem', 'Three minutes ago.']], cevap: ['leave for'],
        tani: { 'leave': '{leave Paris} Paris’ten ayrılmak olur! Paris’e kalkmak: {leave for}.', 'leave to': '“Paris’e” {to} değil: {leave for Paris}.', 'leaves for': '{does} {-s} ekini taşıyor: {leave for}.' },
        tr: 'Uçak Paris’e kaçta kalkıyor? — Üç dakika önce.', neden: '{leave for} + varılacak yer. {leave} + yer: oradan ayrılmak.', ipucu: ['Fiil tek başına “ayrılmak” demek. Yönü gösteren edat gerekli.'] },
      { id: 'o7', tur: 'diz', durum: 'Hemşire telefonda. Ali’nin kolu alçıda, yüzü asık.', tr: 'Annesi hastayken ona kim bakacak?', parca: ['Who’s going', 'to look', 'after him?'], sahte: ['for him?', 'to him?'],
        neden: '{look after}: bakımını üstlenmek. {look for} kaybolanı aramaktır.', ipucu: ['Ali kayıp değil, bakıma ihtiyacı var.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir bebek bakıcısı ilan verdi: bakılacak “bebek” aslında küçük bir ejderha. İlk gününü anlat.', 
        olcut: ['{look after} ya da {take care of}.', 'İki {for}: {look for, wait for, ask for, apply for}.', 'İki {about}: {talk about, care about, do something about}.'], ornek: 'I applied for a normal job. They asked me about children, not about dragons. On Monday I looked after Rosa for six hours. She asked for milk, then for coal. I looked for her in every room. She was in the chimney. I had to do something about the curtains, because they were on fire. We talked about knights. She only cares about one: he gave her a biscuit. I’m waiting for her parents now. They’re four hours late.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Evcil hayvanına ya da çiçeklerine bakacak arkadaşına bir not yaz.', kariyer: 'İzne çıkarken işlerini devralacak kişiye not yaz: neyle ilgilensin, neyi beklesin, neyi görüşsün?', 
        olcut: ['{take care of} ya da {look after}.', '{wait for} ya da {look for}.', 'Edatsız {discuss} ya da {talk about}.'], ornek: 'Hi Ali, thanks for taking care of my work! Please wait for Nora’s call on Monday. She’ll ask for the new prices. Don’t discuss the old ones with her. If you’re looking for the contract, it’s under the plant. Someone needs to look after the plant, too. The boss may talk about the budget for an hour. Just smile. He cares about smiles.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir çift eldivenden biri kayıp. Kayıp eldiven ile onu arayan eldiven sonunda buluşuyor.', 
        olcut: ['{look for} ve {wait for}.', '{care about} ya da {look after}.', '{talk about} ya da {ask about}.'], ornek: 'Left: I’ve been looking for you since January! Right: I was waiting for you under the bus. Left: I asked about you at every stop. Right: Did anybody care about me? Left: A dog did. He looked after your thumb. Right: Let’s not talk about the dog. Left: Why? Right: We’re engaged. Left: Then I’ll ask for a bigger pocket.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. İlanda {We’re looking for}, uygulamada {Wait for me}, sitede {Learn about} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Küçük kelimenin fiile kattığı anlamı söyledim.', 'Kendi ilanımı yazdım.'], ornek: 'A cafe window says: We’re looking for a cook. They want one, so it’s for. A museum website says: Learn about the stars. That’s the topic. A dog park sign says: Please look after your dog. My own advert: I’m looking for my left slipper. If you find it, please take care of it.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The whole village is searching ___ the lost sheep.',  secenek: ['for', ['after', '{look after} bakmak. Aramak: {search for}.'], ['of', 'Arama {for} ile: {search for, look for}.']],  tr: 'Bütün köy kayıp koyunu arıyor.', neden: '{search for} = {look for}, biraz daha ciddi.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'about', fiil: '? / your childhood', cumle: 'You never talk ___ your childhood.', cevap: ['about'],  tani: { 'for': 'Konu {about} ile: {talk about}.', 'from': '“Çocukluğundan söz etmek”teki “-dan” {from} değil: {about}.', 'over': 'Konu {about} ile: {talk about}.' },  tr: 'Çocukluğundan hiç söz etmiyorsun.', neden: '{talk about, read about, ask about}: konu {about} ile.' },
      { id: 'h3', tur: 'sec', cumle: 'My sister looks ___ two hundred bees.',  secenek: ['after', ['about', 'Bakımını üstlenmek: {look after}.'], ['to', '“Arılara bakıyor”daki “-a” {to} değil: {look after}.']],  tr: 'Ablam iki yüz arıya bakıyor.', neden: '{look after} = {take care of}: bakım.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: '? / help', cumle: 'I’ve asked ___, but nobody came.', cevap: ['for help'],  tani: { 'help': 'Bir şey istemek: {ask for help}.', 'to help': '“Yardım istedim”: {ask for help}.', 'about help': 'Yardımı istedin, konuşmadın: {for help}.' },  tr: 'Yardım istedim ama kimse gelmedi.', neden: '{ask for} + istenen şey.' },
      { id: 'h5', tur: 'sec', cumle: 'Let’s ___ the menu before the guests arrive.',  secenek: ['discuss', ['discuss about', '{discuss} konuyu doğrudan alır, {about} fazladan.'], ['talk', '{talk} edat ister: {talk about the menu}.']],  tr: 'Misafirler gelmeden menüyü konuşalım.', neden: '{discuss} edatsız, {talk about} edatlı. Anlam aynı.' },
      { id: 'h6', tur: 'diz', tr: 'Kimin kazandığı umurumda değil.', parca: ['I don’t', 'care', 'about', 'the winner.'], sahte: ['for', 'from'],  neden: '{care about}: önemsemek. Olumsuzu “umurumda değil”.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'İstenen şey {for}, konu {about}, bakım {look after} ya da {take care of}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{look for} aramak, {look after} bakmak, {wait for} beklemek, {ask for} istemek.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Fiil aynı, iş başka: küçük kelimeye bak.' };
      }
    ]
  });
})();
