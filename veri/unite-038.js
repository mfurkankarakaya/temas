/* Ünite 38: if I do ... ve if I did ... */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* Hayal: [if fiili, devamı, ana fiil, devamı, -sam TR, -rdım TR, -rsam TR, -ırım TR] */
  var HAYAL = {
    gunluk: [['win', 'a lot of money', 'buy', 'a small boat', 'Çok para kazansam', 'küçük bir tekne alırdım', 'Çok para kazanırsam', 'küçük bir tekne alacağım'], ['see', 'a bear in the garden', 'climb', 'a tree', 'Bahçede bir ayı görsem', 'ağaca tırmanırdım', 'Bahçede bir ayı görürsem', 'ağaca tırmanırım'], ['lose', 'my phone', 'feel', 'terrible', 'Telefonumu kaybetsem', 'kendimi berbat hissederdim', 'Telefonumu kaybedersem', 'kendimi berbat hissederim'], ['miss', 'the last bus', 'walk', 'home', 'Son otobüsü kaçırsam', 'eve yürürdüm', 'Son otobüsü kaçırırsam', 'eve yürürüm']],
    kariyer: [['get', 'a job in Spain', 'learn', 'Spanish', 'İspanya’da bir iş bulsam', 'İspanyolca öğrenirdim', 'İspanya’da bir iş bulursam', 'İspanyolca öğreneceğim'], ['open', 'a cafe', 'play', 'jazz all day', 'Bir kafe açsam', 'bütün gün caz çalardım', 'Bir kafe açarsam', 'bütün gün caz çalacağım'], ['meet', 'the director', 'ask', 'for more time', 'Müdürle karşılaşsam', 'daha çok zaman isterdim', 'Müdürle karşılaşırsam', 'daha çok zaman isteyeceğim'], ['leave', 'this job', 'miss', 'my team', 'Bu işten ayrılsam', 'ekibimi özlerdim', 'Bu işten ayrılırsam', 'ekibimi özleyeceğim']]
  };
  function hayal() { return R.sec(HAYAL[T.ayar.oku('baglam')] || HAYAL.gunluk); }

  T.unite({
    no: 38,
    slogan: 'Olabilir mi, hayal mi?',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı koşul, iki ayrı bakış. “Olabilir”den “hayal”e geç. İki yarıda da birer kelime geriye kayacak; hangileri?',
      gruplar: [['Koşul', ['Otobüse binmek', 'Para bulmak', 'Kar yağması']], ['Nasıl bakıyorsun?', ['Olabilir', 'Hayal']]],
      kur: function (s) {
        return [
          [{ durum: 'Daha karar vermediniz.', parca: ['If we ', ['take', 'p-be'], ' the bus, it ', ['’ll be', 'p-be'], ' cheaper.'], tr: 'Otobüse binersek daha ucuz olur.' }, { durum: 'Tren biletini aldınız bile.', parca: ['If we ', ['took', 'p-s'], ' the bus, it ', ['would be', 'p-s'], ' cheaper.'], tr: 'Otobüse binsek daha ucuz olurdu.' }],
          [{ durum: 'Ceplerine bakıyorsun, belki vardır.', parca: ['If I ', ['find', 'p-be'], ' any money, I', ['’ll buy', 'p-be'], ' ice cream.'], tr: 'Para bulursam dondurma alırım.' }, { durum: 'Sokakta bir çanta dolusu para... Hayal bu ya.', parca: ['If I ', ['found', 'p-s'], ' a bag of money, I', ['’d take', 'p-s'], ' it to the police.'], tr: 'Bir çanta dolusu para bulsam polise götürürdüm.' }],
          [{ durum: 'Ocak ayı, hava buz gibi.', parca: ['If it ', ['snows', 'p-be'], ', we', ['’ll stay', 'p-be'], ' at home.'], tr: 'Kar yağarsa evde kalırız.' }, { durum: 'Temmuz, kırk derece.', parca: ['If it ', ['snowed', 'p-s'], ' today, the kids ', ['would go', 'p-s'], ' crazy!'], tr: 'Bugün kar yağsa çocuklar çıldırırdı!' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Olabilir: {if} + present, {will}. Hayal: {if} + **past**, {would}. {took, found, snowed} geçmişi anlatmıyor; gerçekten **uzaklaştırıyor**.'
    },
    ogren: {
      sezdir: 'Piyango bileti cebinde: “Kazanırsam sana araba alırım!” {If I win, I’ll buy you a car!} Bileti olmayan arkadaşın gülüyor: “Kazansam ben de alırdım.” {If I won, I’d buy you one, too.} Biri umut, öteki hayal.',
      mantik: [
        'Türkçede “kazanırsam” ile “kazansam” farkı tam da budur. Gerçekleşebilir koşul: {if} + present, ana yarıda {will} (Ünite 25). Gerçekleşmesini beklemediğin koşul: {if} + past simple, ana yarıda {would}.',
        'Hayal cümlesindeki geçmiş biçim zamanı değil, **gerçekten uzaklığı** gösterir: {If I won tomorrow ...} {would} yalnızca ana yarıda durur, {if} yarısına girmez. {would} yerine {could} (yapabilirdim) ya da {might} (belki yapardım) da gelebilir.'
      ],
      kurulum: [
        ['Olabilir', 'If I see him, I’ll tell him.', 'present + will'],
        ['Hayal', 'If I saw a ghost, I’d run!', 'past + would'],
        ['Soru', 'What would you do if you lost your job?', 'would öznenin önünde'],
        ['could, might', 'If we had a boat, we could go fishing.', 'yapabilirdik, belki yapardık']
      ],
      kullanim: [
        { ad: 'Gerçekten olabilir', ac: 'Kapı açık. Karar ya da hava, birazdan belli olacak.', gunluk: [['If you’re hungry, I’ll make a sandwich.', 'Açsan sandviç yaparım.']], kariyer: [['If they sign today, we’ll start tomorrow.', 'Bugün imzalarlarsa yarın başlarız.']] },
        { ad: 'Hayal ediyorum', ac: 'Olmasını beklemiyorsun; kafanda deniyorsun.', gunluk: [['If I had wings, I’d fly to you.', 'Kanatlarım olsa sana uçardım.'], ['Would you tell me if I had food on my face?', 'Yüzümde yemek olsa söyler miydin?']], kariyer: [['If we closed the office, people would work from home.', 'Ofisi kapatsak insanlar evden çalışırdı.']] },
        { ad: 'Kararı verilmiş işe başka gözle bakmak', ac: 'Öteki yolu seçmediniz, ama tartıyorsunuz.', gunluk: [['We’re driving. If we flew, it would cost twice as much.', 'Arabayla gidiyoruz. Uçsak iki katı tutardı.']], kariyer: [['If we hired one more person, we’d finish in May.', 'Bir kişi daha alsak mayısta biterdi.']] },
        { ad: 'could ve might ile', ac: '{could}: yapabilirdim. {might}: belki yapardım.', gunluk: [['If you came earlier, we could cook together.', 'Daha erken gelsen birlikte yemek yapabilirdik.']], kariyer: [['If we asked nicely, they might say yes.', 'Güzelce rica etsek belki evet derlerdi.']] }
      ],
      yazim: [
        ['If I won, I’d buy it.', 'if yarısı başta: virgül.'],
        ['I’d buy it if I won.', 'if yarısı sonda: virgül yok.']
      ],
      tuzaklar: [
        { yanlis: 'If I would win the lottery, I would stop working.', dogru: 'If I won the lottery, I would stop working.', neden: 'Hayal olduğu için iki yarıya da {would} koymak mantıklı gelir. {if} yarısında bu işi past simple yapar.' },
        { yanlis: 'If I won the lottery, I will buy a house.', dogru: 'If I won the lottery, I would buy a house.', neden: 'İki yarı aynı dünyada olmalı. {won} hayal dünyasını açtı, ana yarı da {would} ister.' },
        { yanlis: 'If it will rain, we would stay in.', dogru: 'If it rains, we’ll stay in.', neden: 'Yağmur gerçekten yağabilir. Olabilir dünyası: present + {will}.' },
        { yanlis: 'What will you do if you saw a snake?', dogru: 'What would you do if you saw a snake?', neden: '{saw} hayal diyor, {will} gerçek diyor. İkisi hizalanmalı: {would}.' },
        { yanlis: 'If I found his number, I call him.', dogru: 'If I find his number, I’ll call him.', neden: 'Numarayı arıyorsun, bulabilirsin de. Bu hayal değil: {find} + {I’ll call}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'If I had more time, I’d learn the piano.', durum: 'Arkadaşın iç çekerek bunu söylüyor. Durumu ne?', secenekTr: true,
        secenek: ['Vakti yok, piyano öğrenmeyi hayal ediyor.', ['Eskiden vakti vardı, piyano öğrenmişti.', '{had} burada geçmişi anlatmıyor. {if} ve {I’d} ile birlikte bir hayal kuruyor.'], ['Yakında vakti olacak ve başlayacak.', 'O zaman {If I have more time, I’ll learn} derdi.']],
        tr: 'Daha çok vaktim olsa piyano öğrenirdim.', neden: '{if} + past + {would}: gerçek değil, hayal.', ipucu: ['İç çekiyor: vakti var mı?', '{I’d} = {I would}.'] },
      { id: 'n2', tur: 'sec', durum: 'Nora gözlüğünü sizde unutmuş olabilir. Evde arayacaksın.', cumle: 'If I ___ your glasses, I’ll call you.',
        secenek: ['find', ['found', 'Ana yarıda {I’ll} var: gerçekten olabilir. Present gelir.'], ['will find', '{if} yarısında {will} kullanılmaz (Ünite 25).']],
        tr: 'Gözlüğünü bulursam seni ararım.', neden: 'Gözlük evde olabilir: {if} + present, {will}.', ipucu: ['Ana yarıya bak: {I’ll} mi, {I’d} mi?', 'Bulma olasılığı gerçek mi, hayal mi?'] },
      { id: 'n3', tur: 'diz', durum: 'Sohbette tuhaf sorular soruyorsunuz.', tr: 'Bir hayalet görsen ne yapardın?', parca: ['What', 'would', 'you', 'do', 'if', 'you saw', 'a ghost?'], sahte: ['will'],
        neden: 'Hayal: ana yarıda {would}, {if} yarısında past.', ipucu: ['Hayalet bekliyor musun?', '{if you saw}: ana yarı hangi yardımcıyı ister?'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'win', durum: 'Bilet bile almadın, yalnızca hayal kuruyorsun.', cumle: 'If I ___ a million euros, I’d travel for a year.', cevap: ['won'],
        tani: { win: 'Ana yarıda {I’d} var: hayal. {if} yarısı da bir adım geri gider: {won}.', 'would win': '{would} yalnızca ana yarıda durur. {if} yarısında past simple: {won}.', 'had won': 'Bu geçmişte olmamış bir şey için (Ünite 40). Şimdiki hayal: {won}.' },
        tr: 'Bir milyon avro kazansam bir yıl gezerdim.', neden: 'Bilet yok, yani bu bir hayal. {if} yarısı geçmiş biçim alır ama dünden söz etmez: {won}.', ipucu: ['{I’d travel}: hangi dünyadasın?', '{win} fiilinin ikinci biçimi.'] },
      { id: 'n5', tur: 'sec', durum: 'Uçak biletini aldınız. Yine de treni düşünüyorsun.', cumle: 'We’re flying. If we went by train, it ___ two days.',
        secenek: ['would take', ['will take', '{went} hayal dünyasını açtı. Ana yarı da {would} ister.'], ['would took', '{would} yanında fiil yalın kalır.']],
        tr: 'Uçakla gidiyoruz. Trenle gitsek iki gün sürerdi.', neden: 'Seçilmemiş yol: {if we went ... would take}.', ipucu: ['Trenle gidecek misiniz?', 'İki yarı aynı dünyada olmalı.'] },
      { id: 'n6', tur: 'diz', durum: 'Gökyüzü kararıyor, piknik yarın.', tr: 'Yağmur yağarsa evde yeriz.', parca: ['If', 'it rains,', 'we’ll', 'eat', 'at home.'], sahte: ['we’d'],
        neden: 'Yağmur gerçekten yağabilir: present + {will}.', ipucu: ['Yağmur hayal mi, olasılık mı?', '{it rains} hangi yardımcıyla eşleşir?'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'would / be', durum: 'Ece partiye mutlaka gelir. Gelmemesini aklın almıyor.', cumle: 'I ___ very surprised if Ece didn’t come.', cevap: ['would be'],
        tani: { 'will be': '{if Ece didn’t come}: beklemediğin bir şey. Ana yarı {would} ister.', was: 'Geçmişi anlatmıyorsun, hayal ediyorsun: {would be}.' },
        tr: 'Ece gelmese çok şaşırırdım.', neden: '{didn’t come} hayal dünyası, ana yarı: {would be}.', ipucu: ['{if} yarısında {didn’t} var. Dünya hangisi?', '{surprised} sıfat, {be} ister.'] },
      { id: 'n8', tur: 'sec', durum: 'Kiracınız çıkmak üzere, belki yarın karar verecek.', cumle: 'If they leave in May, we ___ the flat.',
        secenek: ['will paint', ['would paint', '{leave} present: gerçekten olabilir. Ana yarı {will} ister.'], ['will painting', '{will} yanında fiil yalın kalır.']],
        tr: 'Mayısta çıkarlarsa daireyi boyayacağız.', neden: 'Gerçek olasılık: {if they leave ... we’ll paint}.', ipucu: ['{leave} mi, {left} mi yazıyor?', 'Present ile {will}, past ile {would}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'you / would / do', durum: 'Sam’le hayal oyunu oynuyorsunuz.', diyalog: [['Sen', 'What ___ if you met your favourite singer?'], ['Sam', 'I’d probably forget my own name!']], cevap: ['would you do'],
        tani: { 'will you do': '{if you met}: hayal. Ana yarı {would} ister.', 'do you do': 'Bu genel düzeni sorar. Hayal: {would you do}.' },
        tr: 'En sevdiğin şarkıcıyla tanışsan ne yapardın?', neden: 'Karşılaşma bir hayal: {if you met}. İki yarı aynı dünyada kalır, ana yarı da {would} ister.', ipucu: ['Sam {I’d} ile cevap veriyor.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'see', durum: 'Nora markete gidiyor. Orada Kerem’le karşılaşması çok olası.', diyalog: [['Nora', 'I’m going to the shop.'], ['Sen', 'If you ___ Kerem there, will you give him his keys?']], cevap: ['see'],
        tani: { saw: 'Ana yarıda {will} var: gerçekten olabilir. Present gelir: {see}.', 'will see': '{if} yarısında {will} kullanılmaz: {see}.' },
        tr: 'Orada Kerem’i görürsen anahtarlarını verir misin?', neden: 'Gerçek olasılık: {if you see ... will you}.', ipucu: ['Ana yarıdaki yardımcı {will}. Buna uyan biçim?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'İki arkadaş aynı iş için konuşuyor. Birinin yarın görüşmesi var, öteki hiç başvurmamış.', diyalog: [['Kerem', 'If I get that job, I’ll move to London.'], ['Mina', 'If I got that job, I’d move to London.']],
        secenek: ['Yarın görüşmesi olan Kerem, başvurmamış olan Mina.', ['Yarın görüşmesi olan Mina, başvurmamış olan Kerem.', '{got} ve {I’d} hayal dünyasını kurar. Mina işi almayı beklemiyor.'], ['İkisinin de yarın görüşmesi var, fark yalnızca zamanda.', '{got} burada geçmiş değil. İki cümle de gelecekten söz ediyor; fark olasılıkta.']],
        tr: 'Kerem: O işi alırsam Londra’ya taşınacağım. Mina: O işi alsam Londra’ya taşınırdım.', neden: '{get + will}: olabilir. {got + would}: hayal.', ipucu: ['“Alırsam” ile “alsam” farkını düşün.'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora sana bir hayal sorusu sordu. Zincirleme cevap ver: her cümle bir öncekinin sonucundan başlasın.', diyalog: [['Nora', 'What would you do if you could live anywhere?'], ['Sen', '...']],
        olcut: ['Ana yarılarda {would}, {if} yarılarında past.', 'En az üç halkalı bir zincir kurdum.', '{if} yarısında {would} yok.'], ornek: 'If I could live anywhere, I’d choose a small island. If I lived on an island, I’d have a boat. If I had a boat, I’d go fishing every morning. If I went fishing, I’d probably fall into the sea!' },
      { id: 'o5', tur: 'sec', durum: 'Bütçe kesin: tek yazıcı alınacak. Ece yine de iki yazıcıyı tartışıyor.', diyalog: [['Ece', 'One printer isn’t enough.'], ['Sen', 'I know. If we ___ two, we’d work much faster. But there’s no money.']],
        secenek: ['bought', ['buy', '{we’d work} ve {there’s no money}: hayal. {if} yarısı past ister.'], ['would buy', '{would} yalnızca ana yarıda durur.']],
        tr: 'Biliyorum. İki tane alsak çok daha hızlı çalışırdık. Ama para yok.', neden: 'Gerçekleşmeyecek koşul: {if we bought ... we’d work}.', ipucu: ['{But there’s no money} neyi söylüyor?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'could / help', durum: 'Ece dil bilmediği için üzgün. Sen onu yüreklendiriyorsun.', diyalog: [['Ece', 'I don’t speak any other languages.'], ['Sen', 'If you learned some Arabic, you ___ at the hospital.']], cevap: ['could help', 'would help', 'might help'],
        tani: { 'can help': '{learned} hayal dünyasını açtı. {can} de bir adım geri gider: {could help}.', 'will be able to help': '{learned} ile hizalanmalı: {could help}.' },
        tr: 'Biraz Arapça öğrensen hastanede yardım edebilirdin.', neden: 'Ece şu an Arapça bilmiyor, sen hayalini kuruyorsun. {learned} hayali açar, “-ebilirdin” anlamını {could} verir.', ipucu: ['“Yardım edebilirdin”: {can}’in uzak biçimi.'] },
      { id: 'o7', tur: 'diz', durum: 'Komşunun köpeği her gece havlıyor. Dertleşiyorsunuz.', tr: 'Onlara söylesek köpeği içeri alırlardı.', parca: ['If', 'we told them,', 'they’d', 'keep', 'the dog', 'inside.'], sahte: ['they’ll'],
        neden: '{told} hayal dünyası, ana yarı {would}: {they’d keep}.', ipucu: ['{told} past: karşısındaki yardımcı hangisi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Üç gerçek olasılık, üç hayal: bu hafta gerçekten olabilecek üç şey ve olmasını beklemediğin üç şey. Her birinde ne yapardın?',
        olcut: ['Olasılıklar: present + {will}.', 'Hayaller: past + {would}.', 'İki yarı her cümlede aynı dünyada.'], ornek: 'If it’s sunny on Sunday, I’ll go to the park. If my brother calls, I’ll invite him. If I finish early, I’ll sleep. If I met an alien, I’d offer it some tea. If I found a treasure, I’d build a school. If my cat could talk, I’d ask her about her day.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Mahallende ya da şehrinde tek bir şeyi değiştirebilseydin ne olurdu? Değişikliği ve üç sonucunu anlat, bir de olumsuz yanını söyle.', kariyer: 'İş yerinde ya da okulunda tek bir şeyi değiştirebilseydin ne olurdu? Değişikliği ve üç sonucunu anlat, bir de olumsuz yanını söyle.',
        olcut: ['{if} yarısı past, sonuçlar {would}.', '{could} ya da {might} ile bir sonuç.', 'Olumsuz yan için {wouldn’t} ya da {but}.'], ornek: 'If I could change one thing, we would start at ten. People would sleep more. They wouldn’t be so angry in the morning. We might even have breakfast together. But if we started at ten, we’d finish later, too!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir arkadaşını röportaja al: beş “ne yapardın” sorusu hazırla. İkisi komik, ikisi ciddi, biri iş ya da okulla ilgili olsun. Mümkünse gerçekten sor.',
        olcut: ['Sorular {What would you ... if ...?}', '{if} yarılarında past simple.', 'Kendi cevabımı da birine verdim.'], ornek: 'What would you do if you woke up as a cat? What would you eat if you had one last meal? Who would you call if you were in trouble? Where would you go if you had a free month? What would you change if you were the boss? I’d call my sister!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Reklamlar ve anketler {if} sever: {If you had 10 minutes a day ...}, {If you buy two, you’ll get one free}. Bir “olabilir” ve bir “hayal” örneği bul. Neden öyle seçilmiş? Sonra kendi ürünün için ikisini de yaz.',
        olcut: ['İki tür için de bir örnek buldum.', 'Seçimin nedenini söyledim.', 'Kendi iki cümlem doğru eşleşiyor.'], ornek: 'If you buy two, you’ll get one free: it’s a real offer. If you had ten minutes a day: they want me to dream. My tea: If you buy it today, you’ll save 20 per cent. If tea could talk, it would say your name!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'If a stranger ___ you a free holiday, would you believe him?', secenek: ['offered', ['offers', 'Ana yarıda {would} var. {if} yarısı past ister.'], ['would offer', '{would} yalnızca ana yarıda durur.'], ['will offer', '{if} yarısında {will} kullanılmaz.']], tr: 'Bir yabancı sana ücretsiz tatil teklif etse ona inanır mıydın?', neden: 'Hayal: {offered ... would you believe}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'will / be', cumle: 'Hurry! If we miss this train, we ___ late.', cevap: ['will be', 'are going to be'], tani: { 'would be': '{miss} present: gerçekten olabilir. Ana yarı {will} ister.' }, tr: 'Acele et! Bu treni kaçırırsak geç kalacağız.', neden: 'Gerçek olasılık: present + {will}.' },
      { id: 'h3', tur: 'sec', cumle: 'It’s July! If it snowed today, I ___ my eyes.', secenek: ['wouldn’t believe', ['won’t believe', '{snowed} hayal dünyası. Ana yarı {would} ister.'], ['wouldn’t believed', '{wouldn’t} yanında fiil yalın kalır.'], ['don’t believe', 'Ana yarıda {would} eksik.']], tr: 'Temmuz ayındayız! Bugün kar yağsa gözlerime inanamazdım.', neden: '{If it snowed} + {I wouldn’t believe}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'break', cumle: 'If I ___ my leg, I couldn’t work for months.', cevap: ['broke'], tani: { break: 'Ana yarıda {couldn’t} var: hayal. {if} yarısı past ister: {broke}.', broken: '{broken} tek başına yüklem olmaz: {broke}.', 'would break': '{would} yalnızca ana yarıda durur: {broke}.' }, tr: 'Bacağımı kırsam aylarca çalışamazdım.', neden: '{couldn’t} hayal dünyasının {can’t}’i. {break} → {broke}.' },
      { id: 'h5', tur: 'sec', cumle: 'If you ___ this button, the light comes on.', secenek: ['press', ['pressed', 'Ana yarı present: her zaman böyle olur. Hayal değil.'], ['will press', '{if} yarısında {will} kullanılmaz.'], ['would press', '{would} {if} yarısına girmez.']], tr: 'Bu düğmeye basarsan ışık yanar.', neden: 'Her zaman geçerli kural: iki yarı da present olabilir.' },
      { id: 'h6', tur: 'diz', tr: 'Onu tanısan severdin.', parca: ['If', 'you met him,', 'you’d', 'like', 'him.'], sahte: ['you’ll'], neden: 'Hayal: {if you met} + {you’d like}.' }
    ],

    uret: [
      function () {
        var h = hayal(), g = T.dil.v2(h[0]), t = {};
        t[h[0]] = 'Ana yarıda {I’d} var: hayal. {if} yarısı past ister: {' + g + '}.';
        t['would ' + h[0]] = '{would} yalnızca ana yarıda durur: {' + g + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: h[0], tani: t, cumle: 'If I ___ ' + h[1] + ', I’d ' + h[2] + ' ' + h[3] + '.', cevap: [g], tr: h[4] + ' ' + h[5] + '.', neden: 'Hayal: {if} + past simple. {' + h[0] + '} → {' + g + '}.' };
      },
      function () {
        var h = hayal(), t = {};
        t['will ' + h[2]] = '{if} yarısı past: hayal dünyası. Ana yarı {would} ister.';
        return { tur: 'yaz', zaman: 'kalip', kok: h[2], fiil: 'would / ' + h[2], tani: t, cumle: 'If I ' + T.dil.v2(h[0]) + ' ' + h[1] + ', I ___ ' + h[3] + '.', cevap: ['would ' + h[2], 'could ' + h[2], 'might ' + h[2]], tr: h[4] + ' ' + h[5] + '.', neden: '{' + T.dil.v2(h[0]) + '} hayali açtı, ana yarı {would} + yalın fiil.' };
      },
      function () {
        var h = hayal(), gercek = R.tam(2) === 1, g = T.dil.v2(h[0]);
        return { tur: 'sec', cumle: 'If I ' + (gercek ? h[0] : g) + ' ' + h[1] + ', I ___ ' + h[3] + '.',
          secenek: [(gercek ? 'will ' : 'would ') + h[2], [(gercek ? 'would ' : 'will ') + h[2], gercek ? '{' + h[0] + '} present: olabilir dünyası. Ana yarı {will} ister.' : '{' + g + '} past: hayal dünyası. Ana yarı {would} ister.'], [(gercek ? 'will ' : 'would ') + T.dil.ing(h[2]), 'Yardımcı fiilin yanında fiil yalın kalır.'], [(gercek ? 'will to ' : 'would to ') + h[2], 'Yardımcı fiilin yanında {to} olmaz.']],
          tr: gercek ? h[6] + ' ' + h[7] + '.' : h[4] + ' ' + h[5] + '.', neden: gercek ? 'Present + {will}: gerçekten olabilir.' : 'Past + {would}: hayal.' };
      }
    ]
  });
})();
