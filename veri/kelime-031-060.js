/* Kelime 31-60. Seçim ve sıra: New General Service List 1.2 (Browne, Culligan, Phillips; CC BY-SA 4.0).
   Kural kelime-001-030.js ile aynı: isim, fiil ve sıfatlar sırayla alındı. Zarflar, edatlar, belirleyiciler (same, own)
   ve miktar sözcükleri (lot, little) atlandı. sira: NGSL 1.2 sıklık sırası. */
(function () {
  'use strict';
  window.Temas.kelimeler([
    { id: 'tell', en: 'tell', tr: 'anlatmak, söylemek', tur: 'fiil', sira: 103, bicim: 'tell / tells, telling, told', not: '{tell} yanına kişi ister: {Tell me.} {say} ise kişiye {to} ile bağlanır: {She said hello to me.}', cumle: {
      genis: ['My grandfather [tells|tell] the same joke every time.', 'Dedem her seferinde aynı fıkrayı anlatır.'], simdi: ['She [is telling|tell] us about her trip.', 'Bize yolculuğunu anlatıyor.'],
      gecmis: ['Nobody [told|tell] me about the meeting.', 'Kimse bana toplantıyı söylemedi.'], gelecek: ['I [will tell|tell] you the truth.', 'Sana gerçeği söyleyeceğim.'] } },
    { id: 'call', en: 'call', tr: 'aramak; adlandırmak', tur: 'fiil', sira: 105, bicim: 'call / calls, calling, called', not: 'Telefonla ararken araya {to} girmez: {Call me tomorrow.}', cumle: {
      genis: ['My mother [calls|call] me every evening.', 'Annem beni her akşam arar.'], simdi: ['The school [is calling|call] all the parents.', 'Okul bütün velileri arıyor.'],
      gecmis: ['I [called|call] the hotel this morning.', 'Bu sabah oteli aradım.'], gelecek: ['We [will call|call] you tomorrow.', 'Seni yarın arayacağız.'] } },
    { id: 'company', en: 'company', tr: 'şirket', tur: 'isim', sira: 107, bicim: 'company, companies', not: 'Sayılmayan kullanımı “eşlik, arkadaşlık” demektir: {I enjoy her company.}', cumle: {
      genis: ['This *company* [sells|sell] office chairs.', 'Bu şirket ofis sandalyesi satar.'], simdi: ['The *company* [is moving|move] to a bigger building.', 'Şirket daha büyük bir binaya taşınıyor.'],
      gecmis: ['My uncle [started|start] a small *company*.', 'Amcam küçük bir şirket kurdu.'], gelecek: ['The *company* [will pay|pay] for the course.', 'Kursun parasını şirket ödeyecek.'] } },
    { id: 'show', en: 'show', tr: 'göstermek', tur: 'fiil', sira: 110, bicim: 'show / shows, showing, showed', not: 'Geçmişi düzenli: {showed}. Üçüncü biçimi çoğunlukla {shown}: {I’ve shown you the photos.}', cumle: {
      genis: ['This map [shows|show] all the bus stops.', 'Bu harita bütün otobüs duraklarını gösterir.'], simdi: ['The guide [is showing|show] them the castle.', 'Rehber onlara kaleyi gösteriyor.'],
      gecmis: ['He [showed|show] me his old photos.', 'Bana eski fotoğraflarını gösterdi.'], gelecek: ['I [will show|show] you the way.', 'Sana yolu göstereceğim.'] } },
    { id: 'life', en: 'life', tr: 'hayat, yaşam', tur: 'isim', sira: 111, bicim: 'life, lives', not: 'Çoğulunda {f}, {v} olur: {two lives}.', cumle: {
      genis: ['*Life* [moves|move] slowly in this village.', 'Bu köyde hayat yavaş akar.'], simdi: ['She [is writing|write] a book about her *life*.', 'Hayatı hakkında bir kitap yazıyor.'],
      gecmis: ['That doctor [saved|save] my *life*.', 'O doktor hayatımı kurtardı.'], gelecek: ['This invention [will change|change] our *life*.', 'Bu buluş hayatımızı değiştirecek.'] } },
    { id: 'man', en: 'man', tr: 'adam, erkek', tur: 'isim', sira: 112, bicim: 'man (tekil), men (çoğul)', not: 'Çoğulu {mans} değil {men}: {two men}.', cumle: {
      genis: ['That *man* [works|work] in our office.', 'O adam bizim ofiste çalışıyor.'], simdi: ['An old *man* [is feeding|feed] the birds.', 'Yaşlı bir adam kuşları besliyor.'],
      gecmis: ['The *man* [asked|ask] for a glass of water.', 'Adam bir bardak su istedi.'], gelecek: ['A young *man* [will meet|meet] you at the airport.', 'Seni havaalanında genç bir adam karşılayacak.'] } },
    { id: 'change', en: 'change', tr: 'değişmek, değiştirmek', tur: 'fiil', sira: 113, bicim: 'change / changes, changing, changed', not: 'Bir şeyi değiştirmek de kendiliğinden değişmek de {change}: {I changed my mind. The weather changed.} İsim olarak “bozuk para, para üstü”: {Keep the change.}', cumle: {
      genis: ['The weather [changes|change] quickly in spring.', 'İlkbaharda hava çabuk değişir.'], simdi: ['Our street [is changing|change] fast.', 'Sokağımız hızla değişiyor.'],
      gecmis: ['They [changed|change] the lock last week.', 'Geçen hafta kilidi değiştirdiler.'], gelecek: ['I [will change|change] the light bulb.', 'Ampulü değiştireceğim.'] } },
    { id: 'place', en: 'place', tr: 'yer', tur: 'isim', sira: 114, bicim: 'place, places', not: 'Gidilen, bulunulan yer {place}; içeride kalan boşluk {space} ya da {room}. Bir şeyin yerine {in place of}, “olmak, yapılmak” {take place}.', cumle: {
      genis: ['This *place* [gets|get] very busy at lunchtime.', 'Burası öğle vakti çok kalabalık olur.'], simdi: ['We [are looking|look] for a quiet *place*.', 'Sakin bir yer arıyoruz.'],
      gecmis: ['They [found|find] a nice *place* near the river.', 'Nehrin yakınında güzel bir yer buldular.'], gelecek: ['I [will save|save] you a *place* at our table.', 'Masamızda sana bir yer ayıracağım.'] } },
    { id: 'long', en: 'long', tr: 'uzun', tur: 'sıfat', sira: 115, bicim: 'long, longer, longest', not: 'Uzunluk ve süre için kullanılır. İnsan boyu için {tall}: {She is tall.}', cumle: {
      genis: ['This *long* corridor [leads|lead] to the library.', 'Bu uzun koridor kütüphaneye çıkar.'], simdi: ['We [are waiting|wait] in a *long* queue.', 'Uzun bir kuyrukta bekliyoruz.'],
      gecmis: ['It [was|be] a *long* winter.', 'Uzun bir kıştı.'], gelecek: ['The film [will be|be] *long*, so bring some water.', 'Film uzun olacak, yanına su al.'] } },
    { id: 'feel', en: 'feel', tr: 'hissetmek', tur: 'fiil', sira: 117, bicim: 'feel / feels, feeling, felt', not: 'Şu anki hâl için iki biçim de olur: {I feel fine, I’m feeling fine.} “Bence” anlamında ise yalındır: {I feel this is wrong.}', cumle: {
      genis: ['I [feel|feel] tired in the mornings.', 'Sabahları kendimi yorgun hissederim.'], simdi: ['She [is feeling|feel] better today.', 'Bugün kendini daha iyi hissediyor.'],
      gecmis: ['We [felt|feel] cold on the boat.', 'Teknede üşüdük.'], gelecek: ['You [will feel|feel] better after a good sleep.', 'İyi bir uykudan sonra kendini daha iyi hissedeceksin.'] } },
    { id: 'problem', en: 'problem', tr: 'sorun', tur: 'isim', sira: 120, bicim: 'problem, problems', not: 'Çözmek {solve}: {solve a problem}. Yapmakta zorlanmak {have a problem with}. Teşekküre ya da ricaya cevap olarak {No problem!} “Sorun değil.”', cumle: {
      genis: ['This *problem* [comes|come] back every winter.', 'Bu sorun her kış geri gelir.'], simdi: ['The engineers [are solving|solve] the *problem*.', 'Mühendisler sorunu çözüyor.'],
      gecmis: ['Nobody [noticed|notice] the *problem*.', 'Sorunu kimse fark etmedi.'], gelecek: ['We [will talk|talk] about the *problem* tomorrow.', 'Sorunu yarın konuşacağız.'] } },
    { id: 'write', en: 'write', tr: 'yazmak', tur: 'fiil', sira: 121, bicim: 'write / writes, writing, wrote', not: '{writing} tek {t}, üçüncü biçim {written} çift {t} ile yazılır.', cumle: {
      genis: ['He [writes|write] short stories.', 'Kısa öyküler yazar.'], simdi: ['I [am writing|write] a message to my teacher.', 'Öğretmenime mesaj yazıyorum.'],
      gecmis: ['She [wrote|write] her name on the box.', 'Kutunun üstüne adını yazdı.'], gelecek: ['We [will write|write] the rules on the board.', 'Kuralları tahtaya yazacağız.'] } },
    { id: 'great', en: 'great', tr: 'harika; büyük', tur: 'sıfat', sira: 124, bicim: 'great, greater, greatest', not: '{very great} denmez, {great} zaten çok güçlü bir “iyi”dir; güçlendirmek için {really great}. Akrabalarda bir kuşak geriye gider: {great-grandmother} büyük büyükanne.', cumle: {
      genis: ['Your idea [sounds|sound] *great*.', 'Fikrin kulağa harika geliyor.'], simdi: ['The children [are having|have] a *great* time.', 'Çocuklar harika vakit geçiriyor.'],
      gecmis: ['You [did|do] a *great* job.', 'Harika bir iş çıkardın.'], gelecek: ['It [will be|be] a *great* concert.', 'Harika bir konser olacak.'] } },
    { id: 'try', en: 'try', tr: 'denemek, çalışmak', tur: 'fiil', sira: 125, bicim: 'try / tries, trying, tried', not: 'Ünsüz + {y}: {tries, tried}. {-ing} önünde {y} kalır: {trying}.', cumle: {
      genis: ['She always [tries|try] new food.', 'Her zaman yeni yemekler dener.'], simdi: ['I [am trying|try] to sleep.', 'Uyumaya çalışıyorum.'],
      gecmis: ['We [tried|try] the other key.', 'Öbür anahtarı denedik.'], gelecek: ['I [will try|try] again tomorrow.', 'Yarın yeniden deneyeceğim.'] } },
    { id: 'leave', en: 'leave', tr: 'ayrılmak; bırakmak', tur: 'fiil', sira: 126, bicim: 'leave / leaves, leaving, left', not: 'Bir yerden ayrılırken araya {from} girmez: {leave the house}. {leave for} “-e doğru yola çıkmak” demektir.', cumle: {
      genis: ['The last bus [leaves|leave] at midnight.', 'Son otobüs gece yarısı kalkar.'], simdi: ['The guests [are leaving|leave] now.', 'Misafirler şimdi ayrılıyor.'],
      gecmis: ['I [left|leave] my bag on the train.', 'Çantamı trende bıraktım.'], gelecek: ['We [will leave|leave] after breakfast.', 'Kahvaltıdan sonra yola çıkacağız.'] } },
    { id: 'number', en: 'number', tr: 'sayı, numara', tur: 'isim', sira: 127, bicim: 'number, numbers', not: '{the number of} + çoğul isim, tekil fiil ister: {The number of tourists is growing.}', cumle: {
      genis: ['Your *number* [appears|appear] on the screen.', 'Numaran ekranda görünür.'], simdi: ['The *number* of visitors [is growing|grow].', 'Ziyaretçi sayısı artıyor.'],
      gecmis: ['I [wrote|write] your *number* on my hand.', 'Numaranı elime yazdım.'], gelecek: ['I [will send|send] you the *number*.', 'Sana numarayı göndereceğim.'] } },
    { id: 'part', en: 'part', tr: 'parça, bölüm', tur: 'isim', sira: 130, bicim: 'part, parts', not: '{take part in} “-e katılmak” demektir.', cumle: {
      genis: ['This *part* [connects|connect] the two pipes.', 'Bu parça iki boruyu birbirine bağlar.'], simdi: ['We [are reading|read] the last *part* of the story.', 'Hikâyenin son bölümünü okuyoruz.'],
      gecmis: ['The best *part* [came|come] at the end.', 'En güzel bölüm sonda geldi.'], gelecek: ['You [will need|need] a new *part* for this machine.', 'Bu makine için yeni bir parçaya ihtiyacın olacak.'] } },
    { id: 'point', en: 'point', tr: 'nokta; asıl mesele', tur: 'isim', sira: 131, bicim: 'point, points', not: 'Söylenen sözün özü de {point}: {That’s a good point.} Boşuna olan iş için {There’s no point in} + {-ing}. Ondalık sayıda virgül yerine nokta okunur: 2.5 {two point five}.', cumle: {
      genis: ['Both roads [meet|meet] at this *point*.', 'İki yol da bu noktada birleşir.'], simdi: ['You [are missing|miss] the *point*.', 'Asıl meseleyi kaçırıyorsun.'],
      gecmis: ['She [made|make] a good *point* in the meeting.', 'Toplantıda iyi bir noktaya değindi.'], gelecek: ['We [will start|start] from this *point* next week.', 'Haftaya bu noktadan başlayacağız.'] } },
    { id: 'help', en: 'help', tr: 'yardım etmek', tur: 'fiil', sira: 133, bicim: 'help / helps, helping, helped', not: 'Kişi doğrudan gelir, {to} gerekmez: {Help me.} Konu {with} ile bağlanır: {Help me with this box.}', cumle: {
      genis: ['My neighbour [helps|help] me with the garden.', 'Komşum bahçe işlerinde bana yardım eder.'], simdi: ['Deniz [is helping|help] his sister with her homework.', 'Deniz ödevinde kız kardeşine yardım ediyor.'],
      gecmis: ['The map [helped|help] us a lot.', 'Harita bize çok yardımcı oldu.'], gelecek: ['I [will help|help] you with those bags.', 'O çantaları taşımana yardım edeceğim.'] } },
    { id: 'ask', en: 'ask', tr: 'sormak; istemek', tur: 'fiil', sira: 134, bicim: 'ask / asks, asking, asked', not: '{ask me} “bana sor”, {ask for help} “yardım iste”. {ask to me} denmez.', cumle: {
      genis: ['My son [asks|ask] a lot of questions.', 'Oğlum çok soru sorar.'], simdi: ['The teacher [is asking|ask] for your name.', 'Öğretmen adını soruyor.'],
      gecmis: ['I [asked|ask] the driver for help.', 'Şoförden yardım istedim.'], gelecek: ['We [will ask|ask] for a bigger room.', 'Daha büyük bir oda isteyeceğiz.'] } },
    { id: 'meet', en: 'meet', tr: 'buluşmak, tanışmak', tur: 'fiil', sira: 135, bicim: 'meet / meets, meeting, met', not: 'İlk kez tanışmak da sözleşip buluşmak da {meet}. Araya edat girmez: {I met Ece at the station.} Geçmişi {met}. İsmi {meeting}, toplantı.', cumle: {
      genis: ['We [meet|meet] at the cafe every Friday.', 'Her cuma kafede buluşuruz.'], simdi: ['I [am meeting|meet] a lot of new people these days.', 'Bu aralar birçok yeni insanla tanışıyorum.'],
      gecmis: ['They [met|meet] at university.', 'Üniversitede tanıştılar.'], gelecek: ['I [will meet|meet] you outside the cinema.', 'Seninle sinemanın önünde buluşacağım.'] } },
    { id: 'start', en: 'start', tr: 'başlamak, başlatmak', tur: 'fiil', sira: 136, bicim: 'start / starts, starting, started', not: 'Arkasına {to} da {-ing} de gelir, anlam değişmez: {It started raining. It started to rain.} {begin} aynı işi görür, biraz daha resmîdir.', cumle: {
      genis: ['The lesson [starts|start] at nine.', 'Ders dokuzda başlar.'], simdi: ['Be quiet, the show [is starting|start].', 'Sessiz ol, gösteri başlıyor.'],
      gecmis: ['It [started|start] to rain.', 'Yağmur yağmaya başladı.'], gelecek: ['The new season [will start|start] in March.', 'Yeni sezon martta başlayacak.'] } },
    { id: 'talk', en: 'talk', tr: 'konuşmak', tur: 'fiil', sira: 137, bicim: 'talk / talks, talking, talked', not: '{talk to} biriyle, {talk about} bir şey hakkında konuşmak.', cumle: {
      genis: ['They [talk|talk] on the phone every night.', 'Her gece telefonda konuşurlar.'], simdi: ['The manager [is talking|talk] to a customer.', 'Müdür bir müşteriyle konuşuyor.'],
      gecmis: ['We [talked|talk] for hours.', 'Saatlerce konuştuk.'], gelecek: ['I [will talk|talk] to the neighbours.', 'Komşularla konuşacağım.'] } },
    { id: 'put', en: 'put', tr: 'koymak', tur: 'fiil', sira: 139, bicim: 'put / puts, putting, put', not: 'Üç biçimi de aynı: {put, put, put}. {He put} cümlesinde {-s} yoksa zaman geçmiştir.', cumle: {
      genis: ['She [puts|put] her keys in this bowl every evening.', 'Anahtarlarını her akşam bu kâseye koyar.'], simdi: ['He [is putting|put] the plates on the table.', 'Tabakları masaya koyuyor.'],
      gecmis: ['I [put|put] the milk in the fridge an hour ago.', 'Sütü bir saat önce buzdolabına koydum.'], gelecek: ['We [will put|put] the sofa near the window.', 'Koltuğu pencerenin yanına koyacağız.'] } },
    { id: 'become', en: 'become', tr: 'olmak, haline gelmek', tur: 'fiil', sira: 141, bicim: 'become / becomes, becoming, became', not: 'Değişimi anlatır. Durumun kendisi için {be}: {She became a doctor in 2019. She is a doctor.}', cumle: {
      genis: ['The streets [become|become] quiet after ten.', 'Sokaklar ondan sonra sessizleşir.'], simdi: ['English [is becoming|become] easier for me.', 'İngilizce benim için kolaylaşıyor.'],
      gecmis: ['She [became|become] a doctor last year.', 'Geçen yıl doktor oldu.'], gelecek: ['This old station [will become|become] a museum.', 'Bu eski istasyon müze olacak.'] } },
    { id: 'interest', en: 'interest', tr: 'ilgi, ilgi alanı', tur: 'isim', sira: 142, bicim: 'interest, interests', not: 'Kişi için sıfat {interested}: {I’m interested in history.} Bankacılıkta {interest} “faiz” demektir.', cumle: {
      genis: ['Music [is|be] her main *interest*.', 'Müzik onun başlıca ilgi alanı.'], simdi: ['The students [are showing|show] a lot of *interest*.', 'Öğrenciler çok ilgi gösteriyor.'],
      gecmis: ['He [lost|lose] *interest* in the game.', 'Oyuna ilgisini kaybetti.'], gelecek: ['This book [will catch|catch] your *interest*.', 'Bu kitap ilgini çekecek.'] } },
    { id: 'country', en: 'country', tr: 'ülke; kırsal', tur: 'isim', sira: 143, bicim: 'country, countries', not: '{the country} “kırsal kesim” anlamına da gelir: {They live in the country.}', cumle: {
      genis: ['This *country* [has|have] many rivers.', 'Bu ülkenin çok nehri var.'], simdi: ['They [are driving|drive] across the *country*.', 'Arabayla ülkeyi boydan boya geçiyorlar.'],
      gecmis: ['She [left|leave] the *country* two years ago.', 'İki yıl önce ülkeden ayrıldı.'], gelecek: ['We [will visit|visit] another *country* next summer.', 'Gelecek yaz başka bir ülkeyi ziyaret edeceğiz.'] } },
    { id: 'old', en: 'old', tr: 'eski; yaşlı', tur: 'sıfat', sira: 144, bicim: 'old, older, oldest', not: 'Yaş söylerken {be} kullanılır: {I am thirty years old.}', cumle: {
      genis: ['This *old* radio still [works|work].', 'Bu eski radyo hâlâ çalışıyor.'], simdi: ['We [are repairing|repair] an *old* house.', 'Eski bir evi onarıyoruz.'],
      gecmis: ['I [sold|sell] my *old* phone.', 'Eski telefonumu sattım.'], gelecek: ['The *old* bridge [will close|close] in May.', 'Eski köprü mayısta kapanacak.'] } },
    { id: 'school', en: 'school', tr: 'okul', tur: 'isim', sira: 146, bicim: 'school, schools', not: 'Öğrenci olarak gidilen okulda {the} kullanılmaz: {go to school, at school}.', cumle: {
      genis: ['The *school* [opens|open] at eight.', 'Okul sekizde açılır.'], simdi: ['The *school* [is getting|get] a new library.', 'Okula yeni bir kütüphane yapılıyor.'],
      gecmis: ['My brother [walked|walk] to *school* yesterday.', 'Kardeşim dün okula yürüyerek gitti.'], gelecek: ['The *school* [will organise|organise] a trip in spring.', 'Okul ilkbaharda bir gezi düzenleyecek.'] } },
    { id: 'late', en: 'late', tr: 'geç; geç kalmış', tur: 'sıfat', sira: 147, bicim: 'late, later, latest', not: 'Zarf olarak da {late} kalır: {I got up late.} {lately} “son zamanlarda” demektir.', cumle: {
      genis: ['The bus [is|be] often *late*.', 'Otobüs sık sık geç kalır.'], simdi: ['Hurry up! We [are running|run] *late*.', 'Acele et! Geç kalıyoruz.'],
      gecmis: ['We [had|have] a *late* lunch.', 'Geç bir öğle yemeği yedik.'], gelecek: ['The train [will be|be] *late* again.', 'Tren yine geç kalacak.'] } }
  ]);
})();
