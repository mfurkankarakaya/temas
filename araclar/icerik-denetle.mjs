// İçerik özdenetimi. Çalıştırma: node araclar/icerik-denetle.mjs [ilk ünite] [son ünite]
// denetle.mjs yapıyı, bu betik içeriği denetler: doğal dil, pedagojik çizgi, dört zaman, tek doğru cevap, eşit derinlik.
// HATA düzeltilmeden geçmez. ŞÜPHE ya düzeltilir ya da araştırılıp araclar/icerik-onay.mjs dosyasına gerekçesiyle yazılır.
// Betik bir ön elemedir: bulduğu cümleyi insan ya da kaynak taraması karara bağlar, bulamadığı cümle için güvence vermez.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ONAY, { SOZCUK } from './icerik-onay.mjs';

const burasi = path.dirname(fileURLToPath(import.meta.url)), kok = path.join(burasi, '..');
const ILK = +process.argv[2] || 1, SON = +process.argv[3] || 999;
const win = { localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, addEventListener() {} };
const ortam = vm.createContext({ window: win, document: { addEventListener() {}, documentElement: { classList: { toggle() {} }, setAttribute() {} } }, location: { hash: '' }, console });
for (const m of fs.readFileSync(path.join(kok, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)) vm.runInContext(fs.readFileSync(path.join(kok, m[1]), 'utf8'), ortam, { filename: m[1] });
const T = win.Temas, D = T.dil;
const hatalar = [], supheler = [], kullanilan = new Set();
const hata = (yer, m) => hatalar.push(`${yer}: ${m}`);
const suphe = (yer, kural, m) => { const a = `${yer} ${kural}`; if (ONAY[a]) kullanilan.add(a); else supheler.push(`${a}: ${m}`); };

/* ---------- 1. Yaşayan dil ---------- */
const KITABI_EN = [
  [/\bwhom\b/i, 'who'], [/\bshall\b(?! (?:we|I)\b)/i, 'will (shall yalnızca Shall I/we önerisinde doğal)'], [/\b(?:purchase|purchased|purchasing)\b/i, 'buy'], [/\bcommence/i, 'start'], [/\bwhilst\b/i, 'while'], [/\bupon\b/i, 'on'],
  [/\b(?:thus|hence|therefore|moreover|furthermore|nevertheless|notwithstanding)\b/i, 'so, also, but'], [/\breside[sd]?\b/i, 'live'], [/\b(?:obtain|acquire)/i, 'get'], [/\b(?:inquire|enquire)/i, 'ask'], [/\butili[sz]e/i, 'use'],
  [/\battempt(?:ed|ing|s)? to\b/i, 'try to'], [/\b(?:prior to|subsequent to)\b/i, 'before / after'], [/\bin order to\b/i, 'to'], [/\bhow do you do\b/i, 'Nice to meet you'], [/\bgood day\b/i, 'Hello'], [/\bI beg your pardon\b/i, 'Sorry?'],
  [/\bone (?:must|should|can|may)\b/i, 'you'], [/\bought to\b/i, 'should'], [/\b(?:gramophone|telegram|typewriter|chambermaid|housewife|stewardess|blackboard)\b/i, 'güncel karşılığı'], [/\braining cats and dogs\b/i, 'pouring'],
  [/\bI am fine,? thank you,? and you\b/i, 'I’m good, thanks. You?'], [/\bit is a pencil|this is a table\b/i, 'gerçek bir durum'], [/\bmay I\b/i, 'Can I / Could I (konu izin istemek değilse)'], [/\b(?:make|do) a (?:question|photo)\b/i, 'ask / take'], [/\bvery much (?:like|love)\b/i, 'really like']
];
const KITABI_TR = /\b(?:mevcuttur|bulunmaktadır|söz konusu|vasıtasıyla|akabinde|mütemadiyen|ifa et|icra et|teşkil|ihtiva|zikredilen|işbu|suretiyle|gerçekleştirmekte|tarafından gerçekleştir|[a-zçğıöşü]+m[ae]ktedir|[a-zçğıöşü]+m[ae]ktayım)\b/i;
const ADLAR = new Set('Ece Kerem Mina Deniz Nora Sam Ali Ankara İzmir Izmir Bursa Muğla Rize Kars Van Muş Mardin Bodrum Paris Rome London Athens Germany Turkish English French Spanish Türkiye Mona Lisa Olympic Games Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December'.split(' '));
const SIK = new Set(fs.readFileSync(path.join(burasi, 'sik-sozcukler.txt'), 'utf8').split('\n').slice(1).join(' ').split(' '));
const TANIDIK = new Set(SOZCUK.split(' '));
const sik = (w) => SIK.has(w) || [/s$/, /es$/, /ed$/, /d$/, /ing$/, /er$/, /est$/, /ly$/].some((e) => e.test(w) && (SIK.has(w.replace(e, '')) || SIK.has(w.replace(e, '') + 'e') || SIK.has(w.replace(e, '').replace(/(.)\1$/, '$1')))) || (/i(?:es|ed|er|est)$/.test(w) && SIK.has(w.replace(/i(?:es|ed|er|est)$/, 'y')));
/* Konuşmada kısaltılması beklenen ikililer. Cümle sonundaki "Yes, it is." ve vurgulu cevaplar ayrık. */
const ACIK = /\b(?:I am|you are|we are|they are|it is|that is|he is|she is|do not|does not|did not|is not|are not|was not|cannot|can not|will not|have not|has not|I will|let us)\b(?! *[.,?!]|$)/;

function dil(yer, metin, konusma) {
  if (!metin) return;
  for (const [re, o] of KITABI_EN) if (re.test(metin)) suphe(yer, 'kitabi', `“${metin.match(re)[0]}” → ${o} | ${metin}`);
  if (konusma && ACIK.test(metin)) suphe(yer, 'kisaltma', `“${metin.match(ACIK)[0]}” konuşmada kısaltılır | ${metin}`);
  const seyrek = metin.replace(/n[’']t\b|[’']\w+/g, ' ').split(/[^A-Za-zÇĞİÖŞÜçğıöşüé]+/).filter((w) => w.length > 2 && !ADLAR.has(w) && !sik(w.toLowerCase()) && !TANIDIK.has(w.toLowerCase()));
  if (seyrek.length) suphe(yer, 'seyrek', `${seyrek.join(', ')} | ${metin}`);
}

/* ---------- 2. Pedagojik çizgi ---------- */
const YARGI = /(?:^|[\s“(])(?:yanlış|hatalı|bilemedin|maalesef|dikkatsiz|saçma|başarısız|kötü cevap)(?=[\s.,!”)]|$)/i;
const SINAV = /aşağıdakilerden|hangisi doğrudur|boşluğ[ua] (?:doldur|uygun)|şıkk|YDS|YÖKDİL|KPSS|ezberle/i;
function geriBildirim(yer, metin) {
  if (YARGI.test(metin)) hata(yer, 'yargılayan geri bildirim: ' + metin);
  if (/!$/.test(metin) && /değil|olmaz/.test(metin)) suphe(yer, 'ton', 'sert bitiş: ' + metin);
}
const DESEN = {
  normal: { sayi: 8, ipucu: 2, turler: ['sec', 'yaz', 'diz'] },
  orta: { sayi: 7, ipucu: 1, turler: ['sec', 'yaz', 'diz', 'uret'] },
  zor: { sayi: 4, ipucu: 0, turler: ['uret'] }
};
function storch(no, u) {
  const yer = 'u' + String(no).padStart(3, '0');
  for (const [ad, d] of Object.entries(DESEN)) {
    const s = u[ad];
    if (s.length < d.sayi && no > 3) hata(yer, `${ad}: ${s.length} soru, beklenen ${d.sayi}`);
    for (const q of s) {
      if (!d.turler.includes(q.tur)) hata(q.id, `${ad} turunda ${q.tur} türü etkileşim desenine uymuyor`);
      if (!(q.durum || (q.gunluk && q.kariyer))) hata(q.id, 'iletişim durumu yok');
      if (SINAV.test([q.durum, q.gunluk, q.kariyer].join(' '))) hata(q.id, 'sınav dili');
      if (q.tur !== 'uret' && (q.ipucu || []).length < d.ipucu) hata(q.id, `${ad}: ${d.ipucu} ipucu beklenir`);
      if (ad === 'zor' && (q.secenek || q.parca || q.cevap)) hata(q.id, 'özerk üretimde hazır seçenek olmaz');
      if (q.tur === 'uret') {
        if (q.olcut.length < 3) hata(q.id, 'öz değerlendirme için üç ölçüt beklenir');
        const n = D.incele(q.ornek, q.kontrol).cumle;
        if (n < (q.enAz || 1)) hata(q.id, `örnek ${n} cümle, istenen ${q.enAz}`);
      }
    }
  }
  if (!u.normal.some((q) => q.dinle)) hata(yer, 'normal: dinleme yok');
  if (u.orta.filter((q) => q.diyalog).length < 4) hata(yer, 'orta: karşılıklı konuşma az');
  if (!u.orta.some((q) => q.tur === 'uret')) hata(yer, 'orta: birlikte üretim yok');
  if (no > 3 && !u.orta.some((q) => q.secenekTr && q.diyalog)) hata(yer, 'orta: iki görüşün tartışıldığı soru yok');
  if (!u.zor.some((q) => q.gunluk && q.kariyer)) hata(yer, 'zor: günlük/kariyer çifti yok');
  if (!u.zor.some((q) => /avla|gerçek/i.test(q.durum || ''))) suphe(yer, 'gercek', 'zor: gerçek İngilizceye götüren görev yok');
}

/* ---------- 3. Durum fiilleri ve dört zaman ---------- */
const DURUM = 'know want need like love hate prefer believe understand remember mean belong contain consist seem own depend deserve hear see smell taste think feel look have be include weigh matter agree suppose realise realize recognise recognize cost involve lack doubt wish fit suit'.split(' ');
const DURUM_ING = new RegExp('\\b(?:am|is|are|was|were|be|been|[’\'](?:m|re|s))\\s+(?:not\\s+|always\\s+|just\\s+)?(' + DURUM.map((f) => D.ing(f)).join('|') + ')\\b(?!\\s+to\\s+be)', 'i');
/* Aynı fiilin eylem anlamı: bir şeye bakmak, kafa yormak, yemek ya da mola, geçici davranış. Bunlarda -ing doğaldır. */
const EYLEM = /\b(?:looking (?:for|at|after|forward|out|into|up|when|better|great|good)|thinking(?: (?:about|of|hard|the same)|[.!?]| I| so)|having (?:a (?:great |good |wonderful |lovely |short |quick |big |small )?(?:shower|bath|rest|break|meeting|party|time|look|chat|problem|baby|snack|coffee|picnic|busy day|good season|hard time)|bad weather|meetings|an (?:early )?(?:argument|dinner|operation|interview)|breakfast|lunch|dinner|soup|fun|trouble|problems)|feeling|being (?:\w+ly |very |so |a bit )?(?:rude|silly|kind|nice|careful|quiet|lazy|funny|difficult|selfish|polite|generous|unfair|honest|helpful|noisy|childish|brave|patient|friendly)|seeing (?:the|a|my|your|his|her) (?:doctor|dentist|client|friend)|tasting (?:the|this)|smelling the)/i;
/* being + üçüncü biçim edilgendir (is being repaired); durum fiili sayılmaz */
const EDILGEN = /\bbeing (?:\w+ly )?(?!tired|bored|excited|worried|scared|interested)(?:\w+ed|made|done|built|sent|cut|written|sold|taken|given|told|shown|paid|kept|held|bought|brought|taught|caught|found|left|put|seen|eaten|driven|stolen|broken|worn|sung|drawn|woken)\b/i;
function durumFiili(yer, metin) {
  if (metin && EDILGEN.test(metin)) metin = metin.replace(new RegExp(EDILGEN.source, 'gi'), 'done');
  const m = metin && metin.match(DURUM_ING); if (m && !EYLEM.test(metin.slice(m.index))) suphe(yer, 'durum-ing', `“${m[0]}” | ${metin}`); }
const ISARET = { genis: /\b(?:yesterday|tomorrow|ago|last (?:week|night|year|month)|right now|at the moment)\b/i, simdi: /\b(?:yesterday|ago|last (?:week|night|year|month)|every (?:day|week|morning))\b/i, gecmis: /\b(?:tomorrow|next (?:week|year|month)|right now|at the moment|every day now)\b/i, gelecek: /\b(?:yesterday|ago|last (?:week|night|year|month))\b/i };

/* ---------- 4. Tek doğru cevap ---------- */
const PERF = /^(?:have|has|haven[’']t|hasn[’']t|[’']ve|[’']s)\b/i, KIP = /^(?:not )?(can|could|may|might|must|should|would|will|shall|need|needn[’']t|mustn[’']t|can[’']t|couldn[’']t|shouldn[’']t|won[’']t|don[’']t have to|have to|has to|had better|ought to)\b/i;
const BITMIS = /\b(?:yesterday|ago|last (?:week|night|year|month|summer|weekend|time)|in (?:19|20)\d\d|when|from .* to|on (?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|this morning|but .*(?:now|again))\b/i, ACIKDONEM = /\b(?:how long|since|for|so far|ever|never|yet|already|just|before|today|this (?:week|month|year)|recently|always|twice|times|first)\b/i;
function tekCevap(q) {
  if (q.tur === 'sec' && !q.secenekTr) {
    const d = q.secenek[0], c = q.secenek.slice(1).map((x) => x[0]), govde = [q.cumle, ...(q.diyalog || []).map((x) => x[1])].join(' ');
    const v3 = (s) => /\b(?:have|has)\s/i.test(s + ' ') || PERF.test(s);
    const past = (s) => !/ /.test(s) && /(?:ed|t|ew|ought|aught|ame|ent|ound|oke|ost|ot|an|ook|ave|as|ere|ell|ent|ote|eft)$/i.test(s) && !/^(?:start|want|visit|hit|forget|is|has|was|has got|get|have|repair)$/i.test(s);
    if (v3(d) && !/^(?:did|how|when)/i.test(d) && c.some((x) => past(x) || /^did\b/i.test(x)) && !ACIKDONEM.test(govde)) suphe(q.id, 'past-perfect', `perfect ile past birlikte seçenek, belirleyici ifade yok | ${govde} | ${d} / ${c.join(' / ')}`);
    if ((past(d) || /^did\b/i.test(d)) && c.some((x) => v3(x) && !/have$/.test(x)) && !BITMIS.test(govde)) suphe(q.id, 'past-perfect', `past ile perfect birlikte seçenek, bitmiş zaman ifadesi yok | ${govde} | ${d} / ${c.join(' / ')}`);
    const tur = (s) => (/\bgoing to \w/.test(s) ? 'goingto' : /^(?:will|[’']ll|won[’']t)\b/i.test(s) ? 'will' : /^(?:am|is|are|[’'](?:m|re|s)) (?:not )?(?!going \w)\w+ing\b/i.test(s) ? 'ing' : '');
    const hep = [d, ...c].map(tur).filter(Boolean);
    if (new Set(hep).size > 1) suphe(q.id, 'gelecek', `gelecek biçimleri birlikte | ${govde} | ${d} / ${c.join(' / ')}`);
    if (KIP.test(d) && c.some((x) => KIP.test(x) && x.match(KIP)[1].toLowerCase() !== d.match(KIP)[1].toLowerCase())) suphe(q.id, 'kip', `birden çok kip seçenekte | ${[q.durum, govde].join(' ')} | ${d} / ${c.join(' / ')}`);
    if (/\bgot\b/.test(d) && c.some((x) => /^(?:have|has)$/.test(x))) suphe(q.id, 'havegot', 'have ile have got birlikte seçenek');
  }
  if (q.tur === 'yaz' && !q.fiil && !q.tani && !q.kural && /^(?:perfect|perfectSurer|pastPerfect|pastPerfectSurer|goingTo|usedTo|kalip)$/.test(q.zaman)) suphe(q.id, 'hedef', `beklenen yapı öğrenciye söylenmiyor | ${q.cumle || q.diyalog.map((x) => x[1]).join(' ')} | ${q.cevap[0]}`);
  if (q.tur === 'diz' && q.parca.some((p, i) => i && /^(?:when|if|after|before|while|because|although)\b(?!\.)/i.test(p)) && !q.alternatif && !/^(?:what|who|how|where|did|do|does|have|has|are|is)\b/i.test(q.parca[0]) && !q.parca.some((p) => /^(?:because|but)$/i.test(p))) suphe(q.id, 'sira', 'yan cümle başa da gelebilir, alternatif yok | ' + q.parca.join(' / '));
}

/* ---------- 5. Eşit derinlik ---------- */
const uz = (x) => JSON.stringify(x === undefined ? '' : x).length;
function olcu(u) {
  const s = [...u.normal, ...u.orta, ...u.havuz].filter((q) => q.neden), ort = (l) => l.reduce((a, b) => a + b, 0) / (l.length || 1);
  return {
    /* Sahnesi js/kesif*.js içinde çizilen keşiflerde veri dosyası kısa kalır; onlar ölçülmez */
    'öğretim metni': uz(u.ogren.sezdir) + uz(u.ogren.mantik) + uz(u.ogren.tuzaklar), 'kullanım örnekleri': uz(u.ogren.kullanim), keşif: /^(?:tablo|sinif|esle|tahmin)$/.test(u.kesif.tur) ? uz(u.kesif) + String(u.kesif.kur || '').length : 999,
    'gerekçe uzunluğu': ort(s.map((q) => q.neden.length)), 'çeldirici açıklaması': ort(s.filter((q) => q.tur === 'sec').flatMap((q) => q.secenek.slice(1).map((x) => x[1].length))),
    'ipucu uzunluğu': ort([...u.normal, ...u.orta].flatMap((q) => q.ipucu || []).map((x) => x.length)), 'durum uzunluğu': ort([...u.normal, ...u.orta].map((q) => (q.durum || '').length)), 'zor tur': uz(u.zor)
  };
}

/* ---------- Tarama ---------- */
const cumleler = new Map(), U = T.veri.uniteler, temel = [1, 2, 3].map((n) => olcu(U[n]));
for (const [n, u] of Object.entries(U)) {
  const no = +n, bak = no >= ILK && no <= SON, yer = 'u' + String(no).padStart(3, '0');
  for (const q of [...u.normal, ...u.orta, ...u.havuz]) {
    const t = q.tur === 'uret' || q.secenekTr ? '' : T.soru.tamCumle(q), a = t.toLowerCase().replace(/[^a-z ]/g, '');
    if (a.split(' ').length > 3) { if (cumleler.has(a) && bak) suphe(q.id, 'tekrar', `aynı cümle ${cumleler.get(a)} içinde de var | ${t}`); cumleler.set(a, q.id); }
    if (!bak) continue;
    dil(q.id, t); durumFiili(q.id, t); if (q.dinle) { dil(q.id, q.dinle, true); durumFiili(q.id, q.dinle); }
    for (const x of q.diyalog || []) if (x[2] !== 'tr') { if (!/___/.test(x[1])) dil(q.id, x[1], true); durumFiili(q.id, x[1]); }
    for (const g of [q.neden, ...(q.ipucu || []), ...Object.values(q.tani || {}), ...(q.secenek || []).slice(1).map((x) => x[1])]) if (g) geriBildirim(q.id, g);
    if (KITABI_TR.test([q.durum, q.tr, q.neden].join(' '))) suphe(q.id, 'kitabi-tr', [q.durum, q.tr, q.neden].join(' ').match(KITABI_TR)[0]);
    tekCevap(q);
  }
  if (!bak) continue;
  storch(no, u);
  /* Keşif notları düz metin basılır; {...} işareti ekranda olduğu gibi görünür */
  for (const m of [...(u.kesif.maddeler || []).flatMap((x) => [x.f, x.tr, x.cumle, x.ipucu]), ...(u.kesif.belirtiler || []).flatMap((x) => [x.tr, x.ipucu, x.not, ...x.secenek]), ...(u.kesif.ciftler || []).flat()]) if (/[{}*]/.test(m)) hata(yer, 'keşif notunda işaret kalmış: ' + m);
  for (const q of [...u.orta, ...u.zor]) if (q.tur === 'uret') { dil(q.id, q.ornek, true); if (q.kontrol !== 'durum') durumFiili(q.id, q.ornek); }
  u.ogren.kullanim.forEach((k, i) => {
    for (const [en, tr] of [...k.gunluk, ...k.kariyer]) { dil(`${yer}:kullanim${i + 1}`, en, true); durumFiili(`${yer}:kullanim${i + 1}`, en); if (KITABI_TR.test(tr)) suphe(`${yer}:kullanim${i + 1}`, 'kitabi-tr', tr); }
  });
  u.ogren.tuzaklar.forEach((x, i) => { dil(`${yer}:tuzak${i + 1}`, x.dogru); durumFiili(`${yer}:tuzak${i + 1}`, x.dogru); geriBildirim(`${yer}:tuzak${i + 1}`, x.neden); });
  const govde = JSON.stringify(u);
  if (!/Ece|Kerem|Mina|Deniz|Ankara|İzmir|Bursa|Muğla/.test(govde)) hata(yer, 'yerel kişi ya da yer yok');
  if (!/Nora|Sam/.test(govde)) hata(yer, 'yabancı muhatap yok: İngilizceyi gerektiren bağlam zayıf');
  const m = olcu(u);
  if (no > 3) for (const k of Object.keys(m)) { const t = k === 'keşif' ? 700 : temel.reduce((a, x) => a + x[k], 0) / 3; if (m[k] < t * 0.8) suphe(yer, 'derinlik', `${k}: ${Math.round(m[k])}, ilk üç ünitenin ortalaması ${Math.round(t)}`); }
}
for (const w of T.veri.kelimeler) for (const z of T.karisim.ZAMANLAR) {
  const yer = 'k:' + w.id, p = T.karisim.cumleCoz(w.cumle[z][0]), t = w.cumle[z][0].replace(/\[([^|\]]+)\|[^\]]+\]/g, '$1').replace(/\*/g, '');
  dil(yer, t); if (z === 'simdi') durumFiili(yer, t);
  if (ISARET[z].test(t)) suphe(yer, 'zaman-' + z, t);
  if (z === 'gecmis' && p.yalin !== 'be' && ![D.v2(p.yalin)].includes(p.bicim)) hata(yer, `geçmiş biçimi ${p.bicim}, beklenen ${D.v2(p.yalin)}`);
  if (z === 'gecmis' && p.bicim === p.yalin && !BITMIS.test(t) && !/^(?:He|She|My \w+|[A-Z]\w+) \[/.test(w.cumle[z][0])) suphe(yer, 'gecmis-belirsiz', `${p.bicim} geçmişte de aynı, cümlede geçmiş işareti yok | ${t}`);
  if (KITABI_TR.test(w.cumle[z][1])) suphe(yer, 'kitabi-tr', w.cumle[z][1]);
}
for (const d of fs.readdirSync(path.join(kok, 'js'))) if (/['"][^'"]*Yanlış!/.test(fs.readFileSync(path.join(kok, 'js', d), 'utf8'))) hata('js/' + d, 'yargılayan geri bildirim');
if (ILK === 1 && SON === 999) for (const a of Object.keys(ONAY)) if (!kullanilan.has(a)) supheler.push(`onay dosyası: “${a}” artık gerekmiyor, silinebilir`);

if (hatalar.length) console.error('HATA\n' + hatalar.join('\n'));
if (supheler.length) console.error('ŞÜPHE\n' + supheler.join('\n'));
if (hatalar.length || supheler.length) { console.error(`${hatalar.length} hata, ${supheler.length} şüphe.`); process.exit(1); }
console.log(`Tamam: ${Object.keys(U).filter((n) => n >= ILK && n <= SON).length} ünite, ${T.veri.kelimeler.length} kelime. Araştırılıp gerekçesiyle onaylanan ${kullanilan.size} ifade var (icerik-onay.mjs).`);
