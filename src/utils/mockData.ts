export const companies = [
  { id: 'finacc', name: 'PT. FinAcc Solutions' },
  { id: 'nusantara', name: 'PT Nusantara Media' },
  { id: 'maju', name: 'PT Maju Bersama' },
  { id: 'andika', name: 'PT Andika Perkasa' }
];

export const departments = [
  { value: 'finance', label: 'Finance' },
  { value: 'operasional', label: 'Operasional' },
  { value: 'hr', label: 'HR' },
  { value: 'marketing', label: 'Marketing' }
];

export const categories = [
  { value: 'penjualan', label: 'Penjualan' },
  { value: 'operasional', label: 'Operasional' },
  { value: 'gaji', label: 'Gaji' },
  { value: 'pajak', label: 'Pajak' },
  { value: 'pembelian', label: 'Pembelian' }
];

export const transactionStatuses = [
  { value: 'approved', label: 'Disetujui' },
  { value: 'pending', label: 'Tertunda' },
  { value: 'rejected', label: 'Ditolak' }
];

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  department: string;
  amount: number;
  type: 'income' | 'expense';
  status: 'approved' | 'pending' | 'rejected';
  createdBy: string;
  company: string;
}

export const mockTransactions: Transaction[] = [
  // PT. FinAcc Solutions
  {
    id: 'TRX-F001',
    date: '09/12/2024',
    description: 'Jasa Konsultasi Akuntansi - PT Maju Jaya',
    category: 'penjualan',
    department: 'finance',
    amount: 35000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Rina Hartono',
    company: 'finacc'
  },
  {
    id: 'TRX-F002',
    date: '08/12/2024',
    description: 'Pembelian Software Akuntansi Lisensi Enterprise',
    category: 'operasional',
    department: 'operasional',
    amount: 25000000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Ahmad Sudrajat',
    company: 'finacc'
  },
  {
    id: 'TRX-F003',
    date: '07/12/2024',
    description: 'Pendapatan Audit Keuangan - PT Sentosa Mandiri',
    category: 'penjualan',
    department: 'finance',
    amount: 48000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Rina Hartono',
    company: 'finacc'
  },
  {
    id: 'TRX-F004',
    date: '06/12/2024',
    description: 'Gaji Konsultan Senior Bulan Desember',
    category: 'gaji',
    department: 'hr',
    amount: 45000000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Lisa Permata',
    company: 'finacc'
  },
  {
    id: 'TRX-F005',
    date: '05/12/2024',
    description: 'Pelatihan Sertifikasi Akuntan Publik',
    category: 'operasional',
    department: 'hr',
    amount: 18000000,
    type: 'expense',
    status: 'pending',
    createdBy: 'Lisa Permata',
    company: 'finacc'
  },
  {
    id: 'TRX-F006',
    date: '04/12/2024',
    description: 'Jasa Penyusunan Laporan Pajak - 5 Klien',
    category: 'penjualan',
    department: 'finance',
    amount: 22500000,
    type: 'income',
    status: 'approved',
    createdBy: 'Rina Hartono',
    company: 'finacc'
  },
  {
    id: 'TRX-F007',
    date: '03/12/2024',
    description: 'Biaya Sewa Kantor Bulan Desember 2024',
    category: 'operasional',
    department: 'operasional',
    amount: 15000000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Ahmad Sudrajat',
    company: 'finacc'
  },
  {
    id: 'TRX-F008',
    date: '02/12/2024',
    description: 'Konsultasi Implementasi SAP Finance Module',
    category: 'penjualan',
    department: 'finance',
    amount: 85000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Rina Hartono',
    company: 'finacc'
  },
  {
    id: 'TRX-F009',
    date: '01/12/2024',
    description: 'Biaya Marketing Digital & Website Maintenance',
    category: 'operasional',
    department: 'marketing',
    amount: 8500000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Dedi Kurniawan',
    company: 'finacc'
  },
  {
    id: 'TRX-F010',
    date: '30/11/2024',
    description: 'Jasa Review Sistem Pengendalian Internal',
    category: 'penjualan',
    department: 'finance',
    amount: 42000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Rina Hartono',
    company: 'finacc'
  },
  // PT Nusantara Media
  {
    id: 'TRX-001',
    date: '05/12/2024',
    description: 'Penjualan Produk Digital - Paket Premium',
    category: 'penjualan',
    department: 'marketing',
    amount: 45000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Andi Wijaya',
    company: 'nusantara'
  },
  {
    id: 'TRX-002',
    date: '04/12/2024',
    description: 'Gaji Karyawan Bulan November 2024',
    category: 'gaji',
    department: 'hr',
    amount: 85000000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Siti Nurhaliza',
    company: 'nusantara'
  },
  {
    id: 'TRX-003',
    date: '03/12/2024',
    description: 'Pembelian Server Cloud AWS - Annual',
    category: 'operasional',
    department: 'operasional',
    amount: 12500000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Budi Santoso',
    company: 'nusantara'
  },
  {
    id: 'TRX-004',
    date: '02/12/2024',
    description: 'Pembayaran Pajak PPN Bulan November',
    category: 'pajak',
    department: 'finance',
    amount: 8750000,
    type: 'expense',
    status: 'pending',
    createdBy: 'Dewi Kartika',
    company: 'nusantara'
  },
  {
    id: 'TRX-005',
    date: '01/12/2024',
    description: 'Penjualan Jasa Konsultasi Digital Marketing',
    category: 'penjualan',
    department: 'marketing',
    amount: 32000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Andi Wijaya',
    company: 'nusantara'
  },
  {
    id: 'TRX-006',
    date: '30/11/2024',
    description: 'Pembelian Lisensi Software Adobe Creative Cloud',
    category: 'operasional',
    department: 'marketing',
    amount: 5400000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Rina Maharani',
    company: 'nusantara'
  },
  {
    id: 'TRX-007',
    date: '28/11/2024',
    description: 'Penjualan Produk SaaS - 50 Lisensi',
    category: 'penjualan',
    department: 'marketing',
    amount: 75000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Andi Wijaya',
    company: 'nusantara'
  },
  {
    id: 'TRX-008',
    date: '25/11/2024',
    description: 'Biaya Pelatihan Karyawan Q4 2024',
    category: 'operasional',
    department: 'hr',
    amount: 15000000,
    type: 'expense',
    status: 'rejected',
    createdBy: 'Siti Nurhaliza',
    company: 'nusantara'
  },
  {
    id: 'TRX-009',
    date: '20/11/2024',
    description: 'Pendapatan Iklan Digital - Campaign November',
    category: 'penjualan',
    department: 'marketing',
    amount: 28500000,
    type: 'income',
    status: 'approved',
    createdBy: 'Andi Wijaya',
    company: 'nusantara'
  },
  {
    id: 'TRX-010',
    date: '15/11/2024',
    description: 'Pembelian Peralatan Kantor & Furniture',
    category: 'pembelian',
    department: 'operasional',
    amount: 22000000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Budi Santoso',
    company: 'nusantara'
  },
  {
    id: 'TRX-011',
    date: '10/11/2024',
    description: 'Penjualan Layanan Web Development',
    category: 'penjualan',
    department: 'operasional',
    amount: 65000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Andi Wijaya',
    company: 'nusantara'
  },
  {
    id: 'TRX-012',
    date: '05/11/2024',
    description: 'Biaya Utilitas Kantor - Listrik & Internet',
    category: 'operasional',
    department: 'operasional',
    amount: 4500000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Budi Santoso',
    company: 'nusantara'
  },
  // Maju Bersama
  {
    id: 'TRX-013',
    date: '06/12/2024',
    description: 'Kontrak Proyek Konstruksi Gedung Perkantoran',
    category: 'penjualan',
    department: 'operasional',
    amount: 450000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Rahman Hakim',
    company: 'maju'
  },
  {
    id: 'TRX-014',
    date: '03/12/2024',
    description: 'Pembelian Material Konstruksi Batch 1',
    category: 'pembelian',
    department: 'operasional',
    amount: 125000000,
    type: 'expense',
    status: 'approved',
    createdBy: 'Indra Gunawan',
    company: 'maju'
  },
  // Andika Perkasa
  {
    id: 'TRX-015',
    date: '07/12/2024',
    description: 'Ekspor Produk Tekstil ke Malaysia',
    category: 'penjualan',
    department: 'marketing',
    amount: 320000000,
    type: 'income',
    status: 'approved',
    createdBy: 'Andika Pratama',
    company: 'andika'
  }
];

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
  type: 'create' | 'update' | 'delete' | 'export';
}

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'AUDIT-001',
    timestamp: '09/12/2024 14:32 WIB',
    user: 'Andi Wijaya',
    action: 'Membuat Transaksi',
    details: 'TRX-001 - Penjualan Produk Digital - Paket Premium (Rp 45.000.000)',
    type: 'create'
  },
  {
    id: 'AUDIT-002',
    timestamp: '09/12/2024 13:15 WIB',
    user: 'Dewi Kartika',
    action: 'Mengekspor Laporan',
    details: 'Laporan Laba Rugi - November 2024 (PDF)',
    type: 'export'
  },
  {
    id: 'AUDIT-003',
    timestamp: '09/12/2024 11:45 WIB',
    user: 'Siti Nurhaliza',
    action: 'Mengubah Transaksi',
    details: 'TRX-002 - Gaji Karyawan (Status: Disetujui)',
    type: 'update'
  },
  {
    id: 'AUDIT-004',
    timestamp: '09/12/2024 10:20 WIB',
    user: 'Budi Santoso',
    action: 'Menghapus Transaksi',
    details: 'TRX-999 - Biaya Testing Duplikat',
    type: 'delete'
  },
  {
    id: 'AUDIT-005',
    timestamp: '08/12/2024 16:50 WIB',
    user: 'Rina Maharani',
    action: 'Membuat Transaksi',
    details: 'TRX-006 - Pembelian Lisensi Software (Rp 5.400.000)',
    type: 'create'
  },
  {
    id: 'AUDIT-006',
    timestamp: '08/12/2024 14:30 WIB',
    user: 'Admin User',
    action: 'Mengubah Pengaturan',
    details: 'Periode Akuntansi: Januari - Desember 2025',
    type: 'update'
  },
  {
    id: 'AUDIT-007',
    timestamp: '07/12/2024 09:15 WIB',
    user: 'Dewi Kartika',
    action: 'Mengekspor Laporan',
    details: 'Laporan Neraca - Q4 2024 (Excel)',
    type: 'export'
  }
];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  // Assuming input is DD/MM/YYYY
  return dateString;
};

export const formatDateTime = (dateString: string): string => {
  // Format: DD/MM/YYYY HH:mm WIB
  return `${dateString} WIB`;
};

export const getCategoryLabel = (value: string): string => {
  const cat = categories.find(c => c.value === value);
  return cat ? cat.label : value;
};

export const getDepartmentLabel = (value: string): string => {
  const dept = departments.find(d => d.value === value);
  return dept ? dept.label : value;
};

// Mock Notifications
export interface NotificationItem {
  id: string;
  type: 'warning' | 'info' | 'success' | 'urgent';
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionLabel?: string;
}

export const mockNotifications: NotificationItem[] = [
  {
    id: 'NOTIF-001',
    type: 'urgent',
    title: 'Invoice Jatuh Tempo',
    message: 'Invoice #INV-1234 untuk PT Maju Jaya akan jatuh tempo dalam 2 hari',
    time: '5 menit lalu',
    read: false,
    actionLabel: 'Lihat Detail'
  },
  {
    id: 'NOTIF-002',
    type: 'warning',
    title: 'Anggaran Hampir Habis',
    message: 'Anggaran Marketing telah terpakai 85% dari total Rp 50.000.000',
    time: '1 jam lalu',
    read: false,
    actionLabel: 'Cek Anggaran'
  },
  {
    id: 'NOTIF-003',
    type: 'success',
    title: 'Pembayaran Diterima',
    message: 'Pembayaran sebesar Rp 45.000.000 dari PT Sentosa telah diterima',
    time: '3 jam lalu',
    read: true
  },
  {
    id: 'NOTIF-004',
    type: 'info',
    title: 'Laporan Bulanan Siap',
    message: 'Laporan keuangan bulan November 2024 siap untuk diunduh',
    time: '5 jam lalu',
    read: true,
    actionLabel: 'Unduh Laporan'
  },
  {
    id: 'NOTIF-005',
    type: 'urgent',
    title: 'Tagihan Overdue',
    message: 'Tagihan #BILL-5678 sudah melewati jatuh tempo 3 hari',
    time: '1 hari lalu',
    read: false,
    actionLabel: 'Hubungi Klien'
  }
];