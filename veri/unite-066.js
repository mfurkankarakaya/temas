/* Ünite 66: to do ile edat + -ing yan yana (afraid to do / afraid of doing, interested to / in, sorry to / for) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, fiil, of mu, devam, TR, neden]: afraid to / afraid of */
  var KORKU = {
    gunluk: [
      ['The dog looks angry. I’m afraid ', 'touch', 0, ' it', 'Köpek kızgın görünüyor. Ona dokunmaya korkuyorum.', 'Yapıp yapmamak elinde, çekiniyorsun'], ['I held the baby tightly. I was afraid ', 'drop', 1, ' her', 'Bebeği sıkıca tuttum. Düşürmekten korkuyordum.', 'Bunu isteyerek yapmazsın, başına gelmesinden korkuyorsun'],
      ['Grandma carries two maps. She’s afraid ', 'get', 1, ' lost', 'Büyükannem yanında iki harita taşır. Kaybolmaktan korkar.', 'Kaybolmak bir karar değil, başa gelir'], ['It’s very dark in there. Mina’s afraid ', 'go', 0, ' in', 'İçerisi çok karanlık. Mina girmeye korkuyor.', 'Girip girmemek onun kararı, çekiniyor']
    ],
    kariyer: [
      ['The boss is in a bad mood. Nobody’s afraid of her, but they’re afraid ', 'ask', 0, ' for a day off', 'Patronun keyfi yok. Ondan korkan yok ama izin istemeye çekiniyorlar.', 'Sormak bir karar, çekiniyorlar'], ['He saves the file every minute. He’s afraid ', 'lose', 1, ' it', 'Dosyayı her dakika kaydediyor. Kaybetmekten korkuyor.', 'Kaybetmek istenmeden olur'],
      ['I set three alarms. I was afraid ', 'miss', 1, ' the interview', 'Üç alarm kurdum. Görüşmeyi kaçırmaktan korkuyordum.', 'Kaçırmak istenmeden olur'], ['She knows the answer, but she’s afraid ', 'speak', 0, ' in the meeting', 'Cevabı biliyor ama toplantıda konuşmaya çekiniyor.', 'Konuşmak bir karar, çekiniyor']
    ]
  };
  /* aynı anlam ailesi, ayrı kalıp: [cümle başı, doğru, sapma1, neden, sapma2, neden, devam, TR] */
  var CIFT = {
    gunluk: [
      ['I’d like ', 'to go', 'of going', '{of going} {think} fiiline yakışır. {would like} {to} ister.', 'going', '{would like} hep {to} ile gelir: {to go}.', ' home now', 'Artık eve gitmek istiyorum.'], ['I’m thinking ', 'of going', 'to go', '{want} {to} ister, {think} ise {of} + {-ing}: {of going}.', 'for going', 'Düşünmenin edatı {of} ya da {about}: {of going}.', ' home now', 'Artık eve gitmeyi düşünüyorum.'],
      ['Mum allowed us ', 'to stay', 'staying', '{allow} + kişi + {to}: {allowed us to stay}.', 'from staying', '{from} engellerken gelir. İzin verirken {to stay}.', ' up late', 'Annem geç saate kadar oturmamıza izin verdi.'], ['The noise prevented us ', 'from sleeping', 'to sleep', '{allow} {to} ister, {prevent} ise {from} + {-ing}: {from sleeping}.', 'of sleeping', '{prevent} yanında {from} taşır: {from sleeping}.', '', 'Gürültü uyumamıza engel oldu.']
    ],
    kariyer: [
      ['We managed ', 'to finish', 'in finishing', '{in finishing} {succeed} ister. {manage} {to} ile gelir.', 'finishing', '{manage} yanında {to} + yalın fiil: {to finish}.', ' on time', 'Zamanında bitirmeyi başardık.'], ['We succeeded ', 'in finishing', 'to finish', '{manage} {to} ister, {succeed} ise {in} + {-ing}: {in finishing}.', 'of finishing', '{succeed} fiilinin edatı {in}: {in finishing}.', ' on time', 'Zamanında bitirmeyi başardık.'],
      ['He promised ', 'to call', 'of calling', '{promise} edat almaz: {to call}.', 'calling', '{promise} yanında {to} + yalın fiil: {to call}.', ' the client', 'Müşteriyi arayacağına söz verdi.'], ['He insisted ', 'on calling', 'to call', '{promise} {to} ister, {insist} ise {on} + {-ing}: {on calling}.', 'in calling', '{insist} fiilinin edatı {on}: {on calling}.', ' the client', 'Müşteriyi aramakta ısrar etti.']
    ]
  };
  /* sorry to / sorry for: [durum, doğru, sapma, neden, TR] */
  var UZGUN = [['Sam’s dog is ill.', 'to hear that', 'for hear that', 'Üzülüyorsun, özür dilemiyorsun: {sorry to hear}.', 'Sam’in köpeği hastaymış. Bunu duyduğuma üzüldüm.'], ['I was rude to you yesterday.', 'for shouting', 'to shouting', 'Yapılmış bir işin özrü: {sorry for} + {-ing}.', 'Dün sana kabalık ettim. Bağırdığım için özür dilerim.'], ['You’re busy, I know.', 'to bother you', 'to bothering you', 'Şu anda rahatsız ediyorsun: {sorry to} + yalın fiil.', 'Meşgulsün, biliyorum. Rahatsız ettiğim için kusura bakma.'], ['The letter wasn’t for me.', 'for opening it', 'for open it', 'Edattan sonra {-ing}: {for opening}.', 'Mektup bana değildi. Açtığım için özür dilerim.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 66,
    slogan: 'Dokunmaya korkmak, düşürmekten korkmak',
    kesif: {
      tur: 'sinif',
      giris: 'Altı korku. Kimi, **yapmaya çekindiğin** bir iş: yapıp yapmamak senin elinde. Kimi, **başına gelmesinden** korktuğun bir şey. Ayır, İngilizcesi değişsin.',
      soru: 'Hangi korku?',
      etiketler: [['cekin', 'Yapmaya çekiniyor'], ['basa', 'Başına gelmesin']],
      maddeler: [
        { f: 'A huge spider on the door handle', tr: 'Elini uzatamıyorsun.', k: 'cekin', cumle: 'I’m afraid to open the door.', ipucu: 'Kapıyı açmak senin kararın mı?' },
        { f: 'An icy road, new shoes', tr: 'Penguen gibi yürüyorsun.', k: 'basa', cumle: 'I’m afraid of falling.', ipucu: 'Düşmeye karar verir misin?' },
        { f: 'A phone, an ex, midnight', tr: 'Mesaj yazıldı, parmak “gönder”in üstünde.', k: 'cekin', cumle: 'I’m afraid to send it.', ipucu: 'Göndermek kimin elinde?' },
        { f: 'A glass vase, two small children', tr: 'Vazoyu en üst rafa kaldırıyorsun.', k: 'basa', cumle: 'I’m afraid of losing it.', ipucu: 'Vazonun kırılmasını kim ister?' },
        { f: 'A diving board, ten metres', tr: 'Aşağı bakıyorsun, dizlerin titriyor.', k: 'cekin', cumle: 'I’m afraid to jump.', ipucu: 'Atlamak bir karar mı, bir kaza mı?' },
        { f: 'The last train, five minutes', tr: 'Merdivenleri üçer üçer iniyorsun.', k: 'basa', cumle: 'I’m afraid of missing it.', ipucu: 'Treni bilerek mi kaçırırsın?' }
      ],
      sonuc: 'Karar sendeyse {afraid to} + yalın fiil: “-meye korkuyorum”. İş istemeden başına gelecekse {afraid of} + {-ing}: “-mekten korkuyorum”. Türkçedeki iki ek de tam bu farkı taşıyor.'
    },
    ogren: {
      sezdir: 'Buz pistinin kenarındasın. Arkadaşın el sallıyor. “Gelmeye korkuyorum” diyorsun: {I’m afraid to come.} Neden? “Düşmekten korkuyorum.” {I’m afraid of falling.} İki korku aynı ayakkabıda duruyor. Gelmek senin kararın, düşmek ise buzun.',
      mantik: [
        '{afraid to do}: tehlikeli ya da utandırıcı bulduğun için **yapmak istemiyorsun**. {afraid of doing}: istemediğin bir şeyin **olmasından** korkuyorsun. İkisi zincir kurar: {I’m afraid to climb because I’m afraid of falling.} “Düşmekten korktuğum için tırmanmaya korkuyorum.”',
        'Anlamı yakın ama kalıbı ayrı çiftler vardır: {manage to do / succeed in doing, want to do / think of doing, allow us to do / prevent us from doing, promise to do / insist on doing}. {sorry} da ikiye ayrılır: {sorry to hear that} “üzüldüm”, {sorry for shouting} “bağırdığım için özür dilerim”.'
      ],
      kurulum: [
        ['Yapmaya çekinmek', 'I’m afraid to ask.', 'afraid to + yalın fiil'],
        ['Olmasından korkmak', 'I’m afraid of making a mistake.', 'afraid of + -ing'],
        ['Yapmak istemek / düşünmek', 'I want to stop. / I’m thinking of stopping.', 'to / of + -ing'],
        ['Başarmak', 'We managed to win. / We succeeded in winning.', 'to / in + -ing'],
        ['Üzülmek / özür dilemek', 'Sorry to hear that. / Sorry for being late.', 'to / for + -ing']
      ],
      kullanim: [
        { ad: 'afraid to', ac: 'Karar sende ama cesaretin yok.', gunluk: [['He’s afraid to tell his mother.', 'Annesine söylemeye korkuyor.'], ['Don’t be afraid to make jokes.', 'Şaka yapmaktan çekinme.']], kariyer: [['Never be afraid to say “I don’t know”.', '“Bilmiyorum” demekten hiç çekinme.']] },
        { ad: 'afraid of + -ing', ac: 'İstemeden başına gelecek şey.', gunluk: [['I’m not afraid of getting old.', 'Yaşlanmaktan korkmuyorum.']], kariyer: [['Many people are afraid of losing their jobs.', 'Birçok insan işini kaybetmekten korkuyor.']] },
        { ad: 'interested', ac: 'Yapmak istediğin iş {in}, duyunca ilgini çeken şey {to hear, to know}.', gunluk: [['Are you interested in joining us?', 'Bize katılmak ister misin?'], ['I’d be interested to know what she said.', 'Ne dediğini bilmek isterim.']], kariyer: [['We’re interested in buying the building.', 'Binayı satın almakla ilgileniyoruz.']] },
        { ad: 'sorry', ac: '{to} şu an ya da duyduğun haber için, {for} yaptığın iş için.', gunluk: [['Sorry to wake you, but it’s snowing!', 'Uyandırdığım için kusura bakma ama kar yağıyor!'], ['I’m sorry for breaking your cup.', 'Fincanını kırdığım için özür dilerim.']], kariyer: [['Sorry to keep you waiting.', 'Beklettiğim için kusura bakmayın.']] },
        { ad: 'Aynı sonuç, iki kalıp', ac: 'Fiili değiştirince arkası da değişir.', gunluk: [['She didn’t allow me to pay. She insisted on paying.', 'Ödememe izin vermedi. Ödemekte ısrar etti.']], kariyer: [['They managed to save the company. They succeeded in saving it.', 'Şirketi kurtarmayı başardılar.']] }
      ],
      yazim: [
        ['afraid / scared', 'scared aynı kalıplara girer: scared to jump, scared of falling.'],
        ['I’m afraid ...', 'Başta tek başına “ne yazık ki” demek: I’m afraid we’re closed.']
      ],
      tuzaklar: [
        { yanlis: 'I’m afraid to fall.', dogru: 'I’m afraid of falling.', neden: 'Düşmek bir karar değil. İstemeden olacak şey {of} + {-ing} ister.' },
        { yanlis: 'I’m afraid of to ask her.', dogru: 'I’m afraid to ask her.', neden: '{of} ile {to} yan yana durmaz. Sormak senin kararın: {afraid to ask}.' },
        { yanlis: 'I’m thinking to sell my bike.', dogru: 'I’m thinking of selling my bike.', neden: '“Satmayı düşünüyorum” {want to sell} gibi durur ama {think} {of} + {-ing} ister.' },
        { yanlis: 'We succeeded to find it.', dogru: 'We succeeded in finding it.', neden: '{manage to find} ile karışır. İkisi “başarmak”, kalıpları ayrı.' },
        { yanlis: 'I’m sorry to shout at you yesterday.', dogru: 'I’m sorry for shouting at you yesterday.', neden: 'Dün yapılmış bir işin özrü: {for} + {-ing}. {sorry I shouted} da çok doğal.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I was afraid to look down.', durum: 'Ece asma köprüyü anlatıyor. Ne yapmamış?', secenekTr: true,
        secenek: ['Aşağı bakmaya cesaret edememiş.', ['Yanlışlıkla aşağı bakmış, çok korkmuş.', '{afraid to look}: bakmaya çekinmiş. Yani bakmamış.'], ['Aşağı düşmekten korkmuş.', 'O anlam {afraid of falling} ister. Burada fiil {look}.']],
        tr: 'Aşağı bakmaya korktum.', neden: 'Bakıp bakmamak onun kararıydı ama cesareti yoktu: {afraid to look}.', ipucu: ['{afraid} arkasında {to} mu duydun, {of} mu?', 'Bakmak bir karar mı, bir kaza mı?'] },
      { id: 'n2', tur: 'sec', durum: 'Mina ince buzun üstünde. Kollarını iki yana açmış, adım atıyor.', cumle: 'She’s walking slowly because she’s afraid ___.',
        secenek: ['of falling', ['to fall', 'Düşmeye karar vermez, istemeden düşer: {afraid of falling}.'], ['of fall', 'Edattan sonra {-ing}: {of falling}.']],
        tr: 'Düşmekten korktuğu için yavaş yürüyor.', neden: 'İstemeden olacak bir şeyden korkuyorsan {afraid of} + {-ing}.', ipucu: ['Düşmek Mina’nın elinde mi?', '“-mekten korkmak”: hangi edat?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'open', fiil: 'afraid / open', durum: 'Sınav sonucu e-postayla geldi. Telefon masada, sen odanın öbür ucundasın.', cumle: 'The email’s here, but I’m ___ it. Can you read it for me?', cevap: ['afraid to open', 'scared to open', 'afraid of opening', 'scared of opening'],
        tani: { 'afraid open': 'Araya {to} girer: {afraid to open}.', 'afraid of to open': '{of} ile {to} yan yana durmaz: {afraid to open}.' },
        tr: 'E-posta geldi ama açmaya korkuyorum. Benim için okur musun?', neden: 'Yapıp yapmamak sende, cesaretin yok: en doğalı {afraid to} + yalın fiil. {afraid of opening} de duyulur.', ipucu: ['E-posta kendi kendine açılmaz, sen açarsın.', '“Aç-may-a korkuyorum”: {to}.'] },
      { id: 'n4', tur: 'diz', durum: 'Kerem yeni telefonunu iki kılıfın içinde taşıyor.', tr: 'Kerem onu kırmaktan korkuyor.', parca: ['Kerem', 'is afraid', 'of', 'breaking', 'it.'], sahte: ['to', 'break'],
        neden: 'Kırmak istemeden olur: {afraid of} + {-ing}.', ipucu: ['Telefonunu kim bilerek kırar?', '“-maktan”: {of} + {-ing}.'] },
      { id: 'n5', tur: 'sec', durum: 'Nora “Kedim kayboldu” diye yazdı. Ona cevap veriyorsun.', cumle: 'Oh no! I’m so sorry ___ that.',
        secenek: ['to hear', ['for hearing', 'Bu, duyduğun için özür dilemek olur. Üzüntü {sorry to hear}.'], ['to hearing', '{to} burada fiilin işareti: {to hear}.']],
        tr: 'Olamaz! Bunu duyduğuma çok üzüldüm.', neden: 'Üzücü habere {sorry to hear}, kendi hatana {sorry for} + {-ing}.', ipucu: ['Özür mü diliyorsun, üzülüyor musun?', 'Kötü haberin hazır karşılığını düşün.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'wake', fiil: '? / wake', durum: 'Sabah dört. Ablanın kapısını çalıyorsun, çünkü dışarıda kuzey ışıkları var.', cumle: 'I’m sorry ___ you, but you must see this!', cevap: ['to wake'],
        tani: { 'for waking': 'Bu da anlaşılır, yaptığın işin özrü olur. Tam o anda rahatsız ederken {sorry to wake you} denir.', 'to waking': '{to} yanında yalın fiil: {to wake}.', 'for wake': 'Şu anda rahatsız ediyorsun: {to wake}.', 'to have waked': 'Kısa yolu yeter: {to wake}.' },
        tr: 'Uyandırdığım için kusura bakma ama bunu görmelisin!', neden: 'Rahatsızlık tam şu anda: {sorry to} + yalın fiil. {sorry to bother you} gibi.', ipucu: ['Birini rahatsız ederken söylenen kalıbı düşün.', '{sorry} + {to} + yalın fiil.'] },
      { id: 'n7', tur: 'sec', durum: 'Kurs tanıtım masası. Broşürü uzatan kadın gülümsüyor.', cumle: 'Are you interested ___ Italian?',
        secenek: ['in learning', ['to learn', 'Yapmak istediğin bir iş için {interested in} + {-ing}. {interested to} haber duyarken gelir.'], ['for learning', '{interested} edatı {in}: {in learning}.']],
        tr: 'İtalyanca öğrenmekle ilgilenir misiniz?', neden: 'Bir işe ilgi duymak {interested in} + {-ing} ile söylenir.', ipucu: ['{interested} hangi edatı taşır?', 'Edattan sonra {-ing}.'] },
      { id: 'n8', tur: 'diz', durum: 'Havuz kenarı. Küçük kuzenin merdivene yapışmış.', tr: 'Atlamaya korkma!', parca: ['Don’t', 'be', 'afraid', 'to jump!'], sahte: ['of', 'jumped!'],
        neden: 'Atlamak bir karar: {afraid to} + yalın fiil.', ipucu: ['Kuzeni cesaretlendiriyorsun, atlayacak olan o.', '“-maya korkma”: {to}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: '? / get', durum: 'Sam bilmediği bir şehirde. Telefonunun şarjı yüzde üç.', diyalog: [['Ece', 'Why don’t you go for a walk?'], ['Sam', 'I’m afraid ___ lost. All the streets look the same!']], cevap: ['of getting'],
        tani: { 'to get': 'Kaybolmak bir karar değil, başa gelir: {of getting}.', 'of get': 'Edattan sonra {-ing}: {getting}.', 'from getting': 'Türkçedeki “-maktan” burada {of} olur: {of getting}.' },
        tr: 'Kaybolmaktan korkuyorum. Bütün sokaklar birbirine benziyor!', neden: '{get lost} istemeden olur, o yüzden {afraid of} + {-ing}.', ipucu: ['Sam kaybolmayı seçer mi?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kardeş aynı köpekten söz ediyor.', diyalog: [['Ali', 'I’m afraid to run.'], ['Mina', 'I’m afraid of being bitten.']],
        secenek: ['Ali koşmaya çekiniyor, Mina ısırılmaktan korkuyor.', ['Ali ısırılmaktan korkuyor, Mina koşmaya çekiniyor.', '{being bitten} Mina’nın cümlesinde. Ali yalnızca koşmak istemiyor.'], ['İkisi de koşmaktan keyif almıyor.', 'Konu keyif değil, korku. Köpek yanı başlarında.']],
        tr: 'Ali: Koşmaya korkuyorum. Mina: Isırılmaktan korkuyorum.', neden: 'Koşmak Ali’nin kararı. Isırılmak ise Mina’nın başına gelecek bir şey.', ipucu: ['Hangisi bir karar, hangisi bir kaza?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'move', fiil: 'think / move', durum: 'Kerem emlak ilanlarına bakıyor, hepsi köy evi.', diyalog: [['Nora', 'Do you want to leave the city?'], ['Kerem', 'Maybe. I’m ___ to a village. I’m tired of the traffic.']], cevap: ['thinking of moving', 'thinking about moving'],
        tani: { 'thinking to move': '{want to move} olur ama {think} {of} + {-ing} ister: {thinking of moving}.', 'thinking of move': 'Edattan sonra {-ing}: {moving}.', 'think of moving': '{I’m} yanında {thinking}.' },
        tr: 'Belki. Bir köye taşınmayı düşünüyorum. Trafikten bıktım.', neden: 'Aynı niyet, iki kalıp: {want to move} ama {think of moving}.', ipucu: ['Nora {want to} dedi. {think} aynı kalıbı alır mı?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ilk kez sahneye çıkacak ve titriyor. Onu dinle, kendi korkularını anlat, cesaret ver.', diyalog: [['Nora', 'I’m afraid of forgetting the words. I’m afraid to look at the audience!'], ['Sen', '...']],
        olcut: ['En az bir {afraid to} ve bir {afraid of} + {-ing}.', 'Bir {Don’t be afraid to ...}.', '{manage to} ya da {succeed in} ile bir başarı.'], ornek: 'I know that feeling! At school I was afraid of making a mistake. I was afraid to open my mouth. Once I forgot everything, so I started to dance. People loved it! I even managed to finish the song. Don’t be afraid to smile at them. They’re interested in hearing you, not in counting your mistakes.' },
      { id: 'o5', tur: 'sec', durum: 'Bozuk asansör. Yarım saat sonra kapı açıldı, içeriden üç kişi çıktı.', diyalog: [['Deniz', 'How did you get out?'], ['Ali', 'We finally succeeded ___ the door from inside.']],
        secenek: ['in opening', ['to open', '{manage to open} olurdu. {succeed} {in} + {-ing} ister.'], ['of opening', '{succeed} edatı {in}: {in opening}.']],
        tr: 'Sonunda kapıyı içeriden açmayı başardık.', neden: '{manage to do} ile {succeed in doing} aynı sonuca iki ayrı yoldan varır.', ipucu: ['{manage} {to} ister. {succeed} neyi sever?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: '? / be', durum: 'Dün akşam yemekte ağzından kötü bir söz çıktı. Bugün Mina’nın kapısındasın.', diyalog: [['Mina', 'What do you want?'], ['Sen', 'I came to say I’m sorry ___ so rude last night.']], cevap: ['for being', 'for having been'],
        tani: { 'to be': 'Dün yapılmış bir işin özrü: {for being}.', 'for be': 'Edattan sonra {be} de {-ing} alır: {for being}.', 'to being': 'Özrün nedeni {for} ile gelir: {for being}.', 'for was': 'Edattan sonra çekimli fiil gelmez: {for being}.' },
        tr: 'Dün gece o kadar kaba davrandığım için özür dilemeye geldim.', neden: 'Geride kalan davranış: {sorry for} + {-ing}.', ipucu: ['Kabalık dün oldu, sen bugün özür diliyorsun.'] },
      { id: 'o7', tur: 'diz', durum: 'Yaşlı otelci sana kapıya kadar eşlik ediyor, elinde bir çanta kurabiye.', tr: 'Bir daha gelmekten çekinmeyin.', parca: ['Don’t', 'be afraid', 'to', 'come', 'again.'], sahte: ['of', 'came'],
        neden: 'Gelmek misafirin kararı: {afraid to} + yalın fiil.', ipucu: ['“Çekinmek” bir karar karşısında olur.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir korkunun hikâyesini yaz: seninki ya da uydurduğun birininki. Neyi yapmaya çekiniyordu, aslında neyin olmasından korkuyordu, nasıl aştı?',
        olcut: ['En az iki {afraid to} + yalın fiil.', 'En az iki {afraid of} + {-ing}.', 'Sonunda {managed to} ya da {succeeded in}.'], ornek: 'My cousin Efe was afraid to use the lift. He wasn’t afraid of falling. He was afraid of meeting people and having nothing to say. So he walked up nine floors every day. One morning he hurt his foot, and he had to take the lift. An old woman was inside. She was afraid to speak, too. They looked at the floor for a minute. Then Efe managed to say, “Nice shoes.” Now they have tea together every Sunday, and he’s only afraid of drinking too much of it.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yeni bir ülkeye taşınan birine öğüt ver: neyi sormaktan çekinmesin, neyin olmasından korkmasın, neye izin var, neye yok?', kariyer: 'İşe yeni başlayan birine öğüt ver: neyi sormaktan çekinmesin, neyin olmasından korkmasın, neye izin var, neye yok?',
        olcut: ['Bir {Don’t be afraid to ...} ve bir {Don’t be afraid of ...-ing}.', '{allow ... to} ya da {prevent ... from}.', 'Bir {interested in} + {-ing}.'], ornek: 'Welcome! Don’t be afraid to ask questions, even the same one three times. Don’t be afraid of making mistakes. I sent my first email to the whole company! They allow us to work from home on Fridays. The heavy door is there to prevent the cat from coming in. If you’re interested in learning the system, I’m free after lunch. Sorry for talking so much!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Dünyanın en korkak süper kahramanı: uçabiliyor ama ... Neyi yapmaya korkuyor, nelerin olmasından korkuyor, bir gün neyi başardı?',
        olcut: ['Bir {afraid to}, iki {afraid of} + {-ing}.', 'Bir {succeeded in} ya da {managed to}.', 'Son cümle gülümsetti.'], ornek: 'Captain Cloud can fly, but he’s afraid to leave the ground. He’s afraid of hitting a bird, and he’s afraid of getting wet. One day a cat was stuck in a tree. The cat was afraid to jump. Captain Cloud closed his eyes and managed to fly two metres. He succeeded in saving the cat. Then somebody had to save him, because he was afraid to come down.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Filmlerde {Don’t be afraid to ...}, şarkılarda {afraid of losing you}, telefonlarda {Sorry to bother you} geçer. Üç örnek bul ya da hatırla. {to} mu, edat mı, neden?',
        olcut: ['Gerçek örnekler yakaladım.', '{to} mu edat mı: nedenini söyledim.', 'Aynı kelimenin öbür kalıbını da yazdım.'], ornek: 'In a film a teacher says: Don’t be afraid to dream. Dreaming is a choice, so it’s “to”. In a song a man is afraid of losing his love. Nobody decides to lose someone, so it’s “of”. My pair: I’m afraid to cook for guests because I’m afraid of burning the house.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The cat’s afraid ___ out because of the fireworks.', secenek: ['to go', ['of go', 'Ya {to go} ya da {of going}. Burada çıkmaya çekiniyor: {to go}.'], ['go', 'Araya {to} girer: {afraid to go}.']], tr: 'Kedi havai fişekler yüzünden dışarı çıkmaya korkuyor.', neden: 'Çıkıp çıkmamak onun kararı: {afraid to} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'burn', fiil: '? / burn', cumle: 'Dad never leaves the kitchen. He’s afraid ___ the rice.', cevap: ['of burning'], tani: { 'to burn': 'Pilavı bilerek yakmaz, istemeden olur: {of burning}.', 'of burn': 'Edattan sonra {-ing}: {burning}.', 'from burning': 'Bu sıfatın edatı {of}: {of burning}.' }, tr: 'Babam mutfaktan hiç ayrılmaz. Pilavı yakmaktan korkar.', neden: 'İstemeden olacak iş: {afraid of} + {-ing}.' },
      { id: 'h3', tur: 'sec', cumle: 'Sorry ___ you, but is this your umbrella?', secenek: ['to interrupt', ['for interrupt', 'Edattan sonra yalın fiil kalmaz. Şu anda bölüyorsun: {to interrupt}.'], ['to interrupting', '{to} burada fiilin işareti: {to interrupt}.']], tr: 'Böldüğüm için kusura bakmayın ama bu sizin şemsiyeniz mi?', neden: 'Tam o anda rahatsız ederken {sorry to} + yalın fiil.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'play', fiil: '? / play', cumle: 'The rain prevented the children ___ outside.', cevap: ['from playing', 'playing'], tani: { 'to play': '{allow} {to} ister, {prevent} ise {from} + {-ing}: {from playing}.', 'of playing': '{prevent} edatı {from}: {from playing}.', 'from play': 'Edattan sonra {-ing}: {playing}.' }, tr: 'Yağmur çocukların dışarıda oynamasına engel oldu.', neden: 'İzin {to} ile, engel {from} + {-ing} ile gelir.' },
      { id: 'h5', tur: 'sec', cumle: 'I’d be interested ___ what you think.', secenek: ['to know', ['of knowing', '{interested} yanında {of} gelmez. Bir şeyi öğrenme merakı: {to know}.'], ['know', 'Araya {to} girer: {interested to know}.']], tr: 'Ne düşündüğünü bilmek isterim.', neden: 'Haber ve bilgi fiilleriyle {interested to hear, to know, to see}.' },
      { id: 'h6', tur: 'diz', tr: 'Uçmaktan değil, düşmekten korkuyorum.', parca: ['I’m not', 'afraid of flying,', 'I’m', 'afraid of', 'crashing.'], sahte: ['to crash.', 'fly'], neden: 'İkisi de senin elinde olmayan şeyler: {of} + {-ing}.' }
    ],

    uret: [
      function () {
        var o = al(KORKU), t = {}, g = T.dil.ing(o[1]), c = o[2] ? 'of ' + g : 'to ' + o[1], y = o[2] ? 'to ' + o[1] : 'of ' + g;
        if (o[2]) t[y] = o[5] + ': {afraid ' + c + '}.';
        t['of ' + o[1]] = o[2] ? 'Edattan sonra {-ing}: {' + c + '}.' : 'Karar söz konusu: {' + c + '}.';
        t['of to ' + o[1]] = '{of} ile {to} yan yana durmaz: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: '? / ' + o[1], tani: t, cumle: o[0] + '___' + o[3] + '.', cevap: o[2] ? [c] : [c, y], tr: o[4], neden: o[5] + ': ' + (o[2] ? '{afraid of} + {-ing}.' : 'en doğalı {afraid to} + yalın fiil. {of} + {-ing} de duyulur.') };
      },
      function () {
        var o = al(CIFT);
        return { tur: 'sec', cumle: o[0] + '___' + o[6] + '.', secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Anlamı yakın fiiller ayrı kalıp ister. Fiili arkasıyla birlikte öğren.' };
      },
      function () {
        var o = R.sec(UZGUN);
        return { tur: 'sec', cumle: o[0] + ' I’m sorry ___.', secenek: [o[1], [o[2], o[3]], [o[1].replace(/^(to|for) /, ''), '{sorry} arkasında {to} ya da {for} gerekir: {' + o[1] + '}.']], tr: o[4], neden: 'Duyulan haber ve o anki rahatsızlık {to}, yapılmış iş {for} + {-ing} ister.' };
      }
    ]
  });
})();
