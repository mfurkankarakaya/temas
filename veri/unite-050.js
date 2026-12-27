/* Ünite 50: Sorular 2 (Do you know where ...?, I don’t know if ..., He asked me where ...) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [doğrudan soru, soru kelimesi, düz sıra, ters sıra sapması, TR, ikinci sapma, onun nedeni] */
  var EK = '{does} giderken {-s} fiile geri döner: ', YOK = 'Fiil eksik kalmış: ';
  var IC = {
    gunluk: [['Where is the station?', 'where', 'the station is', 'is the station', 'İstasyon nerede?', 'the station', YOK], ['What time does the film start?', 'what time', 'the film starts', 'does the film start', 'Film kaçta başlıyor?', 'the film start', EK], ['Why is Ece angry?', 'why', 'Ece is angry', 'is Ece angry', 'Ece neden kızgın?', 'Ece angry', YOK], ['Where does Kerem keep the scissors?', 'where', 'Kerem keeps the scissors', 'does Kerem keep the scissors', 'Kerem makası nerede tutuyor?', 'Kerem keep the scissors', EK]],
    kariyer: [['Where is the manager?', 'where', 'the manager is', 'is the manager', 'Müdür nerede?', 'the manager', YOK], ['How much does this ticket cost?', 'how much', 'this ticket costs', 'does this ticket cost', 'Bu bilet ne kadar?', 'this ticket cost', EK], ['When does the shop open?', 'when', 'the shop opens', 'does the shop open', 'Dükkân kaçta açılıyor?', 'the shop open', EK], ['Why did the client leave?', 'why', 'the client left', 'did the client leave', 'Müşteri neden gitti?', 'the client leave', '{did} giderken geçmiş bilgisi fiile geri döner: ']]
  };
  var BASLA = [['Do you know', '?', 'Biliyor musun:'], ['Can you tell me', '?', 'Söyler misin:'], ['I have no idea', '.', 'Hiçbir fikrim yok:']];
  /* [doğrudan evet/hayır sorusu, düz sıra, ters sıra, TR] */
  var MI = {
    gunluk: [['Is Mina at home?', 'Mina is at home', 'is Mina at home', 'Mina evde mi, bilmiyorum.'], ['Does this bus go to the beach?', 'this bus goes to the beach', 'does this bus go to the beach', 'Bu otobüs plaja gider mi, bilmiyorum.'], ['Did Sam lock the door?', 'Sam locked the door', 'did Sam lock the door', 'Sam kapıyı kilitledi mi, bilmiyorum.']],
    kariyer: [['Is the bank open today?', 'the bank is open today', 'is the bank open today', 'Banka bugün açık mı, bilmiyorum.'], ['Do they speak English?', 'they speak English', 'do they speak English', 'İngilizce biliyorlar mı, bilmiyorum.'], ['Did the parcel arrive?', 'the parcel arrived', 'did the parcel arrive', 'Paket geldi mi, bilmiyorum.']]
  };
  /* [kişi, sorusu, sordu cümlesi, boşluk, kök, ipucu, devam, sapma tani, TR] */
  var SORDU = {
    gunluk: [['Mina', 'Are you tired?', 'if I ', 'was', 'be', 'be', ' tired', { am: 'Soru geçmişte soruldu, bir adım geri: {was}.', were: '{I} ile {was}.' }, 'Mina bana yorgun olup olmadığımı sordu.'], ['Ece', 'Where do you live?', 'where I ', 'lived', 'live', 'live', '', { 'did live': 'Aktarılan soruda {do} kaybolur: {where I lived}.', 'do live': 'Aktarılan soruda {do} kaybolur: {where I lived}.' }, 'Ece bana nerede oturduğumu sordu.'], ['Grandma', 'Can you swim?', 'if I ', 'could swim', 'swim', 'can / swim', '', { 'can swim': 'O gün soruldu, {can} bir adım geri gider: {could swim}.' }, 'Büyükannem bana yüzme bilip bilmediğimi sordu.']],
    kariyer: [['The client', 'When will it be ready?', 'when it ', 'would be', 'be', 'will / be', ' ready', { 'will be': '{will} bir adım geri gider: {would be}.' }, 'Müşteri ne zaman hazır olacağını sordu.'], ['The boss', 'Have you finished?', 'if I ', 'had finished', 'finish', 'have / finish', '', { 'have finished': '{have} bir adım geri gider: {had finished}.' }, 'Patron bitirip bitirmediğimi sordu.'], ['They', 'What languages do you speak?', 'what languages I ', 'spoke', 'speak', 'speak', '', { 'did speak': 'Aktarılan soruda {do} kaybolur: {spoke}.', 'do speak': 'Aktarılan soruda {do} kaybolur: {spoke}.' }, 'Hangi dilleri konuştuğumu sordular.']]
  };
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 50,
    slogan: 'Soru içinde soru',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı soruyu bir kez doğrudan, bir kez kibarca başka bir sorunun içine koyarak sor. {is, does, did} nereye gidiyor?',
      gruplar: [['Neyi soruyorsun?', ['Yer', 'Saat', 'Evet mi hayır mı']], ['Nasıl soruyorsun?', ['Doğrudan', 'Kibarca']]],
      kur: function (s) {
        return [
          [{ parca: ['Where ', ['is', 'p-be'], ' the museum?'], tr: 'Müze nerede?' }, { parca: ['Do you know where the museum ', ['is', 'p-be'], '?'], tr: 'Müzenin nerede olduğunu biliyor musunuz?' }],
          [{ parca: ['What time ', ['does', 'p-ing'], ' it ', ['close', 'p-s'], '?'], tr: 'Kaçta kapanıyor?' }, { parca: ['Do you know what time it ', ['closes', 'p-s'], '?'], tr: 'Kaçta kapandığını biliyor musunuz?' }],
          [{ parca: [['Is', 'p-be'], ' it open today?'], tr: 'Bugün açık mı?' }, { parca: ['Do you know ', ['if', 'p-ing'], ' it ', ['is', 'p-be'], ' open today?'], tr: 'Bugün açık olup olmadığını biliyor musunuz?' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Soru olma işini baştaki {Do you know} üstlendi. İçerideki parça artık soru değil: {is} eski yerine döndü, {does} ortadan kalktı ve {-s} fiile geri geldi. Soru kelimesi yoksa araya {if} girdi.'
    },
    ogren: {
      sezdir: 'Turist sana haritayı uzatıyor. {Where is the station?} deseydi olurdu, biraz kuru kalırdı. Onun yerine kapıyı tıklatıyor: {Do you know where the station is?} Türkçede “istasyonun nerede **olduğunu**” dersin: soru, cümlenin içinde uslu bir isme dönüşür. İngilizcede de uslanır ve düz cümle sırasına girer.',
      mantik: [
        'Soru başka bir cümlenin içine girince **düz cümle sırası** gelir: {I don’t know where she is. Can you tell me what he said?} {do, does, did} kaybolur; zaman ve {-s} fiile döner. Soru kelimesi yoksa {if} ya da {whether} kullanılır: “gelip gelmediğini” {if he came}.',
        'Birinin sorusunu aktarırken de aynısı olur, üstüne zaman bir adım geri gider: “Where do you live?” → {She asked me where I lived.} “Are you hungry?” → {He asked if I was hungry.} Sonuna soru işareti konmaz, çünkü artık soran sen değilsin.'
      ],
      kurulum: [
        ['Biliyor musun?', 'Do you know what time it is?', 'soru kelimesi + özne + fiil'],
        ['Söyler misiniz?', 'Could you tell me where the bank is?', 'soru kelimesi + özne + fiil'],
        ['-ip -mediği', 'I don’t know if they’re married.', 'if + özne + fiil'],
        ['Sordu', 'She asked me what I wanted.', 'asked (+ kişi) + soru kelimesi + bir adım geri'],
        ['-ip -mediğini sordu', 'He asked if I could drive.', 'asked (+ kişi) + if + bir adım geri']
      ],
      kullanim: [
        { ad: 'Kibar soru', ac: '{Do you know, Can you tell me, Do you have any idea}.', gunluk: [['Do you know how much this is?', 'Bunun ne kadar olduğunu biliyor musunuz?'], ['Can you tell me where you got those shoes?', 'O ayakkabıları nereden aldığını söyler misin?']], kariyer: [['Could you tell me who I should speak to?', 'Kiminle konuşmam gerektiğini söyler misiniz?']] },
        { ad: 'Bilmiyorum, hatırlamıyorum', ac: '{I don’t know, I can’t remember, I wonder}.', gunluk: [['I can’t remember where I parked the car.', 'Arabayı nereye park ettiğimi hatırlayamıyorum.'], ['I wonder what that noise is.', 'Şu ses ne acaba?']], kariyer: [['Nobody knows why the lights went out.', 'Işıkların neden söndüğünü kimse bilmiyor.']] },
        { ad: 'if / whether', ac: 'Evet ya da hayır sorusu içeri girince.', gunluk: [['I’m not sure if she likes me.', 'Benden hoşlanıyor mu, emin değilim.']], kariyer: [['Do you know whether the office is open on Friday?', 'Ofis cuma açık mı, biliyor musunuz?']] },
        { ad: 'Soruyu aktarmak', ac: '{asked, wanted to know, wondered} + bir adım geri.', gunluk: [['The police officer asked where I was going.', 'Polis nereye gittiğimi sordu.']], kariyer: [['They asked me why I wanted the job.', 'Bana işi neden istediğimi sordular.'], ['She wanted to know if I could start in May.', 'Mayısta başlayıp başlayamayacağımı öğrenmek istedi.']] },
        { ad: 'Dikkat: do you think', ac: 'Burada soru kelimesi en başa çıkar.', gunluk: [['What do you think she wants?', 'Sence ne istiyor?']], kariyer: [['Where do you think we should meet?', 'Sence nerede buluşalım?']] }
      ],
      yazim: [
        ['whether / weather', 'Aynı okunur, ayrı yazılır. İkincisi “hava”.'],
        ['He asked where I was.', 'Aktarılan sorunun sonunda nokta vardır.']
      ],
      tuzaklar: [
        { yanlis: 'Do you know where is the toilet?', dogru: 'Do you know where the toilet is?', neden: 'Soru işini {Do you know} yaptı. İçeride düz sıra: önce {the toilet}, sonra {is}.' },
        { yanlis: 'I don’t know what does she want.', dogru: 'I don’t know what she wants.', neden: 'İçeride {does} kaybolur, {-s} fiile döner: {wants}.' },
        { yanlis: 'He asked me where did I live.', dogru: 'He asked me where I lived.', neden: 'Aktarılan soruda {did} yok. Geçmiş bilgisi fiile geçer: {lived}.' },
        { yanlis: 'I don’t know that he is coming or not.', dogru: 'I don’t know if he’s coming or not.', neden: '“Gelip gelmediğini” bir belirsizlik taşır. {that} kesin bilgiyi, {if} belirsizi bağlar.' },
        { yanlis: 'She asked to me if I was married.', dogru: 'She asked me if I was married.', neden: '“Bana sordu”daki “-a” çevrilmez. {ask} kişiyi doğrudan alır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Do you know if there’s a bank near here?', durum: 'Sokakta bir turist seni durdurdu. Ne öğrenmek istiyor?', secenekTr: true,
        secenek: ['Yakında banka olup olmadığını.', ['Bankanın kaçta kapandığını.', 'Saat sormadı. {if there’s}: var mı, yok mu.'], ['Banka varsa ne yapacağını.', 'Bu {if} “eğer” değil. {Do you know if}: “-ıp -madığını”.']],
        tr: 'Yakında banka olup olmadığını biliyor musunuz?', neden: 'Turist evet ya da hayır bekliyor: Banka var mı? Böyle bir soru başka bir sorunun içine {if} ile girer.', ipucu: ['{if} her zaman “eğer” mi demek?', '“Var mı?” sorusu içeri girmiş.'] },
      { id: 'n2', tur: 'sec', durum: 'Sinemadasınız, ışıklar hâlâ yanıyor.', cumle: 'Do you know what time ___?',
        secenek: ['the film starts', ['does the film start', 'Soruyu {Do you know} kurdu. İçeride düz sıra: {the film starts}.'], ['starts the film', 'Düz cümlede özne önce gelir: {the film starts}.']],
        tr: 'Filmin kaçta başladığını biliyor musun?', neden: 'İçerideki soru düz cümle sırasına girer, {does} kaybolur.', ipucu: ['Cümlede zaten bir {Do} var. İkincisi gerekir mi?', 'Özne + fiil sırası.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'my keys / be', durum: 'Kapının önündesin, bütün ceplerin boş.', cumle: 'I don’t know where ___!', cevap: ['my keys are'],
        tani: { 'are my keys': 'Bu artık soru değil. Önce özne: {my keys are}.', 'my keys is': '{keys} çoğul: {are}.', 'my keys': 'Fiil eksik: {my keys are}.' },
        tr: 'Anahtarlarımın nerede olduğunu bilmiyorum!', neden: 'Bu artık bir soru değil, “bilmiyorum” cümlesinin parçası. İçerideki sıra düzdür: önce {my keys}, sonra {are}.', ipucu: ['{Where are my keys?} cümlenin içine girince ne olur?', 'Önce {my keys}, sonra {be}.'] },
      { id: 'n4', tur: 'diz', durum: 'Kocaman bir otoparktasın ve yorgunsun.', tr: 'Arabayı nereye bıraktığımı hatırlayamıyorum.', parca: ['I can’t', 'remember', 'where', 'I', 'left', 'the car.'], sahte: ['did', 'leave'],
        neden: '{Where did I leave} içeri girince {where I left} olur.', ipucu: ['{did} içeride kalır mı?', '{where} + özne + ikinci biçim.'] },
      { id: 'n5', tur: 'sec', durum: 'Sam’in yüzünden ne düşündüğü anlaşılmıyor. Yemeği sen yaptın.', cumle: 'I’m not sure ___ he likes it.',
        secenek: ['if', ['that', '{I’m not sure} bir belirsizlik: “beğenip beğenmediğini” {if} ile.'], ['what', '{what} bir şey sorar. Burada soru “beğendi mi?”: {if}.']],
        tr: 'Beğenip beğenmediğinden emin değilim.', neden: 'Evet ya da hayır sorusu içeri {if} ile girer.', ipucu: ['Asıl soru: “Does he like it?” Soru kelimesi var mı?', 'Yoksa araya ne girer?'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'want', fiil: 'I / want', durum: 'Garson dün “What do you want?” diye sordu. Bugün arkadaşına anlatıyorsun.', cumle: 'The waiter asked me what ___.', cevap: ['I wanted'],
        tani: { 'did i want': 'Aktarılan soruda {did} kaybolur: {I wanted}.', 'do i want': 'Aktarılan soruda {do} kaybolur, zaman da geri gider: {I wanted}.', 'i want': 'Soru dün soruldu, bir adım geri: {I wanted}.', 'you wanted': 'Garsonun {you} dediği sensin: {I wanted}.' },
        tr: 'Garson bana ne istediğimi sordu.', neden: '“What do you want?” → {what I wanted}: {do} gitti, zaman geri kaydı.', ipucu: ['{you} senin ağzında kim olur?', 'Özne + ikinci biçim.'] },
      { id: 'n7', tur: 'sec', durum: 'İstasyonda, elinde ağır bir valizle görevliye yaklaşıyorsun.', cumle: 'Excuse me, could you tell me where ___?',
        secenek: ['platform two is', ['is platform two', 'Kibar başlangıç soruyu üstlendi. İçeride düz sıra: {platform two is}.'], ['platform two', 'Fiil eksik: {platform two is}.']],
        tr: 'Affedersiniz, iki numaralı peronun nerede olduğunu söyler misiniz?', neden: 'Soruyu {could you} zaten sordu. İçeride ikinci kez ters çevirmezsin: {platform two is}.', ipucu: ['Soruyu hangi kısım kuruyor?', '{is} öznenin önünde mi, arkasında mı?'] },
      { id: 'n8', tur: 'diz', durum: 'Yaşlı bir komşu seni ilk kez görüyordu.', tr: 'Bana evli olup olmadığımı sordu.', parca: ['She', 'asked me', 'if', 'I', 'was', 'married.'], sahte: ['asked to me', 'that'],
        neden: '“Are you married?” → {if I was married}.', ipucu: ['Soru kelimesi yok: araya {if} girer.', '{if} + özne + {was}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'live', fiil: 'she / live', durum: 'Mina hastalanmış. Ona çorba götüreceksin ama adresini bilmiyorsun.', diyalog: [['Sen', 'Do you know where ___?'], ['Ece', 'Yes, just behind the post office.']], cevap: ['she lives'],
        tani: { 'does she live': 'Soruyu {Do you know} kurdu. İçeride {does} yok: {she lives}.', 'she live': '{does} gidince {-s} fiile döner: {she lives}.', 'she does live': '{does} gerekmez: {she lives}.' },
        tr: 'Nerede oturduğunu biliyor musun?', neden: '{does she live} içeride {she lives} olur.', ipucu: ['{does} giderken arkasında bir harf bırakır.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş mutfakta. İkisinin cümlesinde de {if} var ama aynı işi görmüyor.', diyalog: [['Kerem', 'I asked Nora if she was hungry.'], ['Sam', 'I’ll make Nora a sandwich if she’s hungry.']],
        secenek: ['Kerem bir soruyu aktarıyor, Sam bir şart koşuyor.', ['Kerem bir şart koşuyor, Sam bir soruyu aktarıyor.', '{asked ... if} “-ip -mediğini sordum” demek. Soruyu aktaran Kerem.'], ['İkisi de Nora’ya aynı soruyu sormuş.', 'Sam henüz bir şey sormadı. Onun {if} kelimesi “eğer”.']],
        tr: 'Kerem: Nora’ya aç olup olmadığını sordum. Sam: Nora açsa ona sandviç yaparım.', neden: 'Soru aktaran {if} yerine {whether} konabilir. “Eğer” anlamındaki {if} yerine konamaz.', ipucu: ['{if} yerine {whether} koyup iki cümleyi yeniden oku.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'if / it / be', durum: 'Fırının ışığı yanıyor ama kapısında tabela yok.', diyalog: [['Nora', 'Is the bakery open?'], ['Sen', 'I don’t know ___ open. Let’s try the door.']], cevap: ['if it is', 'whether it is', 'if it’s', 'whether it’s'],
        tani: { 'is it': 'Araya {if} girer, sıra düzelir: {if it’s}.', 'if is it': 'İçeride düz sıra: {if it’s}.', 'that it is': 'Açık mı, belli değil: {if it’s}.', 'it is': 'İki parçayı {if} bağlar: {if it’s}.' },
        tr: 'Açık mı bilmiyorum. Kapıyı deneyelim.', neden: 'Evet ya da hayır sorusu: {if} + düz sıra.', ipucu: ['Soru kelimesi yok. Araya ne girer, sıra nasıl olur?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora şehrine ilk kez geldi. Gezinin sonunda sana neler sorduğunu merak eden annene anlat.', diyalog: [['Annen', 'So, what did Nora ask you about our city?'], ['Sen', '...']],
        olcut: ['En az üç {She asked me ...} cümlesi, biri {if} ile.', '{did} kullanmadan, düz sırayla yazdım.', 'Birine verdiğim cevabı da ekledim.'], ornek: 'Everything! She asked me who built the castle. She wanted to know if we ate fish every day. She asked why the cats were so fat. I told her they had five breakfasts. Then she asked me if you could teach her to make baklava!' },
      { id: 'o5', tur: 'sec', durum: 'Otel resepsiyonundasın.', diyalog: [['Sen', 'Can you tell me ___?'], ['Görevli', 'From seven to ten, in the garden.']],
        secenek: ['when breakfast is', ['when is breakfast', 'Soruyu {Can you tell me} kurdu. İçeride düz sıra: {breakfast is}.'], ['when does breakfast', 'İçeride {does} olmaz: {when breakfast is}.']],
        tr: 'Kahvaltının ne zaman olduğunu söyler misiniz?', neden: 'Soruyu {Can you} kurdu, içerideki cümle düz kalır. {when is breakfast} ancak tek başına sorulursa olur.', ipucu: ['Önce {breakfast} mı, önce {is} mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'drive', fiil: 'if / I / can / drive', durum: 'Dün iş görüşmesindeydin. Sorulardan biri: “Can you drive?”', diyalog: [['Deniz', 'What did they ask you?'], ['Sen', 'They asked me ___. I said I loved buses!']], cevap: ['if I could drive', 'whether I could drive'],
        tani: { 'could i drive': '{if} girer, sıra düzelir: {if I could drive}.', 'if i can drive': 'Soru dün soruldu, bir adım geri: {could}.', 'if could i drive': 'İçeride düz sıra: {if I could drive}.', 'that i could drive': 'Soruyu aktarıyorsun: {that} değil {if}.' },
        tr: 'Araba kullanıp kullanamadığımı sordular. Otobüsleri çok sevdiğimi söyledim!', neden: 'Soru aktarılınca soru işareti de ters sıra da gider. {can} bir adım geri kayar: {could}.', ipucu: ['{if} + özne + bir adım geri giden {can}.'] },
      { id: 'o7', tur: 'diz', durum: 'Kedinin hediye kutusuna bakışı çok şey anlatıyor.', tr: 'Sence ne istiyor?', parca: ['What', 'do you think', 'it', 'wants?'], sahte: ['does', 'want?'],
        neden: '{do you think} varken soru kelimesi başa çıkar, gerisi düz sırada kalır.', ipucu: ['{What} başta, ardından {do you think}. Sonra düz cümle.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Hayatında sana sorulan en tuhaf, en zor ya da en komik soruları anlat. Kim, nerede sordu, sen ne dedin?',
        olcut: ['En az üç soruyu {asked me} ile aktardım.', 'Biri {if} ile, ötekiler soru kelimesiyle.', 'Zaman bir adım geride, sonda nokta var.'], ornek: 'A small girl on a train asked me if I was a pirate. I had one eye closed because of the sun. I told her I was. She asked me where my ship was. I said it was in Izmir. Then she wanted to know why I was on a train. That was the hardest question of my life!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yabancı bir şehirde kayboldun ve telefonunun şarjı bitti. Yoldan geçenlere kibar sorular sor.', kariyer: 'Yeni bir işte ilk günün. Kimseyi rahatsız etmeden, kibarca öğrenmen gereken her şeyi sor.',
        olcut: ['{Do you know, Could you tell me, I wonder} başlangıçlarını değiştirdim.', 'İçeride hep düz sıra var.', 'Bir {if} sorusu yazdım.'], ornek: 'Excuse me, could you tell me where I should sit? Do you know what time lunch is? I’m not sure if I need a password. Could you tell me who fixes the printer? I wonder why everyone is wearing blue. Do you know if it’s a rule?' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Merak defteri: cevabını bilmediğin şeyleri yaz. Kediler ne düşünür, denizin dibinde ne var, komşu gece neden şarkı söyler?',
        olcut: ['{I wonder, I don’t know, Nobody knows} kullandım.', 'İçeride {do, does, did} yok.', 'En az bir {if} ya da {whether}.'], ornek: 'I wonder what my cat thinks about at three in the morning. Nobody knows where all the socks go. I don’t know why my neighbour sings at night. I’m not sure if he knows we can hear him. I wonder whether fish get thirsty!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda ve dizilerde {I don’t know what you mean, You know what I want, I wonder why} çok geçer. İki örnek bul ya da hatırla. İçerideki soruyu dışarı çıkar: doğrudan nasıl sorulurdu?',
        olcut: ['Gerçek örnekler yakaladım.', 'Doğrudan soruyu yazdım.', 'Neyin değiştiğini gösterdim.'], ornek: 'In a series a man says: I don’t know what you mean. The direct question is: What do you mean? The “do” disappeared. Someone else says: Tell me where she is! Directly it’s: Where is she? The verb moved.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Nobody could tell me why the train ___ late.', secenek: ['was', ['is it', 'İçeride düz sıra ve tek özne var: {the train was}.'], ['did', '{late} yanında {be} gerekir: {was}.']], tr: 'Trenin neden geç kaldığını kimse söyleyemedi.', neden: '{why} + özne + {was}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'mean', fiil: 'this sign / mean', cumle: 'Do you have any idea what ___?', cevap: ['this sign means'], tani: { 'does this sign mean': 'İçeride {does} kaybolur: {this sign means}.', 'this sign mean': '{does} gidince {-s} fiile döner: {means}.', 'means this sign': 'Önce özne: {this sign means}.' }, tr: 'Bu işaretin ne demek olduğu hakkında bir fikrin var mı?', neden: '{what} + özne + {-s} almış fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'He asked me how old ___. How rude!', secenek: ['I was', ['was I', 'Aktarılan soruda düz sıra: {I was}.'], ['did I', '{how old} yanında {be} gelir, düz sırayla: {I was}.']], tr: 'Bana kaç yaşında olduğumu sordu. Ne kaba!', neden: '“How old are you?” → {how old I was}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'he / say', cumle: 'The music was too loud. I didn’t hear what ___.', cevap: ['he said', 'he was saying'], tani: { 'did he say': 'İçeride {did} kaybolur: {he said}.', 'he say': '{did} gidince geçmiş bilgisi fiile döner: {he said}.', 'said he': 'Önce özne: {he said}.' }, tr: 'Müzik çok yüksekti. Ne dediğini duymadım.', neden: '{what did he say} içeride {what he said} olur.' },
      { id: 'h5', tur: 'sec', cumle: 'I wonder ___ they remember us.', secenek: ['whether', ['that', '{I wonder} belirsizlik taşır: {whether} ya da {if}.'], ['do', 'İçeride {do} olmaz, araya {whether} girer.']], tr: 'Bizi hatırlıyorlar mı acaba?', neden: 'Evet ya da hayır sorusu içeri {whether / if} ile girer.' },
      { id: 'h6', tur: 'diz', tr: 'Bana neden güldüğümü sordu.', parca: ['He', 'asked me', 'why', 'I', 'was laughing.'], sahte: ['did', 'am laughing.'], neden: '“Why are you laughing?” → {why I was laughing}.' }
    ],

    uret: [
      function () {
        var o = al(IC), b = R.sec(BASLA);
        return { tur: 'sec', cumle: '(' + o[0] + ') ' + b[0] + ' ' + o[1] + ' ___' + b[1],
          secenek: [o[2], [o[3], 'Baştaki {' + b[0] + '} işi üstlendi. İçeride düz sıra: {' + o[2] + '}.'], [o[5], o[6] + '{' + o[2] + '}.']],
          tr: b[2] + ' ' + T.veri.ortak.bas(o[4]), neden: 'İçeri giren soru düz cümle sırasını alır.' };
      },
      function () {
        var o = al(MI);
        return { tur: 'sec', cumle: '(' + o[0] + ') I don’t know ___.',
          secenek: ['if ' + o[1], [o[2], 'Araya {if} girer, sıra düzelir: {if ' + o[1] + '}.'], ['if ' + o[2], '{if} tamam. Arkasında düz sıra: {' + o[1] + '}.']],
          tr: o[3], neden: 'Evet ya da hayır sorusu: {if} + düz sıra.' };
      },
      function () {
        var o = al(SORDU);
        return { tur: 'yaz', zaman: 'kalip', kok: o[4], fiil: o[5], tani: o[7], cumle: '“' + o[1] + '” That day ' + o[0].replace(/^T(he)/, 't$1') + ' asked ' + (/ it /.test(' ' + o[2]) ? '' : 'me ') + o[2] + '___' + o[6] + '.', cevap: [o[3]], tr: o[8], neden: 'Aktarılan soru: düz sıra, bir adım geri: {' + o[3] + '}.' };
      }
    ]
  });
})();
