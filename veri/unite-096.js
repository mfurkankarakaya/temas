/* Ünite 96: ilgi cümleleri 5 (two sons, both of whom ...; six cups, none of which ...; He forgot my name, which was funny) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, miktar, whom/which, devam, TR] */
  var OF = {
    gunluk: [['She has three brothers, ', 'all', 'whom', ' are taller than her.', 'Üç erkek kardeşi var, hepsi ondan uzun.'], ['We bought ten eggs, ', 'two', 'which', ' were broken.', 'On yumurta aldık, ikisi kırıktı.'], ['He told us a lot of stories, ', 'most', 'which', ' weren’t true.', 'Bize bir sürü hikâye anlattı, çoğu doğru değildi.'], ['I invited twelve people, ', 'half', 'whom', ' didn’t come.', 'On iki kişi çağırdım, yarısı gelmedi.'], ['They have two dogs, ', 'both', 'which', ' are afraid of cats.', 'İki köpekleri var, ikisi de kedilerden korkar.']],
    kariyer: [['We have forty workers, ', 'most', 'whom', ' live near the port.', 'Kırk çalışanımız var, çoğu limana yakın oturuyor.'], ['She sent me six files, ', 'none', 'which', ' would open.', 'Bana altı dosya gönderdi, hiçbiri açılmadı.'], ['I spoke to two lawyers, ', 'neither', 'whom', ' could help.', 'İki avukatla konuştum, ikisi de yardım edemedi.'], ['He asked five questions, ', 'some', 'which', ' were very strange.', 'Beş soru sordu, bazıları çok tuhaftı.'], ['The company has two shops, ', 'one', 'which', ' is in Bursa.', 'Şirketin iki dükkânı var, biri Bursa’da.']]
  };
  /* [ilk cümle, which’ten sonrası, TR] bütün cümleye bağlanan which */
  var BUTUN = [['He never says sorry, ', ' makes me angry.', 'Hiç özür dilemez, bu da beni kızdırır.'], ['It rained all week, ', ' was bad for the tomatoes.', 'Bütün hafta yağmur yağdı, bu da domatesler için kötüydü.'], ['She got the job, ', ' surprised everybody.', 'İşi aldı, bu herkesi şaşırttı.'], ['The lift’s broken, ', ' means we have to walk up nine floors.', 'Asansör bozuk, yani dokuz kat yürümemiz gerekiyor.'], ['Sam forgot his own birthday, ', ' was quite funny.', 'Sam kendi doğum gününü unuttu, bu da epey komikti.'], ['Nobody was hurt, ', ' was the important thing.', 'Kimse yaralanmadı, önemli olan da buydu.']];
  /* [cümle başı, cevap, devam, miktar, köprü, TR] yaz */
  var YAZ = [['I’ve got four umbrellas, ', 'none of which', ' work.', 'none', 'which', 'Dört şemsiyem var, hiçbiri çalışmıyor.'], ['There were nine children, ', 'all of whom', ' wanted the blue balloon.', 'all', 'whom', 'Dokuz çocuk vardı, hepsi mavi balonu istiyordu.'], ['We tried three keys, ', 'none of which', ' opened the door.', 'none', 'which', 'Üç anahtar denedik, hiçbiri kapıyı açmadı.'], ['She has two sisters, ', 'both of whom', ' are pilots.', 'both', 'whom', 'İki ablası var, ikisi de pilot.'], ['He wrote six songs, ', 'most of which', ' are about soup.', 'most', 'which', 'Altı şarkı yazdı, çoğu çorba hakkında.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 96,
    slogan: 'İkisi de pilot, ki bu şaşırtıcı',
    kesif: {
      tur: 'tablo',
      giris: 'İki kısa cümle var, aralarında bir nokta. Noktayı sil, tek nefeste söyle. {them} neye dönüşüyor? {This} neye?',
      gruplar: [['Hikâye', ['kardeşler', 'yumurtalar', 'yağmur', 'özür']], ['Nasıl?', ['iki cümle', 'tek nefes']]],
      kur: function (s) {
        return [
          [{ parca: ['She has two sisters. Both of ', ['them', 'p-s'], ' are pilots.'], tr: 'İki ablası var. İkisi de pilot.' }, { parca: ['She has two sisters, both of ', ['whom', 'p-s'], ' are pilots.'], tr: 'İki ablası var, ikisi de pilot. (Kişi: whom)' }],
          [{ parca: ['I bought ten eggs. Two of ', ['them', 'p-ing'], ' were broken.'], tr: 'On yumurta aldım. İkisi kırıktı.' }, { parca: ['I bought ten eggs, two of ', ['which', 'p-ing'], ' were broken.'], tr: 'On yumurta aldım, ikisi kırıktı. (Eşya: which)' }],
          [{ parca: ['It rained all day. ', ['This', 'p-be'], ' was annoying.'], tr: 'Bütün gün yağmur yağdı. Bu sinir bozucuydu.' }, { parca: ['It rained all day, ', ['which', 'p-be'], ' was annoying.'], tr: 'Bütün gün yağmur yağdı, ki bu sinir bozucuydu.' }],
          [{ parca: ['He never says sorry. ', ['This', 'p-be'], ' makes me angry.'], tr: 'Hiç özür dilemez. Bu beni kızdırıyor.' }, { parca: ['He never says sorry, ', ['which', 'p-be'], ' makes me angry.'], tr: 'Hiç özür dilemez, bu da beni kızdırıyor.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Nokta virgüle dönünce {them} → {whom} (kişi) ya da {which} (eşya): {both of whom, two of which}. Bütün cümleyi gösteren {This} de {which} olur.'
    },
    ogren: {
      sezdir: 'Bir arkadaşın anlatıyor: “Sekiz kişi çağırdım, **hiçbiri** gelmedi, **ki bu** ayrı bir hikâye.” İki küçük ek, iki ayrı iş: “hiçbiri” çağrılanlara bakıyor, “ki bu” bütün olaya. İngilizce ikisini de tek nefeste söyler: {eight people, none of whom came, which is another story}.',
      mantik: [
        'Miktar + {of} + {whom} (kişi) ya da {which} (eşya): {all of whom, most of which, two of which}. {of} arkasında {who, them, that} gelmez. {whom} başka yerde ağır durur ama burada tek seçenek odur. Virgül şart, çünkü bu bir ek bilgi.',
        '{which} bütün bir cümleyi de gösterir: {He was late again, which didn’t surprise me.} Türkçedeki “ki bu” ya da “bu da”. Burada {what} gelmez. Resmî yazıda edat öne geçebilir ({the people to whom I spoke}); konuşurken {the people I spoke to} yeter.'
      ],
      kurulum: [
        ['Kişilerin hepsi', '..., all of whom are kind.', 'virgül + miktar + of whom'],
        ['Eşyaların bir kısmı', '..., some of which were wet.', 'virgül + miktar + of which'],
        ['Ki bu', '..., which was funny.', 'cümle + virgül + which'],
        ['Ki bu demek oluyor', '..., which means we’re late.', 'which means (that) ...'],
        ['Resmî yazı', 'the bank to which I wrote', 'edat + which / whom']
      ],
      kullanim: [
        { ad: 'of whom', ac: 'Kişilerin hepsi, çoğu, hiçbiri.', gunluk: [['He has five aunts, all of whom sing.', 'Beş teyzesi var, hepsi şarkı söyler.']], kariyer: [['We met ten people, two of whom got the job.', 'On kişiyle görüştük, ikisi işi aldı.']] },
        { ad: 'of which', ac: 'İnsan değil de eşya, hayvan ya da fikirden bir kısmını ayırıyorsan {of which}; insanda {of whom}.', gunluk: [['I’ve got six cups, none of which match.', 'Altı fincanım var, hiçbiri takım değil.']], kariyer: [['They made three offers, one of which was good.', 'Üç teklif yaptılar, biri iyiydi.']] },
        { ad: 'which: ki bu', ac: 'Olayın bütününe bir yorum.', gunluk: [['She remembered my name, which was nice.', 'Adımı hatırladı, ki bu hoştu.'], ['The shop was shut, which was annoying.', 'Dükkân kapalıydı, bu da sinir bozucuydu.']], kariyer: [['He resigned, which surprised nobody.', 'İstifa etti, bu da kimseyi şaşırtmadı.']] },
        { ad: 'which means', ac: '{which} burada tek bir ismi değil, söylediğin cümlenin tamamını işaret eder: “bu da demek ki”.', gunluk: [['The bus has gone, which means we’re walking.', 'Otobüs gitti, yani yürüyoruz.']], kariyer: [['The client’s ill, which means no meeting.', 'Müşteri hasta, yani toplantı yok.']] },
        { ad: 'Resmî yazı', ac: 'Dilekçede, sözleşmede. Sohbette değil.', gunluk: [['The letter to which you refer is lost.', 'Sözünü ettiğiniz mektup kayıp.']], kariyer: [['The room in which we met was cold.', 'Buluştuğumuz oda soğuktu.']] }
      ],
      yazim: [
        ['whom', '“huum” diye okunur. of ile hızlı söylenir: “ıv huum”.'],
        ['Virgül', 'which öncesinde virgül düşerse yalnızca bir önceki ismi anlatır gibi olur.']
      ],
      tuzaklar: [
        { yanlis: 'two sons, both of them are doctors', dogru: 'two sons, both of whom are doctors', neden: 'Türkçede virgül iki cümleyi rahatça bağlar. İngilizcede köprü gerekir: {them} → {whom}.' },
        { yanlis: 'two sons, both of who are doctors', dogru: 'two sons, both of whom are doctors', neden: '{who} özne biçimi. {of} arkasında {whom} gelir, {them} gibi {m} ile biter.' },
        { yanlis: 'He was late, what made me angry.', dogru: 'He was late, which made me angry.', neden: '“Bu da” ya da “ki bu” derken {what} çağırıyor. Bütün cümleyi gösteren köprü {which}.' },
        { yanlis: 'He was late, it made me angry.', dogru: 'He was late, which made me angry.', neden: 'Virgülle devam edeceksen köprü gerekir. Nokta koyarsan {It made me angry} olur.' },
        { yanlis: 'six cups, none of that match', dogru: 'six cups, none of which match', neden: '{that} edattan sonra ve virgüllü ek bilgide gelmez.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'He forgot my name, which was funny.', durum: 'Nora ilk buluşmayı anlatıyor, gülerek. Komik olan ne?', secenekTr: true,
        secenek: ['Adını unutması.', ['Nora’nın adı.', '{which} burada yalnızca {name} kelimesini değil, bütün olayı gösteriyor.'], ['Adamın kendi adı.', 'Unutulan {my name}: Nora’nın adı. Komik olan da unutması.']],
        tr: 'Adımı unuttu, ki bu komikti.', neden: 'Virgülden sonraki {which} bütün cümleyi gösterir: “ki bu”.', ipucu: ['{which} yerine “bu olay” koy.', 'Adının kendisi komik mi, unutması mı?'] },
      { id: 'n2', tur: 'sec', durum: 'Karton yere düştü, ama hepsi gitmedi.', cumle: 'I bought twelve eggs, three of ___ are still alive.',
        secenek: ['which', ['them', 'Virgülle bağlarken köprü gerekir: {three of which}.'], ['whom', '{whom} kişiler için. Yumurta: {three of which}.']],
        tr: 'On iki yumurta aldım, üçü hâlâ sağ.', neden: 'Eşya: miktar + {of which}. {them} iki cümleyi bağlayamaz.', ipucu: ['Yumurtalar kişi mi, eşya mı?', 'Arada nokta yok, virgül var: köprü gerekiyor.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'whom', fiil: 'both / of / ?', durum: 'Komşunu tanıtıyorsun. İki kızı var, ikisi de doktor. O ise iğneden korkuyor.', cumle: 'She has two daughters, ___ are doctors.', cevap: ['both of whom'],
        tani: { 'both of them': 'Virgülle bağlarken {them} → {whom}: {both of whom}.', 'both of who': '{of} arkasında {whom} gelir: {both of whom}.', 'both of which': 'Kişiler için {whom}: {both of whom}.', 'all of whom': 'İki kişi: {both of whom}.', 'both whom': 'Araya {of} girer: {both of whom}.' },
        tr: 'İki kızı var, ikisi de doktor.', neden: 'Kişi: miktar + {of whom}. {whom} burada tek seçenek.', ipucu: ['{Both of them are doctors} cümlesini virgülle bağla.', '{them} gibi {m} ile biten köprü.'] },
      { id: 'n4', tur: 'diz', durum: 'Sinemadan çıktınız, son vapurun ışıkları uzaklaşıyor.', tr: 'Son vapuru kaçırdık, bu da yürüyeceğiz demek.', parca: ['We’ve missed', 'the last ferry,', 'which', 'means', 'we’re walking.'], sahte: ['what', 'mean'],
        neden: '{which means}: bütün olayın sonucunu söyler, fiili tekil.', ipucu: ['“Bu da demek oluyor ki”: köprü hangisi?', '{which} bir olay: fiil tekil.'] },
      { id: 'n5', tur: 'sec', durum: 'Ali yine bir saat geç geldi. Kapıda çiçekle duruyor, sen kollarını kavuşturdun.', cumle: 'You’re late again, ___ doesn’t surprise me.',
        secenek: ['which', ['what', 'Bütün cümleyi gösteren köprü {which}. {what} “şey” demek.'], ['it', 'Virgülle devam ederken köprü gerekir: {which}.']],
        tr: 'Yine geç kaldın, ki bu beni şaşırtmıyor.', neden: '“Ki bu”: olayın tamamına yorum yapan {which}.', ipucu: ['Şaşırtmayan şey ne? Geç kalmasının kendisi.', '“Ki bu” için hangi köprü?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'which', fiil: 'none / of / ?', durum: 'Mutfak dolabından altı fincan çıktı. Altı ayrı renk, altı ayrı boy.', cumle: 'I’ve got six cups, ___ match.', cevap: ['none of which'],
        tani: { 'none of them': 'Virgülle bağlarken köprü gerekir: {none of which}.', 'none of whom': 'Fincanlar kişi değil: {none of which}.', 'none of that': 'Edattan sonra {that} gelmez: {none of which}.', 'none which': 'Araya {of} girer: {none of which}.', 'no of which': '{of} önünde {none}: {none of which}.' },
        tr: 'Altı fincanım var, hiçbiri takım değil.', neden: 'Fincanların hiçbiri öbürüne uymuyor. İnsan değil eşya sayıyorsun, bu yüzden {them} yerini {which} alır.', ipucu: ['{None of them match} cümlesini virgülle bağla.', 'Fincan eşya: {whom} mu, {which} mi?'] },
      { id: 'n7', tur: 'sec', durum: 'Kapının önünde on çift ayakkabı, salonda tek boş sandalye yok.', cumle: 'I invited ten friends, ___ came.',
        secenek: ['all of whom', ['all of who', '{of} arkasında {whom} gelir: {all of whom}.'], ['all of them', 'Virgülle bağlarken köprü gerekir: {all of whom}.']],
        tr: 'On arkadaş çağırdım, hepsi geldi.', neden: 'Kişi + miktar + {of}: köprü hep {whom}.', ipucu: ['Arkadaşlar kişi. {of} arkasında hangi biçim?', 'İki cümleyi tek nefeste bağlıyorsun.'] },
      { id: 'n8', tur: 'diz', durum: 'Mina uçaktan indi. Yanındaki yolcu adını öğrenip iki yıl sonra yazmış.', tr: 'Doğum günümü hatırladı, ki bu çok hoştu.', parca: ['He remembered', 'my birthday,', 'which was', 'really nice.'], sahte: ['what was', 'who was'],
        neden: 'Hoş olan doğum günü değil, hatırlaması: {which} bütün olayı gösterir.', ipucu: ['Hoş olan ne: gün mü, hatırlaması mı?', '“Ki bu” köprüsünü ara.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'which', fiil: '? / be / great', durum: 'Garson hesabı getirmedi, onun yerine iki tatlı koydu: “On the house!”', diyalog: [['Ece', 'So how was the restaurant?'], ['Sen', 'They gave us free baklava, ___. We’re going back tomorrow.']], cevap: ['which was great', 'which is great'],
        tani: { 'what was great': 'Bütün olayı gösteren köprü {which}: {which was great}.', 'it was great': 'Virgülle devam ederken köprü gerekir: {which was great}.', 'that was great': 'Virgülden sonra {that} köprü olmaz: {which was great}.', 'who was great': 'Bir kişi değil, olay: {which was great}.' },
        tr: 'Bize bedava baklava verdiler, ki bu harikaydı. Yarın yine gidiyoruz.', neden: '{which} = “bu olay”. Yorumunu cümleye tek nefeste ekler.', ipucu: ['“Ki bu harikaydı”: ki bu = ?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu aynı araba satışını anlatıyor. Yazılı mesajlarda virgüle bak.', diyalog: [['Ali', 'He sold the car that was red.'], ['Nora', 'He sold the car, which was red.']],
        secenek: ['Ali birkaç arabadan hangisi olduğunu, Nora arabanın rengini ekliyor.', ['Nora birkaç arabadan hangisi olduğunu, Ali arabanın rengini ekliyor.', 'Virgülsüz {that was red} seçim yapar: kırmızı olan araba. Bu Ali.'], ['İkisine göre de adamın tek arabası vardı.', 'Ali seçim yapıyor: birkaç arabadan kırmızı olanı.']],
        tr: 'Ali: Kırmızı olan arabayı sattı. Nora: Arabayı sattı, araba da kırmızıydı.', neden: 'Virgülsüz tarif “hangisi?” der, virgüllü {which} bir ek bilgi fısıldar.', ipucu: ['Birkaç arabadan birini hangi cümle seçiyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'most', fiil: 'most / of / ?', durum: 'Kerem yirmi yıllık kitaplarını satıyor. Sam rafı inceliyor.', diyalog: [['Sam', 'Have you read all of these?'], ['Kerem', 'I’ve got three hundred books, ___ I’ve never opened.']], cevap: ['most of which'],
        tani: { 'most of them': 'Virgülle bağlarken köprü gerekir: {most of which}.', 'most of whom': 'Kitaplar kişi değil: {most of which}.', 'most which': 'Araya {of} girer: {most of which}.', 'the most of which': '{most} yalın başlar: {most of which}.' },
        tr: 'Üç yüz kitabım var, çoğunu hiç açmadım.', neden: 'Köprü nesne de olabilir: {I’ve never opened most of them} → {most of which I’ve never opened}.', ipucu: ['Kitap eşya. {them} hangi köprüye döner?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora senin tatil macerasını dinliyor. Oteli, eşyaları, insanları anlat ve her olaya bir “ki bu” yorumu ekle.', diyalog: [['Nora', 'Was it that bad?'], ['Sen', '...']],
        olcut: ['Bir {... of which}.', 'Bir {... of whom}.', 'En az iki kez bütün cümleye {which}.'], ornek: 'The hotel had ten rooms, two of which had doors. We got one without, which was interesting. The other guests, most of whom were dentists, sang every night. It rained for six days, which means I’ve read four books. On the last day the sun came out, which was very rude. I’d go again!' },
      { id: 'o5', tur: 'sec', durum: 'Düğün masası. Büyükannenin tabağı dolu, yüzü ekşi.', diyalog: [['Büyükanne', 'They have five sons.'], ['Sen', 'I know. Five sons, none of ___ can cook an egg.']],
        secenek: ['whom', ['who', '{of} arkasında {whom} gelir: {none of whom}.'], ['which', 'Kişiler için {whom}: {none of whom}.']],
        tr: 'Biliyorum. Beş oğul, hiçbiri yumurta pişiremez.', neden: 'Söz oğullar, yani insanlar. {of} arkasında {who} değil {whom} gelir.', ipucu: ['Oğullar kişi, önünde {of} var.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'mean', fiil: '? / mean', durum: 'Kapıcı elinde anahtar destesiyle geldi, bir tanesi kırılmış.', diyalog: [['Kapıcı', 'The key’s broken in the lock.'], ['Mina', 'So the door won’t open, ___ I can’t go to work. What a pity!']], cevap: ['which means', 'which means that'],
        tani: { 'what means': 'Bütün olayı gösteren köprü {which}: {which means}.', 'that means': 'Virgülden sonra köprü {which}: {which means}.', 'which mean': 'Bir olay, tekil: {which means}.', 'it means': 'Virgülle devam ederken köprü gerekir: {which means}.' },
        tr: 'Yani kapı açılmayacak, bu da işe gidemeyeceğim demek. Ne yazık!', neden: '{which means}: “bu da demek oluyor ki”.', ipucu: ['“Bu da demek ki”: köprü + tekil fiil.'] },
      { id: 'o7', tur: 'diz', durum: 'Deniz iş görüşmesinden çıktı, kravatı cebinde.', tr: 'Bana on soru sordular, ikisi köpeğim hakkındaydı.', parca: ['They asked me', 'ten questions,', 'two of which', 'were about', 'my dog.'], sahte: ['two of them', 'was about'],
        neden: 'Virgül varsa {them} değil {which}. İki soru, çoğul fiil: {were}.', ipucu: ['Tek cümle kuruyorsun: {them} bağlayabilir mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir müzede tur rehberisin. Her salonda bir koleksiyon var. Parçaların çoğu, bazıları, hiçbiri hakkında bir şey söyle ve her salona bir yorum ekle.',
        olcut: ['En az iki {... of which} ve bir {... of whom}.', 'En az iki kez bütün cümleye {which}.', 'Virgüller yerinde.'], ornek: 'Welcome to the Museum of Bad Ideas. In this room you’ll see forty inventions, none of which work. The inventor had six assistants, two of whom are still missing. That’s his flying bed, which never flew. It did fall, which was very exciting for the neighbours. Over there are nine square wheels, one of which was sold to a king. He never complained, which means he never used it. Please don’t touch the soup clock. It’s still hot, which nobody can explain.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Son bir haftanı anlat: kaç kişiyle görüştün, neler aldın, neler ters gitti? Her olaya “ki bu ...” diye bir yorum ekle.', kariyer: 'Son iş haftanı anlat: kaç toplantı, kaç müşteri, neler ters gitti? Her olaya “ki bu ...” diye bir yorum ekle.',
        olcut: ['Bir {... of whom / of which}.', 'En az iki {..., which was / means ...}.', '{what} ile {which} karışmadı.'], ornek: 'I had nine meetings this week, seven of which were about other meetings. I met five new clients, all of whom were called Ahmet, which made my notes very confusing. My laptop died on Wednesday, which means the report is on paper. My boss liked it, which surprised me. We’re going out for dinner tonight, which is the best part of the week.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Zincir hikâye: her cümle bir öncekine “ki bu ...” diye bağlanıyor ve işler her adımda daha da karışıyor. Bir düğmeyle başla.',
        olcut: ['En az üç {which} bütün cümleyi gösteriyor.', 'Olaylar sırayla büyüyor.', 'Sonu başlangıca bağlanıyor.'], ornek: 'My button fell off, which made my trousers unhappy. I ran home to change, which is why the dog escaped. He found a wedding, which had a very low table. He ate the cake, which was four floors high. The bride laughed so much that she lost her ring, which the dog also ate. They invited me to stay, which was kind. The vet found the ring on Monday, and next to it was my button.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Haberlerde {..., two of whom ...}, dizilerde {which is great!}, yorumlarda {which means ...} geçer. Üç örnek bul ya da hatırla. Köprü neyi gösteriyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Köprünün bir ismi mi, bütün cümleyi mi gösterdiğini söyledim.', 'Kendi yorumumu yazdım.'], ornek: 'In the news I read: Six people were on the boat, two of whom were children. “Whom” means the people. In a hotel review somebody wrote: The room had no window, which was strange. “Which” means the whole situation. My review of my own kitchen: The fridge is full, but there’s no food, which is a talent.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'She passed the exam, ___ made her mother cry.', secenek: ['which', ['what', 'Bütün cümleyi gösteren köprü {which}.'], ['who', 'Ağlatan bir kişi değil, olayın kendisi: {which}.']], tr: 'Sınavı geçti, bu da annesini ağlattı.', neden: '“Bu da”: olayın tamamı için {which}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'one', fiil: 'one / of / ?', cumle: 'We have two cars, ___ is always at the garage.', cevap: ['one of which'], tani: { 'one of them': 'Virgülle bağlarken köprü gerekir: {one of which}.', 'one of whom': 'Araba kişi değil: {one of which}.', 'one which': 'Araya {of} girer: {one of which}.' }, tr: 'İki arabamız var, biri hep tamircide.', neden: 'Eşya: sayı + {of which}.' },
      { id: 'h3', tur: 'sec', cumle: 'The band has four members, ___ are cousins.', secenek: ['three of whom', ['three of them', 'Virgülle bağlarken köprü gerekir: {three of whom}.'], ['three of who', '{of} arkasında {whom}: {three of whom}.']], tr: 'Grubun dört üyesi var, üçü kuzen.', neden: 'Kişi: sayı + {of whom}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: '? / be / strange', cumle: 'All the lights were on, ___, because nobody lives there.', cevap: ['which was strange', 'which is strange'], tani: { 'what was strange': 'Bütün olayı gösteren köprü {which}: {which was strange}.', 'it was strange': 'Araya giren parça köprü ister: {which was strange}.', 'that was strange': 'Virgülden sonra köprü {which}: {which was strange}.' }, tr: 'Bütün ışıklar yanıyordu, ki bu tuhaftı, çünkü orada kimse yaşamıyor.', neden: '{which}: ışıkların yanması. Olayın bütününe yorum.' },
      { id: 'h5', tur: 'sec', cumle: 'He gave me some old maps, some of ___ were upside down.', secenek: ['which', ['that', 'Edattan sonra {that} gelmez: {some of which}.'], ['them', 'Virgülle bağlarken köprü gerekir: {some of which}.']], tr: 'Bana eski haritalar verdi, bazıları baş aşağıydı.', neden: 'Eşya: {some of them} → {some of which}.' },
      { id: 'h6', tur: 'diz', tr: 'Köpek ödevimi yedi, öğretmenim buna inanmadı.', parca: ['The dog ate', 'my homework,', 'which', 'my teacher', 'didn’t believe.'], sahte: ['what', 'it'], neden: '{which} burada nesne: öğretmenin inanmadığı şey, bütün olay.' }
    ],

    uret: [
      function () {
        var o = al(OF), y = o[2] === 'whom' ? 'which' : 'whom';
        return { tur: 'sec', cumle: o[0] + o[1] + ' of ___' + o[3], secenek: [o[2], ['them', 'Virgülle bağlarken köprü gerekir: {' + o[1] + ' of ' + o[2] + '}.'], [y, (o[2] === 'whom' ? 'Kişiler için {whom}' : 'Eşya ve hayvan için {which}') + ': {' + o[1] + ' of ' + o[2] + '}.']], tr: o[4], neden: '{them} → ' + (o[2] === 'whom' ? '{whom} (kişi).' : '{which} (eşya, hayvan).') };
      },
      function () {
        var o = R.sec(BUTUN);
        return { tur: 'sec', cumle: o[0] + '___' + o[1], secenek: ['which', ['what', 'Bütün cümleyi gösteren köprü {which}. {what} “şey” demek.'], ['it', 'Virgülle devam ederken köprü gerekir: {which}.']], tr: o[2], neden: '“Ki bu, bu da”: olayın tamamı için {which}.' };
      },
      function () {
        var o = R.sec(YAZ), t = {};
        t[o[3] + ' of them'] = 'Virgülle bağlarken köprü gerekir: {' + o[1] + '}.';
        t[o[3] + ' of who'] = '{of} arkasında kişi için {whom}, eşya için {which}: {' + o[1] + '}.';
        t[o[3] + ' of ' + (o[4] === 'whom' ? 'which' : 'whom')] = (o[4] === 'whom' ? 'Kişiler için {whom}' : 'Eşya için {which}') + ': {' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[4], fiil: o[3] + ' / of / ?', tani: t, cumle: o[0] + '___' + o[2], cevap: [o[1]], tr: o[5], neden: '{' + o[3] + ' of them} → {' + o[1] + '}.' };
      }
    ]
  });
})();
