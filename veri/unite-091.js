/* Ünite 91: each ve every (each side, every star; each of us, every single; 5 lira each; every one / everyone) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma1, neden1, sapma2, neden2, devam, TR] */
  var SEC = {
    gunluk: [['She was carrying a bag in ', 'each', 'every', 'İki el var. İki şeyde {every} kullanılmaz: {each hand}.', 'all', '{all} çoğul ister. Tekil {hand} ile {each}.', ' hand.', 'Her elinde birer çanta taşıyordu.'], ['The ferry leaves ', 'every', 'each of', 'Aralık söylüyorsun: {every twenty minutes}.', 'all', 'Tekrarlanan bir iş: {every twenty minutes}.', ' twenty minutes.', 'Vapur yirmi dakikada bir kalkar.'], ['There’s a lamp on ', 'each', 'every', 'Yatağın iki yanı var. İki şeyde {each}.', 'both', '{both} çoğul ister: {both sides}. Tekil {side} ile {each}.', ' side of the bed.', 'Yatağın her iki yanında bir lamba var.'], ['I’ve read ', 'every', 'each of', '{each of} arkasında {the} ya da {her} isterdi. Tekil isimle {every}.', 'all', '{all} çoğul ister: {all the books}. Tekil isimle {every}.', ' single book in this house.', 'Bu evdeki her bir kitabı okudum.']],
    kariyer: [['There’s a door at ', 'each', 'every', 'Koridorun iki ucu var. İki şeyde {each}.', 'both', '{both} çoğul ister: {both ends}. Tekil {end} ile {each}.', ' end of the corridor.', 'Koridorun her iki ucunda birer kapı var.'], ['We have a meeting ', 'every', 'each of', 'Sıklık söylüyorsun: {every two weeks}.', 'all', 'Tekrarlanan bir iş: {every two weeks}.', ' two weeks.', 'İki haftada bir toplantımız var.'], ['Write your name on ', 'each', 'each of', '{each of} arkasında {the} isterdi. Tekil isimle {each}.', 'all', '{all} çoğul ister. Tekil {page} ile {each}.', ' page, please.', 'Her sayfaya adınızı yazın lütfen.'], ['He’s missed almost ', 'every', 'each', '{almost} hepsine yakın demek ve {every} ile gelir: {almost every}.', 'all', '{all} çoğul ister. Tekil isimle {every}.', ' meeting this year.', 'Bu yıl neredeyse her toplantıyı kaçırdı.']]
  };
  /* [cümle başı, isim/zamir, devam, TR] each of: yaz */
  var EACH = [['', 'us', ' got a different present.', 'Her birimiz farklı bir hediye aldık.'], ['There were three doors, and ', 'them', ' had a number on it.', 'Üç kapı vardı ve her birinin üstünde bir sayı vardı.'], ['She gave ', 'the children', ' a balloon.', 'Çocukların her birine bir balon verdi.'], ['I know ', 'my neighbours', ' by name.', 'Komşularımın her birini adıyla tanırım.'], ['', 'these rooms', ' has its own bathroom.', 'Bu odaların her birinin kendi banyosu var.']];
  /* [cümle başı, doğru, sapma, neden, devam, TR] each sonda, everyone / every one */
  var SON = [['These oranges are ten lira ', 'each', 'every', 'Tane fiyatı sonda {each} ile söylenir: {ten lira each}.', 'every one', 'Tane fiyatı kısaca {each}: {ten lira each}.', '.', 'Bu portakalların tanesi on lira.'], ['We had two biscuits ', 'each', 'every', '“Kişi başı”: sonda {each}. {every} arkasında isim ister.', 'everyone', 'Kişi başı bir miktar: {two biscuits each}.', '.', 'Kişi başı iki bisküvi yedik.'], ['', 'Everyone', 'Each', 'Herkesten söz ediyorsun ve grup belli değil: {Everyone}.', 'Every', '{Every} arkasında isim ister. “Herkes”: {Everyone}.', ' enjoyed the party.', 'Partide herkes eğlendi.'], ['She baked ten pies, and he ate ', 'every one', 'everyone', 'O “herkes” demek! Turtaların her biri: {every one}, iki kelime.', 'every', '{every} tek başına durmaz: {every one}.', ' of them.', 'On turta pişirdi, adam hepsini tek tek yedi.'], ['They won five hundred euros ', 'each', 'every', '“Kişi başı”: sonda {each}. {every} arkasında isim ister.', 'all', 'Kişi başına düşen miktar: {five hundred euros each}.', '.', 'Kişi başı beş yüz euro kazandılar.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function buyuk(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  T.unite({
    no: 91,
    slogan: 'Tek tek mi sayalım, topluca mı?',
    kesif: {
      tur: 'sinif',
      giris: 'Biri mercekle bakıyor: **bu**, sonra **bu**, sonra **bu**. Öteki uzaktan bakıyor: **hepsi**. Türkçede ikisi de “her”. Cümle hangisinin gözünden?',
      soru: 'Mercekle mi, uzaktan mı?',
      etiketler: [['each', 'Tek tek: each'], ['every', 'Hepsi: every']],
      maddeler: [
        { f: 'He had a bird on ___ shoulder.', tr: 'Bir sağda, bir solda.', k: 'each', cumle: 'He had a bird on each shoulder.', ipucu: 'Kaç omuz var? İki şeyde hangisi kullanılır?' },
        { f: 'I’ve counted ___ star in the sky!', tr: 'Tabii, inandık.', k: 'every', cumle: 'I’ve counted every star in the sky!', ipucu: 'Az mı, sayılamayacak kadar çok mu?' },
        { f: 'The teacher looked at ___ drawing for a minute.', tr: 'On iki resim, on iki ayrı yorum.', k: 'each', cumle: 'The teacher looked at each drawing for a minute.', ipucu: 'Öğretmen resimlere ayrı ayrı mı bakıyor?' },
        { f: 'We go to the sea ___ summer.', tr: 'Geçen yaz, ondan önceki yaz, bu yaz.', k: 'every', cumle: 'We go to the sea every summer.', ipucu: 'Ne sıklıkta sorusunun cevabı bu.' },
        { f: 'The tickets are fifty lira ___.', tr: 'Gişedeki görevli parmağıyla “bir tane” yapıyor.', k: 'each', cumle: 'The tickets are fifty lira each.', ipucu: 'Cümlenin sonunda, tek başına duran hangisi?' },
        { f: 'He rings me ___ two hours.', tr: 'İkide, dörtte, altıda ... Telefon yanıyor.', k: 'every', cumle: 'He rings me every two hours.', ipucu: 'Arkasında bir sayı var. Aralık söylüyor.' }
      ],
      sonuc: '{each}: az sayıda, **ayrı ayrı**; iki şeyde yalnız o. {every}: **hepsi birden**; sıklıkta yalnız o. Çoğu cümlede ikisi de olur, bakış açısı değişir.'
    },
    ogren: {
      sezdir: 'Müze görevlisi sabah {every painting} için ışığı açar: tek düğme, yüz tablo. Sonra bir restoratör gelir, {each painting} önünde yarım saat durur. Aynı duvar, aynı tablolar. Biri topluyor, öteki ayırıyor. Türkçedeki “her” ile “her bir” arasındaki o ince fark.',
      mantik: [
        'İkisi de **tekil** isim ister: {each room, every room}. {each} ayrı ayrı bakar, genelde az sayıdadır, **iki** şeyde yalnız o olur: {each hand}. {every} bütün gruba bakar ve sıklık söyler: {every day, every ten minutes}. {almost every} ve {every single} de {every} ile kurulur.',
        '{each} esnektir: tek başına durur ({Each was different}), {of} alır ({each of us, each of these books}), cümle sonuna gelir ({ten lira each}). {every} bunları yapamaz, yardımına {one} gelir: {every one of us}. {everyone} (bitişik) “herkes”, {every one} (ayrı) “her biri” demek.'
      ],
      kurulum: [
        ['Ayrı ayrı', 'Each student got a letter.', 'each + tekil'],
        ['Hepsi', 'Every student passed.', 'every + tekil'],
        ['Her birimiz', 'Each of us has a key.', 'each of + us / the / my'],
        ['Tanesi, kişi başı', 'They cost five euros each.', '... each (sonda)'],
        ['Sıklık', 'every day, every three hours', 'yalnız every']
      ],
      kullanim: [
        { ad: 'İki şey', ac: 'El, taraf, uç: yalnız {each}.', gunluk: [['He had an ice cream in each hand.', 'Her elinde bir dondurma vardı.']], kariyer: [['Sign at the bottom of each page.', 'Her sayfanın altını imzalayın.']] },
        { ad: 'Fiyat ve pay', ac: '{each} sonda, tek başına.', gunluk: [['How much are they each?', 'Tanesi ne kadar?'], ['We paid ten euros each.', 'Kişi başı on euro ödedik.']], kariyer: [['The teams have five people each.', 'Ekiplerde beşer kişi var.']] },
        { ad: 'each of', ac: 'Fiil tekil: {each of them has}.', gunluk: [['Each of my aunts makes a different pie.', 'Teyzelerimin her biri farklı bir turta yapar.']], kariyer: [['I spoke to each of the workers.', 'Çalışanların her biriyle konuştum.']] },
        { ad: 'every single', ac: 'Bir tanesi bile eksik değil.', gunluk: [['She remembers every single birthday.', 'Bütün doğum günlerini tek tek hatırlar.']], kariyer: [['I’ve checked every single email.', 'E-postaların hepsini tek tek kontrol ettim.']] },
        { ad: 'Sıklık', ac: '{each day} de duyulur ama aralıkta yalnız {every}.', gunluk: [['There’s a train every hour.', 'Her saat bir tren var.']], kariyer: [['We change the password every month.', 'Şifreyi her ay değiştiririz.']] }
      ],
      yazim: [
        ['everyone / every one', 'Bitişik: herkes. Ayrı: her biri, arkasına çoğu zaman of gelir.'],
        ['each', '“iiç” diye okunur, sonu ç ile kapanır.']
      ],
      tuzaklar: [
        { yanlis: 'He had a ring on every hand.', dogru: 'He had a ring on each hand.', neden: '“Her elinde” Türkçede sorun çıkarmaz. İki şey varsa {every} olmaz, {each} gelir.' },
        { yanlis: 'Each students has a book.', dogru: 'Each student has a book.', neden: '“Her öğrenci” zaten tekil. Kalabalık düşününce {-s} yazılıyor, {each} onu istemez.' },
        { yanlis: 'Every of us was tired.', dogru: 'Each of us was tired.', neden: '“Her birimiz” derken {of} gerekir. {every} {of} almaz: {each of us} ya da {every one of us}.' },
        { yanlis: 'The books are ten euros every.', dogru: 'The books are ten euros each.', neden: '“Her biri on euro.” Cümle sonunda tek başına durabilen yalnız {each}.' },
        { yanlis: 'I phone her each three days.', dogru: 'I phone her every three days.', neden: '“Üç günde bir” bir aralık. Sayının önünde {every} olur.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'They’re twenty lira each.', durum: 'Pazarda karpuzların başındasın, beş tane yığılmış. Satıcı ne dedi?', secenekTr: true,
        secenek: ['Tanesi yirmi lira.', ['Hepsi yirmi lira.', 'O zaman {all together} derdi. Sondaki {each}: tane başına.'], ['Yirmi tane kaldı.', '{lira} duydun: bu bir fiyat. {each}: tanesi.']],
        tr: 'Tanesi yirmi lira.', neden: 'Fiyatın sonundaki {each} “tane başına” demek.', ipucu: ['Son kelime {each}: hepsi mi, her biri mi?', 'Beş karpuz alsan ne kadar ödersin?'] },
      { id: 'n2', tur: 'sec', durum: 'Kerem kapıda, iki elinde birer karpuz, kapıyı ayağıyla itiyor.', cumle: 'Help me! I’ve got a watermelon in ___ hand!',
        secenek: ['each', ['every', 'İki el var. İki şeyde {every} kullanılmaz: {each hand}.'], ['both', '{both} çoğul ister: {both hands}. Tekil {hand} ile {each}.']],
        tr: 'Yardım et! Her elimde bir karpuz var!', neden: 'Yalnızca iki şey varsa “her” için {each} gelir.', ipucu: ['İnsanın kaç eli olur?', '{hand} tekil. Hangisi tekil ister?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'each', fiil: '? / of / we', durum: 'Doğum günü bitti. Beş arkadaşsınız, kapıda herkesin elinde küçük bir kutu.', cumle: 'She gave ___ a little box of chocolates.', cevap: ['each of us', 'every one of us'],
        tani: { 'every of us': '{every} {of} almaz: {each of us} ya da {every one of us}.', 'each us': 'Zamirden önce {of} gerekir: {each of us}.', 'each of we': '{of} arkasında {us}: {each of us}.', 'all of us': 'O “hepimize bir kutu” gibi duyulur. Ayrı ayrı: {each of us}.' },
        tr: 'Her birimize küçük bir kutu çikolata verdi.', neden: '“Her birimiz”: {each of us}. Kutular ayrı ayrı dağıtıldı.', ipucu: ['“Her birimiz”: {of} alabilen kelime hangisi?', '{of} arkasında {we} hangi hâlini alır?'] },
      { id: 'n4', tur: 'diz', durum: 'Doktor reçeteyi yazdı, kalemiyle üstüne vurdu.', tr: 'Sekiz saatte bir tane alın.', parca: ['Take', 'one', 'every', 'eight hours.'], sahte: ['each of', 'hour'],
        neden: 'Aralık söylerken sayının önünde {every} durur.', ipucu: ['“Sekiz saatte bir”: ne sıklıkta?', 'Sayı {eight} olunca {hours} çoğul kalır.'] },
      { id: 'n5', tur: 'sec', durum: 'Ablan eve geldi, seni mutfakta buldu. Kurabiye tepsisi bomboş.', cumle: 'You’ve eaten every ___ biscuit!',
        secenek: ['single', ['one', 'Vurgu için {every single} + isim: “bir tanesini bile bırakmadan”.'], ['of', '{every} yanında {of} gelmez: {every single biscuit}.']],
        tr: 'Bütün kurabiyeleri tek tek yemişsin!', neden: '{every single} + tekil isim: istisnasız hepsi.', ipucu: ['“Tek bir tane bile kalmamış” derken hangi kelime gelir?', '{biscuit} hemen arkada. Araya bir sıfat girer.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'each', fiil: 'two / slice / ?', durum: 'Pizza sekiz dilim, dört kişisiniz. Mina matematik öğretmeni, hemen hesapladı.', cumle: 'We can have ___.', cevap: ['two slices each', 'two each'],
        tani: { 'two slices every': 'Sonda tek başına {each} durur: {two slices each}.', 'two slice each': 'İki dilim: {two slices each}.', 'each two slices': 'Kişi başı derken {each} sona gelir: {two slices each}.', 'two slices everyone': 'Kişi başı: {two slices each}.' },
        tr: 'Kişi başı ikişer dilim yiyebiliriz.', neden: '“İkişer, beşer”: sayı + isim + {each}, en sonda.', ipucu: ['“-şer” ekini cümlenin sonunda tek kelime karşılar.', 'Önce miktarı söyle, sonra “kişi başı”.'] },
      { id: 'n7', tur: 'sec', durum: 'Tatil fotoğraflarına bakıyorsunuz. Denizden, dağdan, yine denizden ...', cumle: 'We go to the same village ___ summer.',
        secenek: ['every', ['each of', 'Sıklık söylüyorsun ve {of} burada boşta kalır: {every summer}.'], ['all', '{all summer} “bütün yaz boyunca” olurdu. “Her yaz”: {every summer}.']],
        tr: 'Her yaz aynı köye gideriz.', neden: '“Ne sıklıkta?” sorusunun cevabı {every} ile gelir.', ipucu: ['Tek bir yazdan mı, tekrarlanan yazlardan mı söz ediyor?', '{every day, every week} gibi.'] },
      { id: 'n8', tur: 'diz', durum: 'Otel müdürü gururla koridoru gösteriyor. Altı kapı, altı renk.', tr: 'Her odanın kendi rengi var.', parca: ['Each', 'room', 'has', 'its own', 'colour.'], sahte: ['rooms', 'have'],
        neden: 'Altı oda var, sen her birine ayrı ayrı bakıyorsun. {each} tekil isim ve tekil fiil ister: {has}.', ipucu: ['{Each} arkasında isim tekil mi, çoğul mu?', 'Fiil de tekil kalır.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: 'each / of / they / have', durum: 'Büyükannenin üç kedisi pencerede sıralanmış.', diyalog: [['Nora', 'They look the same to me!'], ['Büyükannen', 'Oh no. ___ a different voice. Listen!']], cevap: ['Each of them has', 'Each of them has got'],
        tani: { 'each of them have': '{each} tekil sayılır: {Each of them has}.', 'every of them has': '{every} {of} almaz: {Each of them has}.', 'each them has': 'Zamirden önce {of} gerekir: {Each of them has}.', 'each of they has': '{of} arkasında {them}: {Each of them has}.', 'all of them have': 'Olur ama ayrı ayrı bakıyor: {Each of them has}.' },
        tr: 'Yok canım. Her birinin sesi farklı. Dinle!', neden: 'Üç kedi, üç ayrı ses: {each of them} ve tekil fiil {has}.', ipucu: ['“Her birinin”: {each of} + ?, sonra tekil fiil.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki müşteri aynı tişört yığınına bakıyor, etiketler karışmış.', diyalog: [['Ali', 'They’re three for thirty euros.'], ['Ece', 'They’re thirty euros each.']],
        secenek: ['Ali’ye göre üçü 30, Ece’ye göre bir tanesi 30 euro.', ['Ece’ye göre üçü 30, Ali’ye göre bir tanesi 30 euro.', '{each}: tanesi. Bunu söyleyen Ece.'], ['İkisine göre de üç tişört 90 euro.', '{three for thirty}: üçü birden 30. Bunu Ali söyledi.']],
        tr: 'Ali: Üçü 30 euro. Ece: Tanesi 30 euro.', neden: 'Sondaki {each} fiyatı tane başına yapar, hesap üç katına çıkar.', ipucu: ['Üç tişört alsalar Ece’nin hesabı ne kadar tutar?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'minute', fiil: '? / five / minute', durum: 'Bebek uyudu ama kardeşin çocuk odasının kapısından ayrılmıyor.', diyalog: [['Sen', 'Sit down! She’s fine.'], ['Kardeşin', 'I know, but I have to check ___.']], cevap: ['every five minutes'],
        tani: { 'each five minutes': 'Aralıkta sayının önüne {every} gelir: {every five minutes}.', 'every five minute': 'Sayı beş, isim çoğul: {every five minutes}.', 'all five minutes': 'Tekrarlanan bir iş: {every five minutes}.', 'in five minutes': 'O “beş dakika sonra” demek: {every five minutes}.' },
        tr: 'Biliyorum ama beş dakikada bir bakmam lazım.', neden: '“Beş dakikada bir”: {every} + sayı + çoğul isim.', ipucu: ['“... -de bir” için hangisi: {each} mi, {every} mi?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ile bir bahçe partisi düzenliyorsunuz. Yirmi misafir, dört masa. Kim nereye, kişi başı ne, ne sıklıkta ne yapılacak?', diyalog: [['Nora', 'Twenty people! How do we do this?'], ['Sen', '...']],
        olcut: ['{each} + tekil isim ve sonda duran bir {each}.', 'Sıklık için {every}.', 'Bir {each of them / each of us}.'], ornek: 'Don’t panic! We’ll put five people at each table. Everyone gets one plate and two spoons. We’ll make sixty small pies, so that’s three each. I’ll bring cold water every fifteen minutes. Each of us can look after two tables. And please talk to every single guest, even my uncle. He tells the same story every year!' },
      { id: 'o5', tur: 'sec', durum: 'Kampta sayım var. Rehberin listesinde on iki isim.', diyalog: [['Rehber', 'Is ___ here?'], ['Deniz', 'Kerem’s still in the river.']],
        secenek: ['everyone', ['every one', 'Ayrı yazılınca “her biri” olur ve {of} bekler. “Herkes”: {everyone}.'], ['each', 'Herkesi soruyor: {everyone}. {each} ayrı ayrı bakar.']],
        tr: 'Herkes burada mı?', neden: 'Bitişik {everyone} = {everybody}: herkes.', ipucu: ['“Herkes” bitişik mi yazılır, ayrı mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'one', fiil: 'every / ? / of / they', durum: 'On yumurtayla geldin. Poşet düştü. Sam yerdeki sarı göle bakıyor.', diyalog: [['Sam', 'Are any of them OK?'], ['Sen', 'No. I’ve broken ___.']], cevap: ['every one of them', 'every single one of them', 'all of them'],
        tani: { 'every of them': '{every} {of} almaz, araya {one} girer: {every one of them}.', 'everyone of them': 'Bitişik yazılınca “herkes” olur: {every one of them}.', 'every one of they': '{of} arkasında {them}: {every one of them}.', 'each them': 'Araya {of} girer, burada {every one of them} isteniyor.' },
        tr: 'Hayır. Hepsini tek tek kırdım.', neden: '{every} {of} ile gelmek isterse {one} yardım eder: {every one of them}.', ipucu: ['{every} ile {of} arasına küçük bir sayı girer.'] },
      { id: 'o7', tur: 'diz', durum: 'Takım yemeğe çıktı, hesap uzun. Ali telefonunun hesap makinesini açtı.', tr: 'Kişi başı yüz lira ödememiz gerekiyor.', parca: ['We need', 'to pay', 'a hundred lira', 'each.'], sahte: ['every.', 'paying'],
        neden: '“Kişi başı” en sonda {each} ile söylenir.', ipucu: ['{every} arkasında isim olmadan durabilir mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Yedi kardeşli bir dev ailesi var. Her birinin bir tuhaflığı var, ama hepsinin ortak bir alışkanlığı da var. Aileyi tanıt.',
        olcut: ['{each of them / each brother} tekil fiille.', '{every} bir alışkanlık ya da sıklık için.', 'Sonda duran bir {each}: “kişi başı, tanesi”.'], ornek: 'There are seven giants in the Boulder family. Each of them has a different job. The oldest one moves hills, and the youngest one only moves the furniture. Each brother sleeps in his own valley. They eat forty pancakes each for breakfast. Every Sunday they sit on the same mountain and sing. Every single window in the town shakes. Nobody complains, because each giant leaves a big box of apples at the door on Monday.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Arkadaşlarla bir hafta sonu gezisinin masrafını böl: kişi başı ne kadar, her biriniz ne getiriyor, ne sıklıkta mola?', kariyer: 'Ekibinle bir projeyi paylaş: her birinize ne düşüyor, kişi başı kaç iş, ne sıklıkta toplantı?',
        olcut: ['Sonda {each} ile bir pay ya da fiyat.', '{each of us / you} ve tekil fiil.', '{every} + sayı + çoğul: {every two days}.'], ornek: 'Hi team! There are twelve tasks, so that’s three each. Each of us has a different colour on the list. Please write one line about each task when you finish it. We’ll have a short meeting every two days, not every morning. I’ve read every single comment from the client, and most of them are about the font. The good news is that we get a free lunch each!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Sihirli bir dükkânda her şey konuşuyor. Müşteri raftaki her bir eşyayla tek tek tanışıyor. Eşyalar ne istiyor, tanesi kaç para?',
        olcut: ['{each} ayrı ayrı bakış için.', '{every} hepsi ya da sıklık için.', 'Bir fiyat: {... each}.'], ornek: 'The shop was dark, but every shelf was talking. I walked slowly and listened to each cup. The blue one wanted hot milk every night. The red one was afraid of spoons. “How much are you?” I asked. “Ten euros each,” they said, “but we don’t like each other.” I bought two and put one in each pocket. They argued all the way home.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Fiyat etiketlerinde {each}, reklamlarda {every day}, oyunlarda {each player} yazar. Üç örnek bul ya da hatırla. Tek tek mi bakıyor, hepsine mi?',
        olcut: ['Gerçek örnekler yakaladım.', '{each} ile {every} seçimini açıkladım.', 'Kendi oyun kuralımı yazdım.'], ornek: 'In a game I read: Each player takes seven cards. They take them one by one, so it’s “each”. On a price label it says: 2.50 each. That’s for one. On my toothpaste I read: Use it every day. My rule for our game night: Each player brings a snack, and we change seats every ten minutes.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Almost ___ house in this street has a cat.', secenek: ['every', ['each', '{almost} hepsine yakın demek, {every} ile gelir: {almost every house}.'], ['all', '{all} çoğul ister. Tekil {house} ile {every}.']], tr: 'Bu sokaktaki neredeyse her evin bir kedisi var.', neden: '{almost every}: “neredeyse her”. {almost each} kurulmaz.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'side', fiil: '? / side', cumle: 'There was a guard on ___ of the gate, one on the left and one on the right.', cevap: ['each side', 'either side'], tani: { 'every side': 'İki yan var: {each side}.', 'each sides': '{each} tekil ister: {each side}.', 'both sides': 'Olur. Burada {side} tekil isteniyor: {each side}.' }, tr: 'Kapının her iki yanında bir nöbetçi vardı, biri solda biri sağda.', neden: 'İki yandan her biri: {each side}.' },
      { id: 'h3', tur: 'sec', cumle: 'There were four cakes, and ___ was better than the last.', secenek: ['each', ['every', '{every} tek başına durmaz: {each} ya da {every one}.'], ['everyone', 'O “herkes” demek. Pastalardan her biri: {each}.']], tr: 'Dört pasta vardı ve her biri bir öncekinden güzeldi.', neden: '{each} isim olmadan tek başına da özne olabilir.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'single', fiil: 'every / ? / day', cumle: 'He wears the same yellow jumper ___, even in August!', cevap: ['every single day'], tani: { 'every day': 'Doğru. Vurguyu artırmak için {single}: {every single day}.', 'every single days': '{every} tekil ister: {every single day}.', 'each single day': 'Vurgulu kalıp {every single day}.' }, tr: 'Aynı sarı kazağı istisnasız her gün giyiyor, ağustosta bile!', neden: '{every single day}: “istisnasız her gün”.' },
      { id: 'h5', tur: 'sec', cumle: 'Each of these keys ___ a different door.', secenek: ['opens', ['open', '{each of} ardından fiil tekil: {opens}.'], ['are opening', '{each} tekil, üstelik bu genel bir bilgi: {opens}.']], tr: 'Bu anahtarların her biri farklı bir kapıyı açar.', neden: '{each of these keys}: her biri, tekil fiille.' },
      { id: 'h6', tur: 'diz', tr: 'Her çocuğa bir elma verdim.', parca: ['I gave', 'each', 'child', 'an apple.'], sahte: ['children', 'to'], neden: '{each} + tekil isim. {give} yanında kişi hemen gelirse {to} gerekmez.' }
    ],

    uret: [
      function () {
        var o = al(SEC);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'each' ? 'İki şey ya da ayrı ayrı bakış: {each} + tekil.' : 'Hepsi birden ya da sıklık: {every}.' };
      },
      function () {
        var o = R.sec(EACH), c = 'each of ' + o[1], t = {};
        if (!o[0]) c = buyuk(c);
        t['every of ' + o[1]] = '{every} {of} almaz: {' + c + '}.';
        t['each ' + o[1]] = 'Araya {of} girer: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: 'each', fiil: '? / of / ' + ({ us: 'we', them: 'they' }[o[1]] || o[1]), tani: t, cumle: o[0] + '___' + o[2], cevap: [c, (o[0] ? 'every' : 'Every') + ' one of ' + o[1]], tr: o[3], neden: '“Her biri”: {each of} + belli grup ya da zamir.' };
      },
      function () {
        var o = R.sec(SON);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'each' ? 'Tane fiyatı ve kişi başı pay: cümle sonunda {each}.' : 'Bitişik {everyone} “herkes”, ayrı {every one} “her biri”.' };
      }
    ]
  });
})();
