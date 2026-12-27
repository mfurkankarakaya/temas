/* Ünite 143: öbek fiiller: up 1 (catch up, keep up, set up, turn up, take up) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] fiili seç */
  var G1 = {
    gunluk: [['Nobody ___ up to my picnic except the ants.', 'turned', 'took', '{take up} hobiye başlamak. Gelmek: {turn up}.', 'brought', '{bring up} büyütmek. Gelmek: {turn up}.', 'Pikniğime karıncalardan başka gelen olmadı.'], ['Dad’s ___ up the violin. Please send help!', 'taken', 'caught', '{catch up} yetişmek. Uğraşa başlamak: {take up}.', 'grown', '{grow up} büyümek. Uğraşa başlamak: {take up}.', 'Babam kemana başladı. Lütfen yardım gönderin!'], ['You start walking, and I’ll ___ up with you.', 'catch', 'set', '{set up} kurmak. Arkadan yetişmek: {catch up}.', 'grow', '{grow up} büyümek. Arkadan yetişmek: {catch up}.', 'Sen yürümeye başla, ben sana yetişirim.'], ['I ___ up in a house without a TV.', 'grew', 'brought', '{bring up} nesne ister. Kendin büyümek: {grow up}.', 'set', '{set up} kurmak. Büyümek: {grow up}.', 'Televizyonsuz bir evde büyüdüm.']],
    kariyer: [['They ___ up the company with 500 lira.', 'set', 'turned', '{turn up} çıkagelmek. Kurmak: {set up}.', 'caught', '{catch up} yetişmek. Kurmak: {set up}.', 'Şirketi 500 lirayla kurdular.'], ['Technology changes fast. It’s hard to ___ up.', 'keep', 'set', '{set up} kurmak. Ayak uydurmak: {keep up}.', 'turn', '{turn up} çıkagelmek. Ayak uydurmak: {keep up}.', 'Teknoloji hızlı değişiyor. Ayak uydurmak zor.'], ['Only half of the class ___ up for the exam.', 'turned', 'brought', '{bring up} büyütmek ya da konu açmak. Gelmek: {turn up}.', 'set', '{set up} kurmak. Gelmek: {turn up}.', 'Sınava sınıfın yalnızca yarısı geldi.'], ['This printer ___ up too much space.', 'takes', 'makes', '{make up} oluşturmak, uydurmak. Yer kaplamak: {take up}.', 'sets', '{set up} kurmak. Yer kaplamak: {take up}.', 'Bu yazıcı çok yer kaplıyor.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] üçlü takım */
  var G2 = [['Wait for me! I can’t ___ you.', 'keep / up / ?', ['keep up with'], 'keep up to', 'Üçlü takım {with} ile: {keep up with}.', 'Beni bekle! Sana ayak uyduramıyorum.'], ['A little girl ___ me and said, “Nice hat.”', 'came / up / ?', ['came up to'], 'came up at', 'Yanına kadar: {come up to}.', 'Küçük bir kız yanıma gelip “Güzel şapka” dedi.'], ['The police finally ___ him in Bolu.', 'caught / up / ?', ['caught up with'], 'caught up to him', 'Yetişmek {with} ile: {caught up with}.', 'Polis ona sonunda Bolu’da yetişti.'], ['The band is ___ four sisters.', 'made / up / ?', ['made up of'], 'made up from', 'Oluşmak: {be made up of}.', 'Grup dört kız kardeşten oluşuyor.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] yakın ikizler */
  var G3 = [['He’s far behind the others. He’ll never ___ now.', 'catch up', 'keep up', '{keep up} yan yanayken. Uzakta, geride: {catch up}.', 'take up', '{take up} uğraşa başlamak. Farkı kapatmak: {catch up}.', 'Ötekilerin çok gerisinde. Artık yetişemez.'], ['My grandparents ___ me after the war.', 'brought up', 'grew up', '{grow up} nesne almaz. Birini büyütmek: {bring up}.', 'set up', '{set up} kurmak. Birini büyütmek: {bring up}.', 'Savaştan sonra beni ninemle dedem büyüttü.'], ['I ___ sugar in January, and I miss it every day.', 'gave up', 'took up', '{take up} başlamak. Özlediğine göre bıraktı: {give up}.', 'turned up', '{turn up} çıkagelmek. Bırakmak: {give up}.', 'Ocakta şekeri bıraktım, her gün özlüyorum.'], ['She wants to ___ swimming to get fit.', 'take up', 'turn up', '{turn up} çıkagelmek. Spora başlamak: {take up}.', 'bring up', '{bring up} büyütmek. Spora başlamak: {take up}.', 'Forma girmek için yüzmeye başlamak istiyor.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 143,
    slogan: 'Yetiş, ayak uydur, çıkagel',
    kesif: {
      tur: 'tahmin',
      giris: '{up} her zaman yukarı değil. Bazen **yanına varmak**, bazen **ortaya çıkmak**, bazen **başlamak**. Sahneyi oku, cümleyi seç.',
      belirtiler: [
        { tr: 'Ece on adım önde. Koşuyorsun, aradaki fark kapanıyor.', secenek: ['I’m catching up with her.', 'I’m keeping up with her.'], not: 'Arkadan gelip yetişmek: catch up with.', ipucu: 'Yan yana mısınız, arkadan mı geliyorsun?' },
        { tr: 'İkiniz aynı hızda koşuyorsunuz. Dilin dışarıda ama yanındasın.', secenek: ['I’m just keeping up with her.', 'I’m just catching up with her.'], not: 'Aynı hızda kalmak, ayak uydurmak: keep up with.', ipucu: 'Artık arkada değilsin, geri kalmamaya çalışıyorsun.' },
        { tr: 'Parti dokuzda bitti. On birde kapı çaldı, elinde pastayla Sam.', secenek: ['Sam turned up at eleven!', 'Sam took up at eleven!'], not: 'Çıkıp gelmek: turn up, show up.', ipucu: 'Sam bir hobiye mi başladı, kapıda mı belirdi?' },
        { tr: 'Dede yetmiş yaşında ve evde bir ney sesi var.', secenek: ['He’s taken up the ney.', 'He’s given up the ney.'], not: 'Yeni bir uğraşa başlamak: take up.', ipucu: 'Ses yeni başladı, bitmedi.' }
      ],
      sonuc: '{catch up (with)}: yetişmek. {keep up (with)}: ayak uydurmak. {turn up, show up}: çıkagelmek. {take up}: hobiye başlamak, yer kaplamak. {set up}: kurmak. {bring up}: büyütmek. {make up}: oluşturmak.'
    },
    ogren: {
      sezdir: 'Biri uzaktan sana doğru yürüyor: {He came up to me}. Yaklaştıkça büyüyor, yükseliyor gibi. {up} burada “yanına kadar” demek. Aynı resimden {catch up} doğdu: arkadan gelip yanına varmak. Şirket kurarken, hobiye başlarken de bir şey ayağa kalkar: {set up, take up}.',
      mantik: [
        'Ayırt eden soru: **Biri mi yaklaşıyor, bir şey mi ayağa kalkıyor?** Yaklaşan sana doğru büyür: {come up to, catch up}. Ayağa kalkan başlar: şirket {set up}, hobi {take up}. {give up} bu resme uymaz; onu tek kelime gibi öğren.',
        'Yanına varmak: {come / go / walk up to somebody}. {catch up with somebody}: arkadan yetişmek. {keep up with somebody}: geri kalmamak. {turn up / show up}: beklenmedik anda ya da geç gelmek. Üçlü takımlar ayrılmaz: {catch up with him}.',
        'Başlamak, kurmak: {set up a company}, {take up yoga} (hobiye başlamak), {give up smoking} (bırakmak). {bring somebody up}: büyütmek ({I was brought up in Kars}), kendiliğinden büyümek {grow up}. {take up space}: yer kaplamak. {be made up of}: -den oluşmak.'
      ],
      kurulum: [
        ['Yetişmek', 'catch up with the others', 'catch up with'],
        ['Ayak uydurmak', 'keep up with the class', 'keep up with'],
        ['Yanına gelmek', 'A man came up to me.', 'come / go up to'],
        ['Başlamak, kurmak', 'take up chess, set up a shop', 'take up, set up'],
        ['Büyütmek', 'She was brought up in Rize.', 'bring up, edilgende brought up']
      ],
      kullanim: [
        { ad: 'Yetişmek', ac: 'Arkadasın, farkı kapatıyorsun: {catch up}.', gunluk: [['Go on, I’ll catch up with you.', 'Sen devam et, sana yetişirim.']], kariyer: [['I’ve got a lot of emails to catch up on.', 'Yetişmem gereken bir sürü e-posta var.']] },
        { ad: 'Ayak uydurmak', ac: 'Yanındasın, geri kalmıyorsun: {keep up}.', gunluk: [['I can’t keep up with the news.', 'Haberlere yetişemiyorum.']], kariyer: [['We can’t keep up with the orders.', 'Siparişlere yetişemiyoruz.']] },
        { ad: 'Çıkagelmek', ac: '{turn up, show up}: geldi ya da gelmedi.', gunluk: [['He turned up without a present.', 'Hediyesiz çıkageldi.']], kariyer: [['Only three people turned up for the course.', 'Kursa yalnızca üç kişi geldi.']] },
        { ad: 'Başlamak ve kurmak', ac: '{take up} uğraş, {set up} iş.', gunluk: [['My mum’s taken up boxing.', 'Annem boksa başladı.']], kariyer: [['They set up the company in a garage.', 'Şirketi bir garajda kurdular.']] },
        { ad: 'Büyümek ve büyütmek', ac: '{grow up} kendin, {bring up} başkasını.', gunluk: [['I grew up in a small village.', 'Küçük bir köyde büyüdüm.']], kariyer: [['She brought up three children alone.', 'Üç çocuğu tek başına büyüttü.']] }
      ],
      yazim: [
        ['catch up / keep up', 'Kişi ya da şey gelirse with: catch up with me, keep up with the class.'],
        ['set up / setup', 'Fiil ayrı: set up a studio. İsim bitişik: my studio setup.']
      ],
      tuzaklar: [
        { yanlis: 'Wait! I can’t catch you.', dogru: 'Wait! I can’t keep up with you.', neden: 'Beraber yürürken geri kalıyorsan ayak uydurmak: {keep up with}. {catch} yakalamak, tutmak.' },
        { yanlis: 'I grew up two cats.', dogru: 'I brought up two cats.', neden: '{grow up} kendin büyümek, nesne almaz. Büyütmek, yetiştirmek {bring up}.' },
        { yanlis: 'A stranger came near to me and asked the time.', dogru: 'A stranger came up to me and asked the time.', neden: '“Yanıma geldi” için doğal kalıp {came up to me}: yanına kadar.' },
        { yanlis: 'I started to the guitar last year.', dogru: 'I took up the guitar last year.', neden: 'Bir uğraşa başlamak {take up}. {start} da olur ama {to} olmadan: {started the guitar}.' },
        { yanlis: 'The team is made up from five people.', dogru: 'The team is made up of five people.', neden: '“-den oluşmak” {from} çağırır. Kalıp {be made up of}, {consist of} gibi.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Yürüyüş grubu tepeyi aştı. Sam eğildi, ayakkabısını bağlıyor. Ne dedi?', dinle: 'Go on without me. I’ll catch up with you.',
        secenek: ['Sonra onlara yetişecek.', ['Onları yakalayıp durduracak.', 'Yakalamak {catch}. {catch up with}: arkadan gelip yetişmek.'], ['Onlarla gelmekten vazgeçti.', 'Vazgeçmek {give up}. Sam yalnızca bağcığını bağlıyor.']],
        tr: 'Siz devam edin. Size yetişirim.', neden: '{catch up with}: aradaki farkı kapatıp yanına varmak.', ipucu: ['Sam şu an nerede, birazdan nerede olacak?', '{with you}: yanınıza kadar.'] },
      { id: 'n2', tur: 'sec', durum: 'Müzik kursu. Öğretmen çok hızlı anlatıyor, Mina’nın kalemi duman çıkarıyor.', cumle: 'I can’t keep ___ with this teacher!',
        secenek: ['up', ['off', '{keep off} uzak durmak. Ayak uydurmak: {keep up with}.'], ['down', '{keep down} düşük tutmak. Ayak uydurmak: {keep up with}.']],
        tr: 'Bu öğretmene ayak uyduramıyorum!', neden: '{keep up with}: aynı hızda kalmak, geri kalmamak.', ipucu: ['Öğretmen önde gidiyor, Mina yanında kalmak istiyor.', 'Üçlü takımın ortası.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'turn', fiil: 'turned / up', durum: 'Düğün bitmek üzere. Sandalyeler toplanıyor, kapıda terli bir adam var.', cumle: 'The singer has finally ___! He got lost.', cevap: ['turned up'],
        tani: { 'turned on': '{turn on} açmak, çalıştırmak. Çıkagelmek: {turn up}.', 'turn up': '{has} + üçüncü biçim: {turned up}.', 'turned out': '{turn out} öyle çıkmak. Çıkagelmek: {turn up}.', 'turned back': 'Çıkagelmek: {turn up}.' },
        tr: 'Şarkıcı sonunda çıkageldi! Kaybolmuş.', neden: '{turn up}: gelmek, ortaya çıkmak, çoğu zaman geç ya da beklenmedik.', ipucu: ['{show up} ile aynı anlam.', '{has} üçüncü biçim ister.'] },
      { id: 'n4', tur: 'diz', durum: 'Şehir meydanı. Nora’nın elinde bir çiçek, yüzünde şaşkınlık var.', tr: 'Bir palyaço yanıma geldi ve bana bunu verdi.', parca: ['A clown', 'came up', 'to me', 'and gave me this.'], sahte: ['at me', 'came on'],
        neden: '{come up to somebody}: yanına kadar gelmek.', ipucu: ['{up} yaklaşmayı gösteriyor, {to} varış noktasını.', 'İki eylem {and} ile bağlı.'] },
      { id: 'n5', tur: 'sec', durum: 'Dede emekli oldu. Salonda bir tuval, halıda mavi lekeler var.', cumle: 'He’s taken ___ painting. The dog’s blue now.',
        secenek: ['up', ['off', '{take off} çıkarmak. Yeni uğraşa başlamak: {take up}.'], ['in', '{take in} kandırmak. Yeni uğraşa başlamak: {take up}.']],
        tr: 'Resme başladı. Köpek artık mavi.', neden: '{take up} + uğraş: hobiye başlamak. Bırakmak {give up}.', ipucu: ['Yeni bir şey hayatında ayağa kalktı.', 'Ardından {-ing} de gelebilir.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'set', fiil: 'set / up', durum: 'Ece ile Kerem mutfak masasında, önlerinde bir iş planı, bir tava.', cumle: 'They’re going to ___ a pancake shop.', cevap: ['set up'],
        tani: { 'set off': '{set off} yola çıkmak. Kurmak: {set up}.', 'set': 'Kurmak: {set up}.', 'setting up': '{going to} + yalın fiil: {set up}.', 'set on': 'Kurmak: {set up}.' },
        tr: 'Bir pankek dükkânı kuracaklar.', neden: 'Ortada henüz dükkân yok, onu ayağa kaldıracaklar. Yeni bir iş ya da düzen kurmak {set up} ister.', ipucu: ['Yoktan bir şey ayağa kaldırıyorlar.', '{set off} ile yola çıkılır, bununla dükkân açılır.'] },
      { id: 'n7', tur: 'sec', durum: 'Küçük bir daire. Kapıyı açınca hemen piyanoya çarpıyorsun.', cumle: 'This piano takes ___ the whole room!',
        secenek: ['up', ['out', '{take out} dışarı çıkarmak. Yer kaplamak: {take up}.'], ['on', '{take on} üstlenmek. Yer kaplamak: {take up}.']],
        tr: 'Bu piyano bütün odayı kaplıyor!', neden: 'Piyano odanın yerini alıyor, geriye boşluk bırakmıyor. Yer ya da zaman kaplamak {take up} ile söylenir.', ipucu: ['Odanın tamamı dolu.', 'Hobiye başlarken de aynı ikili.'] },
      { id: 'n8', tur: 'diz', durum: 'Mina çocukluk fotoğraflarını açtı. Hepsinde çay bahçeleri var.', tr: 'Beni Rize’de ninem büyüttü.', parca: ['I was', 'brought up', 'in Rize', 'by my grandmother.'], sahte: ['grown up', 'grew up'], alternatif: ['I was brought up by my grandmother in Rize.'],
        neden: '{bring up} büyütmek; edilgende {was brought up}. {grow up} nesne almaz.', ipucu: ['Onu büyüten biri var: edilgen.', '{was} üçüncü biçim ister.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'catch', fiil: 'catch / up', durum: 'Ali üç hafta hastaydı. Defterler masada bir kule olmuş.', diyalog: [['Öğretmen', 'Welcome back! You’ve missed a lot.'], ['Ali', 'Don’t worry, I’ll ___ with the class by Friday.']], cevap: ['catch up'],
        tani: { 'keep up': 'Geride, farkı kapatacak: {catch up}. {keep up} zaten yanındayken.', 'catch': 'Yetişmek: {catch up}.', 'catching up': '{I’ll} + yalın fiil: {catch up}.', 'catch on': '{catch on} tutulmak, yayılmak. Yetişmek: {catch up}.' },
        tr: 'Merak etmeyin, cumaya kadar sınıfa yetişirim.', neden: '{catch up with}: geriden gelip farkı kapatmak.', ipucu: ['Üç hafta geride. Farkı kapatacak.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Bisiklet yarışı. İki spiker aynı yarışçıya bakıyor.', diyalog: [['Deniz', 'She’s catching up with the leader!'], ['Ali', 'She’s keeping up with the leader!']],
        secenek: ['Deniz arkadan yaklaştığını, Ali yan yana gittiğini söylüyor.', ['Ali arkadan yaklaştığını, Deniz yan yana gittiğini söylüyor.', '{catch up}: fark kapanıyor. Bunu söyleyen Deniz.'], ['İkisi de yarışçının geride kaldığını söylüyor.', 'İki cümle de iyi haber: biri yaklaşıyor, biri kopmuyor.']],
        tr: 'Deniz: Lidere yetişiyor! Ali: Liderle başa baş gidiyor!', neden: '{catch up}: farkı kapat. {keep up}: farkı açtırma.', ipucu: ['Hangisinde arada mesafe var?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'show', fiil: 'showed / up', durum: 'Nora’nın köpeği plajda kayboldu, akşam lokantanın mutfağında bulundu.', diyalog: [['Kerem', 'Any news of the dog?'], ['Nora', 'Yes! He ___ in a restaurant. He’s eaten four fish.']], cevap: ['showed up'],
        tani: { 'showed off': '{show off} hava atmak. Ortaya çıkmak: {show up}.', 'shows up': 'Olay geçmişte: {showed up}.', 'showed': 'Ortaya çıkmak: {show up}.', 'shown up': '{have} yok, geçmiş biçim: {showed up}.' },
        tr: 'Evet! Bir lokantada ortaya çıktı. Dört balık yemiş.', neden: '{show up} = {turn up}: ortaya çıkmak, gelmek.', ipucu: ['Kayıp olan bulundu: geçmiş biçim + küçük kelime.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora on yıldır görmediğin bir arkadaşınla karşılaşmanı soruyor. Yanına nasıl geldi, neye başlamış, ne kurmuş?', diyalog: [['Nora', 'So who was he?'], ['Sen', '...']], 
        olcut: ['{come up to} ya da {turn up, show up}.', '{take up} ya da {set up, give up}.', '{catch up, keep up, grow up} ya da {bring up}.'], ornek: 'A man came up to me at the bus stop. We grew up in the same street! He’d given up his job at the bank and set up a school for clowns. He’s taken up the trumpet, too. He talked so fast that I couldn’t keep up. We had coffee and caught up on ten years. Then his students turned up. One of them took my watch. I got it back in a boiled egg.' },
      { id: 'o5', tur: 'sec', durum: 'İnsan kaynakları. Ece yeni ekibi anlatıyor, duvarda beş fotoğraf var.', diyalog: [['Sam', 'Who’s in the team?'], ['Ece', 'It’s made ___ of two cooks, two drivers and a parrot.']],
        secenek: ['up', ['in', '{made in} bir şeyin yapıldığı yer için. Oluşmak: {be made up of}.'], ['for', 'Kalıp {be made up of}: -den oluşmak.']],
        tr: 'İki aşçı, iki şoför ve bir papağandan oluşuyor.', neden: '{be made up of} = {consist of}: parçaları saymak.', ipucu: ['Parçalar bir araya gelip ekibi kuruyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'give', fiil: 'gave / it / up', durum: 'Doktor bardaki adamın öksürüğünü dinliyor. Adam elini kaldırdı.', diyalog: [['Doktor', 'Do you smoke?'], ['Adam', 'No, I ___ last year. This is the soup.']], cevap: ['gave it up'],
        tani: { 'gave up it': 'Zamir ortaya girer: {gave it up}.', 'give it up': '{last year}: {gave it up}.', 'gave it off': 'Bırakmak: {give up}.', 'gave it back': '{give back} geri vermek. Bırakmak: {give up}.' },
        tr: 'Hayır, geçen yıl bıraktım. Bu çorbadan.', neden: '{give up}: bir alışkanlığı bırakmak. {it} ortada.', ipucu: ['{take up} ifadesinin tersi. Zamirin yerini hatırla.'] },
      { id: 'o7', tur: 'diz', durum: 'Kerem yeni işinin ilk günü. Kravat, dosya, bir de büyük bir gülüş.', tr: 'Partiye yarım saat geç geldiler.', parca: ['They', 'turned up', 'half an hour', 'late.'], sahte: ['turned off', 'lately'],
        neden: '“Çıkageldiler”: Beklenen kişi sonunda göründü. {turn up} varışı anlatır, {late} gecikmeyi ekler.', ipucu: ['Geldiler: ikili fiil. {lately} “son zamanlarda” demek.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir kaplumbağa ile bir tavşan yıllar sonra yeniden yarışıyor. Bu kez ikisi de değişmiş. Anlat.', 
        olcut: ['{catch up with} ve {keep up with}.', '{turn up} ya da {show up, come up to}.', '{take up, set up, give up, bring up, grow up} arasından iki tane.'], ornek: 'The hare had given up running. He’d set up a pizza shop. The tortoise had taken up yoga. One day she came up to him and said, “Let’s race again.” Hundreds of animals turned up. The hare ran fast for a minute and then sat down. The tortoise caught up with him. “I can’t keep up with you,” he said. She stopped. “I was brought up to help people,” she said. They walked together to the end. The pizza was cold, but nobody complained.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına nerede, kim tarafından büyütüldüğünü ve hangi hobiye başladığını anlat.', kariyer: 'Küçük bir işletmenin hikâyesini yaz: kim kurdu, kaç kişiden oluşuyor, neye yetişemiyorlar?', 
        olcut: ['{set up} ya da {take up}.', '{keep up with} ya da {catch up with}.', '{grow up, bring up, be made up of} ya da {turn up}.'], ornek: 'Two sisters set up our bakery in 1998. They grew up above their father’s shop. The team’s made up of nine people and a very old oven. On our first day only one customer turned up. She was their aunt. Now we can’t keep up with the orders! Last year we took up online sales. I’m still catching up on the emails. Please come up to the counter and say hello.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'İki gölge konuşuyor: biri çok hızlı yürüyen bir kadına, öbürü çok geç gelen bir adama ait.', 
        olcut: ['{keep up with} ya da {catch up with}.', '{turn up} ya da {show up}.', '{take up, give up} ya da {grow up}.'], ornek: 'Shadow One: I can’t keep up with her. She walks like a train! Shadow Two: Mine always turns up late. I’m there before him. Shadow One: She’s taken up running, too. Shadow Two: Mine’s given up getting out of bed. Shadow One: At noon I’m tiny. I can never catch up. Shadow Two: At six you’ll be huge. Shadow One: When did we grow up? Shadow Two: Every evening. Then somebody turns off the light.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulamalarda {Set up your account}, dizilerde {Keep up!}, haberlerde {nobody turned up} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek öbek fiiller yakaladım.', '{up} yetişmek mi, belirmek mi, kurmak mı, söyledim.', 'Kendi örneğimi yazdım.'], ornek: 'My new phone said: Let’s set up your account. We’re building something. In a film a tall man walks fast and shouts: Keep up! The boy’s running behind him. The news said: Thousands turned up for the free concert. They came. My own line for my gym: I took up sport and gave up after lunch.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Everybody was dancing, and then my boss turned ___!',  secenek: ['up', ['in', '{turn in} teslim etmek. Çıkagelmek: {turn up}.'], ['down', '{turn down} reddetmek. Çıkagelmek: {turn up}.']],  tr: 'Herkes dans ediyordu, derken patronum çıkageldi!', neden: '{turn up / show up}: ortaya çıkmak.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'keep', fiil: 'keep / up', cumle: 'Slow down! I can’t ___ with you.', cevap: ['keep up'],  tani: { 'keep': 'Ayak uydurmak: {keep up with}.', 'keep on': '{keep on} durmadan yapmak. Ayak uydurmak: {keep up}.', 'keep out': '{keep out} girmemek. Ayak uydurmak: {keep up}.' },  tr: 'Yavaşla! Sana ayak uyduramıyorum.', neden: '{keep up with}: aynı hızda kalmak.' },
      { id: 'h3', tur: 'sec', cumle: 'My parents worked at sea, so I was brought ___ by three aunts.',  secenek: ['up', ['off', '{bring off} zor bir işi başarmak. Büyütmek: {bring up}.'], ['on', '{bring on} yol açmak. Büyütmek: {bring up}.']],  tr: 'Annemle babam denizde çalışıyordu, beni üç teyzem büyüttü.', neden: '{be brought up}: büyütülmek.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'up', fiil: 'up / to', cumle: 'She walked ___ the famous actor and asked for a pen.', cevap: ['up to'],  tani: { 'up': 'Kimin yanına? {up to the actor}.', 'until': '{until} zaman için. Yanına kadar: {up to}.', 'up at': 'Yanına kadar: {up to}.' },  tr: 'Ünlü oyuncunun yanına gidip kalem istedi.', neden: '{walk / go / come up to}: yanına kadar gitmek.' },
      { id: 'h5', tur: 'sec', cumle: 'Meetings take ___ most of my week.',  secenek: ['up', ['off', '{take off} çıkarmak. Zaman kaplamak: {take up}.'], ['down', '{take down} indirmek. Zaman kaplamak: {take up}.']],  tr: 'Toplantılar haftamın çoğunu alıyor.', neden: '{take up}: yer ya da zaman kaplamak.' },
      { id: 'h6', tur: 'diz', tr: 'Yogaya geçen ay başladı.', parca: ['She', 'took up', 'yoga', 'last month.'], sahte: ['took off', 'took on'], alternatif: ['Last month she took up yoga.'],  neden: '{take up}: yeni bir uğraşa başlamak.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{up} aynı, fiil farklı: {catch up} yetişmek, {keep up} ayak uydurmak, {turn up} çıkagelmek, {take up} başlamak, {set up} kurmak.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Kişi ya da şey gelince edat da gelir: {catch up with, keep up with, come up to, be made up of}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{catch up} farkı kapatır, {keep up} açtırmaz; {grow up} kendin, {bring up} başkasını; {take up} başlamak, {give up} bırakmak.' };
      }
    ]
  });
})();
