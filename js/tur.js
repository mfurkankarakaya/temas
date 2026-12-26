/* Çalışma turu: soruları tek tek gösterir, ipucu ve açık onarım verir, yanlışları Tekrar Kutusuna atar. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el;
  var TAMAM = ['Oldu.', 'Tam yerinde.', 'Evet, böyle kurulur.', 'Anlam da yapı da oturdu.'];

  /* a: {baslik, sorular, mod: rehber|birlikte|ozerk|karisik|kutu, cikis: yol, bitince(sonuclar) -> düğüm} */
  T.turKur = function (a) {
    var kuyruk = a.sorular.map(function (q) { return { q: q }; }), i = 0, sonuclar = [], ui, x, deneme, ipucu, bitti, incelendi;
    var kap = el('section', { class: 'tur' });
    var cubuk = el('i'), sayac = el('span', { class: 'tur-sayac' });
    var isaret = el('button', { type: 'button', class: 'sade', onclick: isaretle });
    var govde = el('div', { class: 'tur-govde' }), geri = el('div', { class: 'geri', 'aria-live': 'polite' });
    var ipucuD = el('button', { type: 'button', class: 'ikincil', onclick: ipucuVer }), gecD = el('button', { type: 'button', class: 'ikincil', onclick: function () { var c = ui.oku(); if (!incelendi) ilerle(); else if (c) uretimIncele(c); } });
    var ana = el('button', { type: 'button', class: 'birincil', onclick: function () { anaIs(); } });
    kap.appendChild(el('div', { class: 'tur-ust' },
      el('a', { class: 'sade', href: '#/' + a.cikis, 'aria-label': 'Turdan çık' }, T.simge('kapat')),
      el('h1', null, a.baslik), el('div', { class: 'tur-cubuk', 'aria-hidden': 'true' }, cubuk), sayac, isaret));
    kap.appendChild(govde);
    var alt = el('div', { class: 'tur-alt' }, geri, el('div', { class: 'tur-dugme' }, ipucuD, gecD, ana));
    kap.appendChild(alt);
    /* 1-9 seçenek seçer, Enter ilerletir. Tur ekrandan kalkınca dinleyici de kalkar. */
    document.addEventListener('keydown', function tus(o) {
      if (!document.body.contains(kap) || !alt.parentNode) { document.removeEventListener('keydown', tus); return; }
      if (o.ctrlKey || o.altKey || o.metaKey || /^(INPUT|TEXTAREA|SUMMARY)$/.test(o.target.tagName)) return;
      if (o.key === 'Enter' && !/^(BUTTON|A)$/.test(o.target.tagName)) { o.preventDefault(); anaIs(); return; }
      if (/^[1-9]$/.test(o.key) && ui && ui.tus && !bitti) ui.tus(+o.key);
    });

    function yaz(sinif, icerik) {
      geri.className = 'geri ' + (sinif || '');
      T.bosalt(geri);
      [].concat(icerik || []).forEach(function (c) { if (c) geri.appendChild(c); });
      geri.scrollTop = 0;
    }
    function isaretGoster() {
      var v = T.tekrar.varMi(x.q.id);
      isaret.hidden = x.q.tur === 'tanit' || x.q.id === 'gorev';
      isaret.setAttribute('aria-pressed', String(v));
      isaret.setAttribute('aria-label', v ? 'Tekrar Kutusundan çıkar' : 'Tekrar Kutusuna at');
      T.bosalt(isaret).appendChild(T.simge('isaret'));
      isaret.appendChild(el('span', null, v ? 'Kutuda' : 'Kutuya at'));
    }
    function isaretle() {
      if (T.tekrar.varMi(x.q.id)) T.tekrar.cikar(x.q.id); else T.tekrar.ekle(x.q, 'isaret');
      isaretGoster();
    }

    function goster() {
      x = kuyruk[i]; deneme = 0; ipucu = 0; bitti = false; incelendi = false;
      sayac.textContent = (i + 1) + ' / ' + kuyruk.length;
      cubuk.style.transform = 'scaleX(' + (i / kuyruk.length) + ')';
      isaretGoster();
      yaz('', x.tekrar ? el('p', null, 'Az önce onardığımız soru. Şimdi bir de sen kur.') : null);
      T.bosalt(govde);
      gecD.hidden = x.q.tur !== 'uret';
      gecD.textContent = 'Yazmadan geç';
      alt.classList.toggle('kisa', x.q.tur === 'tanit' || x.q.tur === 'uret');
      if (x.q.tur === 'tanit') {
        ui = null; ipucuD.hidden = true; bitti = true;
        govde.className = 'tur-govde tek';
        govde.appendChild(T.kelimeKarti(x.q.w, true));
        ana.textContent = 'Devam';
        ana.focus({ preventScroll: true });
        return;
      }
      ui = T.soru.ciz(x.q, function () { if (!bitti && deneme === 0 && geri.className.indexOf('uyari') > -1) yaz(); }, function () { anaIs(); });
      govde.className = 'tur-govde' + (ui.sag ? '' : ' tek');
      govde.appendChild(ui.sol);
      if (ui.sag) govde.appendChild(ui.sag);
      ipucuD.hidden = !(x.q.ipucu && x.q.ipucu.length);
      ipucuYaz();
      ana.textContent = x.q.tur === 'uret' ? 'Cümlelerimi incele' : 'Kontrol et';
      if (ui.odakla && window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches) ui.odakla.focus({ preventScroll: true });
    }
    function ipucuYaz() {
      var n = (x.q.ipucu || []).length;
      ipucuD.textContent = ipucu && ipucu < n ? 'Bir ipucu daha' : 'İpucu';
      ipucuD.disabled = ipucu >= n;
    }
    function ipucuVer() {
      yaz('ipucu', x.q.ipucu.slice(0, ++ipucu).map(function (m) { return el('p', null, T.zengin(m)); }));
      ipucuYaz();
    }

    function anaIs() {
      if (bitti) { ilerle(); return; }
      var c = ui.oku();
      if (c === null) { yaz('uyari', el('p', null, x.q.tur === 'sec' ? 'Önce bir seçenek seç.' : x.q.tur === 'diz' ? 'Parçalara dokunarak cümleyi kur.' : x.q.tur === 'uret' ? 'Bir cümle yaz, birlikte bakalım. Kısa olması sorun değil.' : 'Boşluğa bir şey yaz. Emin değilsen tahmin et; tahmin de öğretir.')); return; }
      T.iz.dokun();
      if (x.q.tur === 'uret') {
        if (!incelendi) { uretimIncele(c); return; }
        T.iz.deftereYaz(x.q[T.ayar.oku('baglam')] || x.q.durum, c);
        ilerle();
        return;
      }
      kontrol(c);
    }

    function kaydet(dogru) {
      if (deneme || x.tekrar) return;
      sonuclar.push({ q: x.q, ilk: dogru, ipucu: ipucu });
      if (a.mod === 'kutu' || x.q.kutudan) T.tekrar.sonuc(x.q.id, dogru);
      else if (!dogru) T.tekrar.ekle(x.q, 'yanlis');
      isaretGoster();
    }

    function kontrol(c) {
      var d = T.soru.degerlendir(x.q, c), tam = T.soru.tamCumle(x.q);
      kaydet(d.dogru);
      if (d.dogru) {
        ui.kilitle(true);
        yaz('dogru', [
          el('h2', null, T.simge('dogru'), T.rastgele.sec(TAMAM)),
          tam ? el('p', { class: 'tam' }, T.en(tam), T.ses.dugme(tam)) : null,
          !x.q.kelime && x.q.tur !== 'diz' && !x.q.uretilen ? el('p', { class: 'anlam' }, x.q.tr) : null,
          el('p', null, T.zengin(x.q.neden))]);
        bit();
        return;
      }
      if (a.mod === 'rehber' && deneme === 0 && !x.tekrar) {
        deneme = 1;
        ui.yanlisAt();
        yaz('onar', [el('h2', null, T.simge('onar'), 'Bir parçayı değiştirip yeniden dene'),
          el('p', null, 'Burada anlatılan: “' + x.q.tr + '”'),
          el('p', null, T.zengin(d.sorun || (x.q.ipucu ? x.q.ipucu[0] : x.q.neden)))]);
        return;
      }
      ui.kilitle(false);
      yaz('onar', [el('h2', null, T.simge('onar'), 'Bunu birlikte onaralım'),
        el('p', null, 'Burada anlatılan: “' + x.q.tr + '”'),
        d.sorun ? el('p', null, T.zengin(d.sorun)) : null,
        tam ? el('p', { class: 'tam' }, 'Şöyle kurulur: ', T.en(tam), T.ses.dugme(tam)) : null,
        el('p', null, T.zengin(x.q.neden))]);
      if (!x.tekrar) kuyruk.push({ q: x.q, tekrar: true });
      bit();
    }
    function bit() {
      bitti = true;
      ipucuD.hidden = true;
      cubuk.style.transform = 'scaleX(' + ((i + 1) / kuyruk.length) + ')';
      ana.textContent = 'Devam';
      ana.focus({ preventScroll: true });
    }

    /* Serbest üretim: puan yok. Kalıp bulguları, olası sorunlar, öz denetim listesi ve örnek. */
    function uretimIncele(metin) {
      var b = T.dil.incele(metin, x.q.kontrol), eski = ui.sag.querySelector('.inceleme'), satir = [];
      if (eski) ui.sag.removeChild(eski);
      if (b.cumle < (x.q.enAz || 1)) satir.push(el('p', null, 'Şu an ' + b.cumle + ' cümle var, hedef en az ' + x.q.enAz + '. İstersen ekleyip yeniden incele.'));
      if (b.surer.length) satir.push(el('p', null, '“Sürüyor” kalıpları: ', virgul(b.surer)));
      if (b.genel.length) satir.push(el('p', null, 'Genel düzen kalıpları: ', virgul(b.genel)));
      if (x.q.kontrol && !b.surer.length && !b.genel.length) satir.push(el('p', null, 'Hedef yapıyı metninde göremedim. Gözden geçirmek ister misin?'));
      b.uyari.forEach(function (u) { satir.push(el('p', { class: 'bak' }, T.zengin(u))); });
      ui.sag.appendChild(el('div', { class: 'inceleme' },
        el('h2', null, 'Metnine bakış'), satir,
        el('p', { class: 'kucuk' }, 'Bu inceleme yalnızca kalıplara bakar; anlamı sen değerlendirirsin.'),
        el('h2', null, 'Kendin denetle'),
        el('div', { class: 'olcut' }, (x.q.olcut || []).map(function (o) { return el('label', null, el('input', { type: 'checkbox' }), el('span', null, T.zengin(o))); })),
        x.q.ornek ? el('details', null, el('summary', null, 'Bir örnek gör'), el('p', { class: 'ornek' }, T.en(x.q.ornek), T.ses.dugme(x.q.ornek.replace(/→/g, '.')))) : null));
      if (!incelendi) {
        incelendi = true;
        sonuclar.push({ q: x.q, uretim: true });
        ana.textContent = 'Deftere yaz ve devam et';
        gecD.textContent = 'Yeniden incele';
      }
    }
    function virgul(l) {
      var c = [];
      l.slice(0, 6).forEach(function (m, n) { if (n) c.push(', '); c.push(T.en(m)); });
      return c;
    }

    function ilerle() {
      T.ses.durdur();
      i += 1;
      if (i < kuyruk.length) { goster(); window.scrollTo(0, 0); return; }
      T.bosalt(kap).className = 'tur-son';
      kap.appendChild(a.bitince(sonuclar));
      T.menuyuTazele();
      window.scrollTo(0, 0);
      var h = kap.querySelector('h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }

    goster();
    return kap;
  };

  /* Tur sonu: ilk denemede kurulan, onarılan ve üretilenlerin ortak özeti. */
  T.turOzeti = function (s) {
    var onar = s.filter(function (r) { return !r.uretim && !r.ilk; }), ilk = s.filter(function (r) { return r.ilk; }).length, uretim = s.filter(function (r) { return r.uretim; }).length;
    var p = [];
    if (ilk || onar.length) p.push(ilk + ' cümleyi ilk denemede kurdun' + (onar.length ? ', ' + onar.length + ' cümleyi onardık.' : '.'));
    if (uretim) p.push(uretim + ' metnin defterinde.');
    return [
      p.length ? el('p', { class: 'giris' }, p.join(' ')) : null,
      onar.length ? el('div', { class: 'onarilan' }, el('h2', null, 'Onardıkların Tekrar Kutusunda'),
        el('ul', null, onar.map(function (r) { var t = T.soru.tamCumle(r.q); return el('li', null, t ? T.en(t) : r.q.tr, t ? T.ses.dugme(t) : null); }))) : null
    ];
  };
})();
