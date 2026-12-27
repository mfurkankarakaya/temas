/* Ünite 39: if I knew ..., I wish I knew ... */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [gerçek, fiil, biçim, devamı, ana yarı, gerçek TR, -sa TR, ana TR, keşke TR, ikinci kabul] */
  var DURUM = {
    gunluk: [['I don’t have a bike.', 'have', 'had', 'a bike', 'I’d ride to work', 'Bisikletim yok.', 'Bisikletim olsa', 'işe onunla giderdim', 'Keşke bisikletim olsa.'], ['I don’t know her address.', 'know', 'knew', 'her address', 'I’d send her flowers', 'Adresini bilmiyorum.', 'Adresini bilsem', 'ona çiçek gönderirdim', 'Keşke adresini bilsem.'], ['I’m not very tall.', 'be', 'were', 'taller', 'I’d play basketball', 'Pek uzun değilim.', 'Daha uzun olsam', 'basketbol oynardım', 'Keşke daha uzun olsam.', 'was'], ['I live far from the sea.', 'live', 'lived', 'near the sea', 'I’d swim every morning', 'Denizden uzakta yaşıyorum.', 'Denize yakın yaşasam', 'her sabah yüzerdim', 'Keşke denize yakın yaşasam.']],
    kariyer: [['I don’t speak German.', 'speak', 'spoke', 'German', 'I’d apply for that job', 'Almanca bilmiyorum.', 'Almanca bilsem', 'o işe başvururdum', 'Keşke Almanca bilsem.'], ['I don’t have an assistant.', 'have', 'had', 'an assistant', 'I’d finish earlier', 'Yardımcım yok.', 'Yardımcım olsa', 'daha erken bitirirdim', 'Keşke yardımcım olsa.'], ['I’m not the manager.', 'be', 'were', 'the manager', 'I’d change a few things', 'Müdür değilim.', 'Müdür olsam', 'birkaç şeyi değiştirirdim', 'Keşke müdür olsam.', 'was'], ['I don’t understand this contract.', 'understand', 'understood', 'this contract', 'I’d sign it', 'Bu sözleşmeyi anlamıyorum.', 'Bu sözleşmeyi anlasam', 'imzalardım', 'Keşke bu sözleşmeyi anlasam.']]
  };
  function durum() { return R.sec(DURUM[T.ayar.oku('baglam')] || DURUM.gunluk); }

  T.unite({
    no: 39,
    slogan: 'Bilsem söylerdim, keşke bilsem',
    kesif: {
      tur: 'tablo',
      giris: 'Önce gerçeği oku, sonra onu hayalde tersine çevir. Fiile ne oluyor? “Keşke” gelince değişen bir şey var mı?',
      gruplar: [['Gerçek', ['Numarasını bilmiyorum', 'Arabam yok', 'Hava soğuk']], ['Nasıl söylüyorsun?', ['Olduğu gibi', 'Öyle olmasa', 'Keşke']]],
      kur: function (s) {
        return [
          [{ parca: ['I ', ['don’t know', 'p-be'], ' his number.'], tr: 'Numarasını bilmiyorum.' }, { parca: ['If I ', ['knew', 'p-s'], ' his number, I’d call him.'], tr: 'Numarasını bilsem onu arardım.' }, { parca: ['I wish I ', ['knew', 'p-s'], ' his number.'], tr: 'Keşke numarasını bilsem.' }],
          [{ parca: ['I ', ['don’t have', 'p-be'], ' a car.'], tr: 'Arabam yok.' }, { parca: ['If I ', ['had', 'p-s'], ' a car, I’d drive you home.'], tr: 'Arabam olsa seni eve bırakırdım.' }, { parca: ['I wish I ', ['had', 'p-s'], ' a car.'], tr: 'Keşke arabam olsa.' }],
          [{ parca: ['It ', ['’s', 'p-be'], ' cold.'], tr: 'Hava soğuk.' }, { parca: ['If it ', ['weren’t', 'p-s'], ' cold, we’d eat outside.'], tr: 'Hava soğuk olmasa dışarıda yerdik.' }, { parca: ['I wish it ', ['weren’t', 'p-s'], ' cold.'], tr: 'Keşke hava soğuk olmasa.' }]
        ][s[0]][s[1]];
      },
      sonuc: '{know} → {knew}, {have} → {had}, {is} → {weren’t}. Hepsi **şu anı** anlatıyor; bir adım geri kayma, “gerçek bu değil” demek. {if} ile {I wish} aynı biçimi istedi.'
    },
    ogren: {
      sezdir: 'Yolda biri adres soruyor. Bilmiyorsun ve üzülüyorsun: “Bilsem söylerdim.” {I’d tell you if I knew.} O gidince iç çekiyorsun: “Keşke bilsem.” {I wish I knew.} İkisinde de {knew} var, ama dünden söz eden yok.',
      mantik: [
        '{if} + past simple, **şu anki gerçeğin tersini** hayal eder: {If I had a car ...} (yok), {If I didn’t work here ...} (çalışıyorum). Ana yarı {would} alır. {I wish} + past simple aynı hayali “keşke” diye kurar.',
        '{be} fiilinde {was} yerine {were} de kullanılır: {If I were you, I’d say sorry.} Konuşmada {was} da duyulur, ama {If I were you} yerleşik bir öğüt kalıbıdır. {I wish} yarısına {would have} ya da {would be} girmez.'
      ],
      kurulum: [
        ['Olsa', 'If I had time, I’d help you.', 'if + past, would'],
        ['Olmasa', 'If he didn’t shout, I’d listen.', 'didn’t + yalın fiil'],
        ['Keşke', 'I wish I had time. / I wish it weren’t so far.', 'wish + past'],
        ['Yerinde olsam', 'If I were you, I’d wait.', 'öğüt kalıbı']
      ],
      kullanim: [
        { ad: 'Şu an başka olsa', ac: 'Gerçek: yok. Hayal: olsa.', gunluk: [['If we had a bigger table, everyone could sit.', 'Daha büyük bir masamız olsa herkes oturabilirdi.']], kariyer: [['If the office were closer, I’d walk.', 'Ofis daha yakın olsa yürürdüm.']] },
        { ad: 'If I were you: yerinde olsam', ac: 'Dostça öğüt. {should}’dan daha yumuşak.', gunluk: [['If I were you, I’d wear the blue one.', 'Yerinde olsam mavi olanı giyerdim.']], kariyer: [['If I were you, I wouldn’t answer that today.', 'Yerinde olsam ona bugün cevap vermezdim.']] },
        { ad: 'I wish: keşke', ac: 'Şu anki duruma üzülüyorsun. Fiil past, anlam şimdi.', gunluk: [['I wish I didn’t have to cook every day.', 'Keşke her gün yemek yapmak zorunda olmasam.'], ['She wishes she had a sister.', 'Keşke bir kız kardeşim olsa diyor.']], kariyer: [['I wish we had more light in here.', 'Keşke burası daha aydınlık olsa.']] },
        { ad: 'I wish I could', ac: '“Keşke -ebilsem.” Bir daveti geri çevirirken de çok işe yarar.', gunluk: [['Can you stay? I wish I could!', 'Kalabilir misin? Keşke kalabilsem!']], kariyer: [['I wish I could help, but it isn’t my area.', 'Keşke yardım edebilsem ama benim alanım değil.']] },
        { ad: 'glad ile wish', ac: '{I’m glad} gerçeği sever, {I wish} onu tersine çevirir.', gunluk: [['I’m glad you’re here. / I wish you were here.', 'İyi ki buradasın. / Keşke burada olsan.']], kariyer: [['I’m glad we have a plan. / I wish we had a plan.', 'İyi ki bir planımız var. / Keşke bir planımız olsa.']] }
      ],
      yazim: [
        ['I wish / she wishes', '-sh ile biten fiil he/she/it ile -es alır.'],
        ['if I were / if I was', 'İkisi de doğru. Öğütte If I were you yerleşik.']
      ],
      tuzaklar: [
        { yanlis: 'I wish I have a garden.', dogru: 'I wish I had a garden.', neden: '“Keşke bahçem olsa” şimdiyi anlattığı için {have} mantıklı gelir. {wish} ise gerçeği bir adım geri iter: {had}.' },
        { yanlis: 'I wish I would have a dishwasher.', dogru: 'I wish I had a dishwasher.', neden: '{would} ana yarının kelimesi. {I wish} yanında kendi durumun için past simple yeter.' },
        { yanlis: 'If I would know, I would tell you.', dogru: 'If I knew, I would tell you.', neden: '{would} yalnızca ana yarıda. {if} yarısında {know} → {knew}.' },
        { yanlis: 'If I am you, I’ll say sorry.', dogru: 'If I were you, I’d say sorry.', neden: 'Sen o değilsin; durum bütünüyle hayalî. {am} yerine {were}, {will} yerine {would}.' },
        { yanlis: 'I wish I can come.', dogru: 'I wish I could come.', neden: '{can} de geri kayar: {could}. “Keşke gelebilsem.”' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I wish I lived closer.', durum: 'Uzaktaki arkadaşın telefonda bunu söylüyor. Gerçek ne?', secenekTr: true,
        secenek: ['Uzakta yaşıyor ve buna üzülüyor.', ['Eskiden yakında yaşıyordu.', '{lived} burada geçmişi anlatmıyor. {I wish} onu şu anki bir “keşke”ye çeviriyor.'], ['Yakında yaşıyor ve bundan memnun.', 'O zaman {I’m glad I live close} derdi.']],
        tr: 'Keşke daha yakında yaşasam.', neden: '{I wish} + past: şu anki gerçeğin tersi.', ipucu: ['{I wish}: gerçek böyle mi, tersi mi?', '{lived}: biçim geçmiş, anlam şimdi.'] },
      { id: 'n2', tur: 'diz', durum: 'Bir turist sana bir sokağı soruyor, bilmiyorsun.', tr: 'Bilsem size söylerdim.', parca: ['If', 'I', 'knew,', 'I’d', 'tell', 'you.'], sahte: ['know,'],
        neden: 'Bilmiyorsun; tersini hayal ediyorsun: {if I knew} + {I’d tell}.', ipucu: ['Biliyor musun? Hayır. O zaman fiil bir adım geri.', '{know, knew, known}: ikincisi.'] },
      { id: 'n3', tur: 'sec', durum: 'Denizden çıktın, rüzgâr esiyor, havlun yok.', cumle: 'I wish I ___ a towel.',
        secenek: ['had', ['have', '{wish} gerçeği bir adım geri iter: {had}.'], ['would have', 'Kendi durumun için {wish} yanında {would} gelmez.']],
        tr: 'Keşke havlum olsa.', neden: 'Havlun şu an yok, “keşke olsa” diyorsun. {I wish} gerçeği bir adım geri iter: {have} → {had}.', ipucu: ['Gerçek: {I don’t have a towel.}', '{wish} yanında fiil hangi yöne kayar?'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'be', durum: 'Arkadaşın patronuna kızgın bir e-posta yazmış, göndermek üzere. Öğüt veriyorsun.', cumle: 'If I ___ you, I wouldn’t send that.', cevap: ['were', 'was'],
        tani: { am: 'Sen o değilsin, durum hayalî. {am} yerine {were}.', 'would be': '{would} yalnızca ana yarıda durur: {were}.' },
        tr: 'Yerinde olsam onu göndermezdim.', neden: 'Yerleşik öğüt kalıbı: {If I were you}.', ipucu: ['“Yerinde olsam ...” kalıbı.', '{be} fiilinin {I} ile özel bir hayal biçimi var.'] },
      { id: 'n5', tur: 'sec', durum: 'Kerem seni kampa çağırıyor. O hafta sınavın var.', diyalog: [['Kerem', 'Come camping with us!'], ['Sen', 'I wish I ___!']],
        secenek: ['could', ['can', '{can} de bir adım geri kayar: {could}.'], ['would can', '{would} ile {can} yan yana gelmez; {wish} yanında {could} yeter.']],
        tr: 'Keşke gelebilsem!', neden: '“Keşke -ebilsem”: {I wish I could}. Nazik bir “hayır”.', ipucu: ['Gelebiliyor musun?', '{can}’in uzak biçimi.'] },
      { id: 'n6', tur: 'diz', durum: 'Küçük mutfağınızda birbirinize çarpıyorsunuz.', tr: 'Keşke daha büyük bir mutfağımız olsa.', parca: ['I wish', 'we', 'had', 'a bigger', 'kitchen.'], sahte: ['have'],
        neden: 'Gerçek: {we don’t have}. Keşke: {we had}.', ipucu: ['{I wish} yanında {have} mi, {had} mi?', 'Biçim geçmiş, ama şimdiden söz ediyorsun.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'work', fiil: 'not / work', durum: 'Pazarları çalışıyorsun ve arkadaşlarını göremiyorsun.', cumle: 'If I ___ on Sundays, I’d see my friends more.', cevap: ['didn’t work'],
        tani: { 'do not work': 'Pazarları çalışıyorsun; tersini hayal ediyorsun. {don’t} → {didn’t}.', 'would not work': '{would} yalnızca ana yarıda durur: {didn’t work}.' },
        tr: 'Pazarları çalışmasam arkadaşlarımı daha çok görürdüm.', neden: 'Gerçek: {I work}. Tersi: {If I didn’t work}.', ipucu: ['Gerçekte çalışıyorsun. Olumsuzunu hayal et.', '{don’t} bir adım geri kayınca?'] },
      { id: 'n8', tur: 'sec', durum: 'Araban var ve yağmurda bekleyen komşunu görüyorsun.', cumle: 'I’m glad I ___ a car. Get in, I’ll take you home!',
        secenek: ['have', ['had', '{I’m glad} gerçeği sever. Araban var: {have}.'], ['having', '{I’m glad I} ardından çekimli fiil gelir.']],
        tr: 'İyi ki arabam var. Atla, seni eve bırakayım!', neden: '{I’m glad} gerçeği olduğu gibi söyler. {I wish} onu tersine çevirirdi.', ipucu: ['Araban gerçekten var mı?', '{glad} mi, {wish} mi yazıyor?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'speak', durum: 'Nora sokaktaki yaşlı bir teyzeyle konuşamadığına üzülüyor.', diyalog: [['Nora', 'She was so sweet, but we couldn’t talk. I wish I ___ Turkish!'], ['Sen', 'I’ll teach you a few words.']], cevap: ['spoke', 'could speak'],
        tani: { speak: '{wish} gerçeği bir adım geri iter: {spoke}.', 'would speak': 'Kendi durumu için {wish} yanında {would} gelmez: {spoke}.', 'had spoken': 'Bu geçmişe duyulan pişmanlık olurdu (Ünite 40). Şu an bilmiyor: {spoke}.' },
        tr: 'Çok tatlıydı ama konuşamadık. Keşke Türkçe bilsem!', neden: 'Gerçek: {I don’t speak Turkish}. Keşke: {I spoke}.', ipucu: ['Şu anki bir eksiklik. {speak} fiilinin ikinci biçimi?'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'you / would / do', durum: 'İki ev arasında kaldın, Sam’e danışıyorsun.', diyalog: [['Sen', 'What ___ if you were me?'], ['Sam', 'I’d take the flat with the balcony.']], cevap: ['would you do'],
        tani: { 'will you do': '{if you were me}: Sam sen değil. Ana yarı {would} ister.', 'do you do': 'Bu “ne iş yaparsın” demek. {would you do}.' },
        tr: 'Yerimde olsan ne yapardın?', neden: 'Sam sen değil, yani durum hayal. {if} yarısı {were} alınca ana yarı {would} ile sorulur.', ipucu: ['{were} hayal dünyasını açtı.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Ece mesajlaşırken iki arkadaşı iki ayrı şey yazdı.', diyalog: [['Kerem', 'I’m glad you’re coming!'], ['Mina', 'I wish you were coming!']],
        secenek: ['Kerem’in partisine geliyor, Mina’nınkine gelmiyor.', ['İkisinin de partisine geliyor.', '{I wish you were coming} gerçeğin tersini söyler: Ece gelmiyor ve Mina üzgün.'], ['Mina’nın partisine dün gelmiş.', '{were} burada geçmiş değil. {wish} yanında şu anki hayal.']],
        tr: 'Kerem: İyi ki geliyorsun! Mina: Keşke gelsen!', neden: '{glad} + gerçek, {wish} + gerçeğin tersi.', ipucu: ['Hangisi üzgün?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora şikâyet ediyor. Ona katıl: iki “keşke” söyle, bir “olsa ne yapardım” ekle, sonunda iyi giden bir şeyi {I’m glad} ile an.', diyalog: [['Nora', 'I wish I had a normal boss. And I wish it weren’t Monday!'], ['Sen', '...']],
        olcut: ['{I wish} + past simple.', '{If} yarısında {would} yok.', '{I’m glad} gerçeği olduğu gibi söylüyor.'], ornek: 'Me too! I wish I had your sense of humour. I wish my bus came on time. If I had a car, I’d drive us both to the sea right now. But I’m glad we have coffee!' },
      { id: 'o5', tur: 'sec', durum: 'Ofisin penceresi yok, herkes şikâyetçi.', diyalog: [['Ece', 'It’s so dark in here.'], ['Sen', 'I know. If there ___ a window, everyone would be happier.']],
        secenek: ['were', ['is', '{would} ana yarıda: hayal. {is} bir adım geri kayar.'], ['would be', '{would} yalnızca ana yarıda durur.']],
        tr: 'Biliyorum. Bir pencere olsa herkes daha mutlu olurdu.', neden: 'Gerçek: {there isn’t}. Hayal: {if there were} ({was} da duyulur).', ipucu: ['Pencere var mı? {be} hayalde hangi biçimi alıyordu?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: 'not / have to', durum: 'Cumartesi günü herkes denize gidiyor, sen çalışıyorsun.', diyalog: [['Sam', 'We’re all going to the beach. What about you?'], ['Sen', 'I wish I ___ work on Saturday.']], cevap: ['didn’t have to'],
        tani: { 'do not have to': '{wish} geri iter: {don’t} → {didn’t have to}.', 'must not': '{mustn’t} yasak bildirir. “Zorunda olmasam”: {didn’t have to}.', 'would not have to': 'Kendi durumun için {wish} yanında past gelir: {didn’t have to}.' },
        tr: 'Keşke cumartesi çalışmak zorunda olmasam.', neden: 'Gerçek: {I have to work}. Keşke: {I didn’t have to}.', ipucu: ['Gerçekte çalışmak zorundasın. Olumsuzunu geri kaydır.'] },
      { id: 'o7', tur: 'diz', durum: 'Pencereden yağmuru izliyorsunuz.', tr: 'Hava bu kadar kötü olmasa yürüyüşe çıkardık.', parca: ['If', 'the weather', 'weren’t', 'so bad,', 'we’d', 'go', 'for a walk.'], sahte: ['isn’t'],
        neden: 'Gerçek: {it is bad}. Hayal: {if it weren’t}.', ipucu: ['{isn’t} bir adım geri kayınca ne olur?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Üç “keşke” seç: evinle, becerilerinle, zamanınla ilgili. Her birinden sonra “olsa ne yapardım”ı söyle.',
        olcut: ['{I wish} + past simple.', '{If I had / knew / were ...} + {would}.', 'Hepsi şu anki gerçeğin tersi.'], ornek: 'I wish I had a balcony. If I had one, I’d grow tomatoes. I wish I could dance. If I could dance, I’d go to every wedding! I wish I didn’t live so far from my parents. If I lived closer, I’d have breakfast with them on Sundays.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşın üç konuda kararsız: saçını kestirmek, eski sevgilisine yazmak, bir kedi sahiplenmek. Her biri için {If I were you} ile öğüt ver ve nedenini söyle.', kariyer: 'Bir iş arkadaşın üç konuda kararsız: zam istemek, sunumu İngilizce yapmak, izne çıkmak. Her biri için {If I were you} ile öğüt ver ve nedenini söyle.',
        olcut: ['Üç kez {If I were you, I’d / I wouldn’t}.', 'Her öğüdün bir nedeni var.', 'Emir gibi değil, dostça duyuluyor.'], ornek: 'If I were you, I’d ask for more money. You work harder than anyone. If I were you, I’d do the presentation in English, but I’d practise a lot. I wouldn’t worry about small mistakes. And if I were you, I’d take that holiday now, before the summer rush!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir gününü ters çevir. Önce {I’m glad} ile iyi giden üç şeyi söyle, sonra {I wish} ile değişmesini istediğin iki şeyi. Hangisi daha kolay geldi?',
        olcut: ['{glad} yanında gerçek, {wish} yanında past.', '{I wish I would} kullanmadım.', 'Biri iş, biri ev hayatıyla ilgili.'], ornek: 'I’m glad I have good neighbours. I’m glad my work is near my home. I’m glad it’s spring. I wish my flat were warmer. I wish I didn’t have so many meetings. It’s easier to be glad!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Kartpostallarda {Wish you were here!} yazar; şarkılarda {If I were ...} çok geçer. Bir örnek bul. Gerçek ne, hayal ne? Sonra uzaktaki birine üç satırlık bir kart yaz.',
        olcut: ['Kısa bir gerçek örnek buldum.', 'Arkasındaki gerçeği söyledim.', 'Kartımda bir {wish}, bir {if} var.'], ornek: 'Wish you were here! The truth is: you aren’t here. My card: Dear Mina, the sea is warm and the food is great. I wish you were here! If you were here, we’d swim all day.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'If I ___ rich, I’d still take the bus. I love it!', secenek: ['were', ['am', '{I’d} ana yarıda: hayal. {am} yerine {were}.'], ['would be', '{would} yalnızca ana yarıda durur.'], ['be', '{be} çekimlenmeli: {were}.']], tr: 'Zengin olsam yine otobüse binerdim. Bayılıyorum!', neden: 'Gerçek: zengin değilim. Hayal: {if I were} ({was} da duyulur).' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'know', cumle: 'I wish I ___ the answer, but I don’t.', cevap: ['knew'], tani: { know: '{wish} gerçeği geri iter: {knew}.', 'would know': '{wish} yanında kendi durumun için {would} gelmez: {knew}.' }, tr: 'Keşke cevabı bilsem ama bilmiyorum.', neden: '{but I don’t}: gerçek. Keşke: {I knew}.' },
      { id: 'h3', tur: 'sec', cumle: 'Our dog wishes he ___ sit at the table with us.', secenek: ['could', ['can', '{can} de geri kayar: {could}.'], ['would can', '{would} ile {can} yan yana gelmez.'], ['is able', '{able} ardından {to} gerekir; {wish} yanında da past gelir.']], tr: 'Köpeğimiz keşke bizimle masaya oturabilsem diyor.', neden: '{wishes he could}: “keşke -ebilsem”.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'eat', fiil: 'not / eat', cumle: 'If you ___ so late, you’d sleep better.', cevap: ['didn’t eat'], tani: { 'do not eat': '{you’d} ana yarıda: hayal. {don’t} → {didn’t}.', 'would not eat': '{would} yalnızca ana yarıda durur: {didn’t eat}.' }, tr: 'Bu kadar geç yemesen daha iyi uyurdun.', neden: 'Gerçek: geç yiyorsun. Tersi: {if you didn’t eat}.' },
      { id: 'h5', tur: 'sec', cumle: 'This street is so noisy! I wish there ___ so many cars.', secenek: ['weren’t', ['aren’t', '{wish} gerçeği geri iter: {weren’t}.'], ['wouldn’t be', 'Bir durum için {wish} yanında past gelir.'], ['didn’t be', '{be} olumsuzunu {didn’t} ile kurmaz.']], tr: 'Bu sokak çok gürültülü! Keşke bu kadar çok araba olmasa.', neden: 'Gerçek: {there are}. Keşke: {there weren’t}.' },
      { id: 'h6', tur: 'diz', tr: 'Yerinde olsam ona gerçeği söylerdim.', parca: ['If', 'I were you,', 'I’d', 'tell him', 'the truth.'], sahte: ['I am you,'], neden: 'Öğüt: {If I were you} + {I’d}.' }
    ],

    uret: [
      function () {
        var d = durum(), t = {};
        t[d[1] === 'be' ? 'am' : d[1]] = 'Gerçeğin tersini hayal ediyorsun. Fiil bir adım geri: {' + d[2] + '}.';
        t['would ' + d[1]] = '{would} yalnızca ana yarıda durur: {' + d[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: d[1], tani: t, cumle: d[0] + ' If I ___ ' + d[3] + ', ' + d[4] + '.', cevap: d[9] ? [d[2], d[9]] : [d[2]], tr: d[5] + ' ' + d[6] + ' ' + d[7] + '.', neden: 'Şu anki gerçeğin tersi: {if I ' + d[2] + '}.' };
      },
      function () {
        var d = durum(), t = {};
        t[d[1] === 'be' ? 'am' : d[1]] = '{wish} gerçeği bir adım geri iter: {' + d[2] + '}.';
        t['would ' + d[1]] = 'Kendi durumun için {wish} yanında {would} gelmez: {' + d[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: d[1], tani: t, cumle: d[0] + ' I wish I ___ ' + d[3] + '.', cevap: d[9] ? [d[2], d[9]] : [d[2]], tr: d[5] + ' ' + d[8], neden: '“Keşke” + şu an: {I wish I ' + d[2] + '}.' };
      },
      function () {
        var d = durum(), y = d[1] === 'be' ? 'am' : d[1];
        return { tur: 'sec', cumle: d[0] + ' I wish I ___ ' + d[3] + '.',
          secenek: [d[2], [y, '{wish} gerçeği bir adım geri iter: {' + d[2] + '}.'], ['would ' + d[1], 'Kendi durumun için {wish} yanında {would} gelmez.'], ['will ' + d[1], '{wish} şu anki gerçeğin tersini kurar, geleceği değil.']],
          tr: d[5] + ' ' + d[8], neden: '{I wish} + past simple, anlam şimdi.' };
      }
    ]
  });
})();
