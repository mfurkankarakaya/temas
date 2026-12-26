/* Tekrar Kutusu: aralıklı tekrar. Her doğru cevap kartı bir sonraki, daha uzun aralığa taşır. */
(function () {
  'use strict';
  var T = window.Temas, ARALIK = [0, 1, 3, 7, 16];

  function oku() { return T.depo.oku('kutu', {}); }
  function yaz(k) { T.depo.yaz('kutu', k); T.menuyuTazele(); }

  T.tekrar = {
    ARALIK: ARALIK,
    hepsi: function () {
      var k = oku();
      return Object.keys(k).map(function (id) { k[id].id = id; return k[id]; });
    },
    varMi: function (id) { return !!oku()[id]; },
    /* q: soru veya {id:'k:work'}. Üretilmiş sorunun kendisi de saklanır. */
    ekle: function (q, neden) {
      var k = oku(), v = k[q.id];
      if (v && neden === 'isaret') return;
      k[q.id] = { a: 0, s: T.tarih.anahtar(), n: v ? v.n : neden, e: v ? v.e : T.tarih.anahtar() };
      if (q.uretilen) k[q.id].q = q;
      yaz(k);
    },
    cikar: function (id) { var k = oku(); delete k[id]; yaz(k); },
    bekleyen: function () {
      var b = T.tarih.anahtar();
      return T.tekrar.hepsi().filter(function (x) { return x.s <= b && T.tekrar.coz(x); });
    },
    /* Kartı soruya çevirir. Kelime kartı her seferinde yeni bir cümleyle gelir. */
    coz: function (x) {
      if (x.q) return x.q;
      if (x.id.indexOf('k:') === 0) {
        var w = T.veri.kelimeler.filter(function (k) { return 'k:' + k.id === x.id; })[0];
        return w ? T.karisim.kelimeSorusu(w) : null;
      }
      var bulunan = null;
      T.uniteHazir().forEach(function (no) {
        ['normal', 'orta', 'zor', 'havuz'].forEach(function (s) {
          (T.veri.uniteler[no][s] || []).forEach(function (q) { if (q.id === x.id) bulunan = q; });
        });
      });
      return bulunan;
    },
    /* Döner: 'yerlesti' | 'ilerledi' | 'basa' */
    sonuc: function (id, dogru) {
      var k = oku(), x = k[id];
      if (!x) return null;
      if (!dogru) { x.a = 1; x.s = T.tarih.anahtar(T.tarih.ekle(1)); yaz(k); return 'basa'; }
      x.a += 1;
      if (x.a >= ARALIK.length) {
        delete k[id]; yaz(k);
        T.iz.surecYaz(function (s) { s.yerlesen = (s.yerlesen || 0) + 1; });
        return 'yerlesti';
      }
      x.s = T.tarih.anahtar(T.tarih.ekle(ARALIK[x.a]));
      yaz(k);
      return 'ilerledi';
    }
  };
})();
