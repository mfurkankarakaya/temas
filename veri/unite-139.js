/* Ünite 139: öbek fiiller: out (run out, go out, find out, turn out, work out) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] out ile bitmek, sönmek, bulmak */
  var G1 = {
    gunluk: [['We’ve ___ out of eggs, so there’s no omelette.', 'run', 'gone', '{go out} sönmek. Tükenmek: {run out of}.', 'put', '{put out} söndürmek. Tükenmek: {run out of}.', 'Yumurtamız bitti, omlet yok.'], ['How did you ___ out about the party? It’s a surprise!', 'find', 'work', '{work out} hesaplayarak bulmak. Öğrenmek: {find out}.', 'turn', '{turn out} öyle çıkmak. Öğrenmek: {find out}.', 'Partiyi nasıl öğrendin? Bu bir sürpriz!'], ['It took ten people to ___ out the fire.', 'put', 'go', '{go out} kendi söner. Söndürmek: {put out}.', 'turn', 'Yangını söndürmek: {put out}.', 'Yangını söndürmek için on kişi gerekti.'], ['The soup ___ out to be delicious.', 'turned', 'found', '{find out} öğrenmek. Öyle çıkmak: {turn out}.', 'went', '{go out} sönmek. Öyle çıkmak: {turn out}.', 'Çorba nefis çıktı.']],
    kariyer: [['Can you ___ out these forms, please? One each.', 'hand', 'run', '{run out} tükenmek. Dağıtmak: {hand out}.', 'find', '{find out} öğrenmek. Dağıtmak: {hand out}.', 'Bu formları dağıtır mısın lütfen? Herkese bir tane.'], ['We’ve got a problem, but Mina will ___ it out.', 'sort', 'run', '{run out} tükenmek. Halletmek: {sort out}.', 'go', '{go out} sönmek. Halletmek: {sort out}.', 'Bir sorunumuz var ama Mina halleder.'], ['I’d like to ___ out one small mistake in the contract.', 'point', 'turn', '{turn out} öyle çıkmak. Dikkat çekmek: {point out}.', 'go', '{go out} sönmek. Dikkat çekmek: {point out}.', 'Sözleşmedeki küçük bir hataya dikkat çekmek istiyorum.'], ['All the tickets ___ out in ten minutes.', 'sold', 'put', '{put out} söndürmek. Tükenmek: {sell out}.', 'found', '{find out} öğrenmek. Bilet tükenmesi: {sell out}.', 'Bütün biletler on dakikada tükendi.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] out ile yaz */
  var G2 = [['The candle’s still burning. ___!', 'blow / it / out', ['Blow it out'], 'blow out it', 'Zamir ortaya girer: {blow it out}.', 'Mum hâlâ yanıyor. Üfle!'], ['Don’t tell him. He’ll ___ on his birthday.', 'find / out', ['find out'], 'learn out', 'Öğrenmek: {find out}.', 'Ona söyleme. Doğum gününde öğrenir.'], ['Hurry! We’re ___ time.', 'running / ? / ?', ['running out of'], 'running out', 'Özne biz, biten şey arkada: {of} gerekir.', 'Acele et! Vaktimiz tükeniyor.'], ['I don’t understand this map. Can you ___?', 'work / it / out', ['work it out'], 'work out it', 'Zamir ortaya girer: {work it out}.', 'Bu haritayı anlamıyorum. Sen çözebilir misin?']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] yakın ikizler */
  var G3 = [['The wind was strong, and the candle ___.', 'went out', 'put out', '{put out} söndüren biri ister. Kendi sönmek: {go out}.', 'ran out', '{run out} tükenmek. Sönmek: {go out}.', 'Rüzgâr kuvvetliydi, mum söndü.'], ['I’ve ___ who’s been eating my yoghurt!', 'found out', 'found', 'Bilgi öğrenmek: {find out}. {find} eşya bulmak.', 'turned out', '{turn out} öyle çıkmak. Öğrenmek: {find out}.', 'Yoğurdumu kimin yediğini öğrendim!'], ['It ___ that they were cousins.', 'turned out', 'found out', '{it} öğrenemez! Anlaşılmak, öyle çıkmak: {turn out}.', 'worked out', 'Beklenmedik sonuç: {It turned out that}.', 'Meğer kuzenlermiş.'], ['We can’t go home. The bus has ___ petrol!', 'run out of', 'run out', 'Otobüs özne, biten şey arkada: {of} gerekir.', 'gone out of', 'Tükenmek {run} ile: {run out of}.', 'Eve gidemiyoruz. Otobüsün benzini bitmiş!']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 139,
    slogan: 'Süt bitti, ışık söndü, sır ortaya çıktı',
    kesif: {
      tur: 'esle',
      giris: '{out} her zaman kapıdan çıkmaz. Bazen bir şey **biter**, bazen **söner**, bazen **ortaya çıkar**. İzi oku, cümlesini bul.',
      ciftler: [
        ['Kutuyu salladın, tek damla düşmedi.', 'We’ve run out of milk.', 'Bitmek, tükenmek: run out of.'],
        ['Bir anda her yer karanlık. Biri merdivende bağırdı.', 'The lights went out.', 'Sönmek: go out.'],
        ['Pastanın üstünde on mum. Çocuk derin bir nefes aldı.', 'She blew out the candles.', 'Söndürmek: blow out, put out.'],
        ['Sakallı yabancı, yıllar önce kaybolan dayınmış.', 'He turned out to be our uncle!', 'Sonunda öyle çıkmak: turn out.'],
        ['Kâğıtta sayılar, silgi artıkları ve en altta bir daire.', 'I’ve worked out the answer.', 'Uğraşıp bulmak, hesaplamak: work out.']
      ],
      sonuc: 'Tükenmek: {run out (of), sell out}. Sönmek, söndürmek: {go out, put out, blow out}. Ortaya çıkmak: {find out, turn out, work out, point out}. Dağıtmak: {give out, hand out}. Düzene sokmak: {sort out}.'
    },
    ogren: {
      sezdir: 'Bir mum düşün: yanıyor, sonra {out}: söndü. Bir kutu süt: dolu, sonra {out}: bitti. Bir sır: gizli, sonra {out}: ortaya çıktı. Üçünde de bir şey görünmez bir kutunun dışına taşıyor. Bu resim aklında kalırsa yeni öbek fiilleri de tahmin edebilirsin.',
      mantik: [
        'Ayırt eden soru: **Dışarı çıkınca ne oldu?** Kutu boşaldıysa bitti: {run out}. Işık gittiyse söndü: {go out}. Gizliyken göründüyse ortaya çıktı: {find out, turn out}. Elinden çıkıp başkalarına geçtiyse dağıldı: {give out}.',
        'Bitmek: {We’ve run out of bread. The tickets have sold out.} Sönmek: {The fire went out} (kendi kendine). Söndürmek: {They put out the fire. Blow out the candles.} Yerine göre {it} ortada: {put it out}.',
        'Öğrenmek {find out}, hesaplayıp çözmek {work out}, dikkat çekmek {point out}, sonuçta öyle çıkmak {turn out}: {It turned out to be true.} Dağıtmak {give out, hand out}. Halletmek {sort out}. Denemek {try out}. {work out} spor yapmak da demek.'
      ],
      kurulum: [
        ['Tükenmek', 'run out of time', 'run out of + isim'],
        ['Sönmek', 'The light went out.', 'go out: nesnesiz'],
        ['Söndürmek', 'put the fire out', 'put / blow + out'],
        ['Öğrenmek, çözmek', 'find out why, work out how', '+ soru kelimesi'],
        ['Öyle çıkmak', 'turn out to be easy', 'turn out + to be']
      ],
      kullanim: [
        { ad: 'Bitti!', ac: '{run out of} + biten şey: elinde hiç kalmadı.', gunluk: [['We’ve run out of coffee.', 'Kahvemiz bitti.']], kariyer: [['The printer’s run out of paper.', 'Yazıcının kâğıdı bitmiş.']] },
        { ad: 'Ateş ve ışık', ac: '{go out} kendisi söner, {put out} sen söndürürsün.', gunluk: [['The fire’s gone out. I’m cold.', 'Ateş söndü. Üşüyorum.']], kariyer: [['Please put out the lights before you leave.', 'Çıkmadan ışıkları söndürün lütfen.']] },
        { ad: 'Öğrenmek', ac: 'Bilmediğin bir şeyi öğrendin: {find out}.', gunluk: [['How did you find out?', 'Nasıl öğrendin?']], kariyer: [['We need to find out the price.', 'Fiyatı öğrenmemiz lazım.']] },
        { ad: 'Çözmek', ac: 'Uğraşarak bulmak {work out}, halletmek {sort out}.', gunluk: [['I can’t work out this puzzle.', 'Bu bulmacayı çözemiyorum.']], kariyer: [['Don’t worry, we’ll sort it out.', 'Merak etme, hallederiz.']] },
        { ad: 'Sonunda anlaşıldı', ac: '{turn out}: beklenmedik sonuç.', gunluk: [['The film turned out to be great.', 'Film harika çıktı.']], kariyer: [['It turned out that he was right.', 'Haklı olduğu ortaya çıktı.']] }
      ],
      yazim: [
        ['run out / run out of', 'Eksik olan özneyse of yok: The milk’s run out. Biz özneysek of var: We’ve run out of milk.'],
        ['workout', 'Spor çalışması isim olarak bitişik: a good workout.']
      ],
      tuzaklar: [
        { yanlis: 'Our milk finished. Can you buy some?', dogru: 'We’ve run out of milk. Can you buy some?', neden: '“Sütümüz bitti”: özne biz, üçlü takım {run out of}. Arkasına biten şey gelir.' },
        { yanlis: 'The firefighters went out the fire.', dogru: 'The firefighters put out the fire.', neden: '{go out} kendi kendine sönmek, nesne almaz. Söndüren biri varsa {put out}.' },
        { yanlis: 'I learned out her secret.', dogru: 'I found out her secret.', neden: '“Öğrendim” seni {learn} fiiline götürür. Gizli bir bilgiyi öğrenmek {find out}.' },
        { yanlis: 'The exam turned out be easy.', dogru: 'The exam turned out to be easy.', neden: '{turn out} arkasına {to be} ister ya da {that} + cümle: {It turned out that ...}' },
        { yanlis: 'It’s a small problem. I’ll sort out it.', dogru: 'It’s a small problem. I’ll sort it out.', neden: 'Zamir ortaya girer: {sort it out, work it out, put it out}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Kahvaltı masası. Mina ekmek sepetini ters çevirdi. Ne dedi?', dinle: 'Oh no, we’ve run out of bread!',
        secenek: ['Ekmeğin bittiğini söyledi.', ['Ekmek almaya koştuğunu söyledi.', '{run} burada koşmak değil. {run out of}: bitmek, kalmamak.'], ['Ekmeği dışarıda unuttuğunu söyledi.', 'Unutmak {leave}. {run out of}: elinde hiç kalmamak.']],
        tr: 'Eyvah, ekmeğimiz bitmiş!', neden: 'Sepet boşaldı, ekmek dışarı çıkıp bitti. Biten şey {of} ile söylenir: {run out of bread}.', ipucu: ['Sepet ters döndü. İçinden ne düştü?', '{out of} burada “hiç kalmadı” demek.'] },
      { id: 'n2', tur: 'sec', durum: 'Fırtına var. Bütün mahalle bir anda karardı, komşu mum istiyor.', cumle: 'The lights have gone ___ again!',
        secenek: ['out', ['over', '{go over} gözden geçirmek. Sönmek: {go out}.'], ['away', '{go away} çekip gitmek. Sönmek: {go out}.']],
        tr: 'Işıklar yine söndü!', neden: '{go out}: ışığın, ateşin kendiliğinden sönmesi.', ipucu: ['Mumun üstüne rüzgâr esince olan şey.', 'Işık görünmez kutunun dışına çıktı.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'put', fiil: 'put / it / out', durum: 'Kampın son sabahı. Çadırlar toplandı, közler hâlâ kırmızı.', cumle: 'The fire’s still burning. Please ___!', cevap: ['put it out'],
        tani: { 'put out it': 'Zamir ortaya girer: {put it out}.', 'put it off': '{put off} ertelemek. Söndürmek: {put it out}.', 'go it out': 'Söndüren biri var: {put it out}.', 'put it down': '{put down} yere koymak. Söndürmek: {put it out}.' },
        tr: 'Ateş hâlâ yanıyor. Lütfen söndür!', neden: '{put out}: söndürmek. {it} ortada.', ipucu: ['Kendi sönmüyor, sen söndüreceksin.', '{put} + {it} + ?'] },
      { id: 'n4', tur: 'diz', durum: 'Kerem’in telefonunda bir mesaj. Yüzü bembeyaz.', tr: 'Sırrımızı öğrenmişler.', parca: ['They’ve', 'found', 'out', 'our secret.'], sahte: ['learned', 'find'],
        neden: '{find out}: gizli kalmış bir bilgiyi öğrenmek.', ipucu: ['{They’ve} üçüncü biçim ister: {find} fiilinin üçüncüsü.', 'Kaybolmuş bir eşya değil, saklanan bir bilgi.'] },
      { id: 'n5', tur: 'sec', durum: 'Matematik ödevi. Kâğıt delinmiş, silgi bitmiş, Ali birden ayağa fırladı.', cumle: 'I’ve worked ___ the answer! It’s seven!',
        secenek: ['out', ['up', '{work up} iştah açmak gibi kullanılır. Hesaplayıp bulmak: {work out}.'], ['on', '{work on} üzerinde çalışmak. Bulmak: {work out}.']],
        tr: 'Cevabı buldum! Yedi!', neden: '{work out}: uğraşıp hesaplayarak çözmek. Spor yapmak da {work out}.', ipucu: ['Cevap sonunda ortaya çıktı.', 'Üzerinde çalışmak bitti, sonuç var.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'blow', fiil: 'blow / out', durum: 'Doğum günü pastası, yedi mum, etrafta on çocuk.', cumle: 'Make a wish and ___ the candles!', cevap: ['blow out'],
        tani: { 'blow': 'Üflemek var, söndürmek yok: {blow out}.', 'blow off': 'Üfleyip söndürmek: {blow out}.', 'blow up': '{blow up} patlatmak! Söndürmek: {blow out}.', 'blew out': 'Emir: yalın fiil, {blow out}.' },
        tr: 'Bir dilek tut ve mumları üfle!', neden: '{blow out}: üfleyerek söndürmek. {blow up} patlatmak!', ipucu: ['Üfledikten sonra mumlara ne olacak?', '{up} dersen pasta havaya uçar. Öbür küçük kelime.'] },
      { id: 'n7', tur: 'sec', durum: 'Bilet gişesinin camında kırmızı bir yazı. Ece alnını cama dayadı.', cumle: 'Sorry, the concert’s sold ___.',
        secenek: ['out', ['off', '{sell off} ucuza elden çıkarmak. Bilet kalmadı: {sell out}.'], ['up', 'Bilet kalmadı: {sell out}.']],
        tr: 'Maalesef konser biletleri tükendi.', neden: '{sold out}: hiç bilet kalmadı. {run out} ile aynı resim.', ipucu: ['Kutunun içi boşaldı, tek bilet yok.', '{run} fiilinin yanında da duran küçük kelime.'] },
      { id: 'n8', tur: 'diz', durum: 'Öğretmen kucağında bir yığın kâğıtla girdi. Bir sessizlik çöktü.', tr: 'Bu kâğıtları dağıtır mısın?', parca: ['Can you', 'hand', 'out', 'these papers?'], sahte: ['off', 'up'],
        neden: 'Kâğıtlar senin elinden çıkıp herkese gidecek. {out} bu dağılmayı gösterir: {hand out}.', ipucu: ['Kâğıtlar elinden dışarı, sınıfa gidiyor.', '{hand} burada “el” değil, bir fiil.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'turn', fiil: 'turned / out / be', durum: 'Kasabada herkes yeni dişçiden korkuyordu. Bugün Nora gitti.', diyalog: [['Mina', 'Was the dentist scary?'], ['Nora', 'No! She ___ very kind. She gave me a balloon.']], cevap: ['turned out to be'],
        tani: { 'turned out be': '{to} gerekir: {turned out to be}.', 'turned out': '{very kind} önünde çoğu zaman {to be} gelir: {turned out to be}.', 'turned to be': 'Öyle çıkmak: {turned out to be}.', 'turns out to be': 'Bugün gitti, oldu bitti: {turned out to be}.' },
        tr: 'Hayır! Çok nazik biri çıktı. Bana balon verdi.', neden: '{turn out to be}: sonunda beklenmedik biçimde öyle çıkmak.', ipucu: ['“Öyle çıktı”: dört kelime, içinde {to be} var.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Apartman toplantısı. İki komşu dün geceki yangını anlatıyor.', diyalog: [['Ali', 'The fire went out.'], ['Ece', 'They put the fire out.']],
        secenek: ['Ali’ye göre ateş kendiliğinden sönmüş, Ece’ye göre birileri söndürmüş.', ['Ece’ye göre ateş kendiliğinden sönmüş, Ali’ye göre birileri söndürmüş.', '{go out}: kendi kendine. Bunu söyleyen Ali.'], ['İkisi de ateşin hâlâ yandığını söylüyor.', '{out}: ateş artık yok. Fark, kimin yaptığında.']],
        tr: 'Ali: Ateş söndü. Ece: Ateşi söndürdüler.', neden: '{go out} nesnesiz, {put out} nesneli. Kahraman yalnızca birinde var.', ipucu: ['Hangi cümleden sonra birine teşekkür edersin?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'run', fiil: 'run / ? / ?', durum: 'Dolmuşta herkes susmuş. Şoför ibreye bakıp iç çekti.', diyalog: [['Yolcu', 'Why have we stopped?'], ['Şoför', 'Sorry! We’ve ___ petrol.']], cevap: ['run out of'],
        tani: { 'run out': 'Özne biziz, biten şey arkada: {run out of petrol}.', 'ran out of': '{We’ve} + üçüncü biçim: {run out of}.', 'finished': 'Verilen fiil {run}: {run out of}.', 'run off': '{run off} kaçmak. Bitmek: {run out of}.' },
        tr: 'Niye durduk? — Kusura bakmayın, benzinimiz bitti.', neden: '{run out of}: özne biz, biten şey arkada. Üçüncü biçim yine {run}.', ipucu: ['Üçlü takım: içinde {of} var.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora dün geceki elektrik kesintisini soruyor. Ne söndü, ne bitti, sonunda ne ortaya çıktı?', diyalog: [['Nora', 'What did you do without lights?'], ['Sen', '...']], 
        olcut: ['{go out} ya da {put out, blow out}.', '{run out of}.', '{find out, work out, turn out} ya da {sort out}.'], ornek: 'The lights went out at eight. We found some candles, but we’d run out of matches. My brother went downstairs to find out what had happened. It turned out that Mr Kaya had plugged in eleven old lamps! It took him an hour to sort it out. When the lights came back, Mum blew out the candles. She’d worked out how much money we saved.' },
      { id: 'o5', tur: 'sec', durum: 'Spor salonunun önünde Sam’in elinde koca bir dondurma var.', diyalog: [['Nora', 'How often do you work ___?'], ['Sam', 'Twice a week. The rest of the time I eat.']],
        secenek: ['out', ['on', '{work on} bir iş üzerinde çalışmak. Spor yapmak: {work out}.'], ['up', 'Spor yapmak: {work out}.']],
        tr: 'Ne sıklıkla spor yaparsın?', neden: '{work out}: spor yapmak. Hesaplamak anlamıyla aynı yazılır, sahne ayırır.', ipucu: ['Yer spor salonu, konu hesap değil.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'point', fiil: 'point / out', durum: 'Toplantıda dev ekranda bir grafik. Stajyer çekinerek elini kaldırdı.', diyalog: [['Patron', 'Any questions?'], ['Stajyer', 'Can I ___ a small mistake? It says seven million cats.']], cevap: ['point out'],
        tani: { 'point at': '{point at} parmakla göstermek. Dikkat çekmek: {point out}.', 'point': 'Dikkat çekmek: {point out}.', 'point on': 'Dikkat çekmek: {point out}.', 'point to': '{point to} göstermek. Söyleyip dikkat çekmek: {point out}.' },
        tr: 'Küçük bir hatayı söyleyebilir miyim? Yedi milyon kedi yazıyor.', neden: '{point out}: birinin fark etmediği şeye dikkat çekmek.', ipucu: ['Parmakla değil, sözle gösteriyor.'] },
      { id: 'o7', tur: 'diz', durum: 'Ece ile Kerem kavga etmiş. Dede ikisine de çay koydu.', tr: 'Bunu birlikte halledebiliriz.', parca: ['We can', 'sort', 'it', 'out', 'together.'], sahte: ['off', 'sort out'],
        neden: '{sort out}: çözmek, halletmek. {it} ortada.', ipucu: ['Zamirin yeri belli. {together} en sonda.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir dedektif pastanedeki kremaların neden bittiğini araştırıyor. Rapor yaz: ne bitti, ne söndü, ne ortaya çıktı?', 
        olcut: ['{run out of} ve {sell out} ya da {go out}.', '{find out} ve {work out}.', '{turn out} ile sürpriz bir son.'], ornek: 'On Friday the bakery ran out of cream. On Saturday they ran out of cakes. The owner wanted to find out why. I hid behind the bread. At midnight the lights went out. I heard a small noise and lit a candle. Somebody blew it out! I pointed out the tiny feet in the flour. I worked out the size of the feet: very small. It turned out that six mice had opened their own shop next door. Their cakes had sold out.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına kötü başlayıp iyi biten bir günü anlat: ne bitti, ne söndü, sonunda ne oldu?', kariyer: 'Ekibine bir sorunun nasıl çözüldüğünü yaz: ne tükendi, kim öğrendi, nasıl hallettiniz?', 
        olcut: ['{run out of} ya da {sell out}.', '{find out, work out} ya da {sort out}.', '{turn out}.'], ornek: 'Hi everyone, here’s what happened on Monday. We ran out of paper at ten and ran out of coffee at eleven. The coffee was worse. Ali found out that the driver had gone to the wrong city. He pointed out that both cities start with K. We worked out a new plan, and Mina sorted everything out by phone. It turned out to be a quiet day. We talked to each other!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir mum ile bir ampul karanlıkta konuşuyor. Kimin ömrü daha uzun?', 
        olcut: ['{go out} ve {blow out} ya da {put out}.', '{run out of}.', '{turn out} ya da {find out}.'], ornek: 'Bulb: I never go out. Candle: You went out last night, in the storm. Bulb: That wasn’t my fault. Candle: I’m running out of time. Look, I’m only as tall as a thumb. Bulb: Do they blow you out? Candle: Every birthday. They sing first. Bulb: Nobody sings to me. Candle: Did you find out who turned you on today? Bulb: A cat. It turned out to be an accident.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Sitede {Sold out}, bankada {You have run out of ...}, dizide {How did you find out?} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek öbek fiiller yakaladım.', 'Bitmek mi, sönmek mi, ortaya çıkmak mı, söyledim.', 'Kendi örneğimi yazdım.'], ornek: 'A shoe website says: Sold out! There are none left. My phone told me: You’ve run out of space. It means it’s full of cat photos. In a series a woman asked: How did you find out? He knew her secret. My own line: The fridge light has gone out. Now nobody can find out who ate the cake.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Time’s running ___! We’ve got one minute left.',  secenek: ['out', ['off', '{run off} kaçmak. Tükenmek: {run out}.'], ['over', '{run over} arabayla ezmek. Tükenmek: {run out}.']],  tr: 'Zaman tükeniyor! Bir dakikamız kaldı.', neden: '{Time’s running out}: özne biten şeyin kendisi, {of} yok.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'find', fiil: 'find / out', cumle: 'I need to ___ what time the shop closes.', cevap: ['find out'],  tani: { 'find': 'Bilgi öğrenmek: {find out}. {find} eşya bulmak.', 'learn out': 'Verilen fiil {find}: {find out}.', 'found out': '{need to} + yalın fiil: {find out}.' },  tr: 'Dükkânın kaçta kapandığını öğrenmem lazım.', neden: '{find out} + soru kelimesi: bilgi edinmek.' },
      { id: 'h3', tur: 'sec', cumle: 'They’re giving ___ free ice cream in the square!',  secenek: ['out', ['up', '{give up} vazgeçmek. Dağıtmak: {give out}.'], ['in', '{give in} boyun eğmek. Dağıtmak: {give out}.']],  tr: 'Meydanda bedava dondurma dağıtıyorlar!', neden: '{give out / hand out}: dağıtmak.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'try', fiil: 'try / out', cumle: 'Why don’t you ___ the new bike before you buy it?', cevap: ['try out'],  tani: { 'try on': '{try on} giysi denemek. Aleti, aracı denemek: {try out}.', 'try': 'Doğru cümle! Verilen küçük kelimeyle: {try out}.', 'trying out': '{Why don’t you} + yalın fiil: {try out}.' },  tr: 'Almadan önce yeni bisikleti denesene.', neden: '{try out}: çalışıyor mu diye denemek. {try on} giysi için.' },
      { id: 'h5', tur: 'sec', cumle: 'I thought it was a stone, but it turned ___ to be a tortoise.',  secenek: ['out', ['up', '{turn up} çıkıp gelmek. Öyle çıkmak: {turn out}.'], ['off', '{turn off} kapatmak. Öyle çıkmak: {turn out}.']],  tr: 'Taş sandım ama kaplumbağa çıktı.', neden: '{turn out to be}: sonunda öyle olduğu anlaşılmak.' },
      { id: 'h6', tur: 'diz', tr: 'Bu bulmacayı çözemiyorum.', parca: ['I can’t', 'work', 'out', 'this puzzle.'], sahte: ['off', 'working'],  neden: '{work out}: uğraşarak çözmek.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{out}: bitti, söndü ya da ortaya çıktı. Fiili sahneye göre seç.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Özne biz isek {run out of}; zamir varsa ortada: {put it out, work it out}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{go out} söner, {put out} söndürür; {try on} giysi, {try out} alet; {find out} bilgi, {find} eşya.' };
      }
    ]
  });
})();
