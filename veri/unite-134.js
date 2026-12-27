/* Ünite 134: fiil + edat 3: about ve of (think, dream, hear, remind) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] about, of, from */
  var G1 = {
    gunluk: [['Have you ever heard ___ a purple carrot?', 'of', 'from', '{hear from} kişiden haber almak. Varlığını bilmek: {hear of}.', 'at', 'Varlığını bilmek: {hear of}.', 'Mor havuç diye bir şey duydun mu?'], ['That smell reminds me ___ school.', 'of', 'about', 'Çağrışım: {remind of}. {about} “unutma” demek.', 'from', 'Çağrışım: {remind of}.', 'Bu koku bana okulu hatırlatıyor.'], ['My father complains ___ the news every evening.', 'about', 'from', '“Haberlerden” {from} değil: {complain about}.', 'for', 'Şikâyetin konusu {about}.', 'Babam her akşam haberlerden şikâyet eder.'], ['We haven’t heard ___ Sam since June.', 'from', 'at', 'Kişiden haber: {hear from}.', 'with', 'Kişiden haber: {hear from}.', 'Hazirandan beri Sam’den haber almadık.']],
    kariyer: [['Can you think ___ a name for our app?', 'of', 'for', 'Akla getirmek, bulmak: {think of}.', 'to', 'Akla getirmek: {think of}.', 'Uygulamamıza bir isim bulabilir misin?'], ['Please remind the team ___ the deadline.', 'about', 'from', 'Unutmasınlar diye: {remind about}.', 'for', 'Unutmasınlar diye: {remind about}.', 'Ekibe son tarihi hatırlat lütfen.'], ['They warned us ___ the bad road.', 'about', 'from', 'Uyarının konusu {about}.', 'for', 'Uyarının konusu {about}.', 'Bizi bozuk yol konusunda uyardılar.'], ['I hope to hear ___ you soon.', 'from', 'to', 'Kişiden haber: {hear from}.', 'at', 'Kişiden haber: {hear from}.', 'Yakında sizden haber almayı umuyorum.']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] doğru küçük kelime */
  var G2 = [['Don’t say yes now. ___ it first.', 'think / it', ['Think about'], 'think of', 'Tartmak, kafa yormak: {think about}.', 'Hemen evet deme. Önce bir düşün.'], ['You ___ my old teacher. She had the same hat.', 'remind / me / my old teacher', ['remind me of'], 'remind me about', 'Benzetmek: {remind of}.', 'Bana eski öğretmenimi hatırlatıyorsun. Aynı şapkası vardı.'], ['She’s always ___ her knees.', 'complain / her knees', ['complaining about', 'complaining of'], 'complaining from', '“Dizlerinden” {from} değil: {complain about}.', 'Hep dizlerinden şikâyet eder.'], ['I had a strange night. I ___ a green horse.', 'dream / a green horse', ['dreamt about', 'dreamed about', 'dreamt of', 'dreamed of'], 'dreamt', 'Neyi? Edat gerekir: {dreamt about}.', 'Tuhaf bir geceydi. Rüyamda yeşil bir at gördüm.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] yakın anlamlar */
  var G3 = [['I’ve just thought ___ a joke!', 'of', 'to', 'Birden akla gelmek: {think of}.', 'from', 'Birden akla gelmek: {think of}.', 'Aklıma bir şaka geldi!'], ['Did you hear ___ Ece? She’s won a car!', 'about', 'for', 'Birinin haberini almak: {hear about}.', 'at', 'Birinin haberini almak: {hear about}.', 'Ece’yi duydun mu? Araba kazanmış!'], ['Your voice reminds me ___ a trumpet.', 'of', 'about', 'Benzetmek: {remind of}.', 'with', 'Benzetmek: {remind of}.', 'Sesin bana trompeti hatırlatıyor.'], ['I must remind him ___ the milk, or we’ll have black coffee.', 'about', 'from', 'Unutmasın diye: {remind about}.', 'at', 'Unutmasın diye: {remind about}.', 'Ona sütü hatırlatmam lazım, yoksa kahveyi sade içeriz.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 134,
    slogan: 'Seni düşünüyorum, sana benzeyeni hatırlatıyor',
    kesif: {
      tur: 'esle',
      giris: '{about} konunun **etrafında** dolaşır, {of} **noktaya** dokunur: akla gelme, varlığını bilme, benzerlik. Durumu oku, cümlesini bul.',
      ciftler: [
        ['Kerem pencereye bakıyor, çayı soğudu, bir saattir aynı konuda.', 'He’s thinking about his ex-girlfriend.', 'Uzun uzun kafa yormak: think about.'],
        ['Bebeğe isim arıyorlar. Ece birden parmağını şıklattı.', 'She’s thought of a perfect name!', 'Akla gelmek, bulmak: think of.'],
        ['Büyükannenin gülüşü. Tıpkı o eski film yıldızı.', 'She reminds me of a film star.', 'Benzerlikten hatırlatmak: remind of.'],
        ['Akşam yedide dişçi var. Telefon yine çaldı, arayan annen.', 'She reminded me about the dentist.', 'Unutma diye uyarmak: remind about.'],
        ['“Bu grubu tanıyor musun?” Omuz silktin.', 'I’ve never heard of them.', 'Varlığından haberdar olmak: hear of.']
      ],
      sonuc: '{think about}: düşünmek, kafa yormak. {think of}: aklına gelmek. {hear about}: haberini almak. {hear of}: adını duymuş olmak. {hear from}: kendisinden haber almak. {remind about}: unutma. {remind of}: benzetmek.'
    },
    ogren: {
      sezdir: '“Bir şey düşündüm” dedin. Saatlerce mi düşündün, yoksa birden aklına mı geldi? Türkçe dinleyen ses tonundan anlar. İngilizcede tek kelime anlatır: {I thought about it} uzun bir yürüyüş, {I thought of it} bir kıvılcım. {about} dolaşır, {of} bulur.',
      mantik: [
        'Ayırt eden soru: **Uzun uzun mu, bir anda mı?** {about} bir şeyin çevresinde dolaşır: düşünür, konuşur, ayrıntı öğrenirsin. {of} ona yalnızca dokunur: aklına gelir ya da adını duymuşsundur. {I’ve heard of her, but I don’t know much about her.}',
        '{think about}: düşünmek. {think of}: akla gelmek, fikir sahibi olmak ({What do you think of my hat?}). {dream about}: rüyada görmek. {dream of}: hayalini kurmak ({dream of being rich}). Karar düşünürken ikisi de olur: {thinking of / about moving}.',
        '{hear about}: olanı duymak. {hear of}: varlığını bilmek. {hear from}: arayıp yazması. {remind somebody about}: unutmasın diye. {remind somebody of}: benzerlikle. {complain (to somebody) about}, {warn somebody about}: konu {about} ile.'
      ],
      kurulum: [
        ['Kafa yormak', 'think about the plan', 'think about'],
        ['Akla gelmek', 'think of an idea', 'think of'],
        ['Haber', 'hear about, hear from', 'olay / kişi'],
        ['Hatırlatmak', 'remind me about / of', 'unutma / benziyor'],
        ['Şikâyet, uyarı', 'complain about, warn about', 'konu + about']
      ],
      kullanim: [
        { ad: 'Düşünmek', ac: 'Uzun uzun {about}, birden {of}.', gunluk: [['Think about it and call me.', 'Bir düşün, beni ara.']], kariyer: [['Can anyone think of a better name?', 'Daha iyi bir isim bulan var mı?']] },
        { ad: 'Duymak', ac: 'Olay {about}, varlık {of}, kişi {from}.', gunluk: [['Did you hear about the accident?', 'Kazayı duydun mu?']], kariyer: [['We haven’t heard from the bank yet.', 'Bankadan henüz haber alamadık.']] },
        { ad: 'Hatırlatmak', ac: '{about}: unutma. {of}: benziyor.', gunluk: [['You remind me of my cousin.', 'Bana kuzenimi hatırlatıyorsun.']], kariyer: [['Please remind me about the meeting.', 'Bana toplantıyı hatırlat lütfen.']] },
        { ad: 'Rüya ve hayal', ac: 'Gece {about}, gündüz {of}.', gunluk: [['I dreamt about a flying cow.', 'Rüyamda uçan bir inek gördüm.']], kariyer: [['She dreams of having her own shop.', 'Kendi dükkânının hayalini kuruyor.']] },
        { ad: 'Şikâyet ve uyarı', ac: 'Konu {about}, kişi {to}.', gunluk: [['He’s always complaining about the weather.', 'Hep havadan şikâyet eder.']], kariyer: [['Nobody warned us about the new rule.', 'Yeni kural için bizi kimse uyarmadı.']] }
      ],
      yazim: [
        ['dreamed / dreamt', 'İkisi de geçmiş: ABD’de dreamed, İngiltere’de dreamt de çok.'],
        ['think of / think about', 'Birinden fikir sorarken: What do you think of it? ya da about it? İkisi de olur.']
      ],
      tuzaklar: [
        { yanlis: 'I’ve never heard about this singer. Who is she?', dogru: 'I’ve never heard of this singer. Who is she?', neden: '“Hiç duymadım” varlığını bilmemekse {hear of}. {hear about} başına geleni duymaktır.' },
        { yanlis: 'You remind me about my brother. You’ve got the same laugh.', dogru: 'You remind me of my brother. You’ve got the same laugh.', neden: 'Benzerlikle akla getirmek {remind of}. {remind about} “unutma!” demektir.' },
        { yanlis: 'I haven’t heard of Sam since May. I hope he’s OK.', dogru: 'I haven’t heard from Sam since May. I hope he’s OK.', neden: 'Aramadı, yazmadı: haber kişiden gelir, {hear from}. Burada Türkçedeki “-den” işe yarar.' },
        { yanlis: 'They complained from the noise.', dogru: 'They complained about the noise.', neden: '“Gürültüden şikâyet”teki “-den” {from} değil. Şikâyetin konusu {about}.' },
        { yanlis: 'I’m thinking to you.', dogru: 'I’m thinking about you.', neden: '“Seni düşünüyorum”: {to} yok. {about you} ya da {of you}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Mina eski bir şarkı duydu, gözleri daldı. Ne dedi?', dinle: 'This song reminds me of my first car.',
        secenek: ['Bu şarkı bana ilk arabamı çağrıştırıyor.', ['Bu şarkı arabamı yıkamam gerektiğini hatırlatıyor.', 'Unutma diye hatırlatmak {remind about} olurdu.'], ['Bu şarkıyı ilk arabamda yazdım.', '{write} yok. {remind of}: aklına getirmek.']],
        tr: 'Bu şarkı bana ilk arabamı hatırlatıyor.', neden: '{remind somebody of}: çağrışım, benzerlik.', ipucu: ['Mina bir işi mi unuttu, geçmişe mi gitti?', '{of} bir çağrışımı bağlar.'] },
      { id: 'n2', tur: 'sec', durum: 'Tatil planı için kâğıt kalem hazır. İkiniz de tavana bakıyorsunuz.', cumle: 'Wait! I’ve just thought ___ something!',
        secenek: ['of', ['to', '{think} yanına {to} almaz. Akla gelmek: {think of}.'], ['for', 'Akla gelmek: {think of}.']],
        tr: 'Dur! Aklıma bir şey geldi!', neden: '{think of}: birden bulmak, akla gelmek.', ipucu: ['Bir saatlik düşünme mi, bir kıvılcım mı?', '{of} noktaya dokunur.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'hear', fiil: 'hear / him', durum: 'Sinema çıkışı. Afişteki yönetmenin adı uzun mu uzun.', cumle: 'I’ve never ___ him, but the film’s great.', cevap: ['heard of'],
        tani: { 'heard about': 'Varlığından haberdar olmak: {heard of}. {about} başına geleni duymak.', 'heard from': '{heard from} kendisinden haber almak. Adını duymak: {heard of}.', 'heard': '{heard him} sesini işitmek olurdu. Adını duymak: {heard of}.', 'hear of': '{have} + üçüncü biçim: {heard of}.' },
        tr: 'Adını hiç duymadım ama film harika.', neden: '{have heard of}: adını duymuş olmak, varlığını bilmek.', ipucu: ['Yönetmenin sesi değil, adı söz konusu.', '{have} arkasında üçüncü biçim, sonra kısa edat.'] },
      { id: 'n4', tur: 'diz', durum: 'Lokantada yan masadaki adam elini kaldırdı. Bu üçüncü seferi.', tr: 'Hep çorbadan şikâyet ediyor.', parca: ['He’s always', 'complaining', 'about', 'the soup.'], sahte: ['from', 'complain'],
        neden: 'Şikâyetin konusu {about}: {complain about}.', ipucu: ['“Çorba-**dan**” seni {from}’a götürmesin.', '{He’s} arkasında hangi biçim var?'] },
      { id: 'n5', tur: 'sec', durum: 'Üç hafta oldu. Kerem posta kutusunu yine boş kapattı.', cumle: 'Have you heard ___ Nora? Is she still in Peru?',
        secenek: ['from', ['of', '{hear of} varlığını bilmek. Nora’yı tanıyorsun! Haber almak: {hear from}.'], ['at', 'Kişiden haber almak: {hear from}.']],
        tr: 'Nora’dan haber aldın mı? Hâlâ Peru’da mı?', neden: '{hear from}: arama, mesaj, mektup kişiden gelir.', ipucu: ['Haber kimden gelecek?', 'Bu sefer Türkçedeki “-dan” doğru yolu gösteriyor.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'dream', fiil: 'dream / a giant tomato', durum: 'Sam sabah kahvaltıda gözünü ovuşturuyor, pijaması ters.', cumle: 'Last night I ___ a giant tomato. It could talk!', cevap: ['dreamt about', 'dreamed about', 'dreamt of', 'dreamed of'],
        tani: { 'dreamt': 'Neyi? Edat gerekir: {dreamt about}.', 'dream about': 'Dün gece: {dreamt about} ya da {dreamed about}.', 'dreamed': 'Neyi? Edat gerekir: {dreamed about}.', 'saw': 'Verilen fiil {dream}: {dreamt about}.' },
        tr: 'Dün gece rüyamda dev bir domates gördüm. Konuşuyordu!', neden: '{dream about}: uykuda görmek. Fiilin geçmişi {dreamt} ya da {dreamed}.', ipucu: ['Rüyanın konusu ne?', 'İngilizcede rüya “görülmez”, tek fiille anlatılır.'] },
      { id: 'n7', tur: 'sec', durum: 'Kapıda yeni komşu, içeride kendi köpeğin. Dişleri görünüyor.', cumle: 'I should warn you ___ the dog. He loves shoes.',
        secenek: ['about', ['from', 'Uyarının konusu {about}: {warn about}.'], ['for', 'Uyarının konusu {about}: {warn about}.']],
        tr: 'Seni köpek konusunda uyarayım. Ayakkabılara bayılır.', neden: '{warn somebody about}: bir konuda uyarmak.', ipucu: ['Uyarının konusu köpek.', '{complain} ile aynı edat.'] },
      { id: 'n8', tur: 'diz', durum: 'Ece yeni gözlüğünü taktı, aynanın önünde dönüyor.', tr: 'Yeni gözlüğüm hakkında ne düşünüyorsun?', parca: ['What do', 'you think', 'of', 'my new glasses?'], sahte: ['from', 'How do'],
        neden: 'Fikir sormak {What do you think of ...?} {about} da olur.', ipucu: ['“Nasıl” değil, “ne” düşünüyorsun.', 'Kısa edat burada fikri bağlıyor.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'remind', fiil: 'remind / you / it', durum: 'Kerem akşam sahneye çıkacak, sözlerini sürekli unutuyor.', diyalog: [['Kerem', 'Did I switch off the iron?'], ['Ece', 'Yes! And you’ve got a concert at eight. Shall I ___ again at seven?']], cevap: ['remind you about it'],
        tani: { 'remind you of it': 'Çağrışım değil, unutma diye: {remind you about it}.', 'remind about it': 'Kime? {remind you about it}.', 'remind to you about it': '{remind} kişiyi doğrudan alır: {remind you}.', 'remember you about it': 'Hatırlamak {remember}, hatırlatmak {remind}: {remind you about it}.' },
        tr: 'Yedide sana yine hatırlatayım mı?', neden: '{remind somebody about}: unutmasın diye hatırlatmak.', ipucu: ['Önce kişi, sonra konu. Benzerlik değil, uyarı.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Dedenin eski mektupları bulundu. İki torun aynı kişiden söz ediyor.', diyalog: [['Mina', 'Have you heard about Uncle Orhan?'], ['Deniz', 'I’ve never heard of Uncle Orhan.']],
        secenek: ['Mina amcanın başına geleni soruyor, Deniz böyle bir amcadan haberi olmadığını söylüyor.', ['Deniz amcanın başına geleni soruyor, Mina böyle bir amcadan haberi olmadığını söylüyor.', '{heard about}: haberini almak. Bunu soran Mina.'], ['İkisi de amcanın telefon etmesini bekliyor.', 'Aramasını beklemek {hear from} olurdu.']],
        tr: 'Mina: Orhan amcaya olanları duydun mu? Deniz: Orhan amca diye birini hiç duymadım.', neden: '{hear about}: ona ne oldu? {hear of}: böyle biri var mı?', ipucu: ['Hangisi amcayı tanıyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'complain', fiil: 'complain / the shower', durum: 'Tatil dönüşü. Banyo su içinde, tatil köyünün müdürü telefonda.', diyalog: [['Müdür', 'Is everything OK with your room?'], ['Sen', 'No! I want to ___ the shower. It sings.']], cevap: ['complain about'],
        tani: { 'complain from': '“Duştan şikâyet”teki “-tan” {from} değil: {complain about}.', 'complain': 'Neyi? Konu {about} ile: {complain about the shower}.', 'complain to': '{complain to} kime şikâyet ettiğin. Konu: {about}.', 'complain for': 'Şikâyetin konusu {about}.' },
        tr: 'Hayır! Duştan şikâyet etmek istiyorum. Şarkı söylüyor.', neden: 'Yakınmanın konusu duş. {to} yanına yakındığın kişi gelir, {about} yanına konu.', ipucu: ['Şikâyetin konusu duş.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sana gizemli bir kutu gönderdi. İçindekileri ona anlat: sana neyi hatırlattı, aklına ne geldi, rüyanda ne gördün?', diyalog: [['Nora', 'Did you get my box?'], ['Sen', '...']], 
        olcut: ['{remind me of} ya da {remind me about}.', '{think of} ya da {think about}.', '{hear from, hear of, hear about} ya da {dream about}.'], ornek: 'Thanks for the box! The shell reminds me of our summer by the sea. The old key’s strange. I’ve thought about it all day, but I can’t think of a door for it. Last night I dreamt about a tiny blue house. Have you ever heard of a place like that? It was so nice to hear from you. Remind me about your birthday, because I’ve got an idea!' },
      { id: 'o5', tur: 'sec', durum: 'Ali ile Ece sabah kahvesinde. Ali’nin cüzdanı ince, hayalleri kalın.', diyalog: [['Ece', 'Why are you looking at boats?'], ['Ali', 'I’m thinking ___ buying one.']],
        secenek: ['of', ['to', '{think} arkasında {of} ya da {about}: {thinking of buying}.'], ['for', '{think} arkasında {of} ya da {about}: {thinking of buying}.']],
        tr: 'Bir tane almayı düşünüyorum.', neden: '{thinking of / about} + {-ing}: “-meyi düşünüyorum”.', ipucu: ['Edat + {-ing}: iki harfli olan.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'think', fiil: 'think / it', durum: 'Pazarda satıcı karpuza vuruyor, sen şüpheyle bakıyorsun.', diyalog: [['Satıcı', 'This melon’s the best in Türkiye!'], ['Sen', 'Hmm. I need to ___ it.']], cevap: ['think about'],
        tani: { 'think of': '{think of it} akla getirmek. Karar için tartmak: {think about it}.', 'think': 'Neyi? {think about it}.', 'think to': 'Konu {about} ile: {think about it}.', 'think on': 'Buna eski metinlerde rastlarsın. Bugün: {think about it}.' },
        tr: 'Hımm. Bunu düşünmem lazım.', neden: '{think about it}: karar vermeden önce tartmak.', ipucu: ['Birden akla gelmek değil, zaman istemek.'] },
      { id: 'o7', tur: 'diz', durum: 'Kerem köyünden dönmüş. Orada herkes herkesi tanır.', tr: 'Yangını duydun mu?', parca: ['Did you', 'hear', 'about', 'the fire?'], sahte: ['from', 'heard'],
        neden: 'Olanı, haberi duymak: {hear about}.', ipucu: ['Bir olayın haberi. {did} varken fiil yalın.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Bir fil hiçbir şeyi unutmaz derler. Bu fil ise her şeyi unutuyor. Bir gününü anlat.', 
        olcut: ['{remind of} ve {remind about}.', '{think of} ve {think about}.', '{hear of, hear from} ya da {dream about}, {complain about}.'], ornek: 'Ella the elephant forgot her own name on Monday. A mouse reminded her about it. “You remind me of someone,” said Ella. “I’m your best friend,” said the mouse. Ella thought about this for an hour. She couldn’t think of any friends. “Have you heard of a mouse called Tom?” he asked. She hadn’t. That night she dreamt about a small grey friend with cheese. In the morning she ran to the mouse. “I’ve heard from my memory!” she said. “Hello, Tim!” He didn’t complain about it.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Eski bir arkadaşına mesaj yaz: ondan ne zamandır haber almadın, sana neyi hatırlatıyor, ne düşünüyorsun?', kariyer: 'Bir otele kibar bir şikâyet mesajı yaz: neden şikâyetçisin, seni kim uyarmadı, ne öneriyorsun?', 
        olcut: ['{hear from} ya da {hear about}.', '{complain about, warn about} ya da {remind of}.', '{think of} ya da {think about}.'], ornek: 'Dear hotel, I’m writing to complain about our room. Nobody warned us about the peacock on the balcony. It reminded my wife of her old boss. We thought about leaving on the first night. In the end, I thought of a solution: we gave him our breakfast. We’d never heard of a hotel with a peacock. I hope to hear from you soon. The peacock says hello.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'İki yastık geceleri duyduklarını konuşuyor. Birinin sahibi hep rüya görüyor, öbürününki hep kaygılanıyor.', 
        olcut: ['Bir {dream about} ve bir {dream of}.', 'Bir {think about} ya da {think of}.', 'Bir {remind of} ya da {complain about}.'], ornek: 'Blue Pillow: Mine dreamt about sharks again. White Pillow: Mine never dreams. She thinks about money all night. Blue Pillow: He dreams of living by the sea. White Pillow: With sharks? Blue Pillow: He hasn’t thought of that. White Pillow: She complains about me, too. She says I’m flat. Blue Pillow: You remind me of a pancake, but a nice one. White Pillow: Thanks. Have you heard of a place for old pillows? Blue Pillow: Yes. The dog’s bed.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Uygulamalarda {Remind me about this}, e-postalarda {We’d love to hear from you}, yorumlarda {What do you think of ...?} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', '{about, of, from} arasındaki farkı söyledim.', 'Kendi hatırlatıcımı yazdım.'], ornek: 'At the end of an email I read: We’d love to hear from you. They want a message. My calendar asked: Shall I remind you about this event? It doesn’t want me to forget. Under a photo it says: What do you think of the colour? My own reminder says: Think about dinner before you’re hungry.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'What a face! You remind me ___ my grandmother’s cat.',  secenek: ['of', ['about', '{remind about} “unutma!” demek. Benzetmek: {remind of}.'], ['from', 'Benzerlikle hatırlatmak: {remind of}.']],  tr: 'Şu surata bak! Bana ninemin kedisini hatırlatıyorsun.', neden: '{remind somebody of}: benzerlik, çağrışım.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'hear', fiil: 'hear / the wedding', cumle: 'Did you ___ the wedding? The cake fell into the pool!', cevap: ['hear about'],  tani: { 'hear from': '{hear from} kişiden haber almak. Olay: {hear about}.', 'hear of': '{hear of} varlığını bilmek. Olup biten: {hear about}.', 'heard about': '{did} geçmişi taşıyor: {hear about}.', 'hear': 'Sesini değil, haberini: {hear about}.' },  tr: 'Düğünü duydun mu? Pasta havuza düştü!', neden: '{hear about}: olup biteni duymak.' },
      { id: 'h3', tur: 'sec', cumle: 'I can’t think ___ the word in English. It’s a kind of fish.',  secenek: ['of', ['for', 'Akla gelmek: {think of}.'], ['to', 'Akla gelmek: {think of}.']],  tr: 'Kelimenin İngilizcesi aklıma gelmiyor. Bir tür balık.', neden: '{can’t think of}: aklına gelmemek.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'hear', fiil: 'hear / you', cumle: 'I’d love to ___ you! Write to me when you can.', cevap: ['hear from'],  tani: { 'hear': '{hear you} sesini işitmek. Haberini almak: {hear from you}.', 'hear of': '{hear of} varlığını bilmek. Mesajını almak: {hear from}.', 'hear about': 'Onun mesajını bekliyorsun: {hear from you}.' },  tr: 'Senden haber almayı çok isterim! Fırsat bulunca yaz.', neden: '{hear from}: kişiden mesaj, mektup, telefon.' },
      { id: 'h5', tur: 'sec', cumle: 'My neighbour’s complained ___ the police about my cooking.',  secenek: ['to', ['at', 'Kime şikâyet etti? {complain to}.'], ['from', 'Kime şikâyet etti? {complain to}.']],  tr: 'Komşum yemeklerimi polise şikâyet etti.', neden: '{complain to} + kişi, {about} + konu. İkisi aynı cümlede.' },
      { id: 'h6', tur: 'diz', tr: 'Hep seyahat etmenin hayalini kurdum.', parca: ['I’ve always', 'dreamed', 'of', 'travelling.'], sahte: ['to', 'travel'],  neden: 'Hayal kurmak: {dream of} + {-ing}.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Konu ve uzun düşünme {about}, akla gelme ve benzerlik {of}, kişiden haber {from}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: '{think about} kafa yormak, {think of} akla gelmek; {hear about} olay, {hear of} varlık, {hear from} kişi.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Uzun düşünce mi, kıvılcım mı? Olay mı, kişi mi? Benzerlik mi, uyarı mı?' };
      }
    ]
  });
})();
