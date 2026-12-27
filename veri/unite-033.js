/* Ünite 33: should 1. Tavsiye, beklenti, keşke yapsaydın */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [sorun, fiil, devamı, sorun TR, -malısın TR] */
  var TAVSIYE = {
    gunluk: [['You look exhausted.', 'go', 'to bed early', 'Bitkin görünüyorsun.', 'Erken yatmalısın.'], ['Your tooth still hurts.', 'see', 'a dentist', 'Dişin hâlâ ağrıyor.', 'Dişçiye görünmelisin.'], ['It’s very sunny today.', 'wear', 'a hat', 'Bugün güneş çok kuvvetli.', 'Şapka takmalısın.'], ['You’re angry with her.', 'talk', 'to her', 'Ona kızgınsın.', 'Onunla konuşmalısın.']],
    kariyer: [['You work ten hours a day.', 'take', 'a holiday', 'Günde on saat çalışıyorsun.', 'Tatile çıkmalısın.'], ['This is a great job.', 'apply', 'for it', 'Bu harika bir iş.', 'Başvurmalısın.'], ['Your computer is very slow.', 'ask', 'for a new one', 'Bilgisayarın çok yavaş.', 'Yenisini istemelisin.'], ['The client is unhappy.', 'call', 'him today', 'Müşteri mutsuz.', 'Onu bugün aramalısın.']]
  };
  /* Pişmanlık: [sonuç, should/shouldn’t, fiil, devamı, sonuç TR, pişmanlık TR] */
  var PISMAN = [['I’ve got a stomach ache.', 'shouldn’t', 'eat', 'all that cake', 'Midem ağrıyor.', 'O kadar pastayı yememeliydim.'], ['I missed the bus.', 'should', 'leave', 'earlier', 'Otobüsü kaçırdım.', 'Daha erken çıkmalıydım.'], ['I’m so cold.', 'should', 'bring', 'a jacket', 'Çok üşüyorum.', 'Ceket getirmeliydim.'], ['My phone is dead.', 'should', 'charge', 'it last night', 'Telefonumun şarjı bitti.', 'Dün gece şarj etmeliydim.'], ['She’s upset with me.', 'shouldn’t', 'say', 'that', 'Bana kırgın.', 'Onu söylememeliydim.'], ['I failed the test.', 'should', 'study', 'more', 'Sınavdan kaldım.', 'Daha çok çalışmalıydım.']];

  T.unite({
    no: 33,
    slogan: 'Yapsan iyi olur, yapsaydın iyiydi',
    kesif: {
      tur: 'tablo',
      giris: 'Aynı konuda bir **öneri**, bir de **sitem**. Zamanı değiştir. {should}’dan sonra ne ekleniyor?',
      gruplar: [['Konu', ['Uyku', 'Parti', 'Pasta']], ['Zaman', ['Önünde', 'Geçti artık']]],
      kur: function (s) {
        return [
          [{ durum: 'Saat on, gözlerin kapanıyor.', parca: ['You ', ['should go', 'p-be'], ' to bed.'], tr: 'Yatmalısın.' }, { durum: 'Sabah oldu, bitkinsin.', parca: ['You ', ['should have gone', 'p-ing'], ' to bed at ten.'], tr: 'Onda yatmalıydın.' }],
          [{ durum: 'Parti yarın.', parca: ['You ', ['should come', 'p-be'], '. It’ll be fun.'], tr: 'Gelmelisin. Eğlenceli olacak.' }, { durum: 'Parti dündü, evde kaldın.', parca: ['You ', ['should have come', 'p-ing'], '. It was fun.'], tr: 'Gelmeliydin. Eğlenceliydi.' }],
          [{ durum: 'Üçüncü dilime uzanıyorsun.', parca: ['You ', ['shouldn’t eat', 'p-be'], ' any more.'], tr: 'Daha fazla yememelisin.' }, { durum: 'Yedin, miden ağrıyor.', parca: ['I ', ['shouldn’t have eaten', 'p-ing'], ' so much.'], tr: 'O kadar çok yememeliydim.' }]
        ][s[0]][s[1]];
      },
      sonuc: 'Önünde duran iş için {should} + yalın fiil. Geçip gitmiş iş için {should have} + üçüncü biçim: “-meliydin”. {should have come} dersek, **gelmedi** demektir.'
    },
    ogren: {
      sezdir: 'Arkadaşın üç gecedir uyumamış. Emir vermiyorsun, fikrini söylüyorsun: {You should take a day off.} O gün izin almadı, hastalandı. Şimdi cümle iç çekiyor: {You should have taken a day off.}',
      mantik: [
        '{should} “yapsan iyi olur, bence doğrusu bu” der. {must} ve {have to}’dan yumuşaktır; karşındakine seçenek bırakır. {I think you should ...} onu daha da yumuşatır.',
        '{should} beklenti de anlatır: {The bus should be here by now} (olması gereken bu, ama yok), {It should be easy} (kolay olmasını bekliyorum). Geçmişe bakınca {should have} + üçüncü biçim: olması gereken **olmadı**.'
      ],
      kurulum: [
        ['Tavsiye', 'You should rest. / He shouldn’t drive.', 'should + yalın fiil'],
        ['Fikir sorma', 'Should I call her? / Do you think I should call her?', 'think varsa sıra düz'],
        ['Beklenti', 'It should arrive tomorrow.', 'öyle olmasını bekliyorum'],
        ['Geçmiş', 'I should have called. / You shouldn’t have paid.', 'have + üçüncü biçim']
      ],
      kullanim: [
        { ad: 'Tavsiye ve görüş', ac: '{I think} ile yumuşat. Olumsuzda {I don’t think you should ...}', gunluk: [['I think you should tell her the truth.', 'Bence ona gerçeği söylemelisin.'], ['I don’t think we should buy it.', 'Bence onu almamalıyız.']], kariyer: [['We should answer every email in one day.', 'Her e-postayı bir gün içinde cevaplamalıyız.']] },
        { ad: 'Bir şey ters', ac: 'Olması gereken ile olan uyuşmuyor.', gunluk: [['There should be two keys here. Where’s the other one?', 'Burada iki anahtar olmalı. Öteki nerede?']], kariyer: [['The total should be 90, not 900.', 'Toplam 900 değil, 90 olmalı.']] },
        { ad: 'Beklenti', ac: 'Büyük olasılıkla öyle olacak.', gunluk: [['We left early, so we should be there by noon.', 'Erken çıktık, öğleye orada oluruz.']], kariyer: [['It’s a simple form. It shouldn’t take long.', 'Basit bir form. Uzun sürmez.']] },
        { ad: 'should have done: sitem ve pişmanlık', ac: 'Doğrusu buydu ama yapılmadı; iş işten geçti.', gunluk: [['I should have listened to you.', 'Seni dinlemeliydim.'], ['You shouldn’t have told him.', 'Ona söylememeliydin.']], kariyer: [['We should have checked the date.', 'Tarihi kontrol etmeliydik.']] },
        { ad: 'ought to', ac: '{should} ile aynı anlamda, ama daha seyrek. Duyunca tanı, kendin {should} de.', gunluk: [['You ought to see it. = You should see it.', 'Onu görmelisin.']], kariyer: [['We ought to tell the manager. = We should tell the manager.', 'Müdüre söylemeliyiz.']] }
      ],
      yazim: [
        ['should have → should’ve', 'Konuşmada “şudıv”. should of yazılmaz.'],
        ['should', 'Ortadaki l okunmaz: “şud”.']
      ],
      tuzaklar: [
        { yanlis: 'You should to see a doctor.', dogru: 'You should see a doctor.', neden: '{should} da {can, must} ailesinden. Yanında {to} olmaz. ({ought to} ayrı bir kalıp.)' },
        { yanlis: 'You should came yesterday.', dogru: 'You should have come yesterday.', neden: '“Gelmeliydin” tek kelime. İngilizcede geçmişi {have} + üçüncü biçim taşır.' },
        { yanlis: 'I think you shouldn’t go.', dogru: 'I don’t think you should go.', neden: 'Cümle kurallı, ama İngilizce olumsuzluğu {think}’e vermeyi sever: “gitmen gerektiğini sanmıyorum”.' },
        { yanlis: 'Do you think should I call him?', dogru: 'Do you think I should call him?', neden: 'Soru {Do you think} ile kuruldu. İçerideki cümle düz sırayla devam eder.' },
        { yanlis: 'I should buy bread yesterday, but I forgot.', dogru: 'I should have bought bread yesterday, but I forgot.', neden: 'Dün geçti ve ekmek alınmadı: {should have bought}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'You should have called me.', durum: 'Dün gece yağmurda yürüdüğünü duyan arkadaşın bunu söylüyor. Ne demek istiyor?', secenekTr: true,
        secenek: ['Beni aramalıydın, ama aramadın.', ['Beni araman gerekiyor, hemen ara.', 'Bu {You should call me} olurdu. {should have called} geçmişe bakıyor.'], ['Beni aradığın iyi oldu.', '{should have} tersini söyler: doğrusu buydu, ama olmadı.']],
        tr: 'Beni aramalıydın.', neden: '{should have} + üçüncü biçim: doğrusu buydu, olmadı.', ipucu: ['Aradın mı, aramadın mı?', '{should have} geriye bakıyor.'] },
      { id: 'n2', tur: 'diz', durum: 'Arkadaşın üç gündür öksürüyor.', tr: 'Bir doktora görünmelisin.', parca: ['You', 'should', 'see', 'a doctor.'], sahte: ['to see'],
        neden: 'Tavsiye: {should} + yalın fiil, araya {to} girmez.', ipucu: ['{should} de {can} ve {must} gibi davranır. Yanına {to} alır mı?', '“Doktora görünmek” İngilizcede {see a doctor}.'] },
      { id: 'n3', tur: 'sec', durum: 'Deniz gözleri kapanarak direksiyona yürüyor.', cumle: 'You’re too tired. You ___ now.',
        secenek: ['shouldn’t drive', ['should drive', 'Çok yorgun. Tavsiyen araba kullanmaması.'], ['shouldn’t to drive', '{shouldn’t} yanında {to} olmaz.']],
        tr: 'Çok yorgunsun. Şimdi araba kullanmamalısın.', neden: 'Yasaklamıyor, onun iyiliği için uyarıyorsun. Tavsiyenin olumsuzu {shouldn’t}, yanındaki fiil yalın.', ipucu: ['Yorgun biri araba kullanmalı mı?', '{shouldn’t} yanında fiil yalın.'] },
      { id: 'n4', tur: 'yaz', zaman: 'kalip', kok: 'try', fiil: 'should / try', durum: 'Komşun yeni açılan pastanenin böreğini anlatıyorsun.', cumle: 'The pastries there are great. You ___ them.', cevap: ['should try', 'ought to try', 'must try', 'have to try'],
        tr: 'Oradaki börekler harika. Denemelisin.', neden: 'İçten bir tavsiye: {should try}. Coşkunu artırmak istersen {must try}.', ipucu: ['“Denemelisin” diyorsun, ama emir vermiyorsun.', 'Dostça tavsiye: {should} + yalın fiil.'] },
      { id: 'n5', tur: 'sec', durum: 'Kargo dün gelecekti, bugün de yok.', cumle: 'Where’s my parcel? It ___ here by now.',
        secenek: ['should be', ['should is', '{should} yanında {is} yalın hâline döner: {be}.'], ['should to be', '{should} yanında {to} olmaz.']],
        tr: 'Paketim nerede? Şimdiye kadar burada olmalıydı.', neden: 'Olması gereken ile olan uyuşmuyor: {should be}.', ipucu: ['Paket burada mı? Olması gereken ne?', '{should} yanında {be}’nin hangi biçimi?'] },
      { id: 'n6', tur: 'diz', durum: 'Kararsızsın, arkadaşına fikrini soruyorsun.', tr: 'Sence ona söylemeli miyim?', parca: ['Do', 'you think', 'I', 'should', 'tell', 'him?'], sahte: ['to tell'],
        neden: 'Soru {Do you think} ile kurulur, içeride sıra düz: {I should tell}.', ipucu: ['“Sence” = {Do you think}.', 'İçerideki cümlede özne önce gelir.'] },
      { id: 'n7', tur: 'yaz', zaman: 'kalip', kok: 'bring', fiil: 'should / have / bring', durum: 'Piknikte yağmur başladı, şemsiye evde.', cumle: 'We ___ an umbrella.', cevap: ['should have brought', 'ought to have brought'],
        tani: { 'should bring': 'Bu gelecekteki bir gezi için olurdu. Piknik başladı, şemsiye evde: {should have brought}.' },
        tr: 'Şemsiye getirmeliydik.', neden: 'Doğrusu buydu, olmadı: {should have} + üçüncü biçim.', ipucu: ['Şemsiye yanınızda mı, evde mi kaldı?', '{have} yanında üçüncü biçim: {bring, brought, ...}'] },
      { id: 'n8', tur: 'sec', durum: 'Bir oturuşta bir paket cips yedin.', cumle: 'I feel sick. I ___ all those crisps.',
        secenek: ['shouldn’t have eaten', ['shouldn’t eat', 'Yedin bile. Geçmişteki pişmanlık {have} + üçüncü biçim ister.'], ['shouldn’t have ate', '{have} yanında üçüncü biçim gelir: {eaten}.']],
        tr: 'Midem bulanıyor. O kadar cipsi yememeliydim.', neden: 'Yaptın, keşke yapmasaydın: {shouldn’t have eaten}.', ipucu: ['Cipsler yendi bile. Pişmanlık geriye bakıyor.', '{have} yanında üçüncü biçim: {eat, ate, ...}'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'say', fiil: 'should / say', durum: 'Nora patronundan zam istemek istiyor, ne diyeceğini bilmiyor.', diyalog: [['Nora', 'I want more money, but I’m scared to ask.'], ['Sen', 'I think you ___ exactly that. Be honest!']], cevap: ['should say', 'ought to say'],
        tani: { 'must say': 'Kurallı ama bu bir baskı gibi duyulur. Fikrini yumuşakça söylemek için {should say}.' },
        tr: 'Bence tam da bunu söylemelisin. Dürüst ol!', neden: '{I think you should ...} yumuşak bir görüş bildirir.', ipucu: ['Emir değil, dostça bir fikir.'] },
      { id: 'o2', tur: 'yaz', zaman: 'kalip', kok: 'wear', fiil: 'I / should / wear', durum: 'Sam’in düğününe davetlisin, kıyafeti ona soruyorsun.', diyalog: [['Sen', 'What ___ to the wedding?'], ['Sam', 'Anything you like. It’s on the beach!']], cevap: ['should I wear', 'shall I wear', 'do you think I should wear'],
        tani: { 'I should wear': 'Soruda {should} öznenin önüne geçer: {should I wear}.', 'do I should wear': '{should} soruyu kendisi kurar, {do} gerekmez.' },
        tr: 'Düğüne ne giymeliyim?', neden: 'Fikir sorarken {should} öznenin önüne geçer.', ipucu: ['{should} yardımcı fiil. Soruda nereye gider?'] },
      { id: 'o3', tur: 'sec', secenekTr: true, durum: 'Kerem hastaydı ama işe gitti. İki arkadaşı farklı cümle kurdu.', diyalog: [['Ece', 'He should have stayed at home.'], ['Deniz', 'He must have stayed at home.']],
        secenek: ['Ece’ninki uygun: evde kalmalıydı ama kalmadı.', ['Deniz’inki uygun: evde kalmalıydı ama kalmadı.', '{must have stayed} bir çıkarım: “evde kalmış olmalı”. Oysa Kerem’in işe gittiğini biliyorlar.'], ['İkisi de aynı anlama gelir.', 'Türkçede “-malıydı” ile “-mış olmalı” ayrılır. İngilizcede de {should have} pişmanlık, {must have} tahmin bildirir.']],
        tr: 'Ece: Evde kalmalıydı. Deniz: Evde kalmış olmalı.', neden: '{should have}: doğrusu buydu, olmadı. {must have}: büyük olasılıkla oldu (Ünite 28).', ipucu: ['Kerem o gün gerçekten evde kaldı mı, yoksa işe mi gitti?'] },
      { id: 'o4', tur: 'uret', enAz: 4, durum: 'Nora sınavdan önceki gece hiç uyumamış ve kötü geçmiş. Ona nazikçe geçmişten bir şey, gelecekten iki şey söyle.', diyalog: [['Nora', 'I studied all night, and then I fell asleep in the exam!'], ['Sen', '...']],
        olcut: ['Geçmiş için {should have} ya da {shouldn’t have}.', 'Gelecek için {should} + yalın fiil.', 'Önce onu anladığımı gösterdim.'], ornek: 'Oh no, poor you! You should have slept for a few hours. Next time you should study a little every day. I think you should talk to your teacher, too. It should be fine!' },
      { id: 'o5', tur: 'sec', durum: 'Erken yola çıktınız, trafik boş. Müşteri varış saatini soruyor.', diyalog: [['Müşteri', 'What time will you be here?'], ['Sen', 'There’s no traffic, so we ___ by ten.']],
        secenek: ['should arrive', ['should arrived', '{should} yanında fiil yalın kalır.'], ['should have arrive', '{have} geçmişe bakar ve üçüncü biçim ister. Varış önünüzde.']],
        tr: 'Trafik yok, ona kadar varırız.', neden: 'Beklenti: her şey yolunda giderse {should arrive}.', ipucu: ['Tavsiye değil, beklenti. Yapı aynı.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'tell', fiil: 'should / not / have / tell', durum: 'Kerem sürprizi ağzından kaçırdı. Mina kızgın.', diyalog: [['Kerem', 'Ece knows about the party now. Sorry!'], ['Mina', 'You ___ her!']], cevap: ['shouldn’t have told', 'ought not to have told'],
        tani: { 'should not tell': 'Söylemiş bile. Geçmişteki sitem: {shouldn’t have told}.', 'should have told': 'Bu “söylemeliydin” olur. Mina tam tersini düşünüyor: {shouldn’t}.' },
        tr: 'Ona söylememeliydin!', neden: 'Oldu, olmamalıydı: {shouldn’t have} + üçüncü biçim.', ipucu: ['Olan oldu. {tell, told, ...}'] },
      { id: 'o7', tur: 'diz', durum: 'Arkadaşın pahalı bir kurs düşünüyor, sen pek emin değilsin.', tr: 'Bence bu kadar çok ödememelisin.', parca: ['I don’t', 'think', 'you', 'should', 'pay', 'so much.'], sahte: ['shouldn’t'],
        neden: 'İngilizce olumsuzu öğüdün içine değil, düşüncenin başına koyar. Böyle söyleyince daha yumuşak duyulur.', ipucu: ['Ünite 22’deki “sanmıyorum” düzeni burada da geçerli.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 6, durum: 'Kendine bir mektup yaz: geçen yıl yapman gereken iki şey, yapmaman gereken bir şey ve gelecek yıl için üç tavsiye.',
        olcut: ['Geçmiş {should have / shouldn’t have} + üçüncü biçim.', 'Gelecek {should} + yalın fiil.', 'Kendime kızmadım, dostça konuştum.'], ornek: 'I should have started running in spring. I should have visited my friends more. I shouldn’t have worked every weekend. This year I should say no more often. I should cook at home. I should sleep eight hours, and I should be kinder to myself.' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Köşe yazarı oldun. Bir okur soruyor: “Komşum her gece müzik çalıyor, ne yapmalıyım?” Cevap yaz: iki tavsiye, bir “bence yapma”, bir beklenti.', kariyer: 'Köşe yazarı oldun. Bir okur soruyor: “Müdürüm fikirlerimi kendi fikriymiş gibi anlatıyor, ne yapmalıyım?” Cevap yaz: iki tavsiye, bir “bence yapma”, bir beklenti.',
        olcut: ['{I think you should} ve {I don’t think you should} geçti.', 'Beklenti cümlem {should be} ya da {shouldn’t be}.', 'Nedenlerimi söyledim.'], ornek: 'I understand your problem. First, you should talk to your manager alone. You should also send your ideas by email. I don’t think you should complain to everyone in the office. If you stay calm, it shouldn’t be difficult. Good luck!' },
      { id: 'z3', tur: 'uret', enAz: 4, durum: 'Bir film, dizi ya da masal kahramanı seç. Nerede hata yaptı? {should have} ve {shouldn’t have} ile üç şey söyle, sonra senin yerinde olsa ne yapması gerektiğini ekle.',
        olcut: ['Üçüncü biçimlerim doğru.', 'Hem olumlu hem olumsuz pişmanlık var.', 'Hikâyeyi bilmeyen biri de anlayabilir.'], ornek: 'Little Red Riding Hood shouldn’t have talked to the wolf. She should have stayed on the path. She should have looked at those big teeth! Children should always listen to their mothers.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Listeler {should} sever: {10 films you should see}. Bir başlık bul. Katılıyor musun? Sonra kendi şehrin ya da mesleğin için üç maddelik bir {should} listesi yaz.',
        olcut: ['Gerçek bir {should} başlığı buldum.', 'Katılıp katılmadığımı söyledim.', 'Listemde bir {shouldn’t} de var.'], ornek: '10 films you should see: I agree with only three! My list for new teachers: You should learn their names on the first day. You should smile. You shouldn’t take work home every night.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'It’s a very good book. You ___ it.', secenek: ['should read', ['should reading', '{should} yanında fiil yalın kalır.'], ['should to read', '{should} yanında {to} olmaz.'], ['should have read it and', 'Bu geçmişe bakar ve cümle yarım kalır.']], tr: 'Çok iyi bir kitap. Okumalısın.', neden: 'Tavsiye: {should} + yalın fiil.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'leave', fiil: 'should / have / leave', cumle: 'We missed the train. We ___ home earlier.', cevap: ['should have left', 'ought to have left'], tani: { 'should leave': 'Tren kaçtı bile. Geçmişteki pişmanlık: {should have left}.' }, tr: 'Treni kaçırdık. Evden daha erken çıkmalıydık.', neden: 'Doğrusu buydu, olmadı: {should have left}.' },
      { id: 'h3', tur: 'sec', cumle: 'This bill is wrong. It ___ 40 lira, not 400.', secenek: ['should be', ['should is', '{should} yanında yalın {be} gelir.'], ['should being', '{should} yanında {-ing} olmaz.'], ['shouldn’t be', 'Doğru tutarı söylüyorsun: olması gereken 40.']], tr: 'Bu hesap yanlış. 400 değil, 40 lira olmalı.', neden: 'Olması gerekeni söylüyorsun: {should be}.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'spend', fiil: 'should / not / have / spend', cumle: 'I’ve got no money left. I ___ it all on shoes.', cevap: ['shouldn’t have spent'], tani: { 'should not spend': 'Para gitti bile: {shouldn’t have spent}.' }, tr: 'Hiç param kalmadı. Hepsini ayakkabıya harcamamalıydım.', neden: 'Yaptın, keşke yapmasaydın: {shouldn’t have spent}.' },
      { id: 'h5', tur: 'sec', cumle: 'Do you think ___ him a second chance?', secenek: ['we should give', ['should we give', 'Soru {Do you think} ile kuruldu. İçeride sıra düz.'], ['we should giving', '{should} yanında fiil yalın kalır.'], ['we should to give', '{should} yanında {to} olmaz.']], tr: 'Sence ona ikinci bir şans vermeli miyiz?', neden: '{Do you think} + düz sıra: {we should give}.' },
      { id: 'h6', tur: 'diz', tr: 'Sınav zor olmamalı.', parca: ['The exam', 'shouldn’t', 'be', 'difficult.'], sahte: ['isn’t'], neden: 'Beklenti: {shouldn’t be}. Zor olmasını beklemiyorsun.' }
    ],

    uret: [
      function () {
        var s = R.sec(TAVSIYE[T.ayar.oku('baglam')] || TAVSIYE.gunluk);
        return { tur: 'yaz', zaman: 'kalip', kok: s[1], fiil: 'should / ' + s[1], cumle: s[0] + ' You ___ ' + s[2] + '.', cevap: ['should ' + s[1], 'ought to ' + s[1]], tr: s[3] + ' ' + s[4], kural: 'Tavsiye: {should} + yalın fiil.', neden: 'Dostça tavsiye: {should ' + s[1] + '}.' };
      },
      function () {
        var p = R.sec(PISMAN), v3 = T.dil.v3(p[2]), t = {};
        t[T.dil.duzle(p[1] + ' ' + p[2])] = 'Olan oldu. Geçmişteki pişmanlık {have} + üçüncü biçim ister: {' + p[1] + ' have ' + v3 + '}.';
        return { tur: 'yaz', zaman: 'kalip', kok: p[2], fiil: p[1].replace('n’t', ' / not') + ' / have / ' + p[2], tani: t, cumle: p[0] + ' I ___ ' + p[3] + '.', cevap: [p[1] + ' have ' + v3], tr: p[4] + ' ' + p[5], neden: 'Pişmanlık: {' + p[1] + ' have} + {' + v3 + '}.' };
      },
      function () {
        var p = R.sec(PISMAN), v3 = T.dil.v3(p[2]), ters = p[1] === 'should' ? 'shouldn’t' : 'should';
        return { tur: 'sec', cumle: p[0] + ' I ___ ' + p[3] + '.',
          secenek: [p[1] + ' have ' + v3, [ters + ' have ' + v3, 'Sonuca bak: pişmanlık tam tersi yönde.'], [p[1] + ' ' + v3, '{' + p[1] + '} ile üçüncü biçim arasında {have} gerekir.'], [p[1] + ' has ' + v3, '{' + p[1] + '} yanında {has} değil {have} gelir.']],
          tr: p[4] + ' ' + p[5], neden: 'Geçmişteki pişmanlık: {' + p[1] + ' have} + üçüncü biçim.' };
      }
    ]
  });
})();
