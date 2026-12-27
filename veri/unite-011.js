/* Ünite 11: How long have you (been) ... ? Bugünkü durumun geçmişten beri süresi */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  /* Süren durumlar. isim: ek fiil alan Türkçe karşılık (hastanede-yim), y: -yor biçimi */
  var DURUMLAR = {
    gunluk: [{ f: 'know', son: 'Nora', tr: 'Nora’yı', y: 'tanıyor' }, { f: 'be', son: 'in hospital', isim: 'hastanede' }, { f: 'like', son: 'this singer', tr: 'bu şarkıcıyı', y: 'seviyor' }, { f: 'be', son: 'at the airport', isim: 'havaalanında' }],
    kariyer: [{ f: 'know', son: 'the manager', tr: 'müdürü', y: 'tanıyor' }, { f: 'be', son: 'in the office', isim: 'ofiste' }, { f: 'own', son: 'this shop', isim: 'bu dükkânın sahibi' }, { f: 'be', son: 'in a meeting', isim: 'toplantıda' }]
  };
  var UZUN = [['for years', 'yıllardır'], ['for a long time', 'uzun zamandır'], ['since May', 'mayıstan beri']], KISA = [['for two days', 'iki gündür'], ['since Monday', 'pazartesiden beri'], ['since this morning', 'bu sabahtan beri']];
  function dar(s) { var m = s.match(/[aıoueiöü]/g), u = m[m.length - 1]; return 'aı'.indexOf(u) > -1 ? 'ı' : 'ei'.indexOf(u) > -1 ? 'i' : 'ou'.indexOf(u) > -1 ? 'u' : 'ü'; }
  function kur() {
    var k = R.sec(O.kisiler), hv = k.uc ? 'has' : 'have', d, z, son = '';
    do { d = R.sec(DURUMLAR[T.ayar.oku('baglam')] || DURUMLAR.gunluk); } while (d.f === 'own' && !k.uc && k.k !== 'ben' && k.k !== 'biz');
    z = R.sec(d.f === 'be' ? KISA : UZUN);
    if (d.isim) son = k.k === 'ben' ? 'y' + dar(d.isim) + 'm' : k.k === 'biz' ? 'y' + dar(d.isim) + 'z' : '';
    else son = k.k === 'ben' ? 'um' : k.k === 'biz' ? 'uz' : '';
    return { k: k, d: d, z: z, hv: hv, ters: hv === 'has' ? 'have' : 'has', v3: T.dil.v3(d.f), simdi: d.f === 'be' ? k.be : k.uc ? T.dil.ekS(d.f) : d.f,
      tr: O.bas((k.k ? '' : k.tr + ' ') + z[1] + ' ' + (d.isim ? d.isim + son : d.tr + ' ' + d.y + son)) + '.' };
  }

  T.unite({
    no: 11,
    slogan: 'Başladı ve hâlâ öyle',
    kesif: {
      tur: 'tablo',
      giris: 'Önce bugünü anlatan cümleye bak. Sonra “uzun zamandır” ekle. Fiile ne oluyor? Dört durumu da dene.',
      gruplar: [['Durum', ['Hastanede olmak', 'Birini tanımak', 'Arabası olmak', 'Beklemek']], ['Süre', ['Süre yok', 'Uzun zamandır']]],
      kur: function (s) {
        var C = [
          [['Deniz ', ['is', 'p-be'], ' in hospital'], ['Deniz ', ['has been', 'p-ing'], ' in hospital'], 'Deniz ', 'hastanede.'],
          [['I ', ['know', 'p-be'], ' Nora'], ['I ', ['have known', 'p-ing'], ' Nora'], '', 'Nora’yı tanıyorum.'],
          [['We ', ['have', 'p-be'], ' this car'], ['We ', ['have had', 'p-ing'], ' this car'], '', 'bu arabaya sahibiz.'],
          [['Ece ', ['is waiting', 'p-be']], ['Ece ', ['has been waiting', 'p-ing']], 'Ece ', 'bekliyor.']
        ][s[0]], tr = C[2] + (s[1] ? 'uzun zamandır ' : '') + C[3];
        return { durum: s[1] ? 'Geçmişte başladı, bugün hâlâ öyle.' : 'Yalnızca bugün.', parca: C[s[1]].concat(s[1] ? ' for a long time.' : '.'), tr: tr.charAt(0).toLocaleUpperCase('tr') + tr.slice(1) };
      },
      sonuc: 'Süre gelince bugünü anlatan biçim yetmedi: {is} → {has been}, {know} → {have known}, {have} → {have had}. Eylem olan {wait} ise {-ing} biçimini korudu: {has been waiting}.'
    },
    ogren: {
      sezdir: 'Eski fotoğraflara bakıyorsunuz. “Ece’yi yirmi yıldır tanıyorum,” diyorsun. {I’ve known Ece for twenty years.} Tanışma geçmişte başladı, bugün hâlâ sürüyor. Cümle iki ucu birden tutuyor.',
      mantik: [
        'Bugünkü durum present ile söylenir: {I know Ece. She is in Ankara.} Yanına “ne zamandır” bilgisi geldiği an present perfect gerekir: {I’ve known Ece for years. She’s been in Ankara since May.}',
        'Hangi perfect? Eylemlerde çoğunlukla {have been} + {-ing}: {I’ve been waiting}. {be} fiilinde ve durum fiillerinde {have} + üçüncü biçim: {I’ve been here, I’ve known}.'
      ],
      kurulum: [
        ['Yalnızca bugün', 'She is ill. / I know him. / They are waiting.', 'süre söylenmiyor'],
        ['Geçmişten beri', 'She’s been ill for a week. / I’ve known him for years.', 'have/has + üçüncü biçim'],
        ['Soru', 'How long have you been here? / How long has she known him?', 'How long + have/has'],
        ['Son seferden beri', 'I haven’t seen her since May.', 'en son mayısta gördüm']
      ],
      kullanim: [
        { ad: 'Süren durum', ac: '{be, have, know, own, like} ile {have} + üçüncü biçim.', gunluk: [['We’ve been friends since we were six.', 'Altı yaşımızdan beri arkadaşız.'], ['How long have you had that scarf?', 'O atkı ne zamandır sende?']], kariyer: [['She’s been in a meeting since nine.', 'Dokuzdan beri toplantıda.'], ['We’ve known about the delay for a week.', 'Gecikmeyi bir haftadır biliyoruz.']] },
        { ad: 'Süren eylem', ac: 'Ünite 9’daki yapı. {How long} sorusunda en sık bu duyulur.', gunluk: [['How long have you been cooking?', 'Ne zamandır yemek yapıyorsun?']], kariyer: [['He’s been working on that design since March.', 'Marttan beri o tasarımın üzerinde çalışıyor.']] },
        { ad: 'live ve work: ikisi de olur', ac: 'Yalnızca {always} ile {-ing} kullanılmaz.', gunluk: [['I’ve lived here for years. / I’ve been living here for years.', 'Yıllardır burada yaşıyorum. (İkisi de olur.)'], ['I’ve always lived here.', 'Hep burada yaşadım.']], kariyer: [['How long have you worked here? / How long have you been working here?', 'Ne zamandır burada çalışıyorsun? (İkisi de olur.)']] },
        { ad: 'En son ne zaman?', ac: '{I haven’t ... for/since}: o zamandan beri hiç olmadı.', gunluk: [['We haven’t eaten out for months.', 'Aylardır dışarıda yemek yemedik.']], kariyer: [['The client hasn’t called since Tuesday.', 'Müşteri salıdan beri aramadı.']] }
      ],
      yazim: [
        ['she’s ill = she is ill / she’s been ill = she has been ill', '’s hem is hem has olabilir. Arkasından been geliyorsa has’tır.']
      ],
      tuzaklar: [
        { yanlis: 'I am here since Monday.', dogru: 'I’ve been here since Monday.', neden: '“Pazartesiden beri buradayım” bugünü anlatıyor gibi durur. Ama {since} geçmişe uzanır, {am} oraya yetişmez.' },
        { yanlis: 'How long do you know him?', dogru: 'How long have you known him?', neden: '“Ne zamandır tanıyorsun?” derken “-yor” kullanırız. {How long} geçmişten bugüne süreyi sorar ve {have} ister.' },
        { yanlis: 'I have this phone since 2020.', dogru: 'I’ve had this phone since 2020.', neden: 'İlk {have} yapıyı kurar, {had} “sahip olmak” fiilinin üçüncü biçimidir. İkisi de gerekir.' },
        { yanlis: 'I don’t see Ece since May.', dogru: 'I haven’t seen Ece since May.', neden: 'Mayıstan bugüne uzanan bir “hiç” anlatılıyor. Bunu {don’t} değil {haven’t} taşır.' },
        { yanlis: 'I have always been living here.', dogru: 'I’ve always lived here.', neden: '{always} bütün hayatını tek parça sayar. Bu yüzden {-ing} almaz.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Nora has been in Ankara since Monday.', durum: 'Bugün perşembe. Bunu duydun. Nora nerede?', secenekTr: true,
        secenek: ['Pazartesi geldi, hâlâ Ankara’da.', ['Pazartesi Ankara’daydı, şimdi başka yerde.', 'O zaman {Nora was in Ankara on Monday} denirdi. {has been ... since} bugüne kadar uzanır.'], ['Pazartesi Ankara’ya gidecek.', 'Bu bir plan olurdu. {has been} geçmişte başlamış bir durumu anlatır.']],
        tr: 'Nora pazartesiden beri Ankara’da.', neden: '{has been} + {since}: başladı ve hâlâ öyle.', ipucu: ['{since Monday}: pazartesiden beri.', 'Durum bitti mi, sürüyor mu?'] },
      { id: 'n2', tur: 'diz', durum: 'Ortak bir arkadaştan söz ediliyor.', tr: 'Onu uzun zamandır tanıyorum.', parca: ['I’ve', 'known', 'her', 'for', 'a long time.'], sahte: ['knowing'],
        neden: 'Süre var, fiil durum fiili: {have} + {known}.', ipucu: ['Süre söyleniyor. {I know} yeter mi?', '{know} {-ing} alır mıydı?'] },
      { id: 'n3', tur: 'sec', durum: 'Ece hâlâ yatakta, ateşi var. Ablasına soruyorsun.', cumle: 'How long ___ ill?',
        secenek: ['has she been', ['is she', '{is} yalnızca bugünü gösterir. {How long} geçmişten bugüne uzanan süreyi istiyor.'], ['has she being', '{has} yanında {being} değil, üçüncü biçim gelir: {been}.']],
        tr: 'Ne zamandır hasta?', neden: 'Hastalık sürüyor, süresi soruluyor: {has she been}.', ipucu: ['Ece hâlâ hasta. Süre geçmişte başladı.', '{be} fiilinin üçüncü biçimi hangisi?'] },
      { id: 'n4', tur: 'yaz', zaman: 'perfect', kok: 'be', fiil: 'have / be', durum: 'Mina’yla ilkokulda tanıştınız, hâlâ çok yakınsınız.', cumle: 'Mina and I ___ friends since primary school.', cevap: ['have been'],
        tr: 'Mina’yla ilkokuldan beri arkadaşız.', neden: 'Arkadaşlık sürüyor, başlangıcı söyleniyor: {have been}.', ipucu: ['{Mina and I} = {we}. {have} mi, {has} mi?', '{be, was/were, ...}'] },
      { id: 'n5', tur: 'sec', durum: 'Arkadaşın yağmurun altında seni bekliyor. Sonunda geldin.', diyalog: [['Sen', 'Sorry I’m late!'], ['Deniz', 'I ___ here for an hour!']],
        secenek: ['have been standing', ['am standing', 'Süre söylenmeseydi yeterdi. {for an hour} geriye uzanan biçimi istiyor.'], ['have been stand', '{been} tamam ama fiil {-ing} almamış.']],
        tr: 'Bir saattir burada dikiliyorum!', neden: 'Ayakta durmak bir eylem: {have been} + {-ing}.', ipucu: ['{for an hour}: süre var.', 'Eylemde {been} yanına {-ing} gelir.'] },
      { id: 'n6', tur: 'diz', durum: 'Yeni iş arkadaşınla tanışıyorsun.', tr: 'Ne zamandır burada çalışıyorsun?', parca: ['How long', 'have', 'you', 'worked', 'here?'], sahte: ['do'],
        neden: 'Süre sorusunu {have} kurar. {How long have you been working here?} de olur.', ipucu: ['{How long} hangi yardımcı fiili ister: {do} mu, {have} mi?', '{have} + {you} + üçüncü biçim.'] },
      { id: 'n7', tur: 'yaz', zaman: 'perfect', kok: 'see', fiil: 'have / not / see', durum: 'Deniz’i en son yazın gördün.', cumle: 'I ___ Deniz since the summer.', cevap: ['haven’t seen', 'have not seen'],
        tr: 'Deniz’i yazdan beri görmedim.', neden: 'Yazdan bugüne hiç: {haven’t} + {seen}.', ipucu: ['{I} ile {haven’t}.', '{see} fiilinin üçüncü biçimi {saw} değil.'] },
      { id: 'n8', tur: 'sec', durum: 'Bu köyde doğdun, hiç ayrılmadın.', cumle: 'I ___ in this village.',
        secenek: ['have always lived', ['am always living', '{am always -ing} bir yakınma tonu taşır. Burada bütün hayatını anlatıyorsun.'], ['have always been living', '{always} bütün dönemi tek parça sayar. Bu yüzden {-ing} kullanılmaz.']],
        tr: 'Hep bu köyde yaşadım.', neden: '{always} doğduğun günden bugüne bütün zamanı kapsar. Böyle bir bütünde {-ing} gelmez: {have always lived}.', ipucu: ['{live} iki biçimi de alırdı, ama burada {always} var.', '{always} yanında {-ing} istemez.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'perfect', kok: 'know', fiil: 'have / know', durum: 'Nora sana kuzenini soruyor. Meğer onu çok eskiden tanıyorsun.', diyalog: [['Nora', 'Do you know my cousin Sam?'], ['Sen', 'Of course! I ___ him for years.'], ['Nora', 'What a small world!']], cevap: ['have known'],
        tani: { 'have been knowing': 'Süreyi doğru gördün. {know} durum fiili olduğu için {-ing} almaz: {have known}.', know: 'Yalnızca bugün için yeterdi. {for years} geriye uzanıyor: {have known}.' },
        tr: 'Tabii ki! Onu yıllardır tanıyorum.', neden: 'Tanışıklık yıllar önce başladı, bugün de sürüyor. {know} durum fiili olduğu için {-ing} almaz: {have known}.', ipucu: ['Nora {Do you know} dedi. Süre eklenince fiil nasıl değişir?'] },
      { id: 'o2', tur: 'yaz', zaman: 'perfect', kok: 'be', fiil: 'you / have / be', durum: 'Sam et yemediğini söylüyor. Ne zamandır böyle olduğunu sor.', diyalog: [['Sam', 'No meat for me, thanks. I’m a vegetarian.'], ['Sen', 'Oh, how long ___ a vegetarian?'], ['Sam', 'Since I was twelve.']], cevap: ['have you been'],
        tani: { 'are you': '{are} yalnızca bugünü gösterir. {How long} geçmişten bugüne uzanan süreyi istiyor.' },
        tr: 'Ne zamandır vejetaryensin?', neden: 'Sam {since} ile cevap veriyor: {have you been}.', ipucu: ['Sam’in cümlesindeki {am} soruda hangi hâle girer?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'İki arkadaş aynı şeyi iki ayrı biçimde söyledi.', diyalog: [['Kerem', 'I’ve lived here for years.'], ['Mina', 'I’ve been living here for years.']],
        secenek: ['İkisi de doğru. {live} süre söylerken iki biçimi de alır.', ['Yalnızca Mina’nınki. Süre varsa {-ing} gerekir.', 'Durum fiilleri süre söylerken de {-ing} almaz; {live} ise iki biçime de açıktır.'], ['Yalnızca Kerem’inki. {live} hiçbir zaman {-ing} almaz.', '{live}, {know} gibi değildir. {I’m living with friends} de kurulur.']],
        tr: 'Yıllardır burada yaşıyorum.', neden: '{live} ve {work} ile {have lived} ve {have been living} arasında önemli bir fark yoktur.', ipucu: ['{live} ve {work} bu konuda özel iki fiildir.'] },
      { id: 'o4', tur: 'uret', enAz: 3, durum: 'Nora sevdiği bir eşyadan söz etti. Sen de uzun zamandır sende olan bir şeyi, uzun zamandır tanıdığın birini ve uzun zamandır yapmadığın bir işi anlat.', diyalog: [['Nora', 'I’ve had this bag for ten years.'], ['Sen', '...']],
        olcut: ['Eşya için {have had}, kişi için {have known} kullandım.', '{I haven’t ... for/since} ile bir cümle kurdum.', 'Nora’ya {How long ... ?} ile bir soru sordum.'], ornek: 'It’s lovely! I’ve had this coat since university. I’ve known the tailor for years. I haven’t bought new clothes for a long time. How long have you had those shoes?' },
      { id: 'o5', tur: 'sec', durum: 'Müdür Ece’yi arıyor. Toplantı dokuzda başladı, hâlâ sürüyor.', diyalog: [['Müdür', 'Is Ece still in the meeting?'], ['Sen', 'Yes. She ___ in there since nine.']],
        secenek: ['has been', ['is', '{Yes, she is} yeterdi. Ama {since nine} dokuzdan bugüne uzanıyor.'], ['has being', '{has} yanında üçüncü biçim gelir: {been}.']],
        tr: 'Evet. Dokuzdan beri orada.', neden: 'Hâlâ süren bir durumun başlangıcı: {has been}.', ipucu: ['{since nine} hangi biçimi çağırıyor?'] },
      { id: 'o6', tur: 'yaz', zaman: 'perfect', kok: 'call', fiil: 'have / not / call', durum: 'Kerem taşındı. İki haftadır telefonu çalmadı.', diyalog: [['Ece', 'Any news from Kerem?'], ['Sen', 'No. He ___ for two weeks.']], cevap: ['hasn’t called', 'has not called'],
        tr: 'Hayır. İki haftadır aramadı.', neden: 'Son aramadan bugüne hiç: {hasn’t called}.', ipucu: ['İki hafta önceden bugüne uzanan bir “hiç”. Özne {he}.'] },
      { id: 'o7', tur: 'diz', durum: 'Kolundaki eski saati soruyorlar.', tr: 'Bu saat çocukluğumdan beri bende.', parca: ['I’ve', 'had', 'this watch', 'since', 'I was a child.'], sahte: ['for'],
        neden: 'Başlangıç noktası bir cümle: {since I was a child}. Sahip olma hâlâ sürüyor: {have had}.', ipucu: ['“Çocukluğumdan beri” bir miktar mı, başlangıç noktası mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Hayatındaki kalıcı şeyleri anlat: bir insan, bir eşya, yaşadığın yer, bir alışkanlık, bir merak. Her biri ne zamandır hayatında?',
        olcut: ['{have known} ve {have had} doğru yerde.', 'Eylemde {have been} + {-ing} kullandım.', 'Hepsi bugün hâlâ geçerli.'], ornek: 'I’ve known my best friend since we were five. I’ve had my bike for eight years. I’ve lived in this town since 2012. I’ve been running for two years. I’ve always loved the sea.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Asansörde yıllardır selamlaştığın ama hiç konuşmadığın komşunla sohbet et. Ona {How long ... ?} ile üç soru sor, sonra kendini anlat.', kariyer: 'Yeni katıldığın ekipte bir öğle arası. Üç kişiye {How long ... ?} ile soru sor, sonra kendi geçmişini anlat.',
        olcut: ['Üç sorum da {have/has} ile kuruldu.', 'Soruların en az biri {be}, biri eylem fiiliyle.', 'Sohbeti iki kişiyi de canlandırarak sesli yaptım.'], ornek: 'How long have you been here? How long have you known Mina? How long has she been the manager? I’ve been a teacher for ten years. I’ve worked in three schools.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Uzun zamandır yapmadığın dört şeyi düşün. En son ne zaman yapmıştın? {I haven’t ... since/for ...} ile söyle, birini bu hafta yapmaya söz ver.',
        olcut: ['{for} yanında miktar, {since} yanında başlangıç var.', 'Üçüncü biçimlerimi kontrol ettim.', 'Söz verdiğim şey gerçekçi.'], ornek: 'I haven’t written a letter for years. I haven’t seen my cousins since the wedding. I haven’t swum since last summer. I haven’t called my aunt for a month. I’ll call her tonight!' },
      { id: 'z4', tur: 'uret', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Hesap ekranları ve tabelalar süreyi kısaca yazar: {Member since 2019}, {Open since 1994}. İki örnek bul ve tam cümleye çevir. Sonra kendi {Member since} cümleni kur.',
        olcut: ['Gerçek bir ifade buldum.', 'Eksik özneyi ve {have/has been} parçasını ben ekledim.', 'Kendi cümlem doğru bir tarih taşıyor.'], ornek: 'Member since 2019 → I’ve been a member since 2019. Open since 1994 → This cafe has been open since 1994. I’ve been a tea drinker since I was a child.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Sam ___ in hospital for three days. Let’s visit him tonight.', secenek: ['has been', ['is', '{for three days} geriye uzanan süreyi istiyor. {is} yalnızca bugünü gösterir.'], ['has be', '{has} yanında üçüncü biçim gelir: {been}.'], ['have been', '{Sam} ile {have} değil {has} gelir.']], tr: 'Sam üç gündür hastanede. Bu akşam ziyaret edelim.', neden: 'Hâlâ orada ve süresi belli: {has been}.' },
      { id: 'h2', tur: 'yaz', zaman: 'perfect', kok: 'own', fiil: 'have / own', cumle: 'My grandparents ___ this restaurant since 1998.', cevap: ['have owned'], tani: { 'have been owning': '{own} durum fiili: sahip olmak. Süre söylerken de {-ing} almaz.' }, tr: 'Bu lokanta 1998’den beri dedemle ninemin.', neden: 'Sahiplik sürüyor: {have owned}.' },
      { id: 'h3', tur: 'sec', cumle: 'How long ___ for this company?', secenek: ['have you been working', ['are you working', '{How long} geçmişten bugüne süre soruyor. {are} yalnızca bugünü gösterir.'], ['do you work', 'Yalın biçim genel durumu anlatır, süreyi taşımaz.'], ['have you been work', '{been} tamam ama fiil {-ing} almamış.']], tr: 'Ne zamandır bu şirkette çalışıyorsun?', neden: 'Hâlâ süren bir iş: {have you been working}. {have you worked} de olurdu.' },
      { id: 'h4', tur: 'yaz', zaman: 'perfectSurer', kok: 'snow', fiil: 'have been / snow', cumle: 'It ___ since yesterday evening.', cevap: ['has been snowing'], tr: 'Dün akşamdan beri kar yağıyor.', neden: 'Eylem sürüyor, başlangıcı belli: {has been snowing}.' },
      { id: 'h5', tur: 'sec', cumle: 'We ___ each other since the wedding.', secenek: ['haven’t seen', ['don’t see', '{since the wedding} düğünden bugüne uzanıyor. {don’t} o süreyi taşımaz.'], ['haven’t saw', '{saw} ikinci biçim. {haven’t} yanında {seen} gelir.'], ['aren’t seeing', 'Bu biçim yalnızca şu sıraya bakar.']], tr: 'Düğünden beri birbirimizi görmedik.', neden: 'Son görüşmeden bugüne hiç: {haven’t seen}.' },
      { id: 'h6', tur: 'diz', tr: 'Ne zamandır buradasın?', parca: ['How long', 'have', 'you', 'been', 'here?'], sahte: ['are'], neden: 'Türkçede fiil bile yok, İngilizcede {have been} gerekir.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'perfect', kok: x.d.f, fiil: 'have / ' + x.d.f, cumle: x.k.en + ' ___ ' + x.d.son + ' ' + x.z[0] + '.', cevap: [x.hv + ' ' + x.v3], tr: x.tr, neden: 'Durum bugün de sürüyor ve ne zamandır sürdüğü söyleniyor: {' + x.hv + ' ' + x.v3 + '}.' };
      },
      function () {
        var x = kur(), ing = T.dil.ing(x.d.f);
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.d.son + ' ' + x.z[0] + '.',
          secenek: [x.hv + ' ' + x.v3, [x.simdi, 'Yalnızca bugünü anlatır. {' + x.z[0] + '} geçmişten bugüne uzanan süreyi istiyor.'], [x.hv + ' ' + (x.d.f === 'be' ? 'being' : 'been ' + ing), x.d.f === 'be' ? '{' + x.hv + '} yanında {being} değil {been} gelir.' : '{' + x.d.f + '} durum fiili. Süre söylerken de {-ing} almaz.'], [x.ters + ' ' + x.v3, 'Yapı doğru ama özne {' + x.k.en + '}. Ona {' + x.hv + '} uyar.']],
          tr: x.tr, neden: 'Süren durum + süre: {have/has} + üçüncü biçim.' };
      },
      function () {
        var k = R.sec(O.kisiler), e = O.eylem(), hv = k.uc ? 'hasn’t' : 'haven’t', v3 = T.dil.v3(e.f), z = R.sec([['for ages', 'uzun zamandır'], ['since May', 'mayıstan beri'], ['for two weeks', 'iki haftadır']]);
        return { tur: 'yaz', zaman: 'perfect', kok: e.f, fiil: 'have / not / ' + e.f, cumle: k.en + ' ___ ' + e.son + ' ' + z[0] + '.', cevap: [hv + ' ' + v3], tr: O.bas((k.k ? '' : k.tr + ' ') + z[1] + ' ' + O.tr.gecmisDegil(e, k.k)) + '.', neden: 'Son seferden bugüne hiç: {' + hv + ' ' + v3 + '}.' };
      }
    ]
  });
})();
