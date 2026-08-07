// Main Application Logic
const API_BASE = '/api';
let customers = [];
let suppliers = [];
let transactions = [];
let payments = [];

// Load data on page load
window.addEventListener('load', () => {
  loadCustomers();
  loadSuppliers();
  loadTransactions();
  loadPayments();
  updateDashboard();
});

// CUSTOMERS
function loadCustomers() {
  fetch(`${API_BASE}/customers`)
    .then(res => res.json())
    .then(data => {
      customers = data;
      displayCustomers();
      populateCustomerSelects();
    })
    .catch(err => console.error('Error loading customers:', err));
}

function displayCustomers() {
  const tbody = document.querySelector('#customersTable tbody');
  tbody.innerHTML = customers.map(c => `
    <tr>
      <td>${c.name}</td>
      <td>${c.phone || '-'}</td>
      <td>${c.city || '-'}</td>
      <td>${c.balance.toFixed(2)} ${t('currency')}</td>
      <td>
        <button class="btn btn-info" onclick="viewCustomer(${c.id})">عرض</button>
        <button class="btn btn-warning" onclick="editCustomer(${c.id})">تعديل</button>
        <button class="btn btn-danger" onclick="deleteCustomer(${c.id})">حذف</button>
      </td>
    </tr>
  `).join('');
}

function openCustomerModal() {
  document.getElementById('customerId').value = '';
  document.getElementById('customerForm').reset();
  document.getElementById('customerModal').style.display = 'block';
}

function saveCustomer(event) {
  event.preventDefault();
  const id = document.getElementById('customerId').value;
  const data = {
    name: document.getElementById('customerName').value,
    phone: document.getElementById('customerPhone').value,
    email: document.getElementById('customerEmail').value,
    address: document.getElementById('customerAddress').value,
    city: document.getElementById('customerCity').value,
    credit_limit: parseFloat(document.getElementById('customerCreditLimit').value) || 0
  };

  const url = id ? `${API_BASE}/customers/${id}` : `${API_BASE}/customers`;
  const method = id ? 'PUT' : 'POST';

  fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(() => {
      loadCustomers();
      closeModal('customerModal');
      alert('تم الحفظ بنجاح');
    })
    .catch(err => alert('خطأ: ' + err.message));
}

function editCustomer(id) {
  const customer = customers.find(c => c.id === id);
  document.getElementById('customerId').value = id;
  document.getElementById('customerName').value = customer.name;
  document.getElementById('customerPhone').value = customer.phone || '';
  document.getElementById('customerEmail').value = customer.email || '';
  document.getElementById('customerAddress').value = customer.address || '';
  document.getElementById('customerCity').value = customer.city || '';
  document.getElementById('customerCreditLimit').value = customer.credit_limit || 0;
  document.getElementById('customerModal').style.display = 'block';
}

function deleteCustomer(id) {
  if (confirm('هل متأكد من حذف هذا العميل؟')) {
    fetch(`${API_BASE}/customers/${id}`, { method: 'DELETE' })
      .then(() => loadCustomers())
      .catch(err => alert('خطأ: ' + err.message));
  }
}

function viewCustomer(id) {
  // Implement customer details view
  alert('عرض تفاصيل العميل: ' + id);
}

// SUPPLIERS
function loadSuppliers() {
  fetch(`${API_BASE}/suppliers`)
    .then(res => res.json())
    .then(data => {
      suppliers = data;
      displaySuppliers();
    })
    .catch(err => console.error('Error loading suppliers:', err));
}

function displaySuppliers() {
  const tbody = document.querySelector('#suppliersTable tbody');
  tbody.innerHTML = suppliers.map(s => `
    <tr>
      <td>${s.name}</td>
      <td>${s.phone || '-'}</td>
      <td>${s.email || '-'}</td>
      <td>${s.balance.toFixed(2)} ${t('currency')}</td>
      <td>
        <button class="btn btn-warning" onclick="editSupplier(${s.id})">تعديل</button>
        <button class="btn btn-danger" onclick="deleteSupplier(${s.id})">حذف</button>
      </td>
    </tr>
  `).join('');
}

function openSupplierModal() {
  document.getElementById('supplierId').value = '';
  document.getElementById('supplierForm').reset();
  document.getElementById('supplierModal').style.display = 'block';
}

function saveSupplier(event) {
  event.preventDefault();
  const id = document.getElementById('supplierId').value;
  const data = {
    name: document.getElementById('supplierName').value,
    phone: document.getElementById('supplierPhone').value,
    email: document.getElementById('supplierEmail').value,
    address: document.getElementById('supplierAddress').value
  };

  const url = id ? `${API_BASE}/suppliers/${id}` : `${API_BASE}/suppliers`;
  const method = id ? 'PUT' : 'POST';

  fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(() => {
      loadSuppliers();
      closeModal('supplierModal');
      alert('تم الحفظ بنجاح');
    })
    .catch(err => alert('خطأ: ' + err.message));
}

function editSupplier(id) {
  const supplier = suppliers.find(s => s.id === id);
  document.getElementById('supplierId').value = id;
  document.getElementById('supplierName').value = supplier.name;
  document.getElementById('supplierPhone').value = supplier.phone || '';
  document.getElementById('supplierEmail').value = supplier.email || '';
  document.getElementById('supplierAddress').value = supplier.address || '';
  document.getElementById('supplierModal').style.display = 'block';
}

function deleteSupplier(id) {
  if (confirm('هل متأكد من حذف هذا المورد؟')) {
    fetch(`${API_BASE}/suppliers/${id}`, { method: 'DELETE' })
      .then(() => loadSuppliers())
      .catch(err => alert('خطأ: ' + err.message));
  }
}

// TRANSACTIONS
function loadTransactions() {
  fetch(`${API_BASE}/transactions`)
    .then(res => res.json())
    .then(data => {
      transactions = data;
      displayTransactions();
    })
    .catch(err => console.error('Error loading transactions:', err));
}

function displayTransactions() {
  const tbody = document.querySelector('#transactionsTable tbody');
  tbody.innerHTML = transactions.map(t => {
    const customer = customers.find(c => c.id === t.customer_id);
    return `
      <tr>
        <td>${customer ? customer.name : 'غير معروف'}</td>
        <td>${t.quantity}</td>
        <td>${t.price.toFixed(2)} ${t('currency')}</td>
        <td>${t.total_amount.toFixed(2)} ${t('currency')}</td>
        <td>${new Date(t.transaction_date).toLocaleDateString('ar-DZ')}</td>
      </tr>
    `;
  }).join('');
}

function openTransactionModal() {
  document.getElementById('transactionForm').reset();
  document.getElementById('transactionModal').style.display = 'block';
}

function saveTransaction(event) {
  event.preventDefault();
  const data = {
    customer_id: parseInt(document.getElementById('transactionCustomer').value),
    type: 'purchase',
    quantity: parseFloat(document.getElementById('transactionQty').value),
    price: parseFloat(document.getElementById('transactionPrice').value),
    description: document.getElementById('transactionDesc').value
  };

  fetch(`${API_BASE}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(() => {
      loadTransactions();
      loadCustomers();
      closeModal('transactionModal');
      alert('تم التسجيل بنجاح');
    })
    .catch(err => alert('خطأ: ' + err.message));
}

// PAYMENTS
function loadPayments() {
  fetch(`${API_BASE}/payments`)
    .then(res => res.json())
    .then(data => {
      payments = data;
      displayPayments();
    })
    .catch(err => console.error('Error loading payments:', err));
}

function displayPayments() {
  const tbody = document.querySelector('#paymentsTable tbody');
  tbody.innerHTML = payments.map(p => {
    const customer = customers.find(c => c.id === p.customer_id);
    return `
      <tr>
        <td>${customer ? customer.name : 'غير معروف'}</td>
        <td>${p.amount.toFixed(2)} ${t('currency')}</td>
        <td>${p.payment_method || '-'}</td>
        <td>${new Date(p.payment_date).toLocaleDateString('ar-DZ')}</td>
        <td>
          ${p.receipt_image ? '<a href="' + p.receipt_image + '" target="_blank">صورة</a>' : '-'}
        </td>
      </tr>
    `;
  }).join('');
}

function openPaymentModal() {
  document.getElementById('paymentForm').reset();
  document.getElementById('paymentModal').style.display = 'block';
}

function savePayment(event) {
  event.preventDefault();
  const fileInput = document.getElementById('paymentReceipt');
  let receiptBase64 = '';

  if (fileInput.files.length > 0) {
    const reader = new FileReader();
    reader.onload = () => {
      receiptBase64 = reader.result;
      submitPayment(receiptBase64);
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    submitPayment('');
  }

  function submitPayment(receipt) {
    const data = {
      customer_id: parseInt(document.getElementById('paymentCustomer').value),
      amount: parseFloat(document.getElementById('paymentAmount').value),
      payment_method: document.getElementById('paymentMethod').value,
      receipt_image: receipt,
      notes: document.getElementById('paymentNotes').value
    };

    fetch(`${API_BASE}/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(res => res.json())
      .then(() => {
        loadPayments();
        loadCustomers();
        closeModal('paymentModal');
        alert('تم تسجيل الدفعة بنجاح');
      })
      .catch(err => alert('خطأ: ' + err.message));
  }
}

// DASHBOARD
function updateDashboard() {
  const totalCustomers = customers.length;
  const totalDebts = customers.reduce((sum, c) => sum + c.balance, 0);
  const totalPurchases = customers.reduce((sum, c) => sum + c.total_purchases, 0);
  const totalPaymentAmount = customers.reduce((sum, c) => sum + c.total_payments, 0);

  document.getElementById('totalCustomers').textContent = totalCustomers;
  document.getElementById('totalDebts').textContent = totalDebts.toFixed(2) + ' ' + t('currency');
  document.getElementById('totalPurchases').textContent = totalPurchases.toFixed(2) + ' ' + t('currency');
  document.getElementById('totalPayments').textContent = totalPaymentAmount.toFixed(2) + ' ' + t('currency');
}

// UTILITIES
function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  event.target.closest('.nav-item').classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
}

window.onclick = (event) => {
  if (event.target.classList.contains('modal')) {
    event.target.style.display = 'none';
  }
};

function populateCustomerSelects() {
  const selects = ['transactionCustomer', 'paymentCustomer'];
  selects.forEach(selectId => {
    const select = document.getElementById(selectId);
    select.innerHTML = '<option value="">اختر عميل</option>';
    customers.forEach(c => {
      const option = document.createElement('option');
      option.value = c.id;
      option.textContent = c.name + ' (' + c.phone + ')';
      select.appendChild(option);
    });
  });
}
