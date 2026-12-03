# Konsep Video Motion Before/After: PT Girder Indonesia

**Judul kerja:** "Pracetak" (Precast)
**Format:** 1080×1920, 30 fps, sekitar 38 detik (konten ~32 s + outro Imajiner ~6 s). Dua versi: tanpa audio dan SFX halus.
**Tone:** tenang, presisi, teknik. Tidak mengejek situs lama: yang lama diperlakukan sebagai "tahap konstruksi", bukan kesalahan.

---

## Ide inti

Screenshot lama menampilkan **girder yang sedang diangkat crane** (masih tahap konstruksi). Hero situs baru menampilkan **jalan tol layang yang sudah jadi**. Jadi before/after-nya sudah tersedia di dalam foto klien sendiri: *dari girder yang diangkat menjadi jalan tol yang selesai.*

Metafora geraknya diambil dari bisnis klien sendiri, yaitu **beton pracetak**: elemen dicetak di tempat lain, diangkut, lalu dipasang dengan presisi. Section-section website baru tidak "dibangun" oleh kursor desainer seperti di video AKR/BSB/BYGY. Section itu **datang sebagai segmen jadi**, diturunkan, lalu dikunci di tempatnya.

Pembeda dari video sebelumnya:
- **Tanpa kursor Figma**: bukan timelapse proses desain, melainkan perakitan
- Gerak **mekanis dan linear** (crane, rel, kunci), bukan glide 3D kamera bebas
- Transisi utama berupa **pengangkatan**: halaman lama diangkat keluar frame seperti segmen yang dibongkar
- Alat pembanding: **garis wipe berprofil I-beam** (penampang girder), bukan split screen biasa

---

## Storyboard

| # | Scene | Waktu | Isi | Potongan ke berikutnya |
|---|---|---|---|---|
| S1 | **Before** | 0,0–4,0 | Frame 0 langsung close-up foto hero lama: girder tergantung di dua crane. Kamera pull-back pelan sampai halaman Produk lama terlihat utuh (nav, judul "PRODUK PT GIRDER INDONESIA", daftar teks Beton Pracetak / EPC / Pekerjaan Sipil, blok logo ISO). Scroll pelan satu kali. Datar, tanpa efek, tanpa ejekan | Kamera push kembali ke girder di foto → **MATCH** |
| S2 | **Angkat** | 4,0–6,5 | Kamera mengunci pada balok girder sampai balok jadi garis horizontal di tengah frame. Seluruh halaman lama "tergantung" pada balok itu dan **terangkat ke atas** keluar frame (easeInCubic, sedikit ayunan ≤1°, tanpa memantul). Di baliknya: bidang gradient navy brief (#05061A → #0B0F8C) | **MATCH** (bidang navy sama) |
| S3 | **Cetakan** (brief) | 6,5–10,5 | Token brief masuk sebagai **segmen pracetak di rel horizontal**: kartu #2A2AB8, #1B1B1B, #FFFFFF, kartu gradient, spesimen "Aa" Plus Jakarta Sans Bold dan baris DM Sans. Setiap kartu meluncur linear dari kanan, berhenti tepat di posisi dengan settle 2px dan bunyi "klak" pelan. Kamera akhirnya menembus kartu #2A2AB8 sampai layar penuh biru | **MATCH** (biru #2A2AB8 = latar hero baru) |
| S4 | **Pasang** | 10,5–21,5 | Halaman **Layanan** baru dirakit: hero foto DJI turun dari atas lalu terkunci; judul "Layanan Kami" muncul huruf per huruf dari baseline. Tiga baris layanan (Precast Concrete, EPC, Civil Works) **diturunkan sebagai slab utuh** foto+teks, satu per satu, dalam 3D isometrik ringan (rotX ~22°). Tiap slab diberi garis bantu tipis jarak "0" saat mengunci. Dua sisipan close-up datar: foto beton pracetak tajam, dan angka "20+ / 100+ / 50+ / 8+" berhitung naik dari homepage | **HARD** cut ke shot pembanding |
| S5 | **Bandingkan** | 21,5–27,5 | Tiga pasangan before/after di posisi yang sama, dipisah **garis wipe berprofil I-beam** (putih 60%, 2px) yang menyapu dari kiri ke kanan: (1) daftar teks Produk lama → baris Layanan bergambar, (2) blok logo ISO lama di footer gelap → sertifikat di podium, (3) header lama → header baru. Masing-masing sekitar 2 detik, ritme sama | **CONTINUOUS** ke homepage |
| S6 | **Selesai** | 27,5–32,0 | Homepage baru datar selebar layar, scroll sekali dari "Eager To Excellent" (tol layang) sampai "Mulai Proyek Anda!". Dibuka dan ditutup dengan foto jalan tol jadi, membalas foto girder di S1. Push ke putih 0,25 s | **MATCH** ke outro |
| — | Outro Imajiner | 32,0–38,5 | Video outro brand | — |

**Bookend:** frame pertama berisi girder yang sedang diangkat, frame terakhir konten berisi jalan tol yang sudah jadi. Pesannya tersampaikan tanpa teks.

---

## Bahasa visual

- **Warna:** latar navy gradient dari brief; aksen #2A2AB8; putih untuk garis bantu. Garis bantu memakai putih, bukan merah Figma, karena tidak ada konteks Figma di video ini.
- **Gerak:** linear dengan decel singkat di akhir (seperti crane berhenti), settle maksimal 2px, ayunan maksimal 1°. Tanpa elastic, glow, partikel.
- **Kamera:** sebagian besar ortogonal/isometrik dan tenang. Hanya dua gerakan besar: pull-back S1 dan pengangkatan S2.
- **Tipografi baru:** Plus Jakarta Sans Bold + DM Sans (npm `@fontsource`). Teks lama tetap diambil dari screenshot (piksel), tidak direkonstruksi.
- **Teks overlay:** tidak ada (aturan default). Opsional: label kecil "2019" / "2025" di pojok saat S1 dan S6, putih 45%, kalau label before/after memang diinginkan.

## SFX (versi audio)

Rantai crane pelan di S2, "klak" logam ringan setiap segmen terkunci (S3, S4), satu whoosh panjang di continuous cut S5→S6. Sekitar -24 LUFS, tanpa musik.

---

## Aset

| Aset | Sumber |
|---|---|
| Before: halaman Produk lama (1919×1749) | Drive, folder `1WxdLQGeFztrp4WjryD2QmpIhKfZjOUgW`, file `screencapture-girder-indonesia-2019-05-08-precest-concrete-…png` |
| Brief | Figma `DmcTLNl2qQDTOkvhcxJJxu` node `191:356` |
| Homepage baru "Beranda" (1440×8262) | node `791:919` |
| Halaman Layanan baru (1440×3233) | node `791:1220`, pasangan langsung untuk halaman Produk lama |
| Sertifikat di homepage | node `791:1057` |
| Header baru | instance `791:1019` |

Figma hanya dibaca. Mesin dipakai ulang dari playbook (kit.js, render2.py, sfx.py); yang baru hanya koreografi.

## Catatan dan risiko

- Screenshot lama hanya **satu halaman (Produk)**, resolusi 1919 px. Zoom ke foto girder maksimal sekitar 1,6× sebelum pecah. S2 harus dirancang dalam batas itu (atau sedikit blur sebagai depth of field).
- Kalau ada screenshot **homepage lama**, pasangan perbandingan di S5 bisa lebih kuat (hero lama vs "Eager To Excellent").
- Halaman Layanan baru masih punya teks "Lorem ipsum" di kartu Civil Works pada homepage (bagian Layanan). Hindari close-up di area itu atau pakai halaman Layanan (791:1220) yang teksnya sudah asli.
