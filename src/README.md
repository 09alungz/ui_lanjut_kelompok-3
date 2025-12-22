# FinAcc Solutions - Sistem Manajemen Keuangan

Aplikasi web manajemen keuangan yang dirancang untuk divisi keuangan internal perusahaan dan konsultan akuntansi di Indonesia. Dikembangkan oleh **PT. FinAcc Solutions**.

## 🎯 Fitur Utama

### 1. Dashboard Real-time
- KPI Cards dengan metrik keuangan penting (Pendapatan, Laba, Beban, Saldo Bank)
- Grafik tren arus kas 6 bulan terakhir
- Visualisasi pendapatan vs pengeluaran
- Daftar transaksi terbaru

### 2. Riwayat Transaksi
- Tabel transaksi dengan sorting dan pagination (10 item per halaman)
- Filter berdasarkan kategori dan status
- Pencarian real-time
- Contextual menu untuk aksi (Lihat, Edit, Hapus)
- Export ke Excel

### 3. Tambah Transaksi
- Form dengan validasi lengkap
- Pesan error spesifik dalam Bahasa Indonesia
- Auto-validation untuk nominal dan tanggal
- Disabled button jika form belum lengkap
- Toast notification untuk success/error

### 4. Laporan Keuangan
- **Laba Rugi**: Pendapatan vs Beban dengan detail kategori
- **Neraca**: Aset, Kewajiban, dan Ekuitas
- **Arus Kas**: Visualisasi bar chart untuk arus operasional, investasi, dan pendanaan
- **Rasio Keuangan**: KPI cards untuk profitabilitas, likuiditas, dan efisiensi
- Export ke PDF/Excel

### 5. Audit Trail
- Timeline aktivitas pengguna
- Filter berdasarkan tipe aksi (Create, Update, Delete, Export)
- Pencarian log
- Badge status untuk setiap aksi

### 6. Pengaturan
- **Perusahaan**: Informasi dan konfigurasi perusahaan
- **Periode Akuntansi**: Atur periode pelaporan
- **User & Roles**: Manajemen pengguna dengan role-based access

### 7. Multi-Company Support
- Dropdown di navbar untuk switch antar perusahaan
- Data terfilter berdasarkan perusahaan aktif

## 🎨 Design System

### Typography
- Font: Inter
- Sizes: 32px, 24px, 20px, 16px, 14px
- Weights: 700, 600, 500, 400

### Colors
- Primary: #3A57E8
- Success: #10B981
- Danger: #E11D48
- Warning: #F59E0B
- Neutrals: #0F172A, #334155, #E2E8F0

### Spacing
- 8px grid system (8, 16, 24, 32, 40, 48px)

### Components
- Button (Primary, Secondary, Destructive, Ghost)
- Input with validation & error states
- Select dropdown
- Badge (Success, Warning, Danger, Neutral, Primary)
- Card with hover effects
- Modal with 200ms animation
- Toast notifications (140ms scale-in)
- Tabs
- Pagination
- Empty States
- Loading Skeletons
- Error States

## 🚀 Teknologi

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **Local Storage** - Data persistence (mock)

## 📊 Data Mock

Aplikasi menggunakan data realistis Indonesia:
- Mata uang: Rupiah (Rp)
- Format tanggal: DD/MM/YYYY — WIB
- Perusahaan contoh: PT Nusantara Media, PT Maju Bersama, PT Andika Perkasa
- Departemen: Finance, Operasional, HR, Marketing
- Kategori: Penjualan, Operasional, Gaji, Pajak, Pembelian

## 🎭 States & Interactions

### Loading States
- Dashboard skeleton
- Table skeleton
- Card skeleton

### Error States
- Error page dengan retry action
- Error banner (slide-down 180ms)
- Form validation errors

### Empty States
- No data state
- Search no results
- Error loading data

### Animations
- Smart animate: 200-240ms (ease-out)
- Toast: 140ms scale-in
- Error banner: 180ms slide-down
- Modal: 200ms fade & slide-in

## 📱 Responsive

- Desktop optimized (min-width: 1280px)
- Max content width: 1400px
- Sidebar: 256px fixed width
- Flexible main content area

## 🔐 User Roles

- **Admin**: Akses penuh ke semua fitur
- **Manager**: Lihat laporan dan setujui transaksi
- **Accountant**: Buat dan edit transaksi
- **Staff**: Lihat dan buat transaksi

## 📄 Copywriting

Semua teks menggunakan Bahasa Indonesia dengan tone semi-formal dan profesional:

**Pesan Error:**
- "Nominal tidak boleh bernilai negatif."
- "Tanggal tidak valid, silakan pilih tanggal lainnya."
- "Silakan isi semua kolom wajib untuk melanjutkan."

**Empty States:**
- "Belum ada transaksi untuk periode ini."
- "Tidak ada hasil ditemukan"

**CTA:**
- "Simpan Transaksi"
- "Ekspor ke PDF"
- "Tambah Akun Baru"
- "Lihat Semua Laporan"

## 🎯 Target Outcome

✅ Mengurangi waktu penyusunan laporan keuangan hingga ≤ 2 menit  
✅ Mengurangi human error & inkonsistensi data  
✅ Kolaborasi lebih efisien antara staf keuangan, manajemen, dan konsultan

---

**Dibuat dengan** ❤️ **untuk tim keuangan Indonesia**