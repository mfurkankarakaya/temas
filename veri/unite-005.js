/* Ünite 5: Past simple */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  function kur() { var k = R.sec(O.kisiler), e = O.eylem(); return { k: k, e: e, v2: T.dil.v2(e.f), v3: T.dil.v3(e.f), z: R.sec(O.dun) }; }
  function kisi(x) { return x.k.k ? '' : (x.k.trK || x.k.tr) + ' '; }
  function neden(x) { return '{' + x.z[0] + '} bitmiş bir zaman. {' + x.e.f + '} → {' + x.v2 + '}' + (/ed$/.test(x.v2) ? '.' : ' (kural dışı).') + ' Bütün kişilerde aynı.'; }

  T.unite({
    no: 5,
    slogan: 'Oldu ve bitti',
    kesif: {
      tur: 'gecmisYeri',
      giris: 'Fiili ve cümle türünü değiştir. Altı çizili parça **geçmiş** bilgisini taşıyor. Nereden nereye taşınıyor?',
      fiiller: [
        { f: 'walk', v2: 'walked', son: 'to work', tr: ['işe yürüdü', 'işe yürümedi', 'işe yürüdü mü'] },
        { f: 'go', v2: 'went', son: 'to the market', tr: ['pazara gitti', 'pazara gitmedi', 'pazara gitti mi'] },
        { f: 'see', v2: 'saw', son: 'a good film', tr: ['iyi bir film izledi', 'iyi bir film izlemedi', 'iyi bir film izledi mi'] }
      ],
      sonuc: 'Geçmiş bilgisi cümlede **tek yerde** durdu. Olumluda fiilin üstündeydi: {went}. Olumsuzda ve soruda {did} onu üstüne aldı, fiil de yalın hâline döndü: {go}.'
    },
    ogren: {
      sezdir: 'Eski bir fotoğrafa bakıyorsun: “Denizi ilk kez o gün gördüm.” {I saw the sea for the first time that day.} O gün kapandı. Geri dönüp uzatamazsın, yalnızca anlatabilirsin.',
      mantik: [
        'Adı {past simple}. Geçmişte olmuş ve bitmiş olayı anlatır. Zamanı çoğu kez bellidir: {yesterday, last week, two days ago, in 2019}.',
        'Geçmiş bilgisi cümlede **bir kez** görünür. Olumluda fiildedir: {went}. Soruda ve olumsuzda {did} üstlenir, fiil yalın kalır: {Did you go? I didn’t go.} {be} fiili ayrıdır: {was, were}.'
      ],
      kurulum: [
        ['Olumlu', 'I worked. / She went. / They saw it.', 'Bütün kişilerde aynı, -s yok'],
        ['Olumsuz', 'I didn’t work. / She didn’t go.', 'didn’t + yalın fiil'],
        ['Soru', 'Did you work? / Where did she go?', 'did öznenin önünde'],
        ['be', 'I was tired. / They weren’t late. / Was it cold?', 'did istemez']
      ],
      kullanim: [
        { ad: 'Zamanı belli, bitmiş olay', ac: '{yesterday, last night, on Monday, an hour ago} ile sık gelir.', gunluk: [['We watched the match last night.', 'Dün gece maçı izledik.'], ['I lost my umbrella on Monday.', 'Pazartesi günü şemsiyemi kaybettim.']], kariyer: [['The client called an hour ago.', 'Müşteri bir saat önce aradı.'], ['We signed the contract in March.', 'Sözleşmeyi martta imzaladık.']] },
        { ad: 'Art arda olaylar', ac: 'Hikâye anlatırken olaylar sırayla dizilir.', gunluk: [['I opened the door, turned on the light and saw the cat.', 'Kapıyı açtım, ışığı yaktım ve kediyi gördüm.']], kariyer: [['She checked the file, found the mistake and corrected it.', 'Dosyayı kontrol etti, hatayı buldu ve düzeltti.']] },
        { ad: 'Kapanmış dönem ve eski alışkanlık', ac: 'Uzun sürmüş ya da çok tekrarlanmış olabilir. Önemli olan, dönemin kapanmış olması.', gunluk: [['My grandparents lived in a village for forty years.', 'Dedemle ninem kırk yıl köyde yaşadı.']], kariyer: [['I worked in a hotel every summer when I was a student.', 'Öğrenciyken her yaz bir otelde çalıştım.']] },
        { ad: 'was, were', ac: '{I, he, she, it} ile {was}; {you, we, they} ile {were}.', gunluk: [['Was the water cold? No, it was lovely.', 'Su soğuk muydu? Hayır, harikaydı.']], kariyer: [['The meeting rooms weren’t free.', 'Toplantı odaları boş değildi.']] }
      ],
      yazim: [
        ['like → liked, live → lived', '-e ile bitenler yalnızca -d alır.'],
        ['stop → stopped, plan → planned', 'Tek heceli, tek ünlü + tek ünsüzle biten fiilde ünsüz ikizlenir.'],
        ['study → studied, carry → carried', 'Ünsüz + y, -ied olur. play → played değişmez.'],
        ['want → wanted, need → needed', '-t ve -d ile bitenlerde -ed ayrı bir hece olarak duyulur. worked, played gibi fiillerde duyulmaz.'],
        ['go → went, see → saw, buy → bought, put → put', 'Sık kullanılan birçok fiil kural dışıdır. Listeyle değil, cümle içinde öğrenmek kalıcı olur.']
      ],
      tuzaklar: [
        { yanlis: 'Did you went home early?', dogru: 'Did you go home early?', neden: '“Gittin mi?” derken geçmiş fiildedir. İngilizcede soruyu kuran {did} onu üstüne alır, fiil yalın kalır.' },
        { yanlis: 'I didn’t saw him.', dogru: 'I didn’t see him.', neden: 'Geçmiş bir kez söylenir. {didn’t} söylediyse {saw} yerine {see} yeter.' },
        { yanlis: 'I was go to work yesterday.', dogru: 'I went to work yesterday.', neden: 'Geçmiş olunca akla hemen {was} gelir, ama eylem fiilinde ona gerek yok. Geçmişi fiilin kendisi taşır: {went}.' },
        { yanlis: 'He didn’t was at home.', dogru: 'He wasn’t at home.', neden: '{be} fiili {did} istemez. Olumsuzu kendi kurar.' },
        { yanlis: 'What did you yesterday?', dogru: 'What did you do yesterday?', neden: '{did} soruyu kurar ama “yapmak” demek değildir. “Yapmak” için ayrıca {do} gerekir.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'We lived in Adana for ten years.', durum: 'Yeni tanıştığın biri bunu söylüyor. Ne anladın?', secenekTr: true,
        secenek: ['Adana’da yaşadıkları dönem kapanmış.', ['Hâlâ Adana’da yaşıyorlar.', 'O zaman {We have lived in Adana for ten years} derdi. {lived} dönemi kapatır.'], ['Adana’ya taşınmak istiyorlar.', 'Bu bir istek olurdu: {We want to move to Adana.}']],
        tr: 'On yıl Adana’da yaşadık.', neden: '{lived} o dönemi başı ve sonuyla geçmişte bırakır. Bugün de orada olsalardı {We’ve lived} duyardın.', ipucu: ['{lived} kelimesinin sonundaki {-ed} ne söylüyor?', 'Dönem açık mı, kapanmış mı?'] },
      { id: 'n2', tur: 'diz', durum: 'Sabah dinç uyandın, nedenini söylüyorsun.', tr: 'Dün gece erken yattım.', parca: ['I', 'went', 'to bed', 'early', 'last night.'], sahte: ['go'], alternatif: ['Last night I went to bed early'],
        neden: '{last night} bitmiş bir zaman. {go} fiilinin geçmişi {went}.', ipucu: ['{go} fiili kural dışı. Geçmiş biçimini parçalar arasında bul.', 'Zaman ifadesi cümlenin sonuna yakışır.'] },
      { id: 'n3', tur: 'sec', durum: 'Arkadaşını dün iki kez aradın, açmadı.', cumle: 'Where ___ you yesterday? I called you twice.',
        secenek: ['were', ['was', '{was}, {I/he/she/it} içindir. {you} ile {were} gelir.'], ['did', '“Neredeydin?” sorusunda fiil {be}. {be} soruyu kendi kurar, {did} istemez.']],
        tr: 'Dün neredeydin? Seni iki kez aradım.', neden: '“Neredeydin?” bir yer durumu: {be} fiilinin geçmişi. {you} ile {were}.', ipucu: ['Cümlede bir eylem fiili yok, “olmak, bulunmak” var.', '{you} ile {was} mı, {were} mü?'] },
      { id: 'n4', tur: 'yaz', zaman: 'gecmis', kok: 'buy', durum: 'Ayakkabılarını beğenen arkadaşına anlatıyorsun.', cumle: 'I ___ these shoes last week.', cevap: ['bought'],
        tr: 'Bu ayakkabıları geçen hafta aldım.', neden: '{last week} bitmiş bir zaman. {buy} → {bought}.', ipucu: ['{last week} hangi zamanı istiyor?', '{buy} kural dışı: {b...ght}.'] },
      { id: 'n5', tur: 'sec', durum: 'Öğleden önce karnın gurulduyor.', cumle: 'I’m hungry because I ___ breakfast today.',
        secenek: ['didn’t have', ['didn’t had', 'Geçmişi {didn’t} taşıyor. Fiil yalın kalır: {have}.'], ['wasn’t have', 'Burada bir eylem fiili var. Olumsuzu {wasn’t} değil {didn’t} kurar.']],
        tr: 'Açım çünkü bugün kahvaltı yapmadım.', neden: '{didn’t} + yalın fiil. Geçmiş bir kez söylenir.', ipucu: ['Olumsuzda geçmişi hangi kelime taşır?', '{didn’t} varsa fiil yalın hâline döner.'] },
      { id: 'n6', tur: 'diz', durum: 'Pazartesi sabahı sohbet açıyorsun.', tr: 'Dün akşam ne yaptın?', parca: ['What', 'did', 'you', 'do', 'last night?'], sahte: ['were'],
        neden: 'İlk {did} soruyu kurar, {do} ise “yapmak” fiilidir. İkisi de gerekir.', ipucu: ['Soru kelimesi başta, {did} hemen arkasında.', '“Yapmak” fiilini unutma: {do}.'] },
      { id: 'n7', tur: 'yaz', zaman: 'gecmis', kok: 'stop', durum: 'Dün başınıza geleni anlatıyorsun.', cumle: 'Yesterday the bus ___ suddenly, and everyone fell forward.', cevap: ['stopped'],
        tani: { stoped: 'Biçim doğru. Yazımda ünsüz ikizlenir: {stopped}.' },
        tr: 'Dün otobüs aniden durdu ve herkes öne savruldu.', neden: '{stop} düzenli bir fiil. Tek ünlü + tek ünsüz: {p} ikizlenir.', ipucu: ['{stop} düzenli: {-ed} alır.', 'Son harf ikizlenir: {pp}.'] },
      { id: 'n8', tur: 'sec', dinle: 'Did you enjoy the film?', durum: 'Salondan çıkarken biri bunu soruyor. Ne öğrenmek istiyor?', secenekTr: true,
        secenek: ['Az önce biten filmi beğenip beğenmediğini.', ['Film izlemeyi genelde sevip sevmediğini.', 'O zaman {Do you enjoy films?} derdi.'], ['Filmin şu an hoşuna gidip gitmediğini.', 'Film sürerken {Are you enjoying the film?} denir. Burada film bitti.']],
        tr: 'Filmi beğendin mi?', neden: '{Did} soruyu geçmişe taşır: film bitti.', ipucu: ['Cümlenin ilk kelimesi zamanı söylüyor.', 'Film bitti mi, sürüyor mu?'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'gecmis', kok: 'go', durum: 'Nora hafta sonunu soruyor. Dağa çıktınız.', diyalog: [['Nora', 'How was your weekend?'], ['Sen', 'It was great. We ___ to the mountains.'], ['Nora', 'Lucky you!']], cevap: ['went'],
        tr: 'Harikaydı. Dağlara gittik.', neden: 'Hafta sonu kapandı: past simple. {go} → {went}.', ipucu: ['Nora {was} ile sordu. Cevap da geçmişte.'] },
      { id: 'o2', tur: 'yaz', zaman: 'gecmis', kok: 'go', fiil: 'you / go', durum: 'Deniz konsere gitmiş. Kiminle gittiğini sen sor.', diyalog: [['Deniz', 'I went to a concert last night.'], ['Sen', 'Really? Who ___ with?'], ['Deniz', 'With my cousin.']], cevap: ['did you go'],
        tr: 'Gerçekten mi? Kiminle gittin?', neden: '{did} soruyu kurar ve geçmişi taşır. Fiil yalın: {go}.', ipucu: ['{went} soruda hangi hâline döner?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem cümlesinden emin değil. Sen ne dersin?', diyalog: [['Kerem', '{I didn’t went} dedim. Geçmişi anlatıyorum, {went} doğru değil mi?', 'tr'], ['Mina', 'Bence geçmişi iki kez söylemişsin.', 'tr']],
        secenek: ['Mina haklı. Geçmişi {didn’t} taşıyor: {I didn’t go.}', ['Kerem haklı. Olay geçmişteyse fiil hep ikinci biçimde olur.', 'Bu yalnızca olumlu cümlede böyle. {did} gelince fiil yalın hâline döner.'], ['İkisi de değil. {I wasn’t go} olmalı.', '{go} bir eylem fiili. Olumsuzunu {wasn’t} değil {didn’t} kurar.']],
        tr: 'Gitmedim.', neden: 'Geçmiş bilgisi cümlede tek yerde durur. {did} varsa oradadır.', ipucu: ['{didn’t} kelimesinin içinde {did} var.'] },
      { id: 'o4', tur: 'uret', enAz: 3, durum: 'Nora sözü sana bıraktı. Dün yaşadığın küçük bir olayı sırayla anlat: ne oldu, sonra ne yaptın, nasıl bitti?', diyalog: [['Nora', 'I had a strange day yesterday. And you?'], ['Sen', '...']],
        olcut: ['Olayları sırayla dizdim.', 'En az iki kural dışı fiil kullandım.', 'Bir {didn’t} cümlem var ve fiili yalın.'], ornek: 'I went to the bakery in the morning, but I forgot my wallet. The baker smiled and gave me the bread. I didn’t pay until the evening!' },
      { id: 'o5', tur: 'sec', durum: 'Ece toplantıya yarım saat geç geldi.', diyalog: [['Sam', 'Why were you late?'], ['Ece', 'Sorry. I ___ the bus.']],
        secenek: ['missed', ['miss', 'Yalın biçim genel düzeni anlatır: “hep kaçırırım”. Bu, bugün olup biten tek bir olay.'], ['was miss', '{was} ile yalın fiil yan yana gelmez. Geçmişi fiil taşır.']],
        tr: 'Kusura bakmayın. Otobüsü kaçırdım.', neden: 'Bir kez oldu ve bitti. {miss} düzenli: {missed}.', ipucu: ['Sam’in sorusu {were} ile kuruldu.'] },
      { id: 'o6', tur: 'yaz', zaman: 'gecmis', kok: 'have', fiil: 'not / have', durum: 'Eve neden yürüdüğünü açıklıyorsun.', diyalog: [['Nora', 'Did you walk all the way home?'], ['Sen', 'Yes. I ___ any money with me.']], cevap: ['didn’t have', 'did not have'],
        tani: { 'had not': '{have} burada “sahip olmak” fiili. Günlük İngilizcede olumsuzu {didn’t} kurar: {didn’t have}.' },
        tr: 'Evet. Yanımda hiç para yoktu.', neden: '{have} de öteki fiiller gibi: {didn’t} + yalın fiil.', ipucu: ['{had} olumsuzda hangi hâline döner?'] },
      { id: 'o7', tur: 'diz', durum: 'Ev arkadaşın kapıyı soruyor.', tr: 'Kapıyı kapattım ama kilitlemedim.', parca: ['I closed', 'the door,', 'but', 'I didn’t', 'lock it.'], sahte: ['locked it.'],
        neden: 'Olumlu yarıda geçmiş fiilde ({closed}), olumsuz yarıda {didn’t} üstünde.', ipucu: ['{didn’t} yanına {lock} mu gelir, {locked} mı?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 5, durum: 'Dünü sabahtan akşama anlat. Önce bir dakika boyunca sesli anlat, sonra yaz. Yapmadığın bir şey de olsun.',
        olcut: ['Olaylar sırayla ilerliyor.', 'Fiillerim geçmişte ama {didn’t} yanındaki yalın.', '{was} veya {were} ile bir durum da anlattım.'], ornek: 'I got up at half past seven. I had tea and read the news. I took the bus to work. It was very crowded. I didn’t cook in the evening because I was tired.' },
      { id: 'z2', tur: 'uret', enAz: 4, gunluk: 'Bir şeyi ilk kez yaptığın günü anlat: ne zamandı, kiminleydin, ne oldu, nasıl hissettin?', kariyer: 'İşinde ters giden ama iyi biten bir günü anlat: ne oldu, ne yaptınız, sonuç ne oldu?',
        olcut: ['Zamanı belirttim ({in 2015, two years ago, last spring}).', 'Duyguyu {was/were} ile söyledim.', 'Anlatım baştan sona geçmişte kaldı.'], ornek: 'I swam in the sea for the first time when I was nine. My uncle held my hand. The water was cold. I was afraid, but I didn’t cry.' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Büyüklerinden biriyle geçmişi hakkında röportaj yapacaksın. Ona dört soru hazırla. En az biri {was/were} ile, ötekiler {did} ile olsun. Mümkünse gerçekten sor ve bir cevabı İngilizce yaz.',
        olcut: ['{did} sorularında fiil yalın.', '{was/were} sorusunda {did} yok.', 'Soruları sesli sordum.'], ornek: 'Where did you go to school? Did you walk there? What did you eat for lunch? Was your teacher strict? She said her school was very small.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir müze tabelası, ürün hikâyesi, oyun metni veya biyografide geçmişte üç fiil bul. Hangileri düzenli, hangileri kural dışı? Birini kendi cümlende kullan.',
        olcut: ['Üç gerçek fiil buldum.', 'Yalın hâllerini de yazdım.', 'Biriyle kendi hayatımdan bir cümle kurdum.'], ornek: 'She was born in 1920. She wrote twelve books. The family opened the first shop in 1954. My father opened a small shop, too.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'When ___ this photo?', secenek: ['did you take', ['did you took', 'Geçmişi {did} taşıyor. Fiil yalın kalır: {take}.'], ['you took', 'Soru için {did} öznenin önüne gelir.'], ['were you take', '{take} bir eylem fiili. Sorusunu {were} değil {did} kurar.']], tr: 'Bu fotoğrafı ne zaman çektin?', neden: '{did} + özne + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'gecmis', kok: 'study', cumle: 'I ___ for three hours last night.', cevap: ['studied'], tani: { studyed: 'Biçim doğru. Yazımda ünsüz + {y}, {-ied} olur: {studied}.' }, tr: 'Dün gece üç saat ders çalıştım.', neden: 'Süre uzun ama bitti. {study} → {studied}.' },
      { id: 'h3', tur: 'yaz', zaman: 'gecmis', kok: 'be', cumle: 'My parents ___ at work yesterday, so I cooked.', cevap: ['were'], tr: 'Dün annemle babam işteydi, ben de yemek yaptım.', neden: '{My parents} = {they}: {were}.' },
      { id: 'h4', tur: 'sec', cumle: 'The street was noisy, so I ___ the window.', secenek: ['shut', ['shutted', '{shut} kural dışı: üç biçimi de aynı, {-ed} almaz.'], ['was shut', '{was} fazla. Geçmişi fiil taşır.'], ['shuts', '{-s} şimdiki genel düzen içindir. Olay geçmişte.']], tr: 'Sokak gürültülüydü, ben de pencereyi kapattım.', neden: '{shut} geçmişte de {shut} kalır.' },
      { id: 'h5', tur: 'yaz', zaman: 'gecmis', kok: 'buy', fiil: 'you / buy', cumle: 'I love your hat! Where ___ it?', cevap: ['did you buy'], tr: 'Şapkana bayıldım! Nereden aldın?', neden: '{did} soruyu kurar, fiil yalın kalır: {buy}.' },
      { id: 'h6', tur: 'diz', tr: 'Film pek iyi değildi.', parca: ['The film', 'wasn’t', 'very good.'], sahte: ['didn’t'], neden: '“İyi değildi” bir durum: {be} fiili, {did} istemez.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'gecmis', kok: x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.', cevap: [x.v2], tr: x.z[1] + ' ' + kisi(x) + O.tr.gecmis(x.e, x.k.k) + '.', neden: neden(x) };
      },
      function () {
        var x = kur(), ucuncu = x.v3 !== x.v2;
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.',
          secenek: [x.v2, [x.e.f, 'Yalın biçim geçmişi göstermiyor. {' + x.z[0] + '} bitmiş bir zaman.'], [x.k.be === 'are' ? 'were ' + x.e.f : 'was ' + x.e.f, '{was/were} ile yalın fiil yan yana gelmez.'], ucuncu ? [x.v3, '{' + x.v3 + '} üçüncü biçim, yanında {have/has} ister.'] : ['did ' + x.v2, 'Geçmiş iki kez söylenmiş. Olumlu cümlede {did} gerekmez.']],
          tr: x.z[1] + ' ' + kisi(x) + O.tr.gecmis(x.e, x.k.k) + '.', neden: neden(x) };
      },
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'gecmis', kok: x.e.f, fiil: 'not / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.', cevap: ['didn’t ' + x.e.f], tr: x.z[1] + ' ' + kisi(x) + O.tr.gecmisDegil(x.e, x.k.k) + '.', neden: 'Geçmişi {didn’t} taşır, fiil bütün kişilerde yalın kalır: {' + x.e.f + '}.' };
      }
    ]
  });
})();
