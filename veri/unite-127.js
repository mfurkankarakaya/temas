/* Ünite 127: in, on, at: zaman ve yer dışındaki kalıplar */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] in, on, at kalıpları */
  var G1 = {
    gunluk: [['My phone died ___ the rain.', 'in', 'on', 'Yağmur seni sarar: {in the rain}.', 'at', 'Yağmur bir nokta değil: {in the rain}.', 'Telefonum yağmurda bozuldu.'], ['Is there anything good ___ TV tonight?', 'on', 'in', 'Yayın {on} alır: {on TV}.', 'at', 'Yayın {on} alır: {on TV}.', 'Bu akşam televizyonda güzel bir şey var mı?'], ['She started singing ___ the age of three.', 'at', 'in', 'Yaş ölçekte bir nokta: {at the age of}.', 'on', 'Yaş ölçekte bir nokta: {at the age of}.', 'Üç yaşında şarkı söylemeye başladı.'], ['The neighbours are ___ holiday. It’s so quiet!', 'on', 'in', 'Süren hâl: {on holiday}.', 'at', 'Süren hâl: {on holiday}.', 'Komşular tatilde. Ne kadar sessiz!']],
    kariyer: [['He’s ___ the phone. Can you wait?', 'on', 'in', '{on the phone}: telefonla konuşuyor.', 'to', 'Kalıp {on the phone}.', 'Telefonda. Bekleyebilir misiniz?'], ['Please write your answers ___ English.', 'in', 'with', 'Dil {in} alır: {in English}.', 'on', 'Dil {in} alır: {in English}.', 'Cevaplarınızı lütfen İngilizce yazın.'], ['The train travels ___ 300 kilometres an hour.', 'at', 'in', 'Hız ölçekte bir nokta: {at}.', 'on', 'Hız ölçekte bir nokta: {at}.', 'Tren saatte 300 kilometre hızla gidiyor.'], ['Is the manager ___ a business trip?', 'on', 'in', 'Gezi süren bir hâl: {on a trip}.', 'at', 'Gezi süren bir hâl: {on a trip}.', 'Müdür iş gezisinde mi?']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] kalıbı yaz */
  var G2 = [['Call the firefighters! The car’s ___!', '? / fire', ['on fire'], 'in fire', 'Süren hâl: {on fire}.', 'İtfaiyeyi arayın! Araba yanıyor!'], ['Cats can see ___.', 'the / dark', ['in the dark'], 'at the dark', 'Karanlık seni sarar: {in the dark}.', 'Kediler karanlıkta görebilir.'], ['They met on Monday and by Friday they were ___.', '? / love', ['in love'], 'on love', 'Duygunun içinde: {in love}.', 'Pazartesi tanıştılar, cuma günü âşıktılar.'], ['Sorry! I didn’t do it ___.', '? / purpose', ['on purpose'], 'by purpose', 'Kalıp {on purpose}.', 'Özür dilerim! Bilerek yapmadım.'], ['How do you say “kedi” ___?', '? / Spanish', ['in Spanish'], 'with Spanish', 'Dil {in} alır.', '“Kedi” İspanyolcada nasıl denir?']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] karışan komşular */
  var G3 = [['I’m ___ a bad mood today. Don’t talk to me.', 'in', 'on', 'Duygunun içinde: {in a bad mood}.', 'at', 'Duygunun içinde: {in a bad mood}.', 'Bugün keyfim yok. Benimle konuşma.'], ['The whole factory went ___ strike.', 'on', 'in', 'Süren hâl: {on strike}.', 'to', 'Kalıp {go on strike}.', 'Bütün fabrika greve gitti.'], ['Can we pay ___ euros?', 'in', 'on', 'Para birimi {in} alır: {in euros}.', 'at', 'Para birimi {in} alır: {in euros}.', 'Avro ile ödeyebilir miyiz?'], ['I read about it ___ the internet.', 'on', 'at', 'Yayın ve ağ {on} alır: {on the internet}.', 'to', 'Yayın ve ağ {on} alır: {on the internet}.', 'Bunu internette okudum.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 127,
    slogan: 'Yağmurda, telefonda, on sekiz yaşında',
    kesif: {
      tur: 'esle',
      giris: 'Bu kalıplarda saat de yok, adres de. Sahneyi oku, onu anlatan cümleyi bul. **Hava, hâl, hız** hangi edatı çekiyor?',
      ciftler: [
        ['Şemsiyen evde. Gömleğin sırtına yapıştı.', 'We walked home in the rain.', 'Hava seni sarıyor, içindesin: in the rain, in the sun, in the dark.'],
        ['Kulağında ahize, el kol oynatıyor, seni duymuyor.', 'She’s on the phone.', 'Cihaz ve yayın on: on the phone, on TV, on the internet.'],
        ['Masada bavul, kapıda “iki hafta kapalıyız” yazısı.', 'They’re on holiday.', 'Süren hâller on: on holiday, on strike, on fire.'],
        ['Direksiyonda dede, arkasında kırk araba, hepsi kornada.', 'He’s driving at thirty kilometres an hour.', 'Ölçekteki nokta at: hız, sıcaklık, yaş.'],
        ['Mum ışığı, iki tabak, sekiz dakikadır göz göze.', 'They’re in love.', 'Bir duygunun içinde olmak in: in love, in a bad mood.']
      ],
      sonuc: '{in}: seni **saran** hava, duygu, dil ({in the rain, in love, in English}). {on}: **süren hâl** ve yayın ({on holiday, on the phone, on TV}). {at}: ölçekteki **nokta** ({at 100 km/h, at the age of six}).'
    },
    ogren: {
      sezdir: 'Yağmurda yürürken yağmur seni sarar: {in the rain}. Tatil bir ray gibidir, üstünde gidersin: {on holiday}. Hız göstergesinde ibre bir noktada durur: {at ninety}. Bunlar kural kadar kesin değil ama akılda tutmaya yeter. Gerisi kalıp: tekrar tekrar gördükçe yerleşir.',
      mantik: [
        'Ayırt eden soru: **Sarıyor mu, sürüyor mu, ölçüyor mu?** Seni saran ortam {in}: yağmur, güneş, karanlık. İçinde ilerlediğin süreç ya da yayın {on}: tatil, grev, televizyon. Ölçekte okuduğun sayı {at}: yaş, hız, derece. {in cash, on purpose} gibi uymayanları cümlesiyle öğren.',
        '{in}: {in the rain / sun / dark / shade, in English, in love, in a hurry, in cash, in my opinion}. {on}: {on holiday, on a trip, on the phone, on TV, on the radio, on fire, on a diet, on strike, on purpose}.',
        '{at}: ölçekteki yer. {at the age of ten, at 120 kilometres an hour, at 100 degrees, at a good price}. Türkçedeki “-de” her yerde aynı olduğu için bu kalıplar kolay karışır.'
      ],
      kurulum: [
        ['Hava, ışık', 'in the rain, in the dark', 'in + the + hava'],
        ['Dil, duygu', 'in English, in love', 'in + dil, duygu'],
        ['Süren hâl', 'on holiday, on fire', 'on + hâl'],
        ['Yayın, cihaz', 'on TV, on the phone', 'on + yayın'],
        ['Ölçek', 'at 90 km/h, at the age of six', 'at + hız, yaş, sıcaklık']
      ],
      kullanim: [
        { ad: 'Hava ve ışık', ac: 'Seni saran her şey {in}: yağmur, güneş, karanlık.', gunluk: [['Don’t read in the dark!', 'Karanlıkta kitap okuma!']], kariyer: [['They worked in the rain all day.', 'Bütün gün yağmurda çalıştılar.']] },
        { ad: 'Yayın ve cihaz', ac: 'Televizyon, radyo, telefon, internet {on}.', gunluk: [['There’s nothing on TV tonight.', 'Bu akşam televizyonda bir şey yok.']], kariyer: [['She’s on the phone with a client.', 'Bir müşteriyle telefonda.']] },
        { ad: 'Süren hâller', ac: 'Tatil, gezi, diyet, grev, yangın {on}.', gunluk: [['My uncle’s on a diet again.', 'Dayım yine diyette.']], kariyer: [['The boss is on a business trip.', 'Patron iş gezisinde.']] },
        { ad: 'Dil ve ödeme', ac: 'Hangi dilde, neyle? {in English, in cash}.', gunluk: [['How do you say it in English?', 'Bu İngilizcede nasıl söylenir?']], kariyer: [['Can I pay in cash?', 'Nakit ödeyebilir miyim?']] },
        { ad: 'Yaş, hız, ısı', ac: 'Ölçekte bir nokta gösterirsin: {at}.', gunluk: [['She learned to swim at the age of sixty.', 'Yüzmeyi altmış yaşında öğrendi.']], kariyer: [['The machine works at eighty degrees.', 'Makine seksen derecede çalışır.']] }
      ],
      yazim: [
        ['on purpose / by mistake', 'Bile bile on purpose. İstemeden by mistake, by accident. by kalıpları sonraki ünitede.'],
        ['pay in cash / pay cash', 'İkisi de olur. Kart ise by card ile.']
      ],
      tuzaklar: [
        { yanlis: 'I saw it in TV.', dogru: 'I saw it on TV.', neden: '“Televizyonda” deyince kutunun içi gelir akla. Yayın {on}: {on TV, on the radio}.' },
        { yanlis: 'We’re in holiday next week.', dogru: 'We’re on holiday next week.', neden: 'Tatil süren bir hâl: {on holiday}. {on a trip, on a tour} da aynı aile.' },
        { yanlis: 'Say it with English, please.', dogru: 'Say it in English, please.', neden: '“İngilizceyle” değil, İngilizcenin içinde konuşursun: {in English}.' },
        { yanlis: 'He left school in the age of fifteen.', dogru: 'He left school at the age of fifteen.', neden: 'Yaş bir ölçekteki nokta: {at the age of}. {in his teens} ise geniş dönem.' },
        { yanlis: 'In my idea, this film’s too long.', dogru: 'In my opinion, this film’s too long.', neden: '“Bence” için kalıp {in my opinion}. Günlükte yalnızca {I think} yeter.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Mina kapıyı aralayıp parmağını dudağına götürdü. Ne dedi?', dinle: 'Shh! The boss is on the phone.',
        secenek: ['Patron telefonda konuşuyor.', ['Patronun telefonu masanın üstünde.', 'Telefonun yeri olsaydı {The phone’s on the table} derdi. Burada patron konuşuyor.'], ['Patron telefonunu kaybetmiş.', '{lose} yok. {on the phone}: konuşma sürüyor.']],
        tr: 'Şşş! Patron telefonda.', neden: '{on the phone}: o sırada telefonla konuşmak. {on the internet} de yayın ailesinden.', ipucu: ['Neden susman gerekiyor?', 'Patron telefonun üstüne oturmuyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Kerem çocuklara ders çalıştırırken ampul patladı. Kimse kıpırdamıyor.', cumle: 'I can’t write ___ the dark!',
        secenek: ['in', ['on', 'Karanlık seni sarar, içindesin: {in the dark}.'], ['at', 'Karanlık bir nokta değil, her yerde: {in the dark}.']],
        tr: 'Karanlıkta yazamıyorum!', neden: 'Saran hava ve ışık: {in the dark, in the sun, in the rain}.', ipucu: ['Karanlık her yanını kapladı.', 'Yağmur ve güneşle aynı aile.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'holiday', fiil: '? / holiday', durum: 'Otomatik cevap mesajı. Ece’nin palmiyeli bir fotoğrafı da var.', cumle: 'Hello! I’m ___ until Monday.', cevap: ['on holiday'],
        tani: { 'in holiday': 'Süren hâl: {on holiday}.', 'at holiday': 'Süren hâl: {on holiday}.', 'on the holiday': '{the} girmez: {on holiday}.' },
        tr: 'Merhaba! Pazartesiye kadar tatildeyim.', neden: 'Tatil süren bir hâl: {on holiday}. {on a trip} de öyle.', ipucu: ['Tatil bir ray gibi: üstünde gidiyorsun.', 'İki kelime, {the} yok.'] },
      { id: 'n4', tur: 'diz', durum: 'Komşunun mutfağından duman yükseliyor. Sam telefona sarıldı.', tr: 'İmdat! Fırınım yanıyor!', parca: ['Help!', 'My oven’s', 'on', 'fire!'], sahte: ['in', 'at'],
        neden: '{on fire}: “alev almış, yanıyor”.', ipucu: ['Yanmak süren bir hâl. Tatil hangi edatı alıyordu?', '{the} yok, iki kelimelik kalıp.'] },
      { id: 'n5', tur: 'sec', durum: 'Nora komik bir ses çıkarıp kelimeyi elleriyle anlatmaya çalışıyor.', cumle: 'I know the word ___ French, but not in English!',
        secenek: ['in', ['with', '“Fransızcayla” değil. Dil {in} alır: {in French}.'], ['on', 'Dil {in} alır: {in French}.']],
        tr: 'Kelimeyi Fransızca biliyorum, İngilizcesini bilmiyorum!', neden: '“Fransızcada” derken dil seni saran bir ortam gibidir. Diller {in} alır: {in French}.', ipucu: ['Cümlenin sonundaki dile bak: hangi edatı almış?', 'Türkçedeki ek seni şaşırtmasın.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'age', fiil: 'the / age', durum: 'Müzede Mozart’ın portresinin önündesiniz. Kemanı minicik.', cumle: 'He played for the king ___ six.', cevap: ['at the age of'],
        tani: { 'in the age of': 'Yaş ölçekte bir nokta: {at the age of}.', 'on the age of': 'Yaş ölçekte bir nokta: {at the age of}.', 'at age of': '{the} gerekir: {at the age of six}.', 'at the age': '{of} eksik: {at the age of six}.' },
        tr: 'Altı yaşında kral için çaldı.', neden: 'Yaş bir ölçekteki nokta: {at the age of} + sayı.', ipucu: ['Dört kelimelik kalıp, içinde {of} var.', 'İbre altıyı gösteriyor.'] },
      { id: 'n7', tur: 'sec', durum: 'Otoyolda polis arabayı durdurdu. Sürücü gömleğini düzeltiyor.', cumle: 'Sir, you were driving ___ 160 kilometres an hour!',
        secenek: ['at', ['in', 'Hız göstergesinde ibre bir noktada durur: {at 160}.'], ['with', '“160’la gidiyordu” deriz. İngilizcede ölçek {at} alır.']],
        tr: 'Beyefendi, saatte 160 kilometreyle gidiyordunuz!', neden: 'Hız, ısı, yaş, fiyat ölçeği: {at}.', ipucu: ['Hız göstergesine bak.', 'Türkçede “-yle”, İngilizcede ölçekte bir nokta.'] },
      { id: 'n8', tur: 'diz', durum: 'Ali’nin kravatı çorbanın içinde. Karşısındaki Mina’ya bakıyor.', tr: 'Sanırım âşığım.', parca: ['I think', 'I’m', 'in', 'love.'], sahte: ['at', 'on'],
        neden: 'Bir duygunun içinde olmak: {in love}. {in a good mood} da öyle.', ipucu: ['Duygu seni sarmış.', 'İki kelimelik kalıp, {the} yok.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'cash', fiil: '? / cash', durum: 'Kasiyer kart makinesini gösterdi: kırmızı ışık yanıyor. Sen cüzdanını açıyorsun.', diyalog: [['Kasiyer', 'Sorry, the machine isn’t working.'], ['Sen', 'No problem. I’ll pay ___.']], cevap: ['in cash', 'cash'],
        tani: { 'with cash': 'Duyulur, ama kalıp {in cash}.', 'by cash': '{by card}, ama {in cash}.', 'on cash': 'Kalıp {in cash}.' },
        tr: 'Sorun değil. Nakit öderim.', neden: '{pay in cash}, {pay by card}: iki ödeme, iki edat.', ipucu: ['Kartta {by} vardı. Nakitte başka bir edat.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Filmden çıktınız. İkisi de aynı sahneyi konuşuyor, biri kızgın.', diyalog: [['Deniz', 'He broke the window on purpose.'], ['Ali', 'He broke the window by accident.']],
        secenek: ['Deniz bilerek kırdı diyor, Ali istemeden kırdı diyor.', ['Ali bilerek kırdı diyor, Deniz istemeden kırdı diyor.', '{on purpose}: bile bile. Bunu söyleyen Deniz.'], ['İkisi de camın sağlam olduğunu söylüyor.', '{broke the window} iki cümlede de var: cam kırık.']],
        tr: 'Deniz: Camı bilerek kırdı. Ali: Camı kazayla kırdı.', neden: 'Tek kalıp, suçlu ya da masum.', ipucu: ['Hangisi mahkemede daha uzun ceza ister?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'TV', fiil: '? / TV', durum: 'Kayınpeder kumandayı arıyor. Maçın başlamasına üç dakika var.', diyalog: [['Baba', 'What time’s the match?'], ['Kerem', 'Eight o’clock. It’s ___.']], cevap: ['on TV', 'on the TV'],
        tani: { 'in tv': 'Yayın {on}: {on TV}.', 'at tv': 'Yayın {on}: {on TV}.', 'in the tv': '{in the TV} kutunun içinde demek! Yayın: {on TV}.' },
        tr: 'Sekizde. Televizyonda.', neden: 'Maç televizyonun içinde değil, yayında. Yayınlar {on} alır: {on TV, on the radio}.', ipucu: ['Kutunun içi değil, ekrandaki yayın.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sana telefon ediyor. En garip tatilini anlat: hava nasıldı, kiminle hangi dilde konuştun, neyle ödedin?', diyalog: [['Nora', 'What was the strangest one?'], ['Sen', '...']], 
        olcut: ['Bir hava ya da ışık: {in the rain, in the dark}.', 'Bir {on holiday, on TV, on the phone}.', 'Bir {in English} ya da {in cash}.'], ornek: 'I was on holiday in a tiny village. We got lost in the dark, and nobody spoke English. I talked to a goat in Turkish. It listened! The hotel wanted us to pay in cash, but we only had cards. So we washed plates for two hours. In my opinion, it was our best holiday. Later I saw the goat on TV.' },
      { id: 'o5', tur: 'sec', durum: 'Kapının önünde grevci işçiler çay dağıtıyor. Otobüs yok.', diyalog: [['Turist', 'Where are all the buses?'], ['İşçi', 'Sorry! The drivers are ___ strike.']],
        secenek: ['on', ['in', 'Süren hâl: {on strike}. Tatil ve diyet gibi.'], ['at', 'Kalıp {on strike}: “grevde”.']],
        tr: 'Kusura bakmayın! Şoförler grevde.', neden: '{on strike}: süren bir hâl. {go on strike}: greve gitmek. Haberlerde çok geçer.', ipucu: ['{on holiday, on a diet} ailesinden.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'diet', fiil: 'a / diet', durum: 'Doktor dondurma dolu alışveriş arabasına bakıyor. Sen kızardın.', diyalog: [['Doktor', 'I thought you were ___!'], ['Sen', 'I am. This is for the cat.']], cevap: ['on a diet'],
        tani: { 'in a diet': 'Süren hâl: {on a diet}.', 'at a diet': 'Süren hâl: {on a diet}.', 'on diet': '{a} gerekir: {on a diet}.' },
        tr: 'Diyette olduğunu sanıyordum! — Öyleyim. Bu kedi için.', neden: 'Süren hâl: {on a diet}. {on holiday}dan farkı, araya {a} girer.', ipucu: ['Tatil ailesi, ama araya küçük bir kelime girer.'] },
      { id: 'o7', tur: 'diz', durum: 'Ece fırından çıkan pizzanın kutusunu okuyor.', tr: 'Kırk dakika boyunca iki yüz derecede pişirin.', parca: ['Cook it', 'at two hundred degrees', 'for forty', 'minutes.'], sahte: ['in two hundred degrees', 'during'],
        neden: 'Sıcaklık ölçekte bir nokta: {at 200 degrees}.', ipucu: ['İbre 200’ü gösteriyor. Süre ayrı bir kelime ister.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Televizyon haberi sun: tuhaf bir olay oldu. Bir inek, bir itfaiye arabası ve yağmur var. Haberi heyecanla anlat.', 
        olcut: ['En az iki {in}: {in the rain, in the dark, in love} gibi.', 'En az iki {on}: {on fire, on TV, on strike} gibi.', 'Bir {at}: hız, yaş ya da sıcaklık.'], ornek: 'Good evening! Tonight a cow drove a fire engine at ninety kilometres an hour. A small shop was on fire, but the firefighters were on strike. The cow was walking in the rain. She saw the smoke and ran to the garage. She put out the fire in the dark. The owner’s in love with her now. In his opinion, she’s a hero. She’ll be on TV again tomorrow, so don’t miss it.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına tatilden kartpostal yaz: hava, dil, yemek, bir telefon görüşmesi.', kariyer: 'Ofis dışı otomatik mesajını yaz: neredesin, ne zamana kadar, acil durumda ne yapmalılar?', 
        olcut: ['{on holiday} ya da {on a trip}.', 'Bir {in} kalıbı: hava, dil, duygu.', 'Bir {on the phone} ya da {on TV}.'], ornek: 'Hello! I’m on holiday until 10 August. I’m probably sitting in the shade with a cold drink. If it’s urgent, call Mina. She’s always on the phone, so try twice. You can write to her in English or in Turkish. If the office is on fire, call the fire department, not me. In my opinion, everything else can wait.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Güneş ile yağmur bir piknikte karşılaşıyor. İnsanlar hangisini seviyor, konuşsunlar.', 
        olcut: ['Bir {in the sun}, bir {in the rain}.', 'Bir {on holiday} ya da {on TV}.', 'Bir {at ... degrees}.'], ornek: 'Sun: Look, they’re all lying in the sun. They love me! Rain: At forty degrees they stop loving you. Sun: They go on holiday for me. Rain: They dance in the rain for me. I’ve seen it on TV. Sun: That’s only in films. Rain: Film people fall in love in the rain. Nobody falls in love at forty degrees. Sun: Let’s work together today. And there was a rainbow.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Etikette {Wash at 30 degrees}, sitede {available in English}, dükkânda {on sale} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Sarıyor mu, sürüyor mu, ölçüyor mu, söyledim.', 'Kendi etiketimi yazdım.'], ornek: 'My jumper says: Wash at 30 degrees. It’s a point on a scale. A website says: Now available in Turkish. Languages take in. A shop window says: Everything’s on sale! It’s a state. My own label for my brother: Handle with care. Never wake him up in the dark. Works best on holiday.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The children are playing ___ the snow. They’ve lost a glove.',  secenek: ['in', ['at', 'Kar seni sarar: {in the snow}.'], ['to', '{to} gidiş söyler. Karda oynamak: {in the snow}.']],  tr: 'Çocuklar karda oynuyor. Bir eldiven kaybettiler.', neden: 'Saran hava: {in the snow, in the rain, in the sun}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'purpose', fiil: '? / purpose', cumle: 'He didn’t fall. He did it ___!', cevap: ['on purpose'],  tani: { 'by purpose': '{by mistake}, ama {on purpose}.', 'with purpose': '“Bilerek” kalıbı {on purpose}.', 'in purpose': 'Kalıp {on purpose}.' },  tr: 'Düşmedi. Bilerek yaptı!', neden: '{on purpose}: bile bile. Tersi {by accident, by mistake}.' },
      { id: 'h3', tur: 'sec', cumle: 'I’m ___ a hurry! Where’s my other shoe?',  secenek: ['in', ['on', 'Kalıp {in a hurry}: acele seni sarmış.'], ['at', 'Kalıp {in a hurry}: “acelem var”.']],  tr: 'Acelem var! Öbür ayakkabım nerede?', neden: '{in a hurry, in a bad mood, in love}: içinde olduğun hâl. Acelen bitince {There’s no hurry}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'radio', fiil: 'the / radio', cumle: 'Listen! They’re playing our song ___!', cevap: ['on the radio'],  tani: { 'in the radio': 'Kutunun içi değil, yayın: {on the radio}.', 'at the radio': 'Yayın {on} alır: {on the radio}.', 'on radio': '{the} gerekir: {on the radio}. Televizyonda ise {on TV}.' },  tr: 'Dinle! Radyoda bizim şarkımız çalıyor!', neden: 'Yayınlar {on} alır: {on the radio, on TV, on the internet}.' },
      { id: 'h5', tur: 'sec', cumle: 'Water boils ___ 100 degrees.',  secenek: ['at', ['in', 'Isı ölçeğinde bir nokta: {at 100 degrees}.'], ['on', 'Isı ölçeğinde bir nokta: {at}.']],  tr: 'Su 100 derecede kaynar.', neden: 'Ölçekteki nokta: hız, ısı, yaş, fiyat {at} alır.' },
      { id: 'h6', tur: 'diz', tr: 'Gölgede oturalım.', parca: ['Let’s', 'sit', 'in', 'the shade.'], sahte: ['at', 'over'],  neden: 'Güneş ve gölge seni sarar: {in the shade}.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Saran hava ve duygu {in}, süren hâl ve yayın {on}, ölçekteki nokta {at}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Bu kalıplar tek parça: {on fire, in love, on purpose, in the dark}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Kelimeye değil sahneye bak: aynı isim bile başka edat isteyebilir.' };
      }
    ]
  });
})();
