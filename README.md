# Temas

Kendi kendine, internetsiz çalışılan bir İngilizce öğrenme uygulaması. `index.html` dosyasına çift tıklayınca açılır; kurulum, sunucu veya internet gerekmez. GitHub Pages’te de aynı dosyalarla çalışır.

Haftada 2 saatlik bir ders, haftanın 168 saatinin 84’te biridir. Uygulama kalan 83 dilime kısa ve etkin temaslar yerleştirmeyi amaçlar.

## Neler var?

- **Gramer:** 145 konuluk harita. Her ünitede keşfet, öğren, uygula (Normal, Orta, Zor) ve kendini dene aşamaları. Şu an ilk 105 ünite açık.
- **Kelimeler:** En sık kullanılan ilk 525 isim, fiil ve sıfat, her biri dört zamanda (Simple Present, Present Continuous, Simple Past, Future).
- **Karışık alıştırma:** Seçilen ünite ve kelimelerden rastgele, çoğu o anda üretilen sorular.
- **Tekrar Kutusu:** Yanlış yapılan veya işaretlenen kartlar 1, 3, 7 ve 16 günlük aralarla geri gelir.
- **Bugünün teması:** Birkaç dakikalık günlük tur.
- **Sürecim:** Haftanın 84 dilimi, öz değerlendirme, tahmin karşılaştırması ve kendi yazdıkların.

Kayıtlar yalnızca kullanılan tarayıcıda (`localStorage`, `temas:` ön ekiyle) durur. Uygulama koyu temayla açılır; Ayarlar’dan değiştirilebilir.

“Dinle” düğmesi, cihazda kurulu bir İngilizce ses varsa görünür. Çevrimiçi sesler dışarıya istek attığı için kullanılmaz.

## Dosya düzeni

| Yer | İçerik |
|---|---|
| `index.html`, `style.css` | Sayfa iskeleti ve bütün stiller |
| `js/app.js` | Çekirdek: depolama, rastgele modülü, yönlendirme, menü, imza |
| `js/dil.js`, `ses.js`, `iz.js`, `tekrar.js` | Cevap denetimi ve onarım, seslendirme, süreç kaydı, Tekrar Kutusu |
| `js/dil-gecmis.js` | `dil.js` için ek: durum fiilleri, past ve present perfect tanıları |
| `js/dil-11-20.js`, `dil-kalip.js` | 11–20. ünitelerin yapıları ve sonraki üniteler için ortak “kalıp” tanısı |
| `js/soru.js`, `karisim.js`, `tur.js`, `kesif.js` | Soru türleri, rastgele test motoru, çalışma turu, keşif etkileşimleri |
| `js/kesif-gecmis.js`, `kesif-11-20.js` | 4. üniteden sonraki keşif etkileşimleri (`tablo`, `sinif`, `esle`, `tahmin` yeniden kullanılabilir) |
| `js/sayfa-*.js` | Her sayfa için bir dosya |
| `veri/` | Bütün içerik |
| `araclar/denetle.mjs` | Yapı denetimi: `node araclar/denetle.mjs` |
| `araclar/icerik-denetle.mjs` | İçerik özdenetimi: doğal dil, pedagojik çizgi, dört zaman, tek doğru cevap, eşit derinlik |
| `araclar/icerik-onay.mjs`, `sik-sozcukler.txt` | Araştırılıp gerekçesiyle onaylanan ifadeler ve sık sözcük listesi |

## Yeni ünite eklemek

1. `veri/unite-1XX.js` dosyasını var olan bir ünite dosyasını örnek alarak yaz.
2. `index.html` içindeki veri bölümüne `<script src="veri/unite-1XX.js"></script>` satırını ekle.
3. `node araclar/denetle.mjs`, ardından `node araclar/icerik-denetle.mjs` komutunu çalıştır. İkincisinin işaretlediği ifadeyi düzelt ya da kaynaktan doğrulayıp gerekçesiyle `icerik-onay.mjs` dosyasına yaz. Betikler ön elemedir; metni baştan sona okumanın yerini tutmaz.

Menü, sayaç, harita, karışık alıştırma ve önceki/sonraki bağlantıları kendiliğinden güncellenir.

### Soru türleri

| `tur` | Ne yapar? | Kendine özgü alanlar |
|---|---|---|
| `sec` | Seçenekli soru | `secenek`: ilk öğe doğru cevap, ötekiler `[metin, neden olmadığı]`. Seçenekler Türkçeyse `secenekTr: true` |
| `yaz` | Boşluğa yazma | `cevap` (kabul edilenler), `kok` (yalın fiil), `zaman`, isteğe bağlı `fiil` ve `tani` |
| `diz` | Parçalardan cümle kurma | `parca` (doğru sırada), `sahte` |
| `uret` | Serbest üretim | `kontrol` (`simdi`, `genis`, `ikisi`), `enAz`, `olcut`, `ornek` |

`zaman` değerleri: `genis`, `simdi`, `gelecek`, `durum` (durum fiilleri), `gecmis`, `gecmisSurer`, `perfect`, `perfectSurer`, `pastPerfect`, `pastPerfectSurer`, `usedTo`, `sahip` (have / have got), `plan`, `tarife`, `goingTo` ve her yapı için kullanılabilen `kalip` (isteğe bağlı `kural` açıklamasıyla). Doğru onarım mesajı buna göre seçilir. `uret` için `kontrol` ayrıca `durum`, `gecmisSurer`, `perfectSurer`, `pastPerfectSurer` olabilir; boş bırakılırsa past ve perfect biçimler aranır.

Ortak alanlar: `id`, `durum` (veya `gunluk` ile `kariyer`), `cumle` ya da `diyalog` (boşluk `___`), `dinle`, `tr`, `neden`, `ipucu`. Türkçe metin içindeki İngilizce parçalar `{...}` arasına yazılır.

## Yeni kelime eklemek

`veri/kelime-XXX-YYY.js` gibi bir dosya aç ve `index.html` içine satırını ekle. Örnek kayıt:

```js
{ id: 'open', en: 'open', tr: 'açmak', tur: 'fiil', sira: 0, bicim: 'open / opens, opening, opened', cumle: {
  genis: ['She [opens|open] the shop at nine.', 'Dükkânı dokuzda açar.'],
  simdi: ['...', '...'], gecmis: ['...', '...'], gelecek: ['...', '...'] } }
```

`sira`, kelimenin NGSL 1.2 listesindeki sırasıdır. `[biçim|yalın fiil]` o zamandaki fiili, `*kelime*` ise fiilin kendisi olmayan öğretilen kelimeyi gösterir. Dört zaman da zorunludur; denetim betiği eksik olanı söyler.

## Kaynaklar

- Kelime seçimi ve sırası: Browne, C., Culligan, B. ve Phillips, J., *New General Service List 1.2*, [newgeneralservicelist.com](https://www.newgeneralservicelist.com), CC BY-SA 4.0.
- Konu sırası ve kapsamı için yol haritası: Murphy, R., *English Grammar in Use*, 5. baskı. Anlatım, örnek ve alıştırmalar bu proje için özgün olarak yazılmıştır.
- Seviye tasarımının esin kaynağı: Storch, N. (2002), “Patterns of Interaction in ESL Pair Work”, *Language Learning*.
- Aralıklı ve karışık tekrar: Dunlosky, J. ve diğerleri (2013), “Improving Students’ Learning With Effective Learning Techniques”.
- Sık sözcük listesi (yalnızca denetim aracı kullanır): Speer, R., *wordfreq*, veri CC BY-SA 4.0.

Mahmut Furkan KARAKAYA tarafından eğitim amaçlı oluşturulmuştur
