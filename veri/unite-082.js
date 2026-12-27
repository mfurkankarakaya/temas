/* Ünite 82: myself, yourself ... (cut myself, enjoy yourself, did it myself; each other; feel, relax yalın) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, dönüşlü zamir, nesne zamiri, devam, TR] */
  var DON = {
    gunluk: [['I cut ', 'myself', 'me', ' with a bread knife', 'Ekmek bıçağıyla elimi kestim.'], ['Be careful, Kerem! You’ll hurt ', 'yourself', 'you', '', 'Dikkat et Kerem! Bir yerini inciteceksin.'], ['My aunt always talks to ', 'herself', 'she', ' in the kitchen', 'Teyzem mutfakta hep kendi kendine konuşur.'], ['The washing machine turns ', 'itself', 'it', ' off', 'Çamaşır makinesi kendini kapatır.'], ['Did you two enjoy ', 'yourselves', 'you', '?', 'İkiniz iyi eğlendiniz mi?']],
    kariyer: [['Let me introduce ', 'myself', 'me', '. I’m the new cook', 'Kendimi tanıtayım. Ben yeni aşçıyım.'], ['He taught ', 'himself', 'he', ' to code', 'Kod yazmayı kendi kendine öğrendi.'], ['We’ve given ', 'ourselves', 'us', ' two weeks to finish', 'Bitirmek için kendimize iki hafta verdik.'], ['They painted the whole office ', 'themselves', 'them', '', 'Bütün ofisi kendileri boyadı.'], ['Don’t blame ', 'yourself', 'you', ', Ali. It was my mistake', 'Kendini suçlama Ali. Benim hatamdı.']]
  };
  /* [cümle başı, yalın fiil, sapma, devam, TR] Türkçede “kendini”, İngilizcede yalın */
  var YALIN = [['I ', 'feel', 'feel myself', ' much better today.', 'Bugün kendimi çok daha iyi hissediyorum.'], ['You need to ', 'relax', 'relax yourself', '. Have some tea.', 'Biraz rahatlaman lazım. Çay iç.'], ['I can’t ', 'concentrate', 'concentrate myself', ' with this noise.', 'Bu gürültüde kendimi veremiyorum.'], ['She ', 'felt', 'felt herself', ' awful after the trip.', 'Yolculuktan sonra kendini berbat hissetti.'], ['Shall we ', 'meet', 'meet ourselves', ' at six?', 'Altıda buluşalım mı?']];
  /* [özne + fiil, devam, TR] each other */
  var BIR = [['Ece and I call ', ' every night', 'Ece’yle ben her gece birbirimizi ararız.'], ['The two cats hate ', '', 'İki kedi birbirinden nefret eder.'], ['We’ve known ', ' for ten years', 'Birbirimizi on yıldır tanıyoruz.'], ['They looked at ', ' and started to laugh', 'Birbirlerine bakıp gülmeye başladılar.'], ['Neighbours should help ', '', 'Komşular birbirine yardım etmeli.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 82,
    slogan: 'Kendim ettim, kendim buldum',
    kesif: {
      tur: 'esle',
      giris: 'Dört küçük sahne. İşin sonucu kime dokunuyor, işi kim yapıyor? Sahneyi cümlesiyle buluştur.',
      ciftler: [
        ['Kerem domates doğruyordu, şimdi parmağında bant var.', 'He’s cut himself.', '✓ Kesen de Kerem, kesilen de: himself.'],
        ['Berber Kerem’in kulağına makasla dokundu. Ay!', 'He’s cut him.', '✓ Kesen berber, kesilen Kerem. İki ayrı kişi: him.'],
        ['Mina pastayı fırından çıkardı. Kimse yardım etmedi.', 'She made it herself.', '✓ Vurgu: başkası değil, kendisi.'],
        ['Ece Ali’ye, Ali Ece’ye bakıyor. İkisi de gülümsüyor.', 'They’re looking at each other.', '✓ Karşılıklı: each other.']
      ],
      sonuc: 'İşi yapanla işten etkilenen **aynı kişiyse** {-self}: {He’s cut himself.} Ayrı kişilerse {him, her, them}. Karşılıklıysa {each other}. Bir de “bizzat” demek için: {She made it herself.}'
    },
    ogren: {
      sezdir: 'Aynanın önünde kendi kendine konuşan biri var: {You can do it!} Kime konuşuyor? Kendine. {He’s talking to him} deseydin odada ikinci bir adam olurdu, biraz da ürkütücü. {He’s talking to himself} o ikinci adamı odadan çıkarır.',
      mantik: [
        'İşi yapanla etkilenen aynıysa: {I → myself, you → yourself, he → himself, she → herself, it → itself, we → ourselves, you (çoğul) → yourselves, they → themselves}. Türkçede “eğlenmek, buyurmak” olan kalıplar da böyle kurulur: {enjoy yourself, help yourself}. “Bizzat, kendim” vurgusu için sona gelir: {I did it myself.}',
        'Türkçedeki her “kendini” buraya gelmez. {feel, relax, concentrate, meet} yalın durur: {I feel great.} {wash, shave, get dressed} de öyle: {He got up and washed.} Karşılıklı işte {each other}: {They love each other.} Yer edatlarından sonra çoğu zaman {me, you, him}: {Take an umbrella with you.}'
      ],
      kurulum: [
        ['Aynı kişi', 'I’ve hurt myself.', 'özne = nesne → -self'],
        ['Çoğul', 'They enjoyed themselves.', 'our / your / them + selves'],
        ['Bizzat', 'I painted it myself.', 'cümle sonunda vurgu'],
        ['Karşılıklı', 'We help each other.', 'each other'],
        ['Yalın kalanlar', 'I feel tired. Let’s meet at six.', 'feel, relax, meet + ø']
      ],
      kullanim: [
        { ad: 'Kendine olan', ac: 'Kesmek, incitmek, yakmak, suçlamak.', gunluk: [['Mind the oven! You’ll burn yourself.', 'Fırına dikkat! Bir yerini yakacaksın.']], kariyer: [['Don’t blame yourself. It happens.', 'Kendini suçlama. Olur böyle şeyler.']] },
        { ad: 'Kalıplar', ac: 'Buyurmak, eğlenmek, uslu durmak.', gunluk: [['Help yourself to some cake.', 'Pastadan al, çekinme.'], ['Enjoy yourselves, kids!', 'İyi eğlenceler çocuklar!']], kariyer: [['Please make yourself at home.', 'Lütfen kendi evinizdeymiş gibi rahat olun.']] },
        { ad: 'Kendim yaptım', ac: 'İşi başkasına bırakmadın, bizzat yaptın. Çıkarsan cümle yine kurulur, yalnızca vurgu gider.', gunluk: [['Did you cut your hair yourself?', 'Saçını kendin mi kestin?']], kariyer: [['The boss answered the phone herself.', 'Telefonu patronun kendisi açtı.']] },
        { ad: 'Birbirine', ac: 'İki yönlü iş: {each other}.', gunluk: [['We send each other silly videos.', 'Birbirimize saçma videolar yollarız.']], kariyer: [['The two teams don’t talk to each other.', 'İki ekip birbiriyle konuşmuyor.']] },
        { ad: 'Yalın kalanlar', ac: 'Türkçede “kendini” var, İngilizcede yok.', gunluk: [['How do you feel?', 'Kendini nasıl hissediyorsun?']], kariyer: [['I can’t concentrate after lunch.', 'Öğle yemeğinden sonra kendimi veremiyorum.']] }
      ],
      yazim: [
        ['yourself / yourselves', 'Çoğulda -self → -selves: ourselves, yourselves, themselves.'],
        ['himself', 'hisself değil. Kadın için herself, hayvan ve eşya için itself.']
      ],
      tuzaklar: [
        { yanlis: 'I feel myself tired.', dogru: 'I feel tired.', neden: '“Kendimi yorgun hissediyorum” iki kelimeye iner. {feel} dönüşlü zamir istemez.' },
        { yanlis: 'He cut him with a knife.', dogru: 'He cut himself with a knife.', neden: 'Kendi elini kestiyse {himself}. {him} dersen başka birini kesmiş olur!' },
        { yanlis: 'We love ourselves.', dogru: 'We love each other.', neden: '“Birbirimizi” ile “kendimizi” ayrı şeyler. {ourselves}: herkes kendini. Karşılıklıysa {each other}.' },
        { yanlis: 'They enjoyed theirselves.', dogru: 'They enjoyed themselves.', neden: '{my, your, our} ile kurulunca {their} de beklersin. Bu ikisi farklı: {themselves, himself}.' },
        { yanlis: 'Let’s meet ourselves at six.', dogru: 'Let’s meet at six.', neden: '“Buluşmak” Türkçede karşılıklı bir ek taşır (-ş). {meet} bunu kendi içinde taşır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Help yourself!', durum: 'Nora sana kocaman bir tabak kurabiye uzattı. Ne diyor?', secenekTr: true,
        secenek: ['Buyur, istediğin kadar al.', ['Kendine yardım et, benden bekleme.', 'Kelime kelime öyle ama kalıp başka: ikram ederken “buyur, al”.'], ['Bana yardım eder misin?', 'O {Can you help me?} olurdu. Burada {yourself} var ve tabak sana uzanıyor.']],
        tr: 'Buyur, al!', neden: '{Help yourself}: yiyecek ikram ederken “çekinme, al”.', ipucu: ['Tabak sana doğru uzanıyor. Ne demek ister?', 'Türkçede ikram ederken ne dersin?'] },
      { id: 'n2', tur: 'sec', durum: 'Mutfaktan bir “ay!” geldi. Kerem parmağını tutuyor, tezgâhta bir bıçak.', cumle: 'Oh no! Have you cut ___?',
        secenek: ['yourself', ['you', 'Kesen de o, kesilen de: {yourself}.'], ['yourselves', 'Tek kişi: {yourself}. {yourselves} birden çok kişi için.']],
        tr: 'Eyvah! Elini mi kestin?', neden: 'İşi yapan ve etkilenen aynı kişi: {you → yourself}.', ipucu: ['Kim kesti, kim kesildi?', 'Mutfakta kaç kişi var?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'enjoy', fiil: 'enjoy / ?', durum: 'Annen kapıda. Sen, Ali ve Ece konsere gidiyorsunuz.', cumle: 'Bye, you three! ___!', cevap: ['Enjoy yourselves'],
        tani: { 'enjoy yourself': 'Üç kişisiniz: {Enjoy yourselves}.', enjoy: '“Eğlenin” için dönüşlü zamir gerekir: {Enjoy yourselves}.', 'enjoy you': 'Eğlenen de siz: {Enjoy yourselves}.', 'enjoy your self': 'Tek kelime ve çoğul: {Enjoy yourselves}.' },
        tr: 'Güle güle üçünüze de! İyi eğlenceler!', neden: '{enjoy yourself} eğlenmek. Birden çok kişi: {yourselves}.', ipucu: ['Üç kişiye sesleniyor.', '{-self} çoğulda nasıl biter?'] },
      { id: 'n4', tur: 'diz', durum: 'Mina raflara gururla bakıyor. Biraz eğriler.', tr: 'Bu rafları kendim yaptım.', parca: ['I', 'made', 'these shelves', 'myself.'], sahte: ['me.', 'my own.'],
        neden: 'Vurgu: başkası değil, bizzat ben. {myself} sona gelir.', ipucu: ['“Kendim” cümlenin neresinde durur?', 'Önce ne yaptığını söyle.'] },
      { id: 'n5', tur: 'sec', durum: 'Doktor soruyor, sen dünden iyisin.', cumle: 'I ___ much better today, thanks.',
        secenek: ['feel', ['feel myself', '{feel} dönüşlü zamir istemez: {I feel better}.'], ['feel me', 'Ne {me} ne {myself}: {I feel better}.']],
        tr: 'Bugün kendimi çok daha iyi hissediyorum, teşekkürler.', neden: 'Türkçedeki “kendimi” {feel} fiilinin içinde.', ipucu: ['“Kendimi” kelimesini çevirmek zorunda mısın?', '{How do you feel?} sorusuna bak: içinde {yourself} var mı?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'other', fiil: 'each / ?', durum: 'Ali Ece’nin, Ece Ali’nin adını kalbin içine yazmış. Çınar ağacının altındasınız.', cumle: 'Look at that tree! They really love ___.', cevap: ['each other', 'one another'],
        tani: { themselves: 'O herkes kendini seviyor demek! Karşılıklı: {each other}.', them: 'Karşılıklı bir sevgi: {each other}.', 'each others': '{-s} gelmez: {each other}.', 'each the other': 'Araya bir şey girmez: {each other}.' },
        tr: 'Şu ağaca bak! Birbirlerini gerçekten seviyorlar.', neden: 'Ali → Ece, Ece → Ali: iki yönlü iş, {each other}.', ipucu: ['“Birbirlerini” mi, “kendilerini” mi?', '{each} + bir kelime daha.'] },
      { id: 'n7', tur: 'sec', durum: 'Dışarıda gökyüzü kapkara. Büyükannen kapıda seni durdurdu.', cumle: 'Take an umbrella with ___.',
        secenek: ['you', ['yourself', 'Yanına almakta yer edatından sonra {you}: {with you}.'], ['your', 'Arkasında isim yok: {with you}.']],
        tr: 'Yanına şemsiye al.', neden: '{take something with you}: yer bildiren edatla {-self} gelmez.', ipucu: ['“Yanına al”: {with} + kim?', 'Burada işten etkilenen sen değilsin, şemsiye.'] },
      { id: 'n8', tur: 'diz', durum: 'Kuzenin hiç kursa gitmemiş ama harika gitar çalıyor.', tr: 'Gitar çalmayı kendi kendine öğrendi.', parca: ['She', 'taught', 'herself', 'to play', 'the guitar.'], sahte: ['her', 'learned'],
        neden: 'Öğretmen de öğrenci de kendisi: {teach yourself}.', ipucu: ['Öğretmen kim, öğrenci kim?', '{teach} + kime + ne yapmayı.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'hurt', fiil: 'hurt / ?', durum: 'Merdivenden bir gürültü, sonra sessizlik. Deniz basamakta oturuyor.', diyalog: [['Sen', 'Did you ___?'], ['Deniz', 'No, I’m fine. The stairs aren’t.']], cevap: ['hurt yourself'],
        tani: { 'hurt you': 'İnciten de incinen de o: {hurt yourself}.', hurt: 'Neresini? Kendini: {hurt yourself}.', 'hurted yourself': '{hurt} hiç değişmez, üstelik {Did} var: {hurt yourself}.', 'hurt yourselves': 'Tek kişi: {hurt yourself}.' },
        tr: 'Bir yerini incittin mi?', neden: 'Düşen de canı yanan da aynı kişi. İş sahibine dönünce {yourself} gerekir.', ipucu: ['{Did you} + yalın fiil + tek kişilik {-self}.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki öğrenci grubu müdüre olanı anlatıyor.', diyalog: [['Sam', 'They blamed themselves.'], ['Mina', 'They blamed each other.']],
        secenek: ['Sam’e göre herkes suçu üstlenmiş, Mina’ya göre birbirlerine atmışlar.', ['Mina’ya göre herkes suçu üstlenmiş, Sam’e göre birbirlerine atmışlar.', '{themselves}: kendilerini suçladılar. Bunu söyleyen Sam.'], ['İkisine göre de suçlu başka bir grup.', 'İki cümlede de suçlanan yine kendi içlerinden biri.']],
        tr: 'Sam: Kendilerini suçladılar. Mina: Birbirlerini suçladılar.', neden: '{themselves} herkesin kendisi, {each other} karşılıklı.', ipucu: ['Oklar çiz: kendine mi dönüyor, karşıya mı gidiyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'make', fiil: 'make / it / ?', durum: 'Ece’nin elbisesine herkes dönüp bakıyor. Dikiş makinesi hâlâ masada.', diyalog: [['Nora', 'What a beautiful dress! Where did you buy it?'], ['Ece', 'I didn’t buy it. I ___!']], cevap: ['made it myself'],
        tani: { 'made it': '“Bizzat ben” vurgusu eksik: {made it myself}.', 'make it myself': 'Bitmiş iş: {made it myself}.', 'made myself': 'Neyi? Elbiseyi: {made it myself}.', 'made it me': 'Vurgu için {myself}: {made it myself}.', 'made it by myself': 'Olur, “yardımsız” demek. Kısacası {made it myself}.' },
        tr: 'Satın almadım. Kendim yaptım!', neden: '{myself} sonda, “başkası değil, ben” der.', ipucu: ['Geçmiş fiil + elbise yerine {it} + “kendim”.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora bir partide kimseyi tanımıyor, çekiniyor. Ona cesaret ver: kendini nasıl tanıtsın, ne yesin, ne yapsın, neyi dert etmesin?', diyalog: [['Nora', 'I don’t know anybody here. What should I do?'], ['Sen', '...']],
        olcut: ['En az üç {-self} kalıbı: {introduce, help, enjoy, be}.', 'Bir {each other}.', '{feel} ya da {relax} yalın.'], ornek: 'Relax! First, introduce yourself to the man with the big hat. He’s very kind. Then help yourself to some food, because the pies are amazing. Everybody here knows each other, but they all love new people. If you feel nervous, hold a glass. It helps. And don’t blame yourself if you forget a name. Just enjoy yourself!' },
      { id: 'o5', tur: 'sec', durum: 'Sabah kahvesi. Kerem tıraş köpüğüyle kapıda.', diyalog: [['Sam', 'Why are you late?'], ['Kerem', 'Sorry! I got up at eight, ___ and ran.']],
        secenek: ['got dressed', ['wore', '{wore} ne giydiğini ister: {wore a coat}. Giyinmek {got dressed}.'], ['dressed me', 'Giyinmek için kalıp {get dressed}: {got dressed}.']],
        tr: 'Kusura bakma! Sekizde kalktım, giyindim ve koştum.', neden: 'Giyinmek, yıkanmak, tıraş olmak İngilizcede {-self} istemez.', ipucu: ['“Giyinmek”: hazır bir kalıp, içinde {get} var.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'talk', fiil: 'talk / to / ?', durum: 'Mutfaktan sesler geliyor ama içeride yalnızca deden var.', diyalog: [['Ali', 'Who’s Grandpa talking to?'], ['Sen', 'Nobody. He ___ again. He says it’s the best conversation in the house.']], cevap: ['is talking to himself'],
        tani: { 'is talking to him': 'O zaman yanında başka bir adam olurdu: {to himself}.', 'talks to himself': 'Şu an oluyor: {is talking to himself}.', 'is talking himself': 'Araya {to} girer: {talking to himself}.', 'is talking to hisself': '{his} değil {him} ile kurulur: {himself}.' },
        tr: 'Kimseyle. Yine kendi kendine konuşuyor. Evdeki en iyi sohbetin bu olduğunu söylüyor.', neden: '{talk to yourself}: kendi kendine konuşmak.', ipucu: ['Şu an oluyor. “Kendi kendine”: {to} + ?'] },
      { id: 'o7', tur: 'diz', durum: 'Sınıfta yeni yıl. Herkes torbadan bir isim çekti.', tr: 'Birbirimize küçük hediyeler alırız.', parca: ['We', 'buy', 'each other', 'small presents.'], sahte: ['ourselves', 'to'],
        neden: 'Ben sana, sen bana: {each other}. {buy} yanında {to} gerekmez.', ipucu: ['Hediye kendine mi, karşındakine mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir robot kendini tanıtıyor: kendi kendine neler öğrendi, kendini nasıl tamir ediyor, kendi kendine neler konuşuyor, sahibiyle birbirlerini seviyorlar mı?',
        olcut: ['En az dört farklı {-self / -selves}.', 'Bir {each other}.', 'Bir “bizzat” vurgusu: {I did it myself}.'], ornek: 'Let me introduce myself. I’m Robbie, and I wash plates. My owner didn’t teach me anything. I taught myself to sing. Last week I broke my arm, and I repaired it myself with a spoon. At night I look at myself in the fridge door and say, “You’re doing well, Robbie.” My owner sometimes cuts himself in the kitchen, and I bring the plasters. We don’t say much, but we understand each other. The toaster is different. It only thinks about itself.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Kendi kendine öğrendiğin ya da kendi elinle yaptığın bir şeyi anlat: nasıl başladın, neler ters gitti, şimdi nasılsın?', kariyer: 'Bir iş görüşmesinde “Kendinizden biraz söz edin” dediler. Kendini tanıt, kendi kendine öğrendiğin bir şeyi ve ekiple çalışmanı anlat.',
        olcut: ['{taught myself} ya da {did it myself}.', '{feel} yanında {myself} yok.', 'Bir {each other} ya da {ourselves}.'], ornek: 'I’m a baker, but I never went to a cooking school. I taught myself at my mother’s table. The first year I burned myself every week. I also burned the bread. Now I feel calm in a busy kitchen. In my last job we were a small team, and we helped each other a lot. We painted the shop ourselves, too. It’s orange because nobody asked the boss.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'İki ayna karşı karşıya kalmış, bütün gün birbirlerine bakıyorlar. Ne konuşurlar, kimi görürler, araya kim girer?',
        olcut: ['{each other} ve {themselves} ayrı anlamlarda.', 'Tekil bir {-self}: {itself, himself}.', 'Sürprizli bir son.'], ornek: 'Two mirrors hung in an empty hall. They looked at each other all day. “I can see myself in you,” said the first. “And I can see myself in you in me,” said the second. They felt very clever. One day a cat walked between them and saw a thousand cats. It frightened itself and ran away. The mirrors laughed, but then they saw only themselves again. It was a bit boring.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Sosyal medyada {Be yourself}, mağazada {Do it yourself}, filmlerde {Behave yourself!} geçer. Üç örnek bul ya da hatırla. Zamir kime dönüyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Zamirin kimi gösterdiğini söyledim.', 'Kendi sloganımı yazdım.'], ornek: 'On a T-shirt I saw: Be yourself. It means don’t copy other people. A shop sign says: Do it yourself. You buy the wood, and you do the work. In a film a mother shouts: Behave yourselves! There are two children. My slogan: Teach yourself something useless every year.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The oven turns ___ off after an hour. It’s magic!', secenek: ['itself', ['it', 'Kapatan da fırın, kapanan da: {itself}.'], ['himself', 'Fırın bir eşya: {itself}.']], tr: 'Fırın bir saat sonra kendini kapatıyor. Sihir gibi!', neden: 'Eşya ve hayvan için {itself}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'introduce', fiil: 'introduce / ?', cumle: 'Hello, everybody! Let me ___. I’m your new neighbour.', cevap: ['introduce myself'], tani: { 'introduce me': 'Tanıtan da sen, tanıtılan da: {introduce myself}.', 'to introduce myself': '{Let me} arkasında {to} olmaz: {introduce myself}.', 'introduce my self': 'Tek kelime: {myself}.' }, tr: 'Herkese merhaba! Kendimi tanıtayım. Yeni komşunuzum.', neden: '{introduce yourself}: kendini tanıtmak.' },
      { id: 'h3', tur: 'sec', cumle: 'I can’t ___ when you sing in the shower.', secenek: ['concentrate', ['concentrate myself', '{concentrate} yalın durur, {myself} istemez.'], ['concentrate me', 'Araya nesne girmez: {concentrate}.']], tr: 'Sen duşta şarkı söylerken kendimi veremiyorum.', neden: '“Kendimi vermek” tek fiil: {concentrate}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'see / each / ?', cumle: 'My brother and I live in the same street, but we never ___.', cevap: ['see each other', 'see one another'], tani: { 'see ourselves': 'O aynada kendinizi görmek olurdu! {see each other}.', 'see us': 'Karşılıklı: {see each other}.', 'see each others': '{-s} gelmez: {each other}.' }, tr: 'Kardeşimle aynı sokakta oturuyoruz ama birbirimizi hiç görmüyoruz.', neden: 'Ben onu, o beni: {each other}.' },
      { id: 'h5', tur: 'sec', cumle: 'I want to speak to the manager ___, not to her assistant.', secenek: ['herself', ['himself', '{her assistant}: müdür kadın. {herself}.'], ['her', 'Vurgu için {-self}: {the manager herself}.']], tr: 'Asistanıyla değil, müdürün kendisiyle konuşmak istiyorum.', neden: '“Kendisi, bizzat” vurgusu ismin hemen arkasına da gelir.' },
      { id: 'h6', tur: 'diz', tr: 'Çocuklar partide çok eğlendi.', parca: ['The children', 'really enjoyed', 'themselves', 'at the party.'], sahte: ['theirselves', 'each other'], neden: '{enjoy yourself} kalıbı, özne çoğul: {themselves}.' }
    ],

    uret: [
      function () {
        var o = al(DON), iki = /selves$/.test(o[1]) ? o[1].replace('selves', 'self') : o[1].replace('self', 'selves');
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[3]), secenek: [o[1], [o[2], 'İşi yapan ve etkilenen aynı kişi: {' + o[1] + '}.'], [iki, (/selves$/.test(o[1]) ? 'Birden çok kişi' : 'Tek kişi ya da tek şey') + ': {' + o[1] + '}.']], tr: o[4], neden: 'Özne kimse {-self} de o: {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec(YALIN);
        return { tur: 'sec', cumle: o[0] + '___' + o[3], secenek: [o[1], [o[2], 'Bu fiil dönüşlü zamir istemez: {' + o[1] + '}.'], ['be ' + o[1], 'Araya {be} girmez: {' + o[1] + '}.']], tr: o[4], neden: 'Türkçedeki “kendini” ya da “-ş” fiilin içinde.' };
      },
      function () {
        var o = R.sec(BIR), t = { 'each others': '{-s} gelmez: {each other}.', them: 'Karşılıklı bir iş: {each other}.', themselves: 'O herkesin kendisi olurdu. Karşılıklı: {each other}.', ourselves: 'O herkesin kendisi olurdu. Karşılıklı: {each other}.' };
        return { tur: 'yaz', zaman: 'kalip', kok: 'other', fiil: 'each / ?', tani: t, cumle: bitir(o[0] + '___' + o[1]), cevap: ['each other', 'one another'], tr: o[2], neden: 'Karşılıklı iş: {each other}.' };
      }
    ]
  });
})();
