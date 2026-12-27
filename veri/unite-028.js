/* Ünite 28: must ve can't ile güçlü çıkarım */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  var KISI = [['Ece', 'Ece', 'She'], ['Kerem', 'Kerem', 'He'], ['Mina', 'Mina', 'She'], ['Deniz', 'Deniz', 'He'], ['Nora', 'Nora', 'She'], ['Sam', 'Sam', 'He']];
  /* Şimdiki çıkarım: [ipucu, must/can’t, be’den sonrası, ipucu TR, çıkarım TR] */
  var SIMDI = {
    gunluk: [['K hasn’t slept for two days. P', 'must', 'very tired', 'K iki gündür uyumadı.', 'Çok yorgun olmalı.'], ['K has just eaten a whole pizza. P', 'can’t', 'hungry', 'K az önce koca bir pizza yedi.', 'Aç olamaz.'], ['K’s bike isn’t here. P', 'can’t', 'at home', 'K’nin bisikleti burada değil.', 'Evde olamaz.'], ['K has won the race. P', 'must', 'very happy', 'K yarışı kazandı.', 'Çok mutlu olmalı.']],
    kariyer: [['K has had six meetings today. P', 'must', 'exhausted', 'K’nin bugün altı toplantısı vardı.', 'Bitkin olmalı.'], ['K’s computer is off and the desk is empty. P', 'can’t', 'at work', 'K’nin bilgisayarı kapalı, masası boş.', 'İşte olamaz.'], ['K has got the job. P', 'must', 'very proud', 'K işi aldı.', 'Çok gururlu olmalı.'], ['K only started yesterday. P', 'can’t', 'the manager', 'K daha dün işe başladı.', 'Müdür olamaz.']]
  };
  /* Geçmişe çıkarım: [ipucu, fiil, devamı, ipucu TR, çıkarım TR] */
  var GECMIS = [['The lights are off and the car isn’t there. They', 'go', 'away for the weekend', 'Işıklar kapalı, araba yok.', 'Hafta sonu için bir yere gitmiş olmalılar.'], ['The ground is wet. It', 'rain', 'in the night', 'Yer ıslak.', 'Gece yağmur yağmış olmalı.'], ['My keys aren’t in my bag. I', 'leave', 'them at work', 'Anahtarlarım çantamda değil.', 'Onları işte bırakmış olmalıyım.'], ['The milk has gone. Someone', 'drink', 'it', 'Süt bitmiş.', 'Biri içmiş olmalı.'], ['The cake has disappeared. The kids', 'eat', 'it', 'Pasta ortadan kaybolmuş.', 'Çocuklar yemiş olmalı.']];
  function kisi(s, k) { return s.split('K').join(k[0]).split('P').join(k[2]); }
  function kisiTr(s, k) { return s.replace('K’nin', k + ({ Ece: '’nin', Kerem: '’in', Mina: '’nın', Deniz: '’in', Nora: '’nın', Sam: '’in' })[k]).replace(/^K(?![a-zçğıöşü])/, k); }

  T.unite({
    no: 28,
    slogan: 'Görmedim ama biliyorum',
    kesif: {
      tur: 'tahmin',
      giris: 'Dedektif sensin. Kimse sana bir şey söylemedi, yalnızca ipuçları var. Her ipucundan çıkan en güçlü sonucu seç.',
      belirtiler: [
        { tr: 'Komşunun posta kutusu taşmış, perdeleri on gündür kapalı.', secenek: ['They must be on holiday.', 'They can’t be on holiday.'], ipucu: 'On gündür kimse yok. Bu neyi güçlendiriyor, neyi çürütüyor?', not: '✓ Başka açıklama akla gelmiyor: must.' },
        { tr: 'Kerem az önce iki tabak makarna bitirdi.', secenek: ['He can’t be hungry.', 'He must be hungry.'], ipucu: 'İki tabak yemiş biri hâlâ aç olabilir mi?', not: '✓ Aklın almıyor: can’t.' },
        { tr: 'Yerler ıslak ama gökyüzü masmavi.', secenek: ['It must have rained in the night.', 'It must be raining now.'], ipucu: 'Gökyüzü şu an masmavi. Islaklık ne zamandan kalmış?', not: '✓ İz bugünde, olay geçmişte: must have + üçüncü biçim.' }
      ],
      sonuc: 'Hiçbirini görmedin, ama kanıtlar seni bir sonuca götürdü. {must}: kesin öyledir. {can’t}: öyle olamaz. Olay geçmişteyse {must have, can’t have} + üçüncü biçim.'
    },
    ogren: {
      sezdir: 'Arkadaşın yirmi saatlik yoldan geldi, valizi kapıda. Sormana gerek yok: “Yorgun olmalısın.” {You must be tired.} Elinde itiraf değil, **kanıt** var. Kanıtın gösterdiği yere bakıp konuşuyorsun.',
      mantik: [
        '{must} “kesin öyledir”, {can’t} “öyle olamaz”. İkisi de kanıta dayalı güçlü çıkarım. Buradaki {must} zorunluluk değildir ve olumsuzu {mustn’t} değil, {can’t} olur.',
        'Şimdi için: {must/can’t} + yalın fiil ({be, know, live}) ya da {be} + {-ing}. Geçmiş için: {must have / can’t have} + üçüncü biçim. {couldn’t have} de {can’t have} yerine kullanılabilir.'
      ],
      kurulum: [
        ['Kesin öyle', 'She must be at home. / He must know you.', 'must + yalın fiil'],
        ['Öyle olamaz', 'It can’t be true. / They can’t live here.', 'can’t + yalın fiil'],
        ['Şu an sürüyor', 'You must be joking!', 'must be + -ing'],
        ['Geçmiş', 'I must have lost it. / She can’t have seen us.', 'have + üçüncü biçim']
      ],
      kullanim: [
        { ad: 'must: kanıt bunu gösteriyor', ac: 'Türkçedeki “-malı, -dır” ile iyi örtüşür.', gunluk: [['You’ve got three cats? You must love animals.', 'Üç kedin mi var? Hayvanları çok seviyor olmalısın.']], kariyer: [['You must be Nora. Welcome to the team!', 'Nora olmalısın. Ekibe hoş geldin!']] },
        { ad: 'can’t: aklım almıyor', ac: '“-emez, olamaz”: Kanıt öyle güçlü ki tersini düşünemiyorsun.', gunluk: [['Forty? You can’t be forty!', 'Kırk mı? Kırk yaşında olamazsın!']], kariyer: [['This number can’t be right. Let’s check it again.', 'Bu sayı doğru olamaz. Bir daha kontrol edelim.']] },
        { ad: 'must be + -ing', ac: 'Şu anda sürdüğünü çıkarıyorsun.', gunluk: [['I can smell onions. Dad must be cooking.', 'Soğan kokusu alıyorum. Babam yemek yapıyor olmalı.']], kariyer: [['Her line is busy. She must be talking to a client.', 'Hattı meşgul. Bir müşteriyle konuşuyor olmalı.']] },
        { ad: 'must have / can’t have done', ac: 'İz bugünde, olay geçmişte.', gunluk: [['The window’s broken. Someone must have thrown a ball.', 'Cam kırık. Biri top atmış olmalı.'], ['He walked past me. He can’t have seen me.', 'Yanımdan geçip gitti. Beni görmüş olamaz.']], kariyer: [['They haven’t replied. They can’t have got our email.', 'Cevap vermediler. E-postamız ellerine geçmiş olamaz.']] },
        { ad: 'Biliyorsan must deme', ac: 'Gördüğün ya da bildiğin şeyi doğrudan söyle.', gunluk: [['I can see her. She’s in the garden.', 'Onu görüyorum. Bahçede. (must gerekmez.)']], kariyer: [['I’ve just spoken to him. He’s at his desk.', 'Az önce konuştum. Masasında.']] }
      ],
      yazim: [
        ['must have → must’ve', 'Konuşmada “mastıv”. must of yazılmaz.']
      ],
      tuzaklar: [
        { yanlis: 'He mustn’t be hungry. He’s just eaten.', dogru: 'He can’t be hungry. He’s just eaten.', neden: '“Aç olmamalı” cümlesi {mustn’t} dedirtir. Çıkarımın olumsuzu {can’t}; {mustn’t} yasak bildirir (Ünite 32).' },
        { yanlis: 'She must to be tired.', dogru: 'She must be tired.', neden: '{must} yanında {to} olmaz, yalın fiil gelir.' },
        { yanlis: 'It must rained last night.', dogru: 'It must have rained last night.', neden: '“Yağmış olmalı” geçmişe bakar. Geçmişi {have} + üçüncü biçim taşır.' },
        { yanlis: 'They must went home.', dogru: 'They must have gone home.', neden: '{must} kendisi geçmişe girmez. {have} eklenir ve fiil üçüncü biçime geçer.' },
        { yanlis: 'You must are Kerem’s sister.', dogru: 'You must be Kerem’s sister.', neden: '{must} yanında {are} yalın hâline döner: {be}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'You must be Mina. I’m Nora.', durum: 'İstasyonda elinde “Mina” yazılı kâğıtla bekleyen biri sana bunu söylüyor. Ne demek istiyor?', secenekTr: true,
        secenek: ['Sen Mina olmalısın.', ['Mina olmak zorundasın.', 'Buradaki {must} zorunluluk değil. Kâğıda bakıp yürüdüğünü gördü ve sonuç çıkardı.'], ['Sen Mina olamazsın.', 'O zaman {You can’t be Mina} derdi.']],
        tr: 'Sen Mina olmalısın. Ben Nora.', neden: 'Kanıt: kâğıda doğru yürüyorsun. Sonuç: {must be}.', ipucu: ['Seni tanımıyor ama tahmini güçlü.', '{must} burada kural mı, çıkarım mı?'] },
      { id: 'n2', tur: 'diz', durum: 'Arkadaşın on iki saatlik otobüs yolculuğundan geldi.', tr: 'Yorgun olmalısın.', parca: ['You', 'must', 'be', 'tired.'], sahte: ['are'],
        neden: 'On iki saatlik yol yorgunluğun kanıtı, sen de ondan sonuç çıkarıyorsun. {must} yanında fiil yalın kalır: {be}.', ipucu: ['{must} yanında {are} mı, {be} mi?', '“-malısın” = {must}.'] },
      { id: 'n3', tur: 'sec', durum: 'Mina az önce kocaman bir öğle yemeği yedi, şimdi buzdolabını açıyor.', cumle: 'You ___ hungry again! We’ve just had lunch.',
        secenek: ['can’t be', ['mustn’t be', '{mustn’t} yasak bildirir. “Olamaz” çıkarımı {can’t} ile söylenir.'], ['can’t are', '{can’t} yanında yalın biçim gelir: {be}.']],
        tr: 'Yine acıkmış olamazsın! Daha yeni öğle yemeği yedik.', neden: 'Kanıt aksini gösteriyor: {can’t be}.', ipucu: ['“Olamaz” diyorsun.', '{must}’ın bu anlamdaki olumsuzu hangisi?'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'know', fiil: 'must / know', durum: 'Kerem’le Deniz’in aynı küçük köyde büyüdüğünü öğrendin.', cumle: 'There are only fifty people in that village. They ___ each other.', cevap: ['must know'],
        tani: { know: 'Kesin biliyorsan olurdu. Sen kanıttan sonuç çıkarıyorsun: {must know}.' },
        tr: 'O köyde yalnızca elli kişi var. Birbirlerini tanıyor olmalılar.', neden: 'Köyün küçüklüğü güçlü bir kanıt: {must} + yalın fiil.', ipucu: ['Kimse sana söylemedi, sonuç çıkarıyorsun.', '{must} yanında {to} olur mu?'] },
      { id: 'n5', tur: 'sec', durum: 'Sabah dışarı çıktın, arabaların üstü bembeyaz.', cumle: 'Look, everything is white! It ___ in the night.',
        secenek: ['must have snowed', ['must snowed', '{must} geçmişe kendisi girmez. Araya {have} gerekir.'], ['must have snow', '{have} yanında üçüncü biçim gelir: {snowed}.']],
        tr: 'Bak, her yer bembeyaz! Gece kar yağmış olmalı.', neden: 'İz şu anda, olay gece: {must have snowed}.', ipucu: ['Kar yağarken gördün mü?', '“-mış olmalı” = {must have} + ...'] },
      { id: 'n6', tur: 'diz', durum: 'Saat geç, komşunun ışıkları sönük, içeriden ses gelmiyor.', tr: 'Yatmış olmalılar.', parca: ['They', 'must', 'have', 'gone', 'to bed.'], sahte: ['went'],
        neden: 'Işıklar sönük, ses yok: Kanıt, olmuş bir işi gösteriyor. Geçmişe bakan çıkarım {must have} + üçüncü biçim ister.', ipucu: ['Yatma işi geçmişte, ev şu an sessiz.', '{have} yanında {went} mi, {gone} mı?'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'can / not / be', durum: 'Hesapta iki çay için 900 lira yazıyor.', cumle: 'Two teas for 900 lira? That ___ right!', cevap: ['can’t be', 'couldn’t be'],
        tani: { 'must not be': 'Çıkarımın olumsuzu {can’t} ile kurulur: “doğru olamaz”.', 'is not': 'Kesin biliyorsan olur. “Olamaz” şaşkınlığını {can’t be} verir.' },
        tr: 'İki çay 900 lira mı? Bu doğru olamaz!', neden: 'İki çayın 900 lira tutması olacak iş değil. “Doğru olamaz” demek {can’t be} ile kurulur, {mustn’t be} ile değil.', ipucu: ['“Olamaz!”', '{can’t} + yalın {be}.'] },
      { id: 'n8', tur: 'sec', durum: 'Ece’ye dün gece yazdın, mesajın yanında hâlâ tek işaret var. Her mesaja hemen cevap verir.', cumle: 'Ece hasn’t answered. She ___ my message.',
        secenek: ['can’t have seen', ['can’t saw', '{can’t} ile üçüncü biçim arasında {have} gerekir: {can’t have seen}.'], ['must have seen', 'Görseydi cevap verirdi. Kanıt görmediğini gösteriyor.']],
        tr: 'Ece cevap vermedi. Mesajımı görmüş olamaz.', neden: 'Kanıt “görmedi” diyor, olay geçmişte: {can’t have seen}.', ipucu: ['Kanıt hangi yönü gösteriyor: gördü mü, görmedi mi?', '{can’t have} + üçüncü biçim.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'must / have / leave', durum: 'Gözlüğün çantanda yok. En son kafede takmıştın.', diyalog: [['Nora', 'Where are your glasses?'], ['Sen', 'Oh no. I ___ them in the cafe.']], cevap: ['must have left'],
        tani: { 'must leave': 'Bu “bırakmam lazım” gibi duyulur. Olay geçmişte: {must have left}.', left: 'Kesin hatırlıyorsan olur. Sen sonuç çıkarıyorsun: {must have left}.' },
        tr: 'Eyvah. Onları kafede bırakmış olmalıyım.', neden: 'Kanıttan geçmişe çıkarım: {must have left}.', ipucu: ['Bırakırken fark etmedin. İzden yola çıkıyorsun.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'joke', fiil: 'must / be / joke', durum: 'Sam sabah yediye toplantı koyduğunu söylüyor. İnanamıyorsun.', diyalog: [['Sam', 'The meeting is at seven tomorrow. In the morning!'], ['Sen', 'Seven? You ___!'], ['Sam', 'Yes, I am. It’s at ten.']], cevap: ['must be joking'],
        tani: { 'must joke': 'Şu anda yaptığını düşünüyorsun: {must be} + {-ing}.', 'are joking': 'Emin olsaydın olurdu. Çıkarım tonunu {must be joking} verir.' },
        tr: 'Yedi mi? Şaka yapıyor olmalısın!', neden: 'Şu an süren iş için çıkarım: {must be} + {-ing}.', ipucu: ['Sam {I am} diye cevap verdi. {-ing} saklı.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem, tatilden dün dönen komşuları için bir cümle kurdu.', diyalog: [['Kerem', '“Yorgun olmamalılar, iki hafta dinlendiler” için {They mustn’t be tired} dedim.', 'tr'], ['Mina', 'Yorgun olmaları yasakmış gibi duyulmuş.', 'tr']],
        secenek: ['Mina haklı. Çıkarımın olumsuzu {can’t}: {They can’t be tired.}', ['Kerem haklı. {must}’ın olumsuzu her zaman {mustn’t} olur.', '{must} iki işe bakar: kural ve çıkarım. {mustn’t} yalnızca kuralın olumsuzudur.'], ['İkisi de olur, fark yalnızca vurguda.', '{mustn’t} “yasak”, {can’t} “olamaz” der. Dinleyen farklı şeyler anlar.']],
        tr: 'Yorgun olamazlar.', neden: 'Çıkarımda {must} ↔ {can’t}. Kuralda {must} ↔ {mustn’t} (Ünite 32).', ipucu: ['Kerem kural mı koyuyor, sonuç mu çıkarıyor?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora kapısında imzasız bir hediye buldu: bir kavanoz ev yapımı reçel ve Türkçe bir not. Birlikte çözün: kim bırakmış olmalı, kim bırakmış olamaz?', diyalog: [['Nora', 'Look, a jar of jam and a note! Who left it?'], ['Sen', '...']],
        olcut: ['En az bir {must have} ve bir {can’t have} var.', 'Her çıkarımın kanıtını söyledim.', 'Üçüncü biçimlerimi kontrol ettim.'], ornek: 'It must be from a neighbour. The note is in Turkish, so it can’t have been Sam. My aunt makes jam every summer. She must have left it this morning. She must like you!' },
      { id: 'o5', tur: 'sec', durum: 'Ofiste Mina’nın masasında buharı tüten bir kahve var, ama kendisi yok.', diyalog: [['Müdür', 'Has Mina gone home?'], ['Sen', 'No, her coffee is still hot. She ___ far away.']],
        secenek: ['can’t be', ['mustn’t be', '{mustn’t} yasak bildirir. “Uzakta olamaz” için {can’t be}.'], ['can’t have be', '{have} yanında üçüncü biçim gelir; ayrıca şu anı anlatıyorsun.']],
        tr: 'Hayır, kahvesi hâlâ sıcak. Uzakta olamaz.', neden: 'Sıcak kahve kanıtı şimdiyi gösteriyor: {can’t be}.', ipucu: ['Kahve sıcak: yeni kalkmış.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'can / not / have / get', durum: 'Davet ettiğiniz konuşmacı dün gelmedi. Her zaman haber verir.', diyalog: [['Ece', 'Why didn’t she come yesterday?'], ['Sen', 'I don’t know. She ___ our email.']], cevap: ['can’t have got', 'couldn’t have got', 'can’t have gotten'],
        tani: { 'must not have got': 'Anlaşılır, özellikle Amerika’da duyulur. Bu ünitede “olamaz” için {can’t have got} çalışıyoruz.', 'cannot get': 'Bu şimdi için olurdu. Dün gelmedi: {can’t have got}.' },
        tr: 'Bilmiyorum. E-postamız eline geçmiş olamaz.', neden: 'Gelmemesinden geçmişe çıkarım: {can’t have got}.', ipucu: ['“Almış olamaz”: olumsuz çıkarım, geçmiş olay.'] },
      { id: 'o7', tur: 'diz', durum: 'Arkadaşın “Çocukken bir çiftlikte yaşardık, elli tavuğumuz vardı,” dedi.', tr: 'Eğlenceli olmuş olmalı!', parca: ['That', 'must', 'have', 'been', 'fun!'], sahte: ['be'],
        neden: 'Geçmişteki bir dönem için tepki: {must have been}.', ipucu: ['Çiftlik geçmişte kaldı. {be} hangi biçime girer?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Bir kafede ya da otobüste gördüğün birini düşün (adını ve yüzünü anlatma, yalnızca ipuçlarını). Üç ipucundan üç sonuç çıkar. Biri geçmişe baksın.',
        olcut: ['Önce kanıt, sonra çıkarım.', '{must}, {can’t} ve {must have} geçti.', 'Bildiğim şeylerde {must} kullanmadım.'], ornek: 'He had flour on his hands. He must work in a bakery. He was yawning. He must have started work very early. He had no coat. He can’t live far away.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Eve geldin: kapı açık, ışıklar yanık, müzik çalıyor, masada iki fincan var. Telefonda arkadaşına anlat ve sesli düşün.', kariyer: 'Sabah ofise geldin: ekran açık, yazıcıda kırk sayfa var, pencere ardına kadar açık. Telefonda arkadaşına anlat ve sesli düşün.',
        olcut: ['Gördüklerimi {is/are} ile söyledim.', 'Çıkarımlarım {must} ve {can’t} ile.', 'Sonunda en güçlü açıklamayı seçtim.'], ornek: 'The computer is on and the printer is full. Someone must have worked all night. It can’t have been Mina because she’s on holiday. The window is open, so they must have been hot. It must have been Kerem. He has a big presentation today!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Arkadaşların sana dört cümle kuruyor: “Yarışı kazandım.” “Dün on saat bekledik.” “Üç dil biliyorum.” “Köpeğim ayakkabımı yedi.” Her birine {must} ile sıcak bir tepki ver.',
        olcut: ['Şimdiki duygu için {must be}, geçmiş için {must have been}.', 'Tepkilerim ilgi gösteriyor.', 'Hepsini uygun bir tonla sesli söyledim.'], ornek: 'You must be so happy! That must have been awful. You must love languages. You must have been angry, but it must have looked funny!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Polisiye dizilerde, oyunlarda ve haber yorumlarında {must have} ve {can’t have} ara. Bir örnek bul: kanıt neydi? Sonra evindeki küçük bir gizem için kendi çıkarımını yaz.',
        olcut: ['Gerçek bir örnek yakaladım.', 'Kanıtı ve sonucu ayırdım.', 'Kendi gizemimde iki seçenek değerlendirdim.'], ornek: 'He must have used the back door: the front door was locked. My mystery: One sock is missing. It can’t have walked away. The washing machine must have eaten it!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'They have a pool, a boat and three cars. They ___ rich.', secenek: ['must be', ['must to be', '{must} yanında {to} olmaz.'], ['must are', '{must} yanında {are} yalın hâline döner: {be}.'], ['can’t be', 'Kanıtlar tam tersini gösteriyor.']], tr: 'Havuzları, tekneleri ve üç arabaları var. Zengin olmalılar.', neden: 'Kanıtlar güçlü: {must be}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'forget', fiil: 'must / have / forget', cumle: 'Kerem isn’t here yet. He ___ about the lesson.', cevap: ['must have forgotten'], tr: 'Kerem hâlâ gelmedi. Dersi unutmuş olmalı.', neden: 'Gelmemesi kanıt, unutma geçmişte: {must have forgotten}.' },
      { id: 'h3', tur: 'sec', cumle: 'The restaurant is always empty. The food ___ very good.', secenek: ['can’t be', ['mustn’t be', '{mustn’t} yasak bildirir. Çıkarımın olumsuzu {can’t}.'], ['must be', 'Boş salon tersini gösteriyor.'], ['can’t being', '{can’t} yanında yalın {be} gelir.']], tr: 'Lokanta hep boş. Yemekleri pek iyi olamaz.', neden: 'Boş salon olumsuz bir kanıt: {can’t be}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'sleep', fiil: 'must / be / sleep', cumle: 'The baby is very quiet. She ___.', cevap: ['must be sleeping', 'must be asleep'], tani: { 'must sleep': 'Bu “uyuması lazım” gibi duyulur. Şu an süren iş: {must be sleeping}.' }, tr: 'Bebek çok sessiz. Uyuyor olmalı.', neden: 'Şu an için çıkarım: {must be} + {-ing}.' },
      { id: 'h5', tur: 'sec', cumle: 'Sam ___ this letter. It’s in perfect Turkish and he only knows ten words!', secenek: ['can’t have written', ['can’t wrote', '{can’t} ile üçüncü biçim arasında {have} gerekir.'], ['must have written', 'On kelime bilen biri kusursuz mektup yazamaz.'], ['can’t have wrote', '{have} yanında {written} gelir.']], tr: 'Bu mektubu Sam yazmış olamaz. Türkçesi kusursuz, o ise yalnızca on kelime biliyor!', neden: 'Olanaksız geçmiş: {can’t have written}.' },
      { id: 'h6', tur: 'diz', tr: 'Bir yanlışlık olmalı.', parca: ['There', 'must', 'be', 'some', 'mistake.'], sahte: ['is'], neden: '{There is} + {must} = {There must be}.' }
    ],

    uret: [
      function () {
        var k = R.sec(KISI), s = R.sec(SIMDI[T.ayar.oku('baglam')] || SIMDI.gunluk), ters = s[1] === 'must' ? 'can’t' : 'must', t = {};
        t['must not be'] = 'Çıkarımın olumsuzu {can’t}. {mustn’t} yasak bildirir.';
        t[T.dil.duzle(ters + ' be')] = 'Kanıta bir daha bak. Hangi yönü gösteriyor?';
        return { tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'must ya da can’t / be', tani: t, cumle: kisi(s[0], k) + ' ___ ' + s[2] + '.', cevap: [s[1] + ' be'], tr: kisiTr(s[3], k[1]) + ' ' + s[4], neden: s[1] === 'must' ? 'Kanıt bunu gösteriyor: {must be}.' : 'Kanıt aksini gösteriyor: {can’t be}.' };
      },
      function () {
        var g = R.sec(GECMIS), v3 = T.dil.v3(g[1]);
        return { tur: 'yaz', zaman: 'kalip', kok: g[1], fiil: 'must / have / ' + g[1], cumle: g[0] + ' ___' + (g[2] ? ' ' + g[2] : '') + '.', cevap: ['must have ' + v3], tr: g[3] + ' ' + g[4], kural: 'Olay geçmişte: {must have} + üçüncü biçim.', neden: 'İz şu anda, olay geçmişte: {must have} + {' + v3 + '}.' };
      },
      function () {
        var k = R.sec(KISI), s = R.sec(SIMDI[T.ayar.oku('baglam')] || SIMDI.gunluk), m = s[1] === 'must';
        return { tur: 'sec', cumle: kisi(s[0], k) + ' ___ ' + s[2] + '.',
          secenek: [s[1] + ' be', [m ? 'can’t be' : 'must be', 'Kanıt tam tersini gösteriyor.'], [m ? 'must is' : 'mustn’t be', m ? '{must} yanında yalın {be} gelir.' : '{mustn’t} yasak bildirir. Çıkarımın olumsuzu {can’t}.'], [s[1] + ' to be', '{' + s[1] + '} yanında {to} olmaz.']],
          tr: kisiTr(s[3], k[1]) + ' ' + s[4], neden: m ? 'Güçlü olumlu çıkarım: {must be}.' : 'Güçlü olumsuz çıkarım: {can’t be}.' };
      }
    ]
  });
})();
