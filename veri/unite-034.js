/* Ünite 34: should 2. suggest, insist, recommend sonrası; şaşkınlık ve olasılık bildiren should */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [öneren, -di biçimi, öneren TR, kime (özne), fiil, devamı, içerik TR] */
  var KIM = [['My doctor', 'Doktorum'], ['Ece', 'Ece'], ['Our neighbour', 'Komşumuz'], ['My teacher', 'Öğretmenim'], ['Kerem', 'Kerem']];
  var ONERI = {
    gunluk: [['walk', 'more', 'daha çok yürümemi'], ['drink', 'less coffee', 'daha az kahve içmemi'], ['get', 'a cat', 'bir kedi almamı'], ['visit', 'Mardin', 'Mardin’i gezmemi'], ['learn', 'to swim', 'yüzmeyi öğrenmemi']],
    kariyer: [['take', 'a course', 'bir kursa gitmemi'], ['change', 'the date', 'tarihi değiştirmemi'], ['ask', 'for help', 'yardım istememi'], ['write', 'a shorter report', 'daha kısa bir rapor yazmamı'], ['speak', 'to the manager', 'müdürle konuşmamı']]
  };
  function kur() { return { k: R.sec(KIM), o: R.sec(ONERI[T.ayar.oku('baglam')] || ONERI.gunluk), v: R.sec([['suggested', 'önerdi'], ['recommended', 'tavsiye etti']]) }; }

  T.unite({
    no: 34,
    slogan: 'Bana önermedi, benim yapmamı önerdi',
    kesif: {
      tur: 'tablo',
      giris: 'Doktor bir öneride bulundu. Aynı öneriyi söylemenin dört yolu var. Kişiyi değiştir: fiil hangisinde hiç değişmiyor?',
      gruplar: [['Kim yürüyecek?', ['Ben', 'Annem']], ['Hangi yol?', ['Günlük', 'should ile', 'Resmî', 'Kişisiz']]],
      kur: function (s) {
        var b = s[0], k = ['I ', 'my mother '][b], tr = ['Doktor daha çok yürümemi önerdi.', 'Doktor annemin daha çok yürümesini önerdi.'][b];
        return [
          { durum: 'Konuşurken en rahatı.', parca: ['The doctor suggested ' + k, ['walked', 'p-s'], ' more.'], tr: tr },
          { durum: 'Britanya’da çok duyulur.', parca: ['The doctor suggested ' + k, ['should walk', 'p-be'], ' more.'], tr: tr },
          { durum: 'Yazı dilinde ve Amerika’da.', parca: ['The doctor suggested ' + k, ['walk', 'p-ing'], ' more.'], tr: tr },
          { durum: 'Kimin yürüyeceği söylenmiyor.', parca: ['The doctor suggested ', ['walking', 'p-ing'], ' more.'], tr: 'Doktor daha çok yürümeyi önerdi.' }
        ][s[1]];
      },
      sonuc: 'Dört yol da doğru. Resmî yolda {my mother} ile bile {walk} hiç değişmedi, {-s} almadı. Hiçbirinde {suggested me to walk} yok: {suggest} kişiye {to} ile bağlanmaz.'
    },
    ogren: {
      sezdir: '“Doktor bana yürümemi önerdi.” Kelime kelime çevirince {suggested me to walk} çıkar ve kulak tırmalar. İngilizce öneriyi bir **cümle** gibi taşır: {She suggested (that) I should walk more.} Kişi, önerinin içindeki öznedir.',
      mantik: [
        '{suggest, recommend, insist, demand} sonrasında kişi + {should} + yalın fiil gelebilir. {should} düşebilir; o zaman fiil bütün kişilerde yalın kalır: {She insisted that he pay.} Bu yalın biçim yazıda ve Amerika’da daha sık. Konuşurken sıradan geçmiş biçim ya da {-ing} de olur.',
        '{should}, şaşkınlık bildiren sıfatlardan sonra da görülür: {It’s strange that she should say no.} Günlük konuşmada bunun yerine çoğu kez sıradan biçim duyarsın: {It’s strange that she said no.} {If ... should} ise “olur da” anlamını katar.'
      ],
      kurulum: [
        ['should ile', 'I suggest (that) we should wait.', 'that düşebilir'],
        ['should düşünce', 'They insisted that she stay.', 'fiil yalın, -s yok'],
        ['Kişisiz', 'Nora suggested waiting.', '-ing'],
        ['Olur da', 'If you should need anything, call me.', 'düşük olasılık']
      ],
      kullanim: [
        { ad: 'suggest ve recommend', ac: 'Kişi, önerinin öznesi olur.', gunluk: [['What do you suggest I cook?', 'Ne pişirmemi önerirsin?'], ['Ece suggested we eat outside.', 'Ece dışarıda yememizi önerdi.']], kariyer: [['I’d recommend you talk to a lawyer.', 'Bir avukatla konuşmanı öneririm.']] },
        { ad: 'insist ve demand', ac: 'Israr ve talep. Tonu serttir.', gunluk: [['My grandma insisted that we stay for dinner.', 'Büyükannem yemeğe kalmamız için ısrar etti.']], kariyer: [['The customer demanded that we give him his money back.', 'Müşteri parasını geri vermemizi istedi.']] },
        { ad: 'It’s important that ...', ac: 'Resmî yazıda {should} ya da yalın biçim, konuşmada sıradan biçim.', gunluk: [['It’s important that everyone knows the address.', 'Herkesin adresi bilmesi önemli.']], kariyer: [['It’s important that all staff be on time.', 'Bütün personelin zamanında gelmesi önemlidir. (Resmî yazı.)']] },
        { ad: 'Şaşkınlık: It’s strange that ...', ac: '{should} duyguyu öne çıkarır, konuşmada düşebilir.', gunluk: [['It’s funny that you should say that. I was thinking the same!', 'Bunu söylemen ne tuhaf. Ben de aynı şeyi düşünüyordum!']], kariyer: [['I’m surprised that they should refuse.', 'Reddetmelerine şaşırdım.']] },
        { ad: 'If ... should: olur da', ac: '{Should you need ...} biçimi e-posta ve duyuru dilidir; konuşurken {If you need} yeter.', gunluk: [['If it should rain, we’ll eat inside.', 'Olur da yağmur yağarsa içeride yeriz.']], kariyer: [['Should you have any questions, please email us.', 'Sorunuz olursa lütfen bize e-posta gönderin. (Resmî.)']] }
      ],
      yazim: [
        ['She suggested that he go.', 'he goes değil: burada should düşmüş, fiil yalın kalmış.']
      ],
      tuzaklar: [
        { yanlis: 'She suggested me to rest.', dogru: 'She suggested I should rest.', neden: '“Bana dinlenmemi önerdi” kelime kelime çevrilmiş. {suggest} sonrasında bir cümle ya da {-ing} gelir.' },
        { yanlis: 'I suggest to go now.', dogru: 'I suggest going now.', neden: '{suggest} {to} ile sürmez. Kişi söylenmiyorsa {-ing}.' },
        { yanlis: 'He insisted that she should pays.', dogru: 'He insisted that she should pay.', neden: '{should} yanında fiil hep yalın kalır, {-s} almaz.' },
        { yanlis: 'What do you suggest me to do?', dogru: 'What do you suggest I do?', neden: 'Kişi {me} değil, önerinin öznesi {I} olur. Fiil de yalın.' },
        { yanlis: 'The teacher recommended us that we read more.', dogru: 'The teacher recommended that we read more.', neden: '“Bize önerdi” ayrıca söylenmez. Kişi zaten önerinin içinde: {we}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Ece suggested we take a break.', durum: 'Ders çalışırken arkadaşın içeriden gelip bunu söylüyor. Ece’nin fikri ne?', secenekTr: true,
        secenek: ['Hep birlikte ara vermek.', ['Ece’nin tek başına ara vermesi.', 'O zaman {Ece took a break} denirdi. Önerinin öznesi {we}.'], ['Geçen hafta ara vermiş olmamız.', '{take} yalın: öneri henüz yapılacak bir iş için.']],
        tr: 'Ece ara vermemizi önerdi.', neden: '{suggested} + {we} + yalın fiil: öneri hepimiz için.', ipucu: ['{suggest}: önermek. Kim ara verecek?', 'Önerinin öznesi {we}.'] },
      { id: 'n2', tur: 'diz', durum: 'Nora’nın önerisini eşine aktarıyorsun.', tr: 'Nora trenle gitmemizi önerdi.', parca: ['Nora', 'suggested', 'we', 'should', 'take', 'the train.'], sahte: ['us to'],
        neden: '“Bize önerdi” derken kişi nesnedir. İngilizcede ise önerinin öznesi olur: {we should take}.', ipucu: ['“Bize önerdi” diye {us to} gelmez.', '{we} + {should} + yalın fiil.'] },
      { id: 'n3', tur: 'sec', durum: 'Diş hekimin fikrini aktarıyorsun.', cumle: 'My dentist recommended ___ my toothbrush.',
        secenek: ['I should change', ['me to changing', '{to}’dan sonra {-ing} değil yalın fiil gelir. Önerinin öznesi de {I} olmalı.'], ['that I changes', '{I} ile {-s} olmaz; {should} düşünce de fiil yalın kalır.']],
        tr: 'Diş hekimim diş fırçamı değiştirmemi önerdi.', neden: 'Diş hekimi sana bir iş önerdi, işi yapacak olan sensin. Kişi özne olur ve {should} düşse de fiil yalın kalır.', ipucu: ['Öneri bir cümle gibi taşınır: kim, ne yapacak?', '{should} yanında yalın fiil.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'pay', fiil: 'should / pay', durum: 'Lokantada baban hesabı kimseye bırakmadı.', cumle: 'I wanted to pay, but my father insisted that he ___.', cevap: ['should pay', 'pay', 'paid'],
        tani: { 'should pays': '{should} yanında {-s} olmaz: {should pay}.', pays: '{should} düşerse fiil yalın kalır: {he pay}. Günlük dilde {he should pay} rahat bir yoldur.' },
        tr: 'Ödemek istedim ama babam kendisinin ödemesinde ısrar etti.', neden: 'Israrın içindeki iş babanın ödemesi. {insist that} sonrasında {should} gelebilir ya da düşebilir, fiil iki yolda da yalın.', ipucu: ['{insist}: ısrar etmek. İpucundaki iki kelimeyi kur.', '{he} ile bile {should} yanında {-s} yok.'] },
      { id: 'n5', tur: 'sec', durum: 'Akşam yemeği için fikir istiyorsun.', cumle: 'What do you suggest ___?',
        secenek: ['we have', ['us to have', 'Kişi {us} değil, önerinin öznesi {we} olur.'], ['to have', '{suggest} {to} ile sürmez.']],
        tr: 'Ne yememizi önerirsin?', neden: 'Yemeği yiyecek olan sizsiniz. {suggest} kişiyi {to} ile bağlamaz, kişi özne olur: {we have}.', ipucu: ['{suggest} ardından {to} gelir mi?', 'Önerinin öznesi hangi biçimde: {we} mi, {us} mu?'] },
      { id: 'n6', tur: 'diz', durum: 'Kerem’in fikri: kimin yürüyeceğini söylemeden.', tr: 'Kerem yürümeyi önerdi.', parca: ['Kerem', 'suggested', 'walking.'], sahte: ['to walk.'],
        neden: 'Kişi söylenmiyorsa {suggest} + {-ing}.', ipucu: ['Kimin yürüyeceği söylenmiyor.', '{suggest} {to} mu ister, {-ing} mi?'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'need', fiil: 'should / need', durum: 'Evini bir haftalığına Sam’e bırakıyorsun. Bir ihtiyaç çıkacağını pek sanmıyorsun.', cumle: 'If you ___ anything, my neighbour has my number.', cevap: ['should need', 'need'],
        tani: { 'should needs': '{should} yanında {-s} olmaz: {should need}.', 'will need': '{if} yarısında {will} kullanılmaz. “Olur da” için {should need}.' },
        tr: 'Olur da bir şeye ihtiyacın olursa numaram komşumda var.', neden: '{If you should need}: olasılık düşük, “olur da”.', ipucu: ['“Olur da” anlamını hangi kelime katıyor?', '{if} + özne + {should} + yalın fiil.'] },
      { id: 'n8', tur: 'sec', durum: 'Her pazartesi gittiğiniz kafenin kepengi inik.', cumle: 'It’s strange that the cafe ___ closed. It’s always open on Mondays.',
        secenek: ['should be', ['should is', '{should} yanında {is} yalın hâline döner: {be}.'], ['should being', '{should} yanında {-ing} olmaz.']],
        tr: 'Kafenin kapalı olması garip. Pazartesileri hep açıktır.', neden: 'Şaşkınlık: {It’s strange that it should be}. Konuşurken {that it’s closed} da denir.', ipucu: ['Şaşkınlığını söylüyorsun, tavsiye vermiyorsun.', '{should} + yalın {be}.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'I / do', durum: 'Telefonuna su döküldü. Sam bu işlerden anlar.', diyalog: [['Sen', 'My phone is wet! What do you suggest ___?'], ['Sam', 'Turn it off and don’t touch it.']], cevap: ['I do', 'I should do', 'doing'],
        tani: { 'me to do': '{suggest} sonrasında {me to} gelmez. Kişi özne olur: {I do}.', 'to do': '{suggest} {to} ile sürmez: {I do} ya da {doing}.' },
        tr: 'Telefonum ıslandı! Ne yapmamı önerirsin?', neden: '{What do you suggest I do?} en doğal biçim. {I should do} da olur.', ipucu: ['“Bana” değil: önerinin öznesi sensin.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'meet', fiil: 'meet / -ing', durum: 'Ece’yle yer seçiyorsunuz. Sen istasyonu öneriyorsun, kimin geleceğini söylemen gerekmiyor.', diyalog: [['Ece', 'Where shall we meet?'], ['Sen', 'I suggest ___ at the station.']], cevap: ['meeting', 'we meet', 'we should meet'],
        tani: { 'to meet': '{suggest} {to} ile sürmez: {meeting}.', 'us to meet': '{suggest} {us to} ile sürmez: {meeting} ya da {we meet}.' },
        tr: 'İstasyonda buluşmayı öneriyorum.', neden: 'Kimin buluşacağı zaten belli, söylemen gerekmiyor. Kişi söylenmeyince {suggest} arkasından {-ing} gelir.', ipucu: ['{suggest} ardından {to} yok.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem bir e-postada gördüğü cümleye takıldı.', diyalog: [['Kerem', '{The manager asked that he call her} yazıyor. {he calls} olması gerekmez mi?', 'tr'], ['Mina', 'Orada görünmeyen bir {should} var bence.', 'tr']],
        secenek: ['Mina haklı. {should} düşmüş, fiil yalın kalmış: {he call}.', ['Kerem haklı. {he} varsa fiil mutlaka {-s} alır.', 'İstek, öneri ve ısrar bildiren fiillerden sonra {should} düşebilir. O zaman {he} ile de {call} kalır.'], ['İkisi de değil. {he to call} olmalı.', '{that} ile başlayan bölümde {to} gelmez. {asked him to call} ayrı ve çok yaygın bir yoldur.']],
        tr: 'Müdür onun kendisini aramasını istedi.', neden: '{asked that he (should) call her}. Konuşma dilinde {asked him to call her} daha sık duyulur.', ipucu: ['{should call} yazıp {should}’u kapatırsan ne kalır?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora şehrine iki günlüğüne geliyor. Arkadaşlarının önerilerini ona aktar (kim ne önerdi), sonra kendi önerini ekle.', diyalog: [['Nora', 'I’m only here for two days. What do people suggest?'], ['Sen', '...']],
        olcut: ['{suggested} ya da {recommended} + kişi + (should) + yalın fiil.', 'Bir önerim {suggest} + {-ing}.', '{suggest me to} kullanmadım.'], ornek: 'Ece suggested you should see the old town. Kerem recommended that you try the fish near the harbour. My mother insisted that you stay with us! And I suggest taking a boat to the island.' },
      { id: 'o5', tur: 'sec', durum: 'Mimar toplantıda bir öneride bulunmuş. Müdüre aktarıyorsun.', diyalog: [['Müdür', 'What did the architect say?'], ['Sen', 'She recommended that we ___ the entrance bigger.']],
        secenek: ['make', ['to make', '{that we} ardından {to} gelmez. Fiil yalın kalır ya da {should} alır.'], ['makes', '{we} ile {-s} olmaz; {should} düşünce fiil zaten yalındır.']],
        tr: 'Girişi büyütmemizi önerdi.', neden: '{should} düştü ama gölgesi kaldı. Bu yüzden fiil geçmişe gitmez, yalın durur: {make}.', ipucu: ['{should make} içinden {should}’u çıkar.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'stay', fiil: 'should / stay', durum: 'Fırtına çıkınca teyzen sizi bırakmamış.', diyalog: [['Sam', 'Did you drive home in that storm?'], ['Sen', 'No, my aunt insisted that we ___ the night.']], cevap: ['should stay', 'stay', 'stayed'],
        tani: { 'to stay': '{that we} ardından {to} gelmez: {should stay}.', staying: '{that we} ardından {-ing} gelmez: {should stay}.' },
        tr: 'Hayır, teyzem gece kalmamızda ısrar etti.', neden: '{insisted that we} + {should stay}, {stay} ya da {stayed}. Üçü de duyulur.', ipucu: ['{insisted that we} sonrası: ipucundaki iki kelime.'] },
      { id: 'o7', tur: 'diz', durum: 'Telefonda tam arayacağın kişi aradı.', tr: 'Aramış olman ne tuhaf!', parca: ['It’s funny', 'that', 'you', 'should', 'call!'], sahte: ['calls'],
        neden: 'Tesadüf seni şaşırttı. {funny, strange} gibi sıfatlardan sonra {should} zorunluluk değil, şaşkınlık bildirir.', ipucu: ['Sıfattan sonra bir cümle geliyor. İçinde {should} var.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Hayatında aldığın en iyi ve en tuhaf önerileri anlat: kim önerdi, ne önerdi, sen ne yaptın?',
        olcut: ['En az üç {suggested/recommended} cümlem var.', '{suggest me to} yok.', 'Sonucu past simple ile anlattım.'], ornek: 'My old teacher suggested that I should keep a diary. I still write every night. A doctor recommended that I drink more water. My uncle suggested moving to a cave! I didn’t do that.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Apartman toplantısı: üç komşu üç ayrı öneride bulundu, biri ısrar etti. Toplantıya gelemeyen komşuna olanları aktar.', kariyer: 'Ekip toplantısı: üç kişi üç ayrı öneride bulundu, biri ısrar etti. Toplantıya gelemeyen iş arkadaşına olanları aktar.',
        olcut: ['{suggested, recommended, insisted} üçü de geçti.', 'Bir öneri {-ing} ile.', 'Sonunda alınan kararı söyledim.'], ornek: 'Mina suggested changing the opening time. Kerem recommended that we ask our customers first. Deniz insisted that we should keep the old time. The manager suggested that everyone write one idea. In the end, we decided to ask fifty customers.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Aynı mesajı iki kez yaz: önce bir arkadaşına, sonra bir otelin konuklarına. Konu: sorun çıkarsa kime, nasıl ulaşacakları. Hangisinde {should} daha resmî durdu?',
        olcut: ['Arkadaş mesajında {If you need}.', 'Otel mesajında {If you should} ya da {Should you}.', 'Ton farkını bir cümleyle söyledim.'], ornek: 'If you need anything, just call me! There’s food in the fridge. Should you need any help, please call the front desk. We recommend that all guests keep their key with them. The second one sounds like a letter.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Yönergelerde {We recommend that you ...} ya da {Should you have any questions} ara. Bir örnek bul, bir arkadaşına söyler gibi sadeleştir. Hangi kelimeler düştü?',
        olcut: ['Gerçek bir resmî cümle buldum.', 'Konuşma diline çevirdim.', 'Neyin düştüğünü ya da değiştiğini söyledim.'], ornek: 'Should you have any questions, please contact us. My version: Any questions? Just write to me! We recommend that you save your work. My version: Save it, or you’ll cry!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Nora suggested ___ the museum in the morning.', secenek: ['visiting', ['to visit', '{suggest} {to} ile sürmez.'], ['us to visit', '{suggest} {us to} ile sürmez: {we visit} ya da {visiting}.'], ['visit', 'Kişi söylenmiyorsa {-ing} gerekir.']], tr: 'Nora müzeyi sabah gezmeyi önerdi.', neden: 'Kişisiz öneri: {suggested} + {-ing}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'see', fiil: 'should / see', cumle: 'My boss recommended that I ___ this film.', cevap: ['should see', 'see', 'saw'], tani: { 'to see': '{that I} ardından {to} gelmez: {should see}.' }, tr: 'Patronum bu filmi izlememi önerdi.', neden: '{recommended that I} + {should see} ya da yalın {see}.' },
      { id: 'h3', tur: 'sec', cumle: 'The neighbours insisted that he ___ the music down.', secenek: ['turn', ['to turn', '{that he} ardından {to} gelmez.'], ['should turns', '{should} yanında {-s} olmaz.'], ['turning', '{that he} ardından {-ing} gelmez.']], tr: 'Komşular müziğin sesini kısmasında ısrar etti.', neden: '{should} düşmüş, fiil yalın kalmış: {he turn}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'should / say', cumle: 'It’s funny that you ___ that. I had the same idea!', cevap: ['should say', 'say', 'said'], tr: 'Bunu söylemen ne tuhaf. Benim de aklıma aynı şey gelmişti!', kural: 'Şaşkınlık sıfatından sonra {should} + yalın fiil gelebilir.', neden: 'Şaşkınlık: {It’s funny that you should say that}. Çok duyulan bir kalıp.' },
      { id: 'h5', tur: 'sec', cumle: 'If anyone ___, tell them I’m out.', secenek: ['should call', ['should calls', '{should} yanında {-s} olmaz.'], ['will call', '{if} yarısında {will} kullanılmaz (Ünite 25).'], ['calling', '{-ing} tek başına yüklem olmaz.']], tr: 'Olur da biri ararsa dışarıda olduğumu söyle.', neden: '“Olur da”: {If anyone should call}. {If anyone calls} da olur.' },
      { id: 'h6', tur: 'diz', tr: 'Ne giymemi önerirsin?', parca: ['What', 'do you', 'suggest', 'I', 'wear?'], sahte: ['me to'], neden: '{suggest} + {I} + yalın fiil. {me to} gelmez.' }
    ],

    uret: [
      function () {
        var x = kur(), t = {};
        t['to ' + x.o[0]] = '{that I} ardından {to} gelmez: {should ' + x.o[0] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: x.o[0], fiil: 'should / ' + x.o[0], tani: t, cumle: x.k[0] + ' ' + x.v[0] + ' that I ___ ' + x.o[1] + '.', cevap: ['should ' + x.o[0], x.o[0], T.dil.v2(x.o[0])], tr: x.k[1] + ' ' + x.o[2] + ' ' + x.v[1] + '.', kural: '{' + x.v[0] + ' that I} + {should} + yalın fiil.', neden: 'Öneri bir cümle gibi taşınır: {I should ' + x.o[0] + '}. {should} düşebilir.' };
      },
      function () {
        var x = kur(), ing = T.dil.ing(x.o[0]);
        return { tur: 'sec', cumle: x.k[0] + ' suggested ___ ' + x.o[1] + '.',
          secenek: ['I should ' + x.o[0], ['me to ' + x.o[0], '{suggest} kişiye {me to} ile bağlanmaz. Kişi önerinin öznesi olur: {I}.'], ['me ' + ing, '{me} fazla. Ya {I should ' + x.o[0] + '} ya da kişisiz {' + ing + '}.'], ['to ' + x.o[0], '{suggest} {to} ile sürmez.']],
          tr: x.k[1] + ' ' + x.o[2] + ' önerdi.', neden: '{suggested} + {I should} + yalın fiil. Kişisiz olsaydı {suggested ' + ing + '}.' };
      },
      function () {
        var x = kur(), ing = T.dil.ing(x.o[0]), t = {};
        t['to ' + x.o[0]] = '{suggest} {to} ile sürmez: {' + ing + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: x.o[0], fiil: x.o[0] + ' + -ing', tani: t, durum: 'Kimin yapacağı söylenmiyor.', cumle: x.k[0] + ' suggested ___ ' + x.o[1] + '.', cevap: [ing], tr: x.k[1] + ' ' + x.o[2].replace(/m[ıiuü]$/, 'y' + x.o[2].slice(-1)) + ' önerdi.', neden: 'Kişisiz öneri: {suggested} + {' + ing + '}.' };
      }
    ]
  });
})();
