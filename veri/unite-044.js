/* Ünite 44: Passive 3 (I was offered ..., being told, I was born, get) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [fiil, verilen şey, TR]; kişi: [İngilizce, be, TR yönelme] */
  var VERILDI = {
    gunluk: [['give', 'a key', 'bir anahtar verildi'], ['offer', 'a cup of tea', 'bir bardak çay ikram edildi'], ['show', 'some old photos', 'eski fotoğraflar gösterildi'], ['tell', 'a funny story', 'komik bir hikâye anlatıldı'], ['teach', 'a new song', 'yeni bir şarkı öğretildi']],
    kariyer: [['offer', 'a new job', 'yeni bir iş teklif edildi'], ['show', 'the new plan', 'yeni plan gösterildi'], ['ask', 'a difficult question', 'zor bir soru soruldu'], ['send', 'a contract', 'bir sözleşme gönderildi'], ['give', 'more time', 'daha fazla süre verildi']]
  };
  var KIME = [['I', 'was', 'Bana'], ['We', 'were', 'Bize'], ['Ece', 'was', 'Ece’ye'], ['The students', 'were', 'Öğrencilere']];
  /* [fiil, devamı, TR ad-fiil] */
  var SEVMEM = {
    gunluk: [['wake', 'up early', 'erken uyandırılmaktan'], ['watch', 'when I cook', 'yemek yaparken izlenmekten'], ['photograph', 'without warning', 'haber verilmeden fotoğrafımın çekilmesinden'], ['call', 'after midnight', 'gece yarısından sonra aranmaktan']],
    kariyer: [['call', 'at the weekend', 'hafta sonu aranmaktan'], ['watch', 'while I work', 'çalışırken izlenmekten'], ['interrupt', 'in meetings', 'toplantıda sözümün kesilmesinden'], ['pay', 'late', 'paramın geç ödenmesinden']]
  };
  var DOGUM = [['Kerem', 'was', 'in Bursa', 'Kerem Bursa’da doğdu.'], ['My parents', 'were', 'in the same village', 'Annemle babam aynı köyde doğdu.'], ['Mina', 'was', 'in 1998', 'Mina 1998’de doğdu.'], ['The twins', 'were', 'on a boat', 'İkizler bir teknede doğdu.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 44,
    slogan: 'Bana verildi, doğdum, ıslandım',
    kesif: {
      tur: 'tablo',
      giris: 'Bir veren, bir alan, bir de verilen şey var. Söze her biriyle ayrı ayrı başla. Türkçede “Mina’ya” kelimesi hep “-ya” ile duruyor. İngilizcede ne oluyor?',
      gruplar: [['Ne oldu?', ['İş teklifi', 'Eski fotoğraflar']], ['Kiminle başlıyorsun?', ['Verenle', 'Alanla', 'Verilen şeyle']]],
      kur: function (s) {
        return [
          [{ parca: ['They ', ['offered', 'p-s'], ' Mina a job.'], tr: 'Mina’ya bir iş teklif ettiler.' }, { parca: [['Mina was offered', 'p-ing'], ' a job.'], tr: 'Mina’ya bir iş teklif edildi.' }, { parca: ['A job ', ['was offered', 'p-be'], ' to Mina.'], tr: 'Bir iş, Mina’ya teklif edildi.' }],
          [{ parca: ['They ', ['showed', 'p-s'], ' us the photos.'], tr: 'Bize fotoğrafları gösterdiler.' }, { parca: [['We were shown', 'p-ing'], ' the photos.'], tr: 'Bize fotoğraflar gösterildi.' }, { parca: ['The photos ', ['were shown', 'p-be'], ' to us.'], tr: 'Fotoğraflar bize gösterildi.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Türkçe “Mina teklif edildi” diyemez. İngilizce der: {Mina was offered a job.} Alan kişi özne koltuğuna oturur ve en doğal başlangıç odur.'
    },
    ogren: {
      sezdir: 'Görüşmeden çıktın, telefona sarıldın. “Bana iş teklif edildi!” Türkçe “bana” ile başlar. İngilizce doğrudan **ben** der: {I was offered a job!} Teklif edilen sen değilsin elbette. Ama haberin merkezindeki kişi sensin.',
      mantik: [
        '{give, offer, show, tell, ask, pay, teach, send} iki nesne alır: bir kişi, bir şey. Edilgende söze genellikle **kişi** başlar: {I was told a secret.} “Bana bir sır verildi.” “Bana, ona, bize” görünce {I, she, we} düşün.',
        'Fiil {-ing} istiyorsa edilgen de {being} olur: {I hate being woken up.} “Uyandırılmaktan nefret ederim.” Konuşma dilinde ise {be} yerine {get} sık gelir, ama yalnızca bir **olay** olduğunda: {My phone got broken.}'
      ],
      kurulum: [
        ['Bana ... verildi', 'I was given a map. / We’ve been offered a room.', 'kişi + be + 3. biçim + şey'],
        ['...-ılmaktan', 'She likes being photographed.', 'being + 3. biçim'],
        ['Doğmak', 'I was born in May. / Where was she born?', 'was/were + born'],
        ['Oluverdi', 'We got caught in the rain.', 'get + 3. biçim'],
        ['Soru, olumsuz', 'Did you get paid? / I didn’t get invited.', 'get normal fiil: did ister']
      ],
      kullanim: [
        { ad: 'Kişi başa geçer', ac: '“Bana söylendi, bize gösterildi.”', gunluk: [['We were told to wait outside.', 'Bize dışarıda beklememiz söylendi.'], ['Kerem was given two birthday cakes.', 'Kerem’e iki doğum günü pastası verildi.']], kariyer: [['I’ve been asked the same question ten times.', 'Bana aynı soru on kez soruldu.']] },
        { ad: 'being + üçüncü biçim', ac: '{like, hate, remember, mind, without} gibi {-ing} isteyenlerin yanında.', gunluk: [['My cat hates being washed.', 'Kedim yıkanmaktan nefret eder.'], ['I remember being carried to bed by my dad.', 'Babamın beni yatağa taşıdığını hatırlıyorum.']], kariyer: [['Nobody enjoys being corrected in public.', 'Kimse herkesin önünde düzeltilmekten hoşlanmaz.']] },
        { ad: 'be born', ac: 'Doğum geçmişte bir kez oldu: {was/were}. Genel konuşurken {are born}.', gunluk: [['My sister was born during a storm.', 'Ablam bir fırtına sırasında doğmuş.'], ['Most kittens are born in spring.', 'Yavru kedilerin çoğu ilkbaharda doğar.']], kariyer: [['The idea was born in a small kitchen.', 'Bu fikir küçük bir mutfakta doğdu.']] },
        { ad: 'get + üçüncü biçim', ac: 'Konuşma dili, beklenmedik ya da başa gelen bir olay.', gunluk: [['Our tent got blown away!', 'Çadırımız uçup gitti!'], ['Be careful, or you’ll get stung.', 'Dikkat et, yoksa arı sokar.']], kariyer: [['Do you get paid every week?', 'Paran her hafta mı ödeniyor?']] },
        { ad: 'Edilgen olmayan get', ac: 'Bunlar hazır öbekler: {get married, get dressed, get lost, get changed}.', gunluk: [['Give me five minutes to get dressed.', 'Giyinmem için bana beş dakika ver.']], kariyer: [['I got lost on my way to the interview.', 'Görüşmeye giderken kayboldum.']] }
      ],
      yazim: [
        ['born / borne', 'Doğum için hep born, sonunda e yok.'],
        ['get, got, got', 'I got invited. / I’ve got invited değil, I’ve been invited.']
      ],
      tuzaklar: [
        { yanlis: 'I am born in Adana.', dogru: 'I was born in Adana.', neden: '“Adanalıyım, orada doğdum.” Doğum geçmişte bitti: {was}. Yalın bir {I born} da olmaz.' },
        { yanlis: 'To me was given a present.', dogru: 'I was given a present.', neden: '“Bana” diye başlamak istersin ama İngilizcede özne koltuğuna {I} oturur.' },
        { yanlis: 'I was explained the rules.', dogru: 'The rules were explained to me.', neden: '{explain, describe, suggest} kişiyi doğrudan almaz. Bu fiillerde şey başa geçer, kişi {to} ile gelir.' },
        { yanlis: 'I don’t like be watched.', dogru: 'I don’t like being watched.', neden: '{like} yanında {be} tek başına kalmaz: {being watched}.' },
        { yanlis: 'She got loved by everyone.', dogru: 'She was loved by everyone.', neden: 'Sevilmek bir olay değil, süren bir durum. {get} yalnızca “başına geldi” anlamında kullanılır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I was offered a seat on the bus today.', durum: 'Otuz yaşındaki Sam bunu biraz bozularak anlatıyor. Ne olmuş?', secenekTr: true,
        secenek: ['Otobüste biri ona yer vermek istemiş.', ['Otobüste birine yer vermek istemiş.', 'Bu {I offered somebody a seat} olurdu. {I was offered}: teklifi alan kendisi.'], ['Otobüste oturacak yer bulamamış.', '{offered a seat}: yer teklif edilmiş.']],
        tr: 'Bugün otobüste bana yer verdiler.', neden: '{I was offered}: teklifi alan kişi özne.', ipucu: ['{I offered} mı duydun, {I was offered} mı?', 'Sam veren mi, alan mı?'] },
      { id: 'n2', tur: 'yaz', zaman: 'kalip', kok: 'give', fiil: 'be / give', durum: 'Bir kafenin bininci müşterisi oldunuz.', cumle: 'We ___ a free cake!', cevap: ['were given'],
        tani: { gave: 'Bu “verdik” olur. Pastayı alan sizsiniz: {were given}.', 'was given': '{we} ile {were}.', 'were gave': '{give, gave, given}: üçüncü biçim.' },
        tr: 'Bize bedava bir pasta verildi!', neden: '“Bize” İngilizcede “biz” olur. Alan kişi özne: {we were given}.', ipucu: ['“Bize verildi”: İngilizcede {we} özne.', '{were} + {give} fiilinin üçüncü biçimi.'] },
      { id: 'n3', tur: 'sec', durum: 'Yeni tanıştığın biri nereli olduğunu soruyor.', cumle: 'I ___ in Trabzon, but I grew up in Ankara.',
        secenek: ['was born', ['am born', 'Doğum geçmişte bitti: {was born}.'], ['born', '{born} tek başına durmaz, {was} ister.']],
        tr: 'Trabzon’da doğdum ama Ankara’da büyüdüm.', neden: 'Doğum geçmişte bir kez oldu. “Doğdum” iki parça ister: {I was born}.', ipucu: ['Doğum ne zaman oldu?', 'İki parça: {was} + ...'] },
      { id: 'n4', tur: 'diz', durum: 'Fotoğraf çekilirken kaçan amcanı anlatıyorsun.', tr: 'Amcam fotoğrafının çekilmesinden nefret eder.', parca: ['My uncle', 'hates', 'being', 'photographed.'], sahte: ['be', 'photographing'],
        neden: '{hate} arkasından {-ing} ister, amcan ise çeken değil çekilen. İkisi birleşince {being photographed} olur.', ipucu: ['Amcan çeken mi, çekilen mi?', '{hate} yanında {be} değil, {-ing} almış hâli.'] },
      { id: 'n5', tur: 'sec', durum: 'İlk maaş gününü bekleyen arkadaşına soruyorsun.', cumle: 'When ___ paid?',
        secenek: ['do you get', ['are you get', '{get} burada normal bir fiil gibi davranır: soruda {do} ister.'], ['get you', 'Soruda {do} gerekir: {do you get paid}.']],
        tr: 'Paranı ne zaman alıyorsun?', neden: '{get} burada {be} gibi değil, sıradan bir fiil gibi davranır: soruda {do/did} gelir.', ipucu: ['{get} bir yardımcı fiil mi, normal bir fiil mi?', '{When do you ...}'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'tell', fiil: 'be / tell', durum: 'Bankada iki saat sıra bekledin. Görevlinin sözünü aktarıyorsun.', cumle: 'I ___ to bring another form!', cevap: ['was told'],
        tani: { told: 'Bu “söyledim” olur. Söylenen kişi sensin: {was told}.', 'was said': '{say} kişiyi özne yapmaz. Kişiyle {tell}: {was told}.', 'was tell': '{was} yanında üçüncü biçim: {told}.' },
        tr: 'Bana bir form daha getirmem söylendi!', neden: 'Söyleyen görevli, sözü alan sensin. “Bana söylendi”: {I was told}.', ipucu: ['“Bana”yı özne yap.', '{was} + {tell} fiilinin üçüncü biçimi.'] },
      { id: 'n7', tur: 'sec', durum: 'Yeni oyunun kuralları karışık ama Ece sabırla anlatmış.', cumle: 'The rules ___.',
        secenek: ['were explained to us', ['were explained us', '{explain} yanında kişi {to} ile gelir: {explained to us}.'], ['explained to us', 'Kurallar anlatmadı, anlatıldı: {were} eksik.']],
        tr: 'Kurallar bize anlatıldı.', neden: '{explain us} diye bir yapı yok. Kişi her zaman {to} ile gelir, edilgende de {to us} kalır.', ipucu: ['Kurallar anlatan mı, anlatılan mı?', '{explain} kişiyi hangi kelimeyle alır?'] },
      { id: 'n8', tur: 'diz', durum: 'Piknikte gökyüzü bir anda karardı.', tr: 'Fırtınaya yakalandık.', parca: ['We', 'got', 'caught', 'in a storm.'], sahte: ['catch', 'did'],
        neden: 'Beklenmedik olay, konuşma dili: {got} + {caught}.', ipucu: ['Başınıza gelen bir olay: {get}’in geçmişi.', '{catch, caught, caught}'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'offer', fiil: 'have / be / offer', durum: 'Kerem haberi yeni aldı, yerinde duramıyor.', diyalog: [['Ece', 'Why are you jumping?'], ['Kerem', 'I ___ a job in London!']], cevap: ['have been offered', '’ve been offered', 'was offered'],
        tani: { 'have offered': 'Bu “teklif ettim” olur. Teklifi alan sensin: {have been offered}.', offered: 'Teklifi alan sensin: {have been offered}.', 'am offered': 'Yeni bir haber: {have been offered}.' },
        tr: 'Bana Londra’da bir iş teklif edildi!', neden: 'Taze haber + alan kişi özne: {I’ve been offered}.', ipucu: ['“Bana teklif edildi”: özne {I}. Haber taze.'] },
      { id: 'o2', tur: 'sec', durum: 'Nora’nın bebeği oldu, kart yazacaksın.', diyalog: [['Sen', 'Congratulations! When ___?'], ['Nora', 'On Sunday, at four in the morning!']],
        secenek: ['was she born', ['did she born', '{born} bir üçüncü biçim. Soruda {did} değil {was} öne geçer.'], ['is she born', 'Doğum pazar günü oldu: {was}.']],
        tr: 'Tebrikler! Ne zaman doğdu?', neden: '{born} üçüncü biçim, yardımcı fiili {was}. Soruda {was} öne geçer: {When was she born?}', ipucu: ['Düz cümle: {She was born on Sunday.}'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'treat', fiil: 'be / treat', durum: 'Deniz on yaşında, bütün aile ona bebek gibi davranıyor.', diyalog: [['Anne', 'Put your hat on, sweetie!'], ['Deniz', 'Mum! I hate ___ like a baby!']], cevap: ['being treated', 'to be treated'],
        tani: { 'be treated': '{hate} yanında {being}: {being treated}.', treating: 'Davranan değil, davranılan: {being treated}.' },
        tr: 'Anne! Bana bebek gibi davranılmasından nefret ediyorum!', neden: 'Davranan ailesi, davranılan Deniz: {hate} + {being} + {treated}. {to be treated} de olur.', ipucu: ['{hate} yanında {-ing}: {be} ne olur?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora çocukluğunu anlatıyor. Sen de anlat: nerede doğdun, sana neler anlatılırdı, sana ne verildi, neye zorlanmaktan nefret ederdin?', diyalog: [['Nora', 'I was born by the sea, and I was given a boat when I was six!'], ['Sen', '...']],
        olcut: ['{I was born} ile başladım.', 'Bir {I was given / told / taught} cümlem var.', '{being} + üçüncü biçim kullandım.'], ornek: 'Lucky you! I was born in a small town near Van. When I was seven, I was given a very old bike. I was taught to swim by my grandfather. I hated being told to go to bed. I still do!' },
      { id: 'o5', tur: 'sec', secenekTr: true, durum: 'İki arkadaş bir filmi konuşuyor.', diyalog: [['Sam', 'The dog got hurt at the end.'], ['Mina', 'No! The dog was loved by everyone!']],
        secenek: ['Sam bir olayı, Mina süren bir durumu anlatıyor.', ['İkisi de bir anda olan bir olayı anlatıyor.', 'Sevilmek bir anda olup bitmez. Bu yüzden Mina {got} demedi.'], ['Sam süren bir durumu, Mina bir olayı anlatıyor.', '{got hurt}: başına bir şey geldi. Olayı anlatan Sam.']],
        tr: 'Sam: Sonunda köpek yaralandı. Mina: Hayır! Köpeği herkes severdi!', neden: 'Yaralanmak bir olay: {got} olur. Sevilmek süren bir durum: yalnızca {be}.', ipucu: ['Yaralanmak ve sevilmek: hangisi bir anda olur?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'invite', fiil: 'not / get / invite', durum: 'Ofiste herkes müdürün düğününü konuşuyor.', diyalog: [['Deniz', 'What are you going to wear to the wedding?'], ['Sen', 'What wedding? I ___!']], cevap: ['didn’t get invited', 'wasn’t invited', 'haven’t been invited'],
        tani: { 'was not get invited': '{get} normal fiil: olumsuzu {didn’t get invited}.', 'did not got invited': '{did} yanında yalın fiil: {didn’t get invited}.', 'did not invite': 'Bu “davet etmedim” olur: {didn’t get invited}.' },
        tr: 'Ne düğünü? Ben davet edilmedim ki!', neden: 'Konuşma dilinde {get} edilgen kurabilir. {get} sıradan bir fiildir, olumsuzunu {didn’t} yapar.', ipucu: ['{get} varsa olumsuzu {did} kurar.'] },
      { id: 'o7', tur: 'diz', durum: 'Kedi pastadan yemiş ve kaçmış. Kimse bir şey görmemiş.', tr: 'Görülmeden odadan çıktı.', parca: ['She', 'left', 'the room', 'without', 'being', 'seen.'], sahte: ['be', 'seeing'],
        neden: '{without} yanında fiil {-ing} alır. Gören değil, görülen kedi: {being seen}.', ipucu: ['{without} yanında fiil hangi biçimi alır?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Ailenden ya da hayal gücünden birinin hayat hikâyesini anlat: doğumundan bugüne. Ona ne verildi, ne öğretildi, ne teklif edildi, başına ne geldi?',
        olcut: ['{was born} ile başladım.', 'En az üç cümlede kişi özne: {she was given, taught, offered}.', 'Bir olayı {got} ile anlattım.'], ornek: 'My grandmother was born in a village in 1940. She was taught to read by her brother. When she was twenty, she was offered a job at a bank. She was told it was no place for a woman. She got angry, and she took it! Later she got married and had four children. She was never given an easy life, but she always laughed.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir kafede ya da takside başına gelen en iyi ve en kötü davranışı anlat. Sana nasıl davranıldı, ne söylendi, ne ikram edildi?', kariyer: 'Yeni bir işteki ilk gününü anlat. Sana neler gösterildi, ne söylendi, ne verildi, sana ne sorulmasından hoşlanmadın?',
        olcut: ['“Bana” ile düşündüğüm cümleleri {I} ile kurdum.', 'Farklı fiiller kullandım: {offer, tell, show, ask}.', 'Duygumu {like / hate being} ile söyledim.'], ornek: 'On my first day, I was shown my desk. I was given a cup with my name on it! At lunch I was asked a hundred questions. I don’t like being asked about my age. But I was told a lot of useful things, and I was offered chocolate twice. I think I’ll stay.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Bir evcil hayvanın şikâyet mektubunu yaz: neyi yapılmasını seviyor, nelerden nefret ediyor, geçen hafta başına neler geldi?',
        olcut: ['{I like being} ve {I hate being} var.', 'Başına gelenleri {got} ile anlattım.', 'Üçüncü biçimlerimi kontrol ettim.'], ornek: 'Dear family, I like being fed on time. I love being brushed. But I hate being washed, and I hate being called “little potato”! Last Tuesday I got locked in the bathroom. Nobody said sorry. I was given only half a biscuit. Yours, the cat.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Ünlülerin hayat hikâyeleri {was born in} ile başlar, haberlerde {was given, was offered} sık geçer. İki örnek bul ya da hatırla. Alan kişi nerede duruyor? Sonra kendi iki cümlelik hayat hikâyeni yaz.',
        olcut: ['Gerçek örnekler yakaladım.', 'Alan kişinin özne olduğunu gösterdim.', 'Kendi hikâyem {I was born} ile başlıyor.'], ornek: 'She was born in Poland and was given two Nobel Prizes. “She” got the prizes, and “she” is the subject. My story: I was born in a snowy town. I was given my first guitar at ten, and my family has needed earplugs since then!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Ece ___ a beautiful ring by her grandmother.', secenek: ['was given', ['gave', 'Veren büyükanne ({by}). Ece alan kişi: {was given}.'], ['was giving', '{was giving} “veriyordu” olur. Alan kişi: {was given}.']], tr: 'Ece’ye büyükannesi çok güzel bir yüzük verdi.', neden: 'Yüzüğü alan Ece ve cümle onunla başlıyor: {Ece was given}. Veren {by} ile sonda.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be / born', cumle: 'Mozart was born in January, and my twin sons ___ in January, too!', cevap: ['were born'], tani: { born: '{born} tek başına durmaz: {were born}.', 'was born': '{my twin sons} çoğul: {were}.', 'are born': 'Doğum geçmişte: {were born}.' }, tr: 'Mozart ocakta doğdu, ikiz oğullarım da ocakta doğdu!', neden: 'Doğum geçmişte ve özne çoğul, bu yüzden {was} değil {were}: {were born}.' },
      { id: 'h3', tur: 'sec', cumle: 'I don’t mind ___ questions, but not before my first coffee.', secenek: ['being asked', ['asking', 'Bu “sormak” olur. Sana soruluyor: {being asked}.'], ['be asked', '{mind} yanında {-ing}: {being asked}.']], tr: 'Bana soru sorulmasına aldırmam ama ilk kahvemden önce olmasın.', neden: '{mind} yanında {-ing} gelir. Soruyu soran sen değilsin: {being} + {asked}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'steal', fiil: 'get / steal', cumle: 'You won’t believe this. My lunch ___ by a seagull!', cevap: ['got stolen', 'was stolen', 'has been stolen'], tani: { stole: 'Öğle yemeğin hırsızlık yapmadı: {got stolen}.', 'got stole': '{got} yanında üçüncü biçim: {steal, stole, stolen}.', 'get stolen': 'Olay geçmişte: {got stolen}.' }, tr: 'Buna inanmayacaksın. Öğle yemeğimi martı çaldı!', neden: 'Başa gelen beklenmedik olay: {got} + {stolen}.' },
      { id: 'h5', tur: 'sec', cumle: 'My grandfather ___ by the whole village. People still talk about him.', secenek: ['was respected', ['got respected', 'Saygı görmek süren bir durum. {get} olay ister: {was respected}.'], ['respected', '{by the whole village}: saygıyı gösteren köy. {was respected}.']], tr: 'Dedeme bütün köy saygı duyardı. İnsanlar hâlâ ondan söz ediyor.', neden: 'Süren durum: {be} + üçüncü biçim, {get} değil.' },
      { id: 'h6', tur: 'diz', tr: 'Bize yanlış adres verilmiş.', parca: ['We', 'were', 'given', 'the wrong', 'address.'], sahte: ['gave', 'to us'], neden: '“Bize” ile düşün, {we} ile başla. Alan kişi özne olur: {we were given}.' }
    ],

    uret: [
      function () {
        var o = al(VERILDI), k = R.sec(KIME), v = T.dil.v3(o[0]), t = {}, d = k[1] === 'was' ? 'were' : 'was';
        t[T.dil.v2(o[0])] = 'Böyle veren kişi o olur. Alan kişi: {' + k[1] + ' ' + v + '}.';
        t[d + ' ' + v] = 'Bu özneyle {' + k[1] + '} gelir.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[0], fiil: 'be / ' + o[0], tani: t, cumle: k[0] + ' ___ ' + o[1] + ' yesterday.', cevap: [k[1] + ' ' + v], tr: k[2] + ' dün ' + o[2] + '.', neden: 'Alan kişi özne: {' + k[0] + ' ' + k[1] + ' ' + v + '}.' };
      },
      function () {
        var o = al(SEVMEM), v = T.dil.v3(o[0]), b = R.sec([['I don’t like', 'hoşlanmam'], ['I hate', 'nefret ederim']]), t = {};
        t['be ' + v] = '{like, hate} yanında {-ing}: {being ' + v + '}.';
        t[T.dil.ing(o[0])] = 'Yapan değil, yapılan kişisin: {being ' + v + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[0], fiil: 'be / ' + o[0], tani: t, cumle: b[0] + ' ___ ' + o[1] + '.', cevap: ['being ' + v, 'to be ' + v], tr: T.veri.ortak.bas(o[2]) + ' ' + b[1] + '.', neden: '{like, hate} + {being} + {' + v + '}.' };
      },
      function () {
        var o = R.sec(DOGUM), d = o[1] === 'was' ? 'were' : 'was';
        return { tur: 'sec', cumle: o[0] + ' ___ born ' + o[2] + '.',
          secenek: [o[1], [d, 'Özne ' + (o[1] === 'was' ? 'tekil' : 'çoğul') + ': {' + o[1] + '}.'], [o[1] === 'was' ? 'is' : 'are', 'Doğum geçmişte bitti: {' + o[1] + '}.']],
          tr: o[3], neden: '“Doğdu”: {' + o[1] + ' born}.' };
      }
    ]
  });
})();
