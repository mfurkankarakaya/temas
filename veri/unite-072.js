/* Ünite 72: a/an ve the (herhangi biri / bilinen; the doctor, the bank; twice a week) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [ilk cümle, birinci isim, devam, ikinci isim (boşluk), son, TR] */
  var IKINCI = {
    gunluk: [['I found a cat and a dog in the garden. ', 'cat', ' was asleep, and ', 'dog', ' was eating my shoes.', 'Bahçede bir kedi bir köpek buldum. Kedi uyuyordu, köpek ayakkabılarımı yiyordu.'], ['We bought a lamp and a table. ', 'lamp', ' works, but ', 'table', ' has only three legs.', 'Bir lamba bir masa aldık. Lamba çalışıyor ama masanın üç ayağı var.'], ['She made a cake and a pie. ', 'cake', ' was delicious, but ', 'pie', ' was still frozen.', 'Bir pasta bir turta yaptı. Pasta nefisti ama turta hâlâ donuktu.']],
    kariyer: [['I got a letter and a parcel today. ', 'letter', ' was a bill, but ', 'parcel', ' was a surprise.', 'Bugün bir mektup bir paket geldi. Mektup faturaydı ama paket sürprizdi.'], ['We hired a cook and a waiter. ', 'cook', ' is great, but ', 'waiter', ' forgets everything.', 'Bir aşçı bir garson aldık. Aşçı harika ama garson her şeyi unutuyor.'], ['There’s a printer and a scanner in the office. ', 'printer', ' is new, but ', 'scanner', ' never works.', 'Ofiste bir yazıcı bir tarayıcı var. Yazıcı yeni ama tarayıcı hiç çalışmaz.']]
  };
  /* [cümle başı, isim, devam, TR] ortamda belli olan */
  var ORTAM = {
    gunluk: [['Look at ', 'clock', '! It’s three in the morning.', 'Saate bak! Sabahın üçü.'], ['Mind your head! ', 'ceiling', ' is very low here.', 'Kafana dikkat et! Tavan burada çok alçak.'], ['Somebody’s at ', 'door', '. Can you open it?', 'Kapıda biri var. Açar mısın?'], ['Close ', 'fridge', ', please. The milk’s getting warm.', 'Dolabı kapat lütfen. Süt ısınıyor.']],
    kariyer: [['Can you answer ', 'phone', '? My hands are wet.', 'Telefona bakar mısın? Ellerim ıslak.'], ['Where’s ', 'manager', '? I’d like to speak to her.', 'Müdür nerede? Onunla konuşmak istiyorum.'], ['Be careful, ', 'floor', ' is wet.', 'Dikkat et, yer ıslak.'], ['Don’t touch ', 'printer', '. It’s still hot.', 'Yazıcıya dokunma. Hâlâ sıcak.']]
  };
  /* [cümle başı, doğru, ölçü, TR] */
  var SIKLIK = [['I wash my hair three times ', 'a', 'week', 'Haftada üç kez saçımı yıkarım.'], ['The bus does ninety kilometres ', 'an', 'hour', 'Otobüs saatte doksan kilometre yapar.'], ['These cherries are two hundred lira ', 'a', 'kilo', 'Bu kirazların kilosu iki yüz lira.'], ['She calls her mother twice ', 'a', 'day', 'Günde iki kez annesini arar.'], ['He earns thirty euros ', 'an', 'hour', 'Saatte otuz avro kazanıyor.'], ['We meet once ', 'a', 'month', 'Ayda bir buluşuruz.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function buyuk(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  T.unite({
    no: 72,
    slogan: 'Bir adam geldi, adam şapkalıydı',
    kesif: {
      tur: 'tablo',
      giris: 'Dört sahne, iki konuşan. Biri herhangi birinden söz ediyor, öteki ikinizin de bildiğinden. Değiştir, küçük kelimeyi izle.',
      gruplar: [['Sahne', ['kedi', 'kapı', 'taksi', 'masa']], ['Hangisi?', ['herhangi biri', 'belli olan']]],
      kur: function (s) {
        return [
          [{ parca: ['There’s ', ['a cat', 'p-s'], ' on our roof.'], tr: 'Çatımızda bir kedi var. (İlk kez duyuyorsun.)' }, { parca: [['The cat', 'p-ing'], ' has gone.'], tr: 'Kedi gitmiş. (Hani şu çatıdaki.)' }],
          [{ parca: ['I can see ', ['a door', 'p-s'], ' behind the curtain.'], tr: 'Perdenin arkasında bir kapı görüyorum. (Ne kapısıysa!)' }, { parca: ['Can you close ', ['the door', 'p-ing'], '?'], tr: 'Kapıyı kapatır mısın? (Odanın tek kapısı.)' }],
          [{ parca: ['We need ', ['a taxi', 'p-s'], '.'], tr: 'Bize bir taksi lazım. (Hangisi olursa.)' }, { parca: [['The taxi', 'p-ing'], '’s here!'], tr: 'Taksi geldi! (Çağırdığımız.)' }],
          [{ parca: ['Have you got ', ['a table', 'p-s'], ' for two?'], tr: 'İki kişilik bir masanız var mı?' }, { parca: ['I’d like ', ['the table', 'p-ing'], ' by the window.'], tr: 'Pencerenin yanındaki masayı istiyorum.' }]
        ][s[0]][s[1]];
      },
      sonuc: '{a}: “herhangi biri, ilk kez söylüyorum”. {the}: “hangisi olduğunu **biliyorsun**”. Az önce söylendiği, ortada bir tane olduğu ya da cümle onu tarif ettiği için.'
    },
    ogren: {
      sezdir: 'Fıkra böyle başlar: {A man walks into a cafe.} Bir adam, bir kafe, tanımıyoruz. Sonra: {The man orders tea.} Artık o bizim adamımız. Türkçede bunu “bir” ile “adam”ın yalın hâli, bir de {-ı/-i} eki yapar: “kapı arıyorum, kapıyı arıyorum”. İngilizcede bütün yük iki küçük kelimede.',
      mantik: [
        '{a / an}: karşındaki hangisi olduğunu bilmiyor ya da önemli değil. {the}: ikiniz de biliyorsunuz. Neden biliyorsunuz? Az önce söylendi ({a dog ... the dog}), ortamda bir tane var ({the door, the ceiling, the light}), ya da arkasındaki söz onu belirliyor ({the key to the garage}).',
        'Şehirde hangi şubesi olduğunu sormadan gittiğimiz yerler de {the} alır: {the bank, the post office, the doctor, the dentist, the station, the airport}. Sıklık, hız ve fiyatta ise {a / an}: {twice a week, 90 kilometres an hour, 50 lira a kilo}.'
      ],
      kurulum: [
        ['İlk kez', 'I bought a coat.', 'a / an + isim'],
        ['Artık bilinen', 'The coat was too big.', 'the + isim'],
        ['Ortamda tek', 'Can you close the window?', 'the + isim'],
        ['Tarif eden söz', 'the name of the street', 'the + isim + of ...'],
        ['Başına', 'three times a day', 'sayı + a / an + ölçü']
      ],
      kullanim: [
        { ad: 'Önce a, sonra the', ac: 'İlk kez duyulan şey {a} ile girer. Artık tanındığı için ikincide {the} alır.', gunluk: [['A boy gave me a ticket. The ticket was wet.', 'Bir çocuk bana bir bilet verdi. Bilet ıslaktı.']], kariyer: [['We had an idea. The idea was terrible.', 'Bir fikrimiz vardı. Fikir berbattı.']] },
        { ad: 'Odadaki şeyler', ac: 'Evde tek mutfak, önünüzde tek masa var. Hangisi olduğu ortadaysa {the}.', gunluk: [['The kitchen’s on the left.', 'Mutfak solda.'], ['Don’t put your feet on the table!', 'Ayaklarını masaya koyma!']], kariyer: [['Who’s got the key?', 'Anahtar kimde?']] },
        { ad: 'Doktor, banka, postane', ac: 'Hangi şube olduğu önemli olmasa da {the}.', gunluk: [['I’m going to the doctor’s.', 'Doktora gidiyorum.']], kariyer: [['She’s at the bank.', 'Bankada.']] },
        { ad: 'Tarif eden söz', ac: 'Cümle onu tek bir şeye indiriyor.', gunluk: [['What’s the name of the film?', 'Filmin adı ne?']], kariyer: [['The cost of the repair was huge.', 'Tamirin maliyeti çok yüksekti.']] },
        { ad: 'Haftada, saatte, kiloda', ac: 'Türkçedeki “-de” yerine {a / an}.', gunluk: [['I see my grandmother once a week.', 'Büyükannemi haftada bir görürüm.']], kariyer: [['We work eight hours a day.', 'Günde sekiz saat çalışırız.']] }
      ],
      yazim: [
        ['the', 'Ünlü sesin önünde “dhi” gibi: the egg, the hour. Ötekilerde “dhı”.'],
        ['at the doctor’s', 'Kesmeli biçim “muayenehanesinde” demek: at the doctor’s, at the dentist’s.']
      ],
      tuzaklar: [
        { yanlis: 'Can you close door?', dogru: 'Can you close the door?', neden: 'Türkçede belirtme işini “-yı” yapar: “kapıyı”. İngilizcede onu {the} taşır.' },
        { yanlis: 'I bought a shirt. A shirt is too small.', dogru: 'I bought a shirt. The shirt is too small.', neden: 'İkinci kez söylerken artık bizim gömlek: {the shirt}. {A shirt} başka bir gömlek olur.' },
        { yanlis: 'I go swimming two times in week.', dogru: 'I go swimming twice a week.', neden: '“Haftada”daki “-da” {in} değil, {a} olur.' },
        { yanlis: 'I’m going to a doctor’s, bye!', dogru: 'I’m going to the doctor’s, bye!', neden: 'Kendi doktorun, her zamanki yer: {the}. Türkçede bu ayrım duyulmaz.' },
        { yanlis: 'What’s a name of this street?', dogru: 'What’s the name of this street?', neden: 'Bu sokağın tek adı var. {of this street} onu belirledi.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Have you got a pen?', durum: 'Bankada sıradasın. Arkandaki adam sesleniyor. Ne istiyor?', secenekTr: true,
        secenek: ['Herhangi bir kalem.', ['İkinizin de bildiği o kalemi.', 'O zaman {the pen} derdi. {a pen}: hangisi olursa.'], ['Sıranı.', 'Sıradan söz etmedi: {a pen}, bir kalem.']],
        tr: 'Kaleminiz var mı?', neden: '{a pen}: hangi kalem olduğu önemli değil.', ipucu: ['{a} mı duydun, {the} mü?', 'Adam senin kalemlerini tanıyor mu?'] },
      { id: 'n2', tur: 'sec', durum: 'Kardeşin odaya girdi, koridordan buz gibi rüzgâr geliyor.', cumle: 'Shut ___, please! It’s freezing.',
        secenek: ['the door', ['a door', 'Hangi kapı olduğu ortada: {the door}.'], ['door', 'Tekil sayılan isim çıplak kalmaz. “Kapıyı”: {the door}.']],
        tr: 'Kapıyı kapat lütfen! Dondum.', neden: 'Odada tek kapı var, ikiniz de biliyorsunuz: {the}.', ipucu: ['Odada kaç kapı var? Kardeşin hangisini kapatacak?', '“Kapıyı”daki “-yı” neyi anlatıyor?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'week', fiil: 'twice / week', durum: 'Doktor soruyor: “How often do you exercise?” Salı ve cumartesi yüzüyorsun.', cumle: 'I go swimming ___.', cevap: ['twice a week', 'two times a week'],
        tani: { 'twice in week': '“Haftada”daki “-da” burada {a}: {twice a week}.', 'twice week': 'Araya {a} girer: {twice a week}.', 'twice in a week': 'Düzenli sıklıkta {in} düşer: {twice a week}.', 'twice the week': 'Sıklıkta {the} değil {a}: {twice a week}.', 'once a week': 'Salı ve cumartesi: iki kez.' },
        tr: 'Haftada iki kez yüzerim.', neden: 'Sıklık + {a} + zaman: {twice a week, once a month}.', ipucu: ['“İki kez” İngilizcede tek kelimeyle de söylenir.', '“Haftada”: {twice} ile {week} arasına küçük bir kelime.'] },
      { id: 'n4', tur: 'diz', durum: 'Mina eve geldi, elinde bir paket. Hemen anlatmaya başladı.', tr: 'Bir ceket aldım ama ceket fazla küçük.', parca: ['I bought', 'a jacket,', 'but', 'the jacket', 'is too small.'], sahte: ['jacket,', 'an'],
        neden: 'İlk söyleyişte {a}, ikinci söyleyişte artık bilinen: {the}.', ipucu: ['Ceketi ilk kez mi duyuyoruz?', 'İkincisinde hangi ceket olduğunu biliyoruz.'] },
      { id: 'n5', tur: 'sec', durum: 'Yabancı bir şehirdesin. Yoldan geçen birini durdurdun.', cumle: 'Excuse me, what’s ___ of this square?',
        secenek: ['the name', ['a name', 'Bu meydanın tek adı var: {the name}.'], ['name', 'Tekil sayılan isim çıplak kalmaz: {the name}.']],
        tr: 'Affedersiniz, bu meydanın adı ne?', neden: '{of this square} onu tek bir ada indiriyor: {the name}.', ipucu: ['Bir meydanın kaç adı olur?', '{of ...} arkadan tarif ediyor.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'dentist', fiil: '? / dentist', durum: 'Yanağın balon gibi. Dişçin seni on birde bekliyor. İş yerini aradın.', cumle: 'I can’t come today. I have to go to ___.', cevap: ['the dentist', 'the dentist’s', 'my dentist'],
        tani: { dentist: 'Çıplak kalmaz: {the dentist}.', 'a dentist': 'Kendi dişçin seni bekliyor, herhangi biri değil: {the dentist}.', 'the dentists': 'Tek dişçi: {the dentist} ya da {the dentist’s}.' },
        tr: 'Bugün gelemem. Dişçiye gitmem lazım.', neden: '{the doctor, the dentist, the bank}: hangisi diye sorulmaz, {the} ile söylenir.', ipucu: ['“Dişçiye”: hangi dişçi diye soran olmaz.', '{the bank, the doctor} gibi, alışılmış bir yer.'] },
      { id: 'n7', tur: 'sec', durum: 'Ormanda yürürken uzaktan baca dumanı gördün, bir evmiş. Arkadaşların evi hiç görmedi.', cumle: 'Guys! There’s ___ behind those trees!',
        secenek: ['a house', ['the house', 'Arkadaşların bunu ilk kez duyuyor: {a house}.'], ['house', 'Tekil sayılan isim çıplak kalmaz: {a house}.']],
        tr: 'Çocuklar! Şu ağaçların arkasında bir ev var!', neden: '{There’s} ile yeni bir şey tanıtırsın, o yüzden {a}.', ipucu: ['Arkadaşların bu evi biliyor mu?', '{There’s} ile yeni bir şey tanıtırsın.'] },
      { id: 'n8', tur: 'diz', durum: 'Otobüs dolu. Kaptan, yolcunun sorusuna gülerek cevap veriyor.', tr: 'Bu otobüs saatte seksen kilometre yapar.', parca: ['This bus', 'does', 'eighty kilometres', 'an', 'hour.'], sahte: ['in', 'the'],
        neden: 'Hız ölçüsünde {a / an}: {hour} ünlü sesle başlar.', ipucu: ['“Saatte”: hangi küçük kelime?', '{hour} ünlü sesle başlar, {h} okunmaz.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'key', fiil: '? / key', durum: 'Gece yarısı, ikiniz de kendi evinizin kapısında kalakaldınız. Dairenin tek anahtarı var.', diyalog: [['Ece', 'I’m so tired. Open the door.'], ['Mina', 'I can’t. You’ve got ___!']], cevap: ['the key', 'the keys'],
        tani: { key: '“Anahtar sende”: ikiniz de hangisi olduğunu biliyorsunuz, {the key}.', 'a key': 'Herhangi bir anahtar kapıyı açmaz: {the key}.' },
        tr: 'Açamam. Anahtar sende!', neden: 'Bu kapının anahtarı: ikisi de biliyor.', ipucu: ['Hangi anahtar? İkisi de biliyor mu?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kardeş aynı akşam eve geç kalmış, ikisi de anneye mesaj atıyor.', diyalog: [['Ali', 'I’m waiting for a bus.'], ['Kerem', 'I’m waiting for the bus.']],
        secenek: ['Kerem belli bir otobüsü bekliyor, Ali hangisi gelirse binecek gibi.', ['Ali belli bir otobüsü bekliyor, Kerem hangisi gelirse binecek gibi.', '{the bus} belli olan otobüs. Bunu yazan Kerem.'], ['Kerem otobüste, Ali durakta.', 'İkisi de bekliyor: {waiting}.']],
        tr: 'Ali: Bir otobüs bekliyorum. Kerem: Otobüsü bekliyorum.', neden: '{a bus} herhangi biri, {the bus} bildiğimiz hat ya da sefer.', ipucu: ['Hangi cümle “hangisi?” sorusunu kapatıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'kilo', fiil: '? / kilo', durum: 'Pazarda kirazın üstünde etiket yok. Satıcı elini açtı.', diyalog: [['Nora', 'How much are the cherries?'], ['Satıcı', 'Two hundred lira ___. Very sweet!']], cevap: ['a kilo', 'per kilo'],
        tani: { 'the kilo': 'Fiyat söylerken {a}: {two hundred lira a kilo}.', kilo: 'Araya {a} girer: {a kilo}.', 'one kilo': 'Anlaşılır ama doğalı {a kilo}.', 'in kilo': '“Kilosu” için {in} değil {a}.' },
        tr: 'Kilosu iki yüz lira. Çok tatlı!', neden: '“Kilosu, saati, günü” İngilizcede {a / an} ile söylenir.', ipucu: ['“Kilosu”: ek yerine hangi kelime?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora fıkra seviyor. Türkçe bildiğin bir fıkrayı ya da başından geçen gülünç bir olayı ona anlat.', diyalog: [['Nora', 'Tell me a funny story!'], ['Sen', '...']],
        olcut: ['Kişiler ve eşyalar ilk kez {a / an} ile.', 'İkinci kez {the} ile.', 'Ortamdaki belli bir şey {the} ile: {the door, the floor}.'], ornek: 'A man walked into a cafe with a duck. The waiter looked at the duck and said, “We don’t serve animals here.” The man sat down on the floor. “Fine,” he said, “bring me a tea and a chair. The duck will pay.” The duck opened a small wallet. The waiter closed the door and went home.' },
      { id: 'o5', tur: 'sec', durum: 'Telefonda. Arkan gürültülü, Sam merak etti.', diyalog: [['Sam', 'Where are you? It’s so loud!'], ['Sen', 'I’m at ___. My train leaves in five minutes.']],
        secenek: ['the station', ['station', 'Çıplak kalmaz: {the station}.'], ['an station', '{s} ünsüz, {an} almaz. Bilindik yer: {the station}.']],
        tr: 'İstasyondayım. Trenim beş dakikaya kalkıyor.', neden: '{the station, the airport, the bank}: gidilen bilindik yerler.', ipucu: ['{the airport, the bank} dediğin gibi, alışılmış bir yer.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'job', fiil: 'new / job', durum: 'Yıllardır görmediğin komşun soruyor. Haberi ilk kez duyacak.', diyalog: [['Komşu', 'What’s new?'], ['Sen', 'I’ve got ___! I start on Monday.']], cevap: ['a new job'],
        tani: { 'new job': 'Tekil sayılan isim çıplak kalmaz: {a new job}.', 'the new job': 'Komşun bunu ilk kez duyuyor: {a new job}.', 'new a job': '{a} sıfatın önüne geçer: {a new job}.' },
        tr: 'Yeni bir iş buldum! Pazartesi başlıyorum.', neden: 'Yeni haber: {a}. Bir sonraki cümlede {the job} olur.', ipucu: ['Komşun bu işi biliyor muydu?'] },
      { id: 'o7', tur: 'diz', durum: 'Otelde kapıyı açamadın, resepsiyona indin.', tr: 'Odanın anahtarı çalışmıyor.', parca: ['The key', 'to', 'the room', 'doesn’t work.'], sahte: ['A room', 'Key'],
        neden: 'Hangi anahtar? Odanın anahtarı. Hangi oda? Senin odan. İkisi de {the}.', ipucu: ['İkisi de belli: önlerine ne gelir?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir masal uydur: {Once upon a time ...}. Bir kahraman, bir hayvan, tuhaf bir eşya olsun. Hepsi önce tanıtılsın, sonra yeniden sahneye çıksın.',
        olcut: ['En az üç kişi ya da eşya önce {a / an}, sonra {the}.', 'Bir {the ... of the ...} kalıbı.', 'Bir sıklık: {once a week, twice a day}.'], ornek: 'Once upon a time there was a king with a very small crown. He lived in a castle with an old parrot. The parrot could count, but the king couldn’t. Once a week the king asked, “How many days have I lived?” The parrot always gave the same number. One day a girl brought a bigger crown. The crown was so heavy that the king fell off the chair. The parrot laughed. The name of the parrot is still on the door of the castle.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Evine bakacak arkadaşına not bırak: anahtar, çiçekler, kedi, garip sesler çıkaran bir alet. Neyi ne sıklıkta yapsın?', kariyer: 'Yerine bakacak iş arkadaşına not bırak: anahtar, yazıcı, posta, garip sesler çıkaran bir alet. Neyi ne sıklıkta yapsın?',
        olcut: ['Evde ya da ofiste belli olan şeyler {the} ile.', 'Yeni tanıttığın bir şey {a} ile, sonra {the}.', 'Bir sıklık {a / an} ile.'], ornek: 'Hi Deniz! The key’s under the blue pot. Water the plants twice a week, but don’t touch the big one by the window. There’s a strange machine in the kitchen. The machine sings at midnight. Just hit it once. Feed the cat three times a day, and close the bedroom door. There’s a cake in the fridge for you!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Polis soruyor: “Ne gördünüz?” Dünyanın en tuhaf soygununa tanık oldun. Anlat.',
        olcut: ['Kişiler önce {a / an} ile girdi.', 'Sonra {the} ile sürdü.', 'Ortamdan iki belli şey: {the bank, the street, the window}.'], ornek: 'I was in the bank. A woman came in with a baby and a guitar. She put the baby on the counter and started to play the guitar. Everybody watched the woman. Nobody watched the baby. The baby took a bag from the desk! Then the woman bowed, picked up the baby and left through the window.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tabelalarda {Mind the gap}, {Please close the door}, ilanlarda {Win a car} yazar. Üç örnek bul ya da hatırla. Neden {a}, neden {the}?',
        olcut: ['Gerçek örnekler yakaladım.', '{a} ile {the} seçimini açıkladım.', 'Kendi tabelamı yazdım.'], ornek: 'On a door it says: Please close the door. There’s only one door in front of you. In a shop I read: Win a car. You don’t know which car, so it’s “a”. On the bus it says: Hold the rail. My sign: Leave a coin and take a joke. The joke is under the cup.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'We stayed in a small hotel. ___ had no name.', secenek: ['The hotel', ['A hotel', 'Az önce söyledin, artık belli: {The hotel}.'], ['Hotel', 'Tekil sayılan isim çıplak kalmaz: {The hotel}.']], tr: 'Küçük bir otelde kaldık. Otelin adı yoktu.', neden: 'İlk söyleyişte {a}, ikincide {the}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'month', fiil: 'once / month', cumle: 'I get my hair cut ___, usually on the first Saturday.', cevap: ['once a month', 'one time a month'], tani: { 'once in month': '“Ayda”daki “-da” burada {a}: {once a month}.', 'once month': 'Araya {a} girer.', 'once the month': 'Sıklıkta {a} kullanılır.', 'once in a month': 'Düzenli sıklıkta {in} düşer: {once a month}.' }, tr: 'Ayda bir saçımı kestiririm, genelde ilk cumartesi.', neden: '{once a month, twice a year}: sıklık + {a} + zaman.' },
      { id: 'h3', tur: 'sec', cumle: 'I’ve left my phone in ___ kitchen. Can you bring it?', secenek: ['the', ['a', 'Evin tek mutfağı var: {the kitchen}.'], ['an', '{kitchen} ünsüzle başlar, üstelik mutfak belli: {the}.']], tr: 'Telefonumu mutfakta unuttum. Getirir misin?', neden: 'Evde bir mutfak var, hangisi diye sorulmaz.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'story', fiil: 'end / story', cumle: 'Don’t tell me ___! I’m only on page ten.', cevap: ['the end of the story', 'the story’s end'], tani: { 'end of the story': 'Hikâyenin tek sonu var: {the end of the story}.', 'the end of story': 'Hikâye de belli: {the story}.', 'end of story': 'İkisi de {the} ister: {the end of the story}.', 'the end the story': 'Araya {of} girer.' }, tr: 'Hikâyenin sonunu söyleme! Daha onuncu sayfadayım.', neden: '{the ... of the ...}: iki taraf da belli.' },
      { id: 'h5', tur: 'sec', cumle: 'Is there ___ near here? I’ve run out of cash.', secenek: ['a bank', ['the bank', 'Olup olmadığını soruyorsun, belli bir banka yok: {a bank}.'], ['bank', 'Tekil sayılan isim çıplak kalmaz: {a bank}.']], tr: 'Buralarda bir banka var mı? Nakit param bitti.', neden: '{Is there ...?} yeni, belirsiz bir şey sorar: {a}.' },
      { id: 'h6', tur: 'diz', tr: 'Doktor günde üç kez dedi.', parca: ['The doctor', 'said', 'three times', 'a day.'], sahte: ['in day.', 'Doctor'], neden: 'Kendi doktorun: {the}. “Günde”: {a day}.' }
    ],

    uret: [
      function () {
        var o = al(IKINCI), t = {}, c = 'the ' + o[3];
        t[o[3]] = 'Az önce söylendi, artık belli: {' + c + '}.';
        t['a ' + o[3]] = 'Başka bir tane değil, az önceki: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[3], fiil: '? / ' + o[3], tani: t, cumle: o[0] + 'The ' + o[1] + o[2] + '___' + o[4], cevap: [c], tr: o[5], neden: 'İlk söyleyişte {a}, ikincide {the}.' };
      },
      function () {
        var o = al(ORTAM), bas = /[!.?] $/.test(o[0]), d = 'the ' + o[1], a = 'a ' + o[1], y = o[1];
        if (bas) { d = buyuk(d); a = buyuk(a); y = buyuk(y); }
        return { tur: 'sec', cumle: o[0] + '___' + o[2], secenek: [d, [a, 'Hangisi olduğu ortada, ikiniz de görüyorsunuz: {' + d + '}.'], [y, 'Tekil sayılan isim çıplak kalmaz: {' + d + '}.']], tr: o[3], neden: 'İkiniz de hangisi olduğunu biliyorsunuz: {the}.' };
      },
      function () {
        var o = R.sec(SIKLIK), c = o[1] + ' ' + o[2];
        return { tur: 'sec', cumle: o[0] + '___.', secenek: [c, ['in ' + o[2], 'Türkçedeki “-de” burada {in} olmaz: {' + c + '}.'], ['the ' + o[2], 'Sıklık, hız ve fiyatta {the} değil: {' + c + '}.']], tr: o[3], neden: 'Ölçü başına derken {a / an}.' };
      }
    ]
  });
})();
