/* Ünite 123: in, at, on: yer 1 */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] in, on, at */
  var G1 = {
    gunluk: [['There’s a big clock ___ the wall.', 'on', 'in', 'Saat duvarın yüzeyinde: {on}.', 'at', 'Saat duvarın yüzeyinde: {on}.', 'Duvarda büyük bir saat var.'], ['Your socks are ___ the washing machine.', 'in', 'on', 'Makinenin içinde: {in}.', 'at', 'Makinenin içinde: {in}.', 'Çorapların çamaşır makinesinde.'], ['Someone’s waiting for you ___ the bus stop.', 'at', 'in', 'Durak bir nokta: {at}.', 'on', 'Durak bir nokta: {at}.', 'Otobüs durağında biri seni bekliyor.'], ['There’s a cow ___ our garden!', 'in', 'on', 'Bahçenin sınırları var: {in}.', 'at', 'Bahçenin sınırları var: {in}.', 'Bahçemizde bir inek var!']],
    kariyer: [['The meeting room is ___ the second floor.', 'on', 'in', 'Kat bir yüzey: {on}.', 'at', 'Kat bir yüzey: {on}.', 'Toplantı odası ikinci katta.'], ['Your photo’s ___ page three.', 'on', 'in', 'Sayfa bir yüzey: {on}.', 'at', 'Sayfa bir yüzey: {on}.', 'Fotoğrafın üçüncü sayfada.'], ['The contract’s ___ this envelope.', 'in', 'at', 'Zarfın içinde: {in}.', 'to', '{to} gidiş söyler. Zarfın içinde: {in}.', 'Sözleşme bu zarfta.'], ['The driver’s ___ the front door.', 'at', 'in', 'Kapının önünde bir nokta: {at}.', 'of', '{of} yer söylemez. Kapının önünde: {at}.', 'Şoför ön kapıda.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] yer kalıpları */
  var G2 = [['There’s a spider ___.', 'the / ceiling', ['on the ceiling'], 'in the ceiling', 'Tavan bir yüzey: {on}.', 'Tavanda bir örümcek var.'], ['Who’s the girl ___?', 'the / photo', ['in the photo'], 'on the photo', 'Fotoğraf içine bakılan bir sahne: {in}.', 'Fotoğraftaki kız kim?'], ['My room’s ___.', 'the / first floor', ['on the first floor'], 'in the first floor', 'Kat bir yüzey: {on}.', 'Odam birinci katta.'], ['You’ve got ketchup ___.', 'your / nose', ['on your nose'], 'in your nose', 'Burnun yüzeyinde: {on}.', 'Burnunda ketçap var.'], ['We keep the milk ___.', 'the / fridge', ['in the fridge'], 'at the fridge', 'Dolabın içinde: {in}.', 'Sütü buzdolabında tutarız.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] aynı yer, başka bakış */
  var G3 = [['Read the note ___ the door before you knock.', 'on', 'in', 'Not kapının yüzeyine yapışık: {on}.', 'at', 'Not yüzeyde: {on}. {at the door} önünde duran kişi için.', 'Çalmadan önce kapıdaki notu oku.'], ['There’s a hole ___ my sock.', 'in', 'at', 'Delik çorabın içinde: {in}.', 'to', '{to} gidiş söyler. Delik {in} ister.', 'Çorabımda bir delik var.'], ['There was a big fish ___ the middle of the pool.', 'in', 'on', 'Kalıp: {in the middle of}.', 'at', 'Kalıp: {in the middle of}.', 'Havuzun ortasında büyük bir balık vardı.'], ['Sit ___ the table and eat your soup.', 'at', 'in', '{in the table} masanın içi olurdu! Başında: {at}.', 'to', '{to} gidiş söyler. Masanın başında: {at}.', 'Masaya otur da çorbanı iç.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 123,
    slogan: 'Kutuda, kapıda, duvarda',
    kesif: {
      tur: 'tablo',
      giris: 'Kedi kayıp. Üç kelimeyle üç ayrı bakış: **içinde**, **üstünde**, **noktasında**. Yeri ve bakışı değiştir, kedi nereye gidiyor?',
      gruplar: [['Bakış', ['in', 'on', 'at']], ['Nerede?', ['kutu', 'duvar', 'kapı']]],
      kur: function (s) {
        return [
          [{ parca: ['The cat’s ', ['in', 'p-s'], ' ', ['the box', 'p-ing'], '.'], tr: 'Kedi kutunun içinde.' }, { parca: ['There’s a hole ', ['in', 'p-s'], ' ', ['the wall', 'p-ing'], '. The cat’s there!'], tr: 'Duvarın içinde bir delik var. Kedi orada!' }, { parca: ['The key’s ', ['in', 'p-s'], ' ', ['the door', 'p-ing'], '. The cat can’t use it.'], tr: 'Anahtar kapının içinde, kilitte. Kedi onu kullanamaz.' }],
          [{ parca: ['The cat’s ', ['on', 'p-s'], ' ', ['the box', 'p-ing'], '.'], tr: 'Kedi kutunun üstünde.' }, { parca: ['The cat’s picture is ', ['on', 'p-s'], ' ', ['the wall', 'p-ing'], '.'], tr: 'Kedinin resmi duvarda asılı.' }, { parca: ['There’s a note ', ['on', 'p-s'], ' ', ['the door', 'p-ing'], ': “Lost cat”.'], tr: 'Kapının üstünde bir not var: “Kayıp kedi”.' }],
          [{ parca: ['The cat’s sitting ', ['at', 'p-s'], ' ', ['the box', 'p-ing'], ', waiting.'], tr: 'Kedi kutunun başında bekliyor. (az duyulur)' }, { parca: ['The cat’s looking ', ['at', 'p-s'], ' ', ['the wall', 'p-ing'], '.'], tr: 'Kedi duvara bakıyor. (yer değil, yön)' }, { parca: ['The cat’s ', ['at', 'p-s'], ' ', ['the door', 'p-ing'], '. Let her in!'], tr: 'Kedi kapının önünde. İçeri al!' }]
        ][s[0]][s[1]];
      },
      sonuc: '{in}: bir hacmin **içinde**. {on}: bir **yüzeye** değiyor, duvar ve tavan da dahil. {at}: bir **noktada**, yanında, başında. Türkçede hepsi “-de”: {in the box, on the wall, at the door}.'
    },
    ogren: {
      sezdir: '“Kapıda” dedin. Not mu yapıştırılmış, misafir mi bekliyor, anahtar mı unutulmuş? Türkçede hepsi “kapıda”. İngilizce üç ayrı resim çizer: {on the door} yapışık, {at the door} önünde, {in the door} kilidin içinde. Kelimeyi seçmeden önce resmi gör.',
      mantik: [
        'Ayırt eden soru: **Çevrili bir alan mı, dokunduğun bir yüzey mi, haritada bir nokta mı?** Üç cevap, üç kelime: {in, on, at}. Aynı yer için cevap değişebilir; çünkü değişen yer değil, senin bakışın.',
        '{in}: sınırları olan yer: {in the box, in the garden, in Ankara, in the water}. {on}: yüzey, çizgi, kat: {on the table, on the wall, on the ceiling, on the second floor}. {at}: nokta, buluşma yeri, kenar: {at the bus stop, at the door, at the traffic lights}.',
        'Aynı yer bakışa göre değişir: {in the shop} dükkânın içinde, {at the shop} alışverişte. {There’s a dirty mark on the wall}, ama {a hole in the wall}. Sayfa, tişört ve burun yüzeydir: {on page 7, on your nose}.'
      ],
      kurulum: [
        ['İçinde', 'in the kitchen', 'in + sınırlı alan'],
        ['Yüzeyde', 'on the wall', 'on + yüzey'],
        ['Noktada', 'at the bus stop', 'at + nokta'],
        ['Kat', 'on the first floor', 'on + kat'],
        ['Sayfa', 'on page seven', 'on + sayfa']
      ],
      kullanim: [
        { ad: 'İçinde ne var?', ac: 'Oda, kutu, çanta, su, ülke.', gunluk: [['There’s a spider in the bath!', 'Küvette örümcek var!']], kariyer: [['Your report’s in my bag.', 'Raporun çantamda.']] },
        { ad: 'Yüzeyde ne var?', ac: 'Masa, duvar, tavan, sayfa, vücut.', gunluk: [['You’ve got chocolate on your nose.', 'Burnunda çikolata var.']], kariyer: [['Sign on the last page, please.', 'Lütfen son sayfayı imzalayın.']] },
        { ad: 'Nerede bekliyorsun?', ac: 'Durak, kapı, köşe, ışıklar: {at}.', gunluk: [['I’m waiting at the bus stop.', 'Otobüs durağında bekliyorum.']], kariyer: [['There’s somebody at reception for you.', 'Resepsiyonda seni bekleyen biri var.']] },
        { ad: 'Kaçıncı kat?', ac: 'Katı üstünde durduğun bir yüzey gibi düşün; bu yüzden {in} değil {on}.', gunluk: [['We live on the third floor.', 'Üçüncü katta oturuyoruz.']], kariyer: [['The kitchen’s on the top floor.', 'Mutfak en üst katta.']] },
        { ad: 'Aynı yer, iki bakış', ac: 'İçeride mi, orada mı?', gunluk: [['It’s raining. Wait in the shop.', 'Yağmur yağıyor. Dükkânın içinde bekle.']], kariyer: [['He’s at the shop. He’ll be back soon.', 'Dükkâna gitti. Birazdan döner.']] }
      ],
      yazim: [
        ['first floor', 'İngiltere’de girişin üstündeki kat. Giriş katı ground floor. ABD’de first floor giriş katıdır.'],
        ['on top of', 'Bir şeyin tepesinde: on top of the fridge.']
      ],
      tuzaklar: [
        { yanlis: 'There’s a fly in the ceiling.', dogru: 'There’s a fly on the ceiling.', neden: 'Tavan bir yüzey. Sinek içine girmedi, üstüne kondu: {on}.' },
        { yanlis: 'She’s waiting in the bus stop.', dogru: 'She’s waiting at the bus stop.', neden: 'Durak haritada bir nokta. İçine girilen bir kutu değil: {at}.' },
        { yanlis: 'We live at the fifth floor.', dogru: 'We live on the fifth floor.', neden: 'Kat, üstünde durulan bir yüzey: {on the fifth floor}.' },
        { yanlis: 'Who’s that man on the photo?', dogru: 'Who’s that man in the photo?', neden: 'Fotoğraf, resim, film içine bakılan bir dünya: {in the photo}. Tozu ise {on} olur!' },
        { yanlis: 'The answer’s in page nine.', dogru: 'The answer’s on page nine.', neden: 'Kitap {in}, sayfa {on}: {in the book, on page nine}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Nora mutfaktan sesleniyor. Sen ayakkabını arıyorsun. Ne dedi?', dinle: 'There’s somebody at the door!',
        secenek: ['Kapıda biri var!', ['Kapının üstünde bir şey asılı!', 'Asılı olsaydı {on the door} derdi. {at the door}: kapının önünde.'], ['Kapıda bir delik var!', 'Delik {in the door} olurdu. {somebody} bir insan.']],
        tr: 'Kapıda biri var!', neden: '{at the door}: kapının önünde, bir noktada.', ipucu: ['Kapı çaldı mı, yoksa kâğıt mı yapıştırıldı?', '{at} bir noktayı gösterir.'] },
      { id: 'n2', tur: 'sec', durum: 'Duş alacaksın ama havlu yerinde yok. Aynaya bakıyorsun.', cumle: 'There’s a message for you ___ the mirror.',
        secenek: ['on', ['in', '{in the mirror} yansımanı görürsün. Yazı yüzeyde: {on the mirror}.'], ['at', '{at} bir nokta söyler. Yazı yüzeyin üstünde: {on}.']],
        tr: 'Aynada sana bir mesaj var.', neden: 'Yazı aynanın içinde değil, dokunduğun yüzeyinde. Yüzey {on} ister; {in the mirror} yansımadır.', ipucu: ['Rujla yazılmış olabilir.', 'Aynanın içinde sen varsın, üstünde yazı.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'stop', fiil: 'the bus stop', durum: 'Sam telefonda, rüzgâr uğulduyor. Yarım saattir aynı yerdesiniz.', cumle: 'We’re ___. Where’s the bus?', cevap: ['at the bus stop'],
        tani: { 'in the bus stop': 'Durak bir nokta: {at the bus stop}.', 'on the bus stop': 'Durağın üstüne çıkmadınız: {at the bus stop}.', 'at bus stop': '{the} gerekir: {at the bus stop}.' },
        tr: 'Otobüs durağındayız. Otobüs nerede?', neden: 'Durak haritada bir nokta: {at}. {at the corner, at the station} de öyle.', ipucu: ['İçine girilen bir oda değil.', 'Buluşma yerlerinin kelimesi.'] },
      { id: 'n4', tur: 'diz', durum: 'Emlakçı asansörü gösteriyor. Asansör çalışmıyor.', tr: 'Daire dokuzuncu katta.', parca: ['The flat’s', 'on', 'the ninth', 'floor.'], sahte: ['at', 'in'],
        neden: 'Kat bir yüzeydir: {on the ninth floor}. Üstünde yürürsün, içine girmezsin.', ipucu: ['Katın üstünde mi durursun, içinde mi?', 'Merdiven çıkacaksın: yüzey yüzey.'] },
      { id: 'n5', tur: 'sec', durum: 'Kahvaltı masası. Kerem kaşığını bardağa daldırdı ve durdu.', cumle: 'There’s a bee ___ my tea!',
        secenek: ['in', ['on', 'Yüzse bile çayın içinde: {in my tea}.'], ['at', '{at} nokta söyler. Arı çayın içinde: {in}.']],
        tr: 'Çayımda arı var!', neden: 'Sıvının içi: {in}. Su, süt, çorba: hepsinde {in}.', ipucu: ['Bardak bir kap.', 'Arı pek mutlu değil.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'page', fiil: 'page / forty', durum: 'Öğretmen tahtaya vurdu. Herkes kitabı karıştırıyor.', cumle: 'The exercise is ___.', cevap: ['on page forty'],
        tani: { 'in page forty': 'Sayfa bir yüzey: {on page forty}.', 'at page forty': 'Alıştırma sayfanın üstünde: {on page forty}.', 'on the page forty': 'Sayfa numarası {the} almaz: {on page forty}.' },
        tr: 'Alıştırma kırkıncı sayfada.', neden: 'Sayfa yüzeydir, numarası {the} almaz. {in the book, on page forty}.', ipucu: ['Kitabın içinde, sayfanın ...', 'Üç kelime. {the} yok.'] },
      { id: 'n7', tur: 'sec', durum: 'Eski aile albümü. Bıyıklı amca kameraya bakmıyor.', cumle: 'Who’s the man ___ this photo?',
        secenek: ['in', ['on', 'Fotoğraf içine bakılan bir sahne: {in the photo}. {on} dersen fotoğrafın üstünde oturur!'], ['at', 'Fotoğrafın içindeki kişi: {in}.']],
        tr: 'Bu fotoğraftaki adam kim?', neden: 'Resim, fotoğraf, film: {in}. {in the picture, in the film} de öyle.', ipucu: ['Fotoğraf küçük bir dünya, sen içine bakıyorsun.', 'Üstüne yapışan toz {on} olurdu.'] },
      { id: 'n8', tur: 'diz', durum: 'Bebeğin yüzü değişmiş. Annesi fotoğraf çekiyor.', tr: 'Yüzünün her yerinde yoğurt var.', parca: ['There’s yoghurt', 'all over', 'his face.'], sahte: ['in', 'at'],
        neden: '{all over}: “her yerinde”, yüzeyi kaplayan {on}un büyüğü. Masanın her yeri: {all over the table}.', ipucu: ['“Her yerinde”: iki kelimelik kalıp.', 'Edatlardan yalnızca biri yüzeyi tamamen kaplar.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'door', fiil: 'the / door', durum: 'Nora anahtarını arıyor. Sen kapıya bakıp gülüyorsun.', diyalog: [['Nora', 'Where are my keys?'], ['Sen', 'They’re still ___!']], cevap: ['in the door'],
        tani: { 'on the door': 'Yapışık değil, kilidin içinde: {in the door}.', 'at the door': 'Kapının önünde değil, kilidin içinde: {in the door}.', 'in door': '{the} gerekir: {in the door}.' },
        tr: 'Hâlâ kapının üzerinde!', neden: 'Anahtar kilidin içinde: {in the door}. {on the door} ise yapıştırılmış bir not.', ipucu: ['Türkçede “kapının üstünde” deriz. Resme bak: anahtar nerede?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Kahvecide buluşacaksınız. İki arkadaşından aynı anda mesaj geldi.', diyalog: [['Mina', 'I’m in the cafe.'], ['Sam', 'I’m at the traffic lights.']],
        secenek: ['Mina içeride oturuyor, Sam ışıkların yanında.', ['Sam içeride oturuyor, Mina ışıkların yanında.', '{in the cafe}: kafenin içinde. Bunu yazan Mina.'], ['Mina kafenin çatısında, Sam lambanın içinde.', 'Çatı {on the roof} olurdu. {at}: ışıkların yanında, o noktada.']],
        tr: 'Mina: Kafedeyim. Sam: Işıklardayım.', neden: '{in}: içeride. {at}: o noktada, yanında.', ipucu: ['Hangisinin elinde kahve olabilir?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'neck', fiil: 'your / neck', durum: 'Doktor seni muayene ediyor. Boynundaki şeyi görünce kaşları kalktı.', diyalog: [['Doktor', 'What’s that ___?'], ['Sen', 'Oh! It’s just a sticker. My daughter did it.']], cevap: ['on your neck'],
        tani: { 'in your neck': 'Yapışkan boynun içinde değil, üstünde: {on your neck}.', 'at your neck': 'Vücut bir yüzey: {on your neck}.', 'on neck': 'Kimin boynu? {on your neck}.' },
        tr: 'Boynundaki ne? — Ah, yalnızca bir çıkartma. Kızım yaptı.', neden: 'Vücudun yüzeyi: {on your neck}.', ipucu: ['Çıkartma bir yüzeye yapışır.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora evinde kayıp eşyayı arıyor: gözlük, kedi, uzaktan kumanda. Ona nerelere bakacağını söyle.', diyalog: [['Nora', 'I can’t find anything!'], ['Sen', '...']], 
        olcut: ['En az bir {in}, bir {on}, bir {at}.', 'Bir kat ya da sayfa: {on the ... floor, on page ...}.', 'En az bir eşya komik bir yerde bulunsun.'], ornek: 'Look on the sofa first. Your glasses are always there. The cat’s probably in the washing machine, so open it slowly. Is there anything at the front door? The remote’s in the fridge, next to the cheese! My notes are on page ten of that blue book. I know, because I lost my phone in the freezer once.' },
      { id: 'o5', tur: 'sec', durum: 'Taksi şoförü camı indirdi. Sen iki elin poşetle dolu.', diyalog: [['Şoför', 'Where shall I stop?'], ['Sen', '___ the end of the street, please.']],
        secenek: ['At', ['In', 'Sokağın ucu bir nokta: {At the end}.'], ['On', 'Sokağın ucu bir nokta, yüzey değil: {At}.']],
        tr: 'Sokağın sonunda, lütfen.', neden: 'Uç bir nokta: {at the end of the street}. {at the top, at the bottom} de uç.', ipucu: ['Uzun bir çizginin ucu: nokta.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'wall', fiil: 'the / wall', durum: 'Yeni müdür boş duvarı gösteriyor. Elinde çekiç var.', diyalog: [['Müdür', 'This room’s a bit sad.'], ['Ece', 'Let’s put some pictures ___!']], cevap: ['on the wall', 'on the walls'],
        tani: { 'in the wall': 'Resim duvarın içine girmez, yüzeyine asılır: {on the wall}.', 'at the wall': 'Yüzeye asılır: {on the wall}.', 'on wall': '{the} gerekir: {on the wall}.' },
        tr: 'Duvara birkaç resim asalım!', neden: 'Duvar bir yüzey: {on the wall}.', ipucu: ['Çivi {in}, resim ...'] },
      { id: 'o7', tur: 'diz', durum: 'Kaptan elini gözüne siper etti. Sam balığa çıkmış, pişman.', tr: 'Gölün ortasında bir ada var.', parca: ['There’s an island', 'in', 'the middle', 'of the lake.'], sahte: ['on', 'at'],
        neden: 'Ada gölün içinde, tam ortasında. Çevrili bir yer olduğu için {in} ile başlar: {in the middle of}.', ipucu: ['“Ortasında”: içeride sayılır, {of} ile bağlanır.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir dedektif cinayet değil, kayıp bir sandviç peşinde. Olay yerini adım adım anlat: ne nerede?', 
        olcut: ['{in, on, at} hepsi en az birer kez.', 'Bir kat, bir sayfa ya da bir duvar.', 'Sonunda sandviç nerede çıktı?'], ornek: 'I arrived at the flat at noon. There was bread on the floor and cheese on the wall. The dog was in the bath. That was strange. There was a note on the fridge: “It wasn’t me.” I looked in the bin, in the cupboard and in the piano. Somebody was standing at the window. It was the grandfather, with chocolate on his nose. The sandwich was in his pocket.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yeni odanı ya da evini bir arkadaşına anlat: eşyalar nerede, kedi nerede uyuyor?', kariyer: 'Yeni ofisini bir iş arkadaşına tarif et: hangi kat, kim nerede oturuyor, kahve nerede?', 
        olcut: ['En az iki {in}, iki {on}, bir {at}.', 'Bir kat.', 'Bir komik ayrıntı.'], ornek: 'Our office is on the sixth floor, so I’m getting fit. My desk’s at the window. There’s a plant on it, but it died in 2019. The coffee machine’s in the corridor. The best chair’s in the boss’s room. There’s a big clock on the wall, and it’s always wrong. If you get lost, wait at reception. Somebody will find you.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir sinek ile bir örümcek tavanda karşılaşıyor. Biri {in}, öbürü {on} diyor. Konuştur.', 
        olcut: ['Bir {on the ceiling}, bir {in the web}.', 'Bir {at} + nokta.', 'Sonunda sinek nerede?'], ornek: 'Fly: Nice ceiling. I love walking on it. Spider: Come and sit in my web! Fly: No, thanks. I’m meeting a friend at the lamp. Spider: Is she nice? Fly: She lives in the kitchen, on a banana. Spider: Bring her here. Fly: There’s a sign on your web. It says “dinner at eight”. The fly’s still on the ceiling. The spider’s making a salad.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Oyunlarda {in the box}, haritalarda {at the corner}, uygulamalarda {on this page} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Her birinde bakışı söyledim: içinde, yüzeyde, noktada.', 'Kendi kayıp ilanımı yazdım.'], ornek: 'A game told me: The key is in the box. That’s inside. A website says: There’s an error on this page. A page is a surface. A map says: Turn left at the lights. It’s a point. My own poster: Lost sock! Last seen on the balcony. I’m waiting at the washing machine.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Don’t write ___ the table! Use some paper.',  secenek: ['on', ['in', 'Masanın yüzeyine yazıyor: {on}.'], ['at', '{at the table} masada oturmak olurdu. Yazı yüzeyde: {on}.']],  tr: 'Masaya yazma! Kâğıt kullan.', neden: 'Yazı yüzeyde: {on the table}. {at the table} masanın başında oturmak.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'lights', fiil: 'the / traffic lights', cumle: 'Turn left ___.', cevap: ['at the traffic lights'],  tani: { 'in the traffic lights': 'Işıklar yolda bir nokta: {at the traffic lights}.', 'on the traffic lights': 'Işıklar yolda bir nokta: {at the traffic lights}.', 'at traffic lights': 'Hangi ışıklar? Gördüğün: {at the traffic lights}.' },  tr: 'Trafik ışıklarında sola dön.', neden: 'Yol tarifinde noktalar {at} ile. {at the corner, at the bridge} gibi.' },
      { id: 'h3', tur: 'sec', cumle: 'There are twelve eggs ___ the box, but one’s smiling at me.',  secenek: ['in', ['on', 'Yumurtalar kutunun içinde: {in}.'], ['at', 'Kutunun içinde: {in}.']],  tr: 'Kutuda on iki yumurta var, ama biri bana gülümsüyor.', neden: 'Kap: {in the box}. Bardak, çanta, dolap da öyle.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'mountains', fiil: 'the / mountains', cumle: 'My grandmother has a small house ___.', cevap: ['in the mountains'],  tani: { 'on the mountains': 'Birden çok dağın arasında, bölgede: {in the mountains}.', 'at the mountains': 'Bölge geniş: {in the mountains}.', 'in mountains': '{the} gerekir: {in the mountains}.' },  tr: 'Ninemin dağlarda küçük bir evi var.', neden: 'Bölge olarak dağlar: {in the mountains}.' },
      { id: 'h5', tur: 'sec', cumle: 'You’ve got something green ___ your teeth.',  secenek: ['in', ['at', 'Dişlerin arasında sıkışmış: {in your teeth}.'], ['to', '{to} bir yere gidiş söyler. Sıkışmış duruyor: {in}.']],  tr: 'Dişinde yeşil bir şey var.', neden: 'Dişlerin arasında: {in your teeth}. Yüzeyde duran bir leke olsaydı {on} derdik.' },
      { id: 'h6', tur: 'diz', tr: 'Kedi televizyonun önünde oturuyor.', parca: ['The cat’s sitting', 'in front of', 'the TV.'], sahte: ['on', 'at front of'],  neden: '“Önünde”: {in front of}, üç kelime. Tersi {behind}: “arkasında”.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'İçinde {in}, yüzeyde {on}, noktada {at}. Önce resmi gözünün önüne getir.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Kelimeyle birlikte edatını da öğren: {on the ceiling, in the photo, at the traffic lights}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Aynı isim başka edatla başka resim çizer. Önce nerede durduğuna bak.' };
      }
    ]
  });
})();
