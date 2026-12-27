/* Ünite 41: wish somebody luck, I wish I could ..., I wish it would ... */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [durum cümlesi, özne, fiil, devamı, durum TR, keşke TR] */
  var DEGISSE = {
    gunluk: [['The baby won’t sleep.', 'she', 'sleep', '', 'Bebek bir türlü uyumuyor.', 'Bir uyusa artık.'], ['The bus isn’t here yet.', 'it', 'come', '', 'Otobüs hâlâ gelmedi.', 'Bir gelse artık.'], ['Sam’s dog never stops barking.', 'it', 'stop', '', 'Sam’in köpeği havlamayı hiç bırakmıyor.', 'Bir sussa artık.'], ['Kerem never washes the dishes.', 'he', 'wash', 'them', 'Kerem bulaşıkları hiç yıkamıyor.', 'Bir kere de yıkasa.']],
    kariyer: [['The client never answers our emails.', 'he', 'answer', 'them', 'Müşteri e-postalarımıza hiç cevap vermiyor.', 'Bir cevap verse artık.'], ['The meeting is still going on.', 'it', 'finish', '', 'Toplantı hâlâ sürüyor.', 'Bir bitse artık.'], ['The printer won’t start.', 'it', 'start', '', 'Yazıcı bir türlü çalışmıyor.', 'Bir çalışsa artık.'], ['Mina never closes the studio door.', 'she', 'close', 'it', 'Mina stüdyonun kapısını hiç kapatmıyor.', 'Bir kere de kapatsa.']]
  };
  /* [olmayan, fiil, devamı, TR olmayan, keşke TR] */
  var EDEMEM = {
    gunluk: [['I can’t swim.', 'swim', '', 'Yüzemiyorum.', 'Keşke yüzebilsem.'], ['I can’t stay for dinner.', 'stay', 'for dinner', 'Akşam yemeğine kalamıyorum.', 'Keşke kalabilsem.'], ['I can’t remember her name.', 'remember', 'it', 'Adını hatırlayamıyorum.', 'Keşke hatırlayabilsem.'], ['I can’t play the piano.', 'play', 'it', 'Piyano çalamıyorum.', 'Keşke çalabilsem.']],
    kariyer: [['I can’t work from home.', 'work', 'from home', 'Evden çalışamıyorum.', 'Keşke çalışabilsem.'], ['I can’t open the file.', 'open', 'it', 'Dosyayı açamıyorum.', 'Keşke açabilsem.'], ['I can’t come to the meeting.', 'come', '', 'Toplantıya gelemiyorum.', 'Keşke gelebilsem.'], ['I can’t speak Spanish.', 'speak', 'it', 'İspanyolca konuşamıyorum.', 'Keşke konuşabilsem.']]
  };
  /* hope + şimdiki biçim: olması mümkün dilekler */
  var DILEK = [['Mina has an exam tomorrow.', 'she', 'pass', 'it', 'Mina’nın yarın sınavı var.', 'Umarım geçer.'], ['Your brother is ill.', 'he', 'feel', 'better soon', 'Kardeşin hasta.', 'Umarım yakında iyileşir.'], ['Ece is flying to Rome tonight.', 'she', 'have', 'a good flight', 'Ece bu akşam Roma’ya uçuyor.', 'Umarım yolculuğu iyi geçer.'], ['Kerem starts his new job on Monday.', 'he', 'like', 'it', 'Kerem pazartesi yeni işine başlıyor.', 'Umarım sever.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function son(s) { return s ? ' ' + s : ''; }

  T.unite({
    no: 41,
    slogan: 'Bol şans, keşke, bir dursa artık',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı {I wish}, dört ayrı iş. Seçimi değiştir ve {wish} kelimesinin hemen arkasına bak. Orada ne duruyor?',
      gruplar: [['Kim?', ['Ece', 'Komşular']], ['Ne diyorsun?', ['İyi dilek', 'Şu an öyle değil', 'Elimden gelmiyor', 'Bir yapsa artık']]],
      kur: function (s) {
        return [
          [{ durum: 'Ece’nin yarın konseri var.', parca: ['I wish ', ['Ece luck', 'p-be'], '.'], tr: 'Ece’ye şans diliyorum.' }, { durum: 'Ece başka bir şehirde.', parca: ['I wish Ece ', ['lived', 'p-s'], ' here.'], tr: 'Keşke Ece burada yaşasa.' }, { durum: 'Ece’nin işi çok, sen de uzaktasın.', parca: ['I wish I ', ['could help', 'p-ing'], ' Ece.'], tr: 'Keşke Ece’ye yardım edebilsem.' }, { durum: 'Ece’den iki gündür ses yok.', parca: ['I wish Ece ', ['would call', 'p-ing'], '.'], tr: 'Ece bir arasa artık.' }],
          [{ durum: 'Komşular yeni eve taşınıyor.', parca: ['I wish ', ['them all the best', 'p-be'], '.'], tr: 'Onlara her şeyin en iyisini diliyorum.' }, { durum: 'Komşular pek gürültücü.', parca: ['I wish they ', ['were', 'p-s'], ' quieter.'], tr: 'Keşke daha sessiz olsalar.' }, { durum: 'Davetleri var, sen çalışıyorsun.', parca: ['I wish I ', ['could join', 'p-ing'], ' them.'], tr: 'Keşke onlara katılabilsem.' }, { durum: 'Gece yarısı, müzik son ses.', parca: ['I wish they ', ['would turn', 'p-ing'], ' the music down.'], tr: 'Müziğin sesini bir kıssalar artık.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Kişi + isim: iyi dilek ({wish her luck}). Past: şu an öyle değil ({wish she lived}). {could}: elden gelmiyor. {would}: biri bir şey yapsın ya da bir şey değişsin istiyorsun.'
    },
    ogren: {
      sezdir: 'Üst katta matkap sesi, üçüncü saat. “Bir dursalar artık!” {I wish they would stop!} Durumu anlatmıyorsun, bir **hareket** istiyorsun. Matkabı susturacak olan da sen değilsin.',
      mantik: [
        '{I wish} + özne + {would} + yalın fiil, birinin bir şey yapmasını ya da bir şeyin değişmesini ister: {I wish the bus would come.} İçinde çoğu kez sabırsızlık vardır. {I wish you wouldn’t ...} “şunu yapmasan” demek.',
        'İyi dilekte iki yol var. {wish} + kişi + isim: {I wish you luck.} Cümle kuracaksan {hope} + sıradan biçim: {I hope you pass.} Olabilecek şeyde {hope}, olmayan ya da zor görünen şeyde {wish}.'
      ],
      kurulum: [
        ['İyi dilek', 'I wish you luck. / I hope you win.', 'wish + kişi + isim, hope + cümle'],
        ['Elden gelmeyen', 'I wish I could dance.', 'dans edemiyorum'],
        ['O gün elden gelmeyen', 'I wish I could have stayed.', 'kalamadım: could have + 3. biçim'],
        ['Bir yapsa artık', 'I wish he would hurry.', 'would + yalın fiil'],
        ['Şunu yapmasa', 'I wish you wouldn’t shout.', 'wouldn’t + yalın fiil']
      ],
      kullanim: [
        { ad: 'wish + kişi + isim', ac: 'Şans, mutluluk, iyi yolculuk. Kartlarda ve vedalarda.', gunluk: [['I wished her luck and hugged her.', 'Ona şans dileyip sarıldım.'], ['We wish you both a happy life together.', 'İkinize birlikte mutlu bir hayat diliyoruz.']], kariyer: [['I wish you success in your new job.', 'Yeni işinde başarılar dilerim.']] },
        { ad: 'hope: olabilir', ac: 'Arkasında sıradan şimdiki biçim, anlamı gelecek.', gunluk: [['I hope your mum gets well soon.', 'Umarım annen çabuk iyileşir.'], ['I hope it doesn’t rain on Saturday.', 'Umarım cumartesi yağmur yağmaz.']], kariyer: [['I hope the interview goes well.', 'Umarım görüşme iyi geçer.']] },
        { ad: 'I wish I could', ac: 'İsterdim ama elimden gelmiyor. Nazik bir “hayır” da olur.', gunluk: [['I wish I could cook like you.', 'Keşke senin gibi yemek yapabilsem.'], ['The wedding was beautiful. I wish you could have seen it.', 'Düğün çok güzeldi. Keşke görebilseydin.']], kariyer: [['I wish I could help, but I’m not in the office.', 'Keşke yardım edebilsem ama ofiste değilim.']] },
        { ad: 'I wish ... would', ac: 'Biri yapsın, bir şey değişsin. Öznesi genellikle {I} olmaz: kendi işin için {could}.', gunluk: [['I wish this rain would stop.', 'Şu yağmur bir dinse artık.'], ['I wish Kerem would answer his phone.', 'Kerem şu telefonuna bir baksa.']], kariyer: [['I wish they would tell us the date.', 'Bize şu tarihi bir söyleseler artık.']] },
        { ad: 'I wish ... wouldn’t', ac: 'Tekrarlanan, sinir bozan bir davranış.', gunluk: [['I wish you wouldn’t leave wet towels on the bed.', 'Islak havluları yatağın üstünde bırakmasan.']], kariyer: [['I wish people wouldn’t call during lunch.', 'İnsanlar öğle yemeğinde aramasa.']] }
      ],
      yazim: [
        ['wish → she wishes, wished', 'sh ile bitiyor: -es. Üçüncü biçim: wished.'],
        ['I wish it’d stop. = I wish it would stop.', 'Arkasında yalın fiil varsa ’d = would.']
      ],
      tuzaklar: [
        { yanlis: 'I wish you pass the exam.', dogru: 'I hope you pass the exam.', neden: 'Türkçede “dilerim geçersin” olur. İngilizcede cümle kurunca {hope} gelir. {wish} ile: {I wish you luck in the exam.}' },
        { yanlis: 'I wish I would have longer holidays.', dogru: 'I wish I had longer holidays.', neden: 'Tatilinin uzun olması bir hareket değil, bir durum. Durumda past gelir: {I wish I had}.' },
        { yanlis: 'I wish it would be warmer today.', dogru: 'I wish it were warmer today.', neden: 'Şu anki hâl için {were} ya da {was}. {would} bir şeyin **değişmesini** ister: {I wish it would get warmer.}' },
        { yanlis: 'I wish I can come with you.', dogru: 'I wish I could come with you.', neden: 'Gelemiyorsun. {wish} yanında {can} bir adım geri gider: {could}.' },
        { yanlis: 'I wish you don’t smoke in here.', dogru: 'I wish you wouldn’t smoke in here.', neden: 'Karşındakinden davranışını değiştirmesini istiyorsun: {wouldn’t} + yalın fiil.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I wish he’d turn that music down.', durum: 'Yan odadan gelen sesi duyan Nora bunu söylüyor. Ne istiyor?', secenekTr: true,
        secenek: ['Müziğin sesini kısmasını istiyor.', ['Müziğin sesini kıstığı için seviniyor.', '{I wish he would} henüz olmamış bir şeyi ister. Ses hâlâ açık.'], ['Müziğin sesini kendisi kısacak.', 'Cümlenin öznesi {he}: hareketi ondan bekliyor.']],
        tr: 'Şu müziğin sesini bir kıssa.', neden: '{I wish he would turn ... down}: ondan bir hareket bekliyor.', ipucu: ['{he’d} burada {he would}. Kim ne yapsın?', 'Ses şu anda açık mı, kısık mı?'] },
      { id: 'n2', tur: 'sec', durum: 'Arkadaşın yarın ehliyet sınavına giriyor.', cumle: 'Good luck! I ___ you pass.',
        secenek: ['hope', ['wish', '{wish} yanında isim gelir: {I wish you luck}. Cümle kuracaksan {hope}.'], ['want', '{want} bu kalıba girmez: {I want you to pass} olur.']],
        tr: 'Bol şans! Umarım geçersin.', neden: '{hope} + cümle: olabilecek bir şey için.', ipucu: ['Boşluktan sonra bir isim mi var, bir cümle mi?', 'Geçmesi mümkün. Mümkün olanda hangisi?'] },
      { id: 'n3', tur: 'diz', durum: 'Yarım saattir durakta bekliyorsun.', tr: 'Şu otobüs bir gelse artık.', parca: ['I wish', 'the bus', 'would', 'come.'], sahte: ['came', 'comes'],
        neden: 'Bir şey olsun istiyorsun: {I wish} + özne + {would} + yalın fiil.', ipucu: ['Otobüsten bir hareket bekliyorsun.', '{would} yanında yalın fiil.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'stay', fiil: 'could / stay', durum: 'Arkadaşlarınla harika bir akşam, ama son vapur on dakika sonra.', cumle: 'I have to go. I wish I ___ longer.', cevap: ['could stay'],
        tani: { 'can stay': 'Kalamıyorsun. {wish} yanında {can} bir adım geri gider: {could stay}.', 'would stay': 'Kendi işin için {would} değil {could} gelir: {could stay}.', stayed: 'Kalman elinde değil: “kalabilsem” {could stay} ile söylenir.' },
        tr: 'Gitmem gerek. Keşke daha uzun kalabilsem.', neden: 'Kalamıyorsun: {I wish I could} + yalın fiil.', ipucu: ['“Kalabilsem”: hangi yardımcı fiil?', '{can} burada {could} olur.'] },
      { id: 'n5', tur: 'sec', durum: 'Kuzenin yarın evleniyor. Karta yazıyorsun.', cumle: 'I wish you both ___.',
        secenek: ['a long and happy life', ['have a happy life', 'Cümle kuracaksan {hope}: {I hope you have a happy life.} {wish} yanında yalnız isim.'], ['will be very happy', '{wish} yanına {will} gelmez. İsim gelir: {a happy life}.']],
        tr: 'İkinize uzun ve mutlu bir hayat dilerim.', neden: 'Karta iyi dilek yazıyorsun. {wish} kişiyi ve dileği yan yana alır, araya {to} ya da {for} girmez.', ipucu: ['{I wish you luck} kalıbını düşün.', 'Fiil yok, yalnızca isim var.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'would / not / leave', durum: 'Ev arkadaşın ışıkları yine açık bırakmış.', cumle: 'I wish you ___ every light on all night.', cevap: ['wouldn’t leave'],
        tani: { 'did not leave': 'Davranışını değiştirsin istiyorsun. Bu serzeniş {wouldn’t leave} ile söylenir.', 'do not leave': '{wish} yanında {don’t} gelmez. “Bırakmasan”: {wouldn’t leave}.', 'would leave': 'Bu “bıraksan” olur. Bırakmamasını istiyorsun: {wouldn’t leave}.' },
        tr: 'Bütün ışıkları sabaha kadar açık bırakmasan.', neden: 'Sinir bozan davranış: {I wish you wouldn’t} + yalın fiil.', ipucu: ['Yapmasını mı istiyorsun, yapmamasını mı?', '{would} + {not} + yalın fiil.'] },
      { id: 'n7', tur: 'sec', durum: 'Bisikletin yok, her yere yürüyorsun.', cumle: 'I wish I ___ a bike.',
        secenek: ['had', ['would have', 'Bisiklet sahibi olmak bir durum. Durumda past gelir: {had}.'], ['have', '{wish} gerçeğin tersini söyler ve bir adım geri gider: {had}.']],
        tr: 'Keşke bir bisikletim olsa.', neden: 'Yok, olsun istiyorsun: {I wish I had} (Ünite 39).', ipucu: ['Bir hareket mi, bir durum mu?', 'Durumda {would} değil, past.'] },
      { id: 'n8', tur: 'diz', durum: 'Dün akşamki konseri kaçırdın, çünkü çalışıyordun.', tr: 'Keşke orada olabilseydim.', parca: ['I wish', 'I', 'could', 'have', 'been', 'there.'], sahte: ['was', 'would'],
        neden: 'Gidemedin, konser bitti: {could have} + üçüncü biçim. {be, was, been}.', ipucu: ['Konser dün bitti. Tek başına {could} yeter mi?', '{could} + {have} + {be} fiilinin üçüncü biçimi.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'stop', fiil: 'would / stop', durum: 'Kamp yapıyorsunuz, iki gündür yağmur yağıyor.', diyalog: [['Deniz', 'It’s still raining!'], ['Sen', 'I know. I wish it ___ for an hour. Everything is wet.']], cevap: ['would stop'],
        tani: { stopped: 'Yağmurdan bir değişiklik bekliyorsun: {would stop}.', stops: '{hope} olsaydı {stops} olurdu. {wish} yanında {would stop}.', 'will stop': '{wish} yanında {will} bir adım geri gider: {would stop}.' },
        tr: 'Biliyorum. Bir saatliğine dinse bari. Her şey ıslandı.', neden: 'Bir şey değişsin istiyorsun: {I wish it would}.', ipucu: ['Yağmurdan ne yapmasını istiyorsun?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş, Ece’nin geleceği partiyi konuşuyor.', diyalog: [['Sam', 'I hope Ece comes.'], ['Nora', 'I wish Ece was coming.']],
        secenek: ['Sam gelebilir diye bakıyor, Nora gelmeyeceğini biliyor.', ['İkisi de Ece’nin gelmeyeceğini biliyor.', '{I hope} kapıyı açık tutar: Sam için gelmesi mümkün.'], ['Nora gelebilir diye bakıyor, Sam gelmeyeceğini biliyor.', '{I wish} + past gerçeğin tersini söyler. Gelmeyeceğini bilen Nora.']],
        tr: 'Sam: Umarım Ece gelir. Nora: Keşke Ece geliyor olsa.', neden: '{hope}: olabilir. {wish} + past: öyle değil.', ipucu: ['Hangisi gerçeğin tersini söylüyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'come', fiil: 'could / come', durum: 'Kerem seni hafta sonu balığa çağırıyor. Çalışman gerek.', diyalog: [['Kerem', 'We’re going fishing on Sunday. Join us!'], ['Sen', 'I wish I ___, but I’m working.']], cevap: ['could come', 'could'],
        tani: { 'can come': 'Gelemiyorsun: {can} bir adım geri gider, {could come}.', 'would come': 'Kendin için {would} değil {could}: {could come}.', came: '“Gelebilsem” diyorsun: {could come}.' },
        tr: 'Keşke gelebilsem ama çalışıyorum.', neden: 'Kibar bir “gelemem”: {I wish I could}.', ipucu: ['“Gelebilsem”: {can}’in geriye kaymış hâli.'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora apartman yaşamından dert yanıyor. Ona katıl: sen kimin ne yapmasını, neyi yapmamasını istiyorsun? Sonunda iyi bir dilek ekle.', diyalog: [['Nora', 'I wish my neighbours wouldn’t cook fish every single day!'], ['Sen', '...']],
        olcut: ['Bir {I wish ... would} cümlem var.', 'Bir {I wish ... wouldn’t} cümlem var.', 'İyi dileğimi {hope} ile söyledim.'], ornek: 'Poor you! My neighbour is learning the drums. I wish he would practise in the afternoon. And I wish his son wouldn’t play football in the hall. They’re nice people, but I need my sleep. I hope they buy a carpet!' },
      { id: 'o5', tur: 'sec', durum: 'Ekipten Sam bugün son kez geliyor, başka bir şehre taşınıyor.', diyalog: [['Sam', 'So, this is my last day.'], ['Sen', 'We’ll miss you. We ___ you all the best.']],
        secenek: ['wish', ['hope', '{hope} yanında cümle gelir: {We hope you like it there.} {all the best} bir isim öbeği: {wish}.'], ['want', '{want} iyi dilek kurmaz. {wish you all the best} yerleşik bir kalıp.']],
        tr: 'Seni özleyeceğiz. Sana her şeyin en iyisini diliyoruz.', neden: 'Vedalaşırken iyi dilek veriyorsun. {hope} arkasına cümle ister, {wish} ise kişiyi ve dileği doğrudan alır.', ipucu: ['{all the best} bir cümle mi, bir isim öbeği mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'interrupt', fiil: 'would / not / interrupt', durum: 'Ekip toplantısı bitti. Deniz bütün toplantı boyunca lafını kesti.', diyalog: [['Mina', 'You look angry. What’s wrong?'], ['Sen', 'It’s Deniz. I wish he ___ me all the time.']], cevap: ['wouldn’t interrupt'],
        tani: { 'did not interrupt': 'Serzenişte {would} daha uygun: davranışını değiştirsin istiyorsun, {wouldn’t interrupt}.', 'does not interrupt': '{wish} yanında {doesn’t} gelmez: {wouldn’t interrupt}.', 'would interrupt': 'Bu “kesse” olur. Kesmemesini istiyorsun: {wouldn’t interrupt}.' },
        tr: 'Deniz yüzünden. Sürekli lafımı kesmese.', neden: 'Tekrarlanan, sinir bozan davranış: {I wish he wouldn’t}.', ipucu: ['Kesmesini mi istiyorsun, kesmemesini mi?'] },
      { id: 'o7', tur: 'diz', durum: 'Arkadaşın dağdan fotoğraf gösteriyor. O gün sen hastaydın.', tr: 'Keşke seninle gelebilseydim.', parca: ['I wish', 'I', 'could', 'have', 'come', 'with you.'], sahte: ['came', 'can'],
        neden: 'Gidemedin, gezi bitti: {could have} + üçüncü biçim. {come, came, come}.', ipucu: ['Gezi bitti: {could} yanına bir parça daha gerekiyor.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Yaşadığın şehre bir mektup yaz. Neleri değiştirsin istersin, neyi yapamadığına üzülüyorsun, ona ne dilersin?',
        olcut: ['Değişmesini istediklerim {would} ile.', 'Elimden gelmeyen {could} ile.', 'Şu anki durumu past ile söyledim.'], ornek: 'Dear Ankara, I love you, but I wish your winters were shorter. I wish the buses would come on time. I wish your drivers wouldn’t use their horns at night. I wish I could swim after work, but you haven’t got a sea! I hope you get more trees. I wish you a quiet night.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yakın bir arkadaşın uzağa taşınıyor. Ona bir veda kartı yaz: iyi dilekler, umutlar ve bir “keşke”.', kariyer: 'Sevdiğin bir iş arkadaşın ayrılıyor. Ona bir veda kartı yaz: iyi dilekler, umutlar ve bir “keşke”.',
        olcut: ['{wish} + kişi + isim kullandım.', '{hope} arkasında sıradan bir cümle var.', '“Keşke” cümlem olmayan bir şeyi söylüyor.'], ornek: 'Dear Mina, I can’t believe you’re leaving! I wish you luck in your new city. I hope you find a flat near a park. I hope people there laugh at your jokes, too. I wish I could put you in my pocket. Come back and see us soon!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Evdeki bir eşya konuşabilseydi senden ne isterdi? Buzdolabı, telefon ya da bir çorap seç ve onun ağzından yaz.',
        olcut: ['En az iki {I wish you would / wouldn’t} cümlesi.', 'Bir {I wish I could} cümlesi.', 'Yalın fiilleri kontrol ettim.'], ornek: 'I’m your phone, and I’m tired. I wish you would put me down at dinner. I wish you wouldn’t take me to bed every night. I wish I could sleep for one whole day. I hope you read this message!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Kartlarda {We wish you ...}, şarkılarda ve filmlerde {I wish I could ...} çok geçer. Bir örnek bul ya da hatırla. Hangi {wish} bu: iyi dilek mi, keşke mi? Aynı kalıpla kendi cümleni kur.',
        olcut: ['Gerçek bir örnek yakaladım.', 'Hangi {wish} olduğunu söyledim.', 'Aynı kalıpla kendi cümlemi kurdum.'], ornek: 'A birthday card says: We wish you a wonderful year. That’s a good wish, because there’s a noun after “you”. My sentence: I wish my grandma good health and a lot of cake!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’m sorry you’re ill. I ___ you feel better tomorrow.', secenek: ['hope', ['wish', '{wish} yanında isim gelir. Burada bir cümle var: {hope}.'], ['would', '{would} tek başına dilek kurmaz. {I hope you feel better}.']], tr: 'Hasta olduğuna üzüldüm. Umarım yarın daha iyi hissedersin.', neden: 'Olabilir bir şey + cümle: {hope}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'write', fiil: 'would / write', cumle: 'We never hear from Deniz. I wish he ___ to us.', cevap: ['would write'], tani: { writes: '{hope} ile {writes} olurdu. {wish} + {would write}.', 'will write': '{will} bir adım geri gider: {would write}.', wrote: 'Ondan bir hareket bekliyorsun: {would write}.' }, tr: 'Deniz’den hiç haber alamıyoruz. Bize bir yazsa artık.', neden: 'Ondan bir hareket bekliyorsun: {I wish he would}.' },
      { id: 'h3', tur: 'sec', cumle: 'I wish I ___ sing better. Everyone leaves when I start!', secenek: ['could', ['can', '{wish} yanında {can} bir adım geri gider: {could}.'], ['would', 'Kendi becerin için {would} değil {could}.']], tr: 'Keşke daha iyi şarkı söyleyebilsem. Ben başlayınca herkes gidiyor!', neden: 'Yapamıyorsun: {I wish I could}.' },
      { id: 'h4', tur: 'sec', cumle: 'I wish our flat ___ a balcony. It’s so hot inside.', secenek: ['had', ['would have', 'Balkonun olması bir durum: {had}.'], ['has', '{wish} gerçeğin tersi için bir adım geri gider: {had}.']], tr: 'Keşke dairemizin balkonu olsa. İçerisi çok sıcak.', neden: 'Şu anki durum, tersi isteniyor: {wish} + past.' },
      { id: 'h5', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'could / have / see', cumle: 'Dad’s face was so funny! I wish you ___ it.', cevap: ['could have seen', 'had seen'], tani: { 'could see': 'O an geçti: {could have seen}.', 'would see': 'Olup bitmiş bir an: {could have seen}.' }, tr: 'Babamın yüzü öyle komikti ki! Keşke görebilseydin.', neden: 'Göremedin, an geçti: {could have} + üçüncü biçim. {had seen} de olur: “görseydin”.' },
      { id: 'h6', tur: 'diz', tr: 'Benimle öyle konuşmasan.', parca: ['I wish', 'you', 'wouldn’t', 'talk to me', 'like that.'], sahte: ['don’t'], neden: 'Rahatsız eden davranış: {I wish you wouldn’t} + yalın fiil.' }
    ],

    uret: [
      function () {
        var o = al(DEGISSE), t = {};
        t[T.dil.v2(o[2])] = 'Ondan bir hareket bekliyorsun: {would ' + o[2] + '}.';
        t[T.dil.ekS(o[2])] = 'Bu biçim {hope} ile gelir. {wish} + {would ' + o[2] + '}.';
        t['will ' + o[2]] = '{will} bir adım geri gider: {would ' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: 'would / ' + o[2], tani: t, cumle: o[0] + ' I wish ' + o[1] + ' ___' + son(o[3]) + '.', cevap: ['would ' + o[2]], tr: o[4] + ' ' + o[5], neden: 'Bir şey değişsin istiyorsun: {I wish ... would} + yalın fiil.' };
      },
      function () {
        var o = al(EDEMEM), t = {};
        t['can ' + o[1]] = '{wish} yanında {can} bir adım geri gider: {could ' + o[1] + '}.';
        t['would ' + o[1]] = 'Kendin için {would} değil {could}: {could ' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: 'could / ' + o[1], tani: t, cumle: o[0] + ' I wish I ___' + son(o[2]) + '.', cevap: ['could ' + o[1]], tr: o[3] + ' ' + o[4], neden: 'Elinden gelmiyor: {I wish I could} + yalın fiil.' };
      },
      function () {
        var o = R.sec(DILEK);
        return { tur: 'sec', cumle: o[0] + ' I ___ ' + o[1] + ' ' + T.dil.ekS(o[2]) + son(o[3]) + '.',
          secenek: ['hope', ['wish', 'Arkada sıradan bir cümle var ve olması mümkün: {hope}.'], ['want', '{want} arkasına böyle bir cümle almaz. Umut için {hope}.']],
          tr: o[4] + ' ' + o[5], neden: 'Olabilecek bir şey + cümle: {I hope ' + o[1] + ' ' + T.dil.ekS(o[2]) + '}.' };
      }
    ]
  });
})();
