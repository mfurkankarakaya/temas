/* Ünite 145: öbek fiiller: away ve back (go away, throw away, give back, get back) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] away mi, back mi? */
  var G1 = {
    gunluk: [['The cat scared the bird, and it flew ___.', 'away', 'back', '{fly back} geri uçmak. Ürküp uzaklaştı: {fly away}.', 'down', '{fly down} aşağı, kediye doğru! Uzaklaşmak: {fly away}.', 'Kedi kuşu korkuttu, kuş uçup gitti.'], ['You borrowed my charger in May. Can I have it ___?', 'back', 'away', 'Geri istiyorsun: {have it back}.', 'off', 'Geri istiyorsun: {have it back}.', 'Şarj aletimi mayısta almıştın. Geri alabilir miyim?'], ['Don’t throw ___ the bread. The ducks will love it.', 'away', 'back', '{throw back} geri fırlatmak. Çöpe atmak: {throw away}.', 'off', 'Çöpe atmak: {throw away}. Uzaklaşan ok.', 'Ekmeği atma. Ördekler bayılır.'], ['I waved at her, and she waved ___.', 'back', 'away', '{wave away} elinle kovmak. Karşılık: {wave back}.', 'out', 'Karşılık vermek: {wave back}.', 'Ona el salladım, o da bana salladı.']],
    kariyer: [['I’m in a meeting. I’ll call you ___ at four.', 'back', 'away', 'Arayana dönmek: {call back}.', 'in', '{call in} uğramak. Arayana dönmek: {call back}.', 'Toplantıdayım. Seni dörtte ararım.'], ['The bank wants its money ___.', 'back', 'away', 'Para bankaya dönecek: {back}.', 'off', 'Para bankaya dönecek: {back}.', 'Banka parasını geri istiyor.'], ['He’s ___ on business until Friday.', 'away', 'back', '{back} döndü demek. Cumaya kadar yok: {away}.', 'up', 'Burada yok: {be away}.', 'Cumaya kadar iş gezisinde.'], ['Please keep ___ from the machine when it’s on.', 'away', 'out', '{keep out} {of} ister. {from} ile {away}: {keep away from}.', 'up', '{keep up} ayak uydurmak. Yaklaşmamak: {keep away from}.', 'Makine çalışırken lütfen ondan uzak durun.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] zamir ortada */
  var G2 = [['That’s my hat! ___!', 'give / it / back', ['Give it back'], 'give back it', 'Zamir ortaya girer: {give it back}.', 'O benim şapkam! Geri ver!'], ['These shoes have got holes. ___.', 'throw / them / away', ['Throw them away'], 'throw away them', 'Zamir ortaya girer: {throw them away}.', 'Bu ayakkabılar delik. At gitsin.'], ['I lent him 200 lira, but he never ___.', 'paid / me / back', ['paid me back'], 'paid back me', '{me} fiilin hemen arkasında: {paid me back}.', 'Ona 200 lira verdim ama hiç geri ödemedi.'], ['Your toys are all over the floor. ___!', 'put / them / away', ['Put them away'], 'put away them', 'Zamir ortaya girer: {put them away}.', 'Oyuncakların yerlerde. Kaldır!']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] fiili seç */
  var G3 = [['He never does the washing-up, and he always ___ away with it!', 'gets', 'runs', '{run away} kaçmak. Cezasız kurtulmak: {get away with}.', 'throws', '{throw away} çöpe atmak. Cezasız kurtulmak: {get away with}.', 'Bulaşığı hiç yıkamaz, hep de yanına kâr kalır!'], ['Don’t tell Sam about the present. He’ll ___ away the secret.', 'give', 'put', '{put away} yerine kaldırmak. Sırrı ele vermek: {give away}.', 'get', '{get away} kaçmak. Sırrı ele vermek: {give away}.', 'Hediyeyi Sam’e söyleme. Sırrı ele verir.'], ['Can you ___ the clean plates away, please? In the top cupboard.', 'put', 'throw', '{throw away} çöpe atmak! Dolaba kaldırmak: {put away}.', 'give', '{give away} armağan etmek. Dolaba kaldırmak: {put away}.', 'Temiz tabakları kaldırır mısın lütfen? Üst dolaba.'], ['It’s late. We should ___ back to the hotel.', 'go', 'give', '{give back} geri vermek. Dönmek: {go back}.', 'pay', '{pay back} borcu ödemek. Dönmek: {go back}.', 'Geç oldu. Otele dönsek iyi olur.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 145,
    slogan: 'Gitti, geri geldi',
    kesif: {
      tur: 'sinif',
      giris: '{away} **uzaklaşan ok**: gidiyor, atılıyor, kaldırılıyor. {back} **dönen ok**: geri geliyor, iade ediliyor, karşılık veriyor. Ok hangi yöne bakıyor?',
      soru: 'Uzağa mı, geriye mi?',
      etiketler: [['away', 'away'], ['back', 'back']],
      maddeler: [
        { f: 'Don’t throw those boxes ... !', tr: 'Taşınacaksın, kutular lazım olacak.', k: 'away', cumle: 'Don’t throw those boxes away!', ipucu: 'Çöpe gitmesin.' },
        { f: 'I’ll call you ... in five minutes.', tr: 'Ağzın dolu, konuşamıyorsun.', k: 'back', cumle: 'I’ll call you back in five minutes.', ipucu: 'O aradı, sen de ona döneceksin.' },
        { f: 'The cat ran ... from the vacuum cleaner.', tr: 'Bir tüy bulutu kaldı geriye.', k: 'away', cumle: 'The cat ran away from the vacuum cleaner.', ipucu: 'Tehlikeden uzağa.' },
        { f: 'Can I take this jumper ... to the shop?', tr: 'Fişi sakladın, kazağın kolu üç tane.', k: 'back', cumle: 'Can I take this jumper back to the shop?', ipucu: 'Geldiği yere dönecek.' },
        { f: 'Put your toys ... now.', tr: 'Yatma vakti, halı görünmüyor.', k: 'away', cumle: 'Put your toys away now.', ipucu: 'Ortadan kalkıp dolaba girecekler.' },
        { f: 'When did you get ... from Rome?', tr: 'Bavulun hâlâ kapıda.', k: 'back', cumle: 'When did you get back from Rome?', ipucu: 'Yolculuk eve doğru.' }
      ],
      sonuc: '{away}: uzağa, yok olmaya, yerine ({go away, run away, throw away, put away, give away}). {back}: başlangıç noktasına ya da karşılık ({come back, get back, give back, pay back, call back, smile back}). {get away with it}: cezasız kurtulmak.'
    },
    ogren: {
      sezdir: 'Bir kitap ödünç aldın. Okudun, sahibine götürdün: {gave it back}. Çok sevdiğin bir kitabı arkadaşına armağan ettin: {gave it away}. İkisinde de kitap elinden çıktı. Ama birinde ok geriye dönüyor, öbüründe uzaklaşıp gidiyor. Son ünite, son iki ok.',
      mantik: [
        'Ayırt eden soru: **Ok gidiyor mu, dönüyor mu?** {away} uzaklaşır, dönmesi beklenmez. {back} çıktığı yere gelir; söz ve selam da öyle: {call back, wave back}. {put away} ise uzağa atmak değil, ortadan çekip yerine kaldırmaktır.',
        '{away}: {go away, run away (from), drive away, keep away (from)} (yaklaşmamak), {throw away} (çöpe atmak), {put away} (yerine kaldırmak), {give away} (bedava vermek ya da sırrı ele vermek), {get away} (kaçıp kurtulmak), {get away with} (yanına kâr kalmak).',
        '{back}: {come back, go back, get back} (dönmek), {give / take / put / pay something back}, {get something back} (geri almak), {call / write / text back} (karşılık vermek), {smile / wave back}. Zamir ortada: {give it back, throw them away, pay me back}.'
      ],
      kurulum: [
        ['Uzaklaşmak', 'go away, run away from it', 'fiil + away (from)'],
        ['Atmak, vermek', 'throw it away, give it away', 'zamir ortada'],
        ['Dönmek', 'get back at six', 'come / go / get + back'],
        ['İade etmek', 'give it back, pay me back', 'zamir ortada'],
        ['Cezasız kalmak', 'get away with it', 'üçlü, ayrılmaz']
      ],
      kullanim: [
        { ad: 'Uzak dur, git', ac: '{go away, keep away, run away}.', gunluk: [['Go away! I’m not talking to you.', 'Git başımdan! Seninle konuşmuyorum.']], kariyer: [['Keep away from that door, please.', 'Lütfen o kapıdan uzak durun.']] },
        { ad: 'Atmak ve kaldırmak', ac: 'Çöpe {throw away}, dolaba {put away}.', gunluk: [['Don’t throw it away, I can fix it!', 'Atma onu, tamir edebilirim!']], kariyer: [['Please put the files away before you go.', 'Çıkmadan dosyaları yerine kaldırın.']] },
        { ad: 'Dönmek', ac: '{come back, go back, get back}.', gunluk: [['Come back! You’ve forgotten your hat.', 'Geri gel! Şapkanı unuttun.']], kariyer: [['I’ll be away until Monday. I get back at noon.', 'Pazartesiye kadar yokum. Öğlen dönüyorum.']] },
        { ad: 'Geri vermek', ac: '{give back, pay back, take back}.', gunluk: [['Can I have my pen back?', 'Kalemimi geri alabilir miyim?']], kariyer: [['We’ll pay you back next week.', 'Paranızı gelecek hafta geri öderiz.']] },
        { ad: 'Karşılık vermek', ac: '{call back, write back, smile back}.', gunluk: [['I smiled at the baby, and she smiled back.', 'Bebeğe gülümsedim, o da bana gülümsedi.']], kariyer: [['Can you ask her to call me back?', 'Beni aramasını söyler misiniz?']] }
      ],
      yazim: [
        ['be away / be back', 'away: burada değil. back: döndü. I’m away this week. I’m back on Monday.'],
        ['get back / come back', 'get back varmayı, come back bana doğru dönmeyi anlatır: When did you get back? Come back soon!']
      ],
      tuzaklar: [
        { yanlis: 'I returned back home at ten.', dogru: 'I got back home at ten.', neden: '{return} zaten “geri dönmek”. {back} fazladan. Günlük dilde {get back} daha doğal.' },
        { yanlis: 'Give back me my pen!', dogru: 'Give me back my pen!', neden: '{me} fiilin hemen arkasında, {back} ondan sonra: {give me back, pay me back}.' },
        { yanlis: 'The book’s not good. Throw!', dogru: 'The book’s not good. Throw it away!', neden: 'Neyi, nereye? {throw it away}: zamir ortada, küçük kelime sonda.' },
        { yanlis: 'The dog ran away of us.', dogru: 'The dog ran away from us.', neden: '{out} {of} ister, {away} {from} ister: {run away from}.' },
        { yanlis: 'He stole a car and got away it.', dogru: 'He stole a car and got away with it.', neden: 'Cezasız kurtulmak üçlü: {get away with it}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Kütüphanede Mina çantasını boşaltıyor, yüzü kızarmış. Ne dedi?', dinle: 'I forgot to give this book back.',
        secenek: ['Kitabı geri vermeyi unutmuş.', ['Kitabı birine armağan etmeyi unutmuş.', 'Armağan etmek {give away}. {give back}: sahibine geri vermek.'], ['Kitabı çantanın arkasına koymayı unutmuş.', '{back} burada “arka” değil: geri vermek.']],
        tr: 'Bu kitabı geri vermeyi unutmuşum.', neden: '{give something back}: geri vermek. Ok sahibine dönüyor.', ipucu: ['Kitap kimin?', '{away} olsaydı ok uzaklaşırdı.'] },
      { id: 'n2', tur: 'sec', durum: 'Arı Kerem’in kavununun üstünde dönüyor. Elinde bir gazete var.', cumle: 'Go ___! It’s my melon!',
        secenek: ['away', ['back', '{go back} geldiğin yere dön. Çekip gitmek: {go away}.'], ['off', '{go off} alarmın çalması. Çekip gitmek: {go away}.']],
        tr: 'Git buradan! O benim kavunum!', neden: '{Go away!}: “Git başımdan!” Sert bir söz, arıya söylenir.', ipucu: ['Ok Kerem’den uzağa bakmalı.', 'Arının nereye gideceği umurunda değil.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'throw', fiil: 'throw / them / away', durum: 'Çöp kutusunun başında Ali. Elinde dedenin otuz yıllık terliği var.', cumle: 'No! Don’t ___!', cevap: ['throw them away'],
        tani: { 'throw away them': 'Zamir ortaya girer: {throw them away}.', 'throw it away': 'Terlikler çoğul: {throw them away}.', 'throw them out': 'Anlamı aynı. Bu ünitede {away}: {throw them away}.', 'throw them back': '{throw back} geri fırlatmak. Çöpe atmak: {throw away}.' },
        tr: 'Hayır! Onları atma!', neden: '{throw away}: çöpe atmak. {them} ortada.', ipucu: ['Terlikler uzağa gidecek, dönmeyecek.', 'Zamirin yeri belli.'] },
      { id: 'n4', tur: 'diz', durum: 'Telefonun ekranında bir cevapsız arama. Sam dişçi koltuğunda.', tr: 'Seni bir saat sonra ararım.', parca: ['I’ll', 'call you', 'back', 'in an hour.'], sahte: ['away', 'after an hour'],
        neden: '{call back}: arayana dönmek. Şimdiden sonra {in}.', ipucu: ['O aradı, sen karşılık vereceksin: dönen ok.', 'Şimdiden sayıyorsan hangi edat?'] },
      { id: 'n5', tur: 'sec', durum: 'Üç hafta süren gezi bitti. Kedi sana sırtını dönmüş oturuyor.', cumle: 'When did you get ___ from your trip?',
        secenek: ['back', ['away', '{get away} kaçıp gitmek. Dönmek: {get back}.'], ['up', '{get up} kalkmak. Dönmek: {get back}.']],
        tr: 'Geziden ne zaman döndün?', neden: 'Gezi bitti ve yola çıktığın yere vardın. Dönüp varmayı {get back} söyler, geldiğin yeri {from}.', ipucu: ['Bavul evde, ok eve bakıyor.', 'Kedi beklemekten bıkmış.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'pay', fiil: 'pay / you / back', durum: 'Sam ay başında elli lira istemişti. Bugün ayın otuzu, cebini yokluyor.', cumle: 'Here’s your fifty lira. I said I’d ___!', cevap: ['pay you back'],
        tani: { 'pay back you': '{you} fiilin hemen arkasında: {pay you back}.', 'pay you': 'Borç geri dönüyor: {pay you back}.', 'pay you away': 'Borç sahibine döner: {pay you back}.', 'paid you back': '{I’d} = {I would} + yalın fiil: {pay you back}.' },
        tr: 'İşte elli liran. Geri ödeyeceğimi söylemiştim!', neden: 'Para sende duruyordu, şimdi sahibine geri gidiyor. Kişi araya girer: {pay you back}.', ipucu: ['Para çıktığı cebe dönüyor.', 'Kişi ortada, dönen ok sonda.'] },
      { id: 'n7', tur: 'sec', durum: 'Oda karmakarışık. Misafir beş dakikaya kapıda, dolap ise bomboş.', cumle: 'Quick! Put everything ___!',
        secenek: ['away', ['up', '{put up} asmak, dikmek. Dolaba kaldırmak: {put away}.'], ['on', '{put on} giymek. Dolaba kaldırmak: {put away}.']],
        tr: 'Çabuk! Her şeyi kaldır!', neden: '{put away}: ortadan kaldırıp dolaba, çekmeceye koymak.', ipucu: ['Eşyalar gözden uzaklaşacak.', 'Her şey dolapta gözden kaybolacak: uzaklaşan ok.'] },
      { id: 'n8', tur: 'diz', durum: 'Köpek kapı aralığından sıvıştı. Mina terlikle sokakta.', tr: 'Köpeğimiz yine banyodan kaçtı.', parca: ['Our dog’s', 'run away', 'from', 'his bath again.'], sahte: ['of', 'ran away'],
        neden: 'Köpek banyodan uzaklaştı. {away} uzaklaşmayı, {from} kaçılan şeyi söyler; {run}, üçüncü biçimde de aynı kalır.', ipucu: ['{away} hangi edatı sever?', '{’s} = {has}: üçüncü biçim gerekir.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'take', fiil: 'take / these / back', durum: 'Dükkânda Ece, elinde iki sol eldiven, bir de fiş var.', diyalog: [['Satıcı', 'Is there a problem?'], ['Ece', 'Yes. I’d like to ___, please.']], cevap: ['take these back'],
        tani: { 'take back these': 'Kısa zamir ortaya girer: {take these back}.', 'take these away': '{take away} paket yaptırmak, alıp götürmek. İade: {take back}.', 'take this back': 'İki eldiven: {these}.', 'give these back': 'Doğru düşünce. Verilen fiille: {take these back}.' },
        tr: 'Evet. Bunları iade etmek istiyorum.', neden: '{take something back}: dükkâna iade etmek.', ipucu: ['Eldivenler geldiği yere dönüyor. {these} ortada.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Eski oyuncaklar için iki kardeş annelerine rapor veriyor.', diyalog: [['Deniz', 'I gave the robot away.'], ['Ali', 'I gave the robot back.']],
        secenek: ['Deniz robotu birine hediye etmiş, Ali robotu sahibine geri vermiş.', ['Ali robotu birine hediye etmiş, Deniz robotu sahibine geri vermiş.', '{give away}: bedava vermek. Bunu söyleyen Deniz.'], ['İkisi de robotu çöpe atmış.', 'Çöpe atmak {throw away}. Burada verilmiş.']],
        tr: 'Deniz: Robotu birine verdim. Ali: Robotu geri verdim.', neden: 'İki ok: biri uzaklaşıyor, öbürü sahibine dönüyor.', ipucu: ['Robot baştan beri kiminmiş?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'got / away / ? / it', durum: 'Sınıf boş, tahtada öğretmenin bıyıklı bir resmi var. Ali sırıtıyor.', diyalog: [['Mina', 'Did the teacher find out?'], ['Ali', 'No! I ___!']], cevap: ['got away with it'],
        tani: { 'got away it': 'Üçlü takım: {got away with it}.', 'got away': 'Yaptığın iş söylenince: {got away with it}.', 'get away with it': 'Olay geçmişte: {got away with it}.', 'got it away with': 'Üçlü takım ayrılmaz: {got away with it}.' },
        tr: 'Hayır! Yanıma kâr kaldı!', neden: '{get away with something}: yakalanmadan, cezasız kurtulmak.', ipucu: ['Suçla birlikte kaçıp gitti: “onunla”. Üçlü, zamir sonda.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Son ünite, son sohbet. Nora ödünç verdiklerini soruyor: ne geri döndü, ne atıldı, kim kaçtı, kim karşılık verdi?', diyalog: [['Nora', 'So where are all my things?'], ['Sen', '...']], 
        olcut: ['En az iki {away}: {throw away, give away, run away, put away}.', 'En az iki {back}: {give back, get back, pay back, call back}.', 'Bir cümlede zamir ortada.'], ornek: 'I’ll give your umbrella back on Friday, I promise. I’m sorry about the tent. My brother threw it away! He thought it was a dead kite. I’ll pay you back for it. Your cat ran away twice, but she always came back at dinner time. I called you back last night, but you were asleep. Oh, and I gave your old jumper away. A snowman’s wearing it.' },
      { id: 'o5', tur: 'sec', durum: 'Sahilde bir çocuk vapura el sallıyor. Kaptan camı indirdi.', diyalog: [['Çocuk', 'Look, Mum! The captain’s waving ___!'], ['Anne', 'Quick, take a photo!']],
        secenek: ['back', ['away', '{wave away} elinle kovmak. Karşılık vermek: {wave back}.'], ['off', '{wave off} uğurlamak. O sana karşılık veriyor: {wave back}.']],
        tr: 'Bak anne! Kaptan da el sallıyor!', neden: '{wave / smile / write back}: aynı şekilde karşılık vermek.', ipucu: ['Çocuk salladı, kaptan da ...'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'keep', fiil: 'keep / away / ?', durum: 'Laboratuvarda kırmızı bir kapı. Arkasından gıcırtılar geliyor.', diyalog: [['Kerem', 'What’s behind that door?'], ['Bilim insanı', 'I can’t tell you. Just ___ it!']], cevap: ['keep away from'],
        tani: { 'keep away': 'Neyden? {keep away from it}.', 'keep away of': '{out} {of} ister, {away} {from} ister.', 'keep off': '{keep off} üstüne basmamak. Yaklaşmamak: {keep away from}.', 'keep from': 'Yaklaşmamak: {keep away from}.' },
        tr: 'Söyleyemem. Uzak dur yeter!', neden: '{keep away from}: yaklaşmamak, uzak durmak.', ipucu: ['{run} kaçarken hangi edatı alıyordu?'] },
      { id: 'o7', tur: 'diz', durum: 'Havaalanı. Pasaport tamam, gözler dolu, anne son kez sarıldı.', tr: 'Çabuk geri gel, seni özleyeceğiz!', parca: ['Come', 'back', 'soon,', 'we’ll miss you!'], sahte: ['away', 'lose'],
        neden: 'Anne kalıyor, sen gidiyorsun; istediği şey onun yanına dönmen. Konuşana doğru dönüş {come back}.', ipucu: ['Ok anneye doğru bakıyor. {lose} “kaybetmek” demek.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir bumerang ile bir balon aynı parkta. Biri hep geri geliyor, öbürü bir kez gidiyor. Hikâyelerini anlat.', 
        olcut: ['En az üç {away}: {fly away, go away, run away, throw away, get away ...}.', 'En az üç {back}: {come back, get back, give back, call back, throw back ...}.', 'Sonunda kim kimi özledi?'], ornek: 'The boomerang always came back. The boy threw it away from him, and it came back to his hand. “Don’t you want to get away?” asked the balloon. “I like going back,” said the boomerang. One windy day the balloon flew away. It didn’t look back. It went over the sea and past two mountains. At night the boomerang couldn’t sleep. The next morning the boy threw it very hard. It went away for an hour. It came back with a piece of red string. It never gave the string back, and it never told anybody why.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına ödünç aldıklarını ve attıklarını itiraf eden bir mesaj yaz.', kariyer: 'İş yerine izinden dönüş mesajı yaz: ne zaman döndün, kime cevap yazacaksın, neyi iade edeceksin?', 
        olcut: ['{get back} ya da {come back}.', '{call / write / pay / give back} arasından iki tane.', '{throw away, put away, give away} ya da {keep away from}.'], ornek: 'Hi everyone, I got back last night. I’ve got 214 emails, so I’ll write back to you by Thursday. Somebody put my chair away, and I can’t find it. Please give it back! I’m taking the new printer back to the shop, because it only prints in green. Keep away from it until then. I’m giving away twelve jars of olives from my village. Come and take one before Kerem gets back from lunch.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Kitabın sonu geldi. Son sayfa ile ilk sayfa konuşuyor. Öğrenci kitabı atacak mı, geri mi dönecek?', 
        olcut: ['{throw away} ya da {put away}.', '{come back} ya da {go back, look back}.', '{give away, give back, run away} ya da {get away}.'], ornek: 'Last Page: She’s here! She’s got to me. First Page: I remember her. She nearly ran away on day one. Last Page: What happens now? Will she throw us away? First Page: I don’t think so. She may give us away to a friend. Last Page: Or put us away on a high shelf. First Page: They always come back. They look back at me and laugh. Last Page: Why? First Page: “I’m a student.” That was her first sentence. Last Page: Listen to her now! She’s arguing with the radio.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tabelada {Keep away}, mağazada {money back}, sitede {Welcome back!} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Okun yönünü söyledim: uzağa mı, geriye mi?', 'Kendime bir {Welcome back} notu yazdım.'], ornek: 'On an electric box I read: Danger! Keep away! The arrow goes far from it. A shop says: Not happy? Get your money back. It returns to you. My language app says: Welcome back! I’d been away for three days. My own note for next week: Welcome back! The first unit’s waiting, and now you can laugh at it.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’ll lend you my bike, but I want it ___ by Sunday.',  secenek: ['back', ['away', '{away} uzağa. Geri istiyorsun: {back}.'], ['off', 'Geri istiyorsun: {want it back}.']],  tr: 'Bisikletimi veririm ama pazara kadar geri isterim.', neden: '{want / get / have something back}: geri almak.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'give', fiil: 'giving / away', cumle: 'The shop’s ___ free books today! Hurry!', cevap: ['giving away'],  tani: { 'giving back': '{give back} geri vermek. Bedava vermek: {give away}.', 'give away': '{shop’s} = {shop is} + {-ing}: {giving away}.', 'giving up': '{give up} vazgeçmek. Bedava vermek: {give away}.' },  tr: 'Dükkân bugün bedava kitap dağıtıyor! Acele et!', neden: '{give away}: para almadan vermek.' },
      { id: 'h3', tur: 'sec', cumle: 'I wrote to her in March, but she never wrote ___.',  secenek: ['back', ['away', 'Karşılık vermek dönen ok: {write back}.'], ['down', '{write down} not etmek. Karşılık: {write back}.']],  tr: 'Ona martta yazdım ama hiç cevap yazmadı.', neden: '{write back}: mektuba, mesaja cevap yazmak.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'got / away', cumle: 'The thieves ___ in a yellow car.', cevap: ['got away'],  tani: { 'got back': '{get back} dönmek. Kaçıp kurtulmak: {got away}.', 'get away': 'Olay geçmişte: {got away}.', 'got off': '{get off} inmek. Kaçmak: {got away}.' },  tr: 'Hırsızlar sarı bir arabayla kaçtı.', neden: '{get away}: kaçıp kurtulmak.' },
      { id: 'h5', tur: 'sec', cumle: 'Put the milk ___ in the fridge when you’ve finished.',  secenek: ['back', ['off', '{put off} ertelemek. Aldığın yere koymak: {put back}.'], ['on', '{put on} giymek. Aldığın yere koymak: {put back}.']],  tr: 'İşin bitince sütü buzdolabına geri koy.', neden: '{put something back}: aldığın yere geri koymak.' },
      { id: 'h6', tur: 'diz', tr: 'Geçmişe dönüp bakma.', parca: ['Don’t', 'look', 'back.'], sahte: ['away', 'after'],  neden: '{look back}: arkaya, geçmişe bakmak.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Ok uzaklaşıyorsa {away}; başladığı yere ya da sana dönüyorsa {back}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{give it back, throw them away, pay me back, put it away}: zamir hep ortada.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{give away} armağan, {throw away} çöp, {put away} dolap, {get away with} cezasız kurtulmak.' };
      }
    ]
  });
})();
