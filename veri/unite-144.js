/* Ünite 144: öbek fiiller: up 2 (use up, end up, come up with, make up, put up with) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] fiili seç */
  var G1 = {
    gunluk: [['We got lost and ___ up in a cave.', 'ended', 'looked', '{look up} sözlükten bakmak. Kendini bulmak: {end up}.', 'used', '{use up} bitirmek. Kendini bulmak: {end up}.', 'Kaybolduk ve kendimizi bir mağarada bulduk.'], ['He ___ up a story about a lion to get out of homework.', 'made', 'ended', '{end up} kendini bulmak. Uydurmak: {make up}.', 'broke', '{break up} ayrılmak. Uydurmak: {make up}.', 'Ödevden kaytarmak için bir aslan hikâyesi uydurdu.'], ['Somebody’s ___ up all the shampoo!', 'used', 'brought', '{bring up} konu açmak. Bitirmek: {use up}.', 'looked', '{look up} sözlükten bakmak. Bitirmek: {use up}.', 'Biri bütün şampuanı bitirmiş!'], ['They ___ up after ten years. It’s sad.', 'broke', 'used', '{use up} bitirmek, malzeme için. İlişkide: {break up}.', 'cleared', '{clear up} toplamak. İlişkide: {break up}.', 'On yıl sonra ayrıldılar. Üzücü.']],
    kariyer: [['Who ___ up with this idea? It’s great!', 'came', 'made', '{make up with} barışmak. Fikir bulmak: {come up with}.', 'brought', '{bring up} konu açmak, {with} almaz. Fikir bulmak: {come up with}.', 'Bu fikri kim buldu? Harika!'], ['Please don’t ___ up money at the first interview.', 'bring', 'come', '{come up} kendiliğinden gündeme gelmek. Sen açarsan: {bring up}.', 'end', '{end up} kendini bulmak. Konu açmak: {bring up}.', 'İlk görüşmede para konusunu açma lütfen.'], ['If you don’t know a word, ___ it up.', 'look', 'eat', '{eat up} son lokmaya kadar yemek! Kaynaktan bakmak: {look up}.', 'use', '{use up} bitirmek. Kaynaktan bakmak: {look up}.', 'Bir kelimeyi bilmiyorsan bak.'], ['Everybody should help to ___ up after the party.', 'clear', 'end', '{end up} kendini bulmak. Toplamak: {clear up}.', 'bring', '{bring up} konu açmak. Toplamak: {clear up}.', 'Partiden sonra herkes toplamaya yardım etmeli.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] zamir mi, üçlü mü? */
  var G2 = [['It’s a terrible noise, but I ___.', 'put / up / with / it', ['put up with it'], 'put it up with', 'Üçlü takım ayrılmaz: {put up with it}.', 'Berbat bir gürültü ama katlanıyorum.'], ['What does “crumb” mean? Let’s ___.', 'look / it / up', ['look it up'], 'look up it', 'Zamir ortaya girer: {look it up}.', '“Crumb” ne demek? Bakalım.'], ['We missed the bus and ___.', 'ended / up / walk', ['ended up walking'], 'ended up to walk', '{end up} + {-ing}: {ended up walking}.', 'Otobüsü kaçırdık, sonunda yürüdük.'], ['There’s some soup left. ___!', 'eat / it / up', ['Eat it up'], 'eat up it', 'Zamir ortaya girer: {eat it up}.', 'Biraz çorba kaldı. Bitir!']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] karışan ikizler */
  var G3 = [['I can’t ___ this weather any more. Let’s move to Bodrum.', 'put up with', 'put up', '{put up} asmak, kurmak. Katlanmak: {put up with}.', 'come up with', '{come up with} fikir bulmak. Katlanmak: {put up with}.', 'Bu havaya daha fazla katlanamam. Bodrum’a taşınalım.'], ['Did you and Nora ___? I saw you laughing together.', 'make up', 'break up', 'Gülüyorlar! Barışmak: {make up}.', 'end up', '{end up} kendini bulmak. Barışmak: {make up}.', 'Nora ile barıştınız mı? Birlikte gülerken gördüm.'], ['I’ve ___ a name for the boat: Late Again!', 'come up with', 'come up to', '{come up to} yanına gelmek. Bulmak: {come up with}.', 'come up', 'Bulunan şey gelince üçlü: {come up with}.', 'Tekneye bir isim buldum: Yine Geç!'], ['We ___ in the wrong cinema and watched it anyway.', 'ended up', 'used up', '{use up} bitirmek. Kendini bulmak: {end up}.', 'turned down', '{turn down} reddetmek. Kendini bulmak: {end up}.', 'Kendimizi başka sinemada bulduk, yine de izledik.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 144,
    slogan: 'Sonuna kadar ye, uydur, katlan',
    kesif: {
      tur: 'esle',
      giris: '{eat} yemek, {eat up} **son kırıntıya kadar** yemek. Bu ünitede {up} çoğu zaman “tamamen, sonuna kadar” diyor. İzi oku, cümlesini bul.',
      ciftler: [
        ['Tabak ayna gibi. Çocuk ekmekle son damlayı sildi.', 'He’s eaten it all up.', 'Son kırıntıya kadar: eat up, drink up, use up.'],
        ['Taksiye binmişler, adresi karıştırmışlar. Şimdi havaalanındalar.', 'They ended up at the airport.', 'Sonunda orada, öyle bulmak kendini: end up.'],
        ['Beyin fırtınası. Mina gözlerini kapadı, açtı: “Uçan çay bahçesi!”', 'She’s come up with an idea.', 'Bulmak, akıl etmek: come up with.'],
        ['Köpek ödevi yemiş. Köpekleri yok. Öğretmen gülümsüyor.', 'He made it all up.', 'Uydurmak: make up a story.'],
        ['Üst kattaki trompet yedi aydır çalıyor. Komşu çay içip bekliyor.', 'She puts up with the noise.', 'Katlanmak, sineye çekmek: put up with.']
      ],
      sonuc: '{up} = tamamen: {eat up, use up, clear up, wash up}. {end up}: sonunda öyle bulmak. {come up with}: bulmak. {make up}: uydurmak. {put up with}: katlanmak. {bring up}: konu açmak. {look up}: sözlükten bakmak. {break up}: ayrılmak.'
    },
    ogren: {
      sezdir: '“Çayını iç” başka, “çayını bitir” başka. İngilizce ikinciyi tek heceyle yapar: {Drink up!} {up} bardağın dibini gösterir. {use up} son damlaya kadar kullanmak, {end up} yolun dibinde bir yerde bulunmak. Dip, son, tamam: bu üç kelimeyi yanında taşı.',
      mantik: [
        'Ayırt eden soru: **Dibe vardın mı?** {eat} yemek, {eat up} tabağı bitirmektir. {up} işi sonuna götürür: {use up, tidy up, end up}. {make up, break up, put up with} için bu resim yetmez; her birini bir sahneyle öğren.',
        'Sonuna kadar: {eat up, drink up, use up, save up (for)} (para biriktirmek), {clear up / clean up / tidy up} (toplamak), {wash up} (bulaşık yıkamak), {end up} + {-ing} ya da yer: {We ended up walking home. She ended up in Kars.}',
        'Fikir ve söz: {come up with an idea}, {make up a story}, {bring up a subject}, {look a word up}. İnsanlar: {break up (with)} ayrılmak, {make up} barışmak, {put up with} katlanmak. Üçlü takımlar ayrılmaz: {come up with it, put up with him}.'
      ],
      kurulum: [
        ['Bitirmek', 'use it up, eat it up', 'zamir ortada'],
        ['Sonunda', 'end up walking, end up in Rome', 'end up + -ing / yer'],
        ['Fikir', 'come up with a plan', 'üçlü, ayrılmaz'],
        ['Katlanmak', 'put up with the noise', 'üçlü, ayrılmaz'],
        ['Bakmak', 'look it up', 'sözlük, internet']
      ],
      kullanim: [
        { ad: 'Bitir, topla', ac: '{eat up, use up, clear up}.', gunluk: [['Who’s used up all the hot water?', 'Sıcak suyun hepsini kim bitirdi?']], kariyer: [['Please clear up after the meeting.', 'Toplantıdan sonra ortalığı toplayın lütfen.']] },
        { ad: 'Sonunda ne oldu?', ac: '{end up}: planda yoktu.', gunluk: [['We ended up dancing in the kitchen.', 'Sonunda kendimizi mutfakta dans ederken bulduk.']], kariyer: [['He ended up in the wrong meeting.', 'Kendini başka bir toplantıda buldu.']] },
        { ad: 'Fikir bulmak', ac: '{come up with}: akıl etmek.', gunluk: [['I can’t come up with a present for him.', 'Ona hediye bulamıyorum.']], kariyer: [['Mina came up with a great plan.', 'Mina harika bir plan buldu.']] },
        { ad: 'Katlanmak', ac: '{put up with}: sevmesen de ses çıkarmamak.', gunluk: [['How do you put up with his snoring?', 'Horlamasına nasıl katlanıyorsun?']], kariyer: [['I won’t put up with this any more.', 'Buna daha fazla katlanmayacağım.']] },
        { ad: 'Konu, kelime, yalan', ac: '{bring up, look up, make up}.', gunluk: [['Don’t bring up politics at dinner!', 'Yemekte siyaset konusunu açma!']], kariyer: [['I had to look up three words.', 'Üç kelimeye sözlükten bakmam gerekti.']] }
      ],
      yazim: [
        ['make up', 'Üç yüzü var: make up a story (uydurmak), make up with a friend (barışmak), make-up (makyaj, tireli).'],
        ['wash up', 'İngiltere’de bulaşık yıkamak, ABD’de el yüz yıkamak. Yanlış anlaşılmasın: do the dishes her yerde açık.']
      ],
      tuzaklar: [
        { yanlis: 'I looked the word on the dictionary.', dogru: 'I looked the word up in the dictionary.', neden: '“Sözlükten bakmak” {look up}. Sözlük de {in} alır: {look it up in a dictionary}.' },
        { yanlis: 'We ended up to stay at a farm.', dogru: 'We ended up staying at a farm.', neden: '{end up} arkasına {-ing} ya da yer gelir. {to} yok.' },
        { yanlis: 'I can’t put up this noise!', dogru: 'I can’t put up with this noise!', neden: '{put up} asmak, kurmak. Katlanmak üçlü: {put up with}.' },
        { yanlis: 'She came up a brilliant idea.', dogru: 'She came up with a brilliant idea.', neden: 'Fikir bulmak üçlü: {come up with}. {with} düşerse fikir de düşer.' },
        { yanlis: 'He broke up from his girlfriend.', dogru: 'He broke up with his girlfriend.', neden: '“Sevgilisinden ayrıldı”daki “-den” {from} çağırır. {break up} {with} ile.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Nine sofrada ayağa kalktı, tencereyi gösterip torunlara seslendi. Ne dedi?', dinle: 'Eat up! There’s no fridge in the car.',
        secenek: ['Hepsini bitirmelerini istedi.', ['Ayakta yemelerini istedi.', '{up} burada “ayakta” değil: {eat up} son lokmaya kadar.'], ['Yemeği arabaya götürmelerini istedi.', 'Arabada buzdolabı yok, o yüzden bitmeli: {eat up}.']],
        tr: 'Bitirin hepsini! Arabada buzdolabı yok.', neden: '{eat up, drink up}: sonuna kadar. {up} tamamlama katar.', ipucu: ['Tencerede bir şey kalmasın istiyor.', '{up} tencerenin dibini gösteriyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Okuduğun kitapta tuhaf bir kelime var. Sözlük rafın en üstünde.', cumle: 'I don’t know this word. I’ll look it ___.',
        secenek: ['up', ['for', '{look for} kayıp eşyayı aramak. Sözlükten bakmak: {look up}.'], ['after', '{look after} bakımını üstlenmek. Sözlükten bakmak: {look up}.']],
        tr: 'Bu kelimeyi bilmiyorum. Bakayım bir.', neden: '{look something up}: sözlükte, internette bilgi aramak.', ipucu: ['Kelimeyi sözlükten kaldırıp çıkaracaksın.', 'Bilgi sayfaların arasından kalkıp gelecek.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'make', fiil: 'made / it / up', durum: 'Sınıf gezisi. Kerem otobüsü kaçırma nedenini anlatıyor: uzaylılar.', cumle: 'That’s not true! You ___!', cevap: ['made it up'],
        tani: { 'made up it': 'Zamir ortaya girer: {made it up}.', 'make it up': 'Hikâyeyi anlattı bile: {made it up}.', 'made it': '{made it} başardın demek! Uydurmak: {made it up}.', 'made it out': 'Uydurmak: {make up}.' },
        tr: 'Bu doğru değil! Uydurdun!', neden: '{make up}: uydurmak. {it} ortada.', ipucu: ['Yoktan bir hikâye kurdu.', 'Zamirin yerini hatırla.'] },
      { id: 'n4', tur: 'diz', durum: 'Yol yapımı vardı, sonra tabela düştü, sonra koyunlar yolu kapattı.', tr: 'Sonunda bir çiftlikte uyuduk.', parca: ['We', 'ended up', 'sleeping', 'on a farm.'], sahte: ['to sleep', 'ended out'],
        neden: '{end up} + {-ing}: planda olmayan son.', ipucu: ['Planda yoktu, ama yolun sonu orası oldu.', '{end up} arkasındaki fiil hangi eki alır?'] },
      { id: 'n5', tur: 'sec', durum: 'Toplantı ikinci saatinde. Herkes tavana bakıyor, birden Ece masaya vurdu.', cumle: 'Ece’s come up ___ a brilliant idea!',
        secenek: ['with', ['to', '{come up to} yanına gelmek. Fikir bulmak: {come up with}.'], ['of', '{think of}, ama {come up with}.']],
        tr: 'Ece harika bir fikir buldu!', neden: '{come up with}: fikir, plan, isim bulmak. Üçlü takım.', ipucu: ['Fikri elinde tutup geldi: “fikirle”.', '{think of} ile aynı anlam, başka edat.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'clear', fiil: 'clear / up', durum: 'Yılbaşı sabahı. Salonda balonlar, bardaklar ve uyuyan bir amca var.', cumle: 'Come on, everybody! Let’s ___ this mess.', cevap: ['clear up'],
        tani: { 'clean up': 'Anlamı aynı. Verilen fiille: {clear up}.', 'clear': 'Ortalığı toplamak: {clear up}.', 'clearing up': '{let’s} + yalın fiil: {clear up}.', 'clear off': '{clear off} “defol git” demek! Toplamak: {clear up}.' },
        tr: 'Hadi millet! Bu dağınıklığı toplayalım.', neden: '{clear up / clean up / tidy up}: tamamen toplamak.', ipucu: ['{up} işin bitene kadar sürdüğünü söylüyor.', 'Verilen fiil {clear}.'] },
      { id: 'n7', tur: 'sec', durum: 'Mina iki yıldır aynı ev arkadaşıyla. Banyoda bir timsah besliyor.', cumle: 'How do you put up ___ the crocodile?',
        secenek: ['with', ['to', 'Katlanmak: {put up with}. {to} bu takımda yok.'], ['for', 'Katlanmak: {put up with}.']],
        tr: 'Timsaha nasıl katlanıyorsun?', neden: '{put up with}: hoşuna gitmese de katlanmak. Üçlü, ayrılmaz.', ipucu: ['{come up} fiilinin de sevdiği edat.', '{put up} tek başına “asmak” demek.'] },
      { id: 'n8', tur: 'diz', durum: 'Nora’nın ayakkabı kutusu bozuk paralarla dolu. Kapağında bir bisiklet resmi var.', tr: 'Bir bisiklet için para biriktiriyorum.', parca: ['I’m', 'saving up', 'for', 'a bike.'], sahte: ['to', 'saving off'],
        neden: '{save up (for)}: bir şey almak için biriktirmek.', ipucu: ['Para yavaş yavaş yükseliyor.', 'Amaç bir isim: hangi edat?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'break', fiil: 'broke / up', durum: 'Sam ile sevgilisi. Fotoğraflar duvardan inmiş, kedi arada kalmış.', diyalog: [['Kerem', 'How’s your girlfriend?'], ['Sam', 'We ___ last week. She kept the cat.']], cevap: ['broke up', 'split up'],
        tani: { 'broke down': '{break down} bozulmak. Ayrılmak: {break up}.', 'break up': '{last week}: {broke up}.', 'broke out': '{break out} yangının çıkması. Ayrılmak: {break up}.', 'broke': 'Ayrılmak: {break up}.' },
        tr: 'Geçen hafta ayrıldık. Kedi onda kaldı.', neden: '{break up (with)}: ilişkiyi bitirmek. Araba bozulunca {break down}.', ipucu: ['Bir ilişki tamamen bitti: {up}.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Aile yemeği. İki kişi amcanın masadaki sözünü aktarıyor.', diyalog: [['Mina', 'He brought up the old house.'], ['Ali', 'He made up the old house.']],
        secenek: ['Mina konuyu açtığını, Ali evi uydurduğunu söylüyor.', ['Ali konuyu açtığını, Mina evi uydurduğunu söylüyor.', '{bring up}: konu açmak. Bunu söyleyen Mina.'], ['İkisi de amcanın evi yeniden yaptığını söylüyor.', 'Dikmek {put up}. Biri konu açma, biri uydurma.']],
        tr: 'Mina: Eski ev konusunu açtı. Ali: Eski evi uydurdu.', neden: '{bring up a subject}: masaya getirmek. {make up}: yoktan var etmek.', ipucu: ['Kime göre öyle bir ev hiç olmadı?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'use', fiil: 'use / up', durum: 'Buzdolabında tek yumurta, yarım soğan. Ali telefonunu cebine koydu.', diyalog: [['Ali', 'What’s for dinner? Shall we go shopping?'], ['Ece', 'No, let’s ___ what we’ve got.']], cevap: ['use up'],
        tani: { 'use': 'Sonuna kadar, bitirerek: {use up}.', 'use off': 'Bitirmek: {use up}.', 'using up': '{let’s} + yalın fiil: {use up}.', 'use it up': 'Nesne zaten arkada: {use up what we’ve got}.' },
        tr: 'Hayır, elimizdekini bitirelim.', neden: '{use up}: hiçbir şey kalmayana kadar kullanmak.', ipucu: ['Dolap boşalacak: tamamlama kelimesi.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora dünkü planın nasıl ters gittiğini soruyor. Kim ne fikir buldu, sonunda nerede buldunuz kendinizi, neye katlandınız?', diyalog: [['Nora', 'How was the picnic?'], ['Sen', '...']], 
        olcut: ['{come up with} ve {end up}.', '{put up with} ya da {bring up, make up}.', '{use up, clear up, eat up, look up} arasından biri.'], ornek: 'Ali came up with the plan: breakfast on a mountain! We looked up the bus times, but they were from 2009. We ended up on a school bus with forty children. We put up with their songs for two hours. They ate up all our sandwiches. On the mountain it started to snow. We used up our last matches. In the end, a farmer made us eggs, and I didn’t bring up the plan again.' },
      { id: 'o5', tur: 'sec', durum: 'Terapi odası. İki kardeş yan yana, kollar kavuşturulmuş, dudaklar titriyor.', diyalog: [['Terapist', 'Are you still angry?'], ['Deniz', 'No. We’ve ___. He gave me his robot.']],
        secenek: ['made up', ['broken up', '{break up} ayrılmak. Barışmak: {make up}.'], ['ended up', '{end up} sonunda bir yerde bulunmak. Barışmak: {make up}.']],
        tr: 'Hayır. Barıştık. Bana robotunu verdi.', neden: '{make up (with)}: barışmak. Uydurmak da {make up}: sahne ayırır.', ipucu: ['Robot el değiştirdi: iyi haber.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'look', fiil: 'look / it / up', durum: 'Sinema tarihi sınavı. Yan masada fısıltı, kâğıtta üç soru işareti.', diyalog: [['Deniz', 'What year was the film made?'], ['Mina', 'I’ve no idea. Let’s ___ after the exam.']], cevap: ['look it up'],
        tani: { 'look up it': 'Zamir ortaya girer: {look it up}.', 'look at it': '{look at} bakmak, görmek. Bilgi aramak: {look it up}.', 'look for it': '{look for} kayıp şeyi aramak. Bilgi: {look it up}.', 'looking it up': '{let’s} + yalın fiil: {look it up}.' },
        tr: 'Hiç fikrim yok. Sınavdan sonra bakalım.', neden: '{look up}: bilgiyi kaynaktan bulmak. {it} ortada.', ipucu: ['İnternetten, kitaptan. Zamir ortada.'] },
      { id: 'o7', tur: 'diz', durum: 'Düğün sonrası. Mutfakta iki yüz tabak, bir Kerem, bir de uzun bir iç çekiş.', tr: 'Bulaşığı kim yıkayacak?', parca: ['Who’s', 'going to', 'wash', 'up?'], sahte: ['washing', 'off'],
        neden: '{wash up}: bulaşık yıkamak (İngiltere).', ipucu: ['{going to} arkasında hangi biçim gelir? Sonra tamamlama kelimesi.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir yazar kahramanıyla kavga ediyor: kahraman hikâyeyi beğenmiyor. Yazarın odasında geçen bu geceyi anlat.', 
        olcut: ['{make up} ve {come up with}.', '{end up} + {-ing} ya da yer.', '{put up with, use up, bring up, look up, break up, clear up} arasından iki tane.'], ornek: 'The writer made up a brave captain. At midnight the captain climbed out of the page. “I can’t put up with this story any more,” he said. “You’ve used up all the storms!” The writer looked up the word “storm”. There were forty in chapter one. “Can you come up with something better?” she asked. He brought up his love of cooking. They talked until five. The book ended up in the kitchen, with soup and no sharks. She cleared up her desk and went to bed. In the morning she found a small spoon there.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına parti sonrası temizliği ve gecenin beklenmedik sonunu anlat.', kariyer: 'Ekibine bir toplantı özeti yaz: kim fikir buldu, hangi konu açıldı, ne bitti, sonunda ne karar verildi?', 
        olcut: ['{come up with} ya da {bring up}.', '{end up} ya da {use up}.', '{put up with, clear up, save up, look up} arasından biri.'], ornek: 'Hi all, a short report from Tuesday. Ali brought up the old computers again. We can’t put up with them any longer. Mina came up with a clever plan: we save up for six months and buy ten new ones. We used up the whole hour on this, so nobody talked about the website. We ended up eating Ece’s cake in silence. Thanks to Deniz for clearing up.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Boş bir diş macunu tüpü ile dolu bir tüp banyoda konuşuyor. Biri her şeyi görmüş, öbürü daha yeni.', 
        olcut: ['{use up}.', '{end up} ya da {put up with}.', '{come up with, make up, break up, clear up} arasından biri.'], ornek: 'Old Tube: He’s used me up. Look, I’m flat! New Tube: What’s it like out there? Old Tube: You’ll have to put up with cold hands. New Tube: Did you make that up to scare me? Old Tube: No. And they never clear up the sink. New Tube: Where do old tubes end up? Old Tube: In a box, with bottles and secrets. New Tube: That’s sad. Old Tube: It isn’t. Last night I came up with a song about it. Shall I sing it before he comes?' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Sitede {Look up a word}, uygulamada {Clean up your phone}, dizide {We broke up} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek öbek fiiller yakaladım.', '{up} ile gelen anlamı söyledim: tamamen mi, başka mı?', 'Kendi örneğimi yazdım.'], ornek: 'A dictionary website says: Look up a word. You search for it there. My phone asks: Clean up your photos? It wants to finish the job. In every series somebody cries: We broke up! It’s completely over. My own sign for the kitchen: You’ve used up my coffee. Come up with a good excuse.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Drink ___! The bus leaves in one minute.',  secenek: ['up', ['off', '{up} “sonuna kadar” der: {drink up}.'], ['out', '{up} “sonuna kadar” der, bardağın dibini gösterir.']],  tr: 'Bitir içeceğini! Otobüs bir dakikaya kalkıyor.', neden: '{drink up, eat up}: hepsini bitirmek.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'end', fiil: 'ended / up', cumle: 'We took the wrong train and ___ in Bursa.', cevap: ['ended up'],  tani: { 'ended': 'Kendini orada bulmak: {ended up}.', 'end up': 'Hikâye geçmişte: {ended up}.', 'ended off': 'Kendini orada bulmak: {end up}.' },  tr: 'Başka trene bindik ve kendimizi Bursa’da bulduk.', neden: '{end up} + yer: planda olmayan son.' },
      { id: 'h3', tur: 'sec', cumle: 'I didn’t want to bring it ___, but you still owe me money.',  secenek: ['up', ['out', '{bring out} piyasaya çıkarmak. Konu açmak: {bring up}.'], ['in', '{bring in} içeri getirmek. Konu açmak: {bring up}.']],  tr: 'Konuyu açmak istemezdim ama bana hâlâ borcun var.', neden: '{bring something up}: konuyu açmak.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'put', fiil: 'put / up / ?', cumle: 'It’s too hot, but we have to ___ it.', cevap: ['put up with'],  tani: { 'put up': 'Üçlü takım: {put up with it}.', 'put up to': 'Üçlü takım {with} ile.', 'put with': 'Katlanmak: {put up with}.' },  tr: 'Çok sıcak ama katlanmak zorundayız.', neden: '{put up with}: katlanmak. Üçü birlikte gezer.' },
      { id: 'h5', tur: 'sec', cumle: 'She’s saving ___ for a drum kit. Poor neighbours!',  secenek: ['up', ['on', '{save on} bir şeyden tasarruf etmek. Biriktirmek: {save up}.'], ['off', 'Biriktirmek: {save up (for)}.']],  tr: 'Davul takımı için para biriktiriyor. Zavallı komşular!', neden: '{save up for}: bir şey almak için biriktirmek.' },
      { id: 'h6', tur: 'diz', tr: 'Şarkı söyleyerek vakit geçirdik ve sonunda sesimizi kaybettik.', parca: ['We sang', 'all night and', 'ended up', 'losing our voices.'], sahte: ['to lose', 'ended out'],  neden: '{end up} + {-ing}: sonunda öyle olmak.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{come up with} bulmak, {make up} uydurmak, {end up} kendini bulmak, {use up} bitirmek, {bring up} konu açmak.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'İkilide zamir ortada ({look it up}); üçlüde sonda ({put up with it, come up with it}).' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{break up / break down}, {make up / make it}, {put up / put up with}: küçük fark, büyük anlam.' };
      }
    ]
  });
})();
