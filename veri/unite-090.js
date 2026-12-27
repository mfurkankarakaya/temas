/* Ünite 90: all, every, whole (everybody, everything, all I want; the whole cake; every day / all day) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma1, neden1, sapma2, neden2, devam, TR] */
  var UC = {
    gunluk: [['He ate the ', 'whole', 'all', '{all} {the} kelimesinden önce gelirdi: {all the cake}. Burada {the whole cake}.', 'every', '{the every} kurulmaz: {the whole cake}.', ' cake on his own.', 'Bütün pastayı tek başına yedi.'], ['', 'Every', 'All', '{All} çoğul ister. Tekil isimle {Every}.', 'Whole', '{whole} için {the} ya da {my} gerekir. “Her”: {Every}.', ' house in this street has a blue door.', 'Bu sokaktaki her evin kapısı mavi.'], ['It rained ', 'all', 'every', '“Bütün gün boyunca”: {all day}. {every day} “her gün” olurdu.', 'whole', '{whole} için {the} gerekir: {the whole day}. Burada {all day}.', ' day yesterday.', 'Dün bütün gün yağmur yağdı.'], ['She reads the same book ', 'every', 'all', '{summer} her yıl gelir: {every summer}. {all summer} “bütün yaz boyunca” olurdu.', 'whole', '“Her yaz”: {every summer}.', ' summer. This is the tenth time!', 'Her yaz aynı kitabı okuyor. Bu onuncu!']],
    kariyer: [['I’ve read the ', 'whole', 'all', '{all} {the} kelimesinden önce gelirdi. Burada {the whole contract}.', 'every', '{the every} kurulmaz: {the whole contract}.', ' contract, even the small print.', 'Sözleşmenin tamamını okudum, küçük yazıları bile.'], ['', 'Every', 'All', '{All} çoğul ister. Tekil isimle {Every}.', 'Whole', '“Her”: {Every}. {whole} için {the} gerekir.', ' worker gets a free lunch.', 'Her çalışana ücretsiz öğle yemeği verilir.'], ['We’ve been in this meeting ', 'all', 'every', '“Bütün sabah boyunca”: {all morning}. {every morning} “her sabah” olurdu.', 'whole', '{whole} için {the} gerekir: {the whole morning}.', ' morning. I need food!', 'Bütün sabah bu toplantıdayız. Bana yemek lazım!'], ['The bus leaves ', 'every', 'all', 'Tekrarlanan bir iş: {every ten minutes}. {all} burada uymaz.', 'whole', 'Aralık söylüyorsun: {every ten minutes}.', ' ten minutes, so don’t run.', 'Otobüs on dakikada bir kalkar, koşma.']]
  };
  /* [cümle, cevap, kök, tani, TR] everybody / everything / everywhere */
  var HER = [['___ is here, so we can start.', ['Everybody', 'Everyone'], 'body', { all: '“Herkes” tek başına {all} olmaz: {Everybody}.', 'all people': '“Herkes”: {Everybody}. {all people} bütün insanlık gibi.', everything: 'Kişilerden söz ediyorsun: {Everybody}.' }, 'Herkes burada, başlayabiliriz.'], ['I’ve lost my bag, and ___ was in it!', ['everything'], 'thing', { all: '“Her şey” tek başına {all} olmaz: {everything}.', everybody: 'Çantada kişi olmaz: {everything}.', 'all things': '“Her şey”: {everything}.' }, 'Çantamı kaybettim ve her şey içindeydi!'], ['We looked ___, even in the oven.', ['everywhere'], 'where', { 'every where': 'Tek kelime: {everywhere}.', 'all places': '“Her yer”: {everywhere}.', everything: 'Bir yer arıyorsunuz: {everywhere}.' }, 'Her yere baktık, fırının içine bile.'], ['Has ___ got a ticket?', ['everybody', 'everyone'], 'body', { all: '“Herkes”: {everybody}, tekil fiille.', 'all people': '“Herkes”: {everybody}.', everything: 'Kişileri soruyorsun: {everybody}.' }, 'Herkesin bileti var mı?'], ['My grandfather can repair ___.', ['everything', 'anything'], 'thing', { all: '“Her şey” tek başına {all} olmaz: {everything}.', 'all things': '“Her şey”: {everything}.' }, 'Dedem her şeyi tamir edebilir.']];
  /* [cümle başı, bütün gün / her gün doğru, sapma, devam, TR, neden] */
  var GUN = [['I’m so tired. I worked ', 'all day', 'every day', ' yesterday.', 'Çok yorgunum. Dün bütün gün çalıştım.', 'Tek bir gün, baştan sona'], ['She swims in the sea ', 'every day', 'all day', ', even in winter.', 'Her gün denizde yüzer, kışın bile.', 'Tekrarlanan bir iş'], ['The baby cried ', 'all night', 'every night', ' last night.', 'Bebek dün bütün gece ağladı.', 'Tek bir gece, baştan sona'], ['We visit my aunt ', 'every weekend', 'all weekend', ', usually on Sunday.', 'Teyzemi her hafta sonu ziyaret ederiz, genelde pazar günü.', 'Tekrarlanan bir iş'], ['It was cold, so we stayed in bed ', 'all morning', 'every morning', ' on Sunday.', 'Soğuktu, pazar günü bütün sabah yataktan çıkmadık.', 'Tek bir sabah, baştan sona']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 90,
    slogan: 'Her dilim mi, bütün pasta mı?',
    kesif: {
      tur: 'sinif',
      giris: 'Pastanın başında üç kişi. Biri dilimleri **tek tek** sayıyor, biri pastayı **tek parça** görüyor. Cümle hangisinin ağzından?',
      soru: 'Tek tek mi, baştan sona mı?',
      etiketler: [['her', 'Tek tek: every'], ['butun', 'Baştan sona: all, whole']],
      maddeler: [
        { f: '___ day I have two coffees.', tr: 'Pazartesi iki, salı iki, çarşamba iki ...', k: 'her', cumle: 'Every day I have two coffees.', ipucu: 'Bir alışkanlık mı, tek bir gün mü?' },
        { f: 'Yesterday it snowed ___ day.', tr: 'Sabahtan geceye hiç durmadı.', k: 'butun', cumle: 'Yesterday it snowed all day.', ipucu: 'Kaç gün var? Ne kadar sürmüş?' },
        { f: 'She read the ___ book in one night.', tr: 'İlk sayfadan son sayfaya, uykusuz.', k: 'butun', cumle: 'She read the whole book in one night.', ipucu: 'Kitabın bir kısmı mı, tamamı mı?' },
        { f: '___ student got a pencil.', tr: 'Ali’ye bir, Ece’ye bir, Deniz’e bir.', k: 'her', cumle: 'Every student got a pencil.', ipucu: 'Kalemler nasıl dağıtılıyor?' },
        { f: 'I’ve been here ___ morning!', tr: 'Dişçinin bekleme odası, üçüncü dergi.', k: 'butun', cumle: 'I’ve been here all morning!', ipucu: 'Bu sabahın ne kadarı geçti?' },
        { f: 'The bus comes ___ hour.', tr: 'Sekizde, dokuzda, onda.', k: 'her', cumle: 'The bus comes every hour.', ipucu: 'Saatleri tek tek sayabilir misin?' }
      ],
      sonuc: '{every} + **tekil**: tek tek, tekrar tekrar ({every day}). {all day, the whole book}: baştan sona, **tek parça**. Aynı {day} kelimesi, bambaşka iki gün.'
    },
    ogren: {
      sezdir: 'Patron soruyor: {Do you work all day?} Sen: {No, I work every day.} İkisi de “gün” diyor ama o sekiz saati soruyor, sen haftanın yedi gününü anlatıyorsun. Türkçede “bütün gün” ile “her gün” zaten ayrıdır. İngilizcede de öyle: {all day, every day}.',
      mantik: [
        '{every} + **tekil** isim ve tekil fiil: {Every room has a view.} “Herkes, her şey, her yer”: {everybody, everything, everywhere}. Bunların yerine tek başına {all} gelmez. {all} ancak arkasında söz varsa olur: {All I want is a chair.} {everybody} tekil çekilir, zamiri {they}: {Everybody’s brought their lunch.}',
        '{whole} tek parça, tam: {the whole cake, my whole life}. {the} ya da {my} ondan önce gelir. {all} ise onlardan önce: {all the cake, all my life}. Sayılmayanlarda {all} kullanılır: {all the water}. Sürede {all day, the whole day}, aralıkta {every ten minutes, every two weeks}.'
      ],
      kurulum: [
        ['Her', 'Every seat is taken.', 'every + tekil'],
        ['Herkes, her şey', 'Everybody laughed. Everything’s ready.', 'every- + tekil fiil'],
        ['Tamamı', 'the whole film / all the film', 'the whole + isim / all the + isim'],
        ['Bütün gün', 'I slept all day.', 'all + day / morning / week'],
        ['Kaçta bir', 'every three days', 'every + sayı + çoğul']
      ],
      kullanim: [
        { ad: 'every + tekil', ac: 'Grubun tamamını tek tek düşünürsün. Bu yüzden isim ve fiil tekil kalır.', gunluk: [['Every cloud looks like a sheep to him.', 'Ona göre her bulut koyuna benziyor.']], kariyer: [['Every customer gets a free coffee.', 'Her müşteriye ücretsiz kahve.']] },
        { ad: 'everybody, everything', ac: 'Türkçede “herkes, her şey”.', gunluk: [['Everybody loves her soup.', 'Çorbasını herkes sever.'], ['Everything in this shop is blue.', 'Bu dükkânda her şey mavi.']], kariyer: [['Is everything OK?', 'Her şey yolunda mı?']] },
        { ad: 'the whole', ac: 'Tek bir şeyin baştan sona tamamı. Tekil isimle gelir, önünde {the} ya da {my} bulunur.', gunluk: [['We watched the whole series in a weekend.', 'Bütün diziyi bir hafta sonunda izledik.']], kariyer: [['The whole team was there.', 'Bütün ekip oradaydı.']] },
        { ad: 'all day, every day', ac: 'Süre ya da tekrar.', gunluk: [['He sleeps all day and sings all night.', 'Bütün gün uyur, bütün gece şarkı söyler.']], kariyer: [['I answer emails every morning.', 'Her sabah e-postalara cevap veririm.']] },
        { ad: 'every + sayı', ac: 'Belli aralıklarla yinelenen iş: “üç günde bir”. Sayı varsa isim çoğul olur.', gunluk: [['I water it every three days.', 'Onu üç günde bir sularım.'], ['He looks at his phone every five minutes.', 'Beş dakikada bir telefonuna bakar.']], kariyer: [['We meet every two weeks.', 'İki haftada bir toplanırız.']] }
      ],
      yazim: [
        ['every day / everyday', 'Her gün: every day, ayrı. Bitişik everyday sıfattır: my everyday shoes.'],
        ['whole', 'w okunmaz: “houl”. hole (delik) ile aynı ses.']
      ],
      tuzaklar: [
        { yanlis: 'All was perfect.', dogru: 'Everything was perfect.', neden: '“Her şey”i {all} ile kısaltmak cazip. Tek başına özne olarak {everything} gelir.' },
        { yanlis: 'Every people laughed.', dogru: 'Everybody laughed.', neden: '{every} tekil ister, {people} çoğul. “Herkes” için hazır kelime {everybody}.' },
        { yanlis: 'I slept every day yesterday.', dogru: 'I slept all day yesterday.', neden: 'Dün tek bir gün. Baştan sonaysa {all day}. {every day} “her gün” demek.' },
        { yanlis: 'He ate whole the cake.', dogru: 'He ate the whole cake.', neden: '“Bütün pastayı”da “bütün” en başta. İngilizcede {the} önce gelir: {the whole}.' },
        { yanlis: 'Everybody are tired.', dogru: 'Everybody is tired.', neden: 'Kalabalık bir kelime ama fiili tekil. Türkçede de “herkes yorgun-lar” demezsin.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'The whole village came to the wedding.', durum: 'Nora fotoğrafları gösteriyor, karede yüzlerce kişi var. Ne dedi?', secenekTr: true,
        secenek: ['Düğüne bütün köy geldi.', ['Düğün köyün meydanındaydı.', 'Yer söylemedi. {The whole village}: köyün tamamı, herkes.'], ['Her köyden biri geldi.', 'O {every village} ile kurulurdu. Burada tek bir köy var, tamamı.']],
        tr: 'Düğüne bütün köy geldi.', neden: '{the whole} + tekil isim: eksiksiz, tamamı.', ipucu: ['{whole}: bir şeyin tamamı.', 'Kaç köyden söz ediyor?'] },
      { id: 'n2', tur: 'sec', durum: 'Kutlama masası hazır, balonlar şişti. Etrafına bakıp gülümsedin.', cumle: 'Great! ___ is ready!',
        secenek: ['Everything', ['All', '“Her şey” tek başına {All} olmaz: {Everything}.'], ['Every', '{Every} arkasında isim ister. “Her şey”: {Everything}.']],
        tr: 'Harika! Her şey hazır!', neden: '“Her şey” tek kelime: {everything}, tekil fiille.', ipucu: ['“Her şey” için hazır bir kelime var.', '{Every} tek başına durabilir mi?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'day', fiil: '? / day', durum: 'Patronun pazartesi sabahı soruyor. Dün sabahtan geceye kadar yataktan çıkmadın.', cumle: 'I stayed in bed ___ yesterday. It was wonderful.', cevap: ['all day', 'the whole day'],
        tani: { 'every day': 'Tek bir gün, baştan sona: {all day}. {every day} “her gün” demek.', 'whole day': '{whole} için {the} gerekir: {the whole day}.', 'all the day': 'Kalıp yalın: {all day}.', 'all days': 'Tek bir gün: {all day}.' },
        tr: 'Dün bütün gün yataktan çıkmadım. Harikaydı.', neden: 'Bir günün tamamı: {all day}.', ipucu: ['Dün kaç gün eder? Ne kadarı yatakta geçti?', '“Bütün gün” mü, “her gün” mü?'] },
      { id: 'n4', tur: 'diz', durum: 'Otel broşürünü okuyorsun, ilk satır iddialı.', tr: 'Her odanın deniz manzarası var.', parca: ['Every', 'room', 'has', 'a sea view.'], sahte: ['rooms', 'have'],
        neden: 'Odaların tamamı ama tek tek düşünülmüş. {every} bu yüzden tekil isim ve tekil fiil ister: {has}.', ipucu: ['{Every} arkasında isim tekil mi, çoğul mu?', 'Fiil de ona uyar.'] },
      { id: 'n5', tur: 'sec', durum: 'Dolap açık, tabak boş, Ali’nin yanağında krema var.', cumle: 'I can’t believe it! You’ve eaten ___!',
        secenek: ['the whole cake', ['whole the cake', '{the} önce gelir: {the whole cake}.'], ['the all cake', '{all} {the} kelimesinden önce gelirdi: {all the cake}. Ya da {the whole cake}.']],
        tr: 'İnanamıyorum! Bütün pastayı yemişsin!', neden: '{the whole cake} ya da {all the cake}: sıraları farklı.', ipucu: ['{the} ile {whole}: hangisi önce?', '“Bütün pasta”: tek parça, tamamı.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'body', fiil: '? + body', durum: 'Otobüs hareket etmek üzere. Rehber başları sayıyor.', cumle: 'Is ___ here? Great, let’s go!', cevap: ['everybody', 'everyone'],
        tani: { all: '“Herkes” tek başına {all} olmaz: {everybody}.', 'every people': '{every} tekil ister. “Herkes”: {everybody}.', 'every body': 'Tek kelime: {everybody}.', 'all people': 'O bütün insanlık olurdu! {everybody}.', anybody: 'Biri var mı değil, herkes tamam mı: {everybody}.' },
        tr: 'Herkes burada mı? Harika, gidelim!', neden: '“Herkes”: {everybody} ya da {everyone}, tekil fiille ({Is}).', ipucu: ['Fiil tekil: {Is}. “Herkes” tek kelime.', '{every} + kişi anlamına gelen parça.'] },
      { id: 'n7', tur: 'sec', durum: 'Doktor ilaç kutusunu uzattı, saatini gösterdi.', cumle: 'Take one ___ six hours.',
        secenek: ['every', ['all', 'Tekrarlanan bir aralık: {every six hours}.'], ['each of', 'Aralık söylerken {every} + sayı: {every six hours}.']],
        tr: 'Altı saatte bir tane alın.', neden: '“... -de bir”: {every} + sayı + çoğul isim.', ipucu: ['Altı saat boyunca mı, altı saatte bir mi?', 'Tekrar eden bir iş.'] },
      { id: 'n8', tur: 'diz', durum: 'Kerem balkonda, elinde tek bir çay bardağı, denize bakıyor.', tr: 'Tek istediğim biraz sessizlik.', parca: ['All', 'I want', 'is', 'some silence.'], sahte: ['Every', 'are'],
        neden: '{All I want is ...}: “tek istediğim”. {all} burada arkasındaki sözle yaşar.', ipucu: ['“Tek istediğim”: cümle hangi kısa kelimeyle başlar?', 'Fiil tekil: {is}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'everybody / be', durum: 'Komşu düğüne geç kalmış, kapıda nefes nefese.', diyalog: [['Komşu', 'Am I too late?'], ['Ece', 'No! ___ still dancing. Come in!']], cevap: ['Everybody’s', 'Everyone’s', 'Everyone is'],
        tani: { 'everybody are': '{everybody} tekil çekilir: {Everybody’s}.', 'everyone are': '{everyone} tekil çekilir: {Everyone’s}.', 'all are': '“Herkes”: {Everybody’s}.', everybody: 'Fiil eksik: {Everybody’s}.' },
        tr: 'Yok canım! Herkes hâlâ dans ediyor. Gel!', neden: '{everybody} bir kalabalık ama fiili tekil: {is}.', ipucu: ['“Herkes” + {be}: tekil mi, çoğul mu?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu piyano çalan çocuktan söz ediyor.', diyalog: [['Ali', 'She practises every evening.'], ['Mina', 'She practises all evening.']],
        secenek: ['Ali ne sıklıkta, Mina ne kadar uzun çaldığını söylüyor.', ['Mina ne sıklıkta, Ali ne kadar uzun çaldığını söylüyor.', '{every evening}: her akşam, sıklık. Bunu söyleyen Ali.'], ['İkisi de kızın piyanoyu bıraktığını söylüyor.', '{practises}: çalışmaya devam ediyor.']],
        tr: 'Ali: Her akşam çalışıyor. Mina: Bütün akşam çalışıyor.', neden: '{every} kaç kez, {all} ne kadar süre sorusunu cevaplar.', ipucu: ['Biri takvime, biri saate bakıyor.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'week', fiil: '? / two / week', durum: 'Berber koltuğundasın, ayna kocaman. Saçın çok çabuk uzuyor.', diyalog: [['Berber', 'How often do you get your hair cut?'], ['Sen', '___, or I look like a sheep.']], cevap: ['Every two weeks'],
        tani: { 'every two week': 'Sayı {two}, isim çoğul: {Every two weeks}.', 'all two weeks': 'Tekrarlanan bir aralık: {Every two weeks}.', 'in two weeks': 'O “iki hafta sonra” demek: {Every two weeks}.', 'two weeks': '“-de bir” için {Every}: {Every two weeks}.', 'every second week': 'Olur! Burada {two} isteniyor: {Every two weeks}.' },
        tr: 'İki haftada bir, yoksa koyuna benziyorum.', neden: '“İki haftada bir”: {every two weeks}.', ipucu: ['“-de bir” için {every}, arkasında sayı ve çoğul isim.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora hafta sonunu soruyor: bütün gün ne yaptın, herkes neredeydi, her hafta sonu böyle mi geçer?', diyalog: [['Nora', 'What was your weekend like?'], ['Sen', '...']],
        olcut: ['{all day / the whole ...} bir süre için.', '{every ...} bir alışkanlık için.', '{everybody} ya da {everything}, tekil fiille.'], ornek: 'I cleaned the whole house on Saturday. It took all day! Everybody was at the beach except me and the cat. I usually visit my grandmother every Sunday, but this time she visited me. She looked in every cupboard. “Everything’s in the wrong place,” she said. She’s been here the whole week, and now I can’t find anything!' },
      { id: 'o5', tur: 'sec', durum: 'Sınav salonu. Gözetmen kapıda, saatine bakıyor.', diyalog: [['Deniz', 'Can I leave now?'], ['Gözetmen', 'Have you answered ___ question?']],
        secenek: ['every', ['all', '{all} çoğul ister: {all the questions}. Tekil isimle {every}.'], ['whole', '“Her soruyu”: {every question}. {whole} tek bir şeyin tamamıdır.']],
        tr: 'Her soruyu cevapladın mı?', neden: '{every} + tekil isim: tek tek hepsi.', ipucu: ['{question} tekil. Hangi kelime tekil ister?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'life', fiil: 'my / whole / life', durum: 'Emekli balıkçı ağını onarıyor, parmakları denizi ezbere biliyor.', diyalog: [['Sam', 'How long have you lived here?'], ['Balıkçı', '___. And I still can’t swim.']], cevap: ['My whole life', 'All my life'],
        tani: { 'whole my life': '{my} önce gelir: {My whole life}.', 'my all life': '{all} en başta durur: {All my life}. Ya da {My whole life}.', 'the whole my life': '{the} ile {my} yan yana durmaz: {My whole life}.', 'every my life': 'Tek bir ömür, tamamı: {My whole life}.' },
        tr: 'Bütün hayatım boyunca. Hâlâ yüzme bilmem.', neden: '{my whole life} ya da {all my life}: sıraları farklı.', ipucu: ['{the whole cake} gibi, ama {the} yerine {my}.'] },
      { id: 'o7', tur: 'diz', durum: 'Taşınma günü. Mina boş odanın ortasında, elinde süpürge.', tr: 'Her yere baktım ama kedi yok.', parca: ['I’ve looked', 'everywhere,', 'but', 'the cat’s', 'gone.'], sahte: ['everything,', 'all,'],
        neden: '“Her yer” tek kelime: {everywhere}. {at} ya da {to} gerekmez.', ipucu: ['“Her yer”: {every} + yer anlamındaki parça.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir krallıkta her şey sarı olmak zorunda. Kral her sabah ne yapar, bütün halk ne giyer, bir gün biri ne getirir?',
        olcut: ['{every} + tekil en az üç kez.', '{everybody / everything} tekil fiille.', '{the whole} ve {all day / all night}.'], ornek: 'In King Lemon’s country everything was yellow. Every house was yellow, and every dog had a yellow coat. Everybody was happy, or everybody said so. The king checked the streets every morning. One day a little girl arrived with a blue balloon. The whole town stopped. The king looked at it all day and all night. He had never seen anything so beautiful. In the morning he painted his whole castle blue. Now everybody has to buy new socks.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Alışkanlıklarını anlat: her gün, haftada bir, üç günde bir ne yaparsın? Hiç bütün gün tek bir şey yaptın mı?', kariyer: 'İşinin ritmini anlat: her sabah, iki haftada bir, her ay ne yaparsın? Hiç bütün gün tek bir şey yaptın mı?',
        olcut: ['{every} + zaman ve {every} + sayı + çoğul.', 'Bir süre: {all day, the whole morning}.', '{everybody / everything} ya da {All I want ...}.'], ornek: 'I check my messages every morning before breakfast. We have a team lunch every two weeks, and everybody brings something. Every month I write a report that nobody reads. Last Friday I spent the whole day on one table with numbers. I didn’t move, and I didn’t even eat. In the evening everything was finished, and I felt great. All I wanted was a long walk and a very big pizza.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir çalar saat dert yanıyor: her sabah aynı şey! Herkes ondan nefret ediyor. Bir sabah çalmamaya karar veriyor. Ne oluyor?',
        olcut: ['{every morning} ve {all morning} ayrı anlamlarda.', '{everybody} tekil fiille.', 'Bir {the whole}.'], ornek: 'Every morning I sing, and every morning somebody hits me. Everybody hates me, but everybody needs me. Yesterday I’d had enough. I said nothing at seven o’clock. The whole family slept all morning. The father missed his train, the children missed school, and the cat missed breakfast. At noon everybody was smiling. “Best day of my whole life!” said the father. Now I don’t know what to do. All I ever wanted was a thank-you.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Kafelerde {All day breakfast}, reklamlarda {every day}, şarkılarda {everybody} geçer. Üç örnek bul ya da hatırla. Sıklık mı, süre mi, tamamı mı?',
        olcut: ['Gerçek örnekler yakaladım.', '{every} ile {all / whole} farkını söyledim.', 'Kendi reklamımı yazdım.'], ornek: 'A cafe sign says: All-day breakfast. You can have it from morning to night. On a box of tea I read: Good for you every day. That’s how often. In a film a man says: I’ve waited my whole life for this. My advert: One biscuit makes your whole day better. Everybody needs a biscuit!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Everybody ___ to be happy.', secenek: ['wants', ['want', '{Everybody} tekil çekilir: {wants}.'], ['are wanting', '{Everybody} tekil, {want} de bir durum fiili: {wants}.']], tr: 'Herkes mutlu olmak ister.', neden: '{everybody, everything, everyone}: hepsi tekil fiil alır.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'whole', fiil: 'the / ? / film', cumle: 'I didn’t understand ___! Not one minute of it!', cevap: ['the whole film'], tani: { 'whole the film': '{the} önce gelir: {the whole film}.', 'the all film': 'Ya {the whole film} ya {all the film}.', 'whole film': 'Belli bir film: {the whole film}.', 'every film': 'Tek bir film, tamamı: {the whole film}.' }, tr: 'Filmin tamamını anlamadım! Bir dakikasını bile!', neden: '{the whole} + tekil isim: baştan sona.' },
      { id: 'h3', tur: 'sec', cumle: 'We go camping ___ summer, always to the same lake.', secenek: ['every', ['all', '{always} ve “her yaz”: {every summer}. {all summer} bütün yaz boyunca olurdu.'], ['whole', '{whole} için {the} gerekir, üstelik burada tekrar var: {every summer}.']], tr: 'Her yaz kampa gideriz, hep aynı göle.', neden: 'Tekrarlanan bir iş: {every} + tekil zaman.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'thing', fiil: '? + thing', cumle: 'Don’t worry about dinner. I’ve done ___.', cevap: ['everything'], tani: { all: '“Her şey” tek başına {all} olmaz: {everything}.', 'every thing': 'Tek kelime: {everything}.', 'all things': '“Her şey”: {everything}.', 'all the things': '“Her şey” kısaca {everything}.' }, tr: 'Yemeği dert etme. Her şeyi hallettim.', neden: '“Her şey”: {everything}.' },
      { id: 'h5', tur: 'sec', cumle: 'She drank ___ water in the bottle.', secenek: ['all the', ['the whole', 'Sayılmayan isimle {whole} gelmez: {all the water}.'], ['every', '{every} sayılan tekil isim ister: {all the water}.']], tr: 'Şişedeki suyun hepsini içti.', neden: 'Sayılmayanlarda “bütün”: {all the}.' },
      { id: 'h6', tur: 'diz', tr: 'Herkes şemsiyesini getirmiş.', parca: ['Everybody', 'has brought', 'their', 'umbrella.'], sahte: ['have brought', 'they'], neden: '{everybody} tekil fiil alır, zamiri {their} olur.' }
    ],

    uret: [
      function () {
        var o = al(UC);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{every}: tek tek ya da tekrar. {all, whole}: baştan sona.' };
      },
      function () {
        var o = R.sec(HER);
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: '? + ' + o[2], tani: o[3], cumle: o[0], cevap: o[1], tr: o[4], neden: '“Herkes, her şey, her yer”: {everybody, everything, everywhere}.' };
      },
      function () {
        var o = R.sec(GUN);
        return { tur: 'sec', cumle: o[0] + '___' + o[3], secenek: [o[1], [o[2], o[5] + ': {' + o[1] + '}.'], [o[1].replace(/^(all|every)/, 'whole'), '{whole} için {the} gerekir, üstelik ' + (/^all/.test(o[1]) ? '{' + o[1] + '} daha kısa.' : 'burada tekrar var: {' + o[1] + '}.')]], tr: o[4], neden: o[5] + ': {' + o[1] + '}.' };
      }
    ]
  });
})();
