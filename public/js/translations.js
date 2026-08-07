// Language translations
const translations = {
  ar: {
    dashboard: 'لوحة التحكم',
    customers: 'العملاء',
    suppliers: 'الموردون',
    transactions: 'العمليات',
    payments: 'الدفعات',
    reports: 'التقارير',
    settings: 'الإعدادات',
    addCustomer: 'إضافة عميل',
    addSupplier: 'إضافة مورد',
    addTransaction: 'إضافة عملية',
    recordPayment: 'تسجيل دفعة',
    name: 'الاسم',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    address: 'العنوان',
    city: 'المدينة',
    balance: 'الرصيد',
    totalDebt: 'إجمالي الديون',
    totalPurchases: 'إجمالي المشتريات',
    totalPayments: 'إجمالي المدفوعات',
    quantity: 'الكمية',
    price: 'السعر',
    amount: 'المبلغ',
    paymentMethod: 'طريقة الدفع',
    date: 'التاريخ',
    save: 'حفظ',
    delete: 'حذف',
    edit: 'تعديل',
    cancel: 'إلغاء',
    generateReport: 'إنشاء تقرير',
    exportPDF: 'تصدير PDF',
    sendWhatsApp: 'إرسال واتس آب',
    sendEmail: 'إرسال بريد',
    offlineMode: 'وضع بدون إنترنت',
    backup: 'نسخة احتياطية',
    currency: 'دج'
  },
  fr: {
    dashboard: 'Tableau de bord',
    customers: 'Clients',
    suppliers: 'Fournisseurs',
    transactions: 'Transactions',
    payments: 'Paiements',
    reports: 'Rapports',
    settings: 'Paramètres',
    addCustomer: 'Ajouter un client',
    addSupplier: 'Ajouter un fournisseur',
    addTransaction: 'Ajouter une transaction',
    recordPayment: 'Enregistrer un paiement',
    name: 'Nom',
    phone: 'Téléphone',
    email: 'E-mail',
    address: 'Adresse',
    city: 'Ville',
    balance: 'Solde',
    totalDebt: 'Dette totale',
    totalPurchases: 'Total des achats',
    totalPayments: 'Total des paiements',
    quantity: 'Quantité',
    price: 'Prix',
    amount: 'Montant',
    paymentMethod: 'Mode de paiement',
    date: 'Date',
    save: 'Enregistrer',
    delete: 'Supprimer',
    edit: 'Modifier',
    cancel: 'Annuler',
    generateReport: 'Générer un rapport',
    exportPDF: 'Exporter en PDF',
    sendWhatsApp: 'Envoyer WhatsApp',
    sendEmail: 'Envoyer un e-mail',
    offlineMode: 'Mode hors ligne',
    backup: 'Sauvegarde',
    currency: 'DA'
  },
  en: {
    dashboard: 'Dashboard',
    customers: 'Customers',
    suppliers: 'Suppliers',
    transactions: 'Transactions',
    payments: 'Payments',
    reports: 'Reports',
    settings: 'Settings',
    addCustomer: 'Add Customer',
    addSupplier: 'Add Supplier',
    addTransaction: 'Add Transaction',
    recordPayment: 'Record Payment',
    name: 'Name',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    city: 'City',
    balance: 'Balance',
    totalDebt: 'Total Debt',
    totalPurchases: 'Total Purchases',
    totalPayments: 'Total Payments',
    quantity: 'Quantity',
    price: 'Price',
    amount: 'Amount',
    paymentMethod: 'Payment Method',
    date: 'Date',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    cancel: 'Cancel',
    generateReport: 'Generate Report',
    exportPDF: 'Export PDF',
    sendWhatsApp: 'Send WhatsApp',
    sendEmail: 'Send Email',
    offlineMode: 'Offline Mode',
    backup: 'Backup',
    currency: 'DA'
  }
};

let currentLanguage = localStorage.getItem('language') || 'ar';

function switchLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  
  if (lang === 'ar') {
    document.documentElement.lang = 'ar';
    document.body.dir = 'rtl';
    document.body.classList.remove('ltr');
  } else {
    document.documentElement.lang = lang;
    document.body.dir = 'ltr';
    document.body.classList.add('ltr');
  }
  
  updatePageLanguage();
}

function t(key) {
  return translations[currentLanguage][key] || translations['ar'][key];
}

function updatePageLanguage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
}

// Initialize language on page load
window.addEventListener('load', () => {
  switchLanguage(currentLanguage);
});
