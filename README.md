# Yolan Make Up & Hairdo: website statis

Papan informasi satu halaman: tanpa login, database, atau form. HTML + CSS + sedikit JavaScript biasa, tanpa proses build.
Animasi GSAP/ScrollTrigger, Motion, dan smooth scroll Lenis dimuat dari CDN; konten tetap bisa dibuka bila CDN tidak tersedia.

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
- Foto baru: letakkan di folder sumber, sesuaikan daftar di `tools/optimize_images.py`, jalankan `python3 tools/optimize_images.py <folder-sumber>` (butuh `pip install pillow opencv-python-headless numpy`), lalu tambahkan entrinya di `gallery` pada `content.js`.

## Placeholder yang perlu diganti
| Placeholder | Lokasi di `content.js` |
|---|---|
| `[AREA LAYANAN]`, `[JAM LAYANAN]`, `[ALAMAT / LOKASI]` | `info` |
| `[CERITA SINGKAT YOLAN: ...]` | `about` |
| `[HARGA PAKET]` (5 paket) | `prices` |
| `[KETENTUAN PEMBAYARAN / DP]` | `steps` (langkah 4) |
| `[AREA LAYANAN DAN KETENTUAN DATANG KE LOKASI]`, `[KETENTUAN WAKTU PEMESANAN]`, `[KETENTUAN TRIAL MAKEUP]`, `[KETENTUAN DP DAN JADWAL ULANG]` | `faq` |
| `[DOMAIN-ANDA]` pada `og:image` | `index.html` (bagian `<head>`). Ganti dengan alamat situs setelah deploy agar preview link di WhatsApp/Instagram muncul. |

Setelah deploy, tambahkan juga `url`, `address`, `openingHours` pada schema LocalBusiness di `index.html` bila datanya sudah ada.

## Transisi
Efek ada di bagian "Transisi" pada `assets/css/style.css` (durasi dan jarak geser bisa diubah di sana). Bila HP/laptop diatur "kurangi gerakan", efek geser dan zoom diganti fade halus. Kalau transisi tidak terlihat, pastikan folder yang dibuka adalah hasil ekstrak zip terbaru: buka `assets/css/style.css` dan cari kata "Transisi".

## Catatan
- Screenshot testimoni menampilkan foto klien di dalam chat. Pastikan klien setuju sebelum dipublikasikan. Nama kontak di bagian atas chat sudah dipotong.
- Jangan embed feed Instagram atau widget pihak ketiga; semua tautan eksternal sengaja hanya berupa tautan biasa.
