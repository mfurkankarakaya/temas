/* Ünite 59: prefer, would prefer, would rather */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [birinci iş, devam1, ikinci iş, devam2, TR] */
  var YEGLE = {
    gunluk: [['walk', '', 'take', ' the bus', 'Otobüse binmektense yürümeyi yeğlerim.'], ['cook', ' at home', 'eat', ' out', 'Dışarıda yemektense evde pişirmeyi yeğlerim.'], ['read', ' a book', 'watch', ' TV', 'Televizyon izlemektense kitap okumayı yeğlerim.'], ['swim', ' in a lake', 'swim', ' in a pool', 'Havuzda yüzmektense gölde yüzmeyi yeğlerim.']],
    kariyer: [['talk', ' on the phone', 'write', ' emails', 'E-posta yazmaktansa telefonda konuşmayı yeğlerim.'], ['work', ' in a team', 'work', ' alone', 'Yalnız çalışmaktansa ekiple çalışmayı yeğlerim.'], ['start', ' early', 'finish', ' late', 'Geç bitirmektense erken başlamayı yeğlerim.'], ['draw', ' on paper', 'use', ' a tablet', 'Tablet kullanmaktansa kâğıda çizmeyi yeğlerim.']]
  };
  /* [teklif, fiil, devam, olumsuz mu, TR teklif, TR cevap] */
  var SIMDI = {
    gunluk: [['Shall we go out?', 'stay', ' at home tonight', 0, 'Çıkalım mı?', 'Bu gece evde kalmayı yeğlerim.'], ['Shall I drive?', 'walk', '. It’s a lovely evening', 0, 'Arabayı ben mi kullanayım?', 'Yürümeyi yeğlerim. Çok güzel bir akşam.'], ['Tell me what happened!', 'talk', ' about it now', 1, 'Ne oldu, anlat!', 'Şimdi bundan söz etmek istemem.'], ['Do you want to see the photos?', 'wait', ' for Ece', 0, 'Fotoğrafları görmek ister misin?', 'Ece’yi beklemeyi yeğlerim.']],
    kariyer: [['Shall we meet at eight?', 'start', ' a bit later', 0, 'Sekizde buluşalım mı?', 'Biraz daha geç başlamayı yeğlerim.'], ['Will you sign it today?', 'sign', ' anything before Friday', 1, 'Bugün imzalar mısınız?', 'Cumadan önce bir şey imzalamak istemem.'], ['Shall I send an email?', 'speak', ' to them face to face', 0, 'E-posta mı göndereyim?', 'Onlarla yüz yüze konuşmayı yeğlerim.'], ['Can we use your photo?', 'be', ' on the website', 1, 'Fotoğrafını kullanabilir miyiz?', 'Sitede yer almak istemem.']]
  };
  /* [soru, kişi, fiil, geçmişi, olumsuz mu, devam, TR] */
  var BASKASI = [['Shall I tell Mum?', 'you', 'tell', 'didn’t tell', 'don’t tell', 'her yet', 'Anneme söyleyeyim mi? Henüz söylemesen daha iyi.'], ['Can I call you at midnight?', 'you', 'call', 'called', 'call', 'before ten', 'Seni gece yarısı arayabilir miyim? Saat ondan önce arasan daha iyi.'], ['Sam wants to come by bike.', 'he', 'come', 'came', 'comes', 'by bus', 'Sam bisikletle gelmek istiyor. Otobüsle gelse daha iyi.'], ['The children want to paint the door!', 'they', 'paint', 'painted', 'paint', 'on paper', 'Çocuklar kapıyı boyamak istiyor! Kâğıda boyasalar daha iyi.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 59,
    slogan: 'Onu değil, bunu yeğlerim',
    kesif: {
      tur: 'tablo',
      giris: 'İki seçenek: deniz ve dağ. Üç kalıpla aynı tercihi söyle. İki seçeneğin **arasındaki** küçük kelimeye ve fiillerin biçimine bak.',
      gruplar: [['Tercihin', ['Yüzmek', 'Tırmanmak']], ['Kalıp', ['prefer', 'would prefer', 'would rather']]],
      kur: function (s) {
        var a = [['swimming', 'to swim', 'swim'], ['climbing', 'to climb', 'climb']], x = a[s[0]][s[1]], y = a[1 - s[0]], tr = [['Yüzmeyi tırmanmaya yeğlerim (genelde).', 'Tırmanmaktansa yüzmeyi yeğlerim (bu kez).', 'Tırmanacağıma yüzerim (bu kez).'], ['Tırmanmayı yüzmeye yeğlerim (genelde).', 'Yüzmektense tırmanmayı yeğlerim (bu kez).', 'Yüzeceğime tırmanırım (bu kez).']][s[0]][s[1]];
        return [
          { parca: ['I prefer ', [x, 'p-ing'], ' ', ['to', 'p-be'], ' ', [y[0], 'p-s'], '.'], tr: tr },
          { parca: ['I’d prefer ', [x, 'p-ing'], ' ', ['rather than', 'p-be'], ' ', [y[2], 'p-s'], '.'], tr: tr },
          { parca: ['I’d rather ', [x, 'p-ing'], ' ', ['than', 'p-be'], ' ', [y[2], 'p-s'], '.'], tr: tr }
        ][s[1]];
      },
      sonuc: 'Her kalıbın kendi bağı var: {prefer ... to}, {would prefer to ... rather than}, {would rather ... than}. {would rather} en kısası: arkasında **yalın fiil**, {to} yok.'
    },
    ogren: {
      sezdir: '“Sinemaya gidelim mi?” Koltuk sıcak, battaniye yumuşak. “Evde kalsam daha iyi.” {I’d rather stay at home.} Ne “hayır” dedin ne de bahane uydurdun. {I’d rather}, kapıyı yüzüne çarpmadan tercihini söylemenin yolu.',
      mantik: [
        '**Genel** tercih: {I prefer tea to coffee. I prefer walking to driving.} Arada {than} değil {to} var. **Belirli bir an** için: {I’d prefer to walk} ya da aynı anlamda {I’d rather walk}. {would rather} yanında yalın fiil gelir; olumsuzu {I’d rather not}.',
        'Bir **başkasının** ne yapmasını yeğlediğini söylerken fiil geçmiş biçime girer ama anlam geçmiş değildir: {I’d rather you came tomorrow.} “Yarın gelsen daha iyi.” {if} ve {wish} ünitelerindeki geri adımın aynısı. Olumsuzu {I’d rather you didn’t}.'
      ],
      kurulum: [
        ['Genelde yeğlerim', 'I prefer cats to dogs.', 'prefer + isim/-ing + to + isim/-ing'],
        ['Bu kez yeğlerim', 'I’d prefer to stay here.', 'would prefer + to + yalın fiil'],
        ['Yapsam daha iyi', 'I’d rather go by train.', 'would rather + yalın fiil'],
        ['Yapmasam daha iyi', 'I’d rather not say.', 'would rather not + yalın fiil'],
        ['Sen yapsan daha iyi', 'I’d rather you drove.', 'would rather + kişi + past']
      ],
      kullanim: [
        { ad: 'prefer ... to ...', ac: 'Genel zevk. Bağ kelimesi {to}.', gunluk: [['I prefer summer to winter.', 'Yazı kışa yeğlerim.'], ['Ece prefers cooking to washing up.', 'Ece yemek yapmayı bulaşık yıkamaya yeğler.']], kariyer: [['Most clients prefer calling to writing.', 'Müşterilerin çoğu aramayı yazmaya yeğler.']] },
        { ad: 'would prefer (to)', ac: 'Bu kez, bu durumda. Biraz daha resmî.', gunluk: [['Would you prefer tea or coffee?', 'Çay mı istersiniz, kahve mi?']], kariyer: [['We’d prefer to pay by card.', 'Kartla ödemeyi yeğleriz.']] },
        { ad: 'would rather ... than', ac: 'Bu kez, konuşma dili.', gunluk: [['I’d rather walk than wait for the bus.', 'Otobüs bekleyeceğime yürürüm.'], ['Would you rather sit inside or outside?', 'İçeride mi otursak, dışarıda mı?']], kariyer: [['She’d rather work at night.', 'Gece çalışmayı yeğler.']] },
        { ad: 'would rather not', ac: 'Neden vermeden “yapmasam daha iyi” dersin; düz bir {no}’dan yumuşaktır.', gunluk: [['“How old are you?” “I’d rather not say.”', '“Kaç yaşındasınız?” “Söylemesem daha iyi.”']], kariyer: [['I’d rather not talk about money by email.', 'Para konusunu e-postayla konuşmasak daha iyi.']] },
        { ad: 'would rather + kişi', ac: 'Fiil geçmiş biçimde, anlam şimdi ya da gelecek.', gunluk: [['I’d rather you didn’t smoke in here.', 'Burada sigara içmesen daha iyi.']], kariyer: [['They’d rather we started on Monday.', 'Pazartesi başlamamızı yeğliyorlar.']] }
      ],
      yazim: [
        ['prefer → preferred, preferring', 'Vurgu sonda, r ikizleşir.'],
        ['I’d rather = I would rather', '’d burada hep would.']
      ],
      tuzaklar: [
        { yanlis: 'I prefer tea than coffee.', dogru: 'I prefer tea to coffee.', neden: '“-den daha çok” derken {than} akla gelir. {prefer} ise {to} ile bağlanır: “kahve**ye** yeğlerim”.' },
        { yanlis: 'I’d rather to stay at home.', dogru: 'I’d rather stay at home.', neden: '{would rather} yanında {to} yok, yalın fiil var.' },
        { yanlis: 'I’d rather don’t go.', dogru: 'I’d rather not go.', neden: 'Olumsuzu yalnızca {not} kurar: {I’d rather not go}.' },
        { yanlis: 'I’d rather you come tomorrow.', dogru: 'I’d rather you came tomorrow.', neden: '“Yarın gelsen”deki “-sen” burada geçmiş biçimle kurulur: {you came}.' },
        { yanlis: 'I prefer drive to walk.', dogru: 'I prefer driving to walking.', neden: '{prefer ... to ...} iki işi de isim gibi tartar: iki yanda da {-ing}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’d rather not go out tonight.', durum: 'Mina’yı konsere çağırdın. Telefonda böyle dedi. Ne demek istedi?', secenekTr: true,
        secenek: ['Bu gece evde kalmak istiyor.', ['Bu gece mutlaka çıkmak istiyor.', '{rather not}: çıkmamayı yeğliyor.'], ['Geceleri dışarı çıkmaktan hiç hoşlanmıyor.', '{I’d rather} yalnızca bu gece için. Genel zevk {I don’t like} olurdu.']],
        tr: 'Bu gece çıkmasam daha iyi.', neden: '{I’d rather not}: kibar bir hayır, yalnızca bu kez.', ipucu: ['{not} duydun mu?', '{tonight}: tek bir gece.'] },
      { id: 'n2', tur: 'sec', durum: 'Kerem’in evinde yedi kedi var, köpek yok.', cumle: 'Kerem prefers cats ___ dogs.',
        secenek: ['to', ['than', '{prefer} {than} ile değil {to} ile bağlanır: “köpeklere yeğler”.'], ['from', '“-den” gibi düşünme. Bağ kelimesi {to}.']],
        tr: 'Kerem kedileri köpeklere yeğler.', neden: '“Kediyi köpeğe yeğliyor” derken Türkçede de “-e” var. {prefer} geride kalan şeyi {to} ile söyler, {than} ile değil.', ipucu: ['“Köpeklere yeğler”: “-e” ekinin karşılığı hangisi?', '{than} bu fiille gelmez.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'stay', fiil: 'would rather / stay', durum: 'Dışarıda dolu yağıyor. Sam “Haydi yürüyüşe!” diyor.', cumle: 'In this weather? I ___ in bed!', cevap: ['would rather stay'],
        tani: { 'would rather to stay': '{would rather} yanında {to} yok: {would rather stay}.', 'would rather staying': 'Yalın fiil gerekir: {would rather stay}.', 'rather stay': '{would} eksik: {would rather stay}.', 'prefer to stay': 'Doğal, ama kalıp {would rather}: {would rather stay}.' },
        tr: 'Bu havada mı? Yatakta kalmayı yeğlerim!', neden: 'Bu havada, bu kez evde kalmayı seçiyorsun. {would rather} yanında fiil yalın kalır, {to} almaz.', ipucu: ['{to} gerekmeyen kalıp.', '{would} + {rather} + yalın fiil.'] },
      { id: 'n4', tur: 'diz', durum: 'Uçak ucuz ama Ece pencereden köyleri izlemek istiyor.', tr: 'Ece uçmaktansa trenle gitmeyi yeğler.', parca: ['Ece would', 'rather', 'go by train', 'than', 'fly.'], sahte: ['to', 'flying.'],
        neden: 'İki yolculuğu tartıyor. {would rather} yanında da {than} arkasında da fiil yalın kalır.', ipucu: ['{rather} hangi kelimeyle bağlanır?', 'İki fiil de yalın.'] },
      { id: 'n5', tur: 'sec', durum: 'Bir anket: boş zamanında ne yaparsın?', cumle: 'I prefer reading to ___ TV.',
        secenek: ['watching', ['watch', 'Bu {to} bir edat. İki yan da {-ing}: {reading to watching}.'], ['watched', '{to} edatından sonra {-ing} gelir: {watching}.']],
        tr: 'Kitap okumayı televizyon izlemeye yeğlerim.', neden: '{prefer} + {-ing} + {to} + {-ing}: terazinin iki kefesi eşit.', ipucu: ['İlk iş hangi biçimde: {reading}.', 'İkinci iş de aynı biçimde.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'come', fiil: 'you / come', durum: 'Temizlik var, ev ters dönmüş. Kuzenin “Bugün uğrarım” diyor.', cumle: 'I’d rather ___ tomorrow. The house is a mess!', cevap: ['you came'],
        tani: { 'you come': 'Başkası için geçmiş biçim gerekir: {you came}.', 'you to come': '{would rather} + kişi + geçmiş biçim: {you came}.', 'you will come': '{will} değil geçmiş biçim: {you came}.', came: 'Gelecek olan kuzenin: {you came}.', 'you coming': '{would rather} + kişi + geçmiş biçim: {you came}.' },
        tr: 'Yarın gelsen daha iyi. Ev darmadağın!', neden: '{would rather} + kişi + geçmiş biçim. Anlam yarın.', ipucu: ['“Gelsen”: hayalî bir geri adım.', '{you} + ikinci biçim.'] },
      { id: 'n7', tur: 'sec', durum: 'Gazeteci ünlü aktöre evliliğini soruyor.', cumle: 'I’d rather ___ about that.',
        secenek: ['not talk', ['don’t talk', '{would rather} olumsuzu yalnızca {not} alır: {not talk}.'], ['not to talk', '{would rather} yanında {to} yok: {not talk}.']],
        tr: 'Bundan söz etmesem daha iyi.', neden: 'Gazeteciye “konuşmasam daha iyi” diyor. {not} sona, fiilin hemen önüne gelir.', ipucu: ['{to} yok, {do} da yok.', '{rather} + {not} + ...'] },
      { id: 'n8', tur: 'diz', durum: 'Lokantanın kapısında garson iki elini iki yana açıyor.', tr: 'İçeride oturmayı mı yeğlersiniz?', parca: ['Would', 'you', 'prefer', 'to sit', 'inside?'], sahte: ['sit', 'Do'],
        neden: 'Bu kez, bu akşam: {Would you prefer to ... ?}', ipucu: ['Tek bir akşam için: hangi yardımcı?', '{prefer} + {to} + yalın fiil.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'you / not / do', durum: 'Kardeşin gitarını kapmış, telleri çekiştiriyor.', diyalog: [['Kardeşin', 'Can I change the strings?'], ['Sen', 'I’d rather ___. They’re new!']], cevap: ['you didn’t', 'you did not do it', 'you didn’t do it', 'you didn’t do that'],
        tani: { 'you do not': 'Başkası için geçmiş biçim: {you didn’t}.', 'not you do': 'Önce kişi, sonra {didn’t}: {you didn’t}.', 'you not do': 'Olumsuzu {didn’t} kurar: {you didn’t}.', 'you do not do it': 'Başkası için geçmiş biçim: {you didn’t}.' },
        tr: 'Değiştirmesen daha iyi. Daha yeniler!', neden: '{I’d rather you didn’t}: “yapmasan iyi olur”.', ipucu: ['Kişi + {did} fiilinin olumsuzu.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki misafir, aynı soru: “Tea or coffee?”', diyalog: [['Nora', 'I prefer coffee.'], ['Sam', 'I’d prefer coffee, please.']],
        secenek: ['Nora genel zevkini söylüyor, Sam şu an kahve istiyor.', ['Sam genel zevkini söylüyor, Nora şu an kahve istiyor.', '{I’d prefer} = {I would prefer}: bu kez için bir istek. Bu Sam’in cümlesi.'], ['İkisi de çay içmek istiyor.', 'İkisi de {coffee} dedi. Fark {would} kelimesinde.']],
        tr: 'Nora: Kahveyi yeğlerim (hep). Sam: Kahve alayım lütfen (şimdi).', neden: '{I prefer} her zamanki zevki söyler. {I’d prefer} ise yalnızca bu seferki seçimi.', ipucu: ['{like} ile {would like} farkını hatırla.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'wait', fiil: 'than / wait', durum: 'Otobüs tabelasında “45 dakika” yazıyor. Ev iki kilometre ötede.', diyalog: [['Mina', 'Shall we wait?'], ['Sen', 'No way. I’d rather walk ___ here for ages.']], cevap: ['than wait'],
        tani: { 'to wait': '{would rather} {than} ile bağlanır: {than wait}.', 'than waiting': '{would rather} iki yanda da yalın fiil ister: {than wait}.', 'than to wait': '{to} gerekmez: {than wait}.', 'to waiting': 'O bağ {prefer} için. {would rather ... than} + yalın fiil.' },
        tr: 'Hayatta olmaz. Burada saatlerce bekleyeceğime yürürüm.', neden: 'Yürümek beklemeye üstün geliyor. {than} iki işi tartar, ikisi de yalın biçimde durur.', ipucu: ['{walk} yalın. İkinci fiil de öyle.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora bu hafta sonu için iki plan yaptı: kamp ya da büyük şehirde alışveriş. Senin tercihin ne, neden, ondan ne istersin?', diyalog: [['Nora', 'Would you rather go camping or shopping? I don’t mind!'], ['Sen', '...']],
        olcut: ['{I’d rather ... than ...} cümlem var.', 'Bir genel tercih: {I prefer ... to ...}.', 'Nora için bir istek: {I’d rather you} + past.'], ornek: 'I’d rather go camping than spend a day in shops. I prefer trees to traffic. But I’d rather not sleep in your old tent! I’d rather you brought the new one. I’ll cook, because I prefer cooking to finding wood. Would you rather leave on Friday or Saturday?' },
      { id: 'o5', tur: 'sec', durum: 'İş görüşmesinin sonu. Tarihler konuşuluyor.', diyalog: [['Müdür', 'Can you start on Monday?'], ['Sen', 'I’d prefer ___ a week later, if that’s OK.']],
        secenek: ['to start', ['start', '{would prefer} yanında {to} gerekir. Yalın fiil {would rather} içindir.'], ['than start', '{than} iki seçeneği bağlar. Burada tek iş var: {to start}.']],
        tr: 'Uygunsa bir hafta sonra başlamayı yeğlerim.', neden: '{would prefer to} + yalın fiil: kibar bir pazarlık.', ipucu: ['{would prefer} ile {would rather} arasındaki tek fark hangi kelime?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'pay', fiil: 'we / pay', durum: 'Küçük bir dükkân. Kart makinesi bozuk, dükkâncı mahcup.', diyalog: [['Ece', 'Can we pay by card?'], ['Dükkâncı', 'I’d rather ___ cash today, if you can. The machine’s broken.']], cevap: ['you paid'],
        tani: { 'you pay': 'Başkası için geçmiş biçim: {you paid}.', 'we paid': 'Ödeyecek olan karşısındakiler, onun ağzında {you}: {you paid}.', 'you to pay': '{would rather} + kişi + geçmiş biçim: {you paid}.', 'you payed': 'Yazımı {paid}.' },
        tr: 'Bugün nakit ödeseniz daha iyi olur, mümkünse. Makine bozuk.', neden: '{I’d rather you} + geçmiş biçim: karşındakinden kibar istek.', ipucu: ['Dükkâncı kime sesleniyor? Kişi + ikinci biçim.'] },
      { id: 'o7', tur: 'diz', durum: 'Büyükbaban telefonla konuşmayı hiç sevmez, kapını çalar.', tr: 'Dedem ziyaret etmeyi aramaya yeğler.', parca: ['Grandpa', 'prefers', 'visiting', 'to', 'calling.'], sahte: ['than', 'call.'],
        neden: 'Genel tercih: {prefer} + {-ing} + {to} + {-ing}.', ipucu: ['{prefer} hangi kelimeyle bağlanır?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'İki hayat arasında seçim yapıyorsun: deniz fenerinde yalnız yaşamak ya da on iki kişilik bir ailede. Hangisi, neden? Genel zevklerinle bu seçimi ayır.',
        olcut: ['En az iki {prefer ... to ...}.', 'En az iki {would rather ... than ...}.', 'Bir {would rather not}.'], ornek: 'I’d rather live in a big family than in a lighthouse. I prefer noise to silence, most of the time. I prefer sharing bread to eating alone. Of course, I’d rather not share a bathroom with eleven people! In winter I’d rather hear my uncle’s jokes than the wind. But I’d prefer to have my own key. On bad days I could visit the lighthouse.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Aynı evde yaşadığın kişiyle küçük bir pazarlık: kendi tercihlerini söyle, ondan da kibarca bir şeyleri değiştirmesini iste.', kariyer: 'Ofiste çalışma düzeni konuşuluyor: kendi tercihlerini söyle, ekipten de kibarca bir şeyleri değiştirmesini iste.',
        olcut: ['Bir {I prefer ... to ...}.', 'Bir {I’d rather} + yalın fiil.', 'En az bir {I’d rather you} + past.'], ornek: 'I prefer short emails to long meetings. I’d rather start early than stay late. I’d rather people didn’t call me at lunch. I’d prefer to sit near the window, if nobody minds. And Sam, I’d rather you sang in the car, not next to my desk!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Oyun: Would you rather ... ? Arkadaşların için beş zor, tuhaf ya da komik soru uydur. Birini kendin cevapla.',
        olcut: ['Sorular {Would you rather} ile başlıyor.', 'İki seçenek de yalın fiille.', 'Cevabımda {than} var.'], ornek: 'Would you rather fly or be invisible? Would you rather eat only soup or only cake? Would you rather speak to animals or speak every language? Would you rather live without music or without hot water? I’d rather speak to animals than speak every language. My cat knows all the secrets!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dizilerde {I’d rather not., I’d rather die!, Would you prefer ... ?} geçer. İki örnek bul ya da hatırla. Genel zevk mi, o anki tercih mi? Aynı tercihi öbür kalıpla da söyle.',
        olcut: ['Gerçek örnekler yakaladım.', 'Genel mi, o an mı: söyledim.', 'Öbür kalıba çevirdim.'], ornek: 'In a film a boy has to sing on stage. He says: I’d rather die! It’s about that moment. With the other pattern: I’d prefer to die! A waiter asks: Would you prefer a table outside? It’s about tonight, not about all my life.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’d rather ___ a small flat than share a big one.', secenek: ['have', ['to have', '{would rather} yanında {to} yok: {have}.'], ['having', 'Yalın fiil gerekir: {have}.']], tr: 'Büyük bir daireyi paylaşacağıma küçük bir dairem olsun.', neden: '{would rather} + yalın fiil + {than} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'drive', fiil: 'to / drive', cumle: 'In the city, I prefer cycling ___. It’s faster and I sing louder.', cevap: ['to driving'], tani: { 'to drive': 'Bu {to} bir edat: {cycling to driving}.', 'than driving': '{prefer} {to} ile bağlanır: {to driving}.', 'than drive': '{prefer} + {-ing} + {to} + {-ing}.' }, tr: 'Şehirde bisiklete binmeyi araba kullanmaya yeğlerim. Hem daha hızlı hem de şarkıyı daha yüksek söylüyorum.', neden: '{prefer} + {-ing} + {to} + {-ing}.' },
      { id: 'h3', tur: 'sec', cumle: 'She’d rather we ___ our shoes off at the door.', secenek: ['took', ['take', 'Başkası için geçmiş biçim: {we took}.'], ['taking', '{would rather} + kişi + geçmiş biçim: {we took}.']], tr: 'Ayakkabılarımızı kapıda çıkarsak daha memnun olur.', neden: '{would rather} + kişi + geçmiş biçim, anlam şimdi.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'answer', fiil: 'would rather / not / answer', cumle: 'If you don’t mind, I ___ that question.', cevap: ['would rather not answer'], tani: { 'would rather not to answer': '{would rather} yanında {to} yok: {would rather not answer}.', 'would not rather answer': '{not}, {rather} kelimesinin arkasına gelir: {would rather not answer}.', 'would rather do not answer': '{do} gerekmez: {would rather not answer}.' }, tr: 'Sizin için sakıncası yoksa o soruyu cevaplamasam daha iyi.', neden: 'Kibar hayır: {would rather not} + yalın fiil.' },
      { id: 'h5', tur: 'sec', cumle: 'Most children prefer playing ___ sleeping.', secenek: ['to', ['than', '{prefer} {to} ile bağlanır.'], ['or', 'Bir soru değil, bir tercih: {to}.']], tr: 'Çocukların çoğu oynamayı uyumaya yeğler.', neden: '{prefer} A {to} B.' },
      { id: 'h6', tur: 'diz', tr: 'Bunu Kerem’e söylemesen daha iyi.', parca: ['I’d', 'rather', 'you', 'didn’t tell', 'Kerem.'], sahte: ['don’t tell', 'to'], neden: '{I’d rather you} + {didn’t}: başkasından kibar istek.' }
    ],

    uret: [
      function () {
        var o = al(YEGLE), t = {}, kalip = R.sec([0, 1]), a = T.dil.ing(o[0]), b = T.dil.ing(o[2]), c = kalip ? 'than ' + o[2] : 'to ' + b;
        if (kalip) {
          t['to ' + o[2]] = '{would rather} {than} ile bağlanır: {' + c + '}.';
          t['than ' + b] = 'İki yan da yalın fiil: {' + c + '}.';
          t['to ' + b] = 'O bağ {prefer} için. Burada {' + c + '}.';
        } else {
          t['than ' + b] = '{prefer} {to} ile bağlanır: {' + c + '}.';
          t['to ' + o[2]] = 'Bu {to} bir edat, arkasında {-ing} gelir: {' + c + '}.';
          t['than ' + o[2]] = 'O bağ {would rather} için. Burada {' + c + '}.';
        }
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: '? / ' + o[2], tani: t, cumle: (kalip ? 'I’d rather ' + o[0] : 'I prefer ' + a) + o[1] + ' ___' + o[3] + '.', cevap: [c], tr: o[4], neden: kalip ? '{would rather} A {than} B: yalın fiiller.' : '{prefer} A {to} B: iki yanda da {-ing}.' };
      },
      function () {
        var o = al(SIMDI), t = {}, c = 'would rather ' + (o[3] ? 'not ' : '') + o[1];
        t['would rather ' + (o[3] ? 'not ' : '') + 'to ' + o[1]] = '{would rather} yanında {to} yok: {' + c + '}.';
        if (o[3]) t['would rather do not ' + o[1]] = 'Olumsuzu yalnızca {not} kurar: {' + c + '}.';
        else t['would rather ' + T.dil.ing(o[1])] = 'Yalın fiil gerekir: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: 'would rather / ' + (o[3] ? 'not / ' : '') + o[1], tani: t, cumle: '“' + o[0] + '” “I ___' + o[2] + '.”', cevap: [c], tr: '“' + o[4] + '” “' + o[5] + '”', neden: 'Bu kezlik tercih: {would rather' + (o[3] ? ' not' : '') + '} + yalın fiil.' };
      },
      function () {
        var o = R.sec(BASKASI), kisi = o[1] + ' ';
        return { tur: 'sec', cumle: o[0] + ' I’d rather ___ ' + o[5] + '.',
          secenek: [kisi + o[3], [kisi + o[4], 'Başkası için geçmiş biçim gerekir: {' + kisi + o[3] + '}.'], [kisi + 'to ' + o[2], '{would rather} + kişi + geçmiş biçim: {' + kisi + o[3] + '}.']],
          tr: o[6], neden: '{would rather} + kişi + geçmiş biçim. Anlam şimdi ya da gelecek.' };
      }
    ]
  });
})();
