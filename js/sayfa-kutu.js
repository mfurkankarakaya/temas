/* Tekrar Kutusu sayfası ve tekrar turu. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el;

  function metin(x) {
    if (x.id.indexOf('k:') === 0) return T.en(x.id.slice(2));
    var q = T.tekrar.coz(x), t = q && T.soru.tamCumle(q);
    return t ? T.en(t) : el('span', null, T.zengin(q.tur === 'uret' ? q[T.ayar.oku('baglam')] || q.durum : q.tr));
  }
  function neZaman(x) { var f = T.tarih.fark(x.s); return f <= 0 ? 'Bugün' : f === 1 ? 'Yarın' : f + ' gün sonra'; }

  T.sayfa('kutu', {
    ciz: function () {
      var hepsi = T.tekrar.hepsi().filter(function (x) { return T.tekrar.coz(x); }).sort(function (a, b) { return a.s < b.s ? -1 : a.s > b.s ? 1 : 0; }), n = T.tekrar.bekleyen().length;
      return el('div', { class: 'okuma' }, el('h1', null, 'Tekrar Kutusu'),
        el('p', { class: 'giris' }, hepsi.length ? (n ? 'Bugün ' + n + ' kart seni bekliyor.' : 'Bugünlük kart yok. Sıradaki: ' + neZaman(hepsi[0]).toLocaleLowerCase('tr') + '.') : 'Kutun boş. Çalışırken onardığın veya “Kutuya at” dediğin her şey burada birikir.'),
        n ? el('a', { class: 'birincil', href: '#/kututur' }, 'Tekrara başla') : hepsi.length ? null : el('a', { class: 'birincil', href: '#/karisik' }, 'Karışık alıştırma yap'),
        el('p', null, 'Her doğru cevap kartı daha uzun bir araya taşır: 1, 3, 7, 16 gün. Son aradan da dönersen kart yerleşmiş sayılır ve kutudan çıkar. Takılırsan ertesi gün yeniden gelir.'),
        hepsi.length ? el('ul', { class: 'kartlar' }, hepsi.map(function (x) {
          return el('li', null, el('p', null, metin(x), el('small', null, neZaman(x) + (x.n === 'isaret' ? ', sen işaretledin' : ', onarıldı'))),
            el('span', { class: 'basamak', role: 'img', 'aria-label': (x.a || 0) + ' / 4 basamak' }, [1, 2, 3, 4].map(function (b) { return el('i', { class: x.a >= b ? 'dolu' : null }); })),
            el('button', { type: 'button', class: 'sade', 'aria-label': 'Kutudan çıkar', onclick: function () { T.tekrar.cikar(x.id); T.yenile(); } }, T.simge('kapat')));
        })) : null);
    }
  });

  T.sayfa('kututur', {
    odak: true,
    ciz: function () {
      var l = T.rastgele.karistir(T.tekrar.bekleyen()).slice(0, 20).map(T.tekrar.coz), once = T.iz.surec().yerlesen || 0;
      if (!l.length) return el('div', { class: 'okuma' }, el('h1', null, 'Bugünlük kart yok'), el('a', { class: 'birincil', href: '#/kutu' }, 'Kutuya dön'));
      return T.turKur({
        baslik: 'Tekrar', sorular: l, mod: 'kutu', cikis: 'kutu',
        bitince: function (s) {
          s.forEach(function (r) { if (r.uretim) T.tekrar.sonuc(r.q.id, true); });
          var y = (T.iz.surec().yerlesen || 0) - once, kalan = T.tekrar.bekleyen().length;
          return el('div', { class: 'okuma' }, el('h1', null, 'Tekrar tamam'), T.turOzeti(s), y ? el('p', null, y + ' kart yerleşti ve kutudan çıktı.') : null,
            el('div', { class: 'dugmeler' }, kalan ? el('button', { type: 'button', class: 'birincil', onclick: T.yenile }, 'Kalan ' + kalan + ' karta geç') : null, el('a', { class: kalan ? 'ikincil' : 'birincil', href: '#/kutu' }, 'Kutuya dön')));
        }
      });
    }
  });
})();
