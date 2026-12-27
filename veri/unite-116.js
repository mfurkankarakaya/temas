/* Ünite 116: as (iken; -dıkça; tam o sırada: just as; -dığı için) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var HANGI = {
    gunluk: [['The phone rang ', 'just as', 'as just', 'Sıra sabit: {just as}, “tam o sırada”.', 'during', '{during} isim ister. Arkada tam cümle var: {just as}.', ' I got into the bath.', 'Tam banyoya girdiğim sırada telefon çaldı.'], ['', 'As', 'So', '{So} sonucu verir ve ikinci yarıda durur. Neden başta: {As}.', 'Because of', '{Because of} isim ister. Arkada tam cümle var: {As}.', ' it was raining, we stayed at home.', 'Yağmur yağdığı için evde kaldık.'], ['I hummed a song ', 'as', 'during', '{during} isim ister. Arkada tam cümle var: {as}.', 'so', '{so} sonucu verir. “-ken”: {as}.', ' I washed the dishes.', 'Bulaşık yıkarken bir şarkı mırıldandım.'], ['', 'As', 'Than', '{Than} karşılaştırır. “-dıkça”: {As}.', 'During', '{During} isim ister. Arkada tam cümle var: {As}.', ' we climbed higher, it got colder.', 'Yukarı tırmandıkça hava soğudu.']],
    kariyer: [['', 'As', 'So', '{So} sonucu verir ve ikinci yarıda durur. Neden başta: {As}.', 'Because of', '{Because of} isim ister. Arkada tam cümle var: {As}.', ' nobody else was free, I did it myself.', 'Başka kimse boş olmadığı için kendim yaptım.'], ['The boss walked in ', 'just as', 'as just', 'Sıra sabit: {just as}, “tam o sırada”.', 'during', '{during} isim ister. Arkada tam cümle var: {just as}.', ' I opened a game.', 'Tam bir oyun açtığım sırada patron içeri girdi.'], ['He fell ', 'as', 'during', '{during} isim ister. Arkada tam cümle var: {as}.', 'as well', '{as well} “de, da” demek ve sona gelir. “-ken”: {as}.', ' he was getting off the bus.', 'Otobüsten inerken düştü.'], ['', 'As', 'That', '{That} neden söylemez: {As}.', 'Because of', '{Because of} isim ister. Arkada tam cümle var: {As}.', ' tomorrow’s a holiday, the bank’s closed.', 'Yarın tatil olduğu için banka kapalı.']]
  };
  /* [cümle başı, fiil, cevap, sapma, neden, devam, TR] as ile iki işin zamanı */
  var KUR = [['I cut my finger as I ', 'chop onions', 'was chopping onions', 'am chopping onions', 'Hikâye geçmişte: {was chopping}.', '.', 'Soğan doğrarken parmağımı kestim.', 'chop'], ['Turn off the light as you ', 'leave', 'leave', 'will leave', '{as} arkasında {will} gelmez: {leave}.', ', please.', 'Çıkarken ışığı kapat lütfen.', 'leave'], ['She waved as the train ', 'leave', 'left', 'leaves', 'Hikâye geçmişte: {left}.', '.', 'Tren kalkarken el salladı.', 'leave'], ['As she ', 'not / have / a key', 'didn’t have a key', 'did not had a key', '{didn’t} yanında fiil yalın: {have}.', ', she waited outside.', 'Anahtarı olmadığı için dışarıda bekledi.', 'have'], ['We watched the balloon as it ', 'fly away', 'flew away', 'flies away', 'Hikâye geçmişte: {flew away}.', '.', 'Balon uçup giderken onu izledik.', 'fly']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] tek köprü yeter */
  var ANLAM = [['As I was tired, ', 'I went to bed early', 'so I went to bed early', '{As} nedeni zaten bağladı. {so} ikinci köprü olur.', 'but I went to bed early', '{but} zıtlık söyler. Burada neden ile sonuç var, tek köprü yeter.', '.', 'Yorgun olduğum için erken yattım.'], ['As it’s your birthday, ', 'I’ll cook tonight', 'so I’ll cook tonight', '{As} nedeni zaten bağladı. {so} ikinci köprü olur.', 'but I’ll cook tonight', '{but} zıtlık söyler. Burada neden ile sonuç var, tek köprü yeter.', '.', 'Doğum günün olduğu için bu akşam ben yemek yapacağım.'], ['As we had no eggs, ', 'we made soup', 'so we made soup', '{As} nedeni zaten bağladı. {so} ikinci köprü olur.', 'but we made soup', '{but} zıtlık söyler. Burada neden ile sonuç var, tek köprü yeter.', '.', 'Yumurtamız olmadığı için çorba yaptık.'], ['As she speaks Spanish, ', 'she helped the tourists', 'so she helped the tourists', '{As} nedeni zaten bağladı. {so} ikinci köprü olur.', 'but she helped the tourists', '{but} zıtlık söyler. Burada neden ile sonuç var, tek köprü yeter.', '.', 'İspanyolca bildiği için turistlere yardım etti.'], ['As the lift was broken, ', 'we took the stairs', 'so we took the stairs', '{As} nedeni zaten bağladı. {so} ikinci köprü olur.', 'but we took the stairs', '{but} zıtlık söyler. Burada neden ile sonuç var, tek köprü yeter.', '.', 'Asansör bozuk olduğu için merdivenden çıktık.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 116,
    slogan: 'Tam çıkarken çaldı telefon',
    kesif: {
      tur: 'sinif',
      giris: '{as} iki harfli bir bukalemun. Bazen iki işi **aynı ana** koyar (“-ken”), bazen bir **neden** söyler (“-dığı için”). Hangisi?',
      soru: 'Aynı anda mı, neden mi?',
      etiketler: [['an', 'Aynı anda: -ken'], ['neden', 'Neden: -dığı için']],
      maddeler: [
        { f: 'As I opened the door, the cat ran out.', tr: 'Kedi kapı aralığından fırladı.', k: 'an', cumle: 'As I opened the door = kapıyı açarken', ipucu: 'İki iş aynı saniyede oluyor.' },
        { f: 'As we’d missed the bus, we walked.', tr: 'Durakta kimse kalmamıştı.', k: 'neden', cumle: 'As we’d missed the bus = otobüsü kaçırdığımız için', ipucu: 'Yürümek zorunda kaldık. Niye?' },
        { f: 'I listened to the radio as I drove.', tr: 'Yol uzun, eller direksiyonda.', k: 'an', cumle: 'as I drove = araba kullanırken', ipucu: 'İki iş yan yana sürüyor.' },
        { f: 'As it’s late, I’ll take a taxi.', tr: 'Son otobüs de gitti.', k: 'neden', cumle: 'As it’s late = geç olduğu için', ipucu: 'Taksiye binme kararı neden çıktı?' },
        { f: 'She smiled as she read the letter.', tr: 'Gözleri satırlarda, dudağı yukarıda.', k: 'an', cumle: 'as she read = okurken', ipucu: 'Gülümsemek ve okumak birlikte.' },
        { f: 'As he hates fish, we had pizza.', tr: 'Menüde bir balık resmi vardı, kapattık.', k: 'neden', cumle: 'As he hates fish = balıktan nefret ettiği için', ipucu: 'Pizza seçimi kimin yüzünden?' }
      ],
      sonuc: 'Aynı {as}: iki iş yan yanaysa “-ken” ({as I drove}), biri ötekinin sebebiyse “-dığı için” ({as it’s late}). Hangisi olduğunu cümlenin **mantığı** söyler.'
    },
    ogren: {
      sezdir: 'Banyoya girdin, su sıcak, telefon çaldı. “**Tam** girerken!” İngilizcede bu anın kelimesi {just as}: {The phone rang just as I got into the bath.} Aynı küçük {as} bambaşka bir iş de görür: {As I was in the bath, I didn’t answer} derken “banyoda olduğum için” der. Türkçe iki ayrı ek kullanır, İngilizce tek kelime.',
      mantik: [
        'Zaman: {as} iki kısa işi ya da yan yana süren iki işi bağlar: {I waved as the train left. As we walked, it got darker.} İkisi birlikte artıyorsa “-dıkça”: {As I get older, I sleep less.} Tek bir ana nişan alıyorsan {just as}: “tam o sırada”.',
        'Neden: {As I was hungry, I found something to eat.} Neden çoğu zaman başta, karşındaki onu zaten biliyor gibi. Konuşurken nedeni {because} ya da {so} ile söylemek daha açık: {I was hungry, so ...}. {during} yerine geçmez: onun arkasına isim gelir.'
      ],
      kurulum: [
        ['Aynı anda', 'He sang as he cooked.', '... as + özne + fiil'],
        ['Tam o sırada', 'She called just as I was leaving.', 'just as + cümle'],
        ['-dıkça', 'As it got later, we got hungrier.', 'as + değişim, + değişim'],
        ['Neden', 'As you’re busy, I’ll come back.', 'as + neden, + sonuç'],
        ['Gelecek', 'Close the door as you go out.', 'as + geniş zaman, will yok']
      ],
      kullanim: [
        { ad: 'Hikâye anlatırken', ac: 'İki iş yan yana.', gunluk: [['As we were eating, a bird flew in.', 'Biz yemek yerken içeri bir kuş girdi.']], kariyer: [['I took notes as she spoke.', 'O konuşurken not aldım.']] },
        { ad: 'Tam o anda', ac: '{just as}: filmin en heyecanlı yeri.', gunluk: [['The bus left just as I arrived.', 'Tam ben vardığımda otobüs kalktı.']], kariyer: [['The screen froze just as I started.', 'Tam başladığım sırada ekran dondu.']] },
        { ad: 'Birlikte artan', ac: 'İki değişim yan yana ilerler: “-dıkça”. İkisi de aynı hızda sürer.', gunluk: [['As I get older, I like rain more.', 'Yaşlandıkça yağmuru daha çok seviyorum.']], kariyer: [['As the company grew, the meetings got longer.', 'Şirket büyüdükçe toplantılar uzadı.']] },
        { ad: 'Herkesin bildiği neden', ac: 'Neden başta, sonuç ardında.', gunluk: [['As it’s Sunday, let’s sleep late.', 'Pazar olduğu için geç kalkalım.']], kariyer: [['As we’re all here, let’s begin.', 'Hepimiz burada olduğumuza göre başlayalım.']] },
        { ad: 'Rica ve uyarı', ac: 'Bir iş yaparken bir de şunu yap.', gunluk: [['Take the rubbish out as you leave.', 'Çıkarken çöpü de at.']], kariyer: [['Please sign the list as you come in.', 'Girerken lütfen listeyi imzalayın.']] }
      ],
      yazim: [
        ['as', 'Konuşmada zayıf: “ız”. Yazıda başta gelince ardındaki cümlenin sonuna virgül.'],
        ['just as', 'İki kelime ve bu sırayla: just as I arrived.']
      ],
      tuzaklar: [
        { yanlis: 'As I was a child, I lived in Kars.', dogru: 'When I was a child, I lived in Kars.', neden: '“Çocukken” uzun bir dönem, bir iş değil. Dönemler {when} ister. {as} “çocuk olduğum için” gibi anlaşılır.' },
        { yanlis: 'As it was late, so we went home.', dogru: 'As it was late, we went home.', neden: '“Geç olduğu için, bu yüzden ...” iki köprü. {as} varken {so} düşer.' },
        { yanlis: 'During I was sleeping, the baby cried.', dogru: 'As I was sleeping, the baby cried.', neden: '“Uyur-ken”de fiil var. {during} yalnızca isimle: {during the night}.' },
        { yanlis: 'Turn it off as you will leave.', dogru: 'Turn it off as you leave.', neden: 'Gelecekten söz ediyorsun ama {as} arkasında {if, when} gibi geniş zaman.' },
        { yanlis: 'He called as just I sat down.', dogru: 'He called just as I sat down.', neden: '“Tam o sırada”daki “tam” öne gelir: {just as}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'As I was tired, I took a taxi.', durum: 'Mina eve erken geldi. Ne anlatıyor?', secenekTr: true,
        secenek: ['Yorgun olduğum için taksiye bindim.', ['Taksiye bindiğim için yoruldum.', '{As I was tired} neden, {I took a taxi} sonuç. Yer değiştirmiş.'], ['Yorgundum ama taksiye binmedim.', '{I took a taxi}: bindi. {As} burada “-dığı için”.']],
        tr: 'Yorgun olduğum için taksiye bindim.', neden: '{As} burada nedeni açıyor, sonuç ardından geliyor: “-dığım için”.', ipucu: ['İki yarı aynı anda olan iki iş mi, yoksa neden ile sonuç mu?', 'Mina neden taksiye bindi?'] },
      { id: 'n2', tur: 'sec', durum: 'Bir saattir beklediğin kargo geldi. Sen de o saniye duşa girmiştin.', cumle: 'The doorbell rang ___ I stepped into the shower!',
        secenek: ['just as', ['as just', 'Sıra sabit: {just as}. “Tam” öne gelir.'], ['during', '{during} isim ister: {during my shower}. Arkada {I stepped} cümlesi var.']],
        tr: 'Tam duşa girdiğim sırada kapı çaldı!', neden: 'Zil ile duş aynı saniyeye denk geldi. {just as} bu “tam o sırada” anlamını verir, arkasına cümle alır.', ipucu: ['“Tam o sırada” iki kelime.', '{I stepped}: özne ve fiil. Hangi kelime cümle alır?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'you / leave', durum: 'Kütüphanenin kapısında bir not: herkes ışıkları açık bırakıyor.', cumle: 'Please turn off the lights as ___.', cevap: ['you leave'],
        tani: { 'you will leave': '{as} arkasında {will} gelmez: {you leave}.', 'you left': 'Bir rica, her çıkışta geçerli: {you leave}.', leave: 'Özne de gerekir: {you leave}.', 'you leaving': 'Özneden sonra çekimli fiil: {you leave}.' },
        tr: 'Çıkarken ışıkları kapatın lütfen.', neden: '{as} + geniş zaman: gelecekteki işi de anlatır.', ipucu: ['“Çık-arken”: özne ve fiil.', '{will} yerine geniş zaman.'] },
      { id: 'n4', tur: 'diz', durum: 'Dedenin radyosu açık, elinde soğan, gözünde yaş.', tr: 'Yemek yaparken şarkı söyler.', parca: ['He sings', 'as', 'he cooks.'], sahte: ['during', 'so'],
        neden: 'Yemek ve şarkı yan yana sürüyor: {as} + özne + fiil.', ipucu: ['“Yap-arken”: arkada tam cümle var.', '{during} isim ister.'] },
      { id: 'n5', tur: 'sec', durum: 'Komşun kapıda, elinde kek. Sen de tam çıkıyordun.', cumle: '___ you’re busy, I’ll leave this here.',
        secenek: ['As', ['So', '{So} sonucu verir, ikinci yarıda durur. Neden başta: {As}.'], ['Because of', '{Because of} isim ister. Arkada {you’re busy} cümlesi var: {As}.']],
        tr: 'İşin olduğu için bunu buraya bırakayım.', neden: 'Bilinen neden başta: {As you’re busy}.', ipucu: ['{you’re busy} neden mi, sonuç mu?', 'Arkada özne ve fiil var.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get / dark', durum: 'Yürüyüşe öğlen çıktınız. Saatler geçtikçe yıldızlar göründü.', cumle: 'As it ___, we saw more and more stars.', cevap: ['got dark', 'got darker', 'was getting dark'],
        tani: { 'gets dark': 'Hikâye dünde: {got dark}.', 'gets darker': 'Hikâye dünde: {got darker}.', 'will get dark': '{as} arkasında {will} gelmez, hikâye de dünde: {got dark}.', 'was dark': 'Değişimi anlat: {got dark}.' },
        tr: 'Hava karardıkça daha çok yıldız gördük.', neden: '{as} + değişim: “-dıkça”. Hikâye geçmişte.', ipucu: ['{we saw} geçmiş. {as} yarısı da ona uyar.', '“Karar-dıkça”: {get} ile değişim.'] },
      { id: 'n7', tur: 'sec', durum: 'Ece bisikletten inerken eteği pedala takıldı.', cumle: 'I tore my skirt ___ I was getting off my bike.',
        secenek: ['as', ['during', '{during} isim ister: {during the ride}. Arkada cümle var: {as}.'], ['than', '{than} karşılaştırır. “İn-erken”: {as}.']],
        tr: 'Bisikletten inerken eteğimi yırttım.', neden: 'İnmek ve yırtılmak aynı anda: {as} + özne + fiil.', ipucu: ['Arkada {I was getting}: isim mi, cümle mi?', '“-erken” iki harf.'] },
      { id: 'n8', tur: 'diz', durum: 'Hava kararıyor, metro kapanmak üzere.', tr: 'Geç olduğu için bir taksi çağıralım.', parca: ['As', 'it’s late,', 'let’s call', 'a taxi.'], sahte: ['So', 'so let’s call'],
        neden: 'Neden başta {as} ile, sonuç ardında. İkinci köprü gerekmez.', ipucu: ['“Geç olduğu için” başta.', '{as} varken {so} fazla.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'as', fiil: 'just / as', durum: 'Nora asansör hikâyesini anlatıyor. Kapı kapanıyordu.', diyalog: [['Sam', 'And then what happened?'], ['Nora', 'My phone fell out ___ the doors closed!']], cevap: ['just as', 'as'],
        tani: { 'as just': 'Sıra sabit: {just as}.', during: '{during} isim ister. Arkada cümle var: {just as}.', so: '{so} sonuç söyler. Aynı an: {just as}.' },
        tr: 'Kapılar tam kapanırken telefonum düştü!', neden: 'Kapanan kapı tek bir an: {just as} + cümle. {as} tek başına da olur.', ipucu: ['“Tam o sırada”: iki kelime.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi dünkü yemeği anlatıyor.', diyalog: [['Ali', 'As I was cooking, I listened to music.'], ['Nora', 'As I was cooking, you did the shopping.']],
        secenek: ['Ali iki işi birlikte yapmış, Nora işi neden paylaştığını söylüyor.', ['Nora iki işi birlikte yapmış, Ali işi neden paylaştığını söylüyor.', 'Müziği Ali dinlemiş, hem de yemek yaparken: aynı anda iki iş.'], ['İkisi de mutfaktan şikâyet ediyor.', 'Şikâyet yok. Biri zamanı, öbürü işbölümünü anlatıyor.']],
        tr: 'Ali: Yemek yaparken müzik dinledim. Nora: Yemeği ben yaptığım için alışverişi sen yaptın.', neden: 'Aynı yarım cümle, iki ayrı {as}: birinde “-ken”, birinde “-dığı için”.', ipucu: ['Alışveriş niye Nora’ya düşmemiş?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'know', fiil: 'not / know', durum: 'Partide herkes birbirini tanıyor, sen kapının yanında gözlerini avizeye dikmişsin.', diyalog: [['Deniz', 'Why did you leave so early?'], ['Sen', 'As I ___ anyone, I went home.']], cevap: ['didn’t know'],
        tani: { 'did not knew': '{didn’t} yanında fiil yalın: {know}.', 'do not know': 'Hikâye dünde: {didn’t know}.', 'was not know': '{know} bir fiil: {didn’t know}.', 'was not knowing': '{know} durum fiili, {-ing} almaz: {didn’t know}.' },
        tr: 'Kimseyi tanımadığım için eve gittim.', neden: 'Gitmenin nedeni bu: {As} + geçmişteki durum, {didn’t know}.', ipucu: ['{I went} geçmiş. Nedenin zamanı da öyle.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora hırsızı kovaladığını duymuş, bütün hikâyeyi istiyor. Aslında kediymiş. Anlat, o da bir şey sorsun.', diyalog: [['Nora', 'Is it true? You chased a thief?'], ['Sen', '...']],
        olcut: ['Bir “-ken” anlamında {as}.', 'Bir {just as}.', 'Bir “-dığı için” anlamında {as}.'], ornek: 'I was asleep. Just as I closed my eyes, I heard a noise. As I live on the ground floor, I picked up a shoe. I shouted as I ran into the kitchen. As I turned on the light, something jumped onto my head. It was the neighbour’s cat! As it was three in the morning, I gave it some milk. Did it say thank you? It asked for fish.' },
      { id: 'o5', tur: 'sec', durum: 'Annen sofrada sana bakıyor, tabağın daha dolu.', diyalog: [['Anne', 'You’re not eating.'], ['Sen', 'I ate three sandwiches ___ I was making dinner.']],
        secenek: ['as', ['during', '{during} isim ister. Arkada tam cümle var: {as}.'], ['because of', '{because of} isim ister. “Yaparken” zaman söylüyor: {as}.']],
        tr: 'Akşam yemeğini yaparken üç sandviç yedim.', neden: 'İki iş aynı anda: {as I was making dinner}.', ipucu: ['Üç sandviç ne zaman yendi? Arkada bir cümle var.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'grow', fiil: 'I / grow / old', durum: 'Doğum günü masasında dede mumlara bakıyor, düşünceli.', diyalog: [['Ada', 'Do you still like parties, Grandad?'], ['Dede', 'As ___ older, I like the cake more than the party.']], cevap: ['I grow', 'I get', 'I’m getting', 'I’m growing'],
        tani: { 'i grew': 'Bugünkü hâlini anlatıyor: {I grow}.', 'i am': 'Değişimi söyle: {I grow older}.', grow: 'Özne de gerekir: {I grow}.', 'i will grow': '{as} arkasında {will} gelmez: {I grow}.' },
        tr: 'Yaşlandıkça pastayı partiden çok seviyorum.', neden: '{as} + değişim, + değişim: “-dıkça”.', ipucu: ['“Yaş-landıkça”: özne ve değişim fiili.'] },
      { id: 'o7', tur: 'diz', durum: 'Kerem ışıkta gizemli bir şekil görmüş. Işığı açtın: ceket.', tr: 'Işığı yaktığım anda kayboldu.', parca: ['It disappeared', 'just as', 'I turned', 'the light on.'], sahte: ['as just', 'during'],
        neden: 'Işık ve kaybolma aynı saniyede: {just as} + cümle.', ipucu: ['“Tam o anda”: iki parça bir arada.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir trenin son vagonunda, bir bavulun içinde uyanıyorsun. Neden orada olduğunu hatırlamıyorsun. Sahne sahne anlat.',
        olcut: ['En az iki “-ken” {as}.', 'Bir {just as}.', 'Bir “-dığı için” ya da “-dıkça” {as}.'], ornek: 'As I opened my eyes, I heard wheels. It was dark, and something smelled of cheese. As I couldn’t stand up, I kicked. The suitcase fell off the shelf just as a man came in. He didn’t scream. He offered me a sandwich. “You asked me to put you in there,” he said, “as you wanted a cheap ticket.” As the train went faster, I began to remember. I’d sold my umbrella. I’d bought a map of the sea. The train stopped as I finished the sandwich. We’d arrived.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Komşuna, evinde küçük bir kaza yaptığını itiraf eden bir mektup yaz. Neler oldu, neden oldu?', kariyer: 'Yöneticine, önemli bir dosyayı sildiğini itiraf eden bir mesaj yaz. Neler oldu, neden oldu?',
        olcut: ['Bir “-ken” {as} ya da {just as}.', 'Bir neden {as}.', 'Dürüst ama komik bir çözüm.'], ornek: 'Hi Ece, I’m sorry. I deleted the holiday list this morning. As I was moving some old files, my cat walked across the keyboard. As I work from home on Tuesdays, she’s my only colleague. The file disappeared just as you called me. I tried to get it back, but I only found her photo. As I remember every date, I can write the list again by noon. Please don’t fire the cat. She’s very sorry, too.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir buz pateni yarışmasının canlı spikerisin. Yarışan bir penguen ve bir ayı.',
        olcut: ['En az üç {as}: en az birinde “-ken”.', 'Bir “-dıkça”.', 'Yarışın beklenmedik bir sonu var.'], ornek: 'And here comes the penguin! She jumps as the music starts. As she turns, her scarf hits the judge. He’s smiling. As the bear’s a bit nervous, he’s holding a chair. The ice is getting thinner as he skates. Oh no! He falls just as she lands. As they’re friends, she stops to help him. They’re both going under the water! The judges give them ten points as they swim away.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Metroda {Mind the gap as you leave}, haberde {as prices rise}, müzede {As this area is private} geçer. Üç örnek bul ya da hatırla. “-ken” mi, “-dığı için” mi, “-dıkça” mı?',
        olcut: ['Gerçek örnekler yakaladım.', 'Her {as} için Türkçesini söyledim.', 'Kendi tabelamı yazdım.'], ornek: 'On the train I heard: Please take your bags with you as you leave. It means “while you leave”. In the news I read: People eat at home more as prices rise. Two things grow together there. In a museum a sign says: As this room is private, please don’t enter. That’s a reason. My own sign is: Please smile as you walk past my cat.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: '___ I’d never been there before, I asked for directions.', secenek: ['As', ['So', '{So} sonucu verir. Neden başta: {As}.'], ['During', '{During} isim ister. Arkada tam cümle var: {As}.']], tr: 'Daha önce hiç gitmediğim için yol sordum.', neden: 'Yol sormanın nedeni başta: {As} + tam cümle.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'walk', fiil: 'we / walk', cumle: 'We talked about our childhood as ___ home.', cevap: ['we walked', 'we were walking'], tani: { 'we walk': 'Hikâye geçmişte: {we walked}.', 'we will walk': '{as} arkasında {will} gelmez: {we walked}.', walked: 'Özne de gerekir: {we walked}.', walking: '{as} özne ve çekimli fiil ister: {we walked}.' }, tr: 'Eve yürürken çocukluğumuzdan konuştuk.', neden: 'Yan yana iki iş, ikisi de geçmişte.' },
      { id: 'h3', tur: 'sec', cumle: 'Everyone started clapping ___ the curtain went down.', secenek: ['just as', ['as just', 'Sıra sabit: {just as}.'], ['during', '{during} isim ister. Arkada cümle var: {just as}.']], tr: 'Tam perde inerken herkes alkışlamaya başladı.', neden: 'Perde ile alkış aynı saniyede başlıyor: {just as}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'as', fiil: 'as / it / rain', cumle: '___, we’ll eat inside.', cevap: ['As it’s raining'], tani: { 'so it is raining': '{So} sonucu verir. Neden: {As it’s raining}.', 'as it rains': 'Şu an yağıyor: {As it’s raining}.', 'as raining': 'Özne ve {be} de gerekir: {As it’s raining}.', 'as it will rain': 'Şu an yağıyor, {will} değil: {As it’s raining}.' }, tr: 'Yağmur yağdığı için içeride yiyeceğiz.', neden: 'Şu an yağıyor, neden bu: {As it’s raining}. Sonuç ardından gelir.' },
      { id: 'h5', tur: 'sec', cumle: '___ time passed, he forgot her face.', secenek: ['As', ['During', '{During} isim ister. {time passed} bir cümle: {As}.'], ['Just', '{Just} tek başına bağlamaz. “Geç-tikçe”: {As}.']], tr: 'Zaman geçtikçe yüzünü unuttu.', neden: 'Birlikte ilerleyen iki değişim: {As time passed}.' },
      { id: 'h6', tur: 'diz', tr: 'Ben konuşurken not al.', parca: ['Take', 'notes', 'as', 'I speak.'], sahte: ['during', 'I’ll speak.'], neden: 'İki iş yan yana sürecek, yine de {will} yok: {as I speak}.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'just as' ? '{just as}: “tam o sırada”.' : '{as} + cümle: “-ken, -dıkça” ya da “-dığı için”.' };
      },
      function () {
        var o = R.sec(KUR), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[7], fiil: o[1], tani: t, cumle: o[0] + '___' + o[5], cevap: [o[2]], tr: o[6], neden: '{as} yarısı öteki yarının zamanına uyar. {will} gelmez.' };
      },
      function () {
        var o = R.sec(ANLAM);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{As} + neden, + sonuç. Araya ikinci bir bağlaç girmez.' };
      }
    ]
  });
})();
