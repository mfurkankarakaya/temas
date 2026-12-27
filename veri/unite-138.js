/* Ünite 138: öbek fiiller: in ve out (move in, join in, eat out, leave out) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] in mi, out mu? */
  var G1 = {
    gunluk: [['There’s no soup at home. Let’s eat ___.', 'out', 'in', '{eat in} evde yemek. Lokanta: {eat out}.', 'up', '{eat up} hepsini bitirmek. Lokanta: {eat out}.', 'Evde çorba yok. Dışarıda yiyelim.'], ['It’s freezing! Let the dog ___.', 'in', 'out', 'Dışarısı buz gibi, içeri al: {let in}.', 'up', 'İçeri almak: {let in}.', 'Hava buz gibi! Köpeği içeri al.'], ['We know the song, so we joined ___.', 'in', 'out', 'Şarkıya dahil olmak: {join in}.', 'off', 'Şarkıya dahil olmak: {join in}.', 'Şarkıyı biliyoruz, biz de katıldık.'], ['Your brother dropped ___ to say hello.', 'in', 'out', '{drop out} yarıda bırakmak. Uğramak: {drop in}.', 'down', 'Uğramak: {drop in}.', 'Kardeşin merhaba demeye uğradı.']],
    kariyer: [['You have to check ___ before noon, or pay for another night.', 'out', 'in', 'Gidiyorsun: {check out}.', 'off', 'Otelden çıkış: {check out}.', 'Öğleden önce çıkış yapmalısınız, yoksa bir gece daha ödersiniz.'], ['The printer isn’t working because it isn’t plugged ___.', 'in', 'on', 'Fiş prizin içine girer: {plug in}.', 'out', '{out} fişi çekmek yönünde. Takılı: {plugged in}.', 'Yazıcı çalışmıyor, çünkü fişi takılı değil.'], ['You’ve left ___ the most important number.', 'out', 'in', 'Listeye girmemiş, dışarıda kalmış: {leave out}.', 'up', 'Atlamak: {leave out}.', 'En önemli sayıyı atlamışsın.'], ['Two students dropped ___ in the first week.', 'out', 'in', '{drop in} uğramak. Yarıda bırakmak: {drop out}.', 'up', 'Yarıda bırakmak: {drop out}.', 'İlk hafta iki öğrenci bıraktı.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] zamirle ya da yerle */
  var G2 = [['This word’s wrong. ___.', 'cross / it / out', ['Cross it out'], 'cross out it', 'Zamir ortaya girer: {cross it out}.', 'Bu kelime olmamış. Üstünü çiz.'], ['Somebody has ___ my car!', 'broken / ?', ['broken into'], 'broken in', 'Yer var: {break into}.', 'Biri arabama zorla girmiş!'], ['He’s always trying to ___ homework.', 'get / ? / ?', ['get out of'], 'get out from', 'Kaytarmak: {get out of}.', 'Hep ödevden kaytarmaya çalışıyor.'], ['Your friends are at the door. ___!', 'let / them / in', ['Let them in'], 'let in them', 'Zamir ortaya girer: {let them in}.', 'Arkadaşların kapıda. İçeri al!']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] in, into, out, out of */
  var G3 = [['They moved ___ their new flat yesterday.', 'into', 'in', 'Yer var: {move into a flat}.', 'out', '{out} çıkmak. Yeni daireye girmek: {into}.', 'Dün yeni dairelerine taşındılar.'], ['Get ___ my garden!', 'out of', 'out', 'Yer var: {out of my garden}.', 'off', '{off} yüzeyden. Bahçeden: {out of}.', 'Bahçemden çık!'], ['The window was open, so the thief got ___ easily.', 'in', 'into', 'Arkada yer yok: {get in}.', 'to', 'İçeri girmek: {get in}.', 'Pencere açıktı, hırsız kolayca girdi.'], ['She dropped ___ the race after a mile.', 'out of', 'out', 'Yarış söylenmiş: {drop out of}.', 'off', 'Yarıda bırakmak: {drop out of}.', 'Bir milden sonra yarışı bıraktı.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 138,
    slogan: 'İçeri taşın, dışarıda ye',
    kesif: {
      tur: 'sinif',
      giris: '{in}: içeri, dahil, bağlı. {out}: dışarı, hariç, çıkarılmış. Her cümlede bir **eşik** var. Kişi ya da şey hangi tarafa geçiyor?',
      soru: 'İçeri mi, dışarı mı?',
      etiketler: [['in', 'in'], ['out', 'out']],
      maddeler: [
        { f: 'We move ... on Monday.', tr: 'Kamyon dolu, yeni evin anahtarı elinde.', k: 'in', cumle: 'We move in on Monday.', ipucu: 'Yeni eve giriyorsun.' },
        { f: 'Let’s eat ... tonight.', tr: 'Mutfak dağınık, kimse yemek yapmak istemiyor.', k: 'out', cumle: 'Let’s eat out tonight.', ipucu: 'Lokanta evin dışında.' },
        { f: 'Plug the lamp ... first.', tr: 'Lamba yanmıyor. Fiş yerde yatıyor.', k: 'in', cumle: 'Plug the lamp in first.', ipucu: 'Fiş prizin içine girer.' },
        { f: 'You’ve left my name ... !', tr: 'Listede dokuz kişi var, onuncu sensin.', k: 'out', cumle: 'You’ve left my name out!', ipucu: 'Listenin dışında kaldın.' },
        { f: 'They’re singing. Let’s join ... !', tr: 'Kamp ateşi, gitar, boş bir minder.', k: 'in', cumle: 'They’re singing. Let’s join in!', ipucu: 'Gruba dahil oluyorsun.' },
        { f: 'She dropped ... of the course.', tr: 'Üçüncü haftadan sonra kitabı sattı.', k: 'out', cumle: 'She dropped out of the course.', ipucu: 'Artık kursun içinde değil.' }
      ],
      sonuc: '{in}: girmek, katılmak, takmak ({come in, move in, join in, plug in, check in}). {out}: çıkmak, dışarıda yemek, listeden çıkarmak ({go out, eat out, leave out, drop out of, cross out}). Arkada yer varsa {into} ya da {out of}.'
    },
    ogren: {
      sezdir: 'Oteldesin: {check in}. Üç gün sonra: {check out}. Arada dışarıda yedin: {eat out}. Havuzda oyun oynayanlara katıldın: {join in}. Hepsinde görünmez bir kapı var. O kapının hangi yanına geçtiğini görürsen küçük kelimeyi seçmiş olursun.',
      mantik: [
        'Ayırt eden soru: **Kapının hangi yanına geçtin?** İçeri giren, dolan, katılan {in}: Formdaki boşluk da içeridir, {fill in}. Dışarı çıkan, ayrılan, atlanan {out}: Listeden düşen ad da artık dışarıdadır, {leave out}.',
        '{in}: {come in, get in, let somebody in, break in} (zorla girmek), {move in, check in, plug in, join in} (katılmak), {drop in} (şöyle bir uğramak), {fill in} (doldurmak), {take in} (kandırmak: {Don’t be taken in!}).',
        '{out}: {go out, get out, let somebody out, eat out, check out, move out, leave something out, cross something out, cut something out, drop out of} (yarıda bırakmak), {get out of} (kaytarmak). Yer söylenince {in} → {into}, {out} → {out of}: {break into a house, get out of the car}.'
      ],
      kurulum: [
        ['Tek başına', 'Come in! We ate out.', 'fiil + in / out'],
        ['Yer varsa', 'move into a flat, get out of bed', 'into / out of'],
        ['Nesneyle', 'leave this word out', 'nesne ortada ya da sonda'],
        ['Zamirle', 'let him in, cross it out', 'zamir ortada'],
        ['Kaytarmak', 'get out of doing it', 'get out of + -ing']
      ],
      kullanim: [
        { ad: 'Ev ve otel', ac: '{move in / out, check in / out}.', gunluk: [['We moved in last week.', 'Eve geçen hafta taşındık.']], kariyer: [['You can check in after two.', 'Giriş işlemini ikiden sonra yapabilirsiniz.']] },
        { ad: 'Dışarı çıkmak', ac: '{go out, eat out}: evin dışında zaman geçirmek.', gunluk: [['Do you want to go out tonight?', 'Bu akşam dışarı çıkmak ister misin?']], kariyer: [['The team’s eating out on Friday.', 'Ekip cuma günü dışarıda yiyor.']] },
        { ad: 'Katılmak', ac: 'Oyuna, şarkıya, sohbete: {join in}.', gunluk: [['Come on, join in! It’s easy.', 'Hadi, katıl! Çok kolay.']], kariyer: [['New people never join in at meetings.', 'Yeniler toplantılarda hiç söze karışmaz.']] },
        { ad: 'Listeden çıkarmak', ac: '{leave out, cross out, cut out}.', gunluk: [['You left out the best part!', 'En güzel yerini atladın!']], kariyer: [['Cross out the wrong answer.', 'Uymayan cevabın üstünü çizin.']] },
        { ad: 'Uğramak ve kaytarmak', ac: '{drop in} ile {get out of}.', gunluk: [['Drop in for tea any time.', 'İstediğin zaman çaya uğra.']], kariyer: [['He always gets out of cleaning the kitchen.', 'Mutfağı temizlemekten hep kaytarır.']] }
      ],
      yazim: [
        ['check-in / check in', 'İsim tireli: the check-in desk. Fiil ayrı: we checked in.'],
        ['break in / break into', 'Yer yoksa in: Somebody broke in. Yer varsa into: broke into the house.']
      ],
      tuzaklar: [
        { yanlis: 'Somebody broke in our house.', dogru: 'Somebody broke into our house.', neden: '{break in} yer almadan durur. Arkasına ev gelince {in} uzar: {break into}.' },
        { yanlis: 'Let’s eat outside in a restaurant.', dogru: 'Let’s eat out in a restaurant.', neden: '{eat outside} açık havada, bahçede yemek. Lokantada yemek {eat out}.' },
        { yanlis: 'You left out me!', dogru: 'You left me out!', neden: 'Zamir ortaya girer: {leave me out, let him in, cross it out}.' },
        { yanlis: 'I can’t get out from this meeting.', dogru: 'I can’t get out of this meeting.', neden: '“Toplantı-dan” {from} çağırır. {out} yanına {of} alır: {get out of}.' },
        { yanlis: 'He dropped out his course.', dogru: 'He dropped out of his course.', neden: 'Yarıda bıraktığın yer varsa {of} şart: {drop out of school}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Kapı aralık, içeriden taze kek kokusu geliyor. Nine sesleniyor. Ne dedi?', dinle: 'Don’t just stand there. Come in!',
        secenek: ['İçeri girmeni istedi.', ['Dışarı çıkmanı istedi.', 'Dışarı {get out} olurdu. {come in}: içeri buyur.'], ['Orada beklemeni istedi.', '{Don’t just stand there}: dikilip durma. Beklemeni istemiyor.']],
        tr: 'Dikilip durma orada. Gir içeri!', neden: '{come in}: içeri gir. Kapıda en çok duyulan iki kelime.', ipucu: ['Nine kapının hangi yanından sesleniyor?', 'Kek içeride, sen dışarıda duruyorsun.'] },
      { id: 'n2', tur: 'sec', durum: 'Sabah altı. Komşunun kapısında cam kırıkları var, polis not alıyor.', cumle: 'Somebody broke ___ last night and took the TV.',
        secenek: ['in', ['out', '{break out} dışarı kaçmak, hapisten gibi. Hırsız girdi: {break in}.'], ['up', '{break up} ayrılmak. Zorla girmek: {break in}.']],
        tr: 'Dün gece biri zorla girip televizyonu almış.', neden: '{break in}: zorla içeri girmek. Yer söylersen {break into the house}.', ipucu: ['Hırsız hangi yöne geçti?', 'Cümlede ev yazmıyor: kısa olan yeter.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'cross', fiil: 'cross / it / out', durum: 'Sınav kâğıdı. Kerem iki cevap yazmış, biri fazla.', cumle: 'That one’s wrong. Just ___.', cevap: ['cross it out'],
        tani: { 'cross out it': 'Zamir ortaya girer: {cross it out}.', 'cross it': 'Üstünü çizmek: {cross it out}. {cross} tek başına “karşıya geçmek”.', 'cross it off': 'Listeden silmek için duyulur. Üstünü çizmek: {cross it out}.', 'cross it in': 'Dışarı atıyorsun: {cross it out}.' },
        tr: 'O uymuyor. Üstünü çiz gitsin.', neden: '{cross out}: üstünü çizip çıkarmak. {it} ortada.', ipucu: ['Cevap kâğıttan dışarı çıkarılıyor.', '{it} zamiri fiil ile küçük kelimenin arasına girer.'] },
      { id: 'n4', tur: 'diz', durum: 'Bavullar koridorda, anahtar kartı elinde. Çocuk asansöre bastı bile.', tr: 'Otele gece yarısı giriş yaptık.', parca: ['We checked', 'in', 'at', 'midnight.'], sahte: ['out', 'on'],
        neden: '{check in}: otele, uçağa giriş işlemi. Çıkış {check out}.', ipucu: ['Yeni geldiniz, bavullar daha açılmadı.', 'Gece yarısı saatte bir nokta: {at}.'] },
      { id: 'n5', tur: 'sec', durum: 'Mutfakta tencere yanmış. Ali telefonla yemek menülerine bakıyor.', cumle: 'I’m not cooking again. Let’s eat ___!',
        secenek: ['out', ['in', '{eat in} evde yemek olurdu. Pişirmek istemiyor: {eat out}.'], ['up', '{eat up} hepsini bitirmek. Lokantada yemek: {eat out}.']],
        tr: 'Bir daha yemek yapmam. Dışarıda yiyelim!', neden: '{eat out}: lokantada yemek. {go out} ile kardeş.', ipucu: ['Ali mutfağa bir daha girmek istemiyor.', 'Lokanta evin hangi yanında?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'plug', fiil: 'plugged / it / in', durum: 'Elektrik süpürgesi çalışmıyor. Mina on dakikadır düğmeye basıyor.', cumle: 'It’s not broken. You haven’t ___!', cevap: ['plugged it in'],
        tani: { 'plugged in it': 'Zamir ortaya girer: {plugged it in}.', 'plug it in': '{haven’t} + üçüncü biçim: {plugged it in}.', 'plugged it on': 'Fiş prizin içine girer: {in}.', 'pluged it in': 'Çift {g}: {plugged it in}.' },
        tr: 'Bozuk değil. Fişini takmamışsın!', neden: '{plug in}: fişi takmak. {it} ortada, fiil üçüncü biçimde.', ipucu: ['Fiş nereye girer?', '{haven’t} üçüncü biçim ister, {g} ikizleşir.'] },
      { id: 'n7', tur: 'sec', durum: 'Bahçede çocuklar ip atlıyor. Deniz çitin arkasından bakıyor.', cumle: 'Don’t be shy, Deniz. You can join ___!',
        secenek: ['in', ['out', '{out} dışarıda bırakır. Oyuna katılmak: {join in}.'], ['up', '{join up} orduya katılmak gibi. Oyuna: {join in}.']],
        tr: 'Çekinme Deniz. Sen de katılabilirsin!', neden: '{join in}: oyuna, şarkıya, sohbete katılmak.', ipucu: ['Deniz oyunun dışında, içeri çağırıyorlar.', 'Çitin bu yanına, oyunun içine geçecek.'] },
      { id: 'n8', tur: 'diz', durum: 'Tarif defteri un içinde. Kekin tadı biraz tuhaf.', tr: 'Şekeri unuttun!', parca: ['You', 'left', 'out', 'the sugar!'], sahte: ['in', 'of'],
        neden: '{leave out}: atlamak, dışarıda bırakmak. {left the sugar out} da olur.', ipucu: ['Şeker kekin dışında kalmış.', '{leave} fiilinin geçmiş biçimini bul.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get / out', durum: 'Kerem’in planı var: her cumartesi araba yıkama günü, o gün hep hasta.', diyalog: [['Baba', 'Are you ill again?'], ['Kerem', 'Yes. (Very quietly) I always ___ washing the car!']], cevap: ['get out of'],
        tani: { 'get out': 'Arkada iş var: {get out of washing}.', 'get out from': '“Yıkamak-tan” {from} değil: {get out of}.', 'get off': '{get off} inmek. Kaytarmak: {get out of}.', 'got out of': '{always}: genel düzen, {get out of}.' },
        tr: 'Evet. (Fısıldayarak) Araba yıkamaktan hep kaytarırım!', neden: '{get out of} + {-ing}: bir işten sıyrılmak.', ipucu: ['İşin içinden çıkıyor. Üç kelime.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş hafta sonu yemeğini anlatıyor.', diyalog: [['Ece', 'We ate out on Sunday.'], ['Ali', 'We ate outside on Sunday.']],
        secenek: ['Ece lokantada yemiş, Ali açık havada yemiş.', ['Ali lokantada yemiş, Ece açık havada yemiş.', '{eat out}: evde değil, lokantada. Bunu söyleyen Ece.'], ['İkisi de pazar günü evde yememiş.', 'Ali kendi bahçesinde yemiş olabilir: {outside} yalnızca açık hava.']],
        tr: 'Ece: Pazar günü dışarıda (lokantada) yedik. Ali: Pazar günü dışarıda (açık havada) yedik.', neden: 'Türkçede ikisi de “dışarıda”. İngilizcede biri kapalı bir lokanta olabilir.', ipucu: ['Hangisinin hesabı ödemesi gerekti?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'let', fiil: 'let / him / in', durum: 'Kapı zili susmuyor. Sam pencereden bakıp perdenin arkasına saklandı.', diyalog: [['Nora', 'Who’s at the door?'], ['Sam', 'My boss! Don’t ___!']], cevap: ['let him in'],
        tani: { 'let in him': 'Zamir ortaya girer: {let him in}.', 'let him': 'İçeri almak: {let him in}.', 'let him out': 'O zaten dışarıda! İçeri almak: {let him in}.', 'let him to in': '{let} yanına {to} almaz: {let him in}.' },
        tr: 'Patronum! Sakın içeri alma!', neden: '{let somebody in}: içeri almak. Kişi ortada.', ipucu: ['Patron dışarıda, Sam öyle kalmasını istiyor.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora yeni evini soruyor: ne zaman taşındın, komşular kimdi, neyi dışarıda unuttun, kim uğradı?', diyalog: [['Nora', 'How’s the new flat?'], ['Sen', '...']], 
        olcut: ['{move in} ve {move out}.', '{drop in}, {let in}, {join in} ya da {break in}.', '{leave out}, {eat out}, {go out} ya da {get out of}.'], ornek: 'We moved in on Saturday. The old family hadn’t moved out! They were still having breakfast, so we joined in. My brother got out of carrying the boxes. He said his arm hurt. We were too tired to cook, so we ate out. When we came back, a cat had got in through the window. We let her stay. Drop in any time!' },
      { id: 'o5', tur: 'sec', durum: 'Gazetede ilan var: “Bin lira ver, milyoner ol.” Dede cüzdanını çıkardı.', diyalog: [['Dede', 'It’s a great chance!'], ['Mina', 'Don’t be taken ___, Grandad. It’s a trick.']],
        secenek: ['in', ['out', '{take out} dışarı çıkarmak. Kandırılmak: {be taken in}.'], ['on', '{take on} işe almak, üstlenmek. Kandırılmak: {be taken in}.']],
        tr: 'Kanma dedeciğim. Bu bir numara.', neden: 'İlan insanı içeri, tuzağa çekiyor. {take in} bu yüzden “kandırmak” da demektir.', ipucu: ['Dede oyunun içine çekiliyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'drop', fiil: 'drop / out', durum: 'Öğrenci işleri. Memur dosyayı kapattı, Kerem omuz silkti.', diyalog: [['Memur', 'So you’re leaving university?'], ['Kerem', 'Yes, I’m ___. I want to be a clown.']], cevap: ['dropping out'],
        tani: { 'dropping off': '{drop off} birini bir yere bırakmak ya da uyuyakalmak. Okulu bırakmak: {drop out}.', 'drop out': 'Şu an bu süreçte: {dropping out}.', 'dropping in': '{drop in} uğramak. Okulu bırakmak: {dropping out}.', 'dropping out of': 'Okulu söylemezsen {of} de gelmez: {dropping out}.' },
        tr: 'Evet, okulu bırakıyorum. Palyaço olmak istiyorum.', neden: '{drop out (of)}: okulu, yarışı yarıda bırakmak.', ipucu: ['Üniversitenin dışına çıkıyor. {I’m} hangi biçimi ister?'] },
      { id: 'o7', tur: 'diz', durum: 'Otelin resepsiyonu. Görevli saate bakıyor, sen bavulu kapatamıyorsun.', tr: 'Saat on birden önce çıkış yapmalısınız.', parca: ['You have to', 'check out', 'before', 'eleven.'], sahte: ['check in', 'until'], alternatif: ['Before eleven you have to check out.'],
        neden: '{check out}: otelden çıkış işlemi.', ipucu: ['Bavul hazırlanıyor: geliş mi, gidiş mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir hırsız bir eve giriyor, ama içeride sürpriz bir doğum günü partisi var. Onu davetli sanıyorlar. Anlat.', 
        olcut: ['En az üç {in}: {break into, get in, join in, let in, come in}.', 'En az üç {out}: {get out of, go out, leave out, eat out, drop out}.', 'Bir cümlede zamir ortada: {let him in, left him out}.'], ornek: 'He broke into the house at nine. It was dark. He got in through the kitchen window. Suddenly the lights came on. “Come in!” everybody shouted. “You’re late!” They were playing a game, and he joined in. He tried to get out of singing, but they didn’t let him. Somebody had left him out of the cake list, so Grandma cut hers in two. At midnight he went out through the front door. He’d dropped out of a cooking course once. Now he wants to go back.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına ilk kez kaldığın bir oteli anlat: giriş, yemek, çıkış, bir aksilik.', kariyer: 'Yeni gelen iş arkadaşına bir mesaj yaz: nereden girecek, nasıl giriş yapacak, kime katılacak?', 
        olcut: ['{check in} ve {check out} ya da {move in, come in, let in}.', '{eat out, go out} ya da {join in}.', 'Zamir ortada bir öbek fiil.'], ornek: 'Welcome! Come in through the green door. If it’s closed, ring twice and Ali will let you in. Fill in the form at the desk and write your name in blue. If you make a mistake, just cross it out. We usually eat out on Fridays, so please join in. Don’t try to get out of the singing. We never leave anybody out, not even the boss.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir kapı ile bir pencere eve giren çıkanları konuşuyor. İkisinin de sırları var.', 
        olcut: ['{let in} ve {let out}.', '{break in} ya da {get in}.', '{move in, move out, drop in} arasından biri.'], ornek: 'Door: I let everybody in. Window: I let the bad smells out. Door: A new family’s moving in today. Window: The last boy never used you. He got out through me at night. Door: What? Where did he go? Window: He went out dancing. Door: And who broke in last winter? Window: Nobody. The cat was locked out. Door: You should drop in for a chat more often. Window: I can’t. I’m a window.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Havaalanında {Check in here}, sitede {Log in / Log out}, kutuda {Cut out the coupon} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek öbek fiiller yakaladım.', 'Eşiğin hangi yanına geçildiğini söyledim.', 'Kendi tabelamı yazdım.'], ornek: 'At the airport I read: Check in here. You enter the trip. A website says: Log out. You leave it. On a box of cereal it says: Cut out this picture. It comes out of the box. My own sign for my door: Drop in for tea, but don’t let the cat out!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'We’re moving ___ next month. The flat’s too small for us.',  secenek: ['out', ['in', '{move in} yeni eve girmek. Buradan ayrılıyorlar: {move out}.'], ['off', 'Evden çıkmak: {move out}.']],  tr: 'Gelecek ay çıkıyoruz. Daire bize küçük geliyor.', neden: '{move out}: evden taşınmak. {move in}: eve taşınmak.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'left / out', cumle: 'He told the whole story, but he ___ his own mistake.', cevap: ['left out'],  tani: { 'leave out': 'Hikâye geçmişte: {left out}.', 'left off': 'Atlamak, söylememek: {left out}.', 'left': '{left} bıraktı. Hikâyeye katmadı: {left out}.' },  tr: 'Bütün hikâyeyi anlattı ama kendi hatasını atladı.', neden: '{leave out}: atlamak, dahil etmemek.' },
      { id: 'h3', tur: 'sec', cumle: 'She got ___ the car and slammed the door.',  secenek: ['out of', ['out', 'Yer söylenince {of} gerekir: {out of the car}.'], ['off', '{get off} otobüsten, trenden. Arabadan: {get out of}.']],  tr: 'Arabadan indi, kapıyı çarptı.', neden: '{get out of the car}, ama {get off the bus}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'drop', fiil: 'drops / in', cumle: 'My aunt often ___ for a chat on Sundays.', cevap: ['drops in', 'drops by'],  tani: { 'drop in': '{aunt} ile {-s}: {drops in}.', 'drops out': '{drop out} yarıda bırakmak. Uğramak: {drops in}.', 'drops off': '{drop off} birini bir yere bırakmak. Uğramak: {drops in}.' },  tr: 'Teyzem pazarları sık sık sohbete uğrar.', neden: '{drop in}: haber vermeden, şöyle bir uğramak.' },
      { id: 'h5', tur: 'sec', cumle: 'The bird can’t find the window. Let it ___!',  secenek: ['out', ['in', 'Kuş zaten içeride! Dışarı salmak: {let out}.'], ['off', '{let off} cezasız bırakmak. Dışarı salmak: {let out}.']],  tr: 'Kuş pencereyi bulamıyor. Onu dışarı bırak!', neden: '{let something out}: dışarı salmak.' },
      { id: 'h6', tur: 'diz', tr: 'Dün gece dışarı çıktın mı?', parca: ['Did you', 'go', 'out', 'last night?'], sahte: ['went', 'outside of'],  neden: '{go out}: gezmeye, eğlenmeye çıkmak.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Görünmez kapının hangi yanına geçiliyor? İçeri, dahil {in}; dışarı, hariç {out}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Zamir ortaya girer; yer söylenince {into} ya da {out of} gelir.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Arkada yer yoksa {in / out}, yer varsa {into / out of}.' };
      }
    ]
  });
})();
