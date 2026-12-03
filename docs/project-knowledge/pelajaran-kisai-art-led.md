# Pelajaran Project Kisai Entertainment (kisaient.com) — Nov 2026

Video timelapse ke-8. Sumber: URL live (tanpa Figma). Klien: studio webtoon. Durasi akhir 46,6 s (konten 40,1 s + outro 6,5 s). Tiga putaran revisi owner. Baca bersama `playbook-video-timelapse.md`, `playbook-sumber-url-live.md`, dan `standar-minimum-video.md`.

## 1. Aturan baru dari feedback owner (wajib untuk project berikutnya)

| # | Aturan | Asal feedback |
|---|---|---|
| 1 | **Aset klien jadi bintang utama, bukan proses membangun halaman.** Kalau klien punya artwork/produk/foto kuat, video harus "art-led": gambar besar, berganti cepat, berirama. Proses build hanya bagian, tidak boleh mendominasi. | r0: "terlalu monoton dan biasa" |
| 2 | **Slider/carousel hero = materi ritme.** Putar slide asli situs dengan transisi cepat (push 0,2 s inOutExpo, hold 0,10–0,40 s, makin cepat), bukan satu slide statis. | r0: "slide bisa dibuat transisi atau fast changing image dengan ritme asik" |
| 3 | **Tunjukkan berpikir desain, bukan hanya hasil.** Wajib ada minimal: layout grid (12 kolom ala Figma), keputusan peletakan section (drag + snap + jarak asli), dan detail signature situs yang dibuat di layar (di Kisai: divider gelombang digambar dengan pen tool dari path SVG asli, titik demi titik + handle bezier). | r1: "abrupt ... gak nunjukkin proses desain web, contoh layouting, ide desain, atau konsep peletakan section transition dividernya" |
| 4 | **Jangan pernah tersirat bahwa Imajiner membuat produk klien.** Imajiner = agensi web design. Konten klien (komik, produk) tampil sebagai *materi yang disusun desainer* (diimpor ke frame "Moodboard", terseleksi dengan pill ukuran asli, kursor bertag Imajiner), bukan sebagai karya yang diciptakan. Tagline klien hanya diketik di posisi aslinya di website. | r2: "potensi misleading dan seakan akan imajiner ini yang membuat webtoon" |
| 5 | **Halaman lain ditampilkan apa adanya** sebagai halaman website utuh (lebar penuh, mulai dari hero), satu per satu dengan transisi yang jelas (di Kisai: balik halaman 3D). Jangan scroll cepat yang memotong-motong, dan jangan dipotong jadi panel. Drift per halaman dibatasi supaya tidak lewat footer. | r1: "membingungkan karena scroll ke bawah dan terpotong"; r2: "tidak perlu dibuat kotak-kotak ... cukup halaman website biasa saja apa adanya"; r3: "di bawah footer ada empty space" |
| 6 | Motif brand (di Kisai: panel webtoon) boleh untuk **hook dan transisi**, tapi jangan dipaksakan ke tampilan website itu sendiri. | r2 |

## 2. Struktur yang disetujui (bisa jadi kerangka, kreatifnya tetap dirancang ulang)

| Bagian | Durasi | Isi Kisai |
|---|---|---|
| Hook "living page" | 3,2 s | 3 panel berisi banner desktop, banner mobile vertikal, logo judul; 13 pergantian sinkopasi (jeda 0,45→0,13 s), transisi irisan miring / push / panel terbelah / hard cut + punch; semua mendarat bersamaan di satu judul + logo menghentak; zoom-through ke hero |
| Slider hero asli | 4,0 s | owl stage digeser per slide, panel mobile ikut, lalu aksi desainer (drag logo dengan guide 120/61, gambar tombol) |
| Brief | 2,2 s | panel token font + warna, zoom-through kuning |
| Moodboard | 6,6 s | swatch → frame "Moodboard", impor 10 cover klien di ketukan 0,4 s, susun eksplorasi layout, 2 drag dengan guide "20", mundur ke frame Home + grid |
| Proses layout | 11 s | pen tool divider hero, cover terbang ke slot kartu, heading diketik, pen tool divider biru, section diseret masuk satu per satu dengan jarak asli, lengkung band Connect, footer, ultra-wide |
| Halaman lain | 13,1 s | 5 halaman apa adanya + balik halaman 3D (0,45 s), lalu Home full-width scroll (≤ 28 px/frame) + push putih |
| Outro | 6,5 s | standar |

## 3. Pelajaran teknis

- **Batas resolusi menentukan bahasa kamera.** Banner hero 1400 px → zoom kamera maksimal ±0,81 di layar 1080; banner mobile 450 px → maksimal ±540 px lebar di layar. Solusi: panel (bukan full-frame raster), energi dari pergantian gambar, bukan dari zoom.
- **Mobile banner vertikal klien** (450×800, 608×1080) adalah aset emas untuk format 9:16. Selalu cari di uploads situs.
- **Joint antar-scene pixel-match:** scene HTML biasa bisa menyamai pose kamera kit.js dengan menyalin matriks `setCam` (translate · perspective · rotX · rotZ · scale · translate) dan drift 0 di sambungan; scene berikutnya me-ramp drift 0→1 dalam 0,6 s. Verifikasi dengan selisih piksel frame terakhir vs frame 0.
- **Time-warp untuk memadatkan scene lama:** `old = t0 + t / k` diterapkan ke aksi, kamera, dan waktu SFX, tanpa menulis ulang koreografi.
- **Tanpa kotak placeholder kosong** juga berlaku untuk panel komik/layout: border + fill muncul bersama kontennya. Grid kolom layout boleh (itu chrome alat).
- **Teks kecil di layar putih luas** saat mengetik = area kosong. Kamera harus close-up ke teks yang diketik.
- Render final dengan shutter adaptif ±60 menit untuk 40 s (scene kit dengan whip/3D paling berat: s2 slider 4 s = 8 menit).

## 4. Proses kerja yang hemat dan efektif

- Sutradara menulis **SPEC_rN.md per putaran revisi**: kutipan feedback owner verbatim → diagnosis → rencana konkret per scene (waktu, aksi, batas resolusi, sambungan). Agen baru per putaran besar, dua agen paralel dengan pembagian file yang tegas.
- Revisi kecil (satu scene, satu parameter) → lanjutkan agen yang sama atau edit langsung.
- Review dengan satu contact sheet kecil per draft + frame di setiap potongan; tetap ditemukan masalah yang dilewatkan agen (panel kosong, area kosong di bawah footer).
- Simpan versi lama sebagai `*_rN.html` supaya bisa kembali.
