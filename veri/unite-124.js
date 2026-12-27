/* Ünite 124: in, at, on: yer 2 (in bed, on the left, at the top, in the corner) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] yerleşmiş kalıplar */
  var G1 = {
    gunluk: [['Ali’s ill. He’s ___ bed.', 'in', 'on', 'Yorganın altında: {in bed}.', 'at', 'Yatmış: {in bed}.', 'Ali hasta. Yatakta.'], ['The park’s ___ the left, after the bridge.', 'on', 'in', 'Yan: {on the left}.', 'at', 'Yanlar {on} ile: {on the left}.', 'Park solda, köprüden sonra.'], ['There’s a light ___ the top of the stairs.', 'at', 'in', 'Uç: {at the top}.', 'to', '{to} gidiş söyler. Uç: {at the top}.', 'Merdivenin başında bir ışık var.'], ['The dog sleeps ___ the corner of the kitchen.', 'in', 'at', 'Odanın köşesi iki duvarın içi: {in}. {at} sokak köşesi için.', 'to', '{to} gidiş söyler: {in the corner}.', 'Köpek mutfağın köşesinde uyur.']],
    kariyer: [['Your name isn’t ___ the list.', 'on', 'at', 'Liste {on} alır.', 'to', '{to} gidiş söyler. Liste {on} alır.', 'Adın listede yok.'], ['Please sign ___ the bottom of the form.', 'at', 'in', 'Alt uç: {at the bottom}.', 'to', '{to} gidiş söyler: {at the bottom}.', 'Lütfen formun altını imzalayın.'], ['We’ve had three meetings ___ a row.', 'in', 'on', 'Art arda: {in a row}.', 'at', 'Art arda: {in a row}.', 'Art arda üç toplantı yaptık.'], ['I’ll call you ___ the way to the office.', 'on', 'in', '{in the way} engel demek. Yoldayken: {on the way}.', 'at', 'Yol bir çizgi: {on the way}.', 'Ofise giderken seni ararım.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] kalıbı yaz */
  var G2 = [['There’s a small island ___ of the lake.', 'the / middle', ['in the middle'], 'on the middle', 'Çevrili bir alan: {in the middle}.', 'Gölün ortasında küçük bir ada var.'], ['The toilets are ___.', 'the / right', ['on the right'], 'in the right', 'Yan: {on the right}.', 'Tuvaletler sağda.'], ['We found two seats ___ of the bus.', 'the / back', ['at the back'], 'on the back', 'Otobüsün ucu: {at the back}.', 'Otobüsün arkasında iki koltuk bulduk.'], ['How many stars are there ___?', 'the / sky', ['in the sky'], 'on the sky', 'Geniş alan: {in the sky}.', 'Gökyüzünde kaç yıldız var?']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] karışan ikizler */
  var G3 = [['We’re ___ our way! Put the tea on.', 'on', 'in', '{in the way} engel olmak. Yoldayız: {on our way}.', 'at', 'Yoldayız: {on our way}.', 'Yoldayız! Çayı koy.'], ['I can’t see the TV. You’re ___ the way!', 'in', 'on', '{on the way} “yolda, geliyor”. Engel: {in the way}.', 'at', 'Engel olmak: {in the way}.', 'Televizyonu göremiyorum. Önümü kapatıyorsun!'], ['The children fell asleep ___ the back of the car.', 'in', 'on', 'Arabanın içinde, arkada: {in the back of the car}.', 'to', '{to} gidiş söyler: {in the back}.', 'Çocuklar arabanın arkasında uyuyakaldı.'], ['The teacher stood ___ the front of the class.', 'at', 'to', '{to} gidiş söyler: {at the front}.', 'on', 'Sınıfın ucu: {at the front}.', 'Öğretmen sınıfın önünde durdu.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 124,
    slogan: 'Yatakta, solda, listenin başında',
    kesif: {
      tur: 'sinif',
      giris: 'Bu kalıplar pazarlık kabul etmez: yatak {in}, sol {on}, tepe {at}. Yine de çoğunun bir mantığı var. **Yorganın içi, çizgi, uç** diye düşünüp tahmin et.',
      soru: 'Hangi edatla yerleşmiş?',
      etiketler: [['in', 'in'], ['at', 'at'], ['on', 'on']],
      maddeler: [
        { f: '... bed', tr: 'Pazar, saat on bir, yorgan çeneye kadar.', k: 'in', cumle: 'He’s still in bed.', ipucu: 'Yorganın altında, içinde.' },
        { f: '... the left', tr: 'Direksiyonu çevirmeden önce bak.', k: 'on', cumle: 'The museum’s on the left.', ipucu: 'Yolun bir yanı, bir çizgi.' },
        { f: '... the top of the page', tr: 'Adını oraya yaz.', k: 'at', cumle: 'Write your name at the top of the page.', ipucu: 'Sayfanın bir ucu.' },
        { f: '... the sky', tr: 'Uçurtma küçücük kaldı.', k: 'in', cumle: 'Look at that kite in the sky!', ipucu: 'Gökyüzü geniş bir alan.' },
        { f: '... the way home', tr: 'Ekmek alınacak.', k: 'on', cumle: 'I’ll buy bread on the way home.', ipucu: 'Yol, üstünde yürünen bir çizgi.' },
        { f: '... the back of the class', tr: 'Pencere, uyku ve hayaller.', k: 'at', cumle: 'He always sits at the back of the class.', ipucu: 'Sınıfın bir ucu.' }
      ],
      sonuc: '{in}: alan ve kuşatılmışlık ({in bed, in the sky, in the middle}). {on}: yan ve çizgi ({on the left, on the way, on the coast}). {at}: uçlar ({at the top, at the bottom, at the back, at the front}).'
    },
    ogren: {
      sezdir: 'Sinemada yer tarif ediyorsun: arkada, solda, köşede, ortada. Türkçede dört kelime de aynı eki alıyor. İngilizcede arka bir **uç** ({at the back}), sol bir **yan** ({on the left}), orta bir **alan** ({in the middle}). Kalıbı kelimeyle birlikte duy, tek parça gibi.',
      mantik: [
        'Ayırt eden soru: **Bir uç mu, bir yan mı, çevrili bir alan mı?** Uç {at}, yan ve çizgi {on}, çevrili alan {in}. Köşe bu yüzden ikiye ayrılır: Odanın köşesi seni içine alır, sokağın köşesinde ise yalnızca durursun.',
        '{in}: {in bed, in the sky, in the world, in the middle, in a row, in the newspaper, in the country}. {on}: {on the left / right, on the way (to), on a farm, on an island, on the coast, on the menu, on a list}. {at}: {at the top, at the bottom, at the end, at the front, at the back}.',
        'Köşe ikiye ayrılır: odanın köşesi {in the corner}, sokağın köşesi {at the corner} ya da {on the corner}. Araba da öyle: {in the back of the car}. Bina ve grup için {at the back}. Yazının içi {in the newspaper}, listesi {on the list}.'
      ],
      kurulum: [
        ['Alan', 'in the middle of the room', 'in + bed, sky, middle'],
        ['Yan, çizgi', 'on the right', 'on + left, right, way'],
        ['Uç', 'at the bottom of the stairs', 'at + top, bottom, back, front'],
        ['Oda köşesi', 'in the corner of the room', 'in + corner'],
        ['Sokak köşesi', 'at the corner of the street', 'at / on + corner']
      ],
      kullanim: [
        { ad: 'Yol tarifi', ac: 'Sağ ve sol iki yan, köşe bir nokta, yol ise bir çizgi.', gunluk: [['The bakery’s on the right.', 'Fırın sağda.']], kariyer: [['I’ll get coffee on the way to work.', 'İşe giderken kahve alırım.']] },
        { ad: 'Sayfa ve liste', ac: 'Üst, alt, liste, menü.', gunluk: [['There’s no soup on the menu.', 'Menüde çorba yok.']], kariyer: [['Your name’s at the top of the list.', 'Adın listenin en başında.']] },
        { ad: 'Oturma düzeni', ac: 'Ön, arka, orta, sıra.', gunluk: [['The children sat in a row.', 'Çocuklar yan yana, sıra halinde oturdu.']], kariyer: [['Can everybody hear me at the back?', 'Arkadakiler, herkes beni duyuyor mu?']] },
        { ad: 'Oda ve köşe', ac: 'Odanın köşesi iki duvarın arasında: {in}.', gunluk: [['The cat’s hiding in the corner of the room.', 'Kedi odanın köşesinde saklanıyor.']], kariyer: [['Put the printer in the corner, please.', 'Yazıcıyı köşeye koyun lütfen.']] },
        { ad: 'Dünya ve doğa', ac: 'Gökyüzü ve dünya {in}, ada ve kıyı {on}.', gunluk: [['We spent a week on a tiny island.', 'Minik bir adada bir hafta geçirdik.']], kariyer: [['It’s the best job in the world.', 'Dünyanın en iyi işi.']] }
      ],
      yazim: [
        ['in the front / at the front', 'Arabanın ön koltuğu in the front. Sınıfın, kuyruğun, binanın önü at the front.'],
        ['in front of', 'Bir şeyin önünde ama dışında: in front of the car, arabanın önünde.']
      ],
      tuzaklar: [
        { yanlis: 'My father’s still on bed.', dogru: 'My father’s still in bed.', neden: 'Yorganın altındaysan {in bed}, {the} de yok. Yatağın üstüne oturduysan {on the bed}.' },
        { yanlis: 'The bank’s in the left.', dogru: 'The bank’s on the left.', neden: 'Sol bir kutu değil, yolun bir yanı: {on the left}.' },
        { yanlis: 'Everest is the highest mountain on the world.', dogru: 'Everest is the highest mountain in the world.', neden: 'Dünyanın bütünü bir alan sayılır: {in the world}.' },
        { yanlis: 'Your name’s in the bottom of the list.', dogru: 'Your name’s at the bottom of the list.', neden: 'Listenin ucu: {at the bottom}. {at the top} da kardeşi.' },
        { yanlis: 'We met a friend in the way home.', dogru: 'We met a friend on the way home.', neden: 'Eve giden yolun üstünde: {on the way}. {in the way} “ayak altında, yolu kapatan” demek!' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Öğlen oldu. Sam telefona fısıltıyla cevap verdi. Ne dedi?', dinle: 'Sorry, I’m still in bed.',
        secenek: ['Hâlâ yataktayım, kalkmadım.', ['Yeni bir yatak alıyorum.', '{buy} yok. {in bed}: yorganın altında.'], ['Yatağın üstünde zıplıyorum.', 'O {on the bed} olurdu. {in bed}: yatmış, uyumuş.']],
        tr: 'Kusura bakma, hâlâ yataktayım.', neden: '{in bed}: {the} olmadan, yatmış durumda. Koltukta değilsen {on the sofa}.', ipucu: ['{still}: hâlâ aynı yerde.', 'Sesindeki uykuyu duy.'] },
      { id: 'n2', tur: 'sec', durum: 'Turist haritaya, sen parmağına bakıyorsun. İkiniz de emin değilsiniz.', cumle: 'It’s the second door ___ the right.',
        secenek: ['on', ['in', 'Sağ bir kutu değil, bir yan: {on the right}.'], ['at', '{at} uçlar için: {at the top}. Yanlar {on} alır: {on the right}.']],
        tr: 'Sağdaki ikinci kapı.', neden: 'Sağ taraf bir nokta değil, bir yan. Yanlar {on} alır: {on the right, on the left}.', ipucu: ['Yolun iki yanı var, içleri yok.', 'Solu ve sağı bir çizgi gibi düşün.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'top', fiil: 'the / top', durum: 'Mina çocuğun ödevini kontrol ediyor. Kâğıtta ad yok.', cumle: 'Your name goes ___ of the page.', cevap: ['at the top'],
        tani: { 'on the top': '{on the top} kapağın üstü gibi bir yüzey. Sayfanın üst ucu: {at the top}.', 'in the top': 'Uç: {at the top}.', 'at top': '{the} gerekir: {at the top}.' },
        tr: 'Adın sayfanın en üstüne yazılır.', neden: 'Sayfanın üstü bir uçtur. Uçlar {at} alır: {at the top, at the bottom}.', ipucu: ['Sayfanın iki ucu var, bu üstteki.', '{at the end} ile aynı aile.'] },
      { id: 'n4', tur: 'diz', durum: 'Karanlık oda, gıcırdayan bir tahta. Ali fısıldıyor.', tr: 'Köşede biri duruyor!', parca: ['There’s somebody', 'standing', 'in', 'the corner!'], sahte: ['at', 'on'],
        neden: 'Odanın köşesi içeride, iki duvarın arasında: {in the corner}.', ipucu: ['Köşe iki duvarın arasında. İçinde durulur.', 'Sokağın değil, karanlık bir odanın köşesi.'] },
      { id: 'n5', tur: 'sec', durum: 'Uçakta pencere kenarındasın. Çocuk burnunu cama dayadı.', cumle: 'Look! There’s another plane ___ the sky!',
        secenek: ['in', ['on', 'Gökyüzü yüzey değil, içinde uçulan bir alan: {in the sky}.'], ['at', 'Gökyüzü nokta olmak için fazla büyük: {in the sky}.']],
        tr: 'Bak! Gökyüzünde bir uçak daha var!', neden: 'Geniş alan: {in the sky}. {in the sun, in the rain} de alan.', ipucu: ['Kuşlar da, bulutlar da orada.', 'Uçak havanın üstünde değil, içinde.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'way', fiil: 'the / way / home', durum: 'Ece otobüsten inerken telefonda konuşuyor. Evde süt bitmiş.', cumle: 'I’ll get some milk ___.', cevap: ['on the way home', 'on my way home'],
        tani: { 'in the way home': '{in the way} “yolu kapatan” demek. Yol üstünde: {on the way home}.', 'at the way home': 'Yol bir çizgi: {on the way home}.', 'on the way to home': '{home} önüne {to} almaz: {on the way home}.', 'on way home': '{the} gerekir: {on the way home}.' },
        tr: 'Eve giderken süt alırım.', neden: 'Süt, yol boyunca alınacak. Yol bir çizgidir ve {on} alır; {home} ise {to} istemez.', ipucu: ['Yolun üstünde yürürsün.', '{home} kendi başına “eve” demek.'] },
      { id: 'n7', tur: 'sec', durum: 'Konser salonu tıklım tıklım. Nora parmak uçlarında yükseliyor.', cumle: 'I can’t see anything. We’re right ___ the back!',
        secenek: ['at', ['on', 'Salonun ucu: {at the back}.'], ['to', '{to} gidiş söyler. Duruyorsunuz: {at the back}.']],
        tr: 'Hiçbir şey göremiyorum. En arkadayız!', neden: 'Salonun ucu: {at the back}. {right} “tam” diye güçlendirir.', ipucu: ['Ön ve arka bir salonun iki ucudur.', 'Sayfanın altı hangi edatı alıyordu?'] },
      { id: 'n8', tur: 'diz', durum: 'Garson kalemini hazırladı. Sen menüyü ikinci kez okuyorsun.', tr: 'Menüde balık yok.', parca: ['There’s no fish', 'on', 'the menu.'], sahte: ['in', 'at'],
        neden: 'Menü ve liste {on} alır: {on the menu, on the list}. {on the list} ile kardeş.', ipucu: ['Menü bir liste gibi düşünülür.', 'Yazılı bir yüzeyin üstünde.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'middle', fiil: 'the / middle', durum: 'Nora sana bir aile fotoğrafı uzatıyor. On iki kişi, tek kedi.', diyalog: [['Nora', 'Can you find me?'], ['Sen', 'Are you the one ___? With the cat?']], cevap: ['in the middle'],
        tani: { 'on the middle': 'Orta bir alan: {in the middle}.', 'at the middle': 'Orta bir alan: {in the middle}.', 'in middle': '{the} gerekir: {in the middle}.' },
        tr: 'Ortadaki sen misin? Kedili olan?', neden: 'Orta, çevresi dolu bir alan: {in the middle}.', ipucu: ['Dört yanında insanlar var: çevrili.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Taşınma günü. Kapının önünde iki kişi, bir koltuk, bir dolap.', diyalog: [['Kerem', 'The sofa’s in the way.'], ['Mina', 'The sofa’s on the way.']],
        secenek: ['Kerem koltuk yolu kapatıyor diyor, Mina koltuk yolda geliyor diyor.', ['Mina koltuk yolu kapatıyor diyor, Kerem koltuk yolda geliyor diyor.', '{in the way}: yolu kapatıyor. Bunu söyleyen Kerem.'], ['İkisi de koltuğun kaybolduğunu söylüyor.', 'İkisi de yerini biliyor: biri tam önünde, öbürü yolda.']],
        tr: 'Kerem: Koltuk yolu kapatıyor. Mina: Koltuk yolda.', neden: 'Tek edat, koca bir koltuk farkı.', ipucu: ['Hangisi koltuğu itmeye çalışıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'left', fiil: 'the / left', durum: 'Sam ehliyet sınavında. Eğitmen sakin görünmeye çalışıyor.', diyalog: [['Eğitmen', 'Where’s the post office?'], ['Sam', 'Er ... it’s there, ___!']], cevap: ['on the left', 'on your left', 'on our left'],
        tani: { 'in the left': 'Sol bir yan, kutu değil: {on the left}.', 'at the left': 'Yanlar {on} ile: {on the left}.', 'on left': '{the} gerekir: {on the left}.' },
        tr: 'Şey ... orada, solda!', neden: 'Sol taraf bir nokta ya da kapalı alan değil, bir yan. Yanlar {on} alır: {on the left}.', ipucu: ['Yolun bir yanı. Üç kelime.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ilk kez evine geliyor ve kayboldu. Telefonda tarif et: sağda ne var, köşede ne var, sen neredesin?', diyalog: [['Nora', 'I’m lost. I can see a pharmacy!'], ['Sen', '...']], 
        olcut: ['{on the left} ya da {on the right}.', 'Bir köşe: {at the corner} ya da {in the corner}.', 'Bir uç: {at the top, at the bottom, at the end}.'], ornek: 'OK, stop! What can you see? There’s a pharmacy at the corner, right? Go past it. My street’s the third one on the left. There’s a big tree in the middle of the road. Don’t hit it! I live at the top of the hill, in the yellow building. The old man at the window is my grandfather. He’ll wave.' },
      { id: 'o5', tur: 'sec', durum: 'Doktor bekleme odasına baktı. Numaralar karışmış.', diyalog: [['Doktor', 'Who’s next?'], ['Hemşire', 'The woman ___ the front of the queue.']],
        secenek: ['at', ['on', 'Kuyruğun ucu: {at the front}.'], ['to', '{to} gidiş söyler. Kadın orada duruyor: {at the front}.']],
        tr: 'Kuyruğun en önündeki kadın.', neden: 'Kuyruğun ucu: {at the front of the queue}.', ipucu: ['Kuyruğun iki ucu var.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'row', fiil: 'a / row', durum: 'Sınıfta fotoğraf çekilecek. Fotoğrafçı çocukları yakalamaya çalışıyor.', diyalog: [['Fotoğrafçı', 'OK, everybody! Please stand ___!'], ['Çocuklar', 'Which one? This one or that one?']], cevap: ['in a row'],
        tani: { 'on a row': 'Yan yana dizilmek: {in a row}.', 'at a row': 'Yan yana dizilmek: {in a row}.', 'in the row': 'Hangi sıra belli değil: {in a row}.' },
        tr: 'Herkes! Lütfen yan yana dizilin!', neden: '“Yan yana, bir sıra halinde”: {in a row}.', ipucu: ['Çocuklar bir dizinin içinde duracak.'] },
      { id: 'o7', tur: 'diz', durum: 'Kerem yazlıktan arıyor. Arkadan martı sesleri geliyor.', tr: 'Kıyıda küçük bir evde kalıyoruz.', parca: ['We’re staying', 'in a small house', 'on', 'the coast.'], sahte: ['at', 'over'],
        neden: 'Kıyı bir çizgi: {on the coast}.', ipucu: ['Kıyı, denizle karanın çizgisi. Ev içeride, kıyı çizgide.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir korsan hazine haritasını kaybetti. Hazinenin yerini hatırladığı kadarıyla tarif ediyor.', 
        olcut: ['{on the left / right} ve {at the top / bottom}.', '{in the middle} ya da {in the corner}.', 'Bir {on the way}. Hazine gerçekten orada mıydı?'], ornek: 'The treasure’s on a small island in the middle of the sea. There’s a tree on the left. No, on the right! Walk to the end of the beach. At the bottom of the hill you’ll see a cave. It’s dark inside, so take a torch. The gold’s in the corner, under a big stone. On the way back, say hello to the goat. I opened the box, and there was a map in it. The map says: The treasure’s in your ship.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'En sevdiğin kafeyi ya da parkı tarif et: nerede oturursun, solunda, sağında, köşede ne var?', kariyer: 'Bir toplantı salonunu kurması için iş arkadaşına talimat yaz: masa, ekran, sandalyeler, kahve.', 
        olcut: ['En az iki {on} kalıbı.', 'Bir {in the middle} ya da {in the corner}.', 'Bir {at the back} ya da {at the front}.'], ornek: 'My favourite cafe’s on the way to school. I always sit at the back, near the books. There’s an old piano in the corner. Nobody plays it, but the cat sleeps on it. On the left you can see the kitchen. The best cake’s at the bottom of the menu. In the middle of the room there’s a table for ten. I’ve never seen ten people there.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir otobüsün ön koltuğu ile arka koltuğu tartışıyor: hangisi daha iyi?', 
        olcut: ['Ön koltuk {at the front}, arka koltuk {at the back} diyor.', 'Bir {on the way}.', 'Bir {in the middle}. Tartışmayı kim bitirdi?'], ornek: 'Front seat: Everybody wants to sit at the front! Back seat: Only grandmothers. The fun people sit at the back. Front seat: I can see the whole road. Back seat: I can hear every secret. Front seat: On the way to Bursa, a singer sat here. Back seat: On the way home, he slept on me. A tired voice came from the middle of the bus. “In the middle nobody talks. Please be quiet.”' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Haritalar {on your left} der, menülerde {on the menu}, sitelerde {at the bottom of the page} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Her birinin edatını kalıpla birlikte söyledim.', 'Kendi tarifimi yazdım.'], ornek: 'My map said: Your destination is on the left. It was a lake. A website told me: The link’s at the bottom of the page. A restaurant says: Ask what’s new on the menu. My own sign for my kitchen: The biscuits are at the top of the cupboard, at the back. Good luck!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'She’s the fastest girl ___ the world.',  secenek: ['in', ['on', 'Dünyanın bütünü bir alan: {in the world}.'], ['at', 'Dünya bir nokta değil: {in the world}.']],  tr: 'Dünyanın en hızlı kızı.', neden: 'En üstünlük + {in the world}. {the best in the class} de {in} ister.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'bottom', fiil: 'the / bottom', cumle: 'The answers are ___ of the page.', cevap: ['at the bottom'],  tani: { 'in the bottom': 'Uç: {at the bottom}.', 'on the bottom': 'Sayfanın alt ucu: {at the bottom}.', 'at bottom': '{the} gerekir: {at the bottom}.' },  tr: 'Cevaplar sayfanın altında.', neden: 'Sayfanın alt ucu: {at the bottom}. Tersi {at the top}.' },
      { id: 'h3', tur: 'sec', cumle: 'My aunt lives ___ a farm with forty goats.',  secenek: ['on', ['at', 'Çiftlik geniş bir arazi, üstünde yaşanır: {on a farm}.'], ['to', '{to} gidiş söyler: {on a farm}.']],  tr: 'Teyzem kırk keçili bir çiftlikte yaşıyor.', neden: 'Yerleşik kalıp: {on a farm}. {on a farm, on an island}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'newspaper', fiil: 'the / newspaper', cumle: 'I read about it ___.', cevap: ['in the newspaper'],  tani: { 'on the newspaper': 'Haber gazetenin içinde: {in the newspaper}.', 'at the newspaper': 'Haber gazetenin içinde: {in the newspaper}.', 'in newspaper': '{the} gerekir: {in the newspaper}.' },  tr: 'Gazetede okudum.', neden: 'Yazılı bir şeyin içeriği: {in the newspaper, in a book}.' },
      { id: 'h5', tur: 'sec', cumle: 'Your bike’s ___ the way. Nobody can open the door!',  secenek: ['in', ['on', '{on the way} “yolda, geliyor” demek. Yolu kapatıyorsa {in the way}.'], ['at', 'Yolu kapatmak: {in the way}.']],  tr: 'Bisikletin yolu kapatıyor. Kimse kapıyı açamıyor!', neden: '{in the way}: ayak altında, engel.' },
      { id: 'h6', tur: 'diz', tr: 'Ekmekçi sokağın köşesinde.', parca: ['The bakery’s', 'at', 'the corner', 'of the street.'], sahte: ['in', 'to'],  neden: 'Sokağın köşesi bir nokta: {at the corner}. {on the corner} da duyulur.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Alan {in}, yan ve çizgi {on}, uç {at}. Kalıbı tek parça öğren.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Kalıbın edatı kelimeyle birlikte gelir. {in the middle, on the right, at the back}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Aynı kelime, başka edat, başka anlam. Sahneye bak.' };
      }
    ]
  });
})();
