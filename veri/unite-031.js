/* Ünite 31: have to ve must */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  /* Kişi: [İngilizce, he/she/it mi, Türkçe iyelik eki seçimi] ve işler: [fiil, devamı, -mam / -ması / -mamız gerekiyor] */
  var KISI = [['I', false, 0, ''], ['We', false, 2, ''], ['Ece', true, 1, 'Ece’nin '], ['Kerem', true, 1, 'Kerem’in '], ['My sister', true, 1, 'Ablamın '], ['My father', true, 1, 'Babamın ']];
  var IS = {
    gunluk: [['get', 'up at six', ['altıda kalkmam', 'altıda kalkması', 'altıda kalkmamız']], ['look', 'after the baby', ['bebeğe bakmam', 'bebeğe bakması', 'bebeğe bakmamız']], ['take', 'the bus', ['otobüse binmem', 'otobüse binmesi', 'otobüse binmemiz']], ['wear', 'glasses', ['gözlük takmam', 'gözlük takması', 'gözlük takmamız']]],
    kariyer: [['wear', 'a uniform', ['üniforma giymem', 'üniforma giymesi', 'üniforma giymemiz']], ['work', 'on Saturdays', ['cumartesileri çalışmam', 'cumartesileri çalışması', 'cumartesileri çalışmamız']], ['write', 'a report', ['rapor yazmam', 'rapor yazması', 'rapor yazmamız']], ['travel', 'a lot', ['çok yolculuk etmem', 'çok yolculuk etmesi', 'çok yolculuk etmemiz']]]
  };
  function kur() { var k = R.sec(KISI), i = R.sec(IS[T.ayar.oku('baglam')] || IS.gunluk); return { k: k, i: i, tr: k[3] + i[2][k[2]] }; }

  T.unite({
    no: 31,
    slogan: 'Mecbur olan kim, diyen kim?',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı zorunluluk, dört ayrı zaman. {must} hangisine girebiliyor, hangisine giremiyor?',
      gruplar: [['Kim?', ['Ben', 'Mina']], ['Ne zaman?', ['Her gün', 'Dün', 'Yarın', 'Gerekmiyor']]],
      kur: function (s) {
        var b = s[0], k = ['I ', 'Mina '][b];
        return [
          { durum: 'İş yerinin kuralı.', parca: [k, [['have to', 'has to'][b], 'p-be'], ' start at eight.'], tr: ['Sekizde başlamam gerekiyor.', 'Mina’nın sekizde başlaması gerekiyor.'][b] },
          { durum: 'Geçmişte must yok.', parca: [k, ['had to', 'p-s'], ' start at six yesterday.'], tr: ['Dün altıda başlamam gerekti.', 'Mina’nın dün altıda başlaması gerekti.'][b] },
          { durum: 'will yanında must yok.', parca: [k, ['will have to', 'p-ing'], ' start at seven tomorrow.'], tr: ['Yarın yedide başlamam gerekecek.', 'Mina’nın yarın yedide başlaması gerekecek.'][b] },
          { durum: 'Zorunluluk yok, serbestsin.', parca: [k, [['don’t have to', 'doesn’t have to'][b], 'p-be'], ' work on Sundays.'], tr: ['Pazarları çalışmam gerekmiyor.', 'Mina’nın pazarları çalışması gerekmiyor.'][b] }
        ][s[1]];
      },
      sonuc: '{have to} sıradan bir fiil gibi her zamana girdi: {has to, had to, will have to, doesn’t have to}. {must}’ın ise tek biçimi var; dünü ve yarını {have to} ödünç verir.'
    },
    ogren: {
      sezdir: 'Arkadaşın soruyor: “Neden erken kalkıyorsun?” {I have to be at work at eight.} Kuralı sen koymadın. Akşam aynaya bakıp diyorsun ki: {I must go to bed earlier!} Bu kez kural senden çıktı.',
      mantik: [
        '{have to} ve {must} “-mak zorunda, -meli” der ve çoğu yerde birbirinin yerine geçer. İnce ayrım: {have to} dışarıdan gelen bir **gerçeği**, {must} çoğunlukla konuşanın **kendi görüşünü** ya da yazılı bir kuralı söyler.',
        '{have to} sıradan bir fiildir: sorusunu ve olumsuzunu {do/does/did} kurar. {must}’ın geçmişi yoktur; onun yerine {had to} gelir. {have got to} konuşma dilinde {have to} ile aynıdır.'
      ],
      kurulum: [
        ['Zorunluluk', 'I have to go. / She has to work.', 'have to + yalın fiil'],
        ['Soru', 'Do you have to go? / What time did you have to get up?', 'do/does/did'],
        ['Gerekmiyor', 'He doesn’t have to come.', 'serbest'],
        ['Geçmiş ve gelecek', 'We had to wait. / You’ll have to wait.', 'must değil']
      ],
      kullanim: [
        { ad: 'have to: durum böyle', ac: 'Yasa, iş düzeni, sağlık, saat. Senin görüşün değil.', gunluk: [['We have to change buses in the centre.', 'Merkezde otobüs değiştirmemiz gerekiyor.']], kariyer: [['Nurses have to work at night sometimes.', 'Hemşirelerin bazen gece çalışması gerekir.']] },
        { ad: 'must: bence şart', ac: 'Kendine söz verirken ya da içten önerirken.', gunluk: [['You must try this cake. It’s amazing!', 'Bu pastayı mutlaka denemelisin. Harika!'], ['I must call my aunt this weekend.', 'Bu hafta sonu teyzemi mutlaka aramalıyım.']], kariyer: [['We must talk about this before Friday.', 'Bunu cumadan önce mutlaka konuşmalıyız.']] },
        { ad: 'Yazılı kurallarda must', ac: 'Tabela, form ve yönergelerde.', gunluk: [['Dogs must be on a lead.', 'Köpekler tasmalı olmalıdır.']], kariyer: [['All visitors must sign in at the desk.', 'Bütün ziyaretçiler danışmada kayıt yaptırmalıdır.']] },
        { ad: 'had to, will have to, might have to', ac: '{must}’ın geçmişi ve geleceği yok; bu boşluğu {have to} doldurur.', gunluk: [['The lift was broken, so we had to walk up.', 'Asansör bozuktu, yürüyerek çıkmamız gerekti.']], kariyer: [['We might have to hire more people.', 'Daha çok kişi işe almamız gerekebilir.']] },
        { ad: 'don’t have to ile mustn’t', ac: 'Biri serbest bırakır, öteki yasaklar.', gunluk: [['You don’t have to eat it. There’s some soup, too.', 'Onu yemek zorunda değilsin. Çorba da var.'], ['You mustn’t eat it. It’s for the cat!', 'Onu sakın yeme. O kedinin!']], kariyer: [['You don’t have to wear a tie.', 'Kravat takmak zorunda değilsin.']] }
      ],
      yazim: [
        ['have to → “hafta”, has to → “hasta” gibi duyulur', 'Yazarken iki ayrı kelime: have to, has to.']
      ],
      tuzaklar: [
        { yanlis: 'Yesterday I must stay at home.', dogru: 'Yesterday I had to stay at home.', neden: '“Kalmalıydım, kalmak zorunda kaldım” için {must} geçmişe çekilemez. Geçmişi {had to} taşır.' },
        { yanlis: 'She have to work today.', dogru: 'She has to work today.', neden: '{have to} sıradan bir fiil gibi çekilir. {she} ile {has to}.' },
        { yanlis: 'Have you to go now?', dogru: 'Do you have to go now?', neden: 'Bu yapının sorusunu {do} kurar. {Have you got to go now?} da olur, ama {got} ister.' },
        { yanlis: 'You mustn’t come if you’re tired. It’s up to you.', dogru: 'You don’t have to come if you’re tired. It’s up to you.', neden: '“Gelmek zorunda değilsin” özgür bırakır. {mustn’t} ise “sakın gelme” der.' },
        { yanlis: 'I must to finish this.', dogru: 'I must finish this.', neden: '{have to}’daki {to} alışkanlığı {must}’a bulaşır. {must} yanında yalın fiil gelir.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'You don’t have to bring anything.', durum: 'Akşam yemeğine çağıran arkadaşın bunu söylüyor. Ne yapabilirsin?', secenekTr: true,
        secenek: ['İstersen bir şey getirirsin, ama gerekmiyor.', ['Kesinlikle bir şey getirmemelisin.', 'O zaman {You mustn’t bring anything} derdi. {don’t have to} yasaklamaz, serbest bırakır.'], ['Mutlaka bir şey getirmelisin.', 'O zaman {You have to bring something} derdi.']],
        tr: 'Bir şey getirmek zorunda değilsin.', neden: '{don’t have to}: gerek yok, karar senin.', ipucu: ['Yasak mı, serbestlik mi?', '“-mak zorunda değilsin.”'] },
      { id: 'n2', tur: 'diz', durum: 'Kerem akşamki buluşmaya gelemiyor, vardiyası var.', tr: 'Kerem’in bu akşam çalışması gerekiyor.', parca: ['Kerem', 'has to', 'work', 'tonight.'], sahte: ['works'],
        neden: 'Vardiya dışarıdan gelen bir zorunluluk: {has to} + yalın fiil.', ipucu: ['{he} ile {have to} nasıl değişir?', '{has to} yanında yalın fiil.'] },
      { id: 'n3', tur: 'sec', durum: 'Dün kar yüzünden yollar kapandı, otelde kaldınız.', cumle: 'The roads were closed, so we ___ in a hotel.',
        secenek: ['had to stay', ['must stay', '{must} geçmişe çekilemez. Dünkü zorunluluğu {had to} anlatır.'], ['had to stayed', 'Geçmişi {had} taşıyor. {to}’dan sonra fiil yalın kalır.']],
        tr: 'Yollar kapalıydı, bu yüzden otelde kalmak zorunda kaldık.', neden: 'Geçmişteki zorunluluk her zaman {had to} + yalın fiil.', ipucu: ['{were closed}: olay geçmişte.', '{must}’ın geçmişi yok. Kim yardıma gelir?'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'have to / get', durum: 'Ofisin uzak, ilk otobüs altı buçukta. Düzenini anlatıyorsun.', cumle: 'I ___ up at six every day.', cevap: ['have to get', 'have got to get'],
        tani: { 'must get': 'Bu, kendine koyduğun bir kural gibi duyulur. Otobüsün dayattığı düzen için {have to get} daha uygun.' },
        tr: 'Her gün altıda kalkmam gerekiyor.', neden: 'Koşulların dayattığı düzen: {have to} + yalın fiil.', ipucu: ['Kuralı sen mi koydun, otobüs saati mi?', '{have to} yanında fiil nasıl kalır?'] },
      { id: 'n5', tur: 'sec', durum: 'Yeni iş yerinde kıyafet kuralını soruyorsun.', cumle: '___ a uniform here?',
        secenek: ['Do we have to wear', ['Have we to wear', '{have to} sıradan bir fiil gibi davranır. Sorusunu {do} kurar.'], ['Do we must wear', '{must} yardımcı fiildir, {do} ile yan yana gelmez.']],
        tr: 'Burada üniforma giymek zorunda mıyız?', neden: 'Kuralı iş yeri koyuyor, sen soruyorsun. {have to} sıradan bir fiil gibidir, sorusunu {do} kurar.', ipucu: ['{have to} soruda hangi yardımcıyı ister?', '{Do we ...} ile başla.'] },
      { id: 'n6', tur: 'diz', durum: 'Arkadaşın taşınmana yardım etmek istiyor, ama işlerin bitti.', tr: 'Yarın gelmek zorunda değilsin.', parca: ['You', 'don’t', 'have to', 'come', 'tomorrow.'], sahte: ['mustn’t'],
        neden: 'Gerek kalmadı, ama yasak da değil: {don’t have to}.', ipucu: ['Gelmesi yasak mı, yalnızca gereksiz mi?', '{don’t} + {have to} + yalın fiil.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'buy', fiil: 'will / have to / buy', durum: 'Telefonun suya düştü, tamirci başını salladı.', cumle: 'They can’t repair my phone. I ___ a new one.', cevap: ['will have to buy', 'am going to have to buy', 'have to buy'],
        tani: { 'will must buy': '{will} ile {must} yan yana gelmez. {must} yerini {have to}’ya bırakır.', 'must buy': 'Anlaşılır. Burada geleceğe taşınan zorunluluğu çalışıyoruz: {will have to buy}.' },
        tr: 'Telefonumu onaramıyorlar. Yenisini almam gerekecek.', neden: 'Gelecekteki zorunluluk: {will} + {have to} + yalın fiil.', ipucu: ['“Gerekecek” = gelecek + zorunluluk.', '{will} yanında {must} olmaz.'] },
      { id: 'n8', tur: 'sec', durum: 'Müze girişindeki tabela.', cumle: 'All bags ___ in the lockers.',
        secenek: ['must stay', ['must to stay', '{must} yanında {to} olmaz.'], ['has to stay', '{All bags} çoğul. {has} değil {have} gerekirdi.']],
        tr: 'Bütün çantalar dolaplarda kalmalıdır.', neden: 'Yazılı kurallarda {must} çok yaygındır: {must} + yalın fiil.', ipucu: ['Tabelaların sevdiği kısa kelime.', '{must} ile fiil arasına bir şey girer mi?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'go', fiil: 'have to / go', durum: 'Nora’nın evindesin, son feribota yirmi dakika kaldı.', diyalog: [['Nora', 'Stay a bit longer!'], ['Sen', 'I’d love to, but I ___. The last ferry is at ten.']], cevap: ['have to go', 'must go', 'have got to go'],
        tr: 'Çok isterdim ama gitmem gerekiyor. Son feribot onda.', neden: 'Feribot saati zorluyor: {have to go}. {must go} da olur.', ipucu: ['Kalmak istiyorsun, ama saat izin vermiyor.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'wait', fiil: 'you / did / have to / wait', durum: 'Sam dün hastanedeydi. Uzun beklemiş olabilir.', diyalog: [['Sam', 'I went to the hospital yesterday.'], ['Sen', 'Oh no! ___ long?'], ['Sam', 'Only ten minutes.']], cevap: ['Did you have to wait'],
        tani: { 'had you to wait': '{have to}’nun geçmiş sorusunu {did} kurar: {Did you have to wait}.', 'must you wait': '{must}’ın geçmişi yok: {Did you have to wait}.' },
        tr: 'Eyvah! Uzun beklemen gerekti mi?', neden: 'Geçmişteki zorunluluğun sorusu: {Did you have to}.', ipucu: ['Olay dün. Geçmiş sorusunu hangi yardımcı kurar?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem misafirine nazik davranmak istedi, misafir tabağını bıraktı.', diyalog: [['Kerem', '“Hepsini yemek zorunda değilsin” için {You mustn’t eat it all} dedim.', 'tr'], ['Mina', 'Ona “sakın hepsini yeme” demişsin!', 'tr']],
        secenek: ['Mina haklı. Serbest bırakmak için {You don’t have to eat it all}.', ['Kerem haklı. {must}’ın olumsuzu zorunluluğu kaldırır.', '{have to} ile {must} olumluda yakındır, olumsuzda ayrılır. {mustn’t} yasaktır.'], ['İkisi de kaba. {You can’t eat it all} olmalı.', 'Bu “hepsini yiyemezsin” der. İzin ya da güç konuşulmuyor.']],
        tr: 'Hepsini yemek zorunda değilsin.', neden: '{don’t have to} serbestlik, {mustn’t} yasak.', ipucu: ['Misafir neden tabağını bıraktı?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora işini anlattı. Sen de kendi işini ya da okulunu anlat: neleri yapmak zorundasın, neleri değilsin, geçen hafta ne yapmak zorunda kaldın?', diyalog: [['Nora', 'I work from home. I don’t have to get up early, but I have to be online at ten.'], ['Sen', '...']],
        olcut: ['{have to} ve {don’t have to} geçti.', 'Geçen hafta için {had to}.', 'Kendi görüşüm olan bir şeyi {must} ile söyledim.'], ornek: 'I’m a teacher, so I have to be at school at eight. I don’t have to wear a tie. Last week I had to stay until six for a meeting. I must drink less coffee!' },
      { id: 'o5', tur: 'sec', durum: 'Ece ile yeni müşteriyi ziyarete gideceksiniz.', diyalog: [['Ece', 'Is the meeting in their office?'], ['Sen', 'Yes, so we ___ to Ankara next week.']],
        secenek: ['will have to travel', ['will must travel', '{will} yanında {must} duramaz. Yerine {have to} gelir.'], ['had to travel', '{next week} gelecekte. {had to} geçmişi anlatır.']],
        tr: 'Evet, bu yüzden gelecek hafta Ankara’ya gitmemiz gerekecek.', neden: 'Zorunluluk haftaya geçerli. {must}’ın geleceği yoktur, bu yüzden {will have to} gelir.', ipucu: ['{next week} hangi yardımcıyı çağırıyor?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'pay', fiil: 'not / have to / pay', durum: 'Sam müze bileti için cüzdanını çıkarıyor. Bugün giriş ücretsiz.', diyalog: [['Sam', 'How much is it?'], ['Sen', 'It’s free today. We ___.']], cevap: ['don’t have to pay', 'don’t need to pay', 'needn’t pay', 'haven’t got to pay'],
        tani: { 'must not pay': 'Bu “sakın ödemeyelim, yasak” olurdu. Gerek yok: {don’t have to pay}.' },
        tr: 'Bugün ücretsiz. Ödememiz gerekmiyor.', neden: 'Gerek yok, yasak da değil: {don’t have to pay}.', ipucu: ['Ödemek yasak mı, gereksiz mi?'] },
      { id: 'o7', tur: 'diz', durum: 'Sevdiğin bir filmi herkese öneriyorsun.', tr: 'Bu filmi mutlaka izlemelisin!', parca: ['You', 'must', 'see', 'this film!'], sahte: ['to see'],
        neden: 'İçten bir öneri, senin görüşün: {must} + yalın fiil.', ipucu: ['{must} yanında {to} gerekir mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Hayatındaki kuralları iki sütuna ayır: dışarıdan gelenler ve senin kendine koydukların. Her sütundan üç cümle söyle.',
        olcut: ['Dışarıdan gelenler {have to} ile.', 'Kendi koyduklarım {must} ile.', 'Birinde {don’t have to} kullandım.'], ornek: 'I have to pay my rent on the first of the month. I have to wear a mask at the dentist. I don’t have to work at weekends. I must learn to say no. I must call my grandmother more often. I must stop buying shoes!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Çocukluğunda evdeki kuralları anlat: neler yapmak zorundaydın, neler gerekmiyordu, bugünkü çocuklarla fark ne?', kariyer: 'İlk işindeki kuralları anlat: neler yapmak zorundaydın, neler gerekmiyordu, bugünkü işinle fark ne?',
        olcut: ['Geçmiş için {had to} ve {didn’t have to}.', 'Bugün için {have to} ve {don’t have to}.', 'En az bir karşılaştırma kurdum.'], ornek: 'In my first job, I had to answer the phone all day. I had to wear a blue shirt. I didn’t have to work on Fridays. Now I don’t have to wear anything special. But I have to write a report every week.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Şehrine ilk kez gelen bir arkadaşına “mutlaka” listesi yap: üç şeyi içtenlikle öner, bir de yapmak zorunda olmadığı ama herkesin yaptığı bir şeyi söyle.',
        olcut: ['Öneriler {You must ...} ile ve nedenleriyle.', '{You don’t have to ...} serbest bırakıyor.', 'Coşkulu bir tonla sesli söyledim.'], ornek: 'You must eat fish near the bridge. You must see the old market in the morning. You must take the boat because the view is amazing. You don’t have to climb the tower. Everybody does it, but it’s always full!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tabelalar, bilet arkaları ve kullanım koşulları {must} sever: {You must be 18 or over}. İki örnek bul. Aynı kuralı bir arkadaşına {have to} ile anlat. Ton nasıl değişti?',
        olcut: ['İki gerçek {must} buldum.', '{have to} ile konuşma diline çevirdim.', 'Ton farkını bir cümleyle söyledim.'], ornek: 'You must show your ticket: a strict sign. You have to show your ticket at the door: I’m just telling a friend. Shoes must be clean becomes: We have to clean our shoes first.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'My sister ___ every week for her job. She was in three cities last week.', secenek: ['has to travel', ['have to travel', '{My sister} = {she}. {has to} gerekir.'], ['has travel to', '{to}, {has} ile fiilin arasında durur.'], ['must to travel', '{must} yanında {to} olmaz.']], tr: 'Ablamın işi için her hafta yolculuk etmesi gerekiyor. Geçen hafta üç şehirdeydi.', neden: 'İşin gerektirdiği bir gerçek: {has to} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'have to / leave', cumle: 'I went to the wedding, but I ___ before dinner because my son was ill.', cevap: ['had to leave'], tani: { 'must leave': '{went} ve {was}: olay geçmişte. {must}’ın geçmişi {had to}.', 'have to leave': 'Zorunluluk geçmişte kaldı: {had to leave}.' }, tr: 'Düğüne gittim ama oğlum hasta olduğu için yemekten önce ayrılmam gerekti.', neden: 'Geçmişte zorunluluk: {had to leave}.' },
      { id: 'h3', tur: 'sec', cumle: 'What time ___ be there?', secenek: ['do you have to', ['have you to', 'Soruyu {do} kurar: {do you have to}.'], ['do you must', '{must} ile {do} yan yana gelmez.'], ['are you have to', '{have to} sıradan bir fiil. Sorusunu {are} değil {do} kurar.']], tr: 'Orada kaçta olman gerekiyor?', neden: '{do} + özne + {have to} + yalın fiil.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'wear', fiil: 'not / have to / wear', cumle: 'Mina works from home. She ___ a uniform.', cevap: ['doesn’t have to wear', 'doesn’t need to wear', 'needn’t wear'], tani: { 'must not wear': 'Bu “giymesi yasak” olurdu. Gerek yok: {doesn’t have to wear}.', 'has not to wear': 'Olumsuzu {doesn’t} kurar: {doesn’t have to wear}.' }, tr: 'Mina evden çalışıyor. Üniforma giymesi gerekmiyor.', neden: '{she} ile {doesn’t have to} + yalın fiil: gerek yok.' },
      { id: 'h5', tur: 'sec', cumle: 'The meeting may be long. We ___ order some food.', secenek: ['might have to', ['might must', 'İki kip fiili yan yana durmaz.'], ['might has to', '{might} yanında yalın {have} gelir.'], ['might had to', '{might} yanında yalın {have} gelir, geçmiş biçim olmaz.']], tr: 'Toplantı uzun sürebilir. Yemek söylememiz gerekebilir.', neden: 'Belki + zorunluluk: {might have to}.' },
      { id: 'h6', tur: 'diz', tr: 'Dün işe yürümek zorunda kaldım.', parca: ['I', 'had to', 'walk', 'to work', 'yesterday.'], sahte: ['must'], neden: '{yesterday}: {must} yerine {had to}. Fiil yalın kalır.' }
    ],

    uret: [
      function () {
        var x = kur(), h = x.k[1] ? 'has to ' : 'have to ';
        return { tur: 'yaz', zaman: 'kalip', kok: x.i[0], fiil: 'have to / ' + x.i[0], cumle: 'It’s a rule. ' + x.k[0] + ' ___ ' + x.i[1] + '.', cevap: [h + x.i[0], (x.k[1] ? 'has' : 'have') + ' got to ' + x.i[0]], tr: 'Kural böyle. ' + O.bas(x.tr) + ' gerekiyor.', kural: 'Dışarıdan gelen kural: {have to / has to} + yalın fiil.', neden: 'Kuralı kişi koymadı: {' + h.trim() + '} + yalın fiil.' };
      },
      function () {
        var x = kur(), t = {};
        t['must ' + x.i[0]] = '{must} geçmişe çekilemez. Geçmişi {had to} taşır.';
        return { tur: 'yaz', zaman: 'kalip', kok: x.i[0], fiil: 'have to / ' + x.i[0], tani: t, cumle: 'In those days ' + (/^(My|We)/.test(x.k[0]) ? x.k[0].charAt(0).toLowerCase() + x.k[0].slice(1) : x.k[0]) + ' ___ ' + x.i[1] + '.', cevap: ['had to ' + x.i[0]], tr: 'O günlerde ' + x.tr.replace(/^Ab/, 'ab').replace(/^Ba/, 'ba') + ' gerekiyordu.', neden: '{In those days}: geçmiş. Bütün kişilerde {had to}.' };
      },
      function () {
        var x = kur(), d = x.k[1] ? 'doesn’t' : 'don’t';
        return { tur: 'sec', cumle: x.k[0] + ' ___ ' + x.i[1] + '. It isn’t necessary.',
          secenek: [d + ' have to ' + x.i[0], ['mustn’t ' + x.i[0], '{mustn’t} yasak bildirir. Burada yalnızca gerek yok.'], [(x.k[1] ? 'hasn’t' : 'haven’t') + ' to ' + x.i[0], '{have to}’nun olumsuzunu {' + d + '} kurar.'], [d + ' must ' + x.i[0], '{must} ile {' + d + '} yan yana gelmez.']],
          tr: O.bas(x.tr) + ' gerekmiyor. Şart değil.', neden: '{It isn’t necessary}: gerek yok, yasak da yok. {' + d + ' have to}.' };
      }
    ]
  });
})();
