/* Ünite 93: ilgi cümleleri 2 (the film we saw, the man I talked to; what I need) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru (köprüsüz), fazladan zamirli, ters/hatalı bağ, devam, TR] */
  var NESNE = {
    gunluk: [['The film ', 'we saw', 'we saw it', 'who we saw', ' last night was terrible', 'Dün gece izlediğimiz film berbattı.'], ['Have you found the keys ', 'you lost', 'you lost them', 'who you lost', '?', 'Kaybettiğin anahtarları buldun mu?'], ['The soup ', 'my aunt makes', 'my aunt makes it', 'who my aunt makes', ' is famous', 'Teyzemin yaptığı çorba meşhurdur.'], ['I love the hat ', 'you’re wearing', 'you’re wearing it', 'who you’re wearing', '', 'Taktığın şapkaya bayıldım.'], ['Everything ', 'he says', 'he says it', 'who he says', ' is a joke', 'Söylediği her şey bir şaka.']],
    kariyer: [['The laptop ', 'I bought', 'I bought it', 'who I bought', ' doesn’t work', 'Aldığım bilgisayar çalışmıyor.'], ['The email ', 'she sent', 'she sent it', 'who she sent', ' was empty', 'Gönderdiği e-posta boştu.'], ['Where’s the report ', 'we wrote', 'we wrote it', 'who we wrote', '?', 'Yazdığımız rapor nerede?'], ['The people ', 'I work with', 'I work with them', 'which I work with', ' are great', 'Birlikte çalıştığım insanlar harika.'], ['Is this the job ', 'you wanted', 'you wanted it', 'who you wanted', '?', 'İstediğin iş bu mu?']]
  };
  /* [cümle başı, fiil öbeği, edat, sapma edat, devam, TR] edat sonda */
  var EDAT = [['Who’s the man you were talking ', 'to', 'with him', '?', 'Konuştuğun adam kim?'], ['The bed I slept ', 'in', 'in it', ' was too short.', 'Yattığım yatak çok kısaydı.'], ['That’s the bus we’re waiting ', 'for', 'for it', '.', 'Beklediğimiz otobüs o.'], ['The music they were listening ', 'to', 'to it', ' was awful.', 'Dinledikleri müzik berbattı.'], ['Here’s the photo I told you ', 'about', 'about it', '.', 'İşte sana sözünü ettiğim fotoğraf.'], ['The chair she’s sitting ', 'on', 'on it', ' is broken.', 'Oturduğu sandalye kırık.']];
  /* [cümle başı, what mı that mı, devam, TR] */
  var WHAT = [['Did you hear ', 'what', ' he said?', 'Ne dediğini duydun mu?'], ['', 'what', ' I need is a long holiday.', 'İhtiyacım olan şey uzun bir tatil.'], ['Everything ', 'that', ' she cooks is delicious.', 'Pişirdiği her şey nefistir.'], ['I can’t believe ', 'what', ' I’m seeing.', 'Gördüğüm şeye inanamıyorum.'], ['The only thing ', 'that', ' he remembers is her name.', 'Hatırladığı tek şey onun adı.'], ['Show me ', 'what', ' you’ve got in your hand.', 'Elinde ne olduğunu göster bana.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }
  function bitir(s) { return /[?!.]$/.test(s) ? s : s + '.'; }

  T.unite({
    no: 93,
    slogan: 'İzlediğimiz film, unuttuğumuz köprü',
    kesif: {
      tur: 'tablo',
      giris: 'Köprü bazen sessizce ortadan kaybolur. İşi **kimin yaptığını** değiştir. {who} ya da {that} ne zaman gidebiliyor?',
      gruplar: [['Kimden söz ediyoruz?', ['kadın', 'köpek', 'mektup']], ['İşi kim yapıyor?', ['o yapıyor', 'biz yapıyoruz', 'biz, köprüsüz']]],
      kur: function (s) {
        return [
          [{ parca: ['the woman ', ['who', 'p-ing'], ' called me'], tr: 'beni arayan kadın (Arayan: kadın. Köprü şart.)' }, { parca: ['the woman ', ['who', 'p-s'], ' I called'], tr: 'aradığım kadın (Arayan: ben. Köprü duruyor.)' }, { parca: ['the woman ', ['I called', 'p-be']], tr: 'aradığım kadın (Köprü düştü, anlam aynı.)' }],
          [{ parca: ['the dog ', ['that', 'p-ing'], ' followed us'], tr: 'bizi takip eden köpek (Takip eden: köpek. Köprü şart.)' }, { parca: ['the dog ', ['that', 'p-s'], ' we followed'], tr: 'takip ettiğimiz köpek (Takip eden: biz.)' }, { parca: ['the dog ', ['we followed', 'p-be']], tr: 'takip ettiğimiz köpek (Köprü düştü.)' }],
          [{ parca: ['the letter ', ['that', 'p-ing'], ' surprised me'], tr: 'beni şaşırtan mektup (Şaşırtan: mektup. Köprü şart.)' }, { parca: ['the letter ', ['that', 'p-s'], ' I wrote'], tr: 'yazdığım mektup (Yazan: ben.)' }, { parca: ['the letter ', ['I wrote', 'p-be']], tr: 'yazdığım mektup (Köprü düştü.)' }]
        ][s[0]][s[1]];
      },
      sonuc: 'İşi o yapıyorsa (“ara**yan** kadın”) köprü **özne**, atılmaz. İşi başkası yapıyorsa (“ara**dığım** kadın”) köprü düşebilir: {the woman I called}.'
    },
    ogren: {
      sezdir: 'Türkçe bu farkı eklerle yapar: “beni ara**yan** kadın” ile “ara**dığım** kadın”. “-an” gelirse kadın arıyor, “-dığım” gelirse ben. İngilizcede ek yok, sıra var: {the woman who called me, the woman I called}. İkincisinde köprü o kadar gereksiz ki konuşurken çoğu kişi hiç söylemez.',
      mantik: [
        'Köprüden sonra **yeni bir özne** geliyorsa ({I, we, my aunt}) köprü atılabilir: {the film (that) we saw}. Atılınca yerine bir şey konmaz: {the film we saw it} kurulmaz, {film} zaten başta söylendi. Yeni özne yoksa köprü öznedir ve kalır.',
        'Edat kalıptaki yerini korur, sona kalır: {the man I talked to, the bed I slept in}. “Şey” demek istiyorsan {what} = {the thing that}: {What you said is true.} Ama önünde bir isim, {everything} ya da {the only thing} varsa {what} değil {(that)} gelir.'
      ],
      kurulum: [
        ['Köprüyle', 'the film that we saw', 'isim + that + özne + fiil'],
        ['Köprüsüz', 'the film we saw', 'isim + özne + fiil'],
        ['Edat sonda', 'the man I talked to', 'isim + özne + fiil + edat'],
        ['Şey', 'What I need is sleep.', 'what = the thing(s) that'],
        ['Her şey, tek şey', 'everything (that) I know', 'everything / all / the only thing + (that)']
      ],
      kullanim: [
        { ad: 'Köprüsüz tarif', ac: 'İsimden hemen sonra yeni bir özne geliyorsa {that} düşebilir; konuşurken çoğu kez düşer.', gunluk: [['The cake you made was amazing.', 'Yaptığın pasta harikaydı.']], kariyer: [['The person you want is upstairs.', 'Aradığınız kişi yukarıda.']] },
        { ad: 'Edat sonda', ac: 'Edatı unutma, zamir de ekleme.', gunluk: [['Is this the song you were talking about?', 'Sözünü ettiğin şarkı bu mu?']], kariyer: [['The company I work for is tiny.', 'Çalıştığım şirket minicik.']] },
        { ad: 'what: şey', ac: 'Önünde isim yoksa “-dığı şey” anlamını {what} tek başına taşır.', gunluk: [['I don’t like what you did.', 'Yaptığın şey hoşuma gitmedi.'], ['What happened was funny.', 'Olan şey komikti.']], kariyer: [['Tell me what they said.', 'Bana ne dediklerini anlat.']] },
        { ad: 'everything, all, the only thing', ac: 'Bu kelimeler zaten “şey” der. Arkalarına bir de {what} gelmez, {that} gelir ya da hiçbir şey.', gunluk: [['This is all I’ve got.', 'Bende olan bu kadar.']], kariyer: [['Everything they promised was true.', 'Söz verdikleri her şey doğruydu.']] },
        { ad: 'En üstünlükten sonra', ac: 'Hayatımda gördüğüm en ...', gunluk: [['It’s the best soup I’ve ever had.', 'Hayatımda içtiğim en iyi çorba.']], kariyer: [['She’s the kindest boss I’ve had.', 'Şimdiye kadarki en nazik patronum.']] }
      ],
      yazim: [
        ['the man I talked to', 'Cümle sonundaki to güçlü okunur: “tuu”.'],
        ['the film we saw', 'Köprü düşünce film ile we arasında durma: tek nefes.']
      ],
      tuzaklar: [
        { yanlis: 'The film we saw it was great.', dogru: 'The film we saw was great.', neden: 'Filmi zaten başta söyledin. {it} onu ikinci kez söyler. Türkçede de “izlediğimiz onu film” demezsin.' },
        { yanlis: 'The man I talked is a doctor.', dogru: 'The man I talked to is a doctor.', neden: '“Konuştuğum adam”da “-la” kaybolur. İngilizcede {to} kaybolmaz, sona gider.' },
        { yanlis: 'Everything what he says is funny.', dogru: 'Everything he says is funny.', neden: '“Söylediği her şey”deki “şey” {what} yazdırıyor. {everything} içinde “şey” zaten var.' },
        { yanlis: 'That you said is true.', dogru: 'What you said is true.', neden: 'Önünde isim yok. “Söylediğin şey” için {what} gerekir.' },
        { yanlis: 'the woman called me yesterday is here', dogru: 'the woman who called me yesterday is here', neden: 'Arayan kadının kendisi. Köprü özne olduğu için düşemez.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'The cake you made was amazing.', durum: 'Nora boş tabağı geri uzattı. Ne dedi?', secenekTr: true,
        secenek: ['Yaptığın pasta harikaydı.', ['Sana harika bir pasta yaptım.', 'Pastayı yapan {you}: sen yaptın.'], ['Pasta seni harika yaptı.', '{you made}: pastayı yapan sensin, pasta seni değil.']],
        tr: 'Yaptığın pasta harikaydı.', neden: '{the cake you made}: köprü söylenmedi ama “yaptığın pasta” anlaşılıyor.', ipucu: ['Pastayı kim yaptı? {you made}.', '{cake} ile {you} arasında gizli bir köprü var.'] },
      { id: 'n2', tur: 'sec', durum: 'Sinema çıkışı, herkes esniyor. Kerem bilet parasına yanıyor.', cumle: 'The film ___ was three hours of rain.',
        secenek: ['we saw', ['we saw it', 'Filmi başta söyledin, {it} ikinci kez söyler: {the film we saw}.'], ['who we saw', 'Film kişi değil. Ya {that we saw} ya köprüsüz {we saw}.']],
        tr: 'İzlediğimiz film üç saatlik yağmurdu.', neden: 'Yeni özne {we} var, köprü düşebilir. Yerine bir şey konmaz.', ipucu: ['İzleyen kim? Film mi, siz mi?', '{it} hangi kelimeyi tekrar ediyor?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'need', fiil: '? / I / need', durum: 'Uzun bir hafta bitti. Ayakkabılarını fırlattın, kanepeye düştün.', cumle: '___ is a cup of tea and silence.', cevap: ['What I need', 'All I need', 'The thing I need'],
        tani: { 'that i need': 'Önünde isim yok. “İhtiyacım olan şey”: {What I need}.', 'i need': '“... şey” anlamı eksik: {What I need}.', 'the thing what i need': '{thing} varsa {what} gelmez: {What I need} ya da {The thing I need}.', 'what do i need': 'Soru değil, “ihtiyacım olan şey”: {What I need}.' },
        tr: 'İhtiyacım olan şey bir fincan çay ve sessizlik.', neden: 'Önünde bir isim yok, “ihtiyacım olan şey” diyorsun. O “şey”i {what} içinde taşır.', ipucu: ['“İhtiyacım olan şey”: “şey” hangi kelimenin içinde?', 'Soru değil: özne fiilden önce kalır.'] },
      { id: 'n4', tur: 'diz', durum: 'Ece parkta bir adamla on dakika sohbet etti. Meraktan çatlıyorsun.', tr: 'Konuştuğun adam kim?', parca: ['Who’s', 'the man', 'you were', 'talking to?'], sahte: ['talking?', 'to him?'],
        neden: 'Edat yerinde kalır, sona gider: {talking to}.', ipucu: ['“-le konuşmak”: edatı nerede kaldı?', 'Adamı başta söyledin, sonda {him} gerekmez.'] },
      { id: 'n5', tur: 'sec', durum: 'Dükkândaki satıcı hararetle anlattı, sonra gidip Mina’ya döndün.', cumle: 'I didn’t understand ___ he said.',
        secenek: ['what', ['that', 'Önünde isim yok. “Söylediği şey”: {what he said}.'], ['which', 'Seçenek yok, “söylediği şey”: {what he said}.']],
        tr: 'Söylediği şeyi anlamadım.', neden: 'Önünde {thing} gibi bir isim yoksa “şey” {what} olur.', ipucu: ['“Söylediği şey”: boşluktan önce bir isim var mı?', '{the thing that} tek kelimede.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'sleep', fiil: 'we / sleep / ?', durum: 'Otel yorumunu yazıyorsun. Yatak hem kısa hem gıcırtılıydı.', cumle: 'The bed ___ was shorter than me.', cevap: ['we slept in', 'that we slept in', 'which we slept in', 'I slept in', 'that I slept in'],
        tani: { 'we slept': '“Yatakta”daki {in} sona kalır: {the bed we slept in}.', 'we slept in it': 'Yatağı başta söyledin, {it} fazla: {we slept in}.', 'we sleep in': 'Tatil bitti: {we slept in}.', 'where we slept in': '{where} varsa {in} düşer: {where we slept} ya da {we slept in}.' },
        tr: 'Yattığımız yatak benden kısaydı.', neden: '{sleep in a bed} → {the bed we slept in}: edat sona kalır.', ipucu: ['“Yatak-ta uyumak”: hangi edat? O edat nereye gitti?', '{it} eklersen yatağı iki kez söylersin.'] },
      { id: 'n7', tur: 'sec', durum: 'Kapıda bir polis. Komşun fısıldıyor, arayan kadını gösteriyor.', cumle: 'That’s the woman ___ the police.',
        secenek: ['who called', ['called', 'Arayan kadının kendisi. Köprü özne, düşemez: {who called}.'], ['who she called', '{who} kadının yerine geçti, {she} fazla: {who called}.']],
        tr: 'Polisi arayan kadın bu.', neden: 'Yeni özne yok, köprü öznedir ve kalır.', ipucu: ['Arayan kim? Kadın mı, başkası mı?', 'Yeni bir özne ({I, we}) var mı?'] },
      { id: 'n8', tur: 'diz', durum: 'Deniz kaşığı bıraktı, gözleri kapalı.', tr: 'Hayatımda içtiğim en iyi çorba bu.', parca: ['This is', 'the best soup', 'I’ve', 'ever', 'had.'], sahte: ['had it.', 'what'],
        neden: '{the best ...} + {(that) I’ve ever had}: köprü çoğu zaman söylenmez.', ipucu: ['“Hayatımda” için {ever} nereye gelir?', 'Çorbayı başta söyledin, sonda {it} yok.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'lose', fiil: 'you / lose', durum: 'Köpek kulübesinden zaferle çıktın, avucunda bir şey parlıyor.', diyalog: [['Sen', 'Look! I’ve found the ring ___!'], ['Ablan', 'In there? I’m never touching it again.']], cevap: ['you lost', 'that you lost', 'which you lost'],
        tani: { 'you lost it': 'Yüzüğü başta söyledin, {it} fazla: {the ring you lost}.', 'you lose': 'Kaybetme işi bitti: {you lost}.', lost: 'Kaybeden kim? {you lost}.', 'who you lost': 'Yüzük eşya: {that you lost} ya da {you lost}.', 'what you lost': 'Önünde {ring} var, {what} gelmez: {you lost}.' },
        tr: 'Bak! Kaybettiğin yüzüğü buldum!', neden: 'Kaybeden {you}, yani yeni bir özne var. Köprü düşebilir.', ipucu: ['“Kaybettiğin yüzük”: önce yüzük, sonra sen, sonra fiil.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki arkadaş aynı parti fotoğrafına bakıyor.', diyalog: [['Ali', 'That’s the girl who I like.'], ['Mina', 'That’s the boy who likes me.']],
        secenek: ['Ali kızı seviyor, Mina’yı ise bir çocuk seviyor.', ['Kız Ali’yi seviyor, Mina ise bir çocuğu seviyor.', 'Köprüden sonra {I} var: seven Ali. Mina’da {likes} hemen geliyor: seven çocuk.'], ['Ali ile Mina birbirini seviyor.', 'İkisi de fotoğraftaki başka birini gösteriyor.']],
        tr: 'Ali: Sevdiğim kız bu. Mina: Beni seven çocuk bu.', neden: 'Köprüden sonra yeni özne varsa “-dığım”, hemen fiil varsa “-en”.', ipucu: ['Köprüden hemen sonra ne geliyor: kişi mi, fiil mi?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'wait', fiil: 'we / wait / ?', durum: 'Durakta kırkıncı dakika. Uzaktan sarı bir otobüs göründü, sonra başka yöne döndü.', diyalog: [['Nora', 'Was that our bus?'], ['Sen', 'Yes, that was the bus ___. Goodbye, bus.']], cevap: ['we were waiting for', 'that we were waiting for', 'which we were waiting for', 'we have been waiting for', 'we waited for'],
        tani: { 'we were waiting': '{wait for}: {for} sona kalır, {we were waiting for}.', 'we were waiting for it': 'Otobüsü başta söyledin, {it} fazla: {we were waiting for}.', 'we wait for': 'Kırk dakikadır sürüyordu: {we were waiting for}.', 'we waiting for': '{were} eksik: {we were waiting for}.' },
        tr: 'Evet, beklediğimiz otobüs oydu. Güle güle otobüs.', neden: '{wait for a bus} içindeki {for} kaybolmaz. Otobüs başa geçince edat cümlenin sonunda kalır.', ipucu: ['{wait} hangi edatı yanında taşır? O sona gider.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ile hayatınızın “en”lerini konuşuyorsunuz: gördüğün en iyi film, yediğin en kötü yemek, tanıştığın en ilginç kişi, sevdiğin tek şey ...', diyalog: [['Nora', 'What’s the worst thing you’ve ever eaten?'], ['Sen', '...']],
        olcut: ['En az üç {the best / worst ... I’ve ever ...}.', 'Bir edat sonda: {the man I talked to}.', 'Bir {what} ya da {the only thing}.'], ornek: 'The worst thing I’ve ever eaten was a cake my uncle made with salt. The best film I’ve seen this year is the one you told me about. The most interesting person I’ve met is a man I sat next to on a ferry. He counts clouds! What I liked most was his notebook. And the only song I know by heart is the one I hate.' },
      { id: 'o5', tur: 'sec', durum: 'Dedektif masaya eğildi, lambayı yüzüne çevirdi.', diyalog: [['Dedektif', 'Is there anything else?'], ['Sam', 'No. That’s everything ___.']],
        secenek: ['I remember', ['what I remember', '{everything} içinde “şey” zaten var: {everything I remember}.'], ['I remember it', '{everything} zaten nesne, {it} fazla: {everything I remember}.']],
        tr: 'Hayır. Hatırladığım her şey bu.', neden: '{everything, all, the only thing} ardından {what} değil, {that} ya da hiçbir şey.', ipucu: ['“Şey” kelimesi {everything} içinde söylendi bile.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: '? / she / say', durum: 'Telefonda annen konuştu, konuştu. Hat kesikti, sen başını salladın.', diyalog: [['Kardeşin', 'So? What’s the news?'], ['Sen', 'I didn’t hear ___. I just said yes.']], cevap: ['what she said', 'a word she said', 'anything she said', 'everything she said'],
        tani: { 'that she said': 'Önünde isim yok: {what she said}.', 'what did she say': 'Soru değil, cümlenin içinde: {what she said}.', 'what she say': 'Konuşma bitti: {what she said}.', 'she said': '“Dediği şey”: {what she said}.', 'what she said it': '{what} zaten “şey”, {it} fazla: {what she said}.' },
        tr: 'Ne dediğini duymadım. Yalnızca evet dedim.', neden: '{what she said}: “dediği şey”. Sıra düz cümledeki gibi.', ipucu: ['“Dediği şey”: köprü tek kelime, sıra düz.'] },
      { id: 'o7', tur: 'diz', durum: 'Mağazada iade masası. Mina’nın elinde kolu kısalmış bir kazak.', tr: 'Geçen hafta aldığım kazak küçüldü.', parca: ['The jumper', 'I bought', 'last week', 'has shrunk.'], sahte: ['it', 'who'],
        neden: 'İki fiil var: {I bought last week} tarif, {has shrunk} asıl haber.', ipucu: ['Asıl haber ne? Kazağa ne olmuş? O sona gider.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Kayıp bir günlük buldun. Son sayfada yazarı, sevdiği kişiyi, sakladığı şeyi, gittiği yeri tarif etmiş. O sayfayı yaz.',
        olcut: ['En az üç köprüsüz tarif: {the letter I wrote}.', 'En az bir köprülü özne: {the man who ...}.', 'Edat sonda ve bir {what}.'], ornek: 'The boy I love doesn’t know my name. He’s the one who sells tickets at the cinema. The film I’ve watched nine times isn’t even good. Every Friday I buy the same seat, and it’s the seat he told me about. The letter I wrote is under the third step. What I can’t say, I’ve written there. The town we live in is small, but the words I need are far away. If you’re reading this, please don’t give it to the man who cleans the stairs. He’s his father.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına bavulunu emanet ettin. Telefonda içindekileri tarif et: aldığın, sevdiğin, ödünç aldığın, içinde uyuduğun şeyler.', kariyer: 'Yerine bakacak kişiye iş devrediyorsun. Yazdığın, beklediğin, konuştuğun, bitirmediğin şeyleri anlat.',
        olcut: ['Köprüsüz en az üç tarif.', 'Edatlar sonda: {waiting for, talked to}.', 'Fazladan {it / them} yok.'], ornek: 'The file you need is on my desk. The client I talked to yesterday will call you at ten. She’s nice, but the questions she asks are long. The report I was working on isn’t finished, so don’t send it. The parcel we’re waiting for should arrive on Tuesday. What I forgot to tell you is important: the biscuits you see in the drawer are mine!' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir zaman yolcusu geçmişte değiştirdiği şeylerin listesini yapıyor: kurtardığı kişi, bozduğu makine, konuştuğu kral ...',
        olcut: ['Her maddede bir tarif cümlesi.', 'En az bir {who / that} özne olarak.', 'Bir edat sonda.'], ornek: 'The first king I spoke to thought I was a cook. The soup I made him was from a packet, and he cried. The machine I travelled in is now a chicken house. The man who found it became rich. The only thing I changed was a small sign, but the road it stood on goes to a different city today. What I miss most is the phone I dropped in 1723.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Şarkılarda {what I want}, reklamlarda {the car you’ve always wanted}, filmlerde {the man I loved} duyarsın. Üç örnek bul ya da hatırla. Köprü var mı, düşmüş mü?',
        olcut: ['Gerçek örnekler yakaladım.', 'Köprünün neden düştüğünü söyledim.', 'Kendi reklam cümlemi yazdım.'], ornek: 'An advert says: The holiday you need. There’s no “that”, because “you” is the subject. In a film a woman says: You’re the only man I trust. “Who” is missing, and it’s fine. On a T-shirt I saw: What you see is what you get. “What” means “the thing that”. My advert: The sofa your cat has always wanted.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'The people ___ at the party were all dentists.', secenek: ['we met', ['we met them', 'Kişileri başta söyledin, {them} fazla: {the people we met}.'], ['which we met', 'Kişiler için {who} ya da köprüsüz: {we met}.']], tr: 'Partide tanıştığımız insanların hepsi diş hekimiydi.', neden: 'Yeni özne {we}: köprü düşebilir, yerine zamir gelmez.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'look', fiil: 'you / look / ?', cumle: 'Is this the book ___? It was in the fridge.', cevap: ['you were looking for', 'that you were looking for', 'you’re looking for', 'which you were looking for'], tani: { 'you were looking': '{look for}: {for} sona kalır.', 'you were looking for it': 'Kitabı başta söyledin, {it} fazla.', 'you are looking': '{look for}: {for} sona kalır.', 'you look for': 'Süren bir arama: {you were looking for}.' }, tr: 'Aradığın kitap bu mu? Buzdolabındaydı.', neden: '{look for a book} → {the book you were looking for}.' },
      { id: 'h3', tur: 'sec', cumle: '___ happened next surprised everybody.', secenek: ['What', ['That', 'Önünde isim yok. “Sonra olan şey”: {What happened next}.'], ['It', '{It} iki fiili bağlayamaz: {What happened next}.']], tr: 'Sonra olan şey herkesi şaşırttı.', neden: '{What happened} = {The thing that happened}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'know', fiil: 'I / know', cumle: 'That’s all ___. Ask my sister!', cevap: ['I know', 'that I know'], tani: { 'what i know': '{all} arkasında {what} gelmez: {all I know}.', 'i know it': '{all} zaten nesne, {it} fazla: {all I know}.', 'i knew': 'Şu an bildiğin: {all I know}.' }, tr: 'Bildiğim bu kadar. Ablama sor!', neden: '{all (that) I know}: “bildiğim her şey, bildiğim bu kadar”.' },
      { id: 'h5', tur: 'sec', cumle: 'The knife ___ is on the floor.', secenek: ['you’re looking for', ['you’re looking', '{look for}: {for} sona kalır, {you’re looking for}.'], ['you’re looking for it', 'Bıçağı başta söyledin, {it} fazla.']], tr: 'Aradığın bıçak yerde.', neden: 'Edat düşmez, sona gider. Arkasına zamir de eklenmez.' },
      { id: 'h6', tur: 'diz', tr: 'Oturduğun sandalye ıslak boyalı.', parca: ['The chair', 'you’re', 'sitting on', 'has', 'wet paint on it.'], sahte: ['sitting', 'who'], neden: '{sit on a chair} → {the chair you’re sitting on}.' }
    ],

    uret: [
      function () {
        var o = al(NESNE);
        return { tur: 'sec', cumle: bitir(o[0] + '___' + o[4]), secenek: [o[1], [o[2], 'Bunu cümlenin başında söyledin, ikinci zamir fazla: {' + o[1] + '}.'], [o[3], (/^which/.test(o[3]) ? 'Kişiler için {who} ya da köprüsüz' : 'Eşya için {that} ya da köprüsüz') + ': {' + o[1] + '}.']], tr: o[5], neden: 'Yeni bir özne var, köprü düşebilir: {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec(EDAT), t = {};
        t[T.dil.duzle(o[2])] = 'İsmi başta söyledin, sonda zamir gerekmez: {' + o[1] + '}.';
        t.at = 'Bu fiilin edatı başka: {' + o[1] + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], fiil: '? (edat)', tani: t, cumle: o[0] + '___' + o[3], cevap: o[1] === 'to' && /talking/.test(o[0]) ? ['to', 'with'] : [o[1]], tr: o[4], neden: 'Fiilin edatı kaybolmaz, sona kalır: {' + o[1] + '}.' };
      },
      function () {
        var o = R.sec(WHAT), bas = !o[0], g = function (s) { return bas ? s.charAt(0).toUpperCase() + s.slice(1) : s; }, w = o[1] === 'what';
        return { tur: 'sec', cumle: o[0] + '___' + o[2], secenek: [g(o[1]), [g(w ? 'that' : 'what'), w ? 'Önünde isim yok. “Şey”: {what}.' : '“Şey” zaten söylendi, {what} fazla: {that}.'], [g('it'), '{it} iki parçayı birbirine bağlayamaz: {' + o[1] + '}.']], tr: o[3], neden: w ? '{what} = {the thing that}.' : '{everything, the only thing} + {that}. Burada {that} düşebilir de.' };
      }
    ]
  });
})();
