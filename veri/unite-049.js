/* Ünite 49: Sorular 1 (soru sırası, özneyi soran who / what, sonda kalan edat, olumsuz soru) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [yapan, fiil ikinci biçim, yalın, yapılan, who/what (özne), who/what (nesne), TR cevap cümlesi, TR yapanı sor, TR yapılanı sor] */
  var OLAY = {
    gunluk: [
      ['Ece', 'called', 'call', 'Sam', 'Who', 'Who', 'Sam’i kim aradı?', 'Ece kimi aradı?'],
      ['The dog', 'ate', 'eat', 'the cheese', 'Who', 'What', 'Peyniri kim yedi?', 'Köpek ne yedi?'],
      ['The phone', 'woke', 'wake', 'Kerem', 'What', 'Who', 'Kerem’i ne uyandırdı?', 'Telefon kimi uyandırdı?'],
      ['Mina', 'found', 'find', 'the key', 'Who', 'What', 'Anahtarı kim buldu?', 'Mina ne buldu?']
    ],
    kariyer: [
      ['Deniz', 'wrote', 'write', 'the report', 'Who', 'What', 'Raporu kim yazdı?', 'Deniz ne yazdı?'],
      ['The client', 'chose', 'choose', 'the blue logo', 'Who', 'What', 'Mavi logoyu kim seçti?', 'Müşteri neyi seçti?'],
      ['The storm', 'stopped', 'stop', 'the concert', 'What', 'What', 'Konseri ne durdurdu?', 'Fırtına neyi durdurdu?'],
      ['The manager', 'thanked', 'thank', 'Nora', 'Who', 'Who', 'Nora’ya kim teşekkür etti?', 'Müdür kime teşekkür etti?']
    ]
  };
  /* [soru başı, edat, sapma edat, cevap, TR, neden] */
  var EDAT = {
    gunluk: [['Who are you waiting', 'for', 'to', 'For Mina. She’s late again.', 'Kimi bekliyorsun?', 'wait for'], ['What are you looking', 'for', 'to', 'My glasses. They’re on my head, aren’t they?', 'Ne arıyorsun?', 'look for'], ['Who does this umbrella belong', 'to', 'for', 'It’s Kerem’s, I think.', 'Bu şemsiye kime ait?', 'belong to'], ['What are you so afraid', 'of', 'from', 'That spider in the bath!', 'Neden bu kadar korkuyorsun?', 'afraid of']],
    kariyer: [['Who did you talk', 'to', 'for', 'To the manager, for an hour.', 'Kiminle konuştun?', 'talk to'], ['What are they laughing', 'at', 'to', 'At the photo on the screen.', 'Neye gülüyorlar?', 'laugh at'], ['Which company do you work', 'for', 'to', 'For a small one in Izmir.', 'Hangi şirkette çalışıyorsun?', 'work for'], ['What was the meeting', 'about', 'from', 'About the new chairs, for two hours!', 'Toplantı ne hakkındaydı?', 'about something']]
  };
  /* [durum cümlesi, yardımcı, özne + fiil, sapma, neden, TR] */
  var OLUMSUZ = [['We were at school together!', 'Don’t', 'you remember me?', 'Not', 'Aynı okuldaydık! Beni hatırlamıyor musun?'], ['It’s snowing and you’re in a T-shirt!', 'Aren’t', 'you cold?', 'Don’t', 'Kar yağıyor, sen tişörtlesin! Üşümüyor musun?'], ['I sent you a card in May.', 'Didn’t', 'you get it?', 'Weren’t', 'Sana mayısta kart yollamıştım. Almadın mı?'], ['You’re sitting in the dark!', 'Can’t', 'you find the light?', 'Aren’t', 'Karanlıkta oturuyorsun! Işığı bulamıyor musun?']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 49,
    slogan: 'Kim aradı, kimi aradın?',
    kesif: {
      tur: 'tablo',
      giris: 'Bir olay oldu ama cümlenin bir ucu silinmiş. Önce yapanı, sonra yapılanı sor. {did} ne zaman ortaya çıkıyor?',
      gruplar: [['Hangi olay?', ['Telefon', 'Isırık', 'Gürültü']], ['Neyi bilmiyorsun?', ['Yapanı', 'Yapılanı']]],
      kur: function (s) {
        return [
          [{ durum: '? → Ece', parca: [['Who', 'p-be'], ' ', ['called', 'p-s'], ' Ece?'], tr: 'Ece’yi kim aradı?' }, { durum: 'Ece → ?', parca: [['Who', 'p-be'], ' ', ['did', 'p-ing'], ' Ece ', ['call', 'p-s'], '?'], tr: 'Ece kimi aradı?' }],
          [{ durum: '? → Kerem', parca: [['What', 'p-be'], ' ', ['bit', 'p-s'], ' Kerem?'], tr: 'Kerem’i ne ısırdı?' }, { durum: 'Kerem → ?', parca: [['What', 'p-be'], ' ', ['did', 'p-ing'], ' Kerem ', ['bite', 'p-s'], '?'], tr: 'Kerem neyi ısırdı?' }],
          [{ durum: '? → the baby', parca: [['Who', 'p-be'], ' ', ['woke', 'p-s'], ' the baby?'], tr: 'Bebeği kim uyandırdı?' }, { durum: 'the baby → ?', parca: [['Who', 'p-be'], ' ', ['did', 'p-ing'], ' the baby ', ['wake', 'p-s'], '?'], tr: 'Bebek kimi uyandırdı?' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Yapanı sorarken {who} doğrudan öznenin koltuğuna oturdu, {did} gerekmedi. Yapılanı sorarken koltuk dolu, bu yüzden {did} öne geçti. Türkçede farkı tek bir “-i” yapıyordu: kim, kim**i**.'
    },
    ogren: {
      sezdir: 'Telefonda üç cevapsız arama var. İçeri sesleniyorsun: “Kim aradı?” Sonra ablanı telefonla yakalıyorsun: “Kimi aradın?” Türkçe tek harfle ayırıyor. İngilizce harfle değil, **sırayla** ayırır: {Who called?} ama {Who did you call?}',
      mantik: [
        'Soruda yardımcı fiil öznenin önüne geçer: {Are you ready? Where has she gone? What did he say?} Yardımcı yoksa {do, does, did} çağrılır. Ama {who, what, which} **öznenin kendisiyse** önüne geçilecek kimse yoktur: {Who lives here? What happened?}',
        'Edat sona kalabilir: {Who are you talking to?} Türkçedeki “kimin**le**, neye, kimden” ekleri İngilizcede cümlenin kuyruğuna gider. Olumsuz soru ise şaşkınlık taşır: {Didn’t you hear me?} “Duymadın mı yani?” Cevapta {No} “duymadım” demektir.'
      ],
      kurulum: [
        ['Yardımcı fiille', 'When will it be ready?', 'soru + yardımcı + özne + fiil'],
        ['do, does, did ile', 'Where does he work? / Why did they leave?', 'soru + do + özne + yalın fiil'],
        ['Özneyi soran', 'Who wants tea? / What made that noise?', 'who/what + fiil, do yok'],
        ['Edat sonda', 'What is this film about?', 'soru ... + edat'],
        ['Olumsuz soru', 'Haven’t we met before?', 'yardımcı + n’t + özne']
      ],
      kullanim: [
        { ad: 'Özneyi sormak', ac: 'Cevap işi yapan. Fiil düz cümledeki gibi durur.', gunluk: [['Who left the door open?', 'Kapıyı kim açık bıraktı?'], ['What smells so good?', 'Bu kadar güzel kokan ne?']], kariyer: [['Who runs this department?', 'Bu bölümü kim yönetiyor?']] },
        { ad: 'Nesneyi, yeri, zamanı sormak', ac: 'Özne bellidir, yardımcı onun önüne geçer.', gunluk: [['What did you put in this soup?', 'Bu çorbaya ne koydun?'], ['How long does it take?', 'Ne kadar sürer?']], kariyer: [['When does the new project start?', 'Yeni proje ne zaman başlıyor?']] },
        { ad: 'Edat sonda', ac: '{to, for, with, about, at, from} kuyrukta kalır.', gunluk: [['Who did you go with?', 'Kiminle gittin?'], ['What’s this button for?', 'Bu düğme ne işe yarıyor?']], kariyer: [['Who should I speak to about this?', 'Bunu kiminle konuşmalıyım?']] },
        { ad: 'Şaşırmak: olumsuz soru', ac: '“Hani, yoksa, yani” tonu verir.', gunluk: [['Aren’t you hungry? You haven’t eaten all day!', 'Acıkmadın mı? Bütün gün yemedin!']], kariyer: [['Didn’t they tell you? The meeting’s tomorrow.', 'Sana söylemediler mi? Toplantı yarın.']] },
        { ad: 'Why don’t ... ?', ac: 'Neden sormaktan çok öneridir.', gunluk: [['Why don’t we walk home?', 'Eve yürüsek ya!']], kariyer: [['Why don’t you ask her for a day off?', 'Ondan bir gün izin istesene.']] }
      ],
      yazim: [
        ['who’s / whose', 'who’s = who is. whose “kimin”. Söylenişleri aynı.'],
        ['What’s it like?', 'Burada like “sevmek” değil: “Nasıl bir şey?”']
      ],
      tuzaklar: [
        { yanlis: 'Who did call you?', dogru: 'Who called you?', neden: 'Arayanı soruyorsun. {who} özne koltuğunda, {did} gerekmez.' },
        { yanlis: 'Why you didn’t call me?', dogru: 'Why didn’t you call me?', neden: '“Neden aramadın?” sırası İngilizceye aynen geçmez. {didn’t} öznenin önüne gelir.' },
        { yanlis: 'With who did you go?', dogru: 'Who did you go with?', neden: '“Kiminle” diye edatla başlamak istersin. Konuşma İngilizcesinde {with} sona kalır.' },
        { yanlis: 'What does this word means?', dogru: 'What does this word mean?', neden: '{-s} bilgisini {does} taşıdı, fiil yalın kalır.' },
        { yanlis: 'Didn’t you sleep? Yes, I couldn’t.', dogru: 'Didn’t you sleep? No, I couldn’t.', neden: 'Türkçede “Evet, uyuyamadım” denir. İngilizcede cevap olumsuzsa baştaki kelime de {No} olur.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Who did Mina invite?', durum: 'Bir doğum günü konuşuluyor. Ne soruluyor?', secenekTr: true,
        secenek: ['Mina kimi davet etti?', ['Mina’yı kim davet etti?', 'O soru {did} istemezdi: {Who invited Mina?}'], ['Mina davet edildi mi?', '{Who} bir kişi soruyor, evet ya da hayır değil.']],
        tr: 'Mina kimi davet etti?', neden: '{did} + {Mina}: davet eden Mina. {Who} davet edilen.', ipucu: ['{did} duydun mu?', '{did} varsa özne arkasında: {Mina}.'] },
      { id: 'n2', tur: 'sec', durum: 'Mutfakta bir şangırtı koptu.', cumle: 'What ___?',
        secenek: ['happened', ['did happen', 'Olan şeyi soruyorsun, {what} özne: {What happened?}'], ['was happen', '{happen} burada {be} almaz: {What happened?}']],
        tr: 'Ne oldu?', neden: 'Olan şeyin kendisini soruyorsun. {What} özne, bu yüzden {did} yok.', ipucu: ['“Ne oldu?”: olan şey özne mi, nesne mi?', 'Özneyi sorarken {did} gelmez.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'you / do', durum: 'Nora pazartesi sabahı hafta sonunu merak ediyor.', cumle: 'What ___ at the weekend?', cevap: ['did you do'],
        tani: { 'you did': 'Soruda yardımcı öznenin önüne geçer: {did you do}.', 'did you': 'Asıl fiil eksik. İki {do} birlikte: {did you do}.', 'did you did': '{did} geçmişi taşıyor, asıl fiil yalın: {do}.', 'do you do': 'Hafta sonu bitti: {did you do}.' },
        tr: 'Hafta sonu ne yaptın?', neden: 'Soru kelimesi + {did} + özne + yalın fiil. İki {do} yan yana gelebilir.', ipucu: ['Birinci {do} yardımcı, ikincisi asıl fiil.', '{did} + {you} + yalın fiil.'] },
      { id: 'n4', tur: 'diz', durum: 'Arkadaşın yarım saattir telefonda fısıldıyor.', tr: 'Kiminle konuşuyorsun?', parca: ['Who', 'are', 'you', 'talking', 'to?'], sahte: ['do', 'with who'],
        neden: '“Kiminle”: {Who} başa geçti, {talk to} kalıbının {to} parçası kuyrukta kaldı.', ipucu: ['“-le” eki İngilizcede cümlenin neresine gider?', '{Who} + {are} + özne + ...'] },
      { id: 'n5', tur: 'sec', durum: 'Odadaki pasta bitmiş. Tabakta yalnızca kırıntı var.', cumle: 'Who ___ my cake?',
        secenek: ['ate', ['did eat', 'Yiyeni soruyorsun: {who} özne, {did} gerekmez.'], ['did ate', 'Özneyi sorarken {did} gelmez: {Who ate}.']],
        tr: 'Pastamı kim yedi?', neden: '{Who} yiyenin kendisi. Fiil düz cümledeki gibi durur: {Sam ate} → {Who ate}.', ipucu: ['Pastayı yiyen belli mi?', 'Cevap: {Sam ate it.} {Sam} yerine {Who} koy.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'come', fiil: 'she / come / from', durum: 'Ece’nin yeni arkadaşının bambaşka bir aksanı var. Nereli olduğunu merak ediyorsun.', cumle: 'I love the way she talks. Where ___?', cevap: ['does she come from'],
        tani: { 'does she come': 'Bu “nereye geliyor?” gibi kalır. “-den” için {from} sonda: {does she come from}.', 'she comes from': 'Soruda {does} öne geçer: {does she come from}.', 'does she comes from': '{-s} bilgisini {does} taşıyor: {come}.', 'is she come from': '{come} yanında {is} değil {does} gelir: {does she come from}.' },
        tr: 'Konuşmasına bayılıyorum. Nereli?', neden: 'Nereli olduğunu soruyorsun: “nereden geliyor?” {from} kaybolmaz, cümlenin sonunda bekler.', ipucu: ['Düz cümle: {She comes from ...} Yardımcı var mı?', '{does} + {she} + yalın fiil + {from}.'] },
      { id: 'n7', tur: 'sec', durum: 'Kuzenin üç saat önce çağırdığın yemeğe gelmedi. Şaşkınsın.', cumle: '___ you hungry? Dinner’s been ready for hours!',
        secenek: ['Aren’t', ['Don’t', '{hungry} bir sıfat, {be} ister: {Aren’t you}.'], ['Not', 'Olumsuz soru yardımcıyla başlar: {Aren’t you}.']],
        tr: 'Acıkmadın mı? Yemek saatlerdir hazır!', neden: 'Şaşkınlık: olumsuz soru. {hungry} için {be}.', ipucu: ['{hungry} hangi yardımcıyla gelir?', '{You aren’t hungry} cümlesini soruya çevir.'] },
      { id: 'n8', tur: 'diz', durum: 'Kardeşin eve gece birde geldi. Sen uyumadın.', tr: 'Neden beni aramadın?', parca: ['Why', 'didn’t', 'you', 'call', 'me?'], sahte: ['called', 'don’t'],
        neden: '{didn’t} öznenin önüne geçer ve geçmiş bilgisini taşır. Fiil yalın kalır.', ipucu: ['{didn’t} öznenin önünde mi, arkasında mı?', '{didn’t} varken fiil yalın.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'give', fiil: 'give', durum: 'Mina’nın boynunda yepyeni bir kolye var.', diyalog: [['Sen', 'That’s beautiful! Who ___ it to you?'], ['Mina', 'My grandma. It was hers.']], cevap: ['gave'],
        tani: { 'did give': 'Vereni soruyorsun, {who} özne: {gave}.', 'did gave': 'Özneyi sorarken {did} yok: {gave}.', give: 'Kolye geçmişte verildi: {gave}.', given: '{give, gave, given}: burada ikinci biçim.' },
        tr: 'Çok güzel! Onu sana kim verdi?', neden: '{Who} verenin kendisi, yani özne. Öznenin önüne {did} gelmez.', ipucu: ['Cevap “My grandma gave it.” Özneyi {who} yap.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Dün gece Ece ile Kerem telefonda konuşmuş. İki arkadaş iki ayrı şeyi merak ediyor.', diyalog: [['Sam', 'Who called Ece?'], ['Nora', 'Who did Ece call?']],
        secenek: ['Sam arayanı, Nora arananı soruyor.', ['Sam arananı, Nora arayanı soruyor.', '{Who called Ece?} sorusunda Ece telefonu açan. Arayan bilinmiyor.'], ['İkisi de aynı kişiyi soruyor.', 'Sıra değişince soru da değişti: biri özneyi, öbürü nesneyi soruyor.']],
        tr: 'Sam: Ece’yi kim aradı? Nora: Ece kimi aradı?', neden: '{did} yoksa {who} yapan. {did} varsa {who} yapılan.', ipucu: ['“Kim” ile “kimi” farkını sırada ara.'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'stare', fiil: 'you / stare at', durum: 'Deniz on dakikadır kıpırdamadan duvardaki bir noktaya bakıyor.', diyalog: [['Sen', 'What ___?'], ['Deniz', 'That spider. I think it’s staring back.']], cevap: ['are you staring at'],
        tani: { 'are you staring': 'Bakışın bir hedefi var. {at} kuyrukta kalmalı: {are you staring at}.', 'you are staring at': 'Soruda {are} öne geçer: {are you staring at}.', 'do you stare at': 'İş şu anda sürüyor: {are you staring at}.', 'are you staring to': 'Bu fiilin edatı {at}: {are you staring at}.' },
        tr: 'Neye bakıp duruyorsun?', neden: '“Neye” kelimesinin “-ye” eki burada {at} oldu ve cümlenin kuyruğuna gitti.', ipucu: ['“Ne-ye” iki parça: biri başta {What}, öteki sonda.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora yeni bir ev arkadaşı buldu ve hakkında tek bir cümle söyledi. Merakını gider: en az beş soru sor.', diyalog: [['Nora', 'I’ve got a new flatmate. She’s got a snake!'], ['Sen', '...']],
        olcut: ['Özneyi soran bir {who} ya da {what} sorusu.', 'Sonunda edat kalan bir soru.', 'Bir olumsuz soru: {Aren’t you ... ?}'], ornek: 'A snake? Who told you about her? Where does she come from? What does the snake eat? Who does she work for? Aren’t you scared? Where does it sleep? Please don’t say “in the bath”!' },
      { id: 'o5', tur: 'sec', durum: 'Yeni komşunla asansördesiniz.', diyalog: [['Sen', 'Which floor ___ on?'], ['Komşun', 'The fifth. I’m just above you!']],
        secenek: ['do you live', ['you live', 'Soruda yardımcı öznenin önüne geçer: {do you live}.'], ['are you live', '{live} yanında {are} değil {do} gelir: {do you live}.']],
        tr: 'Kaçıncı katta oturuyorsunuz?', neden: '“Kaçıncı katta?” derken “-ta” eki kelimeye yapışır. İngilizcede o iş {on} olur ve sona kalır.', ipucu: ['Düz cümle: {You live on the fifth floor.} Yardımcı var mı?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'like', fiil: 'you / not / like', durum: 'Kerem tabağındaki yemeğe dokunmadı. Sen saatlerce uğraştın.', diyalog: [['Sen', '___ it?'], ['Kerem', 'No, no, it’s great! I had a big lunch.']], cevap: ['Don’t you like', 'Didn’t you like'],
        tani: { 'you do not like': 'Soruda {don’t} öne geçer: {Don’t you like}.', 'are not you like': '{like} yanında {be} değil {do}: {Don’t you like}.', 'not you like': 'Yardımcı eksik: {Don’t you like}.', 'do you like': 'Şaşkınlığını olumsuzla göster: {Don’t you like}.' },
        tr: 'Beğenmedin mi?', neden: 'Beğendiğini umuyordun, şaşırdın. Olumsuz soru bilgi değil, bu şaşkınlığı bildirir: {Don’t you like it?}', ipucu: ['“Beğenmedin mi?” olumsuz bir soru.'] },
      { id: 'o7', tur: 'diz', durum: 'Hava güzel, herkes evde sıkılıyor. Sen bir öneri atıyorsun ortaya.', tr: 'Denize gitsek ya!', parca: ['Why', 'don’t', 'we', 'go', 'to the beach?'], sahte: ['going', 'didn’t'],
        neden: '{Why don’t we} + yalın fiil: neden değil, öneri.', ipucu: ['Neden sormuyorsun, öneriyorsun.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dedektif sensin. Müzeden bir heykel çalındı ve gece bekçisi karşında oturuyor. Onu sorgula: en az yedi soru sor.',
        olcut: ['En az iki özne sorusu: {Who ... ?, What ... ?}', 'En az iki {did} sorusu.', 'Bir olumsuz soru ve sonunda edat olan bir soru.'], ornek: 'Where were you at midnight? Who opened the back door? What did you hear? Didn’t you see the light? Who were you talking to on the phone? What happened to your shoe? Why did you put a hat on the camera? Who does this sandwich belong to?' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Yıllardır görmediğin bir çocukluk arkadaşınla karşılaştın. Ona soracağın soruları yaz; birinde şaşır, birinde bir öneri getir.', kariyer: 'Bir iş görüşmesinin sonundasın: “Do you have any questions for us?” Şirkete soracağın soruları yaz; birinde ekibi, birinde bir günün nasıl geçtiğini sor.',
        olcut: ['{do, does} ve {did} doğru yerde.', 'En az bir özne sorusu.', 'Soru sırasını yüksek sesle okuyup kontrol ettim.'], ornek: 'Yes, I’ve got a few. Who works in this team? What does a normal day look like? How long do people usually stay here? Why did the last person leave? Who makes the coffee? That last one is very important to me!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Uzaydan gelen biri dünyada ilk gününü geçiriyor ve bir pazarın ortasında. Sana neler sorar?',
        olcut: ['Soruların hepsi ayrı kelimeyle başlıyor.', 'Bir {What is this for?} sorusu.', 'Yardımcı fiil hep öznenin önünde.'], ornek: 'What are these red things? Why do people shout about fish? Who does that small animal work for? What’s this paper for? How many legs do you have? Why don’t you eat the flowers? Where do I plug myself in?' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Dizilerde {What happened?, Who did this?, What are you talking about?} hiç eksik olmaz. Üç soru bul ya da hatırla. Hangisinde {did} var, hangisinde yok? Nedenini kısaca yaz.',
        olcut: ['Gerçek üç soru yakaladım.', '{did} olan ve olmayanı ayırdım.', 'Nedenini bir cümleyle söyledim.'], ornek: 'What happened? There’s no “did”, because “what” is the subject. Who did you see? Here “you” is the subject, so we need “did”. What are you talking about? The little word stays at the end, like a tail.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Who ___ next door? I always hear a piano.', secenek: ['lives', ['does live', 'Oturanı soruyorsun, {who} özne: {lives}.'], ['live', '{who} tekil sayılır: {lives}.']], tr: 'Yan dairede kim oturuyor? Hep piyano sesi duyuyorum.', neden: 'Özneyi soran {who} + {-s} almış fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'mean', fiil: 'this word / mean', cumle: 'What ___? It isn’t in my dictionary.', cevap: ['does this word mean'], tani: { 'this word means': 'Soruda {does} öne geçer: {does this word mean}.', 'does this word means': '{-s} bilgisini {does} taşıyor: {mean}.', 'does mean this word': 'Özne fiilden önce: {does this word mean}.' }, tr: 'Bu kelime ne demek? Sözlüğümde yok.', neden: '{does} öznenin önüne geçer, {-s} bilgisini de o taşır.' },
      { id: 'h3', tur: 'sec', cumle: '“Didn’t you like the film?” “___, it was awful.”', secenek: ['No', ['Yes', 'Beğenmedin, cevap olumsuz: {No, I didn’t.}'], ['Not', 'Kısa cevap {No} ile başlar.']], tr: '“Filmi beğenmedin mi?” “Hayır, berbattı.”', neden: 'Türkçedeki “evet, beğenmedim” İngilizcede {No, I didn’t} olur.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'break', fiil: 'break', cumle: 'Who ___ the window? The ball is still in the living room!', cevap: ['broke'], tani: { 'did break': 'Kıranı soruyorsun, {who} özne: {broke}.', broken: '{break, broke, broken}: ikinci biçim gerekir.' }, tr: 'Camı kim kırdı? Top hâlâ salonda!', neden: '{Who} kıranın kendisi. Fiil düz cümledeki gibi: {broke}.' },
      { id: 'h5', tur: 'sec', cumle: 'What’s your new teacher ___?', secenek: ['like', ['how', '“Nasıl biri?” sorusu {What ... like?} ile kurulur.'], ['likes', '{like} burada fiil değil, “gibi” anlamında bir edat.']], tr: 'Yeni öğretmenin nasıl biri?', neden: '{What’s ... like?} “nasıl biri, nasıl bir şey?”' },
      { id: 'h6', tur: 'diz', tr: 'Bu fotoğraftaki kız kime gülümsüyor?', parca: ['Who', 'is', 'the girl', 'in this photo', 'smiling at?'], sahte: ['does', 'smiling?'], neden: '“Kime gülümsüyor”: {smile at} kalıbının {at} parçası sona kalır.' }
    ],

    uret: [
      function () {
        var o = al(OLAY), t = {}, y = R.sec([0, 1]), kim = o[0].replace(/^The /, 'the '), c = y ? 'did ' + kim + ' ' + o[2] : o[1], soz = o[y ? 5 : 4];
        if (y) {
          t[T.dil.duzle(o[0]) + ' ' + o[1]] = 'Özne belli, {did} onun önüne geçer: {' + c + '}.';
          t[T.dil.duzle(o[0] + ' did ' + o[2])] = '{did} öznenin önünde durur: {' + c + '}.';
          t[T.dil.duzle('did ' + o[0]) + ' ' + o[1]] = '{did} geçmişi taşıyor, fiil yalın: {' + o[2] + '}.';
        } else {
          t['did ' + o[2]] = 'Yapanı soruyorsun, {' + soz.toLowerCase() + '} özne: {' + o[1] + '}.';
          t['did ' + o[1]] = 'Özneyi sorarken {did} gelmez: {' + o[1] + '}.';
        }
        return { tur: 'yaz', zaman: 'kalip', kok: o[2], fiil: y ? kim + ' / ' + o[2] : o[2], tani: t, cumle: soz + ' ___' + (y ? '' : ' ' + o[3]) + '? It was ' + (y ? o[3] : kim) + '.', cevap: [c], tr: o[y ? 7 : 6], neden: y ? 'Yapılanı soruyorsun: {did} + özne + yalın fiil.' : 'Yapanı soruyorsun: {did} yok, fiil düz cümledeki gibi.' };
      },
      function () {
        var o = al(EDAT);
        return { tur: 'sec', cumle: o[0] + ' ___? “' + o[3] + '”',
          secenek: [o[1], [o[2], 'Kalıp {' + o[5] + '}. Edatı soruda da aynı kalır.'], ['it', 'Sorulan şey zaten başta. Sona {' + o[1] + '} kalır.']],
          tr: o[4], neden: '{' + o[5] + '}: edat cümlenin kuyruğunda kalır.' };
      },
      function () {
        var o = R.sec(OLUMSUZ);
        return { tur: 'sec', cumle: o[0] + ' ___ ' + o[2],
          secenek: [o[1], [o[3], 'Arkadaki kelimeye bak. Bu cümlenin yardımcısı {' + o[1] + '}.'], ['No', 'Olumsuz soru yardımcı fiille başlar: {' + o[1] + '}.']],
          tr: o[4], neden: 'Şaşkınlık bildiren olumsuz soru: yardımcı + {n’t} + özne.' };
      }
    ]
  });
})();
