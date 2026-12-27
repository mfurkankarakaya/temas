/* Ünite 142: öbek fiiller: up ve down (turn up, pick up, slow down, let down) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] up mı, down mı? */
  var G1 = {
    gunluk: [['You’re shouting. Please calm ___.', 'down', 'up', 'Öfke iner: {calm down}.', 'off', 'Sakinleşmek: {calm down}.', 'Bağırıyorsun. Lütfen sakin ol.'], ['The bus is coming. Pick ___ your bag!', 'up', 'down', '{put down} bırakmak. Yerden almak: {pick up}.', 'off', 'Yerden almak: {pick up}.', 'Otobüs geliyor. Çantanı al!'], ['We put ___ our tent in the dark.', 'up', 'off', '{put off} ertelemek. Kurmak: {put up}.', 'out', '{put out} söndürmek. Kurmak: {put up}.', 'Çadırımızı karanlıkta kurduk.'], ['Slow ___! The police are behind us.', 'down', 'out', '{down} hızın düşüşünü gösterir: {slow down}.', 'off', 'Hızı düşürmek: {slow down}.', 'Yavaşla! Arkamızda polis var.']],
    kariyer: [['I’ve written ___ all your questions.', 'down', 'away', 'Not etmek: {write down}. Bilgi kâğıda iner.', 'off', '{write off} silip atmak. Not etmek: {write down}.', 'Bütün sorularınızı not ettim.'], ['He turned ___ a great job in London.', 'down', 'on', '{turn on} açmak. Reddetmek: {turn down}.', 'over', '{turn over} öbür yüzünü çevirmek. Reddetmek: {turn down}.', 'Londra’da harika bir işi geri çevirdi.'], ['The machine’s too slow. Can we speed it ___?', 'up', 'off', 'Hız artar: {speed up}.', 'out', 'Hız artar: {speed up}.', 'Makine çok yavaş. Hızlandırabilir miyiz?'], ['Two factories closed ___ last year.', 'down', 'on', 'Temelli kapanmak: {close down}.', 'out', 'Temelli kapanmak: {close down}.', 'Geçen yıl iki fabrika kapandı.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] zamir ortada */
  var G2 = [['Your music’s too loud. ___!', 'turn / it / down', ['Turn it down'], 'turn down it', 'Zamir ortaya girer: {turn it down}.', 'Müziğin çok yüksek. Kıs!'], ['There’s a coin under the table. ___.', 'pick / it / up', ['Pick it up'], 'pick up it', 'Zamir ortaya girer: {pick it up}.', 'Masanın altında bozuk para var. Al.'], ['I trusted you, and you ___.', 'let / me / down', ['let me down'], 'let down me', 'Zamir ortaya girer: {let me down}.', 'Sana güvendim, beni yarı yolda bıraktın.'], ['These posters are old. Let’s ___.', 'take / them / down', ['take them down'], 'take down them', 'Zamir ortaya girer: {take them down}.', 'Bu afişler eski. İndirelim.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] fiili seç */
  var G3 = [['The team’s counting on you. Don’t ___ them down!', 'let', 'turn', '{turn down} teklifi reddetmek. Yarı yolda bırakmak: {let down}.', 'knock', '{knock down} yıkmak, çarpıp düşürmek. Mecazı: {let down}.', 'Takım sana güveniyor. Onları yarı yolda bırakma!'], ['We’re trying to ___ down on plastic.', 'cut', 'let', '{let down} yarı yolda bırakmak. Azaltmak: {cut down on}.', 'put', '{put down} bırakmak. Azaltmak: {cut down on}.', 'Plastiği azaltmaya çalışıyoruz.'], ['They want to ___ down the old wall.', 'knock', 'turn', '{turn down} kısmak ya da reddetmek. Yıkmak: {knock down}.', 'sit', '{sit down} oturmak. Yıkmak: {knock down}.', 'Eski duvarı yıkmak istiyorlar.'], ['Can you ___ me up from school at three?', 'pick', 'put', '{put up} asmak, kurmak. Arabayla almak: {pick up}.', 'turn', '{turn up} sesi açmak. Arabayla almak: {pick up}.', 'Beni üçte okuldan alır mısın?']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 142,
    slogan: 'Sesi aç, hızı düşür, beni üzme',
    kesif: {
      tur: 'tablo',
      giris: '{up} yukarı ve **çok**, {down} aşağı ve **az**. Üç düğme var: ses, hız, ruh hâli. Oynat, cümle nasıl değişiyor bak.',
      gruplar: [['Düğme', ['ses', 'hız', 'ruh hâli']], ['Yön', ['up', 'down']]],
      kur: function (s) {
        return [
          [{ parca: ['I love this song. ', ['Turn', 'p-ing'], ' it ', ['up', 'p-s'], '!'], tr: 'Bu şarkıya bayılıyorum. Sesini aç!' }, { parca: ['The baby’s asleep. ', ['Turn', 'p-ing'], ' it ', ['down', 'p-s'], '!'], tr: 'Bebek uyuyor. Sesini kıs!' }],
          [{ parca: ['We’re late. ', ['Speed', 'p-ing'], ' ', ['up', 'p-s'], ' a little.'], tr: 'Geç kaldık. Biraz hızlan.' }, { parca: ['There’s ice on the road. ', ['Slow', 'p-ing'], ' ', ['down', 'p-s'], '!'], tr: 'Yolda buz var. Yavaşla!' }],
          [{ parca: ['She was sad, but the letter ', ['cheered', 'p-ing'], ' her ', ['up', 'p-s'], '.'], tr: 'Üzgündü ama mektup onu neşelendirdi.' }, { parca: ['Take a deep breath and ', ['calm', 'p-ing'], ' ', ['down', 'p-s'], '.'], tr: 'Derin bir nefes al, sakinleş.' }]
        ][s[0]][s[1]];
      },
      sonuc: '{up}: artar, yükselir, kalkar ({turn up, speed up, stand up, pick up, put up}). {down}: azalır, iner, yıkılır ({turn down, slow down, calm down, sit down, knock down}). Mecaz: {let somebody down} hayal kırıklığına uğratmak, {turn down an offer} geri çevirmek.'
    },
    ogren: {
      sezdir: 'Asansör düğmeleri gibi: yukarı ok, aşağı ok. Ses, hız, ısı, fiyat hepsi bu iki okla oynar. Bina da öyle: {put up} dikmek, {knock down} yıkmak. İnsan bile: {cheer up} yükselir, {calm down} iner. Oku görünce fiilin yarısı çözülmüş demektir.',
      mantik: [
        'Ayırt eden soru: **Ok yukarı mı, aşağı mı?** Artan, dikilen, neşelenen {up}. Azalan, yıkılan, sakinleşen {down}. Mecazda da ok aynı kalır: {let somebody down} dediğinde birinin umudunu yere düşürürsün.',
        '{up}: {stand up, get up, pick something up} (yerden almak), {put up a shelf / a tent / a picture} (kurmak, asmak), {turn up the volume, speed up, grow up}. {down}: {sit down, lie down, put something down, take down a picture, turn down the heating, slow down, calm down}.',
        'Mecaz: {let somebody down} (yarı yolda bırakmak), {turn down an offer} (reddetmek), {write it down} (not etmek), {burn down} (yanıp kül olmak), {knock down} (yıkmak, çarpıp düşürmek), {cut down on sugar} (azaltmak), {close down} (kapanmak). Zamir ortada: {pick it up, let me down}.'
      ],
      kurulum: [
        ['Yukarı', 'pick it up, stand up', 'fiil + up'],
        ['Aşağı', 'put it down, lie down', 'fiil + down'],
        ['Çok, az', 'turn it up / down', 'ses, ısı, hız'],
        ['Hayal kırıklığı', 'Don’t let me down.', 'let + kişi + down'],
        ['Azaltmak', 'cut down on sugar', 'cut down on + isim']
      ],
      kullanim: [
        { ad: 'Ses ve ısı', ac: '{turn up / down}: düğmeyi çevir.', gunluk: [['Turn the heating up, I’m cold.', 'Kaloriferi aç, üşüyorum.']], kariyer: [['Could you turn your music down, please?', 'Müziğinin sesini kısar mısın lütfen?']] },
        { ad: 'Hız ve sakinlik', ac: '{speed up, slow down, calm down}.', gunluk: [['Slow down! I can’t walk that fast.', 'Yavaşla! O kadar hızlı yürüyemem.']], kariyer: [['Calm down. We’ve still got two days.', 'Sakin ol. Daha iki günümüz var.']] },
        { ad: 'Kaldır, bırak', ac: '{pick up, put down, put up}.', gunluk: [['Pick your socks up!', 'Çoraplarını yerden kaldır!']], kariyer: [['They’re putting up a new sign.', 'Yeni bir tabela asıyorlar.']] },
        { ad: 'Not almak ve geri çevirmek', ac: '{write down}, {turn down}.', gunluk: [['Write it down, or you’ll forget.', 'Yaz, yoksa unutursun.']], kariyer: [['She turned down the job.', 'İşi geri çevirdi.']] },
        { ad: 'Güven', ac: '{let somebody down}: sözünü tutmamak.', gunluk: [['I promise I won’t let you down.', 'Söz, seni yarı yolda bırakmam.']], kariyer: [['We don’t want to let our customers down.', 'Müşterilerimizi hayal kırıklığına uğratmak istemeyiz.']] }
      ],
      yazim: [
        ['pick up', 'Yerden almak, birini arabayla almak ve bir dili kendiliğinden kapmak: I picked up some Italian.'],
        ['turn down', 'İki yüzü var: turn down the radio (kısmak), turn down an offer (reddetmek).']
      ],
      tuzaklar: [
        { yanlis: 'Open the volume, please.', dogru: 'Turn the volume up, please.', neden: '“Sesi aç” {open} çağırır. Artırmak {turn up}, azaltmak {turn down}.' },
        { yanlis: 'Close the volume a little.', dogru: 'Turn the volume down a little.', neden: '“Sesi kıs” kapatmak değil, düşürmek: {turn down}.' },
        { yanlis: 'Don’t let down me!', dogru: 'Don’t let me down!', neden: 'Zamir ortaya girer: {let me down, pick it up, write it down}.' },
        { yanlis: 'I’m trying to cut down coffee.', dogru: 'I’m trying to cut down on coffee.', neden: 'Azalttığın şey söylenince {on} da gelir: {cut down on coffee}.' },
        { yanlis: 'Can you take me from the station at six?', dogru: 'Can you pick me up from the station at six?', neden: '“Beni istasyondan al” {take} çağırır. Gidip birini almak {pick somebody up}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Uçak bekleme salonu. Kaptan yürüyor, Mina’nın dizleri titriyor. Sam ne dedi?', dinle: 'Calm down! It’s the safest way to travel.',
        secenek: ['Sakin olmasını istedi.', ['Aşağıda beklemesini istedi.', '{down} burada yer değil. {calm down}: sakinleşmek.'], ['Daha yavaş yürümesini istedi.', 'Yavaşlamak {slow down}. {calm down} sinirler için.']],
        tr: 'Sakin ol! En güvenli yolculuk yolu bu.', neden: '{calm down}: heyecanın, öfkenin inmesi.', ipucu: ['Titreyen dizlere bak: ne inmeli?', 'Hız değil, ruh hâli.'] },
      { id: 'n2', tur: 'sec', durum: 'Düğün salonu. Nine elini kulağına götürdü, çalan şarkı onun gençliği.', cumle: 'I love this one! Turn it ___!',
        secenek: ['up', ['down', '{turn down} kısmak. Sevdiği şarkıyı daha yüksek istiyor: {turn up}.'], ['in', '{turn in} teslim etmek. Sesi açmak: {turn up}.']],
        tr: 'Buna bayılırım! Sesini aç!', neden: '{turn up}: sesi, ısıyı artırmak. Tersi {turn down}.', ipucu: ['Yukarı ok: daha çok.', 'Nine şarkıyı duymakta zorlanıyor.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'pick', fiil: 'pick / it / up', durum: 'Oyuncaklar yerde. Baba karanlıkta bir tekerleğe bastı ve havalandı.', cumle: 'Whose car is this? ___, please!', cevap: ['Pick it up'],
        tani: { 'pick up it': 'Zamir ortaya girer: {pick it up}.', 'pick it': '{pick it} seçmek ya da koparmak. Yerden almak: {pick it up}.', 'pick it down': 'Yerden yukarı: {pick it up}.', 'take it up': 'Verilen fiil {pick}: {pick it up}.' },
        tr: 'Bu kimin arabası? Yerden kaldır lütfen!', neden: '{pick up}: yerden kaldırmak. {it} ortada.', ipucu: ['Yerden yukarı gidecek.', '{pick} + {it} + ?'] },
      { id: 'n4', tur: 'diz', durum: 'Yol buz tutmuş. Dolmuşun ön camı buğulu, teyzeler dua ediyor.', tr: 'Lütfen biraz yavaşlar mısınız?', parca: ['Could you', 'slow', 'down', 'a bit, please?'], sahte: ['up', 'off'],
        neden: '{slow down}: hızı düşürmek. Tersi {speed up}.', ipucu: ['Hızın oku aşağı bakmalı.', '{a bit} en sonda, ricayı yumuşatıyor.'] },
      { id: 'n5', tur: 'sec', durum: 'Kerem yeni duvarın önünde, elinde matkap, ağzında üç vida.', cumle: 'I’m putting ___ some shelves. Do you like them?',
        secenek: ['up', ['down', '{put down} yere bırakmak. Duvara asmak, kurmak: {put up}.'], ['off', '{put off} ertelemek. Asmak: {put up}.']],
        tr: 'Birkaç raf takıyorum. Beğendin mi?', neden: '{put up}: raf, resim, çadır, bina: dikmek, asmak.', ipucu: ['Raf duvarda yükseliyor.', 'Tersi {take down}: indirmek.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'cut', fiil: 'cut / down / ?', durum: 'Doktor kan değerlerine baktı. Dede şeker kavanozunu arkasına sakladı.', cumle: 'You should ___ sugar.', cevap: ['cut down on'],
        tani: { 'cut down': 'Azaltılan şey varsa {on} da gelir: {cut down on sugar}.', 'cut down of': 'Üçlü takım: {cut down on}.', 'cut off': '{cut off} kesip atmak. Azaltmak: {cut down on}.', 'cut down to': 'Üçlü takım: {cut down on}.' },
        tr: 'Şekeri azaltmalısın.', neden: '{cut down on}: miktarı azaltmak. Ok aşağı bakıyor.', ipucu: ['Üç parçalı bir takım.', 'Azalttığın şeyin önüne küçük bir edat daha gelir.'] },
      { id: 'n7', tur: 'sec', durum: 'Voleybol finali. Takım arkadaşın son dakikada “gelemiyorum” dedi.', cumle: 'You promised! You’ve let us ___.',
        secenek: ['down', ['out', '{let out} dışarı salmak. Yarı yolda bırakmak: {let down}.'], ['in', '{let in} içeri almak. Yarı yolda bırakmak: {let down}.']],
        tr: 'Söz vermiştin! Bizi yarı yolda bıraktın.', neden: '{let somebody down}: güvenini boşa çıkarmak.', ipucu: ['Umutların oku hangi yöne döndü?', 'Kapıyla ilgisi yok, güvenle ilgili.'] },
      { id: 'n8', tur: 'diz', durum: 'Kumarhane sahibi milyonluk çek uzattı. Şarkıcı gözlüğünü taktı.', tr: 'Teklifi geri çevirdi.', parca: ['She', 'turned', 'down', 'the offer.'], sahte: ['up', 'off'],
        neden: '{turn down}: teklifi, daveti kibarca reddetmek.', ipucu: ['Teklif masadan iniyor.', 'Sesi kısarken kullandığın ikili.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'pick', fiil: 'pick / you / up', durum: 'Kerem’in uçağı akşam altıda iniyor. Elinde üç bavul, bir de keman.', diyalog: [['Kerem', 'How do I get home from the airport?'], ['Sen', 'Don’t worry, I’ll ___!']], cevap: ['pick you up'],
        tani: { 'pick up you': 'Zamir ortaya girer: {pick you up}.', 'take you': 'Verilen fiil {pick}: {pick you up}.', 'pick you': '{pick you} seni seçerim. Arabayla almak: {pick you up}.', 'pick you off': 'Arabayla almak: {pick up}.' },
        tr: 'Merak etme, seni ben alırım!', neden: '{pick somebody up}: gidip arabayla almak. Bırakmak {drop off}.', ipucu: ['Kişi ortada. Yerden çorap alırken de aynı ikili.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Aynı dükkânın iki eski müşterisi kapıda karşılaştı. Vitrin boş.', diyalog: [['Ali', 'They’ve closed the shop.'], ['Ece', 'They’ve closed the shop down.']],
        secenek: ['Ali bugün kapandığını, Ece dükkânın tamamen kapandığını söylüyor.', ['Ece bugün kapandığını, Ali dükkânın tamamen kapandığını söylüyor.', '{close down}: işin temelli bitmesi. Bunu söyleyen Ece.'], ['İkisi de dükkânın alt kata taşındığını söylüyor.', '{down} burada alt kat değil: temelli bitiş.']],
        tr: 'Ali: Dükkânı kapatmışlar. Ece: Dükkânı temelli kapatmışlar.', neden: '{close} bir kapının kapanması, {close down} bir hayalin.', ipucu: ['Hangisi yarın yine gelmeli?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'keep', fiil: 'keep / the noise / down', durum: 'Sam’in başı ağrıyor, bütün gece çalışmış. Alt kattan davul geliyor.', diyalog: [['Komşu', 'Do you like my new drums?'], ['Sam', 'They’re great. Could you ___?']], cevap: ['keep the noise down'],
        tani: { 'keep down the noise': 'Doğru! Genelde nesne ortada duyulur: {keep the noise down}.', 'turn the noise down': 'Verilen fiil {keep}: {keep the noise down}.', 'keep the noise up': '{up} daha çok gürültü demek! {keep the noise down}.', 'keep the noise low': 'Kalıp: {keep the noise down}.' },
        tr: 'Harika. Biraz sessiz olabilir misin?', neden: '{keep the noise down}: gürültüyü düşük tutmak.', ipucu: ['Gürültünün oku aşağıda kalsın istiyor. Nesne ortada.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora’nın müzik festivaline gidiyorsun. Ona anlat: seni kim alacak, çadırı kim kuracak, kim kimi yarı yolda bıraktı?', diyalog: [['Nora', 'Are you ready for the festival?'], ['Sen', '...']], 
        olcut: ['En az üç {up}: {pick up, put up, turn up, cheer up, stand up}.', 'En az iki {down}: {let down, calm down, lie down, slow down, turn down}.', 'Bir cümlede zamir ortada.'], ornek: 'Kerem’s picking me up at nine. He drives fast, so I’ll tell him to slow down. Mina was going to bring the tent, but she’s let me down. So we’ll have to put up my dad’s old one. It fell down twice last year! When the band starts, we’ll stand up on the car. If they turn the music down at midnight, I’ll cry. You’ll cheer me up, won’t you?' },
      { id: 'o5', tur: 'sec', durum: 'Haber bülteni. Eski bir otelin yerinde bir toz bulutu var.', diyalog: [['Ece', 'Where’s the old hotel?'], ['Ali', 'They knocked it ___ to build a car park.']],
        secenek: ['down', ['out', '{knock out} bayıltmak. Binayı yıkmak: {knock down}.'], ['off', '{knock off} aşağı düşürmek ya da işi bırakmak. Binayı yıkmak: {knock down}.']],
        tr: 'Otopark yapmak için yıktılar.', neden: '{knock down}: yıkmak. Tersi {put up}: dikmek.', ipucu: ['Bina yukarıdaydı, şimdi yerde.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'write', fiil: 'write / that / down', durum: 'Öğrenci yurdu. Telefonda anne, ajandada boş bir sayfa.', diyalog: [['Anne', 'It’s flat nine, on the third floor.'], ['Sen', 'Wait! Let me ___.']], cevap: ['write that down'],
        tani: { 'write down that': '{that} zamir gibi kısa: ortaya girer. {write that down}.', 'write that': 'Not etmek: {write that down}.', 'write that up': '{write up} düzgün metne çevirmek. Not etmek: {write down}.' },
        tr: 'Bekle! Not edeyim.', neden: '{write down}: kâğıda geçirmek, not etmek.', ipucu: ['Bilgi havadan kâğıda iniyor. {that} ortada.'] },
      { id: 'o7', tur: 'diz', durum: 'Paspas ıslak. Kovanın yanında uzun bacaklı bir gölge var: Ali.', tr: 'Ayağım takıldı ve yere düştüm.', parca: ['I tripped', 'and', 'fell', 'down.'], sahte: ['up', 'felt'],
        neden: '{fall down}: yere düşmek. {fell}, {fall} fiilinin geçmişi.', ipucu: ['Yerçekimi hangi yönde?', '{felt} başka bir fiilin geçmişi: {feel}.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir asansör bütün gün yukarı aşağı gidiyor ve insanların dertlerini dinliyor. Günlüğünü yaz.', 
        olcut: ['En az dört {up}: {go up, pick up, cheer up, speed up, grow up, put up ...}.', 'En az dört {down}: {go down, let down, calm down, break down, slow down ...}.', 'İki cümlede zamir ortada.'], ornek: 'I go up and I go down. That’s my life. At eight I picked up Mr Kaya on the ground floor. His boss had let him down, so I played a song to cheer him up. On the fourth floor a boy sat down on my floor. “I don’t want to grow up,” he said. At noon two people were shouting. “Calm down!” I wanted to say. I slowed down between two floors instead. After ten minutes they were laughing. At night somebody wrote down my number and called for help. I hadn’t broken down. I just needed a rest.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına evini nasıl düzenlediğini anlat: ne astın, ne indirdin, neyi kıstın, kim yardım etti?', kariyer: 'Ekibe bir mesaj yaz: yeni tabela, gürültü, geri çevrilen bir teklif, müşteriye verilen söz.', 
        olcut: ['{put up} ya da {take down}.', '{turn down, keep down} ya da {cut down on}.', '{let down, pick up, write down} arasından biri.'], ornek: 'Hi all, we’re putting up the new sign on Tuesday. Please take the old one down first, because the letters are falling off. The neighbours asked us to keep the noise down after six. We turned down the offer from the other company, because they never write anything down. We need to cut down on paper, too. And please don’t let the client down on Friday. I’ll pick up some cake.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Yukarı ok ile aşağı ok bir kumandanın üstünde yaşıyor. Birinin üstü silinmiş, öbürünün parmağı ağrıyor.', 
        olcut: ['{turn up} ve {turn down}.', '{let down} ya da {cheer up, calm down}.', '{pick up, put down, speed up, slow down} arasından iki tane.'], ornek: 'Up: He turned me up again. My paint’s gone! Down: The neighbours love me. She turned the TV down at eleven. Up: When they pick us up, they always look for me first. Down: And when they calm down, they look for me. Up: Cheer up, you’re important, too. Down: He put us down in the soup last night. Up: I know. My battery let me down after that. Down: Let’s slow down today. Up: Good idea. Nobody can find us behind the sofa.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Yolda {Slow down}, telefonda {Volume up}, vitrinde {Closing down sale} yazar. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek öbek fiiller yakaladım.', 'Okun yönünü söyledim: artış mı, azalış mı, mecaz mı?', 'Kendi tabelamı yazdım.'], ornek: 'Near my school a sign says: Slow down! Speed goes down. A shop window says: Closing down sale. It won’t open again. A game told me: Pick up the key. It was on the floor. My own sign for my bedroom door: Please keep the noise down. I’m growing up in here.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The fire was terrible. The old theatre burned ___.',  secenek: ['down', ['off', 'Bina kül olup yıkılır: {burn down}.'], ['in', 'Bina yanıp yıkılır: {burn down}.']],  tr: 'Yangın korkunçtu. Eski tiyatro yanıp kül oldu.', neden: '{burn down}: bina için, yanıp yok olmak.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'turn', fiil: 'turn / it / up', cumle: 'The heating’s too low. Can you ___?', cevap: ['turn it up'],  tani: { 'turn up it': 'Zamir ortaya girer: {turn it up}.', 'turn it on': 'Zaten açık, az yanıyor: {turn it up}.', 'turn it down': 'Daha da azalır! Artırmak: {turn it up}.' },  tr: 'Kalorifer az yanıyor. Biraz açar mısın?', neden: '{turn up}: artırmak. {turn on} çalıştırmak.' },
      { id: 'h3', tur: 'sec', cumle: 'When I grow ___, I want to be a pirate.',  secenek: ['up', ['down', '{grow} yukarı doğru olur: {grow up}.'], ['on', 'Büyümek: {grow up}.']],  tr: 'Büyüyünce korsan olmak istiyorum.', neden: '{grow up}: insan için büyümek, yetişkin olmak.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'lie', fiil: 'lie / down', cumle: 'I’ve got a headache. I’m going to ___ for an hour.', cevap: ['lie down'],  tani: { 'lay down': '{lay} geçmiş biçim ya da başka bir fiil. Uzanmak: {lie down}.', 'lie': 'Uzanmak: {lie down}. {lie} tek başına “yalan söylemek” de demek!', 'lie up': 'Uzanmak aşağı doğru: {lie down}.' },  tr: 'Başım ağrıyor. Bir saat uzanacağım.', neden: '{lie down}: uzanmak. Geçmişi {lay down}.' },
      { id: 'h5', tur: 'sec', cumle: 'Put the box ___ here, please. It’s heavy.',  secenek: ['down', ['off', '{put off} ertelemek. Yere bırakmak: {put down}.'], ['out', '{put out} söndürmek. Yere bırakmak: {put down}.']],  tr: 'Kutuyu buraya bırak lütfen. Ağır.', neden: '{put down}: elindekini bırakmak. Tersi {pick up}.' },
      { id: 'h6', tur: 'diz', tr: 'Kedi ağaçtan inemiyor.', parca: ['The cat', 'can’t get', 'down', 'from the tree.'], sahte: ['up', 'off of'],  neden: '{get down}: aşağı inmek. Çıkmak {get up}, ağaçta {climb up}.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Artan, kalkan, dikilen {up}; azalan, inen, yıkılan {down}. Mecazda da ok aynı.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Zamir ortada: {pick it up, turn it down, let me down, write it down}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{down} ailesi: {let down} hayal kırıklığı, {turn down} ret, {knock down} yıkım, {cut down on} azaltma.' };
      }
    ]
  });
})();
