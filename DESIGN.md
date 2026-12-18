# Arah desain: Yolan Make up & Hairdo
Dasar: logo Yolan. Garis wajah dan sisir berwarna rose gold, wordmark "Yolan" serif cokelat tua, garis tipis, lalu "MAKEUP & HAIRDO" huruf kapital berjarak lebar.

- Huruf: Lustria (judul dan wordmark, paling mirip huruf "Yolan" di logo) + Lato (teks, sama dengan "MAKEUP & HAIRDO" di logo). Keduanya disimpan sendiri di `assets/fonts` (lisensi OFL).
- Warna (diambil dari file logo): cokelat logo #53301C (judul), kakao #2B1810 (hero, cara pesan, kontak), rose gold #CE9982 dengan kilau #F1DDCB dan bayangan #A47965 (garis, tombol, wordmark di latar gelap), porselen #FDFAF8 (latar), bedak #F6ECE6 (section lembut), rose tua #8F5B47 (teks aksen, kontras 5,4:1). Tidak ada lagi hijau WhatsApp: tombol chat memakai rose gold dengan ikon WhatsApp.
- Hero: susunan logo (gambar garis, "Yolan", garis, "MAKEUP & HAIRDO") di latar kakao, dengan tujuh foto berbingkai lengkung yang membentuk kipas di atasnya seperti sisir/siger di logo. Foto dan urutannya diatur di `heroArc` pada `content.js`.
- Bentuk lengkung (arch) dipakai ulang di foto hero, panel layanan, dan foto Tentang, seperti cermin rias.
- Komponen 21st.dev yang diadaptasi (ditulis ulang tanpa React/Tailwind): Halo Arch Hero (kipas foto hero, versi sederhana tanpa 3D/drag), Interactive Image Accordion (Layanan), Quote Crossfade (Testimoni).
- Gerak (atas permintaan klien, transisi di setiap elemen): momen utama saat halaman dibuka (kipas foto mengembang, logo naik, garis tergambar). Saat discroll tiap bagian muncul sekali: judul naik dari balik garis, foto terbuka seperti tirai dari bawah (mengulang bentuk lengkung), daftar muncul berurutan 50-150 ms. Kurva: ease-out kuat cubic-bezier(.23,1,.32,1) untuk masuk, ease-in-out cubic-bezier(.77,0,.175,1) untuk tirai. Teks <=0,6 dtk (NN/g: fade >0,5 dtk terasa lambat). Bila "kurangi gerakan" aktif, semuanya jadi fade singkat tanpa geser.
- Teks: Bahasa Indonesia, hangat dan lugas; tombol memakai kata kerja ("Tanya jadwal lewat WhatsApp").
- Referensi: godly.website (kini diarahkan ke recent.design) tidak memiliki situs MUA/kecantikan yang relevan, jadi arah ini diambil dari logo dan foto Yolan.
