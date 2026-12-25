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
- **data.js** menyimpan pilihan jadwal tur yang dikurasi, bukan feed langsung atau daftar lengkap seluruh dunia. Setiap entri harus memakai ID stabil, tanggal lokal (tahun 2027, kolom MM-DD), kota, negara/wilayah, tempat dan sumber HTTPS yang diperiksa. Periksa lagi sumber sebelum memperbarui tanggal pengecekan. Jangan mengisi nilai dari kiriman pengguna tanpa validasi.
- Sumber tiket dibuka di situs eksternal. Harga dan kelas di mode simulasi hanya contoh dalam rupiah. Tidak ada pembayaran, penahanan kursi, integrasi akun, kode masuk, atau pesanan asli. Favorit dan tiket contoh hanya disimpan di localStorage browser yang sama. Jangan simpan data pembayaran di frontend.
- Kredit sumber foto dan lisensi tersedia di bagian Kredit foto dan di daftar di bawah. Semua foto adalah dokumentasi arsip, termasuk foto promosi 2023 untuk Xdinary Heroes. Foto grup tidak menyatakan formasi pada acara mendatang. Kartu kenangan Jakarta 2024 bukan tiket. Font DM Sans menggunakan SIL Open Font License, salinannya disertakan.
- Uji di layar ponsel dan desktop. Coba filter kosong, reset, favorit, detail sumber, ganti jumlah dan kelas tiket, simpan tiket contoh, muat ulang, lalu hapus. Cek navigasi keyboard, Escape dan pengaturan pengurangan gerakan.

## Contoh instruksi untuk Antigravity

> Pelajari README.md dan semua berkas Concerta. Pertahankan tema gelap dan foto dokumentasi, motion yang ramah reduced-motion, dan tampilan seluler. Jalankan preview lokal lalu periksa filter negara, detail konser, koleksi dan alur tiket. Sebelum commit, tampilkan perubahan dan hasil uji. Jangan mengaktifkan pembayaran sungguhan.

Untuk pengembangan berikutnya, pisahkan katalog resmi dan mode latihan. Tambahkan sinkronisasi API penyedia resmi melalui backend dengan izin penyedia, penanganan pembatalan, pembaruan zona waktu dan pengecekan ketersediaan. Kunci layanan hanya di server.

## Kredit foto

Sumber dari Wikimedia Commons. Berkas dioptimalkan ke WebP. Ukuran dan potongan tampilan mengikuti layar. Lisensi setiap gambar tetap berlaku untuk gambar tersebut.

| Berkas | Subjek dan fotografer | Lisensi |
|---|---|---|
| band.webp | [Xdinary Heroes · JYP Audition](https://commons.wikimedia.org/wiki/File:Xdinary_Heroes_230105_02.png) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| synk.webp | [aespa · David Lee](https://commons.wikimedia.org/wiki/File%3AAespa_10.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| aespa.webp | [aespa · David Lee](https://commons.wikimedia.org/wiki/File%3AAespa_11.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| fly.webp | [TAEYEON · Spes Sublimitas](https://commons.wikimedia.org/wiki/File%3A250309_Taeyeon_%40_The_Tense_in_Seoul_Day_3_%2854387480736%29.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| taeyeon.webp | [TAEYEON · Spes Sublimitas](https://commons.wikimedia.org/wiki/File%3A250307_Taeyeon_%40_-The_Tense-_in_Seoul_Day_1_%2854371295597%29.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| bts.webp | [BTS · I DARE U JK](https://commons.wikimedia.org/wiki/File%3ABTS_performing_%22Not_Today%22_during_Speak_Yourself_tour_at_MetLife_Stadium%2C_18_May_2019_06.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| skz.webp | [Stray Kids · JYP Audition](https://commons.wikimedia.org/wiki/File%3AStray_Kids_230109.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| enhypen.webp | [ENHYPEN · Ten Asia](https://commons.wikimedia.org/wiki/File%3A241014_Enhypen.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| katseye.webp | [KATSEYE · Warmtoned](https://commons.wikimedia.org/wiki/File%3AKatseye_at_Wango_Tango_2025_%28cropped%29.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| bigbang.webp | [Konser BIGBANG · Photographer KHAN](https://commons.wikimedia.org/wiki/File%3ABIGBANG_Concert_0.TO.10_in_Seoul_-_1.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| kai.webp | [Kai · Great Treasure](https://commons.wikimedia.org/wiki/File%3AKai_during_The_E%E2%84%93yXiOn_in_Macau_15.png) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| sehun.webp | [Sehun · Excentrique](https://commons.wikimedia.org/wiki/File%3ASehun_Oh_at_the_EXO_The_Lost_Planet_in_Singapore_02.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| lights.webp | [Lightstick EXO · Foxy’Stay](https://commons.wikimedia.org/wiki/File%3AEXO_Lightstick_ocean.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| bunsik.webp | [Tteokbokki · Popo le Chien](https://commons.wikimedia.org/wiki/File%3ATteokbokki.JPG) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| hanbok.webp | [Hanbok · IssamBarhoumi](https://commons.wikimedia.org/wiki/File%3AFemale_Hanbok_From_South_Korea.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
