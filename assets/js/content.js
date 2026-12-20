/* ISI & PENGATURAN SITUS: ubah teks di file ini saja.
   Teks dalam kurung siku, mis. [HARGA PAKET], adalah placeholder yang belum diisi.
   Setelah semua terisi (atau bila ingin menyembunyikan yang belum), atur hidePlaceholders. */
window.SITE = {
  settings: {
    hidePlaceholders: true, // true = sembunyikan semua baris/bagian yang masih berisi [PLACEHOLDER]
    waMessage: "FORM BOOKING MAKEUP / HAIRDO\n• Nama Klien:\n• No. WhatsApp:\n• Tanggal Acara:\n• Jam Selesai Makeup: (Wajib diisi agar bisa diatur jadwal mulainya)\n• Jenis Acara: (Contoh: Wisuda / Kondangan / Lamaran / Prewedding / Bridesmaid)\n• Layanan yang Dipilih: (Makeup Only / Hairdo Only / Makeup + Hairdo / Hijabdo)\n• Jumlah Orang:\n• Lokasi Pengerjaan: (Home Service - sertakan alamat lengkap / Datang ke Studio)\n• Instagram: (Opsional, untuk referensi & tag hasil makeup)\n\nNote: Slot dianggap terkunci setelah melakukan pembayaran DP"
  },
  contact: {
    wa: "628118732333", waShow: "+62 811-8732-333",
    igMua: { url: "https://www.instagram.com/yolan.mua/", handle: "@yolan.mua" },
    igHair: { url: "https://www.instagram.com/yolan.hairdo/", handle: "@yolan.hairdo" }
  },
  info: { area: "Jabodetabek", hours: "[JAM LAYANAN]", address: "Jl. Lagga No. 19A, RT 007/RW 002, Lenteng Agung, Jagakarsa, Jakarta Selatan 12610" },
  about: {
    tagline: "Cantik versimu sendiri.",
    paragraphs: [
      "Halo, saya Yolan, makeup artist dan hairdo artist profesional bersertifikat.",
      "Saya menekuni dunia rias sejak 2023 dan mendapat sertifikasi dari @frillakamila_wedding. Sejak itu saya sudah merias klien di berbagai acara.",
      "Dari situ saya belajar bahwa setiap orang punya karakter wajah dan gaya sendiri. Karena itu saya selalu mulai dengan ngobrol soal acara dan tampilan yang kamu inginkan, lalu menyesuaikan riasan dan tatanan rambut dengan wajah dan busanamu. Kamu tetap terlihat seperti dirimu sendiri, hanya lebih segar.",
      "Ceritakan gayamu, saya siap menemani hari spesialmu."
    ]
  },
  heroArc: ["resepsi-1", "wisuda-1", "resepsi-2", "akad-1", "foto3", "hairdo-3", "party-1"],  // foto di lengkung hero (urutan kiri ke kanan, tengah = paling atas)
  categories: [["akad", "Akad"], ["resepsi", "Resepsi"], ["wisuda", "Wisuda"], ["party", "Party"], ["hairdo", "Hairdo"]],
  services: [
    { title: "Makeup Akad", cat: "akad", photo: "foto3", text: "Riasan pengantin untuk akad: lembut, rapi, dan serasi dengan busana adat atau kebaya." },
    { title: "Makeup Resepsi", cat: "resepsi", photo: "resepsi-1", text: "Riasan resepsi dengan karakter lebih tegas, untuk tampilan berhijab maupun dengan siger dan mahkota." },
    { title: "Makeup Wisuda", cat: "wisuda", photo: "wisuda-1", text: "Riasan segar dan rapi untuk hari wisuda, termasuk untuk tampilan berhijab." },
    { title: "Makeup Party", cat: "party", photo: "party-1", text: "Riasan untuk pesta, lamaran, bridesmaid, acara keluarga, dan momen spesial lainnya." },
    { title: "Hairdo", cat: "hairdo", photo: "hairdo2", text: "Tata rambut untuk acara: sanggul, updo, hijabdo, dan pemasangan aksesori seperti tusuk konde serta rangkaian melati." }
  ],
  gallery: [  // src = nama file di assets/img; bisa nama dasar WebP atau nama JPG langsung. Foto pertama tampil besar di desktop.
    { src: "resepsi-2", cat: "resepsi", alt: "Pengantin berhijab putih gading dengan mahkota emas dan lipstik merah tua di depan latar glitter perak" },
    { src: "akad-1", cat: "akad", alt: "Pengantin berbusana adat Sunda dengan siger perak dan rangkaian melati, riasan lembut berlipstik merah muda" },
    { src: "resepsi-1", cat: "resepsi", alt: "Pengantin berhijab ungu tua bermanik-manik dengan pipi merona, berpose tangan di pipi" },
    { src: "resepsi-3", cat: "resepsi", alt: "Pengantin berhijab dan kerudung renda abu-abu keperakan dengan riasan natural" },
    { src: "foto3", cat: "akad", alt: "Riasan pengantin dengan kebaya putih, veil, sanggul samping, dan lipstik warna peach" },
    { src: "wisuda-1", cat: "wisuda", alt: "Riasan wisuda dengan hijab dan kebaya merah marun, lipstik merah muda dan eyeshadow lembut" },
    { src: "wisuda-2", cat: "wisuda", alt: "Makeup wisuda dengan hijab krem, toga biru, dan kebaya renda warna krem" },
    { src: "wisuda-3", cat: "wisuda", alt: "Makeup wisuda dengan hijab cokelat dan busana batik, berpose di depan tirai bermotif" },
    { src: "wisuda-4", cat: "wisuda", alt: "Makeup wisuda dengan hijab krem dan busana satin warna emas" },
    { src: "party-1", cat: "party", alt: "Riasan pesta dengan eyeliner tegas dan bibir nude, busana off-shoulder warna krem" },
    { src: "hairdo-1", cat: "hairdo", alt: "Sanggul rendah rapi dengan aksesori emas, dilihat dari belakang di depan cermin rias" },
    { src: "hairdo1", cat: "hairdo", alt: "Tata rambut bergelombang panjang dengan kepang dan kebaya hijau toska, dilihat dari belakang" },
    { src: "hairdo2", cat: "hairdo", alt: "Sanggul klasik dengan kebaya hijau toska, dilihat dari belakang" },
    { src: "hairdo-3", cat: "hairdo", alt: "Tatanan rambut dengan mawar putih dan untaian melati panjang, riasan glowing dan buket bunga putih" }
  ],
  steps: [
    { t: "Pilih layanan", d: "Lihat portofolio dan tentukan layanan yang kamu butuhkan: makeup, hairdo, atau keduanya." },
    { t: "Kirim pesan lewat WhatsApp", d: "Sebutkan tanggal, jam, dan lokasi acara, jenis layanan, serta foto referensi bila ada." },
    { t: "Cek jadwal", d: "Yolan mengonfirmasi ketersediaan jadwal. Bila menyewa busana, fitting atau survei busana bisa dilakukan sebelum DP, maksimal mencoba 2 busana." },
    { t: "DP dan pelunasan", d: "Booking tetap setelah DP 30% dari total tagihan. Untuk sewa busana, DP maksimal 2 × 24 jam setelah fitting. Pelunasan paling lambat H-7 acara." }
  ],
  priceGroups: [
    {
      title: "Paket Perorangan",
      items: [
        { name: "Makeup Reguler", detail: "Wisuda, lamaran, atau among tamu", price: "Rp 300.000" },
        { name: "Makeup Bride", detail: "Makeup saja", price: "Rp 600.000" },
        { name: "Hairdo", detail: "Tanpa prosesi adat, tanpa melati", price: "Rp 250.000 / Rp 300.000" }
      ]
    },
    {
      title: "Paket Combo",
      items: [
        { name: "Makeup Reguler", detail: "Minimum 3 orang", price: "Rp 250.000/orang" },
        { name: "Makeup Bride + Busana Pengantin CPP & CPW (Regular)", price: "Rp 2.000.000" },
        { name: "Makeup Bride + Busana Pengantin CPP & CPW (Luxury)", price: "Rp 2.500.000" },
        { name: "Retouch / Touch Up", price: "Rp 200.000" },
        { name: "Hairdo Koto Gadang / Suntiang Melayu", price: "Rp 900.000" },
        { name: "Hairdo Sunda / Jawa / Betawi / Palembang / Bali / Suntiang Padang (Bando)", price: "Rp 1.300.000" },
        { name: "Hairdo Suntiang Padang (Tusuk)", detail: "Termasuk melati asli", price: "Rp 1.700.000" }
      ]
    },
    {
      title: "Add-on Busana",
      items: [
        { name: "Busana Ibu (2) & Bapak (2)", price: "Rp 1.500.000" },
        { name: "Busana Penerima Tamu", price: "Rp 200.000" },
        { name: "Busana Among Pria / Wanita", price: "Rp 300.000" }
      ]
    }
  ],
  priceTerms: [
    "Untuk area luar Jakarta, ada biaya tambahan jasa pengiriman busana. Busana dikembalikan maksimal H+1 acara (total masa sewa 3 hari). Keterlambatan dikenakan Rp 200.000 per hari.",
    "Fitting atau survei busana diperbolehkan sebelum DP, maksimal mencoba 2 busana.",
    "Booking tetap dengan DP 30% dari total tagihan, maksimal 2 × 24 jam setelah fitting. Jika belum ada DP, busana dapat disewakan kepada klien lain.",
    "Pelunasan paling lambat H-7 acara.",
    "Deposit Rp 300.000. Deposit dikembalikan setelah busana kembali dalam keadaan baik, lengkap, dan tepat waktu. Proses pengembalian maksimal H+2.",
    "Kembalikan busana dan aksesori menggunakan tempat atau tas yang disediakan. Busana tidak perlu dicuci. Buang melati dan jangan masukkan ke tas atau kotak aksesori/busana.",
    "Kerusakan, noda berlebihan, atau kehilangan busana/aksesori saat dipakai menjadi tanggung jawab klien dan harus diganti senilai harga barang.",
    "Pembatalan: DP hangus dan tidak dapat dikembalikan.",
    "Biaya lokasi makeup dan hairdo di luar Depok: Rp 10.000 per km."
  ],
  testimonials: [  // h = tinggi gambar -480.webp; label + q = kutipan asli dari chat (ejaan sengaja dibiarkan)
    { src: "t1", label: "Awet dan makin glowing", q: "sukaa bangett aku sama makeup nyaa… sejauh ini aman dan makin glowing", h: 448, alt: "Tangkapan layar chat WhatsApp: klien berterima kasih, suka sekali dengan makeup-nya, dan merasa makin glowing" },
    { src: "t2", label: "Tetap rapi meski macet", q: "masihh gonggg banget walaupun di buat macet macetann di margonda", h: 648, alt: "Tangkapan layar chat WhatsApp: klien memuji makeup yang bagus dan tetap awet meski perjalanan macet" },
    { src: "t3", label: "Tidak crack", q: "aman ga ngecrak sama sekali, bagus", h: 815, alt: "Tangkapan layar chat WhatsApp: klien menyebut makeup aman, tidak crack sama sekali, dan bagus" },
    { src: "t4", label: "Cocok untuk kulit berminyak", q: "masih bagus bangettt, gaada crack ga longsor sama sekalii!! padahal aku oily skin", h: 614, alt: "Tangkapan layar chat WhatsApp: klien berkulit berminyak mengatakan makeup tidak crack dan tidak longsor" },
    { src: "t5", label: "Flawless dan pangling", q: "makeupnya bener-bener flawlesss… hasilnya bikin pangling banget", h: 653, alt: "Tangkapan layar chat WhatsApp: klien berterima kasih dan menyebut makeup flawless serta bikin pangling" },
    { src: "t6", label: "Puas dengan hasil foto", q: "jujurrr akuu syukaaa sama makeupp nyaaa bikin pangling… lebih suka lagi hasill foto dan vidio nya", h: 392, alt: "Tangkapan layar chat WhatsApp: klien memuji hasil makeup, foto, dan video yang bagus" }
  ],
  faq: [
    { q: "Bagaimana cara memesan?", a: "Kirim pesan lewat WhatsApp berisi tanggal, jam, lokasi acara, dan layanan yang kamu butuhkan. Yolan akan mengonfirmasi ketersediaan jadwal." },
    { q: "Bisa makeup untuk tampilan berhijab?", a: "Bisa. Contoh tampilan berhijab ada di portofolio kategori Akad, Resepsi, dan Wisuda. Ceritakan kebutuhanmu lewat WhatsApp." },
    { q: "Di mana saja area layanannya?", a: "Area layanan makeup dan hairdo adalah Jabodetabek. Untuk lokasi di luar Depok, biaya perjalanan Rp 10.000 per km. Penyewaan busana ke luar Jakarta dikenakan tambahan biaya pengiriman." },
    { q: "Bagaimana ketentuan DP dan pelunasan?", a: "Booking tetap dengan DP 30% dari total tagihan, maksimal 2 × 24 jam setelah fitting. Pelunasan paling lambat H-7 acara. Jika batal, DP hangus dan tidak dapat dikembalikan." },
    { q: "Bagaimana ketentuan sewa dan pengembalian busana?", a: "Fitting sebelum DP boleh, maksimal mencoba 2 busana. Masa sewa total 3 hari dan busana dikembalikan maksimal H+1 acara. Deposit Rp 300.000 dikembalikan setelah busana lengkap, baik, dan tepat waktu; proses refund maksimal H+2." },
    { q: "Bagaimana jika busana atau aksesori rusak atau hilang?", a: "Kerusakan, noda berlebihan, atau kehilangan saat busana/aksesori dipakai menjadi tanggung jawab klien dan harus diganti senilai harga barang." }
  ]
};
