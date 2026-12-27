/* Kelime bankası: liste, dört zamanlı kelime kartı ve kelime turu. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el, GRUP = 10;
  var AC = { genis: 'Genelde', simdi: 'Şu sıralar', gecmis: 'Olup bitti', gelecek: 'Henüz olmadı' };

  /* Dört zaman satırı. Fiilin yeri boş gelir; dokununca açılır. */
  T.kelimeKarti = function (w, basli) {
    var acan = [];
    var satirlar = T.karisim.ZAMANLAR.map(function (z) {
      var c = T.karisim.cumleCoz(w.cumle[z][0]);
      var d = el('button', { type: 'button', class: 'ac', lang: 'en', 'aria-label': c.yalin + ' fiilini bu zamanda göster', onclick: ac }, c.yalin + ' ?');
      function ac() { d.parentNode.replaceChild(el('b', { class: 'acik' }, c.bicim), d); if (d === document.activeElement) d.blur(); acan.splice(acan.indexOf(ac), 1); if (!acan.length) hepsi.hidden = true; }
      acan.push(ac);
      return el('li', { class: 'z-' + z }, el('p', { class: 'z-ad' }, el('span', { lang: 'en' }, T.soru.ZAMAN[z]), el('small', null, AC[z])),
        el('p', { class: 'z-cumle' }, T.soru.cumleCiz(c.bosluklu, d), el('small', null, w.cumle[z][1])), T.ses.dugme(c.duz.replace(/\*/g, '')));
    });
    var hepsi = el('button', { type: 'button', class: 'ikincil', onclick: function () { acan.slice().forEach(function (f) { f(); }); } }, 'Hepsini aç');
    return el('div', { class: 'kelime-kart' },
      el('div', { class: 'kelime-bas' }, el(basli ? 'h2' : 'h1', { lang: 'en' }, w.en), T.ses.dugme(w.en), el('p', { class: 'anlam' }, w.tr), el('p', { class: 'soluk' }, w.tur + ', ', T.en(w.bicim))),
      el('p', null, 'Fiil dört zamanda nasıl değişir? Önce içinden söyle, sonra dokun.'),
      el('ul', { class: 'zamanlar' }, satirlar), hepsi,
      w.not ? el('p', { class: 'not' }, T.zengin(w.not)) : null);
  };

  T.sayfa('kelimeler', {
    ciz: function () {
      var s = T.iz.surec(), liste = el('div'), hepsi = T.veri.kelimeler;
      function duz(m) { return m.toLocaleLowerCase('tr').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u'); }
      function ciz(ara) {
        T.bosalt(liste);
        var bul = ara && hepsi.filter(function (w) { return w.en.indexOf(ara.toLowerCase().replace(/ı/g, 'i')) > -1 || duz(w.tr).indexOf(duz(ara)) > -1; });
        if (bul) { liste.appendChild(bul.length ? izgara(bul) : el('p', null, 'Bu kelime henüz bankada yok. Yeni gruplar eklendikçe burada görünecek.')); return; }
        for (var i = 0; i < hepsi.length; i += GRUP) {
          liste.appendChild(el('section', { class: 'kelime-grup' }, el('div', { class: 'baslik-satir' }, el('h2', null, (i + 1) + '–' + Math.min(i + GRUP, hepsi.length)),
            el('a', { class: 'ikincil', href: '#/kelimetur/' + i / GRUP }, 'Bu grubu çalış')), izgara(hepsi.slice(i, i + GRUP))));
        }
      }
      function izgara(l) {
        return el('ul', { class: 'kelimeler' }, l.map(function (w) {
          return el('li', null, el('a', { href: '#/kelime/' + w.id }, el('b', { lang: 'en' }, w.en), el('span', null, w.tr), s.kelime[w.id] ? el('em', { 'aria-label': 'çalışıldı' }, '✓') : null));
        }));
      }
      ciz('');
      return el('div', null, el('h1', null, 'Kelime bankası'),
        el('p', { class: 'giris' }, 'Günlük İngilizcede en sık geçen kelimelerden başlıyoruz. Her kelimeyi dört zamanda göreceksin: ', el('span', { class: 'zaman-dizi' }, T.karisim.ZAMANLAR.map(function (z) { return el('span', { class: 'zaman z-' + z, lang: 'en' }, T.soru.ZAMAN[z]); }))),
        el('input', { type: 'search', class: 'ara', placeholder: 'İngilizce veya Türkçe ara', 'aria-label': 'Kelime ara', oninput: function (o) { ciz(o.target.value.trim()); } }), liste);
    }
  });

  T.sayfa('kelime', {
    ciz: function (p) {
      var l = T.veri.kelimeler, w = l.filter(function (x) { return x.id === p[0]; })[0], i = l.indexOf(w), kutu;
      if (!w) return el('div', null, el('h1', null, 'Bu kelime bankada yok'), el('a', { class: 'birincil', href: '#/kelimeler' }, 'Kelimelere dön'));
      T.iz.dokun();
      function kutuYaz() { kutu.textContent = T.tekrar.varMi('k:' + w.id) ? 'Kutudan çıkar' : 'Kutuya at'; }
      kutu = el('button', { type: 'button', class: 'ikincil', onclick: function () { if (T.tekrar.varMi('k:' + w.id)) T.tekrar.cikar('k:' + w.id); else T.tekrar.ekle({ id: 'k:' + w.id }, 'isaret'); kutuYaz(); } });
      kutuYaz();
      return el('div', null, T.kelimeKarti(w), el('div', { class: 'dugmeler' }, el('a', { class: 'birincil', href: '#/kelimetur/' + w.id }, 'Dört zamanda kur'), kutu),
        el('nav', { class: 'komsu', 'aria-label': 'Kelimeler arası' }, i ? el('a', { href: '#/kelime/' + l[i - 1].id }, 'Önceki: ', T.en(l[i - 1].en)) : el('span'), i < l.length - 1 ? el('a', { href: '#/kelime/' + l[i + 1].id }, 'Sonraki: ', T.en(l[i + 1].en)) : el('span')));
    }
  });

  /* Sayı: 10’luk grup. Kelime kimliği: tek kelime, dört zaman. */
  T.sayfa('kelimetur', {
    odak: true,
    ciz: function (p) {
      var tek = T.veri.kelimeler.filter(function (w) { return w.id === p[0]; })[0], g = +p[0] || 0, l = tek ? [tek] : T.veri.kelimeler.slice(g * GRUP, g * GRUP + GRUP), z = T.rastgele.karistir(T.karisim.ZAMANLAR);
      if (!l.length) l = T.veri.kelimeler.slice(0, GRUP);
      var sorular = tek ? z.map(function (x) { return T.karisim.kelimeSorusu(tek, x, false); })
        : T.rastgele.karistir(l).map(function (w, i) { return T.karisim.kelimeSorusu(w, z[i % 4], i % 3 === 2); });
      return T.turKur({
        baslik: tek ? 'Dört zamanda ' + tek.en : 'Kelime turu', sorular: sorular, mod: 'karisik', cikis: tek ? 'kelime/' + tek.id : 'kelimeler',
        bitince: function (s) {
          T.iz.surecYaz(function (k) { l.forEach(function (w) { k.kelime[w.id] = T.tarih.anahtar(); }); });
          var sonra = tek && T.veri.kelimeler[T.veri.kelimeler.indexOf(tek) + 1];
          return el('div', { class: 'okuma' }, el('h1', null, 'Tur tamam'), T.turOzeti(s), el('p', null, 'Bu kelimelerden biriyle bugün başına gelmiş bir şeyi sesli anlat.'),
            el('div', { class: 'dugmeler' }, sonra ? el('a', { class: 'birincil', href: '#/kelime/' + sonra.id }, 'Sonraki kelime: ' + sonra.en) : el('button', { type: 'button', class: 'birincil', onclick: T.yenile }, 'Başka cümlelerle yeniden'), el('a', { class: 'ikincil', href: '#/kelimeler' }, 'Kelimelere dön')));
        }
      });
    }
  });
})();
