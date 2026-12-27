/* Ünite 107: Karşılaştırma 3 (as ... as, not as ... as, as much / many as, twice as ... as, the same as, than me) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var AS = {
    gunluk: [['My coffee isn’t ', 'as hot as', 'as hot than', '{as} açtıysa {as} kapatır: {as hot as}.', 'hot as', 'İki {as} birlikte çalışır: {as hot as}.', ' yours.', 'Benim kahvem seninki kadar sıcak değil.'], ['She’s ', 'as tall as', 'as taller as', '{as ... as} arasında sıfat yalın durur: {as tall as}.', 'as tall than', '{as} açtıysa {as} kapatır: {as tall as}.', ' her mum now.', 'Artık annesi kadar uzun.'], ['The bath’s ', 'as big as', 'so big than', 'Eşitliği iki {as} kurar: {as big as}.', 'as bigger as', '{as ... as} arasında sıfat yalın durur: {as big as}.', ' my bedroom.', 'Banyo benim yatak odam kadar büyük.'], ['I can’t run ', 'as fast as', 'as faster as', '{as ... as} arasında yalın biçim durur: {as fast as}.', 'as fast than', '{as} açtıysa {as} kapatır: {as fast as}.', ' the dog.', 'Köpek kadar hızlı koşamam.']],
    kariyer: [['This job isn’t ', 'as easy as', 'as easier as', '{as ... as} arasında sıfat yalın durur: {as easy as}.', 'as easy than', '{as} açtıysa {as} kapatır: {as easy as}.', ' it looks.', 'Bu iş göründüğü kadar kolay değil.'], ['Our shop’s ', 'as busy as', 'as busy than', '{as} açtıysa {as} kapatır: {as busy as}.', 'busy as', 'İki {as} birlikte çalışır: {as busy as}.', ' the market.', 'Dükkânımız pazar yeri kadar kalabalık.'], ['Please answer ', 'as soon as', 'as sooner as', '{as ... as} arasında yalın biçim durur: {as soon as}.', 'as soon than', '{as} açtıysa {as} kapatır: {as soon as}.', ' possible.', 'Lütfen mümkün olan en kısa zamanda cevap verin.'], ['The second report isn’t ', 'as long as', 'as longer as', '{as ... as} arasında sıfat yalın durur: {as long as}.', 'as long than', '{as} açtıysa {as} kapatır: {as long as}.', ' the first.', 'İkinci rapor birincisi kadar uzun değil.']]
  };
  /* [önceki cümle, cümle başı, cevap, sıfat, sapma, sapma nedeni, devam, TR] daha ... = kadar ... değil */
  var DEGIL = [['Ali’s 180 cm. Kerem’s 175.', 'Kerem isn’t ', 'as tall as', 'tall', 'taller than', 'Bu da doğru. “Kadar” ile söyle: {as tall as}.', ' Ali.', 'Kerem, Ali kadar uzun değil.'], ['The train takes two hours, the bus takes five.', 'The bus isn’t ', 'as fast as', 'fast', 'faster than', 'Bu da doğru. “Kadar” ile söyle: {as fast as}.', ' the train.', 'Otobüs tren kadar hızlı değil.'], ['The red bag’s 20 euros, the blue one’s 90.', 'The red bag isn’t ', 'as expensive as', 'expensive', 'more expensive than', 'Bu da doğru. “Kadar” ile söyle: {as expensive as}.', ' the blue one.', 'Kırmızı çanta mavisi kadar pahalı değil.'], ['It’s 3 degrees in Kars and 18 in Muğla.', 'Muğla isn’t ', 'as cold as', 'cold', 'colder than', 'Bu da doğru. “Kadar” ile söyle: {as cold as}.', ' Kars.', 'Muğla, Kars kadar soğuk değil.'], ['The first question was easy. The second one was hard.', 'The first question wasn’t ', 'as hard as', 'hard', 'harder than', 'Bu da doğru. “Kadar” ile söyle: {as hard as}.', ' the second one.', 'İlk soru ikincisi kadar zor değildi.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] kat, aynı, miktar */
  var KAT = [['Their flat’s ', 'twice as big as', 'two times big as', '“İki katı” {twice}, ardından yine iki {as}: {twice as big as}.', 'twice big as', 'İlk {as} düşmüş: {twice as big as}.', ' ours.', 'Onların dairesi bizimkinin iki katı büyüklüğünde.'], ['Your phone’s ', 'the same as', 'the same like', '{same} yanına {like} değil {as} ister: {the same as}.', 'same as', '{same} hep {the} ile gezer: {the same as}.', ' mine.', 'Telefonun benimkinin aynısı.'], ['He doesn’t eat ', 'as much as', 'as many as', 'Tek tek saymıyoruz, miktar bu: {as much as}.', 'so much than', 'İki parçayı {as} kapatır: {as much as}.', ' he used to.', 'Eskisi kadar çok yemiyor.'], ['Petrol costs ', 'three times as much as', 'three times much as', 'İlk {as} düşmüş: {three times as much as}.', 'three times as many as', 'Para sayılmaz, miktar bu: {as much as}.', ' it did then.', 'Benzin o zamankinin üç katı tutuyor.'], ['We arrived at ', 'the same time as', 'the same time like', '{same} yanına {like} değil {as} ister: {the same time as}.', 'same time as', '{same} hep {the} ile gezer: {the same time as}.', ' the bride.', 'Gelinle aynı anda vardık.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 107,
    slogan: 'Göründüğü kadar kolay değil',
    kesif: {
      tur: 'esle',
      giris: 'Dört sahne, dört ölçü. Türkçedeki “kadar” kelimesi İngilizcede **iki parçaya** bölünüyor. Parçaları yakala.',
      ciftler: [
        ['İkizler sırt sırta. Kafaları aynı hizada, saç teline kadar.', 'Ada’s as tall as Efe.', '✓ Eşitlik: as + yalın sıfat + as.'],
        ['Bir tabak silme makarna, öbüründe üç tane makarna.', 'I haven’t got as much as you!', '✓ Miktar da ölçülür: as much as. Olumsuzda “kadar değil”.'],
        ['Tabelada 10 lira, yan tezgâhta aynı limon 20 lira.', 'These are twice as expensive.', '✓ İki katı: twice as. Neye göre belli ise ikinci as düşer.'],
        ['İki kişi aynı ceketle partiye gelmiş, birbirine bakıyor.', 'Your jacket’s the same as mine.', '✓ Aynısı: the same as. Burada like yok.']
      ],
      sonuc: 'Eşitlik iki {as} arasında kurulur, sıfat **yalın** kalır: {as tall as}. Olumsuzu “kadar değil”: {not as tall as}. Kat söylemek için başa bir kelime: {twice as big as}. Aynısı: {the same as}.'
    },
    ogren: {
      sezdir: 'Arkadaşın yeni telefonunu anlatıyor: “Seninki kadar iyi değil ama yarı fiyatına.” İki şeyi eşitledin ya da eşitleyemedin. Türkçede “kadar” sıfattan önce bir kere gelir. İngilizcede {as} sıfatı iki yanından tutar, sandviç gibi: {as good as}.',
      mantik: [
        'Eşitse: {as} + yalın sıfat ya da zarf + {as}: {as cold as ice, as quickly as you can}. Eşit değilse: {not as ... as}: {It’s not as cold as yesterday}. Bu, “dün daha soğuktu”nun kibarca yolu: {My soup isn’t as good as yours}.',
        'Miktarda {as much as} (sayılmayan) ve {as many as} (çoğul). Katlarda başa sayı: {twice as much, three times as long}. {same} ise {the same as} ister. {than} ve {as} arkasında gündelik dilde {me, him, them}: {taller than me}; fiil eklersen {I am}: {taller than I am}.'
      ],
      kurulum: [
        ['Eşit', 'He’s as tall as his father.', 'as + sıfat / zarf + as'],
        ['Kadar değil', 'It isn’t as easy as it looks.', 'not as + sıfat + as'],
        ['Miktar', 'I don’t eat as much as you.', 'as much / as many + as'],
        ['Kat', 'It’s twice as expensive as that one.', 'twice / three times + as ... as'],
        ['Aynı', 'Your coat’s the same as mine.', 'the same as']
      ],
      kullanim: [
        { ad: 'Kibar karşılaştırma', ac: 'Kötüsünü değil, daha az iyisini söyle.', gunluk: [['The sequel isn’t as good as the first film.', 'Devam filmi ilki kadar iyi değil.']], kariyer: [['This month isn’t as busy as last month.', 'Bu ay geçen ay kadar yoğun değil.']] },
        { ad: 'Elinden geldiğince', ac: '{as ... as I can, as ... as possible}.', gunluk: [['I ran as fast as I could.', 'Koşabildiğim kadar hızlı koştum.']], kariyer: [['Please call me as soon as possible.', 'Lütfen beni en kısa zamanda arayın.']] },
        { ad: 'Miktar', ac: 'Sayılmayanda {much}, çoğulda {many}.', gunluk: [['You haven’t got as many books as me.', 'Benim kadar çok kitabın yok.']], kariyer: [['We didn’t sell as much as last year.', 'Geçen yılki kadar çok satmadık.']] },
        { ad: 'Kaç katı?', ac: '{twice, three times, half}.', gunluk: [['The new bus is half as noisy.', 'Yeni otobüs yarısı kadar gürültülü.']], kariyer: [['It took twice as long as we planned.', 'Planladığımızın iki katı sürdü.']] },
        { ad: 'Aynı, tıpkı', ac: '{the same as}: {the} ve {as} ayrılmaz.', gunluk: [['I’ll have the same as you.', 'Ben de seninkinden alayım.']], kariyer: [['Your idea’s the same as ours.', 'Fikriniz bizimkiyle aynı.']] }
      ],
      yazim: [
        ['as ... as', 'İki as da hafif okunur, neredeyse “ız”. Güçlü olan aradaki sıfat.'],
        ['twice', '“İki kere, iki katı.” Üçten sonra three times, four times.']
      ],
      tuzaklar: [
        { yanlis: 'He’s as taller as me.', dogru: 'He’s as tall as me.', neden: '“Kadar” zaten karşılaştırıyor. İki {as} arasında sıfat yalın kalır, kuyruk takmaz.' },
        { yanlis: 'It’s not as good than yours.', dogru: 'It’s not as good as yours.', neden: '“Seninkin-den” değil “seninki kadar”. {as} ile açılan kapı {as} ile kapanır.' },
        { yanlis: 'My bag’s same like yours.', dogru: 'My bag’s the same as yours.', neden: '“Seninkiyle aynı”da “gibi” kokusu var, {like} oradan geliyor. {same} hep {the ... as} ister.' },
        { yanlis: 'I haven’t got as much books as you.', dogru: 'I haven’t got as many books as you.', neden: 'Türkçede “çok” hepsine yeter. İngilizcede sayılanlar {many} ister: {as many books as}.' },
        { yanlis: 'It’s two times bigger like ours.', dogru: 'It’s twice as big as ours.', neden: '“İki katı” için en doğal yol {twice as ... as}. {like} burada iş görmez.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'The film wasn’t as good as the book.', durum: 'Mina sinemadan çıktı, kitabı çantasında. Nasıl bulmuş?', secenekTr: true,
        secenek: ['Film kitap kadar iyi değilmiş.', ['Film de kitap da kötüymüş.', '{wasn’t as good as}: ikisini tartıyor, kitap önde. Kitaba kötü demedi.'], ['Film kitaptan daha iyiymiş.', '{wasn’t as good as}: film kitabın gerisinde kalmış.']],
        tr: 'Film kitap kadar iyi değildi.', neden: '{not as ... as}: “kadar değil”. Kazanan ikinci söylenen: kitap.', ipucu: ['İki {as} arasında yalın bir sıfat var.', 'Mina kitabı neden yanında taşıyor olabilir?'] },
      { id: 'n2', tur: 'sec', durum: 'Kuzenin geçen yaz omzuna geliyordu. Şimdi göz gözesiniz.', cumle: 'Look at you! You’re ___ me now!',
        secenek: ['as tall as', ['as taller as', 'İki {as} arasında sıfat yalın durur: {as tall as}.'], ['as tall than', '{as} ile açılan {as} ile kapanır: {as tall as}.']],
        tr: 'Şuna bak! Artık benim kadar uzunsun!', neden: 'Eşitlik sandviçi: {as} + yalın sıfat + {as}.', ipucu: ['“Kadar” İngilizcede iki parça.', 'Aradaki sıfat kuyruk takmaz.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'cold', fiil: 'cold', durum: 'Dün parmakların donmuştu. Bugün paltosuz çıktın.', cumle: 'It isn’t ___ yesterday. Leave your gloves.', cevap: ['as cold as', 'so cold as'],
        tani: { 'as colder as': 'İki {as} arasında sıfat yalın kalır: {as cold as}.', 'as cold than': '{as} ile açılan {as} ile kapanır: {as cold as}.', 'cold as': 'İki {as} birlikte çalışır: {as cold as}.', 'colder than': 'Bu da doğru bir cümle. “Kadar” ile söyle: {as cold as}.', 'as cold': 'Neye göre? İkinci {as} eksik: {as cold as}.' },
        tr: 'Dünkü kadar soğuk değil. Eldivenlerini bırak.', neden: '{not as cold as}: “... kadar soğuk değil”. Olumsuzda {so cold as} de duyulur.', ipucu: ['“Dünkü kadar”: iki parça, sıfat ortada.', 'Sıfatın önüne de arkasına da aynı küçük kelime.'] },
      { id: 'n4', tur: 'diz', durum: 'Kapı çaldı, kurye. Sen banyodasın, havlu arıyorsun.', tr: 'Elimden geldiğince hızlı geliyorum!', parca: ['I’m coming', 'as', 'fast', 'as', 'I can!'], sahte: ['than', 'faster'],
        neden: '{as fast as I can}: “elimden geldiğince hızlı”.', ipucu: ['Sıfat ya da zarf iki {as} arasında.', '{as} iki kere kullanılacak.'] },
      { id: 'n5', tur: 'sec', durum: 'Kafede Ece’nin önündeki pastaya bakakaldın. Garson geldi.', cumle: 'I’ll have ___ her, please.',
        secenek: ['the same as', ['the same like', '{same} arkasına {as} ister. {like} başka cümlelerde “gibi”.'], ['same as', '{same} hep {the} ile gezer: {the same as}.']],
        tr: 'Ben de onunkinden alayım lütfen.', neden: '{the same as}: {the} ve {as} hiç ayrılmaz.', ipucu: ['“Aynısından”: {same} yalnız dolaşmaz.', '“Gibi” demek istesen de {like} burada durmaz.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'twice', fiil: 'two times / long', durum: 'Yolculuk iki saat sürecekti. Yol çalışması, sis ve bir koyun sürüsü: dört saat sürdü.', cumle: 'The journey took ___ we expected.', cevap: ['twice as long as', 'two times as long as'],
        tani: { 'twice long as': 'İlk {as} düşmüş: {twice as long as}.', 'twice longer than': 'Katı söylerken iki {as}: {twice as long as}.', 'two times longer than': 'Duyarsın ama açık söyleyiş {twice as long as}.', 'twice as longer as': 'İki {as} arasında sıfat yalın kalır: {twice as long as}.', 'twice as long than': '{as} ile açılan {as} ile kapanır: {twice as long as}.' },
        tr: 'Yolculuk beklediğimizin iki katı sürdü.', neden: 'Kat başa gelir, ardından sandviç: {twice as long as}.', ipucu: ['İki katı: {twice}. Üçten sonra {three times}.', 'Kattan sonra yine iki {as}.'] },
      { id: 'n7', tur: 'sec', durum: 'Asansörde yeni komşunla yan yanasın. Adam eski bir basketbolcu, sen kapı koluna bakıyorsun.', cumle: 'He’s much taller than ___.',
        secenek: ['me', ['mine', '{mine} “benimki” demek. Eşyayı değil kişiyi tartıyorsun: {me}.'], ['my', '{my} arkasına isim ister: {my brother}. Burada {me}.']],
        tr: 'O benden çok daha uzun.', neden: 'Gündelik dilde {than me, than him}. Fiille söylersen {than I am}.', ipucu: ['{than} arkasında kişi tek başına.', '{than} burada {with, for} gibi davranır: {with me}, peki {than}?'] },
      { id: 'n8', tur: 'diz', durum: 'Annen telefonda karnını doyurduğundan emin olmak istiyor.', tr: 'Eskisi kadar çok yemiyorum.', parca: ['I don’t eat', 'as much', 'as', 'I used to.'], sahte: ['than', 'as many'],
        neden: 'Miktar {as much as}. Tek tek saymadığın için {many} değil.', ipucu: ['“Eskisi kadar”: {I used to}.', 'Yemek burada miktar: {much} mı, {many} mi?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'possible', fiil: 'soon / possible', durum: 'Doktordan sesli mesaj var. Sen dinleyip Kerem’e aktarıyorsun.', diyalog: [['Kerem', 'What did the doctor say?'], ['Sen', 'Call her back ___.']], cevap: ['as soon as possible', 'as soon as you can'],
        tani: { 'as soon possible': 'İkinci {as} eksik: {as soon as possible}.', 'soon as possible': 'İki {as} birlikte çalışır: {as soon as possible}.', 'as sooner as possible': 'İki {as} arasında yalın biçim: {as soon as possible}.', 'the soonest possible': 'Kalıp hazır: {as soon as possible}.' },
        tr: 'Onu en kısa zamanda geri ara.', neden: 'Hazır kalıp: {as soon as possible}. Mesajlarda {asap} diye de yazılır.', ipucu: ['“Mümkün olan en kısa zamanda”: iki {as} arasında {soon}.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi iki lokantayı karşılaştırıyor.', diyalog: [['Ali', 'The food at Rosa isn’t as good as the food at Mavi.'], ['Nora', 'But Rosa isn’t as expensive as Mavi.']],
        secenek: ['Mavi hem daha lezzetli hem daha pahalı.', ['Rosa hem daha lezzetli hem daha pahalı.', '{isn’t as good as}: Rosa geride. Lezzette de fiyatta da önde olan Mavi.'], ['İki lokanta her bakımdan aynı.', 'Aynı olsaydı {as good as} derlerdi. İkisi de {isn’t} dedi.']],
        tr: 'Ali: Rosa’nın yemeği Mavi’ninki kadar iyi değil. Nora: Ama Rosa Mavi kadar pahalı da değil.', neden: '{not as ... as} cümlesinde ikinci söylenen önde: iki cümlede de Mavi.', ipucu: ['İki cümlede de ikinci söylenen aynı yer.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'many', fiil: 'many / me', durum: 'Balkon savaşı: Ece’nin on saksısı var, senin otuz.', diyalog: [['Ece', 'I’ve got lots of plants.'], ['Sen', 'Sorry, you haven’t got ___!']], cevap: ['as many as me', 'as many as I have', 'as many as I have got', 'so many as me', 'as many plants as me', 'as many plants as I have'],
        tani: { 'as much as me': 'Saksılar sayılır: {as many as me}.', 'as many than me': '{as} ile açılan {as} ile kapanır: {as many as me}.', 'as many as i': 'Tek başına {me}: {as many as me}.', 'more than me': 'Bu da doğru. “Kadar” ile söyle: {as many as me}.' },
        tr: 'Kusura bakma, benim kadar çok yok!', neden: 'Çoğul isimde {as many as}. Ardında kişi {me}.', ipucu: ['Saksılar tek tek sayılır. “Benim kadar”: iki {as}.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ile iki tatil yerini karşılaştırıyorsunuz: deniz kenarı kasaba ile dağ köyü. Birinin tarafını tut.', diyalog: [['Nora', 'I think the mountains are more peaceful.'], ['Sen', '...']],
        olcut: ['En az iki {not as ... as}.', 'Bir {as much / as many as}.', 'Bir {twice as} ya da {the same as}.'], ornek: 'Maybe, but the mountains aren’t as warm as the coast. It’s twice as far, too. There aren’t as many places to eat, and one of them is a goat. The village isn’t as expensive as the town, though. We won’t spend as much as last year. Okay, my idea isn’t as good as yours. Let’s go to the mountains and take a big coat.' },
      { id: 'o5', tur: 'sec', durum: 'Alt komşuda çaydan döndün. Salonlarında yankı vardı.', diyalog: [['Sam', 'Is their flat big?'], ['Sen', 'Big? It’s ___ ours.']],
        secenek: ['twice as big as', ['twice big as', 'İlk {as} düşmüş: {twice as big as}.'], ['twice as big than', '{as} ile açılan {as} ile kapanır: {twice as big as}.']],
        tr: 'Büyük mü? Bizimkinin iki katı.', neden: '“Bizimkinin iki katı” derken kat sayısı {as ... as} önüne gelir. {two times bigger} yerine {twice as big as}.', ipucu: ['Kattan sonra eksiksiz bir sandviç: iki {as}.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'same', fiil: 'same / year', durum: 'Doğum tarihleri konuşuluyor: sen 1990, Deniz’in ablası 1990.', diyalog: [['Deniz', 'When were you born?'], ['Sen', 'In 1990. ___ your sister!']], cevap: ['The same year as'],
        tani: { 'the same year like': '{same} yanına {as} ister: {the same year as}.', 'same year as': '{same} hep {the} ile gezer: {the same year as}.', 'the same year with': '“Ablan-la aynı” İngilizcede {as}: {the same year as}.', 'the same as': 'Neyin aynı olduğunu da söyle: {the same year as}.', 'the same year that': 'Arkada yalnızca kişi var: {the same year as}.' },
        tr: '1990’da. Ablanla aynı yıl!', neden: 'İsim araya girer: {the same year as, the same colour as}.', ipucu: ['“Ablan-la aynı yıl”: “-la” için {with} değil. {same} neyle kapanır?'] },
      { id: 'o7', tur: 'diz', durum: 'Mutfak dolabı kutudan çıktı. Kılavuzda on dört adım, bir de gülen surat var.', tr: 'Bu göründüğü kadar kolay değil.', parca: ['This isn’t', 'as easy', 'as', 'it looks.'], sahte: ['than', 'easier'],
        neden: 'İkinci {as} arkasında cümle de gelir: {as it looks}.', ipucu: ['“Göründüğü kadar”: arkada küçük bir cümle var.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Ay’da bir otel açılmış ve ilk yorum yazan sensin. Dünya’daki otellerle karşılaştır.',
        olcut: ['En az üç {as ... as} ya da {not as ... as}.', 'Bir {twice / three times / half as}.', 'Bir {the same as}.'], ornek: 'The room isn’t as big as it looks in the photo. The bed’s as light as a feather, and so are you. Breakfast costs three times as much as at home, but the eggs fly to your mouth. The pool isn’t as wet as I expected. It’s made of dust. My husband didn’t complain as much as he usually does, because nobody could hear him. The stars are twice as bright as in Bursa. The coffee, I’m sorry to say, tastes the same as everywhere.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Eski mahallenle yenisini, ya da çocukluğundaki bayramlarla bugünküleri dürüstçe karşılaştır.', kariyer: 'İlk işinle şimdikini, ya da bu yılla geçen yılı dürüstçe karşılaştır.',
        olcut: ['Bir {not as ... as}.', 'Bir {as much as} ya da {as many as}.', 'Bir {the same as} ya da kat söyleyen cümle.'], ornek: 'My first job was in a small bakery. The money wasn’t great, but I laughed twice as much. I don’t get up as early as I did then. My new office isn’t as warm as the bakery, and it never smells of bread. I’ve got as many friends as before, but we don’t meet as often. The tea’s the same as ever: too strong.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Benzetme makinesi bozuldu: “buz kadar soğuk” yerine “cuma kadar soğuk” diyor. Beş tuhaf ama anlamlı benzetme kur, birini açıkla.',
        olcut: ['En az dört {as ... as}.', 'Hiç kimsenin duymadığı benzetmeler.', 'Birini açıkladın.'], ornek: 'My boss is as quiet as a full bus. My soup’s as warm as a letter from the bank. Kerem’s as fast as a Sunday afternoon. This chair’s as soft as bad news. Her smile’s as rare as a free parking space in Ankara. That one’s true. I’ve looked for both for ten years, and I found one of them last week. I didn’t park there. I married her.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Mesajlarda {asap}, paketlerde {twice as much}, tamircilerde {as good as new}, yorumlarda {not as good as} geçer. Üç örnek bul ya da hatırla. Eşit mi, değil mi?',
        olcut: ['Gerçek örnekler yakaladım.', 'Eşitliği ya da eşitsizliği gösterdim.', 'Kendi benzetmemi yazdım.'], ornek: 'A text at work said: Send it asap. It means “as soon as possible”. On a packet I read: twice as much fruit. They didn’t say as much as what! A review says: Not as good as the photo. They aren’t equal. My own one is: My Monday isn’t as long as my coffee queue.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I don’t go out ___ I used to. I’m always tired.', secenek: ['as often as', ['as often than', '{as} ile açılan {as} ile kapanır: {as often as}.'], ['as more often as', 'İki {as} arasında zarf yalın durur: {as often as}.']], tr: 'Eskisi kadar sık dışarı çıkmıyorum. Hep yorgunum.', neden: 'Zarf da sandviçe girer: {as often as, as quickly as}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'light', fiil: 'light', cumle: 'I can carry it. It’s ___ a feather!', cevap: ['as light as'], tani: { 'as lighter as': 'İki {as} arasında sıfat yalın durur: {as light as}.', 'light as': 'İki {as} birlikte çalışır: {as light as}.', 'as light than': '{as} ile açılan {as} ile kapanır: {as light as}.' }, tr: 'Taşıyabilirim. Tüy kadar hafif!', neden: 'Benzetmeler iki {as} ile kurulur: {as light as a feather}.' },
      { id: 'h3', tur: 'sec', cumle: 'We finished ___ time as the others, but we started later.', secenek: ['at the same', ['at same', '{same} hep {the} ile gezer: {at the same time}.'], ['the same', '“Aynı anda” {at} ister: {at the same time}.']], tr: 'Ötekilerle aynı anda bitirdik ama daha geç başladık.', neden: 'Hazır kalıp: {at the same time as}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'much', fiil: 'much', cumle: 'Take ___ you want. There’s plenty of cake.', cevap: ['as much as'], tani: { 'as many as': 'Pasta burada miktar: {as much as}.', 'as much': 'İkinci {as} eksik: {as much as}.', 'so much as': 'Düz cümlede {as} ile başlar: {as much as}.', 'as much than': '{as} ile açılan {as} ile kapanır: {as much as}.' }, tr: 'İstediğin kadar al. Bolca pasta var.', neden: 'Miktar: {as much as you want}. Dilim deseydin {as many as} olurdu.' },
      { id: 'h5', tur: 'sec', cumle: 'My sister’s got ___ shoes as a shoe shop.', secenek: ['as many', ['as much', 'Ayakkabılar tek tek sayılır: {as many shoes as}.'], ['so much', 'Sayılan çoğul isim {many} ister, eşitliği de {as} açar: {as many}.']], tr: 'Ablamın bir ayakkabıcı kadar çok ayakkabısı var.', neden: 'Çoğul isim araya girer: {as many shoes as}.' },
      { id: 'h6', tur: 'diz', tr: 'Sınav düşündüğüm kadar zor değildi.', parca: ['The exam', 'wasn’t', 'as hard as', 'I thought.'], sahte: ['harder as', 'as hard than'], neden: '{not as hard as I thought}: rahatlama cümlesi. {than} ile olsa {harder than} gerekirdi.' }
    ],

    uret: [
      function () {
        var o = al(AS);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Eşitlik sandviçi: {as} + yalın biçim + {as}.' };
      },
      function () {
        var o = R.sec(DEGIL), t = {}, s = o[3];
        t[o[4]] = o[5];
        t['as ' + s + ' than'] = '{as} ile açılan {as} ile kapanır: {' + o[2] + '}.';
        t[s + ' as'] = 'İki {as} birlikte çalışır: {' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: s, durum: o[0], fiil: s + ' (kadar)', tani: t, cumle: o[1] + '___' + o[6], cevap: [o[2], 'so ' + s + ' as'], tr: o[7], neden: '{not as ... as}: önde olan ikinci söylenendir.' };
      },
      function () {
        var o = R.sec(KAT);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Kat başa gelir: {twice as ... as}. {same} için {the same as}.' };
      }
    ]
  });
})();
