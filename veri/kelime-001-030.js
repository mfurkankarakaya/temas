/* Kelime 1-30. Seçim ve sıra: New General Service List 1.2 (Browne, Culligan, Phillips; CC BY-SA 4.0).
   Listenin başından itibaren ilk 30 isim, fiil ve sıfat alındı; the, of, will, not gibi dilbilgisi sözcükleri ile
   zarflar, zamirler ve first, right, last gibi sıra/konum sözcükleri atlandı. sira: NGSL 1.2 sıklık sırası.

   Cümle yazımı: [biçim|yalın fiil] = o zamanda çekimlenen fiil, *kelime* = öğretilen kelime (fiilin kendisi değilse).
   zaman sırası: genis (Simple Present), simdi (Present Continuous), gecmis (Simple Past), gelecek (Future). */
(function () {
  'use strict';
  window.Temas.kelimeler([
    { id: 'be', en: 'be', tr: 'olmak, bulunmak', tur: 'fiil', sira: 2, bicim: 'am / is / are, being, was / were', not: '{being} geçici davranış anlatır: {He is being funny} “şu an komiklik yapıyor”. Meslek ve özellikte {-ing} almaz.', cumle: {
      genis: ['My sister [is|be] a nurse.', 'Ablam hemşire.'], simdi: ['The children [are being|be] very quiet today.', 'Çocuklar bugün pek sessiz duruyor.'],
      gecmis: ['We [were|be] late for the bus.', 'Otobüse geç kaldık.'], gelecek: ['I [will be|be] at home after six.', 'Altıdan sonra evde olacağım.'] } },
    { id: 'have', en: 'have', tr: 'sahip olmak; yemek, içmek', tur: 'fiil', sira: 8, bicim: 'have / has, having, had', not: '“Sahip olmak” anlamında {-ing} almaz: {I have a car.} Yemek, mola, duş gibi etkinliklerde alır.', cumle: {
      genis: ['We [have|have] breakfast at eight.', 'Kahvaltıyı sekizde yaparız.'], simdi: ['They [are having|have] lunch in the garden.', 'Bahçede öğle yemeği yiyorlar.'],
      gecmis: ['I [had|have] a funny dream last night.', 'Dün gece komik bir rüya gördüm.'], gelecek: ['You [will have|have] your own desk next week.', 'Haftaya kendi masan olacak.'] } },
    { id: 'do', en: 'do', tr: 'yapmak', tur: 'fiil', sira: 21, bicim: 'do / does, doing, did', not: 'Soru ve olumsuz kuran {do} ile “yapmak” olan {do} aynı cümlede buluşabilir: {What do you do?}', cumle: {
      genis: ['Kerem [does|do] the dishes after dinner.', 'Kerem akşam yemeğinden sonra bulaşıkları yıkar.'], simdi: ['I [am doing|do] my homework now.', 'Şu an ödevimi yapıyorum.'],
      gecmis: ['She [did|do] a good job yesterday.', 'Dün iyi bir iş çıkardı.'], gelecek: ['We [will do|do] the shopping tomorrow.', 'Alışverişi yarın yapacağız.'] } },
    { id: 'say', en: 'say', tr: 'demek, söylemek', tur: 'fiil', sira: 30, bicim: 'say / says, saying, said', not: 'Levha, etiket ve yazılar da “der”: {The label says 20 minutes.}', cumle: {
      genis: ['The sign [says|say] “Closed”.', 'Tabelada “Kapalı” yazıyor.'], simdi: ['Listen! He [is saying|say] your name.', 'Dinle! Senin adını söylüyor.'],
      gecmis: ['Nobody [said|say] anything about the price.', 'Kimse fiyat hakkında bir şey söylemedi.'], gelecek: ['I [will say|say] hello to her for you.', 'Ona senden selam söyleyeceğim.'] } },
    { id: 'go', en: 'go', tr: 'gitmek', tur: 'fiil', sira: 31, bicim: 'go / goes, going, went', not: 'Yer adından önce {to} gelir: {go to school}. {go home} derken {to} düşer. Etkinlikte {go} + {-ing}: {go swimming}.', cumle: {
      genis: ['This road [goes|go] to the beach.', 'Bu yol plaja gider.'], simdi: ['It’s late, so we [are going|go] home now.', 'Geç oldu, şimdi eve gidiyoruz.'],
      gecmis: ['They [went|go] to the market on foot.', 'Pazara yürüyerek gittiler.'], gelecek: ['I [will go|go] with you next time.', 'Bir dahaki sefere seninle gideceğim.'] } },
    { id: 'know', en: 'know', tr: 'bilmek, tanımak', tur: 'fiil', sira: 41, bicim: 'know / knows, knew', not: '{know} tek başına {-ing} almaz: {I’m knowing} denmez. Tanıma süreci için {get to know} kullanılır.', cumle: {
      genis: ['She [knows|know] everyone in the building.', 'Binadaki herkesi tanır.'], simdi: ['I [am getting|get] to *know* my new neighbours.', 'Yeni komşularımı tanımaya başlıyorum.'],
      gecmis: ['He [knew|know] the answer, but he stayed quiet.', 'Cevabı biliyordu ama sustu.'], gelecek: ['You [will know|know] the result on Friday.', 'Sonucu cuma günü öğreneceksin.'] } },
    { id: 'get', en: 'get', tr: 'almak, edinmek; -leşmek', tur: 'fiil', sira: 43, bicim: 'get / gets, getting, got', not: '{get} + sıfat bir değişim anlatır: {get cold} soğumak, {get tired} yorulmak.', cumle: {
      genis: ['It [gets|get] cold here at night.', 'Burada geceleri hava soğur.'], simdi: ['The soup [is getting|get] cold.', 'Çorba soğuyor.'],
      gecmis: ['I [got|get] your message this morning.', 'Mesajını bu sabah aldım.'], gelecek: ['You [will get|get] an email in a few minutes.', 'Birkaç dakika içinde bir e-posta alacaksın.'] } },
    { id: 'like', en: 'like', tr: 'sevmek, hoşlanmak', tur: 'fiil', sira: 45, bicim: 'like / likes, liked', not: 'Duygu bildiren {like} normalde {-ing} almaz. Değişimi anlatmak için {learn to like}, {start to like} kullanılır.', cumle: {
      genis: ['My father [likes|like] old films.', 'Babam eski filmleri sever.'], simdi: ['My son [is learning|learn] to *like* vegetables.', 'Oğlum sebzeyi sevmeyi öğreniyor.'],
      gecmis: ['I [liked|like] the quiet music in that cafe.', 'O kafedeki sakin müziği sevdim.'], gelecek: ['You [will like|like] this song.', 'Bu şarkıyı seveceksin.'] } },
    { id: 'think', en: 'think', tr: 'düşünmek; sanmak', tur: 'fiil', sira: 47, bicim: 'think / thinks, thinking, thought', not: 'Görüş bildirirken yalın: {I think so.} Kafa yorarken {-ing}: {I’m thinking about it.}', cumle: {
      genis: ['I [think|think] this is the right street.', 'Bence doğru sokak bu.'], simdi: ['She [is thinking|think] about a new job.', 'Yeni bir iş düşünüyor.'],
      gecmis: ['We [thought|think] the shop was open.', 'Dükkânı açık sandık.'], gelecek: ['He [will think|think] about your idea tonight.', 'Fikrini bu gece düşünecek.'] } },
    { id: 'make', en: 'make', tr: 'yapmak, üretmek', tur: 'fiil', sira: 48, bicim: 'make / makes, making, made', not: 'Ortaya yeni bir şey çıkıyorsa {make}: {make soup, make a list}. Yerine getirilen işte {do}: {do the dishes}.', cumle: {
      genis: ['My grandmother [makes|make] great soup.', 'Anneannem harika çorba yapar.'], simdi: ['You [are making|make] a lot of noise.', 'Çok gürültü yapıyorsun.'],
      gecmis: ['I [made|make] a list last night.', 'Dün gece bir liste yaptım.'], gelecek: ['We [will make|make] a decision tomorrow.', 'Yarın bir karar vereceğiz.'] } },
    { id: 'time', en: 'time', tr: 'zaman, vakit; kez', tur: 'isim', sira: 49, bicim: 'time, times', not: '“Vakit” anlamında sayılmaz: {a lot of time}. “Kez” anlamında sayılır: {three times}.', cumle: {
      genis: ['*Time* [passes|pass] quickly at weekends.', 'Hafta sonları zaman çabuk geçer.'], simdi: ['We [are running|run] out of *time*.', 'Vaktimiz tükeniyor.'],
      gecmis: ['We [spent|spend] a lot of *time* in traffic.', 'Trafikte çok vakit geçirdik.'], gelecek: ['I [will find|find] *time* for you tomorrow.', 'Yarın sana vakit bulacağım.'] } },
    { id: 'see', en: 'see', tr: 'görmek; görüşmek', tur: 'fiil', sira: 50, bicim: 'see / sees, seeing, saw', not: 'Gözle görmek normalde {-ing} almaz: {I see a bird.} {be seeing}, “tanık olmak” veya “görüşmek” anlamında gelir.', cumle: {
      genis: ['I [see|see] the same driver every morning.', 'Her sabah aynı şoförü görürüm.'], simdi: ['We [are seeing|see] a lot of changes this year.', 'Bu yıl çok değişime tanık oluyoruz.'],
      gecmis: ['I [saw|see] your brother at the station.', 'Kardeşini istasyonda gördüm.'], gelecek: ['You [will see|see] the bank on your left.', 'Bankayı solunda göreceksin.'] } },
    { id: 'good', en: 'good', tr: 'iyi, güzel', tur: 'sıfat', sira: 56, bicim: 'good, better, best', not: 'Sıfattır, ismi anlatır: {a good song}. Bir işin nasıl yapıldığını anlatırken {well} gerekir: {She sings well.} Bir konuda iyi olmak {good at}.', cumle: {
      genis: ['This bread [smells|smell] *good*.', 'Bu ekmek güzel kokuyor.'], simdi: ['The team [is having|have] a *good* season.', 'Takım iyi bir sezon geçiriyor.'],
      gecmis: ['We [had|have] a *good* meal there.', 'Orada güzel bir yemek yedik.'], gelecek: ['It [will be|be] a *good* day for a walk.', 'Yürüyüş için güzel bir gün olacak.'] } },
    { id: 'people', en: 'people', tr: 'insanlar', tur: 'isim', sira: 57, bicim: 'person (tekil), people (çoğul)', not: '{people} çoğuldur: {people are}, {people work}.', cumle: {
      genis: ['Many *people* [work|work] at night.', 'Birçok insan gece çalışır.'], simdi: ['*People* [are waiting|wait] outside the bakery.', 'İnsanlar fırının önünde bekliyor.'],
      gecmis: ['Twenty *people* [came|come] to the meeting.', 'Toplantıya yirmi kişi geldi.'], gelecek: ['More *people* [will use|use] this road next year.', 'Gelecek yıl bu yolu daha çok insan kullanacak.'] } },
    { id: 'year', en: 'year', tr: 'yıl, yaş', tur: 'isim', sira: 58, bicim: 'year, years', not: '“Kaç yaşında?” sorusunun cevabında da {year} vardır: {She’s ten years old.} İsmin önüne geçince çoğul eki düşer: {a ten-year-old girl}.', cumle: {
      genis: ['The school *year* [starts|start] in September.', 'Okul yılı eylülde başlar.'], simdi: ['Our town [is growing|grow] this *year*.', 'Kasabamız bu yıl büyüyor.'],
      gecmis: ['They [moved|move] here last *year*.', 'Buraya geçen yıl taşındılar.'], gelecek: ['I [will take|take] a music course next *year*.', 'Gelecek yıl bir müzik kursuna gideceğim.'] } },
    { id: 'take', en: 'take', tr: 'almak; (zaman) sürmek', tur: 'fiil', sira: 59, bicim: 'take / takes, taking, took', not: 'Süre anlatır: {It takes two hours.} Araç seçimi anlatır: {take the bus}.', cumle: {
      genis: ['The journey [takes|take] two hours.', 'Yolculuk iki saat sürer.'], simdi: ['She [is taking|take] a photo of the old bridge.', 'Eski köprünün fotoğrafını çekiyor.'],
      gecmis: ['Someone [took|take] my umbrella.', 'Biri şemsiyemi aldı.'], gelecek: ['I [will take|take] the stairs.', 'Merdivenden çıkacağım.'] } },
    { id: 'come', en: 'come', tr: 'gelmek', tur: 'fiil', sira: 65, bicim: 'come / comes, coming, came', not: 'Konuşana ya da dinleyene doğru gelen {come}, oradan uzaklaşan {go}. Çağrılınca “Geliyorum!” demek {I’m coming!}, {I’m going} değil.', cumle: {
      genis: ['My cousin [comes|come] to see us in summer.', 'Kuzenim yazın bizi görmeye gelir.'], simdi: ['Look, the train [is coming|come].', 'Bak, tren geliyor.'],
      gecmis: ['The letter [came|come] on Tuesday.', 'Mektup salı günü geldi.'], gelecek: ['The doctor [will come|come] in ten minutes.', 'Doktor on dakika sonra gelecek.'] } },
    { id: 'work', en: 'work', tr: 'çalışmak; işe yaramak', tur: 'fiil', sira: 67, bicim: 'work / works, working, worked', not: 'İsim olarak “iş” demektir ve sayılmaz: {I have a lot of work.}', cumle: {
      genis: ['This machine [works|work] without electricity.', 'Bu makine elektriksiz çalışır.'], simdi: ['Mina [is working|work] in the library today.', 'Mina bugün kütüphanede çalışıyor.'],
      gecmis: ['We [worked|work] late on Thursday.', 'Perşembe günü geç saate kadar çalıştık.'], gelecek: ['This plan [will work|work].', 'Bu plan işe yarayacak.'] } },
    { id: 'use', en: 'use', tr: 'kullanmak', tur: 'fiil', sira: 68, bicim: 'use / uses, using, used', not: 'Fiilin sonu “z” okunur, isim olan {use} “s” ile biter. {used to} ise ayrı bir kalıp: {I used to live here} “eskiden burada yaşardım”.', cumle: {
      genis: ['I [use|use] this bag every day.', 'Bu çantayı her gün kullanırım.'], simdi: ['Someone [is using|use] the printer.', 'Biri yazıcıyı kullanıyor.'],
      gecmis: ['They [used|use] a map to find the house.', 'Evi bulmak için harita kullandılar.'], gelecek: ['We [will use|use] the small room for the meeting.', 'Toplantı için küçük odayı kullanacağız.'] } },
    { id: 'look', en: 'look', tr: 'bakmak; görünmek', tur: 'fiil', sira: 75, bicim: 'look / looks, looking, looked', not: 'Yanındaki kelime anlamı değiştirir: {look at} bakmak, {look for} aramak, {look tired} yorgun görünmek.', cumle: {
      genis: ['Your new glasses [look|look] great.', 'Yeni gözlüğün harika görünüyor.'], simdi: ['I [am looking|look] for my keys.', 'Anahtarlarımı arıyorum.'],
      gecmis: ['He [looked|look] at the clock and smiled.', 'Saate baktı ve gülümsedi.'], gelecek: ['The room [will look|look] bigger in white.', 'Oda beyaz olunca daha büyük görünecek.'] } },
    { id: 'want', en: 'want', tr: 'istemek', tur: 'fiil', sira: 76, bicim: 'want / wants, wanted', not: '{want} normalde {-ing} almaz. “Şu an istiyorum” bile {I want} olur. Şimdiki zaman cümlesinde süren iş {ask}.', cumle: {
      genis: ['My daughter [wants|want] a bicycle.', 'Kızım bisiklet istiyor.'], simdi: ['The waiter [is asking|ask] what you *want*.', 'Garson ne istediğini soruyor.'],
      gecmis: ['I [wanted|want] a window seat.', 'Pencere kenarı istedim.'], gelecek: ['You [will want|want] a coat this evening.', 'Bu akşam üstüne bir mont isteyeceksin.'] } },
    { id: 'give', en: 'give', tr: 'vermek', tur: 'fiil', sira: 77, bicim: 'give / gives, giving, gave', not: 'İki dizilişi var: {Give me the book.} ya da {Give the book to me.} Pes etmek, bırakmak {give up}, geri vermek {give back}.', cumle: {
      genis: ['Our neighbour [gives|give] us tomatoes every summer.', 'Komşumuz her yaz bize domates verir.'], simdi: ['They [are giving|give] free tickets at the door.', 'Kapıda ücretsiz bilet veriyorlar.'],
      gecmis: ['My aunt [gave|give] me this watch.', 'Bu saati bana teyzem verdi.'], gelecek: ['I [will give|give] you my number.', 'Sana numaramı vereceğim.'] } },
    { id: 'new', en: 'new', tr: 'yeni', tur: 'sıfat', sira: 79, bicim: 'new, newer, newest', not: 'Eşya da kişi de {new} olur: {a new phone, a new teacher}. “Yeni geldim” derken sıfat değil {just} kullanılır: {I’ve just arrived.}', cumle: {
      genis: ['The *new* shop [opens|open] at ten.', 'Yeni dükkân onda açılır.'], simdi: ['We [are painting|paint] our *new* flat.', 'Yeni dairemizi boyuyoruz.'],
      gecmis: ['I [bought|buy] a *new* pair of shoes.', 'Yeni bir çift ayakkabı aldım.'], gelecek: ['The *new* teacher [will start|start] on Monday.', 'Yeni öğretmen pazartesi başlayacak.'] } },
    { id: 'way', en: 'way', tr: 'yol; yöntem', tur: 'isim', sira: 80, bicim: 'way, ways', not: '{road} üstünde yürünen yoldur; {way} bir yere varmanın veya bir işi yapmanın yoludur.', cumle: {
      genis: ['This path [is|be] the quickest *way* to the station.', 'Bu patika istasyona giden en kısa yol.'], simdi: ['He [is looking|look] for a better *way*.', 'Daha iyi bir yol arıyor.'],
      gecmis: ['We [lost|lose] our *way* in the old town.', 'Eski şehirde yolumuzu kaybettik.'], gelecek: ['You [will find|find] your own *way*.', 'Kendi yolunu bulacaksın.'] } },
    { id: 'find', en: 'find', tr: 'bulmak', tur: 'fiil', sira: 81, bicim: 'find / finds, finding, found', not: 'Aramak {look for}, aradığını ele geçirmek {find}. Bilgi öğrenmek {find out}: {I found out her name.} Geçmişi {found}.', cumle: {
      genis: ['I always [find|find] coins in this coat.', 'Bu montta hep bozuk para bulurum.'], simdi: ['Scientists [are finding|find] new ways to save water.', 'Bilim insanları su tasarrufu için yeni yollar buluyor.'],
      gecmis: ['She [found|find] a cat in the garage.', 'Garajda bir kedi buldu.'], gelecek: ['We [will find|find] a solution.', 'Bir çözüm bulacağız.'] } },
    { id: 'day', en: 'day', tr: 'gün', tur: 'isim', sira: 85, bicim: 'day, days', not: 'Günlerin önüne {on} gelir: {on Monday}. {every day} ayrı yazılırsa “her gün”, {everyday} bitişikse “gündelik” demektir.', cumle: {
      genis: ['The *day* [begins|begin] early on a farm.', 'Çiftlikte gün erken başlar.'], simdi: ['I [am having|have] a busy *day*.', 'Yoğun bir gün geçiriyorum.'],
      gecmis: ['We [walked|walk] all *day*.', 'Bütün gün yürüdük.'], gelecek: ['One *day* you [will laugh|laugh] about this.', 'Bir gün buna güleceksin.'] } },
    { id: 'thing', en: 'thing', tr: 'şey; (çoğul) eşya', tur: 'isim', sira: 87, bicim: 'thing, things', not: 'Adını bilmediğin her şeye denir. Çoğulu sahip olduğun eşyayı da anlatır: {Pack your things.} Kişi için kullanılmaz.', cumle: {
      genis: ['Small *things* [make|make] her happy.', 'Küçük şeyler onu mutlu eder.'], simdi: ['*Things* [are getting|get] better.', 'İşler düzeliyor.'],
      gecmis: ['I [forgot|forget] one important *thing*.', 'Önemli bir şeyi unuttum.'], gelecek: ['We [will pack|pack] our *things* tonight.', 'Eşyalarımızı bu gece toplayacağız.'] } },
    { id: 'need', en: 'need', tr: 'ihtiyaç duymak, gerekmek', tur: 'fiil', sira: 90, bicim: 'need / needs, needed', not: '{need} normalde {-ing} almaz: {I need help} şu anki ihtiyacı da anlatır. Şimdiki zaman cümlesinde süren iş {buy}.', cumle: {
      genis: ['This plant [needs|need] a lot of light.', 'Bu bitkinin çok ışığa ihtiyacı var.'], simdi: ['I [am buying|buy] the things we *need*.', 'İhtiyacımız olan şeyleri alıyorum.'],
      gecmis: ['We [needed|need] more chairs at the party.', 'Partide daha çok sandalyeye ihtiyacımız oldu.'], gelecek: ['You [will need|need] your passport.', 'Pasaportuna ihtiyacın olacak.'] } },
    { id: 'mean', en: 'mean', tr: 'anlamına gelmek; demek istemek', tur: 'fiil', sira: 95, bicim: 'mean / means, meant', not: 'Anlam bildirirken {-ing} almaz: {What does it mean?} Şimdiki zaman cümlesinde süren iş {try}.', cumle: {
      genis: ['This light [means|mean] the battery is low.', 'Bu ışık pilin azaldığı anlamına gelir.'], simdi: ['I [am trying|try] to understand what you *mean*.', 'Ne demek istediğini anlamaya çalışıyorum.'],
      gecmis: ['Sorry, I [meant|mean] the other door.', 'Pardon, öbür kapıyı demek istedim.'], gelecek: ['This change [will mean|mean] fewer meetings.', 'Bu değişiklik daha az toplantı demek olacak.'] } },
    { id: 'child', en: 'child', tr: 'çocuk', tur: 'isim', sira: 102, bicim: 'child (tekil), children (çoğul)', not: 'Çoğulu {childs} değil {children}. Cümlede {-s} almadan çoğuldur: {children play}.', cumle: {
      genis: ['Every *child* [learns|learn] in a different way.', 'Her çocuk farklı bir yolla öğrenir.'], simdi: ['The *child* [is hiding|hide] behind the curtain.', 'Çocuk perdenin arkasında saklanıyor.'],
      gecmis: ['The *child* [fell|fall] asleep on the sofa.', 'Çocuk koltukta uyuyakaldı.'], gelecek: ['The *children* [will sing|sing] at the end of the show.', 'Çocuklar gösterinin sonunda şarkı söyleyecek.'] } }
  ]);
})();
