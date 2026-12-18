# Arah desain: Yolan Make up & Hairdo
Dasar: logo Yolan. Garis wajah dan sisir berwarna rose gold, wordmark "Yolan" serif cokelat tua, garis tipis, lalu "MAKEUP & HAIRDO" huruf kapital berjarak lebar.

- Huruf: Lustria (judul dan wordmark, paling mirip huruf "Yolan" di logo) + Lato (teks, sama dengan "MAKEUP & HAIRDO" di logo). Keduanya disimpan sendiri di `assets/fonts` (lisensi OFL).
- Warna (diambil dari file logo): cokelat logo #53301C (judul), kakao #2B1810 (hero, cara pesan, kontak), rose gold #CE9982 dengan kilau #F1DDCB dan bayangan #A47965 (garis, tombol, wordmark di latar gelap), porselen #FDFAF8 (latar), bedak #F6ECE6 (section lembut), rose tua #8F5B47 (teks aksen, kontras 5,4:1). Tidak ada lagi hijau WhatsApp: tombol chat memakai rose gold dengan ikon WhatsApp.
- Hero: susunan logo (gambar garis, "Yolan", garis, "MAKEUP & HAIRDO") di latar kakao, dengan tujuh foto berbingkai lengkung yang membentuk kipas di atasnya seperti sisir/siger di logo. Foto dan urutannya diatur di `heroArc` pada `content.js`.
- Bentuk lengkung (arch) dipakai ulang di foto hero, panel layanan, dan foto Tentang, seperti cermin rias.
- Komponen 21st.dev yang diadaptasi (ditulis ulang tanpa React/Tailwind): Halo Arch Hero (kipas foto hero, versi sederhana tanpa 3D/drag), Interactive Image Accordion (Layanan), Quote Crossfade (Testimoni).
- Gerak: satu momen saat halaman dibuka (kipas foto mengembang, lalu logo muncul). Selebihnya hanya menanggapi klik, hover, atau sentuhan. Bila HP/laptop diatur "kurangi gerakan", semua diganti fade singkat.
- Teks: Bahasa Indonesia, hangat dan lugas; tombol memakai kata kerja ("Tanya jadwal lewat WhatsApp").
- Referensi: godly.website (kini diarahkan ke recent.design) tidak memiliki situs MUA/kecantikan yang relevan, jadi arah ini diambil dari logo dan foto Yolan.
