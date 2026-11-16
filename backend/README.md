# Pasang backend (Google Apps Script)

Mengikuti pola Todipener (Spreadsheet ID + Drive Folder ID di bagian atas `Code.gs`), dengan perbedaan: rahasia dibuat otomatis dan tidak ada sandi bawaan.

1. **Spreadsheet**: buat spreadsheet baru bernama `ANDU Marketplace Database`. Salin ID dari URL (`/d/<ID>/edit`).
2. **Folder Drive**: buat folder `ANDU Marketplace Files`. Salin ID dari URL (`/folders/<ID>`).
3. **Apps Script**: buka script.google.com ▸ Proyek baru ▸ tempel seluruh isi `Code.gs`.
   Ubah dua baris di atas:
   ```js
   const SPREADSHEET_ID  = "ID_SPREADSHEET_ANDA";
   const DRIVE_FOLDER_ID = "ID_FOLDER_ANDA";
   ```
4. Jalankan fungsi **`setupAwal()`** (pilih dari dropdown ▸ Run, izinkan akses). Fungsi ini membuat sheet `Users`, `Products`, `Orders`, `Messages`, `Log`, membuat `TOKEN_SECRET` dan `PEPPER` acak di *Script properties*, dan membuat akun **superadmin `andu`**.
   Buka **Executions ▸ Log**: sandi superadmin dicetak **satu kali** di sana. Catat, masuk, lalu ganti lewat `setSandiSuperadmin()` (isi `sandiBaru` dulu).
5. (Opsional) Edit lalu jalankan `setInfoPembayaran()` agar instruksi pembayaran sesuai rekening Anda.
6. **Deploy ▸ New deployment ▸ Web app**: *Execute as: Me*, *Who has access: Anyone*. Salin URL `/exec` ke `api_url` di `_config.yml` dan ke GitHub Secret `GAS_URL`.
7. Jalankan `testSetup()` untuk memeriksa. Setiap mengubah kode: **Deploy ▸ Manage deployments ▸ Edit ▸ New version** (URL tetap sama).

## Pengaturan lain (Script properties)

| Kunci | Fungsi |
|---|---|
| `SUPPORT_USERNAME` | Akun superadmin penerima chat dukungan (bawaan `andu`) |
| `ALLOW_REGISTER` | `false` untuk menutup pendaftaran pembeli |
| `PAYMENT_INFO` | Teks instruksi pembayaran |

Penyesuaian di `CFG` (atas `Code.gs`): masa token, putaran hash (`HASH_ROUNDS`), batas login gagal, ukuran berkas, batas laju chat.

## Catatan keamanan

- Apps Script tidak punya bcrypt/PBKDF2; hash memakai HMAC-SHA256 berulang dengan salt per pengguna dan pepper rahasia. Untuk keamanan lebih tinggi pertimbangkan login Google.
- Ganti sandi superadmin segera dan simpan di pengelola kata sandi.
- Jangan membagikan isi Script properties. Isi spreadsheet memuat data pembeli: batasi akses berbagi spreadsheet.
- Tautan unduhan produk ada di kolom `linkDownload` sheet `Products`. Pastikan berkasnya **tidak** dibagikan publik di Drive jika ingin benar-benar privat (mis. bagikan hanya ke akun tertentu atau pakai tautan sekali-pakai).
