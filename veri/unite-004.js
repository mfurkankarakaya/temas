/* Ünite 4: Durum fiilleri (stative verbs), present continuous ile present simple 2 */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  /* -ing almayan fiiller: her biri bütün kişilerle doğal */
  var DURUMLAR = {
    gunluk: [
      { f: 'want', son: 'a cup of tea', trOn: 'bir fincan çay', kok: 'iste', y: 'istiyor' },
      { f: 'know', son: 'the answer', trOn: 'cevabı', kok: 'bil', y: 'biliyor' },
      { f: 'like', son: 'this song', trOn: 'bu şarkıyı', kok: 'sev', y: 'seviyor' },
      { f: 'prefer', son: 'tea to coffee', trOn: 'çayı kahveye', kok: 'tercih et', y: 'tercih ediyor', ing: 'preferring' },
      { f: 'believe', son: 'this story', trOn: 'bu hikâyeye', kok: 'inan', y: 'inanıyor' }
    ],
    kariyer: [
      { f: 'understand', son: 'the plan', trOn: 'planı', kok: 'anla', y: 'anlıyor' },
      { f: 'know', son: 'the new manager', trOn: 'yeni müdürü', kok: 'tanı', y: 'tanıyor' },
      { f: 'want', son: 'a quiet office', trOn: 'sessiz bir ofis', kok: 'iste', y: 'istiyor' },
      { f: 'remember', son: 'the password', trOn: 'şifreyi', kok: 'hatırla', y: 'hatırlıyor' },
      { f: 'prefer', son: 'short meetings', trOn: 'kısa toplantıları', kok: 'tercih et', y: 'tercih ediyor', ing: 'preferring' }
    ]
  };
  function kur() {
    var k = R.sec(O.kisiler), e = R.sec(DURUMLAR[T.ayar.oku('baglam')] || DURUMLAR.gunluk);
    return { k: k, e: e, dogru: k.uc ? T.dil.ekS(e.f) : e.f, ters: k.uc ? e.f : T.dil.ekS(e.f), su: k.be + ' ' + (e.ing || T.dil.ing(e.f)) };
  }
  function kisi(x) { return x.k.k ? '' : x.k.tr + ' '; }
  function neden(x) { return '{' + x.e.f + '} bir durum fiili: şu an için bile yalın kalır. ' + (x.k.uc ? '{' + x.k.en + '} = {he/she}, bu yüzden {-s} alır.' : '{' + x.k.en + '} ile ek almaz.'); }

  T.unite({
    no: 4,
    slogan: 'Yaptığın iş mi, içinde olduğun durum mu?',
    kesif: {
      tur: 'sinif',
      giris: 'Her fiil için kendine sor: **Bunu şu anda bilerek başlatıp durdurabilir miyim?** Seç, sonra cümlesine bak.',
      soru: 'Eylem mi, durum mu?',
      etiketler: [['eylem', 'Evet, eylem'], ['durum', 'Hayır, durum']],
      maddeler: [
        { f: 'cook', tr: 'yemek pişirmek', k: 'eylem', cumle: 'I’m cooking now.', ipucu: 'Ocağı kapatıp bırakabilirsin.' },
        { f: 'know', tr: 'bilmek', k: 'durum', cumle: 'I know the answer.', ipucu: 'Bildiğin bir şeyi beş dakikalığına bilmemeyi dene.' },
        { f: 'wait', tr: 'beklemek', k: 'eylem', cumle: 'I’m waiting for a taxi.', ipucu: 'Beklemekten vazgeçip gidebilirsin.' },
        { f: 'want', tr: 'istemek', k: 'durum', cumle: 'I want a glass of water.', ipucu: 'Susuzluğu bir düğmeyle kapatabilir misin?' },
        { f: 'read', tr: 'okumak', k: 'eylem', cumle: 'I’m reading the menu.', ipucu: 'Kitabı kapatınca iş durur.' },
        { f: 'belong', tr: 'ait olmak', k: 'durum', cumle: 'This bag belongs to Ece.', ipucu: 'Çanta bir iş yapmıyor. Yalnızca birine ait.' }
      ],
      sonuc: 'Başlatıp durdurabildiğin işler {-ing} alabilir. Bilmek, istemek, ait olmak ise birer **durum**: şu anda geçerli olsalar bile yalın kalırlar.'
    },
    ogren: {
      sezdir: 'Garson masaya geliyor. “Su istiyorum,” diyeceksin. Türkçede “-yor” var, anlattığın şey de şu an. İngilizcesi yine de {I want some water.} İstemek yaptığın bir iş değil, içinde bulunduğun bir durum.',
      mantik: [
        'Bazı fiiller eylem değil **durum** anlatır: bilmek, istemek, inanmak, ait olmak. Bunlara durum fiili ({stative verb}) denir. Şu an için kullanılsalar bile normalde {-ing} almazlar.',
        'Aynı fiil iki anlam taşıyabilir. {think}, “bence” derken durum, “kafa yormak” derken eylemdir. Kararı fiilin adı değil, cümledeki anlamı verir.'
      ],
      kurulum: [
        ['Durum', 'I know. / She wants tea. / Do you understand?', 'Şu an için bile -ing yok'],
        ['Eylem', 'I’m thinking about it. / The cook is tasting the soup.', 'Süren iş: -ing var'],
        ['Şu anki davranış', 'He’s being rude. / You’re being very kind.', 'am/is/are + being + sıfat']
      ],
      kullanim: [
        { ad: 'Zihin ve istek', ac: '{know, understand, believe, remember, mean, want, need, like, prefer}', gunluk: [['I don’t remember his name.', 'Adını hatırlamıyorum.'], ['Do you believe this story?', 'Bu hikâyeye inanıyor musun?']], kariyer: [['We need more time.', 'Daha çok zamana ihtiyacımız var.'], ['I don’t understand this graph.', 'Bu grafiği anlamıyorum.']] },
        { ad: 'Ait olma, içerme, görünme', ac: '{belong, contain, consist of, fit, seem}', gunluk: [['This coat doesn’t belong to me.', 'Bu mont bana ait değil.'], ['He seems tired.', 'Yorgun görünüyor.']], kariyer: [['The box contains spare parts.', 'Kutuda yedek parçalar var.'], ['The plan seems clear.', 'Plan net görünüyor.']] },
        { ad: 'think: iki anlam', ac: '“Bence” anlamında yalın. “Kafa yormak, düşünüp taşınmak” anlamında {-ing} alabilir.', gunluk: [['I think this soup needs salt.', 'Bence bu çorbaya tuz gerek.'], ['I’m thinking about our holiday.', 'Tatilimizi düşünüyorum.']], kariyer: [['What do you think of the new logo?', 'Yeni logo hakkında ne düşünüyorsun?'], ['We’re thinking of hiring two people.', 'İki kişiyi işe almayı düşünüyoruz.']] },
        { ad: 'Duyular', ac: '{see, hear, smell, taste} duyunun kendisini anlatırken yalındır; {can} ile de söylenir. {look} ve {feel} ise şu anki hâl için iki türlü de olur.', gunluk: [['This milk smells strange.', 'Bu süt tuhaf kokuyor.'], ['How do you feel now? / How are you feeling now?', 'Şu an nasılsın? (İkisi de olur.)']], kariyer: [['I can hear a noise in the engine.', 'Motorda bir ses duyuyorum.'], ['You look tired. / You’re looking tired.', 'Yorgun görünüyorsun. (İkisi de olur.)']] },
        { ad: 'is being: şu anki davranış', ac: 'Kişi şu sıra bilerek öyle davranıyorsa. Elinde olmayan hâllerde kullanılmaz: {She is ill. I am tired.}', gunluk: [['The children are being very helpful today.', 'Çocuklar bugün çok yardımsever davranıyor.']], kariyer: [['Why is he being so difficult in this meeting?', 'Bu toplantıda neden bu kadar zorluk çıkarıyor?']] }
      ],
      yazim: [],
      tuzaklar: [
        { yanlis: 'I am wanting a coffee.', dogru: 'I want a coffee.', neden: '“İstiyorum” kelimesindeki “-yorum” {-ing} dedirtiyor. {want} bir durum fiili, şu an için de yalın kalır.' },
        { yanlis: 'I am not understanding this word.', dogru: 'I don’t understand this word.', neden: 'Anlamamak da bir durum. Yalın fiilin olumsuzunu {don’t} kurar.' },
        { yanlis: 'This book is belonging to me.', dogru: 'This book belongs to me.', neden: 'Kitap bir iş yapmıyor, yalnızca sana ait. Özne {it} olduğu için {-s} alır.' },
        { yanlis: 'I am thinking it is a good idea.', dogru: 'I think it is a good idea.', neden: 'Burada {think} “bence” demek. Görüş bir durumdur. Kafa yoruyorsan {I’m thinking about it} dersin.' },
        { yanlis: 'He is being ill today.', dogru: 'He is ill today.', neden: '{being} bilerek yapılan davranış içindir. Hasta olmak kişinin seçimi değildir.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Do you know this song?', durum: 'Radyoda bir şarkı çalıyor. Yanındaki sana dönüp bunu soruyor. Ne öğrenmek istiyor?', secenekTr: true,
        secenek: ['Bu şarkıyı bilip bilmediğini.', ['Şarkıyı şu an söyleyip söylemediğini.', 'O zaman {Are you singing this song?} derdi. {know} bilgiyi sorar.'], ['Şarkıyı her gün dinleyip dinlemediğini.', 'O zaman {Do you listen to this song every day?} derdi.']],
        tr: 'Bu şarkıyı biliyor musun?', neden: 'Bilmek bir durum. Soru, şarkı o an çalsa bile {Do you know} ile kurulur.', ipucu: ['{know} “bilmek” demek. Bu bir iş mi, durum mu?', 'Sorulan şey sende bu bilginin olup olmadığı.'] },
      { id: 'n2', tur: 'sec', durum: 'Kafedesin, garson yanına geliyor.', diyalog: [['Garson', 'Can I help you?'], ['Sen', 'Yes, please. I ___ a glass of water.']],
        secenek: ['want', ['am wanting', 'İstemek bir durum. Şu an için de normalde {-ing} almaz.'], ['wanting', 'Bu biçim tek başına yüklem olmaz. Zaten durum fiili {-ing} istemez.']],
        tr: 'Evet, lütfen. Bir bardak su istiyorum.', neden: '{want} bir durum fiili: “istiyorum” derken bile {I want}.', ipucu: ['Türkçedeki “-yorum” seni {-ing}’e çağırabilir. Bir dur.', 'İstemeyi bilerek başlatıp durdurabilir misin?'] },
      { id: 'n3', tur: 'diz', durum: 'Ders notunda takıldığın bir yer var.', tr: 'Bu cümleyi anlamıyorum.', parca: ['I', 'don’t', 'understand', 'this sentence.'], sahte: ['am not'],
        neden: 'Anlamak bir durum: yalın fiil. Olumsuzunu {don’t} kurar.', ipucu: ['{understand} durum fiili. {am/is/are} gerekir mi?', 'Yalın fiilin olumsuzunda {don’t} gelir.'] },
      { id: 'n4', tur: 'sec', durum: 'Deniz dakikalardır pencereden bakıyor, susuyor.', diyalog: [['Sen', 'You’re very quiet. What’s the matter?'], ['Deniz', 'Nothing. I ___ about tomorrow’s exam.']],
        secenek: ['am thinking', ['think', 'Yalın {think}, “bence” demek ya da bir alışkanlık anlatmak içindir. Deniz şu an kafa yoruyor.'], ['thinking', '{am} eksik. {-ing} tek başına yüklem olmaz.']],
        tr: 'Bir şey yok. Yarınki sınavı düşünüyorum.', neden: 'Burada {think} bir eylem: kafa yormak. Bu anlamda {-ing} alır.', ipucu: ['Deniz görüş mü bildiriyor, kafa mı yoruyor?', '{think about}: üzerinde düşünmek, şu an süren bir iş.'] },
      { id: 'n5', tur: 'yaz', zaman: 'durum', kok: 'smell', durum: 'Bodruma indiniz. Hava ağır.', cumle: 'Open the window, please. This room ___ bad.', cevap: ['smells'],
        tr: 'Pencereyi aç lütfen. Bu oda kötü kokuyor.', neden: 'Oda bir iş yapmıyor, bir özelliği var. {This room} = {it}: {smells}.', ipucu: ['“Kokuyor” burada bir eylem mi, odanın durumu mu?', 'Yalın fiil ve özne {it}: sonuna ne gelir?'] },
      { id: 'n6', tur: 'sec', durum: 'Kerem normalde çok kibardır. Bugün herkese ters cevap veriyor.', cumle: 'Kerem is usually very kind, but he ___ rude today.',
        secenek: ['is being', ['is be', '{is} yanında yalın {be} durmaz. Şu anki davranış {is being} ile anlatılır.'], ['being', '{is} eksik. {being} tek başına yüklem olmaz.']],
        tr: 'Kerem genelde çok kibardır ama bugün kaba davranıyor.', neden: '{is being} + sıfat: şu sıra bilerek takınılan davranış.', ipucu: ['Kaba olmak onun genel hâli mi, bugünkü davranışı mı?', '{be} fiilinin {-ing} almış biçimi: {being}.'] },
      { id: 'n7', tur: 'yaz', zaman: 'durum', kok: 'belong', fiil: 'this jacket / belong', durum: 'Sandalyede sahipsiz bir ceket var. Yandaki kişiye soruyorsun.', cumle: 'Excuse me, ___ to you?', cevap: ['does this jacket belong'],
        tani: { 'does this jacket belongs': '{-s} bilgisini {does} taşıyor. Fiil yalın kalır: {belong}.', 'do this jacket belong': '{this jacket} = {it}. {do} yerine {does} gerekir.', 'is this jacket belong': '{belong} bir fiil. Sorusunu {is} değil {does} kurar.', 'this jacket belongs': 'Bu düz cümle sırası. Soru için {does} öznenin önüne gelir.' },
        tr: 'Pardon, bu ceket size mi ait?', neden: 'Ait olmak bir durum: yalın fiil. {this jacket} = {it}, soruyu {does} kurar.', ipucu: ['{belong} durum fiili. Soruyu hangi yardımcı fiil kurar?', '{does} + {this jacket} + yalın fiil.'] },
      { id: 'n8', tur: 'sec', durum: 'Sam işe gelemedi. Neden gelmediğini haber veriyorsun.', cumle: 'Sam can’t come to work today. He ___ ill.',
        secenek: ['is', ['is being', 'Hasta olmak seçilen bir davranış değil. {being} burada kullanılmaz.'], ['has', '{ill} bir sıfat. Sıfattan önce {be} gelir.']],
        tr: 'Sam bugün işe gelemiyor. Hasta.', neden: 'Elinde olmayan bir hâl anlatılıyor: yalnızca {is}.', ipucu: ['Sam hasta olmayı seçti mi?', '{being} yalnızca bilerek yapılan davranış için.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'durum', kok: 'prefer', durum: 'Nora ile mağazadasınız. Elinde iki atkı var.', diyalog: [['Nora', 'Do you like the blue one or the green one?'], ['Sen', 'I ___ the green one.'], ['Nora', 'Me too!']], cevap: ['prefer'],
        tr: 'Yeşil olanı tercih ederim.', neden: 'Tercih bir durum. {I} ile yalın kalır.', ipucu: ['{prefer} durum fiili mi, eylem mi?'] },
      { id: 'o2', tur: 'yaz', zaman: 'durum', kok: 'want', fiil: 'you / want', durum: 'Mina beklemediğin bir haber verdi. Nedenini sor.', diyalog: [['Mina', 'I’m going to sell my car.'], ['Sen', 'Really? Why ___ to sell it?'], ['Mina', 'I never use it.']], cevap: ['do you want'],
        tr: 'Gerçekten mi? Neden satmak istiyorsun?', neden: '{want} durum fiili: soruyu {are you wanting} değil {do you want} kurar.', ipucu: ['“İstiyorsun” kelimesindeki “-yor” seni yanıltmasın.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem söylediği bir cümleyi tartışmaya açtı. Sen ne dersin?', diyalog: [['Kerem', '{I’m thinking you’re right} dedim. Sence olmuş mu?', 'tr'], ['Mina', 'Bence {-ing} fazlalık yapıyor.', 'tr']],
        secenek: ['Mina haklı. Burada {think} “bence” demek: {I think you’re right.}', ['Kerem haklı. O anda düşündüğü için {-ing} gerekir.', 'Kerem kafa yormuyor, görüş bildiriyor. Görüş bir durumdur.'], ['İkisi de değil. {I’m think you’re right} olmalı.', '{am} ile yalın fiil yan yana gelmez.']],
        tr: 'Bence haklısın.', neden: 'Görüş bildirirken yalın {think}, bir şeye kafa yorarken {be thinking about}.', ipucu: ['Cümlede “kafa yoruyorum” yerine “bence” koymayı dene.'] },
      { id: 'o4', tur: 'uret', kontrol: 'durum', enAz: 2, durum: 'Nora’nın cümlesini kendi hayatınla genişlet: neye ihtiyacın var, neden, ne yapmayı düşünüyorsun?', diyalog: [['Nora', 'I need a holiday.'], ['Sen', '...']],
        olcut: ['{want}, {need} veya {like} yalın kaldı.', '{I’m thinking of ... -ing} ile bir plan söyledim.', 'Nedenini ekledim.'], ornek: 'Me too! I need some fresh air because I work indoors all day. I’m thinking of visiting my cousin by the sea.' },
      { id: 'o5', tur: 'sec', secenekTr: true, durum: 'İki arkadaş aynı şeyi farklı soruyor. Hangisi doğru?', diyalog: [['Ece', 'How are you feeling today?'], ['Deniz', 'How do you feel today?']],
        secenek: ['İkisi de doğru. {feel} şu anki hâli iki biçimde de anlatır.', ['Yalnızca Ece’nin sorusu. {today} varsa {-ing} gerekir.', '{today} tek başına {-ing} zorunluluğu getirmez. {feel} burada iki biçime de açık.'], ['Yalnızca Deniz’in sorusu. {feel} hiç {-ing} almaz.', '{feel} şu anki hâl için {-ing} alabilir. Alışkanlıkta ise yalındır: {I usually feel tired in the morning.}']],
        tr: 'Bugün nasılsın?', neden: '{look} ve {feel} şu anki görünüş ve hâl için iki biçimde de kullanılır.', ipucu: ['Her durum fiili aynı katılıkta değildir. {look} ve {feel} esnektir.'] },
      { id: 'o6', tur: 'sec', durum: 'Kardeşin her şeyini paylaşır. Bugün çikolatasını saklıyor.', diyalog: [['Sen', 'Why ___ so selfish? You usually share everything.'], ['Kardeşin', 'It’s my last one!']],
        secenek: ['are you being', ['do you being', '{being} ile {do} birlikte gelmez. Soruyu {are} kurar.'], ['are you be', '{are} yanında yalın {be} durmaz: {being}.']],
        tr: 'Neden bu kadar bencil davranıyorsun? Genelde her şeyini paylaşırsın.', neden: 'Bugünkü davranışı soruyorsun, kişiliğini değil: {are you being}.', ipucu: ['{usually} ikinci cümlede. Birinci cümle bugünkü davranışla ilgili.'] },
      { id: 'o7', tur: 'diz', durum: 'Toplantıda nazikçe karşı çıkıyorsun.', tr: 'Ne demek istediğini anlıyorum ama katılmıyorum.', parca: ['I understand', 'what you mean,', 'but', 'I don’t', 'agree.'], sahte: ['I’m not'],
        neden: '{understand}, {mean} ve {agree} üçü de durum anlatıyor. Üçü de yalın, olumsuz {don’t} ile.', ipucu: ['Üç “-yor” var, İngilizcede hiçbirine {-ing} gelmiyor.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', kontrol: 'durum', enAz: 4, durum: 'Şu anki hâlini anlat: Ne istiyorsun, neye ihtiyacın var, neyi hatırlamıyorsun, şu anda ne yapıyorsun? Önce sesli söyle, sonra yaz.',
        olcut: ['Durum fiillerim yalın.', 'En az bir gerçek eylemi {am + -ing} ile anlattım.', 'Neden o biçimi seçtiğimi kendime söyledim.'], ornek: 'I want a cup of coffee. I need some sleep. I don’t remember where my glasses are. I’m sitting in the kitchen and writing this.' },
      { id: 'z2', tur: 'uret', kontrol: 'durum', enAz: 3, gunluk: 'Son izlediğin film, dizi veya maç hakkında görüşünü söyle. Sonra bu aralar üzerinde düşündüğün bir şeyi anlat.', kariyer: 'İşinde önerilen bir değişiklik hakkında görüşünü söyle. Sonra senin yapmayı düşündüğün bir değişikliği anlat.',
        olcut: ['Görüşümü yalın {think} ile söyledim.', 'Planımı {thinking of} ya da {thinking about} ile anlattım.', 'Karşımdakinin görüşünü {What do you think?} ile sordum.'], ornek: 'I think the film is too long, but I like the music. I’m thinking about the ending now because I don’t understand it. What do you think?' },
      { id: 'z3', tur: 'uret', kontrol: 'durum', enAz: 3, durum: 'Tanıdığın biri bugün her zamankinden farklı davranıyor. Genelde nasıldır, bugün nasıl davranıyor, sence neden?',
        olcut: ['Genel hâlini {is} ile söyledim.', 'Bugünkü davranışını {is being} + sıfat ile anlattım.', '{being} yanına hasta, yorgun gibi elde olmayan bir hâl koymadım.'], ornek: 'My dog is usually very calm. Today he’s being silly and noisy. I think he wants to go out.' },
      { id: 'z4', tur: 'uret', kontrol: 'durum', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir etiket, ayar ekranı veya kutuda {contains, needs, means, belongs, wants} gibi bir durum fiili bul. Reklamlarda ya da şarkılarda bilerek {-ing} almış bir durum fiiline rastlarsan onu da yaz.',
        olcut: ['Bir gerçek örnek buldum.', 'Fiilin neden yalın olduğunu kendime açıkladım.', 'Aynı fiille kendi cümlemi kurdum.'], ornek: 'This app needs your permission. My phone needs a new battery. This box contains four cups.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'This bottle ___ one litre of oil.', secenek: ['contains', ['is containing', 'İçermek bir durum. Şişe bir iş yapmıyor.'], ['contain', '{This bottle} = {it}. Fiil {-s} ister.'], ['is contain', '{is} ile yalın fiil yan yana gelmez.']], tr: 'Bu şişede bir litre yağ var.', neden: '{contain} bir durum fiili, özne {it}.' },
      { id: 'h2', tur: 'yaz', zaman: 'durum', kok: 'recognise', cumle: 'I ___ his face, but I can’t remember his name.', cevap: ['recognise', 'recognize'], tr: 'Yüzünü tanıyorum ama adını hatırlayamıyorum.', neden: 'Tanımak bir durum. {I} ile yalın kalır.' },
      { id: 'h3', tur: 'sec', cumle: 'Be quiet for a minute, please. I ___.', secenek: ['am thinking', ['think', 'Yalın {think} görüş bildirir. Burada şu anda kafa yoruyorsun.'], ['thinking', '{am} eksik.'], ['am think', '{am} yanında fiil {-ing} ister.']], tr: 'Bir dakika sessiz ol lütfen. Düşünüyorum.', neden: 'Kafa yormak bir eylem: {I’m thinking}.' },
      { id: 'h4', tur: 'yaz', zaman: 'durum', kok: 'fit', fiil: 'not / fit', cumle: 'These shoes ___ me. I need a bigger size.', cevap: ['don’t fit', 'do not fit'], tr: 'Bu ayakkabılar bana olmuyor. Daha büyük bir numara lazım.', neden: '{fit} durum fiili. {These shoes} = {they}: {don’t fit}.' },
      { id: 'h5', tur: 'sec', cumle: 'What ___ of my new haircut?', secenek: ['do you think', ['are you thinking', '{think of} burada görüş soruyor. Görüş bir durum.'], ['you think', 'Soru için {do} öznenin önüne gelir.'], ['do you thinking', '{do} yanında fiil yalın kalır.']], tr: 'Yeni saç kesimim hakkında ne düşünüyorsun?', neden: 'Görüş sorusu: {What do you think of ... ?}' },
      { id: 'h6', tur: 'diz', tr: 'Bana inanıyor musun?', parca: ['Do', 'you', 'believe', 'me?'], sahte: ['Are'], neden: 'İnanmak bir durum. Soruyu {do} kurar.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'durum', kok: x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + '.', cevap: [x.dogru], tr: O.bas(kisi(x) + O.tr.surer(x.e, x.k.k)) + '.', neden: neden(x) };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.e.son + '.',
          secenek: [x.dogru, [x.su, '{' + x.e.f + '} bir durumu anlatıyor. Durum fiili normalde {-ing} almaz.'], [x.ters, x.k.uc ? '{he/she/it} ile fiil {-s} ister.' : '{-s} yalnızca {he/she/it} ile gelir.'], [x.k.be + ' ' + x.e.f, '{am/is/are} ile yalın fiil yan yana gelmez.']],
          tr: O.bas(kisi(x) + O.tr.surer(x.e, x.k.k)) + '.', neden: neden(x) };
      },
      function () {
        var x = kur(), y = x.k.uc ? 'doesn’t' : 'don’t';
        return { tur: 'yaz', zaman: 'durum', kok: x.e.f, fiil: 'not / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + '.', cevap: [y + ' ' + x.e.f], tr: O.bas(kisi(x) + O.tr.surerDegil(x.e, x.k.k)) + '.', neden: 'Durum fiilinin olumsuzunu {' + y + '} kurar, {am/is/are not} değil.' };
      }
    ]
  });
})();
