import { formatCurrency } from './mockData';

// Export to CSV (Excel compatible)
export const exportToCSV = (data: any[], filename: string, headers?: string[]) => {
  if (data.length === 0) return;

  // Get headers from first object if not provided
  const csvHeaders = headers || Object.keys(data[0]);
  
  // Create CSV content
  const csvContent = [
    csvHeaders.join(','),
    ...data.map(row => 
      csvHeaders.map(header => {
        const value = row[header];
        // Escape commas and quotes
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  // Add BOM for Excel to recognize UTF-8
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadBlob(blob, `${filename}.csv`);
};

// Export to Excel (using HTML table format)
export const exportToExcel = (data: any[], filename: string, sheetName: string = 'Sheet1') => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  
  // Create HTML table
  let html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
    <head>
      <meta charset="utf-8">
      <!--[if gte mso 9]>
      <xml>
        <x:ExcelWorkbook>
          <x:ExcelWorksheets>
            <x:ExcelWorksheet>
              <x:Name>${sheetName}</x:Name>
              <x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>
            </x:ExcelWorksheet>
          </x:ExcelWorksheets>
        </x:ExcelWorkbook>
      </xml>
      <![endif]-->
      <style>
        table { border-collapse: collapse; width: 100%; }
        th { background-color: #D4AF37; color: white; font-weight: bold; padding: 8px; border: 1px solid #ddd; }
        td { padding: 8px; border: 1px solid #ddd; }
        .number { text-align: right; }
      </style>
    </head>
    <body>
      <table>
        <thead>
          <tr>
            ${headers.map(h => `<th>${h}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${data.map(row => `
            <tr>
              ${headers.map(h => {
                const value = row[h];
                const isNumber = typeof value === 'number';
                return `<td class="${isNumber ? 'number' : ''}">${value}</td>`;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </body>
    </html>
  `;

  const blob = new Blob([html], { type: 'application/vnd.ms-excel' });
  downloadBlob(blob, `${filename}.xls`);
};

// Export to PDF (using print)
export const exportToPDF = (elementId: string, filename: string) => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error('Element not found');
    return;
  }

  // Create a new window for printing
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  // Clone the element
  const clone = element.cloneNode(true) as HTMLElement;
  
  // Create print document
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${filename}</title>
      <meta charset="utf-8">
      <style>
        @page { size: A4; margin: 20mm; }
        body { 
          font-family: 'Inter', sans-serif; 
          padding: 20px;
          color: #0F172A;
        }
        table { 
          width: 100%; 
          border-collapse: collapse; 
          margin: 20px 0;
          font-size: 12px;
        }
        th { 
          background-color: #1e3a5f; 
          color: white; 
          padding: 10px; 
          border: 1px solid #ddd;
          text-align: left;
        }
        td { 
          padding: 8px; 
          border: 1px solid #ddd; 
        }
        .header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 2px solid #D4AF37;
        }
        .logo { font-size: 24px; font-weight: bold; color: #1e3a5f; }
        .stat-card {
          border: 1px solid #ddd;
          padding: 15px;
          margin: 10px 0;
          border-radius: 8px;
        }
        @media print {
          button { display: none; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      ${clone.innerHTML}
      <script>
        window.onload = function() {
          window.print();
          window.onafterprint = function() {
            window.close();
          };
        };
      </script>
    </body>
    </html>
  `);
  
  printWindow.document.close();
};

// Helper function to download blob
const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Format transaction data for export
export const formatTransactionsForExport = (transactions: any[]) => {
  return transactions.map(t => ({
    'ID': t.id,
    'Tanggal': t.date,
    'Deskripsi': t.description,
    'Kategori': t.category,
    'Departemen': t.department,
    'Jumlah': formatCurrency(t.amount),
    'Tipe': t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
    'Status': t.status === 'approved' ? 'Disetujui' : t.status === 'pending' ? 'Tertunda' : 'Ditolak',
    'Dibuat Oleh': t.createdBy
  }));
};

// Format audit logs for export
export const formatAuditLogsForExport = (logs: any[]) => {
  return logs.map(log => ({
    'ID': log.id,
    'Waktu': log.timestamp,
    'Pengguna': log.user,
    'Aksi': log.action,
    'Detail': log.details,
    'Tipe': log.type
  }));
};

// Generate invoice PDF content
export const generateInvoicePDF = (invoiceData: any) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const itemsHtml = invoiceData.items.map((item: any, index: number) => `
    <tr>
      <td style="text-align: center;">${index + 1}</td>
      <td>${item.description}</td>
      <td style="text-align: center;">${item.quantity}</td>
      <td style="text-align: right;">${formatCurrency(item.price)}</td>
      <td style="text-align: right;">${formatCurrency(item.quantity * item.price)}</td>
    </tr>
  `).join('');

  const subtotal = invoiceData.items.reduce((sum: number, item: any) => sum + (item.quantity * item.price), 0);
  const taxAmount = subtotal * (invoiceData.taxRate / 100);
  const total = subtotal + taxAmount - (invoiceData.discount || 0);

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice ${invoiceData.invoiceNumber}</title>
      <meta charset="utf-8">
      <style>
        @page { size: A4; margin: 20mm; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: 'Inter', -apple-system, sans-serif; 
          padding: 40px;
          color: #0F172A;
          line-height: 1.6;
        }
        .header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 40px;
          padding-bottom: 20px;
          border-bottom: 3px solid #D4AF37;
        }
        .company-info {
          flex: 1;
        }
        .company-name {
          font-size: 28px;
          font-weight: bold;
          color: #1e3a5f;
          margin-bottom: 10px;
        }
        .invoice-title {
          text-align: right;
          font-size: 32px;
          font-weight: bold;
          color: #1e3a5f;
        }
        .invoice-meta {
          text-align: right;
          color: #64748B;
          font-size: 14px;
        }
        .section {
          margin: 30px 0;
        }
        .section-title {
          font-weight: 600;
          color: #1e3a5f;
          margin-bottom: 10px;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        .info-box {
          background: #F8FAFC;
          padding: 20px;
          border-radius: 8px;
          border-left: 4px solid #D4AF37;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
        }
        thead {
          background: #1e3a5f;
          color: white;
        }
        th {
          padding: 12px;
          text-align: left;
          font-weight: 600;
          font-size: 13px;
        }
        td {
          padding: 12px;
          border-bottom: 1px solid #E2E8F0;
        }
        tbody tr:hover {
          background: #F8FAFC;
        }
        .totals {
          margin-top: 30px;
          float: right;
          width: 350px;
        }
        .total-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #E2E8F0;
        }
        .total-row.final {
          border-top: 3px solid #D4AF37;
          border-bottom: 3px solid #D4AF37;
          margin-top: 10px;
          padding: 15px 0;
          font-size: 18px;
          font-weight: bold;
          color: #1e3a5f;
        }
        .notes {
          clear: both;
          margin-top: 50px;
          padding-top: 30px;
          border-top: 1px solid #E2E8F0;
        }
        .footer {
          margin-top: 60px;
          padding-top: 20px;
          border-top: 2px solid #E2E8F0;
          text-align: center;
          color: #64748B;
          font-size: 12px;
        }
        @media print {
          body { padding: 20px; }
          button { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="company-info">
          <div class="company-name">FINEXA</div>
          <p style="color: #64748B; font-size: 14px;">FinanceFlow Management System</p>
          <p style="color: #64748B; font-size: 13px; margin-top: 10px;">
            Jl. Sudirman No. 123<br>
            Jakarta Selatan 12190<br>
            Indonesia
          </p>
        </div>
        <div>
          <div class="invoice-title">INVOICE</div>
          <div class="invoice-meta">
            <p><strong>#${invoiceData.invoiceNumber}</strong></p>
            <p>${invoiceData.date}</p>
          </div>
        </div>
      </div>

      <div class="info-grid">
        <div class="info-box">
          <div class="section-title">Tagihan Kepada</div>
          <p style="font-weight: 600; margin-bottom: 5px;">${invoiceData.clientName}</p>
          <p style="color: #64748B; font-size: 14px;">${invoiceData.clientAddress || '-'}</p>
          ${invoiceData.clientEmail ? `<p style="color: #64748B; font-size: 14px; margin-top: 5px;">${invoiceData.clientEmail}</p>` : ''}
        </div>
        <div class="info-box">
          <div class="section-title">Detail Pembayaran</div>
          <p style="color: #64748B; font-size: 14px;">Tanggal Jatuh Tempo</p>
          <p style="font-weight: 600; margin-bottom: 10px;">${invoiceData.dueDate}</p>
          ${invoiceData.paymentMethod ? `
            <p style="color: #64748B; font-size: 14px;">Metode Pembayaran</p>
            <p style="font-weight: 600;">${invoiceData.paymentMethod}</p>
          ` : ''}
        </div>
      </div>

      <div class="section">
        <table>
          <thead>
            <tr>
              <th style="width: 50px; text-align: center;">#</th>
              <th>Deskripsi</th>
              <th style="width: 80px; text-align: center;">Qty</th>
              <th style="width: 150px; text-align: right;">Harga Satuan</th>
              <th style="width: 150px; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
      </div>

      <div class="totals">
        <div class="total-row">
          <span>Subtotal</span>
          <span>${formatCurrency(subtotal)}</span>
        </div>
        ${invoiceData.discount > 0 ? `
          <div class="total-row">
            <span>Diskon</span>
            <span>-${formatCurrency(invoiceData.discount)}</span>
          </div>
        ` : ''}
        <div class="total-row">
          <span>Pajak (${invoiceData.taxRate}%)</span>
          <span>${formatCurrency(taxAmount)}</span>
        </div>
        <div class="total-row final">
          <span>TOTAL</span>
          <span>${formatCurrency(total)}</span>
        </div>
      </div>

      ${invoiceData.notes ? `
        <div class="notes">
          <div class="section-title">Catatan</div>
          <p style="color: #64748B; font-size: 14px; white-space: pre-wrap;">${invoiceData.notes}</p>
        </div>
      ` : ''}

      <div class="footer">
        <p>Terima kasih atas kepercayaan Anda!</p>
        <p style="margin-top: 5px;">Dokumen ini dibuat secara otomatis oleh FinanceFlow System</p>
      </div>

      <script>
        window.onload = function() {
          window.print();
          window.onafterprint = function() {
            window.close();
          };
        };
      </script>
    </body>
    </html>
  `);
  
  printWindow.document.close();
};
