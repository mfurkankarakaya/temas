/* Ünite 98: boring ve bored (-ing: etkisi, -ed: duygusu) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, öteki, kişi mi?, devam, TR] */
  var IKI = {
    gunluk: [['The film was so ', 'boring', 'bored', 0, ' that the dog left.', 'Film o kadar sıkıcıydı ki köpek çıkıp gitti.'], ['I’m ', 'bored', 'boring', 1, '. Let’s go out!', 'Canım sıkıldı. Dışarı çıkalım!'], ['Are you ', 'interested', 'interesting', 1, ' in old maps?', 'Eski haritalara ilgin var mı?'], ['It was a ', 'terrifying', 'terrified', 0, ' night in the forest.', 'Ormanda korkunç bir geceydi.'], ['She was ', 'surprised', 'surprising', 1, ' to see a goat in her bath.', 'Banyosunda bir keçi görünce şaşırdı.']],
    kariyer: [['My job’s really ', 'tiring', 'tired', 0, ', but I love it.', 'İşim gerçekten yorucu ama bayılıyorum.'], ['Everyone’s ', 'excited', 'exciting', 1, ' about the new office.', 'Herkes yeni ofis için heyecanlı.'], ['The instructions are very ', 'confusing', 'confused', 0, '.', 'Talimatlar çok kafa karıştırıcı.'], ['Our customers were ', 'disappointed', 'disappointing', 1, ' with the soup.', 'Müşterilerimiz çorbadan memnun kalmadı.'], ['That’s an ', 'interesting', 'interested', 0, ' question.', 'Bu ilginç bir soru.']]
  };
  /* [cümle başı, kök, doğru, öteki biçim, neden, devam, TR] yaz */
  var YAZ = [['I was ', 'shock', 'shocked', 'shocking', 'Şoke olan sensin: {shocked}.', ' when I saw the bill.', 'Hesabı görünce şok oldum.'], ['What an ', 'annoy', 'annoying', 'annoyed', 'Ses sinir ediyor: {annoying}.', ' noise!', 'Ne sinir bozucu bir ses!'], ['He’s ', 'terrify', 'terrified', 'terrifying', 'Korkan kendisi: {terrified}.', ' of spiders, even small ones.', 'Örümceklerden ödü kopar, küçüklerinden bile.'], ['It’s been an ', 'exhaust', 'exhausting', 'exhausted', 'Gün yordu: {exhausting}.', ' day. Good night!', 'Çok yorucu bir gündü. İyi geceler!'], ['They were ', 'amaze', 'amazed', 'amazing', 'Şaşıran onlar: {amazed}.', ' by the size of the cake.', 'Pastanın büyüklüğüne hayran kaldılar.']];
  /* [cümle başı, doğru, sapma, neden, devam, TR] kişi de -ing olabilir */
  var KISI = [['My uncle talks about pipes for hours. He’s so ', 'boring', 'bored', 'Sıkılan o değil, dinleyenler: {boring}.', '.', 'Dayım saatlerce borulardan söz eder. Çok sıkıcı.'], ['My uncle has nothing to do. He’s so ', 'bored', 'boring', 'Canı sıkılan kendisi: {bored}.', '.', 'Dayımın yapacak bir şeyi yok. Canı çok sıkılıyor.'], ['She tells brilliant stories. She’s really ', 'interesting', 'interested', 'İlgi uyandıran o: {interesting}.', '.', 'Harika hikâyeler anlatır. Gerçekten ilginç biri.'], ['She asked me a hundred questions. She was really ', 'interested', 'interesting', 'İlgi duyan o: {interested}.', '.', 'Bana yüz soru sordu. Gerçekten ilgilendi.'], ['He never says thank you. He’s ', 'annoying', 'annoyed', 'Sinir eden o: {annoying}.', '.', 'Hiç teşekkür etmez. Sinir bozucu biri.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 98,
    slogan: 'Ben sıkıcı değilim, sıkıldım!',
    kesif: {
      tur: 'sinif',
      giris: 'Bir top düşün. Birisi ya da bir şey duyguyu **atıyor**, öteki **yakalıyor**. {-ing} atan, {-ed} yakalayan. Aşağıdakiler topun hangi ucunda?',
      soru: 'Duyguyu atan mı, yakalayan mı?',
      etiketler: [['ing', 'Atan: -ing'], ['ed', 'Yakalayan: -ed']],
      maddeler: [
        { f: 'film: üç saat, tek mekân, hiç konuşma yok', tr: 'Salonda horultular yükseliyor.', k: 'ing', cumle: 'The film is boring.', ipucu: 'Film mi sıkılıyor, sıkıyor mu?' },
        { f: 'sen: o filmin seyircisi', tr: 'Mısırları tek tek sayıyorsun.', k: 'ed', cumle: 'You’re bored.', ipucu: 'Sıkıntıyı duyan kim?' },
        { f: 'haber: komşun aya gidiyormuş', tr: 'Bütün mahalle ağzı açık.', k: 'ing', cumle: 'The news is surprising.', ipucu: 'Haber şaşırıyor mu, şaşırtıyor mu?' },
        { f: 'annen: haberi duyunca', tr: 'Çay bardağı elinde kaldı.', k: 'ed', cumle: 'Your mum is surprised.', ipucu: 'Şaşkınlığı yaşayan kim?' },
        { f: 'dayın: bir saattir vergi anlatıyor', tr: 'Masadakiler birer birer kalkıyor.', k: 'ing', cumle: 'Your uncle is boring.', ipucu: 'Bir kişi de sıkıntı yayabilir.' },
        { f: 'köpek: gök gürültüsünde yatağın altında', tr: 'Yalnızca kuyruğu görünüyor, titriyor.', k: 'ed', cumle: 'The dog is frightened.', ipucu: 'Korkan mı, korkutan mı?' }
      ],
      sonuc: '{-ing}: duyguyu **yayan** (film, haber, dayın). {-ed}: duyguyu **yaşayan** (sen, annen, köpek). Kişi iki uçta da olabilir: {He’s bored} ya da {He’s boring}.'
    },
    ogren: {
      sezdir: 'İlk derste bir öğrenci öğretmene dönüp içtenlikle söyler: {I’m boring.} Öğretmen gülümser: “Hiç de değilsin!” Çocuk “sıkıldım” demek istemişti, “sıkıcıyım” dedi. Tek bir ek değişti, cümlenin anlamı tersine döndü. Türkçede de “sıkıl-” ile “sıkıcı” ayrıdır. İngilizcede o ayrımı sondaki ek yapar.',
      mantik: [
        '{-ing} bir şeyin **etkisini** söyler: {boring, tiring, interesting, frightening}. {-ed} birinin **duygusunu**: {bored, tired, interested, frightened}. Türkçesi yol gösterir: “-ici, -tıran” çoğu zaman {-ing}, “-mış, -an” ise {-ed}: şaşırtıcı {surprising}, şaşırmış {surprised}.',
        'Eşya duygu yaşamaz, bu yüzden {The film was bored} kurulmaz. Kişi ise iki ucu da oynar: {She’s interested} (ilgi duyuyor), {She’s interesting} (ilgi çekiyor). Duygunun edatı ezberlenir: {bored with, interested in, frightened of, surprised at / by, excited about}.'
      ],
      kurulum: [
        ['Etkisi', 'The film was boring.', '-ing: duyguyu veren'],
        ['Duygusu', 'I was bored.', '-ed: duyguyu yaşayan'],
        ['İsimden önce', 'a boring film / a bored child', 'ikisi de öne gelebilir'],
        ['Edatla', 'I’m interested in art.', 'interested in, bored with ...'],
        ['Fiil hâli', 'The film bored me.', 'something bores / interests somebody']
      ],
      kullanim: [
        { ad: 'Ne nasıl?', ac: 'Olay, eşya, haber: {-ing}.', gunluk: [['What a disappointing pizza!', 'Ne hayal kırıklığı bir pizza!']], kariyer: [['The meeting was exhausting.', 'Toplantı çok yorucuydu.']] },
        { ad: 'Ben nasılım?', ac: 'Duyguyu yaşayan sensin; yaşayan {-ed} alır.', gunluk: [['I’m so excited about the trip!', 'Gezi için çok heyecanlıyım!']], kariyer: [['I’m interested in the job.', 'İşle ilgileniyorum.']] },
        { ad: 'Kişi iki uçta', ac: 'Bir insan hem sıkılabilir ({bored}) hem sıkıcı olabilir ({boring}). Ek, hangisini dediğini belli eder.', gunluk: [['He’s bored because the film is boring.', 'Film sıkıcı olduğu için canı sıkılıyor.']], kariyer: [['Our new boss is really inspiring.', 'Yeni patronumuz gerçekten ilham verici.'], ['He looked bored in the meeting.', 'Toplantıda canı sıkılmış görünüyordu.']] },
        { ad: 'Edatlar', ac: 'Duygunun peşinden gelen küçük kelime.', gunluk: [['She’s frightened of the dark.', 'Karanlıktan korkar.']], kariyer: [['They were surprised at the price.', 'Fiyata şaşırdılar.']] },
        { ad: 'Fiil olarak', ac: 'Aynı kök, kişi nesne olur.', gunluk: [['Maths has never interested me.', 'Matematik hiç ilgimi çekmedi.']], kariyer: [['His answer surprised everybody.', 'Cevabı herkesi şaşırttı.']] }
      ],
      yazim: [
        ['interested', 'Üç hece: “intristıd”. Ortadaki e yutulur.'],
        ['bored / board', 'Aynı okunur: “boord”. Biri sıkılmış, öteki tahta.']
      ],
      tuzaklar: [
        { yanlis: 'I’m boring. Let’s go.', dogru: 'I’m bored. Let’s go.', neden: '“Sıkıldım” derken “sıkıcıyım” demiş olursun. Duygu sende: {-ed}.' },
        { yanlis: 'The film was very bored.', dogru: 'The film was very boring.', neden: 'Film bir şey hissetmez. Sıkıntıyı yayan: {-ing}.' },
        { yanlis: 'I’m interesting in football.', dogru: 'I’m interested in football.', neden: '“İlgileniyorum”daki “-yor” {-ing} yazdırıyor. İlgi duyan sensin: {interested in}.' },
        { yanlis: 'I’m interested with music.', dogru: 'I’m interested in music.', neden: '“Müzik-le ilgileniyorum”daki “-le” {with} çağırır. {interested} yanında {in} gelir.' },
        { yanlis: 'It was a tired journey.', dogru: 'It was a tiring journey.', neden: '“Yorgun bir yolculuk” Türkçede şiir gibi. İngilizcede yolculuk yorar: {tiring}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’m so bored!', durum: 'Yağmurlu pazar, Sam halıda sırtüstü yatıyor, tavana bakıyor. Ne diyor?', secenekTr: true,
        secenek: ['Canım çok sıkılıyor!', ['Ben çok sıkıcı biriyim!', 'O {I’m boring} olurdu. {bored}: duyguyu yaşayan.'], ['Çok yoruldum!', 'Yorulmak {tired}. {bored}: canı sıkılmış.']],
        tr: 'Canım çok sıkılıyor!', neden: '{-ed}: duygu konuşanda. Sam sıkıcı değil, sıkılmış.', ipucu: ['Son sesi dinle: {-ing} mi, {-ed} mi?', 'Tavana bakan kişi ne hisseder?'] },
      { id: 'n2', tur: 'sec', durum: 'Üç saatlik belgesel bitti, konusu çimento. Işıklar yandı.', cumle: 'That was the most ___ film of my life.',
        secenek: ['boring', ['bored', 'Film bir şey hissetmez, sıkıntıyı yayar: {boring}.'], ['boredom', '{boredom} bir isim: “can sıkıntısı”. İsimden önce sıfat gerekir: {boring}.']],
        tr: 'Hayatımın en sıkıcı filmiydi.', neden: 'Sıkılan sensin, sıkıcı olan film. Duyguyu yayan şey {-ing} alır: {boring}.', ipucu: ['Film mi sıkıldı, sen mi?', 'Duyguyu atan ucu seç.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'surprise', fiil: 'surprise', durum: 'Kapıyı açtın, kırk kişi “İyi ki doğdun!” diye bağırdı. Fotoğrafta gözlerin kocaman.', cumle: 'I was so ___! Look at my face!', cevap: ['surprised'],
        tani: { surprising: 'Şaşıran sensin, şaşırtan parti: {surprised}.', surprise: 'Sıfat gerekir: {surprised}.', suprised: 'İlk {r} harfi düşmüş: {surprised}.' },
        tr: 'Çok şaşırdım! Yüzüme bak!', neden: 'Şaşkınlığı yaşayan sensin. Duyguyu duyan kişi {-ed} alır: {surprised}.', ipucu: ['Şaşıran mısın, şaşırtan mı?', '“Şaşır-mış”: hangi ek?'] },
      { id: 'n4', tur: 'diz', durum: 'Hemşire kapıda, gece vardiyası yeni bitti, ayakkabıları elinde.', tr: 'İşi çok yorucu ama hiç yorgun görünmüyor.', parca: ['Her job', 'is very tiring,', 'but', 'she never looks', 'tired.'], sahte: ['is very tired,', 'tiring.'],
        neden: 'İş yorar ({tiring}), kişi yorulur ({tired}). Aynı cümlede iki uç.', ipucu: ['Yoran ne, yorulan kim?', '{job} bir şey hisseder mi?'] },
      { id: 'n5', tur: 'sec', durum: 'İş görüşmesinin sonu. Gözlerinin içi gülüyor.', cumle: 'Thank you. I’m very ___ in this job.',
        secenek: ['interested', ['interesting', 'O “çok ilginç biriyim” demek olurdu! İlgi duyuyorsun: {interested}.'], ['interest', '{I’m} arkasında sıfat gerekir: {interested}.']],
        tr: 'Teşekkür ederim. Bu işle çok ilgileniyorum.', neden: 'İlgiyi duyan sensin: {interested in}.', ipucu: ['İlgi sende mi, işte mi?', 'Arkadaki {in} de sana yol gösteriyor.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'confuse', fiil: 'confuse', durum: 'Dolabın kurulum kâğıdı elinde. Ok işaretleri tavanı gösteriyor, üç vida arttı.', cumle: 'These instructions are really ___.', cevap: ['confusing'],
        tani: { confused: 'Kâğıdın kafası karışmaz, karıştırır: {confusing}.', confuse: 'Sıfat gerekir: {confusing}.', confuseing: '{e} düşer: {confusing}.' },
        tr: 'Bu talimatlar gerçekten kafa karıştırıcı.', neden: 'Karışıklığı yayan kâğıt: {-ing}. Kafası karışan sensin: {confused}.', ipucu: ['Kâğıt bir şey hisseder mi?', '“Karıştır-ıcı”: duyguyu atan uç.'] },
      { id: 'n7', tur: 'sec', durum: 'Gök gürledi. Köpek yatağın altında, burnu titriyor.', cumle: 'Poor thing! He’s ___ of thunder.',
        secenek: ['frightened', ['frightening', 'O “korkutucu” demek. Köpek korkuyor: {frightened of}.'], ['fright', '{He’s} arkasında sıfat gerekir: {frightened}.']],
        tr: 'Zavallıcık! Gök gürültüsünden korkuyor.', neden: 'Korkuyu yaşayan köpek: {frightened}. Edatı {of}.', ipucu: ['Titreyen kim? Korkutan mı, korkan mı?', '{of} hangi duygunun yanında gelir?'] },
      { id: 'n8', tur: 'diz', durum: 'Gezi yarın. Kuzenin üç kez bavul yaptı, dört kez boşalttı.', tr: 'Gezi için çok heyecanlı.', parca: ['She’s', 'very excited', 'about', 'the trip.'], sahte: ['very exciting', 'for'],
        neden: 'Heyecanı yaşayan kişi: {excited}. “İçin” burada {about}.', ipucu: ['Heyecan veren gezi mi, kuzenin mi?', '“Gezi için”: bu duygunun edatı hangisi?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'disappoint', fiil: 'disappoint', durum: 'Yılın filmi diye reklamı yapılmıştı. Çıkışta herkes birbirine bakıyor.', diyalog: [['Nora', 'Did you like it?'], ['Ali', 'Not really. The ending was so ___!']], cevap: ['disappointing'],
        tani: { disappointed: 'Son bir şey hissetmez. Hayal kırıklığını yayan: {disappointing}.', dissapointing: 'Tek {s}, iki {p}: {disappointing}.', disapointing: 'Tek {s}, iki {p}: {disappointing}.', disappoint: 'Sıfat gerekir: {disappointing}.' },
        tr: 'Pek değil. Sonu büyük hayal kırıklığıydı!', neden: '{The ending} duyguyu veriyor: {-ing}. Ali ise {disappointed}.', ipucu: ['Hayal kırıklığını kim yaşıyor, ne yaratıyor?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi yeni öğretmenden söz ediyor.', diyalog: [['Ece', 'He’s bored.'], ['Kerem', 'He’s boring.']],
        secenek: ['Ece’ye göre öğretmenin canı sıkılıyor, Kerem’e göre öğretmen sıkıcı.', ['Kerem’e göre öğretmenin canı sıkılıyor, Ece’ye göre öğretmen sıkıcı.', '{-ed} duyguyu yaşayan. {He’s bored} diyen Ece.'], ['İkisi de öğretmeni çok seviyor.', 'Kerem “sıkıcı” dedi. Pek sevgi sözü sayılmaz.']],
        tr: 'Ece: Canı sıkılıyor. Kerem: Sıkıcı biri.', neden: 'Kişi topu yakalayan da olabilir ({bored}), atan da ({boring}).', ipucu: ['Hangisinde sıkılan öğretmen, hangisinde öğrenciler?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'embarrass', fiil: 'embarrass', durum: 'Düğünde yanlış masada iki saat oturmuşsun. Damat kim diye sormuşsun damada.', diyalog: [['Mina', 'What did you say when he told you?'], ['Sen', 'Nothing! I was so ___! I just ate more cake.']], cevap: ['embarrassed'],
        tani: { embarrassing: 'Olay utandırıcı, utanan sensin: {embarrassed}.', embarassed: 'İki {r}, iki {s}: {embarrassed}.', embarrased: 'İki {r}, iki {s}: {embarrassed}.', ashamed: 'O “yaptığından utanmak”. Küçük düştüğünde {embarrassed}.' },
        tr: 'Hiçbir şey! O kadar utandım ki! Biraz daha pasta yedim.', neden: 'Utancı yaşayan {I}: {-ed}. Olayın kendisi {embarrassing}.', ipucu: ['Utanan mı, utandıran mı? Yazımda iki {r}, iki {s}.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora dün akşamı soruyor: bir konsere ya da tiyatroya gittin. Gösteri nasıldı, sen nasıldın, seyirci nasıldı?', diyalog: [['Nora', 'So how was the show? Tell me the truth.'], ['Sen', '...']],
        olcut: ['En az üç {-ing} sıfatı, etki için.', 'En az üç {-ed} sıfatı, duygu için.', 'Bir edatlı kalıp: {interested in, frightened of}.'], ornek: 'It started with a very confusing dance. I was surprised because the singer was asleep. The first half was boring, and the man next to me was so bored that he read his ticket. Then a real horse came on stage. That was exciting! The horse wasn’t interested in the music, but it was amazing. I was exhausted when I got home, and my shoes were disappointing, too.' },
      { id: 'o5', tur: 'sec', durum: 'Kuzenin iki saattir internet hızını anlatıyor, masada kimse kalmadı.', diyalog: [['Ali', 'Where’s everybody gone?'], ['Ece', 'They left. Your cousin’s ___, I’m afraid.']],
        secenek: ['boring', ['bored', 'Sıkılan masadakilerdi. Sıkıntıyı yayan kuzen: {boring}.'], ['bore', '{bore} isim olsaydı {a bore} gerekirdi. Sıfat: {boring}.']],
        tr: 'Gittiler. Kuzenin ne yazık ki sıkıcı biri.', neden: 'Kişi de duyguyu yayabilir: {He’s boring}.', ipucu: ['Kuzen eğleniyor. Masadakiler neden gitti?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'interest', fiil: 'interest / ?', durum: 'Kitapçıda satıcı arkanda bitti, elinde kalın bir ansiklopedi.', diyalog: [['Satıcı', 'It’s only sixty volumes!'], ['Sam', 'Thank you, but I’m not really ___ the history of spoons.']], cevap: ['interested in'],
        tani: { 'interesting in': 'İlgi duyan sensin: {interested in}.', interested: 'Edatı da gerekir: {interested in}.', 'interested with': '“-le ilgilenmek” ama edat {in}: {interested in}.', 'interested to': 'İsimden önce {in}: {interested in}.', 'interested about': 'Bu duygunun edatı {in}: {interested in}.' },
        tr: 'Teşekkürler ama kaşıkların tarihiyle pek ilgilenmiyorum.', neden: '{interested} her zaman yanında {in} taşır.', ipucu: ['“-le ilgilen-”: duygu sende, edat {with} değil.'] },
      { id: 'o7', tur: 'diz', durum: 'Lunapark treninden indiniz. Deniz’in saçları havada donmuş gibi.', tr: 'Korkunçtu ama ben hiç korkmadım!', parca: ['It was', 'frightening,', 'but', 'I wasn’t', 'frightened!'], sahte: ['I weren’t', 'frighten!'],
        neden: 'Tren korkutur: {frightening}. Sen korkmazsın: {frightened}.', ipucu: ['İki uç da bu cümlede. Hangisi trenin, hangisi senin?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Duyguların ters çalıştığı bir gezegendesin: orada eşyalar hisseder, insanlar hissettirir. Sandalyelerin canı sıkılıyor, çorba korkuyor. Bir gününü anlat.',
        olcut: ['En az üç eşya {-ed} ile: {the bored chair}.', 'En az üç {-ing} doğru uçta.', 'Dünyaya dönünce her şey yerli yerinde.'], ornek: 'On planet Odd my chair was bored, so it walked to the window. The soup was frightened of my spoon. I said hello to a lamp, and it was so surprised that it switched itself off. “You’re a very interesting human,” said the fridge. It was interested in my hair. The clock was tired, and that was worrying, because the day stopped at two. People there are never bored. They’re only boring or exciting. When I got home, I told my chair everything. It wasn’t interested. It’s only a chair.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Son izlediğin film ya da dizi hakkında dürüst bir yorum yaz: neler sıkıcıydı, neye şaşırdın, sonu nasıldı, sen nasıldın?', kariyer: 'Son katıldığın kurs ya da toplantı hakkında dürüst bir değerlendirme yaz: neler ilginçti, neye şaşırdın, konuşmacı nasıldı, sen nasıldın?',
        olcut: ['Etki için {-ing}, duygu için {-ed}, en az üçer kez.', 'Kişi için bir {-ing}: konuşmacı ya da oyuncu.', 'Bir edatlı kalıp.'], ornek: 'The course was longer than I expected, but it wasn’t boring. The teacher was really interesting, and she wasn’t frightened of silly questions. I was surprised at how much I didn’t know. The second day was a bit confusing, and everybody looked exhausted by four o’clock. I’m still interested in the topic, though. The lunch was disappointing, but the biscuits were exciting.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir iltifat fabrikasında çalışıyorsun ama bugün makineler bozuk: {You’re so interested!} yerine {You’re so interesting!} çıkmalı. Karışan iltifatları ve sonuçlarını anlat.',
        olcut: ['En az üç {-ing / -ed} çifti yan yana.', 'Yanlış anlamanın sonucu komik.', 'Doğrusu da gösterildi.'], ornek: 'The machine should say, “You’re amazing!” Today it said, “You’re amazed!” The customer looked behind him. He told his wife, “You’re very tired!” but he wanted to say she was inspiring. She went to bed. Then a boy gave his teacher our card: “Your lessons are never bored.” The lessons thanked him. We fixed the last one in time. “I’m boring without you” became “I’m bored without you”, and they got married.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Film afişlerinde {terrifying, amazing}, mesajlarda {I’m so excited!}, mağazalarda {Interested? Call us} yazar. Üç örnek bul ya da hatırla. Topu atan mı, yakalayan mı?',
        olcut: ['Gerçek örnekler yakaladım.', 'Duygunun hangi uçta olduğunu söyledim.', 'Kendi afişimi yazdım.'], ornek: 'A film poster says: Terrifying! The film throws the feeling at us. On a message I saw: I’m so excited! That person has the feeling. An advert says: Interested? Call this number. It’s short for: Are you interested? My poster for my cooking: Surprising! Confusing! You’ll never be bored.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I find cooking very ___. It’s my favourite part of the day.', secenek: ['relaxing', ['relaxed', 'Yemek yapmak rahatlatır, rahatlayan sensin: {relaxing}.'], ['relax', '{find something} + sıfat: {relaxing}.']], tr: 'Yemek yapmayı çok rahatlatıcı bulurum. Günün en sevdiğim anı.', neden: '{cooking} duyguyu veriyor: {-ing}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'bore', fiil: 'bore', cumle: 'The children were ___, so they painted the cat.', cevap: ['bored'], tani: { boring: 'Kediyi boyayan çocuk sıkıcı olmaz! Canları sıkılmış: {bored}.', bore: 'Sıfat gerekir: {bored}.' }, tr: 'Çocukların canı sıkılmıştı, onlar da kediyi boyadı.', neden: 'Sıkıntıyı yaşayan çocuklar: {-ed}.' },
      { id: 'h3', tur: 'sec', cumle: 'It’s ___ that nobody told you about the party.', secenek: ['surprising', ['surprised', '{It’s} bir durum, bir şey hissetmez: {surprising}.'], ['surprise', '{It’s} arkasında sıfat gerekir: {surprising}.']], tr: 'Kimsenin sana partiden söz etmemiş olması şaşırtıcı.', neden: '{It’s} + {-ing} + {that}: durum duyguyu yaratıyor.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'exhaust', fiil: 'exhaust', cumle: 'We walked up nine floors. We were completely ___.', cevap: ['exhausted'], tani: { exhausting: 'Merdiven yorar, siz yorulursunuz: {exhausted}.', exausted: '{x} ile {a} arasında {h} var: {exhausted}.', exhaust: 'Sıfat gerekir: {exhausted}.' }, tr: 'Dokuz kat çıktık. Tamamen tükenmiştik.', neden: 'Yorgunluğu yaşayan {we}: {-ed}. {exhausted} = çok yorgun.' },
      { id: 'h5', tur: 'sec', cumle: 'She’s an ___ speaker. Two hours felt like ten minutes.', secenek: ['amazing', ['amazed', 'Hayran olan dinleyiciler. Konuşmacı: {amazing}.'], ['amaze', 'İsimden önce sıfat gerekir: {amazing}.']], tr: 'Harika bir konuşmacı. İki saat on dakika gibi geçti.', neden: 'Kişi duyguyu veriyor: {-ing}.' },
      { id: 'h6', tur: 'diz', tr: 'Bu oyundan sıkıldım.', parca: ['I’m', 'bored', 'with', 'this game.'], sahte: ['boring', 'from'], neden: '“Oyun-dan”daki “-dan” {from} çağırır ama kalıp {bored with}.' }
    ],

    uret: [
      function () {
        var o = al(IKI);
        return { tur: 'sec', cumle: o[0] + '___' + o[4], secenek: [o[1], [o[2], (o[3] ? 'Duyguyu yaşayan bir kişi: ' : 'Duyguyu yayan bir şey: ') + '{' + o[1] + '}.'], [o[1] + 'ly', '{-ly} zarf yapar. Burada sıfat gerekir: {' + o[1] + '}.']], tr: o[5], neden: o[3] ? '{-ed}: duyguyu yaşayan.' : '{-ing}: duyguyu yayan.' };
      },
      function () {
        var o = R.sec(YAZ), t = {};
        t[o[3]] = o[4];
        t[o[1]] = 'Sıfat gerekir: {' + o[2] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: o[1], tani: t, cumle: o[0] + '___' + o[5], cevap: [o[2]], tr: o[6], neden: /ing$/.test(o[2]) ? '{-ing}: duyguyu yayan.' : '{-ed}: duyguyu yaşayan.' };
      },
      function () {
        var o = R.sec(KISI), k = o[1].replace(/(ing|ed)$/, '');
        return { tur: 'sec', cumle: o[0] + '___' + o[4], secenek: [o[1], [o[2], o[3]], [k + (/^bor/.test(k) ? 'edom' : k === 'annoy' ? 'ance' : ''), 'Bu bir isim ya da yalın kök. Sıfat gerekir: {' + o[1] + '}.']], tr: o[5], neden: 'Kişi iki uçta da olabilir. Önceki cümleye bak: {' + o[1] + '}.' };
      }
    ]
  });
})();
