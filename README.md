# 🌸 Website Ulang Tahun Erika Safitri Nurapriyanti

Website interaktif aesthetic bertema pink khusus untuk merayakan ulang tahun **Erika Safitri Nurapriyanti (6 Desember 2026)**.

---

## ✨ Fitur Utama
1. **Screen 1 — Minigame Memory Match (16 Kotak / 8 Pasang Emoji)**:
   - 16 kotak (grid 4x4) dengan animasi 3D Card Flip.
   - Pilihan emoji cewek aesthetic: 🌸, 🎂, 🍓, 🎀, 💖, 🧸, 🌷, 🧁.
   - Deteksi otomatis: jika cocok kartu terkunci terbuka; jika beda otomatis menutup kembali.
   - Tombol pembuka kejutan spesial muncul otomatis setelah ke-16 kotak selesai.
2. **Screen 2 — Celebration Hub**:
   - **Kalender Interaktif Desember 2026**: Menandai tanggal 6 Desember 2026 secara khusus dengan efek glowing pulse dan badge kue 🎂, plus countdown hitung mundur live.
   - **Spotify-Style Music Player**: Tampilan pemutar musik khas Spotify lengkap dengan cover album, piringan hitam vinyl yang berputar, visualizer audio bergelombang, tombol play/pause, scrub bar, dan lagu bahasa Inggris yang syahdu (*Until I Found You* / *golden hour* / *BIRDS OF A FEATHER*). Dilengkapi built-in acoustic synthesizer agar musik langsung bunyi tanpa perlu download file tambahan.
   - **Surat Rahasia Interaktif**: Kartu ucapan ulang tahun manis yang bisa dibuka dan ditutup.
   - **Floating Sakura & Sparkles**: Efek kelopak bunga sakura dan partikel bintang melayang halus di latar belakang (60 FPS, ramah baterai smartphone).

---

## 🚀 Panduan Hosting Gratis di Vercel

1. Buka [https://vercel.com](https://vercel.com) dan daftar/login dengan akun GitHub atau Email Anda.
2. **Cara 1 (Paling Mudah via GitHub)**:
   - Upload folder proyek ini ke repositori baru di GitHub Anda (misal nama repo: `ultah-erika`).
   - Di dashboard Vercel, klik **"Add New..."** -> **"Project"**.
   - Pilih repositori `ultah-erika`, lalu klik **"Deploy"**.
   - Dalam hitungan detik website sudah online dan Anda mendapat domain gratis seperti `ultah-erika.vercel.app`.
3. **Cara 2 (Via Vercel CLI)**:
   - Buka terminal di folder ini, jalankan:
     ```bash
     npm i -g vercel
     vercel
     ```
   - Ikuti instruksi di layar, pilih Yes untuk deploy.

---

## 🌐 Panduan Beli Domain Murah (~Rp 10.000) & Hubungkan ke Vercel

### 1. Membeli Domain `.my.id`
- Domain resmi Indonesia berakhiran `.my.id` memiliki harga sangat terjangkau (**Rp 10.000 - Rp 12.000 / tahun**).
- Registrar yang menyediakan:
  - **DomaiNesia** ([domainesia.com](https://domainesia.com))
  - **Niagahoster** ([niagahoster.co.id](https://niagahoster.co.id))
  - **IDCloudHost** ([idcloudhost.com](https://idcloudhost.com))
- Cari nama yang manis, misalnya:
  - `erikasafitri.my.id`
  - `erika-birthday.my.id`
  - `erika-safitri.my.id`
- Lakukan checkout menggunakan QRIS / GoPay / ShopeePay / OVO seharga ~Rp 10.000.

### 2. Menghubungkan Domain ke Vercel
1. Di dashboard proyek Anda di Vercel, masuk ke tab **Settings** -> **Domains**.
2. Masukkan domain yang Anda beli (misal: `erikasafitri.my.id`), lalu klik **Add**.
3. Vercel akan menampilkan pengaturan DNS yang dibutuhkan:
   - **Type A**:
     - Name: `@`
     - Value: `76.76.21.21`
   - **Type CNAME**:
     - Name: `www`
     - Value: `cname.vercel-dns.com`
4. Buka dashboard tempat Anda membeli domain (misal DomaiNesia / Niagahoster), masuk ke menu **DNS Management / DNS Zone Editor**, lalu tambahkan A Record dan CNAME Record di atas.
5. Tunggu 5-15 menit hingga status di Vercel berubah menjadi centang hijau **Valid Configuration**.
6. Selesai! Website ulang tahun Erika kini sudah aktif di domain pribadi Anda dengan sertifikat SSL (HTTPS) gratis!

---

## 🎵 Menambahkan File Lagu MP3 Pribadi (Opsional)
Jika Anda memiliki file MP3 lagu pilihan Anda sendiri:
1. Masukkan file MP3 ke dalam folder `assets/audio/`.
2. Beri nama file sesuai judul di `js/player.js` (contoh: `until-i-found-you.mp3` atau ubah nama filenya langsung di file `js/player.js`).
