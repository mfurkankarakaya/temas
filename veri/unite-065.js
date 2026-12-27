/* Ünite 65: Sıfat + to (easy to use, nice of you to help, glad to see, the first to arrive, sure to win) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [şey, be, sıfat, fiil + kalan, o şeyi nesne yapan hâli, TR]: It’s easy to open this box ↔ This box is easy to open */
  var KOLAY = {
    gunluk: [
      ['Your handwriting', 'is', 'difficult', 'read', 'it', 'El yazını okumak zor.'], ['These boots', 'are', 'easy', 'clean', 'them', 'Bu botları temizlemek kolay.'], ['That river', 'is', 'dangerous', 'cross', 'it', 'O nehri geçmek tehlikeli.'], ['My uncle’s jokes', 'are', 'hard', 'forget', 'them', 'Dayımın şakalarını unutmak zor.']
    ],
    kariyer: [
      ['This program', 'is', 'easy', 'use', 'it', 'Bu programı kullanmak kolay.'], ['The new manager', 'is', 'difficult', 'please', 'her', 'Yeni müdürü memnun etmek zor.'], ['These boxes', 'are', 'difficult', 'carry', 'them', 'Bu kutuları taşımak zor.'], ['Your office', 'is', 'hard', 'find', 'it', 'Ofisini bulmak zor.']
    ]
  };
  /* [sıfat, kişi, iş, devam, TR]: It was kind of you to ... */
  var INCE = {
    gunluk: [['kind', 'you', 'wait', ' for me', 'Beni beklemen büyük incelik.'], ['silly', 'me', 'leave', ' the keys in the door', 'Anahtarı kapıda bırakmam akılsızlık.'], ['nice', 'Ece', 'bring', ' flowers', 'Ece’nin çiçek getirmesi hoştu.'], ['clever', 'the cat', 'open', ' the fridge', 'Kedinin buzdolabını açması akıllıca.']],
    kariyer: [['generous', 'them', 'pay', ' for everyone', 'Herkesin hesabını ödemeleri cömertçeydi.'], ['careless', 'him', 'lose', ' the contract', 'Sözleşmeyi kaybetmesi özensizlikti.'], ['kind', 'your boss', 'give', ' you a day off', 'Patronunun sana bir gün izin vermesi incelik.'], ['wrong', 'me', 'send', ' it without asking', 'Sormadan göndermem doğru değildi.']]
  };
  /* sıra, kesinlik, duygu: [cümle başı, fiil, devam, kalıp, TR] */
  var OTEKI = [['Kerem’s always the first ', 'arrive', ' at a party', 'the first to', 'Partiye hep ilk gelen Kerem’dir.'], ['I was surprised ', 'see', ' Sam in a suit', 'surprised to', 'Sam’i takım elbiseyle görünce şaşırdım.'], ['Don’t worry. She’s sure ', 'call', ' tonight', 'sure to', 'Merak etme. Bu akşam mutlaka arar.'], ['I’m sorry ', 'hear', ' about your cat', 'sorry to', 'Kedini duyduğuma üzüldüm.'], ['Mina was the last ', 'leave', ' the room', 'the last to', 'Odadan en son Mina çıktı.'], ['It’s likely ', 'rain', ' at the weekend', 'likely to', 'Hafta sonu yağmur yağması olası.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function kucuk(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  T.unite({
    no: 65,
    slogan: 'Kullanması kolay, görmesi hoş',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı gerçek, iki ayrı baş. Önce {It’s} ile başla, sonra şeyi cümlenin başına taşı. Taşınan kelimenin eski yerinde ne kalıyor?',
      gruplar: [['Ne hakkında?', ['Bu soru', 'Kerem', 'Bu ayakkabı']], ['Cümle nasıl başlıyor?', ['It’s ... ile', 'Şeyin kendisiyle']]],
      kur: function (s) {
        return [
          [{ parca: ['It’s ', ['difficult', 'p-be'], ' ', ['to answer', 'p-ing'], ' ', ['this question', 'p-s'], '.'], tr: 'Bu soruyu cevaplamak zor.' }, { parca: [['This question', 'p-s'], ' is ', ['difficult', 'p-be'], ' ', ['to answer', 'p-ing'], '.'], tr: 'Bu soru, cevaplaması zor bir soru.' }],
          [{ parca: ['It’s ', ['easy', 'p-be'], ' ', ['to talk to', 'p-ing'], ' ', ['Kerem', 'p-s'], '.'], tr: 'Kerem’le konuşmak kolay.' }, { parca: [['Kerem', 'p-s'], ' is ', ['easy', 'p-be'], ' ', ['to talk to', 'p-ing'], '.'], tr: 'Kerem, konuşması kolay biri.' }],
          [{ parca: ['It’s ', ['impossible', 'p-be'], ' ', ['to run in', 'p-ing'], ' ', ['these shoes', 'p-s'], '.'], tr: 'Bu ayakkabılarla koşmak imkânsız.' }, { parca: [['These shoes', 'p-s'], ' are ', ['impossible', 'p-be'], ' ', ['to run in', 'p-ing'], '.'], tr: 'Bu ayakkabılar koşmaya hiç gelmez.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Şey başa taşınınca eski yeri **boş** kaldı, yerine {it} konmadı: {This question is difficult to answer.} Fiilin edatı varsa sona yapışık kalıyor: {easy to talk to}.'
    },
    ogren: {
      sezdir: 'Yeni telefon kutudan çıktı. Kılavuz iki yüz sayfa, altmış dilde. Büyükannen telefonu eline alıyor, üç dakikada herkese kalp gönderiyor. “Kullanması ne kolaymış!” {It’s easy to use.} Kılavuz hâlâ kutuda.',
      mantik: [
        'Sıfattan sonra iş gelecekse {to} + yalın fiil: {easy to use, hard to find, nice to meet you}. Şeyi başa alırsan fiilin arkasını **boş bırak**: {This phone is easy to use.} Sona {it} eklenmez, çünkü telefon zaten başta duruyor.',
        'Birinin davranışını yorumlarken araya {of} + kişi girer: {It was kind of you to come.} Duygunun nedeni de {to} ile gelir: {I’m glad to see you.} Sıralama ve kesinlik de öyle: {the first to arrive, the only one to know, sure to win, likely to rain}.'
      ],
      kurulum: [
        ['-mesi kolay, zor', 'It’s hard to find a taxi here.', 'It’s + sıfat + to'],
        ['Kullanması kolay', 'This map is easy to read.', 'şey + be + sıfat + to (sonda it yok)'],
        ['-men incelik', 'It was nice of you to call.', 'sıfat + of + kişi + to'],
        ['-diğime sevindim', 'I’m happy to help. / Sorry to hear that.', 'duygu + to'],
        ['İlk, son, mutlaka', 'She was the first to speak. / He’s sure to be late.', 'the first, the last, sure, likely + to']
      ],
      kullanim: [
        { ad: 'It’s easy to ...', ac: 'İşin kendisi hakkında yorum.', gunluk: [['It’s dangerous to swim here.', 'Burada yüzmek tehlikeli.'], ['It’s nice to be home.', 'Evde olmak güzel.']], kariyer: [['It’s difficult to find good staff.', 'İyi eleman bulmak zor.']] },
        { ad: 'It’s easy to use', ac: 'Şey başta, fiilin arkası boş.', gunluk: [['Is your house easy to find?', 'Evini bulmak kolay mı?'], ['Ece’s very interesting to talk to.', 'Ece’yle konuşmak çok ilginç.']], kariyer: [['The new system is simple to use.', 'Yeni sistemi kullanmak basit.']] },
        { ad: 'It’s nice of you to ...', ac: 'Davranışı değil, davrananı da övüyor ya da eleştiriyorsun.', gunluk: [['It was brave of you to tell the truth.', 'Doğruyu söylemen cesurcaydı.']], kariyer: [['It’s very kind of them to invite us.', 'Bizi davet etmeleri büyük incelik.']] },
        { ad: 'Duygunun nedeni', ac: '{glad, happy, pleased, surprised, sorry, sad} + {to}.', gunluk: [['I was so happy to get your letter.', 'Mektubunu alınca çok sevindim.']], kariyer: [['We’re pleased to offer you the job.', 'Size bu işi teklif etmekten memnunuz.']] },
        { ad: 'the first to, sure to', ac: '{the first, the only} gibi sıralardan ve {sure, likely} gibi olasılıklardan sonra {to} gelir.', gunluk: [['You’re the only person to remember my birthday.', 'Doğum günümü hatırlayan tek kişi sensin.']], kariyer: [['The meeting’s likely to be long.', 'Toplantı büyük olasılıkla uzun sürer.']] }
      ],
      yazim: [
        ['Nice to meet you.', 'İlk tanışmada. Daha önce tanıştıysanız Nice to see you.'],
        ['easy / easily', 'be yanında sıfat: It’s easy to open. Fiil yanında zarf: It opens easily.']
      ],
      tuzaklar: [
        { yanlis: 'This book is easy to read it.', dogru: 'This book is easy to read.', neden: 'Kitap zaten başta. Sondaki {it} aynı şeyi ikinci kez söyler.' },
        { yanlis: 'It was nice from you to help.', dogru: 'It was nice of you to help.', neden: '“Senden” gibi düşünme. Davranışın sahibini {of} gösterir.' },
        { yanlis: 'I am difficult to wake up early.', dogru: 'It’s difficult for me to wake up early.', neden: 'Türkçede “benim için zor”. Zor olan sen değilsin, iş: {It’s difficult for me}.' },
        { yanlis: 'He was the first who he came.', dogru: 'He was the first to come.', neden: '“İlk gelen” tek hamlede: {the first to} + yalın fiil.' },
        { yanlis: 'Nice to meeting you.', dogru: 'Nice to meet you.', neden: 'Sıfattan sonraki {to} fiilin işaretidir, arkasında yalın fiil durur.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'She’s easy to talk to.', durum: 'Mina yeni komşunuzdan söz ediyor. Ne diyor?', secenekTr: true,
        secenek: ['Komşuyla rahatça sohbet ediliyor.', ['Komşu çok kolay konuşuyor, hiç susmuyor.', 'Konuşan Mina: {It’s easy to talk to her.} Komşu, kendisiyle konuşulan kişi.'], ['Komşuyla konuşmak zor.', '{easy} kolay demek. Mina memnun.']],
        tr: 'Onunla konuşması kolay.', neden: '{She} başta ama işi yapan o değil: {it’s easy to talk to her}.', ipucu: ['Sondaki {to} kiminle konuşulduğunu gösteriyor.', 'Cümleyi {It’s easy to ...} ile yeniden kur.'] },
      { id: 'n2', tur: 'sec', durum: 'Büyükannenin tarifini okumaya çalışıyorsun. Yazılar minicik.', cumle: 'Her handwriting is really hard ___.',
        secenek: ['to read', ['to read it', 'Yazı cümlenin başında. Sona {it} eklenmez: {hard to read}.'], ['reading', 'Sıfatın arkasında {to} + yalın fiil: {hard to read}.']],
        tr: 'El yazısını okumak gerçekten zor.', neden: 'Şey başa geçince fiilin arkası boş kalır: {hard to read}.', ipucu: ['Okunan şey cümlenin neresinde?', 'Aynı şeyi iki kez söylemeye gerek var mı?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'kind / you / help', durum: 'Hiç tanımadığın biri valizini dördüncü kata taşıdı.', cumle: 'Thank you so much! It was very ___ me.', cevap: ['kind of you to help'],
        tani: { 'kind from you to help': 'Davranışın sahibini {of} gösterir: {kind of you}.', 'kind of you help': 'Araya {to} girer: {kind of you to help}.', 'kind for you to help': '{for you} “senin için” demek. İnceliği yapan {of you}.', 'kind of you helping': 'Sıfat + {of} + kişi arkasında {to} + yalın fiil.' },
        tr: 'Çok teşekkür ederim! Bana yardım etmeniz büyük incelik.', neden: 'Davrananı övmek: sıfat + {of} + kişi + {to} + yalın fiil.', ipucu: ['İnceliğin sahibini hangi edat gösterir?', '{kind} + {of you} + {to} + ...'] },
      { id: 'n4', tur: 'diz', durum: 'Tren istasyonu. Üç yıldır görmediğin kuzenine sarılıyorsun.', tr: 'Seni yeniden görmek çok güzel.', parca: ['It’s', 'so good', 'to see', 'you', 'again.'], sahte: ['seeing', 'for'],
        neden: 'Sıfat + {to} + yalın fiil. Görülen kişi fiilin arkasında.', ipucu: ['Cümle {It’s} ile başlıyor, yani {you} yerinde duruyor.', '{good} arkasına {to} + yalın fiil.'] },
      { id: 'n5', tur: 'sec', durum: 'Sınıfta herkes soruyu düşünüyor. Bir el havaya fırladı: Ece.', cumle: 'Ece was the first ___.',
        secenek: ['to answer', ['answering', '{the first} arkasında {to} + yalın fiil gelir: {the first to answer}.'], ['who to answer', 'Ya {who answered} ya da kısaca {to answer}.']],
        tr: 'İlk cevap veren Ece’ydi.', neden: '{the first, the last, the only} arkasında {to} + yalın fiil: “ilk ... -en”.', ipucu: ['“İlk cevap veren” kısa yoldan nasıl söylenir?', '{the first} + {to} + ...'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'hear', fiil: 'sorry / hear', durum: 'Sam sesli mesaj bırakmış: köpeği hastaymış. Ona yazıyorsun.', cumle: 'Oh, I’m really ___ that. Is he any better?', cevap: ['sorry to hear'],
        tani: { 'sorry for hear': 'Duygunun nedeni burada {to} ile gelir: {sorry to hear}.', 'sorry hearing': 'Araya {to}, arkasına yalın fiil: {sorry to hear}.', 'sorry for hearing': 'Bu, duyduğun için özür dilemek olur. Üzülmek {sorry to hear}.', 'sorry to heard': '{to} yanında fiil yalın: {hear}.' },
        tr: 'Ah, bunu duyduğuma gerçekten üzüldüm. Biraz daha iyi mi?', neden: 'Kötü haberin hazır karşılığı: {sorry to hear that}.', ipucu: ['Özür dilemiyorsun, üzülüyorsun.', '{sorry} + {to} + yalın fiil.'] },
      { id: 'n7', tur: 'sec', durum: 'Kara bulutlar tepede. Deniz piknik örtüsünü seriyor.', cumle: 'It’s ___ rain. Look at the sky!',
        secenek: ['likely to', ['likely', 'Araya {to} girer: {likely to rain}.'], ['probably to', '{probably} bir zarf, {to} istemez: {It’ll probably rain}. Burada {likely to}.']],
        tr: 'Büyük olasılıkla yağmur yağacak. Gökyüzüne bak!', neden: 'Olasılık bildiren {likely} bir sıfattır ve {to} + yalın fiil alır.', ipucu: ['{likely} de {sure} gibi davranır.', 'Boşluktan sonra yalın bir fiil var.'] },
      { id: 'n8', tur: 'diz', durum: 'Kerem ormandan mantar topladı, tencereye atmak üzere.', tr: 'O mantarları yemek tehlikeli!', parca: ['Those mushrooms', 'are', 'dangerous', 'to eat!'], sahte: ['them', 'eating!'],
        neden: 'Mantar başta durduğu için sona {them} gelmez.', ipucu: ['Yenilen şey cümlenin başında.', 'Sıfat + {to} + yalın fiil, sonra nokta.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'open', fiil: 'impossible / open', durum: 'Plastik ambalajlı makas aldın. Açmak için makas gerekiyor.', diyalog: [['Ece', 'Why are you biting that box?'], ['Sen', 'Because it’s ___!']], cevap: ['impossible to open'],
        tani: { 'impossible to open it': 'Kutu {it’s} içinde zaten var. Sonda bir daha söylenmez.', 'impossible opening': 'Sıfatın arkasında {to} + yalın fiil: {impossible to open}.', 'impossible for open': '{for} değil {to}: {impossible to open}.', 'impossible to be opened': 'Edilgene gerek yok, kısa yolu {impossible to open}.' },
        tr: 'Çünkü açması imkânsız!', neden: '{It} kutunun kendisi. Fiilin arkası bu yüzden boş kalır.', ipucu: ['{it’s} hangi şeyi gösteriyor? Onu sonda tekrarlama.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Kısa bir kelime cümleyi değiştiriyor. İki arkadaş Kerem’den söz ediyor.', diyalog: [['Nora', 'It was hard for Kerem to say no.'], ['Sam', 'It was silly of Kerem to say no.']],
        secenek: ['Nora Kerem’in zorlandığını, Sam akılsızlık ettiğini söylüyor.', ['Sam Kerem’in zorlandığını, Nora akılsızlık ettiğini söylüyor.', '{hard for}: iş ona zor geldi. Bu Nora’nın cümlesi.'], ['İkisi de Kerem’in “evet” dediğini anlatıyor.', 'İki cümlede de {say no} var: Kerem “hayır” dedi.']],
        tr: 'Nora: Hayır demek Kerem için zordu. Sam: Kerem’in hayır demesi akılsızlıktı.', neden: '{for} işin kime zor ya da kolay geldiğini, {of} davranışın kime ait olduğunu gösterir.', ipucu: ['{for Kerem} ile {of Kerem} aynı şeyi mi söylüyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'live', fiil: 'difficult / live with', durum: 'Ali ev arkadaşından dert yanıyor: gece üçte yemek, sabah beşte trompet.', diyalog: [['Ali', 'He’s a good person, but he’s ___!'], ['Mina', 'Poor you. Have you tried earplugs?']], cevap: ['difficult to live with'],
        tani: { 'difficult to live': '“Onunla yaşamak zor”: {with} sonda kalmalı.', 'difficult to live with him': 'O kişi {he’s} içinde. Sona {him} eklenmez.', 'difficult living with': 'Sıfatın arkasında {to} + yalın fiil: {difficult to live with}.' },
        tr: 'İyi biri ama onunla yaşamak çok zor!', neden: '{live with somebody} kalıbının {with} parçası sonda yapışık kalır.', ipucu: ['“Onunla yaşamak”: hangi edat? Cümlenin neresinde?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ülkenin dilini öğrenmeye başladı. Ona neyin kolay, neyin zor olduğunu söyle, cesaretini öv.', diyalog: [['Nora', 'I said “kaşık” in a shop yesterday, and everybody smiled!'], ['Sen', '...']],
        olcut: ['Bir {It’s easy / hard to ...}.', 'Şeyle başlayan bir cümle: {Turkish words are ... to ...}.', 'Bir {It was brave / nice of you to ...}.'], ornek: 'It was brave of you to try! Turkish is easy to read, because we say every letter. Long words are hard to say, but they’re fun. It’s difficult to understand my uncle, so don’t start with him. I’m happy to help you. You’re the first person to make our shopkeeper smile!' },
      { id: 'o5', tur: 'sec', durum: 'Kafede tanışma. Deniz elini uzatıyor.', diyalog: [['Deniz', 'Hi, I’m Deniz, Ece’s brother.'], ['Nora', 'Oh, hi! Nice ___. Ece talks about you all the time.']],
        secenek: ['to meet you', ['to meeting you', '{to} burada fiilin işareti, yalın fiil ister: {to meet you}.'], ['meet you', 'Araya {to} girer: {Nice to meet you}.']],
        tr: 'Aa, merhaba! Tanıştığıma memnun oldum. Ece hep senden söz eder.', neden: '{(It’s) nice to meet you}: baştaki {It’s} konuşurken düşer.', ipucu: ['Başta gizli bir {It’s} var. Sıfattan sonra ne gelir?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'the last / leave', durum: 'Sabah. Ofisin ışıkları bütün gece açık kalmış, kahve makinesi hâlâ sıcak.', diyalog: [['Müdür', 'Who was here late last night?'], ['Sam', 'Me. I was ___. Sorry!']], cevap: ['the last to leave', 'the last person to leave', 'the last one to leave'],
        tani: { 'the last leaving': '{the last} arkasında {to} + yalın fiil: {the last to leave}.', 'last to leave': 'Sıra bildirirken {the} gerekir: {the last to leave}.', 'the last leave': 'Araya {to} girer: {the last to leave}.' },
        tr: 'Bendim. En son ben çıktım. Pardon!', neden: 'Herkes gitti, en son sen çıktın. {the first, the last} arkasından gelen iş {to} ile bağlanır.', ipucu: ['{the first to} ile aynı kalıp, sıranın öbür ucu.'] },
      { id: 'o7', tur: 'diz', durum: 'Sınav yarın. Mina altı ay boyunca her gün çalıştı.', tr: 'Mina mutlaka geçer.', parca: ['Mina', 'is', 'sure', 'to pass.'], sahte: ['passing.', 'surely'],
        neden: '{be sure to} + yalın fiil: konuşan, sonucundan emin.', ipucu: ['{sure} de {likely} gibi bir sıfat: arkasında ne ister?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Seni büyüten ya da yetiştiren birini anlat. Onunla konuşmak, onu kızdırmak, ona hediye almak kolay mı? Sana yaptığı bir inceliği ve ilk ya da tek olduğu bir şeyi de yaz.',
        olcut: ['Kişiyle başlayan en az iki sıfat + {to} cümlesi.', 'Bir {It was kind / brave of ... to ...}.', 'Bir {the first / the only person to}.'], ornek: 'My aunt Leyla is easy to talk to, but she’s impossible to surprise. It’s hard to buy her a present, because she gives everything away. She was the first person in our family to go to university. When I failed my driving test, it was kind of her not to laugh. She was also the only one to come to my first concert. I was so happy to see her in the front row. She was asleep, but she was there!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Mahallendeki bir lokantaya, parka ya da pazara yorum yaz: bulması, park etmesi, beğenmesi kolay mı? Çalışanların bir inceliğini de ekle.', kariyer: 'Kullandığın bir programa ya da alete yorum yaz: öğrenmesi, kullanması, tamir etmesi kolay mı? Destek ekibinin bir inceliğini de ekle.',
        olcut: ['Şeyle başlayan en az iki cümle, sonda {it} yok.', 'Bir {It was nice of them to ...}.', 'Bir {likely to} ya da {sure to}.'], ornek: 'This app is easy to learn but hard to love. The buttons are difficult to see. It’s impossible to find the help page without help. When I wrote to the team, it was nice of them to call me back in an hour. They were happy to answer all my questions. If they change the colours, people are sure to like it more.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir canavar yatağın altında yaşıyor ve kendini tanıtan bir ilan yazıyor. Onunla yaşamak nasıl? Neyi kolay, neyi zor?',
        olcut: ['Edatı sonda kalan bir cümle: {easy to live with}.', 'Bir {It’s hard for me to ...}.', 'Bir {the first / the last to}.'], ornek: 'Friendly monster is looking for a bed. I’m quiet and easy to live with. I’m not expensive to feed, because I only eat socks. It’s hard for me to sleep in the light, so please buy dark curtains. My last family was sad to see me go. I’ll always be the first to say good night. I’m likely to say it at three in the morning.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Reklamlarda {easy to use}, tanışmalarda {Nice to meet you}, haberlerde {the first woman to ...} geçer. Üç örnek bul ya da hatırla. Sıfatı ve fiili göster, sonra birini {It’s ... to ...} ile yeniden kur.',
        olcut: ['Gerçek örnekler yakaladım.', 'Sıfat + {to} ikilisini gösterdim.', 'Bir cümleyi öbür biçimiyle kurdum.'], ornek: 'An advert says: It’s light and easy to carry. With “it’s” first, I can say: It’s easy to carry this bag. In the news I read: She’s the first woman to win the race. My sentence about my cat: She’s nice to look at, but it isn’t easy to touch her!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'This chair is really comfortable ___.', secenek: ['to sit in', ['to sit in it', 'Koltuk başta duruyor. Sona {it} eklenmez: {to sit in}.'], ['to sit', '“İçine oturmak”: {in} sonda kalmalı.']], tr: 'Bu koltukta oturmak gerçekten rahat.', neden: 'Şey başta, edat sonda: {comfortable to sit in}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'forget', fiil: 'silly / me / forget', cumle: 'It was ___ my umbrella. Look at my hair!', cevap: ['silly of me to forget'], tani: { 'silly for me to forget': 'Davranışın sahibini {of} gösterir: {silly of me}.', 'silly of me forget': 'Araya {to} girer: {silly of me to forget}.', 'silly of i to forget': 'Kişi nesne biçiminde: {me}.' }, tr: 'Şemsiyemi unutmam akılsızlıktı. Saçıma bak!', neden: 'Davranışı yorumlarken sıfat + {of} + kişi + {to}.' },
      { id: 'h3', tur: 'sec', cumle: 'Is it safe ___ this water?', secenek: ['to drink', ['drinking', '{It’s} + sıfat arkasında {to} + yalın fiil: {safe to drink}.'], ['for drink', '{for} bir isim ister. Fiil için {to drink}.']], tr: 'Bu suyu içmek güvenli mi?', neden: 'Soru olsa da kalıp aynı: {Is it} + sıfat + {to} + yalın fiil.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'sure / be', cumle: 'Take a jumper. It’s ___ cold up there.', cevap: ['sure to be'], tani: { 'sure be': 'Araya {to} girer: {sure to be}.', 'sure being': '{sure} arkasında {to} + yalın fiil: {sure to be}.', 'surely to be': '{be} yanında sıfat gelir: {sure}.' }, tr: 'Yanına bir kazak al. Yukarısı mutlaka soğuktur.', neden: '{be sure to} + yalın fiil: “mutlaka ... -r”.' },
      { id: 'h5', tur: 'sec', cumle: 'It’s easy ___ to say that. You aren’t the one with the broken leg!', secenek: ['for you', ['of you', '{of} davranışı yorumlar. “Senin için kolay”: {for you}.'], ['to you', 'Kolay ya da zor geldiği kişiyi {for} gösterir: {easy for you}.']], tr: 'Söylemesi senin için kolay. Bacağı kırık olan sen değilsin!', neden: 'İş kime kolay geliyor? {easy for} + kişi + {to}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu soruyu cevaplayan tek kişi sendin.', parca: ['You', 'were', 'the only person', 'to answer', 'this question.'], sahte: ['answering', 'who'], neden: '{the only person to} + yalın fiil: “-en tek kişi”.' }
    ],

    uret: [
      function () {
        var o = al(KOLAY), t = {}, c = o[2] + ' to ' + o[3];
        t[c + ' ' + o[4]] = 'O şey cümlenin başında. Sona {' + o[4] + '} eklenmez: {' + c + '}.';
        t[o[2] + ' ' + T.dil.ing(o[3])] = 'Sıfatın arkasında {to} + yalın fiil: {' + c + '}.';
        t[o[2] + ' ' + o[3]] = 'Araya {to} girer: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[3], fiil: o[2] + ' / ' + o[3], tani: t, cumle: 'It’s ' + o[2] + ' to ' + o[3] + ' ' + kucuk(o[0]) + '. = ' + o[0] + ' ' + o[1] + ' ___.', cevap: [c], tr: o[5], neden: 'Şey başa geçti, fiilin arkası boş kaldı.' };
      },
      function () {
        var o = al(INCE), kisi = o[1];
        return { tur: 'sec', cumle: 'It was ' + o[0] + ' ___' + o[3] + '.',
          secenek: ['of ' + kisi + ' to ' + o[2], ['from ' + kisi + ' to ' + o[2], 'Davranışın sahibini {of} gösterir: {' + o[0] + ' of ' + kisi + '}.'], ['of ' + kisi + ' ' + T.dil.ing(o[2]), 'Kişiden sonra {to} + yalın fiil: {to ' + o[2] + '}.']],
          tr: o[4], neden: 'Davrananı yorumluyorsun: sıfat + {of} + kişi + {to}.' };
      },
      function () {
        var o = R.sec(OTEKI), son = /\?$/.test(o[2]) ? '' : '.';
        return { tur: 'sec', cumle: o[0] + '___' + o[2] + son,
          secenek: ['to ' + o[1], [T.dil.ing(o[1]), 'Bu kalıp {to} + yalın fiil ister: {' + o[3] + ' ' + o[1] + '}.'], [o[1], 'Araya {to} girer: {' + o[3] + ' ' + o[1] + '}.']],
          tr: o[4], neden: '{' + o[3] + '} + yalın fiil: sıra, duygu ve olasılık aynı kalıbı paylaşır.' };
      }
    ]
  });
})();
