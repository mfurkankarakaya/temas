/* Keşif etkileşimleri için ek (11–20. üniteler). Türler: tablo, varis, tahmin. Var olan stil sınıflarını kullanır. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el, onceki = T.kesif;

  function sonucKutusu(m) { return el('p', { class: 'kesif-sonuc', hidden: true }, T.zengin(m)); }
  function kur(kutu, parcalar) {
    T.bosalt(kutu).appendChild(el('span', { lang: 'en' }, parcalar.map(function (p) { return Array.isArray(p) ? el('b', { class: p[1] }, p[0]) : p; })));
  }

  var turler = {
    /* Seçim grupları değiştikçe cümle yeniden kurulur.
       gruplar: [[etiket, [seçenek, ...]], ...]   kur(seçimler) -> {durum, parca, tr}   Bütün seçenekler görülünce sonuç açılır. */
    tablo: function (v) {
      var sec = v.gruplar.map(function () { return 0; }), gorulen = v.gruplar.map(function () { return {}; });
      var durum = el('p', { class: 'durum' }), cumle = el('p', { class: 'kesif-cumle', 'aria-live': 'polite' }), tr = el('p', { class: 'anlam' }), sonuc = sonucKutusu(v.sonuc);
      function ciz() {
        var c = v.kur(sec);
        sec.forEach(function (s, i) { gorulen[i][s] = true; });
        durum.textContent = c.durum || '';
        durum.hidden = !c.durum;
        kur(cumle, c.parca);
        tr.textContent = c.tr;
        if (gorulen.every(function (g, i) { return Object.keys(g).length === v.gruplar[i][1].length; })) sonuc.hidden = false;
      }
      var gruplar = v.gruplar.map(function (g, i) {
        return el('div', { class: 'mercek-satir' }, el('p', null, g[0]), T.secmeli(g[0], g[1].map(function (s, n) { return [n, T.zengin(s)]; }), 0, function (n) { sec[i] = n; ciz(); }));
      });
      ciz();
      return el('div', { class: 'kesif ikili' }, el('div', { class: 'kesif-alan' }, gruplar), el('div', null, durum, cumle, tr, sonuc));
    },

    /* İki saat: Kerem 21.00’de çıkar, Ece’nin varışını sen ayarlarsın */
    varis: function (v) {
      var SAAT = ['20.00', '20.30', '21.30', '22.00'], i = 0, gorulen = {};
      var durum = el('p', { class: 'durum' }), cumle = el('p', { class: 'kesif-cumle', 'aria-live': 'polite' }), tr = el('p', { class: 'anlam' }), sonuc = sonucKutusu(v.sonuc);
      var kay = el('input', { type: 'range', min: '0', max: '3', step: '1', value: '0', 'aria-label': 'Ece’nin geldiği saat', oninput: function () { i = +kay.value; ciz(); } });
      var dug = el('div', { class: 'secmeli', role: 'group', 'aria-label': 'Ece’nin geldiği saat' }, SAAT.map(function (s, n) {
        return el('button', { type: 'button', 'aria-pressed': 'false', onclick: function () { i = n; kay.value = n; ciz(); } }, s);
      }));
      function ciz() {
        var gec = i > 1;
        gorulen[gec] = true;
        [].forEach.call(dug.children, function (d, n) { d.setAttribute('aria-pressed', String(n === i)); });
        kay.setAttribute('aria-valuetext', SAAT[i]);
        durum.textContent = 'Kerem partiden 21.00’de ayrıldı. Ece ' + SAAT[i] + (i % 3 === 0 ? '’de' : '’da') + ' geldi.';
        if (gec) kur(cumle, ['When Ece ', ['arrived', 'p-s'], ', Kerem ', ['had left', 'p-ing'], '.']);
        else kur(cumle, ['When Ece ', ['arrived', 'p-s'], ', Kerem ', ['was', 'p-be'], ' there. He ', ['left', 'p-s'], ' later.']);
        tr.textContent = gec ? 'Ece geldiğinde Kerem çıkmıştı.' : 'Ece geldiğinde Kerem oradaydı. Sonra çıktı.';
        if (gorulen.true && gorulen.false) sonuc.hidden = false;
      }
      ciz();
      return el('div', { class: 'kesif ikili' }, el('div', { class: 'kesif-alan' }, durum, kay, dug), el('div', null, cumle, tr, sonuc));
    },

    /* Şu anki belirtiye bak, birazdan olacağı seç */
    tahmin: function (v) {
      var kalan = v.belirtiler.length, sonuc = sonucKutusu(v.sonuc);
      return el('div', { class: 'kesif' }, el('div', { class: 'mercek' }, v.belirtiler.map(function (b) {
        var not = el('p', { class: 'mercek-not', 'aria-live': 'polite' }), bilindi = false;
        return el('div', { class: 'mercek-kisi' }, el('p', { class: 'durum' }, b.tr), el('div', { class: 'secenekler', role: 'group', 'aria-label': 'Birazdan ne olacak?' }, T.rastgele.karistir([0, 1]).map(function (n) {
          var d = el('button', { type: 'button', class: 'secenek', onclick: function () {
            if (bilindi) return;
            if (n) { not.textContent = b.ipucu; return; }
            bilindi = true;
            d.classList.add('dogru');
            not.textContent = b.not;
            if (--kalan === 0) sonuc.hidden = false;
          } }, T.en(b.secenek[n]));
          return d;
        })), not);
      })), sonuc);
    }
  };

  T.kesif = function (v) {
    return turler[v.tur] ? el('div', null, el('p', { class: 'giris' }, T.zengin(v.giris)), turler[v.tur](v)) : onceki(v);
  };
})();
