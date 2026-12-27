/* Ünite 94: ilgi cümleleri 3 (whose, where; the day we met, the reason I called, the way you laugh) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, isim, yan cümle devamı, asıl devam, TR] whose + isim */
  var WHOSE = {
    gunluk: [['I’ve got a neighbour ', 'dog', ' can sing', '', 'Köpeği şarkı söyleyen bir komşum var.'], ['The boy ', 'bike', ' was stolen', ' is crying', 'Bisikleti çalınan çocuk ağlıyor.'], ['She married a man ', 'name', ' she can’t spell', '', 'Adını yazamadığı bir adamla evlendi.'], ['What do you call a person ', 'job', ' is to cut hair', '?', 'İşi saç kesmek olan kişiye ne denir?'], ['I know a woman ', 'son', ' lives on a boat', '', 'Oğlu teknede yaşayan bir kadın tanıyorum.']],
    kariyer: [['We’re looking for the customer ', 'umbrella', ' this is', '', 'Bu şemsiyenin sahibi olan müşteriyi arıyoruz.'], ['She’s the writer ', 'books', ' everybody reads', '', 'Kitaplarını herkesin okuduğu yazar o.'], ['The man ', 'car', ' you hit', ' is waiting outside', 'Arabasına çarptığın adam dışarıda bekliyor.'], ['I work with a man ', 'phone', ' never stops', '', 'Telefonu hiç susmayan bir adamla çalışıyorum.'], ['He’s the cook ', 'soup', ' won a prize', '', 'Çorbası ödül kazanan aşçı o.']]
  };
  /* [cümle başı, doğru, edat fazlası, edatsız that, devam, TR] where */
  var WHERE = [['The hotel ', 'where we stayed', 'where we stayed at it', 'which we stayed', ' had no doors.', 'Kaldığımız otelin kapısı yoktu.'], ['This is the house ', 'where I was born', 'where I was born in it', 'which I was born', '.', 'Bu, doğduğum ev.'], ['I know a place ', 'where we can eat', 'where we can eat there', 'which we can eat', '.', 'Yemek yiyebileceğimiz bir yer biliyorum.'], ['The town ', 'where she lives', 'where she lives there', 'which she lives', ' has one traffic light.', 'Yaşadığı kasabada tek bir trafik ışığı var.'], ['Let’s go somewhere ', 'where it’s quiet', 'where it’s quiet there', 'which it’s quiet', '.', 'Sessiz bir yere gidelim.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] gün, neden, yol */
  var ZAMAN = [['I’ll never forget the day ', 'we met', 'which we met', 'Gün için ya {that} ya hiçbir şey: {the day we met}.', 'where we met', '{where} yer için. Gün: {the day we met}.', '.', 'Tanıştığımız günü hiç unutmayacağım.'], ['The reason ', 'I called', 'because I called', '“Arama nedenim”: {the reason I called}. {because} ikinci kez “neden” der.', 'which I called', '{reason} ile {why, that} ya da hiçbir şey: {the reason I called}.', ' is this photo.', 'Arama nedenim bu fotoğraf.'], ['I love the way ', 'you laugh', 'how you laugh', '{the way} ile {how} yan yana durmaz: {the way you laugh}.', 'which you laugh', '{the way} ile ya {that} ya hiçbir şey: {the way you laugh}.', '.', 'Gülüşünü seviyorum.'], ['Do you remember the year ', 'it snowed in May', 'which it snowed in May', 'Yıl için ya {that} ya hiçbir şey.', 'where it snowed in May', '{where} yer için. Yıl için köprü düşebilir.', '?', 'Mayısta kar yağdığı yılı hatırlıyor musun?'], ['I don’t like the way ', 'he looks at my sandwich', 'how he looks at my sandwich', '{the way} ile {how} yan yana durmaz.', 'what he looks at my sandwich', '{the way} arkasında {what} gelmez.', '.', 'Sandviçime bakışı hoşuma gitmiyor.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 94,
    slogan: 'Köpeği şarkı söyleyen komşu',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı kişi, aynı yer, aynı gün. Bu kez soru başka: **kimin** köpeği, **nerede**, **ne zaman**? Köprü soruya göre kılık değiştiriyor.',
      gruplar: [['Ne tarif ediliyor?', ['komşu', 'otel', 'gün', 'neden']], ['Nasıl?', ['iki cümle', 'tek cümle']]],
      kur: function (s) {
        return [
          [{ parca: ['I’ve got a neighbour. ', ['His', 'p-ing'], ' dog sings.'], tr: 'Bir komşum var. Köpeği şarkı söylüyor.' }, { parca: ['I’ve got a neighbour ', ['whose', 'p-ing'], ' dog sings.'], tr: 'Köpeği şarkı söyleyen bir komşum var.' }],
          [{ parca: ['That’s the hotel. We stayed ', ['there', 'p-s'], '.'], tr: 'Otel bu. Orada kaldık.' }, { parca: ['That’s the hotel ', ['where', 'p-s'], ' we stayed.'], tr: 'Kaldığımız otel bu.' }],
          [{ parca: ['I remember the day. We met ', ['then', 'p-be'], '.'], tr: 'O günü hatırlıyorum. O gün tanıştık.' }, { parca: ['I remember the day ', ['we met', 'p-be'], '.'], tr: 'Tanıştığımız günü hatırlıyorum.' }],
          [{ parca: ['I called ', ['for a reason', 'p-be'], '. It’s this.'], tr: 'Bir nedenle aradım. Nedeni bu.' }, { parca: ['This is the reason ', ['I called', 'p-be'], '.'], tr: 'Arama nedenim bu.' }]
        ][s[0]][s[1]];
      },
      sonuc: '{his, her, their} → {whose}. {there} → {where}. Gün, neden ve “... biçimi” için çoğu zaman **köprü bile gerekmez**: {the day we met, the reason I called}.'
    },
    ogren: {
      sezdir: '“Köpeği şarkı söyleyen komşu.” Şarkı söyleyen köpek, ama tarif edilen komşu. Türkçede o ilişkiyi tek harf taşır: “köpeğ**i**”. İngilizcede bu işi {whose} yapar: {a neighbour whose dog sings}. {his} kelimesini al, köprüye çevir.',
      mantik: [
        '{whose} = {his, her, their} ve hemen arkasında **isim** ister: {a man whose car is blue}. {who’s} başkadır: {who is} ya da {who has}. Yer için {where} = {there}: {the town where I live}. {where} varsa edat ve {there} düşer; edatı tutarsan {where} gider: {the town I live in}.',
        'Zaman, neden ve biçim: {the day (that) we met, the reason (why) I called, the way (that) you laugh}. Köprü çoğu zaman söylenmez. {the way how} kurulmaz. Yazı dilinde {whom} da görürsün: {the woman whom I met}. Konuşurken {the woman I met} yeter.'
      ],
      kurulum: [
        ['-i, -si olan', 'a man whose wife is a pilot', 'whose + isim + fiil'],
        ['-diği yer', 'the cafe where we met', 'yer + where + özne + fiil'],
        ['-diği gün', 'the day (that) we met', 'zaman + özne + fiil'],
        ['-me nedeni', 'the reason (why) I left', 'the reason + özne + fiil'],
        ['-iş biçimi', 'the way (that) you sing', 'the way + özne + fiil']
      ],
      kullanim: [
        { ad: 'whose', ac: 'Kimin nesi? Arkasında isim var.', gunluk: [['I’ve got a friend whose house is a bus.', 'Evi bir otobüs olan bir arkadaşım var.']], kariyer: [['The woman whose bag you found is here.', 'Çantasını bulduğunuz kadın burada.']] },
        { ad: 'where', ac: 'Kelimenin içinde “orada” saklıdır; cümlenin sonuna ayrıca {there} ya da {in} koymazsın.', gunluk: [['The village where I grew up has no cinema.', 'Büyüdüğüm köyde sinema yok.']], kariyer: [['Is there a room where we can talk?', 'Konuşabileceğimiz bir oda var mı?']] },
        { ad: 'the day, the year', ac: 'Zaman kelimesinden sonra {when} ya da {that} gelebilir, ama konuşurken genelde düşer.', gunluk: [['That was the summer I learned to swim.', 'Yüzmeyi öğrendiğim yazdı o.']], kariyer: [['Monday was the day the lights went out.', 'Işıkların gittiği gün pazartesiydi.']] },
        { ad: 'the reason', ac: '{why} da olur, boş da.', gunluk: [['The reason I’m late is a duck.', 'Geç kalma nedenim bir ördek.']], kariyer: [['Tell me the reason you want this job.', 'Bana bu işi isteme nedeninizi anlatın.']] },
        { ad: 'the way', ac: '“Dans edişi, anlatış biçimi” demek. Arkasına {how} eklenmez.', gunluk: [['I like the way she dances.', 'Dans edişini seviyorum.']], kariyer: [['Look at the way he explains things.', 'Bir şeyleri anlatış biçimine bak.']] }
      ],
      yazim: [
        ['whose / who’s', 'Aynı okunur: “huuz”. Arkasında isim varsa whose.'],
        ['whom', 'Yazıda, resmî konuşmada. Sohbette who ya da hiçbir şey.']
      ],
      tuzaklar: [
        { yanlis: 'a man who his wife is a pilot', dogru: 'a man whose wife is a pilot', neden: '“Karısı pilot olan”daki “-sı” seni {his} yazmaya iter. {who} ile {his} birleşince {whose} olur.' },
        { yanlis: 'a man who’s car is blue', dogru: 'a man whose car is blue', neden: 'Sesleri aynı. {who’s car} “arabası” değil, “araba olan” gibi bir şey olurdu.' },
        { yanlis: 'the hotel where we stayed in', dogru: 'the hotel where we stayed', neden: '{where} “orada” anlamını zaten taşıyor. Ya {where} ya {in}: {the hotel we stayed in}.' },
        { yanlis: 'the hotel which we stayed', dogru: 'the hotel where we stayed', neden: '“Kaldığımız otel”de “-de” kaybolur. İngilizcede ya {where} ya sonda {in / at} olmalı.' },
        { yanlis: 'I love the way how you laugh.', dogru: 'I love the way you laugh.', neden: '{the way} zaten “nasıl” demek. {how} aynı şeyi ikinci kez söyler.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’ve got a friend whose mother is a pilot.', durum: 'Uçakta Sam pencereden bakıp anlatıyor. Kim pilot?', secenekTr: true,
        secenek: ['Arkadaşının annesi.', ['Sam’in arkadaşı.', '{whose mother}: arkadaşın annesi. Pilot olan o.'], ['Sam’in annesi.', '{a friend whose mother}: anne arkadaşa ait, Sam’e değil.']],
        tr: 'Annesi pilot olan bir arkadaşım var.', neden: '{whose mother}: “annesi ... olan”. Pilot olan anne, tarif edilen arkadaş.', ipucu: ['{whose} hangi iki kelimeyi bağlıyor?', '{his mother} ya da {her mother} gibi düşün.'] },
      { id: 'n2', tur: 'sec', durum: 'Parkta ağlayan bir çocuk var, dondurması köpeğin ağzında.', cumle: 'That’s the boy ___ ice cream is in my dog.',
        secenek: ['whose', ['who’s', 'O {who is} demek. Dondurma çocuğa ait: {whose ice cream}.'], ['who his', '{who} ile {his} birleşip {whose} olur.']],
        tr: 'Dondurması köpeğimin içinde olan çocuk o.', neden: 'Arkasında isim var ve sahiplik bildiriyor: {whose ice cream}.', ipucu: ['Dondurma kimin? {his ice cream}.', '{his} kelimesini köprüye çevir.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'where', fiil: '? / we / meet', durum: 'Yirmi yıl sonra aynı köşedesiniz. Eskiden bir pastane vardı burada.', cumle: 'Look! This is the place ___!', cevap: ['where we met', 'we met', 'where we first met'],
        tani: { 'which we met': '“Orada tanıştık”: ya {where we met} ya {we met}.', 'where we met there': '{where} “orada” demek zaten: {where we met}.', 'where we meet': 'Yirmi yıl önce: {where we met}.', 'where did we meet': 'Soru değil, tarif: {where we met}.' },
        tr: 'Bak! Tanıştığımız yer burası!', neden: '{there} köprü olunca {where}: “tanıştığımız yer”.', ipucu: ['“Orada tanıştık”taki “orada” köprü olunca ne olur?', '{meet} fiilinin geçmişi ne?'] },
      { id: 'n4', tur: 'diz', durum: 'Ece mutfakta şarkı söyleyerek dans ediyor. Ali kapıda, âşık âşık bakıyor.', tr: 'Dans edişini seviyorum.', parca: ['I love', 'the way', 'you', 'dance.'], sahte: ['how', 'which'],
        neden: '{the way} + özne + fiil: “-iş biçimi”. {how} fazla olur.', ipucu: ['{the way} zaten “nasıl” anlamını taşıyor.', 'Arkasından hemen kişi gelir.'] },
      { id: 'n5', tur: 'sec', durum: 'Tatilden döndün, balkonsuz odanın fotoğraflarını gösteriyorsun.', cumle: 'This is the hotel ___.',
        secenek: ['where we stayed', ['which we stayed', '“Otelde”deki “-de” eksik: {where we stayed} ya da {we stayed at}.'], ['where we stayed in it', '{where} varken {in it} gerekmez: {where we stayed}.']],
        tr: 'Kaldığımız otel bu.', neden: 'Yer: {where} + özne + fiil, sonda edat yok.', ipucu: ['“Orada kaldık”: hangi köprü “orada” anlamını taşır?', 'Köprü bunu taşıyorsa edata gerek kalır mı?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'whose', fiil: '? / car', durum: 'Otoparkta bir adam arabasının etrafında dönüyor. Kapıda büyük bir çizik, senin elinde bisiklet.', cumle: 'Oh no. That’s the man ___ I hit.', cevap: ['whose car'],
        tani: { 'who is car': '{who’s} ile {whose} aynı okunur. Sahiplik: {whose car}.', 'who car': 'Araba adama ait: {whose car}.', 'who his car': '{who} ile {his} birleşir: {whose car}.', 'which car': 'Araba adama ait: {whose car}.' },
        tr: 'Eyvah. Arabasına çarptığım adam o.', neden: '{I hit his car} → {the man whose car I hit}. İsim köprüyle birlikte öne gelir.', ipucu: ['Araba kimin? Adamın. Sahiplik köprüsü hangisi?', '{whose} ile {who’s} aynı ses, farklı yazı.'] },
      { id: 'n7', tur: 'sec', durum: 'Kapıyı çaldın, elinde çiçek, yüzün kıpkırmızı.', cumle: 'The reason ___ is this. I broke your lamp.',
        secenek: ['I came', ['because I came', '{reason} zaten “neden” demek, {because} ikinci kez söyler: {the reason I came}.'], ['which I came', '{reason} ile {why, that} ya da hiçbir şey gelir: {the reason I came}.']],
        tr: 'Gelme nedenim şu. Lambanı kırdım.', neden: '{the reason (why) I came}: köprü çoğu zaman söylenmez.', ipucu: ['“Gelme nedenim”: “neden” kelimesi zaten söylendi.', 'Köprüsüz de olur.'] },
      { id: 'n8', tur: 'diz', durum: 'Dede salıncakta, gözleri uzakta.', tr: 'Büyükannenle tanıştığım günü hatırlıyorum.', parca: ['I remember', 'the day', 'I met', 'your grandmother.'], sahte: ['which', 'where'],
        neden: 'Gün için köprü düşebilir: {the day I met her}.', ipucu: ['{where} yer içindi. Gün için bir köprü gerekli mi?', 'Önce gün, sonra o gün ne olduğu.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'whose', fiil: '? / name', durum: 'Mezuniyet töreni. Müdürün elinde bir diploma, gözlüğü yok.', diyalog: [['Müdür', 'Is there a student here ___ starts with K?'], ['Kerem', 'There are nine of us, sir.']], cevap: ['whose name', 'whose first name'],
        tani: { 'who is name': '{who’s} ile {whose} aynı okunur. Sahiplik: {whose name}.', 'who name': 'Ad öğrenciye ait: {whose name}.', 'who his name': '{who} ile {his} birleşir: {whose name}.', 'that name': 'Sahiplik gerekiyor: {whose name}.' },
        tr: 'Burada adı K ile başlayan bir öğrenci var mı?', neden: '“Adı ... olan öğrenci”: {a student whose name ...}', ipucu: ['“Ad-ı”: o ek İngilizcede hangi köprü?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu balkondan aynı adamı gösteriyor.', diyalog: [['Ece', 'That’s the man who’s painting his house.'], ['Nora', 'That’s the man whose house is painted blue.']],
        secenek: ['Ece adamın ne yaptığını, Nora adamın evinin nasıl olduğunu söylüyor.', ['Nora adamın ne yaptığını, Ece adamın evinin nasıl olduğunu söylüyor.', '{who’s painting} = {who is painting}: bunu söyleyen Ece.'], ['İkisi de adamın mavi giydiğini söylüyor.', 'Mavi olan ev: {whose house is painted blue}.']],
        tr: 'Ece: Evini boyayan adam o. Nora: Evi mavi boyalı olan adam o.', neden: '{who’s} arkasında fiil, {whose} arkasında isim gelir. Kulak ayıramaz, cümle ayırır.', ipucu: ['Köprüden sonra fiil mi geliyor, isim mi?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'live', fiil: 'where / I / live', durum: 'Trende yan koltuktaki yolcuyla sohbet. O büyük şehirden, sen değilsin.', diyalog: [['Yolcu', 'Is it a big town?'], ['Sen', 'No! The town ___ has one bus. It’s usually asleep.']], cevap: ['where I live', 'I live in', 'that I live in', 'which I live in'],
        tani: { 'where i live in': '{where} ile {in} aynı işi yapar, biri yeter: {where I live}.', 'which i live': '“-de” eksik: {where I live} ya da {I live in}.', 'i live': '“Kasabada”: {where I live} ya da {I live in}.', 'where i live there': '{where} “orada” demek zaten: {where I live}.', 'where do i live': 'Soru değil, tarif: {where I live}.' },
        tr: 'Yok! Yaşadığım kasabanın tek otobüsü var. O da genelde uyuyor.', neden: '“Yaşadığım kasaba” derken “orada” anlamı {where} içinde. {which} dersen sona {in} eklemen gerekir.', ipucu: ['Ya {where} ya sonda {in}. İkisi birden olmaz.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora eski mahalleni gezmek istiyor. Yürürken anlat: doğduğun ev, tanıştığın köşe, köpeği seni ısıran komşu, taşınma nedenin ...', diyalog: [['Nora', 'So, what happened in this street?'], ['Sen', '...']],
        olcut: ['Bir {whose} + isim.', 'Bir {where} ve sonunda edat yok.', '{the day / the reason / the way} içinden ikisi.'], ornek: 'This is the house where I was born. That’s the corner where I fell off my bike on the day my brother was born. An old man whose dog hated me lived over there. The reason I run so fast is that dog! I still remember the way the street smelled on Fridays, because my aunt made bread. That’s the window I broke. Please walk quickly.' },
      { id: 'o5', tur: 'sec', durum: 'Sahaf dükkânı. Sahibi gözlüğünü indirip seni süzdü.', diyalog: [['Sahaf', 'What kind of book do you want?'], ['Mina', 'Something by a writer ___ books don’t end badly.']],
        secenek: ['whose', ['who’s', 'O {who is} demek. Kitaplar yazara ait: {whose books}.'], ['that', '“Kitapları” sahiplik istiyor: {whose books}.']],
        tr: 'Kitapları kötü bitmeyen bir yazardan bir şey.', neden: 'Kitaplar yazarın. “Onun kitapları” iki cümleyi bağlarken {whose} olur: {whose books}.', ipucu: ['Boşluktan hemen sonra bir isim var: kimin kitapları?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'way', fiil: 'the / way / he / eat', durum: 'Karşı masada bir adam çorbayı çatalla içmeye çalışıyor.', diyalog: [['Ali', 'What are you laughing at?'], ['Ece', 'Don’t look now, but I love ___!']], cevap: ['the way he eats', 'the way he’s eating', 'the way that he eats'],
        tani: { 'the way how he eats': '{the way} zaten “nasıl”, {how} fazla: {the way he eats}.', 'the way he eat': 'Tek kişi: {the way he eats}.', 'the way which he eats': 'Ya {that} ya hiçbir şey: {the way he eats}.', 'the way does he eat': 'Soru değil: {the way he eats}.' },
        tr: 'Şimdi bakma ama yemek yiyişine bayıldım!', neden: 'Seni güldüren çorba değil, içiş biçimi. {the way} arkasına {how} eklenmez.', ipucu: ['“Yiyişi”: {the way} + kişi + fiil.'] },
      { id: 'o7', tur: 'diz', durum: 'Garson bavulla kapıda duran çifte sesleniyor.', tr: 'Oturabileceğimiz sessiz bir yer var mı?', parca: ['Is there', 'a quiet place', 'where', 'we can sit?'], sahte: ['which', 'sit there?'],
        neden: '“Orada oturabiliriz” → {where we can sit}. {there} düşer.', ipucu: ['{where} varken {there} gerekir mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hiç var olmamış bir kasabanın gezi rehberini yaz: saati geri giden kule, kedisi belediye başkanı olan kadın, kimsenin konuşmadığı kafe ...',
        olcut: ['En az iki {whose} + isim.', 'En az iki {where}, sonda edatsız.', 'Bir {the day / the reason / the way}.'], ornek: 'Welcome to Upsidetown, where nothing is normal. Start at the tower whose clock runs backwards. Next to it there’s a cafe where nobody talks. You draw what you want on a small card. In Green Street you can visit a woman whose cat is the mayor. The reason people voted for him is simple: he sleeps in every meeting. Don’t miss the bridge where lost umbrellas go. I still remember the day mine arrived there before me. You’ll love the way the locals say goodbye. They say hello.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Seni etkileyen birini anlat: neyi farklı, nerede tanıştınız, neden aklında kaldı, bir şeyi nasıl yapıyor?', kariyer: 'Birlikte çalıştığın ya da çalışmak istediğin birini anlat: neyi farklı, nerede tanıştınız, neden saygı duyuyorsun, işini nasıl yapıyor?',
        olcut: ['Bir {somebody whose ...}.', '{the place where} ya da {the day}.', '{the reason I ...} ve {the way she ...}.'], ornek: 'I’d like to talk about a man whose voice changed my life. He was a cook in the hotel where I washed plates. I remember the day he burned the soup. He laughed, and he served it as “smoked soup”. Everybody loved it! The reason I respect him isn’t his food. It’s the way he talks to people who make mistakes. He now has a kitchen where nobody shouts.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Kayıp bir gölgenin ilanını yaz: sahibi kim, son görüldüğü yer, gittiği gün, kaçma nedeni, yürüyüş biçimi ...',
        olcut: ['{whose} ile sahibi tarif edildi.', '{the place where, the day, the reason, the way} içinden en az üçü.', 'Ödül ya da uyarı var.'], ornek: 'LOST: one shadow. It belongs to a man whose shoes are too big. The last place where people saw it was the ice cream shop. It left on the day the clocks changed. Nobody knows the reason it ran away, but it never liked Mondays. You’ll know it by the way it walks: always one step late. If you find it, please keep it in a room where there’s some light.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda {the way you ...}, filmlerde {the day ...}, tanıtımlarda {a place where ...} geçer. Üç örnek bul ya da hatırla. Köprü var mı, hangisi?',
        olcut: ['Gerçek örnekler yakaladım.', 'Köprüyü ya da eksikliğini gösterdim.', 'Kendi film adımı uydurdum.'], ornek: 'A hotel advert says: A place where time stops. “Where” means “there”. A film title starts with: The Day The. There’s no “that”. In a series a man says: I hate the way you park. My film title: The Man Whose Phone Was Smarter. It’s a comedy, and it’s about my uncle.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'What’s the name of the actor ___ hat you’re wearing?', secenek: ['whose', ['who', '“Şapkası”: sahiplik var, {whose hat}.'], ['who’s', 'O {who is} demek. Sahiplik: {whose hat}.']], tr: 'Şapkasını taktığın oyuncunun adı ne?', neden: '{his hat} → {whose hat}: isim köprüyle öne gelir.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'park', fiil: 'where / I / park', cumle: 'I can’t remember the street ___ the car. It’s small and red.', cevap: ['where I parked'], tani: { 'which i parked': '“Sokakta”: {where I parked}.', 'where i park': 'Park ettin bitti: {where I parked}.', 'where did i park': 'Soru değil, tarif: {where I parked}.', 'where i parked in': '{where} varken {in} gerekmez: {where I parked}.' }, tr: 'Arabayı park ettiğim sokağı hatırlayamıyorum. Küçük ve kırmızı.', neden: '“Park ettiğim sokak”: yer + {where} + özne + fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'I hate ___ this door closes. It sounds like a scream.', secenek: ['the way', ['the way how', '{the way} zaten “nasıl”, {how} fazla.'], ['the way which', 'Ya {that} ya hiçbir şey: {the way this door closes}.']], tr: 'Bu kapının kapanışından nefret ediyorum. Çığlık gibi ses çıkarıyor.', neden: '{the way} + özne + fiil: “-iş biçimi”.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'whose', fiil: '? / daughter', cumle: 'She’s the woman ___ got married to my dentist.', cevap: ['whose daughter'], tani: { 'who daughter': 'Kız kadına ait: {whose daughter}.', 'who is daughter': '{who’s} ile {whose} aynı okunur. Sahiplik: {whose daughter}.', 'who her daughter': '{who} ile {her} birleşir: {whose daughter}.' }, tr: 'Kızı benim diş hekimimle evlenen kadın o.', neden: '{her daughter} → {whose daughter}: evlenen kız, tarif edilen anne.' },
      { id: 'h5', tur: 'sec', cumle: 'Friday is the day ___ the shop closes early.', secenek: ['that', ['which', 'Gün için {that} ya da hiçbir şey: {the day that}.'], ['where', '{where} yer için. Gün: {the day that}.']], tr: 'Cuma, dükkânın erken kapandığı gündür.', neden: '{the day that} ya da kısaca {the day the shop closes early}.' },
      { id: 'h6', tur: 'diz', tr: 'Kocası şair olan bir kadın tanıyorum.', parca: ['I know', 'a woman', 'whose', 'husband', 'is a poet.'], sahte: ['who’s', 'her'], neden: '{her husband} → {whose husband}.' }
    ],

    uret: [
      function () {
        var o = al(WHOSE);
        return { tur: 'sec', cumle: bitir(o[0] + '___ ' + o[1] + o[2] + o[3]), secenek: ['whose', ['who’s', 'O {who is} ya da {who has} demek. Sahiplik: {whose ' + o[1] + '}.'], ['who', 'Arkasında sahip olunan bir isim var: {whose ' + o[1] + '}.']], tr: o[4], neden: '{his, her, their} + isim → {whose} + isim.' };
      },
      function () {
        var o = R.sec(WHERE);
        return { tur: 'sec', cumle: o[0] + '___' + o[4], secenek: [o[1], [o[2], '{where} “orada” demek zaten, sondaki fazla: {' + o[1] + '}.'], [o[3], '“-de” anlamı eksik kaldı: {' + o[1] + '}.']], tr: o[5], neden: 'Yer + {where} + özne + fiil. Edat ya da {there} gerekmez.' };
      },
      function () {
        var o = R.sec(ZAMAN);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{the day, the year, the reason, the way}: köprü çoğu zaman söylenmez.' };
      }
    ]
  });
})();
