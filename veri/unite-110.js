/* Ünite 110: Kelime sırası 2 (always, also, probably, never, both, all: cümle ortasındaki zarf) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var ORTA = {
    gunluk: [['She ', 'always drinks', 'drinks always', 'Tek fiil varsa zarf onun önünde: {always drinks}.', 'is always drink', '{drink} kendi başına fiil, {is} istemez: {always drinks}.', ' tea at breakfast.', 'Kahvaltıda hep çay içer.'], ['They ', 'are always', 'do always', '{late} sıfat, {do} değil {be} ister: {are always}.', 'always be', 'Özneye uyan biçim {are}, zarf arkasında: {are always}.', ' late for dinner.', 'Akşam yemeğine hep geç kalırlar.'], ['I ', 'have never seen', 'have seen never', 'İki fiil varsa zarf birincinin arkasında: {have never seen}.', 'have not never seen', '{never} zaten olumsuz, {not} fazla: {have never seen}.', ' snow in April.', 'Nisanda hiç kar görmedim.'], ['He ', 'can also swim', 'also cans swim', '{can} hiç {-s} almaz, zarf arkasında: {can also swim}.', 'can also swims', '{can} arkasında fiil yalın: {can also swim}.', ', but he hates water.', 'Yüzmeyi de bilir ama sudan nefret eder.']],
    kariyer: [['We ', 'usually eat', 'eat usually', 'Tek fiil varsa zarf onun önünde: {usually eat}.', 'are usually eat', '{eat} kendi başına fiil, {are} istemez: {usually eat}.', ' lunch in the garden.', 'Öğle yemeğini genelde bahçede yeriz.'], ['The office ', 'is often', 'does often', '{empty} sıfat, {do} değil {be} ister: {is often}.', 'often be', 'Özneye uyan biçim {is}, zarf arkasında: {is often}.', ' empty on Fridays.', 'Ofis cumaları sık sık boş olur.'], ['The parcel ', 'will probably arrive', 'probably arrive', 'Yarından söz ediyorsun, {will} de gerekir: {will probably arrive}.', 'will probably arrives', '{will} arkasında fiil yalın: {will probably arrive}.', ' tomorrow.', 'Paket büyük olasılıkla yarın gelir.'], ['I ', 'have already sent', 'already have send', '{have} yanında üçüncü biçim: {sent}. Zarf arada: {have already sent}.', 'have sended already', 'Düzensiz fiil: {send, sent, sent}. Zarf arada durur.', ' the email.', 'E-postayı çoktan gönderdim.']]
  };
  /* [cümle, kök zarf, cevap, sapma, neden, cümle başı, devam, TR] zarfı yerine koy */
  var KOY = [['He’s tired.', 'never', 'is never', 'never is', '{be} varsa zarf arkasında: {is never}.', 'He ', ' tired.', 'O hiç yorulmaz.'], ['She drives to work.', 'usually', 'usually drives', 'drives usually', 'Tek fiil: zarf önünde: {usually drives}.', 'She ', ' to work.', 'İşe genelde arabayla gider.'], ['We were hungry.', 'both', 'were both', 'both were', '{be} varsa {both} arkasında: {were both}.', 'We ', ' hungry.', 'İkimiz de açtık.'], ['They’ve finished.', 'nearly', 'have nearly finished', 'have finished nearly', 'İki fiil: zarf birincinin arkasında: {have nearly finished}.', 'They ', '.', 'Neredeyse bitirdiler.'], ['I remember his name.', 'never', 'never remember', 'remember never', 'Tek fiil: zarf önünde: {never remember}.', 'I ', ' his name.', 'Adını hiç hatırlamam.'], ['You can call me.', 'always', 'can always call', 'can call always', 'İki fiil: zarf birincinin arkasında: {can always call}.', 'You ', ' me.', 'Beni her zaman arayabilirsin.']];
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] probably + olumsuz, kısa cevap, all */
  var OLUMSUZ = [['I ', 'probably won’t', 'probably didn’t', '{come} daha olmadı, gelecek: {probably won’t}.', 'probably not will', 'Olumsuzu {won’t} taşır: {probably won’t}.', ' come. I’m really tired.', 'Büyük olasılıkla gelmem. Çok yorgunum.'], ['She ', 'probably doesn’t', 'probably not', 'Yanında yalın fiil var, olumsuzu {doesn’t} taşır.', 'probably isn’t', '{know} bir fiil, {isn’t} değil {doesn’t} ister.', ' know about it.', 'Büyük olasılıkla bundan haberi yok.'], ['My brothers ', 'are all', 'all is', '{My brothers} çoğul: {are}. {all} arkasında: {are all}.', 'are every', '“Hepsi” {all}. {every} arkasına isim ister.', ' taller than me.', 'Kardeşlerimin hepsi benden uzun.'], ['We ', 'all laughed', 'laughed all', 'Tek fiil: {all} önünde: {We all laughed}.', 'every laughed', '“Hepimiz” {we all}. {every} arkasına isim ister.', ' when the cake fell.', 'Pasta düşünce hepimiz güldük.'], ['“Is he late?” “Yes, he ', 'always is', 'always be', 'Özneye uyan biçim {is}. Kısa cevapta zarf önde: {always is}.', 'always does', 'Soru {is} ile: kısa cevap da {is}.', '.”', '“Geç mi kaldı?” “Evet, hep öyledir.”']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 110,
    slogan: 'Zarf cümlenin ortasına sızar',
    kesif: {
      tur: 'sinif',
      giris: 'Zarf cümlenin ortasını sever, ama tam nereyi? Fiile bak: tek bir asıl fiil mi var, yoksa {be} ya da bir yardımcı mı? Zarf hangi tarafa sızar?',
      soru: 'Zarf fiilin neresinde?',
      etiketler: [['once', 'Önünde'], ['sonra', 'Arkasında']],
      maddeler: [
        { f: 'She drinks tea. + always', tr: 'Hep çay içer.', k: 'once', cumle: 'She always drinks tea.', ipucu: 'Tek bir asıl fiil: drinks.' },
        { f: 'She’s late. + always', tr: 'Hep geç kalır.', k: 'sonra', cumle: 'She’s always late.', ipucu: 'Fiil be ailesinden.' },
        { f: 'I’ve eaten there. + never', tr: 'Orada hiç yemedim.', k: 'sonra', cumle: 'I’ve never eaten there.', ipucu: 'İki fiil var: have ve eaten.' },
        { f: 'He forgets my name. + often', tr: 'Adımı sık sık unutur.', k: 'once', cumle: 'He often forgets my name.', ipucu: 'Tek bir asıl fiil: forgets.' },
        { f: 'They can win. + still', tr: 'Hâlâ kazanabilirler.', k: 'sonra', cumle: 'They can still win.', ipucu: 'Önde bir yardımcı var: can.' },
        { f: 'We walked home. + all', tr: 'Hepimiz eve yürüdük.', k: 'once', cumle: 'We all walked home.', ipucu: 'Tek bir asıl fiil: walked.' }
      ],
      sonuc: 'Tek asıl fiil varsa zarf **önünde**: {always drinks}. {be} ya da bir yardımcı varsa **arkasında**: {is always, have never eaten, can still win}. {all} ve {both} da aynı kurala uyar.'
    },
    ogren: {
      sezdir: '“Hep geç kalırsın” cümlesinde “hep” nerede dursa olur: “Geç kalırsın hep.” İngilizcede {always, never, also, probably} gibi kelimelerin sabit bir koltuğu var: cümlenin ortası. Koltuğun yerini fiil söyler. Doğru oturunca kimse fark etmez, yanlış oturunca herkes döner bakar.',
      mantik: [
        'Tek asıl fiil: zarf önünde: {I usually wake up early.} {be}: zarf arkasında: {I’m never late.} İki fiil: birincinin arkasında: {I’ve already eaten. She can also cook. It’ll probably rain.} Olumsuzda {probably} öne geçer: {I probably won’t go}.',
        '{all} ve {both} da aynı yerde: {We’re all tired. They both speak French.} Kısa cevapta fiil sonda, zarf önünde: {He’s always late. / Yes, he always is.} {too} ve {as well} ise ortayı sevmez, sona gider: {She can cook, too}.'
      ],
      kurulum: [
        ['Tek fiil', 'She often forgets her keys.', 'özne + zarf + fiil'],
        ['be', 'They’re never on time.', 'am / is / are / was / were + zarf'],
        ['Yardımcı', 'I’ve never been to Kars.', 'have / can / will + zarf + fiil'],
        ['Olumsuz + probably', 'He probably won’t come.', 'probably + won’t / doesn’t / isn’t'],
        ['all, both', 'We both like fish. We’re all here.', 'zarflarla aynı yer']
      ],
      kullanim: [
        { ad: 'Ne sıklıkta?', ac: '{always, usually, often, sometimes, never}.', gunluk: [['I never eat before eleven.', 'On birden önce asla yemem.']], kariyer: [['We usually have lunch at one.', 'Genelde birde öğle yemeği yeriz.'], ['The boss is rarely angry.', 'Patron nadiren kızar.']] },
        { ad: 'Dahası', ac: '{also} ortada, {too} ve {as well} sonda.', gunluk: [['He sings, and he also dances.', 'Şarkı söyler, dans da eder.']], kariyer: [['She also speaks Arabic.', 'Arapça da konuşur.']] },
        { ad: 'Kesinlik', ac: 'Ne kadar emin olduğunu söylersin. Olumluda {will}’den sonra, olumsuzda {won’t}’tan önce durur.', gunluk: [['It’ll definitely rain.', 'Kesin yağmur yağar.']], kariyer: [['The train will probably be late.', 'Tren büyük olasılıkla gecikir.']] },
        { ad: 'Hepimiz, ikisi de', ac: '{all, both}: isimden değil fiilden önce.', gunluk: [['We all had the same idea.', 'Hepimiz aynı şeyi düşünmüşüz.']], kariyer: [['They’re both on holiday.', 'İkisi de tatilde.']] },
        { ad: 'Kısa cevap', ac: 'Fiil sonda, zarf önünde.', gunluk: [['“Is it cold?” “It always is.”', '“Soğuk mu?” “Hep öyledir.”']], kariyer: [['“Do they pay?” “They usually do.”', '“Öderler mi?” “Genelde öderler.”']] }
      ],
      yazim: [
        ['It’ll probably rain.', 'Zarf kısaltmanın arkasına sızar: it’ll probably, I’ve never, she’s always.'],
        ['probably', 'Yazılışı: prob-ab-ly. Hızlı konuşmada “prabli” gibi duyulur.']
      ],
      tuzaklar: [
        { yanlis: 'I drink always tea.', dogru: 'I always drink tea.', neden: 'Zarf fiil ile nesnenin arasına giremez. Tek fiilde koltuğu fiilin önüdür.' },
        { yanlis: 'She always is late.', dogru: 'She’s always late.', neden: 'Düz cümlede {be} öne geçer, zarf arkasına. {She always is} yalnızca vurguda ya da kısa cevapta duyulur.' },
        { yanlis: 'I have never not seen it.', dogru: 'I’ve never seen it.', neden: '“Hiç görmedim”de iki olumsuz var, İngilizcede bir tane yeter: {never}.' },
        { yanlis: 'We every are ready.', dogru: 'We’re all ready.', neden: '“Hepimiz” {every} değil {all}. {be} varsa onun arkasında durur.' },
        { yanlis: 'I also am tired.', dogru: 'I’m also tired.', neden: '“Ben de yorgunum”da “de” öznenin yanında. İngilizcede {be} araya girer: {I’m also}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'She’s never late, but she’s always hungry.', durum: 'Ece yeni oda arkadaşını anlatıyor. Nasıl biriymiş?', secenekTr: true,
        secenek: ['Hiç geç kalmaz ama hep açtır.', ['Hep geç kalır ama hiç acıkmaz.', '{never}: hiç, {always}: her zaman. İkisi yer değiştirmiş.'], ['Hiç geç kalmaz ve hiç acıkmaz.', '{always hungry}: hep aç. İkinci zarf {never} değil.']],
        tr: 'Hiç geç kalmaz ama hep açtır.', neden: 'Sıklık bildiren kelimeler {be} fiilinin arkasına geçer. Başka bir fiil olsaydı önünde dururlardı.', ipucu: ['İki yarıda iki ayrı zarf var.', '{but} iki zıt şeyi bağlıyor.'] },
      { id: 'n2', tur: 'sec', durum: 'Kahvaltı sofrası, dede. Çay termosunu elinden bırakmıyor.', cumle: 'He ___ tea for breakfast.',
        secenek: ['always has', ['has always', 'Burada {has} tek ve asıl fiil: “içer”. Zarf önünde: {always has}.'], ['is always have', '{have} kendi başına fiil, {is} istemez: {always has}.']],
        tr: 'Kahvaltıda hep çay içer.', neden: 'Tek asıl fiil {has}: zarf önüne sızar, {always has}.', ipucu: ['Kaç fiil var? {has} burada “içmek”.', 'Tek fiilde zarf önünde oturur.'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'never', fiil: 'never / have / be', durum: 'Mina haritada Van’ı gösteriyor, gözleri parlıyor. Oraya bu yaz ilk kez gidecek.', cumle: 'I ___ to Van. I can’t wait!', cevap: ['have never been'],
        tani: { 'have been never': 'Zarf birinci fiilin arkasına sızar: {have never been}.', 'never have been': 'Zarf {have} kelimesinin arkasında: {have never been}.', 'have not never been': 'Bir olumsuz yeter: {have never been}.', 'have never be': '{have} yanında üçüncü biçim: {been}.', 'never been': '{have} de gerekir: {have never been}.' },
        tr: 'Van’a hiç gitmedim. Sabırsızlanıyorum!', neden: 'İki fiil: zarf ikisinin arasında, {have never been}.', ipucu: ['İki fiil var: {have} ve {be} kelimesinin üçüncü biçimi.', 'Zarf ikisinin arasına girer.'] },
      { id: 'n4', tur: 'diz', durum: 'Gökyüzü simsiyah, Kerem çamaşırları asıyor.', tr: 'Büyük olasılıkla yağmur yağacak.', parca: ['It', 'will', 'probably', 'rain.'], sahte: ['rains.', 'is'],
        neden: 'Yardımcı {will} varsa zarf onun arkasında: {will probably rain}.', ipucu: ['Önde bir yardımcı fiil var: hangisi?', 'Zarf birinci fiilin arkasına sızar.'] },
      { id: 'n5', tur: 'sec', durum: 'Üç kardeş kapıda, elleri çamurlu, yüzleri masum.', cumle: 'We ___ hungry, Mum!',
        secenek: ['are all', ['every are', '“Hepimiz” {all}. {every} arkasına isim ister: {every child}.'], ['are every', '{every} isimle gelir. “Hepimiz açız”: {are all}.']],
        tr: 'Hepimiz açız anne!', neden: '{all} de zarflar gibi {be} arkasında durur: {We’re all hungry}.', ipucu: ['“Hepimiz”: {every} mi, {all} mı?', '{be} varsa arkasına sızar.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'usually', fiil: 'usually / be', durum: 'Yeni komşuna çarşıyı anlatıyorsun. Bugün boş, ama aldanmasın.', cumle: 'It’s quiet today, but this street ___ very busy.', cevap: ['is usually'],
        tani: { 'usually is': 'Düz cümlede {be} öne geçer: {is usually}.', 'is usual': 'Zarf biçimi {-ly} alır: {usually}.', 'usually be': 'Özneye uyan biçim {is}: {is usually}.', 'are usually': '{this street} tekil: {is usually}.', 'is usually be': '{is} zaten {be}: iki tane olmaz.' },
        tr: 'Bugün sessiz ama bu sokak genelde çok kalabalık.', neden: '{be} varsa zarf arkasında: {is usually}.', ipucu: ['Fiil {be} ailesinden. Hangi biçimi?', '{be} önde, zarf arkada.'] },
      { id: 'n7', tur: 'sec', durum: 'Nora ve Sam garsona bakıyor. Menüde yalnız bir tatlı kalmış.', cumle: 'We ___ like chocolate. Can we share it?',
        secenek: ['both', ['all', 'İki kişiler. İkisi için {both}, üç ve fazlası için {all}.'], ['also both', '{both} tek başına yeter: {We both like}.']],
        tr: 'İkimiz de çikolata severiz. Paylaşabilir miyiz?', neden: '{both} tek fiilin önünde: {We both like}. İkiden fazlası {all}.', ipucu: ['Kaç kişi konuşuyor?', '“İkimiz de” tek kelime.'] },
      { id: 'n8', tur: 'diz', durum: 'Annen Deniz’in partiye gelip gelmeyeceğini soruyor. Deniz yatakta, burnu kırmızı.', tr: 'Büyük olasılıkla gelmeyecek.', parca: ['He', 'probably', 'won’t', 'come.'], sahte: ['not', 'comes.'],
        neden: 'Burnu kızarmış, gelmesi zor. {probably} olumlu cümlede {will} arkasında, olumsuzda {won’t} önünde durur.', ipucu: ['Bu zarf olumsuzla karşılaşınca öne geçer.', 'Olumsuzu {won’t} taşıyor.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'always', fiil: 'always / do', durum: 'Ali’nin arabası yine çalışmıyor. Üçüncü pazartesi.', diyalog: [['Sam', 'His car breaks down every Monday!'], ['Sen', 'I know. It ___.']], cevap: ['always does'],
        tani: { 'does always': 'Kısa cevapta fiil sonda, zarf önünde: {always does}.', 'always is': 'Cümledeki fiil {breaks down}: kısa cevap {does}.', 'always do': '{It} tekil: {does}.' },
        tr: 'Biliyorum. Hep öyle yapıyor.', neden: 'Kısa cevapta zarf öne, fiil en sona: {It always does}.', ipucu: ['Kısa cevabın yardımcı fiili ne? {breaks} için {do} mu, {does} mu?'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi yoga dersini anlatıyor.', diyalog: [['Ali', 'I nearly fell asleep.'], ['Nora', 'I fell asleep almost immediately.']],
        secenek: ['Ali uyumadı ama az kaldı, Nora hemen uyudu.', ['Nora uyumadı ama az kaldı, Ali hemen uyudu.', '{I nearly fell asleep}: “az daha uyuyordum”. Bunu Ali söyledi, uyumadı.'], ['İkisi de derste uyudu.', '{nearly} fiilin önünde: iş olmadı, az kaldı. Ali uyanık.']],
        tr: 'Ali: Az daha uyuyakalıyordum. Nora: Neredeyse hemen uyuyakaldım.', neden: 'Zarf neyin önündeyse onu etkiler: {nearly fell} iş olmadı, {almost immediately} hemen oldu.', ipucu: ['Ali’de {nearly} hangi kelimenin önünde, Nora’da {almost} hangisinin?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'also', fiil: 'also / can', durum: 'İş görüşmesi. İngilizce bildiğini söyledin, bir de sürpriz: işaret dili.', diyalog: [['Müdür', 'So, you speak three languages?'], ['Sen', 'Yes, and I ___ use sign language.']], cevap: ['can also', 'also can'],
        tani: { 'can too': '{too} sona gider: {I can use sign language, too}. Ortada {also}.', 'can as well': '{as well} sona gider. Ortada {also}.', also: '“Kullanabiliyorum”: {can} de gerekir, {can also}.' },
        tr: 'Evet, işaret dili de biliyorum.', neden: '{also} ortada: {can also use}. {too} ve {as well} sonda.', ipucu: ['“De” için ortayı seven kelime. Yardımcının arkasına otur.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora sana evdeki alışkanlıklarını soruyor. Kim ne yapar, hiç ne yapmaz, hepiniz neyi seversiniz? Sen de ona sor.', diyalog: [['Nora', 'What’s a normal evening like at your place?'], ['Sen', '...']],
        olcut: ['En az dört farklı orta zarfı.', 'En az bir tanesi {be} ya da yardımcının arkasında.', 'Bir {all} ya da {both}.'], ornek: 'My dad usually cooks. He’s never in a hurry, so we often eat at ten. My sister always sets the table, and she’ll probably set it wrong again tonight. We’re all very loud. My parents both love old films, but they’ve never seen the end of one. They always fall asleep. I sometimes wash up. Do you all eat together at your place?' },
      { id: 'o5', tur: 'sec', durum: 'Deniz sabah altıda koşuya çıkıyor, sen de hâlâ pijamadasın.', diyalog: [['Deniz', 'Are you coming with me?'], ['Sen', 'I ___ awake!']],
        secenek: ['am hardly', ['hardly be', 'Özneye uyan biçim {am}, zarf arkasında: {am hardly}.'], ['do hardly', '{awake} sıfat, {do} değil {be} ister: {am hardly}.']],
        tr: 'Daha ayılmadım bile!', neden: '{hardly} de orta zarfı: {be} arkasında, {I’m hardly awake}.', ipucu: ['{awake} bir sıfat: önünde {be} olmalı.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'still', fiil: 'still / have / not / arrive', durum: 'Kurye “üç saat” demişti. Kutu yok, kahve bitti, sen kapıdasın.', diyalog: [['Ece', 'Is it here?'], ['Sen', 'No! It ___!']], cevap: ['still hasn’t arrived', 'has still not arrived'],
        tani: { 'has not still arrived': '{still} olumsuzun önüne geçer: {still hasn’t arrived}.', 'still not arrived': '{hasn’t} de gerekir: {still hasn’t arrived}.', 'still has not arrive': '{hasn’t} yanında üçüncü biçim: {arrived}.' },
        tr: 'Hayır! Hâlâ gelmedi!', neden: '{still} de {probably} gibi olumsuzun önünde: {still hasn’t arrived}.', ipucu: ['“Hâlâ” olumsuzun önüne geçer. Ardından {hasn’t} + üçüncü biçim.'] },
      { id: 'o7', tur: 'diz', durum: 'Aile fotoğrafı. Üç kardeşin gözleri de kapalı.', tr: 'Hepimiz aynı anda göz kırpmışız!', parca: ['We', 'all', 'blinked', 'at the same time!'], sahte: ['every', 'blinked all'],
        neden: 'Gözünü kırpan üçünüz de. Cümlede yardımcı fiil olmadığı için {all}, fiilin hemen önüne gelir.', ipucu: ['“Hepimiz”: tek fiilin önüne sızar.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Hep doğruyu söyleyen bir papağan, hep yalan söyleyen bir kedi ve arada kalan sen. Bir akşam evde kayıp balık var.',
        olcut: ['En az beş orta zarfı.', '{be} ya da yardımcının arkasında en az iki.', 'Bir {all} ya da {both}.'], ornek: 'The fish has disappeared. The cat always lies, and she’s already lying on the sofa. “I’ve never liked fish,” she says. The parrot never lies. “She’s never been so full,” he says. I usually believe the parrot, but he also hates the cat. They’re both looking at me. The cat probably did it, but I can’t prove it. Then the fish says hello from the teapot. We’ve all been wrong. The fish often visits the kitchen. The cat still says she’s innocent. For once, she actually is.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Bir arkadaşının ne kadar iyi biri olduğunu evleneceği aileye anlat. Alışkanlıkları, güçlü yanları, bir de küçük kusuru.', kariyer: 'Eski iş arkadaşın için kısa bir öneri mektubu yaz. Alışkanlıkları, güçlü yanları, bir de küçük kusuru.',
        olcut: ['En az üç orta zarfı.', 'En az biri yardımcı fiilin arkasında.', 'Bir {also} ya da {all / both}.'], ornek: 'I’ve worked with Ece for six years, and she’s never missed a day. She always listens before she speaks. She can also fix the printer, which is a kind of magic. We all trusted her with difficult customers. She probably won’t tell you this, but she once saved a big order with one phone call. Her desk is usually a mess. She still finds everything in three seconds.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir robot insan alışkanlıklarını öğreniyor ve raporunu yazıyor: “İnsanlar hep ... , asla ... , muhtemelen ...”.',
        olcut: ['En az dört zarf: {always, never, usually, probably, also}.', 'En az bir {be} + zarf.', 'Robot komik bir sonuca varıyor.'], ornek: 'Humans always say “five minutes”, but it’s never five. They usually look for their glasses with their glasses on. They’re often tired, and they’ll probably say so before lunch. They also talk to plants. The plants have never answered, but the humans still hope. They all love bread. My report is this: Humans are usually confused, but they’re always kind to dogs. I would also like a dog.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Reklamlarda {Always fresh}, uygulamada {You’re almost there}, dizilerde {I’ve never felt better} geçer. Üç örnek bul ya da hatırla. Zarf neyin önünde, neyin arkasında?',
        olcut: ['Gerçek örnekler yakaladım.', 'Zarfın yerini fiile göre açıkladım.', 'Kendi sloganımı yazdım.'], ornek: 'My language app says: You’re almost there! “Almost” is after “are”. In a film a man said: I’ve never felt better. “Never” is between “have” and “felt”. A shop window says: We never close. There’s one verb, so it’s before the verb. My own slogan is: I’m usually right. My cat always is.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'You ___ change your mind. The shop’s open until ten.', secenek: ['can still', ['still are', '{change} bir fiil, önünde {can} gerekir: {can still change}.'], ['can any more', '{any more} olumsuzda “artık” demek. “Hâlâ”: {can still change}.']], tr: 'Hâlâ fikrini değiştirebilirsin. Dükkân ona kadar açık.', neden: 'Yardımcı fiilin arkasında: {can still change}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'probably', fiil: 'probably / will / be', cumle: 'Don’t wait for me. I ___ late tonight.', cevap: ['will probably be', 'probably will be'], tani: { 'will be probably': 'Zarf birinci fiilin arkasında: {will probably be}.', 'will probably late': '{late} sıfat, {be} de gerekir: {will probably be}.', 'probably be': '{will} de gerekir: {will probably be}.' }, tr: 'Beni bekleme. Bu gece büyük olasılıkla geç kalırım.', neden: 'Yardımcı {will} + zarf + fiil: {will probably be}.' },
      { id: 'h3', tur: 'sec', cumle: 'My parents ___ doctors.', secenek: ['are both', ['are all', 'İki kişiler: {both}. {all} üç ve fazlası için.'], ['both is', '{My parents} çoğul: {are}. {both} onun arkasında.']], tr: 'Annem de babam da doktor.', neden: '{be} + {both}: {are both doctors}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'often', fiil: 'often / go', cumle: 'We ___ to that lake when we were children.', cevap: ['often went'], tani: { 'went often': 'Tek fiil: zarf önünde, {often went}.', 'often go': 'Çocukluk geçmişte: {often went}.', 'were often go': '{go} kendi başına fiil: {often went}.' }, tr: 'Çocukken o göle sık sık giderdik.', neden: 'Tek asıl fiil: zarf önünde, {often went}.' },
      { id: 'h5', tur: 'sec', cumle: '“Is he always so loud?” “Yes, he ___.”', secenek: ['always is', ['is always be', '{is} zaten {be}: iki tane olmaz.'], ['always does', 'Soru {is} ile kuruldu: kısa cevap da {is}.']], tr: '“Hep böyle gürültücü mü?” “Evet, hep.”', neden: 'Kısa cevapta fiil sona gider, zarf önünde kalır: {he always is}.' },
      { id: 'h6', tur: 'diz', tr: 'Nora hiç kahve içmez, çayı da sevmez.', parca: ['Nora', 'never', 'drinks coffee,', 'and', 'she doesn’t like tea.'], sahte: ['drinks never', 'is never'], neden: '{never} tek fiilin önünde: {never drinks}. Zaten olumsuz, {not} istemez.' }
    ],

    uret: [
      function () {
        var o = al(ORTA);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: 'Tek fiilin önünde, {be} ya da yardımcının arkasında.' };
      },
      function () {
        var o = R.sec(KOY), t = {};
        t[o[3]] = o[4];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1], durum: o[0] + ' + ' + o[1], fiil: o[1] + ' / ...', tani: t, cumle: o[5] + '___' + o[6], cevap: [o[2]], tr: o[7], neden: o[4] };
      },
      function () {
        var o = R.sec(OLUMSUZ);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: '{probably} olumsuzun önünde. {all, both} zarflarla aynı yerde. Kısa cevapta fiil sonda.' };
      }
    ]
  });
})();
