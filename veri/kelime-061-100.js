/* Kelime 61-100. Seçim ve sıra: New General Service List 1.2 (Browne, Culligan, Phillips; CC BY-SA 4.0).
   Kural önceki dosyalarla aynı: isim, fiil ve sıfatlar sırayla alındı. Zarflar, edatlar, kipler (might, must)
   ve belirleyiciler (every, few) atlandı. sira: NGSL 1.2 sıklık sırası. */
(function () {
  'use strict';
  window.Temas.kelimeler([
    { id: 'high', en: 'high', tr: 'yüksek', tur: 'sıfat', sira: 148, bicim: 'high, higher, highest', not: 'Dağ, duvar, fiyat, ateş için {high}; insan ve ağaç boyu için {tall}.', cumle: {
      genis: ['Rents [are|be] very *high* in this area.', 'Bu bölgede kiralar çok yüksek.'], simdi: ['The kids [are climbing|climb] a *high* wall.', 'Çocuklar yüksek bir duvara tırmanıyor.'],
      gecmis: ['She [had|have] a *high* temperature last night.', 'Dün gece ateşi yüksekti.'], gelecek: ['The new shelves [will be|be] too *high* for me.', 'Yeni raflar benim için fazla yüksek olacak.'] } },
    { id: 'different', en: 'different', tr: 'farklı', tur: 'sıfat', sira: 149, bicim: 'different, more different', not: 'Karşılaştırırken yanına çoğunlukla {from} gelir: {My job is different from yours.}', cumle: {
      genis: ['My two sisters [are|be] very *different*.', 'İki ablam birbirinden çok farklı.'], simdi: ['We [are trying|try] a *different* restaurant tonight.', 'Bu akşam farklı bir lokanta deniyoruz.'],
      gecmis: ['He [took|take] a *different* bus this morning.', 'Bu sabah farklı bir otobüse bindi.'], gelecek: ['Next year [will be|be] *different*.', 'Gelecek yıl farklı olacak.'] } },
    { id: 'end', en: 'end', tr: 'son, uç', tur: 'isim', sira: 152, bicim: 'end, ends', not: '{at the end of} bir şeyin sonunda, {in the end} ise “sonunda, neticede” demektir.', cumle: {
      genis: ['The bakery [is|be] at the *end* of the street.', 'Fırın sokağın sonunda.'], simdi: ['They [are waiting|wait] at the *end* of the line.', 'Kuyruğun sonunda bekliyorlar.'],
      gecmis: ['I [cried|cry] at the *end* of the film.', 'Filmin sonunda ağladım.'], gelecek: ['We [will finish|finish] by the *end* of the week.', 'Haftanın sonuna kadar bitireceğiz.'] } },
    { id: 'live', en: 'live', tr: 'yaşamak; oturmak', tur: 'fiil', sira: 153, bicim: 'live / lives, living, lived', not: 'Kalıcıysa yalın, geçiciyse {-ing}: {I live in Muğla. I’m living with a friend this month.}', cumle: {
      genis: ['My best friend [lives|live] next door.', 'En yakın arkadaşım yan evde oturuyor.'], simdi: ['We [are living|live] with my parents until June.', 'Hazirana kadar annemlerle yaşıyoruz.'],
      gecmis: ['She [lived|live] in Bursa for two years.', 'İki yıl Bursa’da yaşadı.'], gelecek: ['They [will live|live] near the sea one day.', 'Bir gün denize yakın yaşayacaklar.'] } },
    { id: 'world', en: 'world', tr: 'dünya', tur: 'isim', sira: 156, bicim: 'world, worlds', not: '“Dünyada” derken {in the world}: {the best tea in the world}.', cumle: {
      genis: ['My aunt [makes|make] the best soup in the *world*.', 'Teyzem dünyanın en güzel çorbasını yapar.'], simdi: ['The *world* [is changing|change] very fast.', 'Dünya çok hızlı değişiyor.'],
      gecmis: ['He [travelled|travel] around the *world* by bike.', 'Bisikletle dünyayı dolaştı.'], gelecek: ['People all over the *world* [will watch|watch] the match.', 'Maçı dünyanın her yerinden insanlar izleyecek.'] } },
    { id: 'week', en: 'week', tr: 'hafta', tur: 'isim', sira: 157, bicim: 'week, weeks', not: '{last week, next week, this week} önüne {in} ya da {on} almaz.', cumle: {
      genis: ['I [swim|swim] twice a *week*.', 'Haftada iki kez yüzerim.'], simdi: ['She [is working|work] from home this *week*.', 'Bu hafta evden çalışıyor.'],
      gecmis: ['We [had|have] a lot of rain last *week*.', 'Geçen hafta çok yağmur yağdı.'], gelecek: ['The doctor [will see|see] you next *week*.', 'Doktor sizi gelecek hafta görecek.'] } },
    { id: 'play', en: 'play', tr: 'oynamak; çalmak', tur: 'fiil', sira: 158, bicim: 'play / plays, playing, played', not: 'Oyun ve spor için artikelsiz: {play chess}. Çalgı için çoğunlukla {the} ile: {play the piano}.', cumle: {
      genis: ['Our neighbour [plays|play] the drums at night.', 'Komşumuz geceleri davul çalar.'], simdi: ['The children [are playing|play] in the garden.', 'Çocuklar bahçede oynuyor.'],
      gecmis: ['We [played|play] cards until midnight.', 'Gece yarısına kadar kâğıt oynadık.'], gelecek: ['He [will play|play] you his new song.', 'Sana yeni şarkısını çalacak.'] } },
    { id: 'home', en: 'home', tr: 'ev, yuva', tur: 'isim', sira: 161, bicim: 'home, homes', not: '{go home, come home, get home}: araya {to} girmez. Evde olmak için {at home}.', cumle: {
      genis: ['I usually [have|have] lunch at *home*.', 'Öğle yemeğini genellikle evde yerim.'], simdi: ['Dad [is driving|drive] *home* from work.', 'Babam işten arabayla eve dönüyor.'],
      gecmis: ['She [left|leave] *home* at seven.', 'Evden yedide çıktı.'], gelecek: ['I [will walk|walk] *home* after the film.', 'Filmden sonra eve yürüyeceğim.'] } },
    { id: 'include', en: 'include', tr: 'içermek, kapsamak', tur: 'fiil', sira: 163, bicim: 'include / includes, included', not: '“İçermek” bir durumdur, {-ing} almaz: {The price includes breakfast.} Şimdiki zaman cümlesinde süren iş {check}.', cumle: {
      genis: ['The price [includes|include] breakfast.', 'Fiyata kahvaltı dahil.'], simdi: ['He [is checking|check] what the ticket prices *include*.', 'Bilet fiyatlarına nelerin dahil olduğuna bakıyor.'],
      gecmis: ['The bill [included|include] two extra coffees.', 'Hesaba fazladan iki kahve eklenmişti.'], gelecek: ['The tour [will include|include] a boat trip.', 'Tura bir tekne gezisi de dahil olacak.'] } },
    { id: 'course', en: 'course', tr: 'kurs, ders', tur: 'isim', sira: 164, bicim: 'course, courses', not: '{of course} “tabii ki” demektir. Restoranda {main course} ana yemektir.', cumle: {
      genis: ['The *course* [starts|start] in September.', 'Kurs eylülde başlıyor.'], simdi: ['I [am taking|take] an online *course* in design.', 'İnternetten bir tasarım kursuna katılıyorum.'],
      gecmis: ['She [did|do] a first aid *course* last year.', 'Geçen yıl ilk yardım kursuna gitti.'], gelecek: ['This *course* [will help|help] you at work.', 'Bu kurs işinde sana yardımcı olacak.'] } },
    { id: 'house', en: 'house', tr: 'ev (bina)', tur: 'isim', sira: 165, bicim: 'house, houses', not: '{house} binadır, {home} yaşadığın yerdir: {It’s a small house, but it’s my home.}', cumle: {
      genis: ['Their *house* [has|have] a red door.', 'Evlerinin kırmızı bir kapısı var.'], simdi: ['We [are painting|paint] the *house* this weekend.', 'Bu hafta sonu evi boyuyoruz.'],
      gecmis: ['My grandparents [built|build] this *house*.', 'Bu evi dedemle ninem yaptı.'], gelecek: ['They [will sell|sell] the *house* in spring.', 'Evi ilkbaharda satacaklar.'] } },
    { id: 'report', en: 'report', tr: 'rapor; haber', tur: 'isim', sira: 166, bicim: 'report, reports', not: 'Fiil olarak “bildirmek”: {I reported the problem.}', cumle: {
      genis: ['The weather *report* [comes|come] on after the news.', 'Hava durumu haberlerden sonra başlar.'], simdi: ['Mina [is writing|write] the monthly *report*.', 'Mina aylık raporu yazıyor.'],
      gecmis: ['I [sent|send] my *report* on Friday.', 'Raporumu cuma günü gönderdim.'], gelecek: ['The manager [will read|read] your *report* tonight.', 'Müdür raporunu bu akşam okuyacak.'] } },
    { id: 'group', en: 'group', tr: 'grup', tur: 'isim', sira: 167, bicim: 'group, groups', not: '{a group of} + çoğul isim: {a group of tourists}.', cumle: {
      genis: ['Our walking *group* [meets|meet] on Sundays.', 'Yürüyüş grubumuz pazar günleri buluşur.'], simdi: ['A *group* of students [is waiting|wait] outside.', 'Dışarıda bir grup öğrenci bekliyor.'],
      gecmis: ['We [made|make] a *group* chat for the trip.', 'Gezi için bir grup sohbeti kurduk.'], gelecek: ['The guide [will take|take] the second *group* at ten.', 'Rehber ikinci grubu onda gezdirecek.'] } },
    { id: 'case', en: 'case', tr: 'durum; dava; kılıf, kutu', tur: 'isim', sira: 168, bicim: 'case, cases', not: '{in case} “olur da” demektir: {Take an umbrella in case it rains.} Ünite 114’te açacağız.', cumle: {
      genis: ['In most *cases*, the medicine [works|work] in an hour.', 'Çoğu durumda ilaç bir saatte etki eder.'], simdi: ['The police [are looking|look] at the *case* again.', 'Polis davaya yeniden bakıyor.'],
      gecmis: ['I [bought|buy] a new *case* for my phone.', 'Telefonuma yeni bir kılıf aldım.'], gelecek: ['In that *case*, I [will come|come] by train.', 'O durumda trenle gelirim.'] } },
    { id: 'woman', en: 'woman', tr: 'kadın', tur: 'isim', sira: 169, bicim: 'woman (tekil), women (çoğul)', not: 'Çoğulu {women}; yazıda yalnızca {a}, {e} olur, seste ilk hece değişir: /wimin/.', cumle: {
      genis: ['That *woman* [runs|run] the flower shop.', 'O kadın çiçekçi dükkânını işletiyor.'], simdi: ['Two *women* [are asking|ask] for you.', 'İki kadın seni soruyor.'],
      gecmis: ['A young *woman* [gave|give] me her seat.', 'Genç bir kadın bana yerini verdi.'], gelecek: ['The *women* in our team [will present|present] the project.', 'Projeyi ekibimizdeki kadınlar sunacak.'] } },
    { id: 'book', en: 'book', tr: 'kitap', tur: 'isim', sira: 171, bicim: 'book, books', not: 'Fiil olarak “yer ayırtmak” demektir: {I booked a table for two.}', cumle: {
      genis: ['She [keeps|keep] a *book* in her bag.', 'Çantasında hep bir kitap bulundurur.'], simdi: ['I [am looking|look] for a *book* about bees.', 'Arılar hakkında bir kitap arıyorum.'],
      gecmis: ['We [found|find] an old *book* in the attic.', 'Tavan arasında eski bir kitap bulduk.'], gelecek: ['You [will love|love] this *book*.', 'Bu kitaba bayılacaksın.'] } },
    { id: 'family', en: 'family', tr: 'aile', tur: 'isim', sira: 172, bicim: 'family, families', not: '“Dört kişilik bir aile”: {a family of four}.', cumle: {
      genis: ['My *family* [comes|come] from Rize.', 'Ailem Rizeli.'], simdi: ['A new *family* [is moving|move] in upstairs.', 'Üst kata yeni bir aile taşınıyor.'],
      gecmis: ['We [had|have] a big *family* dinner on Sunday.', 'Pazar günü kalabalık bir aile yemeği yedik.'], gelecek: ['I [will spend|spend] the holiday with my *family*.', 'Bayramı ailemle geçireceğim.'] } },
    { id: 'seem', en: 'seem', tr: 'gibi görünmek', tur: 'fiil', sira: 173, bicim: 'seem / seems, seemed', not: '{seem} bir izlenim bildirir ve {-ing} almaz: {You seem tired.} Şimdiki zaman cümlesinde süren iş {try}.', cumle: {
      genis: ['Your new boss [seems|seem] nice.', 'Yeni patronun iyi birine benziyor.'], simdi: ['He [is trying|try] to *seem* calm.', 'Sakin görünmeye çalışıyor.'],
      gecmis: ['The exam [seemed|seem] easy at first.', 'Sınav başta kolay göründü.'], gelecek: ['It [will seem|seem] strange for a few days.', 'Birkaç gün garip gelecek.'] } },
    { id: 'let', en: 'let', tr: 'izin vermek, bırakmak', tur: 'fiil', sira: 174, bicim: 'let / lets, letting, let', not: 'Üç biçimi aynı: {let, let, let}. Ardından yalın fiil gelir, {to} girmez: {Let me help.}', cumle: {
      genis: ['She [lets|let] her kids stay up on Fridays.', 'Cuma akşamları çocuklarının geç yatmasına izin verir.'], simdi: ['They [are letting|let] people in now.', 'Şimdi insanları içeri alıyorlar.'],
      gecmis: ['My brother [let|let] me drive his car.', 'Abim arabasını kullanmama izin verdi.'], gelecek: ['I [will let|let] you know tomorrow.', 'Sana yarın haber veririm.'] } },
    { id: 'kind', en: 'kind', tr: 'tür, çeşit', tur: 'isim', sira: 176, bicim: 'kind, kinds', not: 'Sıfat olarak “nazik, iyi yürekli”: {That’s very kind of you.}', cumle: {
      genis: ['I [like|like] this *kind* of music.', 'Bu tür müziği severim.'], simdi: ['The shop [is selling|sell] three *kinds* of honey today.', 'Dükkân bugün üç çeşit bal satıyor.'],
      gecmis: ['I [bought|buy] the wrong *kind* of milk.', 'Yanlış tür süt aldım.'], gelecek: ['A new *kind* of phone [will come|come] out next month.', 'Gelecek ay yeni bir telefon türü çıkacak.'] } },
    { id: 'keep', en: 'keep', tr: 'tutmak, saklamak; sürdürmek', tur: 'fiil', sira: 177, bicim: 'keep / keeps, keeping, kept', not: '{keep} + {-ing} “durmadan yapmak” demektir: {She keeps calling me.}', cumle: {
      genis: ['We [keep|keep] the keys in a blue bowl.', 'Anahtarları mavi bir kâsede tutarız.'], simdi: ['The noise [is keeping|keep] me awake.', 'Gürültü beni uyutmuyor.'],
      gecmis: ['She [kept|keep] all his letters.', 'Onun bütün mektuplarını sakladı.'], gelecek: ['I [will keep|keep] your secret.', 'Sırrını saklayacağım.'] } },
    { id: 'hear', en: 'hear', tr: 'duymak', tur: 'fiil', sira: 178, bicim: 'hear / hears, heard', not: '{hear} kulağına gelmektir ve normalde {-ing} almaz; o an için {I can hear} denir. Bilerek kulak vermek {listen to}.', cumle: {
      genis: ['I [hear|hear] the birds every morning.', 'Her sabah kuşları duyarım.'], simdi: ['She [is leaning|lean] closer to *hear* better.', 'Daha iyi duymak için yaklaşıyor.'],
      gecmis: ['We [heard|hear] a strange noise.', 'Garip bir ses duyduk.'], gelecek: ['You [will hear|hear] from us on Monday.', 'Pazartesi bizden haber alacaksınız.'] } },
    { id: 'system', en: 'system', tr: 'sistem, düzen', tur: 'isim', sira: 179, bicim: 'system, systems', not: '{the system is down}: sistem çalışmıyor.', cumle: {
      genis: ['The heating *system* [makes|make] a funny noise.', 'Isıtma sistemi tuhaf bir ses çıkarıyor.'], simdi: ['We [are testing|test] a new booking *system*.', 'Yeni bir rezervasyon sistemi deniyoruz.'],
      gecmis: ['The *system* [crashed|crash] twice yesterday.', 'Sistem dün iki kez çöktü.'], gelecek: ['The new *system* [will save|save] us hours.', 'Yeni sistem bize saatler kazandıracak.'] } },
    { id: 'question', en: 'question', tr: 'soru', tur: 'isim', sira: 181, bicim: 'question, questions', not: 'Soru {ask} edilir: {ask a question}. {make a question} denmez.', cumle: {
      genis: ['My son [asks|ask] a hundred *questions* a day.', 'Oğlum günde yüz soru sorar.'], simdi: ['She [is answering|answer] your *question* right now.', 'Şu anda soruna cevap veriyor.'],
      gecmis: ['Nobody [understood|understand] the last *question*.', 'Son soruyu kimse anlamadı.'], gelecek: ['I [will answer|answer] all your *questions* later.', 'Bütün sorularını sonra cevaplayacağım.'] } },
    { id: 'big', en: 'big', tr: 'büyük', tur: 'sıfat', sira: 184, bicim: 'big, bigger, biggest', not: 'Konuşmada {big}, ölçü ve resmî yazıda {large} daha sık. Kardeş için {big} “büyük, abla/ağabey” demektir: {my big sister}.', cumle: {
      genis: ['This sofa [is|be] too *big* for the room.', 'Bu koltuk oda için fazla büyük.'], simdi: ['They [are planning|plan] a *big* party.', 'Büyük bir parti planlıyorlar.'],
      gecmis: ['I [made|make] a *big* mistake.', 'Büyük bir hata yaptım.'], gelecek: ['Tomorrow [will be|be] a *big* day for you.', 'Yarın senin için büyük bir gün olacak.'] } },
    { id: 'set', en: 'set', tr: 'ayarlamak, kurmak', tur: 'fiil', sira: 185, bicim: 'set / sets, setting, set', not: 'Üç biçimi aynı: {set, set, set}. {set the table} sofrayı kurmak, {set an alarm} alarm kurmak.', cumle: {
      genis: ['Kerem [sets|set] three alarms every night.', 'Kerem her gece üç alarm kurar.'], simdi: ['The kids [are setting|set] the table.', 'Çocuklar sofrayı kuruyor.'],
      gecmis: ['We [set|set] a date for the wedding last night.', 'Dün gece düğün için tarih belirledik.'], gelecek: ['I [will set|set] a reminder.', 'Bir hatırlatıcı kuracağım.'] } },
    { id: 'small', en: 'small', tr: 'küçük', tur: 'sıfat', sira: 186, bicim: 'small, smaller, smallest', not: '{small} yalnızca boyutu söyler, {little} çoğunlukla sevgi de katar: {a little dog}.', cumle: {
      genis: ['Our kitchen [is|be] *small* but sunny.', 'Mutfağımız küçük ama güneşli.'], simdi: ['They [are looking|look] for a *small* flat.', 'Küçük bir daire arıyorlar.'],
      gecmis: ['He [opened|open] a *small* cafe near the school.', 'Okulun yakınında küçük bir kafe açtı.'], gelecek: ['These shoes [will be|be] too *small* next year.', 'Bu ayakkabılar gelecek yıl küçük gelecek.'] } },
    { id: 'study', en: 'study', tr: 'ders çalışmak, okumak', tur: 'fiil', sira: 187, bicim: 'study / studies, studying, studied', not: 'Ders için {study}, iş için {work}: {I’m studying for an exam. I’m working in a shop.}', cumle: {
      genis: ['She [studies|study] law in Ankara.', 'Ankara’da hukuk okuyor.'], simdi: ['I [am studying|study] for my driving test.', 'Ehliyet sınavıma çalışıyorum.'],
      gecmis: ['We [studied|study] together at the library.', 'Kütüphanede birlikte ders çalıştık.'], gelecek: ['He [will study|study] music next year.', 'Gelecek yıl müzik okuyacak.'] } },
    { id: 'follow', en: 'follow', tr: 'takip etmek, izlemek', tur: 'fiil', sira: 188, bicim: 'follow / follows, following, followed', not: '“Seni anlıyorum, söylediğini takip ediyorum” anlamı da var: {Sorry, I don’t follow.}', cumle: {
      genis: ['The dog [follows|follow] me everywhere.', 'Köpek beni her yerde takip eder.'], simdi: ['I think that car [is following|follow] us.', 'Sanırım o araba bizi takip ediyor.'],
      gecmis: ['We [followed|follow] the signs to the beach.', 'Plaja giden tabelaları izledik.'], gelecek: ['You go first and I [will follow|follow] you.', 'Sen önden git, ben seni takip ederim.'] } },
    { id: 'begin', en: 'begin', tr: 'başlamak', tur: 'fiil', sira: 189, bicim: 'begin / begins, beginning, began', not: '{start} ile aynı anlamda, biraz daha resmî. Üç biçimi: {begin, began, begun}.', cumle: {
      genis: ['School [begins|begin] at half past eight.', 'Okul sekiz buçukta başlar.'], simdi: ['Sorry, the show [is beginning|begin]. Call me later.', 'Kusura bakma, gösteri başlıyor. Beni sonra ara.'],
      gecmis: ['It [began|begin] to rain during the picnic.', 'Piknik sırasında yağmur başladı.'], gelecek: ['The work [will begin|begin] in March.', 'Çalışmalar martta başlayacak.'] } },
    { id: 'important', en: 'important', tr: 'önemli', tur: 'sıfat', sira: 190, bicim: 'important, more important', not: '{It’s important to} + yalın fiil: {It’s important to rest.}', cumle: {
      genis: ['Sleep [is|be] *important* for children.', 'Çocuklar için uyku önemlidir.'], simdi: ['She [is making|make] an *important* call.', 'Önemli bir telefon görüşmesi yapıyor.'],
      gecmis: ['I [forgot|forget] something *important*.', 'Önemli bir şeyi unuttum.'], gelecek: ['The next match [will be|be] very *important*.', 'Bir sonraki maç çok önemli olacak.'] } },
    { id: 'run', en: 'run', tr: 'koşmak; işletmek', tur: 'fiil', sira: 192, bicim: 'run / runs, running, ran', not: '{run a cafe} kafe işletmek, {run out of} -i tükenmek: {We’ve run out of milk.}', cumle: {
      genis: ['Her parents [run|run] a small hotel.', 'Annesiyle babası küçük bir otel işletiyor.'], simdi: ['Look, he [is running|run] for the bus!', 'Bak, otobüse yetişmek için koşuyor!'],
      gecmis: ['I [ran|run] five kilometres this morning.', 'Bu sabah beş kilometre koştum.'], gelecek: ['She [will run|run] the shop while I’m away.', 'Ben yokken dükkânı o işletecek.'] } },
    { id: 'turn', en: 'turn', tr: 'dönmek; çevirmek', tur: 'fiil', sira: 194, bicim: 'turn / turns, turning, turned', not: '{turn on} açmak, {turn off} kapatmak, {turn left} sola dönmek.', cumle: {
      genis: ['The leaves [turn|turn] yellow in October.', 'Yapraklar ekimde sararır.'], simdi: ['The bus [is turning|turn] into our street.', 'Otobüs sokağımıza dönüyor.'],
      gecmis: ['I [turned|turn] off the lights.', 'Işıkları kapattım.'], gelecek: ['She [will turn|turn] thirty in May.', 'Mayısta otuzuna basacak.'] } },
    { id: 'bring', en: 'bring', tr: 'getirmek', tur: 'fiil', sira: 196, bicim: 'bring / brings, bringing, brought', not: 'Buraya doğru {bring}, buradan uzağa {take}: {Bring me the map. Take this to Nora.}', cumle: {
      genis: ['Ece always [brings|bring] cake to the office.', 'Ece ofise hep pasta getirir.'], simdi: ['The waiter [is bringing|bring] our soup.', 'Garson çorbamızı getiriyor.'],
      gecmis: ['They [brought|bring] their dog to the party.', 'Partiye köpeklerini getirdiler.'], gelecek: ['I [will bring|bring] some snacks.', 'Atıştırmalık bir şeyler getiririm.'] } },
    { id: 'early', en: 'early', tr: 'erken', tur: 'sıfat', sira: 197, bicim: 'early, earlier, earliest', not: 'Zarf olarak da biçimi aynı: {an early train, I get up early}.', cumle: {
      genis: ['I [take|take] the *early* train on Mondays.', 'Pazartesileri erken trene binerim.'], simdi: ['We [are having|have] an *early* dinner tonight.', 'Bu akşam erken yemek yiyoruz.'],
      gecmis: ['You [were|be] ten minutes *early*.', 'On dakika erken geldin.'], gelecek: ['It [will be|be] an *early* start tomorrow.', 'Yarın erken başlayacağız.'] } },
    { id: 'hand', en: 'hand', tr: 'el', tur: 'isim', sira: 198, bicim: 'hand, hands', not: '{give me a hand} “bana yardım et” demektir.', cumle: {
      genis: ['She [writes|write] with her left *hand*.', 'Sol eliyle yazar.'], simdi: ['He [is washing|wash] his *hands*.', 'Ellerini yıkıyor.'],
      gecmis: ['I [burned|burn] my *hand* on the oven.', 'Elimi fırında yaktım.'], gelecek: ['I [will give|give] you a *hand* with those bags.', 'O çantalar için sana yardım ederim.'] } },
    { id: 'state', en: 'state', tr: 'durum, hâl; eyalet, devlet', tur: 'isim', sira: 199, bicim: 'state, states', not: '{in a bad state} “kötü durumda” demektir.', cumle: {
      genis: ['Your room [is|be] in a terrible *state*.', 'Odan berbat hâlde.'], simdi: ['They [are travelling|travel] from *state* to *state*.', 'Eyalet eyalet geziyorlar.'],
      gecmis: ['We [bought|buy] the flat in a bad *state*.', 'Daireyi kötü durumda aldık.'], gelecek: ['She [will start|start] at a *state* school.', 'Bir devlet okulunda başlayacak.'] } },
    { id: 'move', en: 'move', tr: 'hareket etmek; taşınmak', tur: 'fiil', sira: 200, bicim: 'move / moves, moving, moved', not: '“Taşınmak” tek başına {move}: {We moved in May.} Eve yerleşmek {move in}, evden çıkmak {move out}.', cumle: {
      genis: ['The cat never [moves|move] from that chair.', 'Kedi o sandalyeden hiç kıpırdamaz.'], simdi: ['My cousin [is moving|move] to Izmir.', 'Kuzenim İzmir’e taşınıyor.'],
      gecmis: ['We [moved|move] the table near the window.', 'Masayı pencerenin yanına çektik.'], gelecek: ['They [will move|move] house in July.', 'Temmuzda taşınacaklar.'] } },
    { id: 'money', en: 'money', tr: 'para', tur: 'isim', sira: 201, bicim: 'money (sayılmaz)', not: 'Tekildir ve çoğulu yok: {The money is on the table.} “Bir para” denmez, {some money} denir.', cumle: {
      genis: ['He [saves|save] a little *money* every month.', 'Her ay biraz para biriktirir.'], simdi: ['We [are spending|spend] too much *money*.', 'Çok fazla para harcıyoruz.'],
      gecmis: ['I [lent|lend] him some *money* last week.', 'Geçen hafta ona biraz borç verdim.'], gelecek: ['The school [will need|need] more *money*.', 'Okulun daha çok paraya ihtiyacı olacak.'] } },
    { id: 'fact', en: 'fact', tr: 'gerçek, bilgi', tur: 'isim', sira: 202, bicim: 'fact, facts', not: '{in fact} “aslında, hatta” demektir: {It’s cheap. In fact, it’s free.}', cumle: {
      genis: ['My son [knows|know] a lot of *facts* about space.', 'Oğlumun uzay hakkında bir sürü bilgisi var.'], simdi: ['The reporter [is checking|check] the *facts*.', 'Muhabir bilgileri kontrol ediyor.'],
      gecmis: ['She [told|tell] me a funny *fact* about cats.', 'Bana kediler hakkında komik bir bilgi verdi.'], gelecek: ['The *facts* [will surprise|surprise] you.', 'Gerçekler seni şaşırtacak.'] } }
  ]);
})();
