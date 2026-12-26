/* Gramer: 145 ünitelik harita, ünite sayfası (keşfet, öğren, uygula, kendini dene) ve seviye turları. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el;
  var ASAMA = [['kesfet', 'Keşfet'], ['ogren', 'Öğren'], ['uygula', 'Uygula'], ['dene', 'Kendini dene']];
  var SEVIYE = {
    normal: { ad: 'Normal', mod: 'rehber', ac: 'Rehber yanında. Adım adım ipucu alırsın, takıldığın cümleyi ikinci kez denersin.' },
    orta: { ad: 'Orta', mod: 'birlikte', ac: 'Birlikte kurarsınız. Yarım diyalogları tamamlar, bir fikri genişletir, iki görüşü tartarsın.' },
    zor: { ad: 'Zor', mod: 'ozerk', ac: 'Tek başına. Hazır seçenek yok; kendi hayatından ve çevrendeki gerçek İngilizceden üretirsin.' }
  };
  var OZ = [['rehber', 'Rehberle yapabiliyorum'], ['destek', 'Biraz destekle kuruyorum'], ['tek', 'Tek başıma kuruyorum']];
  T.OZ = OZ;

  T.sayfa('gramer', {
    ciz: function () {
      var hazir = T.uniteHazir(), toplam = 0;
      T.veri.harita.forEach(function (b) { toplam += b.uniteler.length; });
      return el('div', null, el('h1', null, 'Gramer haritası'),
        el('p', { class: 'giris' }, toplam + ' ünitenin ' + hazir.length + ' tanesi açık. Sıra bir zorluk sırası değil; ihtiyacın olan konudan da başlayabilirsin.'),
        T.veri.harita.map(function (b) {
          var acik = b.uniteler.filter(function (u) { return hazir.indexOf(u[0]) > -1; }).length;
          return el('details', { class: 'bolum', open: acik > 0 },
            el('summary', null, el('h2', null, b.ad), el('span', null, b.uniteler[0][0] + '–' + b.uniteler[b.uniteler.length - 1][0] + (acik ? ', ' + acik + ' açık' : ''))),
            el('ol', { class: 'uniteler' }, b.uniteler.map(function (u) {
              var ic = [el('b', null, u[0]), el('span', null, el('strong', null, T.konu(u[1])), el('small', null, u[2]))];
              return el('li', null, hazir.indexOf(u[0]) > -1 ? el('a', { href: '#/unite/' + u[0] + '/kesfet' }, ic) : el('div', { class: 'kapali' }, ic));
            })));
        }));
    }
  });

  function ozSor(no) {
    return el('div', { class: 'oz' }, el('p', null, 'Bu yapı sana şu an nasıl geliyor?'),
      T.secmeli('Öz değerlendirme', OZ, T.iz.surec().oz[no], function (d) { T.iz.surecYaz(function (s) { s.oz[no] = d; }); }));
  }

  var bolum = {
    kesfet: function (u) {
      return el('div', { class: 'kesfet' }, T.kesif(u.kesif), el('a', { class: 'birincil', href: '#/unite/' + u.no + '/ogren' }, 'Mantığını öğren'));
    },
    ogren: function (u) {
      var o = u.ogren, kul = el('div');
      function kullanim() {
        var b = T.ayar.oku('baglam');
        T.bosalt(kul);
        o.kullanim.forEach(function (k) {
          kul.appendChild(el('section', { class: 'kullanim' }, el('div', null, el('h3', null, k.ad), el('p', null, T.zengin(k.ac))),
            el('ul', { class: 'ornekler' }, k[b].map(function (c) { return el('li', null, el('p', null, T.en(c[0]), el('small', null, c[1])), T.ses.dugme(c[0])); }))));
        });
      }
      kullanim();
      return el('div', { class: 'okuma' },
        el('p', { class: 'giris' }, T.zengin(o.sezdir)),
        o.mantik.map(function (m) { return el('p', null, T.zengin(m)); }),
        el('div', { class: 'tablo-kap' }, el('table', null, el('tbody', null, o.kurulum.map(function (k) {
          return el('tr', null, el('th', { scope: 'row' }, k[0]), el('td', { lang: 'en' }, k[1]), el('td', { class: 'soluk' }, k[2]));
        })))),
        el('div', { class: 'baslik-satir' }, el('h2', null, 'Nerede kullanılır'),
          T.secmeli('Örneklerin bağlamı', [['gunluk', 'Günlük hayat'], ['kariyer', 'İş ve kariyer']], T.ayar.oku('baglam'), function (b) { T.ayar.yaz('baglam', b); kullanim(); })),
        kul,
        o.yazim.length ? [el('h2', null, 'Yazımda değişenler'), el('dl', { class: 'yazim' }, o.yazim.map(function (y) { return [el('dt', { lang: 'en' }, y[0]), el('dd', null, T.zengin(y[1]))]; }))] : null,
        el('h2', null, 'Türkçe düşününce'),
        el('p', null, 'Bu cümleler Türkçenin mantığıyla kurulmuş. Önce sen onar, sonra dokun.'),
        el('ul', { class: 'tuzaklar' }, o.tuzaklar.map(function (t) {
          var ic = el('div', { hidden: true }, el('p', { class: 'tam' }, T.en(t.dogru), T.ses.dugme(t.dogru)), el('p', null, T.zengin(t.neden)));
          var d = el('button', { type: 'button', class: 'ikincil', 'aria-expanded': 'false', onclick: function () { ic.hidden = !ic.hidden; d.setAttribute('aria-expanded', String(!ic.hidden)); d.textContent = ic.hidden ? 'Onarımı gör' : 'Gizle'; } }, 'Onarımı gör');
          return el('li', null, el('div', { class: 'tuzak-ust' }, el('p', { class: 'yanlis' }, T.en(t.yanlis)), d), ic);
        })),
        el('a', { class: 'birincil', href: '#/unite/' + u.no + '/uygula' }, 'Uygulamaya geç'));
    },
    uygula: function (u) {
      var s = T.iz.surec().seviye;
      return el('ul', { class: 'seviyeler' }, Object.keys(SEVIYE).map(function (k) {
        var son = s[u.no + ':' + k];
        return el('li', null, el('h2', null, SEVIYE[k].ad), el('p', null, SEVIYE[k].ac),
          el('p', { class: 'soluk' }, son ? 'Son çalışma: ' + T.tarih.kisa(son.t) + (son.n ? ', ' + son.n + ' cümlenin ' + son.ilk + ' tanesi ilk denemede.' : '.') : u[k].length + ' görev'),
          el('a', { class: k === 'normal' ? 'birincil' : 'ikincil', href: '#/calis/' + u.no + '/' + k }, SEVIYE[k].ad + ' ile çalış'));
      }));
    },
    dene: function (u) {
      return el('div', null, el('p', { class: 'giris' }, 'Bu üniteden rastgele 8 soru. Çoğu o anda üretilir, her seferinde farklı gelir. İpucu yok, süre de yok.'),
        el('a', { class: 'birincil', href: '#/calis/' + u.no + '/dene' }, 'Kendini dene'), ozSor(u.no));
    }
  };

  T.sayfa('unite', {
    ciz: function (p) {
      var no = +p[0], u = T.veri.uniteler[no], b = T.uniteBilgi(no), h = T.uniteHazir(), i = h.indexOf(no), a = bolum[p[1]] ? p[1] : 'kesfet';
      if (!u) return el('div', null, el('h1', null, 'Bu ünite henüz açık değil'), el('a', { class: 'birincil', href: '#/gramer' }, 'Haritaya dön'));
      T.iz.surecYaz(function (s) { s.son = no; });
      return el('article', { class: 'unite' },
        el('header', null, el('p', { class: 'soluk' }, 'Ünite ' + no + ', ' + b.bolum), el('h1', null, T.konu(b.ad)), el('p', { class: 'slogan' }, u.slogan)),
        el('nav', { class: 'asamalar', 'aria-label': 'Ünite aşamaları' }, ASAMA.map(function (s) {
          return el('a', { href: '#/unite/' + no + '/' + s[0], 'aria-current': s[0] === a ? 'step' : null }, s[1]);
        })),
        bolum[a](u),
        el('nav', { class: 'komsu', 'aria-label': 'Üniteler arası' },
          i > 0 ? el('a', { href: '#/unite/' + h[i - 1] + '/kesfet' }, 'Önceki: ', T.uniteBilgi(h[i - 1]).ad) : el('span'),
          i < h.length - 1 ? el('a', { href: '#/unite/' + h[i + 1] + '/kesfet' }, 'Sonraki: ', T.uniteBilgi(h[i + 1]).ad) : el('span')));
    }
  });

  T.sayfa('calis', {
    odak: true,
    ciz: function (p) {
      var no = +p[0], u = T.veri.uniteler[no], k = p[1], v = SEVIYE[k], b = T.uniteBilgi(no);
      if (!u || (!v && k !== 'dene')) return el('div', null, el('h1', null, 'Bu çalışma bulunamadı'), el('a', { class: 'birincil', href: '#/gramer' }, 'Haritaya dön'));
      var SIRA = { normal: 'orta', orta: 'zor' };
      return T.turKur({
        baslik: b.ad + (v ? ', ' + v.ad : ''), sorular: v ? u[k] : T.karisim.kur({ uniteler: [no], n: 8 }).map(function (q) { var c = Object.assign({}, q); delete c.ipucu; return c; }),
        mod: v ? v.mod : 'karisik', cikis: 'unite/' + no + '/' + (v ? 'uygula' : 'dene'),
        bitince: function (s) {
          var soru = s.filter(function (r) { return !r.uretim; });
          if (v) T.iz.surecYaz(function (d) { d.seviye[no + ':' + k] = { n: soru.length, ilk: soru.filter(function (r) { return r.ilk; }).length, t: T.tarih.anahtar() }; });
          return el('div', { class: 'okuma' }, el('h1', null, k === 'zor' ? 'Kendi cümlelerini kurdun' : 'Tur tamam'), T.turOzeti(s), ozSor(no),
            el('div', { class: 'dugmeler' }, SIRA[k] ? el('a', { class: 'birincil', href: '#/calis/' + no + '/' + SIRA[k] }, SEVIYE[SIRA[k]].ad + ' seviyeye geç') : k === 'zor' ? el('a', { class: 'birincil', href: '#/unite/' + no + '/dene' }, 'Kendini dene') : el('button', { type: 'button', class: 'birincil', onclick: T.yenile }, 'Yeni 8 soru'),
              el('a', { class: 'ikincil', href: '#/unite/' + no + '/uygula' }, 'Üniteye dön')));
        }
      });
    }
  });
})();
