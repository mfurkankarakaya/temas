/* Ünite 78: özel adlar ve the 2 (Taksim Square, Istanbul Airport; the Science Museum, the Hilton Hotel, the Tower of London) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, ad, devam, TR, neden] the istemez */
  var YOK = {
    gunluk: [['Let’s meet in ', 'Taksim Square', ' at six', 'Altıda Taksim Meydanı’nda buluşalım.', 'Meydan, sokak ve park adları'], ['They live in ', 'Park Street', '', 'Park Sokak’ta oturuyorlar.', 'Meydan, sokak ve park adları'], ['We had a picnic in ', 'Hyde Park', '', 'Hyde Park’ta piknik yaptık.', 'Meydan, sokak ve park adları'], ['Have you visited ', 'Topkapı Palace', '?', 'Topkapı Sarayı’nı gezdin mi?', 'Yer adıyla başlayan saray, kale adları']],
    kariyer: [['My plane lands at ', 'Istanbul Airport', '', 'Uçağım İstanbul Havalimanı’na iniyor.', 'Yer adıyla başlayan havaalanı, istasyon adları'], ['She teaches at ', 'Ege University', '', 'Ege Üniversitesi’nde ders veriyor.', 'Yer adıyla başlayan okul, üniversite adları'], ['The train leaves from ', 'Ankara Station', '', 'Tren Ankara Garı’ndan kalkıyor.', 'Yer adıyla başlayan havaalanı, istasyon adları'], ['He works for ', 'Turkish Airlines', '', 'Türk Hava Yolları’nda çalışıyor.', 'Şirket ve havayolu adları']]
  };
  /* [cümle başı, ad, devam, TR, neden] the ister */
  var THE = {
    gunluk: [['The children loved ', 'Science Museum', '', 'Çocuklar Bilim Müzesi’ne bayıldı.', 'Müze, sinema, tiyatro adları'], ['We bought spices in ', 'Grand Bazaar', '', 'Kapalıçarşı’dan baharat aldık.', 'Sıfatla kurulan yer adları'], ['There’s a long queue outside ', 'Blue Mosque', '', 'Sultanahmet Camii’nin önünde uzun bir sıra var.', 'Sıfatla kurulan yer adları'], ['I took fifty photos of ', 'Tower of London', '', 'Londra Kulesi’nin elli fotoğrafını çektim.', '{... of ...} ile kurulan adlar']],
    kariyer: [['The meeting’s at ', 'Palace Hotel', '', 'Toplantı Palace Otel’de.', 'Otel ve lokanta adları'], ['She studied at ', 'University of Leeds', '', 'Leeds Üniversitesi’nde okudu.', '{... of ...} ile kurulan adlar'], ['He writes for ', 'Guardian', '', 'Guardian’da yazıyor.', 'Birçok gazete adı'], ['My cousin works for ', 'BBC', ' in London', 'Kuzenim Londra’da BBC’de çalışıyor.', 'Harf harf okunan birçok kurum adı']]
  };
  /* [yer adı, TR] the ... of ...: yaz */
  var OF = [['Bank', 'England', 'He works for ', '.', 'İngiltere Merkez Bankası’nda çalışıyor.'], ['Tower', 'London', 'We’re standing in front of ', '.', 'Londra Kulesi’nin önündeyiz.'], ['University', 'Leeds', 'My mother studied at ', '.', 'Annem Leeds Üniversitesi’nde okudu.'], ['Museum', 'Modern Art', 'They met at ', '.', 'Modern Sanat Müzesi’nde tanıştılar.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function an(s) { return (/^[AEIO]/i.test(s) ? 'an ' : 'a ') + s; }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 78,
    slogan: 'Taksiciye adres ver, the kayıp',
    kesif: {
      tur: 'tablo',
      giris: 'Taksidesin, şoföre gideceğin yeri söyleyeceksin. Yer türünü ve söyleyişi değiştir. {the} ne zaman beliriyor?',
      gruplar: [['Yer', ['meydan', 'havaalanı', 'üniversite', 'otel, müze']], ['Nasıl söyleniyor?', ['yalın', 'the ile']]],
      kur: function (s) {
        return [
          [{ parca: ['Take me to ', ['Taksim Square', 'p-s'], ', please.'], tr: 'Taksim Meydanı’na lütfen. (Yer adı + meydan.)' }, { parca: ['I’m in ', ['the square', 'p-ing'], ' near your office.'], tr: 'Ofisinin yanındaki meydandayım. (Adını söylemiyorum.)' }],
          [{ parca: ['To ', ['Istanbul Airport', 'p-s'], ', please.'], tr: 'İstanbul Havalimanı’na lütfen. (Yer adı + havaalanı.)' }, { parca: ['To ', ['the airport', 'p-ing'], ', please!'], tr: 'Havaalanına lütfen! (Özel ad yok.)' }],
          [{ parca: ['She’s at ', ['Ege University', 'p-s'], '.'], tr: 'Ege Üniversitesi’nde. (Ad + üniversite.)' }, { parca: ['She’s at ', ['the University of Leeds', 'p-ing'], '.'], tr: 'Leeds Üniversitesi’nde. (of ile kurulu.)' }],
          [{ parca: ['We’re at ', ['Ali’s', 'p-s'], '.'], tr: 'Ali’nin Yeri’ndeyiz. (Kişi adı + ’s.)' }, { parca: ['We’re at ', ['the Palace Hotel', 'p-ing'], '.'], tr: 'Palace Otel’deyiz. (Oteller, müzeler.)' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Yer ya da kişi adıyla başlayanlar çoğunlukla **yalın**: {Taksim Square, Istanbul Airport, Ali’s}. {of} **ile kurulanlar, oteller, müzeler** {the} ister: {the University of Leeds, the Palace Hotel}.'
    },
    ogren: {
      sezdir: 'Londra’da taksiye bindin: {the Hyde Park, please!} Şoför seni aynadan süzdü. Sonra: {Science Museum, please!} Bir daha süzdü. İkisinde de anladı, ikisinde de bir şey fazla ya da eksikti. Şehir tabelalarında {the} rastgele dağıtılmış gibi durur ama altında üç dört alışkanlık var.',
      mantik: [
        'Yalın: sokak, meydan, park ({Park Street, Taksim Square, Hyde Park}). Bir de iki kelimelik adlarda ilk kelime **yer ya da kişi** adıysa: {Istanbul Airport, Ankara Station, Topkapı Palace, Ege University}. Kişi adı + {’s} ile biten dükkân ve lokantalar da yalın: {McDonald’s, Ali’s}. Şirketler de: {Sony, Turkish Airlines}.',
        '{the}: otel, sinema, tiyatro, müze ({the Palace Hotel, the Odeon, the Science Museum}); içinde {of} geçenler ({the Tower of London}); sıfatla kurulanlar ({the White House, the Grand Bazaar}). Birçok gazete ({the Guardian}) ve harf harf okunan kurum ({the BBC, the EU}) da böyle. İstisnası bol bir köşe: tabelaya bakmak ayıp değil.'
      ],
      kurulum: [
        ['Sokak, meydan, park', 'I live in Park Street.', 'the yok'],
        ['Yer adı + yer türü', 'We landed at Izmir Airport.', 'the yok'],
        ['Otel, müze, sinema', 'We stayed at the Palace Hotel.', 'the + ad'],
        ['of ile', 'the Bank of England', 'the ... of ...'],
        ['Kişi adı + ’s', 'Let’s eat at Ali’s.', 'the yok']
      ],
      kullanim: [
        { ad: 'Adres verirken', ac: 'Sokak ve meydan yalın.', gunluk: [['The bakery’s in Park Street, next to the bank.', 'Fırın Park Sokak’ta, bankanın yanında.']], kariyer: [['Our office is on Victory Square.', 'Ofisimiz Zafer Meydanı’nda.']] },
        { ad: 'Havaalanı, istasyon', ac: 'Yer adıyla yalın, adı yoksa {the}.', gunluk: [['Does this bus go to the airport?', 'Bu otobüs havaalanına gider mi?']], kariyer: [['I’ll meet you at Ankara Station.', 'Seni Ankara Garı’nda karşılarım.']] },
        { ad: 'Otel, müze, sinema', ac: 'Adın sonunda {hotel, museum} gibi türünü söyleyen bir kelime varsa genelde {the} gelir.', gunluk: [['Let’s go to the Science Museum.', 'Bilim Müzesi’ne gidelim.']], kariyer: [['The party’s at the Palace Hotel.', 'Parti Palace Otel’de.']] },
        { ad: 'Dükkân ve lokanta', ac: 'Kişi adı + {’s} yalın.', gunluk: [['We had soup at Mina’s.', 'Mina’nın yerinde çorba içtik.']], kariyer: [['The team’s having lunch at Ali’s.', 'Ekip Ali’nin Yeri’nde yemekte.']] },
        { ad: 'Kurumlar', ac: 'Harf harf okunan birçoğu {the} ile.', gunluk: [['I heard it on the BBC.', 'BBC’de duydum.']], kariyer: [['She used to work for the UN.', 'Eskiden Birleşmiş Milletler’de çalışırdı.']] }
      ],
      yazim: [
        ['Park Street', 'Özel adda Street, Square, Airport da büyük harfle başlar.'],
        ['the BBC', 'Harf harf okunur ve the alır. NATO gibi kelime olarak okunanlar almaz.']
      ],
      tuzaklar: [
        { yanlis: 'We met in the Taksim Square.', dogru: 'We met in Taksim Square.', neden: '“Taksim Meydanı’nda” belli bir yer diye {the} koyasın gelir. Meydan adları yalın.' },
        { yanlis: 'My plane lands at the Istanbul Airport.', dogru: 'My plane lands at Istanbul Airport.', neden: 'Ad yoksa {the airport}. Yer adıyla başlayınca {the} düşer.' },
        { yanlis: 'We stayed at Palace Hotel.', dogru: 'We stayed at the Palace Hotel.', neden: 'Türkçede “Palace Otel’de” yalın. İngilizcede otel adları {the} ister.' },
        { yanlis: 'She studied at University of Leeds.', dogru: 'She studied at the University of Leeds.', neden: 'İçinde {of} geçen adlar {the} ile başlar. {Leeds University} deseydin yalın kalırdı.' },
        { yanlis: 'Let’s eat at the Ali’s.', dogru: 'Let’s eat at Ali’s.', neden: '“Ali’nin Yeri”ni belli bir yer diye {the} ile açasın gelir. Kişi adı + {’s} kendi başına yeter.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'We’re staying at the Park Hotel.', durum: 'Telefonda Sam nerede olduklarını söylüyor. Nerede kalıyorlar?', secenekTr: true,
        secenek: ['Park Otel’de.', ['Parkın içindeki bir çadırda.', '{Hotel} kelimesini duydun mu? {the Park Hotel}: otelin adı.'], ['Otelin otoparkında.', 'Otopark {car park} olurdu. Burada {Park} otelin adı.']],
        tr: 'Park Otel’de kalıyoruz.', neden: 'Otel adları {the} ile söylenir: {the Park Hotel}.', ipucu: ['{the} ile {Hotel} arasındaki kelime otelin adı.', '{staying at}: bir yerde konaklamak.'] },
      { id: 'n2', tur: 'sec', durum: 'Taksici aynadan bakıyor. Uçağının kalkmasına iki saat var.', cumle: 'To ___, please. Quickly!',
        secenek: ['Istanbul Airport', ['the Istanbul Airport', 'Yer adıyla başlayan havaalanı yalın: {Istanbul Airport}.'], ['Airport Istanbul', 'Önce yer adı, sonra türü: {Istanbul Airport}.']],
        tr: 'İstanbul Havalimanı’na lütfen. Çabuk!', neden: 'Yer adı + {Airport}: {the} gelmez.', ipucu: ['{the airport} derdin. Peki yer adı eklenince?', 'Türkçedeki sırayla aynı: önce yer adı.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'museum', fiil: '? / Science Museum', durum: 'Yağmurlu pazar. Çocuklar sıkılmış, camda dinozorlu bir afiş var.', cumle: 'Let’s take the kids to ___.', cevap: ['the Science Museum'],
        tani: { 'science museum': 'Müze adları {the} ister: {the Science Museum}.', 'a science museum': 'Afişteki belli müze, adıyla: {the Science Museum}.', 'the museum science': 'Önce tür adı değil, konu: {the Science Museum}.' },
        tr: 'Çocukları Bilim Müzesi’ne götürelim.', neden: 'Müze, sinema, tiyatro ve otel adları {the} ile gelir.', ipucu: ['Müzeler otellerle aynı takımda.', 'Üç kelime: ? + {Science} + {Museum}.'] },
      { id: 'n4', tur: 'diz', durum: 'Postacı elindeki zarfa, sonra sana baktı.', tr: 'Yeni fırın Park Sokak’ta.', parca: ['The new bakery', 'is', 'in', 'Park Street.'], sahte: ['the Park Street.', 'at the'],
        neden: 'Sokak adları yalın gelir: {Park Street}.', ipucu: ['Sokak ve meydan adlarının önü boş kalır.', 'Fırın ise adsız: {the new bakery}.'] },
      { id: 'n5', tur: 'sec', durum: 'Turist grubu kapıda. Rehber fiyatları anlatıyor, elinde tarçın var.', cumle: 'You can find any spice you want in ___.',
        secenek: ['the Grand Bazaar', ['Grand Bazaar', 'Sıfatla kurulan yer adı {the} ister: {the Grand Bazaar}.'], ['a Grand Bazaar', 'Belli tek bir yer: {the Grand Bazaar}.']],
        tr: 'İstediğiniz her baharatı Kapalıçarşı’da bulabilirsiniz.', neden: '{Grand} bir sıfat, {Bazaar} ise sıradan bir isim. Böyle kurulan yer adları {the} alır: {the Blue Mosque}.', ipucu: ['İlk kelime yer adı mı, sıfat mı?', '{the White House} gibi kurulmuş.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'tower', fiil: 'Tower / of / London', durum: 'Kerem’in elinde fotoğraf makinesi, arkanızda kuzgunlu, taş bir kale.', cumle: 'Take a photo of me in front of ___!', cevap: ['the Tower of London'],
        tani: { 'tower of london': 'İçinde {of} var, {the} ister: {the Tower of London}.', 'the london tower': 'Bu yerin adı {of} ile kurulu: {the Tower of London}.', 'london tower': 'Bu yerin adı {of} ile kurulu: {the Tower of London}.', 'the tower london': 'Araya {of} girer: {the Tower of London}.', 'the tower of the london': 'Şehir adı yalın: {the Tower of London}.' },
        tr: 'Londra Kulesi’nin önünde bir fotoğrafımı çek!', neden: '{of} ile kurulan adlar hep {the} ile başlar.', ipucu: ['İçinde {of} geçen adlar nasıl başlar?', '? + {Tower} + {of} + şehir.'] },
      { id: 'n7', tur: 'sec', durum: 'Öğle arası. Ali’nin küçük lokantasının önünde yine kuyruk var.', cumle: 'I’m starving. Let’s eat at ___.',
        secenek: ['Ali’s', ['the Ali’s', 'Kişi adı + {’s} yalın gelir: {Ali’s}.'], ['the Ali', 'Kişinin kendisi değil, yeri: {Ali’s}.']],
        tr: 'Açlıktan ölüyorum. Ali’nin Yeri’nde yiyelim.', neden: 'Kişi adı + {’s} “-nin yeri” demek, {the} istemez.', ipucu: ['{McDonald’s} önünde bir şey var mı?', '“Ali’nin yeri”: yer kelimesine gerek yok.'] },
      { id: 'n8', tur: 'diz', durum: 'Tanışma yemeği. Mina yeni komşusunu tanıtıyor.', tr: 'Leeds Üniversitesi’nde ders veriyor.', parca: ['She teaches', 'at', 'the University', 'of', 'Leeds.'], sahte: ['University', 'in the'],
        neden: '{of} ile kurulunca {the}: {the University of Leeds}. Öteki yol yalın: {Leeds University}.', ipucu: ['Parçalarda {of} var. Bu neyi gerektirir?', 'Çalıştığın okul için edat {at}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'square', fiil: '? / Victory Square', durum: 'Buluşma saati geçti, telefon kulağında. Etrafına bakıyorsun: büyük bir heykel, güvercinler ve “Zafer Meydanı” tabelası.', diyalog: [['Deniz', 'Where are you? I can’t see you!'], ['Sen', 'I’m in ___, next to the big statue.']], cevap: ['Victory Square'],
        tani: { 'the victory square': 'Meydan adları yalın: {Victory Square}.', 'square victory': 'Önce ad, sonra türü: {Victory Square}.', 'the square': 'Olur, ama burada meydanın adı isteniyor: {Victory Square}.' },
        tr: 'Zafer Meydanı’ndayım, büyük heykelin yanında.', neden: 'Sokak, meydan ve park adlarına {the} konmaz.', ipucu: ['{Park Street} derken önüne ne koyuyorsun?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi taksiye biniyor, şoför ikisini de dinliyor.', diyalog: [['Ece', 'I’m going to the White House.'], ['Kerem', 'I’m going to a white house.']],
        secenek: ['Ece Beyaz Saray’a, Kerem beyaz boyalı bir eve gidiyor.', ['Kerem Beyaz Saray’a, Ece beyaz boyalı bir eve gidiyor.', '{the White House}: özel ad. Bunu söyleyen Ece.'], ['İkisi de Beyaz Saray’a gidiyor.', 'Kerem {a} dedi: herhangi bir beyaz ev.']],
        tr: 'Ece: Beyaz Saray’a gidiyorum. Kerem: Beyaz bir eve gidiyorum.', neden: '{the} ve büyük harf adı özelleştirir, {a} onu sıradan bir ev yapar.', ipucu: ['{the} ile {a} burada kaç dolarlık fark yaratıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'hotel', fiil: 'at / ? / Palace Hotel', durum: 'Resepsiyondan arıyorlar, valizin karışmış. Kaldığın otelin adı Palace.', diyalog: [['Görevli', 'We’ve found your suitcase. Where are you staying?'], ['Sen', '___. Room 12. Thank you so much!']], cevap: ['at the Palace Hotel', 'at the Palace'],
        tani: { 'at palace hotel': 'Otel adları {the} ister: {at the Palace Hotel}.', 'in the palace hotel': 'Konaklama yeri için edat {at}: {at the Palace Hotel}.', 'the palace hotel': 'Yer için {at} gerekir: {at the Palace Hotel}.', 'at a palace hotel': 'Belli bir otel, adıyla: {the Palace Hotel}.' },
        tr: 'Palace Otel’de. 12 numara. Çok teşekkür ederim!', neden: '{stay at the ... Hotel}: otel adlarında {the}.', ipucu: ['Önce edat, sonra otel adlarının vazgeçilmez kelimesi.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora yarın senin şehrine geliyor. Ona sabahtan akşama bir gezi planı yaz: nereye insin, nerede buluşun, nereyi gezsin, nerede yesin?', diyalog: [['Nora', 'I land at nine. What’s the plan?'], ['Sen', '...']],
        olcut: ['En az üç yer adı yalın: havaalanı, meydan, sokak, {Ali’s}.', 'En az iki yer adı {the} ile: müze, otel, {of} ile kurulan.', 'Buluşma saati ve yeri belli.'], ornek: 'Take the bus from Istanbul Airport to Taksim Square. I’ll wait next to the simit man. First we’ll leave your bags at the Park Hotel. Then we’ll visit Topkapı Palace and the Blue Mosque. For lunch we’re going to Ali’s, because his soup is famous. In the afternoon we can get lost in the Grand Bazaar. Everybody does!' },
      { id: 'o5', tur: 'sec', durum: 'Gazete bayisinin önündesiniz, raflar İngilizce gazete dolu.', diyalog: [['Sam', 'Which paper do your parents read?'], ['Sen', '___. My father only does the crossword.']],
        secenek: ['The Guardian', ['Guardian', 'Bu gazetenin adı {the} ile: {The Guardian}.'], ['A Guardian', 'Gazetenin adını soruyor: {The Guardian}.']],
        tr: 'Guardian’ı. Babam yalnızca bulmacayı çözer.', neden: 'Birçok İngiliz gazetesinin adında {the} var: {The Times, The Guardian}.', ipucu: ['{The Times} adını hiç gördün mü?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'BBC', fiil: 'for / ? / BBC', durum: 'Düğünde yan masadaki kadının sesi çok tanıdık. Ece fısıldıyor.', diyalog: [['Sen', 'Who’s she? I know that voice!'], ['Ece', 'That’s my cousin. She works ___. She reads the news.']], cevap: ['for the BBC', 'at the BBC'],
        tani: { 'for bbc': 'Harf harf okunan bu kurum adı {the} ister: {for the BBC}.', 'at bbc': 'Harf harf okunan bu kurum adı {the} ister: {at the BBC}.', 'the bbc': 'Çalıştığın yer için {for} gerekir: {for the BBC}.' },
        tr: 'Kuzenim. BBC’de çalışıyor. Haberleri okuyor.', neden: '{the BBC, the UN, the EU}: harf harf okunan bu kurumlar {the} ile anılır.', ipucu: ['Harf harf okunan kurum adlarının önü dolu olur.'] },
      { id: 'o7', tur: 'diz', durum: 'Dedenle eski fotoğraflara bakıyorsunuz.', tr: 'Büyükannenle Ankara Garı’nda tanıştım.', parca: ['I met', 'your grandmother', 'at', 'Ankara Station.'], sahte: ['the Ankara Station.', 'I knew'],
        neden: 'Yer adıyla başlayan istasyon yalın: {Ankara Station}.', ipucu: ['{Istanbul Airport} gibi kurulu bir ad.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hayalî bir şehir kur: sokakları, meydanı, oteli, müzesi, tuhaf bir lokantası olsun. İlk kez gelen birini gezdir.',
        olcut: ['En az üç yalın yer adı: sokak, meydan, {’s} ile biten lokanta.', 'En az üç {the}: otel, müze, {of} ile kurulan.', 'Yönler anlaşılıyor: {next to, opposite, behind}.'], ornek: 'Welcome to Sleepytown! This is Pillow Street, and nobody runs here. On your left is the Museum of Lost Socks. It has four thousand socks and no pairs. We’re coming to Blanket Square now. The big building is the Dream Hotel, and every room has six beds. If you’re hungry, go to Grandma’s, behind the bank. She only cooks breakfast, but she cooks it all day. Sleepytown Airport is small. There’s one plane, and the pilot’s asleep in it.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşın evine ilk kez gelecek. İnternetsiz bir telefonu var. Havaalanından ya da garajdan kapına kadar yolu tarif et.', kariyer: 'Bir müşteri ofisine ilk kez gelecek. İnternetsiz bir telefonu var. Havaalanından ya da gardan toplantı odasına kadar yolu tarif et.',
        olcut: ['Sokak, meydan, istasyon adları yalın.', 'Otel, müze ya da banka gibi bir işaret noktası {the} ile.', '{Turn left, go past, opposite} gibi yönler.'], ornek: 'Take the train from Izmir Airport to Central Station. Leave by the front door and cross the road. Go past the Park Hotel and turn left into Rose Street. You’ll see a small bakery opposite the Children’s Museum. My door is the green one next to it. If you reach Victory Square, you’ve gone too far. Buy a coffee there and come back.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir müze soyulacak ama hırsızın yön duygusu sıfır. Yanlış yerlere girip çıkıyor. Nerelere uğradı, sonunda ne çaldı?',
        olcut: ['En az iki {the} + müze, otel, sinema.', 'En az iki yalın ad: sokak, park, istasyon.', 'Olaylar sırayla: {First, then, finally}.'], ornek: 'Benny wanted to rob the Museum of Gold. First, he walked into the Palace Hotel and asked for the diamonds. They gave him a towel. Then he went down Queen Street and climbed into a window. It was Rita’s, a small pizza place. She made him wash the plates. Finally, he ran to Central Station and slept on a bench. In the morning he had one towel, two pizzas and a new job.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Havaalanı ekranlarında, otel kartlarında, haritalarda yer adları İngilizce de yazar. Üç örnek bul ya da hatırla. {the} hangisinde var, hangisinde yok?',
        olcut: ['Gerçek örnekler yakaladım.', '{the} alan ve almayan birer ad var.', 'Kendi mahallemden bir yeri İngilizce adlandırdım.'], ornek: 'On the map I found Taksim Square and Galata Bridge. They start with a place name, so there’s no “the”. A tourist guide says: Don’t miss the Blue Mosque! Blue is an adjective. On my phone I read: Welcome to Izmir Airport. In my street there’s a small shop. In English I’d call it Hasan’s.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'We walked through ___ and fed the ducks.', secenek: ['Hyde Park', ['the Hyde Park', 'Park adları yalın: {Hyde Park}.'], ['a Hyde Park', 'Özel ad {a} almaz: {Hyde Park}.']], tr: 'Hyde Park’ta yürüdük ve ördekleri besledik.', neden: 'Park, sokak ve meydan adları {the} almaz.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'bank', fiil: '? / Bank / of / England', cumle: 'Is there really gold under ___?', cevap: ['the Bank of England'], tani: { 'bank of england': '{of} ile kurulan ad {the} ister: {the Bank of England}.', 'the bank england': 'Araya {of} girer: {the Bank of England}.', 'the england bank': 'Bu kurumun adı {of} ile kurulu: {the Bank of England}.', 'the bank of the england': 'Ülke adı yalın: {the Bank of England}.' }, tr: 'İngiltere Merkez Bankası’nın altında gerçekten altın var mı?', neden: '{the ... of ...} kalıbı: {the} hep başta.' },
      { id: 'h3', tur: 'sec', cumle: 'My flight’s with ___, so the food will be good.', secenek: ['Turkish Airlines', ['the Turkish Airlines', 'Havayolu ve şirket adları yalın: {Turkish Airlines}.'], ['a Turkish Airlines', 'Özel ad {a} almaz: {Turkish Airlines}.']], tr: 'Uçuşum Türk Hava Yolları’yla, yemekler iyi olur.', neden: 'Şirket adları {the} almaz: {Sony, Turkish Airlines}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'mosque', fiil: '? / Blue Mosque', cumle: 'You have to take off your shoes in ___.', cevap: ['the Blue Mosque'], tani: { 'blue mosque': 'Sıfatla kurulan ad {the} ister: {the Blue Mosque}.', 'a blue mosque': 'Herhangi bir mavi cami değil, o meşhur olan: {the Blue Mosque}.', 'the mosque blue': 'Sıfat isimden önce gelir: {the Blue Mosque}.' }, tr: 'Sultanahmet Camii’nde ayakkabılarını çıkarman gerekir.', neden: 'Turistlerin verdiği ad sıfatla kurulu: {the Blue Mosque}.' },
      { id: 'h5', tur: 'sec', cumle: 'There’s a great comedy on at ___ tonight.', secenek: ['the Odeon', ['Odeon', 'Sinema adları {the} ister: {the Odeon}.'], ['an Odeon', 'Belli bir sinema, adıyla: {the Odeon}.']], tr: 'Bu akşam Odeon’da harika bir komedi var.', neden: 'Sinema ve tiyatro adları {the} ile gelir.' },
      { id: 'h6', tur: 'diz', tr: 'Ali’nin Yeri istasyonun karşısında.', parca: ['Ali’s', 'is', 'opposite', 'the station.'], sahte: ['The Ali’s', 'station.'], neden: 'Kişi adlı yer yalın, adsız istasyon {the} ile.' }
    ],

    uret: [
      function () {
        var o = al(YOK);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: [o[1], ['the ' + o[1], o[4] + ' yalın gelir: {' + o[1] + '}.'], [an(o[1]), 'Özel ad {a} almaz: {' + o[1] + '}.']], tr: o[3], neden: o[4] + ' {the} almaz.' };
      },
      function () {
        var o = al(THE);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: ['the ' + o[1], [o[1], o[4] + ' {the} ister: {the ' + o[1] + '}.'], [an(o[1]), 'Belli tek bir yer ya da kurum: {the ' + o[1] + '}.']], tr: o[3], neden: o[4] + ' {the} ile gelir.' };
      },
      function () {
        var o = R.sec(OF), c = 'the ' + o[0] + ' of ' + o[1], t = {}, k = function (s) { return s.toLowerCase(); };
        t[k(o[0] + ' of ' + o[1])] = '{of} ile kurulan ad {the} ister: {' + c + '}.';
        t[k('the ' + o[0] + ' ' + o[1])] = 'Araya {of} girer: {' + c + '}.';
        t[k('the ' + o[0] + ' of the ' + o[1])] = '{the} yalnızca başta: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: k(o[0]), fiil: '? / ' + o[0] + ' / of / ' + o[1], tani: t, cumle: o[2] + '___' + o[3], cevap: [c], tr: o[4], neden: '{the ... of ...}: {the} hep en başta.' };
      }
    ]
  });
})();
