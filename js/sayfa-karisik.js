/* Karışık alıştırma: kapsam seçimi, tahmin ve rastgele test turu. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el, sec = null;

  T.sayfa('karisik', {
    ciz: function () {
      var h = T.uniteHazir();
      sec = sec || { uniteler: h.slice(), kelime: true, n: 10, tahmin: 6 };
      var tahmin = el('output', { class: 'tahmin' }, sec.tahmin), uyari = el('p', { class: 'uyari-metin', role: 'status' });
      function tahminDegis(d) { sec.tahmin = Math.max(0, Math.min(sec.n, sec.tahmin + d)); tahmin.textContent = sec.tahmin; }
      function kutucuk(etiket, acik, degis) { return el('label', { class: 'kutucuk' }, el('input', { type: 'checkbox', checked: acik, onchange: function (o) { degis(o.target.checked); uyari.textContent = ''; } }), el('span', null, etiket)); }
      return el('div', { class: 'okuma' }, el('h1', null, 'Karışık alıştırma'),
        el('p', { class: 'giris' }, 'Sorular seçtiğin ünitelerden karışarak gelir. Konunun adını görmediğin için hangi yapının gerektiğine sen karar verirsin. Yanlışların kendiliğinden Tekrar Kutusuna gider.'),
        el('h2', null, 'Neler karışsın?'),
        el('div', { class: 'kapsam' }, h.map(function (no) {
          return kutucuk([no + '. ', T.uniteBilgi(no).ad], sec.uniteler.indexOf(no) > -1, function (a) { sec.uniteler = sec.uniteler.filter(function (x) { return x !== no; }).concat(a ? [no] : []); });
        }), kutucuk('Kelimeler, dört zamanda', sec.kelime, function (a) { sec.kelime = a; })),
        el('h2', null, 'Kaç soru?'),
        T.secmeli('Soru sayısı', [[5, '5'], [10, '10'], [20, '20']], sec.n, function (n) { sec.n = n; tahminDegis(0); }),
        el('h2', null, 'Kaçını ilk denemede kurarsın?'),
        el('div', { class: 'tahmin-satir' }, el('button', { type: 'button', class: 'ikincil', 'aria-label': 'Azalt', onclick: function () { tahminDegis(-1); } }, '−'), tahmin, el('button', { type: 'button', class: 'ikincil', 'aria-label': 'Artır', onclick: function () { tahminDegis(1); } }, '+')),
        el('p', { class: 'soluk' }, 'Tahminin tutması gerekmiyor. Kendini ne kadar iyi tanıdığını görmek için.'),
        uyari,
        el('button', { type: 'button', class: 'birincil', onclick: function () { if (!sec.uniteler.length && !sec.kelime) { uyari.textContent = 'En az bir ünite seç ya da kelimeleri aç.'; return; } T.git('karisiktur'); } }, 'Karıştır ve başla'));
    }
  });

  T.sayfa('karisiktur', {
    odak: true,
    ciz: function () {
      var s = sec || { uniteler: T.uniteHazir(), kelime: true, n: 10, tahmin: 6 };
      return T.turKur({
        baslik: 'Karışık alıştırma', sorular: T.karisim.kur(s), mod: 'karisik', cikis: 'karisik',
        bitince: function (r) {
          var ilk = r.filter(function (x) { return x.ilk; }).length, fark = ilk - s.tahmin, grup = {};
          T.iz.surecYaz(function (k) { k.karisik.unshift({ t: T.tarih.anahtar(), n: r.length, tahmin: s.tahmin, ilk: ilk }); k.karisik = k.karisik.slice(0, 30); });
          r.forEach(function (x) { var a = x.q.kelime ? 'k' : x.q.unite; grup[a] = grup[a] || [0, 0]; grup[a][1] += 1; if (x.ilk) grup[a][0] += 1; });
          return el('div', { class: 'okuma' }, el('h1', null, 'Karışım tamam'),
            el('p', { class: 'giris' }, 'Tahminin ' + s.tahmin + ' idi, ilk denemede ' + ilk + ' cümle kurdun. ' + (fark > 1 ? 'Sandığından daha çoğunu biliyorsun.' : fark < -1 ? 'Tanımak ile kurmak farklı işler. Aşağıdakiler bir sonraki adımın.' : 'Kendini iyi tanıyorsun.')),
            el('ul', { class: 'dokum' }, Object.keys(grup).map(function (a) {
              return el('li', null, el('span', null, a === 'k' ? 'Kelimeler' : a + '. ' + T.uniteBilgi(+a).ad), el('b', null, grup[a][0] + ' / ' + grup[a][1]), a !== 'k' && grup[a][0] < grup[a][1] ? el('a', { href: '#/unite/' + a + '/ogren' }, 'Mantığına bak') : null);
            })),
            r.some(function (x) { return !x.ilk; }) ? T.turOzeti(r).slice(1) : null,
            el('div', { class: 'dugmeler' }, el('button', { type: 'button', class: 'birincil', onclick: T.yenile }, 'Yeniden karıştır'), el('a', { class: 'ikincil', href: '#/karisik' }, 'Seçimi değiştir')));
        }
      });
    }
  });
})();
