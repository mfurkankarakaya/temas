/* Ünite 103: enough ve too (warm enough, enough money, too hot to eat) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var YER = {
    gunluk: [['This coffee isn’t ', 'strong enough', 'enough strong', '{enough} sıfatın arkasında durur: {strong enough}.', 'too strong enough', '{too} ile {enough} yan yana gelmez.', '.', 'Bu kahve yeterince sert değil.'], ['We haven’t got ', 'enough chairs', 'chairs enough', '{enough} ismin önünde durur: {enough chairs}.', 'enough of chairs', 'Yalın isimle {of} yok: {enough chairs}.', ' for everybody.', 'Herkese yetecek kadar sandalyemiz yok.'], ['He’s ', 'old enough', 'enough old', '{enough} sıfatın arkasında durur: {old enough}.', 'enough age', 'Yaşı sıfatla anlat: {old enough}.', ' to vote.', 'Oy verecek yaşta.'], ['There’s ', 'too much', 'too many', '{salt} sayılmaz: {too much}.', 'too', '{too} yalnızca sıfatla. İsimle {too much}.', ' salt in this soup.', 'Bu çorbada fazla tuz var.'], ['I’m ', 'too tired', 'too much tired', 'Sıfatla {much} yok: {too tired}.', 'enough tired', '{enough} “yeterince” demek. Fazlası {too}.', ' to cook.', 'Yemek yapamayacak kadar yorgunum.']],
    kariyer: [['We haven’t got ', 'enough desks', 'desks enough', '{enough} ismin önünde durur: {enough desks}.', 'enough of desks', 'Yalın isimle {of} yok: {enough desks}.', ' for the new team.', 'Yeni ekibe yetecek kadar masamız yok.'], ['Your English is ', 'good enough', 'enough good', '{enough} sıfatın arkasında durur: {good enough}.', 'enough well', '{is} arkasında sıfat: {good enough}.', ' for this job.', 'İngilizcen bu iş için yeterince iyi.'], ['There are ', 'too many', 'too much', '{meetings} sayılır: {too many}.', 'too', '{too} yalnızca sıfatla. İsimle {too many}.', ' meetings on Mondays.', 'Pazartesileri fazla toplantı var.'], ['The price is ', 'too high', 'too much high', 'Sıfatla {much} yok: {too high}.', 'too highly', '{is} arkasında sıfat gerekir: {too high}.', ' for us.', 'Fiyat bizim için fazla yüksek.'], ['The room isn’t ', 'big enough', 'enough big', '{enough} sıfatın arkasında durur: {big enough}.', 'big too', '“Yeterince” için {enough}: {big enough}.', ' for thirty people.', 'Oda otuz kişi için yeterince büyük değil.']]
  };
  /* [cümle başı, sıfat, cevap, tani, not, devam, TR] yaz */
  var YAZ = [['She’s only fifteen. She isn’t ', 'old', 'old enough', 'enough old', '{enough} sıfatın arkasında: {old enough}.', ' to drive.', 'Daha on beşinde. Araba kullanacak yaşta değil.'], ['I can’t carry it. It’s ', 'heavy', 'too heavy', 'too much heavy', 'Sıfatla {much} yok: {too heavy}.', '.', 'Taşıyamam. Fazla ağır.'], ['Speak up! You aren’t speaking ', 'loudly', 'loudly enough', 'enough loudly', '{enough} zarfın da arkasında: {loudly enough}.', '.', 'Sesini yükselt! Yeterince yüksek sesle konuşmuyorsun.'], ['I can’t drink this tea. It’s ', 'hot', 'too hot', 'too much hot', 'Sıfatla {much} yok: {too hot}.', '.', 'Bu çayı içemem. Fazla sıcak.'], ['I can’t reach the biscuits. I’m not ', 'tall', 'tall enough', 'enough tall', '{enough} sıfatın arkasında: {tall enough}.', '.', 'Bisküvilere yetişemiyorum. Boyum yetmiyor.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] to / for */
  var TO = [['The soup’s ', 'too hot to eat', 'too hot to eat it', 'Çorba baştaki özne, {it} fazla: {too hot to eat}.', 'too hot for eat', '{too} + sıfat + {to} + yalın fiil.', '.', 'Çorba yenemeyecek kadar sıcak.'], ['The box is ', 'too heavy for me to lift', 'too heavy me to lift', 'Kişi {for} ile gelir: {for me to lift}.', 'too heavy for me to lift it', 'Kutu baştaki özne, {it} fazla.', '.', 'Kutu benim kaldıramayacağım kadar ağır.'], ['There’s enough food ', 'for everybody', 'to everybody', 'Kişi için {for}: {for everybody}.', 'everybody', 'Kişiyi {for} bağlar: {for everybody}.', '.', 'Herkese yetecek kadar yemek var.'], ['It’s ', 'warm enough to swim', 'warm enough for swim', 'Fiille {to}: {warm enough to swim}.', 'enough warm to swim', '{enough} sıfatın arkasında: {warm enough}.', ' today.', 'Bugün hava yüzecek kadar sıcak.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 103,
    slogan: 'Çorba içilmeyecek kadar sıcak',
    kesif: {
      tur: 'tahmin',
      giris: 'Üç ayı masalından hatırlarsın: biri fazla, biri az, biri tam. Durumu oku, uyan cümleyi seç.',
      belirtiler: [
        { tr: 'Çorbadan buhar tütüyor, kaşık dudağını yaktı.', secenek: ['It’s too hot.', 'It isn’t hot enough.'], ipucu: 'Sorun fazlalık mı, azlık mı?', not: '✓ Fazlası sorun: too + sıfat.' },
        { tr: 'Yatakta ayakların dışarıda kaldı.', secenek: ['The bed isn’t long enough.', 'The bed’s too long.'], ipucu: 'Yatak sana yetiyor mu?', not: '✓ Yetmiyor: sıfat + enough. Enough arkada duruyor.' },
        { tr: 'Altı misafir, dört tabak.', secenek: ['There aren’t enough plates.', 'There are too many plates.'], ipucu: 'Tabak artıyor mu, eksik mi?', not: '✓ İsimle enough öne geçti: enough plates.' }
      ],
      sonuc: '{too}: fazlası sorun, hep **önde**: {too hot}. {enough}: yeter. Sıfatın **arkasında** ({long enough}), ismin **önünde** ({enough plates}).'
    },
    ogren: {
      sezdir: 'Lokantada acı sosu tattın. {It’s very hot} dersen hoşuna gitmiş olabilir. {It’s too hot} dersen garson suya koşar. {very} derecedir, {too} **sorundur**. Türkçede ikisine de “çok” deriz, o yüzden sevgilisine {You’re too beautiful} yazan çok olmuştur.',
      mantik: [
        '{enough} sıfat ve zarfın **arkasında**, ismin **önünde**: {warm enough, fast enough, enough money}. {too} sıfatın önünde: {too expensive}. İsimle {too much} (sayılmayan) ve {too many} (çoğul): {too much noise, too many cars}.',
        'Ne için yeter ya da fazla? Kişiyle {for}, fiille {to}: {big enough for us, too tired to cook}. İkisi birden de olur: {too heavy for me to lift}. Baştaki özne sonda {it} diye bir daha gelmez: {The soup’s too hot to eat}.'
      ],
      kurulum: [
        ['Sıfat + enough', 'Is it warm enough?', 'sıfat / zarf + enough'],
        ['enough + isim', 'We’ve got enough eggs.', 'enough + isim'],
        ['too', 'It’s too loud in here.', 'too + sıfat / zarf'],
        ['too much / many', 'too much sugar, too many rules', 'too much + sayılmayan, too many + çoğul'],
        ['for ve to', 'It’s too far for me to walk.', '... + for + kişi + to + fiil']
      ],
      kullanim: [
        { ad: 'Şikâyet', ac: 'Yalnızca “çok” değil, gereğinden fazla; bir şeye engel oluyor.', gunluk: [['The music’s too loud. I can’t think!', 'Müzik fazla yüksek. Düşünemiyorum!']], kariyer: [['There’s too much noise in the office.', 'Ofiste fazla gürültü var.']] },
        { ad: 'Yetiyor mu?', ac: 'Eldeki miktar gerekene ulaşıyor mu? {enough} ismin önüne gelir.', gunluk: [['Have we got enough bread?', 'Yeterince ekmeğimiz var mı?']], kariyer: [['We haven’t got enough people today.', 'Bugün yeterince elemanımız yok.']] },
        { ad: 'Yapamayacak kadar', ac: '{too ... to}: Türkçedeki “-emeyecek kadar”.', gunluk: [['I’m too full to move.', 'Kıpırdayamayacak kadar tokum.']], kariyer: [['It’s too late to change the date.', 'Tarihi değiştirmek için çok geç.'], ['This is too important to forget.', 'Bu, unutulmayacak kadar önemli.']] },
        { ad: 'Yapacak kadar', ac: '“Yapacak kadar” derken {enough}, sıfattan sonra gelir ve arkasına {to} alır.', gunluk: [['He’s old enough to know better.', 'Bunu bilecek yaşta.']], kariyer: [['I know enough to start.', 'Başlayacak kadar bilgim var.']] },
        { ad: 'Kısa cevaplar', ac: 'İsim söylemeden de olur.', gunluk: [['That’s enough, thanks!', 'Bu kadar yeter, sağ ol!']], kariyer: [['Three weeks isn’t enough.', 'Üç hafta yetmez.']] }
      ],
      yazim: [
        ['enough', 'Okunuşu “inaf”. Sondaki gh burada “f”.'],
        ['too / to / two', 'Üçü de “tu”. Fazlası olan iki o’lu: too.']
      ],
      tuzaklar: [
        { yanlis: 'It isn’t enough big.', dogru: 'It isn’t big enough.', neden: 'Türkçede “yeterince” sıfatın önündedir. İngilizcede {enough} sıfatın arkasına geçer.' },
        { yanlis: 'You’re too beautiful!', dogru: 'You’re so beautiful!', neden: '“Çok güzelsin” derken {too} “fazla güzelsin, bu bir sorun” der. İltifatta {so} ya da {very}.' },
        { yanlis: 'It’s too much expensive.', dogru: 'It’s too expensive.', neden: '{much} isimle gelir: {too much money}. Sıfatla yalnızca {too}.' },
        { yanlis: 'The soup’s too hot to eat it.', dogru: 'The soup’s too hot to eat.', neden: 'Çorbayı başta söyledin. “Yenemeyecek kadar sıcak” derken “onu” demiyorsun, {it} de yok.' },
        { yanlis: 'I haven’t money enough for a taxi.', dogru: 'I haven’t got enough money for a taxi.', neden: 'İsimle {enough} öne geçer: {enough money}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’m too tired to cook.', durum: 'Kız kardeşin işten geldi, çantası hâlâ omzunda, koltuğa yüzüstü düştü. Ne dedi?', secenekTr: true,
        secenek: ['Yemek yapamayacak kadar yorgunum.', ['Yorgunum ama yemek yapacağım.', '{too ... to}: “-emeyecek kadar”. Yapamıyor.'], ['Yemek yapacak kadar dinlendim.', 'Dinlenmek yok. {too tired}: fazla yorgun.']],
        tr: 'Yemek yapamayacak kadar yorgunum.', neden: '{too} + sıfat + {to} + fiil: “-emeyecek kadar”.', ipucu: ['{too} bir sorun bildirir.', 'Yüzüstü düşen biri yemek yapar mı?'] },
      { id: 'n2', tur: 'sec', durum: 'Pantolonu denedin, düğme iliğe uzaktan bakıyor.', cumle: 'These trousers aren’t ___.',
        secenek: ['big enough', ['enough big', '{enough} sıfatın arkasında durur: {big enough}.'], ['enough bigger', 'Yalın sıfat + {enough}: {big enough}.']],
        tr: 'Bu pantolon yeterince büyük değil.', neden: 'Sıfat önce, {enough} sonra: Türkçedeki “yeterince büyük” tersine döner.', ipucu: ['“Yeterince büyük”: Türkçedeki sırayı ters çevir.', 'Sıfatla {enough} arkaya geçer.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'too', fiil: 'too / hot', durum: 'Çorbayı üflüyorsun, dudağın yandı. Garson bakıyor.', cumle: 'I can’t eat this. It’s ___.', cevap: ['too hot'],
        tani: { 'too much hot': 'Sıfatla {much} yok: {too hot}.', 'very hot': '“Çok sıcak” olur ama yiyemiyorsun: fazlası sorun, {too hot}.', 'to hot': 'İki {o} ile: {too hot}.', 'hot too': '{too} önde durur: {too hot}.' },
        tr: 'Bunu yiyemiyorum. Fazla sıcak.', neden: 'Fazlası sorun oluyorsa {too} + sıfat. {very hot} yalnızca dereceyi söylerdi.', ipucu: ['Yiyemiyorsun: derece mi, sorun mu?', 'İki {o} ile yazılan “fazla”.'] },
      { id: 'n4', tur: 'diz', durum: 'Misafirler kapıda, sen dolaptaki yumurtaları sayıyorsun.', tr: 'Herkese yetecek kadar yumurtamız yok.', parca: ['We haven’t', 'got', 'enough', 'eggs', 'for everybody.'], sahte: ['too', 'to everybody.'],
        neden: 'İsimle {enough} öne geçer. Kişi {for} ile bağlanır.', ipucu: ['{eggs} isim: {enough} nerede durur?', '“Herkes için”: {for}.'] },
      { id: 'n5', tur: 'sec', durum: 'Çay bardağının dibinde bir parmak şeker var.', cumle: 'Ugh! There’s ___ sugar in this!',
        secenek: ['too much', ['too many', '{sugar} burada sayılmaz: {too much}.'], ['too', '{too} yalnızca sıfatla. İsimle {too much}.']],
        tr: 'Iyy! Bunda fazla şeker var!', neden: '{too much} + sayılmayan isim. Sayılanlarda {too many}.', ipucu: ['Şeker sayılır mı?', 'İsimden önce {too} tek başına yetmez.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'enough', fiil: 'warm / enough', durum: 'Mayıs, sahildesiniz. Kuzenin ayak parmağını suya değdirip çığlık attı.', cumle: 'The sea isn’t ___ yet. Let’s wait until June.', cevap: ['warm enough'],
        tani: { 'enough warm': '{enough} sıfatın arkasında durur: {warm enough}.', 'warm enought': 'Sonda {t} yok: {enough}.', 'warmer enough': 'Yalın sıfat: {warm enough}.', 'warm enaugh': 'Yazılışı {enough}.' },
        tr: 'Deniz daha yeterince ılık değil. Hazirana kadar bekleyelim.', neden: 'Sıfat önde, {enough} arkada: {warm enough}. İsimle öne geçerdi.', ipucu: ['“Yeterince ılık”: hangisi önce gelir?', 'Sıfat önde, {enough} arkada.'] },
      { id: 'n7', tur: 'sec', durum: 'Sevgiline mesaj yazıyorsun. Fotoğrafta yeni elbisesiyle gülüyor.', cumle: 'Wow! You look ___ beautiful!',
        secenek: ['so', ['too', '{too} “fazla, bu bir sorun” der! İltifatta {so}.'], ['too much', '{too much} isimle gelir, üstelik şikâyet. İltifatta {so}.']],
        tr: 'Vay! O kadar güzel görünüyorsun ki!', neden: 'İltifat: {so} ya da {very}. {too} hep bir sorunu haber verir.', ipucu: ['Güzelliği bir sorun mu?', 'Şikâyet mi, iltifat mı?'] },
      { id: 'n8', tur: 'diz', durum: 'Kuzenin dokuz yaşında, elinde babasının araba anahtarı.', tr: 'Araba kullanacak yaşta değilsin.', parca: ['You’re not', 'old', 'enough', 'to drive.'], sahte: ['too', 'for drive.'],
        neden: 'Yaşı araba kullanmaya yetmiyor. {enough} sıfatın önüne değil arkasına gelir, yetmeyen iş {to} ile söylenir.', ipucu: ['“Yeterince büyük”: sırası ters.', 'Fiili {to} bağlar.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'enough', fiil: 'enough / money', durum: 'Kasadasınız. Sepette üç dondurma, cebinde bir avuç bozukluk ve bir düğme.', diyalog: [['Sam', 'Can we get the chocolate one, too?'], ['Sen', 'Sorry, we haven’t got ___. Unless they take buttons.']], cevap: ['enough money'],
        tani: { 'money enough': 'İsimle {enough} öne geçer: {enough money}.', 'enough of money': 'Yalın isimle {of} yok: {enough money}.', 'enough moneys': '{money} sayılmaz: {enough money}.', 'too money': '{too} “fazla” demek. Yetmiyor: {enough money}.' },
        tr: 'Kusura bakma, yeterince paramız yok. Düğme kabul ederlerse başka.', neden: 'İsimle {enough} öne geçer: {enough money, enough time}.', ipucu: ['{money} isim. {enough} önde mi, arkada mı?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi aynı sosu tattı.', diyalog: [['Ali', 'It’s very hot.'], ['Nora', 'It’s too hot.']],
        secenek: ['Ali belki seviyor, Nora için bu bir sorun.', ['Nora belki seviyor, Ali için bu bir sorun.', '{too}: fazlası sorun. Bunu söyleyen Nora.'], ['İkisi de aynı şeyi söylüyor.', '{very} dereceyi, {too} sorunu anlatır.']],
        tr: 'Ali: Çok acı. Nora: Fazla acı.', neden: '{very} yalnızca ölçer. {too} “bu kadarı olmaz” der.', ipucu: ['Türkçede ikisi de “çok” olabilir. Hangisi su istiyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'too', fiil: 'too / late', durum: 'Kapıya vardınız, feribot on metre açılmış. Kaptan el sallıyor.', diyalog: [['Mina', 'Can we jump?'], ['Sen', 'No, it’s ___. He’s already waving goodbye.']], cevap: ['too late'],
        tani: { 'very late': 'Artık olmaz: fazlası sorun, {too late}.', 'to late': 'İki {o} ile: {too late}.', 'too lately': '“Geç” {late}: {too late}.', 'too much late': 'Sıfatla {much} yok: {too late}.', 'too far': 'Mesafeyi anlattın. Burada {late} ile: {too late}.' },
        tr: 'Hayır, artık çok geç. Çoktan el sallıyor.', neden: '{It’s too late}: iş işten geçti.', ipucu: ['“İş işten geçti” için iki kelime.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ev ararken üç daireye bakmış, sen de dördüncüyü gezdin. Neden tutmadın? Neyi fazla, neyi eksik?', diyalog: [['Nora', 'So? Are you going to take it?'], ['Sen', '...']],
        olcut: ['En az iki {too} + sıfat, bir {too much / many}.', 'En az iki {enough}: biri sıfatla, biri isimle.', 'Bir {for ya da to}.'], ornek: 'No, it wasn’t good enough. The kitchen’s too small for two people. One of us has to cook in the lift. There are too many stairs and there isn’t enough light. The bedroom’s big enough, but there’s too much noise from the street. The bath’s too short to lie in. The rent was low enough, though. Now I know why.' },
      { id: 'o5', tur: 'sec', durum: 'Yeni kanepe kapının önünde, kapıyla bakışıyor.', diyalog: [['Ece', 'Why is it still outside?'], ['Kerem', 'It’s ___ through the door.']],
        secenek: ['too wide to go', ['too wide for go', 'Fiille {to}: {too wide to go}.'], ['enough wide to go', 'Geçmiyor: fazla geniş, {too wide}.']],
        tr: 'Kapıdan geçmeyecek kadar geniş.', neden: '{too} + sıfat + {to} + fiil: “-emeyecek kadar”.', ipucu: ['“Geçe-meyecek kadar”: fiili hangi küçük kelime bağlar?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'too', fiil: 'too / people', durum: 'Plaj. Havlunu serecek yer ararken bir adamın sandviçine bastın.', diyalog: [['Deniz', 'Shall we stay?'], ['Sen', 'No, there are ___. Let’s find another beach.']], cevap: ['too many people'],
        tani: { 'too much people': '{people} sayılır: {too many people}.', 'too people': '{too} yalnızca sıfatla. İsimle {too many}.', 'too many person': 'Çoğulu {people}.', 'too many peoples': '{people} zaten çoğul: {too many people}.', 'so many people': 'Olur. Kaçmak istiyorsun: {too many people}.' },
        tr: 'Hayır, fazla kalabalık. Başka plaj bulalım.', neden: '{too many} + çoğul isim: fazlası seni kaçırıyor. {so many} yalnızca şaşırırdı.', ipucu: ['İnsan sayılır mı? Fazlası sorun oluyor.'] },
      { id: 'o7', tur: 'diz', durum: 'Dede valize bakıyor, valiz dedeye.', tr: 'Bu, benim taşıyamayacağım kadar ağır.', parca: ['This is', 'too heavy', 'for me', 'to carry.'], sahte: ['to me', 'enough heavy'],
        neden: 'Ağır olan valiz, taşıyacak olan dede. Kişi {for} ile girer; valiz zaten başta olduğu için sona {it} gelmez.', ipucu: ['Kişiyi {for}, fiili {to} bağlar.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Üç Ayı masalını baştan yaz ama bu kez eve giren sensin ve ev modern: koltuklar, internet, yatak, kahve makinesi. Ne fazla, ne az, ne tam kıvamında?',
        olcut: ['En az üç {too} + sıfat.', 'En az iki sıfat + {enough}, iki {enough} + isim.', 'Bir {too ... to}.'], ornek: 'The door was open, so I walked in. The first sofa was too soft, and I nearly disappeared. The second wasn’t soft enough. The internet was fast enough to watch a film, but there were too many passwords. I tried the coffee. It was too strong for me to drink. The second cup had too much milk in it. Upstairs there were enough beds for a football team. The last one was perfect. I woke up, and three bears were looking at me. “Are you comfortable enough?” asked the smallest one.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir otele ya da kiralık eve kibar ama açık bir şikâyet yaz: ne fazlaydı, ne yetersizdi, ne istiyorsun?', kariyer: 'Ofisteki çalışma koşulları için kibar ama açık bir mesaj yaz: ne fazla, ne yetersiz, ne öneriyorsun?',
        olcut: ['En az iki {too}, iki {enough}.', '{too much} ya da {too many}.', 'Bir öneri: {Could we ...?}'], ornek: 'Hello, I’d like to talk about the meeting room. It isn’t big enough for our team any more. There are eight of us and only five chairs. In the afternoon it’s too hot to think. We also have too many meetings on Mondays, and there isn’t enough time to do the real work. Could we have one meeting a week and two more fans, please? Biscuits would help, too.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Noel Baba’nın iş görüşmesindesin, aday sensin. Neden bu işe uygun olduğunu ya da olmadığını dürüstçe söyle.',
        olcut: ['En az iki sıfat + {enough to}.', 'En az iki {too ... to} ya da {too ... for}.', 'Komik bir pazarlık.'], ornek: 'I’m old enough for the job, and my beard’s long enough. I may be too thin, but I love cake, so give me a month. I’m not brave enough to climb down a chimney. Is there a door? There isn’t enough time to visit everybody in one night. Could we do it in two weeks? And I’m afraid six deer are too many for one parking space.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulamalarda {Your password isn’t strong enough}, haberlerde {too close to call}, tişörtlerde {too cool for school} yazar. Üç örnek bul ya da hatırla. Fazla mı, az mı?',
        olcut: ['Gerçek örnekler yakaladım.', '{too} ile {enough} yerini gösterdim.', 'Kendi uyarımı yazdım.'], ornek: 'My phone says: Not enough space. “Enough” is before a noun. A website told me: Your password isn’t long enough. It’s after an adjective. On a T-shirt I read: Too cool for school. My warning for my fridge: Not enough cheese. Too many lemons.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'You’re walking ___! Wait for me!', secenek: ['too fast', ['too much fast', '{much} zarfla da gelmez: {too fast}.'], ['enough fast', '{enough} “yeterince” demek. Fazlası sorun: {too fast}.']], tr: 'Çok hızlı yürüyorsun! Beni bekle!', neden: '{too} + zarf: fazlası sorun.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'enough', fiil: 'good / enough', cumle: 'My French isn’t ___ to read this menu.', cevap: ['good enough'], tani: { 'enough good': '{enough} sıfatın arkasında: {good enough}.', 'well enough': '{is} arkasında sıfat: {good enough}.', 'enough well': '{is} arkasında sıfat, sonra {enough}: {good enough}.' }, tr: 'Fransızcam bu menüyü okuyacak kadar iyi değil.', neden: 'Sıfat + {enough} + {to} + fiil: “okuyacak kadar iyi”.' },
      { id: 'h3', tur: 'sec', cumle: 'Is there ___ room for my suitcase?', secenek: ['enough', ['too', '{too} “fazla” demek. Yer yetiyor mu: {enough room}.'], ['enough of', 'Yalın isimle {of} yok: {enough room}.']], tr: 'Bavuluma yetecek yer var mı?', neden: '{enough} + isim. {room} burada “yer”, sayılmaz.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'too', fiil: 'too / rules', cumle: 'I don’t like this game. It’s got ___.', cevap: ['too many rules'], tani: { 'too much rules': '{rules} sayılır: {too many rules}.', 'too rules': 'İsimle {too many}: {too many rules}.', 'too many rule': '{too many} yanında çoğul: {rules}.' }, tr: 'Bu oyunu sevmiyorum. Fazla kuralı var.', neden: '{rules} çoğul ve sayılır: {too many}. Kural bolluğu burada bir sorun.' },
      { id: 'h5', tur: 'sec', cumle: 'This bag’s big enough ___ all my books.', secenek: ['for', ['to', '{to} fiil ister. İsimle {for}: {for all my books}.'], ['of', '“Kitaplarım için”: {for}.']], tr: 'Bu çanta bütün kitaplarıma yetecek kadar büyük.', neden: '{enough for} + isim, {enough to} + fiil.' },
      { id: 'h6', tur: 'diz', tr: 'Uyumak için çok erken.', parca: ['It’s', 'too early', 'to go', 'to bed.'], sahte: ['enough early', 'for go'], neden: '{too} + sıfat + {to} + fiil: yatma vakti daha gelmedi.' }
    ],

    uret: [
      function () {
        var o = al(YER);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: /enough$/.test(o[1]) ? 'Sıfat + {enough}.' : /^enough/.test(o[1]) ? '{enough} + isim.' : /^too (much|many)/.test(o[1]) ? '{' + o[1] + '} + isim.' : '{too} + sıfat: fazlası sorun.' };
      },
      function () {
        var o = R.sec(YAZ), t = {}, e = /enough/.test(o[2]);
        t[o[3]] = o[4];
        t[o[1]] = e ? 'Yetmiyor. {enough} de gerekir: {' + o[2] + '}.' : 'Fazlası sorun: {' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: (e ? 'enough' : 'too') + ' / ' + o[1], tani: t, cumle: o[0] + '___' + o[5], cevap: [o[2]], tr: o[6], neden: e ? 'Sıfat ya da zarf + {enough}.' : '{too} + sıfat.' };
      },
      function () {
        var o = R.sec(TO);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Kişiyle {for}, fiille {to}. Baştaki özne sonda bir daha gelmez.' };
      }
    ]
  });
})();
