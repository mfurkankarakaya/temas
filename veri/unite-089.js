/* Ünite 89: both, neither, either (both of us, neither of them, either day; both ... and, neither ... nor, either ... or) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma1, neden1, sapma2, neden2, TR] iki şey, isimle */
  var IKI = {
    gunluk: [['I’ve got two cats. ___ cats are fat.', 'Both', 'Either', '{either} tekil isimle gelir. İkisi de: {Both cats}.', 'Neither', '{neither} tekil isimle gelir, anlamı da “hiçbiri”: {Both cats}.', 'İki kedim var. İkisi de şişman.'], ['There are two chairs here, but ___ chair is safe.', 'neither', 'both', '{both} çoğul isimle gelir: {both chairs}. Burada {neither chair}.', 'none', 'İki şeyden hiçbiri: {neither chair}. {none} isimle yan yana durmaz.', 'Burada iki sandalye var ama ikisi de sağlam değil.'], ['Tea or coffee? ___ one is fine, I’m easy.', 'Either', 'Both', '{Both} çoğul ister. İkisinden biri, fark etmez: {Either one}.', 'Each other', 'O “birbiri” demek. Fark etmez: {Either one}.', 'Çay mı kahve mi? İkisi de olur, fark etmez.'], ['She held the glass with ___ hands.', 'both', 'either', '{hands} çoğul. İki eliyle: {both hands}.', 'neither', 'Elsiz tutamaz! İki eliyle: {both hands}.', 'Bardağı iki eliyle tuttu.']],
    kariyer: [['We can meet on Monday or Tuesday. ___ day is fine for me.', 'Either', 'Both', '{Both} çoğul ister: {both days}. Tekil {day} ile {Either}.', 'All', 'İki gün var ve {day} tekil: {Either day}.', 'Pazartesi ya da salı buluşabiliriz. Bana iki gün de uyar.'], ['I called two plumbers, but ___ plumber came.', 'neither', 'both', 'Gelmediler: {neither plumber}. {both} çoğul isterdi.', 'none', '{none} isimle yan yana durmaz. İkisinden hiçbiri: {neither}.', 'İki tesisatçı aradım ama ikisi de gelmedi.'], ['We’ve got two offices, and ___ offices are by the sea.', 'both', 'either', '{either} tekil isimle gelir: {both offices}.', 'neither', '{neither} tekil isimle gelir: {both offices}.', 'İki ofisimiz var, ikisi de deniz kenarında.'], ['The bridge is busy, and there’s a cafe on ___ sides of it.', 'both', 'either', '{sides} çoğul: {both sides}. Tekil olsaydı {either side}.', 'every', '{every} tekil ister ve ikiden çok şey için: {both sides}.', 'Köprü kalabalık, iki tarafında da birer kafe var.']]
  };
  /* [cümle başı, both/neither/either, zamir, devam, TR] of us / of them: yaz */
  var OF = [['Ece and I were late. ', 'Both', 'us', ' missed the start of the film.', 'Ece’yle ben geç kaldık. İkimiz de filmin başını kaçırdık.', 'both'], ['I tried two keys, but ', 'neither', 'them', ' opened the door.', 'İki anahtar denedim ama ikisi de kapıyı açmadı.', 'neither'], ['My parents are funny. ', 'Both', 'them', ' sing at breakfast.', 'Annemle babam komiktir. İkisi de kahvaltıda şarkı söyler.', 'both'], ['Sam and I got lost because ', 'neither', 'us', ' had a map.', 'Sam’le ben kaybolduk çünkü ikimizin de haritası yoktu.', 'neither'], ['Two hats! I don’t like ', 'either', 'them', '.', 'İki şapka! İkisini de sevmedim.', 'either']];
  /* [cümle başı, ilk kelime, birinci, bağ, ikinci, devam, TR] */
  var CIFT = [['The soup was ', 'both', 'hot', 'and', 'delicious', '', 'Çorba hem sıcak hem nefisti.'], ['He’s from ', 'either', 'Spain', 'or', 'Portugal', '. I can’t remember', 'Ya İspanyol ya Portekizli. Hatırlayamıyorum.'], ['She was ', 'neither', 'angry', 'nor', 'surprised', '', 'Ne kızgındı ne şaşkın.'], ['We can go ', 'either', 'today', 'or', 'tomorrow', '', 'Ya bugün gideriz ya yarın.'], ['The hotel was ', 'neither', 'clean', 'nor', 'quiet', '', 'Otel ne temizdi ne sessiz.'], ['My aunt speaks ', 'both', 'Arabic', 'and', 'French', '', 'Teyzem hem Arapça hem Fransızca konuşur.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 89,
    slogan: 'Hem o hem bu, ne o ne bu, ya o ya bu',
    kesif: {
      tur: 'esle',
      giris: 'Masada iki şey var, hep **iki**. Bir, iki. Üçüncüsü yok. Her sahneyi cümlesiyle buluştur.',
      ciftler: [
        ['Kedi iki balığı da yemiş, yalanıyor.', 'It ate both fish.', '✓ İkisi de, evet: both.'],
        ['İki balık da duruyor. Kedi burnunu çevirip gitti.', 'It ate neither fish.', '✓ İkisi de hayır: neither.'],
        ['Garson: “Balık mı, tavuk mu?” Sen omuz silktin.', 'Either is fine.', '✓ Hangisi olursa, fark etmez: either.'],
        ['Dayın lambayı kırdı ama suçu kediyle paylaşıyor.', 'It was either me or the cat.', '✓ Ya o ya bu: either ... or.']
      ],
      sonuc: 'Üçü de yalnızca **iki** şey için. {both}: ikisi de var. {neither}: ikisi de yok. {either}: ikisinden biri, hangisi olursa. Üç ve üstünde {all, none, any}.'
    },
    ogren: {
      sezdir: 'Garson iki tatlı gösteriyor. {Which one?} diyorsun ki yanındaki atlıyor: {Both!} Senin annen: {Neither, we’re full.} Sen, barış için: {Either.} Türkçede üç cümle de “ikisi” ile başlar: “ikisi de, ikisi de değil, ikisinden biri”. İngilizcede üç ayrı kelime.',
      mantik: [
        '{both} + çoğul: {both hands}. {neither, either} + **tekil**: {neither answer, either day}. Belli grup ya da zamirle {of}: {both of us, neither of my parents, either of them}. {both} isimle {of} olmadan da olur: {both (of) my parents}. {neither of} ardından fiil tekil de çoğul da duyulur.',
        'İki şeyi bağlarken çiftler hiç ayrılmaz: {both ... and} (hem ... hem), {neither ... nor} (ne ... ne), {either ... or} (ya ... ya). {neither} zaten olumsuz, fiil olumlu kalır. Olumsuz cümlede {either} kullanılır: {I don’t like either of them.}'
      ],
      kurulum: [
        ['İkisi de', 'Both shops are closed.', 'both + çoğul'],
        ['İkisi de değil', 'Neither shop is open.', 'neither + tekil'],
        ['Hangisi olursa', 'Either shop is fine.', 'either + tekil'],
        ['Zamirle', 'both of us / neither of them', '... of + us / you / them'],
        ['Çiftler', 'both A and B / either A or B / neither A nor B', 'ikili bağlar']
      ],
      kullanim: [
        { ad: 'both', ac: 'İki şey var ve ikisi birden. Üç ya da daha çoksa {all} dersin.', gunluk: [['Hold it with both hands!', 'İki elinle tut!']], kariyer: [['Both of our drivers are ill.', 'Şoförlerimizin ikisi de hasta.']] },
        { ad: 'neither', ac: 'İkisi de hayır. Fiil olumlu.', gunluk: [['Neither of us can cook.', 'İkimiz de yemek yapamayız.']], kariyer: [['Neither printer works.', 'İki yazıcı da çalışmıyor.']] },
        { ad: 'either', ac: 'Seçim sende, ya da olumsuz cümlede.', gunluk: [['You can sit on either side.', 'İki taraftan birine oturabilirsin.'], ['I haven’t read either of these.', 'Bunların ikisini de okumadım.']], kariyer: [['Either of these dates is OK.', 'Bu tarihlerin ikisi de olur.']] },
        { ad: 'Hem, ya, ne', ac: 'Çiftler birlikte gezer: {both ... and, either ... or, neither ... nor}. Biri gelince öbürü beklenir.', gunluk: [['Either you wash up or you cook.', 'Ya bulaşığı yıkarsın ya yemeği yaparsın.']], kariyer: [['The job is both hard and fun.', 'İş hem zor hem eğlenceli.']] },
        { ad: 'Kısa cevaplar', ac: 'Seçeneği yinelemezsin, tek kelime yeter: {either} “fark etmez”, {neither} “ikisi de değil”.', gunluk: [['“Tea or coffee?” “Either.”', '“Çay mı kahve mi?” “Fark etmez.”']], kariyer: [['“Monday or Friday?” “Neither, sorry.”', '“Pazartesi mi cuma mı?” “İkisi de olmaz, kusura bakma.”']] }
      ],
      yazim: [
        ['either / neither', 'İki okunuş da duyulur: “ayzır” ve “iizır”. İkisi de doğru!'],
        ['both', '“bouth” diye biter: dilin dişlerin arasında.']
      ],
      tuzaklar: [
        { yanlis: 'Both of them don’t like it.', dogru: 'Neither of them likes it.', neden: '“İkisi de sevmiyor”u {both} + olumsuzla kurasın gelir. İngilizce bunu {neither} + olumlu fiille söyler.' },
        { yanlis: 'Neither of us didn’t know.', dogru: 'Neither of us knew.', neden: 'Türkçe iki olumsuz sever. {neither} olumsuzu taşıdı, fiil olumlu kalır.' },
        { yanlis: 'Both my three brothers are tall.', dogru: 'All my three brothers are tall.', neden: '{both} yalnız iki için. Üç ve üstünde {all}.' },
        { yanlis: 'You can take either cakes.', dogru: 'You can take either cake.', neden: '“İki pastadan birini”: seçilen tek olacak, bu yüzden isim tekil.' },
        { yanlis: 'He’s or tired or ill.', dogru: 'He’s either tired or ill.', neden: '“Ya ... ya ...”da aynı kelime iki kez gelir. İngilizcede çift farklıdır: {either ... or}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Either is fine with me.', durum: 'Kasada iki film afişi. Sana hangisini istediğini sormuşlardı, Nora cevap verdi. Ne dedi?', secenekTr: true,
        secenek: ['Bana hangisi olursa olur.', ['İkisini de istemiyorum.', 'O {Neither} olurdu. {Either is fine}: hangisi olursa.'], ['İkisine de girelim.', '“İkisine de” {Both}. {Either}: ikisinden biri.']],
        tr: 'Bana ikisi de uyar, fark etmez.', neden: 'Nora iki filmden birini seçmiyor, seçimi sana bırakıyor. İkisinden hangisi olursa: {either}.', ipucu: ['{is fine}: olumlu bir cevap.', 'Nora seçimi kime bırakıyor?'] },
      { id: 'n2', tur: 'sec', durum: 'İkiz kardeşin var. Aynı anda hapşırdınız, aynı anda güldünüz.', cumle: '___ of us have the same laugh.',
        secenek: ['Both', ['Either', '“İkimiz de”: {Both of us}. {Either} ikisinden biri demek.'], ['Neither', 'O “ikimiz de değil” olurdu: {Both of us}.']],
        tr: 'İkimizin de gülüşü aynı.', neden: '“İkimiz de”: {both of us}, çoğul fiille.', ipucu: ['İkisi de evet mi, ikisi de hayır mı?', 'Fiile bak: {have}.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'neither', fiil: '? / of / we', durum: 'Sen ve Kerem lokantadasınız, hesap geldi. İkiniz de ceplerinizi yokluyorsunuz.', cumle: 'Oh dear. ___ has any money!', cevap: ['Neither of us'],
        tani: { 'neither us': 'Zamirden önce {of} gerekir: {Neither of us}.', 'none of us': 'İki kişisiniz: {Neither of us}. {None} üç ve üstü için.', 'both of us': 'İkisinin de parası yok: {Neither of us}.', 'neither of we': '{of} arkasında {us}: {Neither of us}.', 'either of us': 'Cümle başında olumsuzu {neither} taşır: {Neither of us}.' },
        tr: 'Eyvah. İkimizde de para yok!', neden: 'İki kişi + hayır: {neither of us}. Fiil olumlu: {has}.', ipucu: ['İkiniz de parasızsınız. {both} mu, {neither} mı?', '{of} arkasında {we} hangi hâlini alır?'] },
      { id: 'n4', tur: 'diz', durum: 'Merdivenin başında kocaman bir tepsi taşıyorsun.', tr: 'İki elinle tut!', parca: ['Hold it', 'with', 'both', 'hands!'], sahte: ['hand!', 'either'],
        neden: '{both} çoğul isimle gelir: {both hands}.', ipucu: ['Kaç el? İkisi birden.', '{both} arkasında isim tekil mi, çoğul mu?'] },
      { id: 'n5', tur: 'sec', durum: 'Toplantı günü seçiyorsunuz. Salı da boş, perşembe de.', cumle: 'Tuesday or Thursday? ___ day is OK for me.',
        secenek: ['Either', ['Both', '{Both} çoğul ister: {both days}. Tekil {day} ile {Either}.'], ['All', 'İki gün var ve {day} tekil: {Either day}.']],
        tr: 'Salı mı perşembe mi? Bana iki gün de uyar.', neden: '{either} + tekil: ikisinden hangisi olursa.', ipucu: ['{day} tekil, {is} de öyle.', 'Seçimi karşındakine bırakıyorsun.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'or', fiil: 'either / tired / ? / hungry', durum: 'Bebek ağlıyor, bezi temiz. Büyükannen parmağıyla iki neden sayıyor.', cumle: 'She’s ___.', cevap: ['either tired or hungry'],
        tani: { 'or tired or hungry': '“Ya ... ya”: ilk kelime farklı, {either tired or hungry}.', 'either tired either hungry': 'İkinci yarı {or} ile gelir: {either tired or hungry}.', 'tired or hungry': '“Ya ... ya” vurgusu için {either}: {either tired or hungry}.', 'either tired nor hungry': '{nor} {neither} ile gezer: {either ... or}.' },
        tr: 'Ya yorgun ya aç.', neden: '“Ya ... ya”: {either ... or}. İki ayrı kelime.', ipucu: ['“Ya ... ya ...” iki farklı kelimeyle kurulur.', '{either} kelimesinin eşi kim?'] },
      { id: 'n7', tur: 'sec', durum: 'Mağazada iki ceket denedin. Biri çadır gibi, öteki kolunda kaldı.', cumle: '___ jacket fits me.',
        secenek: ['Neither', ['Both', '{fits} tekil ve ikisi de olmadı: {Neither jacket}.'], ['None', '{none} isimle yan yana durmaz. İki şeyde {Neither}.']],
        tr: 'İki ceket de olmadı.', neden: '{neither} + tekil isim + olumlu fiil: “ikisi de değil”.', ipucu: ['İkisi de oldu mu, olmadı mı?', 'Fiil olumlu. Olumsuzu hangi kelime taşıyor?'] },
      { id: 'n8', tur: 'diz', durum: 'Komşunun yeni köpeğini soruyorlar. Sen kolundaki tüylere ve kalbine bakıyorsun.', tr: 'Hem büyük hem çok sevimli.', parca: ['He’s', 'both', 'big', 'and', 'very friendly.'], sahte: ['or', 'either'],
        neden: 'İki özelliği birden veriyorsun: “hem büyük hem cana yakın”. {both} gelince arkasından {and} beklenir.', ipucu: ['“Hem ... hem”: iki özellik birden var.', '{both} kelimesinin eşi hangisi?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'both', fiil: '? / of / they', durum: 'Yavru köpek barınağı. Sam iki tasma birden tutuyor.', diyalog: [['Görevli', 'Which one would you like to take home?'], ['Sam', '___! I can’t choose!']], cevap: ['Both of them', 'Both'],
        tani: { 'both them': 'Zamirden önce {of} gerekir: {Both of them}.', 'both of they': '{of} arkasında {them}: {Both of them}.', 'all of them': 'İki yavru: {Both of them}.', 'either of them': 'O “hangisi olursa” demek. İki tasma tutuyor: {Both of them}.', them: '“İkisini de”: {Both of them}.' },
        tr: 'İkisini de! Seçemiyorum!', neden: '“İkisini de”: {both of them} ya da kısaca {both}.', ipucu: ['Sam kaç tasma tutuyor? Birini mi istiyor, ikisini mi?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Garson iki tatlı gösterdi: baklava ve sütlaç.', diyalog: [['Ali', 'Both, please.'], ['Ece', 'Either, please.']],
        secenek: ['Ali iki tatlı istiyor, Ece hangisi olursa bir tatlı.', ['Ece iki tatlı istiyor, Ali hangisi olursa bir tatlı.', '{Both}: ikisi birden. Bunu söyleyen Ali.'], ['Ali ikisini de istemiyor, Ece ikisini de istiyor.', '“İkisi de değil” {Neither} olurdu.']],
        tr: 'Ali: İkisini de lütfen. Ece: Hangisi olursa, lütfen.', neden: '{both} iki tabak, {either} bir tabak getirir.', ipucu: ['Kimin önüne kaç tabak gelecek?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'either', fiil: 'like / ? / of / they', durum: 'Kuaför iki saç modeli gösterdi. Mina’nın kaşları havada.', diyalog: [['Kuaför', 'So, this one or that one?'], ['Mina', 'I’m sorry, I don’t ___. Can I keep my own hair?']], cevap: ['like either of them', 'like either'],
        tani: { 'like neither of them': '{don’t} zaten olumsuz: {like either of them}.', 'like both of them': 'O “yalnız birini severim” gibi duyulur. {like either of them}.', 'like any of them': 'İki model var: {either of them}. {any} üç ve üstü için.', 'like either them': 'Zamirden önce {of} gerekir: {either of them}.' },
        tr: 'Kusura bakmayın, ikisini de beğenmedim. Kendi saçım kalsa olur mu?', neden: 'Olumsuz cümlede “ikisini de”: {not ... either}.', ipucu: ['Cümlede {don’t} var. {neither} ikinci olumsuz olurdu.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora iki tatil yeri arasında kalmış: biri dağda, biri denizde. İkisini de biliyorsun. Karşılaştır, sonunda bir şey öner.', diyalog: [['Nora', 'The mountain or the beach? Help me!'], ['Sen', '...']],
        olcut: ['{both} + çoğul ya da {both of them}.', '{neither} olumlu fiille.', 'Bir çift: {both ... and, either ... or, neither ... nor}.'], ornek: 'Both of them are beautiful, but neither of them is cheap. The beach is both hot and noisy in July. The mountain is neither, but there’s no ice cream. You can get to either place by bus. If I were you, I’d go to the mountain first. Either you’ll love it, or you’ll be at the beach by Tuesday!' },
      { id: 'o5', tur: 'sec', durum: 'Gece bir gürültü koptu, iki kardeş aynı anda merdivende.', diyalog: [['Anne', 'Who broke the vase?'], ['Kerem', '___ of us! It was the cat!']],
        secenek: ['Neither', ['None', 'İki kardeş var: {Neither of us}. {None} üç ve üstü için.'], ['Either', '“Hiçbirimiz” derken cümle başında olumsuzu {Neither} taşır.']],
        tr: 'Hiçbirimiz! Kediydi!', neden: 'İki kişi var ve ikisi de değil. {neither} olumsuzluğu kendi taşır; ikiden çok kişi olsaydı {none} derdin.', ipucu: ['Merdivende kaç kişi var?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'nor', fiil: 'neither / hot / ? / cold', durum: 'Çay geldi. Sam bir yudum aldı, bardağı geri uzattı.', diyalog: [['Garson', 'Is there a problem with your tea, sir?'], ['Sam', 'Well, it’s ___. It’s just wet.']], cevap: ['neither hot nor cold'],
        tani: { 'neither hot or cold': 'Konuşurken duyulur. Yerleşik çift {neither ... nor}: {neither hot nor cold}.', 'not hot nor cold': '“Ne ... ne”: {neither hot nor cold}.', 'neither hot neither cold': 'İkinci yarı {nor} ile gelir: {neither hot nor cold}.', 'nor hot nor cold': 'İlk kelime {neither}: {neither hot nor cold}.' },
        tr: 'Şey, ne sıcak ne soğuk. Yalnızca ıslak.', neden: '“Ne sıcak ne soğuk” iki özelliği birden siler. Olumsuzluğu {neither} taşır, fiil olumlu kalır.', ipucu: ['“Ne ... ne ...”: {n} ile başlayan bir çift.'] },
      { id: 'o7', tur: 'diz', durum: 'Konser kapısındasın. Annenle baban senden önce gelmiş, en önde dans ediyorlar.', tr: 'Annem de babam da caz seviyor.', parca: ['Both', 'my parents', 'love', 'jazz.'], sahte: ['Neither', 'loves'],
        neden: '{both (of) my parents}: ikisi de, çoğul fiille.', ipucu: ['İki kişi, ikisi de evet. Fiil çoğul.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'İki başlı bir dev var ve kafaları hiç anlaşamıyor. Bir gününü anlat: ne yemek ister, nereye gider, ikisi de neden korkar?',
        olcut: ['{both, neither, either} üçü de var.', 'En az iki çift: {both ... and, either ... or, neither ... nor}.', '{neither} olumlu fiille.'], ornek: 'Gog and Mog share one body. Both of them are very big, but neither of them is brave. Every morning they fight about breakfast. Gog wants either eggs or a small boat. Mog wants soup. Neither of them can walk without the other, so they go nowhere all day. They’re both hungry and bored. One night a mouse ran past, and both heads screamed. Then they looked at each other and laughed. Now they eat eggs in soup, and neither of them likes it.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'İki arkadaşını ya da iki akrabanı karşılaştır: ikisi de neyi sever, ikisi de neyi yapamaz, hangisini yanına alırdın?', kariyer: 'İki iş teklifini ya da iki adayı karşılaştır: ikisinin de iyi yanı ne, ikisinde de ne yok, hangisini seçerdin?',
        olcut: ['{both of them} ve {neither of them}.', 'Bir {both ... and} ya da {neither ... nor}.', 'Sonunda bir karar: {either ... or}.'], ornek: 'I’ve got two job offers. Both companies are near my house, and both of them have good coffee. The first one is both small and friendly. The second one pays more, but the office is neither quiet nor clean. Neither of them gives me free Fridays. I have to answer either today or tomorrow. I think I’ll choose the small one, because the boss laughed at my joke.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir çift çorabın hikâyesi: Sol ve Sağ. Birlikte ne yaşadılar, neden ayrıldılar, yeniden buluştular mı?',
        olcut: ['Yalnız iki kahraman, {both} ve {neither} ile.', 'Bir {each other} ya da {either}.', 'Fiiller {neither} yanında olumlu.'], ornek: 'Lefty and Righty were both blue. They did everything together, and neither of them liked washing day. One Sunday they both went into the machine, but only Lefty came out. He waited in the drawer for weeks. “Either he’s dead or he’s on holiday,” said an old glove. In spring somebody moved the washing machine. There was Righty, covered in dust! Neither of them said a word. They just rolled into a ball.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Filmlerde {Me neither}, tabelalarda {both sides}, sohbetlerde {either way} geçer. Üç örnek bul ya da hatırla. Hangi iki şeyden söz ediliyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'İki şeyin ne olduğunu söyledim.', 'Kendi örneğimi kurdum.'], ornek: 'In a film a man says: I don’t like it. His friend says: Me neither. That’s two people, and both say no. On a page I read: Print on both sides. A page has two sides. My friend always says: Either way, I’m eating. My sentence: Neither my alarm nor my mother can wake me up on Sunday.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I bought two lamps, but ___ of them works.', secenek: ['neither', ['both', '{but} ve {works}: ikisi de çalışmıyor, {neither}.'], ['none', 'İki lamba var: {neither}. {none} üç ve üstü için.']], tr: 'İki lamba aldım ama ikisi de çalışmıyor.', neden: 'İki şeyden hiçbiri: {neither of them}, olumlu fiille.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'and', fiil: 'both / Turkish / ? / German', cumle: 'Her children speak ___ at home.', cevap: ['both Turkish and German'], tani: { 'both turkish or german': '“Hem ... hem”: {both ... and}.', 'both turkish both german': 'İkinci yarı {and} ile gelir: {both Turkish and German}.', 'and turkish and german': 'İlk kelime {both}: {both Turkish and German}.' }, tr: 'Çocukları evde hem Türkçe hem Almanca konuşur.', neden: '“Hem ... hem”: {both ... and}.' },
      { id: 'h3', tur: 'sec', cumle: 'There are trees on ___ side of the road.', secenek: ['either', ['both', '{both} çoğul ister: {both sides}. Tekil {side} ile {either}.'], ['neither of', '{There are}: ağaç var. Tekil {side} ile {either}.']], tr: 'Yolun iki yanında da ağaçlar var.', neden: '{on either side = on both sides}: “iki yanında da”.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'neither', fiil: '? / of / my / parent', cumle: '___ can drive, so we take the bus everywhere.', cevap: ['Neither of my parents'], tani: { 'neither my parents': '{my} ile {of} gerekir: {Neither of my parents}.', 'neither of my parent': 'İki kişiden hiçbiri, çoğul: {parents}.', 'both of my parents': 'Araba kullanamıyorlar: {Neither of my parents}.', 'none of my parents': 'İki kişi: {Neither of my parents}.' }, tr: 'Annem de babam da araba kullanamaz, her yere otobüsle gideriz.', neden: 'Annenle baban iki kişi: {neither of} + çoğul isim.' },
      { id: 'h5', tur: 'sec', cumle: '“I can’t swim.” “___!”', secenek: ['Me neither', ['Me too', 'Olumsuz bir cümleye katılıyorsun: {Me neither}.'], ['Both me', '“Ben de”: olumsuzda {Me neither}.']], tr: '“Yüzme bilmem.” “Ben de!”', neden: 'Olumluya {Me too}, olumsuza {Me neither}.' },
      { id: 'h6', tur: 'diz', tr: 'Ya trenle ya otobüsle gideceğiz.', parca: ['We’ll go', 'either', 'by train', 'or', 'by bus.'], sahte: ['and', 'neither'], neden: '“Ya ... ya”: {either ... or}.' }
    ],

    uret: [
      function () {
        var o = al(IKI);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{both} + çoğul, {either, neither} + tekil. Üçü de iki şey için.' };
      },
      function () {
        var o = R.sec(OF), c = o[1] + ' of ' + o[2], t = {};
        t[(o[1] + ' ' + o[2]).toLowerCase()] = 'Zamirden önce {of} gerekir: {' + c + '}.';
        if (o[5] === 'either') t['neither of them'] = '{don’t} zaten olumsuz: {either of them}.';
        else t[(o[5] === 'both' ? 'neither' : 'both') + ' of ' + o[2]] = 'Cümlenin gerisine bak: {' + c + '}.';
        t[(o[5] === 'both' ? 'all' : 'none') + ' of ' + o[2]] = 'İki kişi ya da iki şey var: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[5], fiil: '? / of / ' + (o[2] === 'us' ? 'we' : 'they'), tani: t, cumle: o[0] + '___' + o[3], cevap: [c], tr: o[4], neden: '{both, neither, either} + {of} + {us, you, them}.' };
      },
      function () {
        var o = R.sec(CIFT), hep = ['and', 'or', 'nor'].filter(function (x) { return x !== o[3]; });
        return { tur: 'sec', cumle: o[0] + o[1] + ' ' + o[2] + ' ___ ' + o[4] + o[5] + '.', secenek: [o[3], [hep[0], 'Çiftler ayrılmaz: {' + o[1] + ' ... ' + o[3] + '}.'], [hep[1], 'Çiftler ayrılmaz: {' + o[1] + ' ... ' + o[3] + '}.']], tr: o[6], neden: '{' + o[1] + ' ... ' + o[3] + '}: ' + { both: '“hem ... hem”.', either: '“ya ... ya”.', neither: '“ne ... ne”.' }[o[1]] };
      }
    ]
  });
})();
