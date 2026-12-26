/* Süreç kayıtları: haftanın 84 penceresi, seviye izleri, öz değerlendirme, defter. */
(function () {
  'use strict';
  var T = window.Temas, D = T.depo;

  T.iz = {
    /* İngilizceye dokunulan iki saatlik dilimi işaretler. */
    dokun: function () {
      var p = D.oku('pencere', {}), a = T.tarih.anahtar(), dilim = Math.floor(new Date().getHours() / 2), sinir, k;
      p[a] = p[a] || [];
      if (p[a].indexOf(dilim) > -1) return;
      p[a].push(dilim);
      sinir = T.tarih.anahtar(T.tarih.ekle(-90));
      for (k in p) if (k < sinir) delete p[k];
      D.yaz('pencere', p);
    },
    /* Bu haftanın pazartesiden pazara 7 günü: [{anahtar, dilimler}] */
    hafta: function () {
      var p = D.oku('pencere', {}), b = new Date(), kay = (b.getDay() + 6) % 7, g = [], i, a;
      for (i = 0; i < 7; i++) { a = T.tarih.anahtar(T.tarih.ekle(i - kay)); g.push({ anahtar: a, dilimler: p[a] || [], bugun: i === kay }); }
      return g;
    },
    surec: function () {
      var s = D.oku('surec', {});
      s.seviye = s.seviye || {}; s.oz = s.oz || {}; s.karisik = s.karisik || []; s.kelime = s.kelime || {}; s.gun = s.gun || {};
      return s;
    },
    surecYaz: function (degistir) { var s = T.iz.surec(); degistir(s); D.yaz('surec', s); },
    defter: function () { return D.oku('defter', []); },
    deftereYaz: function (gorev, metin) {
      var d = T.iz.defter();
      d.unshift({ t: T.tarih.anahtar(), g: gorev, m: metin });
      D.yaz('defter', d.slice(0, 300));
    },
    defterdenSil: function (i) { var d = T.iz.defter(); d.splice(i, 1); D.yaz('defter', d); }
  };
})();
