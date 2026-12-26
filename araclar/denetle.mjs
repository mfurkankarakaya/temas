// Veri denetimi. Çalıştırma: node araclar/denetle.mjs
// Her ünitenin, sorunun ve kelimenin eksiksiz ve tutarlı olduğunu denetler; soru üreticilerini de dener.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const kok = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const hatalar = [];
const hata = (yer, m) => hatalar.push(`${yer}: ${m}`);
const win = { localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, addEventListener() {} };
const ortam = vm.createContext({ window: win, document: { addEventListener() {}, documentElement: { classList: { toggle() {} }, setAttribute() {} } }, location: { hash: '' }, console });
const html = fs.readFileSync(path.join(kok, 'index.html'), 'utf8');
const dosyalar = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
for (const d of dosyalar) vm.runInContext(fs.readFileSync(path.join(kok, d), 'utf8'), ortam, { filename: d });
for (const d of fs.readdirSync(path.join(kok, 'veri'))) if (!dosyalar.includes('veri/' + d)) hata('index.html', `veri/${d} yüklenmiyor`);
const T = win.Temas;

// Harita
const nolar = T.veri.harita.flatMap((b) => b.uniteler.map((u) => u[0]));
if (nolar.length !== 145 || nolar.some((n, i) => n !== i + 1)) hata('harita', '1-145 sırası bozuk');

// Sorular
const TURLER = ['sec', 'yaz', 'diz', 'uret'], idler = new Set();
function soru(q, yer) {
  if (!TURLER.includes(q.tur)) return hata(yer, 'bilinmeyen tür ' + q.tur);
  if (q.tur !== 'uret' && (!q.tr || !q.neden)) hata(yer, 'tr veya neden eksik');
  if (/(^|[^\\])'/.test([q.tr, q.neden, q.durum, q.gunluk, q.kariyer].join(' '))) hata(yer, 'düz kesme işareti');
  const govde = [q.cumle || '', ...(q.diyalog || []).map((d) => d[1])].join(' ');
  if ((q.tur === 'yaz' || (q.tur === 'sec' && !q.secenekTr)) && (govde.match(/___/g) || []).length !== 1) hata(yer, 'tam bir boşluk olmalı');
  if (q.tur === 'sec') {
    const m = q.secenek.map((s, i) => (i ? s[0] : s));
    if (m.length < 3) hata(yer, 'en az 3 seçenek gerekir');
    if (new Set(m.map((x) => (q.secenekTr ? x : T.dil.duzle(x)))).size !== m.length) hata(yer, 'aynı seçenek iki kez: ' + m.join(' | '));
    if (q.secenek.slice(1).some((s) => !Array.isArray(s) || !s[1])) hata(yer, 'çeldiricinin nedeni eksik');
  }
  if (q.tur === 'yaz') {
    if (!q.kok) hata(yer, 'kok eksik');
    if (!q.cevap.every((c) => T.dil.esit(q, c))) hata(yer, 'cevap kendisiyle eşleşmiyor');
  }
  if (q.tur === 'diz' && (q.sahte || []).some((s) => q.parca.includes(s))) hata(yer, 'sahte parça doğru parçayla aynı');
  if (q.tur === 'uret' && (!(q.durum || (q.gunluk && q.kariyer)) || !q.olcut || !q.ornek)) hata(yer, 'görev, ölçüt veya örnek eksik');
}
for (const [no, u] of Object.entries(T.veri.uniteler)) {
  for (const s of ['normal', 'orta', 'zor', 'havuz']) {
    if (!u[s] || !u[s].length) { hata('ünite ' + no, s + ' boş'); continue; }
    for (const q of u[s]) { if (idler.has(q.id)) hata(q.id, 'kimlik iki kez'); idler.add(q.id); soru(q, q.id); }
  }
  for (const k of u.ogren.kullanim) if (!k.gunluk?.length || !k.kariyer?.length) hata('ünite ' + no, 'iki bağlamda da örnek gerekir: ' + k.ad);
  for (const b of ['gunluk', 'kariyer']) {
    T.ayar.yaz('baglam', b);
    for (const [i, g] of u.uret.entries()) for (let n = 0; n < 300; n++) soru(g(), `ünite ${no} üretici ${i + 1}`);
  }
}

// Kelimeler: dört zaman zorunlu
const DESEN = { simdi: /^(am|is|are) \w+ing$/, gelecek: /^(will|am going to|is going to|are going to) \w+$/, genis: /^\w+$/, gecmis: /^\w+$/ };
for (const w of T.veri.kelimeler) {
  if (idler.has('k:' + w.id)) hata(w.id, 'kelime iki kez');
  idler.add('k:' + w.id);
  for (const z of T.karisim.ZAMANLAR) {
    const c = w.cumle[z], yer = w.id + ' ' + z;
    if (!c || !c[0] || !c[1]) { hata(yer, 'cümle veya çevirisi eksik'); continue; }
    if (!/\[[^|\]]+\|[^\]]+\]/.test(c[0])) { hata(yer, '[biçim|fiil] işareti eksik'); continue; }
    const p = T.karisim.cumleCoz(c[0]);
    if (!DESEN[z].test(p.bicim)) hata(yer, 'biçim zamana uymuyor: ' + p.bicim);
    if (z === 'genis' && ![p.yalin, T.dil.ekS(p.yalin), 'am', 'are'].includes(p.bicim)) hata(yer, 'geniş zaman biçimi: ' + p.bicim);
    if (z === 'simdi' && !p.bicim.endsWith(' ' + T.dil.ing(p.yalin))) hata(yer, '-ing yazımı: ' + p.bicim);
    if (z === 'gelecek' && !p.bicim.endsWith(' ' + p.yalin)) hata(yer, 'gelecekte fiil yalın olmalı: ' + p.bicim);
    if (!p.yildiz && p.yalin !== w.id) hata(yer, 'öğretilen kelime cümlede işaretli değil');
    for (const gizli of [true, false]) { const q = T.karisim.kelimeSorusu(w, z, gizli); if (!T.dil.esit(q, q.cevap[0])) hata(yer, 'soru cevabı eşleşmiyor'); }
  }
}

if (hatalar.length) { console.error(hatalar.join('\n') + `\n${hatalar.length} sorun bulundu.`); process.exit(1); }
console.log(`Tamam: 145 konu, ${Object.keys(T.veri.uniteler).length} ünite, ${idler.size - T.veri.kelimeler.length} hazır soru, ${T.veri.kelimeler.length} kelime.`);
