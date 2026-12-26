/* dil.js ve dil-gecmis.js için ek (11–20. üniteler): past perfect, used to, have got, ayarlanmış plan, tarife ve going to.
   Yeni zaman değerleri: pastPerfect, pastPerfectSurer, usedTo, sahip, plan, tarife, goingTo.
   Burada tanınmayan her şey önceki dosyalara bırakılır. */
(function () {
  'use strict';
  var D = window.Temas.dil, esitOnce = D.esit, taniOnce = D.tani, inceleOnce = D.incele, ingOnce = D.ing;

  /* dil.js listesinde olmayan, ünsüzü ikizlenen fiiller */
  var IKIZ = /^(set|prefer|travel|drop|hug|rub|step|control|cancel|admit|refer|occur|permit|fit|rob|wrap)$/;
  function ing(f) { return IKIZ.test(f) ? f + f.slice(-1) + 'ing' : ingOnce(f); }

  function acik(q, yazilan) {
    var y = String(yazilan).trim();
    if (q.zaman === 'pastPerfect' || q.zaman === 'pastPerfectSurer') y = y.replace(/['’‘`´]d\b/gi, ' had');
    if (q.zaman === 'sahip') y = y.replace(/^['’‘`´]s\b/i, 'has').replace(/['’‘`´]ve\b/gi, ' have');
    return y;
  }
  function esit(q, yazilan) { return esitOnce(q, acik(q, yazilan)); }

  var YENI = { pastPerfect: pastPerfect, pastPerfectSurer: pastPerfectSurer, usedTo: usedTo, sahip: sahip, plan: plan, tarife: tarife, goingTo: goingTo };
  function tani(q, yazilan) {
    var m;
    if (!q.kok || !YENI[q.zaman]) {
      m = taniOnce(q, yazilan);
      return q.kok && ing(q.kok) !== ingOnce(q.kok) ? m.split('{' + ingOnce(q.kok) + '}').join('{' + ing(q.kok) + '}') : m;
    }
    var y = D.duzle(acik(q, yazilan)), h = D.duzle(q.cevap[0]);
    if (!y) return '';
    if (q.tani && q.tani[y]) return q.tani[y];
    var k = q.kok, yk = y.split(' '), hk = h.split(' ');
    function ilk(re, l) { return l.filter(function (w) { return re.test(w); })[0]; }
    var a = {
      y: y, h: h, k: k, hk: hk, v2: D.v2(k), v3: D.v3(k), ing: ing(k), es: D.ekS(k),
      var: function (w) { return yk.indexOf(w) > -1; }, hvar: function (w) { return hk.indexOf(w) > -1; },
      be: ilk(/^(am|is|are)$/, yk), hbe: ilk(/^(am|is|are|was|were)$/, hk), was: ilk(/^(was|were)$/, yk), hv: ilk(/^(have|has)$/, yk), hhv: ilk(/^(have|has)$/, hk),
      did: yk.indexOf('did') > -1, dodo: ilk(/^(do|does)$/, yk),
      ingVar: yk.some(function (w) { return /ing$/.test(w) && w.length > 4 && w !== 'going'; })
    };
    if (yk.slice().sort().join() === hk.slice().sort().join()) return 'Kelimelerin hepsi doğru, sıra farklı. ' + (/^(already|never|just|always)$/.test(ilk(/^(already|never|just|always)$/, hk) || '') ? '{' + ilk(/^(already|never|just|always)$/, hk) + '} yardımcı fiilden sonra gelir.' : 'Soruda yardımcı fiil öznenin önüne geçer.');
    if (a.hvar('not') && !a.var('not') && !a.var('never')) return 'Burada olumsuz bir anlam var. {not} eksik kalmış.';
    if (!a.hvar('not') && a.var('not')) return 'Burada anlam olumlu. {not} fazla.';
    return YENI[q.zaman](a, q) || (yakin(y, h) ? 'Çok yakın. Yalnızca yazımda küçük bir fark var.' : '');
  }
  function yakin(y, h) {
    var a = y.split(' '), b = h.split(' '), f = 0, i;
    if (a.length !== b.length) return false;
    for (i = 0; i < a.length; i++) if (a[i] !== b[i]) { f += 1; if (Math.abs(a[i].length - b[i].length) > 2 || a[i].slice(0, 2) !== b[i].slice(0, 2)) return false; }
    return f === 1;
  }

  function pastPerfect(a) {
    if (a.var('been') && a.ingVar) return 'Bu biçim işin süresine bakar. Burada önemli olan, işin o andan önce tamamlanmış olması: {had ' + a.v3 + '}.';
    if (a.hv) return 'Anlattığın an geçmişte kaldı. {' + a.hv + '} bugüne bağlar; geçmişteki bir andan öncesi için {had} gerekir.';
    if (a.did) return 'Geçmişteki bir andan daha öncesine bakıyorsun. Soruyu ve olumsuzu burada {had} kurar.';
    if (a.var('had') && a.var(a.v2) && a.v2 !== a.v3 && a.v2 !== 'had') return '{' + a.v2 + '} ikinci biçim. {had} yanında üçüncü biçim gelir: {' + a.v3 + '}.';
    if (a.var('had') && a.ingVar) return '{had} yanında {-ing} değil, fiilin üçüncü biçimi gelir: {' + a.v3 + '}.';
    if (a.var('had') && !a.var(a.v3)) return '{had} tamam. Yanında fiilin üçüncü biçimi gerekir: {' + a.v3 + '}.';
    if (a.was || a.be) return 'Burada yardımcı fiil {was/were} değil, {had}: {had ' + a.v3 + '}.';
    if (a.var(a.v2) || a.var(a.v3)) return 'Fiili geçmişe taşıdın. Bu işin **daha önce** olduğunu söyleyen parça ise {had}; o eksik kalmış.';
    if (a.var(a.k) || a.var(a.es)) return 'Bu biçim bugünü anlatır. Geçmişteki bir andan öncesi için {had} + üçüncü biçim gerekir.';
    return '';
  }

  function pastPerfectSurer(a) {
    if (a.hv && a.ingVar) return 'Süreyi doğru gördün. Ama anlattığın an geçmişte kaldı: {' + a.hv + '} yerine {had}.';
    if (a.was && a.ingVar && !a.var('been')) return 'Bu biçim yalnızca o anı gösterir, o ana kadar ne kadar sürdüğünü söylemez. Bunun için {had been} + {-ing} gerekir.';
    if (a.var('had') && a.ingVar && !a.var('been')) return '{had} ile {-ing} arasında {been} gerekir.';
    if (a.var('had') && a.var('been') && !a.ingVar) return '{had been} tamam. Fiil de {-ing} almalı: {' + a.ing + '}.';
    if (a.var('had') && a.var('been') && !a.var(a.ing)) return 'Yapı doğru, yazımda küçük bir fark var: {' + a.ing + '}.';
    if (a.var('been') && a.ingVar) return '{been} ve {-ing} tamam, ama {had} eksik.';
    if (a.var('had')) return '{had ' + a.v3 + '} sonuca bakar. Burada işin kendisi ve o ana kadar ne kadar sürdüğü anlatılıyor: {had been} + {-ing}.';
    if (a.did || a.var(a.v2)) return 'Bu biçim olayı tek başına anlatır. O ana kadar süren iş için {had been} + {-ing} gerekir.';
    return '';
  }

  function usedTo(a) {
    var used = a.var('used'), use = a.var('use'), hdid = a.hvar('did');
    if (used && a.ingVar) return '{used to} yanında fiil yalın kalır: {' + a.k + '}. {be used to} + {-ing} başka bir yapıdır: “-e alışkın olmak”.';
    if (hdid) {
      if (a.did && used) return 'Geçmiş bilgisini {did} taşıyor. Bu yüzden {used} yalın hâline döner: {use to}.';
      if (a.did && !use) return 'Eski alışkanlık anlamı için {did} yanında {use to} gerekir.';
      if (a.dodo) return 'Eski bir alışkanlık anlatılıyor. {do/does} yerine {did} gelir.';
      if (used || use) return 'Bu yapının soru ve olumsuzunu {did} kurar: {did ... use to}.';
      return '';
    }
    if ((a.be || a.was) && used) return '{am/is/are/was} burada fazla. “Eskiden yapardı” anlamını {used to} tek başına verir.';
    if (used && !a.var('to')) return '{used} yanında {to} gerekir: {used to ' + a.k + '}.';
    if (used && (a.var(a.v2) && a.v2 !== a.k || a.var(a.es) && a.es !== a.k)) return 'Geçmiş bilgisini {used} taşıyor. Fiil yalın kalır: {' + a.k + '}.';
    if (use) return 'Bu yapı yalnızca geçmiş için vardır: olumlu cümlede {used to}, sonunda {-d} ile.';
    if (a.did) return 'Olumlu cümlede {did} gerekmez: {used to ' + a.k + '}.';
    if (a.var(a.v2)) return '{' + a.v2 + '} geçmişi söyler ama “eskiden öyleydi, artık değil” anlamını tek başına taşımaz. Bunu {used to} verir.';
    if (a.var(a.k) || a.var(a.es)) return 'Bu biçim bugünü anlatır. Eskiden olup artık olmayan için {used to} gerekir.';
    return '';
  }

  function sahip(a) {
    if (a.ingVar) return '{have} burada “sahip olmak” demek. Bu anlamda durum fiilidir, {-ing} almaz.';
    if (a.hvar('had') || a.hvar('did')) {
      if (a.var('had') && a.var('got')) return 'Geçmişte {got} genellikle kullanılmaz. Yalnızca {had} yeter.';
      if (a.did && a.var('had')) return 'Geçmiş bilgisini {did} taşıyor. Fiil yalın kalır: {have}.';
      return 'Söz edilen zaman geçmişte. {have/has} yerine geçmiş biçim gerekir: {' + a.h + '}.';
    }
    if ((a.dodo || a.did) && a.var('got')) return 'İki yapı karışmış: ya {do/does ... have} ya da {have/has ... got}. İkisi birlikte gelmez.';
    if (a.dodo && a.var('has')) return '{-s} bilgisini {does} taşıyor. Fiil yalın kalır: {have}.';
    if (a.be) return '“Sahip olmak” için {am/is/are} gerekmez. {have} ya da {have got} yeter.';
    if (a.hv && a.hhv && a.hv !== a.hhv) return 'Bu özneye uyan biçim {' + a.hhv + '}.';
    if (a.dodo && a.hvar('do') !== a.var('do')) return 'Bu özneyle {' + (a.hvar('do') ? 'do' : 'does') + '} gelir.';
    if (a.var('got') && !a.hv) return '{got} tek başına yetmez, önünde {have/has} ister.';
    return '';
  }

  function plan(a) {
    if (a.var('will')) return '{will} çoğunlukla o anda verilen kararlar içindir. Burada plan önceden ayarlanmış: {am/is/are} + {-ing}.';
    if (a.dodo) return 'Ayarlanmış kişisel planın sorusunu ve olumsuzunu {do/does} değil, {am/is/are} kurar.';
    if (a.be && a.hbe && a.be !== a.hbe && (a.ingVar || a.var('going'))) return 'Yapı doğru. Bu özneye uyan parça {' + a.hbe + '}.';
    if ((a.ingVar || a.var('going')) && !a.be) return '{-ing} tamam, ama {am/is/are} eksik.';
    if (a.be && !a.ingVar && !a.var('going')) return '{' + a.be + '} tamam. Fiil de {-ing} almalı: {' + a.ing + '}.';
    if (a.be && !a.var(a.ing)) return 'Yapı doğru, yazımda küçük bir fark var: {' + a.ing + '}.';
    if (a.y === a.k || a.y === a.es) return 'Yalın biçim gelecekte daha çok tarifeler için kullanılır. Kişisel, ayarlanmış plan {am/is/are} + {-ing} ister.';
    return '';
  }

  function tarife(a) {
    if (a.ingVar || a.be) return a.be && !a.ingVar ? '{am/is/are} ile yalın fiil yan yana gelmez. Tarifede fiil tek başına yeter.' : 'Tarife ve programlar sabittir. Bunlar için gelecekte bile yalın biçim kullanılır.';
    if (a.var('will')) return 'Saat tarifede yazılı. Bunun için {will} gerekmez, yalın biçim yeter.';
    if (a.var('does') && a.var(a.es)) return '{-s} bilgisini {does} taşıyor. Fiil yalın kalır: {' + a.k + '}.';
    if (a.var('do') && a.hvar('does')) return 'Özne {it} grubunda. {do} yerine {does} gerekir.';
    if (a.hvar('does') && !a.dodo) return 'Yalın biçimin sorusunu {does} kurar.';
    if (a.y === a.k && a.h === a.es) return 'Özne {it} grubunda. Fiil {-s} alır: {' + a.es + '}.';
    if (a.y === a.es && a.h === a.k) return '{-s} yalnızca {he/she/it} ile gelir.';
    return '';
  }

  function goingTo(a) {
    var g = a.var('going');
    if (a.var('gonna')) return '{gonna}, {going to} ifadesinin konuşma dilindeki söylenişidir. Yazarken {going to} yazılır.';
    if (a.var('will')) return '{will} çoğunlukla o anda verilen kararlar içindir. Burada karar önceden verilmiş ya da belirtisi ortada: {going to}.';
    if (a.hvar('was') || a.hvar('were')) {
      if (a.be) return 'Niyet geçmişte kaldı, iş de olmadı. {' + a.be + '} yerine {' + a.hbe + '} gelir.';
      if (a.was && a.was !== a.hbe) return 'Zaman doğru. Bu özneye uyan parça {' + a.hbe + '}.';
    } else {
      if (a.was) return 'Plan hâlâ geçerli. {was/were} yerine {am/is/are} gelir.';
      if (a.be && a.hbe && a.be !== a.hbe) return 'Yapı doğru. Bu özneye uyan parça {' + a.hbe + '}.';
    }
    if (g && !a.be && !a.was) return '{going to} tamam, ama önünde {' + (a.hvar('was') || a.hvar('were') ? 'was/were' : 'am/is/are') + '} eksik.';
    if (g && !a.var('to')) return '{going} ile fiil arasında {to} gerekir.';
    if (g && a.var(a.ing) && a.k !== 'go') return '{going to} yanında fiil yalın kalır: {' + a.k + '}.';
    if (g && a.es !== a.k && a.var(a.es)) return '{going to} yanında fiil yalın kalır, {-s} almaz: {' + a.k + '}.';
    if ((a.be || a.was) && a.ingVar) return 'Bu biçim ayarlanmış planlarda kullanılır. Burada verilmiş bir kararı ya da görünen belirtiyi {going to} ile söylüyoruz.';
    if (a.dodo) return 'Bu yapının sorusunu ve olumsuzunu {do/does} değil, {am/is/are} kurar.';
    if (a.be || a.was) return '{am/is/are} ile fiil arasında {going to} gerekir.';
    if (a.var(a.k) || a.var(a.es)) return 'Yalın biçim genel düzeni anlatır. Niyet ve belirti için {am/is/are going to} gerekir.';
    return '';
  }

  /* ---------- Serbest üretim incelemesi ---------- */
  var UC = '(?:been|done|gone|seen|had|made|taken|given|eaten|driven|written|bought|found|lost|broken|left|met|read|heard|known|forgotten|told|said|got|sold|slept|come|become|begun|spent|paid|put|cut|shut|flown|worn|fallen|stolen|[a-z]{2,}ed)';
  var GELECEK = /\b(?:tomorrow|tonight|next (?:week|month|year|summer|monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekend)|on (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)|this (?:evening|weekend|summer|friday|saturday|sunday)|at the weekend|in (?:january|february|march|april|may|june|july|august|september|october|november|december))\b/i;
  function bul(m, re) { var c = [], x; while ((x = re.exec(m))) { c.push(x[0].trim()); if (x[0] === '') re.lastIndex++; } return c; }
  function liste(l) { return '{' + l.slice(0, 5).join('}, {') + '}'; }

  function incele(metin, tur) {
    var m = String(metin).replace(/[’‘`´]/g, '\'').replace(/İ/g, 'I').replace(/ı/g, 'i').replace(/\s+/g, ' '), b, u, l, g;
    if (tur && tur !== 'pastPerfectSurer') return inceleOnce(metin, tur);
    b = inceleOnce(metin, tur ? 'gecmisSurer' : undefined);
    /* "Are you doing" bir soru: am/is/are öne geçmiş, eksik değil */
    u = b.uyari.filter(function (x) {
      var p = x.match(/^\{((?:I|you|we|they|he|she|it) [a-z]+ing)\}: burada/i);
      return !p || !new RegExp('\\b(?:am|is|are|was|were|isn\'t|aren\'t|been)\\s+' + p[1] + '\\b', 'i').test(m);
    });

    bul(m, /\bdid(?:n't| not)?\s+(?:[A-Za-z]+\s+)?used to\b/gi).slice(0, 1).forEach(function (x) { u.push('{' + x + '}: {did} yanında {use to} yazılır.'); });
    bul(m, /\b(?:am|is|are|was|were|'m|'re)\s+used to\s+(?:go|live|work|play|have|be|eat|drink|walk|like|read|watch|make|take)\b/gi).slice(0, 1).forEach(function (x) { u.push('{' + x + '}: “eskiden yapardım” için yalnızca {used to} yeter.'); });
    bul(m, new RegExp('(?:\\bhad|\\bhadn\'t|\'d)\\s+(?:(?:just|already|never|ever|not|also)\\s+)?(?:went|saw|did|ate|wrote|broke|drove|took|gave|knew|forgot|began|flew|wore|fell|spoke|swam|sang|rang|stole)\\b', 'gi')).slice(0, 2).forEach(function (x) { u.push('{' + x + '}: {had} yanında üçüncü biçim gelir.'); });
    bul(m, /(?:\b(?:am|is|are|was|were)|'(?:m|s|re))\s+(?:not\s+)?going\s+(?!to\b|out\b|home\b|on\b|back\b|away\b|there\b|up\b|down\b|well\b|by\b|with\b|for\b|on\b|shopping\b|swimming\b|in\b)[a-z]+/gi).slice(0, 1).forEach(function (x) { u.push('{' + x + '}: fiilden önce {to} eksik olabilir.'); });
    bul(m, /\bhad got\b(?!\s+(?:up|on|off|in|out|home|there|here|to|back|into|married|lost|ready|dressed|cold|dark|better|worse)\b)/gi).slice(0, 1).forEach(function (x) { u.push('{' + x + '}: sahip olmayı anlatıyorsan geçmişte yalnızca {had} yeter.'); });

    if (tur === 'pastPerfectSurer') { b.surer = bul(m, /(?:\bhad|\bhadn't|'d)\s+(?:not\s+)?(?:(?:just|also)\s+)?been\s+[a-z]{2,}ing\b/gi); b.uyari = u; return b; }

    /* "I had", "I used" gibi yardımcı parçaları geçmiş fiil listesinden çıkar */
    u = u.map(function (x) {
      if (x.indexOf('Geçmiş biçimlerin: ') !== 0) return x;
      g = bul(x, /\{[^}]+\}/g).map(function (p) { return p.slice(1, -1); }).filter(function (p) {
        if (/ used$/.test(p) && new RegExp('\\b' + p + ' to\\b').test(m)) return false;
        return !(/ had$/.test(p) && new RegExp('\\b' + p + '\\s+(?:(?:just|already|never|not|been)\\s+)?' + UC + '\\b', 'i').test(m));
      });
      return g.length ? 'Geçmiş biçimlerin: ' + liste(g) + '. Hepsi bitmiş bir olayı mı anlatıyor?' : null;
    }).filter(Boolean);

    /* going to: "sürüyor" listesinden çıkar, ayrı söyle */
    l = bul(m, /(?:\b(?:am|is|are|isn't|aren't|was|were|wasn't|weren't)|'(?:m|s|re))\s+(?:not\s+)?going to\s+(?!(?:a|an|the|my|your|his|her|our|their|this|that|work|bed|school)\b)[a-z]+\b/gi);
    b.surer = b.surer.filter(function (x) { return !(/going$/i.test(x) && new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' to [a-z]', 'i').test(m)); });
    if (l.length) u.unshift('Niyetlerin ve tahminlerin: ' + liste(l) + '. Karar önceden mi verildi, belirtisi ortada mı?');
    /* Yanında gelecek zaman olan am/is/are + -ing bir plandır */
    g = [];
    b.surer = b.surer.filter(function (x) {
      var c = m.split(/[.!?]+/).filter(function (s) { return s.indexOf(x) > -1; })[0] || '';
      if (GELECEK.test(c)) { g.push(x); return false; }
      return true;
    });
    if (g.length) u.unshift('Ayarlanmış planların: ' + liste(g) + '. Her birinin zamanı ya da kişisi belli mi?');
    l = bul(m, new RegExp('(?:\\bhad|\\bhadn\'t|\'d)\\s+(?:(?:just|already|never|not|also)\\s+)?(?:been\\s+[a-z]+ing|' + UC + ')\\b', 'gi'));
    if (l.length) u.unshift('Daha öncesine gidenler: ' + liste(l) + '. Anlattığın andan önce mi oldular?');
    l = bul(m, /\b(?:used to|use to)\s+[a-z]+\b/gi);
    if (l.length) u.unshift('Eskiden olanlar: ' + liste(l) + '. Bugün artık öyle değil, değil mi?');
    b.uyari = u;
    return b;
  }

  D.ing = ing;
  D.esit = esit;
  D.tani = tani;
  D.incele = incele;
})();
