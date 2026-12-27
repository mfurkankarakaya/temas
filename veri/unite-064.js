/* Ünite 64: Amaç bildirmek (to do, for something, for doing, so that) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, for mu, for ile isim, to ile fiil, devam, TR isim, TR fiil] */
  var NICIN = {
    gunluk: [
      ['We stopped', 'petrol', 'buy', 'petrol', 'Benzin için durduk.', 'Benzin almak için durduk.'], ['Kerem went out', 'some bread', 'get', 'some bread', 'Kerem ekmek için çıktı.', 'Kerem ekmek almak için çıktı.'], ['I called Ece', 'the address', 'ask for', 'the address', 'Ece’yi adres için aradım.', 'Adresi sormak için Ece’yi aradım.'], ['Let’s go to the park', 'a picnic', 'have', 'a picnic', 'Hadi piknik için parka gidelim.', 'Hadi piknik yapmak için parka gidelim.']
    ],
    kariyer: [
      ['Sam came here', 'an interview', 'have', 'an interview', 'Sam buraya bir görüşme için geldi.', 'Sam buraya görüşme yapmak için geldi.'], ['We’re meeting at two', 'a quick chat', 'have', 'a quick chat', 'İkide kısa bir sohbet için buluşuyoruz.', 'İkide kısaca sohbet etmek için buluşuyoruz.'], ['She flew to London', 'a new job', 'start', 'a new job', 'Yeni bir iş için Londra’ya uçtu.', 'Yeni bir işe başlamak için Londra’ya uçtu.'], ['I need a day', 'this report', 'finish', 'this report', 'Bu rapor için bana bir gün gerek.', 'Bu raporu bitirmem için bana bir gün gerek.']
    ]
  };
  /* [cümle başı, fiil, devam, TR]: to + yalın fiil */
  var MEK = {
    gunluk: [['I’m saving money ', 'buy', ' a guitar', 'Gitar almak için para biriktiriyorum.'], ['She opened the window ', 'let', ' the bee out', 'Arıyı çıkarmak için pencereyi açtı.'], ['We got up early ', 'see', ' the sunrise', 'Gün doğumunu görmek için erken kalktık.'], ['He’s standing on a chair ', 'reach', ' the jam', 'Reçele yetişmek için sandalyenin üstünde duruyor.']],
    kariyer: [['I’m writing ', 'thank', ' you for your help', 'Yardımınız için teşekkür etmek üzere yazıyorum.'], ['They hired Mina ', 'design', ' the posters', 'Mina’yı afişleri tasarlaması için işe aldılar.'], ['He left early ', 'catch', ' his flight', 'Uçağına yetişmek için erken çıktı.'], ['We need more light ', 'take', ' good photos', 'İyi fotoğraf çekmek için daha çok ışık gerek.']]
  };
  /* so that: [ana cümle, özne, kip, olumsuzu mu, devam, sapma1, neden, sapma2, neden, TR] */
  var DIYE = [
    ['Speak slowly', 'so that I can', 'understand you', 'for I can', '{for} bir cümle başlatmaz: {so that I can}.', 'so that can I', 'Bu bir soru değil, düz sıra gelir: {so that I can}.', 'Yavaş konuş ki seni anlayabileyim.'],
    ['I wrote it down', 'so that I wouldn’t', 'forget', 'for not', '“Unutmayayım diye” bir cümle ister: {so that I wouldn’t}.', 'so that not I', 'Olumsuzluğu yardımcı fiil taşır: {so that I wouldn’t}.', 'Unutmayayım diye yazdım.'],
    ['She hid the present', 'so that he wouldn’t', 'see it', 'to he wouldn’t', '{to} arkasında yalın fiil gelir. Başka bir özne varsa {so that}.', 'so that he don’t', '{he} yanında {don’t} gelmez, olay da geçmişte: {wouldn’t}.', 'Görmesin diye hediyeyi sakladı.'],
    ['We moved closer', 'so that we could', 'hear better', 'for we could', '{for} bir cümle başlatmaz: {so that we could}.', 'so that could we', 'Bu bir soru değil, düz sıra gelir: {so that we could}.', 'Daha iyi duyabilelim diye yaklaştık.']
  ];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 64,
    slogan: 'Neden gittin? Ekmek için!',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı kapıdan çıkıyorsun, sebebi değişiyor. Sebebi bir **isimle**, bir **fiille**, bir de **başka biriyle** söyle. Aradaki kelime nasıl değişiyor?',
      gruplar: [['Neden çıktın?', ['Süt', 'Hava', 'Bebek']], ['Sebebi nasıl söylüyorsun?', ['İsimle', 'Fiille', 'Başkası için']]],
      kur: function (s) {
        return [
          [{ parca: ['I went out ', ['for', 'p-be'], ' ', ['some milk', 'p-s'], '.'], tr: 'Süt için çıktım.' }, { parca: ['I went out ', ['to', 'p-be'], ' ', ['buy', 'p-ing'], ' some milk.'], tr: 'Süt almak için çıktım.' }, { parca: ['I went out ', ['so that', 'p-be'], ' the kids ', ['could have', 'p-ing'], ' some milk.'], tr: 'Çocuklar süt içebilsin diye çıktım.' }],
          [{ parca: ['I went out ', ['for', 'p-be'], ' ', ['some fresh air', 'p-s'], '.'], tr: 'Biraz temiz hava için çıktım.' }, { parca: ['I went out ', ['to', 'p-be'], ' ', ['get', 'p-ing'], ' some fresh air.'], tr: 'Biraz temiz hava almak için çıktım.' }, { parca: ['I went out ', ['so that', 'p-be'], ' the dog ', ['could get', 'p-ing'], ' some fresh air.'], tr: 'Köpek biraz hava alabilsin diye çıktım.' }],
          [{ parca: ['I went out ', ['for', 'p-be'], ' ', ['the baby’s medicine', 'p-s'], '.'], tr: 'Bebeğin ilacı için çıktım.' }, { parca: ['I went out ', ['to', 'p-be'], ' ', ['get', 'p-ing'], ' the baby’s medicine.'], tr: 'Bebeğin ilacını almak için çıktım.' }, { parca: ['I went out ', ['so that', 'p-be'], ' the baby ', ['wouldn’t wake up', 'p-ing'], '.'], tr: 'Bebek uyanmasın diye çıktım.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Türkçede “için” hepsine yetti. İngilizcede arkaya bakılır: isim geliyorsa {for}, kendi yapacağın iş geliyorsa {to} + yalın fiil, başka bir özneyle cümle geliyorsa {so that}.'
    },
    ogren: {
      sezdir: 'Gece yarısı mutfaktasın. Annen kapıda: “Ne yapıyorsun?” “Su **için** kalktım.” “Su **içmek için** kalktım.” “Kimse duym**asın diye** ışığı açmadım.” Üç cevap, üç İngilizce yol: {for some water, to drink some water, so that nobody would hear me}. Elindeki pasta dilimini hiçbiri açıklamıyor.',
      mantik: [
        '{to} + yalın fiil “-mek için”: {I came to help.} Araya {for} girmez; {for to help} de {for help you} de kurulmaz. {for} + isim: {I came for my book.} Bir **aletin ne işe yaradığını** söylerken {for} + {-ing} gelir: {This knife is for cutting bread.}',
        '{so that} + özne + {can, could, will, would}: “-sin diye, -ebilsin diye”. İşi başkası yapacaksa ya da olumsuzsa buna sarıl: {I whispered so that the baby wouldn’t wake up.} Konuşurken {that} düşebilir. Bir ismi de {to} ile açabilirsin: {something to eat, time to go, a friend to talk to}.'
      ],
      kurulum: [
        ['-mek için', 'I went to the shop to buy milk.', 'to + yalın fiil'],
        ['Bir şey için', 'I went to the shop for milk.', 'for + isim'],
        ['Ne işe yarar?', 'This brush is for cleaning shoes.', 'for + -ing (aletin işi)'],
        ['-sin diye', 'I’ll write it so that you don’t forget.', 'so that + özne + fiil'],
        ['Yapacak, yiyecek bir şey', 'Have you got anything to read?', 'isim + to + yalın fiil']
      ],
      kullanim: [
        { ad: 'to + fiil', ac: 'Kendi amacın. En sık yol.', gunluk: [['I turned off the TV to listen to the rain.', 'Yağmuru dinlemek için televizyonu kapattım.'], ['Ece’s gone to the station to meet Nora.', 'Ece, Nora’yı karşılamaya istasyona gitti.']], kariyer: [['I’m calling to ask about the job.', 'İş hakkında bilgi almak için arıyorum.']] },
        { ad: 'for + isim', ac: 'Amacın bir fiil değil de isimse {to} değil {for} gelir.', gunluk: [['Let’s stop for a coffee.', 'Bir kahve için duralım.']], kariyer: [['He’s in Izmir for a meeting.', 'Bir toplantı için İzmir’de.']] },
        { ad: 'for + -ing', ac: 'Aletin, odanın, düğmenin işi.', gunluk: [['What’s this for? It’s for opening bottles.', 'Bu ne işe yarar? Şişe açmaya.']], kariyer: [['This room is only for recording.', 'Bu oda yalnızca kayıt için.']] },
        { ad: 'so that', ac: 'Başka bir özne ya da “-mesin diye”.', gunluk: [['Leave a light on so that I can see the stairs.', 'Merdiveni görebileyim diye bir ışık bırak.'], ['We spoke quietly so the baby wouldn’t wake up.', 'Bebek uyanmasın diye sessizce konuştuk.']], kariyer: [['I’ll send you the file so that you can check it.', 'Kontrol edebilesin diye dosyayı göndereceğim.']] },
        { ad: 'isim + to', ac: 'Ne işe yarayacağını ismin arkasında söyle.', gunluk: [['I need something to drink.', 'İçecek bir şeye ihtiyacım var.']], kariyer: [['We’ve got a lot of work to do.', 'Yapacak çok işimiz var.']] }
      ],
      yazim: [
        ['What for?', '“Niye ki?” Tek başına da soru olur: “I need a rope.” “What for?”'],
        ['so that / so', 'Amaçta that düşebilir. Sonuç bildiren so önünde virgül olur: It rained, so we left.']
      ],
      tuzaklar: [
        { yanlis: 'I went to the shop for buy milk.', dogru: 'I went to the shop to buy milk.', neden: '“Almak **için**” derken {for} akla gelir. Amaç bir fiilse yalnızca {to}.' },
        { yanlis: 'I’m learning English for to travel.', dogru: 'I’m learning English to travel.', neden: 'İki kelime birden gerekmez. {to travel} zaten “-mek için” demek.' },
        { yanlis: 'I closed the door to the dog doesn’t go out.', dogru: 'I closed the door so that the dog wouldn’t go out.', neden: 'Çıkacak olan köpek, yani başka bir özne. “-masın diye”: {so that}.' },
        { yanlis: 'This is a machine to making coffee.', dogru: 'This is a machine for making coffee.', neden: 'Aletin işini söylüyorsun: {for} + {-ing}. {to} seçersen fiil yalın kalır: {to make}.' },
        { yanlis: 'I need a chair for sit.', dogru: 'I need a chair to sit on.', neden: 'İsmin arkasında {to} + yalın fiil gelir. Sandalyenin **üstüne** oturulur, {on} da düşmez.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’ve come to say goodbye.', durum: 'Nora elinde bavulla kapında. Neden gelmiş?', secenekTr: true,
        secenek: ['Vedalaşmak için.', ['Hoş geldin demek için.', '{goodbye} giderken söylenir. Bavul da öyle diyor.'], ['Vedalaşmadan gitmek için.', 'O anlam {without saying} ister. {to say}: söylemek için.']],
        tr: 'Vedalaşmaya geldim.', neden: '{come} + {to} + yalın fiil: geliş nedeni.', ipucu: ['{to} arkasında hangi fiili duydun?', '{goodbye} ne zaman söylenir?'] },
      { id: 'n2', tur: 'sec', durum: 'Kerem gece on ikide bakkaldan dönüyor, torbasında tek bir çikolata var.', cumle: 'I went out ___ some chocolate. It was an emergency!',
        secenek: ['to get', ['for get', 'Amaç bir fiilse {for} gelmez: {to get}.'], ['for to get', 'İki kelime birden olmaz. {to get} yeter.']],
        tr: 'Çikolata almaya çıktım. Acil bir durumdu!', neden: '“-mek için”: {to} + yalın fiil. {for} bir isim beklerdi.', ipucu: ['Boşluğun arkasında isim var ama amaç bir iş: almak.', '“Almak için” kaç kelime?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'can / see', durum: 'Kısa boylu kardeşin konserde yalnızca sırtlar görüyor. Omzuna alıyorsun.', cumle: 'At last night’s concert I picked her up so that she ___ the band.', cevap: ['could see'],
        tani: { 'can see': 'Kaldırma geçmişte, {can} de bir adım geri gider: {could see}.', 'to see': '{so that} bir cümle ister: özne + {could see}.', saw: 'Görebilsin diye kaldırdın: {could see}.', sees: 'Geçmişte ve “-ebilsin diye”: {could see}.' },
        tr: 'Dün geceki konserde grubu görebilsin diye onu omzuma aldım.', neden: '“-ebilsin diye”: {so that} + özne + {could} + yalın fiil.', ipucu: ['“Görebilsin”: hangi yardımcı fiil?', 'Olay geçmişte: {can} bir adım geri gider.'] },
      { id: 'n4', tur: 'diz', durum: 'Sınıfın camı açık, Mina hırkasına sarılmış.', tr: 'Pencereyi kapatmak için kalktım.', parca: ['I', 'got up', 'to', 'close', 'the window.'], sahte: ['for', 'closing'],
        neden: 'Kendi amacın bir fiil: {to} + yalın fiil.', ipucu: ['“Kapatmak için”: arkada fiil var.', '{to} yanında fiil yalın.'] },
      { id: 'n5', tur: 'sec', durum: 'Mutfak çekmecesinden tuhaf bir alet çıktı. Büyükannen açıklıyor.', cumle: 'It’s ___ the stones out of cherries.',
        secenek: ['for taking', ['for take', 'Edattan sonra {-ing}: {for taking}.'], ['to taking', '{to} seçersen fiil yalın olurdu. Aletin işi: {for taking}.']],
        tr: 'Kirazların çekirdeğini çıkarmaya yarar.', neden: 'Bir aletin ne işe yaradığını {for} + {-ing} söyler.', ipucu: ['Birinin amacı değil, aletin görevi anlatılıyor.', '{for} bir edat: arkasında ne gelir?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'read', fiil: 'something / read', durum: 'Beş saatlik otobüs yolculuğu. Telefonunun şarjı bitti, kitabın evde.', cumle: 'Have you got ___? I’m so bored!', cevap: ['something to read', 'anything to read'],
        tani: { 'something for read': 'İsmi açarken {to} + yalın fiil: {something to read}.', 'something read': 'Araya {to} girer: {something to read}.', 'something reading': '“Okuyacak bir şey”: {something to read}.', 'something for reading': 'Bu bir aletin işini anlatır. “Okuyacak bir şey” için {to read}.' },
        tr: 'Okuyacak bir şeyin var mı? Çok sıkıldım!', neden: '“Okuyacak” kelimesi İngilizcede ismin arkasına geçer: {to read}.', ipucu: ['“Okuyacak bir şey”: İngilizcede önce “bir şey”.', '{something} + {to} + yalın fiil.'] },
      { id: 'n7', tur: 'sec', durum: 'Sürpriz parti. Herkes mutfakta, ışıklar kapalı, nefesler tutulmuş.', cumle: 'We’re hiding ___ Ece doesn’t see us.',
        secenek: ['so that', ['to', '{to} arkasında yalın fiil gelir. Burada yeni bir özne var: {so that Ece ...}'], ['for', '{for} bir isim ister, cümle başlatmaz: {so that}.']],
        tr: 'Ece bizi görmesin diye saklanıyoruz.', neden: '“Ece görmesin diye” derken görecek olan başka biri. Özne değişince {to} yetmez, {so that} gerekir.', ipucu: ['Görmeyecek olan kim: siz mi, Ece mi?', 'Boşluktan sonra bütün bir cümle geliyor.'] },
      { id: 'n8', tur: 'diz', durum: 'Yolculuk uzadı, çocuklar arkada homurdanıyor.', tr: 'Bir sandviç için duralım.', parca: ['Let’s', 'stop', 'for', 'a sandwich.'], sahte: ['to', 'eating'],
        neden: 'Amaç bir isim: {for} + isim. Fiil olsaydı {to eat} gelirdi.', ipucu: ['Son parça bir isim mi, bir fiil mi?', 'İsmin önüne hangisi: {for} mu, {to} mu?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'ask', fiil: '? / ask', durum: 'Komşun kapını çaldı, elinde boş bir şeker kâsesi tutuyor.', diyalog: [['Komşun', 'Hi! I’ve come ___ a favour.'], ['Sen', 'Let me guess. Sugar?']], cevap: ['to ask', 'to ask for', 'to ask you'],
        tani: { 'for ask': 'Amaç bir fiilse {for} gelmez: {to ask}.', 'for asking': '{for} + {-ing} bir aletin işini anlatır. Kişinin amacı {to ask}.', 'for to ask': 'İki kelime birden olmaz: {to ask}.', ask: 'Araya {to} girer: {to ask}.' },
        tr: 'Merhaba! Bir ricada bulunmaya geldim.', neden: 'Kapıya gelişin nedeni bir iş: {to} + yalın fiil.', ipucu: ['“Rica etmek için”: tek bir kısa kelime + yalın fiil.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kardeş ışığı neden kapattıklarını anlatıyor.', diyalog: [['Mina', 'I turned off the light to sleep.'], ['Ali', 'I turned off the light so that he could sleep.']],
        secenek: ['Mina kendisi uyumak istemiş, Ali başkası uyusun istemiş.', ['Ali kendisi uyumak istemiş, Mina başkası uyusun istemiş.', '{to sleep} özneyi değiştirmez: uyuyacak olan Mina. {he} ise Ali’nin cümlesinde.'], ['İkisi de kendi uykusu için kapatmış.', 'Ali’nin cümlesinde yeni bir özne var: {so that he}.']],
        tr: 'Mina: Uyumak için ışığı kapattım. Ali: O uyuyabilsin diye ışığı kapattım.', neden: '{to} aynı kişinin işini, {so that} çoğu kez başka birinin işini gösterir.', ipucu: ['İki cümlede de uyuyacak kişiyi bul.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'wake', fiil: 'so that / he / not / wake up', durum: 'Bebek nihayet uyudu. Parmak ucunda yürüyordun, Kerem kapıda güldü.', diyalog: [['Kerem', 'Why were you walking like a thief?'], ['Sen', 'I took off my shoes ___!']], cevap: ['so that he wouldn’t wake up', 'so he wouldn’t wake up', 'so that he didn’t wake up', 'so he didn’t wake up', 'so that he won’t wake up', 'so he won’t wake up', 'so that he doesn’t wake up', 'so he doesn’t wake up'],
        tani: { 'for he would not wake up': '{for} cümle başlatmaz: {so that he wouldn’t wake up}.', 'to not wake up': 'Uyanmayacak olan bebek, yeni bir özne: {so that he}.' },
        tr: 'Uyanmasın diye ayakkabılarımı çıkardım!', neden: '“-masın diye”: {so that} + özne + {wouldn’t}. {that} düşebilir. Bebek hâlâ uyuyorsa {won’t} da olur.', ipucu: ['Uyanmayacak olan bebek: yeni özne, yeni cümle.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sırt çantanı karıştırıyor ve her çıkardığı şeyi soruyor. Hepsini açıkla: ne işe yarar, neden yanındadır?', diyalog: [['Nora', 'A spoon? A rope? Three onions? And what’s this for?'], ['Sen', '...']],
        olcut: ['Bir {for} + {-ing}: aletin işi.', 'Bir {to} + yalın fiil: senin amacın.', 'Bir {so that} cümlesi.'], ornek: 'The spoon is for eating yoghurt on the bus. I always carry a rope to help people. The onions are for my grandmother. This little box is for keeping my earrings in. I wrote my name on everything so that nobody can take it. And that’s an apple, so I’ve got something to eat. Please put it all back!' },
      { id: 'o5', tur: 'sec', durum: 'Otel resepsiyonu, gece geç saat.', diyalog: [['Görevli', 'Can I help you?'], ['Sam', 'Yes, I’m looking for a quiet place ___.']],
        secenek: ['to work', ['for work in', '{for work} “iş için” olur, sondaki {in} boşta kalır: {a place to work}.'], ['to working', '{to} burada fiilin işareti, yalın fiil ister: {to work}.']],
        tr: 'Evet, çalışacak sessiz bir yer arıyorum.', neden: 'İsmi {to} + yalın fiil açıyor: “çalışacak bir yer”.', ipucu: ['“Çalışacak yer”: ismin arkasına ne gelir?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'catch', fiil: '? / catch', durum: 'Sabah altı. Deniz ayakkabısının tekini arıyor.', diyalog: [['Ece', 'Why are you running around?'], ['Deniz', 'I have to leave now ___ the first bus!']], cevap: ['to catch', 'so that I can catch', 'so I can catch'],
        tani: { 'for catch': 'Amaç bir fiilse {for} gelmez: {to catch}.', 'for catching': 'Kişinin amacı {to} ile söylenir: {to catch}.', 'for to catch': 'İki kelime birden olmaz: {to catch}.', 'to catching': '{to} yanında yalın fiil: {to catch}.' },
        tr: 'İlk otobüse yetişmek için şimdi çıkmam lazım!', neden: 'Kendi amacın bir fiil: {to} + yalın fiil. En kısa yol bu.', ipucu: ['“Yetişmek için”: {for} mu, {to} mu?'] },
      { id: 'o7', tur: 'diz', durum: 'Kampta ilk gece. Çadırın önünde çantanı boşaltıyorsun.', tr: 'Oturacak bir şeye ihtiyacımız var.', parca: ['We', 'need', 'something', 'to sit', 'on.'], sahte: ['for', 'sitting'],
        neden: '{sit on something} → {something to sit on}. Edat sonda kalır.', ipucu: ['Bir şeyin üstüne oturulur. O “üst” nereye gider?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir çantayla bir yıllığına ıssız bir adaya gidiyorsun. Yalnızca altı şey alabilirsin. Neleri, neden alıyorsun?',
        olcut: ['En az üç {to} + yalın fiil.', 'Bir {for} + {-ing} ve bir {for} + isim.', 'Bir {so that} cümlesi.'], ornek: 'I’m taking a knife for cutting fruit. I’m taking a big pot to cook fish in. I need a mirror so that ships can see me. I’m also taking a violin. I can’t play it, but I’ll have time to learn. A blanket is for cold nights. I want one very long book to read again and again. And I’m bringing a photo of my family so that I don’t forget to come home.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Neden İngilizce öğreniyorsun? Nedenlerini, bunun için neler yaptığını ve hangi küçük önlemleri aldığını yaz.', kariyer: 'İşin için neden İngilizce öğreniyorsun? Nedenlerini, bunun için neler yaptığını ve hangi küçük önlemleri aldığını yaz.',
        olcut: ['{to}, {for} ve {so that} üçü de var.', '{for} arkasında yalın fiil bırakmadım.', 'Bir isim + {to} kalıbı kullandım.'], ornek: 'I’m learning English to talk to clients in other countries. I need it for my job, but also for my holidays! I listen to podcasts on the bus to get used to different voices. I write five new words on my hand so that I can’t lose them. Every Friday I find somebody to talk to. Last week it was a very patient cat.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir mucit, kimsenin ihtiyacı olmayan bir makine yaptı. Reklamını yaz: ne işe yarar, kim neden almalı, ne olmasın diye var?',
        olcut: ['Bir {for} + {-ing}: makinenin işi.', 'Bir {to} + yalın fiil.', 'Bir {so that} + {won’t / can’t / don’t}.'], ornek: 'Meet the Sock Finder! It’s a machine for finding lost socks. You press the red button to wake it up. It sings all night so that you don’t forget it’s there. Buy it to make your neighbours jealous. We’ve added wheels so that it can follow you to work. It’s the perfect present for somebody you don’t like very much.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Paketlerde {for cleaning glass}, tabelalarda {Press to open}, uygulamalarda {Sign up to continue} yazar. Üç örnek bul ya da hatırla. {to} mu, {for} mu, neden?',
        olcut: ['Gerçek örnekler yakaladım.', '{to} mu {for} mu: nedenini söyledim.', 'Kendi eşyama bir etiket yazdım.'], ornek: 'On a train door I read: Press to open. After “to” there’s a verb. On a bottle it says: For cleaning windows. That’s the job of the bottle, so it’s “for” and “-ing”. My label for my alarm clock: Hit to sleep five more minutes.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'We haven’t got any chairs ___ on. Is the floor OK?', secenek: ['to sit', ['for sit', 'İsmi {to} + yalın fiil açar: {chairs to sit on}.'], ['sitting', '“Oturacak sandalye”: {chairs to sit on}.']], tr: 'Oturacak sandalyemiz yok. Yer olur mu?', neden: 'İsim + {to} + yalın fiil + edat: {chairs to sit on}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'borrow', fiil: '? / borrow', cumle: 'My brother only calls me ___ money.', cevap: ['to borrow'], tani: { 'for borrow': 'Amaç bir fiilse {for} gelmez: {to borrow}.', 'for borrowing': 'Kişinin amacı {to} + yalın fiil: {to borrow}.', 'for to borrow': 'İki kelime birden olmaz: {to borrow}.', borrow: 'Araya {to} girer: {to borrow}.' }, tr: 'Kardeşim beni yalnızca borç para istemek için arar.', neden: '“-mek için”: {to} + yalın fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'I put your lunch in the bag ___ you wouldn’t forget it.', secenek: ['so that', ['for', '{for} cümle başlatmaz: {so that you wouldn’t}.'], ['to', '{to} yalın fiil bekler. Arkada yeni bir özne var: {so that}.']], tr: 'Unutmayasın diye yemeğini çantana koydum.', neden: 'Yeni özne + {wouldn’t}: “-meyesin diye” için {so that}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'keep', fiil: '? / keep', cumle: 'That little drawer is ___ keys in. Please don’t put cheese there.', cevap: ['for keeping', 'to keep'], tani: { 'for keep': 'Edattan sonra {-ing}: {for keeping}.', 'to keeping': '{to} yanında yalın fiil, {for} yanında {-ing}: {for keeping}.', keeping: '{for} eksik kalmış: {for keeping}.' }, tr: 'O küçük çekmece anahtar koymak için. Lütfen oraya peynir koyma.', neden: 'Çekmecenin işi: {for} + {-ing}.' },
      { id: 'h5', tur: 'sec', cumle: 'She’s in hospital ___ an operation, but she’s fine.', secenek: ['for', ['to', '{to} arkasında fiil gelir. {an operation} bir isim: {for}.'], ['so that', '{so that} bütün bir cümle ister. Burada yalnızca isim var: {for}.']], tr: 'Ameliyat için hastanede ama iyi.', neden: 'Amaç bir isim: {for} + isim.' },
      { id: 'h6', tur: 'diz', tr: 'Uçağı kaçırmayalım diye koştuk.', parca: ['We ran', 'so that', 'we', 'wouldn’t', 'miss', 'the plane.'], sahte: ['for', 'missing'], neden: 'Geçmişte alınan önlem: {so that} + özne + {wouldn’t}.' }
    ],

    uret: [
      function () {
        var o = al(NICIN), isim = R.sec([0, 1]), son = isim ? o[1] : o[2] + ' ' + o[3];
        return { tur: 'sec', cumle: o[0] + ' ___ ' + son + '.',
          secenek: [isim ? 'for' : 'to', isim ? ['to', '{to} arkasında bir fiil bekler. Burada isim var: {for ' + o[1] + '}.'] : ['for', '{for} bir isim bekler. Burada fiil var: {to ' + o[2] + '}.'], ['so that', '{so that} yeni bir cümle başlatır, özne ister. Burada {' + (isim ? 'for' : 'to') + '} yeter.']],
          tr: o[isim ? 4 : 5], neden: isim ? 'Amaç bir isim: {for}.' : 'Amaç bir fiil: {to} + yalın fiil.' };
      },
      function () {
        var o = al(MEK), t = {}, c = 'to ' + o[1];
        t['for ' + o[1]] = 'Amaç bir fiilse {for} gelmez: {' + c + '}.';
        t['for to ' + o[1]] = 'İki kelime birden olmaz: {' + c + '}.';
        t['for ' + T.dil.ing(o[1])] = '{for} + {-ing} bir aletin işini anlatır. Kişinin amacı: {' + c + '}.';
        t[o[1]] = 'Araya {to} girer: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: '? / ' + o[1], tani: t, cumle: o[0] + '___' + o[2] + '.', cevap: [c], tr: o[3], neden: '“-mek için”: {to} + yalın fiil.' };
      },
      function () {
        var o = R.sec(DIYE);
        return { tur: 'sec', cumle: o[0] + ' ___ ' + o[2] + '.', secenek: [o[1], [o[3], o[4]], [o[5], o[6]]], tr: o[7], neden: '“-sin diye, -ebilsin diye”: {so that} + özne + yardımcı fiil.' };
      }
    ]
  });
})();
