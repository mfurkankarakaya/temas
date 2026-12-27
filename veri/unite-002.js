/* Ünite 2: Present simple */
(function () {
  'use strict';
  var T = window.Temas, O = T.veri.ortak, R = T.rastgele;

  function kur() { var k = R.sec(O.kisiler), e = O.eylem(); return { k: k, e: e, s: T.dil.ekS(e.f), ing: T.dil.ing(e.f), dogru: k.uc ? T.dil.ekS(e.f) : e.f, ters: k.uc ? e.f : T.dil.ekS(e.f), z: R.sec(O.siklik) }; }
  function neden(x) { return '{' + x.z[0] + '} düzenli tekrarı gösterir. ' + (x.k.uc ? '{' + x.k.en + '} = {he/she}, bu yüzden fiil {-s} alır.' : '{' + x.k.en + '} ile fiil yalın kalır.'); }

  T.unite({
    no: 2,
    slogan: 'Bir an değil, bir düzen',
    kesif: {
      tur: 'hafta',
      giris: 'Günlere dokun: bu kişi hangi günler yüzüyor? Sonra kişiyi değiştir ve fiile bak.',
      kisiler: [['I', false, 'Ben'], ['Emre', true, 'Emre'], ['My friends', false, 'Arkadaşlarım']],
      fiil: 'swim',
      sonuc: 'Kaç gün seçersen seç cümle “şu an”ı anlatmadı; bir düzen anlattı. Fiilde değişen tek şey, {he/she/it} için gelen {-s} oldu.'
    },
    ogren: {
      sezdir: 'Her sabah uğradığın kahveciye giriyorsun. Sen konuşmadan bardağı hazırlıyor: {You always drink tea.} Elinde henüz çay yok. Adam şu anı değil, senin düzenini anlatıyor.',
      mantik: [
        'Adı {present simple}. Tekrar eden, genelde doğru olan veya uzun süre değişmeyen şeyleri anlatır.',
        'Fiil yalın durur. Yalnızca {he/she/it} ile {-s} alır. Soruda ve olumsuzda bu {-s} bilgisini {does} taşır, fiil yeniden yalın kalır.'
      ],
      kurulum: [
        ['Olumlu', 'I work. / She works. / They work.', '-s yalnızca he/she/it ile'],
        ['Olumsuz', 'I don’t work. / She doesn’t work. / They don’t work.', 'doesn’t varken fiil -s almaz'],
        ['Soru', 'Do you work? / Does she work? / Where do they work?', 'do/does öznenin önünde']
      ],
      kullanim: [
        { ad: 'Alışkanlık ve sıklık', ac: 'always, usually, often, sometimes, never fiilden önce gelir. every day, twice a week gibi ifadeler çoğunlukla sona gelir.', gunluk: [['I usually walk to the shop.', 'Dükkâna genelde yürüyerek giderim.'], ['My aunt calls us every Sunday.', 'Teyzem her pazar bizi arar.']], kariyer: [['We meet twice a week.', 'Haftada iki kez toplanırız.'], ['He never misses a deadline.', 'Teslim tarihini hiç kaçırmaz.']] },
        { ad: 'Genel doğrular', ac: 'Bugüne özel değil, hep böyle.', gunluk: [['Plants need light.', 'Bitkilerin ışığa ihtiyacı vardır.'], ['Ice melts in the sun.', 'Buz güneşte erir.']], kariyer: [['This machine uses a lot of power.', 'Bu makine çok elektrik harcar.'], ['Sound travels faster in water than in air.', 'Ses suda havadakinden hızlı yayılır.']] },
        { ad: 'Meslek ve kalıcı durum', ac: '{What do you do?} “Ne iş yaparsın?” demektir.', gunluk: [['My cousins live by the sea.', 'Kuzenlerim deniz kenarında yaşar.']], kariyer: [['What do you do? I teach maths.', 'Ne iş yaparsın? Matematik öğretmeniyim.']] },
        { ad: 'Söyleyerek yapılan işler', ac: 'Söz vermek, özür dilemek, önermek: cümleyi söylediğin anda iş yapılmış olur. {I’m promising} denmez.', gunluk: [['I promise I’ll be careful.', 'Söz veriyorum, dikkatli olacağım.']], kariyer: [['I suggest a short break.', 'Kısa bir ara öneriyorum.']] }
      ],
      yazim: [
        ['wash → washes, watch → watches, go → goes, do → does', '-s, -sh, -ch, -x ve -o ile bitenler -es alır.'],
        ['study → studies, carry → carries', 'Ünsüz + y varsa -y, -ies olur. play → plays değişmez.'],
        ['have → has', 'Tek başına ezberlemeye değer.']
      ],
      tuzaklar: [
        { yanlis: 'My brother work here.', dogru: 'My brother works here.', neden: 'Türkçede üçüncü kişi eksizdir: “çalışır”. İngilizcede tam tersi: yalnızca üçüncü tekil kişi ek alır.' },
        { yanlis: 'Does she works here?', dogru: 'Does she work here?', neden: '{-s} cümlede bir kez görünür. {does} onu üstüne aldıysa fiil bırakır.' },
        { yanlis: 'I am agree with you.', dogru: 'I agree with you.', neden: '“Katılıyorum” kelimesindeki “-yorum” {am} dedirtiyor. {agree} başlı başına bir fiildir, yanına {am} istemez.' },
        { yanlis: 'I am go to work by bus.', dogru: 'I go to work by bus.', neden: '{am} yalnızca {-ing} alan fiille veya isim ve sıfatla gelir: {I am going}, {I am tired}.' },
        { yanlis: 'What means this word?', dogru: 'What does this word mean?', neden: '“Bu kelime ne demek?” sırası İngilizceye taşınmaz. Soruyu {does} kurar, fiil sona kalır.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'My neighbour plays the drums.', durum: 'Yeni evini soran arkadaşın bunu duyuyor. Ne öğrendi?', secenekTr: true,
        secenek: ['Komşun davul çalan biri.', ['Komşun şu anda davul çalıyor.', '{is playing} olurdu. {plays} kişinin genel hâlini anlatır; şu an sessiz olabilir.'], ['Komşun davul çalmayı bıraktı.', '{plays} hâlâ geçerli olan bir düzeni anlatır.']],
        tr: 'Komşum davul çalar.', neden: 'Cümle o anki sesi değil, komşunun nasıl biri olduğunu anlatıyor. Genel bilgi yalın fiille gelir: {plays}.', ipucu: ['Fiilde {-ing} duydun mu?', '{plays} “şu an”ı değil, düzeni anlatır.'] },
      { id: 'n2', tur: 'diz', durum: 'Türkçede “çalışıyor” dediğimiz yerde meslek anlatıyoruz. İngilizcesini kur.', tr: 'Ablam hastanede çalışıyor. (Mesleği bu.)', parca: ['My sister', 'works', 'in a hospital.'], sahte: ['is', 'work'],
        neden: 'Türkçedeki “-yor” burada meslek bildiriyor. İngilizcede meslek genel düzendir: {works}.', ipucu: ['Şu anda ne yaptığı değil, ne iş yaptığı söyleniyor.', '{My sister} = {she}. Fiilin ek alan biçimini seç.'] },
      { id: 'n3', tur: 'sec', durum: 'Kapıdaki çalışma saatlerini okuyorsun.', cumle: 'The shop ___ at nine on weekdays.',
        secenek: ['opens', ['open', '{The shop} = {it}. Fiil {-s} ister.'], ['is opening', 'Bu, tek bir açılışı anlatırdı. Burada her hafta içi tekrar eden bir saat var.']],
        tr: 'Dükkân hafta içi dokuzda açılır.', neden: '{on weekdays} tekrar eden bir düzeni gösterir.', ipucu: ['{on weekdays} bir kez mi, hep mi?', '{shop} yerine {it} koy.'] },
      { id: 'n4', tur: 'yaz', zaman: 'genis', kok: 'drink', fiil: 'not / drink', durum: 'Mina geç saatte kahve içerse uyuyamıyor.', cumle: 'Mina ___ coffee after five.', cevap: ['doesn’t drink', 'does not drink', 'never drinks'],
        tr: 'Mina beşten sonra kahve içmez.', neden: 'Bu bir kural, alışkanlık. {she} için olumsuz: {doesn’t} + yalın fiil.', ipucu: ['Olumsuzda {do} mu, {does} mu? Özne {Mina}.', '{doesn’t} geldikten sonra fiile ek gelmez.'] },
      { id: 'n5', tur: 'diz', durum: 'Yolculukta yanındaki kişiyle tanışıyorsun.', tr: 'Nerede yaşıyorsun?', parca: ['Where', 'do', 'you', 'live?'], sahte: ['does'],
        neden: 'Kalıcı bir durum soruluyor. {you} ile {do} gelir.', ipucu: ['Soru kelimesi başta.', '{do} öznenin önünde, fiil sonda.'] },
      { id: 'n6', tur: 'sec', durum: 'Duraktasın, şoföre soruyorsun.', cumle: 'Excuse me, does this bus ___ to the centre?',
        secenek: ['go', ['goes', '{-s} bilgisini {does} taşıyor. İkinci kez eklenmez.'], ['going', '{does} ile {-ing} birlikte gelmez.']],
        tr: 'Pardon, bu otobüs merkeze gider mi?', neden: 'Soruyu {does} kurdu, {-s} ekini de üstüne aldı. Fiile taşıyacak bir şey kalmadı: {go}.', ipucu: ['Cümlede {does} zaten var.', '{does} + özne + yalın fiil.'] },
      { id: 'n7', tur: 'yaz', zaman: 'genis', kok: 'study', durum: 'Kerem’in haftalık programına bakıyorsun.', cumle: 'Kerem ___ English on Mondays.', cevap: ['studies'],
        tani: { studys: '{-s} gerektiğini gördün. Yazımda ünsüz + {y}, {-ies} olur: {studies}.', studyes: '{-s} gerektiğini gördün. Yazımda ünsüz + {y}, {-ies} olur: {studies}.' },
        tr: 'Kerem pazartesileri İngilizce çalışır.', neden: '{on Mondays} = her pazartesi. {study} → {studies}.', ipucu: ['{on Mondays} tekrarı gösteriyor.', '{study}: {y}’den önce ünsüz var. {y} gider, {-ies} gelir.'] },
      { id: 'n8', tur: 'sec', dinle: 'What do you do?', durum: 'Bir davette yeni tanıştığın kişi bunu soruyor. Ne öğrenmek istiyor?', secenekTr: true,
        secenek: ['Mesleğini.', ['Şu anda ne yaptığını.', 'O zaman {What are you doing?} derdi.'], ['Nasıl olduğunu.', 'O zaman {How are you?} derdi.']],
        tr: 'Ne iş yaparsın?', neden: 'İlk {do} soruyu kurar, ikinci {do} “yapmak” fiilidir. Genelde yaptığın şey: mesleğin.', ipucu: ['Cümlede {-ing} yok. Demek ki genel bir şey soruluyor.', 'İnsan genelde ne yapar? İşini.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'genis', kok: 'design', durum: 'Nora ailenden söz açtı.', diyalog: [['Nora', 'What does your brother do?'], ['Sen', 'He ___ mobile games.'], ['Nora', 'That sounds fun!']], cevap: ['designs', 'makes', 'develops'],
        tr: 'Mobil oyun tasarlar.', neden: 'Meslek genel düzendir, özne {he}: {designs}.', ipucu: ['Nora mesleği soruyor. Özne {he}.'] },
      { id: 'o2', tur: 'yaz', zaman: 'genis', kok: 'visit', fiil: 'you / visit', durum: 'Deniz’in ailesi başka şehirde. Soruyu sen kur.', diyalog: [['Deniz', 'My family lives in Antalya.'], ['Sen', 'How often ___ them?'], ['Deniz', 'Two or three times a year.']], cevap: ['do you visit'],
        tr: 'Onları ne sıklıkta ziyaret ediyorsun?', neden: 'Tek bir ziyareti değil, ne sıklıkta gittiğini soruyorsun. Düzenin sorusunu {you} ile {do} kurar.', ipucu: ['Deniz’in cevabı bir sıklık. Soru {do} ile kurulur.'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Toplantıdan çıktınız. Kerem az önce söylediği cümleden emin değil. Sen ne dersin?',
        diyalog: [['Kerem', '{I am agree with you} dedim. Sence olmuş mu?', 'tr'], ['Mina', 'Bence {am} fazlalık yapıyor.', 'tr']],
        secenek: ['Mina haklı: {I agree with you.} {agree} zaten fiil.', ['Kerem haklı: “katılıyorum” dediğimize göre {am} gerekir.', 'Türkçedeki “-yorum” burada yanıltıyor. {am} yalnızca {-ing}, isim veya sıfatla gelir.'], ['İkisi de değil: {I’m agreeing with you} olmalı.', 'Söylediğin anda katılmış oluyorsun. Bu tür fiiller yalın kullanılır.']],
        tr: 'Sana katılıyorum.', neden: '{agree}, {promise}, {suggest} gibi fiillerde cümleyi söylemek işin kendisidir. Yalın biçim yeter.', ipucu: ['{agree} isim mi, sıfat mı, fiil mi?'] },
      { id: 'o4', tur: 'uret', kontrol: 'genis', enAz: 2, durum: 'Nora günlük düzeninden söz etti. Sen de kendininkini anlat ve genişlet: ne sıklıkta, neden? Yapmadığın bir şey de ekle.',
        diyalog: [['Nora', 'I get up early.'], ['Sen', '...']],
        olcut: ['Bir sıklık ifadesi kullandım ({usually, every day, never}).', '{don’t} ile bir cümle kurdum.', 'Nora’ya bir soru da sordum.'], ornek: 'I usually get up at seven because I like quiet mornings. I don’t eat breakfast at home. What time do you start work?' },
      { id: 'o5', tur: 'sec', durum: 'Ece sana bir sır verdi.', diyalog: [['Ece', 'Please don’t tell anyone.'], ['Sen', 'I won’t. I ___.']],
        secenek: ['promise', ['am promising', 'Söz verme, sen söylediğin anda tamamlanır. Süren bir iş değildir.'], ['promises', '{I} ile fiil {-s} almaz.']],
        tr: 'Söylemem. Söz veriyorum.', neden: 'Cümleyi söylemek sözün kendisidir. Bu yüzden yalın biçim.', ipucu: ['“Söz veriyorum” dediğinde iş biter mi, sürer mi?'] },
      { id: 'o6', tur: 'yaz', zaman: 'genis', kok: 'mean', fiil: 'this sign / mean', durum: 'Bir müzede anlamadığın bir işaret var. Görevliye sor.', diyalog: [['Sen', 'Excuse me, what ___?'], ['Görevli', 'It means you can’t take photos here.']], cevap: ['does this sign mean'],
        tani: { 'means this sign': 'Bu, Türkçedeki sıraya yakın. İngilizcede soruyu {does} kurar ve fiil sona kalır.', 'this sign means': 'Bu düz cümle sırası. Soru için {does} öznenin önüne gelir.', 'does this sign means': '{-s} bilgisini {does} taşıyor. Fiil yalın kalır: {mean}.', 'is this sign mean': '{mean} bir fiil. Sorusu {is} ile değil {does} ile kurulur.' },
        tr: 'Pardon, bu işaret ne anlama geliyor?', neden: 'Soruyu {does} kurar ve {-s} ekini de üstüne alır. Bu yüzden fiil sonda yalın kalır: {mean}.', ipucu: ['Görevlinin {It means} deyişi fiili veriyor. Soruda {-s} nereye gider?'] },
      { id: 'o7', tur: 'diz', durum: 'Elif’in çalışma ilkesini anlatıyorsun.', tr: 'Elif hafta sonu asla çalışmaz.', parca: ['Elif', 'never', 'works', 'at weekends.'], sahte: ['doesn’t', 'work'],
        neden: '{never} zaten olumsuz anlam taşır, yanına {doesn’t} gelmez. {Elif} = {she}: {works}.', ipucu: ['Olumsuzluğu {never} tek başına veriyor.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', kontrol: 'genis', enAz: 4, gunluk: 'Yakınından birinin sıradan bir gününü anlat. Kişi {he} veya {she} olsun: ne zaman kalkar, ne yapar, ne yapmaz?', kariyer: 'Birlikte çalıştığın birinin iş düzenini anlat. Kişi {he} veya {she} olsun: ne iş yapar, ne sıklıkta, ne yapmaz?',
        olcut: ['Olumlu cümlelerde fiiller {-s} aldı.', 'Bir {doesn’t} cümlesi var ve fiili yalın.', 'En az iki sıklık ifadesi kullandım.'], ornek: 'My grandfather gets up at six every day. He makes tea and listens to the radio. He doesn’t watch TV. He often visits his old friends.' },
      { id: 'z2', tur: 'uret', kontrol: 'genis', enAz: 3, durum: 'Uçakta yanında oturan kişiyle tanışıyorsun. Kendini önce sesli tanıt, sonra yaz. Sonuna ona iki soru ekle.',
        olcut: ['Ne iş yaptığımı söyledim.', 'İki soruyu {do} ile kurdum.', 'Sesli söylerken durduğum yeri bir kez daha denedim.'], ornek: 'I live in a small town and I work in a school. I like cooking. What do you do? Do you travel often?' },
      { id: 'z3', tur: 'uret', kontrol: 'genis', enAz: 2, durum: 'Çevrendeki gerçek İngilizceyi avla. Bir ürün kutusu, uygulama açıklaması veya kullanım kılavuzunda {contains, keeps, works, helps} gibi {-s} almış iki fiil bul. Cümleleri yaz ve neden {-s} aldıklarını düşün.',
        olcut: ['İki gerçek cümle veya ifade buldum.', 'Gizli özneyi söyledim ({it}, {this product}).', 'Aynı fiille kendi cümlemi kurdum.'], ornek: 'Contains milk → It contains milk. This app works offline. My old radio works well too.' },
      { id: 'z4', tur: 'uret', kontrol: 'genis', enAz: 3, gunluk: 'Bir arkadaşın iyi uyuyamıyor. Ona iki öneri yap ve bir söz ver. {I suggest}, {I think}, {I promise} işine yarayabilir.', kariyer: 'Ekibin toplantıları çok uzuyor. İki öneri yap ve bir söz ver. {I suggest}, {I think}, {I promise} işine yarayabilir.',
        olcut: ['Önerilerim somut.', '{I promise} veya {I suggest} yalın kullanıldı.', 'Bir kez bakmadan söyledim.'], ornek: 'I suggest a short walk in the evening. I think you drink too much coffee. I promise I’ll walk with you.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'My phone ___ very slowly.', secenek: ['charges', ['charge', '{My phone} = {it}. Fiil {-s} ister.'], ['is charge', '{is} ile yalın fiil yan yana gelmez.'], ['charging', '{-ing} tek başına yüklem olmaz.']], tr: 'Telefonum çok yavaş şarj olur.', neden: 'Telefonun genel özelliği anlatılıyor.' },
      { id: 'h2', tur: 'yaz', zaman: 'genis', kok: 'have', cumle: 'Our flat ___ two balconies.', cevap: ['has', 'has got'], tani: { haves: '{-s} gerektiğini gördün. {have} kural dışıdır: {has}.', have: 'Özne {it} grubunda. {have}, {has} olur.' }, tr: 'Dairemizin iki balkonu var.', neden: '{Our flat} = {it}: {has}.' },
      { id: 'h3', tur: 'sec', cumle: '___ your parents speak English?', secenek: ['Do', ['Does', '{your parents} = {they}. {they} ile {do} gelir.'], ['Are', '{speak} yalın bir fiil. Sorusunu {are} değil {do} kurar.'], ['Is', '{speak} yalın bir fiil. Sorusunu {is} değil {do} kurar.']], tr: 'Annenle baban İngilizce konuşur mu?', neden: 'Genel bir yetenek soruluyor, özne çoğul: {Do}.' },
      { id: 'h4', tur: 'yaz', zaman: 'genis', kok: 'carry', cumle: 'This ferry ___ cars and people.', cevap: ['carries'], tani: { carrys: 'Yazımda ünsüz + {y}, {-ies} olur: {carries}.' }, tr: 'Bu feribot araba ve insan taşır.', neden: '{carry} → {carries}.' },
      { id: 'h5', tur: 'sec', cumle: 'He ___ meat, so let’s make a salad.', secenek: ['doesn’t eat', ['don’t eat', '{he} ile {doesn’t} gelir.'], ['doesn’t eats', '{-s} bilgisini {doesn’t} taşıyor.'], ['isn’t eat', '{eat} fiilinin olumsuzu {doesn’t} ile kurulur.']], tr: 'Et yemez, o yüzden salata yapalım.', neden: 'Genel bir tercih: {doesn’t} + yalın fiil.' },
      { id: 'h6', tur: 'diz', tr: 'Tren ne zaman kalkar?', parca: ['What time', 'does', 'the train', 'leave?'], sahte: ['leaves?'], neden: '{does} soruyu kurar ve {-s} bilgisini taşır. Fiil yalın: {leave}.' }
    ],

    uret: [
      function () {
        var x = kur();
        return { tur: 'yaz', zaman: 'genis', kok: x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.', cevap: [x.dogru], tr: x.z[1] + ' ' + (x.k.k ? '' : (x.k.trK || x.k.tr) + ' ') + O.tr.genel(x.e, x.k.k) + '.', neden: neden(x) };
      },
      function () {
        var x = kur();
        return { tur: 'sec', cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.',
          secenek: [x.dogru, [x.ters, x.k.uc ? '{he/she/it} ile fiil {-s} ister.' : '{-s} yalnızca {he/she/it} ile gelir.'], [x.k.be + ' ' + x.e.f, '{am/is/are} ile yalın fiil yan yana gelmez.'], [x.ing, '{-ing} tek başına yüklem olmaz.']],
          tr: x.z[1] + ' ' + (x.k.k ? '' : (x.k.trK || x.k.tr) + ' ') + O.tr.genel(x.e, x.k.k) + '.', neden: neden(x) };
      },
      function () {
        var x = kur(), y = x.k.uc ? 'doesn’t' : 'don’t';
        return { tur: 'yaz', zaman: 'genis', kok: x.e.f, fiil: 'not / ' + x.e.f, cumle: x.k.en + ' ___ ' + x.e.son + ' ' + x.z[0] + '.', cevap: [y + ' ' + x.e.f], tr: x.z[1] + ' ' + (x.k.k ? '' : (x.k.trK || x.k.tr) + ' ') + O.tr.genelDegil(x.e, x.k.k) + '.', neden: '{' + x.k.en + '} ile olumsuz {' + y + '} + yalın fiildir.' };
      }
    ]
  });
})();
