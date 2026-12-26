/* Sesli telaffuz: tarayıcının kendi speechSynthesis özelliği.
   Yalnızca cihazda kurulu (localService) İngilizce sesler kullanılır; çevrimiçi sesler dışarıya istek atar. */
(function () {
  'use strict';
  var T = window.Temas, s = null, sesim = null, calan = null;
  try { s = window.speechSynthesis || null; } catch (e) { s = null; }

  function sec() {
    var l = [];
    try { l = s.getVoices() || []; } catch (e) { l = []; }
    l = l.filter(function (v) { return v.localService && /^en([-_]|$)/i.test(v.lang); });
    sesim = l.filter(function (v) { return /GB/i.test(v.lang); })[0] || l.filter(function (v) { return /US/i.test(v.lang); })[0] || l[0] || null;
    document.documentElement.classList.toggle('sesli', !!sesim);
  }
  function birak() {
    if (calan) { calan.setAttribute('aria-pressed', 'false'); calan = null; }
  }

  T.ses = {
    var: function () { return !!sesim; },
    durdur: function () {
      birak();
      if (s) { try { s.cancel(); } catch (e) { /* ses yok */ } }
    },
    oku: function (metin, dugme) {
      var ayni = dugme && dugme === calan;
      T.ses.durdur();
      if (ayni || !sesim) return;
      var u = new window.SpeechSynthesisUtterance(metin);
      u.voice = sesim;
      u.lang = sesim.lang;
      u.rate = T.ayar.oku('hiz') === 'yavas' ? 0.7 : 0.95;
      if (dugme) { calan = dugme; dugme.setAttribute('aria-pressed', 'true'); }
      u.onend = u.onerror = function () { if (calan === dugme) birak(); };
      s.speak(u);
    },
    /* Ses yoksa CSS bu düğmeyi gizler (.dinle, html.sesli). */
    dugme: function (metin, etiket) {
      return T.el('button', {
        type: 'button', class: 'dinle' + (etiket ? ' yazili' : ''), 'aria-label': etiket ? null : 'Dinle', 'aria-pressed': 'false',
        onclick: function (o) { T.ses.oku(metin, o.currentTarget); }
      }, T.simge('ses'), etiket ? T.el('span', null, etiket) : null);
    }
  };

  if (s) {
    sec();
    try { s.addEventListener('voiceschanged', sec); } catch (e) { s.onvoiceschanged = sec; }
  }
})();
