/* Ünite 102: so ve such */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var HANGI = {
    gunluk: [['It was ', 'such a', 'so', 'Arkada isim var ({night}): {such a}.', 'such', 'Tekil isim {a} ister: {such a cold night}.', ' cold night that the cat came home.', 'Öyle soğuk bir geceydi ki kedi eve geldi.'], ['The soup was ', 'so', 'such', 'Arkada yalnızca sıfat var: {so hot}.', 'such a', 'İsim yok, {a} neye tutunsun: {so hot}.', ' hot that I cried.', 'Çorba o kadar sıcaktı ki ağladım.'], ['You’ve got ', 'such', 'such a', '{hair} sayılmaz, {a} almaz: {such beautiful hair}.', 'so', 'Arkada isim var ({hair}): {such}.', ' beautiful hair!', 'Ne kadar güzel saçların var!'], ['Why are you ', 'so', 'such', 'Arkada yalnızca sıfat var: {so angry}.', 'such an', 'İsim yok, {an} neye tutunsun: {so angry}.', ' angry?', 'Neden bu kadar kızgınsın?'], ['They’re ', 'such', 'so', 'Arkada isim var ({people}): {such}.', 'such a', '{people} çoğul, {a} almaz: {such nice people}.', ' nice people.', 'Çok iyi insanlar.']],
    kariyer: [['It’s ', 'such a', 'so', 'Arkada isim var ({job}): {such a}.', 'such', 'Tekil isim {a} ister: {such a boring job}.', ' boring job.', 'O kadar sıkıcı bir iş ki.'], ['You explained it ', 'so', 'such', 'Arkada yalnızca zarf var: {so clearly}.', 'such a', 'İsim yok, {a} neye tutunsun: {so clearly}.', ' clearly. Thank you!', 'Ne kadar açık anlattın. Teşekkürler!'], ['We didn’t expect ', 'such', 'so', 'Arkada isim var ({questions}): {such}.', 'such a', '{questions} çoğul, {a} almaz: {such difficult questions}.', ' difficult questions.', 'Bu kadar zor sorular beklemiyorduk.'], ['The office is ', 'so', 'such', 'Arkada yalnızca sıfat var: {so quiet}.', 'such a', 'İsim yok, {a} neye tutunsun: {so quiet}.', ' quiet today.', 'Ofis bugün o kadar sessiz ki.'], ['She made ', 'such a', 'so', 'Arkada isim var ({speech}): {such a}.', 'such', 'Tekil isim {a} ister: {such a good speech}.', ' good speech that everyone stood up.', 'Öyle iyi bir konuşma yaptı ki herkes ayağa kalktı.']]
  };
  /* [ilk cümle, cevap, kök, tanı, tanı notu, cümle başı, devam, TR] yaz */
  var MIKTAR = [['There are ', 'so many', 'so / people', 'so much', '{people} sayılır: {so many}.', ' people in this lift!', 'Bu asansörde ne çok insan var!'], ['Why do you drink ', 'so much', 'so / coffee', 'so many', '{coffee} sayılmaz: {so much}.', ' coffee?', 'Neden bu kadar çok kahve içiyorsun?'], ['I had ', 'such a', 'such / good time', 'so', 'Arkada isim var ({time}): {such a}.', ' good time last night.', 'Dün gece o kadar güzel vakit geçirdim ki.'], ['It’s ', 'such a', 'such / long way', 'so', 'Arkada isim var ({way}): {such a}.', ' long way from here.', 'Buradan çok uzak.'], ['We’ve had ', 'so many', 'so / problems', 'so much', '{problems} sayılır: {so many}.', ' problems this week.', 'Bu hafta o kadar çok sorunumuz oldu ki.']];
  /* [so cümlesi, such cümlesinin başı, doğru, sapma, neden, sapma2, neden2, TR] */
  var CEVIR = [['The film was so good.', 'It was ', 'such a good film', 'so good film', 'İsim gelince {such a}: {such a good film}.', 'a such good film', '{such} {a} kelimesinden önce gelir: {such a}.', 'Öyle güzel bir filmdi ki.'], ['The weather was so awful.', 'It was ', 'such awful weather', 'such an awful weather', '{weather} sayılmaz, {a / an} almaz.', 'so awful weather', 'İsim gelince {such}: {such awful weather}.', 'Hava öyle berbattı ki.'], ['Her brothers are so funny.', 'They’re ', 'such funny boys', 'such a funny boys', '{boys} çoğul, {a} almaz: {such funny boys}.', 'so funny boys', 'İsim gelince {such}: {such funny boys}.', 'O kadar komik çocuklar ki.'], ['The box was so heavy.', 'It was ', 'such a heavy box', 'such heavy box', 'Tekil isim {a} ister: {such a heavy box}.', 'so heavy box', 'İsim gelince {such a}: {such a heavy box}.', 'O kadar ağır bir kutuydu ki.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 102,
    slogan: 'O kadar güzel bir gün ki!',
    kesif: {
      tur: 'tablo',
      giris: 'Heyecanın dozunu artıracaksın. Sıfat **yalnız** mı duruyor, yoksa arkasında bir **isim** mi var? {so} ile {such} yer değiştirirken izle.',
      gruplar: [['Heyecan', ['film', 'hava', 'insanlar', 'kalabalık']], ['Sonda ne var?', ['yalnız sıfat', 'isim var']]],
      kur: function (s) {
        return [
          [{ parca: ['The film was ', ['so', 'p-s'], ' good!'], tr: 'Film o kadar güzeldi ki!' }, { parca: ['It was ', ['such a', 'p-ing'], ' good film!'], tr: 'O kadar güzel bir filmdi ki!' }],
          [{ parca: ['The weather’s ', ['so', 'p-s'], ' lovely.'], tr: 'Hava o kadar güzel ki.' }, { parca: ['It’s ', ['such', 'p-ing'], ' lovely weather.'], tr: 'O kadar güzel bir hava ki. (weather sayılmaz: a yok)' }],
          [{ parca: ['They’re ', ['so', 'p-s'], ' kind.'], tr: 'O kadar nazikler ki.' }, { parca: ['They’re ', ['such', 'p-ing'], ' kind people.'], tr: 'O kadar nazik insanlar ki. (çoğul: a yok)' }],
          [{ parca: ['The bus was ', ['so', 'p-s'], ' full.'], tr: 'Otobüs o kadar doluydu ki.' }, { parca: ['There were ', ['so many', 'p-be'], ' people!'], tr: 'O kadar çok insan vardı ki! (many ve much ile isim gelse de so)' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Arkada yalnızca sıfat ya da zarf varsa {so}: {so good}. İsim varsa {such}: {such a good film, such lovely weather, such kind people}. Tek kaçak {many / much}: {so many people}.'
    },
    ogren: {
      sezdir: 'Tatilden döndün, telefonda fotoğraf gösteriyorsun: “O kadar güzeldi ki!” Türkçede “o kadar” her yere uyar. İngilizcede cümlenin sonunu düşünmen gerekir: {It was so beautiful!} dersen iş biter, {It was so beautiful ...} deyip sonuna {place} eklemek istersen baştan {such a} demen lazımdı.',
      mantik: [
        '{so} + sıfat ya da zarf: {so tired, so quickly}. {such} + (sıfat) + **isim**: {such a mess, such a nice day, such old shoes}. {a} hep {such} kelimesinin arkasında durur. Miktarda {so many + çoğul, so much + sayılmayan}.',
        'Sonucu {that} ile bağlarsın: {I was so tired (that) I fell asleep in the soup. It was such a long film (that) we got hungry twice.} Konuşurken {that} çoğu zaman düşer. “Bu kadar uzun, bu kadar uzak” için: {so long, so far, such a long time, such a long way}.'
      ],
      kurulum: [
        ['Yalnız sıfat', 'I’m so happy!', 'so + sıfat / zarf'],
        ['Tekil isimle', 'It’s such a nice house.', 'such + a / an + sıfat + isim'],
        ['Çoğul, sayılmayan', 'such nice people, such good news', 'such + sıfat + isim'],
        ['Miktar', 'so many books, so much noise', 'so many / so much + isim'],
        ['Sonuç', 'It was so hot that we slept outside.', 'so / such ... (that) + cümle']
      ],
      kullanim: [
        { ad: 'Heyecan', ac: 'Ses yükselir, {so} ve {such} vurgulanır.', gunluk: [['This is such a good song!', 'Bu ne güzel bir şarkı!']], kariyer: [['You’ve been so helpful. Thank you.', 'O kadar yardımcı oldun ki. Teşekkürler.']] },
        { ad: 'Bu kadar', ac: '“Neden bu kadar ...?”', gunluk: [['Why are you so late?', 'Neden bu kadar geç kaldın?']], kariyer: [['I didn’t know it was so expensive.', 'Bu kadar pahalı olduğunu bilmiyordum.']] },
        { ad: 'Sonuç', ac: '“O kadar ... ki ...”', gunluk: [['It was so cold that my tea froze.', 'O kadar soğuktu ki çayım dondu.']], kariyer: [['There was such a queue that we left.', 'Öyle bir kuyruk vardı ki çıktık.']] },
        { ad: 'Uzun zaman, uzak yol', ac: 'Kural aynı: isim yoksa {so long, so far}, {time} ya da {way} gibi bir isim gelirse {such a long time, such a long way}.', gunluk: [['I haven’t seen you for such a long time!', 'Seni o kadar uzun zamandır görmedim ki!']], kariyer: [['The airport’s such a long way from here.', 'Havalimanı buradan çok uzak.']] },
        { ad: 'Çokluk', ac: '{so many, so much}.', gunluk: [['You’ve got so many shoes!', 'Ne çok ayakkabın var!']], kariyer: [['We’ve got so much work this week.', 'Bu hafta o kadar çok işimiz var ki.']] }
      ],
      yazim: [
        ['such', 'Okunuşu “saç”. Sonda ch, k yok.'],
        ['such a', 'Konuşurken yapışır: “saça”. {a} yutulur gibi olur ama yazıda düşmez.']
      ],
      tuzaklar: [
        { yanlis: 'It was a so good film.', dogru: 'It was such a good film.', neden: '“O kadar güzel bir film” sırası seni {a so} dedirtir. İsim varsa {such a}, bu sırayla.' },
        { yanlis: 'It was such good.', dogru: 'It was so good.', neden: '{such} arkasında isim ister. Yalnız sıfatla {so}.' },
        { yanlis: 'It’s such a lovely weather.', dogru: 'It’s such lovely weather.', neden: '“Bir hava”daki “bir” {a} çağırır. {weather, news, advice} sayılmaz, {a} almaz.' },
        { yanlis: 'There were such many people.', dogru: 'There were so many people.', neden: 'İsim var diye {such} deme: {many} ve {much} hep {so} ile gezer.' },
        { yanlis: 'I was very tired that I fell asleep.', dogru: 'I was so tired that I fell asleep.', neden: '“O kadar ... ki” için {very} yetmez. {that} ile sonuç bağlıyorsan {so} ya da {such}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'It was such a long film.', durum: 'Sam sinemadan çıktı, sakalı uzamış gibi görünüyor. Ne dedi?', secenekTr: true,
        secenek: ['O kadar uzun bir filmdi ki.', ['O kadar güzel bir filmdi ki.', '{long}: uzun. Güzel olsaydı {good} duyardın.'], ['Çok uzun bir film çekmiş.', '{It was}: filmi anlatıyor. Çeken Sam değil.']],
        tr: 'O kadar uzun bir filmdi ki.', neden: '{such} film ismine yaslanıyor, sıfata değil. Sonrasını söylemiyor ama yüzü anlatıyor: “o kadar uzundu ki!”', ipucu: ['{such a} heyecanı artırıyor. Sıfat ne?', 'Sakal uzadıysa ne olmuş olabilir?'] },
      { id: 'n2', tur: 'sec', durum: 'Bavulu kaldırmaya çalıştın, kolun uzadı. Kuzenin iki günlüğüne gelmiş.', cumle: 'Why is your bag ___ heavy?',
        secenek: ['so', ['such', 'Arkada yalnızca sıfat var, isim yok: {so heavy}.'], ['such a', '{a} bir isim ister. Burada yalnızca {heavy}: {so}.']],
        tr: 'Çantan neden bu kadar ağır?', neden: 'Arkada yalnızca bir sıfat var: {heavy}. Sıfat tek başınaysa {so}, yanında isim varsa {such}.', ipucu: ['{heavy} kelimesinden sonra isim var mı?', 'Cümle sıfatla bitiyor.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'such', fiil: 'so / such', durum: 'Güneş, deniz, dondurma. Kimse eve dönmek istemiyor.', cumle: 'It’s ___ beautiful day!', cevap: ['such a'],
        tani: { so: 'Arkada isim var ({day}): {such a}.', such: 'Tekil isim {a} ister: {such a}.', 'so a': 'İsimle {such a} gelir.', 'a so': 'İsimle {such a} gelir, bu sırayla.', 'a such': '{such} önde: {such a}.' },
        tr: 'Ne kadar güzel bir gün!', neden: 'Sıfatın arkasında isim var: {day}. İsim varsa {so} değil {such}, tekil olduğu için de {a} gelir.', ipucu: ['Cümlenin sonundaki kelime ne: sıfat mı, isim mi?', '“Bir gün”: küçük kelimeyi unutma.'] },
      { id: 'n4', tur: 'diz', durum: 'Dün akşam ilk kez karşı komşulara gittin. Dört çeşit börek vardı.', tr: 'Komşuların o kadar iyi insanlar ki!', parca: ['Your neighbours', 'are', 'such', 'nice', 'people!'], sahte: ['so', 'a'],
        neden: 'Sonda çoğul isim ({people}): {such}, {a} olmadan.', ipucu: ['Sonda isim var.', 'Çoğul isim {a} alır mı?'] },
      { id: 'n5', tur: 'sec', durum: 'Metronun kapısı açıldı, içeriden bir dirsek ve bir pasta kutusu çıktı.', cumle: 'Oh no! There are ___ people!',
        secenek: ['so many', ['such many', '{many} hep {so} ile gezer: {so many}.'], ['so much', '{people} sayılır: {so many}.']],
        tr: 'Eyvah! Ne çok insan var!', neden: '{so many} + çoğul isim. {such} burada olmaz.', ipucu: ['İnsan sayılır mı?', '{many} yanında hangisi durur?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'so', fiil: 'so / such', durum: 'Koltukta uyumuş, ağzında yarım bisküvi var.', cumle: 'She was ___ tired that she fell asleep with a biscuit in her mouth.', cevap: ['so'],
        tani: { such: 'Arkada yalnızca sıfat var: {so tired}.', very: '{that} ile sonuç bağlıyorsan {so}.', 'such a': 'İsim yok: {so tired}.', too: '{too ... that} kurulmaz. “O kadar ... ki”: {so}.' },
        tr: 'O kadar yorgundu ki ağzında bisküviyle uyuyakaldı.', neden: 'Yorgunluğun bir sonucu var: uyuyakaldı. Sıfatın önünde {so}, sonucun önünde {that} durur.', ipucu: ['“O kadar yorgun-du ki”: sonuç {that} ile geliyor.', '{tired} bir sıfat, arkasında isim yok.'] },
      { id: 'n7', tur: 'sec', durum: 'Balkonda oturuyorsunuz, aralık ayı, herkes kısa kollu.', cumle: 'We’re having ___ lovely weather.',
        secenek: ['such', ['such a', '{weather} sayılmaz, {a} almaz: {such lovely weather}.'], ['so', 'Sonda isim var ({weather}): {such}.']],
        tr: 'Hava o kadar güzel gidiyor ki.', neden: '{such} + sıfat + sayılmayan isim. {a} yok.', ipucu: ['{weather} isim mi? Sayılır mı?', '“Bir hava” diyemezsin.'] },
      { id: 'n8', tur: 'diz', durum: 'On yıl sonra havalimanında karşılaştınız. Sarılma üç dakika sürdü.', tr: 'Seni o kadar uzun zamandır görmedim ki!', parca: ['I haven’t', 'seen you', 'for', 'such a', 'long time!'], sahte: ['so', 'since'],
        neden: 'Hazır parça: {such a long time}. Sonda isim ({time}) var.', ipucu: ['{time} isim. Öndeki küçük kelimeler hangisi?', 'Süre bildiren kelime {for}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'such', fiil: 'such / mess', durum: 'Ece mutfağın kapısında donakaldı. Tavanda bir krep sallanıyor.', diyalog: [['Ece', 'Why is there ___ in here?'], ['Ali', 'I made you breakfast!']], cevap: ['such a mess'],
        tani: { 'so mess': '{mess} isim: {such a mess}.', 'such mess': '{a mess} denir: {such a mess}.', 'so a mess': 'İsimle {such a}: {such a mess}.', 'so messy': '{there is} arkasında isim gerekir: {such a mess}.', 'such a messy': 'Bu sıfat. İsim gerekir: {such a mess}.' },
        tr: 'Burası neden bu kadar dağınık?', neden: '{such a} + isim, araya sıfat girmeden de olur: {such a mess}.', ipucu: ['{mess} bir isim. Sıfat olmadan da olur, küçük kelimeyi unutma.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı kitabı bitirmiş.', diyalog: [['Ali', 'It was so long I stopped reading.'], ['Nora', 'It was so good I couldn’t stop reading.']],
        secenek: ['Ali kitabı yarım bırakmış, Nora elinden bırakamamış.', ['Nora kitabı yarım bırakmış, Ali elinden bırakamamış.', '{I stopped reading}: okumayı bırakan Ali.'], ['İkisi de kitabı bir gecede bitirmiş.', 'Süreden söz eden yok. Ali zaten bırakmış.']],
        tr: 'Ali: O kadar uzundu ki okumayı bıraktım. Nora: O kadar güzeldi ki okumayı bırakamadım.', neden: '{so} + sıfat + sonuç. {that} konuşurken düşmüş.', ipucu: ['{that} görünmüyor ama orada. Kimin sonucu ne?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'so', fiil: 'so / sugar', durum: 'Kerem çayına beşinci şekeri atıyor. Kaşık dik duruyor.', diyalog: [['Sen', 'Why do you put ___ in your tea?'], ['Kerem', 'Because six is too much.']], cevap: ['so much sugar'],
        tani: { 'so many sugar': '{sugar} burada sayılmaz: {so much}.', 'such much sugar': '{much} hep {so} ile gezer: {so much sugar}.', 'so sugar': 'Miktar için {so much}: {so much sugar}.', 'such sugar': 'Miktar soruyorsun: {so much sugar}.' },
        tr: 'Çayına neden bu kadar çok şeker koyuyorsun?', neden: '“Bu kadar çok şeker” derken arkada isim var. {sugar} sayılmaz, bu yüzden {so many} değil {so much}.', ipucu: ['“Bu kadar çok”: {so} tek başına yetmez, şeker sayılır mı?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora hayatının en kötü tatilini soruyor. Hava, otel, yemek, insanlar: abart!', diyalog: [['Nora', 'Come on, it can’t be that bad.'], ['Sen', '...']],
        olcut: ['En az iki {so} + sıfat, sonucuyla.', 'En az iki {such (a)} + isim.', 'Bir {so many / so much}.'], ornek: 'Oh, it was! The room was so small that I had to open the door to turn around. It was such a noisy hotel. There were so many mosquitoes that they had their own table at breakfast. The food was so salty we drank the pool. But they were such kind people! They cried when I left. I think they were crying about the bill.' },
      { id: 'o5', tur: 'sec', durum: 'Taksi metresi döndükçe dönüyor. Dışarıda hâlâ tarla var.', diyalog: [['Mina', 'Are we nearly there?'], ['Şoför', 'No. It’s ___ from the city.']],
        secenek: ['such a long way', ['so long way', 'Sonda isim var ({way}): {such a long way}.'], ['such long way', '{way} tekil, {a} ister: {such a long way}.']],
        tr: 'Hayır. Şehirden çok uzak.', neden: 'Hazır parça: {such a long way}. Sıfatla {so far}.', ipucu: ['{way} bir isim: “yol”.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'so', fiil: 'so / cold', durum: 'Erzurum’dan yeni döndün, kirpiğinde hâlâ buz var gibi.', diyalog: [['Deniz', 'Was it cold there?'], ['Sen', 'Cold? It was ___ my tea froze while I was drinking it!']], cevap: ['so cold that', 'so cold'],
        tani: { 'such cold that': 'Yalnızca sıfat var: {so cold that}.', 'such cold': 'Yalnızca sıfat var: {so cold}.', 'very cold that': 'Sonuç bağlıyorsan {so}: {so cold that}.', 'too cold that': '{too ... that} kurulmaz: {so cold that}.', 'so cold than': '{than} karşılaştırır. Burada {that}: {so cold that}.' },
        tr: 'Soğuk mu? O kadar soğuktu ki çayım içerken dondu!', neden: '“Öyle soğuktu ki” bir sonuca bağlanır. {so} soğuğun derecesini, {that} ise yol açtığı şeyi söyler.', ipucu: ['“O kadar soğuktu ki”: iki parça lazım, ikincisi düşebilir.'] },
      { id: 'o7', tur: 'diz', durum: 'Restoranın önündeyiz. Kuyruk iki sokak öteye dönüyor.', tr: 'Öyle bir kuyruk vardı ki eve gittik.', parca: ['There was', 'such a', 'queue', 'that', 'we went home.'], sahte: ['so', 'than'],
        neden: '{such a} + isim + {that} + sonuç. Sıfat şart değil.', ipucu: ['{queue} isim. “Öyle bir ... ki”.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dünya Abartma Şampiyonası finalindesin. Konu: “Köyüm”. Rakibin “Köyüm o kadar küçük ki ...” diye başladı. Sıra sende, en az altı abartı.',
        olcut: ['En az üç {so ... that}.', 'En az üç {such (a) ... that}.', 'Son cümle jüriyi yıktı.'], ornek: 'My village is so small that we share one shadow. It’s such a quiet place that the clocks say sorry before they ring. In winter it’s so cold that our words freeze, and we read them in spring. We’ve got such an old bus that it remembers my grandfather. The hills are so steep that the potatoes roll home by themselves. We have so many cats that one of them is the mayor. And I’m such an honest person that everything I’ve said is true.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Sana çok iyi davranan birine teşekkür mesajı yaz: neler o kadar güzeldi, ne işine yaradı?', kariyer: 'İşinden ayrılan bir çalışma arkadaşına veda kartı yaz: birlikte çalışmak nasıldı, neler o kadar iyiydi?',
        olcut: ['En az iki {so} + sıfat ya da zarf.', 'En az iki {such (a)} + isim.', 'Bir {so much / so many}.'], ornek: 'Dear Ece, thank you so much for everything. You’re such a patient person, and you explain things so clearly. I’ve learned so many things from you, and only half of them are about coffee. We had such good lunches together. The office will be so quiet without your laugh. Please don’t stay away for such a long time that we forget your chair.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir uzaylı dünyaya ilk kez geldi ve akşam ailesini arıyor. Neye o kadar şaşırmış?',
        olcut: ['En az üç {so}, en az iki {such}.', 'Bir {so many ya da so much}.', '{weather, news, people} ile {a} yok.'], ornek: 'Mum, it’s such a strange planet! There’s so much water, and nobody lives in it. They’re such small people, but they talk so loudly. They have so many shoes, and only two feet! This morning it was so wet outside that I called the police. They said it was only rain. They have such funny weather. I’m so tired. Everybody here walks. Can you send the blue car?' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Yorumlarda {so good!}, {such a cute dog}, {thank you so much} yağmur gibi. Üç örnek bul ya da hatırla. Arkada isim var mı?',
        olcut: ['Gerçek örnekler yakaladım.', 'İsim olup olmadığını gösterdim.', 'Kendi yorumumu yazdım.'], ornek: 'Under a photo I read: So cute! There’s only an adjective. Another person wrote: Such a cute dog! “Dog” is a noun, so it’s “such a”. In a review I saw: such friendly people. It’s plural, so there’s no “a”. My comment under my own photo: So tired. Such a long queue. Such good soup.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’ve never heard ___ nonsense!', secenek: ['such', ['such a', '{nonsense} sayılmaz, {a} almaz: {such nonsense}.'], ['so', 'Arkada isim var: {such nonsense}.']], tr: 'Hiç böyle bir saçmalık duymadım!', neden: '{such} + sayılmayan isim. Sıfat şart değil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'so', fiil: 'so / such', cumle: 'Don’t drive ___ fast!', cevap: ['so', 'too'], tani: { such: 'Arkada yalnızca zarf var: {so fast}.', 'such a': 'İsim yok: {so fast}.', very: 'Bu da olur. “Bu kadar” için {so}.' }, tr: 'Bu kadar hızlı sürme!', neden: '{so} zarfla da gelir: {so fast, so slowly}.' },
      { id: 'h3', tur: 'sec', cumle: 'Everything’s ___ expensive here. Let’s eat at home.', secenek: ['so', ['such', 'Arkada yalnızca sıfat var: {so expensive}.'], ['such an', 'İsim yok, {an} neye tutunsun: {so}.']], tr: 'Burada her şey o kadar pahalı ki. Evde yiyelim.', neden: '{so} + sıfat.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'such', fiil: 'so / such', cumle: 'That’s ___ good news! Congratulations!', cevap: ['such'], tani: { 'such a': '{news} sayılmaz, {a} almaz: {such good news}.', so: 'Sonda isim var ({news}): {such}.', 'so a': 'İsimle {such}: {such good news}.' }, tr: 'Ne güzel bir haber! Tebrikler!', neden: '{news} {-s} ile biter ama sayılmaz: {such good news}.' },
      { id: 'h5', tur: 'sec', cumle: 'It was ___ easy question that nobody trusted it.', secenek: ['such an', ['such a', '{easy} sesliyle başlıyor: {such an easy question}.'], ['so', 'Sonda isim var ({question}): {such an}.']], tr: 'O kadar kolay bir soruydu ki kimse ona güvenmedi.', neden: '{such} + {an} + sesliyle başlayan sıfat + isim.' },
      { id: 'h6', tur: 'diz', tr: 'Neden bu kadar uzun sürdü?', parca: ['Why', 'did it', 'take', 'so', 'long?'], sahte: ['such', 'took'], neden: '{long} burada tek başına: {so long}. İsimle {such a long time}.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'so' ? 'Yalnız sıfat ya da zarf: {so}.' : o[1] === 'such a' ? 'Tekil isim var: {such a}.' : 'Çoğul ya da sayılmayan isim: {such}, {a} yok.' };
      },
      function () {
        var o = R.sec(MIKTAR), t = {};
        t[o[3]] = o[4];
        if (o[1] !== 'such a') t[o[1].replace('so', 'such')] = '{many} ve {much} hep {so} ile gezer: {' + o[1] + '}.';
        else t.such = 'Tekil isim {a} ister: {such a}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2].split(' / ')[0], fiil: o[2], tani: t, cumle: o[0] + '___' + o[5], cevap: [o[1]], tr: o[6], neden: o[1] === 'such a' ? '{such a} + sıfat + tekil isim.' : '{' + o[1] + '} + ' + (o[1] === 'so many' ? 'çoğul isim.' : 'sayılmayan isim.') };
      },
      function () {
        var o = R.sec(CEVIR);
        return { tur: 'sec', durum: 'Aynı şeyi isimle söyle: ' + o[0], cumle: o[1] + '___.', secenek: [o[2], [o[3], o[4]], [o[5], o[6]]], tr: o[7], neden: '{so} + sıfat → {such} + (a) + sıfat + isim.' };
      }
    ]
  });
})();
