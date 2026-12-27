/* Ünite 45: it is said that ..., he is said to ..., be supposed to ... */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [kim ne yaparmış, zamir, be, fiil, devamı, TR] */
  var DENIR = {
    gunluk: [['Ece’s uncle speaks nine languages', 'He', 'is', 'speak', 'nine languages', 'Ece’nin amcasının dokuz dil konuştuğu söylenir.'], ['the house on the hill has a secret garden', 'It', 'is', 'have', 'a secret garden', 'Tepedeki evin gizli bir bahçesi olduğu söylenir.'], ['crows remember faces', 'They', 'are', 'remember', 'faces', 'Kargaların yüzleri hatırladığı söylenir.'], ['Mina’s grandmother swims every day', 'She', 'is', 'swim', 'every day', 'Mina’nın büyükannesinin her gün yüzdüğü söylenir.']],
    kariyer: [['the new manager starts work at five', 'She', 'is', 'start', 'work at five', 'Yeni müdürün işe beşte başladığı söylenir.'], ['this company pays well', 'It', 'is', 'pay', 'well', 'Bu şirketin iyi para verdiği söylenir.'], ['their designers work at night', 'They', 'are', 'work', 'at night', 'Tasarımcılarının gece çalıştığı söylenir.'], ['the owner knows every customer', 'He', 'is', 'know', 'every customer', 'Dükkân sahibinin her müşteriyi tanıdığı söylenir.']]
  };
  /* [özne, was/were, fiil, devamı, gerçek, TR plan, TR gerçek] */
  var PLAN = {
    gunluk: [['The film', 'was', 'start', 'at eight', 'but it started at nine', 'Film sekizde başlayacaktı', 'ama dokuzda başladı'], ['Kerem', 'was', 'bring', 'the bread', 'but he forgot', 'Ekmeği Kerem getirecekti', 'ama unuttu'], ['We', 'were', 'meet', 'at the station', 'but nobody came', 'İstasyonda buluşacaktık', 'ama kimse gelmedi'], ['It', 'was', 'be', 'a surprise', 'but Sam told everyone', 'Bu bir sürpriz olacaktı', 'ama Sam herkese söyledi']],
    kariyer: [['The meeting', 'was', 'end', 'at noon', 'but it ended at three', 'Toplantı öğlen bitecekti', 'ama üçte bitti'], ['The order', 'was', 'arrive', 'on Monday', 'but it came on Friday', 'Sipariş pazartesi gelecekti', 'ama cuma geldi'], ['They', 'were', 'send', 'the file', 'but they forgot', 'Dosyayı göndereceklerdi', 'ama unuttular'], ['Deniz', 'was', 'call', 'the client', 'but she was too busy', 'Müşteriyi Deniz arayacaktı', 'ama çok yoğundu']]
  };
  /* [tabela, fiil + devamı, TR] */
  var YASAK = [['The sign says “No food”.', 'eat in here', 'Tabelada “Yiyecek yasak” yazıyor.', 'Burada bir şey yememen gerekiyor.'], ['The baby is asleep.', 'make any noise', 'Bebek uyuyor.', 'Hiç ses çıkarmaman gerekiyor.'], ['That door is for staff only.', 'go in there', 'O kapı yalnızca çalışanlar için.', 'Oraya girmemen gerekiyor.'], ['It’s a museum!', 'touch the paintings', 'Burası bir müze!', 'Tablolara dokunmaman gerekiyor.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 45,
    slogan: 'Diyorlar ki, güya, sözde',
    kesif: {
      tur: 'sinif',
      giris: '{be supposed to} üç ayrı işe koşuyor. Altı cümlenin her birinde hangisi var? Durumu oku, seç.',
      soru: 'Bu cümlede supposed to ne anlatıyor?',
      etiketler: [['laf', 'Söylenti'], ['plan', 'Plan'], ['kural', 'Kural']],
      maddeler: [
        { f: 'Let’s try that cafe. The cakes are supposed to be amazing.', tr: 'Kafeye hiç gitmedin, pastalarını duydun.', k: 'laf', cumle: 'People say the cakes are amazing.', ipucu: 'Pastaları tattın mı, yoksa birinden mi duydun?' },
        { f: 'Where’s Kerem? He was supposed to be here at two.', tr: 'Saat üç, Kerem ortada yok.', k: 'plan', cumle: 'That was the plan, but he isn’t here.', ipucu: 'Saat ikide ne olacaktı, ne oldu?' },
        { f: 'Shh! We’re not supposed to talk in here.', tr: 'Kütüphanedesiniz.', k: 'kural', cumle: 'It isn’t allowed.', ipucu: 'Kütüphanede konuşmak bir söylenti mi, bir yasak mı?' },
        { f: 'You’re supposed to take your shoes off.', tr: 'Evin girişindesiniz, terlikler dizili.', k: 'kural', cumle: 'It’s the rule in this house.', ipucu: 'Terlikler sana ne yapman gerektiğini söylüyor?' },
        { f: 'This tea is supposed to help you sleep.', tr: 'Aktar öyle söylemiş, sen denemedin.', k: 'laf', cumle: 'People say it helps.', ipucu: 'Bu bilgi kimden geliyor?' },
        { f: 'It was supposed to be a quiet weekend!', tr: 'On iki misafir geldi.', k: 'plan', cumle: 'We planned a quiet weekend, but it wasn’t.', ipucu: 'Hafta sonu nasıl olacaktı, nasıl oldu?' }
      ],
      sonuc: 'Ortak fikir: “beklenen bu.” Herkes öyle **söylüyorsa** söylenti, öyle **kararlaştırıldıysa** plan, öyle **gerekiyorsa** kural. {was supposed to} çoğu kez “ama olmadı” diye biter.'
    },
    ogren: {
      sezdir: 'Köyün girişinde eski bir çeşme. Yaşlı bir adam fısıldıyor: “Bu sudan içenin yüz yıl yaşadığı söylenir.” Kim söylemiş? Belli değil, zaten önemi de yok. {It’s said that ...} İşte “-dığı söylenir, güya, sözde” üçlüsünün İngilizcesi.',
      mantik: [
        'Aynı söylentinin iki yolu var. {It is said that} + tam cümle: {It’s said that she reads minds.} Ya da kişi başa geçer: {She is said to read minds.} {say} yerine {think, believe, expect, know, report} da gelebilir. Haber dilidir; konuşurken {People say ...} daha rahat.',
        '{be supposed to} günlük hayatın asıl yıldızı. Söylenti: “güya iyiymiş”. Plan: “-ecekti”. Kural: “-men gerekiyor”. Olumsuzu “yapmaman gerekir”: {You’re not supposed to touch it.}'
      ],
      kurulum: [
        ['Denir ki', 'It is said that the lake has no bottom.', 'it is said that + cümle'],
        ['-dığı söylenir', 'The lake is said to have no bottom.', 'be said to + yalın fiil'],
        ['Geçmişte yapmış olduğu söylenir', 'He is said to have met a king.', 'be said to + have + 3. biçim'],
        ['Güya; -ecekti; gerekiyor', 'It’s supposed to snow. / I was supposed to call.', 'be supposed to + yalın fiil'],
        ['Yapmaman gerekiyor', 'You aren’t supposed to run here.', 'be + not + supposed to']
      ],
      kullanim: [
        { ad: 'it is said that, he is said to', ac: 'Söylenti, efsane, haber. Kaynağı belirsiz.', gunluk: [['It’s said that cats have nine lives.', 'Kedilerin dokuz canı olduğu söylenir.'], ['The castle is said to have fifty hidden doors.', 'Kalenin elli gizli kapısı olduğu söylenir.']], kariyer: [['Prices are expected to rise in spring.', 'İlkbaharda fiyatların artması bekleniyor.']] },
        { ad: 'said to have done', ac: 'Söylenti bugün, olay geçmişte.', gunluk: [['Our street is said to have been a river.', 'Sokağımızın eskiden bir ırmak olduğu söylenir.']], kariyer: [['The singer is reported to have left the band.', 'Şarkıcının gruptan ayrıldığı bildiriliyor.']] },
        { ad: 'supposed to: güya', ac: '{said to} ile aynı, ama konuşma dili.', gunluk: [['Carrots are supposed to be good for your eyes.', 'Havuç gözlere iyi gelirmiş.']], kariyer: [['The new system is supposed to be faster.', 'Yeni sistem sözde daha hızlı.']] },
        { ad: 'supposed to: plan', ac: '{was/were supposed to} genellikle olmayanı anlatır.', gunluk: [['I was supposed to go to the gym, but I fell asleep.', 'Spor salonuna gidecektim ama uyuyakaldım.'], ['Aren’t you supposed to be at school?', 'Senin okulda olman gerekmiyor mu?']], kariyer: [['The parcel was supposed to come on Tuesday.', 'Paket salı günü gelecekti.']] },
        { ad: 'not supposed to: yasak', ac: '{mustn’t} kadar sert değil: kural böyle.', gunluk: [['We’re not supposed to feed the ducks.', 'Ördekleri beslememiz yasak.']], kariyer: [['You’re not supposed to use this door.', 'Bu kapıyı kullanmamanız gerekiyor.']] }
      ],
      yazim: [
        ['supposed to', 'Söylerken d duyulmaz (sıpoustı) ama yazıda hep vardır.'],
        ['I suppose / I’m supposed to', 'İlki “sanırım”, ikincisi “-mem gerekiyor”. Tek harf, iki ayrı dünya.']
      ],
      tuzaklar: [
        { yanlis: 'She is said that she is very rich.', dogru: 'She is said to be very rich.', neden: 'İki yol karıştı. Kişiyle başlarsan {to} + yalın fiil. Cümle kuracaksan {It is said that she is very rich.}' },
        { yanlis: 'You are suppose to wait here.', dogru: 'You are supposed to wait here.', neden: 'Kulakta kaybolan {-d} yazıda gerekir: {supposed to}.' },
        { yanlis: 'He is said to build this house in 1900.', dogru: 'He is said to have built this house in 1900.', neden: 'Söylenti bugün, ev 1900’de. Eski olay {to have} + üçüncü biçim ister.' },
        { yanlis: 'I supposed to call you yesterday.', dogru: 'I was supposed to call you yesterday.', neden: '“Arayacaktım”: {be} olmadan bu yapı kurulmaz. Dün için {was}.' },
        { yanlis: 'It says that this lake is very deep.', dogru: 'It is said that this lake is very deep.', neden: '{It says} bir yazıyı, tabelayı gösterir. Söylentide {It is said} ya da {People say}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'He was supposed to pick me up at six.', durum: 'Nora yağmurun altında telefonda konuşuyor. Ne olmuş?', secenekTr: true,
        secenek: ['Onu altıda alması kararlaştırılmış ama gelmemiş.', ['Onu altıda almış, şimdi evdeler.', '{was supposed to} plan öyleydi demek. Nora hâlâ dışarıda.'], ['Onu altıda alacağını sanıyor, emin değil.', '“Sanmak” {suppose} olurdu. {was supposed to}: kararlaştırılmıştı.']],
        tr: 'Beni altıda alacaktı.', neden: '{was supposed to}: plan vardı, gerçekleşmedi.', ipucu: ['“-ecekti” ile çevir.', 'Bu cümle genellikle “ama ...” diye sürer.'] },
      { id: 'n2', tur: 'sec', durum: 'Rehber gölün efsanesini anlatıyor.', cumle: 'It ___ that a city lies under this lake.',
        secenek: ['is said', ['says', '{it says} bir yazıyı okurken kullanılır. Söylenti: {it is said}.'], ['is saying', 'Kimse şu anda konuşmuyor. Söylenti: {it is said}.']],
        tr: 'Bu gölün altında bir şehir yattığı söylenir.', neden: 'Kaynağı belirsiz söylenti: {it is said that}.', ipucu: ['“Söylenir”: etken mi, edilgen mi?', '{be} + {say} fiilinin üçüncü biçimi.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'suppose / be', durum: 'Yeni açılan lokantaya hiç gitmediniz ama herkes övüyor.', cumle: 'Let’s eat there. The soup ___ fantastic.', cevap: ['is supposed to be', '’s supposed to be'],
        tani: { 'supposed to be': 'Başına {be} gerekir: {is supposed to be}.', 'is suppose to be': 'Yazıda {-d} kalır: {supposed}.', 'was supposed to be': 'Bu “olacaktı ama olmadı” gibi durur. Söylenti şimdi: {is supposed to be}.' },
        tr: 'Orada yiyelim. Çorbası harikaymış.', neden: 'Duydun, denemedin: {is supposed to be}.', ipucu: ['“Harikaymış”: duyduğun bir şey.', '{is} + {supposed} + {to be}'] },
      { id: 'n4', tur: 'diz', durum: 'Hastanede telefonu çalan birine kibarca söylüyorsun.', tr: 'Burada telefon kullanmamanız gerekiyor.', parca: ['You’re', 'not', 'supposed', 'to use', 'phones', 'in here.'], sahte: ['suppose', 'using'],
        neden: 'Bu senin fikrin değil, hastanenin kuralı. “Beklenen bu değil” demek emir vermekten daha kibardır.', ipucu: ['{not} hangi parçanın arkasına gelir?', '{supposed} + {to} + yalın fiil.'] },
      { id: 'n5', tur: 'sec', durum: 'Kasabanın en yaşlısından söz ediyorsunuz.', cumle: 'She is said ___ a hundred and four.',
        secenek: ['to be', ['that she is', 'Kişiyle başladın: arkasına {to} + yalın fiil. {that} için {It is said that she is ...}'], ['being', '{said} yanında {to} + yalın fiil gelir: {to be}.']],
        tr: 'Yüz dört yaşında olduğu söyleniyor.', neden: '“Yüz dört yaşında olduğu söyleniyor” derken söyleyen belli değil. Kişi başa geçince fiil {to} ile gelir.', ipucu: ['Cümle {She} ile mi, {It} ile mi başlıyor?', '{is said} + {to} + ...'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'call', fiil: 'suppose / call', durum: 'Annene dün söz vermiştin. Aklından çıkmış.', cumle: 'Oh no! I ___ Mum last night!', cevap: ['was supposed to call'],
        tani: { 'supposed to call': '{be} eksik ve olay dün: {was supposed to call}.', 'am supposed to call': '{last night}: {was supposed to call}.', 'was suppose to call': 'Yazıda {-d} kalır: {supposed}.' },
        tr: 'Eyvah! Dün akşam annemi arayacaktım!', neden: '“Arayacaktım” ve aramadın: {was supposed to call}.', ipucu: ['Plan dün içindi: hangi {be}?', '{was} + {supposed to} + yalın fiil.'] },
      { id: 'n7', tur: 'sec', durum: 'Akşam haberlerinde hava durumu.', cumle: 'Heavy snow ___ to fall in the east tonight.',
        secenek: ['is expected', ['expects', 'Kar bir şey beklemiyor, bekleniyor: {is expected}.'], ['is expecting', 'Bekleyen kar değil, uzmanlar: {is expected}.']],
        tr: 'Bu gece doğuda yoğun kar yağması bekleniyor.', neden: '{is expected to}: haber dilinin “-mesi bekleniyor”u.', ipucu: ['Bekleyen kim? Kar mı, uzmanlar mı?', '{is} + üçüncü biçim + {to}.'] },
      { id: 'n8', tur: 'diz', durum: 'Kuzenin saat onda, pijamayla karşında. Okul var.', tr: 'Senin okulda olman gerekmiyor mu?', parca: ['Aren’t', 'you', 'supposed', 'to be', 'at school?'], sahte: ['Don’t', 'being'],
        neden: 'Olması gereken yer okul, ama o karşında. Şaşkın soruda {aren’t} öne geçer.', ipucu: ['Bu yapının yardımcı fiili {do} mu, {be} mi?', '{Aren’t} + özne + {supposed to} ...'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'start', fiil: 'suppose / start', durum: 'Konser salonundasınız. Saat dokuz, sahne boş.', diyalog: [['Ece', 'Are you sure it’s tonight?'], ['Sen', 'Yes! It ___ at eight!']], cevap: ['was supposed to start'],
        tani: { 'is supposed to start': 'Sekiz geçti, başlamadı: {was supposed to start}.', 'supposed to start': '{be} eksik: {was supposed to start}.', started: 'Sahne hâlâ boş. “Başlayacaktı”: {was supposed to start}.' },
        tr: 'Evet! Sekizde başlayacaktı!', neden: 'Plan geçti, olmadı: {was supposed to}.', ipucu: ['Sekiz geride kaldı ve bir şey olmadı.'] },
      { id: 'o2', tur: 'sec', durum: 'Arkadaşın eski bir evin fotoğrafını gösteriyor.', diyalog: [['Sam', 'Who lived here?'], ['Sen', 'A famous painter. He’s said ___ his best work in the kitchen!']],
        secenek: ['to have painted', ['to paint', 'Ressam eski bir zamanda yaşadı. Eski olay: {to have painted}.'], ['that he painted', '{He’s said} yanında {to} gelir. {that} için {It’s said that he painted}.']],
        tr: 'Ünlü bir ressam. En iyi eserini mutfakta yaptığı söylenir!', neden: 'Söylenti bugün, olay geçmişte: {to have} + üçüncü biçim.', ipucu: ['Resim ne zaman yapıldı: şimdi mi, o zaman mı?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'tell', fiil: 'suppose / not / tell', durum: 'Sam, Mina’ya yaptığınız sürpriz partiyi ağzından kaçırdı.', diyalog: [['Sam', 'So, Mina knows about the party now...'], ['Sen', 'Sam! You ___ her!']], cevap: ['weren’t supposed to tell', 'were supposed not to tell'],
        tani: { 'are not supposed to tell': 'Söyledi bile: {weren’t supposed to tell}.', 'did not suppose to tell': 'Yardımcı fiil {do} değil {be}: {weren’t supposed to tell}.', 'were not suppose to tell': 'Yazıda {-d} kalır: {supposed}.' },
        tr: 'Sam! Ona söylememen gerekiyordu!', neden: 'Kararlaştırılmıştı, bozuldu: {weren’t supposed to}.', ipucu: ['Olumsuz ve geçmiş: {were} + {not} + ...'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora ters giden pazar gününü anlatıyor. Sen de kendi “olacaktı ama olmadı” gününü anlat. Sonunda duyduğun bir öneriyi de ekle.', diyalog: [['Nora', 'It was supposed to be sunny, so I left my coat at home. Guess what happened!'], ['Sen', '...']],
        olcut: ['En az iki {was/were supposed to} cümlem var.', 'Gerçekte olanı {but} ile söyledim.', 'Bir söylenti: {is supposed to be}.'], ornek: 'Oh no! My Sunday was worse. We were supposed to have a picnic, but the car didn’t start. My brother was supposed to bring the food, but he brought only a melon! We ate it in the garage. Next week we’re going to a new park. It’s supposed to be lovely.' },
      { id: 'o5', tur: 'sec', secenekTr: true, durum: 'İki arkadaş aynı ilaçlı şampuanı konuşuyor.', diyalog: [['Mina', 'This shampoo is supposed to make your hair grow.'], ['Sam', 'This shampoo makes your hair grow.']],
        secenek: ['Mina duyduğunu aktarıyor, Sam kesin konuşuyor.', ['Mina kesin konuşuyor, Sam duyduğunu aktarıyor.', '{is supposed to} “öyle deniyor” demek. Kesin konuşan Sam.'], ['İkisi de şampuanı deneyip işe yaradığını görmüş.', 'Mina’nın cümlesinde yalnızca bir söylenti var.']],
        tr: 'Mina: Bu şampuan güya saç uzatıyormuş. Sam: Bu şampuan saç uzatıyor.', neden: '{supposed to} sorumluluğu söyleyenden alır: ben değil, onlar diyor.', ipucu: ['“Güya” hangi cümleye yakışır?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'wear', fiil: 'suppose / wear', durum: 'Yeni işinde ilk günün. Laboratuvarın kapısındasın.', diyalog: [['Sen', 'Can I go in like this?'], ['Deniz', 'No, everyone ___ gloves in there. It’s a safety rule.']], cevap: ['is supposed to wear'],
        tani: { 'are supposed to wear': '{everyone} tekil sayılır: {is supposed to wear}.', 'supposed to wear': '{be} eksik: {is supposed to wear}.', 'was supposed to wear': 'Kural bugün de geçerli: {is supposed to wear}.' },
        tr: 'Hayır, orada herkesin eldiven takması gerekiyor. Güvenlik kuralı.', neden: 'Eldiveni kural istiyor, sen değil. Herkesten beklenen şey {is supposed to} ile söylenir.', ipucu: ['{everyone} hangi {be} ile gelir?'] },
      { id: 'o7', tur: 'diz', durum: 'Haberlerde kayıp bir tablo var. Polis umutlu.', tr: 'Tablonun hâlâ ülkede olduğu sanılıyor.', parca: ['The painting', 'is', 'thought', 'to be', 'still', 'in the country.'], sahte: ['thinks', 'that'], alternatif: ['The painting is still thought to be in the country.'],
        neden: 'Polis emin değil, öyle sanıyor. Tablo başa geçer, düşünülen şey {to be} ile sürer.', ipucu: ['Tablo düşünen mi, hakkında düşünülen mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Yaşadığın yerin bir efsanesini turistlere anlat ya da yepyeni bir efsane uydur. Kim yaşamış, ne yapmış, bugün ne deniyor?',
        olcut: ['Hem {It is said that} hem {is said to} kullandım.', 'Eski bir olay {to have} + üçüncü biçim ile.', 'Merak uyandıran bir son yazdım.'], ornek: 'Do you see that tree? It’s said that it never loses its leaves. A young singer is said to have planted it five hundred years ago. She was waiting for a sailor. The tree is believed to sing on windy nights. People say you can hear her name. You’re not supposed to pick the leaves. My cousin took one, and he still can’t find his house keys!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir misafirine evinin ya da memleketinin yazısız kurallarını anlat: ne yapması beklenir, ne yapmaması gerekir? Bir de sıkça bozulan kural söyle.', kariyer: 'Yeni gelen birine iş yerinin yazısız kurallarını anlat: ne yapması beklenir, ne yapmaması gerekir? Bir de sıkça bozulan kural söyle.',
        olcut: ['{You’re supposed to} ve {You’re not supposed to} var.', 'Bozulan kuralı {but} ile söyledim.', 'Dostça bir tonla yazdım.'], ornek: 'Welcome to our office! You’re supposed to wash your own cup. You’re not supposed to eat Deniz’s yoghurt. We’re supposed to start at nine, but nobody comes before quarter past. On Fridays somebody is supposed to bring cake. This week it’s you!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Mucize ürün satıcısısın: tuhaf bir alet ya da içecek tanıt. Ama dürüstsün: neyin güya, neyin gerçek olduğunu ayır.',
        olcut: ['Söylentiler {is supposed to} ile.', 'Gerçekler sıradan present simple ile.', 'En az bir karşıtlık: {but}.'], ornek: 'Look at this pillow! It’s supposed to teach you English while you sleep. It’s supposed to stop snoring, too. I’ve had it for a year. I still snore, and my English is the same. But it’s soft, it’s blue, and the dog loves it!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Haber sitelerinde {is expected to, is believed to, is reported to} çok geçer; dizilerde {You’re not supposed to be here!} duyulur. İki örnek bul ya da hatırla. Kim söylüyor, belli mi? Sonra kendi haberini yaz.',
        olcut: ['Gerçek örnekler yakaladım.', 'Söylenti mi, plan mı, kural mı: söyledim.', 'Kendi haberimi bu kalıpla yazdım.'], ornek: 'Taxes are expected to fall: nobody says who expects it. You’re not supposed to be here: that’s a rule. My news: My brother is reported to have cleaned his room. Scientists are said to be very surprised!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Honey ___ to be good for a cough. My grandma swears by it.', secenek: ['is supposed', ['supposes', '{suppose} “sanmak” demek. Bal bir şey sanmaz: {is supposed}.'], ['is suppose', 'Yazıda {-d} gerekir: {supposed}.']], tr: 'Bal öksürüğe iyi gelirmiş. Büyükannem ondan şaşmaz.', neden: 'Yaygın söylenti: {is supposed to}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'be / say', cumle: 'It ___ that the first coffee house in the city opened on this corner.', cevap: ['is said'], tani: { says: '{it says} yazıyı okurken kullanılır. Söylenti: {is said}.', said: '{be} eksik: {is said}.', 'was said': 'Bugün de anlatılıyor: {is said}.' }, tr: 'Şehrin ilk kahvehanesinin bu köşede açıldığı söylenir.', neden: 'Söylenti: {it is said that} + cümle.' },
      { id: 'h3', tur: 'sec', cumle: 'I ___ supposed to be asleep, so please don’t tell Mum!', secenek: ['’m', ['have', 'Bu yapının yardımcı fiili {be}: {I’m supposed to}.'], ['do', 'Bu yapıda {do} yok: {I’m supposed to}.']], tr: 'Şu an uyuyor olmam gerekiyordu, lütfen anneme söyleme!', neden: '{be} + {supposed to}: olması gereken bu, gerçek başka.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'live', fiil: 'say / have / live', cumle: 'A lonely king ___ in this tower six hundred years ago.', cevap: ['is said to have lived'], tani: { 'is said to live': '{six hundred years ago}: eski olay {to have lived} ister.', 'said to have lived': '{be} eksik: {is said to have lived}.', 'was said to live': 'Söylenti bugün, olay o zaman: {is said to have lived}.' }, tr: 'Altı yüz yıl önce bu kulede yalnız bir kralın yaşadığı söylenir.', neden: '{is said to} + {have lived}: olay söylentiden çok önce.' },
      { id: 'h5', tur: 'sec', cumle: 'The lift ___ fixed yesterday, but it still doesn’t work.', secenek: ['was supposed to be', ['is supposed to be', 'Plan dün içindi: {was}.'], ['supposed to be', '{be} eksik: {was supposed to be}.']], tr: 'Asansör dün tamir edilecekti ama hâlâ çalışmıyor.', neden: 'Gerçekleşmeyen plan: {was supposed to be} + üçüncü biçim.' },
      { id: 'h6', tur: 'diz', tr: 'Bu müzenin yüz kapısı olduğu söylenir.', parca: ['This museum', 'is', 'said', 'to have', 'a hundred doors.'], sahte: ['says', 'that has'], neden: 'Özne başta: {is said to} + yalın fiil.' }
    ],

    uret: [
      function () {
        var o = al(DENIR), t = {}, c = o[2] + ' said to ' + o[3];
        t[o[2] + ' said ' + o[3]] = '{said} ile fiil arasına {to} gerekir: {' + c + '}.';
        t['said to ' + o[3]] = 'Başına {' + o[2] + '} gerekir: {' + c + '}.';
        t[o[2] + ' said that ' + o[3]] = 'Kişiyle başladın: {that} değil {to}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[3], fiil: 'be / say / ' + o[3], tani: t, cumle: 'People say ' + o[0] + '. ' + o[1] + ' ___ ' + o[4] + '.', cevap: [c], tr: o[5], neden: '{People say ...} = özne + {' + o[2] + ' said to} + yalın fiil.' };
      },
      function () {
        var o = al(PLAN), t = {}, c = o[1] + ' supposed to ' + o[2];
        t['supposed to ' + o[2]] = '{be} eksik: {' + c + '}.';
        t[o[1] + ' suppose to ' + o[2]] = 'Yazıda {-d} kalır: {supposed}.';
        t[(o[1] === 'were' ? 'are' : 'is') + ' supposed to ' + o[2]] = 'Plan geride kaldı: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: 'suppose / ' + o[2], tani: t, cumle: o[0] + ' ___ ' + o[3] + ', ' + o[4] + '.', cevap: [c], tr: o[5] + ' ' + o[6] + '.', neden: 'Gerçekleşmeyen plan: {' + o[1] + ' supposed to} + yalın fiil.' };
      },
      function () {
        var o = R.sec(YASAK);
        return { tur: 'sec', cumle: o[0] + ' You ___ to ' + o[1] + '.',
          secenek: ['aren’t supposed', ['don’t suppose', '{suppose} “sanmak” demek. Kural için {be} + {supposed}.'], ['aren’t suppose', 'Yazıda {-d} gerekir: {supposed}.']],
          tr: o[2] + ' ' + o[3], neden: 'Kural böyle: {aren’t supposed to} + yalın fiil.' };
      }
    ]
  });
})();
