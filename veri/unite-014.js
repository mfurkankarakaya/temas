/* Ünite 14: Present perfect ile past simple 2. Bitmiş ve bitmemiş zaman */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;
  var BITTI = [['last week', 'Geçen hafta'], ['yesterday', 'Dün'], ['last month', 'Geçen ay']], SURER = [['so far this week', 'Bu hafta şimdiye kadar'], ['so far today', 'Bugün şimdiye kadar'], ['so far this month', 'Bu ay şimdiye kadar']];

  function kur(bitti) {
    var k = R.sec(O.kisiler), e = O.eylem(), hv = k.uc ? 'has' : 'have';
    return { k: k, e: e, hv: hv, v2: T.dil.v2(e.f), v3: T.dil.v3(e.f), z: R.sec(bitti ? BITTI : SURER), yalin: k.uc ? T.dil.ekS(e.f) : e.f };
  }
  function tr(x) { return x.z[1] + ' ' + (x.k.k ? '' : (x.k.trK || x.k.tr) + ' ') + 'iki kez ' + O.tr.gecmis(x.e, x.k.k) + '.'; }

  T.unite({
    no: 14,
    slogan: 'Dönemin kapısı açık mı?',
    kesif: {
      tur: 'tablo',
      giris: 'Dönemi değiştir. Bazılarının kapısı kapanmış, bazılarının hâlâ açık. Fiil hangisinde değişiyor?',
      gruplar: [['Dönem', ['Dün', 'Bugün', 'Geçen hafta', 'Bu hafta', '2019’da', '2019’dan beri']]],
      kur: function (s) {
        return [
          { durum: 'Kapandı.', parca: ['I ', ['drank', 'p-s'], ' three coffees yesterday.'], tr: 'Dün üç kahve içtim.' },
          { durum: 'Hâlâ açık.', parca: ['I ', ['have drunk', 'p-ing'], ' three coffees today.'], tr: 'Bugün üç kahve içtim.' },
          { durum: 'Kapandı.', parca: ['It ', ['rained', 'p-s'], ' every day last week.'], tr: 'Geçen hafta her gün yağmur yağdı.' },
          { durum: 'Hâlâ açık.', parca: ['It ', ['has rained', 'p-ing'], ' every day this week.'], tr: 'Bu hafta her gün yağmur yağdı.' },
          { durum: 'Kapandı.', parca: ['We ', ['moved', 'p-s'], ' house in 2019.'], tr: '2019’da taşındık.' },
          { durum: 'Hâlâ açık.', parca: ['We ', ['have moved', 'p-ing'], ' house twice since 2019.'], tr: '2019’dan beri iki kez taşındık.' }
        ][s[0]];
      },
      sonuc: 'Türkçe cümlelerde fiil hiç değişmedi: içtim, yağdı, taşındık. İngilizcede kapalı dönem {drank, rained, moved} istedi, açık dönem {have drunk, has rained, have moved}.'
    },
    ogren: {
      sezdir: 'Festivalin son akşamı, müzik hâlâ sürüyor: {It’s been a wonderful festival.} Ertesi gün işyerinde anlatıyorsun: {It was a wonderful festival.} Festival aynı. Biri kapı açıkken, öteki kapı kapandıktan sonra söylendi.',
      mantik: [
        'Bitmiş zaman söylüyorsan {past simple}: {yesterday, last week, in 2019, ten minutes ago, when I was a child}. Bunlarla {have done} kullanılmaz.',
        'Şu ana kadar uzanan zaman söylüyorsan {present perfect}: {today, this week, since 2019, recently, so far}. {When ... ?} ve {What time ... ?} hep bitmiş bir an sorar: {past simple}.'
      ],
      kurulum: [
        ['Kapalı dönem', 'I saw her yesterday. / Did you work last week?', 'past simple'],
        ['Açık dönem', 'I’ve seen her today. / Have you worked this week?', 'present perfect'],
        ['When?', 'When did you see her?', 'hep past simple']
      ],
      kullanim: [
        { ad: 'Bitmiş zaman', ac: '{yesterday, last ..., ... ago, in 2019, on Sunday, when I was ...}', gunluk: [['We had a lovely picnic on Sunday.', 'Pazar günü çok güzel bir piknik yaptık.'], ['I couldn’t swim when I was ten.', 'On yaşındayken yüzemiyordum.']], kariyer: [['The parcel left the warehouse two days ago.', 'Paket depodan iki gün önce çıktı.']] },
        { ad: 'Bitmemiş zaman', ac: '{today, this week, this year, since ..., so far, recently}', gunluk: [['I haven’t cooked this week.', 'Bu hafta yemek yapmadım.']], kariyer: [['We’ve sold ninety tickets so far.', 'Şimdiye kadar doksan bilet sattık.']] },
        { ad: 'this morning: saate bak', ac: 'Sabah sürüyorsa dönem açık, öğleden sonraysa kapalıdır.', gunluk: [['Have you had breakfast this morning?', 'Bu sabah kahvaltı yaptın mı? (Hâlâ sabah.)'], ['Did you have breakfast this morning?', 'Bu sabah kahvaltı yaptın mı? (Artık öğleden sonra.)']], kariyer: [['Has the boss called this morning? / Did the boss call this morning?', 'Patron bu sabah aradı mı? (Seçim saate bağlı.)']] },
        { ad: 'for ile iki ayrı hikâye', ac: '{for five years} tek başına zamanı seçmez. Durum sürüyor mu, ona bak.', gunluk: [['I lived in Van for five years. Now I live in Bursa.', 'Van’da beş yıl yaşadım. Şimdi Bursa’dayım.'], ['I’ve lived in Bursa for two years.', 'İki yıldır Bursa’da yaşıyorum.']], kariyer: [['She worked here for a year.', 'Burada bir yıl çalıştı. (Artık çalışmıyor.)'], ['She’s worked here for a year.', 'Bir yıldır burada çalışıyor.']] }
      ],
      yazim: [
        ['drink – drank – drunk, begin – began – begun, swim – swam – swum', 'i – a – u sırası.'],
        ['have – had – had', 'I’ve had: ilki yardımcı fiil, ikincisi asıl fiil.']
      ],
      tuzaklar: [
        { yanlis: 'I have seen him last night.', dogru: 'I saw him last night.', neden: '{last night} kapanmış bir dönem. {have} ise kapısı açık dönem ister.' },
        { yanlis: 'When have you arrived?', dogru: 'When did you arrive?', neden: '{When} tek bir an sorar. O an çoktan geçti: {did}.' },
        { yanlis: 'I have lost my phone two days ago.', dogru: 'I lost my phone two days ago.', neden: 'Telefon hâlâ kayıp olsa da {two days ago} olayı kapanmış bir güne bağlar.' },
        { yanlis: 'I didn’t see Ece since Monday.', dogru: 'I haven’t seen Ece since Monday.', neden: '{since Monday} pazartesiden şu ana uzanır. Dönem açık: {haven’t seen}.' },
        { yanlis: 'I have lived in Van for two years, but now I live in Muş.', dogru: 'I lived in Van for two years, but now I live in Muş.', neden: 'Van dönemi kapandı. {for two years} iki zamanla da kurulur; seçimi bugünkü durum yapar.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Ece worked in a bank for ten years.', durum: 'Bir tanıdık bunu söylüyor. Ece bugün bankada mı?', secenekTr: true,
        secenek: ['Hayır, o dönem kapanmış.', ['Evet, on yıldır orada çalışıyor.', 'O zaman {Ece has worked in a bank for ten years} denirdi. {worked} dönemi kapatır.'], ['Evet, daha on yıl çalışacak.', 'Bu gelecek olurdu. {worked} geçmişte kalmış bir dönemi anlatır.']],
        tr: 'Ece on yıl bir bankada çalıştı.', neden: '{for ten years} iki zamanla da gelir. {worked} dönemin bittiğini söyler.', ipucu: ['{has} duydun mu?', '{worked}: dönem açık mı, kapalı mı?'] },
      { id: 'n2', tur: 'sec', durum: 'Dün akşamki maçı anlatıyorsun.', cumle: 'The match ___ very exciting last night.',
        secenek: ['was', ['has been', '{last night} kapanmış bir dönem. {has been} şu ana uzanan dönem ister.'], ['is', '{is} bugünü anlatır. Maç dün bitti.']],
        tr: 'Dün akşam maç çok heyecanlıydı.', neden: '{last night}: bitmiş zaman, past simple.', ipucu: ['{last night} bitti mi?', 'Bitmiş zamanda {have/has} olmaz.'] },
      { id: 'n3', tur: 'sec', durum: 'Saat daha on. İş günü sürüyor.', cumle: 'I ___ six emails so far today.',
        secenek: ['have written', ['write', 'Yalın biçim genel düzeni anlatır. Sen şu ana kadarki toplamı söylüyorsun.'], ['have wrote', '{wrote} ikinci biçim. {have} yanında {written} gelir.']],
        tr: 'Bugün şimdiye kadar altı e-posta yazdım.', neden: '{so far today}: dönem açık, sayım sürüyor. {have written}.', ipucu: ['{so far} “şimdiye kadar” demek. Gün bitti mi?', '{write, wrote, ...}'] },
      { id: 'n4', tur: 'yaz', zaman: 'gecmis', kok: 'finish', fiil: 'the party / finish', durum: 'Dün geceki partiden erken ayrılmıştın.', cumle: 'What time ___ last night?', cevap: ['did the party finish'],
        tani: { 'has the party finished': '{What time} ve {last night} bitmiş bir an soruyor: {did the party finish}.' },
        tr: 'Parti dün gece kaçta bitti?', neden: '{What time ... ?} bitmiş bir an sorar: {did} + özne + yalın fiil.', ipucu: ['{What time} bir an soruyor.', '{did} + {the party} + yalın fiil.'] },
      { id: 'n5', tur: 'diz', durum: 'Ayın ortasındasınız. Toprak kupkuru.', tr: 'Bu ay hiç yağmur yağmadı.', parca: ['It', 'hasn’t', 'rained', 'this month.'], sahte: ['didn’t'],
        neden: 'Ay sürüyor, dönem açık: {hasn’t rained}.', ipucu: ['Ay bitti mi?', 'Açık dönemin olumsuzu {hasn’t} ile kurulur.'] },
      { id: 'n6', tur: 'sec', durum: 'Saat akşamın beşi. Sabahı soruyorsun.', cumle: '___ Kerem this morning?',
        secenek: ['Did you see', ['Have you seen', 'Saat on bir olsaydı uygundu. Akşam beşte sabahın kapısı kapandı.'], ['Do you see', 'Yalın biçim genel düzeni ya da şu anı sorar.']],
        tr: 'Bu sabah Kerem’i gördün mü?', neden: 'Saat beş olduğuna göre sabahın kapısı kapandı. Bitmiş dönem {did} ister.', ipucu: ['Saat kaç? Sabah hâlâ sürüyor mu?', 'Kapanan dönemin sorusu {did} ile.'] },
      { id: 'n7', tur: 'yaz', zaman: 'perfect', kok: 'live', fiil: 'have / live', durum: 'Bu daireye 2012’de taşındınız, hâlâ buradasınız.', cumle: 'We ___ in this flat since 2012, and we love it.', cevap: ['have lived', 'have been living'],
        tr: '2012’den beri bu dairede yaşıyoruz ve onu seviyoruz.', neden: '{since 2012}: dönem açık. {have lived} ya da {have been living}.', ipucu: ['{since} bugüne uzanır.', '{We} + {have} + üçüncü biçim.'] },
      { id: 'n8', tur: 'sec', durum: 'Amcan yıllar önce kesin dönüş yaptı.', cumle: 'My uncle ___ in Germany from 1980 to 1995.',
        secenek: ['lived', ['has lived', '{from 1980 to 1995} başı ve sonu belli, kapanmış bir dönem.'], ['lives', '{lives} bugün orada yaşadığını söyler.']],
        tr: 'Amcam 1980’den 1995’e kadar Almanya’da yaşadı.', neden: 'Sonu belli dönem kapalıdır: {lived}.', ipucu: ['{to 1995}: dönemin sonu söylenmiş.', 'Sonu olan dönem açık olabilir mi?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'gecmis', kok: 'go', durum: 'Nora gezilerini soruyor. Mardin’e iki yıl önce gitmiştin.', diyalog: [['Nora', 'Have you ever been to Mardin?'], ['Sen', 'Yes, I ___ there two years ago.'], ['Nora', 'I’d love to see it.']], cevap: ['went'],
        tani: { 'have been': 'Deneyimi sorarken {have been} doğruydu. {two years ago} deyince tarih verdin: {went}.', 'have gone': '{two years ago} bitmiş bir zaman. {have} yerine past simple gelir: {went}.' },
        tr: 'Evet, iki yıl önce gittim.', neden: 'Soru deneyimi, cevap tarihi söylüyor: {went}.', ipucu: ['{two years ago} hangi zamanı istiyor?'] },
      { id: 'o2', tur: 'yaz', zaman: 'gecmis', kok: 'start', fiil: 'you / start', durum: 'Kerem kalın bir romanı bitirmiş. Şaşırdın.', diyalog: [['Kerem', 'I’ve finished the book!'], ['Sen', 'Already? When ___ it?'], ['Kerem', 'On Saturday.']], cevap: ['did you start'],
        tani: { 'have you started': '{When} bitmiş bir an sorar. Kerem de bir gün söylüyor: {did you start}.' },
        tr: 'Hemen mi? Ne zaman başlamıştın?', neden: '{When} başladığı anı sorar ve o an çoktan geçti. Bitmiş an {did} ile sorulur.', ipucu: ['Kerem’in cevabı takvimde bir gün.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Saat 16.00. Posta kutusuna bakan iki arkadaş konuşuyor. Şu an hangisi uygun?', diyalog: [['Ece', 'I haven’t seen the postman this morning.'], ['Deniz', 'I didn’t see the postman this morning.']],
        secenek: ['Deniz’inki. Öğleden sonra olduğuna göre sabah kapandı.', ['Ece’ninki. Aynı günün içinde olduğumuz için dönem açık sayılır.', 'Gün açık, ama cümle {this morning} diyor. Dönem gün değil, sabah.'], ['Fark yok. {this morning} her saatte aynı biçimi alır.', 'Seçimi saat yapar. Ece’nin cümlesi öğleden önce doğru olurdu.']],
        tr: 'Bu sabah postacıyı görmedim.', neden: 'Dönem söylendiği anda sürüyorsa perfect, bittiyse past simple.', ipucu: ['Saat 16.00’da sabah hâlâ sürüyor mu?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora iki haftayı karşılaştırdı. Sen de kendi iki haftanı karşılaştır: geçen hafta neler oldu, bu hafta şimdiye kadar neler oldu?', diyalog: [['Nora', 'I’ve had a busy week. Last week was very quiet.'], ['Sen', '...']],
        olcut: ['Geçen hafta için past simple, bu hafta için {have/has}.', 'Bir olumsuz cümlem var.', 'Hangi dönemin açık olduğunu düşünerek seçtim.'], ornek: 'I was ill last week, and I didn’t leave the house. This week I’ve worked every day. I’ve already written two reports. I haven’t had time to rest.' },
      { id: 'o5', tur: 'sec', durum: 'Müdür dünkü aramaları soruyor.', diyalog: [['Müdür', 'How many calls ___ yesterday?'], ['Sen', 'About twenty.']],
        secenek: ['did you make', ['have you made', 'Bugünü soruyor olsaydı uygundu. {yesterday} kapanmış bir gün.'], ['do you make', 'Yalın biçim genel düzeni sorar.']],
        tr: 'Dün kaç görüşme yaptın?', neden: '{yesterday} kapanmış bir gün. Kaç tane olduğunu sorsan bile soruyu {did} kurar.', ipucu: ['{yesterday} açık mı, kapalı mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'gecmis', kok: 'play', durum: 'Okuldayken altı yıl basketbol oynadın, sonra bıraktın.', diyalog: [['Sam', 'Do you do any sport?'], ['Sen', 'Not now, but I ___ basketball for six years at school.']], cevap: ['played'],
        tani: { 'have played': '{for six years} perfect ile de gelir, ama bu dönem okulda kapandı: {played}.', 'have been playing': 'Bu, hâlâ oynadığını söylerdi. {Not now} dedin: {played}.' },
        tr: 'Şu an yapmıyorum ama okulda altı yıl basketbol oynadım.', neden: '{Not now}: dönem kapandı. {played}.', ipucu: ['{for six years} seni yanıltmasın. Hâlâ oynuyor musun?'] },
      { id: 'o7', tur: 'diz', durum: 'Ablan sitem ediyor. Kendini savunuyorsun.', tr: 'Bugün onu iki kez aradım ama dün aramadım.', parca: ['I’ve called', 'her', 'twice today,', 'but', 'I didn’t', 'call', 'yesterday.'], sahte: ['called'],
        neden: 'Bugün henüz bitmedi, kapısı açık: {have called}. Dün kapandı, {have} oraya giremez: {didn’t call}.', ipucu: ['İki dönem var. Her birinin fiili ayrı seçilir.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Üç çift kur: dün ve bugün, geçen ay ve bu ay, geçen yıl ve bu yıl. Her çiftte aynı fiili iki ayrı zamanda kullan.',
        olcut: ['Çiftlerde fiil aynı, zaman farklı.', 'Açık dönemlerde {have/has} var.', 'Türkçesini de söyledim ve fiilin orada değişmediğini fark ettim.'], ornek: 'I walked to work yesterday. I’ve walked a lot today. We ate out twice last month. We haven’t eaten out this month. I read ten books last year. I’ve read four this year.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yaşadığın yerleri sırayla anlat: nerede ne kadar yaşadın, şimdi neredesin ve ne zamandır oradasın?', kariyer: 'İş geçmişini bir görüşmede anlatır gibi söyle: nerede ne kadar çalıştın, şimdi neredesin ve ne zamandır oradasın?',
        olcut: ['Kapanan dönemler past simple + {for} ya da {from ... to}.', 'Bugünkü yer {have/has} + {for/since}.', 'Bir {When ... ?} sorusuna cevap verebilecek tarihler söyledim.'], ornek: 'I worked in a hotel for two years. Then I moved to İzmir and worked in a school from 2015 to 2020. I started my present job in 2021. I’ve been here for five years. I’ve learnt a lot.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir arkadaşının bu haftasını merak ediyorsun. Ona beş soru yaz: üçü bu hafta, ikisi geçen hafta hakkında. Biri {When} ile başlasın. Mümkünse gerçekten sor.',
        olcut: ['Bu hafta soruları {Have you ... ?}', 'Geçen hafta soruları {Did you ... ?}', '{When} sorusunda {did} kullandım.'], ornek: 'Have you been busy this week? Have you seen any good films? Have you cooked anything new? Did you work last weekend? When did you last visit your parents?' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulamaların istatistik ekranları iki dönemi yan yana koyar: {This week}, {Last week}. Birini bul ve iki tam cümle yaz: biri açık, biri kapalı dönem.',
        olcut: ['Gerçek bir ekran kullandım.', '{this week} cümlesinde {have}, {last week} cümlesinde past simple var.', 'İki dönemi karşılaştıran bir cümle ekledim.'], ornek: 'I’ve spent nine hours on my phone this week. I spent twelve hours on it last week. So this week has been better!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I ___ much this week, so I’m very tired.', secenek: ['haven’t slept', ['don’t sleep', 'Yalın biçim genel düzeni anlatır. {this week} şu ana kadarki dönemi istiyor.'], ['haven’t sleep', '{haven’t} yanında üçüncü biçim gelir: {slept}.'], ['hasn’t slept', '{I} ile {hasn’t} değil {haven’t} gelir.']], tr: 'Bu hafta fazla uyumadım, o yüzden çok yorgunum.', neden: 'Hafta sürüyor: {haven’t slept}.' },
      { id: 'h2', tur: 'yaz', zaman: 'gecmis', kok: 'leave', cumle: 'You’ve just missed them. They ___ five minutes ago.', cevap: ['left'], tani: { 'have left': '{five minutes ago} çok yakın olsa da bitmiş bir zaman: {left}.' }, tr: 'Onları az farkla kaçırdın. Beş dakika önce gittiler.', neden: '{ago} varsa past simple: {left}.' },
      { id: 'h3', tur: 'sec', cumle: 'When ___ wearing glasses?', secenek: ['did you start', ['have you started', '{When} bitmiş bir an sorar.'], ['did you started', 'Geçmişi {did} taşıyor. Fiil yalın kalır: {start}.'], ['you started', 'Soru için {did} öznenin önüne gelir.']], tr: 'Gözlük takmaya ne zaman başladın?', neden: '{When} + {did} + özne + yalın fiil.' },
      { id: 'h4', tur: 'yaz', zaman: 'perfect', kok: 'have', fiil: 'have / not / have', cumle: 'Kerem ___ a day off since June.', cevap: ['hasn’t had', 'has not had'], tani: { 'didn’t have': '{since June} hazirandan bugüne uzanıyor: {hasn’t had}.', 'did not have': '{since June} hazirandan bugüne uzanıyor: {hasn’t had}.' }, tr: 'Kerem hazirandan beri bir gün izin yapmadı.', neden: '{hasn’t} yardımcı fiil, {had} asıl fiilin üçüncü biçimi.' },
      { id: 'h5', tur: 'sec', cumle: 'What ___ last weekend?', secenek: ['did you do', ['have you done', '{last weekend} kapanmış bir dönem.'], ['did you', '{did} yalnızca soruyu kurar. “Yapmak” için {do} da gerekir.'], ['were you do', '{do} eylem fiilinin sorusunu {were} değil {did} kurar.']], tr: 'Geçen hafta sonu ne yaptın?', neden: 'Kapalı dönem: {did you do}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu yıl tatile çıktın mı?', parca: ['Have', 'you', 'had', 'a holiday', 'this year?'], sahte: ['Did'], neden: 'Yıl sürüyor: {Have} + özne + {had}. {Did} ile olsaydı fiil {have} kalırdı.' }
    ],

    uret: [
      function () {
        var x = kur(true), t = {};
        t[x.hv + ' ' + x.v3] = '{' + x.z[0] + '} kapanmış bir dönem. {' + x.hv + '} yerine past simple gelir: {' + x.v2 + '}.';
        return { tur: 'yaz', zaman: 'gecmis', kok: x.e.f, tani: t, cumle: x.k.en + ' ___ ' + x.e.son + ' twice ' + x.z[0] + '.', cevap: [x.v2], tr: tr(x), neden: '{' + x.z[0] + '} bitti: {' + x.v2 + '}.' };
      },
      function () {
        var x = kur(false);
        return { tur: 'yaz', zaman: 'perfect', kok: x.e.f, fiil: 'have / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' twice ' + x.z[0] + '.', cevap: [x.hv + ' ' + x.v3], tr: tr(x), neden: '{' + x.z[0] + '} hâlâ sürüyor: {' + x.hv + ' ' + x.v3 + '}.' };
      },
      function () {
        var x = kur(true);
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.e.son + ' twice ' + x.z[0] + '.',
          secenek: [x.v2, [x.hv + ' ' + x.v3, '{' + x.z[0] + '} kapanmış bir dönem. {' + x.hv + '} açık dönem ister.'], [x.yalin, 'Yalın biçim genel düzeni anlatır.'], ['did ' + x.v2, 'Geçmiş iki kez söylenmiş. Olumlu cümlede {did} gerekmez.']],
          tr: tr(x), neden: 'Kapalı dönem: past simple, {' + x.v2 + '}.' };
      }
    ]
  });
})();
