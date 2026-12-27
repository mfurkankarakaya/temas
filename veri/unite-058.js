/* Ünite 58: -ing mi, to mu? 3 (like doing / like to do, would like to do, would like to have done) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [fiil, devam, TR genel, TR istek] */
  var SEV = {
    gunluk: [['swim', ' in the sea', 'Denizde yüzmeyi severim.', 'Denizde yüzmek isterim.'], ['cook', ' for my friends', 'Arkadaşlarıma yemek yapmayı severim.', 'Arkadaşlarıma yemek yapmak isterim.'], ['dance', ' in the rain', 'Yağmurda dans etmeyi severim.', 'Yağmurda dans etmek isterim.'], ['walk', ' in the mountains', 'Dağlarda yürümeyi severim.', 'Dağlarda yürümek isterim.']],
    kariyer: [['work', ' with children', 'Çocuklarla çalışmayı severim.', 'Çocuklarla çalışmak isterim.'], ['write', ' songs', 'Şarkı yazmayı severim.', 'Şarkı yazmak isterim.'], ['travel', ' for work', 'İş için seyahat etmeyi severim.', 'İş için seyahat etmek isterim.'], ['design', ' posters', 'Afiş tasarlamayı severim.', 'Afiş tasarlamak isterim.']]
  };
  /* [sorulan şey, doğru yardımcı, cevap, TR, açıklama]: Do you like / Would you like */
  var SOR = [['coffee', 'Would', 'Yes, please. No sugar.', 'Kahve ister misin?', '“Evet, lütfen” bir ikrama cevaptır: {Would you like}.'], ['coffee', 'Do', 'Yes, I drink it every morning.', 'Kahve sever misin?', '{every morning} genel bir zevki anlatır: {Do you like}.'], ['to sit down', 'Would', 'Thank you. My feet hurt.', 'Oturmak ister misiniz?', 'Şu an için bir teklif: {Would you like}.'], ['old films', 'Do', 'Yes, I watch one every week.', 'Eski filmleri sever misin?', '{every week} genel bir zevki anlatır: {Do you like}.'], ['some more soup', 'Would', 'No, thanks. I’m full.', 'Biraz daha çorba ister misin?', '“Doydum” diyor: bu bir ikram. {Would you like}.']];
  /* [olay, love ya da like, kök, devam, TR] */
  var KACAN = {
    gunluk: [['The party was yesterday.', 'love', 'come', ', but I was ill', 'Parti dündü. Gelmeyi çok isterdim ama hastaydım.'], ['We were in Rome for one day.', 'like', 'stay', ' longer, but we had no time', 'Roma’da bir gün kaldık. Daha uzun kalmak isterdim ama vaktimiz yoktu.'], ['Sam dropped the cake on the dog.', 'love', 'see', ' that', 'Sam pastayı köpeğin üstüne düşürmüş. Onu görmeyi çok isterdim.']],
    kariyer: [['The course finished last week.', 'like', 'join', ' it, but I was busy', 'Kurs geçen hafta bitti. Katılmak isterdim ama yoğundum.'], ['The interview was too short.', 'like', 'ask', ' more questions', 'Görüşme çok kısaydı. Daha çok soru sormak isterdim.'], ['I missed your concert.', 'love', 'hear', ' you play', 'Konserini kaçırdım. Seni çalarken dinlemeyi çok isterdim.']]
  };
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 58,
    slogan: 'Severim, isterim, isterdim',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı işe üç ayrı pencereden bak. “Severim”den “isterim”e, oradan “isterdim”e geç. Fiilin arkası nasıl değişiyor?',
      gruplar: [['İş', ['Yüzmek', 'Şarkı söylemek', 'Seninle tanışmak']], ['Pencere', ['Severim', 'İsterim (şimdi)', 'İsterdim (kaçtı)']]],
      kur: function (s) {
        var f = [['swimming', 'to swim', 'to have swum', ' here.'], ['singing', 'to sing', 'to have sung', ' with you.'], ['meeting', 'to meet', 'to have met', ' your friends.']][s[0]];
        var tr = [['Burada yüzmeyi severim.', 'Burada yüzmek isterim.', 'Burada yüzmek isterdim (olmadı).'], ['Seninle şarkı söylemeyi severim.', 'Seninle şarkı söylemek isterim.', 'Seninle şarkı söylemek isterdim (olmadı).'], ['Arkadaşlarınla tanışmayı severim.', 'Arkadaşlarınla tanışmak isterim.', 'Arkadaşlarınla tanışmak isterdim (olmadı).']][s[0]][s[1]];
        var bas = [['I ', ['like', 'p-be'], ' '], ['I', ['’d like', 'p-be'], ' '], ['I', ['’d like', 'p-be'], ' ']][s[1]];
        return { parca: bas.concat([[f[s[1]], 'p-ing'], f[3]]), tr: tr };
      },
      sonuc: '{like} genel bir zevk: {-ing} rahatça gelir. {would like} **şu anki istek**: hep {to}. Fırsat kaçtıysa araya {have} girer: {would like to have} + üçüncü biçim.'
    },
    ogren: {
      sezdir: 'Garson soruyor: {Would you like some tea?} Sen cevap veriyorsun: {Yes, I like tea.} Garson bekliyor. Sen bekliyorsun. Çay gelmiyor. Çünkü sen çayı sevdiğini söyledin, istediğini değil! İstemek için küçücük bir {’d} eksik: {Yes, I’d like some tea.}',
      mantik: [
        '{like, love, hate} genel zevki anlatır ve arkasına {-ing} de {to} da alabilir: {I like dancing. / I like to dance.} {like to do} ayrıca “iyi bir alışkanlık diye yapmak” olabilir: {I like to check my work twice.} Hâlâ süren bir duruma, yaşadığın yere gelince {-ing} seçilir: {I like living here.}',
        '{would like, would love, would hate} belirli bir istektir ve **her zaman** {to} alır: {I’d love to go.} Olmadıysa: {I’d love to have gone}. {enjoy, mind} ise yalnızca {-ing} ister: {I enjoy dancing. I don’t mind waiting.}'
      ],
      kurulum: [
        ['Severim', 'I like getting up early. / I like to get up early.', 'like + -ing ya da to'],
        ['İsterim', 'I’d like to get up early tomorrow.', 'would like + to + yalın fiil'],
        ['Ne istersin?', 'What would you like to do?', 'would + özne + like to'],
        ['İsterdim ama olmadı', 'I’d like to have met her.', 'would like + to have + 3. biçim'],
        ['Hiç istemem', 'I’d hate to live there.', 'would hate + to']
      ],
      kullanim: [
        { ad: 'like, love, hate + -ing', ac: 'Zevk ve alışkanlık. {to} da duyulur.', gunluk: [['I love sleeping with the window open.', 'Pencere açık uyumaya bayılırım.'], ['Kerem hates losing at chess.', 'Kerem satrançta kaybetmekten nefret eder.']], kariyer: [['Do you like working in a team?', 'Ekiple çalışmayı sever misin?']] },
        { ad: 'like to do', ac: '“Doğrusu bu” diye yapılan iş.', gunluk: [['I like to clean the kitchen before bed.', 'Yatmadan önce mutfağı temizlemeyi tercih ederim.']], kariyer: [['She likes to arrive ten minutes early.', 'On dakika erken gelmeyi âdet edinmiştir.']] },
        { ad: 'would like to', ac: 'Şu anki istek, ikram, davet.', gunluk: [['Would you like to dance?', 'Dans etmek ister misin?'], ['I’d love to see your garden.', 'Bahçeni görmeyi çok isterim.']], kariyer: [['We’d like to offer you the job.', 'Size bu işi teklif etmek istiyoruz.']] },
        { ad: 'would like to have done', ac: 'İsterdin ama fırsat geride kaldı; {have done} bunu gösterir.', gunluk: [['I’d love to have seen their faces.', 'Yüzlerini görmeyi çok isterdim.']], kariyer: [['I’d like to have stayed, but I had a client.', 'Kalmak isterdim ama müşterim vardı.']] },
        { ad: 'Yaşadığın durum', ac: 'Şu an içindeysen {-ing}.', gunluk: [['Do you like living in Izmir?', 'İzmir’de yaşamayı seviyor musun?']], kariyer: [['I like being my own boss.', 'Kendi işimin patronu olmayı seviyorum.']] }
      ],
      yazim: [
        ['I’d like', 'Hızlı konuşmada d zor duyulur ama anlamı o taşır.'],
        ['Would you like ... ?', 'Do you want? sorusunun kibarı.']
      ],
      tuzaklar: [
        { yanlis: 'I would like going to Japan.', dogru: 'I would like to go to Japan.', neden: '{would like} bir istek, istek ileriye bakar: hep {to}.' },
        { yanlis: '“Tea?” “Yes, I like some tea.”', dogru: '“Tea?” “Yes, I’d like some tea.”', neden: '“İsterim” demek için {’d} şart. {I like tea} yalnızca “çayı severim” olur.' },
        { yanlis: 'Do you like to come with us tonight?', dogru: 'Would you like to come with us tonight?', neden: 'Bu gece için bir davet. {Do you like} genel zevki sorar.' },
        { yanlis: 'I’d like to saw that film yesterday.', dogru: 'I’d like to have seen that film yesterday.', neden: 'Fırsat dün kaçtı. {to have} + üçüncü biçim: {to have seen}.' },
        { yanlis: 'I like live here.', dogru: 'I like living here.', neden: 'İki fiil yan yana yalın kalmaz. İçinde olduğun durum için {living}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’d love to come.', durum: 'Ece’yi cumartesi akşamına davet ettin. Telefonda böyle dedi. Ne demek istedi?', secenekTr: true,
        secenek: ['Gelmeyi çok istiyor.', ['Geldiği yeri çok sevmiş.', '{I’d love to}: şu anki istek. Henüz gelmedi.'], ['Hep geldiğini ve bunu sevdiğini söylüyor.', 'Alışkanlık olsaydı {I love coming} derdi.']],
        tr: 'Gelmeyi çok isterim.', neden: '{would love to}: davete sıcak bir cevap.', ipucu: ['{I love} mı duydun, {I’d love} mı?', '{’d} isteği taşır.'] },
      { id: 'n2', tur: 'sec', durum: 'Lokantada garson elinde kalemle bekliyor.', cumle: 'I’d like ___ the fish, please.',
        secenek: ['to try', ['trying', '{would like} hep {to} ister: {to try}.'], ['try', 'Araya {to} girer: {I’d like to try}.']],
        tr: 'Balığı denemek istiyorum lütfen.', neden: 'Balığı sevdiğini değil, bu akşam istediğini söylüyorsun. {would like} bir isteği {to} ile bağlar.', ipucu: ['{I like} mı, {I’d like} mı?', 'İstek ileriye bakar.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'like', fiil: 'like (ikram)', durum: 'Misafirin bardağı boşaldı. Çaydanlık elinde.', cumle: '___ some more tea?', cevap: ['Would you like'],
        tani: { 'do you like': 'Bu genel zevkini sorar. İkram için {Would you like}.', 'you would like': 'Soruda {would} öne geçer: {Would you like}.', 'do you want': 'Doğal ama fiil {like}. Daha kibarı: {Would you like}.', 'would you': 'Asıl fiil eksik: {Would you like}.' },
        tr: 'Biraz daha çay ister misin?', neden: 'Çay ikram ediyorsun, zevkini sormuyorsun. {Do you like} genel zevki sorar, ikramı {Would you like} yapar.', ipucu: ['Çayı sevip sevmediğini mi soruyorsun, ikram mı ediyorsun?', '{Would} + {you} + ...'] },
      { id: 'n4', tur: 'diz', durum: 'Kerem perdeyi kapatıp yorganı kafasına çekti. Dışarıda gök gürlüyor.', tr: 'Kerem yağmuru dinlemeyi sever.', parca: ['Kerem', 'likes', 'listening', 'to', 'the rain.'], sahte: ['listen', 'hearing'],
        neden: 'O geceyi değil, genel olarak sevdiği bir şeyi anlatıyorsun. Genel zevk için {like} + {-ing} çok doğaldır.', ipucu: ['Genel bir zevk mi, şu anki istek mi?', '{likes} + {-ing}.'] },
      { id: 'n5', tur: 'sec', durum: 'Nora üç yıldır Ankara’da. Onunla tanışıyorsun.', cumle: 'Do you like ___ in Ankara?',
        secenek: ['living', ['live', '{like} yanında yalın fiil kalmaz: {living}.'], ['to living', '{to} yanında yalın fiil gelir. İçinde olduğu durum için {living}.']],
        tr: 'Ankara’da yaşamayı seviyor musun?', neden: 'İçinde bulunduğu durum: {like} + {-ing}.', ipucu: ['Nora zaten orada yaşıyor.', 'Süren durum: {-ing}.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'would love / see', durum: 'Sam yeni doğan yavru kedilerinden söz ediyor. Gözlerin büyüdü.', cumle: 'Kittens? Oh, I ___ them!', cevap: ['would love to see'],
        tani: { 'love to see': '“Çok isterim” için {would} gerekir: {would love to see}.', 'love seeing': 'Bu genel zevk olur. Şimdi istiyorsun: {would love to see}.', 'would love seeing': '{would love} hep {to} ister: {would love to see}.', 'would love see': 'Araya {to} girer: {would love to see}.' },
        tr: 'Yavru kedi mi? Ah, onları görmeyi çok isterim!', neden: 'Şu anki istek: {would love to} + yalın fiil.', ipucu: ['“Severim” mi, “isterim” mi?', '{would} + {love} + {to} + ...'] },
      { id: 'n7', tur: 'sec', durum: 'Metro tıklım tıklım. Birinin dirseği kaburganda.', cumle: 'I hate ___ at this hour!',
        secenek: ['travelling', ['travel', '{hate} yanında yalın fiil kalmaz: {travelling}.'], ['would travel', '{hate} + {-ing}: genel bir duygu.']],
        tr: 'Bu saatte yolculuk etmekten nefret ediyorum!', neden: 'Yalnızca bugünden değil, her günkü çileden yakınıyorsun. Genel duyguda {hate} + {-ing} gelir.', ipucu: ['{love} ve {like} ile aynı aileden.', '{hate} + {-ing}.'] },
      { id: 'n8', tur: 'diz', durum: 'Belgeselde buzlar ve uzun geceler var. Mina battaniyeye sarıldı.', tr: 'Orada yaşamak hiç istemezdim.', parca: ['I’d', 'hate', 'to live', 'there!'], sahte: ['living', 'live'],
        neden: 'Mina orada yaşamıyor, hayal edip ürperiyor. Hayalde {would hate} gelir ve arkası {to} ister.', ipucu: ['{I’d} = {I would}. Arkası {-ing} mi, {to} mu?', '{would like} ailesi hep aynı şeyi ister.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: 'would like / have', durum: 'Fırındasın. Tezgâhta her şey taze.', diyalog: [['Fırıncı', 'What can I get you?'], ['Sen', 'I ___ two of those, please. And one for my dog.']], cevap: ['would like to have', 'would like'],
        tani: { like: '“İsterim” için {would} gerekir: {would like}.', 'like to have': '“İsterim” için {would} gerekir: {would like to have}.', 'would like having': '{would like} hep {to} ister: {would like to have}.' },
        tr: 'Şunlardan iki tane istiyorum lütfen. Bir de köpeğim için.', neden: 'Alışverişte istek: {I’d like (to have)}.', ipucu: ['{I like two of those} “şunlardan ikisini severim” olur.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki öğrenci tiyatrodan söz ediyor.', diyalog: [['Ali', 'I like acting.'], ['Mina', 'I’d like to act.']],
        secenek: ['Ali oynuyor ve seviyor, Mina ise oynamak istiyor.', ['Mina oynuyor ve seviyor, Ali ise oynamak istiyor.', '{I’d like to} bir istek: henüz olmadı. Bunu söyleyen Mina.'], ['İkisi de sahneye çıkmaktan hoşlanmıyor.', '{like} iki cümlede de olumlu. Fark: zevk mi, istek mi?']],
        tr: 'Ali: Oyunculuğu seviyorum. Mina: Oyunculuk yapmak isterim.', neden: '{like -ing}: tadını biliyor. {would like to}: gözü ileride.', ipucu: ['Kim sahneye zaten çıkıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'would love / have / see', durum: 'Dün Sam’in peruğu rüzgârda uçmuş. Sen orada değildin.', diyalog: [['Ece', 'His hair flew into the lake!'], ['Sen', 'Oh no! I ___ that!']], cevap: ['would love to have seen', 'would have loved to see', 'would have loved to have seen'],
        tani: { 'would love to see': 'Olay dün oldu, kaçırdın: {would love to have seen}.', 'would love to have saw': '{have} yanında üçüncü biçim: {seen}.', 'love to have seen': '{would} eksik: {would love to have seen}.' },
        tr: 'Eyvah! Onu görmeyi çok isterdim!', neden: 'Kaçan fırsat: {would love to have} + üçüncü biçim. {would have loved to see} de olur.', ipucu: ['“İsterdim”: fırsat geride. {to} + {have} + ...'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sana bir hayal listesi yapıyor. Nelerden hoşlanırsın, neleri yapmak istersin, neyi asla istemezsin, neyi kaçırdığına üzülüyorsun?', diyalog: [['Nora', 'I like climbing, and I’d love to climb Ağrı one day. Your turn!'], ['Sen', '...']],
        olcut: ['En az bir {like/love} + {-ing}.', 'En az iki {would like/love to}.', 'Bir {would hate to} ya da {would like to have}.'], ornek: 'I like walking, but only on flat ground! I’d love to sleep under the stars in Cappadocia. I’d like to learn to sail. I’d hate to climb anything higher than a chair. And I’d love to have danced at my grandparents’ wedding.' },
      { id: 'o5', tur: 'sec', durum: 'Cumartesi akşamı. Deniz arkadaşlarına mesaj atıyor.', diyalog: [['Deniz', '___ you like to go to a concert tonight?'], ['Sam', 'Sounds good! What time?']],
        secenek: ['Would', ['Do', '{tonight}: bu bir davet, genel zevk değil. {Would you like}.'], ['Are', '{like} burada fiil, {be} almaz: {Would you like}.']],
        tr: 'Bu gece konsere gitmek ister misin?', neden: 'Arkadaşlarını bir akşama davet ediyor. {Do you like} genel zevki sorardı, daveti {Would you like} yapar.', ipucu: ['Tek bir akşamdan söz ediyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'check', fiil: 'like / check', durum: 'Kerem kapıyı kilitledi, üç adım attı, geri döndü.', diyalog: [['Mina', 'You’ve locked it. I saw you.'], ['Kerem', 'I know, but I always ___ it twice.']], cevap: ['like to check'],
        tani: { 'like checking': 'Bu “kontrol etmek bana zevk verir” olur. O ise doğrusu böyle diye yapıyor: {like to check}.', 'would like to check': '{always}: bir alışkanlık, tek seferlik istek değil: {like to check}.', 'like check': 'Araya {to} girer: {like to check}.' },
        tr: 'Biliyorum ama hep iki kez kontrol etmek isterim.', neden: '“Doğrusu bu” diye yapılan alışkanlık: {like to} + yalın fiil.', ipucu: ['Zevk için mi yapıyor, içi rahat etsin diye mi?'] },
      { id: 'o7', tur: 'diz', durum: 'Bütün gün evdesiniz, yağmur dindi. Nora’ya soruyorsun.', tr: 'Bugün ne yapmak istersin?', parca: ['What', 'would', 'you', 'like', 'to do', 'today?'], sahte: ['do', 'doing'],
        neden: '{What would you like to do?} İki {do} değil, bir {would}.', ipucu: ['İstek sorusunun yardımcısı {do} mu, {would} mu?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hayat listeni yaz: sevdiğin şeyler, yapmak istediklerin, asla yapmak istemeyeceklerin ve kaçırdığın bir an. Bugün hangisiyle başlarsın?',
        olcut: ['{like} + {-ing} ile {would like to} ayrı işler görüyor.', 'Bir {would love to have} + üçüncü biçim.', 'Son cümlede ilk adım var.'], ornek: 'I love cooking, and I like making people laugh. I’d like to open a tiny soup shop one day. I’d love to learn Italian, too. I’d hate to work in an office without windows. I’d love to have cooked with my great-grandmother. She made soup for a whole village. So today I’d like to call my aunt and ask her for the recipe.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Birini hafta sonuna davet et. Neyi sevdiğini sor, ne yapmak istediğini öğren, kendi isteğini de söyle.', kariyer: 'Yeni bir müşteriye ya da konuğa kibar bir davet yaz. Ne sevdiğini sor, ne yapmak istediğini öğren, kendi isteğini de söyle.',
        olcut: ['Bir {Do you like} ve bir {Would you like} sorusu.', '{I’d like to} ya da {I’d love to}.', 'Davetin kibar ve net.'], ornek: 'Dear Nora, we’d love to show you our city on Friday. Do you like walking? We’d like to take you to the old market first. Would you like to have lunch by the sea? I like eating fish there, but they have pizza, too. What time would you like to start?' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir hayalet, yaşarken yapmadıklarını anlatıyor. Neyi severdi, şimdi ne yapmak ister, neyi kaçırdığına yanıyor?',
        olcut: ['En az iki {I’d love to have} + üçüncü biçim.', 'Bir {I like} + {-ing}.', 'Bir {I’d like to}.'], ornek: 'I like living in this old house. I like opening doors at midnight. But I’d love to have seen the sea. I’d like to have told Emma my real name. Now I’d like to have one cup of hot chocolate. Would you like to help me? Don’t run away!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Kafelerde {What would you like?}, müzik programlarında {I’d love to work with you} duyulur. İki örnek bul ya da hatırla. {would} olmasa cümle ne derdi?',
        olcut: ['Gerçek örnekler yakaladım.', '{would} olmadan ne anlama geldiğini söyledim.', 'Kendi cümlemi kurdum.'], ornek: 'In a cafe they ask: Would you like milk? Without “would” it’s: Do you like milk? That’s about taste, not about my coffee. A singer says: I’d love to come to Istanbul. She hasn’t been there yet. My sentence: I’d love to sing with her, but I like having friends!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I ___ to speak to the manager, please.', secenek: ['would like', ['like', '“İstiyorum” için {would} gerekir: {would like}.'], ['am liking', '{like} durum fiilidir. İstek için {would like}.']], tr: 'Müdürle görüşmek istiyorum lütfen.', neden: 'Kibar istek: {would like to} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'go', fiil: 'would like / have / go', cumle: 'I ___ to the wedding last week, but nobody invited me!', cevap: ['would like to have gone', 'would have liked to go', 'would have liked to have gone'], tani: { 'would like to go': 'Düğün geçen haftaydı: {would like to have gone}.', 'would like to have went': '{have} yanında üçüncü biçim: {gone}.', 'liked to go': 'Olmadı, yalnızca isterdin: {would like to have gone}.' }, tr: 'Geçen haftaki düğüne gitmek isterdim ama beni kimse çağırmadı!', neden: 'Kaçan fırsat: {would like to have} + üçüncü biçim.' },
      { id: 'h3', tur: 'sec', cumle: 'My cat loves ___ in the sink.', secenek: ['sleeping', ['sleep', '{love} yanında yalın fiil kalmaz: {sleeping} ya da {to sleep}.'], ['to sleeping', '{to} yanında yalın fiil gelir. Burada {sleeping} yeter.']], tr: 'Kedim lavaboda uyumaya bayılır.', neden: 'Genel zevk: {love} + {-ing}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'like / be', cumle: 'I ___ alone in the morning. Please don’t talk to me before eight.', cevap: ['like being', 'like to be'], tani: { 'like be': 'İki fiil yan yana yalın kalmaz: {like being}.', 'would like being': 'Genel bir zevk: {like being}.', 'would like to be': '{in the morning}: her sabahki düzen, genel zevk: {like being}.', 'am liking being': '{like} durum fiilidir: {like being}.' }, tr: 'Sabahları yalnız olmayı severim. Lütfen sekizden önce benimle konuşma.', neden: 'Genel zevk: {like} + {-ing} ya da {to}.' },
      { id: 'h5', tur: 'sec', cumle: 'Would you mind ___ a photo of us?', secenek: ['taking', ['to take', '{mind} yalnızca {-ing} alır: {taking}.'], ['take', '{mind} yanında {-ing} gelir: {taking}.']], tr: 'Bir fotoğrafımızı çeker misiniz acaba?', neden: '{would like} hep {to}, {mind} hep {-ing} ister.' },
      { id: 'h6', tur: 'diz', tr: 'Dans etmeyi sever misin?', parca: ['Do', 'you', 'like', 'dancing?'], sahte: ['Would', 'dance?'], neden: 'Genel zevk sorusu: {Do you like} + {-ing}?' }
    ],

    uret: [
      function () {
        var o = al(SEV), t = {}, ist = R.sec([0, 1]), c = ist ? 'would like to ' + o[0] : 'like ' + T.dil.ing(o[0]);
        if (ist) {
          t['would like ' + T.dil.ing(o[0])] = '{would like} hep {to} ister: {' + c + '}.';
          t['like to ' + o[0]] = 'Türkçesi “isterim”: {would} gerekir.';
          t['would like ' + o[0]] = 'Araya {to} girer: {' + c + '}.';
        } else {
          t['like ' + o[0]] = 'İki fiil yan yana yalın kalmaz: {' + c + '}.';
          t['would like to ' + o[0]] = 'Türkçesi “severim”: genel zevk, {would} yok.';
        }
        return { tur: 'yaz', zaman: 'kalip', kok: o[0], fiil: (ist ? 'would like' : 'like') + ' / ' + o[0], tani: t, cumle: (ist ? 'One day I ___' : 'In general, I ___') + o[1] + '.', cevap: ist ? [c] : [c, 'like to ' + o[0]], tr: (ist ? 'Bir gün ' + o[3].charAt(0).toLocaleLowerCase('tr') + o[3].slice(1) : 'Genel olarak ' + o[2].charAt(0).toLocaleLowerCase('tr') + o[2].slice(1)), neden: ist ? 'İstek: {would like to} + yalın fiil.' : 'Genel zevk: {like} + {-ing}. {like to} da olur.' };
      },
      function () {
        var o = R.sec(SOR);
        return { tur: 'sec', cumle: '“___ you like ' + o[0] + '?” “' + o[2] + '”',
          secenek: [o[1], [o[1] === 'Would' ? 'Do' : 'Would', o[4]], ['Are', '{like} burada fiil, {be} almaz: {' + o[1] + ' you like}.']],
          tr: o[3], neden: o[1] === 'Would' ? 'İkram, teklif: {Would you like}.' : 'Genel zevk: {Do you like}.' };
      },
      function () {
        var o = al(KACAN), t = {}, u = T.dil.v3(o[2]), c = 'would ' + o[1] + ' to have ' + u;
        t['would ' + o[1] + ' to ' + o[2]] = 'Fırsat geride kaldı: {' + c + '}.';
        t['would ' + o[1] + ' ' + T.dil.ing(o[2])] = '{would ' + o[1] + '} hep {to} ister: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: 'would ' + o[1] + ' / have / ' + o[2], tani: t, cumle: o[0] + ' I ___' + o[3] + '.', cevap: [c, 'would have ' + o[1] + 'd to ' + o[2], 'would have ' + o[1] + 'd to have ' + u], tr: o[4], neden: 'Kaçan fırsat: {would ' + o[1] + ' to have} + üçüncü biçim.' };
      }
    ]
  });
})();
