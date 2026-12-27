/* Ünite 117: like ve as (gibi; olarak; -dığı gibi; such as, as usual) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var HANGI = {
    gunluk: [['She worked ', 'as', 'like', 'Gerçekten garsondu: “olarak” {as}. {like} “garson gibi” derdi.', 'how', '{how} “nasıl” diye sorar. “Olarak” {as}.', ' a waitress for two years.', 'İki yıl garson olarak çalıştı.'], ['Your brother eats ', 'like', 'as', '{as a horse} at olarak yediğini söyler! Benzetme: {like}.', 'as if', '{as if} cümle ister. Arkada isim var: {like}.', ' a horse!', 'Kardeşin at gibi yiyor!'], ['We used the box ', 'as', 'like', 'Kutu gerçekten masa görevi gördü: “olarak” {as}.', 'as if', '{as if} cümle ister. “Masa olarak”: {as}.', ' a table.', 'Kutuyu masa olarak kullandık.'], ['It’s ', 'like', 'as', 'Benzetme, gerçekten fırın değil: {like}.', 'as if', '{as if} cümle ister. Arkada isim var: {like}.', ' an oven in here!', 'Burası fırın gibi!']],
    kariyer: [['I’m writing to you ', 'as', 'like', 'Gerçekten müşterisin: “olarak” {as}.', 'how', '{how} “nasıl” diye sorar. “Olarak” {as}.', ' a customer, not as a friend.', 'Size arkadaş olarak değil, müşteri olarak yazıyorum.'], ['He treats the office ', 'like', 'as', 'Ofis evi değil, öyle davranıyor: {like}.', 'as if', '{as if} cümle ister. Arkada isim var: {like}.', ' his living room.', 'Ofise oturma odası gibi davranıyor.'], ['Nora started here ', 'as', 'like', 'Gerçekten stajyerdi: “olarak” {as}.', 'than', '{than} karşılaştırır. “Olarak” {as}.', ' a student.', 'Nora buraya öğrenci olarak başladı.'], ['The new printer sounds ', 'like', 'as', '{sound} + isim için {like}: “gibi ses çıkarıyor”.', 'as if', '{as if} cümle ister. Arkada isim var: {like}.', ' a plane.', 'Yeni yazıcı uçak gibi ses çıkarıyor.']]
  };
  /* [cümle başı, cevap, fiil, sapma, neden, devam, TR] hazır parçalar */
  var PARCA = [['He was late again, ', 'as usual', 'usual', 'as usually', '{usual} burada {-ly} almaz: {as usual}.', '.', 'Yine geç kaldı, her zamanki gibi.'], ['I like hot drinks, ', 'such as', 'such', 'such like', 'Örnek vermek için {such as}.', ' tea and coffee.', 'Çay ve kahve gibi sıcak içecekleri severim.'], ['The lake was ', 'as cold as', 'cold', 'like cold as', 'Eşitlik iki {as} ile: {as cold as}.', ' ice.', 'Göl buz gibi soğuktu.'], ['Please do it ', 'as I showed you', 'I / show / you', 'as i show you', 'Gösterme bitti: {as I showed you}.', '.', 'Lütfen sana gösterdiğim gibi yap.'], ['', 'As always', 'always', 'like the always', 'Kalıpta {the} yok: {As always}.', ', she forgot her keys.', 'Her zamanki gibi anahtarlarını unuttu.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] gerçek mi benzetme mi */
  var FARK = [['He’s a postman, but on Sundays he works ', 'as a clown', 'like a clown', 'Pazarları gerçekten palyaço: {as a clown}.', 'as clown', 'Meslekte {a} gerekir: {as a clown}.', '.', 'Postacı ama pazarları palyaço olarak çalışıyor.'], ['The boss’s nose is red. He looks ', 'like a clown', 'as a clown', 'Gerçekten palyaço değil, benziyor: {like a clown}.', 'like clown', 'Tekil isim {a} ister: {like a clown}.', '.', 'Patronun burnu kırmızı. Palyaço gibi görünüyor.'], ['She isn’t my mum, but she’s ', 'like a mother', 'as a mother', 'Annesi değil, öyle: {like a mother}.', 'like mother', 'Tekil isim {a} ister: {like a mother}.', ' to me.', 'Annem değil ama bana anne gibi.'], ['Speaking ', 'as a doctor', 'like a doctor', 'Gerçekten doktor, o kimlikle konuşuyor: {as a doctor}.', 'as doctor', 'Meslekte {a} gerekir: {as a doctor}.', ', I’d tell you to sleep more.', 'Doktor olarak konuşursam, daha çok uyumanı söylerim.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 117,
    slogan: 'Garson olarak mı, garson gibi mi?',
    kesif: {
      tur: 'sinif',
      giris: 'Türkçede “gibi” ve “olarak” iki ayrı kelime. İngilizcede de öyle: {like} **benzer**, {as} **gerçekten odur**. Kişi ya da eşya sahiden o mu?',
      soru: 'Benziyor mu, gerçekten o mu?',
      etiketler: [['like', 'Benziyor: like'], ['as', 'Gerçekten o: as']],
      maddeler: [
        { f: 'She sings ... a bird.', tr: 'Sabahları banyodan geliyor o ses.', k: 'like', cumle: 'She sings like a bird.', ipucu: 'Kız bir kuş mu?' },
        { f: 'He works ... a nurse.', tr: 'Cebinde hastane kartı var.', k: 'as', cumle: 'He works as a nurse.', ipucu: 'Gerçekten hemşire mi?' },
        { f: 'My room is ... a fridge.', tr: 'Kalorifer iki gündür bozuk.', k: 'like', cumle: 'My room is like a fridge.', ipucu: 'Oda gerçekten buzdolabı mı?' },
        { f: 'We used a shoe ... a hammer.', tr: 'Çivi duvara girdi, ayakkabı üzgün.', k: 'as', cumle: 'We used a shoe as a hammer.', ipucu: 'Ayakkabı o an hangi görevi gördü?' },
        { f: 'You look ... your father.', tr: 'Aile fotoğrafında aynı kaşlar.', k: 'like', cumle: 'You look like your father.', ipucu: 'Baban sen misin?' },
        { f: 'I came here ... a tourist.', tr: 'On yıl önce, elinde harita.', k: 'as', cumle: 'I came here as a tourist.', ipucu: 'O zaman gerçekten turist miydi?' }
      ],
      sonuc: '{like} + isim: “gibi”, benzetme. {as} + isim: “olarak”, gerçek iş, görev ya da rol. {like a horse} yersin, {as a waiter} çalışırsın.'
    },
    ogren: {
      sezdir: 'Arkadaşın diyor ki: {My sister works like a waitress.} Aklına ne geliyor? Kız tabaklarla koşturuyor ama belki garson değil. {My sister works as a waitress} deseydi mesleği bu olurdu. Türkçede “garson **gibi**” ile “garson **olarak**” ayrılır, İngilizcede o farkı {like} ile {as} taşır. İkisini karıştırırsan kız kardeşinin mesleği değişir.',
      mantik: [
        '{like} + isim ya da kişi: benzer. {She swims like a fish. What’s he like?} {as} + isim: gerçek görev, rol, kullanım: {I work as a teacher. We used it as a door.} Örnek verirken {such as} ya da {like}: {fruit such as apples}.',
        'Arkada **cümle** varsa {as}: {Do it as I showed you. As you know, ...}. Gündelik konuşmada {like I said} de çok duyulur, yazıda {as I said} daha güvenli. Hazır parçalar: {as usual, as always, as expected}. Eşitlik de {as ... as}: {as cold as ice}.'
      ],
      kurulum: [
        ['Benzetme', 'He runs like the wind.', 'like + isim'],
        ['Meslek, rol', 'She works as a chef.', 'as + a / an + iş'],
        ['Kullanım', 'I used my bag as a pillow.', 'use ... as + isim'],
        ['Cümleyle', 'Do it as I said.', 'as + özne + fiil'],
        ['Örnek', 'cities such as Izmir and Bursa', 'such as + örnekler']
      ],
      kullanim: [
        { ad: 'Benzetmek', ac: 'Benziyor ama kendisi değil. {like} arkasına isim ya da zamir alır.', gunluk: [['You sound like my grandmother.', 'Ninem gibi konuşuyorsun.']], kariyer: [['The office feels like a family.', 'Ofis bir aile gibi.']] },
        { ad: 'Mesleği söylemek', ac: '{work as a ...}: {a} düşmez.', gunluk: [['He works as a driver.', 'Şoför olarak çalışıyor.']], kariyer: [['I started here as an assistant.', 'Buraya asistan olarak başladım.']] },
        { ad: 'Başka işe kullanmak', ac: 'Fincan artık benzetme değil, gerçekten saksı görevi görüyor; bu yüzden {like} değil {as}.', gunluk: [['She uses a cup as a plant pot.', 'Bir fincanı saksı olarak kullanıyor.']], kariyer: [['We use this room as a store.', 'Bu odayı depo olarak kullanıyoruz.']] },
        { ad: '-dığı gibi', ac: 'Arkasından bütün bir cümle gelir: “gördüğün gibi, dediğim gibi”.', gunluk: [['As you can see, I can’t cook.', 'Gördüğün gibi yemek yapamıyorum.']], kariyer: [['As I said in my email, we’re closed on Friday.', 'E-postamda söylediğim gibi cuma kapalıyız.']] },
        { ad: 'Örnek vermek', ac: '“Örneğin” demek. {like} konuşmada, {such as} yazıda daha sık.', gunluk: [['I love old films, like black and white ones.', 'Eski filmleri severim, siyah beyazları mesela.']], kariyer: [['We sell tools such as drills and saws.', 'Matkap ve testere gibi aletler satıyoruz.']] }
      ],
      yazim: [
        ['like', 'İki işi var: “sevmek” (I like tea) ve “gibi” (like tea). Yanındaki kelimeye bak.'],
        ['as usual', '“Her zamanki gibi”: tek parça, çoğu zaman virgülle ayrılır.']
      ],
      tuzaklar: [
        { yanlis: 'I work like a teacher.', dogru: 'I work as a teacher.', neden: 'Gerçekten öğretmensen “olarak”: {as}. {like} dersen öğretmeni taklit ediyorsun gibi olur.' },
        { yanlis: 'She works as teacher.', dogru: 'She works as a teacher.', neden: '“Öğretmen olarak”ta “bir” yok, {a} da unutuluyor. Tekil meslek {a / an} ister.' },
        { yanlis: 'He swims as a fish.', dogru: 'He swims like a fish.', neden: 'Balık değil, balık **gibi**. Benzetmede {like}.' },
        { yanlis: 'I like fruits such like apples.', dogru: 'I like fruit such as apples.', neden: '“Elma gibi meyveler”: örnek verirken {such as}. {such} ile {like} yan yana gelmez.' },
        { yanlis: 'He was like always late.', dogru: 'As always, he was late.', neden: '“Her zamanki gibi” hazır bir parça: {as always}, başta ya da sonda, virgülle.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'He works as a cook, but he eats like a baby.', durum: 'Ece kuzenini tanıtıyor, kahkahayla. Kuzeni nasıl biri?', secenekTr: true,
        secenek: ['Aşçılık yapıyor ama yemeği bebek gibi yiyor.', ['Aşçı gibi çalışıyor ama aslında bebek bakıyor.', '{as a cook}: gerçekten aşçı. {like a baby}: bebek gibi.'], ['Bebekler için yemek yapan bir aşçı.', '{eats like a baby}: yiyen kendisi, bebek gibi yiyor.']],
        tr: 'Aşçı olarak çalışıyor ama bebek gibi yiyor.', neden: '{as} gerçek işi, {like} benzetmeyi taşır. Aynı cümlede ikisi.', ipucu: ['{as a cook}: gerçek işi mi?', 'Ece neden gülüyor?'] },
      { id: 'n2', tur: 'sec', durum: 'Duş alıyor, sesi üst kata kadar çıkıyor. Komşu alkışladı.', cumle: 'You sing ___ an angel!',
        secenek: ['like', ['as', 'Gerçekten melek değil, benziyor: {like}. {as} “melek olarak” derdi.'], ['as if', '{as if} arkasına cümle ister. {an angel} bir isim: {like}.']],
        tr: 'Melek gibi şarkı söylüyorsun!', neden: 'Melek değil, melek gibi: benzetmede {like} + isim.', ipucu: ['Söyleyen gerçekten melek mi?', '“Sevmek” ile aynı yazılan “gibi”.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'work', fiil: 'work / nurse', durum: 'Deniz yeni işinden çıktı, üstünde yeşil bir önlük.', cumle: 'I ___ at the children’s hospital.', cevap: ['work as a nurse', 'am working as a nurse'],
        tani: { 'work like a nurse': 'Gerçekten hemşire: “olarak” {as}.', 'work as nurse': 'Tekil meslek {a} ister: {as a nurse}.', 'am work as a nurse': 'Tek fiil yeter: {work as a nurse}.', 'work a nurse': '“Hemşire olarak”: {as} de gerekir.' },
        tr: 'Çocuk hastanesinde hemşire olarak çalışıyorum.', neden: '{work as a nurse}: gerçek meslek. {a} unutulmasın.', ipucu: ['Gerçek işi: “olarak”.', 'Tekil meslek önünde küçük bir kelime var.'] },
      { id: 'n4', tur: 'diz', durum: 'Kampta masa yok, piknik başladı. Kerem bir tepsiyi ters çevirdi.', tr: 'Bunu tabak olarak kullanalım.', parca: ['Let’s use', 'this', 'as', 'a plate.'], sahte: ['like', 'plate.'],
        neden: '{use ... as}: gerçekten o görevi görecek.', ipucu: ['Tepsi bugün tabak görevinde: “olarak”.', 'Tekil isim önünde küçük bir {a} durur.'] },
      { id: 'n5', tur: 'sec', durum: 'Hoparlörden yeni bir şarkı. Sam yüzünü buruşturdu.', cumle: 'This sounds ___ a cat in a washing machine.',
        secenek: ['like', ['as', '{sound} + isim için {like}: “gibi ses çıkarıyor”.'], ['such as', '{such as} örnek verir. Benzetme: {like}.']],
        tr: 'Bu çamaşır makinesindeki kedi gibi ses çıkarıyor.', neden: 'Şarkı kedi değil, yalnızca öyle duyuluyor. Benzetmede isimden önce {as} değil {like} gelir.', ipucu: ['Şarkı gerçekten bir kedi mi?', 'Duyu fiillerinin yanında gelen “gibi”.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'as', fiil: 'as / usual', durum: 'Ali yine en son geldi. Kimse şaşırmadı.', cumle: 'He’s late, ___.', cevap: ['as usual', 'as always'],
        tani: { 'like usual': 'Çok gündelik kalır. Yerleşik kalıp {as usual}.', 'as usually': '{usual} burada sıfat hâliyle kalır: {as usual}.', 'as the usual': 'Kalıpta {the} yok: {as usual}.', usually: '“Her zamanki gibi”: {as usual}.' },
        tr: 'Geç kaldı, her zamanki gibi.', neden: '{as usual}: donmuş bir parça, virgülden sonra.', ipucu: ['“Her zamanki gibi”: iki kelime.', 'İkincisi {-ly} almıyor.'] },
      { id: 'n7', tur: 'sec', durum: 'Doktor kartını masaya koydu. Ciddi, ama gözleri gülüyor.', cumle: '___ your doctor, I say no. As your friend, I say eat the cake.',
        secenek: ['As', ['Like', 'Gerçekten doktorun: “olarak” {As}. İkinci cümle de aynı kelimeyi kullanıyor.'], ['Such as', '{Such as} örnek verir. Görev: {As}.']],
        tr: 'Doktorun olarak hayır derim. Arkadaşın olarak pastayı ye derim.', neden: '{As your doctor}: gerçek görevle konuşmak.', ipucu: ['İkinci cümlenin ilk kelimesine bak.', 'Gerçekten doktorun mu?'] },
      { id: 'n8', tur: 'diz', durum: 'Bir haftadır aynı kazağı giyen kardeşine bakıyorsun.', tr: 'Tıpkı babama benziyorsun!', parca: ['You look', 'just', 'like', 'Dad!'], sahte: ['as', 'likes'],
        neden: '{look like} + kişi: benzemek. {just} “tıpkı”.', ipucu: ['Baban değilsin, ona benziyorsun.', '“Tıpkı” demek olan kelime fiilin ardında.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'as', fiil: 'as / know', durum: 'Toplantı salonu. Herkes sunumun üçüncü saatinde. Konuşmacı bir slaydı daha açtı.', diyalog: [['Konuşmacı', 'So, ___, this is the last slide.'], ['Sen', 'You said that an hour ago.']], cevap: ['as you know'],
        tani: { 'like you know': 'Gündelik konuşmada duyulur. Sunumda {as you know}.', 'as you knew': 'Herkes şimdi biliyor: {as you know}.', 'as know': 'Özne de gerekir: {as you know}.', 'such as you know': '{such as} örnek verir: {as you know}.' },
        tr: 'Bildiğiniz gibi bu son slayt.', neden: '{as} + cümle: “-dığınız gibi”.', ipucu: ['“Bil-diğiniz gibi”: özne ve fiil. Sunum dili.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı kadından söz ediyor.', diyalog: [['Ali', 'She talks to me like a teacher.'], ['Nora', 'She talked to me as a teacher.']],
        secenek: ['Ali’ye göre öğretmen havasında konuşuyor, Nora’ya göre gerçekten öğretmenlik ederek konuşmuş.', ['Nora’ya göre öğretmen havasında konuşuyor, Ali’ye göre gerçekten öğretmenlik ederek konuşmuş.', '{like a teacher}: öğretmen gibi. Bunu söyleyen Ali.'], ['İkisi de kadının öğretmen olmadığını söylüyor.', 'Nora {as a teacher} dedi: kadın o an gerçekten öğretmen.']],
        tr: 'Ali: Benimle öğretmen gibi konuşuyor. Nora: Benimle öğretmen olarak konuştu.', neden: '{like} havayı, {as} görevi anlatır.', ipucu: ['Kimin cümlesinde kadının işi gerçekten öğretmenlik?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'such', fiil: 'such', durum: 'Diyetisyen küçük yiyecekler öneriyor. Sen umutla “börek” diye fısıldıyorsun.', diyalog: [['Sen', 'What can I eat between meals?'], ['Diyetisyen', 'Healthy things ___ nuts and fruit.']], cevap: ['such as', 'like'],
        tani: { 'such like': 'Örnek verirken {such as}.', as: 'Tek başına “olarak” der. Örnek: {such as}.', 'so as': 'Örnek verirken {such as}.', 'such as like': 'Biri yeter: {such as} ya da {like}.' },
        tr: 'Kuruyemiş ve meyve gibi sağlıklı şeyler.', neden: 'Örnek verirken {such as}. Konuşurken aynı işi {like} de görür.', ipucu: ['“Gibi” burada benzetme değil, örnek.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ile bir çizgi film karakteri uyduruyorsunuz. Karakterin işi ne, neye benziyor, nasıl hareket ediyor? Birlikte kurun.', diyalog: [['Nora', 'Let’s make him a bear. No, a potato!'], ['Sen', '...']],
        olcut: ['En az iki {like} + isim.', 'En az bir {as} + meslek ya da görev.', 'Bir {such as} ya da {as usual}.'], ornek: 'Okay, a potato! He works as a night guard in a supermarket. He walks like a penguin and talks like an old king. He uses a spoon as a sword. He has strange friends, such as a carrot and a broken clock. Does he eat? No, that would be terrible! Every night he saves the bread, and every morning he sleeps in the cold, as usual.' },
      { id: 'o5', tur: 'sec', durum: 'Taşınma günü. Koltuklar kamyonda, siz yerde pizza yiyorsunuz.', diyalog: [['Ece', 'Where are the plates?'], ['Kerem', 'In the van. Use the box ___ a plate.']],
        secenek: ['as', ['as if', '{as if} cümle ister. {a plate} bir isim: {as}.'], ['than', '{than} karşılaştırır. “Tabak olarak”: {as a plate}.']],
        tr: 'Kamyonette. Kutuyu tabak olarak kullan.', neden: 'Kutu bugün tabak görevinde: {use something as something}.', ipucu: ['“Tabak olarak”: gerçek kullanım.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'feel', fiil: 'feel / like', durum: 'Tatilin son günü. Deniz sahilde, kumda, gözleri kapalı.', diyalog: [['Sam', 'Do you want to go back?'], ['Deniz', 'No! I ___ a new person here.']], cevap: ['feel like'],
        tani: { 'feel as': '“Yeni biri gibi hissetmek”: {feel like}.', 'feels like': '{I} ile {-s} yok: {feel like}.', 'am feel like': 'Tek fiil yeter: {feel like}.', feel: '“Gibi” de gerekir: {feel like}.' },
        tr: 'Hayır! Burada yeni bir insan gibi hissediyorum.', neden: '{feel like} + isim: “gibi hissetmek”.', ipucu: ['{a new person} bir isim. Hissetmek + “gibi” + isim.'] },
      { id: 'o7', tur: 'diz', durum: 'Usta duvarı işaret ediyor, çırak başını kaşıyor.', tr: 'Bunu sana gösterdiğim gibi yap.', parca: ['Do it', 'as', 'I showed', 'you.'], sahte: ['such as', 'how to'],
        neden: 'Arkada cümle var: {as I showed you}. Konuşurken {like I showed you} de duyulur.', ipucu: ['{I showed}: özne ve fiil. “-dığım gibi”.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hayvanat bahçesinde bir gece bekçilik yaptın. Hayvanlar geceleri başka işlerde çalışıyormuş. Kim ne olarak çalışıyor, neye benziyor?',
        olcut: ['En az üç {as} + iş.', 'En az üç {like} + isim.', 'Bir {as usual} ya da {such as}.'], ornek: 'At midnight the gates closed, and the animals went to work. The lion works as a hairdresser. He looks like his own customer. The penguins work as waiters, of course. They walk like old men. The owl drives the bus, as usual. The snake helps people tie things. She feels like a warm rope. I asked the monkey for a job. He uses a banana as a phone. “We need a human,” he said. “You can work as a chair.” I slept like a stone, and I got paid in peanuts.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşının kedisine bir hafta baktın. Kedinin huylarını benzetmelerle anlatan bir not bırak.', kariyer: 'Bir iş ilanı için kendini tanıt: ne olarak çalıştın, nasıl çalışırsın, neye benzersin?',
        olcut: ['Bir {as} + meslek.', 'İki {like} + isim.', 'Bir {such as} ya da {as} + cümle.'], ornek: 'Hello! I worked as a baker for six years, so I wake up like a bird. I started as a cleaner, and I finished as the head baker. I’m good at quiet things, such as listening and waiting. My old boss said I work like a clock. As you can see from my letters, I can’t spell “croissant”. I can make one, though. I’d like to join your team as a trainer.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir şair ile bir muhasebeci aynı gün batımını anlatıyor. İkisi de konuşsun.',
        olcut: ['Şair en az üç {like} kullanıyor.', 'Muhasebeci {as} ya da {such as} ile konuşuyor.', 'Sonunda bir uzlaşma var.'], ornek: 'Poet: The sky’s like a warm orange. The sea’s like glass. Accountant: As an accountant, I see 92 per cent red. Poet: The clouds look like sleeping sheep. Accountant: I can see small things such as birds and boats. Eleven boats. Poet: You talk like a calculator. Accountant: You sing like a kettle. As we both live here, let’s watch it in silence. Poet: Agreed. Twelve boats.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Reklamlarda {tastes like home}, iş ilanlarında {work as a}, tişörtlerde {like a boss} geçer. Üç örnek bul ya da hatırla. Gerçek mi, benzetme mi?',
        olcut: ['Gerçek örnekler yakaladım.', '{as} ile {like} farkını açıkladım.', 'Kendi sloganımı yazdım.'], ornek: 'An advert says: Tastes like home. It isn’t home, but it’s similar. A job page says: Work as a driver. That’s a real job. On a T-shirt I read: Like a boss. The person isn’t really a boss. My own slogan for my soup is: Looks like mud, works as medicine.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’m speaking to you ___ a friend. He isn’t good for you.', secenek: ['as', ['as if', '{as if} cümle ister. Arkada isim var, gerçek rol: {as}.'], ['such as', '{such as} örnek verir: {as a friend}.']], tr: 'Seninle arkadaş olarak konuşuyorum. O sana iyi gelmiyor.', neden: 'Arkadaş rolüyle konuşuyor, benzetme yapmıyor: {as a friend}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'like', fiil: 'smell / like', cumle: 'Your hair ___ coffee. Did you fall into the cup?', cevap: ['smells like'], tani: { 'smells as': 'Duyu fiili + isim: {smells like}.', 'smell like': '{Your hair} tekil: {smells like}.', 'smells': '“Gibi” de gerekir: {smells like}.', 'is smelling like': 'Bu anlamda {smell} {-ing} almaz: {smells like}.' }, tr: 'Saçın kahve gibi kokuyor. Fincana mı düştün?', neden: '{smell like} + isim: “gibi kokmak”.' },
      { id: 'h3', tur: 'sec', cumle: 'Everything went ___ we planned. That never happens!', secenek: ['as', ['such as', '{such as} örnek verir. “Planladığımız gibi”: {as}.'], ['as well', '{as well} “de, da” demek. “-dığımız gibi”: {as}.']], tr: 'Her şey planladığımız gibi gitti. Bu hiç olmaz!', neden: 'Arkada cümle var: {as we planned}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'umbrella', fiil: 'umbrella (olarak)', cumle: 'It started raining, so I used my newspaper ___.', cevap: ['as an umbrella'], tani: { 'like an umbrella': 'Gazete gerçekten şemsiye görevi gördü: “olarak” {as}.', 'as umbrella': 'Tekil isim {an} ister: {as an umbrella}.', 'as a umbrella': 'Sesliyle başlıyor: {an umbrella}.', 'for an umbrella': 'Buna da rastlarsın. “Olarak” için {as an umbrella}.' }, tr: 'Yağmur başladı, ben de gazetemi şemsiye olarak kullandım.', neden: 'Gazete o gün şemsiye görevinde: {use something as something}.' },
      { id: 'h5', tur: 'sec', cumle: 'Don’t leave me alone with him! He’s ___ my old boss.', secenek: ['like', ['as', '{as} iki şey aynı kişi der. Benziyor: {like}.'], ['alike', '{alike} sonda, tek başına durur: {They’re alike}. İsimden önce {like}.']], tr: 'Beni onunla yalnız bırakma! Eski patronum gibi biri.', neden: '{be like} + kişi: huyu benzer.' },
      { id: 'h6', tur: 'diz', tr: 'Ninem gibi yemek yapabilmek istiyorum.', parca: ['I want to', 'cook', 'like', 'my grandmother.'], sahte: ['as', 'such as'], neden: 'Ninesi değil, onun gibi: {like my grandmother}.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'as' ? '{as} + isim: gerçek görev, “olarak”.' : '{like} + isim: benzetme, “gibi”.' };
      },
      function () {
        var o = R.sec(PARCA), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[2].split(' ')[0], fiil: o[2] + ' (gibi)', tani: t, cumle: o[0] + '___' + o[5], cevap: [o[1]], tr: o[6], neden: 'Hazır parçalar: {as usual, as always, such as, as ... as, as I said}.' };
      },
      function () {
        var o = R.sec(FARK);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Gerçekten o ise {as a}, yalnızca benziyorsa {like a}.' };
      }
    ]
  });
})();
