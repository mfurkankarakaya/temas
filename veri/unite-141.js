/* Ünite 141: öbek fiiller: on ve off 2 (go on, carry on, hold on, go off, put off, tell off) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] on mu, off mu? */
  var G1 = {
    gunluk: [['The film’s boring. Grandad’s dropped ___.', 'off', 'on', 'Uykuya kopmak: {drop off}.', 'up', 'Uykuya kopmak: {drop off}.', 'Film sıkıcı. Dedem uyuyakalmış.'], ['Don’t stop! Go ___, what happened next?', 'on', 'off', '{go off} alarmın çalması. Devam: {go on}.', 'out', '{go out} dışarı çıkmak. Devam: {go on}.', 'Durma! Devam et, sonra ne oldu?'], ['This fish smells. I think it’s gone ___.', 'off', 'on', '{go on} devam etmek. Bozulmak: {go off}.', 'away', '{go away} çekip gitmek. Bozulmak: {go off}.', 'Bu balık kokuyor. Bozulmuş galiba.'], ['Hold ___! I’ve forgotten my wallet.', 'on', 'down', '{hold down} bastırıp tutmak. “Bekle!”: {Hold on!}', 'out', '{hold out} uzatmak. “Bekle!”: {Hold on!}', 'Bekle! Cüzdanımı unuttum.']],
    kariyer: [['They’ve put ___ the meeting until Monday.', 'off', 'on', '{put on} giymek. Ertelemek: {put off}.', 'up', '{put up} asmak. Ertelemek: {put off}.', 'Toplantıyı pazartesiye ertelediler.'], ['How’s the team getting ___ with the project?', 'on', 'off', '{get off} inmek. Gidişat: {get on}.', 'up', '{get up} kalkmak. Gidişat: {get on}.', 'Ekip projede nasıl gidiyor?'], ['The boss told him ___ in front of everybody.', 'off', 'on', 'Azarlamak: {tell off}.', 'out', 'Azarlamak: {tell off}.', 'Patron onu herkesin önünde azarladı.'], ['If the alarm goes ___, leave the building.', 'off', 'out', '{go out} sönmek. Alarmın çalması: {go off}.', 'in', '{go in} içeri girmek. Alarmın çalması: {go off}.', 'Alarm çalarsa binadan çıkın.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] sırası ve biçimi */
  var G2 = [['I hate exams. Can we ___?', 'put / it / off', ['put it off'], 'put off it', 'Zamir ortaya girer: {put it off}.', 'Sınavlardan nefret ederim. Erteleyebilir miyiz?'], ['She was angry with the children and ___.', 'told / them / off', ['told them off'], 'told off them', 'Zamir ortaya girer: {told them off}.', 'Çocuklara kızmıştı, onları azarladı.'], ['He’s ill, but he ___!', 'keeps / on / work', ['keeps on working'], 'keeps on to work', '{keep on} arkasına {-ing}: {keeps on working}.', 'Hasta ama çalışmaya devam ediyor!'], ['We ___ until midnight.', 'carried / on / talk', ['carried on talking'], 'carried on talk', '{carry on} arkasına {-ing}: {carried on talking}.', 'Gece yarısına kadar konuşmaya devam ettik.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] fiili seç */
  var G3 = [['He bought a gold phone just to ___ off.', 'show', 'tell', '{tell off} azarlamak. Hava atmak: {show off}.', 'put', '{put off} ertelemek. Hava atmak: {show off}.', 'Sırf hava atmak için altın telefon aldı.'], ['A bomb ___ off in the film, and I spilled my drink.', 'went', 'put', '{put off} ertelemek. Patlamak: {go off}.', 'told', '{tell off} azarlamak. Patlamak: {go off}.', 'Filmde bir bomba patladı, içeceğimi döktüm.'], ['Can you ___ me off at the corner?', 'drop', 'go', '{go off} nesne almaz. Birini bırakmak: {drop off}.', 'show', '{show off} hava atmak. Birini bırakmak: {drop off}.', 'Beni köşede bırakır mısın?'], ['___ on a minute! That’s not my coat.', 'Hold', 'Put', '{put on} giymek. Beklemek: {hold on}.', 'Go', '{go on} devam et demek. Beklemek: {hold on}.', 'Bir dakika! Bu benim paltom değil.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 141,
    slogan: 'Devam et, erteleme, alarm çaldı',
    kesif: {
      tur: 'esle',
      giris: '{on} bu sefer **sürmek**: yol bitmedi. {off} ise **patlamak, ertelemek, uykuya kopmak**. Sahneyi oku, cümlesini bul.',
      ciftler: [
        ['Yumurtalar saatte, mutfakta bir zil bağırıyor.', 'The timer’s gone off!', 'Alarm, bomba, saat: go off, birden ses çıkarmak.'],
        ['Diş randevusu üçüncü kez başka haftaya geçti.', 'He’s put it off again.', 'Ertelemek: put off.'],
        ['Kapı çalındı. Piyanist başını bile kaldırmadı.', 'She carried on playing.', 'Ara vermeden sürdürmek: carry on, go on, keep on + -ing.'],
        ['Dede filmin onuncu dakikasında, çenesi göğsünde.', 'He’s dozed off.', 'Uykuya dalmak: doze off, drop off, nod off.'],
        ['Çocuk duvara resim yapmış. Annesinin parmağı havada.', 'She’s telling him off.', 'Azarlamak: tell somebody off.']
      ],
      sonuc: '{on}: sürüyor ({go on, carry on, keep on, hold on}). {off}: birden olur ya da uzağa itilir ({go off} çalmak, {put off} ertelemek, {doze off} uyuyakalmak, {tell off} azarlamak, {show off} hava atmak).'
    },
    ogren: {
      sezdir: 'Bir filmi izliyorsun. {Go on}: devam et, durma. {Hold on}: bir saniye, bekle. Telefonun alarmı {goes off}: birden patlar. Film sıkıcıysa {you doze off}. Sınavın var ama yarına {you put it off}. Bütün bir akşam, beş küçük ikiliyle anlatıldı.',
      mantik: [
        'Ayırt eden soru: **Bağ sürüyor mu, koptu mu?** {on} açık kalan bir lamba gibidir: iş sürer, hat açık kalır. {off} bağı koparır: randevu bugünden kopar ({put off}), sen uykuya koparsın ({doze off}), süt iyi hâlinden kopar ({go off}). {tell off} ve {show off} bu resme zor sığar; onları sahnesiyle öğren.',
        '{go on}: devam etmek ya da olmak ({What’s going on?}). {carry on, go on, keep on} + {-ing}: sürdürmek. {hold on}: beklemek. {get on}: ilerlemek, gidişat ({How are you getting on?}) ve anlaşmak ({get on with}).',
        '{go off}: alarm çalmak, bomba patlamak, yiyecek bozulmak. {put off} + {-ing}: ertelemek. {drop somebody off}: bırakmak. {tell somebody off}: azarlamak. {show off}: hava atmak. {doze off}: uyuyakalmak. Zamir ortada: {tell him off, put it off}.'
      ],
      kurulum: [
        ['Sürmek', 'go on, carry on working', 'go / carry / keep on + -ing'],
        ['Beklemek', 'Hold on a minute!', 'hold on'],
        ['Alarm', 'The alarm went off.', 'go off: nesnesiz'],
        ['Ertelemek', 'put it off, put off going', 'put off + -ing'],
        ['Azarlamak', 'She told me off.', 'tell + kişi + off']
      ],
      kullanim: [
        { ad: 'Devam etmek', ac: 'Durma, sürdür: {go on, carry on, keep on}.', gunluk: [['Go on, tell me the rest!', 'Devam et, gerisini anlat!']], kariyer: [['Please carry on working while I’m out.', 'Ben yokken çalışmaya devam edin lütfen.']] },
        { ad: 'Ne oluyor?', ac: '{What’s going on?} Bir şeyler dönüyor.', gunluk: [['What’s going on in the kitchen?', 'Mutfakta neler oluyor?']], kariyer: [['What’s going on with the printer?', 'Yazıcının nesi var?']] },
        { ad: 'Alarm ve yiyecek', ac: '{go off}: çalmak, patlamak, bozulmak.', gunluk: [['My alarm didn’t go off.', 'Alarmım çalmadı.']], kariyer: [['The fire alarm went off during lunch.', 'Öğle arasında yangın alarmı çaldı.']] },
        { ad: 'Ertelemek', ac: '{put off} + isim ya da {-ing}.', gunluk: [['Don’t put it off until tomorrow.', 'Yarına erteleme.']], kariyer: [['We’ve put off the trip until May.', 'Geziyi mayısa erteledik.']] },
        { ad: 'Bırakmak ve azarlamak', ac: 'Kişi ortada: {drop me off, tell him off}.', gunluk: [['Can you drop me off at the station?', 'Beni istasyonda bırakır mısın?']], kariyer: [['The boss told us off for being late.', 'Patron geç kaldığımız için bizi azarladı.']] }
      ],
      yazim: [
        ['go off', 'Üç yüzü var: The alarm went off. The bomb went off. The milk’s gone off.'],
        ['put off / cancel', 'put off başka güne almak, cancel ya da call off tamamen iptal.']
      ],
      tuzaklar: [
        { yanlis: 'My alarm rang off at six.', dogru: 'My alarm went off at six.', neden: 'Çalıp ortalığı ayağa kaldırmak {go off}. {ring off} İngiltere’de telefonu kapatmak.' },
        { yanlis: 'I keep on to forget his name.', dogru: 'I keep on forgetting his name.', neden: '{keep on, carry on, go on} arkasına {-ing} ister: sürüp giden bir iş.' },
        { yanlis: 'Stop putting off to call the dentist!', dogru: 'Stop putting off calling the dentist!', neden: '{put off} bir öbek fiil, arkası isim ya da {-ing}. {to} gelmez.' },
        { yanlis: 'The teacher told off me.', dogru: 'The teacher told me off.', neden: 'Zamir ortaya girer: {told me off, put it off, dropped her off}.' },
        { yanlis: 'What’s happening on here?', dogru: 'What’s going on here?', neden: '“Neler oluyor?” iki yol: {What’s happening?} ya da {What’s going on?} İkisi karışmaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Telefonda muhasebeci, arkadan kâğıt sesi geliyor. Ne dedi?', dinle: 'Hold on a second. I can’t find the file.',
        secenek: ['Bir saniye beklemeni istedi.', ['Telefonu kapatmanı istedi.', 'Kapatmak {hang up}. {hold on}: hatta kal, bekle.'], ['Dosyayı sıkıca tutmanı istedi.', '{hold on to} olurdu. Tek başına {hold on}: bekle.']],
        tr: 'Bir saniye bekleyin. Dosyayı bulamıyorum.', neden: '{Hold on}: “bekle, hatta kal”. {Hang on} da aynı.', ipucu: ['Kâğıt sesleri: arıyor, zaman istiyor.', 'Telefon konuşması sürüyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Pazartesi 9.40. Kerem pijamayla otobüse koşuyor, tek ayağı çıplak.', cumle: 'My alarm didn’t go ___!',
        secenek: ['off', ['on', '{go on} devam etmek. Alarm çalmak: {go off}.'], ['up', '{go up} yükselmek. Alarm çalmak: {go off}.']],
        tr: 'Alarmım çalmadı!', neden: '{go off}: alarmın, saatin, bombanın birden ses çıkarması.', ipucu: ['Türkçede “çalmak”, İngilizcede birden kopup patlamak.', 'Bozulan süt için de aynı ikili.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'put', fiil: 'putting / it / off', durum: 'Sınav yarın. Ali buzdolabını düzenliyor, sonra çoraplarını renk renk diziyor.', cumle: 'You have to study. Stop ___!', cevap: ['putting it off'],
        tani: { 'putting off it': 'Zamir ortaya girer: {putting it off}.', 'put it off': '{stop} arkasına {-ing}: {putting it off}.', 'putting it on': '{put on} giymek. Ertelemek: {put off}.', 'to put it off': '{stop} arkasına {-ing}: {putting it off}.' },
        tr: 'Çalışman lazım. Ertelemeyi bırak!', neden: '{put off}: ertelemek. {stop} + {-ing}, zamir ortada.', ipucu: ['İşi ileri doğru itiyor, kendinden uzağa.', '{stop} arkasındaki biçimi hatırla.'] },
      { id: 'n4', tur: 'diz', durum: 'Deprem tatbikatı bitti. Öğretmen kitabı kaldığı yerden açtı.', tr: 'Kaldığımız yerden okumaya devam edelim.', parca: ['Let’s', 'carry on', 'reading', 'from page ten.'], sahte: ['to read', 'carry off'],
        neden: '{carry on} + {-ing}: ara verilen işe devam etmek.', ipucu: ['“Sürdürmek”: {on} ailesinden.', 'Arkasındaki fiil hangi eki alır?'] },
      { id: 'n5', tur: 'sec', durum: 'Işıklar mavi mavi yanıyor. Bütün mahalle pencerede.', cumle: 'What’s going ___ out there? Is it a party?',
        secenek: ['on', ['off', '{go off} alarmın çalması. Olmak, dönmek: {go on}.'], ['up', '{go up} yükselmek. Neler oluyor: {going on}.']],
        tr: 'Orada neler oluyor? Parti mi var?', neden: 'Dışarıda bir şey sürüyor, sen ne olduğunu merak ediyorsun. {on} o süren işi gösterir.', ipucu: ['Bir şeyler sürüyor, sen merak ediyorsun.', 'Olay akıp gidiyor, bitmedi.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'tell', fiil: 'told / him / off', durum: 'Müzede Mina çocukla konuşuyor. Çocuğun parmağında yaş boya var.', cumle: 'The guard ___ for touching the painting.', cevap: ['told him off'],
        tani: { 'told off him': 'Zamir ortaya girer: {told him off}.', 'told him': '{told him} ona söyledi. Azarlamak: {told him off}.', 'tell him off': 'Olay geçmişte: {told him off}.', 'told him out': 'Azarlamak: {tell off}.' },
        tr: 'Tabloya dokunduğu için görevli onu azarladı.', neden: '{tell somebody off (for)}: azarlamak. Kişi ortada.', ipucu: ['{tell} tek başına “söylemek”. Küçük kelime onu sertleştirir.', 'Zamirin yeri belli.'] },
      { id: 'n7', tur: 'sec', durum: 'Dolaptan bir koku yükseldi. Sam şişeyi burnundan uzak tutuyor.', cumle: 'Don’t drink it! The milk’s gone ___.',
        secenek: ['off', ['out', '{go out} sönmek. Bozulmak: {go off}.'], ['over', '{go over} gözden geçirmek. Bozulmak: {go off}.']],
        tr: 'İçme onu! Süt bozulmuş.', neden: '{go off}: yiyeceğin bozulması. Alarm ve bomba için de aynı ikili.', ipucu: ['Koku sana bir şey anlatıyor.', 'Alarmla aynı küçük kelime.'] },
      { id: 'n8', tur: 'diz', durum: 'Taksi havaalanına yaklaşıyor. Şoför aynadan bakıyor.', tr: 'Beni üçüncü kapıda bırakabilir misiniz?', parca: ['Can you', 'drop', 'me', 'off', 'at gate three?'], sahte: ['on', 'out'],
        neden: '{drop somebody off}: birini bir yerde bırakmak. Kişi ortada.', ipucu: ['Yolcu arabadan ayrılacak.', '{me} nereye girer?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get / on', durum: 'Kerem yeni işinde ikinci haftasında. Kravatı çorbaya değmiş.', diyalog: [['Nora', 'How are you ___ in your new job?'], ['Kerem', 'Well, I’ve only broken two computers.']], cevap: ['getting on', 'getting along'],
        tani: { 'get on': 'Şu sıralar süren gidişat: {getting on}.', 'going on': 'Verilen fiil {get}: {getting on}. {going on} olaylar için.', 'getting off': '{get off} inmek. Gidişat: {getting on}.', 'getting up': '{get up} kalkmak. Gidişat: {getting on}.' },
        tr: 'Yeni işin nasıl gidiyor? — Şey, yalnızca iki bilgisayar bozdum.', neden: '{How are you getting on?}: işler nasıl gidiyor?', ipucu: ['İlerliyor mu? {are you} hangi biçimi ister?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Konser girişinde iki afiş var. Biri dün, biri bugün asılmış.', diyalog: [['Ece', 'They’ve put off the concert.'], ['Ali', 'They’ve called off the concert.']],
        secenek: ['Ece’ye göre konser başka güne alınmış, Ali’ye göre konser hiç olmayacak.', ['Ali’ye göre konser başka güne alınmış, Ece’ye göre konser hiç olmayacak.', '{put off}: ertelemek. Bunu söyleyen Ece.'], ['İkisine göre de konser bu akşam.', '{off}: bu akşam yok. Biri erteleme, biri iptal.']],
        tr: 'Ece: Konseri ertelediler. Ali: Konseri iptal ettiler.', neden: 'İki küçük fiil: biri biletini sakla der, öbürü paranı iste.', ipucu: ['Kim biletini çöpe atmamalı?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'show', fiil: 'show / off', durum: 'Ali üç tekerlekli bisiklette ellerini bırakıp geçiyor. Yirmi dört yaşında.', diyalog: [['Mina', 'What’s he doing?'], ['Ece', 'He’s just ___. There’s a girl watching.']], cevap: ['showing off'],
        tani: { 'showing up': '{show up} çıkıp gelmek. Hava atmak: {show off}.', 'show off': '{He’s} + {-ing}: {showing off}.', 'showing out': 'Hava atmak: {show off}.', 'showing on': 'Hava atmak: {show off}.' },
        tr: 'Hava atıyor işte. Kızın biri bakıyor.', neden: '{show off}: hava atmak, gösteriş yapmak.', ipucu: ['Göstermek fiili ve “patlayan” küçük kelime.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora dünkü sinema gecesini soruyor. Ne çaldı, kim uyuyakaldı, kim azar işitti, film sürdü mü?', diyalog: [['Nora', 'How was the cinema?'], ['Sen', '...']], 
        olcut: ['{go on, carry on} ya da {keep on}.', '{go off} ya da {doze off}.', '{put off, tell off, show off} ya da {drop off}.'], ornek: 'The film started late, because they kept on showing adverts. After ten minutes my uncle dozed off. Then his phone went off! It was playing a wedding song. A woman told him off, but he didn’t wake up. The film went on, and so did the song. I put off going to the toilet for two hours. In the end, the woman was singing too.' },
      { id: 'o5', tur: 'sec', durum: 'Bilgisayarda bir pencere açıldı. Dede şifresini on dört kere yanlış yazmış.', diyalog: [['Dede', 'It keeps ___ asking for my password!'], ['Mina', 'It’s your birthday, Grandad.']],
        secenek: ['on', ['off', '{keep off} uzak durmak. Sürekli yapmak: {keep on}.'], ['up', '{keep up} ayak uydurmak. Sürekli yapmak: {keep on}.']],
        tr: 'Durmadan şifremi soruyor!', neden: '{keep on} + {-ing}: tekrar tekrar, durmadan yapmak.', ipucu: ['İş bitmiyor, sürüyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'drive', fiil: 'drive / on', durum: 'Otoyolda dinlenme tesisi. Şoför kahvesini bitirdi, haritaya baktı.', diyalog: [['Mina', 'Shall we stay here tonight?'], ['Kerem', 'No, let’s ___ to Izmir. It’s only two hours.']], cevap: ['drive on'],
        tani: { 'drive off': '{drive off} arabayla uzaklaşmak. Yola devam etmek: {drive on}.', 'drive': 'Mola bitti, yola devam: {drive on}.', 'driving on': '{let’s} + yalın fiil: {drive on}.', 'to drive on': '{let’s} arkasında {to} yok: {drive on}.' },
        tr: 'Hayır, İzmir’e kadar devam edelim. Yalnızca iki saat.', neden: 'Hareket fiili + {on}: devam etmek ({drive on, walk on}).', ipucu: ['Dur demiyor, devam ediyor.'] },
      { id: 'o7', tur: 'diz', durum: 'Müfettiş yolda bir kutu gördü. Kutunun içinden tik tak sesi geliyor.', tr: 'Geri çekilin! Patlayabilir!', parca: ['Get back!', 'It might', 'go', 'off!'], sahte: ['on!', 'out!'],
        neden: '{go off}: bombanın patlaması. {explode} ile aynı.', ipucu: ['Alarmla aynı küçük kelime.', '{might} arkasında yalın fiil.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir çalar saat emekli olmak istiyor. Yirmi yıldır çalıyor ve herkes ona kızıyor. Hikâyesini anlat.', 
        olcut: ['{go off} ve {go on} ya da {carry on}.', '{doze off} ya da {drop off}.', '{put off, tell off, show off, hold on} arasından iki tane.'], ornek: 'I’ve gone off at six every morning for twenty years. She turns me off with one finger and dozes off again. I carry on. She tells me off! “Hold on,” I say, “it’s my job.” One night her new phone started showing off. It had forty songs. I kept on ticking quietly. The next morning the phone didn’t go off, because it was dead. She was late for her wedding. Now I’m on the shelf next to the photo. We’re getting on very well.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına neyi sürekli ertelediğini ve sonunda ne olduğunu anlat.', kariyer: 'Ekibine kısa bir durum mesajı yaz: proje nasıl gidiyor, ne ertelendi, neye devam edilecek?', 
        olcut: ['{put off} + {-ing} ya da isim.', '{carry on, go on} ya da {keep on}.', '{get on, go off, hold on} ya da {tell off}.'], ornek: 'Hi team, we’re getting on well with the new shop. We’ve put off the opening until 12 June, because the door doesn’t fit. Please carry on painting. The alarm went off three times on Monday, and the neighbours told me off. Hold on to your keys, and don’t keep on pressing the red button. If you don’t know what’s going on, ask Mina. She knows everything.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir şişe süt ile bir yoğurt buzdolabında son günlerini konuşuyor. İkisi de tarihlerini biliyor.', 
        olcut: ['{go off} (bozulmak).', '{go on} ya da {carry on, hold on}.', '{put off} ya da {show off, tell off}.'], ornek: 'Milk: I’m going off tomorrow. Yoghurt: Stop showing off. I went off on Tuesday, and nobody noticed. Milk: What’s going on out there? I can hear music. Yoghurt: They’re making pancakes! Milk: Then they’ll need me! Hold on, hold on ... they’ve opened the door! Yoghurt: They took the eggs. Milk: They keep on forgetting me. Yoghurt: They’ve put off cleaning the fridge again. We can go on living here for months.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dizilerde {What’s going on?}, telefonda {Hold on}, uygulamalarda {Carry on without paying} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek öbek fiiller yakaladım.', 'Sürüyor mu, patlıyor mu, itiliyor mu, söyledim.', 'Kendi örneğimi yazdım.'], ornek: 'In every film somebody opens a door and says: What’s going on here? An event is happening. On the phone a machine told me: Please hold on. I waited for forty minutes. A cup in the shop says: Keep calm and carry on. It means don’t stop. My own cup says: Hold on, I’m still asleep.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'We can’t put ___ the decision any longer.',  secenek: ['off', ['on', '{put on} giymek, açmak. Ertelemek: {put off}.'], ['out', '{put out} söndürmek. Ertelemek: {put off}.']],  tr: 'Kararı daha fazla erteleyemeyiz.', neden: '{put off}: ertelemek.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'carry', fiil: 'carried / on', cumle: 'The music stopped, but they ___ dancing.', cevap: ['carried on'],  tani: { 'carry on': 'Hikâye geçmişte: {carried on}.', 'carried out': '{carry out} yerine getirmek. Sürdürmek: {carry on}.', 'carried off': 'Sürdürmek: {carry on}.' },  tr: 'Müzik durdu ama dans etmeye devam ettiler.', neden: '{carry on} + {-ing}: sürdürmek.' },
      { id: 'h3', tur: 'sec', cumle: 'I sat down for a minute and dozed ___.',  secenek: ['off', ['out', 'Uykuya kopmak: {doze off}.'], ['down', 'Uykuya kopmak: {doze off}.']],  tr: 'Bir dakikalığına oturdum, uyuyakalmışım.', neden: '{doze off, drop off, nod off}: uyuyakalmak.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'rip', fiil: 'ripped / you / off', cumle: 'Two hundred euros for a hat? They ___!', cevap: ['ripped you off'],  tani: { 'ripped off you': 'Zamir ortaya girer: {ripped you off}.', 'riped you off': 'Çift {p}: {ripped you off}.', 'rip you off': 'Olay geçmişte: {ripped you off}.' },  tr: 'Bir şapkaya iki yüz avro mu? Seni kazıklamışlar!', neden: '{rip somebody off}: kazıklamak. Kişi ortada.' },
      { id: 'h5', tur: 'sec', cumle: 'Sorry to stop you. Please go ___ with your story.',  secenek: ['on', ['off', '{go off} alarmın çalması. Devam etmek: {go on}.'], ['out', '{go out} dışarı çıkmak ya da sönmek. Devam: {go on}.']],  tr: 'Böldüm, kusura bakma. Hikâyene devam et lütfen.', neden: '{go on (with)}: devam etmek.' },
      { id: 'h6', tur: 'diz', tr: 'Onu okulda bıraktım.', parca: ['I dropped', 'her', 'off', 'at school.'], sahte: ['on', 'out'],  neden: '{drop somebody off}: bir yerde bırakmak.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Sürüyorsa {on}; patlıyor, bozuluyor, itiliyor ya da uykuya kopuyorsa {off}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Zamir ortada ({put it off, tell him off}); {go on, carry on, keep on} arkası {-ing}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{off} ailesi kalabalık: {go off} çalmak, {put off} ertelemek, {show off} hava atmak, {tell off} azarlamak.' };
      }
    ]
  });
})();
