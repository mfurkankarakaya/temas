/* Ünite 40: if I had known ..., I wish I had known ... */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [gerçek, fiil, devamı, ana fiil, devamı, gerçek TR, -seydim TR, -rdım TR, keşke TR] */
  var OLMADI = {
    gunluk: [['I didn’t know about the party.', 'know', 'about it', 'come', '', 'Partiden haberim yoktu.', 'Bilseydim', 'gelirdim', 'Keşke bilseydim.'], ['I didn’t see your message.', 'see', 'it', 'answer', 'you', 'Mesajını görmedim.', 'Görseydim', 'sana cevap verirdim', 'Keşke görseydim.'], ['We didn’t leave early.', 'leave', 'early', 'catch', 'the bus', 'Erken çıkmadık.', 'Erken çıksaydık', 'otobüse yetişirdik', 'Keşke erken çıksaydık.'], ['We didn’t bring a map.', 'bring', 'a map', 'find', 'the beach', 'Harita getirmedik.', 'Harita getirseydik', 'plajı bulurduk', 'Keşke harita getirseydik.']],
    kariyer: [['I didn’t read the email.', 'read', 'it', 'prepare', 'the room', 'E-postayı okumadım.', 'Okusaydım', 'salonu hazırlardım', 'Keşke okusaydım.'], ['I didn’t ask for help.', 'ask', 'for help', 'finish', 'on time', 'Yardım istemedim.', 'Yardım isteseydim', 'zamanında bitirirdim', 'Keşke yardım isteseydim.'], ['We didn’t check the date.', 'check', 'it', 'book', 'another hotel', 'Tarihi kontrol etmedik.', 'Kontrol etseydik', 'başka bir otel ayırtırdık', 'Keşke kontrol etseydik.'], ['We didn’t speak to Mina.', 'speak', 'to her', 'choose', 'a better name', 'Mina’yla konuşmadık.', 'Onunla konuşsaydık', 'daha iyi bir ad seçerdik', 'Keşke onunla konuşsaydık.']]
  };
  function olmadi() { var o = R.sec(OLMADI[T.ayar.oku('baglam')] || OLMADI.gunluk); return { o: o, k: /^We/.test(o[0]) ? 'we' : 'I', a: T.dil.v3(o[1]), b: T.dil.v3(o[3]) }; }
  function son(s) { return s ? ' ' + s : ''; }

  T.unite({
    no: 40,
    slogan: 'Bilseydim yapardım',
    kesif: {
      tur: 'tablo',
      giris: 'Bir önceki ünitede şu anı tersine çevirdik. Şimdi **dünü** tersine çeviriyoruz. “Şu an”dan “o gün”e geç: iki yarıya da ne ekleniyor?',
      gruplar: [['Durum', ['Haberim yok', 'Açım', 'Yorgunuz']], ['Ne zaman?', ['Şu an', 'O gün']]],
      kur: function (s) {
        return [
          [{ parca: ['If I ', ['knew', 'p-s'], ', I', ['’d tell', 'p-be'], ' you.'], tr: 'Bilsem sana söylerdim.' }, { parca: ['If I', ['’d known', 'p-ing'], ', I', ['’d have told', 'p-ing'], ' you.'], tr: 'Bilseydim sana söylerdim.' }],
          [{ parca: ['If I ', ['weren’t', 'p-s'], ' hungry, I', ['’d wait', 'p-be'], ' for Ece.'], tr: 'Aç olmasam Ece’yi beklerdim.' }, { parca: ['If I ', ['hadn’t been', 'p-ing'], ' hungry, I', ['’d have waited', 'p-ing'], ' for Ece.'], tr: 'Aç olmasaydım Ece’yi beklerdim.' }],
          [{ parca: ['If we ', ['weren’t', 'p-s'], ' tired, we', ['’d dance', 'p-be'], '.'], tr: 'Yorgun olmasak dans ederdik.' }, { parca: ['If we ', ['hadn’t been', 'p-ing'], ' tired, we', ['’d have danced', 'p-ing'], '.'], tr: 'Yorgun olmasaydık dans ederdik.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Şu an: {if} + past, {would}. O gün: {if} + {had} + üçüncü biçim, {would have} + üçüncü biçim. Türkçede ana yarı değişmedi (“söylerdim”), İngilizcede **iki yarı da** geriye gitti.'
    },
    ogren: {
      sezdir: 'Arkadaşın hastaneden çıkmış, sen yeni duyuyorsun. “Bilseydim gelirdim!” {If I’d known, I’d have come!} Bilmiyordun, gitmedin. İkisi de olup bitti; geriye yalnızca “öyle olsaydı” kalıyor.',
      mantik: [
        '{if} + {had} + üçüncü biçim, geçmişte **olmamış** bir şeyi olmuş gibi düşünür. Ana yarı {would have} + üçüncü biçim: {If you had called, I would have waited.} Gerçek: aramadın, beklemedim.',
        '{I wish} + {had} + üçüncü biçim “keşke ...-seydim” der: {I wish I had studied more.} Sonuç şu ana uzanıyorsa ana yarı {would} + yalın fiil olur: {If I’d slept, I wouldn’t be so tired now.} {would have} yerine {could have} ve {might have} da gelebilir.'
      ],
      kurulum: [
        ['Olmamış koşul', 'If I had heard it, I would have laughed.', 'had + 3. biçim, would have + 3. biçim'],
        ['Olmasaydı', 'If it hadn’t rained, we’d have gone out.', 'yağdı, çıkmadık'],
        ['Keşke', 'I wish I’d listened. / I wish I hadn’t said that.', 'wish + had + 3. biçim'],
        ['Sonucu bugüne uzanan', 'If I’d gone to bed early, I’d feel better now.', 'would + yalın fiil']
      ],
      kullanim: [
        { ad: 'Öyle olsaydı', ac: 'Gerçeği tersine çevir: iki yarı da olmadı.', gunluk: [['If you’d told me, I’d have cooked more.', 'Söyleseydin daha çok pişirirdim.'], ['We’d have got lost if Ece hadn’t been with us.', 'Ece yanımızda olmasaydı kaybolurduk.']], kariyer: [['If we’d started earlier, we’d have finished on Friday.', 'Daha erken başlasaydık cuma günü bitirirdik.']] },
        { ad: 'Keşke ...-seydim', ac: 'Olmuş bitmiş bir şeye üzülüyorsun; artık değiştiremezsin.', gunluk: [['I wish I’d brought my camera.', 'Keşke fotoğraf makinemi getirseydim.'], ['I wish I hadn’t eaten the last piece.', 'Keşke son dilimi yemeseydim.']], kariyer: [['I wish we’d asked more questions.', 'Keşke daha çok soru sorsaydık.']] },
        { ad: 'could have, might have', ac: 'Yapabilirdik ya da belki yapardık.', gunluk: [['If it hadn’t been so late, we could have watched another film.', 'Bu kadar geç olmasaydı bir film daha izleyebilirdik.']], kariyer: [['If I’d applied, I might have got the job.', 'Başvursaydım belki işi alırdım.']] },
        { ad: 'Dünün sonucu bugün', ac: '{if} yarısı geçmişte, ana yarı şimdide.', gunluk: [['If I’d worn a hat, my face wouldn’t be red now.', 'Şapka taksaydım yüzüm şimdi kırmızı olmazdı.']], kariyer: [['If she hadn’t moved, she’d still be our manager.', 'Taşınmasaydı hâlâ müdürümüz olurdu.']] },
        { ad: 'glad ile wish', ac: '{I’m glad I saw it} (gördüm), {I wish I’d seen it} (görmedim).', gunluk: [['I’m glad I came. / I wish I’d come.', 'İyi ki geldim. / Keşke gelseydim.']], kariyer: [['I’m glad we met them. / I wish we’d met them.', 'İyi ki onlarla tanıştık. / Keşke onlarla tanışsaydık.']] }
      ],
      yazim: [
        ['If I’d seen you, I’d have stopped.', 'İlk ’d = had (arkasında üçüncü biçim). İkinci ’d = would (arkasında have).'],
        ['would have → would’ve', 'Kulağa of gibi gelir, yazıda have.']
      ],
      tuzaklar: [
        { yanlis: 'If I would have known, I would have come.', dogru: 'If I had known, I would have come.', neden: 'İki yarıya da {would have} koymak dengeli görünür, konuşmada duyulduğu da olur. Ölçünlü kullanımda {if} yarısı {had} ister.' },
        { yanlis: 'If I knew yesterday, I would have told you.', dogru: 'If I had known yesterday, I would have told you.', neden: '{knew} şu anın hayali (Ünite 39). Dünü tersine çevirmek için bir adım daha: {had known}.' },
        { yanlis: 'I wish I didn’t eat so much last night.', dogru: 'I wish I hadn’t eaten so much last night.', neden: '“Yemeseydim” dün geceye bakıyor. {wish} + {had} + üçüncü biçim.' },
        { yanlis: 'If you had asked, I would helped.', dogru: 'If you had asked, I would have helped.', neden: 'Ana yarıda da geçmiş var: {would} ile üçüncü biçim arasında {have} gerekir.' },
        { yanlis: 'I wish I would have studied music.', dogru: 'I wish I had studied music.', neden: '{wish} yanında {would have} değil {had} gelir.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'If I’d heard you, I would have turned round.', durum: 'Dün arkasından seslendiğin arkadaşın bunu söylüyor. Ne olmuş?', secenekTr: true,
        secenek: ['Seni duymamış, bu yüzden dönmemiş.', ['Seni duymuş ama dönmemiş.', 'Cümle gerçeğin tersini kurar: {If I’d heard you} “duymadım” demek.'], ['Seni duymuş ve dönmüş.', 'İkisi de olmadı. {would have turned} “dönerdim (ama dönmedim)”.']],
        tr: 'Seni duysaydım dönerdim.', neden: '{if} + {had heard} + {would have turned}: iki yarı da olmadı.', ipucu: ['{I’d heard}: olmuş mu, olmamış mı?', 'Her yarıyı tersine çevir, gerçeği bulursun.'] },
      { id: 'n2', tur: 'diz', durum: 'Misafirler haber vermeden geldi, yemek yetmedi.', tr: 'Arasaydınız daha çok pişirirdim.', parca: ['If', 'you’d called,', 'I would', 'have', 'cooked', 'more.'], sahte: ['cook'],
        neden: 'Aramadılar, az pişirdin. Ana yarı: {would have} + üçüncü biçim.', ipucu: ['Ana yarıda {would} yalnız mı, {have} ile mi?', '{have} yanında hangi biçim gelir?'] },
      { id: 'n3', tur: 'sec', durum: 'Dün müze kapalıydı, bir saat yol gitmiştiniz.', cumle: 'If we ___ the website, we wouldn’t have gone.',
        secenek: ['had checked', ['checked', '{wouldn’t have gone} geçmişte kalmış bir hayal. {if} yarısı da {had} + üçüncü biçim ister.'], ['would have checked', '{would have} ana yarıda durur. {if} yarısında {had checked}.']],
        tr: 'Siteye baksaydık gitmezdik.', neden: 'Bakmadınız, gittiniz: {if we had checked}.', ipucu: ['Ana yarıda {wouldn’t have} var. {if} yarısı hangi adımda?', '{had} + üçüncü biçim.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'bring', fiil: 'had / bring', durum: 'Akşam serinledi, ceketin evde.', cumle: 'It’s freezing! I wish I ___ my jacket.', cevap: ['had brought'],
        tani: { brought: '{wish} geçmişe bakarken {had} ister: {had brought}.', 'would have brought': '{wish} yanında {would have} değil {had brought} gelir.', 'have brought': '{have} değil {had}: gerçeğin tersini geçmişte kuruyorsun.' },
        tr: 'Buz gibi! Keşke ceketimi getirseydim.', neden: 'Ceket evde kaldı, dünü değiştiremezsin. Geçmişe pişmanlıkta {I wish} arkasına {had} + üçüncü biçim gelir.', ipucu: ['“Getirseydim”: geçmişe pişmanlık.', '{had} + {bring} fiilinin üçüncü biçimi.'] },
      { id: 'n5', tur: 'sec', durum: 'Navigasyon sizi kurtardı.', cumle: 'If we hadn’t had a phone, we ___ lost.',
        secenek: ['would have got', ['would get', '{if} yarısı geçmişte. Ana yarı da {would have} + üçüncü biçim ister.'], ['had got', '{had} {if} yarısının parçası. Ana yarıda {would have} gelir.']],
        tr: 'Telefonumuz olmasaydı kaybolurduk.', neden: 'Telefon vardı, kaybolmadınız: {would have got}.', ipucu: ['Ana yarı “olurdu” kısmı.', '{would} + {have} + üçüncü biçim.'] },
      { id: 'n6', tur: 'diz', durum: 'Bir filme yirmi dakika dayanabildiniz.', tr: 'Keşke o filmi seçmeseydik.', parca: ['I wish', 'we', 'hadn’t', 'chosen', 'that film.'], sahte: ['chose'],
        neden: 'Seçtiniz, pişmansınız: {wish} + {hadn’t} + üçüncü biçim.', ipucu: ['Seçtiniz. Tersi olumsuz olur.', '{choose, chose, ...}'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'help', fiil: 'would / have / help', durum: 'Nora bütün duvarları tek başına boyamış. Sana hiç söylememiş.', cumle: 'If you’d told me, I ___ you.', cevap: ['would have helped', 'could have helped'],
        tani: { 'would help': 'Boya bitti. {if} yarısı da geçmişte: {would have helped}.', 'had helped': '{had} {if} yarısının parçası. Ana yarı: {would have helped}.' },
        tr: 'Bana söyleseydin sana yardım ederdim.', neden: 'Söylemedi, yardım etmedin: {would have} + üçüncü biçim.', ipucu: ['{you’d told} = {you had told}. Olay geçmişte.', 'Ana yarı: {would} + {have} + ...'] },
      { id: 'n8', tur: 'sec', durum: 'Dün gece dörtte yattın, şu anda başın masaya düşüyor.', cumle: 'If I had gone to bed early, I ___ so tired now.',
        secenek: ['wouldn’t be', ['wouldn’t have been', '{now} şu anı söylüyor. Sonuç bugünde: {wouldn’t} + yalın {be}.'], ['weren’t', 'Ana yarıda {would} eksik.']],
        tr: 'Erken yatsaydım şimdi bu kadar yorgun olmazdım.', neden: 'Neden dün, sonuç {now}: {wouldn’t be}.', ipucu: ['Yorgunluk dün müydü, şimdi mi?', '{now} varsa ana yarı şu anda.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'know', fiil: 'had / know', durum: 'Ece et yemiyormuş. Bunu tavuğu masaya koyunca öğrendin.', diyalog: [['Ece', 'Sorry, I don’t eat meat.'], ['Sen', 'Oh no! If I ___, I’d have made something else.']], cevap: ['had known'],
        tani: { knew: '{knew} şu anın hayali. Yemek yapılmış bile: {had known}.', 'would have known': '{if} yarısında {would have} değil {had known} gelir.' },
        tr: 'Eyvah! Bilseydim başka bir şey yapardım.', neden: 'Bilmiyordun, yaptın: {if I had known}.', ipucu: ['“Bilsem” değil, “bilseydim”.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: 'you / would / have / do', durum: 'Kerem çantasını trende bulan kadını anlatıyor.', diyalog: [['Kerem', 'A woman found my bag and called me.'], ['Sen', 'How lucky! What ___ if she hadn’t called?']], cevap: ['would you have done'],
        tani: { 'would you do': 'Kadın aradı, olay kapandı. Geçmişteki hayal: {would you have done}.', 'had you done': 'Ana yarıda {would have} gerekir: {would you have done}.' },
        tr: 'Ne şans! Aramasaydı ne yapardın?', neden: 'Kadın aradı, çanta bulundu; sen tersini hayal ediyorsun. Geçmişin hayalinde ana yarı {would have} ister.', ipucu: ['Soruda {would} öne geçer, {have} yerinde kalır.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Konser dün akşamdı. İki arkadaş bu sabah konuşuyor.', diyalog: [['Kerem', 'I’m glad I went.'], ['Mina', 'I wish I’d gone.']],
        secenek: ['Kerem gitti, Mina gitmedi.', ['İkisi de gitti.', '{I wish I’d gone} gerçeğin tersini söyler: Mina gitmedi ve pişman.'], ['Mina gitti, Kerem gitmedi.', '{I’m glad I went} gerçeği olduğu gibi söyler: Kerem gitti.']],
        tr: 'Kerem: İyi ki gittim. Mina: Keşke gitseydim.', neden: '{glad} + olan, {wish} + {had} + olmayan.', ipucu: ['Hangisi pişman?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora kaçırdığı uçağı anlatıyor. Ona sen de bir “-seydi” hikâyesi anlat: ne oldu, ne olsaydı farklı olurdu, neyi keşke yapsaydın?', diyalog: [['Nora', 'If I’d left home ten minutes earlier, I would have caught my flight!'], ['Sen', '...']],
        olcut: ['Önce gerçeği past simple ile söyledim.', '{If} yarısında {had}, ana yarıda {would have}.', 'Bir {I wish I had / hadn’t} cümlem var.'], ornek: 'I know that feeling! Last year I forgot my passport. If I’d checked my bag, I would have seen it on the table. My brother drove back to get it. If he hadn’t helped me, I would have missed my flight. I wish I’d made a list!' },
      { id: 'o5', tur: 'sec', durum: 'Site bu sabah çöktü. Yedek almamıştınız.', diyalog: [['Müdür', 'Can we get the files back?'], ['Sen', 'No. If we ___ them last week, we wouldn’t have this problem now.']],
        secenek: ['had saved', ['saved', '{last week}: geçmişteki bir “olmadı”. {had} + üçüncü biçim.'], ['would have saved', '{would have} {if} yarısına girmez.']],
        tr: 'Hayır. Onları geçen hafta kaydetseydik şimdi bu sorunumuz olmazdı.', neden: 'Neden geçmişte ({had saved}), sonuç şimdi ({wouldn’t have this problem}).', ipucu: ['{last week} hangi adımı çağırıyor?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'had / not / say', durum: 'Sam bir şakasıyla Mina’yı üzdü, pişman.', diyalog: [['Sam', 'Mina is still angry. I wish I ___ that.'], ['Sen', 'Call her and say sorry.']], cevap: ['hadn’t said'],
        tani: { 'did not say': 'Söyledi bile. Geçmişe pişmanlık {had} ister: {hadn’t said}.', 'would not have said': '{wish} yanında {would have} değil {had}: {hadn’t said}.', 'had said': 'Bu “keşke söyleseydim” olur. Sam söylemiş ve pişman: {hadn’t said}.' },
        tr: 'Mina hâlâ kızgın. Keşke onu söylemeseydim.', neden: 'Gerçekte söyledi ve pişman. {I wish} geçmişi tersine çevirir: söyledi → {hadn’t said}.', ipucu: ['Söylemiş mi, söylememiş mi? Keşke tersi olurdu.'] },
      { id: 'o7', tur: 'diz', durum: 'Kütüphaneci son kopyayı az önce vermiş.', tr: 'Beş dakika önce gelseydin onu alabilirdin.', parca: ['If', 'you’d come', 'five minutes earlier,', 'you', 'could', 'have', 'had it.'], sahte: ['can'],
        neden: '{could have} + üçüncü biçim: “alabilirdin”. {had it}: ona sahip olurdun.', ipucu: ['“Alabilirdin”: {can}’in geçmişteki hayali {could have}.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Hayatını değiştiren küçük bir tesadüfü anlat. O gün başka bir şey olsaydı bugün ne farklı olurdu? Geriye doğru üç halka kur.',
        olcut: ['Olanlar past simple.', 'Olmamışlar {had} + {would have}.', 'En az bir sonuç bugüne uzanıyor ({would} + yalın fiil).'], ornek: 'I missed a bus in 2015. I went into a cafe and met Ece. If I hadn’t missed that bus, I wouldn’t have gone into the cafe. If I hadn’t gone in, I wouldn’t have met her. If we hadn’t met, I would have stayed in Ankara. And I wouldn’t be so happy now!' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Ters giden bir geziyi arkadaşlarınla değerlendir: neyi yapsaydınız ne olurdu? Sonunda “iyi ki” dediğin bir şey ekle.', kariyer: 'Beklendiği gibi gitmeyen bir projeyi ekipçe değerlendir: neyi yapsaydınız ne olurdu? Sonunda “iyi ki” dediğin bir şey ekle.',
        olcut: ['Kimseyi suçlamadan {we} ile konuştum.', '{could have} ya da {might have} kullandım.', 'Son cümlem {I’m glad} ile.'], ornek: 'We finished three weeks late. If we had talked to the client earlier, we would have understood the problem. If we’d had one more designer, we could have worked faster. I wish we hadn’t changed the plan twice. If we’d tested it, we might have seen the mistake. But I’m glad we stayed calm!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Bir masalın ya da filmin sonunu değiştir: kahraman tek bir şeyi farklı yapsaydı neler olurdu? Dört cümleyle yeni sonu anlat.',
        olcut: ['Değişen adım {if ... had} ile.', 'Yeni son {would have} ile.', 'Üçüncü biçimlerimi kontrol ettim.'], ornek: 'If Cinderella hadn’t lost her shoe, the prince wouldn’t have found her. She would have gone home and cleaned the kitchen. If she had written her address on a card, he would have come the next morning! They would have saved a lot of time.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Maç sonrası röportajlarda ve belgesellerde {If we had ...} sık duyulur. Bir örnek bul ya da hatırla. Gerçekte ne oldu? Sonra kendi haftan için bir spor yorumcusu gibi konuş.',
        olcut: ['Gerçek bir örnek yakaladım.', 'İki yarıyı da gerçeğe çevirdim.', 'Yorumcu cümlelerimde {had} ve {would have} var.'], ornek: 'If we had scored early, we would have won: they didn’t score early, and they lost. My week: If I had got up on Monday, I would have caught the bus! I wish I’d saved some energy for Friday.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'If it ___ last night, the streets would have been white this morning.', secenek: ['had snowed', ['snowed', '{last night} ve {would have been}: geçmişteki “olmadı”. {had snowed}.'], ['would have snowed', '{would have} {if} yarısına girmez.'], ['has snowed', 'Gerçeğin tersi için {has} değil {had}.']], tr: 'Dün gece kar yağsaydı bu sabah sokaklar bembeyaz olurdu.', neden: 'Yağmadı: {if it had snowed}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'buy', fiil: 'would / have / buy', cumle: 'I didn’t have enough money. If I’d had more, I ___ both.', cevap: ['would have bought', 'could have bought', 'might have bought'], tani: { 'would buy': 'Alışveriş geçmişte kaldı: {would have bought}.', 'had bought': 'Ana yarıda {would have} gerekir: {would have bought}.' }, tr: 'Yeterince param yoktu. Daha çok olsaydı ikisini de alırdım.', neden: 'Yoktu, almadın: {would have bought}.' },
      { id: 'h3', tur: 'sec', cumle: 'The food was terrible. I wish we ___ at home.', secenek: ['had eaten', ['ate', '{was}: yemek geçmişte. {wish} + {had} + üçüncü biçim.'], ['would have eaten', '{wish} yanında {would have} gelmez.'], ['had ate', '{had} yanında üçüncü biçim gelir: {eaten}.']], tr: 'Yemek berbattı. Keşke evde yeseydik.', neden: 'Dışarıda yediniz: {I wish we had eaten at home}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'had / not / be', cumle: 'We’d have gone swimming if the water ___ so cold.', cevap: ['hadn’t been'], tani: { 'was not': 'Yüzmediniz, gün bitti. Geçmişteki “olmasaydı”: {hadn’t been}.', 'were not': 'Bu şu an için olurdu. Geçmiş: {hadn’t been}.', 'would not have been': '{would have} {if} yarısına girmez: {hadn’t been}.' }, tr: 'Su bu kadar soğuk olmasaydı yüzmeye giderdik.', neden: 'Soğuktu, gitmediniz: {if ... hadn’t been}.' },
      { id: 'h5', tur: 'sec', cumle: 'You ___ me if you’d needed help. Why didn’t you?', secenek: ['could have called', ['could call', 'Fırsat geçti. {could have} + üçüncü biçim.'], ['could have call', '{have} yanında üçüncü biçim gelir: {called}.'], ['had called', 'Ana yarıda {could/would have} gerekir.']], tr: 'Yardıma ihtiyacın olsaydı beni arayabilirdin. Neden aramadın?', neden: '“Arayabilirdin”: {could have called}.' },
      { id: 'h6', tur: 'diz', tr: 'Sensiz bunu başaramazdım.', parca: ['I couldn’t', 'have', 'done', 'it', 'without you.'], sahte: ['did'], neden: '{without you} gizli bir {if}: sen olmasaydın. {couldn’t have done}.' }
    ],

    uret: [
      function () {
        var x = olmadi(), t = {};
        t[T.dil.v2(x.o[1]) === x.a ? x.a : T.dil.v2(x.o[1])] = 'Bu biçim şu anın hayali. Olay geçti: {had ' + x.a + '}.';
        t['would have ' + x.a] = '{would have} {if} yarısına girmez: {had ' + x.a + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: x.o[1], fiil: 'had / ' + x.o[1], tani: t, cumle: x.o[0] + ' If ' + x.k + ' ___' + son(x.o[2]) + ', ' + x.k + '’d have ' + x.b + son(x.o[4]) + '.', cevap: ['had ' + x.a], tr: x.o[5] + ' ' + x.o[6] + ' ' + x.o[7] + '.', neden: 'Olmamış koşul: {if ' + x.k + ' had} + {' + x.a + '}.' };
      },
      function () {
        var x = olmadi(), t = {};
        t['would ' + x.o[3]] = '{if} yarısı geçmişte. Ana yarı da {would have ' + x.b + '} olur.';
        return { tur: 'yaz', zaman: 'kalip', kok: x.o[3], fiil: 'would / have / ' + x.o[3], tani: t, cumle: x.o[0] + ' If ' + x.k + ' had ' + x.a + son(x.o[2]) + ', ' + x.k + ' ___' + son(x.o[4]) + '.', cevap: ['would have ' + x.b, 'could have ' + x.b, 'might have ' + x.b], tr: x.o[5] + ' ' + x.o[6] + ' ' + x.o[7] + '.', neden: 'Olmamış sonuç: {would have} + {' + x.b + '}.' };
      },
      function () {
        var x = olmadi(), v = T.dil.v2(x.o[1]);
        return { tur: 'sec', cumle: x.o[0] + ' I wish ' + x.k + ' ___' + son(x.o[2]) + '.',
          secenek: ['had ' + x.a, [v, 'Bu biçim şu anın “keşke”si. Olay geçti: {had ' + x.a + '}.'], ['would have ' + x.a, '{wish} yanında {would have} değil {had} gelir.'], ['have ' + x.a, 'Gerçeğin tersi için {have} değil {had}.']],
          tr: x.o[5] + ' ' + x.o[8], neden: 'Geçmişe pişmanlık: {I wish} + {had} + üçüncü biçim.' };
      }
    ]
  });
})();
