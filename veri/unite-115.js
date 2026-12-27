/* Ünite 115: unless; as long as, provided (that) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var HANGI = {
    gunluk: [['We’ll be late ', 'unless', 'if', '{if} dersen acele etmek geç bırakır! “-mezsek”: {unless}.', 'as long as', '{as long as} “-dığı sürece” der. “-mezsek”: {unless}.', ' we hurry.', 'Acele etmezsek geç kalacağız.'], ['You can borrow my car ', 'as long as', 'unless', '{unless} “-mezsen” der: dikkatli sürmezsen al! Şart: {as long as}.', 'as far as', '{as far as} mesafe ya da “bildiğim kadarıyla”. Şart: {as long as}.', ' you drive carefully.', 'Dikkatli sürmen şartıyla arabamı alabilirsin.'], ['Don’t call me ', 'unless', 'as long as', '{as long as} “-dığı sürece” der. “Acil değilse arama”: {unless}.', 'provided that not', '“-mezse” tek kelime: {unless}.', ' it’s an emergency.', 'Acil değilse beni arama.'], ['The dog can stay ', 'as long as', 'unless', '{unless} “sessiz olmazsa” der. Şart: {as long as}.', 'as well as', '{as well as} “hem de” demek. Şart: {as long as}.', ' he’s quiet.', 'Köpek sessiz olduğu sürece kalabilir.']],
    kariyer: [['We can’t start ', 'unless', 'if', '{if} dersen herkesin gelmesi engel olur! “-mezse”: {unless}.', 'as long as', '{as long as} “-dığı sürece” der. “-mezse”: {unless}.', ' everybody’s here.', 'Herkes burada olmazsa başlayamayız.'], ['You can work from home ', 'as long as', 'unless', '{unless} “bitirmezsen” der. Şart: {as long as}.', 'as far as', '{as far as} mesafe ya da “bildiğim kadarıyla”. Şart: {as long as}.', ' you finish on time.', 'Vaktinde bitirmen şartıyla evden çalışabilirsin.'], ['The shop will close ', 'unless', 'provided', '{provided} “şartıyla” der. “-mezse”: {unless}.', 'if', '{if} dersen müşteri dükkânı kapatır! “-mezse”: {unless}.', ' it gets more customers.', 'Daha çok müşteri gelmezse dükkân kapanacak.'], ['They’ll pay you back ', 'provided', 'unless', '{unless} “saklamazsan” der. Şart: {provided}.', 'provide', 'Bağlaç biçimi {provided} (ya da {providing}).', ' you keep the receipt.', 'Fişi saklaman şartıyla paranı iade ederler.']]
  };
  /* [ilk cümle (if ... not), cümle başı, cevap, fiil, sapma, neden, devam, TR] unless ile kur */
  var CEVIR = [['If you don’t eat, you can’t have cake.', 'You can’t have cake ', 'unless you eat', 'unless / you / eat', 'unless you do not eat', '{unless} olumsuzu içinde taşır: {unless you eat}.', '.', 'Yemezsen pasta yok.'], ['If it doesn’t rain, we’ll eat outside.', 'We’ll eat outside ', 'unless it rains', 'unless / it / rain', 'unless it will rain', '{unless} arkasında {will} gelmez: {unless it rains}.', '.', 'Yağmur yağmazsa dışarıda yeriz.'], ['If he doesn’t say sorry, I’m not going.', 'I’m not going ', 'unless he says sorry', 'unless / he / say sorry', 'unless he does not say sorry', '{unless} olumsuzu içinde taşır: {unless he says sorry}.', '.', 'Özür dilemezse gitmiyorum.'], ['If you don’t have a ticket, you can’t come in.', 'You can’t come in ', 'unless you have a ticket', 'unless / you / have a ticket', 'unless you do not have a ticket', '{unless} olumsuzu içinde taşır: {unless you have a ticket}.', '.', 'Biletin yoksa giremezsin.'], ['If she doesn’t call, I’ll worry.', 'I’ll worry ', 'unless she calls', 'unless / she / call', 'unless she call', '{she} ile {-s}: {unless she calls}.', '.', 'Aramazsa kaygılanırım.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] zaman ve biçim */
  var ZAMAN = [['You can stay as long as you ', 'wash', 'will wash', '{as long as} arkasında {will} gelmez: {wash}.', 'washing', 'Özneden sonra çekimli fiil gelir: {wash}.', ' the dishes.', 'Bulaşıkları yıkadığın sürece kalabilirsin.'], ['She won’t come unless we ', 'invite', 'will invite', '{unless} arkasında {will} gelmez: {invite}.', 'inviting', 'Özneden sonra çekimli fiil gelir: {invite}.', ' her.', 'Onu davet etmezsek gelmez.'], ['I’ll help you provided you ', 'help', 'will help', '{provided} arkasında {will} gelmez: {help}.', 'helps', '{you} ile {-s} yok: {help}.', ' me tomorrow.', 'Yarın bana yardım etmen şartıyla sana yardım ederim.'], ['Nothing will change unless somebody ', 'says', 'will say', '{unless} arkasında {will} gelmez: {says}.', 'say', '{somebody} tekil: {says}.', ' something.', 'Biri bir şey söylemezse hiçbir şey değişmez.'], ['He’s happy as long as he ', 'has', 'have', '{he} ile {has}.', 'will have', '{as long as} arkasında {will} gelmez: {has}.', ' a book.', 'Elinde bir kitap olduğu sürece mutludur.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 115,
    slogan: 'Bulaşığı yıkarsan kalabilirsin',
    kesif: {
      tur: 'tahmin',
      giris: 'Pazarlık masasındasın. Her cümlenin gizli bir şartı var. Durumu oku, karşındakinin ne dediğini yakala.',
      belirtiler: [
        { tr: 'Abla arabanın anahtarını uzatıyor ama parmağı hâlâ üstünde.', secenek: ['You can take it as long as you’re careful.', 'You can take it unless you’re careful.'], ipucu: 'Dikkatli olursan mı veriyor, olmazsan mı?', not: '✓ as long as: “-dığın sürece, şartıyla”.' },
        { tr: 'Kapıda görevli. Listede adın yok, geçit de yok.', secenek: ['You can’t come in unless you’re a member.', 'You can’t come in as long as you’re a member.'], ipucu: 'Üyeler girebiliyor mu?', not: '✓ unless: “üye değilsen”. İçinde bir “değil” saklı.' },
        { tr: 'Çocuk brokoliye bakıyor, anne tatlıyı saklıyor.', secenek: ['No ice cream unless you finish your dinner.', 'No ice cream if you finish your dinner.'], ipucu: 'Yemeği bitirince dondurma var mı, yok mu?', not: '✓ unless: “bitirmezsen yok”. if deseydi bitiren cezalı olurdu!' }
      ],
      sonuc: '{unless} = {if ... not}, “-mezse”: {unless you eat}. {as long as} ve {provided}: “şartıyla, -dığı sürece”. Üçünün arkasında da {will} yok.'
    },
    ogren: {
      sezdir: 'Ev arkadaşın soruyor: “Arkadaşım birkaç gün kalabilir mi?” Sen: “Bulaşığı yıkadığı sürece.” İşte pazarlık. {You can stay as long as you wash the dishes.} Aynı pazarlığı tersinden de kurarsın: {You can’t stay unless you wash the dishes}, “yıkamazsan kalamazsın”.',
      mantik: [
        '{unless} içinde bir {not} saklar: {unless you hurry} = {if you don’t hurry}. Arkasına bir daha {not} koyma. Cümlenin öbür yarısı çoğu zaman olumsuz ya da kötü haber: {We’ll be late unless we hurry. Don’t call me unless it’s urgent.}',
        '{as long as} (daha gündelik) ve {provided / providing} (biraz daha resmî): “şu şartla”. İzin ve sözlerde sık: {You can come as long as you’re quiet.} Gelecek anlatsa da arkada geniş zaman: {unless it rains}, {will rain} değil. {as far as I know} ise başka: “bildiğim kadarıyla”.'
      ],
      kurulum: [
        ['-mezse', 'We’ll miss it unless we run.', 'unless + özne + olumlu fiil'],
        ['Emir + unless', 'Don’t go unless you’re sure.', 'Don’t ... unless ...'],
        ['Şartıyla', 'You can come as long as you’re quiet.', 'as long as + cümle'],
        ['Resmî', 'We’ll help provided you pay first.', 'provided / providing + cümle'],
        ['Başta', 'Unless it rains, we’ll walk.', 'unless + cümle, + ana cümle']
      ],
      kullanim: [
        { ad: 'Uyarı', ac: 'Tek kurtuluş yolunu söylersin: “-mezsen”. Olumsuzluk {unless} içindedir, yanındaki fiil olumlu kalır.', gunluk: [['You’ll be cold unless you wear a coat.', 'Palto giymezsen üşürsün.']], kariyer: [['We’ll lose them unless we answer today.', 'Bugün cevap vermezsek onları kaybederiz.']] },
        { ad: 'Son çare', ac: '{Don’t ... unless ...}', gunluk: [['Don’t wake him unless it’s important.', 'Önemli değilse onu uyandırma.']], kariyer: [['Don’t sign it unless you’ve read it.', 'Okumadıysan imzalama.']] },
        { ad: 'İzin ve şart', ac: '{as long as}: evet, ama ...', gunluk: [['You can have a cat as long as you feed it.', 'Beslediğin sürece kedin olabilir.']], kariyer: [['You can leave early as long as you tell me.', 'Bana söylediğin sürece erken çıkabilirsin.']] },
        { ad: 'Yazılı şart', ac: '{provided}: sözleşme, duyuru, mektup.', gunluk: [['Pets are welcome provided they’re quiet.', 'Sessiz oldukları sürece evcil hayvanlar kabul edilir.']], kariyer: [['You’ll get the bonus provided you meet your goals.', 'Hedeflerini tutturman şartıyla ikramiyeyi alırsın.']] },
        { ad: 'Kısa pazarlık', ac: 'Cevap yalnızca şart olabilir.', gunluk: [['“Can I come?” “As long as you’re ready!”', '“Gelebilir miyim?” “Hazırsan!”']], kariyer: [['Not unless you ask politely.', 'Kibarca istemezsen olmaz.']] }
      ],
      yazim: [
        ['unless', 'Tek kelime. İkinci hecesi vurgulu: un-LESS.'],
        ['provided / providing', 'İkisi de “şartıyla”. provide yalın hâliyle “sağlamak” demek.']
      ],
      tuzaklar: [
        { yanlis: 'I’ll come unless I’m not busy.', dogru: 'I’ll come unless I’m busy.', neden: '“Meşgul olmazsam”daki “-maz” {unless} içinde zaten var. İkinci {not} anlamı tersine çevirir.' },
        { yanlis: 'We’ll go unless it will rain.', dogru: 'We’ll go unless it rains.', neden: '{if} gibi: gelecek ana cümlede, {unless} arkasında geniş zaman.' },
        { yanlis: 'As long as you hurry, you’ll miss the train.', dogru: 'Unless you hurry, you’ll miss the train.', neden: 'Acele edersen kaçırmazsın! “-mezsen” için {unless}, “şartıyla” için {as long as}.' },
        { yanlis: 'You can go out as long you do your homework.', dogru: 'You can go out as long as you do your homework.', neden: '{as long as} iki {as} taşır. Birini düşürürsen kalıp topallar.' },
        { yanlis: 'As long as I know, he’s in Rome.', dogru: 'As far as I know, he’s in Rome.', neden: '“Bildiğim kadarıyla” {as far as I know}. {as long as} süre ya da şart.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I won’t go unless you come with me.', durum: 'Sınıf toplantısı davetiyesi masada. Mina kollarını kavuşturdu. Ne dedi?', secenekTr: true,
        secenek: ['Benimle gelmezsen gitmem.', ['Benimle gelirsen gitmem.', '{unless}: “-mezse”. Mina seni yanında istiyor.'], ['Sen gitmezsen ben giderim.', '{I won’t go}: Mina gitmem diyor. Şartı senin gelmen.']],
        tr: 'Benimle gelmezsen gitmem.', neden: '{unless} olumsuzluğu kendi içinde taşır: “gelmezsen”. Bu yüzden arkasındaki fiil olumlu görünür.', ipucu: ['{unless} içinde bir “-mez” saklı.', 'Mina yalnız gitmek istiyor mu?'] },
      { id: 'n2', tur: 'sec', durum: 'Ev arkadaşın köpeğini getirmek istiyor. Sen halıya bakıyorsun.', cumle: 'Okay, he can stay ___ he doesn’t sleep on my bed.',
        secenek: ['as long as', ['unless', '{unless} zaten “-mezse” der, ardından {doesn’t} anlamı ters çevirir. Şart: {as long as}.'], ['as far as', '{as far as} mesafe ya da “bildiğim kadarıyla”. Şart: {as long as}.']],
        tr: 'Peki, yatağımda uyumadığı sürece kalabilir.', neden: 'İzin + şart: {as long as}, “-dığı sürece”.', ipucu: ['İzin veriyorsun ama bir şartla.', '“-dığı sürece” üç kelime.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'hurry', fiil: 'unless / we / hurry', durum: 'Trenin kalkmasına altı dakika var. Sam hâlâ ayakkabısını arıyor.', cumle: 'We’ll miss the train ___!', cevap: ['unless we hurry', 'unless we hurry up'],
        tani: { 'unless we do not hurry': '{unless} olumsuzu içinde taşır: {unless we hurry}.', 'unless we will hurry': '{unless} arkasında {will} gelmez: {unless we hurry}.', 'if we hurry': 'Acele edince mi kaçar? “-mezsek”: {unless we hurry}.', 'if we do not hurry': 'Doğru anlam! Bu sefer {unless} ile: {unless we hurry}.' },
        tr: 'Acele etmezsek treni kaçıracağız!', neden: '{unless} + olumlu fiil: “-mezsek”.', ipucu: ['“-mezsek” kelimesi olumsuzu taşıyor, fiil olumlu kalıyor.', '{will} yok, geniş zaman.'] },
      { id: 'n4', tur: 'diz', durum: 'Kütüphaneci fincanına bakıyor, sonra kitaplara.', tr: 'Dikkatli olduğun sürece içecek getirebilirsin.', parca: ['You can bring', 'a drink', 'as long as', 'you’re careful.'], sahte: ['as long', 'you’ll be careful.'],
        neden: 'İzin + {as long as} + geniş zaman: “dikkatli olduğun sürece”.', ipucu: ['İzin önce, şart sonra.', '{as long as} iki {as} taşır. {will} yok.'] },
      { id: 'n5', tur: 'sec', durum: 'Patron tatile çıkarken kapıda durup sana dönüyor. Telefonu sallıyor.', cumle: 'Don’t call me ___ the building’s on fire!',
        secenek: ['unless', ['if', '{if} dersen yangında aramayacaksın! “Yanmıyorsa”: {unless}.'], ['as long as', '{as long as} “yandığı sürece arama” olurdu! “-mezse”: {unless}.']],
        tr: 'Bina yanmıyorsa beni arama!', neden: '{Don’t ... unless ...}: yalnızca o durumda yap.', ipucu: ['Yangın olursa aramalı mısın?', '“Yalnızca yangında ara” demenin yolu.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'promise', fiil: 'as long as / you / promise', durum: 'Ece sırrını anlatmak üzere. Gözlerinin içine bakıyor.', cumle: 'I’ll tell you, ___ not to laugh.', cevap: ['as long as you promise'],
        tani: { 'as long you promise': 'İki {as} gerekir: {as long as you promise}.', 'as long as you will promise': '{as long as} arkasında {will} gelmez: {as long as you promise}.', 'unless you promise': '{unless} “söz vermezsen” der: tam tersi! Şart: {as long as you promise}.', 'as far as you promise': 'Şart: {as long as you promise}.' },
        tr: 'Gülmeyeceğine söz verirsen anlatırım.', neden: '{as long as} + geniş zaman: “şartıyla”.', ipucu: ['Söz verirsen anlatacak: şart.', 'Üç kelimelik kalıp, sonra özne ve fiil.'] },
      { id: 'n7', tur: 'sec', durum: 'Belediyenin çocuk bahçesi tabelası.', cumle: 'Dogs are welcome ___ they’re on a lead.',
        secenek: ['provided', ['unless', '{unless} “tasmalı değillerse” der: bir tek tasmalılar giremez! Şart: {provided}.'], ['provide', 'Yalın {provide} “sağlamak” demek. Bağlaç: {provided}.']],
        tr: 'Tasmalı olmaları şartıyla köpekler girebilir.', neden: 'Yazılı, biraz resmî şart: {provided (that)}.', ipucu: ['Tabela dili: “şartıyla”.', 'Bu bağlaç {-ed} ile biter.'] },
      { id: 'n8', tur: 'diz', durum: 'Hava kapalı ama karar verildi. Kerem mangalı taşıyor.', tr: 'Yağmur yağmazsa bahçede yeriz.', parca: ['Unless', 'it rains,', 'we’ll eat', 'in the garden.'], sahte: ['If', 'it won’t rain,'], alternatif: ['We’ll eat in the garden unless it rains.'],
        neden: '{Unless} başta da durur, ardından virgül. İçinde “-mezse” var.', ipucu: ['“-mezse” kelimesi başta.', 'Fiil olumlu, geniş zaman.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'unless / he / say', durum: 'Sam ile Ali küs. Sen ikisinin arasında gidip geliyorsun.', diyalog: [['Sen', 'Will you talk to him?'], ['Sam', 'Not ___ sorry first!']], cevap: ['unless he says'],
        tani: { 'unless he say': '{he} ile {-s}: {unless he says}.', 'unless he does not say': '{unless} olumsuzu içinde taşır: {unless he says}.', 'unless he will say': '{unless} arkasında {will} gelmez: {unless he says}.', 'if he says': '{Not if} tam tersini söyler. {Not unless}: {unless he says}.', 'unless he said': 'Şimdiki durum: {unless he says}.' },
        tr: 'Önce özür dilemezse olmaz!', neden: '{Not unless ...}: “... olmadan olmaz”. Tartışmaların kısa cevabı.', ipucu: ['{Not} + “-mezse”. Üçüncü tekil fiile dikkat.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu ortak bahçe için kural koyuyor.', diyalog: [['Ali', 'You can have a party as long as it finishes at ten.'], ['Nora', 'No parties unless I’m invited.']],
        secenek: ['Ali’nin şartı saat, Nora’nınki davet edilmek.', ['Nora’nın şartı saat, Ali’ninki davet edilmek.', '{as long as it finishes at ten}: saati söyleyen Ali.'], ['İkisi de partiye tamamen karşı.', 'İkisi de şart koyuyor: şart tutarsa parti var.']],
        tr: 'Ali: Onda bittiği sürece parti verebilirsin. Nora: Davet edilmezsem parti yok.', neden: '{as long as} şartı söyler, {unless} şart tutmazsa olacağı.', ipucu: ['Nora’nın cümlesinden “-mezsem”i çıkar.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'find', fiil: 'unless / I / find', durum: 'Pasaport kontrolüne iki saat var. Deniz üçüncü çantayı da boşalttı.', diyalog: [['Mina', 'Are we still going to Athens?'], ['Deniz', 'Not ___ my passport in the next ten minutes!']], cevap: ['unless I find'],
        tani: { 'unless i will find': '{unless} arkasında {will} gelmez: {unless I find}.', 'unless i do not find': '{unless} olumsuzu içinde taşır: {unless I find}.', 'unless i found': 'Önümüzdeki on dakika: {unless I find}.', 'if i find': '{Not if} tam tersini söyler: {unless I find}.', 'if i do not find': '{Not if ... not} düğümlenir. Kısası: {unless I find}.' },
        tr: 'On dakika içinde pasaportumu bulmazsam gitmiyoruz!', neden: '{Not unless I find ...}: tek çıkış yolu bu.', ipucu: ['“Bulmazsam”: {unless}, özne ve olumlu fiil.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ev arkadaşın olmak istiyor. Birlikte ev kurallarını pazarlık edin: neye izin var, neye yok?', diyalog: [['Nora', 'Can I bring my drums?'], ['Sen', '...']],
        olcut: ['Bir {as long as} ya da {provided}.', 'Bir {unless}, arkasında olumlu fiil.', 'Hiçbir şartta {will} yok.'], ornek: 'You can bring them as long as you play them in the bath. Nobody cooks fish unless everyone agrees. You can use my bike provided you put it back. Unless it’s your birthday, you wash your own cup. Your friends can stay as long as they don’t eat my cheese. What are your rules? No music before ten unless it’s mine? That’s not a rule. That’s war!' },
      { id: 'o5', tur: 'sec', durum: 'Bankadaki masada iki sayfalık form. Memur gözlüğünü düzeltiyor.', diyalog: [['Sam', 'Is that all? Can I go?'], ['Memur', 'We can’t give you the card ___ you sign here, sir.']],
        secenek: ['unless', ['if', '{if} dersen imzalayan kart alamaz! “-mezseniz”: {unless}.'], ['provided', '{provided} izinle gelir: {You can have it provided ...}. {can’t} ile “-mezse”: {unless}.']],
        tr: 'Burayı imzalamazsanız size kartı veremeyiz efendim.', neden: '{can’t ... unless}: şart tutmazsa izin yok.', ipucu: ['{can’t} olumsuz. Şartın “-mezse” hâli hangisi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'know', fiil: 'as far as / I / know', durum: 'Kapıcının oğlu soruyor: yan dairedeki profesör ne zaman dönecek?', diyalog: [['Ada', 'Is he still in Germany?'], ['Sen', '___, yes. But his light was on last night.']], cevap: ['As far as I know'],
        tani: { 'as long as i know': '“Bildiğim kadarıyla” süre değil: {As far as I know}.', 'as much as i know': 'Kalıbı {As far as I know}.', 'as far i know': 'İki {as} gerekir: {As far as I know}.', 'so far as i know': 'Bu da duyulur. Yaygını {As far as I know}.' },
        tr: 'Bildiğim kadarıyla evet. Ama dün gece ışığı yanıyordu.', neden: '{as far as I know}: “bildiğim kadarıyla”. {as long as} ile karıştırma.', ipucu: ['“Kadarıyla”: {long} değil, başka bir ölçü.'] },
      { id: 'o7', tur: 'diz', durum: 'Annen telefonda, sen dağda kamp yapıyorsun, şarj yüzde dokuz.', tr: 'Sesini duymazsam uyuyamam.', parca: ['I can’t', 'sleep', 'unless', 'I hear', 'your voice.'], sahte: ['I don’t hear', 'if'],
        neden: '{can’t ... unless} + olumlu fiil: “duymazsam”.', ipucu: ['{unless} “-mez”i taşıyor: ikinci olumsuz gerekmez.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir cinle anlaşma yapıyorsun: üç dilek, ama her dileğin tuhaf bir şartı var. Pazarlığı yaz.',
        olcut: ['En az iki {as long as / provided}.', 'En az iki {unless}.', 'Şartlardan biri sana pahalıya patlıyor.'], ornek: 'The genie came out of my teapot. “You can have anything, as long as you don’t ask for more wishes,” he said. I wanted a boat. “Fine, provided it lives in your kitchen.” I asked for a million euros. “You’ll have it unless you laugh before Friday.” I didn’t laugh for five days. It was a hard week. My cat fell into the soup, and I cried. For my last wish I wanted to be young. “Of course,” he said, “unless you mind school.” On Monday I got a letter. I was in class 4B, and I had a boat in my kitchen.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yazlık evini arkadaşlarına ödünç veriyorsun. Kuralları nazik ama açık bir mesajda anlat.', kariyer: 'Ekibine evden çalışma kurallarını nazik ama açık bir mesajda anlat.',
        olcut: ['Bir {as long as}, bir {provided}.', 'En az bir {unless}.', 'Hiçbir şartta {will} yok.'], ornek: 'Hi everyone, from next month you can work from home two days a week. You can choose the days, as long as you tell me on Friday. You don’t need to come in on Tuesday unless we have a client meeting. You’ll keep your desk provided you use it at least once a week. Please don’t turn your camera off unless you’re eating soup. Any questions? Ask Ece. She made the rules.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Kediyle insan arasında bir ev sözleşmesi. Maddeleri kedi yazmış.',
        olcut: ['En az üç şart: {unless, as long as, provided}.', 'Sözleşme dili, ama komik.', 'Kedinin bir istisnası var.'], ornek: 'The human may live here as long as the food arrives at seven. The bed belongs to the cat unless the cat is on the sofa. The human can touch the cat provided the cat starts it. The human can’t close any door unless the cat’s on both sides of it. The cat won’t break the blue cup as long as it moves a little closer to the edge every day. The human signs here. The cat doesn’t sign anything.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulamada {You can’t continue unless ...}, tabelada {provided that}, mesajda {as long as you’re happy} geçer. Üç örnek bul ya da hatırla. Şart ne?',
        olcut: ['Gerçek örnekler yakaladım.', 'Her birinin şartını söyledim.', 'Kendi şartımı yazdım.'], ornek: 'A website told me: You can’t continue unless you accept the rules. The condition is the rules. On a ticket I read: Children enter free provided they are with an adult. The adult’s the condition. A friend says: I don’t care where we eat, as long as there’s cake. My own rule is: Don’t talk to me before coffee unless you’re bringing it.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'You can’t drive in this country ___ you’re over eighteen.', secenek: ['unless', ['if', '{if} dersen on sekizi geçen süremez! “-değilsen”: {unless}.'], ['as long as', '{as long as} izinle gelir. {can’t} ile “-değilsen”: {unless}.']], tr: 'On sekizinden büyük değilsen bu ülkede araba kullanamazsın.', neden: '{can’t ... unless}: tek istisna bu.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'keep', fiil: 'as long as / you / keep', cumle: 'You can hold the baby ___ his head up.', cevap: ['as long as you keep', 'provided you keep', 'providing you keep'], tani: { 'as long as you will keep': '{as long as} arkasında {will} gelmez: {as long as you keep}.', 'as long you keep': 'İki {as} gerekir: {as long as you keep}.', 'unless you keep': '{unless} “tutmazsan” der. Şart: {as long as you keep}.' }, tr: 'Başını yukarıda tuttuğun sürece bebeği kucağına alabilirsin.', neden: 'İzin + {as long as}, geniş zamanla.' },
      { id: 'h3', tur: 'sec', cumle: 'I don’t mind the rain, as long as I ___ my boots.', secenek: ['have', ['will have', '{as long as} arkasında {will} gelmez: {have}.'], ['having', 'Özneden sonra çekimli fiil gelir: {have}.']], tr: 'Çizmelerim olduğu sürece yağmur umurumda değil.', neden: '{as long as} + geniş zaman.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'unless', fiil: 'unless / you / want', cumle: 'We don’t have to go to the party ___ to.', cevap: ['unless you want'], tani: { 'unless you do not want': '{unless} olumsuzu içinde taşır: {unless you want}.', 'if you want': 'Tam tersi olur: isteyince gitmeyiz! {unless you want}.', 'unless you will want': '{unless} arkasında {will} gelmez: {unless you want}.' }, tr: 'İstemezsen partiye gitmek zorunda değiliz.', neden: '{unless you want to}: “istemezsen”. {to} sona kalır.' },
      { id: 'h5', tur: 'sec', cumle: 'He doesn’t speak ___ somebody asks him something.', secenek: ['unless', ['provided', '{provided} izin ya da sözle gelir. Burada “sormazsa konuşmaz”: {unless}.'], ['as far as', '{as far as} mesafe ya da “bildiğim kadarıyla”. “-mezse”: {unless}.']], tr: 'Biri ona bir şey sormazsa konuşmaz.', neden: 'Alışkanlıkta da {unless}: tek istisna sorulması.' },
      { id: 'h6', tur: 'diz', tr: 'Beni erken uyandırmadığın sürece kalabilirsin.', parca: ['You can stay', 'as long as', 'you don’t wake', 'me up early.'], sahte: ['unless', 'you won’t wake'], neden: '{as long as} + {don’t}: şart olumsuz olabilir. {unless} deseydin anlam dönerdi.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'unless' ? '{unless} = {if ... not}: “-mezse”.' : '{as long as / provided}: “şartıyla, -dığı sürece”.' };
      },
      function () {
        var o = R.sec(CEVIR), t = {};
        t[o[4]] = o[5];
        return { tur: 'yaz', zaman: 'kalip', kok: 'unless', durum: o[0], fiil: o[3], tani: t, cumle: o[1] + '___' + o[6], cevap: [o[2]], tr: o[7], neden: '{unless} olumsuzu içinde taşır, fiil olumlu kalır.' };
      },
      function () {
        var o = R.sec(ZAMAN);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{unless, as long as, provided} + geniş zaman. Gelecek ana cümlede kalır.' };
      }
    ]
  });
})();
