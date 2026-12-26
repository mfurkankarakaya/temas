/* Ünite 61: be used to, get used to (alışkın olmak, alışmak) ve used to do ile farkı */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [kişi, be, olumsuz be, fiil, devam, durum cümlesi, TR alışkın, TR alışkın değil] */
  var ALISKIN = {
    gunluk: [
      ['Kerem', 'is', 'isn’t', 'cook', ' for one person', ['He lives alone.', 'He’s always lived with his big family.'], 'Kerem tek kişilik yemek yapmaya alışkın. Yalnız yaşıyor.', 'Kerem tek kişilik yemek yapmaya alışkın değil. Hep kalabalık ailesiyle yaşadı.'],
      ['Nora', 'is', 'isn’t', 'drink', ' tea from a small glass', ['She’s lived in Rize for years.', 'She arrived in Turkey yesterday.'], 'Nora ince bardaktan çay içmeye alışkın. Yıllardır Rize’de yaşıyor.', 'Nora ince bardaktan çay içmeye alışkın değil. Türkiye’ye dün geldi.'],
      ['We', 'are', 'aren’t', 'sleep', ' with the light on', ['Our baby’s afraid of the dark.', 'Please turn it off.'], 'Işık açık uyumaya alışkınız. Bebeğimiz karanlıktan korkuyor.', 'Işık açık uyumaya alışkın değiliz. Lütfen kapat.']
    ],
    kariyer: [
      ['Deniz', 'is', 'isn’t', 'work', ' at night', ['He’s been a baker for ten years.', 'This is his first week at the bakery.'], 'Deniz gece çalışmaya alışkın. On yıldır fırıncı.', 'Deniz gece çalışmaya alışkın değil. Fırındaki ilk haftası.'],
      ['Our guide', 'is', 'isn’t', 'answer', ' strange questions', ['She’s heard them all.', 'It’s her first tour.'], 'Rehberimiz tuhaf sorulara cevap vermeye alışkın. Hepsini duymuş.', 'Rehberimiz tuhaf sorulara cevap vermeye alışkın değil. Bu ilk turu.'],
      ['They', 'are', 'aren’t', 'speak', ' in front of people', ['They’re actors.', 'Their hands are shaking.'], 'İnsanların önünde konuşmaya alışkınlar. Oyuncular.', 'İnsanların önünde konuşmaya alışkın değiller. Elleri titriyor.']
    ]
  };
  /* [cümle başı, fiil, devam, eski mi, TR]: used to do mu, be used to doing mi */
  var IKISI = [
    ['When I was a child, I ', 'climb', ' trees', 1, 'Çocukken ağaçlara tırmanırdım.'], ['I work on a boat, so I ', 'get', ' wet', 0, 'Bir teknede çalışıyorum, ıslanmaya alışkınım.'],
    ['Years ago I ', 'play', ' the drums, but I sold them', 1, 'Yıllar önce bateri çalardım ama sattım.'], ['I’ve got three small children, so I ', 'wake', ' up at five', 0, 'Üç küçük çocuğum var, beşte uyanmaya alışkınım.'],
    ['I live near an airport, so I ', 'hear', ' planes all day', 0, 'Havaalanına yakın oturuyorum, bütün gün uçak sesi duymaya alışkınım.'], ['I ', 'have', ' long hair, but now it’s short', 1, 'Eskiden saçım uzundu ama artık kısa.']
  ];
  /* [durum, get used to biçimi, sapma1, neden, sapma2, neden, TR] */
  var ALISMAK = [
    ['The new keyboard was strange at first, but I soon', 'got used to it', 'used to it', 'Alışma bir süreç, onu {get} taşır: {got used to it}.', 'got used it', '{to} eksik kalmış: {got used to it}.', 'Yeni klavye başta tuhaftı ama çabuk alıştım.'],
    ['Don’t worry. You’ll', 'get used to the noise', 'be used the noise', '{to} gerekir ve alışma henüz başlıyor: {get used to}.', 'getting used to the noise', '{’ll} yanında yalın fiil gelir: {get}.', 'Merak etme. Gürültüye alışırsın.'],
    ['It’s my third week here. I’m slowly', 'getting used to the cold', 'get used to the cold', '{I’m} yanında {-ing}: {getting used to}.', 'getting use to the cold', 'Kelime {used}, sonundaki {d} düşmez.', 'Buradaki üçüncü haftam. Yavaş yavaş soğuğa alışıyorum.'],
    ['He’s lived alone for years, but he’s never', 'got used to eating alone', 'got used to eat alone', 'Bu {to} bir edat, arkasında {-ing} gelir: {eating}.', 'got used eating alone', '{to} eksik kalmış: {got used to eating}.', 'Yıllardır yalnız yaşıyor ama yalnız yemeye hiç alışamadı.']
  ];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 61,
    slogan: 'Eskiden yapardım, artık alışkınım',
    kesif: {
      tur: 'sinif',
      giris: 'Üçü de {used to} ile dolu cümleler. Ama kimi **eskide kalan** bir şeyi anlatıyor, kimi **alışkanlığı**. {used} kelimesinin önüne ve {to} kelimesinin arkasına bakarak ayır.',
      soru: 'Eskiden mi, alışkın mı?',
      etiketler: [['eski', 'Eskiden'], ['alis', 'Alışkın']],
      maddeler: [
        { f: 'I used to live in Kars.', tr: 'Şimdi İzmir’de oturuyorsun.', k: 'eski', cumle: 'I lived there before. I don’t live there now.', ipucu: 'used kelimesinin önünde am var mı?' },
        { f: 'I’m used to living in Kars.', tr: 'Kar iki metre, sen tişörtlesin.', k: 'alis', cumle: 'I live there and it isn’t strange for me.', ipucu: 'to arkasındaki fiil living oldu.' },
        { f: 'She used to get up early.', tr: 'Emekli oldu, artık dokuzda kalkıyor.', k: 'eski', cumle: 'She did it before, but she doesn’t do it now.', ipucu: 'Hâlâ erken kalkıyor mu?' },
        { f: 'She’s used to getting up early.', tr: 'Fırıncı. Dörtte kalkmak ona vız geliyor.', k: 'alis', cumle: 'It’s normal for her.', ipucu: 'Önünde is, arkasında getting var.' },
        { f: 'We’re getting used to the noise.', tr: 'Yeni ev, tren yolunun dibinde.', k: 'alis', cumle: 'It’s becoming normal for us.', ipucu: 'Gürültü bitti mi, yoksa size mi normal geliyor?' },
        { f: 'There used to be a cinema here.', tr: 'Şimdi yerinde otopark var.', k: 'eski', cumle: 'It isn’t here now.', ipucu: 'Sinema hâlâ duruyor mu?' }
      ],
      sonuc: '{used to live}: önünde {be} yok, arkasında yalın fiil var. Eskide kalmış. {be used to living}: önünde {be}, arkasında {-ing} var. Artık tuhaf gelmiyor. {get used to} ise alışmanın kendisi.'
    },
    ogren: {
      sezdir: 'Londra’da ilk gün. Direksiyon sağda, trafik solda, kalbin ağzında. Üç ay sonra aynı yolda şarkı söylüyorsun. İlk gün: {I’m not used to driving on the left.} Arada: {I’m getting used to it.} Üç ay sonra: {I’m used to it.} Araba aynı araba. Değişen sensin.',
      mantik: [
        '{be used to} bir **durum**: “alışkınım”, bana tuhaf gelmiyor. {get used to} bir **süreç**: “alışıyorum, alıştım, alışırım”. Buradaki {to} bir edattır, arkasına isim, zamir ya da {-ing} gelir: {used to the cold, used to it, used to working}.',
        '{used to do} ise bambaşka bir kalıp: “eskiden yapardım, artık yapmıyorum”. Önünde {be} yoktur, arkasında yalın fiil durur. İkisi aynı ağızdan çıkabilir: {I used to live alone, so I’m used to cooking for myself.} “Eskiden yalnız yaşardım, o yüzden kendime yemek yapmaya alışkınım.”'
      ],
      kurulum: [
        ['Alışkınım', 'I’m used to the noise. / I’m used to waiting.', 'be used to + isim / -ing'],
        ['Alışkın değilim', 'He isn’t used to being alone.', 'be + not + used to + -ing'],
        ['Alışıyorum, alıştım', 'We’re getting used to it. / We got used to it.', 'get used to + isim / -ing'],
        ['Alışamıyorum', 'I can’t get used to this chair.', 'can’t get used to'],
        ['Eskiden yapardım', 'I used to play chess.', 'used to + yalın fiil (be yok)']
      ],
      kullanim: [
        { ad: 'be used to', ac: 'Sana artık tuhaf gelmeyen şey.', gunluk: [['We’ve got four kids. We’re used to noise!', 'Dört çocuğumuz var. Gürültüye alışkınız!'], ['My dog isn’t used to sleeping alone.', 'Köpeğim yalnız uyumaya alışkın değil.']], kariyer: [['She’s used to working under pressure.', 'Baskı altında çalışmaya alışkındır.']] },
        { ad: 'get used to', ac: 'Alışma yolu: yeni bir ev, bir iş, bir tat.', gunluk: [['It took me a month to get used to my new glasses.', 'Yeni gözlüğüme alışmam bir ay sürdü.'], ['You’ll get used to it.', 'Alışırsın.']], kariyer: [['I’m still getting used to the new system.', 'Yeni sisteme hâlâ alışıyorum.']] },
        { ad: 'can’t get used to', ac: 'Zaman geçti ama hâlâ tuhaf.', gunluk: [['I can’t get used to my short hair.', 'Kısa saçıma alışamıyorum.']], kariyer: [['He never got used to wearing a tie.', 'Kravat takmaya hiç alışamadı.']] },
        { ad: 'used to do', ac: 'Eskide kaldı. {be} yok, {-ing} yok.', gunluk: [['We used to swim in that river.', 'Eskiden o nehirde yüzerdik.']], kariyer: [['This office used to be a school.', 'Bu ofis eskiden okuldu.']] },
        { ad: 'to bir edat', ac: 'Arkasına {it} konabiliyorsa {-ing} gelir.', gunluk: [['Early mornings? I’m used to them.', 'Erken kalkmak mı? Alışkınım.']], kariyer: [['Long meetings? You get used to them.', 'Uzun toplantılar mı? İnsan alışıyor.']] }
      ],
      yazim: [
        ['used to', 'Üç kullanımda da “yuustı” diye okunur, d ile t kaynaşır. Yazarken d kalır.'],
        ['didn’t use to', 'Eskide kalan kalıbın olumsuzunda d düşer: I didn’t use to like olives.']
      ],
      tuzaklar: [
        { yanlis: 'I’m used to get up early.', dogru: 'I’m used to getting up early.', neden: '“Kalkmaya alışkınım” derken yalın fiil akla gelir. Buradaki {to} edattır: {getting}.' },
        { yanlis: 'I used to driving on the left.', dogru: 'I’m used to driving on the left.', neden: 'Alışkınlık bir durumdur, {be} ister. {be} olmazsa cümle “eskiden” demeye başlar.' },
        { yanlis: 'When I was ten, I was used to ride a horse.', dogru: 'When I was ten, I used to ride a horse.', neden: '“Binerdim” eskide kalan bir iş. {be} gerekmez: {used to} + yalın fiil.' },
        { yanlis: 'I’m slowly used to my new job.', dogru: 'I’m slowly getting used to my new job.', neden: '“Yavaş yavaş alışıyorum” bir süreç. Onu {get} taşır: {getting used to}.' },
        { yanlis: 'Are you use to the heat?', dogru: 'Are you used to the heat?', neden: 'Kulağa {use} gibi gelir ama alışkınlık anlamında {d} hiç düşmez.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’m used to eating alone.', durum: 'Nora’ya masada yer gösterdin, gülümseyerek böyle dedi. Ne anlatıyor?', secenekTr: true,
        secenek: ['Yalnız yemek ona tuhaf gelmiyor.', ['Eskiden yalnız yerdi, artık yemiyor.', 'O anlam {I used to eat alone} ister. Burada {I’m} ve {eating} var.'], ['Yalnız yemekten hiç hoşlanmıyor.', '{used to} sevgi ya da nefret söylemez, yalnızca alışkınlık bildirir.']],
        tr: 'Yalnız yemeye alışkınım.', neden: 'Önünde {be}, arkasında {-ing} varsa “alışkın olmak” demektir.', ipucu: ['{used} kelimesinden önce {I’m} mi duydun, {I} mı?', '{to} arkasında {eat} mi var, {eating} mi?'] },
      { id: 'n2', tur: 'sec', durum: 'Ece Erzurumlu. Dışarısı eksi yirmi, o dondurma yiyor.', cumle: 'Ece isn’t cold at all. She’s used to ___ in the snow.',
        secenek: ['walking', ['walk', 'Bu {to} bir edat, arkasında {-ing} gelir: {used to walking}.'], ['walked', 'Edattan sonra çekimli fiil gelmez: {walking}.']],
        tr: 'Ece hiç üşümüyor. Karda yürümeye alışkın.', neden: '{be used to} kalıbında {to} edattır. Fiil arkasına {-ing} ile gelir.', ipucu: ['Önünde {She’s} var: eskiden mi, alışkın mı?', '{to} yerine {it} koyabiliyor musun: {used to it}?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'wear', fiil: 'be / used to / wear', durum: 'Sam yeni işe başladı. Boynundaki kravatı çekiştirip duruyor.', cumle: 'Sam ___ a tie. He looks so unhappy.', cevap: ['isn’t used to wearing'],
        tani: { 'is not used to wear': 'Buradaki {to} edat, fiil {-ing} alır: {wearing}.', 'is used to wearing': 'Sam çok rahatsız görünüyor. Alışkın değil: {isn’t}.', 'did not use to wear': 'Bu “eskiden takmazdı” olur. Alışkın olmadığını {isn’t used to wearing} söyler.' },
        tr: 'Sam kravat takmaya alışkın değil. Öyle mutsuz görünüyor ki.', neden: '“Alışkın değil”: {isn’t used to} ve arkasında {-ing}.', ipucu: ['Kravatı çekiştiren biri alışkın mıdır?', '{be} + {not} + {used to} + {-ing}.'] },
      { id: 'n4', tur: 'diz', durum: 'Yeni evin üst katında bir davulcu oturuyor. Bir ay oldu.', tr: 'Gürültüye alışıyoruz.', parca: ['We’re', 'getting', 'used', 'to', 'the noise.'], sahte: ['use', 'being'],
        neden: 'Süren bir alışma: {be getting used to} ve arkasında isim.', ipucu: ['“Alışkınız” değil, “alışıyoruz”: süreç hangi fiilde?', '{We’re} + {getting} + ...'] },
      { id: 'n5', tur: 'sec', durum: 'Dedenle eski mahallesindesiniz. Bir apartmanı gösteriyor.', cumle: 'There ___ a garden here. We stole cherries from it.',
        secenek: ['used to be', ['is used to being', 'Bahçe hiçbir şeye alışkın değil! “Eskiden vardı” için {used to be}.'], ['was used to be', 'Eskide kalan şey için {be} gerekmez: {used to be}.']],
        tr: 'Eskiden burada bir bahçe vardı. Oradan kiraz çalardık.', neden: 'Artık olmayan bir şey: önünde {be} olmadan {used to} + yalın fiil.', ipucu: ['Bahçe hâlâ orada mı?', '“Eskiden vardı” derken {used} önüne bir şey gelir mi?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get used to', durum: 'Mina ilk kez kahveyi şekersiz içti, yüzünü buruşturdu. Sen yıllardır öyle içiyorsun.', cumle: 'It’s strange at first, but you’ll ___ it.', cevap: ['get used to'],
        tani: { 'be used to': 'Bir süreçten söz ediyorsun: “alışırsın”. Onu {get} taşır.', 'get use to': 'Kelime {used}. Sonundaki {d} yazıda kalır.', 'used to': '{you’ll} arkasında bir fiil gerekir: {get used to}.', 'getting used to': '{you’ll} yanında yalın fiil: {get}.' },
        tr: 'Başta tuhaf gelir ama alışırsın.', neden: 'Alışma yolu {get used to} ile anlatılır. {will} arkasında yalın kalır.', ipucu: ['Mina şu anda alışkın değil, zamanla olacak.', '{you’ll} + yalın fiil + {used to}.'] },
      { id: 'n7', tur: 'sec', durum: 'Deniz bir gemide aşçı. Tabaklar kayıyor, o soğan doğruyor.', cumle: 'Don’t worry about Deniz. He’s ___ on a moving floor.',
        secenek: ['used to cooking', ['used to cook', 'Önünde {He’s} var, yani alışkın. Arkasında {-ing} gerekir: {cooking}.'], ['use to cooking', 'Kelime {used}. Alışkınlık anlamında {d} düşmez.']],
        tr: 'Deniz’i merak etme. Sallanan bir zeminde yemek yapmaya alışkın.', neden: '{He’s} + {used to} + {-ing}: bu ona artık olağan geliyor.', ipucu: ['{He’s} burada {He is}. Hangi kalıbın habercisi?', 'Alışkınlık kalıbında fiil hangi biçimde?'] },
      { id: 'n8', tur: 'diz', durum: 'Büyükannen yalnız yaşıyor ama evi hep misafir dolu.', tr: 'Büyükannem yalnız kalmaya alışkın değil.', parca: ['My grandmother', 'isn’t', 'used to', 'being', 'alone.'], sahte: ['be', 'doesn’t'],
        neden: '{be} fiili de edattan sonra {-ing} alır: {used to being}.', ipucu: ['Olumsuzu {be} mi taşır, {do} mu?', '{used to} arkasında {be} hangi biçime girer?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'drive', fiil: 'be / used to / drive', durum: 'Londra’dan gelen Sam arabanı kullanmak istiyor. Direksiyon onun için ters tarafta.', diyalog: [['Sen', 'Are you sure? We drive on the right here.'], ['Sam', 'You’re right. I’m ___ on the left. Here are the keys.']], cevap: ['used to driving'],
        tani: { 'used to drive': '{I’m} varsa alışkınlık anlatılıyor, {to} edattır: {driving}.', 'use to driving': 'Kelime {used}, {d} yazılır.', 'getting used to driving': 'Sam solda yıllardır sürüyor, alışma bitmiş: {used to driving}.' },
        tr: 'Haklısın. Ben soldan sürmeye alışkınım. Al anahtarları.', neden: 'Yıllardır yaptığı iş ona olağan geliyor: {be used to} + {-ing}.', ipucu: ['Cümlede {I’m} hazır. Geriye {used to} ve doğru biçimde fiil kaldı.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki eski komşu sohbet ediyor. Cümleleri neredeyse aynı, anlamları değil.', diyalog: [['Ali', 'I used to work at night.'], ['Mina', 'I’m used to working at night.']],
        secenek: ['Ali artık gece çalışmıyor, Mina’ya gece çalışmak olağan geliyor.', ['Mina artık gece çalışmıyor, Ali’ye gece çalışmak olağan geliyor.', 'Önünde {I’m} olan Mina, yani alışkın olan o. Ali eskiyi anlatıyor.'], ['İkisi de gece işini bırakmış, gündüz çalışıyor.', 'Bırakan yalnızca Ali: {used to work}. Mina’nın cümlesinde {be} ve {-ing} var.']],
        tr: 'Ali: Eskiden gece çalışırdım. Mina: Gece çalışmaya alışkınım.', neden: 'Küçük bir {’m} ile bir {-ing} bütün anlamı çevirdi.', ipucu: ['{used} kelimesinin önünde kimde {be} var?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'can’t / get used to', durum: 'Kerem sakalını kesti. Sabah aynanın önünden geçerken irkildi.', diyalog: [['Ece', 'You look ten years younger!'], ['Kerem', 'Maybe, but I ___ it. Who’s that man in the mirror?']], cevap: ['can’t get used to'],
        tani: { 'cannot used to': 'Araya {get} girer: {can’t get used to}.', 'cannot be used to': '“Alışamıyorum” bir süreç: {get} gerekir.', 'am not used to': 'Bu da doğal, “alışkın değilim” demek. “Alışamıyorum” için {can’t get used to}.', 'do not get used to': '“-amıyorum” gücün yetmediğini söyler: {can’t}.' },
        tr: 'Belki ama alışamıyorum. Aynadaki şu adam kim?', neden: 'Deniyor ama olmuyor: {can’t} + {get used to}.', ipucu: ['“Alış-a-mıyorum”: içinde hem {can’t} hem süreç var.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ülkene taşındı ve ilk haftası zor geçti. Ona neye alışacağını, senin başta neye alışamadığını anlat.', diyalog: [['Nora', 'Everyone eats dinner so late, and people ask me how much I earn! I’m not used to it.'], ['Sen', '...']],
        olcut: ['En az bir {You’ll get used to}.', 'Bir {be used to} + {-ing}.', 'Eskiyi anlatan bir {used to} + yalın fiil.'], ornek: 'Don’t worry, you’ll get used to it! I used to live in a small village, so the city was strange for me, too. I wasn’t used to seeing so many people. I couldn’t get used to the traffic. Now I’m used to sleeping with car horns. By spring you’ll be asking people how much they earn!' },
      { id: 'o5', tur: 'sec', durum: 'Mina yeni diş telleriyle ilk yemeğini yiyor.', diyalog: [['Sam', 'Does it hurt?'], ['Mina', 'A little. The dentist says I’ll ___ them in a week.']],
        secenek: ['get used to', ['use to', 'Alışmak {get used to}. {use} “kullanmak” demek.'], ['used to', '{I’ll} arkasında bir fiil gerekir: {get used to}.']],
        tr: 'Biraz. Diş hekimi bir haftada alışacağımı söylüyor.', neden: 'Alışma ileride tamamlanacak: {will} + {get used to} + zamir.', ipucu: ['{I’ll} arkasında hangi fiil süreci anlatır?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: '? / have', durum: 'Eski fotoğraflara bakıyorsunuz. Dayının saçları omuzlarında.', diyalog: [['Nora', 'Is that really your uncle?'], ['Sen', 'Yes! He ___ long hair. Now he has a very clean head.']], cevap: ['used to have', 'had'],
        tani: { 'is used to having': 'Bu “uzun saça alışkın” olur. Artık saçı yok: {used to have}.', 'was used to have': 'Eskide kalan şey {be} istemez: {used to have}.', 'used to having': '{be} yoksa kalıp “eskiden” der ve yalın fiil ister: {have}.' },
        tr: 'Evet! Eskiden saçı uzundu. Şimdi kafası tertemiz.', neden: 'Eskide kalan bir durum: {be} olmadan {used to} + yalın fiil.', ipucu: ['Dayı uzun saça alışkın mı, yoksa eskiden mi uzundu?'] },
      { id: 'o7', tur: 'diz', durum: 'Yeni ofis bembeyaz, sessiz ve bitkisiz. Eskisi curcunaydı.', tr: 'Sessiz bir odada çalışmaya alışkın değilim.', parca: ['I’m not', 'used', 'to', 'working', 'in a quiet room.'], sahte: ['work', 'using'],
        neden: 'Alışkın olmamak: {I’m not used to} ve arkasında {-ing}.', ipucu: ['Bu {to} arkasında yalın fiil mi ister, {-ing} mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hayatındaki büyük bir değişikliği anlat: yeni bir şehir, bir bebek, bir okul ya da bir iş. Eskiden ne yapardın, ilk günler neye alışkın değildin, şimdi neye alıştın, neye hâlâ alışamıyorsun?',
        olcut: ['Eskiyi anlatan en az iki {used to} + yalın fiil.', 'En az iki {be / get used to} + isim ya da {-ing}.', 'Bir {can’t get used to} cümlesi.'], ornek: 'Two years ago I moved from a village to Istanbul. I used to wake up with birds, and I used to know everyone’s name. In the first weeks I wasn’t used to locking my door. I wasn’t used to waiting in traffic, either. Slowly I got used to the ferries, and now I love them. I’m used to eating on the street. But I can’t get used to one thing: nobody says good morning in the lift.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir yakının evine taşınıyor. Ona dürüst bir liste yap: evdekiler neye alışkın, o neye alışmak zorunda kalacak?', kariyer: 'Ekibe yeni biri katılıyor. Ona dürüst bir liste yap: ekip neye alışkın, o neye alışmak zorunda kalacak?',
        olcut: ['En az iki {We’re used to}.', 'En az bir {You’ll get used to}.', '{to} arkasında isim ya da {-ing} var.'], ornek: 'Welcome to the team! We’re used to starting the day with bad jokes. We’re used to eating lunch at our desks, but you don’t have to. You’ll get used to the coffee machine. It only works if you hit it. The boss isn’t used to people saying no. Please be the first!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir buzdolabı, bir ejderha ya da iki yüz yaşında bir kaplumbağa modern hayata alışmaya çalışıyor. Neye alışkın, neye alışamıyor?',
        olcut: ['Bir {used to} + yalın fiil: eski günler.', 'Bir {isn’t used to} + {-ing}.', 'Bir {is getting used to}.'], ornek: 'Boris is a dragon. He used to live in a cave, and people used to run away from him. Now he lives in a flat in Ankara. He isn’t used to paying for gas. He’s got his own! He’s getting used to the lift, but his tail isn’t. The neighbours are used to him now. They ask him to light their barbecues.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dizilerde {You’ll get used to it., I’m not used to this., We used to be friends.} çok duyulur. Üç örnek bul ya da hatırla. Hangisi eskiyi, hangisi alışkınlığı anlatıyor? Nereden anladın?',
        olcut: ['Gerçek örnekler yakaladım.', 'Eskiden mi, alışkın mı: ayırdım.', '{be} ya da {-ing} ipucunu gösterdim.'], ornek: 'In a film a soldier says: You’ll get used to it. There’s “get”, so it’s about change. In a series a girl says: We used to be friends. There’s no “be” before “used”, so it’s the past. My sentence: I used to hate this song, but now I’m used to it.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I live above a bakery, so I’m used to ___ hungry.', secenek: ['waking up', ['wake up', 'Bu {to} bir edat: {used to waking up}.'], ['woke up', 'Edattan sonra çekimli fiil gelmez: {waking up}.']], tr: 'Bir fırının üstünde oturuyorum, aç uyanmaya alışkınım.', neden: '{I’m used to} alışkınlık bildirir, arkasındaki fiil {-ing} alır.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get used to', cumle: 'Our cat hated the new house at first, but she ___ it after a week.', cevap: ['got used to'], tani: { 'get used to': 'Olay geçmişte kaldı: {got used to}.', 'was used to': 'Zamanla alıştı, bu bir süreç: {got used to}.', 'used to': 'Bir fiil eksik: {got used to}.', 'got use to': 'Kelime {used}, sonundaki {d} yazılır.' }, tr: 'Kedimiz yeni evden başta nefret etti ama bir hafta sonra alıştı.', neden: 'Geçmişte tamamlanan alışma: {got used to} + zamir.' },
      { id: 'h3', tur: 'sec', cumle: 'My mother ___ to work by bike. Now she goes by car.', secenek: ['used to go', ['is used to going', 'Artık arabayla gidiyor. Eskide kalan iş: {used to go}.'], ['used to going', '{be} yoksa kalıp yalın fiil ister: {used to go}.']], tr: 'Annem eskiden işe bisikletle giderdi. Şimdi arabayla gidiyor.', neden: 'İkinci cümle bugünün değiştiğini söylüyor: {used to} + yalın fiil.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be / used to / be', cumle: 'She’s a famous actor. She ___ photographed.', cevap: ['is used to being', '’s used to being'], tani: { 'is used to be': 'Edattan sonra {be} de {-ing} alır: {being}.', 'used to be': 'Bu “eskiden çekilirdi” olur. Hâlâ ünlü: {is used to being}.' }, tr: 'Ünlü bir oyuncu. Fotoğrafının çekilmesine alışkın.', neden: '{is used to} arkasında edilgen {being} + üçüncü biçim gelir.' },
      { id: 'h5', tur: 'sec', cumle: 'Are you getting ___ your new school?', secenek: ['used to', ['use to', 'Alışmak {get used to}. {d} yazıda kalır.'], ['used with', 'Türkçede “-e alışmak”, İngilizcede {used to}.']], tr: 'Yeni okuluna alışıyor musun?', neden: '{get used} her zaman {to} ile bağlanır, Türkçedeki “-e alışmak” gibi.' },
      { id: 'h6', tur: 'diz', tr: 'Acı yemeğe alışkın değildim.', parca: ['I', 'wasn’t', 'used to', 'spicy food.'], sahte: ['didn’t', 'eat'], neden: 'Geçmişteki durum: {wasn’t used to} + isim.' }
    ],

    uret: [
      function () {
        var o = al(ALISKIN), t = {}, n = R.sec([0, 1]), g = T.dil.ing(o[3]), c = (n ? o[2] : o[1]) + ' used to ' + g, b = T.dil.duzle(n ? o[2] : o[1]);
        t[b + ' used to ' + o[3]] = 'Bu {to} bir edat, arkasında {-ing} gelir: {' + g + '}.';
        t[b + ' use to ' + g] = 'Kelime {used}, sonundaki {d} yazıda kalır.';
        t[T.dil.duzle(n ? o[1] : o[2]) + ' used to ' + g] = 'İkinci cümleye bak: ' + (n ? 'alışkın olmadığını' : 'alışkın olduğunu') + ' gösteriyor.';
        if (!n) t['used to ' + o[3]] = 'Bu “eskiden yapardı” olur. Alışkınlık {be} ister: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[3], fiil: 'be / used to / ' + o[3], tani: t, cumle: o[0] + ' ___' + o[4] + '. ' + o[5][n], cevap: [c], tr: o[n ? 7 : 6], neden: 'Alışkınlık: {be}' + (n ? ' + {not}' : '') + ' + {used to} + {-ing}.' };
      },
      function () {
        var o = R.sec(IKISI), g = T.dil.ing(o[1]), d = o[3] ? 'used to ' + o[1] : 'am used to ' + g;
        return { tur: 'sec', cumle: o[0] + '___' + o[2] + '.',
          secenek: [d, o[3] ? ['am used to ' + g, 'Bu iş eskide kalmış. Alışkınlık değil, “eskiden”: {' + d + '}.'] : ['used to ' + o[1], 'Bu “eskiden yapardım” olur. Sana hâlâ olağan gelen şey: {' + d + '}.'], [o[3] ? 'was used to ' + o[1] : 'am used to ' + o[1], o[3] ? '“Eskiden” anlamında {be} gerekmez: {' + d + '}.' : 'Alışkınlık kalıbında {to} edattır: {' + g + '}.']],
          tr: o[4], neden: o[3] ? 'Eskide kalan iş: {used to} + yalın fiil, önünde {be} yok.' : 'Olağan gelen iş: {be used to} + {-ing}.' };
      },
      function () {
        var o = R.sec(ALISMAK);
        return { tur: 'sec', cumle: o[0] + ' ___.', secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Alışma bir süreçtir, onu {get used to} anlatır. Arkasında isim ya da {-ing} gelir.' };
      }
    ]
  });
})();
