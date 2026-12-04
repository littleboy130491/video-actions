# Standar Minimum Video Motion Imajiner

Video-video di bawah ini adalah **batas bawah kualitas**. Setiap project baru wajib minimal setara, dan harus berusaha **lebih baik** di setidaknya satu aspek yang terukur (continuous improvement). Baca dokumen ini bersama `claude/playbook-video-timelapse.md` sebelum memulai video apa pun.

## 1. Video acuan (sudah tayang)

YouTube Shorts: t0YQyeO7bqg · 2ahtYb0RrcI · _KFdrIivAHA · Wt36zd48njk · rMDNUuknXGU · kFSXsWmq1FY · dC2-OhFVkC0 (`https://youtube.com/shorts/<id>`). Pemetaan link ↔ project belum dicatat.

File MP4 ada di Google Drive, folder **Video Acuan Imajiner (standar minimum)** (`1q24irGu64AqNQ0Z46yEZpR8lSPWJ5KOf`). Nama file masih bawaan WhatsApp.

| File Drive | Project | Resolusi | Durasi | Gaya |
|---|---|---|---|---|
| VID-20261112-WA0011.mp4 | AKR Gallery West | 480×854 (kompresi WA) | 38,9 s | Skyscanner: bento brief emas, glide 3D, montase miring |
| VID-20261113-WA0011.mp4 | BYGY (PT Be Best International) | 480×854 (kompresi WA) | 41,2 s | Naver + proses: bidang pink, tipografi raksasa, halaman tumbuh kumulatif |
| VID-20261116-WA0001.mp4 | Promindo | 1080×1920 | 38,9 s | Merah: mug produk di frame 0, mengetik di kanvas putih, kartu token + kurva easing, 3D, grid logo klien |
| VID-20261116-WA0003.mp4 | PT Indoaroma Mekar Wangi | 1080×1920 | 38,9 s | Hijau/krem: close-up "Trusted", kartu token (Cormorant/Montserrat), hero parfum, 3D, montase kanvas |
| VID-20261116-WA0006.mp4 | TFCA Sumatera | 1080×1920 | 39,0 s | Hijau hutan: logo di frame 0, kartu warna neon, foto udara hutan, angka konservasi |
| VID-20261116-WA0009.mp4 | Telematika (TeAM) | 1080×1920 | 47,7 s | Obys: foto lapangan gelap, flash oranye, tipografi raksasa diketik, potongan cepat, halaman datar |
| VID-20261116-WA0010.mp4 | Taspen Properti | 1080×1920 | 40,1 s | Biru/kuning terang: kartu Aa + Color System, drawRect besar, kartu 3D, montase halaman |

Bima Sakti Bahari (BSB) tidak ada di set ini. Untuk AKR dan BYGY, render 1080×1920 asli lebih baik dipakai kalau masih ada. Kisai Entertainment (Nov 2026, 46,6 s), Balai Kartini (Nov 2026, 40,3 s), Bhumi Phala Perkasa (Des 2026, 41,5 s) dan PT Asia Sukses Megatama (Des 2026, 36,0 s) belum masuk folder ini.

## 2. Standar minimum (ciri yang ada di semua video)

- **Durasi 39–41 s** (Telematika 47,7 s dan Kisai 46,6 s sebagai pengecualian; ASM 36 s atas permintaan owner agar tempo lebih cepat), vertikal 1080×1920, 30 fps.
- **Frame 0 langsung kuat:** produk, foto, logo brand, atau judul yang sedang diketik. Tanpa layar hitam kosong.
- **Brief sebagai motion token:** kartu font (Aa), swatch warna dengan hex, dan sering kurva easing. Warna brand klien jadi warna video.
- **Proses membangun terlihat:** kursor tunggal dengan name tag, seleksi biru dengan pill ukuran, mengetik, foto ditempatkan ke frame.
- **Skala shot bervariasi:** extreme close-up teks ↔ medium hero ↔ halaman 3D miring ↔ montase halaman di kanvas.
- **Penutup:** homepage penuh di-scroll, lalu push ke putih dan outro Imajiner (logo → "Consult Now" dengan kolase website), ±6,5 s.
- Tanpa label overlay, tanpa glow, sparkle, atau elastic.

## 3. Celah yang terlihat di contact sheet (jangan diulang)

Dicek dari 24 frame per video. Perlu dikonfirmasi di frame resolusi penuh sebelum dijadikan aturan.

| Video | Detik | Masalah |
|---|---|---|
| Indoaroma | ±0,0 dan ±21,1 | Teks tampak **dobel ekspos** ("WWhatt EEver BBe", "Trusted" berbayang). Kemungkinan motion blur mencampur dua posisi teks |
| Indoaroma | ±14,6–19,5 | Halaman 3D dengan **lempeng putih besar** di bawahnya (bagian halaman yang belum dibangun tampil sebagai putih solid) |
| TFCA | ±16–22 | Beberapa frame **setengah kosong** (hitam/putih luas) di samping konten |
| TFCA | 0,0 | Dibuka dengan logo statis di hitam. Masih kuat, tapi lebih lemah dari hook berupa aksi |
| BYGY | ±20–24 | Frame sangat blur saat whip/transisi; cek apakah sapuan disengaja atau dobel ekspos |
| Taspen | 0,0 | Dibuka dengan kartu token brief, bukan aksi atau visual hero |
| Kisai r0 | ±4,8–20,8 | 16 s membangun halaman di kanvas, art klien kecil dan sekali lewat → "monoton dan biasa" |
| Kisai r1 | ±10–16 | Slogan klien diketik di panel komik → **terkesan Imajiner yang membuat webtoon** (misleading) |
| Kisai r1 | ±25–34 | Scroll cepat potongan halaman lain → membingungkan |
| Balai Kartini r3 | 0–9,9 | Hook "fotografer" dengan 14 foto + burst → **terlalu cepat dan membingungkan**. Disetujui setelah jadi 3 foto dalam 4 s |
| Bhumi Phala v1 | ±40 % durasi | Subjek kecil mengambang di kanvas gelap kosong ("dev preview"); grid 4 %/7 % dan garis dimensi tipis tak terbaca di HP |
| ASM d1 | 0–4 | Hook foto + logo brand-brand distributor di awal → owner: **kurang cocok**, diganti animasi logo klien |
| ASM d1 | ±9–20 | Elemen section hanya fade/rise ("muncul seperti magic"), zoom memotong logo, glide miring memotong halaman |
| ASM d1–d2 | ±22–28 | Hard cut antar-scene halaman dan glide kanvas halaman lain → "patah", "kaku", halaman tidak terbaca |

## 4. Aturan

1. **Tidak boleh di bawah acuan.** Cek dengan checklist review (playbook bagian 11) dan bandingkan contact sheet video baru dengan contact sheet acuan terdekat. Pastikan tidak ada celah di bagian 3.
2. **Setiap project menetapkan target peningkatan** di awal, dan menuliskannya di SPEC (1–3 poin). Contoh aspek:
   - **Hook:** frame 0 lebih kuat, aksi langsung terjadi.
   - **Kamera:** gerakan atau transisi baru yang belum pernah dipakai.
   - **Keterbacaan:** teks lebih tajam di ponsel, scroll penutup lebih terbaca.
   - **Konsep:** motif brand atau bookend yang lebih kuat (misalnya girder → jalan tol).
   - **Kerapian teknis:** tanpa lompatan kamera, tanpa ghosting, tanpa area kosong.
   - **Efisiensi:** waktu produksi atau token lebih sedikit dengan kualitas setara.
   - **Audio:** SFX lebih presisi terhadap aksi.
3. **Beda, bukan template.** Video acuan sudah memakai banyak pola yang mirip (kartu token → hero → 3D → montase → scroll). Project berikutnya harus mengubah setidaknya struktur atau gaya, tidak hanya warna (playbook bagian 15 dan 16).
4. **Art-led bila asetnya kuat.** Kalau klien punya artwork, produk, atau foto yang kuat (termasuk slider hero dan banner mobile vertikal), aset itu jadi bintang dengan ritme cepat; proses build tidak boleh mendominasi (lihat `claude/pelajaran-kisai-art-led.md`). Pengecualian: untuk distributor multi-brand, foto/logo brand yang dijual klien **bukan** pembuka yang tepat (ASM); buka dengan logo klien sendiri.
5. **Proses desain harus terbaca sebagai berpikir desain:** layout grid, keputusan peletakan section (drag + snap + jarak asli), dan minimal satu detail signature situs yang dibuat di layar (misalnya divider digambar dengan pen tool dari path asli). **Setiap section** dibangun dengan aksi (draw frame + pill ukuran, place image, ketik dengan caret, drag-snap) — tidak boleh hanya fade.
6. **Jujur soal peran:** Imajiner adalah agensi web design. Produk/konten klien selalu tampil sebagai materi yang disusun desainer, tidak pernah seolah dibuat Imajiner.
7. **Halaman lain tampil apa adanya**, satu per satu dengan transisi yang jelas, tanpa dipotong, tanpa area kosong di bawah footer. Preferensi owner (ASM): per halaman sebagai scene full-width (bagian atas saja, ±1,4 s) dengan transisi konsisten, bukan glide kanvas.
8. **Hook pendek dan terbaca:** target owner ±4 s. Satu aksi per ketukan (±0,8 s per shot), maksimal 3–4 shot sebelum masuk brief.
9. **Sembunyikan bagian situs yang kosong atau belum siap** (section atau halaman tanpa isi), baik di homepage maupun montase halaman lain.
10. **Setelah project selesai**, isi log di bawah.

## 5. Log peningkatan per project

| Tanggal | Project | Target peningkatan | Tercapai? | Pelajaran untuk project berikutnya |
|---|---|---|---|---|
| 2026-11-27 | Kisai Entertainment (sumber URL live) | Konsep motif brand (panel webtoon); hook berupa aksi di frame 0; scroll penutup ≤ 28 px/frame | Ya, setelah 3 revisi. Konsep, hook ritmis, dan keterbacaan tercapai; durasi 46,6 s melebihi standar | Mulai dari aset terkuat klien dan ritme; rencanakan berpikir desain (grid, peletakan, divider) sejak SPEC awal; cek setiap adegan terhadap risiko misleading peran; detail di `claude/pelajaran-kisai-art-led.md` |
| 2026-11-30 | Balai Kartini (sumber URL live, venue acara, situs buatan Imajiner) | Hook dari footage asli klien; video hero tetap berputar di dalam halaman saat build dan scroll; transisi pintu (doors) sebagai motif venue | Ya, 40,3 s. Final setelah 6 draf: hook "fotografer" (live → shutter → freeze → foto diletakkan di sisi) 3 foto + logo dalam 4 s, pintu menutup ke brief, halaman Package disembunyikan | Video hero klien (HLS di Bunny CDN) bisa diunduh langsung dengan ffmpeg. `http.server` tidak mendukung Range: video harus dimuat sebagai blob agar bisa di-seek per frame. Mulai hook sesingkat mungkin; owner lebih suka satu ide jelas daripada banyak shot |
| 2026-12-01 | Bhumi Phala Perkasa (sumber URL live, industri/engineering) | Konsep "engineering drawing" (kanvas grafit bergrid, garis dimensi emas dengan nilai DOM asli, crane lift 2×); hook aksi di frame 0; tanpa ghosting, scroll ≤ 28 px/frame | Ya, 41,5 s. Disetujui di draf v2 setelah 1 putaran revisi dari 3 reviewer (motion 6,5 · AD 5,5 · marketing 6,5 di v1). Permintaan owner: logo distributor tampil berwarna lalu diubah jadi hitam-putih lewat slider "Saturation" (sesuai CSS grayscale asli situs) | Swarm: A clone, B brief/halaman/outro, C scene paralel; revisi oleh 2 agen baru dengan kepemilikan file terpisah + NOTES untuk pose sambungan. Aturan skala: subjek ≥ 60 % lebar frame, grid ≥ 6 %/11 %, pill dimensi ≥ 40 px, name tag ±44 px. Momen "efek CSS asli dibuat di layar" (grayscale) disukai owner — cari efek serupa di situs berikutnya |
| 2026-12-02 | PT Asia Sukses Megatama (link Figma, distributor industrial multi-brand) — **project pertama 100 % Figma motion** (page "Imajiner Motion – 2 Des 2026") | Seluruh video di Figma tanpa rekonstruksi HTML; motif sapuan merah diagonal; pin peta Jangkauan Mitra jatuh satu per satu sebagai detail signature | Ya, 36,0 s (SFX + tanpa audio). Final setelah 4 draf: pembuka logo ASM → brief → build Home dengan kursor (hero ±2,8 s, tiap section ±1 s dengan draw/pill/place/ketik/drag-snap) → pin peta → 6 halaman lain per scene full-width dengan sapuan merah → push putih → outro, tanpa kembali ke Home | Figma motion: pivot scale/rotasi di tengah node; TextStagger `timelineOffset` terbaca 0 dan teks tampil penuh sebelum mulai → ketik dengan salinan per baris yang di-clip + caret; TRANSLATION besar pada vektor kadang "nyangkut" → sembunyikan dengan OPACITY HOLD; hindari node berotasi yang ditranslasikan. Owner: tempo cepat setelah hero, proses di setiap section, halaman lain per scene, tidak perlu scroll Home di akhir. Tanpa motion blur → hindari kamera cepat. SFX disintesis numpy dari waktu keyframe (klik seleksi, ketik, drop, sapuan) |
| 2026-12-03/04 | PT Sharprindo Dinamika Prima / Shark (link Figma, mesin industri & pertanian) — Figma motion, 3 versi | Hook dari aset produk asli (produk dijatuhkan ke kartu + hover asli) dan efek UI asli dibuat di layar; lalu versi gaya Bento dari referensi owner; akhirnya **Kombinasi** | Berjalan (draf Kombinasi #7, menunggu final). Arah final: opening bento (logo hanya di kotak oranye, memudar saat dive) → design system bento tanpa pill ukuran/gap → build Home sebagai timelapse proses tanpa kotak abu dengan 2 dive ke detail bento (counter 40+ gaya asli; kartu 1 Kompresor dirancang di detail lalu langsung dipakai, hover hanya di kartu 2 sesuai desain) → halaman lain piston | Detail di `pelajaran-sharprindo-figma-motion.md`. Jangan sembunyikan anak auto-layout (pakai opacity 0). Setiap elemen build harus punya sebab yang terlihat (timelapse), bukan slide/fade sendiri. Kombinasi = satu proses utuh + dive ke detail, bukan dua video ditempel. Helper motion siap pakai: `templates/figma/motion-helpers.js` |
