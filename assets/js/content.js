/* ISI & PENGATURAN SITUS: ubah teks di file ini saja.
   Teks dalam kurung siku, mis. [HARGA PAKET], adalah placeholder yang belum diisi.
   Setelah semua terisi (atau bila ingin menyembunyikan yang belum), atur hidePlaceholders. */
window.SITE = {
  settings: {
    hidePlaceholders: false, // true = sembunyikan semua baris/bagian yang masih berisi [PLACEHOLDER]
    waMessage: "Halo Kak Yolan, saya melihat website Yolan Make Up & Hairdo dan ingin menanyakan layanan serta jadwal yang tersedia. Terima kasih."
  },
  contact: {
    wa: "628118732333", waShow: "+62 811-8732-333",
    igMua: { url: "https://www.instagram.com/yolan.mua/", handle: "@yolan.mua" },
    igHair: { url: "https://www.instagram.com/yolan.hairdo/", handle: "@yolan.hairdo" }
  },
  info: { area: "[AREA LAYANAN]", hours: "[JAM LAYANAN]", address: "[ALAMAT / LOKASI]" },
  about: "[CERITA SINGKAT YOLAN: latar belakang, gaya riasan, dan hal yang ingin disampaikan ke calon klien]",
  categories: [["akad", "Akad"], ["resepsi", "Resepsi"], ["wisuda", "Wisuda"], ["party", "Party"], ["hairdo", "Hairdo"]],
  services: [
    { title: "Makeup Akad", cat: "akad", photo: "akad-1", text: "Riasan pengantin untuk akad: lembut, rapi, dan serasi dengan busana adat atau kebaya." },
    { title: "Makeup Resepsi", cat: "resepsi", photo: "resepsi-2", text: "Riasan resepsi dengan karakter lebih tegas, untuk tampilan berhijab maupun dengan siger dan mahkota." },
    { title: "Makeup Wisuda", cat: "wisuda", photo: "wisuda-1", text: "Riasan segar dan rapi untuk hari wisuda, termasuk untuk tampilan berhijab." },
    { title: "Makeup Party", cat: "party", photo: "party-1", text: "Riasan untuk pesta, acara keluarga, dan momen spesial lainnya." },
    { title: "Hairdo", cat: "hairdo", photo: "hairdo-2", text: "Tata rambut untuk acara: sanggul, updo, dan pemasangan aksesori seperti tusuk konde serta rangkaian melati." }
  ],
  gallery: [  // src = nama file di assets/img (tanpa -640 / -1200.webp)
    { src: "akad-1", cat: "akad", alt: "Pengantin berbusana adat Sunda dengan siger perak dan rangkaian melati, riasan lembut berlipstik merah muda" },
    { src: "resepsi-1", cat: "resepsi", alt: "Pengantin berhijab ungu tua bermanik-manik dengan pipi merona, berpose tangan di pipi" },
    { src: "resepsi-2", cat: "resepsi", alt: "Pengantin berhijab putih gading dengan mahkota emas dan lipstik merah tua di depan latar glitter perak" },
    { src: "resepsi-3", cat: "resepsi", alt: "Pengantin berhijab dan kerudung renda abu-abu keperakan dengan riasan natural" },
    { src: "wisuda-1", cat: "wisuda", alt: "Riasan wisuda dengan hijab dan kebaya merah marun, lipstik merah muda dan eyeshadow lembut" },
    { src: "party-1", cat: "party", alt: "Riasan pesta dengan eyeliner tegas dan bibir nude, busana off-shoulder warna krem" },
    { src: "hairdo-1", cat: "hairdo", alt: "Sanggul rendah rapi dengan aksesori emas, dilihat dari belakang di depan cermin rias" },
    { src: "hairdo-2", cat: "hairdo", alt: "Sanggul bulat dengan rangkaian melati dan tusuk konde kupu-kupu perak, dilihat dari belakang" },
    { src: "hairdo-3", cat: "hairdo", alt: "Tatanan rambut dengan mawar putih dan untaian melati panjang, riasan glowing dan buket bunga putih" }
  ],
  steps: [
    { t: "Pilih layanan", d: "Lihat portofolio dan tentukan layanan yang kamu butuhkan: makeup, hairdo, atau keduanya." },
    { t: "Kirim pesan lewat WhatsApp", d: "Sebutkan tanggal, jam, dan lokasi acara, jenis layanan, serta foto referensi bila ada." },
    { t: "Cek ketersediaan jadwal", d: "Yolan mengonfirmasi apakah tanggalmu masih tersedia dan menjelaskan detail layanannya." },
    { t: "Konfirmasi dan pembayaran", d: "[KETENTUAN PEMBAYARAN / DP]" }
  ],
  prices: [
    { name: "Makeup Akad", price: "[HARGA PAKET]" },
    { name: "Makeup Resepsi", price: "[HARGA PAKET]" },
    { name: "Makeup Wisuda atau Party", price: "[HARGA PAKET]" },
    { name: "Hairdo", price: "[HARGA PAKET]" },
    { name: "Paket Makeup + Hairdo", price: "[HARGA PAKET]" }
  ],
  testimonials: [  // h = tinggi gambar -480.webp (untuk mencegah layout bergeser)
    { src: "t1", h: 448, alt: "Tangkapan layar chat WhatsApp: klien berterima kasih, suka sekali dengan makeup-nya, dan merasa makin glowing" },
    { src: "t2", h: 648, alt: "Tangkapan layar chat WhatsApp: klien memuji makeup yang bagus dan tetap awet meski perjalanan macet" },
    { src: "t3", h: 815, alt: "Tangkapan layar chat WhatsApp: klien menyebut makeup aman, tidak crack sama sekali, dan bagus" },
    { src: "t4", h: 614, alt: "Tangkapan layar chat WhatsApp: klien berkulit berminyak mengatakan makeup tidak crack dan tidak longsor" },
    { src: "t5", h: 653, alt: "Tangkapan layar chat WhatsApp: klien berterima kasih dan menyebut makeup flawless serta bikin pangling" },
    { src: "t6", h: 392, alt: "Tangkapan layar chat WhatsApp: klien memuji hasil makeup, foto, dan video yang bagus" }
  ],
  faq: [
    { q: "Bagaimana cara memesan?", a: "Kirim pesan lewat WhatsApp berisi tanggal, jam, lokasi acara, dan layanan yang kamu butuhkan. Yolan akan mengonfirmasi ketersediaan jadwal." },
    { q: "Bisa makeup untuk tampilan berhijab?", a: "Contoh tampilan berhijab ada di portofolio kategori Akad, Resepsi, dan Wisuda. Ceritakan kebutuhanmu lewat WhatsApp." },
    { q: "Di mana saja area layanannya?", a: "[AREA LAYANAN DAN KETENTUAN DATANG KE LOKASI]" },
    { q: "Sebaiknya pesan berapa lama sebelum acara?", a: "[KETENTUAN WAKTU PEMESANAN]" },
    { q: "Apakah bisa trial makeup?", a: "[KETENTUAN TRIAL MAKEUP]" },
    { q: "Apakah ada DP dan bagaimana jika jadwal berubah?", a: "[KETENTUAN DP DAN JADWAL ULANG]" }
  ]
};
