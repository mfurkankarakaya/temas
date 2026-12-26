/* 21. üniteden sonrası için ortak ek. zaman: 'kalip' olan yaz sorularında cevabı parça parça karşılaştırır ve eksik, fazla
   ya da biçimi farklı parçayı söyler. q.kural verilirse açıklamanın sonuna eklenir. Kural dışı fiil listesini de tamamlar. */
(function () {
  'use strict';
  var D = window.Temas.dil, esitOnce = D.esit, taniOnce = D.tani, inceleOnce = D.incele, v2Once = D.v2, v3Once = D.v3;
  var EK = {
    set: ['set', 'set'], lend: ['lent', 'lent'], travel: ['travelled', 'travelled'], cost: ['cost', 'cost'], hurt: ['hurt', 'hurt'], hit: ['hit', 'hit'], throw: ['threw', 'thrown'], steal: ['stole', 'stolen'],
    draw: ['drew', 'drawn'], blow: ['blew', 'blown'], light: ['lit', 'lit'], feed: ['fed', 'fed'], fight: ['fought', 'fought'], freeze: ['froze', 'frozen'], shake: ['shook', 'shaken'], shine: ['shone', 'shone'],
    shoot: ['shot', 'shot'], sink: ['sank', 'sunk'], spread: ['spread', 'spread'], stick: ['stuck', 'stuck'], sweep: ['swept', 'swept'], tear: ['tore', 'torn'], bite: ['bit', 'bitten'], bend: ['bent', 'bent'],
    beat: ['beat', 'beaten'], dig: ['dug', 'dug'], hang: ['hung', 'hung'], lay: ['laid', 'laid'], prefer: ['preferred', 'preferred'], admit: ['admitted', 'admitted'], refer: ['referred', 'referred'], step: ['stepped', 'stepped'],
    control: ['controlled', 'controlled'], occur: ['occurred', 'occurred'], permit: ['permitted', 'permitted'],
    fit: ['fitted', 'fitted'], rob: ['robbed', 'robbed'], hug: ['hugged', 'hugged'], rub: ['rubbed', 'rubbed'], cancel: ['cancelled', 'cancelled'], wrap: ['wrapped', 'wrapped'], pack: ['packed', 'packed'], bet: ['bet', 'bet'], deal: ['dealt', 'dealt'], seek: ['sought', 'sought']
  };
  function v2(f) { return EK[f] ? EK[f][0] : v2Once(f); }
  function v3(f) { return EK[f] ? EK[f][1] : v3Once(f); }

  /* ’d yalnızca kalıp sorularında açılır: beklenen cevap had ya da would içeriyorsa ona göre */
  function acik(q, yazilan) {
    var y = String(yazilan).trim(), h = ' ' + String(q.cevap[0]).toLowerCase() + ' ';
    if (q.zaman !== 'kalip') return y;
    y = y.replace(/['’‘`´]d\b/gi, / had /.test(h) ? ' had' : ' would').replace(/['’‘`´]ve\b/gi, ' have');
    return / has /.test(h) ? y.replace(/['’‘`´]s\b/i, ' has') : y;
  }
  function esit(q, yazilan) { return esitOnce(q, acik(q, yazilan)); }

  var YARDIMCI = /^(am|is|are|was|were|be|been|being|have|has|had|do|does|did|will|would|can|could|may|might|must|should|not|to|going|if|when|as|the|a|an|get|got)$/;
  function tani(q, yazilan) {
    if (q.zaman !== 'kalip') return taniOnce(q, yazilan);
    var y = D.duzle(acik(q, yazilan)), h = D.duzle(q.cevap[0]), k = q.kok, son = q.kural ? ' ' + q.kural : '';
    if (!y) return '';
    if (q.tani && q.tani[y]) return q.tani[y];
    if (/\b(?:wont|cant|couldnt|dont|doesnt|didnt|isnt|arent|wasnt|havent|hasnt|hadnt|mustnt|neednt|shouldnt|wouldnt)\b/.test(y)) return 'Kelimeler tanıdık, kesme işareti eksik: {' + q.cevap[0] + '}.';
    y = y.replace(/\bcannot\b/g, 'can not');
    h = h.replace(/\bcannot\b/g, 'can not');
    var yk = y.split(' '), hk = h.split(' '), bicim = {}, eksik, fazla, yf, hf;
    if (yk.slice().sort().join() === hk.slice().sort().join()) return 'Kelimelerin hepsi doğru, sıra farklı.' + son;
    bicim[k] = 'yalın biçim'; bicim[D.ekS(k)] = '{-s} almış biçim'; bicim[D.ing(k)] = '{-ing} biçimi'; bicim[v3(k)] = 'üçüncü biçim'; bicim[v2(k)] = v2(k) === v3(k) ? 'geçmiş biçim' : 'ikinci biçim';
    if (/ (?:have|has|had) | (?:have|has|had)$|^(?:have|has|had) /.test(' ' + h)) bicim[v3(k)] = 'üçüncü biçim';
    else bicim[k] = 'yalın biçim';
    function fark(a, b) { b = b.slice(); return a.filter(function (w) { var i = b.indexOf(w); if (i < 0) return true; b.splice(i, 1); return false; }); }
    eksik = fark(hk, yk); fazla = fark(yk, hk);
    if (eksik.indexOf('not') > -1 && yk.indexOf('never') < 0) return 'Burada olumsuz bir anlam var. {not} eksik kalmış.' + son;
    if (fazla.indexOf('not') > -1) return 'Burada anlam olumlu. {not} fazla.' + son;
    hf = eksik.filter(function (w) { return bicim[w]; })[0]; yf = fazla.filter(function (w) { return bicim[w]; })[0];
    if (hf && yf && eksik.length === 1 && fazla.length === 1) return 'Yapı tamam. Fiil burada {' + hf + '} olmalı (' + bicim[hf] + '); {' + yf + '} başka bir yapıya ait.' + son;
    eksik = eksik.filter(function (w) { return YARDIMCI.test(w) && w !== hf; }); fazla = fazla.filter(function (w) { return YARDIMCI.test(w) && w !== yf; });
    if (eksik.length && fazla.length) return '{' + fazla.join(' ') + '} yerine {' + eksik.join(' ') + '} gerekir.' + (hf && yf ? ' Fiil de {' + hf + '} olur.' : '') + son;
    if (eksik.length) return 'Eksik parça: {' + eksik.join(' ') + '}.' + (hf && yf ? ' Fiil de {' + hf + '} olur.' : '') + son;
    if (fazla.length) return '{' + fazla.join(' ') + '} burada fazla.' + (hf && yf ? ' Fiil de {' + hf + '} olur.' : '') + son;
    if (yk.length === hk.length && fark(hk, yk).length === 1 && fark(hk, yk)[0].slice(0, 2) === fark(yk, hk)[0].slice(0, 2)) return 'Çok yakın. Yalnızca yazımda küçük bir fark var.';
    return q.kural || '';
  }
  /* bring, sing, ring: sonundaki -ing ek değildir */
  function incele(metin, tur) {
    var b = inceleOnce(metin, tur);
    b.uyari = b.uyari.filter(function (x) { return !/^\{[^}]* (?:bring|sing|ring|swing|spring|string|thing|nothing|something|anything|everything)\}/i.test(x); });
    return b;
  }

  D.esit = esit;
  D.tani = tani;
  D.incele = incele;
  D.v2 = v2;
  D.v3 = v3;
})();
