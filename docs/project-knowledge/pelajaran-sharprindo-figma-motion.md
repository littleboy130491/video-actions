# Pelajaran Sharprindo (Shark) — Figma motion, 3–4 Des 2026

Project kedua yang 100 % dibuat di Figma motion (file klien, page baru). Sumber: link Figma PT Sharprindo Dinamika Prima (brief + Home + 10 halaman). Ada tiga versi: A (light canvas build), B (gaya "Bento", dari referensi tutorial Bento Cards), dan **Kombinasi** (versi yang dipilih owner).

## 1. Alur versi Kombinasi (arah yang disetujui owner)
1. **Opening bento** (±3,5 s): dinding 3 kolom bergerak berlawanan arah berisi materi asli situs (produk, foto, peta, 40+). **Tanpa nama klien di judul.** Logo hanya **di dalam kotak oranye**, lalu memudar saat kamera menyelam ke kotak itu (transisi ke design system).
2. **Design system sebagai grid bento** (±3,2 s): kotak digambar dengan garis seleksi, lalu terisi warna + hex dan kartu "Aa". **Tanpa pill lebar kotak dan tanpa indikator gap.**
3. **Build Home sebagai timelapse proses** di kanvas abu ala Figma (#E5E5E5). Di dua titik kamera **menyelam ke detail bento** lalu kembali ke halaman: (a) stat 40+ (counter 0→40 gaya asli), (b) **kartu produk pertama** (Kompresor): gambar ditempatkan, Default → Hover → kembali Default.
   - Produk: ketik label + heading → kamera menyelam ke **slot kartu 1 yang masih kosong** → kartu dirancang di detail → keluar: kartu 1 **langsung terpasang** di halaman (state Default) → kartu 2–4 diduplikasi Alt-drag dari kartu 1, label diketik → kursor menyorot **kartu 2** sampai hover (putih, bar oranye) dan tetap, sama seperti desain.
4. **Halaman lain** menumpuk dengan transisi piston, lalu push putih → outro (awal putih kosong outro dipotong supaya logo langsung masuk).

## 2. Feedback owner yang jadi aturan
- Kombinasi dua versi **bukan ditempel berurutan**: satu proses desain utuh, dan di beberapa bagian masuk ke detail (dive in → detail → dive out ke elemen yang sama yang sudah jadi).
- Build Home harus terasa **timelapse proses kerja**: setiap elemen muncul karena aksi desainer yang terlihat dan **bermakna** pada konten asli: seret gambar asli ke posisinya (seleksi + snap + pill), ketik/paste teks asli, gambar latar section langsung dengan warna aslinya, duplikasi komponen Alt-drag dengan guide jarak, rapikan dengan smart guide, ubah fill hanya bila itu keputusan styling nyata. Elemen yang sekadar slide/fade masuk dianggap "muncul ajaib".
- **Jangan ada kotak placeholder/wireframe abu-abu** ("proses harus ada meaningnya"). Membuat frame halaman di awal boleh; blok konten abu tidak.
- Komponen yang dirancang di detail **langsung dipakai** di halaman: urutannya buat satu elemen → dive ke detail → kembali, elemen itu sudah terpasang → baru duplikat/elemen lain.
- **State harus setia pada desain**: hover hanya muncul di elemen yang memang tampil hover di desain (Sharprindo: kartu 2, bukan kartu 1). Di detail, state yang didemokan dikembalikan ke Default sebelum dipakai di halaman.
- Counter angka (40+, dst.) memakai **gaya tampilan aktual** situs (warna, font, latar) dan menghitung tiap angka (0 → 40), bukan glow/efek dekoratif.
- Brief: jangan menampilkan baris "MODEL Website …".
- Kanvas Figma harus rapi saat tidak diputar (owner membuka page-nya): overlay, slab transisi, dan kursor harus tersembunyi/di luar frame di rest state.

## 3. Resep teknis Figma motion (lihat `templates/figma/motion-helpers.js`)
- Track properti: `node.applyManualKeyframeTrack({type:"PROPERTY",name}, {keyframes})`. Track warna fill: tulis `node.manualKeyframeTracks = {...lama, fills:{0:{keyframes}}}` (bentuk `INDEXED_ITEM` + `field` ditolak untuk fills).
- Easing kustom: `{type:"CUSTOM_CUBIC_BEZIER", easingFunctionCubicBezier:{x1,y1,x2,y2}}`; langkah diskrit: `{type:"HOLD"}`.
- Kamera: frame "cam" 1080×1920 (tanpa clip), pivot skala di tengah. Titik konten (X,Y) ke layar (sx,sy) dengan skala s: `Tx = sx−540 − s(X−540)`, `Ty = sy−960 − s(Y−960)`.
- **Jangan pernah `visible=false` pada anak auto-layout** (sibling reflow → teks bertabrakan). Pakai `opacity=0` dan overlay `layoutPositioning="ABSOLUTE"`.
- Ketik: clip frame per baris + WIDTH bertahap HOLD + caret. Counter: kolom angka di clip frame, TRANSLATION_Y bertahap HOLD (ease-out kubik pada jadwal langkah). Rolling halus membuat angka tetangga terlihat terpotong → hindari.
- Hero 188:1223 berisi **fill VIDEO** (fill gambar di bawahnya hanya poster). Untuk memakai video di frame lain, **clone node-nya**; set fills dengan VIDEO tidak didukung API.
- Retime massal: skrip warp yang memetakan ulang semua `timelinePosition` di subtree (berguna untuk mempercepat atau menyisipkan jeda dive).
- Clone frame top-level ke page lain mempertahankan semua keyframe.
- Kecepatan review: `export_video` WIDTH 360 low fps 10–15 → contact sheet (`templates/figma/contact-sheet.sh`); draf 540 medium 30 fps; final penuh sekali.
- Outro: pakai **`Outro Reels Terbaru - compressed.mp4`** di Drive (folder OUTRO BARU, id `1fzk38Xs4YjyEz8y_KnFPJQRvL5YgzSG_`, 2,6 MB, 7,37 s, 1080×1920) — versi asli 13 MB melebihi batas unduh konektor (10 MB). `download_file_content` menyimpan biner ke file lokal. Outro diawali ±0,9 s putih kosong: potong `-ss 0.85` supaya logo langsung masuk setelah slab putih.
- Alur kerja: delegasi rebuild scene besar ke agen baru dengan handoff singkat bekerja baik (K3b timelapse), tapi selalu review contact sheet sendiri sebelum dikirim.

## 4. Perakitan versi Kombinasi
Klip per scene dipotong ulang di ffmpeg: K3 build [0–A1] → detail 40+ → K3 [A2–B] → detail genset → K3 [B–akhir] → halaman lain. Kamera K3 sudah push-in ke elemen di titik potong; klip detail diberi zoom dive (masuk 1,3→1 dalam 0,3 s, keluar 1→1,35 dalam 0,25 s). Untuk final resolusi penuh, zoom dive sebaiknya dibuat di Figma.
