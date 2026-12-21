/**
 * Foot Mantra – Client-Side Security Module (Web Crypto API)
 *
 * Security features for static GitHub Pages hosting:
 *  1. Salted PBKDF2-SHA256 (120,000 iterations) passcode lock (no plain-text passwords stored)
 *  2. Separate Auditor (full edit) and optional Owner (read-only) passcodes
 *  3. Session-only unlock (sessionStorage) + idle auto-lock timer + brute-force cooldown
 *  4. Real AES-256-GCM encryption for password-protected Owner Reports (.html) and JSON backups
 *
 * Note: Client-side locks protect local browser data & exported encrypted files on static hosting.
 * For multi-device centralized authentication, pair with a backend (e.g. Firebase Auth + Firestore).
 */
const FMSecurity = (() => {
  const SESSION_KEY = 'fm_audit_session_role';
  const SESSION_LAST = 'fm_audit_last_active';
  const PBKDF2_ITERS = 120000;
  const MAX_ATTEMPTS = 5;
  const LOCKOUT_MS = 30 * 1000;

  let idleTimer = null;
  let onAutoLockCallback = null;

  function toBase64(bytes) {
    let bin = '';
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
    return btoa(bin);
  }

  function fromBase64(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function randomBytes(len = 16) {
    const buf = new Uint8Array(len);
    crypto.getRandomValues(buf);
    return buf;
  }

  async function deriveHash(passphrase, saltBytes) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      enc.encode(passphrase),
      { name: 'PBKDF2' },
      false,
      ['deriveBits']
    );
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: saltBytes, iterations: PBKDF2_ITERS, hash: 'SHA-256' },
      keyMaterial,
      256
    );
    return toBase64(new Uint8Array(bits));
  }

  async function deriveAesKey(passphrase, saltBytes) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      enc.encode(passphrase),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: saltBytes, iterations: PBKDF2_ITERS, hash: 'SHA-256' },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  function timingSafeEqual(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }

  async function hashPasscode(passphrase) {
    const salt = randomBytes(16);
    const hash = await deriveHash(passphrase, salt);
    return {
      alg: 'PBKDF2-SHA256',
      iters: PBKDF2_ITERS,
      salt: toBase64(salt),
      hash
    };
  }

  async function verifyPasscode(passphrase, record) {
    if (!record || !record.salt || !record.hash) return false;
    const salt = fromBase64(record.salt);
    const computed = await deriveHash(passphrase, salt);
    return timingSafeEqual(computed, record.hash);
  }

  // Real AES-256-GCM encryption for shareable reports & backups
  async function encryptString(plainText, passphrase) {
    const salt = randomBytes(16);
    const iv = randomBytes(12);
    const key = await deriveAesKey(passphrase, salt);
    const enc = new TextEncoder();
    const cipher = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      key,
      enc.encode(plainText)
    );
    return {
      v: 1,
      alg: 'AES-256-GCM',
      kdf: 'PBKDF2-SHA256',
      iters: PBKDF2_ITERS,
      salt: toBase64(salt),
      iv: toBase64(iv),
      data: toBase64(new Uint8Array(cipher))
    };
  }

  async function decryptString(envelope, passphrase) {
    if (!envelope || !envelope.salt || !envelope.iv || !envelope.data) {
      throw new Error('Invalid encrypted payload.');
    }
    const salt = fromBase64(envelope.salt);
    const iv = fromBase64(envelope.iv);
    const cipherBytes = fromBase64(envelope.data);
    const key = await deriveAesKey(passphrase, salt);
    const plainBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      cipherBytes
    );
    return new TextDecoder().decode(plainBuf);
  }

  // Brute-force cooldown stored in sessionStorage
  function getAttemptState() {
    try {
      return JSON.parse(sessionStorage.getItem('fm_auth_attempts') || '{"count":0,"lockUntil":0}');
    } catch {
      return { count: 0, lockUntil: 0 };
    }
  }

  function recordFailedAttempt() {
    const st = getAttemptState();
    st.count = (st.count || 0) + 1;
    if (st.count >= MAX_ATTEMPTS) {
      st.lockUntil = Date.now() + LOCKOUT_MS;
      st.count = 0;
    }
    sessionStorage.setItem('fm_auth_attempts', JSON.stringify(st));
    return st;
  }

  function clearAttempts() {
    sessionStorage.removeItem('fm_auth_attempts');
  }

  function getLockoutRemainingSec() {
    const st = getAttemptState();
    const diff = (st.lockUntil || 0) - Date.now();
    return diff > 0 ? Math.ceil(diff / 1000) : 0;
  }

  // Session role management
  function setSessionRole(role) {
    sessionStorage.setItem(SESSION_KEY, role);
    touchActivity();
  }

  function getSessionRole() {
    return sessionStorage.getItem(SESSION_KEY) || '';
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_LAST);
    if (idleTimer) {
      clearInterval(idleTimer);
      idleTimer = null;
    }
  }

  function touchActivity() {
    sessionStorage.setItem(SESSION_LAST, String(Date.now()));
  }

  function startIdleWatcher(timeoutMinutes, onLock) {
    onAutoLockCallback = onLock;
    if (idleTimer) clearInterval(idleTimer);
    if (!timeoutMinutes || timeoutMinutes <= 0) return;

    const limitMs = timeoutMinutes * 60 * 1000;
    touchActivity();

    const bump = () => touchActivity();
    ['pointerdown', 'keydown', 'scroll'].forEach((ev) => {
      window.addEventListener(ev, bump, { passive: true });
    });

    idleTimer = setInterval(() => {
      const last = Number(sessionStorage.getItem(SESSION_LAST) || Date.now());
      if (Date.now() - last > limitMs && getSessionRole()) {
        clearSession();
        if (onAutoLockCallback) onAutoLockCallback();
      }
    }, 15000);
  }

  function isCryptoAvailable() {
    return !!(window.crypto && window.crypto.subtle);
  }

  return {
    isCryptoAvailable,
    hashPasscode,
    verifyPasscode,
    encryptString,
    decryptString,
    getLockoutRemainingSec,
    recordFailedAttempt,
    clearAttempts,
    setSessionRole,
    getSessionRole,
    clearSession,
    startIdleWatcher
  };
})();
