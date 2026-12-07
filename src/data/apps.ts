export interface AppItem {
  id: string;
  slug: string;
  name: string;
  icon: string;
  bg: string;
  badge?: string;
  page: 0 | 1 | 'dock';
  /** Jika diisi, aplikasi dirender sebagai iframe ke path ini (relatif terhadap base), bukan mini-app bawaan. */
  embedPath?: string;
  /** Alamat penuh (lintas-origin) untuk iframe, mis. situs lain di domain yang sama. Dipakai App Market. */
  embedUrl?: string;
  seoTitle: string;
  seoDescription: string;
  guideTitle: string;
  guideSummary: string;
  features: string[];
}

export const ALL_APPS: AppItem[] = [
  // Page 1
  {
    id: 'camera',
    slug: 'kamera',
    name: 'Kamera',
    icon: 'camera',
    bg: 'linear-gradient(135deg, #334155, #0f172a)',
    page: 0,
    seoTitle: 'Kamera Web: Filter, Percantik & Stempel Waktu — andu OS',
    seoDescription: 'Kamera web sungguhan di andu OS: foto dan video, filter warna, percantik wajah, serta stempel tanggal, jam, zona waktu, dan lokasi GPS. Hasil tersimpan di Galeri.',
    guideTitle: 'Panduan Kamera andu OS',
    guideSummary: 'Ambil foto atau rekam video langsung dari kamera perangkat. Pilih filter, atur percantik wajah, dan tambahkan stempel waktu lengkap (tanggal, jam, detik, zona waktu, GPS, alamat, teks kustom). Semua hasil tersimpan otomatis di Galeri.',
    features: ['16 filter warna dengan pengatur intensitas', 'Percantik: haluskan kulit, cerahkan, rona pipi, ketajaman', 'Stempel waktu: format, zona waktu, posisi, font, warna, GPS', 'Timer, rasio 4:3 / 16:9 / 1:1, kilat, garis bantu, ganti kamera', 'Rekam video dan tersimpan langsung ke Galeri']
  },
  {
    id: 'gallery',
    slug: 'galeri',
    name: 'Galeri',
    icon: 'image',
    bg: 'linear-gradient(135deg, #f43f5e, #fb923c)',
    page: 0,
    seoTitle: 'Galeri Foto & Video — andu OS',
    seoDescription: 'Galeri andu OS menyimpan foto dan video dari Kamera di perangkat Anda: penampil dengan zoom, favorit, edit filter dan percantik, bagikan, unduh, serta jadikan wallpaper.',
    guideTitle: 'Galeri andu OS',
    guideSummary: 'Lihat, kelola, dan edit foto serta video hasil Kamera atau impor dari perangkat. Foto dapat difavoritkan, diedit ulang dengan filter dan percantik, dibagikan, diunduh, atau dijadikan wallpaper andu OS.',
    features: ['Grid per hari dengan tab Favorit, Foto, dan Video', 'Penampil layar penuh: zoom, geser, info detail', 'Editor: filter, percantik, penyesuaian, stempel waktu', 'Impor dan seret-lepas berkas dari perangkat', 'Jadikan wallpaper, bagikan, unduh, hapus massal']
  },
  {
    id: 'settings',
    slug: 'pengaturan',
    name: 'Pengaturan',
    icon: 'settings',
    bg: 'linear-gradient(135deg, #64748b, #334155)',
    page: 0,
    seoTitle: 'Pengaturan Sistem & Tema — andu OS',
    seoDescription: 'Atur mode gelap/terang, kecerahan layar, wallpaper mesh, dan mode tampilan Desktop atau Frame HP di andu OS.',
    guideTitle: 'Pusat Pengaturan andu OS',
    guideSummary: 'Kustomisasi pengalaman andu OS mulai dari tema gelap/terang, kecerahan layar, pilihan wallpaper mesh, hingga switch Desktop dan Frame HP.',
    features: ['Mode Gelap & Terang', 'Slider kecerahan layar real-time', '6 pilihan wallpaper mesh dinamis', 'Switch tampilan Desktop & Frame HP', 'Akun Pesaner: Profil & Keluar', 'Pasang andu OS (PWA) & notifikasi pesan']
  },
  {
    id: 'notes',
    slug: 'catatan',
    name: 'Catatan',
    icon: 'file-text',
    bg: 'linear-gradient(135deg, #f59e0b, #eab308)',
    page: 0,
    embedPath: 'apps/catatan/',
    seoTitle: 'Aplikasi Catatan Cepat (LocalStorage) — andu OS',
    seoDescription: 'Catatan andu OS: jurnal harian bermood yang tersinkron dengan akun Pesaner, plus catatan lokal di perangkat.',
    guideTitle: 'Catatan Cepat andu OS',
    guideSummary: 'Tulis jurnal dengan mood, cari dan filter, ubah atau hapus. Jurnal memakai akun Pesaner yang sama; catatan lokal tetap tersedia untuk perangkat ini.',
    features: ['Jurnal tersinkron dengan akun Pesaner', 'Mood, pencarian, dan filter', 'Catatan lokal tetap tersedia']
  },
  {
    id: 'calculator',
    slug: 'kalkulator',
    name: 'Kalkulator',
    icon: 'calculator',
    bg: 'linear-gradient(135deg, #10b981, #059669)',
    page: 0,
    seoTitle: 'Kalkulator Online Cepat & Riwayat — andu OS',
    seoDescription: 'Hitung operasi matematika dasar (+, −, ×, ÷, %) dengan dukungan keyboard fisik dan panel riwayat di andu OS.',
    guideTitle: 'Kalkulator andu OS',
    guideSummary: 'Kalkulator dengan mode Dasar dan Ilmiah (trigonometri DEG/RAD, logaritma, akar, pangkat, faktorial, π, e), urutan operasi yang benar, riwayat hitung, dan shortcut keyboard.',
    features: ['Mode Dasar & Ilmiah (sin, cos, tan, ln, log, √, xʸ, n!, π, e)', 'Urutan operasi & tanda kurung', 'Dukungan input keyboard fisik', 'Panel riwayat perhitungan di mode desktop']
  },
  {
    id: 'calendar',
    slug: 'kalender',
    name: 'Kalender',
    icon: 'calendar',
    bg: 'linear-gradient(135deg, #ef4444, #dc2626)',
    page: 0,
    seoTitle: 'Kalender & Agenda Harian — andu OS',
    seoDescription: 'Kalender Masehi dan Hijriyah (atau keduanya sekaligus) dengan hari besar Islam dan nasional di dalam workspace andu OS.',
    guideTitle: 'Kalender andu OS',
    guideSummary: 'Tampilan kalender bulanan yang bisa dipilih: Masehi, Hijriyah, atau keduanya, lengkap dengan hari besar Islam dan hari nasional serta koreksi hari Hijriyah.',
    features: ['Pilihan kalender Masehi, Hijriyah, atau keduanya', 'Metode Umm al-Qura / sipil & koreksi hari Hijriyah', 'Hari besar Islam & hari nasional', 'Responsif di Desktop & Mobile']
  },
  {
    id: 'weather',
    slug: 'cuaca',
    name: 'Cuaca',
    icon: 'cloud-sun',
    bg: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
    page: 0,
    embedPath: 'apps/capata/',
    seoTitle: 'Prakiraan Cuaca Kota — andu OS',
    seoDescription: 'Prakiraan cuaca dan info gempabumi tiap kelurahan/desa di Indonesia dari data resmi BMKG (Capata) di dalam andu OS.',
    guideTitle: 'Informasi Cuaca andu OS',
    guideSummary: 'Capata menampilkan prakiraan cuaca per kelurahan/desa dan info gempabumi dari data resmi BMKG.',
    features: ['Prakiraan cuaca tiap kelurahan/desa (data resmi BMKG)', 'Info gempabumi terkini', 'Terhubung dengan widget cuaca di homescreen']
  },
  {
    id: 'wallpaper',
    slug: 'wallpaper',
    name: 'Wallpaper',
    icon: 'sparkles',
    bg: 'linear-gradient(135deg, #a855f7, #ec4899)',
    page: 0,
    seoTitle: 'Koleksi Wallpaper Mesh Dinamis — andu OS',
    seoDescription: 'Ganti wallpaper gradasi mesh animasi pada andu OS untuk tampilan homescreen yang segar.',
    guideTitle: 'Wallpaper Mesh andu OS',
    guideSummary: 'Koleksi latar belakang gradasi mesh beranimasi halus yang memberikan kedalaman visual pada widget glassmorphism.',
    features: ['6 gradasi mesh warna pilihan', 'Animasi drift halus hemat daya', 'Bisa diganti langsung dari homescreen atau Dynamic Island']
  },
  {
    id: 'clock',
    slug: 'jam',
    name: 'Jam',
    icon: 'clock',
    bg: 'linear-gradient(135deg, #1e293b, #090d16)',
    page: 0,
    seoTitle: 'Jam Dunia & Jam Digital Real-Time — andu OS',
    seoDescription: 'Jam dunia di andu OS: pantau waktu lokal dan puluhan kota di zona waktu lain secara real-time, bandingkan jam lintas zona, dan pilih format 12 atau 24 jam.',
    guideTitle: 'Jam Dunia andu OS',
    guideSummary: 'Lihat jam analog dan digital lokal, tambahkan kota dari seluruh dunia, dan geser waktu simulasi untuk membandingkan jam antar zona waktu. Daftar kota Anda tersimpan di perangkat.',
    features: ['Jam analog & digital dengan detik', 'Lebih dari 60 kota, cari berdasarkan nama atau negara', 'Penggeser waktu untuk membandingkan zona (jadwal rapat)', 'Format 12/24 jam, penanda siang dan malam, selisih jam dari lokal', 'Daftar kota tersimpan otomatis']
  },
  {
    id: 'maps',
    slug: 'peta',
    name: 'Peta',
    icon: 'map',
    bg: 'linear-gradient(135deg, #22c55e, #15803d)',
    page: 0,
    embedPath: 'apps/peta/',
    seoTitle: 'Peta & Lokasi — andu OS',
    seoDescription: 'Eksplorasi lokasi dan navigasi cepat di dalam ekosistem andu OS.',
    guideTitle: 'Peta andu OS',
    guideSummary: 'Peta interaktif dengan pencarian tempat, lokasi GPS, pin yang bisa digeser, dan koordinat yang bisa dibagikan.',
    features: ['Peta OpenStreetMap interaktif', 'Lokasi saya (GPS) dan pin yang bisa digeser', 'Cari tempat, salin koordinat, buka di Maps, bagikan']
  },
  {
    id: 'files',
    slug: 'berkas',
    name: 'Berkas',
    icon: 'folder',
    bg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    page: 0,
    embedPath: 'apps/berkas/',
    seoTitle: 'Manajer Berkas: Folder, Unggah & Pratinjau — andu OS',
    seoDescription: 'Manajer berkas di andu OS: buat folder, unggah berkas atau seret-lepas, pratinjau gambar, video, audio, PDF dan teks, ganti nama, pindahkan, unduh, dan Sampah dengan pemulihan. Tersimpan di perangkat Anda.',
    guideTitle: 'Berkas andu OS',
    guideSummary: 'Kelola berkas pribadi langsung di peramban: susun dalam folder, unggah dari perangkat, pratinjau dan edit teks, lalu unduh atau bagikan kembali. Semua tersimpan di perangkat ini (tidak diunggah ke server).',
    features: ['Folder, ganti nama, pindahkan, dan pilih banyak berkas sekaligus', 'Unggah berkas atau folder, termasuk seret-lepas', 'Pratinjau gambar, video, audio, PDF, dan editor teks', 'Cari, urutkan, tampilan daftar atau kisi', 'Sampah dengan pemulihan dan urungkan', 'Tersimpan di perangkat, berjalan offline']
  },
  {
    id: 'health',
    slug: 'kesehatan',
    name: 'Kesehatan',
    icon: 'heart-pulse',
    bg: 'linear-gradient(135deg, #ec4899, #be185d)',
    page: 0,
    embedPath: 'apps/kesehatan/',
    seoTitle: 'Catatan Kesehatan Pribadi: Air, Tidur, BMI, Kalori — andu OS',
    seoDescription: 'Catat minum air, tidur, berat badan, dan tekanan darah; hitung BMI dan kebutuhan kalori harian di andu OS. Data tersimpan di perangkat Anda.',
    guideTitle: 'Kesehatan andu OS',
    guideSummary: 'Pemantau kesehatan pribadi: target air harian, log tidur, berat dan BMI dengan grafik, kebutuhan kalori (BMR/TDEE), serta catatan tekanan darah. Semua data disimpan lokal di perangkat; ini bukan alat diagnosis.',
    features: ['Pelacak air minum dengan target harian', 'Log tidur dan rata-rata 7 hari', 'Berat badan, BMI (ambang Kemenkes), dan grafik', 'Kebutuhan kalori harian (BMR/TDEE)', 'Catatan tekanan darah dengan kategori', 'Ekspor JSON dan hapus data kapan saja']
  },


  // Page 2
  {
    id: 'store',
    slug: 'app-market',
    name: 'App Market',
    icon: 'shopping-bag',
    bg: 'linear-gradient(135deg, #06b6d4, #0284c7)',
    page: 1,
    embedUrl: 'https://andu.my.id/market/',
    seoTitle: 'App Market — Marketplace Produk Digital andu.my.id',
    seoDescription: 'Jelajahi dan beli source code, SaaS, kursus, UI kit, dan API siap pakai dari kreator Indonesia langsung di dalam andu OS. Keranjang, pesanan, chat dukungan, dan pembayaran dalam satu jendela.',
    guideTitle: 'App Market andu OS',
    guideSummary: 'Marketplace produk digital andu.my.id yang tampil langsung di andu OS: cari produk, masukkan ke keranjang, bayar, pantau pesanan, dan chat dengan penjual tanpa meninggalkan OS.',
    features: ['Katalog, promo, dan pencarian produk digital', 'Keranjang, pembayaran, dan riwayat pesanan', 'Chat dukungan dengan penjual', 'Badge pesan belum dibaca di ikon App Market']
  },

  {
    id: 'progita',
    slug: 'progita',
    name: 'Progita',
    icon: 'archive',
    bg: 'linear-gradient(135deg, #0d1f3c, #00b4d8)',
    page: 1,
    embedPath: 'apps/progita/',
    seoTitle: 'PROGITA — Digitalisasi Arsip Kecamatan Jatisampurna di andu OS',
    seoDescription: 'PROGITA: sistem digitalisasi arsip dan layanan Kecamatan Jatisampurna (dashboard, arsip, layanan, persetujuan, audit) yang berjalan langsung di dalam andu OS.',
    guideTitle: 'PROGITA di andu OS',
    guideSummary: 'Program Digitalisasi Arsip Kecamatan Jatisampurna. Kelola arsip, layanan, alur persetujuan, dan jejak audit. Login memakai akun PROGITA sendiri (terpisah dari akun Pesaner).',
    features: ['Dashboard, arsip, dan layanan', 'Alur persetujuan dan halaman camat', 'Manajemen pengguna dan log audit', 'Cache offline ringan di perangkat (IndexedDB)']
  },
  {
    id: 'wallet',
    slug: 'dompet',
    name: 'Dompet',
    icon: 'wallet',
    bg: 'linear-gradient(135deg, #14b8a6, #0f766e)',
    page: 1,
    embedPath: 'apps/dompet/',
    seoTitle: 'Dompet Digital — andu OS',
    seoDescription: 'Dompet andu OS: saldo, transaksi, akun, kategori, dan target tabungan yang tersinkron dengan akun Pesaner.',
    guideTitle: 'Dompet andu OS',
    guideSummary: 'Catat pemasukan dan pengeluaran, kelola akun, kategori, dan target tabungan. Data memakai akun Pesaner yang sama dengan halaman Keuangan.',
    features: ['Saldo, pemasukan, pengeluaran, dan target tabungan', 'Transaksi, akun, kategori yang tersinkron dengan Pesaner', 'Data awal siap pasang']
  },
  {
    id: 'ai',
    slug: 'andu-ai',
    name: 'andu AI',
    icon: 'bot',
    bg: 'linear-gradient(135deg, #8b5cf6, #4f46e5)',
    page: 1,
    seoTitle: 'andu AI Asisten Workspace — andu OS',
    seoDescription: 'Asisten pintar andu AI untuk ringkasan harian, produktivitas, dan navigasi cepat di andu OS.',
    guideTitle: 'andu AI Assistant',
    guideSummary: 'Asisten cerdas bawaan andu OS untuk membantu merangkum aktivitas dan meningkatkan produktivitas harian.',
    features: ['Ringkasan aktivitas & jadwal', 'Terintegrasi dengan notifikasi sistem', 'Akses instan dari launcher']
  },
  {
    id: 'podcasts',
    slug: 'podcast',
    name: 'Podcast',
    icon: 'radio',
    bg: 'linear-gradient(135deg, #9333ea, #6b21a8)',
    page: 1,
    embedPath: 'apps/podcast/',
    seoTitle: 'Pemutar Podcast Indonesia — andu OS',
    seoDescription: 'Cari dan dengarkan podcast dari seluruh dunia di andu OS: populer di Indonesia, berlangganan, lanjut dari posisi terakhir, atur kecepatan, dan timer tidur.',
    guideTitle: 'Podcast andu OS',
    guideSummary: 'Temukan podcast lewat direktori Apple Podcasts, berlangganan acara favorit, dan dengarkan episode dengan kontrol kecepatan, maju/mundur, serta timer tidur. Posisi terakhir diingat per episode.',
    features: ['Pencarian dan daftar populer di Indonesia', 'Langganan tersimpan di perangkat', 'Lanjut dari posisi terakhir per episode', 'Kecepatan 0,75×–2× dan timer tidur', 'Kontrol media sistem (layar kunci/notifikasi)']
  },

  {
    id: 'compass',
    slug: 'kompas',
    name: 'Kompas',
    icon: 'compass',
    bg: 'linear-gradient(135deg, #f97316, #c2410c)',
    page: 1,
    embedPath: 'apps/kompas/',
    seoTitle: 'Kompas Arah — andu OS',
    seoDescription: 'Kompas digital di andu OS: arah mata angin, derajat, dan arah kiblat dari lokasi Anda memakai sensor perangkat.',
    guideTitle: 'Kompas andu OS',
    guideSummary: 'Aktifkan sensor, arahkan perangkat mendatar, lalu baca arah dan derajatnya. Nyalakan Kiblat untuk melihat arah Ka\'bah dari lokasi Anda.',
    features: ['Kompas dengan arah 8 mata angin dan derajat', 'Arah kiblat dari lokasi GPS', 'Getar saat menghadap kiblat', 'Butuh HP/tablet dengan sensor kompas']
  },
  {
    id: 'stocks',
    slug: 'saham',
    name: 'Saham',
    icon: 'trending-up',
    bg: 'linear-gradient(135deg, #2563eb, #1e40af)',
    page: 1,
    seoTitle: 'Pantauan Pasar & Saham — andu OS',
    seoDescription: 'Pantau ringkasan pergerakan pasar dan indikator di andu OS.',
    guideTitle: 'Saham & Pasar andu OS',
    guideSummary: 'Modul ringkasan pasar dengan antarmuka bersih untuk pemantauan cepat.',
    features: ['Fokus pada keterbacaan data', 'Terintegrasi dalam jendela OS', 'Dukungan tema gelap & terang']
  },
  {
    id: 'translate',
    slug: 'terjemahan',
    name: 'Terjemahan',
    icon: 'languages',
    bg: 'linear-gradient(135deg, #6366f1, #4338ca)',
    page: 1,
    embedPath: 'apps/terjemahan/',
    seoTitle: 'Terjemahan Teks 20 Bahasa — andu OS',
    seoDescription: 'Terjemahkan teks antara Indonesia, Inggris, Jawa, Sunda, Arab, Mandarin, Jepang, Korea, dan bahasa lain langsung di andu OS: deteksi bahasa otomatis, dengar hasil, salin, dan riwayat.',
    guideTitle: 'Terjemahan andu OS',
    guideSummary: 'Pilih bahasa asal dan tujuan, ketik atau dikte teks, lalu terjemahkan. Di Chrome terbaru terjemahan berjalan di perangkat (privat, bisa offline); selain itu memakai layanan online MyMemory.',
    features: ['20 bahasa termasuk Jawa dan Sunda', 'Deteksi bahasa otomatis', 'Dengar hasil, salin, bagikan, dan dikte suara', 'Riwayat 20 terjemahan terakhir', 'Terjemahan di perangkat (privat) bila didukung peramban']
  },

  {
    id: 'security',
    slug: 'keamanan',
    name: 'Keamanan',
    icon: 'shield-check',
    bg: 'linear-gradient(135deg, #059669, #065f46)',
    page: 1,
    seoTitle: 'Keamanan & Privasi Sistem — andu OS',
    seoDescription: 'Periksa status keamanan, privasi, dan perlindungan sistem andu OS.',
    guideTitle: 'Keamanan andu OS',
    guideSummary: 'Memantau status perlindungan sistem dan pemindaian keamanan di andu OS.',
    features: ['Status firewall & keamanan aktif', 'Notifikasi keamanan terpusat', 'Fokus pada privasi pengguna']
  },

  // Dock Apps
  {
    id: 'phone',
    slug: 'telepon',
    name: 'Telepon',
    icon: 'phone',
    bg: 'linear-gradient(135deg, #22c55e, #16a34a)',
    badge: '1',
    page: 'dock',
    seoTitle: 'Dialer Telepon — andu OS',
    seoDescription: 'Keypad telepon interaktif dengan simulasi panggilan VoLTE HD di andu OS.',
    guideTitle: 'Telepon andu OS',
    guideSummary: 'Keypad panggilan interaktif untuk mengetik nomor dan mensimulasikan panggilan langsung di browser.',
    features: ['Keypad angka 0–9, *, #', 'Tombol hapus & panggil instan', 'Tersedia di Dock utama']
  },
  {
    id: 'messages',
    slug: 'pesan',
    name: 'Pesan',
    icon: 'message-circle',
    bg: 'linear-gradient(135deg, #3b82f6, #2563eb)',
    page: 'dock',
    embedPath: 'apps/pesaner/',
    seoTitle: 'Pesan & Obrolan Pesaner — andu OS',
    seoDescription: 'Menu Pesan andu OS terhubung penuh dengan Pesaner: chat pribadi dan grup, stiker, kirim lokasi, dan berkas dalam satu jendela.',
    guideTitle: 'Pesan andu OS (Pesaner)',
    guideSummary: 'Menu Pesan menjalankan Pesaner secara penuh di dalam andu OS: chat pribadi dan grup, pencarian pengguna, stiker, berbagi lokasi, kirim berkas dan pesan suara, serta pencarian pengguna. Halaman Profil dan tombol Keluar ada di menu Pengaturan.',
    features: ['Chat pribadi & grup real-time', 'Stiker, lokasi, berkas, dan pesan suara', 'Badge & notifikasi pesan baru langsung di andu OS', 'Profil & Keluar ada di menu Pengaturan', 'Tersedia di Dock utama']
  },
  {
    id: 'browser',
    slug: 'browser',
    name: 'Browser',
    icon: 'globe',
    bg: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
    page: 'dock',
    embedPath: 'apps/browser/',
    seoTitle: 'Browser Web: Penanda, Riwayat & Jelajah — andu OS',
    seoDescription: 'Browser di andu OS: buka situs, simpan penanda, riwayat, dan pencarian cepat dengan halaman beranda ekosistem andu.',
    guideTitle: 'Browser andu OS',
    guideSummary: 'Ketik alamat untuk membuka situs di dalam jendela, atau kata kunci untuk mencari di tab baru. Situs yang menolak tampil di jendela lain dapat dibuka di tab baru.',
    features: ['Bilah alamat, mundur/maju, muat ulang', 'Penanda dan riwayat tersimpan di perangkat', 'Pintasan ekosistem andu', 'Situs yang menolak tampil dibuka di tab baru']
  },
  {
    id: 'music',
    slug: 'musik',
    name: 'Musik',
    icon: 'music',
    bg: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    page: 'dock',
    seoTitle: 'Pemutar Musik — andu OS',
    seoDescription: 'Putar lagu dari postingan #musik di Feed Pesaner lewat YouTube, lengkap dengan antrean, Dynamic Island, widget homescreen, dan equalizer 10 pita untuk berkas audio lokal di andu OS.',
    guideTitle: 'Musik andu OS',
    guideSummary: 'Pemutar musik yang memuat lagu dari postingan #musik di Feed Pesaner (YouTube), tersinkron dengan widget homescreen dan Dynamic Island.',
    features: ['Playlist otomatis dari Feed Pesaner (#musik)', 'Tambah link YouTube & bagikan ke Feed', 'Antrean: acak, urutkan, hapus', 'Sinkron dengan Dynamic Island & widget homescreen', 'Equalizer 10 pita, reverb & echo untuk berkas audio dari perangkat', 'Ekspor hasil equalizer ke WAV', 'Equalizer untuk YouTube lewat tangkap audio tab (Chrome/Edge desktop)']
  }
];
