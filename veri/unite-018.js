/* Ünite 18: used to */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  function kur() { var k = R.sec(O.kisiler), e; do { e = O.eylem(); } while (/^(test|study)$/.test(e.f)); return { k: k, e: e, ing: T.dil.ing(e.f), was: k.be === 'are' ? 'were' : 'was' }; }
  function kisi(x) { return x.k.k ? '' : (x.k.trK || x.k.tr) + ' '; }
  function ozne(x) { return /^(My|We)\b/.test(x.k.en) ? x.k.en.charAt(0).toLowerCase() + x.k.en.slice(1) : x.k.en; }

  T.unite({
    no: 18,
    slogan: 'Eskiden öyleydi, artık değil',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı bina, aynı insan, aynı alışkanlık. Zamanı değiştir ve fiilin önündeki parçaya bak.',
      gruplar: [['Neye bakıyoruz?', ['Bina', 'Kerem’in saçı', 'Kahve']], ['Zaman', ['Eskiden', 'Şimdi']]],
      kur: function (s) {
        return [
          [{ parca: ['This building ', ['used to be', 'p-s'], ' a school.'], tr: 'Bu bina eskiden okuldu.' }, { parca: ['This building ', ['is', 'p-be'], ' a hotel.'], tr: 'Bu bina bir otel.' }],
          [{ parca: ['Kerem ', ['used to have', 'p-s'], ' long hair.'], tr: 'Kerem’in saçı eskiden uzundu.' }, { parca: ['Kerem ', ['has', 'p-be'], ' short hair.'], tr: 'Kerem’in saçı kısa.' }],
          [{ parca: ['I ', ['used to drink', 'p-s'], ' five coffees a day.'], tr: 'Eskiden günde beş kahve içerdim.' }, { parca: ['I ', ['drink', 'p-be'], ' tea.'], tr: 'Çay içiyorum.' }]
        ][s[0]][s[1]];
      },
      sonuc: '{used to} hem eski **durumu** ({used to be, used to have}) hem eski **alışkanlığı** ({used to drink}) anlattı ve her seferinde “artık değil” dedi. Bugün için ise sıradan present yetti.'
    },
    ogren: {
      sezdir: 'Mahalleni gezdiriyorsun: “Burası eskiden sinemaydı.” {This used to be a cinema.} Bir bilgi daha verdin, söylemeden: artık değil. {used to} bu iki bilgiyi tek pakette taşır.',
      mantik: [
        '{used to} + yalın fiil: eskiden düzenli olarak yapılan ya da eskiden doğru olan, ama **artık öyle olmayan** şey. Türkçedeki “eskiden ...-erdi” ile iyi örtüşür.',
        'Yalnızca geçmiş için vardır. Bugünkü alışkanlık için {I use to go} denmez, {I usually go} denir. Soruda ve olumsuzda geçmişi {did} taşır, {used} yalın hâline döner: {Did you use to ... ?}'
      ],
      kurulum: [
        ['Olumlu', 'I used to smoke. / She used to live here.', 'Bütün kişilerde aynı'],
        ['Olumsuz', 'I didn’t use to like fish.', 'didn’t + use to'],
        ['Soru', 'Did you use to live here?', 'did + özne + use to']
      ],
      kullanim: [
        { ad: 'Eski alışkanlık', ac: 'Düzenli yapılırdı, bırakıldı.', gunluk: [['We used to swim in this river.', 'Bu nehirde yüzerdik.'], ['I used to bite my nails.', 'Eskiden tırnaklarımı yerdim.']], kariyer: [['We used to send everything by post.', 'Eskiden her şeyi postayla gönderirdik.']] },
        { ad: 'Eski durum', ac: '{be, have, live, know, like} gibi fiillerle de olur.', gunluk: [['There used to be a big tree here.', 'Eskiden burada büyük bir ağaç vardı.'], ['I used to like loud music.', 'Eskiden gürültülü müzik severdim.']], kariyer: [['Mina used to be a nurse. Now she runs a cafe.', 'Mina eskiden hemşireydi. Şimdi kafe işletiyor.']] },
        { ad: 'Kaç kez, ne kadar? Past simple', ac: 'Sayı ya da belli bir süre söylüyorsan {used to} kullanılmaz.', gunluk: [['We went to Bodrum three times.', 'Bodrum’a üç kez gittik.'], ['I lived in Van for two years.', 'Van’da iki yıl yaşadım.']], kariyer: [['She worked there for ten years.', 'Orada on yıl çalıştı.']] },
        { ad: 'used to ile was -ing', ac: '{used to}: eski bir düzen. {was -ing}: tek bir anda süren iş.', gunluk: [['I used to watch a lot of TV.', 'Eskiden çok televizyon izlerdim.'], ['I was watching TV when you called.', 'Sen aradığında televizyon izliyordum.']], kariyer: [['He used to travel a lot for work.', 'Eskiden iş için çok gezerdi.']] },
        { ad: 'Karıştırma: be used to -ing', ac: 'Bambaşka bir yapı: “-e alışkın olmak”. Ünite 61’de açacağız.', gunluk: [['I used to live alone.', 'Eskiden yalnız yaşardım. (Artık değil.)'], ['I’m used to living alone.', 'Yalnız yaşamaya alışkınım. (Hâlâ öyle.)']], kariyer: [['She’s used to working at night.', 'Gece çalışmaya alışkın.']] }
      ],
      yazim: [
        ['used to / didn’t use to', 'Kulağa neredeyse aynı gelir. Yazarken did varsa sondaki -d düşer.']
      ],
      tuzaklar: [
        { yanlis: 'I use to play football when I was a child.', dogru: 'I used to play football when I was a child.', neden: 'Söylerken {-d} duyulmaz, bu yüzden yazıda düşer. Olumlu cümlede hep {used to}.' },
        { yanlis: 'I am used to play football.', dogru: 'I used to play football.', neden: '{am} girince cümle “alışkınım” anlamına kayar ve {playing} ister. Eski alışkanlık için {am} yok.' },
        { yanlis: 'I used to going there every summer.', dogru: 'I used to go there every summer.', neden: '{used to} yanında fiil yalın kalır.' },
        { yanlis: 'I used to live there for three years.', dogru: 'I lived there for three years.', neden: '“Üç yıl” kapanmış, ölçülmüş bir dönem. Süre ya da sayı varsa past simple yeter.' },
        { yanlis: 'Do you use to live here?', dogru: 'Did you use to live here?', neden: '{used to} yalnızca geçmişte yaşar. Sorusunu da {did} kurar.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Nora used to be a teacher.', durum: 'Nora’yla yeni tanışacaksın, arkadaşın bunu söylüyor. Ne öğrendin?', secenekTr: true,
        secenek: ['Eskiden öğretmenmiş, şimdi başka bir iş yapıyor.', ['Şu anda öğretmen.', 'O zaman {Nora is a teacher} denirdi. {used to} “artık değil” der.'], ['Öğretmen olmaya alışkın.', 'O zaman {is used to being} denirdi. Burada {is} yok.']],
        tr: 'Nora eskiden öğretmendi.', neden: '{used to be}: eskiden doğruydu, artık değil.', ipucu: ['{used to} yanında gizli bir bilgi var: bugün?', 'Eski durum, artık geçerli değil.'] },
      { id: 'n2', tur: 'diz', durum: 'Misafirine mahalleyi gezdiriyorsun. Önünüzde bir otopark var.', tr: 'Eskiden burada bir pazar vardı.', parca: ['There', 'used to', 'be', 'a market', 'here.'], sahte: ['was'],
        neden: '“Eskiden vardı, artık yok” iki bilgiyi birden taşır. Bir şeyin varlığı için kalıp {There used to be}.', ipucu: ['“Vardı” cümlesi {There} ile başlar.', '{used to} yanında yalın fiil: {be}.'] },
      { id: 'n3', tur: 'sec', durum: 'Kahveyi bırakıp çaya geçtin.', cumle: 'I ___ a lot of coffee, but now I prefer tea.',
        secenek: ['used to drink', ['use to drink', 'Olumlu cümlede sonundaki {-d} yazılır: {used to}.'], ['used to drinking', '{used to} yanında fiil yalın kalır: {drink}.']],
        tr: 'Eskiden çok kahve içerdim ama artık çayı tercih ediyorum.', neden: 'Eski alışkanlık + {but now}: {used to drink}.', ipucu: ['{but now} bir değişimi haber veriyor.', '{used to} + yalın fiil.'] },
      { id: 'n4', tur: 'yaz', zaman: 'usedTo', kok: 'live', fiil: 'used to / live', durum: 'Mina taşındı. Artık Ankara’da değil.', cumle: 'Mina ___ in Ankara. Now she lives in Muğla.', cevap: ['used to live'],
        tr: 'Mina eskiden Ankara’da yaşardı. Şimdi Muğla’da yaşıyor.', neden: 'Eski durum, artık geçerli değil: {used to live}.', ipucu: ['{used} + {to} + yalın fiil.', '{she} için bile {-s} yok.'] },
      { id: 'n5', tur: 'sec', durum: 'Çocukken sebzeye elini sürmezdin. Şimdi seviyorsun.', cumle: 'I ___ vegetables when I was a child.',
        secenek: ['didn’t use to like', ['don’t use to like', 'Bu yapı yalnızca geçmişte vardır. {don’t} yerine {didn’t} gelir.'], ['didn’t use like', '{use} yanında {to} gerekir: {use to like}.']],
        tr: 'Çocukken sebze sevmezdim.', neden: 'Olumsuzda geçmişi {didn’t} taşır: {didn’t use to}.', ipucu: ['Olumsuzu hangi yardımcı fiil kurar?', '{didn’t} + {use to} + yalın fiil.'] },
      { id: 'n6', tur: 'diz', durum: 'Tanıdık bir yüz. Eski iş yerinizden olabilir.', tr: 'Eskiden burada mı çalışırdın?', parca: ['Did', 'you', 'use to', 'work', 'here?'], sahte: ['working'],
        neden: 'Soruda geçmişi {Did} taşır, {used} yalın hâline döner: {use to}.', ipucu: ['Soruyu {Did} açar.', '{use to} yanında yalın fiil.'] },
      { id: 'n7', tur: 'yaz', zaman: 'usedTo', kok: 'have', fiil: 'used to / have', durum: 'Eski bir fotoğrafta Kerem’in saçları omuzlarında.', cumle: 'Kerem ___ long hair. Look at this photo!', cevap: ['used to have'],
        tr: 'Kerem’in eskiden uzun saçları vardı. Şu fotoğrafa bak!', neden: 'Fotoğraftaki saç bugün yok. Eskiden olup artık olmayan görünüş {used to have} ile söylenir.', ipucu: ['“Vardı” burada sahip olmak: {have}.', '{used to} yanında {has} değil yalın biçim.'] },
      { id: 'n8', tur: 'sec', durum: 'Dün akşam zil çaldığında ne yapıyordun?', cumle: 'I ___ TV when the doorbell rang.',
        secenek: ['was watching', ['used to watch', '{used to} eski bir düzeni anlatır. Burada tek bir an var: zil çaldı.'], ['use to watch', 'Bu biçim tek başına kullanılmaz; ayrıca burada tek bir anda süren iş var.']],
        tr: 'Zil çaldığında televizyon izliyordum.', neden: 'Zil çaldığı an dizi sürüyordu. Tek bir anda süren iş {was} + {-ing} ister; {used to} eski bir düzeni anlatır.', ipucu: ['Eski bir alışkanlık mı, dün akşamki bir an mı?', '{when the doorbell rang}: araya giren olay.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'usedTo', kok: 'go', fiil: 'used to / go', durum: 'Eskiden her gün yüzmeye giderdin, artık vaktin yok.', diyalog: [['Nora', 'Do you go swimming much?'], ['Sen', 'Not now, but I ___ every day.']], cevap: ['used to go'],
        tr: 'Şu an değil ama eskiden her gün giderdim.', neden: '{Not now} bugünü, {used to go} eskiyi söylüyor.', ipucu: ['{Not now, but} dedin. Eski düzeni söyle.'] },
      { id: 'o2', tur: 'yaz', zaman: 'usedTo', kok: 'get', fiil: 'did / you / use to / get', durum: 'Sam çiftlikte büyümüş. Erken kalkıp kalkmadıklarını sor.', diyalog: [['Sam', 'I grew up on a farm.'], ['Sen', 'Really? ___ up very early?'], ['Sam', 'Yes, at five every day!']], cevap: ['Did you use to get'],
        tr: 'Gerçekten mi? Çok erken mi kalkardın?', neden: 'Eski bir düzeni soruyorsun. Geçmişi {did} üstlendiği için {used} sonundaki {-d} düşer: {use to}.', ipucu: ['{Did} varsa {used} nasıl yazılır?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Ece on yıldır tek başına yaşıyor ve bundan memnun. Hangisi onu anlatıyor?', diyalog: [['Kerem', 'Ece used to live alone.'], ['Mina', 'Ece is used to living alone.']],
        secenek: ['Mina’nın cümlesi: yalnız yaşamaya alışkın.', ['Kerem’in cümlesi: uzun süredir yalnız yaşıyor.', 'Kerem’in cümlesi “eskiden yalnız yaşardı, artık yaşamıyor” der. Ece hâlâ yalnız yaşıyor.'], ['İkisi aynı anlama gelir.', 'Biri bitmiş bir dönemi, öteki bugünkü alışkanlığı anlatır. Yapıları da farklı: {used to live}, {is used to living}.']],
        tr: 'Ece yalnız yaşamaya alışkın.', neden: '{used to} + yalın fiil: eskiden. {be used to} + {-ing}: alışkın olmak.', ipucu: ['Birinde {is} ve {-ing} var. Bu neyi değiştiriyor?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora’nın cümlesini kendi hayatınla sürdür: eskiden neyi severdin, neyi sevmezdin, bugün nasıl?', diyalog: [['Nora', 'I used to hate olives. Now I eat them every day!'], ['Sen', '...']],
        olcut: ['{used to} yanında fiil yalın.', 'Bir {didn’t use to} cümlem var.', 'Bugünü present simple ile söyledim.'], ornek: 'I used to love sweet drinks, but now I only drink water. I didn’t use to like cooking. Now I cook every weekend. What did you use to eat as a child?' },
      { id: 'o5', tur: 'sec', durum: 'Öğrencilik yıllarında Paris’e tam üç kez gitmiştin.', diyalog: [['Nora', 'Do you know Paris?'], ['Sen', 'A little. I ___ there three times when I was a student.']],
        secenek: ['went', ['used to go', 'Sayı söyledin: üç kez. Belli bir sayı varsa {used to} değil past simple gelir.'], ['use to go', 'Olumlu cümlede {use to} diye bir biçim yok; ayrıca sayı past simple ister.']],
        tr: 'Biraz. Öğrenciyken oraya üç kez gittim.', neden: '{three times}: sayılmış, kapanmış olaylar. {went}.', ipucu: ['{three times} eski bir düzen mi, sayılmış olaylar mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'usedTo', kok: 'like', fiil: 'did / not / use to / like', durum: 'Ece acıyı ne kadar sevdiğine şaşırıyor. Eskiden sevmezdin.', diyalog: [['Ece', 'You really love spicy food!'], ['Sen', 'Yes, but I ___ it.']], cevap: ['didn’t use to like', 'did not use to like', 'used not to like', 'never used to like'],
        tani: { 'did not like': 'Geçmişi doğru söyledin. “Eskiden böyleydi, artık değil” anlamını {didn’t use to like} taşır.' },
        tr: 'Evet ama eskiden sevmezdim.', neden: 'Eski durumun olumsuzu: {didn’t use to like}.', ipucu: ['{didn’t} geçmişi taşıyor. {used} mı, {use} mı?'] },
      { id: 'o7', tur: 'diz', durum: 'Kitaplığına bakan arkadaşına anlatıyorsun.', tr: 'Eskiden çok okurdum ama artık vaktim yok.', parca: ['I used to', 'read', 'a lot,', 'but', 'now', 'I don’t', 'have time.'], sahte: ['reading'],
        neden: 'Eski düzen {used to read}, bugün {don’t have}.', ipucu: ['{used to} yanında {read} mi, {reading} mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'On yıl önceki hâlinle bugünkü hâlini karşılaştır: üç şey değişti. Her biri için önce eskiyi, sonra bugünü söyle.',
        olcut: ['Üç {used to} cümlem var; en az biri durum fiiliyle ({be, have, like}).', 'Bugünü present simple ile söyledim.', 'Sayı ya da süre verdiğim yerde past simple kullandım.'], ornek: 'I used to be very shy. Now I talk to everyone. I used to have a small car. I ride a bike now. I used to work at night. Now I start at eight.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yaşadığın mahalleyi ya da köyü eski hâliyle anlat: neler vardı, insanlar ne yapardı, bugün ne var?', kariyer: 'Mesleğin ya da iş yerin eskiden nasıldı? Hangi araçlar kullanılırdı, işler nasıl yürürdü, bugün ne değişti?',
        olcut: ['{There used to be} kullandım.', 'Bir {didn’t use to} cümlem var.', 'Anlatımı bir dakika boyunca sesli sürdürdüm.'], ornek: 'Teachers used to write everything on a blackboard. There used to be chalk everywhere. We didn’t use to have computers. Students used to carry heavy books. Now they carry a tablet.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Büyüklerinden birine çocukluğunu sor. Beş soru hazırla, hepsi {Did you use to ... ?} olmasın: biri {When ... ?}, biri {How many times ... ?} olsun. Bir cevabı İngilizce yaz.',
        olcut: ['{Did you use to} sorularında {-d} yok.', 'Tarih ve sayı sorularında past simple kullandım.', 'Cevabı {used to} ile yazdım.'], ornek: 'Did you use to walk to school? What games did you use to play? When did you get your first radio? How many times did you see the sea? He said they used to swim in the lake.' },
      { id: 'z4', tur: 'uret', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Eski ve yeni fotoğraf karşılaştırmalarında, müze yazılarında ya da video başlıklarında {used to} ara: {This used to be a factory.} Bir örnek bul, sonra kendi çektiğin bir fotoğrafa benzer bir altyazı yaz.',
        olcut: ['Gerçek bir örnek buldum.', '{be used to} ile karıştırmadım.', 'Kendi altyazım gerçek bir değişimi anlatıyor.'], ornek: 'This used to be a factory. It is a museum now. My photo: This wall used to be white. My niece used to draw on it!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'My uncle ___ a truck, but he’s a gardener now.', secenek: ['used to drive', ['is used to drive', '{is} burada fazla. Eski iş için yalnızca {used to} + yalın fiil.'], ['used to driving', '{used to} yanında fiil yalın kalır: {drive}.'], ['use to drive', 'Olumlu cümlede sonundaki {-d} yazılır.']], tr: 'Amcam eskiden kamyon kullanırdı ama şimdi bahçıvan.', neden: 'Eski iş, artık değil: {used to drive}.' },
      { id: 'h2', tur: 'yaz', zaman: 'usedTo', kok: 'be', fiil: 'used to / be', cumle: 'This restaurant ___ a bank. The kitchen door still has a big lock!', cevap: ['used to be'], tr: 'Bu lokanta eskiden bankaydı. Mutfak kapısında hâlâ kocaman bir kilit var!', neden: 'Eski durum: {used to be}.' },
      { id: 'h3', tur: 'sec', cumle: '___ to play an instrument at school?', secenek: ['Did you use', ['Do you use', '{used to} yalnızca geçmişte vardır. Soruyu {Did} kurar.'], ['Were you use', 'Soruyu {Were} değil {Did} kurar.'], ['Have you use', 'Soruyu {Have} değil {Did} kurar.']], tr: 'Okuldayken bir çalgı çalar mıydın?', neden: '{Did you use to} + yalın fiil.' },
      { id: 'h4', tur: 'yaz', zaman: 'gecmis', kok: 'live', cumle: 'We ___ in that house for six months in 2015.', cevap: ['lived'], tani: { 'used to live': 'Süre ve tarih belli: altı ay, 2015. Ölçülmüş dönemde past simple gelir: {lived}.' }, tr: '2015’te altı ay o evde yaşadık.', neden: 'Süresi belli, kapanmış dönem: {lived}.' },
      { id: 'h5', tur: 'sec', cumle: 'I ___ early, but these days I sleep until nine.', secenek: ['used to get up', ['used to getting up', '{used to} yanında fiil yalın kalır.'], ['am used to get up', '{am} burada fazla.'], ['usually get up', 'Bu bugünkü düzeni anlatır. {but these days} eskiyle bugünü karşılaştırıyor.']], tr: 'Eskiden erken kalkardım ama bu aralar dokuza kadar uyuyorum.', neden: 'Eski düzen + {but these days}: {used to get up}.' },
      { id: 'h6', tur: 'diz', tr: 'Eskiden balık sevmezdim.', parca: ['I', 'didn’t', 'use to', 'like', 'fish.'], sahte: ['don’t'], neden: 'Eskinin olumsuzu: {didn’t use to}.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'usedTo', kok: x.e.f, fiil: 'used to / ' + x.e.f, cumle: 'Years ago ' + ozne(x) + ' ___ ' + x.e.son + ' every week, but not any more.', cevap: ['used to ' + x.e.f], tr: 'Yıllar önce ' + kisi(x) + 'her hafta ' + O.tr.eskiden(x.e, x.k.k) + ' ama artık ' + O.tr.surerDegil(x.e, x.k.k).slice(x.e.trOn.length + 1) + '.', neden: 'Eski düzen, artık yok: {used to} + yalın fiil.' };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: 'Years ago ' + ozne(x) + ' ___ ' + x.e.son + ' every week, but not any more.',
          secenek: ['used to ' + x.e.f, ['use to ' + x.e.f, 'Olumlu cümlede sonundaki {-d} yazılır: {used to}.'], ['used to ' + x.ing, '{used to} yanında fiil yalın kalır: {' + x.e.f + '}.'], [x.was + ' used to ' + x.e.f, '{' + x.was + '} burada fazla. {used to} tek başına yeter.']],
          tr: 'Yıllar önce ' + kisi(x) + 'her hafta ' + O.tr.eskiden(x.e, x.k.k) + ' ama artık ' + O.tr.surerDegil(x.e, x.k.k).slice(x.e.trOn.length + 1) + '.', neden: '{not any more} değişimi söylüyor: {used to ' + x.e.f + '}.' };
      },
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'usedTo', kok: x.e.f, fiil: 'did / not / use to / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' so often.', cevap: ['didn’t use to ' + x.e.f, 'used not to ' + x.e.f, 'never used to ' + x.e.f], tr: 'Eskiden ' + kisi(x) + 'bu kadar sık ' + O.tr.eskidenDegil(x.e, x.k.k) + '.', neden: 'Olumsuzda geçmişi {didn’t} taşır: {didn’t use to}.' };
      }
    ]
  });
})();
