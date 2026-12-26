/* Temas: çekirdek. Ad alanı, depolama, rastgele modülü, DOM yardımcıları, yönlendirme ve kabuk. */
(function () {
  'use strict';

  var T = window.Temas = {
    IMZA: 'Mahmut Furkan KARAKAYA tarafından eğitim amaçlı oluşturulmuştur',
    veri: { harita: [], uniteler: {}, kelimeler: [], gorevler: [], ortak: {} }
  };

  /* ---------- Depolama ---------- */
  var ON_EK = 'temas:', bellek = {};
  T.depo = {
    oku: function (ad, varsayilan) {
      var ham = null;
      try { ham = window.localStorage.getItem(ON_EK + ad); } catch (e) { ham = null; }
      if (ham === null || ham === undefined) ham = bellek[ad];
      if (ham === null || ham === undefined) return varsayilan;
      try {
        var v = JSON.parse(ham);
        return v === null ? varsayilan : v;
      } catch (e) { return varsayilan; }
    },
    yaz: function (ad, deger) {
      var ham = JSON.stringify(deger);
      bellek[ad] = ham;
      try { window.localStorage.setItem(ON_EK + ad, ham); } catch (e) { /* depolama kapalı: bellekte sürer */ }
    },
    hepsiniSil: function () {
      bellek = {};
      try {
        Object.keys(window.localStorage).forEach(function (k) {
          if (k.indexOf(ON_EK) === 0) window.localStorage.removeItem(k);
        });
      } catch (e) { /* depolama kapalı */ }
    }
  };

  /* ---------- Ayarlar ---------- */
  var AYAR = { tema: 'koyu', yazi: 'normal', baglam: 'gunluk', hiz: 'normal' };
  T.ayar = {
    oku: function (ad) {
      var a = T.depo.oku('ayar', {});
      return a[ad] === undefined ? AYAR[ad] : a[ad];
    },
    yaz: function (ad, deger) {
      var a = T.depo.oku('ayar', {});
      a[ad] = deger;
      T.depo.yaz('ayar', a);
      T.ayar.uygula();
    },
    uygula: function () {
      var k = document.documentElement, tema = T.ayar.oku('tema'), koyu = tema === 'koyu';
      if (tema === 'cihaz') {
        try { koyu = window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { koyu = false; }
      }
      k.setAttribute('data-tema', koyu ? 'koyu' : 'acik');
      k.setAttribute('data-yazi', T.ayar.oku('yazi'));
    }
  };

  /* ---------- Rastgele modülü ---------- */
  T.rastgele = {
    tam: function (n) { return Math.floor(Math.random() * n); },
    sec: function (dizi) { return dizi[T.rastgele.tam(dizi.length)]; },
    karistir: function (dizi) {
      var d = dizi.slice(), i, j, g;
      for (i = d.length - 1; i > 0; i--) { j = T.rastgele.tam(i + 1); g = d[i]; d[i] = d[j]; d[j] = g; }
      return d;
    }
  };

  /* ---------- Tarih ---------- */
  function iki(n) { return (n < 10 ? '0' : '') + n; }
  T.tarih = {
    anahtar: function (d) { d = d || new Date(); return d.getFullYear() + '-' + iki(d.getMonth() + 1) + '-' + iki(d.getDate()); },
    ekle: function (gun, d) { d = d ? new Date(d.getTime()) : new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + gun); return d; },
    coz: function (a) { var p = a.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); },
    fark: function (a) { return Math.round((T.tarih.coz(a) - T.tarih.coz(T.tarih.anahtar())) / 864e5); },
    AYLAR: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
    kisa: function (a) { var d = T.tarih.coz(a); return d.getDate() + ' ' + T.tarih.AYLAR[d.getMonth()]; }
  };

  /* ---------- DOM yardımcıları ---------- */
  function ekle(ust, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { ekle(ust, x); }); return; }
    ust.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  var el = T.el = function (ad, oz) {
    var d = document.createElement(ad), k;
    for (k in (oz || {})) {
      if (oz[k] === null || oz[k] === undefined || oz[k] === false) continue;
      if (k.indexOf('on') === 0) d.addEventListener(k.slice(2), oz[k]);
      else if (k === 'class') d.className = oz[k];
      else d.setAttribute(k, oz[k] === true ? '' : oz[k]);
    }
    for (var i = 2; i < arguments.length; i++) ekle(d, arguments[i]);
    return d;
  };
  T.bosalt = function (d) { while (d.firstChild) d.removeChild(d.firstChild); return d; };
  T.en = function (metin, sinif) { return el('span', { lang: 'en', class: sinif }, metin); };

  /* Konu adı İngilizceyse İngilizce, Türkçeyse Türkçe dizilir. */
  T.konu = function (ad) { return /[ıİşŞğçÇöÖüÜ]| m[iu]\b|^(Soru|Rica|Sayılan|Fiil|Edat|Sıfat|for ve|have ve)| ve /.test(ad) ? ad : T.en(ad); };

  /* {İngilizce parça} ve **vurgu** işaretlerini düğümlere çevirir. */
  T.zengin = function (metin) {
    return String(metin).split(/(\{[^}]+\}|\*\*[^*]+\*\*)/).filter(Boolean).map(function (p) {
      if (p.charAt(0) === '{') return T.en(p.slice(1, -1), p.charAt(1) === '-' ? 'bolunmez' : null);
      if (p.indexOf('**') === 0) return el('strong', null, p.slice(2, -2));
      return p;
    });
  };

  var SIMGE = {
    bugun: 'M4 20V9l8-5 8 5v11M9 20v-6h6v6',
    gramer: 'M5 4h11l3 3v13H5zM8 10h8M8 14h8',
    kelime: 'M4 18 9 6l5 12M6 14h6M17 10v8M14.5 14h5',
    karisik: 'M4 7h4l8 10h4M4 17h4l2.5-3M13.500 10 16 7h4M18 4l3 3-3 3M18 14l3 3-3 3',
    kutu: 'M4 8h16v12H4zM4 8l3-4h10l3 4M9 12h6',
    surec: 'M4 20V4M4 20h16M8 16v-3M12 16V9M16 16v-6',
    ayar: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5',
    ses: 'M4 10v4h4l5 4V6L8 10zM16 9.500a4 4 0 0 1 0 5M18.500 7a8 8 0 0 1 0 10',
    dogru: 'M5 13l4 4L19 7',
    onar: 'M14 6a4 4 0 0 1 5-1l-3 3 1 2 3-1a4 4 0 0 1-6 4l-6 6-3-3 6-6a4 4 0 0 1 1-4',
    isaret: 'M7 4h10v16l-5-4-5 4z',
    geri: 'M15 5l-7 7 7 7',
    kapat: 'M6 6l12 12M18 6 6 18'
  };
  T.simge = function (ad) {
    var NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', 'simge');
    s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', SIMGE[ad]);
    s.appendChild(p);
    return s;
  };

  /* Tek seçimli düğme satırı. secenekler: [[değer, etiket], ...] */
  T.secmeli = function (etiket, secenekler, secili, degisti) {
    var kap = el('div', { class: 'secmeli', role: 'group', 'aria-label': etiket });
    secenekler.forEach(function (s) {
      kap.appendChild(el('button', {
        type: 'button', 'aria-pressed': String(s[0] === secili), onclick: function (o) {
          [].forEach.call(kap.children, function (c) { c.setAttribute('aria-pressed', String(c === o.currentTarget)); });
          degisti(s[0]);
        }
      }, s[1]));
    });
    return kap;
  };

  /* ---------- Veri kaydı ---------- */
  T.unite = function (u) {
    var on = 'u' + ('00' + u.no).slice(-3) + ':';
    ['normal', 'orta', 'zor', 'havuz'].forEach(function (s) {
      (u[s] || []).forEach(function (q) { q.id = on + q.id; q.unite = u.no; });
    });
    T.veri.uniteler[u.no] = u;
  };
  T.uniteHazir = function () {
    return Object.keys(T.veri.uniteler).map(Number).sort(function (a, b) { return a - b; });
  };
  T.uniteBilgi = function (no) {
    var bulunan = null;
    T.veri.harita.forEach(function (b) { b.uniteler.forEach(function (u) { if (u[0] === no) bulunan = { no: no, ad: u[1], tr: u[2], bolum: b.ad }; }); });
    return bulunan;
  };
  T.kelimeler = function (liste) { T.veri.kelimeler = T.veri.kelimeler.concat(liste); };

  /* ---------- Yönlendirme ve kabuk ---------- */
  var sayfalar = {}, MENU = [
    ['bugun', 'Bugün', 'bugun'], ['gramer', 'Gramer', 'gramer'], ['kelimeler', 'Kelimeler', 'kelime'],
    ['karisik', 'Karışık', 'karisik'], ['kutu', 'Kutu', 'kutu'], ['surec', 'Sürecim', 'surec']
  ];
  var UST = { unite: 'gramer', kelime: 'kelimeler' };
  /* ayar: { ciz(parametreler) -> düğüm, odak: true ise menü gizlenir } */
  T.sayfa = function (ad, tanim) { sayfalar[ad] = tanim; };
  T.git = function (yol) {
    if (location.hash === '#/' + yol) ciz(); else location.hash = '#/' + yol;
  };

  var icerik, menu;
  function kur() {
    var kok = document.getElementById('uygulama');
    menu = el('nav', { class: 'menu', 'aria-label': 'Ana menü' }, MENU.map(function (m) {
      return el('a', { href: '#/' + m[0], 'data-ad': m[0] }, T.simge(m[2]), el('span', null, m[1]));
    }));
    kok.appendChild(el('a', { class: 'atla', href: '#icerik', onclick: function (o) { o.preventDefault(); icerik.focus({ preventScroll: true }); } }, 'İçeriğe geç'));
    kok.appendChild(el('header', { class: 'ust' },
      el('a', { class: 'marka', href: '#/bugun' }, 'Temas'), menu,
      el('a', { class: 'ayar-bag', href: '#/ayarlar', 'data-ad': 'ayarlar' }, T.simge('ayar'), el('span', null, 'Ayarlar'))));
    icerik = el('main', { id: 'icerik', tabindex: '-1' });
    kok.appendChild(el('div', { class: 'govde' }, icerik, el('footer', { class: 'alt' }, T.IMZA)));
  }

  T.menuyuTazele = function () {
    var a = menu && menu.querySelector('[data-ad="kutu"]');
    if (!a) return;
    var n = T.tekrar.bekleyen().length, eski = a.querySelector('.sayi');
    if (eski) a.removeChild(eski);
    if (n) a.appendChild(el('b', { class: 'sayi', 'aria-label': n + ' kart bekliyor' }, n));
  };

  function ciz() {
    var p = location.hash.replace(/^#\/?/, '').split('/').map(function (x) {
      try { return decodeURIComponent(x); } catch (e) { return x; }
    });
    var ad = sayfalar[p[0]] ? p[0] : 'bugun', s = sayfalar[ad], etkin = UST[ad] || ad;
    T.ses.durdur();
    document.body.classList.toggle('odak', !!s.odak);
    [].forEach.call(document.querySelectorAll('[data-ad]'), function (a) {
      if (a.getAttribute('data-ad') === etkin) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    T.bosalt(icerik).appendChild(s.ciz(p.slice(1)));
    T.menuyuTazele();
    var h = icerik.querySelector('h1');
    document.title = (h ? h.textContent + ' · ' : '') + 'Temas';
    window.scrollTo(0, 0);
    icerik.focus({ preventScroll: true });
  }
  T.yenile = ciz;

  document.addEventListener('DOMContentLoaded', function () {
    kur();
    ciz();
    window.addEventListener('hashchange', ciz);
    document.addEventListener('keydown', function (o) { if (o.key === 'Escape') T.ses.durdur(); });
  });
})();
