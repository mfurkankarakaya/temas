/* Ünite 106: Karşılaştırma 2 (much better, a bit cheaper, any earlier, no worse; better and better; the sooner the better) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] farkın büyüklüğü */
  var FARK = {
    gunluk: [['The new sofa’s ', 'much bigger', 'very bigger', '{very} yalın sıfatla gelir. {bigger} yanında {much}: {much bigger}.', 'much big', '{much} burada karşılaştırma ister: {much bigger}.', ' than the old one.', 'Yeni kanepe eskisinden çok daha büyük.'], ['I feel ', 'a bit better', 'a bit good', '“Daha iyi” için {good} kılık değiştirir: {a bit better}.', 'very better', '{very} karşılaştırmayla durmaz. “Biraz daha iyi”: {a bit better}.', ' today, thanks.', 'Bugün biraz daha iyiyim, sağ ol.'], ['The train’s ', 'a lot cheaper', 'a lot cheap', '{a lot} burada karşılaştırma ister: {a lot cheaper}.', 'very cheaper', '{very} karşılaştırmayla durmaz: {a lot cheaper}.', ' than the plane.', 'Tren uçaktan çok daha ucuz.'], ['Can you walk ', 'a bit faster', 'a bit fast', 'Şimdikinden hızlı istiyorsun: {a bit faster}.', 'a bit more fast', 'Tek hece {-er} alır: {a bit faster}.', '? The film starts in five minutes.', 'Biraz daha hızlı yürüyebilir misin? Film beş dakikaya başlıyor.']],
    kariyer: [['This month was ', 'much busier', 'very busier', '{very} yalın sıfatla gelir. {busier} yanında {much}: {much busier}.', 'much busy', '{much} burada karşılaştırma ister: {much busier}.', ' than last month.', 'Bu ay geçen aydan çok daha yoğundu.'], ['The second plan’s ', 'far more expensive', 'far expensive', '{far} burada karşılaştırma ister: {far more expensive}.', 'very more expensive', '{very} karşılaştırmayla durmaz: {far more expensive}.', ' than the first.', 'İkinci plan birincisinden çok daha pahalı.'], ['Could you speak ', 'a bit more slowly', 'a bit slowly', 'Şimdikinden yavaş istiyorsun: {a bit more slowly}.', 'very more slowly', '{very} karşılaştırmayla durmaz: {a bit more slowly}.', ', please?', 'Biraz daha yavaş konuşabilir misiniz lütfen?'], ['The new office is ', 'a lot quieter', 'a lot quiet', '{a lot} burada karşılaştırma ister: {a lot quieter}.', 'very quieter', '{very} karşılaştırmayla durmaz: {a lot quieter}.', ' than the old one.', 'Yeni ofis eskisinden çok daha sessiz.']]
  };
  /* [cümle başı, cevap, sıfat, sapma, sapma nedeni, devam, TR] gittikçe */
  var GIT = [['The queue’s getting ', 'longer and longer', 'long', 'more and more long', 'Tek hece {-er} alır, o iki kere söylenir: {longer and longer}.', '.', 'Kuyruk gittikçe uzuyor.'], ['It’s getting ', 'colder and colder', 'cold', 'more and more cold', 'Tek hece {-er} alır, o iki kere söylenir: {colder and colder}.', '. Shut the window!', 'Hava gittikçe soğuyor. Pencereyi kapat!'], ['Flats here are getting ', 'more and more expensive', 'expensive', 'more expensive and more expensive', 'Uzun sıfat bir kere yazılır, {more} iki kere: {more and more expensive}.', '.', 'Burada daireler gittikçe pahalanıyor.'], ['Your English is getting ', 'better and better', 'good', 'more and more good', '{good} kılık değiştirir: {better and better}.', '.', 'İngilizcen gittikçe iyileşiyor.'], ['This story’s getting ', 'more and more interesting', 'interesting', 'more interesting and more interesting', 'Uzun sıfat bir kere yazılır, {more} iki kere: {more and more interesting}.', '.', 'Bu hikâye gittikçe ilginçleşiyor.'], ['The balloon got ', 'bigger and bigger', 'big', 'more and more big', 'Tek hece {-er} alır, o iki kere söylenir: {bigger and bigger}.', ' until it filled the kitchen.', 'Balon gittikçe büyüdü, sonunda mutfağı doldurdu.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] ne kadar ... o kadar */
  var THE = [['The sooner we leave, ', 'the sooner', 'sooner', 'İki yarının da başında {the} durur: {the sooner}.', 'the soon', 'İki yarı da karşılaştırma ister: {the sooner}.', ' we’ll arrive.', 'Ne kadar erken çıkarsak o kadar erken varırız.'], ['The more you practise, ', 'the easier', 'the easy', 'İki yarı da karşılaştırma ister: {the easier}.', 'easier', 'İki yarının da başında {the} durur: {the easier}.', ' it gets.', 'Ne kadar çok alıştırma yaparsan o kadar kolaylaşır.'], ['The older the cheese, ', 'the stronger', 'the strong', 'İki yarı da karşılaştırma ister: {the stronger}.', 'stronger', 'İki yarının da başında {the} durur: {the stronger}.', ' the smell.', 'Peynir ne kadar eskiyse kokusu o kadar keskindir.'], ['The less he said, ', 'the more', 'more', 'İki yarının da başında {the} durur: {the more}.', 'the much', 'İki yarı da karşılaştırma ister: {the more}.', ' she worried.', 'Adam ne kadar az konuştuysa kadın o kadar çok kaygılandı.'], ['“How do you like your tea?” “The hotter, ', 'the better', 'better', 'İki yarının da başında {the} durur: {the better}.', 'the good', 'İki yarı da karşılaştırma ister: {the better}.', '.”', '“Çayını nasıl seversin?” “Ne kadar sıcak o kadar iyi.”']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 106,
    slogan: 'Ne kadar erken, o kadar iyi',
    kesif: {
      tur: 'tablo',
      giris: 'İki şey arasındaki farkı büyüt, küçült, sonra harekete geçir. Sıfata değil, **önündeki küçük kelimeye** bak.',
      gruplar: [['Ne?', ['soğuk', 'pahalı', 'iyi']], ['Fark', ['biraz', 'çok', 'hiç', 'gittikçe']]],
      kur: function (s) {
        return [
          [{ parca: ['It’s ', ['a bit', 'p-s'], ' colder today.'], tr: 'Bugün biraz daha soğuk.' }, { parca: ['It’s ', ['much', 'p-s'], ' colder today.'], tr: 'Bugün çok daha soğuk.' }, { parca: ['It’s ', ['no', 'p-s'], ' colder than yesterday.'], tr: 'Dünden hiç de soğuk değil.' }, { parca: ['It’s getting ', ['colder and colder', 'p-ing'], '.'], tr: 'Hava gittikçe soğuyor.' }],
          [{ parca: ['Milk’s ', ['a bit', 'p-s'], ' more expensive now.'], tr: 'Süt artık biraz daha pahalı.' }, { parca: ['Milk’s ', ['a lot', 'p-s'], ' more expensive now.'], tr: 'Süt artık çok daha pahalı.' }, { parca: ['The big one’s ', ['no', 'p-s'], ' more expensive.'], tr: 'Büyüğü hiç de pahalı değil, aynı fiyat.' }, { parca: ['It’s getting ', ['more and more', 'p-ing'], ' expensive.'], tr: 'Gittikçe pahalanıyor. (Sıfat bir kere, more iki kere)' }],
          [{ parca: ['I feel ', ['a little', 'p-s'], ' better.'], tr: 'Biraz daha iyiyim.' }, { parca: ['I feel ', ['far', 'p-s'], ' better.'], tr: 'Çok daha iyiyim.' }, { parca: ['Do you feel ', ['any', 'p-s'], ' better?'], tr: 'Biraz olsun daha iyi misin? (Soruda any)' }, { parca: ['I feel ', ['better and better', 'p-ing'], '.'], tr: 'Gittikçe daha iyiyim.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Karşılaştırmanın önüne **fark** gelir: {a bit / a little} (biraz), {much / a lot / far} (çok), {no / any} (hiç). {very} gelmez. Gittikçe: {colder and colder}, {more and more expensive}.'
    },
    ogren: {
      sezdir: 'Annen telefonda soruyor: “Daha iyi misin?” {I’m better} dersen rahatlamaz: ne kadar daha iyi? Türkçede “biraz daha”, “çok daha” dersin. İngilizcede de {better} kelimesinin önüne fark gelir: {a bit better, much better}. Yalnız dilinin ucundaki {very} burada kapıda kalır.',
      mantik: [
        'Büyük fark: {much, a lot, far}. Küçük fark: {a bit, a little, slightly}. Hepsi {bigger, more expensive} gibi bir karşılaştırmanın önünde durur. {very} yalnızca yalın sıfatla: {very big} ama {much bigger}. Soru ve olumsuzda {any}: {Is it any cheaper?} Fark yoksa {no}: {It’s no cheaper}.',
        'Sürekli değişim: aynı kelime iki kere, arada {and}: {faster and faster}. Uzun sıfatta {more} tekrar eder: {more and more difficult}. Birbirine bağlı iki değişim: iki yarının başında da {the}: {The more I sleep, the more tired I feel}. Kısası: {The sooner, the better}.'
      ],
      kurulum: [
        ['Büyük fark', 'It’s much / a lot / far cheaper.', 'much, a lot, far + karşılaştırma'],
        ['Küçük fark', 'It’s a bit / a little / slightly bigger.', 'a bit, a little, slightly + karşılaştırma'],
        ['Hiç', 'Is it any better? It’s no better.', 'soruda any, düz cümlede no'],
        ['Gittikçe', 'It’s getting darker and darker.', '-er and -er / more and more + sıfat'],
        ['Ne kadar, o kadar', 'The sooner you start, the sooner you’ll finish.', 'the + karşılaştırma, the + karşılaştırma']
      ],
      kullanim: [
        { ad: 'Farkı ölçmek', ac: 'Alışverişte, hava durumunda, haberde.', gunluk: [['These shoes are much more comfortable.', 'Bu ayakkabılar çok daha rahat.']], kariyer: [['This year’s results are slightly better.', 'Bu yılın sonuçları biraz daha iyi.']] },
        { ad: 'Kibarca istemek', ac: '{a bit} ricayı yumuşatır.', gunluk: [['Can you turn it down a bit more?', 'Biraz daha kısar mısın?']], kariyer: [['Could we meet a bit later?', 'Biraz daha geç buluşabilir miyiz?']] },
        { ad: 'Hiç değişmemiş', ac: '{any} soruda ve olumsuzda, {no} düz cümlede.', gunluk: [['I can’t run any faster!', 'Daha hızlı koşamam!']], kariyer: [['The new printer’s no quicker than the old one.', 'Yeni yazıcı eskisinden hiç de hızlı değil.']] },
        { ad: 'Gittikçe', ac: 'Çoğu zaman {get} ile: {getting}.', gunluk: [['The days are getting shorter and shorter.', 'Günler gittikçe kısalıyor.']], kariyer: [['More and more people work from home.', 'Gittikçe daha çok insan evden çalışıyor.']] },
        { ad: 'Ne kadar, o kadar', ac: 'İki {the}, ortada bir virgül.', gunluk: [['The more the merrier!', 'Ne kadar kalabalık, o kadar şenlikli!']], kariyer: [['The bigger the order, the lower the price.', 'Sipariş ne kadar büyükse fiyat o kadar düşük.']] }
      ],
      yazim: [
        ['much bigger', 'much konuşurken hafif, asıl sıfat güçlü söylenir: “maç BİGır”.'],
        ['the ... , the ...', 'İki yarının arasına virgül konur. İkisi de the ile başlar.']
      ],
      tuzaklar: [
        { yanlis: 'It’s very bigger.', dogru: 'It’s much bigger.', neden: '“Çok daha büyük”teki “çok” sana {very} dedirtir. Karşılaştırmanın önünde “çok” {much, a lot, far} olur.' },
        { yanlis: 'It’s getting more and more cold.', dogru: 'It’s getting colder and colder.', neden: '“Gittikçe” için hep {more and more} deme. Kısa sıfat kendi kuyruğunu iki kere söyler.' },
        { yanlis: 'More you wait, more you pay.', dogru: 'The more you wait, the more you pay.', neden: '“Ne kadar ... o kadar” kelimelerinin yerini burada {the} tutar. İki yarıda da olmazsa kalıp dağılır.' },
        { yanlis: 'I can’t wait more.', dogru: 'I can’t wait any longer.', neden: '“Daha fazla bekleyemem” süre anlatıyor: {longer}. Olumsuzda önüne {any} gelir.' },
        { yanlis: 'The sooner you come, the better will be.', dogru: 'The sooner you come, the better it’ll be.', neden: 'Türkçede “o” düşer: “o kadar iyi olur”. İngilizcede ikinci yarı da öznesini ister: {it}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’m feeling much better today.', durum: 'Dün ateşi olan Nora’yı aradın. Sesi neşeli geliyor. Ne dedi?', secenekTr: true,
        secenek: ['Bugün çok daha iyiyim.', ['Bugün biraz daha iyiyim.', 'Biraz {a bit} olurdu. {much better}: fark büyük.'], ['Bugün çok kötüyüm.', '{better} {good} kelimesinden gelir: daha iyi. Kötüsü {worse}.']],
        tr: 'Bugün çok daha iyiyim.', neden: '{much} farkı büyütür: {much better}, “çok daha iyi”.', ipucu: ['{better} kelimesinden önce ne duydun?', 'Farkı küçülten kelime {a bit} olurdu.'] },
      { id: 'n2', tur: 'sec', durum: 'Kuzenin eski dairesini tanımazdın. Yenisinde bisikletle dolaşılıyor.', cumle: 'Wow! This flat’s ___ than your old one!',
        secenek: ['much bigger', ['very bigger', '{very} yalın sıfatın önünde durur. {bigger} yanında {much} gerekir.'], ['much big', '{than} karşılaştırma bekliyor: {much bigger}.']],
        tr: 'Vay! Bu daire eskisinden çok daha büyük!', neden: 'Karşılaştırmanın önünde “çok” {much} olur: {much bigger}.', ipucu: ['{than} varsa sıfat kuyruklu olmalı.', '{very big} olur, peki {bigger} ile ne gelir?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'cold', fiil: 'cold / and', durum: 'Kampta ateş söndü. Herkesin dişi birbirine vuruyor, gece de uzun.', cumle: 'It’s getting ___! Where’s my hat?', cevap: ['colder and colder'],
        tani: { 'more and more cold': 'Tek hece kendi kuyruğunu iki kere söyler: {colder and colder}.', 'cold and cold': 'Değişim karşılaştırma ister: {colder and colder}.', colder: '“Gittikçe” için iki kere söyle: {colder and colder}.', 'more colder and colder': '{more} fazla, kuyruk yetiyor: {colder and colder}.' },
        tr: 'Gittikçe soğuyor! Şapkam nerede?', neden: 'Gittikçe = {-er and -er}. Kısa sıfat kendini tekrarlar.', ipucu: ['“Gittikçe” ayrı bir kelime değil, bir tekrar.', 'Kuyruklu biçimi iki kere yaz, araya {and} koy.'] },
      { id: 'n4', tur: 'diz', durum: 'Arkadaşın “Ne zaman geleyim?” diye yazdı. Fırında börek, masada tek başına sen.', tr: 'Ne kadar erken gelirsen o kadar iyi.', parca: ['The earlier', 'you come,', 'the', 'better.'], sahte: ['good.', 'more'],
        neden: 'İki yarı da {the} + karşılaştırma ile başlar. Kısa ikinci yarı: {the better}.', ipucu: ['“Ne kadar” ve “o kadar”: ikisi de aynı küçük kelimeyle.', '{good} burada kılık değiştirir.'] },
      { id: 'n5', tur: 'sec', durum: 'Sam baş parmağına çekiçle vurmuştu. Bir saat sonra soruyorsun.', cumle: 'How’s your thumb? Is it ___ better?',
        secenek: ['any', ['very', '{very} karşılaştırmayla durmaz. Soruda “biraz olsun” {any} olur.'], ['some', '{some better} kurulmaz. Soruda {any better}: “biraz olsun daha iyi”.']],
        tr: 'Parmağın nasıl? Biraz olsun daha iyi mi?', neden: 'Soruda ve olumsuzda karşılaştırmanın önüne {any} gelir.', ipucu: ['Cümle bir soru. {some} ile {any} arasındaki farkı düşün.', '“Biraz olsun daha iyi mi?”'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'cheap', fiil: 'much / cheap', durum: 'İki sokak ötede aynı ayakkabı yarı fiyatına. Fiyat etiketini gösteriyorsun.', cumle: 'Don’t buy it here! It’s ___ in the other shop.', cevap: ['much cheaper'],
        tani: { 'much cheap': 'Öteki dükkânla karşılaştırıyorsun: {much cheaper}.', 'very cheaper': '{very} karşılaştırmayla durmaz: {much cheaper}.', 'much more cheap': 'Tek hece {-er} alır: {much cheaper}.', 'much more cheaper': '“Daha” iki kere söylenmiş: {much cheaper}.', cheaper: 'Farkın büyüklüğünü de söyle: {much cheaper}.' },
        tr: 'Buradan alma! Öteki dükkânda çok daha ucuz.', neden: '{much} + {-er}: farkın büyük olduğunu gösterir.', ipucu: ['İki dükkânı karşılaştırıyorsun: sıfat kuyruk ister.', 'Büyük farkı söyleyen kelime önde.'] },
      { id: 'n7', tur: 'sec', durum: 'Ev ilanlarına bakıyorsunuz. Geçen aydan beri rakamlar tırmanıyor.', cumle: 'Flats are getting ___!',
        secenek: ['more and more expensive', ['expensiver and expensiver', 'Uzun sıfat kuyruk almaz. Tekrar eden {more}: {more and more expensive}.'], ['more expensive and more expensive', 'Sıfat bir kere yeter, yalnızca {more} tekrar eder.']],
        tr: 'Daireler gittikçe pahalanıyor!', neden: 'Uzun sıfatta {more} iki kere, sıfat bir kere söylenir.', ipucu: ['Kelime uzun: yardımcısı kim?', 'Tekrar eden parça sıfat değil, yardımcı.'] },
      { id: 'n8', tur: 'diz', durum: 'Öğretmenin hızına yetişemiyorsun, ama kibarsın.', tr: 'Biraz daha yavaş gidebilir misiniz lütfen?', parca: ['Could you', 'go', 'a bit', 'more slowly,', 'please?'], sahte: ['very', 'a bit of'],
        neden: '{a bit} + {more slowly}: küçük fark, kibar rica.', ipucu: ['“Biraz daha”: farkı söyleyen parça önde.', '{very} karşılaştırmayla durmaz.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'long', fiil: 'any / long', durum: 'Otobüs durağı, elli dakika oldu. Kar yağıyor, Ece ayaklarını yere vuruyor.', diyalog: [['Sam', 'It’ll be here in twenty minutes.'], ['Ece', 'I can’t wait ___! I’m walking.']], cevap: ['any longer'],
        tani: { 'no longer': '{can’t} zaten olumsuz, yanına {any} gelir: {any longer}.', longer: 'Olur ama kalıp {any} ile tamamlanır: {any longer}.', 'any long': '“Daha uzun” karşılaştırma ister: {any longer}.', 'any more long': 'Tek hece {-er} alır: {any longer}.' },
        tr: 'Daha fazla bekleyemem! Yürüyorum.', neden: 'Olumsuzda karşılaştırmanın önüne {any} gelir: {can’t wait any longer}.', ipucu: ['“Daha fazla” burada süre: hangi sıfat? Önüne hangi küçük kelime?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi yeni açılan börekçiyi konuşuyor.', diyalog: [['Ali', 'It’s no better than the old place.'], ['Nora', 'It’s far better than the old place.']],
        secenek: ['Nora yeni yere bayılmış, Ali hiçbir fark görmemiş.', ['Ali yeni yere bayılmış, Nora hiçbir fark görmemiş.', '{no better}: hiç de iyi değil. Bunu söyleyen Ali.'], ['İkisi de eski yeri daha çok seviyor.', '{far better}: çok daha iyi. Nora’nın oyu yeniye.']],
        tr: 'Ali: Eski yerden hiç de iyi değil. Nora: Eski yerden çok daha iyi.', neden: '{no} farkı sıfırlar, {far} büyütür. Sıfat aynı, önündeki kelime başka.', ipucu: ['İkisi de {better} diyor. Önündeki kelimelere bak.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'much', fiil: 'the / much / like', durum: 'Kedi sana her sabah bir çorap getiriyor. Önce sinirleniyordun.', diyalog: [['Mina', 'Is he still stealing your socks?'], ['Sen', 'Yes, but the more he does it, ___ him.']], cevap: ['the more I like'],
        tani: { 'more i like': 'İki yarının da başında {the}: {the more I like}.', 'the more like': 'İkinci yarı da öznesini ister: {the more I like}.', 'i like more': 'Karşılaştırma başa gelir: {the more I like}.', 'the much i like': '{much} kılık değiştirir: {the more I like}.', 'i like the more': 'Karşılaştırma başa gelir: {the more I like}.' },
        tr: 'Evet, ama yaptıkça onu daha çok seviyorum.', neden: 'Kalıbın ikinci yarısı: {the more} + özne + fiil.', ipucu: ['İkinci yarı da birinci gibi başlar. Ardından kim, ne yapıyor?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora şehir merkezinden köye taşındı, seni arıyor. Ona şehirde neyin ne kadar değiştiğini anlat, o da sana köyü anlatsın.', diyalog: [['Nora', 'I love it here! It’s so much quieter. How’s the city?'], ['Sen', '...']],
        olcut: ['Üç farklı fark kelimesi: {much, a bit, far, no ...}.', 'Bir “gittikçe”: {-er and -er}.', 'Bir “ne kadar, o kadar”: {the ..., the ...}.'], ornek: 'It’s getting noisier and noisier. They’re building a new road, so I wake up much earlier than before. The buses are a bit cleaner, but they’re no faster. Rents are far higher, too. The more I hear about your village, the more I want to visit. Is the bread any better there? Yes, and the neighbours are a lot louder!' },
      { id: 'o5', tur: 'sec', durum: 'Kerem yeni kahve makinesinden gurur duyuyor. Fincanı sana uzattı, sen iki kere tattın.', diyalog: [['Kerem', 'So? It cost me a week’s pay!'], ['Sen', 'Honestly? It’s ___ better than the old one. It tastes the same.']],
        secenek: ['no', ['much', 'Sonraki cümle “tadı aynı” diyor. Fark yoksa {no better}.'], ['any', 'Düz cümlede “hiç de” {no} olur. {any} için cümle olumsuz olmalı: {isn’t any better}.']],
        tr: 'Dürüst olayım mı? Eskisinden hiç de iyi değil. Tadı aynı.', neden: '{no} + karşılaştırma: hiçbir fark yok. {It isn’t any better} ile aynı.', ipucu: ['Son cümleyi oku: arada fark var mı? Cümlede {not} da yok.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'soon', fiil: 'the / soon / good', durum: 'Dişçi randevusu. Yanağın elma gibi şişti.', diyalog: [['Sekreter', 'When would you like to come?'], ['Sen', 'Today, please! ___!']], cevap: ['The sooner the better', 'The sooner, the better'],
        tani: { 'the soon the good': 'İki yarı da karşılaştırma ister: {The sooner the better}.', 'sooner the better': 'İki yarının da başında {the}: {The sooner the better}.', 'the sooner better': 'İkinci yarı da {the} ister: {The sooner the better}.', 'the more soon the better': 'Tek hecede kuyruk: {The sooner the better}.', 'sooner better': 'İki yarının da başında {the}: {The sooner the better}.', 'the sooner the good': '{good} kılık değiştirir: {The sooner the better}.' },
        tr: 'Bugün, lütfen! Ne kadar erken, o kadar iyi!', neden: 'En kısa hâli: {the} + karşılaştırma, iki kere. Fiil bile istemez.', ipucu: ['“Ne kadar erken, o kadar iyi”: dört kelime, ikisi {the}.'] },
      { id: 'o7', tur: 'diz', durum: 'Deniz’in gizemli paketi masada. Her açtığı kutudan daha küçük bir kutu çıkıyor.', tr: 'Kutular gittikçe küçülüyor.', parca: ['The boxes', 'are getting', 'smaller', 'and', 'smaller.'], sahte: ['more', 'small.'],
        neden: 'Gittikçe: {get} + {-er and -er}. Kelime kendini tekrar eder.', ipucu: ['Aynı parça iki kere kullanılacak.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Kahramanın her yalan söylediğinde burnu değil kulakları büyüyor. Bir iş görüşmesinde. Olanları anlat.',
        olcut: ['En az iki “gittikçe”.', 'En az iki fark kelimesi: {much, a bit, far, slightly}.', 'Bir {the ..., the ...}.'], ornek: 'Mr Green said he spoke nine languages. His ears got slightly bigger. He said he never slept, and they got a lot bigger. The boss came a bit closer. “Are you any good with computers?” she asked. “I invented them,” he said. His ears grew bigger and bigger until they touched the lamp. The more he talked, the warmer the room felt, because he was a fan now. “You’re far more useful than our old one,” she said. He got the job. It’s summer work only.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşın spora ya da bir dile yeni başladı, bırakmak üzere. Ona cesaret veren bir mesaj yaz.', kariyer: 'Yeni bir çalışma arkadaşın ilk haftasında bunaldı. Ona cesaret veren bir mesaj yaz.',
        olcut: ['Bir “gittikçe kolaylaşır”.', 'Bir {the more ..., the ...}.', 'Bir {much} ya da {a lot} + karşılaştırma.'], ornek: 'Don’t worry, the first week’s always the worst. It gets easier and easier, I promise. My first week was far worse than yours! The more questions you ask, the faster you’ll learn. I still ask three a day. You’re already a lot quicker than you were on Monday. Come and find me at lunch. The soup isn’t any better than last week, but the company is.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'İki buzdolabı konuşuyor: biri yeni ve akıllı, öbürü otuz yaşında ve inatçı. Kim daha iyi?',
        olcut: ['En az üç fark kelimesi.', 'Bir {no} ya da {any} + karşılaştırma.', 'Bir {the ..., the ...}.'], ornek: 'New: I’m much smarter than you. I can order milk. Old: I’m a bit colder, and that’s our only job. New: You’re getting louder and louder, Grandad. Old: I’m singing. Is your milk any fresher than mine? New: No, but I know its name. Old: The smarter the fridge, the shorter its life. I’ve buried three of you. New: That’s far scarier than a warm yoghurt.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Haberde {more and more people}, reklamda {even better}, atasözünde {the more, the merrier} geçer. Üç örnek bul ya da hatırla. Fark mı, gittikçe mi, ne kadar mı?',
        olcut: ['Gerçek örnekler yakaladım.', 'Her birinin türünü söyledim.', 'Kendi atasözümü uydurdum.'], ornek: 'In the news I read: More and more people live alone. That’s about change. An advert says: Now much faster! It shows a big difference. My friend wrote: The more the merrier! It means everybody can come. My own saying is: The smaller the kitchen, the bigger the argument.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'This exercise is ___ harder than the last one. I need a break.', secenek: ['a lot', ['very', '{very} karşılaştırmayla durmaz. “Çok daha zor”: {a lot harder}.'], ['a lot of', '{a lot of} isim ister. Karşılaştırmanın önünde {a lot}.']], tr: 'Bu alıştırma bir öncekinden çok daha zor. Molaya ihtiyacım var.', neden: '{a lot} + karşılaştırma: {a lot harder}. {of} yalnızca isimle.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'old', fiil: 'the / old / wise', cumle: 'My grandmother says, “The older you get, ___ you become.”', cevap: ['the wiser'], tani: { wiser: 'İki yarının da başında {the}: {the wiser}.', 'the wise': 'İki yarı da karşılaştırma ister: {the wiser}.', 'the more wise': 'Tek hece {-er} alır: {the wiser}.' }, tr: 'Ninem der ki: “Yaşlandıkça bilgeleşirsin.”', neden: '{the} + karşılaştırma, iki yarıda da. {wise → wiser}.' },
      { id: 'h3', tur: 'sec', cumle: 'I’ve asked him twice, but he won’t drive ___ slowly.', secenek: ['any more', ['some more', 'Olumsuz cümlede {any} gelir: {any more slowly}.'], ['no more', '{won’t} zaten olumsuz. İkinci {no} fazla: {any more slowly}.']], tr: 'İki kere rica ettim ama daha yavaş sürmüyor.', neden: 'Olumsuzda {any} + karşılaştırma: {any more slowly}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'difficult', fiil: 'difficult / and', cumle: 'The questions got ___ until nobody could answer.', cevap: ['more and more difficult'], tani: { 'more difficult and more difficult': 'Sıfat bir kere, {more} iki kere: {more and more difficult}.', 'difficulter and difficulter': 'Uzun sıfat kuyruk almaz: {more and more difficult}.', 'more difficult': '“Gittikçe” için {more} iki kere: {more and more difficult}.' }, tr: 'Sorular gittikçe zorlaştı, sonunda kimse cevaplayamadı.', neden: 'Uzun sıfatta tekrar eden {more}: {more and more difficult}.' },
      { id: 'h5', tur: 'sec', cumle: 'The later it got, ___ the baby cried.', secenek: ['the louder', ['louder', 'İki yarının da başında {the} durur: {the louder}.'], ['the loud', 'İki yarı da karşılaştırma ister: {the louder}.']], tr: 'Saat ilerledikçe bebek daha yüksek sesle ağladı.', neden: '“-dıkça” cümlesi: {The later ..., the louder ...}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu telefon biraz daha ağır ama çok daha hızlı.', parca: ['This phone’s', 'slightly heavier,', 'but', 'it’s', 'far faster.'], sahte: ['very faster.', 'slightly heavy,'], neden: '{slightly} küçük farkı, {far} büyük farkı söyler. İkisi de karşılaştırmanın önünde.' }
    ],

    uret: [
      function () {
        var o = al(FARK);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Fark kelimesi + karşılaştırma: {much, a lot, far, a bit}. {very} gelmez.' };
      },
      function () {
        var o = R.sec(GIT), t = {};
        t[o[3]] = o[4];
        t[o[1].replace(/^(\w+) and \1$/, '$1').replace(/^more and more/, 'more')] = '“Gittikçe” için tekrar gerekir: {' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: o[2] + ' (gittikçe)', tani: t, cumle: o[0] + '___' + o[5], cevap: [o[1]], tr: o[6], neden: /^more/.test(o[1]) ? 'Uzun sıfatta {more} iki kere, sıfat bir kere.' : 'Kısa sıfat kuyruklu hâlini iki kere söyler.' };
      },
      function () {
        var o = R.sec(THE);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Ne kadar ... o kadar: {the} + karşılaştırma, iki yarıda da.' };
      }
    ]
  });
})();
