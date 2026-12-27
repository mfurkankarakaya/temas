/* Ünite 83: a friend of mine, my own ..., on my own / by myself */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, isim, mine/his ..., sapma (nesne/iyelik), devam, TR] */
  var MINE = {
    gunluk: [['I met ', 'an old friend', 'mine', 'me', ' on the ferry', 'Vapurda eski bir arkadaşıma rastladım.'], ['That’s ', 'a cousin', 'hers', 'her', '', 'O, onun kuzenlerinden biri.'], ['We’re going on holiday with ', 'some friends', 'ours', 'us', '', 'Birkaç arkadaşımızla tatile gidiyoruz.'], ['Is she ', 'a neighbour', 'yours', 'you', '?', 'O senin bir komşun mu?'], ['He told me ', 'a secret', 'theirs', 'them', '', 'Bana onların bir sırrını anlattı.']],
    kariyer: [['I got the job through ', 'a friend', 'mine', 'me', '', 'İşi bir arkadaşım sayesinde buldum.'], ['It was ', 'an idea', 'his', 'him', '', 'Onun bir fikriydi.'], ['She’s ', 'an old customer', 'ours', 'us', '', 'Eski bir müşterimizdir.'], ['Are they ', 'colleagues', 'yours', 'you', '?', 'Onlar senin iş arkadaşların mı?'], ['I’ve borrowed ', 'some tools', 'theirs', 'them', '', 'Onlardan birkaç alet ödünç aldım.']]
  };
  /* [cümle başı, iyelik, isim, devam, TR] own */
  var OWN = [['I’d love to have ', 'my', 'room', '', 'Kendi odam olsun çok isterim.'], ['She grows ', 'her', 'tomatoes', '', 'Kendi domatesini yetiştirir.'], ['They’ve opened ', 'their', 'bakery', '', 'Kendi fırınlarını açtılar.'], ['He cuts ', 'his', 'hair', '. You can tell', 'Saçını kendi keser. Belli oluyor.'], ['Bring ', 'your', 'towel', ', please', 'Kendi havlunuzu getirin lütfen.']];
  /* [cümle başı, iyelik, dönüşlü, devam, TR] on my own = by myself */
  var TEK = [['I like travelling on ', 'my', 'myself', '.', 'Tek başıma seyahat etmeyi severim.'], ['She lives on ', 'her', 'herself', ' with two parrots.', 'İki papağanıyla tek başına yaşar.'], ['Did he move the piano on ', 'his', 'himself', '?', 'Piyanoyu tek başına mı taşıdı?'], ['The children made dinner on ', 'their', 'themselves', '.', 'Çocuklar yemeği kendi başlarına yaptı.'], ['We can’t finish this on ', 'our', 'ourselves', '.', 'Bunu tek başımıza bitiremeyiz.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 83,
    slogan: 'Bir arkadaşım var, kendi teknesi var',
    kesif: {
      tur: 'tablo',
      giris: 'Üç küçük kalıp, üç ayrı “benim”. Kişiyi ve kalıbı değiştir, sondaki kelimenin nasıl dönüştüğüne bak.',
      gruplar: [['Kim?', ['ben', 'o (kadın)', 'biz', 'onlar']], ['Kalıp', ['bir arkadaş', 'kendi evi', 'tek başına']]],
      kur: function (s) {
        var k = [['I', 'mine', 'my own', 'my own', 'Arkadaşlarımdan biri.', 'Kendi evim var.', 'Tek başıma yaşıyorum.'], ['She', 'hers', 'her own', 'her own', 'Onun arkadaşlarından biri.', 'Kendi evi var.', 'Tek başına yaşıyor.'], ['We', 'ours', 'our own', 'our own', 'Arkadaşlarımızdan biri.', 'Kendi evimiz var.', 'Tek başımıza yaşıyoruz.'], ['They', 'theirs', 'their own', 'their own', 'Onların arkadaşlarından biri.', 'Kendi evleri var.', 'Tek başlarına yaşıyorlar.']][s[0]];
        var c = k[0] === 'She';
        return [
          { parca: ['Sam’s a friend ', ['of ' + k[1], 'p-ing'], '.'], tr: k[4] },
          { parca: [k[0] + (c ? ' has ' : ' have '), [k[2], 'p-s'], ' house.'], tr: k[5] },
          { parca: [k[0] + (c ? ' lives ' : ' live '), ['on ' + k[3], 'p-be'], '.'], tr: k[6] }
        ][s[1]];
      },
      sonuc: '**Biri**: {a friend of mine}. **Başkasının değil, kendimin**: {my own house}. **Tek başıma**: {on my own}. Aynı kelimeler, üç ayrı iş.'
    },
    ogren: {
      sezdir: 'Kapıda biri var. {Who’s that?} Cevap verirsin: {My friend.} Karşındaki: “Bir tane mi var?” diye takılabilir. {A friend of mine} dersen “bir arkadaşım, ötekiler de sağ olsun” demiş olursun. Türkçedeki o rahat “bir arkadaşım” işte bu.',
      mantik: [
        '“Bir arkadaşım, bir fikri”: {a friend of mine, an idea of his}. {of} arkasına {me, him} değil, tek başına duran iyelik gelir: {mine, yours, his, hers, ours, theirs}. Adla da olur: {a friend of Ece’s}.',
        '{own} hep bir iyelikle yaşar: {my own room, your own key}. {an own room} kurulmaz. {on my own} ve {by myself} aynı şey: yalnız ya da yardımsız. {on} istersen {own}, {by} istersen {-self}: çiftleri karıştırma.'
      ],
      kurulum: [
        ['Bir arkadaşım', 'a friend of mine', 'a / some + isim + of + mine'],
        ['Adla', 'a cousin of Ali’s', 'of + ad + ’s'],
        ['Kendi ...', 'I’ve got my own key.', 'my / your / his ... + own + isim'],
        ['Tek başıma', 'I did it on my own.', 'on + my + own'],
        ['Aynı anlam', 'I did it by myself.', 'by + myself']
      ],
      kullanim: [
        { ad: 'Birinden söz açarken', ac: 'Adını söylemeden, “bir tanıdık”.', gunluk: [['A friend of mine makes cheese.', 'Bir arkadaşım peynir yapıyor.']], kariyer: [['She’s an old colleague of mine.', 'Eski bir iş arkadaşımdır.']] },
        { ad: 'Fikir, alışkanlık', ac: 'Yalnız kişiler için değil.', gunluk: [['That hat of yours is wonderful!', 'O şapkan harika!'], ['It’s a bad habit of mine.', 'Benim kötü bir alışkanlığım.']], kariyer: [['It was a suggestion of Nora’s.', 'Nora’nın bir önerisiydi.']] },
        { ad: 'Kendi eşyam', ac: 'Ortak değil, ödünç değil.', gunluk: [['I’ve brought my own pillow.', 'Kendi yastığımı getirdim.'], ['Do you make your own bread?', 'Ekmeğini kendin mi yaparsın?']], kariyer: [['She wants to start her own company.', 'Kendi şirketini kurmak istiyor.']] },
        { ad: 'Yalnız', ac: 'Yanında kimse yok. {on your own} da {by yourself} de aynı şeyi söyler.', gunluk: [['Are you here on your own?', 'Tek başına mı geldin?'], ['I had dinner by myself.', 'Akşam yemeğini tek başıma yedim.']], kariyer: [['He was working by himself all night.', 'Bütün gece tek başına çalışıyordu.']] },
        { ad: 'Yardımsız', ac: 'Yanında biri olabilir ama yardım etmedi: “tek başına başardı”.', gunluk: [['The baby can stand on her own now!', 'Bebek artık kendi başına durabiliyor!']], kariyer: [['Can you finish it by yourself?', 'Bunu tek başına bitirebilir misin?']] }
      ],
      yazim: [
        ['of mine', 'Hızlı konuşmada of zayıflar: “ı frend ı main”.'],
        ['own', '“oun” diye okunur; w duyulmaz gibi.']
      ],
      tuzaklar: [
        { yanlis: 'a friend of me', dogru: 'a friend of mine', neden: '{of} edatından sonra {me} beklersin. Bu kalıpta tek başına duran iyelik gelir: {mine}.' },
        { yanlis: 'one my friend', dogru: 'a friend of mine', neden: '“Bir arkadaşım” kelime kelime böyle çıkar. İngilizcede {one} ve {my} yan yana durmaz.' },
        { yanlis: 'I want an own room.', dogru: 'I want my own room.', neden: '“Kendi odam”daki “-m” kaybolmuş. {own} hep bir iyelikle gelir: {my own}.' },
        { yanlis: 'I live on myself.', dogru: 'I live on my own.', neden: 'İki kalıp karışmış: {on my own} ya da {by myself}.' },
        { yanlis: 'She did it by her own.', dogru: 'She did it on her own.', neden: 'Türkçede tek bir “kendi başına” var. İngilizcede {by} {-self} ister, {on} {own} ister.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'A friend of mine has a boat.', durum: 'Plajda Sam ufku gösteriyor. Ne dedi?', secenekTr: true,
        secenek: ['Bir arkadaşımın teknesi var.', ['Benim bir teknem var.', 'Teknenin sahibi {a friend of mine}: bir arkadaşı.'], ['Tek bir arkadaşım var.', '{a friend of mine} “arkadaşlarımdan biri” demek, tek değil.']],
        tr: 'Bir arkadaşımın teknesi var.', neden: '{a friend of mine} Türkçedeki “bir arkadaşım”.', ipucu: ['Tekne kimin? Cümlenin başına bak.', '{of mine}: “benimkilerden”.'] },
      { id: 'n2', tur: 'sec', durum: 'Durakta uzun boylu biri sana el salladı. Yanındaki merak etti.', cumle: 'That’s Deniz. She’s an old friend ___.',
        secenek: ['of mine', ['of me', 'Bu kalıpta tek başına duran iyelik gelir: {of mine}.'], ['of my', '{my} arkasında isim ister. Tek başına {mine}.']],
        tr: 'O, Deniz. Eski bir arkadaşım.', neden: '“Eski bir arkadaşım” derken birçoğundan biri. {a my friend} olmaz, sahibi sona kayar: {of mine}.', ipucu: ['{This is mine} derken kullandığın kelime.', '{my} tek başına durabilir mi?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'own', fiil: 'my / ?', durum: 'Üç kardeş bir odada, gece lambası savaşı sürüyor. Yorganın altından fısıldıyorsun.', cumle: 'One day I’ll have ___ room!', cevap: ['my own'],
        tani: { own: '{own} hep bir iyelikle gelir: {my own}.', 'an own': '{an own} kurulmaz: {my own}.', my: '“Kendi” vurgusu eksik: {my own}.', 'mine own': 'Arkasında isim var: {my own}.', 'my owns': '{own} hiç ek almaz: {my own}.' },
        tr: 'Bir gün kendi odam olacak!', neden: 'Kardeşlerle paylaşılmayan bir oda istiyor. {own} bu vurguyu taşır ve önünde hep bir sahip ister.', ipucu: ['“Kendi odam”: iyelik eki nereye gitti?', '{my} + ? + {room}'] },
      { id: 'n4', tur: 'diz', durum: 'Fırına yaşlı bir teyze geliyor, bastonu yok, poşetleri ağır.', tr: 'Tek başına yaşıyor ama kapısı hep açık.', parca: ['She lives', 'on her own,', 'but', 'her door’s', 'always open.'], sahte: ['by her own,', 'on herself,'],
        neden: '“Tek başına” demenin iki yolu var ve eşleri karışmaz: {on her own} ya da {by herself}.', ipucu: ['{on} kelimesinin eşi hangisi?', 'Yalnız: {on + her + ?}'] },
      { id: 'n5', tur: 'sec', durum: 'Havlular ıslak, otel küçük, resepsiyondaki görevli mahcup.', cumle: 'Next time, please bring ___.',
        secenek: ['your own towel', ['an own towel', '{own} bir iyelik ister: {your own towel}.'], ['your towel own', '{own} isimden önce durur: {your own towel}.']],
        tr: 'Bir dahaki sefere lütfen kendi havlunuzu getirin.', neden: '“Kendi havlunuz” derken sahibi vurguluyorsun. {own} tek başına durmaz, önünde {your} ister.', ipucu: ['Kimin havlusu? İyelik gerekli.', '{own} isimden önce mi, sonra mı?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'myself', fiil: 'by / ?', durum: 'Kanepe üçüncü katta. Ali aşağıda şaşkın, sen ter içindesin.', cumle: 'I carried it up here ___! I need water.', cevap: ['by myself', 'all by myself'],
        tani: { 'by my own': '{by} ile {-self}: {by myself}. {own} olsaydı {on my own}.', 'by me': 'Yardımsız demek için {by myself}.', myself: 'Olur. Burada {by} de isteniyor: {by myself}.', 'on my own': 'Doğru anlam! Burada {by} ile kuruyoruz: {by myself}.', 'on myself': '{by myself} ya da {on my own}: çiftler karışmış.' },
        tr: 'Buraya kadar tek başıma taşıdım! Su lazım.', neden: 'Ali oradaydı ama yardım etmedi. {by myself} yalnızca “yalnız” değil, “yardımsız” da demektir.', ipucu: ['{by} kelimesinin eşi {own} mı, {-self} mi?', '“Ben” için {-self} biçimi.'] },
      { id: 'n7', tur: 'sec', durum: 'Kuzenin yeni işini kutluyorsunuz. Duvarda kendi adı yazıyor.', cumle: 'She’s finally opened ___ restaurant!',
        secenek: ['her own', ['an own', '{own} bir iyelik ister: {her own}.'], ['hers', 'Arkasında isim var: {her own restaurant}.']],
        tr: 'Sonunda kendi lokantasını açtı!', neden: 'Başkasının değil, kendisinin: {her own}.', ipucu: ['Lokanta kimin? İki kelimeyle söyle.', '{own} yalnız gezmez.'] },
      { id: 'n8', tur: 'diz', durum: 'Garajda kırmızı bir motor. Kerem anahtarı sallıyor ama gözleri yerde.', tr: 'Bir arkadaşımdan ödünç aldım.', parca: ['I borrowed it', 'from', 'a friend', 'of mine.'], sahte: ['of me.', 'my one'],
        neden: '“Bir arkadaşım”: {a friend of mine}.', ipucu: ['{one my friend} kurulmuyor. Öbür yolu dene.', '{of} arkasında tek başına duran iyelik.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'own', fiil: 'on / ? / ?', durum: 'Sinema çıkışı. Nora elinde kocaman bir mısır kovasıyla tek başına yürüyor.', diyalog: [['Ali', 'Hi! Who are you with?'], ['Nora', 'Nobody. I came ___. Best film night ever!']], cevap: ['on my own', 'by myself'],
        tani: { 'on myself': '{on} ile {own}: {on my own}.', 'by my own': '{by} ile {-self}: {by myself}. {on} ile {on my own}.', alone: 'Anlam tamam. Burada {on ...} kalıbı isteniyor: {on my own}.', 'on own': '{own} bir iyelik ister: {on my own}.' },
        tr: 'Kimseyle. Tek başıma geldim. Gelmiş geçmiş en iyi film gecesi!', neden: 'Yanında kimse yok. {on my own} ile {by myself} burada aynı şeyi söyler: “tek başıma”.', ipucu: ['{on} + iyelik + {own}. Kimden söz ediyor? Kendinden.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki ev arkadaşı duvarı kimin boyadığını konuşuyor.', diyalog: [['Ece', 'I painted my room.'], ['Sam', 'I painted my own room.']],
        secenek: ['Sam özellikle vurguluyor: başkasınınkini değil, kendininkini.', ['Ece özellikle vurguluyor: başkasınınkini değil, kendininkini.', '{own} vurguyu taşır. Onu söyleyen Sam.'], ['Sam odayı tek başına boyadığını söylüyor.', 'O {on my own} olurdu, cümlenin sonunda.']],
        tr: 'Ece: Odamı boyadım. Sam: Kendi odamı boyadım.', neden: '{my own room} “başkasının değil, benim” der. {on my own} ise “tek başıma”.', ipucu: ['{own} ismin önünde mi, cümlenin sonunda mı?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'friend', fiil: 'a / friend / of / ?', durum: 'Düğünde kürsüde komik bir konuşma var. Gelini tanıyan biri belli ki.', diyalog: [['Sen', 'Who’s that man? He’s hilarious!'], ['Mina', 'I think he’s ___. She told me about him.']], cevap: ['a friend of hers', 'an old friend of hers'],
        tani: { 'a friend of her': 'Tek başına duran iyelik gelir: {a friend of hers}.', 'a friend of she': 'Tek başına duran iyelik gelir: {a friend of hers}.', 'a her friend': '{a} ve {her} yan yana durmaz: {a friend of hers}.', 'her friend': 'Olur, ama tek arkadaşı gibi duyulur. “Bir arkadaşı”: {a friend of hers}.', 'friend of hers': 'Başa {a} gelir: {a friend of hers}.' },
        tr: 'Sanırım gelinin bir arkadaşı. Bana ondan söz etmişti.', neden: '{of hers}: gelinin arkadaşlarından biri.', ipucu: ['{mine} nasılsa kadın için de öyle: {her} + ?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora yalnız yaşamaya başlamak istiyor ama biraz korkuyor. Ona iyi ve kötü yanlarını, bir arkadaşının başına geleni anlat.', diyalog: [['Nora', 'Should I live on my own? I’ve never done it.'], ['Sen', '...']],
        olcut: ['Bir {a friend of mine} öyküsü.', '{your own} + isim.', '{on your own} ya da {by yourself}.'], ornek: 'Do it! You’ll have your own kitchen and your own rules. You can eat soup in the bath. But you’ll also have to kill spiders by yourself. A friend of mine moved into her own flat last year. The first night she heard a strange noise and slept in her car. It was the fridge! Now she loves living on her own. She only calls me about twice a day.' },
      { id: 'o5', tur: 'sec', durum: 'Kapıda beliren çocuk yemek istiyor, sen onu hiç görmedin.', diyalog: [['Sen', 'Who’s this? Is he hungry?'], ['Annen', 'Always! He’s a schoolfriend of ___.']],
        secenek: ['your brother’s', ['him', 'Tek başına {his} olurdu. Kişiyle: {your brother’s}.'], ['yours brother', 'Arkasında isim varsa {your}: {your brother’s}.']],
        tr: 'Her zaman! Kardeşinin bir okul arkadaşı.', neden: 'Kişi adı ya da sıfatıyla da kurulur: {a friend of} + {your brother’s}.', ipucu: ['{of mine} gibi ama bu kez kişi: sahiplik işareti ister.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'own', fiil: 'their / ? / key', durum: 'Komşuların çocukları okuldan hep erken gelir, kapıda hiç beklemezler.', diyalog: [['Sam', 'How do the kids get in? Nobody’s home.'], ['Sen', 'They’ve got ___. The blue one’s for the front door.']], cevap: ['their own keys', 'their own key'],
        tani: { 'own keys': '{own} bir iyelik ister: {their own keys}.', 'theirs own keys': 'Arkasında isim var: {their own keys}.', 'their keys own': '{own} isimden önce: {their own keys}.', 'their keys': '“Kendi” vurgusu eksik: {their own keys}.' },
        tr: 'Kendi anahtarları var. Mavisi dış kapının.', neden: '{their own}: ödünç değil, kendilerinin.', ipucu: ['“Kendi anahtarları”: iyelik + ? + isim.'] },
      { id: 'o7', tur: 'diz', durum: 'Emekli öğretmen bahçeden bir sepetle döndü, domatesler hâlâ sıcak.', tr: 'Bütün sebzelerini kendisi yetiştirir.', parca: ['He grows', 'all', 'his own', 'vegetables.'], sahte: ['an own', 'his'],
        neden: '{his own vegetables}: marketten değil, kendi bahçesinden.', ipucu: ['{own} iyelikten hemen sonra gelir.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Issız bir adaya tek başına düştün. Yanında kendi eşyalarından yalnızca üçü var. İlk haftanı anlat. Sonra bir gemi geliyor: kaptan kim çıktı?',
        olcut: ['{on my own} ve {by myself} geçiyor.', 'En az iki {my own} + isim.', 'Bir {a friend / cousin of mine / hers}.'], ornek: 'I’ve been on this island on my own for a week. I’ve got my own pillow, my own spoon and a map of Ankara. On the first day I built a house by myself, and it fell on me. On the second day I built a smaller one. I eat fish and talk to a crab. He’s a good friend of mine now. This morning I saw a ship! The captain looked at me and laughed. She was a cousin of my dentist’s. “You haven’t paid your bill,” she said.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Paylaşılan bir evin kurallarını yaz: ne ortak, ne herkesin kendisinin? Bir ev arkadaşının başına gelen bir olayı da ekle.', kariyer: 'Kendi işini kurma hayalini anlat: neyi tek başına yaparsın, neyi yapamazsın, sana kim yardım eder?',
        olcut: ['{your / my own} + isim en az iki kez.', '{on your own / by yourself} doğru eşleşti.', 'Bir {... of mine / ours}.'], ornek: 'I want to open my own little bookshop. I can choose the books on my own, but I can’t do the money by myself. Numbers make me sleepy. A friend of mine is good with money, so she’ll help. We’ll have our own coffee, too. An uncle of hers grows it! In the beginning I’ll clean the floor, sell the books and answer the phone by myself. After a year I’d like to have a holiday.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Gölgen bir sabah seni terk ediyor: “Kendi hayatımı yaşamak istiyorum.” Nereye gider, ne iş yapar, geri döner mi?',
        olcut: ['{its own / my own} + isim.', '{on its own} ya da {by itself}.', 'Bir {a friend of mine / its}.'], ornek: 'My shadow left this morning. “I’m tired of your shoes,” it said. “I want my own life.” It walked down the street on its own, and a dog ran after it. At lunchtime a friend of mine saw it in a cafe. It was dancing by itself. In the evening the sun went down, and my shadow got scared. It came home without a word. Now it has its own chair.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Kafelerde {Make your own pizza}, filmlerde {He’s an old friend of mine}, tabelada {at your own risk} geçer. Üç örnek bul ya da hatırla. {own} kimi gösteriyor?',
        olcut: ['Gerçek örnekler yakaladım.', 'Kimin olduğunu söyledim.', 'Kendi tabelamı yazdım.'], ornek: 'On a menu I read: Make your own pizza. You choose everything. By the pool there’s a sign: Swim at your own risk. If something happens, it’s your problem. In a film a man says: She’s an old friend of mine. My sign for my desk: Bring your own chocolate. This one’s mine.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'That terrible jacket ___ is on the news!', secenek: ['of yours', ['of you', 'Tek başına duran iyelik gelir: {of yours}.'], ['of your', 'Arkasında isim yok: {of yours}.']], tr: 'O korkunç ceketin haberlerde!', neden: '{that ... of yours}: “şu senin ...” derken takılır gibi.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'own', fiil: 'on / ? / ?', cumle: 'My grandfather’s 90, and he still climbs the stairs ___.', cevap: ['on his own', 'by himself'], tani: { 'on himself': '{on} ile {own}: {on his own}.', 'by his own': '{by} ile {-self}: {by himself}. {on} ile {on his own}.', 'on own': '{own} bir iyelik ister: {on his own}.' }, tr: 'Dedem 90 yaşında ve merdiveni hâlâ tek başına çıkıyor.', neden: '{on his own} = {by himself}: yardımsız.' },
      { id: 'h3', tur: 'sec', cumle: 'I don’t want to share a taxi. I’d like ___.', secenek: ['my own', ['the my own', '{my} varsa {the} gelmez: {my own}.'], ['an own', '{own} bir iyelik ister: {my own}.']], tr: 'Taksi paylaşmak istemiyorum. Kendi taksimi istiyorum.', neden: 'İsim az önce geçtiyse {my own} tek başına da yeter.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'friend', fiil: 'some / friend / of / ?', cumle: 'We’re not alone tonight. ___ are coming for dinner, so we need more chairs.', cevap: ['Some friends of ours', 'Some friends of mine'], tani: { 'some friends of us': 'Tek başına duran iyelik gelir: {Some friends of ours}.', 'some friend of ours': '{are coming} çoğul: {Some friends of ours}.', 'some our friends': '{some} ve {our} yan yana durmaz: {Some friends of ours}.', 'some friends of our': 'Arkasında isim yok: {of ours}.' }, tr: 'Bu akşam yalnız değiliz. Birkaç arkadaşımız yemeğe geliyor, sandalye lazım.', neden: '{some friends of ours}: arkadaşlarımızdan birkaçı.' },
      { id: 'h5', tur: 'sec', cumle: 'The door opened ___, and everybody screamed.', secenek: ['by itself', ['by its own', '{by} ile {-self}: {by itself}. {on} olsaydı {on its own}.'], ['on itself', '{on} ile {own}: {on its own}. {by} ile {by itself}.']], tr: 'Kapı kendi kendine açıldı ve herkes çığlık attı.', neden: 'Kimse dokunmadan: {by itself}.' },
      { id: 'h6', tur: 'diz', tr: 'O, babamın eski bir arkadaşı.', parca: ['He’s', 'an old friend', 'of', 'my father’s.'], sahte: ['my father his.', 'a my'], neden: '{a friend of} + kişi + {’s}.' }
    ],

    uret: [
      function () {
        var o = al(MINE), c = 'of ' + o[2], y = { mine: 'my', hers: 'her', ours: 'our', yours: 'your', theirs: 'their', his: 'he' }[o[2]], s2 = y === o[3] ? 'she' : y;
        return { tur: 'sec', cumle: bitir(o[0] + o[1] + ' ___' + o[4]), secenek: [c, ['of ' + o[3], 'Tek başına duran iyelik gelir: {' + c + '}.'], ['of ' + s2, 'Arkasında isim yok: {' + c + '}.']], tr: o[5], neden: '{a friend of} + {mine, yours, his, hers, ours, theirs}.' };
      },
      function () {
        var o = R.sec(OWN), c = o[1] + ' own', t = { own: '{own} bir iyelik ister: {' + o[1] + ' own}.', 'an own': '{an own} kurulmaz: {' + o[1] + ' own}.' };
        t[o[1]] = '“Kendi” vurgusu eksik: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: 'own', fiil: o[1] + ' / ?', tani: t, cumle: bitir(o[0] + '___ ' + o[2] + o[3]), cevap: [c], tr: o[4], neden: 'İyelik + {own} + isim.' };
      },
      function () {
        var o = R.sec(TEK), c = o[1] + ' own';
        return { tur: 'sec', cumle: o[0] + '___' + o[3], secenek: [c, [o[2], '{-self} {by} ile gelir: {by ' + o[2] + '}. {on} ile {on ' + c + '}.'], ['the own', '{own} bir iyelik ister: {' + c + '}.']], tr: o[4], neden: '{on ' + c + '} = {by ' + o[2] + '}.' };
      }
    ]
  });
})();
