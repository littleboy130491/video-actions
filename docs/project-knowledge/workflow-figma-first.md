# Workflow Figma-first (berlaku mulai 1 Des 2026)

Aturan dari owner, menggantikan aturan lama "file Figma klien read-only" di `claude/playbook-video-timelapse.md` (bagian 3, 6, 13.1 dan 17) dan di `AGENTS.md` repo video-actions. Kalau ada yang bertentangan, dokumen ini yang berlaku.

## 1. Aturan utama

1. **Kalau sumbernya link Figma, animasi dibangun langsung di dalam file Figma itu, di page baru.**
   - Buat page baru, misalnya `Imajiner Motion – <tanggal>`.
   - **Jangan pernah mengubah, memindah, atau menghapus page atau node yang sudah ada.** Node sumber hanya disalin (clone) ke page baru, lalu salinannya yang dianimasikan.
2. **Bangun ulang di kode hanya bagian yang benar-benar butuh kontrol atau teknik di luar Figma.** Kalau Figma motion bisa mengerjakannya, kerjakan di Figma.
3. **Sambungkan semua hasil MP4:** klip yang diekspor dari Figma, klip render kode, dan outro standar.

## 2. Pembagian kerja

| Bagian | Default | Kapan pindah ke kode |
|---|---|---|
| Brief / token (warna, tipografi) | Figma | — |
| Elemen halaman muncul satu per satu, kartu masuk, teks stagger | Figma | — |
| Montase halaman lain (berderet seperti kanvas, satu per satu) | Figma | Kalau butuh glide 3D panjang dengan motion blur |
| Hook | Figma bila cukup dengan keyframe | Kalau butuh match-cut atau zoom-through presisi |
| Kursor desainer, mengetik dengan caret dan typo, pen tool menggambar path, pill ukuran dan jarak dari DOM | Kode (engine kit.js) | — |
| Kamera 3D panjang, continuous cut, whip pan, motion blur shutter adaptif | Kode | — |
| Scroll homepage penutup yang harus terbaca (shutterScale) | Kode, atau Figma kalau scroll keyframe-nya sudah cukup halus | — |
| Outro | `Outro Reels Terbaru.mp4` (Drive) | — |

Rekonstruksi HTML (`design/final.html`) **hanya untuk section yang dipakai di scene kode**, bukan seluruh halaman.

## 3. Langkah kerja

1. `create_session`, baca metadata dengan jq, lalu ambil screenshot kecil node brief, Home, dan halaman lain.
2. Sebelum `use_figma`: muat skill `figma:figma-use` dan `figma:figma-use-motion` (plus `figma:figma-3d-transforms` kalau butuh 3D).
3. Buat page baru. Untuk setiap scene buat frame 1080×1920, lalu clone node sumber ke dalamnya. Animasikan anak-anaknya, bukan frame top-level.
4. Draf: `export_video` resolusi kecil dan quality low, lalu ambil frame untuk contact sheet. Final: ukuran penuh, quality high, 30 fps.
5. Scene kode: engine `core/` di repo video-actions (render `--draft` dulu).
6. Encode ulang semua klip dengan setelan identik (`libx264 crf 18 veryfast yuv420p r30 -an`), lalu `concat -c copy`. Sambungan Figma ↔ kode pakai hard cut atau match cut warna, bukan continuous cut.
7. Laporkan ke owner nama page baru di file Figma, supaya timing bisa diubah langsung di Figma.

## 4. Catatan

- Video dari sumber URL live (tanpa Figma) tetap mengikuti `claude/playbook-sumber-url-live.md`.
- Project pertama yang terkena aturan ini: MICO LAW (Margono-Ismawan & Co), 1 Des 2026. Video ini awalnya dimulai dengan workflow lama (rekonstruksi HTML).
- Resep API motion, gotcha (auto-layout, fill VIDEO, track fills), dan helper siap tempel: `pelajaran-sharprindo-figma-motion.md` + `templates/figma/motion-helpers.js` (3–4 Des 2026).
- Build halaman di Figma = **timelapse proses yang bermakna**: setiap elemen muncul lewat aksi desainer pada konten asli (seret gambar asli → ketik/paste teks asli → latar section langsung warna asli → duplikasi Alt-drag + guide → smart guide → ubah fill bila keputusan styling). **Tanpa kotak placeholder abu-abu.** Elemen yang dirancang di detail langsung dipakai di halaman; state (hover dll.) setia pada desain.
- Rest state harus rapi: overlay/slab/kursor tersembunyi atau di luar frame saat timeline tidak diputar (owner membuka page-nya).
