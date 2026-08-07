// Reports and PDF Generation
async function generateCustomerReport() {
  const customerId = prompt('أدخل معرف العميل:');
  if (!customerId) return;
  
  try {
    const response = await fetch(`/api/reports/customer/${customerId}`);
    const data = await response.json();
    
    // Generate PDF
    const pdf = await generatePDF(data, 'customer');
    downloadPDF(pdf, `customer_report_${customerId}.pdf`);
    
    // Send via WhatsApp and Email
    sendViaWhatsApp(data.customer.phone, pdf);
    sendViaEmail(data.customer.email, pdf);
  } catch (err) {
    alert('خطأ: ' + err.message);
  }
}

async function generateSupplierReport() {
  const supplierId = prompt('أدخل معرف المورد:');
  if (!supplierId) return;
  
  try {
    const response = await fetch(`/api/reports/supplier/${supplierId}`);
    const data = await response.json();
    
    // Generate PDF
    const pdf = await generatePDF(data, 'supplier');
    downloadPDF(pdf, `supplier_report_${supplierId}.pdf`);
  } catch (err) {
    alert('خطأ: ' + err.message);
  }
}

function generatePDF(data, type) {
  // Create PDF using PDFKit (server-side)
  return new Promise((resolve, reject) => {
    fetch('/api/reports/generate-pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data, type, language: currentLanguage })
    })
      .then(res => res.blob())
      .then(blob => resolve(blob))
      .catch(reject);
  });
}

function downloadPDF(blob, filename) {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}

async function sendViaWhatsApp(phone, pdfBlob) {
  const formData = new FormData();
  formData.append('phone', phone);
  formData.append('pdf', pdfBlob);
  
  try {
    const response = await fetch('/api/whatsapp/send', {
      method: 'POST',
      body: formData
    });
    
    if (response.ok) {
      alert('تم الإرسال عبر واتس آب بنجاح');
    }
  } catch (err) {
    console.error('Error sending via WhatsApp:', err);
  }
}

async function sendViaEmail(email, pdfBlob) {
  const formData = new FormData();
  formData.append('email', email);
  formData.append('pdf', pdfBlob);
  
  try {
    const response = await fetch('/api/email/send', {
      method: 'POST',
      body: formData
    });
    
    if (response.ok) {
      alert('تم الإرسال عبر البريد بنجاح');
    }
  } catch (err) {
    console.error('Error sending via Email:', err);
  }
}

function exportToCSV() {
  const data = {
    customers,
    suppliers,
    transactions,
    payments
  };
  
  let csv = 'العملاء\n';
  csv += 'الاسم,الهاتف,المدينة,الرصيد\n';
  customers.forEach(c => {
    csv += `${c.name},${c.phone || ''},${c.city || ''},${c.balance}\n`;
  });
  
  csv += '\nالموردون\n';
  csv += 'الاسم,الهاتف,البريد\n';
  suppliers.forEach(s => {
    csv += `${s.name},${s.phone || ''},${s.email || ''}\n`;
  });
  
  downloadCSV(csv, 'wholesale_data.csv');
}

function exportToJSON() {
  const data = {
    customers,
    suppliers,
    transactions,
    payments,
    exportDate: new Date().toISOString()
  };
  
  const json = JSON.stringify(data, null, 2);
  downloadJSON(json, 'wholesale_data.json');
}

function downloadCSV(csv, filename) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function downloadJSON(json, filename) {
  const blob = new Blob([json], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
