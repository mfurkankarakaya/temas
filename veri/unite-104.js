/* Ünite 104: quite, pretty, rather, fairly */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] a’nın yeri */
  var YER = {
    gunluk: [['It was ', 'quite a nice', 'a quite nice', '{quite} {a} kelimesinin önüne geçer: {quite a}.', 'quite nice', 'Sonda tekil isim var, {a} da gerekir: {quite a nice}.', ' day.', 'Epey güzel bir gündü.'], ['She’s ', 'a pretty good', 'pretty a good', '{pretty} {a} kelimesinin arkasında: {a pretty good}.', 'pretty good', 'Sonda tekil isim var, {a} da gerekir.', ' singer.', 'Oldukça iyi bir şarkıcı.'], ['They live ', 'quite near', 'near quite', '{quite} önde durur: {quite near}.', 'quite a near', 'İsim yok, {a} neye tutunsun: {quite near}.', ' the sea.', 'Denize epey yakın oturuyorlar.'], ['He’s got ', 'quite a lot', 'a quite lot', '{quite} {a} kelimesinin önüne geçer: {quite a lot}.', 'quite lot', '{a lot} bölünmez: {quite a lot}.', ' of cousins.', 'Epey çok kuzeni var.'], ['It’s ', 'a fairly old', 'fairly an old', '{fairly} {a} kelimesinin arkasında: {a fairly old}.', 'fairly old', 'Sonda tekil isim var, {a} da gerekir.', ' car, but it works.', 'Oldukça eski bir araba ama çalışıyor.']],
    kariyer: [['It’s ', 'quite a big', 'a quite big', '{quite} {a} kelimesinin önüne geçer: {quite a}.', 'quite big', 'Sonda tekil isim var, {a} da gerekir: {quite a big}.', ' company.', 'Epey büyük bir şirket.'], ['That’s ', 'a pretty good', 'pretty a good', '{pretty} {a} kelimesinin arkasında: {a pretty good}.', 'pretty good', 'Sonda tekil isim var, {a} da gerekir.', ' idea.', 'Oldukça iyi bir fikir.'], ['We had ', 'quite a few', 'a quite few', '{quite} {a} kelimesinin önüne geçer: {quite a few}.', 'quite few', '{a few} bölünmez: {quite a few}.', ' problems at first.', 'Başta epey sorunumuz oldu.'], ['The test was ', 'fairly easy', 'easy fairly', '{fairly} önde durur: {fairly easy}.', 'a fairly easy', 'İsim yok, {a} neye tutunsun: {fairly easy}.', '.', 'Sınav oldukça kolaydı.'], ['It was ', 'quite a surprise', 'a quite surprise', '{quite} {a} kelimesinin önüne geçer: {quite a surprise}.', 'quite surprise', 'Tekil isim {a} ister: {quite a surprise}.', '.', 'Epey sürpriz oldu.']]
  };
  /* [cümle başı, cevap, sıfat, devam, TR] quite = tamamen */
  var TAM = [['Are you ', 'quite sure', 'sure', ' about that?', 'Bundan tamamen emin misin?'], ['I’m afraid that’s ', 'quite impossible', 'impossible', '.', 'Korkarım bu kesinlikle imkânsız.'], ['You’re ', 'quite right', 'right', '. I’m sorry.', 'Tamamen haklısın. Özür dilerim.'], ['The two brothers are ', 'quite different', 'different', '.', 'İki kardeş birbirinden tamamen farklı.'], ['It’s ', 'quite safe', 'safe', '. My grandmother does it every day.', 'Tamamen güvenli. Ninem her gün yapıyor.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] not quite, fiille quite, rather */
  var OTEKI = [['Dinner’s ', 'not quite', 'quite not', '{not} önce gelir: {not quite ready}.', 'no quite', 'Sıfatı {not} ile olumsuzlaştır: {not quite}.', ' ready. Five more minutes!', 'Yemek tam hazır değil. Beş dakika daha!'], ['I ', 'quite like', 'like quite', '{quite} fiilin önüne geçer: {quite like}.', 'am quite like', '{like} bir fiil, {am} istemez.', ' this song.', 'Bu şarkıyı epey severim.'], ['I didn’t ', 'quite understand', 'understand quite', '{quite} fiilin önüne geçer: {quite understand}.', 'quite understood', '{didn’t} geçmişi taşıyor, fiil yalın.', ' the question.', 'Soruyu tam anlamadım.'], ['It’s ', 'rather cold', 'cold rather', '{rather} sıfatın önünde: {rather cold}.', 'rather a cold', 'İsim yok, {a} neye tutunsun: {rather cold}.', ' in here. Is the window open?', 'Burası biraz fazla soğuk. Pencere açık mı?']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 104,
    slogan: 'Fena değil, hatta epey iyi',
    kesif: {
      tur: 'tahmin',
      giris: 'Biri senin yemeğini tattı ve yüzünü gizlemeye çalışıyor. Seçtiği küçük kelime onu ele veriyor. Durumu oku, uyan cümleyi seç.',
      belirtiler: [
        { tr: 'Misafir kaşığı bırakmıyor, ikinci tabağı kendi aldı. Gülümsüyor.', secenek: ['It’s pretty good!', 'It’s rather salty.'], ipucu: 'Memnun mu, bir derdi mi var?', not: '✓ pretty good: “bayağı iyi”. Konuşma dilinin sıcak kelimesi.' },
        { tr: 'Misafir suya uzandı, bir bardak, bir bardak daha.', secenek: ['It’s rather salty.', 'It’s pretty good!'], ipucu: 'Su içen biri neyden şikâyet eder?', not: '✓ rather: “biraz fazla”. Çoğu zaman hoşa gitmeyen şeyle gelir.' },
        { tr: 'Karnın aç ama fırın daha ötmedi. İki dakika var.', secenek: ['It isn’t quite ready.', 'It’s quite impossible.'], ipucu: 'Hazır mı, neredeyse mi?', not: '✓ not quite: “tam değil, az kaldı”.' }
      ],
      sonuc: 'Hepsi “oldukça” ama tonları ayrı. {pretty, quite}: bayağı. {fairly}: idare eder, daha zayıf. {rather}: biraz fazla, beklenenden çok. {not quite}: tam değil.'
    },
    ogren: {
      sezdir: 'İngiliz bir arkadaşın yaptığın resme bakıp {It’s quite good} dedi. Sevinsen mi? Sesine bağlı: heyecanla söylediyse “bayağı iyi”, dümdüz söylediyse “eh, fena değil”. Türkçedeki “güzel, güzel” de öyledir: bir kere mi dendi, iki kere mi?',
      mantik: [
        '{very} ile {a bit} arasında dört kelime oturur. {quite} ve {pretty} birbirine yakın, {pretty} daha gündelik. {fairly} bir basamak aşağıda: “iyi sayılır”. {rather} çoğu zaman “biraz fazla” ya da “beklediğimden çok” der: {It’s rather late. The film was rather good!}',
        '{a} kelimesinin yeri değişir: {quite a nice hotel} ama {a pretty nice hotel, a fairly nice hotel}. {quite} fiille de gelir: {I quite like it}. {sure, right, safe, different, impossible} yanında ise “tamamen” demek: {You’re quite right}.'
      ],
      kurulum: [
        ['Sıfatla', 'It’s quite / pretty / fairly / rather cold.', 'dördü de sıfatın önünde'],
        ['quite a', 'It’s quite a nice place.', 'quite + a / an + sıfat + isim'],
        ['a pretty', 'It’s a pretty nice place.', 'a + pretty / fairly + sıfat + isim'],
        ['Fiille', 'I quite like it.', 'quite + like / enjoy'],
        ['Tam değil', 'I’m not quite ready.', 'not quite + sıfat']
      ],
      kullanim: [
        { ad: 'Bayağı', ac: '{quite, pretty}: “very” değil ama az da değil.', gunluk: [['I’m pretty tired. Let’s go home.', 'Bayağı yorgunum. Eve gidelim.']], kariyer: [['Business is quite good this month.', 'Bu ay işler epey iyi.']] },
        { ad: 'İdare eder', ac: '{fairly}: olumlu ama ölçülü.', gunluk: [['My room’s fairly big, but I’d like a balcony.', 'Odam büyük sayılır ama balkon isterdim.']], kariyer: [['The report’s fairly clear.', 'Rapor yeterince açık sayılır.']] },
        { ad: 'Biraz fazla', ac: 'Beğenmediğini kırmadan söylersin; “biraz fazla karanlık” gibi.', gunluk: [['It’s rather dark in here.', 'Burası biraz fazla karanlık.']], kariyer: [['The price is rather high.', 'Fiyat biraz yüksek.']] },
        { ad: 'Tamamen', ac: '{quite sure, quite right, quite different}.', gunluk: [['I’m quite sure I locked the door.', 'Kapıyı kilitlediğimden tamamen eminim.']], kariyer: [['You’re quite right. It’s my mistake.', 'Tamamen haklısınız. Benim hatam.']] },
        { ad: 'Epey çok', ac: '{quite a lot, quite a few}.', gunluk: [['We’ve got quite a lot of food.', 'Epey yiyeceğimiz var.']], kariyer: [['Quite a few people came.', 'Epey insan geldi.']] }
      ],
      yazim: [
        ['quite / quiet', 'quite: “kuayt”, tek hece. quiet: “kuayıt”, sessiz. Son iki harfe bak.'],
        ['pretty', 'Sıfatın önünde “bayağı”, tek başına “güzel”: pretty good, a pretty dress.']
      ],
      tuzaklar: [
        { yanlis: 'It’s a quite nice hotel.', dogru: 'It’s quite a nice hotel.', neden: '“Oldukça güzel bir otel” sırası {a quite} dedirtir. {quite}, {a} kelimesinin önüne atlar.' },
        { yanlis: 'It’s pretty a big house.', dogru: 'It’s a pretty big house.', neden: '{quite a} kalıbını {pretty} ile karıştırma: {a} önde kalır.' },
        { yanlis: 'Be quite! The baby’s asleep.', dogru: 'Be quiet! The baby’s asleep.', neden: '{quite} “oldukça”, {quiet} “sessiz”. İki harfin yeri değişince anlam uçar.' },
        { yanlis: 'I like quite this song.', dogru: 'I quite like this song.', neden: '{quite} fiilin önünde durur, fiille nesnesinin arasına girmez.' },
        { yanlis: 'I’m quite not ready.', dogru: 'I’m not quite ready.', neden: '“Tam hazır değilim” için {not} öne gelir: {not quite}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Dinner’s not quite ready.', durum: 'Mutfaktan ses geldi, sen masada çatalla bekliyorsun. Ne dedi?', secenekTr: true,
        secenek: ['Yemek tam hazır değil, az kaldı.', ['Yemek hazır, sessizce gel.', 'Sessiz {quiet} olurdu. {not quite}: tam değil.'], ['Yemek hiç hazır değil.', 'O {not ready at all} olurdu. {not quite}: az kaldı.']],
        tr: 'Yemek tam hazır değil.', neden: '{not quite} + sıfat: “tam ... değil, neredeyse”.', ipucu: ['{not quite} ne kadar uzak bir “değil”?', 'Çatalı bırak ama uzağa gitme.'] },
      { id: 'n2', tur: 'sec', durum: 'Otelden çıkıyorsunuz. Yorum yazacaksın, üç buçuk yıldız kıvamında.', cumle: 'It’s ___ hotel.',
        secenek: ['quite a nice', ['a quite nice', '{quite} {a} kelimesinin önüne geçer: {quite a nice}.'], ['quite nice', 'Sonda tekil isim var, {a} da gerekir: {quite a nice hotel}.']],
        tr: 'Epey güzel bir otel.', neden: 'Otel fena değil, ama harika da değil. {quite} övgüyü yarıda tutar ve {a}’nın önüne gelir.', ipucu: ['{such a} ile aynı dizilir.', '{a} hangi kelimenin arkasında durur?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'pretty', fiil: 'pretty / good', durum: 'Ali ilk kez yemek yaptı. Tattın, kaşların kalktı, şaşırdın.', cumle: 'Hey, this is ___!', cevap: ['pretty good'],
        tani: { 'good pretty': '{pretty} sıfatın önünde durur: {pretty good}.', 'a pretty good': 'İsim yok, {a} neye tutunsun: {pretty good}.', 'prety good': 'İki {t}: {pretty}.', 'pretty well': '{is} arkasında sıfat: {pretty good}.' },
        tr: 'Hey, bu bayağı iyi!', neden: '{pretty} + sıfat: “bayağı”. Konuşma dilinin gözdesi.', ipucu: ['“Bayağı iyi”: “güzel” demek olan kelimenin ikinci işi.', 'Dereceyi söyleyen kelime önde.'] },
      { id: 'n4', tur: 'diz', durum: 'Radyoda bir şarkı başladı, ayağın kendiliğinden tempo tutuyor.', tr: 'Bu şarkıyı epey severim.', parca: ['I', 'quite', 'like', 'this song.'], sahte: ['quiet', 'am'],
        neden: '“Epey seviyorum” derken {quite} fiili ayarlar. Bu yüzden sona değil, fiilin hemen önüne gelir.', ipucu: ['{quite} mi, {quiet} mi? Son harflere bak.', 'Dereceyi söyleyen kelime fiilin önünde.'] },
      { id: 'n5', tur: 'sec', durum: 'Bebek nihayet uyudu. Kapıda beş neşeli misafir belirdi.', cumle: 'Shh! Please be ___!',
        secenek: ['quiet', ['quite', '{quite} “oldukça” demek. Sessiz: {quiet}.'], ['quietly', '{be} arkasında sıfat: {quiet}.']],
        tr: 'Şşş! Lütfen sessiz olun!', neden: '{quiet}: sessiz. {quite}: oldukça. Harfler aynı, sıra başka.', ipucu: ['İki heceli olan: “kuayıt”.', 'Son iki harf {-et}.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'quite', fiil: 'quite / lot', durum: 'Kuzenin on yaşında, odasında yüz kırk oyuncak araba saydın.', cumle: 'You’ve got ___ of cars, haven’t you?', cevap: ['quite a lot'],
        tani: { 'a quite lot': '{quite} {a} kelimesinin önüne geçer: {quite a lot}.', 'quite lot': '{a lot} bölünmez: {quite a lot}.', 'quite lots': 'Kalıbı {quite a lot}.', 'quiet a lot': '{quiet} sessiz demek. Oldukça: {quite}.' },
        tr: 'Epey çok araban var, değil mi?', neden: 'Yüz kırk araba çok, ama “aşırı” demek istemiyorsun. {quite} {a lot} önüne gelir: “epey çok”.', ipucu: ['{a lot of} kalıbının önüne bir kelime.', '{a} yerinde kalıyor, derece onun önünde.'] },
      { id: 'n7', tur: 'sec', durum: 'Lokantada hesap geldi. Yüksek ama kavga çıkaracak kadar da değil.', cumle: 'Hmm. It’s ___ expensive.',
        secenek: ['rather', ['rather a', 'İsim yok, {a} neye tutunsun: {rather expensive}.'], ['rather than', '{rather than} “yerine” demek. Dereceyi {rather} söyler.']],
        tr: 'Hım. Biraz pahalı.', neden: '{rather} + sıfat: “biraz fazla”. Nazik bir şikâyet.', ipucu: ['Cümle sıfatla bitiyor.', 'Tek kelimelik nazik bir şikâyet lazım.'] },
      { id: 'n8', tur: 'diz', durum: 'Mahalledeki yeni fırını anlatıyorsun.', tr: 'Oldukça iyi bir fırın.', parca: ['It’s', 'a', 'pretty', 'good', 'bakery.'], sahte: ['prettily', 'well'],
        neden: '“Oldukça iyi” derken {pretty} sıradan yerinde, {a} arkasında durur. {quite} olsaydı {a} önüne geçerdi.', ipucu: ['Bu kelimeyle {a} önde kalır.', '{bakery} isim, onu anlatan sıfat.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'quite', fiil: 'not / quite / ready', durum: 'Taksi kornaya bastı. Bir ayağında çorap var, öbüründe yok.', diyalog: [['Sam', 'The taxi’s here! Are you ready?'], ['Sen', 'I’m ___! Two minutes!']], cevap: ['not quite ready'],
        tani: { 'quite not ready': '{not} öne gelir: {not quite ready}.', 'not quiet ready': '{quiet} sessiz demek: {not quite ready}.', 'not ready quite': 'Sıra {not + quite + sıfat}: {not quite ready}.', 'not ready': 'Az kaldığını söyle: {not quite ready}.' },
        tr: 'Tam hazır değilim! İki dakika!', neden: '{not quite} + sıfat: neredeyse, ama değil.', ipucu: ['“Tam ... değil”: üç kelime, {not} en önde.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı planı tartışıyor.', diyalog: [['Ali', 'I’m quite sure it’s safe.'], ['Nora', 'I’m not quite sure it’s safe.']],
        secenek: ['Ali tamamen emin, Nora’nın içinde bir kuşku var.', ['Nora tamamen emin, Ali’nin içinde bir kuşku var.', '{quite sure}: tamamen emin. Bunu söyleyen Ali.'], ['İkisi de planı tehlikeli buluyor.', 'Ali {safe} diyor ve bundan emin.']],
        tr: 'Ali: Güvenli olduğundan tamamen eminim. Nora: Güvenli olduğundan tam emin değilim.', neden: '{sure} yanında {quite} “tamamen” demek. {not quite}: tam değil.', ipucu: ['{sure} yanında {quite} “oldukça” değil. Ne kadar emin?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'quite', fiil: 'quite / surprise', durum: 'Deniz işi bırakıp sirke katılmış. Fotoğrafta bir devekuşunun yanında duruyor.', diyalog: [['Mina', 'Did you know about this?'], ['Sen', 'No! It was ___!']], cevap: ['quite a surprise'],
        tani: { 'a quite surprise': '{quite} {a} kelimesinin önüne geçer: {quite a surprise}.', 'quite surprise': 'Tekil isim {a} ister: {quite a surprise}.', 'quite surprising': 'Bu da olur. Burada {surprise} ismiyle: {quite a surprise}.', 'quiet a surprise': '{quiet} sessiz demek: {quite a surprise}.' },
        tr: 'Hayır! Epey sürpriz oldu!', neden: '{quite a} + isim, sıfat olmadan da: “epey bir ...”.', ipucu: ['{surprise} burada isim. {a} nereye gider?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ilk iş gününü soruyor. Ne çok güzel ne çok kötü: her şeye ölçülü bir not ver.', diyalog: [['Nora', 'So, how was your first day?'], ['Sen', '...']],
        olcut: ['{pretty, quite, fairly, rather}: en az üçü.', 'Bir {quite a} + isim.', 'Bir {not quite} ya da {quite like}.'], ornek: 'It was quite a good day, actually. The people are pretty friendly, and the coffee’s fairly good. My desk is rather small, though. I share it with a printer. I quite like my boss. I didn’t quite understand her jokes, but I laughed. There were quite a lot of forms. I’m pretty tired now, but I’m going back tomorrow.' },
      { id: 'o5', tur: 'sec', durum: 'Haritaya göre müze bu sokakta. Bu sokakta yalnızca bir balıkçı var.', diyalog: [['Ece', 'You were right. It’s the next street.'], ['Kerem', 'No problem. It’s ___ confusing map.']],
        secenek: ['quite a', ['a quite', '{quite} {a} kelimesinin önüne geçer: {quite a}.'], ['quite', 'Sonda tekil isim var, {a} da gerekir: {quite a confusing map}.']],
        tr: 'Sorun değil. Epey kafa karıştırıcı bir harita.', neden: '“Epey karışık bir harita” derken {a} beklenen yerde durmaz. {quite} onun önüne geçer: {quite a}.', ipucu: ['{map} tekil bir isim.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'quite', fiil: 'quite / right', durum: 'Satranç bilen sekiz yaşındaki kuzenin taşı senin yerine geri koydu.', diyalog: [['Deniz', 'The horse can’t go there.'], ['Sen', 'You’re ___. Sorry. Where can it go?']], cevap: ['quite right'],
        tani: { 'right quite': '{quite} önde durur: {quite right}.', 'quiet right': '{quiet} sessiz demek: {quite right}.', 'quite rightly': '{are} arkasında sıfat: {quite right}.', 'quite a right': 'İsim yok, {a} neye tutunsun: {quite right}.' },
        tr: 'Tamamen haklısın. Özür dilerim. Nereye gidebilir?', neden: '{right} yanında {quite} “tamamen” demek.', ipucu: ['“Tamamen haklısın”: {right} yanındaki derece kelimesi önde.'] },
      { id: 'o7', tur: 'diz', durum: 'Sam sana telefonda uzun uzun bir oyunun kurallarını anlattı. Üçüncü kuralda koptun.', tr: 'Kusura bakma, son kısmı tam anlamadım.', parca: ['Sorry,', 'I didn’t', 'quite', 'understand', 'the last part.'], sahte: ['understood', 'quiet'],
        neden: '{didn’t quite} + yalın fiil: “tam ... -medim”. Kibar bir can simidi.', ipucu: ['Dereceyi söyleyen kelime fiilin önünde. {didn’t} yanında fiil yalın.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dünyanın en ölçülü maceracısısın. Yanardağdan atladın, ejderhayla tanıştın, uzaya çıktın ama hep “fena değildi” diye anlatıyorsun. Günlüğünden bir sayfa yaz.',
        olcut: ['{quite, pretty, fairly, rather}: dördü de geçsin.', 'Bir {quite a} ve bir {a pretty / fairly}.', 'Bir {not quite}.'], ornek: 'Monday. I jumped over a volcano. It was rather warm. I met a dragon on the other side, and we had quite a nice lunch. He’s a fairly good cook, but he burns the bread. In the afternoon I went to space. It’s pretty quiet up there, and there’s quite a lot of parking. I didn’t quite land on the moon. I landed next to it. My shoes are rather dirty now. I was home by six. It was quite a normal day.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yaşadığın semti taşınmayı düşünen birine dürüst ve ölçülü biçimde anlat: neler epey iyi, neler biraz fazla?', kariyer: 'İş yerini başvurmayı düşünen birine dürüst ve ölçülü biçimde anlat: neler epey iyi, neler biraz fazla?',
        olcut: ['Dört dereceden en az üçü.', 'Bir {quite a} + isim.', 'Bir {rather} ile nazik şikâyet.'], ornek: 'It’s quite a small company, so you’ll know everyone by Wednesday. The pay is fairly good, and the holidays are pretty long. The work can be rather boring in winter. I quite like the building, but the lift’s very slow. Quite a few people bring their dogs. The coffee isn’t quite coffee, but we call it that.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir İngiliz lordu kalesinde su bastığını, çatının uçtuğunu, ailenin kaybolduğunu misafirlerine belli etmemeye çalışıyor. Konuşmasını yaz.',
        olcut: ['En az üç {rather} ya da {quite}.', 'Felaket büyük, kelimeler küçük.', 'Bir {not quite}.'], ornek: 'Good evening! Do come in. It’s rather wet in the hall tonight, so please take a boat. We had quite a strong wind this morning. The roof isn’t quite where it was. You can see the stars pretty well now, and that’s rather lovely. My wife is fairly near, I think. I heard her an hour ago. Dinner’s not quite ready because the cook has left. I’m quite sure he’ll be back. He took the spoons.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Yorumlarda {pretty good}, filmlerde {quite right}, çevirilerde {not quite} geçer. Üç örnek bul ya da hatırla. Bayağı mı, tamamen mi, tam değil mi?',
        olcut: ['Gerçek örnekler yakaladım.', '{quite} hangi anlamda, söyledim.', 'Kendi ölçülü yorumumu yazdım.'], ornek: 'In a review I read: Pretty good for the price. It means “not bad”. In an old film a man says: Quite right! Here it means “completely”. My language app said: Not quite! It’s a kind way to say “no”. My review of this week: Fairly busy, rather cold, pretty funny.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The film was ___ good, but the book’s better.', secenek: ['pretty', ['a pretty', 'İsim yok, {a} neye tutunsun: {pretty good}.'], ['prettier', '{good} önünde derece kelimesi: {pretty good}.']], tr: 'Film bayağı iyiydi ama kitabı daha iyi.', neden: '{pretty} + sıfat.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'quite', fiil: 'quite / long time', cumle: 'We waited ___, so I read the menu four times.', cevap: ['quite a long time', 'for quite a long time'], tani: { 'a quite long time': '{quite} {a} kelimesinin önüne geçer: {quite a long time}.', 'quite long time': 'Tekil isim {a} ister: {quite a long time}.', 'for a quite long time': '{quite} {a} kelimesinin önüne geçer: {quite a long time}.' }, tr: 'Epey uzun bekledik, ben de menüyü dört kere okudum.', neden: '{quite a} + sıfat + isim.' },
      { id: 'h3', tur: 'sec', cumle: 'They’re twins, but they’re ___ different.', secenek: ['quite', ['quiet', '{quiet} sessiz demek. Tamamen: {quite}.'], ['quite a', 'İsim yok, {a} neye tutunsun: {quite different}.']], tr: 'İkizler ama birbirlerinden tamamen farklılar.', neden: '{different} yanında {quite} “tamamen” demek.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'quite', fiil: 'quite / enjoy', cumle: 'I didn’t want to go, but I ___ it in the end.', cevap: ['quite enjoyed'], tani: { 'enjoyed quite': '{quite} fiilin önünde: {quite enjoyed}.', 'quite enjoy': 'Bitti gitti: {quite enjoyed}.', 'quiet enjoyed': '{quiet} sessiz demek: {quite enjoyed}.', 'was quite enjoyed': '{enjoy} kendi başına fiil: {quite enjoyed}.' }, tr: 'Gitmek istemiyordum ama sonunda epey keyif aldım.', neden: '{quite} + fiil: {quite like, quite enjoy}.' },
      { id: 'h5', tur: 'sec', cumle: '___ people forgot their umbrellas. I counted nineteen.', secenek: ['Quite a few', ['A quite few', '{quite} {a} kelimesinin önüne geçer: {quite a few}.'], ['Quite few', '{a few} bölünmez: {quite a few}.']], tr: 'Epey insan şemsiyesini unutmuş. On dokuz saydım.', neden: '{quite a few} = epey, az değil.' },
      { id: 'h6', tur: 'diz', tr: 'Burası oldukça sessiz.', parca: ['It’s', 'fairly', 'quiet', 'here.'], sahte: ['quietly', 'fair'], neden: '{fairly} derece, {quiet} sessiz. {quite} ile karıştırma.' }
    ],

    uret: [
      function () {
        var o = al(YER);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{quite a nice day} ama {a pretty nice day, a fairly nice day}.' };
      },
      function () {
        var o = R.sec(TAM), t = {};
        t[o[2] + ' quite'] = '{quite} önde durur: {' + o[1] + '}.';
        t['quiet ' + o[2]] = '{quiet} sessiz demek: {' + o[1] + '}.';
        t[o[2]] = '“Tamamen” için {quite} de gerekir: {' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: 'quite', fiil: 'quite / ' + o[2], tani: t, cumle: o[0] + '___' + o[3], cevap: [o[1]], tr: o[4], neden: '{sure, right, safe, different, impossible} yanında {quite} “tamamen” demek.' };
      },
      function () {
        var o = R.sec(OTEKI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Derece kelimesi neyi açıyorsa onun önünde durur. {not} hepsinden önce gelir.' };
      }
    ]
  });
})();
