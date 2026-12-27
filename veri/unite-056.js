/* Ünite 56: -ing mi, to mu? 1 (remember, regret, go on, forget; begin, start) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, fiil, doğru biçim: ing/to, devam ipucu, TR, neden sapma] */
  var HATIRLA = {
    gunluk: [
      ['I remember ', 'lock', 'ing', ' the door. The key was cold in my hand', 'Kapıyı kilitlediğimi hatırlıyorum. Anahtar elimde buz gibiydi.'], ['Please remember ', 'lock', 'to', ' the door when you leave', 'Çıkarken lütfen kapıyı kilitlemeyi unutma.'],
      ['I remember ', 'see', 'ing', ' snow for the first time. I was four', 'Karı ilk gördüğüm günü hatırlıyorum. Dört yaşındaydım.'], ['Did you remember ', 'buy', 'to', ' milk? The bottle’s empty', 'Süt almayı unutmadın, değil mi? Şişe boş.'],
      ['He remembered ', 'take', 'to', ' his umbrella this time, so he stayed dry', 'Bu kez şemsiyesini almayı unutmadı, ıslanmadı.']
    ],
    kariyer: [
      ['I remember ', 'send', 'ing', ' the file. It was on Monday', 'Dosyayı gönderdiğimi hatırlıyorum. Pazartesiydi.'], ['Remember ', 'send', 'to', ' the file before five, please', 'Lütfen beşten önce dosyayı göndermeyi unutma.'],
      ['Do you remember ', 'meet', 'ing', ' this client last year?', 'Geçen yıl bu müşteriyle tanıştığını hatırlıyor musun?'], ['Did she remember ', 'call', 'to', ' the bank, or shall I do it?', 'Bankayı aramayı unutmadı ya? Yoksa ben mi arayayım?']
    ]
  };
  /* [cümle başı, fiil, doğru, devam, sapma nedeni, TR] */
  var PISMAN = {
    gunluk: [['I regret ', 'eat', 'eating', ' that third piece of cake', 'O üçüncü dilim pastayı yediğime pişmanım.'], ['She regrets ', 'not learn', 'not learning', ' to swim as a child', 'Çocukken yüzme öğrenmediğine pişman.'], ['Do you regret ', 'cut', 'cutting', ' your hair?', 'Saçını kestiğine pişman mısın?']],
    kariyer: [['He regrets ', 'leave', 'leaving', ' his old job', 'Eski işinden ayrıldığına pişman.'], ['We don’t regret ', 'move', 'moving', ' to a smaller office', 'Daha küçük bir ofise taşındığımıza pişman değiliz.'], ['I regret ', 'not ask', 'not asking', ' more questions at the interview', 'Görüşmede daha çok soru sormadığıma pişmanım.']]
  };
  /* go on: [durum, doğru, sapma, neden, TR] */
  var SURDUR = [['The baby cried, but Mina went on', 'sleeping', 'to sleep', 'Zaten uyuyordu ve sürdürdü: {went on sleeping}.', 'Bebek ağladı ama Mina uyumaya devam etti.'], ['She studied music and went on', 'to become a famous singer', 'becoming a famous singer', 'Bu bir sonraki adım: {went on to become}.', 'Müzik okudu, ardından ünlü bir şarkıcı oldu.'], ['It started to rain, but they went on', 'playing', 'to play', 'Oyun zaten sürüyordu: {went on playing}.', 'Yağmur başladı ama onlar oynamayı sürdürdü.'], ['He welcomed everyone and then went on', 'to explain the rules', 'explaining the rules', 'Karşılama bitti, yeni bir işe geçti: {went on to explain}.', 'Herkesi karşıladı, ardından kuralları açıklamaya geçti.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /\?$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 56,
    slogan: 'Yaptığımı hatırlıyorum, yapmayı hatırladım',
    kesif: {
      tur: 'sinif',
      giris: 'Altı cümle, hepsinde {remember} ya da {forget} var. Kendine tek soru sor: önce hangisi oldu, **iş** mi, yoksa **hatırlama** mı?',
      soru: 'Önce hangisi oldu?',
      etiketler: [['is', 'Önce iş'], ['hatir', 'Önce hatırlama']],
      maddeler: [
        { f: 'I remember meeting you.', tr: 'Bir partide tanışmıştınız.', k: 'is', cumle: 'We met first. Now I remember it.', ipucu: 'Tanışma geride mi, ileride mi?' },
        { f: 'I remembered to feed the cat.', tr: 'Kapıdan çıkarken aklına geldi, geri döndün.', k: 'hatir', cumle: 'I remembered first. Then I fed the cat.', ipucu: 'Aklına gelmese mama verir miydin?' },
        { f: 'I’ll never forget seeing the sea.', tr: 'On yaşındaydın, ilk kez görüyordun.', k: 'is', cumle: 'I saw it first. I still remember it.', ipucu: 'Denizi gördüğün gün geride mi kaldı?' },
        { f: 'Don’t forget to pay the bill.', tr: 'Fatura masada, son gün yarın.', k: 'hatir', cumle: 'Remember first. Then pay it.', ipucu: 'Fatura ödendi mi?' },
        { f: 'Do you remember falling off this wall?', tr: 'Dizindeki iz hâlâ duruyor.', k: 'is', cumle: 'You fell first. Do you remember it now?', ipucu: 'Düşme eski bir olay mı?' },
        { f: 'Remember to smile!', tr: 'Fotoğrafçı makineyi kaldırdı.', k: 'hatir', cumle: 'Remember first. Then smile!', ipucu: 'Gülümseme oldu mu, olacak mı?' }
      ],
      sonuc: 'İş **geride** kaldıysa {-ing}: bir anıya bakıyorsun. İş **ileride** ise {to}: yapılacaklar listesine bakıyorsun. Aynı fiil, iki ayrı yön.'
    },
    ogren: {
      sezdir: 'Yatağa girdin, aklına takıldı: “Kapıyı kilitledim mi?” Bir an düşünüyorsun. “Evet, anahtarı çevirdiğimi **hatırlıyorum**.” {I remember locking it.} Öbür gece aklına gelen iş için kalkıyorsun: “Kilitlemeyi **hatırladım**.” {I remembered to lock it.} Biri anı, öteki görev.',
      mantik: [
        '{remember, forget, regret} iki yöne de bakar. {-ing} **geriye**: yapılmış iş. {to} **ileriye**: yapılacak iş. {I regret saying it} “söylediğime pişmanım”. {I regret to say} ise resmî bir kötü haber girişi: “üzülerek söylüyorum”.',
        '{go on doing} aynı işi sürdürmek, {go on to do} bir sonraki işe geçmek. {begin, start, continue} yanında ikisi de olur, anlam değişmez: {It started raining / to rain.} Yalnızca iki {-ing} yan yana gelmesin: {It’s starting to rain.}'
      ],
      kurulum: [
        ['Yaptığımı hatırlıyorum', 'I remember posting the letter.', 'remember + -ing (önce iş)'],
        ['Yapmayı unutmadım', 'I remembered to post the letter.', 'remember + to (önce hatırlama)'],
        ['Yaptığıma pişmanım', 'She regrets selling the house.', 'regret + -ing'],
        ['Yapmayı sürdürdü', 'He went on reading.', 'go on + -ing'],
        ['Ardından ... yaptı', 'He went on to read the next page.', 'go on + to']
      ],
      kullanim: [
        { ad: 'remember + -ing', ac: 'Kafandaki fotoğraf: iş geride.', gunluk: [['I remember sitting under this tree with my dad.', 'Bu ağacın altında babamla oturduğumuzu hatırlıyorum.'], ['Do you remember getting lost in Mardin?', 'Mardin’de kaybolduğumuzu hatırlıyor musun?']], kariyer: [['I don’t remember signing this.', 'Bunu imzaladığımı hatırlamıyorum.']] },
        { ad: 'remember + to', ac: 'Yapılacaklar listesi: iş ileride.', gunluk: [['Remember to take your keys.', 'Anahtarlarını almayı unutma.']], kariyer: [['Did anyone remember to book the room?', 'Odayı ayırtmayı unutmayan oldu mu?']] },
        { ad: 'regret', ac: 'Pişmanlık {-ing}, resmî üzücü haber {to say, to tell you}.', gunluk: [['I regret telling him my secret.', 'Sırrımı ona söylediğime pişmanım.']], kariyer: [['We regret to tell you that the course is full.', 'Üzülerek bildiririz ki kursta yer kalmadı.']] },
        { ad: 'go on', ac: '{-ing}: aynı iş. {to}: sıradaki iş.', gunluk: [['The phone rang, but he went on eating.', 'Telefon çaldı ama o yemeye devam etti.']], kariyer: [['She started as a cleaner and went on to run the hotel.', 'Temizlikçi olarak başladı, sonra oteli yönetti.']] },
        { ad: 'begin, start, continue', ac: '{to} ile de {-ing} ile de anlam aynı kalır; hangisi kulağına hoş gelirse onu seç.', gunluk: [['Suddenly everyone started laughing. / started to laugh.', 'Birden herkes gülmeye başladı.']], kariyer: [['The company continued to grow. / continued growing.', 'Şirket büyümeyi sürdürdü.']] }
      ],
      yazim: [
        ['regret → regretting', 'Son t ikizleşir: regretted, regretting.'],
        ['remember / remind', 'I remember: kendim hatırlarım. Remind me: sen bana hatırlat.']
      ],
      tuzaklar: [
        { yanlis: 'I remember to meet her in 2015.', dogru: 'I remember meeting her in 2015.', neden: '2015 geride kaldı. Anıya bakıyorsun: {-ing}.' },
        { yanlis: 'Remember turning off the lights when you leave.', dogru: 'Remember to turn off the lights when you leave.', neden: 'Işık daha kapanmadı. Görev ileride: {to}.' },
        { yanlis: 'I regret to buy this car.', dogru: 'I regret buying this car.', neden: 'Araba alındı ve pişmansın: {regret} + {-ing}. {regret to} yalnızca resmî kötü haber verir.' },
        { yanlis: 'It’s starting raining.', dogru: 'It’s starting to rain.', neden: '{start} iki biçimi de alır ama iki {-ing} yan yana kulağı tırmalar.' },
        { yanlis: 'She forgot closing the window, so the rain came in.', dogru: 'She forgot to close the window, so the rain came in.', neden: 'Pencere kapanmadı. Yapılmayan görev: {forget to}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I remember giving you the key.', durum: 'Kapıda kaldınız. Sam ne iddia ediyor?', secenekTr: true,
        secenek: ['Anahtarı sana verdiğini.', ['Anahtarı sana vermeyi unuttuğunu.', '{remember giving}: verme işi geride, aklında bir anı gibi duruyor.'], ['Anahtarı sana vermesi gerektiğini.', 'Görev olsaydı {remember to give} derdi.']],
        tr: 'Anahtarı sana verdiğimi hatırlıyorum.', neden: '{remember} + {-ing}: önce iş oldu, şimdi hatırlanıyor.', ipucu: ['{to give} mi duydun, {giving} mi?', '{-ing} geriye bakar.'] },
      { id: 'n2', tur: 'sec', durum: 'Misafirler yolda. Ece kapıdan çıkıyor, sen arkasından sesleniyorsun.', cumle: 'Remember ___ some bread on the way home!',
        secenek: ['to buy', ['buying', 'Ekmek daha alınmadı. Görev ileride: {to buy}.'], ['buy', '{remember} yanında yalın fiil kalmaz: {to buy}.']],
        tr: 'Eve gelirken ekmek almayı unutma!', neden: 'Ekmek henüz alınmadı, iş ileride. {remember buying} deseydin alınmış ekmeği anımsatmış olurdun.', ipucu: ['Ekmek alındı mı?', 'İleriye bakan ok: {to}.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'play', fiil: 'remember / play', durum: 'Eski mahallene döndün. Boş arsa hâlâ orada.', cumle: 'I ___ football here when I was little.', cevap: ['remember playing'],
        tani: { 'remember to play': 'Oyun yıllar önce oynandı, bu bir anı: {remember playing}.', 'remembered playing': 'Hatırlama şu anda oluyor: {remember playing}.', 'remember play': 'İkinci fiil {-ing} alır: {playing}.', 'remember played': 'İkinci fiil {-ing} alır: {playing}.' },
        tr: 'Küçükken burada futbol oynadığımı hatırlıyorum.', neden: 'Aklına gelen, yaşanmış bir anı. {remember} + {-ing} geriye bakar; {remember to play} “oynamayı unutmamak” olurdu.', ipucu: ['Oyun geride mi, ileride mi?', '{remember} + {-ing}.'] },
      { id: 'n4', tur: 'diz', durum: 'Mina eski arabasının yanından geçti, içi sızladı.', tr: 'Mina arabasını sattığına pişman.', parca: ['Mina', 'regrets', 'selling', 'her car.'], sahte: ['to sell', 'sell'],
        neden: 'Olmuş bir işe pişmanlık: {regret} + {-ing}.', ipucu: ['Araba satıldı mı?', 'Satış geride: {-ing}.'] },
      { id: 'n5', tur: 'sec', durum: 'Zil çaldı, herkes çıktı. Kerem başını kaldırmadı bile.', cumle: 'The bell rang, but Kerem went on ___.',
        secenek: ['writing', ['to write', 'Zaten yazıyordu ve sürdürdü. {to write} yeni bir işe geçmek olurdu.'], ['write', '{go on} yanında yalın fiil kalmaz: {writing}.']],
        tr: 'Zil çaldı ama Kerem yazmaya devam etti.', neden: 'Aynı işi sürdürmek: {go on} + {-ing}.', ipucu: ['Zil çalmadan önce ne yapıyordu?', 'Aynı iş mi, yeni iş mi?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'charge', fiil: 'forget / charge', durum: 'Sabah oldu. Telefonun yüzde iki gösteriyor.', cumle: 'Oh no, I ___ my phone last night!', cevap: ['forgot to charge'],
        tani: { 'forgot charging': 'Telefon şarj olmadı. Yapılmayan görev: {forgot to charge}.', 'forget to charge': '{last night}: {forgot}.', 'forgot charge': 'Araya {to} girer: {forgot to charge}.' },
        tr: 'Eyvah, dün gece telefonumu şarj etmeyi unuttum!', neden: 'Yapılmayan görev: {forget to} + yalın fiil.', ipucu: ['Telefon şarj oldu mu?', '{forgot} + {to} + ...'] },
      { id: 'n7', tur: 'sec', durum: 'Pencereye vuran ilk damlalar. Çamaşırlar dışarıda.', cumle: 'Quick! It’s starting ___!',
        secenek: ['to rain', ['raining', '{starting} zaten {-ing}. İkisi yan yana gelmesin: {to rain}.'], ['rain', '{start} yanında {to} gerekir: {to rain}.']],
        tr: 'Çabuk! Yağmur başlıyor!', neden: '{start} iki biçimi de alır ama {starting} yanında {to} seçilir.', ipucu: ['İki {-ing} yan yana iyi durur mu?', '{starting} + ...'] },
      { id: 'n8', tur: 'diz', durum: 'Büyükannen çocukluğunu anlatıyor, gözleri parlıyor.', tr: 'İlk kez trene bindiğim günü hiç unutmayacağım.', parca: ['I’ll never', 'forget', 'taking', 'a train', 'for the first time.'], sahte: ['to take', 'took'],
        neden: 'Unutulmayan bir anı: {never forget} + {-ing}.', ipucu: ['Tren yolculuğu geride mi, ileride mi?', '{forget} da {remember} gibi iki yöne bakar.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'turn', fiil: 'remember / turn off', durum: 'Otobandasınız. Ece birden koltukta doğruldu.', diyalog: [['Ece', 'The oven! Is it still on?'], ['Sen', 'Don’t worry. I ___ it off. I checked it twice.']], cevap: ['remember turning'],
        tani: { 'remember to turn': 'İş yapıldı ve gözünün önünde: {remember turning}.', 'remembered to turn': 'Bu “kapatmayı unutmadım” olur; anlamca yakın ama burada anıyı anlatıyorsun: {remember turning}.', 'remember turn': 'İkinci fiil {-ing} alır: {turning}.' },
        kural: 'Yapılmış iş geriye bakar: {remember} + {-ing}.', tr: 'Merak etme. Kapattığımı hatırlıyorum. İki kez baktım.', neden: 'Geride kalan iş, akıldaki görüntü: {remember} + {-ing}.', ipucu: ['“Kapattığımı hatırlıyorum”: iş yapılmış.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Sam ile Nora’nın bir mektubu vardı. İkisine de soruyorsun.', diyalog: [['Sam', 'I remembered to post the letter.'], ['Nora', 'I remember posting the letter.']],
        secenek: ['Sam görevini unutmadığını, Nora o anı hatırladığını söylüyor.', ['Sam o anı hatırladığını, Nora görevini unutmadığını söylüyor.', '{remembered to} görevi hatırlayıp yapmaktır. Bunu söyleyen Sam.'], ['İkisi de mektubu göndermeyi unutmuş.', 'İki cümlede de mektup gitmiş. Fark, neyin önce olduğunda.']],
        tr: 'Sam: Mektubu göndermeyi unutmadım. Nora: Mektubu gönderdiğimi hatırlıyorum.', neden: '{to}: önce hatırla, sonra yap. {-ing}: önce yap, sonra hatırla.', ipucu: ['Kimin cümlesinde önce hatırlama var?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'regret / say', durum: 'Kerem dün Mina’ya “Resmin çirkin” dedi. Bugün suratı asık.', diyalog: [['Ece', 'You look sad.'], ['Kerem', 'I ___ that to Mina. I must call her.']], cevap: ['regret saying', 'regret having said'],
        tani: { 'regret to say': 'Bu “üzülerek söylüyorum” diye haber vermek olur. Sen söylediğine pişmansın: {regret saying}.', 'regret say': 'İkinci fiil {-ing} alır: {saying}.', 'regret said': 'İkinci fiil {-ing} alır: {saying}.' },
        tr: 'Mina’ya öyle söylediğime pişmanım. Onu aramalıyım.', neden: 'Söylenmiş söze pişmanlık: {regret} + {-ing}.', ipucu: ['Söz ağızdan çıktı mı? O zaman geriye bak.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora çocukluğunu soruyor. İlk anılarını, bir pişmanlığını ve hep unuttuğun bir işi anlat.', diyalog: [['Nora', 'I remember falling asleep in a cinema when I was five. What’s your first memory?'], ['Sen', '...']],
        olcut: ['En az iki {remember} + {-ing} anısı.', 'Bir {regret} + {-ing}.', 'Bir {forget to} ya da {remember to}.'], ornek: 'I remember eating snow in our garden. I remember being very proud of it! I also remember hiding my sister’s shoes. I regret doing that, because she cried all day. My mum never forgets to tell this story. I always forget to say sorry again!' },
      { id: 'o5', tur: 'sec', durum: 'Bir belgesel izliyorsunuz. Ekranda küçük bir balıkçı çocuk var.', diyalog: [['Sam', 'Is that boy famous now?'], ['Mina', 'Yes! He left the village and went on ___ three restaurants.']],
        secenek: ['to open', ['opening', 'Lokantalar sonraki adım, süren bir iş değil: {went on to open}.'], ['open', '{go on} yanında yalın fiil kalmaz: {to open}.']],
        tr: 'Evet! Köyden ayrıldı, sonra üç lokanta açtı.', neden: 'Sıradaki işe geçmek: {go on to} + yalın fiil.', ipucu: ['Köyde lokanta mı açıyordu, yoksa bu yeni bir adım mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'tell', fiil: 'regret / tell / you', durum: 'Havayolundan resmî bir mektup geldi. İlk satırı okuyorsun.', diyalog: [['Deniz', 'What does it say?'], ['Sen', '“We ___ that your flight has been cancelled.”']], cevap: ['regret to tell you'],
        tani: { 'regret telling you': 'Bu “söylediğimize pişmanız” olur. Haber şimdi veriliyor: {regret to tell you}.', 'regret tell you': 'Araya {to} girer: {regret to tell you}.', 'regret to tell': 'Kişi de gerekir: {regret to tell you}.' },
        tr: '“Uçuşunuzun iptal edildiğini üzülerek bildiririz.”', neden: 'Resmî kötü haber: {regret to tell / say / inform}.', ipucu: ['Haber şu anda veriliyor, geride değil.'] },
      { id: 'o7', tur: 'diz', durum: 'Pasaport kontrolü. Memur ekrana, sonra sana bakıyor.', tr: 'Bu fotoğrafı çektirdiğimi hatırlamıyorum.', parca: ['I', 'don’t remember', 'having', 'this photo', 'taken.'], sahte: ['to have', 'take.'],
        neden: 'Anı {-ing} ister: {remember having}. Ardından {have} + şey + üçüncü biçim.', ipucu: ['“Çektirmek”: {have this photo taken}. Şimdi {have} fiiline {-ing} ekle.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'On yaşındaki hâline bir mektup yaz. Neleri hatırlıyorsun, neye pişmansın, ona neyi unutmamasını söylersin?',
        olcut: ['{remember} hem {-ing} hem {to} ile geçiyor.', 'En az bir {regret} + {-ing}.', 'Bir {go on} ya da {never forget} cümlesi.'], ornek: 'Dear little me, I remember climbing that tree every afternoon. I remember not being able to get down! I regret giving up the piano, so please go on playing. Remember to call your grandparents. I’ll never forget sitting on their balcony. Don’t forget to write things down. You’ll want to read them one day.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Komşun evini sana emanet edip bir not bıraktı: neleri unutmamanı istemiş, neleri yaptığını hatırlıyor? Ona cevap yaz. Bir de küçük bir itirafın var.', kariyer: 'Bir iş arkadaşın izne çıkarken sana not bıraktı: neleri unutmamanı istemiş, neleri yaptığını hatırlıyor? Ona cevap yaz. Bir de küçük bir itirafın var.',
        olcut: ['En az iki {remembered to}.', 'Bir {remember} + {-ing}.', 'Bir {forgot to} ya da {regret}.'], ornek: 'Hi Nora! I remembered to water your plants and I remembered to call the client. You say you gave me the green file, but I don’t remember getting it. I’m afraid I forgot to feed your fish on Tuesday. He’s fine, but he won’t look at me. I regret telling him my problems!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Hafızasını kaybeden bir kahraman bir istasyonda uyanıyor. Neleri hatırlıyor, neleri hatırlamıyor, cebindeki kâğıtta ne yazıyor?',
        olcut: ['En az iki {remember} + {-ing}.', 'Kâğıtta {Remember to ...} var.', 'Son cümle merak bıraktı.'], ornek: 'He woke up on a bench. He remembered buying a ticket, but he didn’t remember choosing the city. He remembered hearing a violin. There was a note in his pocket: Remember to be on platform four at noon. It was his own handwriting. At noon the violin started to play again.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tabelalarda {Remember to ...}, resmî mektuplarda {We regret to ...}, şarkılarda {I remember when ...} geçer. İki örnek bul ya da hatırla. Geriye mi bakıyor, ileriye mi?',
        olcut: ['Gerçek örnekler yakaladım.', 'Yönünü söyledim: geri ya da ileri.', 'Aynı fiilin öbür yönünü de yazdım.'], ornek: 'A sign in a hotel says: Remember to leave your key. It looks forward. The other direction is: I remember leaving my key. An email says: We regret to tell you there are no rooms. And me? I regret not booking earlier!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I clearly remember ___ this door. Who opened it?', secenek: ['closing', ['to close', 'Kapı kapanmıştı, anı geride: {closing}.'], ['close', 'İkinci fiil {-ing} alır: {closing}.']], tr: 'Bu kapıyı kapattığımı çok iyi hatırlıyorum. Kim açtı?', neden: 'Geride kalan iş: {remember} + {-ing}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'bring', fiil: 'remember / bring', cumle: 'It’s cold at night there, so ___ a warm jumper with you.', cevap: ['remember to bring'], tani: { 'remember bringing': 'Kazak daha çantada değil: {remember to bring}.', 'remember bring': 'Araya {to} girer: {remember to bring}.' }, tr: 'Orada geceleri soğuk olur, o yüzden yanına kalın bir kazak almayı unutma.', neden: 'Yapılacak iş: {remember to} + yalın fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'We were tired, but we went on ___ until we saw the lake.', secenek: ['walking', ['to walk', 'Zaten yürüyorlardı ve sürdürdüler: {walking}.'], ['walk', '{go on} yanında {-ing} gelir: {walking}.']], tr: 'Yorgunduk ama gölü görene kadar yürümeyi sürdürdük.', neden: 'Aynı işi sürdürmek: {go on} + {-ing}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'learn', fiil: 'not / learn', cumle: 'My grandfather regrets ___ English when he was young.', cevap: ['not learning', 'not having learned', 'not having learnt'], tani: { 'to not learn': 'Geride kalmış bir eksik: {not learning}.', 'not to learn': '{regret} geriye bakarken {-ing} ister: {not learning}.', 'did not learn': '{-ing} biçiminin olumsuzu {not} + {-ing}.', learning: 'Öğrenmediğine pişman: {not learning}.' }, tr: 'Dedem gençken İngilizce öğrenmediğine pişman.', neden: '{regret} + {not} + {-ing}: yapılmamış işe pişmanlık.' },
      { id: 'h5', tur: 'sec', cumle: 'Sorry I’m late. I forgot ___ my alarm.', secenek: ['to set', ['setting', 'Alarm kurulmadı: yapılmayan görev {to set}.'], ['set', 'Araya {to} girer: {forgot to set}.']], tr: 'Geç kaldım, pardon. Alarmımı kurmayı unuttum.', neden: 'Yapılmayan görev: {forget to} + yalın fiil.' },
      { id: 'h6', tur: 'diz', tr: 'Bana yardım ettiğini hiç unutmayacağım.', parca: ['I’ll', 'never forget', 'you', 'helping', 'me.'], sahte: ['to help', 'helped'], neden: 'Kişi araya girebilir: {forget} + kişi + {-ing}.' }
    ],

    uret: [
      function () {
        var o = al(HATIRLA), t = {}, g = T.dil.ing(o[1]), c = o[2] === 'ing' ? g : 'to ' + o[1], s = o[2] === 'ing' ? 'to ' + o[1] : g;
        t[s] = o[2] === 'ing' ? 'Bu iş yapıldı bitti, geriye bakıyorsun: {' + c + '}.' : 'İş, hatırlamadan sonra geliyor, bir görev: {' + c + '}.';
        t[o[1]] = '{remember} yanında yalın fiil kalmaz: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: o[1], tani: t, cumle: bitir(o[0] + '___' + o[3]), cevap: [c], tr: o[4], neden: o[2] === 'ing' ? 'Önce iş, sonra hatırlama: {-ing}.' : 'Önce hatırlama, sonra iş: {to}.' };
      },
      function () {
        var o = al(PISMAN), t = {}, y = o[1].replace('not ', ''), n = /^not /.test(o[1]);
        t[(n ? 'not ' : '') + 'to ' + y] = '{regret to} yalnızca resmî kötü haber verir. Pişmanlık {-ing} ister: {' + o[2] + '}.';
        t[o[1]] = 'İkinci fiil {-ing} alır: {' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: y, fiil: (n ? 'not / ' : '') + y, tani: t, cumle: bitir(o[0] + '___' + o[3]), cevap: [o[2]], tr: o[4], neden: 'Geride kalana pişmanlık: {regret} + ' + (n ? '{not} + ' : '') + '{-ing}.' };
      },
      function () {
        var o = R.sec(SURDUR), yalin = o[2].replace(/^to /, '').replace(/^becoming/, 'become').replace(/^explaining/, 'explain');
        return { tur: 'sec', cumle: o[0] + ' ___.',
          secenek: [o[1], [o[2], o[3]], [yalin, '{go on} yanında yalın fiil tek başına kalmaz: {' + o[1] + '}.']],
          tr: o[4], neden: '{go on} + {-ing}: aynı iş sürüyor. {go on to}: sıradaki işe geçiliyor.' };
      }
    ]
  });
})();
