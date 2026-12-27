/* Ünite 121: at, on, in: zaman */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] at, on, in */
  var G1 = {
    gunluk: [['The film starts ___ half past eight.', 'at', 'on', '{on} günler için. Saat bir nokta: {at}.', 'in', '{in} geniş zamanlar için. Saat bir nokta: {at}.', 'Film sekiz buçukta başlıyor.'], ['My birthday’s ___ March.', 'in', 'on', 'Gün sayısı yok, yalnızca ay: {in}.', 'at', 'Ay bir nokta değil: {in}.', 'Doğum günüm martta.'], ['We’re having a picnic ___ Saturday.', 'on', 'in', 'Gün adı {on} ister.', 'at', 'Gün adı {on} ister, {at} saatler için.', 'Cumartesi piknik yapıyoruz.'], ['The baby always cries ___ night.', 'at', 'in', '{the} yok, kalıp: {at night}.', 'on', 'Gün adı değil, kalıp: {at night}.', 'Bebek geceleri hep ağlar.']],
    kariyer: [['The course starts ___ 3 October.', 'on', 'in', 'Ayın önünde gün sayısı var: {on}.', 'at', 'Tarih takvimde bir kutu: {on}.', 'Kurs 3 Ekim’de başlıyor.'], ['The company opened ___ 2015.', 'in', 'on', 'Yıl geniş bir zaman: {in}.', 'at', 'Yıl bir nokta değil: {in}.', 'Şirket 2015’te açıldı.'], ['Lunch is ___ one o’clock.', 'at', 'on', '{on} günler için. Saat bir nokta: {at}.', 'in', 'Saat bir nokta: {at}.', 'Öğle yemeği saat birde.'], ['We’ve got a meeting ___ Monday afternoon.', 'on', 'in', 'Gün adı bölümü yener: {on Monday afternoon}.', 'at', 'Gün adı {on} ister.', 'Pazartesi öğleden sonra toplantımız var.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] in + süre */
  var G2 = [['The pizza will be here ___.', 'ten / minutes', ['in ten minutes'], 'after ten minutes', 'Şimdiden sayıyorsun: {in ten minutes}.', 'Pizza on dakikaya burada olur.'], ['The baby’s due ___.', 'two / months', ['in two months', 'in two months’ time'], 'after two months', 'Şimdiden sayıyorsun: {in two months}.', 'Bebek iki ay sonra doğacak.'], ['He ate the whole cake ___!', 'five / minutes', ['in five minutes'], 'for five minutes', 'Bitirmeye yeten süre: {in five minutes}.', 'Bütün pastayı beş dakikada yedi!'], ['I’m coming. I’ll be there ___.', 'an / hour', ['in an hour'], 'after an hour', 'Şimdiden sayıyorsun: {in an hour}.', 'Geliyorum. Bir saat sonra oradayım.'], ['She learned the whole song ___.', 'a / day', ['in a day', 'in one day'], 'at a day', 'Bitirmeye yeten süre: {in a day}.', 'Bütün şarkıyı bir günde öğrendi.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] gün + bölüm, edatsız zamanlar */
  var G3 = [['They’re getting married ___.', 'next Saturday', 'on next Saturday', '{next} önüne edat almaz.', 'in next Saturday', '{next} önüne edat almaz.', 'Gelecek cumartesi evleniyorlar.'], ['I play football ___.', 'on Friday evenings', 'in Friday evenings', 'Gün adı var: {on}.', 'at Friday evenings', 'Gün adı var: {on}.', 'Cuma akşamları futbol oynarım.'], ['We painted the kitchen ___.', 'last weekend', 'in last weekend', '{last} önüne edat almaz.', 'at last weekend', '{last} önüne edat almaz.', 'Geçen hafta sonu mutfağı boyadık.'], ['He brushes his teeth ___.', 'every morning', 'in every morning', '{every} önüne edat almaz.', 'on every morning', '{every} önüne edat almaz.', 'Her sabah dişlerini fırçalar.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 121,
    slogan: 'Cuma gecesi, gece yarısı, mayısta',
    kesif: {
      tur: 'sinif',
      giris: 'Bir hedef tahtası düşün. En dış halka geniş, ortası **iğne ucu** kadar. Zamanlar da böyle: koca bir yıl, tek bir gün, tek bir an. Her biri hangi halkaya düşer?',
      soru: 'Zaman ne kadar geniş?',
      etiketler: [['at', 'An: at'], ['on', 'Gün: on'], ['in', 'Geniş: in']],
      maddeler: [
        { f: '... midnight', tr: 'Saat tam on ikiyi vurdu.', k: 'at', cumle: 'The ghost comes at midnight.', ipucu: 'Saatte tek bir nokta.' },
        { f: '... Friday', tr: 'İş biter, hafta sonu başlar.', k: 'on', cumle: 'We’re moving house on Friday.', ipucu: 'Takvimde tek bir kutu.' },
        { f: '... August', tr: 'Otuz bir gün, hepsi sıcak.', k: 'in', cumle: 'Ankara’s quiet in August.', ipucu: 'İçinde bir sürü gün var.' },
        { f: '... 1999', tr: 'İnternet kapıdan yeni girmişti.', k: 'in', cumle: 'My parents met in 1999.', ipucu: 'Koca bir yıl.' },
        { f: '... my birthday', tr: 'Yılda bir kez, pastalı.', k: 'on', cumle: 'It always rains on my birthday.', ipucu: 'Doğum günü de bir gün.' },
        { f: '... lunchtime', tr: 'Herkes yemekhanede.', k: 'at', cumle: 'The office is empty at lunchtime.', ipucu: 'Öğünler gün içinde bir nokta sayılır.' }
      ],
      sonuc: '{at}: saatteki **nokta**. {on}: takvimdeki **gün**. {in}: ay, yıl, mevsim gibi **geniş** zaman. Türkçede üçü de “-de, -da” ya da hiç ek almaz. İngilizcede genişliğe bakılır.'
    },
    ogren: {
      sezdir: 'Bir arkadaşına buluşma tarif ediyorsun: mayısta, cuma günü, saat sekizde. Türkçede ekler birbirine benzer. İngilizcede her halkanın kendi kelimesi var: {in May, on Friday, at eight}. Kutu küçüldükçe kelime değişir: önce {in}, sonra {on}, en küçükte {at}.',
      mantik: [
        'Ayırt eden soru: **Takvimde ne kadar yer kaplıyor?** Saatin üstünde bir nokta {at}, takvimde tek bir kutu {on}, birçok kutuya yayılan zaman {in}. {at night} ve {at the weekend} bu resme uymaz; onları kalıp olarak al.',
        '{at}: saat ve anlar ({at eight, at midnight, at lunchtime}), bir de kalıplar: {at night, at the weekend, at Christmas, at the moment}. {on}: gün ve tarih ({on Monday, on 5 June, on my birthday}). {in}: ay, yıl, mevsim ({in May, in 2020, in winter}) ve günün bölümleri ({in the morning}).',
        'Gün adı bölümü yener: {in the morning} ama {on Friday morning}. {in} + süre iki iş daha görür: “sonra” ({in ten minutes}) ve “sürede” ({I read it in a day}). {last, next, this, every} önünde hiçbiri yok: {next Friday, every summer}.'
      ],
      kurulum: [
        ['Nokta', 'at six, at night', 'at + saat, an'],
        ['Gün', 'on Monday, on 3 May', 'on + gün, tarih'],
        ['Geniş', 'in July, in the evening', 'in + ay, yıl, bölüm'],
        ['Sonra', 'in five minutes', 'in + süre'],
        ['Boş', 'last week, every day', 'last, next, this, every: edat yok']
      ],
      kullanim: [
        { ad: 'Buluşma ayarlamak', ac: 'Saat, gün ve ay aynı cümlede olabilir.', gunluk: [['Let’s meet at seven on Friday.', 'Cuma günü yedide buluşalım.']], kariyer: [['The interview’s on Monday at ten.', 'Görüşme pazartesi onda.']] },
        { ad: 'Günün bölümleri', ac: '{in the morning}, ama {at night}.', gunluk: [['I can’t sleep at night.', 'Geceleri uyuyamıyorum.']], kariyer: [['I write better in the morning.', 'Sabahları daha iyi yazıyorum.']] },
        { ad: 'Gün + bölüm', ac: 'Gün adı gelince {on}.', gunluk: [['We always eat fish on Friday evening.', 'Cuma akşamları hep balık yeriz.']], kariyer: [['The team meets on Tuesday mornings.', 'Ekip salı sabahları toplanır.']] },
        { ad: 'Ne kadar sonra?', ac: '{in} + süre: şimdiden sonra.', gunluk: [['Dinner’s ready in five minutes.', 'Yemek beş dakikaya hazır.']], kariyer: [['The results come out in two weeks.', 'Sonuçlar iki hafta sonra çıkıyor.']] },
        { ad: 'Edatsız zamanlar', ac: '{last, next, this, every}.', gunluk: [['I saw her last Sunday.', 'Onu geçen pazar gördüm.']], kariyer: [['We’ve got a big meeting next Monday.', 'Gelecek pazartesi büyük bir toplantımız var.']] }
      ],
      yazim: [
        ['Büyük harf', 'Günler ve aylar büyük harfle: on Monday, in May. Mevsimler küçük: in winter.'],
        ['at the weekend / on the weekend', 'İngiltere’de at, ABD’de on. İkisini de duyarsın. Bu uygulama at kullanır.']
      ],
      tuzaklar: [
        { yanlis: 'I was born in 5 May.', dogru: 'I was born on 5 May.', neden: 'Ay adını görünce {in} geliyor akla. Ama önünde gün sayısı var: tek bir gün, {on}.' },
        { yanlis: 'See you in Friday morning.', dogru: 'See you on Friday morning.', neden: '{in the morning} doğru, ama gün adı eklenince gün kazanır: {on Friday morning}.' },
        { yanlis: 'I’ll call you after ten minutes.', dogru: 'I’ll call you in ten minutes.', neden: '“On dakika sonra”, şimdiden sayıyorsan {in}. {after} bir olaydan sonrasını söyler: {after the film}.' },
        { yanlis: 'We met on last Monday.', dogru: 'We met last Monday.', neden: '{last} kendi başına yeter, önüne edat almaz. {next, this, every} de öyle.' },
        { yanlis: 'I hate getting up at the morning.', dogru: 'I hate getting up in the morning.', neden: 'Sabah bir nokta değil, saatlerce sürer: {in the morning}. Yalnızca gece farklı: {at night}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Kerem kapıdan bağırıp koşuyor, telefonu çalıyor. Ne dedi?', dinle: 'I’ll be back in ten minutes.',
        secenek: ['On dakika sonra dönerim.', ['On dakika boyunca dönmem.', 'Süre boyunca olsaydı {for ten minutes} derdi. {in}: şu andan on dakika sonra.'], ['Saat onda dönerim.', 'Saat olsaydı {at ten} derdi. {in ten minutes} bir süre verir.']],
        tr: 'On dakika sonra dönerim.', neden: '{in} + süre: şu andan itibaren “sonra”.', ipucu: ['{minutes} bir saat mi, bir süre mi?', 'Kerem şimdiden sayıyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Diş hekiminin sekreteri ajandaya bakıyor. Sen kalemi arıyorsun.', cumle: 'Can you come ___ Thursday?',
        secenek: ['on', ['in', '{in} ay ve yıl gibi geniş zamanlar için. Perşembe tek bir gün: {on}.'], ['at', '{at} saatteki noktalar için. Perşembe takvimde bir gün: {on}.']],
        tr: 'Perşembe günü gelebilir misiniz?', neden: 'Gün adı: {on Thursday}. Bütün gün adları böyle.', ipucu: ['Takvimde kaç kutu kaplıyor?', 'Hedef tahtasının orta halkası.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'May', fiil: 'May / 1941', durum: 'Nora ninesinin yaşını hesaplıyor. Elinde eski bir nüfus cüzdanı var.', cumle: 'She was born ___.', cevap: ['in May 1941', 'in May'],
        tani: { 'on may': 'Ay geniş bir zaman: {in May}. {on} için gün sayısı gerekirdi.', 'at may': 'Ay bir nokta değil: {in May}.', 'may': 'Doğduğu ayın önüne bir kelime gerekir: {in May}.' },
        tr: 'Mayıs 1941’de doğmuş.', neden: 'Ay ve yıl: {in May 1941}. Gün sayısı yok. Gün sayısı gelseydi {on 5 May 1941} olurdu.', ipucu: ['Hangi gün olduğunu söylemiyor, yalnızca ay ve yıl.', 'En geniş halkanın kelimesi.'] },
      { id: 'n4', tur: 'diz', durum: 'Ece yeni komşuyla tanışıyor. Komşu gözleri şiş, elinde kahve var.', tr: 'Geceleri bir fırında çalışıyorum.', parca: ['I work', 'in a bakery', 'at', 'night.'], sahte: ['on', 'the night.'], alternatif: ['At night I work in a bakery.'],
        neden: '“Geceleri” kalıp: {at night}, {the} olmadan.', ipucu: ['Günün bölümleri {in} ister, bu biri kural dışı.', 'İş yeri önce, zaman sonda.'] },
      { id: 'n5', tur: 'sec', durum: 'Nüfus memuru formu dolduruyor, gözlüğünün üstünden bakıyor.', cumle: 'My son was born ___ 29 February!',
        secenek: ['on', ['in', 'Şubatta demiyor, 29 Şubat’ta diyor: tek bir gün, {on}.'], ['at', 'Tarih takvimde bir kutu, saatte bir nokta değil: {on}.']],
        tr: 'Oğlum 29 Şubat’ta doğdu!', neden: 'Tarih, yani gün sayısı + ay: {on}. {in February} ama {on 29 February}.', ipucu: ['Ayın adı seni şaşırtmasın, önünde sayı var.', 'Dört yılda bir gelen tek bir gün.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'three', fiil: 'three / weeks', durum: 'Sam uçağa biniyor. Sen havaalanından dönüyorsun, telefonun titredi.', cumle: 'Don’t cry! I’ll see you ___.', cevap: ['in three weeks', 'in three weeks’ time'],
        tani: { 'after three weeks': 'Şimdiden sayıyorsun: {in three weeks}. {after} bir olaydan sonrası için.', 'three weeks later': '{later} hikâyede kullanılır. Şimdiden sonrası: {in three weeks}.', 'for three weeks': '{for} “üç hafta boyunca” der. “Üç hafta sonra”: {in three weeks}.', 'at three weeks': 'Süre bir nokta değil: {in three weeks}.' },
        tr: 'Ağlama! Üç hafta sonra görüşürüz.', neden: 'Şimdiden sonra: {in} + süre.', ipucu: ['“Üç hafta sonra” ve saymaya bugünden başlıyorsun.', '{after} değil, iki harfli kelime.'] },
      { id: 'n7', tur: 'sec', durum: 'Müzenin kapısında kâğıt asılı. Sam yüksek sesle okuyor.', cumle: 'The museum’s always free ___ Sunday mornings.',
        secenek: ['on', ['in', '{in the morning} evet, ama gün adı var: {on Sunday mornings}.'], ['at', 'Gün adı saatten geniş bir zaman: {on Sunday mornings}.']],
        tr: 'Müze pazar sabahları hep ücretsiz.', neden: 'Gün + günün bölümü: gün kazanır, {on}.', ipucu: ['İki bilgi var: gün ve sabah. Hangisi seçer?', 'Gün adını tek başına söyleseydin ne koyardın?'] },
      { id: 'n8', tur: 'diz', durum: 'Mina tatil fotoğraflarını gösteriyor. Hepsinde aynı çadır var.', tr: 'Her yaz aynı yere gideriz.', parca: ['We go', 'to the same place', 'every', 'summer.'], sahte: ['in', 'on'], alternatif: ['Every summer we go to the same place.'],
        neden: '{every} önüne edat almaz: {every summer}. {last, next, this} de edat istemez.', ipucu: ['{every} yanında {in} beklemez.', 'Yer önce, zaman sonda.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'morning', fiil: 'the / morning', durum: 'Doktor randevusu için telefondasın. Sekreter hızlı konuşuyor.', diyalog: [['Sekreter', 'Is Tuesday OK for you?'], ['Sen', 'Yes, but not ___. I’m at work until two.']], cevap: ['in the morning'],
        tani: { 'at the morning': 'Sabah saatlerce sürer: {in the morning}.', 'on the morning': 'Gün adı yok, yalnızca bölüm: {in the morning}.', 'in morning': '{the} eksik: {in the morning}.' },
        tr: 'Olur, ama sabah olmasın. İkiye kadar işteyim.', neden: 'Günün bölümü tek başına: {in the morning}.', ipucu: ['Gün adı bu cümlede yok. Üç kelimelik kalıp.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Mutfakta iki mesaj aynı anda geldi. Ev sahibi iki kişinin de yolunu gözlüyor.', diyalog: [['Kerem', 'I’ll be there in an hour.'], ['Mina', 'I’ll be there for an hour.']],
        secenek: ['Kerem bir saat sonra gelecek, Mina gelince bir saat kalacak.', ['Mina bir saat sonra gelecek, Kerem gelince bir saat kalacak.', '{in an hour}: bir saat sonra. Bunu yazan Kerem.'], ['İkisi de bir saat sonra gelecek.', '{for an hour} kalma süresini söyler, varış zamanını değil.']],
        tr: 'Kerem: Bir saat sonra oradayım. Mina: Bir saatliğine orada olacağım.', neden: '{in} şimdiden sonrasını, {for} süreyi verir. Yemeği Kerem’e göre ısıt!', ipucu: ['Hangisi gelince ne kadar kalacağını söylüyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'midnight', fiil: 'midnight', durum: 'Nora yılbaşı planlarını soruyor. Sen her yıl aynı şeyi yapıyorsun.', diyalog: [['Nora', 'What do you do on New Year’s Eve?'], ['Sen', 'We eat too much and go to bed ___!']], cevap: ['at midnight'],
        tani: { 'on midnight': 'Gece yarısı bir gün değil, saatte bir nokta: {at midnight}.', 'in midnight': 'Saatteki tek nokta: {at midnight}.', 'at the midnight': '{the} girmez: {at midnight}.' },
        tr: 'Çok yeriz, gece yarısı da yatarız!', neden: 'Saat 24.00 tek bir nokta: {at midnight}.', ipucu: ['Yılbaşı gecesi bir gün, ama yatma saati bir an.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora üç günlüğüne sana geliyor. Ona programı anlat: hangi gün, günün hangi bölümünde, saat kaçta ne yapacaksınız?', diyalog: [['Nora', 'So what are we doing?'], ['Sen', '...']], 
        olcut: ['Bir {at}, bir {on}, bir {in} kullandım.', 'Gün + bölüm: {on Friday evening} gibi.', 'Bir de {in} + süre: “... sonra”.'], ornek: 'Your train gets here at six on Friday, right? On Friday evening we’ll eat at my mum’s. We can go to the market in the morning. On Sunday we’ll take the boat at eleven. It’s beautiful here in June! I’ll book the tickets in an hour. Bring a jumper, because it gets cold at night.' },
      { id: 'o5', tur: 'sec', durum: 'Ofiste takvim duvarda, kahve elde. Patron yaz planını konuşuyor.', diyalog: [['Patron', 'When do you want your holiday?'], ['Ece', '___ September, please. It’s cheaper.']],
        secenek: ['In', ['On', 'Bir gün değil, bir ay: {In September}.'], ['At', '{At} saat ve anlar için. Ay geniş: {In September}.']],
        tr: 'Eylülde lütfen. Daha ucuz.', neden: 'Ay adı tek başına: {in}.', ipucu: ['Otuz günlük bir kutu.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'day', fiil: 'a / day', durum: 'Sam bir kitabı elinden bırakamamış, gözleri kan çanağı.', diyalog: [['Nora', 'Six hundred pages! How long did it take?'], ['Sam', 'I read it ___!']], cevap: ['in a day', 'in one day'],
        tani: { 'for a day': '{for} “bir gün okudum, bitmedi belki” der. “Bir günde bitirdim”: {in a day}.', 'on a day': 'Gün adı değil, harcanan süre: {in a day}.', 'at a day': 'Harcanan süre: {in a day}.' },
        tr: 'Bir günde okudum!', neden: '{in} + süre: işin **tamamlanma** süresi.', ipucu: ['“Bir günde bitti”: başlayıp bitirmeye yeten süre.'] },
      { id: 'o7', tur: 'diz', durum: 'Kerem otobüsü kaçırdı. Duraktaki teyze saatine bakıyor.', tr: 'Sonraki otobüs yirmi dakika sonra geliyor.', parca: ['The next bus', 'comes', 'in', 'twenty minutes.'], sahte: ['after', 'on'],
        neden: 'Şimdiden sonrası: {in} + süre.', ipucu: ['Teyze şu andan sayıyor. {after} bir olaydan sonrası için.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir vampirin ajandası: geceleri uyanık, gündüzleri tabutta. Bir haftasını onun ağzından anlat.', 
        olcut: ['En az iki {at}, iki {on}, iki {in}.', 'Gün + bölüm: {on Monday night} gibi.', 'Bir {in} + süre: “... sonra” ya da “... sürede”.'], ornek: 'I get up at eight in the evening. In winter it’s easier, because the sun goes down at four! On Monday night I had dinner with a cook. He put garlic in the soup. I left in ten seconds. On Wednesday I went to the dentist at midnight. She cleaned two teeth in an hour. I was born in 1431, so my birthday cake is always on fire. It’s on Friday, and nobody ever comes in the morning.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşının bebeği doğdu. Gününü, saatini, mevsimini anlatan bir haber mesajı yaz.', kariyer: 'Yeni işine başlıyorsun. İlk haftanın programını bir arkadaşına yaz: günler, saatler, aylar.', 
        olcut: ['{at}, {on} ve {in} birlikte.', '{last, next, this, every} ile edatsız bir zaman.', 'Bir {in} + süre: “... sonra”.'], ornek: 'I started last Monday! We begin at nine, but in the afternoon everybody’s asleep. On Tuesday mornings there’s a long meeting. My boss is on holiday in August, so I’m the boss in two weeks. On my first day I broke the printer at ten past nine. Every Friday we have cake at four.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir takvim ile bir saat tartışıyor: kim daha önemli? Biri günleri, öbürü dakikaları savunuyor.', 
        olcut: ['Takvim en az iki {on} ya da {in} söylüyor.', 'Saat en az iki {at} söylüyor.', 'Sonunda kim kazandı?'], ornek: 'Clock: People look at me at seven, at noon and at midnight! Calendar: But they fall in love in spring. Clock: They kiss at midnight. Calendar: Only on New Year’s Eve! Clock: Without me, nobody’s ready at eight. Calendar: Without me, they go to school on Sunday. The phone listened to them and laughed. In five minutes both of them were in a box.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dizi afişlerinde, mağaza kapılarında, uçak biletlerinde zaman yazar: {on 12 May, at 9 p.m., in cinemas this summer}. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Her birinde neden {at, on} ya da {in} olduğunu söyledim.', 'Kendi afişimi yazdım.'], ornek: 'On a film poster I read: In cinemas on 12 May. It’s a date, so it says on. My ticket says: Boarding at 9.40. That’s a point on the clock. A cafe has a sign: Closed in January. A month is a big box. My own poster: The great pizza night! On Saturday at seven, in my kitchen.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'It’s very cold here ___ winter.',  secenek: ['in', ['at', 'Mevsim bir nokta değil, aylarca sürer: {in}.'], ['on', '{on} günler için. Mevsim geniş: {in}.']],  tr: 'Burası kışın çok soğuk olur.', neden: 'Mevsimler geniş zaman: {in winter}. {in the winter} da olur.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'Sunday', fiil: 'Sunday', cumle: 'The shop’s closed ___.', cevap: ['on Sunday'],  tani: { 'in sunday': 'Gün adı: {on Sunday}.', 'at sunday': 'Takvimde bir kutu: {on Sunday}.', 'on the sunday': 'Bilinen tek bir pazar değilse {the} yok: {on Sunday}.' },  tr: 'Dükkân pazar günü kapalı.', neden: 'Gün adı: {on Sunday}. Her pazarsa {on Sundays}.' },
      { id: 'h3', tur: 'sec', cumle: 'I’m quite busy ___ the moment. Can I call you back?',  secenek: ['at', ['in', 'Kalıp: {at the moment}, “şu an”. {in a moment} ise “birazdan” demek.'], ['on', 'Gün değil, an: {at the moment}.']],  tr: 'Şu an epey meşgulüm. Seni sonra arasam?', neden: '“Şu anda” kalıbı: {at the moment}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'weekend', fiil: 'the / weekend', cumle: 'Do you ever wake up early ___?', cevap: ['at the weekend', 'at weekends', 'on the weekend', 'on weekends'],  tani: { 'in the weekend': 'İngiltere’de {at the weekend}, ABD’de {on the weekend}. {in} ikisinde de yok.', 'in weekend': 'Kalıp: {at the weekend}.' },  tr: 'Hafta sonu hiç erken kalkar mısın?', neden: 'Kalıp: {at the weekend}. ABD’de {on the weekend}.' },
      { id: 'h5', tur: 'sec', cumle: 'She finished the marathon ___ three hours.',  secenek: ['in', ['at', '{at} saatteki noktalar için. Harcanan süre: {in three hours}.'], ['on', '{on} günler için. Harcanan süre: {in three hours}.']],  tr: 'Maratonu üç saatte bitirdi.', neden: '{in} + süre: bitirmeye yeten zaman.' },
      { id: 'h6', tur: 'diz', tr: 'Geçen cuma seni aradım.', parca: ['I called', 'you', 'last', 'Friday.'], sahte: ['on', 'in'],  neden: '{last} önüne edat almaz: {last Friday}. {on Friday} derdin, ama {last} varken yok.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Nokta {at}, gün {on}, geniş zaman {in}. Önce zamanın genişliğine bak.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{in} + süre: şimdiden “... sonra” ya da işin bittiği süre.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Gün adı varsa {on}; {last, next, this, every} varsa edat yok.' };
      }
    ]
  });
})();
