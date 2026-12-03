# Lampiran Playbook: Sumber dari URL Live (tanpa Figma)

Lampiran untuk `claude/playbook-video-timelapse.md`. Klien tidak selalu memberi link Figma. Kalau yang ada hanya **URL website yang sudah live**, situs itu harus **di-clone dulu** menjadi HTML statis yang memenuhi kontrak `design/final.html` (playbook bagian 4). Setelah itu engine, storyboard, render, dan checklist tetap sama.

---

## 1. Input yang perlu disiapkan

| Input | Keterangan |
|---|---|
| URL halaman utama | Bintang utama video (biasanya Home) |
| URL halaman lain (opsional) | Untuk montase atau reveal |
| Lebar desktop acuan | Default 1440px. Pakai 1200px kalau situsnya memang dibatasi segitu |
| Izin | Situs milik klien Imajiner atau ada izin pemiliknya. Hasil clone hanya untuk render video, tidak dipublikasikan |

## 2. Di mana clone dijalankan

Cek dulu dengan `curl -sI <url>` dari workspace. Di project Kisai (Nov 2026) workspace cloud **bisa** menjangkau situs klien dan Google Drive (`drive.usercontent.google.com`), jadi clone dan unduh outro bisa langsung di sana. Kalau diblokir allowlist, jalankan di Claude Code lokal, server Hermes, atau GitHub Actions (`littleboy130491/video-actions`).

## 3. Langkah clone

### 3.1 Tangkap (capture)
1. Playwright (Chrome) di viewport lebar acuan.
2. Tolak cookie banner (pilih opsi yang paling menjaga privasi), tutup popup dan chat widget.
3. **Scroll pelan sampai bawah** untuk memicu lazy-load dan animasi reveal, lalu kembali ke atas. Tunggu `document.fonts.ready` dan `networkidle`.
4. Simpan:
   - `ref/live_ref.png`: screenshot full-page, sebagai acuan perbandingan.
   - **Cara yang terbukti (Kisai):** `browser.new_context(record_har_path=..., record_har_content="embed")`, lalu setelah scroll simpan `page.content()` (DOM yang sudah dibekukan). Script Python membongkar HAR ke `site/<path>` dan mengganti `https://domain/` menjadi `/site/` di HTML dan semua CSS (hapus query `?ver=`). Hasilnya mirip SingleFile tanpa paket tambahan.
   - SingleFile CLI (`npx single-file-cli`) **ditolak** oleh pengaman sesi di workspace cloud; jangan diandalkan.

### 3.2 Bekukan (freeze)
Ubah `raw.html` menjadi `final.html` yang statis dan deterministik:
- Hapus semua `<script>`, tracker, iframe pihak ketiga (maps, video embed diganti poster/screenshot), cookie banner, chat widget.
- **Lazy image:** salin `data-src`/`data-srcset` ke `src`, hapus `loading="lazy"`. Plugin **Perfmatters** memasang placeholder `src="data:image/svg+xml..."` + `data-src`; placeholder ini tidak ikut terganti oleh `currentSrc`, jadi ganti dengan regex di HTML (Kisai: 83 gambar).
- Matikan semua animasi: `*{animation:none!important;transition:none!important}`. Hapus kelas `elementor-invisible`.
- Header `position:fixed/sticky` diubah jadi `absolute` di atas halaman.
- Slider/carousel dikunci (owl: `trigger('stop.owl.autoplay')`). Marquee dihentikan.
- Background `html/body/#page` dibuat transparan (`<style id="kfix">`), dan `#page{position:relative}`, supaya halaman bisa "tumbuh" di kanvas engine (latar putih frame digambar sendiri).
- Font: ekstrak woff2 ke `fonts/` (cek nama keluarga dari `@font-face` di CSS yang sudah diunduh).

### 3.3 Normalisasi ke kontrak
- Script Playwright menelusuri DOM, lalu memberi `data-el` pada heading, tombol, foto, kartu, item nav (cari lewat teks + posisi), lalu menyimpan DOM hasilnya sebagai `final.html`.
- Situs live memakai **layout flow**. Saat engine "membangun" elemen, sembunyikan dengan `opacity`/`visibility`/`clip-path`, **jangan `display:none`**.
- **Unit `vh` = jebakan.** Engine memuat halaman di iframe setinggi seluruh halaman, jadi `100vh` ≈ tinggi halaman. Di Kisai kartu flip-box `54vh` memanjang ribuan piksel. Cari aturan `vh` di CSS (`grep -o '[^{}]*{[^}]*[0-9.]vh[^}]*}'`) dan kunci ke nilai px pada viewport acuan (900px tinggi).
- Engine `kit.js` disalin ke `engine/` project dan diberi opsi `initW` (lebar iframe awal = lebar acuan) dan `extra: 0`, supaya situs responsif tidak reflow ke lebar 1200/1620.
- Lingkaran dan garis dekoratif yang berupa gambar tidak bisa "digambar" dengan stroke. Pilih aksi lain atau buat ulang sebagai SVG.

### 3.4 Verifikasi
- Screenshot full-page `final.html` dengan semua request non-localhost diblokir → bandingkan berdampingan dengan `live_ref.png`. Iterasi sampai tidak ada bagian yang hilang, bergeser, atau kosong.
- Screenshot full-page untuk scroll penutup diambil **setelah** `Promise.all(img.decode())`, kalau tidak sebagian gambar masih kosong.

## 4. Pengganti brief Figma (scene token)

Tanpa node brief, token diambil dari situs live:
- **Warna:** warna tombol utama, latar section, dan warna heading dari computed style (Kisai: #4B3C91, #4FB4CE, #6EC1E4, #FFB51F).
- **Tipografi:** `font-family`, ukuran, dan weight dari heading dan body.
- **Kata kunci:** dari tagline hero atau meta description, atau tanyakan ke user.

## 5. Halaman lain (montase)

Screenshot full-page per URL di lebar acuan (1x cukup, karena tampil kecil). Lebar halaman tidak boleh terpotong, yang dipotong tingginya saja (pelajaran BYGY).

## 6. Opsi hybrid (playbook bagian 17)

Kalau sebagian scene mau dianimasikan di Figma, clone bisa diimpor ke **file Figma milik Imajiner** dengan `html_to_figma`. Jangan pernah ke file klien.

## 7. Risiko dan batasan

| Masalah | Penanganan |
|---|---|
| Foto hanya 1x (Kisai: hero 1400px) | Zoom ≤ 1,85× pada logo/vektor, ≤ 1,4× pada foto; atau bingkai close-up sebagai panel |
| Konten dinamis berubah (harga, berita, jam) | Clone sekali, simpan hasilnya, jangan clone ulang di tengah project |
| Situs diproteksi bot/Cloudflare | Jalankan di Claude Code lokal dengan browser biasa, atau minta akses staging. Jangan mem-bypass proteksi |
| Font berlisensi tidak bisa diambil | Padanan terdekat, catat sebagai batasan ke klien |
| Layout responsif berubah di lebar lain | Selalu render di satu lebar acuan yang sama untuk semua scene |
| Video "proses desain" dari situs live | Tetap boleh dipresentasikan sebagai proses membangun; hindari mengklaim detail proses yang tidak terjadi |
| Format `window.SFX` | Objek `{clicks:[t], ticks:[t], typing:[[a,b]], whoosh:[[t,dur,amp]]}`, bukan array event |
