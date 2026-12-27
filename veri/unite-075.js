/* Ünite 75: the 3 (genelleme: I love dogs / The dogs next door are noisy; most people) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, isim, devam, TR] genel: yalın */
  var GENEL = {
    gunluk: [['', 'cats', ' sleep sixteen hours a day', 'Kediler günde on altı saat uyur.'], ['I’m afraid of ', 'spiders', '', 'Örümceklerden korkarım.'], ['Do you like ', 'spicy food', '?', 'Acı yemek sever misin?'], ['', 'children', ' ask the best questions', 'En iyi soruları çocuklar sorar.'], ['My father hates ', 'shopping', '', 'Babam alışverişten nefret eder.'], ['', 'life', ' is full of surprises', 'Hayat sürprizlerle doludur.']],
    kariyer: [['She’s interested in ', 'old maps', '', 'Eski haritalara ilgisi var.'], ['', 'doctors', ' often work at night', 'Doktorlar sık sık gece çalışır.'], ['He knows a lot about ', 'history', '', 'Tarih hakkında çok şey bilir.'], ['', 'good shoes', ' are important for this job', 'Bu iş için iyi ayakkabı önemlidir.'], ['We don’t sell ', 'bikes', ', only cars', 'Bisiklet satmıyoruz, yalnızca araba.'], ['', 'meetings', ' make me sleepy', 'Toplantılar uykumu getirir.']]
  };
  /* [cümle başı, isim, belirleyen söz + devam, TR] belli: the */
  var BELLI = {
    gunluk: [['', 'cats', ' in our street fight every night', 'Sokağımızdaki kediler her gece kavga eder.'], ['', 'food', ' at the wedding was cold', 'Düğündeki yemekler soğuktu.'], ['Who ate ', 'biscuits', ' I made this morning?', 'Bu sabah yaptığım bisküvileri kim yedi?'], ['', 'children', ' next door have a trumpet', 'Yan komşunun çocuklarının trompeti var.'], ['I love ', 'music', ' in this film', 'Bu filmin müziğine bayılıyorum.']],
    kariyer: [['', 'people', ' I work with are great', 'Birlikte çalıştığım insanlar harika.'], ['', 'coffee', ' in our office tastes like soap', 'Ofisimizdeki kahvenin tadı sabun gibi.'], ['Can you water ', 'plants', ' by the window?', 'Pencerenin önündeki çiçekleri sular mısın?'], ['', 'emails', ' you sent last night are empty', 'Dün gece gönderdiğin e-postalar boş.'], ['He forgot ', 'keys', ' to the office', 'Ofisin anahtarlarını unuttu.']]
  };
  /* [çoğul isim, devam, TR] most + yalın */
  var COGU = [['people', ' like music', 'İnsanların çoğu müzik sever.'], ['cats', ' hate water', 'Kedilerin çoğu sudan nefret eder.'], ['shops', ' are closed on that day', 'Dükkânların çoğu o gün kapalıdır.'], ['birds', ' can fly', 'Kuşların çoğu uçabilir.'], ['children', ' love swimming', 'Çocukların çoğu yüzmeyi sever.'], ['buses', ' are late in winter', 'Otobüslerin çoğu kışın geç kalır.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }
  function buyuk(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  T.unite({
    no: 75,
    slogan: 'Köpekleri severim, yan komşununkiler hariç',
    kesif: {
      tur: 'tablo',
      giris: 'Biri bütün dünyadan söz ediyor, biri yalnızca şuradakilerden. Konuyu ve kapsamı değiştir. {the} ne zaman beliriyor?',
      gruplar: [['Konu', ['köpekler', 'kahve', 'çocuklar', 'hayat']], ['Kapsam', ['hepsi, genel', 'yalnızca bunlar']]],
      kur: function (s) {
        return [
          [{ parca: [['Dogs', 'p-s'], ' are loyal.'], tr: 'Köpekler sadıktır. (Dünyadaki bütün köpekler.)' }, { parca: [['The dogs', 'p-ing'], ' next door bark all night.'], tr: 'Yan komşunun köpekleri bütün gece havlar. (Yalnızca o ikisi.)' }],
          [{ parca: ['I can’t live without ', ['coffee', 'p-s'], '.'], tr: 'Kahvesiz yaşayamam. (Genel olarak.)' }, { parca: [['The coffee', 'p-ing'], ' you made is cold.'], tr: 'Yaptığın kahve soğumuş. (Şu fincandaki.)' }],
          [{ parca: [['Children', 'p-s'], ' learn fast.'], tr: 'Çocuklar çabuk öğrenir. (Bütün çocuklar.)' }, { parca: ['Where are ', ['the children', 'p-ing'], '?'], tr: 'Çocuklar nerede? (Bizimkiler!)' }],
          [{ parca: [['Life', 'p-s'], ' is short.'], tr: 'Hayat kısa. (Herkesinki.)' }, { parca: ['It’s a film about ', ['the life', 'p-ing'], ' of a baker.'], tr: 'Bir fırıncının hayatını anlatan bir film. (Onunki.)' }]
        ][s[0]][s[1]];
      },
      sonuc: '**Hepsinden, genel olarak** söz ediyorsan {the} yok: {dogs, coffee, children, life}. **Yalnızca belli olanlar** ise {the} var: {the dogs next door, the coffee you made}.'
    },
    ogren: {
      sezdir: 'Bir arkadaşın {I hate the children} dedi. Ortalık buz kesti: hangi çocuklar, bizimkiler mi? Oysa “çocuk gürültüsüne dayanamam” diye genel konuşmak istemişti. Türkçede “çocukları sevmem” iki anlama da gelir. İngilizcede {the} parmakla gösterir: **şunları**.',
      mantik: [
        'Bir türün hepsinden, bir şeyin genelinden söz ederken isim yalın gelir. Çoğul ({dogs, people, cars}) da, sayılmayan ({music, money, life, history, football}) da böyle: {I love music. Cars are expensive.} Sıfat bunu değiştirmez: {I love old music.}',
        'Belli bir grubu gösteriyorsan {the}: {the music in this film, the people I work with}. Onu çoğu zaman arkadan gelen söz belirler. {most} da aynı: genel {most people}, belli grup {most of the people at the party}. Sınır her zaman keskin değil: {people who work at night} hâlâ genel.'
      ],
      kurulum: [
        ['Genel, çoğul', 'Cats sleep a lot.', 'yalın çoğul'],
        ['Genel, sayılmayan', 'Music helps me relax.', 'yalın isim'],
        ['Belli', 'The cats in our street are fat.', 'the + isim + belirleyen söz'],
        ['Çoğu, genel', 'Most shops open at nine.', 'most + isim'],
        ['Çoğu, belli', 'Most of the shops here are new.', 'most of the + isim']
      ],
      kullanim: [
        { ad: 'Sevdiğim, sevmediğim', ac: 'Zevkler geneldir, yalın gelir.', gunluk: [['I love olives, but I hate onions.', 'Zeytine bayılırım, soğandan nefret ederim.'], ['Do you play chess?', 'Satranç oynar mısın?']], kariyer: [['I’m not good with numbers.', 'Sayılarla aram iyi değil.']] },
        { ad: 'Büyük sözler', ac: '{life, love, money, nature} yalın.', gunluk: [['Money can’t buy everything.', 'Para her şeyi satın alamaz.']], kariyer: [['Experience is important.', 'Deneyim önemli.']] },
        { ad: 'Şuradakiler', ac: 'Ortamda ya da sözle belirlenen grup.', gunluk: [['Can you pass me the olives?', 'Zeytinleri uzatır mısın?'], ['The people upstairs are moving.', 'Üst kattakiler taşınıyor.']], kariyer: [['The figures in this report are wrong.', 'Bu rapordaki rakamlar hatalı.']] },
        { ad: 'most, most of the', ac: 'Hiç {the most people} olmaz.', gunluk: [['Most people are kind.', 'İnsanların çoğu iyidir.']], kariyer: [['Most of the people in my office cycle.', 'Ofisimdekilerin çoğu bisiklete biner.']] },
        { ad: 'all', ac: 'Genel {all animals}, belli {all the animals}.', gunluk: [['All children need sleep.', 'Bütün çocukların uykuya ihtiyacı var.']], kariyer: [['I’ve read all the letters.', 'Mektupların hepsini okudum.']] }
      ],
      yazim: [
        ['Cümle başı', 'Yalın isim cümleyi açabilir: Cars are expensive.'],
        ['the', 'Vurguyla “şu bildiğin” gibi duyulur: the children, yani bizimkiler.']
      ],
      tuzaklar: [
        { yanlis: 'I love the animals.', dogru: 'I love animals.', neden: '“Hayvanları severim”deki {-ı} eki {the} çağırıyor gibi. Genel sevgi yalın kalır.' },
        { yanlis: 'The life is difficult.', dogru: 'Life is difficult.', neden: 'Herkesin hayatından, genel olarak söz ediyorsun. {the life of ...} derdin, birininki olsaydı.' },
        { yanlis: 'The most people like chocolate.', dogru: 'Most people like chocolate.', neden: '{the most} “en çok” demek. “İnsanların çoğu” yalın {most people}.' },
        { yanlis: 'Most of people here are tourists.', dogru: 'Most of the people here are tourists.', neden: '{of} varsa arkasında {the} de olur. Ya {most people} ya {most of the people}.' },
        { yanlis: 'Coffee you made is cold.', dogru: 'The coffee you made is cold.', neden: '{you made} onu tek bir fincana indirdi. Artık genel kahve değil: {the}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I don’t trust computers.', durum: 'Dedene yeni bir bilgisayar aldınız. Gözlüğünü çıkardı. Ne dedi?', secenekTr: true,
        secenek: ['Bilgisayarlara güvenmem.', ['Bu bilgisayara güvenmiyorum.', 'O zaman {this computer} derdi. Yalın çoğul: bütün bilgisayarlar.'], ['Bilgisayarı bozdum.', '{trust} “güvenmek”. Bozduğunu söylemedi, daha!']],
        tr: 'Bilgisayarlara güvenmem.', neden: 'Yalın çoğul bütün türü anlatır.', ipucu: ['{the} duydun mu, {this} duydun mu?', 'Bir tanesi mi, hepsi mi?'] },
      { id: 'n2', tur: 'sec', durum: 'Yeni tanıştığın biri sana kedisinin fotoğrafını gösterdi.', cumle: 'She’s lovely! I love ___.',
        secenek: ['cats', ['the cats', 'Belli bir kedi grubunu değil, türü seviyorsun: {cats}.'], ['cat', 'Tür için çoğul: {cats}.']],
        tr: 'Çok tatlı! Kedilere bayılırım.', neden: '“Kedileri severim” genel bir zevk: yalın çoğul.', ipucu: ['“Şu kediler” mi, “kediler” mi?', 'Türkçedeki {-leri} eki {the} demek değil.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'coffee', fiil: '? / coffee', durum: 'Ofise yeni bir makine geldi. İlk yudumda yüzün buruştu.', cumle: '___ from this machine tastes like socks.', cevap: ['the coffee'],
        tani: { coffee: '{from this machine} onu belli etti: {The coffee}.', 'a coffee': 'Bir fincan değil, bu makinenin kahvesi: {The coffee}.', 'the coffees': 'Tadı tekil: {tastes}. {The coffee}.' },
        tr: 'Bu makinenin kahvesi çorap gibi.', neden: 'Arkadaki söz ({from this machine}) hangi kahve olduğunu söylüyor.', ipucu: ['Dünyadaki bütün kahveler mi?', 'Arkadan gelen söz neyi belirliyor?'] },
      { id: 'n4', tur: 'diz', durum: 'Büyükannen pencereden dışarı bakıp iç çekti, sonra gülümsedi.', tr: 'Hayat kısa ama güzel.', parca: ['Life', 'is short', 'but', 'beautiful.'], sahte: ['The life', 'are short'],
        neden: 'Belli bir hayattan değil, genel olarak hayattan söz ediyor. Genel anlam yalın kalır: {life}.', ipucu: ['Kimin hayatı? Herkesin.', 'Büyük sözler yalın gelir.'] },
      { id: 'n5', tur: 'sec', durum: 'Gece ikide duvarın arkasından yine trompet sesi.', cumle: '___ next door never sleep!',
        secenek: ['The people', ['People', 'Bütün insanlar değil, yan komşular: {The people next door}.'], ['A people', '{people} çoğul, {a} almaz: {The people}.']],
        tr: 'Yan komşular hiç uyumuyor!', neden: '{next door} grubu belirledi: {the}.', ipucu: ['Hangi insanlar? Cümle söylüyor mu?', 'Belirleyen söz varsa ...'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'people', fiil: 'most / people', durum: 'Kerem soğuk pizzaya bal döküyor. Mina şaşkın bakıyor.', cumle: '___ don’t eat pizza with honey, Kerem.', cevap: ['most people'],
        tani: { 'the most people': '{the most} “en çok” demek: {Most people}.', 'most of people': '{of} varsa {the} de gerekir. Genel: {Most people}.', 'most the people': 'Genel konuşuyorsun: {Most people}.', 'most of the people': 'Belli bir gruptan söz etmiyorsun: {Most people}.', 'most peoples': '{people} zaten çoğul.' },
        tr: 'İnsanların çoğu pizzayı balla yemez Kerem.', neden: 'Genel: {most} + isim, araya hiçbir şey girmez.', ipucu: ['“İnsanların çoğu”: {of} gerekir mi?', 'İki kelime yeter.'] },
      { id: 'n7', tur: 'sec', durum: 'Sofrada kâse masanın öbür ucunda, Sam’in önünde.', cumle: 'Sam, could you pass me ___?',
        secenek: ['the olives', ['olives', 'Sofradaki kâseyi istiyorsun, bütün zeytinleri değil: {the olives}.'], ['an olives', '{an} çoğulla gelmez: {the olives}.']],
        tr: 'Sam, zeytinleri uzatır mısın?', neden: 'Hangi zeytinler olduğu ortada: Sam’in önündeki kâse. Belli olan şey {the} alır.', ipucu: ['Hangi zeytinler? Sam görüyor mu?', 'Ortamda belli olan şey ...'] },
      { id: 'n8', tur: 'diz', durum: 'Deniz’e yeni işini sordun. Yüzü aydınlandı.', tr: 'Birlikte çalıştığım insanlar harika.', parca: ['The people', 'I work with', 'are', 'great.'], sahte: ['Peoples', 'is'],
        neden: '{I work with} hangi insanlar olduğunu söylüyor: {the people}.', ipucu: ['Önce insanlar, sonra hangi insanlar.', '{people} hangi fiille gelir?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'dog', fiil: '? / dog', durum: 'Postacı bahçe kapısında donup kaldı. Köpeğin kuyruk sallıyor.', diyalog: [['Sen', 'Come in! He’s very friendly.'], ['Postacı', 'No, thank you. I’m afraid of ___. All of them!']], cevap: ['dogs'],
        tani: { 'the dogs': '{All of them}: bütün köpekler. Genel: {dogs}.', dog: 'Tür için çoğul: {dogs}.', 'a dog': 'Birinden değil hepsinden: {dogs}.' },
        tr: 'Yok, teşekkürler. Köpeklerden korkarım. Hepsinden!', neden: 'Postacı tek bir köpekten değil, hepsinden korkuyor. Bütün tür yalın çoğulla söylenir: {dogs}.', ipucu: ['Yalnızca seninkinden mi korkuyor?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki yeni komşu bahçede konuşuyor.', diyalog: [['Ece', 'I don’t like children.'], ['Nora', 'I don’t like the children.']],
        secenek: ['Ece genel konuşuyor, Nora belli çocuklardan söz ediyor.', ['Nora genel konuşuyor, Ece belli çocuklardan söz ediyor.', '{the children}: ikisinin de bildiği çocuklar. Bunu söyleyen Nora.'], ['İkisi de çocuk doktoru olmak istiyor.', 'Meslekten söz eden yok. Fark {the} kelimesinde.']],
        tr: 'Ece: Çocukları sevmem. Nora: O çocukları sevmiyorum.', neden: 'Türkçede ikisi de “çocukları” olur. {the} belli grubu gösterir.', ipucu: ['{the} duyunca “hangileri?” diye sor.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'football', fiil: 'like / football', durum: 'Bütün kafe ekrana kilitlenmiş. Sen kitap okuyorsun, garson şaşırdı.', diyalog: [['Garson', 'Aren’t you watching the match?'], ['Sen', 'No, I ___. I’m here for the cake.']], cevap: ['do not like football', 'do not really like football', 'never liked football', 'have never liked football'],
        tani: { 'do not like the football': 'Spor adları genel konuşurken yalın: {football}.', 'not like football': 'Yardımcı fiil eksik: {don’t like football}.', 'like football': 'Cevap {No} ile başlıyor: {don’t like football}.', 'am not like football': '“Hoşlanmam” {don’t like}: {I don’t like football}.', 'do not like a football': 'Top değil, oyun: {football}.' },
        tr: 'Yok, futbol sevmem. Ben pasta için geldim.', neden: 'Oyun, müzik, ders adları genel konuşurken yalın.', ipucu: ['“Futbolu”daki {-u} için {the} gerekir mi?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ile ilk kez uzun uzun konuşuyorsun. Zevklerini soruyor: hayvanlar, yemek, müzik, spor, şehir, insanlar. Genel konuş, sonra çevrenden belli örnekler ver.', diyalog: [['Nora', 'So, what do you like? What can’t you stand?'], ['Sen', '...']],
        olcut: ['En az üç genel isim, {the} olmadan.', 'En az iki belli grup, {the} + belirleyen söz.', 'Bir {most people} ya da {most of the ...}.'], ornek: 'I love music, but I can’t stand the music in lifts. I like dogs. The dogs in my street don’t like me, though. Most people hate rain, but rain makes me happy. I’m not very good at sport. The food in my town is wonderful, so I’m very good at lunch!' },
      { id: 'o5', tur: 'sec', durum: 'Yolculuk dönüşü. Valizin hâlâ kapıda.', diyalog: [['Ali', 'How was Scotland?'], ['Sen', 'Beautiful! ___ we met were so kind.']],
        secenek: ['The people', ['People', '{we met} onları belirledi: {The people we met}.'], ['Most people of', '{of} arkasında isim ister. Tanıştığınız insanlar: {The people we met}.']],
        tr: 'Çok güzeldi! Tanıştığımız insanlar çok nazikti.', neden: 'Bütün insanlar değil, tanıştıklarınız: {the}.', ipucu: ['{we met} hangi soruya cevap veriyor?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'shop', fiil: 'most / shop', durum: 'Pazar sabahı sokak bomboş. Turist haritasına bakıyor.', diyalog: [['Turist', 'Why is this street so quiet?'], ['Sen', '___ in this street are closed on Sundays, but the bakery’s open.']], cevap: ['most of the shops', 'most shops'],
        tani: { 'the most shops': '{the most} “en çok” demek: {Most of the shops}.', 'most of shops': '{of} varsa {the} de gerekir: {Most of the shops}.', 'most the shops': 'Araya {of} girer: {Most of the shops}.', 'most of the shop': 'Çoğul: {shops}.' },
        tr: 'Bu sokaktaki dükkânların çoğu pazarları kapalı ama fırın açık.', neden: '{in this street} grubu belirledi: {most of the shops}.', ipucu: ['Belli bir sokağın dükkânları: {most of ...}'] },
      { id: 'o7', tur: 'diz', durum: 'Kerem maaşını saydı, sonra güldü.', tr: 'Para mutluluk getirmez ama fatura öder.', parca: ['Money', 'doesn’t bring', 'happiness,', 'but it pays', 'the bills.'], sahte: ['The money', 'the happiness,'],
        neden: '{money} ve {happiness} genel, yalın. {the bills} ödenecek belli faturalar.', ipucu: ['Hangisi genel bir söz, hangisi masanın üstünde duruyor?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Uzaylı bilim insanısın. Dünyaya geldin, gördüklerini gezegenine rapor ediyorsun: insanlar, kediler, arabalar, para, uyku ... Önce genel yargılar, sonra kaldığın sokaktan belli örnekler.',
        olcut: ['En az dört genel cümle, {the} olmadan.', 'En az iki {the} + belirleyen söz.', 'Bir {most people} ve bir {most of the ...}.'], ornek: 'People are strange animals. They work all day for paper called money. Cats live with them and never work. Most people drink a hot black water in the morning. The people in my street shout at a small white ball on Sundays. Cars are loud and slow. The car outside my window sings at night. Most of the children here are kind to me because they think I’m a dog. Life on this planet is noisy, but the biscuits are excellent.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir şehri ya da mahalleyi öv ve yer: yemekler, insanlar, trafik, müzik. Genel düşüncen ne, buradakiler nasıl?', kariyer: 'Mesleğinin iyi ve kötü yanlarını anlat: müşteriler, toplantılar, para, iş arkadaşların. Genel düşüncen ne, seninkiler nasıl?',
        olcut: ['Genel isimler yalın.', 'Belli gruplar {the} + {in / I / that ...} ile.', 'En az bir {most}.'], ornek: 'I like cities, but traffic makes me angry. The traffic in this city is a bad joke. Most people eat dinner at home. The people in my street eat outside, all together, on plastic chairs. Food is important here. The soup at the corner shop can fix a broken heart. I don’t need money. I need that soup.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir atasözü fabrikası kur. Hayat, para, aşk, kediler, komşular üzerine beş yeni atasözü uydur. Sonra birinin öyküsünü tek cümleyle anlat.',
        olcut: ['Atasözlerinde isimler yalın: {Money ..., Cats ...}.', 'Öyküde belli bir şey {the} ile.', 'Yalnızca bilinen sözlerin çevirisi değil, senin.'], ornek: 'Money talks, but it never listens. Cats don’t have owners. Cats have waiters. Love is like soup: don’t leave it on the fire. Neighbours hear everything except the doorbell. Old friends don’t need maps. The neighbour in this story heard my alarm for three hours, but she didn’t hear me knock with a cake!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Tişörtlerde {Love music}, kupalarda {Life is short}, tabelalarda {Dogs welcome} yazar. Üç örnek bul ya da hatırla. {the} neden yok? Bir de {the} olan bul.',
        olcut: ['Gerçek örnekler yakaladım.', 'Genel ile belliyi ayırdım.', 'Kendi kupama bir söz yazdım.'], ornek: 'On a cup it says: Life is short. It’s about life in general, so there’s no “the”. A cafe door says: Dogs welcome. All dogs! On the beach I read: Please don’t feed the birds. Those are the birds here, so there’s “the”. My cup says: Meetings end. Tea stays.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’ve always been interested in ___.', secenek: ['history', ['the history', 'Genel bir alan: {history}. Bir yerinki olsaydı {the history of ...}.'], ['a history', 'Alan adı {a} almaz: {history}.']], tr: 'Tarihe hep ilgi duymuşumdur.', neden: 'Dersler, alanlar genel konuşurken yalın.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'picture', fiil: '? / picture', cumle: '___ on this wall are all by my grandmother.', cevap: ['the pictures', 'these pictures'], tani: { pictures: '{on this wall} belirledi: {The pictures}.', 'the picture': '{are all} çoğul istiyor: {The pictures}.', 'a pictures': '{a} çoğulla gelmez: {The pictures}.' }, tr: 'Bu duvardaki resimlerin hepsini büyükannem yaptı.', neden: 'Belirleyen söz varsa {the}.' },
      { id: 'h3', tur: 'sec', cumle: '___ love a good story.', secenek: ['Most children', ['The most children', '{the most} “en çok” demek: {Most children}.'], ['Most of children', '{of} varsa {the} de gerekir: {Most children}.']], tr: 'Çocukların çoğu güzel bir hikâyeye bayılır.', neden: 'Genel: {most} + çoğul isim.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'nature', fiil: '? / nature', cumle: 'She left the city because she loves ___.', cevap: ['nature'], tani: { 'the nature': 'Doğa, genel olarak: yalın {nature}.', 'a nature': 'Sayılmaz: {nature}.', natures: 'Sayılmaz: {nature}.' }, tr: 'Şehirden ayrıldı çünkü doğayı seviyor.', neden: '{nature} “doğa” anlamında yalın kalır.' },
      { id: 'h5', tur: 'sec', cumle: '___ on the table is for your birthday. Don’t touch it yet!', secenek: ['The cake', ['Cake', 'Masadaki belli pasta: {The cake}.'], ['Cakes', '{is} ve {it} tekil istiyor: {The cake}.']], tr: 'Masadaki pasta doğum günün için. Daha dokunma!', neden: '{on the table} onu gösterdi: {the}.' },
      { id: 'h6', tur: 'diz', tr: 'Sabahları müzik dinlemeyi seviyorum.', parca: ['I like', 'listening to', 'music', 'in the mornings.'], sahte: ['the music', 'listening'], neden: 'Genel olarak müzik: yalın. {listen} hep {to} ile.' }
    ],

    uret: [
      function () {
        var o = al(GENEL), bas = !o[0], d = o[1], y = 'the ' + o[1], a = 'a ' + o[1];
        if (bas) { d = buyuk(d); y = buyuk(y); a = buyuk(a); }
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[2]), secenek: [d, [y, '{the} belli bir grubu gösterir. Genel konuşuyorsun: {' + d + '}.'], [a, 'Tek bir taneden söz etmiyorsun: {' + d + '}.']], tr: o[3], neden: 'Bütün tür ya da genel bir şey: {the} yok.' };
      },
      function () {
        var o = al(BELLI), bas = !o[0], c = 'the ' + o[1], t = {};
        t[o[1]] = 'Cümle hangisi olduğunu söylüyor: {' + (bas ? buyuk(c) : c) + '}.';
        t['a ' + o[1]] = 'Belli olan şey {the} ister: {' + (bas ? buyuk(c) : c) + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: '? / ' + o[1], tani: t, cumle: bitir(o[0] + '___' + o[2]), cevap: [c], tr: o[3], neden: 'Arkadan gelen söz grubu belirliyor: {the}.' };
      },
      function () {
        var o = R.sec(COGU);
        return { tur: 'sec', cumle: '___ ' + o[0] + o[1] + '.', secenek: ['Most', ['The most', '{the most} “en çok” demek. “Çoğu” yalın: {Most}.'], ['Most of', '{of} varsa {the} de gerekir. Genel: {Most ' + o[0] + '}.']], tr: o[2], neden: 'Genel konuşurken {most} + isim.' };
      }
    ]
  });
})();
