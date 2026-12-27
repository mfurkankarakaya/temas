/* Ünite 128: by: araç, yöntem, yapan kişi */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] by, with, on */
  var G1 = {
    gunluk: [['We went to the island ___ boat.', 'by', 'with', 'Ulaşım yöntemi {by}, “-le” değil.', 'in', 'Belli bir tekne yok, yöntem var: {by boat}.', 'Adaya tekneyle gittik.'], ['She cuts her hair ___ kitchen scissors.', 'with', 'by', 'Makas elindeki alet: {with}.', 'from', 'Elindeki alet: {with}.', 'Saçını mutfak makasıyla kesiyor.'], ['There’s a new book ___ my favourite writer.', 'by', 'of', '“Yazarın kitabı” deriz, ama eserin sahibi {by} ile.', 'with', 'Yazan kişi: {by}.', 'En sevdiğim yazarın yeni bir kitabı çıkmış.'], ['I called my boss “Mum” ___ mistake.', 'by', 'with', 'Kalıp {by mistake}.', 'for', 'Kalıp {by mistake}.', 'Yanlışlıkla patronuma “anne” dedim.']],
    kariyer: [['You can book a table ___ phone.', 'by', 'with', 'Yöntem: {by phone}.', 'from', 'Yöntem: {by phone}.', 'Telefonla masa ayırtabilirsiniz.'], ['Our costs went up ___ five per cent.', 'by', 'with', 'Artışın miktarı: {by}.', 'for', 'Artışın miktarı: {by}.', 'Maliyetlerimiz yüzde beş arttı.'], ['The report was written ___ a robot!', 'by', 'of', 'Yazan kişi {by} ile: {by a robot}.', 'from', 'Yapan {by} ile gelir.', 'Raporu bir robot yazmış!'], ['Sign the form ___ a blue pen, please.', 'with', 'by', 'Kalem elindeki alet: {with}.', 'from', 'Elindeki alet: {with}.', 'Formu mavi kalemle imzalayın lütfen.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] kalıbı yaz */
  var G2 = [['The lift’s broken, so we went up ___.', '? / foot', ['on foot'], 'by foot', '{by} ailesinin kaçağı: {on foot}.', 'Asansör bozuk, yürüyerek çıktık.'], ['I put salt in my tea ___.', '? / mistake', ['by mistake'], 'with mistake', 'Kalıp {by mistake}.', 'Yanlışlıkla çayıma tuz attım.'], ['He washes his jumpers ___.', '? / hand', ['by hand'], 'with hand', 'Yöntem: {by hand}.', 'Kazaklarını elde yıkar.'], ['They crossed Europe ___.', '? / bike', ['by bike'], 'with bike', 'Ulaşım yöntemi: {by}.', 'Avrupa’yı bisikletle geçtiler.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] yöntem mi, belli araç mı? */
  var G3 = [['We’re going ___ my father’s car.', 'in', 'by', '{my father’s} var, belli bir araba: {in}.', 'with', 'Küçük aracın içinde: {in}.', 'Babamın arabasıyla gidiyoruz.'], ['They came ___ the last bus.', 'on', 'with', 'Belli bir otobüs: {on the last bus}.', 'at', 'Belli bir otobüs: {on the last bus}.', 'Son otobüsle geldiler.'], ['Do you go to work ___ car?', 'by', 'in', '{my, the} yok, yalın isim: {by car}.', 'with', 'Ulaşım yöntemi {by}.', 'İşe arabayla mı gidiyorsun?'], ['I travelled ___ a very old train.', 'on', 'at', 'Belli bir tren: {on a very old train}.', 'with', 'Belli bir tren: {on}.', 'Çok eski bir trenle yolculuk ettim.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 128,
    slogan: 'Yanlışlıkla, elle, bisikletle',
    kesif: {
      tur: 'tablo',
      giris: '{by} **yolu** söyler, {with} **elindeki aleti**, {on / in} **o belli aracı**. Aynı işi üç kez kur, araya {a, my, the} girince ne oluyor bak.',
      gruplar: [['İş', ['yolculuk', 'ödeme, kapı', 'kırılan cam']], ['Bakış', ['yol, yöntem', 'belirli şey']]],
      kur: function (s) {
        return [
          [{ parca: ['We came ', ['by', 'p-s'], ' ', ['car', 'p-ing'], '.'], tr: 'Arabayla geldik. (yöntem, yalın isim)' }, { parca: ['We came ', ['in', 'p-s'], ' ', ['my sister’s car', 'p-ing'], '.'], tr: 'Ablamın arabasıyla geldik. (belli bir araba)' }],
          [{ parca: ['I paid ', ['by', 'p-s'], ' ', ['card', 'p-ing'], '.'], tr: 'Kartla ödedim. (yöntem)' }, { parca: ['I opened the door ', ['with', 'p-s'], ' ', ['a card', 'p-ing'], '.'], tr: 'Kapıyı bir kartla açtım. (elimdeki alet)' }],
          [{ parca: ['The window was broken ', ['by', 'p-s'], ' ', ['a boy', 'p-ing'], '.'], tr: 'Cam bir çocuk tarafından kırıldı. (yapan kişi)' }, { parca: ['The window was broken ', ['with', 'p-s'], ' ', ['a ball', 'p-ing'], '.'], tr: 'Cam bir topla kırıldı. (kullanılan şey)' }]
        ][s[0]][s[1]];
      },
      sonuc: '{by} + **yalın isim**: yöntem ({by car, by card, by email, by hand}). Araya {a, the, my} girerse belli bir şeyden söz ediyorsun: {in my car, on the 7.30 bus}. Alet {with}, işi yapan ya da eserin sahibi {by}.'
    },
    ogren: {
      sezdir: 'Kapıyı ne ile açtın? {With a key.} Kapı nasıl açılır? {By hand.} Kapıyı kim açtı? {It was opened by Ece.} Türkçede “-le” ve “tarafından” bu işi paylaşır. İngilizcede {by} yöntemi ve yapanı alır, elinde tuttuğun alet {with} ile kalır.',
      mantik: [
        'Ayırt eden soru: **Elinde bir alet mi var, yolu mu anlatıyorsun?** Eline aldığın şey {with} ister: {with a knife}. Yolu ya da yapanı söylüyorsan {by}: {by car, by Ece}. İsmin önüne {a} ya da {my} koyduğun anda yöntem değil, belli bir araç olur ve {by} gider: {in my car, on a bike}.',
        'Yöntem: {by} + yalın isim. {by car, by train, by bike, by plane, by email, by phone, by card, by hand}. Yürüyerek ise {on foot}. Kaza ve rastlantı: {by mistake, by accident, by chance}. Bilerek {on purpose}.',
        'Yapan ve yaratan: {a song by Sezen Aksu, a painting by Van Gogh, bitten by a dog}. Alet: {with a knife}. Fark ve artış: {by ten per cent, taller by a centimetre}. Yer: {by the window}, “yanında, dibinde”.'
      ],
      kurulum: [
        ['Araç', 'by bus, by train', 'by + yalın isim'],
        ['Yürüyerek', 'on foot', 'tek istisna'],
        ['Belli araç', 'in my car, on the 8.15 train', 'in / on + my, the'],
        ['Yapan, yaratan', 'a film by a student', 'by + kişi'],
        ['Alet', 'with a key', 'with + alet']
      ],
      kullanim: [
        { ad: 'Nasıl gidersin?', ac: 'Yöntem söylüyorsun: isim yalın kalır.', gunluk: [['I go to school by bike.', 'Okula bisikletle gidiyorum.']], kariyer: [['She came from Ankara by train.', 'Ankara’dan trenle geldi.']] },
        { ad: 'Nasıl gönderdin, ödedin?', ac: 'E-posta, telefon, kart, el.', gunluk: [['I made this bag by hand.', 'Bu çantayı elde yaptım.']], kariyer: [['Send it by email, please.', 'E-postayla gönderin lütfen.']] },
        { ad: 'Kaza mı, bilerek mi?', ac: '{by mistake} ile {on purpose} birbirinin tersi.', gunluk: [['I took your coat by mistake.', 'Yanlışlıkla senin paltonu aldım.']], kariyer: [['We found this shop by chance.', 'Bu dükkânı tesadüfen bulduk.']] },
        { ad: 'Kimin eseri?', ac: 'Şarkı, kitap, film, resim: {by} + kişi.', gunluk: [['It’s a poem by my grandfather.', 'Dedemin bir şiiri.']], kariyer: [['The new logo’s by a young artist.', 'Yeni logo genç bir sanatçının.']] },
        { ad: 'Ne kadar fark?', ac: 'Artış ve farkta {by}.', gunluk: [['We missed the bus by a minute.', 'Otobüsü bir dakikayla kaçırdık.']], kariyer: [['Prices went up by ten per cent.', 'Fiyatlar yüzde on arttı.']] }
      ],
      yazim: [
        ['by hand / handmade', 'İkisi de elde yapılmış. handmade sıfat: a handmade bag.'],
        ['by the way', 'Yolla ilgisi yok: “bu arada”. By the way, happy birthday!']
      ],
      tuzaklar: [
        { yanlis: 'We went there with bus.', dogru: 'We went there by bus.', neden: '“Otobüsle”deki “-le” {with} çağırır. Ulaşım yöntemi {by}, araya {the} de girmez.' },
        { yanlis: 'I go to work by foot.', dogru: 'I go to work on foot.', neden: '{by} ailesinin tek kaçağı: {on foot}. Konuşurken {I walk to work} daha da doğal.' },
        { yanlis: 'He came by his car.', dogru: 'He came in his car.', neden: '{his} girdi, belli bir araba oldu: {in his car}. {by car} yalın kalır.' },
        { yanlis: 'She cut the bread by a knife.', dogru: 'She cut the bread with a knife.', neden: 'Bıçak elinde tuttuğun alet: {with}. {by} dersen ekmeği bıçak kesmiş olur!' },
        { yanlis: 'I’m sorry, I did it with mistake.', dogru: 'I’m sorry, I did it by mistake.', neden: '“Yanlışlıkla” kalıbı {by mistake}. Kazayla {by accident}, tesadüfen {by chance}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Ali’nin elinde senin telefonun var, yüzü kıpkırmızı. Ne diyor?', dinle: 'Sorry! I took it by mistake.',
        secenek: ['Yanlışlıkla aldım.', ['Bir hata bulduğum için aldım.', 'Hata bulmak {find a mistake} olurdu. {by mistake}: istemeden.'], ['Bilerek, şaka olsun diye aldım.', 'Bilerek {on purpose}. {by mistake} tam tersi.']],
        tr: 'Kusura bakma, yanlışlıkla aldım.', neden: '{by mistake} “istemeden, karıştırarak” demek. Ali telefonu çalmadı, kendisininki sandı.', ipucu: ['{Sorry} dedi: ne için özür diliyor?', 'Tersi {on purpose}.'] },
      { id: 'n2', tur: 'sec', durum: 'Nora yola çıkıyor, elinde bilet yok, sırtında çanta var.', cumle: 'It’s a long way. Are you going ___ train or bus?',
        secenek: ['by', ['with', '“Trenle”deki “-le” {with} değil. Ulaşım yöntemi {by}.'], ['in', 'Belli bir tren değil, yöntem: {by train}.']],
        tr: 'Yol uzun. Trenle mi gidiyorsun, otobüsle mi?', neden: 'Ulaşım yöntemi: {by} + yalın isim, {the} yok.', ipucu: ['İsmin önünde {a} ya da {the} var mı?', 'Yöntem kelimesi iki harfli.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'foot', fiil: '? / foot', durum: 'Otobüs grevde. Sen iş yerine terlemiş ama gururlu girdin.', cumle: 'I came ___ today. Eight kilometres!', cevap: ['on foot'],
        tani: { 'by foot': '{by} ailesinin kaçağı: {on foot}.', 'with foot': '“Yürüyerek”: {on foot}.', 'by feet': '“Yürüyerek”: {on foot}, tekil.' },
        tr: 'Bugün yürüyerek geldim. Sekiz kilometre!', neden: '{by bus, by car}, ama {on foot}. Tek istisna bu.', ipucu: ['{by} burada çalışmıyor.', 'Ayağın yerin üstünde: iki harfli kelime.'] },
      { id: 'n4', tur: 'diz', durum: 'Ece yeni bir fincan takımı gösteriyor. Hepsi biraz yamuk.', tr: 'Bunları komşum elde yaptı.', parca: ['My neighbour', 'made these', 'by', 'hand.'], sahte: ['with', 'the hand.'],
        neden: 'Yöntem: {by hand}, isim yalın kalır.', ipucu: ['Yöntem söyleniyor: {the} yok.', '“Elle”deki ek seni {with}’e götürmesin.'] },
      { id: 'n5', tur: 'sec', durum: 'Konserden sonra Sam programı katlıyor. Son parça hâlâ kulağında.', cumle: 'It’s a beautiful song ___ a very young singer.',
        secenek: ['by', ['of', '“Şarkıcının şarkısı” {of} çağırır. Eserin sahibi {by} ile.'], ['with', '{with} yanında kim olduğunu söyler. Eserin sahibi: {by}.']],
        tr: 'Çok genç bir şarkıcının güzel bir şarkısı.', neden: 'Kitap, şarkı, film, resim: yaratanı {by} söyler.', ipucu: ['Şarkıyı kim yaptı?', 'Edilgende yapanı da bu kelime söyler.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'accident', fiil: '? / accident', durum: 'Sınıfın camı kırık. Öğretmen ellerini beline koymuş, sen önündesin.', cumle: 'It wasn’t on purpose! It happened ___.', cevap: ['by accident'],
        tani: { 'by mistake': 'Anlamı yakın. Verilen kelimeyle: {by accident}.', 'on accident': 'ABD’de duyarsın. Kalıbın yaygın hâli {by accident}.', 'with accident': 'Kazayla: {by accident}.', 'in accident': 'Kazayla: {by accident}.' },
        tr: 'Bilerek olmadı! Kazayla oldu.', neden: '{by accident, by mistake, by chance}: istemeden olan her şey.', ipucu: ['{on purpose} ifadesinin tam tersi.', 'Yöntem ve rastlantı aynı kelimeyi alır.'] },
      { id: 'n7', tur: 'sec', durum: 'Kapı kilitli, anahtar içeride. Kerem saçından bir toka çıkardı.', cumle: 'He opened the door ___ a hairpin!',
        secenek: ['with', ['by', '{by} dersen kapıyı toka kendi açmış olur! Alet: {with}.'], ['from', '{from} bir çıkış noktası söyler. Elindeki alet: {with}.']],
        tr: 'Kapıyı bir saç tokasıyla açtı!', neden: 'Elinde tuttuğun alet: {with a key, with a knife}.', ipucu: ['Tokayı kim tutuyor?', 'Yöntem değil, elindeki somut şey.'] },
      { id: 'n8', tur: 'diz', durum: 'Haber sunucusu grafiği gösteriyor. Ok yukarı bakıyor.', tr: 'Biletler yüzde yirmi pahalandı.', parca: ['Ticket prices', 'went up', 'by', 'twenty per cent.'], sahte: ['with', 'for'],
        neden: '{by} iki değer arasındaki farkı söyler: ne kadar arttı? {to} ise vardığı yeri söylerdi.', ipucu: ['Ne kadar arttığını söyleyen kelime.', 'Oku çizen fiil önce, miktar sonra.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'card', fiil: '? / card', durum: 'Kasada sıra uzun. Kasiyer elini uzattı, sen cebini yokluyorsun.', diyalog: [['Kasiyer', 'Cash?'], ['Sen', 'No, can I pay ___? I’ve left my wallet at home.']], cevap: ['by card', 'with my card', 'with a card', 'by credit card'],
        tani: { 'with card': 'Yöntem: {by card}. Elindeki kartı söyleyeceksen {with my card}.', 'in card': '{in cash}, ama {by card}.', 'by the card': '{by} yalın isim alır: {by card}.' },
        tr: 'Hayır, kartla ödeyebilir miyim? Cüzdanımı evde unuttum.', neden: '{by card}, {in cash}: iki ödeme, iki edat.', ipucu: ['{by car} ile bir harf farkı var.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Mahkemede iki tanık. Hâkim gözlüğünü çıkardı.', diyalog: [['Mina', 'He was hit by an umbrella.'], ['Kerem', 'He was hit with an umbrella.']],
        secenek: ['Mina şemsiye kendi çarptı diyor, Kerem biri şemsiyeyle vurdu diyor.', ['Kerem şemsiye kendi çarptı diyor, Mina biri şemsiyeyle vurdu diyor.', '{by}: işi yapan. Mina’ya göre suçlu şemsiye.'], ['İkisi de adamın şemsiyesini çaldırdığını söylüyor.', 'Çalmak {steal}. İki cümlede de adama bir şey çarpıyor.']],
        tr: 'Mina: Adama bir şemsiye çarptı. Kerem: Adama şemsiyeyle vurdular.', neden: '{by}: işi yapan. {with}: kullanılan alet.', ipucu: ['Rüzgâr kimin hikâyesinde suçlu?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'Sam', fiil: 'Sam’s / car', durum: 'İki iş arkadaşı konferansa nasıl gideceğini konuşuyor.', diyalog: [['Ali', 'Are you going by car?'], ['Ece', 'Yes, but not mine. We’re going ___.']], cevap: ['in Sam’s car'],
        tani: { 'by sam s car': 'Belli bir araba: {in Sam’s car}.', 'by sam is car': 'Belli bir araba: {in Sam’s car}. {by} yalın isim ister.', 'with sam is car': 'Küçük aracın içinde: {in Sam’s car}.', 'on sam is car': 'Çatıda değil: {in Sam’s car}.' },
        tr: 'Evet, ama benimkiyle değil. Sam’in arabasıyla gidiyoruz.', neden: '{by car} yöntem, {in Sam’s car} belli bir araba.', ipucu: ['Araba artık belli birinin. {by} geri çekilir.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sana gelen tuhaf paketi soruyor. Kim yaptı, nasıl geldi, nasıl açtın? Anlat.', diyalog: [['Nora', 'What’s in the box?'], ['Sen', '...']], 
        olcut: ['Bir yöntem: {by email, by bike, by hand}.', 'Bir {by mistake} ya da {by accident}.', 'Bir {with} + alet ve bir {by} + kişi.'], ornek: 'It came by bike this morning. The man left it here by mistake, but I opened it. I used a knife, because I couldn’t open it with my hands. Inside there was a painting by a child. It was a green horse! There was a letter, too. It was written by hand. I sent her a message by email. She said, “That’s my brother, not a horse.”' },
      { id: 'o5', tur: 'sec', durum: 'Kitapçıda sevdiğin yazarın yeni kitabı çıkmış. Mina arka kapağı okuyor.', diyalog: [['Mina', 'Who’s it ___?'], ['Sen', 'Look, it’s on the cover!']],
        secenek: ['by', ['with', '{with} yanında kim olduğunu söyler. Yazarı: {by}.'], ['of', '“-in kitabı” deriz, ama eserin sahibi {by} ile.']],
        tr: 'Kimin eseri? — Bak, kapakta yazıyor!', neden: '{Who’s it by?}: yazarı, yönetmeni, bestecisi kim?', ipucu: ['Kitabı kim yazdı? Edat sorunun sonunda kalır.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'centimetre', fiil: 'one / centimetre', durum: 'Koşunun sonu. Kerem ile Deniz yan yana, hakem ekranı izliyor.', diyalog: [['Hakem', 'Deniz won!'], ['Kerem', 'What? By how much?'], ['Hakem', '___!']], cevap: ['By one centimetre', 'By a centimetre'],
        tani: { 'with one centimetre': 'Farkın miktarı: {By one centimetre}.', 'one centimetre': 'Soru {By how much?} Cevap da {By} ile.', 'for one centimetre': 'Farkın miktarı: {By one centimetre}.' },
        tr: 'Bir santimle!', neden: 'Farkın miktarı: {by}. {We missed it by a minute.}', ipucu: ['Soruyu oku: {By how much?}'] },
      { id: 'o7', tur: 'diz', durum: 'Mina fotoğraf albümünü açtı. Pencerenin dibinde bir koltuk var.', tr: 'Ninem hep pencerenin yanında oturur.', parca: ['My grandmother', 'always sits', 'by', 'the window.'], sahte: ['with', 'of'],
        neden: 'Yer olarak {by}: “yanında, dibinde”. {next to} ile yakın.', ipucu: ['“Yanında, dibinde” diyen iki harfli kelime.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir hırsız her şeyi yanlış yapıyor. Müzeye nasıl gitti, kapıyı neyle açtı, neyi yanlışlıkla aldı? Anlat.', 
        olcut: ['İki yöntem: {by bus, by hand, by email}.', 'Bir {by mistake} ya da {by accident}.', 'Bir {with} + alet, bir {by} + sanatçı.'], ornek: 'The thief went to the museum by bus, because his car was at the garage. He opened the window with a spoon. It took four hours. He wanted a painting by a famous artist. By mistake he took the fire instructions. He came home on foot and put them on the wall. They were stolen by his brother the next day. The brother was caught by accident. In court, everybody asked about the spoon.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına komik bir yolculuğunu anlat: neyle gittin, neyi yanlışlıkla yaptın, kimin yanında oturdun?', kariyer: 'Müşteriye bir sipariş mesajı yaz: ürünü kim, nasıl yaptı, nasıl gönderiyorsunuz, nasıl ödeyecekler?', 
        olcut: ['En az iki yöntem: {by ...}.', 'Bir {by mistake, by chance} ya da {on foot}.', 'Bir {by} + yapan kişi.'], ornek: 'Hello! Your chair’s ready. It was made by hand in Mardin. The drawing on the back is by our youngest artist, Deniz. She’s nine. We’ll send the chair by train on Tuesday. You can pay by card or in cash. By the way, we sent you two chairs by mistake last month. Please keep them! Your cat probably likes them by now.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir bisiklet ile bir uçak yarışıyor. Kim kimi, neyle, ne kadar farkla geçti?', 
        olcut: ['Bir {by} + araç, bir {on foot}.', 'Bir fark: {by a minute, by a metre}.', 'Bir {by accident} ya da {by chance}.'], ornek: 'Plane: Everybody travels by plane now. Bike: Not to the bakery. Plane: I can beat you by an hour! Bike: OK, let’s race to the bakery. The plane flew over the town and couldn’t stop. By accident it went to Paris. The bike arrived first. An old man came second, on foot. He won the bread. The plane lost by two countries.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Afişte {a film by}, kutuda {made by hand}, sitede {pay by card} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Yöntem mi, yapan mı, fark mı, söyledim.', 'Kendi afişimi yazdım.'], ornek: 'On a poster I read: A film by two sisters. It tells us who made it. A soap box says: Made by hand. That’s the method. A shop door says: Pay by card only. My own poster: A concert by my neighbours, with spoons! Come by bus or on foot. Please don’t come by accident.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I met my best friend ___ chance on a boat.',  secenek: ['by', ['with', 'Rastlantı kalıbı: {by chance}.'], ['on', '{on purpose}, ama {by chance}.']],  tr: 'En iyi arkadaşımla bir teknede tesadüfen tanıştım.', neden: '{by chance, by accident, by mistake}: istemeden olanlar.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'email', fiil: '? / email', cumle: 'Please send it ___.', cevap: ['by email'],  tani: { 'with email': 'Yöntem: {by email}.', 'by the email': '{by} yalın isim alır: {by email}.', 'from email': 'Yöntem: {by email}.' },  tr: 'Lütfen e-postayla gönderin.', neden: 'Yöntem: {by email, by post, by phone}. İsim yalın.' },
      { id: 'h3', tur: 'sec', cumle: 'Eat your soup ___ a spoon, not with your fingers!',  secenek: ['with', ['by', 'Kaşık elindeki alet: {with a spoon}.'], ['in', 'Kaşık elindeki alet: {with a spoon}.']],  tr: 'Çorbanı kaşıkla iç, parmaklarınla değil!', neden: 'Alet {with}. Cümlenin sonundaki {with your fingers} de öyle.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'duck', fiil: 'a / duck', cumle: 'He was bitten ___!', cevap: ['by a duck'],  tani: { 'with a duck': 'Ördeği eline alıp vurmadılar! Yapan: {by a duck}.', 'from a duck': '“Tarafından” {by}: {by a duck}.', 'by duck': '{a} gerekir: {by a duck}.' },  tr: 'Onu bir ördek ısırdı!', neden: 'Edilgende işi yapan {by} ile gelir. Alet olsaydı {with}.' },
      { id: 'h5', tur: 'sec', cumle: 'I’m sitting ___ the fire with a cup of tea.',  secenek: ['by', ['with', '{with} yanındaki kişi için. Ateşin başında: {by the fire}.'], ['for', '{for} yer söylemez. “Başında, yanında”: {by}.']],  tr: 'Bir fincan çayla ateşin başında oturuyorum.', neden: 'Yer olarak {by}: “yanında, başında”. {next to} ile yakın.' },
      { id: 'h6', tur: 'diz', tr: 'Partiye taksiyle geldi.', parca: ['He came', 'to the party', 'by', 'taxi.'], sahte: ['with', 'a taxi.'],  neden: 'Yöntem: {by taxi}. {in a taxi} de olur, ama araya {a} girer.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Yöntem ve yapan {by}, elindeki alet {with}, yürüyerek {on foot}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{by} + yalın isim. Tek istisna {on foot}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{a, the, my} girince {by} çekilir: {in my car, on the last bus}.' };
      }
    ]
  });
})();
