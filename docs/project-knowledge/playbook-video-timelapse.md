# Playbook: Video Timelapse Proses Desain (Figma → Video Motion Premium)

> **Update 1 Des 2026: workflow Figma-first.** Kalau sumbernya link Figma, animasi dibangun langsung di file Figma itu, di **page baru** (page/node yang sudah ada tidak pernah diubah). Kode hanya untuk bagian yang butuh kontrol di luar Figma, lalu semua MP4 disambung. Detailnya di `claude/workflow-figma-first.md`, dan dokumen itu yang berlaku kalau ada yang bertentangan dengan playbook ini. Mesin kode, bahasa kamera, kosakata aksi, render, dan checklist di bawah tetap berlaku untuk bagian yang dikerjakan di kode.

Panduan ini merekam cara video **AKR Gallery West** dibuat, supaya bisa direplikasi untuk project lain. Formatnya Reels/TikTok vertikal, durasinya 30–40 detik, dan kontennya menunjukkan proses desain website seolah dikerjakan desainer sungguhan, dengan penyajian setara brand reel premium.

Isinya:
1. Hasil akhir yang dituju
2. Input yang perlu disiapkan
3. Aturan wajib
4. Arsitektur teknis
5. Struktur tim agen (swarm)
6. Urutan kerja langkah demi langkah
7. Template SPEC untuk agen
8. Template prompt per agen
9. Bahasa visual: kamera, gerakan, dan aksi desainer
10. Pipeline render dan motion blur
11. Checklist review sutradara
12. Menangani revisi
13. Pelajaran dari project AKR
14. Adaptasi ke Remotion di Claude Code lokal
15. Hemat token (wajib dibaca sebelum mulai)
16. Pustaka referensi gaya
17. Workflow hybrid: Figma motion + engine kode

---

## 1. Hasil akhir yang dituju

| Aspek | Target |
|---|---|
| Format | MP4 H.264, 1080×1920, 30 fps, yuv420p |
| Durasi | 30–40 detik (konten sekitar 32 detik, outro brand 6–7 detik). Versi final AKR: 38,9 detik |
| Gaya | Rekaman Figma yang dipercepat dan diedit seperti brand reel: potongan tegas, kamera variatif, perspektif 3D, close-up ekstrem |
| Kesan | Tenang, ahli, premium, *show don't tell*. Tidak salesy, tidak menggurui |
| Tanpa | Teks overlay atau label, glow, lens flare, sparkle, neon, emoji, lorem ipsum, gerakan memantul (elastic) |
| Audio | Dua versi: tanpa audio (untuk musik platform) dan versi SFX UI halus (klik + whoosh, sekitar -24 LUFS) |

---

## 2. Input yang perlu disiapkan

| Input | Contoh di project AKR | Keterangan |
|---|---|---|
| Link file Figma | `figma.com/design/<fileKey>/...` | File key diambil dari URL |
| Node desain final | `304:496` (Home, 1200×6802) | Bintang utama video |
| Node brief / arah visual | `54:5923` (Design Brief Opsi 2) | Untuk scene token: font, warna, kata kunci |
| Node halaman lain (opsional) | `437:3962`, `437:1126`, `437:1013`, `437:1072` | Ditampilkan di samping halaman utama saat reveal |
| Video referensi gaya | Brand reel Skyscanner | Dipelajari lewat contact sheet |
| Video outro brand | `Outro Reels Terbaru.mp4` (vertikal) / `Outro YT Terbaru.mp4` (horizontal) | Outro standar Imajiner, ada di Google Drive webmaster.imajiner@gmail.com (Reels: file id `1xMUkftDbdoUvsCDFCftbh5ZN4BYRP9LC`, ±13 MB; ada beberapa salinan identik). Dipasang di akhir. Cari frame pertama yang tidak kosong (di AKR mulai 0,867 s). Connector Drive menolak file >10 MB; unduh langsung dengan `curl -L "https://drive.usercontent.google.com/download?id=<id>&export=download&confirm=t"` |
| Logo studio | Logo Imajiner putih/hitam (ada di project files) | Cadangan kalau tidak ada video outro |

Format node ID: `node-id=304-496` di URL berarti `304:496`.

---

## 3. Aturan wajib

1. **Page dan node Figma yang sudah ada tidak pernah diubah.** Animasi Figma dibuat di **page baru** di file yang sama (lihat `claude/workflow-figma-first.md`): node sumber di-clone ke page baru, salinannya yang dianimasikan. Sebelum `use_figma`, muat skill `figma:figma-use` dan `figma:figma-use-motion`.
   > Riwayat: sampai Nov 2026 file klien diperlakukan read-only dan seluruh video dibangun di kode. Mulai 1 Des 2026 owner menetapkan workflow Figma-first.
2. **Bagian yang butuh kontrol di luar Figma dibangun di kode**, sebagai HTML yang dirender frame demi frame: kursor dan mengetik, pen tool, kamera 3D panjang, continuous cut, motion blur, scroll yang harus terbaca (bagian 17).
3. **Tanpa teks overlay** kecuali diminta. Label langkah seperti "01 Arah visual" ternyata tidak diinginkan.
4. **Setiap aksi di layar harus punya makna.** Gerakan kursor yang tidak menghasilkan apa-apa (misalnya menarik garis tanpa tujuan) dibuang.
5. **Selalu review frame sebelum kirim ke klien.** Sutradara mengecek sendiri, tidak hanya percaya laporan agen.

---

## 4. Arsitektur teknis (bagian kode)

```
project/
├── SPEC.md                 ← dokumen sutradara (sumber kebenaran untuk semua agen)
├── fonts/                  ← woff2 dari npm @fontsource/* (npm pack)
├── assets/
│   ├── final/              ← foto & logo hasil ekspor Figma
│   ├── pages/              ← screenshot halaman lain (1x)
│   └── logo-white.png
├── design/
│   ├── final.html          ← rekonstruksi HTML (hanya section yang dipakai scene kode)
│   ├── brief.html          ← rekonstruksi brief
│   └── final_map.json      ← daftar elemen: id, jenis, posisi, ukuran, teks
├── engine/
│   ├── kit.js / kit.css    ← kamera 3D, kursor, UI Figma, aksi desainer, easing
│   ├── render.py           ← Playwright → ffmpeg, motion blur shutter
│   └── sfx.py              ← suara UI sintetis (numpy)
├── scenes/
│   ├── s1_hook.html  s2_brief.html  s3_hero.html
│   ├── s4_sections.html  s5_detail.html  s6_reveal.html
└── out/                    ← mp4 per scene (kode + ekspor Figma) + hasil gabungan
```

**Prinsip inti:**
- **Satu scene = satu halaman HTML** berukuran 1080×1920 yang menyediakan `window.DURATION`, `window.seek(t)` dan `window.ready`.
- **`seek(t)` adalah fungsi murni dari waktu.** Tidak ada CSS transition atau animation, tidak ada `requestAnimationFrame`, dan angka acak harus memakai seed tetap. Dengan begitu render bisa diulang dan hasilnya identik.
- **Desain dimuat sebagai iframe same-origin** (`../design/final.html`). Engine membaca dan memanipulasi DOM-nya, misalnya mengetik dengan memotong `textContent`, atau menampilkan elemen satu per satu.
- **Server lokal:** `python3 -m http.server 8765 --directory <project>`.
- **Render:** Playwright (Chrome headless, viewport 1080×1920) memanggil `seek(t)` per frame, mengambil screenshot JPEG q92, lalu mengalirkannya ke ffmpeg.
- **Satu file MP4 per scene** dengan setelan encoder identik (termasuk klip ekspor Figma setelah di-encode ulang), lalu digabung dengan `concat demuxer -c copy`. Akibatnya, revisi satu scene hanya perlu merender ulang scene itu saja.

### Kontrak `design/final.html`
- `main#page` berukuran persis sama dengan frame Figma, `position:relative`, dan setiap elemen memakai posisi absolut sesuai koordinat Figma.
- Statis: tanpa JS dan tanpa akses jaringan. Font di-load lewat `@font-face` dari `../fonts/`.
- Setiap elemen yang "dibangun" diberi atribut:
  `data-el` (unik), `data-kind="frame|image|text|shape|button|group"`, `data-name` (nama layer Figma), `data-w` / `data-h`, dan `data-section`.
- Teks disimpan langsung di elemennya supaya bisa "diketik".
- Lingkaran dan garis dekoratif dibuat sebagai SVG stroke dengan `pathLength="1000"` supaya bisa "digambar".
- Overlay atau gradient di atas foto dibuat sebagai elemen terpisah supaya bisa di-fade.
- Granularitasnya halus: setiap foto, heading, paragraf, tombol, kartu, dan item nav berdiri sendiri.

### Kontrak `scenes/*.html`
- Ukurannya 1080×1920, `body` margin 0, background ditulis eksplisit.
- `window.DURATION` berisi durasi dalam detik, `window.seek(t)` untuk t di rentang 0..DURATION, dan `window.ready` berupa Promise yang selesai setelah font, gambar, dan iframe siap (termasuk `iframe.contentDocument.fonts.ready`).
- Antar-file scene memakai salah satu dari tiga jenis sambungan. Tentukan jenisnya di storyboard untuk **setiap** potongan:
  1. **Hard cut** di ketukan, ke shot yang skalanya jelas berbeda (misalnya close-up lalu wide).
  2. **Match cut**: frame terakhir dan frame pertama punya warna atau bentuk yang sama.
  3. **Continuous cut**: kamera tetap bergerak melintasi potongan, seolah tidak ada potongan. Dipakai kalau dua scene memakai halaman yang sama dengan skala shot mirip. Di sini hard cut biasa justru terlihat sebagai **lompatan**. Lihat 9.1. Hanya antar-scene kode (bukan Figma ↔ kode).
- Kalau dua scene berbagi satu jalur kamera, taruh jalurnya di file bersama (misalnya `engine/s3s4_path.js`) yang dimuat kedua scene. Kamera drift juga harus memakai jam global yang sama.

---

## 5. Struktur tim agen (swarm)

Satu **sutradara** (sesi utama) dan beberapa agen yang bekerja paralel. Mereka berkoordinasi lewat **SPEC.md** dan kontrak file, jadi tidak ada agen yang harus menunggu agen lain.

| Peran | Tanggung jawab | Output | Butuh Figma? |
|---|---|---|---|
| **Sutradara** (sesi utama) | Mempelajari referensi, menulis SPEC + storyboard (termasuk pembagian Figma vs kode per scene), membagi tugas, meneruskan info antar-agen, me-review frame, menulis catatan revisi, berkomunikasi dengan klien | `SPEC.md`, catatan revisi | Ya |
| **Agen F: Motion Figma** | Membuat page baru, clone node sumber, menganimasikan scene Figma (brief, montase halaman, elemen masuk), `export_video` | page baru di file Figma, `out/fig_*.mp4` | Ya (tulis hanya di page baru) |
| **Agen A: Rekonstruksi desain** | Hanya section yang dipakai scene kode: ekspor foto/logo, `final.html` pixel-close, `final_map.json` | `design/final.html`, `assets/final/*` | Ya, baca |
| **Agen C: Lead engineer** | `kit.js`, scene kode (hook, proses dengan kursor, kamera 3D, scroll penutup), render, SFX, penggabungan | `engine/*`, `scenes/*`, `out/*.mp4` | Tidak |

**Aturan koordinasi:**
- Agen C mulai dengan **stub** yang mengikuti kontrak, lalu beralih ke file asli begitu agen A selesai. Ia mengecek dengan `ls` di sela langkah, tidak menunggu diam.
- **Sutradara meneruskan temuan penting** antar-agen lewat `SendMessage` (warna frame terakhir untuk match cut, batas resolusi foto, font yang wrap berbeda).
- Agen yang sudah selesai bisa **dilanjutkan** (`SendMessage` ke agen yang sama) untuk revisi kecil.

---

## 6. Urutan kerja langkah demi langkah

### Langkah 0: Persiapan (sutradara)
1. Muat tool Figma dalam satu panggilan: `ToolSearch "select:mcp__Figma__get_metadata,mcp__Figma__get_screenshot,mcp__Figma__get_design_context,mcp__Figma__download_assets"` (plus `use_figma`, `export_video` untuk agen F).
2. `create_session` dengan fileKey, lalu pakai sessionId-nya di semua panggilan berikutnya.
3. `get_metadata` pada node final, brief, dan halaman lain. Output besar disimpan ke file; ekstrak dengan jq/python.
4. `get_screenshot` desain final (URL + curl) untuk melihatnya secara visual. Catatan MICO: frame di page "Dev" terekspor redup; pakai page desain utama.
5. **Pelajari video referensi:**
   ```bash
   ffprobe -v error -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of compact ref.mp4
   ffmpeg -y -i ref.mp4 -vf "fps=1.5,scale=270:-1,tile=8x4" -frames:v 1 sheet1.jpg
   ```
   Catat tata bahasanya: ritme potongan, jenis shot, transisi, perlakuan tipografi, dan pola layout.
6. **Siapkan workspace** (hanya untuk bagian kode):
   ```bash
   mkdir -p project/{design,fonts,assets/final,assets/pages,engine,scenes,out}
   cd project/fonts && npm pack @fontsource-variable/<heading> @fontsource-variable/<body> @fontsource/inter
   ```
7. **Cek outro:** ambil `Outro Reels Terbaru.mp4` dari Google Drive (lihat bagian 2), lalu cari frame pertama yang tidak kosong.
   ```bash
   ffprobe -v error -f lavfi -i "movie=outro.mp4,signalstats" -show_entries frame_tags=lavfi.signalstats.YMIN -of csv=p=0 | awk '{printf "%d:%s ", NR-1, $1}'
   ```
   YMIN 235 berarti frame putih polos. Mulai potong 1–2 frame sebelum konten muncul.

### Langkah 1: Tulis SPEC.md (sutradara)
Pakai template di bagian 7. Bagian terpenting:
- **Storyboard berdurasi per scene**, dengan kolom **Figma / kode** per scene
- **Shared look** (warna, kursor, UI)
- **Kosakata aksi desainer**
- **Kontrak file**

### Langkah 2: Luncurkan swarm (paralel, satu pesan)
Luncurkan agen F, A, dan C sekaligus dengan prompt dari bagian 8. Buat task list supaya klien bisa memantau progres.

### Langkah 3: Integrasi (sutradara)
- Begitu agen A selesai, bandingkan `out/check_final.png` dengan Figma. Teruskan batasan (resolusi foto, area bermasalah) ke agen C.
- Begitu agen F selesai, ambil frame dari klip Figma. Teruskan warna frame pertama/terakhir (untuk match cut) ke agen C.

### Langkah 4: Review draf (sutradara), wajib
Lihat bagian 11. Ambil 20–25 frame di seluruh timeline, susun jadi grid, lalu periksa. Ambil juga frame resolusi penuh di momen bermasalah. Tulis catatan revisi yang spesifik (detik, masalah, solusi), lalu kirim ke agen terkait.

### Langkah 5: Kirim ke klien
Kirim dua versi (SFX dan tanpa audio) dengan ringkasan singkat, nama page motion di Figma, dan batasan yang jujur. Untuk revisi berikutnya, minta klien menyebut detiknya.

---

## 7. Template SPEC.md

Salin, lalu isi bagian dalam `<...>`.

```markdown
# <Nama Project> — Timelapse Video — DIRECTOR SPEC
Read this whole file before doing anything.

## Goal
Vertical 1080x1920, 30fps MP4, ~<34>s, for Reels/TikTok, <Studio> content.
Show the process of designing the <Project> homepage as if a real designer built it in Figma,
edited and filmed like a premium brand reel. Reference: <deskripsi referensi>.
Tone: calm, confident, expert. NOT salesy. NO AI slop: no glows, lens flares, sparkles, neon,
particles, emoji, fake stats, lorem ipsum, generic icons, rainbow gradients, elastic motion.
NO text overlays / step labels anywhere.

## HARD RULE — Figma
fileKey <...>, sessionId <...>.
Existing pages/nodes are NEVER edited, moved or deleted. Figma motion work happens only on the new page
"<Imajiner Motion – date>" (clone source nodes into it). Load figma:figma-use + figma:figma-use-motion before use_figma.

## Getting real images out of Figma
get_screenshot returns a short-lived URL → curl it. download_assets → rawImages for original-resolution photos.

## Source nodes
- FINAL DESIGN: <node> "<name>" (<w> x <h>)
- BRIEF: <node> — keywords "<...>", fonts <heading>/<body>, palette <hex list>
- OTHER PAGES: <node list with names & sizes>
- OUTRO VIDEO: <path>, use from frame <n> to end

## Folders / Server / Contracts
<salin dari bagian 4 playbook>

## Shared look
- Base / brand colour field: <palet brand dari brief>.
- Designer cursor: black arrow ~24x38px, 1.5px white outline; name tag pill "<Studio>" (Inter SemiBold white).
- Text caret: 2px #0D99FF. Selection #0D99FF 2px + handles; size pill #0D99FF. Smart guides #F24E1E + real values.
- Motion: easeInOutCubic / easeOutQuart / easeOutExpo. No elastic. Camera drift ≤ 4px / ≤ 0.3°.
- Safe zone: key content between y 260–1540, right 140px free of text.

## Storyboard  (state the joint type of every cut and whether the scene is FIGMA or CODE)
S1 HOOK      0.0–2.4   [CODE|FIGMA] ...   → HARD cut into S2
S2 BRIEF     2.4–8.4   [FIGMA] ...        → MATCH cut (colour field) into S3
...
OUTRO        32.4–38.9  client video

## Render  (lihat bagian 10 playbook) + stitching of Figma exports (bagian 17.5)
```

---

## 8. Template prompt per agen

> Tip: selalu mulai dengan "Read SPEC.md fully first and obey it — especially the Figma rule (existing pages untouched; work only on the new page)". Minta laporan akhir yang singkat.

### Agen F: Motion Figma
```
You are agent F. Read <project>/SPEC.md fully first and obey it. Load skills figma:figma-use and
figma:figma-use-motion (and figma:figma-3d-transforms if 3D) before any use_figma call.
Create the new page "<name>" in fileKey <...> (sessionId <...>). NEVER edit, move or delete existing pages/nodes:
clone source nodes into 1080x1920 scene frames on the new page and animate the children.
Scenes: <list from storyboard marked FIGMA>. Draft: export_video small/low → contact sheet → iterate.
Final (after approval): full size, high, 30 fps → <project>/out/fig_<scene>.mp4, re-encoded with
libx264 crf 18 veryfast yuv420p r30 -an. Report ≤ 8 lines: page name, scene frame ids, durations,
first/last frame colours, issues.
```

### Agen A: Rekonstruksi desain (hanya section untuk scene kode)
```
You are agent A. Read <project>/SPEC.md fully first. Figma reads only (get_metadata, get_design_context,
get_screenshot, download_assets). Before get_design_context load skill figma:figma-design-to-code
(target = plain static HTML/CSS). Build <project>/design/final.html per the contract, ONLY for sections <list>.
Export photos at original resolution (download_assets rawImages + curl). Verify with a Playwright screenshot
vs Figma, section by section with small crops. Write design/final_map.json.
Report briefly: files, image resolutions, mismatches.
```

### Agen C: Lead engineer (engine, scene kode, render, stitching)
```
You are agent C (lead engineer). Read <project>/SPEC.md fully first and obey it.
Build the CODE scenes of the storyboard on the scene contract with engine/kit.js. Everything on the page is
BUILT by designer actions in a plausible order; unbuilt parts transparent with a thin outline; dragged elements
never cross content. Render --draft, contact sheet + full-size stills at cuts and busiest moments, fix, repeat.
Stitch with the Figma clips (out/fig_*.mp4) and outro via video.json prebuilt entries.
Report: output paths, duration, known issues, frame times checked.
```

---

## 9. Bahasa visual

### 9.1 Tata bahasa kamera: variasikan skala shot

| Jenis shot | Zoom (relatif lebar halaman) | Kapan dipakai | Contoh di AKR |
|---|---|---|---|
| Extreme close-up | 4–5× | Teks yang sedang diketik, stroke SVG, angka | Hook: "A Timeless Sanctuary" diketik |
| Punch-in | 2–2.5× | Detail presisi: garis bantu, padding | Nav snap dengan garis merah "40" |
| Medium | 0.9–1.2× | Membangun satu section | Hero dibangun |
| Wide 3D | 0.25–0.75×, rotateX 18–28°, rotateZ -6…-10° | Timelapse banyak section, reveal | Kamera meluncur menyusuri halaman |
| Ultra wide | 0.2–0.3× | Seluruh situs di kanvas | Home + 4 halaman lain berderet |

**Gerakan:** push in, pull back (easeInOutExpo untuk dramatis), glide 3D, whip pan (blur kuat), dan scroll bertahap dengan jeda, seperti desainer yang men-scroll.
**Drift:** kamera tidak pernah benar-benar diam. Pakai noise frekuensi rendah, maksimal 4px dan 0,3°.
**Transisi antar-scene:**
- Hard cut di ketukan, ke shot dengan skala yang jelas berbeda.
- Match cut: kamera menembus kartu warna emas sampai layar penuh amber, lalu scene berikutnya dibuka dengan warna yang sama. Ini juga sambungan default antara klip Figma dan klip kode.
- **Continuous cut** (S3 → S4 di AKR): kamera mulai bergerak sekitar 0,8 s sebelum potongan (easeInOutCubic sekitar 1,2 s total) dan melintasi potongan tanpa berhenti. Pose dan kecepatannya sama persis di kedua sisi. Cara verifikasi: bandingkan frame terakhir scene A dengan frame 0 scene B; selisihnya harus di bawah 0,1% piksel.
  > Pelajaran: hard cut di antara dua shot halaman yang sama dengan skala mirip terlihat seperti **lompatan kamera**. Klien langsung merasakannya.
- Push ke putih sebelum outro yang latarnya putih.

**Penutup sebelum outro: homepage penuh.**
Setelah reveal wide, tampilkan halaman utama **datar dan selebar layar** (skala = 1080 / lebar halaman), tanpa area hitam di atas atau samping, dan matikan drift. Lalu scroll satu kali dari hero sampai footer dengan easeInOutCubic.
- Puncak kecepatan scroll ≤ 28 px/frame supaya teks terbaca (45 masih "terlalu cepat").
- Kurangi shutter khusus di bagian ini (`window.shutterScale ≈ 0.3`).
  > Pelajaran: reveal yang hanya menampilkan sebagian halaman dengan hitam di atasnya terasa kurang "selesai". Klien meminta homepage tampil penuh.

**Batas resolusi foto:** kalau foto hanya tersedia 1x, zoom pada area foto maksimal 1,4× (logo 1,2×). Untuk close-up yang lebih dekat, framing-nya hanya teks atau vektor, dan foto di belakangnya di-blur 6–10px sebagai *depth of field*.

### 9.2 Kosakata aksi desainer (yang membuat terasa natural)

| Aksi | Perilaku | Detail natural |
|---|---|---|
| `drawRect` | Kursor crosshair, tekan, drag dari sudut ke sudut, lepas | Jalur sedikit melengkung, kecepatan melambat, pill ukuran (W × H) berubah tiap frame, sedikit settle |
| `typeText` | Klik dengan text tool, caret muncul, huruf muncul | Ritme manusia: burst 3–7 huruf, 40–90 ms per huruf, jeda lebih lama setelah spasi atau tanda baca. **Satu kali** dalam video: salah ketik 2 huruf, backspace, ketik ulang |
| `placeImage` | Foto mengisi frame yang sudah digambar | Fade dari 0 dengan scale 1.04→1 di dalam clip, sekitar 0,35 s |
| `dragSnap` | Drag elemen ke posisinya | Overshoot sekitar 8px, garis bantu merah dan pill jarak muncul, lalu snap. **Jangan melintasi konten lain.** Masuk dari arah yang kosong |
| `drawStroke` | Lingkaran atau garis tergambar | Animasi dash-offset dengan ease-in-out |
| `pickColor` | Popover warna kecil, hex diketik ("DE9D27") | Fill berubah warna |
| `autoLayoutReveal` | Hover memperlihatkan padding dan gap | Muncul sebentar lalu hilang |
| `resize nudge` | Font size dinaikkan sedikit (60→64) | Pill ukuran ikut diperbarui |

**Urutan membangun yang masuk akal:** frame atau background, lalu foto, overlay, layout (nav, grid), teks, tombol, dan terakhir detail (ikon, garis). Bagian yang belum dibangun **transparan dengan outline tipis** (putih sekitar 10–14%) dan label nama frame, seperti frame kosong di Figma.

### 9.3 Storyboard (kerangka yang terbukti berhasil)

| Scene | Durasi | Isi |
|---|---|---|
| S1 Hook | 2,4 s | Langsung close-up ekstrem judul hero yang sedang diketik (caret dan huruf pertama sudah terlihat di frame 0), kamera mengikuti caret, lalu pull-back cepat ke hero utuh |
| S2 Arah visual | 6,0 s | Grid bento token brief masuk mengikuti ketukan, kamera 3D miring lalu lurus, menembus kartu warna brand sampai layar penuh (match cut) |
| S3 Hero | 6,0 s | Dibuka dari bidang warna yang sama, pull back. Frame hero digambar, foto, overlay, nav drag-snap dengan punch-in ke garis bantu, logo, nudge ukuran heading, teks kecil diketik. 0,8 s terakhir: kamera mulai miring ke pose 3D (continuous cut) |
| S4 Section demi section | 7,0 s | Dimulai di tengah gerakan kamera dari S3. Seluruh halaman dalam 3D, kamera meluncur ke bawah sementara tiap section dirakit dengan cepat. Dua sisipan close-up datar (padding kartu, angka) |
| S5 Detail | 3,5 s | Empat shot makro mengikuti ketukan (sekitar 0,85 s per shot): stroke lingkaran, pick color, distribusi logo dengan pill jarak, satu salah ketik lalu diperbaiki |
| S6 Hasil akhir | 7,5 s | Pull-back jauh, halaman lain masuk ke kanvas di kiri dan kanan dengan nama frame, glide 3D menyusuri deretan, whip kembali ke Home. Lalu Home **datar selebar layar** dan scroll dari hero sampai footer, push ke putih 0,25 s |
| Outro | ~6,5 s | Video outro brand (frame kosong di awal dipotong) |

Timeline final AKR: S1 0–2,4 · S2 2,4–8,4 · S3 8,4–14,4 · S4 14,4–21,4 · S5 21,4–24,9 · S6 24,9–32,4 · Outro 32,4–38,9.

**Halaman lain di kanvas:** ekspor via `get_screenshot` 1x (aman, karena di layar kecil), atau clone di page motion Figma. Susun berderet seperti kanvas Figma dengan nama frame kecil di atasnya. Nama frame ini bagian dari kanvas, bukan label overlay.

---

## 10. Pipeline render dan motion blur (bagian kode)

### 10.1 Render per scene
Pakai `core/render.py` di repo video-actions (dikendalikan `video.json`): `--draft`, `--scene`, `--stills`, `--concat-only`. Klip Figma dan outro dimasukkan sebagai `prebuilt` setelah di-encode ulang dengan setelan yang **sama persis**:
```bash
ffmpeg -i fig_s2.mp4 -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -r 30 -an out/s2_brief.mp4
ffmpeg -ss 0.867 -i outro.mp4 -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -r 30 -an out/outro_client.mp4
```

### 10.2 Motion blur: shutter 180° adaptif (penting)
- **Jangan** memakai `tmix` dua sub-frame. Hasilnya **gambar ganda (ghosting)** yang sangat terlihat pada teks.
- **Benar:** tiap frame output dirata-rata dari N sampel yang tersebar merata di rentang `t ± 1/120` detik (shutter 180°).
- **N adaptif:** N=1 saat diam, sampai sekitar 128 saat whip pan.
- **Elemen UI tidak ikut di-blur:** huruf yang baru diketik, caret, kursor, dan pill diambil di waktu tengah frame.
- **Jangan me-blur melintasi hard cut** di dalam satu scene: deklarasikan `cutTimes()`.
- **`window.shutterScale`:** kecilkan shutter saat scroll homepage di akhir (±0,3).
- Klip Figma tidak punya motion blur kamera; hindari gerakan kamera cepat di scene Figma.

### 10.3 Stills untuk review
`render.py --stills 1.2 4.0 9.4 ...` (waktu global) atau `--scene s3 --stills 2.6` (waktu lokal). `--sharp` / `--draft` mematikan shutter supaya cepat.

### 10.4 SFX (opsional)
`core/sfx.py` membaca `window.SFX` dari scene kode. Untuk klip Figma, tulis event SFX manual di SPEC. Tanpa musik. Pada continuous cut, satu whoosh panjang melintasi potongan. Tidak ada SFX di atas outro.

---

## 11. Checklist review sutradara

Ambil grid frame dari seluruh timeline:
```bash
ffmpeg -v error -i final.mp4 -vf "fps=1/1.3,scale=180:-1,tile=12x2" -frames:v 1 sheet.jpg
ffmpeg -v error -ss 12.4 -i final.mp4 -frames:v 1 still.png
```
Lalu ambil frame **resolusi penuh** di momen yang mencurigakan, dan frame **tepat sebelum dan sesudah setiap potongan** (termasuk sambungan Figma ↔ kode).

**Periksa:**
- [ ] Tidak ada **gambar ganda**: teks di gerakan cepat harus berupa sapuan, bukan dua salinan
- [ ] Tidak ada **area kosong besar** (lempeng putih, hitam mati yang terlalu luas)
- [ ] Elemen yang di-drag **tidak bertabrakan** dengan teks lain
- [ ] Kursor benar-benar **di atas target** saat klik
- [ ] Pill dan garis bantu **sejajar dengan tepi elemen asli**, dan angkanya sesuai nilai sebenarnya
- [ ] Teks **tajam dan terbaca** di layar ponsel
- [ ] Foto **tidak pecah**, karena zoom sudah dibatasi
- [ ] Konten penting ada di **safe zone**
- [ ] **Match cut** mulus: warna frame terakhir sama dengan frame pertama scene berikutnya (juga Figma ↔ kode)
- [ ] **Tidak ada lompatan kamera** di potongan antara dua shot halaman yang sama
- [ ] **Penutup**: homepage tampil penuh selebar layar, semua section sudah terbangun, dan kecepatan scroll masih memungkinkan teks terbaca
- [ ] **Setiap aksi punya hasil yang terlihat**
- [ ] Tidak ada **AI slop** dan tidak ada lorem ipsum yang terbaca
- [ ] Page dan node lama di file Figma tidak berubah; semua kerja Figma ada di page motion baru
- [ ] ffprobe: 1080×1920, 30 fps, durasi sesuai rencana

Catatan revisi ke agen harus **spesifik**: detik ke berapa, apa yang salah, dan solusi yang diharapkan.

---

## 12. Menangani revisi

| Jenis revisi | Yang perlu dirender ulang |
|---|---|
| Ganti isi satu scene kode | Scene itu saja, lalu gabung ulang dengan `-c copy` |
| Ubah scene Figma | Ubah keyframe di page motion Figma (owner/desainer bisa langsung), `export_video` ulang, encode ulang, gabung ulang |
| Hapus teks yang ada di dalam frame (label) | Semua scene yang memuatnya, karena teks sudah "tercetak" di piksel |
| Ganti outro atau ubah urutan | Tanpa render, cukup potong atau encode outro lalu gabung ulang |
| Ganti audio | `-c:v copy`, perbarui waktu SFX |
| Haluskan transisi antar-dua scene kode (continuous cut) | Kedua scene di sisi potongan |

Jelaskan ke klien kenapa render ulang diperlukan. Contoh: "label sudah tercetak di piksel tiap frame, di atas konten yang bergerak, jadi tidak bisa dihapus tanpa meninggalkan bekas."

---

## 13. Pelajaran dari project AKR

1. **Page Figma yang sudah ada tidak pernah diubah.** (Dulu: jangan menulis ke file klien sama sekali. Sejak 1 Des 2026: boleh dan dianjurkan membuat page motion baru di file yang sama.)
2. **Ekspor foto:** `download_assets` → `rawImages` untuk resolusi asli; `get_screenshot` maksimal 1x ukuran node.
3. **Font:** Figma memakai optical sizing. Pakai `@fontsource-variable/...` (opsz). Periksa tinggi setiap heading terhadap nilai Figma.
4. **Fill frame di Figma** (misalnya latar section yang berisi kartu) tidak bisa diekspor terpisah. Area yang direkonstruksi tidak boleh tampil tanpa kartu.
5. **Motion blur 2 sampel = ghosting.** Pakai shutter adaptif.
6. **Bagian yang belum dibangun** jangan berupa lempeng putih. Buat transparan dengan outline tipis.
7. **Drag tidak boleh melewati teks.** Masuk dari sisi yang kosong.
8. **Label overlay kecil** tidak terbaca di ponsel dan tidak diinginkan klien. Default-nya **tanpa label**.
9. **Aksi kursor tanpa hasil yang jelas** terasa tidak berarti. Hapus, atau ganti dengan aksi yang menghasilkan perubahan nyata.
10. **Opening teks kecil di layar hitam** memperlambat hook. Mulai langsung dari aksi.
11. **Angka jujur:** pill jarak menampilkan nilai asli dari DOM, bukan angka karangan.
12. **Outro berlatar putih:** akhiri scene sebelumnya dengan push ke putih.
13. **Agen bisa dilanjutkan** untuk revisi kecil; agen baru untuk revisi besar.
14. **Hard cut di antara dua shot halaman yang sama terasa sebagai lompatan.** Pakai continuous cut.
15. **Akhiri dengan homepage penuh selebar layar** dan scroll satu kali sampai footer.
16. **Kecepatan scroll vs keterbacaan:** puncak ≤ 28 px/frame.
17. **Revisi biasanya datang per detik.** Simpan peta timeline (scene ↔ detik global).

---

## 14. Adaptasi ke Remotion di Claude Code lokal

Konsepnya sama persis: komponen yang digambar per frame lalu dirender Chrome headless.

| Pipeline ini | Padanan di Remotion |
|---|---|
| `window.seek(t)` | `const frame = useCurrentFrame(); const t = frame / fps;` |
| Scene HTML | `<Composition>` / `<Sequence>` per scene |
| Iframe `design/final.html` | `<IFrame src={staticFile('design/final.html')} />` |
| `window.ready` | `delayRender()` / `continueRender()` |
| Shutter adaptif | `@remotion/motion-blur` (`CameraMotionBlur`) |
| Concat per scene | `<Series>`, atau render per komposisi |

Cek ketentuan lisensi Remotion terbaru di remotion.dev sebelum dipakai untuk konten komersial.

---

## 15. Hemat token (wajib dibaca sebelum mulai)

Token **tidak** habis di render. Token habis karena **riwayat kerja agen yang dibaca ulang di setiap langkah** dan **gambar yang dibuka untuk review**.

**Aturan:**
1. **Figma dulu.** Bagian yang bisa dianimasikan di Figma tidak perlu direkonstruksi ke HTML; rekonstruksi adalah langkah paling boros (MICO: ±200 ribu token hanya untuk rebuild Home).
2. **Pakai ulang mesin, jangan tulis ulang.** `core/` di repo video-actions. Yang ditulis baru hanya storyboard dan koreografi.
3. **Bakukan mesinnya, bukan kreativitasnya.**
4. **Satu agen per putaran revisi besar.**
5. **Sedikit gambar.** Satu contact sheet (grid, frame ±180–300px); resolusi penuh hanya untuk momen mencurigakan.
6. **Draf dulu, kualitas penuh sekali saja.**
7. **Baca data secukupnya** dengan jq/grep/python.
8. **Prompt dan laporan agen singkat.**
9. **Hindari polling yang cerewet.**

---

## 16. Pustaka referensi gaya

| Referensi | Ciri utama | Dipakai di |
|---|---|---|
| **Skyscanner "Our brand in motion"** | Potongan tegas di ketukan; latar hitam berganti bidang warna brand; grid bento token; kartu didorong masuk; perspektif 3D; kontras skala ekstrem; match cut | AKR, BSB |
| **Naver "2022 in keywords"** | Kata kunci diketik di search bar lalu berubah jadi dunia kata kunci itu; tipografi raksasa di permukaan 3D; zoom menembus layar | BYGY |
| **Obys Showreel 2024** | Panggung hitam; tipografi raksasa; website sebagai layar datar dengan masker blok; halaman melengkung 3D; ledakan potongan cepat di antara bagian yang tenang; tanpa kursor | TeAM (Telematika) |

**Pelajaran dari BYGY** (berlaku untuk semua project):
- Klien ingin **proses desain + presentasi akhir**. Mockup perangkat hanya di akhir.
- Proses = **satu take kumulatif**: halaman tumbuh dari kosong sampai lengkap, dengan pull-back berkala.
- **Jangan**: kotak placeholder kosong, panel samping tiruan Figma, kotak pencarian layer, brief sebagai frame di kanvas.
- **Brief = satu slide motion transisi** (warna termasuk warna tombol, plus tipografi).
- Montase halaman lain: **lebar halaman tidak boleh terpotong**.
- Penutup: **scroll Home** (bukan resize).
- Scene dengan potongan cepat **wajib mendeklarasikan `cutTimes`**.

---

## 17. Workflow hybrid: Figma motion + engine kode

Sejak 1 Des 2026 Figma motion menjadi **jalur utama** untuk sumber berupa link Figma (lihat `claude/workflow-figma-first.md`). Kode dipakai hanya untuk bagian yang butuh kontrol atau teknik di luar Figma.

### 17.1 Kenapa
- Workflow kode murni boros di rekonstruksi `final.html`, riwayat agen panjang, dan render lama; revisi selera kecil harus lewat kode.
- Di Figma: font, foto resolusi asli, dan layout langsung asli, tanpa rekonstruksi; owner bisa mengubah timing sendiri.

### 17.2 Kelebihan dan batas Figma motion
| | Figma motion |
|---|---|
| Untung | Tanpa rekonstruksi. Desainer bisa mengubah timing secara visual. Ekspor MP4 via `export_video` |
| Batas | Tidak ada rig kamera (diakali dengan keyframe pada frame pembungkus). Kursor dan UI Figma harus dibuat sebagai layer. Mengetik dengan caret dan typo sulit. **Tidak ada motion blur kamera.** `export_video` lambat; `get_screenshot` hanya keadaan diam. Cek dulu apakah motion/3D aktif di akun |
| Aturan | Hanya di **page baru**; page dan node yang sudah ada tidak diubah |

### 17.3 Pembagian kerja
| Bagian video | Dikerjakan di | Alasan |
|---|---|---|
| Slide brief/token (warna, tipografi, easing) | Figma | Layout + gerak sederhana, paling sering direvisi selera |
| Elemen halaman masuk, kartu, teks stagger | Figma | Bisa langsung dari node asli |
| Montase halaman lain | Figma | Tidak butuh kursor atau motion blur berat |
| Outro | Video outro standar | Sudah ada, tinggal dipotong |
| Hook mengetik, aksi desainer, kursor, pen tool | Kode | Butuh DOM, caret, ritme manusia |
| Kamera 3D panjang, continuous cut, whip pan | Kode | Butuh rig kamera + motion blur adaptif |
| Scroll homepage penutup | Kode (atau Figma bila cukup halus) | Butuh `shutterScale` untuk keterbacaan |

### 17.4 Pangkas rekonstruksi
- Hanya section yang benar-benar **"dibangun" di layar oleh scene kode** yang dibuat HTML granular sesuai kontrak `final.html`.
- Section lain cukup gambar flat resolusi asli lewat `download_assets` atau clone di page motion Figma.

### 17.5 Menyambungkan klip Figma ke pipeline
1. Frame top-level 1080×1920 per scene di page motion baru; animasikan anak-anaknya (bukan frame top-level).
2. Draf: `export_video` dengan `constraint WIDTH 320–540`, `quality low`, lalu ambil frame dengan ffmpeg untuk contact sheet. Final: ukuran penuh, `quality high`, 30 fps.
3. Encode ulang dengan setelan yang **sama persis** seperti scene lain (`libx264 crf 18 veryfast yuv420p r30 -an`) supaya `concat -c copy` tetap jalan.
4. Sambungan klip Figma ↔ scene kode sebaiknya **hard cut** atau **match cut** (warna). Hindari continuous cut lintas sumber.
5. Masukkan klip Figma ke peta timeline dan waktu SFX seperti scene lain.
