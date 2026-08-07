// Offline Mode Support
const STORAGE_KEY = 'wholesale_app_data';
let isOnline = navigator.onLine;

// Service Worker Registration
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/js/sw.js').catch(err => {
    console.log('Service Worker registration failed:', err);
  });
}

// Monitor online/offline status
window.addEventListener('online', () => {
  isOnline = true;
  console.log('App is online');
  syncData();
});

window.addEventListener('offline', () => {
  isOnline = false;
  console.log('App is offline - using local storage');
});

// Save data locally
function saveToLocalStorage(key, data) {
  try {
    const storage = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    storage[key] = data;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storage));
  } catch (err) {
    console.error('Error saving to local storage:', err);
  }
}

// Get data from local storage
function getFromLocalStorage(key) {
  try {
    const storage = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return storage[key] || [];
  } catch (err) {
    console.error('Error reading from local storage:', err);
    return [];
  }
}

// Sync data with server
async function syncData() {
  if (!isOnline) return;
  
  try {
    // Sync pending transactions
    const pendingTransactions = getFromLocalStorage('pending_transactions');
    for (const transaction of pendingTransactions) {
      await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction)
      });
    }
    
    // Sync pending payments
    const pendingPayments = getFromLocalStorage('pending_payments');
    for (const payment of pendingPayments) {
      await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payment)
      });
    }
    
    // Clear pending items
    saveToLocalStorage('pending_transactions', []);
    saveToLocalStorage('pending_payments', []);
    
    console.log('Data synced successfully');
  } catch (err) {
    console.error('Error syncing data:', err);
  }
}

// Toggle offline mode
function toggleOfflineMode() {
  const offlineMode = document.getElementById('offlineMode').checked;
  localStorage.setItem('offlineMode', offlineMode);
  console.log('Offline mode:', offlineMode);
}

// Toggle auto backup
function toggleAutoBackup() {
  const autoBackup = document.getElementById('autoBackup').checked;
  localStorage.setItem('autoBackup', autoBackup);
  if (autoBackup) {
    setInterval(backupToGmail, 3600000); // Backup every hour
  }
}

// Backup to Gmail
async function backupToGmail() {
  try {
    const data = {
      customers,
      suppliers,
      transactions,
      payments,
      timestamp: new Date().toISOString()
    };
    
    // Send to server for Gmail backup
    const response = await fetch('/api/backup/gmail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    if (response.ok) {
      alert('تم النسخ الاحتياطي بنجاح إلى Gmail');
    }
  } catch (err) {
    console.error('Error backing up to Gmail:', err);
    alert('خطأ في النسخ الاحتياطي: ' + err.message);
  }
}

// Clear all data
function clearAllData() {
  if (confirm('هل متأكد؟ هذا الإجراء لا يمكن التراجع عنه!')) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
}
