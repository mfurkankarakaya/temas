/* Ünite 15: Past perfect */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  function kur() {
    var k = R.sec(O.kisiler), e = O.eylem();
    return { k: k, e: e, hv: k.uc ? 'has' : 'have', v2: T.dil.v2(e.f), v3: T.dil.v3(e.f), ing: T.dil.ing(e.f), z: k.k ? ['When you arrived', 'Sen geldiğinde'] : ['When I arrived', 'Ben geldiğimde'], b: k.k ? ['By the time you arrived', 'Sen gelene kadar'] : ['By the time I arrived', 'Ben gelene kadar'] };
  }
  function kisi(x) { return x.k.k ? '' : (x.k.trK || x.k.tr) + ' '; }
  function ozne(x) { return /^(My|We)\b/.test(x.k.en) ? x.k.en.charAt(0).toLowerCase() + x.k.en.slice(1) : x.k.en; }

  T.unite({
    no: 15,
    slogan: 'Geçmişin de geçmişi var',
    kesif: {
      tur: 'varis',
      giris: 'Kerem’in çıkış saati sabit. Ece’nin geliş saatini değiştir. Cümle hangi noktada başka bir biçime geçiyor?',
      sonuc: 'Ece erken geldiğinde olaylar sırayla dizildi: {arrived}, sonra {left}. Geç geldiğinde Kerem’in çıkışı **o andan da önce** kaldı: {had left}. {had} geçmişte bir adım daha geri götürür.'
    },
    ogren: {
      sezdir: 'Koşarak gara girdin. Peron bomboş. {The train had left.} Senin varışın geçmişte. Trenin gidişi ondan **daha önce**. Geçmişin bir de geçmişi var.',
      mantik: [
        'Adı {past perfect}: {had} + üçüncü biçim. Geçmişte bir anı anlatırken, o andan **daha önce** olmuş bir işe dönmeni sağlar. Türkçedeki “-mişti” çoğu kez buna karşılık gelir.',
        'Tek başına bir geçmiş olayı için gerekmez. {Yesterday I went to the cinema} yeter. {had} ancak iki an varsa ve sen geriye dönüyorsan işe yarar.'
      ],
      kurulum: [
        ['Olumlu', 'I had left. / She had seen it.', 'Bütün kişilerde had. Kısası: I’d, she’d'],
        ['Olumsuz', 'They hadn’t eaten.', 'had + not'],
        ['Soru', 'Had you met before?', 'had öznenin önünde']
      ],
      kullanim: [
        { ad: 'Hikâyede geriye dönmek', ac: 'Anlatının anı past simple, ondan öncesi {had done}.', gunluk: [['I opened my bag and saw that I had forgotten the tickets.', 'Çantamı açtım ve biletleri unuttuğumu gördüm.'], ['The streets were white. It had snowed in the night.', 'Sokaklar bembeyazdı. Gece kar yağmıştı.']], kariyer: [['The client was angry because we had sent the wrong file.', 'Müşteri kızgındı çünkü yanlış dosya göndermiştik.']] },
        { ad: 'already, just, never', ac: '{had} ile fiilin arasına girerler.', gunluk: [['When we got there, they had already eaten.', 'Biz vardığımızda onlar çoktan yemişti.'], ['I had never seen so many stars.', 'Hiç o kadar çok yıldız görmemiştim.']], kariyer: [['She had just finished the report when the lights went out.', 'Işıklar söndüğünde raporu yeni bitirmişti.']] },
        { ad: 'by the time: o ana kadar', ac: '“-ene kadar” anlamı {had done} ile çok sık gelir.', gunluk: [['By the time I got to the kitchen, the kids had finished the cake.', 'Ben mutfağa varana kadar çocuklar pastayı bitirmişti.']], kariyer: [['By the time we arrived, they had started the meeting.', 'Biz varana kadar toplantıya başlamışlardı.']] },
        { ad: 'have done ile had done', ac: 'Bugünden geriye bakınca {have}, geçmişteki bir andan geriye bakınca {had}.', gunluk: [['I’m not hungry. I’ve just eaten.', 'Aç değilim. Yeni yedim.'], ['I wasn’t hungry. I’d just eaten.', 'Aç değildim. Yeni yemiştim.']], kariyer: [['The room is empty. They’ve moved the desks.', 'Oda boş. Masaları taşıdılar.'], ['The room was empty. They’d moved the desks.', 'Oda boştu. Masaları taşımışlardı.']] },
        { ad: 'Sıra zaten belliyse', ac: 'Olayları sırayla anlatıyorsan past simple yeter. {after} ve {before} sırayı gösterdiği için iki biçim de olur.', gunluk: [['I got up, had a shower and left.', 'Kalktım, duş aldım ve çıktım.'], ['After I had locked the door, I ... / After I locked the door, I ...', 'Kapıyı kilitledikten sonra ... (İkisi de olur.)']], kariyer: [['He signed the form and gave it back.', 'Formu imzaladı ve geri verdi.']] }
      ],
      yazim: [
        ['I had gone → I’d gone, she had seen → she’d seen', '’d hem had hem would olabilir. Arkasından üçüncü biçim geliyorsa had’dir.'],
        ['had had', 'I’d had lunch: ilki yardımcı fiil, ikincisi “yemek” fiili. Yan yana gelmesi doğrudur.']
      ],
      tuzaklar: [
        { yanlis: 'Yesterday I had gone to the cinema.', dogru: 'Yesterday I went to the cinema.', neden: 'Türkçede “dün sinemaya gitmiştim” deriz. İngilizcede tek bir olay için {had} gerekmez; {had} ikinci, daha önceki olay içindir.' },
        { yanlis: 'When we arrived, the film has started.', dogru: 'When we arrived, the film had started.', neden: 'Varış geçmişte. Ondan öncesine {has} değil {had} götürür.' },
        { yanlis: 'She had went home.', dogru: 'She had gone home.', neden: '{had} yanında da üçüncü biçim gelir: {go, went, gone}.' },
        { yanlis: 'The train was already left.', dogru: 'The train had already left.', neden: '“Gitmişti” derken yardımcı fiil olarak {was} akla gelir. Bu yapının yardımcı fiili {had}.' },
        { yanlis: 'I hadn’t never flown before.', dogru: 'I had never flown before.', neden: 'Türkçede “hiç uçmamıştım” iki olumsuz taşır. İngilizcede {never} tek başına yeter.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'When I got home, everyone had gone to bed.', durum: 'Eve girdiğin anda ev nasıldı?', secenekTr: true,
        secenek: ['Sessizdi, herkes çoktan yatmıştı.', ['Herkes ayaktaydı, ben gelince yattılar.', 'O zaman {everyone went to bed} denirdi: önce geldim, sonra yattılar.'], ['Herkes tam o sırada yatmaya gidiyordu.', 'O zaman {everyone was going to bed} denirdi. {had gone} işin bittiğini söyler.']],
        tr: 'Eve geldiğimde herkes yatmıştı.', neden: '{got} anlatının anı, {had gone} ondan öncesi.', ipucu: ['İki olay var. Hangisi önce oldu?', '{had} seni gelişinden önceye götürüyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Dün kasada zor durumda kaldın. Cüzdan evdeydi.', cumle: 'I couldn’t pay because I ___ my wallet at home.',
        secenek: ['had left', ['have left', 'Kasadaki an geçmişte kaldı. O andan öncesine {have} değil {had} götürür.'], ['had leave', '{had} yanında üçüncü biçim gelir: {left}.']],
        tr: 'Ödeyemedim çünkü cüzdanımı evde bırakmıştım.', neden: 'Önce cüzdan evde kaldı, sonra ödeyemedin: {had left}.', ipucu: ['Hangisi önce: cüzdanı bırakmak mı, kasada durmak mı?', '{had} + üçüncü biçim.'] },
      { id: 'n3', tur: 'diz', durum: 'Perona vardığında kimse yoktu.', tr: 'Tren çoktan gitmişti.', parca: ['The train', 'had', 'already', 'left.'], sahte: ['was'],
        neden: 'Senin varışından önce gitmiş: {had left}. {already} araya girer.', ipucu: ['“Gitmişti”nin yardımcı fiili {was} mı, {had} mi?', '{already}, {had} ile fiilin arasında durur.'] },
      { id: 'n4', tur: 'yaz', zaman: 'pastPerfect', kok: 'eat', fiil: 'had / eat', durum: 'Akşam arkadaşların pizza söyledi, sen istemedin.', cumle: 'I wasn’t hungry because I ___ a big lunch.', cevap: ['had eaten'],
        tr: 'Aç değildim çünkü çok öğle yemeği yemiştim.', neden: 'Öğle yemeği akşamdan önceydi: {had} + {eaten}.', ipucu: ['{wasn’t} akşamı anlatıyor. Yemek ondan önce.', '{eat, ate, ...}'] },
      { id: 'n5', tur: 'sec', durum: 'Nora ilk kez ata biniyordu.', cumle: 'Nora was nervous. She ___ a horse before.',
        secenek: ['had never ridden', ['has never ridden', '{was nervous} geçmişte bir an. O andan geriye {had} bakar.'], ['had never rode', '{rode} ikinci biçim. {had} yanında {ridden} gelir.']],
        tr: 'Nora gergindi. Daha önce hiç ata binmemişti.', neden: 'O güne kadarki deneyimi: {had never ridden}.', ipucu: ['Anlatının anı {was}. Bugün değil.', '{ride, rode, ...}'] },
      { id: 'n6', tur: 'diz', durum: 'Çocukluğunun geçtiği eve yıllar sonra gittin.', tr: 'Evi tanımadım çünkü onu boyamışlardı.', parca: ['I didn’t recognise', 'the house', 'because', 'they had', 'painted it.'], sahte: ['they have'],
        neden: 'Boya, senin ziyaretinden önce yapılmış: {had painted}.', ipucu: ['Ziyaret geçmişte. Boya ondan da önce.', '{have} bugünden, {had} geçmişten geriye bakar.'] },
      { id: 'n7', tur: 'yaz', zaman: 'pastPerfect', kok: 'water', fiil: 'had / water', durum: 'Tatilden döndünüz. Saksılar kupkuruydu.', cumle: 'The plants were dry. Nobody ___ them.', cevap: ['had watered'],
        tr: 'Bitkiler kuruydu. Kimse onları sulamamıştı.', neden: 'Kuruluğun nedeni daha önceye ait: {had watered}. Olumsuzluğu {nobody} veriyor.', ipucu: ['{Nobody} zaten olumsuz. {not} gerekir mi?', '{had} + düzenli fiilin üçüncü biçimi.'] },
      { id: 'n8', tur: 'sec', durum: 'Ali’yi beklediniz. O gelince sofraya oturdunuz.', cumle: 'We waited for Ali. When he arrived, we ___ dinner.',
        secenek: ['started', ['had started', 'O zaman yemek Ali gelmeden başlamış olurdu. Oysa onu beklediniz.'], ['have started', '{arrived} geçmişte. {have} bugüne bağlar.']],
        tr: 'Ali’yi bekledik. O gelince yemeğe başladık.', neden: 'Önce geldi, sonra başladınız. Olaylar sırayla: past simple.', ipucu: ['Hangisi önce oldu: geliş mi, yemek mi?', '{had} yalnızca **daha önce** olan iş içindir.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'pastPerfect', kok: 'leave', fiil: 'had / already / leave', durum: 'Partiye onda vardın. Kerem dokuzda çıkmış.', diyalog: [['Nora', 'Did you see Kerem at the party?'], ['Sen', 'No. When I got there, he ___.'], ['Nora', 'What a pity!']], cevap: ['had already left', 'had left'],
        tr: 'Hayır. Ben vardığımda o çoktan çıkmıştı.', neden: 'Çıkışı senin varışından önce: {had already left}.', ipucu: ['{already}, {had}’den önce mi sonra mı gelir?'] },
      { id: 'o2', tur: 'yaz', zaman: 'pastPerfect', kok: 'meet', fiil: 'you / had / meet', durum: 'Sam dün kardeşinle tanışmış gibi konuşuyor. Daha önce karşılaşıp karşılaşmadıklarını sor.', diyalog: [['Sam', 'I had a long talk with your brother yesterday.'], ['Sen', 'Really? ___ him before?'], ['Sam', 'No, it was the first time.']], cevap: ['Had you met'],
        tr: 'Gerçekten mi? Onunla daha önce tanışmış mıydın?', neden: 'Dünkü konuşmadan öncesini soruyorsun: {Had you met}.', ipucu: ['{before}: dünden önce. Soruda {had} öne geçer.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem dünü anlatıyor. Cümlesinde bir şey fazla mı?', diyalog: [['Kerem', '{Yesterday I had gone to the cinema} dedim. “Gitmiştim” demek istedim.', 'tr'], ['Mina', 'Tek bir olay anlatıyorsan {had} neye bakıyor?', 'tr']],
        secenek: ['Mina haklı. Tek olay için {I went to the cinema yesterday} yeter.', ['Kerem haklı. “-mişti” olan her cümle {had} ister.', 'Türkçedeki “-mişti” bazen yalnızca “dün oldu” demektir. İngilizcede {had} ikinci bir geçmiş anı ister.'], ['İkisi de değil. {I have gone to the cinema yesterday} olmalı.', '{yesterday} bitmiş bir zaman. {have} ile yan yana gelmez.']],
        tr: 'Dün sinemaya gittim.', neden: '{had} için iki an gerekir: anlattığın an ve ondan öncesi.', ipucu: ['Cümlede kaç olay var?'] },
      { id: 'o4', tur: 'uret', enAz: 3, durum: 'Hikâyeyi sen sürdür: Kapıyı açtığında ne gördün, sen yokken neler olmuştu?', diyalog: [['Nora', 'What happened when you got home?'], ['Sen', '...']],
        olcut: ['Gördüklerim past simple, daha önce olanlar {had} + üçüncü biçim.', '{already} ya da {never} kullandım.', 'Hangi olayın önce olduğu anlaşılıyor.'], ornek: 'I opened the door and stopped. Someone had moved all the furniture. The cat had eaten my lunch. My brother had already cleaned the kitchen, but he had broken two plates.' },
      { id: 'o5', tur: 'sec', durum: 'Dün gece film izlendi, sen odandaydın.', diyalog: [['Ece', 'Why didn’t you watch the film with us last night?'], ['Sen', 'I ___ it twice before.']],
        secenek: ['had seen', ['had saw', '{saw} ikinci biçim. {had} yanında {seen} gelir.'], ['was seen', 'Bu “görüldüm” demek olurdu. Yardımcı fiil {had}.']],
        tr: 'Daha önce iki kez izlemiştim.', neden: 'Dün geceden önceki deneyim: {had seen}.', ipucu: ['{see, saw, ...}'] },
      { id: 'o6', tur: 'yaz', zaman: 'pastPerfect', kok: 'forget', fiil: 'had / forget', durum: 'Bu sabah ofis buz gibiydi. Akşam pencere açık kalmış.', diyalog: [['Müdür', 'Why was the office so cold this morning?'], ['Sen', 'Someone ___ to close the window last night.']], cevap: ['had forgotten'],
        tr: 'Biri dün gece pencereyi kapatmayı unutmuş.', neden: 'Soğuğun nedeni sabahtan önce: {had forgotten}.', ipucu: ['Unutma, sabahki soğuktan önce oldu. {forget, forgot, ...}'] },
      { id: 'o7', tur: 'diz', durum: 'Pastaneye beş dakika geç kaldınız.', tr: 'Oraya vardığımızda dükkân kapanmıştı.', parca: ['When', 'we got there,', 'the shop', 'had', 'closed.'], sahte: ['has'], alternatif: ['The shop had closed when we got there'],
        neden: 'Kapanış varıştan önce: {had closed}.', ipucu: ['{got} geçmişte bir an. Öncesine hangi yardımcı fiil götürür?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Bir an seç: bir kapıyı açtığın, bir yere geç kaldığın ya da bir şeyi fark ettiğin an. Önce o anı anlat, sonra o andan önce olmuş üç şeyi söyle.',
        olcut: ['Anlatının anı past simple.', 'Öncesi {had} + üçüncü biçim.', 'Tek başına duran olaylarda {had} kullanmadım.'], ornek: 'I got to the station at nine. The platform was empty. The train had left. My friends had bought my ticket, and they had waited for half an hour. I sat down and laughed.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Hayatında bir “ilk” anlat: ilk uçuşun, ilk evden ayrılışın, denizi ilk görüşün. O güne kadar neleri hiç yapmamıştın?', kariyer: 'İlk iş gününü anlat. O güne kadar neleri hiç yapmamıştın, neleri öğrenmiştin, sen gelmeden önce ofiste neler olmuştu?',
        olcut: ['{had never} ile en az iki cümle kurdum.', 'O günü past simple ile anlattım.', 'Bugünle karşılaştırırsam {have} kullandım.'], ornek: 'I started my first job when I was twenty-two. I had never worked in an office before. I had never written a report. The last person had left a week earlier, and nobody had cleaned the desk. I was nervous, but everyone was kind.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Dedektif raporu yaz. Odaya girdin: masa dağınık, pencere açık, çay hâlâ sıcaktı. Sen gelmeden önce neler olmuştu? Tahminlerini {I think} ile söyle.',
        olcut: ['Gördüklerim {was/were} ile.', 'Çıkarımlarım {had} + üçüncü biçim.', 'En az bir {had just} cümlem var.'], ornek: 'The window was open and the tea was still hot. I think someone had just left. They had looked for something on the desk. They hadn’t closed the drawer. They had jumped out of the window!' },
      { id: 'z4', tur: 'uret', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Hikâye, oyun metni, film özeti ya da şarkı sözünde {had} + üçüncü biçim geçen bir yer bul. Hangi andan geriye bakıyor? Bulamazsan bildiğin bir masalı iki cümleyle anlat.',
        olcut: ['Anlatının anını ve öncesini ayırdım.', '{’d} gördüysem {had} mi {would} mu olduğuna baktım.', 'Aynı kalıpla kendi cümlemi kurdum.'], ornek: 'The three bears came home. Someone had eaten their soup. I came home last night. Someone had eaten my chocolate!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The house was quiet last night. Everyone ___ out.', secenek: ['had gone', ['had went', '{went} ikinci biçim. {had} yanında {gone} gelir.'], ['has gone', '{was quiet} geçmişte. O andan öncesine {had} götürür.'], ['had go', '{had} yanında üçüncü biçim gelir: {gone}.']], tr: 'Dün gece ev sessizdi. Herkes çıkmıştı.', neden: 'Sessizliğin nedeni ondan önce: {had gone}.' },
      { id: 'h2', tur: 'yaz', zaman: 'pastPerfect', kok: 'forget', fiil: 'had / forget', cumle: 'I couldn’t open the door because I ___ my keys.', cevap: ['had forgotten'], tr: 'Kapıyı açamadım çünkü anahtarlarımı unutmuştum.', neden: 'Unutma, kapının önündeki andan önce: {had forgotten}.' },
      { id: 'h3', tur: 'sec', cumle: 'I suddenly realised that I ___ a mistake.', secenek: ['had made', ['have made', '{realised} geçmişte. O andan öncesine {had} götürür.'], ['had make', '{had} yanında üçüncü biçim gelir: {made}.'], ['was made', 'Bu yapının yardımcı fiili {had}.']], tr: 'Birden bir hata yaptığımı fark ettim.', neden: 'Hata, fark etmeden önce yapıldı: {had made}.' },
      { id: 'h4', tur: 'yaz', zaman: 'pastPerfect', kok: 'fly', fiil: 'had / never / fly', cumle: 'Mina was excited on the plane. She ___ before.', cevap: ['had never flown'], tani: { 'had not flown': 'Bu da doğru bir cümle olurdu. Burada “hiç” anlamını {never} ile veriyoruz: {had never flown}.' }, tr: 'Mina uçakta heyecanlıydı. Daha önce hiç uçmamıştı.', neden: 'O güne kadarki deneyim: {had never flown}.' },
      { id: 'h5', tur: 'sec', cumle: 'We were late. The match ___ when we found our seats.', secenek: ['had already begun', ['had already began', '{began} ikinci biçim. {had} yanında {begun} gelir.'], ['has already begun', '{were late} geçmişte. {has} bugünden bakar.'], ['was already begun', 'Bu yapının yardımcı fiili {had}.']], tr: 'Geç kaldık. Yerimizi bulduğumuzda maç çoktan başlamıştı.', neden: 'Başlangıç, yerinizi bulmadan önce: {had begun}.' },
      { id: 'h6', tur: 'diz', tr: 'Daha önce hiç kar görmemiştim.', parca: ['I', 'had', 'never', 'seen', 'snow', 'before.'], sahte: ['have'], neden: '“Görmemiştim”: geçmişteki bir ana kadar. {had never seen}.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'pastPerfect', kok: x.e.f, fiil: 'had / ' + x.e.f, cumle: x.b[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + '.', cevap: ['had ' + x.v3], tr: x.b[1] + ' ' + kisi(x) + O.tr.misti(x.e, x.k.k) + '.', neden: 'Bu iş gelişten önce tamamlanmıştı: {had} + {' + x.v3 + '}.' };
      },
      function () {
        var x = kur(), ayri = x.v3 !== x.v2;
        return { tur: 'sec', cumle: x.b[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + '.',
          secenek: ['had ' + x.v3, [x.hv + ' ' + x.v3, 'Geliş geçmişte kaldı. O andan öncesine {' + x.hv + '} değil {had} götürür.'], ['had ' + x.e.f, '{had} yanında üçüncü biçim gelir: {' + x.v3 + '}.'], ayri ? ['had ' + x.v2, '{' + x.v2 + '} ikinci biçim. {had} yanında {' + x.v3 + '} gelir.'] : ['had ' + x.ing, '{had} yanında {-ing} değil, üçüncü biçim gelir.']],
          tr: x.b[1] + ' ' + kisi(x) + O.tr.misti(x.e, x.k.k) + '.', neden: 'İki an var; bu iş daha önce olanı: {had ' + x.v3 + '}.' };
      },
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'pastPerfect', kok: x.e.f, fiil: 'had / not / ' + x.e.f, cumle: x.z[0] + ', ' + ozne(x) + ' ___ ' + x.e.son + ' yet.', cevap: ['hadn’t ' + x.v3], tr: x.z[1] + ' ' + kisi(x) + 'henüz ' + O.tr.mistiDegil(x.e, x.k.k) + '.', neden: 'Geliş anına kadar olmamıştı: {hadn’t} + {' + x.v3 + '}.' };
      }
    ]
  });
})();
