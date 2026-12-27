/* Ünite 35: I'd better ... it's time ... */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [durum, ’d better / ’d better not, fiil, devamı, yoksa, durum TR, -sek iyi olur TR, yoksa TR] */
  var IYI = {
    gunluk: [['It’s going to rain.', false, 'take', 'an umbrella', 'or we’ll get wet', 'Yağmur yağacak.', 'Şemsiye alsak iyi olur', 'yoksa ıslanırız'], ['The milk smells strange.', true, 'drink', 'it', 'or we’ll be ill', 'Süt garip kokuyor.', 'Onu içmesek iyi olur', 'yoksa hasta oluruz'], ['The shop closes in ten minutes.', false, 'hurry', '', 'or it’ll be too late', 'Dükkân on dakika sonra kapanıyor.', 'Acele etsek iyi olur', 'yoksa çok geç olacak'], ['The baby is sleeping.', true, 'ring', 'the bell', 'or she’ll wake up', 'Bebek uyuyor.', 'Zili çalmasak iyi olur', 'yoksa uyanır']],
    kariyer: [['The battery is at two per cent.', false, 'save', 'the file', 'or we’ll lose it', 'Pil yüzde ikide.', 'Dosyayı kaydetsek iyi olur', 'yoksa kaybederiz'], ['The client is waiting.', false, 'call', 'him now', 'or he’ll be angry', 'Müşteri bekliyor.', 'Onu şimdi arasak iyi olur', 'yoksa kızacak'], ['They’re recording next door.', true, 'make', 'any noise', 'or they’ll have to stop', 'Yan odada kayıt yapıyorlar.', 'Gürültü yapmasak iyi olur', 'yoksa durmak zorunda kalırlar'], ['The boss is in a bad mood.', true, 'ask', 'him today', 'or he’ll say no', 'Patronun keyfi yok.', 'Ona bugün sormasak iyi olur', 'yoksa hayır der']]
  };
  /* Vakti geldi: [özne, fiil, devamı, sahne, sahne TR, TR] */
  var VAKIT = [['we', 'say', 'goodnight', 'It’s midnight.', 'Gece yarısı oldu.', 'İyi geceler deme vaktimiz geldi.'], ['the kids', 'be', 'in bed', 'It’s ten o’clock.', 'Saat on.', 'Çocukların yatakta olma vakti geldi.'], ['you', 'get', 'a new phone', 'Your phone is ten years old!', 'Telefonun on yaşında!', 'Yeni bir telefon almanın vakti geldi.'], ['Kerem', 'learn', 'to cook', 'He eats pizza every night.', 'Her gece pizza yiyor.', 'Kerem’in yemek yapmayı öğrenme vakti geldi.'], ['we', 'have', 'a break', 'We’ve been working since eight.', 'Sekizden beri çalışıyoruz.', 'Mola verme vaktimiz geldi.'], ['somebody', 'clean', 'this fridge', 'What’s that smell?', 'Bu koku ne?', 'Birinin bu buzdolabını temizleme vakti geldi.']];
  function iyi() { return R.sec(IYI[T.ayar.oku('baglam')] || IYI.gunluk); }

  T.unite({
    no: 35,
    slogan: 'Yoksa kötü olur',
    kesif: {
      tur: 'sinif',
      giris: 'Altı durum. Yapılmazsa hemen bir **sorun çıkar mı**, yoksa yalnızca **iyi bir fikir mi**?',
      soru: 'Yoksa sorun mu çıkar, iyi bir fikir mi?',
      etiketler: [['sorun', 'Sorun çıkar'], ['fikir', 'İyi fikir']],
      maddeler: [
        { f: 'The train leaves in five minutes', tr: 'tren beş dakikaya kalkıyor', k: 'sorun', cumle: 'We’d better run!', ipucu: 'Koşmazsanız ne olur?' },
        { f: 'A great new film', tr: 'harika yeni bir film', k: 'fikir', cumle: 'You should see it.', ipucu: 'İzlemezse başına bir şey gelir mi?' },
        { f: 'Smoke in the kitchen', tr: 'mutfakta duman', k: 'sorun', cumle: 'You’d better check the oven!', ipucu: 'Bakmazsan ne olur?' },
        { f: 'Reading before bed', tr: 'uyumadan önce kitap okumak', k: 'fikir', cumle: 'You should try it.', ipucu: 'Genel, zararsız bir öneri mi?' },
        { f: 'An angry customer on the line', tr: 'hatta kızgın bir müşteri', k: 'sorun', cumle: 'You’d better answer.', ipucu: 'Açılmazsa daha da kızar mı?' },
        { f: 'Learning a third language', tr: 'üçüncü bir dil öğrenmek', k: 'fikir', cumle: 'Everyone should do it.', ipucu: 'Bugün yapılmazsa bir felaket olur mu?' }
      ],
      sonuc: 'Belirli bir durum var ve yapılmazsa sorun çıkacaksa {had better}. Genel ve sonucu hafif önerilerde {should}. {We’d better run} içindeki {had}, biçimce geçmiş ama anlamca **şimdi**.'
    },
    ogren: {
      sezdir: 'Gökyüzü karardı, ilk damla düştü. “Koşsak iyi olur!” {We’d better run!} Cümlenin arkasında söylenmemiş bir “yoksa” saklı: {or we’ll get wet.} {had better} her zaman bu “yoksa”yı taşır.',
      mantik: [
        '{had better} + yalın fiil: **bu durumda** şunu yapmak iyi olur, yoksa bir sorun çıkar. {had} geçmişi anlatmaz; söz şimdi ya da az sonrası için. Olumsuzu {had better not}. Genel tavsiyede {should} kullanılır.',
        '{It’s time} iki yolla sürer: {It’s time to go} (vakit geldi) ve {It’s time we went} (vakit geldi, geçiyor bile). İkincisinde fiil **past simple** ama anlam şimdi. Çoğu kez hafif bir sitem taşır.'
      ],
      kurulum: [
        ['Yapsak iyi olur', 'I’d better go. / You’d better hurry.', 'had better = ’d better'],
        ['Yapmasak iyi olur', 'We’d better not wait.', 'not en sonda'],
        ['Vakit geldi', 'It’s time to eat. / It’s time for you to rest.', 'to + yalın fiil'],
        ['Geçiyor bile', 'It’s time you went to bed.', 'past simple, anlam şimdi']
      ],
      kullanim: [
        { ad: 'had better: yoksa ...', ac: 'Karşındakine söylerken uyarı tonu taşır; büyüğüne ya da müşterine {should} daha naziktir.', gunluk: [['I’d better call home. My mum will worry.', 'Evi arasam iyi olur. Annem merak eder.'], ['You’d better not touch that. It’s still wet.', 'Ona dokunmasan iyi olur. Hâlâ ıslak.']], kariyer: [['We’d better check the numbers before the meeting.', 'Toplantıdan önce sayıları kontrol etsek iyi olur.']] },
        { ad: 'should ile farkı', ac: '{should} her türlü öneri için. {had better} yalnızca belirli bir durum ve olası bir sorun için.', gunluk: [['You should drink more water.', 'Daha çok su içmelisin. (Genel.)'], ['It’s forty degrees. You’d better drink some water.', 'Hava kırk derece. Biraz su içsen iyi olur. (Şu an.)']], kariyer: [['You should learn to use this program.', 'Bu programı kullanmayı öğrenmelisin.']] },
        { ad: 'It’s time (for ...) to ...', ac: 'Vakti geldi, geciken bir şey yok. Sitem içermeyen sıradan bir hatırlatma.', gunluk: [['It’s time to feed the cat.', 'Kediyi besleme vakti.']], kariyer: [['It’s time for us to start.', 'Başlama vaktimiz geldi.']] },
        { ad: 'It’s time + past: hâlâ mı?', ac: 'Çoktan olmalıydı. {It’s about time} daha da güçlü bir sitem.', gunluk: [['You’re thirty. It’s time you washed your own clothes!', 'Otuz yaşındasın. Kendi çamaşırını yıkamanın vakti geldi!']], kariyer: [['It’s about time they answered our email.', 'E-postamıza cevap vermelerinin vakti geldi de geçiyor.']] }
      ],
      yazim: [
        ['I had better → I’d better', 'Konuşmada ’d neredeyse duyulmaz: “ay bedır”. Yazıda dursun.'],
        ['It’s time we went', 'We go değil went. Ama yarından, bugünden söz ediyoruz.']
      ],
      tuzaklar: [
        { yanlis: 'We’d better to go.', dogru: 'We’d better go.', neden: '{had better} yanında {to} olmaz. {must} ve {should} gibi yalın fiil ister.' },
        { yanlis: 'You hadn’t better wait.', dogru: 'You’d better not wait.', neden: 'Kalıp bölünmez. {not} en sona, fiilin önüne gelir.' },
        { yanlis: 'You have better go.', dogru: 'You’d better go.', neden: 'Kısaltmadaki {’d} aslında {had}. Anlam şimdi olsa da {have} olmaz.' },
        { yanlis: 'I’m starving. It’s time we eat.', dogru: 'I’m starving. It’s time we ate.', neden: '“Vaktimiz geldi” şimdiyi anlatır, bu yüzden {eat} mantıklı gelir. İngilizce burada past simple seçer: {ate}.' },
        { yanlis: 'I had better called her yesterday.', dogru: 'I should have called her yesterday.', neden: '{had} geçmiş gibi görünür ama {had better} geçmişe bakmaz. Dünün pişmanlığı {should have} (Ünite 33).' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'We’d better leave now.', durum: 'Düğündesiniz, arkadaşın saatine bakıp bunu söylüyor. Aklından ne geçiyor?', secenekTr: true,
        secenek: ['Şimdi çıkalım, yoksa bir sorun olacak.', ['Daha iyi bir yere gidelim.', '{better} burada karşılaştırma değil. {had better} bir kalıp: “-sek iyi olur”.'], ['Keşke daha erken çıksaydık.', 'O zaman {We should have left} derdi. {had better} geçmişe bakmaz.']],
        tr: 'Şimdi çıksak iyi olur.', neden: '{had better} + yalın fiil: şimdi yapalım, yoksa sorun çıkar.', ipucu: ['Neden saatine baktı?', 'Cümlenin arkasında bir “yoksa” saklı.'] },
      { id: 'n2', tur: 'diz', durum: 'Bulutlar toplandı, uzun bir yürüyüşe çıkıyorsunuz.', tr: 'Mont giysen iyi olur.', parca: ['You’d', 'better', 'wear', 'a coat.'], sahte: ['to wear'],
        neden: 'Bulutlar yaklaşıyor, giymezsen üşürsün. {had better} yanında fiil yalın gelir, araya {to} girmez.', ipucu: ['{’d better} bir bütün.', 'Ardından {to} gelir mi?'] },
      { id: 'n3', tur: 'sec', durum: 'Boyası yeni bitmiş bir bankın önündesiniz.', cumle: 'We ___ down there. It’s still wet.',
        secenek: ['had better not sit', ['hadn’t better sit', 'Kalıp bölünmez. {not}, fiilin hemen önüne gelir.'], ['had better not to sit', '{had better not} yanında da {to} olmaz.']],
        tr: 'Oraya oturmasak iyi olur. Hâlâ ıslak.', neden: 'Oturursan boya bulaşır. Kalıp bölünmez, {not} en sona gelir: {had better not}.', ipucu: ['{not} nerede durur: {had}’den sonra mı, fiilden önce mi?', '{had better} hiç ayrılmaz.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'call', fiil: '’d better / call', durum: 'Saat on bir, annen seni onda bekliyordu.', cumle: 'I ___ my mum. She’ll be worried.', cevap: ['had better call', 'should call'],
        tani: { 'have better call': 'Kısaltmadaki {’d} aslında {had}: {had better call}.', 'had better to call': '{had better} yanında {to} olmaz.' },
        tr: 'Annemi arasam iyi olur. Merak eder.', neden: 'Aramazsan merak edecek: {had better call}, konuşurken {I’d better call}.', ipucu: ['“Arasam iyi olur, yoksa merak eder.”', '{’d better} + yalın fiil.'] },
      { id: 'n5', tur: 'sec', durum: 'Kahve makinesi biraz önce sustu, herkes acıktı.', cumle: 'It’s one o’clock. It’s time ___ lunch.',
        secenek: ['to have', ['have', '{It’s time} ile fiil arasında {to} gerekir.'], ['to having', '{to}’dan sonra yalın fiil gelir: {have}.']],
        tr: 'Saat bir. Öğle yemeği vakti.', neden: 'Sıradan hatırlatma: {It’s time to} + yalın fiil.', ipucu: ['{It’s time} ardından bir özne yok.', 'Özne yoksa {to} + yalın fiil.'] },
      { id: 'n6', tur: 'diz', durum: 'Gece yarısını geçti, misafirlikte oturuyorsunuz.', tr: 'Vedalaşma vaktimiz geldi.', parca: ['It’s time', 'we', 'said', 'goodbye.'], sahte: ['say'],
        neden: '{It’s time} + özne + past simple. Biçim geçmiş, anlam şimdi.', ipucu: ['Araya özne girdi: {we}. Fiil hangi biçime geçer?', 'Biçim seni şaşırtmasın: anlam şimdi.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'wake', fiil: '’d better / not / wake', durum: 'Kardeşin gece vardiyasından geldi, kapısı kapalı.', cumle: 'Be quiet! We ___ him.', cevap: ['had better not wake', 'shouldn’t wake', 'mustn’t wake'],
        tani: { 'had not better wake': 'Kalıp bölünmez: {had better not wake}.', 'had better not to wake': '{had better not} yanında {to} olmaz.' },
        tr: 'Sessiz ol! Onu uyandırmasak iyi olur.', neden: 'Uyandırırsanız yorgun kalacak: {had better not} + yalın fiil.', ipucu: ['Olumsuz kalıp: {not} en sonda.', '{’d better} + {not} + yalın fiil.'] },
      { id: 'n8', tur: 'sec', durum: 'Arkadaşın genel olarak çok az dışarı çıkıyor. Ortada acil bir durum yok.', cumle: 'You’re always at home. You ___ a new hobby.',
        secenek: ['should find', ['had better find', '{had better} belirli bir durum içindir. Genel öneride {should}.'], ['should to find', '{should} yanında {to} olmaz.']],
        tr: 'Hep evdesin. Kendine yeni bir uğraş bulmalısın.', neden: 'Genel bir öneri, acil sonuç yok: {should}.', ipucu: ['{always}: şu ana özel bir durum mu, genel mi?', '“Yoksa” diye sürdürebilir misin?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'stop', fiil: '’d better / stop', durum: 'Arabada yakıt ışığı yanıyor, bir istasyon görünüyor.', diyalog: [['Nora', 'There’s a petrol station.'], ['Sen', 'We ___. The next one is a hundred kilometres away.']], cevap: ['had better stop', 'should stop'],
        tani: { 'had better to stop': '{had better} yanında {to} olmaz.', 'have better stop': 'Kısaltma {’d} = {had}: {had better stop}.' },
        tr: 'Dursak iyi olur. Bir sonraki yüz kilometre ötede.', neden: 'Durmazsanız yolda kalırsınız: {had better stop}.', ipucu: ['“Yoksa yolda kalırız.” Hangi kalıp?'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'buy', durum: 'Sam’in ayakkabılarının altı delik. Şaka yollu takılıyorsun.', diyalog: [['Sam', 'My feet are wet again.'], ['Sen', 'Look at those shoes! It’s time you ___ some new ones.']], cevap: ['bought'],
        tani: { buy: 'Anlam şimdi, ama {It’s time you} sonrası past simple ister: {bought}.', 'to buy': 'Araya {you} girdi. O zaman {to} yerine past simple gelir: {bought}.', 'should buy': '{It’s time you} zaten bu anlamı taşıyor. Ardından past simple gelir: {bought}.' },
        tr: 'Şu ayakkabılara bak! Yenisini almanın vakti geldi.', neden: '“Çoktan almalıydın” diye takılıyorsun. {It’s time you} arkasından biçim geçmiş, anlam şimdidir: {bought}.', ipucu: ['Araya {you} girdi: fiil biçimce geçmişe kayar.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem, yeni açılan sergiyi arkadaşına anlatıyor.', diyalog: [['Kerem', 'Sergi harika diye {You’d better see it} dedim. Yüzü değişti.', 'tr'], ['Mina', '“Gör, yoksa fena olur” gibi duyulmuş olabilir.', 'tr']],
        secenek: ['Mina haklı. Hoş bir öneri için {You should see it}.', ['Kerem haklı. “Görsen iyi olur” ile {You’d better see it} aynı şey.', 'Türkçedeki “iyi olur” yumuşaktır. {had better} ise bir uyarı, bazen tehdit taşır.'], ['İkisi de değil. {It’s better you see it} olmalı.', 'Öneri için doğal kalıp {You should see it}.']],
        tr: 'Onu görmelisin.', neden: 'Sonucu olmayan öneri {should}, “yoksa”lı uyarı {had better}.', ipucu: ['Sergiyi görmezse ne olur?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora’yla kamptasınız, hava kararıyor ve bulutlar geliyor. Ne yapsanız iyi olur, neyi yapmasanız iyi olur, neyin vakti geldi?', diyalog: [['Nora', 'It’s getting dark. And look at those clouds!'], ['Sen', '...']],
        olcut: ['{We’d better} ve {We’d better not} geçti.', 'En az birinde “yoksa” ({or}) var.', '{It’s time} ile bir cümlem var.'], ornek: 'We’d better put the tent up now, or we’ll get wet. We’d better not leave the food outside. It’s time to make a fire. It’s time you learned to do it!' },
      { id: 'o5', tur: 'sec', durum: 'Sunuma on dakika var, projeksiyon hâlâ kurulmadı.', diyalog: [['Ece', 'The guests are already here!'], ['Sen', 'Then we ___ the projector now.']],
        secenek: ['had better set up', ['had better to set up', '{had better} yanında {to} olmaz.'], ['have better set up', 'Kalıp {had better}. Anlam şimdi olsa da {have} olmaz.']],
        tr: 'O zaman projeksiyonu şimdi kursak iyi olur.', neden: 'Kurulmazsa sunum gecikir: {had better} + yalın fiil.', ipucu: ['Kalıbın ilk kelimesi {had} mi, {have} mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'be', durum: 'Yemek hazır, çocuklar hâlâ oyun başında.', diyalog: [['Deniz', 'The food is getting cold.'], ['Sen', 'I know. It’s time the kids ___ at the table.']], cevap: ['were'],
        tani: { are: 'Anlam şimdi, ama {It’s time the kids} past simple ister: {were}.', 'to be': 'Araya {the kids} girdi. Past simple gelir: {were}.', was: '{the kids} = {they}. {were} gelir.' },
        tr: 'Biliyorum. Çocukların çoktan sofrada olması gerekiyordu.', neden: '{It’s time the kids were ...}: biçim geçmiş, anlam “şimdiye olmalıydı”.', ipucu: ['{be} fiilinin {the kids} ile past simple biçimi hangisi?'] },
      { id: 'o7', tur: 'diz', durum: 'Patronun canı sıkkın, ekip fısıldaşıyor.', tr: 'Ona bugün sormasak iyi olur.', parca: ['We’d', 'better', 'not', 'ask', 'him', 'today.'], sahte: ['to ask'],
        neden: '{had better not} + yalın fiil. {not} fiilin hemen önünde.', ipucu: ['{not}, {better}’dan önce mi sonra mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Bugün gerçekten yapsan iyi olacak üç şeyi, yapmasan iyi olacak bir şeyi düşün. Her birinin “yoksa”sını da söyle.',
        olcut: ['{I’d better} yanında {to} yok.', 'Her cümlede {or} ya da {because} ile sonuç var.', 'Genel bir öneride {should} kullandım.'], ornek: 'I’d better charge my phone, or I’ll miss an important call. I’d better go to bed early because I have an exam. I’d better answer Mina, or she’ll be angry. I’d better not eat any more chocolate! And I should learn to plan my days.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Uçağa geç kalıyorsunuz ve ailende herkes ayrı telden çalıyor. Üç kişiye üç ayrı “iyi olur” uyarısı yap, biri olumsuz olsun; sonunda vaktin geldiğini söyle.', kariyer: 'Yarın büyük bir müşteri geliyor ve ofis dağınık. Üç kişiye üç ayrı “iyi olur” uyarısı yap, biri olumsuz olsun; sonunda vaktin geldiğini söyle.',
        olcut: ['Uyarılar {had better}, biri {had better not}.', 'Son cümlem {It’s time} ile.', 'Kaba değil, telaşlı ama sıcak bir tonda söyledim.'], ornek: 'Mina, you’d better clean the big table. Kerem, you’d better print the plans again. Deniz, you’d better not leave your bike in the hall! I’d better call the cafe about the lunch. It’s eight o’clock. It’s time we all went home and slept.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Kendinle ilgili “vakti geldi de geçiyor” listesi yap: dört madde. Sonra birini seç ve bu hafta ne yapacağını söyle.',
        olcut: ['{It’s time I} + past simple.', 'Biçim geçmiş, ama hepsi bugünle ilgili.', 'Kararım {I’m going to} ile.'], ornek: 'It’s time I learned to swim. It’s time I threw away my old papers. It’s time I called my best friend from school. It’s about time I fixed that window! I’m going to call her on Sunday.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dizi ve filmlerde {You’d better ...} sık geçer, çoğu kez gerilimli bir sahnede. Bir örnek bul: “yoksa” ne? Aynı cümleyi {You should ...} ile söyle. Tehdit nereye gitti?',
        olcut: ['Kısa bir gerçek örnek buldum.', '“Yoksa”yı ben tamamladım.', 'İki tonu sesli karşılaştırdım.'], ornek: 'You’d better tell me the truth. Or what? Or she’ll call the police! You should tell me the truth. Now it sounds like a friend.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'You look awful. You ___ home.', secenek: ['had better go', ['had better to go', '{had better} yanında {to} olmaz.'], ['have better go', 'Kalıp {had better}.'], ['had better going', '{had better} yanında fiil yalın kalır.']], tr: 'Çok kötü görünüyorsun. Eve gitsen iyi olur.', neden: 'Belirli durum, olası sorun: {had better} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'start', cumle: 'It’s June, and the exam is in July. It’s time we ___ studying.', cevap: ['started'], tani: { start: 'Anlam şimdi, ama {It’s time we} past simple ister: {started}.', 'to start': 'Araya {we} girdi: past simple gelir, {started}.' }, tr: 'Hazirandayız, sınav temmuzda. Çalışmaya başlamamızın vakti geldi.', neden: '{It’s time we} + past simple: {started}.' },
      { id: 'h3', tur: 'sec', cumle: 'This ice looks thin. We ___ on it.', secenek: ['had better not walk', ['had not better walk', 'Kalıp bölünmez: {had better not}.'], ['had better don’t walk', 'Olumsuzu {don’t} değil, {not} kurar.'], ['had better not walking', 'Fiil yalın kalır: {walk}.']], tr: 'Bu buz ince görünüyor. Üzerinde yürümesek iyi olur.', neden: 'Tehlike var: {had better not} + yalın fiil.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'write', fiil: '’d better / write', cumle: 'I always forget names. I ___ it down.', cevap: ['had better write', 'should write'], tani: { 'had better to write': '{had better} yanında {to} olmaz.', 'have better write': 'Kalıp {had better}: {’d} = {had}.' }, tr: 'İsimleri hep unuturum. Bunu yazsam iyi olur.', neden: 'Yazmazsan unutacaksın: {had better write}.' },
      { id: 'h5', tur: 'sec', cumle: 'It’s time for the children ___ to bed.', secenek: ['to go', ['went', '{for the children} varsa {to} + yalın fiil gelir. Past simple {It’s time the children went} içindir.'], ['going', '{for the children} + {to} + yalın fiil.'], ['go', '{for the children} ile fiil arasında {to} gerekir.']], tr: 'Çocukların yatma vakti.', neden: '{It’s time for} + kişi + {to} + yalın fiil.' },
      { id: 'h6', tur: 'diz', tr: 'Birinin ona söyleme vakti geldi.', parca: ['It’s time', 'somebody', 'told', 'him.'], sahte: ['tells'], neden: '{It’s time somebody told}: biçim geçmiş, anlam şimdi, tonu sitemli.' }
    ],

    uret: [
      function () {
        var i = iyi(), c = 'had better ' + (i[1] ? 'not ' : '') + i[2], t = {};
        t[T.dil.duzle('had better ' + (i[1] ? 'not ' : '') + 'to ' + i[2])] = '{had better} yanında {to} olmaz.';
        t[T.dil.duzle('have better ' + (i[1] ? 'not ' : '') + i[2])] = 'Kısaltmadaki {’d} aslında {had}.';
        t['had not better ' + i[2]] = 'Kalıp bölünmez: {had better not}.';
        return { tur: 'yaz', zaman: 'kalip', kok: i[2], fiil: '’d better / ' + (i[1] ? 'not / ' : '') + i[2], tani: t, cumle: i[0] + ' We ___' + (i[3] ? ' ' + i[3] : '') + ', ' + i[4] + '.', cevap: [c], tr: i[5] + ' ' + i[6] + ', ' + i[7] + '.', neden: 'Belirli durum + “yoksa”: {' + c + '}.' };
      },
      function () {
        var v = R.sec(VAKIT), g = v[1] === 'be' ? 'were' : T.dil.v2(v[1]), t = {};
        t[v[1]] = 'Anlam şimdi, ama {It’s time ' + v[0] + '} past simple ister: {' + g + '}.';
        t['to ' + v[1]] = 'Araya özne girdi. {to} yerine past simple gelir: {' + g + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: v[1], tani: t, cumle: v[3] + ' It’s time ' + v[0] + ' ___ ' + v[2] + '.', cevap: [g], tr: v[4] + ' ' + v[5], neden: '{It’s time} + özne + past simple: {' + g + '}. Anlam şimdi.' };
      },
      function () {
        var i = iyi(), n = i[1], s = i[3] ? ' ' + i[3] : '';
        return { tur: 'sec', cumle: i[0] + ' We ___' + s + ', ' + i[4] + '.',
          secenek: ['had better ' + (n ? 'not ' : '') + i[2], ['had better ' + (n ? 'not ' : '') + 'to ' + i[2], '{had better} yanında {to} olmaz.'], n ? ['hadn’t better ' + i[2], 'Kalıp bölünmez: {had better not}.'] : ['have better ' + i[2], 'Kalıp {had better}. Anlam şimdi olsa da {have} olmaz.'], ['had better ' + (n ? 'not ' : '') + T.dil.ing(i[2]), 'Fiil yalın kalır: {' + i[2] + '}.']],
          tr: i[5] + ' ' + i[6] + ', ' + i[7] + '.', neden: '{had better' + (n ? ' not' : '') + '} + yalın fiil: yoksa sorun çıkar.' };
      }
    ]
  });
})();
