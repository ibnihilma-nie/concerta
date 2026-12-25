# Concerta • Concert Around the World

Panduan konser K-pop lintas negara, bacaan budaya Korea, dan simulasi pemesanan tiket untuk penggemar berbahasa Indonesia.

## Menjalankan di Antigravity

1. Buka terminal di folder tempat menyimpan proyek. Jalankan `git clone https://github.com/ibnihilma-nie/concerta.git` sekali saja. Jika sudah punya folder hasil clone, gunakan `git pull --ff-only` dari folder tersebut.
2. Buka folder **concerta** sebagai workspace Antigravity. Buka **index.html** di peramban, atau dari terminal jalankan `py -m http.server 8000` di Windows dan kunjungi http://localhost:8000. Di macOS/Linux gunakan `python3 -m http.server 8000`.
3. Tidak ada langkah build atau instalasi npm. Gunakan server lokal agar penyimpanan browser konsisten. Setelah mengedit, muat ulang halaman.

Untuk mengirim perubahan dari Antigravity ke GitHub, jalankan perintah berikut di terminal proyek. Pastikan Git terpasang dan akun GitHub memiliki akses tulis.

```sh
git status
git add index.html styles.css app.js data.js assets
git diff --cached --stat
git commit -m "Perbarui tampilan dan jadwal Concerta"
git push origin main
```

Jika memakai ZIP dan belum punya folder Git, clone repo dulu, lalu salin berkas yang kamu ubah ke dalam hasil clone. Jangan pakai force push. Jika ingin mengaktifkan GitHub Pages, pilih Settings > Pages > Deploy from a branch > main > / (root) > Save. Situs itu akan bersifat publik. Panduan GitHub ada di https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site.

## Cara kerja

- **index.html** memuat struktur halaman. **styles.css** mengatur tata letak dan motion. **app.js** menangani pencarian, navigasi, favorit, simulasi tiket dan artikel.
- **data.js** menyimpan pilihan jadwal tur yang dikurasi, bukan feed langsung atau daftar lengkap seluruh dunia. Setiap entri harus memakai ID stabil, tanggal lokal YYYY-MM-DD, kota, negara/wilayah, tempat dan sumber HTTPS yang diperiksa. Periksa lagi sumber sebelum memperbarui tanggal pengecekan. Jangan mengisi nilai dari kiriman pengguna tanpa validasi.
- Sumber tiket dibuka di situs eksternal. Harga dan kelas di mode simulasi hanya contoh dalam rupiah. Tidak ada pembayaran, penahanan kursi, integrasi akun, kode masuk, atau pesanan asli. Favorit dan tiket contoh hanya disimpan di localStorage browser yang sama. Jangan simpan data pembayaran di frontend.
- Poster, sampul konser dan artikel menggunakan ilustrasi AI. Foto arsip grup [JYP Audition](https://commons.wikimedia.org/wiki/File:Xdinary_Heroes_230105_02.png) dan [potret Gunil dari KNTV](https://commons.wikimedia.org/wiki/File:Gunil_Xdinary_Heroes.jpg) memakai [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), disesuaikan ukuran dan format WebP. Kartu kenangan Jakarta 2024 bukan tiket. Font DM Sans dan Barlow Condensed menggunakan SIL Open Font License, salinannya disertakan.
- Uji di layar ponsel dan desktop. Coba filter kosong, reset, favorit, detail sumber, ganti jumlah dan kelas tiket, simpan tiket contoh, muat ulang, lalu hapus. Cek navigasi keyboard, Escape dan pengaturan pengurangan gerakan.

## Contoh instruksi untuk Antigravity

> Pelajari README.md dan semua berkas Concerta. Pertahankan desain kolase, motion yang ramah reduced-motion, dan tampilan seluler. Jalankan preview lokal lalu periksa filter negara, detail konser, koleksi dan alur tiket. Sebelum commit, tampilkan perubahan dan hasil uji. Jangan mengaktifkan pembayaran sungguhan.

Untuk pengembangan berikutnya, pisahkan katalog resmi dan mode latihan. Tambahkan sinkronisasi API penyedia resmi melalui backend dengan izin penyedia, penanganan pembatalan, pembaruan zona waktu dan pengecekan ketersediaan. Kunci layanan hanya di server.
