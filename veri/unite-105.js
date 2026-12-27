/* Ünite 105: Karşılaştırma 1 (cheaper, more expensive, better, worse, further; more slowly) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [sıfat, karşılaştırma, sapma, neden, cümle başı, devam, TR] */
  var KISA = [['cheap', 'cheaper', 'more cheap', 'Tek hece {-er} alır: {cheaper}.', 'The bus is ', ' than the train.', 'Otobüs trenden daha ucuz.'], ['big', 'bigger', 'biger', '{g} ikizleşir: {bigger}.', 'Their dog is ', ' than their car.', 'Köpekleri arabalarından büyük.'], ['easy', 'easier', 'more easy', '{-y} ile biten {-ier} olur: {easier}.', 'It’s ', ' to say it than to do it.', 'Söylemesi yapmasından kolay.'], ['thin', 'thinner', 'thiner', '{n} ikizleşir: {thinner}.', 'This phone is ', ' than a biscuit.', 'Bu telefon bir bisküviden ince.'], ['happy', 'happier', 'more happy', '{-y} ile biten {-ier} olur: {happier}.', 'You look ', ' today.', 'Bugün daha mutlu görünüyorsun.'], ['late', 'later', 'more late', 'Tek hece {-er} alır: {later}.', 'We arrived ', ' than the pizza.', 'Pizzadan sonra vardık.']];
  var UZUN = {
    gunluk: [['This sofa’s ', 'more comfortable', 'comfortabler', 'Uzun sıfat {more} alır: {more comfortable}.', 'more comfortabler', 'Bir işaret yeter: {more comfortable}.', ' than my bed.', 'Bu kanepe yatağımdan rahat.'], ['My brother’s ', 'taller', 'more tall', 'Tek hece {-er} alır: {taller}.', 'more taller', 'Bir işaret yeter: {taller}.', ' than me.', 'Kardeşim benden uzun.'], ['Holidays are ', 'more expensive', 'expensiver', 'Uzun sıfat {more} alır: {more expensive}.', 'more expensiver', 'Bir işaret yeter: {more expensive}.', ' in August.', 'Tatiller ağustosta daha pahalı.'], ['The book was ', 'better', 'gooder', '{good} kılık değiştirir: {better}.', 'more good', '{good} kılık değiştirir: {better}.', ' than the film.', 'Kitabı filminden iyiydi.'], ['My cold’s ', 'worse', 'badder', '{bad} kılık değiştirir: {worse}.', 'more bad', '{bad} kılık değiştirir: {worse}.', ' today.', 'Nezlem bugün daha kötü.']],
    kariyer: [['The new system’s ', 'more reliable', 'reliabler', 'Uzun sıfat {more} alır: {more reliable}.', 'more reliabler', 'Bir işaret yeter: {more reliable}.', '.', 'Yeni sistem daha güvenilir.'], ['Our prices are ', 'lower', 'more low', 'Tek hece {-er} alır: {lower}.', 'more lower', 'Bir işaret yeter: {lower}.', ' than theirs.', 'Bizim fiyatlarımız onlarınkinden düşük.'], ['Mondays are ', 'busier', 'more busy', '{-y} ile biten {-ier} olur: {busier}.', 'more busier', 'Bir işaret yeter: {busier}.', ' than Fridays.', 'Pazartesiler cumalardan yoğun.'], ['This job’s ', 'more interesting', 'interestinger', 'Uzun sıfat {more} alır: {more interesting}.', 'more interestinger', 'Bir işaret yeter: {more interesting}.', ' than my last one.', 'Bu iş bir öncekinden ilginç.'], ['The results are ', 'better', 'gooder', '{good} kılık değiştirir: {better}.', 'more better', 'Bir işaret yeter: {better}.', ' than last year’s.', 'Sonuçlar geçen yılkilerden iyi.']]
  };
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] zarflar */
  var ZARF = [['Could you speak ', 'more slowly', 'slowlier', '{-ly} zarfı {more} alır: {more slowly}.', 'more slow', 'Fiili anlatan zarf: {more slowly}.', ', please?', 'Daha yavaş konuşabilir misiniz lütfen?'], ['She got up ', 'earlier', 'more early', '{-y} ile biten {-ier} olur: {earlier}.', 'more earlier', 'Bir işaret yeter: {earlier}.', ' than the birds.', 'Kuşlardan erken kalktı.'], ['You’ll have to work ', 'harder', 'more hardly', '{hardly} “neredeyse hiç” demek! {hard} → {harder}.', 'more hard', '{hard} {-er} alır: {harder}.', '.', 'Daha çok çalışman gerekecek.'], ['He drives ', 'more carefully', 'carefullier', '{-ly} zarfı {more} alır: {more carefully}.', 'more careful', 'Fiili anlatan zarf: {more carefully}.', ' now.', 'Artık daha dikkatli araba kullanıyor.'], ['I sleep ', 'better', 'more well', '{well} kılık değiştirir: {better}.', 'weller', '{well} kılık değiştirir: {better}.', ' by the sea.', 'Deniz kenarında daha iyi uyurum.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 105,
    slogan: 'Hangisi daha büyük?',
    kesif: {
      tur: 'sinif',
      giris: 'Kelimeyi sesli söyle ve heceleri say. Kısa olanlar kuyruk takar, uzun olanlar önüne bir yardımcı ister. Sen nereye koyardın?',
      soru: '-er mi, more mu?',
      etiketler: [['er', 'Kuyruk: -er'], ['more', 'Yardımcı: more']],
      maddeler: [
        { f: 'cheap', tr: 'ucuz', k: 'er', cumle: 'The bus is cheaper.', ipucu: 'Kaç hece? “çiip”' },
        { f: 'expensive', tr: 'pahalı', k: 'more', cumle: 'The taxi’s more expensive.', ipucu: 'Kaç hece? “ik-spen-siv”' },
        { f: 'funny', tr: 'komik', k: 'er', cumle: 'Your joke was funnier.', ipucu: 'İki hece ama son harfi y.' },
        { f: 'comfortable', tr: 'rahat', k: 'more', cumle: 'These shoes are more comfortable.', ipucu: 'Sonuna kuyruk takılsa söyleyebilir misin?' },
        { f: 'old', tr: 'yaşlı, eski', k: 'er', cumle: 'My sister’s older than me.', ipucu: 'Tek hece.' },
        { f: 'interesting', tr: 'ilginç', k: 'more', cumle: 'The book’s more interesting.', ipucu: 'Uzun kelime kuyruk taşımaz.' }
      ],
      sonuc: 'Tek hece ve {-y} ile bitenler {-er}: {cheaper, older, funnier}. Uzunlar {more}: {more expensive}. İkisi **birden** olmaz: {more cheaper} yok.'
    },
    ogren: {
      sezdir: 'Pazarda iki karpuz arasında kaldın. Türkçede “daha büyük” dersin, iş biter: her sıfatın önüne “daha”. İngilizce burada heceleri sayar. Kısa kelime kendi başının çaresine bakar ({bigger}), uzun kelime yardımcı çağırır ({more delicious}).',
      mantik: [
        'Tek hece + {-er}: {cheaper, longer}. Sessiz-sesli-sessiz biterse son harf ikizleşir: {big → bigger, hot → hotter}. {-y} → {-ier}: {easy → easier}. Uzunlar {more}: {more careful, more expensive}. Üç asi: {good → better, bad → worse, far → further}.',
        'Neyden daha? {than} ile: {older than me}. Zarflarda {-ly} biten {more} alır: {more slowly}. {fast, hard, early, late} ise {-er}: {faster, harder, earlier}. İkisi arasında kalan birkaç kelime de var: {quieter} da olur, {more quiet} da.'
      ],
      kurulum: [
        ['Kısa', 'The bus is cheaper than the taxi.', 'sıfat + -er + than'],
        ['-y ile biten', 'Today was easier.', '-y → -ier'],
        ['Uzun', 'It’s more expensive than I thought.', 'more + sıfat + than'],
        ['Asiler', 'better, worse, further', 'good, bad, far'],
        ['Zarf', 'Drive more slowly. Come earlier.', 'more + -ly / -er']
      ],
      kullanim: [
        { ad: 'Seçim yaparken', ac: 'İki seçeneği yan yana koyup tartarsın. Kısa sıfat {-er}, uzun sıfat {more} alır.', gunluk: [['The red one’s nicer, but it’s more expensive.', 'Kırmızı daha hoş ama daha pahalı.']], kariyer: [['Flying is faster, but the train’s cheaper.', 'Uçak daha hızlı ama tren daha ucuz.']] },
        { ad: 'Eskiyle şimdi', ac: 'Karşılaştırdığın şey başka biri değil, aynı şeyin eski hâli.', gunluk: [['You look happier these days.', 'Bu günlerde daha mutlu görünüyorsun.']], kariyer: [['The new office is bigger than the old one.', 'Yeni ofis eskisinden büyük.']] },
        { ad: 'Umulandan farklı', ac: '{than I thought, than usual}.', gunluk: [['It was easier than I thought.', 'Sandığımdan kolaydı.']], kariyer: [['We’re busier than usual.', 'Her zamankinden yoğunuz.']] },
        { ad: 'Rica', ac: 'Biraz daha şöyle yapar mısın?', gunluk: [['Can you walk more slowly, please?', 'Daha yavaş yürüyebilir misin lütfen?']], kariyer: [['Could we meet earlier tomorrow?', 'Yarın daha erken buluşabilir miyiz?']] },
        { ad: 'İyi ve kötü', ac: '{better, worse}: {more} istemez.', gunluk: [['I feel better today, thanks.', 'Bugün daha iyiyim, sağ ol.']], kariyer: [['The traffic’s worse on Mondays.', 'Trafik pazartesileri daha kötü.']] }
      ],
      yazim: [
        ['big → bigger', 'Tek harf ikizleşir: hotter, thinner, wetter. Ama cheaper, longer: ikizleşme yok.'],
        ['than / then', 'than: “-den”, karşılaştırma. then: “sonra”. Tek harf, iki ayrı iş.']
      ],
      tuzaklar: [
        { yanlis: 'It’s more cheaper.', dogru: 'It’s cheaper.', neden: '“Daha ucuz”daki “daha” sana {more} dedirtir. {-er} zaten “daha” demek, iki kere söyleme.' },
        { yanlis: 'It’s more cheap than the taxi.', dogru: 'It’s cheaper than the taxi.', neden: 'Türkçede her sıfata “daha” gelir. İngilizcede tek hece {-er} alır.' },
        { yanlis: 'She’s older from me.', dogru: 'She’s older than me.', neden: '“Ben-den büyük”teki “-den” {from} çağırır. Karşılaştırmanın kelimesi {than}.' },
        { yanlis: 'Mine is gooder.', dogru: 'Mine is better.', neden: '{good} asi: {better}. {bad} de öyle: {worse}.' },
        { yanlis: 'Can you speak slowlier?', dogru: 'Can you speak more slowly?', neden: '{-ly} ile biten zarf bir kuyruk daha taşımaz, {more} alır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'The blue one’s cheaper.', durum: 'İki şemsiye var: kırmızı ve mavi. Satıcı sana bir iyilik yapıyor. Ne dedi?', secenekTr: true,
        secenek: ['Mavi olan daha ucuz.', ['Mavi olan çok ucuz.', 'O {very cheap} olurdu. {-er}: “daha”.'], ['Mavi olan daha pahalı.', '{cheap}: ucuz. Pahalı {more expensive} olurdu.']],
        tr: 'Mavi olan daha ucuz.', neden: '{cheap} + {-er}: “daha ucuz”. Tek hece kendi kuyruğunu taşır.', ipucu: ['Kelimenin sonundaki kuyruğu dinle.', 'İyilik yapan satıcı ne söyler?'] },
      { id: 'n2', tur: 'sec', durum: 'Ayakkabıcıda iki çift denedin. Birinin fiyatı seni oturttu.', cumle: 'These are nice, but they’re ___ than the others.',
        secenek: ['more expensive', ['expensiver', 'Uzun sıfat kuyruk taşımaz, yardımcı ister: {more expensive}.'], ['more expensiver', '“Daha” iki kere söylenmiş. Bir işaret yeter: {more expensive}.']],
        tr: 'Bunlar güzel ama ötekilerden pahalı.', neden: 'Uzun sıfat önüne yardımcı alır: {more expensive}. Kuyruk yok.', ipucu: ['Heceleri say: “ik-spen-siv”.', 'Uzun kelime yardımcı ister.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'big', fiil: 'big', durum: 'İki karpuz yan yana. Pazarcı ötekini gösterip göz kırptı.', cumle: 'Can I have that one? It’s ___.', cevap: ['bigger'],
        tani: { biger: '{g} ikizleşir: {bigger}.', 'more big': 'Tek hece {-er} alır: {bigger}.', 'more bigger': 'Bir işaret yeter: {bigger}.', big: 'İkisinden biri “daha” büyük: {bigger}.' },
        tr: 'Şunu alabilir miyim? Daha büyük.', neden: 'Tek hece + {-er}, son harf ikizleşir: {bigger}.', ipucu: ['Tek hece: kuyruk takar.', 'Son harf ikizleşiyor.'] },
      { id: 'n4', tur: 'diz', durum: 'Aile fotoğrafı. Kuzenin kimin büyük olduğunu soruyor.', tr: 'Ablam benden üç yaş büyük.', parca: ['My sister', 'is', 'three years', 'older', 'than', 'me.'], sahte: ['from', 'more'],
        neden: 'Fark önde: {three years older}. “Benden”: {than me}.', ipucu: ['“Ben-den” için {from} değil.', 'Yaş farkı sıfattan önce gelir.'] },
      { id: 'n5', tur: 'sec', durum: 'Dün burnun akıyordu, bugün sesin de gitti.', cumle: 'I feel ___ than yesterday.',
        secenek: ['worse', ['badder', '{bad} kuyruk takmaz, bambaşka bir kelime olur: {worse}.'], ['more bad', '{bad} yardımcı da istemez, kılık değiştirir: {worse}.']],
        tr: 'Kendimi dünden kötü hissediyorum.', neden: '{bad → worse}: asi üçlüden biri, ne {-er} ne {more} ister.', ipucu: ['{bad} kuyruk takmaz, bambaşka bir kelime olur.', '{better} kelimesinin tersi.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'easy', fiil: 'easy', durum: 'Sınavdan çıktın, omuzların indi. Bütün gece boşuna korkmuşsun.', cumle: 'It was ___ than I thought!', cevap: ['easier'],
        tani: { 'more easy': '{-y} ile biten {-ier} olur: {easier}.', easyer: '{y} → {i}: {easier}.', 'more easier': 'Bir işaret yeter: {easier}.', easily: 'O zarf. “Daha kolay”: {easier}.' },
        tr: 'Sandığımdan kolaydı!', neden: '{easy → easier}: {y} yerini {i} harfine bırakır.', ipucu: ['İki hece ama {y} ile bitiyor.', '{y} ne oluyor?'] },
      { id: 'n7', tur: 'sec', durum: 'Turist rehberi makineli tüfek gibi konuşuyor. Elini kaldırdın.', cumle: 'Excuse me, could you speak ___?',
        secenek: ['more slowly', ['slowlier', '{-ly} ile biten zarf {more} alır: {more slowly}.'], ['more slow', 'Fiili anlatan zarf: {more slowly}.']],
        tr: 'Affedersiniz, daha yavaş konuşabilir misiniz?', neden: '{slowly} zaten kuyruklu, ikincisini taşımaz: {more slowly}.', ipucu: ['{slowly} zaten bir kuyruk taşıyor.', 'İkinci kuyruk yerine yardımcı kelime.'] },
      { id: 'n8', tur: 'diz', durum: 'Arkadaşın iki lokanta arasında kaldı.', tr: 'Köşedeki yer daha iyi.', parca: ['The place', 'on the corner', 'is', 'better.'], sahte: ['more', 'gooder.'],
        neden: '{good → better}: “daha” anlamı içinde, {more} istemez.', ipucu: ['{good} kuyruk takmaz, kılık değiştirir.', 'Tarif lokantanın arkasında.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'comfortable', fiil: 'comfortable', durum: 'Mobilya mağazası. Ece bir koltukta, sen ötekinde. Ece çoktan gözlerini kapamış.', diyalog: [['Sen', 'I like this one. It’s cheaper.'], ['Ece', 'But this one’s ___. Good night.']], cevap: ['more comfortable'],
        tani: { comfortabler: 'Uzun sıfat kuyruk taşımaz, {more} alır: {more comfortable}.', 'more comfortabler': 'Bir işaret yeter: {more comfortable}.', comfortable: 'İkisini karşılaştırıyor: {more comfortable}.', 'more confortable': '{n} değil {m}: {comfortable}.' },
        tr: 'Ama bu daha rahat. İyi geceler.', neden: 'Uzun sıfat yardımcı ister: {more comfortable}. Sondaki {-er} olmaz.', ipucu: ['“Daha rahat”: kelimenin boyuna bak.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı iki daireyi gezdi.', diyalog: [['Ali', 'The first flat’s bigger, but it’s noisier.'], ['Nora', 'The second one’s smaller, but it’s nicer.']],
        secenek: ['İlk daire büyük ama gürültülü, ikincisi küçük ama daha hoş.', ['İlk daire küçük ama hoş, ikincisi büyük ama gürültülü.', '{The first flat’s bigger}: büyük olan ilki.'], ['İki daire de aynı büyüklükte.', '{bigger} ve {smaller}: boyları farklı.']],
        tr: 'Ali: İlk daire daha büyük ama daha gürültülü. Nora: İkincisi daha küçük ama daha hoş.', neden: '{bigger, noisier, smaller, nicer}: dördü de kısa, dördü de kuyruklu.', ipucu: ['{first} ve {second} kimin cümlesinde, hangi sıfatlarla?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'far', fiil: 'far / than', durum: 'Bir saattir yürüyorsunuz. Harita “on dakika” demişti.', diyalog: [['Mina', 'Are you sure it’s near?'], ['Sen', 'It’s a bit ___ I thought.']], cevap: ['further than', 'farther than'],
        tani: { 'more far than': '{far} asi: {further than}.', 'farer than': '{far} asi: {further than}.', 'further then': 'Karşılaştırmanın kelimesi {than}: {further than}.', 'further from': '“Sandığım-dan” için {than}: {further than}.', further: '“Sandığımdan” için {than} de gerekir.' },
        tr: 'Sandığımdan biraz uzakmış.', neden: 'Sandığından daha uzak çıktı. {far} düzensizdir: {farer} olmaz, {further} ya da {farther} olur.', ipucu: ['{far} asi üçlüden biri. “-den” için {than}.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora köpek mi kedi mi alacak, karar veremiyor. İkisini karşılaştır ve bir taraf tut.', diyalog: [['Nora', 'I can’t decide. What do you think?'], ['Sen', '...']],
        olcut: ['En az iki {-er}, iki {more}.', 'Bir {better} ya da {worse}.', 'En az iki {than}.'], ornek: 'Cats are cheaper than dogs, and they’re quieter. But dogs are more friendly. A dog’s happier to see you than your own family. Cats are more independent. That’s a nicer word for rude. Dogs need more exercise, so you’ll get up earlier. If you like your bed, a cat’s better. If you like people, get a dog. If you like money, get a plant.' },
      { id: 'o5', tur: 'sec', durum: 'Kerem yeni telefonuyla övünüyor. Eskisi masanın öbür ucunda, sessiz.', diyalog: [['Kerem', 'It’s got a better camera.'], ['Ece', 'But your old one was ___. It lived through the washing machine.']],
        secenek: ['stronger', ['more strong', '{strong} tek hece, {more} istemez, kuyruk takar: {stronger}.'], ['more stronger', '“Daha” iki kere söylenmiş. Bir işaret yeter: {stronger}.']],
        tr: 'Ama eskisi daha sağlamdı. Çamaşır makinesinden sağ çıktı.', neden: '{strong} tek hece, kuyruğunu kendi takar: {stronger}.', ipucu: ['{strong} kaç hece?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'early', fiil: 'leave / early', durum: 'Uçak dokuzda, trafik felç. Taksideki saat dokuza on var.', diyalog: [['Sam', 'We’re going to miss it.'], ['Sen', 'I told you! We should have ___!']], cevap: ['left earlier'],
        tani: { 'leave earlier': '{should have} + üçüncü biçim: {left earlier}.', 'left more early': '{-y} ile biten {-ier} olur: {left earlier}.', 'left more earlier': 'Bir işaret yeter: {left earlier}.', 'left early': 'Çıktığınızdan “daha” erken: {left earlier}.', 'left earlyer': '{y} → {i}: {left earlier}.' },
        tr: 'Sana söyledim! Daha erken çıkmalıydık!', neden: 'Pişmansınız: Daha erken çıkmalıydınız. {early} sonundaki {y}, {-er} gelince {i} olur.', ipucu: ['“Çıkmalıydık”: üçüncü biçim. “Daha erken”: {y} harfine dikkat.'] },
      { id: 'o7', tur: 'diz', durum: 'Nine torununa bakıp içini çekiyor.', tr: 'Bu, göründüğünden daha zor.', parca: ['This is', 'harder', 'than', 'it looks.'], sahte: ['more', 'then'],
        neden: '{hard → harder}. {than} arkasında cümle de gelir: {than it looks}.', ipucu: ['Tek hece: kuyruk. {than} mı, {then} mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'İki komşu yıllardır her konuda yarışıyor: çocuklar, bahçe, araba, hatta hastalıklar. Balkondan balkona son atışmalarını yaz.',
        olcut: ['En az üç {-er}, üç {more}.', '{better} ve {worse}.', 'En az üç {than}.'], ornek: 'My tomatoes are redder than yours. Mine are smaller, but they’re more delicious. My son’s car is faster. My daughter’s car is more expensive, and she drives more carefully. My back is worse than yours! My knee is noisier than your back. Listen! My cat’s more intelligent than your cat. Your cat’s in my kitchen, so mine must be a better cook. You’re more annoying than the rain. And you’re later than usual. The tea’s getting cold. Come over.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Beş yıl önceki kendinle bugünkü kendini karşılaştır: neler daha iyi, neler daha zor, neyi daha yavaş ya da hızlı yapıyorsun?', kariyer: 'Eski işinle yenisini ya da evden çalışmayla ofisi karşılaştır: neler daha iyi, neler daha zor, neyi daha hızlı yapıyorsun?',
        olcut: ['En az iki {-er}, iki {more}.', 'En az bir zarf: {more slowly, faster}.', 'Bir {than} + cümle: {than I thought}.'], ornek: 'Working from home is quieter than the office, but it’s lonelier. I get up later, and I finish earlier. My coffee’s better now, and it’s cheaper. The meetings are more boring because I can see my bed. I answer messages more quickly, but I think more slowly after lunch. It’s harder than I expected. My chair is worse, but my socks are warmer.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Güneş ile Ay bir radyo programında kapışıyor: kim daha önemli? İkisini de konuştur.',
        olcut: ['En az üç {-er}, iki {more}.', 'Birinden biri {better} dedi, öbürü {worse}.', 'Son söz beklenmedik.'], ornek: 'Sun: I’m bigger, older and hotter. Moon: You’re louder, too. I’m more romantic. Nobody writes songs about lunch. Sun: Without me, you’d be darker than a cave! Moon: That’s true, but people sleep better with me. You only make them redder. Sun: My work’s more important. Moon: And your ending will be worse. Shall we ask the Earth? Earth: You’re both nicer from here.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Reklamlarda {faster, thinner, better}, paketlerde {now with more fruit}, sporda {higher, stronger} geçer. Üç örnek bul ya da hatırla. Kuyruk mu, yardımcı mı? Neyden daha?',
        olcut: ['Gerçek örnekler yakaladım.', 'Kuyruğu ya da {more} kelimesini gösterdim.', 'Kendi reklamımı yazdım.'], ornek: 'An advert says: Thinner. Lighter. Faster. They all have “-er”, but faster than what? On a packet I read: more delicious than ever. It’s a long word, so it has “more”. A shop window says: Bigger bags, better prices. My advert for my old bicycle: Slower, heavier, more honest.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'It’s ___ today than it was yesterday. Take a hat.', secenek: ['hotter', ['hoter', '{big → bigger} gibi, son harf ikizleşir: {hotter}.'], ['more hot', '{hot} tek hece, {more} istemez, kuyruk takar: {hotter}.']], tr: 'Bugün hava dünden sıcak. Şapka al.', neden: 'Sessiz-sesli-sessiz biten tek hecede son harf ikizleşir: {hot → hotter}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'good', fiil: 'good / than', cumle: 'You sing much ___ me.', cevap: ['better than'], tani: { 'more good than': '{good} asi: {better than}.', 'gooder than': '{good} asi: {better than}.', 'more better than': 'Bir işaret yeter: {better than}.', 'better from': '“Ben-den” için {than}: {better than}.', 'better then': 'Karşılaştırmanın kelimesi {than}: {better than}.' }, tr: 'Benden çok daha iyi şarkı söylüyorsun.', neden: '{good} de {well} de {better} olur.' },
      { id: 'h3', tur: 'sec', cumle: 'The second question was ___ than the first.', secenek: ['more difficult', ['difficulter', 'Üç heceli sıfat kuyruk taşımaz, {more} alır: {more difficult}.'], ['more difficulter', '“Daha” iki kere söylenmiş. Bir işaret yeter: {more difficult}.']], tr: 'İkinci soru birinciden zordu.', neden: '{difficult} üç hece: önüne {more} gelir, sonu değişmez.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'long', fiil: 'long / than', cumle: 'The queue’s ___ yesterday.', cevap: ['longer than'], tani: { 'more long than': 'Tek hece {-er} alır: {longer than}.', 'longer then': 'Karşılaştırmanın kelimesi {than}: {longer than}.', 'longer from': '“Dün-den” için {than}: {longer than}.', 'long than': '{than} varsa sıfat da kuyruk ister: {longer than}.' }, tr: 'Kuyruk dünkünden uzun.', neden: 'Tek hece {-er} alır, “dün-den” için {than} gelir: {longer than yesterday}.' },
      { id: 'h5', tur: 'sec', cumle: 'I earn less than you, but I’m ___.', secenek: ['happier', ['happyer', 'Kuyruk gelince {y} yerini {i} harfine bırakır: {happier}.'], ['more happier', '“Daha” iki kere söylenmiş. Bir işaret yeter: {happier}.']], tr: 'Senden az kazanıyorum ama daha mutluyum.', neden: '{-y} → {-ier}. “Daha az” ise {less}.' },
      { id: 'h6', tur: 'diz', tr: 'Bugün trafik her zamankinden kötü.', parca: ['The traffic', 'is worse', 'than', 'usual', 'today.'], sahte: ['always', 'from'], neden: '“Her zamankinden”: {than usual}. {bad → worse}.' }
    ],

    uret: [
      function () {
        var o = R.sec(KISA), t = {};
        t[o[2]] = o[3];
        t[o[0]] = '“Daha” için kuyruk gerekir: {' + o[1] + '}.';
        t['more ' + o[1]] = 'Bir işaret yeter: {' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[0], fiil: o[0], tani: t, cumle: o[4] + '___' + o[5], cevap: [o[1]], tr: o[6], neden: 'Tek hece ve {-y} ile bitenler {-er} alır.' };
      },
      function () {
        var o = al(UZUN);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: /^more/.test(o[1]) ? 'Uzun sıfat + {more}.' : /better|worse/.test(o[1]) ? 'Asiler: {good → better, bad → worse}.' : 'Kısa sıfat + {-er}.' };
      },
      function () {
        var o = R.sec(ZARF);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: /^more/.test(o[1]) ? '{-ly} ile biten zarf {more} alır.' : '{fast, hard, early, late, well}: {-er} ya da {better}.' };
      }
    ]
  });
})();
