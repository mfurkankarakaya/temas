/* Ünite 67: see somebody do / see somebody doing (hear, watch, feel, notice, listen to) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [duyu fiili (geçmiş), kişi, iş, devam, bütün mü, ipucu cümlesi, TR] */
  var GOR = {
    gunluk: [
      ['saw', 'Kerem', 'fall', ' off his bike', 1, 'It took one second, and then he was on the ground.', 'Kerem’in bisikletten düştüğünü gördüm. Bir saniye sürdü, sonra yerdeydi.'], ['saw', 'Kerem', 'wait', ' for a bus', 0, 'He was still there when I drove past.', 'Kerem’i otobüs beklerken gördüm. Yanından geçerken hâlâ oradaydı.'],
      ['heard', 'my neighbour', 'sing', ' in the shower', 0, 'I turned my music up before the end.', 'Komşumu duşta şarkı söylerken duydum. Bitmeden müziğimi açtım.'], ['heard', 'someone', 'close', ' the front door', 1, 'Then it was quiet again.', 'Birinin dış kapıyı kapattığını duydum. Sonra yine sessizlik oldu.']
    ],
    kariyer: [
      ['saw', 'the manager', 'leave', ' the building', 1, 'She locked the door and drove away.', 'Müdürün binadan çıktığını gördüm. Kapıyı kilitleyip gitti.'], ['saw', 'Deniz', 'talk', ' to a client', 0, 'I didn’t stop, because they were busy.', 'Deniz’i bir müşteriyle konuşurken gördüm. Meşgul oldukları için durmadım.'],
      ['heard', 'the phone', 'ring', ' once', 1, 'It stopped before I got there.', 'Telefonun bir kez çaldığını duydum. Ben varmadan sustu.'], ['heard', 'two people', 'argue', ' in the next room', 0, 'They were still shouting when I left.', 'Yan odada iki kişiyi tartışırken duydum. Ben çıkarken hâlâ bağırıyorlardı.']
    ]
  };
  /* [kişi (nesne), sapma özne, fiil, devam, duyu, TR] */
  var KISI = [['him', 'he', 'come', ' in', 'hear', 'İçeri girdiğini duymadım.'], ['her', 'she', 'take', ' the money', 'see', 'Parayı aldığını görmedim.'], ['them', 'they', 'leave', '', 'hear', 'Gittiklerini duymadım.'], ['us', 'we', 'arrive', '', 'notice', 'Geldiğimizi fark etmedi.']];
  /* koku, bulmak, hissetmek: -ing isteyenler [cümle başı, fiil, devam, sapma nedeni, TR] */
  var KOKU = [['I can smell something ', 'burn', '', 'Koku hep süren bir iştir: {smell something burning}.', 'Yanık kokusu alıyorum.'], ['She found him ', 'sleep', ' in the bath', '{find} + kişi + {-ing}: {found him sleeping}.', 'Onu küvette uyurken buldu.'], ['Listen to the birds ', 'sing', '!', 'Şu anda sürüyor: {the birds singing}.', 'Kuşların ötüşünü dinle!'], ['Can you feel the ground ', 'shake', '?', 'Şu anda sürüyor: {the ground shaking}.', 'Yerin sallandığını hissediyor musun?'], ['Look at those children ', 'dance', '!', 'Şu anda sürüyor: {those children dancing}.', 'Şu dans eden çocuklara bak!']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 67,
    slogan: 'Düştüğünü gördüm, düşerken gördüm',
    kesif: {
      tur: 'tablo',
      giris: 'Pencereden bakıyorsun. Olayı ya **baştan sona** izle ya da **ortasında** yakala. İkinci fiil nasıl değişiyor?',
      gruplar: [['Ne oluyor?', ['Karşıya geçiyor', 'Şarkı söylüyor', 'Arabaya biniyor']], ['Ne kadarını gördün?', ['Baştan sona', 'Bir anını']]],
      kur: function (s) {
        return [
          [{ durum: 'Kaldırımdan indi, yürüdü, öbür kaldırıma çıktı.', parca: ['I saw her ', ['cross', 'p-s'], ' the road.'], tr: 'Karşıya geçtiğini gördüm.' }, { durum: 'Perdeyi açtın: yolun tam ortasında.', parca: ['I saw her ', ['crossing', 'p-ing'], ' the road.'], tr: 'Onu karşıya geçerken gördüm.' }],
          [{ durum: 'İlk notadan alkışa kadar dinledin.', parca: ['I heard him ', ['sing', 'p-s'], ' the whole song.'], tr: 'Bütün şarkıyı söylediğini duydum.' }, { durum: 'Kapının önünden geçerken kulağına çalındı.', parca: ['I heard him ', ['singing', 'p-ing'], '.'], tr: 'Onu şarkı söylerken duydum.' }],
          [{ durum: 'Kapıyı açtı, bindi, gitti.', parca: ['I saw them ', ['get', 'p-s'], ' into the car and drive away.'], tr: 'Arabaya binip gittiklerini gördüm.' }, { durum: 'Bir ayağı içeride, bir ayağı dışarıda.', parca: ['I saw them ', ['getting', 'p-ing'], ' into the car.'], tr: 'Onları arabaya binerken gördüm.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Türkçede “geç**tiğini** gördüm” ile “geç**erken** gördüm”. İngilizcede {see her cross} bütün film, {see her crossing} tek kare. İkisinde de kişi araya girdi ve {to} hiç gelmedi.'
    },
    ogren: {
      sezdir: 'Mahkeme salonu. Hâkim soruyor: “Sanığı pencereden **çıkarken** mi gördünüz, **çıktığını** mı?” Tanık terliyor. İngilizce de aynı inceliği arar: {Did you see him climbing out, or did you see him climb out?} Biri yarıda yakalanmış bir bacak, öteki boş bir pencere.',
      mantik: [
        '{see, hear, watch, feel, notice, listen to} + **kişi** + yalın fiil: olayı **bütünüyle** gördün. Aynı kalıp + {-ing}: olayın **ortasını** yakaladın. Kısa, bir anda biten işlerde ({fall, drop, close}) genellikle yalın fiil gelir.',
        'Araya {to} girmez, kişi de nesne biçimindedir: {I saw him leave}, {I saw he left} değil. {smell} ve {find} yalnızca {-ing} alır: {I can smell something burning. We found him sleeping.} Edilgende ise yalın fiil {to} kazanır: {He was seen to leave / leaving.}'
      ],
      kurulum: [
        ['-diğini gördüm', 'I saw him fall.', 'see + kişi + yalın fiil (baştan sona)'],
        ['-ken gördüm', 'I saw him walking home.', 'see + kişi + -ing (ortasında)'],
        ['-diğini duymadım', 'I didn’t hear you come in.', 'hear + kişi + yalın fiil'],
        ['Kokusunu almak, bulmak', 'I can smell gas escaping. / I found her crying.', 'smell, find + -ing'],
        ['Edilgen', 'She was seen leaving at ten.', 'be seen + -ing']
      ],
      kullanim: [
        { ad: 'Bütününü görmek', ac: 'Başı ve sonu elinde. Peş peşe işler de böyle gelir.', gunluk: [['We watched the sun go down.', 'Güneşin batışını izledik.'], ['Did you see that man jump?', 'Şu adamın atladığını gördün mü?']], kariyer: [['I’ve never heard her complain.', 'Şikâyet ettiğini hiç duymadım.']] },
        { ad: 'Ortasını yakalamak', ac: 'Geçerken gördün, bitişini bilmiyorsun.', gunluk: [['I saw your brother eating ice cream in the rain.', 'Kardeşini yağmurda dondurma yerken gördüm.']], kariyer: [['I heard them talking about the new project.', 'Yeni projeden söz ettiklerini duydum.']] },
        { ad: 'Duymamak', ac: 'En sık günlük kullanım: {I didn’t hear you ...}.', gunluk: [['Sorry, I didn’t hear the phone ring.', 'Pardon, telefonun çaldığını duymadım.']], kariyer: [['I didn’t notice the client come in.', 'Müşterinin geldiğini fark etmedim.']] },
        { ad: 'smell, find, catch', ac: 'Hep {-ing}: iş zaten sürerken yakalanır.', gunluk: [['Can you smell something burning?', 'Yanık kokusu alıyor musun?'], ['She caught him reading her diary.', 'Onu günlüğünü okurken yakaladı.']], kariyer: [['The guard found two boys hiding in the kitchen.', 'Görevli mutfakta saklanan iki çocuk buldu.']] },
        { ad: 'look at, listen to', ac: 'Türkçede “müziği dinle” dersin, İngilizcede {to} yerinde kalır. Araya kişi girse de edat düşmez.', gunluk: [['Listen to the rain falling on the roof.', 'Çatıya düşen yağmuru dinle.']], kariyer: [['Look at them working! Nobody’s talking.', 'Nasıl çalışıyorlar, bak! Kimse konuşmuyor.']] }
      ],
      yazim: [
        ['see / look at / watch', 'see görmek, look at bakmak, watch hareketi izlemek.'],
        ['hear / listen to', 'Ses kulağına gelir: hear. Kulak verirsin: listen to.']
      ],
      tuzaklar: [
        { yanlis: 'I saw him to leave.', dogru: 'I saw him leave.', neden: '{want him to leave} ile karışır. Görme ve duyma fiillerinde {to} yok.' },
        { yanlis: 'I saw he was falling from the tree.', dogru: 'I saw him fall from the tree.', neden: '“Düştüğünü gördüm”: kişi nesne biçiminde, fiil yalın.' },
        { yanlis: 'I didn’t hear you came in.', dogru: 'I didn’t hear you come in.', neden: 'Geçmiş bilgisi {didn’t} içinde. İkinci fiil yalın kalır.' },
        { yanlis: 'I can smell something burn.', dogru: 'I can smell something burning.', neden: 'Koku sürerken alınır. {smell} yalnızca {-ing} ile gelir.' },
        { yanlis: 'Listen the birds singing!', dogru: 'Listen to the birds singing!', neden: '“Kuşları dinle” derken {to} unutulur. {listen} onsuz nesne almaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I heard someone knocking.', durum: 'Gece. Sam yatakta doğruldu, kulak kesildi. Ne duymuş?', secenekTr: true,
        secenek: ['Kapının vurulduğunu, sürerken.', ['Kapının tek bir kez vurulup sustuğunu.', 'Tek bir vuruş {knock once} olurdu. {knocking}: vurma sürüyor.'], ['Birinin kapıyı açmasını istediğini.', 'Bir istek yok. {heard} + kişi + {-ing}: bir sesi sürerken duymuş.']],
        tr: 'Birinin kapıyı vurduğunu duydum.', neden: '{hear} + kişi + {-ing}: sesi sürerken yakaladın.', ipucu: ['{knock} mu duydun, {knocking} mi?', '{-ing} olayın ortasını gösterir.'] },
      { id: 'n2', tur: 'sec', durum: 'Mina elinde boş tabakla şaşkın. Kedi dolabın üstünde yalanıyor.', cumle: 'Did you see the cat ___ my fish?',
        secenek: ['take', ['to take', 'Görme fiillerinde {to} yok: {see the cat take}.'], ['took', 'Geçmiş bilgisi {Did} içinde. İkinci fiil yalın: {take}.']],
        tr: 'Kedinin balığımı aldığını gördün mü?', neden: 'Olay baştan sona oldu bitti: {see} + kişi (ya da kedi) + yalın fiil.', ipucu: ['{want the cat to take} ile karıştırma.', 'Zamanı {Did} taşıyor.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'come', fiil: 'you / come', durum: 'Kulaklıkla müzik dinliyordun. Arkanı döndün, Ece koltukta oturuyor.', cumle: 'Oh! I didn’t hear ___ in!', cevap: ['you come', 'you coming'],
        tani: { 'you came': 'Geçmiş bilgisi {didn’t} içinde: {you come}.', 'you to come': 'Duyma fiillerinde {to} yok: {you come}.', 'that you came': 'Kısa yolu kişi + yalın fiil: {you come}.' },
        tr: 'Aa! İçeri girdiğini duymadım!', neden: '{hear} + kişi + yalın fiil. {didn’t} zamanı tek başına taşır.', ipucu: ['Ece girdi, bitti. Bütün bir olay.', 'Kişi + yalın fiil, arada bir şey yok.'] },
      { id: 'n4', tur: 'diz', durum: 'Köprüden geçerken aşağıda, nehir kıyısında Kerem’i fark ettin.', tr: 'Kerem’i balık tutarken gördüm.', parca: ['I', 'saw', 'Kerem', 'fishing.'], sahte: ['to fish.', 'was'],
        neden: 'Geçerken bir anını gördün: {see} + kişi + {-ing}.', ipucu: ['“Tutarken”: olayın başı mı, ortası mı?', 'Araya {was} girmez.'] },
      { id: 'n5', tur: 'sec', durum: 'Fırında kek, sen televizyondasın. Burnun kıpırdadı.', cumle: 'Can you smell something ___?',
        secenek: ['burning', ['burn', '{smell} yalnızca {-ing} ile gelir: {something burning}.'], ['to burn', 'Koku fiilinde {to} yok: {something burning}.']],
        tr: 'Yanık kokusu alıyor musun?', neden: 'Koku iş sürerken gelir, bu yüzden {smell} hep {-ing} ister.', ipucu: ['Kek hâlâ yanıyor mu, yanıp bitti mi?', '{smell} iki biçimden yalnızca birini alır.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'fall', fiil: 'him / fall', durum: 'Deniz merdivenin son basamağını kaçırdı, küt diye yere oturdu. Sen tam karşısındaydın.', cumle: 'Poor Deniz! I saw ___ down the stairs.', cevap: ['him fall', 'him falling'],
        tani: { 'he fall': 'Kişi nesne biçiminde: {him fall}.', 'him fell': 'İkinci fiil yalın kalır: {him fall}.', 'him to fall': 'Görme fiillerinde {to} yok: {him fall}.', 'he fell': 'Bu da anlaşılır ama kalıp {saw him fall}.' },
        tr: 'Zavallı Deniz! Merdivenden düştüğünü gördüm.', neden: 'Bir anda olup bitti: {see} + {him} + yalın fiil.', ipucu: ['{he} mi, {him} mi?', 'Düşmek kısa sürdü, bütününü gördün.'] },
      { id: 'n7', tur: 'sec', durum: 'Balkondasınız, akşamüstü. Gökyüzü turuncu.', cumle: 'Let’s sit here and watch the sun ___.',
        secenek: ['go down', ['to go down', '{watch} yanında {to} yok: {watch the sun go down}.'], ['goes down', 'İkinci fiil çekilmez, yalın kalır: {go down}.']],
        tr: 'Burada oturup güneşin batışını izleyelim.', neden: '{watch} + şey + yalın fiil: batışı sonuna kadar izleyeceksiniz.', ipucu: ['{watch} da {see} gibi davranır.', '{the sun} arkasında fiil çekilir mi?'] },
      { id: 'n8', tur: 'diz', durum: 'Akşam eve geldin. Bakıcı parmağını dudağına götürdü, koltuğu gösterdi.', tr: 'Bebeği köpeğin yanında uyurken bulduk.', parca: ['We', 'found', 'the baby', 'sleeping', 'next to the dog.'], sahte: ['sleep', 'to sleep'],
        neden: '{find} + kişi + {-ing}: buldun, iş sürüyordu.', ipucu: ['“Uyurken bulduk”: iş devam ediyordu.', '{find} hep {-ing} ister.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'talk', fiil: 'you / talk', durum: 'Gece yarısı odandan ses gelmiş. Annen kapıda, kaşı havada.', diyalog: [['Annen', 'I heard ___ to someone last night.'], ['Sen', 'That was me and the plant.']], cevap: ['you talking', 'you talk'],
        tani: { 'you to talk': 'Duyma fiillerinde {to} yok: {you talking}.', 'you were talking': 'Kısa yolu kişi + {-ing}: {you talking}.', 'your talking': 'Kişi {you}: {heard you talking}.' },
        tr: 'Dün gece seni biriyle konuşurken duydum.', neden: 'Bir süre devam eden konuşmanın ortasını duymuş: {hear} + kişi + {-ing}.', ipucu: ['Konuşma sürüyordu. Araya {were} girer mi?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Polis iki tanığı dinliyor.', diyalog: [['Ece', 'I saw him climb over the wall.'], ['Sam', 'I saw him climbing over the wall.']],
        secenek: ['Ece öbür tarafa geçtiğini gördü, Sam’inki belli değil.', ['Sam öbür tarafa geçtiğini gördü, Ece’ninki belli değil.', '{climbing} yarıda bir an. Bütün tırmanışı gören Ece: {climb}.'], ['İkisi de adamın duvardan düştüğünü gördü.', 'Düşmek yok, {climb over} aşmak demek.']],
        tr: 'Ece: Duvarı aştığını gördüm. Sam: Onu duvarı aşarken gördüm.', neden: 'Yalın fiil olayın sonunu da içerir. {-ing} sonunu açık bırakır.', ipucu: ['Hangi cümle filmin sonunu gösteriyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'cry', fiil: 'her / cry', durum: 'Nora’nın gözleri şiş. Sen işten erken döndün, onu mutfakta soğanların başında buldun.', diyalog: [['Ali', 'Is Nora OK?'], ['Sen', 'I found ___ in the kitchen. It was only the onions!']], cevap: ['her crying'],
        tani: { 'her cry': '{find} yalnızca {-ing} alır: {her crying}.', 'she crying': 'Kişi nesne biçiminde: {her crying}.', 'her to cry': '{find} yanında {to} yok: {her crying}.', 'her cried': 'İkinci fiil {-ing} alır: {crying}.' },
        tr: 'Onu mutfakta ağlarken buldum. Yalnızca soğanlardanmış!', neden: '{find} + kişi + {-ing}: iş sürerken üstüne geldin.', ipucu: ['{find} iki biçimden yalnızca birini alır.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Balkondan bütün sokağı görüyorsun. Nora telefonda, merak ediyor: neler görüyor, neler duyuyorsun?', diyalog: [['Nora', 'I’m so bored. Tell me, what can you see from your balcony?'], ['Sen', '...']],
        olcut: ['{see} ve {hear} + kişi + {-ing}.', 'Baştan sona gördüğün bir olay: yalın fiil.', '{to} kullanmadım.'], ornek: 'I can see two boys playing football. I can hear someone practising the trumpet, badly. A minute ago I saw a man drop his ice cream. A dog ate it at once! Now I can smell somebody cooking fish. Oh, I’ve just seen my neighbour wave at me. He wants me to stop looking.' },
      { id: 'o5', tur: 'sec', durum: 'Durakta bekliyorsunuz. Kerem nefes nefese geldi.', diyalog: [['Kerem', 'Is this the queue for bus 12?'], ['Mina', 'You’ve just missed it. We watched it ___.']],
        secenek: ['leave', ['to leave', '{watch} yanında {to} yok: {watched it leave}.'], ['left', 'İkinci fiil yalın kalır: {leave}.']],
        tr: 'Az önce kaçırdın. Gidişini izledik.', neden: 'Otobüs kalktı ve gitti. Bütün olay: {watch} + şey + yalın fiil.', ipucu: ['Zamanı {watched} taşıdı. İkinci fiil çekilir mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'eat', fiil: 'me / eat', durum: 'Diyettesin. Gece mutfakta, buzdolabının ışığında yakalandın.', diyalog: [['Ece', 'You look guilty.'], ['Sen', 'My sister caught ___ chocolate at midnight.']], cevap: ['me eating'],
        tani: { 'me eat': '{catch} hep {-ing} alır: {me eating}.', 'i eating': 'Kişi nesne biçiminde: {me eating}.', 'me to eat': '{catch} yanında {to} yok: {me eating}.' },
        tr: 'Ablam beni gece yarısı çikolata yerken yakaladı.', neden: '{catch} + kişi + {-ing}: suçüstü yakalamak, iş sürerken.', ipucu: ['“Yerken yakaladı”: {find} gibi davranır.'] },
      { id: 'o7', tur: 'diz', durum: 'Kaybolan köpek afişini gören bir çocuk kapını çaldı.', tr: 'Köpeğinizi parkta koşarken gördüm.', parca: ['I', 'saw', 'your dog', 'running', 'in the park.'], sahte: ['to run', 'was'],
        neden: 'Geçerken gördüğü bir an: {see} + köpek + {-ing}.', ipucu: ['“Koşarken”: araya {was} girer mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Tanıksın. Tuhaf bir olaya baştan sona şahit oldun. Gazeteci mikrofonu uzattı: neler gördün, neler duydun, ne kokusu aldın?',
        olcut: ['Baştan sona görülen en az iki iş: yalın fiil.', 'Ortasında yakalanan en az iki iş: {-ing}.', '{smell} ya da {find} + {-ing}.'], ornek: 'I was sitting in the tea garden. First I heard someone shouting. Then I saw a goat run out of the bank. I saw it stop, look at me and eat a five-lira note. I could smell something burning, too, but that was my toast. The police arrived and found the bank manager hiding under his desk. We all watched the goat walk slowly home. I’ve never seen an animal look so rich.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Gözlerini kapa ve bir dakika dinle, sonra pencereden bak. Şu anda neler duyuyorsun, neler görüyorsun? Son bir saatte neye şahit oldun?', kariyer: 'Çalıştığın yeri bir dakika dinle ve izle. Şu anda kimleri ne yaparken duyuyor ve görüyorsun? Bugün neye şahit oldun?',
        olcut: ['{I can hear / see} + kişi + {-ing} en az iki kez.', 'Bir bütün olay: {I saw ... } + yalın fiil.', 'Kişiler nesne biçiminde.'], ornek: 'I can hear the printer making its angry noise. I can see Deniz drawing something, and I think it’s the boss. I can smell somebody making coffee. An hour ago I saw a client walk into the glass door. Nobody laughed until he left. This morning I found Mina sleeping on her keyboard. Her document had four pages of the letter G.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir evin duvarındaki tabloda yüz yıldır asılı duran bir portresin. Neler gördün, neler duydun, kimi ne yaparken yakaladın?',
        olcut: ['Bir {I’ve seen ... } + yalın fiil.', 'Bir {caught} ya da {found} + {-ing}.', 'Bir {heard} cümlesi.'], ornek: 'I’ve hung on this wall for a hundred years. I’ve seen five children grow up. I’ve heard them practising the same piano song. Once I caught the uncle hiding the good biscuits behind me. I’ve watched them fall in love and move away. At night I can hear the mice dancing. Nobody has ever seen me smile, but I do.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda {I heard you crying}, filmlerde {Did you see him leave?}, haberlerde {A man was seen running away} geçer. İki örnek bul ya da hatırla. Bütün olay mı, bir an mı?',
        olcut: ['Gerçek örnekler yakaladım.', 'Bütün mü, bir an mı: söyledim.', 'Birini öbür biçime çevirip farkı yazdım.'], ornek: 'In a film a woman asks: Did you see him leave? It’s the whole action, because he’s gone. In the news I heard: Two men were seen running from the shop. That’s one moment. If I say “I saw him leaving”, maybe he forgot something and came back!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’ve never seen my father ___. He says he had something in his eye.', secenek: ['cry', ['to cry', 'Görme fiillerinde {to} yok: {seen my father cry}.'], ['cries', 'İkinci fiil çekilmez: {cry}.']], tr: 'Babamın ağladığını hiç görmedim. Gözüne bir şey kaçtığını söylüyor.', neden: '{see} + kişi + yalın fiil: bir kez bile olmadı.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'shake', fiil: 'the ground / shake', cumle: 'Did you feel ___ last night?', cevap: ['the ground shake', 'the ground shaking'], tani: { 'the ground shook': 'Geçmiş bilgisi {Did} içinde: {shake}.', 'the ground to shake': 'Hissetme fiilinde {to} yok: {the ground shake}.', 'the ground was shaking': 'Kısa yolu şey + {-ing}: {the ground shaking}.' }, tr: 'Dün gece yerin sallandığını hissettin mi?', neden: '{feel} de {see} ve {hear} gibi davranır.' },
      { id: 'h3', tur: 'sec', cumle: 'I could hear the rain ___ on the roof all night.', secenek: ['falling', ['fell', 'İkinci fiil çekilmez. Bütün gece sürdü: {falling}.'], ['to fall', 'Duyma fiillerinde {to} yok: {falling}.']], tr: 'Bütün gece çatıya düşen yağmuru duydum.', neden: 'Süren ses: {hear} + şey + {-ing}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'them / leave', cumle: 'They’re not here. I saw ___ half an hour ago.', cevap: ['them leave', 'them leaving'], tani: { 'they leave': 'Kişi nesne biçiminde: {them leave}.', 'them left': 'İkinci fiil yalın: {leave}.', 'them to leave': 'Görme fiillerinde {to} yok: {them leave}.' }, tr: 'Burada değiller. Yarım saat önce çıktıklarını gördüm.', neden: 'Çıktılar ve gittiler: {see} + {them} + yalın fiil.' },
      { id: 'h5', tur: 'sec', cumle: 'Look ___ that old man dancing! He’s better than all of us.', secenek: ['at', ['to', '“-e bakmak” İngilizcede {look at} olur.'], ['on', '{look} hareketli bir şeye yönelince {at} alır.']], tr: 'Şu dans eden yaşlı adama bak! Hepimizden iyi.', neden: '{look at} ve {listen to} edatını bu kalıpta da korur.' },
      { id: 'h6', tur: 'diz', tr: 'Adımı söylediklerini duydum.', parca: ['I', 'heard', 'them', 'say', 'my name.'], sahte: ['to say', 'they'], neden: '{hear} + {them} + yalın fiil. Kısa, bitmiş bir iş.' }
    ],

    uret: [
      function () {
        var o = al(GOR), g = T.dil.ing(o[2]), d = o[4] ? o[2] : g;
        return { tur: 'sec', cumle: 'I ' + o[0] + ' ' + o[1] + ' ___' + o[3] + '. ' + o[5],
          secenek: [d, ['to ' + o[2], 'Görme ve duyma fiillerinde {to} yok: {' + d + '}.'], [T.dil.v2(o[2]) === o[2] ? 'has ' + o[2] : T.dil.v2(o[2]), 'Zamanı {' + o[0] + '} taşıdı. İkinci fiil çekilmez: {' + d + '}.']],
          tr: o[6], neden: o[4] ? 'Olay bitti, bütününü gördün ya da duydun: yalın fiil.' : 'Olay sürüyordu, ortasını yakaladın: {-ing}.' };
      },
      function () {
        var o = R.sec(KISI), t = {}, c = o[0] + ' ' + o[2], oz = o[4] === 'notice' ? 'She' : 'I';
        t[o[1] + ' ' + o[2]] = 'Kişi nesne biçiminde: {' + c + '}.';
        t[o[1] + ' ' + T.dil.v2(o[2])] = '{didn’t ' + o[4] + '} arkasında kişi + yalın fiil: {' + c + '}.';
        t[o[0] + ' to ' + o[2]] = 'Bu fiillerde {to} yok: {' + c + '}.';
        t[o[0] + ' ' + T.dil.v2(o[2])] = 'Geçmiş bilgisi {didn’t} içinde: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: o[0] + ' / ' + o[2], tani: t, cumle: oz + ' didn’t ' + o[4] + ' ___' + o[3] + '.', cevap: [c, o[0] + ' ' + T.dil.ing(o[2])], tr: o[5], neden: '{' + o[4] + '} + kişi + yalın fiil, arada {to} yok.' };
      },
      function () {
        var o = R.sec(KOKU), g = T.dil.ing(o[1]);
        return { tur: 'sec', cumle: o[0] + '___' + o[2] + (/[!?]$/.test(o[2]) ? '' : '.'), secenek: [g, ['to ' + o[1], 'Bu kalıpta {to} yok: {' + g + '}.'], [T.dil.ekS(o[1]), 'İkinci fiil çekilmez. ' + o[3]]], tr: o[4], neden: 'İş o anda sürüyor: {-ing}.' };
      }
    ]
  });
})();
