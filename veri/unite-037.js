/* Ünite 37: Rica, teklif, izin, davet */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* Rica: [fiil, devamı, TR -r mısın] */
  var RICA = { gunluk: [['open', 'the window', 'Pencereyi açabilir misin'], ['pass', 'me the salt', 'Bana tuzu uzatabilir misin'], ['speak', 'more slowly', 'Daha yavaş konuşabilir misin'], ['wait', 'a moment', 'Bir dakika bekleyebilir misin']], kariyer: [['send', 'me the file', 'Bana dosyayı gönderebilir misin'], ['check', 'this page', 'Bu sayfayı kontrol edebilir misin'], ['call', 'the client', 'Müşteriyi arayabilir misin'], ['explain', 'that again', 'Onu bir daha açıklayabilir misin']] };
  /* İzin: [fiil, devamı, TR -bilir miyim] */
  var IZIN = { gunluk: [['use', 'your bathroom', 'Banyonuzu kullanabilir miyim'], ['sit', 'here', 'Buraya oturabilir miyim'], ['borrow', 'your bike', 'Bisikletini ödünç alabilir miyim'], ['try', 'this on', 'Bunu deneyebilir miyim']], kariyer: [['leave', 'early today', 'Bugün erken çıkabilir miyim'], ['ask', 'you a question', 'Size bir soru sorabilir miyim'], ['use', 'this desk', 'Bu masayı kullanabilir miyim'], ['take', 'a day off', 'Bir gün izin alabilir miyim']] };
  /* Davet, ikram: [devamı, to ile mi, fiil, TR] */
  var DAVET = [['some tea', false, '', 'Biraz çay ister misin?'], ['a piece of cake', false, '', 'Bir dilim pasta ister misin?'], ['with us', true, 'come', 'Bizimle gelmek ister misin?'], ['at my place', true, 'eat', 'Benim evde yemek ister misin?'], ['the garden', true, 'see', 'Bahçeyi görmek ister misin?']];
  function sec(t) { return R.sec(t[T.ayar.oku('baglam')] || t.gunluk); }

  T.unite({
    no: 37,
    slogan: 'Kapıyı kibarca çalmak',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı iyiliği isteyeceksin. Karşındaki kişiyi değiştir, cümle nasıl uzuyor? Ne kadar kibar, o kadar uzun mu?',
      gruplar: [['Ne istiyorsun?', ['Bir kalem', 'Seni eve bıraksın']], ['Kimden?', ['Kardeşinden', 'İş arkadaşından', 'Yeni komşundan']]],
      kur: function (s) {
        return [
          [{ durum: 'En rahatı.', parca: [['Can I', 'p-be'], ' have a pen?'], tr: 'Bir kalem alabilir miyim?' }, { durum: 'Bir adım daha yumuşak.', parca: [['Could I', 'p-be'], ' have a pen, please?'], tr: 'Bir kalem alabilir miyim, lütfen?' }, { durum: 'En yumuşağı: fikrini soruyorsun.', parca: [['Do you think I could', 'p-ing'], ' borrow a pen?'], tr: 'Acaba bir kalem ödünç alabilir miyim?' }],
          [{ durum: 'En rahatı.', parca: [['Can you', 'p-be'], ' take me home?'], tr: 'Beni eve bırakabilir misin?' }, { durum: 'Bir adım daha yumuşak.', parca: [['Could you', 'p-be'], ' take me home, please?'], tr: 'Beni eve bırakabilir misin, lütfen?' }, { durum: 'En yumuşağı: fikrini soruyorsun.', parca: [['Do you think you could', 'p-ing'], ' take me home?'], tr: 'Acaba beni eve bırakabilir misiniz?' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Üçü de aynı şeyi istedi. {can} rahat, {could} bir adım yumuşak, {Do you think ... could} en yumuşak. {could} burada geçmiş değil, **kibarlık** taşıyor.'
    },
    ogren: {
      sezdir: 'Türkçede “-ebilir misin, acaba, zahmet olmazsa” ile cümleyi yumuşatırız. İngilizcede bu işi yardımcı fiiller yapar: {Can you ... ? Could you ... ? Do you think you could ... ?} Kapıyı aynı elle çalıyorsun, yalnızca daha hafif.',
      mantik: [
        'Rica: {Can/Could you} + yalın fiil. İzin: {Can/Could I} + yalın fiil; {May I} daha resmîdir. {Do you think I could ...?} içinde sıra düzdür ve {can} değil {could} kullanılır.',
        'İkram ve davet: {Would you like} + isim ya da {to} + fiil. {Do you like tea?} zevkini sorar, {Would you like some tea?} çay ikram eder. Kendi isteğini de {I’d like ...} ile söylersen {I want}’tan çok daha kibar duyulur.'
      ],
      kurulum: [
        ['Rica', 'Could you help me, please?', 'sen yap'],
        ['İzin', 'Can I sit here? / Is it OK if I sit here?', 'ben yapayım'],
        ['İkram, davet', 'Would you like some soup? / Would you like to join us?', 'isim ya da to + fiil'],
        ['Kibar istek', 'I’d like a ticket to Bursa, please.', 'I want yerine']
      ],
      kullanim: [
        { ad: 'Rica', ac: 'Cevabı: {Sure. / Of course. / Sorry, I can’t right now.}', gunluk: [['Could you turn the music down a bit?', 'Müziği biraz kısabilir misin?']], kariyer: [['Do you think you could finish it by Friday?', 'Acaba cumaya kadar bitirebilir misin?']] },
        { ad: 'Bir şey isterken', ac: '{Can I have, Can I get, Could I have}. {Give me} emir gibi duyulur.', gunluk: [['Can I get two teas, please?', 'İki çay alabilir miyim, lütfen?']], kariyer: [['Could I have your name again, please?', 'Adınızı bir daha alabilir miyim, lütfen?']] },
        { ad: 'İzin', ac: '{Do you mind if I ...?} “sakıncası var mı” der. Olumlu cevap {No, not at all}: “Hayır, sakıncası yok”.', gunluk: [['Do you mind if I open the door? No, go ahead.', 'Kapıyı açmamın sakıncası var mı? Yok, buyur.'], ['Is it OK if I bring a friend?', 'Bir arkadaşımı getirsem olur mu?']], kariyer: [['Is it all right if I leave at four?', 'Dörtte çıksam olur mu?']] },
        { ad: 'Yardım teklifi', ac: '{Can I ...?} burada izin değil, tekliftir.', gunluk: [['Can I get you anything?', 'Sana bir şey getireyim mi?']], kariyer: [['Can I help you with that report?', 'O raporda sana yardım edeyim mi?']] },
        { ad: 'İkram ve davet', ac: 'Kabul: {Yes, please. / I’d love to.} Ret: {No, thanks. / I’d love to, but ...}', gunluk: [['Would you like to come for dinner on Saturday?', 'Cumartesi akşam yemeğine gelmek ister misin?']], kariyer: [['Would you like some more time?', 'Biraz daha zaman ister misiniz?']] }
      ],
      yazim: [
        ['Could you ... ?', 'Hızlı konuşmada “kucu” gibi duyulur. Yazıda ayrı iki kelime.']
      ],
      tuzaklar: [
        { yanlis: 'Do you want to help me, please?', dogru: 'Could you help me, please?', neden: '“Bana yardım etmek ister misin?” İngilizcede isteğini sorar, rica etmez. Rica {Can/Could you} ile yapılır.' },
        { yanlis: 'Do you like some cake?', dogru: 'Would you like some cake?', neden: '{Do you like} genel zevki sorar. İkram ederken {Would you like}.' },
        { yanlis: 'Do you think can I borrow this?', dogru: 'Do you think I could borrow this?', neden: 'Soru {Do you think} ile kuruldu. İçeride sıra düz olur ve {could} gelir.' },
        { yanlis: 'Would you like come with us?', dogru: 'Would you like to come with us?', neden: '{Would you like} ardından fiil gelirse araya {to} girer.' },
        { yanlis: 'I want a coffee.', dogru: 'I’d like a coffee, please.', neden: 'Kurallı bir cümle, ama garsona böyle söylemek sert duyulur. {I’d like} ya da {Can I have} yumuşatır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Do you mind if I sit here?', durum: 'Trende yanındaki boş koltuğu gösteren biri bunu soruyor. Oturmasını istiyorsan ne dersin?', secenekTr: true,
        secenek: ['“Hayır, sakıncası yok.”', ['“Evet, sakıncası var.”', '{mind} “sakınca görmek” demek. “Evet” dersen oturmasını istemediğin anlaşılır.'], ['“Evet, ben oturuyorum.”', 'Soru senin oturmanla ilgili değil, onun için izin istiyor.']],
        tr: 'Buraya oturmamın sakıncası var mı?', neden: '{Do you mind ...?} sorusuna izin verirken {No, not at all} denir.', ipucu: ['{mind}: sakınca görmek.', 'İzin vermek için “sakıncası yok” demen gerek.'] },
      { id: 'n2', tur: 'diz', durum: 'Markette rafın en üstüne yetişemiyorsun. Uzun boylu birine sesleniyorsun.', tr: 'Bana yardım edebilir misiniz, lütfen?', parca: ['Could', 'you', 'help', 'me,', 'please?'], sahte: ['to help'],
        neden: 'Tanımadığın birinden rica: {Could you} + yalın fiil.', ipucu: ['Kibar rica hangi yardımcıyla başlar?', '{Could you} yanında {to} olmaz.'] },
      { id: 'n3', tur: 'sec', durum: 'Misafirin geldi, çay hazır.', cumle: '___ some tea?',
        secenek: ['Would you like', ['Do you like', 'Bu genel zevkini sorar. İkram ederken {Would you like}.'], ['Would you like to', '{some tea} bir isim. {to} yalnızca fiilden önce gelir.']],
        tr: 'Biraz çay ister misin?', neden: 'Zevkini sormuyor, çay ikram ediyorsun. {Do you like some tea?} bu yüzden ikram sayılmaz.', ipucu: ['Çayı sevip sevmediğini mi soruyorsun, ikram mı ediyorsun?', '{some tea} fiil mi, isim mi?'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'use', fiil: 'could / I / use', durum: 'Yeni tanıştığın iş arkadaşının şarj aletini ödünç alacaksın.', cumle: 'Excuse me, ___ your charger for a minute?', cevap: ['could I use', 'can I use', 'may I use'],
        kural: 'İzin: {Could I} + yalın fiil.', tani: { 'I could use': 'Soruda {could} öznenin önüne geçer: {could I use}.', 'do I use': '{do I} genel bir düzeni sorar. İzin {could I} ile istenir.' },
        tr: 'Pardon, şarj aletinizi bir dakika kullanabilir miyim?', neden: 'İzin isterken {Could I}; {Can I} biraz daha rahat, {May I} daha resmî.', ipucu: ['İşi sen yapacaksın: {you} mu, {I} mı?', 'Yardımcı fiil öznenin önünde.'] },
      { id: 'n5', tur: 'sec', durum: 'Yeni komşundan hafta sonu kedine bakmasını isteyeceksin. Çekiniyorsun.', cumle: 'Do you think ___ after my cat this weekend?',
        secenek: ['you could look', ['could you look', 'Soru {Do you think} ile kuruldu. İçeride sıra düz: {you could}.'], ['you could to look', '{could} yanında {to} olmaz.']],
        tr: 'Acaba bu hafta sonu kedime bakabilir misiniz?', neden: '{Do you think} + düz sıra + {could}: en yumuşak rica.', ipucu: ['Soru zaten kuruldu. İçeride özne nerede?', 'Bu kalıpta {can} değil {could} gelir.'] },
      { id: 'n6', tur: 'diz', durum: 'Yeni taşınan Nora’yı evinize çağırıyorsun.', tr: 'Maçı bizimle izlemek ister misin?', parca: ['Would', 'you', 'like', 'to watch', 'the match', 'with us?'], sahte: ['watching'],
        neden: 'Birini davet ediyorsun. Davetin arkasından bir iş gelirse araya {to} girer: {to watch}.', ipucu: ['Davet sorusu {Would} ile başlar.', '{like} ardından {to} + fiil.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'like', fiil: 'would / like', durum: 'Bilet gişesindesin. Kibarca iki bilet istiyorsun.', cumle: 'Hello. I ___ two tickets to Bursa, please.', cevap: ['would like'],
        tani: { like: '{I like} “severim” demek. İstek için {I’d like}.', want: 'Anlaşılır ama sert duyulur. Kibar yol {I’d like}.', 'will like': '{I’ll like} “seveceğim” olur. İstek için {I’d like}.' },
        tr: 'Merhaba. Bursa’ya iki bilet istiyorum, lütfen.', neden: '{I want} gişede sert duyulur. {I would like} aynı isteği kibarca söyler, kısası {I’d like}.', ipucu: ['{I want} yerine ne diyordun?', '{I’d} = {I would}.'] },
      { id: 'n8', tur: 'sec', durum: 'Kalabalık bir kafede boş bir sandalye buldun. Masadakilere soruyorsun.', cumle: 'Is it OK ___ this chair?',
        secenek: ['if I take', ['that I take', 'İzin kalıbı {Is it OK if ...?} ile kurulur.'], ['if I will take', '{if} yarısında {will} kullanılmaz (Ünite 25).']],
        tr: 'Bu sandalyeyi alsam olur mu?', neden: 'Sandalyeyi henüz almadın, izin istiyorsun: “alsam olur mu?” {if} yarısında {will} değil present gelir.', ipucu: ['“-sam olur mu?” içindeki “-sa” hangi kelime?', '{if} yarısında {will} yok.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'could / you / say', durum: 'Hat kötü, Nora’nın son cümlesini kaçırdın.', diyalog: [['Nora', '... so I’ll be there at half past ...'], ['Sen', 'Sorry, ___ that again, please?'], ['Nora', 'Half past six!']], cevap: ['could you say', 'can you say'],
        tani: { 'you could say': 'Soruda {could} öznenin önüne geçer: {could you say}.', 'would you like to say': 'Bu bir davet gibi duyulur. Rica: {could you say}.' },
        tr: 'Pardon, onu bir daha söyler misin, lütfen?', neden: 'Rica: {Could you say that again?} Konuşmada en çok işine yarayacak cümlelerden biri.', ipucu: ['Bir daha söylemesini rica ediyorsun.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: 'could / I / have', durum: 'Lokantada hesap istiyorsun.', diyalog: [['Garson', 'Was everything all right?'], ['Sen', 'Yes, it was delicious. ___ the bill, please?']], cevap: ['Could I have', 'Can I have', 'Could we have', 'Can we have', 'May I have', 'Can I get', 'Could I get'],
        tani: { 'I want': 'Anlaşılır ama sert duyulur. Lokantada {Could I have ...?} beklenir.', 'can you give me': 'Olur, ama biraz emir gibi. {Could I have} daha doğal.' },
        tr: 'Evet, çok lezzetliydi. Hesabı alabilir miyim, lütfen?', neden: 'Bir şey isterken {Could I have ...?} ya da {Can I get ...?}', ipucu: ['“Alabilir miyim?” Fiil {have}.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem turiste ikramda bulundu, turist şaşırdı.', diyalog: [['Kerem', '{Do you like Turkish delight?} dedim, {Yes, I do} deyip gitti.', 'tr'], ['Mina', 'Sevip sevmediğini sormuşsun, ikram etmemişsin ki.', 'tr']],
        secenek: ['Mina haklı. İkram için {Would you like some Turkish delight?}', ['Kerem haklı, turist kabalık etmiş.', 'Turist soruyu tam cevapladı: seviyorum. İkram edildiğini anlayamadı.'], ['İkisi de değil. {Do you want to like it?} olmalı.', 'Böyle bir kalıp yok. İkramda {Would you like some ...?} kullanılır.']],
        tr: 'Biraz lokum ister misiniz?', neden: '{Do you like} genel zevki sorar, turist de onu cevapladı. İkram etmek için {Would you like} gerekirdi.', ipucu: ['Turistin cevabı hangi soruya uygun?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora ilk kez evine geldi. Onu karşıla: bir ikramda bulun, bir yardım teklif et, bir ricada bulun ve onu bir şeye davet et.', diyalog: [['Nora', 'Hi! What a lovely flat!'], ['Sen', '...']],
        olcut: ['İkram {Would you like some}.', 'Davet {Would you like to}.', 'Rica {Could you}, teklif {Can I}.'], ornek: 'Welcome! Can I take your coat? Would you like some coffee? Could you close the door, please? The cat runs out! Would you like to see the garden?' },
      { id: 'o5', tur: 'sec', durum: 'Çocuğunun okul gösterisi var, dörtte çıkman gerek. Müdürle konuşuyorsun.', diyalog: [['Sen', 'Is it all right if I ___ at four today?'], ['Müdür', 'Of course. Enjoy the show!']],
        secenek: ['leave', ['to leave', '{if I} ardından {to} gelmez, present gelir.'], ['will leave', '{if} yarısında {will} kullanılmaz.']],
        tr: 'Bugün dörtte çıksam olur mu?', neden: 'Dörtte çıkmak ileride bir iş. İzin sorusunun {if} yarısında yine de present gelir: {leave}.', ipucu: ['{if} yarısının sevdiği zaman hangisiydi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'join', fiil: 'would / you / like / join', durum: 'Ekipçe yemeğe çıkıyorsunuz. Yeni gelen Sam masasında yalnız.', diyalog: [['Sen', 'We’re going out for lunch. ___ us?'], ['Sam', 'I’d love to, thanks!']], cevap: ['Would you like to join', 'Do you want to join'],
        tani: { 'would you like join': '{like} ile fiil arasında {to} gerekir: {Would you like to join}.', 'do you like to join': 'Bu genel zevki sorar. Davet: {Would you like to join}.' },
        tr: 'Öğle yemeğine çıkıyoruz. Bize katılmak ister misin?', neden: 'Davet: {Would you like to} + yalın fiil. Arkadaş arasında {Do you want to} da olur.', ipucu: ['Sam {I’d love to} dedi. İçinde bir {to} saklı.'] },
      { id: 'o7', tur: 'diz', durum: 'Kursta yeni tanıştığın birinden kitabını rica edeceksin.', tr: 'Acaba kitabını ödünç alabilir miyim?', parca: ['Do you think', 'I', 'could', 'borrow', 'your book?'], sahte: ['can'],
        neden: 'Soruyu {Do you think} kurdu, içerideki cümle düz kalır. {could} da ricayı yumuşatır.', ipucu: ['Bu kalıpta {can} mi, {could} mu yer alıyordu?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Bugün gerçekten ihtiyaç duyduğun beş küçük iyiliği düşün. Her birini farklı bir kişiden, ona uygun kibarlıkta iste: kardeşin, komşun, bir yabancı, patronun, bir garson.',
        olcut: ['{Can you, Could you, Do you think you could} üçü de geçti.', 'Kişi değişince kibarlık da değişti.', 'Hepsini yüzüme bir gülümseme koyarak sesli söyledim.'], ornek: 'Can you bring my charger, please? Could you keep this parcel for me? Excuse me, could you tell me the time? Do you think I could take Friday off? Could we have some more bread, please?' },
      { id: 'z2', tur: 'uret', enAz: 6, gunluk: 'Bir lokanta sahnesi yaz: masa iste, menü iste, sipariş ver, bir sorun bildir, hesabı iste. Garsonun sözlerini de sen yaz.', kariyer: 'Bir otel resepsiyonu sahnesi yaz: oda iste, erken giriş için izin iste, bir sorun bildir, yardım iste. Görevlinin sözlerini de sen yaz.',
        olcut: ['Hiçbir yerde {I want} ya da {Give me} yok.', '{I’d like}, {Could I} ve {Would you like} geçti.', 'İki rolü de sesli canlandırdım.'], ornek: 'Good morning. I’d like a room for two nights, please. Of course. Would you like a sea view? Yes, please! Is it OK if we leave our bags now? Sure, no problem. Excuse me, the shower isn’t working. Could you send someone? I’m so sorry. Can I offer you another room?' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Üç davet al ve nazikçe cevapla: birini sevinçle kabul et, birini nedenini söyleyerek geri çevir, birinde başka bir gün öner. Davetleri de sen yaz.',
        olcut: ['Kabul: {I’d love to}.', 'Ret: {I’d love to, but ...} ve gerçek bir neden.', 'Karşı öneri {Could we} ya da {How about} ile.'], ornek: 'Would you like to come to my concert? I’d love to! What time does it start? Would you like to go camping with us? I’d love to, but my parents are visiting. Would you like to have lunch today? I’m busy today. Could we meet tomorrow?' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulamalar senden izin ister ve sana teklif sunar: {Would you like to save this?} Bir örnek bul. İzin mi, davet mi, teklif mi? Aynı şeyi bir arkadaşına nasıl söylerdin? Sonra telefonuna daha kibar bir cümle yaz.',
        olcut: ['Gerçek bir örnek buldum.', 'Türünü söyledim ve arkadaş diline çevirdim.', 'Kendi cümlem {Could I} ya da {Would you like} ile.'], ornek: 'Would you like to save this photo? It’s an offer. To a friend: Do you want this photo? My phone should say: Excuse me, could I update myself tonight, please?' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Excuse me, could you ___ me how to get to the old bridge?', secenek: ['tell', ['to tell', '{could you} yanında {to} olmaz.'], ['told', '{could you} yanında fiil yalın kalır.'], ['say', '{say} yanına doğrudan kişi almaz. {tell me} olur.']], tr: 'Pardon, eski köprüye nasıl gidebileceğimi söyler misiniz?', neden: '{Could you tell me ...?}: yol ve bilgi sorarken en kullanışlı kalıp.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'try', fiil: 'would like / to / try', cumle: 'Hello. I ___ these shoes on, please.', cevap: ['would like to try'], tani: { 'would like try': '{like} ile fiil arasında {to} gerekir.', 'want to try': 'Anlaşılır. Daha kibarı {I’d like to try}.' }, tr: 'Merhaba. Bu ayakkabıları denemek istiyorum, lütfen.', neden: 'Kibar istek: {I’d like to} + yalın fiil.' },
      { id: 'h3', tur: 'sec', cumle: 'Would you like ___ for a walk?', secenek: ['to go', ['go', '{like} ile fiil arasında {to} gerekir.'], ['going', '{would like} ardından {-ing} değil {to} + fiil gelir.'], ['to going', '{to}’dan sonra yalın fiil gelir.']], tr: 'Yürüyüşe çıkmak ister misin?', neden: 'Davet: {Would you like to go}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'close', fiil: 'if / I / close', cumle: 'The sun is in my eyes. Do you mind ___ the curtains?', cevap: ['if I close'], tani: { 'if i will close': '{if} yarısında {will} kullanılmaz.', closing: '{Do you mind closing ...?} kurulur, ama “sen kapatır mısın” demektir. İzin istiyorsan {if I close}.' }, tr: 'Güneş gözüme giriyor. Perdeleri kapatmamın sakıncası var mı?', neden: 'İzin: {Do you mind if I} + present.' },
      { id: 'h5', tur: 'sec', cumle: 'You look cold. Can I ___ you a blanket?', secenek: ['get', ['to get', '{Can I} yanında {to} olmaz.'], ['got', '{Can I} yanında fiil yalın kalır.'], ['getting', '{Can I} yanında fiil yalın kalır.']], tr: 'Üşümüş görünüyorsun. Sana battaniye getireyim mi?', neden: '{Can I get you ...?}: yardım ve ikram teklifi.' },
      { id: 'h6', tur: 'diz', tr: 'Size bir soru sorabilir miyim?', parca: ['Could', 'I', 'ask', 'you', 'a question?'], sahte: ['Do'], neden: 'İzin: {Could I} + yalın fiil. Resmî ortamda {May I}.' }
    ],

    uret: [
      function () {
        var r = sec(RICA), t = {};
        t['you could ' + r[0]] = 'Soruda {could} öznenin önüne geçer.';
        t['could you to ' + r[0]] = '{could you} yanında {to} olmaz.';
        return { tur: 'yaz', zaman: 'kalip', kok: r[0], fiil: 'could / you / ' + r[0], tani: t, cumle: '___ ' + r[1] + ', please?', cevap: ['Could you ' + r[0], 'Can you ' + r[0]], tr: r[2] + ', lütfen?', neden: 'Rica: {Could you} + yalın fiil.' };
      },
      function () {
        var z = sec(IZIN);
        return { tur: 'sec', cumle: 'Is it OK if I ___ ' + z[1] + '?',
          secenek: [z[0], ['will ' + z[0], '{if} yarısında {will} kullanılmaz.'], ['to ' + z[0], '{if I} ardından {to} gelmez.'], [T.dil.ing(z[0]), '{if I} ardından çekimli fiil gelir, {-ing} tek başına kalmaz.']],
          tr: z[2] + '? Olur mu?', neden: 'İzin: {Is it OK if I} + present.' };
      },
      function () {
        var d = R.sec(DAVET), c = d[1] ? 'to ' + d[2] : '';
        return { tur: 'sec', cumle: '___ ' + (c ? c + ' ' : '') + d[0] + '?',
          secenek: ['Would you like', ['Do you like', '{Do you like} genel zevki sorar. ' + (c ? 'Davet' : 'İkram') + ' {Would you like} ile yapılır.'], ['Would you', '{like} eksik. {Would you} tek başına “-r mısın” olurdu.'], ['Are you like', '{Are you like} “benziyor musun” gibi kalır; kalıp {Would you like}.']],
          tr: d[3], neden: c ? 'Davet: {Would you like to} + yalın fiil.' : 'İkram: {Would you like} + isim.' };
      }
    ]
  });
})();
