/* Ünite 77: özel adlar ve the 1 (Türkiye, the UK, Lake Van, the Black Sea, the Alps) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, ad, devam, TR, neden] the ister */
  var THE = {
    gunluk: [['We swam in ', 'Black Sea', ' in June', 'Haziranda Karadeniz’de yüzdük.', 'Denizler, okyanuslar'], ['We crossed ', 'Bosphorus', ' on a small boat', 'Küçük bir tekneyle Boğaz’ı geçtik.', 'Boğazlar, ırmaklar, kanallar'], ['It almost never rains in ', 'Sahara', '', 'Sahra’da neredeyse hiç yağmur yağmaz.', 'Çöller'], ['They went skiing in ', 'Alps', '', 'Alpler’e kayağa gittiler.', 'Sıradağlar'], ['The boat sank in ', 'Atlantic', '', 'Tekne Atlantik’te battı.', 'Denizler, okyanuslar']],
    kariyer: [['Our new office is in ', 'Netherlands', '', 'Yeni ofisimiz Hollanda’da.', 'Çoğul ülke adları'], ['She studied in ', 'UK', ' for two years', 'İki yıl Birleşik Krallık’ta okudu.', '{Kingdom, States, Republic} geçen adlar'], ['Half of our customers live in ', 'United States', '', 'Müşterilerimizin yarısı Amerika’da yaşıyor.', '{Kingdom, States, Republic} geçen adlar'], ['The ship goes through ', 'Suez Canal', '', 'Gemi Süveyş Kanalı’ndan geçer.', 'Boğazlar, ırmaklar, kanallar'], ['He sells tea in ', 'Middle East', '', 'Orta Doğu’da çay satıyor.', 'Adlaşmış bölgeler']]
  };
  /* [cümle başı, ad, devam, TR, neden] the istemez */
  var YOK = {
    gunluk: [['We spent a week in ', 'Italy', '', 'İtalya’da bir hafta geçirdik.', 'Ülke adları'], ['There’s a white cat in ', 'Lake Van', '!', 'Van Gölü’nde beyaz bir kedi var!', 'Göl adları'], ['Have you ever climbed ', 'Mount Ararat', '?', 'Ağrı Dağı’na hiç tırmandın mı?', 'Tek dağ adları'], ['My cousin lives in ', 'Bodrum', '', 'Kuzenim Bodrum’da yaşıyor.', 'Şehir ve kasaba adları'], ['I’ve never been to ', 'Africa', '', 'Afrika’ya hiç gitmedim.', 'Kıta adları']],
    kariyer: [['We’re opening a shop in ', 'Germany', '', 'Almanya’da bir dükkân açıyoruz.', 'Ülke adları'], ['Most of our tea comes from ', 'Rize', '', 'Çayımızın çoğu Rize’den gelir.', 'Şehir ve kasaba adları'], ['Their main office is in ', 'Ankara', '', 'Merkez ofisleri Ankara’da.', 'Şehir ve kasaba adları'], ['She’s flying to ', 'Asia', ' next week', 'Gelecek hafta Asya’ya uçuyor.', 'Kıta adları'], ['Their factory’s near ', 'Lake Tuz', '', 'Fabrikaları Tuz Gölü’ne yakın.', 'Göl adları']]
  };
  /* [cümle başı, yön, sıfat, yer, TR] the north of / northern */
  var YON = [['Rize is in ', 'north-east', 'Türkiye', 'Rize Türkiye’nin kuzeydoğusunda.'], ['Bodrum is in ', 'south-west', 'Türkiye', 'Bodrum Türkiye’nin güneybatısında.'], ['They bought a house in ', 'south', 'France', 'Fransa’nın güneyinde bir ev aldılar.'], ['It’s snowing in ', 'north', 'Italy', 'İtalya’nın kuzeyinde kar yağıyor.'], ['My uncle works in ', 'west', 'Germany', 'Dayım Almanya’nın batısında çalışıyor.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function an(s) { return (/^[AEIO]/i.test(s) ? 'an ' : 'a ') + s; }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 77,
    slogan: 'Van Gölü yalın, Karadeniz the ile',
    kesif: {
      tur: 'sinif',
      giris: 'Haritanın üstünde parmağını gezdir. Bazı adların önünde {the} duruyor, bazılarının önü boş. Tahmin et, sonra bir kural sez.',
      soru: 'Haritada nasıl yazar?',
      etiketler: [['the', 'the ile'], ['yok', 'the yok']],
      maddeler: [
        { f: 'Black Sea', tr: 'Hamsi buradan gelir.', k: 'the', cumle: 'the Black Sea', ipucu: 'Denizler, ırmaklar, boğazlar aynı aileden.' },
        { f: 'Lake Van', tr: 'Kıyısında gözleri ayrı renk kediler gezer.', k: 'yok', cumle: 'Lake Van', ipucu: 'Adın başında zaten “göl” yazıyor.' },
        { f: 'Netherlands', tr: 'Lale, peynir, bisiklet.', k: 'the', cumle: 'the Netherlands', ipucu: 'Adın sonundaki harfe bak: çoğul gibi.' },
        { f: 'Germany', tr: 'Dayın bayramlarda oradan gelir.', k: 'yok', cumle: 'Germany', ipucu: 'Sıradan, tekil bir ülke adı.' },
        { f: 'Alps', tr: 'Bir sürü tepe, hepsi karlı.', k: 'the', cumle: 'the Alps', ipucu: 'Tek dağ mı, sıradağ mı?' },
        { f: 'Mount Ararat', tr: 'Tek başına, tepesi bembeyaz.', k: 'yok', cumle: 'Mount Ararat', ipucu: 'Bir tek dağ. Adı kendine yeter.' }
      ],
      sonuc: '**Sular ve çoğul adlar** {the} ister: {the Black Sea, the Netherlands, the Alps}. **Ülke, şehir, göl ve tek dağ** istemez: {Germany, Lake Van, Mount Ararat}.'
    },
    ogren: {
      sezdir: 'Bir kartpostal yazıyorsun: “Amerika’dan selamlar!” {Greetings from America!} Sonra gösteriş yapıp resmî adını yazıyorsun: {Greetings from the United States!} Aynı ülke, ama adın içine {States} girince {the} de kapıdan girdi. Haritada {the}, yerin büyüklüğüne değil **adın yapısına** bakar.',
      mantik: [
        '{the} yok: kıta, ülke, şehir, ada, göl, tek dağ ({Asia, Italy, Ankara, Cyprus, Lake Van, Mount Everest}). {the} var: içinde {Republic, Kingdom, States} geçenler ({the UK, the USA}) ve çoğul adlar ({the Netherlands, the Philippines, the Alps}).',
        'Sular {the} ister: {the Black Sea, the Atlantic, the Nile, the Bosphorus, the Suez Canal}. Çöller de: {the Sahara}. Yönlerde iki yol var: {the north of Italy} ama {northern Italy}. Bölge adları {the Middle East, the Far East}. Kişi adı ve unvan yalın: {Doctor Kaya, Uncle Ali}.'
      ],
      kurulum: [
        ['Ülke, şehir', 'I’m from Türkiye. I live in Bursa.', 'the yok'],
        ['Birleşik adlar', 'She lives in the UK.', 'the + Kingdom / States / Republic'],
        ['Çoğul adlar', 'We flew over the Alps.', 'the + çoğul ad'],
        ['Sular', 'The Nile is very long.', 'the + deniz, ırmak, kanal'],
        ['Yön', 'the south of France / southern France', 'the + yön + of / sıfat + ad']
      ],
      kullanim: [
        { ad: 'Ülkeler ve şehirler', ac: 'Özel isim zaten tektir, {the} ile ayrıca belirtmek gerekmez.', gunluk: [['Have you ever been to Japan?', 'Japonya’ya hiç gittin mi?']], kariyer: [['Our main office is in Izmir.', 'Merkez ofisimiz İzmir’de.']] },
        { ad: 'Birleşik ve çoğul adlar', ac: '{the UK, the US, the Netherlands}.', gunluk: [['My sister lives in the Netherlands.', 'Ablam Hollanda’da yaşıyor.']], kariyer: [['We sell olive oil to the US.', 'Amerika’ya zeytinyağı satıyoruz.']] },
        { ad: 'Sular', ac: 'Deniz, okyanus, ırmak, boğaz. Göl hariç.', gunluk: [['We had tea by the Bosphorus.', 'Boğaz kıyısında çay içtik.'], ['Lake Van is bigger than I thought.', 'Van Gölü sandığımdan büyük.']], kariyer: [['The ship’s in the Atlantic now.', 'Gemi şu an Atlantik’te.']] },
        { ad: 'Dağlar', ac: 'Sıradağ {the} ile, tek dağ yalın.', gunluk: [['We walked in the Taurus Mountains.', 'Toroslar’da yürüdük.']], kariyer: [['She’s a guide on Mount Ararat.', 'Ağrı Dağı’nda rehber.']] },
        { ad: 'Kişiler', ac: 'Unvan + ad yalın. Ad yoksa {the}.', gunluk: [['Is Uncle Ali coming?', 'Ali Dayı geliyor mu?']], kariyer: [['Doctor Kaya’s busy, but the other doctor’s free.', 'Doktor Kaya meşgul ama öteki doktor boş.']] }
      ],
      yazim: [
        ['the UK', 'Tek tek harf okunur: “dhı yu key”. the US: “dhı yu es”.'],
        ['the Black Sea', 'Ad cümle ortasındaysa the küçük harfle yazılır.']
      ],
      tuzaklar: [
        { yanlis: 'I’ve got a cousin in the Germany.', dogru: 'I’ve got a cousin in Germany.', neden: '{the UK} duyunca bütün ülkelere {the} yapışır gibi olur. Tekil ülke adları yalın.' },
        { yanlis: 'We swam in Black Sea.', dogru: 'We swam in the Black Sea.', neden: '“Karadeniz’de” derken önünde bir şey yok. İngilizcede bütün denizler {the} ister.' },
        { yanlis: 'She lives in Netherlands.', dogru: 'She lives in the Netherlands.', neden: 'Ad çoğul: “alçak ülkeler”. Çoğul coğrafya adları {the} ile gelir.' },
        { yanlis: 'We camped by the Lake Van.', dogru: 'We camped by Lake Van.', neden: 'Denizler {the} ister, göller istemez. {Lake} sözcüğü adın başında durur ve yeter.' },
        { yanlis: 'He lives in north of Italy.', dogru: 'He lives in the north of Italy.', neden: '“İtalya’nın kuzeyi” belli bir bölge: {the north of}. Sıfatla kurarsan {the} düşer: {northern Italy}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'My sister lives in the UK.', durum: 'Havaalanında Sam sana ablasını anlatıyor. Ablası nerede?', secenekTr: true,
        secenek: ['Birleşik Krallık’ta yaşıyor.', ['Ukrayna’da yaşıyor.', 'O {Ukraine} olurdu, {the} olmadan. {the UK}: Birleşik Krallık.'], ['Kısa süre önce oradan ayrılmış.', '{lives} hâlâ orada yaşadığını söylüyor.']],
        tr: 'Ablam Birleşik Krallık’ta yaşıyor.', neden: '{UK} = {United Kingdom}. İçinde {Kingdom} olduğu için {the} alır.', ipucu: ['Harfler tek tek okundu: {U} ve {K}.', '{the} ile gelen kısa bir ülke adı bu.'] },
      { id: 'n2', tur: 'sec', durum: 'Trabzon’da kumsaldasın. Ayağını suya değdirip hemen çektin.', cumle: '___ is freezing today!',
        secenek: ['The Black Sea', ['Black Sea', 'Bütün denizler {the} ister: {The Black Sea}.'], ['A Black Sea', 'Tek bir Karadeniz var: {The Black Sea}.']],
        tr: 'Karadeniz bugün buz gibi!', neden: 'Denizler, okyanuslar, ırmaklar {the} ile anılır.', ipucu: ['Türkçede önü boş. İngilizcede denizler nasıl gelir?', '{the sea} derken kullandığın kelime burada da var.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'Netherlands', fiil: 'in / ? / Netherlands', durum: 'Ece laleler arasında çekilmiş bir fotoğraf yolladı. Nora merak etti.', cumle: 'Ece’s ___ this week. Look at those flowers!', cevap: ['in the Netherlands'],
        tani: { 'in netherlands': 'Ad çoğul görünüyor, {the} ister: {in the Netherlands}.', 'the netherlands': 'Yer bildirmek için {in} de gerekir: {in the Netherlands}.', 'at the netherlands': 'Ülkelerde {in}: {in the Netherlands}.', 'in the netherland': 'Adın sonunda {-s} var: {the Netherlands}.' },
        tr: 'Ece bu hafta Hollanda’da. Şu çiçeklere bak!', neden: 'Çoğul coğrafya adları {the} ile gelir: {the Netherlands, the Alps}.', ipucu: ['Adın sonundaki {-s} sana ne söylüyor?', '{in} + ? + ülke adı.'] },
      { id: 'n4', tur: 'diz', durum: 'Kahvaltıda harita açık. Deniz parmağını doğuya koydu.', tr: 'Van Gölü’nün yakınında kamp yapmak istiyorum.', parca: ['I want', 'to camp', 'near', 'Lake Van.'], sahte: ['the Lake Van.', 'camping'],
        neden: 'Göl adında {Lake} başta durur ve özel isim gibi davranır. Bu yüzden {the} almaz.', ipucu: ['Göller denizlerle aynı kurala uymuyor.', '{want} arkasında {to} + fiil gelir.'] },
      { id: 'n5', tur: 'sec', durum: 'Kerem’in burnu kıpkırmızı, omzunda kayaklar.', cumle: 'I’ve just come back from ___!',
        secenek: ['the Alps', ['Alps', 'Sıradağ adı çoğul, {the} ister: {the Alps}.'], ['the Alp', 'Bir tepe değil, bütün sıradağ: {the Alps}.']],
        tr: 'Alpler’den yeni döndüm!', neden: 'Sıradağlar çoğul bir ad gibi {the} alır.', ipucu: ['Tek dağ mı, sıradağ mı?', 'Çoğul coğrafya adlarının önünü düşün.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'Italy', fiil: 'to / ? / Italy', durum: 'Ablan valizini kapatmaya çalışıyor. Üstünde pizza resimli bir tişört var.', cumle: 'She’s flying ___ tomorrow.', cevap: ['to Italy'],
        tani: { 'to the italy': 'Tekil ülke adı yalın: {to Italy}.', 'in italy': 'Oraya doğru gidiyor: {to Italy}.', italy: 'Yön için {to} gerekir: {to Italy}.', 'at italy': 'Oraya doğru gidiyor: {to Italy}.' },
        tr: 'Yarın İtalya’ya uçuyor.', neden: 'Sıradan ülke adları {the} almaz.', ipucu: ['“İtalya’ya”daki {-ya} için hangi edat?', 'Bu adda çoğul ya da {Kingdom} var mı?'] },
      { id: 'n7', tur: 'sec', durum: 'Hastanede sıra bekliyorsun. Danışmadaki görevli başını kaldırdı.', cumle: 'You need to see ___, on the second floor.',
        secenek: ['Doctor Kaya', ['the Doctor Kaya', 'Unvan + ad yalın gelir: {Doctor Kaya}.'], ['Kaya Doctor', 'İngilizcede unvan adın önüne geçer: {Doctor Kaya}.']],
        tr: 'İkinci katta Doktor Kaya’ya görünmeniz gerekiyor.', neden: 'Ad varsa {the} düşer: {Doctor Kaya}, ama {the doctor}.', ipucu: ['Kişinin adı söylendi mi?', '{Uncle Ali} derken önüne bir şey koyuyor musun?'] },
      { id: 'n8', tur: 'diz', durum: 'Mina uçakta pencere kenarında, aşağıda kum denizi.', tr: 'Şu an Sahra’nın üzerinden uçuyoruz!', parca: ['We’re', 'flying over', 'the Sahara', 'right now!'], sahte: ['Sahara', 'fly over'],
        neden: 'Çöl adları {the} ister: {the Sahara}.', ipucu: ['Çöller sularla aynı takımda.', 'Şu an oluyor: {We’re} + {-ing}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'Bosphorus', fiil: '? / Bosphorus', durum: 'Vapurdasınız. Nora martılara simit atıyor, bir yandan da soruyor.', diyalog: [['Nora', 'What’s this river called?'], ['Sen', 'It isn’t a river! It’s ___. Europe’s on your left and Asia’s on your right.']], cevap: ['the Bosphorus'],
        tani: { bosphorus: 'Boğazlar da sular ailesinden, {the} ister: {the Bosphorus}.', 'a bosphorus': 'Tek bir Boğaz var: {the Bosphorus}.' },
        tr: 'Irmak değil ki! Burası Boğaz. Solunda Avrupa, sağında Asya.', neden: 'Boğaz, ırmak, kanal ve denizler {the} alır. Kıtalar yalın: {Europe, Asia}.', ipucu: ['{the Black Sea} gibi bir su adı bu.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş tatil planını konuşuyor.', diyalog: [['Ali', 'We’re going to southern Italy.'], ['Mina', 'We’re going to the south of Italy.']],
        secenek: ['İkisi de İtalya’nın güneyine gidiyor, yalnızca söyleyiş farklı.', ['Ali İtalya’ya gidiyor, Mina İtalya’nın güneyindeki başka bir ülkeye.', '{the south of Italy} İtalya’nın içi. Dışı olsaydı {south of Italy} derdi.'], ['Mina gidiyor, Ali oradan dönüyor.', 'İkisi de {going to} diyor: ikisi de gidiyor.']],
        tr: 'Ali: Güney İtalya’ya gidiyoruz. Mina: İtalya’nın güneyine gidiyoruz.', neden: 'Sıfat {southern} yalın adla, isim {the south of} ile kurulur. Anlam aynı.', ipucu: ['{southern} sıfat, {the south} isim. Yer değişiyor mu?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'north', fiil: 'in / north / Italy', durum: 'Kerem’in yeni işi için evraklar masada. Haritada Milano işaretli.', diyalog: [['Sam', 'Where exactly is your new job?'], ['Kerem', '___, near the Alps.']], cevap: ['in the north of Italy', 'in northern Italy'],
        tani: { 'in north of italy': 'Belli bir bölge, {the} ister: {in the north of Italy}.', 'in the northern italy': 'Sıfatla kurunca {the} düşer: {in northern Italy}.', 'in the north italy': 'Araya {of} girer: {in the north of Italy}.', 'the north of italy': 'Yer için {in} gerekir: {in the north of Italy}.', 'in north italy': 'Duyulur ama yerleşik söyleyiş {in the north of Italy} ya da {in northern Italy}.' },
        tr: 'İtalya’nın kuzeyinde, Alpler’e yakın.', neden: '{the north of} + ülke ya da {northern} + ülke.', ipucu: ['İki yol var. İsimle kurarsan {the} ve {of} gerekir.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora üç haftalık izin almış, dünya haritasını önüne sermiş. Ona bir rota çiz: hangi ülkeler, hangi sular, hangi dağlar?', diyalog: [['Nora', 'I’ve got three weeks. Where should I go?'], ['Sen', '...']],
        olcut: ['En az üç yer {the} olmadan: ülke, şehir, göl.', 'En az üç yer {the} ile: deniz, ırmak, sıradağ, {the UK}.', 'Bir yön: {in the south of ...}.'], ornek: 'Start in the Netherlands and rent a bike. Then take a train through Germany to the Alps. The mountains are beautiful in spring. After that, fly to Türkiye. Have breakfast by Lake Van and dinner in the south of the country, near the sea. If you still have money, take a boat across the Black Sea. If you don’t, sleep on my sofa!' },
      { id: 'o5', tur: 'sec', durum: 'Coğrafya sınavı bitti, koridorda cevaplar karşılaştırılıyor.', diyalog: [['Deniz', 'What did you write for the longest river in Africa?'], ['Kuzenin', '___, of course!']],
        secenek: ['The Nile', ['Nile', 'Irmak adları {the} ister: {The Nile}.'], ['Lake Nile', 'O bir göl değil, ırmak: {The Nile}.']],
        tr: 'Nil tabii ki!', neden: 'Irmaklar denizler gibi {the} ile gelir.', ipucu: ['Irmak, deniz ve kanal aynı kurala uyar.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'US', fiil: 'to / ? / US', durum: 'Zeytinyağı fabrikasını geziyorsunuz. Kolilerin üstünde kırmızı, beyaz, mavi bir bayrak var.', diyalog: [['Sen', 'Where are all these boxes going?'], ['Müdür', '___. They love our olive oil in New York.']], cevap: ['to the US', 'to the USA', 'to the United States'],
        tani: { 'to us': '{the} olmadan {us} “bize” demek! {to the US}.', 'to usa': 'İçinde {States} var, {the} ister: {to the USA}.', 'to united states': 'Çoğul ad, {the} ister: {to the United States}.', 'the us': 'Yön için {to} gerekir: {to the US}.', 'to the america': '{America} yalın gelir: {to America}. Burada {US} isteniyor.' },
        tr: 'Amerika’ya. New York’ta zeytinyağımıza bayılıyorlar.', neden: '{States} geçen ad {the} alır: {the US, the USA}. {America} ise yalın.', ipucu: ['{US} = {United States}. Çoğul bir ad.'] },
      { id: 'o7', tur: 'diz', durum: 'Ece’nin dedesi eski günlerini anlatıyor.', tr: 'Dedem Atlantik’i küçük bir tekneyle geçmiş.', parca: ['My grandfather', 'crossed', 'the Atlantic', 'in a small boat.'], sahte: ['Atlantic', 'passed from'],
        neden: 'Okyanus adında {Ocean} söylenmese de {the} kalır: {the Atlantic}.', ipucu: ['{the Atlantic Ocean} kısalınca hangi kelime düşer?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dünyayı bir halı üstünde dolaşıyorsun ama halı yön duygusu olmayan bir halı. Nerelerin üstünden geçtiniz, nereye düştünüz?',
        olcut: ['En az dört yer {the} ile: su, çöl, sıradağ, çoğul ülke.', 'En az dört yer {the} olmadan.', 'Bir yön: {the east of, northern ...}.'], ornek: 'We left Ankara at midnight. I said, “Take me to Italy,” but the carpet turned left. First we flew over the Black Sea, and I lost a shoe. Then we saw the Alps, and it was so cold that the carpet sneezed. It wanted a drink, so we stopped at a lake in the north of Germany. After that we crossed the Atlantic by accident. We landed in the Sahara at lunchtime. A camel looked at us and laughed. Now we’re in Japan, and the carpet still says, “Italy’s just behind that hill.”' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Türkiye’yi hiç bilmeyen bir arkadaşına ülkeni haritadan anlat: hangi denizler, hangi komşular, göller, dağlar, senin şehrin nerede?', kariyer: 'Yabancı bir şirkete, neden Türkiye’de ofis açmaları gerektiğini haritadan anlat: komşular, denizler, yollar, şehirler.',
        olcut: ['Denizler ve boğazlar {the} ile.', 'Ülke, şehir ve göl adları yalın.', '{in the west of} ya da {western} doğru kuruldu.'], ornek: 'Türkiye is between Europe and Asia. It has the Black Sea in the north and the Mediterranean in the south. I live in Izmir, in the west of the country. Lake Van is in the east, and Mount Ararat isn’t far from it. The Bosphorus goes through the middle of Istanbul. You can have breakfast in Europe and lunch in Asia, and you’ll only need one bus ticket.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Karadeniz ile Van Gölü kavga ediyor: “Ben {the} alıyorum, sen almıyorsun!” İkisini konuştur. Kim haklı çıkar, araya kim girer?',
        olcut: ['{the Black Sea} ve {Lake Van} doğru yazıldı.', 'Tartışmaya bir ülke ya da dağ da katıldı.', 'Sonunda biri özür diledi ya da güldü.'], ornek: '“I’m the Black Sea,” said the Black Sea. “I’ve got a THE. You’re only Lake Van.” “I don’t need one,” said Lake Van. “Everybody knows me. I’ve got cats.” The Alps laughed from far away. “We’ve got a THE, too, and nobody swims in us.” Then Mount Ararat spoke, and everyone stopped. “I’ve got no THE, and I’m taller than all of you.” The Black Sea was quiet for a minute. “Can I borrow a cat?” it asked.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uçuş ekranlarında, tişörtlerde, etiketlerde ({Made in Germany, the Netherlands, Made in the UK}) yer adları var. Üç örnek bul ya da hatırla. {the} hangisinde var, neden?',
        olcut: ['Gerçek örnekler yakaladım.', '{the} alan ve almayan birer yer var.', 'Kendi etiketimi yazdım.'], ornek: 'On my shoes it says: Made in Italy. That’s a normal country name, so there’s no “the”. On some cheese I read: Product of the Netherlands. The name ends in “s”, like a plural. My phone says: Designed in the US. My label: Made in Bursa with love, tea and very little sleep.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Have you ever been to ___? They have more than seven thousand islands!', secenek: ['the Philippines', ['Philippines', 'Çoğul ad, {the} ister: {the Philippines}.'], ['the Philippine', 'Adın sonunda {-s} var: {the Philippines}.']], tr: 'Filipinler’e hiç gittin mi? Yedi binden fazla adaları var!', neden: 'Ada grupları ve çoğul ülke adları {the} ile gelir.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'Everest', fiil: 'climb / Mount Everest', cumle: 'She’s 60, and she’s just ___! I can’t climb my stairs.', cevap: ['climbed Mount Everest', 'climbed Everest'], tani: { 'climbed the mount everest': 'Tek dağ adı yalın: {climbed Mount Everest}.', 'climb mount everest': '{she’s just} = {she has just}. Üçüncü biçim: {climbed}.', 'climbed to mount everest': '{climb} doğrudan nesne alır: {climbed Mount Everest}.' }, tr: 'Altmış yaşında, Everest’e daha yeni tırmandı! Ben merdivenlerimi çıkamıyorum.', neden: 'Tek dağ yalın, sıradağ {the} ile: {Mount Everest, the Himalayas}.' },
      { id: 'h3', tur: 'sec', cumle: 'We drove along ___ from Germany to Austria.', secenek: ['the Danube', ['Danube', 'Irmak adları {the} ister: {the Danube}.'], ['Lake Danube', 'Tuna bir göl değil, ırmak: {the Danube}.']], tr: 'Almanya’dan Avusturya’ya Tuna boyunca arabayla gittik.', neden: 'Irmaklar {the} ile, ülkeler yalın.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'Africa', fiil: 'in / Africa', cumle: 'There are elephants ___ and in Asia.', cevap: ['in Africa'], tani: { 'in the africa': 'Kıta adları yalın: {in Africa}.', 'at africa': 'Kıtalarda {in}: {in Africa}.', africa: 'Yer için {in} gerekir: {in Africa}.', 'on africa': 'Kıtalarda {in}: {in Africa}.' }, tr: 'Afrika’da ve Asya’da filler var.', neden: 'Kıta adları {the} almaz.' },
      { id: 'h5', tur: 'sec', cumle: 'My aunt’s a pilot. She flies between London and ___.', secenek: ['the Middle East', ['Middle East', 'Adlaşmış bölge {the} ister: {the Middle East}.'], ['a Middle East', 'Tek bir bölge: {the Middle East}.']], tr: 'Teyzem pilot. Londra ile Orta Doğu arasında uçuyor.', neden: '{the Middle East, the Far East}: bölge adları {the} ile.' },
      { id: 'h6', tur: 'diz', tr: 'Çek Cumhuriyeti’nin denizi yok.', parca: ['The Czech Republic', 'doesn’t', 'have', 'a coast.'], sahte: ['Czech Republic', 'isn’t'], neden: 'İçinde {Republic} geçen ad {the} ile gelir.' }
    ],

    uret: [
      function () {
        var o = al(THE);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: ['the ' + o[1], [o[1], o[4] + ' {the} ister: {the ' + o[1] + '}.'], [an(o[1]), 'Dünyada bir tane var, {a} olmaz: {the ' + o[1] + '}.']], tr: o[3], neden: o[4] + ' {the} ile gelir.' };
      },
      function () {
        var o = al(YOK);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: [o[1], ['the ' + o[1], o[4] + ' yalın gelir: {' + o[1] + '}.'], [an(o[1]), 'Özel ad {a} almaz: {' + o[1] + '}.']], tr: o[3], neden: o[4] + ' yalın gelir, {the} almaz.' };
      },
      function () {
        var o = R.sec(YON), c = 'the ' + o[1] + ' of', t = {};
        t[(o[1] + ' of').replace('-', ' ')] = 'Belli bir bölge, {the} ister: {' + c + '}.';
        t[('the ' + o[1]).replace('-', ' ')] = 'Ülke adından önce {of} gerekir: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: '? / ' + o[1] + ' / ?', tani: t, cumle: o[0] + '___ ' + o[2] + '.', cevap: [c], tr: o[3], neden: 'İsimle kurunca {the ... of}. Sıfatla kurunca {the} yok: {' + o[1] + 'ern ' + o[2] + '}.' };
      }
    ]
  });
})();
