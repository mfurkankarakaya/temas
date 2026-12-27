/* Ünite 125: in, at, on: yer 3 (at school, in hospital, at a party, on the bus, in the car) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] etkinlik, kurum, araç */
  var G1 = {
    gunluk: [['We were ___ a football match last night.', 'at', 'on', 'Maç bir olay: {at}.', 'to', '{to} gidiş söyler. Oradaydınız: {at}.', 'Dün gece maçtaydık.'], ['I read the whole book ___ the train.', 'on', 'at', 'Tren bir araç: {on the train}.', 'to', '{to} gidiş söyler: {on the train}.', 'Bütün kitabı trende okudum.'], ['The baby only sleeps ___ the car.', 'in', 'at', 'Araba küçük bir araç: {in the car}.', 'to', '{to} gidiş söyler: {in the car}.', 'Bebek yalnızca arabada uyuyor.'], ['Nobody’s ___ home. Try again later.', 'at', 'on', 'Kalıp: {at home}.', 'in', 'Kalıp: {at home}.', 'Evde kimse yok. Sonra tekrar dene.']],
    kariyer: [['She isn’t ___ work today. It’s her day off.', 'at', 'on', 'Kalıp: {at work}.', 'to', '{to} gidiş söyler: {go to work}. Orada: {at work}.', 'Bugün işte değil. İzinli.'], ['They signed the contract ___ a taxi.', 'in', 'at', 'Küçük araç: {in a taxi}.', 'to', '{to} gidiş söyler: {in a taxi}.', 'Sözleşmeyi bir takside imzaladılar.'], ['Is there wifi ___ the plane?', 'on', 'at', 'Uçak bir araç: {on the plane}.', 'to', '{to} gidiş söyler: {on the plane}.', 'Uçakta kablosuz internet var mı?'], ['I met my boss ___ a conference.', 'at', 'on', 'Konferans bir olay: {at}.', 'to', '{to} gidiş söyler. Orada tanıştınız: {at}.', 'Patronumla bir konferansta tanıştım.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] kalıbı yaz */
  var G2 = [['The children are ___ until three.', '? / school', ['at school'], 'in school', 'Kurum: {at school}. {in school} ABD’de duyulur.', 'Çocuklar üçe kadar okulda.'], ['I was bored ___ yesterday.', 'a / wedding', ['at a wedding'], 'in a wedding', 'Olay: {at a wedding}.', 'Dün bir düğünde sıkıldım.'], ['We had breakfast ___.', 'my / brother’s', ['at my brother’s'], 'in my brother’s', 'Birinin evi: {at ...’s}.', 'Kahvaltıyı kardeşimlerde yaptık.'], ['He’s fallen asleep ___!', 'the / bus', ['on the bus'], 'in the bus', 'Yürünen araç: {on the bus}.', 'Otobüste uyuyakalmış!'], ['She sang all the way ___.', 'the / car', ['in the car'], 'on the car', 'Küçük araç: {in the car}.', 'Arabada bütün yol şarkı söyledi.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] bina mı, iş mi? */
  var G3 = [['There’s a cat ___ the building. I can hear it.', 'in', 'to', '{to} gidiş söyler. İçeride: {in}.', 'on', 'Çatıda değil, içeride: {in}.', 'Binanın içinde bir kedi var. Duyuyorum.'], ['He broke his leg, so he was ___ hospital for a week.', 'in', 'on', 'Yatan hasta: {in hospital}.', 'to', '{to} gidiş söyler. Yatıyordu: {in hospital}.', 'Bacağını kırdı, bir hafta hastanede yattı.'], ['Were you ___ Lisa’s party on Friday?', 'at', 'on', 'Parti bir olay: {at}.', 'to', '{to} gidiş söyler: {go to}. Orada olmak: {at}.', 'Cuma günü Lisa’nın partisinde miydin?'], ['I left my umbrella ___ the bus again!', 'on', 'at', 'Yürünen araç: {on the bus}.', 'to', '{to} gidiş söyler: {on the bus}.', 'Şemsiyemi yine otobüste unuttum!']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 125,
    slogan: 'Okulda, konserde, otobüste',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı kapıdan girdin. **Binayı** mı anlatıyorsun, orada **ne yaptığını** mı? Bir de yolculuk var: içinde yürüyebildiğin araca başka, eğilip bindiğine başka edat.',
      gruplar: [['Ne anlatıyorsun?', ['bina', 'olay, iş']], ['Nerede?', ['sinema', 'okul', 'hastane']]],
      kur: function (s) {
        return [
          [{ parca: ['It’s cold ', ['in', 'p-s'], ' ', ['the cinema', 'p-ing'], '. They’ve turned off the heating.'], tr: 'Sinema soğuk. Kaloriferi kapatmışlar. (salonun içi)' }, { parca: ['There are ninety rooms ', ['in', 'p-s'], ' ', ['the school', 'p-ing'], '.'], tr: 'Okulda doksan oda var. (bina)' }, { parca: ['I got lost ', ['in', 'p-s'], ' ', ['the hospital', 'p-ing'], '.'], tr: 'Hastanenin içinde kayboldum. (bina)' }],
          [{ parca: ['We were ', ['at', 'p-s'], ' ', ['the cinema', 'p-ing'], ' last night.'], tr: 'Dün gece sinemadaydık. (film izledik)' }, { parca: ['The children are ', ['at', 'p-s'], ' ', ['school', 'p-ing'], '.'], tr: 'Çocuklar okulda. (ders var)' }, { parca: ['My uncle’s ', ['in', 'p-s'], ' ', ['hospital', 'p-ing'], '.'], tr: 'Amcam hastanede. (yatıyor, hasta)' }]
        ][s[0]][s[1]];
      },
      sonuc: '{at}: orada yapılan işe, etkinliğe bakar ({at the cinema, at school, at a party}). {in}: binanın içine. Üç kalıp ayrı durur: {in hospital}, {in prison}, {at home}. Araçta: {on the bus / train / plane}, {in the car / taxi}.'
    },
    ogren: {
      sezdir: 'Annen arıyor: “Neredesin?” Duvarların rengini sormuyor, ne yaptığını soruyor. {I’m at work}, {I’m at a party}, {I’m on the bus}. Üçü de bir hayat parçası. {in the office} dersen annen duvarları görür, {at work} dersen seni çalışırken.',
      mantik: [
        'Ayırt eden soru: **Duvarları mı anlatıyorsun, orada yaptığın işi mi?** İşse {at}: {at the cinema} film izliyorsun. Binanın içiyse {in}: {in the cinema} yağmurdan kaçmış da olabilirsin. Taşıtta soru değişir: İçinde ayakta yürüyebiliyorsan {on}.',
        '{at} + etkinlik ve kurum: {at a party, at a concert, at a meeting, at school, at university, at work, at home, at the station}. {in} + bina: {in the building, in the kitchen}. {the} olmadan kalıplar: {at school, at work, at home, in bed, in hospital, in prison}.',
        'Araçlar: içinde ayakta yürünenler {on}: {on the bus, on the train, on a plane, on a ship}. Oturup kapandıkların {in}: {in the car, in a taxi}. Üstüne binilenler {on}: {on a bike, on a horse}. Şehirler {in}, durak olarak {at}: {We stopped at Bolu for lunch.}'
      ],
      kurulum: [
        ['Etkinlik', 'at a concert, at a match', 'at + olay'],
        ['Kurum', 'at school, at work', 'at, the yok'],
        ['Bina', 'in the building', 'in + bina'],
        ['Toplu araç', 'on the bus, on the train', 'on + araç'],
        ['Küçük araç', 'in the car, in a taxi', 'in + araç']
      ],
      kullanim: [
        { ad: 'Ne yapıyorsun?', ac: 'Konser, maç, parti, toplantı: hepsi bir olay.', gunluk: [['I met her at a party.', 'Onunla bir partide tanıştım.']], kariyer: [['He’s at a meeting until four.', 'Dörde kadar toplantıda.']] },
        { ad: 'Kurumlar', ac: 'Okul, iş, ev, üniversite: {at}, çoğu {the} olmadan.', gunluk: [['My brother’s at university.', 'Kardeşim üniversitede.']], kariyer: [['I left my glasses at work.', 'Gözlüğümü iş yerinde unuttum.']] },
        { ad: 'Binanın içi', ac: 'Koridor, oda, ısı: duvarların içinde ne var?', gunluk: [['It’s always warm in the library.', 'Kütüphanenin içi hep sıcaktır.']], kariyer: [['There are three lifts in this building.', 'Bu binada üç asansör var.']] },
        { ad: 'Araçta', ac: 'İçinde yürüyorsan {on}, oturuyorsan {in}.', gunluk: [['I’m on the train. I can’t hear you!', 'Trendeyim. Seni duyamıyorum!']], kariyer: [['We talked about it in the taxi.', 'Bunu takside konuştuk.']] },
        { ad: 'Birinin evinde', ac: '{at} + kişi + {’s}: birinin evi, birinin iş yeri.', gunluk: [['We had dinner at Ece’s.', 'Ece’lerde yemek yedik.']], kariyer: [['I was at the dentist’s all morning.', 'Bütün sabah dişçideydim.']] }
      ],
      yazim: [
        ['at home / home', 'Dururken at home. Giderken yalnızca home: go home, come home.'],
        ['at the doctor’s', 'Doktorun yeri. Sondaki ’s “-in yeri” demek: at my aunt’s.']
      ],
      tuzaklar: [
        { yanlis: 'I’m in the bus. I’ll call you back.', dogru: 'I’m on the bus. I’ll call you back.', neden: 'Otobüste ayakta yürürsün: {on the bus}. Tren, uçak, gemi de öyle.' },
        { yanlis: 'We went there on the car.', dogru: 'We went there in the car.', neden: '{on the car} çatıda oturmak olurdu! Eğilip bindiğin küçük araç {in}.' },
        { yanlis: 'I met Sam in a party.', dogru: 'I met Sam at a party.', neden: 'Parti bir kutu değil, bir olay: {at a party, at a wedding, at a match}.' },
        { yanlis: 'My daughter’s in the home today.', dogru: 'My daughter’s at home today.', neden: 'Kalıp {at home}, {the} yok. {in the house} ise duvarların içi.' },
        { yanlis: 'She’s at the hospital with a broken leg. She’s been there for a week.', dogru: 'She’s in hospital with a broken leg. She’s been there for a week.', neden: 'Yatan hasta için {in hospital}. Ziyaretçi ya da çalışan {at the hospital} olabilir.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Telefon çekmiyor. Ali’nin sesi gidip geliyor. Ne dedi?', dinle: 'I can’t talk now, I’m on the train!',
        secenek: ['Trendeyim, şu an konuşamam.', ['Treni kaçırdım, konuşamam.', 'Kaçırmak {miss} olurdu. {on the train}: trenin içinde, yolda.'], ['Trenin çatısındayım, konuşamam.', 'Çatı {on top of the train} olurdu. {on the train} trende yolculuk.']],
        tr: 'Şu an konuşamam, trendeyim!', neden: '{on the train}: içinde yürünen araç.', ipucu: ['Türkçedeki “trende”.', '{on} burada “üstünde” demek değil.'] },
      { id: 'n2', tur: 'sec', durum: 'Pazartesi sabahı. Kapıcı çantanı ve ayakkabını süzüyor.', cumle: 'Is Kerem ___ school today?',
        secenek: ['at', ['on', 'Okul bir araç ya da yüzey değil: {at school}.'], ['to', '{to} gidiş söyler: {go to school}. Orada olmak: {at school}.']],
        tr: 'Kerem bugün okulda mı?', neden: 'Orada ders görüyor: {at school}, {the} yok. {at the school} binayı da düşündürür.', ipucu: ['Bir yere gidiyor mu, orada mı duruyor?', 'Kurumlar: okul, iş, üniversite.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'wedding', fiil: 'a / wedding', durum: 'Nora ile nasıl tanıştığınızı soruyorlar. İkiniz de gülüyorsunuz.', cumle: 'We met ___ in 2016.', cevap: ['at a wedding'],
        tani: { 'in a wedding': 'Düğün bir olay: {at a wedding}.', 'on a wedding': 'Düğün bir olay: {at a wedding}.', 'at wedding': '{a} gerekir: {at a wedding}.' },
        tr: '2016’da bir düğünde tanıştık.', neden: 'Olay ve etkinlik: {at}. {at a party, at a match} de öyle.', ipucu: ['Düğün bir bina değil, bir olay.', '{at a party, at a concert} ailesinden.'] },
      { id: 'n4', tur: 'diz', durum: 'Mina seyahat günlüğünü okuyor. Kedi kucağında, uyanık.', tr: 'Kedi bütün yolu arabada uyuyarak geçirdi.', parca: ['The cat', 'slept', 'in', 'the car', 'all the way.'], sahte: ['on', 'at'],
        neden: 'Arabaya eğilip binersin, içinde oturursun: {in the car}. Taksi ve kamyon da {in}.', ipucu: ['Kedi arabanın üstünde değildi, neyse ki.', '{all the way}: “bütün yol boyunca”, sonda.'] },
      { id: 'n5', tur: 'sec', durum: 'Uçağa son yolcu biniyor. Hostes üst dolabı kapatmaya çalışıyor.', cumle: 'Is there a doctor ___ the plane?',
        secenek: ['on', ['at', 'Uçak bir durak değil, bir araç: {on the plane}.'], ['to', '{to} gidiş söyler. Uçaktaki doktor: {on the plane}.']],
        tr: 'Uçakta doktor var mı?', neden: 'İçinde yürünen büyük araç: {on}. Tren, otobüs, gemi de {on}.', ipucu: ['Koridorunda yürüyebilir misin?', 'Otobüs ve trenle aynı aile.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'hospital', fiil: '? / hospital', durum: 'Komşun bacağını kırmış. Kapısının önünde üç günlük gazete birikmiş.', cumle: 'Mr Kaya’s ___. Shall we water his plants?', cevap: ['in hospital', 'in the hospital'],
        tani: { 'at hospital': 'Yatan hasta: {in hospital}.', 'on hospital': 'Yatan hasta: {in hospital}.', 'at the hospital': 'Orada çalışan ya da ziyaretçi de olabilir. Yatan hasta: {in hospital}.' },
        tr: 'Kaya Bey hastanede yatıyor. Çiçeklerini sulayalım mı?', neden: 'Yatan hasta: {in hospital}. ABD’de {in the hospital}. {in bed, in prison} de {the} almaz.', ipucu: ['Yatıyor, tıpkı {in bed} gibi.', 'İngiltere’de {the} yok.'] },
      { id: 'n7', tur: 'sec', durum: 'Ece terfi aldı. Bütün aile evde, pasta masada.', cumle: 'Let’s have the party ___ my aunt’s. She’s got a garden.',
        secenek: ['at', ['on', 'Birinin evi: {at my aunt’s}.'], ['to', '{to} gidiş söyler: {go to my aunt’s}. Orada: {at}.']],
        tr: 'Partiyi teyzemlerde yapalım. Bahçesi var.', neden: '“Teyzemlerde” derken ev kelimesi söylenmez. İngilizcede {at} ile {’s} aynı işi görür, {house} düşer.', ipucu: ['{aunt’s} arkasında ev kelimesi saklı.', 'Türkçedeki “teyzemlerde”.'] },
      { id: 'n8', tur: 'diz', durum: 'Sam ilk kez at binmiş. Oturamıyor, ayakta anlatıyor.', tr: 'Bir atın üstünde uyuyakaldım!', parca: ['I fell', 'asleep', 'on', 'a horse!'], sahte: ['in', 'at'],
        neden: 'Üstüne binilenler {on}: {on a horse, on a bike}.', ipucu: ['Atın içine binilmez!', '{fall asleep}: uyuyakalmak.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'concert', fiil: 'a / concert', durum: 'Annen dokuzuncu kez arıyor. Arkadan davul sesi geliyor.', diyalog: [['Anne', 'What’s that noise? Where are you?'], ['Sen', 'I’m ___! I told you this morning.']], cevap: ['at a concert'],
        tani: { 'in a concert': '{in a concert} sahnedeysen olur! Dinleyici {at a concert}.', 'on a concert': 'Olay: {at a concert}.', 'at concert': '{a} gerekir: {at a concert}.' },
        tr: 'Konserdeyim! Sabah söyledim ya.', neden: 'Binanın içini değil, orada katıldığın etkinliği söylüyorsun. Etkinlik {at} ister: {at a concert}.', ipucu: ['Sahnede değilsin, izliyorsun.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Aynı okuldan iki kişi seni arıyor. Biri veli, biri öğretmen.', diyalog: [['Sam', 'My son’s at school.'], ['Mina', 'I’m in the school, but there’s nobody here!']],
        secenek: ['Sam oğlunun derste olduğunu, Mina binanın içinde olduğunu söylüyor.', ['Mina oğlunun derste olduğunu, Sam binanın içinde olduğunu söylüyor.', '{at school}: okula gidiyor, derste. Bunu söyleyen Sam.'], ['İkisi de okulun kapalı olduğunu söylüyor.', '{at school} tam tersi: çocuk derste.']],
        tr: 'Sam: Oğlum okulda. Mina: Okulun içindeyim, ama burada kimse yok!', neden: '{the} olmadan kurum, {the} ile bina.', ipucu: ['Hangisi boş koridora bakıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'taxi', fiil: 'the / taxi', durum: 'Havaalanından çıktınız. Sam cüzdanını arıyor, yüzü bembeyaz.', diyalog: [['Nora', 'When did you see it last?'], ['Sam', 'I paid the driver ... I think it’s still ___!']], cevap: ['in the taxi'],
        tani: { 'on the taxi': '{on the taxi} çatısında olurdu! Oturulan küçük araç: {in the taxi}.', 'at the taxi': 'Küçük araç: {in the taxi}.', 'in taxi': '{the} gerekir: {in the taxi}.' },
        tr: 'Şoföre ödedim ... Sanırım hâlâ takside!', neden: 'Küçük araç: {in the taxi, in the car}. Otobüste unutsaydı {on the bus} derdi.', ipucu: ['Eğilip binilen, içinde ayakta durulmayan araç.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora dün seni üç kez aradı, açmadın. Ona gün boyu nerelerde olduğunu anlat: iş, araç, etkinlik, birinin evi.', diyalog: [['Nora', 'Where were you all day?'], ['Sen', '...']], 
        olcut: ['Bir etkinlik ya da kurum: {at ...}.', 'Bir araç: {on ...} ya da {in ...}.', 'Bir {at ...’s}.'], ornek: 'In the morning I was at work, so my phone was in my bag. Then I was on the bus, and a baby was crying next to me. In the evening I was at my sister’s. She was having a party! There were fifty people in a tiny flat. I heard your last call in the taxi, but I was singing. Sorry!' },
      { id: 'o5', tur: 'sec', durum: 'Hastanenin kantini. Doktor tepsisini masana koyuyor.', diyalog: [['Sen', 'Are you ill?'], ['Doktor', 'No, I work ___ the hospital!']],
        secenek: ['at', ['on', 'Kurum ve iş yeri: {at the hospital}.'], ['to', '{to} gidiş söyler. Orada çalışıyor: {at the hospital}.']],
        tr: 'Hayır, hastanede çalışıyorum!', neden: 'Çalıştığın yer: {at the hospital}. Yatan hasta {in hospital}.', ipucu: ['Yatan hasta mı, çalışan mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'university', fiil: '? / university', durum: 'Kerem işten dönmüş, koltukta erimiş. Üniversite broşürleri masada.', diyalog: [['Ali', 'What’s your sister doing these days?'], ['Kerem', 'She’s ___. She’s studying medicine.']], cevap: ['at university', 'at the university'],
        tani: { 'in university': 'ABD’de {in college} duyarsın. İngiltere’de {at university}.', 'on university': 'Kurum: {at university}.', 'in the university': 'Binanın içi olurdu. Öğrenci: {at university}.' },
        tr: 'Üniversitede. Tıp okuyor.', neden: 'Kurum: {at school, at university}. Şehri de eklersen {in}: {in Ankara}.', ipucu: ['Okul ailesinden: {the} şart değil.'] },
      { id: 'o7', tur: 'diz', durum: 'Turist grubu saydı, biri eksik. Rehber gözlerini kapadı.', tr: 'Bir kişi hâlâ gemide.', parca: ['One person’s', 'still', 'on', 'the ship.'], sahte: ['at', 'to'],
        neden: 'Üstünde yürünen büyük araç: {on the ship}. {on the train} ile aynı aile.', ipucu: ['Güvertede yürüyebilirsin. Hangi araç ailesi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir şemsiye bir haftada yedi kez unutuldu. Yolculuğunu kendi ağzından anlat.', 
        olcut: ['En az iki araç: {on the ..., in the ...}.', 'En az iki kurum ya da etkinlik: {at ...}.', 'Bir {at ...’s}. Şemsiye sonunda nerede?'], ornek: 'On Monday he left me on the bus. A kind woman took me to the lost property office. On Tuesday I was in a taxi, and on Wednesday I was at a concert. I liked it, but nobody sang my song. On Thursday I was at school with a boy called Deniz. On Friday I was in hospital, because my leg was broken. On Saturday I had tea at his grandmother’s. On Sunday it finally rained. I was at home, and he was on a train.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Dün bir günde üç araç, iki yer değiştirdin. Bir arkadaşına anlat.', kariyer: 'Yoğun bir iş gününü patronuna özetle: hangi toplantıda, hangi yolda, hangi kurumdaydın?', 
        olcut: ['{on the ...} ve {in the ...} araç.', 'Bir etkinlik: {at a ...}.', 'Bir kurum: {at work, at school, in hospital}.'], ornek: 'I was at a conference in Izmir this morning. I wrote my speech on the train and forgot it on the train. At the conference I talked about my cat for twenty minutes. Everybody loved it! Then I was in a taxi with our biggest client. We signed the contract on the back of a menu. Now I’m at home, in bed. I’ll be at work at nine.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir uçak ile bir bisiklet yolcularını konuşuyor. Kimin yolcusu daha mutlu?', 
        olcut: ['Uçak {on the plane}, bisiklet {on a bike} diyor.', 'Bir {at the airport} ya da {at the station}.', 'Bir de {in} ile bir araç.'], ornek: 'Plane: Three hundred people were on me today! Bike: I had one, and she was singing. Plane: They eat on the plane. Bike: She ate an ice cream on me. It’s all over my lights. Plane: At the airport everybody runs to me. Bike: Everybody runs after me, too. Dogs, usually. Plane: Last night I slept in a big garage. Bike: I slept in a car. It was my best trip.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Anonslarda {on board}, tabelalarda {at the station}, dizilerde {I’m at work} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Etkinlik mi, bina mı, araç mı, söyledim.', 'Kendi anonsumu yazdım.'], ornek: 'In a film a man says: I’m at work, Mum! It’s an institution. An announcement said: There’s free wifi on the train. You can walk in it. A poster says: Live music at the old station. It’s an event. My own announcement: Dear friends, there’s soup in the kitchen and a cat on the sofa.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'There were eighty people ___ the meeting, and nobody listened.',  secenek: ['at', ['on', 'Toplantı bir olay: {at the meeting}.'], ['to', '{to} gidiş söyler: {come to the meeting}. Orada olmak: {at}.']],  tr: 'Toplantıda seksen kişi vardı, kimse dinlemedi.', neden: 'Olay: {at the meeting}. {at the match, at the concert} gibi.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'home', fiil: '? / home', cumle: 'It’s raining. Let’s stay ___.', cevap: ['at home'],  tani: { 'in home': 'Kalıp: {at home}.', 'at the home': '{the} girmez: {at home}.', 'in the home': 'Kalıp: {at home}.' },  tr: 'Yağmur yağıyor. Evde kalalım.', neden: 'Kalıp: {at home}. Giderken edat yok: {go home}.' },
      { id: 'h3', tur: 'sec', cumle: 'How many passengers were ___ the bus?',  secenek: ['on', ['at', 'Otobüs bir araç: {on the bus}.'], ['to', '{to} gidiş söyler: {on the bus}.']],  tr: 'Otobüste kaç yolcu vardı?', neden: 'İçinde yürünen araç: {on}. {off the bus}: otobüsten inmek.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'car', fiil: 'the / car', cumle: 'Our bags are still ___. Can you open it?', cevap: ['in the car'],  tani: { 'on the car': '{on the car} çatısında olurdu. {in the car}.', 'at the car': 'Bagajın, koltuğun içinde: {in the car}.', 'in car': '{the} gerekir: {in the car}.' },  tr: 'Çantalarımız hâlâ arabada. Açar mısın?', neden: 'Küçük araç: {in the car}. Büyük olan {on the bus}.' },
      { id: 'h5', tur: 'sec', cumle: 'Four people met ___ the station and never caught the train.',  secenek: ['at', ['on', 'İstasyon bir buluşma noktası: {at the station}.'], ['to', '{to} gidiş söyler. Buluşma yeri: {at}.']],  tr: 'Dört kişi istasyonda buluştu ve trene hiç binmedi.', neden: 'Buluşma noktası: {at the station}.' },
      { id: 'h6', tur: 'diz', tr: 'Dün gece Ece’lerdeydik.', parca: ['We were', 'at', 'Ece’s', 'last night.'], sahte: ['in', 'to'],  neden: 'Birinin evi: {at Ece’s}. Türkçedeki “-lerde” eki gibi.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Olay ve kurum {at}, yürünen araç {on}, küçük araç {in}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{at school, at work, at home, in hospital}: {the} yok. Olaylarda {at a ...}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Duvarların içi {in}, orada yapılan iş {at}.' };
      }
    ]
  });
})();
