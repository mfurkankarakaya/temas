/* Ünite 137: öbek fiillere giriş (get up, look out, turn it off) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] hangi küçük kelime? */
  var G1 = {
    gunluk: [['What time do you get ___ on Sundays?', 'up', 'by', '{get by} idare etmek. Yataktan kalkmak: {get up}.', 'over', '{get over} atlatmak. Kalkmak: {get up}.', 'Pazarları kaçta kalkarsın?'], ['Look ___! There’s a bike behind you.', 'out', 'for', '{look for} aramak. Uyarı: {Look out!}', 'after', '{look after} bakmak. Uyarı: {Look out!}', 'Dikkat et! Arkanda bisiklet var.'], ['Don’t give ___! Try once more.', 'up', 'away', '{give away} hediye etmek. Vazgeçmek: {give up}.', 'back', '{give back} geri vermek. Vazgeçmek: {give up}.', 'Vazgeçme! Bir kez daha dene.'], ['Come ___! We’re going to miss the bus.', 'on', 'off', '{come off} yerinden çıkmak. “Hadi!”: {Come on!}', 'across', '{come across} rastlamak. “Hadi!”: {Come on!}', 'Hadi! Otobüsü kaçıracağız.']],
    kariyer: [['The lift’s broken ___ again.', 'down', 'up', '{break up} ayrılmak. Makine: {break down}.', 'in', '{break in} zorla girmek. Makine: {break down}.', 'Asansör yine bozuldu.'], ['Please fill ___ this form before the meeting.', 'in', 'down', 'Form doldurmak: {fill in}.', 'off', 'Form doldurmak: {fill in}.', 'Toplantıdan önce bu formu doldurun lütfen.'], ['I get ___ well with the new manager.', 'on', 'up', '{get up} kalkmak. Anlaşmak: {get on}.', 'off', '{get off} inmek. Anlaşmak: {get on}.', 'Yeni müdürle iyi anlaşıyorum.'], ['We need to find ___ who sent this.', 'out', 'on', 'Bilgiyi öğrenmek: {find out}.', 'up', 'Bilgiyi öğrenmek: {find out}.', 'Bunu kimin gönderdiğini öğrenmemiz lazım.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] zamir ortada */
  var G2 = [['The music’s too loud. ___!', 'turn / it / down', ['Turn it down'], 'turn down it', 'Zamir ortaya girer: {turn it down}.', 'Müzik çok yüksek. Kıs!'], ['These glasses are for you. ___.', 'put / them / on', ['Put them on'], 'put on them', 'Zamir ortaya girer: {put them on}.', 'Bu gözlük senin için. Tak.'], ['It’s a good idea. ___ before you forget.', 'write / it / down', ['Write it down'], 'write down it', 'Zamir ortaya girer: {write it down}.', 'İyi fikir. Unutmadan yaz.'], ['Your coat’s wet. ___ and sit by the fire.', 'take / it / off', ['Take it off'], 'take off it', 'Zamir ortaya girer: {take it off}.', 'Palton ıslak. Çıkar da ateşin yanına otur.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] sıra */
  var G3 = [['Those lights are too bright. Can you ___?', 'turn them off', 'turn off them', 'Zamir ortaya girer: {turn them off}.', 'turn off they', 'Nesne biçimi {them}, yeri de ortada.', 'Şu ışıklar çok parlak. Kapatır mısın?'], ['I’m looking forward ___ you again.', 'to seeing', 'to see', '{to} burada edat, arkası {-ing}.', 'for seeing', 'Üçlü takım: {look forward to}.', 'Seni yeniden görmeyi dört gözle bekliyorum.'], ['He’s ___ his homework again.', 'run away from', 'run from away', 'Üçlü takım ayrılmaz: {run away from}.', 'run away of', 'Üçlü takım {from} ile: {run away from}.', 'Yine ödevinden kaçtı.'], ['The baby’s asleep. Don’t ___!', 'wake her up', 'wake up her', 'Zamir ortaya girer: {wake her up}.', 'wake she up', 'Nesne biçimi {her}: {wake her up}.', 'Bebek uyuyor. Onu uyandırma!']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 137,
    slogan: 'Küçük kelime, yeni anlam',
    kesif: {
      tur: 'tablo',
      giris: 'Bir fiil al: {turn}. Arkasına küçük bir kelime tak. Şimdi nesneyi değiştir: {the music} yerine {it} de. Küçük kelime yerinde duruyor mu?',
      gruplar: [['Küçük kelime', ['on', 'off', 'down']], ['Nesne', ['uzun nesne', 'it']]],
      kur: function (s) {
        return [
          [{ parca: [['Turn', 'p-ing'], ' ', ['on', 'p-s'], ' ', ['the music', 'p-be'], '. / ', ['Turn', 'p-ing'], ' ', ['the music', 'p-be'], ' ', ['on', 'p-s'], '.'], tr: 'Müziği aç. (iki sıra da olur)' }, { parca: [['Turn', 'p-ing'], ' ', ['it', 'p-be'], ' ', ['on', 'p-s'], '.'], tr: 'Onu aç. (tek sıra: it ortada)' }],
          [{ parca: [['Turn', 'p-ing'], ' ', ['off', 'p-s'], ' ', ['the music', 'p-be'], '. / ', ['Turn', 'p-ing'], ' ', ['the music', 'p-be'], ' ', ['off', 'p-s'], '.'], tr: 'Müziği kapat. (iki sıra da olur)' }, { parca: [['Turn', 'p-ing'], ' ', ['it', 'p-be'], ' ', ['off', 'p-s'], '.'], tr: 'Onu kapat. (tek sıra: it ortada)' }],
          [{ parca: [['Turn', 'p-ing'], ' ', ['down', 'p-s'], ' ', ['the music', 'p-be'], '. / ', ['Turn', 'p-ing'], ' ', ['the music', 'p-be'], ' ', ['down', 'p-s'], '.'], tr: 'Müziği kıs. (iki sıra da olur)' }, { parca: [['Turn', 'p-ing'], ' ', ['it', 'p-be'], ' ', ['down', 'p-s'], '.'], tr: 'Onu kıs. (tek sıra: it ortada)' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Küçük kelime anlamı değiştirir: {turn on} aç, {turn off} kapat, {turn down} kıs. Uzun nesne iki yere de girer. {it, them, me, him} yalnızca **ortaya** girer: {turn it off}, {turn off it} olmaz.'
    },
    ogren: {
      sezdir: '{look} bakmak. {look out} “dikkat et!” {look forward to} “dört gözle beklemek”. {get} almak, {get up} kalkmak, {get by} idare etmek. Lego gibi: aynı parça, başka bir ek, bambaşka bir şey. Günlük İngilizcede uzun bir fiil yerine çoğu zaman bu küçük ikililer seçilir.',
      mantik: [
        'Ayırt eden soru: **Anlamı iki parçadan çıkarabiliyor musun?** {sit down} için evet: otur ve aşağı. Orada resmi izle. {give up} için hayır: Vermek ve yukarı, “vazgeçmek” etmez. Onu tek bir kelime gibi öğren.',
        'Öbek fiil: fiil + {in, out, on, off, up, down, away, back, over, by, through, along}. Bazen anlamı görünür ({sit down, come in}), bazen değildir ({give up}: bırakmak, vazgeçmek). Çoğu günlük dilin asıl fiili: {find out} öğrenmek, {put off} ertelemek.',
        'Nesne varsa: {fill in the form} ya da {fill the form in}. Zamir ortaya girer: {fill it in}. Bazen arkaya bir edat daha gelir: {run away from the dog, get on with my boss, look forward to the weekend}. O zaman üçü ayrılmaz: {look forward to it}.'
      ],
      kurulum: [
        ['Nesnesiz', 'Get up! Look out!', 'fiil + küçük kelime'],
        ['Uzun nesne', 'turn off the light / turn the light off', 'iki sıra'],
        ['Zamir', 'turn it off', 'it, them ortada'],
        ['Üçlü', 'look forward to it', 'fiil + küçük kelime + edat'],
        ['Soru', 'What are you looking for?', 'küçük kelime ayrılmaz']
      ],
      kullanim: [
        { ad: 'Günlük hareketler', ac: 'Nesnesiz olanlar tek başına bir cümle kurar.', gunluk: [['Hurry up! Get in the car.', 'Acele et! Arabaya bin.']], kariyer: [['Please sit down and wait.', 'Lütfen oturun ve bekleyin.']] },
        { ad: 'Uyarı ve teşvik', ac: '{Look out! Come on! Cheer up!}', gunluk: [['Look out! There’s a hole.', 'Dikkat et! Çukur var.']], kariyer: [['Come on, we can finish this today.', 'Hadi, bunu bugün bitirebiliriz.']] },
        { ad: 'Nesneli olanlar', ac: 'Uzun nesne sona da gelir, ortaya da girer.', gunluk: [['Take off your shoes, please.', 'Ayakkabılarını çıkar lütfen.']], kariyer: [['Can you turn the printer off?', 'Yazıcıyı kapatır mısın?']] },
        { ad: 'Zamirle', ac: '{it, them, him} hep ortada.', gunluk: [['This jacket’s nice. Try it on!', 'Bu ceket güzel. Dene!']], kariyer: [['Here’s the form. Fill it in, please.', 'İşte form. Doldurun lütfen.']] },
        { ad: 'Üçlü takım', ac: 'Fiil + küçük kelime + edat, ayrılmaz.', gunluk: [['I’m looking forward to the holiday.', 'Tatili dört gözle bekliyorum.']], kariyer: [['Do you get on with your boss?', 'Patronunla aran iyi mi?']] }
      ],
      yazim: [
        ['fill in / fill out', 'Form doldurmak: İngiltere’de fill in, ABD’de fill out.'],
        ['look forward to + -ing', 'to burada edat, arkası -ing: I look forward to seeing you.']
      ],
      tuzaklar: [
        { yanlis: 'Your phone’s ringing. Turn off it!', dogru: 'Your phone’s ringing. Turn it off!', neden: 'Zamir dışarıda kalmaz. {it, them, me} fiil ile küçük kelimenin arasına girer.' },
        { yanlis: 'I’m looking forward to see you.', dogru: 'I’m looking forward to seeing you.', neden: 'Buradaki {to} edat, fiilin parçası. Arkasına {-ing} gelir.' },
        { yanlis: 'Every morning I wake and stand at seven.', dogru: 'Every morning I wake up and get up at seven.', neden: 'Uyanmak {wake up}, yataktan kalkmak {get up}. Küçük kelime düşünce anlam da düşer.' },
        { yanlis: 'The car broke on the way home.', dogru: 'The car broke down on the way home.', neden: 'Bozulup yolda kalmak {break down}. Yalın {break} parçalanmak, kırılmak.' },
        { yanlis: 'I get on well my sister.', dogru: 'I get on well with my sister.', neden: 'Üçlü takım: {get on with}. Kişi varsa {with} de gelir.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Sam kapıda, elinde anahtar, gözü saatte. Sen hâlâ çorap arıyorsun. Ne dedi?', dinle: 'Hurry up! The film starts in ten minutes.',
        secenek: ['Acele etmeni istedi.', ['Yukarı çıkmanı istedi.', '{up} burada “yukarı” değil. {hurry up}: acele etmek.'], ['Filmi ertelemenizi önerdi.', 'Ertelemek {put off}. {hurry up}: çabuk ol.']],
        tr: 'Acele et! Film on dakika sonra başlıyor.', neden: '{hurry up}: küçük kelime anlamı güçlendirir.', ipucu: ['Sam neden saate bakıyor?', '{up} yön değil, tamamlama.'] },
      { id: 'n2', tur: 'sec', durum: 'Kaldırımda yürüyorsunuz. Üst kattan bir saksı sallanıyor.', cumle: 'Look ___! Move, quickly!',
        secenek: ['out', ['at', '{look at} bakmak, arkasına bir şey ister. Uyarı: {Look out!}'], ['after', '{look after} bakımını üstlenmek. Uyarı: {Look out!}']],
        tr: 'Dikkat et! Çekil, çabuk!', neden: 'Bakmasını değil, sakınmasını istiyorsun. {Look out!} iki parçadan çıkarılmaz, tek bir uyarı gibi öğrenilir.', ipucu: ['Bakması değil, kaçması lazım.', 'Bir uyarı cümlesi, arkasında nesne yok.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'turn', fiil: 'turn / it / down', durum: 'Televizyon bağırıyor, bebek uyudu uyuyacak. Kumanda Kerem’de.', cumle: 'The TV’s too loud. Please ___!', cevap: ['turn it down'],
        tani: { 'turn down it': 'Zamir ortaya girer: {turn it down}.', 'turn it': 'Kısmak: {turn it down}. Küçük kelime olmadan “çevir” olur.', 'turn it off': 'Kapatmak olurdu. Kısmak: {turn it down}.', 'turn the volume down': 'Doğru cümle! Burada {it} ile: {turn it down}.' },
        tr: 'Televizyonun sesi çok yüksek. Lütfen kıs!', neden: '{it} hep fiil ile küçük kelimenin arasında: {turn it down}.', ipucu: ['Zamirin yeri belli: ortada.', 'Üç kelime, {it} ikinci sırada.'] },
      { id: 'n4', tur: 'diz', durum: 'Kargo elemanı kâğıdı uzattı. Kalemi de var, sabrı yok.', tr: 'Bu formu doldurur musunuz lütfen?', parca: ['Can you', 'fill in', 'this form,', 'please?'], sahte: ['on', 'this'],
        neden: 'Uzun nesne sona gelebilir: {fill in this form}. {fill this form in} de olur.', ipucu: ['Form doldurmanın öbek fiili iki parça.', '{fill in} yan yana duruyor.'] },
      { id: 'n5', tur: 'sec', durum: 'Nora’nın arabası otoyolun kenarında. Kaputtan duman çıkıyor.', cumle: 'My car’s broken ___. Can you come and get me?',
        secenek: ['down', ['up', '{break up} ilişkinin bitmesi. Araba bozulunca {break down}.'], ['out', '{break out} yangının, savaşın çıkması. Araba: {break down}.']],
        tr: 'Arabam bozuldu. Gelip beni alır mısın?', neden: '{break down}: araç, makine bozulup durmak.', ipucu: ['Araba çöktü, aşağı indi gibi düşün.', '{up} sevgililer için, bu makineler için.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'forward', fiil: '? / to', durum: 'Okul bitmek üzere. Takvimde yalnızca üç kutu kalmış.', cumle: 'I’m really looking ___ the summer!', cevap: ['forward to'],
        tani: { 'forward': 'Üçlü takım: {look forward to}.', 'for': '{looking for} aramak. Dört gözle beklemek: {looking forward to}.', 'after': '{looking after} bakmak. Beklemek: {looking forward to}.', 'forward for': 'Üçlü takım {to} ile: {look forward to}.' },
        tr: 'Yazı dört gözle bekliyorum!', neden: '{look forward to} + isim ya da {-ing}: dört gözle beklemek.', ipucu: ['Bir yön kelimesi, ardından bir edat.', 'Gözlerin ileride, yaza doğru.'] },
      { id: 'n7', tur: 'sec', durum: 'Ali kahvaltı masasında, saçı yastık şeklinde.', cumle: 'I ___ at five this morning. A bird was singing on my nose!',
        secenek: ['woke up', ['stood up', '{stand up} ayağa kalkmak. Uyanmak: {wake up}.'], ['looked up', '{look up} başını kaldırmak ya da sözlüğe bakmak. Uyanmak: {wake up}.']],
        tr: 'Bu sabah beşte uyandım. Burnumda bir kuş ötüyordu!', neden: '{wake up} uyanmak, {get up} yataktan kalkmak, {stand up} ayağa kalkmak.', ipucu: ['Kuş onu uykusundan etti.', 'Üçünde de {up} var, fiil farklı.'] },
      { id: 'n8', tur: 'diz', durum: 'Mağazada ayna karşısındasın. Nora elinde kırmızı bir kaban tutuyor.', tr: 'Neden onu denemiyorsun?', parca: ['Why don’t you', 'try', 'it', 'on?'], sahte: ['up', 'try on'],
        neden: 'Zamir ortada: {try it on}. Giysi denemek.', ipucu: ['{it} nereye girer?', 'Giyinme kelimesi {on}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'tear', fiil: 'tear / it / up', durum: 'Mina eline bir form almış, dolmakalemi akıyor.', diyalog: [['Görevli', 'Did you get our form?'], ['Mina', 'Yes, but my cat’s ___. Can I have a new one?']], cevap: ['torn it up'],
        tani: { 'torn up it': 'Zamir ortaya girer: {torn it up}.', 'teared it up': 'Üçüncü biçim {torn}: {torn it up}.', 'torn it': 'Paramparça etmek: {torn it up}.', 'tore it up': '{has} + üçüncü biçim: {torn it up}.' },
        tr: 'Evet, ama kedim onu paramparça etti. Yenisini alabilir miyim?', neden: '{tear up}: yırtıp parçalamak. {it} ortada, fiil üçüncü biçimde.', ipucu: ['{my cat’s} = {my cat has}. Sıra: fiil + {it} + küçük kelime.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Sınıfta iki öğrenci müdürün cümlesini aktarıyor.', diyalog: [['Deniz', 'Turn it in on Friday.'], ['Ali', 'Turn it on on Friday.']],
        secenek: ['Deniz bir şey teslim edilecek diyor, Ali bir şey açılacak diyor.', ['Ali bir şey teslim edilecek diyor, Deniz bir şey açılacak diyor.', '{turn in}: ödevi teslim etmek. Bunu söyleyen Deniz.'], ['İkisi de ödevin iptal edildiğini söylüyor.', 'İptal {call off}. Burada biri teslim, biri çalıştırma.']],
        tr: 'Deniz: Cuma günü teslim edin. Ali: Cuma günü açın.', neden: 'Tek harf: {in} ile {on}. Biri ödev, biri düğme.', ipucu: ['Hangisi kâğıtla, hangisi düğmeyle ilgili?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get / on', durum: 'Yeni komşuyla ilk hafta. Duvardan kahkahalar geliyor.', diyalog: [['Nora', 'How are things with your new neighbour?'], ['Sen', 'Great! We ___ really well.']], cevap: ['get on', 'get along'],
        tani: { 'get up': '{get up} kalkmak. Anlaşmak: {get on}.', 'get on with': 'Arkada kişi yok: {get on}. Kişi olsaydı {get on with him}.', 'get off': '{get off} inmek. Anlaşmak: {get on}.', 'get in': '{get in} içeri girmek. Anlaşmak: {get on}.' },
        tr: 'Harika! Çok iyi anlaşıyoruz.', neden: '{get on (with)}: anlaşmak, arası iyi olmak. {get along} da olur.', ipucu: ['Otobüse binerken de bu ikiliyi kullanıyorsun, ama burada anlamı başka.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sabah rutinini merak ediyor. Uyanmandan kapıdan çıkmana kadar anlat. Bir şey de ters gitsin.', diyalog: [['Nora', 'What’s your morning like?'], ['Sen', '...']], 
        olcut: ['En az dört öbek fiil: {wake up, get up, turn off, put on, take off, hurry up ...}.', 'Bir tanesinde {it} ya da {them} ortada.', 'Bir {look forward to} ya da {break down, look out}.'], ornek: 'My alarm rings at six, and I turn it off. I wake up again at seven. I get up and put on yesterday’s socks. Then I take them off, because they smell. This morning the coffee machine broke down, so I drank cold tea. “Hurry up!” my brother shouted. I ran out with one shoe. I’m really looking forward to the weekend.' },
      { id: 'o5', tur: 'sec', durum: 'Kerem üç aydır saksofon çalışıyor. Komşular da biliyor.', diyalog: [['Kerem', 'I’m terrible. I’ll sell it.'], ['Sen', 'Don’t ___! You’re getting better. A little.']],
        secenek: ['give up', ['give out', '{give out} dağıtmak. Vazgeçmek: {give up}.'], ['give back', '{give back} geri vermek. Vazgeçmek: {give up}.']],
        tr: 'Vazgeçme! İyiye gidiyorsun. Biraz.', neden: '{give up}: bırakmak, vazgeçmek. Anlamı parçalardan çıkmaz, kalıp öğrenilir.', ipucu: ['Uğraşmayı bırakmak.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'take', fiil: 'take / off', durum: 'Pilot kaskını taktı, motor çalışıyor. Kulede bir ses var.', diyalog: [['Kule', 'Are you ready to ___?'], ['Pilot', 'Just a minute. I’ve lost my map.']], cevap: ['take off'],
        tani: { 'take out': '{take out} dışarı çıkarmak. Havalanmak: {take off}.', 'take up': '{take up} bir hobiye başlamak. Havalanmak: {take off}.', 'take on': '{take on} üstlenmek. Havalanmak: {take off}.', 'fly off': 'Verilen fiil {take}: {take off}.' },
        tr: 'Kalkışa hazır mısınız? — Bir dakika. Haritamı kaybettim.', neden: '{take off}: uçak havalanır. Giysi çıkarmak da {take off}.', ipucu: ['Aynı ikili ayakkabı için de kullanılır: yerden ya da ayaktan ayrılmak.'] },
      { id: 'o7', tur: 'diz', durum: 'Ece ile Ali tartışmış. Mina telefonda ikisini barıştırmaya çalışıyor.', tr: 'Neler olduğunu öğrenmem lazım.', parca: ['I need', 'to find', 'out', 'what happened.'], sahte: ['up', 'to look'],
        neden: '{find out}: bilgiyi öğrenmek. {find} nesne bulmak.', ipucu: ['Kayıp eşya değil, bilgi aranıyor: {find} + ?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir ev ruhu, ev sahibinin sabahını yönetiyor: ışıklar, müzik, ayakkabılar. Ruhun günlüğünü yaz.', 
        olcut: ['En az altı farklı öbek fiil.', 'En az iki {it / them} ortada: {turned it off, put them on}.', 'Bir üçlü takım: {look forward to, get on with, run away from}.'], ornek: 'He woke up at seven, so I turned the lights on. He turned them off. I turned them on again. He got up and looked for his shoes. I’d put them in the fridge. He put them on, then he took them off. They were very cold. The coffee machine broke down, but that wasn’t me. “Come on!” he shouted at it. We get on with each other quite well. He never runs away from me. I’m looking forward to tomorrow. I’ve found out where he keeps his glasses.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına evini emanet ediyorsun. Açılacak, kapanacak, kalkılacak her şeyi yaz.', kariyer: 'Ofise ilk gelen kişi için bir liste yaz: neyi açacak, neyi dolduracak, kiminle iyi geçinecek?', 
        olcut: ['En az beş öbek fiil.', '{it} ya da {them} ortada, iki kez.', 'Bir {look out}, {hurry up} ya da {get on with}.'], ornek: 'Good morning, first person! Turn on the heating and sit down for a minute. The coffee machine’s on the left. Turn it on, but don’t walk away from it. It breaks down on Mondays. Somebody will bring a form. Fill it in and give it back. Look out for the third step on the stairs. You’ll get on with everybody except the printer. Good luck!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'İki küçük kelime, {up} ile {down}, fiillerin peşinde yarışıyor. Hangisi daha çok fiil kapacak?', 
        olcut: ['{up} en az üç fiil kapıyor.', '{down} en az üç fiil kapıyor.', 'Bir fiil ikisini de istiyor. Sonunda ne oldu?'], ornek: 'Up: I’ve got wake, get and hurry. Down: I’ve got sit, lie and break. Up: Give up! You’ll never win. Down: Calm down. The race isn’t over. Up: Cheer up is mine, too. Down: Nobody writes things up. They write them down. Up: That’s not true. They do both! Then a small word came in. “I’m Off,” it said. “Take and turn are coming with me.” Up and Down looked at each other.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Kapıda {Please come in}, uygulamada {Sign up}, cihazda {Turn off} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek öbek fiiller yakaladım.', 'Küçük kelimenin ne kattığını söyledim.', 'Kendi düğmemi yazdım.'], ornek: 'A website says: Sign up for free. It means: give us your name. My phone says: Turn off all alarms? I said no. On a shop door I read: Come in, we’re open! The small word shows the way. My own button would say: Wake me up when it’s Friday.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Sit ___ and tell me everything.',  secenek: ['down', ['over', 'Oturmak: {sit down}. Hareket aşağı doğru.'], ['off', 'Oturmak: {sit down}. {off} ayrılmayı gösterir.']],  tr: 'Otur da bana her şeyi anlat.', neden: '{sit down, lie down, calm down}: hareket aşağı doğru.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'take', fiil: 'take / them / off', cumle: 'Your shoes are dirty. Please ___!', cevap: ['take them off'],  tani: { 'take off them': 'Zamir ortaya girer: {take them off}.', 'take it off': 'Ayakkabılar çoğul: {them}.', 'take them out': 'Giysi çıkarmak {take off}: {take them off}.' },  tr: 'Ayakkabıların kirli. Lütfen çıkar!', neden: '{them} fiil ile küçük kelimenin arasında.' },
      { id: 'h3', tur: 'sec', cumle: 'The dog ran ___ when it saw the bath.',  secenek: ['away', ['over', '{run over} arabayla ezmek! Kaçmak: {run away}.'], ['out of', '{run out of} bitirmek, tükenmek. Kaçmak: {run away}.']],  tr: 'Köpek banyoyu görünce kaçtı.', neden: '{run away (from)}: kaçmak. {away} uzaklaşmayı gösterir.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get / by', cumle: 'I don’t speak much Italian, but I ___.', cevap: ['get by', 'can get by'],  tani: { 'get on': '{get on} anlaşmak. İdare etmek: {get by}.', 'get up': '{get up} kalkmak. İdare etmek: {get by}.', 'get': 'Küçük kelime gerekli: {get by}.' },  tr: 'Çok İtalyancam yok ama idare ederim.', neden: '{get by}: yetecek kadarla idare etmek.' },
      { id: 'h5', tur: 'sec', cumle: 'Cheer ___! It’s only rain.',  secenek: ['up', ['on', '{cheer somebody on} tezahürat yapmak. Neşelenmek: {cheer up}.'], ['out', 'Neşelenmek: {cheer up}.']],  tr: 'Neşelen! Altı üstü yağmur.', neden: '{cheer up}: morali düzelmek. {up} burada iyiye gidiş.' },
      { id: 'h6', tur: 'diz', tr: 'Bunu benim için yaz.', parca: ['Write', 'it', 'down', 'for me.'], sahte: ['on', 'Write down'],  neden: 'Zamir ortada: {write it down}. Not etmek.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Aynı fiil, küçük kelimeyle yeni anlam kazanır. İkiliyi tek kelime gibi öğren.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{it, them} fiil ile küçük kelimenin arasına girer: {turn it off, put them on}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Uzun nesne iki yere girer, zamir yalnızca ortaya. Üçlü takım ({look forward to}) hiç ayrılmaz.' };
      }
    ]
  });
})();
