/* Ünite 140: öbek fiiller: on ve off 1 (turn on, put on, take off, set off, call off) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] on mu, off mu? */
  var G1 = {
    gunluk: [['It’s raining. Put your boots ___.', 'on', 'off', '{put off} ertelemek. Giymek: {put on}.', 'up', '{put up} asmak, kurmak. Giymek: {put on}.', 'Yağmur yağıyor. Botlarını giy.'], ['Nobody’s watching the TV. Turn it ___.', 'off', 'on', 'Zaten açık. Kapatmak: {turn off}.', 'in', '{turn in} teslim etmek. Kapatmak: {turn off}.', 'Televizyonu kimse izlemiyor. Kapat.'], ['We set ___ at dawn with six sandwiches.', 'off', 'on', 'Yola çıkmak: {set off}.', 'over', 'Yola çıkmak: {set off}.', 'Şafakta altı sandviçle yola çıktık.'], ['You’ve got your jumper ___ back to front!', 'on', 'in', 'Üstünde olmak: {have on}.', 'off', 'Kazak üstünde: {have on}.', 'Kazağını ters giymişsin!']],
    kariyer: [['They’ve called ___ the meeting. The boss is ill.', 'off', 'on', '{call on} ziyaret etmek. İptal: {call off}.', 'in', '{call in} uğramak. İptal: {call off}.', 'Toplantıyı iptal ettiler. Patron hasta.'], ['Who left the heating ___ all weekend? The office is boiling!', 'on', 'off', 'Kapalı kalsa ofis soğuk olurdu! Açık bırakmak: {leave on}.', 'up', 'Açık bırakmak: {leave on}.', 'Kaloriferi bütün hafta sonu kim açık bırakmış? Ofis yanıyor!'], ['Our flight took ___ on time.', 'off', 'on', '{take on} üstlenmek. Havalanmak: {take off}.', 'away', '{take away} alıp götürmek. Havalanmak: {take off}.', 'Uçağımız vaktinde kalktı.'], ['Everybody came to the station to see her ___.', 'off', 'in', 'Uğurlamak: {see off}. Ok uzağa bakıyor.', 'on', 'Uğurlamak: {see off}.', 'Herkes onu uğurlamaya istasyona geldi.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] zamir ortada */
  var G2 = [['These shoes hurt. I’m going to ___.', 'take / them / off', ['take them off'], 'take off them', 'Zamir ortaya girer: {take them off}.', 'Bu ayakkabılar acıtıyor. Çıkaracağım.'], ['Here’s a clean shirt. ___.', 'put / it / on', ['Put it on'], 'put on it', 'Zamir ortaya girer: {put it on}.', 'İşte temiz bir gömlek. Giy.'], ['The fan’s too noisy. Please ___.', 'turn / it / off', ['turn it off', 'switch it off'], 'close it', 'Cihazda {close} yok: {turn it off}.', 'Vantilatör çok ses çıkarıyor. Lütfen kapat.'], ['This dress is lovely. I’d like to ___.', 'try / it / on', ['try it on'], 'try on it', 'Zamir ortaya girer: {try it on}.', 'Bu elbise çok güzel. Denemek istiyorum.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] fiili seç */
  var G3 = [['We ___ off early, but the traffic was terrible.', 'set', 'called', '{call off} iptal etmek. Yola çıkmak: {set off}.', 'put', '{put off} ertelemek. Yola çıkmak: {set off}.', 'Erken yola çıktık ama trafik berbattı.'], ['Could I ___ on the green one, please? In a medium?', 'try', 'turn', '{turn on} cihaz açmak. Giysi denemek: {try on}.', 'go', '{go on} devam etmek. Denemek: {try on}.', 'Yeşil olanı deneyebilir miyim lütfen? Orta beden?'], ['The band’s ill, so they’ve ___ off the concert.', 'called', 'turned', '{turn off} kapatmak, cihaz için. İptal: {call off}.', 'seen', '{see off} uğurlamak. İptal: {call off}.', 'Grup hastalanmış, konseri iptal ettiler.'], ['He ___ off his glasses and cleaned them.', 'took', 'put', '{put off} ertelemek. Çıkarmak: {take off}.', 'set', '{set off} yola çıkmak. Çıkarmak: {take off}.', 'Gözlüğünü çıkarıp temizledi.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 140,
    slogan: 'Işığı aç, şapkanı çıkar, yola çık',
    kesif: {
      tur: 'sinif',
      giris: '{on}: **bağlı, üstünde, çalışıyor**. {off}: **ayrıldı, uzaklaştı, durdu**. Lamba da böyle, ceket de, uçak da. Her cümlede bağ kuruluyor mu, kopuyor mu?',
      soru: 'Bağ kuruluyor mu, kopuyor mu?',
      etiketler: [['on', 'on'], ['off', 'off']],
      maddeler: [
        { f: 'Turn the light ... . I can’t see.', tr: 'Oda karanlık, dizini sehpaya vurdun.', k: 'on', cumle: 'Turn the light on. I can’t see.', ipucu: 'Elektrik bağlansın.' },
        { f: 'Take your coat ... . It’s warm here.', tr: 'Soba yanıyor, terledin.', k: 'off', cumle: 'Take your coat off. It’s warm here.', ipucu: 'Ceket senden ayrılıyor.' },
        { f: 'The plane took ... an hour late.', tr: 'Kaptan özür diledi, tekerlekler yerden kesildi.', k: 'off', cumle: 'The plane took off an hour late.', ipucu: 'Uçak yerden ayrılıyor.' },
        { f: 'Put your gloves ... . It’s snowing.', tr: 'Parmakların mosmor.', k: 'on', cumle: 'Put your gloves on. It’s snowing.', ipucu: 'Eldiven eline geçiyor.' },
        { f: 'They’ve called ... the match.', tr: 'Saha göle dönmüş, hakem eve gitti.', k: 'off', cumle: 'They’ve called off the match.', ipucu: 'Maç artık yok.' },
        { f: 'What’s ... at the cinema?', tr: 'Afişlere bakıyorsun, patlamış mısır hazır.', k: 'on', cumle: 'What’s on at the cinema?', ipucu: 'Film gösterimde, sürüyor.' }
      ],
      sonuc: '{on}: açık, takılı, sürüyor ({turn on, put on, have on, try on, What’s on?}). {off}: kapalı, çıkmış, uzaklaşmış, iptal ({turn off, take off, set off, see off, call off}). {be off to}: “... gidiyorum”.'
    },
    ogren: {
      sezdir: 'Sabah: {turn on the light}, {put on your shoes}, {set off for work}. Akşam: {take off your shoes}, {turn off the light}. Bütün gün bağlayıp koparıyorsun. {on} parmağını düğmeye, giysiyi bedene bağlar. {off} hepsini çözer: düğmeyi, ayakkabıyı, seni evden.',
      mantik: [
        'Ayırt eden soru: **Bağlıyor musun, koparıyor musun?** {on}: Akım geçiyor, giysi üstünde. {off}: Akım kesildi, giysi çıktı, uçak yerden, sen evden ayrıldın. Planı iptal etmek de onu takvimden koparmaktır: {call off}.',
        'Cihaz: {turn / switch / put on, turn / switch off, leave on} (açık bırakmak). Giysi: {put on} (giymek, o an), {have on / wear} (üstünde olmak), {try on} (denemek), {take off} (çıkarmak). Zamir ortada: {put it on, take them off}.',
        'Uzaklaşmak: {set off} (yola çıkmak), {take off} (havalanmak), {see somebody off} (uğurlamak), {walk off} (çekip gitmek), {be off} ({I’m off to bed}). Planı iptal etmek {call off}. Etkinlik sürüyor mu? {What’s on tonight?}'
      ],
      kurulum: [
        ['Cihaz', 'turn the TV on / off', 'turn, switch, leave'],
        ['Giysi', 'put it on, take it off', 'zamir ortada'],
        ['Üstünde', 'He had a hat on.', 'have on = wear'],
        ['Yola çıkmak', 'We set off at six.', 'set off, be off'],
        ['İptal', 'They called it off.', 'call off']
      ],
      kullanim: [
        { ad: 'Aç, kapat', ac: 'Işık, televizyon, ocak, musluk.', gunluk: [['Don’t leave the oven on!', 'Fırını açık bırakma!']], kariyer: [['Please turn off your phones.', 'Lütfen telefonlarınızı kapatın.']] },
        { ad: 'Giy, çıkar, dene', ac: 'Eylem {put on}, hâl {have on}.', gunluk: [['She put on her boots and ran out.', 'Botlarını giyip dışarı koştu.']], kariyer: [['Please put on a helmet in here.', 'Burada lütfen baret takın.']] },
        { ad: 'Yola çıkmak', ac: '{set off, be off}.', gunluk: [['We set off before sunrise.', 'Gün doğmadan yola çıktık.']], kariyer: [['I’m off to a meeting. See you at three!', 'Toplantıya gidiyorum. Üçte görüşürüz!']] },
        { ad: 'Uğurlamak ve havalanmak', ac: '{see off, take off}.', gunluk: [['The whole family came to see me off.', 'Bütün aile beni uğurlamaya geldi.']], kariyer: [['Our plane takes off at nine.', 'Uçağımız dokuzda kalkıyor.']] },
        { ad: 'İptal ve program', ac: '{call off} ile {What’s on?}', gunluk: [['They called off the wedding!', 'Düğünü iptal ettiler!']], kariyer: [['What’s on at the museum this month?', 'Bu ay müzede ne var?']] }
      ],
      yazim: [
        ['take off / took off', 'İki anlam, tek yazılış: He took off his hat. The plane took off.'],
        ['put on weight', 'Kilo almak. Tersi lose weight.']
      ],
      tuzaklar: [
        { yanlis: 'Open the TV, please.', dogru: 'Turn on the TV, please.', neden: '“Televizyonu aç” {open} çağırır. Kapı, kutu {open}; cihaz {turn on}. Kapatmak {turn off}.' },
        { yanlis: 'He’s putting on a red tie today. It looks great.', dogru: 'He’s wearing a red tie today. It looks great.', neden: '{put on} o anki takma hareketi. Gün boyu üstündeyse {wear} ya da {have on}.' },
        { yanlis: 'It’s hot. I’m going to take out my jumper.', dogru: 'It’s hot. I’m going to take off my jumper.', neden: '{take out} çantadan, cepten çıkarmak. Üstünden çıkarmak {take off}.' },
        { yanlis: 'The radio’s too loud. Turn off it!', dogru: 'The radio’s too loud. Turn it off!', neden: 'Zamir ortaya girer: {turn it off, put it on, call it off}.' },
        { yanlis: 'They cancelled off the picnic.', dogru: 'They called off the picnic.', neden: 'İptal ya tek kelime {cancel} ya da {call off}. İkisi karışmaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Nora koridorda, sırtında çanta, elinde simit var. Kapıyı açarken seslendi. Ne dedi?', dinle: 'I’m off to work. See you tonight!',
        secenek: ['İşe gidiyorum.', ['Bugün işe gitmiyorum.', 'İzinli olmak {I’m off work} ya da {I’m off today}. {off to}: bir yere gidiyorum.'], ['İşten yeni döndüm.', 'Dönmek {I’m back}. {I’m off}: çıkıyorum.']],
        tr: 'İşe gidiyorum. Akşama görüşürüz!', neden: '{I’m off to} + yer: “-e gidiyorum, kaçtım”.', ipucu: ['Çanta sırtında, elinde simit, yönü kapı.', '{to} gideceği yeri gösteriyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Film gecesi. Kerem perdeyi çekti, koltuğa atladı.', cumle: 'Can you turn ___ the TV? The film’s starting.',
        secenek: ['on', ['up', '{turn up} sesini açmak. Televizyon kapalı: {turn on}.'], ['out', '{turn out} öyle çıkmak ya da ışığı söndürmek. Açmak: {turn on}.']],
        tr: 'Televizyonu açar mısın? Film başlıyor.', neden: '{turn on / switch on}: cihazı çalıştırmak. {open} cihaz için kullanılmaz.', ipucu: ['Elektrik cihaza bağlansın istiyorsun.', 'Kapı değil, cihaz: {open} burada işe yaramaz.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'try', fiil: 'try / it / on', durum: 'Mağazada ayna karşısında Ali. Şapka kulaklarını örtüyor.', cumle: 'This hat’s great. Can I ___?', cevap: ['try it on'],
        tani: { 'try on it': 'Zamir ortaya girer: {try it on}.', 'try it': 'Giysi denemek: {try it on}. {try it} tadına bakmak gibi.', 'try it out': '{try out} aletler için. Giysi: {try it on}.', 'try it off': 'Üstüne geçiriyorsun: {on}.' },
        tr: 'Bu şapka harika. Deneyebilir miyim?', neden: '{try on}: giyip denemek. {it} ortada.', ipucu: ['Giysi bedene bağlanıyor.', 'Zamirin yerini hatırla.'] },
      { id: 'n4', tur: 'diz', durum: 'Caminin kapısında bir raf var. Turistler etrafa bakıyor.', tr: 'Lütfen ayakkabılarınızı çıkarın.', parca: ['Please', 'take', 'your shoes', 'off.'], sahte: ['out.', 'open'],
        neden: '{take off}: giysi, ayakkabı çıkarmak. {take off your shoes} da olur.', ipucu: ['Ayakkabı ayaktan ayrılıyor.', 'Uzun nesne ortaya da girebilir.'] },
      { id: 'n5', tur: 'sec', durum: 'Uçak pistte. Kaptan mikrofonu açtı, sesi uykulu.', cumle: 'We’ll take ___ in five minutes. Please sit down.',
        secenek: ['off', ['out', '{take out} dışarı çıkarmak. Havalanmak: {take off}.'], ['up', '{take up} bir hobiye başlamak. Havalanmak: {take off}.']],
        tr: 'Beş dakika içinde kalkıyoruz. Lütfen oturun.', neden: '{take off}: uçağın yerden ayrılması. Ayakkabıyla aynı ikili.', ipucu: ['Uçağın tekerlekleri yerden ayrılacak.', 'Ayakkabı çıkarırken de aynı ikiliyi kullanırsın.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'leave', durum: 'Gece yarısı. Mina yatağa girdi, mutfaktan sarı bir ışık geliyor.', cumle: 'Oh no! I’ve ___ the kitchen light on. Can you go?', cevap: ['left'],
        tani: { 'leave': '{I’ve} + üçüncü biçim: {left}.', 'leaved': 'Düzensiz fiil: {left}.', 'forgotten': 'Verilen fiil {leave}: {left ... on}, açık bırakmak.', 'let': '{let} izin vermek. Açık bırakmak: {left ... on}.' },
        tr: 'Eyvah! Mutfağın ışığını açık bırakmışım. Sen gider misin?', neden: '{leave something on}: açık bırakmak. Kapalı bırakmak {leave off}.', ipucu: ['Işık açık kalmış: {... on} cümlede hazır.', '{I’ve} üçüncü biçim ister.'] },
      { id: 'n7', tur: 'sec', durum: 'Gökyüzü simsiyah, saha göl gibi. Hakem düdüğünü cebine koydu.', cumle: 'They’ve called ___ the match because of the rain.',
        secenek: ['off', ['out', '{call out} seslenmek. İptal: {call off}.'], ['up', '{call up} telefon etmek. İptal: {call off}.']],
        tr: 'Yağmur yüzünden maçı iptal ettiler.', neden: 'Maç takvimden koparıldı, oynanmayacak. {put off} deseydi yalnızca ertelenmiş olurdu.', ipucu: ['Maç takvimden kopup düşüyor.', '{on} değil, onun tersi olan küçük kelime.'] },
      { id: 'n8', tur: 'diz', durum: 'Dedeni gara götürdünüz. Tren kalkmak üzere, mendil hazır.', tr: 'Onu uğurlamaya geldik.', parca: ['We’ve come', 'to see', 'him', 'off.'], sahte: ['out', 'to look'],
        neden: '{see somebody off}: uğurlamak. Kişi ortada.', ipucu: ['“Görmek” fiiliyle kurulan bir kalıp.', 'Tren uzaklaşacak: hangi küçük kelime?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'set', fiil: 'set / off', durum: 'Sabah beş. Kamyonet yüklü, köpek ön koltukta, termos dolu.', diyalog: [['Kerem', 'What time do we ___?'], ['Ece', 'Now! Get in!']], cevap: ['set off'],
        tani: { 'set out': 'Duyulur ve aynı anlamda. Bu ünitede {set off}.', 'set on': 'Yola çıkmak: {set off}.', 'setting off': '{do we} arkasında yalın fiil: {set off}.', 'get off': '{get off} araçtan inmek. Yola çıkmak: {set off}.' },
        tr: 'Kaçta yola çıkıyoruz? — Şimdi! Atla!', neden: '{set off}: yola çıkmak. Evden ayrılıyorsun: {off}.', ipucu: ['Evden kopuyorsunuz. {set} ile.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Kostüm partisi. İki kişi kapıda duran adamı anlatıyor.', diyalog: [['Mina', 'He’s putting on a mask.'], ['Sam', 'He’s got a mask on.']],
        secenek: ['Mina adamın maskeyi o anda taktığını, Sam maskenin zaten yüzünde olduğunu söylüyor.', ['Sam adamın maskeyi o anda taktığını, Mina maskenin zaten yüzünde olduğunu söylüyor.', '{putting on}: hareket sürüyor. Bunu söyleyen Mina.'], ['İkisi de adamın maskesini çıkardığını söylüyor.', 'Çıkarmak {taking off}. İki cümlede de {on} var.']],
        tr: 'Mina: Maske takıyor (şu an). Sam: Yüzünde bir maske var.', neden: '{put on} hareket, {have on} hâl. Türkçede ikisi de “takıyor”.', ipucu: ['Hangisi iki saniye sonra yüzünü göremeyecek?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'call', fiil: 'called / it / off', durum: 'Yarın Nora’nın düğünü vardı. Telefonda sesi titriyor ama gülüyor.', diyalog: [['Sen', 'What’s happened? Is everything OK?'], ['Nora', 'We’ve ___! We’re going to get married on a boat next week instead.']], cevap: ['called it off'],
        tani: { 'called off it': 'Zamir ortaya girer: {called it off}.', 'cancelled it': 'Anlamı doğru. Verilen fiille: {called it off}.', 'call it off': '{We’ve} + üçüncü biçim: {called it off}.', 'called it out': 'İptal: {call off}.' },
        tr: 'İptal ettik! Onun yerine gelecek hafta teknede evleneceğiz.', neden: '{call off}: iptal etmek. {it} ortada.', ipucu: ['Düğün takvimden kopuyor, zamir ortada.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sabah evden çıkışını merak ediyor. Neyi açtın, ne giydin, neyi açık bıraktın, kaçta yola çıktın?', diyalog: [['Nora', 'How was your morning?'], ['Sen', '...']], 
        olcut: ['Cihaz: {turn on, turn off} ya da {leave on}.', 'Giysi: {put on, take off} ya da {try on}.', '{set off, be off, see off} ya da {call off}.'], ornek: 'I turned on the light and put on two different shoes. I didn’t notice! I turned off the radio and set off at eight. On the bus a child pointed at my feet. I took the left shoe off and looked at it. It was my sister’s. At work they’d called off the meeting. Then I remembered the iron. I’d left it on! So now I’m off home again.' },
      { id: 'o5', tur: 'sec', durum: 'Şehre yeni gelen Sam bir dergi karıştırıyor. Cuma gecesi boş.', diyalog: [['Sam', 'What’s ___ at the theatre tonight?'], ['Ece', 'A play about a sad potato.']],
        secenek: ['on', ['off', '{off} iptal olmuş demek. Ne oynuyor? {What’s on?}'], ['up', '{What’s up?} “Naber?” demek. Ne oynuyor? {What’s on?}']],
        tr: 'Bu akşam tiyatroda ne var?', neden: '{What’s on?}: sinemada, televizyonda, tiyatroda ne oynuyor?', ipucu: ['Oyun sürüyor, sahne çalışıyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'put', fiil: 'put / these / on', durum: 'Buz pateni pisti. Kerem’in dizleri titriyor, patenler elinde.', diyalog: [['Görevli', 'You can’t walk in your shoes here.'], ['Kerem', 'OK. Can you help me ___?']], cevap: ['put these on'],
        tani: { 'put on these': '{these} burada zamir gibi, kısa: ortaya girer. {put these on}.', 'put these in': 'Ayağına giyeceksin: {on}.', 'put this on': 'Patenler çift: {these}.', 'put these off': '{put off} ertelemek. Giymek: {put on}.' },
        tr: 'Tamam. Bunları giymeme yardım eder misin?', neden: '{put on}: giymek. {these} zamir olarak ortada.', ipucu: ['Patenler ayağına bağlanacak, küçük kelime sonda.'] },
      { id: 'o7', tur: 'diz', durum: 'Restoranda ikisi de susmuş. Ali peçeteyi masaya bıraktı.', tr: 'Hoşça kal demeden çekip gitti.', parca: ['He walked', 'off', 'without', 'saying goodbye.'], sahte: ['on', 'say goodbye'],
        neden: '{walk off}: çekip gitmek, uzaklaşmak. {without} + {-ing}.', ipucu: ['Yürüyüp uzaklaştı.', '{without} hangi biçimi ister?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir lamba bütün gün açılıp kapanmaktan bıktı. Bir gününü lambanın ağzından anlat: kim açtı, kim kapattı, evde neler oldu?', 
        olcut: ['{turn on, turn off} ve {leave on}.', '{put on, take off, try on} ya da {have on}.', '{set off, see off, call off} ya da {be off}.'], ornek: 'They turned me on at seven. The father put on his tie and took it off again. He tried on three ties! The mother had one shoe on. They set off at eight and forgot me. They’d left me on. All day I watched the cat. She turned me off at noon and on again at two. In the evening they came home and took off their coats. The party was off, because the singer was ill. At midnight the girl said, “I’m off to bed,” and turned me off. Finally!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına ilk uçak yolculuğunu anlat: kim uğurladı, kaçta kalktı, ne giydin?', kariyer: 'Ekibe bir mesaj yaz: ofisten çıkarken neler kapanacak, hangi toplantı iptal, siz nereye gidiyorsunuz?', 
        olcut: ['{turn off} ya da {leave on}.', '{call off} ya da {set off}.', '{take off, put on} ya da {see off}.'], ornek: 'Hi team, I’m off to Rome this afternoon. My plane takes off at three. We’ve called off Thursday’s meeting, so please don’t come in a suit. If you’re the last one here, turn off the lights and the coffee machine. Somebody left the machine on all weekend! The coffee was very strong. If you get cold, put my jumper on. It’s behind the door.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir ceket ile bir pantolon dolapta konuşuyor. Sahipleri onları giyip çıkarmaktan başka bir şey yapmıyor.', 
        olcut: ['{put on} ve {take off}.', '{try on} ya da {have on}.', '{set off} ya da {be off, call off}.'], ornek: 'Jacket: He put me on five times this week! Trousers: He tried me on yesterday and laughed. Jacket: Did he take you off? Trousers: Very slowly. It hurt both of us. Jacket: He’s off to a wedding on Saturday. Trousers: Does he have a tie on? Jacket: Yes, the ugly one. Trousers: I hope they call it off. Jacket: The wedding or the tie? Trousers: Both. Suddenly the door opened, and the light went on.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Cihazlarda {ON / OFF}, afişte {What’s on}, uçakta {prepare for take-off} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Bağ mı kuruluyor, kopuyor mu, söyledim.', 'Kendi düğmemi yazdım.'], ornek: 'My washing machine has two words: ON and OFF. One starts it, one stops it. A city website has a page called What’s on. It lists concerts and films. On the plane I heard: Prepare for take-off. We were leaving the ground. My own button would turn my brother off on Sunday mornings.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'It’s getting dark. Shall I put the light ___?',  secenek: ['on', ['in', 'Işığı yakmak: {put on / turn on}.'], ['out', '{put out} söndürmek! Yakmak: {put on / turn on}.']],  tr: 'Hava kararıyor. Işığı yakayım mı?', neden: '{put the light on} = {turn the light on}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'set', fiil: 'set / off', cumle: 'What time did you ___ this morning?', cevap: ['set off'],  tani: { 'setted off': '{set} geçmişte de {set}. {did} varken zaten yalın: {set off}.', 'get off': '{get off} inmek. Yola çıkmak: {set off}.', 'set on': 'Yola çıkmak: {set off}.' },  tr: 'Bu sabah kaçta yola çıktınız?', neden: '{set off}: yola çıkmak. {set} geçmişte değişmez.' },
      { id: 'h3', tur: 'sec', cumle: 'He had a very strange hat ___.',  secenek: ['on', ['off', 'Garip şapka başındaydı: {have on}.'], ['in', 'Giysi bedenin üstünde: {have on}.']],  tr: 'Başında çok garip bir şapka vardı.', neden: '{have something on} = {wear}: üstünde olmak.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'turn', fiil: 'turn / it / on', cumle: 'The shop has turned off the music. Please ___ again!', cevap: ['turn it on'],  tani: { 'turn on it': 'Zamir ortaya girer: {turn it on}.', 'open it': 'Cihazlarda {open} yok: {turn it on}.', 'turn it off': 'Zaten kapalı! Aç: {turn it on}.' },  tr: 'Dükkân müziği kapattı. Lütfen yeniden açın!', neden: '{turn on} aç, {turn off} kapat. {it} ortada.' },
      { id: 'h5', tur: 'sec', cumle: 'I’m ___ to Izmir tomorrow. Do you want anything?',  secenek: ['off', ['on', '{on} sürmek, açık olmak. Yola çıkıyorum: {I’m off to}.'], ['out', '{out} evde değilim demek. Bir yere gidiyorum: {I’m off to}.']],  tr: 'Yarın İzmir’e gidiyorum. Bir şey ister misin?', neden: '{be off to} + yer: yola çıkmak.' },
      { id: 'h6', tur: 'diz', tr: 'Paltonu giy, dışarısı soğuk.', parca: ['Put', 'your coat', 'on.', 'It’s cold outside.'], sahte: ['off.', 'Wear on'],  neden: '{put on}: giyme hareketi. {Put on your coat} da olur.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Bağ kuruluyorsa {on}: açmak, giymek, sürmek. Kopuyorsa {off}: kapatmak, çıkarmak, uzaklaşmak, iptal.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{it, them} ortada: {put it on, take them off, turn it off, call it off}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Küçük kelime aynı, iş farklı: {put on} giymek, {try on} denemek; {set off} yola çıkmak, {call off} iptal etmek.' };
      }
    ]
  });
})();
