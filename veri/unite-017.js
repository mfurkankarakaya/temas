/* Ünite 17: have ve have got */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  /* Sahiplik: [İngilizce, Türkçe ad, çekim: im/imiz/i] */
  var SAHIP = {
    gunluk: [['a new bike', 'yeni bir bisiklet', ['im', 'imiz', 'i']], ['a headache', 'baş ağrı', ['m', 'mız', 'sı']], ['two cats', 'iki kedi', ['m', 'miz', 'si']], ['a question', 'bir soru', ['m', 'muz', 'su']]],
    kariyer: [['a new office', 'yeni bir ofis', ['im', 'imiz', 'i']], ['a meeting at three', 'saat üçte bir toplantı', ['m', 'mız', 'sı']], ['a good idea', 'iyi bir fikr', ['im', 'imiz', 'i']], ['two computers', 'iki bilgisayar', ['ım', 'ımız', 'ı']]]
  };
  var ETKINLIK = { gunluk: [['breakfast', 'kahvaltı yapıyor'], ['a shower', 'duş alıyor'], ['a rest', 'dinleniyor']], kariyer: [['a meeting', 'toplantı yapıyor'], ['a short break', 'kısa bir mola veriyor'], ['lunch with a client', 'bir müşteriyle öğle yemeği yiyor']] };
  function sec(t) { return R.sec(t[T.ayar.oku('baglam')] || t.gunluk); }
  function iyelik(k, s) { return s[1] + s[2][k.k === 'ben' ? 0 : k.k === 'biz' ? 1 : 2]; }
  function kimin(k) { return k.k ? '' : k.tr + ({ Ece: '’nin', Kerem: '’in', 'My sister': 'ın', 'My father': 'ın', 'My friends': 'ın', 'Mina and Deniz': '’in' })[k.en] + ' '; }

  T.unite({
    no: 17,
    slogan: '“Var” demenin iki yolu',
    kesif: {
      tur: 'sinif',
      giris: 'Bazı cümlelerde {have} yerine {have got} da denebilir, bazılarında denemez. Kendine sor: Bu, sende **olan** bir şey mi, yoksa **yaptığın** bir şey mi?',
      soru: 'have got olur mu?',
      etiketler: [['got', 'Bende olan'], ['have', 'Yaptığım']],
      maddeler: [
        { f: 'a car', tr: 'bir araba', k: 'got', cumle: 'I’ve got a car. / I have a car.', ipucu: 'Araba yaptığın bir iş mi, sahip olduğun bir şey mi?' },
        { f: 'breakfast', tr: 'kahvaltı', k: 'have', cumle: 'I have breakfast at eight.', ipucu: 'Kahvaltı her sabah yaptığın bir iş.' },
        { f: 'a headache', tr: 'baş ağrısı', k: 'got', cumle: 'I’ve got a headache. / I have a headache.', ipucu: 'Ağrıyı sen yapmıyorsun. O sende var.' },
        { f: 'a shower', tr: 'duş', k: 'have', cumle: 'I have a shower every morning.', ipucu: 'Duşa girip çıkıyorsun: bir etkinlik.' },
        { f: 'two sisters', tr: 'iki kız kardeş', k: 'got', cumle: 'I’ve got two sisters. / I have two sisters.', ipucu: 'Kardeşlik bir eylem değil, bir ilişki.' },
        { f: 'a good time', tr: 'iyi vakit', k: 'have', cumle: 'I always have a good time here.', ipucu: 'Yaşadığın, geçirdiğin bir şey.' }
      ],
      sonuc: 'Sende **olan** şeyler (eşya, akraba, hastalık, randevu) için iki yol var: {I have, I’ve got}. **Yaptığın ya da yaşadığın** şeyler (kahvaltı, duş, iyi vakit) için yalnızca {have}.'
    },
    ogren: {
      sezdir: '“Bir sorum var.” Türkçe “var” der, İngilizce “sahibim”: {I have a question.} Aynı cümleyi özellikle Britanya İngilizcesinde çoğu kez şöyle duyarsın: {I’ve got a question.} Anlam aynı, kılık farklı.',
      mantik: [
        'Sahiplik, akrabalık, hastalık ve randevu için {have} ile {have got} aynı anlama gelir. İkisi de durum anlatır, {-ing} almaz: {I’m having a car} denmez.',
        '{have}, bir isimle birleşip bir **etkinlik** de anlatır: {have breakfast, have a shower, have a break, have fun}. Bu anlamda {got} kullanılmaz, ama {-ing} kullanılabilir: {She’s having a shower.}'
      ],
      kurulum: [
        ['have', 'I have a car. / Do you have a car? / I don’t have a car.', 'yardımcısı do/does'],
        ['have got', 'I’ve got a car. / Have you got a car? / I haven’t got a car.', 'yardımcısı have/has'],
        ['Geçmiş', 'I had a car. / Did you have a car? / I didn’t have a car.', 'got genellikle yok'],
        ['Etkinlik', 'I’m having lunch. / Do you have lunch at one?', 'yalnızca have']
      ],
      kullanim: [
        { ad: 'Bende olan', ac: 'Eşya, özellik, akraba, hastalık, randevu, fikir.', gunluk: [['She has long hair. / She’s got long hair.', 'Uzun saçları var.'], ['I’ve got a cold.', 'Nezle oldum.']], kariyer: [['We’ve got a problem with the printer.', 'Yazıcıyla ilgili bir sorunumuz var.'], ['I have an interview on Friday.', 'Cuma günü bir görüşmem var.']] },
        { ad: 'Soru ve olumsuz', ac: 'İki yapıyı karıştırma: ya {do ... have} ya {have ... got}. {Have you a car?} da vardır ama günümüzde az kullanılır.', gunluk: [['Do you have any change? / Have you got any change?', 'Bozuk paran var mı?']], kariyer: [['The room doesn’t have a window. / The room hasn’t got a window.', 'Odanın penceresi yok.']] },
        { ad: 'Geçmişte', ac: '{had}, {didn’t have}, {did you have}. {had got} bu anlamda genellikle kullanılmaz.', gunluk: [['I had a red bike when I was eight.', 'Sekiz yaşındayken kırmızı bir bisikletim vardı.']], kariyer: [['We didn’t have enough time last week.', 'Geçen hafta yeterince vaktimiz yoktu.']] },
        { ad: 'have + etkinlik', ac: 'Öğün, banyo, mola, sohbet, parti, kaza, rüya, eğlence.', gunluk: [['We’re having a great time here.', 'Burada harika vakit geçiriyoruz.'], ['Did you have a good flight?', 'Uçuşun iyi geçti mi?']], kariyer: [['Can I call you back? We’re having a meeting.', 'Seni sonra arasam? Toplantıdayız.'], ['Let’s have a look at the numbers.', 'Sayılara bir bakalım.']] },
        { ad: 'Hangisi nerede?', ac: 'Konuşma dilinde ve Britanya’da {have got} çok yaygındır. Amerika’da ve yazı dilinde {have} daha çok görülür. İkisini de tanı, birini seçip rahatça kullan.', gunluk: [['Have you got a minute? / Do you have a minute?', 'Bir dakikan var mı? (İkisi de olur.)']], kariyer: [['We have three offices in Türkiye.', 'Türkiye’de üç ofisimiz var.']] }
      ],
      yazim: [
        ['she’s got = she has got', '’s burada has. Arkasında got var.'],
        ['have → has', 'have’in he/she/it biçimi has: haves diye bir biçim yok.']
      ],
      tuzaklar: [
        { yanlis: 'I am have a question.', dogru: 'I have a question.', neden: '“Bir sorum var” cümlesinde fiil bile görünmez, bu yüzden {am} eklenir. {have} tek başına fiildir.' },
        { yanlis: 'Do you have got a pen?', dogru: 'Have you got a pen?', neden: 'İki yapı karışmış. {Do you have a pen?} ya da {Have you got a pen?}' },
        { yanlis: 'I’m having a brother.', dogru: 'I have a brother.', neden: 'Kardeşin olması yaptığın bir iş değil. Sahip olma anlamında {-ing} yok.' },
        { yanlis: 'I had got a cat when I was a child.', dogru: 'I had a cat when I was a child.', neden: 'Geçmişte {got} düşer. {had} yeter.' },
        { yanlis: 'I’ve got breakfast at eight every day.', dogru: 'I have breakfast at eight every day.', neden: 'Kahvaltı yapmak bir etkinlik. {got} yalnızca sende olan şeyler için.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'She’s got a cold.', durum: 'Arkadaşın Ece’nin neden gelmediğini söylüyor. Ne demek istedi?', secenekTr: true,
        secenek: ['Ece nezle olmuş.', ['Ece üşüyor.', 'O zaman {She’s cold} denirdi: {is} + sıfat. Burada {got} var, yani {has got}.'], ['Ece soğuk bir şey almış.', '{a cold} bir isim: nezle.']],
        tr: 'Nezle olmuş.', neden: 'Türkçede nezle “olunur”, İngilizcede nezlen “vardır”: {a cold}. {She’s got} açılınca {She has got} olur.', ipucu: ['{’s} burada {is} mi, {has} mı? Arkasında {got} var.', '{a cold} bir hastalığın adı.'] },
      { id: 'n2', tur: 'diz', durum: 'Derste el kaldırıyorsun.', tr: 'Bir sorum var.', parca: ['I’ve', 'got', 'a question.'], sahte: ['am'],
        neden: '“Var” = {have got} ya da {have}. {am} gerekmez.', ipucu: ['“Var” İngilizcede “sahibim” diye söylenir.', '{I’ve} + {got}.'] },
      { id: 'n3', tur: 'sec', durum: 'Kerem’in ailesinden söz ediyorsunuz.', cumle: 'Kerem ___ two brothers.',
        secenek: ['has', ['is having', 'Kardeşlik bir ilişki, süren bir iş değil. Bu anlamda {-ing} yok.'], ['have', '{Kerem} ile {have} değil {has} gelir.']],
        tr: 'Kerem’in iki erkek kardeşi var.', neden: 'Sahiplik ve ilişki: {has} ya da {has got}.', ipucu: ['Kardeşi olmak bir eylem mi?', '{he} ile {have} hangi biçime girer?'] },
      { id: 'n4', tur: 'sec', durum: 'Mina çalışmaya ara verdi, bahçede oturuyor.', diyalog: [['Sen', 'Where’s Mina?'], ['Ece', 'In the garden. She ___ a break.']],
        secenek: ['is having', ['has got', 'Mola vermek bir etkinlik. {got} yalnızca sende olan şeyler için.'], ['is have', '{is} yanında fiil {-ing} ister.']],
        tr: 'Bahçede. Mola veriyor.', neden: '{have a break} bir etkinlik: {-ing} alabilir, {got} almaz.', ipucu: ['Mola sahip olunan bir şey mi, yapılan bir şey mi?', 'Şu an sürüyor.'] },
      { id: 'n5', tur: 'yaz', zaman: 'sahip', kok: 'have', fiil: 'you / have', durum: 'Form dolduracaksın, kalemin yok. Yandaki kişiye soruyorsun.', cumle: 'Excuse me, ___ a pen?', cevap: ['do you have', 'have you got', 'have you'],
        tr: 'Pardon, kaleminiz var mı?', neden: 'İki yol da doğru: {Do you have} ya da {Have you got}.', ipucu: ['İki seçeneğin var. Biri {do} ile, öteki {got} ile.', '{Do you ...} ya da {Have you ...}'] },
      { id: 'n6', tur: 'sec', durum: 'Çocukluk fotoğraflarına bakıyorsunuz.', cumle: 'I ___ a red bike when I was a child.',
        secenek: ['had', ['had got', 'Geçmişte {got} genellikle kullanılmaz. {had} yeter.'], ['have', '{when I was a child} geçmişte. Fiil de geçmiş olmalı.']],
        tr: 'Çocukken kırmızı bir bisikletim vardı.', neden: 'Geçmişteki sahiplik tek kelimeyle söylenir: {had}. {got} yalnızca şimdiki zamanda eklenir.', ipucu: ['Zaman geçmişte.', 'Geçmişte {got} düşer.'] },
      { id: 'n7', tur: 'yaz', zaman: 'sahip', kok: 'have', fiil: 'not / have', durum: 'Kasadasınız, cebin boş.', cumle: 'I ___ any money. Can you pay?', cevap: ['don’t have', 'haven’t got', 'haven’t', 'do not have', 'have not got'],
        tr: 'Hiç param yok. Sen ödeyebilir misin?', neden: 'Sahipliğin olumsuzunda iki yol var, ama karıştırılmaz: {don’t have} ya da {haven’t got}.', ipucu: ['İki yol var: {don’t ...} ya da {haven’t ...}', '{haven’t} seçersen {got} ekle.'] },
      { id: 'n8', tur: 'diz', durum: 'Neden aramadığını açıklıyorsun.', tr: 'Şarj aletim yanımda değildi.', parca: ['I', 'didn’t', 'have', 'my charger', 'with me.'], sahte: ['got'],
        neden: 'Geçmişin olumsuzu: {didn’t have}. {got} burada gerekmez.', ipucu: ['Geçmişte olumsuzu hangi yardımcı fiil kurar?', '{didn’t} yanında fiil yalın.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'sahip', kok: 'have', fiil: 'have', durum: 'Bu akşam İngilizce dersin var.', diyalog: [['Nora', 'Can you come to the cinema tonight?'], ['Sen', 'Sorry, I ___ an English lesson.'], ['Nora', 'OK, another time.']], cevap: ['have', 'have got'],
        tr: 'Kusura bakma, İngilizce dersim var.', neden: 'Ders ve randevu için {have} ya da {have got}.', ipucu: ['“Dersim var”: sende olan bir randevu.'] },
      { id: 'o2', tur: 'yaz', zaman: 'sahip', kok: 'have', fiil: 'you / have', durum: 'Nora köydeki çocukluğundan söz ediyor. Hayvanları olup olmadığını sor.', diyalog: [['Nora', 'I lived in a village when I was small.'], ['Sen', 'How nice! ___ any animals?'], ['Nora', 'Yes, two goats and a donkey.']], cevap: ['Did you have'],
        tr: 'Ne güzel! Hayvanınız var mıydı?', neden: 'Çocukluğu geçmişte kaldı. Geçmişteki sahipliği {did} sorar, {got} burada gelmez.', ipucu: ['Nora {lived} ve {was} dedi. Soru da geçmişte.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'İki arkadaş aynı şeyi iki ayrı biçimde sordu.', diyalog: [['Ece', 'Have you got a minute?'], ['Deniz', 'Do you have a minute?']],
        secenek: ['İkisi de doğru ve aynı anlamda.', ['Yalnızca Ece’ninki. Sahiplik sorusunda {got} şarttır.', '{have got} yaygındır ama şart değildir. {Do you have} dünyanın her yerinde anlaşılır.'], ['Yalnızca Deniz’inki. {have got} yalnızca argo kullanımdır.', '{have got} ölçünlü İngilizcedir; özellikle Britanya’da ve konuşma dilinde çok kullanılır.']],
        tr: 'Bir dakikan var mı?', neden: 'Sahiplik anlamında iki yapı eş değerlidir. Karıştırmadıkça seçim senin.', ipucu: ['Yapıların ikisi de kendi içinde eksiksiz mi?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora evini anlattı. Sen de kendi evini anlat: neleri var, neleri yok, orada neler yaparsınız?', diyalog: [['Nora', 'Our flat’s got a big kitchen, but it hasn’t got a balcony.'], ['Sen', '...']],
        olcut: ['Hem {have} hem {have got} kullandım, ama aynı cümlede karıştırmadım.', 'Bir {have} + etkinlik cümlem var ({have breakfast, have a rest}).', 'Nora’ya bir soru sordum.'], ornek: 'My flat has two small rooms. It’s got a balcony, but it hasn’t got a lift. We have breakfast on the balcony in summer. Do you have a garden?' },
      { id: 'o5', tur: 'sec', durum: 'Tatilden yeni döndünüz.', diyalog: [['Sam', 'How was your holiday?'], ['Sen', 'Great! We ___ a wonderful time.']],
        secenek: ['had', ['had got', 'İyi vakit geçirmek bir deneyim. {got} ne geçmişte ne de etkinlikte kullanılır.'], ['were have', '{were} ile yalın fiil yan yana gelmez.']],
        tr: 'Harikaydı! Çok güzel vakit geçirdik.', neden: '{have a wonderful time} bir deneyim: geçmişte {had}.', ipucu: ['{have a good time} etkinlik kümesindeydi.'] },
      { id: 'o6', tur: 'yaz', zaman: 'simdi', kok: 'have', durum: 'Ece mutfakta, tabağı önünde.', diyalog: [['Kerem', 'Can I speak to Ece?'], ['Sen', 'Can you call later? She ___ lunch.']], cevap: ['is having'],
        tani: { 'has got': 'Öğle yemeği yemek bir etkinlik. {got} burada kullanılmaz: {is having}.', has: '{has lunch} her günkü düzeni anlatır. Şu anda yiyor: {is having}.' },
        tr: 'Sonra arayabilir misin? Öğle yemeği yiyor.', neden: 'Şu an süren bir etkinlik: {is having}.', ipucu: ['{have lunch} bir etkinlik, şu anda sürüyor.'] },
      { id: 'o7', tur: 'diz', durum: 'Nasıl gidip geldiğinizi soruyorlar.', tr: 'Arabamız yok ama iki bisikletimiz var.', parca: ['We haven’t', 'got', 'a car,', 'but', 'we have', 'two bikes.'], sahte: ['are'],
        neden: 'Olumsuzda {haven’t got}, olumluda {have}. İki yapı iki ayrı cümlecikte, karışmadan.', ipucu: ['{haven’t} yanında hangi kelime eksik?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Çantanı ya da çekmeceni boşalt. İçinde neler var, neler olmalıydı ama yok? Önce sesli say.',
        olcut: ['“Var” için {have} ya da {have got} kullandım.', '“Yok” cümlelerinde iki yapıyı karıştırmadım.', 'Bir şeyin ne zamandır orada olduğunu da söyledim.'], ornek: 'I’ve got two pens and an old ticket. I have a small notebook. I haven’t got my keys! I don’t have any water. I’ve had this lucky coin for years.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir otelde resepsiyonla konuşuyorsun. Odada nelerin olduğunu sor, olmayan bir şeyi bildir ve kahvaltı saatini öğren.', kariyer: 'Yeni ofisi geziyorsun. Nelerin olduğunu sor, eksik bir şeyi bildir ve öğle arasının nasıl geçtiğini öğren.',
        olcut: ['Üç soru sordum ve yapıları karıştırmadım.', '{have} + etkinlik kullandım ({have breakfast, have lunch}).', 'İki tarafı da canlandırarak sesli söyledim.'], ornek: 'Have you got a room with a sea view? Does it have a balcony? The bathroom hasn’t got any towels. What time do people have breakfast? Can we have a look at the garden?' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'On yaşındaki hâlini anlat: neyin vardı, neyin yoktu, neler yaşardın? Sonra bugünle karşılaştır.',
        olcut: ['Geçmişte {had} ve {didn’t have} kullandım, {got} eklemedim.', 'Bugünü {have} ya da {have got} ile söyledim.', 'Bir deneyim cümlem var ({had fun, had an accident}).'], ornek: 'I had short hair and big glasses. I didn’t have a phone. We had a lot of fun in the street. Once I had a small accident on my bike. Now I’ve got a phone, but I haven’t got much free time.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulamalar ve oyunlar sık sık {You have ...} ya da {You’ve got ...} der: {You have 3 new messages}, {You’ve got mail}. İki örnek bul. Öteki yapıyla yeniden yaz. Anlam değişti mi?',
        olcut: ['İki gerçek örnek buldum.', 'Her birini öteki yapıya çevirdim.', 'Olumsuzunu da kurdum.'], ornek: 'You have 3 new messages. You’ve got 3 new messages. You haven’t got any new messages. The meaning is the same.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Our flat ___ a balcony, but the park is very near.', secenek: ['doesn’t have', ['don’t have', '{Our flat} = {it}. {doesn’t} gerekir.'], ['hasn’t have', 'İki yapı karışmış: {doesn’t have} ya da {hasn’t got}.'], ['isn’t have', '{have} bir fiil. Olumsuzunu {isn’t} kurmaz.']], tr: 'Dairemizin balkonu yok ama park çok yakın.', neden: '{doesn’t have} ya da {hasn’t got}.' },
      { id: 'h2', tur: 'yaz', zaman: 'sahip', kok: 'have', fiil: 'have', cumle: 'My sister ___ green eyes.', cevap: ['has', 'has got'], tr: 'Ablamın yeşil gözleri var.', neden: 'Kişisel özellik: {has} ya da {has got}.' },
      { id: 'h3', tur: 'sec', cumle: 'What time ___ lunch on Sundays?', secenek: ['do you have', ['have you got', 'Öğle yemeği yemek bir etkinlik. {got} burada kullanılmaz.'], ['are you have', '{are} ile yalın fiil yan yana gelmez.'], ['do you having', '{do} yanında fiil yalın kalır.']], tr: 'Pazar günleri öğle yemeğini kaçta yersiniz?', neden: 'Alışkanlık ve etkinlik: {do you have}.' },
      { id: 'h4', tur: 'yaz', zaman: 'sahip', kok: 'have', fiil: 'not / have', cumle: 'We ___ a car when I was young, so we walked everywhere.', cevap: ['didn’t have', 'did not have'], tr: 'Ben gençken arabamız yoktu, her yere yürürdük.', neden: 'Geçmişte olumsuz: {didn’t have}.' },
      { id: 'h5', tur: 'sec', cumle: '___ any trouble finding the house?', secenek: ['Did you have', ['Did you had', 'Geçmişi {Did} taşıyor. Fiil yalın kalır: {have}.'], ['Had you got', '{have trouble} bir deneyim. {got} kullanılmaz, soruyu {Did} kurar.'], ['Were you have', '{have} bir fiil. Sorusunu {Were} kurmaz.']], tr: 'Evi bulmakta zorlandın mı?', neden: '{have trouble} + geçmiş soru: {Did you have}.' },
      { id: 'h6', tur: 'diz', tr: 'Başın ağrıyor mu?', parca: ['Have', 'you', 'got', 'a headache?'], sahte: ['Do'], neden: '{Have you got} ya da {Do you have}. {Do} ile {got} birlikte gelmez.' }
    ],

    uret: [
      function () {
        var k = R.sec(O.kisiler), s = sec(SAHIP), h = k.uc ? 'has' : 'have';
        return { tur: 'yaz', zaman: 'sahip', kok: 'have', fiil: 'have', cumle: k.en + ' ___ ' + s[0] + '.', cevap: [h, h + ' got'], tr: O.bas(kimin(k) + iyelik(k, s)) + ' var.', neden: '“Var”: {' + h + '} ya da {' + h + ' got}.' };
      },
      function () {
        var k = R.sec(O.kisiler), s = sec(SAHIP), h = k.uc ? 'has' : 'have';
        return { tur: 'sec', cumle: k.en + ' ___ ' + s[0] + '.',
          secenek: [h + ' got', [k.be + ' having', 'Sende olan bir şey için {-ing} kullanılmaz.'], [(k.uc ? 'does' : 'do') + ' got', '{got} yanında {do/does} değil {have/has} gelir.'], [(k.uc ? 'have' : 'has') + ' got', 'Yapı doğru ama özne {' + k.en + '}. Ona {' + h + '} uyar.']],
          tr: O.bas(kimin(k) + iyelik(k, s)) + ' var.', neden: '{' + h + ' got} = {' + h + '}: sahiplik, hastalık, randevu.' };
      },
      function () {
        var k = R.sec(O.kisiler), s = sec(ETKINLIK), g = O.simdi(k), ek = k.k === 'ben' ? 'um' : k.k === 'biz' ? 'uz' : '';
        return { tur: 'sec', cumle: g[0] + ' ' + k.en + ' ___ ' + s[0] + '.',
          secenek: [k.be + ' having', [(k.uc ? 'has' : 'have') + ' got', 'Bu bir etkinlik. {got} yalnızca sende olan şeyler için.'], [k.be + ' have', '{' + k.be + '} yanında fiil {-ing} ister.'], ['having', '{' + k.be + '} eksik.']],
          tr: g[1] + ' ' + O.bas((k.k ? '' : k.tr + ' ') + s[1] + ek) + '.', neden: '{have ' + s[0] + '} bir etkinlik ve şu anda sürüyor: {' + k.be + ' having}.' };
      }
    ]
  });
})();
