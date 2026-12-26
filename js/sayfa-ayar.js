/* Ayarlar */
(function () {
  'use strict';
  var T = window.Temas, el = T.el;

  T.sayfa('ayarlar', {
    ciz: function () {
      function satir(baslik, ad, secenekler, ac) {
        return el('section', { class: 'ayar' }, el('div', null, el('h2', null, baslik), ac ? el('p', null, ac) : null), T.secmeli(baslik, secenekler, T.ayar.oku(ad), function (d) { T.ayar.yaz(ad, d); }));
      }
      var sil = el('button', { type: 'button', class: 'ikincil', onclick: function () {
        if (sil.getAttribute('data-onay')) { T.depo.hepsiniSil(); T.ayar.uygula(); T.git('bugun'); return; }
        sil.setAttribute('data-onay', '1');
        sil.textContent = 'Evet, bütün kayıtlarımı sil';
      } }, 'Kayıtlarımı sil');
      return el('div', { class: 'okuma' }, el('h1', null, 'Ayarlar'),
        satir('Örneklerin bağlamı', 'baglam', [['gunluk', 'Günlük hayat'], ['kariyer', 'İş ve kariyer']], 'Dil hedefi aynı kalır; örnekler, üretilen sorular ve görevler değişir.'),
        satir('Görünüm', 'tema', [['cihaz', 'Cihaza uy'], ['acik', 'Açık'], ['koyu', 'Koyu']]),
        satir('Yazı boyutu', 'yazi', [['normal', 'Normal'], ['buyuk', 'Büyük'], ['enbuyuk', 'En büyük']]),
        T.ses.var() ? satir('Ses hızı', 'hiz', [['yavas', 'Yavaş'], ['normal', 'Normal']]) : null,
        el('section', { class: 'ayar' }, el('div', null, el('h2', null, 'Kayıtlar'), el('p', null, 'Kutun, defterin ve süreç kayıtların yalnızca bu tarayıcıda durur. Silersen geri gelmez.')), sil));
    }
  });
})();
