/* kesif.js için ek keşif etkileşimleri. Türler: sinif, gecmisYeri, kesinti, esle, deneyim, suredir, sayac.
   Yalnızca var olan stil sınıflarını kullanır. */
(function () {
  'use strict';
  var T = window.Temas, el = T.el, eski = T.kesif;

  function sonucKutusu(m) { return el('p', { class: 'kesif-sonuc', hidden: true }, T.zengin(m)); }
  function cumleKutusu() { return el('p', { class: 'kesif-cumle', 'aria-live': 'polite' }); }
  /* Parçalar: düz metin ya da [metin, sınıf] */
  function kur(kutu, parcalar) {
    T.bosalt(kutu).appendChild(el('span', { lang: 'en' }, parcalar.map(function (p) { return Array.isArray(p) ? el('b', { class: p[1] }, p[0]) : p; })));
  }
  function say(o) { return Object.keys(o).length; }
  function ikili(sol, sag) { return el('div', { class: 'kesif ikili' }, el('div', { class: 'kesif-alan' }, sol), el('div', null, sag)); }

  var turler = {
    /* Fiilleri iki kümeye ayır: tahmin et, cümlesini gör */
    sinif: function (v) {
      var kalan = v.maddeler.length, sonuc = sonucKutusu(v.sonuc);
      return el('div', { class: 'kesif' }, el('div', { class: 'mercek' }, v.maddeler.map(function (m) {
        var not = el('span', { class: 'mercek-not', 'aria-live': 'polite' }, m.tr), bilindi = false;
        return el('div', { class: 'mercek-satir' }, el('p', null, el('strong', null, T.en(m.f))), el('div', { class: 'secmeli', role: 'group', 'aria-label': v.soru }, v.etiketler.map(function (e) {
          return el('button', {
            type: 'button', 'aria-pressed': 'false', onclick: function (o) {
              if (bilindi) return;
              T.bosalt(not);
              if (e[0] !== m.k) { not.textContent = m.ipucu; return; }
              bilindi = true;
              o.currentTarget.setAttribute('aria-pressed', 'true');
              not.appendChild(el('span', null, '✓ ', T.en(m.cumle)));
              if (--kalan === 0) sonuc.hidden = false;
            }
          }, e[1]);
        })), not);
      })), sonuc);
    },

    /* Geçmiş bilgisi olumluda fiilde, soru ve olumsuzda did üzerinde durur */
    gecmisYeri: function (v) {
      var f = 0, b = 0, gorulenF = {}, gorulenB = {}, cumle = cumleKutusu(), tr = el('p', { class: 'anlam' }), sonuc = sonucKutusu(v.sonuc);
      function ciz() {
        var x = v.fiiller[f];
        gorulenF[f] = gorulenB[b] = true;
        kur(cumle, b === 0 ? ['Kerem ', [x.v2, 'p-s'], ' ' + x.son + '.'] : b === 1 ? ['Kerem ', ['didn’t', 'p-s'], ' ' + x.f + ' ' + x.son + '.'] : [['Did', 'p-s'], ' Kerem ' + x.f + ' ' + x.son + '?']);
        tr.textContent = 'Kerem dün ' + x.tr[b] + (b === 2 ? '?' : '.');
        if (say(gorulenB) === 3 && say(gorulenF) > 1) sonuc.hidden = false;
      }
      var fiil = T.secmeli('Fiil', v.fiiller.map(function (x, i) { return [i, T.en(x.f)]; }), 0, function (i) { f = i; ciz(); });
      var bicim = T.secmeli('Cümle türü', [[0, 'Olumlu'], [1, 'Olumsuz'], [2, 'Soru']], 0, function (i) { b = i; ciz(); });
      bicim.className += ' uclu';
      ciz();
      return ikili([fiil, bicim], [cumle, tr, sonuc]);
    },

    /* Akşamın saatleri ve araya giren olay */
    kesinti: function (v) {
      var i = 0, gorulen = {}, cumle = cumleKutusu(), tr = el('p', { class: 'anlam' }), saat = el('p', { class: 'durum' }), sonuc = sonucKutusu(v.sonuc);
      var kay = el('input', { type: 'range', min: '0', max: String(v.anlar.length - 1), step: '1', value: '0', 'aria-label': 'Elektriğin kesildiği saat', oninput: function () { i = +kay.value; ciz(); } });
      var dug = el('div', { class: 'secmeli', role: 'group', 'aria-label': 'Saat' }, v.anlar.map(function (a, n) {
        return el('button', { type: 'button', 'aria-pressed': 'false', onclick: function () { i = n; kay.value = n; ciz(); } }, a.saat);
      }));
      function ciz() {
        var a = v.anlar[i];
        gorulen[i] = true;
        [].forEach.call(dug.children, function (d, n) { d.setAttribute('aria-pressed', String(n === i)); });
        kay.setAttribute('aria-valuetext', a.saat);
        saat.textContent = 'Elektrik ' + a.saat + ' sularında kesildi.';
        kur(cumle, ['When the lights ', ['went', 'p-s'], ' out, Ece ', ['was', 'p-be'], ' ', [a.ing, 'p-ing'], a.son + '.']);
        tr.textContent = 'Işıklar söndüğünde Ece ' + a.tr + '.';
        if (say(gorulen) === v.anlar.length) sonuc.hidden = false;
      }
      ciz();
      return ikili([saat, kay, dug], [cumle, tr, sonuc]);
    },

    /* Bugünkü izi, onu açıklayan cümleyle eşle */
    esle: function (v) {
      var secili = null, kalan = v.ciftler.length, not = el('p', { class: 'mercek-not', 'aria-live': 'polite' }, 'Önce bir ize dokun.'), sonuc = sonucKutusu(v.sonuc);
      var sol = el('div', { class: 'secenekler', role: 'group', 'aria-label': 'İzler' }, v.ciftler.map(function (c, n) {
        var d = el('button', { type: 'button', class: 'secenek', 'aria-pressed': 'false', onclick: function () {
          if (secili) secili.d.setAttribute('aria-pressed', 'false');
          secili = { n: n, d: d };
          d.setAttribute('aria-pressed', 'true');
          not.textContent = 'Bu izi hangi cümle açıklıyor?';
        } }, el('span', null, c[0]));
        return d;
      }));
      var sag = el('div', { class: 'secenekler', role: 'group', 'aria-label': 'Cümleler' }, T.rastgele.karistir(v.ciftler.map(function (c, n) { return n; })).map(function (n) {
        var d = el('button', { type: 'button', class: 'secenek', onclick: function () {
          if (!secili) { not.textContent = 'Önce bir ize dokun, sonra cümlesini seç.'; return; }
          if (secili.n !== n) { not.textContent = 'Bu cümle başka bir izi açıklıyor. Gördüğün şey neyin sonucu?'; return; }
          secili.d.disabled = d.disabled = true;
          secili.d.classList.add('dogru');
          d.classList.add('dogru');
          secili.d.setAttribute('aria-pressed', 'false');
          secili = null;
          not.textContent = v.ciftler[n][2];
          if (--kalan === 0) sonuc.hidden = false;
        } }, T.en(v.ciftler[n][1]));
        return d;
      }));
      return el('div', { class: 'kesif' }, el('div', { class: 'ikili' }, sol, sag), not, sonuc);
    },

    /* Deneyim ve sayı: bugüne uzanan hayat. Tarih eklenince past simple. */
    deneyim: function (v) {
      var d = 0, n = 0, gorulen = {}, cumle = cumleKutusu(), tr = el('p', { class: 'anlam' }), sonuc = sonucKutusu(v.sonuc);
      var SAYI = [['hiç', 'Hiç'], ['once', 'Bir kez'], ['twice', 'İki kez'], ['many times', 'Çok kez'], ['last year', 'Geçen yıl']];
      function ciz() {
        var x = v.deneyimler[d], s = SAYI[n][0];
        gorulen[n] = true;
        if (n === 4) kur(cumle, ['I ', [x.v2, 'p-s'], ' ' + x.son + ' last year.']);
        else kur(cumle, ['I ', ['have', 'p-be'], n ? ' ' : ' never ', [x.v3, 'p-ing'], ' ' + x.son + (n ? ' ' + s : '') + '.']);
        tr.textContent = x.tr[n];
        if (gorulen[0] && gorulen[4] && say(gorulen) > 2) sonuc.hidden = false;
      }
      var sec = T.secmeli('Deneyim', v.deneyimler.map(function (x, i) { return [i, x.ad]; }), 0, function (i) { d = i; ciz(); });
      var sayi = T.secmeli('Kaç kez, ne zaman?', SAYI.map(function (s, i) { return [i, s[1]]; }), 0, function (i) { n = i; ciz(); });
      ciz();
      return ikili([sec, sayi], [cumle, tr, sonuc]);
    },

    /* Yağmur 14.00’te başladı: saati ilerlet, süreyi iki yoldan söyle, yağmuru durdur */
    suredir: function (v) {
      var saat = 1, dil = 0, sur = 0, gorulen = {}, cumle = cumleKutusu(), ust = cumleKutusu(), tr = el('p', { class: 'anlam' }), sonuc = sonucKutusu(v.sonuc);
      var ne = el('p', { class: 'durum' });
      var kay = el('input', { type: 'range', min: '1', max: '6', step: '1', value: '1', 'aria-label': 'Şu anki saat', oninput: function () { saat = +kay.value; gorulen['s' + saat] = true; ciz(); } });
      var SAY = ['', 'an hour', 'two hours', 'three hours', 'four hours', 'five hours', 'six hours'], TR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı'];
      function ciz() {
        gorulen['d' + dil] = gorulen['y' + sur] = true;
        ne.textContent = 'Yağmur 14.00’te başladı. Saat şimdi ' + (14 + saat) + '.00' + (sur ? ' ve yağmur az önce durdu.' : ', yağmur sürüyor.');
        kay.setAttribute('aria-valuetext', (14 + saat) + '.00');
        kur(ust, sur ? ['It ', ['isn’t raining', 'p-ing'], ' now.'] : ['It ', ['is raining', 'p-ing'], '.']);
        kur(cumle, ['It ', ['has been', 'p-be'], ' ', ['raining', 'p-ing'], dil ? ' since two o’clock.' : ' for ' + SAY[saat] + '.']);
        var m = dil ? (sur ? 'İkiden beri yağıyordu, yeni durdu.' : 'İkiden beri yağıyor.') : TR[saat] + (sur ? ' saattir yağıyordu, yeni durdu.' : ' saattir yağıyor.');
        tr.textContent = m.charAt(0).toLocaleUpperCase('tr') + m.slice(1);
        if (gorulen.d1 && gorulen.y1 && say(gorulen) > 4) sonuc.hidden = false;
      }
      var dilSec = T.secmeli('Süreyi söyleme yolu', [[0, 'Ne kadar? (for)'], [1, 'Ne zamandan beri? (since)']], 0, function (x) { dil = x; ciz(); });
      var surSec = T.secmeli('Yağmur', [[0, 'Sürüyor'], [1, 'Yeni durdu']], 0, function (x) { sur = x; ciz(); });
      ciz();
      return ikili([ne, kay, surSec, dilSec], [ust, cumle, tr, sonuc]);
    },

    /* Aynı iş, iki bakış: sayı yalnızca sonuç cümlesinde büyür */
    sayac: function (v) {
      var n = 0, sonuc = sonucKutusu(v.sonuc), not = el('p', { class: 'mercek-not', 'aria-live': 'polite' }), soruKap = el('div', { hidden: true }), bilinen = {};
      var surec = el('p', { class: 'cumle' }), bitmis = el('p', { class: 'cumle', 'aria-live': 'polite' }), SAY = ['', 'one chair', 'two chairs', 'three chairs', 'four chairs', 'five chairs'];
      var kutular = el('span', { class: 'basamak', 'aria-hidden': 'true' }, [1, 2, 3, 4, 5].map(function () { return el('i'); }));
      var boya = el('button', { type: 'button', class: 'birincil', onclick: function () {
        if (n < 5) n += 1;
        ciz();
        if (n === 5) boya.disabled = true;
      } }, 'Bir sandalye boya');
      function ciz() {
        [].forEach.call(kutular.children, function (k, i) { k.className = i < n ? 'dolu' : ''; });
        kur(surec, ['Mina ', ['has been painting', 'p-ing'], ' chairs since nine.']);
        if (n) kur(bitmis, ['Mina ', ['has painted', 'p-be'], ' ' + SAY[n] + '.']); else kur(bitmis, ['Mina ', ['hasn’t painted', 'p-be'], ' any chairs yet.']);
        if (n > 2) soruKap.hidden = false;
      }
      [['Ne zamandır uğraşıyor?', 0], ['Kaç tane bitti?', 1]].forEach(function (s) {
        soruKap.appendChild(el('div', { class: 'mercek-satir' }, el('p', null, s[0]), T.secmeli(s[0], [[0, 'Üstteki cümle'], [1, 'Alttaki cümle']], null, function (d) {
          if (d === s[1]) { bilinen[s[1]] = true; not.textContent = d ? '✓ Sayı, bitmiş işleri sayar.' : '✓ Süre, işin kendisini anlatır.'; } else not.textContent = d ? 'Alttaki cümle süre vermiyor, sayı veriyor.' : 'Üstteki cümlede sayı var mı?';
          if (say(bilinen) === 2) sonuc.hidden = false;
        })));
      });
      ciz();
      return ikili([el('p', { class: 'durum' }, 'Mina saat dokuzda boyamaya başladı.'), kutular, boya, soruKap], [surec, bitmis, not, sonuc]);
    }
  };

  T.kesif = function (v) {
    return turler[v.tur] ? el('div', null, el('p', { class: 'giris' }, T.zengin(v.giris)), turler[v.tur](v)) : eski(v);
  };
})();
