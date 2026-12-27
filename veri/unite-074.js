/* Ünite 74: the 2 (go to school / go to the school; hospital, prison, church; bed, work, home) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, isim, the var mı, devam, TR, neden] */
  var YER = {
    gunluk: [['My little sister starts ', 'school', 0, ' in September', 'Küçük kardeşim eylülde okula başlıyor.', 'Öğrenci olarak gidiyor'], ['We left our car behind ', 'school', 1, ' and walked to the beach', 'Arabamızı okulun arkasına bırakıp sahile yürüdük.', 'Bir bina, park yeri olarak'], ['He broke his leg, so he’s in ', 'hospital', 0, '', 'Bacağını kırdı, bu yüzden hastanede yatıyor.', 'Hasta olarak orada'], ['We took some flowers to ', 'hospital', 1, ' for Ece', 'Ece için hastaneye çiçek götürdük.', 'Ziyaretçi olarak gittik'], ['The thief was sent to ', 'prison', 0, ' for a year', 'Hırsız bir yıl hapse girdi.', 'Mahkûm olarak orada'], ['My grandfather painted the walls of ', 'prison', 1, ' last summer', 'Dedem geçen yaz hapishanenin duvarlarını boyadı.', 'Bina olarak, iş için']],
    kariyer: [['After ', 'school', 0, ', I want to be a pilot', 'Okulu bitirince pilot olmak istiyorum.', 'Öğrencilik dönemi olarak'], ['The plumber’s at ', 'school', 1, '. The kitchen’s full of water', 'Tesisatçı okulda. Mutfak su içinde.', 'Çalışmaya gelmiş biri için bina'], ['Not everybody wants to go to ', 'university', 0, '', 'Herkes üniversiteye gitmek istemez.', 'Öğrenci olarak'], ['There’s a good cafe opposite ', 'university', 1, '', 'Üniversitenin karşısında iyi bir kafe var.', 'Bina olarak'], ['He can’t come to work. He’s in ', 'hospital', 0, '', 'İşe gelemez. Hastanede yatıyor.', 'Hasta olarak orada'], ['We’re building a new roof for ', 'hospital', 1, '', 'Hastaneye yeni bir çatı yapıyoruz.', 'Bina olarak']]
  };
  /* [cümle başı, doğru, sapma1, neden, sapma2, neden, devam, TR] */
  var KALIP = [
    ['I’m tired. I’m going ', 'to bed', 'to the bed', '{the bed} eşyanın kendisi. Uyumaya giderken {to bed}.', 'bed', 'Araya {to} girer: {to bed}.', '.', 'Yoruldum. Yatmaya gidiyorum.'],
    ['What time did you get ', 'home', 'to home', '{home} yanında {to} istemez: {get home}.', 'to the home', '{to} de {the} de fazla: {get home}.', ' last night?', 'Dün gece eve kaçta vardın?'],
    ['She goes ', 'to work', 'to the work', 'İşe gitmek kalıbı yalın: {go to work}.', 'work', 'Araya {to} girer: {to work}.', ' by boat.', 'İşe tekneyle gider.'],
    ['Is your father ', 'at work', 'at the work', '“İşte” kalıbı yalın: {at work}.', 'on work', 'Kalıbın edatı {at}: {at work}.', ' today?', 'Baban bugün işte mi?'],
    ['It’s noon and Kerem’s still ', 'in bed', 'in the bed', 'Uyurken, yatarken kalıp yalın: {in bed}.', 'at bed', 'Kalıbın edatı {in}: {in bed}.', '.', 'Öğlen oldu, Kerem hâlâ yatakta.'],
    ['Let’s stay ', 'at home', 'at the home', '“Evde” kalıbı yalın: {at home}.', 'to home', 'Hareket yok, {at}: {at home}.', ' tonight.', 'Bu gece evde kalalım.']
  ];
  /* [cümle başı, doğru, sapma [], devam, TR] yazarak */
  var YAZ = [['He was so tired that he went ', 'bed', 'to bed', ' at seven.', 'O kadar yorgundu ki yedide yattı.'], ['My aunt drives ', 'work', 'to work', ' in an old truck.', 'Teyzem işe eski bir kamyonla gider.'], ['The children walk ', 'school', 'to school', ' every morning.', 'Çocuklar her sabah okula yürür.'], ['Two of the robbers went ', 'prison', 'to prison', ' for ten years.', 'Soygunculardan ikisi on yıl hapse girdi.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 74,
    slogan: 'Okula mı gidiyorsun, okulun önüne mi?',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı bina, iki ziyaretçi. Biri oraya **asıl işi için** gidiyor, öteki başka bir iş için. Kişiyi değiştir, küçük kelimenin gelip gidişini izle.',
      gruplar: [['Yer', ['okul', 'hastane', 'hapishane', 'yatak']], ['Kim, niye?', ['asıl işi için', 'başka iş için']]],
      kur: function (s) {
        return [
          [{ parca: ['Mina’s at ', ['school', 'p-s'], '.'], tr: 'Mina okulda. (Öğrenci, dersi var.)' }, { parca: ['The plumber’s at ', ['the school', 'p-ing'], '.'], tr: 'Tesisatçı okulda. (Boru tamir ediyor.)' }],
          [{ parca: ['Ali’s in ', ['hospital', 'p-s'], '.'], tr: 'Ali hastanede. (Yatıyor, hasta.)' }, { parca: ['Ece’s at ', ['the hospital', 'p-ing'], '.'], tr: 'Ece hastanede. (Ali’ye çorba götürdü.)' }],
          [{ parca: ['The thief’s in ', ['prison', 'p-s'], '.'], tr: 'Hırsız hapiste. (Mahkûm.)' }, { parca: ['His mother’s gone to ', ['the prison', 'p-ing'], '.'], tr: 'Annesi hapishaneye gitti. (Ziyarete.)' }],
          [{ parca: ['Kerem’s in ', ['bed', 'p-s'], '.'], tr: 'Kerem yatakta. (Uyuyor.)' }, { parca: ['The dog’s sitting on ', ['the bed', 'p-ing'], '.'], tr: 'Köpek yatağın üstünde oturuyor. (Eşya.)' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Asıl işi içinse **yalın**: öğrenci {at school}, hasta {in hospital}, mahkûm {in prison}, uyuyan {in bed}. Başka iş içinse bir **bina ya da eşya**: {the school, the hospital, the prison, the bed}.'
    },
    ogren: {
      sezdir: 'Telefon çalıyor: {Kerem’s in prison!} Kalbin duruyor. Sonra gerisi geliyor: {Sorry, at THE prison. He’s painting the kitchen.} Bir {the} kadar yakınmışsın felakete. Türkçede “hapishanede” ikisine de yeter, İngilizcede {the} kimin mahkûm, kimin boyacı olduğunu söyler.',
      mantik: [
        '{school, university, hospital, prison, church}: oraya asıl işi için giden kişi için yalın kullanılır. Öğrenci {goes to school}, hasta {is in hospital}, mahkûm {is in prison}. Binadan söz ediyorsan ya da başka iş için gidildiyse {the}: {There’s a bus stop outside the school.}',
        '{bed, work, home} da kalıpta yalın: {go to bed, be in bed; go to work, be at work; go home, be at home}. {home} yanında {to} bile yok: {go home, get home, come home}. {cinema, bank, station} ise bu gruba girmez, hep {the} ile: {go to the bank}. Amerikalılar hasta için de {in the hospital} der.'
      ],
      kurulum: [
        ['Öğrenci', 'She’s at school.', 'at school / go to school'],
        ['Bina', 'The bus stops near the school.', 'the + isim'],
        ['Hasta', 'He’s been in hospital for a week.', 'in hospital'],
        ['Yatak ve iş', 'I went to bed late. / He’s at work.', 'to bed / at work'],
        ['Ev', 'Let’s go home.', 'home, to yok']
      ],
      kullanim: [
        { ad: 'Okul, üniversite', ac: 'Öğrenci olarak gidiyorsan yalın. Binadan söz ediyorsan {the}.', gunluk: [['What did you learn at school today?', 'Bugün okulda ne öğrendin?'], ['The school has a new roof.', 'Okulun yeni bir çatısı var.']], kariyer: [['She’s studying law at university.', 'Üniversitede hukuk okuyor.']] },
        { ad: 'Hastane', ac: 'Yatan hasta için yalın.', gunluk: [['My uncle’s still in hospital.', 'Amcam hâlâ hastanede yatıyor.']], kariyer: [['The hospital needs more nurses.', 'Hastaneye daha çok hemşire lazım.']] },
        { ad: 'Hapishane', ac: 'Ceza çeken için yalın. Orada çalışan ya da ziyaret eden için {the}.', gunluk: [['He went to prison for five years.', 'Beş yıl hapis yattı.']], kariyer: [['She teaches music at the prison.', 'Hapishanede müzik dersi veriyor.']] },
        { ad: 'bed ve work', ac: 'Uyumak ve çalışmak için yalın.', gunluk: [['It’s time to go to bed.', 'Yatma vakti.'], ['Don’t jump on the bed!', 'Yatağın üstünde zıplama!']], kariyer: [['I start work at nine.', 'İşe dokuzda başlarım.']] },
        { ad: 'home', ac: 'Hareketle gelince {to} yok.', gunluk: [['I walked home in the rain.', 'Yağmurda eve yürüdüm.']], kariyer: [['Do you work at home on Fridays?', 'Cumaları evde mi çalışıyorsun?']] }
      ],
      yazim: [
        ['go home', '“Eve git”: {to} yok. Ama birinin evine: go to Ali’s house.'],
        ['in hospital', 'İngilterede yalın, Amerikada in the hospital.']
      ],
      tuzaklar: [
        { yanlis: 'I go to the bed at eleven.', dogru: 'I go to bed at eleven.', neden: '“Yatağa giderim” sanki eşyaya yürümek. Uyumak için kalıp yalın: {go to bed}.' },
        { yanlis: 'I’m going to home.', dogru: 'I’m going home.', neden: '“Eve”deki {-e} seni {to} yazmaya iter. {home} yön bilgisini kendi taşır.' },
        { yanlis: 'My son goes to the school by bus.', dogru: 'My son goes to school by bus.', neden: 'Oğlun öğrenci, asıl işi için gidiyor. {the} onu ziyaretçi yapar.' },
        { yanlis: 'She’s at the work now.', dogru: 'She’s at work now.', neden: '“İşte” için kalıp {at work}. {the} girmez.' },
        { yanlis: 'I need to go to bank.', dogru: 'I need to go to the bank.', neden: '{bank} bu gruba girmez. {school} yalın diye bankayı da yalın bırakma.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'My brother’s in hospital.', durum: 'Telefonda Sam’in sesi kısık. Ne oldu?', secenekTr: true,
        secenek: ['Kardeşi hastanede yatıyor.', ['Kardeşi hastanede çalışıyor.', 'Çalışsaydı {at the hospital} ya da {works in a hospital} derdi. Yalın {in hospital}: hasta.'], ['Kardeşi hastaneden çıktı.', '{in} içeride olduğunu söylüyor.']],
        tr: 'Kardeşim hastanede yatıyor.', neden: 'Yalın {in hospital}: asıl işi için, yani hasta olarak orada.', ipucu: ['{hospital} önünde {the} duydun mu?', 'Hastaneye asıl işi için giden kişi kimdir?'] },
      { id: 'n2', tur: 'sec', durum: 'Gece yarısını geçti. Film bitti, gözlerin kapanıyor.', cumle: 'Good night! I’m going ___.',
        secenek: ['to bed', ['to the bed', '{the bed} eşyanın kendisi. Uyumak için {to bed}.'], ['bed', 'Araya {to} girer: {to bed}.']],
        tr: 'İyi geceler! Ben yatıyorum.', neden: 'Uyumaya gitmek hazır bir kalıptır ve yalın gelir: {go to bed}.', ipucu: ['Eşyaya mı gidiyorsun, uyumaya mı?', 'Uyumaya gitmek üç kelimelik bir kalıp: {go to ...}'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'home', fiil: 'go / ?', durum: 'Parti sıkıcı, pasta bitti. Ablana fısıldıyorsun.', cumle: 'This is boring. Let’s ___.', cevap: ['go home'],
        tani: { 'go to home': '{home} yanında {to} istemez: {go home}.', 'go to the home': '{to} de {the} de fazla: {go home}.', 'going home': '{Let’s} yalın fiil ister: {go home}.', home: 'Fiil eksik: {go home}.', 'to go home': '{Let’s} arkasında {to} olmaz: {go home}.' },
        tr: 'Burası sıkıcı. Eve gidelim.', neden: '{home} yönü kendi içinde taşır, {to} istemez.', ipucu: ['“Eve”deki {-e} için {to} gerekir mi?', '“Git” fiili, hemen arkasından ev.'] },
      { id: 'n4', tur: 'diz', durum: 'Kuzenin altı yaşında, sırtında kocaman bir çanta.', tr: 'Bugün okula başlıyor.', parca: ['She’s', 'starting', 'school', 'today.'], sahte: ['the school', 'to school'],
        neden: 'Öğrenci olarak başlıyor: {start school}, yalın.', ipucu: ['Kuzenin öğrenci mi, ziyaretçi mi?', '{start} yanında {to} istemiyor.'] },
      { id: 'n5', tur: 'sec', durum: 'Buluşma yeri ayarlıyorsunuz. İkiniz de artık öğrenci değilsiniz.', cumle: 'Let’s meet at the bus stop outside ___.',
        secenek: ['the school', ['school', 'Bir binadan söz ediyorsun, dersten değil: {the school}.'], ['to school', '{outside} arkasına {to} almaz: {outside the school}.']],
        tr: 'Okulun önündeki durakta buluşalım.', neden: 'Durağın yerini tarif ediyorsun. Okul burada yalnızca bir bina: {the school}.', ipucu: ['Oraya derse mi gidiyorsunuz, buluşmaya mı?', 'Burada okul yalnızca bir bina.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'work', fiil: '? / work', durum: 'Kapıyı bir çocuk açtı. Annesini soruyorsun, kadın hafta içi her gün fabrikada.', cumle: 'My mum isn’t here. She’s ___.', cevap: ['at work', 'still at work'],
        tani: { 'at the work': 'Kalıp yalın: {at work}.', 'in work': 'Kalıbın edatı {at}: {at work}.', working: 'Olur ama kök {work} isim olarak isteniyor: {at work}.', 'on work': 'Kalıbın edatı {at}: {at work}.', work: 'Edat eksik: {at work}.', 'at her work': 'Kalıp yalın: {at work}.' },
        tr: 'Annem burada değil. İşte.', neden: 'Kadın bir binada değil, işinin başında. {work} bu anlamda {the} almaz: {at work}.', ipucu: ['{at home} derken hangi edatı kullanıyorsun?', '“İşte” iki kelime: edat ve yalın isim.'] },
      { id: 'n7', tur: 'sec', durum: 'Kerem’in elinde fırça, tulumu boya içinde. Dün cezaevinin yemekhanesindeydi.', cumle: 'I spent yesterday at ___. The kitchen’s yellow now!',
        secenek: ['the prison', ['prison', 'Yalın {prison} mahkûm demek! Kerem boyacı: {the prison}.'], ['to prison', '{at} zaten var, {to} gelmez: {the prison}.']],
        tr: 'Dünü hapishanede geçirdim. Mutfak artık sarı!', neden: 'Kerem oraya boya için gitti. Başka iş için gidilen yer bina sayılır: {the prison}.', ipucu: ['Kerem mahkûm mu, boyacı mı?', 'Yalın olsaydı annesi ağlardı.'] },
      { id: 'n8', tur: 'diz', durum: 'Pazar öğlen. Mina’nın telefonu hâlâ kapalı.', tr: 'Sanırım hâlâ yatakta.', parca: ['I think', 'she’s', 'still', 'in bed.'], sahte: ['at bed.', 'in the bed.'],
        neden: 'Uyuyan için kalıp yalın: {in bed}.', ipucu: ['Yatan kişi için kalıbın edatı {in} mi, {at} mı?', 'Eşya mı önemli, uyku mu?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'university', fiil: 'to / ?', durum: 'Aile yemeği. Nora, liseyi bu yıl bitiren Deniz’in planını soruyor.', diyalog: [['Nora', 'What’s Deniz going to do next year?'], ['Sen', 'She wants to go ___. She loves chemistry.']], cevap: ['to university'],
        tani: { 'to the university': 'Oraya öğrenci olarak gidecek: yalın {to university}.', 'to an university': 'Öğrenci için yalın: {to university}. ({university} zaten “yu” diye başlar.)', 'to a university': 'Belli bir tanesini anlatmıyor, okumayı anlatıyor: {to university}.', university: 'Edat eksik: {to university}.', 'at university': '{go} yön ister: {to university}.' },
        tr: 'Üniversiteye gitmek istiyor. Kimyaya bayılıyor.', neden: 'Öğrenci olarak gidecek: {go to university}.', ipucu: ['Deniz oraya okumaya mı gidecek, gezmeye mi?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu aynı gün eve geç dönmüş.', diyalog: [['Ece', 'My husband’s in prison.'], ['Mina', 'My husband’s at the prison.']],
        secenek: ['Ece’nin eşi mahkûm, Mina’nınki bir iş için orada.', ['Mina’nın eşi mahkûm, Ece’ninki bir iş için orada.', '{the prison} bina. Onu söyleyen Mina.'], ['İkisinin eşi de gardiyan.', '{in prison} yalınsa kişi mahkûm. Bu Ece’nin eşi.']],
        tr: 'Ece: Kocam hapiste. Mina: Kocam hapishanede (bir iş için).', neden: 'Yalın: asıl işi için. {the}: bina.', ipucu: ['{the} hangi cümlede? O kişi niye orada?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'home', fiil: 'get / ?', durum: 'Ertesi sabah. Kerem’in gözleri mor, kahve ikinci fincan.', diyalog: [['Sam', 'You look awful.'], ['Kerem', 'I ___ at four this morning.']], cevap: ['got home', 'only got home'],
        tani: { 'got to home': '{home} yanında {to} istemez: {got home}.', 'get home': 'Bu sabah oldu: {got home}.', 'got the home': '{the} gelmez: {got home}.', 'got at home': 'Varmak hareket, {at} gelmez: {got home}.' },
        tr: 'Eve sabahın dördünde vardım.', neden: '{get home} “eve varmak”: araya hiçbir şey girmez.', ipucu: ['“Eve varmak”: iki kelime. Zaman geçmiş.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora bütün aileni arıyor ama evde yalnızca sen varsın. Herkes nerede, niye orada? Bazıları asıl işi için, bazıları bambaşka bir iş için.', diyalog: [['Nora', 'Where is everybody?'], ['Sen', '...']],
        olcut: ['En az üç yalın kalıp: {at school, at work, in bed, in hospital}.', 'En az bir {the} + bina.', '{home} yanında {to} yok.'], ornek: 'My brother’s at school, but he’ll be home at four. Mum’s at work. My uncle’s at the school, too. He’s repairing the door that my brother broke. Grandpa’s in bed because he danced all night. My aunt’s gone to the hospital with soup for a friend. And the dog’s on my bed!' },
      { id: 'o5', tur: 'sec', durum: 'Bir polisiye izliyorsunuz. Ece mısır almaya gitmişti, döndü.', diyalog: [['Ece', 'What did I miss?'], ['Ali', 'The baker did it! He’s going ___ for life.']],
        secenek: ['to prison', ['to the prison', 'Ceza alan için yalın: {to prison}.'], ['prison', 'Araya {to} girer: {to prison}.']],
        tr: 'Fırıncı yapmış! Ömür boyu hapse giriyor.', neden: 'Ceza çekmeye gidiyor, yani asıl işi için: {go to prison}, yalın.', ipucu: ['Fırıncı oraya ziyarete mi gidiyor, ceza çekmeye mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'bed', fiil: 'go / ?', durum: 'Doktor uykusuzluğunu soruyor. Dün gece saat üçü göstermiş.', diyalog: [['Doktor', 'What happened last night?'], ['Sen', 'I ___ at eleven, but I didn’t sleep until three.']], cevap: ['went to bed'],
        tani: { 'went to the bed': 'Uyumak için yalın: {went to bed}.', 'went bed': 'Araya {to} girer: {went to bed}.', 'go to bed': 'Dün gece oldu: {went to bed}.', 'was in bed': 'Kök {go} isteniyor: {went to bed}.' },
        tr: 'On birde yattım ama üçe kadar uyuyamadım.', neden: '{go to bed} yatmak, {fall asleep} uyuyakalmak.', ipucu: ['{go} geçmişte ne olur? Sonra {to ...}'] },
      { id: 'o7', tur: 'diz', durum: 'Sam yeni taşındığı mahalleyi anlatıyor.', tr: 'Hastanenin karşısında bir fırın var.', parca: ['There’s', 'a bakery', 'opposite', 'the hospital.'], sahte: ['hospital.', 'to the'],
        neden: 'Burada hastane bir bina: {the hospital}.', ipucu: ['Hastadan mı söz ediyor, adresten mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir yanlış anlama öyküsü yaz: biri {the} kelimesini unutuyor ({in prison, in hospital}), bütün aile ayağa kalkıyor. Sonra gerçek ortaya çıkıyor.',
        olcut: ['Bir yalın kalıp ve onun {the} ile olan karşılığı.', '{home, bed, work} içinden en az ikisi.', 'Sonunda gerçek açıklandı.'], ornek: 'My cousin sent us a message: “I’m in hospital.” Mum dropped the soup. Dad came home from work in his slippers. We all ran to the hospital with flowers. The nurse looked at her list, but there was no Ali. Then we saw him outside with a big sandwich. He was delivering pizzas to the hospital! “I forgot two words,” he said. Grandma went to bed for two days, and she still doesn’t read his messages.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yeni ev arkadaşına kendi gününü anlat: kaçta kalkar, işe ya da okula nasıl gider, eve ne zaman döner, kaçta yatarsın?', kariyer: 'Yeni iş arkadaşına iş gününü anlat: kaçta kalkar, işe nasıl gider, eve ne zaman döner, evde çalışır mısın?',
        olcut: ['{go to work / school}, {go home}, {go to bed} üçü de var.', 'Yakındaki bir bina {the} ile.', '{home} yanında {to} yok.'], ornek: 'I get up at six and walk to work. I’m usually at work before eight. There’s a little cafe next to the school, so I have breakfast there. I get home at about five. I don’t like working at home because the cat sits on my papers. I go to bed at eleven, but I read in bed until midnight.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir köpek bir gün boyunca insanların gittiği her yere gidiyor: okula, işe, hastaneye. Orada ne işi var? Akşam nerede uyuyor?',
        olcut: ['İnsanlar yalın kalıplarla: {at school, at work}.', 'Köpek {the} ile: {the school, the hospital}.', 'Son cümlede {bed} ya da {home}.'], ornek: 'On Monday Biscuit followed the children to the school. They were at school to learn, but he was there for the sandwiches. At noon he visited the hospital and made three people smile. One of them had been in hospital for a month. In the afternoon he sat outside the prison and sang. Then he walked home. Everybody was in bed, so he slept on the bed, on my feet.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda {coming home}, filmlerde {go to bed!}, haberlerde {sent to prison} duyarsın. Üç örnek bul ya da hatırla. {the} var mı, neden yok?',
        olcut: ['Gerçek örnekler yakaladım.', 'Yalın olmasının nedenini söyledim.', 'Bir de {the} ile olan örnek ekledim.'], ornek: 'In the news I read: He was sent to prison for two years. He’s a prisoner, so there’s no “the”. In a film a mother shouts: Go to bed! She means sleep. On a map it says: Turn left at the school. That’s only a building. My sentence: I’m at work, but my head’s in bed.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The firefighters ran into ___ and saved the cat.', secenek: ['the school', ['school', 'İtfaiyeciler öğrenci değil: {the school}.'], ['to school', '{into} yanında {to} almaz: {into the school}.']], tr: 'İtfaiyeciler okula koştu ve kediyi kurtardı.', neden: 'Başka iş için girilen bina: {the school}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'home', fiil: 'at / ?', cumle: 'Is there anybody ___? I’ve been knocking for ten minutes.', cevap: ['at home', 'home'], tani: { 'at the home': 'Kalıp yalın: {at home}.', 'in home': 'Kalıbın edatı {at}: {at home}.', 'to home': 'Hareket yok: {at home}.' }, tr: 'Evde kimse var mı? On dakikadır kapıyı çalıyorum.', neden: 'Hareket yok, biri orada mı diye soruyorsun: {at home}. Hareket olsaydı {go home}.' },
      { id: 'h3', tur: 'sec', cumle: 'I hurt my foot on the way ___.', secenek: ['to work', ['to the work', 'İşe gitmek kalıbı yalın: {to work}.'], ['at work', 'Yolda, yani hareket var: {to work}.']], tr: 'İşe giderken ayağımı incittim.', neden: 'İşe giden yol {on the way to work}. Eve giden yolda {to} düşer: {on the way home}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'cinema', fiil: 'to / cinema', cumle: 'Shall we go ___ tonight? There’s a new comedy.', cevap: ['to the cinema'], tani: { 'to cinema': '{cinema} bu gruba girmez, {the} ister: {to the cinema}.', cinema: '{to the cinema}: iki kelime eksik.', 'to a cinema': 'Alışılmış söyleyiş {to the cinema}.' }, tr: 'Bu akşam sinemaya gidelim mi? Yeni bir komedi var.', neden: '{school, bed, work} yalın ama {the cinema, the bank, the station}.' },
      { id: 'h5', tur: 'sec', cumle: 'My phone was under ___ all the time!', secenek: ['the bed', ['bed', 'Uyumak değil, bir eşya: {the bed}.'], ['to bed', 'Hareket yok, eşya var: {the bed}.']], tr: 'Telefonum bunca zaman yatağın altındaymış!', neden: 'Uykudan değil mobilyadan söz ediyorsun. Eşya olarak yatak {the} alır.' },
      { id: 'h6', tur: 'diz', tr: 'Dayım on altı yaşında okulu bıraktı.', parca: ['My uncle', 'left', 'school', 'at sixteen.'], sahte: ['from', 'to'], neden: 'Binadan çıkmak değil, öğrenciliği bırakmak: {leave school}, yalın.' }
    ],

    uret: [
      function () {
        var o = al(YER), d = (o[2] ? 'the ' : '') + o[1], y = (o[2] ? '' : 'the ') + o[1];
        return { tur: 'sec', cumle: o[0] + '___' + o[3] + '.', secenek: [d, [y, o[5] + ': {' + d + '}.'], ['an ' + o[1], '{an} buraya hiç uymaz: {' + d + '}.']], tr: o[4], neden: o[5] + ': {' + d + '}.' };
      },
      function () {
        var o = R.sec(KALIP);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{bed, work, home} kalıpta {the} almaz.' };
      },
      function () {
        var o = R.sec(YAZ), t = {};
        t['to the ' + o[1]] = 'Asıl işi için gidiyor, yalın kalır: {' + o[2] + '}.';
        t[o[1]] = 'Araya {to} girer: {' + o[2] + '}.';
        t['at ' + o[1]] = 'Hareket var, {at} değil: {' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: '? / ' + o[1], tani: t, cumle: o[0] + '___' + o[3], cevap: [o[2]], tr: o[4], neden: 'Asıl işi için gidilen yer {the} almaz.' };
      }
    ]
  });
})();
