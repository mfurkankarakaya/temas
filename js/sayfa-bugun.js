/* Bugün: haftanın 84 penceresi ve günlük kısa temas turu. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el, R = T.rastgele;

  /* 7 gün × 12 iki saatlik dilim = 84 pencere */
  T.kule = function () {
    var h = T.iz.hafta(), simdi = Math.floor(new Date().getHours() / 2), yanan = 0, GUN = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'], kap = el('div', { class: 'kule-izgara', 'aria-hidden': 'true' }), d;
    kap.appendChild(el('i'));
    h.forEach(function (g, i) { yanan += g.dilimler.length; kap.appendChild(el('b', { class: g.bugun ? 'bu' : null }, GUN[i])); });
    for (d = 0; d < 12; d++) {
      kap.appendChild(el('i', null, d % 3 === 0 ? (d * 2 < 10 ? '0' : '') + d * 2 : ''));
      h.forEach(function (g) { kap.appendChild(el('span', { class: (g.dilimler.indexOf(d) > -1 ? 'yanik' : '') + (g.bugun && d === simdi ? ' simdi' : '') })); });
    }
    return el('figure', { class: 'kule' }, kap, el('figcaption', null, yanan ? 'Bu hafta 84 pencereden ' + yanan + ' tanesinde İngilizceye dokundun.' : 'Bu hafta henüz ışık yok. Çerçeveli pencere, şu an içinde olduğun iki saat.'));
  };

  function sonUnite() {
    var s = T.iz.surec().son, h = T.uniteHazir();
    return h.indexOf(s) > -1 ? s : h[0];
  }

  T.sayfa('bugun', {
    ciz: function () {
      var bekleyen = T.tekrar.bekleyen().length, yapildi = T.iz.surec().gun[T.tarih.anahtar()], b = T.uniteBilgi(sonUnite());
      return el('div', { class: 'bugun' },
        el('section', { class: 'bugun-metin' },
          el('h1', null, 'Haftanın 84 penceresi var. Ders yalnızca birini yakar.'),
          el('p', { class: 'giris' }, 'Haftada 2 saat ders, 168 saatin 84’te biri eder. Takıldığın yerler çoğu zaman yetenekten değil, bu kadar az temastan gelir. Birkaç dakikalık bir temas, içinde olduğun pencereyi yakmaya yeter.'),
          el('a', { class: 'birincil', href: '#/gunluk' }, yapildi ? 'Bir temas daha yap' : 'Bugünün temasına başla'),
          el('ul', { class: 'yollar' },
            el('li', null, el('a', { href: '#/unite/' + b.no + '/kesfet' }, el('b', null, 'Ünite ' + b.no), el('span', null, T.konu(b.ad)))),
            el('li', null, el('a', { href: '#/kutu' }, el('b', null, 'Tekrar Kutusu'), el('span', null, bekleyen ? bekleyen + ' kart bugün seni bekliyor' : 'Bugün bekleyen kart yok'))))),
        T.kule());
    }
  });

  /* Günlük tur: bekleyen kartlar, yeni bir kelime, bir gramer sorusu, çevreden bir görev */
  function gunlukSorular() {
    var l = [], s = T.iz.surec(), b = T.ayar.oku('baglam');
    R.karistir(T.tekrar.bekleyen()).slice(0, 3).forEach(function (x) { var q = T.tekrar.coz(x); if (q && q.tur !== 'uret') l.push(Object.assign({}, q, { kutudan: true })); });
    var yeni = T.veri.kelimeler.filter(function (w) { return !s.kelime[w.id]; })[0] || R.sec(T.veri.kelimeler);
    var z = R.karistir(T.karisim.ZAMANLAR);
    l.push({ tur: 'tanit', id: 't:' + yeni.id, w: yeni }, T.karisim.kelimeSorusu(yeni, z[0], false), T.karisim.kelimeSorusu(yeni, z[1], false));
    l.push(T.karisim.uretilmis(sonUnite()));
    var g = R.sec(T.veri.gorevler.filter(function (x) { return !x.b || x.b === b; }));
    l.push({ tur: 'uret', id: 'gorev', durum: g.gorev, enAz: 1, ornek: g.ornek, olcut: ['Önce sesli denedim.', 'Yazdığım şey benim hayatımdan.', 'Bilmediğim bir kelimeyi bildiklerimle anlatmayı denedim.'] });
    return { l: l, w: yeni };
  }

  T.sayfa('gunluk', {
    odak: true,
    ciz: function () {
      var g = gunlukSorular();
      return T.turKur({
        baslik: 'Bugünün teması', sorular: g.l, mod: 'birlikte', cikis: 'bugun',
        bitince: function (s) {
          T.iz.surecYaz(function (k) { k.gun[T.tarih.anahtar()] = true; k.kelime[g.w.id] = T.tarih.anahtar(); });
          return el('div', { class: 'bugun' }, el('section', { class: 'bugun-metin' }, el('h1', null, 'Bu pencere yandı.'), T.turOzeti(s),
            el('p', null, 'Bugün bir ara ', T.en(g.w.en), ' kelimesiyle içinden bir cümle kur. Yazman gerekmiyor.'),
            el('a', { class: 'birincil', href: '#/bugun' }, 'Tamam')), T.kule());
        }
      });
    }
  });
})();
