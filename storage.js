/**
 * IndexedDB Storage & Utilities for Foot Mantra Audit
 * Stores shops, audits, security config, settings, and compressed photos locally.
 * Works 100% offline with zero backend cost.
 */
const FMStorage = (() => {
  const DB_NAME = 'foot_mantra_audit_db';
  const DB_VERSION = 1;
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('shops')) {
          db.createObjectStore('shops', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('audits')) {
          const store = db.createObjectStore('audits', { keyPath: 'id' });
          store.createIndex('month', 'month', { unique: false });
          store.createIndex('shopId', 'shopId', { unique: false });
        }
        if (!db.objectStoreNames.contains('meta')) {
          db.createObjectStore('meta', { keyPath: 'key' });
        }
      };

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  function tx(storeName, mode, operation) {
    return openDB().then(
      (db) =>
        new Promise((resolve, reject) => {
          const transaction = db.transaction(storeName, mode);
          const store = transaction.objectStore(storeName);
          const req = operation(store);
          transaction.oncomplete = () => resolve(req?.result);
          transaction.onerror = () => reject(transaction.error || req?.error);
        })
    );
  }

  async function initIfEmpty() {
    const initialized = await tx('meta', 'readonly', (s) => s.get('initialized'));
    if (!initialized) {
      const seed = createSeedData();
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const transaction = db.transaction(['shops', 'audits', 'meta'], 'readwrite');
        for (const shop of seed.shops) transaction.objectStore('shops').put(shop);
        for (const audit of seed.audits) transaction.objectStore('audits').put(audit);
        transaction.objectStore('meta').put({ key: 'initialized', value: true, at: new Date().toISOString() });
        transaction.objectStore('meta').put({
          key: 'settings',
          auditorName: 'Area Manager',
          targetShops: DEFAULT_TARGET_SHOPS,
          autoLockMinutes: 15
        });
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });
    } else {
      // Upgrade path: if older version only had the 1 sample Tambaram shop, gently add the other 9 official Chennai branches
      const migrated = await tx('meta', 'readonly', (s) => s.get('chennai10_synced'));
      if (!migrated) {
        const existingShops = await getShops();
        if (existingShops.length <= 1) {
          await loadOfficialChennaiBranches(false);
        }
        await tx('meta', 'readwrite', (s) => s.put({ key: 'chennai10_synced', value: true, at: new Date().toISOString() }));
      }
    }
  }

  async function loadOfficialChennaiBranches(overwriteExisting = false) {
    const existing = await getShops();
    const existingByName = new Map(existing.map((s) => [s.name.toLowerCase().trim(), s]));
    const now = new Date().toISOString();
    let added = 0;

    for (const branch of OFFICIAL_CHENNAI_BRANCHES) {
      const match = existing.find(
        (s) => s.id === branch.id || s.name.toLowerCase().trim() === branch.name.toLowerCase().trim()
      );
      if (match && !overwriteExisting) {
        // Fill missing official details without wiping manager edits
        const updated = {
          ...match,
          phone: match.phone || branch.phone,
          address: match.address || branch.address,
          area: match.area || branch.area,
          hours: match.hours || branch.hours,
          sourceUrl: branch.sourceUrl
        };
        await saveShop(updated);
      } else if (!existingByName.has(branch.name.toLowerCase().trim()) || overwriteExisting) {
        await saveShop({
          ...branch,
          targetFrequency: 'Monthly',
          createdAt: now,
          isOfficialSeed: true
        });
        added++;
      }
    }
    return added;
  }

  // Shops
  const getShops = () => tx('shops', 'readonly', (s) => s.getAll());
  const saveShop = (shop) => tx('shops', 'readwrite', (s) => s.put(shop));
  const deleteShop = (id) => tx('shops', 'readwrite', (s) => s.delete(id));

  // Audits
  const getAudits = () => tx('audits', 'readonly', (s) => s.getAll());
  const getAudit = (id) => tx('audits', 'readonly', (s) => s.get(id));
  const saveAudit = (audit) => tx('audits', 'readwrite', (s) => s.put(audit));
  const deleteAudit = (id) => tx('audits', 'readwrite', (s) => s.delete(id));

  // Settings
  const getSettings = async () => {
    const s = await tx('meta', 'readonly', (st) => st.get('settings'));
    return s || { key: 'settings', auditorName: 'Area Manager', targetShops: DEFAULT_TARGET_SHOPS, autoLockMinutes: 15 };
  };
  const saveSettings = (settings) => tx('meta', 'readwrite', (s) => s.put({ ...settings, key: 'settings' }));

  // Security config (stores ONLY salted PBKDF2 hashes, never plain passwords)
  const getSecurityConfig = async () => {
    const c = await tx('meta', 'readonly', (st) => st.get('security'));
    return c || { key: 'security', enabled: false, skipped: false, auditorHash: null, ownerHash: null };
  };
  const saveSecurityConfig = (cfg) => tx('meta', 'readwrite', (s) => s.put({ ...cfg, key: 'security' }));

  // Backup / Restore
  async function exportAllData() {
    const [shops, audits, settings] = await Promise.all([getShops(), getAudits(), getSettings()]);
    return {
      app: 'FootMantraAudit',
      version: 2,
      exportedAt: new Date().toISOString(),
      settings,
      shops,
      audits
    };
  }

  async function importAllData(payload, mode = 'merge') {
    if (!payload || !Array.isArray(payload.shops) || !Array.isArray(payload.audits)) {
      throw new Error('Invalid backup file format.');
    }
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const transaction = db.transaction(['shops', 'audits', 'meta'], 'readwrite');
      const shopStore = transaction.objectStore('shops');
      const auditStore = transaction.objectStore('audits');
      if (mode === 'replace') {
        shopStore.clear();
        auditStore.clear();
      }
      for (const shop of payload.shops) {
        if (shop && shop.id) shopStore.put(shop);
      }
      for (const audit of payload.audits) {
        if (audit && audit.id) auditStore.put(audit);
      }
      if (payload.settings) {
        transaction.objectStore('meta').put({ ...payload.settings, key: 'settings' });
      }
      transaction.objectStore('meta').put({ key: 'initialized', value: true, at: new Date().toISOString() });
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
    });
  }

  async function clearAllData() {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const transaction = db.transaction(['shops', 'audits', 'meta'], 'readwrite');
      transaction.objectStore('shops').clear();
      transaction.objectStore('audits').clear();
      transaction.objectStore('meta').put({ key: 'initialized', value: true, at: new Date().toISOString() });
      transaction.objectStore('meta').put({ key: 'chennai10_synced', value: true, at: new Date().toISOString() });
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
    });
  }

  async function getStorageEstimate() {
    if (navigator.storage && navigator.storage.estimate) {
      try {
        const est = await navigator.storage.estimate();
        return { usage: est.usage || 0, quota: est.quota || 0 };
      } catch {
        return null;
      }
    }
    return null;
  }

  return {
    initIfEmpty,
    loadOfficialChennaiBranches,
    getShops,
    saveShop,
    deleteShop,
    getAudits,
    getAudit,
    saveAudit,
    deleteAudit,
    getSettings,
    saveSettings,
    getSecurityConfig,
    saveSecurityConfig,
    exportAllData,
    importAllData,
    clearAllData,
    getStorageEstimate
  };
})();

/**
 * Compress an uploaded/captured image File into a crisp JPEG data URL.
 */
function compressImageFile(file, maxWidth = 1280, quality = 0.74) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file'));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth || height > maxWidth) {
          if (width >= height) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxWidth) / height);
            height = maxWidth;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve({
          id: `ph_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          dataUrl,
          caption: '',
          takenAt: new Date().toISOString()
        });
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// Formatting & Safety Helpers
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeTelHref(phone) {
  return 'tel:' + String(phone || '').replace(/[^\d+]/g, '');
}

function getCurrentMonth() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function getTodayDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatMonthLabel(ym) {
  if (!ym || !/^\d{4}-\d{2}$/.test(ym)) return ym || '—';
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}

function formatDate(isoDate) {
  if (!isoDate) return '—';
  const parts = String(isoDate).slice(0, 10).split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function formatTime(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function uid(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function downloadBlob(content, filename, mimeType) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 200);
}
