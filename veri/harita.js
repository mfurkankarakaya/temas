/* 145 ünitelik konu haritası: [no, İngilizce konu adı, Türkçe kısa açıklama].
   Menü, liste ve sayaçlar buradan üretilir. Bir ünitenin hazır olup olmadığı veri/unite-XXX.js dosyasının yüklenmesiyle anlaşılır. */
(function () {
  'use strict';
  window.Temas.veri.harita = [
    { ad: 'Şimdi ve geçmiş', en: 'Present and past', uniteler: [
      [1, 'Present continuous', 'Şu sıralar süren işler'],
      [2, 'Present simple', 'Alışkanlıklar, genel doğrular'],
      [3, 'Continuous mu, simple mı? 1', 'Şu an ile genel düzen arasındaki seçim'],
      [4, 'Continuous mu, simple mı? 2', '-ing almayan durum fiilleri: know, want, need'],
      [5, 'Past simple', 'Olup bitmiş olaylar'],
      [6, 'Past continuous', 'Geçmişte o sırada sürmekte olan işler']
    ] },
    { ad: 'Present perfect ve geçmiş', en: 'Present perfect and past', uniteler: [
      [7, 'Present perfect 1', 'Yeni olan ve sonucu bugüne uzanan işler'],
      [8, 'Present perfect 2', 'Bugüne kadarki deneyimler'],
      [9, 'Present perfect continuous', 'Az önceye kadar süren veya hâlâ süren işler'],
      [10, 'Perfect continuous mu, perfect simple mı?', 'Süreç mi önemli, sonuç mu?'],
      [11, 'How long have you ... ?', 'Ne zamandır sorusu'],
      [12, 'for ve since', 'Süre ile başlangıç noktası'],
      [13, 'Present perfect mi, past mı? 1', 'Bugüne bağlı olan ile kapanmış olan'],
      [14, 'Present perfect mi, past mı? 2', 'Zaman ifadesine göre seçim'],
      [15, 'Past perfect', 'Geçmişteki bir andan daha öncesi'],
      [16, 'Past perfect continuous', 'Geçmişteki bir ana kadar sürmüş işler'],
      [17, 'have ve have got', 'Sahip olma ve have ile kurulan kalıplar'],
      [18, 'used to', 'Eskiden öyleydi, artık değil']
    ] },
    { ad: 'Gelecek', en: 'Future', uniteler: [
      [19, 'Gelecek için present zamanlar', 'Ayarlanmış planlar ve tarifeler'],
      [20, 'be going to', 'Önceden verilmiş karar, görünen belirti'],
      [21, 'will ve shall 1', 'O anda verilen karar, teklif, söz'],
      [22, 'will ve shall 2', 'Tahmin'],
      [23, 'will mi, going to mu?', 'Kararın ne zaman verildiği'],
      [24, 'will be doing, will have done', 'Gelecekte sürecek ve bitmiş olacak işler'],
      [25, 'when, if ve gelecek', 'when/if sonrasında will kullanmamak']
    ] },
    { ad: 'Kip fiilleri', en: 'Modals', uniteler: [
      [26, 'can, could, be able to', 'Yapabilmek'],
      [27, 'could do, could have done', 'Olabilirdi ve olabilirdi ama olmadı'],
      [28, 'must ve can’t', 'Güçlü çıkarım: kesin öyledir, olamaz'],
      [29, 'may ve might 1', 'Belki: şimdi ve geçmiş'],
      [30, 'may ve might 2', 'Belki: gelecek'],
      [31, 'have to ve must', 'Zorunluluk'],
      [32, 'must, mustn’t, needn’t', 'Yasak ile gereksizlik farkı'],
      [33, 'should 1', 'Tavsiye ve beklenti'],
      [34, 'should 2', 'suggest, insist gibi fiillerden sonra should'],
      [35, 'had better, it’s time', 'Yapsan iyi olur, vakti geldi'],
      [36, 'would', 'Hayalî durum ve geçmiş alışkanlık'],
      [37, 'Rica, teklif, izin, davet', 'can, could, would ile kibar cümleler']
    ] },
    { ad: 'if ve wish', en: 'if and wish', uniteler: [
      [38, 'if I do, if I did', 'Gerçekleşebilir ile hayalî koşul'],
      [39, 'if I knew, I wish I knew', 'Şu an gerçek olmayan durum'],
      [40, 'if I had known', 'Geçmişte olmamış olanı düşünmek'],
      [41, 'wish', 'Keşke cümleleri']
    ] },
    { ad: 'Edilgen yapı', en: 'Passive', uniteler: [
      [42, 'Passive 1', 'Yapılır, yapıldı'],
      [43, 'Passive 2', 'Yapılacak, yapılıyor, yapılmış'],
      [44, 'Passive 3', 'İki nesneli fiiller, get ve doğum bildirme'],
      [45, 'It is said that ...', 'Denir ki, -mesi bekleniyor'],
      [46, 'have something done', 'Bir işi başkasına yaptırmak']
    ] },
    { ad: 'Dolaylı anlatım', en: 'Reported speech', uniteler: [
      [47, 'Dolaylı anlatım 1', 'Dedi ki: zamanın bir adım geriye kayması'],
      [48, 'Dolaylı anlatım 2', 'say ile tell farkı, emir ve ricayı aktarma']
    ] },
    { ad: 'Sorular ve yardımcı fiiller', en: 'Questions and auxiliary verbs', uniteler: [
      [49, 'Sorular 1', 'Soru sırası, özneyi soran who ve what'],
      [50, 'Sorular 2', 'Do you know where ... ? gibi iç içe sorular'],
      [51, 'Yardımcı fiille kısa cevap', 'I think so, so do I, neither do I'],
      [52, 'Eklenti soruları', 'Değil mi? isn’t it, do you']
    ] },
    { ad: '-ing ve to', en: '-ing and to', uniteler: [
      [53, 'Fiil + -ing', 'enjoy, stop, finish ve benzerleri'],
      [54, 'Fiil + to', 'decide, hope, forget ve benzerleri'],
      [55, 'Fiil + kişi + to', 'Birinden bir şey yapmasını istemek'],
      [56, '-ing mi, to mu? 1', 'remember ve regret ile anlam değişimi'],
      [57, '-ing mi, to mu? 2', 'try, need, help'],
      [58, '-ing mi, to mu? 3', 'like ile would like farkı'],
      [59, 'prefer, would rather', 'Tercih bildirmek'],
      [60, 'Edat + -ing', 'before going, without asking'],
      [61, 'be used to, get used to', 'Alışkın olmak, alışmak'],
      [62, 'Fiil + edat + -ing', 'succeed in, insist on ve benzerleri'],
      [63, 'It’s worth, there’s no point', '-ing isteyen kalıplar'],
      [64, 'to, for, so that', 'Amaç bildirmek'],
      [65, 'Sıfat + to', 'easy to use, nice to meet you'],
      [66, 'afraid to do, afraid of doing', 'Aynı sıfat, iki ayrı anlam'],
      [67, 'see somebody do / doing', 'Olayın bütününü veya bir anını görmek'],
      [68, '-ing yan cümleleri', 'İki eylemi tek cümlede toplamak']
    ] },
    { ad: 'Tanımlıklar ve isimler', en: 'Articles and nouns', uniteler: [
      [69, 'Sayılan ve sayılmayan 1', 'a, some ve yalın isim'],
      [70, 'Sayılan ve sayılmayan 2', 'İki türlü kullanılan isimler; advice, news'],
      [71, 'a/an ve some', 'Bir şeyin ne olduğunu söylemek'],
      [72, 'a/an ve the', 'Herhangi biri ile bilinen'],
      [73, 'the 1', 'Tek olanlar, sıralama ve günün öğünleri'],
      [74, 'the 2', 'school ile the school farkı'],
      [75, 'the 3', 'Genelleme yaparken the kullanmamak'],
      [76, 'the 4', 'Tür, buluş ve insan grupları'],
      [77, 'Özel adlar ve the 1', 'Ülke, şehir, dağ, deniz adları'],
      [78, 'Özel adlar ve the 2', 'Sokak, bina ve kurum adları'],
      [79, 'Tekil ve çoğul', 'Çift nesneler, police, people'],
      [80, 'İsim + isim', 'Birleşik isimler'],
      [81, '-’s ve of', 'Sahiplik ve ilişki']
    ] },
    { ad: 'Zamirler ve belirleyiciler', en: 'Pronouns and determiners', uniteler: [
      [82, 'myself, yourself', 'Kendi kendine'],
      [83, 'a friend of mine, on my own', 'Benim olan, tek başıma'],
      [84, 'there ve it', 'Var demek ile durum bildirmek'],
      [85, 'some ve any', 'Biraz, hiç, herhangi'],
      [86, 'no, none, nothing', 'Hiçlik bildirmek'],
      [87, 'much, many, little, few', 'Çok ve az'],
      [88, 'all, most, some of', 'Bir bütünün parçaları'],
      [89, 'both, neither, either', 'İki şeyden söz etmek'],
      [90, 'all, every, whole', 'Hepsi, her, bütün'],
      [91, 'each ve every', 'Tek tek ile topluca']
    ] },
    { ad: 'İlgi cümleleri', en: 'Relative clauses', uniteler: [
      [92, 'İlgi cümleleri 1', 'who, that, which ile tanımlamak'],
      [93, 'İlgi cümleleri 2', 'who/that/which ne zaman düşer'],
      [94, 'İlgi cümleleri 3', 'whose, whom, where'],
      [95, 'İlgi cümleleri 4', 'Ek bilgi veren cümleler'],
      [96, 'İlgi cümleleri 5', 'of whom, to which; bütün cümleye bağlanan which'],
      [97, '-ing ve -ed ile kısaltma', 'İsmi kısa bir yan cümleyle tanıtmak']
    ] },
    { ad: 'Sıfatlar ve zarflar', en: 'Adjectives and adverbs', uniteler: [
      [98, 'boring ve bored', 'Sıkıcı olan ile sıkılan'],
      [99, 'Sıfat sırası', 'Birden çok sıfat; look, feel ile sıfat'],
      [100, 'Sıfat ve zarf 1', 'quick ile quickly'],
      [101, 'Sıfat ve zarf 2', 'well, fast, late, hard, hardly'],
      [102, 'so ve such', 'O kadar'],
      [103, 'enough ve too', 'Yeterince ve fazla'],
      [104, 'quite, pretty, rather, fairly', 'Oldukça demenin tonları'],
      [105, 'Karşılaştırma 1', 'cheaper, more expensive'],
      [106, 'Karşılaştırma 2', 'much better; gittikçe; ne kadar ... o kadar'],
      [107, 'Karşılaştırma 3', 'as ... as ve than'],
      [108, 'En üstünlük', 'the longest, the most useful'],
      [109, 'Kelime sırası 1', 'Fiil + nesne, yer + zaman'],
      [110, 'Kelime sırası 2', 'Zarfın cümledeki yeri'],
      [111, 'still, yet, already, any more', 'Hâlâ, henüz, çoktan, artık'],
      [112, 'even', 'Bile, hatta']
    ] },
    { ad: 'Bağlaçlar ve edatlar', en: 'Conjunctions and prepositions', uniteler: [
      [113, 'although, in spite of', 'Buna rağmen'],
      [114, 'in case', 'Ne olur ne olmaz'],
      [115, 'unless, as long as', '-medikçe, -dığı sürece'],
      [116, 'as', 'İken ve -dığı için'],
      [117, 'like ve as', 'Gibi ile olarak'],
      [118, 'like, as if', 'Sanki'],
      [119, 'during, for, while', 'Sırasında, boyunca, iken'],
      [120, 'by ve until', 'En geç o zamana dek, o zamana kadar sürekli']
    ] },
    { ad: 'Edatlar', en: 'Prepositions', uniteler: [
      [121, 'at, on, in: zaman', 'Saat, gün, ay ve yıl ile'],
      [122, 'on time, in time', 'Tam vaktinde ile vakit varken'],
      [123, 'in, at, on: yer 1', 'İçinde, noktada, yüzeyde'],
      [124, 'in, at, on: yer 2', 'Yerleşmiş yer kalıpları'],
      [125, 'in, at, on: yer 3', 'Bina, etkinlik ve ulaşım araçları'],
      [126, 'to, at, in, into', 'Gidiş ve varış'],
      [127, 'in, on, at: başka kullanımlar', 'Zaman ve yer dışındaki kalıplar'],
      [128, 'by', 'Araç, yöntem, yapan kişi'],
      [129, 'İsim + edat', 'reason for, cause of'],
      [130, 'Sıfat + edat 1', 'nice of you, angry with'],
      [131, 'Sıfat + edat 2', 'good at, afraid of'],
      [132, 'Fiil + edat 1', 'to ve at'],
      [133, 'Fiil + edat 2', 'about, for, of, after'],
      [134, 'Fiil + edat 3', 'about ve of'],
      [135, 'Fiil + edat 4', 'of, for, from, on'],
      [136, 'Fiil + edat 5', 'in, into, with, to, on']
    ] },
    { ad: 'Öbek fiiller', en: 'Phrasal verbs', uniteler: [
      [137, 'Öbek fiillere giriş', 'Fiil + küçük kelime, yeni anlam'],
      [138, 'in ve out', 'İçeri ve dışarı'],
      [139, 'out', 'Tükenme, sönme, ortaya çıkma'],
      [140, 'on ve off 1', 'Açma, kapama, giyme'],
      [141, 'on ve off 2', 'Sürme, ayrılma, erteleme'],
      [142, 'up ve down', 'Artma, azalma'],
      [143, 'up 1', 'Yetişme, ortaya çıkma'],
      [144, 'up 2', 'Tamamlama, bitirme'],
      [145, 'away ve back', 'Uzaklaşma ve geri dönme']
    ] }
  ];
})();
