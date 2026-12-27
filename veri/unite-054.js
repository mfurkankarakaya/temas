/* Ünite 54: Fiil + to (decide to do, forget to do, seem to do, know how to do) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, ilk fiil, ikinci fiil, devam, TR] */
  var TO = {
    gunluk: [
      ['We’ve decided ', 'decide', 'move', ' to the mountains', 'Dağlara taşınmaya karar verdik.'], ['Don’t forget ', 'forget', 'feed', ' the fish', 'Balıkları beslemeyi unutma.'], ['Kerem offered ', 'offer', 'carry', ' my bag', 'Kerem çantamı taşımayı teklif etti.'],
      ['My little sister pretended ', 'pretend', 'sleep', '', 'Küçük kardeşim uyuyormuş gibi yaptı.'], ['I can’t afford ', 'afford', 'buy', ' a new phone', 'Yeni bir telefon almaya param yetmez.'], ['Ece is hoping ', 'hope', 'see', ' a whale', 'Ece bir balina görmeyi umuyor.']
    ],
    kariyer: [
      ['They’ve agreed ', 'agree', 'pay', ' more', 'Daha fazla ödemeyi kabul ettiler.'], ['We managed ', 'manage', 'finish', ' on time', 'Zamanında bitirmeyi başardık.'], ['She refused ', 'refuse', 'sign', ' the contract', 'Sözleşmeyi imzalamayı reddetti.'],
      ['I’ve arranged ', 'arrange', 'meet', ' the client on Monday', 'Müşteriyle pazartesi buluşmak üzere ayarladım.'], ['The company plans ', 'plan', 'open', ' three new shops', 'Şirket üç yeni dükkân açmayı planlıyor.'], ['Deniz promised ', 'promise', 'send', ' the file tonight', 'Deniz dosyayı bu gece göndereceğine söz verdi.']
    ]
  };
  /* [görünen, özne, be mi, fiil parçası, sapma1, neden, sapma2, neden, TR] */
  var GIBI = [
    ['Look at his new car.', 'He seems to ', 'be rich', 'is rich', '{to} yanında yalın fiil: {to be rich}.', 'being rich', '{seem to} + yalın fiil: {to be rich}.', 'Yeni arabasına bak. Zengin görünüyor.'],
    ['Shh! She’s closed her eyes.', 'She seems to ', 'be sleeping', 'is sleeping', '{to} yanında {is} değil {be}: {to be sleeping}.', 'sleeping', '{be} eksik: {to be sleeping}.', 'Şşt! Gözlerini kapattı. Uyuyor gibi.'],
    ['I can’t find my wallet.', 'I seem to ', 'have lost it', 'lost it', 'Olay geçmişte: {to have lost}.', 'had lost it', '{to} yanında {had} değil {have}: {to have lost}.', 'Cüzdanımı bulamıyorum. Kaybettim galiba.'],
    ['The lights are on.', 'They seem to ', 'be at home', 'are at home', '{to} yanında {are} değil {be}: {to be at home}.', 'being at home', '{seem to} + yalın fiil: {to be at home}.', 'Işıklar yanıyor. Evdeler galiba.']
  ];
  /* [cümle başı, soru kelimesi, fiil, devam, sapma, TR] */
  var NASIL = {
    gunluk: [['I don’t know ', 'what', 'wear', ' to the wedding', 'Düğüne ne giyeceğimi bilmiyorum.'], ['Can you show me ', 'how', 'use', ' this camera?', 'Bana bu kamerayı nasıl kullanacağımı gösterir misin?'], ['We’ve no idea ', 'where', 'park', ' the car', 'Arabayı nereye park edeceğimizi hiç bilmiyoruz.']],
    kariyer: [['They haven’t decided ', 'who', 'ask', ' for help', 'Kimden yardım isteyeceklerine karar vermediler.'], ['Do you know ', 'how', 'turn', ' this machine on?', 'Bu makineyi nasıl açacağını biliyor musun?'], ['The email explains ', 'when', 'arrive', '', 'E-posta ne zaman gelineceğini açıklıyor.']]
  };
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /\?$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 54,
    slogan: 'Karar verdim, söz verdim, unutma',
    kesif: {
      tur: 'esle',
      giris: 'Solda bir an var. O anı anlatan cümleyi seç. Her cümlede iki fiil var: ikincisi birinciden önce mi oluyor, sonra mı?',
      ciftler: [
        ['Valizler kapıda, evde kimse kalmamış, ocak hâlâ yanıyor.', 'We forgot to turn it off.', '✓ Kapatmak hiç gerçekleşmedi.'],
        ['Annen odaya girdi, elindeki kitap ters duruyor.', 'You’re pretending to read.', '✓ Okuyor gibi yapıyorsun, okumuyorsun.'],
        ['Mina elini kaldırdı: “Tabakları ben yıkarım.”', 'Mina offered to wash up.', '✓ Teklif şimdi, tabaklar birazdan.'],
        ['Merdivenlerde otuz dakika, sonunda koltuk içeride.', 'We managed to get it in.', '✓ Uğraştılar, sonunda oldu.']
      ],
      sonuc: 'İkinci iş hep {to} ile geldi ve çoğunda **ileriye** bakıyordu: önce karar, teklif ya da unutma, sonra iş. Bir önceki ünitede {-ing} ortadaki işi gösteriyordu. {to} ise çoğu kez önümüzdekini gösterir.'
    },
    ogren: {
      sezdir: 'Buzdolabında bir kâğıt: {Don’t forget to breathe. And buy milk.} “Unutma”nın gözü ileride: iş henüz yapılmadı. “Karar verdim, söz verdim, umuyorum, planlıyorum” da hep ileriye bakar. İngilizce o bakışı küçük bir okla çizer: {to}.',
      mantik: [
        '{decide, offer, agree, refuse, hope, plan, promise, forget, manage, afford, arrange, learn, pretend, fail, threaten} yanındaki iş {to} + yalın fiil alır. Olumsuzu {not to}: {We decided not to go.}',
        '{seem, appear, tend, pretend} izlenim ve eğilim bildirir. {to} üç biçime girer: {She seems to like it} (genel), {She seems to be sleeping} (şu an), {I seem to have lost my key} (geçmiş). Soru kelimesinden sonra da {to} gelir: {I don’t know what to say.} “Ne diyeceğimi bilmiyorum.”'
      ],
      kurulum: [
        ['Yapmaya karar vermek', 'I’ve decided to stay.', 'fiil + to + yalın fiil'],
        ['Yapmamaya söz vermek', 'He promised not to laugh.', 'fiil + not to + yalın fiil'],
        ['Yapıyor gibi', 'They seem to be waiting.', 'seem to be + -ing'],
        ['Yapmış gibi', 'You seem to have forgotten.', 'seem to have + 3. biçim'],
        ['Ne yapacağını', 'I don’t know how to say it.', 'soru kelimesi + to + yalın fiil']
      ],
      kullanim: [
        { ad: 'Karar, söz, teklif', ac: 'İş ileride: önce söz, sonra eylem.', gunluk: [['We’ve agreed to share the bill.', 'Hesabı bölüşmeye karar verdik.'], ['Sam promised not to sing.', 'Sam şarkı söylemeyeceğine söz verdi.']], kariyer: [['The bank refused to give us a loan.', 'Banka bize kredi vermeyi reddetti.']] },
        { ad: 'Başarmak, gücü yetmek, unutmak', ac: '{manage, afford, forget, fail, learn}.', gunluk: [['I forgot to lock the door!', 'Kapıyı kilitlemeyi unuttum!'], ['Can we afford to eat here?', 'Burada yemeye paramız yeter mi?']], kariyer: [['She managed to sell every ticket.', 'Biletlerin hepsini satmayı başardı.']] },
        { ad: 'Gibi yapmak, gibi görünmek', ac: '{pretend} bilerek, {seem, appear} dışarıdan bakınca.', gunluk: [['The cat is pretending to be asleep.', 'Kedi uyuyor numarası yapıyor.']], kariyer: [['The new system seems to work.', 'Yeni sistem çalışıyor gibi görünüyor.']] },
        { ad: 'Eğilim', ac: '{tend to}: “genellikle öyle yapar”.', gunluk: [['I tend to eat more in winter.', 'Kışın daha çok yemeye meyilliyim.']], kariyer: [['Clients tend to call on Mondays.', 'Müşteriler genellikle pazartesi arar.']] },
        { ad: 'what to do, how to do', ac: '{know, show, decide, explain, ask, forget} yanında.', gunluk: [['Have you decided what to cook?', 'Ne pişireceğine karar verdin mi?']], kariyer: [['Nobody showed me how to use the printer.', 'Yazıcıyı nasıl kullanacağımı bana kimse göstermedi.']] }
      ],
      yazim: [
        ['want to, going to', 'Hızlı konuşmada wanna, gonna duyulur. Yazıda açık hâli.'],
        ['not to go / to not go', 'Alışılmış sıra not to.']
      ],
      tuzaklar: [
        { yanlis: 'I decided going home.', dogru: 'I decided to go home.', neden: 'Karar ileriye bakar. {decide} yanında {to} + yalın fiil.' },
        { yanlis: 'I don’t know how use this.', dogru: 'I don’t know how to use this.', neden: '“Nasıl kullanacağımı”: {how} ile fiil arasında {to} gerekir.' },
        { yanlis: 'She promised to don’t tell.', dogru: 'She promised not to tell.', neden: '{to} yanında {don’t} kalamaz. {not} öne geçer: {not to tell}.' },
        { yanlis: 'He seems that he is tired.', dogru: 'He seems to be tired.', neden: 'Kişiyle başladıysan {to} gerekir. {that} için {It seems that he is tired.}' },
        { yanlis: 'I forgot closing the window.', dogru: 'I forgot to close the window.', neden: 'Pencere hâlâ açık, iş yapılmadı. Yapılması gereken işi unutmak {forget to} ister.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Nora has decided not to sell her car.', durum: 'Kerem haberi duyunca omuz silkti. Araba kimde kalıyor?', secenekTr: true,
        secenek: ['Nora’da. Satmaktan vazgeçmiş.', ['Yeni sahibinde. Nora satmış.', '{not to sell}: satmamaya karar vermiş.'], ['Belli değil. Nora henüz karar vermemiş.', '{has decided}: karar verildi, “satmayacağım” dedi.']],
        tr: 'Nora arabasını satmamaya karar verdi.', neden: 'Kararın içinde bir “-memek” var. {not}, {to}’nun hemen önüne gelir: {decided not to sell}.', ipucu: ['{decided} ile {sell} arasında ne duydun?', '{not} satışı mı, kararı mı olumsuz yapıyor?'] },
      { id: 'n2', tur: 'sec', durum: 'Yağmur başladı, dağa çıkan yol çamur içinde.', cumle: 'We’ve decided ___ at home today.',
        secenek: ['to stay', ['staying', '{decide} ileriye bakar: {to stay}.'], ['stay', 'İki fiil arasına {to} girer: {decided to stay}.']],
        tr: 'Bugün evde kalmaya karar verdik.', neden: '{decide} ileriye bakar, karar verilen iş henüz yapılmadı. İleriye bakan fiiller {to} ister.', ipucu: ['Karar önce, evde kalmak sonra.', 'İleriye bakan küçük ok hangisi?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'buy', fiil: 'forget / buy', durum: 'Eve geldin, torbaları boşalttın. Kahve yok, oysa listenin başındaydı.', cumle: 'Oh no! I ___ coffee!', cevap: ['forgot to buy', 'have forgotten to buy'],
        tani: { 'forgot buying': 'Kahve hâlâ yok, iş yapılmadı: {forgot to buy}.', 'forgot buy': 'Araya {to} girer: {forgot to buy}.', 'forget to buy': 'Alışveriş bitti: {forgot}.', 'forgot to bought': '{to} yanında yalın fiil: {buy}.' },
        tr: 'Olamaz! Kahve almayı unuttum!', neden: 'Yapılmayan iş: {forget to} + yalın fiil.', ipucu: ['Kahve alındı mı, alınmadı mı?', '{forgot} + {to} + ...'] },
      { id: 'n4', tur: 'diz', durum: 'Sam, Ece’ye sürprizi söylemeyecek. Parmağını dudağına götürüyor.', tr: 'Sam ona söylememeye söz verdi.', parca: ['Sam', 'promised', 'not', 'to tell', 'her.'], sahte: ['don’t', 'telling'],
        neden: 'Sam söylememeye söz verdi. Olumsuzluk söze değil, yapılacak işe ait: {not}, {to}’nun önünde durur.', ipucu: ['{not}, {to} kelimesinin önünde mi, arkasında mı?', '{promised} + {not} + ...'] },
      { id: 'n5', tur: 'sec', durum: 'Bir yabancı metronun bilet makinesine umutsuzca bakıyor.', cumle: 'Excuse me, I don’t know ___ this machine.',
        secenek: ['how to use', ['how use', '{how} ile fiil arasına {to} girer: {how to use}.'], ['how using', 'Soru kelimesinden sonra {to} + yalın fiil: {how to use}.']],
        tr: 'Affedersiniz, bu makineyi nasıl kullanacağımı bilmiyorum.', neden: '“Nasıl ...-acağımı”: {how} + {to} + yalın fiil.', ipucu: ['“Kullanacağım” ileriye bakıyor.', '{how} + {to} + ...'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'seem / be', durum: 'Mina bir saattir kimseyle konuşmuyor, kaşları çatık.', cumle: 'Mina ___ angry. What happened?', cevap: ['seems to be', 'seems'],
        tani: { 'seem to be': '{Mina} tekil: {seems}.', 'seems be': 'Araya {to} girer: {seems to be}.', 'seems to is': '{to} yanında yalın {be}.', 'seems being': '{seem} yanında {to} gelir: {seems to be}.' },
        tr: 'Mina kızgın görünüyor. Ne oldu?', neden: '{seem to be} + sıfat. Kısaca {seems angry} de olur.', ipucu: ['Emin değilsin, öyle görünüyor.', '{seems} + {to} + ...'] },
      { id: 'n7', tur: 'sec', durum: 'Bilet beş bin lira. Ece cüzdanına bakıp gülüyor.', cumle: 'I can’t afford ___ first class.',
        secenek: ['to fly', ['flying', '{afford} yanında {to} + yalın fiil: {to fly}.'], ['for flying', '{afford} araya {for} almaz: {to fly}.']],
        tr: 'Birinci sınıfta uçmaya param yetmez.', neden: '“Param yetmiyor” derken henüz uçmadı. {afford} ileriye bakan bir iş ister, bu yüzden {to} gelir.', ipucu: ['“-meye param yetmez”: iş yapılmadı, yapılmayacak.', '{afford} hangi ailede: {enjoy} mı, {decide} mı?'] },
      { id: 'n8', tur: 'diz', durum: 'Küçük kuzenin üç aydır havuzda. Bugün kolluklarını çıkardı!', tr: 'Sonunda yüzmeyi öğrendi.', parca: ['She’s', 'finally', 'learned', 'to swim.'], sahte: ['swimming.', 'swim.'],
        neden: 'Üç ay uğraştı, sonunda bir beceri kazandı. {learn} arkasından {to} alır, {how to} da olur.', ipucu: ['{learn}, {decide} ile aynı ailede.', '{learned} + {to} + ...'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'what / say', durum: 'Kerem sahnede ödülü aldı ama tek satır hazırlamamıştı.', diyalog: [['Sunucu', 'Would you like to say a few words?'], ['Kerem', 'Wow. I really don’t know ___!']], cevap: ['what to say'],
        tani: { 'what say': 'Araya {to} girer: {what to say}.', 'what i say': '“Ne diyeceğimi” kısaca {what to say}.', 'to say': 'Soru kelimesi eksik: {what to say}.', 'how to say': '“Ne diyeceğimi” {what} ile, “nasıl diyeceğimi” {how} ile.' },
        tr: 'Vay. Gerçekten ne diyeceğimi bilmiyorum!', neden: '“Ne diyeceğimi”: {what} + {to} + yalın fiil.', ipucu: ['“Ne” + “diyeceğim”: ileriye bakan ok.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Alarm çaldı. İki kişi perdenin arkasındaki Deniz’i anlatıyor.', diyalog: [['Ece', 'Deniz seems to be sleeping.'], ['Sam', 'Deniz is pretending to sleep.']],
        secenek: ['Ece öyle görüyor, Sam numara yaptığını söylüyor.', ['Sam öyle görüyor, Ece numara yaptığını söylüyor.', '{pretend} bilerek yapılan bir numaradır. Bunu söyleyen Sam.'], ['İkisine göre de Deniz gerçekten uyuyor.', 'Sam’e göre uyumuyor: {pretending} “-mış gibi yapıyor”.']],
        tr: 'Ece: Deniz uyuyor gibi. Sam: Deniz uyuyor numarası yapıyor.', neden: '{seem} dışarıdan bir izlenim, {pretend} bilerek yapılan numara.', ipucu: ['Hangisinde Deniz’in gözü aslında açık olabilir?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'lose', fiil: 'seem / have / lose', durum: 'Otelin kapısında çantanı üçüncü kez boşaltıyorsun.', diyalog: [['Görevli', 'Is everything all right?'], ['Sen', 'Not really. I ___ my room key.']], cevap: ['seem to have lost'],
        tani: { 'seem to lose': 'Bu “sık sık kaybediyorum galiba” olur. Bir kez olmuş: {seem to have lost}.', 'seem to had lost': '{to} yanında {have} yalın kalır.', 'seem to have lose': '{have} yanında üçüncü biçim: {lost}.', 'seems to have lost': '{I} ile {seem}.' },
        tr: 'Pek sayılmaz. Odamın anahtarını kaybettim galiba.', neden: 'Geçmişte olmuş gibi görünen iş: {seem to have} + üçüncü biçim.', ipucu: ['Kaybetme geçmişte. {to} + {have} + ...'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora büyük bir karar aldı ve senin de yılbaşı kararlarını merak ediyor. Ne yapmaya karar verdin, neyi öğrenmek istiyorsun, neye paran yetmiyor?', diyalog: [['Nora', 'I’ve decided to leave the city and I’m learning to grow tomatoes. And you?'], ['Sen', '...']],
        olcut: ['En az dört ayrı fiil + {to}.', 'Bir {not to} cümlesi.', 'Bir {how to} ya da {what to}.'], ornek: 'Good for you! I’ve decided to walk to work. I’ve promised not to look at my phone in bed. I’m hoping to visit Van in spring, but I can’t afford to fly. I’m also learning how to make bread. I managed to burn the first two!' },
      { id: 'o5', tur: 'sec', durum: 'Lokanta. Kerem yan masadakileri dinliyor.', diyalog: [['Ece', 'What are they talking about?'], ['Kerem', 'I’m not sure. They seem ___ an argument.']],
        secenek: ['to be having', ['having', '{seem} yanında {to} gerekir: {to be having}.'], ['that they have', 'Kişiyle başladın: {to be having}. {that} için {It seems that ...}']],
        tr: 'Emin değilim. Tartışıyor gibiler.', neden: 'Şu anda süren izlenim: {seem to be} + {-ing}.', ipucu: ['Şu anda sürüyor: {to} + {be} + {-ing}.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'go', fiil: 'decide / not / go', durum: 'Bavullar açık ama boş. Haberde fırtına uyarısı var.', diyalog: [['Mina', 'Aren’t you leaving today?'], ['Sen', 'No, we’ve ___. The roads are terrible.']], cevap: ['decided not to go', 'decided to not go'],
        tani: { 'decided to do not go': '{to} yanında {do not} kalamaz: {decided not to go}.', 'not decided to go': 'Bu “gitmeye karar vermedik” olur. Karar kesin: {decided not to go}.', 'decided not go': '{to} eksik: {decided not to go}.', 'decided not going': '{decide} yanında {to}: {decided not to go}.' },
        tr: 'Hayır, gitmemeye karar verdik. Yollar berbat.', neden: 'Karar olumlu, iş olumsuz: {decided not to} + yalın fiil.', ipucu: ['Karar verildi. Olumsuz olan karar mı, gitmek mi?'] },
      { id: 'o7', tur: 'diz', durum: 'Koltuk kapıdan geçmiyordu. Bir saat sonra salonda.', tr: 'Nasıl içeri sokmayı başardınız?', parca: ['How', 'did you', 'manage', 'to get', 'it in?'], sahte: ['getting', 'managed'],
        neden: '{manage} + {to} + yalın fiil: uğraşıp başarmak.', ipucu: ['{did} varken birinci fiil yalın, sonra {to}.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Her şeyin ters gittiği bir yolculuk ya da davet anlat. Ne yapmayı planladınız, neyi unuttunuz, kim yardım etmeyi teklif etti, sonunda neyi başardınız?',
        olcut: ['En az beş ayrı fiil + {to}.', 'Bir {seem to} cümlesi.', '{to} yanında fiiller hep yalın.'], ornek: 'We planned to camp by a lake. Kerem promised to bring the tent, but he forgot to check the bag. It was full of curtains! We didn’t know what to do. An old man offered to help us. He seemed to know everything about trees. We managed to build a small house with the curtains. Next year we’ve decided to stay in a hotel.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Evine ilk kez gelen bir misafire not bırak: neyi unutmasın, neyi nasıl yapsın, neye söz versin?', kariyer: 'Yerine bakacak iş arkadaşına bir not bırak: neyi unutmasın, neyi nasıl yapsın, neye söz versin?',
        olcut: ['{Don’t forget to} ile başlayan bir cümle.', 'En az bir {how to} ya da {where to}.', 'Bir {not to} cümlesi.'], ornek: 'Hi Deniz! Don’t forget to water the big plant. It tends to look sad on Fridays. There’s a list on my desk about who to call. The printer refuses to work before ten, so be patient. I’ve asked Sam to show you how to open the window. Please promise not to feed the pigeons!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir hayvanın gözünden yaz. Sahibi evden çıkınca ne yapmaya karar verdi, neyi başardı, sahibi dönünce ne numarası yaptı?',
        olcut: ['{decide, manage, pretend} fiilleri {to} ile.', 'Bir {seem to} cümlesi.', 'Olaylar sırayla.'], ornek: 'She left at eight, so I decided to open the fridge. I didn’t know how to do it, but I managed to push the door. The chicken seemed to be waiting for me. I tried to leave some for the dog. I failed. When she came home, I pretended to be asleep!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Videoların yarısı {How to ...} diye başlar; tabelalarda {Remember to ..., Don’t forget to ...} yazar. Üç örnek bul ya da hatırla. Sonra senin video başlığın ne olurdu?',
        olcut: ['Gerçek örnekler yakaladım.', '{to} yanındaki fiili gösterdim.', 'Kendi başlığımı yazdım.'], ornek: 'I found a video: How to fold a T-shirt in two seconds. The verb after “to” is “fold”. A sign on a train says: Don’t forget to take your bags. My video is: How to pretend to work when your boss walks in!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I hope ___ you again soon.', secenek: ['to see', ['seeing', '{hope} ileriye bakar: {to see}.'], ['see', 'Araya {to} girer: {to see}.']], tr: 'Seni yakında yeniden görmeyi umuyorum.', neden: '{hope} + {to} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'refuse / help', cumle: 'My brother made this mess, but he ___ me clean it!', cevap: ['refused to help', 'refuses to help'], tani: { 'refused help': 'Araya {to} girer: {refused to help}.', 'refused helping': '{refuse} yanında {to}: {refused to help}.', 'refused to not help': '{refuse} zaten olumsuz: {refused to help}.' }, tr: 'Bu dağınıklığı kardeşim yaptı ama temizlememe yardım etmeyi reddetti!', neden: '{refuse} + {to} + yalın fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'Old houses tend ___ cold in winter.', secenek: ['to be', ['being', '{tend} yanında {to} gelir: {to be}.'], ['be', 'Araya {to} girer: {tend to be}.']], tr: 'Eski evler kışın genellikle soğuk olur.', neden: '{tend to} + yalın fiil: genel eğilim.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'how / get', cumle: 'Could you tell me ___ to the airport from here?', cevap: ['how to get', 'how I get', 'how I can get', 'how I could get'], tani: { 'how get': 'Araya {to} girer: {how to get}.', 'how do i get': 'İçeride {do} yok: {how to get}.', 'how getting': 'Soru kelimesi + {to} + yalın fiil.' }, tr: 'Buradan havaalanına nasıl gidileceğini söyler misiniz?', neden: '{how} + {to} + yalın fiil: yol sormanın en kısa yolu.' },
      { id: 'h5', tur: 'sec', cumle: 'She pretended not ___ me, but I saw her smile.', secenek: ['to see', ['seeing', '{pretend} yanında {to}: {not to see}.'], ['see', '{to} eksik: {not to see}.']], tr: 'Beni görmemiş gibi yaptı ama gülümsediğini gördüm.', neden: '{pretend not to} + yalın fiil.' },
      { id: 'h6', tur: 'diz', tr: 'Nereye oturacağımı bilmiyordum.', parca: ['I', 'didn’t know', 'where', 'to sit.'], sahte: ['sitting.', 'sit.'], neden: '{where} + {to} + yalın fiil: “nereye ...-acağımı”.' }
    ],

    uret: [
      function () {
        var o = al(TO), t = {}, c = 'to ' + o[2];
        t[T.dil.ing(o[2])] = '{' + o[1] + '} yanında {-ing} değil {to} gelir: {' + c + '}.';
        t[o[2]] = 'İki fiil arasına {to} girer: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: o[2], tani: t, cumle: bitir(o[0] + '___' + o[3]), cevap: o[1] === 'pretend' ? [c, 'to be sleeping'] : [c], tr: o[4], neden: '{' + o[1] + '} + {to} + yalın fiil.' };
      },
      function () {
        var o = R.sec(GIBI);
        return { tur: 'sec', cumle: o[0] + ' ' + o[1] + '___.',
          secenek: [o[2], [o[3], o[4]], [o[5], o[6]]],
          tr: o[7], neden: 'İzlenim: {seem to} + yalın fiil, {be ...-ing} ya da {have} + üçüncü biçim.' };
      },
      function () {
        var o = al(NASIL), t = {}, c = o[1] + ' to ' + o[2];
        t[o[1] + ' ' + o[2]] = 'Araya {to} girer: {' + c + '}.';
        t[o[1] + ' ' + T.dil.ing(o[2])] = 'Soru kelimesi {to} + yalın fiil ister: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: o[1] + ' / ' + o[2], tani: t, cumle: bitir(o[0] + '___' + o[3]), cevap: [c], tr: o[4], neden: '“' + { what: 'ne', how: 'nasıl', where: 'nereye', who: 'kimden', when: 'ne zaman' }[o[1]] + ' ...-acağını”: {' + o[1] + ' to} + yalın fiil.' };
      }
    ]
  });
})();
