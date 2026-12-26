/* Soru üreticilerinin ortak malzemesi: kişiler ve eylemler.
   kok: Türkçe fiil kökü, y: -yor biçimi, g: geniş zaman biçimi, d: -di biçimi, son: fiilden sonra gelen nesne. */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  var kisiler = [
    { en: 'I', be: 'am', uc: false, tr: 'Ben', k: 'ben' },
    { en: 'We', be: 'are', uc: false, tr: 'Biz', k: 'biz' },
    { en: 'Ece', be: 'is', uc: true, tr: 'Ece' },
    { en: 'Kerem', be: 'is', uc: true, tr: 'Kerem' },
    { en: 'My sister', be: 'is', uc: true, tr: 'Ablam', trK: 'ablam' },
    { en: 'My father', be: 'is', uc: true, tr: 'Babam', trK: 'babam' },
    { en: 'My friends', be: 'are', uc: false, tr: 'Arkadaşlarım', trK: 'arkadaşlarım' },
    { en: 'Mina and Deniz', be: 'are', uc: false, tr: 'Mina ile Deniz' }
  ];
  var eylemler = {
    gunluk: [
      { f: 'cook', son: 'dinner', trOn: 'akşam yemeği', kok: 'pişir', y: 'pişiriyor', g: 'pişirir', d: 'pişirdi' },
      { f: 'water', son: 'the plants', trOn: 'çiçekleri', kok: 'sula', y: 'suluyor', g: 'sular', d: 'suladı' },
      { f: 'clean', son: 'the kitchen', trOn: 'mutfağı', kok: 'temizle', y: 'temizliyor', g: 'temizler', d: 'temizledi' },
      { f: 'wash', son: 'the car', trOn: 'arabayı', kok: 'yıka', y: 'yıkıyor', g: 'yıkar', d: 'yıkadı' },
      { f: 'play', son: 'chess', trOn: 'satranç', kok: 'oyna', y: 'oynuyor', g: 'oynar', d: 'oynadı' },
      { f: 'watch', son: 'a film', trOn: 'film', kok: 'izle', y: 'izliyor', g: 'izler', d: 'izledi' },
      { f: 'make', son: 'bread', trOn: 'ekmek', kok: 'yap', y: 'yapıyor', g: 'yapar', d: 'yaptı' },
      { f: 'swim', son: 'in the lake', trOn: 'gölde', kok: 'yüz', y: 'yüzüyor', g: 'yüzer', d: 'yüzdü' }
    ],
    kariyer: [
      { f: 'answer', son: 'emails', trOn: 'e-postaları', kok: 'yanıtla', y: 'yanıtlıyor', g: 'yanıtlar', d: 'yanıtladı' },
      { f: 'write', son: 'a report', trOn: 'rapor', kok: 'yaz', y: 'yazıyor', g: 'yazar', d: 'yazdı' },
      { f: 'check', son: 'the orders', trOn: 'siparişleri', kok: 'kontrol et', y: 'kontrol ediyor', g: 'kontrol eder', d: 'kontrol etti' },
      { f: 'prepare', son: 'a lesson', trOn: 'ders', kok: 'hazırla', y: 'hazırlıyor', g: 'hazırlar', d: 'hazırladı' },
      { f: 'record', son: 'music in the studio', trOn: 'stüdyoda müzik', kok: 'kaydet', y: 'kaydediyor', g: 'kaydeder', d: 'kaydetti' },
      { f: 'test', son: 'the new software', trOn: 'yeni yazılımı', kok: 'dene', y: 'deniyor', g: 'dener', d: 'denedi' },
      { f: 'plan', son: 'a meeting', trOn: 'toplantı', kok: 'planla', y: 'planlıyor', g: 'planlar', d: 'planladı' },
      { f: 'study', son: 'the budget', trOn: 'bütçeyi', kok: 'incele', y: 'inceliyor', g: 'inceler', d: 'inceledi' }
    ]
  };

  /* Türkçe çekim: ünlü uyumu */
  function sonUnlu(s) { var m = s.match(/[aıoueiöü]/g); return m ? m[m.length - 1] : 'e'; }
  function dar(s) { var u = sonUnlu(s); return 'aı'.indexOf(u) > -1 ? 'ı' : 'ei'.indexOf(u) > -1 ? 'i' : 'ou'.indexOf(u) > -1 ? 'u' : 'ü'; }
  function genisU(s) { return 'aıou'.indexOf(sonUnlu(s)) > -1 ? 'a' : 'e'; }
  function kisiEki(s, k) { return k === 'ben' ? s + dar(s) + 'm' : k === 'biz' ? s + dar(s) + 'z' : s; }

  function gecmisEki(s, k) { return k === 'ben' ? s + 'm' : k === 'biz' ? s + 'k' : s; }

  function mis(kok) { var u = dar(kok); return kok + 'm' + u + 'şt' + u; }
  function gelecekEki(kok, k) {
    var a = genisU(kok), s = kok + (/[aıoueiöü]$/.test(kok) ? 'y' : '') + a;
    return k === 'ben' ? s + 'c' + a + 'ğ' + dar(s) + 'm' : k === 'biz' ? s + 'c' + a + 'ğ' + dar(s) + 'z' : s + 'c' + a + 'k';
  }

  T.veri.ortak = {
    kisiler: kisiler,
    eylemler: eylemler,
    eylem: function () { return R.sec(eylemler[T.ayar.oku('baglam')] || eylemler.gunluk); },
    /* Cümle başındaki harfi Türkçe kurala göre büyütür */
    bas: function (s) { return s.charAt(0).toLocaleUpperCase('tr') + s.slice(1); },
    tr: {
      surer: function (e, k) { return e.trOn + ' ' + kisiEki(e.y, k); },
      surerDegil: function (e, k) {
        var m = e.kok + 'm' + dar(e.kok) + 'yor';
        return e.trOn + ' ' + kisiEki(m, k);
      },
      genel: function (e, k) { return e.trOn + ' ' + kisiEki(e.g, k); },
      genelDegil: function (e, k) {
        var a = genisU(e.kok), m = e.kok + 'm' + a;
        return e.trOn + ' ' + (k === 'ben' ? m + 'm' : k === 'biz' ? m + 'y' + dar(m) + 'z' : m + 'z');
      },
      gecmis: function (e, k) { return e.trOn + ' ' + gecmisEki(e.d, k); },
      gecmisDegil: function (e, k) { var m = e.kok + 'm' + genisU(e.kok); return e.trOn + ' ' + gecmisEki(m + 'd' + dar(m), k); },
      surerdi: function (e, k) { return e.trOn + ' ' + gecmisEki(e.y + 'du', k); },
      surerdiDegil: function (e, k) { return e.trOn + ' ' + gecmisEki(e.kok + 'm' + dar(e.kok) + 'yordu', k); },
      /* pişirmişti / pişirmemişti */
      misti: function (e, k) { return e.trOn + ' ' + gecmisEki(mis(e.kok), k); },
      mistiDegil: function (e, k) { return e.trOn + ' ' + gecmisEki(mis(e.kok + 'm' + genisU(e.kok)), k); },
      /* eskiden pişirirdi / pişirmezdi */
      eskiden: function (e, k) { return e.trOn + ' ' + gecmisEki(e.g + 'd' + dar(e.g), k); },
      eskidenDegil: function (e, k) { var m = e.kok + 'm' + genisU(e.kok) + 'z'; return e.trOn + ' ' + gecmisEki(m + 'd' + dar(m), k); },
      /* pişirecek / pişirmeyecek */
      gelecek: function (e, k) { return e.trOn + ' ' + gelecekEki(e.kok.replace(/et$/, 'ed'), k); },
      gelecekDegil: function (e, k) { return e.trOn + ' ' + gelecekEki(e.kok + 'm' + genisU(e.kok), k); }
    },
    /* Türkçesi sıklık anlamı taşıyan ve her eyleme uyan ifadeler */
    siklik: [['every Monday', 'Her pazartesi'], ['on Fridays', 'Cuma günleri'], ['twice a week', 'Haftada iki kez'], ['every weekend', 'Her hafta sonu']],
    /* Bitmiş zaman */
    dun: [['yesterday', 'Dün'], ['last weekend', 'Geçen hafta sonu'], ['two days ago', 'İki gün önce']],
    /* Şu anı gösteren giriş; özneye göre doğal olanı seçilir */
    simdi: function (k) { return R.sec(k.k ? [['Not now.', 'Şimdi olmaz.'], ['Don’t call now.', 'Şimdi arama.']] : [['Look!', 'Bak!'], ['Don’t call now.', 'Şimdi arama.']]); }
  };
})();
