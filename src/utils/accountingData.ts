// Chart of Accounts - Bagan Akun Standar Indonesia
export interface Account {
  code: string;
  name: string;
  category: 'Aset' | 'Liabilitas' | 'Ekuitas' | 'Pendapatan' | 'Beban';
  type: 'Debit' | 'Kredit';
  balance: number;
  parent?: string;
  isActive: boolean;
}

export const chartOfAccounts: Account[] = [
  // ASET (1xxx)
  { code: '1000', name: 'ASET', category: 'Aset', type: 'Debit', balance: 0, isActive: true },
  { code: '1100', name: 'Aset Lancar', category: 'Aset', type: 'Debit', balance: 0, parent: '1000', isActive: true },
  { code: '1110', name: 'Kas', category: 'Aset', type: 'Debit', balance: 125000000, parent: '1100', isActive: true },
  { code: '1120', name: 'Bank BCA', category: 'Aset', type: 'Debit', balance: 425000000, parent: '1100', isActive: true },
  { code: '1121', name: 'Bank Mandiri', category: 'Aset', type: 'Debit', balance: 280000000, parent: '1100', isActive: true },
  { code: '1122', name: 'Bank BNI', category: 'Aset', type: 'Debit', balance: 150000000, parent: '1100', isActive: true },
  { code: '1130', name: 'Piutang Usaha', category: 'Aset', type: 'Debit', balance: 185000000, parent: '1100', isActive: true },
  { code: '1140', name: 'Persediaan', category: 'Aset', type: 'Debit', balance: 95000000, parent: '1100', isActive: true },
  { code: '1150', name: 'Uang Muka', category: 'Aset', type: 'Debit', balance: 25000000, parent: '1100', isActive: true },
  
  { code: '1200', name: 'Aset Tetap', category: 'Aset', type: 'Debit', balance: 0, parent: '1000', isActive: true },
  { code: '1210', name: 'Tanah', category: 'Aset', type: 'Debit', balance: 500000000, parent: '1200', isActive: true },
  { code: '1220', name: 'Bangunan', category: 'Aset', type: 'Debit', balance: 750000000, parent: '1200', isActive: true },
  { code: '1230', name: 'Kendaraan', category: 'Aset', type: 'Debit', balance: 250000000, parent: '1200', isActive: true },
  { code: '1240', name: 'Peralatan Kantor', category: 'Aset', type: 'Debit', balance: 85000000, parent: '1200', isActive: true },
  { code: '1250', name: 'Akumulasi Penyusutan', category: 'Aset', type: 'Kredit', balance: -125000000, parent: '1200', isActive: true },

  // LIABILITAS (2xxx)
  { code: '2000', name: 'LIABILITAS', category: 'Liabilitas', type: 'Kredit', balance: 0, isActive: true },
  { code: '2100', name: 'Liabilitas Jangka Pendek', category: 'Liabilitas', type: 'Kredit', balance: 0, parent: '2000', isActive: true },
  { code: '2110', name: 'Hutang Usaha', category: 'Liabilitas', type: 'Kredit', balance: 125000000, parent: '2100', isActive: true },
  { code: '2120', name: 'Hutang Gaji', category: 'Liabilitas', type: 'Kredit', balance: 45000000, parent: '2100', isActive: true },
  { code: '2130', name: 'Hutang Pajak', category: 'Liabilitas', type: 'Kredit', balance: 28000000, parent: '2100', isActive: true },
  { code: '2140', name: 'Uang Muka Pelanggan', category: 'Liabilitas', type: 'Kredit', balance: 35000000, parent: '2100', isActive: true },
  
  { code: '2200', name: 'Liabilitas Jangka Panjang', category: 'Liabilitas', type: 'Kredit', balance: 0, parent: '2000', isActive: true },
  { code: '2210', name: 'Pinjaman Bank', category: 'Liabilitas', type: 'Kredit', balance: 350000000, parent: '2200', isActive: true },

  // EKUITAS (3xxx)
  { code: '3000', name: 'EKUITAS', category: 'Ekuitas', type: 'Kredit', balance: 0, isActive: true },
  { code: '3100', name: 'Modal Saham', category: 'Ekuitas', type: 'Kredit', balance: 1000000000, parent: '3000', isActive: true },
  { code: '3200', name: 'Laba Ditahan', category: 'Ekuitas', type: 'Kredit', balance: 425000000, parent: '3000', isActive: true },
  { code: '3300', name: 'Laba Tahun Berjalan', category: 'Ekuitas', type: 'Kredit', balance: 89350000, parent: '3000', isActive: true },

  // PENDAPATAN (4xxx)
  { code: '4000', name: 'PENDAPATAN', category: 'Pendapatan', type: 'Kredit', balance: 0, isActive: true },
  { code: '4100', name: 'Pendapatan Usaha', category: 'Pendapatan', type: 'Kredit', balance: 0, parent: '4000', isActive: true },
  { code: '4110', name: 'Pendapatan Jasa Konsultasi', category: 'Pendapatan', type: 'Kredit', balance: 845000000, parent: '4100', isActive: true },
  { code: '4120', name: 'Pendapatan Jasa Audit', category: 'Pendapatan', type: 'Kredit', balance: 625000000, parent: '4100', isActive: true },
  { code: '4130', name: 'Pendapatan Pelatihan', category: 'Pendapatan', type: 'Kredit', balance: 285000000, parent: '4100', isActive: true },
  
  { code: '4200', name: 'Pendapatan Lain-lain', category: 'Pendapatan', type: 'Kredit', balance: 0, parent: '4000', isActive: true },
  { code: '4210', name: 'Pendapatan Bunga', category: 'Pendapatan', type: 'Kredit', balance: 12500000, parent: '4200', isActive: true },

  // BEBAN (5xxx)
  { code: '5000', name: 'BEBAN', category: 'Beban', type: 'Debit', balance: 0, isActive: true },
  { code: '5100', name: 'Beban Operasional', category: 'Beban', type: 'Debit', balance: 0, parent: '5000', isActive: true },
  { code: '5110', name: 'Beban Gaji', category: 'Beban', type: 'Debit', balance: 625000000, parent: '5100', isActive: true },
  { code: '5120', name: 'Beban Sewa Kantor', category: 'Beban', type: 'Debit', balance: 125000000, parent: '5100', isActive: true },
  { code: '5130', name: 'Beban Utilitas', category: 'Beban', type: 'Debit', balance: 45000000, parent: '5100', isActive: true },
  { code: '5140', name: 'Beban Perlengkapan', category: 'Beban', type: 'Debit', balance: 28000000, parent: '5100', isActive: true },
  { code: '5150', name: 'Beban Perjalanan Dinas', category: 'Beban', type: 'Debit', balance: 65000000, parent: '5100', isActive: true },
  { code: '5160', name: 'Beban Software & IT', category: 'Beban', type: 'Debit', balance: 85000000, parent: '5100', isActive: true },
  
  { code: '5200', name: 'Beban Lain-lain', category: 'Beban', type: 'Debit', balance: 0, parent: '5000', isActive: true },
  { code: '5210', name: 'Beban Bunga', category: 'Beban', type: 'Debit', balance: 18000000, parent: '5200', isActive: true },
  { code: '5220', name: 'Beban Penyusutan', category: 'Beban', type: 'Debit', balance: 42000000, parent: '5200', isActive: true },
];

// Journal Entry for double-entry bookkeeping
export interface JournalEntry {
  id: string;
  date: string;
  description: string;
  reference: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  company: string;
  createdBy: string;
}

export const journalEntries: JournalEntry[] = [
  {
    id: 'JE-001',
    date: '2024-12-09',
    description: 'Jasa Konsultasi Akuntansi PT Indofood',
    reference: 'INV-2024-001',
    debitAccount: '1120',
    creditAccount: '4110',
    amount: 35000000,
    company: 'PT FinAcc Solutions',
    createdBy: 'Rina Hartono'
  },
  {
    id: 'JE-002',
    date: '2024-12-08',
    description: 'Pembelian Software Akuntansi',
    reference: 'PO-2024-045',
    debitAccount: '5160',
    creditAccount: '1120',
    amount: 25000000,
    company: 'PT FinAcc Solutions',
    createdBy: 'Ahmad Sudrajat'
  },
  {
    id: 'JE-003',
    date: '2024-12-07',
    description: 'Pendapatan Audit Keuangan PT Astra',
    reference: 'INV-2024-002',
    debitAccount: '1120',
    creditAccount: '4120',
    amount: 48000000,
    company: 'PT FinAcc Solutions',
    createdBy: 'Rina Hartono'
  },
  {
    id: 'JE-004',
    date: '2024-12-06',
    description: 'Pembayaran Gaji Konsultan Senior',
    reference: 'PAY-2024-12',
    debitAccount: '5110',
    creditAccount: '1120',
    amount: 45000000,
    company: 'PT FinAcc Solutions',
    createdBy: 'Lisa Permata'
  },
  {
    id: 'JE-005',
    date: '2024-12-05',
    description: 'Biaya Pelatihan Sertifikasi CPA',
    reference: 'TRN-2024-008',
    debitAccount: '5100',
    creditAccount: '1120',
    amount: 18000000,
    company: 'PT FinAcc Solutions',
    createdBy: 'Lisa Permata'
  },
  {
    id: 'JE-006',
    date: '2024-12-04',
    description: 'Pendapatan Jasa Pelatihan Akuntansi',
    reference: 'INV-2024-003',
    debitAccount: '1121',
    creditAccount: '4130',
    amount: 22000000,
    company: 'PT FinAcc Solutions',
    createdBy: 'Rina Hartono'
  },
  {
    id: 'JE-007',
    date: '2024-12-03',
    description: 'Pembayaran Sewa Kantor - Desember',
    reference: 'RENT-2024-12',
    debitAccount: '5120',
    creditAccount: '1120',
    amount: 12500000,
    company: 'PT FinAcc Solutions',
    createdBy: 'Ahmad Sudrajat'
  },
  {
    id: 'JE-008',
    date: '2024-12-02',
    description: 'Pendapatan Konsultasi Pajak',
    reference: 'INV-2024-004',
    debitAccount: '1120',
    creditAccount: '4110',
    amount: 28000000,
    company: 'PT FinAcc Solutions',
    createdBy: 'Rina Hartono'
  },
  {
    id: 'JE-009',
    date: '2024-12-01',
    description: 'Pembayaran Utilitas Kantor',
    reference: 'UTIL-2024-12',
    debitAccount: '5130',
    creditAccount: '1120',
    amount: 4500000,
    company: 'PT FinAcc Solutions',
    createdBy: 'Ahmad Sudrajat'
  },
  {
    id: 'JE-010',
    date: '2024-11-30',
    description: 'Pendapatan Bunga Bank BCA',
    reference: 'INT-BCA-11',
    debitAccount: '1120',
    creditAccount: '4210',
    amount: 2500000,
    company: 'PT FinAcc Solutions',
    createdBy: 'System'
  }
];

// Bank Transaction for reconciliation
export interface BankTransaction {
  id: string;
  date: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
  matched: boolean;
  matchedJournalId?: string;
  bank: string;
}

export const bankTransactions: BankTransaction[] = [
  {
    id: 'BNK-001',
    date: '2024-12-09',
    description: 'Transfer Masuk - PT Indofood',
    debit: 35000000,
    credit: 0,
    balance: 425000000,
    matched: true,
    matchedJournalId: 'JE-001',
    bank: 'Bank BCA'
  },
  {
    id: 'BNK-002',
    date: '2024-12-08',
    description: 'Pembayaran - Software License',
    debit: 0,
    credit: 25000000,
    balance: 390000000,
    matched: true,
    matchedJournalId: 'JE-002',
    bank: 'Bank BCA'
  },
  {
    id: 'BNK-003',
    date: '2024-12-07',
    description: 'Transfer Masuk - PT Astra',
    debit: 48000000,
    credit: 0,
    balance: 415000000,
    matched: true,
    matchedJournalId: 'JE-003',
    bank: 'Bank BCA'
  },
  {
    id: 'BNK-004',
    date: '2024-12-06',
    description: 'Payroll - Gaji Karyawan',
    debit: 0,
    credit: 45000000,
    balance: 367000000,
    matched: true,
    matchedJournalId: 'JE-004',
    bank: 'Bank BCA'
  },
  {
    id: 'BNK-005',
    date: '2024-12-05',
    description: 'Transfer - Biaya Pelatihan',
    debit: 0,
    credit: 18000000,
    balance: 412000000,
    matched: false,
    bank: 'Bank BCA'
  },
  {
    id: 'BNK-006',
    date: '2024-12-04',
    description: 'Biaya Admin Bank',
    debit: 0,
    credit: 6500,
    balance: 430000000,
    matched: false,
    bank: 'Bank BCA'
  },
  {
    id: 'BNK-007',
    date: '2024-12-03',
    description: 'Transfer - Sewa Kantor',
    debit: 0,
    credit: 12500000,
    balance: 412500000,
    matched: true,
    matchedJournalId: 'JE-007',
    bank: 'Bank BCA'
  },
  {
    id: 'BNK-008',
    date: '2024-12-02',
    description: 'Transfer Masuk - Konsultasi Pajak',
    debit: 28000000,
    credit: 0,
    balance: 425000000,
    matched: true,
    matchedJournalId: 'JE-008',
    bank: 'Bank BCA'
  },
  {
    id: 'BNK-009',
    date: '2024-12-01',
    description: 'Pembayaran Listrik & Air',
    debit: 0,
    credit: 4500000,
    balance: 397000000,
    matched: true,
    matchedJournalId: 'JE-009',
    bank: 'Bank BCA'
  },
  {
    id: 'BNK-010',
    date: '2024-11-30',
    description: 'Bunga Bank',
    debit: 2500000,
    credit: 0,
    balance: 401500000,
    matched: true,
    matchedJournalId: 'JE-010',
    bank: 'Bank BCA'
  }
];

export function getAccountByCode(code: string): Account | undefined {
  return chartOfAccounts.find(acc => acc.code === code);
}

export function calculateTrialBalance() {
  const trialBalance = chartOfAccounts
    .filter(acc => !acc.parent || acc.code.length === 4) // Only leaf accounts
    .map(acc => ({
      ...acc,
      debit: acc.type === 'Debit' && acc.balance >= 0 ? acc.balance : acc.type === 'Kredit' && acc.balance < 0 ? Math.abs(acc.balance) : 0,
      credit: acc.type === 'Kredit' && acc.balance >= 0 ? acc.balance : acc.type === 'Debit' && acc.balance < 0 ? Math.abs(acc.balance) : 0
    }));

  const totalDebit = trialBalance.reduce((sum, acc) => sum + acc.debit, 0);
  const totalCredit = trialBalance.reduce((sum, acc) => sum + acc.credit, 0);

  return {
    accounts: trialBalance,
    totalDebit,
    totalCredit,
    balanced: Math.abs(totalDebit - totalCredit) < 1 // Allow for rounding
  };
}
