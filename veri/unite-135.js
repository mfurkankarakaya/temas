/* Ünite 135: fiil + edat 4: of, for, from, on (accuse of, pay for, suffer from, depend on) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] of, for, from, on */
  var G1 = {
    gunluk: [['Thank you ___ watering my plants.', 'for', 'of', 'Teşekkürün nedeni {for}.', 'from', 'Teşekkürün nedeni {for}.', 'Çiçeklerimi suladığın için teşekkürler.'], ['This blanket saved me ___ the cold.', 'from', 'of', 'Uzak tutmak: {save from}.', 'for', 'Uzak tutmak: {save from}.', 'Bu battaniye beni soğuktan kurtardı.'], ['Congratulations ___ your exam results!', 'on', 'about', 'Tebriğin edatı {on}.', 'of', 'Tebriğin edatı {on}.', 'Sınav sonuçların için tebrikler!'], ['He suspects the cat ___ hiding his socks.', 'of', 'from', '“-den şüphelenmek” {from} değil: {suspect of}.', 'for', '{blame for}, ama {suspect of}.', 'Çoraplarını kedinin sakladığından şüpheleniyor.']],
    kariyer: [['The date depends ___ the client.', 'on', 'to', '“-e bağlı” {to} değil: {depend on}.', 'of', '{independent of}, ama {depend on}.', 'Tarih müşteriye bağlı.'], ['We apologise ___ the delay.', 'for', 'from', 'Özrün nedeni {for}.', 'of', 'Özrün nedeni {for}.', 'Gecikme için özür dileriz.'], ['They accused the manager ___ lying.', 'of', 'with', '“-le suçlamak” {with} değil: {accuse of}.', 'for', '{blame for}, ama {accuse of}.', 'Müdürü yalan söylemekle suçladılar.'], ['Who’s paying ___ the flights?', 'for', 'of', 'Alınan şeyin karşılığı {for}.', 'on', 'Alınan şeyin karşılığı {for}: {pay for}.', 'Uçak biletlerini kim ödüyor?']]
  };
  /* [cümle, verilen kelimeler, cevap, sapma, neden, TR] fiili ve edatını yaz */
  var G2 = [['You can ___ me. I’m never late.', 'rely / me', ['rely on'], 'rely to', 'Sırtını yaslamak: {rely on}.', 'Bana güvenebilirsin. Hiç geç kalmam.'], ['I’ll ___ the damage.', 'pay / the damage', ['pay for'], 'pay', 'Karşılığını ödemek: {pay for}.', 'Hasarın parasını ben öderim.'], ['The team ___ five people and a dog.', 'consist / five people', ['consists of'], 'consists from', '“-den oluşmak” {from} değil: {consist of}.', 'Ekip beş kişi ve bir köpekten oluşuyor.'], ['Do you ___ headaches?', 'suffer / headaches', ['suffer from'], 'suffer of', 'Acının kaynağı {from}.', 'Baş ağrısı çeker misin?'], ['Don’t ___ me! I wasn’t even there.', 'blame / it / me', ['blame it on'], 'blame it to', 'Suçu yüklemek: {blame it on}.', 'Suçu bana atma! Orada bile değildim.']];
  /* [cümle, doğru, sapma, neden, sapma2, neden2, TR] suç, tebrik, teşekkür */
  var G3 = [['Please forgive me ___ my terrible singing.', 'for', 'of', 'Affedilen şey {for} ile.', 'from', 'Affedilen şey {for} ile.', 'Korkunç şarkı söyleyişim için beni affet.'], ['He always blames everything ___ the weather.', 'on', 'for', '{blame the weather for it}, ama {blame it on the weather}.', 'to', 'Suçu yüklemek: {blame it on}.', 'Her şeyin suçunu havaya atar.'], ['Did you congratulate her ___ her new job?', 'on', 'about', 'Tebriğin edatı {on}.', 'with', 'Tebriğin edatı {on}.', 'Yeni işi için onu tebrik ettin mi?'], ['The hat protects your ears ___ the wind.', 'from', 'of', 'Uzak tutmak: {protect from}.', 'for', 'Uzak tutmak: {protect from}.', 'Şapka kulaklarını rüzgârdan korur.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 135,
    slogan: 'Hava durumuna bağlı',
    kesif: {
      tur: 'sinif',
      giris: 'Dört edat, dört iş. {for} karşılığını verir, {from} uzak tutar ya da kaynağı söyler, {on} yaslanır, {of} içindekini ya da suçu gösterir. Fiili oku, tahmin et.',
      soru: 'Hangi edat?',
      etiketler: [['for', 'for'], ['from', 'from'], ['on', 'on'], ['of', 'of']],
      maddeler: [
        { f: 'pay ... the coffee', tr: 'Kasadasın, sıra sende.', k: 'for', cumle: 'I’ll pay for the coffee.', ipucu: 'Kahvenin karşılığını veriyorsun.' },
        { f: 'depend ... the weather', tr: 'Piknik olur mu? Göğe bakıyorsun.', k: 'on', cumle: 'It depends on the weather.', ipucu: 'Karar havaya yaslanıyor.' },
        { f: 'protect you ... the sun', tr: 'Şapkanın işi ne?', k: 'from', cumle: 'This hat protects you from the sun.', ipucu: 'Güneşi senden uzak tutuyor.' },
        { f: 'accuse him ... lying', tr: 'Parmak uzatıldı, suç söylendi.', k: 'of', cumle: 'She accused him of lying.', ipucu: 'Suçun adı geliyor.' },
        { f: 'thank you ... the soup', tr: 'Tencereyi yıkayıp geri verdin.', k: 'for', cumle: 'Thank you for the soup.', ipucu: 'Teşekkürün karşılığı ne?' },
        { f: 'suffer ... headaches', tr: 'Perdeler kapalı, telefon sessizde.', k: 'from', cumle: 'He suffers from headaches.', ipucu: 'Acının kaynağı.' }
      ],
      sonuc: '{for}: karşılık ve neden ({pay, thank, apologise, blame somebody} + {for}). {from}: kaynak ve uzak tutma ({suffer, protect, save} + {from}). {on}: dayanmak ({depend, rely, live} + {on}). {of}: suç ve içindekiler ({accuse, suspect, consist} + {of}).'
    },
    ogren: {
      sezdir: '“Pikniğe gidiyor muyuz?” “Hava durumuna bağlı.” Türkçede bağlı olmak “-e”. İngilizcede karar havanın üstüne yaslanır: {It depends on the weather}. Bir direğe dayanmak gibi. {rely on} da öyle: sırtını yaslarsın. Resmi görünce edat kendiliğinden gelir.',
      mantik: [
        'Ayırt eden soru: **Yaslanıyor mu, karşılık mı, uzaklaşıyor mu?** Sırtını dayadığın şey {on}. Karşılığını ya da gerekçesini söylediğin şey {for}: ödeme, teşekkür, özür. Uzak durduğun, korunduğun şey {from}. Suçlamada ise {of} ve {for} fiile göre değişir.',
        '{for}: {pay for the meal, thank you for coming, apologise for the noise, forgive me for that, blame me for it}. {on}: {depend on, rely on, live on bread, congratulate somebody on}. {blame} iki yol bilir: {blame me for it} ya da {blame it on me}.',
        '{from}: {suffer from, protect somebody from, save somebody from, escape from}. {of}: {accuse somebody of, suspect somebody of, consist of, approve of}. {die of} hastalık için. {pay} ile dikkat: {pay the bill} (hesabı ödemek), {pay for the meal} (yemeğin parasını vermek).'
      ],
      kurulum: [
        ['Karşılık, neden', 'pay for lunch, thank you for this', 'fiil + for'],
        ['Dayanmak', 'It depends on you.', 'depend, rely, live + on'],
        ['Uzak tutmak', 'protect it from the rain', 'protect, save + from'],
        ['Suç', 'accuse him of lying', 'accuse, suspect + of'],
        ['Suçu yüklemek', 'blame me for it / blame it on me', 'blame + for / on']
      ],
      kullanim: [
        { ad: 'Ödemek ve teşekkür', ac: 'Para da teşekkür de bir şeyin karşılığıdır; o karşılığı {for} gösterir.', gunluk: [['Who paid for the tickets?', 'Biletleri kim ödedi?']], kariyer: [['Thank you for your help today.', 'Bugünkü yardımınız için teşekkürler.']] },
        { ad: 'Bağlı olmak', ac: '{depend on}: karar neye yaslanıyor?', gunluk: [['It depends on my mum.', 'Anneme bağlı.']], kariyer: [['The price depends on the size.', 'Fiyat boyuta bağlı.']] },
        { ad: 'Güvenmek', ac: 'Sırtını yaslamak: {rely on}.', gunluk: [['You can always rely on Kerem.', 'Kerem’e her zaman güvenebilirsin.']], kariyer: [['We rely on small shops.', 'Küçük dükkânlara güveniyoruz.']] },
        { ad: 'Suçlamak', ac: '{accuse of}, {blame for}, {blame on}.', gunluk: [['Don’t blame it on the dog!', 'Suçu köpeğe atma!']], kariyer: [['They accused him of stealing the plan.', 'Onu planı çalmakla suçladılar.']] },
        { ad: 'Korumak ve çekmek', ac: '{protect from}, {suffer from}.', gunluk: [['This cream protects you from mosquitoes.', 'Bu krem seni sivrisinekten korur.']], kariyer: [['The city suffers from heavy traffic.', 'Şehir yoğun trafikten çekiyor.']] }
      ],
      yazim: [
        ['congratulations', 'Her zaman çoğul ve on ile: Congratulations on your new job!'],
        ['It depends.', 'Tek başına tam cevap: “Duruma göre.”']
      ],
      tuzaklar: [
        { yanlis: 'It depends to the weather.', dogru: 'It depends on the weather.', neden: '“Havaya bağlı”daki “-ya” {to} çağırır. Karar havanın üstüne yaslanır: {depend on}.' },
        { yanlis: 'Congratulations for your new baby!', dogru: 'Congratulations on your new baby!', neden: '“Bebek için tebrikler” gibi kurulunca {for} gelir. Tebriğin edatı {on}.' },
        { yanlis: 'Who’s going to pay the pizza?', dogru: 'Who’s going to pay for the pizza?', neden: '{pay the pizza} parayı pizzaya vermek olur! Karşılığını ödemek: {pay for}.' },
        { yanlis: 'He suffers of a bad back.', dogru: 'He suffers from a bad back.', neden: 'Acının kaynağı {from}. Türkçedeki “-den” bu sefer doğru yolda.' },
        { yanlis: 'She accused me with breaking the vase.', dogru: 'She accused me of breaking the vase.', neden: '“Kırmakla suçlamak”taki “-la” {with} değil. Suçun adı {of} + {-ing}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', secenekTr: true, durum: 'Üç arkadaş hesap için kavga ediyor. Nora kartını uzattı. Ne dedi?', dinle: 'Stop it! I’ll pay for the coffee.',
        secenek: ['Kahvelerin parasını o verecek.', ['Kahveyle ödeme yapacak.', 'Kahve para yerine geçmiyor! {pay for}: karşılığını ödemek.'], ['Kahve için başkasının ödemesini istiyor.', '{I’ll} “ben” diyor. Ödemeyi başkasından istemiyor, kendisi üstleniyor.']],
        tr: 'Kesin şunu! Kahveleri ben ödüyorum.', neden: '{pay for} + alınan şey. {pay the bill}: hesabı ödemek.', ipucu: ['Kartı kim uzattı?', '{for} neyin karşılığı olduğunu söyler.'] },
      { id: 'n2', tur: 'sec', durum: 'Yarın plaj var mı? Ali pencereyi açtı, elini dışarı uzattı.', cumle: 'It depends ___ the weather. Ask me in the morning.',
        secenek: ['on', ['to', '“Havaya bağlı”daki “-ya” {to} değil. Karar yaslanır: {depend on}.'], ['from', 'Karar havaya yaslanıyor: {depend on}.']],
        tr: 'Havaya bağlı. Sabah sor.', neden: '{depend on} ve {rely on}: bir şeye dayanmak.', ipucu: ['Bir direğe yaslanır gibi.', '{live, rely} fiilleri de bu edatı alır.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'congratulate', fiil: 'congratulated / him', durum: 'Öğretmenler odasında alkış var. Kerem’in elinde çerçeveli bir diploma.', cumle: 'Everybody ___ his degree.', cevap: ['congratulated him on'],
        tani: { 'congratulated him for': 'Duyulur, ama tebriğin yerleşik edatı {on}.', 'congratulated on him': 'Önce kişi, sonra edat: {congratulated him on}.', 'congratulated him': 'Neyi? {congratulated him on his degree}.', 'congratulated to him on': 'Kişi edatsız: {congratulated him on}.' },
        tr: 'Herkes diplomasını kutladı.', neden: 'Kutlanan kişi önce gelir, neyin kutlandığı sonra. O sebep {for} değil {on} alır.', ipucu: ['{Congratulations on ...} hangi edatı alıyordu?', 'Kişi fiilin hemen arkasında, köprüsüz.'] },
      { id: 'n4', tur: 'diz', durum: 'Şemsiye reklamı. Kadın fırtınada bile gülümsüyor.', tr: 'Bu şemsiye seni her şeyden korur.', parca: ['This umbrella', 'protects you', 'from', 'everything.'], sahte: ['of', 'against of'],
        neden: 'Şemsiye seni yağmurdan uzak tutuyor. Uzak tutulan şey {from} ile söylenir.', ipucu: ['Yağmuru senden uzak tutuyor.', 'Türkçedeki “-den” bu sefer dost.'] },
      { id: 'n5', tur: 'sec', durum: 'Bisküvi kutusu boş. Mina ellerini beline koydu, herkes köpeğe bakıyor.', cumle: 'Are you accusing me ___ eating them?',
        secenek: ['of', ['with', '“Yemekle suçlamak”taki “-le” {with} değil: {accuse of}.'], ['for', '{blame me for} olurdu. {accuse} ise {of} ister.']],
        tr: 'Beni onları yemekle mi suçluyorsun?', neden: '{accuse somebody of} + {-ing}. {blame} farklı edat alır: {for}.', ipucu: ['Suçun adı bu edatla gelir.', '{suspect} ile aynı aileden.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'apologise', fiil: 'apologise / the noise', durum: 'Gece üçte üst kattan trompet sesi geldi. Sabah kapıda kurabiyeyle Sam.', cumle: 'I’d like to ___ the noise last night.', cevap: ['apologise for', 'apologize for'],
        tani: { 'apologise from': 'Nedenin edatı {for}: {apologise for the noise}.', 'apologise to': '{to} kişiye: {apologise to you}. Neden: {for}.', 'apologise about': 'Duyulur. Yerleşik kalıp {apologise for}.', 'apologise': 'Ne için? {apologise for the noise}.' },
        tr: 'Dün geceki gürültü için özür dilemek istiyorum.', neden: 'Gürültü özrün nedeni. Neden {for} ile, özür dilenen kişi {to} ile gelir.', ipucu: ['Gürültü kişi mi, neden mi?', '{thank, pay} ile aynı edat.'] },
      { id: 'n7', tur: 'sec', durum: 'Doktor uzun listeye bakıyor. Dede gülümseyip bastonunu gösteriyor.', cumle: 'He’s suffered ___ a bad back for years.',
        secenek: ['from', ['of', '{die of}, ama {suffer from}.'], ['by', 'Acının kaynağı {from}: {suffer from}.']],
        tr: 'Yıllardır bel ağrısı çekiyor.', neden: '{suffer from} + hastalık ya da sorun: kaynağı {from}.', ipucu: ['Acı nereden geliyor?', 'Türkçedeki “-den” burada işe yarıyor.'] },
      { id: 'n8', tur: 'diz', durum: 'Yemek kitabının arkasındaki yazı. Kerem gözlerine inanamıyor.', tr: 'Kahvaltı bir yumurta ve yarım elmadan oluşuyor.', parca: ['Breakfast', 'consists', 'of', 'one egg and half an apple.'], sahte: ['from', 'is consisting'],
        neden: '{consist of}: “-den oluşmak”. Durum fiili, {-ing} almaz.', ipucu: ['“-den oluşmak”: ama {from} değil.', 'Parçalar hangi edatla sayılıyor?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'blame', fiil: 'blame / it / him', durum: 'Ofiste internet gitti. Bütün gözler stajyere döndü.', diyalog: [['Patron', 'Who did this?'], ['Ece', 'Don’t ___ him! It was the cat.']], cevap: ['blame it on'],
        tani: { 'blame it for': '{blame him for it} ya da {blame it on him}. Burada {it} önde: {on}.', 'blame on': 'Neyi? {blame it on him}.', 'blame it to': 'Suçu yüklemek: {blame it on}.', 'blame it at': 'Suçu yüklemek: {blame it on}.' },
        tr: 'Suçu ona atma! Kedi yaptı.', neden: '{blame} iki sırayla kurulur ama edatı değişir. Suç başa gelirse {on him}, kişi başa gelirse {for it}.', ipucu: ['Suç ({it}) birinin üstüne konuyor.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Düğün salonunda iki kuzen damadın dayısını konuşuyor.', diyalog: [['Kerem', 'He paid for the band.'], ['Deniz', 'He paid the band.']],
        secenek: ['Kerem masrafı onun karşıladığını, Deniz parayı müzisyenlere verdiğini söylüyor.', ['Deniz masrafı onun karşıladığını, Kerem parayı müzisyenlere verdiğini söylüyor.', '{pay for}: bir şeyin karşılığını ödemek. Bunu söyleyen Kerem.'], ['İkisi de grubun parasını alamadığını söylüyor.', '{paid} iki cümlede de var: ödeme yapılmış.']],
        tr: 'Kerem: Grubun masrafını o karşıladı. Deniz: Gruba parayı o verdi.', neden: '{pay for} + satın alınan şey. {pay} + kişi, hesap, fatura.', ipucu: ['Hangisinde zarfı alan kişiyi görüyorsun?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'live', fiil: 'live / dates', durum: 'Çölden dönen gezgin sahnede. Yüzü bir deri bir kemik.', diyalog: [['Sunucu', 'What did you eat for two weeks?'], ['Gezgin', 'I ___ dates and milk.']], cevap: ['lived on'],
        tani: { 'lived with': 'Hurmalarla ev paylaşmadı! Beslenmek: {lived on}.', 'lived from': 'Beslenmek: {live on}.', 'live on': 'Olay geçmişte: {lived on}.', 'lived of': 'Beslenmek: {live on}.' },
        tr: 'Hurma ve sütle yaşadım.', neden: '{live on} + yiyecek ya da para: onunla geçinmek.', ipucu: ['{depend, rely} ailesi: hayatı buna yaslandı.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora komşunun sana niye kızgın olduğunu soruyor. Kim kimi neyle suçladı, sen ne için özür diledin, sonuç neye bağlı?', diyalog: [['Nora', 'What’s wrong with your neighbour?'], ['Sen', '...']], 
        olcut: ['{accuse of} ya da {blame for / on}.', '{apologise for} ya da {thank for} ya da {pay for}.', '{depend on} ya da {rely on}.'], ornek: 'He accused me of stealing his garden statue. He blamed me for the broken fence, too. I didn’t do it! But I apologised for my loud music. I even paid for a new statue. It has a hat that protects it from the rain. Will he forgive me for everything? It depends on his wife. She thanked me for the statue and took the old one out of the shed.' },
      { id: 'o5', tur: 'sec', durum: 'Eczanede bir kadın bebeğine şapka deniyor. Eczacı raftan krem aldı.', diyalog: [['Kadın', 'Is this cream good?'], ['Eczacı', 'Yes, it’ll protect him ___ the sun.']],
        secenek: ['from', ['of', 'Uzak tutmak: {protect from}.'], ['for', '{for} yarar söyler. Uzak tutmak: {protect from}.']],
        tr: 'Evet, onu güneşten korur.', neden: 'Krem güneşi bebekten uzak tutuyor. Korunulan şey {from} alır: {protect from, save from}.', ipucu: ['Güneş uzakta kalacak.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'thank', fiil: 'thank / you', durum: 'Doğum günü masası dağıldı. Ali hediye kazağın içinde kayboldu.', diyalog: [['Nine', 'Does it fit?'], ['Ali', 'It’s ... big! ___ it, Grandma.']], cevap: ['Thank you for'],
        tani: { 'thank you': 'Ne için? {Thank you for it}.', 'thank you about': 'Teşekkürün nedeni {for}: {Thank you for it}.', 'thanks for': 'Doğru ve doğal. Verilen kelimelerle: {Thank you for}.', 'thank for': 'Kime? {Thank you for it}.' },
        tr: 'Biraz ... büyük! Teşekkür ederim nineciğim.', neden: 'Kazak, teşekkürün karşılığı. Önce kime teşekkür ettiğin, sonra {for} ile neden ettiğin gelir.', ipucu: ['Kişi araya girer: {thank} + kişi + edat.'] },
      { id: 'o7', tur: 'diz', durum: 'Müfettiş not defterini açtı. Bahçıvan makası arkasına sakladı.', tr: 'Onun aşçıyı zehirlediğinden şüpheleniyoruz.', parca: ['We suspect him', 'of', 'poisoning', 'the cook.'], sahte: ['from', 'poison'],
        neden: 'Suçtan şüpheleniyor ama kanıtı yok. {suspect} suçu {of} ile alır, arkasındaki iş {-ing} olur.', ipucu: ['“-den şüphelenmek”: ama {from} değil. Edattan sonra {-ing}.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Orman mahkemesi kuruldu. Sanık tilki, davacı tavuk, hâkim baykuş. Duruşmayı anlat.', 
        olcut: ['{accuse of} ya da {suspect of}, bir de {blame for} ya da {blame on}.', '{apologise for, pay for, thank for, forgive for} arasından iki tane.', '{depend on, rely on, protect from, suffer from} arasından iki tane.'], ornek: 'The hen accused the fox of stealing six eggs. The fox blamed it on the snake. “I live on berries,” he said. Nobody could rely on his word. The owl asked the snake, but she was suffering from a cold. “It depends on the eggs,” said the owl. They looked in the fox’s bag. The fox apologised for everything and paid for a new door. The door protects the hens from foxes. The hen thanked the owl for his time. He’d slept through all of it.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşına teşekkür ve tebrik mesajı yaz: neyi kutluyorsun, ne için teşekkür ediyorsun, hafta sonu neye bağlı?', kariyer: 'Bir müşteriye özür ve çözüm mesajı yaz: ne için üzgünsünüz, kim ödeyecek, ne neye bağlı?', 
        olcut: ['{thank for} ya da {apologise for}.', '{congratulate on} ya da {Congratulations on}.', '{depend on, pay for, protect from} arasından biri.'], ornek: 'Hi Mina, congratulations on your new job! Thank you for the lovely dinner, too. I’m sorry I blamed you for the salt. It was my fault. We’d love to see you on Saturday, but it depends on the baby. If she sleeps, we’ll come. This time I’m paying for the cake. Please protect it from Kerem until I arrive.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir şemsiye ile bir güneş gözlüğü, insanları kimin daha iyi koruduğunu tartışıyor.', 
        olcut: ['{protect from} iki kez.', '{depend on} ya da {rely on}.', '{blame for / on} ya da {thank for}.'], ornek: 'Umbrella: I protect them from the rain. Sunglasses: I protect them from the sun and from other people. Umbrella: They rely on me every winter. Sunglasses: They leave you on the bus every winter. Umbrella: That’s true. I suffer from strong winds, too. Sunglasses: Nobody ever thanks us for our work. Umbrella: They blame me for the wind! Sunglasses: Who’s more important? Umbrella: It depends on the country.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Etiketlerde {protects from}, sitelerde {Thank you for your order}, ilanlarda {salary depends on experience} geçer. Üç örnek bul ya da hatırla.', 
        olcut: ['Gerçek örnekler yakaladım.', 'Fiili edatıyla birlikte söyledim.', 'Kendi etiketimi yazdım.'], ornek: 'A shop wrote to me: Thank you for your order. That’s for something I did. A job advert says: Pay depends on experience. They’ll decide later. My sun cream says: Protects you from the sun all day. My own label for my lunch: Contents: cheese. I’ll suspect everybody of everything.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'You can’t live ___ chocolate, but you can try.',  secenek: ['on', ['with', 'Beslenmek, geçinmek: {live on}.'], ['from', 'Beslenmek, geçinmek: {live on}.']],  tr: 'Yalnız çikolatayla yaşanmaz, ama deneyebilirsin.', neden: '{live on} + yiyecek, para: onunla geçinmek.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'pay', fiil: 'paid / all this food', cumle: 'Who ___ all this food?', cevap: ['paid for'],  tani: { 'paid': 'Karşılığını ödemek: {paid for}. {pay} kişiye, hesaba.', 'payed for': 'Yazılışı {paid}: {paid for}.', 'paid of': 'Alınan şeyin karşılığı {for}.' },  tr: 'Bütün bu yemeğin parasını kim verdi?', neden: '{pay for} + satın alınan şey.' },
      { id: 'h3', tur: 'sec', cumle: 'Everyone blamed the goalkeeper ___ the result.',  secenek: ['for', ['of', '{accuse of}, ama {blame for}.'], ['from', '{blame somebody for}: kişi önde, neden {for} ile.']],  tr: 'Herkes sonuç için kaleciyi suçladı.', neden: '{blame} + kişi + {for} + neden.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'depend', fiil: 'depend / the boss', cumle: 'I don’t know what we’ll do. It ___ the boss.', cevap: ['depends on'],  tani: { 'depends': 'Kime? {depends on the boss}.', 'depend on': '{it} ile {-s}: {depends on}.', 'depends to': '“Patrona bağlı”daki “-a” {to} değil: {depends on}.', 'is depending on': 'Durum fiili, geniş zaman: {depends on}.' },  tr: 'Ne yapacağız bilmiyorum. Patrona bağlı.', neden: '{depend on}: durum fiili, {-ing} almaz.' },
      { id: 'h5', tur: 'sec', cumle: 'My aunt doesn’t approve ___ my haircut.',  secenek: ['of', ['from', 'Onaylamak, uygun bulmak: {approve of}.'], ['with', '{agree with}, ama {approve of}.']],  tr: 'Teyzem saç kesimimi onaylamıyor.', neden: '{approve of}: uygun bulmak. {of} ailesinden.' },
      { id: 'h6', tur: 'diz', tr: 'Beni o partiden kurtardığın için sağ ol.', parca: ['Thanks', 'for saving me', 'from', 'that party.'], sahte: ['to save me', 'of'],  neden: '{thank for} + {-ing}, {save somebody from}: iki fiil, iki edat.' }
    ],

    uret: [
      function () {
        var o = al(G1);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: 'Karşılık {for}, dayanak {on}, kaynak ve uzak tutma {from}, suç {of}.' };
      },
      function () {
        var o = R.sec(G2), t = {};
        t[T.dil.duzle(o[3])] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0], cevap: o[2].slice(), tr: o[5], neden: 'Fiili edatıyla tek parça öğren: {rely on, pay for, suffer from, consist of}.' };
      },
      function () {
        var o = R.sec(G3);
        return { tur: 'sec', cumle: o[0], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[6], neden: '{accuse of, blame for, blame it on, congratulate on, forgive for, thank for}.' };
      }
    ]
  });
})();
