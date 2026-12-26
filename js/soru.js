/* Soru bileşeni: sec, yaz, diz, uret türlerini çizer ve değerlendirir. Veri biçimi README.md içindedir. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el;

  function dogruSecenek(q) { return q.secenek[0]; }

  /* Yıldızları atar, boşluğu doğru cevapla doldurur. Seslendirme ve onarım metni buradan gelir. */
  function tamCumle(q) {
    if (q.dinle) return q.dinle;
    if (q.tur === 'diz') return q.parca.join(' ');
    var c = q.cumle || '', d = q.tur === 'sec' ? (q.secenekTr ? '' : dogruSecenek(q)) : q.tur === 'yaz' ? q.cevap[0] : '';
    (q.diyalog || []).forEach(function (s) { if (s[1].indexOf('___') > -1) c = s[1]; });
    if (!d || !c) return '';
    c = c.replace('___', d).replace(/\*/g, '');
    return c.charAt(0).toUpperCase() + c.slice(1);
  }

  /* İngilizce cümleyi çizer: ___ yerine düğüm koyar, *kelime* işaretini vurgular. */
  function cumleCiz(metin, bosluk) {
    var p = el('span', { lang: 'en' });
    metin.split(/(___|\*[^*]+\*)/).forEach(function (x) {
      if (x === '___') p.appendChild(bosluk || document.createTextNode('...'));
      else if (/^\*.+\*$/.test(x)) p.appendChild(el('mark', null, x.slice(1, -1)));
      else if (x) p.appendChild(document.createTextNode(x));
    });
    return p;
  }

  var ZAMAN = { genis: 'Simple Present', simdi: 'Present Continuous', gecmis: 'Simple Past', gelecek: 'Future' };

  /* Sol taraf: durum, dinleme, diyalog, cümle, Türkçe anlam. */
  function solCiz(q, bosluk) {
    var baglam = T.ayar.oku('baglam'), durum = q[baglam] || q.durum, sol = el('div', { class: 'soru-sol' });
    if (q.kelime) sol.appendChild(el('p', { class: 'durum' }, el('span', { class: 'zaman z-' + q.zaman, lang: 'en' }, ZAMAN[q.zaman])));
    if (durum) sol.appendChild(el('p', { class: 'durum' }, T.zengin(durum)));
    if (q.dinle) {
      var yazi = el('p', { class: 'cumle' }, T.en(q.dinle));
      if (T.ses.var()) {
        yazi.hidden = true;
        sol.appendChild(el('div', { class: 'dinleme' }, T.ses.dugme(q.dinle, 'Cümleyi dinle'),
          el('button', { type: 'button', class: 'ikincil', onclick: function (o) { yazi.hidden = false; o.currentTarget.hidden = true; } }, 'Yazıyı göster')));
      }
      sol.appendChild(yazi);
    }
    if (q.diyalog) {
      sol.appendChild(el('ul', { class: 'diyalog' }, q.diyalog.map(function (s) {
        var bosmu = s[1].indexOf('___') > -1, turkce = s[2] === 'tr';
        return el('li', { class: s[0] === 'Sen' ? 'sen' : null },
          el('b', null, s[0]),
          el('p', null, turkce ? T.zengin(s[1]) : cumleCiz(s[1], bosmu ? bosluk : null)),
          !turkce && !bosmu && s[1] !== '...' ? T.ses.dugme(s[1]) : null);
      })));
    }
    if (q.cumle) sol.appendChild(el('p', { class: 'cumle' }, cumleCiz(q.cumle, bosluk)));
    if (q.tur === 'diz' || q.kelime || q.uretilen) sol.appendChild(el('p', { class: 'anlam' }, '“' + q.tr + '”'));
    if (q.tur === 'yaz') sol.appendChild(el('p', { class: 'fiil' }, q.gizli ? 'Eksik kelimenin ilk harfi: ' : 'Kullanacağın fiil: ', T.en(q.gizli ? q.cevap[0].replace(/^(am|is|are|will) /, '').charAt(0) : (q.fiil || q.kok))));
    return sol;
  }

  /* Her çizici: {sol, sag, oku(), kilitle(dogru), yanlisAt(cevap)} */
  var ciz = {
    sec: function (q, degisti) {
      var secili = null, bosluk = el('span', { class: 'bosluk' }, '\u00a0'), kap = el('div', { class: 'secenekler', role: 'group', 'aria-label': 'Seçenekler' });
      var duz = q.secenek.map(function (s, i) { return { m: i ? s[0] : s, neden: i ? s[1] : '', dogru: i === 0 }; });
      T.rastgele.karistir(duz).forEach(function (s, i) {
        s.d = el('button', {
          type: 'button', class: 'secenek', 'aria-pressed': 'false', onclick: function () {
            if (secili) secili.d.setAttribute('aria-pressed', 'false');
            secili = s;
            s.d.setAttribute('aria-pressed', 'true');
            if (!q.secenekTr) bosluk.textContent = s.m;
            degisti();
          }
        }, el('kbd', { 'aria-hidden': 'true' }, i + 1), q.secenekTr ? el('span', null, T.zengin(s.m)) : T.en(s.m));
        kap.appendChild(s.d);
      });
      return {
        sol: solCiz(q, bosluk), sag: kap,
        oku: function () { return secili; },
        kilitle: function () {
          duz.forEach(function (s) { s.d.disabled = true; if (s.dogru) s.d.classList.add('dogru'); });
          if (!q.secenekTr) { bosluk.textContent = duz[0].m; bosluk.classList.add('dogru'); }
        },
        yanlisAt: function () { secili.d.disabled = true; secili.d.setAttribute('aria-pressed', 'false'); secili = null; if (!q.secenekTr) bosluk.textContent = '\u00a0'; },
        tus: function (n) { var b = kap.children[n - 1]; if (b && !b.disabled) b.click(); }
      };
    },

    yaz: function (q, degisti, gonder) {
      var g = el('input', {
        type: 'text', class: 'bosluk-gir', lang: 'en', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false',
        'aria-label': 'Boşluğa gelecek kelimeler', size: Math.max(12, q.cevap[0].length + 3), oninput: degisti,
        onkeydown: function (o) { if (o.key === 'Enter') { o.preventDefault(); o.stopPropagation(); gonder(); } }
      });
      return {
        sol: solCiz(q, g), sag: null, odakla: g,
        oku: function () { return g.value.trim() ? g.value : null; },
        kilitle: function (dogru) { g.readOnly = true; g.classList.add(dogru ? 'dogru' : 'onar'); },
        yanlisAt: function () { g.focus({ preventScroll: true }); g.select(); }
      };
    },

    diz: function (q, degisti) {
      var secilen = [], hedef = el('div', { class: 'dizi-hedef', lang: 'en', 'aria-label': 'Kurduğun cümle', role: 'group' }), havuz = el('div', { class: 'dizi-havuz', lang: 'en', role: 'group', 'aria-label': 'Parçalar' });
      T.rastgele.karistir(q.parca.concat(q.sahte || [])).forEach(function (m) {
        havuz.appendChild(el('button', {
          type: 'button', class: 'parca', onclick: function (o) {
            var d = o.currentTarget;
            if (d.parentNode === havuz) { secilen.push(d); hedef.appendChild(d); }
            else { secilen.splice(secilen.indexOf(d), 1); havuz.appendChild(d); }
            degisti();
          }
        }, m));
      });
      function kilit() { [].forEach.call(hedef.parentNode.querySelectorAll('.parca'), function (b) { b.disabled = true; }); }
      return {
        sol: solCiz(q), sag: el('div', { class: 'dizi' }, hedef, havuz),
        oku: function () { return secilen.length ? secilen.map(function (d) { return d.textContent; }).join(' ') : null; },
        kilitle: function (dogru) { kilit(); hedef.classList.add(dogru ? 'dogru' : 'onar'); },
        yanlisAt: function () {}
      };
    },

    uret: function (q, degisti) {
      var a = el('textarea', { lang: 'en', rows: '5', spellcheck: 'false', autocapitalize: 'sentences', 'aria-label': 'İngilizce cümlelerin', placeholder: 'Write here...', oninput: degisti });
      return {
        sol: solCiz(q), sag: el('div', { class: 'uretim' }, a), odakla: a,
        oku: function () { return /[a-zA-Z]{2,}/.test(a.value) ? a.value.trim() : null; },
        kilitle: function () {}, yanlisAt: function () {}
      };
    }
  };

  function degerlendir(q, cevap) {
    var dogru, sorun = '';
    if (q.tur === 'sec') { dogru = cevap.dogru; sorun = cevap.neden; }
    else if (q.tur === 'yaz') { dogru = T.dil.esit(q, cevap); sorun = dogru ? '' : T.dil.tani(q, cevap); }
    else if (q.tur === 'diz') {
      var y = T.dil.duzle(cevap);
      dogru = [q.parca.join(' ')].concat(q.alternatif || []).some(function (c) { return T.dil.duzle(c) === y; });
      if (!dogru) {
        var f = q.parca.filter(function (p) { return (' ' + cevap + ' ').indexOf(' ' + p + ' ') < 0; }), s = (q.sahte || []).filter(function (p) { return (' ' + cevap + ' ').indexOf(' ' + p + ' ') > -1; });
        sorun = s.length ? '{' + s[0] + '} bu cümleye uymuyor.' : f.length ? 'Cümlede henüz yerini bulmamış bir parça var.' : 'Parçalar doğru, sıraları farklı.';
      }
    }
    return { dogru: dogru, sorun: sorun };
  }

  T.soru = {
    ZAMAN: ZAMAN, tamCumle: tamCumle, cumleCiz: cumleCiz, degerlendir: degerlendir,
    ciz: function (q, degisti, gonder) { return ciz[q.tur](q, degisti, gonder); }
  };
})();
