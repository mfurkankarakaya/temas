/* Ünite 95: ilgi cümleleri 4 (My brother, who lives in Rize, is a vet: ek bilgi veren cümleler) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, who/which, zamir sapması, devam, TR] */
  var EK = {
    gunluk: [['My grandmother, ', 'who', 'she', ' is 82, still swims every morning.', 'Büyükannem, ki 82 yaşında, hâlâ her sabah yüzer.'], ['The soup, ', 'which', 'it', ' was cold, cost ten euros.', 'Çorba, üstelik soğuktu, on avro tuttu.'], ['Our neighbour Ali, ', 'who', 'he', ' has nine cats, needs a bigger flat.', 'Dokuz kedisi olan komşumuz Ali’ye daha büyük bir daire lazım.'], ['His old car, ', 'which', 'it', ' has no doors, is for sale.', 'Kapısı olmayan eski arabası satılık.'], ['We visited Rize, ', 'which', 'it', ' is famous for its tea.', 'Çayıyla ünlü Rize’yi gezdik.']],
    kariyer: [['My boss, ', 'who', 'she', ' never sleeps, sent me a message at three.', 'Hiç uyumayan patronum saat üçte bana mesaj attı.'], ['The meeting, ', 'which', 'it', ' lasted four hours, was about saving time.', 'Dört saat süren toplantı zaman kazanma üzerineydi.'], ['Deniz, ', 'who', 'she', ' speaks five languages, works at the airport.', 'Beş dil konuşan Deniz havaalanında çalışıyor.'], ['The new printer, ', 'which', 'it', ' arrived yesterday, is already broken.', 'Dün gelen yeni yazıcı şimdiden bozuldu.'], ['I spoke to Mr Bell, ', 'who', 'he', ' owns the hotel.', 'Otelin sahibi Bay Bell’le konuştum.']]
  };
  /* [cümle başı, köprü, sapma1, neden1, sapma2, neden2, devam, TR] whose, where, nesne */
  var OBUR = [['My uncle, ', 'whose', 'who’s', 'O {who is} demek. “Teknesi”: {whose boat}.', 'that', 'Ek bilgide {that} gelmez, burada sahiplik de var: {whose boat}.', ' boat is called Soup, can’t swim.', 'Teknesinin adı Çorba olan dayım yüzme bilmez.'], ['We’re going to Izmir, ', 'where', 'which', '“Orada” anlamı gerekiyor: {where my cousins live}.', 'that', 'Ek bilgide {that} gelmez. “Orada”: {where}.', ' my cousins live.', 'Kuzenlerimin yaşadığı İzmir’e gidiyoruz.'], ['Mrs Kaya, ', 'who', 'that', 'Ek bilgide {that} gelmez: {who I met}.', 'which', 'Kişi için {who}: {who I met}.', ' I met on a bus, is now my mother-in-law.', 'Bir otobüste tanıştığım Bayan Kaya şimdi kayınvalidem.'], ['This lamp, ', 'which', 'that', 'Ek bilgide {that} gelmez: {which I made}.', 'what', '{what} “şey” demek, önünde isim varken gelmez.', ' I made myself, only works on Sundays.', 'Kendim yaptığım bu lamba yalnızca pazarları çalışır.'], ['Nora, ', 'whose', 'which', 'Kişi ve sahiplik: {whose phone}.', 'who', 'Arkasında sahip olunan bir isim var: {whose phone}.', ' phone fell in the soup, is not happy.', 'Telefonu çorbaya düşen Nora mutlu değil.']];
  /* [cümle başı, ek bilgi (düz cümle), köprülü biçim, devam, TR] yaz */
  var BIRLES = [['My brother, ', 'he lives in Rize', 'who lives in Rize', ', is a vet.', 'Rize’de yaşayan kardeşim veteriner.'], ['The cake, ', 'it was three metres high', 'which was three metres high', ', fell on the bride.', 'Üç metre yüksekliğindeki pasta gelinin üstüne düştü.'], ['My aunt, ', 'she hates flying', 'who hates flying', ', is a pilot.', 'Uçmaktan nefret eden teyzem pilot.'], ['His jacket, ', 'it is bright pink', 'which is bright pink', ', was a present.', 'Parlak pembe ceketi hediyeydi.'], ['Sam, ', 'he never cooks', 'who never cooks', ', has six cookbooks.', 'Hiç yemek yapmayan Sam’in altı yemek kitabı var.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 95,
    slogan: 'Bu arada, söylemeden geçmeyeyim',
    kesif: {
      tur: 'sinif',
      giris: 'Elinde bir makas var. Cümlenin ortasındaki tarifi kesip at. Hâlâ **kimden söz edildiğini** biliyor musun? Biliyorsan o tarif yalnızca bir ek bilgi.',
      soru: 'Kesip atsan ne olur?',
      etiketler: [['ek', 'Yine anlarım'], ['sart', 'Kim? Hangisi?']],
      maddeler: [
        { f: 'My mother, who loves dogs, has got four.', tr: 'Annen bir tane. Hangi anne diye soran olmaz.', k: 'ek', cumle: 'My mother has got four. Yeter!', ipucu: 'Kaç annen var?' },
        { f: 'The man who stole my bike has a red beard.', tr: 'Karakolda adam çok.', k: 'sart', cumle: 'The man has a red beard. Hangi adam?', ipucu: 'Tarifi atınca polis kimi arayacak?' },
        { f: 'Istanbul, which is on two continents, never sleeps.', tr: 'Tek bir İstanbul var.', k: 'ek', cumle: 'Istanbul never sleeps. Yeter!', ipucu: 'Şehrin adı zaten söylendi.' },
        { f: 'The key that opens this door is lost.', tr: 'Halkada otuz anahtar şıngırdıyor.', k: 'sart', cumle: 'The key is lost. Hangi anahtar?', ipucu: 'Otuz anahtardan hangisi?' },
        { f: 'Ali, who was late again, brought flowers.', tr: 'Kapıda Ali, nefes nefese.', k: 'ek', cumle: 'Ali brought flowers. Yeter!', ipucu: 'Adını söyledin bile.' },
        { f: 'People who snore fall asleep first.', tr: 'Kamp çadırında acı bir gerçek.', k: 'sart', cumle: 'People fall asleep first. Hangi insanlar?', ipucu: 'Bütün insanlar mı, bazıları mı?' }
      ],
      sonuc: 'Kesince anlam duruyorsa **ek bilgi**: iki yanına virgül, köprü {who} ya da {which}. Kesince “hangisi?” kalıyorsa **gerekli tarif**: virgül yok, {that} de olur.'
    },
    ogren: {
      sezdir: 'Bir hikâyenin ortasında sesini alçaltıp eklersin: “Dayım, ki kendisi yüzme bilmez, tekne almış.” O fısıltı olmasa da hikâye yürür ama tadı kaçar. İngilizcede o fısıltının iki yanına **virgül** koyarsın: {My uncle, who can’t swim, has bought a boat.}',
      mantik: [
        'Kimden, neden söz edildiği zaten belliyse (ad, {my mother}, {this lamp}) arkasındaki tarif ek bilgidir. Virgüllerle ayrılır, konuşurken küçük bir duraklama olur. Köprü kişide {who}, eşyada {which}. Burada {that} **gelmez** ve köprü **düşmez**: {This lamp, which I made, ...}',
        'Virgül anlamı değiştirir. {My brother who lives in Rize ...}: birkaç kardeşin var, Rize’dekinden söz ediyorsun. {My brother, who lives in Rize, ...}: tek kardeşin var, bir de nerede yaşadığını ekliyorsun. {whose} ve {where} da böyle kullanılır: {Izmir, where I grew up, ...}'
      ],
      kurulum: [
        ['Kişi', 'Nora, who loves tea, ...', 'ad, who + fiil, ...'],
        ['Eşya, yer', 'The soup, which was cold, ...', 'isim, which + fiil, ...'],
        ['Nesne', 'This lamp, which I made, ...', 'köprü düşmez'],
        ['Sahiplik, yer', 'Ali, whose dog ... / Bursa, where ...', 'whose + isim / where'],
        ['Cümle sonunda', 'I met Sam, who was lost.', '..., who / which + fiil.']
      ],
      kullanim: [
        { ad: 'Kişiler', ac: 'Adını söyledin, bir şey ekliyorsun.', gunluk: [['My grandfather, who’s 90, dances better than me.', 'Dedem, ki 90 yaşında, benden iyi dans eder.']], kariyer: [['Mina, who runs the kitchen, needs help.', 'Mutfağı yöneten Mina’ya yardım lazım.']] },
        { ad: 'Eşya ve olaylar', ac: 'Virgülle eklenen fazladan bilgide {which} gelir. {that} yalnızca hangisi olduğunu seçerken kullanılır.', gunluk: [['The film, which nobody liked, won a prize.', 'Kimsenin sevmediği film ödül kazandı.']], kariyer: [['Your email, which I’ve just read, made me laugh.', 'Az önce okuduğum e-postan beni güldürdü.']] },
        { ad: 'Yerler', ac: '{where} ya da {which}.', gunluk: [['We went to Van, where the cats have odd eyes.', 'Kedilerinin gözleri farklı renkte olan Van’a gittik.']], kariyer: [['The office, which is on the ninth floor, has no lift.', 'Dokuzuncu kattaki ofisin asansörü yok.']] },
        { ad: 'whose', ac: 'Araya sıkışan “-si de ...”.', gunluk: [['Kerem, whose room is next to mine, snores.', 'Odası benimkinin yanında olan Kerem horlar.']], kariyer: [['Mr Bell, whose idea it was, has left the company.', 'Fikrin sahibi Bay Bell şirketten ayrıldı.']] },
        { ad: 'Cümlenin sonunda', ac: 'Asıl haber bitti, sonuna bir ayrıntı ekliyorsun. Çıkarsan cümle eksilmez.', gunluk: [['I sat next to Ece, who talked all night.', 'Bütün gece konuşan Ece’nin yanına oturdum.']], kariyer: [['Send it to Deniz, who’ll print it.', 'Deniz’e gönder, o yazdırır.']] }
      ],
      yazim: [
        ['Virgül', 'Ortadaysa iki virgül, sondaysa bir virgül ve nokta.'],
        ['Duraklama', 'Virgülde ses hafifçe alçalır, sonra kaldığın yerden sürer.']
      ],
      tuzaklar: [
        { yanlis: 'My mother, that is 60, runs marathons.', dogru: 'My mother, who is 60, runs marathons.', neden: 'Önceki ünitelerde {that} her kapıyı açtı. Virgüllü ek bilgide açmaz.' },
        { yanlis: 'This lamp, I made myself, is ugly.', dogru: 'This lamp, which I made myself, is ugly.', neden: '“Kendim yaptığım bu lamba”da köprü görünmez. Ek bilgide köprü düşemez.' },
        { yanlis: 'My uncle, he can’t swim, bought a boat.', dogru: 'My uncle, who can’t swim, bought a boat.', neden: 'Türkçede “dayım, yüzme bilmez, tekne aldı” olur. İngilizcede araya giren cümle köprü ister.' },
        { yanlis: 'My mother who loves dogs has got four.', dogru: 'My mother, who loves dogs, has got four.', neden: 'Virgülsüz olunca “köpek seven annem” gibi, sanki başka annen de var.' },
        { yanlis: 'We went to Van, which I was born.', dogru: 'We went to Van, where I was born.', neden: '“Van’da doğdum”daki “-da” kaybolmuş. {where} onu taşır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'My sister, who hates fish, works on a fishing boat.', durum: 'Limanda Nora elini alnına siper etmiş, bir tekneye bakıyor. Ne anlattı?', secenekTr: true,
        secenek: ['Balıktan nefret eden ablası balıkçı teknesinde çalışıyor.', ['Ablası balıkçı teknelerinden nefret ediyor.', 'Nefret ettiği {fish}. Teknede çalışıyor: {works on a fishing boat}.'], ['Ablası balık satıyor.', 'Satmak {sell} olurdu. {works on a boat}: teknede çalışıyor.']],
        tr: 'Balıktan nefret eden ablam bir balıkçı teknesinde çalışıyor.', neden: '{who hates fish} araya giren bir ek bilgi, asıl haber {works on a fishing boat}.', ipucu: ['Araya giren parçayı çıkar: {My sister works ...}', 'Ortada küçük bir duraklama duydun: orası ek bilgi.'] },
      { id: 'n2', tur: 'sec', durum: 'Deden madalyasını parlatıyor. Kaç yaşında olduğunu kimse inanmıyor.', cumle: 'My grandfather, ___ is 84, has just won a race.',
        secenek: ['who', ['that', 'Virgüllü ek bilgide {that} gelmez: {who is 84}.'], ['he', 'Araya giren cümle köprü ister: {who is 84}.']],
        tr: '84 yaşındaki dedem az önce bir yarış kazandı.', neden: 'Tek bir deden var gibi konuşuyorsun: tarif gerekmez, bu bir ek bilgi.', ipucu: ['İki yanında virgül var. Hangi köprü virgülü sevmez?', 'Dede bir kişi.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'which', fiil: '? / be / cold', durum: 'Lokanta yorumu yazıyorsun. Çorba geldi, buz gibiydi, hesap ise sıcacık.', cumle: 'The soup, ___, cost twelve euros!', cevap: ['which was cold'],
        tani: { 'that was cold': 'Virgüllü ek bilgide {that} gelmez: {which was cold}.', 'it was cold': 'Araya giren cümle köprü ister: {which was cold}.', 'was cold': 'Köprü eksik: {which was cold}.', 'who was cold': 'Çorba üşümedi! Eşya için {which}: {which was cold}.', 'which is cold': 'Yemek bitti, hesap geldi: {which was cold}.', 'which cold': 'Fiil eksik: {which was cold}.' },
        tr: 'Soğuk olan çorba on iki avro tuttu!', neden: 'Eşya + virgül: köprü {which}. {it} iki cümleyi bağlayamaz.', ipucu: ['Virgülden sonra eşya için hangi köprü gelir?', 'Çorba dün geceydi: {be} geçmişte ne olur?'] },
      { id: 'n4', tur: 'diz', durum: 'Mina elinde davetiyeyle geldi, gözleri parlıyor.', tr: 'Hiç dans etmeyen Kerem dans yarışması kazandı!', parca: ['Kerem,', 'who never dances,', 'has won', 'a dance competition!'], sahte: ['that never dances,', 'he never dances,'],
        neden: 'Kerem’in adı belli, araya {who} ile bir ek bilgi giriyor.', ipucu: ['Önce kim, sonra fısıltı, sonra asıl haber.', 'Virgüllü parçada {that} olmaz.'] },
      { id: 'n5', tur: 'sec', durum: 'Garajda tozlu bir lamba. Sen gururlusun, ötekiler şüpheli.', cumle: 'This lamp, ___ myself, has three switches and no light.',
        secenek: ['which I made', ['I made', 'Ek bilgide köprü düşemez: {which I made}.'], ['that I made', 'Virgüllü ek bilgide {that} gelmez: {which I made}.']],
        tr: 'Kendi yaptığım bu lambanın üç düğmesi var, ışığı yok.', neden: '{the lamp I made} virgülsüzken olur. Virgül girince köprü geri gelir.', ipucu: ['İki yanında virgül var: köprü düşebilir mi?', 'Eşya için virgüllü köprü hangisi?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'live', fiil: '? / live / in Bursa', durum: 'Ablan bir tane. Ondan söz ederken nerede yaşadığını da ekliyorsun.', cumle: 'My sister, ___, is coming tomorrow.', cevap: ['who lives in Bursa'],
        tani: { 'that lives in bursa': 'Virgüllü ek bilgide {that} gelmez: {who lives in Bursa}.', 'she lives in bursa': 'Araya giren cümle köprü ister: {who lives in Bursa}.', 'who live in bursa': 'Tek kişi: {who lives}.', 'who she lives in bursa': '{who} ablanın yerine geçti, {she} fazla.', 'which lives in bursa': 'Kişi için {who}: {who lives in Bursa}.', 'lives in bursa': 'Köprü eksik: {who lives in Bursa}.' },
        tr: 'Bursa’da yaşayan ablam yarın geliyor.', neden: 'Tek ablan var, hangi abla diye soran olmaz: virgül + {who}.', ipucu: ['{She lives in Bursa}: {she} kelimesini köprüye çevir.', 'Kişi ve virgül: tek seçenek var.'] },
      { id: 'n7', tur: 'sec', durum: 'Otobüs penceresinden eski bir okulu gösteriyorsun.', cumle: 'We’re going through Bolu, ___ I went to school.',
        secenek: ['where', ['which', '“Bolu’da okula gittim”: “-da” gerekiyor, {where}.'], ['that', 'Virgülden sonra {that} gelmez. “Orada”: {where}.']],
        tr: 'Okula gittiğim Bolu’dan geçiyoruz.', neden: '{there} → {where}: yer adından sonra ek bilgi.', ipucu: ['“Orada okula gittim.” Orada = ?', 'Yer adından sonra “-da” anlamını kim taşır?'] },
      { id: 'n8', tur: 'diz', durum: 'Yeni iş arkadaşına ofisi gezdiriyorsun, bir kapıda durdun.', tr: 'Burası Deniz’in odası. Kendisi beş dil konuşur.', parca: ['This is the room of', 'Deniz,', 'who', 'speaks', 'five languages.'], sahte: ['that', 'speak'],
        neden: 'Ek bilgi cümlenin sonunda da gelir: virgül + {who}.', ipucu: ['Son parça kimin hakkında?', 'Tek kişi: fiil {-s} alır.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'whose', fiil: '? / dog', durum: 'Bahçede çukurlar, lalelerin yarısı yok. Komşun bir köpek sahibi.', diyalog: [['Nora', 'Who did this?'], ['Sen', 'I’m not sure, but Mr Bell, ___ loves digging, looks very guilty.']], cevap: ['whose dog'],
        tani: { 'who is dog': '{who’s} ile {whose} aynı okunur. Sahiplik: {whose dog}.', 'who dog': 'Köpek ona ait: {whose dog}.', 'his dog': 'Araya giren cümle köprü ister: {whose dog}.', 'that dog': 'Virgüllü ek bilgide sahiplik: {whose dog}.' },
        tr: 'Emin değilim ama köpeği kazmayı seven Bay Bell çok suçlu görünüyor.', neden: '{his dog} → {whose dog}, iki virgül arasında.', ipucu: ['Kazmayı seven kim? Bay Bell’in köpeği.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş kardeşlerinden söz ediyor. Yazılı mesajlara bakıyorsun, virgüllere dikkat.', diyalog: [['Ece', 'My brother, who lives in Paris, is getting married.'], ['Ali', 'My brother who lives in Paris is getting married.']],
        secenek: ['Ece’nin tek kardeşi var gibi, Ali’nin birden çok kardeşi var.', ['Ali’nin tek kardeşi var gibi, Ece’nin birden çok kardeşi var.', 'Virgülsüz tarif seçim yapar: birkaç kardeşten Paris’teki. Bu Ali.'], ['İkisinin kardeşi de aynı kişi.', 'Herkes kendi kardeşinden söz ediyor: {My brother}.']],
        tr: 'Ece: Kardeşim, ki Paris’te yaşıyor, evleniyor. Ali: Paris’te yaşayan kardeşim evleniyor.', neden: 'Virgüllü: ek bilgi. Virgülsüz: hangi kardeş olduğunu seçiyor.', ipucu: ['Hangi cümle “hangi kardeş?” sorusuna cevap veriyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'hate', fiil: '? / hate / flying', durum: 'Uçak kapısında anons: “Your pilot today is Captain Mina Kaya.” Sen annesisin, gülüyorsun.', diyalog: [['Yolcu', 'Do you know the pilot?'], ['Sen', 'Yes, she’s my daughter. Her father, ___, came by train.']], cevap: ['who hates flying'],
        tani: { 'that hates flying': 'Virgüllü ek bilgide {that} gelmez: {who hates flying}.', 'he hates flying': 'Araya giren cümle köprü ister: {who hates flying}.', 'who hate flying': 'Tek kişi: {who hates flying}.', 'who he hates flying': '{he} fazla: {who hates flying}.', 'who hated flying': 'Hâlâ öyle: {who hates flying}.' },
        tr: 'Evet, kızım o. Uçmaktan nefret eden babası trenle geldi.', neden: 'Babası tek kişi, araya fısıldanan bir bilgi: {, who hates flying,}.', ipucu: ['İki virgül arası + kişi: hangi köprü?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ile bir düğün fotoğrafına bakıyorsunuz. Herkesin adını söyle, yanına küçük bir dedikodu ekle.', diyalog: [['Nora', 'Who are all these people?'], ['Sen', '...']],
        olcut: ['En az üç kişi: ad + virgül + {who}.', 'Bir eşya ya da yer {which / where} ile.', 'Virgüllü yerde {that} yok.'], ornek: 'That’s my cousin Ada, who cried for two hours. The man next to her is Uncle Hasan, who thought it was a different wedding. He stayed for the food, which was wonderful. The cake, which was bigger than the bride, came by boat. And this is my grandmother, whose shoes you can see on the table. She danced until three!' },
      { id: 'o5', tur: 'sec', durum: 'Emlakçı dairenin fotoğraflarını çeviriyor, bir şeyi hızla geçti.', diyalog: [['Ali', 'Wait. What was that?'], ['Emlakçı', 'Oh, the kitchen, ___ is a little small, has a lovely tap.']],
        secenek: ['which', ['that', 'Virgüllü ek bilgide {that} gelmez: {which is}.'], ['it', 'Araya giren cümle köprü ister: {which is}.']],
        tr: 'Ha, biraz küçük olan mutfağın çok hoş bir musluğu var.', neden: 'Evde tek mutfak var. Küçüklüğü araya fısıldanmış: {, which is ...,}.', ipucu: ['Araya giren parça bir mutfağı anlatıyor ve virgüllü.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'where', fiil: '? / we / meet', durum: 'Yıldönümü. Kerem rezervasyonu yapmış, yüzünde gizli bir gülümseme.', diyalog: [['Mina', 'Where are we going tonight?'], ['Kerem', 'To Ali’s, ___. Do you remember the rain?']], cevap: ['where we met', 'where we first met'],
        tani: { 'which we met': '“Orada tanıştık”: {where we met}.', 'that we met': 'Virgülden sonra {that} gelmez. “Orada”: {where we met}.', 'where we met there': '{where} “orada” demek zaten: {where we met}.', 'where we meet': 'Geçmişte oldu: {where we met}.', 'we met there': 'Araya giren cümle köprü ister: {where we met}.' },
        tr: 'Tanıştığımız Ali’nin Yeri’ne. Yağmuru hatırlıyor musun?', neden: 'Yerin adı belli. Arkasına virgül + {where} ile bir anı ekleniyor.', ipucu: ['“Orada tanıştık”: orada = ?'] },
      { id: 'o7', tur: 'diz', durum: 'Sam postaneden döndü, elinde ezilmiş bir kutu.', tr: 'Altı ay önce gönderdiğin paket bugün geldi.', parca: ['Your parcel,', 'which you sent', 'six months ago,', 'arrived today.'], sahte: ['you sent', 'that you sent'],
        neden: 'Hangi paket olduğu belli ({your parcel}). Ek bilgide köprü {which} düşmez.', ipucu: ['Virgüllü tarifte köprü düşebilir mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dedikoducu bir spikersin. Hayalî bir ödül gecesini anlatıyorsun: kırmızı halıdan kim geçti, kıyafeti neydi, kim kiminle konuşmuyor?',
        olcut: ['En az dört ek bilgi, virgüllü {who / which / whose}.', 'Virgüllü yerde {that} yok.', 'Asıl haber cümleden çıkarılınca hâlâ anlaşılıyor.'], ornek: 'Good evening from the Golden Spoon Awards! Here comes Bella Moon, who is wearing a dress made of real grass. Her goat, which she never leaves at home, is eating it. Behind her is Max Stone, whose last film made three people cry. They were the producers. The red carpet, which is actually pink, is getting wet. Oh, look, it’s Greta Lind, who hasn’t spoken to Max since the soup accident! She’s smiling. That’s never good. The prize for best actor goes to the goat, who seems very surprised.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Aileni ya da arkadaş grubunu bir yabancıya tanıt. Her kişinin yanına, onu gülümsetecek bir ek bilgi koy.', kariyer: 'Ekibini yeni bir müşteriye tanıt. Her kişinin yanına, işini anlatan ya da onu gülümseten bir ek bilgi koy.',
        olcut: ['En az üç {ad, who ...,}.', 'Bir {whose} ya da {where}.', 'Virgüller yerinde: ortada iki, sonda bir.'], ornek: 'Let me introduce the team. This is Ece, who can fix anything with tape. Deniz, whose desk looks like a garden, writes all our reports. Our office, which used to be a bakery, still smells of bread. You’ll work with Sam, who answers every email in four words. And I’m Mina, who is always late but always brings cake.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Aynı kısa hikâyeyi iki kez yaz: önce kupkuru, sonra araya fısıltılar ekleyerek. Örneğin: {The king lost his crown. A cook found it.}',
        olcut: ['İlk hâli kısa ve süssüz.', 'İkinci hâlinde en az üç ek bilgi.', 'Ek bilgiler atılınca ilk hikâye kalıyor.'], ornek: 'The king lost his crown. A cook found it. Now again! The king, who was afraid of the dark, lost his crown, which was too heavy anyway. Bobo the cook, whose soup nobody liked, found it in the garden. He put it in the oven, where it became a very expensive pie. The king ate it and never asked again.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Haberlerde {Mr Bell, who is 52, ...}, gezi yazılarında {Rome, which ...} geçer. Üç örnek bul ya da hatırla. Ek bilgiyi kesince ne kalıyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Ek bilgiyi kesip asıl haberi gösterdim.', 'Kendi haber cümlemi yazdım.'], ornek: 'In the news I read: The driver, who is 34, wasn’t hurt. Without the extra part it says: The driver wasn’t hurt. A travel page says: Kars, which gets a lot of snow, is best in winter. I can cut the snow. My news: My cat, who has never paid rent, has asked for a bigger room.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Our teacher, ___ name I always forget, is very patient.', secenek: ['whose', ['who’s', 'O {who is} demek. “Adı”: {whose name}.'], ['that', 'Virgüllü ek bilgide {that} gelmez, burada sahiplik de var.']], tr: 'Adını hep unuttuğum öğretmenimiz çok sabırlı.', neden: '{I forget his name} → {whose name I forget}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'cost', fiil: '? / cost / a / fortune', cumle: 'His new phone, ___, is already in the toilet.', cevap: ['which cost a fortune'], tani: { 'that cost a fortune': 'Virgüllü ek bilgide {that} gelmez: {which cost a fortune}.', 'it cost a fortune': 'Araya giren cümle köprü ister: {which cost a fortune}.', 'cost a fortune': 'Köprü eksik: {which cost a fortune}.', 'who cost a fortune': 'Telefon eşya: {which}.', 'which costs a fortune': 'Aldı bitti: {which cost}. Geçmişte de aynı yazılır.' }, tr: 'Bir servete mal olan yeni telefonu şimdiden tuvalette.', neden: 'Eşya + virgül: {which}. {cost} geçmişte de {cost}.' },
      { id: 'h3', tur: 'sec', cumle: 'I called my mother, ___ laughed for ten minutes.', secenek: ['who', ['that', 'Virgülden sonra {that} gelmez: {who laughed}.'], ['she', 'Virgül iki cümleyi bağlamaz, köprü gerekir: {who laughed}.']], tr: 'Annemi aradım, on dakika güldü.', neden: 'Sondaki {, who ...} hikâyeyi bir adım ileri de götürür.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: '? / be / afraid', cumle: 'Our cat, ___ of mice, sleeps on the wardrobe.', cevap: ['who is afraid', 'which is afraid', 'who’s afraid'], tani: { 'that is afraid': 'Virgüllü ek bilgide {that} gelmez: {who is afraid}.', 'it is afraid': 'Araya giren cümle köprü ister: {who is afraid}.', 'is afraid': 'Köprü eksik: {who is afraid}.', 'who afraid': 'Fiil eksik: {who is afraid}.' }, tr: 'Fareden korkan kedimiz dolabın üstünde uyur.', neden: 'Ev hayvanları aileden sayılır, {who} da olur {which} de.' },
      { id: 'h5', tur: 'sec', cumle: 'The people ___ live upstairs are dancing again.', secenek: ['who', ['which', 'Kişiler için {who}: {the people who live}.'], ['they', 'İki cümle bağlanmadı, köprü gerekir: {who live}.']], tr: 'Üst katta oturanlar yine dans ediyor.', neden: 'Bu gerekli bir tarif: hangi insanlar? O yüzden virgül yok.' },
      { id: 'h6', tur: 'diz', tr: 'Denizi olmayan Ankara’da ünlü bir balık lokantası var.', parca: ['Ankara,', 'which has', 'no sea,', 'has', 'a famous fish restaurant.'], sahte: ['that has', 'where has'], neden: 'Şehir adı belli, araya {which} ile ek bilgi giriyor.' }
    ],

    uret: [
      function () {
        var o = al(EK);
        return { tur: 'sec', cumle: o[0] + '___' + o[3], secenek: [o[1], ['that', 'Virgüllü ek bilgide {that} gelmez: {' + o[1] + '}.'], [o[2], 'Araya giren cümle köprü ister, zamir bağlayamaz: {' + o[1] + '}.']], tr: o[4], neden: 'Virgül + ' + (o[1] === 'who' ? 'kişi: {who}.' : 'eşya, yer: {which}.') };
      },
      function () {
        var o = R.sec(OBUR);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Ek bilgide de {who, which, whose, where}. {that} yok, köprü düşmez.' };
      },
      function () {
        var o = R.sec(BIRLES), t = {}, k = T.dil.duzle(o[2]), y = k.replace(/^(who|which) /, '');
        t[T.dil.duzle(o[1])] = 'Zamir iki cümleyi bağlayamaz, köprü gerekir: {' + o[2] + '}.';
        t['that ' + y] = 'Virgüllü ek bilgide {that} gelmez: {' + o[2] + '}.';
        t[y] = 'Köprü eksik: {' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2].split(' ')[0], fiil: '? (' + o[1] + ')', tani: t, cumle: o[0] + '___' + o[3], cevap: [o[2]], tr: o[4], neden: '{he, she, it} kelimesini köprüye çevir: {' + o[2].split(' ')[0] + '}.' };
      }
    ]
  });
})();
