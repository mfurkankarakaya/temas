/* Ünite 71: a/an ve some (What is it? It’s a lemon. They’re lemons. Some birds can’t fly.) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [özne, a/an, meslek ya da tür, TR] */
  var NE = {
    gunluk: [['My aunt’s ', 'an', 'artist', 'Teyzem ressam.'], ['Nora’s ', 'a', 'vegetarian', 'Nora vejetaryen.'], ['That bird’s ', 'an', 'owl', 'O kuş bir baykuş.'], ['Kerem’s ', 'a', 'terrible singer', 'Kerem berbat bir şarkıcı.'], ['Ali’s ', 'an', 'excellent cook', 'Ali çok iyi bir aşçıdır.']],
    kariyer: [['Mina’s ', 'an', 'architect', 'Mina mimar.'], ['He’s ', 'a', 'dentist', 'O bir diş hekimi.'], ['She’s ', 'an', 'engineer', 'O bir mühendis.'], ['Sam’s ', 'a', 'taxi driver', 'Sam taksici.'], ['I’m ', 'an', 'electrician', 'Ben elektrikçiyim.']]
  };
  /* [çoğul özne, tür (çoğul), tekil, TR] */
  var TUR = [['Penguins are ', 'birds', 'bird', 'Penguenler kuştur.'], ['Her parents are ', 'doctors', 'doctor', 'Annesi de babası da doktor.'], ['Those are ', 'olives', 'olive', 'Şunlar zeytin.'], ['We’re ', 'good friends', 'good friend', 'Biz iyi arkadaşız.'], ['Onions are ', 'vegetables', 'vegetable', 'Soğan bir sebzedir.'], ['My uncles are ', 'fishermen', 'fisherman', 'Amcalarım balıkçı.']];
  /* [isim + devam, TR] some = hepsi değil */
  var BAZI = [['birds can’t fly', 'Bazı kuşlar uçamaz.'], ['people never say sorry', 'Bazı insanlar hiç özür dilemez.'], ['shops close on Sundays', 'Bazı dükkânlar pazar günleri kapanır.'], ['mushrooms are dangerous', 'Bazı mantarlar tehlikelidir.'], ['jobs are never finished', 'Bazı işler hiç bitmez.'], ['days last too long', 'Bazı günler fazla uzun sürer.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 71,
    slogan: 'Bu ne? Bunlar ne?',
    kesif: {
      tur: 'esle',
      giris: 'Küçük kuzenin pencereden bakıp soruyor: “O ne? Bunlar ne?” Her sahnenin cevabını bul. Bir taneyse ne geliyor, çok taneyse ne kayboluyor?',
      ciftler: [
        ['Çatıda tek başına, koca gözlü, gece kuşu.', 'It’s an owl.', '✓ Tek bir tane: an owl.'],
        ['Telde yan yana dizilmişler, hepsi ötüyor.', 'They’re birds.', '✓ Çok tane, ne olduklarını söylüyorsun: birds, çıplak.'],
        ['Karşı komşu beyaz önlükle çıkıyor, elinde diş maketi.', 'She’s a dentist.', '✓ Meslek de “ne?” sorusunun cevabı: a dentist.'],
        ['Ağaçta kırk kuş var, üçü uçup gitti.', 'Some birds have left.', '✓ Hepsi değil, birkaçı: some birds.']
      ],
      sonuc: '“Ne?” sorusuna cevap verirken tekse {a / an}, çoksa **hiçbir şey**: {It’s an owl. They’re birds.} {some} ise “bazıları, birkaçı” demek: {Some birds have left.}'
    },
    ogren: {
      sezdir: 'Taksici soruyor: “Ne iş yapıyorsun?” Türkçede “Mimarım” dersin, biter. İngilizcede {I’m architect} cümlesi eksik bir yapboz gibi duyulur. {I’m an architect.} Mesleğin önüne {a} ya da {an} koyarsın; çünkü binlerce mimardan **biri** olduğunu söylüyorsun.',
      mantik: [
        'Bir şeyin ya da kişinin **ne olduğunu** söylerken: tekse {a/an} + isim ({It’s a lemon. She’s a dentist.}), çoksa çıplak çoğul ({They’re lemons. They’re dentists.}). Burada {some} gelmez. Dış görünüş de böyle: {He’s got a big nose. She’s got brown eyes.}',
        '{some} + çoğulun iki işi var. “Birkaç”: {I met some friends.} “Bazıları, hepsi değil”: {Some snakes are dangerous.} Genel olarak konuşurken {some} düşer: {I love snakes.} Tekil sayılan isim ise hiçbir zaman yalnız kalmaz: {I’ve got a snake.}'
      ],
      kurulum: [
        ['Ne? (tek)', 'It’s a lemon.', 'a / an + tekil'],
        ['Ne? (çok)', 'They’re lemons.', 'yalın çoğul'],
        ['Meslek', 'She’s an engineer.', 'be + a / an + meslek'],
        ['Birkaç', 'I need some lemons.', 'some + çoğul'],
        ['Bazıları', 'Some lemons are sweet.', 'some + çoğul, özne']
      ],
      kullanim: [
        { ad: 'Meslek ve kimlik', ac: 'Türkçede tek ek, burada {a / an}.', gunluk: [['He’s a vegetarian.', 'O vejetaryen.'], ['Are you a football fan?', 'Futbol taraftarı mısın?']], kariyer: [['My sister’s a nurse.', 'Ablam hemşire.']] },
        { ad: 'Çoğulda çıplak', ac: 'Ne olduklarını söylüyorsun, sayılarını değil.', gunluk: [['These are walnuts, not stones.', 'Bunlar ceviz, taş değil.']], kariyer: [['They’re both lawyers.', 'İkisi de avukat.']] },
        { ad: 'Görünüş', ac: 'Tek olan {a} ile, çift olan yalın.', gunluk: [['The baby’s got a round face and big ears.', 'Bebeğin yuvarlak bir yüzü, koca kulakları var.']], kariyer: [['The new manager has a deep voice.', 'Yeni müdürün kalın bir sesi var.']] },
        { ad: 'some: birkaç', ac: 'Sayısını söylemiyorsun ama az çok birkaç tane.', gunluk: [['I’ve bought you some flowers.', 'Sana çiçek aldım.']], kariyer: [['We’ve got some questions.', 'Birkaç sorumuz var.']] },
        { ad: 'some: bazıları', ac: 'Söylerken {some} kelimesine ses basılır.', gunluk: [['Some children hate chocolate. Really!', 'Bazı çocuklar çikolatadan nefret eder. Gerçekten!']], kariyer: [['Some customers never read the menu.', 'Bazı müşteriler menüyü hiç okumaz.']] }
      ],
      yazim: [
        ['a / an', 'an actor, an umbrella ama a university, a European city (“yu” sesi).'],
        ['some', '“Birkaç” derken zayıf: “sım”. “Bazıları” derken güçlü: “sam”.']
      ],
      tuzaklar: [
        { yanlis: 'My father is driver.', dogru: 'My father is a driver.', neden: '“Şoför” Türkçede tek başına yeter. İngilizcede meslek {a / an} ister.' },
        { yanlis: 'They’re some doctors.', dogru: 'They’re doctors.', neden: 'Ne olduklarını söylerken sayı fikri yok. Çoğul çıplak kalır.' },
        { yanlis: 'She’s got a brown eyes.', dogru: 'She’s got brown eyes.', neden: '{a} yalnız tekil isimle gelir. {eyes} çoğul.' },
        { yanlis: 'Some of birds can’t swim.', dogru: 'Some birds can’t swim.', neden: '“Kuşların” sözündeki “-ın” eki seni {of} yazmaya iter. Genel konuşurken {of} kullanılmaz: {some birds}.' },
        { yanlis: 'Whales are animal, not fish.', dogru: 'Whales are animals, not fish.', neden: '“Balinalar hayvandır”da “hayvan” tekil durur. İngilizcede özne çoğulsa cevap da çoğul.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'My mother’s a pilot.', durum: 'Uçakta yanındaki çocuk gururla konuşuyor. Ne dedi?', secenekTr: true,
        secenek: ['Annem pilot.', ['Annem bir pilotla evli.', 'Evlilikten söz etmedi. {’s a pilot}: mesleği bu.'], ['Annemin pilotu burada.', '{mother’s} burada “annemin” değil, {mother is}. Arkasından {a pilot} geldi.']],
        tr: 'Annem pilot.', neden: '{My mother’s} = {My mother is}. Meslek {a} ile gelir.', ipucu: ['{’s} burada {is} mi, “-nin” mi?', '{a} duyuldu: “ne?” sorusunun cevabı.'] },
      { id: 'n2', tur: 'sec', durum: 'Partide tanıştığın kadın kartını uzattı.', cumle: 'I’m ___. I build bridges.',
        secenek: ['an engineer', ['engineer', 'Meslek çıplak kalmaz: {an engineer}.'], ['a engineer', 'Ünlü sesin önünde {an}: {an engineer}.']],
        tr: 'Mühendisim. Köprü yaparım.', neden: 'Tekil meslek {a / an} ister, ünlü sesin önünde {an}.', ipucu: ['“Mühendisim” Türkçede tek kelime. İngilizcede?', 'Tekil isim önünde bir şey ister. İlk ses {e}: hangisi?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'eye', fiil: 'green / eye', durum: 'Kaybolan kedini ilana yazıyorsun.', cumle: 'She’s small and grey, and she’s got ___.', cevap: ['green eyes', 'two green eyes', 'big green eyes'],
        tani: { 'a green eyes': '{a} çoğulla gelmez: {green eyes}.', 'green eye': 'Tek gözü mü yeşil? {green eyes}.', 'a green eye': 'Bu tek göz olurdu: {green eyes}.', 'greens eyes': 'Sıfat çoğul eki almaz: {green eyes}.' },
        tr: 'Küçük ve gri, gözleri yeşil.', neden: 'İki göz var ve kedini ilk kez tarif ediyorsun. Çoğulda {a} olmadığı için isim yalın gelir.', ipucu: ['Kaç gözü var? Bir tane mi, iki tane mi?', 'Sıfat + çoğul isim. Çoğulun önünde {a} olur mu?'] },
      { id: 'n4', tur: 'diz', durum: 'Nora sepete bakıyor. Yeşil, küçük, yuvarlak şeyler.', tr: 'Bunlar zeytin, üzüm değil.', parca: ['These', 'are', 'olives,', 'not', 'grapes.'], sahte: ['an olive,', 'is'],
        neden: 'Çok tane varken ne olduklarını çıplak çoğulla söylersin.', ipucu: ['{These}: tekil mi, çoğul mu?', '“Zeytin” Türkçede tekil duruyor, İngilizcede?'] },
      { id: 'n5', tur: 'sec', durum: 'Hayvanat bahçesi. Kuzenin camın önünde: “Penguen kuş mu?”', cumle: 'Yes! Penguins are ___.',
        secenek: ['birds', ['some birds', 'Ne olduklarını söylüyorsun, “birkaç kuş” değil: {birds}.'], ['bird', 'Birden çok kuştan söz ediyorsun. {they} ile söylenen şey çoğul olur: {birds}.']],
        tr: 'Evet! Penguenler kuştur.', neden: 'Tür söylerken çoğul özne, çoğul ve yalın isim ister.', ipucu: ['“Birkaç kuş” mu, “kuş” mu demek istiyorsun?', 'Özne {Penguins} çoğul. Cevap da ona uysun.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'bird', fiil: '? / bird', durum: 'Kuzenin şaşkın: “Uçmuyorlar ki!” Hepsi uçmaz, anlatıyorsun.', cumle: 'Well, ___ can’t fly.', cevap: ['some birds'],
        tani: { birds: 'O zaman hiçbiri uçamaz! Bazıları: {some birds}.', 'some bird': '“Bazı kuşlar” çoğul: {some birds}.', 'some of birds': '{of} gerekmez: {some birds}.', 'a bird': 'Tek kuş değil, bazıları: {some birds}.', 'some of the birds': 'Belli bir gruptan söz etmiyorsun: {some birds}.' },
        tr: 'Eh, bazı kuşlar uçamaz.', neden: '“Hepsi değil, bazıları” demek için {some} + çoğul.', ipucu: ['Bütün kuşlar mı, bazıları mı?', '“Bazı” anlamı {some} ile gelir, arkasında çoğul isim.'] },
      { id: 'n7', tur: 'sec', durum: 'Kapı çaldı. Ece’nin kucağı dolu.', cumle: 'Look! I’ve brought you ___.',
        secenek: ['some flowers', ['a flowers', '{a} tekil isimle gelir: {some flowers}.'], ['flower', 'Sayılan tekil isim çıplak kalmaz. Kucak dolusu: {some flowers}.']],
        tr: 'Bak! Sana çiçek getirdim.', neden: 'Birkaç tane, sayısı önemli değil: {some flowers}.', ipucu: ['Kucağı dolu: tek çiçek mi?', 'Çoğulun önüne ne gelebilir?'] },
      { id: 'n8', tur: 'diz', durum: 'İş görüşmesi bitti. Kapıda sana aileni soruyorlar.', tr: 'Annem de babam da öğretmen.', parca: ['My', 'parents', 'are', 'both', 'teachers.'], sahte: ['a teacher.', 'is'],
        neden: 'İki kişi, meslek de çoğul: {teachers}, önünde hiçbir şey yok.', ipucu: ['Özne {My parents}: iki kişi, iki öğretmen.', 'Çoğul meslek {a} alır mı?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'actor', fiil: '? / actor', durum: 'Kafede yan masaya fısıldaşarak bakıyorsunuz.', diyalog: [['Mina', 'I know that man’s face. Who is he?'], ['Kerem', 'He’s ___. He died in every episode last year.']], cevap: ['an actor'],
        tani: { actor: 'Meslek çıplak kalmaz: {an actor}.', 'a actor': 'Ünlü sesin önünde {an}.', 'the actor': 'Mina onu tanımıyor, ne iş yaptığını söylüyorsun: {an actor}.' },
        tr: 'Oyuncu. Geçen yıl her bölümde öldü.', neden: 'Adamın kim olduğunu değil, ne iş yaptığını söylüyorsun. Meslek tek kişide {a} ya da {an} ister.', ipucu: ['Mesleğini söylüyorsun. İlk ses ünlü.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş mahallenin köpeklerini konuşuyor.', diyalog: [['Sam', 'Dogs are noisy.'], ['Deniz', 'Some dogs are noisy.']],
        secenek: ['Sam’e göre köpekler genelde gürültücü, Deniz’e göre yalnızca bazıları.', ['Deniz’e göre köpekler genelde gürültücü, Sam’e göre yalnızca bazıları.', 'Yalın {dogs} bütün türü anlatır. Bunu söyleyen Sam.'], ['İkisi de tek bir köpekten şikâyetçi.', 'İki cümlede de çoğul var: {dogs}.']],
        tr: 'Sam: Köpekler gürültücüdür. Deniz: Bazı köpekler gürültücüdür.', neden: 'Yalın çoğul bütün türü anlatır, {some} bir kısmını ayırır.', ipucu: ['{some} yoksa kimden söz ediliyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'mushroom', fiil: '? / mushroom', durum: 'Ormanda yürüyorsunuz. Nora sevinçle eğildi, eli uzandı.', diyalog: [['Nora', 'Dinner! Can we eat these?'], ['Sen', 'Don’t touch them! ___ can kill you.']], cevap: ['some mushrooms'],
        tani: { mushrooms: 'Bütün mantarlar öldürmez! {Some mushrooms}.', 'some mushroom': 'Çoğul gerekiyor: {some mushrooms}.', 'some of mushrooms': '{of} gerekmez: {some mushrooms}.' },
        tr: 'Dokunma! Bazı mantarlar insanı öldürebilir.', neden: 'Bütün mantarlar değil, yalnızca bazıları öldürür. Belirsiz bir çoğulu {some} gösterir.', ipucu: ['Bütün mantarlar tehlikeli mi?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora aile fotoğrafına bakıp tek tek soruyor: kim, ne iş yapar, nasıl biridir? Gerçek ya da uydurma aileni anlat.', diyalog: [['Nora', 'Who are all these people? What do they do?'], ['Sen', '...']],
        olcut: ['En az üç meslek ya da kimlik {a / an} ile.', 'Çoğulda yalın isim: {They’re twins}.', 'Bir {some}: “bazıları” ya da “birkaç”.'], ornek: 'The man with a huge moustache is my uncle. He’s a baker. Those two are my cousins. They’re twins, and they’re both terrible drivers. My aunt’s an artist, but she only paints goats. Some people buy her pictures! And this is me with long hair and a sad face.' },
      { id: 'o5', tur: 'sec', durum: 'Mağazada satıcı, kutuyu açtı.', diyalog: [['Ali', 'What are these?'], ['Satıcı', 'They’re ___. You wear them on your ears.']],
        secenek: ['earrings', ['some earring', '{some} burada çoğul ister, üstelik ne olduklarını söylüyorsun: {earrings}.'], ['an earrings', '{an} çoğulla gelmez: {earrings}.']],
        tr: 'Küpe. Kulağına takarsın.', neden: 'Kutuda bir çift var, {They’re} çoğul başladı. Çoğul isim {a} almaz: {earrings}.', ipucu: ['{They’re} arkasına tekil gelir mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'voice', fiil: 'beautiful / voice', durum: 'Koro çalışması bitti. Kapıcı kapıda durmuş dinliyordu.', diyalog: [['Kapıcı', 'Who was the last singer? She’s got ___!'], ['Ece', 'That was our cleaner!']], cevap: ['a beautiful voice', 'such a beautiful voice', 'a very beautiful voice'],
        tani: { 'beautiful voice': 'Tek ve sayılan isim: {a beautiful voice}.', 'an beautiful voice': '{b} ünsüz: {a beautiful voice}.', 'the beautiful voice': 'İlk kez söylüyorsun, niteliyorsun: {a beautiful voice}.', 'beautiful a voice': '{a} sıfatın önüne geçer: {a beautiful voice}.' },
        tr: 'Son şarkıyı söyleyen kimdi? Çok güzel bir sesi var!', neden: 'Türkçede “sesi güzel”. İngilizcede {have got} + {a} + sıfat + isim.', ipucu: ['Bir ses: tekil. {a} sıfatın neresinde durur?'] },
      { id: 'o7', tur: 'diz', durum: 'Garson, öfkeli bir masadan döndü, mutfağa giriyor.', tr: 'Bazı insanlar hiç teşekkür etmez.', parca: ['Some', 'people', 'never', 'say', 'thank you.'], sahte: ['of people', 'says'],
        neden: '{people} çoğul, {some} hemen önünde durur.', ipucu: ['“İnsanların bazıları” derken {of} geliyor mu?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Uzaydan gelen misafir evinde. Eline geçen her şeyi soruyor: “Bu ne? Bunlar ne? Şu kişi ne?” Ona on dakika rehberlik et.',
        olcut: ['En az üç {It’s a / an ...}.', 'En az iki {They’re} + yalın çoğul.', 'Bir {some} + çoğul: “bazıları”.'], ornek: 'No, don’t eat that! It’s a sock. These are shoes, and they’re for our feet. This is an umbrella. We carry it on dry days and lose it on wet days. That man on the wall is my grandfather. He was a barber. The grey thing is a cat. She thinks you’re a chair. Some cats are friendly, but this one isn’t. Those are olives. Try one!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Kayıp eşya bürosuna bir şey kaybettiğini anlat. Ne olduğunu, neye benzediğini, içinde neler olduğunu söyle.', kariyer: 'Yeni ekibini bir e-postada tanıt: kim ne iş yapar, nasıl biridir, bazıları neyi sever?',
        olcut: ['{a / an} her tekil sayılan isimde.', 'Çoğul isimlerin önünde {a} yok.', '{some} bir kez “birkaç” ya da “bazıları”.'], ornek: 'Hello, I’ve lost a bag. It’s an old brown bag with a broken zip. Inside there are some keys, a phone and two boiled eggs. There’s also a letter from my grandmother. She’s a very funny woman. Some people laugh about the eggs, but I was hungry. Have you seen it?' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir mesleği öyle anlat ki adı geçmeden herkes bilsin. Önce ne olduğunu gizle, en sona sakla.',
        olcut: ['Görünüş ya da eşya {a / an} ve yalın çoğulla.', 'Bir {Some people ...} cümlesi.', 'Son cümlede {a / an} + meslek.'], ornek: 'She wears a white coat, but she isn’t a doctor. She has a bright light and some very small mirrors. Children cry before they see her. Some people lie to her about sweets. She asks questions, and you can’t answer because her hands are in your mouth. She’s a dentist!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Oyunlarda {You are a winner}, filmlerde {I’m a doctor, not a ...}, atasözlerinde {Some people ...} duyarsın. Üç örnek bul ya da hatırla. {a} neden orada, ya da neden yok?',
        olcut: ['Gerçek örnekler yakaladım.', '{a / an}, {some} ya da yalın çoğulu açıkladım.', 'Kendi cümlemi kurdum.'], ornek: 'In a game I read: You’re a winner. It says what I am, so there’s “a”. On a box it says: These are toys, not food. The words are plural, so there’s no “a”. In a film somebody said: Some people never learn. My sentence: I’m a morning person, but only after noon.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Is your cousin ___? He eats only vegetables.', secenek: ['a vegetarian', ['an vegetarian', '{v} ünsüz: {a vegetarian}.'], ['some vegetarian', 'Tek kişinin ne olduğunu soruyorsun: {a vegetarian}.']], tr: 'Kuzenin vejetaryen mi? Yalnızca sebze yiyor.', neden: 'Kimlik de meslek gibi: {a vegetarian}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'uniform', fiil: '? / uniform', cumle: 'Our bus driver never wears ___.', cevap: ['a uniform', 'his uniform', 'her uniform'], tani: { 'an uniform': '{u} burada “yu” okunur: {a uniform}.', uniform: 'Tekil sayılan isim çıplak kalmaz: {a uniform}.', uniforms: 'Tek kişi, tek giysi: {a uniform}.' }, tr: 'Otobüs şoförümüz hiç üniforma giymez.', neden: 'Harf ünlü ama ses “yu”: {a uniform, a university}.' },
      { id: 'h3', tur: 'sec', cumle: 'Are most of your friends ___?', secenek: ['students', ['a student', 'Birçok kişi: {students}.'], ['some students', 'Ne olduklarını soruyorsun, {some} gelmez: {students}.']], tr: 'Arkadaşlarının çoğu öğrenci mi?', neden: 'Çoğul kişi, çoğul ve yalın kimlik.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'insect', fiil: 'be / insect', cumle: 'Bees ___, but spiders aren’t.', cevap: ['are insects'], tani: { 'are insect': 'Özne çoğul: {are insects}.', 'are an insect': '{an} tekille gelir: {are insects}.', 'are some insects': 'Tür söylüyorsun: {are insects}.', 'is insects': '{Bees} çoğul: {are}.' }, tr: 'Arılar böcektir ama örümcekler değildir.', neden: 'Tür söylerken {be} + yalın çoğul.' },
      { id: 'h5', tur: 'sec', cumle: '___ people enjoy cold showers. I’m not one of them.', secenek: ['Some', ['A', '{people} çoğul, {A} almaz.'], ['Some of', '{of} arkasında {the} isterdi. Genel konuşurken {Some people}.']], tr: 'Bazı insanlar soğuk duşu sever. Ben onlardan değilim.', neden: '{Some} + çoğul: “bazıları”.' },
      { id: 'h6', tur: 'diz', tr: 'Onun çok yaşlı bir kedisi ve öfkeli iki papağanı var.', parca: ['She’s got', 'a very old cat', 'and two', 'angry parrots.'], sahte: ['very old cat', 'an angry parrots.'], neden: 'Tekil {a} ile, çoğul sayı ile gelir.' }
    ],

    uret: [
      function () {
        var o = al(NE), c = o[1] + ' ' + o[2], t = {};
        t[o[2]] = 'Ne olduğunu söylerken tekil isim çıplak kalmaz: {' + c + '}.';
        t[(o[1] === 'a' ? 'an ' : 'a ') + o[2]] = 'İlk sese bak: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2].split(' ').pop(), fiil: '? / ' + o[2], tani: t, cumle: o[0] + '___.', cevap: [c], tr: o[3], neden: 'Türkçede tek ek yeter, İngilizcede {a / an} gerekir.' };
      },
      function () {
        var o = R.sec(TUR);
        return { tur: 'sec', cumle: o[0] + '___.', secenek: [o[1], [o[2], 'Özne çoğul: {' + o[1] + '}.'], ['a ' + o[1], '{a} çoğul isimle gelmez: {' + o[1] + '}.']], tr: o[3], neden: 'Ne olduklarını söylerken çoğul yalın kalır.' };
      },
      function () {
        var o = R.sec(BAZI);
        return { tur: 'sec', cumle: '___ ' + o[0] + '.', secenek: ['Some', ['Every', '{Every} tekil isimle gelir. “Bazı” {Some}.'], ['Some of', 'Genel konuşurken {of} gelmez: {Some}.']], tr: o[1], neden: '“Hepsi değil, bazıları”: {some} + çoğul.' };
      }
    ]
  });
})();
