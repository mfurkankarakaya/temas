/* Ünite 19: Gelecek için present continuous ve present simple */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  /* Ayarlanmış planlar: [fiil, devamı, Türkçe -yor biçimi] */
  var PLAN = {
    gunluk: [['play', 'tennis', 'tenis oynuyor'], ['visit', 'the museum', 'müzeyi geziyor'], ['have', 'dinner with Nora', 'Nora’yla akşam yemeği yiyor'], ['go', 'to the dentist', 'dişçiye gidiyor'], ['stay', 'at home', 'evde kalıyor']],
    kariyer: [['meet', 'a client', 'bir müşteriyle buluşuyor'], ['give', 'a talk', 'bir konuşma yapıyor'], ['fly', 'to London', 'Londra’ya uçuyor'], ['have', 'lunch with the manager', 'müdürle öğle yemeği yiyor'], ['work', 'from home', 'evden çalışıyor']]
  };
  var ZAMAN = [['on Friday', 'Cuma günü'], ['tomorrow', 'Yarın'], ['next week', 'Gelecek hafta']];
  /* Tarifeler: [özne, fiil, devamı, Türkçe] */
  var TARIFE = [['The train', 'leave', 'at 9.30 tomorrow', 'Tren yarın 9.30’da kalkıyor.'], ['The film', 'start', 'at eight tonight', 'Film bu akşam sekizde başlıyor.'], ['The museum', 'open', 'at ten tomorrow', 'Müze yarın onda açılıyor.'], ['Our flight', 'arrive', 'at midnight tomorrow', 'Uçağımız yarın gece yarısı iniyor.'], ['The course', 'finish', 'next Friday', 'Kurs gelecek cuma bitiyor.']];
  function kur() {
    var k = R.sec(O.kisiler), p = R.sec(PLAN[T.ayar.oku('baglam')] || PLAN.gunluk), z = R.sec(ZAMAN);
    return { k: k, p: p, z: z, ing: T.dil.ing(p[0]), tr: z[1] + ' ' + (k.k ? '' : (k.trK || k.tr) + ' ') + p[2] + (k.k === 'ben' ? 'um' : k.k === 'biz' ? 'uz' : '') + '.' };
  }

  T.unite({
    no: 19,
    slogan: 'Ajandada mı, tarifede mi?',
    kesif: {
      tur: 'tablo',
      giris: 'Yarın dört iş var. İkisini sen ayarladın, ikisi zaten tarifede yazılı. Hangileri {-ing} alıyor?',
      gruplar: [['Ne var?', ['Nora’yla yemek', 'Dişçi', 'Tren', 'Film']], ['Ne zaman?', ['Yarın', 'Cuma günü']]],
      kur: function (s) {
        var en = [' tomorrow.', ' on Friday.'][s[1]], tr = ['Yarın ', 'Cuma günü '][s[1]];
        return [
          { durum: 'Senin ajandan: Nora’yla sözleştiniz.', parca: ['I’', ['m having', 'p-ing'], ' dinner with Nora' + en], tr: tr + 'Nora’yla akşam yemeği yiyorum.' },
          { durum: 'Senin ajandan: randevu aldın.', parca: ['I’', ['m seeing', 'p-ing'], ' the dentist' + en], tr: tr + 'dişçiye gidiyorum.' },
          { durum: 'Tarife: sen olmasan da kalkar.', parca: ['The train ', ['leaves', 'p-be'], ' at 9.15' + en], tr: tr + 'tren 9.15’te kalkıyor.' },
          { durum: 'Program: herkes için aynı saat.', parca: ['The film ', ['starts', 'p-be'], ' at eight' + en], tr: tr + 'film sekizde başlıyor.' }
        ][s[0]];
      },
      sonuc: 'Türkçede dördü de “-yor” aldı. İngilizcede senin **ayarladığın** işler {am/is/are} + {-ing}, **tarifede yazılı** olanlar yalın biçim aldı. İkisi de gelecekten söz ediyor.'
    },
    ogren: {
      sezdir: '“Yarın ne yapıyorsun?” Türkçede de geleceği şimdiki zamanla sorarız. {What are you doing tomorrow?} Cevap ajandadan gelir: {I’m meeting Ece at six.} Yarın henüz gelmedi, ama plan bugünden hazır.',
      mantik: [
        '{am/is/are} + {-ing}: **kararı verilmiş ve ayarlanmış** kişisel plan. Çoğunlukla başka biri, bir yer ya da bir saat de işin içindedir. Yanında gelecek zamanı gösteren bir ifade bulunur ya da bağlamdan anlaşılır.',
        'Yalın biçim: **tarife ve program**. Tren, film, ders, açılış saati. Kişiler için de, plan tarife gibi sabitse kullanılabilir: {I start my training on Monday.}'
      ],
      kurulum: [
        ['Kişisel plan', 'I’m meeting Sam tomorrow. / Are you working on Friday?', 'am/is/are + -ing'],
        ['Tarife, program', 'The bus leaves at six. / What time does the film start?', 'present simple'],
        ['Randevu, sınav', 'I have an exam on Monday. / I’ve got an exam on Monday.', 'have ya da have got']
      ],
      kullanim: [
        { ad: 'Ayarlanmış plan', ac: 'Sözleştin, bilet aldın, yer ayırttın.', gunluk: [['What are you doing on Saturday?', 'Cumartesi ne yapıyorsun?'], ['We’re going to Bursa next weekend. We’ve booked a hotel.', 'Gelecek hafta sonu Bursa’ya gidiyoruz. Otel ayırttık.']], kariyer: [['I’m not working on Monday.', 'Pazartesi çalışmıyorum.'], ['Who’s giving the first talk tomorrow?', 'Yarın ilk konuşmayı kim yapıyor?']] },
        { ad: 'Tarife ve program', ac: 'Ulaşım, sinema, ders, açılış, kapanış.', gunluk: [['The last ferry leaves at 22.30.', 'Son feribot 22.30’da kalkıyor.'], ['What time does the concert begin?', 'Konser kaçta başlıyor?']], kariyer: [['The conference opens on 3 May.', 'Konferans 3 Mayıs’ta açılıyor.']] },
        { ad: 'Tam çıkmak üzereyken', ac: '{go, come, leave} gibi hareket fiilleriyle, hemen öncesinde.', gunluk: [['I’m going to bed now. Goodnight.', 'Yatıyorum artık. İyi geceler.'], ['Are you ready? Yes, I’m coming!', 'Hazır mısın? Evet, geliyorum!']], kariyer: [['I’m leaving now. See you tomorrow.', 'Çıkıyorum. Yarın görüşürüz.']] },
        { ad: 'Kişi, ama tarife gibi', ac: 'Resmî olarak sabitlenmiş tarihler. Öteki kişisel planlarda {-ing} daha yaygındır.', gunluk: [['The children finish school on Friday.', 'Çocukların okulu cuma günü bitiyor.']], kariyer: [['I start my training on Monday.', 'Eğitimime pazartesi başlıyorum.']] }
      ],
      yazim: [],
      tuzaklar: [
        { yanlis: 'What do you do tonight?', dogru: 'What are you doing tonight?', neden: '{What do you do?} mesleği ya da alışkanlığı sorar. Bu akşamki planı {are you doing} sorar.' },
        { yanlis: 'I meet Nora tomorrow at six.', dogru: 'I’m meeting Nora tomorrow at six.', neden: 'Nora’yla buluşman bir tren tarifesi değil, ikinizin ayarladığı bir plan.' },
        { yanlis: 'Wait for me! I come.', dogru: 'Wait for me! I’m coming.', neden: '“Geliyorum!” o anda başlayan bir hareket: {I’m coming}.' },
        { yanlis: 'We’ve bought the tickets. We will fly on Sunday.', dogru: 'We’ve bought the tickets. We’re flying on Sunday.', neden: 'Bilet alındı, plan hazır. Ayarlanmış işlerde {will} yerine {-ing} beklenir.' },
        { yanlis: 'I’m not work tomorrow.', dogru: 'I’m not working tomorrow.', neden: '{am not} varsa fiil {-ing} alır, gelecekten söz ederken de.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’m seeing the doctor on Thursday.', durum: 'Arkadaşın telefonda bunu söylüyor. Ne anladın?', secenekTr: true,
        secenek: ['Perşembe için randevusu var.', ['Şu anda doktorun yanında.', '{on Thursday} zamanı geleceğe taşıyor. Şu an olsaydı {I’m with the doctor} derdi.'], ['Her perşembe doktora gidiyor.', 'Bu bir düzen olurdu: {I see the doctor on Thursdays.}']],
        tr: 'Perşembe günü doktora gidiyorum.', neden: '{am seeing} + gelecek zaman ifadesi: ayarlanmış plan.', ipucu: ['{on Thursday} ne zamanı gösteriyor?', '{see the doctor}: doktora gitmek.'] },
      { id: 'n2', tur: 'diz', durum: 'Arkadaşını yemeğe çağırmak istiyorsun, önce müsait mi diye soruyorsun.', tr: 'Cumartesi akşamı ne yapıyorsun?', parca: ['What', 'are', 'you', 'doing', 'on Saturday evening?'], sahte: ['do'],
        neden: 'Cumartesi için ayarlanmış bir şey var mı diye soruyorsun. {What do you do?} deseydin mesleğini sormuş olurdun.', ipucu: ['Mesleğini değil planını soruyorsun.', '{are} öznenin önünde.'] },
      { id: 'n3', tur: 'sec', durum: 'Ablanla sözleştiniz, bileti de aldın.', cumle: 'I can’t come on Friday. I ___ my sister in Ankara.',
        secenek: ['am visiting', ['visit', 'Yalın biçim tarifeler ya da alışkanlıklar içindir. Bu, ablanla ayarladığın bir plan.'], ['am visit', '{am} yanında fiil {-ing} ister.']],
        tr: 'Cuma günü gelemem. Ankara’da ablamı ziyaret ediyorum.', neden: 'Ablanla sözleştin, bilet de hazır. Ayarlanmış plan {am visiting} ile söylenir.', ipucu: ['Bu plan bir tarifede mi yazılı, senin ajandanda mı?', '{am} + {-ing}.'] },
      { id: 'n4', tur: 'yaz', zaman: 'tarife', kok: 'leave', durum: 'Durakta asılı tarifeye bakıyorsun.', cumle: 'Hurry up! The last bus ___ at 23.40.', cevap: ['leaves'],
        tr: 'Acele et! Son otobüs 23.40’ta kalkıyor.', neden: 'Tarifede yazılı saat: yalın biçim. {The last bus} = {it}: {leaves}.', ipucu: ['Bu saat sana göre mi ayarlandı, tarifede mi yazılı?', 'Özne {it}: fiilin sonuna bak.'] },
      { id: 'n5', tur: 'sec', durum: 'Yarın müzeye gideceksiniz. Açılış saatini soruyorsun.', cumle: 'What time ___ tomorrow?',
        secenek: ['does the museum open', ['does the museum opens', '{-s} bilgisini {does} taşıyor. Fiil yalın kalır: {open}.'], ['do the museum open', '{the museum} = {it}. {do} yerine {does} gerekir.']],
        tr: 'Müze yarın kaçta açılıyor?', neden: 'Açılış saati bir program: {does} + özne + yalın fiil.', ipucu: ['Açılış saati herkes için aynı: program.', '{does} varsa fiil {-s} almaz.'] },
      { id: 'n6', tur: 'diz', durum: 'İzin günün. Arkadaşına müsait olduğunu söylüyorsun.', tr: 'Yarın çalışmıyorum.', parca: ['I’m', 'not', 'working', 'tomorrow.'], sahte: ['don’t'],
        neden: 'Yarın izinlisin, bu ayarlanmış bir durum. Hazır planın olumsuzu da {-ing} alır: {am not working}.', ipucu: ['{I don’t work} mesleği ya da düzeni anlatır.', '{I’m} + {not} + {-ing}.'] },
      { id: 'n7', tur: 'yaz', zaman: 'plan', kok: 'have', durum: 'Bu akşam için masa ayırttınız.', cumle: 'We ___ dinner with Nora and Sam tonight.', cevap: ['are having', 'are going to have'],
        tr: 'Bu akşam Nora ve Sam’le yemek yiyoruz.', neden: 'Masa ayrıldı, kişiler belli: {are having}.', ipucu: ['{We} ile {am/is/are} üçlüsünden hangisi?', '{have}: sondaki {-e} düşer.'] },
      { id: 'n8', tur: 'sec', durum: 'Taksi kapıda, Ece sesleniyor.', diyalog: [['Ece', 'The taxi is here!'], ['Sen', 'OK, I ___!']],
        secenek: ['am coming', ['come', 'Yalın biçim alışkanlık anlatır. Sen şu anda harekete geçiyorsun.'], ['am come', '{am} yanında fiil {-ing} ister.']],
        tr: 'Tamam, geliyorum!', neden: 'O anda başlayan hareket: {am coming}.', ipucu: ['“Geliyorum!” derken harekete geçiyorsun.', '{am} + {-ing}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'plan', kok: 'go', durum: 'Salı günü için dişçiden randevu aldın.', diyalog: [['Nora', 'Are you free on Tuesday?'], ['Sen', 'No, I ___ to the dentist.'], ['Nora', 'How about Wednesday?']], cevap: ['am going', 'am going to go'],
        tr: 'Hayır, dişçiye gidiyorum.', neden: 'Randevu alınmış, saati belli. Ajandaya yazılmış iş {am} + {-ing} ister.', ipucu: ['Randevu var: ayarlanmış plan. {I} + {am} + ...'] },
      { id: 'o2', tur: 'yaz', zaman: 'plan', kok: 'arrive', fiil: 'they / arrive', durum: 'Sam’in annesiyle babası yarın geliyor. Varış saatini sor.', diyalog: [['Sam', 'My parents are coming tomorrow.'], ['Sen', 'Great! What time ___?'], ['Sam', 'At about four.']], cevap: ['are they arriving', 'do they arrive'],
        tr: 'Harika! Kaçta varıyorlar?', neden: 'Kişisel plan olarak {are they arriving}. Tren ya da uçak saatini düşünüyorsan {do they arrive} da olur.', ipucu: ['Sam {are coming} dedi. Aynı yapıyla sorabilirsin.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem, Ece’yle saat altıda buluşmak üzere sözleşti. Bunu anlatmak istiyor.', diyalog: [['Kerem', '{I meet Ece at six tomorrow} dedim.', 'tr'], ['Mina', 'Buluşman bir tren saati değil ki.', 'tr']],
        secenek: ['Mina haklı. Ayarlanmış plan için {I’m meeting Ece at six tomorrow}.', ['Kerem haklı. Saati belli olan her iş yalın biçim ister.', 'Belirleyici olan saat değil, işin türü. Tarife herkes için aynıdır, buluşma ise ikisinin planı.'], ['İkisi de değil. {I’m meet Ece at six tomorrow} olmalı.', '{am} yanında fiil {-ing} ister.']],
        tr: 'Yarın altıda Ece’yle buluşuyorum.', neden: 'Kişisel plan {-ing}, tarife yalın biçim.', ipucu: ['Mina’nın örneği ipucu: tren saatini kim belirler, buluşmayı kim?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora hafta sonu planını anlattı. Sen de kendi planını anlat ve ona uygun bir zaman öner. İçinde en az bir tarife saati olsun.', diyalog: [['Nora', 'I’m visiting my aunt on Saturday. My train leaves at nine.'], ['Sen', '...']],
        olcut: ['Kendi planlarım {am} + {-ing}.', 'Tarife ya da program saati yalın biçimde.', 'Nora’ya bir buluşma önerdim.'], ornek: 'I’m helping my brother on Saturday. He’s moving house. On Sunday I’m not doing anything. The new film starts at six. Are you coming back on Saturday night?' },
      { id: 'o5', tur: 'sec', durum: 'Sinema için sözleşiyorsunuz. Programa baktın.', diyalog: [['Ece', 'When shall we meet?'], ['Sen', 'The film ___ at 20.15, so let’s meet at eight.']],
        secenek: ['starts', ['start', '{The film} = {it}. Fiil {-s} ister.'], ['is start', '{is} ile yalın fiil yan yana gelmez.']],
        tr: 'Film 20.15’te başlıyor, sekizde buluşalım.', neden: 'Saati sen ayarlamadın, sinemanın programında yazıyor. Tarife yalın biçimle söylenir: {starts}.', ipucu: ['Saati sen mi belirledin, sinema mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'plan', kok: 'work', fiil: 'not / work', durum: 'Mina yarın izinli.', diyalog: [['Müdür', 'Is Mina here tomorrow?'], ['Sen', 'No, she ___ tomorrow. It’s her day off.']], cevap: ['isn’t working', 'is not working'],
        tr: 'Hayır, yarın çalışmıyor. İzin günü.', neden: 'Ayarlanmış durumun olumsuzu: {isn’t working}.', ipucu: ['{doesn’t work} mesleği anlatırdı. Yarına özel bir plan var.'] },
      { id: 'o7', tur: 'diz', durum: 'İşe girişten önceki eğitimin tarihi resmî olarak bildirildi.', tr: 'Eğitimime pazartesi başlıyorum.', parca: ['I', 'start', 'my training', 'on Monday.'], sahte: ['starting'],
        neden: 'Tarife gibi sabit bir tarih: {I start}. {I’m starting} de olurdu.', ipucu: ['Parçalar arasında {am} yok. Hangi biçim tek başına yeter?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Ajandanı ya da takvimini aç. Önümüzdeki yedi gün için ayarlanmış işlerini anlat. En az biri olumsuz olsun: hangi gün çalışmıyorsun, nereye gitmiyorsun?',
        olcut: ['Hepsi gerçekten ayarlanmış.', 'Her cümlede bir zaman ifadesi var.', '{I meet, I go} yerine {I’m meeting, I’m going} dedim.'], ornek: 'I’m having lunch with my cousin on Tuesday. I’m seeing the dentist on Wednesday. I’m not working on Thursday. We’re going to a wedding on Saturday. My sister is staying with us next week.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşın şehrine geliyor. Ona günün programını sesli mesajla anlat: ne zaman buluşuyorsunuz, nereye gidiyorsunuz, müze kaçta açılıyor, son otobüs kaçta?', kariyer: 'Şehre gelen bir misafire iş gününü anlat: kiminle ne zaman görüşüyor, toplantı kaçta başlıyor, öğle yemeğini nerede yiyorsunuz, treni kaçta kalkıyor?',
        olcut: ['Planlar {-ing}, saatler yalın biçim.', 'En az iki tarife ya da program saati var.', 'Mesajı baştan sona bir kez sesli söyledim.'], ornek: 'You’re meeting our director at nine. The first meeting starts at half past nine. We’re having lunch near the river. In the afternoon you’re visiting the studio. Your train leaves at 18.20.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Birini bir etkinliğe davet et, o da nazikçe reddetsin. İki tarafı da sen yaz. Reddeden kişi iki ayrı plan söylesin, sonunda ortak bir gün bulun.',
        olcut: ['Davet {What are you doing ... ?} ile açıldı.', 'Reddederken plan söyledim.', 'Sonunda bir saat kararlaştırıldı.'], ornek: 'What are you doing on Friday night? I’m working late on Friday. How about Saturday? I’m taking my son to the zoo. Are you doing anything on Sunday? No, I’m free! Great, the concert starts at seven.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir havaalanı ekranı, festival programı, sinema sayfası ya da mağaza duyurusunda gelecek bir saat bul ({Doors open at 7 p.m.}). Neden yalın biçim? Sonra o etkinliğe gidiyormuşsun gibi kendi planını yaz.',
        olcut: ['Gerçek bir program saati buldum.', 'Program cümlesi yalın, benim planım {-ing}.', 'Farkını bir cümleyle kendime anlattım.'], ornek: 'Doors open at 7 p.m. and the concert starts at 8. I’m going with two friends. We’re meeting outside at half past six.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'What time ___ tomorrow? I’ll meet you at the airport.', secenek: ['does your plane land', ['does your plane lands', '{-s} bilgisini {does} taşıyor.'], ['do your plane land', '{your plane} = {it}. {does} gerekir.'], ['is your plane land', '{land} bir fiil. Sorusunu {is} ile yalın biçim kurmaz.']], tr: 'Uçağın yarın kaçta iniyor? Seni havaalanında karşılarım.', neden: 'Uçuş saati tarifede: {does your plane land}.' },
      { id: 'h2', tur: 'yaz', zaman: 'plan', kok: 'get', cumle: 'My cousin ___ married in June. They’ve already sent the invitations.', cevap: ['is getting', 'is going to get'], tr: 'Kuzenim haziranda evleniyor. Davetiyeleri çoktan gönderdiler.', neden: 'Tarih alınmış, davetiyeler gitmiş: {is getting}.' },
      { id: 'h3', tur: 'sec', cumle: 'I’m tired. I ___ to bed now.', secenek: ['am going', ['go', 'Yalın biçim alışkanlık anlatır. Sen şu anda yatmaya gidiyorsun.'], ['going', '{am} eksik.'], ['am go', '{am} yanında fiil {-ing} ister.']], tr: 'Yorgunum. Artık yatıyorum.', neden: 'Hemen başlayan hareket: {am going}.' },
      { id: 'h4', tur: 'yaz', zaman: 'tarife', kok: 'begin', cumle: 'The festival ___ on 12 May and ends on 15 May.', cevap: ['begins'], tr: 'Festival 12 Mayıs’ta başlıyor ve 15 Mayıs’ta bitiyor.', neden: 'Program: {ends} gibi {begins} de yalın.' },
      { id: 'h5', tur: 'sec', cumle: '___ anything this weekend?', secenek: ['Are you doing', ['Do you do', 'Bu alışkanlığı sorardı. {this weekend} belli bir plan soruyor.'], ['Are you do', '{Are} yanında fiil {-ing} ister.'], ['Do you doing', '{Do} yanında fiil yalın kalır, {-ing} almaz.']], tr: 'Bu hafta sonu bir şey yapıyor musun?', neden: 'Kişisel plan sorusu: {Are you doing}.' },
      { id: 'h6', tur: 'diz', tr: 'Yarın bir sınavım var.', parca: ['I', 'have', 'an exam', 'tomorrow.'], sahte: ['am'], neden: 'Sınav, ders ve randevu için {have} ya da {have got}: gelecekte bile yalın.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'plan', kok: x.p[0], cumle: x.k.en + ' ___ ' + x.p[1] + ' ' + x.z[0] + '. It’s all arranged.', cevap: [x.k.be + ' ' + x.ing, x.k.be + ' going to ' + x.p[0]], tr: x.tr + ' Her şey ayarlandı.', neden: 'Ayarlanmış kişisel plan: {' + x.k.be + '} + {' + x.ing + '}.' };
      },
      function () {
        var x = kur(), yanlisBe = x.k.be === 'is' ? 'are' : 'is';
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.p[1] + ' ' + x.z[0] + '.',
          secenek: [x.k.be + ' ' + x.ing, [x.ing, '{' + x.k.be + '} eksik. {-ing} tek başına yüklem olmaz.'], [x.k.be + ' ' + x.p[0], '{' + x.k.be + '} yanında fiil {-ing} ister.'], [yanlisBe + ' ' + x.ing, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.k.be + '} uyar.']],
          tr: x.tr, neden: '{' + x.z[0] + '} + {am/is/are -ing}: gelecekteki plan.' };
      },
      function () {
        var t = R.sec(TARIFE), s = T.dil.ekS(t[1]);
        return { tur: 'yaz', zaman: 'tarife', kok: t[1], durum: 'Program ya da tarife herkes için aynı.', cumle: t[0] + ' ___ ' + t[2] + '.', cevap: [s], tr: t[3], neden: 'Tarife ve program: yalın biçim. Özne {it}: {' + s + '}.' };
      }
    ]
  });
})();
