/* Rastgele test motoru: hazır sorular ile o an üretilen soruları ünite ünite karıştırır; kelime sorusu üretir. */
(function () {
  'use strict';
  var T = window.Temas, R = T.rastgele;
  var ZAMANLAR = ['genis', 'simdi', 'gecmis', 'gelecek'];

  function ozet(s) { var h = 0, i; for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

  function uretilmis(no) {
    var u = T.veri.uniteler[no], q = R.sec(u.uret)();
    q.uretilen = true;
    q.unite = no;
    q.id = 'u' + ('00' + no).slice(-3) + ':g' + ozet(q.tur + q.cumle + (q.fiil || ''));
    return q;
  }
  /* Serbest üretim dışındaki hazır sorular */
  function hazir(no) {
    var u = T.veri.uniteler[no];
    return u.havuz.concat(u.normal, u.orta).filter(function (q) { return q.tur !== 'uret'; });
  }

  function cumleCoz(metin) {
    var m = metin.match(/\[([^|\]]+)\|([^\]]+)\]/), y = metin.match(/\*([^*]+)\*/);
    return { bicim: m[1], yalin: m[2], duz: metin.replace(m[0], m[1]), bosluklu: metin.replace(m[0], '___'), yildiz: y ? y[1] : null, yildizBosluk: y ? metin.replace(y[0], '___').replace(m[0], m[1]) : null };
  }

  function neden(z, c) {
    if (z === 'genis') return c.yalin === 'be' ? 'Genel bir bilgi. {be} fiili özneye göre {am, is, are} olur.' : 'Genel düzen. ' + (c.bicim === c.yalin ? 'Bu özneyle fiil yalın kalır.' : '{he/she/it}: {' + c.yalin + '} → {' + c.bicim + '}.');
    if (z === 'simdi') return 'Şu sıralar sürüyor: {am/is/are} + {' + T.dil.ing(c.yalin) + '}.';
    if (z === 'gecmis') return 'Olup bitti: {' + c.yalin + '} → {' + c.bicim + '}. ' + (/ed$/.test(c.bicim) ? 'Düzenli fiil, {-ed} alır.' : 'Kural dışı bir fiil.');
    return 'Henüz olmadı: {will} + yalın fiil.';
  }

  /* zaman verilmezse rastgele seçilir. gizli: fiil verilmez, kelime Türkçesinden hatırlanır. */
  function kelimeSorusu(w, zaman, gizli) {
    var z = zaman || R.sec(ZAMANLAR), c = cumleCoz(w.cumle[z][0]);
    if (gizli === undefined) gizli = R.tam(3) === 0;
    var q = { id: 'k:' + w.id, tur: 'yaz', kelime: true, zaman: z, tr: w.cumle[z][1], kelimeId: w.id };
    if (gizli && c.yildiz) {
      q.cumle = c.yildizBosluk; q.cevap = [c.yildiz]; q.gizli = true; q.neden = '{' + c.yildiz + '}: ' + w.tr + '.'; q.zamanDis = true;
    } else {
      q.cumle = c.bosluklu; q.cevap = [c.bicim]; q.kok = c.yalin; q.gizli = gizli; q.neden = neden(z, c);
    }
    return q;
  }

  /* n soru. Ardışık sorular olabildiğince farklı kaynaktan gelir (harmanlanmış çalışma). */
  function kur(sec) {
    var kaynak = sec.uniteler.slice(), liste = [], gorulen = {}, sira = [], deneme = 0, k, q, a;
    if (sec.kelime) kaynak.push('k');
    while (liste.length < sec.n && deneme++ < 600) {
      if (!sira.length) {
        sira = R.karistir(kaynak);
        if (sira.length > 1 && sira[0] === k) sira.push(sira.shift());
      }
      k = sira.shift();
      if (k === 'k') q = kelimeSorusu(R.sec(sec.kelimeler || T.veri.kelimeler));
      else q = R.tam(2) ? uretilmis(k) : R.sec(hazir(k));
      a = q.kelime ? q.id : (q.cumle || '') + q.tr;
      if (gorulen[a]) { sira.unshift(k); continue; }
      gorulen[a] = true;
      liste.push(q);
    }
    return liste;
  }

  T.karisim = { ZAMANLAR: ZAMANLAR, uretilmis: uretilmis, hazir: hazir, cumleCoz: cumleCoz, kelimeSorusu: kelimeSorusu, kur: kur };
})();
