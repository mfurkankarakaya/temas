/* Ünite 24: will be doing ve will have done */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  var SAAT = [['at eight tonight', 'Bu akşam sekizde'], ['at ten tomorrow', 'Yarın onda'], ['at this time tomorrow', 'Yarın bu saatte']], KADAR = [['By ten tonight', 'Bu akşam ona kadar'], ['By Friday', 'Cumaya kadar'], ['By the end of the week', 'Hafta sonuna kadar']];
  function kur() { var k = R.sec(O.kisiler), e = O.eylem(); return { k: k, e: e, ing: T.dil.ing(e.f), v3: T.dil.v3(e.f) }; }
  function kisi(x) { return x.k.k ? '' : (x.k.trK || x.k.tr) + ' '; }
  function ozne(x) { return /^(My|We)\b/.test(x.k.en) ? x.k.en.charAt(0).toLowerCase() + x.k.en.slice(1) : x.k.en; }
  function olacak(x) { return x.k.k === 'ben' ? ' olacağım' : x.k.k === 'biz' ? ' olacağız' : ' olacak'; }
  /* pişirmişti → pişirmiş */
  function mis(e) { return O.tr.misti(e).replace(/t[iıuü]$/, ''); }

  T.unite({
    no: 24,
    slogan: 'O saatte ne olacak?',
    kesif: {
      tur: 'tablo',
      giris: 'Film bu akşam 20.00’de başlayıp 22.00’de bitiyor. Saati değiştir ve o ana bir pencere aç: insanlar ne yapıyor olacak?',
      gruplar: [['Saat', ['19.45', '21.00', '22.30']], ['Kime bakıyoruz?', ['Ece', 'Bütün salon']]],
      kur: function (s) {
        var en = ['Ece', 'everyone'][s[1]], tr = ['Ece', 'herkes'][s[1]];
        return [
          { durum: 'Film henüz başlamadı.', parca: ['At 19.45, ' + en + ' ', ['will be', 'p-be'], ' ', ['waiting', 'p-ing'], '.'], tr: 'Saat 19.45’te ' + tr + ' bekliyor olacak.' },
          { durum: 'Film sürüyor.', parca: ['At 21.00, ' + en + ' ', ['will be', 'p-be'], ' ', ['watching', 'p-ing'], ' the film.'], tr: 'Saat 21.00’de ' + tr + ' filmi izliyor olacak.' },
          { durum: 'Film bitti, salon boş.', parca: ['By 22.30, ' + en + ' ', ['will have', 'p-be'], ' ', ['gone', 'p-s'], ' home.'], tr: 'Saat 22.30’a kadar ' + tr + ' eve gitmiş olacak.' }
        ][s[0]];
      },
      sonuc: 'O saatte iş **sürüyorsa** {will be} + {-ing}: {will be watching}. O saate kadar **bitmişse** {will have} + üçüncü biçim: {will have gone}. Türkçesi de öyle: “izliyor olacak”, “gitmiş olacak”.'
    },
    ogren: {
      sezdir: 'Arkadaşın “Yarın üçte ararım,” diyor. Gözünde yarın üçü canlandırıyorsun: direksiyondasın. {Don’t call at three. I’ll be driving.} “Beşte ara, o zamana kadar varmış olurum.” {I’ll have arrived by five.} Geleceğe iki ayrı pencere.',
      mantik: [
        '{will be} + {-ing}: gelecekte bir anda işin **ortasında** olacaksın. Tanıdık bir sıra: {I was working} (dün onda), {I am working} (şu an), {I’ll be working} (yarın onda).',
        '{will have} + üçüncü biçim: gelecekteki bir ana kadar iş **tamamlanmış** olacak. Yanında çoğunlukla {by} bulunur: {by Friday, by then, by the time we arrive}. {by} “-e kadar, en geç” demektir.'
      ],
      kurulum: [
        ['Sürüyor olacak', 'I’ll be cooking at six. / She won’t be sleeping.', 'will be + -ing'],
        ['Bitmiş olacak', 'We’ll have finished by six. / He won’t have left.', 'will have + üçüncü biçim'],
        ['Soru', 'Will you be using the car? / Will they have arrived by then?', 'will öznenin önünde']
      ],
      kullanim: [
        { ad: 'O anda ortasında', ac: 'Belli bir saat ya da {this time tomorrow} ile.', gunluk: [['This time tomorrow we’ll be swimming in the sea.', 'Yarın bu saatlerde denizde yüzüyor olacağız.']], kariyer: [['I can’t talk at two. I’ll be giving a lesson.', 'İkide konuşamam. Ders veriyor olacağım.']] },
        { ad: 'O ana kadar tamam', ac: '{by} + zaman. Süre de sayılabilir: {for ten years}.', gunluk: [['Don’t rush. The kids won’t have woken up by then.', 'Acele etme. Çocuklar o zamana kadar uyanmamış olur.'], ['Next month we’ll have been here for ten years.', 'Gelecek ay buraya geleli on yıl olacak.']], kariyer: [['We’ll have sold all the tickets by Friday.', 'Cumaya kadar bütün biletleri satmış olacağız.']] },
        { ad: 'Üç kardeş: was, am, will be', ac: 'Pencere geçmişe, şimdiye ya da geleceğe açılır.', gunluk: [['At nine last night I was reading. At nine tonight I’ll be reading, too.', 'Dün gece dokuzda okuyordum. Bu gece dokuzda da okuyor olacağım.']], kariyer: [['She was travelling last week, and she’ll be travelling next week.', 'Geçen hafta yoldaydı, gelecek hafta da yolda olacak.']] },
        { ad: 'Kibarca plan sormak', ac: '{Will you be ...ing?} baskı yapmadan sorar: zaten yapacak mıydın?', gunluk: [['Will you be going past the bakery?', 'Fırının önünden geçecek misin? (Geçiyorsan bir şey rica edeceğim.)']], kariyer: [['Will you be using this room after lunch?', 'Öğleden sonra bu odayı kullanacak mısınız?']] },
        { ad: 'Programdaki işler', ac: 'Yayınlarda ve duyurularda, olağan akışın parçası olan işler için de kullanılır.', gunluk: [['We’ll be landing in ten minutes.', 'On dakika içinde ineceğiz.']], kariyer: [['Later today, we’ll be talking to the winner.', 'Bugün ilerleyen saatlerde kazananla konuşacağız.']] }
      ],
      yazim: [
        ['I will have gone → I’ll have gone', 'Konuşmada “ayl-ıv-gan” gibi duyulur. have neredeyse kaybolur, ama yazıda durur.']
      ],
      tuzaklar: [
        { yanlis: 'At nine tomorrow I will work.', dogru: 'At nine tomorrow I’ll be working.', neden: 'Saat dokuzda işin ortasında olacaksın. {I’ll work} “o saatte çalışmaya başlarım” ya da “söz, çalışırım” gibi duyulur.' },
        { yanlis: 'I will have finish by six.', dogru: 'I’ll have finished by six.', neden: '{have} yanında her zaman üçüncü biçim: {finished}. Önündeki {will} bunu değiştirmez.' },
        { yanlis: 'She will has left.', dogru: 'She’ll have left.', neden: '{will} yanında yalın biçim gelir. {she} ile bile {has} değil {have}.' },
        { yanlis: 'We will be finished it until Friday.', dogru: 'We’ll have finished it by Friday.', neden: '“Cumaya kadar” iki anlama gelir. En geç cuma: {by}. Cuma gününe dek sürekli: {until}.' },
        { yanlis: 'This time tomorrow I’ll be knowing the answer.', dogru: 'This time tomorrow I’ll know the answer.', neden: '{know} durum fiili. Gelecekte de {-ing} almaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Call me after nine. I’ll be driving at eight.', durum: 'Arkadaşın mesajında bunu söylüyor. Saat sekizde ne olacak?', secenekTr: true,
        secenek: ['Yolda, direksiyonun başında olacak.', ['Sekizde evden çıkacak.', 'O zaman {I’m leaving at eight} derdi. {will be driving} işin ortasını gösterir.'], ['Sekize kadar varmış olacak.', 'O zaman {I’ll have arrived by eight} derdi.']],
        tr: 'Beni dokuzdan sonra ara. Sekizde araba kullanıyor olacağım.', neden: '{will be} + {-ing}: o saatte iş sürüyor.', ipucu: ['{will be} + {-ing}: başı mı, ortası mı, sonu mu?', 'Türkçedeki “-yor olacağım”.'] },
      { id: 'n2', tur: 'diz', durum: 'Tatile bir gün kaldı, ofiste hayal kuruyorsun.', tr: 'Yarın bu saatlerde havuz başında kitap okuyor olacağım.', parca: ['This time tomorrow,', 'I’ll', 'be', 'reading', 'by the pool.'], sahte: ['read'],
        neden: 'Yarın o anda işin ortasındasın: {I’ll be reading}.', ipucu: ['{will} yanında hangi yalın fiil gelir?', '{be} yanında fiil {-ing} alır.'] },
      { id: 'n3', tur: 'sec', durum: 'Komşun yarın on ikide uğramak istiyor. O saatte bir görüşmen var.', cumle: 'I’m sorry, I ___ a client at twelve tomorrow.',
        secenek: ['will be meeting', ['will meeting', '{will} ile {-ing} arasında {be} gerekir.'], ['will be meet', '{be} tamam ama fiil {-ing} almamış.']],
        tr: 'Kusura bakma, yarın on ikide bir müşteriyle görüşüyor olacağım.', neden: '{will be} + {-ing}: o saatte meşgul.', ipucu: ['Üç parça: {will}, {be} ve ...', 'Saat on ikide görüşme sürüyor.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'finish', fiil: 'will have / finish', durum: 'Raporu en geç cuma günü bitirmiş olacaksın.', cumle: 'Don’t worry. I ___ the report by Friday.', cevap: ['will have finished'],
        tani: { 'will be finishing': 'Bu, cuma günü işin ortasında olacağını söyler. {by Friday} bitmiş olmasını istiyor: {will have finished}.', 'will finish': 'Kurallı bir cümle olur. Burada “bitirmiş olacağım” demeyi çalışıyoruz: {will have finished}.' },
        tr: 'Merak etme. Raporu cumaya kadar bitirmiş olacağım.', neden: '{by Friday}: o güne kadar tamam. {will have} + üçüncü biçim.', ipucu: ['{by Friday} “en geç cuma” demek. İş o gün sürüyor mu, bitmiş mi?', '{will} + {have} + üçüncü biçim.'] },
      { id: 'n5', tur: 'sec', durum: 'Saat yedi. Ece her gün altı buçukta işe çıkar.', cumle: 'Don’t go to her house at seven. She ___ for work by then.',
        secenek: ['will have left', ['will has left', '{will} yanında yalın biçim gelir: {have}.'], ['will have leave', '{have} yanında üçüncü biçim gelir: {left}.']],
        tr: 'Yedide evine gitme. O zamana kadar işe çıkmış olur.', neden: '{by then}: o ana kadar tamam. {will have left}.', ipucu: ['{by then}: “o zamana kadar”.', '{leave} fiilinin üçüncü biçimi?'] },
      { id: 'n6', tur: 'diz', durum: 'Oda arkadaşının arabayı kullanıp kullanmayacağını kibarca soruyorsun.', tr: 'Bu akşam arabayı kullanıyor olacak mısın?', parca: ['Will', 'you', 'be', 'using', 'the car', 'tonight?'], sahte: ['use'],
        neden: 'Baskı yapmadan plan sormak: {Will you be using}.', ipucu: ['{Will} öznenin önünde.', '{be} + {-ing}.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'sleep', fiil: 'will be / sleep', durum: 'Eve geç döneceksin. Çocuklar dokuzda yatıyor.', cumle: 'I’ll be home at eleven. The kids ___.', cevap: ['will be sleeping'],
        tani: { 'will sleep': 'Bu “uyuyacaklar” der. On birde uykunun ortasında olacaklar: {will be sleeping}.', 'will have slept': 'Bu, uykuyu bitirmiş olurlar demek. On birde uyku sürüyor: {will be sleeping}.' },
        tr: 'On birde evde olurum. Çocuklar uyuyor olur.', neden: 'O saatte uyku sürüyor: {will be sleeping}.', ipucu: ['On birde uyku başlamış mı, bitmiş mi, sürüyor mu?', '{will} + {be} + {-ing}.'] },
      { id: 'n8', tur: 'sec', durum: 'Stadyuma geç kaldınız, kapıda uzun kuyruk var.', cumle: 'The match ___ by the time we find our seats.',
        secenek: ['will have started', ['will be started', 'Bu yapının ortasında {be} değil {have} var: {will have started}.'], ['will have start', '{have} yanında üçüncü biçim gelir: {started}.']],
        tr: 'Biz yerimizi bulana kadar maç başlamış olacak.', neden: 'Siz oturmadan önce tamamlanacak: {will have started}.', ipucu: ['{by the time}: “-ene kadar”.', 'Başlama işi siz oturmadan bitmiş olacak.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'work', fiil: 'will be / work', durum: 'Nora yarın akşam yedide buluşmak istiyor, senin vardiyan altıda başlıyor.', diyalog: [['Nora', 'Can we meet at seven tomorrow?'], ['Sen', 'Sorry, I ___ then. How about Sunday?']], cevap: ['will be working', 'am working', 'am going to be working'],
        tani: { 'will work': '{I’ll work} söz verir gibi duyulur. Yedide işin ortasında olacaksın: {will be working}.' },
        tr: 'Kusura bakma, o saatte çalışıyor olacağım. Pazar nasıl?', neden: 'Yedide vardiyanın ortasındasın: {will be working}. Hazır plan olarak {am working} da olur.', ipucu: ['Vardiya altıda başlıyor. Yedide ne durumdasın?'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'use', fiil: 'you / will be / use', durum: 'Ofiste bir toplantı odası arıyorsun. Kapıdaki Mina’ya kibarca soruyorsun.', diyalog: [['Sen', '___ this room at three?'], ['Mina', 'No, it’s all yours.']], cevap: ['Will you be using', 'Are you going to be using', 'Are you using', 'Are you going to use'],
        tr: 'Saat üçte bu odayı kullanıyor olacak mısınız?', neden: '{Will you be using} hazır planı baskı yapmadan sorar.', ipucu: ['{Will} + özne + {be} + {-ing}.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem ödevini cumaya yetiştireceğini söylemek istedi.', diyalog: [['Kerem', '“Cumaya kadar bitiririm” için {until Friday} dedim.', 'tr'], ['Mina', 'O zaman cumaya dek hiç durmadan bitirmeye çalışacaksın gibi oluyor.', 'tr']],
        secenek: ['Mina haklı. En geç cuma için {by Friday} gerekir.', ['Kerem haklı. “-e kadar” her zaman {until} demektir.', 'Türkçe tek ek kullanır, İngilizce ikiye ayırır: süren iş {until}, son tarih {by}.'], ['İkisi de olur, fark yok.', '{I’ll work until Friday} cumaya dek sürer, {I’ll finish by Friday} en geç cuma biter. Yer değiştirmezler.']],
        tr: 'Cumaya kadar bitirmiş olacağım.', neden: 'Son tarih {by}, sürme {until}. {will have done} çoğunlukla {by} ile gelir.', ipucu: ['Bitirmek bir an mı, süren bir iş mi?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora yıl sonunu merak ediyor. O zamana kadar neleri bitirmiş olacaksın, o sıralar neyle uğraşıyor olacaksın?', diyalog: [['Nora', 'Where will you be at the end of the year?'], ['Sen', '...']],
        olcut: ['Bitmiş olacaklar {will have} + üçüncü biçim.', 'Sürecek olanlar {will be} + {-ing}.', '{by} ile bir tarih verdim.'], ornek: 'I’ll be living in the same town. By December I’ll have finished my course. I’ll have saved some money, too. I’ll probably be looking for a new job.' },
      { id: 'o5', tur: 'sec', durum: 'Müdür yarın sabah dokuzda seni aramak istiyor. Dokuzda sunumun var.', diyalog: [['Müdür', 'Can I call you at nine?'], ['Sen', 'I ___ the presentation then. Can you call at ten?']],
        secenek: ['will be giving', ['will have giving', '{have} yanında üçüncü biçim gelir. Ayrıca iş o saatte bitmiş değil, sürüyor.'], ['will be give', '{be} yanında fiil {-ing} ister.']],
        tr: 'O sırada sunumu yapıyor olacağım. Onda arayabilir misiniz?', neden: 'Dokuzda sunum sürüyor: {will be giving}.', ipucu: ['Dokuzda sunumun neresindesin?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'go', fiil: 'will have / go', durum: 'Kargo ofisi altıda kapanıyor, siz yedide varabiliyorsunuz.', diyalog: [['Ece', 'We can be there at seven.'], ['Sen', 'That’s too late. Everyone ___ home by then.']], cevap: ['will have gone'],
        tr: 'Çok geç. O zamana kadar herkes eve gitmiş olur.', neden: '{by then}: o ana kadar tamam. {will have gone}.', ipucu: ['{go, went, ...}: {have} hangisini ister?'] },
      { id: 'o7', tur: 'diz', durum: 'Bir yıldönümü yaklaşıyor.', tr: 'Gelecek yıl yirmi yıldır evli olacaklar.', parca: ['Next year,', 'they’ll', 'have', 'been', 'married', 'for twenty years.'], sahte: ['be'],
        neden: 'Gelecekteki bir ana kadar dolan süre: {will have been}.', ipucu: ['{They’ve been married} bugünden bakar. Gelecekten bakınca başına ne gelir?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Yarının beş saatine pencere aç: 07.00, 10.00, 13.00, 18.00, 23.00. Her birinde ne yapıyor olacaksın? Sesli anlat.',
        olcut: ['Her cümlede bir saat var.', '{will be} + {-ing} eksiksiz.', 'Durum fiillerinde {-ing} kullanmadım ({I’ll be in bed}).'], ornek: 'At seven I’ll be making breakfast. At ten I’ll be teaching. At one I’ll be having lunch with Mina. At six I’ll be driving home. At eleven I’ll be sleeping, I hope!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir taşınma ya da tatil hazırlığını gün gün anlat: hangi güne kadar neler bitmiş olacak, son gün ne yapıyor olacaksınız?', kariyer: 'Bir projeyi hafta hafta anlat: hangi haftaya kadar neler tamamlanmış olacak, son hafta ekip ne yapıyor olacak?',
        olcut: ['{by} + tarih en az üç kez.', 'Üçüncü biçimlerim doğru.', 'Son adım {will be} + {-ing} ile.'], ornek: 'By the end of week one, we’ll have talked to ten customers. By week three, we’ll have made the first version. By week five, we’ll have tested it twice. In the last week, we’ll be training the team. By June we’ll all have earned a holiday!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Birinden küçük bir iyilik isteyeceksin. Önce planını kibarca sor: {Will you be ...ing?} Sonra isteğini söyle. İki ayrı kişiyle dene, cevaplarını da yaz.',
        olcut: ['Soru {Will you be} + {-ing}.', 'İstek, planına uygun.', 'İki tarafı da canlandırdım.'], ornek: 'Will you be driving to the centre later? Yes, at about five. Great, can you take me to the station? Will you be cooking tonight? No, we’re eating out. OK, then can I use your oven?' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uçak, tren ve yayın duyurularında {We’ll be ...ing} çok geçer. Bir örnek bul ya da hatırla. Sonra kendi evinin pilotu ol ve ailene kısa bir akşam anonsu yap.',
        olcut: ['Gerçek bir {will be -ing} buldum.', 'Anonsumda en az iki {We’ll be ...ing} var.', 'Bir tane de {will have} ekledim.'], ornek: 'We’ll be landing soon. Ladies and gentlemen, this is your cook speaking. We’ll be having soup tonight. We’ll be serving dessert at eight. By nine, the dishwasher will have finished!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'This time next week, we ___ in the mountains.', secenek: ['will be walking', ['will walking', '{will} ile {-ing} arasında {be} gerekir.'], ['will have walk', '{have} yanında üçüncü biçim gelir; ayrıca o sırada yürüyüş sürüyor.'], ['are walk', '{are} ile yalın fiil yan yana gelmez.']], tr: 'Haftaya bu zamanlar dağlarda yürüyor olacağız.', neden: 'O anda işin ortası: {will be walking}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'eat', fiil: 'will have / eat', cumle: 'Come after nine. We ___ by then.', cevap: ['will have eaten'], tani: { 'will be eating': '{by then} işin bitmiş olmasını istiyor: {will have eaten}.' }, tr: 'Dokuzdan sonra gel. O zamana kadar yemiş oluruz.', neden: '{by then}: tamamlanmış olacak. {eat, ate, eaten}.' },
      { id: 'h3', tur: 'sec', cumle: 'Will they ___ the bridge by next summer?', secenek: ['have finished', ['be finish', '{be} ile yalın fiil yan yana gelmez.'], ['have finish', '{have} yanında üçüncü biçim gelir: {finished}.'], ['has finished', '{Will} yanında yalın biçim gelir: {have}.']], tr: 'Gelecek yaza kadar köprüyü bitirmiş olurlar mı?', neden: '{by next summer}: {Will they have finished}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'wait', fiil: 'will be / wait', cumle: 'We’ll meet you at the airport. We ___ near the exit.', cevap: ['will be waiting'], tani: { 'will wait': 'Bu bir söz olarak kurulur. Sen indiğinde bekleyiş sürüyor olacak: {will be waiting}.' }, tr: 'Seni havaalanında karşılayacağız. Çıkışın yanında bekliyor olacağız.', neden: 'Sen çıktığında iş sürüyor olacak: {will be waiting}.' },
      { id: 'h5', tur: 'sec', cumle: 'I ___ this book by the weekend, so you can have it on Monday.', secenek: ['will have read', ['will have reading', '{have} yanında {-ing} değil üçüncü biçim gelir.'], ['will has read', '{will} yanında {has} değil {have} gelir.'], ['have will read', '{will} başta gelir: {will have read}.']], tr: 'Bu kitabı hafta sonuna kadar okumuş olurum, pazartesi alabilirsin.', neden: '{by the weekend}: {will have read}.' },
      { id: 'h6', tur: 'diz', tr: 'Sekizde evde olmayacağım. Çalışıyor olacağım.', parca: ['I won’t', 'be', 'at home', 'at eight.', 'I’ll', 'be working.'], sahte: ['work'], neden: '{I won’t be at home}: durum. {I’ll be working}: süren iş.' }
    ],

    uret: [
      function () {
        var x = kur(), z = R.sec(SAAT);
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, fiil: 'will be / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + z[0] + '.', cevap: ['will be ' + x.ing], tr: z[1] + ' ' + kisi(x) + O.tr.surer(x.e) + olacak(x) + '.', kural: 'O saatte iş sürüyor olacak: {will be} + {-ing}.', neden: 'Gelecekte bir ana pencere: {will be} + {' + x.ing + '}.' };
      },
      function () {
        var x = kur(), z = R.sec(KADAR);
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, fiil: 'will have / ' + x.e.f, cumle: z[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + '.', cevap: ['will have ' + x.v3], tr: z[1] + ' ' + kisi(x) + mis(x.e) + olacak(x) + '.', kural: '{by} ile iş o ana kadar tamam: {will have} + üçüncü biçim.', neden: '{By} + zaman: tamamlanmış olacak. {will have ' + x.v3 + '}.' };
      },
      function () {
        var x = kur(), surer = R.tam(2) === 1, z = R.sec(surer ? SAAT : KADAR), d = surer ? 'will be ' + x.ing : 'will have ' + x.v3;
        return { tur: 'sec', cumle: surer ? 'Don’t call ' + z[0] + '. ' + x.k.en + ' ___ ' + x.e.son + '.' : z[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + '.',
          secenek: [d, surer ? ['will ' + x.ing, '{will} ile {-ing} arasında {be} gerekir.'] : ['will have ' + x.ing, '{have} yanında üçüncü biçim gelir: {' + x.v3 + '}.'], surer ? ['will be ' + x.e.f, '{be} yanında fiil {-ing} ister.'] : ['will has ' + x.v3, '{will} yanında {has} değil {have} gelir.'], surer ? ['be ' + x.ing, 'Geleceği taşıyan {will} eksik: {will be ' + x.ing + '}.'] : ['will ' + x.v3, '{will} ile üçüncü biçim arasında {have} gerekir.']],
          tr: surer ? z[1] + ' arama. ' + O.bas(kisi(x) + O.tr.surer(x.e) + olacak(x)) + '.' : z[1] + ' ' + kisi(x) + mis(x.e) + olacak(x) + '.', neden: surer ? 'O saatte iş sürüyor: {will be} + {-ing}.' : '{By}: o ana kadar tamam. {will have} + üçüncü biçim.' };
      }
    ]
  });
})();
