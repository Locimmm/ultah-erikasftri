# 🌸 Product Requirement Document (PRD)
## Birthday Celebration Website for Erika Safitri Nurapriyanti

---

## 1. Ringkasan & Identitas Proyek

| Informasi | Detail |
| :--- | :--- |
| **Nama Penerima** | **ERIKA SAFITRI NURAPRIYANTI** |
| **Tanggal Ulang Tahun** | **6 Desember 2026** |
| **Target Pengguna** | Mobile-First (Diakses melalui smartphone Android / iOS) |
| **Tema & Palet Warna** | Soft Pastel Pink, Rose Gold, Warm White, Sparkle & Glow |
| **Hosting & Domain** | Vercel (Gratis) + Domain Indonesia Murah (~Rp 10.000 - 15.000 seperti `.my.id` / `.biz.id`) |
| **Prinsip Kode** | **Zero AI-Slop**, arsitektur modular, kode terstruktur, performa 60 FPS, tanpa library usang atau bloatware |

---

## 2. User Journey & Alur Pengalaman (User Flow)

```mermaid
flowchart TD
    A["📱 Buka Link Website di HP"] --> B["🌸 Screen 1: Welcome & Memory Match Minigame"]
    B --> C["🎮 Membuka 16 Kotak (8 Pasang Emoji)"]
    C -->|Cocok| D["✨ Kartu Tetap Terbuka & Efek Glow"]
    C -->|Beda| E["↩️ Kartu Menutup Kembali"]
    D --> F{"Apakah ke-8 pasang selesai?"}
    F -->|Belum| C
    F -->|Selesai 16/16| G["🎉 Confetti & Animasi Bintang Keluar"]
    G --> H["🔘 Muncul Tombol: 'Buka Kejutan Spesial 💌'"]
    H --> I["🌸 Screen 2: Main Birthday Hub"]
    I --> J["📅 Kalender Interaktif (Highlight 6 Desember 2026)"]
    I --> K["🎵 Spotify-Style Music Player (Lagu Syahdu & Romantis)"]
    I --> L["✨ Efek Partikel Floating Sakura / Pink Glow"]
```

---

## 3. Spesifikasi Rinci Tiap Halaman / Komponen

### 3.1. Halaman 1: Minigame "Memory Match" (Pencocokan Emoji)

- **Layout Grid**: 
  - Grid 4 × 4 (total 16 kotak), presisi di layar smartphone (tidak terpotong dan tidak ada horizontal scroll).
  - Rasio kartu square (`aspect-square`) dengan sudut rounded lembut (`rounded-2xl`).
- **Emoji Set (8 Pasang = 16 Kartu)**:
  - Dipilih emoji aesthetic yang cocok dengan tema cewek & ulang tahun:
    1. 🌸 *(Cherry Blossom / Bunga Sakura)*
    2. 🎂 *(Birthday Cake)*
    3. 🍓 *(Strawberry)*
    4. 🎀 *(Pink Ribbon)*
    5. 💖 *(Sparkling Heart)*
    6. 🧸 *(Teddy Bear)*
    7. 🌷 *(Tulip)*
    8. 🧁 *(Cupcake)*
- **Mekanisme Permainan**:
  1. Kartu dalam posisi tertutup dengan desain cover pink pastel + motif bintang.
  2. Klik kartu 1: Terbuka dengan animasi 3D Card Flip.
  3. Klik kartu 2: Terbuka.
     - **Jika Cocok**: Kartu terkunci dalam keadaan terbuka, bergetar lembut + partikel sparkles mini.
     - **Jika Tidak Cocok**: Tunda 700ms agar pemain bisa melihat posisinya, lalu flip kembali tertutup.
  4. Counter live: Menampilkan jumlah pasangan yang sudah ditemukan (misal: `4 / 8 Pasangan Ditemukan`).
- **State Kemenangan (Victory Condition)**:
  - Ketika ke-8 pasang (16 kotak) berhasil terbuka:
    - Muncul ledakan confetti pink & emas lembut di layar.
    - Tombol transisi bertuliskan **"Buka Kado & Kejutanmu 💖"** muncul dengan animasi *fade-in & bounce*.

---

### 3.2. Halaman 2: Birthday Celebration Hub

#### A. Header & Ucapan Hangat
- Tipografi elegan (*Serif / Modern Sans-Serif aesthetic*).
- Nama besar: **"Happy Birthday, Erika Safitri Nurapriyanti ✨"**
- Subtitle ucapan hangat dan doa terbaik.

#### B. Kalender Interaktif Ulang Tahun (6 Desember 2026)
- **Tampilan Kalender Bulan Desember 2026**:
  - Format grid kalender rapi (Minggu s/d Sabtu).
  - Tanggal **6 Desember 2026** diberi highlight khusus:
    - Pin badge berbentuk kue ulang tahun 🎂 / pita 🎀.
    - Animasi glow berkedip lembut (*pulsing pink neon aura*).
    - Label mini: *"Erika's Special Day ✨"*.
  - Hitung mundur (*live countdown* hari, jam, menit menuju hari H).

#### C. Spotify-Style Music Player (Syahdu & Estetik)
- **Desain Widget**:
  - Dibuat menyerupai Spotify Mini Player UI yang sedang tren di TikTok/Pinterest.
  - Elemen:
    - Cover Album persegi bergambar ilustrasi aesthetic pink / vinyl record yang berputar saat lagu aktif.
    - Judul Lagu & Nama Artis.
    - Progress Bar / Scrubber (bisa di-seek).
    - Tombol Play/Pause, Replay, dan Ikon Love 💚 (Spotify heart).
    - Sound Wave Visualizer mini yang bergerak mengikuti audio.
- **Pilihan Lagu Syahdu (English Song Recommendations)**:
  1. *Stephen Sanchez – Until I Found You*
  2. *JVKE – golden hour*
  3. *Billie Eilish – BIRDS OF A FEATHER*
  4. *Taylor Swift – Lover* (Soft Acoustic Ver.)

#### D. Ambient & Visual Accessories
- **Floating Particles**:
  - Kelopak bunga sakura (*cherry blossom petals*) dan kelap-kelip bintang mini (*pink sparkles*) melayang perlahan di latar belakang (Canvas 60fps, ringan baterai).
- **Aksesoris Tambahan**:
  - Kartu polaroid aesthetic.
  - Tombol interaktif untuk menampilkan pesan rahasia / surat ulang tahun.

---

## 4. Rencana Pembelian Domain (~Rp 10.000) & Hosting Gratis Vercel

### 4.1. Rekomendasi Ekstensi Domain Murah
Untuk harga sekitar Rp 10.000 - Rp 15.000 per tahun, registrar Indonesia menyediakan TLD resmi:
1. **`.my.id`** (Pilihan Terpopuler): 
   - Harga: ~Rp 10.000 - Rp 12.000 / tahun (sebelum PPN).
   - Contoh nama: `erikasafitri.my.id` atau `erika-birthday.my.id`.
2. **`.biz.id`**:
   - Harga: ~Rp 9.000 - Rp 12.000 / tahun.
3. **Tempat Beli Terpercaya**:
   - DomaiNesia, Niagahoster, IDCloudHost, atau Exabytes.

### 4.2. Arsitektur Hosting Vercel
- **Biaya**: Rp 0 (100% Free Tier Vercel).
- **Fitur**:
  - Free Global CDN (situs terbuka cepat di HP di manapun).
  - Otomatis dapat SSL (HTTPS / gembok aman).
  - Integrasi custom domain sangat mudah: cukup arahkan DNS CNAME atau A Record dari registrar domain ke `cname.vercel-dns.com`.

---

## 5. Standar Kualitas Teknis ("Anti-AI Slop")

1. **Struktur Folder Bersih & Modular**:
   ```
   UltahCAECA/
   ├── index.html              # HTML5 Semantik, meta tags mobile & OpenGraph
   ├── css/
   │   ├── style.css           # Variabel warna CSS, layout utama, typography
   │   ├── minigame.css        # 3D Flip card animations & grid
   │   └── player.css          # Spotify UI styling
   ├── js/
   │   ├── app.js              # State machine halaman (Screen 1 -> Screen 2)
   │   ├── minigame.js         # Logika 16-card matching game
   │   ├── calendar.js         # Rendering kalender Des 2026 & countdown
   │   ├── player.js           # Spotify music player controller
   │   └── particles.js        # Lightweight canvas petal & sparkle effect
   ├── assets/
   │   ├── audio/              # File musik terpilih (high quality, compressed)
   │   └── images/             # Cover album, ikon, favicon
   └── vercel.json             # Konfigurasi routing & cache Vercel
   ```
2. **Performa Mobile Ringan**:
   - Native Vanilla JS & Modern CSS murni tanpa bloatware framework agar ukuran web sangat ringan dan langsung terbuka instan saat link diklik di HP.
   - Responsif 100% pada semua ukuran layar HP (resolusi 320px hingga 430px+).
3. **Audio Autoplay Compliance**:
   - Browser smartphone melarang musik otomatis berbunyi sebelum ada interaksi pengguna. Minigame di Screen 1 berfungsi ganda: sebagai permainan seru dan sebagai pemenuh izin interaksi browser, sehingga saat Erika menekan tombol lanjut ke Screen 2, lagu bisa langsung berputar syahdu tanpa terblokir browser.
