/* Ünite 122: on time, in time; at the end, in the end */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] on time, in time */
  var G1 = {
    gunluk: [['The school bus is never ___. It’s always ten minutes late.', 'on time', 'in time', 'Tarifeye uymuyor: {on time}.', 'at the time', '“O zamanlar” demek. Dakik: {on time}.', 'Okul servisi hiç vaktinde gelmez. Hep on dakika geç.'], ['She came just ___ to see the first snow.', 'in time', 'on time', 'Görmeye yetişti: {in time to see}.', 'at the end', 'Yetişmek: {in time}.', 'Tam ilk karı görecek kadar yetişti.'], ['You stopped me just ___! The soup was full of sugar.', 'in time', 'on time', 'Son anda yetişmek: {just in time}.', 'in the end', '“En sonunda” demek. Kıl payı: {just in time}.', 'Beni son anda durdurdun! Çorba şeker doluydu.']],
    kariyer: [['The client is very serious. Meetings always start ___.', 'on time', 'in time', 'Söylenen saatte: {on time}.', 'at the end', 'Söylenen saatte: {on time}.', 'Müşteri çok ciddi. Toplantılar hep vaktinde başlar.'], ['We found the problem ___ to change the plan.', 'in time', 'on time', 'Değiştirmeye yetişmek: {in time to}.', 'at time', 'Kalıp: {in time to}.', 'Sorunu planı değiştirecek kadar erken bulduk.'], ['All the boxes arrived ___, at eight exactly.', 'on time', 'in the end', '{at eight exactly}: dakik, {on time}.', 'at the time', '“O zamanlar” demek. Dakik: {on time}.', 'Bütün koliler tam saatinde, sekizde geldi.']]
  };
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] at the end, in the end */
  var G2 = [['___ of the party, we washed forty glasses.', 'At the end', 'In the end', 'Arkada {of the party} var: {At the end}.', 'On the end', 'Kalıp: {At the end of}.', 'Partinin sonunda kırk bardak yıkadık.'], ['I tried ten keys. ___, the window was open.', 'In the end', 'At the end', 'Uğraşın sonucu: {In the end}.', 'In end', '{the} gerekir: {In the end}.', 'On anahtar denedim. Sonunda pencere açıkmış.'], ['There’s a small shop ___ of the road.', 'at the end', 'in the end', '{of the road}: yolun bir ucu, {at the end}.', 'in end', 'Kalıp: {at the end of}.', 'Yolun sonunda küçük bir dükkân var.'], ['They argued for weeks, but ___ they became friends.', 'in the end', 'at the end', 'Haftaların sonucu: {in the end}.', 'on the end', 'Kalıp: {in the end}.', 'Haftalarca tartıştılar, ama sonunda arkadaş oldular.']];
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] kalıbı yaz */
  var G3 = [['The concert finished at ten, exactly ___.', 'time', ['on time'], 'in time', '{exactly}: dakik, {on time}.', 'Konser tam vaktinde, onda bitti.'], ['You’re just ___ for cake!', 'time', ['in time'], 'on time', 'Kıl payı yetişmek: {just in time}.', 'Tam pastanın üstüne geldin!'], ['We’re moving ___ of the year.', 'end', ['at the end'], 'in the end', 'Yılın son noktası: {at the end of}.', 'Yıl sonunda taşınıyoruz.'], ['He said no five times. ___, he said yes.', 'end', ['In the end'], 'at the end', 'Uzun ısrarın sonucu: {In the end}.', 'Beş kez hayır dedi. Sonunda evet dedi.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 122,
    slogan: 'Tren vaktinde kalktı, ben zor yetiştim',
    kesif: {
      tur: 'tahmin',
      giris: 'Aynı kelimeler, küçük bir edat farkı. Sahneyi oku. **Saatinde** mi oldu, **yetişti** mi? Bir şeyin **sonunda** mı, uzun bir hikâyenin **sonunda** mı?',
      belirtiler: [
        { tr: 'Tabelada 9.15 yazıyor. Saat 9.15, tren kapılarını kapattı.', secenek: ['The train left on time.', 'The train left in time.'], not: 'Tarifeye uydu: tam saatinde.', ipucu: 'Yetişecek bir şey yok. Tarife ne diyor?' },
        { tr: 'Çocuk vazoya çarptı. Vazo düşerken elini uzattın ve tuttun.', secenek: ['I caught it just in time.', 'I caught it just on time.'], not: 'Geç olmadan, son anda.', ipucu: 'Vazonun bir tarifesi mi vardı?' },
        { tr: 'Kitabın son sayfası. Katil bahçıvanmış.', secenek: ['He dies at the end of the book.', 'He dies in the end of the book.'], not: 'Belirli bir şeyin son bölümü: kitabın sonu.', ipucu: 'Neyin sonu? Arkada “of” var gibi düşün.' },
        { tr: 'Üç saat aradın: çanta, araba, çöp kutusu. Anahtar buzdolabındaydı.', secenek: ['In the end I found it in the fridge.', 'At the end I found it in the fridge.'], not: 'Uzun uğraşın sonucu: “en sonunda”.', ipucu: 'Bir kitabın, bir yolun sonu değil. Uğraşın sonucu ne?' }
      ],
      sonuc: '{on time}: tam **saatinde**. {in time}: geç **olmadan**, yetişerek. {at the end (of)}: bir şeyin son noktasında. {in the end}: “en sonunda, neyse ki”, bütün hikâyenin sonucu.'
    },
    ogren: {
      sezdir: 'Film dokuzda başlıyor. Sen sekiz buçukta oradasın, patlamış mısır bile aldın: {in time}. Film de dokuzda başladı, bir dakika sapmadan: {on time}. Biri tarifeye uymak, öbürü geç kalmamak. Türkçede ikisine de “zamanında” deyip geçeriz.',
      mantik: [
        'Ayırt eden soru: **Saate mi uyuyorsun, bir şeye mi yetişiyorsun?** Söylenen saat tuttuysa {on time}. Kaçırmadıysan {in time}. Tren on dakika geç kalktı, sen de o sayede bindin: Sen {in time} geldin, tren {on time} kalkmadı.',
        '{on time}: söylenen saatte, dakik. Tren, toplantı, maaş. {in time (for / to)}: yeterince erken, yetişecek kadar: {in time for dinner}, {in time to see her}. Son anda yetişmenin kalıbı {just in time}.',
        '{at the end of} + isim: filmin, ayın, sokağın sonunda. Tersi {at the beginning of}. {in the end}: uzun bir sürecin sonucu, “en sonunda, sonuçta”. Arkasına {of} almaz: {In the end we stayed at home.}'
      ],
      kurulum: [
        ['Dakik', 'The bus was on time.', 'on time'],
        ['Yetişmek', 'We got there in time for lunch.', 'in time for + isim'],
        ['Yetişip yapmak', 'I came in time to help.', 'in time to + fiil'],
        ['Son bölüm', 'at the end of the film', 'at the end of + isim'],
        ['Sonuç', 'In the end, he said yes.', 'in the end + cümle']
      ],
      kullanim: [
        { ad: 'Dakik olmak', ac: 'Tarifesi, saati olan işler.', gunluk: [['My father’s always on time.', 'Babam her zaman dakiktir.']], kariyer: [['Please be on time tomorrow.', 'Yarın lütfen tam vaktinde gelin.']] },
        { ad: 'Yetişmek', ac: 'Geç olmadan, yeterince erken.', gunluk: [['Will you be home in time for dinner?', 'Yemeğe yetişir misin?']], kariyer: [['We finished in time for the meeting.', 'Toplantıya yetiştirdik.']] },
        { ad: 'Son anda', ac: 'Kıl payı: {just in time}.', gunluk: [['You’re just in time for tea!', 'Tam çayın üstüne geldin!']], kariyer: [['She found the mistake just in time.', 'Hatayı son anda buldu.']] },
        { ad: 'Bir şeyin sonu', ac: '{at the end of} + isim.', gunluk: [['There’s a park at the end of our street.', 'Sokağımızın sonunda bir park var.']], kariyer: [['We get paid at the end of the month.', 'Maaşımızı ay sonunda alırız.']] },
        { ad: 'Uzun lafın sonu', ac: '{in the end}: ne oldu, neye varıldı?', gunluk: [['In the end we ordered pizza.', 'En sonunda pizza söyledik.']], kariyer: [['In the end, they chose the red logo.', 'Sonuçta kırmızı logoyu seçtiler.']] }
      ],
      yazim: [
        ['on time, in time', 'İkisinde de the yok. in the time derslerde ayrı bir şey: in the time I have, elimdeki sürede.'],
        ['in the end / finally / at last', 'Üçü de “sonunda”. at last sevinç taşır: At last! You’re here!']
      ],
      tuzaklar: [
        { yanlis: 'He’s never in time for work. He starts at nine and comes at ten.', dogru: 'He’s never on time for work. He starts at nine and comes at ten.', neden: 'Dokuz bir tarife: buna uymak {on time}. {in time} yetişip yetişmemekle ilgili.' },
        { yanlis: 'We arrived just on time to see the goal.', dogru: 'We arrived just in time to see the goal.', neden: 'Golü kaçırmak üzereydin, yetiştin: {just in time to see}.' },
        { yanlis: 'At the end, we didn’t buy the car.', dogru: 'In the end, we didn’t buy the car.', neden: 'Neyin sonunda? Belli değil. Düşünüp taşınmanın sonucu: {In the end}.' },
        { yanlis: 'I’ll pay you in the end of the month.', dogru: 'I’ll pay you at the end of the month.', neden: 'Ayın son noktası. Arkada {of the month} varsa {at the end}.' },
        { yanlis: 'In the beginning of the film, a dog appears.', dogru: 'At the beginning of the film, a dog appears.', neden: '{at the end of}ın kardeşi {at the beginning of}: filmin bir ucu.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Doktorun sekreteri telefonda gülümsüyor, sen de rahatladın. Ne dedi?', dinle: 'You’re lucky. You called just in time.',
        secenek: ['Tam vaktinde, son anda aradın.', ['Kararlaştırdığımız saatte aradın.', 'Anlaşılmış bir saat olsaydı {on time} derdi. {just in time}: kıl payı yetiştin.'], ['Aramak için epey geç kaldın.', '{in time} geç kalmamak demek. {just} da “kıl payı” ekler.']],
        tr: 'Şanslısın. Tam vaktinde aradın.', neden: '{just in time}: geç olmadan, son anda.', ipucu: ['{lucky} dedi: iyi bir haber.', 'Bir randevu saati mi var, yetişmek mi?'] },
      { id: 'n2', tur: 'sec', durum: 'Japonya’dan dönen Ece hâlâ şaşkın. Saatini gösteriyor.', cumle: 'The trains there are always ___. Always!',
        secenek: ['on time', ['in time', 'Yetişecek bir şey yok, tarifeye uyan bir tren var: {on time}.'], ['at the time', '{at the time} “o zamanlar” demek. Dakik: {on time}.']],
        tr: 'Orada trenler hep dakik. Hep!', neden: 'Trenler tarifede yazan dakikada kalkıyor. Söylenen saate uymak {on time}, bir şeye yetişmek {in time} olur.', ipucu: ['9.15 dediyse 9.15’te kalkıyor.', 'Yetişmek mi, dakik olmak mı?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'time', fiil: '? / time', durum: 'Kerem fırından ekmekleri çıkardı. Bir dakika daha geçse kömür olacaktı.', cumle: 'I took the bread out just ___!', cevap: ['in time'],
        tani: { 'on time': 'Ekmeğin tarifesi yok. Yanmadan yetiştin: {just in time}.', 'at time': 'Kalıp {just in time}.', 'in the time': '{the} girmez: {just in time}.' },
        tr: 'Ekmeği tam zamanında çıkardım!', neden: 'Son anda yetişmek: {just in time}. Tarifeye değil, son ana bağlı.', ipucu: ['Yanmadan önce, kıl payı.', '{just} ile gelen iki kelimelik kalıp.'] },
      { id: 'n4', tur: 'diz', durum: 'Mina sinemadan çıktı, hâlâ burnunu çekiyor.', tr: 'Filmin sonunda herkes ağlıyordu.', parca: ['Everybody was crying', 'at', 'the end', 'of the film.'], sahte: ['in', 'in the end'], alternatif: ['At the end of the film everybody was crying.'],
        neden: 'Belirli bir şeyin sonu: {at the end of}. Neyin sonu olduğunu {of} söyler.', ipucu: ['Neyin sonu? Cümlede yazıyor.', 'Arkada {of} varsa hangi edat gelir?'] },
      { id: 'n5', tur: 'sec', durum: 'Nora ile iki saat tartıştınız: plaj mı, dağ mı, müze mi?', cumle: '___ we stayed at home and played cards.',
        secenek: ['In the end', ['At the end', 'Neyin sonu? Arkada {of ...} yok. Tartışmanın sonucu: {In the end}.'], ['On time', '{On time} “dakik” demek. “En sonunda”: {In the end}.']],
        tr: 'En sonunda evde kalıp kâğıt oynadık.', neden: 'Uzun bir sürecin sonucu: {In the end}.', ipucu: ['“Sonuçta, dönüp dolaşıp.”', 'Bir filmin, bir ayın sonundan söz etmiyor.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'end', fiil: 'end / the month', durum: 'Yeni ev sahibi kirayı konuşuyor. Senin maaş ayın otuzunda.', cumle: 'Can I pay you ___?', cevap: ['at the end of the month'],
        tani: { 'in the end of the month': 'Ayın son noktası: {at the end of the month}.', 'at the end the month': '{of} eksik: {at the end of the month}.', 'on the end of the month': 'Kalıp: {at the end of the month}.', 'in the end': '{in the end} “en sonunda” demek. Ayın sonu: {at the end of the month}.' },
        tr: 'Ay sonunda ödesem olur mu?', neden: 'Maaş ayın otuzunda, yani ayın son parçasında. Bir şeyin sonu {at the end of} ile, sonuç ise {in the end} ile söylenir.', ipucu: ['“Ay sonunda”: altı kelime, içinde {of} var.', 'Ayın bir ucu: nokta.'] },
      { id: 'n7', tur: 'sec', durum: 'Havaalanında anons yapıldı. Sam koşuyor, kravatı omzunda.', cumle: 'We got to the gate just ___ to see the plane take off without us.',
        secenek: ['in time', ['on time', 'Bir şeyi görmeye yetişmek: {in time to see}. Tarife değil.'], ['at the end', '{at the end} bir şeyin son noktası. Yetişmek: {in time}.']],
        tr: 'Kapıya tam uçağın bizsiz kalkışını görecek kadar yetiştik.', neden: '{in time to} + fiil: yetişip yapmak. Burada acı bir şaka.', ipucu: ['Arkasında {to see} var.', 'Neye yetiştiler? Uçağın gidişini izlemeye!'] },
      { id: 'n8', tur: 'diz', durum: 'Ofiste ilk günün. İş arkadaşın fısıldıyor.', tr: 'Toplantılar burada asla vaktinde başlamaz.', parca: ['Meetings here', 'never', 'start', 'on time.'], sahte: ['in time.', 'at time.'],
        neden: 'Söylenen saatte başlamak: {on time}. Dokuz dediysen dokuz.', ipucu: ['Sıklık kelimesi fiilin önünde.', 'Toplantının bir saati var, ona uymuyor.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'time', fiil: '? / time', durum: 'Nora doğum gününde kapıya bakıyor. Hediyeyi açacak, sen trafiktesin.', diyalog: [['Nora', 'I’m opening your present at seven. Where are you?'], ['Sen', 'Don’t worry! I’ll be there ___ to see your face.']], cevap: ['in time'],
        tani: { 'on time': 'Dakiklik değil, bir şeyi görmeye yetişmek: {in time to see}.', 'at time': 'Kalıp {in time to}.', 'at the time': '“O zamanlar” demek. Yetişmek: {in time}.' },
        tr: 'Merak etme! Yüzünü görmeye yetişirim.', neden: '{in time to} + fiil: “-meye yetişmek”.', ipucu: ['“Görmeye **yetişmek**”: dakiklik değil.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki eleştirmen aynı filmi anlatıyor. Birinin yazısı spoiler dolu.', diyalog: [['Deniz', 'At the end, they get married.'], ['Ali', 'In the end, they get married.']],
        secenek: ['Deniz filmin son sahnesini, Ali bunca olayın sonucunu söylüyor.', ['Ali filmin son sahnesini, Deniz bunca olayın sonucunu söylüyor.', 'Son sahne: {at the end}. Bunu söyleyen Deniz.'], ['İkisi de filmin yarıda kaldığını söylüyor.', '{end} “son” demek. Yarım kalmaktan söz eden yok.']],
        tr: 'Deniz: Sonunda (son sahnede) evleniyorlar. Ali: Sonunda (her şeye rağmen) evleniyorlar.', neden: '{at the end}: filmin sonunda, nerede? {in the end}: neye vardı?', ipucu: ['Hangisi filmin **yerini** söylüyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'time', fiil: '? / time', durum: 'Patron yeni kuralı anlatıyor. Ekip kahveyle uyuyor.', diyalog: [['Patron', 'The meeting starts at nine, not ten past nine.'], ['Sen', 'OK, we’ll all be here ___.']], cevap: ['on time'],
        tani: { 'in time': 'Yetişmek değil, dokuzda orada olmak: {on time}.', 'at time': 'Kalıp {on time}.', 'in the time': 'Kalıp {on time}.' },
        tr: 'Tamam, hepimiz tam vaktinde burada oluruz.', neden: 'Söylenen saatte: {on time}. Toplantı, tren, ders: hepsi tarifeli.', ipucu: ['Dokuz diyorsa dokuz. Dakik.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora’ya hayatının en kötü yolculuğunu anlatıyorsun. Ne vaktinde kalktı, neye son anda yetiştin, sonuçta ne oldu?', diyalog: [['Nora', 'Was it that bad?'], ['Sen', '...']], 
        olcut: ['Bir {on time} ve bir {in time}.', 'Bir {at the end of} + isim.', 'Bir {in the end}: hikâyenin sonucu.'], ornek: 'The first bus left on time, but I wasn’t on it. I ran to the station and got there just in time. At the end of the platform there was a cow. A real cow! The driver waited for an hour. In the end, they gave the cow a ticket. I was home in time for breakfast.' },
      { id: 'o5', tur: 'sec', durum: 'Doğum günü pastasında mum yok. Mina çekmeceleri boşaltıyor.', diyalog: [['Ali', 'Did you find any candles?'], ['Mina', 'No. ___ we used matches!']],
        secenek: ['In the end', ['At the end', 'Neyin sonu? Belli değil. Uğraşın sonucu: {In the end}.'], ['In time', '{In time} “yetişerek” demek. “En sonunda”: {In the end}.']],
        tr: 'Hayır. En sonunda kibrit kullandık!', neden: 'Çözüm aramanın sonucu: {In the end}.', ipucu: ['Çekmeceler, dolaplar, sonunda ... kibrit.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'beginning', fiil: 'the / beginning', durum: 'Sam yeni bir kitaba başladı. Üçüncü sayfada katili öğrendi.', diyalog: [['Nora', 'Is it a good book?'], ['Sam', 'They tell you the killer’s name ___!']], cevap: ['at the beginning'],
        tani: { 'in the beginning': '{In the beginning} “başlangıçta, ilk zamanlar” der. Kitabın başı: {at the beginning}.', 'on the beginning': 'Kitabın bir ucu: {at the beginning}.', 'at beginning': '{the} gerekir: {at the beginning}.' },
        tr: 'Katilin adını en başta söylüyorlar!', neden: 'Kitabın ilk sayfalarını, belli bir ucunu söylüyorsun. {in the beginning} ise “ilk zamanlar” demek olurdu.', ipucu: ['Kitabın öbür ucu. {end} hangi edatı alıyordu?'] },
      { id: 'o7', tur: 'diz', durum: 'Ali diyetini anlatıyor. Karşısında boş bir pizza kutusu var.', tr: 'Sonuçta pizza kazandı.', parca: ['In', 'the end,', 'the pizza', 'won.'], sahte: ['At', 'of'],
        neden: '{In the end}: uzun bir savaşın sonucu. Arkasına {of} almaz, cümleye bağlanır.', ipucu: ['Ali çok direndi. Sonuç? {of} yok, yalın kalıp.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir süper kahraman hep geç kalıyor. Bir kurtarma gününü anlat: nereye vaktinde, nereye son anda, nereye hiç yetişemedi?', 
        olcut: ['{on time} ve {in time} en az birer kez.', 'Bir {at the end of} + isim.', 'Bir {in the end}: gün nasıl bitti?'], ornek: 'Captain Late is never on time. On Monday a cat was sitting in a tree. He got there just in time, but the cat jumped down and laughed. A ship was sinking at the end of the harbour. He arrived in time to say goodbye. At the beginning of the week he bought three alarm clocks. They all rang on time. He slept through them. In the end, the cat became the new hero.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşınla kaçırdığın ya da son anda yetiştiğin bir şeyi anlat: film, tren, düğün, pasta.', kariyer: 'Teslim tarihi dün olan bir işi patrona anlatan kısa bir mesaj yaz: ne vaktinde bitti, sonuçta ne yaptınız?', 
        olcut: ['{in time} ya da {just in time}.', '{on time}.', '{in the end}.'], ornek: 'The wedding started at three, on time. I started looking for my shoes at three, too. My taxi driver knew every small street. We got there just in time for the cake. At the end of the party, the bride asked who I was. It was the wrong wedding! In the end, I danced with everybody and went home happy.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir saat ile bir kapı konuşuyor. Kapı yıllardır koşan insanlara kapanıyor.', 
        olcut: ['Bir {on time}, bir {just in time}.', 'Bir {at the end of the day}.', 'Sonunda kapı ne yaptı? {in the end} ile bitir.'], ornek: 'Clock: I’m always on time. You aren’t. Door: I wait for people! Yesterday a boy got in just in time. Clock: The rule’s nine o’clock. Door: At the end of the day, he gave me a flower. Nobody gives you flowers. Clock: That’s true. Door: Go a little slower tomorrow. In the end, the clock stopped at one minute to nine. Everybody was on time.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Havaalanı tabelasında {On time}, film yorumunda {In the end ...}, mağazada {just in time for summer} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Her birinin anlamını kendi sözümle söyledim.', 'Kendi örneğimi yazdım.'], ornek: 'The airport screen says: Istanbul, 14.20, on time. It means there’s no delay. An advert says: New shoes, just in time for summer! They’re early enough. I wrote my own review: In the end, the cook was the hero. At the end of the film I was hungry.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Hurry up! I want to be home ___ to say goodnight to the children.',  secenek: ['in time', ['on time', 'Çocuklar uyumadan yetişmek: {in time to}.'], ['at the time', '“O zamanlar” demek. Yetişmek: {in time to}.']],  tr: 'Acele et! Çocuklara iyi geceler demeye yetişmek istiyorum.', neden: '{in time to} + fiil: yetişip yapmak.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'end', fiil: 'at / end', cumle: 'The bakery’s ___ our street.', cevap: ['at the end of'],  tani: { 'in the end of': 'Sokağın bir ucu: {at the end of}.', 'at the end': '{of} eksik: {at the end of our street}.', 'on the end of': 'Sokağın sonu: {at the end of}.' },  tr: 'Fırın sokağımızın sonunda.', neden: '{at the end of} + isim. Yer için de aynı.' },
      { id: 'h3', tur: 'sec', cumle: 'My salary always comes ___. The first of the month, nine o’clock.',  secenek: ['on time', ['in time', 'Söylenen günde, dakik: {on time}.'], ['at the end', 'Ayın biri, sonu değil. Dakik: {on time}.']],  tr: 'Maaşım hep vaktinde gelir. Ayın biri, saat dokuz.', neden: 'Dakik: {on time}. Tarife tuttu.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'end', fiil: 'end', cumle: 'We couldn’t choose a name. ___, we called the cat Cat.', cevap: ['In the end'],  tani: { 'at the end': 'Belirli bir şeyin sonu değil, sürecin sonucu: {In the end}.', 'in end': '{the} gerekir: {In the end}.', 'at end': 'Kalıp: {In the end}.' },  tr: 'Bir isim seçemedik. Sonunda kediye Kedi dedik.', neden: 'Sürecin sonucu: {In the end}. Uzun uzun düşündüler, buraya vardılar.' },
      { id: 'h5', tur: 'sec', cumle: 'There’s a surprise ___ of the book. Don’t read it first!',  secenek: ['at the end', ['in the end', '{in the end} arkasına {of} almaz. Kitabın sonu: {at the end of}.'], ['on time', '{on time} “dakik” demek. Kitabın sonu: {at the end}.']],  tr: 'Kitabın sonunda bir sürpriz var. Önce orayı okuma!', neden: '{of} geliyorsa {at the end}. {in the end} yalnız gezer.' },
      { id: 'h6', tur: 'diz', tr: 'İtfaiye tam zamanında geldi.', parca: ['The firefighters', 'came', 'just', 'in time.'], sahte: ['on time.', 'at time.'],  neden: 'Son anda, geç olmadan: {just in time}. {just} “kıl payı” der.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{on time}: tarifeye uymak. {in time}: geç kalmadan yetişmek.' };
      },
      function () {
        var o = R.sec(G2);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{of} + isim varsa {at the end}. Uzun uğraşın sonucuysa {in the end}.' };
      },
      function () {
        var o = R.sec(G3), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Dakik {on time}, yetişmek {in time}, son nokta {at the end of}, sonuç {in the end}.' };
      }
    ]
  });
})();
