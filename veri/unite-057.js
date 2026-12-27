/* Ünite 57: -ing mi, to mu? 2 (try, need, help) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [sorun, öneri fiili, devamı, TR]: try + -ing */
  var DENE = {
    gunluk: [['I can’t sleep.', 'drink', 'warm milk', 'Uyuyamıyorum.', 'Ilık süt içmeyi dene.'], ['The door won’t open.', 'push', 'it', 'Kapı açılmıyor.', 'İtmeyi dene.'], ['My plant is dying.', 'move', 'it to the window', 'Çiçeğim ölüyor.', 'Pencerenin önüne taşımayı dene.'], ['I’ve got a headache.', 'turn', 'the music down', 'Başım ağrıyor.', 'Müziği kısmayı dene.']],
    kariyer: [['The printer isn’t working.', 'switch', 'it off and on', 'Yazıcı çalışmıyor.', 'Kapatıp açmayı dene.'], ['Nobody reads my emails.', 'write', 'shorter ones', 'E-postalarımı kimse okumuyor.', 'Daha kısa yazmayı dene.'], ['He doesn’t answer the phone.', 'send', 'him a message', 'Telefona bakmıyor.', 'Mesaj atmayı dene.'], ['I can’t find the file.', 'look', 'in the blue folder', 'Dosyayı bulamıyorum.', 'Mavi klasöre bakmayı dene.']]
  };
  /* [şey, needs/need, fiil, devam, TR] */
  var GEREK = {
    gunluk: [['The windows are so dirty. They', 'need', 'clean', 'Camlar çok kirli. Temizlenmeleri gerek.'], ['This shirt', 'needs', 'iron', 'Bu gömleğin ütülenmesi gerek.'], ['The bike makes a strange noise. It', 'needs', 'fix', 'Bisikletten tuhaf bir ses geliyor. Tamir edilmesi gerek.'], ['The grass is very long. It', 'needs', 'cut', 'Çimler çok uzamış. Kesilmesi gerek.']],
    kariyer: [['The report has a lot of mistakes. It', 'needs', 'check', 'Raporda çok hata var. Kontrol edilmesi gerek.'], ['These chairs', 'need', 'change', 'Bu sandalyelerin değiştirilmesi gerek.'], ['There are ten dirty cups here. They', 'need', 'wash', 'Burada on kirli fincan var. Yıkanmaları gerek.'], ['The studio', 'needs', 'clean', 'Stüdyonun temizlenmesi gerek.']]
  };
  /* [cümle başı, fiil, devam, TR] */
  var ELDE = [['The film was so sad that I couldn’t help ', 'cry', '', 'Film öyle hüzünlüydü ki ağlamadan edemedim.'], ['Sorry, I couldn’t help ', 'hear', ' what you said', 'Kusura bakma, ne dediğini ister istemez duydum.'], ['She can’t help ', 'worry', ' about her son', 'Oğlu için endişelenmeden edemiyor.'], ['He looked so funny that we couldn’t help ', 'laugh', '', 'Öyle komik görünüyordu ki gülmeden edemedik.'], ['I can’t help ', 'think', ' about that cake', 'O pastayı düşünmeden edemiyorum.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 57,
    slogan: 'Çalıştım, denedim, elimde değil',
    kesif: {
      tur: 'sinif',
      giris: 'Altı cümlede de {try} var. Kimi **uğraşıyor**, başarmak istiyor. Kimi bir çözümü **deniyor**, bakalım işe yarayacak mı? Ayır.',
      soru: 'Çabalamak mı, denemek mi?',
      etiketler: [['ugras', 'Çabalamak'], ['dene', 'Denemek']],
      maddeler: [
        { f: 'I tried to move the sofa.', tr: 'Koltuk yerinden kıpırdamadı.', k: 'ugras', cumle: 'I pushed hard, but it was too heavy.', ipucu: 'Koltuk taşındı mı, yoksa yalnızca zorlandın mı?' },
        { f: 'Try moving the sofa.', tr: 'Oda dar geliyor, arkadaşın bir çözüm öneriyor.', k: 'dene', cumle: 'Maybe the room will look bigger.', ipucu: 'Arkadaşın işin zor olduğunu mu söylüyor, bir fikir mi veriyor?' },
        { f: 'He tried to open the jar.', tr: 'Yüzü kızardı, kapak dönmedi.', k: 'ugras', cumle: 'He used both hands, but he couldn’t do it.', ipucu: 'Kızaran yüz ne anlatıyor?' },
        { f: 'Have you tried using hot water?', tr: 'Kapak dönmüyor, annen soruyor.', k: 'dene', cumle: 'It’s one idea. Perhaps it will work.', ipucu: 'Sıcak su kullanmak zor bir iş mi, bir yöntem mi?' },
        { f: 'I’m trying to sleep!', tr: 'Yan odada müzik var.', k: 'ugras', cumle: 'I want to sleep, but I can’t.', ipucu: 'Uyuyabiliyor mu?' },
        { f: 'She tried counting sheep.', tr: 'Kaçıncı koyunda uyudu, bilinmez.', k: 'dene', cumle: 'She did it. Did it help?', ipucu: 'Koyun saymak amaç mı, çözüm mü?' }
      ],
      sonuc: 'Uğraşırken iş hâlâ **ileride**: {try to do}. Deneyip görürken iş **yapılıyor**, merak edilen sonucu: {try doing}. Türkçede de ayrı söyleriz: “yapmaya çalışmak”, “yapmayı denemek”.'
    },
    ogren: {
      sezdir: 'Yağmur yağıyor, araba çalışmıyor. Yarım saat uğraşıyorsun: {I’m trying to start it!} Arka koltuktan bir ses: “Anahtarı çevirmeyi denedin mi?” {Have you tried turning the key?} Uğraşmak ile denemek arasındaki fark, o sessizlikte saklı.',
      mantik: [
        '{try to do} çaba: “yapmaya çalışmak”. {try doing} deney: “yapmayı denemek, bakalım ne olacak”. {need} de ikiye ayrılır: **kişi** için {I need to clean the car}, **işin yapılacağı şey** için {The car needs cleaning} “temizlenmesi gerek”. {needs to be cleaned} da aynı anlamda.',
        '{help} üç işe koşar: {help me (to) carry it} yardım; {can’t help doing} “yapmadan edememek”; {Help yourself!} “buyur, al”. {I couldn’t help laughing} derken kimse yardım etmiyor. Yalnızca kendini tutamamışsın.'
      ],
      kurulum: [
        ['Yapmaya çalışmak', 'I tried to call you.', 'try + to + yalın fiil'],
        ['Yapmayı denemek', 'Try calling his office.', 'try + -ing'],
        ['Yapmam gerek', 'We need to talk.', 'need + to + yalın fiil'],
        ['Yapılması gerek', 'My shoes need cleaning.', 'şey + need + -ing'],
        ['Yapmadan edememek', 'I can’t help smiling.', 'can’t help + -ing']
      ],
      kullanim: [
        { ad: 'try to: çaba', ac: 'Sonuç belli değil ya da olmadı.', gunluk: [['I’m trying to learn the drums.', 'Bateri öğrenmeye çalışıyorum.'], ['We tried to be quiet, but the dog woke up.', 'Sessiz olmaya çalıştık ama köpek uyandı.']], kariyer: [['They’re trying to find a bigger office.', 'Daha büyük bir ofis bulmaya çalışıyorlar.']] },
        { ad: 'try + -ing: deney', ac: 'Öneri verirken çok sık.', gunluk: [['Have you tried asking him?', 'Ona sormayı denedin mi?'], ['Try adding a little lemon.', 'Biraz limon eklemeyi dene.']], kariyer: [['We tried opening on Sundays, but nobody came.', 'Pazarları açmayı denedik ama kimse gelmedi.']] },
        { ad: 'need to / needs doing', ac: 'Kişi {to}, eşya {-ing} alır.', gunluk: [['The baby’s nappy needs changing.', 'Bebeğin altının değiştirilmesi gerek.'], ['You need to see a dentist.', 'Bir diş hekimine görünmen gerek.']], kariyer: [['Does this text need translating?', 'Bu metnin çevrilmesi gerekiyor mu?']] },
        { ad: 'can’t help + -ing', ac: 'Elinde değil: gülmek, bakmak, düşünmek.', gunluk: [['I can’t help eating these nuts.', 'Bu fındıkları yemeden edemiyorum.']], kariyer: [['I couldn’t help noticing your guitar.', 'Gitarın dikkatimi çekmeden edemedi.']] },
        { ad: 'help (to)', ac: 'Yardım: {to} isteğe bağlı.', gunluk: [['Fresh air helps me (to) think.', 'Temiz hava düşünmeme yardımcı oluyor.']], kariyer: [['Can you help us (to) carry the speakers?', 'Hoparlörleri taşımamıza yardım eder misin?']] }
      ],
      yazim: [
        ['try → tries, trying, tried', '-ing önünde y kalır, -ed önünde i olur.'],
        ['needn’t / don’t need to', 'İkisi de “gerek yok”. needn’t yanında to olmaz.']
      ],
      tuzaklar: [
        { yanlis: 'I tried sleeping, but the music was too loud.', dogru: 'I tried to sleep, but the music was too loud.', neden: 'Uyumaya çalıştın, olmadı. Bu bir çaba: {tried to sleep}.' },
        { yanlis: 'My hair needs to cut.', dogru: 'My hair needs cutting.', neden: 'Saç bir şey kesmiyor, kesiliyor. {needs cutting} ya da {needs to be cut}.' },
        { yanlis: 'I need going now.', dogru: 'I need to go now.', neden: 'Kişi yapacağı iş için {need to} kullanır. {-ing} yalnızca işin yapılacağı şeyle gelir.' },
        { yanlis: 'I can’t help to laugh.', dogru: 'I can’t help laughing.', neden: '{can’t help} “kendini tutamamak” demek ve {-ing} ister.' },
        { yanlis: 'He helped me finding my bag.', dogru: 'He helped me find my bag.', neden: '{help} + kişi yanında yalın fiil ya da {to}: {helped me (to) find}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Have you tried turning it upside down?', durum: 'Ketçap şişesi boş gibi. Ece sana ne diyor?', secenekTr: true,
        secenek: ['Bir çözüm öneriyor: şişeyi ters çevir.', ['Ne kadar uğraştığını soruyor.', 'Çaba için {tried to turn} derdi. {tried turning}: bir yöntemi deneyip görmek.'], ['Şişeyi ters çevirdiğin için kızıyor.', '{Have you tried ...-ing?} dostça bir öneri kalıbı.']],
        tr: 'Ters çevirmeyi denedin mi?', neden: '{try} + {-ing}: bakalım işe yarayacak mı?', ipucu: ['{tried} arkasında {to turn} mü duydun, {turning} mi?', 'Şişeyi ters çevirmek zor bir iş mi, yoksa yalnızca bir fikir mi?'] },
      { id: 'n2', tur: 'sec', durum: 'Kedi dolabın arkasında. Kolun omzuna kadar içeride.', cumle: 'I’m trying ___ the cat, but my arm’s too short!',
        secenek: ['to reach', ['reaching', 'Uğraşıyorsun ve olmuyor. Çaba {to} ister: {to reach}.'], ['reach', '{try} yanında {to} gerekir: {to reach}.']],
        tr: 'Kediye ulaşmaya çalışıyorum ama kolum çok kısa!', neden: 'Çaba, sonuç yok: {try to} + yalın fiil.', ipucu: ['“-maya çalışıyorum” mu, “-mayı deniyorum” mu?', 'Kolun kısa kaldı. Kediye ulaşabildin mi?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'wash', fiil: 'need / wash', durum: 'Köpek çamura yattı. Şimdi salona doğru koşuyor.', cumle: 'Stop him! He ___!', cevap: ['needs washing', 'needs to be washed'],
        tani: { 'needs to wash': 'Köpek kendini yıkamayacak, yıkanacak: {needs washing}.', 'need washing': '{He} ile {needs}.', 'needs wash': '{needs} yanında {-ing}: {needs washing}.', 'needs washed': 'Standart biçim {needs washing} ya da {needs to be washed}.' },
        tr: 'Durdurun! Yıkanması gerek!', neden: 'İş ona yapılacak: {needs} + {-ing}. {needs to be washed} de olur.', ipucu: ['Köpek kendini mi yıkayacak, biri onu mu yıkayacak?', '{needs} arkasına {-ing} ya da {to be} + üçüncü biçim.'] },
      { id: 'n4', tur: 'diz', durum: 'Ciddi bir toplantı. Sam’in burnunda köpük var.', tr: 'Gülmeden edemedim.', parca: ['I', 'couldn’t', 'help', 'laughing.'], sahte: ['to laugh.', 'stop'],
        neden: '{couldn’t help} + {-ing}: kendini tutamamak.', ipucu: ['“-meden edemedim” burada yardım fiiliyle kurulur.', '{couldn’t help} arkasındaki fiil hangi biçimde?'] },
      { id: 'n5', tur: 'sec', durum: 'Doktor sonuçlara bakıyor, gözlüğünü çıkarıyor.', cumle: 'You need ___ more water.',
        secenek: ['to drink', ['drinking', '{need} + {-ing} işin yapılacağı şey içindir. Sen içeceksin: {to drink}.'], ['drink', '{need} yanında {to} gerekir: {to drink}.']],
        tr: 'Daha çok su içmen gerek.', neden: 'Suyu içecek olan sensin. Özne insan olunca {need to}; {need drinking} dersen “içilmesi gerek” olur.', ipucu: ['Suyu içecek olan kim: bir kişi mi, bir eşya mı?', 'Kişi {need to} ile, eşya {need} + {-ing} ile gelir.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'put', fiil: 'try / put', durum: 'Arkadaşının sakızı saçına yapışmış. Büyükannenin bir bildiği var.', cumle: '___ some ice on it. My grandma always did that.', cevap: ['Try putting'],
        tani: { 'try to put': 'Buz koymak zor değil. Bir yöntem öneriyorsun: {Try putting}.', 'try put': '{-ing} gerekir: {Try putting}.', 'trying putting': 'Öneri yalın fiille başlar: {Try}.', 'try puting': 'Yazımda son harf ikizleşir: {putting}.' },
        tr: 'Üstüne buz koymayı dene. Büyükannem hep öyle yapardı.', neden: 'Sonucu görmek için bir yöntem deniyorsun. Bu anlamda {try} arkasından {-ing} gelir; {try to} “çabalamak” olurdu.', ipucu: ['Buz koymak bir çaba mı, bir çözüm önerisi mi?', 'Öneride {Try} arkasına {-ing} gelir.'] },
      { id: 'n7', tur: 'sec', durum: 'Mina iki valizle merdivenin dibinde duruyor.', cumle: 'Let me help you ___ those up.',
        secenek: ['carry', ['carrying', '{help} + kişi yanında yalın fiil ya da {to}: {help you carry}.'], ['for carry', '{help} yanında {for} gerekmez: {help you carry}.']],
        tr: 'Onları yukarı taşımana yardım edeyim.', neden: '{help} iki yolu da kabul eder: {help you carry, help you to carry}. {-ing} ise bu kalıba girmez.', ipucu: ['{help you} arkasında {-ing} olur mu, olmaz mı?', '{help} + kişi yanında yalın fiil yeter.'] },
      { id: 'n8', tur: 'diz', durum: 'Karanlıkta fotoğraf çekiyorsunuz, hep bulanık çıkıyor.', tr: 'Flaşı kullanmayı denedin mi?', parca: ['Have', 'you', 'tried', 'using', 'the flash?'], sahte: ['to use', 'use'],
        neden: 'Çözüm önerisi: {Have you tried} + {-ing}?', ipucu: ['Çabasını değil, bir yöntemi soruyorsun.', '{Have you tried} arkasına {-ing} gelir.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'explain', fiil: 'try / explain', durum: 'Büyükannen telefonunu masaya vuruyor. Yarım saattir yanındasın.', diyalog: [['Ece', 'What’s going on?'], ['Sen', 'I’m ___ how photos work. She thinks they’re inside the phone.']], cevap: ['trying to explain'],
        tani: { 'trying explaining': 'Uğraşıyorsun, bu bir çaba: {trying to explain}.', 'try to explain': '{I’m} yanında {trying}.', 'trying explain': 'Araya {to} girer: {trying to explain}.' },
        tr: 'Fotoğrafların nasıl çalıştığını anlatmaya çalışıyorum. Telefonun içinde sanıyor.', neden: 'Çaba sürüyor: {trying to} + yalın fiil.', ipucu: ['“-maya çalışıyorum”: çaba mı, deney mi?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Kapı sıkışmış. İki kardeş içeriden sesleniyor.', diyalog: [['Ali', 'I tried to push it.'], ['Mina', 'I tried pushing it.']],
        secenek: ['Ali itmeyi başaramamış olabilir, Mina itti ama işe yaramadı.', ['Mina itmeyi başaramadı, Ali itti ama işe yaramadı.', '{tried pushing}: iş yapıldı, sonucu beklendi. İten Mina.'], ['İkisi de kapıyı itmeyi düşünmüş ama vazgeçmiş.', 'İkisi de bir şey yapmış: Ali uğraşmış, Mina denemiş.']],
        tr: 'Ali: İtmeye çalıştım. Mina: İtmeyi denedim.', neden: '{try to}: iş zor, yapılıp yapılmadığı belirsiz. {try -ing}: iş yapıldı, çözüm olup olmadığına bakıldı.', ipucu: ['Hangi cümlede itme işi kesinlikle oldu?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'cut', fiil: 'need / cut', durum: 'Köpeğinizin tüyleri gözlerini kapatmış, duvarlara çarpıyor.', diyalog: [['Nora', 'Can he see anything?'], ['Sen', 'Not really. His hair ___.']], cevap: ['needs cutting', 'needs to be cut'],
        tani: { 'needs to cut': 'Tüyler bir şey kesmiyor, kesilecek: {needs cutting}.', 'need cutting': '{hair} tekil sayılır: {needs}.', 'needs cut': '{needs} yanında {-ing}: {needs cutting}.' },
        tr: 'Pek göremiyor. Tüylerinin kesilmesi gerek.', neden: 'İş ona yapılacak: {needs} + {-ing}.', ipucu: ['Tüyler işi yapan mı, işin yapılacağı şey mi?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora geceleri uyuyamıyor ve her şeyi denediğini söylüyor. Ona birkaç çözüm öner, kendi uğraşını da anlat.', diyalog: [['Nora', 'I’ve tried reading, I’ve tried counting, I’ve tried everything!'], ['Sen', '...']],
        olcut: ['En az iki {try} + {-ing} önerisi.', 'Bir {try to} çabası.', 'Bir {need to} ya da {can’t help}.'], ornek: 'Have you tried leaving your phone in the kitchen? I tried doing that, and it worked. Try drinking something warm, too. Last year I tried to sleep in the garden, but a cat sat on my face. You need to stop thinking about sleep. I know, you can’t help thinking about it!' },
      { id: 'o5', tur: 'sec', durum: 'Fırından çikolatalı kurabiyeler çıktı. Kerem dördüncüye uzanıyor.', diyalog: [['Mina', 'Kerem! Leave some for the others!'], ['Kerem', 'I can’t help ___ them. They’re calling my name!']],
        secenek: ['eating', ['to eat', '{can’t help} “-meden edememek” anlamında {-ing} ister: {eating}.'], ['eat', '{can’t help} yanında {-ing} gelir: {eating}.']],
        tr: 'Yemeden edemiyorum. Beni çağırıyorlar!', neden: '{can’t help} + {-ing}: elinde değil.', ipucu: ['Burada “yardım” yok. Kendini tutamamak var.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'call', fiil: 'try / call', durum: 'Deniz’in telefonu kapalı, çalıştığı yer ise açık.', diyalog: [['Ece', 'I can’t reach Deniz. His phone’s off.'], ['Sen', 'Have you ___ his office?']], cevap: ['tried calling'],
        tani: { 'tried to call': 'Aramak zor değil. Bir yol öneriyorsun: {tried calling}.', 'try calling': '{Have you} yanında üçüncü biçim: {tried}.', 'tried call': '{-ing} gerekir: {tried calling}.' },
        tr: 'Ofisini aramayı denedin mi?', neden: 'Başka bir yol önermek: {Have you tried} + {-ing}?', ipucu: ['Bir çaba değil, bir çözüm soruyorsun.'] },
      { id: 'o7', tur: 'diz', durum: 'Sofrada büyük bir tepsi börek var. Misafir çekiniyor.', tr: 'Lütfen çekinme, börekten al!', parca: ['Please', 'help', 'yourself', 'to', 'some pastries!'], sahte: ['you', 'take'],
        neden: '{Help yourself to ...}: “buyur, kendin al”.', ipucu: ['“Kendine yardım et” değil, “buyur al”.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir şeyi tamir etmeye çalıştın ve iş çığırından çıktı. Ne yapmaya çalıştın, neleri denedin, sonunda neyin değiştirilmesi gerekti?',
        olcut: ['Hem {tried to} hem {tried} + {-ing} var.', 'Bir {needs} + {-ing} cümlesi.', 'Bir {couldn’t help} + {-ing}.'], ornek: 'Last Sunday I tried to fix the shower. First I tried turning it to the left. Then I tried hitting it with a shoe. Water went everywhere! I tried to stop it with a towel, but I couldn’t. My sister came in and couldn’t help laughing. Now the shower works, but the floor needs changing. And I need to buy new shoes.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Evine bak. Neyin temizlenmesi, neyin tamir edilmesi, neyin atılması gerekiyor? Sen neye çalışıyorsun, neyi denedin?', kariyer: 'İş yerine bak. Neyin temizlenmesi, neyin tamir edilmesi, neyin değiştirilmesi gerekiyor? Siz neye çalışıyorsunuz, neyi denediniz?',
        olcut: ['En az iki {needs} + {-ing}.', 'Bir {need to}.', '{try to} ile {try} + {-ing} farkını kullandım.'], ornek: 'The kitchen window needs cleaning, and the clock needs fixing. It’s always ten past four! We need to buy more cups, because everyone’s trying to drink less from plastic ones. We tried putting names on them, but the names disappeared. I can’t help thinking Sam has them all.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir uzaylı insan gibi davranmaya çalışıyor. Neyi yapmaya çalışıyor, neyi deniyor, neyi yapmadan edemiyor?',
        olcut: ['En az iki {try to}, iki {try} + {-ing}.', 'Bir {can’t help} + {-ing}.', 'Son cümle onu ele verdi.'], ornek: 'Bob is trying to look human. He tried drinking coffee, but he drank it through his ear. He tried saying hello to the trees. He’s trying to learn to smile. He can’t help shining in the dark, so he goes to bed early. Yesterday someone asked his age, and he said: Four hundred.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dizilerde {I’m trying to help!, Have you tried turning it off and on again?, I can’t help it!} sık duyulur. İki örnek bul ya da hatırla. Çaba mı, deney mi, elinde olmama mı?',
        olcut: ['Gerçek örnekler yakaladım.', 'Hangi anlam olduğunu söyledim.', 'Aynı kalıpla kendi cümlemi yazdım.'], ornek: 'In a comedy a man always asks: Have you tried turning it off and on again? That’s an idea, not hard work. In a film a girl shouts: I’m trying to help! That’s hard work. My sentence: I tried turning my brother off, but there’s no button!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'These plants need ___. Look at the dry soil!', secenek: ['watering', ['to water', 'Bitki sulamaz, sulanır: {watering} ya da {to be watered}.'], ['watered', '{to be} eksik kalmış: {to be watered} ya da kısaca {watering}.']], tr: 'Bu bitkilerin sulanması gerek. Kupkuru toprağa bak!', neden: 'İş onlara yapılacak: {need} + {-ing}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'lift', fiil: 'try / lift', cumle: 'She ___ the box, but it was full of stones.', cevap: ['tried to lift'], tani: { 'tried lifting': 'Kutu kalkmadı, bu bir çaba: {tried to lift}.', 'try to lift': 'Olay geçmişte: {tried}.', 'tried lift': 'Araya {to} girer: {tried to lift}.' }, tr: 'Kutuyu kaldırmaya çalıştı ama içi taş doluydu.', neden: 'Uğraştı ama kutu kalkmadı. Sonuç vermeyen çaba: {tried to} + yalın fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'I can’t help ___ sorry for him.', secenek: ['feeling', ['to feel', '{can’t help} + {-ing}: {feeling}.'], ['feel', '{can’t help} yanında {-ing} gelir: {feeling}.']], tr: 'Ona acımadan edemiyorum.', neden: 'Elinde olmayan duygu: {can’t help} + {-ing}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'need / leave', cumle: 'We ___ now or we’ll miss the last ferry.', cevap: ['need to leave'], tani: { 'need leaving': 'Gidecek olan sizsiniz, kişi: {need to leave}.', 'need leave': 'Araya {to} girer: {need to leave}.', 'are needing to leave': '{need} durum fiilidir, {-ing} almaz: {need to leave}.' }, tr: 'Şimdi çıkmamız gerek, yoksa son vapuru kaçırırız.', neden: 'Kişi + {need to} + yalın fiil.' },
      { id: 'h5', tur: 'sec', cumle: 'If the screen freezes, try ___ this button.', secenek: ['pressing', ['press', '{try} yanında {-ing} gelir: {pressing}.'], ['for pressing', '{try} yanında {for} gerekmez: {pressing}.']], tr: 'Ekran donarsa bu düğmeye basmayı dene.', neden: 'Çözüm önerisi: {try} + {-ing}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu düğümü çözmeme yardım eder misin?', parca: ['Can you', 'help', 'me', 'open', 'this knot?'], sahte: ['opening', 'to me'], neden: '{help} + kişi + (to) + yalın fiil.' }
    ],

    uret: [
      function () {
        var o = al(DENE), t = {}, c = 'try ' + T.dil.ing(o[1]);
        t['try to ' + o[1]] = 'Bir çözüm öneriyorsun, zor bir iş değil: {' + c + '}.';
        t['try ' + o[1]] = '{-ing} gerekir: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: 'try / ' + o[1], tani: t, cumle: '“' + o[0] + '” “You could ___ ' + o[2] + '.”', cevap: [c], tr: '“' + o[3] + '” “' + o[4] + '”', neden: 'Çözüm önerisi: {try} + {-ing}.' };
      },
      function () {
        var o = al(GEREK), t = {}, c = o[1] + ' ' + T.dil.ing(o[2]);
        t[o[1] + ' to ' + o[2]] = 'İş ona yapılacak, o bir şey yapmayacak: {' + c + '}.';
        t[o[1] + ' ' + o[2]] = '{' + o[1] + '} yanında {-ing} gelir: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: 'need / ' + o[2], tani: t, cumle: o[0] + ' ___.', cevap: [c, o[1] + ' to be ' + T.dil.v3(o[2])], tr: o[3], neden: '“-ilmesi gerek”: şey + {need} + {-ing}.' };
      },
      function () {
        var o = R.sec(ELDE), c = T.dil.ing(o[1]);
        return { tur: 'sec', cumle: o[0] + '___' + o[2] + '.',
          secenek: [c, ['to ' + o[1], '{can’t help} “-meden edememek” anlamında {-ing} ister: {' + c + '}.'], [o[1], '{can’t help} yanında {-ing} gelir: {' + c + '}.']],
          tr: o[3], neden: 'Elinde değil: {can’t help} + {-ing}.' };
      }
    ]
  });
})();
