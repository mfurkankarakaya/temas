/* Ünite 27: could (do) ve could have (done) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* Olabilirdi ama olmadı: [ne yaptın, fiil, devamı, ne yaptın TR, -ebilirdin TR] */
  var KACAN = {
    gunluk: [['Why did you take a taxi?', 'come', 'with us', 'Neden taksiye bindin?', 'Bizimle gelebilirdin.'], ['Why did you stay in a hotel?', 'stay', 'with me', 'Neden otelde kaldın?', 'Benimle kalabilirdin.'], ['Why did you walk in the rain?', 'take', 'my umbrella', 'Neden yağmurda yürüdün?', 'Şemsiyemi alabilirdin.'], ['Why did you eat alone?', 'call', 'me', 'Neden tek başına yedin?', 'Beni arayabilirdin.']],
    kariyer: [['Why did you do everything alone?', 'ask', 'for help', 'Neden her şeyi tek başına yaptın?', 'Yardım isteyebilirdin.'], ['Why did you print fifty pages?', 'send', 'the file', 'Neden elli sayfa yazdırdın?', 'Dosyayı gönderebilirdin.'], ['Why did you drive to Ankara?', 'meet', 'them online', 'Neden Ankara’ya kadar araba kullandın?', 'Onlarla çevrimiçi görüşebilirdin.'], ['Why did you wait outside?', 'use', 'my office', 'Neden dışarıda bekledin?', 'Benim ofisimi kullanabilirdin.']]
  };
  /* Ucuz atlatılanlar */
  var UCUZ = [['Kerem fell off the ladder. He was lucky. He', 'break', 'his leg', 'Kerem merdivenden düştü. Şanslıydı. Bacağını kırabilirdi.'], ['Mina left the oven on all day. She', 'burn', 'the house down', 'Mina fırını bütün gün açık bırakmış. Evi yakabilirdi.'], ['Deniz left his bag on the bus. He', 'lose', 'everything', 'Deniz çantasını otobüste unutmuş. Her şeyini kaybedebilirdi.'], ['Ece didn’t see the red light. She', 'hit', 'someone', 'Ece kırmızı ışığı görmemiş. Birine çarpabilirdi.']];
  var ONERI = [['go', 'to the cinema', 'Sinemaya gidebiliriz.'], ['order', 'a pizza', 'Pizza söyleyebiliriz.'], ['play', 'cards', 'Kâğıt oynayabiliriz.'], ['cook', 'something new', 'Yeni bir şey pişirebiliriz.'], ['invite', 'Nora', 'Nora’yı çağırabiliriz.'], ['take', 'a boat trip', 'Tekne gezisi yapabiliriz.']];

  T.unite({
    no: 27,
    slogan: 'Olabilir, olabilirdi',
    kesif: {
      tur: 'tablo',
      giris: 'Bir seçenek hâlâ önünde mi, yoksa kaçtı mı? Zamanı değiştir ve {could}’dan sonrasına bak.',
      gruplar: [['Sahne', ['Akşam planı', 'Konaklama', 'Yorgunluk']], ['Zaman', ['Önümüzde', 'Geride kaldı']]],
      kur: function (s) {
        return [
          [{ durum: 'Akşam daha başlamadı.', parca: ['We ', ['could go', 'p-be'], ' to the cinema tonight.'], tr: 'Bu akşam sinemaya gidebiliriz.' }, { durum: 'Akşam bitti, evde oturdunuz.', parca: ['We ', ['could have gone', 'p-ing'], ' to the cinema last night.'], tr: 'Dün akşam sinemaya gidebilirdik.' }],
          [{ durum: 'Haftaya İzmir’e gidiyorsun.', parca: ['You ', ['could stay', 'p-be'], ' with Ece.'], tr: 'Ece’de kalabilirsin.' }, { durum: 'Otele para verip döndün.', parca: ['You ', ['could have stayed', 'p-ing'], ' with Ece.'], tr: 'Ece’de kalabilirdin.' }],
          [{ durum: 'Şu anda gözlerin kapanıyor.', parca: ['I’m so tired, I ', ['could sleep', 'p-be'], ' for a week.'], tr: 'O kadar yorgunum ki bir hafta uyuyabilirim.' }, { durum: 'Geçen cumaydı.', parca: ['I was so tired, I ', ['could have slept', 'p-ing'], ' for a week.'], tr: 'O kadar yorgundum ki bir hafta uyuyabilirdim.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Önündeki seçenekte {could} + yalın fiil. Geride kalan, **olmamış** seçenekte {could have} + üçüncü biçim. {could} geçmiş gibi görünse de burada geleceğe bakabiliyor.'
    },
    ogren: {
      sezdir: 'Arkadaşın otele bir servet ödemiş, dönünce anlatıyor. “Bizde kalabilirdin!” {You could have stayed with us!} Bir kapı açıktı, kimse içinden geçmedi. {could have} işte o kapanmış kapıyı gösterir.',
      mantik: [
        '{could} + yalın fiil, Ünite 26’daki geçmişin yanı sıra **şimdi ve gelecek** için de kullanılır: öneri ({We could walk}), olasılık ({It could be true}), abartı ({I could eat a horse}). {can}’den daha yumuşak ve daha az emindir.',
        '{could have} + üçüncü biçim geçmişe bakar: mümkündü ama **olmadı**. {couldn’t have} ise “olamazdı”: {It couldn’t have been better} “bundan iyisi olamazdı”, yani harikaydı.'
      ],
      kurulum: [
        ['Öneri, olasılık', 'We could take the train. / It could rain later.', 'could + yalın fiil'],
        ['Olmamış seçenek', 'You could have called me.', 'could have + üçüncü biçim'],
        ['Olamaz, olamazdı', 'I couldn’t live there. / It couldn’t have been easier.', 'couldn’t / couldn’t have']
      ],
      kullanim: [
        { ad: 'Öneri', ac: '{can} de olur, {could} daha az baskılıdır.', gunluk: [['What shall we do? We could make pancakes.', 'Ne yapalım? Krep yapabiliriz.']], kariyer: [['We could ask Mina. She knows the system.', 'Mina’ya sorabiliriz. Sistemi biliyor.']] },
        { ad: 'Belirli bir durumda olasılık', ac: 'Genel gerçekler için {can}: {Winters can be hard here.} Şu anki durum için {could}.', gunluk: [['Don’t throw it away. It could be useful.', 'Onu atma. İşe yarayabilir.']], kariyer: [['The client could call at any moment.', 'Müşteri her an arayabilir.']] },
        { ad: 'Abartı', ac: 'Gerçekte yapmayacağın bir şeyi söylersin.', gunluk: [['This cake is so good. I could eat all of it!', 'Bu pasta o kadar güzel ki hepsini yiyebilirim!']], kariyer: [['I’m so angry, I could scream.', 'O kadar kızgınım ki çığlık atabilirim.']] },
        { ad: 'Kaçan fırsat ya da ucuz atlatılan', ac: '{could have done}: olabilirdi, olmadı.', gunluk: [['That was close! You could have fallen.', 'Az kaldı! Düşebilirdin.'], ['Why didn’t you say so? I could have helped.', 'Neden söylemedin? Yardım edebilirdim.']], kariyer: [['We could have won that contract.', 'O ihaleyi kazanabilirdik.']] },
        { ad: 'couldn’t: düşünemiyorum bile', ac: 'Şimdi için “bana göre değil, olmaz”.', gunluk: [['I couldn’t live without my bike.', 'Bisikletim olmadan yaşayamam.']], kariyer: [['The interview couldn’t have gone better.', 'Görüşme bundan iyi geçemezdi.']] }
      ],
      yazim: [
        ['could have → could’ve', 'Konuşmada “kudıv” gibi duyulur. could of diye yazılmaz.']
      ],
      tuzaklar: [
        { yanlis: 'You could called me yesterday.', dogru: 'You could have called me yesterday.', neden: '“Arayabilirdin” tek kelime. İngilizcede geçmişi {have} + üçüncü biçim taşır.' },
        { yanlis: 'You could have call me.', dogru: 'You could have called me.', neden: '{have} her zamanki gibi üçüncü biçim ister: {called}.' },
        { yanlis: 'I’m so hungry, I can eat a horse!', dogru: 'I’m so hungry, I could eat a horse!', neden: 'At yemeyeceksin; bu bir abartı. Gerçek dışı olana {could} yakışır.' },
        { yanlis: 'We can go to the park yesterday, but we stayed at home.', dogru: 'We could have gone to the park yesterday, but we stayed at home.', neden: 'Dün kapandı. Kaçan seçenek {could have} + üçüncü biçim.' },
        { yanlis: 'It could of been worse.', dogru: 'It could have been worse.', neden: 'Kulağa {of} gibi gelen parça aslında {have}. Anadili İngilizce olanlar da yazarken karıştırır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'You could have told me!', durum: 'Arkadaşın partinin iptal edildiğini kapıda öğrenmiş. Sana bunu söylüyor. Ne demek istiyor?', secenekTr: true,
        secenek: ['Söyleyebilirdin ama söylemedin.', ['Bana söylemiştin, unutmuşum.', 'O zaman {You told me} derdi. {could have told} işin olmadığını anlatır.'], ['Bana şimdi söyleyebilirsin.', 'Bu {You can tell me} olurdu. {have told} geçmişe bakıyor.']],
        tr: 'Bana söyleyebilirdin!', neden: '{could have} + üçüncü biçim: mümkündü, olmadı.', ipucu: ['Söyledin mi, söylemedin mi?', '{could have}: kapanmış bir kapı.'] },
      { id: 'n2', tur: 'diz', durum: 'Akşam için fikir arıyorsunuz, daha hiçbir şey belli değil.', tr: 'Sahilde yürüyebiliriz.', parca: ['We', 'could', 'walk', 'by the sea.'], sahte: ['walked'],
        neden: 'Öneri: {could} + yalın fiil. Burada {could} geleceğe bakıyor.', ipucu: ['Akşam henüz önünüzde.', '{could} yanında yalın fiil.'] },
      { id: 'n3', tur: 'sec', durum: 'Deniz buzda kaydı, ama kolunu bile incitmedi.', cumle: 'Deniz was lucky. He ___ his arm.',
        secenek: ['could have broken', ['could break', 'Olay geçmişte kaldı. Olabilecekti ama olmadı: {could have} gerekir.'], ['could have broke', '{have} yanında üçüncü biçim gelir: {broken}.']],
        tr: 'Deniz şanslıydı. Kolunu kırabilirdi.', neden: 'Ucuz atlatılan: {could have broken}.', ipucu: ['Kolu gerçekten kırıldı mı, yoksa az mı kaldı?', '{have} yanında üçüncü biçim: {break, broke, ...}'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'eat', fiil: 'could / eat', durum: 'Bütün gün hiçbir şey yemedin. Abartarak anlatıyorsun.', cumle: 'I’m so hungry, I ___ ten pizzas!', cevap: ['could eat'],
        tani: { 'can eat': 'On pizza yemeyeceksin; bu bir abartı. Gerçek dışı olana {could} yakışır.' },
        tr: 'O kadar açım ki on pizza yiyebilirim!', neden: 'On pizzayı gerçekten yemeyeceksin, açlığını abartıyorsun. Gerçek dışı olana {can} değil {could} yakışır.', ipucu: ['Gerçekten on pizza yiyecek misin, yoksa abartıyor musun?', 'Gerçek dışı olanı {can} değil, onun daha yumuşak kardeşi anlatır.'] },
      { id: 'n5', tur: 'sec', durum: 'Kapı çalıyor. Kimseyi beklemiyorsun, ama Ece uğrayabileceğini söylemişti.', cumle: 'I don’t know who that is. It ___ Ece.',
        secenek: ['could be', ['can be', '{can} genel gerçekler için: {It can be cold here.} Şu anki belirli bir durumda {could}.'], ['could is', '{could} yanında yalın biçim gelir: {be}.']],
        tr: 'Kim olduğunu bilmiyorum. Ece olabilir.', neden: 'Şu anki olasılık: {could be}.', ipucu: ['Emin değilsin, ama olabilir.', '{could} yanında {is} mi, {be} mi?'] },
      { id: 'n6', tur: 'diz', durum: 'Arkadaşın dört valizi tek başına taşımış.', tr: 'Yardım isteyebilirdin!', parca: ['You', 'could', 'have', 'asked', 'for help!'], sahte: ['ask'],
        neden: 'İstemedi, taşıdı bile: {could have asked}.', ipucu: ['Valizler çoktan taşındı. Fırsat geçmişte kaldı.', '{have} yanında fiilin hangi biçimi gelir?'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'could / have / be', durum: 'Kazadan sonra arabanın yalnızca aynası kırılmış.', cumle: 'It was bad, but it ___ worse.', cevap: ['could have been'],
        tani: { 'could be': 'Bu şimdi için olurdu. {It was} dedin, olay geçmişte: {could have been}.' },
        tr: 'Kötüydü ama daha kötü olabilirdi.', neden: 'Geçmişte olabilecek ama olmayan: {could have been}.', ipucu: ['{It was}: geçmişteki bir durum.', '{be} fiilinin üçüncü biçimi.'] },
      { id: 'n8', tur: 'sec', durum: 'Büyük şehirde büyüyen Nora, köyde yaşamayı düşünemiyor.', cumle: 'I like visiting villages, but I ___ in one. It’s too quiet for me.',
        secenek: ['couldn’t live', ['couldn’t lived', '{couldn’t} yanında yalın fiil gelir: {live}.'], ['couldn’t have live', 'Şimdiki düşüncesini söylüyor, {have} gerekmez; gerekseydi de {lived} olurdu.']],
        tr: 'Köyleri gezmeyi severim ama birinde yaşayamam. Bana göre fazla sessiz.', neden: '“Düşünemem bile”: {couldn’t} + yalın fiil. Burada geçmiş yok.', ipucu: ['Geçmişi mi anlatıyor, şimdiki düşüncesini mi?', '{couldn’t} + yalın fiil.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'could / have / help', durum: 'Sam bütün gün tek başına taşınmış. Bunu akşam öğrendin.', diyalog: [['Sam', 'I moved all the furniture by myself.'], ['Sen', 'Why didn’t you call me? I ___ you!']], cevap: ['could have helped'],
        tani: { 'could help': 'Taşınma bitti. Kaçmış bir fırsat var: {could have helped}.', 'can help': 'Taşınma bitti. Kaçmış bir fırsat var: {could have helped}.' },
        tr: 'Neden beni aramadın? Sana yardım edebilirdim!', neden: 'Yardım mümkündü ama olmadı: {could have helped}.', ipucu: ['Eşyalar yerleşti bile. Kapı kapandı.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'stay', fiil: 'could / stay', durum: 'Nora haftaya İzmir’e gidiyor, otel arıyor. Bir öneride bulun.', diyalog: [['Nora', 'Hotels in İzmir are so expensive!'], ['Sen', 'You ___ with my cousin. She has a spare room.']], cevap: ['could stay', 'can stay'],
        tani: { 'could have stayed': 'Gezi henüz olmadı. Önündeki seçenek için {could stay}.' },
        tr: 'Kuzenimde kalabilirsin. Boş bir odası var.', neden: 'Önünde duran seçenek: {could stay}. {can stay} de olur.', ipucu: ['Gezi haftaya. Kapı hâlâ açık.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Arkadaşlarının düğününden dönen Mina bir cümle kurdu, Kerem yanlış anladı.', diyalog: [['Mina', 'The wedding couldn’t have been better!'], ['Kerem', 'Olumsuz söylüyorsun. O kadar mı kötüydü?', 'tr']],
        secenek: ['Tam tersi. Bundan iyisi olamazdı, yani harikaydı.', ['Kerem haklı. {couldn’t} varsa düğün kötü geçmiş.', '{couldn’t have been better} “daha iyi olması mümkün değildi” demek. En üst noktayı anlatır.'], ['Düğün iptal olmuş.', '{have been} düğünün olduğunu söylüyor. İptal olsaydı {There was no wedding} denirdi.']],
        tr: 'Düğün bundan iyi olamazdı!', neden: '{couldn’t have been better}: en iyisiydi. Türkçedeki “bundan iyisi can sağlığı” gibi.', ipucu: ['“Daha iyi olamazdı” iyi mi demek, kötü mü?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora’nın önünde boş bir hafta sonu var. Ona üç öneri ver, sonra geçen hafta sonu sizin kaçırdığınız bir seçeneği anlat.', diyalog: [['Nora', 'I’ve got a free weekend. Any ideas?'], ['Sen', '...']],
        olcut: ['Öneriler {could} + yalın fiil.', 'Kaçan seçenek {could have} + üçüncü biçim.', 'Hangi kapının açık, hangisinin kapalı olduğu belli.'], ornek: 'You could visit the old town. You could take a boat to the island, or we could cook together. Last weekend was sunny. We could have gone to the beach, but we watched TV all day!' },
      { id: 'o5', tur: 'sec', durum: 'Ekip fuardan döndü, büyük bir müşteri rakibe gitmiş.', diyalog: [['Müdür', 'How was the fair?'], ['Sen', 'Not bad. But we ___ more people. We had only one table.']],
        secenek: ['could have met', ['could met', 'Geçmişe bakarken {could} ile üçüncü biçim arasında {have} gerekir.'], ['could have meet', '{have} yanında üçüncü biçim gelir: {met}.']],
        tr: 'Fena değildi. Ama daha çok insanla tanışabilirdik. Tek masamız vardı.', neden: 'Fuar bitti, fırsat kaçtı: {could have met}.', ipucu: ['Fuar bitti mi, sürüyor mu? Fırsat hâlâ önünüzde mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'could / be', durum: 'Kutunun üstünde etiket yok. Kerem onu çöpe atmak üzere.', diyalog: [['Kerem', 'Shall I throw this box away?'], ['Sen', 'Wait! It ___ important.']], cevap: ['could be', 'may be', 'might be'],
        tani: { 'can be': '{can} genel gerçekler içindir. Bu kutu için olasılık: {could be}.' },
        tr: 'Dur! Önemli olabilir.', neden: 'Şu anki belirsizlik: {could be}. {might be} de olur (Ünite 29).', ipucu: ['İçinde ne olduğunu bilmiyorsun.'] },
      { id: 'o7', tur: 'diz', durum: 'Yolda telefonuna bakan bir gençten son anda kaçan araba.', tr: 'O araba ona çarpabilirdi!', parca: ['That car', 'could', 'have', 'hit', 'him!'], sahte: ['has'],
        neden: 'Çarpmadı, ama az kaldı: {could have hit}. {hit} üç biçimde de aynı.', ipucu: ['{could} yanında {has} mı, {have} mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Hayatındaki bir yol ayrımını anlat: ne yaptın, bunun yerine neler yapabilirdin? Sonunda bugün önünde duran bir seçeneği ekle.',
        olcut: ['Yapılmayanlar {could have} + üçüncü biçim.', 'Bugünkü seçenek {could} + yalın fiil.', 'Yaptığım şey past simple.'], ornek: 'I studied in my own city. I could have gone to Ankara. I could have lived with my cousin there. I could have met different people. I’m happy with my choice, but I could still study abroad one day.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Misafirlerin yarın geliyor ve evde hiçbir şey yok. Kendinle sesli düşün: beş öneri üret, sonra birini seç.', kariyer: 'Satışlar düşüyor ve toplantıda fikir isteniyor. Beş öneri üret, sonra birini seç ve nedenini söyle.',
        olcut: ['Önerilerim {could} + yalın fiil.', 'Seçimim {will} ya da {going to} ile.', 'En az bir öneriye karşı çıktım.'], ornek: 'We could change the photos on the website. We could offer free delivery. We could call our old customers. We could lower the prices, but that’s risky. OK, we’ll start with the photos because they’re free.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Ucuz atlattığın bir olayı anlat. Ne oldu, neler olabilirdi, neden olmadı? Sonunda durumu {It could have been worse} ile kapat.',
        olcut: ['Olanlar past simple.', 'Olabilecekler {could have} + üçüncü biçim, en az iki tane.', 'Hepsini bir arkadaşa anlatır gibi sesli söyledim.'], ornek: 'Last winter I slipped on the stairs. I could have broken my leg. I could have hit my head. My neighbour caught my arm. It could have been worse!' },
      { id: 'z4', tur: 'uret', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Reklamlar {You could ...} ile hayal kurdurur: {You could win a car!} Bir örnek bul. Neden {can} ya da {will} değil de {could}? Sonra kendi mahallen için bir reklam cümlesi yaz.',
        olcut: ['Gerçek bir {could} buldum.', 'Ne kadar kesin konuştuğunu değerlendirdim.', 'Kendi cümlem de yalın fiille kurulu.'], ornek: 'You could win a car! It’s possible, but not certain. My advert: You could be drinking tea by the river right now!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The film was so sad, I ___ all night.', secenek: ['could have cried', ['could cry', '{was} geçmişte. O andaki abartı {could have} ister.'], ['could have cry', '{have} yanında üçüncü biçim gelir: {cried}.'], ['can have cried', 'Gerçek dışı olana {can} değil {could} yakışır.']], tr: 'Film o kadar üzücüydü ki bütün gece ağlayabilirdim.', neden: 'Geçmişteki abartı: {could have cried}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'change', fiil: 'could / change', cumle: 'Stay near the beach. The sea is calm now, but it ___ this evening.', cevap: ['could change', 'might change', 'may change'], tani: { 'can change': '{can} “genelde değişir” der. Bugünkü olasılık için {could change}.' }, tr: 'Sahilden uzaklaşma. Deniz şimdi sakin ama bu akşam değişebilir.', neden: 'Bugünkü belirli olasılık: {could change}.' },
      { id: 'h3', tur: 'sec', cumle: 'You ___ with us last night. There was an empty seat!', secenek: ['could have come', ['could come', 'Dün gece kapandı. {could have} gerekir.'], ['could have came', '{came} ikinci biçim. {have} yanında {come} gelir.'], ['could has come', '{could} yanında {has} değil {have} gelir.']], tr: 'Dün gece bizimle gelebilirdin. Boş bir yer vardı!', neden: 'Kaçan fırsat: {could have come}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'live', fiil: 'could / not / live', cumle: 'I ___ without my morning tea. It’s part of my day.', cevap: ['couldn’t live'], tani: { 'cannot live': 'Bu da söylenir. “Düşünemem bile” tonunu {couldn’t live} verir.' }, tr: 'Sabah çayım olmadan yaşayamam. Günümün bir parçası.', neden: 'Bana göre olmaz: {couldn’t} + yalın fiil.' },
      { id: 'h5', tur: 'sec', cumle: 'What shall we eat? We ___ that new noodle place.', secenek: ['could try', ['could trying', '{could} yanında fiil yalın kalır.'], ['could tried', 'Geçmiş anlamı yok; olsaydı {have} de gerekirdi.'], ['could to try', '{could} yanında {to} olmaz.']], tr: 'Ne yiyelim? Şu yeni erişteciyi deneyebiliriz.', neden: 'Öneri: {could} + yalın fiil.' },
      { id: 'h6', tur: 'diz', tr: 'Hava bundan güzel olamazdı.', parca: ['The weather', 'couldn’t', 'have', 'been', 'better.'], sahte: ['be'], neden: '{couldn’t have been better}: en güzeliydi.' }
    ],

    uret: [
      function () {
        var k = R.sec(KACAN[T.ayar.oku('baglam')] || KACAN.gunluk), v3 = T.dil.v3(k[1]), t = {};
        t['could ' + k[1]] = 'O gün geçti. Kaçan seçenek için {could have ' + v3 + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: k[1], fiil: 'could / have / ' + k[1], tani: t, cumle: k[0] + ' You ___ ' + k[2] + '!', cevap: ['could have ' + v3], tr: k[3] + ' ' + k[4], neden: 'Mümkündü ama olmadı: {could have} + {' + v3 + '}.' };
      },
      function () {
        var u = R.sec(UCUZ), v3 = T.dil.v3(u[1]), v2 = T.dil.v2(u[1]);
        return { tur: 'sec', cumle: u[0] + ' ___ ' + u[2] + '.',
          secenek: ['could have ' + v3, ['could ' + u[1], 'Tehlike geçti. Olabilecekti ama olmadı: {could have} gerekir.'], ['could has ' + v3, '{could} yanında {has} değil {have} gelir.'], v2 !== v3 ? ['could have ' + v2, '{have} yanında üçüncü biçim gelir: {' + v3 + '}.'] : ['could have ' + T.dil.ing(u[1]), '{have} yanında {-ing} değil üçüncü biçim gelir: {' + v3 + '}.']],
          tr: u[3], neden: 'Ucuz atlatılan: {could have} + {' + v3 + '}.' };
      },
      function () {
        var o = R.sec(ONERI);
        return { tur: 'yaz', zaman: 'kalip', kok: o[0], fiil: 'could / ' + o[0], cumle: 'What shall we do tonight? We ___ ' + o[1] + '.', cevap: ['could ' + o[0], 'can ' + o[0]], tr: 'Bu akşam ne yapalım? ' + o[2], kural: 'Akşam hâlâ önünüzde: {could} + yalın fiil.', neden: 'Yumuşak öneri: {could ' + o[0] + '}. {can} de olur, {could} daha az baskılı.' };
      }
    ]
  });
})();
