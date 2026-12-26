/* Ünite 62: Fiil + edat + -ing (succeed in doing, insist on doing, accuse somebody of doing ...) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, fiil biçimi, edat, sapma edat, ikinci fiil, devam, TR] */
  var TEK = {
    gunluk: [
      ['Grandma always ', 'insists', 'on', 'for', 'pay', ' for dinner', 'Büyükannem hesabı ödemekte hep ısrar eder.'], ['I don’t ', 'feel', 'like', 'for', 'cook', ' tonight', 'Bu gece canım yemek yapmak istemiyor.'], ['We’re ', 'thinking', 'of', 'to', 'get', ' a dog', 'Köpek almayı düşünüyoruz.'],
      ['Ece ', 'dreams', 'of', 'to', 'live', ' by the sea', 'Ece deniz kenarında yaşamanın hayalini kuruyor.'], ['Sam ', 'apologised', 'for', 'of', 'break', ' the cup', 'Sam fincanı kırdığı için özür diledi.'], ['Kerem finally ', 'succeeded', 'in', 'to', 'open', ' the jar', 'Kerem sonunda kavanozu açmayı başardı.']
    ],
    kariyer: [
      ['The client ', 'insisted', 'on', 'for', 'see', ' the manager', 'Müşteri müdürü görmekte ısrar etti.'], ['They ', 'succeeded', 'in', 'to', 'sell', ' every ticket', 'Bütün biletleri satmayı başardılar.'], ['We ', 'decided', 'against', 'from', 'move', ' to a bigger office', 'Daha büyük bir ofise taşınmamaya karar verdik.'],
      ['Mina is ', 'thinking', 'of', 'to', 'change', ' her job', 'Mina işini değiştirmeyi düşünüyor.'], ['The driver ', 'apologised', 'for', 'of', 'be', ' late', 'Sürücü geç kaldığı için özür diledi.'], ['Deniz ', 'dreams', 'of', 'to', 'open', ' his own studio', 'Deniz kendi stüdyosunu açmanın hayalini kuruyor.']
    ]
  };
  /* [cümle başı, fiil, kişi, edat, ikinci fiil, devam, TR] */
  var KISILI = {
    gunluk: [
      ['Nora ', 'thanked', 'me', 'for', 'help', ' her', 'Nora ona yardım ettiğim için bana teşekkür etti.'], ['They ', 'accused', 'him', 'of', 'cheat', ' at cards', 'Onu kâğıtta hile yapmakla suçladılar.'], ['The rain ', 'stopped', 'us', 'from', 'go', ' out', 'Yağmur dışarı çıkmamıza engel oldu.'], ['Please ', 'forgive', 'me', 'for', 'forget', ' your birthday', 'Doğum gününü unuttuğum için beni bağışla.']
    ],
    kariyer: [
      ['The boss ', 'congratulated', 'her', 'on', 'win', ' the prize', 'Patron, ödülü kazandığı için onu tebrik etti.'], ['The rules ', 'prevent', 'us', 'from', 'share', ' your address', 'Kurallar adresinizi paylaşmamızı engelliyor.'], ['The guard ', 'suspected', 'them', 'of', 'steal', ' the painting', 'Görevli, tabloyu çaldıklarından şüphelendi.'], ['A client ', 'thanked', 'us', 'for', 'answer', ' so quickly', 'Bir müşteri bu kadar çabuk cevap verdiğimiz için bize teşekkür etti.']
    ]
  };
  /* yalnızca edatı soran cümleler: [baş, edat, sapma1, sapma2, son, kalıp, TR] */
  var EDAT = [['He was accused ', 'of', 'for', 'with', ' lying to the police', 'accuse somebody of', 'Polise yalan söylemekle suçlandı.'], ['The fence stops the dog ', 'from', 'of', 'to', ' running into the road', 'stop somebody from', 'Çit, köpeğin yola fırlamasını engelliyor.'], ['I don’t feel ', 'like', 'as', 'for', ' talking right now', 'feel like', 'Şu an canım konuşmak istemiyor.'], ['We congratulated Mina ', 'on', 'of', 'to', ' passing her exam', 'congratulate somebody on', 'Sınavını geçtiği için Mina’yı tebrik ettik.'], ['She insisted ', 'on', 'for', 'to', ' carrying the bag herself', 'insist on', 'Çantayı kendisi taşımakta ısrar etti.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 62,
    slogan: 'Israr et, başar, suçlama',
    kesif: {
      tur: 'esle',
      giris: 'Solda bir sahne var. Onu anlatan cümleyi bul. Her cümlede fiille iş arasında küçük bir kelime saklanıyor: hep aynısı mı?',
      ciftler: [
        ['Hesap geldi. Dayın cüzdanını çoktan çıkarmış, seninkini itiyor.', 'He insists on paying.', '✓ insist + on: “-mekte ısrar etmek”.'],
        ['Yorgansın, battaniyesin, kumandasın. Telefon çalıyor: “Koşuya geliyor musun?”', 'I don’t feel like running.', '✓ feel + like: “canı istemek”.'],
        ['Kediyle balık arasında kapalı bir kapı var.', 'The door stops him from eating it.', '✓ stop somebody + from: “-mesini engellemek”.'],
        ['Kerem’in ağzı çikolata içinde, kardeşi parmağıyla onu gösteriyor.', 'She’s accusing him of eating it.', '✓ accuse somebody + of: “-mekle suçlamak”.']
      ],
      sonuc: 'Her fiil kendi edatını yanında taşıyor: {insist on, feel like, stop from, accuse of}. Edat değişiyor ama arkasındaki iş hep aynı kılıkta: {-ing}. Kişi varsa fiille edat arasına oturuyor.'
    },
    ogren: {
      sezdir: 'Türkçede fiil kendi ekini seçer: “ödemek**te** ısrar et, çalmak**la** suçla, gitmek**ten** alıkoy”. Kimse sana neden “ısrar -de ister” diye anlatmadı. Kulağın öğrendi. İngilizcede o ekin yerinde küçük bir kelime var: {insist on, accuse of, stop from}. Yine kulağın öğrenecek.',
      mantik: [
        'Kişisiz olanlar fiil + edat + {-ing} dizilir: {succeed in, insist on, think of, dream of, apologise for, feel like, decide against, look forward to}. Edat zaten isim beklediği için fiil {-ing} kılığına girer. Bunu 60. üniteden tanıyorsun.',
        'Kişi varsa araya oturur: {thank me for coming, accuse him of lying, stop us from talking, congratulate her on winning}. Edilgende de edat yerinde kalır: {He was accused of lying.} {stop} ve {prevent} yanında {from} konuşurken düşebilir: {You can’t stop me (from) singing.}'
      ],
      kurulum: [
        ['-mekte ısrar etmek', 'She insisted on coming with us.', 'fiil + edat + -ing'],
        ['Canı istemek', 'I feel like dancing.', 'feel like + -ing'],
        ['-diği için teşekkür etmek', 'Thank you for not laughing.', 'thank + kişi + for + -ing'],
        ['-mesine engel olmak', 'The noise stopped me from sleeping.', 'stop / prevent + kişi + from + -ing'],
        ['-mekle suçlanmak', 'I was accused of cheating.', 'be accused of + -ing']
      ],
      kullanim: [
        { ad: 'İstek ve plan', ac: '{think of, dream of, feel like, look forward to}.', gunluk: [['I feel like eating something sweet.', 'Canım tatlı bir şey çekiyor.'], ['He’s always dreamed of flying.', 'Hep uçmanın hayalini kurdu.']], kariyer: [['We’re thinking of hiring two more people.', 'İki kişi daha işe almayı düşünüyoruz.']] },
        { ad: 'İnat ve başarı', ac: '{insist on, succeed in, decide against}.', gunluk: [['My aunt insists on feeding everyone.', 'Teyzem herkesi yedirmekte ısrar eder.']], kariyer: [['They finally succeeded in finding the problem.', 'Sonunda sorunu bulmayı başardılar.']] },
        { ad: 'Teşekkür, özür, tebrik', ac: 'Kişi araya girer. {apologise} kişi alacaksa {to} ister.', gunluk: [['Thanks for waiting for me.', 'Beni beklediğin için sağ ol.'], ['He apologised to me for shouting.', 'Bağırdığı için benden özür diledi.']], kariyer: [['They congratulated us on finishing early.', 'Erken bitirdiğimiz için bizi tebrik ettiler.']] },
        { ad: 'Suçlamak, şüphelenmek', ac: '{accuse, suspect} + kişi + {of}.', gunluk: [['Are you accusing me of eating your yoghurt?', 'Beni yoğurdunu yemekle mi suçluyorsun?']], kariyer: [['Nobody suspected him of lying.', 'Yalan söylediğinden kimse şüphelenmedi.']] },
        { ad: 'Engellemek', ac: '{stop, prevent, keep} + kişi + {from}.', gunluk: [['What’s stopping you from calling her?', 'Onu aramanı ne engelliyor?']], kariyer: [['The storm prevented the plane from landing.', 'Fırtına uçağın inmesini engelledi.']] }
      ],
      yazim: [
        ['apologise / apologize', 'İlki İngiliz, ikincisi Amerikan yazımı.'],
        ['succeed, success', 'Çift c, çift e: succeed. İsminde çift s: success.']
      ],
      tuzaklar: [
        { yanlis: 'He succeeded to climb the mountain.', dogru: 'He succeeded in climbing the mountain.', neden: '{manage to climb} ile karışır. {succeed} ise {in} + {-ing} ister.' },
        { yanlis: 'I feel like to go home.', dogru: 'I feel like going home.', neden: '“Canım gitmek istiyor” derken {to} akla gelir. {like} burada edattır: {going}.' },
        { yanlis: 'They accused him to steal the car.', dogru: 'They accused him of stealing the car.', neden: '“Çalmak**la** suçlamak”: o ekin karşılığı {of}, arkasında {-ing}.' },
        { yanlis: 'Thank you for you came.', dogru: 'Thank you for coming.', neden: '{for} bir cümle almaz. “Geldiğin için” tek kelimeye iner: {coming}.' },
        { yanlis: 'The rain stopped us to play.', dogru: 'The rain stopped us from playing.', neden: '“Oynamaktan alıkoydu”: “-den” ekinin karşılığı {from}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I don’t feel like talking about it.', durum: 'Kerem maçtan döndü, yüzü asık. Sorduğunda böyle dedi. Ne istiyor?', secenekTr: true,
        secenek: ['Bu konuyu konuşmak istemiyor.', ['Konuşmayı beceremediğini söylüyor.', '{feel like} beceriyi değil isteği anlatır: “canı istemek”.'], ['Konuşuyormuş gibi hissediyor.', '{feel like} + {-ing} bir kalıp: “canım ... istiyor”. Benzetme değil.']],
        tr: 'Bundan söz etmek istemiyorum.', neden: '{feel like} + {-ing} o anki isteği anlatır, olumsuzu da nazik bir hayırdır.', ipucu: ['{feel like} birlikte tek bir anlam taşır.', 'Kerem’in şu an canı ne istemiyor?'] },
      { id: 'n2', tur: 'sec', durum: 'Üç gün, dört kutu, iki kayıp vida. Dolap sonunda ayakta.', cumle: 'We finally succeeded ___ the wardrobe.',
        secenek: ['in building', ['to build', '{manage to build} olurdu. {succeed} ise {in} + {-ing} ister.'], ['in build', 'Edattan sonra fiil {-ing} alır: {in building}.']],
        tr: 'Dolabı sonunda kurmayı başardık.', neden: '{succeed} yanında {in} taşır, edatın arkasında da {-ing} gelir.', ipucu: ['{succeed} hangi küçük kelimeyi sever?', 'Edattan sonra fiilin biçimi değişmez kuralla gelir.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'pay', fiil: 'insist / pay', durum: 'Dün yemekteydiniz. Sen kartını uzattın, Ece elini tuttu ve hesabı aldı.', cumle: 'I wanted to pay, but Ece ___.', cevap: ['insisted on paying'],
        tani: { 'insisted to pay': '“-mekte ısrar etmek”: {insist} yanında {on} + {-ing}.', 'insisted on pay': 'Edattan sonra {-ing}: {paying}.', 'insists on paying': 'Yemek dündü: {insisted}.', 'insisted paying': '{on} eksik kalmış: {insisted on paying}.' },
        tr: 'Ben ödemek istedim ama Ece ödemekte ısrar etti.', neden: '“-mekte” ekinin işini {on} görür, arkasından {paying} gelir.', ipucu: ['“Ödemek-te ısrar”: o “-te” hangi edat?', '{insisted} + edat + {-ing}.'] },
      { id: 'n4', tur: 'diz', durum: 'Mina iki saat yol gelip sana taşınmada yardım etti.', tr: 'Bana yardım ettiğin için teşekkür ederim.', parca: ['Thank', 'you', 'for', 'helping', 'me.'], sahte: ['help', 'to'],
        neden: 'Teşekkürün nedeni {for} ile gelir, fiil {-ing} alır.', ipucu: ['“-diğin için” hangi edatla söylenir?', '{Thank you} + edat + {-ing}.'] },
      { id: 'n5', tur: 'sec', durum: 'Kurabiye kavanozu boş. Kardeşin gözünü sana dikti.', cumle: 'She accused me ___ all the biscuits. It was the dog!',
        secenek: ['of eating', ['for eating', '{thank, apologise} {for} ister. {accuse} ise {of} ile gelir.'], ['to eat', '“Yemekle suçladı”: {accuse} kişi + {of} + {-ing}.']],
        tr: 'Beni bütün bisküvileri yemekle suçladı. Köpek yedi!', neden: '{accuse} + kişi + {of} + {-ing}. Edatı değişmez.', ipucu: ['“-mekle” eki burada hangi kısa edat?', '{accused me} + ... + {-ing}.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'think / get', durum: 'Nora hayvan barınağının sitesine bakıyor, gözleri parlıyor.', cumle: 'Nora is ___ a cat. She’s already got a name for it.', cevap: ['thinking of getting', 'thinking about getting'],
        tani: { 'thinking to get': 'Türkçedeki “almayı düşünüyor” {to} değil {of} ister: {thinking of getting}.', 'thinking of get': 'Edattan sonra {-ing}: {getting}.', 'thinking getting': 'Araya {of} girer: {thinking of getting}.' },
        tr: 'Nora bir kedi almayı düşünüyor. Adı bile hazır.', neden: 'Bir plan aklından geçiyorsa {think of} ya da {think about} + {-ing}.', ipucu: ['Nora karar vermedi, aklından geçiriyor.', '{thinking} + edat + {-ing}.'] },
      { id: 'n7', tur: 'sec', durum: 'Karşı apartmanda düğün var. Saat gece iki.', cumle: 'The music stopped me ___.',
        secenek: ['from sleeping', ['to sleep', 'Müzik uykuna engel oldu: {stop} + kişi + {from} + {-ing}.'], ['of sleeping', '{of} suçlarken gelir. Engellerken {from}.']],
        tr: 'Müzik uyumama engel oldu.', neden: '“Uykudan alıkoydu”: “-dan” ekinin karşılığı {from}.', ipucu: ['“-den alıkoymak” derken İngilizcede hangi edat gelir?', '{stop} + kişi + ... + {-ing}.'] },
      { id: 'n8', tur: 'diz', durum: 'Sınav sonuçları açıklandı. Kerem’in telefonu susmuyor.', tr: 'Herkes sınavı geçtiği için Kerem’i tebrik ediyor.', parca: ['Everyone is', 'congratulating', 'Kerem', 'on', 'passing', 'his exam.'], sahte: ['for pass', 'to pass'],
        neden: '{congratulate} + kişi + {on} + {-ing}. Tebriğin edatı {on}.', ipucu: ['Kişi fiille edatın arasına oturur.', 'Tebrik ederken gelen edat {for} değil.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'cook', fiil: 'feel like / cook', durum: 'Cuma akşamı. İkiniz de koltuğa yığıldınız, dolap boş.', diyalog: [['Deniz', 'What’s for dinner?'], ['Sen', 'No idea. I don’t ___. Shall we order something?']], cevap: ['feel like cooking'],
        tani: { 'feel like to cook': '{like} burada edat, {to} almaz: {feel like cooking}.', 'feel like cook': 'Edattan sonra {-ing}: {cooking}.', 'feel to cook': '“Canım istemiyor” {feel like} ile söylenir.', 'feel cooking': '{like} eksik kalmış: {feel like cooking}.' },
        tr: 'Hiçbir fikrim yok. Canım yemek yapmak istemiyor. Bir şey söyleyelim mi?', neden: '“Canım istemiyor”: {don’t feel like} + {-ing}.', ipucu: ['{feel} + benzetme gibi duran bir edat + {-ing}.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Okul gazetesinde iki manşet, iki ayrı tören.', diyalog: [['Ece', 'They thanked Ali for finding the money.'], ['Sam', 'They accused Ali of taking the money.']],
        secenek: ['Ece’nin haberinde Ali kahraman, Sam’inkinde şüpheli.', ['Sam’in haberinde Ali kahraman, Ece’ninkinde şüpheli.', '{accuse of} suçlamaktır. Bunu yazan Sam.'], ['İki haberde de Ali parayı çalmış.', 'Ece’nin haberinde Ali parayı bulmuş, üstüne teşekkür almış: {thanked ... for finding}.']],
        tr: 'Ece: Parayı bulduğu için Ali’ye teşekkür ettiler. Sam: Ali’yi parayı almakla suçladılar.', neden: 'Dizilim aynı: fiil + kişi + edat + {-ing}. Olayı fiil ile edatı belirliyor.', ipucu: ['{thank ... for} ile {accuse ... of} Ali’ye aynı gözle mi bakıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'apologise / be', durum: 'Sam kırk dakika geç geldi. Elinde koca bir buket var.', diyalog: [['Nora', 'Did he say sorry?'], ['Sen', 'Yes, he ___ late three times. The flowers helped.']], cevap: ['apologised for being', 'apologized for being'],
        tani: { 'apologised for be': 'Edattan sonra {be} de {-ing} alır: {being}.', 'apologised to be': 'Özrün nedeni {for} ile gelir: {apologised for being}.', 'apologised being': '{for} eksik kalmış: {apologised for being}.', 'apologises for being': 'Geçmişte üç kez: {apologised}.' },
        tr: 'Evet, geç kaldığı için üç kez özür diledi. Çiçekler işe yaradı.', neden: 'Özrün nedeni {for} + {-ing} ile söylenir. {late} için {being} gerekir.', ipucu: ['Özür hangi edatla? {late} yanında hangi fiil?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ev arkadaşıyla kavga etmiş, senden akıl istiyor. Onu dinle, ne yapmasını önerdiğini ve kendi başından geçeni anlat.', diyalog: [['Nora', 'He accused me of using his shampoo! And he insists on opening the window at night!'], ['Sen', '...']],
        olcut: ['En az dört ayrı fiil + edat + {-ing}.', 'Birinde kişi araya giriyor.', 'Edattan sonra {to} kullanmadım.'], ornek: 'Did you use it? If you did, apologise for taking it. My brother once accused me of stealing his socks. I was wearing them! I thanked him for lending them to me, and he laughed. You can’t stop him from opening the window, but you can buy a hat. Do you feel like moving to my place?' },
      { id: 'o5', tur: 'sec', durum: 'Kamp planı yapılmıştı ama gökyüzü kapkara.', diyalog: [['Mina', 'Are you still going camping?'], ['Kerem', 'No, we’ve decided ___. Have you seen the sky?']],
        secenek: ['against going', ['to going', '{decide} yanında ya {not to go} ya da {against going} gelir.'], ['against to go', 'Edattan sonra {to} değil {-ing}: {against going}.']],
        tr: 'Hayır, gitmemeye karar verdik. Gökyüzünü gördün mü?', neden: '{decide against} + {-ing}: “yapmamaya karar vermek”. Olumsuzluk edatın içinde.', ipucu: ['Gitmiyorlar ama cümlede {not} yok. Olumsuzluğu hangi kelime taşıyor?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'jump', fiil: 'stop / him / jump', durum: 'Köpeğin her misafirin üstüne atlıyor. Komşu elinde bastonla geliyor.', diyalog: [['Ece', 'He’s so friendly!'], ['Sen', 'Too friendly. I can’t ___ on people.']], cevap: ['stop him from jumping', 'stop him jumping'],
        tani: { 'stop him to jump': '“Atlamaktan alıkoymak”: {stop} + kişi + {from} + {-ing}.', 'stop him from jump': 'Edattan sonra {-ing}: {jumping}.', 'stop from jumping': 'Kişi eksik: {stop him from jumping}.', 'stop he from jumping': 'Kişi nesne biçiminde: {him}.' },
        tr: 'Fazla cana yakın. İnsanların üstüne atlamasını engelleyemiyorum.', neden: '{stop} + kişi + {from} + {-ing}. Konuşurken {from} düşebilir.', ipucu: ['Fiil + kişi + “-den” + {-ing}.'] },
      { id: 'o7', tur: 'diz', durum: 'Ailede tek bir kural var: sofradan aç kalkılmaz.', tr: 'Dedem herkese yemek yapmakta ısrar eder.', parca: ['Grandpa', 'insists', 'on', 'cooking', 'for everyone.'], sahte: ['to cook', 'in'],
        neden: '{insist on} + {-ing}: “-mekte ısrar etmek”.', ipucu: ['{insist} hangi edatı sever: {in} mi, {on} mu?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Ailenizde ya da arkadaş grubunuzda meşhur bir kavgayı anlat. Kim kimi neyle suçladı, kim neyde ısrar etti, kim özür diledi, barışmayı nasıl başardınız?',
        olcut: ['En az beş ayrı fiil + edat + {-ing}.', 'En az ikisinde kişi araya giriyor.', 'Her edatın arkasında {-ing} var.'], ornek: 'Last New Year my uncle accused my father of cheating at cards. My father insisted on counting every card. My aunt tried to stop them from shouting, but nobody listened. Then the cake fell on the floor. Everyone blamed the cat for jumping on the table. In the end my uncle apologised for losing his temper, and my father thanked him for bringing the cake. We succeeded in eating half of it. The cat had the rest.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına teşekkür mesajı yaz: neler için teşekkür ediyorsun, hangi hatan için özür diliyorsun, birlikte ne yapmayı düşünüyorsun?', kariyer: 'Bir müşteriye ya da iş arkadaşına mesaj yaz: neler için teşekkür ediyorsun, hangi aksaklık için özür diliyorsun, ne yapmayı düşünüyorsun?',
        olcut: ['Bir {thank you for} + {-ing}.', 'Bir {sorry for} ya da {apologise for} + {-ing}.', 'Bir {thinking of} ya da {look forward to} + {-ing}.'], ornek: 'Hi Sam, thank you for sending the photos so fast. I’m sorry for losing the first ones! We’re thinking of using three of them on the front page. The boss insists on choosing the last one herself. I’m looking forward to working with you again. Next time I promise not to sit on the camera.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir masal mahkemesi: Kırmızı Başlıklı Kız, kurt ve büyükanne aynı salonda. Kim kimi neyle suçluyor, kim neyi inkâr ediyor, hâkim ne diyor?',
        olcut: ['Bir {accuse ... of}, bir {thank ... for}.', 'Bir {stop / prevent ... from}.', 'Sonuç beklenmedik.'], ornek: 'The girl accused the wolf of wearing her grandmother’s clothes. The wolf apologised for being hungry. Grandma thanked him for making her bed. The hunter said he had stopped the wolf from eating anyone. The judge thought for a minute. Then she congratulated the wolf on having excellent taste in hats.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Anonslarda {Thank you for flying with us}, haberlerde {He’s accused of ...}, şarkılarda {I feel like dancing} geçer. Üç örnek bul ya da hatırla. Fiilin edatını göster ve kendi cümleni kur.',
        olcut: ['Gerçek örnekler yakaladım.', 'Fiil ile edatını eşledim.', 'Aynı ikiliyle kendi cümlemi yazdım.'], ornek: 'On a plane they say: Thank you for flying with us. The pair is “thank” and “for”. In the news I heard: The man is accused of selling false tickets. The pair is “accuse” and “of”. My sentence: I accuse my alarm clock of hating me.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’m looking forward ___ you all at the wedding.', secenek: ['to seeing', ['to see', 'Bu {to} bir edat: {look forward to it}. Fiil {-ing} alır.'], ['for seeing', 'Kalıbın edatı {to}: {look forward to seeing}.']], tr: 'Düğünde hepinizi görmeyi dört gözle bekliyorum.', neden: '{look forward to} da bu ailedendir: edat + {-ing}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'learn', fiil: 'dream / learn', cumle: 'I’ve always ___ to fly a plane. Today is my first lesson!', cevap: ['dreamed of learning', 'dreamt of learning', 'dreamed about learning', 'dreamt about learning'], tani: { 'dreamed to learn': '“Hayalini kurmak” {dream of} ister: {dreamed of learning}.', 'dreamed of learn': 'Edattan sonra {-ing}: {learning}.', 'dream of learning': '{I’ve} yanında üçüncü biçim: {dreamed}.' }, tr: 'Hep uçak kullanmayı öğrenmenin hayalini kurdum. Bugün ilk dersim!', neden: '{dream of} + {-ing}: uyurken değil, gözün açıkken kurduğun hayal.' },
      { id: 'h3', tur: 'sec', cumle: 'Nothing can prevent my sister ___ singing in the shower.', secenek: ['from', ['of', '{of} suçlarken gelir. Engellerken {from}.'], ['about', '{prevent} yanında {from} taşır: “-den alıkoymak”.']], tr: 'Ablamın duşta şarkı söylemesini hiçbir şey engelleyemez.', neden: '{prevent} + kişi + {from} + {-ing}. {stop} fiilinin resmî kardeşi.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'win', fiil: 'on / win', cumle: 'I called to congratulate her ___ the race.', cevap: ['on winning'], tani: { 'for winning': 'Teşekkürün edatı {for}. Tebriğin edatı {on}: {on winning}.', 'on win': 'Edattan sonra {-ing}: {winning}.', 'to win': '{congratulate} + kişi + {on} + {-ing}.' }, tr: 'Yarışı kazandığı için onu tebrik etmeye aradım.', neden: '{congratulate} + kişi + {on} + {-ing}.' },
      { id: 'h5', tur: 'sec', cumle: 'Two boys are suspected ___ the statue pink.', secenek: ['of painting', ['to paint', '{suspect} + {of} + {-ing}: “-mekten şüphelenilmek”.'], ['from painting', 'Türkçedeki “-den şüphelenmek” burada {of} olur.']], tr: 'İki çocuğun heykeli pembeye boyadığından şüpheleniliyor.', neden: 'Edilgende de edat yerinde kalır: {are suspected of} + {-ing}.' },
      { id: 'h6', tur: 'diz', tr: 'Beni yalan söylemekle mi suçluyorsun?', parca: ['Are you', 'accusing', 'me', 'of', 'lying?'], sahte: ['for', 'to lie?'], neden: '{accuse} + kişi + {of} + {-ing}. {lie} fiili {lying} olur.' }
    ],

    uret: [
      function () {
        var o = al(TEK), t = {}, g = T.dil.ing(o[4]), c = o[2] + ' ' + g;
        t[o[2] + ' ' + o[4]] = 'Edattan sonra fiil {-ing} alır: {' + c + '}.';
        t['to ' + o[4]] = 'Bu fiil {to} değil kendi edatını ister: {' + o[1] + ' ' + c + '}.';
        if (o[3] !== 'to') t[o[3] + ' ' + g] = 'Bu fiilin edatı {' + o[2] + '}: {' + o[1] + ' ' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[4], fiil: '? / ' + o[4], tani: t, cumle: o[0] + o[1] + ' ___' + o[5] + '.', cevap: o[1] === 'thinking' || o[1] === 'dreams' ? [c, 'about ' + g] : [c], tr: o[6], neden: 'Fiil kendi edatını taşır: {' + o[1] + ' ' + o[2] + '} + {-ing}.' };
      },
      function () {
        var o = al(KISILI), t = {}, g = T.dil.ing(o[4]), c = o[2] + ' ' + o[3] + ' ' + g;
        t[o[2] + ' ' + o[3] + ' ' + o[4]] = 'Edattan sonra fiil {-ing} alır: {' + c + '}.';
        t[o[2] + ' to ' + o[4]] = 'Bu fiil kişiden sonra {' + o[3] + '} ister: {' + c + '}.';
        t[o[3] + ' ' + g] = 'Kişi eksik. Fiille edatın arasına oturur: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[4], fiil: o[2] + ' / ? / ' + o[4], tani: t, cumle: o[0] + o[1] + ' ___' + o[5] + '.', cevap: o[3] === 'from' ? [c, o[2] + ' ' + g] : [c], tr: o[6], neden: 'Kişi araya girer, edat yerinde kalır: {' + o[1] + ' ' + c + '}.' };
      },
      function () {
        var o = R.sec(EDAT);
        return { tur: 'sec', cumle: o[0] + '___' + o[4] + '.', secenek: [o[1], [o[2], 'Kalıp {' + o[5] + '}. Edatı {' + o[1] + '}.'], [o[3], 'Bu fiil {' + o[1] + '} ile yaşar: {' + o[5] + '}.']], tr: o[6], neden: '{' + o[5] + '} + {-ing}: fiili edatıyla birlikte öğren.' };
      }
    ]
  });
})();
