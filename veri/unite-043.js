/* Ünite 43: Passive 2 (be done / been done / being done) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [nesne, çoğul mu, fiil, TR nesne, TR gelecek, TR şimdi, TR -dı, TR -malı] */
  var ISLER = {
    gunluk: [['the kitchen', 0, 'paint', 'Mutfak', 'boyanacak', 'boyanıyor', 'boyandı', 'boyanmalı'], ['the windows', 1, 'clean', 'Camlar', 'temizlenecek', 'temizleniyor', 'temizlendi', 'temizlenmeli'], ['the car', 0, 'wash', 'Araba', 'yıkanacak', 'yıkanıyor', 'yıkandı', 'yıkanmalı'], ['the trees', 1, 'cut', 'Ağaçlar', 'kesilecek', 'kesiliyor', 'kesildi', 'kesilmeli'], ['the lift', 0, 'repair', 'Asansör', 'tamir edilecek', 'tamir ediliyor', 'tamir edildi', 'tamir edilmeli']],
    kariyer: [['the report', 0, 'write', 'Rapor', 'yazılacak', 'yazılıyor', 'yazıldı', 'yazılmalı'], ['the orders', 1, 'check', 'Siparişler', 'kontrol edilecek', 'kontrol ediliyor', 'kontrol edildi', 'kontrol edilmeli'], ['the software', 0, 'test', 'Yazılım', 'denenecek', 'deneniyor', 'denendi', 'denenmeli'], ['the posters', 1, 'print', 'Afişler', 'basılacak', 'basılıyor', 'basıldı', 'basılmalı'], ['the song', 0, 'record', 'Şarkı', 'kaydedilecek', 'kaydediliyor', 'kaydedildi', 'kaydedilmeli']]
  };
  function is() { return R.sec(ISLER[T.ayar.oku('baglam')] || ISLER.gunluk); }
  function bas(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  T.unite({
    no: 43,
    slogan: 'Yapılacak, yapılıyor, yapıldı bile',
    kesif: {
      tur: 'tablo',
      giris: 'Bir duvarın dört anı. Aşamayı değiştir. Sondaki kelime hep aynı kalıyor; öndeki {be} ise kılık değiştiriyor. Hangi kılıkları görüyorsun?',
      gruplar: [['Ne boyanıyor?', ['Duvar', 'Sandalyeler']], ['Hangi aşamada?', ['Yarın', 'Şu an', 'Bitmiş', 'Yapılmalıydı']]],
      kur: function (s) {
        var c = s[0], a = ['The wall', 'The chairs'][c], tr = ['Duvar', 'Sandalyeler'][c];
        return [
          { durum: 'Boya alındı, fırça hazır.', parca: [a + ' ', ['will be', 'p-be'], ' ', ['painted', 'p-ing'], ' tomorrow.'], tr: tr + ' yarın boyanacak.' },
          { durum: 'Elinde fırça olan biri var. Dokunma!', parca: [a + ' ', [['is', 'are'][c] + ' being', 'p-be'], ' ', ['painted', 'p-ing'], ' now.'], tr: tr + ' şu an boyanıyor.' },
          { durum: 'Her yer yeni boya kokuyor.', parca: [a + ' ', [['has', 'have'][c] + ' been', 'p-be'], ' ', ['painted', 'p-ing'], '.'], tr: tr + ' boyanmış.' },
          { durum: 'Misafirler geldi, boya hâlâ eski.', parca: [a + ' ', ['should have been', 'p-be'], ' ', ['painted', 'p-ing'], ' last week.'], tr: tr + ' geçen hafta boyanmalıydı.' }
        ][s[1]];
      },
      sonuc: '{painted} hiç kımıldamadı. {be} üç kılığa girdi: {will, must, should} yanında **be**, sürerken **being**, {have/has/had} yanında **been**.'
    },
    ogren: {
      sezdir: 'Asansörün kapısında bir kâğıt var. Dün: “Tamir edilecek.” Bugün: “Tamir ediliyor.” Yarın: “Tamir edildi.” Kimse ustanın adını yazmıyor. {It will be repaired. It’s being repaired. It’s been repaired.} Tek değişen, ortadaki küçük parça.',
      mantik: [
        'Etken cümlede fiil hangi biçimdeyse, edilgende o biçimi {be} alır. {will clean} → {will **be** cleaned}. {is cleaning} → {is **being** cleaned}. {has cleaned} → {has **been** cleaned}. Asıl fiil hep üçüncü biçimde bekler.',
        'Kısa yol: {will, can, must, going to} görürsen {be}. {am, is, was} + sürme anlamı görürsen {being}. {have, has, had} görürsen {been}. “Yapılmış olmalı, yapılabilirdi” gibi geçmişe bakan kiplerde ikisi birleşir: {must have been done}.'
      ],
      kurulum: [
        ['Yapılacak, yapılabilir', 'It will be sent. / It can be fixed.', 'yardımcı fiil + be + 3. biçim'],
        ['Yapılıyor', 'The lift is being repaired.', 'am/is/are + being + 3. biçim'],
        ['Yapılıyordu', 'We were being filmed.', 'was/were + being + 3. biçim'],
        ['Yapıldı, yapılmış', 'The flight has been cancelled.', 'have/has + been + 3. biçim'],
        ['Yapılmıştı', 'The food had been eaten.', 'had + been + 3. biçim'],
        ['Yapılmış olmalı', 'It must have been stolen.', 'kip + have been + 3. biçim']
      ],
      kullanim: [
        { ad: 'be: yapılacak, yapılabilir, yapılmalı', ac: '{will, can, must, should, going to} yanında.', gunluk: [['This jacket can’t be washed at home.', 'Bu ceket evde yıkanamaz.'], ['The winner is going to be chosen tonight.', 'Kazanan bu akşam seçilecek.']], kariyer: [['The price must be written in both languages.', 'Fiyat iki dilde de yazılmalı.']] },
        { ad: 'being: şu sırada', ac: 'İş sürüyor, yapan önemsiz.', gunluk: [['We’re on the bus because the car is being fixed.', 'Otobüsteyiz, çünkü araba tamirde.'], ['My dinner was being made when you rang.', 'Sen aradığında yemeğim yapılıyordu.']], kariyer: [['Your order is being prepared.', 'Siparişiniz hazırlanıyor.']] },
        { ad: 'been: olmuş', ac: 'Haber ya da görünen sonuç.', gunluk: [['Look! All the snow has been cleared.', 'Bak! Bütün kar temizlenmiş.'], ['I’ve never been stung by a bee.', 'Beni hiç arı sokmadı.']], kariyer: [['The date has been changed twice.', 'Tarih iki kez değiştirildi.']] },
        { ad: 'had been: o andan önce', ac: 'Geçmişteki bir andan daha geride.', gunluk: [['When we got there, all the bread had been sold.', 'Oraya vardığımızda bütün ekmek satılmıştı.']], kariyer: [['The room hadn’t been booked, so we met outside.', 'Salon ayırtılmamıştı, biz de dışarıda buluştuk.']] },
        { ad: 'have been: kip + geçmiş', ac: '“Yapılmış olmalı, yapılmalıydı, yapılmış olabilir.”', gunluk: [['My bag might have been left on the train.', 'Çantam trende bırakılmış olabilir.']], kariyer: [['This should have been checked before the show.', 'Bu, gösteriden önce kontrol edilmeliydi.']] }
      ],
      yazim: [
        ['be / being / been', 'Üçü kulağa yakın gelir. being iki hece (bi-ing), been tek hece (biin).'],
        ['It’s been sold. = It has been sold.', 'Arkasında been varsa ’s = has. Arkasında being varsa ’s = is.']
      ],
      tuzaklar: [
        { yanlis: 'The results will announced tomorrow.', dogru: 'The results will be announced tomorrow.', neden: '“Açıklanacak” tek kelime olunca {be} unutulur. {will} + {be} + üçüncü biçim.' },
        { yanlis: 'Our street is been repaired today.', dogru: 'Our street is being repaired today.', neden: 'Kulakta benzer ama iş sürüyor: {is} yanında {being}.' },
        { yanlis: 'The tickets have sold already.', dogru: 'The tickets have been sold already.', neden: 'Biletler satmadı, satıldı: {have} + {been} + {sold}.' },
        { yanlis: 'This can be do later.', dogru: 'This can be done later.', neden: '{be} yanında yalın değil üçüncü biçim: {done}.' },
        { yanlis: 'It should has been cleaned.', dogru: 'It should have been cleaned.', neden: 'Yardımcı fiilden sonra {has} değil hep {have}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Your pizza is being made.', durum: 'Aradın, pizzacı bunu söyledi. Pizzan ne durumda?', secenekTr: true,
        secenek: ['Şu anda yapılıyor.', ['Yapıldı, yola çıktı.', 'Bu {has been made} olurdu. {is being made} sürüyor.'], ['Henüz başlanmadı, yapılacak.', 'Bu {will be made} olurdu. {being} işin sürdüğünü söylüyor.']],
        tr: 'Pizzanız yapılıyor.', neden: '{is} + {being} + üçüncü biçim: iş şu anda sürüyor.', ipucu: ['Ortadaki parçayı dinle: {be}, {being}, {been}?', '{-ing} sana ne hatırlatıyor?'] },
      { id: 'n2', tur: 'yaz', zaman: 'kalip', kok: 'open', fiil: 'will / be / open', durum: 'Mahalleye yeni bir kütüphane yapılıyor. Tabelada bir tarih var.', cumle: 'The new library ___ by the mayor on 5 May.', cevap: ['will be opened', 'is going to be opened'],
        tani: { 'will open': 'Sonda {by the mayor} var: açan o, kütüphane açılıyor. {will be opened}.', 'will opened': '{will} ile {opened} arasında {be} gerekir.', 'will been opened': '{will} yanında yalın {be} gelir.' },
        tr: 'Yeni kütüphane 5 Mayıs’ta belediye başkanı tarafından açılacak.', neden: 'Açılış ileride ve kütüphane açmıyor, açılıyor. {will} yanında {be} yalın kalır: {will be opened}.', ipucu: ['{by the mayor}: açan belli, kütüphane açılıyor.', '{will} yanında {be} hangi biçimde?'] },
      { id: 'n3', tur: 'sec', durum: 'Sokağınız kazılmış, işçiler çalışıyor.', cumle: 'Take the other road. Ours is ___ repaired.',
        secenek: ['being', ['been', '{been} için {has} gerekirdi. {is} yanında, iş sürerken {being}.'], ['be', '{be} {will, can, must} yanında gelir. {is} yanında {being}.']],
        tr: 'Öteki yoldan git. Bizimki tamir ediliyor.', neden: 'İşçiler şu an çalışıyor: {is being repaired}.', ipucu: ['İş bitti mi, sürüyor mu?', '{is} + ... + {repaired}'] },
      { id: 'n4', tur: 'diz', durum: 'Havaalanındasın, ekranda kırmızı bir yazı belirdi.', tr: 'Uçağımız iptal edildi.', parca: ['Our flight', 'has', 'been', 'cancelled.'], sahte: ['being', 'is'],
        neden: 'Haber taze ve uçuşu iptal eden belli değil. {has} ile üçüncü biçimi {been} birbirine bağlar.', ipucu: ['{has} hangi {be} biçimini çağırır?', '{been} + üçüncü biçim.'] },
      { id: 'n5', tur: 'yaz', zaman: 'kalip', kok: 'eat', fiil: 'can / be / eat', durum: 'Ormanda mantar topladınız. Sam birine uzanıyor, sen onu tanıyorsun.', cumle: 'Stop! Those red ones ___. They’re dangerous.', cevap: ['can’t be eaten', 'mustn’t be eaten', 'shouldn’t be eaten'],
        tani: { 'cannot eat': 'Mantarlar yemek yemiyor, yeniyor: {can’t be eaten}.', 'can be eaten': 'Tehlikeli olduklarını söylüyorsun: {can’t be eaten}.', 'cannot be eat': '{be} yanında üçüncü biçim: {eaten}.' },
        tr: 'Dur! O kırmızılar yenmez. Tehlikeli onlar.', neden: 'Mantar yemiyor, yeniyor. {can’t} ile üçüncü biçim arasına {be} girmezse mantar yiyen olur.', ipucu: ['“Yenmez”: olumsuz ve edilgen.', '{can’t} + {be} + üçüncü biçim.'] },
      { id: 'n6', tur: 'sec', durum: 'Eve döndün. Bardaklar, tabaklar pırıl pırıl.', cumle: 'Wow! All the dishes ___!',
        secenek: ['have been washed', ['have washed', 'Tabaklar bir şey yıkamadı. {been} eksik: {have been washed}.'], ['are being washed', 'Tabaklar temiz, iş bitmiş: {have been washed}.']],
        tr: 'Vay! Bütün bulaşıklar yıkanmış!', neden: 'Sonucu görüyorsun: {have been} + üçüncü biçim.', ipucu: ['İş bitmiş mi, sürüyor mu?', '{have} + {been} + ...'] },
      { id: 'n7', tur: 'diz', durum: 'Arabanı servise bıraktın. Usta umutlu.', tr: 'Cumaya kadar tamir edilebilir.', parca: ['It', 'can', 'be', 'fixed', 'by Friday.'], sahte: ['fix', 'been'],
        neden: '{can} + {be} + {fixed}: “tamir edilebilir”.', ipucu: ['{can} yanında yalın biçim gelir.', '{be} + üçüncü biçim.'] },
      { id: 'n8', tur: 'sec', durum: 'Cüzdanını parkta düşürmüştün. Karakoldan aradılar.', cumle: 'Good news! Your wallet has ___.',
        secenek: ['been found', ['being found', '{has} yanında {been} gelir.'], ['found', 'Cüzdan bir şey bulmadı, bulundu: {been found}.']],
        tr: 'Müjde! Cüzdanınız bulundu.', neden: 'Taze haber, bulan önemsiz: {has been found}.', ipucu: ['Cüzdan buldu mu, bulundu mu?', '{has} + {been} + ...'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'follow', fiil: 'be / follow', durum: 'Pazardan eve yürüyorsunuz, elinizde balık torbası var.', diyalog: [['Ece', 'Can we slow down, please?'], ['Sen', 'Don’t look now, but we ___ by five cats!']], cevap: ['are being followed', '’re being followed'],
        tani: { 'are following': 'Bu “takip ediyoruz” olur. Kediler sizin peşinizde: {are being followed}.', 'are followed': 'Şu anda, arkanızda: {are being followed}.', 'are been followed': '{are} yanında, iş sürerken {being}.' },
        tr: 'Şimdi bakma ama beş kedi peşimizde!', neden: 'Şu anda sürüyor, etkilenen siz: {are being followed}.', ipucu: ['Kim kimi takip ediyor? Şu an mı?'] },
      { id: 'o2', tur: 'sec', durum: 'Müşteri telefonda siparişini soruyor. Kutu az önce kapandı, kurye yolda.', diyalog: [['Müşteri', 'Is my order ready?'], ['Sen', 'Yes, it’s ___. The driver has just left.']],
        secenek: ['been packed', ['being packed', 'Kurye çıkmış, paketleme bitmiş: {it’s been packed} = {it has been packed}.'], ['be packed', '{be} için {will, can} gerekirdi. Biten işte {been}.']],
        tr: 'Evet, paketlendi. Kurye az önce çıktı.', neden: '{it’s} burada {it has} demek, iş az önce bitti. Bitmiş edilgende araya {been} girer.', ipucu: ['Kurye çıktıysa paketleme sürüyor olabilir mi?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'can / be / do', durum: 'Tamircisin. Müşterinin tabletine su dökülmüş.', diyalog: [['Müşteri', 'My tablet is dead. Is there any hope?'], ['Sen', 'Leave it with me. I think something ___.']], cevap: ['can be done'],
        tani: { 'can do': '“Yapılabilir” diyorsun: {can be done}.', 'can be do': '{be} yanında üçüncü biçim: {done}.', 'can been done': '{can} yanında yalın {be}.' },
        tr: 'Bana bırakın. Sanırım bir şey yapılabilir.', neden: '“Yapılabilir” derken yapan belli değil. {can} yanında {be} yalın kalır, fiil üçüncü biçime geçer: {done}.', ipucu: ['{can} + {be} + {do} fiilinin üçüncü biçimi.'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora okulunun şenliğini hazırlıyor ve sana son durumu yazıyor. Sen de bir hazırlık düşün: ne yapıldı bile, ne yapılıyor, ne yapılacak?', diyalog: [['Nora', 'The stage has been built, and the lights are being tested. What about your party?'], ['Sen', '...']],
        olcut: ['Biten iş {has/have been} ile.', 'Süren iş {is/are being} ile.', 'Bekleyen iş {will be} ya da {must be} ile.'], ornek: 'We’re nearly ready! The invitations have been sent, and the garden has been cleaned. The cake is being made right now. My brother is watching the oven. The chairs will be brought at six. The dog must be washed, too!' },
      { id: 'o5', tur: 'sec', secenekTr: true, durum: 'İki arkadaş kayıp kargo hakkında konuşuyor.', diyalog: [['Sam', 'It must have been left with a neighbour.'], ['Mina', 'It might have been left with a neighbour.']],
        secenek: ['Sam neredeyse emin, Mina yalnızca olasılık veriyor.', ['Mina neredeyse emin, Sam yalnızca olasılık veriyor.', '{must have been} güçlü bir çıkarım (Ünite 28). Emin olan Sam.'], ['İkisi de kargonun komşuda olmadığını söylüyor.', 'İkisi de olumlu: bırakılmış olmalı, bırakılmış olabilir.']],
        tr: 'Sam: Bir komşuya bırakılmış olmalı. Mina: Bir komşuya bırakılmış olabilir.', neden: 'Eminliği {must} ve {might} taşıyor; {have been left} ikisinde de aynı.', ipucu: ['{must} ile {might} arasında kim daha emin?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'take', fiil: 'had / be / take', durum: 'Kütüphanede sınav haftası. Dün yer bulamadın.', diyalog: [['Ece', 'Why did you study in the corridor?'], ['Sen', 'I got there at nine, but all the seats ___.']], cevap: ['had been taken', 'were taken'],
        tani: { 'had taken': 'Koltuklar bir şey almadı: {had been taken}.', 'have been taken': 'Geçmişteki bir andan öncesi: {had been taken}.', 'had being taken': '{had} yanında {been}.' },
        tr: 'Dokuzda oradaydım ama bütün yerler kapılmıştı.', neden: 'Sen varmadan önce oldu: {had been} + {taken}. {were taken} da olur: “doluydu”.', ipucu: ['“Kapılmıştı”: o andan önce. {had} + ...'] },
      { id: 'o7', tur: 'diz', durum: 'Arkadaşın telefonunu yağmurda bırakmış, sen de tamir etmeye çalışıyorsun.', tr: 'Bu telefon kuru tutulmalıydı.', parca: ['This phone', 'should', 'have', 'been', 'kept', 'dry.'], sahte: ['being', 'has'],
        neden: 'Yapılmadı, pişmanlık: {should} + {have been} + {kept}.', ipucu: ['{should} + {have} + {be}’nin hangi biçimi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Hayalindeki evi yapan ekibin günlüğünü yaz. Bugün şantiyedesin: ne bitti, ne sürüyor, ne bekliyor, ne yapılmamalıydı?',
        olcut: ['{been, being, be} üçü de var.', 'Yapanları yalnızca gerekince söyledim.', 'Bir {should(n’t) have been} cümlem var.'], ornek: 'Day 90. The roof has been finished, and the windows have been put in. The kitchen is being painted yellow. The garden is being cleaned by two very slow men. The bookshelves will be built next week. The door shouldn’t have been painted pink. It must be changed before my mother sees it!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir otelde kalıyorsun ve her şey ters gidiyor. Resepsiyona sakin bir mesaj yaz: ne yapılmamış, ne yapılmalı?', kariyer: 'Bir etkinlik düzenliyorsun ve salon hazır değil. Salon sahibine sakin bir mesaj yaz: ne yapılmamış, ne yapılmalı?',
        olcut: ['Suçlamadan yazdım: kişi yerine iş öne çıktı.', '{hasn’t/haven’t been} kullandım.', 'İsteğim {must be} ya da {can ... be} ile.'], ornek: 'Hello, I’m in room 12. The room hasn’t been cleaned today, and the towels haven’t been changed. The shower is broken. Can it be fixed this evening? Our breakfast was also forgotten this morning. I’m sure it can all be solved. Thank you!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Yüz yıl sonrasının müzesinde rehbersin. Bugünün üç eşyasını ziyaretçilere tanıt: nasıl kullanılırdı, artık neden kullanılmıyor, ileride ne olacak?',
        olcut: ['Geçmiş için {was/were} + üçüncü biçim.', 'Gelecek için {will be}.', 'Bir perfect edilgen cümle var.'], ornek: 'This small thing is a key. Doors were opened with it! It hasn’t been used since 2060. Next to it you can see a pen. Letters were written with these, very slowly. Tomorrow a real paper book will be shown here. Please come early, because it can only be touched once a day.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Telefon ekranlarında {Your message has been sent}, sitelerde {is being updated}, kutularda {must be kept dry} gibi cümleler vardır. Üç örnek bul ya da hatırla. {be, being, been}: hangisi, neden?',
        olcut: ['Gerçek örnekler yakaladım.', 'Her birinde işin aşamasını söyledim.', 'Kendi ekran mesajımı yazdım.'], ornek: 'Your file has been saved: it’s finished, so “been”. Your phone is being updated: it’s happening now, so “being”. My own message: Your homework has been eaten by the dog. A new one will be written tonight!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Quiet, please! A song is ___ recorded in there.', secenek: ['being', ['been', '{is} yanında, iş sürerken {being}.'], ['be', '{be} {will, can, must} ile gelir.']], tr: 'Sessiz lütfen! İçeride bir şarkı kaydediliyor.', neden: 'Şu anda sürüyor: {is being recorded}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'move', fiil: 'have / be / move', cumle: 'Where’s the bus stop? Oh, it ___ to the other side of the road.', cevap: ['has been moved', '’s been moved', 'was moved'], tani: { 'has moved': 'Durak yürümedi, taşındı: {has been moved}.', 'is being moved': 'İş bitmiş, durak artık karşıda: {has been moved}.' }, tr: 'Otobüs durağı nerede? Aa, yolun karşısına taşınmış.', neden: 'Yeni fark ettiğin sonuç: {has been} + {moved}.' },
      { id: 'h3', tur: 'sec', cumle: 'The meeting might ___ cancelled. I’ll call you if it is.', secenek: ['be', ['being', '{might} yanında yalın {be}.'], ['been', '{been} için {have} gerekir. {might} yanında yalın {be}.']], tr: 'Toplantı iptal edilebilir. Edilirse seni ararım.', neden: '{might} + {be} + üçüncü biçim.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'tell', fiil: 'should / have / be / tell', cumle: 'Nobody told us about the change. We ___ yesterday!', cevap: ['should have been told'], tani: { 'should be told': 'Dün geçti: {should have been told}.', 'should have told': 'Bu “söylemeliydik” olur. “Söylenmeliydi”: {should have been told}.' }, tr: 'Değişikliği bize kimse söylemedi. Dün haber verilmeliydi!', neden: 'Yapılmadı, geçmiş: {should} + {have been} + {told}.' },
      { id: 'h5', tur: 'sec', cumle: 'When I arrived, dinner ___ cooked. The smell was wonderful, but I had to wait.', secenek: ['was being', ['had been', 'Beklemek zorunda kaldın: yemek bitmemiş, sürüyordu. {was being cooked}.'], ['was been', '{was} yanında {been} gelmez. Sürerken {being}.']], tr: 'Vardığımda yemek pişiriliyordu. Koku harikaydı ama beklemem gerekti.', neden: 'O sırada sürüyordu: {was being} + üçüncü biçim.' },
      { id: 'h6', tur: 'diz', tr: 'Bu kapı açık bırakılmamalı.', parca: ['This door', 'must', 'not', 'be', 'left', 'open.'], sahte: ['leave', 'being'], neden: '{must not} + {be} + {left}.' }
    ],

    uret: [
      function () {
        var o = is(), v = T.dil.v3(o[2]), g = R.sec([0, 1]), k = g ? 'must' : 'will', t = {}, c = k + ' be ' + v;
        t[k + ' ' + o[2]] = 'İşi yapan o değil, ona yapılıyor: {' + c + '}.';
        t[k + ' ' + v] = 'Araya {be} gerekir: {' + c + '}.';
        t[k + ' been ' + v] = '{' + k + '} yanında yalın {be}: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: k + ' / be / ' + o[2], tani: t, cumle: bas(o[0]) + ' ___ ' + (g ? 'before Friday' : 'next week') + '.', cevap: [c], tr: o[3] + ' ' + (g ? 'cumadan önce ' + o[7] : 'gelecek hafta ' + o[4]) + '.', neden: '{' + k + '} + {be} + {' + v + '}.' };
      },
      function () {
        var o = is(), v = T.dil.v3(o[2]), b = o[1] ? 'are' : 'is', c = b + ' being ' + v, t = {};
        t[b + ' ' + T.dil.ing(o[2])] = 'Bu biçimde işi yapan o olur. “' + T.veri.ortak.bas(o[5]) + '”: {' + c + '}.';
        t[b + ' ' + v] = 'Şu anda sürüyor: {being} eksik.';
        t[b + ' been ' + v] = '{' + b + '} yanında, iş sürerken {being}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: 'be / ' + o[2], tani: t, cumle: bas(o[0]) + ' ___ at the moment.', cevap: [c], tr: o[3] + ' şu anda ' + o[5] + '.', neden: 'Sürüyor ve edilgen: {' + b + ' being} + {' + v + '}.' };
      },
      function () {
        var o = is(), v = T.dil.v3(o[2]), h = o[1] ? 'have' : 'has';
        return { tur: 'sec', cumle: 'It’s finished! ' + bas(o[0]) + ' ' + h + ' ___ ' + v + '.',
          secenek: ['been', ['being', '{' + h + '} yanında {been} gelir. {being} sürerken, {is/are} ile.'], ['be', '{be} {will, can, must} ile gelir. {' + h + '} yanında {been}.']],
          tr: 'Bitti! ' + o[3] + ' ' + o[6] + '.', neden: 'Bitmiş iş: {' + h + ' been} + {' + v + '}.' };
      }
    ]
  });
})();
