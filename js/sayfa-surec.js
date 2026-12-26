/* Sürecim: tek puan yerine temas haritası, öz değerlendirme, tahmin karşılaştırması ve defter. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el;

  T.sayfa('surec', {
    ciz: function () {
      var s = T.iz.surec(), d = T.iz.defter(), oz = {};
      T.OZ.forEach(function (o) { oz[o[0]] = o[1]; });
      return el('div', { class: 'surec' }, el('h1', null, 'Sürecim'),
        el('div', { class: 'surec-ust' }, T.kule(),
          el('div', null,
            el('ul', { class: 'izler' },
              el('li', null, el('b', null, Object.keys(s.kelime).length), ' kelimeyi dört zamanda çalıştın'),
              el('li', null, el('b', null, d.length), ' kendi metnin defterinde'),
              el('li', null, el('b', null, s.yerlesen || 0), ' kart kutudan çıkıp yerleşti')),
            el('h2', null, 'Yapılar sana nasıl geliyor?'),
            el('ul', { class: 'dokum' }, T.uniteHazir().map(function (no) {
              return el('li', null, el('span', null, no + '. ' + T.uniteBilgi(no).ad), oz[s.oz[no]] ? el('b', null, oz[s.oz[no]]) : null, el('a', { href: '#/unite/' + no + '/dene' }, oz[s.oz[no]] ? 'Güncelle' : 'Değerlendir'));
            })))),
        s.karisik.length ? [el('h2', null, 'Tahminin ve sonucun'), el('ul', { class: 'dokum' }, s.karisik.slice(0, 6).map(function (k) {
          return el('li', null, el('span', null, T.tarih.kisa(k.t) + ', ' + k.n + ' soru'), el('b', null, 'tahmin ' + k.tahmin + ', ilk denemede ' + k.ilk));
        }))] : null,
        el('h2', null, 'Defterim'),
        d.length ? el('ul', { class: 'defter' }, d.map(function (y, i) {
          return el('li', null, el('p', { class: 'soluk' }, T.tarih.kisa(y.t)), el('p', { class: 'soluk' }, T.zengin(y.g)), el('p', { lang: 'en', class: 'yazi' }, y.m),
            el('div', { class: 'dugmeler' }, T.ses.dugme(y.m, 'Dinle'), el('button', { type: 'button', class: 'sade', onclick: function () { T.iz.defterdenSil(i); T.yenile(); } }, 'Sil')));
        })) : el('p', null, 'Zor seviyede ve günlük temasta yazdıkların burada birikir. Bir ay sonra dönüp ilk cümlelerini oku; değişimi orada görürsün.'));
    }
  });
})();
