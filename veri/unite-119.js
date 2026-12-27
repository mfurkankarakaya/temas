/* Ünite 119: during, for, while (sırasında; ne kadar süre; -ken) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var HANGI = {
    gunluk: [['I fell asleep ', 'during', 'while', '{while} cümle ister. {the film} bir isim: {during}.', 'for', '{for} ne kadar sürdüğünü söyler. “Sırasında”: {during}.', ' the film.', 'Film sırasında uyuyakaldım.'], ['We talked ', 'for', 'during', '{during} “ne zaman” der. Süre: {for three hours}.', 'while', '{while} cümle ister. Süre: {for}.', ' three hours.', 'Üç saat konuştuk.'], ['Somebody called ', 'while', 'during', '{during} isim ister. Arkada tam cümle var: {while}.', 'for', '{for} süre söyler. Arkada tam cümle var: {while}.', ' you were out.', 'Sen dışarıdayken biri aradı.'], ['It snowed ', 'for', 'while', '{while} cümle ister. Süre: {for two days}.', 'during', '{during} “ne zaman” der. Kaç gün: {for}.', ' two days without stopping.', 'İki gün durmadan kar yağdı.']],
    kariyer: [['Please turn off your phone ', 'during', 'while', '{while} cümle ister. {the meeting} bir isim: {during}.', 'for', '{for} ne kadar sürdüğünü söyler: {for an hour}. “Sırasında”: {during}.', ' the meeting.', 'Lütfen toplantı sırasında telefonunuzu kapatın.'], ['She worked here ', 'for', 'during', '{during} “ne zaman” der. Kaç yıl: {for}.', 'while', '{while} cümle ister. Kaç yıl: {for}.', ' ten years.', 'On yıl burada çalıştı.'], ['I’ll answer emails ', 'while', 'during', '{during} isim ister. Arkada tam cümle var: {while}.', 'for', '{for} süre söyler. Arkada tam cümle var: {while}.', ' you’re in the meeting.', 'Sen toplantıdayken ben e-postalara cevap veririm.'], ['The lights went out ', 'during', 'while', '{while} cümle ister. {lunch} bir isim: {during}.', 'for', '{for lunch} “öğle yemeği için” olurdu. “Sırasında”: {during}.', ' lunch.', 'Öğle yemeği sırasında ışıklar söndü.']]
  };
  /* [cümle başı, fiil, cevap, sapma, neden, devam, TR] while + cümle */
  var WHILE = [['We’ll clean the kitchen while you ', 'sleep', ['sleep', 'are asleep', 'are sleeping'], 'will sleep', '{while} arkasında {will} gelmez: {sleep}.', '.', 'Sen uyurken mutfağı temizleriz.'], ['I read two books while I ', 'be / ill', 'was ill', 'am ill', 'Hikâye geçmişte: {was ill}.', '.', 'Hastayken iki kitap okudum.'], ['Can you hold this while I ', 'open / the door', 'open the door', 'will open the door', '{while} arkasında {will} gelmez: {open the door}.', '?', 'Ben kapıyı açarken bunu tutar mısın?'], ['She broke her arm while she ', 'climb / a tree', 'was climbing a tree', 'is climbing a tree', 'Hikâye geçmişte: {was climbing}.', '.', 'Ağaca tırmanırken kolunu kırdı.'], ['Nobody spoke while we ', 'eat', ['were eating', 'ate'], 'are eating', 'Hikâye geçmişte: {were eating}.', '.', 'Yemek yerken kimse konuşmadı.']];
  /* [while cümlesi, cümle başı, cevap, fiil, sapma, neden, devam, TR] isimle söyle */
  var ISIM = [['We met while we were on holiday.', 'We met ', ['during the holiday', 'during our holiday'], 'during / holiday', 'during we were on holiday', '{during} yalnızca isim alır: {during the holiday}.', '.', 'Tatil sırasında tanıştık.'], ['I felt ill while I was flying.', 'I felt ill ', 'during the flight', 'during / flight', 'while the flight', '{while} cümle ister. İsimle {during the flight}.', '.', 'Uçuş sırasında fenalaştım.'], ['He cried while he was watching the film.', 'He cried ', 'during the film', 'during / film', 'while the film', '{while} cümle ister. İsimle {during the film}.', '.', 'Film sırasında ağladı.'], ['The baby slept while they were getting married.', 'The baby slept ', 'during the wedding', 'during / wedding', 'while the wedding', '{while} cümle ister. İsimle {during the wedding}.', '.', 'Düğün sırasında bebek uyudu.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 119,
    slogan: 'Film sırasında, iki saat boyunca',
    kesif: {
      tur: 'sinif',
      giris: 'Üç soru, üç kelime. **Ne zaman?** diyorsan ve elinde bir isim varsa bir, tam cümle varsa başka. **Ne kadar süre?** diyorsan üçüncüsü.',
      soru: 'Hangi kelime ister?',
      etiketler: [['during', 'during'], ['for', 'for'], ['while', 'while']],
      maddeler: [
        { f: '... the match', tr: 'maç sırasında', k: 'during', cumle: 'I ate a lot of nuts during the match.', ipucu: 'the match: olayın adı.' },
        { f: '... two hours', tr: 'iki saat boyunca', k: 'for', cumle: 'We waited for two hours.', ipucu: 'Bir ölçü: kaç saat?' },
        { f: '... we were waiting', tr: 'beklerken', k: 'while', cumle: 'It started to rain while we were waiting.', ipucu: 'Özne ve fiil var.' },
        { f: '... the night', tr: 'gece sırasında', k: 'during', cumle: 'Somebody moved my car during the night.', ipucu: 'the night: bir zaman diliminin adı.' },
        { f: '... a week', tr: 'bir hafta boyunca', k: 'for', cumle: 'She stayed with us for a week.', ipucu: 'Ne kadar kaldı?' },
        { f: '... I was cooking', tr: 'ben yemek yaparken', k: 'while', cumle: 'The cat stole the fish while I was cooking.', ipucu: 'Özne ve fiil var.' }
      ],
      sonuc: '{during} + olayın adı: “sırasında”. {for} + süre: “boyunca, -dır”. {while} + cümle: “-ken”. Türkçedeki “iki saat **sırasında**” diye bir şey yok, İngilizcede de yok.'
    },
    ogren: {
      sezdir: 'Sinemada uyudun. Biri soruyor: “Ne zaman?” “Film **sırasında**.” “Ne kadar?” “Kırk dakika.” “Peki ben ne yaptım?” “Sen mısır yer**ken** ben horladım.” Üç cevap, üç ayrı kelime: {during the film, for forty minutes, while you were eating}. Türkçede ek ve kelime karışık, İngilizcede her biri tek bir takım arkadaşı ister.',
      mantik: [
        '{during} bir **isim** alır ve “ne zaman” der: {during the film, during the night, during the war}. {for} bir **süre** alır ve “ne kadar” der: {for ten minutes, for a week, for ages}. “Üç gün boyunca” derken {during three days} değil {for three days}.',
        '{while} bir **cümle** alır: {while I was sleeping}. Gelecekten söz ederken arkasında {will} yok: {I’ll cook while you rest}. Bazen iki işi karşılaştırır: {I like coffee, while my sister likes tea}. {during} ile {while} aynı anı anlatır, farkı arkasındaki parça belirler.'
      ],
      kurulum: [
        ['Olayın adı', 'He slept during the concert.', 'during + isim'],
        ['Süre', 'He slept for an hour.', 'for + süre'],
        ['Cümle', 'He slept while we were driving.', 'while + özne + fiil'],
        ['Gelecek', 'I’ll wait while you get ready.', 'while + geniş zaman'],
        ['Aynı an, iki yol', 'during the flight = while I was flying', 'isim ya da cümle']
      ],
      kullanim: [
        { ad: 'Hikâyenin zamanı', ac: '“Ne zaman?” sorusunun cevabı. {during} yanına bir olayın adını alır.', gunluk: [['We met during the war.', 'Savaş sırasında tanıştık.']], kariyer: [['Two people left during my talk.', 'Konuşmam sırasında iki kişi çıktı.']] },
        { ad: 'Ne kadar sürdü?', ac: '“Ne kadar?” sorusunun cevabı. {for} yanına sayılabilen bir süre alır.', gunluk: [['I’ve been awake for twenty hours.', 'Yirmi saattir uyanığım.']], kariyer: [['We talked for five minutes.', 'Beş dakika konuştuk.']] },
        { ad: 'İki iş bir arada', ac: 'İki iş aynı anda sürüyor. {while} yanına özneli, fiilli bir cümle alır.', gunluk: [['Don’t talk while you’re eating.', 'Yemek yerken konuşma.']], kariyer: [['I’ll book the room while you call them.', 'Sen onları ararken ben odayı ayırtırım.']] },
        { ad: 'Yardım istemek', ac: '{while} + geniş zaman.', gunluk: [['Can you watch him while I shower?', 'Ben duş alırken ona bakar mısın?']], kariyer: [['Could you wait here while I check?', 'Ben bakarken burada bekler misiniz?']] },
        { ad: 'Karşıtlık', ac: 'Zaman değil, iki tarafı karşı karşıya koyuyor: “oysa, ise”.', gunluk: [['He loves the city, while I love the sea.', 'O şehri sever, ben denizi.']], kariyer: [['Sales went up, while costs stayed the same.', 'Satışlar arttı, giderler ise aynı kaldı.']] }
      ],
      yazim: [
        ['for a while', '“Bir süre”: while burada isim olmuş. I rested for a while.'],
        ['during', 'Okunuşu “cyuring” ya da “duuring”. Sonundaki -ing ek değil.']
      ],
      tuzaklar: [
        { yanlis: 'I lived there during three years.', dogru: 'I lived there for three years.', neden: '“Üç yıl boyunca” süre: {for}. {during} “hangi olayda?” diye sorar.' },
        { yanlis: 'She called while the dinner.', dogru: 'She called during the dinner.', neden: '“Yemek sırasında” bir isim. {while} arkasına özne ve fiil ister: {while we were having dinner}.' },
        { yanlis: 'During I was working, he slept.', dogru: 'While I was working, he slept.', neden: '“Ben çalışır-ken”: cümle var. {during} yalnızca isimle.' },
        { yanlis: 'I’ll cook while you will rest.', dogru: 'I’ll cook while you rest.', neden: 'Gelecek ana cümlede kalır. {while} arkasında {if, when} gibi geniş zaman.' },
        { yanlis: 'I waited since two hours.', dogru: 'I waited for two hours.', neden: '“İki saattir”deki “-dır” {since} çağırıyor. {since} başlangıç noktası, süre için {for}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I slept during the whole film.', durum: 'Sinemadan çıktınız. Mina herkesin yorumunu dinliyor, sıra ona geldi. Ne dedi?', secenekTr: true,
        secenek: ['Bütün film boyunca uyudum.', ['Filmden sonra uyudum.', 'Sonra {after} olurdu. {during}: “sırasında”.'], ['Film yüzünden uyuyamadım.', '{I slept}: uyumuş. Yorumu da bu yüzden yok!']],
        tr: 'Bütün film boyunca uyudum.', neden: '{during} + olayın adı: “sırasında”. {whole} hepsini kapsıyor.', ipucu: ['{during} “ne zaman”a cevap verir.', '{the film} bir isim.'] },
      { id: 'n2', tur: 'sec', durum: 'Kapı eşiğinde komşunla ayaküstü lafa daldın. Döndüğünde çayın buz gibi.', cumle: 'We talked ___ two hours!',
        secenek: ['for', ['during', 'İki saat bir süre: “ne kadar?” {for}. {during} olay adı ister.'], ['while', '{while} özne ve fiil ister. Süre: {for}.']],
        tr: 'İki saat konuştuk!', neden: '{two hours} bir ölçü: “ne kadar sürdü?” sorusuna {for} cevap verir.', ipucu: ['{two hours} bir olay mı, bir ölçü mü?', '“Ne kadar süre?” sorusunun kelimesi.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'sleep', fiil: 'while / I / sleep', durum: 'Sabah uyandın, buzdolabı boş, kardeşin suçlu suçlu bakıyor.', cumle: 'Somebody ate everything ___!', cevap: ['while I was sleeping', 'while I was asleep', 'while I slept', 'as I was sleeping'],
        tani: { 'during i was sleeping': '{during} isim ister. Arkada cümle var: {while I was sleeping}.', 'while i am sleeping': 'Hikâye dün gecede: {was sleeping}.', 'during my sleep': 'Anlaşılır ama burada {while} ile kur: {while I was sleeping}.', 'while sleeping': 'Uyuyan sensin, yiyen başkası! {while I was sleeping}.' },
        tr: 'Ben uyurken biri her şeyi yemiş!', neden: 'Yemek, sen uyurken bitti. Arkada özne ve fiil varsa {during} değil {while} gelir.', ipucu: ['“Ben uyur-ken”: özne ve fiil.', 'Hikâye dün gece, süren bir iş.'] },
      { id: 'n4', tur: 'diz', durum: 'Ustaya sesleniyorsun. O tavanda, sen merdivenin altındasın.', tr: 'Sen onu tamir ederken ben merdiveni tutarım.', parca: ['I’ll hold', 'the ladder', 'while', 'you fix it.'], sahte: ['during', 'you’ll fix it.'], alternatif: ['While you fix it, I’ll hold the ladder.'],
        neden: '{while} + geniş zaman: gelecekte iki iş bir arada.', ipucu: ['“Tamir eder-ken”: cümle.', '{will} yalnızca ana yarıda.'] },
      { id: 'n5', tur: 'sec', durum: 'Düğün salonunun önü. Herkes el sallıyor, sen ıslaksın.', cumle: 'It started raining ___ the wedding!',
        secenek: ['during', ['while', '{while} özne ve fiil ister: {while they were getting married}. Arkada isim var: {during}.'], ['for', '{for} süre söyler. Olay adı: {during}.']],
        tr: 'Düğün sırasında yağmur başladı!', neden: '{the wedding} bir isim, içinde fiil yok. Bir olayın adından önce {while} değil {during} gelir.', ipucu: ['{the wedding}: isim mi, cümle mi, süre mi?', '“Sırasında”.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'for', fiil: 'for / a week', durum: 'Doktor diz filmine baktı, reçeteyi uzattı.', cumle: 'Don’t run ___, please.', cevap: ['for a week', 'for at least a week', 'for one week'],
        tani: { 'during a week': 'Bir süre: {for a week}.', 'since a week': '{since} başlangıç noktası ister: {for a week}.', 'while a week': '{while} cümle ister: {for a week}.', 'a week': '“Bir hafta boyunca”: {for} de gerekir.' },
        tr: 'Lütfen bir hafta koşma.', neden: 'Koşmama süresi bir hafta: ölçünün önünde {for}.', ipucu: ['“Bir hafta boyunca”: ne kadar süre?', '{for} + ölçü.'] },
      { id: 'n7', tur: 'sec', durum: 'Kursa yeni başlayan Deniz sıkılmış gibi görünüyor.', cumle: 'She drew cats ___ the teacher was talking.',
        secenek: ['while', ['during', '{during} isim ister: {during the lesson}. Arkada cümle var: {while}.'], ['for', '{for} süre söyler. Arkada cümle var: {while}.']],
        tr: 'Öğretmen konuşurken kedi çizdi.', neden: 'Arkada bir cümle başlıyor: {the teacher was talking}. {during} yalnızca isim alır, cümleye {while} yakışır.', ipucu: ['{the teacher was talking}: özne ve fiil var.', '“-ken”.'] },
      { id: 'n8', tur: 'diz', durum: 'Uzun uçuştan sonra Ali’nin gözleri kapanıyor.', tr: 'Uçuş sırasında altı film izledim.', parca: ['I watched', 'six films', 'during', 'the flight.'], sahte: ['while', 'for'],
        neden: 'Olayın adı: {during the flight}. Cümle olsaydı {while I was flying}.', ipucu: ['{the flight} bir isim.', '“Sırasında”.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'for', fiil: 'for / hour', durum: 'Kahve bitmiş, telefonun şarjı da. Nora sonunda kapıda.', diyalog: [['Nora', 'Have you been here long?'], ['Sen', '___! Where were you?']], cevap: ['For an hour', 'For over an hour', 'For more than an hour'],
        tani: { 'during an hour': 'Süre: {For an hour}.', 'since an hour': '{since} başlangıç noktası ister: {For an hour}.', 'for a hour': '{h} okunmaz, sesli başlar: {an hour}.', 'an hour': 'Cevap da {for} ister: {For an hour}.' },
        tr: 'Bir saattir! Neredeydin?', neden: '“Bir saattir” ne kadar beklediğini söylüyor. Süreyi {for} ölçer; {during} yanına bir olayın adı gelir.', ipucu: ['{Have you been ... long?} süre sorar. Cevabı süre.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı geceyi anlatıyor.', diyalog: [['Ali', 'I read during the night.'], ['Nora', 'I read for the whole night.']],
        secenek: ['Ali gecenin bir bölümünde okumuş, Nora sabaha kadar.', ['Nora gecenin bir bölümünde okumuş, Ali sabaha kadar.', '{for the whole night}: bütün gece boyunca. Bunu söyleyen Nora.'], ['İkisi de gece hiç uyumamış.', 'Ali’nin {during the night} dediği “gecenin bir vakti” olabilir.']],
        tr: 'Ali: Geceleyin okudum. Nora: Bütün gece okudum.', neden: '{during} zamanı gösterir, {for} ne kadar sürdüğünü.', ipucu: ['Hangisi sürenin tamamını söylüyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'wait', fiil: 'while / you / wait', durum: 'Kahveci sana koltuk gösteriyor, makine homurdanıyor.', diyalog: [['Kahveci', 'It’ll take five minutes. Would you like a biscuit ___?'], ['Sen', 'I’d like three, please.']], cevap: ['while you wait', 'while you’re waiting', 'while you are waiting'],
        tani: { 'while you will wait': '{while} arkasında {will} gelmez: {while you wait}.', 'during you wait': '{during} isim ister: {while you wait}.', 'while waiting': '“Siz beklerken”: {while you wait}.', 'when you wait': '“Bekler-ken”, süren bir iş: {while you wait}.' },
        tr: 'Beş dakika sürer. Beklerken bir bisküvi ister misiniz?', neden: '{while} + geniş zaman: gelecekteki bekleyiş.', ipucu: ['“Siz bekler-ken”: özne ve fiil. {will} yok.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora uçakta geçen on saatini anlattırıyor: kim ne yaparken ne oldu, ne kadar sürdü? Sen de ona sor.', diyalog: [['Nora', 'Ten hours! What did you do?'], ['Sen', '...']],
        olcut: ['Bir {during} + isim.', 'Bir {for} + süre.', 'İki {while} + cümle.'], ornek: 'I slept for twenty minutes. A baby cried during lunch. While I was eating, the plane jumped, and my soup went onto the man next to me. While he was cleaning his shirt, I ate his bread. I watched a film for three hours, but it only had two hours in it. Nobody spoke during the landing. How long have you ever sat in a plane? Did you sleep?' },
      { id: 'o5', tur: 'sec', durum: 'Telefonda sessizlik oldu. Kerem önemli bir şey anlatacaktı.', diyalog: [['Ece', 'Hello? Are you still there?'], ['Kerem', 'Sorry! A bee came in ___ I was talking.']],
        secenek: ['while', ['during', '{during} isim ister: {during the call}. Arkada cümle var: {while}.'], ['since', '{since} başlangıç söyler. İki iş bir arada: {while}.']],
        tr: 'Kusura bakma! Konuşurken içeri bir arı girdi.', neden: 'Süren iş + araya giren an: {while I was talking}.', ipucu: ['{I was talking}: cümle, süren iş.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'during', fiil: 'during / war', durum: 'Ninenin sandığındaki mektuplar 1942’den. Sen okuyorsun, annen fısıldıyor.', diyalog: [['Ada', 'When did he write them?'], ['Anne', '___. He was a soldier.']], cevap: ['During the war'],
        tani: { 'while the war': 'Bir isim: {During the war}.', 'for the war': '“Savaş sırasında” zaman: {During the war}.', 'during war': 'Belli bir savaş: {the war}.', 'in the war': 'Bu da olur. Burada {during} ile: {During the war}.' },
        tr: 'Savaş sırasında. Askerdi.', neden: 'Olayın adı: {during the war}. {in the war} da duyulur.', ipucu: ['“Savaş sırasında”: isimle gelen kelime + {the}.'] },
      { id: 'o7', tur: 'diz', durum: 'Annen telefonda, sen ocağın başında, bebek ağlıyor.', tr: 'Ben yemek yaparken onu biraz tutar mısın?', parca: ['Could you', 'hold him', 'for a minute', 'while', 'I cook?'], sahte: ['during', 'I will cook?'], alternatif: ['While I cook, could you hold him for a minute?'],
        neden: 'Süre {for}, cümle {while}. Aynı cümlede ikisi.', ipucu: ['İki parça var: ne kadar süre ve ne yaparken.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir müzede bekçisin. Gece boyunca tablolar canlanıyor. Vardiya defterine yaz: ne zaman, ne kadar süre, kim ne yaparken?',
        olcut: ['En az iki {during}.', 'En az iki {for} + süre.', 'En az iki {while} + cümle.'], ornek: 'Ten o’clock: quiet. I drank tea for five minutes. During the first hour, nothing moved. While I was checking room two, a lady in a painting yawned. She talked for a long time about her husband. He was in room four, eating grapes. During my break, two horses walked past the coffee machine. A sad king cried for twenty minutes while I was holding his crown. During the last hour, everyone went back. While I was writing this, the lady waved at me. I’ll see her tomorrow.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bakıcına not bırakıyorsun: sen dışarıdayken bebek ne kadar uyusun, yemek sırasında ne yapsın?', kariyer: 'Bir çalışma arkadaşın iki hafta senin yerine bakacak. Ne kadar süre, hangi iş sırasında ne yapsın, sen yokken kim arayabilir?',
        olcut: ['Bir {during} + isim.', 'Bir {for} + süre.', 'Bir {while} + geniş zaman, {will} olmadan.'], ornek: 'Hi Sam, thank you for doing this! I’ll be away for two weeks. Please water the plants while I’m gone. During the Monday meeting, someone will ask about the budget. Say you’ll check. If the printer stops, wait for ten minutes. It’s only thinking. Ece can help you while I’m on the plane. During lunch, please don’t feed the fish. Everybody feeds them. They’re getting big.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir roketle Ay’a giden bir tavuğun günlüğü. Yolculuk, iniş, dönüş.',
        olcut: ['Bir {during the ...}.', 'Bir {for} + süre.', 'Bir {while} + cümle.'], ornek: 'Day one: I sat still for three hours. During the launch, I lost four feathers. While the others were sleeping, I looked out of the window. The Earth looks like an egg! Day two: we floated for the whole day. While I was floating, I laid an egg. It floated, too. During the landing, nobody screamed, except me. The Moon is quiet. I walked on it for one minute. Then I wanted to go home.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uçakta {during take-off}, dükkânda {while stocks last}, uygulamada {free for 30 days} yazar. Üç örnek bul ya da hatırla. İsim mi, cümle mi, süre mi?',
        olcut: ['Gerçek örnekler yakaladım.', 'Arkadaki parçanın türünü gösterdim.', 'Kendi duyurumu yazdım.'], ornek: 'On a plane I heard: Please stay in your seats during take-off. “Take-off” is a noun. A shop window said: Half price while stocks last. That’s a short sentence. An app told me: Free for 30 days. It’s a length of time. My own sign for my door is: Please be quiet during my afternoon sleep.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I lived in Izmir ___ four years before I moved here.', secenek: ['for', ['during', '{during} olay adı ister. Kaç yıl: {for}.'], ['since', '{since} başlangıç noktası ister. Kaç yıl: {for}.']], tr: 'Buraya taşınmadan önce dört yıl İzmir’de yaşadım.', neden: '{four years} bir ölçü: “ne kadar yaşadın?” {for four years}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'during', fiil: 'during / lesson', cumle: 'You mustn’t eat ___.', cevap: ['during the lesson', 'during lessons', 'during the lessons'], tani: { 'while the lesson': '{while} cümle ister: {during the lesson}.', 'during lesson': 'Belli bir ders {the} ister: {during the lesson}.' }, tr: 'Ders sırasında yemek yememelisin.', neden: 'Olayın adı: {during the lesson}.' },
      { id: 'h3', tur: 'sec', cumle: 'Lock the door ___ you’re in the bath, please.', secenek: ['while', ['during', '{during} isim ister. Arkada cümle var: {while}.'], ['for', '{for} süre söyler. Arkada cümle var: {while}.']], tr: 'Lütfen banyodayken kapıyı kilitle.', neden: '{while} + özne + fiil: “-ken”.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'drive', fiil: 'while / he / drive', cumle: 'He sings ___. I close my eyes.', cevap: ['while he’s driving', 'while he drives', 'while he is driving'], tani: { 'during he drives': '{during} isim ister: {while he drives}.', 'while he will drive': '{while} arkasında {will} gelmez: {while he drives}.', 'while he drive': '{he} ile {-s}: {while he drives}.' }, tr: 'Araba kullanırken şarkı söyler. Ben gözümü kapatırım.', neden: 'İki iş bir arada: {while he’s driving}.' },
      { id: 'h5', tur: 'sec', cumle: 'I woke up twice ___ the night.', secenek: ['during', ['while', '{while} cümle ister. {the night} isim: {during}.'], ['for', '{for the night} “geceliğine” olurdu. İki kere, gecenin bir vaktinde: {during}.']], tr: 'Gece iki kere uyandım.', neden: 'Zaman diliminin adı: {during the night}.' },
      { id: 'h6', tur: 'diz', tr: 'Yarım saattir seni arıyorum!', parca: ['I’ve been looking', 'for you', 'for', 'half an hour!'], sahte: ['during', 'since'], neden: 'Süre: {for half an hour}. {look for} ile iki {for} yan yana gelir.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'during' ? '{during} + olayın adı.' : o[1] === 'for' ? '{for} + süre.' : '{while} + cümle.' };
      },
      function () {
        var o = R.sec(WHILE), t = {};
        t[o[3]] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0] + '___' + o[5], cevap: [].concat(o[2]), tr: o[6], neden: '{while} + özne + fiil. Gelecekte {will} yok, hikâyede geçmiş.' };
      },
      function () {
        var o = R.sec(ISIM), t = {};
        t[T.dil.duzle(o[4])] = o[5];
        return { tur: 'yaz', zaman: 'kalip', kok: 'during', durum: 'İsimle söyle: ' + o[0], fiil: o[3], tani: t, cumle: o[1] + '___' + o[6], cevap: [].concat(o[2]), tr: o[7], neden: 'Cümle {while}, isim {during} ister.' };
      }
    ]
  });
})();
