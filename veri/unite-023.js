/* Ünite 23: I will mi, I'm going to mu? */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  /* Aynı haber iki kez gelir: ilk kez duyan o anda karar verir, bilen kararını çoktan vermiştir.
     [haber, fiil, devamı, haber TR, iş TR geniş (ben), iş TR gelecek (ben)] */
  var HABER = {
    gunluk: [
      ['There’s no bread.', 'buy', 'some', 'Ekmek yok.', 'Hemen alırım', 'Alacağım'],
      ['The plants look dry.', 'water', 'them', 'Çiçekler kurumuş görünüyor.', 'Hemen sularım', 'Sulayacağım'],
      ['Your sister called.', 'call', 'her', 'Ablan aradı.', 'Hemen ararım', 'Arayacağım'],
      ['The kitchen light isn’t working.', 'change', 'it', 'Mutfağın ışığı yanmıyor.', 'Hemen değiştiririm', 'Değiştireceğim']
    ],
    kariyer: [
      ['The printer has run out of paper.', 'get', 'some', 'Yazıcının kâğıdı bitmiş.', 'Hemen getiririm', 'Getireceğim'],
      ['There’s a mistake in the report.', 'check', 'it', 'Raporda bir hata var.', 'Hemen kontrol ederim', 'Kontrol edeceğim'],
      ['The client hasn’t got the file.', 'send', 'it', 'Dosya müşterinin eline geçmemiş.', 'Hemen gönderirim', 'Göndereceğim'],
      ['The new intern is waiting for you.', 'talk', 'to her', 'Yeni stajyer seni bekliyor.', 'Hemen konuşurum', 'Konuşacağım']
    ]
  };
  function haber() { return R.sec(HABER[T.ayar.oku('baglam')] || HABER.gunluk); }

  T.unite({
    no: 23,
    slogan: 'Karar ne zaman doğdu?',
    kesif: {
      tur: 'sinif',
      giris: 'Altı cevap duyacaksın. Her birinde karar **şimdi, konuşurken** mi verildi, yoksa **daha önce** mi? İpucu cümlenin içinde.',
      soru: 'Karar ne zaman verildi?',
      etiketler: [['simdi', 'Şimdi'], ['once', 'Önceden']],
      maddeler: [
        { f: 'Really? I’ll call her.', tr: 'Öyle mi? Ararım.', k: 'simdi', cumle: 'I’ve just heard the news.', ipucu: '“Öyle mi?” diyen biri haberi önceden biliyor muydu?' },
        { f: 'I know. I’m going to call her.', tr: 'Biliyorum. Arayacağım.', k: 'once', cumle: 'I decided yesterday.', ipucu: '“Biliyorum” diyor. Karar bu cümleden önce verilmiş olabilir mi?' },
        { f: 'We’ve bought paint. We’re going to paint the door.', tr: 'Boya aldık. Kapıyı boyayacağız.', k: 'once', cumle: 'We chose the colour last week.', ipucu: 'Boya ne zaman alınmış?' },
        { f: 'Good idea! We’ll invite Sam, too.', tr: 'İyi fikir! Sam’i de çağırırız.', k: 'simdi', cumle: 'I’ve just heard the idea.', ipucu: 'Fikri az önce duyan biri konuşuyor.' },
        { f: 'Oh, I forgot! I’ll do it now.', tr: 'Ah, unuttum! Şimdi yaparım.', k: 'simdi', cumle: 'I’ve just remembered.', ipucu: 'Başındaki “Ah” neyi ele veriyor?' },
        { f: 'I’ve decided. I’m going to say no.', tr: 'Karar verdim. Hayır diyeceğim.', k: 'once', cumle: 'I thought about it for days.', ipucu: '“Karar verdim” diyor. Karar tamam mı, yeni mi doğuyor?' }
      ],
      sonuc: 'Aynı iş, iki ayrı an. Karar **konuşurken** doğduysa {I’ll}, **konuşmadan önce** verildiyse {I’m going to}. Seçimi işin kendisi değil, kararın yaşı yapıyor.'
    },
    ogren: {
      sezdir: 'Nora: {Ece is moving house on Saturday.} Haberi ilk kez duyuyorsan: {Is she? I’ll help her.} Dünden biliyorsan: {Yes, I know. I’m going to help her.} Yardım aynı yardım. Dinleyen, kararının ne zaman doğduğunu senden duyar.',
      mantik: [
        'Kararlarda: {will} yeni karar, {be going to} önceden verilmiş karar. Ünite 20 ile Ünite 21 burada buluşuyor.',
        'Tahminlerde çoğu zaman ikisi de olur: {I think it’ll be a good year. / I think it’s going to be a good year.} Ama **şu anda gözünün önünde bir belirti** varsa {be going to} gerekir: {Look out! You’re going to fall!}'
      ],
      kurulum: [
        ['Yeni karar', 'OK, I’ll do it.', 'fikir şimdi geldi'],
        ['Eski karar', 'I’m going to do it tomorrow.', 'konuşmadan önce verildi'],
        ['Tahmin, belirti yok', 'It’ll be fun. / It’s going to be fun.', 'ikisi de olur'],
        ['Tahmin, belirti ortada', 'Watch out! That shelf is going to fall.', 'going to']
      ],
      kullanim: [
        { ad: 'Haberi yeni duydun', ac: '{Really? Oh! OK. Good idea!} gibi sözlerin ardından {I’ll}.', gunluk: [['We’re out of milk. Are we? I’ll get some.', 'Süt bitmiş. Öyle mi? Ben alırım.']], kariyer: [['Mina needs a hand. OK, I’ll go and help her.', 'Mina’nın yardıma ihtiyacı var. Tamam, gidip yardım ederim.']] },
        { ad: 'Kararın hazırdı', ac: '{I know. I’ve decided. We’ve talked about it.} gibi sözlerin yanında {going to}.', gunluk: [['We’ve talked about it. We’re going to get a dog.', 'Bunu konuştuk. Köpek alacağız.']], kariyer: [['I’ve read the email. I’m going to answer it after lunch.', 'E-postayı okudum. Öğleden sonra cevaplayacağım.']] },
        { ad: 'Aynı karar, sonraki gün', ac: 'Konuşurken {will} ile doğan karar, başkasına anlatılırken {going to} olur.', gunluk: [['Let’s have a picnic! Yes! We’ll ask Nora to come.', 'Piknik yapalım! Evet! Nora’yı da çağırırız.'], ['We’re going to have a picnic. We’re going to ask Nora.', 'Piknik yapacağız. Nora’yı da çağıracağız. (Başkasına anlatırken.)']], kariyer: [['OK, we’ll change the date. / We’re going to change the date.', 'Tamam, tarihi değiştiririz. / Tarihi değiştireceğiz.']] },
        { ad: 'Tahminlerde', ac: 'Kişiyi ya da konuyu tanıdığın için {will}, şu anki durum açıkça gösterdiği için {going to}.', gunluk: [['Kerem will be late. He always is.', 'Kerem geç kalır. Hep öyledir.'], ['It’s ten to nine and we’re still at home. We’re going to be late.', 'Dokuza on var, hâlâ evdeyiz. Geç kalacağız.']], kariyer: [['The new office will be better. / The new office is going to be better.', 'Yeni ofis daha iyi olacak. (İkisi de olur.)']] }
      ],
      yazim: [],
      tuzaklar: [
        { yanlis: 'The phone’s ringing. I’m going to answer it!', dogru: 'The phone’s ringing. I’ll answer it!', neden: 'Telefon şu an çalmaya başladı. Kararın da şu an doğdu: {I’ll}.' },
        { yanlis: 'Why are you moving that chair? I’ll clean the floor.', dogru: 'Why are you moving that chair? I’m going to clean the floor.', neden: 'Sandalyeyi çekmeye başladın bile. Karar önceden verilmişti: {I’m going to}.' },
        { yanlis: 'Look at that child! He’ll fall!', dogru: 'Look at that child! He’s going to fall!', neden: 'Belirti gözünün önünde. {will} bir inancı söyler, gördüğün tehlikeyi {going to} haber verir.' },
        { yanlis: 'I will going to cook tonight.', dogru: 'I’m going to cook tonight.', neden: 'İki yapı birbirine karışmış. Ya {I’ll cook} ya {I’m going to cook}.' },
        { yanlis: 'Oh, is he ill? I didn’t know. I’m going to visit him.', dogru: 'Oh, is he ill? I didn’t know. I’ll visit him.', neden: '{I didn’t know} dedikten sonra {going to} gelirse karar haberden eski görünür. Türkçede “giderim” ile “gideceğim” arasındaki fark da buna benzer.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Yes, I know. I’m going to fix it tonight.', durum: 'Arkadaşına musluğun damlattığını söyledin, bu cevabı aldın. Karar ne zaman verilmiş?', secenekTr: true,
        secenek: ['Sen söylemeden önce verilmiş.', ['Sen söyleyince, o anda verilmiş.', 'O zaman {Really? I’ll fix it} derdi. {I know} ve {going to} kararın eski olduğunu söylüyor.'], ['Henüz karar verilmemiş.', 'O zaman {Maybe I’ll fix it} gibi bir şey derdi.']],
        tr: 'Evet, biliyorum. Bu akşam onaracağım.', neden: '{I know} + {going to}: haber de karar da eski.', ipucu: ['{I know} ne anlatıyor?', '{going to}: karar konuşmadan önce.'] },
      { id: 'n2', tur: 'sec', durum: 'Markete ilk kez şimdi gitmeye karar veriyorsun.', diyalog: [['Ece', 'We haven’t got any eggs.'], ['Sen', 'Haven’t we? I ___ some now.']],
        secenek: ['will get', ['am going to get', '{Haven’t we?} haberi yeni duyduğunu gösteriyor. Karar şimdi doğdu: {will}.'], ['get', 'Yalın biçim alışkanlık anlatır. Bu, şu anda verilen bir karar.']],
        tr: 'Öyle mi? Şimdi alırım.', neden: 'Haber yeni, karar yeni: {I’ll get}.', ipucu: ['{Haven’t we?} “öyle mi?” demek.', 'Yeni doğan karar hangisiydi?'] },
      { id: 'n3', tur: 'sec', durum: 'Kovayı doldurmuşsun, bezi eline almışsın.', diyalog: [['Kerem', 'What’s the water for?'], ['Sen', 'I ___ the car.']],
        secenek: ['am going to wash', ['will wash', 'Kova dolu, bez elinde. Karar çoktan verilmiş: {going to}.'], ['wash', 'Yalın biçim alışkanlık anlatır.']],
        tr: 'Arabayı yıkayacağım.', neden: 'Hazırlık yapılmış, karar eski: {I’m going to wash}.', ipucu: ['Kovayı ne zaman doldurdun?', 'Hazırlık varsa karar önceden verilmiştir.'] },
      { id: 'n4', tur: 'diz', durum: 'Kapı çaldı. Herkes birbirine bakıyor.', tr: 'Ben bakarım!', parca: ['I’ll', 'get', 'it!'], sahte: ['going to'],
        neden: 'Zil şimdi çaldı, karar şimdi verildi: {I’ll get it}.', ipucu: ['Zil çalmadan önce böyle bir kararın var mıydı?', '{I’ll} + yalın fiil.'] },
      { id: 'n5', tur: 'yaz', zaman: 'kalip', kok: 'learn', fiil: '? / learn', durum: 'Kursa kaydını yaptırdın, kitabını da aldın. Arkadaşına anlatıyorsun.', cumle: 'I’ve decided. I ___ to drive this year.', cevap: ['am going to learn'],
        tani: { 'will learn': '{I’ve decided} diyorsun: karar konuşmadan önce verilmiş. O zaman {am going to learn}.', 'am learning': 'Kurs başladıysa olurdu. Burada verdiğin kararı duyuruyorsun: {am going to learn}.' },
        tr: 'Karar verdim. Bu yıl araba kullanmayı öğreneceğim.', neden: '{I’ve decided} dedin, kayıt da yapıldı. Konuşmadan önce verilmiş karar {going to} ister.', ipucu: ['{I’ve decided}: karar ne zaman verilmiş?', '{am} + {going to} + yalın fiil.'] },
      { id: 'n6', tur: 'sec', durum: 'Rafın bir vidası çıkmış, kitaplar kaymaya başladı.', cumle: 'Watch out! Those books ___!',
        secenek: ['are going to fall', ['will fall', 'Kayma gözünün önünde. Şu anki belirtiyi {going to} haber verir.'], ['fall', 'Yalın biçim genel bir düzen anlatır.']],
        tr: 'Dikkat et! O kitaplar düşecek!', neden: 'Belirti ortada: {are going to fall}.', ipucu: ['Kitaplar kaymaya başlamış bile.', 'Belirti varsa Ünite 20’yi hatırla.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: '? / help', durum: 'Mina’nın bugün taşındığını şu anda öğrendin.', diyalog: [['Nora', 'Mina is moving house today.'], ['Sen', 'Is she? I didn’t know. I ___ her.']], cevap: ['will help'],
        tani: { 'am going to help': '{I didn’t know} dedin. Karar haberden önce verilmiş olamaz: {will help}.' },
        tr: 'Öyle mi? Bilmiyordum. Ona yardım ederim.', neden: 'Haberi yeni duydun: {will help}, konuşurken {I’ll help}.', ipucu: ['{I didn’t know}: haber yeni.', 'O anda doğan karar.'] },
      { id: 'n8', tur: 'diz', durum: 'Bütün aile oturup konuştunuz, şimdi komşuna söylüyorsun.', tr: 'Yaz sonunda bir köpek alacağız.', parca: ['We’re', 'going to', 'get', 'a dog', 'at the end of the summer.'], sahte: ['We’ll'],
        neden: 'Karar ailece önceden verilmiş: {We’re going to}.', ipucu: ['Karar bu konuşmadan önce mi verildi?', '{going to} hangi yardımcı fiille gelir?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'lend', fiil: '? / lend', durum: 'Sam şarj aletini unutmuş. Bunu yeni duydun.', diyalog: [['Sam', 'Oh no! I’ve left my charger at home.'], ['Sen', 'Don’t worry. I ___ you mine.']], cevap: ['will lend'],
        tani: { 'am going to lend': 'Sam’in unuttuğunu şimdi öğrendin. Önceden verilmiş bir karar olamaz: {will lend}.', lend: 'Yalın biçim “hep veririm” demek olur. O anki teklif {will lend} ile yapılır.' },
        tr: 'Merak etme. Sana benimkini veririm.', neden: 'O anda gelen teklif: {will lend}.', ipucu: ['Sam bunu sana ne zaman söyledi?'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'you / ? / do', durum: 'Ece eline fırça ve merdiven almış.', diyalog: [['Sen', 'Why have you got a ladder? What ___?'], ['Ece', 'I’m going to paint the ceiling.']], cevap: ['are you going to do', 'are you doing'],
        tani: { 'will you do': 'Ece hazırlığını yapmış, kararı belli. Niyetini {are you going to do} ile sorarsın.' },
        tr: 'Merdivenin ne işi var? Ne yapacaksın?', neden: 'Merdiven eldeyse karar verilmiştir: {are you going to do}.', ipucu: ['Ece’nin cevabındaki yapıyı soruya taşı.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Yeni kitapçı hakkında iki arkadaş tahminde bulunuyor.', diyalog: [['Kerem', 'I think it’ll be popular.'], ['Mina', 'I think it’s going to be popular.']],
        secenek: ['İkisi de doğru. Genel tahminlerde iki yapı da kullanılır.', ['Yalnızca Kerem’inki. Tahmin her zaman {will} ister.', '{going to} da tahmin yürütür. Gözle görülen belirti varsa onu seçmek zorundayız bile.'], ['Yalnızca Mina’nınki. {think} yanında {will} gelmez.', '{I think it’ll ...} en sık duyulan tahmin kalıplarından biri.']],
        tr: 'Bence çok ilgi görecek.', neden: 'Karar değil tahmin var ve gözle görülen bir belirti yok: ikisi de olur.', ipucu: ['Bu bir karar mı, tahmin mi? Gözle görülen bir belirti var mı?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora sana iki haber veriyor. Birini biliyordun ve kararını vermiştin, ötekini şimdi duydun. İkisine de cevap ver.', diyalog: [['Nora', 'Sam’s birthday is on Friday. And his car has broken down!'], ['Sen', '...']],
        olcut: ['Bildiğim haberde {I know} + {going to}.', 'Yeni haberde {Really? / Oh no!} + {I’ll}.', 'Dinleyen, kararın yaşını anlayabilir.'], ornek: 'I know about his birthday. I’m going to make him a cake. But I didn’t know about the car! I’ll call him now. I’ll drive him to work tomorrow.' },
      { id: 'o5', tur: 'sec', durum: 'Toplantıya beş dakika var, trafik durmuş.', diyalog: [['Ece', 'Look at this traffic!'], ['Sen', 'Oh no. We ___ the start of the meeting.']],
        secenek: ['are going to miss', ['miss', 'Yalın biçim genel düzeni anlatır. Sen birazdan olacağı görüyorsun.'], ['going to miss', '{are} eksik. {going to} her zaman {am/is/are} ile başlar.']],
        tr: 'Eyvah. Toplantının başını kaçıracağız.', neden: 'Trafik ve saat açık bir belirti: {are going to miss}.', ipucu: ['Neye bakarak söylüyorsun?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'show', fiil: '? / show', durum: 'Stajyer fotokopi makinesini bilmediğini şimdi söyledi.', diyalog: [['Stajyer', 'This copier is new to me. Can you help?'], ['Sen', 'It’s easy. Come here, I ___ you.']], cevap: ['will show'],
        tani: { 'am going to show': 'Stajyer bunu az önce söyledi. O anki teklif {will show}.', 'am showing': 'Bu “şu anda gösteriyorum” olurdu. Teklif: {will show}.' },
        tr: 'Kolay. Gel, sana göstereyim.', neden: 'İhtiyaç şimdi ortaya çıktı: {will show}.', ipucu: ['“Göstereyim” o anda gelen bir teklif.'] },
      { id: 'o7', tur: 'diz', durum: 'Müdür neden erken geldiğini soruyor.', tr: 'Biliyorum, bugün toplantı var. Salonu ben hazırlayacağım.', parca: ['I know', 'there’s a meeting today.', 'I’m', 'going to', 'prepare', 'the room.'], sahte: ['I’ll'],
        neden: 'Bu iş için erken gelmişsin. Karar eski: {I’m going to}.', ipucu: ['Erken gelmişsin. Karar ne zaman verilmiş?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Üç haber düşün (bir arkadaş hasta, elektrik kesilecek, komşu taşınıyor). Her birine iki kez cevap ver: önce ilk kez duymuş gibi, sonra dünden biliyormuş gibi.',
        olcut: ['İlk cevaplarda {I’ll}, ikincilerde {I’m going to}.', '{Really? / I know} gibi sözler kararın yaşını gösteriyor.', 'Farkı ses tonumla da verdim.'], ornek: 'Is he ill? I’ll call him. Yes, I know he’s ill. I’m going to take him some soup. Is the power going off? I’ll charge my phone. I know. We’re going to eat out tonight.' },
      { id: 'z2', tur: 'uret', enAz: 6, gunluk: 'İki sahne yaz. Birinci sahnede arkadaşınla hafta sonu için o anda karar veriyorsunuz. İkinci sahnede aynı planı annene anlatıyorsun.', kariyer: 'İki sahne yaz. Birinci sahnede ekip toplantıda o anda kararlar alıyor. İkinci sahnede aynı kararları müdüre aktarıyorsun.',
        olcut: ['Birinci sahnede {will} ve {shall}.', 'İkinci sahnede {going to}.', 'Kararların içeriği aynı, yalnızca yapı değişti.'], ornek: 'Shall we change the date? Yes, we’ll move it to Monday. I’ll write to everyone. Later: We’re going to change the date. We’re going to move it to Monday. Ece is going to write to everyone.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Çevrene bak ve dört tahmin yap: ikisi şu anda gördüğün bir belirtiye, ikisi kişileri ya da konuyu tanımana dayansın.',
        olcut: ['Belirtili tahminler {going to} ile ve belirtiyi de söylüyor.', 'Öteki tahminler {will} ile.', 'Bir {won’t} ya da {not going to} kullandım.'], ornek: 'My plant has no leaves. It’s going to die. The milk is boiling. It’s going to go everywhere! My brother will forget my birthday. He won’t say sorry, but he’ll buy me dinner.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir dizi ya da film sahnesinde {I’ll} ve {I’m going to} dinle. Kişi kararı o anda mı veriyor, önceden mi vermiş? Bir örnek yaz, sonra sahneyi bir cümleyle değiştir: kararın yaşı değişsin.',
        olcut: ['Bir örnek yakaladım (kısa bir parça yeter).', 'Kararın yaşını söyledim.', 'Değiştirdiğim cümle yeni anlama uyuyor.'], ornek: 'She heard the news and said: I’ll go. The decision was new. My version: I know. I’m going to go. Now the decision is old.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Is it raining? Wait, I ___ you an umbrella.', secenek: ['will get', ['am going to get', 'Yağmuru şimdi öğrendin. Karar da şimdi doğdu: {will}.'], ['get', 'Yalın biçim alışkanlık anlatır.'], ['will getting', '{will} yanında fiil yalın kalır.']], tr: 'Yağmur mu yağıyor? Dur, sana bir şemsiye getireyim.', neden: 'O anda gelen teklif: {I’ll get}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'stay', fiil: '? / stay', cumle: 'We’ve talked about it, and we ___ here. We don’t want to move.', cevap: ['are going to stay', 'are staying'], tani: { 'will stay': '{We’ve talked about it}: karar önceden verilmiş. {are going to stay}.' }, tr: 'Bunu konuştuk, burada kalacağız. Taşınmak istemiyoruz.', neden: 'Konuşulmuş, verilmiş karar: {are going to stay}.' },
      { id: 'h3', tur: 'sec', cumle: 'I can’t hold this box any longer! I ___ it!', secenek: ['am going to drop', ['drop', 'Yalın biçim genel düzeni anlatır. Tehlike şu anda.'], ['am going drop', '{going} ile fiil arasında {to} gerekir.'], ['am drop', '{am} ile yalın fiil yan yana gelmez.']], tr: 'Bu kutuyu daha fazla tutamıyorum! Düşüreceğim!', neden: 'Belirti şu anda kollarında: {I’m going to drop}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: '? / have', cumle: 'Coffee or tea? Hmm, I ___ tea, please.', cevap: ['will have'], tani: { 'am going to have': '{Hmm} diyerek o anda seçiyorsun. Yeni karar: {will have}.', have: 'Yalın biçim her zamanki tercihi anlatır. O anki seçim: {will have}.' }, tr: 'Kahve mi, çay mı? Hmm, çay alayım, lütfen.', neden: 'O anda verilen karar: {I’ll have}.' },
      { id: 'h5', tur: 'sec', cumle: 'I’ve bought a tent because I ___ camping in June.', secenek: ['am going to go', ['will go', 'Çadır alınmış, karar eski. Hazırlığı olan niyet {going to} ister.'], ['went', '{in June} ve alınan çadır geleceği gösteriyor.'], ['am going to going', '{going to} yanında fiil yalın kalır: {go}.']], tr: 'Haziranda kampa gideceğim için bir çadır aldım.', neden: 'Hazırlık var: {I’m going to go}.' },
      { id: 'h6', tur: 'diz', tr: 'Tamam, seni saat yedide alırım.', parca: ['OK,', 'I’ll', 'pick', 'you up', 'at seven.'], sahte: ['going to'], neden: '{OK} ile birlikte, o anda verilen söz: {I’ll pick you up}.' }
    ],

    uret: [
      function () {
        var h = haber(), t = {};
        t['am going to ' + h[1]] = '{I didn’t know} dedin. Karar haberden önce verilmiş olamaz: {will ' + h[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: h[1], fiil: '? / ' + h[1], tani: t, cumle: '', diyalog: [['Nora', h[0]], ['Sen', 'Oh, I didn’t know. I ___ ' + h[2] + ' now.']], cevap: ['will ' + h[1]], tr: h[3] + ' Ah, bilmiyordum. ' + h[4] + '.', neden: 'Haber yeni, karar yeni: {will ' + h[1] + '}.' };
      },
      function () {
        var h = haber(), t = {};
        t['will ' + h[1]] = '{I know} dedin. Haber de karar da eski: {am going to ' + h[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: h[1], fiil: '? / ' + h[1], tani: t, cumle: '', diyalog: [['Nora', h[0]], ['Sen', 'Yes, I know. I ___ ' + h[2] + ' after lunch.']], cevap: ['am going to ' + h[1]], tr: h[3] + ' Evet, biliyorum. Öğle yemeğinden sonra ' + h[5].charAt(0).toLocaleLowerCase('tr') + h[5].slice(1) + '.', neden: 'Karar bu konuşmadan önce verilmiş: {am going to ' + h[1] + '}.' };
      },
      function () {
        var h = haber(), yeni = R.tam(2) === 1, w = 'will ' + h[1], g = 'am going to ' + h[1];
        return { tur: 'sec', cumle: '', diyalog: [['Nora', h[0]], ['Sen', yeni ? 'Really? I ___ ' + h[2] + ' now.' : 'I know. I’ve already decided. I ___ ' + h[2] + ' tonight.']],
          secenek: [yeni ? w : g, [yeni ? g : w, yeni ? '{Really?} haberi yeni duyduğunu gösteriyor. O anda doğan karar {will} ile söylenir.' : '{I’ve already decided}: karar eski. Önceden verilmiş karar {going to} ile söylenir.'], [h[1], 'Yalın biçim alışkanlık anlatır. Burada tek bir karar var.'], ['am ' + h[1], '{am} ile yalın fiil yan yana gelmez.']],
          tr: h[3] + (yeni ? ' Öyle mi? ' + h[4] + '.' : ' Biliyorum. Kararımı verdim. Bu akşam ' + h[5].charAt(0).toLocaleLowerCase('tr') + h[5].slice(1) + '.'), neden: yeni ? 'Yeni haber, yeni karar: {will}.' : 'Eski karar: {going to}.' };
      }
    ]
  });
})();
