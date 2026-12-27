/* Ünite 114: in case (ne olur ne olmaz); in case ve if farkı; just in case; in case of */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  /* [cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] */
  var HANGI = {
    gunluk: [['Take an umbrella ', 'in case', 'in case of', '{in case of} isim ister. Arkada tam cümle var: {in case}.', 'because of', '{because of} isim ister ve neden söyler. Önlem için {in case}.', ' it rains.', 'Yağmur yağar diye bir şemsiye al.'], ['I’ll take a map ', 'in case', 'unless', '{unless} “-mezse” der: kaybolmazsan harita alırsın! Önlem: {in case}.', 'in case of', '{in case of} isim ister. Arkada tam cümle var: {in case}.', ' we get lost.', 'Kaybolursak diye yanıma harita alacağım.'], ['Write it down ', 'in case', 'for case', 'Kalıp sabit: {in case}.', 'in case that', '{that} gerekmez: {in case you forget}.', ' you forget.', 'Unutursun diye yaz bir yere.'], ['She keeps biscuits in her bag ', 'in case', 'in case of', '{in case of} isim ister. Arkada tam cümle var: {in case}.', 'unless', '{unless} “-mezse” der. Önlem: {in case}.', ' she gets hungry.', 'Acıkırsa diye çantasında bisküvi bulundurur.']],
    kariyer: [['Keep the receipt ', 'in case', 'in case of', '{in case of} isim ister. Arkada tam cümle var: {in case}.', 'unless', '{unless} “-mezse” der. Önlem: {in case}.', ' there’s a problem.', 'Sorun çıkar diye fişi saklayın.'], ['I’ll give you my number ', 'in case', 'for case', 'Kalıp sabit: {in case}.', 'in case that', '{that} gerekmez: {in case you need it}.', ' you need it.', 'Lazım olur diye size numaramı vereyim.'], ['Save the file twice ', 'in case', 'unless', '{unless} “-mezse” der: bilgisayar bozulmazsa kaydet! Önlem: {in case}.', 'because of', '{because of} isim ister. Önlem için {in case}.', ' the computer crashes.', 'Bilgisayar çöker diye dosyayı iki kere kaydet.'], ['', 'In case of', 'In case', '{In case} tam cümle ister. {fire} isim: {In case of}.', 'In the case', 'Tabeladaki kalıp: {In case of fire}.', ' fire, use the stairs.', 'Yangın durumunda merdiveni kullanın.']]
  };
  /* [cümle başı, fiil, cevap, sapma, neden, sapma2, neden2, devam, TR] zaman */
  var ZAMAN = [['I’ll leave the light on in case she ', 'come home late', 'comes home late', 'will come home late', '{in case} arkasında gelecek için geniş zaman: {comes home late}.', 'come home late', '{she} ile {-s}: {comes home late}.', '.', 'Eve geç gelirse diye ışığı açık bırakacağım.'], ['Take some food in case the shop ', 'be closed', 'is closed', 'will be closed', '{in case} arkasında gelecek için geniş zaman: {is closed}.', 'be closed', 'Özneye uyan biçim {is}: {is closed}.', '.', 'Dükkân kapalı olur diye yanına yiyecek al.'], ['I took a coat in case it ', 'get cold', 'got cold', 'gets cold', 'Bütün hikâye geçmişte: {got cold}.', 'will get cold', '{in case} arkasında {will} gelmez. Hikâye geçmişte: {got cold}.', '.', 'Hava soğur diye palto almıştım.'], ['We bought extra bread in case they ', 'stay for dinner', 'stayed for dinner', 'would stay for dinner', '{in case} arkasında {would} gelmez. Geçmişte: {stayed}.', 'stay for dinner', 'Bütün hikâye geçmişte: {stayed for dinner}.', '.', 'Yemeğe kalırlar diye fazla ekmek almıştık.'], ['I’ll give you a key in case I ', 'be out', 'am out', 'will be out', '{in case} arkasında gelecek için geniş zaman: {am out}.', 'be out', 'Özneye uyan biçim {am}: {am out}.', '.', 'Dışarıda olurum diye sana anahtar vereyim.']];
  /* [durum, cümle başı, doğru, sapma, neden, sapma2, neden2, devam, TR] in case mi, if mi? */
  var KARSI = [['Kerem belki gelir. Sen pastayı şimdiden alıyorsun.', 'I’m buying a cake now ', 'in case', 'if', '{if} dersen önce gelip gelmediğini beklersin. Şimdiden alıyorsun: {in case}.', 'unless', '{unless} “-mezse” der. Önlem: {in case}.', ' Kerem comes.', 'Kerem gelir diye şimdiden pasta alıyorum.'], ['Dolapta yemek yok. Kerem gelirse, ancak o zaman markete gideceksin.', 'I’ll go to the shop only ', 'if', 'in case', '{in case} önlem, şimdiden yapılır. Sen bekliyorsun: {if}.', 'unless', '{unless} “-mezse” der. Bekliyorsun: {if}.', ' Kerem comes.', 'Yalnızca Kerem gelirse markete gideceğim.'], ['Düğünde bebek var. Yedek kıyafet çoktan çantada.', 'We’ve packed extra clothes ', 'in case', 'if', '{if} dersen kıyafeti kirlendikten sonra koyarsın. Çoktan koydunuz: {in case}.', 'in case of', '{in case of} isim ister. Arkada tam cümle var: {in case}.', ' he gets dirty.', 'Kirlenir diye yedek kıyafet koyduk.'], ['Alarm çalmazsa Ece seni arayacak, çalarsa aramayacak.', 'She’ll call me ', 'if', 'in case', '{in case} önlem, şimdiden yapılır. Ece bekliyor: {if}.', 'in case of', '{in case of} isim ister. Arkada cümle var: {if}.', ' I don’t wake up.', 'Uyanmazsam beni arayacak.']];
  function al(h) { return R.sec(h[T.ayar.oku('baglam')] || h.gunluk); }

  T.unite({
    no: 114,
    slogan: 'Ne olur ne olmaz, al yanına',
    kesif: {
      tur: 'esle',
      giris: 'Ninenin çantasında yara bandı, düğme, çorap, sandviç. “Ne olur ne olmaz.” Her önlemin bir “ya olursa”sı var. Eşini bul.',
      ciftler: [
        ['Gökyüzü masmavi, ama bavulda şemsiye var.', 'I’ve packed an umbrella in case it rains.', '✓ Önlem şimdi, yağmur belki: in case.'],
        ['Yolda lokanta yok. Sırt çantasında üç elma.', 'She took some apples in case she got hungry.', '✓ Hikâye geçmişte: in case + geçmiş.'],
        ['Asansörün yanında kırmızı bir tabela.', 'In case of fire, use the stairs.', '✓ Tabela dili: in case of + isim.'],
        ['Kapıya yedek anahtar bıraktı, nedenini söylemedi.', 'I’ll leave it here, just in case.', '✓ just in case: “ne olur ne olmaz”, cümle bile istemez.']
      ],
      sonuc: '{in case} + cümle: “... olur diye, ne olur ne olmaz”. Önlemi **şimdiden** alırsın. Arkasında {will} yok: {in case it rains}. Yalnız başına: {just in case}. İsimle, tabelalarda: {in case of fire}.'
    },
    ogren: {
      sezdir: 'Nine evden çıkarken: “Hırkanı al, üşürsün diye.” Hava 28 derece. İşte {in case} budur: bir şey **olabilir** diye onu şimdiden yaparsın. {if} beklemektir, {in case} önlem almaktır. {Buy bread if they come} dersen önce kapıya bakarsın. {Buy bread in case they come} dersen fırına koşarsın.',
      mantik: [
        '{in case} + cümle, önlemin nedenini söyler: {I’ll take a book in case I get bored.} Gelecekten söz etsen de geniş zaman: {in case it rains}, {will rain} değil. Hikâye geçmişteyse geçmiş: {I took a book in case I got bored.}',
        '{just in case} tek başına durur: {Take a coat, just in case.} {in case of} + isim çoğu zaman tabelalarda ve “... durumunda” demek: {In case of emergency, call 112.} Amerikan İngilizcesinde {in case} bazen {if} gibi de kullanılır, ama biz farkı koruyalım.'
      ],
      kurulum: [
        ['Şimdi ya da gelecek', 'Take a map in case we get lost.', 'in case + geniş zaman'],
        ['Geçmiş', 'I took a map in case we got lost.', 'in case + geçmiş'],
        ['Tek başına', 'I’ll bring two, just in case.', '..., just in case'],
        ['Tabelada', 'In case of fire, use the stairs.', 'in case of + isim'],
        ['if ile karşılaştır', 'I’ll buy it if he comes. / in case he comes.', 'beklemek / önlem almak']
      ],
      kullanim: [
        { ad: 'Yola çıkarken', ac: 'Yağmur daha yağmadı, ama sen hazırlığını şimdiden yapıyorsun: “olur da” demek.', gunluk: [['Bring a jumper in case it’s cold.', 'Soğuk olur diye kazak getir.']], kariyer: [['Bring your ID in case they ask for it.', 'Sorarlar diye kimliğini getir.']] },
        { ad: 'Not bırakırken', ac: 'Unutma ihtimaline karşı önlem alıyorsun. Unutursan ne yapacağını değil, neden not aldığını söyler.', gunluk: [['I’ve written it down in case I forget.', 'Unuturum diye yazdım.']], kariyer: [['Here’s my card in case you need me.', 'Lazım olurum diye kartım burada.']] },
        { ad: 'Ne olur ne olmaz', ac: '{just in case}: gerekçe söylemeden.', gunluk: [['Lock the door, just in case.', 'Ne olur ne olmaz, kapıyı kilitle.']], kariyer: [['Print two copies, just in case.', 'Ne olur ne olmaz, iki nüsha bas.']] },
        { ad: 'Tabelalar', ac: '{in case of} + isim: resmî ve kısa.', gunluk: [['In case of fire, break the glass.', 'Yangın durumunda camı kırın.']], kariyer: [['In case of emergency, call this number.', 'Acil durumda bu numarayı arayın.']] },
        { ad: 'Dün aldığın önlem', ac: 'Hikâye geçmişte: {in case} + geçmiş.', gunluk: [['I took some water in case I got thirsty.', 'Susarım diye su almıştım.']], kariyer: [['We left early in case there was traffic.', 'Trafik olur diye erken çıkmıştık.']] }
      ],
      yazim: [
        ['in case', 'İki ayrı kelime: incase diye yazma. Okunuşu “in keys”, k sert.'],
        ['just in case', 'Çoğu zaman virgülden sonra, cümlenin en sonunda.']
      ],
      tuzaklar: [
        { yanlis: 'Take a coat in case it will be cold.', dogru: 'Take a coat in case it’s cold.', neden: '“Soğuk olur diye”deki gelecek {will} çağırır. {in case} arkasında {if} gibi geniş zaman gelir.' },
        { yanlis: 'I’ll buy bread if they come, I’m going now.', dogru: 'I’ll buy bread in case they come, I’m going now.', neden: 'Şimdi gidiyorsan beklemiyorsun, önlem alıyorsun. {if} olsaydı önce gelmelerini görürdün.' },
        { yanlis: 'In case of it rains, we’ll stay in.', dogru: 'If it rains, we’ll stay in.', neden: '{in case of} yalnızca isimle: {in case of rain}. Koşul söylüyorsan {if} daha doğal.' },
        { yanlis: 'Take some money in the case you need it.', dogru: 'Take some money in case you need it.', neden: 'Kalıpta {the} yok. {in the case of} “... konusunda” demek, başka bir şey.' },
        { yanlis: 'I took a map in case we get lost yesterday.', dogru: 'I took a map in case we got lost.', neden: 'Hikâye dünde. Önlem de korku da geçmişe geçer: {got lost}.' }
      ]
    },

    normal: [
      { id: 'n1', tur: 'sec', dinle: 'I’ll give you my number in case you get lost.', durum: 'Otobüsten inmeden önce Nora elini cebine attı. Ne dedi?', secenekTr: true,
        secenek: ['Kaybolursun diye sana numaramı vereyim.', ['Kaybolursan sana numaramı veririm.', 'Kaybolduktan sonra nasıl verecek? {in case}: numarayı şimdi veriyor.'], ['Numaranı ver, yoksa kayboluruz.', '{I’ll give you my number}: numara Nora’nın.']],
        tr: 'Kaybolursun diye sana numaramı vereyim.', neden: '{in case}: önlem şimdi, sorun belki sonra.', ipucu: ['Numara ne zaman veriliyor: şimdi mi, sen kaybolunca mı?', '{in case} “-ir diye” gibi.'] },
      { id: 'n2', tur: 'sec', durum: 'Hava pırıl pırıl. Annen yine de çantana bir şey sıkıştırdı.', cumle: 'Take an umbrella ___ it rains.',
        secenek: ['in case', ['in case of', '{in case of} isim ister: {in case of rain}. Arkada {it rains} var.'], ['unless', '{unless} “-mezse” der: yağmazsa şemsiye al! Önlem: {in case}.']],
        tr: 'Yağmur yağar diye bir şemsiye al.', neden: 'Yağmur yok, annen yine de önlem alıyor: “yağarsa diye”. {if it rains} deseydi şemsiyeyi yağınca alırdın.', ipucu: ['{it rains}: isim mi, cümle mi?', 'Annen yağmuru mu bekliyor, önlem mi alıyor?'] },
      { id: 'n3', tur: 'yaz', zaman: 'kalip', kok: 'forget', fiil: 'forget', durum: 'Kerem alışveriş listesini söyledi: yedi şey. Sen eline yazdın.', cumle: 'I’ve written it on my hand in case I ___.', cevap: ['forget', 'forget it'],
        tani: { 'will forget': '{in case} arkasında geniş zaman: {forget}.', forgot: 'Şimdi ya da gelecek: {forget}.', forgets: '{I} ile {-s} yok: {forget}.', 'am forgetting': 'Belki olacak bir şey: {forget}.' },
        tr: 'Unuturum diye elime yazdım.', neden: 'Unutmadan önce yazdın. {in case} arkasında gelecek için bile {will} gelmez, geniş zaman yeter.', ipucu: ['{will} gelmez. Hangi zaman?', '{if} arkasındaki gibi düşün.'] },
      { id: 'n4', tur: 'diz', durum: 'Kapıdan çıkıyorsun, ocak kapalı mı emin değilsin. Mina dönüp bakıyor.', tr: 'Ne olur ne olmaz, bir daha bak.', parca: ['Check', 'it again,', 'just', 'in case.'], sahte: ['in cases.', 'if.'],
        neden: 'Hazır parça: {just in case}. Arkasında cümle gerekmez.', ipucu: ['“Ne olur ne olmaz” üç kelime.', 'Hazır parça sona gelir.'] },
      { id: 'n5', tur: 'sec', durum: 'Çok katlı bir binada asansörün yanındaki kırmızı tabela.', cumle: '___ fire, do not use the lift.',
        secenek: ['In case of', ['In case', '{In case} arkasına cümle ister. {fire} tek başına bir isim: {In case of}.'], ['If', '{If} özne ve fiil ister: {If there’s a fire}. Burada yalnızca isim var.']],
        tr: 'Yangın durumunda asansörü kullanmayın.', neden: '“Yangın durumunda” derken arkada cümle değil isim var. İsimden önce {in case of} gelir.', ipucu: ['{fire} bir cümle mi?', 'Tabelalar kısa sever: üç kelime + isim.'] },
      { id: 'n6', tur: 'yaz', zaman: 'kalip', kok: 'get', fiil: 'get / cold', durum: 'Sam dün gece plajda montla oturduğunu anlatıyor. Ağustostu.', cumle: 'I took a coat in case it ___.', cevap: ['got cold', 'got colder'],
        tani: { 'gets cold': 'Hikâye dünde: {got cold}.', 'will get cold': '{in case} arkasında {will} gelmez, hikâye de dünde: {got cold}.', 'get cold': 'Hikâye dünde: {got cold}.' },
        tr: 'Hava soğur diye palto almıştım.', neden: 'Geçmişteki önlem: {in case} + geçmiş.', ipucu: ['{I took} geçmiş. {in case} da ona uyar.', '{get} kelimesinin ikinci biçimi.'] },
      { id: 'n7', tur: 'sec', durum: 'Ali henüz kararsız. Gelirse, ancak o zaman çayı koyacaksın, boşuna harcanmasın.', cumle: 'I’ll make tea ___ he comes. Not before!',
        secenek: ['if', ['in case', '{in case} önlem: çayı şimdiden yaparsın. Sen bekliyorsun: {if}.'], ['in case of', '{in case of} isim ister. Bekliyorsan: {if}.']],
        tr: 'Gelirse çay yaparım. Daha önce değil!', neden: '{if}: önce o olur, sonra sen yaparsın. {in case} şimdiden yapardı.', ipucu: ['{Not before!} sana ne söylüyor?', 'Beklemek mi, önlem almak mı?'] },
      { id: 'n8', tur: 'diz', durum: 'Yola çıkıyorsunuz. Mina termosu uzatıyor.', tr: 'Susarız diye biraz su getirdim.', parca: ['I’ve brought', 'some water', 'in case', 'we get thirsty.'], sahte: ['in case of', 'we will get thirsty.'],
        neden: '{in case} + geniş zaman cümlesi: {in case we get thirsty}.', ipucu: ['Önlem önce, “-ir diye” sonra.', '{will} bu kalıba girmez.'] }
    ],

    orta: [
      { id: 'o1', tur: 'yaz', zaman: 'kalip', kok: 'case', fiil: 'just / case', durum: 'İki kişilik tatile üç bavul. Sam bavullara bakıyor.', diyalog: [['Sam', 'Why do we need four towels each?'], ['Sen', '___!']], cevap: ['Just in case', 'In case'],
        tani: { 'just in the case': 'Kalıpta {the} yok: {Just in case}.', 'just case': '{in} de gerekir: {Just in case}.', 'just for case': 'Kalıp sabit: {Just in case}.', 'just in cases': 'Tekil ve sabit: {Just in case}.' },
        tr: 'Ne olur ne olmaz!', neden: '{Just in case} tek başına tam bir cevap. Gerekçe söylemeden önlem.', ipucu: ['“Ne olur ne olmaz”: üç kelime, ilki {just}.'] },
      { id: 'o2', tur: 'sec', secenekTr: true, durum: 'İki kişi komşunun partiye gelişini konuşuyor.', diyalog: [['Ali', 'I’ll buy more bread if she comes.'], ['Nora', 'I’ll buy more bread in case she comes.']],
        secenek: ['Nora ekmeği şimdiden alacak, Ali komşuyu bekleyecek.', ['Ali ekmeği şimdiden alacak, Nora komşuyu bekleyecek.', '{in case}: önlem şimdi. Bunu söyleyen Nora.'], ['İkisi de komşu gelmezse ekmek alacak.', '“-mezse” {unless} ya da {if ... doesn’t} olurdu.']],
        tr: 'Ali: Gelirse daha çok ekmek alırım. Nora: Gelir diye daha çok ekmek alacağım.', neden: '{if} önce olay sonra iş, {in case} önce iş sonra belki olay.', ipucu: ['Kim fırına şimdi gidiyor?'] },
      { id: 'o3', tur: 'yaz', zaman: 'kalip', kok: 'need', fiil: 'you / need', durum: 'Bilet görevlisi telefonuna bakmadan kâğıt biletini istiyor. İyi ki yazdırmışsın.', diyalog: [['Ece', 'You print everything!'], ['Sen', 'Of course. I kept this in case ___ it!']], cevap: ['you needed', 'we needed', 'I needed'],
        tani: { 'you need': 'Bileti geçmişte sakladın: {you needed}.', 'you will need': '{in case} arkasında {will} gelmez: {you needed}.', 'you would need': '{in case} arkasında {would} gelmez: {you needed}.', needed: 'Özne de gerekir: {you needed}.' },
        tr: 'Elbette. Lazım olur diye bunu saklamıştım!', neden: '{I kept} geçmiş, {in case} da geçmişe gider: {you needed}.', ipucu: ['{kept} hangi zaman? {in case} ona uyar.'] },
      { id: 'o4', tur: 'uret', enAz: 5, durum: 'Nora ormana kampa gidiyor ve çantası bir ekmek kadar küçük. Ona ne alması gerektiğini nedenleriyle anlat, o da itiraz etsin.', diyalog: [['Nora', 'I don’t need much. Just a book.'], ['Sen', '...']],
        olcut: ['En az üç {in case} + cümle, geniş zamanla.', 'Bir {just in case}.', 'Bir {if} cümlesi, farkı belli.'], ornek: 'You need a torch in case it gets dark. It always gets dark! Take a whistle in case you meet a bear. If you meet one, don’t whistle at it. Bring some soap, just in case. I’ve put my number on your bag in case you lose your phone. Have you got matches in case it’s cold? Good. Can I have the book?' },
      { id: 'o5', tur: 'sec', durum: 'Uçakta kabin görevlisi yelekleri gösteriyor. Gergin yolcu soruyor.', diyalog: [['Yolcu', 'Why do we need these?'], ['Görevli', 'They’re only ___ we land on water, sir.']],
        secenek: ['in case', ['in case of', '{in case of} isim ister. Arkada {we land} cümlesi var: {in case}.'], ['in the case', 'Kalıpta {the} yok: {in case}.']],
        tr: 'Yalnızca suya inersek diye, efendim.', neden: 'Önlem: {in case} + cümle, geniş zamanla.', ipucu: ['Arkada özne ve fiil var: {we land}.'] },
      { id: 'o6', tur: 'yaz', zaman: 'kalip', kok: 'case', fiil: 'case / of / rain', durum: 'Açık hava sinemasının biletinde küçük bir not. Deniz sana okutuyor.', diyalog: [['Deniz', 'What does it say at the bottom?'], ['Sen', '“___, the film will be shown inside.”']], cevap: ['In case of rain'],
        tani: { 'in case rain': 'İsim {of} ister: {In case of rain}.', 'in case of the rain': 'Genel bir durum, {the} yok: {In case of rain}.', 'in case it rains': 'Tabela dili isim sever: {In case of rain}.', 'in the case of rain': 'Kalıpta {the} yok: {In case of rain}.' },
        tr: '“Yağmur durumunda film içeride gösterilecektir.”', neden: 'Yazılı duyuru: {in case of} + isim. “... durumunda”.', ipucu: ['Duyurularda cümle değil isim: üç kelime + {rain}.'] },
      { id: 'o7', tur: 'diz', durum: 'Deden yolculuğa çıkıyor. Bavulunda bir düğme kutusu var.', tr: 'Bir tanesini kaybederim diye fazladan düğme almıştım.', parca: ['I took', 'extra buttons', 'in case', 'I lost one.'], sahte: ['I will lose one.', 'in case of'],
        neden: '{I took} geçmiş, {in case I lost one} da geçmiş.', ipucu: ['Önlem dün alınmış. {in case} arkası da ona uyar.'] }
    ],

    zor: [
      { id: 'z1', tur: 'uret', enAz: 7, durum: 'Dünyanın en temkinli adamı ıssız adaya düşüyor. Bavulunda her şey var, ama her şey için bir gerekçe. Hikâyesini yaz.',
        olcut: ['En az üç {in case} + geçmiş.', 'Bir {just in case}.', 'Sonunda işe yaramayan bir önlem.'], ornek: 'Mr Brown never travelled without six suitcases. When the ship sank, he was ready. He’d brought a tent in case the hotel was full. He’d packed a piano in case he got bored. There was a snow coat in case the weather changed, and it was forty degrees. He even had a second Mr Brown, just in case. They argued about everything. After three years a boat came. “Do you want to go home?” asked the captain. “Wait,” said both of them. “We’ll take the island, in case we miss it.”' },
      { id: 'z2', tur: 'uret', enAz: 5, gunluk: 'Evini bir hafta boyunca bir arkadaşına bırakıyorsun. Kedi, çiçekler, komşular ve tuhaf musluk için not yaz.', kariyer: 'Tatile çıkıyorsun, yerine bakacak iş arkadaşına bir not bırak. Neyi neden bıraktığını yaz.',
        olcut: ['En az iki {in case} + geniş zaman.', 'Bir {just in case}.', 'Bir {if} cümlesi: ancak o zaman yapılacak iş.'], ornek: 'Hi Mina, the files are on my desk in case the internet’s slow. I’ve written the passwords on a card in case you need them. The printer hates Mondays. If it stops, hit it on the left side. I’ve left some biscuits, just in case. Call me if the boss cries. She won’t, but Deniz’s number is under the lamp in case I don’t answer.' },
      { id: 'z3', tur: 'uret', enAz: 5, durum: 'Bir roketin uçuş öncesi güvenlik anonsunu yap. Kabin görevlisisin, ama yolcular koyun.',
        olcut: ['Bir {in case of} + isim, anons gibi.', 'En az iki {in case} + cümle.', 'Komik bir uyarı.'], ornek: 'Welcome on board. In case of fire, please don’t eat it. There’s grass under your seat in case you get hungry. Keep your hats on in case the sun’s too close. In case of a loud noise, it’s only the engine. If you feel light, look down. If you can’t see the farm, that’s normal. We’ve tied your bags to the wall, just in case. Thank you for flying with Woolly Air.' },
      { id: 'z4', tur: 'uret', enAz: 3, durum: 'Çevrendeki gerçek İngilizceyi avla. Otobüste {In case of emergency}, filmde {just in case}, mesajda {in case you forgot} geçer. Üç örnek bul ya da hatırla. Arkada isim mi var, cümle mi?',
        olcut: ['Gerçek örnekler yakaladım.', '{in case} ile {in case of} ayrımını gösterdim.', 'Kendi tabelamı yazdım.'], ornek: 'On the bus window I read: In case of emergency, break glass. After “of” there’s a noun. A friend wrote: It’s my birthday today, in case you forgot! After “in case” there’s a sentence. In a film a man packed two hats, “just in case”. My own sign for the fridge is: In case of hunger, open door. In case of more hunger, close it.' }
    ],

    havuz: [
      { id: 'h1', tur: 'sec', cumle: 'Speak quietly ___ the baby’s sleeping.', secenek: ['in case', ['in case of', '{in case of} isim ister. Arkada cümle var: {in case}.'], ['for case', 'Kalıp sabit: {in case}.']], tr: 'Bebek uyuyordur diye alçak sesle konuş.', neden: 'Emin değilsin, önlem alıyorsun: {in case}.' },
      { id: 'h2', tur: 'yaz', zaman: 'kalip', kok: 'be', fiil: 'there / be / traffic', cumle: 'Let’s leave at seven in case ___.', cevap: ['there’s traffic', 'there’s a lot of traffic', 'there is any traffic'], tani: { 'there will be traffic': '{in case} arkasında geniş zaman: {there’s traffic}.', 'there was traffic': 'Daha çıkmadınız: {there’s traffic}.', 'of traffic': '{in case of traffic} tabela dili. Cümleyle: {there’s traffic}.', 'there are traffic': '{traffic} sayılmaz: {there’s}.' }, tr: 'Trafik olur diye yedide çıkalım.', neden: '{in case} + geniş zaman: {there’s traffic}.' },
      { id: 'h3', tur: 'sec', cumle: 'I hid some money in my shoe in case someone ___ my bag.', secenek: ['stole', ['will steal', '{in case} arkasında {will} gelmez. Hikâye geçmişte: {stole}.'], ['stolen', '{stolen} tek başına fiil olmaz. {steal, stole}: ikinci biçim.']], tr: 'Biri çantamı çalar diye ayakkabıma biraz para saklamıştım.', neden: 'Geçmişteki önlem: {in case} + geçmiş.' },
      { id: 'h4', tur: 'yaz', zaman: 'kalip', kok: 'case', fiil: 'in case / she / call', cumle: 'I’ve got my phone in my hand ___.', cevap: ['in case she calls', 'in case she calls me'], tani: { 'in case she will call': '{in case} arkasında geniş zaman: {she calls}.', 'in case she call': '{she} ile {-s}: {in case she calls}.', 'if she calls': 'Telefon şimdiden elinde: önlem, {in case she calls}.', 'in case of she calls': '{of} isim ister: {in case she calls}.' }, tr: 'Arar diye telefonum elimde.', neden: '{in case} + geniş zaman: {she calls}.' },
      { id: 'h5', tur: 'sec', cumle: 'We don’t need a taxi now. We’ll take one only ___ it rains.', secenek: ['if', ['in case', '{in case} önlem: taksiyi şimdiden tutarsın. {only} bekliyor: {if}.'], ['in case of', '{in case of} isim ister. Arkada cümle var: {if}.']], tr: 'Şimdi taksiye gerek yok. Yalnızca yağmur yağarsa bineriz.', neden: 'Bekliyorsun, önlem almıyorsun: {only if}.' },
      { id: 'h6', tur: 'diz', tr: 'Ne olur ne olmaz diye iki şemsiye getirdim.', parca: ['I’ve brought', 'two umbrellas,', 'just', 'in case.'], sahte: ['in case of.', 'only'], neden: '{just in case} sona gelir, virgülden sonra.' }
    ],

    uret: [
      function () {
        var o = al(HANGI);
        return { tur: 'sec', cumle: o[0] + '___' + o[6], secenek: [o[1], [o[2], o[3]], [o[4], o[5]]], tr: o[7], neden: o[1] === 'In case of' ? 'Tabela dili: {in case of} + isim.' : 'Önlem + {in case} + cümle.' };
      },
      function () {
        var o = R.sec(ZAMAN), t = {};
        t[o[3]] = o[4];
        t[o[5]] = o[6];
        return { tur: 'yaz', zaman: 'kalip', kok: o[1].split(' ')[0], fiil: o[1], tani: t, cumle: o[0] + '___' + o[7], cevap: [o[2]], tr: o[8], neden: '{in case} arkasında {will} yok: şimdi ve gelecek için geniş zaman, hikâyede geçmiş.' };
      },
      function () {
        var o = R.sec(KARSI);
        return { tur: 'sec', durum: o[0], cumle: o[1] + '___' + o[7], secenek: [o[2], [o[3], o[4]], [o[5], o[6]]], tr: o[8], neden: '{in case}: önlem şimdiden. {if}: önce olay, sonra iş.' };
      }
    ]
  });
})();
