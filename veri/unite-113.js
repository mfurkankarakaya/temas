/* Ünite 113: although, though, even though; in spite of, despite */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] cümle mi, isim mi? */
  var HANGI = {
    gunluk: [['', 'Although', 'Despite', '{Despite} isim ya da {-ing} ister. Arkada tam cümle var: {Although}.', 'In spite of', '{In spite of} isim ya da {-ing} ister. Arkada tam cümle var: {Although}.', ' it was raining, we walked home.', 'Yağmur yağdığı hâlde eve yürüdük.'], ['We walked home ', 'in spite of', 'although', '{although} tam cümle ister. Arkada yalnızca {the rain} var: {in spite of}.', 'in spite', '{of} düşmüş: {in spite of}.', ' the rain.', 'Yağmura rağmen eve yürüdük.'], ['I slept well ', 'despite', 'even though', '{even though} tam cümle ister. Arkada isim var: {despite}.', 'despite of', '{despite} {of} istemez. {of} alan {in spite of}.', ' the noise.', 'Gürültüye rağmen iyi uyudum.'], ['He went swimming ', 'even though', 'despite', '{despite} isim ya da {-ing} ister. Arkada tam cümle var.', 'in spite of', '{in spite of} isim ister. Arkada tam cümle var: {even though}.', ' the water was freezing.', 'Su buz gibi olduğu hâlde yüzmeye gitti.']],
    kariyer: [['', 'Although', 'In spite of', '{In spite of} isim ya da {-ing} ister. Arkada tam cümle var: {Although}.', 'Despite', '{Despite} isim ister. Arkada tam cümle var: {Although}.', ' she’s new, she knows everybody.', 'Yeni olduğu hâlde herkesi tanıyor.'], ['The shop did well ', 'despite', 'although', '{although} tam cümle ister. Arkada isim var: {despite}.', 'despite of', '{despite} {of} istemez. {of} alan {in spite of}.', ' the high prices.', 'Yüksek fiyatlara rağmen dükkân iyi iş yaptı.'], ['', 'In spite of', 'Although', '{Although} tam cümle ister. Arkada yalnızca isim var.', 'In spite', '{of} düşmüş: {In spite of}.', ' the traffic, he was on time.', 'Trafiğe rağmen vaktinde geldi.'], ['I took the job ', 'even though', 'in spite of', '{in spite of} isim ya da {-ing} ister. Arkada tam cümle var.', 'despite', '{despite} isim ister. Arkada tam cümle var: {even though}.', ' the pay was low.', 'Maaş düşük olduğu hâlde işi aldım.']]
  };
  /* [ilk cümle, ikinci başı, cevap, kök, fiil ipucu, sapma, neden, devam, TR] isim ya da -ing ile kur */
  var ING = [['He was tired.', 'Despite ', 'being tired', 'be', 'be / tired', 'he was tired', 'Arkasına isim ya da {-ing}: {being tired}.', ', he cooked dinner.', 'Yorgun olmasına rağmen yemek yaptı.'], ['She had a cold.', 'In spite of ', 'having a cold', 'have', 'have / a cold', 'she had a cold', 'Arkasına isim ya da {-ing}: {having a cold}.', ', she sang beautifully.', 'Nezle olmasına rağmen çok güzel şarkı söyledi.'], ['They lost the match.', 'Despite ', 'losing the match', 'lose', 'lose / the match', 'they lost the match', 'Arkasına isim ya da {-ing}: {losing the match}.', ', they were smiling.', 'Maçı kaybetmelerine rağmen gülümsüyorlardı.'], ['I didn’t sleep.', 'In spite of ', 'not sleeping', 'sleep', 'not / sleep', 'i did not sleep', 'Olumsuzu {not} + {-ing}: {not sleeping}.', ', I felt great.', 'Hiç uyumamama rağmen kendimi harika hissediyordum.'], ['He lives next door.', 'Despite ', 'living next door', 'live', 'live / next door', 'he lives next door', 'Arkasına isim ya da {-ing}: {living next door}.', ', he’s always late.', 'Yan komşu olmasına rağmen hep geç kalır.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] though, because, but tuzakları */
  var MANTIK = [['', 'Although', 'Because', 'Hasta olmak işe gitmenin nedeni değil. Zıtlık: {Although}.', 'So', '{So} sonucu verir ve ikinci yarıda durur. Zıtlık: {Although}.', ' he was ill, he went to work.', 'Hasta olduğu hâlde işe gitti.'], ['She’s rich, ', 'but', 'in spite of', '{in spite of} isim ya da {-ing} ister. Arkada cümle var: {but}.', 'despite', '{despite} isim ister. Arkada cümle var: {but}.', ' she isn’t happy.', 'Zengin ama mutlu değil.'], ['The food was cold. We enjoyed it, ', 'though', 'although', '{although} cümlenin sonunda durmaz. Sonda {though}.', 'despite', '{despite} sona gelmez, arkasına isim ister. Sonda {though}.', '.', 'Yemek soğuktu. Yine de beğendik.'], ['', 'Even though', 'Even', '{Even} tek başına iki cümleyi bağlamaz: {Even though}.', 'Even if', 'Kesin olan bir şey: {Even though}. {Even if} belirsiz koşul.', ' I set two alarms, I overslept.', 'İki alarm kurduğum hâlde uyuyakaldım.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 113,
    slogan: 'Yağmura rağmen piknik',
    kesif: {
      tur: 'sinif',
      giris: 'Hepsi “-e rağmen” ya da “-dığı hâlde” diyor. Ama arkalarına kim geliyor? Parçaya bak: içinde **özne ve fiil** var mı?',
      soru: 'Arkada ne var?',
      etiketler: [['cumle', 'Tam cümle: although'], ['isim', 'İsim ya da -ing: in spite of']],
      maddeler: [
        { f: '... it was late', tr: 'geç olduğu hâlde', k: 'cumle', cumle: 'Although it was late, nobody went home.', ipucu: 'it was: özne ve fiil var.' },
        { f: '... the cold', tr: 'soğuğa rağmen', k: 'isim', cumle: 'In spite of the cold, we ate outside.', ipucu: 'Yalnızca bir isim: the cold.' },
        { f: '... being ill', tr: 'hasta olmasına rağmen', k: 'isim', cumle: 'In spite of being ill, he came.', ipucu: 'being: -ing isim gibi davranır.' },
        { f: '... she’d never cooked before', tr: 'daha önce hiç yemek yapmadığı hâlde', k: 'cumle', cumle: 'Although she’d never cooked before, the cake was perfect.', ipucu: 'she had: özne ve fiil var.' },
        { f: '... all my mistakes', tr: 'bütün hatalarıma rağmen', k: 'isim', cumle: 'In spite of all my mistakes, they gave me the job.', ipucu: 'mistakes bir isim, fiil yok.' },
        { f: '... I love you', tr: 'seni sevdiğim hâlde', k: 'cumle', cumle: 'Although I love you, I can’t eat your cooking.', ipucu: 'I love: özne ve fiil var.' }
      ],
      sonuc: 'Tam cümle varsa {although, though, even though}. Yalnızca isim ya da {-ing} varsa {in spite of} ya da {despite}. İki takım da aynı şeyi der: “buna **rağmen**”.'
    },
    ogren: {
      sezdir: 'Fırtına kopmuş, sen yine pikniğe gitmişsin. Türkçede “yağmura rağmen” dersin, “yağmur yağdığı hâlde” de. Birinde bir isim var, birinde bir cümle. İngilizce de aynı ayrımı yapar: {in spite of the rain}, {although it was raining}. Sorulacak tek soru: arkada fiil var mı?',
      mantik: [
        '{although} + tam cümle: {Although I was tired, I couldn’t sleep}. {even though} daha güçlü, {though} daha gündelik. {though} sona da gelir: {It’s small. I like it, though}. Türkçedeki “ama”yı da ekleme: {although ... but} olmaz, biri yeter.',
        '{in spite of} = {despite} + isim ya da {-ing}: {in spite of the noise, despite being late}. {despite} yanında {of} yok. Cümle bağlamak istersen araya {the fact that} girer: {despite the fact that it was late}. Ama çoğu zaman {although} daha kısa ve doğal.'
      ],
      kurulum: [
        ['Cümleyle', 'Although it was cold, we swam.', 'although / even though + özne + fiil'],
        ['İsimle', 'We swam in spite of the cold.', 'in spite of / despite + isim'],
        ['-ing ile', 'Despite being tired, she smiled.', 'despite / in spite of + -ing'],
        ['Sonda', 'It’s old. It works, though.', '..., though.'],
        ['Güçlü', 'I bought it even though I hated it.', 'even though + cümle']
      ],
      kullanim: [
        { ad: 'Beklenmeyen sonuç', ac: 'Neden var ama sonuç tersine.', gunluk: [['Although he’s small, he’s very strong.', 'Ufak tefek ama çok güçlü.']], kariyer: [['Although we were late, they waited.', 'Geç kaldığımız hâlde beklediler.']] },
        { ad: 'Kısa yol', ac: 'Bir isim yetiyorsa {despite}.', gunluk: [['Despite the queue, we got tickets.', 'Kuyruğa rağmen bilet bulduk.']], kariyer: [['Sales went up despite the crisis.', 'Krize rağmen satışlar arttı.']] },
        { ad: 'Kendi hâlini anlatmak', ac: '{despite being, in spite of having}.', gunluk: [['Despite being full, I ate the cake.', 'Tok olduğum hâlde pastayı yedim.']], kariyer: [['In spite of having no experience, she got the job.', 'Hiç deneyimi olmamasına rağmen işi aldı.']] },
        { ad: 'Sonda {though}', ac: 'Konuşmada “ama, yine de”.', gunluk: [['The flat’s tiny. The view’s great, though.', 'Daire minicik. Manzarası harika ama.']], kariyer: [['It’s expensive. It’s worth it, though.', 'Pahalı. Yine de değer.']] },
        { ad: 'Şaşırtmak', ac: '{even though}: gerçek ve inanılmaz.', gunluk: [['He’s single even though he’s lovely.', 'Çok tatlı biri olduğu hâlde bekâr.']], kariyer: [['I stayed even though they paid badly.', 'Kötü para verdikleri hâlde kaldım.']] }
      ],
      yazim: [
        ['although', 'Tek kelime, ortasında bir l: al-though. Sondaki gh okunmaz: “olldou”.'],
        ['in spite of / despite', 'Üç kelime ile tek kelime. of yalnızca in spite ile.']
      ],
      tuzaklar: [
        { yanlis: 'Although it was cold, but we went out.', dogru: 'Although it was cold, we went out.', neden: '“Soğuk olmasına rağmen, ama ...” demezsin. {although} varken {but} ikinci bir köprü olur.' },
        { yanlis: 'In spite of it was raining, we went out.', dogru: 'In spite of the rain, we went out.', neden: 'Arkada tam cümle duramaz. Ya isim ({the rain}) ya da {although it was raining}.' },
        { yanlis: 'Despite of the noise, I slept.', dogru: 'Despite the noise, I slept.', neden: '{in spite of} ile {despite} karışmış. {of} yalnızca {in spite} yanında.' },
        { yanlis: 'I like it, although.', dogru: 'I like it, though.', neden: 'Sonda “yine de” derken {though}. {although} arkasına hep bir cümle ister.' },
        { yanlis: 'Despite he was old, he ran.', dogru: 'Despite being old, he ran.', neden: '“Yaşlı olma-sına rağmen”: fiil {-ing} olur, isme döner.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Although I was hungry, I couldn’t eat.', durum: 'Mina doktorun bekleme odasından çıkıyor, yanağını tutuyor. Ne anlatıyor?', secenekTr: true,
        secenek: ['Aç olduğum hâlde yiyemedim.', ['Aç olmadığım için yemedim.', '{Although}: “-dığı hâlde”. Mina aç, ama yiyememiş.'], ['Aç olduğum için çok yedim.', 'Sonuç tersine: {I couldn’t eat}, “yiyemedim”.']],
        tr: 'Aç olduğum hâlde yiyemedim.', neden: '{although}: neden var ama sonuç beklediğin gibi değil.', ipucu: ['Yanağını tutuyor: neden yiyememiş olabilir?', '{Although} zıt iki şeyi bağlar.'] },
      { id: 'n2', tur: 'sec', durum: 'Pikniktesiniz. Gökyüzü simsiyah, birinin sandviçi ıslandı.', cumle: 'We’re having a picnic ___ the rain!',
        secenek: ['in spite of', ['although', '{although} arkasına tam cümle ister. {the rain} bir isim: {in spite of}.'], ['despite of', '{despite} {of} istemez. {of} ile olan {in spite of}.']],
        tr: 'Yağmura rağmen piknik yapıyoruz!', neden: 'Arkada yalnızca isim var: {in spite of the rain}.', ipucu: ['{the rain} bir cümle mi, isim mi?', '“Yağmur-a rağmen”.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'although', fiil: 'although / even though', durum: 'Sabah yine yastığının yarısı kediye ait. Yerde boş, pahalı bir kedi yatağı duruyor.', cumle: 'He sleeps in my bed ___ he’s got his own.', cevap: ['although', 'even though', 'though'],
        tani: { despite: 'Arkada tam cümle var ({he’s got}): {although}.', 'in spite of': 'Arkada tam cümle var: {although}.', even: '{even} tek başına bağlamaz: {even though}.', because: 'Kendi yatağı seninkinde uyumasının nedeni değil. Zıtlık: {although}.', 'even if': 'Kesin olan bir şey: {even though}.' },
        tr: 'Kendi yatağı olduğu hâlde benim yatağımda uyuyor.', neden: 'Arkada özne ve fiil var: {although}, {though}, {even though}, üçü de olur.', ipucu: ['{he’s got} bir cümle: özne ve fiil var.', '“-dığı hâlde” için üç kelime de olur.'] },
      { id: 'n4', tur: 'diz', durum: 'Kapı çaldı. Ali eşikte, bisikleti yan yatmış, saçından sular akıyor.', tr: 'Fırtınaya rağmen geldi.', parca: ['He came', 'despite', 'the storm.'], sahte: ['of', 'although'],
        neden: 'Fırtına onu durdurmadı. {despite} arkasına isim alır, {of} almaz; {of} isteyen {in spite}.', ipucu: ['Arkada yalnızca bir isim var.', '{of} bu kelimenin yanında durmaz.'] },
      { id: 'n5', tur: 'sec', durum: 'Sam üç kere düştü, dizleri kanıyor, yüzü gülüyor.', cumle: '___ falling three times, he won the race!',
        secenek: ['Despite', ['Despite of', '{despite} tek başına yeter. {of} yalnızca {in spite of} içinde.'], ['In spite', '{of} düşmüş: {In spite of}. Tek kelimelik kardeşi {Despite}.']],
        tr: 'Üç kere düşmesine rağmen yarışı kazandı!', neden: '{despite} + {-ing}: “-mesine rağmen”.', ipucu: ['“Düş-mesine rağmen”: ardından {-ing} geliyor.', 'Hangisi {of} istemeden tek başına durur?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'despite', fiil: 'in spite of / despite', durum: 'Yaşlı komşun her sabah altıda parkta koşuyor. Doktorlar da ona hayran.', cumle: 'She runs every morning ___ her age.', cevap: ['in spite of', 'despite'],
        tani: { although: '{her age} bir isim. Cümle olsaydı {although}: {in spite of her age}.', 'in spite': '{of} de gerekir: {in spite of}.', 'despite of': '{despite} {of} istemez: {despite}.', 'even though': '{her age} bir isim: {in spite of} ya da {despite}.' },
        tr: 'Yaşına rağmen her sabah koşar.', neden: '{in spite of her age} = {despite her age}. İkisi de olur.', ipucu: ['Arkada iki kelimelik bir isim var.', '“Yaşı-na rağmen”.'] },
      { id: 'n7', tur: 'sec', durum: 'Ece yeni dairesini gezdiriyor. Mutfak bir dolap kadar.', cumle: 'It’s tiny! I love it, ___.',
        secenek: ['though', ['although', '{although} arkasına bir cümle ister, sonda asılı kalır. Sonda {though}.'], ['despite', '{despite} arkasına isim ister, sonda durmaz: {though}.']],
        tr: 'Minicik! Yine de bayılıyorum.', neden: 'Konuşmada sonda {though}: “ama, yine de”.', ipucu: ['Kelimeden sonra cümle bitiyor.', 'Sonda durabilen tek kelime hangisi?'] },
      { id: 'n8', tur: 'diz', durum: 'Öğretmen kapıda, herkes sınava hazır. Deniz bütün gece televizyon izlemişti.', tr: 'Hiç çalışmadığı hâlde sınavı geçti.', parca: ['Although', 'he didn’t study,', 'he passed', 'the test.'], sahte: ['Despite', 'but he passed'],
        neden: '{Although} + tam cümle, ardından sonuç. Araya {but} girmez.', ipucu: ['Arkada özne ve fiil var.', '{Although} varken ikinci bir köprü gerekir mi?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'be / tired', durum: 'Hemşire Nora gece vardiyasından çıktı. Üç hastanın elini tek tek tuttu.', diyalog: [['Deniz', 'Did she go straight home?'], ['Sen', 'No. Despite ___, she stayed to talk to everyone.']], cevap: ['being tired', 'being very tired'],
        tani: { 'she was tired': '{Despite} arkasında cümle duramaz: {being tired}.', 'be tired': 'Edat arkasında fiil {-ing}: {being tired}.', tired: '“Yorgun olmasına”: {being} de gerekir.', 'of being tired': '{despite} {of} istemez: {being tired}.' },
        tr: 'Hayır. Yorgun olmasına rağmen herkesle konuşmak için kaldı.', neden: '{despite} + {-ing}: {being tired}, “yorgun olmasına rağmen”.', ipucu: ['{Despite} özne istemez. {be} hangi biçime girer?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi lokantayı anlatıyor.', diyalog: [['Ali', 'I liked it, although it was noisy.'], ['Nora', 'I liked it because it was noisy.']],
        secenek: ['Gürültü Ali’yi rahatsız etmiş, Nora’nın hoşuna gitmiş.', ['Gürültü Nora’yı rahatsız etmiş, Ali’nin hoşuna gitmiş.', '{although}: “gürültülü olduğu hâlde”. Gürültü engel, bunu söyleyen Ali.'], ['İkisi de lokantayı beğenmemiş.', 'İkisi de {I liked it} dedi. Fark gürültüyü nasıl gördükleri.']],
        tr: 'Ali: Gürültülü olduğu hâlde beğendim. Nora: Gürültülü olduğu için beğendim.', neden: '{although} engeli, {because} nedeni gösterir. Aynı cümle, tek kelimeyle tersine döner.', ipucu: ['Gürültü kimin için bir engel, kimin için bir neden?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'spite', fiil: 'in spite of / rain', durum: 'Futbol maçı. Saha göl gibi, ama hakem düdüğü çaldı.', diyalog: [['Sam', 'Did they cancel the match?'], ['Sen', 'No! They played ___!']], cevap: ['in spite of the rain', 'despite the rain'],
        tani: { 'in spite the rain': '{of} de gerekir: {in spite of the rain}.', 'in spite of rain': 'Dışarıdaki belli yağmur: {the rain}.', 'although the rain': '{the rain} bir isim: {in spite of the rain}.', 'in spite of it was raining': 'Arkada tam cümle duramaz: {in spite of the rain}.', 'despite of the rain': '{despite} {of} istemez: {despite the rain}.' },
        tr: 'Hayır! Yağmura rağmen oynadılar!', neden: '{in spite of} + isim. Belli bir yağmur: {the rain}.', ipucu: ['“Yağmur-a rağmen”: isimle gelen kalıp. {the} unutulmasın.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora taşındığın yeni evi soruyor. Hem kusurlarını hem sevdiğin yanlarını anlat, onu ikna et.', diyalog: [['Nora', 'Be honest. Is it a good flat?'], ['Sen', '...']],
        olcut: ['Bir {although} ya da {even though}.', 'Bir {in spite of} ya da {despite}.', 'Sonda bir {though}.'], ornek: 'It’s perfect, although the door doesn’t close. In spite of the noise, I sleep like a baby. The kitchen’s cold. It’s got a window, though! Even though the lift’s broken, I meet more people on the stairs. Despite being on the fifth floor, I get visitors every day. Most of them are pigeons. When are you coming to see it?' },
      { id: 'o5', tur: 'sec', durum: 'Kerem maratona hazırlanmadı, hatta son hafta her gece pizza yedi.', diyalog: [['Ece', 'So you didn’t finish.'], ['Kerem', 'I did, ___ I hadn’t trained at all!']],
        secenek: ['even though', ['in spite of', '{in spite of} isim ya da {-ing} ister. Arkada tam cümle var: {even though}.'], ['even', '{even} iki cümleyi tek başına bağlamaz: {even though}.']],
        tr: 'Bitirdim, hiç antrenman yapmadığım hâlde!', neden: 'Gerçek ve inanılmaz: {even though} + tam cümle.', ipucu: ['{I hadn’t trained}: özne ve fiil var.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: 'not / have / money', durum: 'Mina’nın cebinde yalnızca bir düğme var ama gülümsüyor.', diyalog: [['Sam', 'She looks happy!'], ['Sen', 'She always does, in spite of ___.']], cevap: ['not having any money', 'not having money', 'having no money'],
        tani: { 'not have money': 'Edat arkasında {-ing}: {not having any money}.', 'she has no money': '{in spite of} arkasında cümle duramaz: {having no money}.', 'does not have money': 'Özne yok, {-ing} ister: {not having any money}.', 'no having money': 'Olumsuzu {not} + {-ing}: {not having any money}.' },
        tr: 'Parası olmamasına rağmen hep öyledir.', neden: 'Parası yok ama mutlu. {in spite of} arkasından iş {-ing} ile gelir, olumsuzu {not} ile başlar.', ipucu: ['“Olmama-sına rağmen”: {not} + {-ing}.'] },
      { id: 'o7', tur: 'diz', durum: 'Kitap kulübünde sıra sende. Beş yüz sayfalık romanı bitirdin.', tr: 'Uzun olduğu hâlde çok beğendim.', parca: ['Even though', 'it was long,', 'I liked it', 'a lot.'], sahte: ['Despite', 'but'], alternatif: ['I liked it a lot even though it was long.'],
        neden: '{it was long} bir cümle: {even though}. İkinci köprüye gerek yok.', ipucu: ['{it was}: özne ve fiil. Hangi takım?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir salyangoz dünya turuna çıktı. Herkes “olmaz” dedi. Yolculuğunu anlat.',
        olcut: ['En az iki {although / even though}.', 'En az iki {in spite of / despite}, biri {-ing} ile.', 'Sonda bir {though}.'], ornek: 'Leyla the snail wanted to see the world. Although everybody laughed, she packed a very small bag. In spite of the traffic, she crossed the first road in four hours. Despite being tired, she didn’t stop at the lake. A bird tried to eat her. They became friends, though. Even though she had no map, she always knew the way: forward. After nine years she reached the end of the village. In spite of never leaving it, she’d seen more than any of us.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir düğün ya da kutlama için kısa bir konuşma yaz: çiftin zorluklarına rağmen neden birbirlerine çok yakıştıklarını anlat.', kariyer: 'Ekibine yıl sonu konuşması yaz: zorluklara rağmen neyi başardınız?',
        olcut: ['Bir {although / even though}.', 'Bir {despite / in spite of} + isim.', 'Bir {despite / in spite of} + {-ing}.'], ornek: 'It’s been a hard year. In spite of the move, we didn’t lose a single customer. Even though two people left, everybody shared the work. Despite being new, Mina fixed our website in a week. The coffee machine didn’t survive. We did, though. Although I don’t say it enough, I’m proud of you all. There’s cake in the kitchen, in spite of my diet.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Aşk mektubu yazıyorsun, ama her cümlede sevgilinin bir kusuru var ve sen yine de onu seviyorsun.',
        olcut: ['En az üç zıtlık bağlacı.', 'İkisi farklı takımdan.', 'Sonunda bir ricada bulun.'], ornek: 'My dear Kerem, I love you even though you sing in the shower at six. Despite your terrible driving, I feel safe with you. Although you’ve never closed a cupboard in your life, my heart is always open. You burn the toast. I eat it, though. In spite of losing three umbrellas a month, you always find me. Please find the fourth umbrella. It’s raining, and I’m outside.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Haberde {despite the crisis}, dizide {I love you even though ...}, yorumda {It’s good, though} geçer. Üç örnek bul ya da hatırla. Arkada cümle mi var, isim mi?',
        olcut: ['Gerçek örnekler yakaladım.', 'Cümle ya da isim olduğunu gösterdim.', 'Kendi haber başlığımı yazdım.'], ornek: 'In the news I read: Shops are full despite high prices. After “despite” there’s only a noun. In a review someone wrote: It’s small. It’s good, though. “Though” is at the end. In a film she says: I love you even though you’re crazy. There’s a full sentence after it. My own headline is: Man eats onion despite wearing a white shirt.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: '___ I’ve known him for years, I’ve never met his wife.', secenek: ['Although', ['Despite', '{Despite} isim ya da {-ing} ister. Arkada tam cümle var: {Although}.'], ['However', '{However} iki ayrı cümlenin arasında, virgülle durur. Burada {Although}.']], tr: 'Onu yıllardır tanıdığım hâlde karısıyla hiç tanışmadım.', neden: 'Arkada özne ve fiil: {Although I’ve known}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'work', fiil: 'work / hard', cumle: 'Despite ___ all year, he didn’t get more money.', cevap: ['working hard', 'working very hard'], tani: { 'he worked hard': '{Despite} arkasında cümle duramaz: {working hard}.', 'work hard': 'Edat arkasında {-ing}: {working hard}.', 'working hardly': '{hardly} “neredeyse hiç” demek: {working hard}.', 'worked hard': '{Despite} yanında {-ing}: {working hard}.' }, tr: 'Bütün yıl çok çalışmasına rağmen daha fazla para almadı.', neden: '{despite} + {-ing}: {working hard}.' },
      { id: 'h3', tur: 'sec', cumle: 'The hotel was full, but ___ that, they found us a room.', secenek: ['in spite of', ['although', '{that} bir isim gibi durur. {although} tam cümle ister: {in spite of that}.'], ['despite of', '{despite} {of} istemez. {of} ile {in spite of}.']], tr: 'Otel doluydu ama buna rağmen bize bir oda buldular.', neden: '{in spite of that} ya da {despite that}: “buna rağmen”.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'though', fiil: 'though', cumle: 'The restaurant’s ugly. The food’s wonderful, ___.', cevap: ['though'], tani: { although: 'Sonda {although} durmaz: {though}.', 'even though': 'Sonda tek kelime: {though}.', but: '{but} sonda durmaz: {though}.', despite: '{despite} arkasına isim ister. Sonda {though}.' }, tr: 'Lokanta çirkin. Yemekler harika ama.', neden: 'Sonda {though}: “ama, yine de”.' },
      { id: 'h5', tur: 'sec', cumle: '___ having a map, we got lost twice.', secenek: ['In spite of', ['Despite of', '{of} yalnızca {in spite of} içinde. {Despite} tek başına durur.'], ['In spite', '{of} düşmüş: {In spite of}.']], tr: 'Haritamız olduğu hâlde iki kere kaybolduk.', neden: '{in spite of} + {-ing}: {having a map}.' },
      { id: 'h6', tur: 'diz', tr: 'Hasta olmasına rağmen işe gitti.', parca: ['In spite of', 'being ill,', 'she went', 'to work.'], sahte: ['Although', 'she was ill,'], alternatif: ['Although she was ill, she went to work.'], neden: '{in spite of} + {-ing}. {Although} seçersen arkasına cümle gelir, o da olur.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: /spite|espite/.test(o[1]) ? '{in spite of / despite} + isim ya da {-ing}.' : '{although / even though} + tam cümle.' };
      },
      function () {
        var o = R.sec(ING), t = {};
        t[o[5]] = o[6];
        return { tur: 'yaz', zaman: 'kalip', kok: o[3], durum: o[0], fiil: o[4], tani: t, cumle: o[1] + '___' + o[7], cevap: [o[2]], tr: o[8], neden: '{despite / in spite of} + {-ing}: “-mesine rağmen”.' };
      },
      function () {
        var o = R.sec(MANTIK);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Zıtlık tek köprü ister. Başta ya da ortada {although}, sonda {though}.' };
      }
    ]
  });
})();
