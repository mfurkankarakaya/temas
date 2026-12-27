/* Ünite 6: Past continuous */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  function kur() {
    var k = R.sec(O.kisiler), e = O.eylem(), was = k.be === 'are' ? 'were' : 'was';
    /* Özne I/we ise arayan karşıdaki, değilse sen */
    return { k: k, e: e, was: was, ters: was === 'was' ? 'were' : 'was', ing: T.dil.ing(e.f), z: k.k ? ['When you called', 'Sen aradığında'] : ['When I called', 'Ben aradığımda'] };
  }
  function kisi(x) { return x.k.k ? '' : (x.k.trK || x.k.tr) + ' '; }
  /* Cümle ortasında "my father", "we" */
  function ozne(x) { return /^(My|We)\b/.test(x.k.en) ? x.k.en.charAt(0).toLowerCase() + x.k.en.slice(1) : x.k.en; }
  var NEDEN = 'Telefon çaldığında iş başlamıştı, bitmemişti: {was/were} + {-ing}.';

  T.unite({
    no: 6,
    slogan: 'Tam ortasındayken',
    kesif: {
      tur: 'kesinti',
      giris: 'Ece’nin dün akşamı: yemek, kitap, telefon, uyku. Elektriğin kesildiği saati değiştir. Cümlede ne değişiyor, ne yerinde kalıyor?',
      anlar: [
        { saat: '19.30', ing: 'cooking', son: ' dinner', tr: 'akşam yemeği pişiriyordu' },
        { saat: '20.30', ing: 'reading', son: ' a book', tr: 'kitap okuyordu' },
        { saat: '21.30', ing: 'talking', son: ' on the phone', tr: 'telefonda konuşuyordu' },
        { saat: '23.30', ing: 'sleeping', son: '', tr: 'uyuyordu' }
      ],
      sonuc: 'Işığın sönmesi bir anda olup bitti: {went out}. Ece’nin işi ise o an çoktan başlamıştı ve sürüyordu: {was} + {-ing}. Kısa olay, uzun işin ortasına düştü.'
    },
    ogren: {
      sezdir: 'Dün akşam elektrik kesildi. Bugün herkes birbirine soruyor: “O sırada ne yapıyordun?” {I was having a shower.} Duş başlamıştı, bitmemişti. Karanlık tam ortasına düştü.',
      mantik: [
        'Adı {past continuous}: {was/were} + {-ing}. Geçmişteki belli bir anda **sürmekte olan** işi anlatır. Ünite 1’deki yapının geçmişe taşınmış hâlidir.',
        'Çoğu zaman iki olay yan yana gelir. Arka planda süren uzun iş {was/were + -ing}, araya giren kısa olay past simple olur: {I was cooking when the phone rang.}'
      ],
      kurulum: [
        ['Olumlu', 'I was working. / They were working.', 'I/he/she/it was, you/we/they were'],
        ['Olumsuz', 'She wasn’t listening. / We weren’t sleeping.', 'was/were + not'],
        ['Soru', 'Were you sleeping? / What was he doing?', 'was/were öznenin önünde']
      ],
      kullanim: [
        { ad: 'Belli bir anda süren iş', ac: 'O andan önce başladı, o anda bitmemişti.', gunluk: [['At nine o’clock I was putting the children to bed.', 'Saat dokuzda çocukları yatırıyordum.'], ['What were you doing at midnight?', 'Gece yarısı ne yapıyordun?']], kariyer: [['At this time yesterday we were presenting the project.', 'Dün bu saatlerde projeyi sunuyorduk.'], ['She wasn’t working on Friday afternoon.', 'Cuma öğleden sonra çalışmıyordu.']] },
        { ad: 'Araya giren olay', ac: '{while} çoğunlukla süren işin, {when} çoğunlukla kısa olayın önüne gelir.', gunluk: [['I burnt my hand while I was making tea.', 'Çay yaparken elimi yaktım.'], ['We were crossing the road when it started to snow.', 'Kar başladığında karşıya geçiyorduk.']], kariyer: [['The computer crashed while I was saving the file.', 'Dosyayı kaydederken bilgisayar çöktü.'], ['He was talking to a client when the manager came in.', 'Müdür içeri girdiğinde bir müşteriyle konuşuyordu.']] },
        { ad: 'Süren iş mi, bütün iş mi?', ac: '{was walking}: yolun ortasında. {walked}: yolun tamamı. Bir olay ötekinin **arkasından** geldiyse ikisi de past simple olur.', gunluk: [['We were eating when Ali arrived.', 'Ali geldiğinde yiyorduk. (Yemek başlamıştı.)'], ['We ate when Ali arrived.', 'Ali gelince yedik. (Önce geldi, sonra yedik.)']], kariyer: [['I was writing the report when you called.', 'Sen aradığında raporu yazıyordum. (Yarımdı.)'], ['I wrote the report yesterday.', 'Raporu dün yazdım. (Bitti.)']] },
        { ad: 'Durum fiilleri burada da yalın', ac: 'Ünite 4’teki fiiller geçmişte de normalde {-ing} almaz.', gunluk: [['I was enjoying the walk, but the children wanted to go home.', 'Yürüyüşün tadını çıkarıyordum ama çocuklar eve gitmek istiyordu.']], kariyer: [['Everyone was talking, but nobody knew the answer.', 'Herkes konuşuyordu ama kimse cevabı bilmiyordu.']] }
      ],
      yazim: [
        ['make → was making, run → was running, lie → was lying', '-ing yazım kuralları Ünite 1 ile aynı.']
      ],
      tuzaklar: [
        { yanlis: 'I was cook when you called.', dogru: 'I was cooking when you called.', neden: '{was} tek başına “-yordu” demek değildir. “Sürüyordu” anlamı {-ing} ile tamamlanır.' },
        { yanlis: 'What did you doing at nine?', dogru: 'What were you doing at nine?', neden: 'Süren işin sorusunu {did} değil {were} kurar.' },
        { yanlis: 'They was playing outside.', dogru: 'They were playing outside.', neden: 'Türkçede “oynuyordu” çoğul için de olur. İngilizcede {they} her zaman {were} ister.' },
        { yanlis: 'While I was walking, I was seeing a fox.', dogru: 'While I was walking, I saw a fox.', neden: 'Yürüyüş sürüyordu, tilkiyi görmek bir anda oldu. Araya giren kısa olay past simple olur.' },
        { yanlis: 'I was knowing him well.', dogru: 'I knew him well.', neden: '“Tanıyordum” kulağa süren iş gibi gelir. {know} durum fiilidir, geçmişte de {-ing} almaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'When I came home, Ece was cooking.', durum: 'Kapıdan girdiğin an mutfakta ne vardı?', secenekTr: true,
        secenek: ['Yemek işi başlamıştı ve sürüyordu.', ['Ece yemeğe ben geldikten sonra başladı.', 'O zaman {Ece cooked} denirdi: önce geldim, sonra pişirdi.'], ['Yemek çoktan hazırdı, Ece işini bitirmişti.', '{was cooking} işin bitmediğini söyler. O an hâlâ ocağın başındaydı.']],
        tr: 'Eve geldiğimde Ece yemek pişiriyordu.', neden: '{came} kısa olay, {was cooking} o anda süren iş.', ipucu: ['Hangi fiilde {-ing} duydun?', '{was} + {-ing}: o anda ortasındaydı.'] },
      { id: 'n2', tur: 'diz', durum: 'Gece gürültüyü duymadığını açıklıyorsun.', tr: 'Saat birde uyuyordum.', parca: ['At one o’clock', 'I', 'was', 'sleeping.'], sahte: ['were'], alternatif: ['I was sleeping at one o’clock'],
        neden: '{I} ile {was}, sonra {-ing}: o anda uyku sürüyordu.', ipucu: ['Zaman ifadesiyle başlayabilirsin.', '{I} ile {was} mı, {were} mü?'] },
      { id: 'n3', tur: 'sec', durum: 'Sırılsıklam eve geldin.', cumle: 'I ___ home when the rain started.',
        secenek: ['was walking', ['were walking', '{were}, {you/we/they} içindir. {I} ile {was} gelir.'], ['was walk', '{was} tamam ama fiil {-ing} almamış.']],
        tr: 'Yağmur başladığında eve yürüyordum.', neden: 'Yürüyüş sürüyordu, yağmur araya girdi.', ipucu: ['Yağmur başladığında yürüyüş bitmiş miydi?', '{I} + {was} + {-ing}.'] },
      { id: 'n4', tur: 'yaz', zaman: 'gecmisSurer', kok: 'listen', durum: 'Dün gece dokuzda komşun kapını çaldı, duymadın. O sırada kulaklıkla müzik dinliyordun.', cumle: 'Sorry, I didn’t hear you. I ___ to music.', cevap: ['was listening'],
        tr: 'Kusura bakma, seni duymadım. Müzik dinliyordum.', neden: 'Kapı çaldığında müzik sürüyordu: {was listening}.', ipucu: ['Kapı çaldığı anda süren bir iş var.', '{I} + {was} + {listen}{-ing}.'] },
      { id: 'n5', tur: 'sec', durum: 'Dün gece sekizde sokakta büyük bir gürültü oldu. Komşuna soruyorsun.', cumle: 'What ___ at eight o’clock last night?',
        secenek: ['were you doing', ['did you doing', '{did} yanına {-ing} gelmez. Süren işi {were} sorar.'], ['was you doing', '{you} ile {was} değil {were} gelir.']],
        tr: 'Dün gece saat sekizde ne yapıyordun?', neden: 'Belli bir anda süren iş soruluyor: {were} + özne + {-ing}.', ipucu: ['“Yapıyordun” o anda süren bir iş.', 'Soruda {were} öznenin önüne geçer.'] },
      { id: 'n6', tur: 'diz', durum: 'Parmağındaki yara bandını soranlara anlatıyorsun.', tr: 'Yemek yaparken parmağımı kestim.', parca: ['I cut', 'my finger', 'while', 'I was', 'cooking.'], sahte: ['cooked.'], alternatif: ['While I was cooking I cut my finger'],
        neden: 'Kesik bir anda oldu: {cut}. Yemek yapma işi sürüyordu: {was cooking}.', ipucu: ['Kısa olay hangisi: kesmek mi, pişirmek mi?', '{while}’dan sonra süren iş gelir.'] },
      { id: 'n7', tur: 'yaz', zaman: 'gecmisSurer', kok: 'look', fiil: 'not / look', durum: 'Küçük bir kazaya tanık oldun. O sırada şoför yola bakmıyordu.', cumle: 'The driver ___ at the road when it happened.', cevap: ['wasn’t looking', 'was not looking'],
        tr: 'Olay olduğunda şoför yola bakmıyordu.', neden: 'O anda süren hâl: {wasn’t} + {-ing}.', ipucu: ['{The driver} = {he/she}: {was} mı, {were} mü?', 'Olumsuz: {was} + {not} + {-ing}.'] },
      { id: 'n8', tur: 'sec', durum: 'Öğle yemeğinin ortasında bir ses.', cumle: 'We were having lunch when someone ___ on the door.',
        secenek: ['knocked', ['knock', 'Yalın biçim geçmişi göstermiyor. {were having} olayın geçmişte olduğunu söylüyor.'], ['was knock', '{was} ile yalın fiil yan yana gelmez.']],
        tr: 'Biri kapıyı çaldığında öğle yemeği yiyorduk.', neden: 'Araya giren kısa olay past simple: {knocked}.', ipucu: ['Süren iş zaten verilmiş: {were having}.', 'Kapının çalınması kısa bir olay.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'gecmisSurer', kok: 'wash', durum: 'Nora seni yedide aradı, açmadın. O sırada arabayı yıkıyordun.', diyalog: [['Nora', 'I called you at seven, but you didn’t answer.'], ['Sen', 'Sorry! I ___ the car.'], ['Nora', 'No problem.']], cevap: ['was washing'],
        tr: 'Kusura bakma! Arabayı yıkıyordum.', neden: 'Telefon çaldığında yıkama başlamış, henüz bitmemişti. O anda süren iş {was} + {-ing} ile söylenir.', ipucu: ['Saat yedide işin neresindeydin?'] },
      { id: 'o2', tur: 'yaz', zaman: 'gecmisSurer', kok: 'do', fiil: 'I / do', durum: 'Sam seni parkta görmüş ama sen onu görmemişsin. Ne yaptığını sor.', diyalog: [['Sam', 'I saw you in the park yesterday.'], ['Sen', 'Really? What ___?'], ['Sam', 'You were feeding the ducks.']], cevap: ['was I doing'],
        tr: 'Gerçekten mi? Ne yapıyordum?', neden: 'Sam’in cevabı {were feeding}. Soru da aynı yapıda: {was I doing}.', ipucu: ['Sam cevabında hangi yapıyı kullandı? Öznen {I}.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Ali geldiğinde tabaklar yarılanmıştı. İki arkadaşın hangi cümlenin bunu anlattığını tartışıyor.', diyalog: [['Ece', 'When Ali arrived, we had dinner.'], ['Deniz', 'When Ali arrived, we were having dinner.']],
        secenek: ['Deniz’in cümlesi: yemek başlamıştı, sürüyordu.', ['Ece’nin cümlesi: olay geçmişte, {had} yeter.', 'Ece’nin cümlesi doğru İngilizce ama başka bir şey anlatır: önce Ali geldi, sonra sofraya oturdunuz.'], ['Fark yok, ikisi aynı şeyi söylüyor.', 'Sıra değişiyor. Birinde yemek Ali’den sonra, ötekinde Ali’den önce başlıyor.']],
        tr: 'Ali geldiğinde akşam yemeği yiyorduk.', neden: '{were having}: o anda ortasında. {had}: gelişinin ardından.', ipucu: ['Ali kapıdan girdiğinde yemek başlamış mıydı?'] },
      { id: 'o4', tur: 'uret', kontrol: 'gecmisSurer', enAz: 3, durum: 'Nora bir hikâye başlattı. Sahneyi sen kur: çevrede neler oluyordu, sonra ne oldu?', diyalog: [['Nora', 'It was a dark evening, and it was raining.'], ['Sen', '...']],
        olcut: ['En az iki iş arka planda sürüyordu ({was/were + -ing}).', 'Araya giren olay past simple.', '{when} veya {while} kullandım.'], ornek: 'I was waiting at the bus stop, and two men were talking under a tree. Suddenly a small dog ran into the road. A taxi stopped just in time.' },
      { id: 'o5', tur: 'sec', durum: 'Kerem’le çocukluktan tanışıyorsunuz.', diyalog: [['Nora', 'Were you and Kerem friends at school?'], ['Sen', 'Yes, I ___ him very well then.']],
        secenek: ['knew', ['was knowing', '{know} durum fiili. Geçmişte de normalde {-ing} almaz.'], ['know', '{then} geçmişi gösteriyor. Fiil de geçmişte olmalı.']],
        tr: 'Evet, o zamanlar onu çok iyi tanıyordum.', neden: '“Tanıyordum” bir durum. Süren iş gibi duyulsa da past simple olur.', ipucu: ['{know} Ünite 4’teki fiillerden biriydi.'] },
      { id: 'o6', tur: 'yaz', zaman: 'gecmisSurer', kok: 'watch', durum: 'Dün akşam filmin tam ortasında elektrik kesildi.', diyalog: [['Sen', 'Did you see the end of the film?'], ['Ece', 'No! We ___ it when the lights went out.']], cevap: ['were watching'],
        tr: 'Hayır! Işıklar söndüğünde izliyorduk.', neden: 'Film yarıda kaldı: {we} + {were} + {-ing}.', ipucu: ['Film bitmiş miydi? Özne {we}.'] },
      { id: 'o7', tur: 'diz', durum: 'Gece geç aradığı için özür dileyen arkadaşını rahatlatıyorsun.', tr: 'Sen aradığında uyumuyordum.', parca: ['I', 'wasn’t', 'sleeping', 'when', 'you called.'], sahte: ['didn’t'], alternatif: ['When you called I wasn’t sleeping'],
        neden: 'O anda süren hâlin olumsuzu: {wasn’t} + {-ing}. Arama ise kısa olay: {called}.', ipucu: ['{-ing} alan fiilin olumsuzunu hangisi kurar: {didn’t} mı, {wasn’t} mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', kontrol: 'gecmisSurer', enAz: 4, durum: 'Dün akşamdan dört saat seç (örneğin 18.00, 20.00, 22.00, 24.00). O anlarda ne yapıyordun? Sen ya da evdekiler. Önce sesli söyle.',
        olcut: ['Her cümlede bir saat var.', '{was} ve {were} özneye uyuyor.', 'En az birinde özne {I} değil.'], ornek: 'At six o’clock I was driving home. At eight my wife was reading and the children were drawing. At ten I was washing the dishes. At midnight everybody was sleeping.' },
      { id: 'z2', tur: 'uret', kontrol: 'gecmisSurer', enAz: 4, gunluk: 'Başına gelen küçük bir kazayı veya komik bir anı anlat: ne yapıyordun, araya ne girdi, sonra ne oldu?', kariyer: 'Bir toplantı, sunum veya mesai sırasında yaşanan beklenmedik bir olayı anlat: ne yapıyordunuz, ne oldu, nasıl devam ettiniz?',
        olcut: ['Arka plan {was/were + -ing}, olay past simple.', 'Olaydan sonrakileri sırayla past simple ile anlattım.', 'Hikâyeyi bir kez bakmadan söyledim.'], ornek: 'I was carrying a big cake into the room when I stepped on a toy car. The cake flew onto the sofa. Everyone laughed. We ate it with spoons.' },
      { id: 'z3', tur: 'uret', kontrol: 'gecmisSurer', enAz: 4, durum: 'Tanıksın. Dün bulunduğun bir yeri (durak, market, okul, ofis) gözünün önüne getir. Birisi soruyor: “Sen oradayken kim ne yapıyordu?” Sahneyi anlat, sonra gördüğün kısa bir olayı ekle.',
        olcut: ['En az üç kişi ya da şey sürmekte olan bir iş yapıyordu.', 'Bir kısa olay ekledim.', 'Durum fiillerine {-ing} eklemedim.'], ornek: 'A woman was choosing tomatoes. Two boys were looking at the sweets. The cashier was counting money. Then an old man dropped his bag, and I helped him.' },
      { id: 'z4', tur: 'uret', kontrol: 'gecmisSurer', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir film, dizi, oyun, şarkı ya da haberde {was} veya {were} + {-ing} geçen bir cümle bul. Bulamazsan bildiğin bir film sahnesini anlat: kahraman ne yapıyordu, ne oldu?',
        olcut: ['Süren işi ve araya giren olayı ayırdım.', 'Olayı past simple ile söyledim.', 'Aynı kalıbı kendi günümden bir olaya uyguladım.'], ornek: 'She was sleeping in the garden when a white rabbit ran past. I was drinking tea when my cat jumped on the table.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The children ___ when I looked into their room last night.', secenek: ['were sleeping', ['was sleeping', '{The children} = {they}. {they} ile {were} gelir.'], ['are sleeping', '{last night} geçmişte. {are} yerine {were} gelir.'], ['were sleep', 'Fiil {-ing} almamış.']], tr: 'Dün gece odalarına baktığımda çocuklar uyuyordu.', neden: 'Baktığın anda uyku sürüyordu.' },
      { id: 'h2', tur: 'yaz', zaman: 'gecmisSurer', kok: 'drive', durum: 'Telefon çaldığında direksiyondaydın.', cumle: 'Sorry, I couldn’t answer. I ___ when you called.', cevap: ['was driving'], tr: 'Kusura bakma, açamadım. Sen aradığında araba kullanıyordum.', neden: 'Arama, sürüşün ortasına düştü.' },
      { id: 'h3', tur: 'sec', cumle: 'When the film ended, everyone ___ up and left the cinema.', secenek: ['stood', ['was standing', 'Olaylar art arda: film bitti, kalktılar, çıktılar. Süren iş değil.'], ['stand', 'Yalın biçim geçmişi göstermiyor.'], ['was stand', '{was} ile yalın fiil yan yana gelmez.']], tr: 'Film bitince herkes ayağa kalktı ve sinemadan çıktı.', neden: 'Arka arkaya olan olaylar past simple ile dizilir.' },
      { id: 'h4', tur: 'yaz', zaman: 'gecmisSurer', kok: 'snow', durum: 'Sabah dışarı çıktığınızda kar sürüyordu.', cumle: 'It ___ when we left the house, so we walked slowly.', cevap: ['was snowing'], tr: 'Evden çıktığımızda kar yağıyordu, biz de yavaş yürüdük.', neden: 'Çıktığınız anda kar sürüyordu: {it} + {was}.' },
      { id: 'h5', tur: 'sec', cumle: 'You looked upset at lunch. Why ___?', secenek: ['were you crying', ['did you crying', '{did} yanına {-ing} gelmez.'], ['you were crying', 'Bu düz cümle sırası. Soruda {were} öne geçer.'], ['was you crying', '{you} ile {was} değil {were} gelir.']], tr: 'Öğle yemeğinde üzgün görünüyordun. Neden ağlıyordun?', neden: 'Soru sırası: soru kelimesi + {were} + özne + {-ing}.' },
      { id: 'h6', tur: 'diz', tr: 'Telefon çaldığında bahçede çalışıyordu.', parca: ['She', 'was', 'working', 'in the garden', 'when', 'the phone rang.'], sahte: ['did'], alternatif: ['When the phone rang she was working in the garden'], neden: 'Süren iş {was working}, araya giren kısa olay {rang}.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'gecmisSurer', kok: x.e.f, cumle: x.z[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + '.', cevap: [x.was + ' ' + x.ing], tr: x.z[1] + ' ' + kisi(x) + O.tr.surerdi(x.e, x.k.k) + '.', neden: NEDEN };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: x.z[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + '.',
          secenek: [x.was + ' ' + x.ing, [x.ters + ' ' + x.ing, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.was + '} uyar.'], [x.was + ' ' + x.e.f, 'Fiil {-ing} almamış.'], [x.k.be + ' ' + x.ing, 'Arama geçmişte kaldı. {' + x.k.be + '} yerine {' + x.was + '} gelir.']],
          tr: x.z[1] + ' ' + kisi(x) + O.tr.surerdi(x.e, x.k.k) + '.', neden: NEDEN };
      },
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'gecmisSurer', kok: x.e.f, fiil: 'not / ' + x.e.f, cumle: x.z[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + '.', cevap: [x.was + 'n’t ' + x.ing], tr: x.z[1] + ' ' + kisi(x) + O.tr.surerdiDegil(x.e, x.k.k) + '.', neden: 'O anda süren hâlin olumsuzu: {' + x.was + 'n’t} + {-ing}.' };
      }
    ]
  });
})();
