/* Ünite 12: for ve since; when ... ? ve how long ... ? */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  var MIKTAR = [['two hours', 'iki saattir'], ['ten minutes', 'on dakikadır'], ['three weeks', 'üç haftadır'], ['a long time', 'uzun zamandır'], ['six months', 'altı aydır']];
  var NOKTA = [['Monday', 'pazartesiden beri'], ['nine o’clock', 'saat dokuzdan beri'], ['last summer', 'geçen yazdan beri'], ['lunchtime', 'öğleden beri'], ['2021', '2021’den beri']];

  T.unite({
    no: 12,
    slogan: 'Miktar mı, başlangıç mı?',
    kesif: {
      tur: 'sinif',
      giris: 'Her ifadeye bak: bu bir **miktar** mı (cetvelle ölçülür), yoksa bir **başlangıç noktası** mı (takvimde işaretlenir)?',
      soru: 'for mu, since mi?',
      etiketler: [['for', 'Miktar'], ['since', 'Başlangıç']],
      maddeler: [
        { f: 'two hours', tr: 'iki saat', k: 'for', cumle: 'I’ve been here for two hours.', ipucu: 'Takvimde “iki saat” diye bir an yok. Bu bir uzunluk.' },
        { f: 'Monday', tr: 'pazartesi', k: 'since', cumle: 'I’ve been here since Monday.', ipucu: 'Pazartesi bir uzunluk mu, takvimde bir yer mi?' },
        { f: 'ten years', tr: 'on yıl', k: 'for', cumle: 'I’ve lived here for ten years.', ipucu: 'On yıl ölçülür. Hangi gün başladığını söylemez.' },
        { f: '2015', tr: '2015 yılı', k: 'since', cumle: 'I’ve lived here since 2015.', ipucu: 'Takvimde parmağını koyabileceğin bir yer.' },
        { f: 'a long time', tr: 'uzun zaman', k: 'for', cumle: 'I’ve known Ece for a long time.', ipucu: 'Belirsiz de olsa bir uzunluk.' },
        { f: 'I was six', tr: 'altı yaşındaydım', k: 'since', cumle: 'I’ve known Ece since I was six.', ipucu: 'Tanışıklığın nerede başladığını gösteriyor.' }
      ],
      sonuc: '{for} ölçer: {for two hours, for ten years}. {since} başlangıcı gösterir: {since Monday, since I was six}. Aynı süre iki yoldan da söylenebilir.'
    },
    ogren: {
      sezdir: '“Üç gündür” ile “pazartesiden beri” aynı bekleyişi anlatabilir. Türkçede bunun için iki ayrı ek var. İngilizcede de iki ayrı kelime: {for three days} bir cetvel, {since Monday} takvime batırılmış bir iğne.',
      mantik: [
        '{for} + ne kadar: {two hours, a week, years}. {since} + ne zamandan beri: {8 o’clock, May, 2010, I got up}. {since}’ten sonra bir cümle gelirse o cümle past simple olur: {since I arrived}.',
        '{How long ... ?} süre sorar ve present perfect ister. {When ... ?} bir anı sorar ve past simple ister. Cevapları da ayrıdır: {For two hours.} / {Two hours ago.}'
      ],
      kurulum: [
        ['for', 'for two hours / for a week / for years', 'ölçülen uzunluk'],
        ['since', 'since 8 o’clock / since May / since I got up', 'başlangıç noktası'],
        ['How long?', 'How long has it been raining? For an hour.', 'present perfect'],
        ['When?', 'When did it start raining? An hour ago.', 'past simple']
      ],
      kullanim: [
        { ad: 'for: ne kadar?', ac: 'Saat, gün, hafta, yıl; {a long time, ages}.', gunluk: [['We’ve been on the road for six hours.', 'Altı saattir yoldayız.']], kariyer: [['The office has been closed for a week.', 'Ofis bir haftadır kapalı.']] },
        { ad: 'since: ne zamandan beri?', ac: 'Saat, gün, ay, yıl ya da bir olay.', gunluk: [['I haven’t eaten since breakfast.', 'Kahvaltıdan beri bir şey yemedim.'], ['She’s been happier since she moved.', 'Taşındığından beri daha mutlu.']], kariyer: [['Sales have doubled since January.', 'Satışlar ocaktan beri ikiye katlandı.'], ['He’s changed a lot since he became manager.', 'Müdür olduğundan beri çok değişti.']] },
        { ad: 'When mi, How long mi?', ac: '{ago} geriye sayar ve past simple ile gelir.', gunluk: [['When did you meet? We met ten years ago.', 'Ne zaman tanıştınız? On yıl önce.'], ['How long have you known each other? For ten years.', 'Birbirinizi ne zamandır tanıyorsunuz? On yıldır.']], kariyer: [['When did the meeting start? Half an hour ago.', 'Toplantı ne zaman başladı? Yarım saat önce.']] },
        { ad: 'for ne zaman düşer?', ac: '{all day, all my life} önünde {for} kullanılmaz. Olumlu cümlede süreden önce düşebilir. Olumsuzda ise kalır; yerine {in} de gelebilir.', gunluk: [['I’ve known him all my life.', 'Onu bütün hayatım boyunca tanıdım.'], ['We’ve been married (for) ten years.', 'On yıldır evliyiz. (for düşebilir.)']], kariyer: [['I haven’t had a day off for a month. / ... in a month.', 'Bir aydır izin yapmadım. (İkisi de olur.)']] },
        { ad: 'It’s two years since ...', ac: 'Son seferden bugüne geçen zamanı sayar. {It’s been two years since} de denir.', gunluk: [['It’s two years since I last saw the sea.', 'Denizi son göreli iki yıl oldu.']], kariyer: [['It’s a month since we sent the offer.', 'Teklifi göndereli bir ay oldu.']] }
      ],
      yazim: [],
      tuzaklar: [
        { yanlis: 'I’ve lived here since ten years.', dogru: 'I’ve lived here for ten years.', neden: '“On yıldan beri” de deriz, bu yüzden {since} akla gelir. İngilizcede on yıl bir miktardır: {for}.' },
        { yanlis: 'I’ve been working for all day.', dogru: 'I’ve been working all day.', neden: '{all day} zaten bütün süreyi kaplıyor. Önüne ikinci bir ölçü kelimesi gelmez.' },
        { yanlis: 'When have you started?', dogru: 'When did you start?', neden: '{When} takvimde tek bir an sorar. O an bitmiştir: past simple.' },
        { yanlis: 'I started two hours before.', dogru: 'I started two hours ago.', neden: '“İki saat önce” derken **şu andan** geriye sayıyoruz. Bunun kelimesi {ago}.' },
        { yanlis: 'I’ve been tired since I have arrived.', dogru: 'I’ve been tired since I arrived.', neden: 'Yorgunluk sürüyor: {have been}. Varış ise tek bir an, başlangıç noktası: {arrived}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'It’s been snowing since lunchtime.', durum: 'Akşam saat altı. Telefonda bunu duydun. Orada hava nasıl?', secenekTr: true,
        secenek: ['Kar öğlen başlamış, hâlâ yağıyor.', ['Kar öğlen yağmış, sonra durmuş.', 'O zaman {It snowed at lunchtime} denirdi. {since} bugüne, şu ana kadar uzanır.'], ['Öğleye kadar yağmış.', 'O zaman {until lunchtime} denirdi. {since} bitişi değil başlangıcı gösterir.']],
        tr: 'Öğleden beri kar yağıyor.', neden: '{since} + başlangıç noktası; {has been snowing} şu ana kadar.', ipucu: ['{since} neyi gösteriyordu: başı mı, sonu mu?', '{It’s been} = {It has been}: şu ana kadar.'] },
      { id: 'n2', tur: 'sec', durum: 'Uzun bir yolculuktasınız, direksiyon sende.', cumle: 'We’ve been driving ___ six hours. Let’s stop.',
        secenek: ['for', ['since', '{since} bir başlangıç noktası ister: {since six o’clock}. {six hours} ise bir miktar.'], ['ago', '{ago} süreden sonra ve past simple ile gelir: {We left six hours ago}.']],
        tr: 'Altı saattir araba kullanıyoruz. Duralım.', neden: '{six hours} ölçülen bir uzunluk: {for}.', ipucu: ['{six hours}: saat kaçta mı, kaç saat mi?', 'Uzunluk ölçen kelime hangisi?'] },
      { id: 'n3', tur: 'sec', durum: 'Öğleden sonra dört. Karnın gurulduyor.', cumle: 'I haven’t eaten anything ___ breakfast.',
        secenek: ['since', ['for', '{for} bir uzunluk ister: {for eight hours}. Kahvaltı ise sabahki bir an.'], ['ago', '{ago} bir süreden sonra gelir ve geriye sayar.']],
        tr: 'Kahvaltıdan beri hiçbir şey yemedim.', neden: 'Kahvaltı bir başlangıç noktası: {since}.', ipucu: ['Kahvaltı bir uzunluk mu, günün bir noktası mı?', '“-den beri” hangisi?'] },
      { id: 'n4', tur: 'diz', durum: 'Sabah perdeyi açtın, her yer bembeyaz.', tr: 'Kar ne zaman yağmaya başladı?', parca: ['When', 'did', 'it', 'start', 'snowing?'], sahte: ['has'],
        neden: '{When} tek bir an sorar: {did} + özne + yalın fiil.', ipucu: ['{When} bitmiş bir anı sorar.', 'Soruyu {has} mi kurar, {did} mi?'] },
      { id: 'n5', tur: 'yaz', zaman: 'gecmis', kok: 'be', durum: 'Küçüklüğünden beri aynı hayali kuruyorsun.', cumle: 'I’ve wanted to be a pilot since I ___ a child.', cevap: ['was'],
        tani: { 'have been': '{since}’ten sonra başlangıç anı gelir. O an geçmişte kaldı: {was}.' },
        tr: 'Çocukluğumdan beri pilot olmak istiyorum.', neden: '{since} + başlangıç cümlesi: past simple.', ipucu: ['{since}’ten sonra bir cümle var. O cümle hangi zamanda olur?', '{I} ile {was} mı, {were} mü?'] },
      { id: 'n6', tur: 'sec', durum: 'Mina’nın cevabına bak. Ona ne sormuş olabilirsin?', diyalog: [['Sen', '___'], ['Mina', 'For about three months.']],
        secenek: ['How long have you been learning French?', ['When did you start learning French?', '{When} bir an sorar. Cevabı {three months ago} olurdu.'], ['How long are you learning French?', '{How long} doğru, ama geçmişten bugüne süreyi {have been} taşır.']],
        tr: 'Ne zamandır Fransızca öğreniyorsun? Yaklaşık üç aydır.', neden: '{For ...} cevabı {How long ... ?} sorusundan gelir.', ipucu: ['{For three months} bir an mı, bir süre mi?', 'Süre sorusu hangi yardımcı fiille kurulur?'] },
      { id: 'n7', tur: 'yaz', zaman: 'perfect', kok: 'live', fiil: 'have / live', durum: 'Komşularınız bu sokağın en eskileri. Hâlâ aynı evdeler.', cumle: 'They ___ in this street for twenty years.', cevap: ['have lived', 'have been living'],
        tr: 'Yirmi yıldır bu sokakta yaşıyorlar.', neden: '{for twenty years} geçmişten bugüne uzanıyor: {have lived} ya da {have been living}.', ipucu: ['Hâlâ orada yaşıyorlar ve süre belli.', '{They} + {have} + üçüncü biçim.'] },
      { id: 'n8', tur: 'sec', durum: 'Nasıl tanıştığınızı soruyorlar.', cumle: 'I met Ece ten years ___.',
        secenek: ['ago', ['before', '{before} geçmişteki başka bir andan geriye sayar. Şu andan geriye {ago} ile sayılır.'], ['since', '{since} başlangıç noktasından **önce** gelir ve {have} ister.']],
        tr: 'Ece’yle on yıl önce tanıştım.', neden: '{met} past simple. Şu andan on yıl geriye: {ago}.', ipucu: ['Fiil {met}: bitmiş bir an.', '“Önce” derken şu andan geriye sayıyorsun.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'gecmis', kok: 'move', fiil: 'you / move', durum: 'Yeni komşun Nora’yla konuşuyorsun. Cevabı bir tarih.', diyalog: [['Sen', 'When ___ here?'], ['Nora', 'In March.']], cevap: ['did you move'],
        tr: 'Buraya ne zaman taşındın?', neden: 'Cevap mart ayı, yani takvimde kapanmış bir an. {When} böyle bir anı {did} ile sorar.', ipucu: ['Nora’nın cevabı bir süre mi, bir an mı?'] },
      { id: 'o2', tur: 'yaz', zaman: 'perfect', kok: 'live', fiil: 'you / have / live', durum: 'Aynı sohbet, bu kez cevap farklı.', diyalog: [['Sen', 'How long ___ here?'], ['Nora', 'Since March.']], cevap: ['have you lived', 'have you been living'],
        tr: 'Ne zamandır burada yaşıyorsun?', neden: '{Since March} başlangıç: {How long have you lived} ya da {have you been living}.', ipucu: ['{Since} ile verilen cevap hangi sorudan gelir?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem yorgun, cümlesinden de emin değil.', diyalog: [['Kerem', '{I’ve been working for all day} dedim.', 'tr'], ['Mina', 'Bence {for} orada fazla.', 'tr']],
        secenek: ['Mina haklı. {I’ve been working all day} yeterli.', ['Kerem haklı. Süre söylerken hep {for} gerekir.', '{for} ölçülen miktarla gelir: {for eight hours}. {all day} önünde kullanılmaz.'], ['İkisi de değil. {since all day} olmalı.', '{since} bir başlangıç noktası ister. {all day} bir nokta değil.']],
        tr: 'Bütün gün çalışıyorum.', neden: '{all day, all night, all my life} önünde {for} kullanılmaz.', ipucu: ['{all day} bir miktar mı ölçüyor, yoksa günün tamamını mı kaplıyor?'] },
      { id: 'o4', tur: 'uret', enAz: 3, durum: 'Nora’nın sözünü genişlet: sen en son ne zaman gittin, o zamandan beri neler oldu, ne zamandır neyi özlüyorsun?', diyalog: [['Nora', 'I haven’t been to the cinema for ages.'], ['Sen', '...']],
        olcut: ['{for} ve {since} en az birer kez geçti.', '{ago} yanında past simple var.', 'Nora’yı bir şeye davet ettim.'], ornek: 'Me neither! I last went to the cinema a year ago. I haven’t seen a good film since then. Let’s go together on Friday.' },
      { id: 'o5', tur: 'sec', durum: 'Kuzenin yurt dışında yaşıyor.', diyalog: [['Nora', 'Do you see your cousin often?'], ['Sen', 'No. It’s three years ___ I last saw him.']],
        secenek: ['since', ['for', '{for} üç yılı ölçerdi. Burada boşluktan sonra son görüşme, yani başlangıç geliyor.'], ['ago', '{ago} cümleyi bağlamaz: {I last saw him three years ago}.']],
        tr: 'Hayır. Onu son göreli üç yıl oldu.', neden: '{It’s} + süre + {since} + son sefer.', ipucu: ['Boşluktan sonra bir olay var. Sayım oradan başlıyor.'] },
      { id: 'o6', tur: 'yaz', zaman: 'perfect', kok: 'sleep', fiil: 'have / not / sleep', durum: 'Bebek iki gecedir ağlıyor.', diyalog: [['Ece', 'You look very tired.'], ['Sen', 'I ___ since Tuesday!']], cevap: ['haven’t slept', 'have not slept'],
        tr: 'Salıdan beri uyumadım!', neden: 'Salıdan şu ana kadar hiç: {haven’t slept}.', ipucu: ['{sleep, slept, ...}: üçüncüsü hangisi?'] },
      { id: 'o7', tur: 'diz', durum: 'Doktora şikâyetini anlatıyorsun.', tr: 'Kalktığımdan beri başım ağrıyor.', parca: ['My head', 'has been', 'hurting', 'since', 'I got up.'], sahte: ['for'],
        neden: 'Ağrı sürüyor: {has been hurting}. Kalkmak başlangıç noktası: {since I got up}.', ipucu: ['Kalkmak bir miktar mı, bir an mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Hayatından üç süre seç. Her birini iki kez söyle: önce {for} ile ne kadar olduğunu, sonra {since} ile nereden başladığını.',
        olcut: ['Her çift aynı süreyi anlatıyor.', '{since} sonrasında bir cümle kurduysam past simple.', '{all day, all my life} önüne {for} koymadım.'], ornek: 'I’ve been awake for nine hours. I’ve been awake since six. I’ve had this job for two years. I’ve had this job since 2024. I’ve known Ece for ages. I’ve known Ece since we were at school.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Uzun zamandır görmediğin bir akrabanla görüntülü konuşuyorsun. Son görüşmenizden beri neler değişti, neler hâlâ aynı?', kariyer: 'Yıllık değerlendirme toplantısındasın. Geçen yıldan beri neler yaptın, bir işi ne zamandır yürütüyorsun, bir başkası ne zaman bitti?',
        olcut: ['{since} ile en az iki cümle kurdum.', '{ago} ile en az bir tarih verdim.', 'Anlatımı kâğıda bakmadan tekrarladım.'], ornek: 'I’ve led two projects since last January. I’ve been working on the third for four months. We finished the first one six months ago. I haven’t missed a deadline since then. The team has grown, too.' },
      { id: 'z3', tur: 'uret', enAz: 6, durum: 'Ünlü biriyle röportaj yaptığını düşün. Üç konu seç; her biri için bir {When did ... ?} ve bir {How long have ... ?} sorusu hazırla. Mümkünse bir arkadaşınla sesli dene.',
        olcut: ['{When} sorularında {did} + yalın fiil.', '{How long} sorularında {have you}.', 'Verilecek cevapları da düşündüm: {ago}, {for}, {since}.'], ornek: 'When did you start singing? How long have you been singing? When did you meet your band? How long have you known them? When did you move to London? How long have you lived there?' },
      { id: 'z4', tur: 'uret', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Kutularda ve ekranlarda {for} ve {since} sık geçer: {Valid for 30 days}, {Cook for 10 minutes}, {Since 1950}. İki örnek bul. Neden {for} ya da {since} seçilmiş?',
        olcut: ['İki gerçek örnek buldum.', 'Miktar mı başlangıç mı olduğunu söyledim.', 'Aynı kelimeyle kendi cümlemi kurdum.'], ornek: 'Cook for 10 minutes: ten minutes is a length. Since 1950: it’s the starting year. I’ve been waiting for this pasta for ten minutes!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Shh! The baby has been asleep ___ ten o’clock.', secenek: ['since', ['for', '{for} uzunluk ister: {for two hours}. Saat on bir başlangıç noktası.'], ['ago', '{ago} süreden sonra ve past simple ile gelir.'], ['during', '{during} bir dönemin içini anlatır, başlangıcı göstermez.']], tr: 'Şşt! Bebek saat ondan beri uyuyor.', neden: '{ten o’clock} saatin gösterdiği bir nokta: {since}.' },
      { id: 'h2', tur: 'yaz', zaman: 'gecmis', kok: 'leave', cumle: 'Nobody has lived in that house since the old owner ___.', cevap: ['left'], tani: { 'has left': '{since}’ten sonra başlangıç anı gelir: past simple, {left}.' }, tr: 'Eski sahibi gittiğinden beri o evde kimse yaşamadı.', neden: 'Gidiş, sayımın başladığı an: {left}.' },
      { id: 'h3', tur: 'sec', cumle: 'How long ___ it been raining?', secenek: ['has', ['is', '{been} yanında {is} değil {has} gelir.'], ['did', '{did} yalın fiil ister. {been} ise {has} ister.'], ['have', '{it} ile {have} değil {has} gelir.']], tr: 'Ne zamandır yağmur yağıyor?', neden: '{How long has it been} + {-ing}.' },
      { id: 'h4', tur: 'yaz', zaman: 'gecmis', kok: 'start', fiil: 'the film / start', cumle: 'Are we late? When ___?', cevap: ['did the film start'], tr: 'Geç mi kaldık? Film ne zaman başladı?', neden: '{When} bitmiş bir an sorar: {did} + özne + yalın fiil.' },
      { id: 'h5', tur: 'sec', cumle: 'They haven’t had a holiday ___ three years.', secenek: ['for', ['since', '{three years} bir miktar. {since} başlangıç ister: {since 2023}.'], ['ago', '{ago} past simple ister: {They had a holiday three years ago}.'], ['during', '{during} bir dönemin içini anlatır, süreyi ölçmez.']], tr: 'Üç yıldır tatil yapmadılar.', neden: 'Miktar: {for three years}. Olumsuzda {in three years} de olur.' },
      { id: 'h6', tur: 'diz', tr: 'En son konuşalı iki yıl oldu.', parca: ['It’s', 'two years', 'since', 'we last', 'spoke.'], sahte: ['ago'], neden: '{It’s} + süre + {since} + son sefer (past simple).' }
    ],

    uret: [
      function () {
        var k = R.sec(O.kisiler), e = O.eylem(), m = R.tam(2) === 1, z = R.sec(m ? MIKTAR.slice(0, 2) : [NOKTA[1], NOKTA[3]]), hv = k.uc ? 'has' : 'have';
        return { tur: 'sec', cumle: k.en + ' ' + hv + ' been ' + T.dil.ing(e.f) + ' ' + e.son + ' ___ ' + z[0] + '.',
          secenek: [m ? 'for' : 'since', [m ? 'since' : 'for', m ? '{since} başlangıç noktası ister. {' + z[0] + '} ise bir miktar.' : '{for} bir miktar ister. {' + z[0] + '} ise bir başlangıç noktası.'], ['ago', '{ago} süreden sonra ve past simple ile gelir.']],
          tr: O.bas((k.k ? '' : k.tr + ' ') + z[1] + ' ' + O.tr.surer(e, k.k)) + '.', neden: m ? '{' + z[0] + '}: ne kadar? {for}.' : '{' + z[0] + '}: ne zamandan beri? {since}.' };
      },
      function () {
        var k = R.sec(O.kisiler), e = O.eylem(), m = R.tam(2) === 1, z = R.sec(m ? MIKTAR.slice(2) : [NOKTA[0], NOKTA[2], NOKTA[4]]), hv = k.uc ? 'hasn’t' : 'haven’t';
        return { tur: 'sec', cumle: k.en + ' ' + hv + ' ' + T.dil.v3(e.f) + ' ' + e.son + ' ___ ' + z[0] + '.',
          secenek: [m ? 'for' : 'since', [m ? 'since' : 'for', m ? '{since} başlangıç noktası ister. {' + z[0] + '} ise bir miktar.' : '{for} bir miktar ister. {' + z[0] + '} ise bir başlangıç noktası.'], ['ago', '{ago} süreden sonra ve past simple ile gelir.']],
          tr: O.bas((k.k ? '' : k.tr + ' ') + z[1] + ' ' + O.tr.gecmisDegil(e, k.k)) + '.', neden: m ? '{' + z[0] + '} ölçülen bir süre: {for}.' : '{' + z[0] + '} son seferin noktası: {since}.' };
      },
      function () {
        var k = R.sec(O.kisiler.filter(function (x) { return x.uc; })), e = O.eylem(), sure = R.tam(2) === 1, ad = /^My/.test(k.en) ? 'my' + k.en.slice(2) : k.en, ing = T.dil.ing(e.f);
        var uzun = 'How long has ' + ad + ' been ' + ing + ' ' + e.son + '?', an = 'When did ' + ad + ' start ' + ing + ' ' + e.son + '?';
        return { tur: 'sec', cumle: '', diyalog: [['Sen', '___'], ['Nora', sure ? 'For two hours.' : 'Two hours ago.']],
          secenek: [sure ? uzun : an, [sure ? an : uzun, sure ? '{When} bir an sorar. Cevabı {two hours ago} olurdu.' : '{How long} süre sorar. Cevabı {for two hours} olurdu.'], ['How long is ' + ad + ' ' + ing + ' ' + e.son + '?', '{How long} geçmişten bugüne süreyi {has been} ile sorar.']],
          tr: k.tr + (sure ? ' ne zamandır ' + O.tr.surer(e) + '? İki saattir.' : ' ne zaman ' + e.trOn + ' ' + e.kok + (/[aıou][^aıoueiöü]*$/.test(e.kok) ? 'maya' : 'meye') + ' başladı? İki saat önce.'), neden: sure ? '{For ...} bir süre: {How long has ... been -ing?}' : '{... ago} bir an: {When did ... ?}' };
      }
    ]
  });
})();
