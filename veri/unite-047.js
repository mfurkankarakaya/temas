/* Ünite 47: Dolaylı anlatım 1 (He said that ...) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [kişi, zamir, söylenen, aktarılan başı, boşluk, kök, ipucu fiil, devam, TR söylenen, TR aktarım, tek kelimelik sapma] */
  var DEDI = {
    gunluk: [
      ['Mina', 'she', 'I’m hungry.', 'was', 'be', 'be', 'hungry', 'Mina: “Acıktım.”', 'Mina acıktığını söyledi.', { 'is': 'Söz dün söylendi, {is} bir adım geri gider: {was}.' }],
      ['Kerem', 'he', 'I live near the sea.', 'lived', 'live', 'live', 'near the sea', 'Kerem: “Denize yakın oturuyorum.”', 'Kerem denize yakın oturduğunu söyledi.', { 'live': 'Artık “ben” yok, zaman da bir adım geride: {lived}.' }],
      ['Ece', 'she', 'I can’t find my keys.', 'couldn’t find', 'find', 'can’t / find', 'her keys', 'Ece: “Anahtarlarımı bulamıyorum.”', 'Ece anahtarlarını bulamadığını söyledi.', { 'cannot find': '{can} bir adım geri gider: {couldn’t find}.' }],
      ['Sam', 'he', 'I’ll bring the cake.', 'would bring', 'bring', 'will / bring', 'the cake', 'Sam: “Pastayı ben getiririm.”', 'Sam pastayı getireceğini söyledi.', { 'will bring': '{will} bir adım geri gider: {would bring}.' }],
      ['Deniz', 'he', 'I’ve lost my phone.', 'had lost', 'lose', 'have / lose', 'his phone', 'Deniz: “Telefonumu kaybettim.”', 'Deniz telefonunu kaybettiğini söyledi.', { 'has lost': '{has} bir adım geri gider: {had lost}.', 'have lost': '{have} bir adım geri gider: {had lost}.' }]
    ],
    kariyer: [
      ['The manager', 'she', 'I’m very busy.', 'was', 'be', 'be', 'very busy', 'Müdür: “Çok yoğunum.”', 'Müdür çok yoğun olduğunu söyledi.', { 'is': 'Söz o gün söylendi, {is} bir adım geri gider: {was}.' }],
      ['Deniz', 'he', 'I work at home on Fridays.', 'worked', 'work', 'work', 'at home on Fridays', 'Deniz: “Cumaları evden çalışıyorum.”', 'Deniz cumaları evden çalıştığını söyledi.', { 'work': 'Zaman bir adım geride: {worked}.' }],
      ['The client', 'she', 'I can’t open the file.', 'couldn’t open', 'open', 'can’t / open', 'the file', 'Müşteri: “Dosyayı açamıyorum.”', 'Müşteri dosyayı açamadığını söyledi.', { 'cannot open': '{can} bir adım geri gider: {couldn’t open}.' }],
      ['Nora', 'she', 'I’ll send the photos.', 'would send', 'send', 'will / send', 'the photos', 'Nora: “Fotoğrafları gönderirim.”', 'Nora fotoğrafları göndereceğini söyledi.', { 'will send': '{will} bir adım geri gider: {would send}.' }],
      ['The driver', 'he', 'I’ve found the address.', 'had found', 'find', 'have / find', 'the address', 'Sürücü: “Adresi buldum.”', 'Sürücü adresi bulduğunu söyledi.', { 'has found': '{has} bir adım geri gider: {had found}.', 'have found': '{have} bir adım geri gider: {had found}.' }]
    ]
  };
  /* [ortadaki gerçek, sözün başı, doğru, [sapma, neden], [sapma, neden], sözün sonu, TR] */
  var SASIRMA = [
    ['It’s raining!', 'it', 'would be', ['would being', '{would} yanında fiil yalın kalır: {would be}.'], ['is', 'Yağmur ortada, {is} gerçeğe uymuyor. Söz bir adım geride: {would be}.'], 'sunny', 'Yağmur yağıyor! Hani hava güneşli olacaktı!'],
    ['There’s no milk.', 'there', 'was', ['is', 'Dolap boş, {is} gerçeğe uymuyor. Bir adım geri: {was}.'], ['be', 'Çekimli bir biçim gerekir: {was}.'], 'some in the fridge', 'Süt yok. Hani dolapta vardı!'],
    ['This soup is burning my mouth!', 'it', 'wasn’t', ['isn’t', 'Ağzın yanıyor, {isn’t} gerçeğe uymuyor. Bir adım geri: {wasn’t}.'], ['didn’t', '{hot} bir sıfat, yanında {be} ister: {wasn’t}.'], 'hot', 'Bu çorba ağzımı yakıyor! Hani sıcak değildi!'],
    ['You’re eating chicken!', 'you', 'were', ['are', 'Tabak ortada, {are} gerçeğe uymuyor. Bir adım geri: {were}.'], ['did', '{a vegetarian} yanında {be} gerekir: {were}.'], 'a vegetarian', 'Tavuk yiyorsun! Hani vejetaryendin!']
  ];
  /* [söylenen, aktarılan: zamir çevirisi, sapma1, sapma2, TR] */
  var ZAMIR = {
    gunluk: [['Ece', 'I love my new room.', 'she loved her', 'I loved my', 'she loved my', 'new room', 'Ece yeni odasını çok sevdiğini söyledi.'], ['Kerem', 'My sister is here with me.', 'his sister was there with him', 'my sister was there with me', 'his sister was there with me', '', 'Kerem ablasının yanında olduğunu söyledi.'], ['Mina', 'I miss my dog.', 'she missed her', 'I missed my', 'she missed my', 'dog', 'Mina köpeğini özlediğini söyledi.']],
    kariyer: [['Sam', 'I like my job.', 'he liked his', 'I liked my', 'he liked my', 'job', 'Sam işini sevdiğini söyledi.'], ['Deniz', 'I need my laptop.', 'he needed his', 'I needed my', 'he needed my', 'laptop', 'Deniz dizüstü bilgisayarına ihtiyacı olduğunu söyledi.'], ['Kerem', 'I know my customers.', 'he knew his', 'I knew my', 'he knew my', 'customers', 'Kerem müşterilerini tanıdığını söyledi.']]
  };
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 47,
    slogan: 'Dedi ki: bir adım geri',
    kesif: {
      tur: 'tablo',
      giris: 'Nora sana dün telefonda bir şeyler söyledi. Bugün Kerem’e aktarıyorsun. “Aktar”a geçince hangi kelimeler değişiyor?',
      gruplar: [['Nora ne dedi?', ['Yorgunum', 'Gelirim', 'Kaybettim', 'Yüzemem']], ['Sözü kim söylüyor?', ['Nora, dün', 'Sen, bugün']]],
      kur: function (s) {
        return [
          [{ parca: ['“I', ['’m', 'p-s'], ' tired.”'], tr: '“Yorgunum.”' }, { parca: ['Nora said she ', ['was', 'p-ing'], ' tired.'], tr: 'Nora yorgun olduğunu söyledi.' }],
          [{ parca: ['“I', ['’ll', 'p-s'], ' come on Friday.”'], tr: '“Cuma gelirim.”' }, { parca: ['Nora said she ', ['would', 'p-ing'], ' come on Friday.'], tr: 'Nora cuma geleceğini söyledi.' }],
          [{ parca: ['“I', ['’ve', 'p-s'], ' lost my map.”'], tr: '“Haritamı kaybettim.”' }, { parca: ['Nora said she ', ['had', 'p-ing'], ' lost her map.'], tr: 'Nora haritasını kaybettiğini söyledi.' }],
          [{ parca: ['“I ', ['can’t', 'p-s'], ' swim.”'], tr: '“Yüzme bilmiyorum.”' }, { parca: ['Nora said she ', ['couldn’t', 'p-ing'], ' swim.'], tr: 'Nora yüzme bilmediğini söyledi.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'İki şey değişti. {I} artık {she}, çünkü konuşan sensin. Fiil de **bir adım geriye** gitti: {am → was, will → would, have → had, can → could}.'
    },
    ogren: {
      sezdir: 'Telefonu kapattın, içeriden sesleniyorlar: “Ne diyor?” Türkçede cümleyi küçük bir pakete sararsın: “Yorgun **olduğunu** söyledi.” İngilizce paket yapmaz. Cümleyi olduğu gibi bırakır, yalnızca saati biraz geri alır: {She said she was tired.}',
      mantik: [
        'Söz geçmişte söylendiyse fiil bir adım geri gider: {am/is → was}, {do → did}, {will → would}, {can → could}, {have done → had done}. {must} genellikle {had to} olur. {would, could, should, might} zaten geridedir, yerinde kalır.',
        'Kişiler de değişir: Nora’nın {I} dediği senin ağzında {she}, {my} dediği {her} olur. {that} isteğe bağlıdır ve konuşurken çoğu kez düşer: {He said (that) he was ill.} Past simple olduğu gibi kalabilir: {She said she lost it / had lost it.}'
      ],
      kurulum: [
        ['Şimdiki → geçmiş', 'I’m cold. → He said he was cold.', 'am/is/are → was/were'],
        ['Geniş → geçmiş', 'I work here. → She said she worked there.', 'yalın fiil → 2. biçim'],
        ['Gelecek', 'I’ll call you. → He said he’d call me.', 'will → would'],
        ['Perfect', 'I’ve finished. → She said she’d finished.', 'have → had'],
        ['Yapabilmek', 'I can’t come. → He said he couldn’t come.', 'can → could']
      ],
      kullanim: [
        { ad: 'Birinin sözünü aktarmak', ac: '{said} + (that) + bir adım geri.', gunluk: [['Mum said dinner was ready.', 'Annem yemeğin hazır olduğunu söyledi.'], ['Ece said she couldn’t hear the music.', 'Ece müziği duyamadığını söyledi.']], kariyer: [['The client said he liked the first design.', 'Müşteri ilk tasarımı beğendiğini söyledi.']] },
        { ad: 'Söz ve plan aktarmak', ac: '{will} yerine {would}, {going to} yerine {was going to}.', gunluk: [['You said you’d help me!', 'Bana yardım edeceğini söylemiştin!']], kariyer: [['They said they were going to open a second shop.', 'İkinci bir dükkân açacaklarını söylediler.']] },
        { ad: 'Düşünceyi aktarmak', ac: '{thought, knew, told me, promised} da aynı kuralı izler.', gunluk: [['I thought you were asleep.', 'Seni uyuyor sanıyordum.'], ['I didn’t know you had a sister.', 'Kız kardeşin olduğunu bilmiyordum.']], kariyer: [['I thought the meeting was at three.', 'Toplantıyı üçte sanıyordum.']] },
        { ad: 'Söz ile gerçek çelişince', ac: 'Karşındaki söylediğinin tersini yapıyorsa geri adım şarttır.', gunluk: [['You said you didn’t like fish!', 'Hani balık sevmiyordun!']], kariyer: [['He said the office was empty, but I can hear voices.', 'Ofisin boş olduğunu söyledi ama sesler duyuyorum.']] },
        { ad: 'Past olan söz', ac: 'İki yol da doğal: aynen bırak ya da {had} ekle.', gunluk: [['Sam said he lost his ticket. / Sam said he’d lost his ticket.', 'Sam biletini kaybettiğini söyledi.']], kariyer: [['Deniz said he sent it on Monday.', 'Deniz onu pazartesi gönderdiğini söyledi.']] }
      ],
      yazim: [
        ['he’d', 'İki işi var: he’d come = he would come, he’d gone = he had gone. Arkasındaki fiil söyler.'],
        ['He said he was ill.', 'Dolaylı anlatımda tırnak kullanılmaz.']
      ],
      tuzaklar: [
        { yanlis: 'She said I am tired.', dogru: 'She said she was tired.', neden: 'Tırnaksız {I} artık sensin! Yorgun olan o: {she was}.' },
        { yanlis: 'He said that he will call me yesterday.', dogru: 'He said that he would call me yesterday.', neden: 'Söz geçmişte verildi, {will} de bir adım geri gider: {would}.' },
        { yanlis: 'I thought you are at home.', dogru: 'I thought you were at home.', neden: '“Evdesin sanıyordum.” Türkçede “-sin” yerinde durur, İngilizcede {thought} arkasındakini de geri çeker.' },
        { yanlis: 'Kerem said his car was broke.', dogru: 'Kerem said his car was broken.', neden: 'Geri giden yalnızca {is → was}. {broken} olduğu gibi kalır.' },
        { yanlis: 'She said she musted go.', dogru: 'She said she had to go.', neden: '{must} fiilinin geçmişi yoktur. Aktarırken {had to} yerini alır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Kerem said he’d be here at five.', durum: 'Ece saatine bakıyor. Kerem ona ne demiş?', secenekTr: true,
        secenek: ['“Beşte orada olurum.”', ['“Beşte oradaydım.”', '{he’d be} = {he would be}. Kerem gelecekten söz etmiş: {I’ll be}.'], ['“Beşe kadar orada olamam.”', 'Cümlede olumsuzluk yok. Kerem gelme sözü vermiş.']],
        tr: 'Kerem beşte burada olacağını söyledi.', neden: 'Kerem’in {I’ll} dediği aktarırken {he’d} oldu.', ipucu: ['{he’d} + yalın fiil: {had} mı, {would} mu?', '{would} geri gitmeden önce neydi?'] },
      { id: 'n2', tur: 'sec', durum: 'Mina dün sana “I’m learning to drive” dedi. Bugün ablana anlatıyorsun.', cumle: 'Mina said she ___ to drive.',
        secenek: ['was learning', ['am learning', '{am} yalnızca {I} ile gelir. Artık {she}, zaman da geride: {was}.'], ['learning', '{be} parçası eksik: {was learning}.']],
        tr: 'Mina araba kullanmayı öğrendiğini söyledi.', neden: '{am learning} bir adım geri: {was learning}.', ipucu: ['{I’m} kimin ağzındaydı, şimdi kim konuşuyor?', '{am} bir adım geri gidince ne olur?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'like', fiil: 'like', durum: 'Sam geçen hafta “I like Turkish coffee” dedi. Bugün ona kahve yapıyorsun.', cumle: 'Sam said he ___ Turkish coffee.', cevap: ['liked', 'likes'],
        tani: { like: '{he} geldi, söz de geçmişte: {liked}.', 'had liked': 'Bu iki adım geri. {like → liked} yeter.' },
        tr: 'Sam Türk kahvesini sevdiğini söyledi.', neden: 'Present simple bir adım geri: {liked}. Hâlâ seviyorsa {likes} de olur; ayrıntısı bir sonraki ünitede.', ipucu: ['Söz geçen hafta söylendi.', 'Yalın fiil → ikinci biçim.'] },
      { id: 'n4', tur: 'diz', durum: 'Nora “I can’t come to the party” diye yazdı. Herkes merak ediyor.', tr: 'Nora partiye gelemeyeceğini söyledi.', parca: ['Nora', 'said', 'she', 'couldn’t', 'come', 'to the party.'], sahte: ['coming', 'I'],
        neden: '{I can’t} aktarırken {she couldn’t} olur.', ipucu: ['Gelemeyen kim: sen mi, Nora mı?', '{can} bir adım geri gider.'] },
      { id: 'n5', tur: 'sec', durum: 'Kapıyı açtın, salonda Kerem oturuyor. Oysa evde yok sanıyordun.', cumle: 'Oh! I thought you ___ out.',
        secenek: ['were', ['are', '{thought} arkasındakini de geri çeker: {were}.'], ['being', 'Cümle çekimli bir {be} ister: {were}.']],
        tr: 'Aa! Seni dışarıda sanıyordum.', neden: '{I thought} + bir adım geri: {you were}.', ipucu: ['“Sanıyordum” geçmişte. Arkasındaki fiil ne yapar?', '{are} bir adım geri gidince ...'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'break', fiil: 'have / break', durum: 'Kardeşin dün “I’ve broken my arm!” diye içeri daldı. Kolu sapasağlamdı.', cumle: 'He said he ___ his arm, but it was a joke!', cevap: ['had broken', 'broke'],
        tani: { 'has broken': 'Şaka dünde kaldı, {has} bir adım geri gider: {had broken}.', 'had broke': '{break, broke, broken}: {had} yanında üçüncü biçim.', 'have broken': '{he} ile ve bir adım geride: {had broken}.' },
        tr: 'Kolunu kırdığını söyledi ama şakaymış!', neden: '{have broken} bir adım geri: {had broken}.', ipucu: ['{’ve} hangi kelimenin kısası?', '{have} → {had}, üçüncü biçim yerinde kalır.'] },
      { id: 'n7', tur: 'sec', durum: 'Garson “I’ll bring your soup in a minute” dedi. Yarım saat oldu.', cumle: 'The waiter said he ___ our soup in a minute!',
        secenek: ['would bring', ['would brought', '{would} yanında fiil yalın kalır: {would bring}.'], ['is bring', '{will} geri gidince {would} olur: {would bring}.']],
        tr: 'Garson çorbamızı bir dakikaya getireceğini söyledi!', neden: '{will bring} bir adım geri: {would bring}.', ipucu: ['{I’ll} hangi kelimenin kısası?', '{will} → {would}, fiil yalın.'] },
      { id: 'n8', tur: 'diz', durum: 'Deniz’in elinde bir keman gördün. Çok şaşırdın.', tr: 'Keman çaldığını bilmiyordum!', parca: ['I', 'didn’t know', 'you', 'played', 'the violin!'], sahte: ['playing', 'that'],
        neden: '{didn’t know} da geri çeker: {you play} → {you played}.', ipucu: ['“Bilmiyordum” cümlenin öbür yarısını da etkiler.', '{didn’t know} + özne + ikinci biçim.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be', durum: 'Kuzenin “I’m on a diet” demişti. Şimdi buzdolabının ışığında pasta yiyor.', diyalog: [['Sen', 'You said you ___ on a diet!'], ['Kuzenin', 'I am! This is only my first piece.']], cevap: ['were'],
        tani: { was: '{you} ile {were}.', are: 'Sözü geçmişte söyledi, üstelik gerçek başka: {were}.', 'had been': 'İki adım geri gitmiş oldun. {are → were} yeter.' },
        tr: 'Hani diyetteydin!', neden: '{I’m} → {you were}: hem kişi hem zaman değişti.', ipucu: ['{I’m} senin ağzında {you ...} olur.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş aynı kişiyi anlatıyor.', diyalog: [['Mina', 'Kerem said he’d eaten.'], ['Sam', 'Kerem said he’d eat.']],
        secenek: ['Mina’ya göre Kerem tok, Sam’e göre yemek henüz yenmedi.', ['Mina’ya göre yemek yenmedi, Sam’e göre Kerem tok.', '{he’d eaten} = {he had eaten}: yemiş. Tok diyen Mina.'], ['İkisine göre de Kerem yemeğini yemiş.', '{he’d eat} = {he would eat}: yiyecek. Sam gelecekten söz ediyor.']],
        tr: 'Mina: Kerem yemek yediğini söyledi. Sam: Kerem yemek yiyeceğini söyledi.', neden: '{’d} iki ayrı kelimeyi saklar. Arkasında üçüncü biçim varsa {had}, yalın fiil varsa {would}.', ipucu: ['{’d} arkasındaki fiilin biçimine bak.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: 'must', durum: 'Dün Ece partiden erken ayrıldı. “I must catch the last bus” demişti.', diyalog: [['Nora', 'Why did Ece leave so early last night?'], ['Sen', 'She said she ___ catch the last bus.']], cevap: ['had to'],
        tani: { must: '{must} aktarırken genellikle {had to} olur.', 'have to': 'Bir adım geri: {had to}.', 'has to': 'Bir adım geri: {had to}.' }, kural: '{must} geri gidince {had to} olur.',
        tr: 'Son otobüse yetişmesi gerektiğini söyledi.', neden: 'Söz geçmişe taşınınca {must} yetmez, geçmişi yoktur. Zorunluluğu {had to} üstlenir.', ipucu: ['{must} geçmişte hangi kalıba sığınır?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora film gecesine gelemedi, seni arıyor. Kerem ile Mina’nın orada neler söylediğini ona aktar.', diyalog: [['Nora', 'Tell me everything! What did Kerem and Mina say about the film?'], ['Sen', '...']],
        olcut: ['En az üç {said} cümlem var.', 'Fiilleri bir adım geri aldım.', '{I} ve {my} kelimelerini doğru kişiye çevirdim.'], ornek: 'Well, Kerem said it was the worst film of the year. He said he could write a better one! Mina said she loved the music. She said she’d cried twice. Then Kerem said he hadn’t cried, but his eyes were red. We all laughed!' },
      { id: 'o5', tur: 'sec', durum: 'Sam komşudan duyduğu haberi getiriyor.', diyalog: [['Sam', 'I met Mrs Kaya. She said she ___ her cat.'], ['Sen', 'Oh, that’s great news!']],
        secenek: ['had found', ['had find', '{had} yanında üçüncü biçim gelir: {found}.'], ['have found', '{she} ile {have} olmaz, üstelik bir adım geri gerekir: {had found}.']],
        tr: 'Kaya Hanım’la karşılaştım. Kedisini bulduğunu söyledi.', neden: '“I’ve found my cat” → {she had found her cat}.', ipucu: ['Kadın “I’ve found” demiş. {have} bir adım geri giderse?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'rain', fiil: 'be going to / rain', durum: 'Güneşli bir gün bitti. Deniz koca şemsiyesiyle eve döndü, şemsiye kupkuru.', diyalog: [['Ece', 'Why did you take an umbrella today?'], ['Deniz', 'The weather man said it ___!']], cevap: ['was going to rain', 'would rain'],
        tani: { 'is going to rain': '{is} bir adım geri gider: {was going to rain}.', rained: 'Yağmur henüz yağmadı, yağacaktı: {was going to rain}.', 'was going rain': '{to} eksik: {was going to rain}.' },
        tr: 'Havayı sunan adam yağmur yağacağını söyledi!', neden: '{is going to} bir adım geri: {was going to}.', ipucu: ['“It’s going to rain” demiş. Yalnızca bir kelime geri gider.'] },
      { id: 'o7', tur: 'diz', durum: 'Berber “your hair will grow back” demişti. Bir ay geçti, sen aynaya bakıyorsun.', tr: 'Saçımın yeniden uzayacağını söyledi.', parca: ['He', 'said', 'my hair', 'would', 'grow back.'], sahte: ['your hair', 'growing back.'],
        neden: '{your} senin ağzında {my}, {will} de {would} olur.', ipucu: ['Berberin {your} dediği saç kimin?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Çocukken büyüklerin sana söylediği şeyleri hatırla: kim ne dedi, hangisi doğru çıktı? “Hani” diye başlayan bir sitem de ekle.',
        olcut: ['En az üç kişinin sözünü aktardım.', 'Zamanları bir adım geri aldım.', 'Söz ile gerçeği {but} ile karşılaştırdım.'], ornek: 'My grandma said the moon was made of cheese. My uncle said he had a pet lion. I believed them both! My teacher said I would be a doctor, but I’m scared of blood. Dad said he’d buy me a horse when I was ten. Dad, you said it was a promise! I’m still waiting.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Son günlerde bir arkadaşınla konuştuklarını üçüncü birine anlat. O ne dedi, sen ne dedin, sonunda ne kararlaştırdınız?', kariyer: 'Kaçıran bir iş arkadaşına toplantıyı özetle. Kim ne dedi, neye itiraz edildi, sonunda ne kararlaştırıldı?',
        olcut: ['{said} ve {thought} kullandım.', 'Bir {would} ya da {was going to} cümlesi var.', 'Kimin söylediği hep belli.'], ornek: 'You missed a funny meeting! Deniz said the new chairs were too small. The manager said she liked them because nobody could sleep. Sam said he’d never slept in a meeting. I thought that was a joke! In the end she said we would try them for one month.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Falcı, ünlü bir kâhin ya da konuşan bir papağan: birinin sana söylediklerini uydur ve neyin tuttuğunu anlat.',
        olcut: ['En az iki {said ... would} cümlesi.', 'Gerçekte olanı past simple ile yazdım.', 'Zamirleri kontrol ettim.'], ornek: 'I met a parrot in Izmir. It said I would be rich. It said I was going to meet a tall stranger. Ten minutes later I met a tall police officer. He said I couldn’t park there. The parrot said nothing!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dizilerde {You said you loved me!, I thought you were dead!} ne çok geçer. İki örnek bul ya da hatırla. Asıl söz neydi? Geri sar ve yaz.',
        olcut: ['Gerçek örnekler yakaladım.', 'Asıl sözü tırnak içinde yazdım.', 'Değişen kelimeleri gösterdim.'], ornek: 'In a film a man says: You said you’d wait for me! Her words were: “I’ll wait for you.” So “will” became “would”. In another one a woman says: I thought you were my friend. That one still hurts me!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Grandpa said he ___ ghosts, but he sleeps with the light on.', secenek: ['didn’t believe in', ['doesn’t believed in', '{doesn’t} yanında ikinci biçim olmaz. Bir adım geri: {didn’t believe in}.'], ['not believed in', 'Olumsuz {did} ister: {didn’t believe in}.']], tr: 'Dedem hayaletlere inanmadığını söyledi ama ışığı açık uyuyor.', neden: '{don’t believe} bir adım geri: {didn’t believe}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'will / be', cumle: '“It won’t hurt,” said the dentist. Well, he said it ___ hurt, and it did!', cevap: ['wouldn’t'], tani: { 'will not': '{won’t} bir adım geri gider: {wouldn’t}.', 'did not': '{won’t} geri gidince {wouldn’t} olur.', would: '{won’t} olumsuz: {wouldn’t}.' }, kural: '{won’t} → {wouldn’t}.', tr: 'Diş hekimi “Acımayacak” dedi. Acımayacağını söyledi ama acıdı!', neden: '{won’t} bir adım geri: {wouldn’t}.' },
      { id: 'h3', tur: 'sec', cumle: 'I thought today ___ Sunday! I’m so late for work!', secenek: ['was', ['is', '{thought} arkasındakini geri çeker: {was}.'], ['be', 'Çekimli biçim gerekir: {was}.']], tr: 'Bugünü pazar sandım! İşe çok geç kaldım!', neden: '{I thought} + bir adım geri.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'have / never / see', cumle: 'When I first met Sam, he said he ___ snow. Now he’s a ski teacher!', cevap: ['had never seen'], tani: { 'has never seen': 'O gün geride kaldı, {has} bir adım geri gider: {had never seen}.', 'have never seen': '{he} ile ve bir adım geride: {had never seen}.', 'never saw': 'O güne kadarki deneyim: {had never seen}.' }, tr: 'Sam’le ilk tanıştığımda hiç kar görmediğini söylemişti. Şimdi kayak öğretmeni!', neden: '{have seen} bir adım geri: {had seen}. {never} araya girer.' },
      { id: 'h5', tur: 'sec', cumle: '“My phone is dead.” Mina said ___ phone was dead.', secenek: ['her', ['my', '{my} artık senin telefonun olur. Mina’nınki: {her}.'], ['she', 'Telefonun sahibi gerekir: {her}.']], tr: '“Telefonumun şarjı bitti.” Mina telefonunun şarjının bittiğini söyledi.', neden: 'Aktaran sensin: {my} → {her}.' },
      { id: 'h6', tur: 'diz', tr: 'Bana mesaj atacağını söylemiştin!', parca: ['You', 'said', 'you', 'would', 'text me!'], sahte: ['texted me!', 'to'], neden: '{I’ll text you} → {you would text me}.' }
    ],

    uret: [
      function () {
        var o = al(DEDI);
        return { tur: 'yaz', zaman: 'kalip', kok: o[4], fiil: o[5], tani: o[9], cumle: '“' + o[2] + '” That day ' + o[0].replace('The', 'the') + ' said ' + o[1] + ' ___ ' + o[6] + '.', cevap: /^had /.test(o[3]) ? [o[3], o[3].slice(4)] : /^(?:live|work)$/.test(o[4]) ? [o[3], o[4] + 's'] : [o[3]], tr: o[7] + ' ' + o[8], neden: 'Aktarırken fiil bir adım geri gider: {' + o[3] + '}.' };
      },
      function () {
        var o = al(ZAMIR);
        return { tur: 'sec', cumle: '“' + o[1] + '” ' + o[0] + ' said ___' + (o[5] ? ' ' + o[5] : '') + '.',
          secenek: [o[2], [o[3], 'Tırnaksız {I, my, me} seni gösterir. Konuşan ' + o[0] + ' idi: {' + o[2] + '}.'], [o[4], 'Kişilerden biri dönüşmemiş, biri hâlâ seni gösteriyor: {' + o[2] + '}.']],
          tr: o[6], neden: 'Hem fiil geri gider hem de {I, my} üçüncü kişiye döner.' };
      },
      function () {
        var o = R.sec(SASIRMA);
        return { tur: 'sec', cumle: o[0] + ' But you said ' + o[1] + ' ___ ' + o[5] + '!',
          secenek: [o[2], o[3], o[4]],
          tr: o[6], neden: 'Söz ile gerçek çelişiyor, söz bir adım geri gider: {you said ... ' + o[2] + '}.' };
      }
    ]
  });
})();
