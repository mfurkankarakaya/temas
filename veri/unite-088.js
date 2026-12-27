/* Ünite 88: all, most, some, half, none ... of (most people / most of the people / most of us) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [kelime, genel isim, devam, TR] genel: of yok */
  var GENEL = {
    gunluk: [['Most', 'children', ' like ice cream', 'Çocukların çoğu dondurma sever.'], ['Some', 'people', ' never dream', 'Bazı insanlar hiç rüya görmez.'], ['All', 'cats', ' need sleep', 'Bütün kedilerin uykuya ihtiyacı var.'], ['Most', 'shops', ' open at nine', 'Dükkânların çoğu dokuzda açılır.'], ['Some', 'birds', ' fly south in winter', 'Bazı kuşlar kışın güneye uçar.']],
    kariyer: [['Most', 'jobs', ' are boring sometimes', 'İşlerin çoğu bazen sıkıcıdır.'], ['All', 'drivers', ' make mistakes', 'Bütün sürücüler hata yapar.'], ['Some', 'meetings', ' are too long', 'Bazı toplantılar fazla uzundur.'], ['Most', 'offices', ' are quiet in August', 'Ofislerin çoğu ağustosta sessizdir.'], ['Some', 'students', ' work in the summer', 'Bazı öğrenciler yazın çalışır.']]
  };
  /* [cümle başı, kelime, belirleyen grup, devam, TR] belli grup: of */
  var BELLI = {
    gunluk: [['', 'Most of', 'my friends', ' live near the sea', 'Arkadaşlarımın çoğu denize yakın oturuyor.'], ['I’ve read ', 'some of', 'these books', '', 'Bu kitapların bazılarını okudum.'], ['', 'None of', 'my shirts', ' are clean', 'Gömleklerimin hiçbiri temiz değil.'], ['The dog ate ', 'most of', 'the cake', '', 'Pastanın çoğunu köpek yedi.'], ['', 'Many of', 'those houses', ' are empty', 'O evlerin birçoğu boş.']],
    kariyer: [['', 'Some of', 'our customers', ' come every day', 'Müşterilerimizin bazıları her gün gelir.'], ['I spent ', 'most of', 'the morning', ' on the phone', 'Sabahın çoğunu telefonda geçirdim.'], ['', 'None of', 'the printers', ' work', 'Yazıcıların hiçbiri çalışmıyor.'], ['She answered ', 'some of', 'my questions', '', 'Sorularımın bazılarını cevapladı.'], ['', 'Many of', 'these forms', ' are very old', 'Bu formların birçoğu çok eski.']]
  };
  /* [cümle başı, kelime, zamir, devam, TR] zamir: of zorunlu, yaz */
  var ZAMIR = [['', 'all', 'us', ' were tired after the wedding.', 'Düğünden sonra hepimiz yorgunduk.'], ['I took ten photos, but ', 'most', 'them', ' are terrible.', 'On fotoğraf çektim ama çoğu berbat.'], ['Have ', 'some', 'it', '. I can’t eat the whole pizza!', 'Birazını ye. Bütün pizzayı yiyemem!'], ['There were six of us, and ', 'none', 'us', ' had a map.', 'Altı kişiydik ve hiçbirimizin haritası yoktu.'], ['I’ve met her brothers. ', 'all', 'them', ' are very tall.', 'Kardeşleriyle tanıştım. Hepsi çok uzun.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function buyuk(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  T.unite({
    no: 88,
    slogan: 'Çoğu kim, kimlerin çoğu?',
    kesif: {
      tur: 'tablo',
      giris: 'Bir pasta, bir sınıf, bir kalabalık. Miktarı ve kimden söz ettiğini değiştir. {of} ne zaman kapıdan giriyor?',
      gruplar: [['Ne kadar?', ['hepsi', 'çoğu', 'bazısı', 'hiçbiri']], ['Kimlerin?', ['genel', 'belli grup', 'zamir']]],
      kur: function (s) {
        var k = [['All', 'Bütün öğrenciler', 'Öğrencilerimin hepsi', 'Hepimiz'], ['Most', 'Öğrencilerin çoğu', 'Öğrencilerimin çoğu', 'Çoğumuz'], ['Some', 'Bazı öğrenciler', 'Öğrencilerimin bazıları', 'Bazılarımız'], ['None', 'Hiçbir öğrenci', 'Öğrencilerimin hiçbiri', 'Hiçbirimiz']][s[0]], h = s[0] === 3;
        var g = h ? 'No' : k[0], so = h ? ' (Genelde no, of yok.)' : ' (Genel.)';
        return [
          { parca: [[g + ' students', 'p-s'], ' like exams.'], tr: k[1] + ' sınavı ' + (h ? 'sevmez.' : 'sever.') + so },
          { parca: [[k[0] + ' of my students', 'p-ing'], ' like exams.'], tr: k[2] + ' sınavı ' + (h ? 'sevmez.' : 'sever.') + ' (Benimkiler.)' },
          { parca: [[k[0] + ' of us', 'p-be'], ' like exams.'], tr: k[3] + ' sınavı ' + (h ? 'sevmeyiz.' : 'severiz.') }
        ][s[1]];
      },
      sonuc: '**Genel** konuşuyorsan {of} yok: {most students}. **Belli grup** ({my, the, these ...}) ya da **zamir** ({us, them, it}) gelirse {of}: {most of my students, most of us}.'
    },
    ogren: {
      sezdir: '“Türklerin çoğu çay içer.” Kimden söz ediyorsun, herkesten. “Bu odadakilerin çoğu çay içiyor.” Şimdi parmağın odayı gösteriyor. Türkçede ikisi de “-lerin çoğu”. İngilizcede belli bir grubu gösterdiğin anda araya {of the} girer: {most of the people in this room}.',
      mantik: [
        'Genel konuşurken {all, most, some, many, few} doğrudan isme yapışır: {Most people sleep at night.} Belli bir grup varsa {of} + {the / my / this / those}: {Most of the people in this hotel ...} {of} varsa arkasında bu belirleyicilerden biri de olur. İkisi birlikte gelir, birlikte gider.',
        '{all} ve {half} ardından {of} düşebilir: {all (of) my friends, half (of) the cake}. Ama zamir gelince {of} şart: {all of us, half of it}. Bu kelimeler tek başına da durur: {Some were late.} {any of, none of} ve sayılar da aynı: {two of my friends, one of these}.'
      ],
      kurulum: [
        ['Genel', 'Most cars are grey.', 'most / some / all + isim'],
        ['Belli grup', 'Most of the cars here are old.', '... of + the / my / these + isim'],
        ['Zamir', 'All of them are mine.', '... of + us / you / them / it'],
        ['of düşebilir', 'All my friends came.', 'all / half (of) the, my ...'],
        ['Tek başına', 'Most were asleep.', 'isim belliyse yalnız']
      ],
      kullanim: [
        { ad: 'Genel yargı', ac: '{of} yok, {the} yok.', gunluk: [['Some dogs are afraid of cats.', 'Bazı köpekler kediden korkar.']], kariyer: [['Most customers pay by card.', 'Müşterilerin çoğu kartla öder.']] },
        { ad: 'Bir şeyin bir kısmı', ac: 'Tek bir şey de bölünür.', gunluk: [['I slept for most of the film.', 'Filmin çoğunda uyudum.'], ['Some of this milk is yours.', 'Bu sütün birazı senin.']], kariyer: [['I’ve finished half of the report.', 'Raporun yarısını bitirdim.']] },
        { ad: 'Grubun bir kısmı', ac: 'Belli bir gruptan bir parça ayırıyorsun. {my, the, these} varsa araya {of} girer.', gunluk: [['Two of my cousins are twins.', 'Kuzenlerimin ikisi ikiz.']], kariyer: [['Many of our workers cycle.', 'Çalışanlarımızın birçoğu bisiklete biner.']] },
        { ad: 'Zamirle', ac: '{us, you, them} önünde {of} düşmez: {all of us} olur, {all us} olmaz.', gunluk: [['Some of you know this story.', 'Bazılarınız bu hikâyeyi biliyor.']], kariyer: [['None of us knew the password.', 'Hiçbirimiz şifreyi bilmiyorduk.']] },
        { ad: 'Tek başına', ac: 'İsim az önce geçtiyse.', gunluk: [['He made ten pancakes and ate most.', 'On krep yaptı, çoğunu yedi.']], kariyer: [['We called everyone, but some didn’t answer.', 'Herkesi aradık ama bazıları açmadı.']] }
      ],
      yazim: [
        ['most of the', 'Hızlı konuşmada of zayıflar: “moust ı dhı”.'],
        ['half', 'l okunmaz: “haaf”.']
      ],
      tuzaklar: [
        { yanlis: 'Most of people are kind.', dogru: 'Most people are kind.', neden: '“İnsanların” sözündeki “-ın” eki seni {of} yazmaya iter. Genel konuşurken {of} de {the} da kullanılmaz: {most people}.' },
        { yanlis: 'Most my friends are teachers.', dogru: 'Most of my friends are teachers.', neden: '{my} geldiyse belli bir grup var. Araya {of} girer.' },
        { yanlis: 'All us were late.', dogru: 'All of us were late.', neden: '“Hepimiz” tek kelime ama {us} bir zamir. Zamirden önce {of} atlanmaz.' },
        { yanlis: 'Some of students are here.', dogru: 'Some of the students are here.', neden: '{of} varsa arkasında {the, my, these} de olmalı.' },
        { yanlis: 'I ate the half of the cake.', dogru: 'I ate half of the cake.', neden: '“Yarısını”daki {-nı} eki {the} yazdırıyor. {half} yalın başlar.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Most of my friends are vegetarians.', durum: 'Yemekte Sam et tabağını sana doğru itti. Ne dedi?', secenekTr: true,
        secenek: ['Arkadaşlarımın çoğu vejetaryen.', ['İnsanların çoğu vejetaryendir.', '{my friends} dedi: belli bir grup, kendi arkadaşları.'], ['Bütün arkadaşlarım vejetaryen.', '“Hepsi” {all of} olurdu. {Most of}: çoğu.']],
        tr: 'Arkadaşlarımın çoğu vejetaryen.', neden: '{most of} + {my friends}: belli bir grubun çoğu.', ipucu: ['{Most} mu duydun, {All} mu?', 'Kimin arkadaşları?'] },
      { id: 'n2', tur: 'sec', durum: 'Belgesel izliyorsunuz. Bir kedi ördekle birlikte havuzda yüzüyor.', cumle: 'That’s strange! ___ cats hate water.',
        secenek: ['Most', ['Most of', 'Bütün kedilerden, genel olarak söz ediyorsun: {Most cats}.'], ['The most', '{the most} “en çok” demek. “Çoğu” yalın: {Most cats}.']],
        tr: 'Tuhaf! Kedilerin çoğu sudan nefret eder.', neden: 'Genel konuşurken {most} doğrudan isme gelir.', ipucu: ['Belli kediler mi, genelde kediler mi?', 'Boşluğun arkasında {the} ya da {my} var mı?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'most', fiil: 'most / ? / my / neighbour', durum: 'Apartmanda hafta sonu sessizliği. Zillerin çoğu cevapsız.', cumle: '___ are on holiday. It’s so peaceful!', cevap: ['Most of my neighbours'],
        tani: { 'most my neighbours': '{my} varsa araya {of} girer: {Most of my neighbours}.', 'most neighbours': 'Kendi komşularından söz ediyorsun: {Most of my neighbours}.', 'the most of my neighbours': '{Most} yalın başlar: {Most of my neighbours}.', 'most of neighbours': '{of} arkasında {my} de gerekir: {Most of my neighbours}.', 'most of my neighbour': 'Birçok kişi, çoğul: {neighbours}.' },
        tr: 'Komşularımın çoğu tatilde. Ne huzurlu!', neden: 'Belli grup ({my neighbours}): {most of} gerekir.', ipucu: ['Kimin komşuları? {my} varsa araya ne girer?', '{Most} + ? + {my} + çoğul isim.'] },
      { id: 'n4', tur: 'diz', durum: 'Yağmur başladığında sahilde sekiz kişiydiniz, şemsiye birdi.', tr: 'Hepimiz sırılsıklam olduk.', parca: ['All', 'of', 'us', 'got wet.'], sahte: ['we', 'the'],
        neden: 'Zamirden önce {of} atlanmaz: {all of us}.', ipucu: ['“Hepimiz”: {all} ile {us} arasına ne girer?', '{of} arkasında {we} değil {us}.'] },
      { id: 'n5', tur: 'sec', durum: 'Kitaplık önündesiniz. Nora tozlu rafı gösterip soruyor: “Hepsini okudun mu?”', cumle: 'No, only ___ them. The rest are for show.',
        secenek: ['some of', ['some', 'Zamirden önce {of} gerekir: {some of them}.'], ['some of the', '{them} zaten belli, {the} gerekmez: {some of them}.']],
        tr: 'Yok, yalnızca bazılarını. Gerisi süs.', neden: '{some of} + {them}: o kitapların bir kısmı.', ipucu: ['Arkasında {them} var: bir zamir.', '{the} zamirle gelir mi?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'some', fiil: '? / people', durum: 'Ece tuzlu kahveden mutlu mutlu bir yudum aldı. Sen şaşkın bakıyorsun.', cumle: 'Really? ___ like salt in their coffee!', cevap: ['Some people'],
        tani: { 'some of people': 'Genel konuşurken {of} yok: {Some people}.', 'some of the people': 'Belli bir gruptan söz etmiyorsun: {Some people}.', 'some peoples': '{people} zaten çoğul: {Some people}.', people: 'Herkes değil, bazıları: {Some people}.' },
        tr: 'Sahi mi? Bazı insanlar kahvesinde tuz seviyor!', neden: 'Genel: {some} + isim, araya hiçbir şey girmez.', ipucu: ['Belli bir gruptan mı, insanlardan mı söz ediyorsun?', 'İki kelime yeter.'] },
      { id: 'n7', tur: 'sec', durum: 'Film bitti, ışıklar yandı. Kerem’in yanağında koltuk izi var.', cumle: 'I slept through ___ film.',
        secenek: ['most of the', ['most the', 'Belli bir film: {most of the film}.'], ['the most of', '{most} yalın başlar: {most of the film}.']],
        tr: 'Filmin çoğunda uyudum.', neden: 'Tek bir şeyin büyük kısmı da {most of the ...} ile söylenir.', ipucu: ['“Filmin çoğu”: belli bir film.', '{most} + iki küçük kelime.'] },
      { id: 'n8', tur: 'diz', durum: 'Yeni eve taşındınız. Kutuların üstünde “Mutfak” yazıyor, içi oyuncak.', tr: 'Bu kutuların hiçbiri bizim değil!', parca: ['None', 'of', 'these boxes', 'are ours!'], sahte: ['No', 'aren’t ours!'],
        neden: '{none of} + {these}: bu gruptan hiçbiri. Fiil olumlu.', ipucu: ['“Hiçbiri”: {No} mu, {None} mı?', 'Olumsuz bir kez söylenir.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'half', fiil: 'eat / half / ? / it', durum: 'Masada yarım bir pizza var. Ali elinde peçeteyle, masum bakıyor.', diyalog: [['Mina', 'Where’s the rest of my pizza?'], ['Ali', 'I only ___! I was very hungry.']], cevap: ['ate half of it'],
        tani: { 'ate half it': 'Zamirden önce {of} gerekir: {ate half of it}.', 'ate the half of it': '{half} yalın başlar: {ate half of it}.', 'eat half of it': 'Geçmişte oldu: {ate half of it}.', 'ate half': 'Olur. {it} ile birlikte {ate half of it}.' },
        tr: 'Yalnızca yarısını yedim! Çok açtım.', neden: '{half} isimle {of} olmadan da gelir, zamirle {of} şart: {half of it}.', ipucu: ['{it} bir zamir. Önüne ne gerekir?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki öğretmen çay içiyor.', diyalog: [['Ece', 'Most students love music.'], ['Ali', 'Most of the students love music.']],
        secenek: ['Ece genelde öğrencilerden, Ali belli bir grup öğrenciden söz ediyor.', ['Ali genelde öğrencilerden, Ece belli bir grup öğrenciden söz ediyor.', '{of the} belli grubu gösterir. Bunu söyleyen Ali.'], ['İkisi de tek bir öğrenciden söz ediyor.', 'İkisinde de çoğul var: {students}.']],
        tr: 'Ece: Öğrencilerin çoğu müzik sever. Ali: O öğrencilerin çoğu müzik sever.', neden: 'Türkçede ikisi de “öğrencilerin çoğu”. {of the} hangi öğrenciler olduğunu bildiğini söyler.', ipucu: ['{of the} duyunca “hangileri?” diye sor.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'two', fiil: 'two / ? / my / tooth', durum: 'Hokey maçından sonra Deniz gülümsüyor, gülümsemesinde boşluklar var.', diyalog: [['Sam', 'What happened to you?'], ['Deniz', 'I lost ___ in the match. But we won!']], cevap: ['two of my teeth'],
        tani: { 'two my teeth': 'Sayılarda da {of} gerekir: {two of my teeth}.', 'two of my tooth': 'Çoğulu düzensiz: {teeth}.', 'two teeth of mine': 'Olur ama düz söyleyiş {two of my teeth}.', 'two of teeth': '{of} arkasında {my} de gerekir: {two of my teeth}.' },
        tr: 'Maçta iki dişimi kaybettim. Ama kazandık!', neden: 'Sayılar da aynı kalıpta: {two of my teeth, one of us}.', ipucu: ['“Dişlerimin ikisi”: {two} + ? + {my} + çoğul.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sınıfını ya da iş yerini merak ediyor. İnsanları oranlarla anlat: hepsi, çoğu, bazıları, yarısı, hiçbiri. Bir de genel yargı ekle.', diyalog: [['Nora', 'What are the people there like?'], ['Sen', '...']],
        olcut: ['En az üç {... of + my / the / them / us}.', 'En az bir genel cümle, {of} olmadan.', 'Bir {none of} ya da {half of}.'], ornek: 'Most of them are really kind. All of us arrive late on Mondays, and none of us say anything about it. Half of the team drinks tea, and the other half steals it. Some of my colleagues sing at their desks. Two of them are good! Most people hate Mondays, I know, but ours are quite funny.' },
      { id: 'o5', tur: 'sec', durum: 'Bir torba çilek aldınız, eve gelince döktünüz.', diyalog: [['Mina', 'Are they fresh?'], ['Kerem', 'Well, ___ them are. The rest are soup.']],
        secenek: ['a few of', ['a few', 'Zamirden önce {of} gerekir: {a few of them}.'], ['a few the', 'Zamirle {the} gelmez, {of} gelir: {a few of them}.']],
        tr: 'Eh, birkaçı taze. Gerisi çorba olmuş.', neden: 'Çileklerin hepsi değil, birkaçı taze. Arkada {them} gibi bir zamir varsa araya {of} girer.', ipucu: ['{them} bir zamir. {some of us} nasıl kuruluyordu?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'all', fiil: 'all / ? / they', durum: 'Bahçede beş yavru kedi. Komşunun çocuğu gözlerini ayıramıyor.', diyalog: [['Çocuk', 'Which kitten can I have?'], ['Sen', 'You can have ___! Please!']], cevap: ['all of them', 'them all'],
        tani: { 'all them': 'Zamirden önce {of} gerekir: {all of them}.', 'all of they': '{of} arkasında {them}: {all of them}.', all: '“Hepsini”: {all of them}.', 'all of the': 'Zamir gerekiyor: {all of them}.' },
        tr: 'Hepsini alabilirsin! Lütfen!', neden: '{all of them} ya da {them all}. {all them} kurulmaz.', ipucu: ['{all} + ? + {they} kelimesinin nesne hâli.'] },
      { id: 'o7', tur: 'diz', durum: 'Garson kapıda, masalar dolu.', tr: 'Bu masaların bazıları boş.', parca: ['Some', 'of', 'these tables', 'are', 'free.'], sahte: ['Some of', 'is'],
        neden: 'Belli masalar ({these}): {some of these tables}.', ipucu: ['{these} varsa {some} arkasına ne gelir?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hayalî bir ülkenin istatistik bürosundasın. Yıllık raporu sun: insanların çoğu ne yapıyor, bazısı neden korkuyor, hiçbiri neyi bilmiyor?',
        olcut: ['En az üç genel cümle, {of} olmadan.', 'En az üç {... of + the / our / them}.', 'Bir {half} ya da bir sayı.'], ornek: 'This is our yearly report. Most people in Pillowland sleep until noon. All of our buses are beds. Half of the children go to school in pyjamas, and the other half don’t go. Some people are afraid of alarm clocks. None of the shops open before two, and none of us mind. Ten of our ministers snore. Most ministers in other countries only sleep in secret.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Telefonundaki fotoğrafları, dolabındaki giysileri ya da kitaplarını oranlarla anlat: çoğu ne, birkaçı kimden, hiçbiri ne işe yaramıyor?', kariyer: 'Gelen kutunu ya da masandaki kâğıtları oranlarla anlat: çoğu kimden, bazısı ne hakkında, hiçbiri neyi çözmüyor?',
        olcut: ['En az dört farklı miktar kelimesi.', 'Zamirle en az iki kez: {of them, of it}.', 'Bir genel yargı {of} olmadan.'], ornek: 'I’ve got four hundred emails this morning. Most of them are from the same person, and all of his messages start with “Quick question”. Some of them are about lunch. A few are important, but none of those are urgent. Half of my day disappears there. Most people say they hate email, but many of us check it in bed.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir pasta anlatıyor: “Doğum günündeydim. Çoğum yendi ...” Kim ne kadarını yedi, geriye ne kaldı?',
        olcut: ['{most of me, half of it} gibi en az üç kalıp.', 'Misafirler için {some of them / all of them}.', 'Hüzünlü ya da komik bir son.'], ornek: 'I was beautiful this morning. All of me was chocolate. Then the guests came, and all of them had forks. The uncle ate half of my roof. Some of the children only wanted the candles. By nine o’clock most of me was gone. Two of my cherries escaped under the sofa. None of the guests said goodbye. Now there’s only a little of me left, and the dog is looking at it.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Haberlerde {Most people ...}, filmlerde {All of us}, reklamlarda {one of the best} geçer. Üç örnek bul ya da hatırla. {of} neden var, neden yok?',
        olcut: ['Gerçek örnekler yakaladım.', 'Genel mi, belli grup mu, söyledim.', 'Kendi haber cümlemi kurdum.'], ornek: 'In the news I read: Most people sleep less than eight hours. It’s about people in general, so there’s no “of”. A film poster says: One of the best films of the year. “The” is there, so “of” is there, too. In a series a man says: Some of us have to work! My news: Half of my street has lost its cat. The cat has lost all of us.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: '___ people don’t read the small print.', secenek: ['Most', ['Most of', 'Genel konuşuyorsun: {Most people}.'], ['The most', '{the most} “en çok” demek: {Most people}.']], tr: 'İnsanların çoğu küçük yazıları okumaz.', neden: 'Genel: {most} + isim. {of} belli bir grup ister.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'one', fiil: 'one / ? / my / sister', cumle: '___ is a pilot, and the other two are afraid of flying.', cevap: ['One of my sisters'], tani: { 'one my sister': 'Araya {of} girer, isim çoğul olur: {One of my sisters}.', 'one of my sister': 'Üç kız kardeş var, çoğul: {One of my sisters}.', 'one my sisters': 'Araya {of} girer: {One of my sisters}.' }, tr: 'Kız kardeşlerimin biri pilot, öteki ikisi uçaktan korkuyor.', neden: '{one of} + {my} + **çoğul** isim, fiil tekil: {is}.' },
      { id: 'h3', tur: 'sec', cumle: 'Can I try ___ your soup? It smells amazing.', secenek: ['some of', ['some', '{your} varsa araya {of} girer: {some of your soup}.'], ['any', '{your} varsa {of} gerekir, ricada da {some}: {some of your soup}.']], tr: 'Çorbandan biraz tadabilir miyim? Harika kokuyor.', neden: 'Belli bir çorbanın birazı: {some of your soup}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'most', fiil: 'most / ? / the / time', cumle: 'I’m happy ___, but not before breakfast.', cevap: ['most of the time'], tani: { 'most the time': 'Araya {of} girer: {most of the time}.', 'most of time': '{of} arkasında {the} de gerekir: {most of the time}.', 'the most of the time': '{most} yalın başlar: {most of the time}.', 'most time': 'Kalıp {most of the time}.' }, tr: 'Çoğu zaman mutluyum ama kahvaltıdan önce değil.', neden: '{most of the time}: “çoğu zaman”, sık geçen bir kalıp.' },
      { id: 'h5', tur: 'sec', cumle: 'My phone died, so I lost ___ my photos.', secenek: ['all', ['all the', '{the} ile {my} yan yana durmaz: {all my photos}.'], ['the all', '{all} en başta durur: {all my photos}.']], tr: 'Telefonum bozuldu, bütün fotoğraflarımı kaybettim.', neden: '{all} + {my} arasında {of} düşebilir: {all (of) my photos}.' },
      { id: 'h6', tur: 'diz', tr: 'Çoğumuz bu şehirde doğmadık.', parca: ['Most', 'of us', 'weren’t', 'born', 'in this city.'], sahte: ['we', 'wasn’t'], neden: '“Çoğumuz”: {most of us}, çoğul fiille.' }
    ],

    uret: [
      function () {
        var o = al(GENEL);
        return { tur: 'sec', cumle: '___ ' + o[1] + o[2] + '.', secenek: [o[0], [o[0] + ' of', 'Genel konuşuyorsun, {of} yok: {' + o[0] + ' ' + o[1] + '}.'], ['The ' + o[0].toLowerCase(), 'Bu kelimenin başına {the} gelmez: {' + o[0] + ' ' + o[1] + '}.']], tr: o[3], neden: 'Genel: miktar kelimesi + isim.' };
      },
      function () {
        var o = al(BELLI), y = o[1].replace(' of', '');
        return { tur: 'sec', cumle: o[0] + '___ ' + o[2] + o[3] + '.', secenek: [o[1], [y === 'None' ? 'No' : y, 'Belli bir grup var, {of} gerekir: {' + o[1] + ' ' + o[2] + '}.'], [(/^[A-Z]/.test(y) ? 'The ' : 'the ') + y.toLowerCase(), 'Başa {the} gelmez, araya {of} girer: {' + o[1] + ' ' + o[2] + '}.']], tr: o[4], neden: '{of} + {the, my, these ...}: grubun bir kısmı.' };
      },
      function () {
        var o = R.sec(ZAMIR), bas = !o[0] || /\. $/.test(o[0]), k = bas ? buyuk(o[1]) : o[1], c = k + ' of ' + o[2], t = {};
        t[o[1] + ' ' + o[2]] = 'Zamirden önce {of} gerekir: {' + c + '}.';
        t[o[1] + ' of the ' + o[2]] = 'Zamirle {the} gelmez: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: o[1] + ' / ? / ' + o[2], tani: t, cumle: o[0] + '___' + o[3], cevap: [c], tr: o[4], neden: 'Zamirle {of} şart: {' + o[1] + ' of ' + o[2] + '}.' };
      }
    ]
  });
})();
