/* Ünite 42: Passive 1 (is done / was done) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [nesne, çoğul mu, fiil, etken özne, TR nesne, TR geniş, TR geçmiş, TR etken geçmiş] */
  var ISLER = {
    gunluk: [['this room', 0, 'clean', 'Bu oda', 'temizlenir', 'temizlendi'], ['the plants', 1, 'water', 'Çiçekler', 'sulanır', 'sulandı'], ['the bread', 0, 'make', 'Ekmek', 'yapılır', 'yapıldı'], ['the windows', 1, 'wash', 'Camlar', 'yıkanır', 'yıkandı'], ['the dog', 0, 'feed', 'Köpek', 'beslenir', 'beslendi'], ['the doors', 1, 'close', 'Kapılar', 'kapatılır', 'kapatıldı']],
    kariyer: [['the money', 0, 'count', 'Para', 'sayılır', 'sayıldı'], ['the orders', 1, 'check', 'Siparişler', 'kontrol edilir', 'kontrol edildi'], ['the report', 0, 'write', 'Rapor', 'yazılır', 'yazıldı'], ['the boxes', 1, 'send', 'Kutular', 'gönderilir', 'gönderildi'], ['the studio', 0, 'clean', 'Stüdyo', 'temizlenir', 'temizlendi'], ['the machines', 1, 'test', 'Makineler', 'denenir', 'denendi']]
  };
  function is() { return R.sec(ISLER[T.ayar.oku('baglam')] || ISLER.gunluk); }
  function bas(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  T.unite({
    no: 42,
    slogan: 'Yapan değil, yapılan',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı iş, iki anlatım. Önce sözü yapanla başlat, sonra işten etkilenenle. Fiile ne ekleniyor? Zamanı değiştirince hangi parça oynuyor?',
      gruplar: [['Hangi iş?', ['Sahne', 'Pencereler']], ['Söz kiminle başlıyor?', ['Yapanla', 'Yapılanla']], ['Ne zaman?', ['Her gün', 'Dün']]],
      kur: function (s) {
        return [
          [[{ parca: ['Kerem ', ['cleans', 'p-s'], ' the stage every day.'], tr: 'Sahneyi her gün Kerem temizler.' }, { parca: ['Kerem ', ['cleaned', 'p-s'], ' the stage yesterday.'], tr: 'Sahneyi dün Kerem temizledi.' }],
            [{ parca: ['The stage ', ['is', 'p-be'], ' ', ['cleaned', 'p-ing'], ' every day.'], tr: 'Sahne her gün temizlenir.' }, { parca: ['The stage ', ['was', 'p-be'], ' ', ['cleaned', 'p-ing'], ' yesterday.'], tr: 'Sahne dün temizlendi.' }]],
          [[{ parca: ['Kerem ', ['breaks', 'p-s'], ' the windows every day.'], tr: 'Pencereleri her gün Kerem kırar.' }, { parca: ['Kerem ', ['broke', 'p-s'], ' the windows yesterday.'], tr: 'Pencereleri dün Kerem kırdı.' }],
            [{ parca: ['The windows ', ['are', 'p-be'], ' ', ['broken', 'p-ing'], ' every day.'], tr: 'Pencereler her gün kırılır.' }, { parca: ['The windows ', ['were', 'p-be'], ' ', ['broken', 'p-ing'], ' yesterday.'], tr: 'Pencereler dün kırıldı.' }]]
        ][s[0]][s[1]][s[2]];
      },
      sonuc: 'Kerem sahneden indi, cümle bozulmadı. Formül: {be} + üçüncü biçim. Zamanı yalnızca {be} taşıyor ({is} → {was}); {cleaned, broken} hiç değişmedi.'
    },
    ogren: {
      sezdir: 'Bisikletini bıraktığın yerde yalnızca kesik bir kilit duruyor. {My bike was stolen!} Kim çaldı? Bilmiyorsun. Türkçede de “çalındı” dersin, “biri çaldı” demezsin. Haberin kahramanı hırsız değil, bisiklet.',
      mantik: [
        'Türkçe fiilin içine bir ek koyar: çal-**ın**-dı, yap-**ıl**-ır. İngilizce iki parça kullanır: {be} + fiilin **üçüncü biçimi**. {is made} yapılır, {was made} yapıldı. Zaman {be} üzerinde durur.',
        'Bu yapı yapan **bilinmiyorsa**, herkesçe belliyse ya da önemsizse gelir. Yapanı yine de söylemek istersen sona {by} koyarsın: {It was written by a child.} Soruda ve olumsuzda {do} yok, {be} yeter.'
      ],
      kurulum: [
        ['Yapılır', 'Cheese is made from milk. / Phones are sold here.', 'am/is/are + 3. biçim'],
        ['Yapıldı', 'The letter was sent. / The keys were found.', 'was/were + 3. biçim'],
        ['Olumsuz', 'I wasn’t asked. / It isn’t used.', 'be + not'],
        ['Soru', 'Was the door locked? / How is it cooked?', 'be öznenin önünde'],
        ['Yapanı söylemek', 'The song was written by her brother.', 'by + kişi']
      ],
      kullanim: [
        { ad: 'Yapan bilinmiyor', ac: 'Kaza, hırsızlık, kayıp eşya.', gunluk: [['My umbrella was taken from the cafe.', 'Şemsiyem kafeden alınmış.'], ['Three cars were damaged in the storm.', 'Fırtınada üç araba hasar gördü.']], kariyer: [['The office was broken into on Sunday.', 'Pazar günü ofise hırsız girdi.']] },
        { ad: 'Yapan belli ya da önemsiz', ac: 'Genel işleyiş, kurallar, üretim.', gunluk: [['The rubbish is collected on Tuesdays.', 'Çöp salı günleri toplanır.'], ['Breakfast is served until ten.', 'Kahvaltı ona kadar verilir.']], kariyer: [['We’re paid at the end of the month.', 'Maaşımız ay sonunda ödenir.']] },
        { ad: 'by ile yapan', ac: 'Yeni bilgi yapanın kendisiyse sona gelir.', gunluk: [['This soup was made by my son!', 'Bu çorbayı oğlum yaptı!']], kariyer: [['The logo was designed by a student.', 'Logoyu bir öğrenci tasarladı.']] },
        { ad: 'Soru', ac: '{be} öne geçer, {do/did} gelmez.', gunluk: [['Is this seat taken?', 'Burası dolu mu?'], ['When was this photo taken?', 'Bu fotoğraf ne zaman çekildi?']], kariyer: [['Were the tickets sold?', 'Biletler satıldı mı?']] },
        { ad: 'Yazılı duyurular', ac: '{be} çoğu kez düşer, üçüncü biçim kalır.', gunluk: [['Closed on Mondays = We are closed on Mondays.', 'Pazartesi günleri kapalıyız.']], kariyer: [['Cards accepted = Cards are accepted here.', 'Kart geçer.']] }
      ],
      yazim: [
        ['steal, stole, stolen → was stolen', 'Her zaman üçüncü biçim. was stole olmaz.'],
        ['It’s made here. = It is made here.', 'Buradaki ’s, is. Arkasında üçüncü biçim varsa has da olabilir: It’s broken / It’s stopped raining.']
      ],
      tuzaklar: [
        { yanlis: 'My wallet stole on the bus.', dogru: 'My wallet was stolen on the bus.', neden: '“Çalındı” tek kelime olduğu için {was} unutulur. {be} olmazsa hırsız cüzdanın kendisi olur.' },
        { yanlis: 'The window was broke last night.', dogru: 'The window was broken last night.', neden: '{was} yanında ikinci değil üçüncü biçim: {break, broke, broken}.' },
        { yanlis: 'This bridge built in 1950.', dogru: 'This bridge was built in 1950.', neden: 'Köprü kendini yapmadı. {was} + {built}.' },
        { yanlis: 'Did the letters sent yesterday?', dogru: 'Were the letters sent yesterday?', neden: 'Edilgen soruda {did} yok. {be} öne geçer: {were the letters sent}.' },
        { yanlis: 'The accident was happened at noon.', dogru: 'The accident happened at noon.', neden: '{happen, arrive, die} gibi fiillerin nesnesi yok, bu yüzden edilgeni de yok. Kaza kendiliğinden “olur”.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'The keys were found under the sofa.', durum: 'Kayıp anahtarlarla ilgili bir haber duydun. Ne biliyorsun?', secenekTr: true,
        secenek: ['Anahtarlar bulunmuş, kimin bulduğu söylenmiyor.', ['Anahtarlar koltuğun altına düşüyor.', '{were found} olup bitmiş: bulundu.'], ['Birisi anahtarları hâlâ arıyor.', '{found} “bulundu” demek. Arama bitmiş.']],
        tr: 'Anahtarlar koltuğun altında bulundu.', neden: '{were} + {found}: bulundu. Bulan kişi cümlede yok.', ipucu: ['{found}, {find} fiilinin üçüncü biçimi.', 'Cümlede bulan kişi geçiyor mu?'] },
      { id: 'n2', tur: 'yaz', zaman: 'kalip', kok: 'steal', fiil: 'be / steal', durum: 'Bisikletini kilitlemiştin. Döndüğünde yerinde yeller esiyordu.', cumle: 'My bike ___ yesterday.', cevap: ['was stolen'],
        tani: { stole: 'Böyle bisiklet hırsız olur! “Çalındı”: {was stolen}.', 'was stole': '{was} yanında üçüncü biçim: {steal, stole, stolen}.', 'is stolen': 'Dün oldu: {is} yerine {was}.' },
        tr: 'Bisikletim dün çalındı.', neden: 'Çalan belli değil, haberin kahramanı bisiklet: {was} + {stolen}.', ipucu: ['“Çalındı” iki parça ister.', '{was} + {steal} fiilinin üçüncü biçimi.'] },
      { id: 'n3', tur: 'sec', durum: 'Turist rehberi peynirin hikâyesini anlatıyor.', cumle: 'This cheese ___ from goat’s milk.',
        secenek: ['is made', ['makes', 'Peynir bir şey yapmıyor, kendisi yapılıyor: {is made}.'], ['is making', '{is making} “yapıyor” olur. Yapılan için üçüncü biçim: {made}.']],
        tr: 'Bu peynir keçi sütünden yapılır.', neden: 'Genel bir bilgi veriyorsun, kimin yaptığı önemsiz: {is} + {made}.', ipucu: ['Peynir yapan mı, yapılan mı?', '{is} + üçüncü biçim.'] },
      { id: 'n4', tur: 'diz', durum: 'Otel görevlisi odanın düzenini anlatıyor.', tr: 'Havlular her sabah değiştirilir.', parca: ['The towels', 'are', 'changed', 'every morning.'], sahte: ['change', 'is'],
        neden: 'Otelin düzeni, değiştiren önemsiz. {the towels} çoğul: {are} + {changed}.', ipucu: ['Havlular kendini değiştirmiyor.', 'Çoğul özneye hangi {be}?'] },
      { id: 'n5', tur: 'sec', durum: 'Müzede eski bir gitar var. Merak ettin.', cumle: 'When ___ this guitar made?',
        secenek: ['was', ['did', 'Edilgen soruda {did} yok. {be} öne geçer: {was}.'], ['has', 'Bitmiş bir tarih soruluyor: {was}.']],
        tr: 'Bu gitar ne zaman yapıldı?', neden: 'Gitar yapmadı, yapıldı. Edilgen soruda {did} gerekmez, {was} öne geçmek için yeter.', ipucu: ['{made} burada üçüncü biçim. Yanına ne gerekiyor?', 'Düz cümle: {It was made in ...}'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'invite', fiil: 'be / not / invite', durum: 'Herkes dünkü partiyi konuşuyor. Senin haberin bile yok.', cumle: 'I didn’t go because I ___.', cevap: ['wasn’t invited'],
        tani: { 'did not invite': 'Bu “davet etmedim” olur. Edilmeyen sensin: {wasn’t invited}.', 'was invited': 'Edilseydin giderdin. Olumsuz: {wasn’t invited}.', 'was not invite': '{was} yanında üçüncü biçim: {invited}.' },
        tr: 'Gitmedim, çünkü davet edilmedim.', neden: 'Seni çağırmadılar, işi yapan başkası. Edilgenin olumsuzunu {didn’t} değil, {be} kurar: {wasn’t invited}.', ipucu: ['“Davet etmedim” mi, “davet edilmedim” mi?', '{was} + {not} + üçüncü biçim.'] },
      { id: 'n7', tur: 'sec', durum: 'Duvardaki resme bakan misafir şaşırıyor. Ressam dört yaşındaki kızın.', cumle: 'It was painted ___ my daughter.',
        secenek: ['by', ['from', 'Yapan kişi {by} ile söylenir. {from} malzeme ya da çıkış yeri içindir.'], ['with', '{with} araç içindir: {with a brush}. Kişi için {by}.']],
        tr: 'Onu kızım yaptı.', neden: 'Şaşırtıcı bilgi yapanın kim olduğu. Kişiyi sona {by} ile eklersin.', ipucu: ['Türkçedeki “tarafından”.', 'Kişi mi, araç mı?'] },
      { id: 'n8', tur: 'diz', durum: 'Gece dolu yağdı. Sabah otoparka indin.', tr: 'Dün gece iki arabaya zarar geldi.', parca: ['Two cars', 'were', 'damaged', 'last night.'], sahte: ['damage', 'did'],
        neden: 'Arabalar bir şey yapmadı, doludan etkilendi: {were} + {damaged}.', ipucu: ['Arabalar mı zarar verdi, onlara mı zarar geldi?', 'Çoğul ve geçmiş: {were}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'close', fiil: 'be / close', durum: 'Pazartesi günü müzenin kapısındasınız.', diyalog: [['Deniz', 'Why is nobody here?'], ['Sen', 'Look at the sign. The museum ___ on Mondays.']], cevap: ['is closed'],
        tani: { closes: 'Tabela kapalı durumda olduğunu söylüyor: {is closed}.', 'was closed': 'Her pazartesi geçerli bir düzen: {is closed}.', 'is close': '{is close} “yakın” demek! Kapalı: {is closed}.' },
        tr: 'Tabelaya bak. Müze pazartesileri kapalı.', neden: 'Her pazartesi tekrarlanan genel düzen: {is} + {closed}. Tabelada {is} düşer.', ipucu: ['Her pazartesi geçerli: {is} mi, {was} mı?'] },
      { id: 'o2', tur: 'sec', durum: 'Restoranda alerjini soruyorsun.', diyalog: [['Sen', 'Excuse me, how ___?'], ['Garson', 'In olive oil, with a little garlic.']],
        secenek: ['is the fish cooked', ['does the fish cook', 'Balık yemek pişirmiyor! Pişirilen o: {is the fish cooked}.'], ['the fish is cooked', 'Soruda {is} öznenin önüne geçer: {is the fish cooked}.']],
        tr: 'Affedersiniz, balık nasıl pişiriliyor?', neden: 'Pişiren aşçı, pişirilen balık. Soru: {how} + {is} + özne + üçüncü biçim.', ipucu: ['Balık yapan mı, yapılan mı? Sonra soru sırası.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'hurt', fiil: 'be / anybody / hurt', durum: 'Kerem yoldaki kazayı anlatıyor.', diyalog: [['Kerem', 'A bus hit a tree near the school this morning.'], ['Sen', 'Oh no! ___?']], cevap: ['Was anybody hurt', 'Was anyone hurt'],
        tani: { 'did anybody hurt': 'Bu “kimse canını acıttı mı” gibi kalır. Edilgen soru: {Was anybody hurt?}', 'is anybody hurt': 'Kaza sabah oldu: {Was anybody hurt?}', 'were anybody hurt': '{anybody} tekil sayılır: {was}.', 'was anybody hurted': '{hurt, hurt, hurt}: üçü de aynı.' },
        tr: 'Eyvah! Yaralanan oldu mu?', neden: 'Yaralanmak başa gelen bir şey: edilgen. Soruda {was} öne geçer: {Was anybody hurt?}', ipucu: ['{hurt} üç biçimde de aynı. Başa hangi {be}?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora sana yöresinin bir yemeğini anlatıyor. Sen de kendi sevdiğin bir yemeği anlat: neyden yapılır, nasıl pişirilir, ne zaman yenir?', diyalog: [['Nora', 'It’s made from potatoes and cheese, and it’s cooked for an hour. Your turn!'], ['Sen', '...']],
        olcut: ['Yapılışı {is/are} + üçüncü biçim ile.', 'Yapanı söylemedim, çünkü önemli değil.', 'Tekil ve çoğulu ayırdım.'], ornek: 'My favourite is mantı. It’s made from flour, eggs and meat. The dough is cut into very small squares. They’re filled with meat and closed by hand. It’s boiled and served with yoghurt. In my family it’s always eaten on Sundays!' },
      { id: 'o5', tur: 'sec', secenekTr: true, durum: 'Müdür iki kişiye aynı soruyu soruyor: Kırılan ekran ne oldu?', diyalog: [['Sam', 'I dropped the screen and broke it.'], ['Deniz', 'The screen was broken.']],
        secenek: ['Sam sorumluluğu alıyor, Deniz kimin kırdığını söylemiyor.', ['Deniz ekranı kendisinin kırdığını söylüyor.', '{was broken} yapanı gizler. Deniz isim vermiyor.'], ['İkisi de aynı bilgiyi veriyor.', 'Sam {I} ile başlıyor. Deniz’in cümlesinde yapan kişi yok.']],
        tr: 'Sam: Ekranı düşürüp kırdım. Deniz: Ekran kırıldı.', neden: 'Edilgen yapı yapanı sahneden indirir. Bu bazen nezaket, bazen kaçıştır.', ipucu: ['Hangi cümlede kıran kişi var?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'send', fiil: 'be / send', durum: 'Müşteri siparişini soruyor. Ekranda dünün tarihi var.', diyalog: [['Müşteri', 'Hello, I’m still waiting for my books.'], ['Sen', 'Let me check. They ___ yesterday, so they’ll be with you tomorrow.']], cevap: ['were sent'],
        tani: { sent: 'Kitaplar bir şey göndermedi, gönderildi: {were sent}.', 'was sent': '{they} çoğul: {were sent}.', 'are sent': 'Dün oldu: {were sent}.', 'were send': '{were} yanında üçüncü biçim: {sent}.' },
        tr: 'Bir bakayım. Dün gönderilmiş, yarın elinizde olur.', neden: 'Müşteri için önemli olan kitaplar, gönderen kişi değil: {were} + {sent}.', ipucu: ['{they} ve {yesterday}: hangi {be}?'] },
      { id: 'o7', tur: 'diz', durum: 'Eski bir şarkı çalıyor. Kim yazmış, biliyorsun.', tr: 'Bu şarkı on yedi yaşında bir çocuk tarafından yazıldı.', parca: ['This song', 'was', 'written', 'by', 'a seventeen-year-old.'], sahte: ['wrote', 'from'],
        neden: 'Şaşırtıcı bilgi yapanın kendisi: {by} ile sona gelir.', ipucu: ['{write, wrote, ...} ve “tarafından”.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Bir nesnenin hayatını anlat: bir kitap, bir tişört ya da eski bir sandalye. Nerede yapıldı, kime satıldı, nasıl kayboldu, nerede bulundu?',
        olcut: ['Olaylar {was/were} + üçüncü biçim ile.', 'En az iki kural dışı fiil var.', '{by} yalnızca yapan önemliyse geçti.'], ornek: 'I’m an old blue chair. I was made in Bursa in 1962. I was bought by a young teacher. For thirty years I was used every day. Then one of my legs was broken, and I was left in a garage. Last month I was found by her grandson. I was painted, and now I’m loved again!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Mahallende ya da apartmanında işler nasıl yürür? Çöp, temizlik, kapı, bahçe: ne ne zaman yapılır? Yeni taşınan birine anlat.', kariyer: 'İş yerinde ya da okulunda işler nasıl yürür? Kapılar, siparişler, toplantılar: ne ne zaman yapılır? Yeni başlayan birine anlat.',
        olcut: ['Düzeni {is/are} + üçüncü biçim ile anlattım.', 'Her cümlede sıklık ya da saat var.', 'Bir de olumsuz cümlem var.'], ornek: 'Welcome! The front door is locked at eleven. The rubbish is collected on Mondays and Thursdays. The stairs are cleaned every Saturday. Letters are left on the small table. The garden isn’t used in winter. And the cat is fed by everyone!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Gazete muhabirisin. Mahallende tuhaf ama zararsız bir olay uydur ve haberini yaz. Suçlu henüz bilinmiyor.',
        olcut: ['Yapan bilinmediği için edilgen kullandım.', 'Zaman ve yer verdim.', 'Bir tanığın sözünü ekledim.'], ornek: 'Forty chocolate cakes were stolen from a bakery in Rize last night. The door wasn’t broken, and the money wasn’t touched. A small shoe was found near the oven. “I was woken by laughing,” said a neighbour. The town’s children were asked, but nobody was hungry this morning!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Etiketlerde {Made in ...}, tabelalarda {Closed}, internette {Sold out} yazar. Üç örnek bul ya da hatırla. Düşen parçayı geri koyup tam cümle yap.',
        olcut: ['Gerçek örnekler yakaladım.', 'Düşen {is/are} parçasını geri koydum.', 'Bir tane de kendi tabelamı yazdım.'], ornek: 'Made in Italy: These shoes are made in Italy. Sold out: All the tickets are sold. My sign for the kitchen: Dishes are washed here, not left here!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The film ___ in Cappadocia in 2012.', secenek: ['was made', ['made', 'Film bir şey yapmadı, çekildi: {was made}.'], ['is made', '2012 bitmiş bir zaman: {was}.']], tr: 'Film 2012’de Kapadokya’da çekildi.', neden: 'Film çekilen şey, yıl da bitmiş bir zaman: {was} + {made}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'speak', fiil: 'be / speak', cumle: 'Four languages ___ in this family.', cevap: ['are spoken'], tani: { speak: 'Diller konuşmuyor, konuşuluyor: {are spoken}.', 'are spoke': '{speak, spoke, spoken}: üçüncü biçim.', 'is spoken': '{four languages} çoğul: {are}.' }, tr: 'Bu ailede dört dil konuşulur.', neden: 'Dilleri aile konuşur, diller konuşulur. Çoğul özne: {are} + {spoken}.' },
      { id: 'h3', tur: 'sec', cumle: 'Something strange ___ on the train this morning.', secenek: ['happened', ['was happened', '{happen} nesne almaz, edilgeni olmaz: {happened}.'], ['is happened', '{happen} {be} ile bu yapıya girmez: {happened}.']], tr: 'Bu sabah trende garip bir şey oldu.', neden: '{happen} nesne almaz: olay kendiliğinden olur, kimse onu “yapmaz”. Edilgeni de yok.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'use', fiil: 'be / not / use', cumle: 'That door ___ any more. Please go round the back.', cevap: ['isn’t used'], tani: { 'does not use': 'Kapı bir şey kullanmıyor, kullanılmıyor: {isn’t used}.', 'was not used': '{any more} “artık” demek, şu anki düzen: {isn’t used}.', 'is not use': '{is} yanında üçüncü biçim: {used}.' }, tr: 'O kapı artık kullanılmıyor. Lütfen arkadan dolaşın.', neden: '{any more} “artık” demek: şu anki düzen, olumsuz. {isn’t} + {used}.' },
      { id: 'h5', tur: 'sec', cumle: '___ the photos taken in summer or winter?', secenek: ['Were', ['Did', 'Edilgen soruda {did} yok: {Were ... taken}.'], ['Was', '{the photos} çoğul: {were}.']], tr: 'Fotoğraflar yazın mı çekildi, kışın mı?', neden: 'Çoğul, geçmiş, edilgen soru: {Were the photos taken?}' },
      { id: 'h6', tur: 'diz', tr: 'Bu ev büyükbabam tarafından boyandı.', parca: ['This house', 'was', 'painted', 'by', 'my grandpa.'], sahte: ['paint', 'with'], neden: '{was} + {painted}, yapan {by} ile sonda.' }
    ],

    uret: [
      function () {
        var o = is(), v = T.dil.v3(o[2]), b = o[1] ? 'were' : 'was', d = R.sec([['yesterday', 'dün'], ['last night', 'dün gece'], ['an hour ago', 'bir saat önce']]), t = {};
        t[T.dil.v2(o[2])] = 'Böyle işi yapan o olur. “' + o[5] + '”: {' + b + ' ' + v + '}.';
        t[(o[1] ? 'was ' : 'were ') + v] = 'Özne ' + (o[1] ? 'çoğul' : 'tekil') + ': {' + b + '}.';
        t[(o[1] ? 'are ' : 'is ') + v] = 'Olay bitti: {' + b + ' ' + v + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: 'be / ' + o[2], tani: t, cumle: bas(o[0]) + ' ___ ' + d[0] + '.', cevap: [b + ' ' + v], tr: o[3] + ' ' + d[1] + ' ' + o[5] + '.', neden: 'Geçmiş edilgen: {' + b + '} + {' + v + '}.' };
      },
      function () {
        var o = is(), v = T.dil.v3(o[2]), b = o[1] ? 'are' : 'is', ne = R.sec([['every day', 'her gün'], ['once a week', 'haftada bir'], ['on Mondays', 'pazartesileri']]), t = {};
        t[o[1] ? o[2] : T.dil.ekS(o[2])] = 'Böyle işi yapan o olur. “' + o[4] + '”: {' + b + ' ' + v + '}.';
        t[(o[1] ? 'is ' : 'are ') + v] = 'Özne ' + (o[1] ? 'çoğul' : 'tekil') + ': {' + b + '}.';
        t[(o[1] ? 'were ' : 'was ') + v] = 'Süregelen bir düzen: {' + b + ' ' + v + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: 'be / ' + o[2], tani: t, cumle: bas(o[0]) + ' ___ ' + ne[0] + '. It’s a rule here.', cevap: [b + ' ' + v], tr: o[3] + ' ' + ne[1] + ' ' + o[4] + '. Burada kural böyle.', neden: 'Genel düzen, edilgen: {' + b + '} + {' + v + '}.' };
      },
      function () {
        var o = is(), v = T.dil.v3(o[2]), b = o[1] ? 'Were' : 'Was';
        return { tur: 'sec', cumle: '___ ' + o[0] + ' ' + v + ' yesterday?',
          secenek: [b, ['Did', 'Edilgen soruda {did} yok. {be} öne geçer: {' + b + '}.'], [o[1] ? 'Was' : 'Were', 'Özne ' + (o[1] ? 'çoğul' : 'tekil') + ': {' + b.toLowerCase() + '}.']],
          tr: o[3] + ' dün ' + o[5] + ' ' + ({ a: 'mı', ı: 'mı', e: 'mi', i: 'mi', o: 'mu', u: 'mu', ö: 'mü', ü: 'mü' }[o[5].slice(-1)]) + '?', neden: 'Edilgen soru: {' + b + '} + özne + {' + v + '}.' };
      }
    ]
  });
})();
