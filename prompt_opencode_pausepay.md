# Prompt OpenCode: Website PausePay

## Peran dan tujuan
Kamu adalah front-end engineer sekaligus UI/UX designer. Bangun **website PausePay**, "rem darurat" belanja impulsif dan pengontrol PayLater untuk Gen Z Indonesia (18–27 tahun: mahasiswa, fresh graduate, pekerja awal karier). Gagasan utamanya *jeda sebelum bayar*: aplikasi tidak melarang membeli, tetapi memberi ruang agar keputusan diambil secara sadar. Ini karya untuk kompetisi UI/UX, jadi kualitas visual, alur, dan interaksi sama pentingnya dengan fungsi.

Proposal aslinya merancang aplikasi mobile. **Kita mengubahnya menjadi website responsif.**

## Referensi
Baca `proposal_pausepay.md` untuk memahami latar belakang, pengguna, dan fitur. Jika isinya berbeda dengan prompt ini, **ikuti prompt ini**. Proposal masih menyebut aplikasi mobile, Flutter/React Native, Figma, dan mockup ponsel; semua itu tidak berlaku untuk website ini. Gambar di proposal tidak ikut disertakan, jadi pakai uraian teksnya.

## Teknis
- React, TypeScript, Vite, Tailwind CSS, React Router.
- Tanpa backend dan tanpa integrasi pihak ketiga. Semua data berupa simulasi atau input manual, disimpan di localStorage.
- Sediakan data contoh (persona "Nadia", 21 tahun, mahasiswa dengan kerja paruh waktu, memakai 2 layanan PayLater) dan tombol "Reset data".
- Struktur feature-first dengan lapisan `data`, `domain`, `presentation`:
  - `src/core/` (constants, utils, komponen bersama)
  - `src/features/dashboard/`, `cooling_off/`, `paylater_tracker/`, `habit_reward/`
- Seluruh teks antarmuka berbahasa Indonesia yang santai, format mata uang Rupiah.

## Halaman
1. **Landing** (`/`): masalah, cara kerja, empat modul, tombol "Coba sekarang".
2. **Onboarding**: nama, penghasilan per jam (atau bulanan + jam kerja per bulan), saldo, dana yang harus disisihkan, limit PayLater. Bisa dilewati dengan data contoh.
3. **Dashboard** (`/dashboard`): saldo aman, sisa limit PayLater, grafik emosi pengeluaran bulanan, status kesehatan keuangan, maskot, tagihan terdekat, pintasan ke Vault.
4. **Cooling-Off Vault** (`/vault`): fitur utama, rinciannya di bawah.
5. **PayLater Hub** (`/paylater`): tambah, ubah, hapus, dan tandai lunas tagihan; rekap lintas platform; kalender jatuh tempo; pengingat di dalam website untuk H-7, H-3, H-1, dan lewat tempo.
6. **Habit & Reward Room** (`/rewards`): pencapaian harian, poin hemat, penukaran voucer investasi mini. Beri label jelas bahwa voucer hanya **simulasi**.
7. **Pengaturan**: profil, penghasilan, limit, kurangi animasi, reset data.

## Alur Cooling-Off Vault
1. Pengguna memasukkan nama, tautan produk atau foto, harga, dan metode bayar (saldo atau PayLater). Tautan hanya disimpan, tidak perlu di-scrape.
2. Tampilkan konversi: "Barang ini setara X jam kerja kamu".
3. Tampilkan visual dampak: saldo aman dan sisa limit, sebelum dan sesudah membeli.
4. Timer 15 menit berjalan dengan animasi menenangkan dan pesan singkat dari maskot. Tombol beli belum aktif.
5. Timer disimpan berdasarkan waktu selesai, sehingga tetap akurat saat halaman di-refresh atau ditutup.
6. Setelah selesai, pilihan: **Batalkan**, **Simpan ke wishlist**, atau **Tetap beli**.
7. Batalkan: dapat poin hemat, maskot senang. Tetap beli: catat pengeluaran dengan label emosi, tanpa nada menghakimi.
8. Hasilnya langsung memperbarui Dashboard.

Tambahkan **mode demo** (`?demo=1`) yang mempersingkat timer menjadi 15 detik untuk presentasi.

## Aturan hitung (asumsi awal, taruh di satu file konstanta)
- Jam kerja = harga ÷ penghasilan per jam.
- Saldo aman = saldo − dana disisihkan − tagihan belum lunas yang jatuh tempo dalam 30 hari.
- Sisa limit = total limit − tagihan PayLater belum lunas.
- Status: **Aman**, **Waspada** (sisa limit di bawah 30% atau saldo aman menipis), **Bahaya** (saldo aman ≤ 0 atau ada tagihan lewat tempo).
- Poin: 50 per pembelian yang dibatalkan setelah timer selesai, sekali per barang.

## Desain
Desain bebas, tidak perlu meniru mockup proposal. Buat terasa segar, hangat, dan tidak kaku seperti aplikasi bank.
- Tentukan design system dulu (warna, tipografi, spasi, komponen) sebelum membuat halaman.
- Warna identitas modul boleh dipakai sebagai titik awal: teal (Dashboard), coral (Vault), ungu (PayLater), kuning (Reward).
- Maskot beruang dibuat sendiri dengan SVG, minimal 4 ekspresi: tenang, senang, waspada, sedih lembut.
- Micro-interaction halus, terutama pada timer, perubahan status, dan perolehan poin.
- Desktop memakai sidebar, mobile memakai bottom navigation. Manfaatkan lebar layar desktop, jangan hanya membesarkan tampilan ponsel.
- Hindari tampilan template generik.

## Aksesibilitas
Kontras sesuai WCAG 2.1 AA, bisa dipakai dengan keyboard, fokus terlihat, menghormati `prefers-reduced-motion`, dan status tidak hanya dibedakan lewat warna.

## Cara kerja
Kerjakan bertahap. Setelah tiap tahap, pastikan `npm run build` lolos, ringkas hasilnya, lalu tunggu persetujuan saya.
1. Rencana, struktur folder, dan design system.
2. Layout, navigasi, data contoh, dan onboarding.
3. Cooling-Off Vault.
4. Dashboard.
5. PayLater Hub.
6. Habit & Reward Room.
7. Landing page, aksesibilitas, responsif, dan README.

Mulai dari tahap 1.

## Selesai jika
- Keempat modul berfungsi dan saling terhubung datanya.
- Alur Vault bisa didemokan dari input sampai poin bertambah.
- Tampilan rapi pada lebar 360 px, 768 px, dan 1440 px.
- Data tetap ada setelah refresh.
