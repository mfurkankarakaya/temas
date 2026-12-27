/* Ünite 129: isim + edat (reason for, cause of, damage to, increase in) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] isim + edat */
  var G1 = {
    gunluk: [['What’s the answer ___ this question?', 'to', 'of', 'Cevap soruya yönelir: {to}.', 'for', '{answer} arkasında {to}.', 'Bu sorunun cevabı ne?'], ['I love this photo ___ your grandmother on a motorbike!', 'of', 'to', 'Fotoğrafın içinde kim var? {of}.', 'at', '{at} yer söyler. Fotoğrafın içindeki kişi: {of}.', 'Ninenin motosikletteki bu fotoğrafına bayılıyorum!'], ['Thanks for the invitation ___ your birthday.', 'to', 'for', '{invitation to} + etkinlik.', 'of', '{invitation to} + etkinlik.', 'Doğum gününe davetin için teşekkürler.'], ['The dog did a lot of damage ___ the sofa.', 'to', 'of', 'Zarar bir şeye gelir: {damage to}.', 'in', 'Zarar bir şeye gelir: {damage to}.', 'Köpek koltuğa çok zarar verdi.']],
    kariyer: [['There’s been an increase ___ online orders.', 'in', 'of', 'Artışın nerede olduğu {in} ile.', 'to', '{increase in} + artan şey.', 'İnternet siparişlerinde artış oldu.'], ['Can you explain the reason ___ the delay?', 'for', 'of', '{of} isteyen {cause}. {reason} {for} alır.', 'to', '{reason to} + fiil. İsimden önce {for}.', 'Gecikmenin nedenini açıklar mısınız?'], ['There’s no demand ___ paper maps now.', 'for', 'of', 'Talep {for} alır.', 'to', 'Talep {for} alır.', 'Artık kâğıt haritaya talep yok.'], ['Our relationship ___ the new client is excellent.', 'with', 'for', 'Bağ iki uçlu: {relationship with}.', 'of', '{relationship with somebody}.', 'Yeni müşteriyle ilişkimiz mükemmel.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] isim ve edatını yaz */
  var G2 = [['Good sleep is the ___ a good day.', 'key', ['key to'], 'key of', 'Anahtar bir şeye yönelir: {key to}.', 'İyi uyku iyi bir günün anahtarıdır.'], ['The police are looking for the ___ the accident.', 'cause', ['cause of'], 'cause for', '{cause} {of} alır, {for} isteyen {reason}.', 'Polis kazanın nedenini araştırıyor.'], ['What was her ___ the news?', 'reaction', ['reaction to'], 'reaction of', 'Tepki bir şeye verilir: {reaction to}.', 'Habere tepkisi ne oldu?'], ['There was a sudden ___ temperature.', 'fall', ['fall in'], 'fall of', 'Düşüş nerede? {fall in}.', 'Sıcaklıkta ani bir düşüş oldu.'], ['There’s no ___ shouting. I’m right here!', 'need', ['need for'], 'need of', 'İhtiyaç {for} alır: {need for}.', 'Bağırmaya gerek yok. Buradayım!']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] karışan çiftler */
  var G3 = [['What’s the difference ___ a crocodile and an alligator?', 'between', 'of', 'İki şey varsa {between}.', 'from', '{different from}, ama {difference between}.', 'Timsah ile aligatör arasındaki fark ne?'], ['He’s got a very strange attitude ___ money.', 'to', 'of', 'Tutum bir şeye karşı: {to} ya da {towards}.', 'at', 'Tutum bir şeye karşı: {attitude to}.', 'Paraya karşı çok garip bir tutumu var.'], ['We need a solution ___ the parking problem.', 'to', 'with', 'Çözüm soruna yönelir: {solution to}.', 'in', 'Çözüm soruna yönelir: {to}.', 'Park sorununa bir çözüm lazım.'], ['Are you still in contact ___ Nora?', 'with', 'to', 'Bağ iki uçlu: {contact with}.', 'of', 'Bağ iki uçlu: {contact with}.', 'Nora ile hâlâ görüşüyor musun?']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 129,
    slogan: 'Gecikmenin nedeni, partiye davet',
    kesif: {
      tur: 'sinif',
      giris: 'Türkçede ilk kelime {-in} eki alır: gecikme**nin** nedeni, sorun**un** çözümü. İngilizcede her isim kendi edatını seçer. Bu isimler hangisini cebinde taşıyor?',
      soru: 'Hangi edatı taşıyor?',
      etiketler: [['for', 'for'], ['of', 'of'], ['to', 'to']],
      maddeler: [
        { f: 'a reason ... the delay', tr: 'Niye geç kaldın? Bir gerekçe ver.', k: 'for', cumle: 'There’s a good reason for the delay.', ipucu: '“Gecikme için bir neden” diye düşün.' },
        { f: 'the cause ... the fire', tr: 'Yangını ne başlattı? İtfaiye bakıyor.', k: 'of', cumle: 'Nobody knows the cause of the fire.', ipucu: 'Yangının kaynağı: tam bir “-in” ilişkisi.' },
        { f: 'an invitation ... the party', tr: 'Zarf, simli kâğıt, bir saat.', k: 'to', cumle: 'I got an invitation to the party.', ipucu: 'Partiye çağrı: bir yön var.' },
        { f: 'a photo ... my cat', tr: 'Telefonunda dört yüz tane var.', k: 'of', cumle: 'Do you want to see a photo of my cat?', ipucu: 'Fotoğrafta kim var?' },
        { f: 'the answer ... your question', tr: 'Soru sende, cevap bende.', k: 'to', cumle: 'I know the answer to your question.', ipucu: 'Cevap soruya gider.' },
        { f: 'a need ... more teachers', tr: 'Sınıflar dolu, okul arıyor.', k: 'for', cumle: 'There’s a need for more teachers.', ipucu: 'Bir şeye doğru istek, ihtiyaç.' }
      ],
      sonuc: '{for}: istek ve gerekçe ({reason, need, demand}). {of}: parça, kaynak, resim ({cause, photo, advantage}). {to}: yöneldiği şey ({answer, solution, key, invitation, damage}). Artış ve düşüş {in}, ilişki {with} ya da {between}.'
    },
    ogren: {
      sezdir: '“Kapının anahtarı.” Bunu {the key of the door} diye kurmak çok doğal gelir, çünkü Türkçede her şey “-in”. İngilizcede anahtar kapıya yönelir: {the key to the door}. Çözüm soruna, cevap soruya, davet partiye. Yönü görürsen {to} kendiliğinden gelir.',
      mantik: [
        'Ayırt eden soru: **İsim nereye bakıyor?** Karşısındaki şeye yöneliyorsa {to}: anahtar kapıya, cevap soruya. Bir gerekçe ya da istek taşıyorsa {for}. Kaynağını ya da kime, neye ait olduğunu söylüyorsa {of}. Artan ya da azalan şeyi söylüyorsa {in}.',
        '{for}: {a reason for, a need for, a demand for}. {of}: {the cause of, a photo of, a map of, an advantage of}. {to}: {the answer to, the solution to, the key to, an invitation to, damage to, a reaction to}. {in}: {an increase in, a rise in, a fall in}.',
        'İki kişi ya da iki şey varsa {between}: {the difference between tea and coffee, the relationship between them}. Birini öbürüne bağlıyorsan {with}: {my relationship with my brother, contact with aliens}. Yarar sayarken {the advantage of living here}, ama {There’s an advantage in doing it.}'
      ],
      kurulum: [
        ['Gerekçe, istek', 'a reason for the delay', 'reason, need, demand + for'],
        ['Kaynak, resim', 'the cause of the problem', 'cause, photo, map + of'],
        ['Yöneldiği şey', 'a solution to the problem', 'answer, key, damage + to'],
        ['Artış, düşüş', 'an increase in prices', 'rise, fall, increase + in'],
        ['Bağ', 'a relationship with him', 'with / between']
      ],
      kullanim: [
        { ad: 'Neden, niçin?', ac: '{reason for} ama {cause of}. İkisi de “neden”, edatları ayrı.', gunluk: [['What was the reason for the noise?', 'Gürültünün nedeni neydi?']], kariyer: [['They found the cause of the problem.', 'Sorunun kaynağını buldular.']] },
        { ad: 'Cevap, çözüm, anahtar', ac: 'Bir şeye yönelir: {to}.', gunluk: [['Where’s the key to the garage?', 'Garajın anahtarı nerede?']], kariyer: [['We need a solution to this problem.', 'Bu soruna bir çözüm lazım.']] },
        { ad: 'Artış ve düşüş', ac: 'Neyde artış var? {in}.', gunluk: [['There was a big rise in the price of bread.', 'Ekmek fiyatında büyük bir artış oldu.']], kariyer: [['There’s been an increase in sales.', 'Satışlarda bir artış görüyoruz.']] },
        { ad: 'Fotoğraf, harita, plan', ac: 'İçinde ne var? {of}.', gunluk: [['Have you got a map of the city?', 'Sende şehrin haritası var mı?']], kariyer: [['Here’s a photo of the new office.', 'İşte yeni ofisin bir fotoğrafı.']] },
        { ad: 'İlişki ve fark', ac: 'İki uç arasında {between}, birinden öbürüne {with}.', gunluk: [['I’ve got a good relationship with my aunt.', 'Teyzemle aram iyi.']], kariyer: [['What’s the difference between the two plans?', 'İki plan arasındaki fark ne?']] }
      ],
      yazim: [
        ['a reason why', 'Arkaya cümle gelecekse for değil why: the reason why I’m late.'],
        ['attitude to / towards', 'İkisi de olur: his attitude to work, his attitude towards work.']
      ],
      tuzaklar: [
        { yanlis: 'There was an increase of the price.', dogru: 'There was an increase in the price.', neden: '“Fiyatın artışı” {of} çağırır. Artışın nerede olduğu {in} ile: {an increase in the price}.' },
        { yanlis: 'I don’t know the answer of this question.', dogru: 'I don’t know the answer to this question.', neden: 'Cevap soruya gider: {the answer to}. {solution to, key to} de aynı yönde.' },
        { yanlis: 'The storm did a lot of damage of the roof.', dogru: 'The storm did a lot of damage to the roof.', neden: 'Zarar çatıya geldi: {damage to}. {damage} sayılmaz, {-s} de almaz.' },
        { yanlis: 'What’s the reason of your visit?', dogru: 'What’s the reason for your visit?', neden: '“Sebebi” {of} gibi durur. {reason} ise {for} ister; {of} isteyen {cause}.' },
        { yanlis: 'I’ve lost contact to my old friends.', dogru: 'I’ve lost contact with my old friends.', neden: 'Bağ iki yönlü: {contact with, a relationship with}. Tek yönlü {to} değil.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Sam posta kutusundan altın yaldızlı bir zarf çıkardı. Ne diyor?', dinle: 'Look! I’ve got an invitation to a wedding!',
        secenek: ['Bir düğüne davet almış.', ['Birini kendi düğününe davet ediyor.', '{I’ve got}: davet ona gelmiş. Kendi düğünü olsa {my wedding} derdi.'], ['Düğünden bir hediye almış.', 'Hediye {present}. {invitation to}: bir yere çağrı.']],
        tr: 'Bak! Bir düğüne davet almışım!', neden: '{an invitation to} + etkinlik: “-e davet”. {welcome to} gibi.', ipucu: ['Zarf kimden kime gelmiş?', '{to} partiye, düğüne doğru gösterir.'] },
      { id: 'n2', tur: 'sec', durum: 'Müfettiş kapıdan bakıyor. Mutfak duman içinde, Ali kaşıkla duruyor.', cumle: 'What was the cause ___ the explosion?',
        secenek: ['of', ['for', '{for} isteyen {reason}. {cause} ise {of} alır.'], ['to', '{cause} arkasında {of} gelir: patlamanın kaynağı.']],
        tr: 'Patlamanın nedeni neydi?', neden: '{the cause of} + olay. {reason} olsaydı {for} derdik.', ipucu: ['Patlama**nın** kaynağı.', '{cause} ile {reason} farklı edat taşır.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'reason', fiil: 'reason / this call', durum: 'Nora gece üçte aradı. Sesinde uyku yok, heyecan var.', cumle: 'Is there a good ___ this call?', cevap: ['reason for'],
        tani: { 'reason of': '{of} isteyen {cause}. {reason} ise {for} alır.', 'reason to': '{reason to} + fiil: {a reason to call}. İsimden önce {for}.', 'reason': 'İsimden önce edat gerekir: {reason for this call}.' },
        tr: 'Bu aramanın iyi bir nedeni var mı?', neden: '{reason for} + isim. Arkasına fiil gelirse {reason to call}.', ipucu: ['{need, demand, reason} aynı aileden.', '{cause} değil, {reason}: edatı da başka.'] },
      { id: 'n4', tur: 'diz', durum: 'Bakkal etiketi değiştirdi, sen gözlerini ovuşturuyorsun.', tr: 'Peynir fiyatında büyük bir artış var.', parca: ['There’s been', 'a big increase', 'in', 'the price of cheese.'], sahte: ['of', 'to'],
        neden: 'Artışın nerede olduğu {in} ile: {an increase in}.', ipucu: ['Artış nerede? “Fiyat-**ta**.”', '{rise, fall, increase} hepsi aynı edatı alır.'] },
      { id: 'n5', tur: 'sec', durum: 'Arabanı geri getiren Kerem yere bakıyor. Kapı biraz ezik.', cumle: 'I’m sorry about the damage ___ your car.',
        secenek: ['to', ['of', '“Arabanın hasarı” deriz. İngilizcede zarar arabaya gelir: {to}.'], ['for', 'Zarar bir şeye gelir: {damage to}.']],
        tr: 'Arabandaki hasar için üzgünüm.', neden: '{damage to}: zarar bir şeye yönelir. Sayılmayan isim.', ipucu: ['Zarar kime, neye geldi?', '{answer, key, solution} ile aynı aile.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'solution', fiil: 'solution / this problem', durum: 'Dedektif masaya bir kâğıt koydu. Üzerinde kahve lekesi var.', cumle: 'I’ve found the ___ this problem!', cevap: ['solution to'],
        tani: { 'solution of': 'Çözüm soruna yönelir: {solution to}.', 'solution for': 'Buna da rastlarsın. En yaygın kalıp {solution to}.', 'solution': 'Edat gerekir: {solution to this problem}.' },
        tr: 'Bu sorunun çözümünü buldum!', neden: '{solution to, answer to, key to}: hepsi {to} ailesinden.', ipucu: ['Cevap soruya, çözüm soruna gider.', '{answer} hangi edatı alıyordu?'] },
      { id: 'n7', tur: 'sec', durum: 'Ece telefonunu uzatıyor. Ekranda tüylü, kızgın bir şey var.', cumle: 'Is this a photo ___ your boss or your cat?',
        secenek: ['of', ['at', '{at} yer ya da hedef söyler. Fotoğrafın içindeki kim? {of}.'], ['to', 'Fotoğrafın içinde kim olduğu {of} ile: {a photo of}.']],
        tr: 'Bu patronunun mu, kedinin mi fotoğrafı?', neden: '{a photo of, a picture of, a map of}: içinde ne var?', ipucu: ['Fotoğrafın içine bakıyorsun.', 'Çeken kişi olsaydı {by} derdik.'] },
      { id: 'n8', tur: 'diz', durum: 'İki ikiz kardeş yan yana. Öğretmen gözlerini kısıyor.', tr: 'Aralarındaki farkı göremiyorum.', parca: ['I can’t see', 'the difference', 'between', 'them.'], sahte: ['of', 'with'],
        neden: 'İki kişi arasında bir fark arıyorsun. İki şeyin arası {between} ister.', ipucu: ['Kaç kişi var? İki.', '“Aralarındaki” kelimesinin İngilizcesi zaten bir edat.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'reaction', fiil: 'reaction / it', durum: 'Doktor muayene sonucuna bakıyor. Sen parmaklarını saydın, on tane.', diyalog: [['Doktor', 'Are you taking anything?'], ['Sen', 'Yes, but I had a bad ___ it.']], cevap: ['reaction to'],
        tani: { 'reaction of': 'Tepki bir şeye verilir: {reaction to}.', 'reaction for': 'Tepki bir şeye verilir: {reaction to}.', 'reaction from': 'Tepki bir şeye verilir: {reaction to}.' },
        tr: 'Evet, ama ona kötü tepki verdim.', neden: '{a reaction to}: bir şeye tepki. {answer to} ile aynı yönde.', ipucu: ['Tepki neye verildi?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Aynı yangını iki kişi soruyor: biri itfaiyeci, biri sigortacı.', diyalog: [['Kerem', 'What was the cause of the fire?'], ['Nora', 'What was the reason for the fire?']],
        secenek: ['Kerem yangını neyin başlattığını, Nora birinin gerekçesini soruyor.', ['Nora yangını neyin başlattığını, Kerem birinin gerekçesini soruyor.', '{cause}: başlatan şey, kıvılcım, kablo. Bunu soran Kerem.'], ['İkisi de yangının ne zaman çıktığını soruyor.', 'Zaman sorusu {when} ile olurdu. İkisi de “neden” diyor.']],
        tr: 'Kerem: Yangına ne yol açtı? Nora: Yangının gerekçesi neydi?', neden: '{cause of}: ne yaptı? {reason for}: niçin yapıldı, nasıl açıklanır?', ipucu: ['Hangisi kabloya, hangisi insana bakıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'advantage', fiil: 'the / advantages / living', durum: 'Emlakçı minicik daireyi övüyor. Pencereden çöp tenekesi görünüyor.', diyalog: [['Sen', 'It’s very small.'], ['Emlakçı', 'Yes, but think about the ___ living here!']], cevap: ['advantages of'],
        tani: { 'advantage of': 'Birden çok iyi yanı var: {advantages of}.', 'advantages for': '{the advantages of} + isim ya da {-ing}.', 'advantages to': 'Duyulur, ama en yaygını {the advantages of}.', 'advantages in': '{the advantages of living}: kalıp {of} ile.' },
        tr: 'Evet, ama burada yaşamanın avantajlarını düşünün!', neden: '{the advantage of} + {-ing}: “-menin avantajı”.', ipucu: ['Çoğul söylüyor. Arkada {-ing} var: hangi edat?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora şehrindeki bir sorunu merak ediyor. Nedeni ne, zararı ne, çözümü ne? Anlat, biraz da abart.', diyalog: [['Nora', 'What’s the biggest problem in your town?'], ['Sen', '...']], 
        olcut: ['{the cause of} ya da {the reason for}.', 'Bir {increase in} ya da {damage to}.', 'Bir {solution to}.'], ornek: 'The big problem’s seagulls. There’s been an increase in seagulls since the fish market opened. Nobody knows the reason for their anger. They did a lot of damage to my uncle’s sandwich. He’s got a photo of the bird. The mayor’s looking for a solution to the problem. My idea’s simple: give them the sandwiches first.' },
      { id: 'o5', tur: 'sec', durum: 'Eski mahalle kahvesi. Yaşlı amca çayını karıştırıyor.', diyalog: [['Ali', 'Do you still see your brother?'], ['Amca', 'No, I’ve lost contact ___ him.']],
        secenek: ['with', ['to', 'Bağ iki yönlü bir iştir: {contact with}.'], ['of', '{contact} arkasında {with}: {contact with somebody}.']],
        tr: 'Hayır, onunla bağım koptu.', neden: 'Bağın iki ucu var: sen ve kardeşin. Karşılıklı bağlar {with} alır: {contact with, a relationship with}.', ipucu: ['Bağın öbür ucunda biri var.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'key', fiil: 'key / the kitchen', durum: 'Resepsiyonda anahtarlar karışmış. Misafir pijamayla bekliyor.', diyalog: [['Misafir', 'I can’t open my door.'], ['Görevli', 'Oh! That’s the ___ the kitchen.']], cevap: ['key to'],
        tani: { 'key of': 'Anahtar kapıya yönelir: {key to}.', 'key for': 'Buna da rastlarsın: {the key for the kitchen}. En yaygını {key to}.', 'key': 'Edat gerekir: {the key to the kitchen}.' },
        tr: 'Ah! O mutfağın anahtarı.', neden: '{the key to}: anahtar bir kapıya, bir çözüme gider.', ipucu: ['{answer to} ile aynı yön.'] },
      { id: 'o7', tur: 'diz', durum: 'Şirketin kahve makinesi bozuldu. Herkes şikâyet ediyor.', tr: 'Yeni bir makineye büyük bir talep var.', parca: ['There’s', 'a big demand', 'for', 'a new machine.'], sahte: ['of', 'to'],
        neden: 'Herkes yeni bir makine istiyor. İstenen şeyi {for} gösterir: {demand for, need for}.', ipucu: ['İstek, ihtiyaç, gerekçe: üçünün de edatı aynı.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir köyde bütün tavuklar bir gecede kayboldu. Köyün dedektifi olarak raporunu yaz.', 
        olcut: ['{the reason for} ve {the cause of} yerinde.', '{a photo of} ya da {a map of}.', '{the answer to, the solution to} ya da {the key to}.'], ornek: 'Everybody wants to know the reason for the silence. No chickens, no eggs! There was some damage to the door, but no blood. I found a photo of a fox in a blue scarf. I made a map of his steps. There was an increase in cake sales the same morning. The baker has a very good relationship with the fox! The answer to the mystery was in the cellar. Forty chickens were eating cake and laughing.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşının partiye gelememe nedenini anlatan komik bir mesajını cevapla.', kariyer: 'Patronuna bir sorunun kaynağını, zararını ve çözüm önerini yaz.', 
        olcut: ['{the reason for} ya da {the cause of}.', '{damage to} ya da {an increase in}.', '{a solution to} ya da {the advantage of}.'], ornek: 'Hello! We’ve found the cause of the strange smell. It was Kerem’s lunch from last year. There’s no damage to the fridge, but there’s been an increase in flies. The solution to the problem is simple: a new fridge and a new Kerem. The advantage of this plan is fresh air. I’m sending you a photo of the sandwich. Please don’t open it at lunchtime.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir anahtar ile bir harita konuşuyor. Kim daha önemli?', 
        olcut: ['Anahtar bir {the key to ...} söylüyor.', 'Harita bir {a map of ...} söylüyor.', 'Bir {the difference between} ya da {a relationship with}.'], ornek: 'Key: I’m the key to the treasure. Map: And I’m a map of the island. Without me, you’re just metal. Key: What’s the difference between us? Map: I know where, you know how. Key: Do you have a good relationship with the pirates? Map: They always fold me badly. Key: They put me in their mouths! Map: So the answer to your question is easy. I’m luckier.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Haberlerde {the reason for}, oyunlarda {the key to}, sitelerde {the answer to your question} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'İsmin edatını kendi cümlemde kullandım.', 'Kendi haber başlığımı yazdım.'], ornek: 'In a game there’s a sign: You need the key to the tower. The key goes with to. On a help page I read: Find the answer to your question here. The news says: A sharp rise in food prices. My own headline: Cat causes damage to the piano. The reason for the attack was a bad song.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'There’s been a big fall ___ the number of tourists.',  secenek: ['in', ['of', 'Düşüşün nerede olduğu: {a fall in}.'], ['to', '{a rise in, a fall in}: “-de artış, düşüş”.']],  tr: 'Turist sayısında büyük bir düşüş oldu.', neden: '{increase, rise, fall} + {in}. Neyin düştüğü {in} ile.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'map', fiil: 'map / the old town', cumle: 'Do you have a ___ the old town?', cevap: ['map of'],  tani: { 'map for': 'İçinde ne var? {a map of}.', 'map to': 'Hazineye götüren harita {map to} olabilir. Şehrin haritası: {map of}.', 'map': 'Edat gerekir: {a map of the old town}.' },  tr: 'Eski şehrin haritası var mı?', neden: '{a map of, a photo of, a plan of}: içinde ne olduğunu söyler.' },
      { id: 'h3', tur: 'sec', cumle: 'The advantage ___ this phone is that it floats!',  secenek: ['of', ['from', '{the advantage of} + isim: “-in avantajı”.'], ['for', '{the advantage of} kalıbı {of} ister.']],  tr: 'Bu telefonun avantajı suda yüzmesi!', neden: '{the advantage of, the cause of}: parça ve kaynak {of} ile.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'reason', fiil: 'reason / eating', cumle: 'Is there a ___ eating soup with a fork?', cevap: ['reason for'],  tani: { 'reason to': 'Arkada {-ing} var: {reason for eating}. {to} olsaydı yalın fiil gelirdi.', 'reason of': '{reason} {for} alır, {of} isteyen {cause}.', 'reason': 'Edat gerekir: {reason for}.' },  tr: 'Çorbayı çatalla içmenin bir nedeni var mı?', neden: '{reason for} + isim ya da {-ing}.' },
      { id: 'h5', tur: 'sec', cumle: 'The relationship ___ the two cats is complicated.',  secenek: ['between', ['from', 'İki uç varsa {between}: iki kedi arasında.'], ['to', 'İki uç varsa {between}.']],  tr: 'İki kedi arasındaki ilişki karışık.', neden: 'İki kişi, iki şey: {between}. Tek uçsa {with}.' },
      { id: 'h6', tur: 'diz', tr: 'Akşam yemeği davetin için teşekkürler.', parca: ['Thanks', 'for', 'your invitation', 'to dinner.'], sahte: ['of dinner.', 'from'],  neden: '{invitation to}: “-e davet”. {thanks for} da cebinde kalsın.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'İsmi edatıyla birlikte öğren: {reason for, cause of, answer to, increase in}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{to} ailesi: {answer, key, solution, damage, reaction, invitation}. {of}: {cause, photo, map, advantage}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Anlamca komşu iki isim ayrı edat taşıyabilir. Edat isme bağlı.' };
      }
    ]
  });
})();
