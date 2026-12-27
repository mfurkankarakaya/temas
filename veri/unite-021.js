/* Ünite 21: will ve shall 1. O anda verilen karar, teklif, söz, öneri */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  /* pişireyim, sulayayım */
  function eyim(kok) {
    var k = kok.replace(/et$/, 'ed'), u = k.match(/[aıoueiöü]/g).pop(), a = 'aıou'.indexOf(u) > -1 ? 'a' : 'e';
    return k + (/[aıoueiöü]$/.test(k) ? 'y' : '') + a + 'y' + (a === 'a' ? 'ı' : 'i') + 'm';
  }
  function is() { var e; do { e = O.eylem(); } while (/^(play|watch|swim|record|study)$/.test(e.f)); return e; }
  /* Bir türlü olmayan işler */
  var INAT = [['The car', 'start', 'Araba bir türlü çalışmıyor.'], ['This window', 'open', 'Bu pencere bir türlü açılmıyor.'], ['The key', 'turn', 'Anahtar bir türlü dönmüyor.'], ['My laptop', 'connect', 'Dizüstü bilgisayarım bir türlü bağlanmıyor.'], ['The cat', 'eat', 'Kedi bir türlü yemiyor.'], ['The door', 'close', 'Kapı bir türlü kapanmıyor.']];

  T.unite({
    no: 21,
    slogan: 'Şimdi karar verdim',
    kesif: {
      tur: 'esle',
      giris: 'Solda bir durum var, sağda o anda ağızdan çıkan cümle. Eşleştir. Karar ne zaman verilmiş?',
      ciftler: [
        ['Arkadaşın iki ağır koli taşıyor.', 'I’ll take one of those.', 'Teklif: o anda, durumu görünce.'],
        ['Garson “Ne içersiniz?” diyor.', 'I’ll have a mint tea, please.', 'Karar: soru gelince verildi.'],
        ['Borç aldın, arkadaşın biraz tedirgin.', 'I’ll pay you back on Friday.', 'Söz: konuşurken verildi.'],
        ['Telefon çalıyor, herkesin eli dolu.', 'I’ll get it!', 'Karar: zil çalınca verildi.']
      ],
      sonuc: 'Hiçbiri önceden planlanmamıştı. Durum ortaya çıktı, karar **konuşurken** verildi. {I’ll} tam bu an için: o anda verilen karar, teklif ve söz.'
    },
    ogren: {
      sezdir: 'Kapı çalıyor. Mutfaktan sesleniyorsun: “Ben bakarım!” Bir dakika önce böyle bir planın yoktu. Karar, cümleyle aynı anda doğdu: {I’ll get it!}',
      mantik: [
        '{will} + yalın fiil, **konuşma anında** verilen kararı duyurur: teklif, söz, kabul. Türkçede bunu çoğu kez geniş zamanla söyleriz: “ben bakarım, öderim, söylemem”. İngilizcede burada yalın fiil yetmez, {I’ll} gerekir.',
        '{won’t} bir direnişi de anlatır: {The car won’t start} “bir türlü çalışmıyor”. {Shall I ... ?} teklif, {Shall we ... ?} öneri sorar. {Will you ... ?} ise karşındakinden bir şey ister.'
      ],
      kurulum: [
        ['O anda karar', 'I’ll help you. / I’ll call her now.', 'I will = I’ll'],
        ['Söz, direniş', 'I won’t tell anyone. / This door won’t open.', 'will not = won’t'],
        ['Teklif, öneri', 'Shall I help you? / Where shall we eat?', 'yalnızca I ve we ile'],
        ['Rica', 'Will you hold this for me, please?', 'karşındaki yapsın']
      ],
      kullanim: [
        { ad: 'O anda verilen karar', ac: '{I think I’ll ...} ve {I don’t think I’ll ...} çok sık duyulur.', gunluk: [['It’s cold. I think I’ll wear a coat.', 'Hava soğuk. Sanırım mont giyeceğim.'], ['I’m tired. I don’t think I’ll stay long.', 'Yorgunum. Uzun kalacağımı sanmıyorum.']], kariyer: [['The line is busy. I’ll try again in five minutes.', 'Hat meşgul. Beş dakika sonra tekrar denerim.']] },
        { ad: 'Teklif ve söz', ac: 'Türkçede geniş zaman, İngilizcede {I’ll}.', gunluk: [['Leave the dishes. I’ll do them later.', 'Bulaşıkları bırak. Ben sonra yıkarım.'], ['I won’t be late. I promise.', 'Geç kalmam. Söz.']], kariyer: [['I’ll send you the file in a minute.', 'Dosyayı bir dakikaya gönderirim.']] },
        { ad: 'won’t: bir türlü', ac: 'Kişi yanaşmıyor ya da eşya “inat ediyor”.', gunluk: [['The baby won’t sleep.', 'Bebek bir türlü uyumuyor.']], kariyer: [['The file won’t open on my computer.', 'Dosya bilgisayarımda bir türlü açılmıyor.']] },
        { ad: 'Shall I, Shall we', ac: 'Teklif ederken ve birlikte karar verirken. {Will you} ise rica eder.', gunluk: [['Shall we walk or take the bus?', 'Yürüyelim mi, otobüse mi binelim?'], ['What shall I wear?', 'Ne giysem?']], kariyer: [['Shall I print it for you?', 'Senin için yazdırayım mı?'], ['Will you check this for me, please?', 'Şunu benim için kontrol eder misin?']] },
        { ad: 'Karar önceden verildiyse will değil', ac: 'Hazır plan için Ünite 19 ve 20’deki yapılar.', gunluk: [['I’m meeting Ece tonight.', 'Bu akşam Ece’yle buluşuyorum. (Sözleştik.)'], ['See you later. I’ll call you tonight.', 'Görüşürüz. Akşam ararım. (Şimdi karar verdim.)']], kariyer: [['I’m going to change my job.', 'İşimi değiştireceğim. (Kararlıyım.)']] }
      ],
      yazim: [
        ['will not → won’t', 'willn’t diye bir biçim yok.'],
        ['I’ll / ill', 'Kesme işareti unutulursa “hasta” olur.']
      ],
      tuzaklar: [
        { yanlis: 'Your bag is heavy. I carry it.', dogru: 'Your bag is heavy. I’ll carry it.', neden: '“Ben taşırım” geniş zaman gibi durur. İngilizcede {I carry} “hep taşırım” demek olur; o anki teklif {I’ll} ister.' },
        { yanlis: 'I will to help you.', dogru: 'I’ll help you.', neden: '{will} yanında fiil yalın gelir, araya {to} girmez.' },
        { yanlis: 'Do I turn the light on?', dogru: 'Shall I turn the light on?', neden: '“Işığı açayım mı?” bir teklif. İngilizcede teklifi {Shall I} açar.' },
        { yanlis: 'I will meet Ece at six. We arranged it yesterday.', dogru: 'I’m meeting Ece at six. We arranged it yesterday.', neden: 'Karar dün verilmiş. {will} o anda verilen kararı duyurur; hazır plan {I’m meeting} ile söylenir.' },
        { yanlis: 'The door doesn’t want to open.', dogru: 'The door won’t open.', neden: '“Açılmak istemiyor” Türkçede güzel bir benzetme. İngilizce bu inadı tek kelimeyle söyler: {won’t}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Leave it. I’ll do it.', durum: 'Bulaşık yıkıyorsun, arkadaşın yanına geldi ve bunu söyledi. Ne demek istedi?', secenekTr: true,
        secenek: ['Bırak, ben yaparım.', ['Bırak, ben hep yaparım.', 'O zaman {I always do it} derdi. {I’ll do it} o andaki teklif.'], ['Bırak, ben yaptım.', 'O zaman {I’ve done it} derdi. {I’ll} henüz olmamış bir işi üstleniyor.']],
        tr: 'Bırak. Ben yaparım.', neden: '{I’ll} + yalın fiil: durumu görünce yapılan teklif.', ipucu: ['{I’ll} = {I will}. Teklif mi, alışkanlık mı?', 'İş henüz yapılmadı.'] },
      { id: 'n2', tur: 'diz', durum: 'Kafede menüye baktın, karar verdin.', tr: 'Ben bir limonata alayım, lütfen.', parca: ['I’ll', 'have', 'a lemonade,', 'please.'], sahte: ['having'],
        neden: 'Sipariş, o anda verilen bir karar: {I’ll have}.', ipucu: ['Karar şu anda verildi.', '{I’ll} yanında yalın fiil.'] },
      { id: 'n3', tur: 'sec', durum: 'Komşunun iki eli de dolu, apartman kapısına geldiniz.', cumle: 'Wait, I ___ the door for you.',
        secenek: ['will open', ['open', 'Yalın biçim “hep açarım” demek olur. Sen o anda bir teklif yapıyorsun.'], ['will to open', '{will} yanında araya {to} girmez.']],
        tr: 'Dur, kapıyı senin için açayım.', neden: 'O anda gelen teklif: {will} + yalın fiil. Konuşurken {I’ll open}.', ipucu: ['Bu bir alışkanlık mı, o anki bir teklif mi?', '{will} + yalın fiil.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'tell', fiil: 'will / not / tell', durum: 'Arkadaşın sana bir sır verdi. Ona söz veriyorsun.', cumle: 'Don’t worry. I ___ anyone.', cevap: ['won’t tell'],
        tr: 'Merak etme. Kimseye söylemem.', neden: '“Kimseye söylemem” derken Türkçe geniş zaman kullanır. İngilizcede söz {will} ile verilir, olumsuzu {won’t}.', ipucu: ['“Söylemem” bir söz. Hangi yapı söz verir?', '{will not} kısalınca {won’t}.'] },
      { id: 'n5', tur: 'sec', durum: 'Misafirin üşümüş görünüyor. Ona teklifte bulunuyorsun.', cumle: '___ the window?',
        secenek: ['Shall I close', ['Will you close', 'Bu, işi misafirden istemek olur. Teklif ederken {Shall I} denir.'], ['Do I close', '{Do I} genel bir düzeni sorar. Teklifi {Shall I} açar.']],
        tr: 'Pencereyi kapatayım mı?', neden: '“Kapatayım mı?” bir teklif. {Will I} geleceği sorar gibi duyulur, teklifi {Shall I} açar.', ipucu: ['İşi kim yapacak: sen mi, misafir mi?', '“Kapatayım mı?” teklif sorusu.'] },
      { id: 'n6', tur: 'diz', durum: 'Hafta sonu için birlikte yer seçiyorsunuz.', tr: 'Nerede buluşalım?', parca: ['Where', 'shall', 'we', 'meet?'], sahte: ['do'],
        neden: 'Birlikte karar verirken {shall we}.', ipucu: ['“-alım mı, -alım” önerisini hangi kelime kurar?', '{shall} öznenin önünde.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'start', fiil: 'will / not / start', durum: 'Sabahın soğuğunda kontağı üçüncü kez çeviriyorsun.', cumle: 'We’re going to be late. The car ___.', cevap: ['won’t start'],
        tani: { 'does not start': 'Anlaşılır, ama bu biçim genel düzeni anlatır. O anda “bir türlü olmuyor” anlamı {won’t} ile verilir.', 'is not starting': 'Bu da duyulur. “Bir türlü” anlamındaki inadı burada {won’t start} ile çalışıyoruz.' },
        tr: 'Geç kalacağız. Araba bir türlü çalışmıyor.', neden: 'Denedin, olmadı: {won’t} eşyanın “inadını” anlatır.', ipucu: ['“Bir türlü” anlamını tek kelime taşıyor.', '{will not} = ?'] },
      { id: 'n8', tur: 'sec', durum: 'Ece’yle dün sözleştiniz, bu akşam yemeğe gidiyorsunuz.', cumle: 'I can’t come tonight. I ___ dinner with Ece.',
        secenek: ['am having', ['will have', 'Karar dün verildi, plan hazır. {will} o anda verilen karar içindir.'], ['have', 'Yalın biçim alışkanlık anlatır. Bu, bir akşama özel plan.']],
        tr: 'Bu akşam gelemem. Ece’yle yemek yiyorum.', neden: 'Önceden ayarlanmış plan: {am having}. {will} burada gerekmez.', ipucu: ['Karar ne zaman verildi?', 'Hazır plan için Ünite 19’u hatırla.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'call', fiil: 'will / call', durum: 'Nora sana Mina’yı hatırlattı. Tamamen aklından çıkmıştı.', diyalog: [['Nora', 'Did you call Mina?'], ['Sen', 'Oh no, I forgot! I ___ her now.']], cevap: ['will call'],
        tani: { 'am going to call': 'Bunu önceden karar verdiysen söylersin. {Oh no, I forgot!} dedin, karar şimdi doğdu: {will call}.', call: '{I call her} “onu hep ararım” gibi durur. O anki karar için {will call}.', 'am calling': 'Bu “şu anda arıyorum” demek. Kararı duyurmak için {will call}.' },
        tr: 'Eyvah, unuttum! Onu şimdi ararım.', neden: 'Hatırlayınca verilen karar: {will call}, konuşurken {I’ll call}.', ipucu: ['Karar {Oh no} ile birlikte doğdu.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'bring', fiil: 'shall / I / bring', durum: 'Sam seni akşam yemeğine çağırdı. Bir şey getirmeyi teklif et.', diyalog: [['Sam', 'Come to dinner on Saturday!'], ['Sen', 'I’d love to! ___ a dessert?'], ['Sam', 'Yes, please!']], cevap: ['Shall I bring', 'Should I bring', 'Can I bring'],
        kural: 'Teklif sorusu: {Shall I} + yalın fiil.',
        tr: 'Çok isterim! Tatlı getireyim mi?', neden: '“Getireyim mi?” = {Shall I bring}. {Should I} ve {Can I} de duyulur.', ipucu: ['İşi sen yapacaksın, izin ya da fikir soruyorsun.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem yaşlı bir komşusuna yardım teklif etmek istedi.', diyalog: [['Kerem', 'Çantasını görünce {I carry it for you} dedim. Türkçede “taşırım” deriz ya.', 'tr'], ['Mina', 'O cümle “hep ben taşırım” gibi duyulmuş olabilir.', 'tr']],
        secenek: ['Mina haklı. O anki teklif için {I’ll carry it for you} gerekir.', ['Kerem haklı. “-ırım” her zaman yalın biçimle çevrilir.', 'Türkçede geniş zaman hem alışkanlığı hem teklifi anlatır. İngilizce teklifi {I’ll} ile ayırır.'], ['İkisi de değil. {I’m carrying it for you} olmalı.', 'Bu “şu anda taşıyorum” demek. Teklif henüz başlamamış bir işi üstlenir.']],
        tr: 'Onu sizin için taşırım.', neden: 'Türkçe tek biçim kullanır, İngilizce iki ayrı biçim: {I carry} (hep), {I’ll carry} (şimdi teklif).', ipucu: ['“Taşırım” hangi iki anlama gelebilir?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora zor bir gün geçiriyor. Ona iki teklifte bulun, bir söz ver ve birlikte yapabileceğiniz bir şey öner.', diyalog: [['Nora', 'I’ve lost my keys, my phone is nearly dead and I’m hungry!'], ['Sen', '...']],
        olcut: ['Tekliflerim {I’ll} ya da {Shall I} ile.', 'Sözüm {I’ll} ya da {I won’t} ile.', 'Önerim {Shall we} ile.'], ornek: 'Don’t worry, I’ll help you. Shall I look in the car? You can use my charger. I won’t leave until we find them. Shall we eat something first?' },
      { id: 'o5', tur: 'sec', durum: 'Restoranda garson sipariş alıyor. Menüyü yeni kapattın.', diyalog: [['Garson', 'Are you ready to order?'], ['Sen', 'Yes. I ___ the soup, please.']],
        secenek: ['will have', ['have', 'Yalın biçim her zamanki tercihini anlatır. Sipariş o anda verilen bir karar.'], ['will having', '{will} yanında fiil yalın kalır: {have}.']],
        tr: 'Evet. Ben çorba alayım, lütfen.', neden: 'Menüyü yeni kapattın, kararını garsona söylerken veriyorsun. O anda doğan karar {I’ll} ister.', ipucu: ['Kararı menüyü kapatınca verdin.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'listen', fiil: 'will / not / listen', durum: 'Ece kardeşine defalarca öğüt verdi. Kardeşi yanaşmıyor.', diyalog: [['Kerem', 'Have you talked to your brother about it?'], ['Ece', 'Many times, but he ___.']], cevap: ['won’t listen'],
        tr: 'Defalarca, ama bir türlü dinlemiyor.', neden: 'Direnen kişi için de {won’t}: “dinlemeye yanaşmıyor”.', ipucu: ['Arabadaki inadın aynısı, bu kez bir insanda.'] },
      { id: 'o7', tur: 'diz', durum: 'Ofiste ellerin dolu, yanındakinden rica ediyorsun.', tr: 'Şunu benim için tutar mısın, lütfen?', parca: ['Will', 'you', 'hold', 'this', 'for me,', 'please?'], sahte: ['Shall'],
        neden: 'İşi karşındaki yapacak: {Will you}. {Shall} ile kendi yapacağın iş sorulur.', ipucu: ['Tutacak olan kim: sen mi, o mu?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Bugün çevrendekilere verebileceğin beş küçük sözü ya da teklifi düşün: ailene, komşuna, bir arkadaşına. Her birini ona söyler gibi sesli söyle.',
        olcut: ['Hepsi {I’ll}, {I won’t} ya da {Shall I} ile.', 'Kime söylediğim belli.', 'Yalın biçimle teklif yapmadım.'], ornek: 'Mum, I’ll make the salad tonight. Dad, I’ll fix that lamp for you. Ece, I won’t be late this time. Shall I take the rubbish out? Shall I bring you some water?' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Arkadaşlarınla bir akşam planlıyorsunuz: nerede, saat kaçta, kim ne getiriyor? Üç kişiyi de sen konuştur.', kariyer: 'Ekibinle bir sunumu paylaşıyorsunuz: kim ne hazırlıyor, ne zaman buluşuyorsunuz, kim kime yardım ediyor? Üç kişiyi de sen konuştur.',
        olcut: ['Öneriler {Shall we} ile, üstlenilen işler {I’ll} ile.', 'Bir rica {Will you} ile.', 'Kararlar konuşurken veriliyor, önceden hazır değil.'], ornek: 'Shall we meet on Tuesday? Good idea, I’ll book a room. I’ll make the first slides. Will you check the numbers, please? Sure, and I’ll bring some coffee.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Bugün her şey inat ediyor! Evde ya da işte bir türlü çalışmayan üç şeyi anlat, sonra ne yapacağına o anda karar ver.',
        olcut: ['İnat eden şeyler {won’t} ile.', 'Kararım {I think I’ll ...} ile.', 'Her cümlede fiil yalın.'], ornek: 'The printer won’t print. The window won’t close, and my phone won’t connect. I think I’ll go for a walk. I’ll try again later.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulamalar sık sık söz verir: {We’ll remind you}, {You won’t lose your work}. Bir örnek bul ve kimin ne sözü verdiğini söyle. Sonra kendi uygulaman olsa kullanıcıya hangi iki sözü verirdin?',
        olcut: ['Gerçek bir {’ll} ya da {won’t} buldum.', 'Söz mü, tahmin mi olduğunu düşündüm.', 'Kendi iki sözüm yalın fiille kurulu.'], ornek: 'We’ll send you a code: the app is making a promise. My app: We’ll never share your photos. We won’t send you messages at night.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'That box looks heavy. I ___ you with it.', secenek: ['will help', ['help', 'Yalın biçim “hep yardım ederim” demek olur. Bu, o anki bir teklif.'], ['will helping', '{will} yanında fiil yalın kalır.'], ['will to help', '{will} yanında {to} olmaz.']], tr: 'O kutu ağır görünüyor. Sana yardım edeyim.', neden: 'Durumu görünce yapılan teklif: {will help}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'open', fiil: 'will / not / open', cumle: 'Can you help me? This jar ___.', cevap: ['won’t open'], tr: 'Bana yardım eder misin? Bu kavanoz bir türlü açılmıyor.', neden: 'Eşyanın “inadı”: {won’t open}.' },
      { id: 'h3', tur: 'sec', cumle: 'It’s late. ___ a taxi?', secenek: ['Shall we take', ['Do we take', '{Do we} genel düzeni sorar. Öneriyi {Shall we} yapar.'], ['Shall we taking', '{Shall we} yanında fiil yalın kalır.'], ['Are we take', '{Are} ile yalın fiil yan yana gelmez.']], tr: 'Geç oldu. Taksiye binelim mi?', neden: 'Birlikte yapılacak iş için öneri: {Shall we}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'will / not / be', cumle: 'I’m just going to the shop. I ___ long.', cevap: ['won’t be'], tr: 'Yalnızca dükkâna gidiyorum. Uzun sürmez.', neden: 'Kısa bir söz: {I won’t be long}.' },
      { id: 'h5', tur: 'sec', cumle: 'I’m a bit hungry. I think I ___ a sandwich.', secenek: ['will make', ['make', '{I think} sonrası o anki karar geliyor. Yalın biçim alışkanlık anlatır.'], ['will makes', '{will} yanında {-s} olmaz, {I} ile de gelmez.'], ['will made', '{will} yanında fiil yalın kalır: {make}.']], tr: 'Biraz acıktım. Sanırım kendime bir sandviç yapacağım.', neden: '{I think I’ll ...}: o anda beliren karar.' },
      { id: 'h6', tur: 'diz', tr: 'Bu akşam yemek yapacağımı sanmıyorum.', parca: ['I don’t', 'think', 'I’ll', 'cook', 'tonight.'], sahte: ['I won’t'], neden: 'İngilizce olumsuzluğu başa alır: {I don’t think I’ll ...}' }
    ],

    uret: [
      function () {
        var e = is(), k = R.sec(O.kisiler.slice(0, 2));
        return { tur: 'yaz', zaman: 'kalip', kok: e.f, fiil: 'will / ' + e.f, cumle: 'You look tired. ' + k.en + ' ___ ' + e.son + ' today.', cevap: ['will ' + e.f], tr: 'Yorgun görünüyorsun. Bugün ' + O.tr.genel(e, k.k) + '.', kural: 'Teklif o anda doğuyor: {will} + yalın fiil.', neden: 'O anda üstlenilen iş: {will ' + e.f + '}. Türkçede geniş zaman, İngilizcede {will}.' };
      },
      function () {
        var e = is();
        return { tur: 'sec', cumle: 'You’re very busy. ___ ' + e.son + ' for you?',
          secenek: ['Shall I ' + e.f, ['Do I ' + e.f, '{Do I} genel bir düzeni sorar. Teklifi {Shall I} açar.'], ['Shall I ' + T.dil.ing(e.f), '{Shall I} yanında fiil yalın kalır: {' + e.f + '}.'], ['Will you ' + e.f, 'Bu, işi karşındakinden istemek olur. Sen kendin yapmayı teklif ediyorsun.']],
          tr: 'Çok meşgulsün. Senin için ' + e.trOn + ' ' + eyim(e.kok) + ' mı?'.replace('mı', /[ei][^aıoueiöü]*$/.test(eyim(e.kok)) ? 'mi' : 'mı'), neden: '“-ayım mı?” teklifi: {Shall I} + yalın fiil.' };
      },
      function () {
        var i = R.sec(INAT);
        return { tur: 'yaz', zaman: 'kalip', kok: i[1], fiil: 'will / not / ' + i[1], cumle: 'I’ve tried three times. ' + i[0] + ' ___.', cevap: ['won’t ' + i[1]], tr: 'Üç kez denedim. ' + i[2], neden: '“Bir türlü olmuyor” = {won’t} + yalın fiil.' };
      }
    ]
  });
})();
