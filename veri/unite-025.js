/* Ünite 25: when I do, when I've done; if ve when */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  function kur() { var k = R.sec(O.kisiler), e = O.eylem(); return { k: k, e: e, simdi: k.uc ? T.dil.ekS(e.f) : e.f, v3: T.dil.v3(e.f), hv: k.uc ? 'has' : 'have', ad: /^(My|We)\b/.test(k.en) ? k.en.charAt(0).toLowerCase() + k.en.slice(1) : k.en }; }
  function kisi(x) { return x.k.k ? '' : (x.k.trK || x.k.tr) + ' '; }
  /* temizlerse, yıkarsam, yazarsak */
  function rsa(x) { var g = x.e.g, a = 'aıou'.indexOf(g.match(/[aıoueiöü]/g).pop()) > -1 ? 'a' : 'e'; return x.e.trOn + ' ' + g + 's' + a + (x.k.k === 'ben' ? 'm' : x.k.k === 'biz' ? 'k' : ''); }
  /* temizleyince, yıkayınca */
  function ince(e) { var k = e.kok.replace(/et$/, 'ed'), u = k.match(/[aıoueiöü]/g).pop(), d = 'aı'.indexOf(u) > -1 ? 'ı' : 'ei'.indexOf(u) > -1 ? 'i' : 'ou'.indexOf(u) > -1 ? 'u' : 'ü', a = 'aıou'.indexOf(u) > -1 ? 'a' : 'e'; return e.trOn + ' ' + k + (/[aıoueiöü]$/.test(k) ? 'y' : '') + d + 'nc' + a; }

  T.unite({
    no: 25,
    slogan: 'will bir kez yeter',
    kesif: {
      tur: 'tablo',
      giris: 'Cümlenin iki yarısı da gelecekte. Bağlacı ve olayı değiştir. {will} hangi yarıda kalıyor, hangisine hiç girmiyor?',
      gruplar: [['Bağlaç', ['when', 'if', 'before', 'until']], ['Olay', ['Ece gelir', 'Yağmur durur']]],
      kur: function (s) {
        var o = [['Ece ', 'arrives'], ['the rain ', 'stops']][s[1]], ana = ['I’ll call you ', 'I’ll call you ', 'I’ll finish this ', 'I’ll wait here '][s[0]], b = ['when ', 'if ', 'before ', 'until '][s[0]];
        var tr = [['Ece gelince seni ararım.', 'Yağmur durunca seni ararım.'], ['Ece gelirse seni ararım.', 'Yağmur durursa seni ararım.'], ['Ece gelmeden önce bunu bitiririm.', 'Yağmur durmadan önce bunu bitiririm.'], ['Ece gelene kadar burada beklerim.', 'Yağmur durana kadar burada beklerim.']][s[0]][s[1]];
        return { durum: 'İki olay da henüz olmadı.', parca: [[ana.slice(0, 4), 'p-be'], ana.slice(4) + b + o[0], [o[1], 'p-s'], '.'], tr: tr };
      },
      sonuc: 'Ana yarıda {will} var. {when, if, before, until} ile başlayan yarıda ise olay gelecekte olsa bile **present** kaldı: {arrives, stops}. Gelecek bilgisini ana cümle zaten taşıyor.'
    },
    ogren: {
      sezdir: '“Eve varınca ararım.” Türkçede “varınca” zaman taşımaz; geleceği “ararım” söyler. İngilizce de aynı tutumlulukta: {I’ll call you when I get home.} {will} bir kez söylendi, yeter.',
      mantik: [
        '{when, before, after, while, until, as soon as} ve {if} ile başlayan yan cümlede gelecek için {will} kullanılmaz; **present** gelir. {will} ana cümlede kalır.',
        'Birinci iş bitmeden ikincisi başlamıyorsa yan cümlede {have done} de olur: {I’ll call you when I’ve finished.} İkisi aynı anda oluyorsa olmaz: {When I see Ece, I’ll ask her.}'
      ],
      kurulum: [
        ['when ...', 'I’ll tell her when I see her.', 'kesin olacak, zamanı belli değil'],
        ['if ...', 'If it rains, we’ll stay at home.', 'belki olacak, belki olmayacak'],
        ['Önce bitsin', 'Wait until I’ve parked the car.', 'have done: biri bitince öteki'],
        ['Yan cümle başta', 'When I get home, I’ll call you.', 'arada virgül']
      ],
      kullanim: [
        { ad: 'when, as soon as, before, until', ac: 'Hepsinden sonra present. {as soon as}: “-er -mez”.', gunluk: [['I’ll text you as soon as the plane lands.', 'Uçak iner inmez sana yazarım.'], ['Don’t start until I come back.', 'Ben dönene kadar başlamayın.']], kariyer: [['I’ll send the form before I leave the office.', 'Formu ofisten çıkmadan önce gönderirim.']] },
        { ad: 'Biri bitince öteki: have done', ac: 'Çoğu yerde present simple da olur, {have done} “tamamlanınca” fikrini öne çıkarır.', gunluk: [['Can I use the iron when you’ve finished?', 'Sen bitirince ütüyü kullanabilir miyim?'], ['You’ll feel better after you’ve slept. / after you sleep.', 'Uyuduktan sonra daha iyi hissedersin. (İkisi de olur.)']], kariyer: [['We’ll decide after we’ve seen the numbers.', 'Sayıları gördükten sonra karar vereceğiz.']] },
        { ad: 'if mi, when mi?', ac: 'Olup olmayacağı belli değilse {if}, olacağı kesinse {when}.', gunluk: [['If I see Sam, I’ll tell him.', 'Sam’i görürsem söylerim. (Belki görürüm.)'], ['When I see Sam, I’ll tell him.', 'Sam’i görünce söylerim. (Göreceğim kesin.)']], kariyer: [['If the client says yes, we’ll start on Monday.', 'Müşteri kabul ederse pazartesi başlarız.']] },
        { ad: 'Ana cümle emir ya da going to olabilir', ac: 'Yan cümle yine present.', gunluk: [['Turn off the lights when you go out.', 'Çıkarken ışıkları kapat.']], kariyer: [['Who’s going to answer the phone while the boss is away?', 'Patron yokken telefonlara kim bakacak?']] }
      ],
      yazim: [
        ['When I get home, I’ll call you.', 'Yan cümle başta: virgül var.'],
        ['I’ll call you when I get home.', 'Yan cümle sonda: virgül yok.']
      ],
      tuzaklar: [
        { yanlis: 'I’ll call you when I will get home.', dogru: 'I’ll call you when I get home.', neden: 'Varış da gelecekte, bu yüzden iki yere de {will} koymak mantıklı gelir. İngilizce geleceği yalnızca ana cümlede söyler.' },
        { yanlis: 'If it will rain, we’ll stay at home.', dogru: 'If it rains, we’ll stay at home.', neden: '{if} yarısında da kural aynı: present. “Yağarsa” derken biz de “yağacaksa” demiyoruz.' },
        { yanlis: 'When I’m late tonight, don’t wait for me.', dogru: 'If I’m late tonight, don’t wait for me.', neden: 'Geç kalman kesin değil, bir olasılık. Olasılık {if} ister. {when} “geç kalacağım, orası kesin” der.' },
        { yanlis: 'Wait until I will finish.', dogru: 'Wait until I finish.', neden: '{until} de aynı ailede. {until I’ve finished} de olur, ama {will} olmaz.' },
        { yanlis: 'I’ll tell Ece when I’ve seen her at the party.', dogru: 'I’ll tell Ece when I see her at the party.', neden: 'Görmek ve söylemek aynı anda oluyor. {have done} yalnızca biri bitip öteki başlayınca uygundur.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’ll text you as soon as I land.', durum: 'Uçağa binmek üzere olan arkadaşın bunu söylüyor. Mesaj ne zaman gelecek?', secenekTr: true,
        secenek: ['Uçak iner inmez.', ['Uçağa binince.', '{land} “inmek” demek. Binmek {get on} olurdu.'], ['Uçak inmeden biraz önce.', 'O zaman {just before I land} derdi. {as soon as} “-er -mez”.']],
        tr: 'İner inmez sana yazarım.', neden: '{as soon as} + present: {I land}. Olay gelecekte.', ipucu: ['{as soon as}: hemen ardından.', '{land}: tekerlekler yere değiyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Yola çıkıyorsun, annen merak ediyor.', cumle: 'I’ll call you when I ___ there.',
        secenek: ['get', ['will get', 'Gelecek bilgisini {I’ll call} taşıyor. {when} yarısında {will} kullanılmaz.'], ['got', 'Varış henüz olmadı. {when} yarısında present gelir.']],
        tr: 'Oraya varınca seni ararım.', neden: 'Varış da gelecekte, ama {when} yarısı present alır: {when I get}. Geleceği {I’ll call} söyledi.', ipucu: ['{will} cümlede kaç kez söylenir?', '“Varınca” da Türkçede zaman taşımaz.'] },
      { id: 'n3', tur: 'diz', durum: 'Hafta sonu pikniği konuşuyorsunuz. Hava kararsız.', tr: 'Yağmur yağarsa evde kalırız.', parca: ['If', 'it rains,', 'we’ll', 'stay', 'at home.'], sahte: ['will rain,'], 
        neden: 'Belirsiz olay {if} + present, sonucu {will}: {If it rains, we’ll stay}.', ipucu: ['Yağmur kesin mi, belki mi?', '{if} yarısında {will} yok.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'come', durum: 'Markete giriyorsun, çocuğunu arkadaşına emanet ettin.', cumle: 'Please stay with him until I ___ back.', cevap: ['come', 'have come', 'am'],
        kural: '{until} yarısında {will} yok, present var.',
        tr: 'Lütfen ben dönene kadar onunla kal.', neden: '{until} da aynı ailede: dönüş gelecekte olsa bile {until I come back}.', ipucu: ['{until} hangi ailedendi?', '{I} ile yalın biçim.'] },
      { id: 'n5', tur: 'sec', durum: 'Deniz’i bugün görüp görmeyeceğin belli değil.', cumle: '___ I see Deniz today, I’ll give him your message.',
        secenek: ['If', ['When', '{When} onu kesin göreceğini söyler. Göreceğin belli değil: {If}.'], ['Until', '{Until} “-ene kadar” demek; bu cümlede anlam kurmaz.']],
        tr: 'Bugün Deniz’i görürsem mesajını iletirim.', neden: 'Görüp görmeyeceğin belli değil. Olasılık bildiren bağlaç {if}.', ipucu: ['Göreceğin kesin mi?', '“Görürsem” mi, “görünce” mi?'] },
      { id: 'n6', tur: 'diz', durum: 'Kardeşin fırına saldırmak üzere.', tr: 'Hazır olunca sana bir dilim veririm.', parca: ['I’ll', 'give you', 'a slice', 'when', 'it’s', 'ready.'], sahte: ['it’ll be'], alternatif: ['When it’s ready I’ll give you a slice'],
        neden: '{when it’s ready}: gelecekte, ama present.', ipucu: ['Hazır olması gelecekte. {when} yarısı hangi zamanı alır?', '{ready} sıfat: {be} gerekir.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'miss', fiil: 'will / miss', durum: 'Durağa koşuyorsunuz.', cumle: 'If we don’t hurry, we ___ the bus.', cevap: ['will miss', 'are going to miss'],
        kural: '{if} yarısında present var. Geleceği bu yarı taşıyor: {will}.',
        tr: 'Acele etmezsek otobüsü kaçıracağız.', neden: '{if} yarısı present kaldı, geleceği ana yarı taşıyor: {we’ll miss}.', ipucu: ['Bu yarı {if} yarısı mı, ana yarı mı?', 'Gelecek bilgisi bir yerde söylenmeli.'] },
      { id: 'n8', tur: 'sec', durum: 'Fotokopi makinesi meşgul. Sırada sen varsın.', cumle: 'Can I use the machine when you ___ with it?',
        secenek: ['have finished', ['will finish', '{when} yarısında {will} kullanılmaz.'], ['finishing', '{-ing} tek başına yüklem olmaz.']],
        tr: 'İşiniz bitince makineyi kullanabilir miyim?', neden: 'Önce onun işi bitecek: {when you’ve finished}.', ipucu: ['Biri bitmeden öteki başlamıyor.', '{have} + üçüncü biçim.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'see', durum: 'Nora, Mina’ya selam göndermek istiyor. Bu akşam Mina’yla kesin buluşacaksın.', diyalog: [['Nora', 'Say hello to Mina for me!'], ['Sen', 'Sure. I’ll tell her when I ___ her tonight.']], cevap: ['see'],
        tani: { 'will see': 'Buluşma gelecekte, ama {when} yarısında {will} kullanılmaz: {see}.', 'have seen': 'Görmek ve söylemek aynı anda olacak. {have seen} biri bittikten sonra ötekini anlatır: {see}.' },
        tr: 'Tabii. Bu akşam onu görünce söylerim.', neden: '{when} + present; iki olay aynı anda: {when I see her}.', ipucu: ['Geleceği {I’ll tell} zaten söyledi.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'you / will / do', durum: 'Sam bir iş başvurusunun sonucunu bekliyor. Olumsuz olasılığı sor.', diyalog: [['Sen', 'What ___ if they say no?'], ['Sam', 'I’ll look for something else.']], cevap: ['will you do', 'are you going to do'],
        tr: 'Hayır derlerse ne yapacaksın?', neden: 'Ana yarı soru: {What will you do}. {if} yarısı present.', ipucu: ['Sam {I’ll look} ile cevap veriyor.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Babaları bu akşam Kars’tan geliyor, bileti çoktan alınmış. İki kardeş konuşuyor.', diyalog: [['Kerem', 'If Dad arrives, we’ll have dinner.'], ['Mina', 'When Dad arrives, we’ll have dinner.']],
        secenek: ['Mina’nınki uygun. Geleceği kesin, yalnızca zamanı bekleniyor.', ['Kerem’inki uygun. Gelecekteki her olay {if} ister.', '{if} “belki gelir, belki gelmez” der. Babanın bileti alınmış, yolda.'], ['İkisi aynı şeyi söylüyor.', '{if} olasılık, {when} kesinlik bildirir. Kerem’in cümlesi babanın gelmeyebileceğini düşündürür.']],
        tr: 'Babam gelince yemek yeriz.', neden: 'Olacağı kesinse {when}, belli değilse {if}.', ipucu: ['“Gelirse” mi dersin, “gelince” mi?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora emeklilik hayalini anlattı. Sen de iki kesin gelişmeden sonra ({when}) ve iki olasılıkta ({if}) ne yapacağını anlat.', diyalog: [['Nora', 'When I retire, I’ll move to a small island!'], ['Sen', '...']],
        olcut: ['{when} ve {if} yarılarında {will} yok.', 'Ana yarılarda {will} ya da {going to} var.', 'Kesin ile olası olanı doğru ayırdım.'], ornek: 'When the summer comes, I’ll sleep for a week. When I finish this course, I’ll look for a new job. If I find one near the sea, I’ll move there. If I don’t, I’ll visit you on your island!' },
      { id: 'o5', tur: 'sec', durum: 'Rapor bitmeden ofisten çıkmak istemiyorsun.', diyalog: [['Ece', 'Are you coming?'], ['Sen', 'Not yet. I’ll come as soon as I ___ this email.']],
        secenek: ['have sent', ['will send', '{as soon as} da {when} ailesinden. Yanında {will} olmaz.'], ['sending', '{-ing} tek başına yüklem olmaz.']],
        tr: 'Daha değil. Bu e-postayı gönderir göndermez gelirim.', neden: 'Önce gönderme bitecek: {as soon as I’ve sent}. {as soon as I send} de olurdu.', ipucu: ['Biri bitince öteki başlayacak.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'be', durum: 'Bu akşamki maç için bahçeyi hazırladınız. Hava belirsiz.', diyalog: [['Kerem', 'What’s the plan for tonight?'], ['Sen', 'If the weather ___ good, we’ll watch the match outside.']], cevap: ['is'],
        tani: { 'will be': '{if} yarısında {will} kullanılmaz: {If the weather is good}.' },
        tr: 'Hava güzel olursa maçı dışarıda izleriz.', neden: '“Olursa” gelecekten söz ediyor, ama {if} yarısı present alır: {If the weather is good}.', ipucu: ['“Olursa”: {be} fiilinin present biçimi. Özne {it}.'] },
      { id: 'o7', tur: 'diz', durum: 'Oğlun parka çıkmak istiyor, ödevi yarım.', tr: 'Ödevini bitirene kadar dışarı çıkamazsın.', parca: ['You can’t', 'go out', 'until', 'you’ve finished', 'your homework.'], sahte: ['you’ll finish'],
        alternatif: ['Until you’ve finished your homework you can’t go out'],
        neden: 'Önce ödev tamamlanacak, sonra kapı açılacak: {until you’ve finished}.', ipucu: ['Önce ödev bitecek. {until} yanında {will} olur mu?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Bugünün geri kalanını zincir gibi anlat: her cümle bir öncekine {when}, {as soon as}, {before} ya da {after} ile bağlansın.',
        olcut: ['Bağlaçların yanında {will} yok.', 'En az üç farklı bağlaç kullandım.', 'Bir yerde {have done} kullandım.'], ornek: 'When I get home, I’ll make some tea. As soon as I’ve finished it, I’ll start cooking. Before we eat, I’ll call my mother. After we’ve had dinner, we’ll go for a walk. I’ll read until I fall asleep.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir gezi için yedek plan yap. En az üç aksilik düşün (yağmur, kayıp cüzdan, kaçan tren) ve her birinde ne yapacağınızı söyle.', kariyer: 'Bir etkinlik ya da sunum için yedek plan yap. En az üç aksilik düşün (ses gider, konuşmacı gecikir, bağlantı kopar) ve her birinde ne yapacağınızı söyle.',
        olcut: ['Aksilikler {if} + present.', 'Çözümler {we’ll}.', 'Kesin olacak bir adım için {when} kullandım.'], ornek: 'If the sound stops, I’ll speak louder. If the speaker is late, we’ll start with the questions. If we lose the connection, Ece will use her phone. When everyone arrives, we’ll check the names. We’ll relax when it’s over!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Evini bir haftalığına bir arkadaşına bırakıyorsun. Kapıya yapıştıracağın notu yaz: ne zaman ne yapsın, bir sorun olursa ne yapsın?',
        olcut: ['En az iki emir cümlesi {when} ya da {before} ile.', 'En az bir {if} var.', 'Yan cümlelerde {will} yok.'], ornek: 'Turn off the heating when you go out. Please water the plants before you leave on Sunday. If the cat doesn’t eat, call me. If you need anything, ask the neighbour. Don’t open the balcony door until I come back!' },
      { id: 'z4', tur: 'uret', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Uyarılar ve uygulamalar {if} ve {when} ile doludur: {If you delete this file, ...}, {when the light turns green}. İki örnek bul. {if} mi {when} mi seçilmiş, neden? Sonra evindeki bir eşya için kendi uyarını yaz.',
        olcut: ['İki gerçek örnek buldum.', '{if} ile {when} seçiminin nedenini söyledim.', 'Kendi uyarımda {will} doğru yarıda.'], ornek: 'If you delete this app, you’ll lose your data: maybe you will, maybe you won’t delete it. My warning: When the kettle clicks, the water is ready. If you open it too soon, you’ll burn your hand.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Before you ___, try some of this soup.', secenek: ['go', ['will go', '{before} yarısında {will} kullanılmaz.'], ['going', '{-ing} tek başına, {you} ile yüklem olmaz.'], ['went', 'Gidiş henüz olmadı. Present gelir.']], tr: 'Gitmeden önce şu çorbadan biraz tat.', neden: 'Gidiş henüz gelecekte, yine de {before} yarısı present alır: {before you go}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'stop', cumle: 'We’ll drive home when it ___ snowing.', cevap: ['stops', 'has stopped'], tani: { 'will stop': 'Durması gelecekte, ama {when} yarısında {will} yok: {stops}.', stop: 'Zaman doğru. Özne {it}: {stops}.' }, tr: 'Kar durunca eve doğru yola çıkacağız.', neden: '{when} + present: {it stops}. {it has stopped} da olur.' },
      { id: 'h3', tur: 'sec', cumle: 'I might be late tonight. ___ I’m late, start without me.', secenek: ['If', ['When', '{I might be late} kesin değil. Olasılık {if} ister.'], ['Until', '{Until} “-ene kadar” demek.'], ['Before', '{Before} “-meden önce” demek; anlam kurulmaz.']], tr: 'Bu akşam geç kalabilirim. Geç kalırsam bensiz başlayın.', neden: '{I might be late} “belki” diyor. Kesin olmayan olay {if} ile başlar.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'tell', fiil: 'will / tell', cumle: 'If I hear anything, I ___ you.', cevap: ['will tell'], tr: 'Bir şey duyarsam sana söylerim.', neden: '{if} yarısı present: {If I hear}. Geleceği ana yarı taşır: {I’ll tell you}.' },
      { id: 'h5', tur: 'sec', cumle: 'What will you do while the kids ___ at camp?', secenek: ['are', ['will be', '{while} yarısında {will} kullanılmaz.'], ['be', '{the kids} ile {be} çekimlenir: {are}.'], ['were', 'Kamp gelecekte. Present gelir.']], tr: 'Çocuklar kamptayken ne yapacaksın?', neden: 'Kamp gelecekte. {while} da {when} ailesinden, present alır: {while the kids are}.' },
      { id: 'h6', tur: 'diz', tr: 'Karar verince bana haber ver.', parca: ['Let me', 'know', 'when', 'you’ve decided.'], sahte: ['you’ll decide.'], alternatif: ['When you’ve decided let me know'], neden: 'Önce karar tamamlanacak: {when you’ve decided}.' }
    ],

    uret: [
      function () {
        var x = kur(), t = {};
        t['will ' + x.e.f] = '{if} yarısında {will} kullanılmaz: {' + x.simdi + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, tani: t, cumle: 'If ' + x.ad + ' ___ ' + x.e.son + ' tomorrow, I’ll be very happy.', cevap: [x.simdi], tr: 'Yarın ' + kisi(x) + rsa(x) + ' çok sevinirim.', neden: '{if} + present, ana yarıda {will}: {' + x.simdi + '}.' };
      },
      function () {
        var x = kur(), t = {};
        t['will ' + x.e.f] = '{when} yarısında {will} kullanılmaz. Geleceği ana cümle taşıyor.';
        return { tur: 'yaz', zaman: 'kalip', kok: x.e.f, fiil: 'have / ' + x.e.f, tani: t, cumle: 'We’ll have a break when ' + x.ad + ' ___ ' + x.e.son + '.', cevap: [x.hv + ' ' + x.v3, x.simdi], tr: O.bas(kisi(x) + ince(x.e)) + ' mola vereceğiz.', neden: 'Önce bu iş bitecek, sonra mola: {when ... ' + x.hv + ' ' + x.v3 + '}.' };
      },
      function () {
        var x = kur(), b = ['when'];
        return { tur: 'sec', cumle: 'I’ll call you ' + b[0] + ' ' + x.ad + ' ___ ' + x.e.son + '.',
          secenek: [x.hv + ' ' + x.v3, ['will ' + x.e.f, '{' + b[0] + '} yarısında {will} kullanılmaz. Geleceği {I’ll call} söylüyor.'], ['will have ' + x.v3, 'Burada da {will} fazla: {' + x.hv + ' ' + x.v3 + '} yeter.'], [T.dil.ing(x.e.f), '{-ing} tek başına yüklem olmaz.']],
          tr: O.bas(kisi(x) + ince(x.e)) + ' seni ararım.', neden: '{' + b[0] + '} + present ya da {have done}; {will} yalnızca ana cümlede.' };
      }
    ]
  });
})();
