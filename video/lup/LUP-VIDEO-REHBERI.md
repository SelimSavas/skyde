# Lup videoları üretim rehberi (YUP Akademi · YouTube Shorts ve Instagram Reels)

Bu dosya, YUP Akademi'nin maskotu **Lup**'un oynadığı dikey kısa videoların baştan sona nasıl üretildiğini anlatır. Konu seçiminden kayda, animasyondan yükleme paketine kadar her şey burada.

**Başka bir sohbette kullanmak için:**
- **Claude Code (bu repo açıkken):** "`video/lup/LUP-VIDEO-REHBERI.md` dosyasını oku, ona göre şu konuda Lup videosu yap: …" demen yeter.
- **Repo olmayan bir sohbet (claude.ai vb.):** Bu dosyanın tamamını mesaja yapıştır. Claude metin işlerini (seslendirme, görsel promptları, kaynaklar, YouTube paketi) eksiksiz yapar. Render ve kayıt bölme repo ister (§10).

Kullanıcıyla **Türkçe** konuş. Kısa ve doğrudan ol, istenen şeyi ver. "Sadece X ver" denirse yalnızca X'i ver.

---

## 1 · Lup kim?

- **Lup:** Pirinç çerçeveli, yaşayan bir büyüteç.
  - Tek göz, tek kaş.
  - Teal deri sap (bacağı), amber lastik ayak, kulağında sarı kalem, ince "erişte" kollar.
  - Gündelik konularda bir şeye **yaklaşır** ("Yakın Plan"), gündelik dışı konularda teleskoba dönüşüp **uzaklaşır** ("Uzak Plan").
- **Karakter:** Sıcak, meraklı, hafif esprili, yetişkin; asla bağırmaz. İzleyiciye "sen" diye konuşur, kısa cümle kurur.
  - Bilmediğini söyler ("Bilim bunu henüz bilmiyor.").
  - Sağlık tavsiyesi vermez, kaynaksız bilgi vermez.
  - Siyasete ve takım tutmaya girmez.
- **İmza sözler:** "Hadi biraz yaklaşalım." · "Şimdi biraz uzaklaşalım." · "Lup'la bak." (kapanış).
- **Yan karakterler:**
  - **Arkadaşın:** İnsan karakter, izleyicinin arkadaşı. Lup onunla alay etmez, onu aklar.
  - **Tekir kedi:** Kedi videosunda eklendi.
- **Ölçek:** Lup bir kupa ağzı kadardır. Masa ya da tezgâh üstünde dev gibi durmaz.
- **Ayrıntılar:** Karakter kartı, bütün görsel promptları ve üretim sırası `video/lup/lup-gorsel-promptlari.md` dosyasında.

**Seri haritası** (ekranda sol üstte seri etiketi görünür):

| Plan | Seriler |
|---|---|
| Yakın Plan | Vücudun Gizli Ayarları, Tabağındaki Bilim, Bu Sensin, Uykunun Bilimi, Efsane mi Gerçek mi, Cebindeki Bilim |
| Uzak Plan | Uzay, Derin Zaman, Kazara Bulundu, Bir Sayı Bir Şok |

---

## 2 · Değişmez kurallar (kullanıcının açıkça istedikleri)

**1. Kanca.** İlk cümle ve ilk kare doğrudan çarpıcı bir bilgi ya da görüntüdür.
- "Bunu kaç kez duydun?", "Sence?" gibi sorularla açılmaz.
- Başlık ve ana görsel ilk karede hazırdır.
- İlk karede kanca sesi çalar. İzleyiciyi videoda tutmak her kararın ölçüsüdür.

**2. Süre ve tempo.**
- 40–55 sn, 6–7 satır, 70–95 sözcük.
- Satır arası boşluk az: `gap ≈ 0.12`, `breath ≈ 0.2`, `wipe ≈ 0.45`.
- Her öbekte görüntü değişir.

**3. Tek çağrı, yalnız sonda.**
- Kalıp: "… arkadaşına gönder." (ör. "Kedisiyle terapiye giren arkadaşına gönder.").
- Ortada oy ya da yorum çağrısı yok.

**4. Kapanış.**
- Lup kadraja zıplar, kâğıt uçağı arkadaşa fırlatır.
- Altta logo, el yazısıyla "Lup'la bak." ve abone ol düğmesi görünür.
- Lup motifi çalar (La–Re–Fa#).
- Bu kısım `YupKisa.short({ share: true })` ile kendiliğinden gelir.

**5. Seslendirme.**
- Ses kullanıcının ElevenLabs ses klonudur.
- Kayıt ham kullanılır: gürültü azaltma, EQ ya da sıkıştırma yok.

**6. İki ayrı metin, aynı sözcükler.**
- **Kayıt metni** (`seslendirme-pause.txt`):
  - Konuşma dilindedir, "-yo" ile biter ("istemiyo", "anlıyo").
  - Satırların arasına `[pause]` konur.
  - ElevenLabs ses etiketleri (`[whispers]`, `[chuckles]`, `[excited]`) yalnız burada olur.
  - Okunuşu karışık adlar okunduğu gibi yazılır.
- **Ekran metni** (`narration.js`):
  - Yazım kuralına göredir ("istemiyor", "anlıyor").
  - Sözcükler kayıt metniyle birebir aynıdır.

**7. Altyazı videonun içinde** ("yeni altyazı", `kisa-nefes` ve `kisa-kedi`).
- Yeri ve görünüşü:
  - Ortanın biraz altındadır, arkasında kutu yoktur.
  - Ekranda en fazla 3 sözcük durur; her yeni sözcük sağdan gelir, öbek sola akar.
- Vurgular:
  - Önemli sözcükler renklidir (buz mavisi, amber, mercan).
  - Renkli sözcük gelince parıltı çıkar ve sahne hafifçe yakınlaşır.
- Yerleşim:
  - Görseller üstte, karakterler altta durur; yüzler altyazının altında kalmaz.
  - Kedi videosunda altyazı biraz daha küçük ve aşağıdadır (`FS = 94`, `CAP_Y = 1215`).

**8. Görsel promptları İngilizce yazılır.**
- Görselde **yazı olmaz**; Türkçe harfler bozuk çıkıyor.
- Bütün yazı, sayı, gösterge ve etiket videoda kodla çizilir.

**9. Bilim kaynaklı ve doğrulanmış olur.**
- Kaynak önceliği: önce hakemli makale, sonra üniversite ya da kurum sayfası, en son haber.
- Doğrulanamayan bilgi metne de ekrana da girmez.
- Benzetmeler ("kedin psikoloğun") açıklamada not edilir.

**10. Ses kimliği.**
- Her videonun tek bir müzik ruhu olur: `merak`, `gizem`, `sicak`, `komik` ya da `enerjik`.
- Müzik konuşmanın yaklaşık 20 dB altındadır; doruk ve deney anlarında susar.
- Telifli müzik ya da hazır ses dosyası kullanılmaz; her şey `shared/synth.js` ve `yup-marka/ses.js` ile sentezlenir.

**11. El yapımı görsel dil.**
- Kâğıt dokusu, titreyen mürekkep, kaymış baskı dolgusu, bant ve yapışkan not kullanılır (`yup-marka/el.js`).
- Kusursuz vektör, yuvarlak hap etiket ve ortalanmış büyük harf başlık "yapay zekâ gibi" bulundu; kullanılmaz.

**12. Teslim.**
- Biten işi commit edip kullanıcının verdiği branch'e push et.
- Videoyu ve paketi kullanıcıya dosya olarak gönder.

---

## 3 · Bir videonun dosyaları

En güncel ve tam örnek: **`video/kisa-kedi/`**. Yeni videoya onu kopyalayarak başla. Altyazı kodu `video/kisa-nefes/` ile aynıdır.

| Dosya | Ne |
|---|---|
| `kaynaklar.md` | Bilgi–kaynak tablosu, "Metinde sadeleştirilenler", "Bilerek metne alınmayanlar" |
| `seslendirme-pause.txt` | ElevenLabs'e yapıştırılan kayıt metni (-yo, `[pause]`, ses etiketleri) |
| `seslendirme-metni.txt` | Satır kimlikleriyle okunuş metni (kayıt bölme ve kontrol için) |
| `narration.js` | `window.NARRATION.lines = [{ id, say }]` (ekran yazımı, -yor) |
| `gorsel-promptlari.md` | Görsel planı, sahne sahne promptlar, yeni karakter bloğu, altyazı vurgu listesi |
| `gorsel-promptlari-tam.md` | Aynı promptlar; STYLE ve karakter blokları yerine konmuş, doğrudan yapıştırılır |
| `index.html` | Betik sırası (aşağıda) |
| `film.js` | Sahneler (`draw[id]`), ses notası (`score`), altyazı, geçiş, `YupKisa.short({...})` |
| `yazi.js` | Videoya özel gömülü yazı tipleri (Baloo 2, Kalam…) |
| `assets.js` | Görseller (data URI). Üretilir, elle düzenlenmez |
| `dudak.js` | Kayıttan sözcük zamanları (ağız eşlemesi ve altyazı). Üretilir |
| `voice.js` | Satır zamanları. `narrate.mjs` üretir, elle düzenlenmez |
| `kapak.mjs` → `kapak.jpg` | 1080×1620 kapak (ChatGPT kapak görseli + kodla başlık) |
| `youtube.txt` | YouTube Shorts ve Instagram Reels yükleme paketi |
| `altyazi-tr.srt` | İsteğe bağlı SRT (altyazı zaten videoda) |

`index.html` betik sırası (değiştirme):
```
../shared/engine.js, ../shared/synth.js, ../yup-marka/ses.js, ../yup-marka/marka.js, ../yup-marka/kisa.js,
../yup-marka/el-yazi.js, ../yup-marka/el.js, ../yup-marka/lup-gorsel.js, ../yup-marka/lup.js,
yazi.js, assets.js, dudak.js, narration.js, voice.js, film.js   → sonra FILM_READY bekleyip ../shared/player.js
```

Satır kimlikleri videonun baş harfiyle başlar, sahneyi anlatır: `k-hook`, `k-stres`, … `k-cta`. Kayıttan sonra bir satırın metni değişirse **kimliği de değiştir**, yoksa eski kayıt yanlış satıra düşer.

---

## 4 · Adım adım üretim

### Adım 1 · Konu, kanca ve kaynaklar (repo gerekmez)
1. Konuyu ve seriyi seç.
2. Kancayı tek cümleyle yaz: çarpıcı, somut, ilk saniyede anlaşılır.
3. Kaynak tara. Her bilgiyi `kaynaklar.md` tablosuna işle. Küçük örneklem ya da ilişki/neden-sonuç gibi uyarıları da yaz.

### Adım 2 · Metin (repo gerekmez)
İskelet (6–7 satır):

| # | Satır | Örnek (kedi) |
|---|---|---|
| 1 | **Kanca**: çarpıcı iddia | "Kedin, evdeki psikoloğun: Randevu istemiyo, seni yargılamıyo, üstelik etkisi ölçülebiliyo." |
| 2 | **Kanıt 1**: sayılı, kaynaklı | "…on dakika okşayan öğrencilerin stres hormonu düştü." |
| 3 | **Kanıt 2** ya da güncel haber | "Geçen ay Japonya'da da şu görüldü: …" |
| 4 | **Mekanizma / şaşırtıcı kısım** | "Kedin seni okuyabiliyo da: …" |
| 5 | **İzleyiciye deney** ("Şimdi şunu dene") | `[whispers]` "Kedine bakıp gözlerini yavaşça kırp…" |
| 6 | **Şakalı kapanış** | `[chuckles]` "Yani psikoloğun dört ayaklı, seans ücreti de bir kap mama." |
| 7 | **Tek çağrı** | "Kedisiyle terapiye giren arkadaşına gönder." |

- Rakamları kayıt metninde yazıyla yaz ("on dakika", "iki bin otuz").
- Kullanıcı "seslendirme txt'sini ver" derse `seslendirme-pause.txt` içeriğini kod bloğunda ver.

### Adım 3 · Görsel promptları (repo gerekmez)
- **Kaynak:** STYLE ve LUP bloklarını `video/lup/lup-gorsel-promptlari.md`'den al, değiştirme.
- **Yeni karakter** (kedi gibi): bir blok yaz (`KEDİ: …`). Önce o karakterin poz sayfasını ürettir, sonra onu referans olarak ekletir.
- **Ne üretilir:** Her video için tipik olarak şu sayfalar:
  - Lup poz sayfası, 4 poz yan yana: `lup-4x-<konu>`.
  - Arkadaşın poz sayfası: `arkadasin-<konu>`.
  - Eşya sayfası, 8–10 eşya ızgarada: `<konu>-esya`.
  - 1–3 dikey arka plan: `lup-7x-<yer>`.
  - Kapak görseli: `lup-10a-kapak-<konu>`.
- **Referans ekleme talimatı:** Lup geçen promptta `lup-ana.png`, Arkadaşın geçende `arkadasin-ana.png` eklenmesini söyle.
- **Zemin ve boyut:**
  - Karakter ve eşya: saydam ya da düz beyaz/macenta zemin, kare.
  - Arka plan: dikey 1024×1536.
- **Yazı yasağı:** Her promptta "no text, no letters" olsun.
- **İki dosya ver:** `gorsel-promptlari.md` (açıklamalı) ve `gorsel-promptlari-tam.md` (bloklar yerleştirilmiş, yapıştırmaya hazır).

### Adım 4 · Görseller gelince (repo)
1. Görseller kullanıcının Google Drive'ındaki **LUP** klasöründe ya da sohbete yüklenmiş olur. `video/lup/gorseller/<ad>.webp` olarak kaydet.
2. Zemin temizliği:
   ```
   python3 video/lup/araclar/zemin.py <girdi.png> <cikti.webp> [--dama] [--delik] [--doldur]
   ```
   Kol ile gövde arasında beyaz boşluk kaldıysa `--delik` ekle.
3. `video/lup/araclar/parcala.py` dosyasına `def <konu>():` işlevi ekle. `kedi()` ya da `nefes()` işlevini örnek al.
   - Sayfaları bölmek için `comps` / `rows` / `columns` / `tight` kullan.
   - Kodda kullanacağın adları ver: `poz_*`, `ark_*`, eşya adları, arka planlar.
   - Sözlüğe kaydet: `'kisa-<konu>': <konu>`.
4. Çalıştır:
   ```
   python3 video/lup/araclar/parcala.py --bolum kisa-<konu>
   ```
   Çıktı: `kisa-<konu>/assets.js`.
5. İki pozun karışması (kedideki yavaş göz kırpma gibi) gerekiyorsa pozları ofset aramasıyla hizalayıp aynı boyda kes (bkz. `kedi()`).

### Adım 5 · Film (repo)
`kisa-kedi/` klasörünü `kisa-<konu>/` olarak kopyala. Sonra şunları yeniden yaz:
- `narration.js`, `seslendirme-*.txt`, `kaynaklar.md`, `gorsel-promptlari*.md`.
- `film.js`:
  - **Sahneler:** `draw['<id>'] = (ctx, t, api) => …` (kare yalnızca `t`'ye bağlıdır).
    - Bir öğeyi söylendiği sözcüğe oturtmak için `api.cue(id, 0) + REL[id][i]` kullan.
    - Satır başı `api.S0(id)`, sonu `api.end(id)`.
  - **Altyazı:**
    - `VURGU`: hangi sözcük hangi renk (`buz`, `amber`, `mercan`; anahtar küçük harfli, noktalamasız).
    - `CAP_Y`, `FS`, `MAXW`.
  - **Ses notası:** `score(m, hz, api)`.
    - Sahneye özgü efektler: `synth.purr`, `synth.kibble`, `whoosh`, `pop`…
    - Sözcük anına vurgu: `YupSes.vurgu(m, zaman, 'pop')`.
  - **Ayarlar:**
    ```js
    window.FILM = YupKisa.short({
      title: '<başlık> · YUP Akademi', series: 'VÜCUDUN GİZLİ AYARLARI', share: true,
      gap: 0.12, breath: 0.2, wipe: 0.45, transition,
      extra: { '<id>': 0.5, …, '<cta-id>': 1.75 },   // satır sonrası bekleme (sn)
      lead:  { '<id>': 0.2, … },                       // satır öncesi görüntü payı
      titles: { '<id>': 'Sahne adı', … },             // bölüm adları (altyazı.cjs / bolumler.cjs)
      ses: { muzik: 'sicak', kanca: 'mercek', sus: ['<deney-id>'], ortam: { '<id>': 'oda' } },
      draw, score,
    });
    ```
- **Lup'u kodla oynatma** (`yup-marka/lup.js`, `YupLup`):
  - Çizim: `draw(ctx, x, y, boy, { face, talk, arms, hold, top, inside, gx, gy, squash, dy, tilt }, t)`.
  - İfadeler: `notr merak hayret mutlu gulum supheli endise odak irkil kizgin`.
  - Kol pozları: `dur anlat goster gosterSol yukari kulak kenet tut bas salla cene`, ya da `{ l, r }` ve `mix(a, b, k)`.
  - Hareketler:
    - `hop`: zıplayarak giriş.
    - `intro`: Mercek Açılışı (0–1,1 sn).
    - `lensWipe`: mercek geçişi (`short({ transition: YupLup.lensWipe })`).
    - `ring`, `glint`.
  - Konuşma: `YupLup.say(api, satır, t)`; ağız `dudak.js`'teki sözcük zamanlarına uyar.
- **TTS'siz deneme** (kayıt gelmeden):
  ```
  node video/narrate.mjs kisa-<konu>
  node video/render.mjs kisa-<konu> --frames 1,8,20,35
  ```
  Kareleri aç ve şunlara bak: taşan yazı, altyazının üstüne binen yüz, üst üste binen kart.

### Adım 6 · Kayıt gelince (repo)
Kullanıcı ElevenLabs'ten tek parça mp3 yükler (satırlar `[pause]` ile ayrılmış).
```bash
cd /home/user/skyde   # repo kökü
bash video/araclar/kaydi-bol.sh kisa-<konu> <kayit.mp3> <KayitKlasoru>   # ör. Kedi → video/seslendirme/Kedi/
#   Raporda bak: "EŞLEŞME YOK", "fazla sözcük", yüksek WER (Whisper rakamları rakamla yazar; %5–10 normal).
python3 video/araclar/dudak.py kisa-<konu>                                # → dudak.js (ağız + altyazı zamanları)
node video/narrate.mjs kisa-<konu> --engine files:$PWD/video/seslendirme/<KayitKlasoru>
node video/araclar/duman.cjs video/kisa-<konu>                            # JS hatası yok mu?
node video/render.mjs kisa-<konu> --frames 1,10,25,40                     # video/out/preview/*.png → bak
node video/render.mjs kisa-<konu> --anlatimsiz --workers 4                # uzun sürer: arka planda çalıştır
node video/dub.mjs kisa-<konu> --kayit video/seslendirme/<KayitKlasoru>   # → video/out/kisa-<konu>-seslendirme.mp4
bash video/araclar/yayin.sh kisa-<konu>                                   # → video/out/kisa-<konu>-youtube.mp4 (−14 LUFS)
node video/araclar/altyazi.cjs video/kisa-<konu> video/kisa-<konu>/altyazi-tr.srt
node video/kisa-<konu>/kapak.mjs                                          # → kapak.jpg (görsel adı ve başlığı değiştir)
```
- **Sınır kaymışsa** (bir sözcük komşu satıra düştüyse): `/tmp/kayit-<bolum>/out/segments.json`'da iki satırın `end`/`start` değerini düzelt.
  1. Çalışma klasöründe `python3 video/araclar/kes.py kayit.mp3 out/segments.json parcalar` çalıştır.
  2. Doğrulamayı yinele ve parçaları kayıt klasörüne kopyala.
- **İşlem izleme:** Uzun render'ı arka planda çalıştır. Bitişini `tail --pid <PID> -f /dev/null` ile bekle; `pgrep` izlemeyi erken bitiriyor.

### Adım 7 · Paket ve teslim
- **`youtube.txt`** (`kisa-kedi/youtube.txt` şablonu):
  1. Başlık (emoji + `#shorts`) ve 2 alternatif.
  2. Açıklama: kanca cümlesi, "Bu kısa videoda" maddeleri, benzetme ya da sağlık notu, tek çağrı, kısa kaynak listesi, "YUP Akademi · Küçük bir merak, büyük bir keşif. Lup'la bak.", 3 hashtag.
  3. Etiketler.
  4. Yükleme ayarları.
  5. Sabitlenmiş yorum.
  6. Instagram Reels metni.
- **README:** `video/README.md` tablosuna bir satır ekle (konu, süre, kayıt klasörü, parçalar).
- **Commit ve push:** Commit et ve kullanıcının branch'ine push et. `video/out/` gitignore'dadır.
- **Gönder:** `kisa-<konu>-youtube.mp4` ve `kapak.jpg` dosyalarını kullanıcıya gönder.

---

## 5 · Ses haritası (30–55 sn)

| An | Ne çalar |
|---|---|
| 0–1 sn | Kanca sesi görüntüyle aynı karede (`mercek`, `darbe`, `gizem`, `komik`, `imza`) |
| Gövde | Tek ruhlu müzik yatağı (konuşmanın ~20 dB altında) ve sahne ortam sesi (`oda`, `gece`, `kis`…) |
| Doruk ya da izleyici deneyi | Müzik susar (`sus: ['<id>']`), fısıltı ya da tek efekt |
| Kapanış | Lup motifi (La–Re–Fa#), logo ve "Lup'la bak." |

Ayrıntı ve seviyeler: `video/ses/ses-rehberi.md`.

---

## 6 · Teslimden önce kontrol listesi
- [ ] İlk kare boş değil; başlık, görsel ve kanca sesi 0. saniyede var.
- [ ] Kayıt metni -yo, ekran metni -yor; sözcükler birebir aynı.
- [ ] Ekranda en fazla 3 sözcük; altyazı hiçbir yüzün ya da önemli görselin üstüne binmiyor.
- [ ] Her sayı ve iddia `kaynaklar.md`'de; doğrulanmamış hiçbir şey ekranda değil.
- [ ] Ortada çağrı yok; tek çağrı sonda ("… arkadaşına gönder").
- [ ] Kapanışta logo, "Lup'la bak." ve abone düğmesi var.
- [ ] Görsellerde yazı yok; bütün yazılar kodla.
- [ ] Ses −14 LUFS (`yayin.sh` çıktısındaki I değeri), tepe ≤ −1 dBTP.
- [ ] Süre 40–55 sn.
- [ ] `youtube.txt`, README satırı, commit ve push tamam; dosyalar gönderildi.

---

## 7 · Bilinen tuzaklar
- **Büyük aksesuar yapay durur.** Kedi videosunda kediye eklenen büyük tasma "çok saçma" bulundu. Ancak çenenin altında küçük bir künye kabul edildi. Karakterlere görselde olmayan büyük eşya ekleme.
- **Beyaz boşluk.** Lup'un kolları ile gövdesi arasında beyaz boşluk kalabiliyor. `zemin.py --delik` ile ya da halka parlaklığına göre sil.
- **Kâğıt üstünde ışık.** Kâğıt zemin üstünde ışık ya da alev çizerken `lighter` karışımı beyaza boğar; `multiply` ve düz renk kullan.
- **Sayılar Whisper'da rakam çıkar.** Altyazı eşlemesindeki `wnorm` rakamları Türkçe okunuşa çevirir; yeni bir sayı biçimi gelirse ("1,5" gibi) oraya ekle.
- **Bayat `voice.js`.** `narration.js` değişip `narrate.mjs` çalıştırılmazsa `render.mjs` durur. Yeniden çalıştır.
- **Kirli tuval.** `file://` ile dış resim tuvali kirletir. Bütün görseller `assets.js`'e data URI olarak girer; oynatıcı `window.FILM_READY` bekler.
- **PIL ve JPEG.** PIL, RGBA görseli JPEG'e yazamaz: `.convert('RGB')`.
- **Son satır kaçabilir.** Whisper kaydın son satırını kaçırabilir. Son birkaç saniyeyi `video/araclar/dokum.mjs` ile ayrıca dök.
- **`[pause]` sesli okunabilir.** Bazı ElevenLabs modelleri `[pause]` yazısını sesli okudu. Okunursa kullanıcıya model değiştirmesini söyle.
- **Ekran söyleneni tekrar etmez.** Ekran yazısı söyleneni tekrar etmez; ad, sayı ya da hüküm gösterir.

---

## 8 · Örnek videolar (repo)

| Klasör | Ne öğretir |
|---|---|
| `kisa-kedi/` | En güncel tam örnek: yeni altyazı, yan karakter (kedi), iki pozun karışması, kapak, `synth.purr` |
| `kisa-nefes/` | Yeni altyazının ilk hâli, kodla buğu, kamera hareketi, kış ortam sesi |
| `kisa-havaifisek/` | Lup'un ilk filmi: Mercek Açılışı, mercek geçişi, "Lup'la bak" kapanışı |
| `kisa-eslik/` | İzleyicinin yaşadığı deney (melodi), ses kimliği |
| `kisa-salyangoz/` | Eski altyazı biçimi: üstte buğulu cam panelde akan metin |
| `kisa-ogrenme/` | Yalnız metin aşaması: seslendirme, kaynaklar, görsel promptları (film henüz yok) |

---

## 9 · Kullanıcının tipik istekleri ve ne verileceği

| İstek | Ver |
|---|---|
| "X konusunda seslendirme txt'si ve görsel promptları ver" | Kancalı `seslendirme-pause.txt` (kod bloğunda), `gorsel-promptlari.md` + `-tam.md`, `kaynaklar.md`. Repo varsa dosyaları da yaz ve commit et |
| Görselleri ve mp3'ü yükledi, "videoyu en iyi şekilde yap" | §4 Adım 4–7'nin hepsi; kanca sesi ve tutundurmaya özellikle dikkat; videoyu gönder |
| Videoda bir şeyi beğenmedi | Yalnız o sahneyi düzelt, ilgili karelerle kontrol et, yeniden render ve gönder |
| "YouTube paketini ver" | `youtube.txt` içeriği, kopyala-yapıştır hazır |

---

## 10 · Repo yoksa
Render, kayıt bölme ve görsel kesme yapılamaz; bunu kullanıcıya tek cümleyle söyle. Metin işlerini eksiksiz ver:
- Seslendirme (`[pause]`lu, -yo).
- `narration.js` satırları (`{ id, say }`, -yor).
- Kaynak tablosu.
- İngilizce görsel promptları; STYLE ve LUP blokları için kullanıcıdan `lup-gorsel-promptlari.md`'yi iste ya da §1'deki tanımla yaz.
- Altyazı vurgu listesi.
- YouTube paketi.

Her şeyi kod bloğu içinde, Claude Code oturumunda doğrudan kullanılabilecek biçimde ver.
