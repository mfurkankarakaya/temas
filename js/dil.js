/* İngilizce biçim yardımcıları: cevap düzleme, fiil ekleri, açık onarım tanısı ve serbest metin incelemesi. */
(function () {
  'use strict';
  var T = window.Temas;

  /* Kısaltma, büyük harf, noktalama ve Türkçe ı/İ farkını kaldırır. */
  function duzle(s) {
    return String(s).replace(/İ/g, 'i').toLowerCase().replace(/i̇/g, 'i').replace(/ı/g, 'i')
      .replace(/[’‘`´]/g, '\'')
      .replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'cannot').replace(/n't\b/g, ' not')
      .replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'s\b/g, ' is')
      .replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  var IKIZ = /^(get|run|swim|sit|stop|plan|put|cut|shop|win|dig|hit|let|chat|jog|begin|forget)$/;
  function ing(f) {
    if (f === 'be') return 'being';
    if (/ie$/.test(f)) return f.slice(0, -2) + 'ying';
    if (/[^aeiou]e$|ue$/.test(f)) return f.slice(0, -1) + 'ing';
    if (IKIZ.test(f)) return f + f.slice(-1) + 'ing';
    return f + 'ing';
  }
  function ekS(f) {
    if (f === 'be') return 'is';
    if (f === 'have') return 'has';
    if (/(s|sh|ch|x|z|o)$/.test(f)) return f + 'es';
    if (/[^aeiou]y$/.test(f)) return f.slice(0, -1) + 'ies';
    return f + 's';
  }

  function uzaklik(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) { d[0][j] = j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    return d[a.length][b.length];
  }

  function esit(q, yazilan) {
    var y = duzle(yazilan);
    if (q.cevap.some(function (c) { return duzle(c) === y; })) return true;
    /* Gelecekte "be going to" da kabul edilir. */
    return q.zaman === 'gelecek' && q.kok && new RegExp('^(am|is|are) going to ' + q.kok + '$').test(y) && !(q.beYok);
  }

  /* Yazılan cevaptaki sorunu bulur ve nedenini söyler. Bulamazsa boş döner. */
  function tani(q, yazilan) {
    var y = duzle(yazilan), h = duzle(q.cevap[0]);
    if (!y) return '';
    if (q.tani && q.tani[y]) return q.tani[y];
    if (!q.kok) return uzaklik(y, h) <= 2 ? 'Çok yakın. Yalnızca yazımda küçük bir fark var.' : '';
    var k = q.kok, yk = y.split(' '), hk = h.split(' ');
    var var_ = function (w) { return yk.indexOf(w) > -1; };
    var be = yk.filter(function (w) { return /^(am|is|are|was|were)$/.test(w); })[0];
    var hbe = hk.filter(function (w) { return /^(am|is|are|was|were)$/.test(w); })[0];
    var KI = ing(k), KS = ekS(k);
    var ingVar = yk.some(function (w) { return /ing$/.test(w) && w.length > 4; });

    if (yk.slice().sort().join() === hk.slice().sort().join()) return 'Kelimelerin hepsi doğru, sıra farklı. Soruda yardımcı fiil öznenin önüne geçer.';
    if (h.indexOf('not') > -1 && !var_('not')) return 'Burada olumsuz bir anlam var. {not} eksik kalmış.';

    if (q.zaman === 'simdi') {
      if (var_('do') || var_('does')) { if (k !== 'do') return 'Süren işte olumsuz ve soru {do/does} ile değil, {am/is/are} ile kurulur.'; }
      if (ingVar && !be) return '{-ing} tamam, ama {am/is/are} eksik. Türkçedeki “-yorum, -yorsun” ekinin kişi kısmını bu parça taşır.';
      if (be && yk.some(function (w) { return w !== k && w !== KI && uzaklik(w, KI) <= 2 && w.length > k.length; })) return 'Yapı doğru, yazımda küçük bir fark var: {' + KI + '}.';
      if (be && !ingVar) return '{' + be + '} tamam. Fiil de {-ing} almalı ki “sürüyor” anlamı çıksın: {' + KI + '}.';
      if (be && ingVar && hbe && be !== hbe) return 'Yapı doğru. Yalnızca özneye uyan parça {' + hbe + '} olmalı.';
      if (be && ingVar && !var_(KI) && hk.indexOf(KI) > -1) return 'Yapı doğru, yazımda küçük bir fark var: {' + KI + '}.';
      if (y === k || y === KS) return '{' + y + '} genel düzeni veya alışkanlığı anlatır. Burada iş şu sıralarda sürüyor.';
    }
    if (q.zaman === 'genis') {
      if (be && ingVar) return 'Bu biçim şu sıralarda süren bir işi anlatır. Burada söz konusu olan genel düzen.';
      if (be && k !== 'be') return '{am/is/are} ile yalın fiil yan yana gelmez. Genel düzende fiil tek başına yeter.';
      if (var_('does') && var_(KS)) return '{-s} bilgisini {does} zaten taşıyor. Fiil yalın kalır: {' + k + '}.';
      if (var_('do') && hk.indexOf('does') > -1) return 'Özne {he/she/it} grubunda. {do} yerine {does} gerekir.';
      if (var_('does') && hk.indexOf('do') > -1) return '{does} yalnızca {he/she/it} içindir. Burada {do} gerekir.';
      if (y === k && h === KS) return 'Özne {he/she/it} grubunda. Fiil {-s} alır: {' + KS + '}.';
      if (y === KS && h === k) return '{-s} yalnızca {he/she/it} ile gelir. Burada fiil yalın kalır.';
    }
    if (q.zaman === 'gecmis') {
      if (y === k || y === KS) return 'Olay geçmişte olup bitmiş. Fiilin geçmiş biçimi gerekir: {' + h + '}.';
      if (y !== h && (y === k + 'ed' || y === k + 'd')) return 'Mantık doğru: çoğu fiil {-ed} alır. Bu fiil kural dışı: {' + k + '} fiilinin geçmiş biçimi {' + h + '}.';
      if (var_('did')) return 'Olumlu cümlede {did} gerekmez. Geçmiş bilgisini fiilin kendisi taşır: {' + h + '}.';
    }
    if (q.zaman === 'gelecek') {
      if (y === k || y === KS) return 'Gelecek anlamını {will} taşır. O olmadan cümle genel düzeni anlatır.';
      if (var_('will')) return '{will} yanında fiil hep yalın kalır: {will ' + k + '}.';
    }
    if (uzaklik(y, h) <= 2) return 'Çok yakın. Yalnızca yazımda küçük bir fark var.';
    return '';
  }

  /* ---------- Serbest üretim incelemesi ---------- */
  var SIKLIK = '(?:always|usually|often|sometimes|never|rarely|really|still|just|not|also)';
  var YALIN = 'go|work|live|like|want|need|make|take|get|come|play|read|write|drink|eat|cook|study|teach|watch|use|look|give|know|think|say|speak|start|finish|help|walk|run|sleep|wait|drive|listen|talk|clean|wear|open|close|call|feel|learn|sit|stand';
  function bul(metin, re) { var c = [], m; while ((m = re.exec(metin))) { c.push(m[0].trim()); if (m[0] === '') re.lastIndex++; } return c; }

  function incele(metin, tur) {
    var m = String(metin).replace(/[’‘`´]/g, '\'').replace(/İ/g, 'I').replace(/ı/g, 'i').replace(/\s+/g, ' ');
    var cumle = String(metin).split(/[.!?\n]+/).filter(function (x) { return /[a-zA-Z]{2,}/.test(x); }).length;
    var surer = bul(m, new RegExp('\\b(?:[A-Za-z]+\'(?:m|s|re)|am|is|are|isn\'t|aren\'t)\\s+(?:' + SIKLIK + '\\s+){0,2}(?:[a-z]+\\s+)?[a-z]{2,}ing\\b', 'gi'))
      .filter(function (x) { return !/\b(something|anything|nothing|everything|morning|evening|interesting|boring|king)$/i.test(x); });
    var genel = bul(m, new RegExp('\\b(?:I|you|we|they|he|she|it|people|[A-Z][a-z]+)\\s+(?:' + SIKLIK + '\\s+|don\'t\\s+|doesn\'t\\s+|do not\\s+|does not\\s+)?(?:' + YALIN + '|has|have|does|do|goes|watches|teaches|studies)(?:s|es)?\\b', 'g'));
    var uyari = [];
    bul(m, /\b(?:I|he|she|it|we|you|they)\s+(?!am\b|is\b|are\b|like\b|enjoy\b)[a-z]{2,}ing\b/gi).slice(0, 2).forEach(function (x) {
      uyari.push('{' + x + '}: burada {am/is/are} eksik olabilir.');
    });
    bul(m, new RegExp('(?<!\\bdoes )\\b(?:he|she|it)\\s+(?:' + YALIN + ')\\b', 'gi')).slice(0, 2).forEach(function (x) {
      uyari.push('{' + x + '}: {he/she/it} ile fiil {-s} ister.');
    });
    bul(m, /\b(?:he|she|it)\s+(?:don't|do not)\b/gi).slice(0, 1).forEach(function (x) { uyari.push('{' + x + '}: {doesn’t} gerekir.'); });
    bul(m, new RegExp('(?:\\b(?:am|is|are)|\'(?:m|re))\\s+(?:' + YALIN.replace('|like|', '|') + ')\\b', 'gi')).slice(0, 2).forEach(function (x) {
      uyari.push('{' + x + '}: ya fiil {-ing} almalı ya da {am/is/are} düşmeli.');
    });
    bul(m, new RegExp('\\bdoes(?:n\'t| not)?\\s+(?:he |she |it )?(?:' + YALIN + ')(?:s|es)\\b', 'gi')).slice(0, 1).forEach(function (x) {
      uyari.push('{' + x + '}: {does} varken fiil yalın kalır.');
    });
    return { cumle: cumle, surer: tur === 'genis' ? [] : surer, genel: tur === 'simdi' ? [] : genel, uyari: uyari };
  }

  T.dil = { duzle: duzle, ing: ing, ekS: ekS, esit: esit, tani: tani, incele: incele };
})();
