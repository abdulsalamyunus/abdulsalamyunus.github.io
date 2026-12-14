
// ======= CONFIG =======
// Ganti URL ini dengan URL Web App Google Apps Script Anda setelah deploy
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyohmBDHfhqdb7Vc8GXp49q0MXzL8eI0LJSZ9eogoRQmHCqGU95bAEBxpPSUx9MhY02/exec';

// ======= STATE =======
// ======= I18N (ID/EN) =======
const I18N = {
  id: {
    nav_header: 'Navigasi', nav_feed: 'Feed', nav_chat: 'Chat', nav_journal: 'Jurnal', nav_finance: 'Keuangan', nav_profile: 'Profil', nav_admin: 'Admin', nav_logout: 'Keluar',
    fin_toast_fail_active_target: 'Gagal menyimpan target aktif', fin_toast_incomplete_tx: 'Lengkapi semua data transaksi.',
    fin_locked_title: 'Menu Keuangan Terkunci', fin_locked_desc: 'Tonton iklan singkat untuk membuka menu Keuangan selama 24 jam ke depan.',
    fin_locked_btn: 'Tonton Iklan untuk Buka', fin_locked_web_note: 'Fitur ini hanya bisa dibuka lewat aplikasi Android Pesaner.',
    fin_toast_unlocked: 'Menu Keuangan terbuka!', fin_toast_ad_incomplete: 'Iklan belum selesai ditonton, coba lagi.', fin_toast_need_app: 'Buka lewat aplikasi Android Pesaner untuk menonton iklan.',
    fin_toast_save_tx_fail: 'Gagal menyimpan transaksi.', fin_toast_tx_saved: 'Transaksi disimpan.', fin_toast_server_fail: 'Gagal terhubung ke server',
    fin_toast_delete_tx_fail: 'Gagal menghapus transaksi.', fin_toast_tx_deleted: 'Transaksi dihapus.',
    fin_toast_invalid_target: 'Isi nama dan nominal target dengan benar.', fin_toast_save_target_fail: 'Gagal menyimpan target.', fin_toast_target_saved: 'Target disimpan.',
    fin_toast_delete_target_fail: 'Gagal menghapus target.', fin_toast_target_deleted: 'Target dihapus.',
    fin_toast_invalid_kategori: 'Isi nama kategori.', fin_toast_save_kategori_fail: 'Gagal menyimpan kategori.', fin_toast_kategori_saved: 'Kategori disimpan.',
    fin_toast_delete_kategori_fail: 'Gagal menghapus kategori.', fin_toast_kategori_deleted: 'Kategori dihapus.',
    fin_toast_invalid_akun: 'Isi nama akun.', fin_toast_save_akun_fail: 'Gagal menyimpan akun.', fin_toast_akun_saved: 'Akun disimpan.',
    fin_toast_delete_akun_fail: 'Gagal menghapus akun.', fin_toast_akun_deleted: 'Akun dihapus.',
    fin_title: 'Keuangan', fin_btn_new_tx: 'Transaksi',
    fin_total_assets: 'Total Aset', fin_liquid_balance: 'Saldo Cair (Liquid)', fin_nonliquid: 'Non-Liquid', fin_expense_this_month: 'Pengeluaran Bulan Ini',
    fin_target_goal: 'Target / Goal', fin_manage_target: 'Kelola Target', fin_no_target: 'Belum ada target',
    fin_expense_by_category: 'Pengeluaran per Kategori (Bulan Ini)', fin_no_expense_this_month: 'Belum ada pengeluaran bulan ini.',
    fin_recent_tx: 'Transaksi Terbaru', fin_manage_account: 'Kelola Akun', fin_manage_category: 'Kelola Kategori', fin_tx_empty: 'Belum ada transaksi.',
    fin_tx_modal_title: 'Transaksi Baru', fin_tx_type_expense: 'Pengeluaran', fin_tx_type_income: 'Pemasukan',
    fin_label_tanggal: 'Tanggal', fin_label_deskripsi: 'Deskripsi', fin_ph_deskripsi: 'cth: beli makan siang',
    fin_label_nominal: 'Nominal (Rp)', fin_label_kategori: 'Kategori', fin_label_akun: 'Akun',
    fin_no_kategori: 'Belum ada kategori', fin_no_akun: 'Belum ada akun', fin_btn_hapus: 'Hapus',
    fin_ph_target_nama: 'Nama target (cth: Dana Darurat)', fin_ph_target_nominal: 'Nominal target (Rp)', fin_btn_simpan_target: 'Simpan Target',
    fin_ph_kategori_nama: 'Nama kategori', fin_type_expense: 'Expense', fin_type_income: 'Income', fin_btn_simpan_kategori: 'Simpan Kategori',
    fin_ph_akun_nama: 'Nama akun (cth: BCA, Cash)', fin_type_liquid: 'Liquid', fin_type_nonliquid: 'Non-Liquid', fin_btn_simpan_akun: 'Simpan Akun',
    fin_empty_target: 'Belum ada target.', fin_empty_kategori: 'Belum ada kategori.', fin_empty_akun: 'Belum ada akun.', fin_active_badge: 'Aktif',
    fx_refresh: "Segarkan",
    fx_income_this_month: "Pemasukan Bulan Ini",
    fx_starter_title: "Mulai cepat dengan template",
    fx_starter_desc: "Pasang kategori, akun, dan target umum sekali ketuk. Bisa kamu ubah kapan saja.",
    fx_tpl_install_all: "Pasang Template",
    fx_tpl_install_kind: "Pasang Semua Template Ini",
    fx_installing: "Memasang",
    fx_tpl_done: "{n} template berhasil dipasang.",
    fx_tpl_partial: "{ok} terpasang, {fail} gagal.",
    fx_tpl_none_new: "Semua template sudah ada.",
    fx_tpl_need_master: "Buat kategori & akun dulu (atau pasang template).",
    fx_tpl_chips: "Template — ketuk untuk mengisi form",
    fx_streak_title: "Streak Catat: {n} Hari! 🔥",
    fx_streak_zero: "Mulai streak pencatatanmu!",
    fx_streak_today_done: "Hari ini sudah dicatat ✅",
    fx_streak_today_todo: "Belum mencatat hari ini, yuk catat!",
    fx_streak_btn: "Catat",
    fx_qa_expense: "Belanja",
    fx_qa_income: "Pemasukan",
    fx_qa_accounts: "Akun",
    fx_qa_analysis: "Analisis",
    fx_insight_savings: "Tingkat Tabungan",
    fx_insight_no_income: "Belum ada pemasukan bulan ini",
    fx_insight_net: "Selisih",
    fx_insight_avg_daily: "Rata-rata / Hari",
    fx_insight_projection: "Proyeksi akhir bulan",
    fx_insight_vs_prev: "vs Bulan Lalu",
    fx_insight_prev_exp: "Bulan lalu",
    fx_insight_biggest: "Pengeluaran Terbesar",
    fx_quick_templates: "Template Cepat",
    fx_quick_hint: "Ketuk untuk mengisi form otomatis",
    fx_frequent: "Sering Dicatat",
    fx_trend_title: "Tren Keuangan",
    fx_trend_cashflow: "Arus Kas",
    fx_trend_balance: "Saldo",
    fx_trend_daily: "Harian",
    fx_trend_note_cashflow: "Pemasukan vs pengeluaran, 6 bulan terakhir",
    fx_trend_note_balance: "Total aset di akhir tiap bulan",
    fx_trend_note_daily: "Pengeluaran per hari bulan ini",
    fx_cat_title: "Komposisi per Kategori",
    fx_period_month: "Bulan Ini",
    fx_period_prev: "Bulan Lalu",
    fx_period_3m: "3 Bulan",
    fx_all: "Semua",
    fx_no_income_period: "Belum ada pemasukan pada periode ini.",
    fx_no_expense_period: "Belum ada pengeluaran pada periode ini.",
    fx_others: "Lainnya",
    fx_acc_title: "Alokasi Aset",
    fx_acc_empty: "Belum ada akun. Tambahkan akun atau pasang template.",
    fx_target_remaining: "Kurang {amount}",
    fx_target_done: "Target tercapai! 🎉",
    fx_target_eta: "perkiraan ±{n} bulan lagi",
    fx_all_targets: "Semua Target",
    fx_tx_search_ph: "Cari transaksi…",
    fx_tx_count: "{n} transaksi",
    fx_load_more: "Tampilkan lebih banyak",
    fx_today: "Hari Ini",
    fx_yesterday: "Kemarin",
    fx_tx_edit_title: "Ubah Transaksi",
    fx_report_title: "Analisis Keuangan",
    fx_report_close: "Tutup",
    fx_report_savings_label: "Tingkat Tabungan Bulan Ini",
    fx_report_msg_none: "Belum ada transaksi bulan ini.",
    fx_report_msg_noincome: "Belum ada pemasukan tercatat bulan ini.",
    fx_report_msg_great: "Luar biasa! Kamu menabung banyak bulan ini 🎉",
    fx_report_msg_good: "Bagus, pertahankan kebiasaan ini 👍",
    fx_report_msg_tight: "Hampir impas, coba kurangi pengeluaran kecil.",
    fx_report_msg_deficit: "Pengeluaran melebihi pemasukan bulan ini ⚠️",
    fx_report_top_cats: "Kategori Pengeluaran Terbesar",
    btn_post: '+ Post', btn_buat_post: '+ Buat Post', btn_wa_status_side: '📱 Status WA Mood', btn_wa_status: 'Buat Status WA Mood 🔥',
    feed_composer_placeholder: 'Apa yang ingin kamu bagikan?', feed_empty: 'Belum ada post. Jadilah yang pertama!',
    btn_load_more_feed: 'Muat Post Lainnya',
    btn_edit_profile: 'Edit Profil', btn_follow: '+ Tambah kontak', btn_following: 'Permintaan / kontak', btn_chat: 'Chat',
    label_posts: 'Posts', label_following: 'Mengikuti', label_followers: 'Pengikut', profile_no_posts: 'Belum ada post',
    chat_title: 'Pesan', btn_new_chat: '+ Chat Baru', chat_empty: 'Belum ada percakapan. Mulai chat baru!',
    btn_load_more_chat: 'Muat pesan sebelumnya', chat_input_placeholder: 'Tulis pesan...', btn_send: 'Kirim',
    chat_new_title: 'Chat Baru', chat_search_placeholder: 'Cari nama atau username...', chat_no_user_found: 'Tidak ada user ditemukan.',
    journal_title: 'Jurnal Harian', journal_placeholder: 'Tulis catatan harianmu... apa yang kamu rasakan atau alami hari ini?',
    btn_save: 'Simpan', btn_load_more_journal: 'Muat 10 Catatan Lagi', journal_empty: 'Belum ada catatan. Mulai tulis hari ini!',
    journal_edit_title: 'Edit Catatan', journal_edit_placeholder: 'Tulis catatan...', btn_cancel: 'Batal',
    login_tagline: 'Chat & telepon gratis', label_username: 'Nama pengguna', label_password: 'Kata sandi',
    ph_username: 'contoh: budi123', ph_password: 'Ketik kata sandi', btn_login: 'Masuk',
    link_to_register: 'Belum punya akun? DAFTAR DI SINI',
    privacy_public: 'Publik', privacy_private: 'Privat', edited_tag: '(diedit)',
    toast_register_success: 'Akun berhasil dibuat! Silakan login.', toast_feed_load_fail: 'Gagal memuat feed',
    toast_feed_more_fail: 'Gagal memuat post berikutnya', toast_journal_load_fail: 'Gagal memuat jurnal',
    toast_journal_more_fail: 'Gagal memuat catatan berikutnya', toast_write_something: 'Tulis sesuatu dulu!',
    toast_max_5000: 'Maksimal 5000 karakter', toast_journal_saved: 'Catatan tersimpan!', toast_save_fail: 'Gagal menyimpan',
    toast_journal_save_fail: 'Gagal menyimpan catatan', toast_journal_empty: 'Catatan tidak boleh kosong',
    toast_journal_updated: 'Catatan diperbarui', toast_update_fail: 'Gagal memperbarui',
    toast_journal_update_fail: 'Gagal memperbarui catatan', toast_journal_deleted: 'Catatan dihapus',
    toast_delete_fail: 'Gagal menghapus', toast_journal_delete_fail: 'Gagal menghapus catatan',
    toast_chatlist_fail: 'Gagal memuat daftar chat', toast_msgs_fail: 'Gagal memuat pesan',
    toast_msgs_more_fail: 'Gagal memuat pesan sebelumnya', toast_max_1000: 'Pesan maksimal 1000 karakter',
    toast_send_fail: 'Gagal mengirim pesan', toast_search_user_fail: 'Gagal mencari user',
    toast_max_280: 'Maksimal 280 karakter', toast_post_created: 'Post berhasil dibuat!',
    toast_post_create_fail: 'Gagal membuat post', toast_server_fail: 'Gagal terhubung ke server',
    toast_post_deleted: 'Post dihapus', toast_user_not_found: 'User tidak ditemukan',
    toast_profile_fail: 'Gagal memuat profil', toast_now_following: 'Mengikuti user ini',
    toast_now_unfollowed: 'Berhenti mengikuti', toast_name_empty: 'Nama tidak boleh kosong',
    toast_profile_updated: 'Profil berhasil diperbarui!', toast_admin_fail: 'Gagal memuat admin',
    toast_myposts_fail: 'Gagal memuat post kamu', toast_image_saved: 'Gambar berhasil disimpan!',
    toast_image_saved_wa: 'Gambar disimpan! Buka WhatsApp > Status untuk upload.', toast_generic_fail: 'Gagal',
    edit_profile_title: 'Edit Profil', label_fullname: 'Nama Lengkap', label_bio: 'Bio', ph_bio: 'Ceritakan sedikit tentang dirimu...',
    label_contacts: 'Kontak', label_sms: 'No. SMS', label_wa: 'No. WhatsApp', label_telegram: 'No. Telegram', label_email: 'Email',
    ph_phone: 'Contoh: 08123456789', ph_telegram: 'Contoh: 08123456789 atau @username', ph_email: 'Contoh: nama@email.com',
    contacts_hint: 'Kosongkan jika tidak ingin menampilkan. Tombol 🌐/🔒 menentukan apakah kontak ini boleh dilihat orang lain atau hanya kamu.',
    wa_modal_title: 'Buat Status WA Mood', wa_choose_mood: 'Pilih mood kamu hari ini:', wa_next: 'Lanjut →',
    wa_change_mood: 'Ganti Mood', wa_line1_label: 'Baris 1 — Kalimat Utama', wa_line1_ph: 'Contoh: Hari ini aku lagi...',
    wa_pick_post_label: 'Ambil teks dari post kamu (opsional)', wa_pick_post_ph: 'Cari post kamu...',
    wa_pick_post_loading: 'Memuat post kamu...',
    wa_mood_default: 'Biasa Aja', wa_mood_gelisah: 'Gelisah', wa_mood_happy: 'Happy', wa_mood_kaya: 'Kaya',
    wa_mood_kecewa: 'Kecewa', wa_mood_keren: 'Keren', wa_mood_marah: 'Marah', wa_mood_miskin: 'Miskin',
    wa_mood_sad: 'Sedih', wa_mood_tampan: 'Tampan',
    wa_no_posts: 'Kamu belum punya post.', wa_show_date: 'Tampilkan tanggal post di pojok kiri bawah gambar',
    wa_line2_label: 'Baris 2 — Sub-teks (opsional)', wa_line2_ph: 'Contoh: #MoodHariIni',
    wa_font_size: 'Ukuran teks:', wa_size_sm: 'Kecil', wa_size_md: 'Sedang', wa_size_lg: 'Besar',
    wa_text_pos: 'Posisi teks:', wa_pos_top: 'Atas', wa_pos_bottom: 'Bawah',
    wa_save_image: 'Simpan Gambar', wa_share_wa: 'Bagikan ke WA',
    post_modal_title: 'Buat Post Baru', post_modal_ph: 'Apa yang ingin kamu bagikan hari ini?',
    post_modal_yt_hint: 'Tempel link YouTube di teks untuk otomatis di-embed sebagai video yang bisa diputar.',
    post_privacy_label: 'Privasi post:', btn_post_submit: 'Posting',
    sm_unknown_action: 'Aksi tidak dikenal', sm_account_created: 'Akun berhasil dibuat',
    sm_note_deleted: 'Catatan dihapus', sm_note_updated: 'Catatan diperbarui', sm_note_saved: 'Catatan disimpan',
    sm_note_too_long: 'Catatan terlalu panjang (maks 5000 karakter)', sm_note_empty: 'Catatan tidak boleh kosong',
    sm_note_not_found: 'Catatan tidak ditemukan', sm_incomplete_data: 'Data tidak lengkap',
    sm_content_too_long: 'Konten terlalu panjang (maks 280 karakter)', sm_content_empty: 'Konten tidak boleh kosong',
    sm_password_min: 'Password minimal 6 karakter', sm_wrong_password: 'Password salah',
    sm_recipient_not_found: 'Penerima tidak ditemukan', sm_sender_not_found: 'Pengirim tidak ditemukan',
    sm_msg_too_long: 'Pesan terlalu panjang (maks 1000 karakter)', sm_msg_empty: 'Pesan tidak boleh kosong',
    sm_post_created: 'Post berhasil dibuat', sm_post_deleted: 'Post dihapus', sm_post_not_found: 'Post tidak ditemukan',
    sm_profile_updated: 'Profil diperbarui', sm_all_fields_required: 'Semua field wajib diisi', sm_sent: 'Terkirim',
    sm_cant_follow_self: 'Tidak bisa mengikuti diri sendiri', sm_cant_msg_self: 'Tidak bisa mengirim pesan ke diri sendiri',
    sm_not_allowed: 'Tidak diizinkan', sm_user_not_found: 'User tidak ditemukan',
    sm_user_pass_required: 'Username dan password wajib diisi', sm_username_required: 'Username diperlukan',
    sm_username_chars: 'Username hanya boleh huruf, angka, dan underscore', sm_username_min: 'Username minimal 3 karakter',
    sm_username_taken: 'Username sudah digunakan', sm_username_not_found: 'Username tidak ditemukan',
    sm_login_failed: 'Login gagal', sm_register_failed: 'Pendaftaran gagal',
    admin_title: 'Panel Admin', admin_total_users: 'Total Users', admin_total_posts: 'Total Posts', admin_total_likes: 'Total Likes',
    admin_all_posts: 'Semua Post', admin_no_posts: 'Belum ada post', admin_col_author: 'Penulis', admin_col_content: 'Konten',
    admin_col_likes: 'Likes', admin_col_time: 'Waktu', admin_col_action: 'Aksi', btn_delete: 'Hapus',
    contact_msg_template: 'Halo aku {username} dalam Pesaner, ingin menyampaikan pesan terkait post kamu yang tertera sebagai berikut: "{content}". Menurutku ...',
    contact_sms_title: 'Kirim SMS ke', contact_wa_title: 'Chat WhatsApp', contact_tg_title: 'Chat Telegram', contact_email_title: 'Email',
    register_title: 'Daftar Akun', ph_reg_username: 'contoh: budi123 (tanpa spasi)', ph_reg_password: 'Minimal 6 karakter',
    btn_register: 'Daftar'
  },
  en: {}
};

// ---- Teks tambahan menu Jurnal (ID/EN) — digabung ke I18N tanpa mengubah kamus asli ----
Object.assign(I18N.id, {
  jr_greet_morning: 'Selamat pagi, {name} ☀️ Gimana perasaanmu?', jr_greet_noon: 'Selamat siang, {name} 🌤️ Gimana perasaanmu?',
  jr_greet_afternoon: 'Selamat sore, {name} 🌇 Gimana perasaanmu?', jr_greet_evening: 'Selamat malam, {name} 🌙 Gimana perasaanmu?',
  jr_days: 'hari', jr_spark: 'Percikan Hari Ini', jr_mood_title: 'Gimana perasaanmu hari ini?',
  jr_mood_happy: 'Senang', jr_mood_okay: 'Biasa', jr_mood_sad: 'Sedih', jr_mood_angry: 'Marah', jr_mood_tired: 'Lelah',
  jr_hint_none: 'Pilih mood-mu, lalu tuangkan ceritamu 💛',
  jr_hint_happy: 'Wah, lagi senang! Apa yang bikin harimu cerah?', jr_hint_okay: 'Hari yang biasa pun layak dicatat. Ada hal kecil yang menarik?',
  jr_hint_sad: 'Tidak apa-apa merasa sedih. Tuangkan di sini, pelan-pelan saja 🫶', jr_hint_angry: 'Keluarkan semua uneg-unegnya di sini, tidak ada yang menghakimi.',
  jr_hint_tired: 'Kamu sudah berusaha keras. Apa yang paling menguras energi hari ini?',
  jr_dictate: 'Dikte Suara', jr_dictate_idle: 'Ketuk mikrofon lalu bicara', jr_dictate_idle_sub: 'Suaramu langsung jadi teks di catatan',
  jr_listening: 'Mendengarkan…', jr_listening_hint: 'Silakan mulai bicara…', jr_stt_cancel: 'Batal', jr_stt_done_btn: 'Selesai',
  jr_stt_done: 'Dikte masuk ke catatan ✨',
  jr_stt_unsupported: 'Dikte suara belum didukung di sini. Pakai ikon mikrofon di keyboard (Gboard) sebagai gantinya.',
  jr_stt_support_note: 'Dikte bawaan belum didukung di perangkat/peramban ini. Pakai ikon 🎙️ di keyboard — hasilnya tetap masuk ke catatan.',
  jr_stt_perm: 'Izin mikrofon ditolak. Aktifkan izin mikrofon lalu coba lagi.', jr_stt_net: 'Dikte suara butuh koneksi internet.',
  jr_stt_nomic: 'Mikrofon tidak ditemukan.', jr_stt_stopped: 'Dikte berhenti. Ketuk mikrofon lagi untuk lanjut.', jr_stt_limit: 'Batas dikte 3 menit tercapai.',
  jr_dice: 'Ide tulisan', jr_prompt_use: 'Pakai',
  jr_prompts: ['Apa satu hal kecil yang bikin kamu tersenyum hari ini?', 'Siapa yang ingin kamu ucapkan terima kasih, dan kenapa?', 'Apa yang kamu pelajari hari ini?', 'Kalau hari ini jadi judul film, apa judulnya?', 'Apa yang ingin kamu lepaskan sebelum tidur?', 'Tulis 3 hal yang kamu syukuri sekarang.'],
  jr_quotes: ['Langkah kecil tiap hari membawa tenang di kepalamu.', 'Tulis dulu, rapikan nanti. Perasaan tidak perlu sempurna.', 'Hari ini tidak harus hebat, cukup jujur.', 'Satu kalimat pun sudah cukup jadi kenangan.', 'Tarik napas dalam, hembuskan syukur.', 'Ceritamu penting, bahkan yang cuma soal kopi pagi ☕', 'Pelan-pelan juga maju, kok.', 'Kamu sudah sejauh ini. Bangga sedikit boleh!'],
  jr_quick_tags: ['Syukur', 'Kerja', 'Pribadi', 'Ide', 'Mimpi'],
  jr_pulse: 'Denyut Jurnalmu', jr_stat_entries: 'Catatan', jr_stat_streak: 'Hari Beruntun', jr_stat_words: 'Kata',
  jr_week: 'Seminggu terakhir', jr_mood_mix: 'Komposisi mood', jr_stats_note: 'Dihitung dari {n} catatan yang sudah dimuat.', jr_load_all: 'Muat semua',
  jr_search: 'Cari kenangan, #tag, kata…', jr_all: 'Semua', jr_period_all: 'Semua waktu', jr_period_7: '7 hari terakhir', jr_period_30: '30 hari terakhir',
  jr_timeline: 'Lini Masa', jr_notes_count: '{n} catatan', jr_export_all: 'Ekspor PDF', jr_no_result: 'Tidak ada catatan yang cocok', jr_clear_filter: 'Reset filter',
  jr_filter_hint: 'Pencarian hanya mencakup catatan yang sudah dimuat.', jr_read_more: 'Baca selengkapnya', jr_read_less: 'Ringkas', jr_words: 'kata',
  jr_today: 'Hari ini', jr_yesterday: 'Kemarin', jr_pdf_btn: 'PDF', jr_pdf_title: 'Ekspor Catatan ke PDF', jr_pdf_title_all: 'Ekspor Jurnal ke PDF',
  jr_pdf_sub: 'Jadikan kenang-kenangan yang rapi', jr_pdf_sub_all: '{n} catatan akan dimasukkan', jr_pdf_paper: 'Ukuran Kertas', jr_pdf_theme: 'Tema', jr_pdf_theme_name: 'Kenangan Pesaner',
  jr_pdf_opt_mood: 'Sertakan mood', jr_pdf_opt_time: 'Sertakan jam', jr_pdf_opt_tags: 'Sertakan #tag', jr_pdf_preview: 'Pratinjau',
  jr_close: 'Tutup', jr_share: 'Bagikan', jr_download: 'Unduh PDF', jr_pdf_making: 'Menyusun PDF…', jr_pdf_page_n: 'Merender {i} dari {n}…',
  jr_pdf_saved: 'PDF berhasil dibuat 🎉', jr_pdf_shared: 'PDF siap dibagikan 🎉', jr_pdf_fail: 'Gagal membuat PDF. Cek koneksi internet lalu coba lagi.',
  jr_loading_all: 'Memuat semua catatan…', jr_nothing_export: 'Tidak ada catatan untuk diekspor', jr_pdf_more: '…dan {n} catatan lainnya',
  jr_pdf_brand_sub: 'Jurnal Harian · Kenangan', jr_pdf_exported: 'Diekspor', jr_pdf_footer: 'Pesaner - Jurnal Harian', jr_pdf_page: 'Halaman', jr_pdf_range: '{n} catatan · {from} – {to}',
  jr_pdf_closing: 'Tulis hari ini, tersenyum di kemudian hari.', jr_draft_restored: 'Draf terakhirmu dipulihkan ✍️'
});
Object.assign(I18N.en, {
  jr_greet_morning: 'Good morning, {name} ☀️ How is your heart?', jr_greet_noon: 'Good day, {name} 🌤️ How is your heart?',
  jr_greet_afternoon: 'Good afternoon, {name} 🌇 How is your heart?', jr_greet_evening: 'Good evening, {name} 🌙 How is your heart?',
  jr_days: 'days', jr_spark: 'Daily Spark', jr_mood_title: 'How are you feeling today?',
  jr_mood_happy: 'Happy', jr_mood_okay: 'Okay', jr_mood_sad: 'Sad', jr_mood_angry: 'Angry', jr_mood_tired: 'Tired',
  jr_hint_none: 'Pick your mood, then pour out your story 💛',
  jr_hint_happy: 'Yay, feeling good! What made your day bright?', jr_hint_okay: 'Ordinary days deserve a note too. Anything small that stood out?',
  jr_hint_sad: 'It is okay to feel sad. Let it out here, take your time 🫶', jr_hint_angry: 'Let it all out here — nobody is judging.',
  jr_hint_tired: 'You have been working hard. What drained you most today?',
  jr_dictate: 'Voice Dictation', jr_dictate_idle: 'Tap the mic and speak', jr_dictate_idle_sub: 'Your voice becomes text in the entry',
  jr_listening: 'Listening…', jr_listening_hint: 'Go ahead, start speaking…', jr_stt_cancel: 'Cancel', jr_stt_done_btn: 'Done',
  jr_stt_done: 'Dictation added to your entry ✨',
  jr_stt_unsupported: 'Voice dictation is not supported here. Use the microphone icon on your keyboard (Gboard) instead.',
  jr_stt_support_note: 'Built-in dictation is not supported on this device/browser. Use the 🎙️ icon on your keyboard — the text still lands in your entry.',
  jr_stt_perm: 'Microphone permission denied. Enable it and try again.', jr_stt_net: 'Voice dictation needs an internet connection.',
  jr_stt_nomic: 'No microphone found.', jr_stt_stopped: 'Dictation stopped. Tap the mic again to continue.', jr_stt_limit: '3-minute dictation limit reached.',
  jr_dice: 'Writing idea', jr_prompt_use: 'Use',
  jr_prompts: ['What is one small thing that made you smile today?', 'Who do you want to thank, and why?', 'What did you learn today?', 'If today were a movie, what would its title be?', 'What do you want to let go of before sleep?', 'Write 3 things you are grateful for right now.'],
  jr_quotes: ['Small steps every day bring calm to your mind.', 'Write first, tidy up later. Feelings do not have to be perfect.', 'Today does not have to be great, just honest.', 'Even one sentence is enough to become a memory.', 'Breathe in calm, breathe out gratitude.', 'Your story matters, even if it is just about morning coffee ☕', 'Slow progress is still progress.', 'Look how far you have come. A little pride is allowed!'],
  jr_quick_tags: ['Gratitude', 'Work', 'Personal', 'Idea', 'Dream'],
  jr_pulse: 'Your Journal Pulse', jr_stat_entries: 'Entries', jr_stat_streak: 'Day Streak', jr_stat_words: 'Words',
  jr_week: 'Last 7 days', jr_mood_mix: 'Mood mix', jr_stats_note: 'Based on {n} loaded entries.', jr_load_all: 'Load all',
  jr_search: 'Search memories, #tags, words…', jr_all: 'All', jr_period_all: 'All time', jr_period_7: 'Last 7 days', jr_period_30: 'Last 30 days',
  jr_timeline: 'Timeline', jr_notes_count: '{n} entries', jr_export_all: 'Export PDF', jr_no_result: 'No matching entries', jr_clear_filter: 'Reset filters',
  jr_filter_hint: 'Search only covers entries that are already loaded.', jr_read_more: 'Read more', jr_read_less: 'Show less', jr_words: 'words',
  jr_today: 'Today', jr_yesterday: 'Yesterday', jr_pdf_btn: 'PDF', jr_pdf_title: 'Export Entry to PDF', jr_pdf_title_all: 'Export Journal to PDF',
  jr_pdf_sub: 'Turn it into a tidy keepsake', jr_pdf_sub_all: '{n} entries will be included', jr_pdf_paper: 'Paper Size', jr_pdf_theme: 'Theme', jr_pdf_theme_name: 'Pesaner Keepsake',
  jr_pdf_opt_mood: 'Include mood', jr_pdf_opt_time: 'Include time', jr_pdf_opt_tags: 'Include #tags', jr_pdf_preview: 'Preview',
  jr_close: 'Close', jr_share: 'Share', jr_download: 'Download PDF', jr_pdf_making: 'Building PDF…', jr_pdf_page_n: 'Rendering {i} of {n}…',
  jr_pdf_saved: 'PDF created 🎉', jr_pdf_shared: 'PDF ready to share 🎉', jr_pdf_fail: 'Could not create the PDF. Check your connection and try again.',
  jr_loading_all: 'Loading all entries…', jr_nothing_export: 'Nothing to export', jr_pdf_more: '…and {n} more entries',
  jr_pdf_brand_sub: 'Daily Journal · Keepsake', jr_pdf_exported: 'Exported', jr_pdf_footer: 'Pesaner - Daily Journal', jr_pdf_page: 'Page', jr_pdf_range: '{n} entries · {from} – {to}',
  jr_pdf_closing: 'Write today, smile later.', jr_draft_restored: 'Your last draft was restored ✍️'
});

let currentLang = 'id'; try { localStorage.setItem('pesaner_lang', 'id'); } catch (e) {}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.id[key] || key;
}

// Backend Apps Script mengembalikan pesan dalam Bahasa Indonesia (hardcoded di server).
// Peta ini menerjemahkan pesan-pesan baku tersebut di sisi client tanpa perlu ubah backend.
// Kalau pesan dari server tidak dikenali (tidak ada di peta), tampilkan apa adanya.
const SERVER_MSG_KEYS = {
  'Action tidak dikenal': 'sm_unknown_action',
  'Akun berhasil dibuat': 'sm_account_created',
  'Catatan dihapus': 'sm_note_deleted',
  'Catatan diperbarui': 'sm_note_updated',
  'Catatan disimpan': 'sm_note_saved',
  'Catatan terlalu panjang (maks 5000 karakter)': 'sm_note_too_long',
  'Catatan tidak boleh kosong': 'sm_note_empty',
  'Catatan tidak ditemukan': 'sm_note_not_found',
  'Data tidak lengkap': 'sm_incomplete_data',
  'Konten terlalu panjang (maks 280 karakter)': 'sm_content_too_long',
  'Konten tidak boleh kosong': 'sm_content_empty',
  'Password minimal 6 karakter': 'sm_password_min',
  'Password salah': 'sm_wrong_password',
  'Penerima tidak ditemukan': 'sm_recipient_not_found',
  'Pengirim tidak ditemukan': 'sm_sender_not_found',
  'Pesan terlalu panjang (maks 1000 karakter)': 'sm_msg_too_long',
  'Pesan tidak boleh kosong': 'sm_msg_empty',
  'Post berhasil dibuat': 'sm_post_created',
  'Post dihapus': 'sm_post_deleted',
  'Post tidak ditemukan': 'sm_post_not_found',
  'Profil diperbarui': 'sm_profile_updated',
  'Semua field wajib diisi': 'sm_all_fields_required',
  'Terkirim': 'sm_sent',
  'Tidak bisa mengikuti diri sendiri': 'sm_cant_follow_self',
  'Tidak bisa mengirim pesan ke diri sendiri': 'sm_cant_msg_self',
  'Tidak diizinkan': 'sm_not_allowed',
  'User tidak ditemukan': 'sm_user_not_found',
  'Username dan password wajib diisi': 'sm_user_pass_required',
  'Username diperlukan': 'sm_username_required',
  'Username hanya boleh huruf, angka, dan underscore': 'sm_username_chars',
  'Username minimal 3 karakter': 'sm_username_min',
  'Username sudah digunakan': 'sm_username_taken',
  'Username tidak ditemukan': 'sm_username_not_found'
};

function translateServerMsg(msg) {
  if (!msg) return msg;
  const key = SERVER_MSG_KEYS[msg];
  return key ? t(key) : msg;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.getAttribute('data-i18n-title'));
  });
  updateLangToggleUi();
}

function updateLangToggleUi() {
  ['lang-btn-id', 'lang-btn-id-login'].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.style.background = currentLang === 'id' ? '#0077CC' : 'transparent';
    btn.style.color = currentLang === 'id' ? '#fff' : '#6B7280';
  });
  ['lang-btn-en', 'lang-btn-en-login'].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.style.background = currentLang === 'en' ? '#0077CC' : 'transparent';
    btn.style.color = currentLang === 'en' ? '#fff' : '#6B7280';
  });
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('pesaner_lang', lang);
  applyTranslations();
  // Render ulang konten dinamis yang sedang tampil supaya ikut berganti bahasa
  if (currentUser) {
    if (document.getElementById('tab-profile') && !document.getElementById('tab-profile').classList.contains('hidden')) {
      loadProfile();
    }
    if (document.getElementById('tab-chat') && !document.getElementById('tab-chat').classList.contains('hidden')) {
      if (document.getElementById('chat-list-view') && !document.getElementById('chat-list-view').classList.contains('hidden')) loadChatList();
    }
    updateChatBadge();
  }
}

let currentUser = null;
let allPosts = [];

// ======= HELPERS =======
function avatarUrl(name) {
  return Mon.avatarFor(name);
}
// Pakai foto profil asli kalau user sudah punya (avatarUrl/url tersimpan di
// sheet Users), kalau belum fallback ke avatar generate otomatis dari nama.
function resolveAvatarUrl(userLike) {
  if (userLike && userLike.avatarUrl) return userLike.avatarUrl;
  if (userLike && currentUser && userLike.username && userLike.username === currentUser.username && window.Mon && Mon.ready) return Mon.partnerAvatarUri();
  return avatarUrl(userLike && userLike.name);
}

function timeAgo(dateStr) {
  const d = new Date(dateStr);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return 'baru saja';
  if (diff < 3600) return Math.floor(diff/60) + 'm';
  if (diff < 86400) return Math.floor(diff/3600) + 'j';
  return Math.floor(diff/86400) + 'h';
}

// Format tanggal & waktu lengkap, misal: "27 Jul 2026, 14:30"
function formatDateTime(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '';
  const bulan = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  const tgl = d.getDate();
  const bln = bulan[d.getMonth()];
  const thn = d.getFullYear();
  const jam = String(d.getHours()).padStart(2,'0');
  const menit = String(d.getMinutes()).padStart(2,'0');
  return `${tgl} ${bln} ${thn}, ${jam}:${menit}`;
}

function showToast(msg, type='success') {
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.background = type === 'error' ? '#EF4444' : '';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function setLoading(id, show) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('hidden', !show);
}

// Ringkas halaman error HTML dari Google (mis. kuota habis / perlu otorisasi) menjadi satu kalimat pendek.
function describeServerText(text) {
  const t = String(text || '').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return t.substring(0, 140) || 'balasan kosong';
}
// Alasan singkat yang aman ditampilkan ke pengguna
function failReason(e) {
  const m = String((e && e.message) || e || '');
  if (/abort|timeout/i.test(m)) return 'server lambat merespons';
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'koneksi ke server terputus';
  return m.replace(/^Server error:\s*/, '').substring(0, 120);
}
// Toast error dengan alasan; maksimal 1x per 20 detik per jenis supaya tidak menumpuk saat polling
const _errToastAt = {};
function errToast(key, e) {
  try { console.error('[Pesaner]', key, e); window.__lastApiError = { key, message: String((e && e.message) || e), at: new Date().toISOString() }; } catch (x) {}
  const now = Date.now(); if (now - (_errToastAt[key] || 0) < 20000) return; _errToastAt[key] = now;
  const why = failReason(e);
  showToast(t(key) + (why ? ' — ' + why : ''), 'error');
}
async function apiCall(action, data = {}) {
  const params = new URLSearchParams({ action, ...data });
  const secret = action === 'login' || action === 'register';
  const url = secret ? SCRIPT_URL : SCRIPT_URL + '?' + params.toString();
  // Hanya permintaan BACA yang boleh diulang otomatis (menulis bisa terkirim dobel).
  const tries = /^(get|search|list)/i.test(action) ? 3 : 1;
  let lastErr;
  for (let i = 0; i < tries; i++) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const to = ctrl ? setTimeout(() => ctrl.abort(), 25000) : 0;
    try {
      const resp = await fetch(url, { method: secret ? 'POST' : 'GET', body: secret ? params : undefined, redirect: 'follow', signal: ctrl ? ctrl.signal : undefined });
      const text = await resp.text();
      try { return JSON.parse(text); }
      catch (e) { throw new Error('Server error: ' + describeServerText(text)); }
    } catch (e) {
      lastErr = e;
      if (i < tries - 1) await new Promise(r => setTimeout(r, 700 * (i + 1)));
    } finally { if (to) clearTimeout(to); }
  }
  throw lastErr;
}

// Pencarian user yang JUJUR terhadap error server: kalau backend membalas
// success:false (mis. TypeError di Apps Script, atau action belum dideploy),
// lempar error supaya UI menampilkan "Gagal mencari user" -- BUKAN diam-diam
// menampilkan "Tidak ada user ditemukan" seolah-olah hasilnya memang kosong.
async function apiSearchUsers(query) {
  const res = await apiCall('searchUsers', { query, excludeUsername: currentUser.username });
  if (!res || res.success === false) {
    throw new Error((res && res.message) || 'Gagal mencari user');
  }
  if (!Array.isArray(res.users)) res.users = [];
  return res;
}

// Dipakai khusus untuk payload besar (upload file base64) yang tidak muat di
// URL query string. Content-Type sengaja "text/plain" (bukan application/json)
// supaya browser TIDAK mengirim preflight OPTIONS — Apps Script Web App tidak
// mengimplementasikan doOptions, jadi preflight akan gagal kalau pakai
// application/json. Isi body tetap JSON valid, cuma header-nya saja yang beda.
async function apiPostJson(action, data = {}) {
  const resp = await fetch(SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, ...data }),
    redirect: 'follow'
  });
  const text = await resp.text();
  try { return JSON.parse(text); }
  catch(e) { throw new Error('Server error: ' + text.substring(0,200)); }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.readAsDataURL(file);
  });
}

// ======= CACHE-FIRST (STALE-WHILE-REVALIDATE) =======
// Dipakai supaya pindah menu terasa instan: tampilkan data lama dari
// localStorage dulu (kalau ada), lalu diam-diam ambil data terbaru dari
// server di belakang layar dan perbarui tampilan hanya jika ada perubahan.
const CACHE_PREFIX = 'pesaner_cache_';

function cacheGet(key) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch(e) { return null; }
}

function cacheSet(key, data) {
  try {
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ data, ts: Date.now() }));
  } catch(e) { /* localStorage penuh/di-nonaktifkan, abaikan saja */ }
}

function cacheClear(key) {
  try { localStorage.removeItem(CACHE_PREFIX + key); } catch(e) {}
}

// Dipanggil setelah aksi tulis (post baru, like, edit profil, dll) supaya
// menu terkait mengambil data segar di kunjungan berikutnya, bukan cache basi.
function cacheInvalidate(keys) {
  (Array.isArray(keys) ? keys : [keys]).forEach(cacheClear);
}

function userCacheKey(base) {
  return base + '_' + (currentUser ? currentUser.username : 'anon');
}

// ======= UNLOCK MENU KEUANGAN VIA REWARDED AD =======
// Menu Keuangan dikunci di balik AdMob Rewarded Video (native app saja).
// Status buka disimpan di localStorage dengan masa berlaku, supaya user
// tidak perlu nonton iklan lagi setiap kali pindah menu dalam durasi tsb.
const FINANCE_UNLOCK_HOURS = 24;

function financeUnlockKey() {
  return 'pesaner_fin_unlock_' + (currentUser ? currentUser.username : 'anon');
}

function isFinanceUnlocked() { return true; }

function setFinanceUnlocked() {
  try {
    const expiresAt = Date.now() + FINANCE_UNLOCK_HOURS * 60 * 60 * 1000;
    localStorage.setItem(financeUnlockKey(), String(expiresAt));
  } catch(e) {}
}

// Dipanggil MainActivity.kt lewat webView.evaluateJavascript setelah rewarded
// ad ditutup. earned=true kalau user nonton sampai selesai.
window.__onRewardResult = function(earned) {
  const btn = document.getElementById('btn-unlock-finance');
  if (btn) { btn.disabled = false; btn.classList.remove('opacity-60'); }

  if (earned) {
    setFinanceUnlocked();
    showToast(t('fin_toast_unlocked') || 'Menu Keuangan terbuka!');
    renderFinanceLockState();
  } else {
    showToast(t('fin_toast_ad_incomplete') || 'Iklan belum selesai ditonton, coba lagi.', 'error');
  }
};


// Tampilkan layar kunci atau konten Keuangan sesuai status unlock saat ini.
function renderFinanceLockState() {
  const unlocked = isFinanceUnlocked();
  document.getElementById('finance-locked').classList.toggle('hidden', unlocked);
  document.getElementById('finance-content').classList.toggle('hidden', !unlocked);
  if (unlocked) loadFinance();
}

// ======= AUTH =======
async function handleLogin() {
  const username = document.getElementById('login-username').value.toLowerCase().replace(/\s+/g,'');
  const password = document.getElementById('login-password').value;
  if (!username || !password) { showLoginError('Isi username dan password'); return; }

  setLoading('login-loading', true);
  document.getElementById('btn-login').disabled = true;
  try {
    const res = await apiCall('login', { username, password });
    if (res.success) {
      currentUser = res.user;
      localStorage.setItem('pesaner_user', JSON.stringify(currentUser));
      if (window.AnduSSO) window.AnduSSO.login(username, password);
      document.documentElement.classList.add('has-session');
      initApp();
    } else {
      showLoginError(translateServerMsg(res.message) || t('sm_login_failed'));
    }
  } catch(e) {
    showLoginError('Gagal terhubung ke server');
  }
  setLoading('login-loading', false);
  document.getElementById('btn-login').disabled = false;
}

function showLoginError(msg) {
  const el = document.getElementById('login-error');
  el.textContent = msg;
  el.classList.remove('hidden');
}

async function handleRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const username = document.getElementById('reg-username').value.trim().toLowerCase().replace(/\s+/g,'');
  const password = document.getElementById('reg-password').value;
  if (!name || !username || !password) { showRegisterError('Semua field wajib diisi'); return; }
  if (password.length < 6) { showRegisterError('Password minimal 6 karakter'); return; }

  setLoading('register-loading', true);
  document.getElementById('btn-register').disabled = true;
  try {
    const res = await apiCall('register', { name, username, password });
    if (res.success) {
      closeRegisterModal();
      document.getElementById('login-username').value = username;
      document.getElementById('login-password').value = password;
      await handleLogin();
    } else {
      showRegisterError(translateServerMsg(res.message) || t('sm_register_failed'));
    }
  } catch(e) {
    showRegisterError('Gagal terhubung ke server');
  }
  setLoading('register-loading', false);
  document.getElementById('btn-register').disabled = false;
}

function showRegisterError(msg) {
  const el = document.getElementById('register-error');
  el.textContent = msg;
  el.classList.remove('hidden');
}

// ======= BRIDGE andu OS (dipakai saat Pesaner tampil di dalam menu Pesan andu OS) =======
const PESANER_EMBED = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
function pesanerPostToOS(msg) {
  if (!PESANER_EMBED) return;
  try { window.parent.postMessage(Object.assign({ source: 'pesaner' }, msg), window.location.origin); } catch (e) {}
}
function pesanerEmbedNotify(total, delta, top) {
  let from = '', preview = '', ts = 0;
  try {
    if (top) {
      ts = Date.parse(top.lastAt || '') || 0;
      from = String(top.name || top.displayName || top.username || top.key || '');
      preview = typeof chatPreviewText === 'function' ? String(chatPreviewText(top.lastMessage) || '') : '';
    }
  } catch (e) {}
  pesanerPostToOS({ type: 'unread', total: total, delta: delta, from: from, preview: preview, ts: ts });
}
if (PESANER_EMBED) {
  // Konteks tampilan: 'pesan' (menu Pesan) atau 'settings' (halaman Profil di menu Pengaturan).
  document.documentElement.setAttribute('data-ctx', 'pesan');
  window.addEventListener('load', function () {
    pesanerPostToOS({ type: 'ready', loggedIn: !!(typeof currentUser !== 'undefined' && currentUser) });
    pesanerPostToOS({ type: 'pwa-ask' });
  });
  window.addEventListener('message', function (ev) {
    if (ev.origin !== window.location.origin || ev.source !== window.parent) return;
    const d = ev.data;
    if (!d || d.source !== 'andu-os') return;
    try {
      if (d.type === 'open' && (d.tab === 'chat' || d.tab === 'profile')) {
        document.documentElement.setAttribute('data-ctx', d.ctx === 'settings' ? 'settings' : 'pesan');
        // Sinkronkan sesi & kelas has-session bila login baru saja terjadi (mis. dari Pengaturan > Profil)
        if (typeof currentUser === 'undefined' || !currentUser) {
          let saved = null;
          try { saved = localStorage.getItem('pesaner_user'); } catch (e) {}
          if (saved) {
            try { currentUser = JSON.parse(saved); } catch (e) { currentUser = null; }
            if (currentUser && typeof initApp === 'function') initApp();
          }
        }
        if (typeof currentUser === 'undefined' || !currentUser) {
          document.documentElement.classList.remove('has-session');
          return;
        }
        document.documentElement.classList.add('has-session');
        if (d.tab === 'profile' && d.ctx === 'settings' && typeof goToOwnProfile === 'function') goToOwnProfile();
        else if (typeof switchTab === 'function') switchTab(d.tab);
        if (d.tab === 'chat' && typeof window.pesanerResumeSharedMedia === 'function') window.pesanerResumeSharedMedia();
      } else if (d.type === 'open-chat' && d.username) {
        // Dari app Telepon: buka percakapan langsung dengan pengguna yang dipilih
        document.documentElement.setAttribute('data-ctx', 'pesan');
        if (typeof currentUser === 'undefined' || !currentUser) {
          let saved = null;
          try { saved = localStorage.getItem('pesaner_user'); } catch (e) {}
          if (saved) {
            try { currentUser = JSON.parse(saved); } catch (e) { currentUser = null; }
            if (currentUser && typeof initApp === 'function') initApp();
          }
        }
        if (typeof currentUser === 'undefined' || !currentUser) {
          document.documentElement.classList.remove('has-session');
          if (typeof showToast === 'function') showToast('Masuk ke Pesaner dulu untuk mengirim pesan', 'error');
          return;
        }
        document.documentElement.classList.add('has-session');
        if (typeof openChatThreadByUsername === 'function') openChatThreadByUsername(String(d.username).replace(/^@/, ''));
      } else if (d.type === 'share-media' && Array.isArray(d.files) && d.files.length) {
        if (typeof window.pesanerReceiveSharedMedia === 'function') window.pesanerReceiveSharedMedia(d.files);
      } else if (d.type === 'logout' && typeof currentUser !== 'undefined' && currentUser && typeof handleLogout === 'function') {
        handleLogout();
      } else if (d.type === 'pwa-state' && typeof window.pwaOsState === 'function') {
        window.pwaOsState(d);
      } else if (d.type === 'notif-open' && typeof window.pwaOpenFromOS === 'function') {
        window.pwaOpenFromOS(d.data || {});
      }
    } catch (e) {}
  });
}

// ======= TERIMA FOTO/VIDEO DARI KAMERA & GALERI andu OS =======
// Alur: OS mengirim { type:'share-media', files:[{name,type,blob}] }. Jika ruang chat/grup sedang terbuka,
// muncul bar konfirmasi "Kirim ke <nama>"; jika belum, bar meminta pengguna membuka chat/grup tujuan.
(function initOsMediaShareReceiver() {
  if (typeof PESANER_EMBED === 'undefined' || !PESANER_EMBED) return;
  let pendingFiles = [];
  let thumbUrl = '';
  let sending = false;

  function toFileList(items) {
    return (items || []).map(function (item, i) {
      if (item instanceof File) return item;
      const blob = item && item.blob ? item.blob : item;
      const type = (item && item.type) || (blob && blob.type) || 'image/jpeg';
      const ext = /video/i.test(type) ? '.webm' : (/png/i.test(type) ? '.png' : '.jpg');
      const name = (item && item.name) || ('IMG_' + Date.now() + '_' + i + ext);
      return new File([blob], name, { type: type });
    }).filter(function (f) { return f && f.size > 0; });
  }
  function isVisible(id) {
    const el = document.getElementById(id);
    return !!el && !el.classList.contains('hidden');
  }
  // Tujuan aktif: ruang chat personal atau grup yang sedang terbuka
  function activeTarget() {
    if (isVisible('group-thread-view') && typeof activeGroupId !== 'undefined' && activeGroupId) {
      return { kind: 'group', label: (typeof activeGroupName !== 'undefined' && activeGroupName) ? activeGroupName : 'grup' };
    }
    if (isVisible('chat-thread-view') && typeof activeChatUsername !== 'undefined' && activeChatUsername) {
      return { kind: 'chat', label: '@' + activeChatUsername };
    }
    return null;
  }
  function clearBar() {
    const old = document.getElementById('os-share-bar');
    if (old) old.remove();
    if (thumbUrl) { try { URL.revokeObjectURL(thumbUrl); } catch (e) {} thumbUrl = ''; }
  }
  function cancelPending() { pendingFiles = []; clearBar(); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function renderBar() {
    clearBar();
    if (!pendingFiles.length) return;
    const tgt = activeTarget();
    thumbUrl = URL.createObjectURL(pendingFiles[0]);
    const isVid = /^video\//.test(pendingFiles[0].type);
    const bar = document.createElement('div');
    bar.id = 'os-share-bar';
    bar.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;transform:translateX(-50%);z-index:99999;display:flex;align-items:center;gap:10px;padding:8px 10px 8px 8px;border-radius:16px;background:rgba(15,23,42,.94);color:#fff;border:1px solid rgba(255,255,255,.18);box-shadow:0 12px 28px rgba(0,0,0,.35);width:max-content;max-width:calc(100vw - 20px);font-family:inherit';
    const media = isVid
      ? '<video src="' + thumbUrl + '" muted playsinline style="width:40px;height:40px;object-fit:cover;border-radius:10px;flex:none"></video>'
      : '<img src="' + thumbUrl + '" alt="" style="width:40px;height:40px;object-fit:cover;border-radius:10px;flex:none"/>';
    const n = pendingFiles.length;
    const title = tgt ? ('Kirim ' + n + (isVid && n === 1 ? ' video' : ' foto') + ' ke ' + esc(tgt.label) + '?') : (n + ' berkas siap dikirim');
    const sub = tgt ? '' : '<div style="opacity:.8;font-size:11.5px">Buka chat atau grup tujuan, lalu konfirmasi</div>';
    bar.innerHTML = media +
      '<div style="font-size:12.5px;line-height:1.3;min-width:0;overflow:hidden"><b style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + title + '</b>' + sub + '</div>' +
      (tgt ? '<button type="button" id="os-share-send" style="border:0;background:#2563EB;color:#fff;padding:7px 14px;border-radius:999px;font-weight:800;font-size:12.5px;cursor:pointer;flex:none">Kirim</button>' : '') +
      '<button type="button" id="os-share-cancel" aria-label="Batal" style="border:0;background:rgba(255,255,255,.14);color:#fff;width:28px;height:28px;border-radius:999px;font-weight:800;cursor:pointer;flex:none">✕</button>';
    document.body.appendChild(bar);
    bar.querySelector('#os-share-cancel').onclick = cancelPending;
    const sb = bar.querySelector('#os-share-send');
    if (sb) sb.onclick = sendPending;
  }

  // Kirim berurutan memakai handler resmi Pesaner (batas ukuran, opsi kirim gambar, unggah) agar perilaku sama dengan lampiran manual
  async function sendPending() {
    if (sending || !pendingFiles.length) return;
    const tgt = activeTarget();
    if (!tgt) { renderBar(); return; }
    sending = true;
    const files = pendingFiles.slice();
    pendingFiles = [];
    clearBar();
    try {
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        const kind = /^video\//.test(f.type) ? 'video' : 'image';
        const fake = { target: { files: [f], value: '' } };
        if (tgt.kind === 'group') await handleGroupFileSelected(fake, kind);
        else await handleChatFileSelected(fake, kind);
      }
    } catch (e) {
      if (typeof showToast === 'function') showToast('Gagal mengirim berkas dari Kamera/Galeri', 'error');
    }
    sending = false;
  }

  window.pesanerReceiveSharedMedia = function (raw) {
    const list = toFileList(raw);
    if (!list.length) return;
    pendingFiles = list;
    if (typeof currentUser === 'undefined' || !currentUser) {
      if (typeof showToast === 'function') showToast('Masuk dulu ke Pesaner untuk mengirim foto', 'error');
      pesanerPostToOS({ type: 'open-profile', username: '' });
      return;
    }
    document.documentElement.classList.add('has-session');
    if (!activeTarget() && typeof switchTab === 'function') switchTab('chat');
    setTimeout(renderBar, 160);
  };
  // Dipanggil saat tab Pesan dibuka lagi (mis. setelah login) agar berkas tertunda tetap ditawarkan
  window.pesanerResumeSharedMedia = function () {
    if (pendingFiles.length && typeof currentUser !== 'undefined' && currentUser) setTimeout(renderBar, 200);
  };

  // Perbarui bar ketika ruang chat/grup dibuka atau ditutup
  function watch() {
    const mo = new MutationObserver(function () { if (pendingFiles.length && !sending) setTimeout(renderBar, 120); });
    ['chat-thread-view', 'group-thread-view'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) mo.observe(el, { attributes: true, attributeFilter: ['class'] });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();

function handleLogout() {
  if (window.Mon) Mon.logout();
  try { if (window.pwaUnregisterFcm && currentUser) window.pwaUnregisterFcm(currentUser.username); } catch (e) {}
  if (window.AndroidBridge && typeof window.AndroidBridge.notifyLoggedOut === 'function') {
    window.AndroidBridge.notifyLoggedOut();
  }
  currentUser = null;
  try { pesanerEmbedNotify(0, 0, null); pesanerPostToOS({ type: 'session', loggedIn: false }); } catch (e) {}
  stopChatThreadPolling();
  stopChatListPolling();
  if (chatBadgePollInterval) { clearInterval(chatBadgePollInterval); chatBadgePollInterval = null; }
  try { localStorage.removeItem('pesaner_user'); } catch (e) {}
  document.documentElement.classList.remove('has-session');
  document.getElementById('app-main').style.display = 'none';
  document.getElementById('app-login').style.display = 'flex';
}

// ======= INIT =======
function _initAppOrig() {
  applyTranslations();
  const saved = localStorage.getItem('pesaner_user');
  if (saved) { try { currentUser = JSON.parse(saved); } catch (e) { currentUser = null; localStorage.removeItem('pesaner_user'); } }
  if (!currentUser) { document.documentElement.classList.remove('has-session'); return; }
  document.documentElement.classList.add('has-session');

  document.getElementById('app-login').style.display = 'none';
  document.getElementById('app-main').style.display = 'block';

  // Update UI with user data
  const av = resolveAvatarUrl(currentUser);
  document.getElementById('header-avatar').src = av;
  {const _fa=document.getElementById('feed-avatar'); if(_fa) _fa.src = av;}
  document.getElementById('profile-avatar').src = av;


  // Pulihkan layar terakhir (atau tujuan dari notifikasi/shortcut ?pwa=) agar refresh tidak selalu kembali ke Feed
  const VALID_TABS = ['profile', 'chat'];
  let startTab = 'chat', fromLink = false;
  try {
    const link = new URLSearchParams(location.search).get('pwa');
    if (link && VALID_TABS.includes(link)) {
      startTab = link; fromLink = true; window.__pesanerPwaConsumed = true;
      history.replaceState(null, '', location.pathname);
    } else {
      const sv = localStorage.getItem('pesaner_last_tab_' + currentUser.username);
      if (sv && VALID_TABS.includes(sv)) startTab = sv;
    }
  } catch (e) {}
  switchTab(startTab);
  if (startTab === 'chat' && !fromLink) {
    try {
      const lc = JSON.parse(localStorage.getItem('pesaner_last_chat_' + currentUser.username) || 'null');
      if (lc && lc.key && Date.now() - (lc.t || 0) < 12 * 3600 * 1000) {
        setTimeout(() => { try { if (lc.type === 'group') openGroupThread(lc.key, lc.name || ''); else openChatThread(lc.key, lc.name || lc.key, ''); } catch (e) {} }, 350);
      }
    } catch (e) {}
  }
  startChatBadgePolling();

  // Beritahu shell Android (kalau berjalan sebagai APK) bahwa user ini sudah
  // login, supaya token FCM device didaftarkan/diperbarui ke backend —
  // dipakai backend untuk mengirim push notification saat ada chat masuk.
  if (window.AndroidBridge && typeof window.AndroidBridge.notifyLoggedIn === 'function') {
    window.AndroidBridge.notifyLoggedIn(currentUser.username);
  }
}

function initApp() { _initAppOrig(); openPendingChat(); if (currentUser && window.Mon) Mon.init(currentUser); try { if (currentUser) pesanerPostToOS({ type: 'session', loggedIn: true, username: currentUser.username, name: currentUser.name || currentUser.displayName || currentUser.username }); if (document.documentElement.getAttribute('data-ctx') === 'settings' && typeof goToOwnProfile === 'function') goToOwnProfile(); } catch (e) {} }

// ======= TABS =======
function switchTab(tab) {
  try {
    if (currentUser) {
      localStorage.setItem('pesaner_last_tab_' + currentUser.username, tab);
      if (tab !== 'chat') localStorage.removeItem('pesaner_last_chat_' + currentUser.username);
    }
  } catch (e) {}
  if (tab !== 'chat' && tab !== 'profile') tab = 'chat';
  ['profile','chat'].forEach(t => {
    const el = document.getElementById('tab-'+t);
    if (el) el.classList.toggle('hidden', t !== tab);
  });
  // Update sidebar active
  document.querySelectorAll('[id^="nav-"][id$="-side"]').forEach(el => el.classList.remove('active'));
  const sideEl = document.getElementById('nav-'+tab+'-side');
  if (sideEl) sideEl.classList.add('active');

  // Hentikan polling chat thread kalau pindah dari tab chat
  if (tab !== 'chat') stopChatThreadPolling();

  if (tab === 'profile') loadProfile();
  if (tab === 'chat') openChatList();
}

// Profil siapa yang sedang dilihat. null = profil sendiri.
let viewingProfileUsername = null;

function goToOwnProfile() {
  viewingProfileUsername = null;
  switchTab('profile');
}

// Dipanggil saat klik nama/foto penulis post di feed atau profil
function viewUserProfile(username) {
  if (!username) return;
  viewingProfileUsername = (username === currentUser.username) ? null : username;
  switchTab('profile');
}

// ======= FEED =======
let feedOffset = 0;



function renderPosts(posts, containerId) {
  const container = document.getElementById(containerId);
  if (!posts.length) { container.innerHTML = ''; return; }
  container.innerHTML = posts.map(p => postCard(p)).join('');
}

// Tombol kontak (SMS/WA/Telegram/Email) yang tampil di setiap post,
// hanya untuk kontak yang oleh penulis post diset PUBLIK di profilnya.
// Buat template pesan otomatis berisi kutipan isi post, dipakai untuk
// mengisi otomatis SMS/WhatsApp/Telegram/Email saat tombol kontak diklik.
function buildContactMessageTemplate(post) {
  return t('contact_msg_template')
    .replace('{username}', currentUser.username)
    .replace('{content}', post.content);
}

function contactButtonsRow(p) {
  const contacts = p.authorContacts || {};
  const buttons = [];
  const msgText = buildContactMessageTemplate(p);
  const encodedMsg = encodeURIComponent(msgText);

  if (contacts.sms) {
    buttons.push(`<a href="sms:${escHtml(contacts.sms)}?body=${encodedMsg}" class="action-btn" title="${t('contact_sms_title')} ${escHtml(p.authorName)}" onclick="event.stopPropagation()">
      <span class="material-symbols-outlined" style="font-size:18px">sms</span>
    </a>`);
  }
  if (contacts.wa) {
    const waNum = normalizePhoneForWa(contacts.wa);
    buttons.push(`<a href="https://wa.me/${waNum}?text=${encodedMsg}" target="_blank" rel="noopener noreferrer" class="action-btn" title="${t('contact_wa_title')} ${escHtml(p.authorName)}" onclick="event.stopPropagation()">
      ${contactIconSvg('wa', 16)}
    </a>`);
  }
  if (contacts.telegram) {
    const tgVal = String(contacts.telegram).trim();
    const tgHref = tgVal.startsWith('@') ? `https://t.me/${tgVal.slice(1)}` : `https://t.me/+${tgVal.replace(/[^\d]/g,'')}`;
    buttons.push(`<a href="${tgHref}?text=${encodedMsg}" target="_blank" rel="noopener noreferrer" class="action-btn" title="${t('contact_tg_title')} ${escHtml(p.authorName)}" onclick="event.stopPropagation()">
      ${contactIconSvg('telegram', 16)}
    </a>`);
  }
  if (contacts.email) {
    const subject = encodeURIComponent('Pesan terkait post kamu di Pesaner');
    buttons.push(`<a href="mailto:${escHtml(contacts.email)}?subject=${subject}&body=${encodedMsg}" class="action-btn" title="${t('contact_email_title')} ${escHtml(p.authorName)}" onclick="event.stopPropagation()">
      <span class="material-symbols-outlined" style="font-size:18px">mail</span>
    </a>`);
  }
  return buttons.join('');
}

function postCard(p) {
  const av = resolveAvatarUrl({ name: p.authorName, avatarUrl: p.authorAvatarUrl });
  const liked = p.likedBy && p.likedBy.includes(currentUser.username);
  const isOwner = p.authorUsername === currentUser.username || currentUser.role === 'admin';
  const isPrivate = p.privacy === 'private';
  return `<div class="post-card pn-post" id="post-${p.id}">
    <div class="pn-ph">
      <img src="${av}" class="pn-av" onclick="viewUserProfile('${p.authorUsername}')" alt=""/>
      <div class="pn-who" onclick="viewUserProfile('${p.authorUsername}')"><b>${escHtml(p.authorName)}</b><small>${formatDateTime(p.createdAt)} · ${timeAgo(p.createdAt)}${isPrivate ? ' 🔒' : ''}</small></div>
      ${isOwner ? `<button onclick="deletePost('${p.id}')" class="pn-x" aria-label="Hapus">🗑</button>` : ''}
    </div>
    <p class="pn-tx">${linkifyContent(String(p.content || '').replace(/\s*\[img:[a-z0-9]+\]/ig, '').trim())}</p>
    ${youtubeEmbedHtml(p.content)}
    <div class="pn-ac">
      <button onclick="toggleLike('${p.id}')" class="action-btn ${liked?'liked':''}">
        <span class="material-symbols-outlined ${liked?'fill-icon':''}" style="font-size:20px">favorite</span>
        <span id="like-count-${p.id}">${p.likes||0}</span>
      </button>
      ${contactButtonsRow(p)}
    </div>
  </div>`;
}

function escHtml(str) {
  return String(str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Escape lalu ubah URL/link menjadi <a> yang bisa diklik
function linkifyContent(str) {
  const escaped = escHtml(str);
  const urlRegex = /((https?:\/\/|www\.)[^\s<]+)/gi;
  return escaped.replace(urlRegex, (match) => {
    let href = match;
    if (!/^https?:\/\//i.test(href)) href = 'https://' + href;
    // buang tanda baca penutup yang mungkin ikut tertangkap (. , ) dll)
    let trailing = '';
    const trailMatch = match.match(/[.,!?;:)\]]+$/);
    if (trailMatch) {
      trailing = trailMatch[0];
      match = match.slice(0, -trailing.length);
      href = href.slice(0, -trailing.length);
    }
    return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="post-link" onclick="event.stopPropagation()">${match}</a>${trailing}`;
  });
}

// Deteksi link YouTube di dalam teks post dan ambil video ID-nya (mendukung
// youtube.com/watch?v=, youtu.be/, youtube.com/shorts/, dan youtube.com/embed/)
function extractYoutubeId(content) {
  if (!content) return null;
  const re = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i;
  const m = String(content).match(re);
  return m ? m[1] : null;
}

// Bangun HTML embed player YouTube (responsive, 16:9) untuk ditampilkan di feed.
// Pakai klik-untuk-putar (lazy activate) berbasis thumbnail: lebih ringan, dan kalau
// videonya memang tidak bisa di-embed oleh pemiliknya (mis. Error 153), tautan
// "Tonton di YouTube" tetap tersedia sebagai fallback.
function youtubeEmbedHtml(content) {
  const videoId = extractYoutubeId(content);
  if (!videoId) return '';
  const uid = 'yt-' + videoId + '-' + Math.random().toString(36).slice(2, 8);
  return `<div id="${uid}" class="yt-embed-wrap" style="position:relative;width:100%;padding-top:56.25%;margin:8px 0;border-radius:12px;overflow:hidden;background:#000;cursor:pointer;"
      onclick="event.stopPropagation(); playYoutubeEmbed('${uid}', '${videoId}')">
    <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="YouTube thumbnail"
      style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;"
      onerror="this.style.display='none'"/>
    <div style="position:absolute;inset:0;background:rgba(0,0,0,0.15);display:flex;align-items:center;justify-content:center;">
      <div style="width:64px;height:64px;border-radius:50%;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;">
        <span class="material-symbols-outlined" style="font-size:34px;color:#fff;">play_arrow</span>
      </div>
    </div>
    <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" rel="noopener noreferrer"
      onclick="event.stopPropagation()"
      style="position:absolute;bottom:8px;right:10px;font-size:11px;color:#fff;background:rgba(0,0,0,0.55);padding:3px 8px;border-radius:6px;text-decoration:none;">
      Tonton di YouTube
    </a>
  </div>`;
}

// Ganti thumbnail dengan iframe player asli saat diklik (lazy-load embed).
function playYoutubeEmbed(wrapId, videoId) {
  const wrap = document.getElementById(wrapId);
  if (!wrap) return;
  wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1"
      style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
      title="YouTube video player"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
      loading="lazy"></iframe>`;
}

// ======= POST MODAL =======


// ======= JURNAL HARIAN =======
// Backend (GAS) TIDAK berubah: tetap getJournalEntries / createJournalEntry / updateJournalEntry / deleteJournalEntry
// dengan field { username, content, mood }. Semua fitur baru (tag #, filter, insight, dikte suara, PDF) berjalan di sisi client.

// detik
const JR_SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
let jrQuoteIdx = -1;
let jrPromptIdx = -1;
let jrSttLang = (function () { try { return localStorage.getItem('pesaner_jr_stt_lang'); } catch (e) { return null; } })() || (currentLang === 'en' ? 'en-US' : 'id-ID');

// ---------- util ----------

// ---------- mood picker (signature asli dipertahankan) ----------




// ---------- muat data (logika asli dipertahankan) ----------


// Muat sisa halaman lewat endpoint yang sama (dipakai ekspor PDF & statistik lengkap)

// ---------- filter ----------

// ---------- kartu & daftar ----------




// ---------- hero / quote ----------

// ---------- statistik / insight ----------

// ---------- composer ----------

// ---------- simpan / edit / hapus (logika asli dipertahankan) ----------





// ---------- DIKTE SUARA (speech to text) ----------
// Memakai Web Speech API (SpeechRecognition). Hasil dikte masuk ke textarea target (catatan baru atau modal edit).
// Kalau engine tidak tersedia (mis. sebagian WebView Android), user diarahkan ke mikrofon keyboard.







// ---------- EKSPOR PDF ----------
// PDF dibuat langsung di perangkat: kertas HTML (font Newsreader/Plus Jakarta) -> html2canvas -> jsPDF.
// Library dimuat sekali saat pertama kali dibutuhkan, supaya aplikasi tidak bertambah berat.






// cari baris kosong (celah antar baris teks) dekat posisi potong supaya teks tidak terbelah di tengah huruf





// ======= NOTIFIKASI SUARA CHAT =======
// Pakai Web Audio API (nada beep sintetis) supaya tidak perlu file audio
// eksternal dan tetap ringan. Browser modern memblokir audio otomatis
// sebelum ada interaksi user, jadi AudioContext baru dibuat/di-resume saat
// user pertama kali menyentuh layar (klik/tap), lalu dipakai ulang seterusnya.
let notifAudioCtx = null;

function unlockNotifAudio() {
  if (notifAudioCtx) {
    if (notifAudioCtx.state === 'suspended') notifAudioCtx.resume().catch(()=>{});
    return;
  }
  try {
    notifAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
  } catch(e) { /* Web Audio tidak didukung, abaikan */ }
}
document.addEventListener('click', unlockNotifAudio, { once: true });
document.addEventListener('touchstart', unlockNotifAudio, { once: true });

function playChatNotificationSound() {
  if (!notifAudioCtx) { unlockNotifAudio(); if (!notifAudioCtx) return; }
  if (notifAudioCtx.state === 'suspended') notifAudioCtx.resume().catch(()=>{});

  try {
    const ctx = notifAudioCtx;
    const now = ctx.currentTime;

    // Dua nada pendek (naik) mirip notifikasi chat pada umumnya
    [ [880, now, 0.11], [1175, now + 0.11, 0.14] ].forEach(([freq, start, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.22, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });
  } catch(e) { /* jangan sampai error suara mengganggu fungsi chat */ }
}

// ======= CHAT =======
let chatListPollInterval = null;
let chatThreadPollInterval = null;
let chatBadgePollInterval = null;
let activeChatUsername = null;
let activeChatName = null;
let chatMessages = [];
let chatHasMoreOlder = false;
const CHAT_PAGE_SIZE = 30;

// ---- Grup ----
let groupThreadPollInterval = null;
let activeGroupId = null;
let activeGroupName = null;
let groupMessages = [];
let groupHasMoreOlder = false;
let newGroupSelectedMembers = []; // [{username, name}]
let newGroupSearchTimeout = null;
let groupAddMemberSearchTimeout = null;

function startChatBadgePolling() {
  updateChatBadge();
  if (chatBadgePollInterval) clearInterval(chatBadgePollInterval);
  chatBadgePollInterval = setInterval(() => { if (!document.hidden) window.__pnRun('badge'); }, 5000);
}

let lastKnownUnreadTotal = 0;
let unreadBaselineLoaded = false;

async function updateChatBadge() {
  if (!currentUser) return;
  try {
    const [convRes, groupRes] = await Promise.all([
      apiCall('getConversations', { username: currentUser.username }),
      apiCall('getGroups', { username: currentUser.username }).catch(() => ({ groups: [] }))
    ]);
    const convTotal = (convRes.conversations || []).reduce((s, c) => s + (c.unread || 0), 0);
    const groupTotal = (groupRes.groups || []).reduce((s, g) => s + (g.unread || 0), 0);
    const total = convTotal + groupTotal;
    if (!unreadBaselineLoaded) {
      unreadBaselineLoaded = true;
      try { lastKnownUnreadTotal = parseInt(localStorage.getItem('pesaner_unread_' + currentUser.username) || '0', 10) || 0; } catch (e) {}
    }

    // Kalau total unread bertambah dibanding sebelumnya, artinya ada pesan
    // baru masuk (dari percakapan mana pun, bahkan saat user tidak sedang
    // membuka menu Chat) -> bunyikan notifikasi.
    if (total > lastKnownUnreadTotal) {
      playChatNotificationSound();
    }
    try { if (typeof pwaOnUnread === 'function') pwaOnUnread(total, total - lastKnownUnreadTotal); } catch (e) {}
    try {
      const _top = (convRes.conversations || []).find(c => (c.unread || 0) > 0) || (groupRes.groups || []).find(g => (g.unread || 0) > 0) || null;
      pesanerEmbedNotify(total, total - lastKnownUnreadTotal, _top);
    } catch (e) {}
    lastKnownUnreadTotal = total;
    try { localStorage.setItem('pesaner_unread_' + currentUser.username, String(total)); } catch (e) {}

    ['chat-badge-side', 'chat-badge-mobile'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (total > 0) {
        el.textContent = total > 99 ? '99+' : total;
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
  } catch (e) { /* diamkan, badge cuma hiasan */ }
}

function stopChatThreadPolling() {
  if (chatThreadPollInterval) { clearInterval(chatThreadPollInterval); chatThreadPollInterval = null; }
  activeChatUsername = null;
}
function stopGroupThreadPolling() {
  if (groupThreadPollInterval) { clearInterval(groupThreadPollInterval); groupThreadPollInterval = null; }
  activeGroupId = null;
}
function stopChatListPolling() {
  if (chatListPollInterval) { clearInterval(chatListPollInterval); chatListPollInterval = null; }
}

// ---- List percakapan (personal + grup digabung, diurutkan berdasarkan waktu terakhir) ----
function openChatList() {
  stopChatThreadPolling();
  stopGroupThreadPolling();
  document.getElementById('chat-list-view').classList.remove('hidden');
  document.getElementById('chat-thread-view').classList.add('hidden');
  document.getElementById('group-thread-view').classList.add('hidden');
  loadChatList();
  if (chatListPollInterval) clearInterval(chatListPollInterval);
  chatListPollInterval = setInterval(() => { if (!document.hidden) window.__pnRun('list'); }, 5000);
}

async function loadChatList() {
  const loading = document.getElementById('chat-list-loading');
  const container = document.getElementById('chat-list-container');
  const empty = document.getElementById('chat-list-empty');
  if (!container.dataset.loaded) loading.classList.remove('hidden');
  try {
    const [convRes, groupRes] = await Promise.all([
      apiCall('getConversations', { username: currentUser.username }),
      apiCall('getGroups', { username: currentUser.username }).catch(() => ({ groups: [] }))
    ]);
    if (convRes && convRes.success === false) throw new Error(convRes.message || 'Server menolak permintaan');
    const conversations = (convRes.conversations || []).map(c => Object.assign({ kind: 'user' }, c));
    const groups = (groupRes.groups || []).map(g => Object.assign({ kind: 'group' }, g));
    const full = conversations.concat(groups).sort((a, b) => new Date(b.lastAt || 0) - new Date(a.lastAt || 0));
    const list = full.filter(i => i.kind === pnChat.f);
    pnChatUI(full);

    container.dataset.loaded = '1';
    empty.classList.toggle('hidden', list.length > 0);
    container.innerHTML = list.map(item => {
      const preview = (item.lastFromMe ? 'Kamu: ' : '') + chatPreviewText(item.lastMessage);
      if (item.kind === 'group') {
        return `<div class="chat-list-item" onclick="openGroupThread('${item.id}', '${escHtml(item.name).replace(/'/g,"\\'")}')">
          <div class="avatar w-12 h-12 flex-shrink-0 flex items-center justify-center" style="background:#0077CC;color:#fff;">
            <span class="material-symbols-outlined">groups</span>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline gap-2">
              <p class="font-bold text-sm truncate">${escHtml(item.name)} <span class="text-[10px] font-normal text-on-surface-muted">· Grup</span></p>
              <span class="text-[11px] text-on-surface-muted flex-shrink-0">${item.lastAt ? formatDateTime(item.lastAt) : ''}</span>
            </div>
            <p class="text-xs ${item.unread > 0 ? 'text-on-surface font-semibold' : 'text-on-surface-muted'} truncate">${escHtml(preview)}</p>
          </div>
          ${item.unread > 0 ? `<span class="chat-unread-badge">${item.unread > 99 ? '99+' : item.unread}</span>` : ''}
        </div>`;
      }
      return `<div class="chat-list-item" onclick="openChatThread('${item.username}', '${escHtml(item.name).replace(/'/g,"\\'")}', '${escHtml(item.avatarUrl||'').replace(/'/g,"\\'")}')">
        <img alt="" src="${resolveAvatarUrl({ name: item.name, avatarUrl: item.avatarUrl })}" class="avatar w-12 h-12 flex-shrink-0"/>
        <div class="flex-1 min-w-0">
          <div class="flex justify-between items-baseline gap-2">
            <p class="font-bold text-sm truncate">${escHtml(item.name)}</p>
            <span class="text-[11px] text-on-surface-muted flex-shrink-0">${item.lastAt ? formatDateTime(item.lastAt) : ''}</span>
          </div>
          <p class="text-xs ${item.unread > 0 ? 'text-on-surface font-semibold' : 'text-on-surface-muted'} truncate">${escHtml(preview)}</p>
        </div>
        ${item.unread > 0 ? `<span class="chat-unread-badge">${item.unread > 99 ? '99+' : item.unread}</span>` : ''}
      </div>`;
    }).join('');
  } catch (e) {
    errToast('toast_chatlist_fail', e);
  }
  loading.classList.add('hidden');
}

// ---- Thread percakapan ----
function openChatThread(username, name, avUrl) {
  stopChatListPolling();
  stopGroupThreadPolling();
  activeChatUsername = username;
  activeChatName = name;
  chatMessages = [];
  chatHasMoreOlder = false;

  document.getElementById('chat-list-view').classList.add('hidden');
  document.getElementById('chat-thread-view').classList.remove('hidden');
  document.getElementById('chat-thread-avatar').src = resolveAvatarUrl({ name, avatarUrl: avUrl });
  document.getElementById('chat-thread-name').textContent = name;
  document.getElementById('chat-thread-username').textContent = '@' + username;
  document.getElementById('chat-thread-avatar').onclick = () => viewUserProfile(username);
  document.getElementById('chat-thread-header-info').onclick = () => viewUserProfile(username);
  document.getElementById('chat-messages').innerHTML = '';
  document.getElementById('chat-input').value = '';
  autoGrowTextarea(document.getElementById('chat-input'));

  loadChatThread(true);
  apiCall('markConversationRead', { username: currentUser.username, otherUsername: username }).then(updateChatBadge).catch(()=>{});

  if (chatThreadPollInterval) clearInterval(chatThreadPollInterval);
  chatThreadPollInterval = setInterval(() => { if (!document.hidden) window.__pnRun('thread'); }, 2000);
}

function backToChatList() {
  stopChatThreadPolling();
  openChatList();
}

// Dipanggil dari MainActivity.kt (Android) saat user men-tap notifikasi push
// chat masuk. Memastikan tab Chat aktif lalu langsung membuka thread yang
// dituju. Nama tampilan diambil dari daftar percakapan yang sudah ada; kalau
// belum ada di cache, tampilkan username dulu sebagai placeholder.
async function openChatThreadByUsername(username) {
  if (!currentUser) return; // sesi belum siap, akan dicoba lagi lewat pendingOpenChatUsername di native
  switchTab('chat');
  let name = username;
  let avUrl = '';
  try {
    const res = await apiCall('getUserProfile', { username, viewerUsername: currentUser.username });
    if (res.success && res.profile) {
      name = res.profile.name || username;
      avUrl = res.profile.avatarUrl || '';
    }
  } catch(e) { /* pakai username sebagai fallback nama */ }
  openChatThread(username, name, avUrl);
}

async function loadChatThread(scrollToBottom) {
  const loading = document.getElementById('chat-messages-loading');
  loading.classList.remove('hidden');
  try {
    const res = await apiCall('getConversation', { username: currentUser.username, otherUsername: activeChatUsername, offset: 0, limit: CHAT_PAGE_SIZE });
    if (res && res.success === false) throw new Error(res.message || 'Server menolak permintaan');
    chatMessages = (res.messages || []).map(m => Object.assign({ status: 'sent' }, m));
    chatHasMoreOlder = !!res.hasMore;
    renderChatMessages();
    document.getElementById('btn-load-more-chat').classList.toggle('hidden', !chatHasMoreOlder);
    if (scrollToBottom) scrollChatToBottom();
  } catch (e) {
    errToast('toast_msgs_fail', e);
  }
  loading.classList.add('hidden');
}

async function loadMoreChatMessages() {
  const btn = document.getElementById('btn-load-more-chat');
  btn.disabled = true;
  btn.innerHTML = '<span class="piner-loader pl-xs"></span> Memuat...';
  try {
    const res = await apiCall('getConversation', { username: currentUser.username, otherUsername: activeChatUsername, offset: chatMessages.length, limit: CHAT_PAGE_SIZE });
    const older = (res.messages || []).map(m => Object.assign({ status: 'sent' }, m));
    chatMessages = older.concat(chatMessages);
    chatHasMoreOlder = !!res.hasMore;
    const container = document.getElementById('chat-scroll');
    const prevHeight = container.scrollHeight;
    renderChatMessages();
    container.scrollTop = container.scrollHeight - prevHeight;
    btn.classList.toggle('hidden', !chatHasMoreOlder);
  } catch (e) {
    showToast(t('toast_msgs_more_fail'), 'error');
  }
  btn.disabled = false;
  btn.textContent = t('btn_load_more_chat');
}

// Polling ringan: ambil pesan terbaru, perbarui status baca pesan lama, tambahkan pesan baru
async function pollNewChatMessages() {
  if (!activeChatUsername) return;
  try {
    const res = await apiCall('getConversation', { username: currentUser.username, otherUsername: activeChatUsername, offset: 0, limit: CHAT_PAGE_SIZE });
    const latest = res.messages || [];
    const latestById = {};
    latest.forEach(m => { latestById[m.id] = m; });

    let changed = false;
    // Perbarui status baca (✓✓) untuk pesan yang sudah pernah ditampilkan
    chatMessages.forEach(m => {
      const fresh = latestById[m.id];
      if (fresh) {
        if (m.read !== fresh.read) { m.read = fresh.read; changed = true; }
        if (fresh.viewOnceState && m.viewOnceState !== fresh.viewOnceState) { m.viewOnceState = fresh.viewOnceState; changed = true; }
        if (m.status !== 'sent') { m.status = 'sent'; changed = true; }
      }
    });

    const knownIds = new Set(chatMessages.map(m => m.id));
    const newOnes = latest.filter(m => !knownIds.has(m.id)).map(m => Object.assign({ status: 'sent' }, m));
    if (newOnes.length) {
      chatMessages = chatMessages.concat(newOnes);
      changed = true;
    }

    if (changed) {
      renderChatMessages();
      if (newOnes.length) chatMaybeAutoScroll('chat', newOnes.filter(m => m.fromUsername === activeChatUsername).length, newOnes.some(m => m.fromUsername === currentUser.username));
    }

    const incoming = newOnes.some(m => m.fromUsername === activeChatUsername);
    if (incoming) {
      playChatNotificationSound();
      apiCall('markConversationRead', { username: currentUser.username, otherUsername: activeChatUsername }).catch(()=>{});
      updateChatBadge();
    }
  } catch (e) { /* polling diam-diam, jangan ganggu user dengan toast */ }
}

function chatStatusHtml(m) {
  if (m.status === 'pending') {
    return `<span class="material-symbols-outlined" style="font-size:13px;">schedule</span>`;
  }
  if (m.status === 'failed') {
    return `<span class="material-symbols-outlined" style="font-size:13px;color:#EF4444;">error</span><span class="chat-status-retry" onclick="retryFailedMessage('${m.id}')">Gagal, kirim ulang</span>`;
  }
  if (m.read) {
    return `<span class="chat-status-read">✓✓</span>`;
  }
  return `<span>✓</span>`;
}

// Isi bubble sesuai tipe pesan. Tipe selain 'text' selalu punya fileUrl
// (kecuali 'contact', yang datanya ada di content sebagai JSON string).
// Dipanggil lewat onerror="" di <img alt=""> bubble chat kalau thumbnail Google
// Drive gagal dimuat (jaringan lambat, atau file belum selesai diproses
// Google). Daripada menampilkan ikon gambar patah selamanya, kita ganti
// jadi kotak "Ketuk untuk buka gambar" yang mengarah ke halaman Drive-nya,
// dengan id file diambil dari URL yang gagal tadi.
async function handleChatImageError(imgEl) {
  const failedUrl = imgEl.src;
  // Tahap 2: ambil isi gambar lewat Apps Script (getChatFileData) lalu tampilkan dari Blob,
  // sama seperti video/voice note, supaya gambar tetap tampil langsung di bubble.
  const bfid = imgEl.dataset.fid || attDriveId(failedUrl);
  if (bfid && imgEl.dataset.stage !== 'blob' && !/^blob:/.test(failedUrl)) {
    imgEl.dataset.stage = 'blob';
    try {
      let u = ATT_BLOB_CACHE[bfid];
      if (!u) {
        const res = await apiPostJson('getChatFileData', { username: currentUser.username, fileId: bfid });
        if (!res || !res.success || !res.base64Data) throw new Error('tidak ada data');
        const bin = atob(res.base64Data);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        u = URL.createObjectURL(new Blob([arr], { type: res.mimeType || 'image/jpeg' }));
        ATT_BLOB_CACHE[bfid] = u;
      }
      imgEl.src = u;
      return;
    } catch (e) { /* lanjut ke kartu tautan */ }
  }
  const idMatch = failedUrl.match(/[?&]id=([^&]+)/);
  const fileId = idMatch ? idMatch[1] : null;
  const fallbackHref = fileId ? ('https://drive.google.com/file/d/' + fileId + '/view') : failedUrl;

  const wrapper = document.createElement('div');
  wrapper.style.cssText = 'width:220px;padding:14px;border-radius:12px;background:rgba(0,0,0,0.06);text-align:center;';
  wrapper.innerHTML = `
    <span class="material-symbols-outlined" style="font-size:28px;opacity:0.6;">broken_image</span>
    <div class="text-xs mt-1" style="opacity:0.7;">Gambar gagal dimuat</div>
    <a href="${fallbackHref}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold" style="color:#0077CC;text-decoration:underline;">Buka di Google Drive</a>
  `;
  const link = imgEl.closest('a');
  if (link && link.parentNode) {
    link.parentNode.replaceChild(wrapper, link);
  } else {
    imgEl.replaceWith(wrapper);
  }
}

function chatBubbleContent(m) {
  const type = m.type || 'text';

  if (isStickerMsg(m)) {
    return `<img class="chat-sticker" src="${escHtml(m.fileUrl)}" alt="Stiker" loading="lazy" onerror="handleChatImageError(this)"/>`;
  }

  if (type === 'image') {
    if (isViewOnceMsg(m)) return viewOnceBubble(m);
    const ifid = attDriveId(m.fileUrl);
    const isrc = (ifid && ATT_BLOB_CACHE[ifid]) ? ATT_BLOB_CACHE[ifid] : m.fileUrl;
    return `<img class="chat-img" src="${escHtml(isrc)}"${ifid ? ` data-fid="${ifid}"` : ''} alt="Foto" loading="lazy" onclick="openImageViewer(this)" onerror="handleChatImageError(this)"/>${m.content ? `<div class="mt-1.5">${linkifyContent(m.content)}</div>` : ''}`;
  }

  if (type === 'video' || type === 'audio' || type === 'voice') {
    const url = escHtml(m.fileUrl);
    const fid = attDriveId(m.fileUrl);
    const pu = escHtml(fid ? (ATT_BLOB_CACHE[fid] || attDirectUrl(fid)) : m.fileUrl);
    const fa = fid ? ` data-fid="${fid}"` : '';
    const caption = (type === 'video' && m.content) ? `<div class="mt-1.5">${linkifyContent(m.content)}</div>` : '';
    const sizeTxt = m.fileSize ? formatFileSize(Number(m.fileSize)) : '';
    const isNote = type === 'video' && /^videonote_/i.test(m.fileName || '');
    const dur = m.duration ? ' · ' + escHtml(String(m.duration)) + 's' : '';
    const isAud = type !== 'video';
    const label = type === 'voice' ? '🎤 Pesan Suara' : (isAud ? '🎵 ' + escHtml(m.fileName || 'Audio') : escHtml(m.fileName || 'Video'));
    // Cadangan: kartu tautan lama (buka/unduh lewat viewer Drive) bila pemutaran langsung gagal.
    const fallback = `<a class="att-fallback items-center gap-2" href="${url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit;"><span class="material-symbols-outlined" style="font-size:28px;">${isAud ? 'audio_file' : 'movie'}</span><div class="min-w-0"><div class="text-xs font-bold truncate" style="max-width:160px;">${label}</div><div class="text-[11px] opacity-80">${isAud ? (m.duration ? escHtml(String(m.duration)) + 's · ' : '') : (sizeTxt ? sizeTxt + ' · ' : '')}Ketuk untuk buka/unduh</div></div></a>`;
    let player;
    if (isNote) {
      player = `<div class="att-note" onclick="attToggleNote(this)"><video src="${pu}#t=0.1"${fa} preload="metadata" playsinline loop onerror="attMediaFailed(this)" onplay="this.parentNode.classList.add('playing')" onpause="this.parentNode.classList.remove('playing')"></video><span class="att-play"><span class="material-symbols-outlined" style="font-size:52px;">play_circle</span></span></div><div class="text-[11px] opacity-80 text-center" style="margin-top:3px;">⭕ Video Note${dur}</div>`;
    } else if (isAud) {
      player = `<div class="text-[11px] font-bold" style="margin-bottom:4px;">${label}${dur}</div><audio class="att-player" src="${pu}"${fa} controls preload="metadata" onerror="attMediaFailed(this)" style="width:230px;max-width:100%;height:40px;display:block;"></audio>`;
    } else {
      player = `<video class="att-player" src="${pu}#t=0.1"${fa} controls preload="metadata" playsinline onerror="attMediaFailed(this)" style="max-width:240px;max-height:300px;border-radius:12px;display:block;background:#000;"></video>`;
    }
    return `<div class="att-media">${player}${fallback}</div>${caption}`;
  }

  if (type === 'document') {
    const size = m.fileSize ? formatFileSize(Number(m.fileSize)) : '';
    return `<a href="${escHtml(m.fileUrl)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2" style="text-decoration:none;color:inherit;">
      <span class="material-symbols-outlined" style="font-size:28px;">description</span>
      <div class="min-w-0">
        <div class="text-xs font-bold truncate" style="max-width:160px;">${escHtml(m.fileName || 'Dokumen')}</div>
        <div class="text-[10px] opacity-70">${size}</div>
      </div>
    </a>`;
  }

  if (type === 'contact') {
    let c = { name: 'Kontak', phone: '' };
    try { c = Object.assign(c, JSON.parse(m.content)); } catch (e) {}
    const telHref = c.phone ? `tel:${encodeURIComponent(c.phone)}` : '#';
    return `<div class="flex items-center gap-2">
      <span class="material-symbols-outlined" style="font-size:28px;">person</span>
      <div class="min-w-0">
        <div class="text-xs font-bold truncate" style="max-width:160px;">${escHtml(c.name)}</div>
        <div class="text-[10px] opacity-70">${escHtml(c.phone)}</div>
      </div>
      ${c.phone ? `<a href="${telHref}" class="ml-1" style="color:inherit;"><span class="material-symbols-outlined" style="font-size:20px;">call</span></a>` : ''}
    </div>`;
  }

  { const _loc = locParse(m.content); if (_loc && (m.type || 'text') === 'text') return locCardHtml(_loc); }
  // default: text
  return linkifyContent(m.content);
}

function renderChatMessages() {
  const container = document.getElementById('chat-messages');
  attSetMessagesHtml(container, chatMessages.map(m => {
    const isMe = m.fromUsername === currentUser.username;
    const type = m.type || 'text';
    const mediaTypes = ['image', 'video', 'document', 'audio', 'voice', 'contact'];
    const bubbleClass = ((mediaTypes.includes(type) || isLocMsg(m)) ? ' media' : '') + (isStickerMsg(m) ? ' sticker' : '');
    return `<div class="chat-bubble-row ${isMe ? 'me' : 'them'}">
      <div class="chat-bubble-wrap">
        <div class="chat-bubble ${isMe ? 'me' : 'them'}${bubbleClass}">${chatBubbleContent(m)}</div>
        <div class="chat-bubble-time ${isMe ? 'me' : 'them'}">
          <span>${formatDateTime(m.createdAt)}</span>
          ${isMe ? chatStatusHtml(m) : ''}
        </div>
      </div>
    </div>`;
  }).join(''));
}

function scrollChatToBottom() { scrollThreadToBottom('chat'); }

// ======= GRUP CHAT =======
const GROUP_MAX_FILE_BYTES = 25 * 1024 * 1024; // samakan dengan batas di Code.gs

function openGroupThread(groupId, name) {
  stopChatListPolling();
  stopChatThreadPolling();
  activeGroupId = groupId;
  activeGroupName = name;
  groupMessages = [];
  groupHasMoreOlder = false;

  document.getElementById('chat-list-view').classList.add('hidden');
  document.getElementById('chat-thread-view').classList.add('hidden');
  document.getElementById('group-thread-view').classList.remove('hidden');
  document.getElementById('group-thread-name').textContent = name;
  document.getElementById('group-thread-member-count').textContent = '';
  document.getElementById('group-messages').innerHTML = '';
  document.getElementById('group-input').value = '';
  autoGrowTextarea(document.getElementById('group-input'));

  loadGroupThread(true);
  apiCall('getGroupInfo', { groupId }).then(res => {
    if (res.success) document.getElementById('group-thread-member-count').textContent = res.group.members.length + ' anggota';
  }).catch(() => {});
  apiCall('markGroupRead', { groupId, username: currentUser.username }).catch(() => {});

  if (groupThreadPollInterval) clearInterval(groupThreadPollInterval);
  groupThreadPollInterval = setInterval(() => { if (!document.hidden) window.__pnRun('group'); }, 2000);
}

async function loadGroupThread(scrollToBottom) {
  const loading = document.getElementById('group-messages-loading');
  loading.classList.remove('hidden');
  try {
    const res = await apiCall('getGroupMessages', { groupId: activeGroupId, username: currentUser.username, offset: 0, limit: CHAT_PAGE_SIZE });
    if (!res.success) {
      showToast(translateServerMsg(res.message) || 'Gagal memuat pesan grup', 'error');
    } else {
      groupMessages = (res.messages || []).map(m => Object.assign({ status: 'sent' }, m));
      groupHasMoreOlder = !!res.hasMore;
      renderGroupMessages();
      document.getElementById('btn-load-more-group').classList.toggle('hidden', !groupHasMoreOlder);
      if (scrollToBottom) scrollGroupToBottom();
    }
  } catch (e) {
    errToast('toast_msgs_fail', e);
  }
  loading.classList.add('hidden');
}

async function loadMoreGroupMessages() {
  const btn = document.getElementById('btn-load-more-group');
  btn.disabled = true;
  btn.innerHTML = '<span class="piner-loader pl-xs"></span> Memuat...';
  try {
    const res = await apiCall('getGroupMessages', { groupId: activeGroupId, username: currentUser.username, offset: groupMessages.length, limit: CHAT_PAGE_SIZE });
    const older = (res.messages || []).map(m => Object.assign({ status: 'sent' }, m));
    groupMessages = older.concat(groupMessages);
    groupHasMoreOlder = !!res.hasMore;
    const container = document.getElementById('group-scroll');
    const prevHeight = container.scrollHeight;
    renderGroupMessages();
    container.scrollTop = container.scrollHeight - prevHeight;
    btn.classList.toggle('hidden', !groupHasMoreOlder);
  } catch (e) {
    showToast(t('toast_msgs_more_fail'), 'error');
  }
  btn.disabled = false;
  btn.textContent = 'Muat pesan sebelumnya';
}

async function pollNewGroupMessages() {
  if (!activeGroupId) return;
  try {
    const res = await apiCall('getGroupMessages', { groupId: activeGroupId, username: currentUser.username, offset: 0, limit: CHAT_PAGE_SIZE });
    const latest = res.messages || [];
    const knownIds = new Set(groupMessages.map(m => m.id));
    const newOnes = latest.filter(m => !knownIds.has(m.id)).map(m => Object.assign({ status: 'sent' }, m));
    if (newOnes.length) {
      groupMessages = groupMessages.concat(newOnes);
      renderGroupMessages();
      chatMaybeAutoScroll('group', newOnes.filter(m => m.fromUsername !== currentUser.username).length, newOnes.some(m => m.fromUsername === currentUser.username));
      const incoming = newOnes.some(m => m.fromUsername !== currentUser.username);
      if (incoming) {
        playChatNotificationSound();
        apiCall('markGroupRead', { groupId: activeGroupId, username: currentUser.username }).catch(() => {});
        updateChatBadge();
      }
    }
  } catch (e) { /* polling diam-diam */ }
}

function scrollGroupToBottom() { scrollThreadToBottom('group'); }

function handleGroupInputKeydown(e) {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || (CHAT_ENTER_SENDS && !e.shiftKey && !CHAT_IS_TOUCH()))) {
    e.preventDefault();
    sendGroupChatMessage();
  }
}

// Isi bubble pesan grup: dipakai chatBubbleContent yang sama (media/text/dll),
// tapi ditambah label nama pengirim di atas bubble untuk pesan masuk, karena
// grup punya lebih dari satu lawan bicara.
function renderGroupMessages() {
  const container = document.getElementById('group-messages');
  attSetMessagesHtml(container, groupMessages.map(m => {
    const isMe = m.fromUsername === currentUser.username;
    const type = m.type || 'text';
    const mediaTypes = ['image', 'video', 'document', 'audio', 'voice', 'contact'];
    const bubbleClass = ((mediaTypes.includes(type) || isLocMsg(m)) ? ' media' : '') + (isStickerMsg(m) ? ' sticker' : '');
    return `<div class="chat-bubble-row ${isMe ? 'me' : 'them'}">
      <div class="chat-bubble-wrap">
        ${!isMe ? `<p class="text-[11px] font-bold mb-0.5 px-1" style="color:#0077CC;">${escHtml(m.fromName || m.fromUsername)}</p>` : ''}
        <div class="chat-bubble ${isMe ? 'me' : 'them'}${bubbleClass}">${chatBubbleContent(m)}</div>
        <div class="chat-bubble-time ${isMe ? 'me' : 'them'}">
          <span>${formatDateTime(m.createdAt)}</span>
          ${isMe ? chatStatusHtml(m) : ''}
        </div>
      </div>
    </div>`;
  }).join(''));
}

async function sendGroupChatMessage() {
  const input = document.getElementById('group-input');
  const content = input.value.trim();
  if (!content || !activeGroupId) return;
  if (content.length > 1000) { showToast(t('toast_max_1000'), 'error'); return; }

  input.value = '';
  autoGrowTextarea(input);
  const tempId = 'temp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  const tempMsg = {
    id: tempId,
    groupId: activeGroupId,
    fromUsername: currentUser.username,
    fromName: currentUser.name,
    content,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
  groupMessages.push(tempMsg);
  renderGroupMessages();
  scrollGroupToBottom();

  try {
    const res = await apiCall('sendGroupMessage', { groupId: activeGroupId, fromUsername: currentUser.username, content });
    if (res.success) {
      tempMsg.id = res.messageId;
      tempMsg.createdAt = res.createdAt;
      tempMsg.status = 'sent';
    } else {
      tempMsg.status = 'failed';
      showToast(translateServerMsg(res.message) || t('toast_send_fail'), 'error');
    }
  } catch (e) {
    tempMsg.status = 'failed';
    showToast(t('toast_send_fail'), 'error');
  }
  renderGroupMessages();
  input.focus();
}

// ---- Lampiran chat grup (sama seperti chat personal: upload ke Drive lewat uploadChatFile, lalu kirim pesannya) ----
function toggleGroupAttachMenu() {
  document.getElementById('group-attach-menu').classList.toggle('hidden');
}

function groupAttach(kind) {
  if (!activeGroupId) return;
  document.getElementById('group-attach-menu').classList.add('hidden');
  document.getElementById('group-file-' + kind).click();
}

async function handleGroupFileSelected(event, kind) {
  const file = event.target.files && event.target.files[0];
  event.target.value = '';
  if (!file || !activeGroupId) return;

  if (file.size > GROUP_MAX_FILE_BYTES) {
    showToast('Ukuran file maksimal 25MB', 'error');
    return;
  }

  await uploadThenSendGroupFile(file, kind, file.name || '');
}

function showGroupUploadProgress(label) {
  const wrap = document.getElementById('group-upload-progress-wrap');
  const bar = document.getElementById('group-upload-progress-bar');
  const pct = document.getElementById('group-upload-progress-percent');
  document.getElementById('group-upload-progress-label').textContent = label;
  bar.style.width = '10%';
  pct.textContent = '...';
  wrap.classList.remove('hidden');
}
function hideGroupUploadProgress() {
  document.getElementById('group-upload-progress-wrap').classList.add('hidden');
  document.getElementById('group-upload-progress-bar').style.width = '0%';
}

async function uploadThenSendGroupFile(file, type, displayName) {
  const tempId = 'temp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  const tempMsg = {
    id: tempId,
    groupId: activeGroupId,
    fromUsername: currentUser.username,
    fromName: currentUser.name,
    content: '',
    type,
    fileUrl: URL.createObjectURL(file),
    fileName: displayName || file.name || '',
    fileSize: file.size,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
  groupMessages.push(tempMsg);
  renderGroupMessages();
  scrollGroupToBottom();
  showGroupUploadProgress('Mengunggah ' + (displayName || file.name || 'file') + '...');

  try {
    const base64Data = await fileToBase64(file);
    const uploadRes = await apiPostJson('uploadChatFile', {
      username: currentUser.username,
      base64Data,
      fileName: displayName || file.name || ('file_' + Date.now()),
      mimeType: file.type || ''
    });

    if (!uploadRes.success) {
      tempMsg.status = 'failed';
      showToast(translateServerMsg(uploadRes.message) || 'Gagal mengunggah file', 'error');
      renderGroupMessages();
      hideGroupUploadProgress();
      return;
    }

    document.getElementById('group-upload-progress-bar').style.width = '90%';

    const sendRes = await apiCall('sendGroupMessage', {
      groupId: activeGroupId,
      fromUsername: currentUser.username,
      type,
      fileUrl: uploadRes.directUrl || uploadRes.viewUrl,
      fileName: uploadRes.fileName || '',
      mimeType: uploadRes.mimeType || '',
      fileSize: uploadRes.size || file.size
    });

    if (sendRes.success) {
      tempMsg.id = sendRes.messageId;
      tempMsg.createdAt = sendRes.createdAt;
      tempMsg.fileUrl = uploadRes.directUrl || uploadRes.viewUrl;
      tempMsg.status = 'sent';
    } else {
      tempMsg.status = 'failed';
      showToast(translateServerMsg(sendRes.message) || t('toast_send_fail'), 'error');
    }
  } catch (e) {
    tempMsg.status = 'failed';
    console.error('Upload grup gagal:', e);
    showToast('Gagal mengunggah file: ' + ((e && e.message) ? e.message : 'koneksi bermasalah'), 'error');
  }
  renderGroupMessages();
  hideGroupUploadProgress();
}

// ---- Buat Grup ----
function openNewGroupModal() {
  document.getElementById('new-group-name').value = '';
  document.getElementById('new-group-search').value = '';
  document.getElementById('new-group-results').innerHTML = '';
  newGroupSelectedMembers = [];
  renderNewGroupSelected();
  document.getElementById('new-group-modal').classList.remove('hidden');
}
function closeNewGroupModal() {
  document.getElementById('new-group-modal').classList.add('hidden');
}

function searchNewGroupUsers() {
  const query = document.getElementById('new-group-search').value.trim();
  clearTimeout(newGroupSearchTimeout);
  if (query.length < 3) { document.getElementById('new-group-results').innerHTML = ''; return; }
  newGroupSearchTimeout = setTimeout(async () => {
    const loading = document.getElementById('new-group-loading');
    const results = document.getElementById('new-group-results');
    loading.classList.remove('hidden');
    try {
      const res = await apiSearchUsers(query);
      const users = (res.users || []).filter(u => !newGroupSelectedMembers.some(s => s.username === u.username));
      results.innerHTML = users.map(u => `
        <div class="chat-list-item" style="cursor:pointer;" onclick="addGroupMemberToSelection('${escHtml(u.username).replace(/'/g,"\\'")}', '${escHtml(u.name).replace(/'/g,"\\'")}')">
          <img alt="" src="${resolveAvatarUrl({ name: u.name, avatarUrl: u.avatarUrl })}" class="avatar w-9 h-9 flex-shrink-0"/>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-sm truncate">${escHtml(u.name)}</p>
            <p class="text-xs text-on-surface-muted truncate">@${escHtml(u.username)}</p>
          </div>
          <span class="material-symbols-outlined" style="color:#0077CC;">add_circle</span>
        </div>`).join('');
    } catch (e) { showToast(t('toast_search_user_fail'), 'error'); }
    loading.classList.add('hidden');
  }, 300);
}

function addGroupMemberToSelection(username, name) {
  if (newGroupSelectedMembers.some(s => s.username === username)) return;
  newGroupSelectedMembers.push({ username, name });
  document.getElementById('new-group-search').value = '';
  document.getElementById('new-group-results').innerHTML = '';
  renderNewGroupSelected();
}

function removeGroupMemberFromSelection(username) {
  newGroupSelectedMembers = newGroupSelectedMembers.filter(s => s.username !== username);
  renderNewGroupSelected();
}

function renderNewGroupSelected() {
  const wrap = document.getElementById('new-group-selected-wrap');
  const box = document.getElementById('new-group-selected');
  wrap.classList.toggle('hidden', newGroupSelectedMembers.length === 0);
  box.innerHTML = newGroupSelectedMembers.map(s => `
    <span class="text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1" style="background:#EFF6FF;color:#0077CC;">
      ${escHtml(s.name)}
      <span class="material-symbols-outlined" style="font-size:14px;cursor:pointer;" onclick="removeGroupMemberFromSelection('${escHtml(s.username).replace(/'/g,"\\'")}')">close</span>
    </span>`).join('');
}

async function submitCreateGroup() {
  const name = document.getElementById('new-group-name').value.trim();
  if (!name) { showToast('Nama grup wajib diisi', 'error'); return; }
  if (newGroupSelectedMembers.length < 1) { showToast('Pilih minimal 1 anggota', 'error'); return; }

  const btn = document.getElementById('btn-create-group');
  btn.disabled = true;
  document.getElementById('new-group-submit-loading').classList.remove('hidden');
  try {
    const res = await apiCall('createGroup', {
      creatorUsername: currentUser.username,
      name,
      members: newGroupSelectedMembers.map(s => s.username).join(',')
    });
    if (res.success) {
      closeNewGroupModal();
      showToast('Grup dibuat', 'success');
      openGroupThread(res.group.id, res.group.name);
      loadChatList();
    } else {
      showToast(translateServerMsg(res.message) || 'Gagal membuat grup', 'error');
    }
  } catch (e) {
    showToast('Gagal membuat grup', 'error');
  }
  btn.disabled = false;
  document.getElementById('new-group-submit-loading').classList.add('hidden');
}

// ---- Anggota Grup ----
function openGroupMembersModal() {
  if (!activeGroupId) return;
  document.getElementById('group-members-title').textContent = activeGroupName || 'Anggota Grup';
  document.getElementById('group-add-member-search').value = '';
  document.getElementById('group-add-member-results').innerHTML = '';
  document.getElementById('group-members-modal').classList.remove('hidden');
  loadGroupMembers();
}
function closeGroupMembersModal() {
  document.getElementById('group-members-modal').classList.add('hidden');
}

async function loadGroupMembers() {
  const loading = document.getElementById('group-members-loading');
  const list = document.getElementById('group-members-list');
  loading.classList.remove('hidden');
  list.innerHTML = '';
  try {
    const res = await apiCall('getGroupInfo', { groupId: activeGroupId });
    if (res.success) {
      document.getElementById('group-thread-member-count').textContent = res.group.members.length + ' anggota';
      list.innerHTML = res.group.members.map(m => `
        <div class="chat-list-item">
          <img alt="" src="${resolveAvatarUrl({ name: m.name, avatarUrl: m.avatarUrl })}" class="avatar w-9 h-9 flex-shrink-0"/>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-sm truncate">${escHtml(m.name)}${m.username === currentUser.username ? ' (Kamu)' : ''}</p>
            <p class="text-xs text-on-surface-muted truncate">@${escHtml(m.username)}</p>
          </div>
        </div>`).join('');
    }
  } catch (e) { /* diamkan */ }
  loading.classList.add('hidden');
}

function searchGroupAddMember() {
  const query = document.getElementById('group-add-member-search').value.trim();
  clearTimeout(groupAddMemberSearchTimeout);
  const results = document.getElementById('group-add-member-results');
  if (query.length < 3) { results.innerHTML = ''; return; }
  groupAddMemberSearchTimeout = setTimeout(async () => {
    try {
      const res = await apiSearchUsers(query);
      results.innerHTML = (res.users || []).map(u => `
        <div class="chat-list-item" style="cursor:pointer;" onclick="addMemberToGroupNow('${escHtml(u.username).replace(/'/g,"\\'")}')">
          <img alt="" src="${resolveAvatarUrl({ name: u.name, avatarUrl: u.avatarUrl })}" class="avatar w-8 h-8 flex-shrink-0"/>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-xs truncate">${escHtml(u.name)}</p>
            <p class="text-[11px] text-on-surface-muted truncate">@${escHtml(u.username)}</p>
          </div>
          <span class="material-symbols-outlined" style="color:#0077CC;font-size:20px;">add_circle</span>
        </div>`).join('');
    } catch (e) { showToast(t('toast_search_user_fail'), 'error'); }
  }, 300);
}

async function addMemberToGroupNow(newMember) {
  try {
    const res = await apiCall('addGroupMember', { groupId: activeGroupId, username: currentUser.username, newMember });
    if (res.success) {
      showToast('Anggota ditambahkan', 'success');
      document.getElementById('group-add-member-search').value = '';
      document.getElementById('group-add-member-results').innerHTML = '';
      loadGroupMembers();
    } else {
      showToast(translateServerMsg(res.message) || 'Gagal menambah anggota', 'error');
    }
  } catch (e) {
    showToast('Gagal menambah anggota', 'error');
  }
}

async function confirmLeaveGroup() {
  if (!activeGroupId) return;
  if (!confirm('Yakin ingin keluar dari grup "' + activeGroupName + '"?')) return;
  try {
    const res = await apiCall('leaveGroup', { groupId: activeGroupId, username: currentUser.username });
    if (res.success) {
      showToast('Kamu keluar dari grup', 'success');
      closeGroupMembersModal();
      backToChatList();
    } else {
      showToast(translateServerMsg(res.message) || 'Gagal keluar grup', 'error');
    }
  } catch (e) {
    showToast('Gagal keluar grup', 'error');
  }
}

function handleChatInputKeydown(e) {
  // Enter = baris baru (seperti WhatsApp di HP). Ctrl/Cmd+Enter = kirim.
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || (CHAT_ENTER_SENDS && !e.shiftKey && !CHAT_IS_TOUCH()))) {
    e.preventDefault();
    sendChatMessage();
  }
}

async function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const content = input.value.trim();
  if (!content || !activeChatUsername) return;
  if (content.length > 1000) { showToast(t('toast_max_1000'), 'error'); return; }

  input.value = '';
  autoGrowTextarea(input); updateChatInputMode();
  const tempId = 'temp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  const tempMsg = {
    id: tempId,
    fromUsername: currentUser.username,
    toUsername: activeChatUsername,
    content,
    createdAt: new Date().toISOString(),
    read: false,
    status: 'pending'
  };
  chatMessages.push(tempMsg);
  renderChatMessages();
  scrollChatToBottom();

  try {
    const res = await apiCall('sendMessage', { fromUsername: currentUser.username, toUsername: activeChatUsername, content });
    if (res.success) {
      tempMsg.id = res.messageId;
      tempMsg.createdAt = res.createdAt;
      tempMsg.status = 'sent';
    } else {
      tempMsg.status = 'failed';
      showToast(translateServerMsg(res.message) || t('toast_send_fail'), 'error');
    }
  } catch (e) {
    tempMsg.status = 'failed';
    showToast(t('toast_send_fail'), 'error');
  }
  renderChatMessages();
  input.focus();
}

// Kirim ulang pesan yang gagal terkirim
function retryFailedMessage(tempId) {
  const idx = chatMessages.findIndex(m => m.id === tempId);
  if (idx === -1) return;
  const msg = chatMessages[idx];
  chatMessages.splice(idx, 1);
  if ((msg.type || 'text') === 'text') {
    document.getElementById('chat-input').value = msg.content;
    autoGrowTextarea(document.getElementById('chat-input')); updateChatInputMode();
    sendChatMessage();
  } else {
    showToast('Pesan gagal ini perlu dikirim ulang manual (pilih file lagi)', 'error');
    renderChatMessages();
  }
}

// ======= LAMPIRAN CHAT ONLINE (foto/video/dokumen/audio/voice note/kontak) =======
// Berbeda dari tab P2P (WiFi Direct, kirim langsung device-ke-device),
// lampiran di sini diupload ke folder Google Drive lewat Apps Script
// (action 'uploadChatFile'), lalu URL-nya disimpan sebagai pesan biasa
// lewat 'sendMessage' — supaya riwayat chat tetap tersinkron di server.
const CHAT_MAX_FILE_BYTES = 25 * 1024 * 1024; // samakan dengan batas di Code.gs

function toggleChatAttachMenu() {
  document.getElementById('chat-attach-menu').classList.toggle('hidden');
}

function chatAttach(kind) {
  if (!activeChatUsername) return;
  document.getElementById('chat-attach-menu').classList.add('hidden');
  document.getElementById('chat-file-' + kind).click();
}

async function handleChatFileSelected(event, kind) {
  const file = event.target.files && event.target.files[0];
  event.target.value = ''; // reset supaya bisa pilih file yang sama lagi nanti
  if (!file || !activeChatUsername) return;

  if (file.size > CHAT_MAX_FILE_BYTES) {
    showToast('Ukuran file maksimal 25MB', 'error');
    return;
  }

  if (kind === 'image') {
    const opt = await pickImageSendOptions(file);
    if (!opt) return;
    const ext = /png/i.test(file.type) ? '.png' : (/webp/i.test(file.type) ? '.webp' : '.jpg');
    await uploadThenSendChatFile(file, kind, opt.viewOnce ? ('viewonce_' + Date.now() + ext) : (file.name || ''), '');
    return;
  }
  await uploadThenSendChatFile(file, kind, kind === 'document' ? file.name : (file.name || ''), '');
}

function showChatUploadProgress(label) {
  const wrap = document.getElementById('chat-upload-progress-wrap');
  const bar = document.getElementById('chat-upload-progress-bar');
  const pct = document.getElementById('chat-upload-progress-percent');
  document.getElementById('chat-upload-progress-label').textContent = label;
  bar.style.width = '10%';
  pct.textContent = '...';
  wrap.classList.remove('hidden');
}
function hideChatUploadProgress() {
  document.getElementById('chat-upload-progress-wrap').classList.add('hidden');
  document.getElementById('chat-upload-progress-bar').style.width = '0%';
}

// duration (opsional, dipakai untuk voice note, dalam detik)
async function uploadThenSendChatFile(file, type, displayName, duration) {
  const tempId = 'temp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  const tempMsg = {
    id: tempId,
    fromUsername: currentUser.username,
    toUsername: activeChatUsername,
    content: '',
    type,
    fileUrl: URL.createObjectURL(file), // preview lokal sementara sebelum upload selesai
    fileName: displayName || file.name || '',
    fileSize: file.size,
    duration: duration || '',
    createdAt: new Date().toISOString(),
    read: false,
    status: 'pending'
  };
  chatMessages.push(tempMsg);
  renderChatMessages();
  scrollChatToBottom();
  showChatUploadProgress('Mengunggah ' + (displayName || file.name || 'file') + '...');

  try {
    const base64Data = await fileToBase64(file);
    const uploadRes = await apiPostJson('uploadChatFile', {
      username: currentUser.username,
      base64Data,
      fileName: displayName || file.name || ('file_' + Date.now()),
      mimeType: file.type || ''
    });

    if (!uploadRes.success) {
      tempMsg.status = 'failed';
      showToast(translateServerMsg(uploadRes.message) || 'Gagal mengunggah file', 'error');
      renderChatMessages();
      hideChatUploadProgress();
      return;
    }

    document.getElementById('chat-upload-progress-bar').style.width = '90%';

    const sendRes = await apiCall('sendMessage', {
      fromUsername: currentUser.username,
      toUsername: activeChatUsername,
      type,
      fileUrl: uploadRes.directUrl || uploadRes.viewUrl,
      fileName: uploadRes.fileName || '',
      mimeType: uploadRes.mimeType || '',
      duration: duration || ''
    });

    if (sendRes.success) {
      tempMsg.id = sendRes.messageId;
      tempMsg.createdAt = sendRes.createdAt;
      tempMsg.fileUrl = uploadRes.directUrl || uploadRes.viewUrl;
      tempMsg.status = 'sent';
    } else {
      tempMsg.status = 'failed';
      showToast(translateServerMsg(sendRes.message) || t('toast_send_fail'), 'error');
    }
  } catch (e) {
    tempMsg.status = 'failed';
    console.error('Upload chat gagal:', e);
    showToast('Gagal mengirim file: ' + ((e && e.message) ? e.message : 'koneksi bermasalah'), 'error');
  }

  renderChatMessages();
  scrollChatToBottom();
  hideChatUploadProgress();
}

// ---- Voice note (tekan & tahan tombol mic), pakai MediaRecorder browser ----
let chatMediaRecorder = null;
let chatRecordedChunks = [];
let chatRecordStartTime = 0;
let chatIsRecording = false;

// ======= STIKER =======

// Stiker = pesan bertipe 'image' dengan nama file berawalan "sticker_" (sama seperti pola "videonote_"),

// jadi tidak perlu mengubah server. Koleksi stiker disimpan di perangkat (IndexedDB).

function isStickerMsg(m) { return (m.type || 'text') === 'image' && /^sticker_/i.test(m.fileName || ''); }



let stickerTarget = 'chat';

let stickerManage = false;

let stickerPending = null; // File dari paste, menunggu konfirmasi

const stickerUrlCache = {};



function stickerDb() {

  return new Promise((resolve, reject) => {

    if (!window.indexedDB) return reject(new Error('IndexedDB tidak tersedia'));

    const rq = indexedDB.open('pesaner-stickers', 1);

    rq.onupgradeneeded = () => rq.result.createObjectStore('stickers', { keyPath: 'id' });

    rq.onsuccess = () => resolve(rq.result);

    rq.onerror = () => reject(rq.error);

  });

}

async function stickerAll() {

  const db = await stickerDb();

  return new Promise((resolve, reject) => {

    const rq = db.transaction('stickers').objectStore('stickers').getAll();

    rq.onsuccess = () => resolve((rq.result || []).sort((a, b) => b.added - a.added));

    rq.onerror = () => reject(rq.error);

  });

}

async function stickerPut(rec) {

  const db = await stickerDb();

  return new Promise((resolve, reject) => {

    const tx = db.transaction('stickers', 'readwrite');

    tx.objectStore('stickers').put(rec);

    tx.oncomplete = resolve; tx.onerror = () => reject(tx.error);

  });

}

async function stickerDel(id) {

  const db = await stickerDb();

  return new Promise((resolve, reject) => {

    const tx = db.transaction('stickers', 'readwrite');

    tx.objectStore('stickers').delete(id);

    tx.oncomplete = resolve; tx.onerror = () => reject(tx.error);

  });

}



// Perkecil gambar statis yang terlalu besar (maks 512px, PNG transparan). GIF/WebP dibiarkan agar animasinya tetap.

async function stickerNormalize(file) {

  if (/gif|webp/i.test(file.type) || file.size < 150 * 1024) return file;

  try {

    const bmp = await createImageBitmap(file);

    const max = 512, sc = Math.min(1, max / Math.max(bmp.width, bmp.height));

    if (sc >= 1) return file;

    const c = document.createElement('canvas');

    c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc);

    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);

    const blob = await new Promise(r => c.toBlob(r, 'image/png'));

    return blob ? new File([blob], file.name.replace(/\.\w+$/, '') + '.png', { type: 'image/png' }) : file;

  } catch (e) { return file; }

}



async function stickerSave(file) {

  const f = await stickerNormalize(file);

  await stickerPut({ id: 'st_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7), blob: f, type: f.type || 'image/png', added: Date.now() });

}



function openStickerSheet(target) {

  stickerTarget = target || 'chat';

  const menu = document.getElementById(stickerTarget + '-attach-menu');

  if (menu) menu.classList.add('hidden');

  stickerManage = false;

  document.getElementById('sticker-sheet').classList.add('open');

  renderStickerGrid();

}

function closeStickerSheet() { document.getElementById('sticker-sheet').classList.remove('open'); }

function toggleStickerManage() {

  stickerManage = !stickerManage;

  document.getElementById('sticker-manage-btn').textContent = stickerManage ? 'Selesai' : 'Kelola';

  document.getElementById('sticker-grid').classList.toggle('manage', stickerManage);

}



async function renderStickerGrid() {

  const grid = document.getElementById('sticker-grid');

  grid.classList.toggle('manage', stickerManage);

  let list = [];

  try { list = await stickerAll(); } catch (e) {

    grid.innerHTML = '<div class="sticker-empty">Penyimpanan stiker tidak tersedia di browser ini.</div>'; return;

  }

  Object.values(stickerUrlCache).forEach(u => URL.revokeObjectURL(u));

  for (const k in stickerUrlCache) delete stickerUrlCache[k];

  if (!list.length) {

    grid.innerHTML = '<div class="sticker-empty">Belum ada stiker.<br>Ketuk <b>+ Tambah</b> lalu pilih gambar stiker dari galeri/penyimpanan HP (PNG, WebP, atau GIF).<br><br>Stiker Bitmoji/WhatsApp: simpan dulu ke galeri (Bagikan → Simpan gambar), lalu tambahkan di sini.</div>';

    return;

  }

  grid.innerHTML = list.map(r => {

    const u = URL.createObjectURL(r.blob); stickerUrlCache[r.id] = u;

    return `<div class="sticker-item" onclick="stickerSendSaved('${r.id}')"><img src="${u}" alt="Stiker"/><button class="sdel" onclick="event.stopPropagation();stickerDelete('${r.id}')" aria-label="Hapus">×</button></div>`;

  }).join('');

}



async function stickerFilesPicked(ev) {

  const files = Array.from(ev.target.files || []).filter(f => /^image\//.test(f.type));

  ev.target.value = '';

  if (!files.length) return;

  let ok = 0;

  for (const f of files) { try { await stickerSave(f); ok++; } catch (e) { console.error(e); } }

  showToast(ok ? ok + ' stiker ditambahkan' : 'Gagal menyimpan stiker', ok ? 'success' : 'error');

  renderStickerGrid();

}



async function stickerDelete(id) {

  try { await stickerDel(id); } catch (e) {}

  renderStickerGrid();

}



function stickerActiveKind() {

  const g = document.getElementById('group-thread-view');

  return (g && !g.classList.contains('hidden') && typeof activeGroupId !== 'undefined' && activeGroupId) ? 'group' : 'chat';

}



async function stickerSendFile(file, kind) {

  const ext = ((file.type || '').split('/')[1] || 'png').replace('jpeg', 'jpg').replace(/[^a-z0-9]/gi, '');

  const name = 'sticker_' + Date.now() + '.' + ext;

  const f = new File([file], name, { type: file.type || 'image/png' });

  if (f.size > 8 * 1024 * 1024) { showToast('Stiker terlalu besar (maks 8MB)', 'error'); return; }

  if (kind === 'group') { if (!activeGroupId) return; await uploadThenSendGroupFile(f, 'image', name); }

  else { if (!activeChatUsername) return; await uploadThenSendChatFile(f, 'image', name, ''); }

}



async function stickerSendSaved(id) {

  try {

    const rec = (await stickerAll()).find(r => r.id === id);

    if (!rec) return;

    const kind = stickerTarget || stickerActiveKind();

    closeStickerSheet();

    await stickerSendFile(rec.blob, kind);

  } catch (e) { showToast('Gagal mengirim stiker', 'error'); }

}



// Tempel gambar (mis. dari keyboard/clipboard) ke kolom teks -> tawarkan kirim sebagai stiker

function onStickerPaste(e, kind) {

  const cd = e.clipboardData;

  if (!cd || !cd.files || !cd.files.length) return;

  const img = Array.from(cd.files).find(f => /^image\//.test(f.type));

  if (!img) return;

  e.preventDefault();

  stickerTarget = kind;

  stickerPending = img;

  document.getElementById('sticker-confirm-img').src = URL.createObjectURL(img);

  document.getElementById('sticker-confirm').classList.add('open');

}

function closeStickerConfirm() {

  document.getElementById('sticker-confirm').classList.remove('open');

  stickerPending = null;

}

async function stickerConfirmSend() {

  const f = stickerPending, kind = stickerTarget;

  closeStickerConfirm();

  if (f) await stickerSendFile(f, kind);

}

async function stickerConfirmSave() {

  const f = stickerPending;

  closeStickerConfirm();

  if (!f) return;

  try { await stickerSave(f); showToast('Disimpan ke koleksi stiker', 'success'); } catch (e) { showToast('Gagal menyimpan stiker', 'error'); }

}



// ======= Chat UX: auto-grow textarea, keyboard-aware layout, tombol scroll-bawah =======
const CHAT_ENTER_SENDS = false; // true = di desktop Enter mengirim (Shift+Enter baris baru); di HP Enter selalu baris baru
function CHAT_IS_TOUCH() { return window.matchMedia && window.matchMedia('(pointer: coarse)').matches; }

function autoGrowTextarea(el) {
  if (!el) return;
  if (el._agRaf) return;   // gabungkan beberapa ketikan dalam satu frame
  el._agRaf = requestAnimationFrame(function () { el._agRaf = 0; agApply(el); });
}
// Hanya menyentuh layout bila perlu: teks masih muat -> tidak ada tulis/ukur ulang (inilah penyebab lag saat mengetik)
function agApply(el) {
  const max = el._agMax || (el._agMax = parseInt(getComputedStyle(el).maxHeight, 10) || 168);
  const len = el.value.length, shrink = len === 0 || len < (el._agLen || 0);
  el._agLen = len;
  if (!shrink && el._agH && el.scrollHeight <= el.clientHeight) return;
  if (shrink || !el._agH) el.style.height = 'auto';
  const need = el.scrollHeight + 2, h = Math.min(need, max);
  el.style.height = h + 'px';
  el.style.overflowY = need > max ? 'auto' : 'hidden';
  if (h === el._agH) return;
  el._agH = h;
  // tinggi area input berubah -> jaga posisi bawah chat
  const kind = el.id === 'group-input' ? 'group' : 'chat';
  const sc = document.getElementById(kind + '-scroll');
  if (sc && threadNearBottom(sc, 120)) scrollThreadToBottom(kind);
}

function threadNearBottom(sc, px) {
  return sc.scrollHeight - sc.scrollTop - sc.clientHeight <= (px || 80);
}

function scrollThreadToBottom(kind, smooth) {
  const sc = document.getElementById(kind + '-scroll');
  if (!sc) return;
  const go = () => {
    if (smooth) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
    else sc.scrollTop = sc.scrollHeight;
  };
  go();
  // gambar/video dimuat belakangan -> ulangi sebentar agar benar-benar di dasar
  if (!smooth) { requestAnimationFrame(go); setTimeout(go, 250); }
  const btn = document.getElementById(kind + '-scroll-down');
  if (btn) { btn.classList.add('hidden'); const b = btn.querySelector('.sd-badge'); if (b) b.textContent = ''; }
}

function onThreadScroll(kind) {
  const sc = document.getElementById(kind + '-scroll');
  const btn = document.getElementById(kind + '-scroll-down');
  if (!sc || !btn) return;
  const far = sc.scrollHeight - sc.scrollTop - sc.clientHeight > 160;
  btn.classList.toggle('hidden', !far);
  if (!far) { const b = btn.querySelector('.sd-badge'); if (b) b.textContent = ''; }
}

function onChatInputFocus(kind) {
  // keyboard muncul -> setelah viewport menyesuaikan, tampilkan lagi pesan terakhir & kolom teks
  setTimeout(() => { syncChatViewport(); const sc = document.getElementById(kind + '-scroll'); if (sc && threadNearBottom(sc, 400)) scrollThreadToBottom(kind); }, 300);
}

// Tinggi/posisi area chat mengikuti visual viewport (keyboard HP)
function syncChatViewport() {
  const vv = window.visualViewport;
  const root = document.documentElement;
  root.style.setProperty('--vvh', (vv ? vv.height : window.innerHeight) + 'px');
  root.style.setProperty('--vvt', (vv ? vv.offsetTop : 0) + 'px');
  const open = document.body.classList.contains('chat-open');
  const mobile = window.matchMedia('(max-width: 767px)').matches;
  ['chat-thread-view', 'group-thread-view'].forEach(id => {
    const el = document.getElementById(id);
    if (!el || el.classList.contains('hidden')) return;
    if (mobile) { el.style.height = ''; }
    else {
      const top = el.getBoundingClientRect().top + window.scrollY;
      el.style.height = Math.max(360, window.innerHeight - top - 14) + 'px';
    }
    const kind = id === 'group-thread-view' ? 'group' : 'chat';
    const sc = document.getElementById(kind + '-scroll');
    if (sc && open && sc._wasNearBottom) scrollThreadToBottom(kind);
  });
}

(function initChatUx() {
  function track() {
    ['chat', 'group'].forEach(k => {
      const sc = document.getElementById(k + '-scroll');
      if (sc) sc._wasNearBottom = threadNearBottom(sc, 120);
    });
  }
  function refreshOpenState() {
    const tab = document.getElementById('tab-chat');
    const ct = document.getElementById('chat-thread-view');
    const gt = document.getElementById('group-thread-view');
    if (!tab || !ct || !gt) return;
    const open = !tab.classList.contains('hidden') && (!ct.classList.contains('hidden') || !gt.classList.contains('hidden'));
    const was = document.body.classList.contains('chat-open');
    document.body.classList.toggle('chat-open', open);
    if (open && !was) {
      window.scrollTo(0, 0);
      ['chat', 'group'].forEach(k => { const sc = document.getElementById(k + '-scroll'); if (sc) sc._wasNearBottom = true; });
    }
    if (open) syncChatViewport();
  }
  function start() {
    const vv = window.visualViewport;
    if (vv) { vv.addEventListener('resize', () => { track(); syncChatViewport(); }); vv.addEventListener('scroll', syncChatViewport); }
    window.addEventListener('resize', () => { track(); syncChatViewport(); });
    window.addEventListener('orientationchange', () => setTimeout(syncChatViewport, 250));
    ['chat-scroll', 'group-scroll'].forEach(id => { const sc = document.getElementById(id); if (sc) sc.addEventListener('scroll', track, { passive: true }); });
    const mo = new MutationObserver(refreshOpenState);
    ['tab-chat', 'chat-thread-view', 'group-thread-view'].forEach(id => { const el = document.getElementById(id); if (el) mo.observe(el, { attributes: true, attributeFilter: ['class'] }); });
    syncChatViewport(); refreshOpenState();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

// Pesan masuk saat user sedang membaca riwayat -> tombol scroll-bawah memberi badge, tanpa memaksa loncat
function chatMaybeAutoScroll(kind, newCount, force) {
  const sc = document.getElementById(kind + '-scroll');
  if (!sc) return;
  if (force || threadNearBottom(sc, 200)) { scrollThreadToBottom(kind); return; }
  const btn = document.getElementById(kind + '-scroll-down');
  if (btn && newCount) {
    btn.classList.remove('hidden');
    const b = btn.querySelector('.sd-badge');
    if (b) b.textContent = String((parseInt(b.textContent, 10) || 0) + newCount);
  }
}

function updateChatInputMode() {
  const hasText = document.getElementById('chat-input').value.trim().length > 0;
  const send = document.getElementById('btn-send-chat'), mic = document.getElementById('chat-mic-btn');
  if (send.classList.contains('hidden') === !hasText) return;   // tampilan sudah sesuai -> tidak ada kerja DOM
  send.classList.toggle('hidden', !hasText);
  mic.classList.toggle('hidden', hasText);
  mic.classList.toggle('flex', !hasText);
}

async function chatStartVoiceNote() {
  if (chatIsRecording || !activeChatUsername) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('Perekaman suara tidak didukung di perangkat ini', 'error');
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chatRecordedChunks = [];
    chatMediaRecorder = new MediaRecorder(stream);
    chatMediaRecorder.ondataavailable = e => { if (e.data.size > 0) chatRecordedChunks.push(e.data); };
    chatMediaRecorder.onstop = () => {
      stream.getTracks().forEach(tr => tr.stop());
    };
    chatMediaRecorder.start();
    chatIsRecording = true;
    chatRecordStartTime = Date.now();
    document.getElementById('chat-mic-btn').style.background = '#EF4444';
    showToast('Merekam... lepas untuk mengirim', 'success');
  } catch (e) {
    showToast('Tidak bisa mengakses mikrofon', 'error');
  }
}

function chatCancelVoiceNoteIfRecording() {
  // Kalau jari/kursor keluar dari tombol saat masih menekan, tetap kirim
  // (sama seperti perilaku tekan-tahan pada umumnya) — cukup panggil stop biasa.
  if (chatIsRecording) chatStopVoiceNote();
}

function chatStopVoiceNote() {
  if (!chatIsRecording || !chatMediaRecorder) return;
  chatIsRecording = false;
  document.getElementById('chat-mic-btn').style.background = '#F3F4F6';
  const durationSec = Math.max(1, Math.round((Date.now() - chatRecordStartTime) / 1000));

  chatMediaRecorder.onstop = async (ev) => {
    if (chatMediaRecorder.stream) chatMediaRecorder.stream.getTracks().forEach(tr => tr.stop());
    if (!chatRecordedChunks.length) return;
    const blob = new Blob(chatRecordedChunks, { type: chatMediaRecorder.mimeType || 'audio/webm' });
    if (blob.size < 500) { showToast('Rekaman terlalu pendek', 'error'); return; }
    const ext = (chatMediaRecorder.mimeType || 'audio/webm').includes('mp4') ? 'm4a' : 'webm';
    const file = new File([blob], 'voice_' + Date.now() + '.' + ext, { type: blob.type });
    await uploadThenSendChatFile(file, 'voice', file.name, durationSec);
  };
  chatMediaRecorder.stop();
}

// ---- Bagikan kontak (tanpa file, langsung JSON di kolom content) ----
// Di dalam app native, tombol "Kontak" langsung membuka picker kontak asli
// Android (lewat AndroidBridge.pickChatContact()) supaya user tinggal pilih
// dari daftar kontak di HP, bukan mengetik manual. Hasilnya mengisi otomatis
// form di bawah lewat window.onNativeContactPicked(). Di browser biasa (di
// luar app, tanpa AndroidBridge) form tetap diisi manual seperti sebelumnya.
function openChatContactShareModal() {
  if (!activeChatUsername) return;
  document.getElementById('chat-attach-menu').classList.add('hidden');

  if (window.AndroidBridge && typeof window.AndroidBridge.pickChatContact === 'function') {
    window.AndroidBridge.pickChatContact();
    return;
  }

  document.getElementById('chat-contact-name').value = '';
  document.getElementById('chat-contact-phone').value = '';
  document.getElementById('chat-contact-share-modal').classList.remove('hidden');
}
function closeChatContactShareModal() {
  document.getElementById('chat-contact-share-modal').classList.add('hidden');
}

// Dipanggil dari Kotlin (MainActivity.handlePickedContact) setelah user
// memilih kontak lewat picker asli Android — mengisi otomatis lalu
// membuka modal supaya user bisa cek/edit sebelum menekan "Kirim Kontak".
window.onNativeContactPicked = function(name, phone) {
  document.getElementById('chat-contact-name').value = name || '';
  document.getElementById('chat-contact-phone').value = phone || '';
  document.getElementById('chat-contact-share-modal').classList.remove('hidden');
};

async function sendChatContactShare() {
  const name = document.getElementById('chat-contact-name').value.trim();
  const phone = document.getElementById('chat-contact-phone').value.trim();
  if (!name) { showToast('Nama kontak wajib diisi', 'error'); return; }
  closeChatContactShareModal();

  const tempId = 'temp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  const content = JSON.stringify({ name, phone });
  const tempMsg = {
    id: tempId,
    fromUsername: currentUser.username,
    toUsername: activeChatUsername,
    content,
    type: 'contact',
    createdAt: new Date().toISOString(),
    read: false,
    status: 'pending'
  };
  chatMessages.push(tempMsg);
  renderChatMessages();
  scrollChatToBottom();

  try {
    const res = await apiCall('sendMessage', {
      fromUsername: currentUser.username,
      toUsername: activeChatUsername,
      type: 'contact',
      content
    });
    if (res.success) {
      tempMsg.id = res.messageId;
      tempMsg.createdAt = res.createdAt;
      tempMsg.status = 'sent';
    } else {
      tempMsg.status = 'failed';
      showToast(translateServerMsg(res.message) || t('toast_send_fail'), 'error');
    }
  } catch (e) {
    tempMsg.status = 'failed';
    showToast('Gagal mengirim kontak: koneksi bermasalah', 'error');
  }
  renderChatMessages();
  scrollChatToBottom();
}

// ======= PEMUTAR MEDIA LANGSUNG DI CHAT =======
// Ambil ID file Drive dari URL viewer (…/file/d/ID/view) atau (…?id=ID).
function attDriveId(url) {
  const u = String(url || '');
  const m = u.match(/\/d\/([\w-]+)/) || u.match(/[?&]id=([\w-]+)/);
  return m ? m[1] : '';
}
const ATT_BLOB_CACHE = {};
function attDirectUrl(fid) {
  return 'https://drive.usercontent.google.com/download?id=' + fid + '&export=download&confirm=t';
}
// Tingkat 1: URL unduh langsung Drive. Tingkat 2 (bila gagal): ambil isi file lewat
// Apps Script (action getChatFileData) lalu putar dari Blob. Tingkat 3: kartu tautan.
async function attMediaFailed(el) {
  const w = el.closest('.att-media');
  if (!w) return;
  const fid = el.dataset.fid;
  if (fid && el.dataset.stage !== 'blob') {
    el.dataset.stage = 'blob';
    try {
      let u = ATT_BLOB_CACHE[fid];
      if (!u) {
        const res = await apiPostJson('getChatFileData', { username: currentUser.username, fileId: fid });
        if (!res || !res.success || !res.base64Data) throw new Error('tidak ada data');
        const bin = atob(res.base64Data);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        u = URL.createObjectURL(new Blob([arr], { type: res.mimeType || '' }));
        ATT_BLOB_CACHE[fid] = u;
      }
      el.src = u;
      el.load();
      return;
    } catch (e) { /* lanjut ke kartu tautan */ }
  }
  w.classList.add('failed');
}
function attToggleNote(box) {
  const v = box.querySelector('video');
  if (!v) return;
  if (v.paused) { v.play().catch(() => attMediaFailed(v)); } else { v.pause(); }
}
// Hanya satu media yang diputar pada satu waktu.
document.addEventListener('play', function (e) {
  document.querySelectorAll('video, audio').forEach(el => { if (el !== e.target && !el.paused) el.pause(); });
}, true);
// Render ulang daftar pesan tanpa memutus media yang sedang diputar.
function attSetMessagesHtml(container, html) {
  if (container._attHtml === html) return;
  let playing = null;
  const el = container.querySelector('video:not([paused]), audio:not([paused])');
  container.querySelectorAll('video, audio').forEach(x => {
    if (!x.paused) playing = { src: x.getAttribute('src'), t: x.currentTime };
  });
  container._attHtml = html;
  container.innerHTML = html;
  if (playing) {
    const again = Array.from(container.querySelectorAll('video, audio')).find(x => x.getAttribute('src') === playing.src);
    if (again) { try { again.currentTime = playing.t; } catch (e) {} again.play().catch(() => {}); }
  }
}

// ======= KAMERA & REKAMAN LANGSUNG (dipakai chat online & grup) =======
// Ambil Foto / Rekam Video / Video Note (bulat) / Voice Note langsung dari
// kamera & mikrofon perangkat lewat getUserMedia + MediaRecorder. Hasilnya
// masuk ke alur bawaan yang sama dengan lampiran biasa: uploadThenSendChatFile()
// (chat online) atau uploadThenSendGroupFile() (grup) -> upload ke Drive ->
// kirim pesan. Foto/video punya cadangan <input capture> bila getUserMedia
// tidak tersedia (mis. WebView tanpa izin kamera).
const ATT = { ctx: null, mode: null, stream: null, recorder: null, chunks: [], startTs: 0,
              timer: null, facing: 'environment', audioCtx: null, raf: null,
              recording: false, canceled: false, photoBlob: null, mime: '' };
const ATT_LIMITS = { video: 120, videonote: 60, voice: 600 }; // detik, batas rekam otomatis

function attReady(ctx) { return ctx === 'group' ? !!activeGroupId : !!activeChatUsername; }

function attEnsureOverlay() {
  if (document.getElementById('att-overlay')) return;
  const el = document.createElement('div');
  el.id = 'att-overlay';
  el.innerHTML = `
    <div class="att-head"><span id="att-title"></span>
      <button type="button" class="att-x" onclick="attClose()"><span class="material-symbols-outlined">close</span></button></div>
    <div id="att-stage"></div>
    <div id="att-timer"></div>
    <div class="att-controls" id="att-controls"></div>`;
  document.body.appendChild(el);
}

function attPickMime(list) {
  if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
  return list.find(x => MediaRecorder.isTypeSupported(x)) || '';
}

async function attCapture(ctx, mode) {
  if (!attReady(ctx)) return;
  document.getElementById(ctx + '-attach-menu').classList.add('hidden');
  const canMedia = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const canRec = !!window.MediaRecorder;
  const nativeInput = mode === 'photo' ? ctx + '-cam-photo' : (mode === 'video' ? ctx + '-cam-video' : null);

  if (!canMedia || (mode !== 'photo' && !canRec)) {
    if (nativeInput) { document.getElementById(nativeInput).click(); return; }
    showToast('Perekaman tidak didukung di perangkat ini', 'error');
    return;
  }
  ATT.ctx = ctx; ATT.mode = mode; ATT.canceled = false; ATT.photoBlob = null;
  ATT.facing = mode === 'videonote' ? 'user' : 'environment';
  try {
    await attStartStream();
  } catch (e) {
    attStopStream();
    if (nativeInput) { document.getElementById(nativeInput).click(); return; }
    showToast(mode === 'voice' ? 'Tidak bisa mengakses mikrofon' : 'Tidak bisa mengakses kamera/mikrofon', 'error');
    return;
  }
  attRenderUi();
}

async function attStartStream() {
  attStopStream();
  const m = ATT.mode;
  let constraints;
  if (m === 'voice') constraints = { audio: true };
  else if (m === 'photo') constraints = { video: { facingMode: ATT.facing } };
  else if (m === 'videonote') constraints = { video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 480 } }, audio: true };
  else constraints = { video: { facingMode: ATT.facing }, audio: true };
  ATT.stream = await navigator.mediaDevices.getUserMedia(constraints);
}

function attStopStream() {
  if (ATT.raf) { cancelAnimationFrame(ATT.raf); ATT.raf = null; }
  if (ATT.audioCtx) { try { ATT.audioCtx.close(); } catch (e) {} ATT.audioCtx = null; }
  if (ATT.stream) { ATT.stream.getTracks().forEach(tr => tr.stop()); ATT.stream = null; }
}

function attRenderUi() {
  attEnsureOverlay();
  const m = ATT.mode;
  const titles = { photo: '📸 Ambil Foto', video: '📹 Rekam Video', videonote: '⭕ Video Note', voice: '🎤 Voice Note' };
  document.getElementById('att-title').textContent = titles[m];
  const stage = document.getElementById('att-stage');
  stage.className = m === 'videonote' ? 'round' : (m === 'voice' ? 'voice' : '');
  const timer = document.getElementById('att-timer');
  timer.className = ''; timer.textContent = '';

  if (m === 'voice') {
    stage.innerHTML = '<canvas id="att-wave" width="400" height="140"></canvas>';
    attStartWave();
  } else {
    stage.innerHTML = '<video id="att-video" autoplay muted playsinline></video>';
    const v = document.getElementById('att-video');
    v.srcObject = ATT.stream;
    v.style.transform = ATT.facing === 'user' ? 'scaleX(-1)' : 'none';
  }

  const ctrl = document.getElementById('att-controls');
  const switchBtn = (m === 'voice') ? '<span style="width:48px"></span>' :
    '<button type="button" class="att-btn" id="att-switch" onclick="attSwitchCamera()"><span class="material-symbols-outlined">cameraswitch</span></button>';
  ctrl.innerHTML = switchBtn +
    '<button type="button" class="att-main ' + (m === 'photo' ? 'photo' : '') + '" id="att-main" onclick="attMainAction()"><span class="dot"></span></button>' +
    '<span style="width:48px"></span>';
  document.getElementById('att-overlay').classList.add('show');
}

async function attSwitchCamera() {
  if (ATT.recording || ATT.mode === 'voice' || ATT.mode === 'videonote') {
    if (ATT.recording) return;
  }
  ATT.facing = ATT.facing === 'user' ? 'environment' : 'user';
  try { await attStartStream(); } catch (e) { ATT.facing = ATT.facing === 'user' ? 'environment' : 'user'; try { await attStartStream(); } catch (e2) {} }
  const v = document.getElementById('att-video');
  if (v) { v.srcObject = ATT.stream; v.style.transform = ATT.facing === 'user' ? 'scaleX(-1)' : 'none'; }
}

function attMainAction() {
  if (ATT.mode === 'photo') return attTakePhoto();
  if (ATT.recording) return attStopRecording();
  attStartRecording();
}

function attTakePhoto() {
  const v = document.getElementById('att-video');
  if (!v || !v.videoWidth) { showToast('Kamera belum siap', 'error'); return; }
  const c = document.createElement('canvas');
  c.width = v.videoWidth; c.height = v.videoHeight;
  c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
  c.toBlob(blob => {
    if (!blob) { showToast('Gagal mengambil foto', 'error'); return; }
    ATT.photoBlob = blob;
    const url = URL.createObjectURL(blob);
    document.getElementById('att-stage').innerHTML = '<img src="' + url + '" alt=""/>';
    document.getElementById('att-controls').innerHTML =
      '<button type="button" class="att-pill ghost" onclick="attRetakePhoto()">Ulangi</button>' +
      '<button type="button" class="att-pill" onclick="attSendPhoto()">Kirim</button>';
  }, 'image/jpeg', 0.9);
}

function attRetakePhoto() { ATT.photoBlob = null; attRenderUi(); }

async function attSendPhoto() {
  const blob = ATT.photoBlob;
  const ctx = ATT.ctx;
  attClose();
  if (!blob || !attReady(ctx)) return;
  const file = new File([blob], 'foto_' + Date.now() + '.jpg', { type: 'image/jpeg' });
  await attDeliver(ctx, file, 'image', file.name, '');
}

function attStartRecording() {
  if (!ATT.stream) return;
  const isAudio = ATT.mode === 'voice';
  ATT.mime = isAudio
    ? attPickMime(['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'])
    : attPickMime(['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']);
  const opts = {};
  if (ATT.mime) opts.mimeType = ATT.mime;
  if (!isAudio) opts.videoBitsPerSecond = 1000000; // jaga ukuran file di bawah batas 25MB
  try { ATT.recorder = new MediaRecorder(ATT.stream, opts); }
  catch (e) { try { ATT.recorder = new MediaRecorder(ATT.stream); } catch (e2) { showToast('Perekaman tidak didukung di perangkat ini', 'error'); return; } }
  ATT.chunks = [];
  ATT.recorder.ondataavailable = e => { if (e.data && e.data.size > 0) ATT.chunks.push(e.data); };
  ATT.recorder.onstop = attOnRecorderStop;
  ATT.recorder.start(250);
  ATT.recording = true; ATT.startTs = Date.now();
  document.getElementById('att-main').classList.add('rec');
  const sw = document.getElementById('att-switch'); if (sw) sw.style.visibility = 'hidden';
  const timer = document.getElementById('att-timer');
  timer.className = 'rec'; timer.textContent = '00:00';
  const limit = ATT_LIMITS[ATT.mode];
  ATT.timer = setInterval(() => {
    const sec = Math.floor((Date.now() - ATT.startTs) / 1000);
    timer.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
    if (sec >= limit) attStopRecording();
  }, 250);
}

function attStopRecording() {
  if (!ATT.recording || !ATT.recorder) return;
  ATT.recording = false;
  clearInterval(ATT.timer); ATT.timer = null;
  try { ATT.recorder.stop(); } catch (e) { attClose(); }
}

async function attOnRecorderStop() {
  const ctx = ATT.ctx, mode = ATT.mode, canceled = ATT.canceled;
  const durationSec = Math.max(1, Math.round((Date.now() - ATT.startTs) / 1000));
  const mime = (ATT.recorder && ATT.recorder.mimeType) || ATT.mime || (mode === 'voice' ? 'audio/webm' : 'video/webm');
  const chunks = ATT.chunks.slice();
  attClose();
  if (canceled || !chunks.length || !attReady(ctx)) return;
  const cleanMime = mime.split(';')[0]; // buang ";codecs=..." supaya lolos validasi tipe file di server/Drive
  const blob = new Blob(chunks, { type: cleanMime });
  if (blob.size < 500) { showToast('Rekaman terlalu pendek', 'error'); return; }
  const ext = mime.includes('mp4') ? (mode === 'voice' ? 'm4a' : 'mp4') : (mime.includes('ogg') ? 'ogg' : 'webm');
  const prefix = mode === 'voice' ? 'voice_' : (mode === 'videonote' ? 'videonote_' : 'video_');
  const file = new File([blob], prefix + Date.now() + '.' + ext, { type: blob.type });
  const type = mode === 'voice' ? 'voice' : 'video';
  await attDeliver(ctx, file, type, file.name, mode === 'video' ? '' : durationSec);
}

async function attDeliver(ctx, file, type, name, duration) {
  if (file.size > 25 * 1024 * 1024) { showToast('Ukuran file maksimal 25MB', 'error'); return; }
  if (ctx === 'group') {
    // Grup belum punya tipe 'voice' di server, jadi voice note dikirim sebagai audio.
    await uploadThenSendGroupFile(file, type === 'voice' ? 'audio' : type, name);
  } else {
    await uploadThenSendChatFile(file, type, name, duration || '');
  }
}

function attClose() {
  clearInterval(ATT.timer); ATT.timer = null;
  if (ATT.recording && ATT.recorder) {
    ATT.canceled = true; ATT.recording = false;
    try { ATT.recorder.onstop = null; ATT.recorder.stop(); } catch (e) {}
  }
  attStopStream();
  const ov = document.getElementById('att-overlay');
  if (ov) { ov.classList.remove('show'); const st = document.getElementById('att-stage'); if (st) st.innerHTML = ''; }
}

// Gelombang suara langsung untuk Voice Note
function attStartWave() {
  const canvas = document.getElementById('att-wave');
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!canvas || !AC || !ATT.stream) return;
  try {
    ATT.audioCtx = new AC();
    const analyser = ATT.audioCtx.createAnalyser();
    analyser.fftSize = 128;
    ATT.audioCtx.createMediaStreamSource(ATT.stream).connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    const g = canvas.getContext('2d');
    const draw = () => {
      analyser.getByteFrequencyData(data);
      g.clearRect(0, 0, canvas.width, canvas.height);
      g.fillStyle = 'rgba(255,255,255,.92)';
      const bars = 32, w = canvas.width / bars;
      for (let i = 0; i < bars; i++) {
        const h = Math.max(6, (data[i] / 255) * canvas.height * 0.9);
        g.fillRect(i * w + 3, (canvas.height - h) / 2, w - 6, h);
      }
      ATT.raf = requestAnimationFrame(draw);
    };
    draw();
  } catch (e) {}
}

// ======= P2P OFFLINE MESSAGING (WiFi Direct via NativeBridge) =======
// Jembatan antara UI web ini dan layer native Kotlin (WifiDirectManager +
// P2pMessagingRepository + P2pFileTransferManager), diekspos lewat
// window.AndroidBridge di NativeBridge.kt. Di luar app native (browser
// biasa), semua fungsi ini akan menampilkan pesan "tidak didukung" karena
// window.AndroidBridge tidak ada.
//
// Catatan arsitektur: file besar (foto/video/dokumen/voice note) dikirim
// LANGSUNG lewat socket WiFi Direct ke perangkat yang terhubung (tidak lewat
// relay multi-hop, dan tidak lewat server GAS — Apps Script/Sheets tidak
// dirancang untuk blob besar). Hanya metadata pesan yang disinkronkan ke
// server begitu online kembali, supaya riwayat chat tetap konsisten.
let p2pPeers = [];              // { name, address } dari native
let p2pConnectedAddress = null; // device address yang sedang terhubung
let p2pQueue = [];              // antrian pesan yang belum tersinkron (tampilan)
let p2pThreads = {};            // { username: [ {id,fromMe,type,text,fileName,mimeType,fileSize,localFilePath,status,timestamp} ] }
let p2pSocketState = 'DISCONNECTED';

function p2pSupported() { return true; }
// Bridge P2P: pakai AndroidBridge asli bila ada (APK), kalau tidak ada tampilkan notifikasi saat aksi dijalankan.
function p2pBridge() {
  const real = window.AndroidBridge;
  return new Proxy({}, { get: (_, fn) => (...a) => {
    if (real && typeof real[fn] === 'function') return real[fn](...a);
    showToast('WiFi Direct butuh perangkat Android dengan radio P2P aktif', 'error');
  }});
}



// Dipanggil dari Kotlin (NativeBridge.startP2pDiscovery) setiap kali daftar
// peer WiFi Direct berubah. peers: [{ name, address }, ...]
window.onP2pPeersChanged = function(peers) {
  p2pPeers = Array.isArray(peers) ? peers : [];
  document.getElementById('p2p-status-dot').style.background = p2pPeers.length ? '#10B981' : '#F59E0B';
  document.getElementById('p2p-status-text').textContent = p2pPeers.length
    ? p2pPeers.length + ' perangkat ditemukan'
    : 'Belum ada perangkat ditemukan';
  renderP2pPeers();
  p2pUpdateReadyState();
};

window.onP2pError = function(message) {
  document.getElementById('p2p-status-dot').style.background = '#EF4444';
  document.getElementById('p2p-status-text').textContent = 'Error: ' + message;
  showToast('P2P error: ' + message, 'error');
};

window.onP2pConnectionResult = function(success, error) {
  if (success) {
    showToast('Terhubung ke perangkat', 'success');
  } else {
    p2pConnectedAddress = null;
    showToast('Gagal terhubung: ' + (error || 'unknown'), 'error');
  }
  renderP2pPeers();
  p2pUpdateReadyState();
};

function renderP2pPeers() {
  const list = document.getElementById('p2p-peer-list');
  const empty = document.getElementById('p2p-peer-empty');
  if (!p2pPeers.length) {
    list.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  list.innerHTML = p2pPeers.map(p => {
    const connected = p.address === p2pConnectedAddress;
    return `
      <div class="flex items-center justify-between p-2.5 rounded-xl" style="background:#F9FAFB;">
        <div class="min-w-0">
          <p class="text-sm font-bold truncate">${escapeHtml(p.name || 'Perangkat tanpa nama')}</p>
          <p class="text-[11px] text-on-surface-muted truncate">${escapeHtml(p.address)}</p>
        </div>
        <button onclick="connectP2pPeer('${p.address.replace(/'/g, "\\'")}')"
          class="text-xs font-bold py-1.5 px-3 rounded-full ${connected ? '' : 'btn-primary'}"
          style="${connected ? 'background:#ECFDF5;color:#10B981;' : ''}">
          ${connected ? '✓ Terhubung' : 'Hubungkan'}
        </button>
      </div>`;
  }).join('');
}

function connectP2pPeer(address) {
  if (!p2pSupported()) return;
  showToast('Menghubungkan...', 'success');
  p2pConnectedAddress = address;
  p2pBridge().connectToP2pPeer(address);
  renderP2pPeers();
  p2pUpdateReadyState();
}

// ---- Recipient & thread selection ----
// Karena WiFi Direct hanya mengenal nama/alamat perangkat (bukan username
// Pesaner), penerima pesan tetap diketik manual — thread percakapan
// dikelompokkan berdasarkan username yang diketik/dipilih di sini.
//
// Untuk mencegah penerima terhapus tidak sengaja (misal kepencet tombol
// Hapus/Backspace di tengah percakapan), begitu user memilih salah satu
// hasil pencarian, username tersebut "dikunci" (input disembunyikan, diganti
// kartu read-only). Untuk ganti penerima, user harus menekan tombol
// "Ganti" secara eksplisit — dan bisa "Batal" untuk kembali ke penerima
// sebelumnya kalau berubah pikiran.
let p2pLockedRecipient = null;   // {username, name} saat sudah dikunci
// dipakai tombol "Batal" setelah tekan "Ganti"

function currentP2pRecipient() {
  if (p2pLockedRecipient) return p2pLockedRecipient.username;
  return document.getElementById('p2p-recipient-username').value.trim();
}



// Dipanggil saat user memilih salah satu hasil pencarian.

// Tombol "Ganti": buka lagi kolom pencarian, simpan penerima lama supaya
// bisa dibatalkan.

// Tombol "Batal, pakai penerima sebelumnya": kembalikan kunci ke penerima
// yang tadi sebelum menekan "Ganti".


// ---- Ready-to-send state: single source of truth for whether sending is
// currently possible, and WHY not, shown explicitly instead of only surfacing
// as a toast after the user already tapped send/attach/mic. ----
function p2pUpdateReadyState() {
  const dot = document.getElementById('p2p-ready-dot');
  const text = document.getElementById('p2p-ready-text');
  let recipient = currentP2pRecipient();

  // Auto-strip @ if user types it, for consistency with normalizeUsername in Kotlin
  // (hanya berlaku saat kolom pencarian aktif, bukan saat penerima sudah dikunci).
  if (!p2pLockedRecipient && recipient.startsWith('@')) {
    recipient = recipient.substring(1);
    document.getElementById('p2p-recipient-username').value = recipient;
  }

  const wifiConnected = !!p2pConnectedAddress;
  const socketConnected = p2pSocketState === 'CONNECTED';
  const ready = wifiConnected && socketConnected && !!recipient;

  if (!wifiConnected) {
    dot.style.background = '#EF4444';
    text.textContent = 'Belum terhubung ke perangkat — tekan "Hubungkan" di daftar perangkat di atas';
    text.style.color = '#EF4444';
  } else if (p2pSocketState === 'CONNECTING') {
    dot.style.background = '#F59E0B';
    text.textContent = 'Menghubungkan jalur data (TCP)...';
    text.style.color = '#B45309';
  } else if (!socketConnected) {
    dot.style.background = '#EF4444';
    text.textContent = 'Jalur data terputus — coba hubungkan ulang perangkat';
    text.style.color = '#EF4444';
  } else if (!recipient) {
    dot.style.background = '#F59E0B';
    text.textContent = 'Terhubung — isi username penerima untuk mulai kirim';
    text.style.color = '#B45309';
  } else {
    const peer = p2pPeers.find(p => p.address === p2pConnectedAddress);
    dot.style.background = '#10B981';
    text.textContent = 'Siap kirim ke "' + recipient + '"' + (peer ? ' via ' + peer.name : '');
    text.style.color = '#10B981';
  }

  // Disable (rather than silently ignore) every control that requires a
  // ready P2P link, so the user sees *why* nothing happens instead of
  // tapping a button that quietly no-ops.
  ['p2p-send-btn', 'p2p-attach-btn', 'p2p-mic-btn'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.disabled = !ready;
    el.classList.toggle('opacity-40', !ready);
    el.style.pointerEvents = ready ? '' : 'none';
  });
  const msgInput = document.getElementById('p2p-message-text');
  if (msgInput) {
    msgInput.disabled = !ready;
    msgInput.placeholder = ready ? 'Tulis pesan...' : (wifiConnected ? 'Isi username penerima dulu...' : 'Hubungkan ke perangkat dulu...');
  }
}

window.onP2pSocketStateChanged = function(state) {
  p2pSocketState = state;
  p2pUpdateReadyState();
};

function ensureP2pThread(username) {
  if (!p2pThreads[username]) p2pThreads[username] = [];
  return p2pThreads[username];
}

function renderP2pThread() {
  const recipient = currentP2pRecipient();
  const wrap = document.getElementById('p2p-thread-messages');
  const emptyTpl = '<div class="text-center py-8 text-on-surface-muted text-xs" id="p2p-thread-empty">Belum ada pesan. Isi username penerima lalu mulai kirim di bawah.</div>';

  if (!recipient) { wrap.innerHTML = emptyTpl; return; }
  const thread = p2pThreads[recipient] || [];
  if (!thread.length) { wrap.innerHTML = emptyTpl; return; }

  wrap.innerHTML = thread.map(renderP2pBubble).join('');
  wrap.scrollTop = wrap.scrollHeight;
}

function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function p2pTypeIcon(type) {
  return {
    IMAGE: 'image', VIDEO: 'videocam', AUDIO: 'audiotrack',
    VOICE_NOTE: 'mic', DOCUMENT: 'description', CONTACT: 'person'
  }[type] || 'chat';
}

function renderP2pBubble(m) {
  const align = m.fromMe ? 'margin-left:auto;background:#0077CC;color:#fff;' : 'margin-right:auto;background:#F3F4F6;color:#1A1D23;';
  const time = new Date(m.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  let body = '';

  if (m.type === 'TEXT') {
    body = `<p class="text-sm">${escapeHtml(m.text)}</p>`;
  } else if (m.type === 'CONTACT') {
    body = `
      <div class="flex items-center gap-2">
        <span class="material-symbols-outlined">person</span>
        <div>
          <p class="text-sm font-bold">${escapeHtml(m.fileName || 'Kontak')}</p>
          <p class="text-xs opacity-80" style="white-space:pre-line;">${escapeHtml(m.text)}</p>
        </div>
      </div>`;
  } else if (m.type === 'IMAGE' && (m.webUrl || m.localFilePath)) {
    const imgSrc = m.webUrl || ('file://' + m.localFilePath); // webUrl works reliably; file:// kept only as last-resort fallback
    body = `
      <img alt="" src="${imgSrc}" class="rounded-lg mb-1" style="max-width:200px;max-height:200px;object-fit:cover;cursor:pointer;" onclick="openP2pReceivedFile('${(m.localFilePath||'').replace(/'/g,"\\'")}','${(m.mimeType||'image/*')}')" onerror="this.style.display='none';"/>
      ${m.text ? `<p class="text-sm">${escapeHtml(m.text)}</p>` : ''}`;
  } else {
    // VIDEO / AUDIO / VOICE_NOTE / DOCUMENT (or file still transferring, no localFilePath yet)
    const icon = p2pTypeIcon(m.type);
    const canOpen = !!m.localFilePath;
    body = `
      <div class="flex items-center gap-2 ${canOpen ? 'cursor-pointer' : ''}" ${canOpen ? `onclick="openP2pReceivedFile('${m.localFilePath.replace(/'/g,"\\'")}','${(m.mimeType||'')}')"` : ''}>
        <span class="material-symbols-outlined">${icon}</span>
        <div class="min-w-0">
          <p class="text-sm font-bold truncate">${escapeHtml(m.fileName || (m.type === 'VOICE_NOTE' ? 'Voice note' : 'File'))}</p>
          <p class="text-[10px] opacity-80">${m.status === 'transferring' ? 'Mengirim/menerima...' : formatFileSize(m.fileSize)}${canOpen ? ' · Ketuk untuk buka' : ''}</p>
        </div>
      </div>
      ${m.text ? `<p class="text-sm mt-1">${escapeHtml(m.text)}</p>` : ''}`;
  }

  return `
    <div style="max-width:78%;padding:8px 12px;border-radius:14px;${align}">
      ${body}
      <div class="text-[9px] mt-1" style="opacity:0.7;">${time}</div>
    </div>`;
}

function openP2pReceivedFile(path, mime) {
  if (!p2pSupported() || !path) return;
  p2pBridge().openP2pFile(path, mime || '');
}

// ---- Attachment menu ----



// Dipanggil dari Kotlin setelah file/kontak/voice note selesai dikirim (atau gagal).
window.onP2pFileSendResult = function(success, error) {
  hideP2pProgress();
  if (success) {
    showToast('Terkirim', 'success');
  } else {
    showToast('Gagal: ' + (error || 'unknown'), 'error');
  }
};

// Dipanggil dari Kotlin selama transfer file berlangsung (kirim maupun terima).
window.onP2pTransferProgress = function(p) {
  const wrap = document.getElementById('p2p-progress-wrap');
  const bar = document.getElementById('p2p-progress-bar');
  const label = document.getElementById('p2p-progress-label');
  const percentEl = document.getElementById('p2p-progress-percent');

  wrap.classList.remove('hidden');
  bar.style.width = p.percent + '%';
  percentEl.textContent = p.percent + '%';
  label.textContent = (p.isIncoming ? 'Menerima ' : 'Mengirim ') + p.fileName + ' (' + formatFileSize(p.totalBytes) + ')';

  if (p.percent >= 100) {
    setTimeout(hideP2pProgress, 800);
  }
};

function hideP2pProgress() {
  document.getElementById('p2p-progress-wrap').classList.add('hidden');
  document.getElementById('p2p-progress-bar').style.width = '0%';
}

// ---- Voice note (tekan & tahan tombol mic) ----
function updateP2pInputMode() {
  const text = document.getElementById('p2p-message-text').value.trim();
  document.getElementById('p2p-send-btn').classList.toggle('hidden', !text);
  document.getElementById('p2p-mic-btn').classList.toggle('hidden', !!text);
  document.getElementById('p2p-mic-btn').classList.toggle('flex', !text);
}
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('p2p-message-text');
  if (el) el.addEventListener('input', updateP2pInputMode);
});



window.onP2pVoiceRecordingStarted = function() {
  showToast('Merekam... lepas untuk mengirim', 'success');
};

// ---- Send text message ----

// Dipanggil dari Kotlin (P2pMessagingRepository.messageReceived, lewat
// MainActivity) setiap kali pesan (teks/kontak/file) selesai diterima dan
// siap ditampilkan langsung — tanpa perlu refresh manual.
window.onP2pMessageReceived = function(msg) {
  const thread = ensureP2pThread(msg.fromId);
  thread.push({
    id: msg.id, fromMe: false, type: msg.type, text: msg.text,
    fileName: msg.fileName, mimeType: msg.mimeType, fileSize: msg.fileSize,
    localFilePath: msg.localFilePath, webUrl: msg.webUrl, timestamp: msg.timestamp, status: 'received'
  });

  if (currentP2pRecipient() === msg.fromId) renderP2pThread();

  const label = msg.type === 'TEXT' ? msg.text : (msg.fileName || msg.type);
  showToast('Pesan baru dari ' + msg.fromName + ': ' + label, 'success');

  p2pQueue.unshift({ id: 'local_' + msg.id, to: msg.fromName, text: label, status: 'pending', ts: new Date().toISOString() });
  renderP2pQueue();
};

function renderP2pQueue() {
  if (!document.getElementById('p2p-queue-list')) return;
  const list = document.getElementById('p2p-queue-list');
  const empty = document.getElementById('p2p-queue-empty');
  const countEl = document.getElementById('p2p-queue-count');
  const pending = p2pQueue.filter(q => q.status !== 'synced');

  countEl.textContent = pending.length;
  
  
  
  

  if (!pending.length) {
    list.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  list.innerHTML = pending.map(q => `
    <div class="flex items-center justify-between p-2.5 rounded-xl" style="background:#FFFBEB;">
      <div class="min-w-0">
        <p class="text-xs font-bold">→ ${escapeHtml(q.to)}</p>
        <p class="text-xs text-on-surface-muted truncate">${escapeHtml(q.text)}</p>
      </div>
      <span class="text-[10px] font-bold" style="color:#F59E0B;">⏳ Menunggu</span>
    </div>`).join('');
}

// Dipanggil dari Kotlin (P2pMessagingRepository.syncRequests, lewat
// MainActivity.evaluateJavascript) begitu perangkat online kembali dan
// sebuah pesan offline siap disinkronkan ke server GAS. Memakai endpoint
// 'sendMessage' yang sama dengan chat biasa supaya pesan offline muncul
// juga di riwayat chat normal. Untuk pesan bertipe file, hanya metadata
// yang dikirim (nama file, jenis, caption) — file binernya sendiri tetap
// tinggal di perangkat masing-masing.

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str == null ? '' : String(str);
  return d.innerHTML;
}

// ---- Modal Chat Baru (cari user) ----
let newChatSearchTimeout = null;
function openNewChatModal() {
  document.getElementById('new-chat-search').value = '';
  document.getElementById('new-chat-results').innerHTML = '';
  document.getElementById('new-chat-empty').classList.add('hidden');
  document.getElementById('new-chat-modal').classList.remove('hidden');
  showNewChatHint();
  setTimeout(() => document.getElementById('new-chat-search').focus(), 100);
}
function closeNewChatModal() {
  document.getElementById('new-chat-modal').classList.add('hidden');
}

function showNewChatHint() {
  document.getElementById('new-chat-loading').classList.add('hidden');
  document.getElementById('new-chat-empty').classList.add('hidden');
  document.getElementById('new-chat-results').innerHTML =
    '<p class="text-center text-xs text-on-surface-muted py-8">Ketik minimal 3 huruf nama atau username untuk mencari.</p>';
}

const NEW_CHAT_MIN_CHARS = 3;

function searchNewChatUsers() {
  clearTimeout(newChatSearchTimeout);
  const query = document.getElementById('new-chat-search').value.trim();

  if (query.length < NEW_CHAT_MIN_CHARS) {
    showNewChatHint();
    return;
  }

  newChatSearchTimeout = setTimeout(async () => {
    const loading = document.getElementById('new-chat-loading');
    const results = document.getElementById('new-chat-results');
    const empty = document.getElementById('new-chat-empty');
    results.innerHTML = '';
    loading.classList.remove('hidden');
    empty.classList.add('hidden');
    try {
      const res = await apiSearchUsers(query);
      const users = res.users || [];
      empty.classList.toggle('hidden', users.length > 0);
      results.innerHTML = users.map(u => `
        <div class="chat-list-item" onclick="startChatWithUser('${u.username}', '${escHtml(u.name).replace(/'/g,"\\'")}', '${escHtml(u.avatarUrl||'').replace(/'/g,"\\'")}')">
          <img alt="" src="${resolveAvatarUrl({ name: u.name, avatarUrl: u.avatarUrl })}" class="avatar w-10 h-10 flex-shrink-0"/>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-sm truncate">${escHtml(u.name)}</p>
            <p class="text-xs text-on-surface-muted truncate">@${escHtml(u.username)}</p>
          </div>
        </div>`).join('');
    } catch (e) {
      showToast(t('toast_search_user_fail'), 'error');
    }
    loading.classList.add('hidden');
  }, 300);
}

function startChatWithUser(username, name, avUrl) {
  closeNewChatModal();
  if (document.getElementById('tab-chat').classList.contains('hidden')) switchTab('chat');
  openChatThread(username, name, avUrl);
}



// ======= LIKE =======
async function toggleLike(postId) {
  try {
    const res = await apiCall('toggleLike', { username: currentUser.username, postId });
    if (res.success) {
      document.getElementById('like-count-' + postId).textContent = res.likes;
      const btn = document.querySelector(`#post-${postId} .action-btn`);
      const icon = btn.querySelector('.material-symbols-outlined');
      btn.classList.toggle('liked', res.liked);
      icon.classList.toggle('fill-icon', res.liked);
      // Cache feed jadi basi (jumlah like berubah), biarkan refresh di kunjungan berikutnya
      cacheInvalidate([userCacheKey('feed'), userCacheKey('profile_posts')]);
    }
  } catch(e) { showToast(t('toast_generic_fail'), 'error'); }
}

// ======= DELETE POST =======
async function deletePost(postId) {
  if (!confirm('Hapus post ini?')) return;
  try {
    const res = await apiCall('deletePost', { username: currentUser.username, postId });
    if (res.success) {
      const idx = allPosts.findIndex(p => p.id === postId);
      if (idx !== -1) {
        allPosts.splice(idx, 1);
        if (feedOffset > 0) feedOffset -= 1;
      }
      document.getElementById('post-' + postId)?.remove();
      showToast(t('toast_post_deleted'));
      cacheInvalidate([userCacheKey('feed'), userCacheKey('profile_posts')]);
    } else {
      showToast(translateServerMsg(res.message) || t('toast_delete_fail'), 'error');
    }
  } catch(e) { showToast(t('toast_generic_fail'), 'error'); }
}

// ======= KONTAK (SMS/WA/Telegram/Email) =======
// Ikon asli WhatsApp & Telegram (SVG resmi, bukan ikon generik)
function contactIconSvg(type, size) {
  size = size || 16;
  if (type === 'wa') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;
  }
  if (type === 'telegram') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#26A5E4"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`;
  }
  return '';
}

// Normalisasi nomor telepon Indonesia untuk dipakai di link wa.me (08xx -> 62xx)
function normalizePhoneForWa(value) {
  let digits = String(value || '').replace(/[^\d]/g, '');
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  return digits;
}

const CONTACT_FIELDS = ['sms', 'wa', 'telegram', 'email'];
const CONTACT_META = {
  sms: { label: 'SMS', icon: 'sms' },
  wa: { label: 'WhatsApp', icon: 'chat' },
  telegram: { label: 'Telegram', icon: 'send' },
  email: { label: 'Email', icon: 'mail' }
};
let contactPrivacyState = { sms: 'public', wa: 'public', telegram: 'public', email: 'public' };

function defaultContacts() {
  const c = {};
  CONTACT_FIELDS.forEach(f => c[f] = { value: '', privacy: 'public' });
  return c;
}

function getCurrentContacts() {
  if (currentUser && currentUser.contacts && typeof currentUser.contacts === 'object') {
    return Object.assign(defaultContacts(), currentUser.contacts);
  }
  return defaultContacts();
}

function setContactPrivacy(field, value) {
  contactPrivacyState[field] = value;
  document.getElementById(`cpriv-${field}-public`).classList.toggle('active-toggle', value === 'public');
  document.getElementById(`cpriv-${field}-private`).classList.toggle('active-toggle', value === 'private');
}

// Render daftar kontak yang terisi di halaman profil (untuk pemilik akun)
function renderProfileContacts(contacts) {
  const wrap = document.getElementById('profile-contacts');
  const filled = CONTACT_FIELDS.filter(f => contacts[f] && contacts[f].value);
  if (!filled.length) { wrap.innerHTML = ''; return; }
  wrap.innerHTML = filled.map(f => {
    const meta = CONTACT_META[f];
    const c = contacts[f];
    const isPrivate = c.privacy === 'private';
    const iconHtml = (f === 'wa' || f === 'telegram')
      ? `<span class="inline-flex items-center justify-center" style="width:18px;height:18px;">${contactIconSvg(f, 16)}</span>`
      : `<span class="material-symbols-outlined text-primary" style="font-size:18px">${meta.icon}</span>`;
    return `<div class="flex items-center gap-2 text-sm text-on-surface">
      ${iconHtml}
      <span class="font-semibold">${meta.label}:</span>
      <span>${escHtml(c.value)}</span>
      <span class="privacy-badge">
        <span class="material-symbols-outlined" style="font-size:12px">${isPrivate ? 'lock' : 'public'}</span>${isPrivate ? t('privacy_private') : t('privacy_public')}
      </span>
    </div>`;
  }).join('');
}

// ======= PROFILE =======
let profileFollowState = { targetUsername: null, following: false };

async function _loadProfileOrig() {
  const targetUsername = viewingProfileUsername || currentUser.username;
  const isOwn = targetUsername === currentUser.username;

  document.getElementById('btn-edit-profile').classList.toggle('hidden', !isOwn);
  document.getElementById('btn-follow-user').classList.toggle('hidden', isOwn);
  document.getElementById('btn-chat-user').classList.toggle('hidden', isOwn);
  document.getElementById('btn-change-avatar').classList.toggle('hidden', !isOwn);
  document.getElementById('btn-change-cover').classList.toggle('hidden', !isOwn);

  if (isOwn) {
    document.getElementById('profile-name').textContent = currentUser.name || '';
    document.getElementById('profile-username-display').textContent = '@' + (currentUser.username || '');
    document.getElementById('profile-bio').textContent = currentUser.bio || '';
    document.getElementById('profile-avatar').src = resolveAvatarUrl(currentUser);
    setProfileCoverBackground(currentUser.coverUrl);
    renderProfileContacts(getCurrentContacts());
  } else {
    document.getElementById('profile-name').textContent = '';
    document.getElementById('profile-bio').textContent = '';
    document.getElementById('profile-contacts').innerHTML = '';
    setProfileCoverBackground('');
  }

  // Ambil data profil (nama/bio/kontak untuk orang lain, + info follow untuk siapa saja)
  try {
    const res = await apiCall('getUserProfile', { username: targetUsername, viewerUsername: currentUser.username });
    if (res.success) {
      const p = res.profile;
      if (!isOwn) {
        document.getElementById('profile-name').textContent = p.name || '';
        document.getElementById('profile-username-display').textContent = '@' + (p.username || '');
        document.getElementById('profile-bio').textContent = p.bio || '';
        document.getElementById('profile-avatar').src = resolveAvatarUrl(p);
        setProfileCoverBackground(p.coverUrl);
        renderProfileContacts(p.contacts);
      } else {
        // Sinkronkan avatarUrl/coverUrl terbaru dari server ke currentUser
        currentUser.avatarUrl = p.avatarUrl || '';
        currentUser.coverUrl = p.coverUrl || '';
        localStorage.setItem('pesaner_user', JSON.stringify(currentUser));
        document.getElementById('profile-avatar').src = resolveAvatarUrl(currentUser);
        document.getElementById('header-avatar').src = resolveAvatarUrl(currentUser);
        {const _fa=document.getElementById('feed-avatar'); if(_fa) _fa.src = resolveAvatarUrl(currentUser);}
        setProfileCoverBackground(currentUser.coverUrl);
      }
      document.getElementById('profile-followers-count').textContent = p.followersCount || 0;
      document.getElementById('profile-following-count').textContent = p.followingCount || 0;
      profileFollowState = { targetUsername, following: !!p.isFollowingByViewer };
      updateFollowButtonUi();
      updateChatButtonUi();
    } else if (!isOwn) {
      showToast(translateServerMsg(res.message) || t('toast_user_not_found'), 'error');
    }
  } catch(e) { showToast(t('toast_profile_fail'), 'error'); }

  // Cache hanya dipakai untuk profil sendiri (profil orang lain jarang dibuka
  // berulang dan datanya lebih penting selalu segar, misal status follow).
  const cacheKey = isOwn ? userCacheKey('profile_posts') : null;
  const cached = cacheKey ? cacheGet(cacheKey) : null;

  if (cached && cached.data && cached.data.length) {
    document.getElementById('profile-posts-count').textContent = cached.data.length;
    renderPosts(cached.data, 'profile-posts-container');
    document.getElementById('profile-posts-empty').classList.add('hidden');
    document.getElementById('profile-posts-loading').classList.add('hidden');
  } else {
    document.getElementById('profile-posts-loading').classList.remove('hidden');
    document.getElementById('profile-posts-container').innerHTML = '';
  }

  try {
    const res = await apiCall('getUserPosts', { username: targetUsername, viewerUsername: currentUser.username });
    const posts = res.posts || [];
    document.getElementById('profile-posts-count').textContent = posts.length;
    renderPosts(posts, 'profile-posts-container');
    document.getElementById('profile-posts-empty').classList.toggle('hidden', posts.length > 0);
    if (cacheKey) cacheSet(cacheKey, posts);
  } catch(e) {
    if (!cached) showToast(t('toast_profile_fail'), 'error');
  }
  document.getElementById('profile-posts-loading').classList.add('hidden');
}

// ======= FOLLOW =======
function updateFollowButtonUi() {
  const btn = document.getElementById('btn-follow-user');
  if (profileFollowState.following) {
    btn.textContent = t('btn_following');
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-outline');
  } else {
    btn.textContent = t('btn_follow');
    btn.classList.remove('btn-outline');
    btn.classList.add('btn-primary');
  }
}

// Tombol shortcut chat di profil hanya aktif kalau viewer sudah follow
// user yang sedang dilihat profilnya. Dipanggil ulang setiap kali status
// follow berubah (baik saat load profil maupun setelah toggle follow).
function updateChatButtonUi() {
  const btn = document.getElementById('btn-chat-user');
  const canChat = !!profileFollowState.following;
  btn.disabled = !canChat;
  btn.classList.toggle('opacity-40', !canChat);
  btn.classList.toggle('cursor-not-allowed', !canChat);
  btn.title = canChat ? '' : 'Follow user ini dulu untuk mengirim chat';
}

// Dipanggil dari tombol "Chat" di halaman profil. Hanya membuka thread
// chat kalau viewer memang sudah follow target (tombolnya sendiri sudah
// disabled kalau belum follow, ini cek tambahan untuk jaga-jaga).
function openChatWithProfileUser() {
  if (!profileFollowState.following || !profileFollowState.targetUsername) return;
  openChatThreadByUsername(profileFollowState.targetUsername);
}

async function toggleFollowUser() {
  const to = profileFollowState.targetUsername;
  const res = to && await apiCall('mintaKontak', { username: currentUser.username, target: to }).catch(() => null);
  showToast(res && res.success ? 'Permintaan kontak dikirim' : 'Gagal, coba lagi', res && res.success ? undefined : 'error');
}
async function toggleFollowLama_() {
  const target = profileFollowState.targetUsername;
  if (!target) return;
  const btn = document.getElementById('btn-follow-user');
  btn.disabled = true;
  try {
    const res = await apiCall('toggleFollow', { followerUsername: currentUser.username, followingUsername: target });
    if (res.success) {
      profileFollowState.following = res.following;
      document.getElementById('profile-followers-count').textContent = res.followersCount || 0;
      updateFollowButtonUi();
      updateChatButtonUi();
      showToast(res.following ? t('toast_now_following') : t('toast_now_unfollowed'));
    } else {
      showToast(translateServerMsg(res.message) || t('toast_generic_fail'), 'error');
    }
  } catch(e) { showToast(t('toast_generic_fail'), 'error'); }
  btn.disabled = false;
}

function switchProfileTab(t) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('ptab-'+t).classList.add('active');
  document.getElementById('tab-profile').classList.toggle('show-monster', t === 'monster');
}
function syncMonTab() {
  const own = !viewingProfileUsername || (currentUser && viewingProfileUsername === currentUser.username);
  const tp = document.getElementById('tab-profile');
  tp.classList.toggle('own-profile', !!own);
  if (!own) { tp.classList.remove('show-monster'); document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active')); document.getElementById('ptab-posts').classList.add('active'); }
}
async function loadProfile() { syncMonTab(); try { await _loadProfileOrig(); } finally { syncMonTab(); } }

// ======= EDIT PROFILE =======
function openEditProfileModal() {
  document.getElementById('edit-name').value = currentUser.name || '';
  document.getElementById('edit-bio').value = currentUser.bio || '';
  const contacts = getCurrentContacts();
  CONTACT_FIELDS.forEach(f => {
    document.getElementById(`edit-contact-${f}`).value = contacts[f].value || '';
    setContactPrivacy(f, contacts[f].privacy === 'private' ? 'private' : 'public');
  });
  document.getElementById('edit-profile-modal').classList.remove('hidden');
}
function closeEditProfileModal() { document.getElementById('edit-profile-modal').classList.add('hidden'); }

// ======= FOTO PROFIL & FOTO COVER =======
function setProfileCoverBackground(url) {
  const el = document.getElementById('profile-cover');
  if (url) {
    el.style.backgroundImage = `url('${url}')`;
  } else {
    el.style.backgroundImage = '';
  }
}

function triggerAvatarUpload() { document.getElementById('avatar-file-input').click(); }
function triggerCoverUpload() { document.getElementById('cover-file-input').click(); }

async function onAvatarFileSelected(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = '';
  if (!file) return;
  if (!file.type || file.type.indexOf('image/') !== 0) {
    showToast(t('toast_photo_invalid') || 'File harus berupa gambar', 'error');
    return;
  }
  await uploadProfilePhotoFile(file, 'avatar');
}

async function onCoverFileSelected(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = '';
  if (!file) return;
  if (!file.type || file.type.indexOf('image/') !== 0) {
    showToast(t('toast_photo_invalid') || 'File harus berupa gambar', 'error');
    return;
  }
  await uploadProfilePhotoFile(file, 'cover');
}

async function uploadProfilePhotoFile(file, photoType) {
  const btnId = photoType === 'avatar' ? 'btn-change-avatar' : 'btn-change-cover';
  const btn = document.getElementById(btnId);
  if (btn) btn.disabled = true;
  showToast(photoType === 'avatar' ? (t('toast_uploading_avatar') || 'Mengunggah foto profil...') : (t('toast_uploading_cover') || 'Mengunggah foto sampul...'));
  try {
    const base64Data = await fileToBase64(file);
    const res = await apiPostJson('uploadProfilePhoto', {
      username: currentUser.username,
      photoType,
      base64Data,
      fileName: file.name || (photoType + '_' + Date.now()),
      mimeType: file.type || 'image/jpeg'
    });
    if (res.success) {
      if (photoType === 'avatar') {
        currentUser.avatarUrl = res.url;
        document.getElementById('profile-avatar').src = res.url;
        document.getElementById('header-avatar').src = res.url;
        {const _fa=document.getElementById('feed-avatar'); if(_fa) _fa.src = res.url;}
      } else {
        currentUser.coverUrl = res.url;
        setProfileCoverBackground(res.url);
      }
      localStorage.setItem('pesaner_user', JSON.stringify(currentUser));
      showToast(photoType === 'avatar' ? (t('toast_avatar_updated') || 'Foto profil diperbarui') : (t('toast_cover_updated') || 'Foto sampul diperbarui'));
    } else {
      showToast(translateServerMsg(res.message) || t('toast_generic_fail'), 'error');
    }
  } catch (e) {
    showToast(t('toast_generic_fail'), 'error');
  }
  if (btn) btn.disabled = false;
}

async function saveProfile() {
  const name = document.getElementById('edit-name').value.trim();
  const bio = document.getElementById('edit-bio').value.trim();
  if (!name) { showToast(t('toast_name_empty'), 'error'); return; }

  const contacts = {};
  CONTACT_FIELDS.forEach(f => {
    contacts[f] = {
      value: document.getElementById(`edit-contact-${f}`).value.trim(),
      privacy: contactPrivacyState[f] === 'private' ? 'private' : 'public'
    };
  });

  setLoading('edit-loading', true);
  document.getElementById('btn-save-profile').disabled = true;
  try {
    const res = await apiCall('updateProfile', { username: currentUser.username, name, bio, contacts: JSON.stringify(contacts) });
    if (res.success) {
      currentUser.name = name;
      currentUser.bio = bio;
      currentUser.contacts = contacts;
      localStorage.setItem('pesaner_user', JSON.stringify(currentUser));
      closeEditProfileModal();
      showToast(t('toast_profile_updated'));
      loadProfile();
    } else {
      showToast(translateServerMsg(res.message) || t('toast_generic_fail'), 'error');
    }
  } catch(e) { showToast(t('toast_generic_fail'), 'error'); }
  setLoading('edit-loading', false);
  document.getElementById('btn-save-profile').disabled = false;
}

// ======= ADMIN =======

// ======= REGISTER MODAL =======
function showRegisterModal() { document.getElementById('register-modal').classList.remove('hidden'); }
function closeRegisterModal() {
  document.getElementById('register-modal').classList.add('hidden');
  document.getElementById('register-error').classList.add('hidden');
}


// ======= WA STATUS MOOD =======
const PESANER_LOGO = "icons/pesaner-logo.png";













// ======= AMBIL TEKS DARI POST SENDIRI (dengan pencarian) =======
// batasi jumlah hasil yang dirender sekaligus


// Filter daftar post sesuai kata kunci, hanya render maksimal WA_POST_SEARCH_LIMIT
// item sekaligus supaya tetap ringan walau post-nya sangat banyak.












// Format tanggal singkat untuk watermark, mis. "27 Jul 2026"



/* ==========================================================================
   FITUR KEUANGAN (FINANCE TRACKER)
   Disimpan di spreadsheet lewat Apps Script backend (per-user, terikat ke
   username yang sedang login), terinspirasi dari konsep "Home Sweet Home"
   finance tracker: ringkasan saldo, target/goal, kategori, akun
   (Liquid/Non-Liquid), dan chart pengeluaran per kategori.
   ========================================================================== */
let finData = null;
let finPieChart = null;
let finTxType = 'Expense';
let finLoading = false;

function finEmptyData() {
  return { akun: [], kategori: [], target: [], transaksi: [] };
}

// Ambil seluruh data keuangan user yang sedang login dari server.
// fromCache=true berarti hanya mengisi finData dari localStorage kalau ada,
// tanpa memanggil server (dipakai untuk render instan sebelum refresh).
function finLoadFromCache() {
  const cached = cacheGet(userCacheKey('finance'));
  if (cached && cached.data) {
    finData = cached.data;
    return true;
  }
  return false;
}

async function finLoadData() {
  if (!currentUser) { finData = finEmptyData(); return; }
  finLoading = true;
  try {
    const res = await apiCall('getFinanceData', { username: currentUser.username });
    if (res.success) {
      finData = {
        akun: res.akun || [],
        kategori: res.kategori || [],
        target: res.target || [],
        transaksi: res.transaksi || []
      };
      cacheSet(userCacheKey('finance'), finData);
    } else {
      if (!finData) finData = finEmptyData();
      showToast(translateServerMsg(res.message) || 'Gagal memuat data keuangan', 'error');
    }
  } catch (e) {
    if (!finData) finData = finEmptyData();
    showToast(t('fin_toast_server_fail'), 'error');
  } finally {
    finLoading = false;
  }
}

function finComputeSummary() {
  const saldoPerAkun = {};
  finData.akun.forEach(a => saldoPerAkun[a.nama] = 0);
  let totalIncome = 0, totalExpense = 0;
  finData.transaksi.forEach(tx => {
    const n = Number(tx.nominal) || 0;
    if (!(tx.akun in saldoPerAkun)) saldoPerAkun[tx.akun] = 0;
    if (tx.tipe === 'Income') { saldoPerAkun[tx.akun] += n; totalIncome += n; }
    else { saldoPerAkun[tx.akun] -= n; totalExpense += n; }
  });
  let liquidTotal = 0, nonLiquidTotal = 0;
  finData.akun.forEach(a => {
    const saldo = saldoPerAkun[a.nama] || 0;
    if (a.jenisAset === 'Liquid') liquidTotal += saldo; else nonLiquidTotal += saldo;
  });
  const totalAssets = liquidTotal + nonLiquidTotal;
  const activeTarget = finData.target.find(t => t.status === 'Aktif') || finData.target[0] || null;
  let progress = 0;
  if (activeTarget && Number(activeTarget.nominalTarget) > 0) {
    progress = Math.min(100, totalAssets / Number(activeTarget.nominalTarget) * 100);
  }
  const now = new Date();
  const expenseByCategory = {};
  let expenseThisMonth = 0;
  finData.transaksi.filter(tx => {
    const d = new Date(tx.tanggal);
    return tx.tipe === 'Expense' && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).forEach(tx => {
    expenseByCategory[tx.kategori] = (expenseByCategory[tx.kategori] || 0) + Number(tx.nominal);
    expenseThisMonth += Number(tx.nominal);
  });
  return { saldoPerAkun, liquidTotal, nonLiquidTotal, totalAssets, totalIncome, totalExpense, activeTarget, progress, expenseByCategory, expenseThisMonth };
}

function finFormatRp(n) {
  n = Number(n) || 0;
  return 'Rp ' + n.toLocaleString('id-ID', { maximumFractionDigits: 0 });
}

function finCatColor(nama) {
  const k = finData.kategori.find(k => k.nama === nama);
  return (k && k.warna) || '#6c7a71';
}

async function loadFinance() {
  const container = document.getElementById('finance-page');
  const hadCache = finLoadFromCache();

  if (hadCache) {
    // 1. Tampilkan cache dulu, instan, tanpa mengunci layar
    renderFinanceAll();
  } else if (container) {
    container.classList.add('opacity-50', 'pointer-events-none');
  }

  // 2. Refresh di belakang layar
  await finLoadData();
  if (container) container.classList.remove('opacity-50', 'pointer-events-none');
  renderFinanceAll();
}

/* ---------- Tampilan baru Keuangan: state UI (tidak mengubah data/logika server) ---------- */
let finTxFilter = 'all', finTxSearch = '', finTxLimit = 15;
let finCatPeriod = 'month', finCatType = 'Expense';
let finTrendMode = 'cashflow', finAccFilter = 'all';
let finTrendChart = null;
let finExtra = null;
let finFrequent = [];

function finLocale() { return currentLang === 'en' ? 'en-US' : 'id-ID'; }
function finDate(tx) { const d = new Date(tx.tanggal); return isNaN(d) ? null : d; }
function finDayKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function finShortRp(n) {
  n = Number(n) || 0;
  const a = Math.abs(n), sign = n < 0 ? '-' : '', idn = currentLang !== 'en';
  const fmt = (v) => v.toFixed(1).replace(/\.0$/, '').replace('.', idn ? ',' : '.');
  if (a >= 1e9) return sign + fmt(a / 1e9) + (idn ? ' M' : 'B');
  if (a >= 1e6) return sign + fmt(a / 1e6) + (idn ? ' jt' : 'M');
  if (a >= 1e3) return sign + Math.round(a / 1e3) + (idn ? ' rb' : 'K');
  return sign + Math.round(a);
}
function finCatEmoji(nama, tipe) {
  const s = (nama || '').toLowerCase();
  const map = [
    [/makan|food|kuliner|minum|kopi|coffee|resto|drink/, '🍜'], [/transport|bensin|ojek|bbm|parkir|fuel|ride/, '🛵'],
    [/belanja|shop|market|grocer/, '🛍️'], [/tagihan|listrik|utilit|bill|internet|pulsa|wifi|air /, '💡'],
    [/hibur|game|nonton|movie|fun|entertain/, '🎮'], [/sehat|health|obat|dokter|medis/, '💊'],
    [/didik|sekolah|kuliah|edu|buku/, '📚'], [/gaji|salary|upah/, '💵'], [/bonus|hadiah|gift/, '🎁'],
    [/invest|saham|reksa|dividen|bunga/, '📈'], [/rumah|sewa|kos|kontrak|home|rent/, '🏠'],
    [/donasi|sedekah|zakat|infaq|charity/, '🤲'], [/lain|other/, '📦']
  ];
  for (const [re, e] of map) if (re.test(s)) return e;
  return tipe === 'Income' ? '💰' : '🧾';
}
function finAccEmoji(nama, jenis) {
  const s = (nama || '').toLowerCase();
  const map = [
    [/cash|tunai|kas|dompet|wallet fisik/, '💵'], [/dana|ovo|gopay|shopee|linkaja|e-?wallet|jenius/, '📱'],
    [/bank|bca|bri|bni|mandiri|rekening|tabungan|cimb|btn|bsi|permata/, '🏦'], [/emas|gold|antam/, '🪙'],
    [/saham|reksa|invest|crypto|kripto|btc|obligasi|sbn|stock|fund/, '📈'], [/properti|tanah|rumah|property|house/, '🏠'],
    [/kendaraan|motor|mobil|vehicle|car/, '🚗']
  ];
  for (const [re, e] of map) if (re.test(s)) return e;
  return jenis === 'Liquid' ? '💰' : '💎';
}

// Hitungan tambahan untuk chart/insight (murni turunan dari finData, tidak menyentuh server)
function finComputeExtra() {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth();
  const rows = finData.transaksi.map(tx => ({ tx, d: finDate(tx), n: Number(tx.nominal) || 0 })).filter(r => r.d);
  const pm = new Date(y, m - 1, 1);
  let incomeMonth = 0, expenseMonth = 0, incomePrev = 0, expensePrev = 0, biggest = null;
  const daily = {};
  rows.forEach(({ tx, d, n }) => {
    if (d.getFullYear() === y && d.getMonth() === m) {
      if (tx.tipe === 'Income') incomeMonth += n;
      else { expenseMonth += n; daily[d.getDate()] = (daily[d.getDate()] || 0) + n; if (!biggest || n > biggest.n) biggest = { tx, n }; }
    } else if (d.getFullYear() === pm.getFullYear() && d.getMonth() === pm.getMonth()) {
      if (tx.tipe === 'Income') incomePrev += n; else expensePrev += n;
    }
  });
  const dayOfMonth = now.getDate(), dim = new Date(y, m + 1, 0).getDate();
  const avgDaily = dayOfMonth ? expenseMonth / dayOfMonth : 0;
  const projected = avgDaily * dim;
  const savingsRate = incomeMonth > 0 ? (incomeMonth - expenseMonth) / incomeMonth * 100 : null;
  const vsPrev = expensePrev > 0 ? (expenseMonth - expensePrev) / expensePrev * 100 : null;

  const months = [];
  for (let i = 5; i >= 0; i--) {
    const dt = new Date(y, m - i, 1);
    months.push({ y: dt.getFullYear(), m: dt.getMonth(), label: dt.toLocaleDateString(finLocale(), { month: 'short' }), inc: 0, exp: 0, bal: 0 });
  }
  const firstStart = new Date(months[0].y, months[0].m, 1);
  let before = 0;
  rows.forEach(({ tx, d, n }) => {
    const signed = tx.tipe === 'Income' ? n : -n;
    if (d < firstStart) { before += signed; return; }
    const slot = months.find(s => s.y === d.getFullYear() && s.m === d.getMonth());
    if (slot) { if (tx.tipe === 'Income') slot.inc += n; else slot.exp += n; }
  });
  let run = before;
  months.forEach(s => { run += s.inc - s.exp; s.bal = run; });

  const days = new Set(rows.map(r => finDayKey(r.d)));
  const todayLogged = days.has(finDayKey(new Date()));
  let streak = 0;
  const cur = new Date();
  if (!todayLogged) cur.setDate(cur.getDate() - 1);
  while (days.has(finDayKey(cur))) { streak++; cur.setDate(cur.getDate() - 1); }

  return { incomeMonth, expenseMonth, incomePrev, expensePrev, biggest, daily, dayOfMonth, dim, avgDaily, projected, savingsRate, vsPrev, months, streak, todayLogged };
}

function renderFinanceAll() {
  if (!finData) return;
  renderFinanceDashboard();
  renderFinanceTxList();
  renderFinanceTargetSwitcher();
  renderFinanceExtras();
  finSyncPills();
}

function renderFinanceDashboard() {
  const s = finComputeSummary();
  const x = finExtra = finComputeExtra();
  document.getElementById('fin-total-assets').textContent = finFormatRp(s.totalAssets);
  document.getElementById('fin-liquid-total').textContent = finFormatRp(s.liquidTotal);
  document.getElementById('fin-nonliquid-total').textContent = finFormatRp(s.nonLiquidTotal);
  document.getElementById('fin-expense-total').textContent = finFormatRp(s.expenseThisMonth);
  const incEl = document.getElementById('fin-income-total');
  if (incEl) incEl.textContent = finFormatRp(x.incomeMonth);
  const ml = document.getElementById('fin-month-label');
  if (ml) ml.textContent = new Date().toLocaleDateString(finLocale(), { month: 'short', year: 'numeric' });

  const target = s.activeTarget;
  document.getElementById('fin-target-nominal').textContent = target ? finFormatRp(target.nominalTarget) : t('fin_no_target');
  const progress = Math.max(0, Math.min(100, s.progress || 0));
  document.getElementById('fin-progress-percent').textContent = Math.round(progress) + '%';
  const circumference = 339.3;
  const offset = circumference - (progress / 100) * circumference;
  document.getElementById('fin-progress-ring').setAttribute('stroke-dashoffset', offset);

  // info sisa target + perkiraan waktu tercapai
  const metaEl = document.getElementById('fin-target-meta');
  if (metaEl) {
    metaEl.textContent = '';
    if (target && Number(target.nominalTarget) > 0) {
      const remain = Number(target.nominalTarget) - s.totalAssets;
      if (remain <= 0) metaEl.textContent = t('fx_target_done');
      else {
        let txt = t('fx_target_remaining').replace('{amount}', finFormatRp(remain));
        const net3 = x.months.slice(-3).reduce((a, mo) => a + (mo.inc - mo.exp), 0) / 3;
        if (net3 > 0) txt += ' · ' + t('fx_target_eta').replace('{n}', Math.ceil(remain / net3));
        metaEl.textContent = txt;
      }
    }
  }

  // Doughnut chart per kategori (id canvas & legend tetap sama)
  renderFinanceCategoryChart();
}

function renderFinanceCategoryChart() {
  const canvas = document.getElementById('fin-expense-pie');
  const legend = document.getElementById('fin-pie-legend');
  const center = document.getElementById('fin-pie-center');
  if (!canvas || !legend || !finData) return;
  const now = new Date();
  let from = null, to = null;
  if (finCatPeriod === 'month') from = new Date(now.getFullYear(), now.getMonth(), 1);
  else if (finCatPeriod === 'prev') { from = new Date(now.getFullYear(), now.getMonth() - 1, 1); to = new Date(now.getFullYear(), now.getMonth(), 1); }
  else if (finCatPeriod === '3m') from = new Date(now.getFullYear(), now.getMonth() - 2, 1);
  const sums = {}; let total = 0;
  finData.transaksi.forEach(tx => {
    if (tx.tipe !== finCatType) return;
    const d = finDate(tx); if (!d) return;
    if (from && d < from) return;
    if (to && d >= to) return;
    const n = Number(tx.nominal) || 0;
    sums[tx.kategori] = (sums[tx.kategori] || 0) + n; total += n;
  });
  const entries = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  if (finPieChart) { finPieChart.destroy(); finPieChart = null; }
  if (!entries.length) {
    if (center) center.innerHTML = '';
    legend.innerHTML = `<p class="fx-muted fx-xs" style="text-align:center">${t(finCatType === 'Income' ? 'fx_no_income_period' : (finCatPeriod === 'month' ? 'fin_no_expense_this_month' : 'fx_no_expense_period'))}</p>`;
    return;
  }
  const labels = entries.map(e => e[0]), values = entries.map(e => e[1]);
  const colors = labels.map(l => finCatColor(l));
  if (typeof Chart !== 'undefined') {
    finPieChart = new Chart(canvas.getContext('2d'), {
      type: 'doughnut',
      data: { labels, datasets: [{ data: values, backgroundColor: colors, borderWidth: 3, borderColor: '#ffffff', hoverOffset: 4 }] },
      options: {
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ' ' + c.label + ': ' + finFormatRp(c.parsed) } } },
        cutout: '68%', maintainAspectRatio: false
      }
    });
  }
  if (center) center.innerHTML = `<span class="a tabular-nums">${finShortRp(total)}</span><span class="b">${t(finCatType === 'Income' ? 'fin_tx_type_income' : 'fin_tx_type_expense')}</span>`;
  const top = entries.slice(0, 6);
  const restSum = entries.slice(6).reduce((a, e) => a + e[1], 0);
  const rowsHtml = top.map(([l, v]) => {
    const pct = Math.round(v / total * 100);
    return `<div class="fx-leg-row">
      <div class="r1"><span class="n"><i class="fx-dot" style="--c:${finCatColor(l)}"></i><span class="t">${finCatEmoji(l, finCatType)} ${escHtml(l)}</span></span><span class="tabular-nums">${pct}%</span></div>
      <div class="fx-bar"><i style="--c:${finCatColor(l)};width:${pct}%"></i></div>
      <div class="r2"><span class="tabular-nums">${finFormatRp(v)}</span></div>
    </div>`;
  });
  if (restSum > 0) {
    const pct = Math.round(restSum / total * 100);
    rowsHtml.push(`<div class="fx-leg-row"><div class="r1"><span class="n"><i class="fx-dot" style="--c:#94A3B8"></i><span class="t">${t('fx_others')} (${entries.length - 6})</span></span><span class="tabular-nums">${pct}%</span></div><div class="fx-bar"><i style="--c:#94A3B8;width:${pct}%"></i></div><div class="r2"><span class="tabular-nums">${finFormatRp(restSum)}</span></div></div>`);
  }
  legend.innerHTML = rowsHtml.join('');
}

function renderFinanceTargetSwitcher() {
  const sel = document.getElementById('fin-target-switcher');
  if (finData.target.length === 0) {
    sel.innerHTML = `<option>${t('fin_no_target')}</option>`;
    sel.onchange = null;
    renderFinanceTargetList();
    return;
  }
  sel.innerHTML = finData.target.map(tg =>
    `<option value="${tg.id}" ${tg.status === 'Aktif' ? 'selected' : ''}>${escHtml(tg.nama)}</option>`
  ).join('');
  sel.onchange = () => finActivateTarget(sel.value);
  renderFinanceTargetList();
}

// Jadikan target aktif (logika sama dengan switcher asli: update lokal dulu, lalu simpan ke server)
async function finActivateTarget(id) {
  finData.target.forEach(tg => tg.status = (tg.id === id ? 'Aktif' : 'Non-Aktif'));
  renderFinanceDashboard();
  renderFinanceTargetList();
  const sel = document.getElementById('fin-target-switcher');
  if (sel) sel.value = id;
  try {
    await apiCall('setActiveFinanceTarget', { username: currentUser.username, id });
  } catch (e) {
    showToast(t('fin_toast_fail_active_target'), 'error');
  }
}

function renderFinanceTargetList() {
  const box = document.getElementById('fin-target-list');
  if (!box || !finData) return;
  if (finData.target.length < 2) { box.innerHTML = ''; return; }
  const total = finComputeSummary().totalAssets;
  box.innerHTML = `<p class="fx-sub">${t('fx_all_targets')}</p>` + finData.target.map(tg => {
    const goal = Number(tg.nominalTarget) || 0;
    const pct = goal > 0 ? Math.max(0, Math.min(100, total / goal * 100)) : 0;
    return `<div class="fx-tg-row ${tg.status === 'Aktif' ? 'on' : ''}" onclick="finActivateTarget('${tg.id}')">
      <div class="r1"><span class="truncate">🎯 ${escHtml(tg.nama)}</span><span class="tabular-nums">${Math.round(pct)}%</span></div>
      <div class="fx-bar"><i style="--c:#00D084;width:${pct}%"></i></div>
      <div class="r2"><span class="tabular-nums">${finFormatRp(goal)}</span>${tg.status === 'Aktif' ? `<span>${t('fin_active_badge')}</span>` : ''}</div>
    </div>`;
  }).join('');
}

function finDayLabel(d) {
  const today = new Date(), y = new Date(); y.setDate(y.getDate() - 1);
  if (finDayKey(d) === finDayKey(today)) return t('fx_today');
  if (finDayKey(d) === finDayKey(y)) return t('fx_yesterday');
  return d.toLocaleDateString(finLocale(), { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
}

function renderFinanceTxList() {
  const container = document.getElementById('fin-tx-list');
  const empty = document.getElementById('fin-tx-empty');
  const more = document.getElementById('fin-tx-more');
  const countEl = document.getElementById('fin-tx-count');
  const q = (finTxSearch || '').trim().toLowerCase();
  let rows = [...finData.transaksi];
  if (finTxFilter !== 'all') rows = rows.filter(tx => tx.tipe === (finTxFilter === 'income' ? 'Income' : 'Expense'));
  if (q) rows = rows.filter(tx => [tx.deskripsi, tx.kategori, tx.akun].some(v => (v || '').toLowerCase().includes(q)));
  rows.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
  const shown = rows.slice(0, finTxLimit);
  if (countEl) countEl.textContent = rows.length ? t('fx_tx_count').replace('{n}', rows.length) : '';
  if (shown.length === 0) {
    container.innerHTML = '';
    empty.classList.remove('hidden');
    if (more) more.classList.add('hidden');
    return;
  }
  empty.classList.add('hidden');
  if (more) more.classList.toggle('hidden', rows.length <= shown.length);

  // kelompokkan per hari
  const groups = [];
  shown.forEach(tx => {
    const d = finDate(tx);
    const key = d ? finDayKey(d) : 'x';
    let g = groups[groups.length - 1];
    if (!g || g.key !== key) { g = { key, d, items: [], net: 0 }; groups.push(g); }
    g.items.push(tx);
    g.net += (tx.tipe === 'Income' ? 1 : -1) * (Number(tx.nominal) || 0);
  });
  container.innerHTML = groups.map(g => `
    <div class="fx-day"><span>${g.d ? finDayLabel(g.d) : '-'}</span><span class="tabular-nums">${g.net >= 0 ? '+' : '-'} ${finShortRp(Math.abs(g.net))}</span></div>
    ${g.items.map(tx => {
      const inc = tx.tipe === 'Income';
      return `<div class="fx-tx" onclick="openFinanceTxModal('${tx.id}')">
        <div class="flex items-center gap-3 min-w-0">
          <div class="fx-ic" style="--c:${finCatColor(tx.kategori)}"><span>${finCatEmoji(tx.kategori, tx.tipe)}</span></div>
          <div class="min-w-0">
            <p class="fx-tx-t truncate">${escHtml(tx.deskripsi || tx.kategori)}</p>
            <p class="fx-tx-s truncate">${escHtml(tx.kategori)} · ${escHtml(tx.akun)}</p>
          </div>
        </div>
        <p class="fx-amt ${inc ? 'in' : 'out'} tabular-nums">${inc ? '+' : '-'} ${finFormatRp(tx.nominal)}</p>
      </div>`;
    }).join('')}
  `).join('');
}


function finSyncPills() {
  const st = { trend: finTrendMode, catType: finCatType, catPeriod: finCatPeriod, acc: finAccFilter, tx: finTxFilter };
  document.querySelectorAll('#tab-finance [data-pill]').forEach(el => {
    const [g, v] = el.getAttribute('data-pill').split(':');
    el.classList.toggle('on', st[g] === v);
  });
}

// Bagian tambahan: streak, insight, template, tren, akun, banner starter
function renderFinanceExtras() {
  if (!finData || !finExtra) return;
  renderFinanceStreak();
  renderFinanceInsights();
  renderFinanceTemplates();
  renderFinanceTrend();
  renderFinanceAccounts();
  const banner = document.getElementById('fin-starter-banner');
  if (banner) banner.classList.toggle('hidden', !(finData.akun.length === 0 || finData.kategori.length === 0));
}

function renderFinanceStreak() {
  const x = finExtra;
  const tt = document.getElementById('fin-streak-title'), ss = document.getElementById('fin-streak-sub');
  if (!tt || !ss) return;
  tt.textContent = x.streak > 0 ? t('fx_streak_title').replace('{n}', x.streak) : t('fx_streak_zero');
  ss.textContent = x.todayLogged ? t('fx_streak_today_done') : t('fx_streak_today_todo');
}

function renderFinanceInsights() {
  const box = document.getElementById('fin-insights');
  if (!box) return;
  const x = finExtra;
  const sr = x.savingsRate;
  const srTxt = sr === null ? '—' : Math.round(sr) + '%';
  const srCls = sr === null ? '' : (sr >= 10 ? 'fx-good' : (sr < 0 ? 'fx-bad' : ''));
  const net = x.incomeMonth - x.expenseMonth;
  let vsTxt = '—', vsCls = '';
  if (x.vsPrev !== null) { vsTxt = (x.vsPrev > 0 ? '▲ +' : (x.vsPrev < 0 ? '▼ ' : '')) + Math.round(x.vsPrev) + '%'; vsCls = x.vsPrev > 0 ? 'fx-bad' : 'fx-good'; }
  const big = x.biggest;
  const card = (e, label, val, sub, cls) => `<div class="fx-ins"><div class="top"><span class="e">${e}</span><span>${label}</span></div><p class="val tabular-nums ${cls || ''}">${val}</p>${sub ? `<p class="sub">${sub}</p>` : ''}</div>`;
  box.innerHTML = [
    card('🐷', t('fx_insight_savings'), srTxt, sr === null ? t('fx_insight_no_income') : (t('fx_insight_net') + ': ' + (net >= 0 ? '+' : '-') + ' ' + finShortRp(Math.abs(net))), srCls),
    card('📆', t('fx_insight_avg_daily'), finFormatRp(x.avgDaily), t('fx_insight_projection') + ': ' + finShortRp(x.projected)),
    card('📊', t('fx_insight_vs_prev'), vsTxt, t('fx_insight_prev_exp') + ': ' + finShortRp(x.expensePrev), vsCls),
    card('🔥', t('fx_insight_biggest'), big ? finFormatRp(big.n) : '—', big ? escHtml(big.tx.deskripsi || big.tx.kategori) : '')
  ].join('');
}

function renderFinanceTrend() {
  const canvas = document.getElementById('fin-trend-chart');
  const noteEl = document.getElementById('fin-trend-note');
  if (!canvas || !finExtra) return;
  const x = finExtra;
  if (finTrendChart) { finTrendChart.destroy(); finTrendChart = null; }
  if (noteEl) noteEl.textContent = t('fx_trend_note_' + finTrendMode);
  if (typeof Chart === 'undefined') return;
  const tick = '#64748B', grid = 'rgba(100,116,139,.16)';
  let data, type = 'bar';
  if (finTrendMode === 'cashflow') {
    data = { labels: x.months.map(s => s.label), datasets: [
      { label: t('fin_tx_type_income'), data: x.months.map(s => s.inc), backgroundColor: '#00D084', borderRadius: 8, maxBarThickness: 22 },
      { label: t('fin_tx_type_expense'), data: x.months.map(s => s.exp), backgroundColor: '#FF6584', borderRadius: 8, maxBarThickness: 22 }
    ] };
  } else if (finTrendMode === 'balance') {
    type = 'line';
    data = { labels: x.months.map(s => s.label), datasets: [{
      label: t('fin_total_assets'), data: x.months.map(s => s.bal), borderColor: '#6366F1', backgroundColor: 'rgba(99,102,241,.16)',
      fill: true, tension: .35, borderWidth: 3, pointRadius: 4, pointBackgroundColor: '#6366F1', pointBorderColor: '#fff', pointBorderWidth: 2
    }] };
  } else {
    const days = []; for (let i = 1; i <= x.dayOfMonth; i++) days.push(i);
    data = { labels: days, datasets: [{
      label: t('fin_tx_type_expense'), data: days.map(i => x.daily[i] || 0), backgroundColor: '#FFB800', borderRadius: 6, maxBarThickness: 16
    }] };
  }
  finTrendChart = new Chart(canvas.getContext('2d'), {
    type, data,
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: finTrendMode === 'cashflow', labels: { color: tick, usePointStyle: true, boxWidth: 8, font: { size: 11, weight: '700' } } },
        tooltip: { callbacks: { label: c => ' ' + (c.dataset.label ? c.dataset.label + ': ' : '') + finFormatRp(c.parsed.y) } }
      },
      scales: {
        x: { ticks: { color: tick, font: { size: 10, weight: '600' }, maxRotation: 0, autoSkip: true }, grid: { display: false }, border: { display: false } },
        y: { beginAtZero: finTrendMode !== 'balance', ticks: { color: tick, font: { size: 10, weight: '600' }, callback: v => finShortRp(v) }, grid: { color: grid }, border: { display: false } }
      }
    }
  });
}

function renderFinanceAccounts() {
  const grid = document.getElementById('fin-account-grid');
  if (!grid || !finData) return;
  const s = finComputeSummary();
  const allAcc = finData.akun;
  const posTotal = allAcc.reduce((a, ac) => a + Math.max(0, s.saldoPerAkun[ac.nama] || 0), 0);
  // bar alokasi Liquid vs Non-Liquid
  const wrap = document.getElementById('fin-alloc-wrap'), bar = document.getElementById('fin-alloc'), leg = document.getElementById('fin-alloc-leg');
  const liq = Math.max(0, s.liquidTotal), non = Math.max(0, s.nonLiquidTotal), sum = liq + non;
  if (wrap) wrap.classList.toggle('hidden', sum <= 0);
  if (sum > 0 && bar && leg) {
    const lp = Math.round(liq / sum * 100), np = 100 - lp;
    bar.innerHTML = `<i style="width:${lp}%;background:#00D084"></i><i style="width:${np}%;background:#6366F1"></i>`;
    leg.innerHTML = `<span><i class="fx-dot" style="--c:#00D084"></i>${t('fin_type_liquid')} ${lp}%</span><span><i class="fx-dot" style="--c:#6366F1"></i>${t('fin_type_nonliquid')} ${np}%</span>`;
  }
  const list = allAcc.filter(a => finAccFilter === 'all' || (finAccFilter === 'liquid' ? a.jenisAset === 'Liquid' : a.jenisAset !== 'Liquid'));
  if (!list.length) {
    grid.innerHTML = `<div class="fx-empty" style="grid-column:1/-1;padding:14px 8px"><p>${t('fx_acc_empty')}</p></div>`;
    return;
  }
  grid.innerHTML = list.map(a => {
    const saldo = s.saldoPerAkun[a.nama] || 0;
    const pct = posTotal > 0 ? Math.max(0, Math.round(saldo / posTotal * 100)) : 0;
    const liquid = a.jenisAset === 'Liquid';
    const col = liquid ? '#00D084' : '#6366F1';
    return `<div class="fx-acc">
      <div class="hd"><span class="em" style="--bg:${liquid ? '#ECFDF5' : '#EEF2FF'}">${finAccEmoji(a.nama, a.jenisAset)}</span>
        <div class="min-w-0"><p class="nm">${escHtml(a.nama)}</p><span class="jn">${liquid ? t('fin_type_liquid') : t('fin_type_nonliquid')}</span></div></div>
      <div><p class="sd tabular-nums ${saldo < 0 ? 'neg' : ''}">${finFormatRp(saldo)}</p>
        <div class="fx-bar"><i style="--c:${col};width:${pct}%"></i></div>
        <div class="pc"><span>${pct}%</span></div></div>
    </div>`;
  }).join('');
}


/* ---------- Modal: Transaksi ---------- */
function setFinTxType(type) {
  finTxType = type;
  document.getElementById('fin-tx-type-expense').classList.toggle('active-toggle', type === 'Expense');
  document.getElementById('fin-tx-type-income').classList.toggle('active-toggle', type === 'Income');
  const ic = document.getElementById('fin-tx-type-ic');
  if (ic) { ic.textContent = type === 'Income' ? '📈' : '📉'; ic.classList.toggle('inc', type === 'Income'); }
  finPopulateKategoriSelect(type);
}

function finPopulateKategoriSelect(type) {
  const sel = document.getElementById('fin-tx-kategori');
  const opts = finData.kategori.filter(k => k.tipe === type);
  sel.innerHTML = opts.map(k => `<option value="${escHtml(k.nama)}">${escHtml(k.nama)}</option>`).join('')
    || `<option value="">${t('fin_no_kategori')}</option>`;
}

function finPopulateAkunSelect() {
  const sel = document.getElementById('fin-tx-akun');
  sel.innerHTML = finData.akun.map(a => `<option value="${escHtml(a.nama)}">${escHtml(a.nama)} (${a.jenisAset})</option>`).join('')
    || `<option value="">${t('fin_no_akun')}</option>`;
}

function openFinanceTxModal(id, presetType) {
  document.getElementById('fin-tx-id').value = id || '';
  document.getElementById('fin-tx-delete-btn').classList.toggle('hidden', !id);
  finPopulateAkunSelect();
  const titleEl = document.getElementById('fin-tx-modal-title');
  if (titleEl) {
    const k = id ? 'fx_tx_edit_title' : 'fin_tx_modal_title';
    titleEl.setAttribute('data-i18n', k);
    titleEl.textContent = t(k);
  }

  if (id) {
    const tx = finData.transaksi.find(x => x.id === id);
    if (tx) {
      setFinTxType(tx.tipe);
      document.getElementById('fin-tx-tanggal').value = (tx.tanggal || '').slice(0, 10);
      document.getElementById('fin-tx-deskripsi').value = tx.deskripsi || '';
      document.getElementById('fin-tx-nominal').value = tx.nominal;
      document.getElementById('fin-tx-kategori').value = tx.kategori;
      document.getElementById('fin-tx-akun').value = tx.akun;
    }
  } else {
    setFinTxType(presetType === 'Income' ? 'Income' : 'Expense');
    document.getElementById('fin-tx-tanggal').value = new Date().toISOString().slice(0, 10);
    document.getElementById('fin-tx-deskripsi').value = '';
    document.getElementById('fin-tx-nominal').value = '';
  }
  finUpdateNominalPreview();
  document.getElementById('finance-tx-modal').classList.remove('hidden');
}




/* ---------- Modal: Master Data (Target / Kategori / Akun) ---------- */





// Target CRUD

// Kategori CRUD

// Akun CRUD

/* ---------- Keuangan: template, analisis, & helper tampilan baru ---------- */
// Template transaksi cepat (hanya mengisi form; tersimpan lewat saveFinanceTx yang asli)
const FIN_QUICK = [
  { ico: '☕', n: ['Kopi', 'Coffee'], tipe: 'Expense', kw: ['makan', 'food', 'minum', 'kopi', 'drink'] },
  { ico: '🍜', n: ['Makan Siang', 'Lunch'], tipe: 'Expense', kw: ['makan', 'food', 'resto'] },
  { ico: '🛵', n: ['Bensin / Ojek', 'Fuel / Ride'], tipe: 'Expense', kw: ['transport', 'bensin', 'ojek', 'fuel'] },
  { ico: '🛒', n: ['Belanja Bulanan', 'Groceries'], tipe: 'Expense', kw: ['belanja', 'shop', 'market'] },
  { ico: '💡', n: ['Listrik & Air', 'Electricity & Water'], tipe: 'Expense', kw: ['tagihan', 'listrik', 'bill', 'utilit'] },
  { ico: '📶', n: ['Pulsa & Internet', 'Phone & Internet'], tipe: 'Expense', kw: ['tagihan', 'pulsa', 'internet', 'bill'] },
  { ico: '💵', n: ['Gaji', 'Salary'], tipe: 'Income', kw: ['gaji', 'salary'] },
  { ico: '🎁', n: ['Bonus', 'Bonus'], tipe: 'Income', kw: ['bonus', 'hadiah', 'gift'] }
];

// Paket template awal (dipasang lewat endpoint simpan yang sudah ada)

function finLangIdx() { return currentLang === 'en' ? 1 : 0; }

function renderFinanceTemplates() {
  const wrap = document.getElementById('fin-quick-templates');
  if (!wrap || !finData) return;
  const li = finLangIdx();
  wrap.innerHTML = FIN_QUICK.map((q, i) =>
    `<button type="button" class="fx-chip ${q.tipe === 'Income' ? 'inc' : 'exp'}" onclick="finApplyQuick(${i})"><span>${q.ico}</span>${escHtml(q.n[li])}</button>`
  ).join('');

  // Template "Sering Dicatat": diturunkan dari transaksi yang berulang
  const map = {};
  finData.transaksi.forEach(tx => {
    const key = [tx.tipe, tx.deskripsi || '', tx.kategori, tx.akun].join('|');
    const m = map[key] || (map[key] = { tx, count: 0, last: 0 });
    m.count++;
    const d = finDate(tx), ts = d ? d.getTime() : 0;
    if (ts >= m.last) { m.last = ts; m.tx = tx; }
  });
  finFrequent = Object.values(map).filter(m => m.count >= 2 && m.tx.deskripsi).sort((a, b) => b.count - a.count || b.last - a.last).slice(0, 6);
  const fw = document.getElementById('fin-frequent-wrap'), fl = document.getElementById('fin-frequent');
  if (fw && fl) {
    fw.classList.toggle('hidden', finFrequent.length === 0);
    fl.innerHTML = finFrequent.map((m, i) => {
      const inc = m.tx.tipe === 'Income';
      return `<button type="button" class="fx-chip ${inc ? 'inc' : 'exp'}" onclick="finApplyFrequent(${i})"><span>${finCatEmoji(m.tx.kategori, m.tx.tipe)}</span>${escHtml(m.tx.deskripsi)} · ${finShortRp(m.tx.nominal)}</button>`;
    }).join('');
  }
}

function finApplyQuick(i) {
  const q = FIN_QUICK[i];
  if (!q || !finData) return;
  const cats = finData.kategori.filter(k => k.tipe === q.tipe);
  if (!cats.length || !finData.akun.length) { showToast(t('fx_tpl_need_master'), 'error'); return; }
  openFinanceTxModal('', q.tipe);
  document.getElementById('fin-tx-deskripsi').value = q.n[finLangIdx()];
  const match = cats.find(k => q.kw.some(w => (k.nama || '').toLowerCase().includes(w))) || cats[0];
  document.getElementById('fin-tx-kategori').value = match.nama;
  const acc = finData.akun.find(a => a.jenisAset === 'Liquid') || finData.akun[0];
  document.getElementById('fin-tx-akun').value = acc.nama;
  const nom = document.getElementById('fin-tx-nominal');
  if (nom) nom.focus();
}

function finApplyFrequent(i) {
  const m = finFrequent[i];
  if (!m) return;
  const tx = m.tx;
  openFinanceTxModal('', tx.tipe);
  document.getElementById('fin-tx-deskripsi').value = tx.deskripsi || '';
  document.getElementById('fin-tx-nominal').value = tx.nominal;
  document.getElementById('fin-tx-kategori').value = tx.kategori;
  document.getElementById('fin-tx-akun').value = tx.akun;
  finUpdateNominalPreview();
}

function finUpdateNominalPreview() {
  const el = document.getElementById('fin-tx-nominal'), p = document.getElementById('fin-tx-nominal-preview');
  if (!el || !p) return;
  const v = Number(el.value) || 0;
  p.textContent = v > 0 ? '≈ ' + finFormatRp(v) : '';
}

/* ---------- Pasang template starter (memakai endpoint simpan yang sudah ada) ---------- */


// Chip template di dalam modal Kelola (mengisi form saja, belum menyimpan)


/* ---------- Modal Analisis Keuangan ---------- */


// ======= STARTUP =======
(function () {
  // Simpan thread chat yang terakhir dibuka (untuk dipulihkan saat refresh)
  const _oc = window.openChatThread, _og = window.openGroupThread, _bk = window.backToChatList;
  const lcKey = () => 'pesaner_last_chat_' + (currentUser && currentUser.username);
  window.openChatThread = function (u, n) { try { localStorage.setItem(lcKey(), JSON.stringify({ type: 'user', key: u, name: n, t: Date.now() })); } catch (e) {} return _oc.apply(this, arguments); };
  window.openGroupThread = function (g, n) { try { localStorage.setItem(lcKey(), JSON.stringify({ type: 'group', key: g, name: n, t: Date.now() })); } catch (e) {} return _og.apply(this, arguments); };
  window.backToChatList = function () { try { localStorage.removeItem(lcKey()); } catch (e) {} return _bk.apply(this, arguments); };

  // Pulihkan sesi segera setelah DOM siap (tanpa menunggu semua gambar/CDN selesai dimuat seperti window.onload)
  function boot() {
    const saved = localStorage.getItem('pesaner_user');
    if (saved) {
      try { currentUser = JSON.parse(saved); } catch (e) { currentUser = null; localStorage.removeItem('pesaner_user'); }
      if (currentUser) initApp(); else document.documentElement.classList.remove('has-session');
    }
    const pw = document.getElementById('login-password');
    if (pw) pw.addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 0));
  else setTimeout(boot, 0);

  // Segarkan badge/notifikasi begitu aplikasi kembali terlihat atau dipulihkan dari cache browser
  document.addEventListener('visibilitychange', () => { if (!document.hidden && currentUser && typeof updateChatBadge === 'function') updateChatBadge(); });
  window.addEventListener('pageshow', e => { if (e.persisted && currentUser && typeof updateChatBadge === 'function') updateChatBadge(); });
})();

// ======= LINK ?chat=username & TOMBOL TELEPON =======
try {
  const c = new URLSearchParams(location.search).get('chat');
  if (c) { sessionStorage.setItem('pn_pending_chat', c.replace(/^@/, '').toLowerCase()); history.replaceState(null, '', location.pathname); }
} catch (e) {}
function openPendingChat() {
  let to = '';
  try { to = sessionStorage.getItem('pn_pending_chat') || ''; } catch (e) {}
  if (!to || !currentUser) return;
  try { sessionStorage.removeItem('pn_pending_chat'); } catch (e) {}
  // jeda agar tidak tertimpa pemulihan chat terakhir
  if (to !== currentUser.username) setTimeout(() => openChatThreadByUsername(to), 600);
}
function callFromChat(video) {
  const to = activeChatUsername;
  if (!to) return;
  try { sessionStorage.setItem('andu_dial', JSON.stringify({ to, video, t: Date.now() })); } catch (e) {}
  if (PESANER_EMBED) pesanerPostToOS({ type: 'call', username: to });
  else location.href = '/telepon/?call=' + encodeURIComponent(to);
}
function shareMyChatLink() {
  const url = location.origin + '/apps/pesaner/?chat=' + encodeURIComponent(currentUser.username);
  const text = 'Chat saya di sini ya: ' + url;
  const copy = () => navigator.clipboard.writeText(text).then(() => showToast('Link disalin, tinggal tempel ke teman'), () => prompt('Salin link ini:', url));
  if (navigator.share) navigator.share({ text }).catch(e => { if (e.name !== 'AbortError') copy(); });
  else copy();
}
