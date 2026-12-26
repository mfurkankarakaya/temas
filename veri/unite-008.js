/* Ünite 8: Present perfect 2. Bugüne kadar uzanan dönem: deneyim, so far, today, the first time */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  function kur() {
    var k = R.sec(O.kisiler), e = O.eylem(), hv = k.uc ? 'has' : 'have';
    return { k: k, e: e, hv: hv, ters: hv === 'has' ? 'have' : 'has', v2: T.dil.v2(e.f), v3: T.dil.v3(e.f), ing: T.dil.ing(e.f), yalin: k.uc ? T.dil.ekS(e.f) : e.f };
  }
  function kisi(x) { return x.k.k ? '' : (x.k.trK || x.k.tr) + ' '; }
  function ozne(x) { return /^(My|We)\b/.test(x.k.en) ? x.k.en.charAt(0).toLowerCase() + x.k.en.slice(1) : x.k.en; }

  T.unite({
    no: 8,
    slogan: 'Bugüne kadarki bütün hayatın',
    kesif: {
      tur: 'deneyim',
      giris: 'Bir deneyim seç, kaç kez yaptığını söyle. Sonra “Geçen yıl”a dokun: cümlenin iskeleti nasıl değişiyor?',
      deneyimler: [
        { ad: 'Suşi yemek', v2: 'ate', v3: 'eaten', son: 'sushi', tr: ['Hiç suşi yemedim.', 'Bir kez suşi yedim.', 'İki kez suşi yedim.', 'Çok kez suşi yedim.', 'Geçen yıl suşi yedim.'] },
        { ad: 'Ata binmek', v2: 'rode', v3: 'ridden', son: 'a horse', tr: ['Hiç ata binmedim.', 'Bir kez ata bindim.', 'İki kez ata bindim.', 'Çok kez ata bindim.', 'Geçen yıl ata bindim.'] },
        { ad: 'Çadırda uyumak', v2: 'slept', v3: 'slept', son: 'in a tent', tr: ['Hiç çadırda uyumadım.', 'Bir kez çadırda uyudum.', 'İki kez çadırda uyudum.', 'Çok kez çadırda uyudum.', 'Geçen yıl çadırda uyudum.'] }
      ],
      sonuc: 'Kaç kez olduğunu söylerken bütün hayatına baktın ve hayatın sürüyor: {have} + üçüncü biçim. “Geçen yıl” deyince kapanmış bir zamana girdin, {have} düştü ve past simple geldi. Türkçede ise fiil hiç değişmedi.'
    },
    ogren: {
      sezdir: 'Otobüste yanındaki yolcuyla konuşuyorsun. Soruyor: “Hiç uçağa bindin mi?” {Have you ever flown?} Tarih sormuyor. Doğduğun günden **şu ana kadar** uzanan bütün zamana bakıyor.',
      mantik: [
        'Burada {present perfect}, geçmişte başlayan ve şu ana kadar uzanan bir dönemin içine bakar: hayatın, bu yıl, son günler, geldiğinden beri geçen süre.',
        'Belli bir güne indiğin an past simple’a geçersin. {I’ve been to Rome. I went there in 2018.} İlk cümle deneyimi söyler, ikincisi tarihi.'
      ],
      kurulum: [
        ['Deneyim', 'I’ve been to Rome twice. / She’s never flown.', 'have/has + (never) + üçüncü biçim'],
        ['Soru', 'Have you ever eaten sushi? / Has he ever driven a bus?', 'ever: hayatında hiç'],
        ['Kaçıncı kez', 'It’s the first time I’ve cooked fish.', 'It’s the first time’dan sonra perfect']
      ],
      kullanim: [
        { ad: 'Hayat deneyimi', ac: '{ever, never, once, twice, many times} ile gelir. {been to} burada “gitmiş, görmüş olmak” demektir.', gunluk: [['Have you ever slept in a tent?', 'Hiç çadırda uyudun mu?'], ['I’ve never seen a bear.', 'Hiç ayı görmedim.']], kariyer: [['Have you ever worked at night?', 'Hiç gece çalıştın mı?'], ['She has managed three teams.', 'Üç ekip yönetti.']] },
        { ad: 'Şu ana kadar uzanan süre', ac: '{recently, so far, in the last few days, since I arrived, for a long time}', gunluk: [['I’ve read two books so far this month.', 'Bu ay şimdiye kadar iki kitap okudum.'], ['We haven’t seen them for ages.', 'Onları uzun zamandır görmedik.']], kariyer: [['Sales have grown in the last few weeks.', 'Satışlar son haftalarda arttı.'], ['Have you spoken to the client recently?', 'Yakın zamanda müşteriyle konuştun mu?']] },
        { ad: 'today, this week, this year', ac: 'Konuştuğun anda dönem hâlâ sürüyorsa.', gunluk: [['I’ve drunk too much coffee today.', 'Bugün çok fazla kahve içtim. (Gün bitmedi.)']], kariyer: [['We haven’t had a meeting this week.', 'Bu hafta toplantı yapmadık. (Hafta bitmedi.)']] },
        { ad: 'the first time, the second time', ac: 'Türkçede “ilk kez yapıyorum” deriz. İngilizce ise geriye dönüp sayar.', gunluk: [['It’s the first time I’ve cooked fish.', 'İlk kez balık pişiriyorum.']], kariyer: [['It’s the second time this week they’ve changed the date.', 'Bu hafta tarihi ikinci kez değiştiriyorlar.']] },
        { ad: 'En ... olanı', ac: 'En üstünlükten sonra {ever} ile bütün deneyimini ölçü alırsın.', gunluk: [['This is the best soup I’ve ever had.', 'Bu, içtiğim en iyi çorba.']], kariyer: [['It’s the longest report I’ve ever written.', 'Bu, yazdığım en uzun rapor.']] }
      ],
      yazim: [
        ['be – was/were – been, do – did – done', 'Deneyim anlatırken en çok bu ikisi gerekir.'],
        ['eat – ate – eaten, drive – drove – driven, ride – rode – ridden', 'Üçüncü biçim -en ile biter.'],
        ['fly – flew – flown, swim – swam – swum', 'Üçü de farklı.'],
        ['read – read – read', 'Yazılışı aynı, okunuşu değişir: ikinci ve üçüncü biçim “red” gibi okunur.']
      ],
      tuzaklar: [
        { yanlis: 'Have you ever went to Cyprus?', dogru: 'Have you ever been to Cyprus?', neden: '{have} yanında {went} durmaz. “Hiç gittin mi, gördün mü?” diye deneyim sorarken {been to} kullanılır.' },
        { yanlis: 'It’s the first time I cook fish.', dogru: 'It’s the first time I’ve cooked fish.', neden: '“İlk kez balık pişiriyorum” derken “-yor” kullanırız. İngilizce şu ana kadarki bütün hayatı sayar: birinci kez.' },
        { yanlis: 'I have been to Rome in 2018.', dogru: 'I went to Rome in 2018.', neden: '{in 2018} kapanmış bir zaman. Tarih geldiği an past simple gerekir.' },
        { yanlis: 'I haven’t never seen snow.', dogru: 'I have never seen snow.', neden: 'Türkçede “hiç görmedim” iki olumsuz parça taşır. İngilizcede {never} tek başına yeter.' },
        { yanlis: 'I don’t see Kerem this week.', dogru: 'I haven’t seen Kerem this week.', neden: 'Hafta bitmedi ama anlattığın şey haftanın başından şu ana kadar olan. Şu ana uzanan döneme {have} bakar.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’ve never eaten octopus.', durum: 'Balık lokantasındasınız. Arkadaşın menüye bakıp bunu söylüyor. Ne anladın?', secenekTr: true,
        secenek: ['Hayatında hiç ahtapot yememiş.', ['Dün ahtapot yememiş.', 'O zaman {I didn’t eat octopus yesterday} derdi. {never} bütün hayatına bakıyor.'], ['Ahtapot sevmiyor.', 'Bu bir zevk olurdu: {I don’t like octopus.} Hiç yemediyse sevip sevmediğini de bilmiyor.']],
        tr: 'Hiç ahtapot yemedim.', neden: '{have never eaten}: doğduğundan şu ana kadar, sıfır kez.', ipucu: ['{never} hangi zaman dilimine bakıyor?', 'Bir gün mü, bütün hayat mı?'] },
      { id: 'n2', tur: 'diz', durum: 'Köy gezisindesiniz, arkadaşına soruyorsun.', tr: 'Hiç ata bindin mi?', parca: ['Have', 'you', 'ever', 'ridden', 'a horse?'], sahte: ['rode'],
        neden: '{have} üçüncü biçimi ister: {ride, rode, ridden}. {ever}, özne ile fiilin arasına girer.', ipucu: ['Soruyu {have} açar.', '{rode} mu, {ridden} mı? {have} yanında üçüncü biçim gelir.'] },
      { id: 'n3', tur: 'sec', durum: 'Kız kardeşin sık sık İzmir’e gider, orayı avucunun içi gibi bilir.', cumle: 'Ask my sister. She ___ to İzmir many times.',
        secenek: ['has been', ['have been', '{She} ile {have} değil {has} gelir.'], ['is been', '{been} yanında {is} durmaz. Yardımcı fiil {has}.']],
        tr: 'Ablama sor. İzmir’e çok kez gitti.', neden: '{has been to}: şu ana kadarki deneyimi.', ipucu: ['{She} ile {have} mi, {has} mi?', '{been} hangi yardımcı fiille gelir?'] },
      { id: 'n4', tur: 'yaz', zaman: 'perfect', kok: 'visit', fiil: 'have / visit', durum: 'Deniz müzenin her köşesini biliyor. Şu ana kadar on kez gezmiş.', cumle: 'Deniz knows the museum well. He ___ it ten times.', cevap: ['has visited'],
        tr: 'Deniz müzeyi iyi bilir. Orayı on kez gezdi.', neden: 'Şu ana kadarki toplam: {has} + üçüncü biçim. {visit} düzenli bir fiil.', ipucu: ['{He} ile hangisi gelir?', '{visit} düzenli: {-ed}. {t} ikizlenmez.'] },
      { id: 'n5', tur: 'sec', durum: 'Deniz hayatında ilk kez deve görüyor. Gözlerine inanamıyor.', cumle: 'It’s the first time Deniz ___ a camel.',
        secenek: ['has seen', ['sees', 'Türkçede “ilk kez görüyor” deriz. İngilizce ise şu ana kadar kaç kez gördüğünü sayar: {has seen}.'], ['is seeing', '{It’s the first time} kalıbından sonra {-ing} değil, {has} + üçüncü biçim gelir.']],
        tr: 'Deniz ilk kez deve görüyor.', neden: '{It’s the first time} şu ana kadarki deneyimi sayar.', ipucu: ['Şu ana kadar kaç kez gördü? Bir.', 'Şu ana kadar uzanan dönem hangi yapıyı istiyordu?'] },
      { id: 'n6', tur: 'diz', durum: 'Tepeden aşağıdaki koya bakıyorsun.', tr: 'Bu, gördüğüm en güzel plaj.', parca: ['It’s', 'the most beautiful beach', 'I’ve', 'ever', 'seen.'], sahte: ['never'],
        neden: 'En üstünlükten sonra {ever}: şu ana kadar gördüklerinin hepsiyle karşılaştırıyorsun.', ipucu: ['Önce “en güzel plaj”, sonra “gördüğüm”.', 'Burada {ever} mı, {never} mı? Anlam olumlu.'] },
      { id: 'n7', tur: 'yaz', zaman: 'perfect', kok: 'hear', fiil: 'have / not / hear', durum: 'Nora taşındı. Bir süredir ses seda yok.', cumle: 'We ___ from Nora recently.', cevap: ['haven’t heard', 'have not heard'],
        tr: 'Son zamanlarda Nora’dan haber almadık.', neden: '{recently} şu ana kadar uzanan son dönemi gösterir. {hear, heard, heard}.', ipucu: ['{We} + {have} + {not}.', '{hear} fiilinin üçüncü biçimi {-d} ile biter.'] },
      { id: 'n8', tur: 'sec', durum: 'Yeni programı deniyorsun. Şimdiye kadar her şey yolunda.', cumle: 'The new app is great. I ___ any mistakes in it so far.',
        secenek: ['haven’t found', ['don’t find', '{don’t find} genel düzeni anlatır. {so far} “şimdiye kadar” der ve geçmişten bugüne bakar.'], ['haven’t find', '{haven’t} yanında üçüncü biçim gelir: {found}.']],
        tr: 'Yeni uygulama harika. Şimdiye kadar içinde hiç hata bulmadım.', neden: '{so far}: başladığın günden şu ana kadar.', ipucu: ['{so far} ne demek?', '{haven’t} + üçüncü biçim.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'perfect', kok: 'try', fiil: 'have / never / try', durum: 'Nora yeni açılan bir Tayland lokantasını öneriyor. Bu mutfağı hiç bilmiyorsun.', diyalog: [['Nora', 'Let’s go to the new Thai restaurant.'], ['Sen', 'Good idea. I ___ Thai food before.']], cevap: ['have never tried'],
        tani: { 'never have tried': 'Parçalar doğru. {never}, {have} ile fiilin arasına girer: {have never tried}.', 'have not tried': 'Bu da doğru bir cümle olurdu. Burada “hiç” anlamını {never} ile veriyoruz: {have never tried}.', 'have never tryed': 'Yapı doğru. Yazımda ünsüz + {y}, {-ied} olur: {tried}.' },
        tr: 'İyi fikir. Daha önce hiç Tayland yemeği denemedim.', neden: '{never}, {have} ile fiilin arasına girer. {try, tried, tried}.', ipucu: ['{before} burada “şu ana kadar” demek. {never} nerede durur?'] },
      { id: 'o2', tur: 'yaz', zaman: 'perfect', kok: 'visit', fiil: 'you / have / visit', durum: 'Deniz işi gereği çok geziyor. Sayıyı sen sor.', diyalog: [['Deniz', 'I travel a lot for work.'], ['Sen', 'How many countries ___?'], ['Deniz', 'Eleven so far.']], cevap: ['have you visited'],
        tr: 'Kaç ülke gezdin?', neden: 'Deniz {so far} dedi: sayım sürüyor. {have} + özne + üçüncü biçim.', ipucu: ['Deniz’in cevabındaki {so far} hangi yapıyı istiyor?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Sohbetteki bir soru Kerem’in kulağına garip geldi. Sence neden?', diyalog: [['Ece', 'I’ve been to Van.'], ['Deniz', 'Really? When have you been there?'], ['Kerem', 'Deniz’in sorusunda bir şey tuhaf.', 'tr']],
        secenek: ['Haklı. {when} belli bir zamanı sorar: {When did you go there?}', ['Tuhaf bir şey yok. Ece present perfect kullandı, Deniz de sürdürdü.', 'Deneyimden söz etmek başka, tarihini sormak başka. Tarih sorusu past simple ister.'], ['Haklı. {When do you go there?} olmalı.', 'Bu, genelde ne zaman gittiğini sorar. Ece bir kez gitmiş olabilir.']],
        tr: 'Oraya ne zaman gittin?', neden: 'Sohbet deneyimle açılır ({I’ve been}), ayrıntıya inince past simple’a geçer ({When did you go?}).', ipucu: ['{when} sorusunun cevabı nasıl bir şey: bir sayı mı, bir tarih mi?'] },
      { id: 'o4', tur: 'uret', enAz: 3, durum: 'Nora’nın sözünü sen sürdür: senin deneyimin ne, ne zaman oldu, ona ne sorarsın?', diyalog: [['Nora', 'I’ve never seen snow.'], ['Sen', '...']],
        olcut: ['Deneyimimi {have} ile söyledim.', 'Tarih verince past simple’a geçtim.', '{Have you ever ... ?} ile bir soru sordum.'], ornek: 'Really? I’ve seen it many times. Last winter we made a snowman in the garden. Have you ever been to a cold country?' },
      { id: 'o5', tur: 'sec', durum: 'Öğleden sonra. Sam sana dördüncü kahveyi uzatıyor.', diyalog: [['Sam', 'Another coffee?'], ['Sen', 'No, thanks. I ___ three cups today.']],
        secenek: ['have had', ['have', 'Yalın {have} genel düzeni anlatır. Gün bitmedi, şu ana kadarki toplamı söylüyorsun.'], ['am having', 'Bu, şu an içmekte olduğunu anlatır. Sen geriye dönüp sayıyorsun.']],
        tr: 'Hayır, teşekkürler. Bugün üç fincan içtim.', neden: 'Gün sürüyor. İlk {have} yapıyı kurar, {had} ise “içmek” anlamındaki {have} fiilinin üçüncü biçimidir.', ipucu: ['{today} bitti mi? Üç fincan şu ana kadarki toplam.'] },
      { id: 'o6', tur: 'yaz', zaman: 'perfect', kok: 'lose', fiil: 'have / lose', durum: 'Kerem yine kapıda kaldı. Bu ay üçüncü kez.', diyalog: [['Sen', 'Is Kerem locked out again?'], ['Ece', 'Yes! It’s the third time he ___ his keys this month.']], cevap: ['has lost'],
        tr: 'Evet! Bu ay anahtarlarını üçüncü kez kaybediyor.', neden: '{It’s the third time} şu ana kadar sayar: {has} + {lost}.', ipucu: ['“Kaybediyor” desek de İngilizce sayım yapıyor. Özne {he}.'] },
      { id: 'o7', tur: 'diz', durum: 'Haftanın ortasında kendinle yüzleşiyorsun.', tr: 'Bu hafta hiç spor yapmadım.', parca: ['I', 'haven’t', 'done', 'any sport', 'this week.'], sahte: ['did'],
        neden: 'Hafta sürüyor: {haven’t} + üçüncü biçim. {do, did, done}.', ipucu: ['{haven’t} yanına {did} mi gelir, {done} mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Hayat listeni çıkar: birden çok kez yaptığın iki şey, hiç yapmadığın iki şey ve yapmak istediğin bir şey. Önce sesli say.',
        olcut: ['{never} yanında ikinci bir olumsuz yok.', '{been to} en az bir kez geçti.', 'Tarih vermedim; verdiysem past simple kullandım.'], ornek: 'I’ve been to the Black Sea many times. I’ve climbed a mountain twice. I’ve never flown. I’ve never eaten octopus. I want to learn to dive.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yeni tanıştığın bir gezginle konuşuyorsun. Ona üç {Have you ever ... ?} sorusu sor. Sonra kendi deneyimlerinden birini tarihiyle anlat.', kariyer: 'İş görüşmesindesin. Şu ana kadar neler yaptığını, kaç kişiyle ya da projeyle çalıştığını anlat. Sonra birini tarihiyle ayrıntıya indir.',
        olcut: ['Deneyimler {have/has} ile, ayrıntılar past simple ile.', '{so far} veya {ever} kullandım.', 'Bir dakika boyunca durmadan konuşmayı denedim.'], ornek: 'I’ve taught in two schools so far. I’ve worked with children and adults. In 2020 I started an evening course. Thirty people joined it. I’ve never worked abroad.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Bu yıl ya da bu ay henüz bitmedi. Şu ana kadar neler oldu, neler olmadı? Seni şaşırtan bir şeyi de {the first time} ile söyle.',
        olcut: ['Dönem gerçekten sürüyor.', '{It’s the first time} sonrasında {have/has} var.', 'En az bir olumsuz cümle kurdum.'], ornek: 'I’ve read nine books this year. I haven’t bought any new clothes this month. My sister has changed her job. It’s the first time she’s worked from home.' },
      { id: 'z4', tur: 'uret', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir ürün, otel, oyun veya uygulama yorumunda {the best ... I’ve ever ...} ya da {I’ve never ...} geçen bir cümle bul. Yaz, sonra aynı kalıpla kendi yorumunu yap.',
        olcut: ['Gerçek bir yorum buldum.', '{ever} ve {never} farkını kendime söyledim.', 'Kendi yorumum gerçek bir deneyime dayanıyor.'], ornek: 'The best game I’ve ever played! My review: This is the most comfortable chair I’ve ever had. I’ve never slept so well on a chair.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: '___ ever slept in a tent?', secenek: ['Have you', ['Has you', '{you} ile {has} değil {have} gelir.'], ['Are you', '{slept} üçüncü biçim. Yardımcı fiili {have}.'], ['Do you', '{do} yanında fiil yalın olurdu: {Do you ever sleep ... ?}']], tr: 'Hiç çadırda uyudun mu?', neden: 'Hayat deneyimi soruluyor: {Have you ever} + üçüncü biçim.' },
      { id: 'h2', tur: 'yaz', zaman: 'perfect', kok: 'grow', fiil: 'have / grow', cumle: 'The puppy ___ a lot in the last few weeks.', cevap: ['has grown'], tr: 'Yavru köpek son birkaç haftada çok büyüdü.', neden: '{in the last few weeks} şu ana kadar uzanır. {grow, grew, grown}.' },
      { id: 'h3', tur: 'sec', cumle: 'I ___ Kerem this morning. Is he ill?', secenek: ['haven’t seen', ['haven’t saw', '{saw} ikinci biçim. {haven’t} yanında {seen} gelir.'], ['am not seeing', 'Bu biçim şu anki bir işi anlatır. Sen sabahtan şu ana kadarki süreye bakıyorsun.'], ['hasn’t seen', '{I} ile {has} değil {have} gelir.']], durum: 'Saat on. Sabah henüz bitmedi.', tr: 'Bu sabah Kerem’i görmedim. Hasta mı?', neden: 'Sabah sürüyor: {haven’t} + üçüncü biçim.' },
      { id: 'h4', tur: 'yaz', zaman: 'perfect', kok: 'use', fiil: 'have / never / use', cumle: 'My grandmother is eighty, and she ___ a computer.', cevap: ['has never used'], tr: 'Anneannem seksen yaşında ve hiç bilgisayar kullanmadı.', neden: 'Bütün hayatı, sıfır kez: {has} + {never} + {used}.' },
      { id: 'h5', tur: 'sec', cumle: 'That’s the funniest story I’ve ___ heard!', secenek: ['ever', ['never', 'En üstünlükten sonra anlam olumlu: “duyduğum en komik”. Bu yüzden {ever}.'], ['yet', '{yet} cümlenin sonunda gelir.'], ['ago', '{ago} past simple ile ve bir süreden sonra gelir.']], tr: 'Bu, duyduğum en komik hikâye!', neden: 'En ... + {I’ve ever} + üçüncü biçim.' },
      { id: 'h6', tur: 'diz', tr: 'Daha önce burada bulundum.', parca: ['I’ve', 'been', 'here', 'before.'], sahte: ['was'], neden: 'Şu ana kadarki deneyim: {have been}.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'perfect', kok: x.e.f, fiil: 'have / never / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' before.', cevap: [x.hv + ' never ' + x.v3], tr: 'Daha önce ' + kisi(x) + 'hiç ' + O.tr.gecmisDegil(x.e, x.k.k) + '.', neden: '{never}, {' + x.hv + '} ile fiilin arasına girer. Üçüncü biçim: {' + x.v3 + '}.' };
      },
      function () {
        var x = kur(), ayri = x.v3 !== x.v2;
        return { tur: 'sec', cumle: 'It’s the first time ' + ozne(x) + ' ___ ' + x.e.son + '.',
          secenek: [x.hv + ' ' + x.v3, [x.yalin, '“İlk kez yapıyor” desek de İngilizce şu ana kadar sayar: {' + x.hv + '} + üçüncü biçim.'], [x.k.be + ' ' + x.ing, '{It’s the first time} kalıbından sonra {-ing} değil, {' + x.hv + ' ' + x.v3 + '} gelir.'], ayri ? [x.hv + ' ' + x.v2, '{' + x.v2 + '} ikinci biçim. {' + x.hv + '} yanında {' + x.v3 + '} gelir.'] : [x.ters + ' ' + x.v3, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.hv + '} uyar.']],
          tr: O.bas(kisi(x) + 'ilk kez ' + O.tr.surer(x.e, x.k.k)) + '.', neden: '{It’s the first time} + {have/has} + üçüncü biçim: şu ana kadar bir kez.' };
      },
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'perfect', kok: x.e.f, fiil: 'have / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' three times so far.', cevap: [x.hv + ' ' + x.v3], tr: 'Şimdiye kadar ' + kisi(x) + 'üç kez ' + O.tr.gecmis(x.e, x.k.k) + '.', neden: '{so far}: sayım sürüyor. {' + x.hv + '} + {' + x.v3 + '}.' };
      }
    ]
  });
})();
