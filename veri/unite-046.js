/* Ünite 46: have something done, get something done, başa gelen işler */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [özne, zamir, iyelik + nesne, fiil, yer, TR kendisi yapmadı, TR yaptırdı] */
  var YAPTIR = {
    gunluk: [['Kerem', 'He', 'his hair', 'cut', 'at the barber’s', 'Kerem saçını kendisi kesmedi.', 'Berberde kestirdi.'], ['Mina', 'She', 'her bike', 'repair', 'at the bike shop', 'Mina bisikletini kendisi tamir etmedi.', 'Bisikletçide tamir ettirdi.'], ['Ece', 'She', 'her wedding dress', 'make', 'in Bursa', 'Ece gelinliğini kendisi dikmedi.', 'Bursa’da diktirdi.'], ['My father', 'He', 'the carpets', 'wash', 'at a small shop', 'Babam halıları kendisi yıkamadı.', 'Küçük bir dükkânda yıkattı.']],
    kariyer: [['Deniz', 'She', 'her business cards', 'print', 'in town', 'Deniz kartvizitlerini kendisi basmadı.', 'Çarşıda bastırdı.'], ['Our manager', 'He', 'his speech', 'write', 'by a student', 'Müdürümüz konuşmasını kendisi yazmadı.', 'Bir öğrenciye yazdırdı.'], ['The singer', 'She', 'her songs', 'record', 'in London', 'Şarkıcı şarkılarını kendisi kaydetmedi.', 'Londra’da kaydettirdi.'], ['Kerem', 'He', 'the website', 'design', 'by a friend', 'Kerem siteyi kendisi tasarlamadı.', 'Bir arkadaşına tasarlattı.']]
  };
  /* [durum cümlesi, nesne, fiil, TR durum, TR yaptırıyoruz] */
  var SURUYOR = {
    gunluk: [['Sorry about the smell.', 'the kitchen', 'paint', 'Koku için kusura bakma.', 'Mutfağı boyatıyoruz.'], ['You can’t park there.', 'the garage door', 'change', 'Oraya park edemezsin.', 'Garaj kapısını değiştirtiyoruz.'], ['It’s cold in here, isn’t it?', 'the heating', 'repair', 'İçerisi soğuk, değil mi?', 'Kaloriferi tamir ettiriyoruz.']],
    kariyer: [['Please use the other door.', 'the entrance', 'clean', 'Lütfen öbür kapıyı kullanın.', 'Girişi temizletiyoruz.'], ['The computers are off today.', 'the system', 'check', 'Bugün bilgisayarlar kapalı.', 'Sistemi kontrol ettiriyoruz.'], ['Let’s meet in the cafe.', 'the office', 'paint', 'Kafede buluşalım.', 'Ofisi boyatıyoruz.']]
  };
  /* [soru, fiil, yer/kişi, TR soru, TR cevap] */
  var KIM = [['I love your table! Did you make it yourself?', 'make', 'by an old man in our village', 'Masana bayıldım! Kendin mi yaptın?', 'Hayır, köyümüzden yaşlı bir adama yaptırdım.'], ['What a beautiful photo! Did you take it yourself?', 'take', 'at a studio', 'Ne güzel fotoğraf! Kendin mi çektin?', 'Hayır, bir stüdyoda çektirdim.'], ['Your car is so clean! Did you wash it yourself?', 'wash', 'at the petrol station', 'Araban tertemiz! Kendin mi yıkadın?', 'Hayır, benzinlikte yıkattım.'], ['This cake is amazing! Did you bake it yourself?', 'bake', 'at the bakery', 'Bu pasta harika! Kendin mi pişirdin?', 'Hayır, fırında yaptırdım.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 46,
    slogan: 'Kestim mi, kestirdim mi?',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı sonuç, iki ayrı el. İşi önce kendin yap, sonra ustaya bırak. Fiil cümlede nereye kayıyor?',
      gruplar: [['Hangi iş?', ['Saç', 'Çatı', 'Fotoğraf']], ['Kim yapıyor?', ['Kendin', 'Usta']]],
      kur: function (s) {
        return [
          [{ durum: 'Ayna, makas ve cesaret.', parca: ['I ', ['cut', 'p-s'], ' my hair.'], tr: 'Saçımı (kendim) kestim.' }, { durum: 'Berber koltuğu, elinde bir dergi.', parca: ['I ', ['had', 'p-be'], ' my hair ', ['cut', 'p-ing'], '.'], tr: 'Saçımı kestirdim.' }],
          [{ durum: 'Merdivenin tepesindesin.', parca: ['I ', ['repaired', 'p-s'], ' the roof.'], tr: 'Çatıyı onardım.' }, { durum: 'Merdivenin tepesinde usta var, sen çay demliyorsun.', parca: ['I ', ['had', 'p-be'], ' the roof ', ['repaired', 'p-ing'], '.'], tr: 'Çatıyı onarttım.' }],
          [{ durum: 'Kamera senin elinde.', parca: ['I ', ['took', 'p-s'], ' a photo.'], tr: 'Bir fotoğraf çektim.' }, { durum: 'Kamera fotoğrafçının elinde, sen gülümsüyorsun.', parca: ['I ', ['had', 'p-be'], ' my photo ', ['taken', 'p-ing'], '.'], tr: 'Fotoğrafımı çektirdim.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'İşi başkası yapınca fiil **nesnenin arkasına** geçti ve üçüncü biçime girdi: {have} + şey + üçüncü biçim. Türkçedeki “-tır, -dir, -t” ekinin işini bu sıra görüyor.'
    },
    ogren: {
      sezdir: 'Berberden çıktın, ense serin serin. Eve gelince “Saçımı kestim” diyorsun ve kimse makası sorgulamıyor. İngilizce sorgular! {I cut my hair} dersen aynanın karşısında kendin kesmişsindir. Berber kestiyse: {I had my hair cut.}',
      mantik: [
        'Türkçe bu işi fiilin içinde bitirir: kes-**tir**-dim, boya-**t**-tım. İngilizce üç parçayı sıraya dizer: {have} + **şey** + **üçüncü biçim**. {I had the car washed.} Zamanı {have} taşır: {I’m having it washed, I’ll have it washed.}',
        'Konuşurken {have} yerine {get} de olur: {I need to get my eyes tested.} Aynı kalıp başa gelen tatsız işleri de anlatır: {She had her bag stolen.} Çantasını elbette çaldırmak istemedi. Başına geldi.'
      ],
      kurulum: [
        ['Yaptırdım', 'We had the walls painted.', 'have + şey + 3. biçim'],
        ['Yaptırıyorum', 'I’m having my shoes repaired.', 'be having + şey + 3. biçim'],
        ['Yaptıracağım, yaptırmalıyım', 'I’ll have it checked. / You should have it checked.', 'yardımcı fiil + have ...'],
        ['Soru, olumsuz', 'Where did you have it made? / I didn’t have it cut.', 'have normal fiil: do, does, did ister'],
        ['Konuşma dili', 'I must get my watch repaired.', 'get + şey + 3. biçim']
      ],
      kullanim: [
        { ad: 'İşi ustasına bırakmak', ac: 'Sen ayarladın, başkası yaptı.', gunluk: [['We’re having a new kitchen put in.', 'Yeni bir mutfak yaptırıyoruz.'], ['Where do you have your hair done?', 'Saçını nerede yaptırıyorsun?']], kariyer: [['The company has its accounts checked every year.', 'Şirket hesaplarını her yıl denetletir.']] },
        { ad: 'get something done', ac: 'Aynı anlam, daha rahat bir ton.', gunluk: [['I need to get these keys copied.', 'Bu anahtarların kopyasını yaptırmam gerek.']], kariyer: [['Can we get the contract translated by Friday?', 'Sözleşmeyi cumaya kadar çevirtebilir miyiz?']] },
        { ad: 'Başa gelen', ac: 'Kimse bunu ayarlamadı. Genellikle tatsız bir olay.', gunluk: [['Deniz had his phone stolen on the bus.', 'Deniz’in telefonu otobüste çalındı.'], ['We had our flight cancelled twice.', 'Uçuşumuz iki kez iptal edildi.']], kariyer: [['Two workers had their visas refused.', 'İki çalışanın vizesi reddedildi.']] },
        { ad: 'Soru ve olumsuz', ac: '{have} burada sıradan bir fiildir, {did} ister.', gunluk: [['Did you have those curtains made?', 'O perdeleri diktirdin mi?']], kariyer: [['We don’t have the offices cleaned at weekends.', 'Ofisleri hafta sonları temizletmiyoruz.']] },
        { ad: 'Kendim yaptım', ac: 'Aradaki farkı {myself, yourself} ile vurgularsın.', gunluk: [['I didn’t have it painted. I painted it myself!', 'Boyatmadım. Kendim boyadım!']], kariyer: [['Do you do the photos yourself or have them done?', 'Fotoğrafları kendin mi çekiyorsun, yoksa çektiriyor musun?']] }
      ],
      yazim: [
        ['had it cut / had cut it', 'İlki “kestirdim”. İkincisi “kesmiştim”. Yalnızca sıra değişti.'],
        ['cut, put, set', 'Üçüncü biçimleri yalın biçimle aynı: I had it cut.']
      ],
      tuzaklar: [
        { yanlis: 'I cut my hair at the hairdresser’s.', dogru: 'I had my hair cut at the hairdresser’s.', neden: 'Türkçede “saçımı kestim” deyip geçeriz. İngilizcede bu, makas senin elindeydi demek.' },
        { yanlis: 'I had repaired my car at the garage.', dogru: 'I had my car repaired at the garage.', neden: '{had repaired} “onarmıştım” olur. “Onarttım” için şeyi araya al: {had} + {my car} + {repaired}.' },
        { yanlis: 'We made paint the house.', dogru: 'We had the house painted.', neden: '“-t, -tır” eki için {make} aklına gelebilir. Ustaya yaptırılan işte {have} + şey + üçüncü biçim gelir.' },
        { yanlis: 'Had you your eyes tested?', dogru: 'Did you have your eyes tested?', neden: '{have} burada yardımcı değil, asıl fiil. Soruyu {did} kurar.' },
        { yanlis: 'I want to have my photo take.', dogru: 'I want to have my photo taken.', neden: 'Fotoğraf çekmiyor, çekiliyor. Üçüncü biçim gerekir: {taken}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’m having my car washed.', durum: 'Sam telefonda, arkadan su sesi geliyor. Kendisi ne yapıyor?', secenekTr: true,
        secenek: ['Bekliyor, arabasını başkası yıkıyor.', ['Kollarını sıvamış, arabasını yıkıyor.', 'Bu {I’m washing my car} olurdu. {having it washed}: yıkatıyor.'], ['Arabasını dün yıkatmış, şimdi kuruluyor.', '{I’m having}: iş şu anda sürüyor.']],
        tr: 'Arabamı yıkatıyorum.', neden: '{have} + şey + üçüncü biçim: işi başkası yapıyor.', ipucu: ['{washing} mi duydun, {washed} mı?', 'Süngeri tutan kim?'] },
      { id: 'n2', tur: 'sec', durum: 'Ece’nin saçı omuzlarındaydı, bugün kısacık.', cumle: 'Ece ___ at that new place near the park.',
        secenek: ['had her hair cut', ['had cut her hair', 'Bu “kesmişti” olur. “Kestirdi” için saç araya girer: {had her hair cut}.'], ['cut her hair', 'Salonda makası Ece tutmadı: {had her hair cut}.']],
        tr: 'Ece saçını parkın yanındaki o yeni yerde kestirdi.', neden: '{had} + {her hair} + {cut}: işi kuaför yaptı.', ipucu: ['Kesen kim: Ece mi, kuaför mü?', '{had} + şey + üçüncü biçim.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'test', fiil: 'have / my eyes / test', durum: 'Tabelaları okurken gözlerini kısıyorsun. Yarın için randevu aldın.', cumle: 'I’m going to ___ tomorrow.', cevap: ['have my eyes tested', 'get my eyes tested'],
        tani: { 'test my eyes': 'Gözünü kendin ölçmüyorsun: {have my eyes tested}.', 'have tested my eyes': 'Parçalar doğru, sıra farklı. Göz araya girer: {have my eyes tested}.', 'have my eyes test': 'Gözler ölçülüyor: üçüncü biçim {tested}.' },
        tr: 'Yarın gözlerimi muayene ettireceğim.', neden: 'Ölçen göz doktoru: {have} + şey + üçüncü biçim.', ipucu: ['“Ettireceğim”: işi yapan başkası.', '{have} + {my eyes} + {test} fiilinin üçüncü biçimi.'] },
      { id: 'n4', tur: 'diz', durum: 'Komşun gürültüyü merak ediyor. Çatıda iki usta var.', tr: 'Çatıyı tamir ettiriyoruz.', parca: ['We’re', 'having', 'the roof', 'repaired.'], sahte: ['repairing.', 'have'],
        neden: 'Şu anda süren iş: {be having} + şey + üçüncü biçim.', ipucu: ['Çatı tamir ediyor mu, ediliyor mu?', '{having} + şey + üçüncü biçim.'] },
      { id: 'n5', tur: 'sec', durum: 'Mina’nın duvarındaki rafları çok beğendin.', cumle: 'Those shelves are lovely. Where did you ___?',
        secenek: ['have them made', ['have made them', 'Sıra değişti. Raflar araya girer: {have them made}.'], ['had them made', '{did} geçmişi zaten taşıyor, {have} yalın kalır.']],
        tr: 'Bu raflar çok güzel. Nerede yaptırdın?', neden: 'Mina rafları kendisi yapmadı, yaptırdı. İşi başkası yaptığı için fiil üçüncü biçimde sona gelir: {made}.', ipucu: ['{did} varken fiil hangi biçimde kalır?', '{have} + {them} + ...'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'steal', fiil: 'have / his wallet / steal', durum: 'Kerem pazardan suratı asık döndü.', cumle: 'Poor Kerem! He ___ at the market.', cevap: ['had his wallet stolen', 'got his wallet stolen'],
        tani: { 'had stolen his wallet': 'Bu “cüzdanını çalmıştı” olur. Cüzdan araya girer: {had his wallet stolen}.', 'had his wallet stole': '{steal, stole, stolen}: üçüncü biçim gerekir.', 'stole his wallet': 'Çalan Kerem değil. Başına geldi: {had his wallet stolen}.' },
        tr: 'Zavallı Kerem! Pazarda cüzdanını çaldırdı.', neden: 'Başa gelen tatsız iş: {had} + şey + üçüncü biçim.', ipucu: ['Bunu Kerem mi ayarladı, başına mı geldi?', '{steal, stole, ...}'] },
      { id: 'n7', tur: 'sec', durum: 'Musluk üç gündür damlıyor. Artık uyuyamıyorsun.', cumle: 'We must get this tap ___.',
        secenek: ['fixed', ['fix', 'Musluk onaran değil, onarılan: {fixed}.'], ['to fix', '{get} + şey yanında üçüncü biçim gelir: {fixed}.']],
        tr: 'Bu musluğu tamir ettirmemiz şart.', neden: 'Konuşma dili: {get} + şey + üçüncü biçim.', ipucu: ['Musluk işi yapan mı, işin yapıldığı şey mi?', '{get} + {this tap} + üçüncü biçim.'] },
      { id: 'n8', tur: 'diz', durum: 'Pasaport için fotoğraf gerekiyor. Turist Nora yolu soruyor.', tr: 'Fotoğrafımı nerede çektirebilirim?', parca: ['Where', 'can I', 'have', 'my photo', 'taken?'], sahte: ['take?', 'taking'],
        neden: 'Nora kendini çekmeyecek, çektirecek. Fotoğraf araya girer, yapılan iş üçüncü biçimde sona gelir: {taken}.', ipucu: ['Nora fotoğraf çekmek mi istiyor, çektirmek mi?', '{have} + {my photo} + ...'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'deliver', fiil: 'have / it / deliver', durum: 'Koca dolabı arabaya sığdırmanın yolu yok.', diyalog: [['Deniz', 'How will you carry that home?'], ['Sen', 'I won’t! I’ll ___ on Saturday.']], cevap: ['have it delivered', 'get it delivered'],
        tani: { 'deliver it': 'Taşıyan sen olmayacaksın: {have it delivered}.', 'have delivered it': 'Dolap araya girer: {have it delivered}.', 'have it deliver': 'Dolap getirilecek: {delivered}.' },
        tr: 'Taşımayacağım! Cumartesi eve getirteceğim.', neden: 'Dolabı sen taşımayacaksın, getirteceksin. {have} ile üçüncü biçim arasına getirilen şey girer: {it}.', ipucu: ['“Getirteceğim”: dolabı kim getiriyor?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş hafta sonunu anlatıyor.', diyalog: [['Ece', 'I had my bedroom painted at the weekend.'], ['Sam', 'I painted my bedroom at the weekend.']],
        secenek: ['Sam boyaya bulandı, Ece ustaları izledi.', ['Ece boyaya bulandı, Sam ustaları izledi.', '{had it painted} boyatmak demek. Fırçayı tutan Sam.'], ['İkisi de odasını kendi elleriyle boyadı.', 'Ece’nin cümlesinde araya giren oda, işi başkasına verir.']],
        tr: 'Ece: Hafta sonu yatak odamı boyattım. Sam: Hafta sonu yatak odamı boyadım.', neden: '{had} + şey + üçüncü biçim: boyattı. Yalnız {painted}: boyadı.', ipucu: ['“Boyadım” ile “boyattım” hangi cümlelerde?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'cut', fiil: 'you / have / your hair / cut', durum: 'Kuzenin bir yanı uzun, bir yanı kısa saçla geldi.', diyalog: [['Sen', 'Where ___?'], ['Kuzenin', 'Nowhere. I did it myself. Does it look bad?']], cevap: ['did you have your hair cut', 'did you get your hair cut'],
        tani: { 'had you your hair cut': '{have} burada asıl fiil, soruyu {did} kurar: {did you have your hair cut}.', 'did you cut your hair': '“Nerede kestirdin?” diye soruyorsun: {did you have your hair cut}.', 'did you had your hair cut': '{did} varken {have} yalın kalır.' },
        tr: 'Saçını nerede kestirdin?', neden: '“Nerede kestirdin?” derken makas kuaförde. Buradaki {have} sıradan bir fiil, sorusunu {did} kurar.', ipucu: ['{did} + özne + {have} + saç + ...'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora eski bir ev almış. Sana evin hâlini anlatıyor. Neyi kendisi yapsın, neyi ustaya bıraksın? Ona yol göster.', diyalog: [['Nora', 'The windows don’t close, the garden is a jungle and the kitchen is green. Help!'], ['Sen', '...']],
        olcut: ['En az iki {have/get} + şey + üçüncü biçim cümlem var.', 'Kendisinin yapabileceği bir iş söyledim.', 'Şeyi fiilden önce koydum.'], ornek: 'Don’t worry! First, have the windows changed. You can’t do that yourself. Then get the kitchen painted. White would be nice. But don’t pay for the garden. We can cut the grass together on Sunday. You make the lemonade!' },
      { id: 'o5', tur: 'sec', durum: 'Havaalanı. Deniz’in yüzünden düşen bin parça.', diyalog: [['Sam', 'What’s wrong?'], ['Deniz', 'I’ve just ___ by the airline.']],
        secenek: ['had my guitar broken', ['broken my guitar', 'Kıran Deniz değil, havayolu: {had my guitar broken}.'], ['had broken my guitar', 'Gitar araya girer: {had my guitar broken}.']],
        tr: 'Havayolu az önce gitarımı kırdı.', neden: 'Başına geldi: {have had} + şey + üçüncü biçim.', ipucu: ['{by the airline}: gitarı kıran kim?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'clean', fiil: 'have / it / clean', durum: 'Ofiste bembeyaz bir kanepe var ve herkes orada kahve içiyor.', diyalog: [['Ece', 'How does it stay so white?'], ['Sen', 'We ___ every month.']], cevap: ['have it cleaned', 'get it cleaned'],
        tani: { 'clean it': 'Temizleyen siz değilsiniz: {have it cleaned}.', 'have cleaned it': 'Kanepe araya girer: {have it cleaned}.', 'had it cleaned': '{every month}: düzen hâlâ sürüyor, {have}.', 'have it clean': 'Üçüncü biçim gerekir: {cleaned}.' },
        tr: 'Her ay temizletiyoruz.', neden: 'Kanepeyi siz temizlemiyorsunuz, temizletiyorsunuz. Her ay yinelenen bir iş olduğu için {have} geniş zamanda.', ipucu: ['{every month} hangi zamanı ister?'] },
      { id: 'o7', tur: 'diz', durum: 'Saatin durmuş. Dedenden kalma, değerli bir saat.', tr: 'Bunu bir uzmana baktırmalısın.', parca: ['You', 'should', 'have', 'it', 'looked at', 'by an expert.'], sahte: ['look at', 'to have'],
        neden: '{should} + {have} + şey + üçüncü biçim. {at} fiile yapışık kalır.', ipucu: ['{should} yanında {have} nasıl kalır?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Piyangodan büyük para çıktı ve artık hiçbir işi kendin yapmıyorsun. Evinde bir gününü anlat: neleri yaptırıyorsun? Sonunda vazgeçemediğin tek işi söyle.',
        olcut: ['En az üç ayrı {have} + şey + üçüncü biçim cümlesi.', 'Bir soru ya da olumsuz cümle.', 'Kendim yaptığım bir işi de yazdım.'], ornek: 'I wake up at ten and have my breakfast brought to bed. Then I have my shoes cleaned, all sixty of them. I don’t have my hair cut at the barber’s now. He comes to me! In the evening I have a film chosen for me. But I still make my own tea. Nobody else knows how strong I like it.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Evinde ya da mahallende elden geçmesi gereken şeyleri yaz: neyi tamir ettirmek, neyi boyatmak gerekiyor? Neden hâlâ yapılmadı?', kariyer: 'İş yerinde elden geçmesi gereken şeyleri yaz: neyi tamir ettirmek, neyi yeniletmek gerekiyor? Neden hâlâ yapılmadı?',
        olcut: ['{need to have} ya da {need to get} kullandım.', 'Daha önce yaptırılmış bir şeyi de anlattım.', 'Gecikmenin nedenini söyledim.'], ornek: 'Our lift makes a strange noise. We need to get it checked before somebody gets stuck. We had it repaired last year, but the noise came back. We should have the front door painted, too. Everybody agrees, but nobody wants to pay. So we take the stairs and say it’s good for us!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Talihsiz bir kahraman uydur: bir haftada başına gelmeyen kalmadı. Çantası, uçağı, telefonu ... Ama haftanın sonu gülümsetsin.',
        olcut: ['Başa gelen en az iki iş: {had} + şey + üçüncü biçim.', 'Olayları sıraya koydum.', 'Son cümle okuru şaşırttı.'], ornek: 'On Monday Mr Bell had his bag stolen. On Tuesday he had his flight cancelled. On Wednesday he slept at the airport and had his shoes eaten by a dog. On Thursday the dog’s owner said sorry. They got married in spring, and the dog wore a bow tie.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dükkân camlarında ve reklamlarda {Get your phone fixed here!, Have your photo taken!} çok geçer. Bir örnek bul ya da hatırla. İşi kim yapıyor? Sonra kendi dükkânın için bir tabela yaz.',
        olcut: ['Gerçek bir örnek yakaladım.', 'İşi yapanı söyledim.', 'Tabelamda aynı kalıp var.'], ornek: 'I saw this sign near the station: Get your shoes repaired while you wait! The shoe repairer does the work, and the customer waits. My sign: Have your worries listened to for free. Tea costs ten lira.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'My grandmother has her shopping ___ by a neighbour’s son.', secenek: ['done', ['do', 'Alışveriş yapılıyor: üçüncü biçim {done}.'], ['doing', 'Alışveriş işi yapan değil: {done}.']], tr: 'Büyükannem alışverişini bir komşunun oğluna yaptırır.', neden: '{has} + şey + üçüncü biçim.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'take', fiil: 'have / our photo / take', cumle: 'On holiday we ___ with a very polite camel.', cevap: ['had our photo taken', 'got our photo taken'], tani: { 'took our photo': 'Kamera başkasındaydı: {had our photo taken}.', 'had taken our photo': 'Fotoğraf araya girer: {had our photo taken}.', 'had our photo took': '{take, took, taken}: üçüncü biçim.' }, tr: 'Tatilde çok kibar bir deveyle fotoğraf çektirdik.', neden: 'Çeken başkası: {had} + şey + üçüncü biçim.' },
      { id: 'h3', tur: 'sec', cumle: 'I ___ my teeth checked for two years. I’m a bit scared.', secenek: ['haven’t had', ['haven’t', '{had} da gerekir: {haven’t had my teeth checked}.'], ['don’t have had', 'Perfect yardımcısı {have}: {haven’t had}.']], tr: 'İki yıldır dişlerimi kontrol ettirmedim. Biraz korkuyorum.', neden: 'Perfect {haven’t} + asıl fiil {had} + şey + üçüncü biçim.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'build', fiil: 'have / a house / build', cumle: 'They’re ___ by the lake. It’ll be ready in June.', cevap: ['having a house built', 'getting a house built'], tani: { 'building a house': 'Bu, tuğlaları kendileri diziyor demek. Yaptırıyorlar: {having a house built}.', 'having built a house': 'Ev araya girer: {having a house built}.', 'having a house build': '{build, built, built}: üçüncü biçim.' }, tr: 'Gölün kenarına bir ev yaptırıyorlar. Haziranda hazır olacak.', neden: 'Süren iş: {be having} + şey + üçüncü biçim.' },
      { id: 'h5', tur: 'sec', cumle: '___ you have the car checked before the trip?', secenek: ['Did', ['Had', '{have} burada asıl fiil, soruyu {did} kurar.'], ['Were', 'Bu kalıpta {be} yok: {Did you have ...}']], tr: 'Yolculuktan önce arabayı kontrol ettirdin mi?', neden: '{Did} + özne + {have} + şey + üçüncü biçim.' },
      { id: 'h6', tur: 'diz', tr: 'Hiç yüzünü boyattın mı?', parca: ['Have you ever', 'had', 'your face', 'painted?'], sahte: ['have', 'painting?'], neden: 'Deneyim sorusu: {have ... had} + şey + üçüncü biçim.' }
    ],

    uret: [
      function () {
        var o = al(YAPTIR), t = {}, u = T.dil.v3(o[3]), c = 'had ' + o[2] + ' ' + u;
        t[T.dil.v2(o[3]) + ' ' + o[2]] = 'İşi kendisi yapmadı: {' + c + '}.';
        t['had ' + u + ' ' + o[2]] = 'Bu “yapmıştı” anlamına kayar. Şey araya girer: {' + c + '}.';
        if (u !== o[3]) t['had ' + o[2] + ' ' + o[3]] = 'Sondaki fiil üçüncü biçimde olur: {' + u + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[3], fiil: 'have / ' + o[2] + ' / ' + o[3], tani: t, cumle: o[0] + ' didn’t do it ' + (o[1] === 'He' ? 'himself' : 'herself') + '. ' + o[1] + ' ___ ' + o[4] + '.', cevap: [c, 'got ' + o[2] + ' ' + u], tr: o[5] + ' ' + o[6], neden: 'İşi başkası yaptı: {had} + şey + üçüncü biçim.' };
      },
      function () {
        var o = al(SURUYOR), u = T.dil.v3(o[2]);
        return { tur: 'sec', cumle: o[0] + ' We’re having ___.',
          secenek: [o[1] + ' ' + u, [u + ' ' + o[1], 'Sıra değişti. Önce şey, sonra üçüncü biçim: {' + o[1] + ' ' + u + '}.'], [o[1] + ' ' + T.dil.ing(o[2]), 'İşi yapan o şey değil, usta. Üçüncü biçim gerekir: {' + u + '}.']],
          tr: o[3] + ' ' + o[4], neden: 'Süren iş, başkasının elinde: {having} + şey + üçüncü biçim.' };
      },
      function () {
        var o = R.sec(KIM), u = T.dil.v3(o[1]);
        return { tur: 'sec', cumle: o[0] + ' No, I ___ ' + o[2] + '.',
          secenek: ['had it ' + u, ['had ' + u + ' it', 'Sıra değişti ve anlam “yapmıştım”a kaydı: {had it ' + u + '}.'], [T.dil.v2(o[1]) + ' it', 'Bu “kendim yaptım” olur. {No} diye başladın: {had it ' + u + '}.']],
          tr: o[3] + ' ' + o[4], neden: 'Kendin yapmadın: {had it} + üçüncü biçim.' };
      }
    ]
  });
})();
