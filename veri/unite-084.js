/* Ünite 84: there ve it (There's a cafe. It's good. There must be ..., it's hard to ..., it's a long way) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [boşluktan sonrası, doğru, sapma, neden, TR] */
  var IKI = {
    gunluk: [['nothing to eat in this house!', 'There’s', 'It’s', 'Bir şeyin yokluğunu haber veriyorsun', 'Bu evde yiyecek hiçbir şey yok!'], ['very cold in here. Shut the window.', 'It’s', 'There’s', 'Durum, hava bildiriyorsun', 'Burası çok soğuk. Pencereyi kapat.'], ['a good film on tonight.', 'There’s', 'It’s', 'Bir şeyin varlığını haber veriyorsun', 'Bu akşam güzel bir film var.'], ['three kilometres to the beach.', 'It’s', 'There’s', 'Uzaklık söylüyorsun', 'Sahile üç kilometre var.'], ['hard to say no to you.', 'It’s', 'There’s', 'Sıfat + {to}: bir işi niteliyorsun', 'Sana hayır demek zor.'], ['too much salt in this soup.', 'There’s', 'It’s', 'Bir şeyin varlığını haber veriyorsun', 'Bu çorbada fazla tuz var.']],
    kariyer: [['nobody in the office today.', 'There’s', 'It’s', 'Birinin yokluğunu haber veriyorsun', 'Bugün ofiste kimse yok.'], ['already five o’clock!', 'It’s', 'There’s', 'Saat söylüyorsun', 'Saat beş olmuş bile!'], ['too much noise in this room.', 'There’s', 'It’s', 'Bir şeyin varlığını haber veriyorsun', 'Bu odada fazla gürültü var.'], ['important to read this first.', 'It’s', 'There’s', 'Sıfat + {to}: bir işi niteliyorsun', 'Önce bunu okumak önemli.'], ['a long way to the airport.', 'It’s', 'There’s', 'Uzaklık söylüyorsun', 'Havaalanı uzak.'], ['no milk in the office kitchen.', 'There’s', 'It’s', 'Bir şeyin yokluğunu haber veriyorsun', 'Ofis mutfağında süt yok.']]
  };
  /* [cümle başı, doğru, sapmalar {}, devam, TR, ipucu fiil] there + zaman/kip */
  var ZAMAN = [['Last night ___ a strange noise in the garden.', 'there was', 'there / be (geçmiş)', { 'it was': 'Bir şeyin varlığı: {there was}.', 'there is': '{Last night} geçmiş: {there was}.', 'there were': 'Tek bir ses: {there was}.', 'there has been': '{Last night} bitmiş bir zaman: {there was}.' }, 'Dün gece bahçede tuhaf bir ses vardı.'], ['I think ___ a storm tomorrow.', 'there will be', 'there / will', { 'it will be': 'Bir şeyin olacağı: {there will be}.', 'there will': 'Sonunda {be} gerekir: {there will be}.', 'there is': '{tomorrow} için {there will be}.', 'will be': 'Başa {there} gelir: {there will be}.' }, 'Bence yarın fırtına olacak.'], ['The lights are on. ___ somebody at home.', 'There must be', 'there / must', { 'it must be': 'Birinin varlığından söz ediyorsun: {There must be}.', 'there must': 'Sonunda {be} gerekir: {There must be}.', 'there must is': '{must} arkasında yalın {be}: {There must be}.' }, 'Işıklar yanıyor. Evde biri olmalı.'], ['Look at all these people! ___ an accident.', 'There’s been', 'there / have / be', { 'it is been': 'Bir olayın yaşanmış olması: {There’s been}.', 'there was been': '{been} yanında {has}: {There’s been}.', 'there been': '{’s} eksik: {There’s been}.' }, 'Şu kalabalığa bak! Bir kaza olmuş.'], ['Before the hotel, ___ a small forest here.', 'there used to be', 'there / used to', { 'it used to be': 'Eskiden var olan bir şey: {there used to be}.', 'there used to': 'Sonunda {be} gerekir: {there used to be}.', 'there use to be': 'Geçmiş alışkanlık: {used to}.' }, 'Otelden önce burada küçük bir orman vardı.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 84,
    slogan: 'Var mı, öyle mi?',
    kesif: {
      tur: 'sinif',
      giris: 'Kapı çalıyor, ışık yanıyor, saat geç oluyor. Bazı cümleler **yeni bir şeyin varlığını** haber veriyor, bazıları **bilinen bir şeyi ya da durumu** anlatıyor.',
      soru: 'Türkçesinde “var” mı saklı, “öyle” mi?',
      etiketler: [['there', 'Var: There’s'], ['it', 'Öyle: It’s']],
      maddeler: [
        { f: '___ a new cafe in our street.', tr: 'Dün boş bir dükkândı, bugün kahve kokuyor.', k: 'there', cumle: 'There’s a new cafe in our street.', ipucu: 'Karşındaki bunu ilk kez duyuyor.' },
        { f: '___ very expensive.', tr: 'Az önce sözü geçen kafe, menüsü elinde.', k: 'it', cumle: 'It’s very expensive.', ipucu: 'Hangi şeyden söz ettiğin belli.' },
        { f: '___ half past nine.', tr: 'Duvara baktın, akrep dokuzu geçmiş.', k: 'it', cumle: 'It’s half past nine.', ipucu: 'Saat söylerken bir şey “var” diyor musun?' },
        { f: '___ somebody at the door.', tr: 'Tık tık tık. Gecenin bir vakti.', k: 'there', cumle: 'There’s somebody at the door.', ipucu: 'Kapıda biri ... ?' },
        { f: '___ raining again.', tr: 'Çamaşırlar dışarıda!', k: 'it', cumle: 'It’s raining again.', ipucu: 'Havadan söz ediyorsun.' },
        { f: '___ no sugar in this tea.', tr: 'Bir yudum aldın, yüzün buruştu.', k: 'there', cumle: 'There’s no sugar in this tea.', ipucu: '“Yok” demek “var”ın tersi.' }
      ],
      sonuc: '“Var, yok”: {There’s a cafe. There’s no sugar.} “O şey şöyle” ya da hava, saat, uzaklık: {It’s expensive. It’s raining. It’s nine o’clock.}'
    },
    ogren: {
      sezdir: 'Komşuna müjde veriyorsun: “Köşede yeni bir fırın **var**. Çok **güzel**.” İki cümle, iki iş. Birincisi fırını sahneye çıkarır: {There’s a new bakery.} İkincisi sahnedeki fırını anlatır: {It’s very good.} İngilizce sahneye çıkarana {there}, anlatana {it} der.',
      mantik: [
        '{there + be} yeni bir şeyin varlığını haber verir ve her zamana girer: {there was, there will be, there’s been, there used to be}. Kip de alır: {there must be, there might be}. Fiil arkadaki isme uyar: {There’s a chair. There are two chairs.}',
        '{it} bilinen bir şeyin yerine geçer ya da boş özne olur: hava, saat, uzaklık ({It’s cold. It’s late. It’s ten kilometres.}) ve {it’s + sıfat + to}: {It’s nice to see you.} Uzaklıkta Türkçe “var” der, İngilizce demez: “Sahile üç kilometre var” {It’s three kilometres to the beach.}'
      ],
      kurulum: [
        ['Var', 'There’s a cat on the roof.', 'there + is / are'],
        ['Zamanlar', 'There was a queue. / There’ll be food.', 'there + was / will be / has been'],
        ['Tahmin', 'There must be a mistake.', 'there + must / might + be'],
        ['Durum', 'It’s dark. It’s late.', 'it + be'],
        ['Bir işi nitelemek', 'It’s easy to forget.', 'it’s + sıfat + to']
      ],
      kullanim: [
        { ad: 'Haber vermek', ac: 'Karşındakinin bilmediği bir şeyin var olduğunu söylüyorsun; yeni bilgi {there} ile girer.', gunluk: [['There’s a parcel for you.', 'Sana bir paket var.'], ['There’s nothing on TV.', 'Televizyonda hiçbir şey yok.']], kariyer: [['There’s a meeting at two.', 'İkide toplantı var.']] },
        { ad: 'Sonra anlatmak', ac: 'Önce {there}, sonra {it}.', gunluk: [['There’s a park near us. It’s tiny.', 'Yakınımızda bir park var. Minicik.']], kariyer: [['There was a problem, but it wasn’t serious.', 'Bir sorun vardı ama ciddi değildi.']] },
        { ad: 'Hava, saat, uzaklık', ac: 'Türkçede özne bile gerekmez: “Kar yağıyor.” İngilizcede o boş yeri {it} doldurur.', gunluk: [['It’s snowing!', 'Kar yağıyor!'], ['How far is it to the station?', 'İstasyona ne kadar var?']], kariyer: [['It’s Friday. Let’s finish early.', 'Bugün cuma. Erken bitirelim.']] },
        { ad: 'Tahmin ve olasılık', ac: '{must, might} arkasında {be}.', gunluk: [['There must be another way in.', 'İçeri girmenin başka bir yolu olmalı.']], kariyer: [['There might be a delay.', 'Bir gecikme olabilir.']] },
        { ad: 'Bir işi nitelemek', ac: '{it’s} + sıfat + {to}.', gunluk: [['It’s nice to be home.', 'Evde olmak güzel.']], kariyer: [['It’s difficult to park here.', 'Burada park etmek zor.']] }
      ],
      yazim: [
        ['there / their / they’re', 'Üçü de aynı okunur. there: var, their: onların, they’re: onlar ...'],
        ['There’s', 'Konuşurken çoğulla da duyulur: There’s two chairs. Yazarken There are.']
      ],
      tuzaklar: [
        { yanlis: 'It has a cafe near my house.', dogru: 'There’s a cafe near my house.', neden: '“Var” seni {have} fiiline götürür. Bir yerde bir şey varsa {there’s}.' },
        { yanlis: 'There’s three kilometres to the sea.', dogru: 'It’s three kilometres to the sea.', neden: '“Denize üç kilometre var” derken varlık değil uzaklık söylüyorsun: {it’s}.' },
        { yanlis: 'Is raining.', dogru: 'It’s raining.', neden: 'Türkçede özne gerekmez: “Yağıyor.” İngilizce cümle öznesiz kalkmaz, boş da olsa {it} ister.' },
        { yanlis: 'There’s a new teacher. There’s very kind.', dogru: 'There’s a new teacher. She’s very kind.', neden: 'İlk cümle tanıttı, ikincisi anlatıyor. Artık {she, he, it} zamanı.' },
        { yanlis: 'Tomorrow will be a party.', dogru: 'There’ll be a party tomorrow.', neden: '“Yarın parti olacak”ı sırayla çevirince yarın partiye dönüşür. Olacak şeyi {there’ll be} sahneye çıkarır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'There’s somebody in the garden.', durum: 'Gece yarısı Nora perdeyi araladı, fısıldadı. Ne dedi?', secenekTr: true,
        secenek: ['Bahçede biri var.', ['Bahçede kimse yok.', '“Kimse yok” {There’s nobody} olurdu. {somebody}: biri.'], ['O, bahçedeki adam.', 'Belli birini göstermiyor. {There’s somebody}: biri var.']],
        tr: 'Bahçede biri var.', neden: '{There’s} yeni bir haber verir: “var”. {somebody} de olumlu cümlede “biri” demek.', ipucu: ['{somebody} mi duydun, {nobody} mi?', '{There’s} ile başlayan cümle neyi haber verir?'] },
      { id: 'n2', tur: 'sec', durum: 'Yeni taşındığın sokağı annene telefonda anlatıyorsun.', cumle: '___ a lovely bakery downstairs.',
        secenek: ['There’s', ['It’s', 'Annen bu fırını ilk kez duyuyor. “Var”: {There’s}.'], ['It has', 'Bir yerde bir şey varsa {have} değil: {There’s}.']],
        tr: 'Aşağıda çok hoş bir fırın var.', neden: 'Annen fırını bilmiyor. Yeni bir şeyi sahneye çıkarırken {There’s} gelir.', ipucu: ['Türkçesinde “var” geçiyor.', 'Annen fırını biliyor muydu?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: '? / be', durum: 'Kapıyı açtın, buz gibi bir rüzgâr çarptı. Geri kapattın.', cumle: '___ freezing outside! Take a scarf.', cevap: ['It’s'],
        tani: { 'there is': 'Bir şeyin varlığı değil, hava: {It’s}.', is: 'İngilizce cümle öznesiz kalmaz: {It’s}.', it: 'Fiil eksik: {It’s}.', 'it was': 'Şu an soğuk: {It’s}.', 'weather is': 'Hava için kısaca {It’s}.' },
        tr: 'Dışarısı buz gibi! Atkı al.', neden: 'Hava, saat, uzaklık söylerken özne {it} olur. Türkçede bu özne hiç duyulmaz.', ipucu: ['Havadan söz ederken hangi küçük özne gelir?', 'Türkçede özne yok ama İngilizcede olmalı.'] },
      { id: 'n4', tur: 'diz', durum: 'Kerem fırının camına burnunu dayadı. Saat dokuza bir var.', tr: 'Otuz kişilik bir kuyruk var!', parca: ['There', 'are', 'thirty people', 'in the queue!'], sahte: ['It', 'is'],
        neden: '“Var”: {There}. Arkadaki isim çoğul: {are}.', ipucu: ['“Var” ile başlayan cümle nasıl kurulur?', 'Otuz kişi: fiil tekil mi, çoğul mu?'] },
      { id: 'n5', tur: 'sec', durum: 'Yürüyüşün ortasında Sam nefes nefese duruyor, denizi soruyor.', cumle: 'Come on! ___ only two kilometres to the beach!',
        secenek: ['It’s', ['There’s', 'Türkçede “iki kilometre var” ama uzaklıkta {it}: {It’s two kilometres}.'], ['There are', 'Kilometreleri saymıyorsun, uzaklık söylüyorsun: {It’s}.']],
        tr: 'Hadi! Sahile yalnızca iki kilometre var!', neden: 'Uzaklık, saat ve hava için boş özne {it}.', ipucu: ['Türkçedeki “var” burada seni yanıltabilir.', '{How far is it?} sorusunun cevabı bu.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'there / must / ?', durum: 'Hesap geldi: iki çay, sekiz yüz lira. Garsona gülümsüyorsun.', cumle: '___ a mistake. We only had two teas.', cevap: ['There must be'],
        tani: { 'it must be': 'Bir hatanın varlığından söz ediyorsun: {There must be}.', 'there must': 'Sonunda {be} gerekir: {There must be}.', 'there must is': '{must} arkasında yalın {be}: {There must be}.', 'must be': 'Başa {There} gelir: {There must be}.', 'there is': 'Kesin söylüyorsun. Tahmin için {must}: {There must be}.' },
        tr: 'Bir hata olmalı. Biz yalnızca iki çay içtik.', neden: '“Bir hata olmalı”: tahmin {must} ile, varlık {there ... be} ile söylenir.', ipucu: ['{must} arkasında fiil hangi biçimde?', '“Bir hata var” + “olmalı”.'] },
      { id: 'n7', tur: 'sec', durum: 'Alt komşu elinde bozuk bir ampulle kapıda, gülüyor.', cumle: '___ easy to change a light bulb. Watch!',
        secenek: ['It’s', ['There’s', 'Bir işin kolay olduğunu söylüyorsun: {It’s easy to}.'], ['Is', 'Cümle öznesiz kalmaz: {It’s}.']],
        tr: 'Ampul değiştirmek kolay. İzle!', neden: '{It’s} + sıfat + {to} + fiil: “... mek kolay”. Bir işi niteler, varlık bildirmez.', ipucu: ['Arkasında sıfat ve {to} var.', '{It’s nice to meet you} nasıl başlıyor?'] },
      { id: 'n8', tur: 'diz', durum: 'Büyükannen eski bir fotoğrafı gösteriyor: göz alabildiğine portakal ağacı.', tr: 'Eskiden burada portakal ağaçları vardı.', parca: ['There', 'used to', 'be', 'orange trees', 'here.'], sahte: ['It', 'have'],
        neden: '“Eskiden vardı, artık yok”: {there} ile {used to be} birleşir.', ipucu: ['“Vardı” + “eskiden”: {used to} nereye gelir?', '{used to} arkasında hangi yalın fiil var?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'there / be', durum: 'Ece işten iki saat geç geldi, sırılsıklam.', diyalog: [['Sen', 'Why are you so late?'], ['Ece', '___ a tree across the road. We had to wait for the firemen.']], cevap: ['There was'],
        tani: { 'it was': 'Bir şeyin varlığı: {There was}.', 'there is': 'Olay bitti, eve geldi: {There was}.', 'there were': 'Tek bir ağaç: {There was}.', 'there has been': 'Bitmiş bir olayı anlatıyor: {There was}.' },
        tr: 'Yolun ortasında bir ağaç vardı. İtfaiyeyi beklemek zorunda kaldık.', neden: 'Geçmişte “vardı”, tekil isim: {There was}.', ipucu: ['“Vardı”: {there} + geçmiş {be}. Kaç ağaç?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi kapının önünde konuşuyor, içeriden gürültü geliyor.', diyalog: [['Ali', 'There’s a dog.'], ['Mina', 'It’s a dog.']],
        secenek: ['Ali köpeğin varlığını haber veriyor, Mina sesin ne olduğunu açıklıyor.', ['Mina köpeğin varlığını haber veriyor, Ali sesin ne olduğunu açıklıyor.', '{There’s}: “var”. Bunu söyleyen Ali.'], ['İkisi de köpeğin adını soruyor.', 'Soru yok. Biri “var” diyor, öteki “o bir köpek”.']],
        tr: 'Ali: Bir köpek var. Mina: O bir köpek.', neden: '{There’s} “var” der, {It’s} “o şey budur” der.', ipucu: ['Hangisi “O ses ne?” sorusuna cevap olur?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'there / will', durum: 'Düğün cumartesi. Nora öğle yemeğini atlasa mı diye düşünüyor.', diyalog: [['Nora', 'Will they serve a lot of food?'], ['Sen', 'Oh yes. ___ enough for the whole town.']], cevap: ['There’ll be', 'There will be', 'There’s going to be', 'There is going to be'],
        tani: { 'it will be': 'Bir şeyin olacağı: {There’ll be}.', 'there will': 'Sonunda {be} gerekir: {There’ll be}.', 'there is': 'Düğün cumartesi: {There’ll be}.', 'will be': 'Başa {There} gelir: {There’ll be}.' },
        tr: 'Hem de nasıl. Bütün kasabaya yetecek kadar olacak.', neden: '“Olacak” derken var olan bir şeyi değil, düğünde bulunacak yemeği söylüyorsun. {there is}, gelecekte {there’ll be} olur.', ipucu: ['“Var”ın gelecek hâli: {there} + ? + {be}.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora yaşadığın yere taşınmak istiyor. Orada neler var, neler yok, hava nasıl, ne kadar uzak, ne kolay, ne zor?', diyalog: [['Nora', 'What’s it like there? Tell me everything!'], ['Sen', '...']],
        olcut: ['En az üç {there’s / there are / there isn’t}.', 'Tanıttığın bir şeyi {it’s} ile anlattın.', 'Hava, uzaklık ya da {it’s easy / hard to}.'], ornek: 'There’s a big market on Tuesdays, and it’s very cheap. There are three cafes, but there isn’t a cinema. It’s hot in summer and quiet in winter. It’s only ten minutes to the sea. It’s easy to make friends here, but it’s hard to keep a secret. There used to be a train, too. Now there’s only my uncle’s taxi.' },
      { id: 'o5', tur: 'sec', durum: 'Yeni ev, ilk gece. Işıkları aradınız.', diyalog: [['Kerem', 'Is there a light in here?'], ['Sen', 'Yes, but ___.']],
        secenek: ['it doesn’t work', ['there doesn’t work', 'Lambanın sözü geçti, artık {it}: {it doesn’t work}.'], ['there isn’t work', 'Lambayı anlatıyorsun: {it doesn’t work}.']],
        tr: 'Evet ama çalışmıyor.', neden: 'Önce {Is there a light?} ile tanıtıldı. Sonraki cümlede yerine {it} geçer.', ipucu: ['Lambanın sözü az önce geçti. Yerine hangi zamir gelir?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: '? / be / nice / to', durum: 'On yıl sonra okul kapısında. İkiniz de saçlarınıza gülüyorsunuz.', diyalog: [['Deniz', 'I can’t believe it! You look the same!'], ['Sen', '___ see you again!']], cevap: ['It’s nice to', 'It’s so nice to', 'It is so nice to'],
        tani: { 'there is nice to': 'Bir şeyi niteliyorsun: {It’s nice to}.', 'is nice to': 'Cümle öznesiz kalmaz: {It’s nice to}.', 'it is nice': 'Fiilden önce {to} gerekir: {It’s nice to}.', 'nice to': 'Tanışırken kısaca olur. Burada tam hâli: {It’s nice to}.' },
        tr: 'Seni yeniden görmek ne güzel!', neden: '“Seni görmek güzel”: {It’s} + {nice} + {to} + fiil. Türkçenin sırasını ters çevirir.', ipucu: ['“... görmek güzel”: {It’s} + sıfat + ?'] },
      { id: 'o7', tur: 'diz', durum: 'Mina dolabın önünde, içeride tek bir limon.', tr: 'Dolapta hiçbir şey yok, markete gidelim.', parca: ['There’s', 'nothing', 'in the fridge,', 'so let’s', 'go shopping.'], sahte: ['It’s', 'anything'],
        neden: '“Hiçbir şey yok”: {There’s} + {nothing}. {nothing} olumsuzluğu tek başına taşır.', ipucu: ['“Yok” da {there} ile başlar. {nothing} zaten olumsuz.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir kapı buldun, üstünde “Açma” yazıyor. Açtın. İçeride neler var? Her şeyi önce sahneye çıkar, sonra anlat.',
        olcut: ['En az dört {there’s / there are / there was}.', 'Her birini {it / they} ile anlattın.', 'Bir {there must be} ya da {there used to be}.'], ornek: 'Behind the door there was a long room. It was full of clocks. There were hundreds of them, and they all showed a different time. There was a table in the middle, and there was a cup on it. It was still warm! “There must be somebody here,” I thought. Then I heard a cough. There was a tiny man inside the biggest clock. He was wearing a scarf. “Shut the door,” he said. “It’s cold, and it’s always too late in here.”' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yaşadığın evi kiraya veriyorsun. Dürüst ama komik bir ilan yaz: neler var, neler yok, nerede, neye uzak?', kariyer: 'İş yerini yeni başlayacak birine dürüstçe anlat: neler var, neler yok, nerede, sabahları nasıl, ne kolay, ne zor?',
        olcut: ['En az üç {there’s / there are / there isn’t}.', 'Bir {it’s} + uzaklık ya da saat.', 'Bir {it’s} + sıfat + {to}.'], ornek: 'There are two rooms and one very small bathroom. There isn’t a lift, but it’s good to have strong legs. There’s a balcony, and it’s big enough for one chair or two cats. It’s five minutes to the station, so there’s always the sound of trains. It’s easy to sleep if you love trains. There used to be a ghost, but it moved out. It was too noisy.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Restoranda bir müşteri ile garson. Her tabakta bir şey var: sinek, düğme, diş ... Garson hepsine bir bahane buluyor.',
        olcut: ['Müşteri: {There’s a ... in my ...}.', 'Garson {it} ile açıklıyor.', 'Bir {there must be} ya da {there wasn’t}.'], ornek: '“Waiter! There’s a fly in my soup!” “It’s not a fly, sir. It’s a very small bird.” “There’s a button in my salad!” “It’s from the chef’s jacket. There were six this morning.” “And there’s no chicken in this chicken pie!” “There must be a mistake, sir. There’s no dog in a dog biscuit, either.”' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda, filmlerde {There’s no place like ...}, uyarılarda {There is a delay}, sohbetlerde {It’s raining} geçer. Üç örnek bul ya da hatırla. “Var” mı diyor, “öyle” mi?',
        olcut: ['Gerçek örnekler yakaladım.', 'Türkçesini “var” ya da “öyle” diye ayırdım.', 'Kendi uyarımı yazdım.'], ornek: 'At the station I heard: There’s a delay on this line. It means “var”. My weather app says: It’s sunny. That’s only a situation. In a film a man says: There must be another way. My sign for the fridge: There’s one piece of cake. It’s mine.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: '___ a long time since we last met.', secenek: ['It’s been', ['There’s been', 'Geçen süreyi söylüyorsun: {It’s been a long time}.'], ['It has', '{been} eksik: {It’s been}.']], tr: 'Son görüştüğümüzden beri çok zaman oldu.', neden: 'Aradan geçen süreyi söylerken de boş özne {it}: {it’s been a long time}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'there / be', cumle: '___ two police cars outside. What’s happened?', cevap: ['There are'], tani: { 'there is': 'İki araba: {There are}.', 'it is': 'Bir şeyin varlığı: {There are}.', 'they are': '“Onlar” değil, “var”: {There are}.', 'there were': 'Şu an oradalar: {There are}.' }, tr: 'Dışarıda iki polis arabası var. Ne olmuş?', neden: 'Fiil arkadaki isme uyar: {two police cars} çoğul, {There are}.' },
      { id: 'h3', tur: 'sec', cumle: '___ any soup left?', secenek: ['Is there', ['Is it', '“Kaldı mı, var mı?”: {Is there}.'], ['There is', 'Soruda fiil öne geçer: {Is there}.']], tr: 'Çorba kaldı mı?', neden: '“Kaldı mı, var mı?” sorusunda fiil öne geçer: {Is there ...?}' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'there / might', cumle: 'Take a jumper. ___ a cold wind on the boat.', cevap: ['There might be'], tani: { 'it might be': 'Bir şeyin olasılığı: {There might be}.', 'there might': 'Sonunda {be} gerekir: {There might be}.', 'there might is': '{might} arkasında yalın {be}: {There might be}.', 'might be': 'Başa {There} gelir: {There might be}.' }, tr: 'Kazak al. Teknede soğuk bir rüzgâr olabilir.', neden: '“Bir rüzgâr olabilir”: olasılık {might}, varlık {there ... be}.' },
      { id: 'h5', tur: 'sec', cumle: 'There’s a new girl in our class. ___ from Brazil.', secenek: ['She’s', ['There’s', 'Kızı tanıttın, artık anlatıyorsun: {She’s}.'], ['It’s', 'Bir kişi: {She’s}.']], tr: 'Sınıfımızda yeni bir kız var. Brezilyalı.', neden: 'Önce {there’s} ile tanıttın. Kız artık belli, yerine {she} geçer.' },
      { id: 'h6', tur: 'diz', tr: 'Bu şehirde kaybolmak kolay.', parca: ['It’s', 'easy', 'to get lost', 'in this city.'], sahte: ['There’s', 'getting'], neden: '“Kaybolmak kolay”: {It’s} + sıfat + {to} + fiil. İş cümlenin sonunda söylenir.' }
    ],

    uret: [
      function () {
        var o = al(IKI);
        return { tur: 'sec', cumle: '___ ' + o[0], secenek: [o[1], [o[2], o[3] + ': {' + o[1] + '}.'], ['Is', 'İngilizce cümle öznesiz kalmaz: {' + o[1] + '}.']], tr: o[4], neden: o[3] + ': {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec(ZAMAN);
        return { tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: o[2], tani: o[3], cumle: o[0], cevap: o[1] === 'there will be' ? [o[1], 'there’s going to be'] : o[1] === 'There’s been' ? [o[1], 'There has been'] : [o[1]], tr: o[4], neden: '“Var”ın bu cümledeki hâli: {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec([['a tall man in the lift', 'He’s', 'wearing a pirate hat', 'Asansörde uzun bir adam var. Korsan şapkası takmış.'], ['a new cafe next door', 'It’s', 'always full', 'Yan tarafta yeni bir kafe var. Hep dolu.'], ['an old clock in the hall', 'It’s', 'ten minutes fast', 'Holde eski bir saat var. On dakika ileri.'], ['a woman outside', 'She’s', 'looking for you', 'Dışarıda bir kadın var. Seni arıyor.'], ['a park behind the school', 'It’s', 'really quiet', 'Okulun arkasında bir park var. Çok sessiz.']]);
        var y = o[1] === 'It’s' ? 'They’re' : 'It’s';
        return { tur: 'sec', cumle: 'There’s ' + o[0] + '. ___ ' + o[2] + '.', secenek: [o[1], ['There’s', 'Az önce tanıttın, şimdi anlatıyorsun: {' + o[1] + '}.'], [y, 'Tek bir ' + (o[1] === 'It’s' ? 'şey' : 'kişi') + ': {' + o[1] + '}.']], tr: o[3], neden: 'Önce {there’s} ile tanıt, sonra zamirle anlat.' };
      }
    ]
  });
})();
