/* Keşif etkileşimleri: okumadan önce dokunulan küçük deneyler. Türler: cizgi, hafta, mercek. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el, NS = 'http://www.w3.org/2000/svg';

  function svg(ad, oz, ust) {
    var d = document.createElementNS(NS, ad), k;
    for (k in oz) d.setAttribute(k, oz[k]);
    if (ust) ust.appendChild(d);
    return d;
  }
  function sonucKutusu(metin) { return el('p', { class: 'kesif-sonuc', hidden: true }, T.zengin(metin)); }

  var turler = {
    /* Zaman çizgisi: iş öncesi, sırası, sonrası */
    cizgi: function (v) {
      var kisi = 0, an = 0, gezilen = {}, kisiler = {};
      var cumle = el('p', { class: 'kesif-cumle', 'aria-live': 'polite' }), tr = el('p', { class: 'anlam' }), sonuc = sonucKutusu(v.sonuc);
      var s = svg('svg', { viewBox: '60 22 260 112', class: 'ocak', 'aria-hidden': 'true' });
      svg('path', { d: 'M20 128H300', class: 'c-cizgi' }, s);
      var alev = svg('path', { d: 'M138 126c-6-8 2-12 2-18 6 5 8 12 4 18M156 126c-6-9 3-14 3-22 7 6 9 15 5 22M175 126c-6-8 2-12 2-18 6 5 8 12 4 18', class: 'c-alev' }, s);
      svg('path', { d: 'M112 72h96v22a10 10 0 0 1-10 10h-76a10 10 0 0 1-10-10zM98 78h14M208 78h14', class: 'c-tencere' }, s);
      var buhar = svg('path', { d: 'M138 60c-8-10 8-16 0-28M160 60c-8-10 8-16 0-28M182 60c-8-10 8-16 0-28', class: 'c-buhar' }, s);
      var tabak = svg('path', { d: 'M236 120h56l-8 8h-40zM246 120c2-14 34-14 36 0', class: 'c-tabak' }, s);
      var kay = el('input', { type: 'range', min: '0', max: '2', step: '1', value: '0', 'aria-label': 'Zaman çizgisi', oninput: function () { an = +kay.value; ciz(); } });
      var ADIM = ['Öncesinde', 'Ortasında', 'Sonrasında'];
      function ciz() {
        var k = v.kisiler[kisi], be = k[1];
        gezilen[an] = kisiler[kisi] = true;
        alev.style.opacity = buhar.style.opacity = an === 1 ? 1 : 0;
        tabak.style.opacity = an === 2 ? 1 : 0;
        kay.setAttribute('aria-valuetext', ADIM[an]);
        T.bosalt(cumle).appendChild(el('span', { lang: 'en' }, k[0] + ' ', el('b', { class: 'p-be' }, be), an === 1 ? ' ' : ' not ', el('b', { class: 'p-ing' }, 'cooking'), ['  yet.', '.', ' any more.'][an].replace('  ', ' ')));
        tr.textContent = k[2] + (an === 1 ? ' yemek pişiriyor' + k[3] + '.' : an === 0 ? ' henüz yemek pişirmiyor' + k[3] + '.' : ' artık yemek pişirmiyor' + k[3] + '.');
        [].forEach.call(adimlar.children, function (d, n) { d.setAttribute('aria-pressed', String(n === an)); });
        if (Object.keys(gezilen).length === 3 && Object.keys(kisiler).length > 1) sonuc.hidden = false;
      }
      var adimlar = el('div', { class: 'secmeli uclu', role: 'group', 'aria-label': 'Zaman' }, ADIM.map(function (m, n) {
        return el('button', { type: 'button', 'aria-pressed': 'false', onclick: function () { an = n; kay.value = n; ciz(); } }, m);
      }));
      var kisiSec = T.secmeli('Kişi', v.kisiler.map(function (k, n) { return [n, T.en(k[0])]; }), 0, function (n) { kisi = n; ciz(); });
      ciz();
      return el('div', { class: 'kesif ikili' }, el('div', { class: 'kesif-alan' }, s, kay, adimlar), el('div', null, kisiSec, cumle, tr, sonuc));
    },

    /* Hafta: gün seçimi sıklık cümlesine dönüşür */
    hafta: function (v) {
      var gun = [1, 0, 0, 0, 0, 0, 0], kisi = 1, sayilar = {}, kisiler = {}, GUN = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'], TAM = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
      var cumle = el('p', { class: 'kesif-cumle', 'aria-live': 'polite' }), tr = el('p', { class: 'anlam' }), sonuc = sonucKutusu(v.sonuc);
      var SAYI = ['', 'once', 'twice', 'three times', 'four times', 'five times', 'six times'];
      function ciz() {
        var n = gun.reduce(function (a, b) { return a + b; }, 0), k = v.kisiler[kisi], s = k[1];
        sayilar[n] = kisiler[kisi] = true;
        T.bosalt(cumle).appendChild(el('span', { lang: 'en' }, k[0] + (n ? ' ' : ' never '), v.fiil, s ? el('b', { class: 'p-s' }, 's') : null, n === 0 ? '.' : n === 7 ? ' every day.' : ' ' + SAYI[n] + ' a week.'));
        var y = k[0] === 'I' ? 'yüzerim' : 'yüzer', d = k[0] === 'I' ? 'yüzmem' : 'yüzmez';
        tr.textContent = k[2] + (n === 0 ? ' hiç ' + d : n === 7 ? ' her gün ' + y : ' haftada ' + n + ' kez ' + y) + '.';
        if (Object.keys(sayilar).length > 2 && Object.keys(kisiler).length > 1) sonuc.hidden = false;
      }
      var gunler = el('div', { class: 'gunler', role: 'group', 'aria-label': 'Yüzdüğü günler' }, GUN.map(function (g, i) {
        return el('button', { type: 'button', 'aria-label': TAM[i], 'aria-pressed': String(!!gun[i]), onclick: function (o) { gun[i] = gun[i] ? 0 : 1; o.currentTarget.setAttribute('aria-pressed', String(!!gun[i])); ciz(); } }, g);
      }));
      var kisiSec = T.secmeli('Kişi', v.kisiler.map(function (k, n) { return [n, T.en(k[0])]; }), 1, function (n) { kisi = n; ciz(); });
      ciz();
      return el('div', { class: 'kesif ikili' }, el('div', { class: 'kesif-alan' }, gunler, kisiSec), el('div', null, cumle, tr, sonuc));
    },

    /* Mercek: cümle fotoğraf mı, kimlik mi? */
    mercek: function (v) {
      var kalan = 0, sonuc = sonucKutusu(v.sonuc), AD = { foto: 'Fotoğraf', kimlik: 'Kimlik' };
      var alan = el('div', { class: 'mercek' }, v.kisiler.map(function (k) {
        return el('div', { class: 'mercek-kisi' }, el('p', { class: 'durum' }, k.tr), k.cumleler.map(function (c) {
          kalan += 1;
          var not = el('span', { class: 'mercek-not', 'aria-live': 'polite' }), bilindi = false;
          return el('div', { class: 'mercek-satir' }, el('p', null, T.en(c[0])), el('div', { class: 'secmeli', role: 'group', 'aria-label': 'Bu cümle hangisi?' }, ['foto', 'kimlik'].map(function (t) {
            return el('button', {
              type: 'button', 'aria-pressed': 'false', onclick: function (o) {
                var d = o.currentTarget;
                if (bilindi) return;
                if (t === c[1]) {
                  bilindi = true;
                  d.setAttribute('aria-pressed', 'true');
                  not.textContent = t === 'foto' ? '✓ Şu sıra olan.' : '✓ Genelde böyle.';
                  if (--kalan === 0) sonuc.hidden = false;
                } else {
                  not.textContent = t === 'foto' ? 'Fiile bak: {-ing} yok.'.replace(/[{}]/g, '') : 'Fiile bak: is ... -ing var.';
                }
              }
            }, AD[t]);
          })), not);
        }));
      }));
      return el('div', { class: 'kesif' }, alan, sonuc);
    }
  };

  T.kesif = function (v) { return el('div', null, el('p', { class: 'giris' }, T.zengin(v.giris)), turler[v.tur](v)); };
})();
