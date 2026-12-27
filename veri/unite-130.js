/* Ünite 130: sıfat + edat 1 (nice of you, angry with, excited about) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] duygunun adresi */
  var G1 = {
    gunluk: [['Dad’s angry ___ me because I lost the keys.', 'with', 'to', 'Kişiye kızmak {with}.', 'from', 'Kişiye kızmak {with}.', 'Babam bana kızgın, çünkü anahtarları kaybettim.'], ['The children are excited ___ the snow.', 'about', 'from', 'Olay karşısında duygu {about}.', 'of', '{excited about}: olay {about} ister.', 'Çocuklar kar için heyecanlı.'], ['It was kind ___ you to wait for me.', 'of', 'from', 'Davranışın sahibi: {kind of you}.', 'for', 'Övdüğün kişi {of} ile: {kind of you}.', 'Beni beklemen çok nazikti.'], ['I feel sorry ___ that little dog.', 'for', 'to', 'Birine acımak: {sorry for}.', 'from', 'Birine acımak: {sorry for}.', 'O küçük köpeğe acıyorum.']],
    kariyer: [['Are you pleased ___ the new office?', 'with', 'from', '“-den memnun” {from} değil: {with}.', 'of', '{pleased with} + sonuç, eşya.', 'Yeni ofisten memnun musunuz?'], ['The team’s worried ___ the budget.', 'about', 'from', 'Olay karşısında kaygı {about}.', 'with', 'Olay karşısında kaygı {about}.', 'Ekip bütçe için kaygılı.'], ['Be polite ___ the customers, even the loud ones.', 'to', 'of', '{of you} övgü için. Birine karşı {to}.', 'from', 'Birine karşı davranış {to}.', 'Müşterilere nazik ol, bağıranlara bile.'], ['Everyone was surprised ___ her decision.', 'by', 'of', '{surprised by} ya da {at}.', 'from', '{surprised by} ya da {at}.', 'Herkes kararına şaşırdı.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] sıfat ve edatını yaz */
  var G2 = [['He’s ___ his new job. He starts on Monday!', 'excited', ['excited about'], 'excited from', 'Olay karşısında duygu {about}: {excited about}.', 'Yeni işi için heyecanlı. Pazartesi başlıyor!'], ['I’m ___ this colour. Let’s paint the wall again.', 'bored', ['bored with', 'bored of'], 'bored from', '“Renkten”deki “-ten” {from} değil: {bored with}.', 'Bu renkten sıkıldım. Duvarı yeniden boyayalım.'], ['Why are you ___ your sister?', 'angry', ['angry with', 'angry at'], 'angry to', 'Kişiye kızmak: {angry with}.', 'Kız kardeşine niye kızgınsın?'], ['Don’t be ___ animals.', 'rude', ['rude to'], 'rude with', 'Birine karşı davranış: {rude to}.', 'Hayvanlara kaba davranma.'], ['Are you ___ your exam results?', 'pleased', ['pleased with'], 'pleased from', '“-den memnun”: {pleased with}.', 'Sınav sonuçlarından memnun musun?']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] of mu, to mu? */
  var G3 = [['That was very generous ___ you. Thank you!', 'of', 'from', 'Davranışın sahibi: {generous of you}.', 'to', 'Davranış sana ait: {of you}.', 'Çok cömertsin. Teşekkürler!'], ['The nurse was lovely ___ my grandfather.', 'to', 'of', '{of} davranışı övmek için: {lovely of her}. Dedeme karşı: {to}.', 'from', 'Birine karşı davranış: {to}.', 'Hemşire dedeme çok iyi davrandı.'], ['It was clever ___ the cat to hide the remote.', 'of', 'from', 'Davranışın sahibi: {clever of the cat}.', 'to', 'Davranışın sahibi {of} ile.', 'Kedinin kumandayı saklaması zekiceydi.'], ['Everybody’s been so good ___ us since the fire.', 'to', 'of', 'Bize karşı davranış: {good to us}.', 'from', 'Birine karşı davranış: {to}.', 'Yangından beri herkes bize çok iyi davranıyor.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 130,
    slogan: 'Çok naziksin, ama sana kızgınım',
    kesif: {
      tur: 'tablo',
      giris: 'Duyguların iki adresi olur: bir **kişi** ve bir **olay**. Aynı duyguyu önce kişiye, sonra olaya çevir. Edat nasıl değişiyor?',
      gruplar: [['Duygu', ['kızgın', 'memnun', 'üzgün']], ['Neye, kime?', ['kişi', 'olay, şey']]],
      kur: function (s) {
        return [
          [{ parca: ['I’m ', ['angry', 'p-ing'], ' ', ['with', 'p-s'], ' ', ['you', 'p-be'], '!'], tr: 'Sana kızgınım!' }, { parca: ['I’m ', ['angry', 'p-ing'], ' ', ['about', 'p-s'], ' ', ['the broken window', 'p-be'], '.'], tr: 'Kırılan cama kızgınım.' }],
          [{ parca: ['She’s ', ['pleased', 'p-ing'], ' ', ['with', 'p-s'], ' ', ['her students', 'p-be'], '.'], tr: 'Öğrencilerinden memnun.' }, { parca: ['She’s ', ['pleased', 'p-ing'], ' ', ['with', 'p-s'], ' ', ['the results', 'p-be'], '.'], tr: 'Sonuçlardan memnun. (burada da with)' }],
          [{ parca: ['I feel ', ['sorry', 'p-ing'], ' ', ['for', 'p-s'], ' ', ['him', 'p-be'], '.'], tr: 'Ona acıyorum.' }, { parca: ['I’m ', ['sorry', 'p-ing'], ' ', ['about', 'p-s'], ' ', ['the noise', 'p-be'], '.'], tr: 'Gürültü için özür dilerim.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Kızgınlık kişiye {with}, olaya {about}. Memnuniyet hep {with}. Üzüntü kişiye {for} (acımak), olaya {about} (özür). Heyecan, kaygı, mutluluk {about}. Davranışını övdüğün kişi {of}: {It was nice of you}.'
    },
    ogren: {
      sezdir: 'Kardeşin telefonunu suya düşürdü. Kime kızgınsın? Ona. Neye kızgınsın? Telefona olana. Türkçede ikisi de “-e”: {sana kızgınım, buna kızgınım}. İngilizce adresi ayırır: {angry with you about the phone}. Bir cümlede iki edat, iki adres.',
      mantik: [
        'Ayırt eden soru: **Kişiyi mi söylüyorsun, olayı mı?** Kızdığın kişi {with}, kızdığın olay {about}. Övgüde de iki yön var: {It was nice of you} seni över, {You were nice to me} bana nasıl davrandığını anlatır.',
        'Kişinin davranışı: {nice / kind / good / stupid / rude of} + kişi: {It was kind of you to help.} Birine karşı davranış {to}: {She was very nice to me.} Kızgınlık {angry / annoyed with} + kişi, {about} + olay. {pleased / disappointed / happy with} + sonuç.',
        '{about}: {excited, worried, nervous, happy, sad, upset about}. {surprised / shocked by} ya da {at}. {impressed by / with}, {fed up with, bored with}. {sorry for / about} + {-ing}: yaptığın için özür. {sorry for somebody}: birine acımak.'
      ],
      kurulum: [
        ['Davranışı övmek', 'It was nice of you to come.', 'sıfat + of + kişi'],
        ['Birine karşı', 'He was rude to me.', 'nice, kind, rude + to'],
        ['Kişiye kızmak', 'angry with him', 'angry, annoyed + with'],
        ['Olaya duygu', 'worried about the test', 'excited, upset + about'],
        ['Sonuçtan', 'pleased with the result', 'pleased, bored + with']
      ],
      kullanim: [
        { ad: 'Teşekkür ederken', ac: 'Davranışını övdüğün kişi {of} ile gelir.', gunluk: [['It was really nice of you to call.', 'Araman gerçekten çok nazikti.']], kariyer: [['It’s very kind of you to help us.', 'Bize yardım etmeniz çok nazik.']] },
        { ad: 'Kızarken', ac: 'Kişiye {with}, olaya {about}.', gunluk: [['Mum’s angry with me again.', 'Annem yine bana kızgın.']], kariyer: [['The client’s angry about the delay.', 'Müşteri gecikmeye kızgın.']] },
        { ad: 'Heyecan ve kaygı', ac: 'Olay {about} ister: gezi, sınav, yeni iş.', gunluk: [['I’m so excited about the trip!', 'Gezi için çok heyecanlıyım!']], kariyer: [['He’s worried about the presentation.', 'Sunum için kaygılı.']] },
        { ad: 'Sonuçtan söz ederken', ac: '{pleased, happy, disappointed, bored} + {with}.', gunluk: [['Are you happy with your new phone?', 'Yeni telefonundan memnun musun?']], kariyer: [['We’re pleased with your work.', 'İşinden memnunuz.']] },
        { ad: 'Özür ve üzüntü', ac: 'Olay için {about}, birine acırken {for}.', gunluk: [['Sorry about the mess!', 'Dağınıklık için kusura bakma!']], kariyer: [['I’m sorry for shouting at the meeting.', 'Toplantıda bağırdığım için özür dilerim.']] }
      ],
      yazim: [
        ['happy with / happy about', 'Eşya ya da sonuç: happy with my room. Haber ya da olay: happy about the news.'],
        ['angry at', 'ABD’de angry at you çok yaygın. İngiltere’de angry with you daha çok duyulur.']
      ],
      tuzaklar: [
        { yanlis: 'It’s very kind from you.', dogru: 'It’s very kind of you.', neden: '“Sizden gelen bir nezaket” gibi düşünme. Davranışı yapan kişi {of} ile: {kind of you}.' },
        { yanlis: 'Are you angry to me?', dogru: 'Are you angry with me?', neden: '“Bana kızgın mısın?”daki “-a” seni {to} edatına götürür. Kişiye kızmak {with}.' },
        { yanlis: 'I’m worried from the exam.', dogru: 'I’m worried about the exam.', neden: '“Sınavdan endişeli” {from} çağırır. Olay karşısında duygu {about} ister: {worried about, nervous about}.' },
        { yanlis: 'She’s bored from this game.', dogru: 'She’s bored with this game.', neden: '“Oyundan sıkıldı”daki “-dan” {from} değil: {bored with, fed up with}.' },
        { yanlis: 'He was very nice with me on my first day.', dogru: 'He was very nice to me on my first day.', neden: 'Birine karşı davranış {to}: {nice to, kind to, rude to}. {with} yanında durmaktır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Komşun kapıda, elinde çorba tenceresi var. Sen hastasın. Ne dedin?', dinle: 'That’s so kind of you!',
        secenek: ['Çok naziksiniz!', ['Size karşı çok naziğim!', 'Birine karşı nezaket {kind to} olurdu. {of you}: nazik olan sizsiniz.'], ['Bu çorba size mi ait?', '{kind of} burada “bir tür” değil. {kind}: nazik.']],
        tr: 'Çok naziksiniz!', neden: '{kind of you}: davranışı yapan kişi {of} ile gelir.', ipucu: ['Nazik olan kim: sen mi, komşu mu?', 'Çorbayı görünce ne dersin?'] },
      { id: 'n2', tur: 'sec', durum: 'Ev arkadaşın üç gündür bulaşık yıkamıyor. Mutfaktan ses geliyor.', cumle: 'I’m not angry ___ you. I’m angry about the plates!',
        secenek: ['with', ['to', '“Sana”daki “-a” {to} değil. Kişiye kızmak: {angry with}.'], ['from', 'Kızgınlığın adresi kişi: {angry with you}.']],
        tr: 'Sana kızgın değilim. Tabaklara kızgınım!', neden: 'Kişiye {with}, olaya {about}. İkisi aynı cümlede.', ipucu: ['Cümlede iki adres var. Hangisi kişi?', 'Tabaklar {about} aldı, sen başkasını alırsın.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'excited', fiil: 'excited / tomorrow', durum: 'Deniz yarın ilk kez uçağa binecek. Saat iki, bavul hâlâ açık.', cumle: 'I can’t sleep. I’m so ___ tomorrow!', cevap: ['excited about'],
        tani: { 'excited for': 'Konuşmada çok duyulur, özellikle ABD’de. En yerleşik kalıp {excited about}.', 'exciting about': 'Heyecanlanan sensin: {excited}. Yolculuk {exciting}.', 'excited to': '{excited to go} fiil ister. İsimden önce {about}.', 'excited with': 'Olay karşısında heyecan {about} ile.' },
        tr: 'Uyuyamıyorum. Yarın için çok heyecanlıyım!', neden: '{excited / worried / nervous about}: olay karşısında duygu.', ipucu: ['Yarın bir olay: hangi edat?', 'Sıfat {-ed} ile bitiyor, duygu sende.'] },
      { id: 'n4', tur: 'diz', durum: 'Takım sahadan çıktı. Antrenör dudağını ısırıyor.', tr: 'Antrenör sonuçtan memnun değil.', parca: ['The coach', 'isn’t', 'pleased', 'with the result.'], sahte: ['from the result.', 'of the result.'],
        neden: '{pleased with, happy with}: sonuçtan memnuniyet.', ipucu: ['“Sonuç-**tan**” {from} değil.', '{bored} ve {fed up} da aynı edatı alır.'] },
      { id: 'n5', tur: 'sec', durum: 'Kasiyer müşteriye bağırdı. Müşteri yaşlı bir teyze.', cumle: 'Why was he so rude ___ her?',
        secenek: ['to', ['with', 'Birine karşı davranış {to}: {rude to, kind to, nice to}.'], ['from', 'Davranışın yöneldiği kişi: {rude to her}.']],
        tr: 'Ona niye bu kadar kaba davrandı?', neden: 'Birine karşı davranış: {nice to, kind to, rude to}.', ipucu: ['Kabalık kime yöneldi?', 'Kızgınlık değil, davranış.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'upset', fiil: 'upset / it', durum: 'Mina sınavdan çıktı. Kâğıdın arka yüzünü görmediğini fark etti.', cumle: 'Don’t be ___ it. It’s only one question.', cevap: ['upset about'],
        tani: { 'upset with': '{upset with} kişiye kırgınlık. Olay için {upset about}.', 'upset for': 'Olay için {upset about}.', 'upset from': '“Buna üzülme”: {upset about}.', 'upset at': 'Buna da rastlarsın. En yaygını {upset about}.' },
        tr: 'Buna üzülme. Yalnızca bir soru.', neden: 'Onu üzen bir kişi değil, bir olay. Üzüntünün konusu {about} ile söylenir.', ipucu: ['{worried} hangi edatı alıyorsa bu da onu alır.', 'Üzüldüğü şey bir olay.'] },
      { id: 'n7', tur: 'sec', durum: 'Yaşlı adam eldivenini düşürdü, sen koştun, geri verdin.', cumle: 'Thank you! It was very nice ___ you.',
        secenek: ['of', ['from', '“Sizden” gibi düşünme. Davranışı yapan: {nice of you}.'], ['for', '{nice for you} “senin için hoş” demek! Övgü: {nice of you}.']],
        tr: 'Teşekkür ederim! Çok naziksiniz.', neden: '{nice / kind / good of you}: davranışın sahibini övmek.', ipucu: ['Nazik olan sensin.', 'Türkçedeki “sizden” kelimesini unut.'] },
      { id: 'n8', tur: 'diz', durum: 'Yağmur balkondan içeri giriyor. Ev sahibi elinde kovayla geldi.', tr: 'Gürültü için özür dilerim. Tavan akıyor.', parca: ['Sorry about', 'the noise.', 'The roof', 'is leaking.'], sahte: ['Sorry from', 'Sorry to'],
        neden: '{sorry about} + olay: özür dilemek.', ipucu: ['Olay için özür: hangi edat?', 'İki kısa cümle var.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'bored', fiil: 'bored / this game', durum: 'Nora üç haftadır aynı oyunu oynuyor. Tablet masanın öbür ucunda.', diyalog: [['Ali', 'Why aren’t you playing?'], ['Nora', 'I’m ___ this game. It’s always the same.']], cevap: ['bored with', 'bored of'],
        tani: { 'bored from': '“Oyundan sıkıldım”daki “-dan” {from} değil: {bored with}.', 'boring with': 'Sıkılan sensin: {bored}. Oyun {boring}.', 'bored by': 'Duyulur. En yaygın kalıp {bored with}.' },
        tr: 'Bu oyundan sıkıldım. Hep aynı.', neden: 'Üç hafta aynı oyun, bıktın. Bıkkınlık {with} alır: {bored with, fed up with}.', ipucu: ['{pleased} ile aynı edat.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Bir köpek haberde: bir çocuğu nehirden çıkardı. İki kişi konuşuyor.', diyalog: [['Kerem', 'I feel sorry for the dog.'], ['Mina', 'I’m sorry about the dog.']],
        secenek: ['Kerem köpeğe acıyor, Mina köpeğin yaptığı için özür diliyor.', ['Mina köpeğe acıyor, Kerem köpeğin yaptığı için özür diliyor.', '{feel sorry for}: acımak. Bunu söyleyen Kerem.'], ['İkisi de köpeği sahiplenmek istiyor.', '{sorry} üzüntü ya da özür söyler. Sahiplenmekten söz yok.']],
        tr: 'Kerem: Köpeğe acıyorum. Mina: Köpek için özür dilerim.', neden: '{sorry for}: acımak. {sorry about}: olay için özür.', ipucu: ['Hangisinin köpeği halıya işedi?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'impressed', fiil: 'impressed / it', durum: 'Patron ekibin raporunu bitirdi, gözlüğünü çıkardı.', diyalog: [['Patron', 'Who wrote this? I’m really ___ it!'], ['Ece', 'Er ... is that good or bad?']], cevap: ['impressed by', 'impressed with'],
        tani: { 'impressed from': '“Bundan etkilendim”deki “-dan” {from} değil: {impressed by} ya da {with}.', 'impressed of': '{impressed by} ya da {impressed with}.', 'impressive by': 'Etkilenen patron: {impressed}.' },
        tr: 'Bunu kim yazdı? Gerçekten etkilendim!', neden: '{impressed by / with}: ikisi de doğru. {surprised by} da kardeşi.', ipucu: ['Edilgen gibi: seni etkileyen şey ne?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sana iyi bir haber veriyor: başka ülkeye taşınıyor. Ona duygularını anlat: neye sevindin, neye kızdın, neye heyecanlandın?', diyalog: [['Nora', 'I’m moving to Canada in May!'], ['Sen', '...']], 
        olcut: ['Kişiye bir duygu: {angry with you, nice of you}.', 'Olaya iki duygu: {excited about, worried about}.', 'Bir {sorry for} ya da {sorry about}.'], ornek: 'I’m so excited about your new life! I’m a bit angry with you, too, because you told me by text. I’m worried about your plants. Who’ll water them? I feel sorry for the neighbours. They’ll have no music at midnight. It was really nice of you to leave me your bike. I’m very pleased with it!' },
      { id: 'o5', tur: 'sec', durum: 'Sam konuşmasını yaptı, salonda tek bir kişi alkışladı: annesi.', diyalog: [['Sam', 'They hated me.'], ['Sen', 'No! I was really surprised ___ your voice. It’s lovely.']],
        secenek: ['by', ['from', '“Sesine şaşırdım” {surprised by} ya da {at}. {from} değil.'], ['of', '{surprised by} ya da {at}. {of} bu sıfata eşlik etmez.']],
        tr: 'Hayır! Sesine gerçekten şaşırdım. Çok güzel.', neden: '{surprised by, shocked by}: seni şaşırtan şey {by} ile.', ipucu: ['Seni ne şaşırttı? Edilgendeki yapan gibi.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'annoyed', fiil: 'annoyed / your brother', durum: 'Terapist koltuğuna yaslandı. Ali yastığı sıkıyor.', diyalog: [['Terapist', 'Why are you ___ your brother?'], ['Ali', 'He ate my birthday cake. Before my birthday!']], cevap: ['annoyed with', 'annoyed at'],
        tani: { 'annoyed to': 'Kişiye kızmak {with}: {annoyed with}.', 'annoying with': 'Kızan sensin: {annoyed}. Kardeş {annoying}.', 'annoyed about': '{about} olay için. Kişi: {annoyed with}.', 'annoyed from': 'Kişiye kızmak {with}.' },
        tr: 'Kardeşine niye kızgınsın? — Doğum günü pastamı yedi. Doğum günümden önce!', neden: 'Kişiye kızgınlık: {angry with, annoyed with}. Olay: {about the cake}.', ipucu: ['Adres bir kişi.'] },
      { id: 'o7', tur: 'diz', durum: 'Ece’nin kargosu geldi. Kutudan sol ayak ayakkabısı çıktı, iki tane.', tr: 'Ayakkabılardan pek memnun değilim.', parca: ['I’m not', 'very happy', 'with', 'the shoes.'], sahte: ['from', 'of'],
        neden: '{happy with} + eşya ya da sonuç.', ipucu: ['{pleased} hangi edatı alıyorsa bu da onu.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir cadı müşteri hizmetlerini arıyor: süpürgesi yamuk uçuyor. Görüşmeyi yaz ya da cadının şikâyet mektubunu.', 
        olcut: ['{angry with} + kişi ve {angry about} + olay.', 'Bir {It’s kind of you} ya da {nice of you}.', 'Bir {pleased with, bored with} ya da {sorry about}.'], ornek: 'Dear Broom Shop, I’m very angry about my new broom. It only flies to the left! I was so excited about it. I’m angry with your driver, too. He was rude to my cat. My cat’s upset about it and won’t eat his spiders. It was nice of you to send me a free hat. I’m pleased with the hat. But I’m worried about Friday. It’s a full moon, and I’m still turning left.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına teşekkür mesajı yaz: ne kadar nazikti, sen neye heyecanlandın, neye üzüldün?', kariyer: 'Müşteriye özür mesajı yaz: neyden memnun değil, siz neye üzgünsünüz, kim nazik davrandı?', 
        olcut: ['Bir {of you}.', 'Bir {sorry about} ya da {sorry for} + {-ing}.', 'Bir {with} ve bir {about} duygusu.'], ornek: 'Dear Sam, we’re very sorry about the wrong soup. It was kind of you to laugh. We know you were disappointed with the service. Our new waiter was nervous about his first day. He’s upset about the fish in your pocket. We’re not angry with him, because he’s only sixteen. Please come again. We hope you’ll be happy with the dessert.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'İki emoji konuşuyor: Kızgın Yüz ile Heyecanlı Yüz. İnsanlar onları nerede kullanıyor?', 
        olcut: ['Kızgın Yüz {angry with, angry about} diyor.', 'Heyecanlı Yüz {excited about} diyor.', 'Bir {tired of} yerine {bored with} ya da {fed up with}.'], ornek: 'Angry Face: People send me when they’re angry with their brothers. Excited Face: They send me when they’re excited about pizza! Angry Face: Yesterday a man was annoyed about a parking ticket. He used me eleven times. Excited Face: That’s not very kind of him. Angry Face: I’m fed up with this job. Excited Face: Don’t be upset about it! Smile a little. Angry Face: I can’t. It’s my face.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. E-postalarda {sorry about the delay}, reklamlarda {happy with your order?}, dizilerde {Are you angry with me?} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Adres kişi mi, olay mı, söyledim.', 'Kendi özür notumu yazdım.'], ornek: 'A shop wrote to me: Are you happy with your new lamp? It’s a thing, so it’s with. In a film a boy asks: Are you angry with me? It’s a person. An app said: Sorry about that! Something went wrong. My own note: Dear neighbour, sorry about the drums. It was kind of you not to call the police.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'I’m a bit nervous ___ the interview.',  secenek: ['about', ['from', '“Görüşmeden” değil. Olay karşısında duygu: {about}.'], ['with', 'Olay karşısında gerginlik {nervous about}.']],  tr: 'Görüşme için biraz gerginim.', neden: '{nervous / worried / excited about} + olay.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'sorry', fiil: 'sorry / the smell', cumle: 'I’m really ___ the smell. I burned the soup.', cevap: ['sorry about', 'sorry for'],  tani: { 'sorry from': 'Olay için özür: {sorry about}.', 'sorry to': '{sorry to} fiil ister: {sorry to call so late}. Burada {sorry about}.', 'sorry of': 'Olay için özür: {sorry about}.' },  tr: 'Koku için çok özür dilerim. Çorbayı yaktım.', neden: '{sorry about} + olay. {sorry for burning it} da olur.' },
      { id: 'h3', tur: 'sec', cumle: 'It was silly ___ me to leave the window open.',  secenek: ['of', ['from', 'Davranışın sahibi {of} ile: {silly of me}.'], ['to', '{to me} bana karşı olurdu. Davranış senin: {of me}.']],  tr: 'Pencereyi açık bırakmam aptalcaydı.', neden: '{silly / clever / nice of} + kişi + {to do}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'kind', fiil: 'kind / me', cumle: 'She’s always been very ___ me.', cevap: ['kind to'],  tani: { 'kind with': 'Birine karşı davranış {to}: {kind to me}.', 'kind of': '{kind of you} davranışı över. Bana karşı: {kind to me}.', 'kind for': 'Birine karşı davranış {to}.' },  tr: 'Bana her zaman çok nazik davranmıştır.', neden: '{kind to, nice to, rude to}: birine karşı davranış.' },
      { id: 'h5', tur: 'sec', cumle: 'We were all shocked ___ the news.',  secenek: ['by', ['from', '“Haberden” değil: {shocked by} ya da {at}.'], ['of', '{shocked by} ya da {at}.']],  tr: 'Hepimiz habere çok şaşırdık.', neden: '{surprised / shocked / impressed by}: seni etkileyen şey.' },
      { id: 'h6', tur: 'diz', tr: 'Bu yağmurdan bıktım.', parca: ['I’m', 'fed up', 'with', 'this rain.'], sahte: ['from', 'of the'],  neden: '{fed up with}: “-den bıkmak”. {bored with} ile kardeş.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Kişi mi, olay mı, davranış mı? {angry with him}, {angry about it}, {nice of you}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Sıfatı edatıyla öğren: {bored with, worried about, kind to, sorry for}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Davranışı övüyorsan {of} + kişi. Kime yöneldiğini söylüyorsan {to} + kişi.' };
      }
    ]
  });
})();
