/* Ünite 79: tekil ve çoğul (trousers, a pair of; news, maths; police, people; ten kilometres is) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, isim, devam, TR] iki bacaklı, iki gözlü nesneler: a pair of */
  var CIFT = {
    gunluk: [['I need ', 'jeans', '. These are too small', 'Bana kot lazım. Bunlar çok küçük.'], ['She’s bought ', 'pyjamas', ' with ducks on them', 'Üstünde ördekler olan bir pijama almış.'], ['Have you got ', 'scissors', '?', 'Makasın var mı?'], ['He’s wearing ', 'shorts', ' in the snow', 'Karda şort giymiş.']],
    kariyer: [['I’ve ordered ', 'trousers', ' for the interview', 'Görüşme için pantolon sipariş ettim.'], ['The electrician asked for ', 'pliers', '', 'Elektrikçi pense istedi.'], ['You’ll need ', 'glasses', ' to read this contract', 'Bu sözleşmeyi okumak için gözlük lazım.'], ['She looked at the ship through ', 'binoculars', '', 'Gemiye dürbünle baktı.']]
  };
  /* [özne, is/are/was/were doğru, sapma, devam, TR, neden] */
  var FIIL = {
    gunluk: [['The news', 'is', 'are', ' terrible today', 'Bugün haberler berbat.', '{news} sonundaki {s} ile bile tekil'], ['The police', 'are', 'is', ' looking for a stolen goat', 'Polis çalınan bir keçiyi arıyor.', '{police} hep çoğul'], ['These people', 'are', 'is', ' from my village', 'Bu insanlar benim köyümden.', '{people} zaten çoğul'], ['Your trousers', 'are', 'is', ' on the chair', 'Pantolonun sandalyenin üstünde.', '{trousers} iki bacaklı, çoğul'], ['Ten kilometres', 'is', 'are', ' too far to walk', 'On kilometre yürümek için fazla uzak.', 'Tek bir mesafe gibi düşünülür']],
    kariyer: [['Economics', 'is', 'are', ' harder than I thought', 'İktisat sandığımdan zormuş.', '{-ics} ile biten ders adları tekil'], ['The police', 'have', 'has', ' closed the road', 'Polis yolu kapattı.', '{police} hep çoğul'], ['Two hundred euros', 'is', 'are', ' a lot for a pen', 'Bir kalem için iki yüz avro çok.', 'Tek bir tutar gibi düşünülür'], ['The scissors', 'are', 'is', ' in the top drawer', 'Makas üst çekmecede.', '{scissors} iki ağızlı, çoğul'], ['Three years', 'is', 'are', ' a long time in this business', 'Bu işte üç yıl uzun bir süre.', 'Tek bir süre gibi düşünülür']]
  };
  /* [cümle, cevap, kök, tani, TR] düzensiz ya da şaşırtan çoğullar */
  var COGUL = [['There are two ___ in the lift.', 'people', 'person', { persons: 'Gündelik çoğul {people}: {two people}.', peoples: '{people} zaten çoğul: {two people}.', person: 'İki kişi: {people}.' }, 'Asansörde iki kişi var.'], ['I’ve got three ___ and a very loud flat.', 'children', 'child', { childs: 'Çoğulu düzensiz: {children}.', childrens: '{children} zaten çoğul.', child: 'Üç tane: {children}.' }, 'Üç çocuğum ve çok gürültülü bir dairem var.'], ['Two ___ were waiting outside the bank.', 'women', 'woman', { womans: 'Çoğulu düzensiz: {women}.', womens: '{women} zaten çoğul.', woman: 'İki kişi: {women}.' }, 'Bankanın önünde iki kadın bekliyordu.'], ['My ___ hurt. These shoes are too small.', 'feet', 'foot', { foots: 'Çoğulu düzensiz: {feet}.', feets: '{feet} zaten çoğul.', foot: '{shoes} iki tane, fiil de çoğul: {feet}.' }, 'Ayaklarım ağrıyor. Bu ayakkabılar çok küçük.'], ['The baby’s got two ___ now!', 'teeth', 'tooth', { tooths: 'Çoğulu düzensiz: {teeth}.', teeths: '{teeth} zaten çoğul.', tooth: 'İki tane: {teeth}.' }, 'Bebeğin artık iki dişi var!']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 79,
    slogan: 'Bir pantolon, iki bacak, çok hesap',
    kesif: {
      tur: 'sinif',
      giris: 'Bu kelimeler kılık değiştirmiş. Bazısı {-s} ile bitiyor ama tekil, bazısı {-s} almıyor ama çoğul. Hangi fiili isterler?',
      soru: 'is mi, are mı?',
      etiketler: [['is', 'is'], ['are', 'are']],
      maddeler: [
        { f: 'My trousers ___ wet.', tr: 'Bir pantolon ama iki bacak.', k: 'are', cumle: 'My trousers are wet.', ipucu: 'Bacakları say.' },
        { f: 'The news ___ good.', tr: 'Haberler, ama İngilizcede tek bir paket.', k: 'is', cumle: 'The news is good.', ipucu: 'Sondaki harf çoğul eki değil.' },
        { f: 'The police ___ here.', tr: 'Sirenler, mavi ışıklar, birkaç üniforma.', k: 'are', cumle: 'The police are here.', ipucu: 'Bir kişi mi geldi, bir ekip mi?' },
        { f: 'Twenty lira ___ enough.', tr: 'Cebindeki tek kâğıt para.', k: 'is', cumle: 'Twenty lira is enough.', ipucu: 'Yirmi ayrı şey mi, tek bir tutar mı?' },
        { f: 'People ___ strange.', tr: 'Tramvayda herkesi izliyorsun.', k: 'are', cumle: 'People are strange.', ipucu: 'Kaç kişi var?' },
        { f: 'Maths ___ fun.', tr: 'Kuzenin gözleri parlıyor. Tek ders, tek sevgi.', k: 'is', cumle: 'Maths is fun.', ipucu: 'Bir ders adı kaç ders eder?' }
      ],
      sonuc: 'Sondaki {-s} seni aldatmasın. {news, maths} ve **tek bir tutar ya da mesafe** {is} ister. {trousers, police, people} ise {are}.'
    },
    ogren: {
      sezdir: 'Mağazadasın. “Bir pantolon istiyorum.” Bir tane, tek parça, tek askı. İngiliz satıcı pantolona bakınca **iki bacak** görüyor: {These trousers are nice.} Makasta iki ağız, gözlükte iki cam, dürbünde iki göz. Türkçe bütünü sayar, İngilizce çiftin iki yanını.',
      mantik: [
        'İki parçalı nesneler çoğuldur: {trousers, jeans, shorts, pyjamas, glasses, scissors}. {a trouser} olmaz. Saymak istersen {a pair of}: {a pair of jeans, two pairs of glasses}. {-s} ile bitip tekil olanlar da var: {news, maths, economics, physics}. {means, series, species} iki türlü olabilir: {a TV series, two TV series}.',
        '{police} hep çoğul: {The police are ...} {person} kelimesinin çoğulu {people}. {team, family, government, staff} iki türlü duyulur: {My family is / are ...} Para, süre, mesafe tek bir miktarsa fiil tekil: {Ten euros is enough. Three years is a long time.}'
      ],
      kurulum: [
        ['Çift nesne', 'My glasses are dirty.', 'çoğul fiil'],
        ['Saymak için', 'I bought a pair of jeans.', 'a pair of + çift nesne'],
        ['-s ama tekil', 'The news is bad. Maths is easy.', 'tekil fiil'],
        ['Hep çoğul', 'The police have arrived.', 'police, people + çoğul fiil'],
        ['Tek bir miktar', 'Fifty lira isn’t much.', 'para, süre, mesafe + is']
      ],
      kullanim: [
        { ad: 'Giysi ve alet', ac: 'Zamir de çoğul: {them, these, those}.', gunluk: [['Where are my glasses?', 'Gözlüğüm nerede?'], ['Those jeans look great. Try them on!', 'O kot çok güzel. Dene!']], kariyer: [['These scissors don’t cut anything.', 'Bu makas hiçbir şey kesmiyor.']] },
        { ad: 'a pair of', ac: 'Tek bir tane ya da sayı söylerken.', gunluk: [['I sleep in an old pair of shorts.', 'Eski bir şortla uyurum.']], kariyer: [['We need two pairs of strong gloves.', 'Bize iki çift sağlam eldiven lazım.']] },
        { ad: 'Haber ve dersler', ac: '{-s} var, çoğulluk yok.', gunluk: [['What time is the news on?', 'Haberler kaçta?']], kariyer: [['Physics was my favourite subject.', 'Fizik en sevdiğim dersti.']] },
        { ad: 'police ve people', ac: 'Görünüşte tekil, fiilde çoğul.', gunluk: [['Most people have lunch at one.', 'İnsanların çoğu birde yemek yer.']], kariyer: [['The police have spoken to all the staff.', 'Polis bütün personelle konuştu.']] },
        { ad: 'Tutar, süre, mesafe', ac: 'Paket gibi: tek fiyat, tek yol.', gunluk: [['Six hours isn’t enough sleep.', 'Altı saat uyku yetmez.']], kariyer: [['Forty lira a day was a lot of money then.', 'Günde kırk lira o zaman çok paraydı.']] }
      ],
      yazim: [
        ['clothes', 'Tek hece gibi okunur: “klouz”. Hep çoğul: My clothes are wet.'],
        ['people', 'Ortadaki o okunmaz: “piipıl”.']
      ],
      tuzaklar: [
        { yanlis: 'I bought a trouser.', dogru: 'I bought a pair of trousers.', neden: '“Bir pantolon” Türkçede tek parça. İngilizcede iki bacak: {trousers}. Tek tane için {a pair of}.' },
        { yanlis: 'The police is coming.', dogru: 'The police are coming.', neden: '“Polis geliyor”da “polis” tekil. {police} bütün ekibi anlatır. Tek kişi {a police officer}.' },
        { yanlis: 'Your glasses is on your head.', dogru: 'Your glasses are on your head.', neden: '“Gözlüğün” tekil durur ama camlar iki. Fiil {are}, zamir {they}.' },
        { yanlis: 'There were ten persons at the party.', dogru: 'There were ten people at the party.', neden: 'Sözlükte {persons} var ama tabelaların, resmî yazıların dili. Konuşurken {people}.' },
        { yanlis: 'Ten kilometres are a long way.', dogru: 'Ten kilometres is a long way.', neden: 'Kilometreleri tek tek saymıyorsun, bir yoldan söz ediyorsun: {is}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Where are my glasses?', durum: 'Dedenin gözlüğü başının üstünde, elleri cebinde. Ne soruyor?', secenekTr: true,
        secenek: ['Gözlüğüm nerede?', ['Bardağım nerede?', '{my glass} tekil olurdu. {are} + {glasses} ve başındaki gözlük: gözlük arıyor.'], ['Gözlüğüm güzel mi?', '{Where} yer soruyor, güzelliği değil.']],
        tr: 'Gözlüğüm nerede?', neden: 'Tek gözlük bile {glasses} ve {are}: iki camı var.', ipucu: ['Dedenin başının üstünde ne var?', '{Where are ...?} yeri sorar.'] },
      { id: 'n2', tur: 'sec', durum: 'Sirenler sustu, sokak mavi ışıkla dolu. Komşun perdeden bakıyor.', cumle: 'Look! The police ___ outside!',
        secenek: ['are', ['is', '{police} bütün ekibi anlatır, hep çoğul: {are}.'], ['has', 'Bir yerde bulunmak {be} ister: {are outside}.']],
        tr: 'Bak! Dışarıda polis var!', neden: '{police} sonunda {-s} yok, bu yüzden tekil sanılır. İngilizcede bütün ekibi anlatır ve çoğul fiil alır.', ipucu: ['Kaç polis geldi sence?', 'Türkçedeki “polis” tekil. {police} ise bir ekip.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'jeans', fiil: 'pair / jeans', durum: 'Kotunun dizi yırtılmış, ama moda olduğu için değil. Mağazadasın.', cumle: 'I need a new ___.', cevap: ['pair of jeans'],
        tani: { jeans: '{a} tekil ister, {jeans} çoğul. Araya {pair of} girer: {a new pair of jeans}.', jean: 'Kot hep çoğul: {a new pair of jeans}.', 'pair jeans': 'Araya {of} girer: {pair of jeans}.', 'pair of jean': 'İki bacak: {jeans}.', 'pairs of jeans': '{a} var, tek bir tane: {pair of jeans}.' },
        tr: 'Bana yeni bir kot lazım.', neden: 'Tek bir kotu saymak için {a pair of jeans}.', ipucu: ['{a} var ama {jeans} çoğul. Araya ne girer?', '“Bir çift ...” diye düşün.'] },
      { id: 'n4', tur: 'diz', durum: 'Pencereden siyah bulutlara bakan annen seni durdurdu, sonra çamaşır ipini gösterdi.', tr: 'Pantolonun hâlâ ıslak.', parca: ['Your trousers', 'are', 'still', 'wet.'], sahte: ['is', 'Your trouser'],
        neden: 'Türkçede “pantolonun” tek parça, İngilizcede iki paça sayılır. {trousers} çoğul, fiili de {are}.', ipucu: ['Pantolonun kaç bacağı var?', '{still} fiilden sonra gelir.'] },
      { id: 'n5', tur: 'sec', durum: 'Deniz ders programını masaya bıraktı, bir ders kırmızıyla çizilmiş.', cumle: 'Physics ___ my favourite subject. I love it!',
        secenek: ['is', ['are', 'Tek bir ders adı: {Physics is}. Sondaki {s} çoğul değil.'], ['be', 'Fiil özneye göre çekilir: {Physics is}.']],
        tr: 'Fizik en sevdiğim ders. Bayılıyorum!', neden: '{-ics} ile biten ders adları tekil: {physics, maths, economics}.', ipucu: ['Kaç ders bu?', 'Arkadan gelen zamire bak: {it}.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'person', fiil: 'person', durum: 'Asansörün içi balık istifi. Sam dışarıda kaldı, sayıyor.', cumle: 'There are fourteen ___ in that lift! I’ll walk.', cevap: ['people'],
        tani: { persons: 'Tabelada yazabilir ama konuşurken {people}: {fourteen people}.', person: 'On dört kişi: {people}.', peoples: '{people} zaten çoğul: {fourteen people}.' },
        tr: 'O asansörde on dört kişi var! Ben yürürüm.', neden: '{person} kelimesinin gündelik çoğulu {people}.', ipucu: ['“Kişi” kelimesinin çoğulu bambaşka bir kelime.', '{-s} almadan çoğul olan kelime.'] },
      { id: 'n7', tur: 'sec', durum: 'Taksici durağa kadar yürümeni önerdi. Haritada 9 km yazıyor.', cumle: 'Nine kilometres ___ too far! I’ve got a suitcase!',
        secenek: ['is', ['are', 'Tek bir yoldan söz ediyorsun: {Nine kilometres is}.'], ['has', 'Uzaklık {be} ile söylenir: {is too far}.']],
        tr: 'Dokuz kilometre fazla uzak! Bavulum var!', neden: 'Mesafe, süre, para tek bir paket gibi {is} alır.', ipucu: ['Dokuz ayrı şey mi, tek bir yol mu?', 'Bir miktarı “bu” diye gösterebilir misin?'] },
      { id: 'n8', tur: 'diz', durum: 'Mina paketi açmaya çalışıyor, dişlerini kullanmak üzere.', tr: 'Dur! Makas çekmecede.', parca: ['Stop!', 'The scissors', 'are', 'in the drawer.'], sahte: ['The scissor', 'is'],
        neden: 'Makas iki ağızlı: {scissors}, çoğul fiil.', ipucu: ['Makasın kaç ağzı var?', '{glasses} hangi fiille geliyorduysa bu da öyle.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be', durum: 'Televizyonun sesi kısık. Babanın yüzü birden aydınlandı.', diyalog: [['Sen', 'What is it? Good or bad?'], ['Baban', 'The news ___ great! They’re opening a hospital in our town!']], cevap: ['is'],
        tani: { are: '{news} tekildir, sondaki {s} kelimenin kendi harfi: {is}.', were: 'Şu an izliyor, üstelik {news} tekil: {is}.', was: 'Şu anda dinliyor: {is}.' },
        tr: 'Haber harika! Kasabamıza hastane açıyorlar!', neden: '“Haberler” Türkçede çoğul, {news} İngilizcede tekil.', ipucu: ['{news} bir paket gibi: tek parça.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş lokantada garsona sesleniyor.', diyalog: [['Ali', 'My glass is dirty.'], ['Nora', 'My glasses are dirty.']],
        secenek: ['Ali’nin bardağı, Nora’nın gözlüğü kirli.', ['Nora’nın bardağı, Ali’nin gözlüğü kirli.', 'Tekil {glass} bardak. Bunu söyleyen Ali.'], ['İkisinin de gözlüğü kirli.', 'Ali {glass is} dedi: tek bir bardak.']],
        tr: 'Ali: Bardağım kirli. Nora: Gözlüğüm kirli.', neden: '{glass} bardak ya da cam, {glasses} gözlük ya da bardaklar. Fiil ipucu verir.', ipucu: ['{is} mi, {are} mı? Hangisi tek bir eşya?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: 'have / arrive', durum: 'Komşunun evine hırsız girmiş, sen telefondasın.', diyalog: [['Ece', 'Is anybody helping her?'], ['Sen', 'Yes, the police ___. They’re talking to her now.']], cevap: ['have arrived', 'have just arrived', 'arrived', 'have already arrived'],
        tani: { 'has arrived': '{police} çoğul: {have arrived}.', 'has just arrived': '{police} çoğul: {have just arrived}.', 'is arriving': 'Şimdiden konuşuyorlar, varış bitti: {have arrived}.', 'have arrive': 'Üçüncü biçim: {arrived}.' },
        tr: 'Evet, polis geldi. Şu an onunla konuşuyorlar.', neden: '{police} çoğul özne: {have}. Arkasından gelen zamir de {They}.', ipucu: ['Arkadan gelen {They} sana fiili fısıldıyor.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora bavul hazırlıyor, bir haftalığına dağa gidecek. Ona ne koyması gerektiğini, neyin kirli, neyin nerede olduğunu söyle.', diyalog: [['Nora', 'What should I pack? And where’s everything?'], ['Sen', '...']],
        olcut: ['En az üç çift nesne: {trousers, jeans, glasses, scissors, pyjamas}.', 'Bir {a pair of} ya da {two pairs of}.', 'Fiiller çoğul: {are, were, have}.'], ornek: 'Take two pairs of warm trousers and your good boots. Your jeans are still wet, so leave them here. Where are your sunglasses? They’re on the fridge again! You’ll need a pair of gloves, too. The scissors are in the kitchen, but don’t put them in your hand luggage. The airport police aren’t fans of scissors.' },
      { id: 'o5', tur: 'sec', durum: 'Pazarlık kızıştı. Satıcı eski bir lambayı havaya kaldırdı.', diyalog: [['Satıcı', 'Only eight hundred lira!'], ['Sam', 'Eight hundred lira ___ a lot for a lamp with no plug.']],
        secenek: ['is', ['are', 'Tek bir fiyat: {Eight hundred lira is}.'], ['have', 'Fiyatın çok olduğunu {be} ile söylersin: {is a lot}.']],
        tr: 'Fişi olmayan bir lamba için sekiz yüz lira çok.', neden: 'Sekiz yüz tane lira saymıyorsun, tek bir fiyattan söz ediyorsun. Tutar tek paket sayılır: {is}.', ipucu: ['Liraları tek tek mi sayıyor, fiyattan mı söz ediyor?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'they', fiil: 'zamir', durum: 'Mağazada denemedesin. Ayna kocaman, pantolon daha da kocaman.', diyalog: [['Satıcı', 'How are the trousers?'], ['Sen', 'I like the colour, but ___ too big. I look like a tent.']], cevap: ['they’re'],
        tani: { 'it is': '{trousers} çoğul, zamiri de {they}: {they’re}.', they: 'Fiil de gerekir: {they’re}.', are: 'Özne de gerekir: {they’re}.', 'they is': '{they} ile {are}: {they’re}.', 'these are': 'Olur, ama az önce sözü geçti: {they’re}.' },
        tr: 'Rengini beğendim ama çok büyük. Çadır gibi duruyorum.', neden: 'Çoğul isim, çoğul zamir: {trousers} → {they}.', ipucu: ['Satıcı {are} dedi. Pantolonun zamiri ne olur? İki kelime.'] },
      { id: 'o7', tur: 'diz', durum: 'Kerem kahvesini karıştırıyor, gözleri yarı kapalı.', tr: 'Dört saat uyku bana yetmiyor.', parca: ['Four hours', 'of sleep', 'isn’t', 'enough', 'for me.'], sahte: ['aren’t', 'hour'],
        neden: 'Süre tek bir miktar: {Four hours isn’t enough}.', ipucu: ['Saatleri tek tek mi sayıyor, bir süreden mi söz ediyor?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Evindeki eşyalar isyan etti: pantolonlar, makas, gözlük, haberler ... Polise gidip şikâyetçi oluyorlar. Kim ne diyor, polis ne yapıyor?',
        olcut: ['En az üç çift nesne, çoğul fiil ve {they} ile.', '{The police} çoğul fiille.', 'Bir tekil {-s}: {news} ya da {maths}.'], ornek: 'It was a quiet night, but the police were busy. First, a pair of jeans walked in. “We’re tired,” they said. “He wears us every day.” Then the scissors arrived. They were very angry because someone had cut pizza with them. The glasses didn’t say much. They were on the wrong nose. The police have written everything down. Tomorrow the news is going to be very strange. The pyjamas are the only happy ones, because they sleep all day.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Dolabını boşaltıyorsun ve giysilerini internette satacaksın. İlanı yaz: neler var, ne durumdalar, kaç para?', kariyer: 'İş yerine alet ve iş giysisi siparişi vereceksin. E-postayı yaz: neler lazım, kaç çift, bütçe yeterli mi?',
        olcut: ['{a pair of} ve {pairs of} doğru.', 'Çift nesneler {they / them / these} ile.', 'Bir tutar tekil fiille: {200 lira is ...}.'], ornek: 'I’m selling a pair of black jeans. They’re almost new, because they’ve never fitted me. There are also two pairs of shorts. These shorts have seen the sea only once. My sunglasses are a bit old, but they make everybody look famous. Two hundred lira is my price for everything. Fifty lira isn’t enough, so please don’t ask!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Haber spikerisin. Bugünün haberi: şehirdeki bütün pantolonlar bir gecede kayboldu. Polis, halk ve bir tanık ne diyor?',
        olcut: ['{The news is ...} ile başlıyor.', '{The police} ve {people} çoğul fiille.', '{trousers} çoğul fiil ve {they} ile.'], ornek: 'Good evening. The news is short tonight, and so are our legs. All the trousers in the city have disappeared. The police are looking for them, but the police are in pyjamas, too. People are going to work in curtains. One man says his trousers left at midnight. “They just walked out,” he told us. Ten hours is a long time without trousers. Good night, and please check your wardrobes.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Asansörde {8 persons}, haberlerde {Police are ...}, etiketlerde {1 pair} yazar. Üç örnek bul ya da hatırla. Türkçesi tekil mi, çoğul mu?',
        olcut: ['Gerçek örnekler yakaladım.', 'Türkçesiyle farkını gösterdim.', 'Kendi haber başlığımı yazdım.'], ornek: 'In the lift I saw: 8 persons. That’s sign language for “people”. In the news I read: Police are looking for a white van. In Turkish “polis” is singular. On a packet of socks it says: 3 pairs. My headline: Police are asking for help, because their glasses are lost.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I can’t find my pyjamas. Have you seen ___?', secenek: ['them', ['it', '{pyjamas} çoğul, zamiri {them}.'], ['they', 'Fiilden sonra nesne biçimi gelir: {seen them}.']], tr: 'Pijamamı bulamıyorum. Gördün mü?', neden: 'Tek pijama bile çoğuldur: {them}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'pair', fiil: 'three / pair', cumle: 'She owns ___ of glasses and can’t find any of them.', cevap: ['three pairs'], tani: { 'three pair': 'Üç tane: {three pairs}.', three: 'Gözlüğü {pair} ile sayarsın: {three pairs}.', 'three the pairs': '{the} gerekmez: {three pairs}.' }, tr: 'Üç gözlüğü var, hiçbirini bulamıyor.', neden: 'Birden çok gözlük: {three pairs of glasses}.' },
      { id: 'h3', tur: 'sec', cumle: 'Fifteen minutes ___ enough. We’ll miss the ferry!', secenek: ['isn’t', ['aren’t', 'Tek bir süre: {Fifteen minutes isn’t}.'], ['doesn’t', '{enough} yanında {be} gelir: {isn’t enough}.']], tr: 'On beş dakika yetmez. Vapuru kaçıracağız!', neden: 'Süre tek bir miktar gibi tekil fiil alır.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be', cumle: 'Most people ___ nice to you if you’re nice to them.', cevap: ['are'], tani: { is: '{people} çoğul: {are}.', be: '{people} çoğul özne: {are}.', was: '{people} çoğul: {are}.' }, tr: 'Sen iyi davranırsan insanların çoğu da sana iyi davranır.', neden: '{people} {-s} almasa da çoğul özne.' },
      { id: 'h5', tur: 'sec', cumle: 'Two police ___ were eating ice cream in the park.', secenek: ['officers', ['officer', 'İki kişi: {two police officers}.'], ['person', 'Hem tekil hem alışılmış söyleyiş değil: {two police officers}.']], tr: 'Parkta iki polis dondurma yiyordu.', neden: 'Polisleri tek tek sayarken {police officer(s)}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu kot bana çok dar.', parca: ['These jeans', 'are', 'too tight', 'for me.'], sahte: ['This jean', 'is'], neden: '{jeans} çoğul: {these} ve {are}.' }
    ],

    uret: [
      function () {
        var o = al(CIFT), c = 'a pair of ' + o[1], y = o[1] === 'glasses' ? 'glass' : o[1].replace(/s$/, '');
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: [c, ['a ' + y, 'İki parçalı nesne hep çoğul: {' + c + '}.'], ['a pair ' + o[1], 'Araya {of} girer: {' + c + '}.']], tr: o[3], neden: 'İki parçalı nesneyi {a pair of} ile sayarsın.' };
      },
      function () {
        var o = al(FIIL), t = {};
        t[o[2]] = o[5] + ': {' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: /^ha/.test(o[1]) ? 'have' : 'be', fiil: (/^ha/.test(o[1]) ? 'have' : 'be') + ' (şimdi)', tani: t, cumle: o[0] + ' ___' + o[3] + '.', cevap: [o[1]], tr: o[4], neden: o[5] + ': {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec(COGUL);
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: o[2], tani: o[3], cumle: o[0], cevap: [o[1]], tr: o[4], neden: 'Çoğulu {-s} ile değil, kendi biçimiyle: {' + o[2] + ', ' + o[1] + '}.' };
      }
    ]
  });
})();
