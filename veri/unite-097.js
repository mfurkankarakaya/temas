/* Ünite 97: -ing ve -ed ile kısaltma (the man talking to Sam, a letter written in 1920, There's somebody waiting) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, öteki biçim, neden, devam, TR] etken mi, edilgen mi */
  var EE = {
    gunluk: [['The boy ', 'eating', 'eaten', 'Yiyen çocuğun kendisi: {eating}. {eaten} “yenmiş” olurdu!', ' the cake is my nephew.', 'Pastayı yiyen çocuk yeğenim.'], ['I found a letter ', 'written', 'writing', 'Mektup yazmaz, yazılır: {written}.', ' in 1920.', '1920’de yazılmış bir mektup buldum.'], ['Who’s that woman ', 'waving', 'waved', 'El sallayan kadının kendisi: {waving}.', ' at us?', 'Bize el sallayan şu kadın kim?'], ['The cake ', 'dropped', 'dropping', 'Pasta düşürmedi, düşürüldü: {dropped}.', ' by the waiter was still delicious.', 'Garsonun düşürdüğü pasta yine de nefisti.'], ['There’s a cat ', 'sleeping', 'slept', 'Uyuyan kedinin kendisi, şu an: {sleeping}.', ' on your coat.', 'Paltonun üstünde uyuyan bir kedi var.']],
    kariyer: [['The people ', 'working', 'worked', 'Çalışan insanların kendisi: {working}.', ' here are very kind.', 'Burada çalışan insanlar çok nazik.'], ['Most of the shoes ', 'sold', 'selling', 'Ayakkabı satmaz, satılır: {sold}.', ' here come from Izmir.', 'Burada satılan ayakkabıların çoğu İzmir’den gelir.'], ['The man ', 'talking', 'talked', 'Konuşan adamın kendisi, şu an: {talking}.', ' to the chef is my boss.', 'Şefle konuşan adam patronum.'], ['Two people ', 'invited', 'inviting', 'Onlar çağırmadı, çağrıldı: {invited}.', ' to the meeting didn’t come.', 'Toplantıya çağrılan iki kişi gelmedi.'], ['The bridge ', 'built', 'building', 'Köprü yapmaz, yapılır: {built}.', ' last year is already closed.', 'Geçen yıl yapılan köprü şimdiden kapalı.']]
  };
  /* [cümle başı, uzun hâl, kısa hâl, kök, sapma, sapma nedeni, devam, TR] yaz */
  var KISA = [['The girl ', 'who’s talking to Sam', 'talking to Sam', 'talk', 'is talking to sam', '{is} de köprüyle birlikte düşer: {talking to Sam}.', ' is a pilot.', 'Sam’le konuşan kız pilot.'], ['The car ', 'that was stolen last night', 'stolen last night', 'steal', 'stealing last night', 'Araba çalmadı, çalındı: {stolen}.', ' was mine.', 'Dün gece çalınan araba benimdi.'], ['The man ', 'who’s sitting next to Ece', 'sitting next to Ece', 'sit', 'is sitting next to ece', '{is} de köprüyle birlikte düşer: {sitting next to Ece}.', ' never blinks.', 'Ece’nin yanında oturan adam gözünü hiç kırpmıyor.'], ['The songs ', 'that were played at the party', 'played at the party', 'play', 'playing at the party', 'Şarkılar çalınır, burada bitmiş bir gece var: {played}.', ' were all sad.', 'Partide çalınan şarkıların hepsi hüzünlüydü.'], ['The road ', 'that joins the two villages', 'joining the two villages', 'join', 'joins the two villages', 'Köprü yoksa fiil {-ing} olur: {joining}.', ' is very narrow.', 'İki köyü birleştiren yol çok dar.']];
  /* [özne ismi, -ing, sapma, neden, sapma2, neden2, devam, TR] there + isim + -ing/-ed */
  var THERE = [['There’s somebody ', 'waiting', 'waits', 'Asıl fiil {There’s}. İkincisi {-ing} olur: {waiting}.', 'is waiting', '{There’s} varken ikinci {is} fazla: {waiting}.', ' for you.', 'Seni bekleyen biri var.'], ['Is there anybody ', 'living', 'lives', 'Asıl fiil {Is there}. İkincisi {-ing} olur: {living}.', 'is living', 'İkinci {is} fazla: {living}.', ' in that house?', 'O evde yaşayan biri var mı?'], ['There was a big red bus ', 'coming', 'came', 'Asıl fiil {There was}. İkincisi {-ing} olur: {coming}.', 'was coming', 'İkinci {was} fazla: {coming}.', ' towards us.', 'Bize doğru gelen kocaman kırmızı bir otobüs vardı.'], ['There’s no milk ', 'left', 'leaving', 'Süt bir yere gitmiyor, kalmış ya da kalmamış: {left}.', 'is left', '{There’s} varken ikinci {is} fazla: {left}.', ' in the fridge.', 'Dolapta hiç süt kalmamış.'], ['There were two people ', 'arguing', 'argued', 'Asıl fiil {There were}. İkincisi {-ing} olur: {arguing}.', 'were arguing', 'İkinci {were} fazla: {arguing}.', ' about a parking space.', 'Park yeri için tartışan iki kişi vardı.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 97,
    slogan: 'Konuşan kız, yazılmış mektup',
    kesif: {
      tur: 'sinif',
      giris: 'Köprüyü de {is} kelimesini de atıyoruz, geriye tek bir fiil kalıyor. O fiil **işi yapanı** mı anlatıyor, **başına iş geleni** mi?',
      soru: 'Yapan mı, yapılan mı?',
      etiketler: [['ing', 'Yapan: -ing'], ['ed', 'Yapılan: -ed']],
      maddeler: [
        { f: 'the dog chasing the postman', tr: 'Postacı bahçe duvarının üstünde.', k: 'ing', cumle: 'the dog (that is) chasing the postman', ipucu: 'Kovalayan kim?' },
        { f: 'the sandwich eaten by the dog', tr: 'Tabakta yalnızca bir marul yaprağı.', k: 'ed', cumle: 'the sandwich (that was) eaten by the dog', ipucu: 'Sandviç yedi mi, yendi mi?' },
        { f: 'a town surrounded by mountains', tr: 'Nereye baksan tepe.', k: 'ed', cumle: 'a town (that is) surrounded by mountains', ipucu: 'Kasaba mı çevreliyor, dağlar mı?' },
        { f: 'the baby crying upstairs', tr: 'Saat gecenin dördü.', k: 'ing', cumle: 'the baby (that is) crying upstairs', ipucu: 'Ağlayan kim?' },
        { f: 'the money found under the sofa', tr: 'Üç lira ve bir düğme.', k: 'ed', cumle: 'the money (that was) found under the sofa', ipucu: 'Para buldu mu, bulundu mu?' },
        { f: 'a road going to the sea', tr: 'Sonunda ufacık bir mavi.', k: 'ing', cumle: 'a road (that is) going to the sea', ipucu: 'Denize giden ne?' }
      ],
      sonuc: 'Türkçedeki “-en, -an” → {-ing}: {the dog chasing}. “-ilen, -ilmiş” → üçüncü biçim: {the sandwich eaten, the money found}. Köprü ve {be} birlikte düşer.'
    },
    ogren: {
      sezdir: 'Partide sana fısıldıyorlar: {Who’s the guy dancing on the table?} Köprü yok, {is} yok. {The guy who is dancing on the table} çok uzun, müzik de çok yüksek. Türkçe burada senin dostun: “masada dans **eden** adam” da tek ekle halleder.',
      mantik: [
        'Köprü + {be} birlikte düşer. İşi **yapan** için {-ing} kalır: {the man (who is) talking to Sam}. İş **başına gelen** için üçüncü biçim: {a letter (that was) written in 1920}. Tek başına {be} bırakılmaz: {the man is talking to Sam is ...} kurulmaz.',
        '{-ing} kalıcı durumlarda da olur: {a road joining two villages}. Bir kez olup biten işte ise köprü kalır: {the boy who fell}. {there is / was} ardından da aynı kısaltma: {There’s somebody waiting. There’s nothing left.}'
      ],
      kurulum: [
        ['Yapan', 'the woman singing upstairs', 'isim + -ing ...'],
        ['Yapılan', 'the car parked outside', 'isim + üçüncü biçim ...'],
        ['by ile', 'a song written by my aunt', '... + by + yapan'],
        ['there ile', 'There’s a man waiting for you.', 'there + be + isim + -ing'],
        ['Kalan', 'Is there any soup left?', 'isim + left']
      ],
      kullanim: [
        { ad: 'Kalabalıkta gösterirken', ac: 'Şu an ne yapıyor?', gunluk: [['Who’s the man sitting on my hat?', 'Şapkamın üstünde oturan adam kim?']], kariyer: [['The lady waiting in reception is the new chef.', 'Danışmada bekleyen hanım yeni şef.']] },
        { ad: 'Yapılmış şeyler', ac: 'Kim yaptı, ne zaman, nerede?', gunluk: [['This is a photo taken by my grandfather.', 'Bu, dedemin çektiği bir fotoğraf.']], kariyer: [['The goods sent on Monday haven’t arrived.', 'Pazartesi gönderilen mallar gelmedi.']] },
        { ad: 'there + -ing', ac: '“... -en biri var.”', gunluk: [['There’s somebody knocking at the door.', 'Kapıyı çalan biri var.']], kariyer: [['There were ten people waiting outside.', 'Dışarıda bekleyen on kişi vardı.']] },
        { ad: 'left', ac: '“Kalan, kalmış.” Çok sık geçer.', gunluk: [['There’s one slice left.', 'Bir dilim kaldı.'], ['Is there any tea left?', 'Çay kaldı mı?']], kariyer: [['We’ve only got two days left.', 'Yalnızca iki günümüz kaldı.']] },
        { ad: 'called', ac: '“Adı ... olan” demenin en kısa yolu. {who is} ya da {which is} atılmıştır.', gunluk: [['I’ve got a cat called Thursday.', 'Perşembe adında bir kedim var.']], kariyer: [['Do you know a company called Moonbox?', 'Moonbox adında bir şirket biliyor musun?']] }
      ],
      yazim: [
        ['written, taken, built', 'Düzensizlerde üçüncü biçimi kullan, geçmiş biçimi değil: written, wrote değil.'],
        ['left', 'Burada “sol” ya da “ayrıldı” değil: kalan.']
      ],
      tuzaklar: [
        { yanlis: 'The man is talking to Sam is my boss.', dogru: 'The man talking to Sam is my boss.', neden: 'Köprüyü attın, {is} kaldı. İkisi birlikte gelir, birlikte gider.' },
        { yanlis: 'a letter writing in 1920', dogru: 'a letter written in 1920', neden: 'Mektup yazmaz. “Yazılmış”: üçüncü biçim. {-ing} yapan için.' },
        { yanlis: 'There’s somebody waits for you.', dogru: 'There’s somebody waiting for you.', neden: '“Seni bekleyen biri var”da tek asıl fiil {There’s}. İkincisi {-ing} kılığına girer.' },
        { yanlis: 'I’ve got a cat its name is Thursday.', dogru: 'I’ve got a cat called Thursday.', neden: '“Adı Perşembe olan” için uzun yola gerek yok: {called}.' },
        { yanlis: 'the people live upstairs', dogru: 'the people living upstairs', neden: '“Oturan insanlar”daki “-an” kaybolmuş. Köprü yoksa {-ing} şart.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'There’s a man standing on your car.', durum: 'Sam pencereden bakıyor, sesi tuhaf çıktı. Ne dedi?', secenekTr: true,
        secenek: ['Arabanın üstünde duran bir adam var.', ['Arabanın yanında duran bir adam var.', '{on your car}: üstünde. Yanında {next to} olurdu.'], ['Bir adam arabanı durdurmuş.', '{standing} “ayakta durmak”. Durdurmak {stop}.']],
        tr: 'Arabanın üstünde dikilen bir adam var.', neden: '{a man standing} = {a man who is standing}: “duran bir adam”.', ipucu: ['{standing}: adam ne yapıyor?', '{on} nerede olduğunu söylüyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Düğünde pastanın başında tek başına bir çocuk, elleri krema.', cumle: 'The boy ___ the cake isn’t a guest. Who is he?',
        secenek: ['eating', ['eaten', '{eaten} “yenmiş” demek. Çocuk yiyor: {eating}.'], ['is eating', 'Köprü yoksa {is} de olmaz: {the boy eating the cake isn’t ...}']],
        tr: 'Pastayı yiyen çocuk davetli değil. Kim o?', neden: 'Yapan için {-ing}: “yi-yen çocuk”. Asıl fiil {isn’t}.', ipucu: ['Çocuk yiyor mu, yeniyor mu?', 'Cümlenin asıl fiili ileride: {isn’t}.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'write', fiil: 'write', durum: 'Tavan arasında eski bir kutu. İçinde sararmış bir zarf, üstünde 1931.', cumle: 'Look! It’s a love letter ___ in 1931!', cevap: ['written', 'that was written', 'which was written'],
        tani: { writing: 'Mektup yazmaz, yazılır: {written}.', wrote: 'Geçmiş biçim değil üçüncü biçim: {written}.', 'was written': 'Köprü yoksa {was} da düşer: {a letter written}.', 'who was written': 'Mektup eşya: {that was written} ya da kısaca {written}.' },
        tr: 'Bak! 1931’de yazılmış bir aşk mektubu!', neden: '“Yazılmış mektup”: başına iş gelen için üçüncü biçim.', ipucu: ['Mektup mu yazıyor, biri mektubu mu yazmış?', '{write, wrote, ...}: üçüncüsü ne?'] },
      { id: 'n4', tur: 'diz', durum: 'Ece kapıdan başını uzattı, elinde telefon var.', tr: 'Aşağıda seni bekleyen biri var.', parca: ['There’s', 'somebody', 'waiting', 'for you', 'downstairs.'], sahte: ['waits', 'is'],
        neden: 'Asıl fiil {There’s}. İkinci fiil {-ing} olur.', ipucu: ['“Bekle-yen biri”: hangi biçim?', 'Cümlede bir {is} zaten var: {There’s}.'] },
      { id: 'n5', tur: 'sec', durum: 'Otelde manzaraya bakıyorsun. Aşağıda minik bir kasaba, dört yanı tepe.', cumle: 'It’s a pretty little town ___ by mountains.',
        secenek: ['surrounded', ['surrounding', 'Kasaba çevrelemiyor, dağlar onu çevreliyor: {surrounded by}.'], ['surrounds', 'Köprü yok, ikinci fiil çekilmez: {surrounded by}.']],
        tr: 'Dağlarla çevrili şirin bir kasaba.', neden: '“Çevrili”: kasabanın başına gelen iş. {by} yapanı söylüyor.', ipucu: ['{by} sana kimin yaptığını söylüyor: dağlar.', 'Kasaba yapan mı, yapılan mı?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'call', fiil: 'call', durum: 'Yeni köpeğini tanıtıyorsun. Çocuklar gülmekten kırılıyor.', cumle: 'I’ve got a dog ___ Professor.', cevap: ['called', 'that’s called', 'who’s called'],
        tani: { calling: 'Köpek seslenmiyor, ona öyle deniyor: {called}.', calls: 'Köprü yok, ikinci fiil çekilmez: {called}.', 'is called': 'Köprü yoksa {is} de düşer: {a dog called}.', named: 'Olur. Burada {call} fiiliyle: {called}.' },
        tr: 'Profesör adında bir köpeğim var.', neden: '{called} + ad: “adında”. Kısacık ve çok sık.', ipucu: ['“Adında”: ona ne deniyor?', 'Köpek yapan mı, ona yapılan mı?'] },
      { id: 'n7', tur: 'sec', durum: 'Tencereye baktın, dibi görünüyor. Kapıda iki aç misafir var.', cumle: 'Oh no! There’s no soup ___!',
        secenek: ['left', ['leaving', 'Çorba bir yere gitmiyor, kalmamış: {left}.'], ['stayed', '“Kalmak” burada artmak anlamında: {left}.']],
        tr: 'Eyvah! Hiç çorba kalmamış!', neden: 'Tencerede bir şey kalmadı. {left} “geriye kalan” demek ve cümlenin sonunda durur.', ipucu: ['“Kalan, artan” için kısacık bir kelime.', '{Is there any tea left?} nasıl kuruluyor?'] },
      { id: 'n8', tur: 'diz', durum: 'Kalabalık bir fuar. Müdürün kim olduğunu soruyorlar.', tr: 'Kapının yanında duran kadın müdür.', parca: ['The woman', 'standing', 'by the door', 'is', 'the manager.'], sahte: ['stands', 'who'],
        neden: 'Tarif ortada: {standing by the door}. Asıl fiil {is}.', ipucu: ['Tarif kadının hemen arkasına gelir.', '“Dur-an kadın”: {-ing}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'sit', fiil: 'sit', durum: 'Trende yer arıyorsun. Pencerenin yanındaki adamın kucağında kocaman bir kaktüs var.', diyalog: [['Nora', 'Which man?'], ['Sen', 'The one ___ next to the window. Don’t hug him.']], cevap: ['sitting', 'who’s sitting', 'that’s sitting'],
        tani: { sits: 'Köprü yok, ikinci fiil {-ing} olur: {the one sitting}.', 'is sitting': 'Köprü yoksa {is} de düşer: {the one sitting}.', sat: 'Şu an orada oturuyor: {sitting}.', siting: '{t} ikizleşir: {sitting}.' },
        tr: 'Pencerenin yanında oturan. Ona sarılma.', neden: '“Oturan adam” derken “-an” ekini {-ing} taşır. {who’s} düşse de anlam aynı kalır.', ipucu: ['“Otur-an”: köprüyü atıyorsun, geriye hangi biçim kalır?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki komşu balkondan sokağa bakıyor. Aşağıda koşan adamlar ve köpekler var.', diyalog: [['Ali', 'The man following the dog is my cousin.'], ['Mina', 'The man followed by the dog is my cousin.']],
        secenek: ['Ali’nin kuzeni köpeğin peşinde, Mina’nın kuzeninin peşinde köpek var.', ['Mina’nın kuzeni köpeğin peşinde, Ali’nin kuzeninin peşinde köpek var.', '{following}: takip eden adam. Bunu söyleyen Ali.'], ['İkisinin kuzeni de köpekten kaçıyor.', 'Ali’nin kuzeni takip ediyor: {following the dog}.']],
        tr: 'Ali: Köpeği takip eden adam kuzenim. Mina: Köpeğin takip ettiği adam kuzenim.', neden: '{following}: işi yapan. {followed by}: iş başına gelen.', ipucu: ['Kim önde koşuyor, kim arkada?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'steal', fiil: 'steal', durum: 'Karakol. Polis bisiklet fotoğraflarını önüne sıraladı.', diyalog: [['Polis', 'Is one of these yours?'], ['Sen', 'Yes! That’s the bike ___ from my garden!']], cevap: ['stolen', 'that was stolen', 'which was stolen'],
        tani: { stealing: 'Bisiklet çalmadı, çalındı: {stolen}.', stole: 'Geçmiş biçim değil üçüncü biçim: {stolen}.', 'was stolen': 'Köprü yoksa {was} da düşer: {the bike stolen}.', stealed: 'Düzensiz fiil: {steal, stole, stolen}.' },
        tr: 'Evet! Bahçemden çalınan bisiklet o!', neden: '“Çalınan”: başına iş gelen, üçüncü biçim {stolen}.', ipucu: ['Bisiklet mi çaldı, bisikleti mi çaldılar?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora fotoğrafını çektiği kalabalık bir meydanı sana gösteriyor. Kim ne yapıyor, neler neyle kaplı, ne kalmış? Birlikte anlatın.', diyalog: [['Nora', 'Look how busy it was! Can you see the monkey?'], ['Sen', '...']],
        olcut: ['En az üç {isim + -ing}.', 'En az bir {isim + üçüncü biçim}.', 'Bir {There’s / There are ... -ing}.'], ornek: 'Yes! The monkey sitting on the clock has somebody’s hat. There’s a man running after it, and there are three children laughing. The cafe painted yellow must be new. I love the old woman selling balloons. There aren’t many left! And who’s the boy called Max? His name’s on every balloon.' },
      { id: 'o5', tur: 'sec', durum: 'Müze. Rehber camın arkasındaki tabloya dönüyor.', diyalog: [['Rehber', 'This is a picture ___ by a six-year-old.'], ['Ece', 'Really? It’s better than mine.']],
        secenek: ['painted', ['painting', 'Resim yapmaz, yapılır: {painted by}.'], ['was painted', 'Köprü yoksa {was} da düşer: {a picture painted by}.']],
        tr: 'Bu, altı yaşında bir çocuğun yaptığı bir resim.', neden: '{by} yapanı söylüyor, resim yapılan: üçüncü biçim.', ipucu: ['{by a six-year-old}: yapan kim? Resim ne oluyor?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'try', fiil: 'there / be / somebody / try', durum: 'Gece yarısı. Kapı kolu yavaşça iniyor, kalkıyor, iniyor.', diyalog: [['Sam', 'What’s that noise?'], ['Sen', 'Shh! ___ to open the door!']], cevap: ['There’s somebody trying', 'There’s someone trying'],
        tani: { 'there is somebody tries': 'İkinci fiil {-ing} olur: {There’s somebody trying}.', 'there is somebody is trying': 'İkinci {is} fazla: {There’s somebody trying}.', 'somebody is trying': 'Bu da olur. Burada {There’s} ile kuruyoruz: {There’s somebody trying}.', 'there is somebody try': 'İkinci fiil {-ing} olur: {trying}.' },
        tr: 'Şşş! Kapıyı açmaya çalışan biri var!', neden: '“Kapıyı açmaya çalışan biri var” diyorsun. Var olanı {there’s} söyler, ne yaptığını {-ing}.', ipucu: ['{There’s} bir {is} taşıyor. İkinci fiil hangi kılıkta?'] },
      { id: 'o7', tur: 'diz', durum: 'Kerem dükkân vitrininin önünde durdu, etiketleri okuyor.', tr: 'Burada satılan her şey elde yapılmış.', parca: ['Everything', 'sold here', 'is made', 'by hand.'], sahte: ['selling here', 'is sold here'],
        neden: '“Satılan her şey”: {everything (that is) sold here}. Asıl fiil {is made}.', ipucu: ['Eşya satar mı, satılır mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Donmuş bir an: bütün şehir bir saniyeliğine durdu, yalnız sen hareket edebiliyorsun. Sokakta yürü, gördüğün herkesi ve her şeyi tarif et.',
        olcut: ['En az üç {isim + -ing}, köprüsüz.', 'En az iki {isim + üçüncü biçim}.', 'Bir {There’s ... left} ya da {There’s somebody -ing}.'], ornek: 'Everything stopped at noon. I walked past a man drinking coffee, but the coffee was in the air. A dog chasing a ball had all four feet off the ground. There was a woman shouting at a taxi, and her mouth was a perfect circle. I read a letter dropped by a postman. It was about cheese. The cake carried by two waiters was already falling, so I moved a table under it. There was one second left. I took a balloon from a child called Ada, tied it to her wrist, and time began again.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Kalabalık bir aile fotoğrafını telefonda anlat. Kim ne yaparken yakalanmış, nerede çekilmiş, arkadaki şeyler kimden kalmış?', kariyer: 'İş yerinin bir fotoğrafını yeni gelen birine telefonda anlat. Kim ne yapıyor, ne nerede yapılmış, kimin adı ne?',
        olcut: ['En az üç kişi {-ing} ile.', 'En az iki eşya üçüncü biçimle: {made in, given by}.', 'Bir {called}.'], ornek: 'This is a photo taken last summer. The man holding the fish is our manager. The fish isn’t real. The woman laughing behind him is Ece, and the boy hiding under the desk is her son. You can see a clock made by our first customer. It’s never been right. There’s a plant called George in the corner. Please water him.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Kayıp eşyalar müzesinin açılış gecesi. Etiketleri yaz: nerede bulunmuş, kim tarafından unutulmuş, neyle yapılmış?',
        olcut: ['En az dört etiket üçüncü biçimle: {found, left, lost, made}.', 'Bir {-ing}: {a hat waiting for its owner}.', 'Köprü ve {be} birlikte düştü.'], ornek: 'Number one: a tooth found in an apple. Number two: a love letter left on a bus by a man called Orhan. Number three: a hat waiting for its owner since 1987. Number four: an umbrella broken by one angry wind. Number five: a song written on a napkin, with no ending. Nobody has come back for any of them, but the hat is still hoping.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Etiketlerde {Made in ...}, haberlerde {a man wanted by ...}, tabelalarda {seats reserved for ...} yazar. Üç örnek bul ya da hatırla. Neresi düşmüş?',
        olcut: ['Gerçek örnekler yakaladım.', 'Düşen köprüyü yerine koydum.', 'Kendi tabelamı yazdım.'], ornek: 'On my bag I read: Made in Bursa. The full sentence is: It was made in Bursa. On the bus there’s a sign: Seats reserved for old people. “That are” is missing. The news says: Man hiding in tree saves cat. “Who is” is missing. My sign: Cakes left on this table will be eaten.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The noise ___ from the kitchen is only my brother.', secenek: ['coming', ['comes', 'Köprü yok, ikinci fiil {-ing} olur: {the noise coming}.'], ['is coming', 'Köprü yoksa {is} de düşer: {the noise coming}.']], tr: 'Mutfaktan gelen gürültü yalnızca kardeşim.', neden: '“Gel-en gürültü”: {-ing}. Asıl fiil {is only my brother}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'make', fiil: 'make', cumle: 'She wore a dress ___ of old curtains.', cevap: ['made', 'that was made', 'which was made'], tani: { making: 'Elbise yapmaz, yapılır: {made of}.', 'was made': 'Köprü yoksa {was} da düşer: {a dress made of}.', maked: 'Düzensiz fiil: {make, made, made}.' }, tr: 'Eski perdelerden yapılmış bir elbise giymişti.', neden: '{made of}: neyden yapılmış?' },
      { id: 'h3', tur: 'sec', cumle: 'How many days are there ___ until your birthday?', secenek: ['left', ['leaving', 'Günler bir yere gitmiyor, kalıyor: {left}.'], ['rest', '{rest} bir isim: “geri kalan”. Burada {left}.']], tr: 'Doğum gününe kaç gün kaldı?', neden: '{... left}: “kalan”. Soruda da aynı yerde.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'live', fiil: 'live', cumle: 'The family ___ next door have eleven clocks.', cevap: ['living', 'who live', 'that live'], tani: { live: 'İkinci fiil köprüsüz çekilmez: {the family living next door}.', lives: 'İkinci fiil köprüsüz çekilmez: {the family living next door}.', 'are living': 'Köprü yoksa {are} da düşer: {living}.', lived: 'Hâlâ oradalar: {living}.' }, tr: 'Yan dairede oturan ailenin on bir saati var.', neden: '{who live next door} → {living next door}.' },
      { id: 'h5', tur: 'sec', cumle: 'The people ___ in the lift were rescued after an hour.', secenek: ['trapped', ['trapping', 'Onlar kapatmadı, kapalı kaldı: {trapped}.'], ['were trapped', 'Köprü yoksa {were} de düşer: {the people trapped}.']], tr: 'Asansörde kalan insanlar bir saat sonra kurtarıldı.', neden: 'Başına iş gelen: üçüncü biçim {trapped}. Asıl fiil {were rescued}.' },
      { id: 'h6', tur: 'diz', tr: 'Şu şarkıyı söyleyen adamı tanıyor musun?', parca: ['Do you know', 'the man', 'singing', 'that song?'], sahte: ['sings', 'sung'], neden: '“Söyle-yen adam”: {the man (who’s) singing}.' }
    ],

    uret: [
      function () {
        var o = al(EE);
        return { tur: 'sec', cumle: o[0] + '___' + o[4], secenek: [o[1], [o[2], o[3]], [(/people|shoes/.test(o[0]) ? 'are ' : 'is ') + o[1], 'Köprü yoksa {be} de düşer: {' + o[1] + '}.']], tr: o[5], neden: /ing$/.test(o[1]) ? 'İşi yapan: {-ing}, “-en, -an”.' : 'Başına iş gelen: üçüncü biçim, “-ilen, -ilmiş”.' };
      },
      function () {
        var o = R.sec(KISA), t = {};
        t[o[4]] = o[5];
        return { tur: 'yaz', zaman: 'kalip', kok: o[3], fiil: 'kısalt: ' + o[1], tani: t, cumle: o[0] + '___' + o[6], cevap: [o[2]], tr: o[7], neden: 'Köprü ve {be} düşer: {' + o[2] + '}.' };
      },
      function () {
        var o = R.sec(THERE);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{there + be} + isim + ' + (o[1] === 'left' ? '{left}: “kalmış”.' : '{-ing}: “... -en biri, bir şey var”.') };
      }
    ]
  });
})();
