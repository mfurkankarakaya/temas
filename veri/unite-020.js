/* Ünite 20: be going to */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  var ZAMAN = [['tomorrow', 'Yarın'], ['this weekend', 'Bu hafta sonu'], ['next week', 'Gelecek hafta']];

  function kur() { var k = R.sec(O.kisiler), e = O.eylem(); return { k: k, e: e, ing: T.dil.ing(e.f), was: k.be === 'are' ? 'were' : 'was', z: R.sec(ZAMAN) }; }
  function kisi(x) { return x.k.k ? '' : (x.k.trK || x.k.tr) + ' '; }

  T.unite({
    no: 20,
    slogan: 'Karar verildi, belirti ortada',
    kesif: {
      tur: 'tahmin',
      giris: 'Üç sahne. Şu anda gördüğün belirtiye bak ve birazdan ne olacağını seç.',
      belirtiler: [
        { tr: 'Bardak masanın tam ucunda. Kedi patisini uzattı.', secenek: ['The glass is going to fall.', 'The cat is going to sleep.'], ipucu: 'Patiye bak. Kedi uyumaya mı hazırlanıyor?', not: '✓ Belirti şu anda gözünün önünde.' },
        { tr: 'Bebeğin dudağı büküldü, gözleri doldu.', secenek: ['The baby is going to cry.', 'The baby is going to laugh.'], ipucu: 'Dolan gözler neyin habercisi?', not: '✓ Ağlama henüz başlamadı ama yolda.' },
        { tr: 'Yakıt ışığı yanıyor, en yakın istasyon 90 km uzakta.', secenek: ['We’re going to run out of petrol.', 'We’re going to arrive early.'], ipucu: 'Işık ne haber veriyor?', not: '✓ Göstergedeki ışık bugünden söylüyor.' }
      ],
      sonuc: 'Üçü de henüz olmadı, ama **şu anki belirti** olacağını söylüyordu. {am/is/are going to} + yalın fiil bu belirtiyi geleceğe bağlar. Aynı yapı, önceden verdiğin kararları da anlatır.'
    },
    ogren: {
      sezdir: 'Mutfağa iki kutu sarı boya bırakmışsın. Eve gelen soruyor: “Bunlar ne?” {I’m going to paint the kitchen.} Fırça henüz ıslanmadı. Ama karar dünden verilmiş.',
      mantik: [
        '{am/is/are going to} + yalın fiil iki şey anlatır. Birincisi **niyet**: kararı önceden verdin. İkincisi **belirti**: şu anki durum, olacak olanı açıkça gösteriyor.',
        '{I’m meeting Sam} planın ayarlandığını, {I’m going to meet Sam} kararını öne çıkarır. Çoğu zaman fark küçüktür ve ikisi de olur. Niyet geçmişte kaldıysa {was/were going to}: yapacaktım ama olmadı.'
      ],
      kurulum: [
        ['Olumlu', 'I’m going to cook. / She’s going to help.', 'am/is/are + going to + yalın fiil'],
        ['Olumsuz', 'We aren’t going to wait.', 'not, am/is/are’dan sonra'],
        ['Soru', 'Are you going to tell her? / What are they going to do?', 'am/is/are öznenin önünde'],
        ['Olmayan niyet', 'I was going to call you, but I forgot.', 'was/were going to']
      ],
      kullanim: [
        { ad: 'Niyet, verilmiş karar', ac: 'Söylemeden önce kararını vermiştin.', gunluk: [['I’m going to learn to swim this summer.', 'Bu yaz yüzmeyi öğreneceğim.'], ['What are you going to wear?', 'Ne giyeceksin?']], kariyer: [['We’re going to hire a designer.', 'Bir tasarımcı işe alacağız.'], ['I’m not going to answer emails after six.', 'Altıdan sonra e-posta yanıtlamayacağım.']] },
        { ad: 'Şu anki belirti', ac: 'Gözünün önündeki işaret sonucu haber veriyor.', gunluk: [['Look at the time! We’re going to miss the bus.', 'Saate bak! Otobüsü kaçıracağız.'], ['She’s going to have a baby in May.', 'Mayısta bebeği olacak.']], kariyer: [['Sales are falling every week. It’s going to be a hard year.', 'Satışlar her hafta düşüyor. Zor bir yıl olacak.']] },
        { ad: 'Plan mı, niyet mi?', ac: 'Randevu ve bilet varsa {-ing} çok doğaldır. Yalnızca karar varsa {going to}. Arada kalan çok cümlede ikisi de olur.', gunluk: [['I’m flying to Rome on Friday. I’ve got the ticket.', 'Cuma günü Roma’ya uçuyorum. Biletim var.'], ['I’m going to visit Rome one day.', 'Bir gün Roma’yı gezeceğim.']], kariyer: [['I’m meeting the client at ten.', 'Onda müşteriyle buluşuyorum.'], ['I’m going to ask her about the price.', 'Ona fiyatı soracağım.']] },
        { ad: 'was going to: olmadı', ac: 'Niyet vardı ya da öyle görünüyordu ama gerçekleşmedi.', gunluk: [['I was going to cook, but we ordered pizza.', 'Yemek yapacaktım ama pizza söyledik.'], ['I thought it was going to snow, but it didn’t.', 'Kar yağacak sandım ama yağmadı.']], kariyer: [['They were going to open a second shop, but they changed their minds.', 'İkinci bir dükkân açacaklardı ama vazgeçtiler.']] }
      ],
      yazim: [
        ['going to → konuşmada “gonna”', 'Şarkılarda ve filmlerde duyarsın. Yazarken going to.']
      ],
      tuzaklar: [
        { yanlis: 'I going to buy a bike.', dogru: 'I’m going to buy a bike.', neden: '“Alacağım” derken kişi bilgisi fiilin sonunda. İngilizcede onu {am} taşır ve düşürülemez.' },
        { yanlis: 'She is going to buying a bike.', dogru: 'She is going to buy a bike.', neden: '{going} zaten {-ing} almış. {to}’dan sonra fiil yalın kalır.' },
        { yanlis: 'What you are going to do?', dogru: 'What are you going to do?', neden: '“Ne yapacaksın?” sırası İngilizceye taşınmaz. {are} öznenin önüne geçer.' },
        { yanlis: 'Look at those clouds! It rains soon.', dogru: 'Look at those clouds! It’s going to rain soon.', neden: 'Yalın biçim iklimi ya da tarifeyi anlatır. Gözünün önündeki belirti {going to} ister.' },
        { yanlis: 'I am going to call you yesterday, but I forgot.', dogru: 'I was going to call you yesterday, but I forgot.', neden: '“Arayacaktım” geçmişte kalmış bir niyet: {was going to}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’m going to learn the guitar.', durum: 'Arkadaşın bunu heyecanla söylüyor. Gitar konusunda durum ne?', secenekTr: true,
        secenek: ['Kararını vermiş, henüz başlamamış.', ['Şu anda gitar öğreniyor.', 'O zaman {I’m learning the guitar} derdi. {going to} işin önünde olduğunu söyler.'], ['Şu anda gitar kursuna yürüyor.', '{going} burada “gitmek” değil. {going to} + fiil: niyet.']],
        tr: 'Gitar öğreneceğim.', neden: '{am going to} + yalın fiil: önceden verilmiş karar.', ipucu: ['{going to} yanında bir yer mi var, bir fiil mi?', 'Fiil varsa niyet anlatılıyor.'] },
      { id: 'n2', tur: 'diz', durum: 'Yeni yıl kararını açıklıyorsun.', tr: 'Bu yıl daha çok yürüyeceğim.', parca: ['I’m', 'going to', 'walk', 'more', 'this year.'], sahte: ['walking'],
        neden: 'Kararını vermişsin, şimdi duyuruyorsun. {going to} arkasından fiil yalın gelir: {walk}.', ipucu: ['{I’m} ile başla.', '{to}’dan sonra fiil hangi biçimde?'] },
      { id: 'n3', tur: 'sec', durum: 'Fırtına var. Bahçedeki ağaç yana yatmış, kökleri görünüyor.', cumle: 'Look at that tree! It ___ down.',
        secenek: ['is going to fall', ['falls', 'Yalın biçim genel bir düzeni anlatır. Burada gözünün önünde bir belirti var.'], ['is going fall', '{going} ile fiil arasında {to} gerekir.']],
        tr: 'Şu ağaca bak! Devrilecek.', neden: 'Belirti ortada: {is going to fall}.', ipucu: ['Ağaç henüz devrilmedi ama ne haber veriyor?', '{is} + {going to} + yalın fiil.'] },
      { id: 'n4', tur: 'yaz', zaman: 'goingTo', kok: 'paint', fiil: 'going to / paint', durum: 'Kapının önünde iki kutu sarı boya duruyor. Kararın belli.', cumle: 'I’ve bought some yellow paint. I ___ the kitchen.', cevap: ['am going to paint'],
        tr: 'Sarı boya aldım. Mutfağı boyayacağım.', neden: 'Boya alınmış, karar verilmiş: {am going to paint}.', ipucu: ['Üç parça: {am}, {going to}, yalın fiil.', '{I} ile hangisi: {am}, {is}, {are}?'] },
      { id: 'n5', tur: 'sec', durum: 'Mağazada ayakkabı denedin, ayağını sıktı.', cumle: 'These shoes hurt. I ___ them.',
        secenek: ['am not going to buy', ['don’t going to buy', 'Bu yapının olumsuzunu {don’t} değil {am not} kurar.'], ['am not going to buying', '{going to} yanında fiil yalın kalır: {buy}.']],
        tr: 'Bu ayakkabılar acıtıyor. Onları almayacağım.', neden: 'Verilmiş kararın olumsuzu: {am not going to}.', ipucu: ['Olumsuzluk hangi parçaya eklenir?', '{am} + {not} + {going to} + yalın fiil.'] },
      { id: 'n6', tur: 'diz', durum: 'Televizyonda bu akşam iyi bir film var.', tr: 'Bu akşam filmi izleyecek misin?', parca: ['Are', 'you', 'going to', 'watch', 'the film', 'tonight?'], sahte: ['Do'],
        neden: 'Niyet sorusunda {Are} öznenin önüne geçer.', ipucu: ['Soruyu {Do} mu kurar, {Are} mı?', '{going to} yanında yalın fiil.'] },
      { id: 'n7', tur: 'yaz', zaman: 'goingTo', kok: 'be', fiil: 'going to / be', durum: 'Trafik durmuş, toplantıya beş dakika var.', cumle: 'Look at this traffic! We ___ late.', cevap: ['are going to be'],
        tr: 'Şu trafiğe bak! Geç kalacağız.', neden: 'Şu anki trafik sonucu gösteriyor: {are going to be}.', ipucu: ['{late} bir sıfat, önüne {be} ister.', '{We} + {are} + {going to} + {be}.'] },
      { id: 'n8', tur: 'sec', durum: 'Dün gece aramaya niyetlenmiştin ama telefonunun şarjı bitti.', cumle: 'I ___ you last night, but my phone died.',
        secenek: ['was going to call', ['am going to call', '{last night} geçmişte. Olmamış niyet {was going to} ister.'], ['was going call', '{going} ile fiil arasında {to} gerekir.']],
        tr: 'Dün gece seni arayacaktım ama telefonumun şarjı bitti.', neden: '“Arayacaktım” derken niyet vardı ama iş olmadı. Geçmişte kalan niyet {was going to} ile anlatılır.', ipucu: ['Niyet ne zamandı? Gerçekleşti mi?', '“-ecektim” = {was going to}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'goingTo', kok: 'wash', fiil: 'going to / wash', durum: 'Nora arabanın hâline gülüyor. Sen zaten karar vermiştin.', diyalog: [['Nora', 'Your car is very dirty!'], ['Sen', 'I know. I ___ it this afternoon.']], cevap: ['am going to wash'],
        tani: { 'will wash': '{will} o anda verdiğin kararı söylerdi. {I know} dedin, karar önceden verilmiş: {am going to wash}.' },
        tr: 'Biliyorum. Bu öğleden sonra yıkayacağım.', neden: '{I know}: karar önceden verilmiş. {am going to}.', ipucu: ['Kararı şimdi mi verdin, önceden mi?'] },
      { id: 'o2', tur: 'yaz', zaman: 'goingTo', kok: 'do', fiil: 'you / going to / do', durum: 'Ece beklenmedik bir para kazandı. Niyetini sor.', diyalog: [['Ece', 'I’ve won a thousand pounds!'], ['Sen', 'Wow! What ___ with it?'], ['Ece', 'I’m going to buy a bike.']], cevap: ['are you going to do'],
        tr: 'Vay! Onunla ne yapacaksın?', neden: 'Ece’nin cevabı {going to} ile. Soruda {are} öne geçer.', ipucu: ['“Yapmak” fiili sonda: {do}.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'İki arkadaş cumartesi planını farklı söyledi. Sam’le gerçekten sözleştiler.', diyalog: [['Kerem', 'I’m meeting Sam on Saturday.'], ['Mina', 'I’m going to meet Sam on Saturday.']],
        secenek: ['İkisi de doğru. Kerem’inki randevunun ayarlandığını biraz daha çok duyuruyor.', ['Yalnızca Kerem’inki. Kişisel planlarda {going to} kullanılmaz.', '{going to} planlar için de kullanılır; kararını öne çıkarır.'], ['Yalnızca Mina’nınki. {-ing} yalnızca şu anı anlatır.', '{on Saturday} ile {-ing} geleceği anlatır. Ünite 19’da gördün.']],
        tr: 'Cumartesi Sam’le buluşacağım.', neden: 'Ayarlanmış planda ikisi de olur. Yalnızca niyet varsa {going to} daha uygundur.', ipucu: ['Ünite 19’u hatırla: ayarlanmış plan hangi biçimleri alıyordu?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora bir karar aldı. Sen de iki kararını, artık yapmayacağın bir şeyi ve yapacakken vazgeçtiğin bir şeyi anlat.', diyalog: [['Nora', 'I’m going to spend less time on my phone.'], ['Sen', '...']],
        olcut: ['{going to} yanında fiil yalın.', '{I’m not going to} ile bir cümlem var.', '{I was going to ..., but ...} ile bir cümlem var.'], ornek: 'Good idea! I’m going to read more. I’m going to go to bed earlier, too. I’m not going to work at weekends. I was going to join a gym, but it was too expensive.' },
      { id: 'o5', tur: 'sec', durum: 'Kerem’in yüzü bembeyaz, duvara tutunuyor.', diyalog: [['Ece', 'What’s wrong with Kerem?'], ['Sen', 'I think he ___. Get a chair!']],
        secenek: ['is going to faint', ['faints', 'Yalın biçim alışkanlık anlatır. Burada gözünün önünde bir belirti var.'], ['going to faint', '{is} eksik. {going to} tek başına kimin bayılacağını söyleyemez.']],
        tr: 'Sanırım bayılacak. Bir sandalye getir!', neden: 'Yüzünün rengi haber veriyor: {is going to faint}.', ipucu: ['Belirti şu anda, olay birazdan.'] },
      { id: 'o6', tur: 'yaz', zaman: 'goingTo', kok: 'buy', fiil: 'was / going to / buy', durum: 'Biletleri alacaktın ama site açılmadı.', diyalog: [['Sam', 'Did you get the tickets?'], ['Sen', 'Sorry! I ___ them, but the website wasn’t working.']], cevap: ['was going to buy'],
        tr: 'Kusura bakma! Onları alacaktım ama site çalışmıyordu.', neden: 'Geçmişte kalmış, gerçekleşmemiş niyet: {was going to buy}.', ipucu: ['“Alacaktım”: niyet geçmişte kaldı.'] },
      { id: 'o7', tur: 'diz', durum: 'Planın değişti, nedenini anlatıyorsun.', tr: 'Evde kalacaktım ama hava çok güzeldi.', parca: ['I was', 'going to', 'stay', 'at home,', 'but', 'the weather', 'was lovely.'], sahte: ['staying'],
        neden: 'Vazgeçilmiş niyet: {was going to stay}.', ipucu: ['{going to} yanında {stay} mi, {staying} mi?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Önümüzdeki üç ay için kararlarını söyle: neleri yapacaksın, neyi artık yapmayacaksın? En az birinin nasıl başlayacağını da anlat.',
        olcut: ['Hepsi gerçekten verdiğim kararlar.', 'Bir {not going to} cümlem var.', 'Randevusu ya da bileti hazır olanı {-ing} ile de söylemeyi denedim.'], ornek: 'I’m going to finish my online course. I’m going to cook at home more often. I’m not going to buy any new clothes. I’m going to paint my bedroom. I’m starting next Saturday, and my brother is helping me.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Pencereden, odadan ya da bir fotoğraftan üç belirti bul ve ne olacağını söyle. Sonra bir arkadaşının ne yapmasını beklediğini tahmin et ve nedenini anlat.', kariyer: 'İşindeki verilere ya da gidişe bak: üç belirti bul ve ne olacağını söyle. Sonra ekibin buna karşı ne yapacağını anlat.',
        olcut: ['Önce belirtiyi, sonra sonucu söyledim.', 'Tahminlerim şu an görülen bir şeye dayanıyor.', 'Niyet cümlem de var.'], ornek: 'The printer is making a strange noise. It’s going to stop soon. We have only two days, and there are fifty pages. We’re going to be late. So we’re going to ask for help.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Olmayan planların listesini yap: bu yıl yapacaktın ama yapmadığın üç şey ve nedenleri. Biri için yeni bir karar ver.',
        olcut: ['{was/were going to} + yalın fiil.', 'Nedenleri {but} ile past simple.', 'Yeni kararım {am going to} ile.'], ornek: 'I was going to learn Spanish, but I didn’t have time. We were going to visit Kars, but the trains were full. I was going to write to my old teacher, but I lost the address. I’m going to look for it tonight.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda, dizilerde ve oyunlarda {gonna} çok geçer. Bir örnek bul (yalnızca kısa parçayı not et), {going to} ile yeniden yaz. Niyet mi, belirti mi anlatıyor?',
        olcut: ['Kısa bir gerçek parça buldum.', '{gonna} yerine {going to} yazdım; {am/is/are} düşmüşse ekledim.', 'Aynı kalıpla kendi cümlemi kurdum.'], ornek: 'It’s gonna be OK. → It’s going to be OK. This is a prediction. My sentence: The sky is clear, so it’s going to be a lovely day.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Slow down! You ___ that dog!', secenek: ['are going to hit', ['hit', 'Yalın biçim uyarı anlamı taşımaz. Belirti gözünün önünde.'], ['are going hit', '{going} ile fiil arasında {to} gerekir.'], ['going to hit', '{are} eksik.']], tr: 'Yavaşla! Şu köpeğe çarpacaksın!', neden: 'Şu anki gidiş sonucu gösteriyor: {are going to hit}.' },
      { id: 'h2', tur: 'yaz', zaman: 'goingTo', kok: 'sell', fiil: 'going to / sell', cumle: 'My parents have decided. They ___ their house.', cevap: ['are going to sell'], tr: 'Annemle babam karar verdi. Evlerini satacaklar.', neden: '{have decided}: karar verilmiş. {are going to sell}.' },
      { id: 'h3', tur: 'sec', cumle: 'What ___ at the party?', secenek: ['are you going to wear', ['you are going to wear', 'Bu düz cümle sırası. Soruda {are} öne geçer.'], ['do you going to wear', 'Soruyu {do} değil {are} kurar.'], ['are you going to wearing', '{going to} yanında fiil yalın kalır: {wear}.']], tr: 'Partide ne giyeceksin?', neden: 'Niyet sorusu: {are} + özne + {going to} + yalın fiil.' },
      { id: 'h4', tur: 'yaz', zaman: 'goingTo', kok: 'tell', fiil: 'not / going to / tell', cumle: 'It’s a surprise, so I ___ anyone.', cevap: ['am not going to tell'], tr: 'Bu bir sürpriz, o yüzden kimseye söylemeyeceğim.', neden: 'Verilmiş karar, olumsuz: {am not going to tell}.' },
      { id: 'h5', tur: 'sec', cumle: 'We ___ a taxi, but then the bus came.', secenek: ['were going to take', ['are going to take', '{came} geçmişte. Vazgeçilmiş niyet {were going to} ister.'], ['was going to take', '{We} ile {was} değil {were} gelir.'], ['were going to took', '{going to} yanında fiil yalın kalır: {take}.']], tr: 'Taksiye binecektik ama sonra otobüs geldi.', neden: 'Gerçekleşmemiş niyet: {were going to take}.' },
      { id: 'h6', tur: 'diz', tr: 'Ona ne söyleyeceksin?', parca: ['What', 'are', 'you', 'going to', 'tell', 'her?'], sahte: ['do'], neden: 'Soruda {are} öznenin önüne geçer; fiil {going to}’dan sonra yalın.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'goingTo', kok: x.e.f, fiil: 'going to / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.', cevap: [x.k.be + ' going to ' + x.e.f], tr: x.z[1] + ' ' + kisi(x) + O.tr.gelecek(x.e, x.k.k) + '.', neden: 'Verilmiş karar: {' + x.k.be + '} + {going to} + yalın fiil.' };
      },
      function () {
        var x = kur(), yanlisBe = x.k.be === 'is' ? 'are' : 'is';
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.',
          secenek: [x.k.be + ' going to ' + x.e.f, ['going to ' + x.e.f, '{' + x.k.be + '} eksik.'], [x.k.be + ' going to ' + x.ing, '{going to} yanında fiil yalın kalır: {' + x.e.f + '}.'], [yanlisBe + ' going to ' + x.e.f, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.k.be + '} uyar.']],
          tr: x.z[1] + ' ' + kisi(x) + O.tr.gelecek(x.e, x.k.k) + '.', neden: 'Niyet: {' + x.k.be + ' going to} + {' + x.e.f + '}.' };
      },
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'goingTo', kok: x.e.f, fiil: 'not / going to / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.', cevap: [(x.k.be === 'am' ? 'am not' : x.k.be + 'n’t') + ' going to ' + x.e.f], tr: x.z[1] + ' ' + kisi(x) + O.tr.gelecekDegil(x.e, x.k.k) + '.', neden: 'Kararın olumsuzu: {' + (x.k.be === 'am' ? 'am not' : x.k.be + 'n’t') + ' going to} + yalın fiil.' };
      }
    ]
  });
})();
