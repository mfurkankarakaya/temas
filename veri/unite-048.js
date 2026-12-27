/* Ünite 48: Dolaylı anlatım 2 (hâlâ geçerliyse zaman kalabilir; say / tell; tell, ask + kişi + to) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [söyleyen, söylenen, ask/tell, kişi, not mu, fiil, devamı, TR söz, TR aktarım] */
  var RICA = {
    gunluk: [
      ['Mum', 'Wash your hands.', 'told', 'me', 0, 'wash', 'my hands', 'Annem: “Ellerini yıka.”', 'Annem bana ellerimi yıkamamı söyledi.'],
      ['Mina', 'Can you hold my bag?', 'asked', 'me', 0, 'hold', 'her bag', 'Mina: “Çantamı tutar mısın?”', 'Mina çantasını tutmamı istedi.'],
      ['Ece', 'Please don’t tell Kerem.', 'asked', 'us', 1, 'tell', 'Kerem', 'Ece: “Lütfen Kerem’e söylemeyin.”', 'Ece Kerem’e söylemememizi istedi.'],
      ['Grandpa', 'Don’t touch the bees!', 'told', 'me', 1, 'touch', 'the bees', 'Dedem: “Arılara dokunma!”', 'Dedem arılara dokunmamamı söyledi.']
    ],
    kariyer: [
      ['The guard', 'Wait outside.', 'told', 'us', 0, 'wait', 'outside', 'Güvenlik: “Dışarıda bekleyin.”', 'Güvenlik bize dışarıda beklememizi söyledi.'],
      ['The client', 'Could you send the photos again?', 'asked', 'me', 0, 'send', 'the photos again', 'Müşteri: “Fotoğrafları yeniden gönderir misiniz?”', 'Müşteri fotoğrafları yeniden göndermemi istedi.'],
      ['The manager', 'Don’t open that door.', 'told', 'us', 1, 'open', 'that door', 'Müdür: “O kapıyı açmayın.”', 'Müdür o kapıyı açmamamızı söyledi.'],
      ['Deniz', 'Please don’t call after six.', 'asked', 'them', 1, 'call', 'after six', 'Deniz: “Lütfen altıdan sonra aramayın.”', 'Deniz onlardan altıdan sonra aramamalarını istedi.']
    ]
  };
  /* [cümlenin başı, sonu, say/tell, TR]; boşlukta said ya da told */
  var DEDIM = [['Kerem ', ' me a very strange story', 'told', 'Kerem bana çok tuhaf bir hikâye anlattı.'], ['Ece ', ' she was bored', 'said', 'Ece sıkıldığını söyledi.'], ['Nobody ', ' us about the party', 'told', 'Partiden bize kimse söz etmedi.'], ['The little boy ', ' goodbye to the fish', 'said', 'Küçük oğlan balığa hoşça kal dedi.'], ['The doctor ', ' my father that everything was fine', 'told', 'Doktor babama her şeyin yolunda olduğunu söyledi.'], ['Sam ', ' something, but I didn’t hear it', 'said', 'Sam bir şey söyledi ama duymadım.']];
  /* [söz veren, fiil, asıl söz, to + fiil, devam, TR] */
  var SOZ = {
    gunluk: [['Kerem', 'promised', 'I’ll be careful.', 'be', 'careful', 'Kerem dikkatli olacağına söz verdi.'], ['Mina', 'offered', 'Shall I carry the box?', 'carry', 'the box', 'Mina kutuyu taşımayı teklif etti.'], ['Sam', 'refused', 'No, I won’t dance!', 'dance', 'with us', 'Sam bizimle dans etmeyi reddetti.']],
    kariyer: [['The shop', 'promised', 'We’ll send a new one.', 'send', 'a new one', 'Dükkân yenisini göndereceğine söz verdi.'], ['Deniz', 'offered', 'Shall I translate the letter?', 'translate', 'the letter', 'Deniz mektubu çevirmeyi teklif etti.'], ['The driver', 'refused', 'No, I won’t wait!', 'wait', 'for us', 'Sürücü bizi beklemeyi reddetti.']]
  };
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 48,
    slogan: 'Kime dedi, ne istedi?',
    kesif: {
      tur: 'sinif',
      giris: '{say} ile {tell} aynı şeyi anlatır ama aynı cümleye oturmaz. Boşluğun **hemen arkasına** bak. Hangisi sığar?',
      soru: 'Boşluğa hangisi gelir?',
      etiketler: [['said', 'said'], ['told', 'told']],
      maddeler: [
        { f: 'Nora ... me the truth.', tr: 'Arkasında bir kişi var: me.', k: 'told', cumle: 'Nora told me the truth.', ipucu: 'Boşluktan sonra kim geliyor?' },
        { f: 'Nora ... it was cold.', tr: 'Arkasında kişi yok, doğrudan söz var.', k: 'said', cumle: 'Nora said it was cold.', ipucu: 'Kime söylediği belli mi?' },
        { f: 'Kerem ... his boss about the problem.', tr: 'Arkasında bir kişi var: his boss.', k: 'told', cumle: 'Kerem told his boss about the problem.', ipucu: 'Patron, sözün kendisi mi, sözü duyan mı?' },
        { f: 'Kerem ... hello to everyone.', tr: 'Arkasında sözün kendisi var: hello.', k: 'said', cumle: 'Kerem said hello to everyone.', ipucu: 'Hemen arkadaki kelime kişi mi, söz mü?' },
        { f: 'They ... us to wait.', tr: 'Arkasında bir kişi var: us.', k: 'told', cumle: 'They told us to wait.', ipucu: 'Bekleyecek olan kim?' },
        { f: 'Mina ... nothing all evening.', tr: 'Arkasında kişi yok: nothing.', k: 'said', cumle: 'Mina said nothing all evening.', ipucu: 'nothing bir insan mı?' }
      ],
      sonuc: 'Hemen arkasında **kişi** varsa {tell}, yoksa {say}. Kural bu kadar. {tell} ayrıca birinden bir şey yapmasını isterken de gelir: {They told us to wait.}'
    },
    ogren: {
      sezdir: 'Apartman kapısında komşu seni durduruyor, sen de eve gelip anlatıyorsun: “Bisikleti çekmemi söyledi.” Türkçede bir ek yetti: çek-**me**-m-i. İngilizcede o ek yok. Kişi araya girer, fiil {to} ile gelir: {She told me to move my bike.}',
      mantik: [
        '{tell} arkasında hep bir **kişi** ister: {tell me, tell Ece}. {say} kişi istemez; söylemek istersen {to} koyarsın: {She said goodbye to me.} Emir ve ricayı aktarırken kişi + {to} + yalın fiil: {He told me to wait, she asked me to help.} Olumsuzunda {not} öne geçer: {not to wait}.',
        'Zamanı geri almak her seferinde şart değil. Söz **hâlâ doğruysa** olduğu gibi kalabilir: {She said she lives in Izmir.} Durum değiştiyse ya da söz gerçeğe uymuyorsa geri adım gerekir: {He said he was ill, but he’s at the beach!}'
      ],
      kurulum: [
        ['Bana ... söyledi', 'He told me (that) he was tired.', 'tell + kişi + söz'],
        ['... söyledi', 'He said (that) he was tired.', 'say + söz'],
        ['Yapmamı söyledi / istedi', 'She told me to sit. / She asked me to sit.', 'tell/ask + kişi + to + yalın fiil'],
        ['Yapmamamı söyledi', 'She told me not to worry.', 'not + to + yalın fiil'],
        ['Söz verdi, teklif etti, reddetti', 'He promised to call. / She offered to pay.', 'promise/offer/refuse + to']
      ],
      kullanim: [
        { ad: 'say', ac: 'Sözün kendisi önemli. {say hello, say sorry, say a word}.', gunluk: [['Ece said the film was too long.', 'Ece filmin çok uzun olduğunu söyledi.'], ['He left and didn’t say a word.', 'Tek kelime etmeden gitti.']], kariyer: [['What did the bank say?', 'Banka ne dedi?']] },
        { ad: 'tell', ac: 'Dinleyen de cümlede. Kalıplar: {tell a story, tell the truth, tell a lie}.', gunluk: [['Don’t tell anyone, but I hate parties.', 'Kimseye söyleme ama partilerden nefret ederim.'], ['Grandma tells the best stories.', 'En güzel hikâyeleri büyükannem anlatır.']], kariyer: [['Nobody told me the office was closed.', 'Ofisin kapalı olduğunu bana kimse söylemedi.']] },
        { ad: 'tell / ask + kişi + to', ac: '{tell} talimat, {ask} rica.', gunluk: [['The dentist told me to eat fewer sweets.', 'Diş hekimi daha az şeker yememi söyledi.'], ['I asked Kerem to turn the music down.', 'Kerem’den müziği kısmasını istedim.']], kariyer: [['They asked us to come back on Monday.', 'Pazartesi yeniden gelmemizi istediler.']] },
        { ad: 'Olumsuz: not to', ac: '{not} fiilin değil {to} kelimesinin önünde.', gunluk: [['Mum told us not to wait for her.', 'Annem onu beklemememizi söyledi.']], kariyer: [['The client asked me not to change the colours.', 'Müşteri renkleri değiştirmememi istedi.']] },
        { ad: 'Hâlâ doğruysa', ac: 'Geri adım isteğe bağlı.', gunluk: [['Nora says she’s from London. / Nora said she’s from London.', 'Nora Londralı olduğunu söylüyor. / söyledi.']], kariyer: [['The guide said the museum opens at ten.', 'Rehber müzenin onda açıldığını söyledi.']] }
      ],
      yazim: [
        ['said', '“Sed” diye okunur, “seyd” değil.'],
        ['tell, told, told / say, said, said', 'İkisinin de üçüncü biçimi ikinciyle aynı.']
      ],
      tuzaklar: [
        { yanlis: 'She said me that she was ill.', dogru: 'She told me that she was ill.', neden: 'Arkada kişi var: {told me}. Türkçede ikisi de “söyledi” olduğu için karışır.' },
        { yanlis: 'He told that he was busy.', dogru: 'He said that he was busy.', neden: '{told} kişi ister. Kişi yoksa {said}; varsa {He told me that he was busy.}' },
        { yanlis: 'Mum told me that I wash the dishes.', dogru: 'Mum told me to wash the dishes.', neden: '“Yıkamamı söyledi”: bir istek. {that} cümlesi değil, kişi + {to} + yalın fiil.' },
        { yanlis: 'He told me don’t be late.', dogru: 'He told me not to be late.', neden: '{Don’t} yalnızca doğrudan emirde kalır. Aktarırken {not to} olur.' },
        { yanlis: 'She wanted from me to help.', dogru: 'She asked me to help.', neden: '“Benden istedi”deki “-den” İngilizceye geçmez. Kişi doğrudan gelir: {asked me}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'The doctor told me not to run.', durum: 'Sam alçılı ayağını gösteriyor. Doktor ne demiş?', secenekTr: true,
        secenek: ['“Koşma.”', ['“Koş.”', '{not to run}: koşma. Alçı da öyle söylüyor.'], ['“Ben koşmam.”', 'Doktor kendinden söz etmiyor. {told me to}: Sam’e bir talimat.']],
        tr: 'Doktor bana koşmamamı söyledi.', neden: '{Don’t run} aktarırken {not to run} olur.', ipucu: ['{told me} arkasında {to} mu, {not to} mu duydun?', 'Doktor kime talimat veriyor?'] },
      { id: 'n2', tur: 'sec', durum: 'Kardeşin sırrını yaymışsın diye kızgın. Oysa ağzını açmadın.', cumle: 'I didn’t ___ anyone!',
        secenek: ['tell', ['say', 'Arkasında kişi var: {tell anyone}.'], ['said', '{didn’t} yanında yalın fiil, kişi varsa {tell}.']],
        tr: 'Kimseye söylemedim!', neden: '{anyone} sözün kendisi değil, onu duyan kişi. Kişi varsa {tell}.', ipucu: ['{anyone} söz mü, kişi mi?', 'Kişi varsa {tell}.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'wait', fiil: 'tell / me / wait', durum: 'Hemşire “Please wait here” dedi ve gitti. Bir saat oldu.', cumle: 'The nurse ___ here.', cevap: ['told me to wait'],
        tani: { 'told me wait': 'Araya {to} gerekir: {told me to wait}.', 'said me to wait': 'Arkada kişi var: {told me}.', 'told to me wait': 'Kişi doğrudan gelir, {to} fiilin önündedir: {told me to wait}.', 'told me that i wait': 'Bir istek aktarıyorsun: {told me to wait}.' },
        tr: 'Hemşire bana burada beklememi söyledi.', neden: '“-memi söyledi” üç parçaya açılır: {told} + kişi + {to} + yalın fiil.', ipucu: ['“Beklememi söyledi”: kişi araya girer.', '{told} + {me} + {to} + yalın fiil.'] },
      { id: 'n4', tur: 'diz', durum: 'Bebek yeni uyudu. Ece parmağını dudağına götürmüştü.', tr: 'Ece gürültü yapmamamızı istedi.', parca: ['Ece', 'asked us', 'not to', 'make', 'any noise.'], sahte: ['don’t', 'making'],
        neden: 'Ece gürültü yapmamanızı rica etti. Olumsuzluk isteğe değil yapılacak işe ait, bu yüzden {not}, {to} önünde.', ipucu: ['{Don’t make} aktarırken neye dönüşür?', '{asked us} + {not to} + ...'] },
      { id: 'n5', tur: 'sec', durum: 'Kerem toplantıda yalnızca bir kez konuştu.', cumle: 'Kerem ___ he needed a coffee.',
        secenek: ['said', ['told', '{told} hemen arkasında kişi ister. Burada söz geliyor: {said}.'], ['asked', '{asked} bir soru ya da rica aktarır. Bu düz bir söz: {said}.']],
        tr: 'Kerem bir kahveye ihtiyacı olduğunu söyledi.', neden: 'Kime dediği yazmıyor, hemen sözün kendisi geliyor: {said}.', ipucu: ['Boşluktan sonra gelen {he}, dinleyen kişi mi, yeni cümlenin öznesi mi?', 'Kime dediği yazmıyor.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'ask / me / help', durum: 'Yaşlı komşun “Could you help me with the bags?” dedi.', cumle: 'My neighbour ___ her with the bags.', cevap: ['asked me to help'],
        tani: { 'asked me help': 'Araya {to} gerekir: {asked me to help}.', 'asked to me help': 'Kişi doğrudan gelir: {asked me to help}.', 'asked from me to help': '“Benden”deki “-den” çevrilmez: {asked me to help}.', 'wanted me to help': 'Bu da doğal bir cümle. Buradaki fiil {ask}: {asked me to help}.' },
        tr: 'Komşum torbalar için ona yardım etmemi istedi.', neden: 'Rica aktarırken {asked} + kişi + {to} + yalın fiil. “-den” ekine yer yok.', ipucu: ['“Benden” kelimesinin “-den” ekini çevirme.', '{asked} + {me} + {to} + yalın fiil.'] },
      { id: 'n7', tur: 'sec', durum: 'Uçakta herkes ayağa fırladı. Hostes gülümseyerek uyarıyor.', cumle: 'She told us ___ up yet.',
        secenek: ['not to stand', ['to not standing', '{to} yanında yalın fiil gelir, {not} da öne geçer: {not to stand}.'], ['don’t stand', '{Don’t} doğrudan emirde kalır. Aktarırken {not to stand}.']],
        tr: 'Bize henüz ayağa kalkmamamızı söyledi.', neden: 'Hostes “kalkmayın” dedi. Aktarırken emir {to} ile, olumsuz emir {not to} ile sürer.', ipucu: ['{Don’t stand up} kısaca {told} arkasına nasıl girer?', '{not} + {to} + yalın fiil.'] },
      { id: 'n8', tur: 'diz', durum: 'Arkadaşın hesabı görünce elini cebine attı.', tr: 'Mina hepimizin yemeğini ödemeyi teklif etti.', parca: ['Mina', 'offered', 'to pay', 'for', 'everyone’s dinner.'], sahte: ['paying', 'that'],
        neden: '{offer} yapacağın işi {to} + yalın fiil ile alır; araya kişi girmez.', ipucu: ['{offered} arkasında kişi yok, teklif eden zaten yapacak.', '{offered} + {to} + ...'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'say / tell', durum: 'Sam kapıda biriyle konuştu, kapıyı kapattı ve hiç açıklama yapmadı.', diyalog: [['Sen', 'Who was that? What did he ___?'], ['Sam', 'He wanted to sell me a boat.']], cevap: ['say'],
        tani: { tell: 'Kime dediği yazmıyor. {tell} olsaydı {tell you} gerekirdi: {say}.', said: '{did} varken fiil yalın: {say}.' },
        tr: 'O kimdi? Ne dedi?', neden: 'Dinleyen kişi cümlede yok: {What did he say?} Kişi olsaydı {What did he tell you?}', ipucu: ['Boşluktan sonra kişi var mı?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı haberi getiriyor.', diyalog: [['Ece', 'Nora said she lives in Bursa.'], ['Kerem', 'Nora said she lived in Bursa.']],
        secenek: ['Ece’ye göre Nora hâlâ Bursa’da, Kerem’inki ise bunu söylemiyor.', ['Kerem’e göre Nora hâlâ Bursa’da, Ece’ninki ise bunu söylemiyor.', 'Zamanı geri almayan Ece: {she lives}, bugün de geçerli.'], ['İki cümleye göre de Nora artık Bursa’da değil.', '{she lives} bugünü anlatıyor. Kerem’in {lived} dediği ise yalnızca geri adım olabilir.']],
        tr: 'Ece: Nora Bursa’da oturduğunu söyledi (hâlâ öyle). Kerem: Nora Bursa’da oturduğunu söyledi.', neden: 'Geri almazsan “hâlâ doğru” demiş olursun. Geri alırsan bugünü açık bırakırsın.', ipucu: ['Hangi cümlede fiil bugünü gösteriyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'touch', fiil: 'tell / you / not / touch', durum: 'Ocak kızgındı. Uyardın, dinlemedi. Şimdi parmağını suya tutuyor.', diyalog: [['Kardeşin', 'Ouch! It’s hot!'], ['Sen', 'I ___ it!']], cevap: ['told you not to touch', 'told you to not touch'],
        tani: { 'told you do not touch': '{Don’t} yalnızca doğrudan emirde: {told you not to touch}.', 'said you not to touch': 'Arkada kişi var: {told you}.', 'told you to touch': 'Dokunmamasını söyledin: {not to touch}.', 'told to you not to touch': '{tell} kişiyi doğrudan alır: {told you}.' },
        tr: 'Dokunma demiştim sana!', neden: '{Don’t touch it!} demiştin. Uyarıyı aktarırken {don’t} gider, yerine {not to} gelir.', ipucu: ['“Sana dokunmamanı söylemiştim” diye düşün.'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Hastaneden çıktın. Doktorun, hemşirenin ve annenin söyledikleri birbirini tutmuyor. Nora merakla soruyor.', diyalog: [['Nora', 'So, what did they all tell you to do?'], ['Sen', '...']],
        olcut: ['{told me to} ve {told me not to} var.', 'En az bir {asked me to}.', '{said} yanına kişi koymadım.'], ornek: 'The doctor told me to stay in bed for a week. The nurse told me not to stay in bed all day! She said I needed fresh air. Then Mum told me to eat soup every two hours. She asked me not to argue. I’m going to follow the soup plan!' },
      { id: 'o5', tur: 'sec', durum: 'Deniz işten yorgun dönmüş.', diyalog: [['Mina', 'You’re late!'], ['Deniz', 'Sorry. My boss ___ me to finish one more report.']],
        secenek: ['asked', ['said', 'Arkada kişi var, {said} doğrudan kişi almaz: {asked me to}.'], ['wanted from', '“Benden istedi”deki “-den” çevrilmez: {asked me to}.']],
        tr: 'Kusura bakma. Patronum bir rapor daha bitirmemi istedi.', neden: '“-memi istedi”: {ask} + kişi + {to} + yalın fiil. {from} girmez.', ipucu: ['Boşluğun hemen arkasında kişi var.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'promise / be', durum: 'Kerem her sinemada geç kalır. Bu kez söz vermişti.', diyalog: [['Ece', 'The film starts in two minutes. Where is he?'], ['Sen', 'I don’t know. He ___ on time!']], cevap: ['promised to be', 'promised he would be', 'promised that he would be'],
        tani: { 'promised be': 'Araya {to} gerekir: {promised to be}.', 'promised being': '{promise} yanında {to} + yalın fiil: {promised to be}.', 'promises to be': 'Söz geçmişte verildi: {promised to be}.' },
        tr: 'Bilmiyorum. Vaktinde geleceğine söz vermişti!', neden: 'Söz ileriye bakar, verildiğinde iş henüz yapılmamıştır. {promise} bu yüzden {to} ister.', ipucu: ['{promise}, kendi yapacağın iş için {to} ister.'] },
      { id: 'o7', tur: 'diz', durum: 'Müze çıkışı. Çantandaki kartpostalı uzatıyorsun.', tr: 'Görevli bana fotoğraf çekmememi söyledi.', parca: ['The guard', 'told me', 'not to', 'take', 'photos.'], sahte: ['said me', 'don’t'],
        neden: '{Don’t take photos} aktarılınca {told me not to take photos} olur.', ipucu: ['Kişi varsa {said} mi, {told} mu?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Hayatında aldığın en iyi ve en kötü öğüdü anlat. Kim söyledi, ne yapmanı istedi, dinledin mi, sonunda ne oldu?',
        olcut: ['{told me to} ve {told me not to} kullandım.', 'En az bir {said} cümlesi.', 'Sonucu past simple ile bağladım.'], ornek: 'My uncle told me not to buy an old car. He said old cars were like cats: they only move when they want to. I didn’t listen. My friend Sam told me to buy it because it was yellow. We bought it on Monday, and it stopped on Tuesday. Sam offered to push it. Now I listen to my uncle, and we take the bus.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Evde bir gün boyunca sana söylenenleri yaz: kim ne yapmanı istedi, kim ne yapmamanı söyledi? Hangisini duymazdan geldin?', kariyer: 'İşte bir gün boyunca sana söylenenleri yaz: kim ne yapmanı istedi, kim ne yapmamanı söyledi? Hangisini duymazdan geldin?',
        olcut: ['En az üç ayrı kişi.', '{ask} ile {tell} arasındaki tonu seçtim.', 'Bir {refuse, offer} ya da {promise} cümlesi.'], ornek: 'At nine my boss asked me to make a list. At ten she told me not to use the list. Kerem asked me to water his plants, and I offered to buy him plastic ones. A client told me to smile more. I refused to smile. At six I told everyone to go home!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Kedinin, köpeğinin ya da evdeki bir bitkinin dün sana neler söylediğini aktar. Ne istedi, neyi yapmamanı söyledi, neye söz verdi?',
        olcut: ['Bir {asked me to}, bir {told me not to}.', 'Bir {promised to}.', 'En az bir {said} + söz.'], ornek: 'Last night my cat asked me to open the door. Then she told me to close it. She said she’d changed her mind. She told me not to touch her food, but I’d never touch it! She promised to be quiet until seven. At five o’clock she was singing.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dizilerde {I told you not to call me!, What did he say?} sürekli geçer. İki örnek bul ya da hatırla: biri {say}, biri {tell}. Arkalarında ne duruyor? Sonra kendi örneğini yaz.',
        olcut: ['Gerçek iki örnek yakaladım.', 'Arkalarındaki kelimeyi gösterdim.', 'Kendi cümlemi kurdum.'], ornek: 'In a series a girl shouts: I told you not to open it! There’s a person after “told”. Later her friend asks: What did your dad say? There’s no person after “say”. My sentence: I told my phone to wake me up, but it said nothing.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Can you ___ me the time, please?', secenek: ['tell', ['say', 'Arkasında kişi var: {tell me}.'], ['tell to', '{tell} kişiyi doğrudan alır, {to} girmez.']], tr: 'Saati söyler misiniz lütfen?', neden: '{tell} önce kişiyi, sonra şeyi alır: {tell me the time}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'open', fiil: 'ask / us / not / open', cumle: 'My sister ___ her box, so of course we opened it.', cevap: ['asked us not to open', 'asked us to not open'], tani: { 'said us not to open': '{said} doğrudan kişi almaz: {asked us}.', 'asked us do not open': '{Don’t} doğrudan emirde kalır: {asked us not to open}.', 'asked from us not to open': '“Bizden”deki “-den” çevrilmez: {asked us not to open}.', 'asked us to open': 'Açmamamızı istedi: {not to open}.' }, tr: 'Kız kardeşim kutusunu açmamamızı istedi, biz de tabii ki açtık.', neden: 'Olumsuz rica: {asked} + kişi + {not to} + yalın fiil. {not} öne geçer.' },
      { id: 'h3', tur: 'sec', cumle: 'She smiled and ___ goodbye to all of us.', secenek: ['said', ['told', 'Arkasındaki {goodbye} kişi değil, söz: {said}.'], ['spoke', '{speak} bir sözü doğrudan almaz: {said goodbye}.']], tr: 'Gülümsedi ve hepimize hoşça kalın dedi.', neden: 'Arkada kişi değil, sözün kendisi var: {say goodbye, say hello}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'eat', fiil: 'refuse / eat', cumle: 'My little brother ___ his soup last night. The soup won.', cevap: ['refused to eat'], tani: { 'refused eat': 'Araya {to} gerekir: {refused to eat}.', 'refused eating': '{refuse} yanında {to} + yalın fiil: {refused to eat}.', 'refused not to eat': '{refuse} zaten “istememek” demek, {not} gerekmez.' }, tr: 'Küçük kardeşim dün akşam çorbasını içmeyi reddetti. Çorba kazandı.', neden: '{refuse} yanındaki iş {to} + yalın fiil ile gelir.' },
      { id: 'h5', tur: 'sec', cumle: 'Did he tell ___ about his new job?', secenek: ['you', ['to you', '{tell} kişiyi doğrudan alır: {tell you}.'], ['with you', '{tell} yanında {with} olmaz: {tell you}.']], tr: 'Sana yeni işinden söz etti mi?', neden: '{tell} kişiyi doğrudan alır, konu {about} ile gelir.' },
      { id: 'h6', tur: 'diz', tr: 'Sana kapıyı kilitlemeni söylemiştim.', parca: ['I', 'told you', 'to lock', 'the door.'], sahte: ['said you', 'locking'], neden: 'Talimat: {told} + kişi + {to} + yalın fiil.' }
    ],

    uret: [
      function () {
        var o = al(RICA), t = {}, to = (o[4] ? 'not ' : '') + 'to ' + o[5], c = o[2] + ' ' + o[3] + ' ' + to;
        t['said ' + o[3] + ' ' + to] = 'Arkada kişi var, {said} doğrudan kişi almaz: {' + o[2] + ' ' + o[3] + '}.';
        t[o[2] + ' to ' + o[3] + ' ' + to] = 'Kişi doğrudan gelir: {' + o[2] + ' ' + o[3] + '}.';
        if (o[4]) t[o[2] + ' ' + o[3] + ' do not ' + o[5]] = '{Don’t} doğrudan emirde kalır. Aktarırken {not to}.';
        else t[o[2] + ' ' + o[3] + ' ' + o[5]] = 'Fiilin önüne {to} gerekir: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[5], fiil: (o[2] === 'told' ? 'tell' : 'ask') + ' / ' + o[3] + (o[4] ? ' / not' : '') + ' / ' + o[5], tani: t, cumle: '“' + o[1] + '” ' + o[0] + ' ___ ' + o[6] + '.', cevap: o[4] ? [c, o[2] + ' ' + o[3] + ' to not ' + o[5]] : [c], tr: o[7] + ' ' + o[8], neden: (o[2] === 'told' ? 'Talimat' : 'Rica') + ': {' + o[2] + '} + kişi + {' + (o[4] ? 'not to' : 'to') + '} + yalın fiil.' };
      },
      function () {
        var o = R.sec(DEDIM), told = o[2] === 'told';
        return { tur: 'sec', cumle: o[0] + '___' + o[1] + '.',
          secenek: [o[2], [told ? 'said' : 'told', told ? 'Hemen arkasında kişi var: {told}.' : 'Hemen arkasında kişi yok: {said}.'], ['talked', '{talk} “konuşmak”tır; ne kişiyi ne de sözü doğrudan alır: {' + o[2] + '}.']],
          tr: o[3], neden: told ? 'Arkasında kişi var: {tell}.' : 'Arkasında kişi yok, söz var: {say}.' };
      },
      function () {
        var o = al(SOZ), t = {};
        t[o[3]] = 'Fiilin önüne {to} gerekir: {to ' + o[3] + '}.';
        t[T.dil.ing(o[3])] = '{' + o[1] + '} yanında {to} + yalın fiil gelir: {to ' + o[3] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[3], fiil: 'to / ' + o[3], tani: t, cumle: '“' + o[2] + '” ' + o[0] + ' ' + o[1] + ' ___ ' + o[4] + '.', cevap: ['to ' + o[3]], tr: o[5], neden: '{promise, offer, refuse} + {to} + yalın fiil.' };
      }
    ]
  });
})();
