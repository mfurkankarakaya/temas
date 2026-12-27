/* Ünite 109: Kelime sırası 1 (fiil + nesne; yer + zaman) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] fiil ve nesne ayrılmaz */
  var NESNE = {
    gunluk: [['I ', 'like coffee very much', 'like very much coffee', 'Fiil ile nesnesi ayrılmaz: {like coffee}. {very much} arkada bekler.', 'coffee like very much', 'Nesne fiilin arkasında durur: {like coffee}.', '.', 'Kahveyi çok severim.'], ['She ', 'speaks English well', 'speaks well English', 'Fiil ile nesnesi ayrılmaz: {speaks English}. {well} arkada.', 'well speaks English', '{well} fiilin önüne geçmez, sona kalır: {speaks English well}.', '.', 'İngilizceyi iyi konuşur.'], ['Did you ', 'watch TV all evening', 'watch all evening TV', 'Fiil ile nesnesi ayrılmaz: {watch TV}. Süre arkada.', 'all evening watch TV', 'Süre fiilin önüne geçmez: {watch TV all evening}.', '?', 'Bütün akşam televizyon mu izledin?'], ['He ', 'eats meat every day', 'eats every day meat', 'Fiil ile nesnesi ayrılmaz: {eats meat}. Zaman arkada.', 'every day eats meat', '{every day} fiille öznenin arasına girmez: {eats meat every day}.', '.', 'Her gün et yer.']],
    kariyer: [['We ', 'checked the list twice', 'checked twice the list', 'Fiil ile nesnesi ayrılmaz: {checked the list}. {twice} arkada.', 'the list checked twice', 'Nesne fiilin arkasında durur: {checked the list}.', '.', 'Listeyi iki kere kontrol ettik.'], ['Please ', 'read this letter carefully', 'read carefully this letter', 'Fiil ile nesnesi ayrılmaz: {read this letter}. Zarf arkada.', 'this letter read carefully', 'Nesne fiilin önüne geçmez: {read this letter}.', '.', 'Lütfen bu mektubu dikkatle okuyun.'], ['She ', 'answers the phone politely', 'answers politely the phone', 'Fiil ile nesnesi ayrılmaz: {answers the phone}. Zarf arkada.', 'the phone answers politely', 'Nesne fiilin önüne geçmez: {answers the phone}.', '.', 'Telefona kibarca cevap verir.'], ['I ', 'finished the report last night', 'finished last night the report', 'Fiil ile nesnesi ayrılmaz: {finished the report}. Zaman arkada.', 'last night finished the report', 'Zaman fiille öznenin arasına girmez: {finished the report last night}.', '.', 'Raporu dün gece bitirdim.']]
  };
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] yer + zaman */
  var YER = [['She’s lived ', 'here since April', 'since April here', 'Önce nerede, sonra ne zamandan beri: {here since April}.', 'in here since April', '{here} tek başına yer söyler, {in} istemez.', '.', 'Nisandan beri burada oturuyor.'], ['He was ', 'at work until midnight', 'until midnight at work', 'Önce nerede, sonra ne zamana kadar: {at work until midnight}.', 'at the work until midnight', '{at work} kalıbında {the} yok.', '.', 'Gece yarısına kadar işteydi.'], ['Are you going ', 'home now', 'now home', 'Önce nereye, sonra ne zaman: {home now}.', 'to home now', '{home} yönü kendi taşır, {to} istemez: {go home}.', '?', 'Şimdi eve mi gidiyorsun?'], ['The children came ', 'home late', 'late home', 'Önce nereye, sonra ne zaman: {home late}.', 'to home late', '{home} yönü kendi taşır, {to} istemez: {come home}.', ' again.', 'Çocuklar yine eve geç geldi.'], ['Wait for me! I’ll be ', 'there soon', 'soon there', 'Önce nerede, sonra ne zaman: {there soon}.', 'to there soon', '{there} tek başına yer söyler, {to} istemez.', '.', 'Beni bekle! Birazdan orada olurum.']];
  /* [parçalar, sahte, TR] uzun cümle: kim + fiil + ne + nerede + ne zaman */
  var UZUN = [[['Ece', 'plays the guitar', 'in the kitchen', 'every night.'], ['the guitar plays'], 'Ece her gece mutfakta gitar çalar.'], [['We', 'had lunch', 'by the river', 'on Sunday.'], ['lunch had'], 'Pazar günü nehir kenarında öğle yemeği yedik.'], [['I', 'saw your brother', 'at the market', 'yesterday.'], ['your brother saw'], 'Dün pazarda kardeşini gördüm.'], [['They', 'play football', 'in the street', 'after school.'], ['football play'], 'Okuldan sonra sokakta futbol oynarlar.'], [['She', 'left her keys', 'in the taxi', 'last night.'], ['her keys left'], 'Dün gece anahtarlarını takside unuttu.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 109,
    slogan: 'Fiil nesnesinin elini bırakmaz',
    kesif: {
      tur: 'tablo',
      giris: 'Türkçede fiil sona koşar. Bakalım İngilizcede kim nerede duruyor? Bilgileri tek tek ekle, **sıraya** bak.',
      gruplar: [['Kim, ne yaptı?', ['kahve', 'gitar', 'kedi']], ['Ne kadar bilgi?', ['yalnız fiil + ne', '+ nerede', '+ ne zaman']]],
      kur: function (s) {
        return [
          [{ parca: ['I ', ['drink coffee', 'p-ing'], '.'], tr: 'Kahve içerim. (fiil + ne)' }, { parca: ['I ', ['drink coffee', 'p-ing'], ' ', ['on the balcony', 'p-s'], '.'], tr: 'Balkonda kahve içerim.' }, { parca: ['I ', ['drink coffee', 'p-ing'], ' ', ['on the balcony', 'p-s'], ' ', ['every morning', 'p-be'], '.'], tr: 'Her sabah balkonda kahve içerim.' }],
          [{ parca: ['Nora ', ['played the guitar', 'p-ing'], '.'], tr: 'Nora gitar çaldı. (fiil + ne)' }, { parca: ['Nora ', ['played the guitar', 'p-ing'], ' ', ['at the party', 'p-s'], '.'], tr: 'Nora partide gitar çaldı.' }, { parca: ['Nora ', ['played the guitar', 'p-ing'], ' ', ['at the party', 'p-s'], ' ', ['last night', 'p-be'], '.'], tr: 'Nora dün gece partide gitar çaldı.' }],
          [{ parca: ['The cat ', ['ate the fish', 'p-ing'], '.'], tr: 'Kedi balığı yedi. (fiil + ne)' }, { parca: ['The cat ', ['ate the fish', 'p-ing'], ' ', ['under the bed', 'p-s'], '.'], tr: 'Kedi balığı yatağın altında yedi.' }, { parca: ['The cat ', ['ate the fish', 'p-ing'], ' ', ['under the bed', 'p-s'], ' ', ['at midnight', 'p-be'], '.'], tr: 'Kedi gece yarısı yatağın altında balığı yedi.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Sıra: **kim + fiil + ne + nerede + ne zaman**. Fiil ile nesnesi yapışık, araya kimse girmez. Yer zamandan önce gelir. Türkçe çevirisinin neredeyse tersten okunuşu!'
    },
    ogren: {
      sezdir: 'Yeni gelen misafire “Ben çok severim kahveyi” dedin, anladı. İngilizcede {I like very much coffee} dersen de anlar, ama bir an durur. Türkçede kelimelerin ekleri var: “kahve-yi” nereye gitse nesnedir. İngilizcede ek yok, nesneyi **yeri** belli eder: fiilin hemen arkası.',
      mantik: [
        'Fiil + nesne ayrılmaz: {I like coffee very much. She speaks English well. Did you see your friends yesterday?} Araya {very much, well, yesterday, always} giremez. Nesne uzunsa da bekleyen öteki parçadır: {I lost all my money yesterday}.',
        'Nerede + ne zaman: {We arrived in Rize on Monday. She walks to work every day.} Zaman çoğu zaman sonda. Vurgulamak istersen başa alırsın: {On Monday we arrived in Rize.} Zaman başta da olur, sonda da, ama fiil ile nesnesinin arasında olmaz.'
      ],
      kurulum: [
        ['Fiil + ne', 'She speaks English well.', 'özne + fiil + nesne + zarf'],
        ['Nerede + ne zaman', 'I was at home all day.', '... + yer + zaman'],
        ['Yön + zaman', 'He goes to bed at ten.', 'go / walk + yön + zaman'],
        ['Zaman başta', 'Every morning I run in the park.', 'zaman + özne + fiil ...'],
        ['Hepsi', 'We saw a fox in the garden last night.', 'kim + fiil + ne + nerede + ne zaman']
      ],
      kullanim: [
        { ad: 'Sevdiğini söylemek', ac: '{very much} en sonda.', gunluk: [['I like your new hair very much.', 'Yeni saçını çok beğendim.']], kariyer: [['We enjoyed the meeting very much.', 'Toplantıdan çok keyif aldık.'], ['Thank you very much for your help.', 'Yardımınız için çok teşekkürler.']] },
        { ad: 'Nasıl yapıyor?', ac: 'Fiil ile nesnesi ayrılmaz; “nasıl” bilgisi ikisinden sonra gelir.', gunluk: [['He plays chess badly.', 'Kötü satranç oynar.']], kariyer: [['Please check the numbers carefully.', 'Lütfen sayıları dikkatle kontrol edin.']] },
        { ad: 'Nerede, ne zaman?', ac: 'Önce yer, sonra zaman.', gunluk: [['I’ll be at home all weekend.', 'Bütün hafta sonu evde olacağım.']], kariyer: [['She was in Izmir last week.', 'Geçen hafta İzmir’deydi.']] },
        { ad: 'Nereye, ne zaman?', ac: '{go, come, walk, drive} ile önce yön.', gunluk: [['Let’s go to the cinema tonight.', 'Bu akşam sinemaya gidelim.']], kariyer: [['I drive to work every day.', 'Her gün işe arabayla giderim.']] },
        { ad: 'Zaman başta', ac: 'Vurgu ya da karşıtlık için.', gunluk: [['On Fridays we eat fish.', 'Cumaları balık yeriz.']], kariyer: [['Tomorrow we’re starting at nine.', 'Yarın dokuzda başlıyoruz.']] }
      ],
      yazim: [
        ['very much', 'Bölünmez: “I like it very much.” very bir yanda, much öbür yanda kalmaz.'],
        ['On Monday, ...', 'Zaman başa gelince ardına virgül konabilir, kısa olunca çoğu zaman konmaz.']
      ],
      tuzaklar: [
        { yanlis: 'I like very much this song.', dogru: 'I like this song very much.', neden: '“Bu şarkıyı çok severim”de “çok” fiilin yanında. İngilizcede fiil nesnesini bırakmaz, {very much} arkaya geçer.' },
        { yanlis: 'She every day coffee drinks.', dogru: 'She drinks coffee every day.', neden: 'Türkçe sıra olduğu gibi taşınmış. İngilizcede fiil hemen özneden sonra gelir.' },
        { yanlis: 'He speaks well English.', dogru: 'He speaks English well.', neden: '“İyi İngilizce konuşur”da “iyi” önde. İngilizcede {well} nesnenin arkasında bekler.' },
        { yanlis: 'I go every weekend to Bursa.', dogru: 'I go to Bursa every weekend.', neden: 'Alışılmış sıra önce nereye, sonra ne zaman. “Her hafta sonu Bursa’ya”nın sırası tersine döner.' },
        { yanlis: 'I saw yesterday Kerem.', dogru: 'I saw Kerem yesterday.', neden: '{yesterday} fiil ile nesnenin arasına sıkışmış. En sona ya da en başa gider.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I saw Ali at the bank this morning.', durum: 'Deniz kahvesini koyarken haberi verdi. Ne dedi?', secenekTr: true,
        secenek: ['Bu sabah Ali’yi bankada gördüm.', ['Bu sabah Ali beni bankada gördü.', '{I saw Ali}: gören {I}. Fiilden sonra gelen görülen kişidir.'], ['Dün sabah Ali’yi bankada gördüm.', '{this morning}: bu sabah. Dün sabah {yesterday morning} olurdu.']],
        tr: 'Bu sabah Ali’yi bankada gördüm.', neden: 'Kim + fiil + kimi + nerede + ne zaman: {I saw Ali at the bank this morning}.', ipucu: ['Fiilden önce gelen işi yapar.', 'En sondaki parça zamanı söyler.'] },
      { id: 'n2', tur: 'sec', durum: 'Nine torununun şarkısını üçüncü kere dinliyor, gözleri parlıyor.', cumle: 'I ___!',
        secenek: ['like this song very much', ['like very much this song', 'Fiil ile nesnesi yapışık: {like this song}. {very much} arkada bekler.'], ['this song like very much', 'Nesne fiilin arkasında durur: {like this song}.']],
        tr: 'Bu şarkıyı çok seviyorum!', neden: '{like} + ne + {very much}. Nesne fiilin elini bırakmaz.', ipucu: ['Fiilin hemen arkasında kim durmalı?', '“Çok”u en sona bırak.'] },
      { id: 'n3', tur: 'diz', durum: 'Sınıfta yeni öğrenci Fransız. Üç ayda herkesi geçti.', tr: 'İngilizceyi çok iyi konuşuyor.', parca: ['She', 'speaks', 'English', 'very well.'], sahte: ['very good.', 'speak'],
        neden: '“Çok iyi” bilgisi {speaks} ile {English} arasına giremez. Fiil nesnesinden ayrılmaz, “nasıl” sona kalır.', ipucu: ['{English} fiilin hemen arkasında.', '“İyi konuşmak”: fiili {well} anlatır.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'home', fiil: 'go / home / late', durum: 'Kerem gözleri kapanarak kahvaltıya indi.', cumle: 'I ___ last night. The buses stopped at one.', cevap: ['went home late', 'went home very late'],
        tani: { 'went late home': 'Önce nereye, sonra ne zaman: {went home late}.', 'went to home late': '{home} yönü kendi taşır, {to} istemez.', 'go home late': 'Dün gece: {went home late}.', 'late went home': 'Zaman fiilin arkasında: {went home late}.', 'came home late': 'Bu da olur. Burada {go} ile: {went home late}.' },
        tr: 'Dün gece eve geç gittim. Otobüsler birde durmuş.', neden: 'Nereye + ne zaman: {home late}. {go home} yanında {to} yok.', ipucu: ['Üç parça: fiil, nereye, ne zaman.', '{home} tek başına yön söyler.'] },
      { id: 'n5', tur: 'sec', durum: 'Dün telefonun hep kapalıydı. Bugün burnunu çeke çeke işe geldin.', cumle: 'Sorry I didn’t call. I was ___.',
        secenek: ['in bed all day yesterday', ['yesterday all day in bed', 'Önce nerede, sonra ne zaman: {in bed all day yesterday}.'], ['bed all day yesterday', '“Yatak-ta” için {in} gerekir: {in bed}.']],
        tr: 'Kusura bakma, arayamadım. Dün bütün gün yataktaydım.', neden: 'Nerede + ne kadar süre + ne zaman: {in bed all day yesterday}.', ipucu: ['{I was} dedin: ilk merak edilen nerede olduğun.', 'Zaman en sona kalır.'] },
      { id: 'n6', tur: 'diz', durum: 'Mina’nın cüzdanı kayıp. En son nerede gördüğünü düşünüyor.', tr: 'Dün cüzdanımı takside unuttum.', parca: ['I', 'left my wallet', 'in the taxi', 'yesterday.'], sahte: ['my wallet left', 'to the taxi'], alternatif: ['Yesterday I left my wallet in the taxi.'],
        neden: 'Fiil + ne + nerede + ne zaman: {left my wallet in the taxi yesterday}.', ipucu: ['Neyi unuttuysan fiilin hemen arkasına.', 'Önce yer, en sonda zaman.'] },
      { id: 'n7', tur: 'sec', durum: 'Ev arkadaşın dün gece bütün evi aramıştı. Şimdi kahvaltıda gazete okuyor.', cumle: 'Did you ___?',
        secenek: ['find your glasses in the end', ['find in the end your glasses', 'Fiil ile nesnesi yapışık: {find your glasses}.'], ['your glasses find in the end', 'Nesne fiilin arkasında durur: {find your glasses}.']],
        tr: 'Sonunda gözlüğünü buldun mu?', neden: 'Soruda da sıra bozulmaz: fiil + nesne + zaman.', ipucu: ['{Did you} dedikten sonra ne gelir: fiil, sonra?', '{in the end} bir zaman parçası.'] },
      { id: 'n8', tur: 'yaz', zaman: 'kalip', kok: 'much', fiil: 'enjoy / your party / very much', durum: 'Ertesi gün teşekkür mesajı yazıyorsun. Hâlâ saçında konfeti var.', cumle: 'We ___!', cevap: ['enjoyed your party very much', 'very much enjoyed your party'],
        tani: { 'enjoyed very much your party': 'Fiil ile nesnesi yapışık: {enjoyed your party very much}.', 'enjoy your party very much': 'Parti bitti: {enjoyed}.', 'enjoyed your party much': '{very much} birlikte gezer: {enjoyed your party very much}.' },
        tr: 'Partini çok sevdik!', neden: '“Partini çok beğendik” derken “çok” fiilden öncedir. İngilizcede {very much} nesneden sonra, en sonda durur.', ipucu: ['Neyi sevdiniz? O parça fiilin hemen arkasında.', '{very much} en sona.'] }
    ],

    orta: [
      { id: 'o1', tur: 'diz', durum: 'Sam yeni işini anlatıyor, haritayı da çizmiş.', tr: 'Her gün işe bisikletle gidiyorum.', parca: ['I', 'go', 'to work', 'by bike', 'every day.'], sahte: ['with bike', 'at work'], alternatif: ['Every day I go to work by bike.', 'I go by bike to work every day.', 'I go to work every day by bike.', 'Every day I go by bike to work.'],
        neden: 'Nereye, nasıl, ne zaman: {to work by bike every day}.', ipucu: ['Önce nereye, sonra nasıl, en sonda ne zaman.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi parktaki olayı anlatıyor.', diyalog: [['Ali', 'The dog chased the boy.'], ['Nora', 'The boy chased the dog.']],
        secenek: ['Ali’ye göre koşan ve kaçan çocuk, Nora’ya göre köpek kaçmış.', ['Nora’ya göre koşan ve kaçan çocuk, Ali’ye göre köpek kaçmış.', 'Fiilden önce gelen kovalar. Ali {The dog chased} dedi: kovalayan köpek.'], ['İkisi aynı olayı farklı sırayla söylüyor.', 'İngilizcede sıra değişince iş de el değiştirir.']],
        tr: 'Ali: Köpek çocuğu kovaladı. Nora: Çocuk köpeği kovaladı.', neden: 'Ek yok, yer var: fiilin önündeki yapar, arkasındaki yapılır.', ipucu: ['Fiilin önünde kim duruyor? Kovalayan o.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'home', fiil: 'be / at home / all day', durum: 'Kapıcı kargo için iki kere çaldığını söylüyor. Kulaklığın takılıydı.', diyalog: [['Kapıcı', 'Where were you? I rang twice!'], ['Sen', 'I ___! I had my headphones on.']], cevap: ['was at home all day', 'was home all day'],
        tani: { 'was all day at home': 'Önce nerede, sonra ne kadar: {was at home all day}.', 'all day was at home': '{was} hemen {I} arkasında: {was at home all day}.', 'was in home all day': 'Kalıp {at home}: {was at home all day}.', 'was at the home all day': '{at home} kalıbında {the} yok.' },
        tr: 'Bütün gün evdeydim! Kulaklığım takılıydı.', neden: 'Türkçede “bütün gün evdeydim”, zaman önce gelir. İngilizcede sıra terstir: önce yer, sonra zaman.', ipucu: ['Üç parça: {was}, nerede, ne kadar süre.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora saat saat dünkü gününü merak ediyor, çünkü telefonun kapalıydı. Anlat, o da sana bir şey sorsun.', diyalog: [['Nora', 'I called you five times! What did you do yesterday?'], ['Sen', '...']],
        olcut: ['En az üç cümlede fiil + ne + nerede + ne zaman.', 'Bir cümle zamanla başlıyor.', 'Fiil ile nesnenin arasında kimse yok.'], ornek: 'I left my phone in the fridge in the morning. I bought bread at the market at nine. Then I met Ece at the park after lunch. At three we lost her dog. We found him in a wedding photo an hour later. I drank tea with the bride’s family all evening. They liked the dog very much. I found my phone in the fridge at midnight. It was very cold with me.' },
      { id: 'o5', tur: 'sec', durum: 'Ofiste yeni biri var. İlk hafta herkesten uzak oturuyordu.', diyalog: [['Deniz', 'Does he like it here?'], ['Kerem', 'I think so. He ___.']],
        secenek: ['drinks his tea with us every day', ['drinks with us his tea every day', 'Fiil ile nesnesi yapışık: {drinks his tea}. {with us} arkada bekler.'], ['his tea drinks with us every day', 'Nesne fiilin önüne geçmez: {drinks his tea}.']],
        tr: 'Sanırım. Her gün çayını bizimle içiyor.', neden: 'Fiil + ne + kiminle + ne zaman: {drinks his tea with us every day}.', ipucu: ['{drinks} dedin: ne içiyor? O parça hemen arkaya.'] },
      { id: 'o6', tur: 'diz', durum: 'Kiracı musluğu haber veriyor, sesi yorgun.', diyalog: [['Ev sahibi', 'What happened?'], ['Sen', '...']], tr: 'Dün gece mutfakta suyun sesini duyduk.', parca: ['We', 'heard water', 'in the kitchen', 'last night.'], sahte: ['water heard', 'at the kitchen'], alternatif: ['Last night we heard water in the kitchen.'],
        neden: 'Fiil + ne + nerede + ne zaman: {heard water in the kitchen last night}.', ipucu: ['Neyi duydunuz? O parça fiile yapışık.'] },
      { id: 'o7', tur: 'yaz', zaman: 'kalip', kok: 'bed', fiil: 'go to bed / early', durum: 'Yarın sabah beşte uçak var. Ece filmi açmış, mısır hazır.', diyalog: [['Ece', 'One more film?'], ['Sen', 'No, thanks. I want to ___ tonight.']], cevap: ['go to bed early'],
        tani: { 'go early to bed': 'Önce nereye, sonra ne zaman: {go to bed early}.', 'early go to bed': 'Zaman fiilin önüne geçmez: {go to bed early}.', 'go to the bed early': 'Uyumaya gidiyorsan {the} yok: {go to bed}.', 'going to bed early': '{want to} arkasında yalın fiil: {go to bed early}.', 'sleep early': 'Anlaşılır. Doğal söyleyiş {go to bed early}.' },
        tr: 'Yok, sağ ol. Bu gece erken yatmak istiyorum.', neden: 'Nereye + ne zaman: {go to bed early}.', ipucu: ['{to bed} yön, {early} zaman. Hangisi önce?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir polis raporu: dün gece müzeden hiçbir şey çalınmadı, ama her şey birbirinin yerine konuldu. Tanıklar ne gördü?',
        olcut: ['Her cümlede fiil ile nesne yapışık.', 'En az üç cümlede yer + zaman birlikte.', 'Bir cümle zamanla başladı.'], ornek: 'The guard heard music in the big room at midnight. He opened the door slowly. Somebody had put the king’s hat on the horse. The horse was wearing it very well. At one o’clock a cleaner saw a small man on the stairs. He was carrying a statue carefully in his arms. He took it to the cafe, and he put a sandwich in its hand. We found him in the garden this morning. He likes museums very much. He just thinks they’re too serious.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yeni gelen ev arkadaşına evin kurallarını ve düzenini bir notta anlat: kim neyi nerede, ne zaman yapıyor?', kariyer: 'Yeni gelen çalışma arkadaşına ofisin düzenini kısa bir notta anlat: kim neyi nerede, ne zaman yapıyor?',
        olcut: ['En az üç cümlede yer + zaman, bu sırayla.', 'Fiil + nesne hiç ayrılmadı.', 'Bir {very much} ya da {well}, yerinde.'], ornek: 'Welcome! We have a short meeting in the small room every Monday. Deniz makes tea in the kitchen at ten, and she makes it very well. Please put your cup in the machine after lunch. We don’t answer the phone after six. On Fridays we eat cake at Ece’s desk. She likes chocolate very much, so please bring some. You can park your bike behind the building all day.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Kelimeleri karışan bir spiker haber sunuyor. Önce karışık iki cümleyi “spikerden”, sonra senden doğrularını dinleyelim. Haberi sen tamamla.',
        olcut: ['Karışık cümleleri düzelttin.', 'Düzgün hâllerinde sıra: ne + nerede + ne zaman.', 'Haberin bir sonu var.'], ornek: 'Good evening. He wanted to say this: A farmer found a piano in his field on Tuesday. He played it badly, but his cows liked it very much. Then the police took the piano to the town at six o’clock. The cows followed it down the road all evening. The farmer has bought a guitar in the city this week. The cows are waiting at the gate every night. We’ll be back after this song.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tabelalarda {Do not leave bags on seats}, takvimlerde {Meeting in Room 4 at 10}, mesajlarda {See you at the station at five} yazar. Üç örnek bul ya da hatırla. Hangi parça nerede duruyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Yer ile zamanın sırasını gösterdim.', 'Kendi notumu yazdım.'], ornek: 'On a bus I read: Please do not leave bags on seats. The object’s right after the verb. My friend wrote: See you at the station at five. The place is first, then the time. A calendar says: Lunch in the garden on Friday. My own note is: I’ve left your dinner in the oven tonight.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'My dad ___.', secenek: ['plays the piano beautifully', ['plays beautifully the piano', 'Fiil ile nesnesi yapışık: {plays the piano}.'], ['the piano plays beautifully', 'Bu sırayla çalan piyano olur! Nesne fiilin arkasında: {plays the piano}.']], tr: 'Babam piyanoyu çok güzel çalar.', neden: 'Fiil + ne + nasıl: {plays the piano beautifully}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'work', fiil: 'to work / every day', cumle: 'Ece walks ___, even in the snow.', cevap: ['to work every day'], tani: { 'every day to work': 'Önce nereye, sonra ne zaman: {to work every day}.', 'to the work every day': '{go to work} kalıbında {the} yok.', 'work every day': '{walk} yanında yön kelimesi gerekir: {to work}.', 'to work everyday': 'Zaman bildiren hâli iki kelime: {every day}.' }, tr: 'Ece her gün işe yürüyerek gider, karda bile.', neden: 'Nereye + ne zaman: {to work every day}.' },
      { id: 'h3', tur: 'sec', cumle: 'I’m going to bed. I’ll wash ___.', secenek: ['the dishes in the morning', ['in the morning the dishes', 'Fiil ile nesnesi yapışık: {wash the dishes}.'], ['the dishes the morning in', '{in} zamanın önünde durur: {in the morning}.']], tr: 'Ben yatıyorum. Bulaşıkları sabah yıkarım.', neden: 'Fiil + ne + ne zaman: {wash the dishes in the morning}.' },
      { id: 'h4', tur: 'diz', tr: 'Sam kapıyı sessizce açtı.', parca: ['Sam', 'opened', 'the door', 'quietly.'], sahte: ['quiet.', 'the door opened'], neden: 'Fiil + ne + nasıl. Türkçedeki sıranın aynısını taşıma.' },
      { id: 'h5', tur: 'yaz', zaman: 'kalip', kok: 'since', fiil: 'here / since Monday', cumle: 'I’ve been ___. Nobody’s visited me.', cevap: ['here since Monday'], tani: { 'since monday here': 'Önce nerede, sonra ne zamandan beri: {here since Monday}.', 'in here since monday': '{here} tek başına yeter: {here since Monday}.', 'here from monday': '“-den beri” {since}: {here since Monday}.' }, tr: 'Pazartesiden beri buradayım. Beni kimse ziyaret etmedi.', neden: 'Yer + zaman: {here since Monday}.' },
      { id: 'h6', tur: 'diz', tr: 'Dün öğleden sonra pazarda komşumuzla karşılaştık.', parca: ['We', 'met our neighbour', 'at the market', 'yesterday afternoon.'], sahte: ['our neighbour met'], alternatif: ['Yesterday afternoon we met our neighbour at the market.'], neden: 'Kim + fiil + kimi + nerede + ne zaman. Zaman başa da gelebilir.' }
    ],

    uret: [
      function () {
        var o = al(NESNE);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Fiil + ne, sonra ötekiler. Araya kimse girmez.' };
      },
      function () {
        var o = R.sec(YER);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Önce yer, sonra zaman.' };
      },
      function () {
        var o = R.sec(UZUN), z = o[0][3].replace('.', ''), k = z.charAt(0).toUpperCase() + z.slice(1), b = o[0][0];
        return { tur: 'diz', parca: o[0].slice(), sahte: o[1].slice(), alternatif: [k + ' ' + (/^(We|They|She)$/.test(b) ? b.toLowerCase() : b) + ' ' + o[0][1] + ' ' + o[0][2] + '.'], tr: o[2], neden: 'Kim + fiil + ne + nerede + ne zaman. Zaman başa da gelebilir.' };
      }
    ]
  });
})();
