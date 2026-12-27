/* Ünite 86: no, none, nothing, nobody (There's no milk. None. Nobody came. No one ... they) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, no/none, sapma, devam, TR, neden] */
  var NO = {
    gunluk: [['There’s ', 'no', 'none', ' milk in the fridge.', 'Dolapta süt yok.', 'Arkasında isim var'], ['How many biscuits are left? ', 'None', 'No', '. Sorry!', 'Kaç bisküvi kaldı? Hiç. Kusura bakma!', 'Arkasında isim yok, tek başına'], ['We’ve got ', 'no', 'none', ' hot water again.', 'Yine sıcak suyumuz yok.', 'Arkasında isim var'], ['', 'None', 'No', ' of my friends can dance.', 'Arkadaşlarımın hiçbiri dans edemez.', '{of} önünde'], ['I had two umbrellas, and now I have ', 'none', 'no', '.', 'İki şemsiyem vardı, şimdi hiç yok.', 'Arkasında isim yok, tek başına']],
    kariyer: [['There were ', 'no', 'none', ' questions after the meeting.', 'Toplantıdan sonra hiç soru gelmedi.', 'Arkasında isim var'], ['', 'None', 'No', ' of these keys fits the door.', 'Bu anahtarların hiçbiri kapıya uymuyor.', '{of} önünde'], ['He has ', 'no', 'none', ' experience, but he learns fast.', 'Hiç deneyimi yok ama çabuk öğreniyor.', 'Arkasında isim var'], ['How much money do we need? ', 'None', 'No', '. It’s free.', 'Ne kadar para lazım? Hiç. Ücretsiz.', 'Arkasında isim yok, tek başına'], ['We have ', 'no', 'none', ' time for lunch today.', 'Bugün yemeğe vaktimiz yok.', 'Arkasında isim var']]
  };
  /* [cümle, cevap, kök, tani, TR] nothing / nobody / nowhere */
  var HIC = [['It’s so quiet. There’s ___ in the street.', ['nobody', 'no one'], 'body', { anybody: 'Cümlede başka olumsuz yok: {nobody}.', nothing: 'İnsanlardan söz ediyorsun: {nobody}.', somebody: 'O zaman sessiz olmazdı: {nobody}.' }, 'Çok sessiz. Sokakta kimse yok.'], ['___ came to my party, so I ate the cake.', ['Nobody', 'No one'], 'body', { anybody: 'Cümle başında tek başına {anybody} olumsuz olmaz: {Nobody}.', 'nobody did not': 'Tek olumsuz yeter: {Nobody came}.' }, 'Partime kimse gelmedi, pastayı ben yedim.'], ['What are you doing tonight? ___. Come over!', ['Nothing'], 'thing', { anything: 'Tek başına cevapta {Nothing}.', nobody: 'Kişi değil, iş soruluyor: {Nothing}.', something: 'O zaman davet etmezdin: {Nothing}.' }, 'Bu akşam ne yapıyorsun? Hiçbir şey. Gelsene!'], ['The hotel was full, so we had ___ to sleep.', ['nowhere'], 'where', { anywhere: 'Cümlede başka olumsuz yok: {nowhere}.', nothing: 'Bir yer eksikti: {nowhere}.', 'no where': 'Tek kelime: {nowhere}.' }, 'Otel doluydu, uyuyacak hiçbir yerimiz yoktu.'], ['I opened the box, and there was ___ in it.', ['nothing'], 'thing', { anything: 'Cümlede başka olumsuz yok: {nothing}.', none: 'Neyin hiçi? “Hiçbir şey”: {nothing}.', nobody: 'Kutuda kişi olmaz: {nothing}.' }, 'Kutuyu açtım, içinde hiçbir şey yoktu.']];
  /* [olumsuzlu cümle parçaları: başı, doğru, sapma, devam, TR] çift olumsuz yok */
  var TEK = [['She ', 'said nothing', 'didn’t say nothing', 'no said nothing', '.', 'Hiçbir şey söylemedi.'], ['Nobody ', 'knows', 'doesn’t know', 'don’t know', ' the answer.', 'Cevabı kimse bilmiyor.'], ['Nothing ', 'happened', 'didn’t happen', 'wasn’t happen', ' last night.', 'Dün gece hiçbir şey olmadı.'], ['I ', 'have no money', 'don’t have no money', 'have none money', ' with me.', 'Yanımda hiç para yok.'], ['Nobody ', 'likes', 'doesn’t like', 'don’t like', ' my jokes.', 'Şakalarımı kimse sevmiyor.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 86,
    slogan: 'Kimse gelmedi, bir olumsuz yetti',
    kesif: {
      tur: 'sinif',
      giris: 'Buzdolabı boş, kutu boş, sokak boş. “Hiç” demenin iki yolu var. Boşluğun arkasında bir **isim** var mı, yok mu?',
      soru: 'no mu, none mı?',
      etiketler: [['no', 'no'], ['none', 'none']],
      maddeler: [
        { f: 'There’s ___ bread.', tr: 'Tost hayali suya düştü.', k: 'no', cumle: 'There’s no bread.', ipucu: 'Boşluğun hemen arkasında ne var?' },
        { f: 'How many eggs? ___!', tr: 'Kartonu açtın, altı boş yuva.', k: 'none', cumle: 'How many eggs? None!', ipucu: 'Cevap tek kelime. Arkasında isim yok.' },
        { f: '___ of us can swim.', tr: 'Tekne sallanıyor, dördünüz birbirinize bakıyorsunuz.', k: 'none', cumle: 'None of us can swim.', ipucu: 'Arkadan gelen kelime bir isim mi, edat mı?' },
        { f: 'We’ve got ___ idea.', tr: 'Harita elinizde ters duruyor.', k: 'no', cumle: 'We’ve got no idea.', ipucu: 'Arkada bir isim bekliyor.' },
        { f: 'He wanted sugar, but there was ___.', tr: 'Kavanozun dibini kazıyor.', k: 'none', cumle: 'He wanted sugar, but there was none.', ipucu: 'Şekerin adı bir daha söylenmedi.' },
        { f: 'There are ___ buses on Sundays.', tr: 'Durakta yalnızca bir kedi.', k: 'no', cumle: 'There are no buses on Sundays.', ipucu: 'Olmayan şeyin adı hemen arkada.' }
      ],
      sonuc: 'Arkasında **isim varsa** {no}: {no bread, no buses}. **Tek başınaysa** ya da {of} geliyorsa {none}: {None! None of us.}'
    },
    ogren: {
      sezdir: 'Türkçe olumsuzu sever, iki kez söyler: “**Kimse** gel**me**di. **Hiçbir şey** yap**ma**dım.” İngilizce ise cimridir: {Nobody came. I did nothing.} Olumsuzu bir kelimeye yükler, fiili rahat bırakır. İkisini birden kullanırsan karşındaki matematik yapmaya başlar.',
      mantik: [
        '{no} + isim = {not any} + isim: {There’s no milk = There isn’t any milk.} {none} tek başına durur: {How much? None.} {none of} ardından {the, my, these, us} gelir: {none of my friends}. Fiil tekil de çoğul da duyulur: {None of them is / are ...}',
        '{nobody, no one, nothing, nowhere} olumsuzu kendileri taşır, fiil **olumlu** kalır: {Nobody knows.} Ya bunu kullanırsın ya {not ... any-}: {I said nothing = I didn’t say anything.} Birincisi daha vurgulu. {nobody} tekil fiil alır, zamiri {they}: {Nobody did their homework.}'
      ],
      kurulum: [
        ['Hiç + isim', 'There’s no time.', 'no + isim'],
        ['Tek başına', '“How much time?” “None.”', 'none'],
        ['Hiçbiri', 'None of my socks match.', 'none of + the / my / us'],
        ['Kimse, hiçbir şey', 'Nobody called. Nothing changed.', 'no- + olumlu fiil'],
        ['Öbür yol', 'I didn’t see anybody.', 'not ... any-']
      ],
      kullanim: [
        { ad: 'no + isim', ac: 'Tabelalarda da bu var: {No parking}.', gunluk: [['There’s no lift, so we took the stairs.', 'Asansör yok, merdivenden çıktık.'], ['There are no buses after midnight.', 'Gece yarısından sonra otobüs yok.']], kariyer: [['We have no meetings today!', 'Bugün hiç toplantımız yok!']] },
        { ad: 'none', ac: 'Neyin hiçi olduğu belli.', gunluk: [['I wanted some cake, but there was none left.', 'Pasta istedim ama hiç kalmamıştı.']], kariyer: [['None of the printers work.', 'Yazıcıların hiçbiri çalışmıyor.']] },
        { ad: 'nobody, no one', ac: 'Fiil olumlu ve tekil.', gunluk: [['Nobody told me!', 'Kimse bana söylemedi!'], ['Nobody cooks like my mother.', 'Kimse annem gibi yemek yapamaz.']], kariyer: [['No one’s at reception.', 'Danışmada kimse yok.']] },
        { ad: 'nothing', ac: 'Kısa cevaplarda çok yaşar.', gunluk: [['“What’s wrong?” “Nothing.”', '“Neyin var?” “Hiçbir şey.”']], kariyer: [['There’s nothing in the contract about holidays.', 'Sözleşmede tatille ilgili hiçbir şey yok.']] },
        { ad: 'nowhere', ac: '“Hiçbir yer” demek. Olumsuzluğu kendi taşır, yanındaki fiil olumlu kalır.', gunluk: [['There’s nowhere to sit.', 'Oturacak yer yok.'], ['The cat was nowhere in the house.', 'Kedi evin hiçbir yerinde yoktu.']], kariyer: [['This plan is going nowhere.', 'Bu plan hiçbir yere varmıyor.']] }
      ],
      yazim: [
        ['no one', 'İki ayrı kelime yazılır. nobody ise bitişik.'],
        ['none', '“nan” diye okunur, “non” değil. one da “van” gibi.']
      ],
      tuzaklar: [
        { yanlis: 'Nobody didn’t come.', dogru: 'Nobody came.', neden: '“Kimse gelmedi”de iki olumsuz var. {Nobody} olumsuzu taşıdı bile, fiil olumlu kalır.' },
        { yanlis: 'I didn’t eat nothing.', dogru: 'I didn’t eat anything.', neden: '“Hiçbir şey yemedim”i kelime kelime kurunca iki olumsuz çıkar. Birini seç: {ate nothing} ya da {didn’t eat anything}.' },
        { yanlis: 'There’s none milk.', dogru: 'There’s no milk.', neden: 'Türkçede “hiç” tek kelime. İngilizcede isimden önce {no}, tek başına {none}.' },
        { yanlis: 'No of my friends drive.', dogru: 'None of my friends drive.', neden: '“Hiçbiri” için {of} gerekir, {of} önünde de {none} durur.' },
        { yanlis: 'Anybody came to the party.', dogru: 'Nobody came to the party.', neden: '{anybody} olumsuzu kendi başına taşımaz. Cümle başında “kimse” {nobody} olur.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'There’s nothing on TV tonight.', durum: 'Nora kumandayı koltuğa attı. Ne dedi?', secenekTr: true,
        secenek: ['Bu akşam televizyonda izlenecek bir şey yok.', ['Televizyonun üstünde hiçbir şey yok.', '{on TV} kalıbı “televizyonda, yayında” demek. Alet {the TV} olurdu.'], ['Bu akşam televizyonda güzel bir şey var.', '{nothing} duydun: hiçbir şey.']],
        tr: 'Bu akşam televizyonda hiçbir şey yok.', neden: '{There’s nothing}: olumsuzluk tek kelimede, fiil olumlu.', ipucu: ['{nothing}: {no} + {thing}.', 'Kumandayı neden attı sence?'] },
      { id: 'n2', tur: 'sec', durum: 'Kahvaltı hazırlıyorsun, sepet boş, fırın kapalı.', cumle: 'Bad news. There’s ___ bread.',
        secenek: ['no', ['none', 'Arkasında isim var: {no bread}. {none} tek başına durur.'], ['not', 'İsimden önce {no} gelir: {no bread}.']],
        tr: 'Kötü haber. Ekmek yok.', neden: 'Sepet boş, hiç ekmek yok. {no} ismin hemen önüne gelir ve olumsuzluğu tek başına taşır.', ipucu: ['Boşluğun hemen arkasında bir isim var.', '{None} tek başına yaşar.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'body', fiil: '? + body', durum: 'Kapıyı açtın, sokak bomboş. Zile basıp kaçmışlar.', cumle: 'That’s strange. There’s ___ here.', cevap: ['nobody', 'no one'],
        tani: { anybody: '{There’s} olumlu, olumsuzu kelime taşımalı: {nobody}.', somebody: 'Sokak bomboş: {nobody}.', none: 'Kişi için {nobody}. {none} neyin hiçi olduğu belliyken gelir.', nothing: 'Bir kişi bekliyordun: {nobody}.', 'no body': 'Tek kelime: {nobody}.' },
        tr: 'Tuhaf. Burada kimse yok.', neden: 'Fiil olumlu, olumsuzu {nobody} taşıyor.', ipucu: ['Cümlede {not} yok. Olumsuzu kim taşıyacak?', '{no} + “beden, kişi”.'] },
      { id: 'n4', tur: 'diz', durum: 'Ali doğum günü mumlarını tek başına üflüyor, masada on boş sandalye.', tr: 'Partime kimse gelmedi.', parca: ['Nobody', 'came', 'to', 'my party.'], sahte: ['didn’t come', 'Anybody'],
        neden: 'Tek olumsuz: {Nobody}. Fiil olumlu kalır.', ipucu: ['Türkçede iki olumsuz var. İngilizcede kaç tane?', '“Kimse” cümleyi başlatıyor.'] },
      { id: 'n5', tur: 'sec', durum: 'Sam sepeti salladı, ses yok. Annesi mutfaktan soruyor: “How many eggs have we got?”', cumle: '___! Were we going to make a cake?',
        secenek: ['None', ['No', 'Tek başına “hiç”: {None}. {No} soruya “hayır” olurdu.'], ['Nobody', 'Yumurta kişi değil: {None}.']],
        tr: 'Hiç! Pasta mı yapacaktık?', neden: '“Kaç tane?” sorusunun cevabı sıfırsa {None}.', ipucu: ['Soru sayı istiyor: {How many}.', 'Cevap tek başına duruyor, arkasında isim yok.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'thing', fiil: 'say / ? + thing', durum: 'Vazo kırıldı, kedi masada, annenin gözleri önce sende, sonra kedide. Ağzını açmadın.', cumle: 'I ___. The cat looked guilty enough.', cevap: ['said nothing', 'didn’t say anything'],
        tani: { 'did not say nothing': 'İki olumsuz yan yana: {said nothing} ya da {didn’t say anything}.', 'said anything': 'Olumsuzluk eksik: {said nothing}.', 'say nothing': 'Geçmişte oldu: {said nothing}.', 'said none': '“Hiçbir şey”: {said nothing}.' },
        tr: 'Hiçbir şey söylemedim. Kedi yeterince suçlu görünüyordu.', neden: '{said nothing = didn’t say anything}. İkisinden biri.', ipucu: ['İki yol var, ama tek olumsuzla.', '{say} fiilinin geçmişi ne?'] },
      { id: 'n7', tur: 'sec', durum: 'Dört arkadaş göl kıyısında. Kayığın dibinden su giriyor.', cumle: '___ of us can swim!',
        secenek: ['None', ['No', '{of} önünde {none} durur: {None of us}.'], ['Nobody', '{nobody} yanında {of} gelmez: {None of us}.']],
        tr: 'Hiçbirimiz yüzme bilmiyoruz!', neden: '“Hiçbirimiz”: {none of us}. Fiil olumlu.', ipucu: ['Arkasından {of} geliyor.', '“Hiçbirimiz” dört kişilik bir gruptan söz ediyor.'] },
      { id: 'n8', tur: 'diz', durum: 'Sinemaya son giren sizsiniz. Mina ışıkta gözlerini kısıyor.', tr: 'Oturacak yer yok!', parca: ['There’s', 'nowhere', 'to', 'sit!'], sahte: ['anywhere', 'isn’t'],
        neden: '“Hiçbir yer”: {nowhere}. Fiil olumlu: {There’s}.', ipucu: ['{There’s} olumlu. Olumsuzu hangi kelime taşıyor?', '{nowhere} + {to} + fiil.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'know', fiil: 'nobody / know', durum: 'Sınıfta sessizlik. Öğretmen tahtadaki soruyu gösteriyor, herkes ayakkabısına bakıyor.', diyalog: [['Öğretmen', 'So, what’s the answer?'], ['Deniz', 'I think ___, sir.']], cevap: ['nobody knows', 'no one knows'],
        tani: { 'nobody does not know': 'Tek olumsuz yeter: {nobody knows}.', 'nobody know': '{nobody} tekil çekilir: {nobody knows}.', 'anybody does not know': 'Cümle başında “kimse” {nobody}: {nobody knows}.', 'nobody is knowing': '{know} bir durum fiili: {nobody knows}.' },
        tr: 'Sanırım kimse bilmiyor hocam.', neden: '{nobody} olumsuzu taşır, fiil olumlu ve tekil: {knows}.', ipucu: ['{nobody} + olumlu fiil. Tekil mi, çoğul mu?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu asansörün önünde şikâyet ediyor.', diyalog: [['Ali', 'I’ve got no friends here.'], ['Ece', 'None of my friends live here.']],
        secenek: ['Ali’nin burada arkadaşı yok. Ece’nin arkadaşları var ama başka yerde yaşıyorlar.', ['Ece’nin hiç arkadaşı yok. Ali’nin arkadaşları başka yerde yaşıyor.', '{None of my friends}: arkadaşları var. Bunu söyleyen Ece.'], ['İkisinin de hiç arkadaşı yok.', 'Ece {my friends} dedi: arkadaşları var, burada değiller.']],
        tr: 'Ali: Burada hiç arkadaşım yok. Ece: Arkadaşlarımın hiçbiri burada yaşamıyor.', neden: '{no friends}: sıfır arkadaş. {none of my friends}: var olan gruptan hiçbiri.', ipucu: ['{my friends} diyen birinin arkadaşı var mıdır?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'none', fiil: '? / of / my / sock', durum: 'Ablan yatağın üstüne bir çorap dağı yığmış, elinde iki farklı renk.', diyalog: [['Sen', 'What are you looking for?'], ['Ablan', 'Two that match! ___ have a partner!']], cevap: ['None of my socks'],
        tani: { 'no of my socks': '{of} önünde {none} durur: {None of my socks}.', 'none my socks': 'Araya {of} girer: {None of my socks}.', 'none of socks': '{none of} ardından {my, the, these}: {None of my socks}.', 'none of my sock': 'Bir dağ çorap, çoğul: {socks}.' },
        tr: 'Eşi olan iki tane! Çoraplarımın hiçbirinin eşi yok!', neden: '{none of} + {my} + çoğul isim. Fiil olumlu: {have}.', ipucu: ['“Hiçbiri” + {of} + “benim” + çoğul isim.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sana dün geceki partiyi soruyor. Tam bir felaketti: kim gelmedi, ne yoktu, ne olmadı?', diyalog: [['Nora', 'How was the party? Tell me everything!'], ['Sen', '...']],
        olcut: ['{nobody} ya da {nothing}, olumlu fiille.', '{no} + isim en az iki kez.', 'Bir {none} ya da {none of}.'], ornek: 'Awful! Nobody danced because there was no music. The host forgot the drinks, so there was nothing to drink except olive water. None of the lights worked. There were ten chairs, and none of them had four legs. At nine a man came in with a cake. Nobody knew him! He was at the wrong party, but he stayed.' },
      { id: 'o5', tur: 'sec', durum: 'Gözlükçü harf tablosunu gösterdi. Sen gözlerini kısıp duvara baktın.', diyalog: [['Doktor', 'What can you see?'], ['Sen', '___. Is there a board?']],
        secenek: ['Nothing', ['Anything', 'Tek başına “hiçbir şey” {Nothing}. {Anything} olumsuzu taşımaz.'], ['None', 'Neyin hiçi olduğu belli değil: {Nothing}.']],
        tr: 'Hiçbir şey. Orada tahta mı var?', neden: 'Kısa cevapta olumsuzu kelimenin kendisi taşır: {Nothing}.', ipucu: ['Cevap tek kelime. Olumsuzu kendi içinde taşımalı.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'idea', fiil: 'have / ? / idea', durum: 'Üç saattir yürüyorsunuz, tabela yok, telefon çekmiyor.', diyalog: [['Kerem', 'Where are we?'], ['Mina', 'I ___. But that tree looks familiar.']], cevap: ['have no idea', 'have got no idea'],
        tani: { 'have none idea': 'Arkasında isim var: {have no idea}.', 'do not have no idea': 'Tek olumsuz yeter: {have no idea}.', 'have not idea': 'İsimden önce {no}: {have no idea}.', 'do not have any idea': 'Anlamı aynı. Burada kısa yol: {have no idea}.', 'have no ideas': 'Kalıp tekil: {have no idea}.' },
        tr: 'Hiçbir fikrim yok. Ama şu ağaç tanıdık geliyor.', neden: '{I have no idea}: “hiçbir fikrim yok, bilmiyorum”.', ipucu: ['“Hiçbir fikrim yok”: {have} + ? + {idea}.'] },
      { id: 'o7', tur: 'diz', durum: 'Kapıcı elinde liste, sigorta odasından geliyor.', tr: 'Işıkların hiçbiri çalışmıyor.', parca: ['None', 'of', 'the lights', 'are working.'], sahte: ['No', 'aren’t working.'],
        neden: '{None of} olumsuzu taşır, fiil olumlu.', ipucu: ['“Hiçbiri” olumsuz. Fiilin de olumsuz olması gerekir mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Uyandın ve dünyada kimse yok. Sokaklar boş, telefonlar susmuş. Neler yok, ne yapıyorsun, sonunda ne buluyorsun?',
        olcut: ['En az üç {nobody / nothing / nowhere}, olumlu fiille.', 'En az iki {no} + isim.', 'Bir {none} ya da {none of}.'], ornek: 'I opened my window, and there was no noise. Nobody was in the street. There were no cars, no birds and no neighbour with a trumpet. I called all my friends, but none of them answered. I had nothing to do, so I drove a bus. There was nowhere to go, but I stopped at every station. In the afternoon I found a note on the bakery door. It said, “Gone to the beach. Everybody’s here. Nobody told you?”' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir otelden ya da pansiyondan döndün. Odada nelerin olmadığını anlatan kibar ama açık bir şikâyet yaz.', kariyer: 'Yeni ofise taşındınız. Nelerin olmadığını anlatan kibar ama açık bir e-posta yaz.',
        olcut: ['{There was / were no} + isim en az iki kez.', '{none of the ...} bir kez.', 'Çift olumsuz yok.'], ornek: 'Hello, we moved in on Monday, and we have a few problems. There’s no light in the kitchen, and there are no chairs in the meeting room. None of the windows open. Nobody has given us the key to the bathroom, so we use the cafe next door. I called you twice, but nobody answered. We don’t need anything special. A door would be nice.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: '“Kimse” adında bir adam var: {Mr Nobody}. Kapıyı kim çaldı? {Nobody!} Bu adın başına açtığı bir günü anlat.',
        olcut: ['{Nobody} hem ad hem “kimse” olarak.', 'Fiiller olumlu.', 'Bir {nothing} ya da {no} + isim.'], ornek: 'Mr Nobody went to the doctor. “Who’s next?” asked the nurse. “Nobody,” he said. “Great,” she said, “I can have lunch.” At the restaurant the waiter wrote, “Nobody ordered soup,” so he got nothing. In the evening somebody stole his bike. The police asked, “Who saw the thief?” “Nobody did!” he shouted. They closed the case. On his birthday there was one card on the table. It said, “Nobody remembered.” He had written it himself.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tabelalarda {No smoking, No entry}, filmlerde {Nobody moves!}, sohbetlerde {no problem} geçer. Üç örnek bul ya da hatırla. Olumsuzu hangi kelime taşıyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Olumsuzu taşıyan kelimeyi gösterdim.', 'Kendi tabelamı yazdım.'], ornek: 'On the train there’s a sign: No smoking. “No” carries the negative. In a film the thief says: Nobody moves! The verb is positive. My friends always write: No problem. My sign for my room: No shoes, no phones, no questions before nine.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Nobody ___ me about the meeting!', secenek: ['told', ['didn’t tell', '{Nobody} zaten olumsuz, fiil olumlu kalır: {told}.'], ['tell', 'Geçmişte oldu ve özne tekil: {told}.']], tr: 'Toplantıyı bana kimse söylemedi!', neden: '{Nobody} olumsuzu tek başına taşır, ikincisi fazla.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'none', fiil: '? / of', cumle: 'I bought six eggs, but ___ them got home alive.', cevap: ['none of'], tani: { 'no of': '{of} önünde {none} durur: {none of them}.', none: '{them} önünde {of} gerekir: {none of them}.', 'nobody of': 'Yumurta kişi değil, üstelik {of} önünde {none} durur.', 'not of': '“Hiçbiri”: {none of them}.' }, tr: 'Altı yumurta aldım ama hiçbiri eve sağ varamadı.', neden: '“Hiçbiri”: {none of} + {them, us, my ...}.' },
      { id: 'h3', tur: 'sec', cumle: 'I looked for my keys, but they were ___.', secenek: ['nowhere', ['anywhere', '{were} olumlu, olumsuzu kelime taşımalı: {nowhere}.'], ['no place where', 'Tek kelime yeter: {nowhere}.']], tr: 'Anahtarlarımı aradım ama hiçbir yerde yoktu.', neden: '“Hiçbir yerde”: olumlu fiille {nowhere}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'time', fiil: '? / time', cumle: 'Hurry! There’s ___ for breakfast. The bus is here!', cevap: ['no time', 'no more time'], tani: { 'none time': 'Arkasında isim var: {no time}.', 'not time': 'İsimden önce {no}: {no time}.', 'any time': '{There’s} olumlu, olumsuzu {no} taşır: {no time}.' }, tr: 'Acele et! Kahvaltıya vakit yok. Otobüs geldi!', neden: '{There’s no time = There isn’t any time}.' },
      { id: 'h5', tur: 'sec', cumle: 'Nobody finished ___ soup. It was too salty.', secenek: ['their', ['they', 'Arkasında isim var, iyelik gerekir: {their soup}.'], ['theirs', 'Arkasında {soup} var. {theirs} tek başına durur.']], tr: 'Kimse çorbasını bitirmedi. Çok tuzluydu.', neden: 'Kim olduğu belli değilse zamir {they, their}: {nobody ... their}.' },
      { id: 'h6', tur: 'diz', tr: 'Dün gece hiçbir şey olmadı.', parca: ['Nothing', 'happened', 'last', 'night.'], sahte: ['didn’t happen', 'Anything'], neden: '{Nothing} olumsuzu taşır, fiil olumlu: {happened}.' }
    ],

    uret: [
      function () {
        var o = al(NO), y = /^N/.test(o[1]) ? 'Nobody' : 'not';
        return { tur: 'sec', cumle: o[0] + '___' + o[3], secenek: [o[1], [o[2], o[5] + ': {' + o[1] + '}.'], [y, y === 'not' ? 'İsimden önce {no}, tek başına {none}: {' + o[1] + '}.' : 'Bir kişiden söz edilmiyor ve {of} almaz: {' + o[1] + '}.']], tr: o[4], neden: o[5] + ': {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec(HIC);
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: '? + ' + o[2], tani: o[3], cumle: o[0], cevap: o[1], tr: o[4], neden: 'Cümlede başka olumsuz yok, {' + o[1][0] + '} onu tek başına taşıyor.' };
      },
      function () {
        var o = R.sec(TEK);
        return { tur: 'sec', cumle: o[0] + '___' + o[4], secenek: [o[1], [o[2], 'İki olumsuz yan yana gelmiş. Biri yeter: {' + o[1] + '}.'], [o[3], 'Olumsuzu tek bir kelime taşır: {' + o[1] + '}.']], tr: o[5], neden: 'Türkçede iki olumsuz, İngilizcede tek olumsuz.' };
      }
    ]
  });
})();
