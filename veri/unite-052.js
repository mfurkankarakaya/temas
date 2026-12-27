/* Ünite 52: Eklenti soruları (question tags) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, eklenti, sapma eklenti, sapma neden, TR] */
  var EK = {
    gunluk: [
      ['It’s cold today', 'isn’t it', 'is not', '{It’s} = {It is}: ters işaretlisi ve öznesiyle {isn’t it}.', 'Bugün hava soğuk, değil mi?'],
      ['You like olives', 'don’t you', 'aren’t you', '{like} içinde gizli {do} var: {don’t you}.', 'Zeytin seversin, değil mi?'],
      ['Mina can’t drive', 'can she', 'does she', 'Cümledeki yardımcı {can}: {can she}.', 'Mina araba kullanamaz, değil mi?'],
      ['Kerem forgot the bread', 'didn’t he', 'hasn’t he', '{forgot} geçmiş: {didn’t he}.', 'Kerem ekmeği unuttu, değil mi?'],
      ['You haven’t seen my glasses', 'have you', 'did you', 'Cümledeki yardımcı {have}: {have you}.', 'Gözlüğümü görmedin, değil mi?'],
      ['We should go', 'shouldn’t we', 'don’t we', 'Cümledeki yardımcı {should}: {shouldn’t we}.', 'Gitsek iyi olur, değil mi?']
    ],
    kariyer: [
      ['The meeting’s at ten', 'isn’t it', 'doesn’t it', '{’s} = {is}: {isn’t it}.', 'Toplantı onda, değil mi?'],
      ['You sent the email', 'didn’t you', 'haven’t you', '{sent} geçmiş: {didn’t you}.', 'E-postayı gönderdin, değil mi?'],
      ['Deniz works on Fridays', 'doesn’t he', 'isn’t he', '{works} içinde gizli {does} var: {doesn’t he}.', 'Deniz cumaları çalışıyor, değil mi?'],
      ['They won’t be late', 'will they', 'are they', 'Cümledeki yardımcı {will}: {will they}.', 'Geç kalmazlar, değil mi?'],
      ['The client wasn’t angry', 'was she', 'did she', 'Cümledeki yardımcı {was}: {was she}.', 'Müşteri kızgın değildi, değil mi?'],
      ['We’ve met before', 'haven’t we', 'didn’t we', '{We’ve} = {We have}: {haven’t we}.', 'Daha önce tanışmıştık, değil mi?']
    ]
  };
  var OZEL = [
    ['Let’s have a break', 'shall we', 'don’t we', 'will we', '{Let’s} hep {shall we} ister.', 'Bir mola verelim, olur mu?'],
    ['Don’t tell anyone', 'will you', 'do you', 'don’t you', 'Olumsuz emir hep {will you} ister.', 'Kimseye söyleme, olur mu?'],
    ['I’m early', 'aren’t I', 'am not I', 'don’t I', '{I am} için eklenti {aren’t I}. Düzensiz ama öyle.', 'Erken geldim, değil mi?'],
    ['There’s a cafe near here', 'isn’t there', 'isn’t it', 'isn’t cafe', '{There’s} cümlesinde özne koltuğunda {there} oturur: {isn’t there}.', 'Buralarda bir kafe var, değil mi?'],
    ['Nobody called', 'did they', 'didn’t they', 'did nobody', '{Nobody} olumsuz, eklenti olumlu; kişi {they}: {did they}.', 'Kimse aramadı, değil mi?']
  ];
  /* [eklentili cümle başı: olumsuz, eklenti, cevap durumu, doğru, sapma, TR] */
  var CEVAP = [['“You don’t eat meat, do you?”', 'I’m a vegetarian', 'No, I don’t', 'Yes, I don’t', 'No, I do', '“Et yemiyorsun, değil mi?” “Hayır, yemiyorum. Vejetaryenim.”'], ['“You aren’t from here, are you?”', 'I’m from London', 'No, I’m not', 'Yes, I’m not', 'No, I am', '“Buralı değilsin, değil mi?” “Hayır, değilim. Londralıyım.”'], ['“You haven’t eaten, have you?”', 'I had soup at one', 'Yes, I have', 'No, I have', 'Yes, I haven’t', '“Yemek yemedin, değil mi?” “Yedim. Birde çorba içtim.”'], ['“You can’t swim, can you?”', 'I learned last summer', 'Yes, I can', 'No, I can', 'Yes, I can’t', '“Yüzme bilmiyorsun, değil mi?” “Biliyorum. Geçen yaz öğrendim.”']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 52,
    slogan: 'Değil mi, öyle değil mi?',
    kesif: {
      tur: 'tablo',
      giris: 'Türkçede “değil mi?” hiç değişmez. İngilizcede cümleyi değiştir ve kuyruğa bak: artı ne zaman eksi oluyor?',
      gruplar: [['Hangi cümle?', ['Güzel', 'Yüzebilir', 'Aradı', 'Çalışıyor']], ['İşareti', ['Olumlu (+)', 'Olumsuz (−)']]],
      kur: function (s) {
        return [
          [{ parca: ['It', ['’s', 'p-be'], ' lovely, ', ['isn’t', 'p-ing'], ' it?'], tr: 'Çok güzel, değil mi?' }, { parca: ['It ', ['isn’t', 'p-be'], ' lovely, ', ['is', 'p-ing'], ' it?'], tr: 'Güzel değil, değil mi?' }],
          [{ parca: ['Ece ', ['can', 'p-be'], ' swim, ', ['can’t', 'p-ing'], ' she?'], tr: 'Ece yüzebilir, değil mi?' }, { parca: ['Ece ', ['can’t', 'p-be'], ' swim, ', ['can', 'p-ing'], ' she?'], tr: 'Ece yüzemez, değil mi?' }],
          [{ parca: ['They ', ['called', 'p-be'], ', ', ['didn’t', 'p-ing'], ' they?'], tr: 'Aradılar, değil mi?' }, { parca: ['They ', ['didn’t', 'p-be'], ' call, ', ['did', 'p-ing'], ' they?'], tr: 'Aramadılar, değil mi?' }],
          [{ parca: ['Sam ', ['works', 'p-be'], ' here, ', ['doesn’t', 'p-ing'], ' he?'], tr: 'Sam burada çalışıyor, değil mi?' }, { parca: ['Sam ', ['doesn’t', 'p-be'], ' work here, ', ['does', 'p-ing'], ' he?'], tr: 'Sam burada çalışmıyor, değil mi?' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Cümle artıysa kuyruk eksi, cümle eksiyse kuyruk artı. Kuyruk iki parça: cümlenin **yardımcısı** ve öznenin **zamiri**. Yardımcı görünmüyorsa {do, does, did} çıkar.'
    },
    ogren: {
      sezdir: 'Durakta bekliyorsun, yanındaki yabancı göğe bakıp mırıldanıyor: {Lovely day, isn’t it?} Havayı bilmiyor değil. Sana bir kapı aralıyor: “konuşalım mı?” Bizim “değil mi?”, “dimi?” de tam bu işi görür. Farkı şu: İngilizcedeki kuyruk her cümlede kılık değiştirir.',
      mantik: [
        'Kuyruk = yardımcı fiil + zamir. İşaret ters döner: {You’re tired, aren’t you? You aren’t tired, are you?} Yardımcı yoksa gizli olanı çağır: {She lives here, doesn’t she? He left, didn’t he?}',
        'Sesin de bir şey söyler. Sonda ses **düşerse** onay bekliyorsun: “öyle, değil mi?” **Yükselirse** gerçekten soruyorsun. {You haven’t seen my keys, have you?} ise kibar bir yardım isteğidir. Dört özel kuyruk: {Let’s ... shall we? Don’t ... will you? I’m ... aren’t I? Nobody ... they?}'
      ],
      kurulum: [
        ['Olumlu cümle', 'You’re Nora, aren’t you?', '+ cümle, − kuyruk'],
        ['Olumsuz cümle', 'It isn’t far, is it?', '− cümle, + kuyruk'],
        ['Yardımcı görünmüyorsa', 'He works here, doesn’t he? / You left, didn’t you?', 'don’t, doesn’t, didn’t'],
        ['Yapalım; yapma', 'Let’s go, shall we? / Don’t be late, will you?', 'özel kuyruklar'],
        ['Ben', 'I’m right, aren’t I?', 'I am → aren’t I']
      ],
      kullanim: [
        { ad: 'Onay beklemek', ac: 'Ses sonda düşer. Aslında sormuyorsun.', gunluk: [['That was a terrible film, wasn’t it?', 'Berbat bir filmdi, değil mi?'], ['Your sister sings beautifully, doesn’t she?', 'Ablan çok güzel söylüyor, değil mi?']], kariyer: [['Deniz has done a great job, hasn’t he?', 'Deniz harika iş çıkardı, değil mi?']] },
        { ad: 'Gerçekten sormak', ac: 'Ses sonda yükselir. Emin değilsin.', gunluk: [['We haven’t met, have we?', 'Tanışmadık, değil mi?']], kariyer: [['You’ll be at the meeting, won’t you?', 'Toplantıda olacaksın, değil mi?']] },
        { ad: 'Kibarca istemek', ac: 'Olumsuz cümle + olumlu kuyruk: karşındakine “hayır” payı bırakır.', gunluk: [['You couldn’t give me a hand, could you?', 'Bana bir el atabilir misin acaba?'], ['You don’t have a pen, do you?', 'Kalemin yoktur, değil mi?']], kariyer: [['You don’t know where Room 5 is, do you?', '5 numaralı odanın yerini biliyor musunuz acaba?']] },
        { ad: 'Özel kuyruklar', ac: '{shall we} öneriye, {will you} emre yapışır.', gunluk: [['Let’s order pizza, shall we?', 'Pizza söyleyelim, olur mu?'], ['Close the window, will you?', 'Pencereyi kapatıver, olur mu?']], kariyer: [['Don’t forget the contract, will you?', 'Sözleşmeyi unutma, olur mu?']] },
        { ad: 'Cevap vermek', ac: 'Gerçek olumluysa {Yes}, olumsuzsa {No}. Kuyruğa bakma.', gunluk: [['“You’re not cold, are you?” “No, I’m fine.”', '“Üşümüyorsun, değil mi?” “Hayır, iyiyim.”']], kariyer: [['“You didn’t delete it, did you?” “No, it’s here.”', '“Silmedin, değil mi?” “Hayır, burada.”']] }
      ],
      yazim: [
        ['..., isn’t it?', 'Kuyruktan önce virgül, sonunda soru işareti.'],
        ['never, nobody, nothing', 'Cümleyi olumsuz yaparlar: You never call, do you?']
      ],
      tuzaklar: [
        { yanlis: 'You live here, isn’t it?', dogru: 'You live here, don’t you?', neden: '“Değil mi?” her cümleye uyar ama {isn’t it} uymaz. Yardımcı ve zamir cümleden gelir.' },
        { yanlis: 'Kerem is late, isn’t Kerem?', dogru: 'Kerem is late, isn’t he?', neden: 'Kuyrukta ad değil zamir durur: {he}.' },
        { yanlis: 'She doesn’t smoke, doesn’t she?', dogru: 'She doesn’t smoke, does she?', neden: 'İşaret ters döner. Cümle eksi, kuyruk artı.' },
        { yanlis: 'I’m late, amn’t I?', dogru: 'I’m late, aren’t I?', neden: '{amn’t} standart İngilizcede kullanılmaz. Yerini {aren’t I} doldurur.' },
        { yanlis: '“You don’t smoke, do you?” “Yes, I don’t.”', dogru: '“You don’t smoke, do you?” “No, I don’t.”', neden: 'Türkçedeki “evet, içmem” burada olmaz. Gerçek olumsuzsa cevap {No} ile başlar.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'You haven’t got a phone charger, have you?', durum: 'Trende yanındaki yolcu sana dönüyor. Ne istiyor?', secenekTr: true,
        secenek: ['Şarj aletini ödünç almayı.', ['Şarj aletin olmadığı için üzüldüğünü söylemeyi.', 'Bilmiyor, soruyor. Olumsuz cümle + {have you}: kibar bir istek.'], ['Kendi şarj aletini sana vermeyi.', 'Şarj aleti arayan o: {You haven’t got ... , have you?}']],
        tr: 'Şarj aletiniz yoktur, değil mi?', neden: 'Olumsuz cümle + olumlu kuyruk: “varsa rica etsem” demenin kibar yolu.', ipucu: ['“Kalemin yoktur, değil mi?” neden denir?', 'Yolcunun telefonu kapanmak üzere.'] },
      { id: 'n2', tur: 'sec', durum: 'Balkondasınız, dolunay var.', cumle: 'It’s a beautiful night, ___?',
        secenek: ['isn’t it', ['is it', 'Cümle artı, kuyruk eksi olur: {isn’t it}.'], ['doesn’t it', '{It’s} içindeki yardımcı {is}: {isn’t it}.']],
        tr: 'Çok güzel bir gece, değil mi?', neden: 'Olumlu cümlenin sonuna olumsuz küçük soru gelir. {It’s} içindeki {is} geri döner: {isn’t it}.', ipucu: ['{’s} hangi kelimenin kısası?', 'Cümle olumlu, kuyruk ... ?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: '?', durum: 'Sam’in doğum günü için ona baklava almak istiyorsun. Ece’ye soruyorsun.', cumle: 'Sam likes sweet things, ___?', cevap: ['doesn’t he'],
        tani: { 'does he': 'Cümle artı, kuyruk eksi: {doesn’t he}.', 'is not he': '{likes} içinde gizli {does} var: {doesn’t he}.', 'is not it': '{isn’t it} her cümleye uymaz. {likes} + {Sam}: {doesn’t he}.', 'does not sam': 'Kuyrukta zamir durur: {he}.', 'do not he': '{he} ile {doesn’t}.' },
        tr: 'Sam tatlı şeyleri sever, değil mi?', neden: 'Cümlede yardımcı fiil görünmüyor, ama {likes} içinde {does} saklı. Küçük soruda ortaya çıkar: {doesn’t he}.', ipucu: ['{Sam likes} cümlesini olumsuz yap: hangi yardımcı geldi?', 'Kuyrukta ad değil zamir.'] },
      { id: 'n4', tur: 'diz', durum: 'Bir yabancıyı gözün bir yerden ısırıyor.', tr: 'Daha önce tanışmıştık, değil mi?', parca: ['We’ve', 'met', 'before,', 'haven’t', 'we?'], sahte: ['didn’t', 'isn’t it?'],
        neden: '{We’ve} içinde {have} var, küçük soru onu geri çağırır. Cümle olumlu olduğu için {haven’t we}.', ipucu: ['{We’ve} açılınca hangi yardımcı çıkıyor?', 'Aynı yardımcı, ters işaret.'] },
      { id: 'n5', tur: 'sec', durum: 'Mina sınavdan çıktı, yüzü gülmüyor.', cumle: 'The exam wasn’t easy, ___?',
        secenek: ['was it', ['wasn’t it', 'Cümle zaten eksi, kuyruk artı olur: {was it}.'], ['did it', 'Cümledeki yardımcı {was}: {was it}.']],
        tr: 'Sınav kolay değildi, değil mi?', neden: 'Cümle olumsuz başladı, küçük soru onu dengeler ve olumlu olur: {wasn’t} → {was it}.', ipucu: ['Cümle eksi mi, artı mı?', 'Yardımcı aynı kalır, işaret değişir.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'shall', fiil: '?', durum: 'Herkes yorgun ve aç. Tam karşıda bir çorbacı var.', cumle: 'Let’s eat there, ___?', cevap: ['shall we'],
        tani: { 'do not we': '{Let’s} özel bir kuyruk ister: {shall we}.', 'will we': 'Önerinin kuyruğu {shall we}.', 'will you': 'Bu, emirden sonra gelir. Birlikte yapacaksınız: {shall we}.', 'let us not': 'Kuyruk {shall we}.' },
        tr: 'Orada yiyelim, olur mu?', neden: '{Let’s} her zaman {shall we?} ile biter.', ipucu: ['{Let’s} = {let us}: “biz”.', 'Öneri sorarken hangi yardımcı gelirdi: {... we go?}'] },
      { id: 'n7', tur: 'sec', durum: 'Kapıda kuyruk var, sen en öndesin. Yine de emin olmak istiyorsun.', cumle: 'I’m next, ___?',
        secenek: ['aren’t I', ['am not I', 'Kısaltması olmadığı için bu kullanılmaz. Yerine {aren’t I} gelir.'], ['isn’t it', '{I’m} için kuyruk {aren’t I}.']],
        tr: 'Sıra bende, değil mi?', neden: '{I am} için kuyruk düzensizdir: {aren’t I}.', ipucu: ['{I’m} için özel bir kuyruk var.', '{are} şaşırtmasın, burada {I} ile gelir.'] },
      { id: 'n8', tur: 'diz', durum: 'Kardeşin seni telefonla konuşurken yakaladı. Sürprizi duydu.', tr: 'Anneme söyleme, olur mu?', parca: ['Don’t', 'tell', 'Mum,', 'will', 'you?'], sahte: ['do', 'shall'],
        neden: 'Emrin kuyruğu {will you?}: isteği yumuşatır.', ipucu: ['Bu bir emir. Emirlerin özel kuyruğu hangisi?', '{shall we} öneriye, {...} emre.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: '?', durum: 'Mutfakta un, yerde yumurta kabuğu, tepside bir şey var.', diyalog: [['Sen', 'You made this yourself, ___?'], ['Kerem', 'Is it that obvious?']], cevap: ['didn’t you'],
        tani: { 'did you': 'Cümle artı, kuyruk eksi: {didn’t you}.', 'do not you': '{made} geçmiş: {didn’t you}.', 'is not it': '{isn’t it} her cümleye uymaz. {made} + {you}: {didn’t you}.', 'have not you': '{made} yalın geçmiş: {didn’t you}.' },
        tr: 'Bunu kendin yaptın, değil mi?', neden: '{made} içinde gizli {did} var: {didn’t you}.', ipucu: ['{made} hangi zamanda? Olumsuzunu kur.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Aynı soru, iki ayrı cevap. “You’re not going out in that hat, are you?”', diyalog: [['Ece', 'No, I’m not.'], ['Sam', 'Yes, I am. It’s my favourite!']],
        secenek: ['Şapkayı takıp çıkacak olan Sam.', ['Şapkayı takıp çıkacak olan Ece.', 'Ece {No, I’m not} dedi: takmayacak.'], ['İkisi de takacak, ama Ece biraz çekiniyor.', '{No} gerçeğin olumsuz olduğunu söyler: Ece takmıyor.']],
        tr: '“O şapkayla çıkmıyorsun, değil mi?” Ece: Yok, çıkmıyorum. Sam: Çıkıyorum. En sevdiğim şapka!', neden: 'Kuyruğa değil gerçeğe cevap verilir: olumluysa {Yes}, olumsuzsa {No}.', ipucu: ['{Yes} ve {No} arkasındaki yardımcıya bak: olumlu mu?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'will', fiil: '?', durum: 'Ev arkadaşın bir haftalığına gidiyor. Çiçekler sana emanet.', diyalog: [['Nora', 'You won’t forget my plants, ___?'], ['Sen', 'Of course not. I’ve put it in my phone.']], cevap: ['will you'],
        tani: { 'will not you': 'Cümle zaten eksi: {will you}.', 'do you': 'Cümledeki yardımcı {won’t}: {will you}.', 'are you': 'Cümledeki yardımcı {won’t}: {will you}.' },
        tr: 'Çiçeklerimi unutmazsın, değil mi?', neden: '“Unutmazsın, değil mi?” Türkçede hep aynı kalır. İngilizcede {won’t} karşısına {will you} gelir.', ipucu: ['{won’t} hangi yardımcının olumsuzu?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Uçakta yanına Nora oturdu. Onu bir yerden tanıyorsun ama emin değilsin. Eklenti sorularıyla konuşmayı aç.', diyalog: [['Nora', 'Hi. Sorry, is this seat 12B?'], ['Sen', '...']],
        olcut: ['En az üç ayrı kuyruk: {aren’t you, don’t you, haven’t we}.', 'Olumsuz cümle + olumlu kuyruk en az bir kez.', 'Yardımcı ile zamiri kontrol ettim.'], ornek: 'Yes, it is. You’re Nora, aren’t you? We’ve met before, haven’t we? You were at Ece’s party, weren’t you? You sang that terrible song, didn’t you? You don’t remember me, do you? I was the one behind the cake!' },
      { id: 'o5', tur: 'sec', durum: 'Köşeyi döndünüz, bütün dükkânlar kapalı.', diyalog: [['Sam', 'There was a bakery here last year, ___?'], ['Ece', 'Yes, but it closed in spring.']],
        secenek: ['wasn’t there', ['wasn’t it', 'Özne koltuğunda {there} oturuyor, kuyrukta da o durur: {wasn’t there}.'], ['didn’t there', 'Cümledeki yardımcı {was}: {wasn’t there}.']],
        tr: 'Geçen yıl burada bir fırın vardı, değil mi?', neden: 'Cümle {There} ile başladıysa küçük soru da {there} ile biter. Olumlu {was} olumsuza döner.', ipucu: ['Cümle hangi kelimeyle başlıyor? Kuyrukta da o var.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'can', fiil: '?', durum: 'Sınıfta kalemin bitti. Yanındakine çok kibarca soruyorsun.', diyalog: [['Sen', 'You couldn’t lend me a pen, ___?'], ['Deniz', 'Sure. Is pink all right?']], cevap: ['could you'],
        tani: { 'could not you': 'Cümle eksi, kuyruk artı: {could you}.', 'can you': 'Cümledeki yardımcı {could}: {could you}.', 'would you': 'Cümledeki yardımcı {could}: {could you}.', 'do you': 'Cümledeki yardımcı {could}: {could you}.' },
        tr: 'Bana bir kalem ödünç verebilir misin acaba?', neden: '{couldn’t} (−) → {could you} (+): çok kibar bir istek.', ipucu: ['Aynı yardımcı, ters işaret.'] },
      { id: 'o7', tur: 'diz', durum: 'Misafirler gitti, tabaklar dağ gibi. Kimse kıpırdamıyor.', tr: 'Kimse yardım etmeyecek, değil mi?', parca: ['Nobody', 'is going to', 'help,', 'are', 'they?'], sahte: ['aren’t', 'nobody?'],
        neden: '{Nobody} cümleyi olumsuz yapar, kuyruk artı olur. Kişi belli olmadığı için {they}.', ipucu: ['{Nobody} artı mı, eksi mi? Kuyruktaki kişi kim?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Kardeşin gizlice bir şey yaptı ve sen her şeyi anladın. Onu eklenti sorularıyla köşeye sıkıştır. Ne yapmış, nasıl anladın?',
        olcut: ['En az beş ayrı kuyruk.', 'Hem artı hem eksi kuyruk var.', 'Yalnızca {isn’t it} ile yetinmedim.'], ornek: 'You’ve been in my room, haven’t you? You weren’t looking for a book, were you? That’s my chocolate on your nose, isn’t it? You ate the whole box, didn’t you? You didn’t leave me any, did you? You’ll buy me another one, won’t you? I’m a good detective, aren’t I?' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Kapıda komşunla karşılaştın. Hava, apartman, eski günler: sohbeti eklenti sorularıyla sürdür.', kariyer: 'Yeni biriyle kahve makinesinin başında bekliyorsun. İş, ofis, hafta sonu: sohbeti eklenti sorularıyla sürdür.',
        olcut: ['Kuyrukların yardımcısı cümleden geldi.', 'En az bir soruya kısa cevap verdim.', 'Bir {Let’s ... , shall we?} önerisi.'], ornek: 'This machine’s slow, isn’t it? You’re in the design team, aren’t you? You didn’t have this problem in your old office, did you? No, I’m sure you didn’t. The coffee isn’t even good, is it? Let’s go to the cafe downstairs, shall we?' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir köpek ile bir kedi, sahipleri hakkında dedikodu yapıyor. Konuşmalarını yaz; her cümle onay beklesin.',
        olcut: ['En az dört eklenti sorusu.', 'Bir {never} ya da {nobody} cümlesi ve doğru kuyruğu.', 'Kısa cevaplar gerçeğe uyuyor.'], ornek: '“She’s late again, isn’t she?” “Yes, she is.” “She never thinks about dinner, does she?” “No, she doesn’t.” “You didn’t break the vase, did you?” “I did. You won’t tell her, will you?” “Let’s blame the parrot, shall we?”' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. İngiliz dizilerinde {Lovely day, isn’t it?, You don’t mind, do you?} neredeyse her sahnede var. İki örnek bul ya da hatırla. Konuşan gerçekten soruyor mu, onay mı bekliyor?',
        olcut: ['Gerçek iki örnek yakaladım.', 'Soru mu, onay mı: söyledim.', 'Kendi örneğimi ekledim.'], ornek: 'An old man in a series says: It’s getting cold, isn’t it? He isn’t asking. He wants to talk. A police officer says: You weren’t at home last night, were you? She’s really asking. My sentence: I’m getting better at this, aren’t I?' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Ece and Kerem got married in Bodrum, ___?', secenek: ['didn’t they', ['weren’t they', '{got} fiilinin gizli yardımcısı {did}: {didn’t they}.'], ['hadn’t they', '{got} yalın geçmiş: {didn’t they}.']], tr: 'Ece ile Kerem Bodrum’da evlendi, değil mi?', neden: '{got} (+) → {didn’t they} (−).' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: '?', cumle: 'You aren’t listening to me, ___?', cevap: ['are you'], tani: { 'are not you': 'Cümle zaten eksi: {are you}.', 'do you': 'Cümledeki yardımcı {aren’t}: {are you}.', 'is it': 'Yardımcı ve kişi cümleden gelir: {are you}.' }, tr: 'Beni dinlemiyorsun, değil mi?', neden: '{aren’t} (−) → {are you} (+).' },
      { id: 'h3', tur: 'sec', cumle: 'You never eat breakfast, ___?', secenek: ['do you', ['don’t you', '{never} cümleyi olumsuz yapar. Kuyruk artı: {do you}.'], ['are you', '{eat} fiilinin gizli yardımcısı {do}: {do you}.']], tr: 'Hiç kahvaltı etmiyorsun, değil mi?', neden: '{never} olumsuz sayılır: kuyruk {do you}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'should', fiil: '?', cumle: 'I should say sorry, ___?', cevap: ['shouldn’t I'], tani: { 'should i': 'Cümle artı, kuyruk eksi: {shouldn’t I}.', 'do not i': 'Cümledeki yardımcı {should}: {shouldn’t I}.', 'am not i': 'Cümledeki yardımcı {should}: {shouldn’t I}.' }, tr: 'Özür dilemeliyim, değil mi?', neden: '{should} (+) → {shouldn’t I} (−).' },
      { id: 'h5', tur: 'sec', cumle: '“You didn’t lock the door, did you?” “___, I forgot. Sorry!”', secenek: ['No', ['Yes', 'Kilitlemedin, gerçek olumsuz: {No, I didn’t.}'], ['Not', 'Kısa cevap {No} ile başlar.']], tr: '“Kapıyı kilitlemedin, değil mi?” “Kilitlemedim, unuttum. Pardon!”', neden: 'Türkçedeki “evet, kilitlemedim” burada {No, I didn’t} olur.' },
      { id: 'h6', tur: 'diz', tr: 'Bu şarkıyı herkes biliyor, değil mi?', parca: ['Everybody', 'knows', 'this song,', 'don’t', 'they?'], sahte: ['doesn’t', 'he?'], neden: '{Everybody} fiili tekil alır ama kuyrukta {they} olur: {don’t they}.' }
    ],

    uret: [
      function () {
        var o = al(EK), t = {}, p = o[1].split(' '), ters = /n’t$/.test(p[0]) ? { 'won’t': 'will', 'can’t': 'can' }[p[0]] || p[0].slice(0, -3) : p[0] === 'will' ? 'won’t' : p[0] === 'can' ? 'can’t' : p[0] + 'n’t';
        t[T.dil.duzle(ters + ' ' + p[1])] = 'İşaret ters döner. Cümle ' + (/n’t$/.test(p[0]) ? 'artı, kuyruk eksi' : 'eksi, kuyruk artı') + ': {' + o[1] + '}.';
        if (o[2] !== 'is not') t[T.dil.duzle(o[2])] = o[3];
        if (o[1] !== 'isn’t it') t['is not it'] = '{isn’t it} her cümleye uymaz. Yardımcı ve zamir cümleden gelir: {' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: T.dil.duzle(p[0]).split(' ')[0], fiil: '?', tani: t, cumle: o[0] + ', ___?', cevap: [o[1]], tr: o[4], neden: 'Aynı yardımcı, ters işaret, zamir: {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec(OZEL);
        return { tur: 'sec', cumle: o[0] + ', ___?',
          secenek: [o[1], [o[2], o[4]], [o[3], o[4]]],
          tr: o[5], neden: 'Özel kuyruk: {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec(CEVAP), evet = /^Yes/.test(o[2]);
        return { tur: 'sec', cumle: o[0] + ' “___. ' + o[1] + '.”',
          secenek: [o[2], [o[3], '{Yes} ile olumlu, {No} ile olumsuz yardımcı gelir: {' + o[2] + '}.'], [o[4], 'Baştaki kelime ile yardımcı aynı işareti taşır: {' + o[2] + '}.']],
          tr: o[5], neden: 'Gerçek ' + (evet ? 'olumlu: {Yes}' : 'olumsuz: {No}') + '. Kuyruğun işareti cevabı değiştirmez.' };
      }
    ]
  });
})();
