/* Ünite 55: Fiil + (kişi) + to (I want you to do, make / let somebody do) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [durum cümlesi, isteyenin başı, fiil want..., kişi, yapılacak iş, devam, TR] */
  var ISTE = {
    gunluk: [
      ['The music is too loud.', 'We', 'want', 'him', 'turn', 'it down', 'Müzik çok yüksek. Kısmasını istiyoruz.'], ['I’ve made a cake.', 'I', 'want', 'you', 'try', 'it', 'Pasta yaptım. Tatmanı istiyorum.'], ['Mum is on the phone.', 'She', 'wants', 'us', 'come', 'home', 'Annem telefonda. Eve gelmemizi istiyor.'], ['It’s a secret.', 'I', 'don’t want', 'them', 'know', 'about it', 'Bu bir sır. Bilmelerini istemiyorum.']
    ],
    kariyer: [
      ['The report is ready.', 'I', 'want', 'you', 'check', 'it', 'Rapor hazır. Kontrol etmeni istiyorum.'], ['The boss called.', 'She', 'wants', 'me', 'stay', 'late', 'Patron aradı. Geç saate kadar kalmamı istiyor.'], ['It’s a new project.', 'They', 'want', 'Deniz', 'lead', 'it', 'Yeni bir proje var. Deniz’in yönetmesini istiyorlar.'], ['This price is wrong.', 'We', 'don’t want', 'clients', 'see', 'it', 'Bu fiyat doğru değil. Müşterilerin görmesini istemiyoruz.']
    ]
  };
  /* [cümle başı, make/let biçimi, kişi, fiil, devam, TR] */
  var YALIN = {
    gunluk: [['Onions always ', 'make', 'me', 'cry', '', 'Soğan beni hep ağlatır.'], ['My parents never ', 'let', 'us', 'eat', ' in bed', 'Annemle babam yatakta yemek yememize hiç izin vermez.'], ['That film ', 'made', 'everyone', 'laugh', '', 'O film herkesi güldürdü.'], ['Please ', 'let', 'me', 'help', ' you', 'Lütfen sana yardım etmeme izin ver.']],
    kariyer: [['My boss ', 'let', 'me', 'leave', ' early yesterday', 'Patronum dün erken çıkmama izin verdi.'], ['They ', 'made', 'us', 'wait', ' for two hours', 'Bizi iki saat beklettiler.'], ['Don’t ', 'let', 'the client', 'see', ' this', 'Müşterinin bunu görmesine izin verme.'], ['This job ', 'makes', 'you', 'think', '', 'Bu iş insanı düşündürüyor.']]
  };
  /* [cümle başı, ilk fiil, kişi, ikinci fiil, devam, TR] */
  var OBUR = {
    gunluk: [['The doctor ', 'advised', 'me', 'rest', ' for a week', 'Doktor bana bir hafta dinlenmemi önerdi.'], ['Ece ', 'reminded', 'us', 'bring', ' sun cream', 'Ece bize güneş kremi getirmemizi hatırlattı.'], ['Nora ', 'invited', 'Kerem', 'stay', ' for dinner', 'Nora Kerem’i akşam yemeğine kalmaya davet etti.']],
    kariyer: [['The guide ', 'warned', 'us', 'not touch', ' the snakes', 'Rehber yılanlara dokunmamamız için bizi uyardı.'], ['My teacher ', 'encouraged', 'me', 'write', ' songs', 'Öğretmenim beni şarkı yazmaya yüreklendirdi.'], ['This app ', 'allows', 'you', 'draw', ' on photos', 'Bu uygulama fotoğrafların üstüne çizim yapmana izin verir.']]
  };
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 55,
    slogan: 'Yapmak istiyorum, yapmanı istiyorum',
    kesif: {
      tur: 'tablo',
      giris: 'İstek aynı kişiden geliyor ama işi kimin yapacağı değişiyor. Türkçede ekin içine saklanan kişi, İngilizcede nereye oturuyor?',
      gruplar: [['İsteyen', ['Ben', 'Mina']], ['İşi yapacak olan', ['Kendisi', 'Sen', 'Onlar']]],
      kur: function (s) {
        return [
          [{ parca: ['I want ', ['to stay', 'p-ing'], '.'], tr: 'Kalmak istiyorum.' }, { parca: ['I want ', ['you', 'p-be'], ' ', ['to stay', 'p-ing'], '.'], tr: 'Kalmanı istiyorum.' }, { parca: ['I want ', ['them', 'p-be'], ' ', ['to stay', 'p-ing'], '.'], tr: 'Kalmalarını istiyorum.' }],
          [{ parca: ['Mina wants ', ['to stay', 'p-ing'], '.'], tr: 'Mina kalmak istiyor.' }, { parca: ['Mina wants ', ['you', 'p-be'], ' ', ['to stay', 'p-ing'], '.'], tr: 'Mina kalmanı istiyor.' }, { parca: ['Mina wants ', ['them', 'p-be'], ' ', ['to stay', 'p-ing'], '.'], tr: 'Mina kalmalarını istiyor.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Türkçe kişiyi ekin içine saklıyor: kal-ma-**n**-ı. İngilizce çıkarıp araya koyuyor: {want} + **kişi** + {to stay}. {to stay} hiç değişmedi. Kişi {he} değil {him}, {they} değil {them} oldu.'
    },
    ogren: {
      sezdir: 'Yaş günün. Herkes susmuş, sana bakıyor: “Dilek tutmanı istiyoruz!” İçinden {We want that you ...} geçiyor. İngilizce orada {that} istemez. Seni kolundan tutup ortaya koyar: {We want you to make a wish!}',
      mantik: [
        '{want, ask, tell, expect, help, would like} + **kişi** + {to} + yalın fiil. Aynı düzende gelenler: {remind, warn, invite, encourage, allow, advise, persuade, teach, force}. Kişi nesne biçimindedir: {me, him, her, us, them}. Olumsuzu {not to}: {She told us not to run.}',
        'İki fiil kuralı bozar: {make} (zorlamak, bir şeye yol açmak) ve {let} (izin vermek) yanında {to} **yoktur**: {It made me cry. Let him go.} {help} ikisine de uyar: {Help me (to) carry it.} Edilgende {make} {to} alır: {I was made to wait.}'
      ],
      kurulum: [
        ['Yapmanı istiyorum', 'I want you to listen.', 'want + kişi + to + yalın fiil'],
        ['Yapmamanı söyledi', 'He told me not to wait.', 'kişi + not to + yalın fiil'],
        ['Yaptırmak, zorlamak', 'The film made us cry.', 'make + kişi + yalın fiil'],
        ['İzin vermek', 'Let me see. / They let us in.', 'let + kişi + yalın fiil'],
        ['Yardım etmek', 'Can you help me (to) move this?', 'help + kişi + (to) + yalın fiil']
      ],
      kullanim: [
        { ad: 'want, would like, expect', ac: '“-manı istiyorum, -meni bekliyorum”.', gunluk: [['Do you want me to open the window?', 'Pencereyi açmamı ister misin?'], ['I’d like you to meet my parents.', 'Annemle babamla tanışmanı isterim.']], kariyer: [['They expect us to answer in one day.', 'Bir günde cevap vermemizi bekliyorlar.']] },
        { ad: 'tell, ask, remind, warn', ac: 'Bir söz birini harekete geçiriyor.', gunluk: [['Remind me to call Grandma.', 'Büyükannemi aramamı hatırlat.'], ['She warned us not to swim there.', 'Orada yüzmememiz için bizi uyardı.']], kariyer: [['The client asked us to change the date.', 'Müşteri tarihi değiştirmemizi istedi.']] },
        { ad: 'make', ac: 'Zorlamak ya da bir duyguya yol açmak. {to} yok.', gunluk: [['Your jokes always make me laugh.', 'Şakaların beni hep güldürür.']], kariyer: [['The boss made him write it again.', 'Patron ona onu baştan yazdırdı.']] },
        { ad: 'let ve allow', ac: 'İkisi de izin: {let} + yalın fiil, {allow} + kişi + {to}.', gunluk: [['Let the soup cool for a minute.', 'Bırak çorba bir dakika soğusun.'], ['They don’t allow us to have pets.', 'Evcil hayvan beslememize izin vermiyorlar.']], kariyer: [['Will they let you work from home?', 'Evden çalışmana izin verecekler mi?']] },
        { ad: 'help', ac: '{help me find} da {help me to find} da doğru; konuşmada {to} çoğunlukla düşer.', gunluk: [['Kerem helped me find my cat.', 'Kerem kedimi bulmama yardım etti.']], kariyer: [['This course will help you to speak in public.', 'Bu kurs topluluk önünde konuşmana yardımcı olacak.']] }
      ],
      yazim: [
        ['let, let, let', 'Üç biçimi de aynı. He let me go: geçmiş.'],
        ['allow / advise', 'Kişi yoksa -ing: They don’t allow parking here.']
      ],
      tuzaklar: [
        { yanlis: 'I want that you come.', dogru: 'I want you to come.', neden: '“Gelmeni istiyorum”u {that} ile kurmak akla yakın gelir. {want} ise kişi + {to} ister.' },
        { yanlis: 'Mum made me to clean my room.', dogru: 'Mum made me clean my room.', neden: '{make} yanında {to} yok: {made me clean}.' },
        { yanlis: 'Let me to help you.', dogru: 'Let me help you.', neden: '{let} de {make} gibi yalın fiil ister.' },
        { yanlis: 'She wants to I stay.', dogru: 'She wants me to stay.', neden: 'Önce kişi, sonra {to}. Kişi de nesne biçiminde: {I} değil {me}.' },
        { yanlis: 'I want from you to be quiet.', dogru: 'I want you to be quiet.', neden: '“Senden istiyorum”daki “-den” çevrilmez. Kişi doğrudan gelir.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Do you want me to drive?', durum: 'Uzun yol, arkadaşının gözleri kapanıyor. Sam ne diyor?', secenekTr: true,
        secenek: ['Direksiyona geçmeyi teklif ediyor.', ['Arkadaşına araba kullanmak ister mi diye soruyor.', 'Bu {Do you want to drive?} olurdu. {me to drive}: kullanacak olan Sam.'], ['Kendisini bir yere götürmesini istiyor.', '{me to drive}: süren “ben”, yani Sam.']],
        tr: 'Arabayı benim kullanmamı ister misin?', neden: '{want me to}: işi yapacak olan “ben”.', ipucu: ['{want} ile {to} arasında birini duydun mu?', 'O kişi direksiyona geçecek.'] },
      { id: 'n2', tur: 'sec', durum: 'Kardeşin çizdiği resmi arkasına saklıyor, sonra uzatıyor.', cumle: 'I want ___ this picture.',
        secenek: ['you to have', ['that you have', '{want} yanında {that} kurulmaz: {want you to have}.'], ['you have', 'Araya {to} girer: {want you to have}.']],
        tr: 'Bu resmin sende kalmasını istiyorum.', neden: 'Resmin sende olmasını isteyen o. İstenen kişi araya girer, iş {to} ile sürer: {want you to have}.', ipucu: ['“Sende kalmasını” derken {that} gerekir mi?', '{want} + {you} + {to} + ...'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'stay', fiil: 'want / me / stay', durum: 'Büyükannen kapıda valizini tutmuş, bırakmıyor.', cumle: 'Grandma ___ another week.', cevap: ['wants me to stay'],
        tani: { 'wants that i stay': '{want} yanında {that} kurulmaz: {wants me to stay}.', 'wants to stay': 'Kalacak olan sensin. Kişi araya girer: {wants me to stay}.', 'want me to stay': '{Grandma} tekil: {wants}.', 'wants i to stay': 'Kişi nesne biçiminde: {me}.', 'wants me stay': 'Araya {to} girer: {wants me to stay}.' },
        tr: 'Büyükannem bir hafta daha kalmamı istiyor.', neden: '“Kalmamı istiyor”: {wants} + {me} + {to stay}.', ipucu: ['“Kal-ma-m-ı”: o “-m” kim?', '{wants} + kişi + {to} + ...'] },
      { id: 'n4', tur: 'diz', durum: 'Film bitti, ışıklar yandı. Herkes mendil arıyor.', tr: 'O film beni ağlattı.', parca: ['That film', 'made', 'me', 'cry.'], sahte: ['to cry.', 'crying.'],
        neden: 'Ağlamak istemedin, film ağlattı. {make} arkasındaki fiile {to} koydurmaz: {made me cry}.', ipucu: ['“-t” ekini burada hangi fiil taşıyor?', '{make} yanında {to} olur mu?'] },
      { id: 'n5', tur: 'sec', durum: 'Mina ağır kutuyu tek başına kaldırmaya çalışıyor. Koşuyorsun.', cumle: 'Wait! Let me ___ you!',
        secenek: ['help', ['to help', '{let} yanında {to} olmaz: {let me help}.'], ['helping', '{let} + kişi + yalın fiil: {help}.']],
        tr: 'Dur! Sana yardım edeyim!', neden: '{let} izin istemektir ve arkasındaki fiile {to} koydurmaz: “bırak yardım edeyim”.', ipucu: ['{let}, {make} gibi davranır.', 'Yalın fiil.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'know', fiil: 'want / them / know', durum: 'Ece ile Kerem evleniyor ama şimdilik kimse duymasın istiyorlar.', cumle: 'Please be quiet. We don’t ___ yet.', cevap: ['want them to know'],
        tani: { 'want that they know': '{want} yanında {that} kurulmaz: {want them to know}.', 'want they to know': 'Kişi nesne biçiminde: {them}.', 'want them know': 'Araya {to} girer: {want them to know}.', 'want to know': 'Bilecek olan onlar: {want them to know}.' },
        tr: 'Lütfen sessiz ol. Henüz bilmelerini istemiyoruz.', neden: '“Bilmelerini istemiyoruz” derken bilecek olan onlar. Kişi araya girer, iş {to} ile sürer.', ipucu: ['“Bilmelerini”: kişi “onlar”.', '{they} mi, {them} mi?'] },
      { id: 'n7', tur: 'sec', durum: 'Doktor reçeteyi yazdı, sigara paketine baktı.', cumle: 'The doctor advised me ___ smoking.',
        secenek: ['to stop', ['stop', '{advise} kişi + {to} ister: {me to stop}.'], ['that stop', 'Kişiden sonra {to} + yalın fiil: {to stop}.']],
        tr: 'Doktor bana sigarayı bırakmamı önerdi.', neden: 'Doktor bir kişiye öğüt veriyor. {advise} yanında kişi varsa arkası {to} ile gelir.', ipucu: ['{advise}, {tell} ile aynı ailede.', '{me} + {to} + ...'] },
      { id: 'n8', tur: 'diz', durum: 'Yarın annenin doğum günü. Kendine güvenmiyorsun.', tr: 'Çiçek almamı hatırlat.', parca: ['Remind', 'me', 'to buy', 'some flowers.'], sahte: ['buying', 'that I'],
        neden: 'Hatırlatacak olan o, alacak olan sensin. {remind} önce kişiyi alır, yapılacak iş {to} ile gelir.', ipucu: ['{remind} birini harekete geçirir: kişi hemen arkasında.', '{me} + {to} + ...'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'you / want / me / do', durum: 'Evde su basmış. Herkes koşturuyor, sen elinde kovayla duruyorsun.', diyalog: [['Sen', 'What ___?'], ['Mina', 'Turn the water off and call Kerem!']], cevap: ['do you want me to do'],
        tani: { 'do you want i do': 'Kişi nesne biçiminde, sonra {to}: {want me to do}.', 'do you want that i do': '{want} yanında {that} kurulmaz: {want me to do}.', 'do you want to do': 'Bu “sen ne yapmak istiyorsun?” olur. Yapacak olan sensin: {want me to do}.', 'do you want me do': 'Araya {to} girer: {want me to do}.' },
        tr: 'Ne yapmamı istiyorsun?', neden: 'Yardımı isteyen o, yapacak olan sen. {that I do} değil: Kişi {me} olur, iş {to do}.', ipucu: ['“Yapma-m-ı”: kişiyi çıkar, araya koy.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kuzen babalarını anlatıyor.', diyalog: [['Ali', 'Dad lets me play the drums.'], ['Ece', 'Dad makes me play the drums.']],
        secenek: ['Ali çalmak istiyor, Ece ise mecburen çalıyor.', ['Ece çalmak istiyor, Ali ise mecburen çalıyor.', '{lets} izin verir, {makes} zorlar. Mecbur olan Ece.'], ['İkisinin de davul çalması yasak.', 'İkisi de çalıyor: biri izinle, öbürü zorla.']],
        tr: 'Ali: Babam davul çalmama izin veriyor. Ece: Babam bana zorla davul çaldırıyor.', neden: '{let}: istiyorsun, kapı açık. {make}: istemesen de yapıyorsun.', ipucu: ['Hangi fiil kapıyı açıyor, hangisi arkadan itiyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'wait', fiil: 'make / us / wait', durum: 'Randevu ikideydi. Saat dört, siz hâlâ aynı koltuktasınız.', diyalog: [['Nora', 'Are you still there?'], ['Sen', 'Yes! They ___ for two hours!']], cevap: ['made us wait', 'have made us wait'],
        tani: { 'made us to wait': '{make} yanında {to} olmaz: {made us wait}.', 'have made us to wait': '{make} yanında {to} olmaz: {made us wait}.', 'made us waiting': '{make} + kişi + yalın fiil: {wait}.', 'made we wait': 'Kişi nesne biçiminde: {us}.' },
        tr: 'Evet! Bizi iki saattir bekletiyorlar!', neden: '“Beklettiler” kelimesindeki “-t” ekini İngilizcede {make} taşır. Arkasındaki fiil yalın kalır: {wait}.', ipucu: ['“Bekle-t-mek”: hangi fiil + yalın fiil?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora yurt dışında bir ailenin yanında kalıyor ve ev kurallarını soruyor. Sen de çocukluk evinin kurallarını anlat.', diyalog: [['Nora', 'They let me cook, but they want me to be home by ten. What was it like in your house?'], ['Sen', '...']],
        olcut: ['Hem {let} hem {make} kullandım, {to} koymadım.', 'En az bir {wanted us to} ya da {told me to}.', 'Kişiler nesne biçiminde: {me, us, him}.'], ornek: 'My parents let my brother and me play outside until dark. But they made us wash our feet before dinner! My dad wanted me to learn the violin. The neighbours asked him to stop me. My grandma always let me stay up late. She told me not to tell anyone. Oops!' },
      { id: 'o5', tur: 'sec', durum: 'Sınıfta herkes çıkmış, Kerem hâlâ yazıyor.', diyalog: [['Ece', 'Why are you still here?'], ['Kerem', 'I was made ___ it again. My handwriting is terrible.']],
        secenek: ['to write', ['write', 'Edilgende {make} {to} alır: {was made to write}.'], ['writing', '{was made} + {to} + yalın fiil: {to write}.']],
        tr: 'Bana onu yeniden yazdırdılar. El yazım berbat.', neden: '{make} etken cümlede {to} istemez: {made me write}. Edilgen olunca {to} geri döner: {made to write}.', ipucu: ['{was made} edilgen. Kural burada değişiyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'touch', fiil: 'warn / us / not / touch', durum: 'Botanik bahçesinden döndünüz. Mina’nın parmağı kıpkırmızı.', diyalog: [['Sam', 'Didn’t the guide say anything?'], ['Sen', 'She did! She ___ the plants. Mina didn’t listen.']], cevap: ['warned us not to touch', 'warned us to not touch'],
        tani: { 'warned us do not touch': '{Don’t} yalnızca doğrudan emirde: {warned us not to touch}.', 'warned us not touch': '{to} eksik: {not to touch}.', 'warned us to touch': 'Dokunmamanızı söyledi: {not to touch}.', 'warned we not to touch': 'Kişi nesne biçiminde: {us}.' },
        tr: 'Dedi! Bitkilere dokunmamamız için bizi uyardı. Mina dinlemedi.', neden: 'Rehber dokunmamanız için uyardı. Uyarılan kişi araya girer, yasaklanan iş {not to} ile gelir.', ipucu: ['{warned} + kişi + {not} + {to} + ...'] },
      { id: 'o7', tur: 'diz', durum: 'Kedinin gözü masadaki balıkta. Kapıdan çıkarken sesleniyorsun.', tr: 'Kedinin masaya çıkmasına izin verme!', parca: ['Don’t', 'let', 'the cat', 'get', 'on the table!'], sahte: ['to get', 'allow'],
        neden: '{let} izin verir ve arkasındaki fiil yalın kalır. İzin alanın insan olması gerekmez, kedi de olur.', ipucu: ['{let} yanında {to} olur mu?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hayatını değiştiren bir öğretmeni, akrabanı ya da ustanı anlat. Senden ne istedi, neyi zorla yaptırdı, neye izin verdi, seni neye yüreklendirdi?',
        olcut: ['En az dört ayrı fiil + kişi + iş.', '{make} ve {let} yanında {to} yok.', 'Ötekilerin yanında {to} var.'], ornek: 'My uncle taught me to fish when I was seven. He made me get up at five every Sunday. He let me drive the boat, but he told me not to tell Mum. He never expected me to catch anything. One day I caught an old boot. He laughed and asked me to keep it. It’s still in my room, and it still makes me smile.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Ailenden ya da ev arkadaşından ne yapmasını istersin? Onlar senden ne bekliyor? Küçük bir ev anlaşması yaz.', kariyer: 'Patronundan ya da ekibinden ne yapmasını istersin? Onlar senden ne bekliyor? Küçük bir ekip anlaşması yaz.',
        olcut: ['{I want / I’d like you to} en az iki kez.', '{They expect me to} cümlesi.', 'Bir {let} cümlesi.'], ornek: 'I’d like my boss to say good morning. I want everyone to wash their own cups. They expect me to know everything about computers, and I don’t! Please let me finish my coffee before you ask a question. I’ll help you find the file, but don’t make me look for it at six o’clock.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir robot satın aldın ama robotun kendi fikirleri var. O sana ne yaptırıyor, neye izin vermiyor, senden ne istiyor?',
        olcut: ['{makes me} ve {doesn’t let me} var.', 'Bir {wants me to}, bir {reminds me to}.', 'Son cümle işi tersine çevirdi.'], ornek: 'I bought a robot to clean my flat. Now it makes me clean the flat! It wants me to fold my socks in threes. It doesn’t let me eat in bed. At nine it reminds me to brush my teeth. Yesterday I asked it to make some tea. It told me to do it myself and to make two cups.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda ve dizilerde {You make me feel ..., Let me go!, What do you want me to do?} durmadan geçer. İki örnek bul ya da hatırla. {to} var mı, yok mu, neden?',
        olcut: ['Gerçek iki örnek yakaladım.', '{to} var mı, yok mu: söyledim.', 'Aynı fiille kendi cümlemi kurdum.'], ornek: 'In a film a man shouts: Let me go! There’s no “to”, because the verb is “let”. In a series a woman asks: What do you want me to say? Here we need “to”, because the verb is “want”. My sentence: You make me laugh, so I want you to stay.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Nobody expected ___ the race. He’d hurt his foot!', secenek: ['him to win', ['he wins', '{expect} + kişi + {to}, kişi nesne biçiminde: {him to win}.'], ['him win', 'Araya {to} girer: {him to win}.']], tr: 'Yarışı kazanmasını kimse beklemiyordu. Ayağı burkulmuştu!', neden: '{expect} + {him} + {to} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'go', fiil: 'let / us / go', cumle: 'It was snowing, so the teacher ___ home early.', cevap: ['let us go'], tani: { 'let us to go': '{let} yanında {to} olmaz: {let us go}.', 'letted us go': '{let} üç biçimde de aynı: {let us go}.', 'let we go': 'Kişi nesne biçiminde: {us}.' }, tr: 'Kar yağıyordu, öğretmen eve erken gitmemize izin verdi.', neden: '{let, let, let}: geçmişi de aynı. Yanında yalın fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'What makes you ___ that?', secenek: ['think', ['to think', '{make} yanında {to} olmaz: {makes you think}.'], ['thinking', '{make} + kişi + yalın fiil: {think}.']], tr: 'Bunu sana düşündüren ne?', neden: '{make} + kişi + yalın fiil: “neden öyle düşünüyorsun?”' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'meet', fiil: 'would like / you / meet', cumle: 'Come in, come in! I’d ___ my brother.', cevap: ['like you to meet'], tani: { 'like that you meet': '{would like} yanında {that} kurulmaz: {like you to meet}.', 'like you meet': 'Araya {to} girer: {like you to meet}.', 'like to meet': 'Tanışacak olan karşındaki: {like you to meet}.' }, tr: 'Gel, gel! Kardeşimle tanışmanı isterim.', neden: '{would like} + kişi + {to}: {want} fiilinin kibarı.' },
      { id: 'h5', tur: 'sec', cumle: 'Can you help me ___ my contact lens?', secenek: ['find', ['finding', '{help} + kişi + yalın fiil ya da {to}: {help me find}.'], ['found', 'Yalın fiil gerekir: {find}.']], tr: 'Lensimi bulmama yardım eder misin?', neden: '{help} + kişi + (to) + yalın fiil.' },
      { id: 'h6', tur: 'diz', tr: 'Sana kahve yapmamı ister misin?', parca: ['Would you', 'like', 'me', 'to make', 'you a coffee?'], sahte: ['that I', 'make'], neden: '{Would you like me to ... ?} kibar bir teklif.' }
    ],

    uret: [
      function () {
        var o = al(ISTE), t = {}, c = o[2] + ' ' + o[3] + ' to ' + o[4], ozne = { me: 'I', him: 'he', us: 'we', them: 'they' }[o[3]] || o[3];
        t[T.dil.duzle(o[2] + ' that ' + ozne + ' ' + o[4])] = '{want} yanında {that} kurulmaz: {' + c + '}.';
        t[T.dil.duzle(o[2] + ' ' + o[3] + ' ' + o[4])] = 'Araya {to} girer: {' + c + '}.';
        t[T.dil.duzle(o[2] + ' to ' + o[4])] = 'İşi yapacak olan başka biri. Kişi araya girer: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[4], fiil: (/don/.test(o[2]) ? 'not / want' : 'want') + ' / ' + o[3] + ' / ' + o[4], tani: t, cumle: o[0] + ' ' + o[1] + ' ___ ' + o[5] + '.', cevap: [c], tr: o[6], neden: '{want} + kişi + {to} + yalın fiil.' };
      },
      function () {
        var o = al(YALIN), let_ = o[1] === 'let';
        return { tur: 'sec', cumle: o[0] + o[1] + ' ' + o[2] + ' ___' + o[4] + '.',
          secenek: [o[3], ['to ' + o[3], '{' + (let_ ? 'let' : 'make') + '} yanında {to} olmaz: {' + o[3] + '}.'], [T.dil.ing(o[3]), '{' + (let_ ? 'let' : 'make') + '} + kişi + yalın fiil: {' + o[3] + '}.']],
          tr: o[5], neden: '{make} ve {let}: kişi + yalın fiil, {to} yok.' };
      },
      function () {
        var o = al(OBUR), t = {}, n = /^not /.test(o[3]), f = o[3].replace('not ', ''), c = o[2] + (n ? ' not' : '') + ' to ' + f;
        t[T.dil.duzle(o[2] + ' ' + o[3])] = 'Araya {to} girer: {' + c + '}.';
        t[T.dil.duzle('to ' + o[2] + ' ' + o[3])] = 'Kişi doğrudan gelir, {to} fiilin önündedir: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: f, fiil: o[2] + (n ? ' / not' : '') + ' / ' + f, tani: t, cumle: o[0] + o[1] + ' ___' + o[4] + '.', cevap: n ? [c, o[2] + ' to not ' + f] : [c], tr: o[5], neden: '{' + o[1] + '} + kişi + {' + (n ? 'not to' : 'to') + '} + yalın fiil.' };
      }
    ]
  });
})();
