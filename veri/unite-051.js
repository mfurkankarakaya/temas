/* Ünite 51: Yardımcı fiille kısa cevap (so do I, neither do I, Do you?, I think so, I hope not) */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [arkadaşın cümlesi, olumsuz mu, yardımcı, TR cümle, TR ben de] */
  var BENDE = {
    gunluk: [
      ['I love this song.', 0, 'do', 'Bu şarkıya bayılıyorum.', 'Ben de.'], ['I’m hungry.', 0, 'am', 'Acıktım.', 'Ben de.'], ['I slept badly.', 0, 'did', 'Kötü uyudum.', 'Ben de.'], ['I can’t dance.', 1, 'can', 'Dans edemem.', 'Ben de.'],
      ['I don’t like coffee.', 1, 'do', 'Kahve sevmem.', 'Ben de.'], ['I’ve never been to Rize.', 1, 'have', 'Rize’ye hiç gitmedim.', 'Ben de.'], ['I was late.', 0, 'was', 'Geç kaldım.', 'Ben de.'], ['I didn’t hear the bell.', 1, 'did', 'Zili duymadım.', 'Ben de.']
    ],
    kariyer: [
      ['I work on Saturdays.', 0, 'do', 'Cumartesileri çalışıyorum.', 'Ben de.'], ['I’m new here.', 0, 'am', 'Burada yeniyim.', 'Ben de.'], ['I missed the meeting.', 0, 'did', 'Toplantıyı kaçırdım.', 'Ben de.'], ['I can’t open this file.', 1, 'can', 'Bu dosyayı açamıyorum.', 'Ben de.'],
      ['I don’t have the password.', 1, 'do', 'Şifre bende yok.', 'Bende de.'], ['I’ve sent my report.', 0, 'have', 'Raporumu gönderdim.', 'Ben de.'], ['I haven’t met the new boss.', 1, 'have', 'Yeni patronla tanışmadım.', 'Ben de.'], ['I wasn’t ready.', 1, 'was', 'Hazır değildim.', 'Ben de.']
    ]
  };
  /* [cümle, tepki, sapma, neden sapma, TR] */
  var OYLEMI = {
    gunluk: [['Kerem speaks Spanish.', 'Does he', 'Is he', '{speaks} içinde gizli {does} var: {Does he?}', 'Kerem İspanyolca konuşur. Öyle mi?'], ['I’ve lost my shoes.', 'Have you', 'Do you', '{I’ve} = {I have}: {Have you?}', 'Ayakkabılarımı kaybettim. Sahi mi?'], ['Ece didn’t like the cake.', 'Didn’t she', 'Wasn’t she', '{didn’t} aynen döner: {Didn’t she?}', 'Ece pastayı beğenmedi. Öyle mi?'], ['Mina is getting married!', 'Is she', 'Does she', '{is} aynen döner: {Is she?}', 'Mina evleniyor! Sahi mi?']],
    kariyer: [['The boss has left.', 'Has she', 'Is she', '{has} aynen döner: {Has she?}', 'Patron çıktı. Öyle mi?'], ['They pay every week.', 'Do they', 'Are they', '{pay} içinde gizli {do} var: {Do they?}', 'Her hafta ödeme yapıyorlar. Öyle mi?'], ['Sam got the job!', 'Did he', 'Was he', '{got} geçmiş: {Did he?}', 'Sam işi aldı! Sahi mi?'], ['The printer isn’t working.', 'Isn’t it', 'Doesn’t it', '{isn’t} aynen döner: {Isn’t it?}', 'Yazıcı çalışmıyor. Öyle mi?']]
  };
  /* [soru, bağlam, doğru, sapma1, neden, sapma2, neden, TR] */
  var SANIRIM = [
    ['Is it going to rain?', 'The sky’s very dark.', 'I think so', 'I think', 'Türkçede “sanırım” yeter, İngilizcede {so} gerekir: {I think so}.', 'I think it', 'Kısa cevapta {it} değil {so} gelir: {I think so}.', 'Yağmur yağacak mı? Sanırım. Gökyüzü çok karanlık.'],
    ['Is the baby ill?', 'She’s smiling now.', 'I hope not', 'I don’t hope so', '{hope} olumsuzunda {not} arkaya geçer: {I hope not}.', 'I hope no', 'Kısa cevapta {no} değil {not}: {I hope not}.', 'Bebek hasta mı? Umarım değildir. Şimdi gülümsüyor.'],
    ['Have we missed the bus?', 'Look, that’s it over there!', 'I’m afraid so', 'I’m afraid', '{so} eksik. Yalnızca “korkuyorum” demiş oldun: {I’m afraid so}.', 'I afraid so', '{afraid} bir sıfat, {be} ister: {I’m afraid so}.', 'Otobüsü kaçırdık mı? Korkarım öyle. Bak, şurada giden o!'],
    ['Is Nora coming tonight?', 'She’s got an exam tomorrow.', 'I don’t think so', 'I think no', 'Kısa cevapta {I don’t think so} denir.', 'I don’t think', '{so} eksik: {I don’t think so}.', 'Nora bu akşam geliyor mu? Sanmıyorum. Yarın sınavı var.']
  ];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 51,
    slogan: 'Ben de, öyle mi, sanırım',
    kesif: {
      tur: 'tablo',
      giris: 'Arkadaşın bir şey söylüyor, sen “ben de” diyeceksin. Cümlesini değiştir. Cevaptaki küçük kelime nereden geliyor?',
      gruplar: [['Arkadaşın', ['I’m tired.', 'I like rain.', 'I saw it.', 'I can’t swim.']], ['Sen', ['Ben de', 'Ben öyle değilim']]],
      kur: function (s) {
        return [
          [{ parca: ['So ', ['am', 'p-be'], ' I.'], tr: 'Ben de (yorgunum).' }, { parca: ['Oh, I', ['’m', 'p-be'], ' not.'], tr: 'Ben değilim.' }],
          [{ parca: ['So ', ['do', 'p-ing'], ' I.'], tr: 'Ben de (severim).' }, { parca: ['Oh, I ', ['don’t', 'p-ing'], '.'], tr: 'Ben sevmem.' }],
          [{ parca: ['So ', ['did', 'p-s'], ' I.'], tr: 'Ben de (gördüm).' }, { parca: ['Oh, I ', ['didn’t', 'p-s'], '.'], tr: 'Ben görmedim.' }],
          [{ parca: ['Neither ', ['can', 'p-be'], ' I.'], tr: 'Ben de (yüzemem).' }, { parca: ['Oh, I ', ['can', 'p-be'], '.'], tr: 'Ben yüzebilirim.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Sen yalnızca **yardımcı fiili** geri yolladın: {am → am, can → can}. Ortada yardımcı yoksa gizli olan çıktı: {like → do, saw → did}. Cümle olumsuzsa {so} yerini {neither} aldı.'
    },
    ogren: {
      sezdir: '“Bugün hiç uyuyamadım.” “Ben de.” Türkçede “ben de” her cümlenin cebine sığar. Olumlu, olumsuz, geçmiş, gelecek, fark etmez. İngilizcede cevap, karşındakinin cümlesine **ayna tutar**: {I can’t sleep. — Neither can I. I slept badly. — So did I.}',
      mantik: [
        'Kısa cevabın kalbi yardımcı fiildir: {am, is, have, can, will, did ...} Karşındakinin cümlesindekini al. Yoksa {do, does, did} kullan. “Ben de”: olumluya {So} + yardımcı + {I}, olumsuza {Neither} + yardımcı + {I}. Konuşurken {Me too, Me neither} de yeter.',
        'Aynı ayna ilgini de gösterir: {“I’ve sold my car.” “Have you?”} “Öyle mi?” Bir de {so} ailesi var: {I think so} sanırım, {I hope so} umarım, {I’m afraid so} ne yazık ki öyle. Olumsuzda {I don’t think so} ama {I hope not, I’m afraid not}.'
      ],
      kurulum: [
        ['Ben de (olumlu)', 'I’m cold. — So am I.', 'So + yardımcı + özne'],
        ['Ben de (olumsuz)', 'I don’t know. — Neither do I.', 'Neither + yardımcı + özne'],
        ['Öyle mi?', 'He’s left. — Has he?', 'yardımcı + özne + ?'],
        ['Ama ben ...', 'Ece can’t come, but I can.', 'özne + yardımcı'],
        ['Sanırım, umarım', 'I think so. / I hope not.', 'think, hope + so / not']
      ],
      kullanim: [
        { ad: 'Tekrar etmemek', ac: 'İkinci yarıda yalnızca yardımcı kalır.', gunluk: [['I’ve never tried snails, but my brother has.', 'Ben hiç salyangoz denemedim ama ağabeyim denedi.'], ['You don’t believe me, but Sam does.', 'Sen bana inanmıyorsun ama Sam inanıyor.']], kariyer: [['Nobody liked the plan at first. Now everyone does.', 'Önce planı kimse beğenmedi. Şimdi herkes beğeniyor.']] },
        { ad: 'So do I / Neither do I', ac: 'Kişi değişebilir: {So does Ece, Neither did we}.', gunluk: [['“I’m going home.” “So are we.”', '“Ben eve gidiyorum.” “Biz de.”'], ['“I didn’t understand the ending.” “Neither did I.”', '“Sonunu anlamadım.” “Ben de.”']], kariyer: [['Kerem speaks German, and so does his assistant.', 'Kerem Almanca konuşuyor, asistanı da.']] },
        { ad: 'Öyle mi?', ac: 'Soru değil, “seni dinliyorum” demek.', gunluk: [['“I met your cousin yesterday.” “Did you? Where?”', '“Dün kuzeninle tanıştım.” “Öyle mi? Nerede?”']], kariyer: [['“We’re moving to a new office.” “Are you? Great!”', '“Yeni bir ofise taşınıyoruz.” “Öyle mi? Harika!”']] },
        { ad: 'I think so, I hope so', ac: '{so} bütün cümlenin yerini tutar.', gunluk: [['“Is that Mina?” “I think so.”', '“Şu Mina mı?” “Sanırım.”']], kariyer: [['“Will they sign?” “I hope so!”', '“İmzalarlar mı?” “Umarım!”']] },
        { ad: 'Olumsuzları', ac: '{think} öne, {hope} ve {afraid} arkaya alır.', gunluk: [['“Are we lost?” “I hope not.”', '“Kaybolduk mu?” “Umarım kaybolmamışızdır.”']], kariyer: [['“Any news from the bank?” “I’m afraid not.”', '“Bankadan haber var mı?” “Ne yazık ki yok.”']] }
      ],
      yazim: [
        ['Neither / Nor', 'Nor do I da aynı anlama gelir. Neither iki türlü okunur: “niidır” ya da “naydır”.'],
        ['Yes, I am.', 'Olumlu kısa cevapta kısaltma olmaz: Yes, I’m denmez.']
      ],
      tuzaklar: [
        { yanlis: '“I don’t eat meat.” “Me too.”', dogru: '“I don’t eat meat.” “Neither do I.”', neden: 'Türkçede “ben de” iki tarafa da uyar. Olumsuza {Neither do I} ya da {Me neither} gelir.' },
        { yanlis: '“I’m tired.” “So do I.”', dogru: '“I’m tired.” “So am I.”', neden: 'Karşındaki {am} dedi. Aynadan {do} değil {am} döner.' },
        { yanlis: '“I went to bed late.” “So I did.”', dogru: '“I went to bed late.” “So did I.”', neden: 'Yardımcı öznenin önüne geçer. {So I did} “evet, gerçekten öyle yaptım” gibi bambaşka bir şey söyler.' },
        { yanlis: '“Is it open?” “I think yes.”', dogru: '“Is it open?” “I think so.”', neden: '“Sanırım evet” çevrilince böyle olur. İngilizcede evetin yerini {so} tutar.' },
        { yanlis: '“Will it snow?” “I don’t hope so.”', dogru: '“Will it snow?” “I hope not.”', neden: '{think} olumsuzluğu önde taşır, {hope} arkada: {I hope not}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'Neither did I.', durum: 'Nora sana bir şey söyledi, sen de böyle cevap verdin. Nora ne demiş olabilir?', secenekTr: true,
        secenek: ['“Filmin sonunu anlamadım.”', ['“Filmin sonunu anladım.”', 'Olumlu olsaydı {So did I} derdin. {Neither} olumsuza cevaptır.'], ['“Filmin sonunu anlamıyorum.”', '{did} geçmişi gösteriyor. Şimdiki için {Neither do I}.']],
        tr: 'Ben de (anlamadım).', neden: '{Neither} olumsuza, {did} geçmişe ayna tutar.', ipucu: ['{Neither}: olumluya mı, olumsuza mı cevap?', '{did} hangi zamanı gösterir?'] },
      { id: 'n2', tur: 'sec', durum: 'Kerem kahvesini şekersiz içiyor, sen de öyle.', cumle: '“I hate sugar in coffee.” “So ___ I.”',
        secenek: ['do', ['am', '{hate} bir eylem fiili. Gizli yardımcısı {do}: {So do I}.'], ['hate', 'Aynadan fiilin kendisi değil yardımcısı döner: {do}.']],
        tr: '“Kahvede şekerden nefret ederim.” “Ben de.”', neden: 'Cümlede yardımcı yoksa gizli {do} ortaya çıkar.', ipucu: ['{I hate} cümlesini soruya çevir: hangi yardımcı gelir?', '{Do you hate ... ?}'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: '? / I', durum: 'Mina sınavdan önce ellerini ovuşturuyor. Senin de için kıpır kıpır.', cumle: '“I’m so nervous!” “___!”', cevap: ['So am I'], tani: { 'so do i': 'Mina {am} dedi, aynadan da {am} döner: {So am I}.', 'so i am': 'Yardımcı öznenin önüne geçer: {So am I}.', 'me too': 'Konuşurken bu da olur. Şimdi uzun biçimini kur: {So am I}.', 'neither am i': 'Mina’nın cümlesi olumlu: {So am I}.' },
        tr: '“Çok gerginim!” “Ben de!”', neden: '“Ben de” derken cümlenin yardımcı fiilini geri verirsin. Mina {am} dedi, sen de {So am I}.', ipucu: ['Mina’nın cümlesindeki yardımcı hangisi?', '{So} + yardımcı + {I}.'] },
      { id: 'n4', tur: 'diz', durum: 'İki arkadaş deniz kenarında, ikisi de kıyıdan ayrılmıyor.', tr: '“Yüzme bilmiyorum.” “Ben de.”', parca: ['“I can’t swim.”', '“Neither', 'can', 'I.”'], sahte: ['can’t', '“So'],
        neden: 'Olumsuzluk {Neither} içinde var, bu yüzden {can} olumlu kalır.', ipucu: ['Olumsuz cümleye “ben de” hangi kelimeyle başlar?', '{Neither} zaten “değil” taşıyor.'] },
      { id: 'n5', tur: 'sec', durum: 'Bagaj bandı durdu. Valizin ortada yok.', cumle: '“Is my suitcase lost?” “I ___. Let’s ask someone.”',
        secenek: ['hope not', ['don’t hope so', '{hope} olumsuzluğu arkada taşır: {I hope not}.'], ['hope no', 'Bütün cümlenin yerini tutan kelime {not}: {I hope not}.']],
        tr: '“Valizim kayıp mı?” “Umarım değildir. Birine soralım.”', neden: '{I hope not}: “umarım öyle değildir”.', ipucu: ['{hope} olumsuzluğu önde mi sever, arkada mı?', '{I hope} + ...'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: '?', durum: 'Kardeşin sabahları kahvaltı etmez. Sen ise masadan kalkmıyorsun.', cumle: 'My brother doesn’t eat breakfast, but I ___.', cevap: ['do'],
        tani: { eat: 'Doğal ama tekrar ediyorsun. Tek bir yardımcı yeter: {do}.', does: '{I} ile {do}.', am: '{eat} eylem fiilinin yardımcısı {do}.', 'do not': 'Sen yiyorsun, olumlu: {do}.' },
        tr: 'Kardeşim kahvaltı etmez ama ben ederim.', neden: '{I eat breakfast} yerine tek başına {I do}.', ipucu: ['Fiili tekrar etmek yerine yardımcısını kullan.', '{doesn’t} gitti, {I} için ne gelir?'] },
      { id: 'n7', tur: 'sec', durum: 'Sam heyecanla anlatıyor, sen kulak kesildin.', cumle: '“We’ve bought a boat!” “___ you? Wow!”',
        secenek: ['Have', ['Did', 'Sam {we’ve} dedi, yani {we have}: {Have you?}'], ['Are', 'Cümlede {be} yok. {we’ve} = {we have}: {Have you?}']],
        tr: '“Bir tekne aldık!” “Sahi mi? Vay!”', neden: 'Cümledeki yardımcı geri döner: {we’ve} → {Have you?}', ipucu: ['{we’ve} açılınca ne olur?', 'O yardımcıyı soruya çevir.'] },
      { id: 'n8', tur: 'diz', durum: 'Lokantanın camında ışık yanıyor. Ece açık mı diye soruyor.', tr: '“Açık mı?” “Sanırım.”', parca: ['“Is it open?”', '“I', 'think', 'so.”'], sahte: ['yes.”', 'it.”'],
        neden: '{so} “açık olduğunu” demek: {I think so}.', ipucu: ['“Sanırım evet” diye çevirme.', '{I think} + küçük bir kelime.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: '? / I', durum: 'İkiniz de dün gece alt kattaki davuldan uyuyamadınız.', diyalog: [['Deniz', 'I didn’t sleep at all.'], ['Sen', '___. Who plays the drums at midnight?']], cevap: ['Neither did I', 'Nor did I'],
        tani: { 'so did i': 'Deniz’in cümlesi olumsuz: {Neither did I}.', 'neither do i': 'Olay dün gece: {Neither did I}.', 'neither did not i': 'Olumsuzluk {Neither} içinde var, ikinciye gerek yok.', 'neither i did': 'Yardımcı öznenin önüne geçer: {Neither did I}.', 'me neither': 'Konuşurken bu da olur. Şimdi uzun biçimini kur: {Neither did I}.', 'me too': 'Olumsuz cümleye {Me neither} ya da {Neither did I} gelir.' },
        tr: 'Ben de. Gece yarısı kim davul çalar?', neden: '“Ben de uyuyamadım” olumsuza katılmaktır, {So} burada olmaz. Cümle geçmişte: {Neither did I}.', ipucu: ['{didn’t} iki bilgi veriyor: olumsuz ve geçmiş.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'Hava raporu fırtına diyor. İki arkadaş iki ayrı cevap veriyor: “Will the picnic be cancelled?”', diyalog: [['Mina', 'I hope so.'], ['Sam', 'I’m afraid so.']],
        secenek: ['Mina iptali istiyor, Sam ise üzülerek kabul ediyor.', ['Mina üzülüyor, Sam iptali istiyor.', '{I hope so} “umarım öyle olur” demek. İsteyen Mina.'], ['İkisi de pikniğin iptal edilmeyeceğini düşünüyor.', '{so} ikisinde de “evet, iptal edilecek” anlamını taşır.']],
        tr: 'Mina: Umarım iptal edilir. Sam: Ne yazık ki öyle.', neden: '{so} aynı bilgiyi taşır, duygu önündeki kelimede: {hope} ister, {afraid} üzülür.', ipucu: ['İkisi de “evet” diyor. Hangisi seviniyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'do', fiil: '? / he', durum: 'Ece yeni komşusunu anlatıyor. İlgiyle dinliyorsun.', diyalog: [['Ece', 'He keeps bees on his balcony.'], ['Sen', '___? Isn’t that dangerous?']], cevap: ['Does he'],
        tani: { 'is he': '{keeps} içinde gizli {does} var: {Does he?}', 'do he': '{he} ile {does}.', 'he does': 'Bu “evet, öyle” olur. Soru için yardımcı önde: {Does he?}', 'did he': '{keeps} bugünü anlatıyor: {Does he?}' },
        tr: 'Öyle mi? Tehlikeli değil mi?', neden: 'İlgini soruyla gösteriyorsun: “Öyle mi?” Cümledeki {keeps} geniş zaman, sorusunu {does} kurar.', ipucu: ['{keeps} sonundaki {-s} hangi yardımcının izi?'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora yeni tanıştığı birine benzediğinizi söylüyor. Her cümlesine kısa bir cevap ver: ya “ben de” ya da “ben öyle değilim”.', diyalog: [['Nora', 'I’m always late. I love old films. I can’t cook. I’ve never broken a bone. I didn’t like school.'], ['Sen', '...']],
        olcut: ['En az bir {So ... I} ve bir {Neither ... I}.', 'En az bir farklı cevap: {I do, I have, I’m not}.', 'Yardımcıları Nora’nın cümlesinden aldım.'], ornek: 'So am I! Neither of us has a watch. Do you love old films? So do I. You can’t cook? I can! I make great soup. You’ve never broken a bone, but I have. I fell off a donkey. And school? I liked it, but my teachers didn’t like me!' },
      { id: 'o5', tur: 'sec', durum: 'Otel odasında eşyaları topluyorsunuz.', diyalog: [['Kerem', 'Have you got the passports?'], ['Sen', 'No, I haven’t. I thought you ___!']],
        secenek: ['had', ['have', '{I thought} arkasındakini bir adım geri çeker: {had}.'], ['did', 'Kerem {Have you got} dedi. Aynı yardımcı döner, bir adım geride: {had}.']],
        tr: 'Hayır, bende değil. Sende sanıyordum!', neden: '{you had (got them)}: tekrar yok, yalnızca yardımcı.', ipucu: ['{Have you got} sorusunun yardımcısı hangisi? {I thought} onu ne yapar?'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'think', fiil: 'not / think / so', durum: 'Bir kutu buldunuz, kapağında “Danger” yazıyor.', diyalog: [['Sam', 'Is it a good idea to open this?'], ['Sen', 'I ___!']], cevap: ['don’t think so'],
        tani: { 'think not': 'Eski kitaplarda geçer. Konuşurken {don’t think so}.', 'do not think': '{so} eksik: {don’t think so}.', 'think no': '{think} olumsuzluğu önde taşır: {don’t think so}.', 'do not think it': 'Bütün cümlenin yerini {so} tutar: {don’t think so}.' },
        tr: '“Bunu açmak iyi fikir mi?” “Hiç sanmıyorum!”', neden: '{think} olumsuzluğu önde taşır: {I don’t think so}.', ipucu: ['“Sanmıyorum”: olumsuzluk {think} fiilinde.'] },
      { id: 'o7', tur: 'diz', durum: 'Aile albümüne bakıyorsunuz. Herkesin burnu aynı.', tr: 'Annemin gözleri yeşil, benimkiler de.', parca: ['My mother’s eyes', 'are green,', 'and', 'so', 'are', 'mine.'], sahte: ['do', 'neither'],
        neden: 'Aynı kural cümlenin içinde de işler: {and so} + yardımcı + özne.', ipucu: ['{are green}: aynadan hangi yardımcı döner?'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 8, durum: 'Trende yan yana oturan iki yabancı ne kadar benzediklerini keşfediyor. Konuşmalarını yaz. Sonunda bir sürpriz olsun.',
        olcut: ['En az iki {So ... I}, iki {Neither ... I}.', 'Bir {Do you? / Have you?} tepkisi.', 'Son cümle her şeyi değiştirdi.'], ornek: '“I’m going to Kars.” “So am I.” “I’ve never been there.” “Neither have I.” “I’m visiting my brother.” “Are you? So am I!” “He’s got red hair and a fish shop.” “So has mine!” “What’s his name?” “Ali.” “Mum said I had a sister. Nice to meet you!”' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Kendini yakın bir arkadaşınla ya da kardeşinle karşılaştır. Nelerde aynısınız, nelerde tersisiniz? Fiilleri tekrar etme.', kariyer: 'Kendini bir iş arkadaşınla karşılaştır. Nelerde aynısınız, nelerde tersisiniz? Fiilleri tekrar etme.',
        olcut: ['{and so ... / and neither ...} ile en az iki benzerlik.', '{but I don’t, but she can} gibi en az iki fark.', 'Yardımcıları kontrol ettim.'], ornek: 'Ece drinks a lot of tea, and so do I. She can’t sing, and neither can I. But we sing in the car! She gets up at six, but I don’t. I’ve got a dog, but she hasn’t. She says my dog is hers at weekends. He thinks so, too.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Kristal küren var ama cevapların kısa: {I think so, I hope not, I’m afraid so ...} Kendine gelecekle ilgili beş soru sor ve her birini kısa cevapla. Bir cümle de ekle.',
        olcut: ['En az dört ayrı kısa cevap.', '{think} ile {hope} olumsuzlarını ayırdım.', 'Her cevabın yanında bir neden var.'], ornek: 'Will I be rich? I hope so. Will I be famous? I don’t think so, because I can’t dance. Will my team win? I’m afraid not. Will robots cook my dinner? I think so, but they won’t wash the plates. Will it hurt? I hope not!' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Filmlerde {So do I., Me neither., I guess so., Did you?} göz açıp kapayıncaya kadar geçer. İki örnek bul ya da hatırla. Bir önceki cümle neydi, yardımcı nereden gelmiş?',
        olcut: ['Gerçek iki kısa cevap yakaladım.', 'Önceki cümleyi de yazdım.', 'Yardımcının nereden geldiğini gösterdim.'], ornek: 'In a film a boy says: I don’t want to go home. The girl says: Neither do I. The “do” comes from “don’t”. In a series a man says: I guess so. The question was: Are you ready? He didn’t look ready at all!' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Mina will be there, and so ___ her sister.', secenek: ['will', ['is', 'Cümledeki yardımcı {will}, aynen döner: {so will}.'], ['does', '{will} varken {do, does} gerekmez.']], tr: 'Mina orada olacak, ablası da.', neden: '{will be} içinden yardımcı {will} geri döner.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'have', fiil: '? / I', cumle: '“I’ve never flown.” “___. Let’s sit together!”', cevap: ['Neither have I', 'Nor have I'], tani: { 'so have i': '{never} cümleyi olumsuz yapar: {Neither have I}.', 'neither i have': 'Yardımcı önde: {Neither have I}.', 'neither do i': '{I’ve} = {I have}: {Neither have I}.' }, tr: '“Hiç uçağa binmedim.” “Ben de. Yan yana oturalım!”', neden: '{never} olumsuz sayılır: {Neither have I}.' },
      { id: 'h3', tur: 'sec', cumle: '“Can we go home now?” “I’m ___ not. There’s another hour.”', secenek: ['afraid', ['hope', '{hope} ile {I hope not} denirdi. {I’m} yanında {afraid} gelir.'], ['think', '{I’m think} kurulmaz: {I’m afraid not}.']], tr: '“Artık eve gidebilir miyiz?” “Ne yazık ki hayır. Bir saat daha var.”', neden: 'Kötü haberi yumuşatır: {I’m afraid not}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: '?', cumle: 'You weren’t listening, but we ___. We can tell you everything.', cevap: ['were'], tani: { 'were not': 'Siz dinliyordunuz: {were}.', are: '{weren’t} geçmişte, siz de: {were}.', did: 'Cümledeki yardımcı {be}: {were}.', was: '{we} ile {were}.' }, tr: 'Sen dinlemiyordun ama biz dinliyorduk. Sana her şeyi anlatabiliriz.', neden: '{we were listening} yerine yalnızca {we were}.' },
      { id: 'h5', tur: 'sec', cumle: '“Kerem hates cats.” “___? But he’s got three!”', secenek: ['Does he', ['Is he', '{hates} içinde gizli {does} var: {Does he?}'], ['Has he', '{hates} cümlesinde {has} yok: {Does he?}']], tr: '“Kerem kedilerden nefret eder.” “Öyle mi? Ama üç kedisi var!”', neden: '{hates} → {Does he?}' },
      { id: 'h6', tur: 'diz', tr: 'Ben balık yemem, kedim de yemez.', parca: ['I', 'don’t eat fish,', 'and', 'neither', 'does', 'my cat.'], sahte: ['so', 'doesn’t'], neden: '{neither} olumsuzluğu taşır, {does} olumlu kalır.' }
    ],

    uret: [
      function () {
        var o = al(BENDE), t = {}, bas = o[1] ? 'Neither' : 'So', c = bas + ' ' + o[2] + ' I', ters = o[2] === 'do' ? 'am' : 'do';
        t[(o[1] ? 'so ' : 'neither ') + o[2] + ' i'] = o[1] ? 'Arkadaşının cümlesi olumsuz: {Neither}.' : 'Arkadaşının cümlesi olumlu: {So}.';
        t[bas.toLowerCase() + ' ' + ters + ' i'] = 'Aynadan onun yardımcısı döner: {' + c + '}.';
        t[bas.toLowerCase() + ' i ' + o[2]] = 'Yardımcı öznenin önüne geçer: {' + c + '}.';
        t[o[1] ? 'me neither' : 'me too'] = 'Konuşurken bu da olur. Şimdi uzun biçimini kur: {' + c + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: o[2] === 'am' || o[2] === 'was' ? 'be' : o[2] === 'did' ? 'do' : o[2], fiil: '? / I', tani: t, cumle: '“' + o[0] + '” “___.”', cevap: o[1] ? [c, 'Nor ' + o[2] + ' I'] : [c], tr: '“' + o[3] + '” “' + o[4] + '”', neden: (o[1] ? 'Olumsuza {Neither}' : 'Olumluya {So}') + ' + yardımcı + {I}.' };
      },
      function () {
        var o = al(OYLEMI);
        return { tur: 'sec', cumle: '“' + o[0] + '” “___? I didn’t know that!”',
          secenek: [o[1], [o[2], o[3]], ['So do I', '{So do I} “ben de” demek. Şaşkınlık için yardımcı soruya döner: {' + o[1] + '?}']],
          tr: o[4] + ' Bilmiyordum!', neden: 'Cümledeki yardımcı soru olup geri döner.' };
      },
      function () {
        var o = R.sec(SANIRIM);
        return { tur: 'sec', cumle: '“' + o[0] + '” “___. ' + o[1] + '”',
          secenek: [o[2], [o[3], o[4]], [o[5], o[6]]],
          tr: o[7], neden: '{so} ve {not}, sorudaki bütün cümlenin yerini tutar.' };
      }
    ]
  });
})();
