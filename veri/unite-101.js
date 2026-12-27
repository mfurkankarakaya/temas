/* Ünite 101: Sıfat ve zarf 2 (well, fast, late, hard, hardly) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var AYNI = {
    gunluk: [['She can run really ', 'fast', 'fastly', 'İngilizcede {fastly} yok. Zarfı da {fast}.', 'quick', 'Bu sıfat, zarfı {quickly}. Tek biçimli olan {fast}.', '.', 'Gerçekten hızlı koşabilir.'], ['We got home very ', 'late', 'lately', '{lately} “son zamanlarda” demek. Geç: {late}.', 'later', '{very} yanında yalın hâli gelir: {late}.', ' last night.', 'Dün gece eve çok geç geldik.'], ['He speaks Spanish very ', 'well', 'good', '{good} sıfat. Fiili anlatan {well}.', 'goodly', 'İngilizcede bu işi {well} yapar.', '.', 'İspanyolcayı çok iyi konuşur.'], ['It’s raining ', 'hard', 'hardly', '{hardly} “neredeyse hiç” demek! Şiddetle: {hard}.', 'heavy', 'Bu sıfat, zarfı {heavily}. Tek biçimli olan {hard}.', '. Take a big umbrella.', 'Çok yağıyor. Büyük bir şemsiye al.'], ['You’re driving too ', 'fast', 'fastly', 'İngilizcede {fastly} yok. Zarfı da {fast}.', 'speed', 'Bu bir isim: “hız”. Zarf: {fast}.', '!', 'Çok hızlı sürüyorsun!']],
    kariyer: [['She works very ', 'hard', 'hardly', '{hardly} “neredeyse hiç” demek! Çok çalışmak {work hard}.', 'hardy', 'O “dayanıklı” demek. Çok çalışmak {work hard}.', '.', 'Çok çalışır.'], ['The meeting went very ', 'well', 'good', '{good} sıfat. Fiili anlatan {well}.', 'goodly', 'İngilizcede bu işi {well} yapar.', '.', 'Toplantı çok iyi geçti.'], ['The report arrived two days ', 'late', 'lately', '{lately} “son zamanlarda” demek. Geç: {late}.', 'latest', 'O “en son” demek. Geç: {late}.', '.', 'Rapor iki gün geç geldi.'], ['He types very ', 'fast', 'fastly', 'İngilizcede {fastly} yok. Zarfı da {fast}.', 'quick', 'Bu sıfat, zarfı {quickly}. Tek biçimli olan {fast}.', '.', 'Çok hızlı yazar.'], ['We tried ', 'hard', 'hardly', '{hardly} “neredeyse hiç” demek! Çok uğraşmak {try hard}.', 'hardy', 'O “dayanıklı” demek. Çok uğraşmak {try hard}.', ', but we lost the customer.', 'Çok uğraştık ama müşteriyi kaybettik.']]
  };
  /* [cümle başı, cevap, kök fiil/ipucu, tanı, tanı notu, devam, TR] yaz: hardly */
  var HARDLY = [['I’m so tired. I ', 'can hardly', 'can / hardly', 'hardly can', '{hardly} {can} kelimesinden sonra gelir: {can hardly}.', ' keep my eyes open.', 'O kadar yorgunum ki gözlerimi zor açık tutuyorum.'], ['There’s ', 'hardly any', 'hardly / any', 'hardly no', '{hardly} zaten “hemen hiç”, ikinci olumsuz fazla: {hardly any}.', ' milk left.', 'Neredeyse hiç süt kalmadı.'], ['It’s August. There’s ', 'hardly anybody', 'hardly / anybody', 'hardly nobody', '{hardly} zaten olumsuz: {hardly anybody}.', ' in the office.', 'Ağustostayız. Ofiste neredeyse kimse yok.'], ['She ', 'hardly ever', 'hardly / ever', 'hardly never', '{hardly} zaten olumsuz: {hardly ever}.', ' watches TV.', 'Neredeyse hiç televizyon izlemez.'], ['Speak up! I ', 'can hardly', 'can / hardly', 'can’t hardly', '{hardly} zaten olumsuz: {can hardly}.', ' hear you.', 'Sesini yükselt! Seni zor duyuyorum.'], ['He was so quiet. He said ', 'hardly anything', 'hardly / anything', 'hardly nothing', '{hardly} zaten olumsuz: {hardly anything}.', ' all evening.', 'Çok sessizdi. Bütün akşam neredeyse hiçbir şey söylemedi.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] ek anlamı değiştiriyor */
  var ANLAM = [['He ', 'works hard', 'hardly works', 'O “neredeyse hiç çalışmaz” demek olurdu.', 'works hardly', '{hardly} fiilin arkasında durmaz. Çok çalışmak {work hard}.', ', so he needs a holiday.', 'Çok çalışıyor, bu yüzden tatile ihtiyacı var.'], ['He ', 'hardly works', 'works hard', 'O “çok çalışır” demek olurdu.', 'hard works', '{hard} fiilin önüne geçmez. Neredeyse hiç: {hardly works}.', '. He plays games all day.', 'Neredeyse hiç çalışmıyor. Bütün gün oyun oynuyor.'], ['She ', 'came late', 'came lately', '“Son zamanlarda geldi” demek olurdu. Geç: {late}.', 'late came', 'Zarf fiilin arkasına gelir: {came late}.', ' and missed the soup.', 'Geç geldi ve çorbayı kaçırdı.'], ['Have you ', 'seen her lately', 'seen her late', '“Son zamanlarda” {lately}. {late} geç demek.', 'lately her seen', 'Zarf sona gider: {seen her lately}.', '?', 'Son zamanlarda onu gördün mü?'], ['I ', 'hardly know him', 'know him hard', '{hard} “çok, var gücüyle”. Neredeyse hiç: {hardly}.', 'don’t hardly know him', '{hardly} zaten olumsuz: {hardly know him}.', '. We’ve only met once.', 'Onu pek tanımam. Yalnızca bir kez tanıştık.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 101,
    slogan: 'Çok mu çalışıyor, hiç mi?',
    kesif: {
      tur: 'tablo',
      giris: 'Kural “zarf için {-ly} ekle” diyordu. Bu dört kelime kuralı dinlemiyor. Ekle bak: {-ly} gelince anlam **nereye gidiyor**?',
      gruplar: [['Kelime', ['hard', 'late', 'fast', 'good']], ['Nasıl?', ['sıfat', 'zarf', '-ly gelince']]],
      kur: function (s) {
        return [
          [{ parca: ['It’s a ', ['hard', 'p-s'], ' job.'], tr: 'Zor bir iş.' }, { parca: ['She works ', ['hard', 'p-s'], '.'], tr: 'Çok çalışır. (Ek yok.)' }, { parca: ['She ', ['hardly', 'p-be'], ' works.'], tr: 'Neredeyse hiç çalışmaz! Anlam ters döndü.' }],
          [{ parca: ['The bus was ', ['late', 'p-s'], '.'], tr: 'Otobüs geç kaldı.' }, { parca: ['The bus came ', ['late', 'p-s'], '.'], tr: 'Otobüs geç geldi. (Ek yok.)' }, { parca: ['Have you taken the bus ', ['lately', 'p-be'], '?'], tr: 'Son zamanlarda otobüse bindin mi? Başka bir kelime.' }],
          [{ parca: ['He’s a ', ['fast', 'p-s'], ' runner.'], tr: 'Hızlı bir koşucu.' }, { parca: ['He runs ', ['fast', 'p-s'], '.'], tr: 'Hızlı koşar. (Ek yok.)' }, { parca: [['—', 'p-be']], tr: '“fastly” diye bir kelime yok.' }],
          [{ parca: ['She’s a ', ['good', 'p-s'], ' cook.'], tr: 'İyi bir aşçı.' }, { parca: ['She cooks ', ['well', 'p-ing'], '.'], tr: 'İyi yemek yapar. (Bambaşka bir kelime.)' }, { parca: [['—', 'p-be']], tr: 'Zarfı “goodly” değil: well.' }]
        ][s[0]][s[1]];
      },
      sonuc: '{fast, hard, late}: sıfatı da zarfı da **aynı**. {good} zarf olunca {well}. {hardly} “neredeyse hiç”, {lately} “son zamanlarda”: ikisi de ayrı birer kelime.'
    },
    ogren: {
      sezdir: 'Patronun yeni eleman için iki cümle duyuyor: {He works hard} ve {He hardly works}. Birincisi zam, ikincisi kapı. Aradaki tek fark iki harf ve bir yer değişikliği. Türkçede “zar zor” ile “zor” nasıl ayrı dünyalarsa, {hardly} ile {hard} da öyle.',
      mantik: [
        '{fast, hard, late, early} tek biçimlidir: {a fast car, drive fast; a hard question, work hard; a late bus, arrive late}. {good} zarf olunca kılık değiştirir: {She sings well}. Sağlık için {well} sıfattır: {I’m not very well}.',
        '{hardly} = neredeyse hiç. Zaten **olumsuz**, ikinci olumsuz istemez: {I can hardly see, hardly any money, hardly ever}. Yeri asıl fiilin önü, {can} ardı. {lately} = son zamanlarda, çoğu zaman {have} + üçüncü biçimle: {Have you seen her lately?}'
      ],
      kurulum: [
        ['Tek biçimli', 'She works hard and drives fast.', 'fiil + hard / fast / late'],
        ['good → well', 'He cooks well.', 'fiil + well'],
        ['hardly + fiil', 'I hardly slept.', 'hardly + asıl fiil'],
        ['can hardly', 'I can hardly hear you.', 'can / could + hardly + fiil'],
        ['hardly any, ever', 'We’ve got hardly any time.', 'hardly + any ... / ever']
      ],
      kullanim: [
        { ad: 'İyi yapmak', ac: 'Fiille {well}, isimle {good}.', gunluk: [['Did you sleep well?', 'İyi uyudun mu?']], kariyer: [['The interview went well.', 'Görüşme iyi geçti.']] },
        { ad: 'Çok uğraşmak', ac: '“Var gücünle” demek. {-ly} almaz; {hardly} bambaşka bir kelimedir.', gunluk: [['I tried hard not to laugh.', 'Gülmemek için kendimi zor tuttum.']], kariyer: [['Everybody worked hard on this.', 'Bunun için herkes çok çalıştı.']] },
        { ad: 'Zar zor', ac: '{can hardly}: neredeyse yapamıyorum.', gunluk: [['My feet hurt. I can hardly walk.', 'Ayaklarım ağrıyor. Zor yürüyorum.']], kariyer: [['The line’s bad. I can hardly hear you.', 'Hat kötü. Sizi zor duyuyorum.']] },
        { ad: 'Hemen hiç', ac: '{hardly any, anybody, anything, ever}.', gunluk: [['There’s hardly any food in the fridge.', 'Dolapta neredeyse hiç yiyecek yok.']], kariyer: [['Hardly anybody came to the meeting.', 'Toplantıya neredeyse kimse gelmedi.']] },
        { ad: 'Son zamanlarda', ac: '{lately}: {recently} ile kardeş.', gunluk: [['Have you seen any good films lately?', 'Son zamanlarda iyi bir film izledin mi?']], kariyer: [['Sales have been slow lately.', 'Son zamanlarda satışlar durgun.']] }
      ],
      yazim: [
        ['hard / hardly', 'Bir -ly, bambaşka anlam. hard: çok, var gücüyle. hardly: neredeyse hiç.'],
        ['well', 'Söze başlarken de duyarsın: “Well, ...” Orada “şey, yani” demek.']
      ],
      tuzaklar: [
        { yanlis: 'She works very hardly.', dogru: 'She works very hard.', neden: '“Zarf için {-ly}” kuralı burada seni yakar: {hardly} “neredeyse hiç” demek.' },
        { yanlis: 'He sings very good.', dogru: 'He sings very well.', neden: 'Türkçede “iyi” hem sıfat hem zarf. İngilizcede fiili anlatan {well}.' },
        { yanlis: 'I can’t hardly see.', dogru: 'I can hardly see.', neden: '“Neredeyse hiç göremiyorum”daki olumsuzluk {hardly} içinde zaten var. Bir daha {not} koyma.' },
        { yanlis: 'I came lately to the party.', dogru: 'I came late to the party.', neden: '{lately} “son zamanlarda”. Geç kaldıysan {late}, eksiz.' },
        { yanlis: 'There’s hardly no bread.', dogru: 'There’s hardly any bread.', neden: '“Neredeyse hiç” derken “hiç” {no} çağırır. {hardly} yanına {any} alır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'He hardly works.', durum: 'Yeni elemanı soruyorsun. Kerem omzunu silkip cevap verdi.', secenekTr: true,
        secenek: ['Neredeyse hiç çalışmıyor.', ['Çok çalışıyor.', 'O {He works hard} olurdu. {hardly} öne geçince anlam ters döner.'], ['İşi çok zor.', 'O {His job is hard} olurdu. {hardly}: neredeyse hiç.']],
        tr: 'Neredeyse hiç çalışmıyor.', neden: '{hardly} + fiil: “neredeyse hiç”. {hard} ile karıştırma.', ipucu: ['Kelime fiilden önce mi geldi, sonra mı?', 'Omuz silken biri övgü mü söyler?'] },
      { id: 'n2', tur: 'sec', durum: 'Nine torununun yarışını izliyor, dürbün elinde.', cumle: 'Look at her! She runs so ___!',
        secenek: ['fast', ['fastly', 'İngilizcede {fastly} diye bir kelime yok. Zarfı da {fast}.'], ['faster', '{so} yanında yalın hâli gelir: {so fast}.']],
        tr: 'Şuna bak! Ne kadar hızlı koşuyor!', neden: '{fastly} diye bir kelime yok. {fast} hem ismi hem fiili anlatır, biçimi hiç değişmez.', ipucu: ['Bu kelime {-ly} kuralını dinlemez.', 'Sıfatıyla zarfı aynı.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'good', fiil: 'good', durum: 'Dün akşam arkadaşın gitar çaldı, komşular pencereye çıkıp alkışladı.', cumle: 'He plays the guitar really ___.', cevap: ['well'],
        tani: { good: 'Çalma işini anlatıyorsun: {well}.', goodly: 'İngilizcede bu işi {well} yapar.', wel: 'İki {l}: {well}.', nice: 'Fiili anlatan kelime gerek: {well}.' },
        tr: 'Gerçekten iyi gitar çalıyor.', neden: 'Gitarı değil, çalışını övüyorsun. {good} fiili anlatırken {-ly} almaz, bambaşka bir kelimeye döner: {well}.', ipucu: ['“İyi çalıyor”: işi anlatıyorsun.', 'Kelime baştan sona değişiyor, dört harf.'] },
      { id: 'n4', tur: 'diz', durum: 'Telefonda ses gidip geliyor, arkada matkap çalışıyor.', tr: 'Pardon, seni zor duyuyorum.', parca: ['Sorry,', 'I', 'can', 'hardly', 'hear you.'], sahte: ['can’t', 'hard'],
        neden: '{can hardly} + fiil: “zar zor”. {hardly} zaten olumsuz.', ipucu: ['“Zor duyuyorum” = neredeyse hiç duymuyorum.', '{hardly} yanında ikinci olumsuz olmaz.'] },
      { id: 'n5', tur: 'sec', durum: 'Saat dokuz buçuk, toplantı dokuzdaydı. Kapıyı aralıyorsun.', cumle: 'Sorry I’m ___. The bus driver stopped for tea.',
        secenek: ['late', ['lately', '{lately} “son zamanlarda” demek. Geç: {late}.'], ['last', '{last} “son, geçen”. Geç: {late}.']],
        tr: 'Kusura bakma, geç kaldım. Şoför çay molası verdi.', neden: '“Geç kaldım” derken {lately} akla gelir ama o “son zamanlarda” demek. {late} biçimini hiç değiştirmez.', ipucu: ['“Geç”: en kısa hâli.', '{-ly} gelince “son zamanlarda” olur.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'hard', fiil: 'hard', durum: 'Sınav sonucu geldi, yüzü ışıl ışıl. Üç ay evden çıkmamıştı.', cumle: 'She passed! She studied so ___.', cevap: ['hard'],
        tani: { hardly: '{hardly} “neredeyse hiç” demek! Çok çalışmak {study hard}.', harder: '{so} yanında yalın hâli: {so hard}.', hardy: 'O “dayanıklı” demek. Burada {hard}.' },
        tr: 'Geçti! O kadar çok çalıştı ki.', neden: '{study hard}: “çok çalışmak”. Ek almaz.', ipucu: ['Bu kelimeye {-ly} eklersen anlam ters döner.', '“Var gücüyle” için dört harf.'] },
      { id: 'n7', tur: 'sec', durum: 'Dolabı açtın, bir limon ve bir hardal bakışıyor.', cumle: 'We need to go shopping. There’s ___ food left.',
        secenek: ['hardly any', ['hardly no', '{hardly} zaten olumsuz. Yanına {any} alır.'], ['hard any', '{hard} “zor, sert”. Azlık anlatan {hardly}.']],
        tr: 'Alışverişe gitmemiz lazım. Neredeyse hiç yiyecek kalmamış.', neden: '{hardly any} + isim: “neredeyse hiç”.', ipucu: ['{hardly} olumsuzluğu taşıyor.', 'Yanındaki kelime {any} ailesinden.'] },
      { id: 'n8', tur: 'diz', durum: 'Eski bir arkadaşla karşılaştınız, ortak bir dostu soruyorsun.', tr: 'Son zamanlarda Sam’i gördün mü?', parca: ['Have', 'you', 'seen', 'Sam', 'lately?'], sahte: ['late?', 'saw'],
        neden: '{lately}: “son zamanlarda”, cümlenin sonunda.', ipucu: ['“Geç” değil “son zamanlarda”.', '{Have you} ardından üçüncü biçim gelir.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'hardly', fiil: 'hardly / know', durum: 'Düğünde Ece’yi damadın kuzeniyle dans ederken görmüşler.', diyalog: [['Mina', 'So, are you two getting married?'], ['Ece', 'What? I ___ him! We met ten minutes ago!']], cevap: ['hardly know'],
        tani: { 'know hardly': '{hardly} asıl fiilin önüne geçer: {hardly know}.', 'do not hardly know': '{hardly} zaten olumsuz: {I hardly know him}.', 'know hard': '{hard} “çok, var gücüyle”. Burada {hardly know}.', 'hard know': 'Azlık anlatan {hardly}: {hardly know}.', 'hardly knew': 'Şu anki durum: {hardly know}.' },
        tr: 'Ne? Onu tanımıyorum bile! On dakika önce tanıştık!', neden: '{hardly} + fiil: “neredeyse hiç”.', ipucu: ['“Neredeyse hiç tanımıyorum”: olumsuzluğu tek kelime taşıyor.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki öğretmen aynı öğrenciyi konuşuyor.', diyalog: [['Ali', 'He tried hard to answer.'], ['Nora', 'He hardly tried to answer.']],
        secenek: ['Ali’ye göre çocuk çok uğraştı, Nora’ya göre pek uğraşmadı.', ['Nora’ya göre çocuk çok uğraştı, Ali’ye göre pek uğraşmadı.', '{tried hard}: çok uğraştı. Bunu söyleyen Ali.'], ['İkisine göre de soru çok zordu.', 'Sorunun zorluğundan söz eden yok. İkisi de çabayı anlatıyor.']],
        tr: 'Ali: Cevaplamak için çok uğraştı. Nora: Cevaplamak için pek uğraşmadı.', neden: '{hard} fiilden sonra çabayı büyütür, {hardly} fiilden önce onu sıfırlar.', ipucu: ['Kelime fiilin hangi yanında?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'well', fiil: 'not / feel / well', durum: 'Sofrada herkes ikinci tabağı istiyor, sen çorbayı itiyorsun. Rengin de uçmuş.', diyalog: [['Anne', 'You haven’t eaten anything. What’s wrong?'], ['Sen', 'I ___. I think I’ll lie down.']], cevap: ['don’t feel well', 'am not feeling well', 'don’t feel very well', 'am not feeling very well'],
        tani: { 'not feel well': 'Olumsuz için {don’t}: {I don’t feel well}.', 'do not feel good': 'Bu da söylenir. Sağlık için {well} ile: {don’t feel well}.', 'do not feel myself well': '“Kendimi” İngilizcede söylenmez: {don’t feel well}.', 'am not feel well': 'Ya {don’t feel} ya {am not feeling}.' },
        tr: 'Kendimi iyi hissetmiyorum. Biraz uzanayım.', neden: 'Sağlık söz konusuysa {well} sıfattır: {feel well}.', ipucu: ['Sağlık için “iyi”: {good} değil. “Kendimi” söylenmez.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora spor salonunda sana koçluk yapıyor ve dürüst cevap istiyor: ne kadar çalıştın, ne kadar uyudun, nasıl gidiyor?', diyalog: [['Nora', 'So, how’s the training going?'], ['Sen', '...']],
        olcut: ['Bir {hard} ve bir {hardly}, ikisi de yerinde.', 'Bir {well} ve bir {fast ya da late}.', 'Bir {lately}.'], ornek: 'It’s going well, I think. I’ve worked really hard this week. I ran so fast on Monday that I passed my own bus. But I’ve been tired lately. I go to bed late, and I can hardly get up in the morning. Yesterday I hardly did anything. I sat on the bike and watched the news. Does that count?' },
      { id: 'o5', tur: 'sec', durum: 'Konserden çıktınız. Kapıda üç kişi ve bir güvenlik görevlisi var.', diyalog: [['Sam', 'Was it full?'], ['Mina', 'Full? There was ___ there! The singer learned our names.']],
        secenek: ['hardly anybody', ['hardly nobody', '{hardly} zaten olumsuz: {hardly anybody}.'], ['hard anybody', '{hard} “zor, sert”. Azlık anlatan {hardly}.']],
        tr: 'Dolu mu? Neredeyse kimse yoktu! Şarkıcı adlarımızı öğrendi.', neden: '{hardly} + {anybody}: “neredeyse hiç kimse”.', ipucu: ['İki olumsuz yan yana durmaz.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'late', fiil: 'go to bed / late', durum: 'Kahvaltıda gözlerin yarı kapalı, gevreğin üstüne portakal suyu döktün.', diyalog: [['Deniz', 'Are you all right?'], ['Sen', 'I ___ last night. One more episode, I said. Six times.']], cevap: ['went to bed late', 'went to bed very late', 'went to bed too late'],
        tani: { 'went to bed lately': '{lately} “son zamanlarda”. Geç: {late}.', 'go to bed late': 'Dün gece: {went to bed late}.', 'went late to bed': 'Zarf sona gider: {went to bed late}.', 'went to the bed late': 'Uyumaya giderken {the} yok: {went to bed late}.' },
        tr: 'Dün gece geç yattım. Bir bölüm daha dedim. Altı kere.', neden: '{late} cümlenin sonunda, eksiz: {went to bed late}.', ipucu: ['Dün gece: geçmiş. “Geç” kelimesi ek almıyor.'] },
      { id: 'o7', tur: 'diz', durum: 'Büyükanne mutfakta, elinde yüz yıllık tarif.', tr: 'Neredeyse hiç yemek yapmaz ama yapınca çok iyi yapar.', parca: ['She', 'hardly ever cooks,', 'but', 'she cooks', 'very well.'], sahte: ['hardly never cooks,', 'very good.'],
        neden: '{hardly ever}: “neredeyse hiç”. Fiili anlatan “iyi”: {well}.', ipucu: ['{hardly} yanına {ever} alır. “İyi yapar”da iş anlatılıyor.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dünyanın en tembel süper kahramanısın: şehir seni bekliyor, sen neredeyse hiçbir şey yapmıyorsun ama işler bir şekilde yoluna giriyor. Bir görevini anlat.',
        olcut: ['En az üç {hardly}: {can hardly, hardly ever, hardly any}.', 'En az bir {hard} ve bir {fast}.', '{well} ve {late} de geçti.'], ornek: 'My name is Captain Slow, and I hardly ever work. When the bank called last Friday, I could hardly find my shoes. I arrived late, of course. The robbers had worked hard all night, and they were exhausted. They could hardly stand. I can fly fast, but I don’t like the wind, so I took the bus. I sat down next to them and yawned. I yawn very well. In two minutes all of them were asleep. The police thanked me. I hardly did anything, but I did it well.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Son zamanlarda hayatın nasıl gidiyor? Neyi iyi yapıyorsun, neye neredeyse hiç vakit bulamıyorsun, nerede çok uğraştın?', kariyer: 'Yöneticinle dürüst bir yıl sonu görüşmesi yap: neyi iyi yaptın, nerede çok uğraştın, neye neredeyse hiç vaktin olmadı?',
        olcut: ['Bir {lately} ya da {recently}.', 'Bir {hard}, bir {hardly any / hardly ever}.', 'Bir fiil + {well}.'], ornek: 'I think the year went well. We all worked hard, and the new customers are happy. I speak English better now, but I still can’t write it very well. I’ve been busy lately, so I’ve had hardly any time for training. I came late to two meetings, and I’m sorry about that. One was my own birthday lunch.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Yaşlı bir kaplumbağa ile bir tavşan yeniden yarışıyor, spiker sensin. Kim hızlı, kim çok uğraşıyor, kim neredeyse kıpırdamıyor?',
        olcut: ['En az iki {fast} ve bir {hard}.', 'En az iki {hardly}.', 'Sürpriz bir son.'], ornek: 'And they’re off! The rabbit is running fast, very fast. The tortoise has hardly moved. Is he awake? He’s trying hard, but you can hardly see it. Wait, the rabbit has stopped for a photo. He looks good, but he isn’t running well. There’s hardly anybody left in the stadium now. It’s getting late. And the winner is ... a snail! Nobody noticed him at all.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Mesajlarda {Get well soon}, ekranlarda {Well done!}, filmlerde {I hardly know you} geçer. Üç örnek bul ya da hatırla. Kelime ek almış mı?',
        olcut: ['Gerçek örnekler yakaladım.', '{hard / hardly} ya da {good / well} farkını söyledim.', 'Kendi kartımı yazdım.'], ornek: 'On a card I read: Get well soon. “Well” is about health here. My language app says: Well done! It describes “done”. In a film a woman said: I hardly know you. She doesn’t really know him. My card for my alarm clock: You work hard. I hardly listen.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Your brother’s a good swimmer. Do you swim ___, too?', secenek: ['well', ['good', 'Yüzme işini anlatıyorsun: {swim well}.'], ['goodly', 'İngilizcede bu işi {well} yapar.']], tr: 'Kardeşin iyi bir yüzücü. Sen de iyi yüzer misin?', neden: '{a good swimmer} (isim) ama {swim well} (fiil).' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'hardly', fiil: 'can / hardly / believe', cumle: 'We won! I ___ it!', cevap: ['can hardly believe'], tani: { 'hardly can believe': '{hardly} {can} kelimesinden sonra gelir: {can hardly believe}.', 'cannot hardly believe': '{hardly} zaten olumsuz: {can hardly believe}.', 'can hard believe': 'Azlık anlatan {hardly}: {can hardly believe}.', 'can believe hardly': '{hardly} asıl fiilin önüne geçer: {can hardly believe}.' }, tr: 'Kazandık! İnanamıyorum!', neden: '{can hardly} + fiil: “neredeyse inanamıyorum”.' },
      { id: 'h3', tur: 'sec', cumle: 'I haven’t been sleeping well ___.', secenek: ['lately', ['late', '{late} “geç”. “Son zamanlarda”: {lately}.'], ['last', '{last} “son, geçen”. “Son zamanlarda”: {lately}.']], tr: 'Son zamanlarda iyi uyuyamıyorum.', neden: '{lately} + {have been -ing}: bir süredir böyle.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'fast', fiil: 'fast', cumle: 'Slow down! You’re talking too ___.', cevap: ['fast'], tani: { fastly: 'İngilizcede {fastly} yok: {fast}.', quickly: 'Anlamca olur. Burada {fast} ile, eksiz.', faster: '{too} yanında yalın hâli: {too fast}.' }, tr: 'Yavaş! Çok hızlı konuşuyorsun.', neden: '{fast} tek biçimli.' },
      { id: 'h5', tur: 'sec', cumle: 'We ___ go out in winter. It’s too cold.', secenek: ['hardly ever', ['hardly never', '{hardly} zaten olumsuz: {hardly ever}.'], ['ever hardly', 'Sıra sabit: {hardly ever}.']], tr: 'Kışın neredeyse hiç dışarı çıkmayız. Çok soğuk.', neden: '{hardly ever} = {almost never}.' },
      { id: 'h6', tur: 'diz', tr: 'Kapıyı sert vurdu ama kimse cevap vermedi.', parca: ['He knocked', 'hard,', 'but', 'nobody answered.'], sahte: ['hardly,', 'nobody didn’t answer.'], neden: '{knock hard}: “sert vurmak”. {hardly} “neredeyse hiç” olurdu.' }
    ],

    uret: [
      function () {
        var o = al(AYNI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'well' ? '{good} zarf olunca {well}.' : '{' + o[1] + '} hem sıfat hem zarf, ek almaz.' };
      },
      function () {
        var o = R.sec(HARDLY), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: 'hardly', fiil: o[2], tani: t, cumle: o[0] + '___' + o[5], cevap: [o[1]], tr: o[6], neden: '{hardly} zaten olumsuzdur: “neredeyse hiç, zar zor”.' };
      },
      function () {
        var o = R.sec(ANLAM);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{hard}: çok. {hardly}: neredeyse hiç. {late}: geç. {lately}: son zamanlarda.' };
      }
    ]
  });
})();
