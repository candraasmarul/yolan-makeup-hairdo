# Yolan Make up & Hairdo: website statis

Papan informasi satu halaman: tanpa login, database, atau form. HTML + CSS + sedikit JavaScript biasa, tanpa proses build.
Animasi GSAP/ScrollTrigger dan smooth scroll Lenis dimuat dari CDN; konten tetap bisa dibuka bila CDN tidak tersedia. Smooth scroll Lenis hanya aktif untuk mouse/trackpad; di HP memakai scroll bawaan agar ringan.

## Menjalankan di laptop
- Cepat: klik dua kali `index.html`.
- Lebih mirip hosting asli: di folder ini jalankan `python3 -m http.server 8000`, lalu buka http://localhost:8000

## Membuka di HP
HP tidak bisa membuka folder dari laptop begitu saja; situsnya harus "disajikan" lewat jaringan. Ada dua cara:
1. **Satu Wi-Fi dengan laptop (tanpa hosting):** di folder ini jalankan `python3 -m http.server 8000` (Windows: `py -m http.server 8000`). Cari alamat IP laptop (Windows: `ipconfig`, lihat IPv4 Address; Mac: `ipconfig getifaddr en0`), lalu di browser HP buka `http://ALAMAT-IP:8000`. Dengan Live Server di VS Code alamatnya `http://ALAMAT-IP:5500`. Kalau tidak terbuka, izinkan Python/VS Code di firewall dan pastikan HP memakai Wi-Fi yang sama (bukan data seluler atau VPN).
2. **Hosting gratis:** hasilnya link yang bisa dibuka siapa saja, di mana saja (lihat di bawah).

## Deploy gratis
- **Cloudflare Pages (disarankan):** hubungkan repositori GitHub ini, pilih branch `main`, biarkan build command kosong, dan gunakan `.` sebagai build output directory. Setiap push ke `main` akan deploy otomatis. Situs aktif: https://yolan-makeup-hairdo.pages.dev/
- **Netlify:** bisa deploy dengan menyeret folder ke app.netlify.com/drop. Paket gratis mengizinkan penggunaan komersial, tetapi menampilkan badge Netlify.
- **GitHub Pages:** dapat menerbitkan situs statis dari repositori publik, tetapi ketentuannya membatasi penggunaan untuk situs bisnis. Tinjau ketentuannya sebelum memilih hosting ini.
- **Vercel:** paket gratis (Hobby) hanya untuk penggunaan pribadi non-komersial, jadi kurang cocok untuk situs bisnis kecuali memakai paket berbayar.

## Mengubah isi
- Semua teks, placeholder, daftar foto, harga, FAQ: `assets/js/content.js`
- Warna dan font: `assets/css/tokens.css`
- Menyembunyikan bagian yang belum diisi: di `content.js` ubah `hidePlaceholders: false` menjadi `true`. Baris dan section yang masih berisi `[PLACEHOLDER]` (harga, area, jam, FAQ tertentu) otomatis hilang, termasuk menunya.
- Foto baru: letakkan di folder sumber, sesuaikan daftar di `tools/optimize_images.py`, jalankan `python3 tools/optimize_images.py <folder-sumber>` (butuh `pip install pillow opencv-python-headless numpy`), lalu tambahkan entrinya di `gallery` pada `content.js`. Simpan foto dalam format WebP (`nama-640.webp` dan `nama-1200.webp`) agar ringan di HP, lalu tulis nama dasarnya saja, mis. `src: "wisuda-2"`. Foto pertama di `gallery` tampil besar di desktop.

## Placeholder yang perlu diganti
| Placeholder | Lokasi di `content.js` |
|---|---|
| `[JAM LAYANAN]` | `info` |

Selama masih placeholder, baris ini otomatis disembunyikan (`hidePlaceholders: true`). Setelah ada datanya, tambahkan juga `openingHours` pada schema di `index.html`.

## Testimoni
Setiap testimoni punya `label` (judul singkat) dan `q` (kutipan asli dari chat, ejaan sengaja tidak diubah). Screenshot chat tetap bisa dibuka lengkap lewat tombol "Lihat chat asli".

## Transisi
Efek ada di bagian "Transisi" pada `assets/css/style.css` (durasi dan jarak geser bisa diubah di sana). Bila HP/laptop diatur "kurangi gerakan", efek geser dan zoom diganti fade halus. Kalau transisi tidak terlihat, pastikan folder yang dibuka adalah hasil ekstrak zip terbaru: buka `assets/css/style.css` dan cari kata "Transisi".

## Catatan
- Screenshot testimoni menampilkan foto klien di dalam chat. Pastikan klien setuju sebelum dipublikasikan. Nama kontak di bagian atas chat sudah dipotong.
- Jangan embed feed Instagram atau widget pihak ketiga; semua tautan eksternal sengaja hanya berupa tautan biasa.
