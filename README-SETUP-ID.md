# FrogzzShop — Green Refresh + XS-Pedia Top Up

## Perubahan
- Penyegaran tema seluruh halaman menjadi hijau muda/hijau dengan gaya kartu dan gradien.
- Menambahkan `topup.html` untuk katalog harga yang diambil dari API XS-Pedia.
- Menambahkan serverless proxy `api/price-list.js`; API key tidak dikirim ke browser.
- Navigasi halaman utama ditambahkan tautan Top Up.
- File `.env` tidak disertakan demi keamanan. Token Fonnte yang sebelumnya tertanam di kode juga dihapus.

## Environment Variables di Vercel
Atur pada Project Settings → Environment Variables:
- `XS_PEDIA_APIKEY` = API key XS-Pedia Anda
- `XS_PEDIA_BASE_URL` = `https://xs-pedia.my.id` (atau base URL sesuai akun/dokumentasi)
- `FONNTE_API_TOKEN` = token Fonnte jika notifikasi WhatsApp digunakan
- `FONNTE_OWNER_NUMBERS` = nomor admin tujuan notifikasi, format kode negara seperti `62812...`
- `FROGZZ_NOTIFY_SECRET` = secret acak khusus untuk token notifikasi (disarankan)

Setelah menyimpan Environment Variables, redeploy proyek.

## Catatan alur Top Up
Halaman Top Up membaca endpoint `/h2h/layanan/price-list` sesuai contoh dokumentasi yang diberikan. Tombol **Pesan** membuka WhatsApp admin dengan rincian produk. ZIP ini belum mengirim transaksi produk ke XS-Pedia karena dokumentasi endpoint order/top-up produk dan parameter wajibnya belum tersedia. Pembayaran QRIS yang sudah ada pada proyek tetap merupakan alur deposit, bukan otomatis pemenuhan produk katalog.

## Pengujian
Jalankan `node --check` untuk file JavaScript API. Situs memerlukan deployment Vercel/hosting yang mendukung fungsi serverless `/api/*`.
