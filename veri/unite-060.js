/* Ünite 60: Edat + -ing (without saying, by doing, before going, interested in learning) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, edat, fiil, devam, TR] */
  var EDAT = {
    gunluk: [
      ['He left ', 'without', 'say', ' goodbye', 'Hoşça kal demeden gitti.'], ['Always wash your hands ', 'before', 'eat', '', 'Yemekten önce hep ellerini yıka.'], ['I learned English ', 'by', 'watch', ' cartoons', 'İngilizceyi çizgi film izleyerek öğrendim.'],
      ['We sat outside ', 'instead of', 'stay', ' in the hot kitchen', 'Sıcak mutfakta durmak yerine dışarıda oturduk.'], ['I felt better ', 'after', 'talk', ' to Ece', 'Ece’yle konuştuktan sonra daha iyi hissettim.']
    ],
    kariyer: [
      ['Please read it ', 'before', 'sign', ' anything', 'Lütfen bir şey imzalamadan önce okuyun.'], ['You can save money ', 'by', 'buy', ' used chairs', 'İkinci el sandalye alarak para biriktirebilirsin.'], ['She left the meeting ', 'without', 'ask', ' any questions', 'Hiç soru sormadan toplantıdan çıktı.'],
      ['He called the client ', 'instead of', 'write', ' an email', 'E-posta yazmak yerine müşteriyi aradı.'], ['I had a coffee ', 'after', 'finish', ' the report', 'Raporu bitirdikten sonra bir kahve içtim.']
    ]
  };
  /* [cümle başı, sıfat/kalıp + edat, fiil, devam, TR] */
  var SIFAT = {
    gunluk: [['Mina is good at ', 'at', 'tell', ' stories', 'Mina hikâye anlatmakta iyidir.'], ['Are you interested in ', 'in', 'join', ' our choir?', 'Koromuza katılmakla ilgilenir misin?'], ['I’m tired of ', 'of', 'eat', ' the same soup', 'Aynı çorbayı içmekten bıktım.'], ['What about ', 'about', 'go', ' to the lake?', 'Göle gitmeye ne dersin?']],
    kariyer: [['She’s excited about ', 'about', 'start', ' her new job', 'Yeni işine başlayacağı için heyecanlı.'], ['He’s bad at ', 'at', 'remember', ' names', 'İsimleri aklında tutmakta kötüdür.'], ['We’re thinking of ', 'of', 'open', ' a second shop', 'İkinci bir dükkân açmayı düşünüyoruz.'], ['How about ', 'about', 'take', ' a short break?', 'Kısa bir ara versek mi?']]
  };
  /* to edat mı, fiil işareti mi? [cümle, doğru, sapma, neden, TR] */
  var IKITO = [['I’m looking forward to ', 'seeing you', 'see you', 'Bu {to} bir edat: yerine {it} koyabilirsin, {forward to it}. Arkası {-ing}.', 'Seni görmeyi dört gözle bekliyorum.'], ['I want to ', 'see you', 'seeing you', 'Bu {to} fiilin işareti: {want to} + yalın fiil.', 'Seni görmek istiyorum.'], ['She prefers driving to ', 'walking', 'walk', 'Bu {to} bir edat, iki şeyi tartıyor. Arkası {-ing}.', 'Araba kullanmayı yürümeye yeğler.'], ['We decided to ', 'walk', 'walking', 'Bu {to} fiilin işareti: {decide to} + yalın fiil.', 'Yürümeye karar verdik.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /\?$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 60,
    slogan: '-meden, -erek, -mek yerine',
    kesif: {
      tur: 'tablo',
      giris: 'Kerem evden çıkıyor. Aradaki küçük kelimeyi ve işi değiştir. Türkçede dört ayrı ek beliriyor. İngilizcede fiil kaç ayrı kılığa giriyor?',
      gruplar: [['Küçük kelime', ['before', 'after', 'without', 'instead of']], ['İş', ['eat', 'say goodbye']]],
      kur: function (s) {
        var k = ['before', 'after', 'without', 'instead of'][s[0]], f = [['eating', ''], ['saying', ' goodbye']][s[1]];
        var tr = [['Kerem yemek yemeden önce çıktı.', 'Kerem hoşça kal demeden önce çıktı.'], ['Kerem yemek yedikten sonra çıktı.', 'Kerem hoşça kal dedikten sonra çıktı.'], ['Kerem yemek yemeden çıktı.', 'Kerem hoşça kal demeden çıktı.'], ['Kerem yemek yemek yerine çıktı.', 'Kerem hoşça kal demek yerine çıktı.']][s[0]][s[1]];
        return { parca: ['Kerem left ', [k, 'p-be'], ' ', [f[0], 'p-ing'], f[1] + '.'], tr: tr };
      },
      sonuc: 'Türkçede “-meden önce, -dikten sonra, -meden, -mek yerine”. İngilizcede fiil hep tek kılıkta: {-ing}. Kural kısa: **edattan sonra fiil gelirse {-ing} olur.** Kural dışı yok.'
    },
    ogren: {
      sezdir: 'Yemek tarifinin son satırı: “Kapağı **açmadan** on dakika bekle.” Aynı satır İngilizcede: {Wait ten minutes without opening the lid.} “-madan” ekinin bütün işini iki parça yapıyor: önde {without}, arkada {-ing}.',
      mantik: [
        '{in, at, of, about, for, by, without, before, after, instead of} gibi edatlardan sonra isim gelir. Fiil gelecekse isim kılığına girer: {-ing}. Yöntem anlatırken {by}: {by practising} “çalışarak”. Sıfat ve fiil kalıplarında da öyle: {good at drawing, tired of waiting}.',
        'Tek tuzak {to}. Kimi zaman fiilin işaretidir: {I want to go.} Kimi zaman edattır: {I’m looking forward to going.} Denemesi kolay: arkasına {it} koy. {I’m looking forward to it} oluyor, demek ki edat, demek ki {-ing}. {I want to it} olmuyor, demek ki yalın fiil.'
      ],
      kurulum: [
        ['-meden', 'She drove off without stopping.', 'without + -ing'],
        ['-erek', 'You learn by making mistakes.', 'by + -ing'],
        ['-meden önce, -dikten sonra', 'Call me before leaving. / after arriving', 'before, after + -ing'],
        ['-mek yerine', 'Why don’t you help instead of laughing?', 'instead of + -ing'],
        ['Sıfat + edat', 'I’m good at listening.', 'good at, interested in, tired of + -ing']
      ],
      kullanim: [
        { ad: 'without, instead of', ac: 'Yapılmayan işi söylersin: “-meden, -mek yerine”. Edattan sonra geldiği için {-ing} alır.', gunluk: [['Don’t cross the road without looking.', 'Bakmadan karşıya geçme.'], ['I walked home instead of taking a taxi.', 'Taksiye binmek yerine eve yürüdüm.']], kariyer: [['He agreed without reading the contract.', 'Sözleşmeyi okumadan kabul etti.']] },
        { ad: 'by', ac: '“Nasıl yaptın?” sorusunun cevabı: “-erek”. Yöntemi {-ing} ile söylersin.', gunluk: [['I woke him up by opening the curtains.', 'Perdeleri açarak onu uyandırdım.']], kariyer: [['They got new clients by giving free lessons.', 'Ücretsiz ders vererek yeni müşteri kazandılar.']] },
        { ad: 'before, after', ac: '{before I left} yerine kısaca {before leaving}.', gunluk: [['Drink some water before going to bed.', 'Yatmadan önce biraz su iç.']], kariyer: [['After leaving school, she worked on a ship.', 'Okuldan ayrıldıktan sonra bir gemide çalıştı.']] },
        { ad: 'Sıfat ve fiil + edat', ac: '{good at, bad at, tired of, interested in, thank you for, sorry for, think of}.', gunluk: [['Thank you for helping me.', 'Bana yardım ettiğin için teşekkür ederim.'], ['Sorry for being late!', 'Geç kaldığım için özür dilerim!']], kariyer: [['Are you interested in working with us?', 'Bizimle çalışmakla ilgilenir misiniz?']] },
        { ad: 'look forward to', ac: '{to} burada edat: arkası {-ing}.', gunluk: [['I’m looking forward to eating your lasagne!', 'Lazanyanı yemeyi dört gözle bekliyorum!']], kariyer: [['I look forward to hearing from you.', 'Sizden haber almayı bekliyorum.']] }
      ],
      yazim: [
        ['by practising / by practicing', 'İngiliz yazımında fiil s ile, Amerikan yazımında c ile.'],
        ['look forward to hearing', 'E-posta sonunun klasiği. hear değil hearing.']
      ],
      tuzaklar: [
        { yanlis: 'He left without to say goodbye.', dogru: 'He left without saying goodbye.', neden: '“Demeden”: {without} bir edat, arkasında {to} değil {-ing}.' },
        { yanlis: 'I’m looking forward to see you.', dogru: 'I’m looking forward to seeing you.', neden: 'Bu {to} edat. {forward to it} denebiliyorsa arkası {-ing} olur.' },
        { yanlis: 'Thank you for you helped me.', dogru: 'Thank you for helping me.', neden: '“Yardım ettiğin için” bir cümle gibi durur ama {for} edattır: {helping}.' },
        { yanlis: 'I learned it with watching videos.', dogru: 'I learned it by watching videos.', neden: '“İzleyerek” bir yöntem: {by}. {with} araç adıyla gelir: {with a pen}.' },
        { yanlis: 'I’m interested to learn in Spanish.', dogru: 'I’m interested in learning Spanish.', neden: '{interested} edatı {in} ve hemen arkasında durur: {interested in learning}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'She fixed it by hitting it.', durum: 'Mina’nın radyosu yeniden çalıyor. Nasıl olmuş?', secenekTr: true,
        secenek: ['Vurarak onarmış.', ['Vurmadan onarmış.', 'Bu {without hitting} olurdu. {by hitting}: vurarak.'], ['Onardıktan sonra vurmuş.', 'Bu {before hitting} ya da {then} isterdi. {by} yöntemi söyler.']],
        tr: 'Vurarak onardı.', neden: '{by} + {-ing} “nasıl?” sorusuna cevap verir: “vurarak”.', ipucu: ['{hitting} kelimesinden önce {by} mi duydun, {without} mu?', '{by} işin nasıl yapıldığını söyler.'] },
      { id: 'n2', tur: 'sec', durum: 'Sam kapıyı çarpıp gitti. Herkes birbirine bakıyor.', cumle: 'Sam left without ___ a word.',
        secenek: ['saying', ['to say', '{without} bir edat, {to} almaz: {saying}.'], ['say', 'Edattan sonra fiil {-ing} alır: {saying}.']],
        tr: 'Sam tek kelime etmeden gitti.', neden: '“-meden” eki ikiye bölünür: önde {without}, arkada {-ing}.', ipucu: ['{without} bir edat, tıpkı {in, at, for} gibi.', 'Edattan sonra gelen fiil hangi biçime girer?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'go', fiil: 'before / go', durum: 'Kardeşin çikolatayı yedi, pijamasını giydi. Annen sesleniyor.', cumle: 'Brush your teeth ___ to bed!', cevap: ['before going', 'before you go'],
        tani: { 'before go': 'Edattan sonra {-ing}: {before going}.', 'before to go': '{before} yanında {to} gelmez: {before going}.', 'before you going': 'Ya {before you go} ya da {before going}.' },
        tr: 'Yatmadan önce dişlerini fırçala!', neden: '{before} edat olunca {going}, bağlaç olunca {you go} ister. İkisi de doğru.', ipucu: ['“-meden önce” için hangi edat gerekir?', '{before} arkasındaki fiil {-ing} alır.'] },
      { id: 'n4', tur: 'diz', durum: 'Ece çizdiği portreyi gösteriyor. Fotoğraf gibi.', tr: 'Ece yüz çizmekte çok iyi.', parca: ['Ece', 'is', 'really good', 'at', 'drawing', 'faces.'], sahte: ['draw', 'in'],
        neden: '“-de iyi olmak” kalıbı {good at}. {at} edat olduğu için fiil {-ing} alır.', ipucu: ['“-de iyi olmak”: {good} hangi edatı ister?', 'Edattan sonra {-ing}.'] },
      { id: 'n5', tur: 'sec', durum: 'Tatile bir hafta kaldı. Takvime çarpı atıyorsun.', cumle: 'I’m really looking forward to ___ the sea.',
        secenek: ['seeing', ['see', 'Bu {to} edat: {forward to it} denir. Arkası {-ing}: {seeing}.'], ['saw', '{to} edatından sonra {-ing}: {seeing}.']],
        tr: 'Denizi görmeyi dört gözle bekliyorum.', neden: '{look forward to} kalıbında {to} bir edattır, bu yüzden arkasına {-ing} gelir.', ipucu: ['Arkasına {it} koyabiliyor musun?', '{looking forward to it}: demek ki edat.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'for / help', durum: 'Taşınma bitti. Arkadaşın altı saat koli taşıdı.', cumle: 'Thank you so much ___ me!', cevap: ['for helping'],
        tani: { 'for help': 'Edattan sonra {-ing}: {for helping}.', 'to help': 'Teşekkürün edatı {for}: {for helping}.', 'for you helped': '{for} bir cümle almaz: {for helping}.', 'for to help': '{for} yanında {to} gelmez: {for helping}.' },
        tr: 'Bana yardım ettiğin için çok teşekkür ederim!', neden: '“Yardım ettiğin için” tek kalıba sığar: {thank you for} + {-ing}.', ipucu: ['Teşekkürün nedeni hangi edatla söylenir?', '{Thank you for} arkasına {-ing} gelir.'] },
      { id: 'n7', tur: 'sec', durum: 'Kerem sonunda ehliyet sınavını geçti. Sırrını soruyorsun.', cumle: 'I passed ___ practising every single day.',
        secenek: ['by', ['with', '{with} araç adıyla gelir. Yöntem için {by}: “çalışarak”.'], ['to', '{to practising} kurulmaz. Yöntem için {by}.']],
        tr: 'Her gün çalışarak geçtim.', neden: '“-erek, -arak” bir yöntemi söyler. İngilizcede bu iş {by} + {-ing} ile yapılır.', ipucu: ['“-erek, -arak” eki İngilizcede hangi edata dönüşür?', 'Cümle “nasıl geçtin?” sorusuna cevap veriyor.'] },
      { id: 'n8', tur: 'diz', durum: 'Elektrikler kesik. Kardeşin yakınıyor, sen mum arıyorsun.', tr: 'Şikâyet etmek yerine bana yardım et!', parca: ['Help me', 'instead', 'of', 'complaining!'], sahte: ['complain!', 'to'],
        neden: '“-mek yerine”: {instead} yanına {of}, onun yanına da {-ing} ister.', ipucu: ['{instead} tek başına mı, bir edatla mı?', '{of} + {-ing}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'ask', fiil: 'without / ask', durum: 'Dolaptaki son dilim börek yok. Tabakta bir not var.', diyalog: [['Sen', 'You ate my börek!'], ['Kerem', 'Sorry. I know I took it ___.']], cevap: ['without asking'],
        tani: { 'without ask': 'Edattan sonra {-ing}: {without asking}.', 'without to ask': '{without} yanında {to} gelmez: {without asking}.', 'without not asking': '{without} zaten olumsuz, {not} gerekmez.', 'without asked': 'Edattan sonra {-ing}: {asking}.' },
        tr: 'Pardon. Sormadan aldığımı biliyorum.', neden: '{without} olumsuzluğu kendi içinde taşır. Fiile yalnızca {-ing} kalır.', ipucu: ['“Sormadan”: tek ek, iki İngilizce parça.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu dün geceyi anlatıyor.', diyalog: [['Mina', 'He went to bed after eating.'], ['Deniz', 'He went to bed instead of eating.']],
        secenek: ['Mina’ya göre karnı tok, Deniz’e göre aç yattı.', ['Mina’ya göre aç, Deniz’e göre tok yattı.', '{after eating}: yedikten sonra. Tok diyen Mina.'], ['İkisine göre de yemeğini yatakta yedi.', '{after} sırayı, {instead of} yapılmayan işi söyler. Yatakta yemek yok.']],
        tr: 'Mina: Yemek yedikten sonra yattı. Deniz: Yemek yemek yerine yattı.', neden: 'Fiil aynı: {eating}. Bütün anlamı küçük kelime taşıyor.', ipucu: ['Hangi cümlede yemek hiç yenmedi?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'cook', fiil: 'tired of / cook', durum: 'Hafta boyunca yemeği hep sen yaptın. Bugün cuma.', diyalog: [['Ece', 'What’s for dinner, chef?'], ['Sen', 'Pizza! I’m ___ every day.']], cevap: ['tired of cooking'],
        tani: { 'tired to cook': 'Bıkmak {tired of} ile: {tired of cooking}.', 'tired of cook': 'Edattan sonra {-ing}: {cooking}.', 'tired from cooking': 'Bu “yemek yapmaktan yoruldum” (bedenin yorgun). Bıktığını {tired of} söyler.' },
        tr: 'Pizza! Her gün yemek yapmaktan bıktım.', neden: '“-mekten bıkmak” {tired of} + {-ing} ile söylenir. {tired from} bedenin yorgunluğudur.', ipucu: ['“-den bıkmak” için {tired} hangi edatı ister: {of} mu, {from} mu?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora İngilizceyi nasıl öğrendiğini merak ediyor. Yöntemlerini, neyi bıraktığını, neyi dört gözle beklediğini anlat.', diyalog: [['Nora', 'How did you learn? By reading? By talking to tourists?'], ['Sen', '...']],
        olcut: ['En az iki {by} + {-ing}.', 'Bir {without} ya da {instead of} + {-ing}.', 'Bir {looking forward to} + {-ing}.'], ornek: 'I started by writing one sentence a day. I learned a lot by talking to my cat. Instead of learning long lists, I sing songs. I never go to bed without reading a page. I’m still bad at spelling, but I’m not afraid of making mistakes. And I’m looking forward to visiting you!' },
      { id: 'o5', tur: 'sec', durum: 'Pazar sabahı, herkes esniyor. Mina ayağa fırladı.', diyalog: [['Mina', 'How about ___ breakfast by the lake?'], ['Sam', 'Great idea! I’ll bring the bread.']],
        secenek: ['having', ['have', '{about} bir edat, arkasında {-ing}: {having}.'], ['to have', '{How about} yanında {to} gelmez: {having}.']],
        tr: 'Göl kenarında kahvaltı etsek mi?', neden: '{How about} ve {What about} öneri başlatır. {about} edat olduğu için {-ing} gelir.', ipucu: ['{about} bir edat. Arkasındaki fiil nasıl gelir?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'hear', fiil: 'to / hear', durum: 'İş başvurusu e-postasının son satırındasın.', diyalog: [['Deniz', 'How do I finish it?'], ['Sen', 'Write: “I look forward ___ from you.”']], cevap: ['to hearing'],
        tani: { 'to hear': 'Bu {to} bir edat: {to hearing}.', 'for hearing': 'Kalıp {look forward to}: {to hearing}.', hearing: '{to} eksik: {to hearing}.', 'to heard': 'Edattan sonra {-ing}: {to hearing}.' },
        tr: '“Sizden haber almayı bekliyorum.” yaz.', neden: 'E-posta sonunun klasiği: {look forward to} + {-ing}. {to} burada edat.', ipucu: ['{I look forward to it} denir. Demek ki {to} ...'] },
      { id: 'o7', tur: 'diz', durum: 'Kapıda bir not: “Paspas orada boşuna durmuyor.”', tr: 'Lütfen ayaklarını silmeden içeri girme.', parca: ['Please', 'don’t come in', 'without', 'cleaning', 'your feet.'], sahte: ['clean', 'to'],
        neden: '“Silmeden” iki parçaya ayrılır: {without} + {cleaning}.', ipucu: ['“Silmeden” derken olumsuzluğu hangi kelime taşır?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Zor bir şeyi nasıl başardığını anlat: bir sınav, bir korku, bir enstrüman. Neyi yaparak, neyi yapmadan, neyin yerine ne koyarak?',
        olcut: ['En az iki {by} + {-ing}.', '{without, before, after, instead of} arasından en az üçü.', 'Bir sıfat + edat + {-ing}.'], ornek: 'I was afraid of speaking in public. I got better by talking to my plants. Before speaking at school, I drank a lot of water. That was a mistake! Instead of looking at people’s eyes, I looked at their noses. I finished the first talk without breathing. After doing it ten times, I started to enjoy it. Now I’m good at telling jokes on stage. The plants still don’t laugh.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Evden kaçta çıkarsın, çıkmadan önce neler yaparsın, neyi yapmadan asla çıkmazsın? Bir sabahını anlat.', kariyer: 'İşe başlamadan önce neler yaparsın, neyi yapmadan asla başlamazsın, nasıl zaman kazanırsın? Bir iş sabahını anlat.',
        olcut: ['{before} + {-ing} ve {after} + {-ing}.', '{without} + {-ing}.', '{by} + {-ing} ile bir yöntem.'], ornek: 'I never start work without making a list. Before opening my emails, I look out of the window for a minute. I save time by answering short messages first. After having my second coffee, I call the difficult clients. Instead of eating at my desk, I walk to the park. I’m not good at doing two things at once!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir hırsız komedisi: beceriksiz bir hırsız müzeye giriyor. Nasıl girdi, neyi yapmadan önce neyi unuttu, neyi çalmak yerine ne yaptı?',
        olcut: ['En az dört ayrı edat + {-ing}.', 'Olaylar sırayla.', 'Son cümle güldürdü.'], ornek: 'Lou got into the museum by climbing through a window. Before coming in, he forgot to take off his bells. He walked past the guard without breathing. Instead of taking the gold cup, he stopped to read about it. He was so interested in learning its history that he fell asleep. The police woke him up by ringing his own bells.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Kapılarda {Do not enter without knocking}, e-postalarda {Thank you for contacting us}, tariflerde {after adding ...} yazar. Üç örnek bul ya da hatırla. Edatı ve arkasındaki fiili göster.',
        olcut: ['Gerçek örnekler yakaladım.', 'Edat + {-ing} ikilisini gösterdim.', 'Kendi tabelamı yazdım.'], ornek: 'An email says: Thank you for contacting us. The pair is “for” and “contacting”. A door in a hotel says: Please don’t come in without knocking. The pair is “without” and “knocking”. My sign: You can make me happy by bringing tea.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'You can’t make an omelette without ___ eggs.', secenek: ['breaking', ['break', 'Edattan sonra {-ing}: {breaking}.'], ['to break', '{without} yanında {to} gelmez: {breaking}.']], tr: 'Yumurta kırmadan omlet yapılmaz.', neden: 'Sevilen bir atasözü: emek vermeden iş olmaz. {without} + {-ing}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'press', fiil: 'by / press', cumle: 'You turn it on ___ this green button.', cevap: ['by pressing'], tani: { 'with pressing': 'Yöntem için {by}: {by pressing}.', 'by press': 'Edattan sonra {-ing}: {pressing}.', 'to press': '“-arak” bir yöntem: {by pressing}.', pressing: '{by} eksik: {by pressing}.' }, tr: 'Bu yeşil düğmeye basarak açıyorsun.', neden: '“Basarak”: işin nasıl yapıldığını {by} + {-ing} söyler.' },
      { id: 'h3', tur: 'sec', cumle: 'He apologised for ___ my umbrella.', secenek: ['losing', ['lose', 'Edattan sonra {-ing}: {losing}.'], ['to lose', '{for} yanında {to} gelmez: {losing}.']], tr: 'Şemsiyemi kaybettiği için özür diledi.', neden: 'Özrün nedeni {for} ile gelir, arkasındaki fiil {-ing} alır.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'learn', fiil: 'interested in / learn', cumle: 'Is anyone here ___ to sail? We’ve got a boat.', cevap: ['interested in learning'], tani: { 'interested to learn': '{interested} edatı {in}: {interested in learning}.', 'interested in learn': 'Edattan sonra {-ing}: {learning}.', 'interesting in learning': 'İlgi duyan kişi {interested}: {interested in learning}.' }, tr: 'Burada yelken öğrenmekle ilgilenen var mı? Bir teknemiz var.', neden: '{interested} edatı {in}. Fiil onun arkasında {-ing} alır.' },
      { id: 'h5', tur: 'sec', cumle: 'After ___ for an hour, we found the car. It was behind us.', secenek: ['looking', ['look', 'Edattan sonra {-ing}: {looking}.'], ['we looking', 'Ya {after we looked} ya da {after looking}.']], tr: 'Bir saat aradıktan sonra arabayı bulduk. Arkamızdaymış.', neden: '“-dikten sonra”: {after} + {-ing}. Özne iki yarıda da aynı kişi.' },
      { id: 'h6', tur: 'diz', tr: 'Kulak misafiri olduğum için özür dilerim.', parca: ['I’m sorry', 'for', 'listening', 'to your', 'conversation.'], sahte: ['listen', 'to listen'], neden: '{sorry for} + {-ing}: yaptığın bir iş için özür.' }
    ],

    uret: [
      function () {
        var o = al(EDAT), t = {}, c = o[1] + ' ' + T.dil.ing(o[2]);
        t[o[1] + ' ' + o[2]] = 'Edattan sonra {-ing}: {' + c + '}.';
        t[o[1] + ' to ' + o[2]] = '{' + o[1] + '} yanında {to} gelmez: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: o[1] + ' / ' + o[2], tani: t, cumle: o[0] + '___' + o[3] + '.', cevap: [c], tr: o[4], neden: '{' + o[1] + '} + {-ing}.' };
      },
      function () {
        var o = al(SIFAT), c = T.dil.ing(o[2]);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[3]),
          secenek: [c, [o[2], '{' + o[1] + '} bir edat, arkasında {-ing}: {' + c + '}.'], ['to ' + o[2], '{' + o[1] + '} yanında {to} gelmez: {' + c + '}.']],
          tr: o[4], neden: 'Edat + {-ing}: {' + o[1] + ' ' + c + '}.' };
      },
      function () {
        var o = R.sec(IKITO), f = o[1].split(' ')[0].replace('seeing', 'see').replace('walking', 'walk'), son = o[1].indexOf(' ') > 0 ? ' you' : '';
        return { tur: 'sec', cumle: o[0] + '___.',
          secenek: [o[1], [o[2], o[3]], [T.dil.v2(f) + son, 'Bu yerde geçmiş biçim durmaz: {' + o[1] + '}.']],
          tr: o[4], neden: 'Arkasına {it} konabiliyorsa {to} edattır ve {-ing} ister.' };
      }
    ]
  });
})();
