/* dil.js için ek: durum fiilleri, past ve present perfect yapılarının cevap denetimi, açık onarım tanısı ve metin incelemesi.
   dil.js değişmez; burada tanınmayan her şey ona bırakılır. Yeni zaman değerleri:
   durum, gecmis (did ve was/were dahil), gecmisSurer, perfect, perfectSurer */
(function () {
  'use strict';
  var D = window.Temas.dil, esitEski = D.esit, taniEski = D.tani, inceleEski = D.incele;

  /* Kural dışı fiiller: [ikinci biçim, üçüncü biçim]. Listede olmayan fiil düzenlidir. */
  var DISI = {
    be: ['was', 'been'], have: ['had', 'had'], do: ['did', 'done'], go: ['went', 'gone'], see: ['saw', 'seen'], buy: ['bought', 'bought'],
    take: ['took', 'taken'], make: ['made', 'made'], come: ['came', 'come'], get: ['got', 'got'], give: ['gave', 'given'], find: ['found', 'found'],
    know: ['knew', 'known'], think: ['thought', 'thought'], tell: ['told', 'told'], say: ['said', 'said'], write: ['wrote', 'written'], read: ['read', 'read'],
    eat: ['ate', 'eaten'], drink: ['drank', 'drunk'], drive: ['drove', 'driven'], ride: ['rode', 'ridden'], break: ['broke', 'broken'], lose: ['lost', 'lost'],
    leave: ['left', 'left'], meet: ['met', 'met'], put: ['put', 'put'], shut: ['shut', 'shut'], cut: ['cut', 'cut'], run: ['ran', 'run'], swim: ['swam', 'swum'],
    ring: ['rang', 'rung'], sleep: ['slept', 'slept'], feel: ['felt', 'felt'], hear: ['heard', 'heard'], forget: ['forgot', 'forgotten'], grow: ['grew', 'grown'],
    stand: ['stood', 'stood'], fall: ['fell', 'fallen'], send: ['sent', 'sent'], spend: ['spent', 'spent'], teach: ['taught', 'taught'], wear: ['wore', 'worn'],
    fly: ['flew', 'flown'], begin: ['began', 'begun'], sit: ['sat', 'sat'], speak: ['spoke', 'spoken'], pay: ['paid', 'paid'], sell: ['sold', 'sold'],
    build: ['built', 'built'], win: ['won', 'won'], keep: ['kept', 'kept'], hold: ['held', 'held'], sing: ['sang', 'sung'], become: ['became', 'become'], bring: ['brought', 'brought'],
    mean: ['meant', 'meant'], rise: ['rose', 'risen'], lie: ['lay', 'lain'], catch: ['caught', 'caught'], hide: ['hid', 'hidden'], lead: ['led', 'led'],
    show: ['showed', 'shown'], understand: ['understood', 'understood'], let: ['let', 'let'], choose: ['chose', 'chosen'], wake: ['woke', 'woken']
  };
  var IKIZ = /^(stop|plan|drop|shop|chat|jog)$/;
  function ed(f) {
    if (/e$/.test(f)) return f + 'd';
    if (/[^aeiou]y$/.test(f)) return f.slice(0, -1) + 'ied';
    return IKIZ.test(f) ? f + f.slice(-1) + 'ed' : f + 'ed';
  }
  function v2(f) { return DISI[f] ? DISI[f][0] : ed(f); }
  function v3(f) { return DISI[f] ? DISI[f][1] : ed(f); }

  /* Perfect yapıda ’s = has, ’ve = have. Boşluğa kısaltmayla başlayan cevap da kabul edilir. */
  function acik(q, yazilan) {
    var y = String(yazilan).trim();
    if (q.zaman === 'perfect' || q.zaman === 'perfectSurer') y = y.replace(/^['’‘`´]s\b/i, 'has');
    return y.replace(/['’‘`´]ve\b/gi, ' have');
  }
  function esit(q, yazilan) { return esitEski(q, acik(q, yazilan)); }

  function tani(q, yazilan) {
    var YENI = { durum: durum, gecmis: gecmis, gecmisSurer: gecmisSurer, perfect: perfect, perfectSurer: perfectSurer };
    if (!q.kok || !YENI[q.zaman]) return taniEski(q, yazilan);
    var y = D.duzle(acik(q, yazilan)), h = D.duzle(q.cevap[0]);
    if (!y) return '';
    if (q.tani && q.tani[y]) return q.tani[y];
    var k = q.kok, yk = y.split(' '), hk = h.split(' ');
    var a = {
      y: y, h: h, k: k, hk: hk, v2: v2(k), v3: v3(k), ing: D.ing(k), es: D.ekS(k),
      var: function (w) { return yk.indexOf(w) > -1; },
      be: yk.filter(function (w) { return /^(am|is|are)$/.test(w); })[0],
      was: yk.filter(function (w) { return /^(was|were)$/.test(w); })[0],
      hv: yk.filter(function (w) { return /^(have|has)$/.test(w); })[0],
      hhv: hk.filter(function (w) { return /^(have|has)$/.test(w); })[0],
      hwas: hk.filter(function (w) { return /^(was|were)$/.test(w); })[0],
      ingVar: yk.some(function (w) { return /ing$/.test(w) && w.length > 4; })
    };
    if (yk.slice().sort().join() === hk.slice().sort().join()) return 'Kelimelerin hepsi doğru, sıra farklı. Soruda yardımcı fiil öznenin önüne geçer.';
    if (h.indexOf('not') > -1 && !a.var('not') && !a.var('never')) return 'Burada olumsuz bir anlam var. {not} eksik kalmış.';
    return YENI[q.zaman](a, q, yazilan) || (yakin(y, h) ? 'Çok yakın. Yalnızca yazımda küçük bir fark var.' : '');
  }
  function yakin(y, h) {
    /* Kelime sayısı aynı ve yalnızca bir kelimede en çok iki harf farkı */
    var a = y.split(' '), b = h.split(' '), f = 0, i;
    if (a.length !== b.length) return false;
    for (i = 0; i < a.length; i++) if (a[i] !== b[i]) { f += 1; if (Math.abs(a[i].length - b[i].length) > 2 || a[i].slice(0, 2) !== b[i].slice(0, 2)) return false; }
    return f === 1;
  }

  function durum(a, q, yazilan) {
    if (a.ingVar) return '{' + a.k + '} burada bir eylemi değil, bir durumu anlatıyor. Durum fiili şu an için bile normalde {-ing} almaz.';
    if (a.hk.indexOf('do') > -1 || a.hk.indexOf('does') > -1) {
      if (!a.var('do') && !a.var('does')) return 'Yalın fiilin sorusunu ve olumsuzunu {do/does} kurar.';
      if (a.var(a.es) && a.es !== a.k) return '{-s} bilgisi {do/does} üzerinde kalır. Fiil yalın: {' + a.k + '}.';
    }
    var g = {}, x;
    for (x in q) g[x] = q[x];
    g.zaman = 'genis';
    return taniEski(g, yazilan);
  }

  function gecmis(a, q, yazilan) {
    if (a.k === 'be') {
      if (a.var('did') || a.var('do') || a.var('does')) return '{be} fiili {did} istemez. Geçmişte soruyu ve olumsuzu {was/were} kendisi kurar.';
      if (a.be) return 'Durum geçmişte kalmış. {am/is/are} yerine {was/were} gelir.';
      if (a.was && a.hwas && a.was !== a.hwas) return 'Zaman doğru. Bu özneye uyan biçim {' + a.hwas + '}.';
      return '';
    }
    if (a.hk.indexOf('did') < 0) {
      if (a.was) return '{was/were} ile yalın fiil yan yana gelmez. Geçmiş bilgisini fiilin kendisi taşır: {' + a.h + '}.';
      if (a.hv) return 'Zaman bitmiş ve belli. Bu yüzden {have/has} gerekmez: {' + a.h + '}.';
      if (a.y === a.v3 && a.v3 !== a.v2) return '{' + a.v3 + '} üçüncü biçim, yanında {have/has} ister. Tek başına ikinci biçim gelir: {' + a.v2 + '}.';
      if (DISI[a.k] && /ed$/.test(a.y) && a.y.slice(0, 2) === a.k.slice(0, 2)) return 'Mantık doğru: çoğu fiil {-ed} alır. Bu fiil kural dışı: {' + a.k + '} → {' + a.v2 + '}.';
      return taniEski(q, yazilan);
    }
    if (a.var('did') && a.var(a.v2) && a.v2 !== a.k) return 'Geçmiş bilgisini {did} zaten taşıyor. Fiil yalın kalır: {' + a.k + '}.';
    if (a.var('do') || a.var('does')) return 'Olay geçmişte. {do/does} yerine {did} gelir.';
    if (a.was || a.be) return 'Burada bir eylem fiili var. Geçmişte soruyu ve olumsuzu {did} kurar, fiil yalın kalır.';
    if (a.hv) return 'Zaman bitmiş ve belli. Soruyu ve olumsuzu burada {did} kurar.';
    if (!a.var('did')) return 'Geçmişte soruyu ve olumsuzu {did} kurar. Fiil yanında yalın kalır: {' + a.k + '}.';
    return '';
  }

  function gecmisSurer(a) {
    if (a.var('did')) return 'Süren işte soru ve olumsuz {did} ile değil, {was/were} ile kurulur.';
    if (a.be) return 'Yapının {-ing} mantığı doğru, ama o an geçmişte kaldı: {am/is/are} yerine {was/were}.';
    if (a.ingVar && !a.was) return '{-ing} tamam, ama {was/were} eksik. Bu parça hem kişiyi hem geçmişi taşır.';
    if (a.was && !a.ingVar) return '{' + a.was + '} tamam. Fiil de {-ing} almalı ki “sürüyordu” anlamı çıksın: {' + a.ing + '}.';
    if (a.was && a.hwas && a.was !== a.hwas) return 'Yapı doğru. Bu özneye uyan parça {' + a.hwas + '}.';
    if (a.was && !a.var(a.ing)) return 'Yapı doğru, yazımda küçük bir fark var: {' + a.ing + '}.';
    if (a.var(a.v2)) return '{' + a.v2 + '} işin bütününü, olup bittiğini anlatır. Burada iş o anda sürüyordu.';
    if (a.var(a.k) || a.var(a.es)) return 'Bu biçim bugünkü düzeni anlatır. Burada geçmişte, belli bir anda süren iş var: {was/were} + {-ing}.';
    return '';
  }

  function perfect(a) {
    /* Yalnızca üçüncü biçimin istendiği boşluk */
    if (a.hk.length === 1) {
      if (a.y === a.v2 && a.v2 !== a.v3) return '{' + a.v2 + '} ikinci biçim. {have/has} yanında üçüncü biçim gelir: {' + a.v3 + '}.';
      if (a.y === a.k || a.y === a.es || a.y === a.ing) return '{have/has} yanında fiilin üçüncü biçimi gerekir: {' + a.v3 + '}.';
      if (DISI[a.k] && /ed$/.test(a.y)) return 'Mantık doğru: çoğu fiil {-ed} alır. Bu fiil kural dışı: {' + a.k + '}, {' + a.v2 + '}, {' + a.v3 + '}.';
      return '';
    }
    if (a.var('been') && a.ingVar) return 'Bu biçim işin süresine ve kendisine bakar. Burada önemli olan sonuç, sayı ya da deneyim: {' + a.hhv + '} + {' + a.v3 + '}.';
    if (a.var('did')) return 'Dönem henüz kapanmadı ya da sonucu burada. Bu yüzden soru ve olumsuzu {have/has} kurar.';
    if (a.hv && a.hhv && a.hv !== a.hhv) return a.var(a.v3) ? 'Yapı doğru. Bu özneye uyan parça {' + a.hhv + '}.' : 'Bu özneye {' + a.hhv + '} uyar. Fiilin de üçüncü biçimi gerekir: {' + a.v3 + '}.';
    if (a.hv && a.var(a.v2) && a.v2 !== a.v3) return '{' + a.v2 + '} ikinci biçim. {' + a.hv + '} yanında üçüncü biçim gelir: {' + a.v3 + '}.';
    if (a.hv && a.ingVar) return '{' + a.hv + '} yanında {-ing} değil, fiilin üçüncü biçimi gelir: {' + a.v3 + '}.';
    if (a.hv && !a.var(a.v3) && (a.var(a.k) || a.var(a.es))) return '{' + a.hv + '} tamam. Yanında fiilin üçüncü biçimi gerekir: {' + a.v3 + '}.';
    if (a.be || a.was) return 'Burada yardımcı fiil {am/is/are} değil, {have/has}: {' + a.hhv + ' ' + a.v3 + '}.';
    if (!a.hv && (a.var(a.v2) || a.var(a.v3))) return 'Fiili geçmişe taşıdın. Olayı bugüne bağlayan parça ise {' + a.hhv + '}; o eksik kalmış.';
    if (!a.hv) return 'Bu biçim yalnızca bugünü ya da genel düzeni anlatır. Geçmişi bugüne bağlamak için {have/has} + üçüncü biçim gerekir.';
    return '';
  }

  function perfectSurer(a) {
    if (a.hv && a.hhv && a.hv !== a.hhv && a.var('been') && a.ingVar) return 'Yapı doğru. Bu özneye uyan parça {' + a.hhv + '}.';
    if ((a.be || a.was) && a.ingVar && !a.var('been')) return 'Bu biçim yalnızca o anı gösterir, ne zamandır sürdüğünü söylemez. Süre için {have/has been} + {-ing} gerekir.';
    if ((a.be || a.was) && a.var('been')) return '{been} tamam. Önündeki parça {am/is/are} değil, {' + a.hhv + '}.';
    if (a.hv && a.ingVar && !a.var('been')) return '{' + a.hv + '} ile {-ing} arasında {been} gerekir.';
    if (a.var('been') && a.ingVar && !a.hv) return '{been} ve {-ing} tamam, ama {' + a.hhv + '} eksik.';
    if (a.hv && a.var('been') && !a.ingVar) return '{' + a.hv + ' been} tamam. Fiil de {-ing} almalı: {' + a.ing + '}.';
    if (a.hv && a.var('been') && !a.var(a.ing)) return 'Yapı doğru, yazımda küçük bir fark var: {' + a.ing + '}.';
    if (a.hv && a.var(a.v3)) return '{' + a.hv + ' ' + a.v3 + '} sonuca bakar. Burada işin kendisi ve ne kadar sürdüğü anlatılıyor: {been} + {-ing}.';
    if (a.var('did') || a.var(a.v2)) return 'Bu biçim bitmiş bir geçmişi anlatır. Burada iş bugüne kadar uzanıyor: {have/has been} + {-ing}.';
    if (a.var(a.k) || a.var(a.es)) return 'Bu biçim genel düzeni anlatır, ne zamandır sürdüğünü söylemez. Süre için {have/has been} + {-ing} gerekir.';
    return '';
  }

  /* ---------- Serbest üretim incelemesi ---------- */
  function bul(m, re) { var c = [], x; while ((x = re.exec(m))) { c.push(x[0].trim()); if (x[0] === '') re.lastIndex++; } return c; }
  var KOKLER = Object.keys(DISI), IKINCI = [], AYRI = {};
  KOKLER.forEach(function (f) {
    if (v2(f) !== f && f !== 'be') IKINCI.push(v2(f));
    if (v2(f) !== v3(f)) AYRI[v2(f)] = v3(f);
  });
  var OZNE = '(?:I|you|we|they|he|she|it|[A-Z][a-z]+)', DURUM = 'knowing|wanting|needing|believing|understanding|belonging|preferring|containing|consisting|realising|realizing|recognising|recognizing|remembering|supposing';
  /* "he go" uyarısı, önünde yardımcı fiil varsa ya da fiil read/put gibi geçmişte değişmiyorsa yanlış alarmdır. */
  var ONUNDE = /\b(?:did|didn't|does|has|have|had|will|would|can|could|should|must|may|might|let|make|makes|made|help|helped|see|saw|hear|heard)\s+$/i;

  function yanlisAlarm(uyari, m) {
    var x = uyari.match(/^\{((?:he|she|it) ([a-z]+))\}/i), i = -1, hepsi = true, bak;
    if (/^\{[^}]*\b(?:open|clean|close)\}: ya fiil/i.test(uyari)) return true; /* is open, is clean: sıfat */
    if (!x) return false;
    if (/^read$/i.test(x[2])) return true;
    bak = m.toLowerCase();
    while ((i = bak.indexOf(x[1].toLowerCase(), i + 1)) > -1) if (!ONUNDE.test(m.slice(0, i))) hepsi = false;
    return hepsi;
  }

  function incele(metin, tur) {
    var b = inceleEski(metin, tur === 'durum' ? 'ikisi' : tur), m = String(metin).replace(/[’‘`´]/g, '\'').replace(/İ/g, 'I').replace(/ı/g, 'i').replace(/\s+/g, ' '), u, gec, per;
    u = b.uyari.filter(function (x) { return !yanlisAlarm(x, m); });
    /* Öznesi "my old radio" gibi bir isim olan cümleler */
    if (!b.genel.length && (tur === 'genis' || tur === 'ikisi' || tur === 'durum')) b.genel = bul(m, /\b[a-z]+\s+(?:works|needs|wants|contains|belongs|means|knows|likes|keeps|helps|uses|makes|has|seems|smells|goes|opens|closes|comes|takes)\b/gi);
    if (tur === 'simdi' || tur === 'genis' || tur === 'ikisi') { b.uyari = u; return b; }
    bul(m, new RegExp('(?:\\b(?:am|is|are)|\'(?:m|re|s))\\s+(?:not\\s+)?(?:' + DURUM + ')\\b', 'gi')).slice(0, 2).forEach(function (x) { u.push('{' + x + '}: durum fiilleri normalde {-ing} almaz.'); });
    if (tur === 'durum') { b.uyari = u; return b; }

    bul(m, new RegExp('\\bdid(?:n\'t| not)?\\s+(?:(?:I|you|we|they|he|she|it|[A-Z][a-z]+)\\s+)?(?:' + IKINCI.concat('was', 'were').join('|') + ')\\b', 'g')).slice(0, 2).forEach(function (x) { u.push('{' + x + '}: geçmiş bilgisini {did} taşıyor, fiil yalın kalır.'); });
    bul(m, new RegExp('(?:\\b(?:have|has|haven\'t|hasn\'t)|\'ve)\\s+(?:(?:just|already|never|ever|not|also)\\s+)?(?:' + Object.keys(AYRI).join('|') + ')\\b', 'gi')).slice(0, 2).forEach(function (x) {
      var s = x.split(' ').pop().toLowerCase();
      u.push('{' + x + '}: {have/has} yanında üçüncü biçim gelir: {' + AYRI[s] + '}.');
    });
    bul(m, /\b(?:he|she|it)\s+(?:have|haven't)\b/gi).slice(0, 1).forEach(function (x) { if (!ONUNDE.test(m.slice(0, m.indexOf(x)))) u.push('{' + x + '}: {he/she/it} ile {has} gelir.'); });
    m.split(/[.!?]+/).forEach(function (c) {
      var p = c.match(/(?:\b(?:have|has|haven't|hasn't)|'ve)\s+(?:[a-z]+\s+)?[a-z]+(?:ed|en|ne|wn|nt|de|st|ld)\b/i);
      if (p && !/\bsince\b/i.test(c) && /\b(?:yesterday|ago|last (?:week|month|year|night|summer|weekend)|in (?:19|20)\d\d)\b/i.test(c)) u.push('{' + p[0].trim() + '}: aynı cümlede bitmiş bir zaman var. O zaman past simple gerekir.');
    });

    if (tur === 'gecmisSurer') { b.surer = bul(m, /\b(?:was|were|wasn't|weren't)\s+(?:not\s+)?(?:(?:still|just|also)\s+)?[a-z]{2,}ing\b/gi); b.genel = []; }
    else if (tur === 'perfectSurer') { b.surer = bul(m, /(?:\b(?:have|has|haven't|hasn't)|'ve|'s)\s+(?:not\s+)?(?:(?:just|also)\s+)?been\s+[a-z]{2,}ing\b/gi); b.genel = []; }
    else {
      gec = bul(m, new RegExp('\\b' + OZNE + '\\s+(?:(?:never|also|then|just|only|always|often)\\s+)?(?:' + IKINCI.concat('was', 'were', '[a-z]{2,}ed').join('|') + ')\\b', 'g')).filter(function (x) { return !/\b(need|feed|speed|indeed)$/i.test(x); });
      per = bul(m, /(?:\b(?:have|has|haven't|hasn't)|'ve|'s)\s+(?:(?:just|already|never|ever|not|also)\s+)?(?:been|done|gone|seen|had|made|taken|given|eaten|driven|written|bought|found|lost|broken|left|met|read|heard|[a-z]{2,}ed)\b/gi);
      if (gec.length || per.length) b.genel = [];
      if (gec.length) u.unshift('Geçmiş biçimlerin: {' + gec.slice(0, 5).join('}, {') + '}. Hepsi bitmiş bir olayı mı anlatıyor?');
      if (per.length) u.unshift('Bugüne bağladıkların: {' + per.slice(0, 5).join('}, {') + '}. Dönem ya da sonuç hâlâ geçerli mi?');
    }
    b.uyari = u;
    return b;
  }

  D.esit = esit;
  D.tani = tani;
  D.incele = incele;
  D.v2 = v2;
  D.v3 = v3;
})();
