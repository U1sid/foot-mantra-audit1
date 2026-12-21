/**
 * Foot Mantra – Area Manager Audit SPA Controller
 */
(() => {
  const ICONS = {
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    printer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    chevronDown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    clip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
  };

  const state = {
    view: 'dashboard', // dashboard | shops | audits | report | audit-edit
    selectedMonth: getCurrentMonth(),
    shops: [],
    audits: [],
    settings: { auditorName: 'Area Manager', targetShops: DEFAULT_TARGET_SHOPS, autoLockMinutes: 15 },
    security: { enabled: false, skipped: false, auditorHash: null, ownerHash: null },
    role: 'auditor', // 'auditor' (full edit) | 'owner' (read-only)
    activeAudit: null,
    collapsedSections: {},
    expandedExtraItems: {},
    auditFilterShop: 'ALL',
    auditFilterMonth: 'ALL',
    auditFilterStatus: 'ALL',
    reportTab: 'summary', // summary | issues | checklist
    reportBranchFilter: 'ALL',
    savingTimer: null,
    saveStatusText: 'Saved'
  };

  const isOwnerReadOnly = () => state.role === 'owner';

  const appRoot = document.getElementById('appRoot');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalContent = document.getElementById('modalContent');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  // ---------- Toast / Modal / Lightbox ----------
  function toast(msg, type = 'default') {
    const box = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function openModal(html) {
    modalContent.innerHTML = html;
    modalBackdrop.classList.add('open');
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    modalContent.innerHTML = '';
  }

  function openLightbox(src, caption = '') {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  // ---------- Data Loading ----------
  async function reloadData() {
    const [shops, audits, settings, security] = await Promise.all([
      FMStorage.getShops(),
      FMStorage.getAudits(),
      FMStorage.getSettings(),
      FMStorage.getSecurityConfig()
    ]);
    state.shops = shops.sort((a, b) => (a.code || a.name).localeCompare(b.code || b.name));
    state.audits = audits.sort((a, b) => (b.date || b.updatedAt || '').localeCompare(a.date || a.updatedAt || ''));
    state.settings = { auditorName: 'Area Manager', targetShops: DEFAULT_TARGET_SHOPS, autoLockMinutes: 15, ...settings };
    state.security = { enabled: false, skipped: false, auditorHash: null, ownerHash: null, ...security };
    updateSecurityBadges();
    updateStorageLabel();
  }

  function updateSecurityBadges() {
    const pill = document.getElementById('sidebarSecPill');
    const lockBtn = document.getElementById('sidebarLockBtn');
    const quickAuditBtn = document.getElementById('mobileQuickAuditBtn');
    if (pill) {
      if (state.security.enabled) {
        pill.className = 'security-pill';
        pill.textContent = state.role === 'owner' ? 'Owner View' : 'Protected';
      } else {
        pill.className = 'security-pill warn';
        pill.textContent = 'Unlocked';
      }
    }
    if (lockBtn) lockBtn.style.display = state.security.enabled ? 'inline-flex' : 'none';
    if (quickAuditBtn) quickAuditBtn.style.display = isOwnerReadOnly() ? 'none' : 'inline-flex';
  }

  // ---------- Lock Screen & Security Setup ----------
  const lockScreen = document.getElementById('lockScreen');

  function showLockScreen(mode = 'unlock') {
    lockScreen.classList.add('open');
    if (mode === 'setup') {
      lockScreen.innerHTML = `
        <form class="lock-card" id="securitySetupForm">
          <div class="lock-logo"><img src="assets/foot-mantra-logo.png" alt="Foot Mantra" /></div>
          <h2 class="lock-title">Secure Your Audit Portal</h2>
          <p class="lock-sub">Set a passcode so only you (and the owner) can open this portal on this device. Stored as a salted PBKDF2-SHA256 hash.</p>
          <div class="field">
            <label for="setupAuditorPwd">Auditor Passcode (Full Access) *</label>
            <input type="password" id="setupAuditorPwd" class="input" minlength="4" required placeholder="Enter PIN or password (min 4 chars)" autocomplete="new-password" />
          </div>
          <div class="field">
            <label for="setupAuditorPwd2">Confirm Auditor Passcode *</label>
            <input type="password" id="setupAuditorPwd2" class="input" minlength="4" required placeholder="Re-enter passcode" autocomplete="new-password" />
          </div>
          <div class="field">
            <label for="setupOwnerPwd">Owner Passcode (Optional — Read-Only View)</label>
            <input type="password" id="setupOwnerPwd" class="input" minlength="4" placeholder="Leave blank if not needed" autocomplete="new-password" />
          </div>
          <div id="lockErrorBox" class="lock-error" style="display:none"></div>
          <button type="submit" class="btn btn-primary" style="width:100%;padding:11px;">Enable Security Lock</button>
          <button type="button" class="btn btn-ghost" id="skipSetupBtn" style="width:100%;margin-top:8px;">Skip for now (set later in Security)</button>
        </form>
      `;
      document.getElementById('skipSetupBtn').addEventListener('click', async () => {
        state.security = { ...state.security, enabled: false, skipped: true };
        await FMStorage.saveSecurityConfig(state.security);
        state.role = 'auditor';
        lockScreen.classList.remove('open');
        lockScreen.innerHTML = '';
        updateSecurityBadges();
        toast('You can enable passcode lock anytime under Security & Lock.');
      });
      document.getElementById('securitySetupForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = document.getElementById('lockErrorBox');
        const p1 = document.getElementById('setupAuditorPwd').value;
        const p2 = document.getElementById('setupAuditorPwd2').value;
        const ow = document.getElementById('setupOwnerPwd').value;
        errBox.style.display = 'none';

        if (p1.length < 4) { errBox.textContent = 'Auditor passcode must be at least 4 characters.'; errBox.style.display = 'block'; return; }
        if (p1 !== p2) { errBox.textContent = 'Auditor passcodes do not match.'; errBox.style.display = 'block'; return; }
        if (ow && ow.length < 4) { errBox.textContent = 'Owner passcode must be at least 4 characters.'; errBox.style.display = 'block'; return; }
        if (ow && ow === p1) { errBox.textContent = 'Owner passcode should be different from Auditor passcode.'; errBox.style.display = 'block'; return; }

        const auditorHash = await FMSecurity.hashPasscode(p1);
        const ownerHash = ow ? await FMSecurity.hashPasscode(ow) : null;
        state.security = { enabled: true, skipped: false, auditorHash, ownerHash };
        await FMStorage.saveSecurityConfig(state.security);
        state.role = 'auditor';
        FMSecurity.setSessionRole('auditor');
        FMSecurity.startIdleWatcher(state.settings.autoLockMinutes, lockPortalNow);
        lockScreen.classList.remove('open');
        lockScreen.innerHTML = '';
        updateSecurityBadges();
        toast('Security lock enabled!', 'success');
        render();
      });
      return;
    }

    // Unlock mode
    const rem = FMSecurity.getLockoutRemainingSec();
    lockScreen.innerHTML = `
      <form class="lock-card" id="unlockPortalForm">
        <div class="lock-logo"><img src="assets/foot-mantra-logo.png" alt="Foot Mantra" /></div>
        <h2 class="lock-title">Foot Mantra Audit Portal</h2>
        <p class="lock-sub">Enter your ${state.security.ownerHash ? 'Auditor or Owner ' : ''}passcode to continue.</p>
        <div class="field">
          <label for="unlockPwd">Passcode</label>
          <input type="password" id="unlockPwd" class="input" required placeholder="Enter passcode" autocomplete="current-password" />
        </div>
        <div id="lockErrorBox" class="lock-error" style="${rem > 0 ? 'display:block' : 'display:none'}">${rem > 0 ? `Too many attempts. Try again in ${rem}s.` : ''}</div>
        <button type="submit" class="btn btn-primary" id="unlockSubmitBtn" style="width:100%;padding:11px;" ${rem > 0 ? 'disabled' : ''}>Unlock Portal</button>
        <p class="text-sm text-muted" style="text-align:center;margin:14px 0 0;">Protected with PBKDF2-SHA256 &bull; Data stays private on this device.</p>
      </form>
    `;
    document.getElementById('unlockPortalForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = document.getElementById('lockErrorBox');
      const wait = FMSecurity.getLockoutRemainingSec();
      if (wait > 0) {
        errBox.textContent = `Too many attempts. Wait ${wait}s.`;
        errBox.style.display = 'block';
        return;
      }
      const pwd = document.getElementById('unlockPwd').value;
      const isAuditor = await FMSecurity.verifyPasscode(pwd, state.security.auditorHash);
      const isOwner = !isAuditor && state.security.ownerHash
        ? await FMSecurity.verifyPasscode(pwd, state.security.ownerHash)
        : false;

      if (isAuditor || isOwner) {
        FMSecurity.clearAttempts();
        state.role = isAuditor ? 'auditor' : 'owner';
        FMSecurity.setSessionRole(state.role);
        FMSecurity.startIdleWatcher(state.settings.autoLockMinutes, lockPortalNow);
        lockScreen.classList.remove('open');
        lockScreen.innerHTML = '';
        updateSecurityBadges();
        toast(isAuditor ? 'Unlocked — Full Auditor Access' : 'Unlocked — Owner Read-Only View', 'success');
        render();
      } else {
        const st = FMSecurity.recordFailedAttempt();
        const lockSec = FMSecurity.getLockoutRemainingSec();
        errBox.textContent = lockSec > 0
          ? `Too many failed attempts. Locked for ${lockSec}s.`
          : `Incorrect passcode. (${5 - st.count} attempt(s) left before cooldown)`;
        errBox.style.display = 'block';
        document.getElementById('unlockPwd').value = '';
      }
    });
  }

  function lockPortalNow() {
    if (!state.security.enabled) {
      openSecurityModal();
      return;
    }
    FMSecurity.clearSession();
    state.activeAudit = null;
    showLockScreen('unlock');
  }

  function openSecurityModal() {
    if (isOwnerReadOnly()) {
      openModal(`
        <div class="modal-header">
          <h3 class="modal-title">Security Status</h3>
          <button class="btn btn-ghost btn-icon" data-action="close-modal">&times;</button>
        </div>
        <div class="modal-body">
          <p style="margin-top:0">You are currently signed in with the <strong>Owner Read-Only</strong> passcode. You can view all 10 Chennai branches, audits, photos, and download reports.</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" data-action="close-modal">Close</button>
          <button class="btn btn-primary" data-action="lock-now">${ICONS.lock}<span>Lock Portal</span></button>
        </div>
      `);
      return;
    }

    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">Security &amp; Passcode Settings</h3>
        <button class="btn btn-ghost btn-icon" data-action="close-modal">&times;</button>
      </div>
      <form id="securitySettingsForm">
        <div class="modal-body">
          <div class="banner ${state.security.enabled ? 'banner-info' : ''}" style="margin-bottom:14px;">
            <div>
              <strong>Status:</strong> ${state.security.enabled ? 'Portal Lock ENABLED (PBKDF2-SHA256)' : 'Portal Lock OFF (anyone opening this browser can view)'}
            </div>
          </div>

          <div class="field">
            <label for="secNewAuditor">${state.security.enabled ? 'New Auditor Passcode (leave blank to keep current)' : 'Set Auditor Passcode (Full Access) *'}</label>
            <input type="password" id="secNewAuditor" class="input" minlength="4" ${state.security.enabled ? '' : 'required'} placeholder="Min 4 characters" autocomplete="new-password" />
          </div>
          <div class="field">
            <label for="secNewOwner">Owner Read-Only Passcode (optional — view reports only)</label>
            <input type="password" id="secNewOwner" class="input" minlength="4" placeholder="${state.security.ownerHash ? 'Leave blank to keep current' : 'Optional second passcode for owner'}" autocomplete="new-password" />
          </div>
          <div class="field">
            <label for="secAutoLock">Auto-Lock After Inactivity</label>
            <select id="secAutoLock" class="select">
              <option value="5" ${state.settings.autoLockMinutes === 5 ? 'selected' : ''}>5 minutes</option>
              <option value="15" ${(state.settings.autoLockMinutes ?? 15) === 15 ? 'selected' : ''}>15 minutes (Recommended)</option>
              <option value="30" ${state.settings.autoLockMinutes === 30 ? 'selected' : ''}>30 minutes</option>
              <option value="0" ${state.settings.autoLockMinutes === 0 ? 'selected' : ''}>Never (manual lock only)</option>
            </select>
          </div>
          <p class="text-sm text-muted" style="margin:6px 0 0;">
            <strong>Honest note:</strong> Because GitHub Pages is static hosting, this passcode protects local access on this device. To share securely with the owner over WhatsApp/Email, use <strong>Password-Protected Owner Report (.html)</strong> (AES-256-GCM encrypted).
          </p>
        </div>
        <div class="modal-footer" style="justify-content:space-between;">
          ${state.security.enabled ? `<button type="button" class="btn btn-danger btn-sm" id="disableLockBtn">Disable Lock</button>` : '<span></span>'}
          <div class="flex gap-2">
            ${state.security.enabled ? `<button type="button" class="btn btn-secondary btn-sm" data-action="lock-now">${ICONS.lock}<span>Lock Now</span></button>` : ''}
            <button type="submit" class="btn btn-primary">Save Security</button>
          </div>
        </div>
      </form>
    `);

    const disBtn = document.getElementById('disableLockBtn');
    if (disBtn) {
      disBtn.addEventListener('click', async () => {
        if (!confirm('Disable the passcode lock on this device?')) return;
        state.security = { enabled: false, skipped: true, auditorHash: null, ownerHash: null };
        await FMStorage.saveSecurityConfig(state.security);
        FMSecurity.clearSession();
        updateSecurityBadges();
        closeModal();
        toast('Passcode lock disabled.');
      });
    }

    document.getElementById('securitySettingsForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const audPwd = document.getElementById('secNewAuditor').value;
      const ownPwd = document.getElementById('secNewOwner').value;
      const autoLockMinutes = parseInt(document.getElementById('secAutoLock').value, 10);

      let auditorHash = state.security.auditorHash;
      let ownerHash = state.security.ownerHash;

      if (audPwd) {
        if (audPwd.length < 4) { toast('Passcode must be at least 4 characters.', 'error'); return; }
        auditorHash = await FMSecurity.hashPasscode(audPwd);
      }
      if (ownPwd) {
        if (ownPwd.length < 4) { toast('Owner passcode must be at least 4 characters.', 'error'); return; }
        ownerHash = await FMSecurity.hashPasscode(ownPwd);
      }
      if (!auditorHash) { toast('Please enter an Auditor passcode.', 'error'); return; }

      state.security = { enabled: true, skipped: false, auditorHash, ownerHash };
      state.settings = { ...state.settings, autoLockMinutes };
      await Promise.all([
        FMStorage.saveSecurityConfig(state.security),
        FMStorage.saveSettings(state.settings)
      ]);
      FMSecurity.setSessionRole('auditor');
      FMSecurity.startIdleWatcher(autoLockMinutes, lockPortalNow);
      updateSecurityBadges();
      closeModal();
      toast('Security settings updated!', 'success');
    });
  }

  function openProtectedReportModal() {
    const monthAudits = state.audits.filter((a) => a.month === state.selectedMonth);
    if (monthAudits.length === 0) {
      toast('No audits in this month yet.', 'error');
      return;
    }
    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">Download Encrypted Owner Report</h3>
        <button class="btn btn-ghost btn-icon" data-action="close-modal">&times;</button>
      </div>
      <form id="protectedReportForm">
        <div class="modal-body">
          <p style="margin-top:0;font-size:13.5px;color:var(--text-secondary);">
            Creates a single <strong>AES-256-GCM encrypted .html file</strong> for <strong>${formatMonthLabel(state.selectedMonth)}</strong>. Even if forwarded on WhatsApp or Email, nobody can view branch issues or photos without this password.
          </p>
          <div class="field">
            <label for="repPwd">Report Password *</label>
            <input type="password" id="repPwd" class="input" minlength="4" required placeholder="e.g. FM@2026! (share separately with owner)" autocomplete="new-password" />
          </div>
          <div class="field" style="margin-bottom:0">
            <label for="repPwd2">Confirm Password *</label>
            <input type="password" id="repPwd2" class="input" minlength="4" required placeholder="Re-enter password" autocomplete="new-password" />
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary" id="genProtBtn">${ICONS.lock}<span>Encrypt &amp; Download</span></button>
        </div>
      </form>
    `);

    document.getElementById('protectedReportForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const p1 = document.getElementById('repPwd').value;
      const p2 = document.getElementById('repPwd2').value;
      if (p1 !== p2) { toast('Passwords do not match.', 'error'); return; }
      const btn = document.getElementById('genProtBtn');
      btn.disabled = true;
      btn.textContent = 'Encrypting...';
      try {
        await FMReport.downloadProtectedOwnerHTML(
          { month: state.selectedMonth, shops: state.shops, audits: state.audits, settings: state.settings },
          p1
        );
        closeModal();
        toast('Encrypted Owner Report downloaded! Send password separately.', 'success');
      } catch (err) {
        toast('Encryption failed: ' + err.message, 'error');
        btn.disabled = false;
        btn.textContent = 'Encrypt & Download';
      }
    });
  }

  function ownerReadOnlyBannerHtml() {
    if (!isOwnerReadOnly()) return '';
    return `
      <div class="owner-banner">
        <span>Owner Review Mode (Read-Only) — Viewing all 10 Foot Mantra Chennai branches</span>
        <button class="btn btn-secondary btn-sm" data-action="lock-now">${ICONS.lock}<span>Lock</span></button>
      </div>
    `;
  }

  async function updateStorageLabel() {
    const el = document.getElementById('sidebarStorageText');
    if (!el) return;
    const est = await FMStorage.getStorageEstimate();
    if (est && est.usage) {
      el.textContent = `${state.shops.length} shops · ${state.audits.length} audits · ${formatBytes(est.usage)} used`;
    } else {
      el.textContent = `${state.shops.length} shops · ${state.audits.length} audits stored locally.`;
    }
  }

  function getShopById(id) {
    return state.shops.find((s) => s.id === id);
  }

  function getScoreBadge(score) {
    if (score === null || score === undefined) return '<span class="badge badge-na">—</span>';
    if (score >= 90) return `<span class="badge badge-pass">${score}%</span>`;
    if (score >= 75) return `<span class="badge badge-warn">${score}%</span>`;
    return `<span class="badge badge-fail">${score}%</span>`;
  }

  function navigate(view) {
    state.view = view;
    if (view !== 'audit-edit') state.activeAudit = null;
    updateNavActive();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateNavActive() {
    const activeKey = state.view === 'audit-edit' ? 'audits' : state.view;
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === activeKey);
    });
  }

  // ---------- Render Dispatcher ----------
  function render() {
    updateNavActive();
    switch (state.view) {
      case 'dashboard': renderDashboard(); break;
      case 'shops': renderShops(); break;
      case 'audits': renderAudits(); break;
      case 'report': renderReport(); break;
      case 'audit-edit': renderAuditEditor(); break;
      default: renderDashboard();
    }
  }

  // =========================================================================
  // 1. DASHBOARD VIEW
  // =========================================================================
  function renderDashboard() {
    const month = state.selectedMonth;
    const monthAudits = state.audits.filter((a) => a.month === month);
    const completed = monthAudits.filter((a) => a.status === 'completed');
    const enriched = monthAudits.map((a) => ({
      ...a,
      shop: getShopById(a.shopId),
      stats: computeAuditStats(a)
    }));

    const scoreList = enriched.filter((a) => a.stats.score !== null);
    const avgScore = scoreList.length
      ? Math.round(scoreList.reduce((s, a) => s + a.stats.score, 0) / scoreList.length)
      : null;
    const totalIssues = enriched.reduce((s, a) => s + a.stats.no, 0);
    const totalPhotos = enriched.reduce((s, a) => s + a.stats.photos, 0);
    const targetShops = Math.max(state.shops.length, state.settings.targetShops || DEFAULT_TARGET_SHOPS);
    const progressPct = targetShops > 0 ? Math.min(100, Math.round((completed.length / targetShops) * 100)) : 0;

    const allIssues = [];
    for (const a of enriched) {
      for (const it of a.stats.issues) {
        allIssues.push({
          ...it,
          auditId: a.id,
          shopName: a.shop?.name || a.shopName || 'Branch',
          date: a.date
        });
      }
    }

    const needsMoreShops = state.shops.length < (state.settings.targetShops || DEFAULT_TARGET_SHOPS);

    appRoot.innerHTML = `
      ${ownerReadOnlyBannerHtml()}
      <div class="page-header">
        <div>
          <h1 class="page-title">Monthly Audit Dashboard</h1>
          <p class="page-subtitle">${formatMonthLabel(month)} &bull; Foot Mantra Area Manager Inspection (Chennai)</p>
        </div>
        <div class="header-actions">
          <label class="month-picker" title="Change audit month">
            <span class="text-sm fw-bold text-muted">Month</span>
            <input type="month" id="globalMonthPicker" value="${month}" />
          </label>
          <button class="btn btn-secondary" data-action="go-report">${ICONS.share}<span>Owner Report</span></button>
          ${!isOwnerReadOnly() ? `<button class="btn btn-primary" data-action="open-new-audit">${ICONS.plus}<span>Start Audit</span></button>` : ''}
        </div>
      </div>

      ${needsMoreShops && !isOwnerReadOnly() ? `
        <div class="banner">
          <div>
            <strong>${state.shops.length} of ${targetShops} shops added.</strong>
            Load all 10 official Chennai branches from footmantra.in or add your own branches anytime.
          </div>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-secondary" data-action="load-chennai-branches">Load 10 Chennai Branches</button>
            <button class="btn btn-sm btn-primary" data-action="open-add-shop">${ICONS.plus}<span>Add Shop</span></button>
          </div>
        </div>
      ` : ''}

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">Audited This Month</span>
          <span class="kpi-value primary">${completed.length} / ${targetShops}</span>
          <div class="kpi-bar"><span style="width:${progressPct}%"></span></div>
          <span class="kpi-hint">${monthAudits.length - completed.length > 0 ? `${monthAudits.length - completed.length} draft in progress` : `${progressPct}% monthly target done`}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Avg Compliance</span>
          <span class="kpi-value ${avgScore === null ? '' : avgScore >= 85 ? 'pass' : 'fail'}">${avgScore !== null ? `${avgScore}%` : '—'}</span>
          <span class="kpi-hint">Across ${scoreList.length} inspected branch${scoreList.length === 1 ? '' : 'es'}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Issues Found (No)</span>
          <span class="kpi-value ${totalIssues > 0 ? 'fail' : 'pass'}">${totalIssues}</span>
          <span class="kpi-hint">${allIssues.filter((i) => i.severity === 'high').length} high priority</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Evidence Photos</span>
          <span class="kpi-value">${totalPhotos}</span>
          <span class="kpi-hint">Ready for Owner Report</span>
        </div>
      </div>

      <div class="card mb-4">
        <div class="card-header">
          <div>
            <h2 class="card-title">Branch Inspection Status — ${formatMonthLabel(month)}</h2>
            <div class="card-sub">Tap any branch to start or update its monthly audit.</div>
          </div>
          <button class="btn btn-soft btn-sm" data-action="open-add-shop">${ICONS.plus}<span>Add Branch</span></button>
        </div>
        <div class="card-pad">
          ${state.shops.length === 0 ? `
            <div class="empty-state">
              <h3>No shops added yet</h3>
              <p>Add your 10 Foot Mantra branches to start conducting monthly audits.</p>
              <button class="btn btn-primary" data-action="open-add-shop">${ICONS.plus}<span>Add First Shop</span></button>
            </div>
          ` : `
            <div class="shops-grid">
              ${state.shops.map((shop) => {
                const audit = enriched.find((a) => a.shopId === shop.id);
                const statusBadge = !audit
                  ? '<span class="badge badge-na">Pending</span>'
                  : audit.status === 'completed'
                    ? '<span class="badge badge-pass">Completed</span>'
                    : '<span class="badge badge-warn">Draft</span>';
                return `
                  <div class="shop-card">
                    <div class="shop-card-top">
                      <div>
                        <div class="shop-code">${escapeHtml(shop.code || 'BRANCH')}</div>
                        <h3 class="shop-name">${escapeHtml(shop.name)}</h3>
                      </div>
                      ${statusBadge}
                    </div>
                    <div class="shop-meta">
                      ${shop.area ? `<span>${escapeHtml(shop.area)}</span>` : ''}
                      <span>Manager: ${escapeHtml(shop.managerName || '—')}</span>
                    </div>
                    ${audit ? `
                      <div class="shop-score-row">
                        <span><strong>${audit.stats.yes}</strong> Yes &bull; <strong style="color:${audit.stats.no ? 'var(--fail)' : 'inherit'}">${audit.stats.no}</strong> No &bull; <strong>${audit.stats.photos}</strong> Photos</span>
                        ${getScoreBadge(audit.stats.score)}
                      </div>
                      <div class="shop-actions">
                        <button class="btn btn-primary btn-sm" data-action="edit-audit" data-id="${audit.id}">${ICONS.edit}<span>${audit.status === 'completed' ? 'Review / Edit' : 'Continue Audit'}</span></button>
                        <button class="btn btn-secondary btn-sm" data-action="download-single-audit" data-id="${audit.id}">${ICONS.download}<span>Share</span></button>
                      </div>
                    ` : `
                      <div class="shop-score-row" style="color:var(--text-muted)">
                        <span>Not audited in ${formatMonthLabel(month)}</span>
                      </div>
                      <div class="shop-actions">
                        <button class="btn btn-soft btn-sm" data-action="start-audit-shop" data-shop-id="${shop.id}">${ICONS.plus}<span>Start ${formatMonthLabel(month).split(' ')[0]} Audit</span></button>
                      </div>
                    `}
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Issues Highlighted This Month</h2>
            <div class="card-sub">Items marked "No" across all branches, with photo proof.</div>
          </div>
          ${allIssues.length ? `<span class="badge badge-fail">${allIssues.length} open</span>` : `<span class="badge badge-pass">All clear</span>`}
        </div>
        <div class="card-pad">
          ${allIssues.length === 0 ? `
            <p class="text-muted" style="margin:0;">No non-compliance issues logged in ${formatMonthLabel(month)} yet.</p>
          ` : `
            <div class="issues-list">
              ${allIssues.map((it) => `
                <div class="issue-card">
                  <div class="issue-card-top">
                    <span class="issue-title">${escapeHtml(it.shopName)} — ${escapeHtml(it.label)}</span>
                    <div class="flex items-center gap-2">
                      <span class="badge ${it.severity === 'high' ? 'badge-fail' : it.severity === 'medium' ? 'badge-warn' : 'badge-na'}">${escapeHtml((it.severity || 'medium').toUpperCase())}</span>
                      <button class="btn btn-ghost btn-sm" data-action="edit-audit" data-id="${it.auditId}">Open</button>
                    </div>
                  </div>
                  <div class="issue-meta">${escapeHtml(it.sectionTitle)} &bull; ${formatDate(it.date)}</div>
                  ${it.comment ? `<div class="issue-comment">${escapeHtml(it.comment)}</div>` : `<div class="issue-meta mt-2">No comment added yet.</div>`}
                  ${it.photos.length ? `
                    <div class="photo-grid">
                      ${it.photos.map((p) => `
                        <div class="photo-thumb" data-action="lightbox" data-src="${p.dataUrl}" data-cap="${escapeHtml(`${it.shopName} • ${it.label}${it.comment ? ' — ' + it.comment : ''}`)}">
                          <img src="${p.dataUrl}" alt="Issue evidence" />
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 2. SHOPS MANAGEMENT VIEW
  // =========================================================================
  function renderShops() {
    const target = state.settings.targetShops || DEFAULT_TARGET_SHOPS;
    appRoot.innerHTML = `
      ${ownerReadOnlyBannerHtml()}
      <div class="page-header">
        <div>
          <h1 class="page-title">Chennai Branches</h1>
          <p class="page-subtitle">${state.shops.length} active branch${state.shops.length === 1 ? '' : 'es'} (Target: ${target}) &bull; Sourced from <a href="https://footmantra.in/" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">footmantra.in</a></p>
        </div>
        ${!isOwnerReadOnly() ? `
        <div class="header-actions">
          <button class="btn btn-secondary btn-sm" data-action="load-chennai-branches">Sync Official 10</button>
          <button class="btn btn-secondary" data-action="open-settings">${ICONS.settings}<span>Settings</span></button>
          <button class="btn btn-primary" data-action="open-add-shop">${ICONS.plus}<span>Add Shop</span></button>
        </div>
        ` : ''}
      </div>

      ${state.shops.length === 0 ? `
        <div class="card card-pad empty-state">
          <h3>No Foot Mantra shops added yet</h3>
          <p>Load all 10 official Chennai branches from footmantra.in in one click, or add branches manually.</p>
          <div class="flex gap-2" style="justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-secondary" data-action="load-chennai-branches">Load 10 Chennai Branches</button>
            <button class="btn btn-primary" data-action="open-add-shop">${ICONS.plus}<span>Add First Shop</span></button>
          </div>
        </div>
      ` : `
        <div class="shops-grid">
          ${state.shops.map((shop) => {
            const shopAudits = state.audits.filter((a) => a.shopId === shop.id);
            const last = shopAudits[0];
            const lastStats = last ? computeAuditStats(last) : null;
            return `
              <div class="shop-card">
                <div class="shop-card-top">
                  <div>
                    <div class="shop-code">${escapeHtml(shop.code || 'BRANCH')} ${shop.hours === 'Open 24 Hours' ? '<span class="badge badge-pass" style="margin-left:4px;padding:1px 7px;font-size:10px;">24/7</span>' : ''}</div>
                    <h3 class="shop-name">${escapeHtml(shop.name)}</h3>
                  </div>
                  ${!isOwnerReadOnly() ? `
                  <div class="flex gap-2">
                    <button class="btn btn-ghost btn-icon" title="Edit shop" data-action="open-edit-shop" data-id="${shop.id}">${ICONS.edit}</button>
                    <button class="btn btn-ghost btn-icon" title="Delete shop" style="color:var(--fail)" data-action="delete-shop" data-id="${shop.id}">${ICONS.trash}</button>
                  </div>` : ''}
                </div>
                <div class="shop-meta">
                  ${shop.area ? `<span><strong>Area:</strong> ${escapeHtml(shop.area)}</span>` : ''}
                  <span><strong>Manager:</strong> ${escapeHtml(shop.managerName || 'Not set')}</span>
                  ${shop.hours ? `<span><strong>Hours:</strong> ${escapeHtml(shop.hours)}</span>` : ''}
                  ${shop.address ? `<span style="font-size:12px;color:var(--text-muted);line-height:1.35;">${escapeHtml(shop.address)}</span>` : ''}
                  <div class="branch-link-row">
                    ${shop.phone ? `<a href="${safeTelHref(shop.phone)}">${escapeHtml(shop.phone)}</a>` : ''}
                    ${shop.sourceUrl ? `<a href="${escapeHtml(shop.sourceUrl)}" target="_blank" rel="noopener noreferrer">Official Page ↗</a>` : ''}
                  </div>
                </div>
                <div class="shop-score-row">
                  <span>${shopAudits.length} audit${shopAudits.length === 1 ? '' : 's'} logged</span>
                  ${lastStats ? `<span>Last: ${getScoreBadge(lastStats.score)}</span>` : '<span class="badge badge-na">No audit yet</span>'}
                </div>
                ${!isOwnerReadOnly() ? `
                <div class="shop-actions">
                  <button class="btn btn-primary btn-sm" data-action="start-audit-shop" data-shop-id="${shop.id}">${ICONS.plus}<span>New Audit</span></button>
                </div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;
  }

  // =========================================================================
  // 3. AUDITS HISTORY VIEW
  // =========================================================================
  function renderAudits() {
    const months = [...new Set(state.audits.map((a) => a.month))].sort().reverse();
    let list = state.audits.slice();
    if (state.auditFilterShop !== 'ALL') list = list.filter((a) => a.shopId === state.auditFilterShop);
    if (state.auditFilterMonth !== 'ALL') list = list.filter((a) => a.month === state.auditFilterMonth);
    if (state.auditFilterStatus !== 'ALL') list = list.filter((a) => a.status === state.auditFilterStatus);

    appRoot.innerHTML = `
      ${ownerReadOnlyBannerHtml()}
      <div class="page-header">
        <div>
          <h1 class="page-title">Audits History</h1>
          <p class="page-subtitle">All monthly shop inspections, drafts, scores, and evidence photos.</p>
        </div>
        ${!isOwnerReadOnly() ? `
        <div class="header-actions">
          <button class="btn btn-primary" data-action="open-new-audit">${ICONS.plus}<span>New Audit</span></button>
        </div>` : ''}
      </div>

      <div class="filter-bar">
        <select class="select" id="auditFilterShop">
          <option value="ALL">All Shops</option>
          ${state.shops.map((s) => `<option value="${s.id}" ${state.auditFilterShop === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
        </select>
        <select class="select" id="auditFilterMonth">
          <option value="ALL">All Months</option>
          ${months.map((m) => `<option value="${m}" ${state.auditFilterMonth === m ? 'selected' : ''}>${formatMonthLabel(m)}</option>`).join('')}
        </select>
        <select class="select" id="auditFilterStatus">
          <option value="ALL">All Statuses</option>
          <option value="completed" ${state.auditFilterStatus === 'completed' ? 'selected' : ''}>Completed</option>
          <option value="draft" ${state.auditFilterStatus === 'draft' ? 'selected' : ''}>Draft</option>
        </select>
      </div>

      <div class="card">
        ${list.length === 0 ? `
          <div class="empty-state">
            <h3>No audits found</h3>
            <p>Start a new monthly inspection checklist for any branch.</p>
            <button class="btn btn-primary" data-action="open-new-audit">${ICONS.plus}<span>Start Audit</span></button>
          </div>
        ` : `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Branch</th>
                  <th>Month / Date</th>
                  <th>Status</th>
                  <th>Yes / No / N/A</th>
                  <th>Score</th>
                  <th>Photos</th>
                  <th style="text-align:right">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${list.map((a) => {
                  const shop = getShopById(a.shopId);
                  const st = computeAuditStats(a);
                  return `
                    <tr>
                      <td>
                        <strong>${escapeHtml(shop?.name || a.shopName || 'Branch')}</strong>
                        ${a.isSample ? '<span class="badge badge-gold" style="margin-left:6px">Sample</span>' : ''}
                      </td>
                      <td>
                        <div>${formatMonthLabel(a.month)}</div>
                        <div class="text-sm text-muted">${formatDate(a.date)}</div>
                      </td>
                      <td><span class="badge ${a.status === 'completed' ? 'badge-pass' : 'badge-warn'}">${a.status === 'completed' ? 'Completed' : 'Draft'}</span></td>
                      <td>${st.yes} / <strong style="color:${st.no ? 'var(--fail)' : 'inherit'}">${st.no}</strong> / ${st.na}</td>
                      <td>${getScoreBadge(st.score)}</td>
                      <td>${st.photos}</td>
                      <td style="text-align:right;white-space:nowrap;">
                        ${!isOwnerReadOnly() ? `<button class="btn btn-soft btn-sm" data-action="edit-audit" data-id="${a.id}">Open</button>` : ''}
                        <button class="btn btn-secondary btn-sm" title="Download shareable HTML" data-action="download-single-audit" data-id="${a.id}">${ICONS.download}</button>
                        ${!isOwnerReadOnly() ? `<button class="btn btn-ghost btn-sm" title="Delete audit" style="color:var(--fail)" data-action="delete-audit" data-id="${a.id}">${ICONS.trash}</button>` : ''}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  // =========================================================================
  // 4. AUDIT EDITOR (CHECKLIST + CAMERA PHOTOS + SIGNATURES)
  // =========================================================================
  function renderAuditEditor() {
    const audit = state.activeAudit;
    if (!audit) {
      navigate('audits');
      return;
    }
    const shop = getShopById(audit.shopId);
    const stats = computeAuditStats(audit);

    appRoot.innerHTML = `
      <div class="print-only" style="margin-bottom:16px;border-bottom:2px solid #1e4d40;padding-bottom:10px;">
        <h1 style="margin:0;font-size:20px;color:#1e4d40;">Foot Mantra – Area Manager Audit Checklist</h1>
        <div style="margin-top:4px;font-size:12px;">
          <strong>Branch:</strong> ${escapeHtml(shop?.name || audit.shopName)} &nbsp;|&nbsp;
          <strong>Month:</strong> ${formatMonthLabel(audit.month)} &nbsp;|&nbsp;
          <strong>Date:</strong> ${formatDate(audit.date)} &nbsp;|&nbsp;
          <strong>Score:</strong> ${stats.score !== null ? stats.score + '%' : '—'} (${stats.yes} Yes, ${stats.no} No, ${stats.na} N/A)
        </div>
      </div>

      <div class="audit-sticky-bar no-print">
        <div class="audit-bar-inner">
          <div class="flex items-center gap-2">
            <button class="btn btn-secondary btn-sm" data-action="close-audit">${ICONS.back}<span>Back</span></button>
            <div>
              <div style="font-weight:700;font-size:15px;line-height:1.15;">${escapeHtml(shop?.name || audit.shopName)}</div>
              <div class="text-sm text-muted">${formatMonthLabel(audit.month)} &bull; <span id="saveStatusText">${escapeHtml(state.saveStatusText)}</span></div>
            </div>
          </div>

          <div class="audit-progress-meta">
            <span class="audit-score-pill" id="liveScorePill">${stats.score !== null ? `${stats.score}%` : '—'}</span>
            <span id="liveProgressText"><strong>${stats.answered}</strong>/${stats.total} &bull; <span style="color:${stats.no ? 'var(--fail)' : 'inherit'}"><strong>${stats.no}</strong> issues</span> &bull; <strong>${stats.photos}</strong> photos</span>
            <button class="btn btn-secondary btn-sm" data-action="print-page" title="Print / Save as PDF">${ICONS.printer}</button>
            <button class="btn btn-primary btn-sm" data-action="complete-audit">${ICONS.check}<span>${audit.status === 'completed' ? 'Save & Done' : 'Complete Audit'}</span></button>
          </div>
        </div>

        <div class="section-nav-pills">
          ${CHECKLIST_SECTIONS.map((sec, idx) => {
            const s = stats.sectionStats[sec.id];
            const cls = s.no > 0 ? 'has-issue' : s.unanswered === 0 ? 'done' : '';
            return `<button class="sec-pill ${cls}" data-action="jump-section" data-section-id="${sec.id}">${idx + 1}. ${escapeHtml(sec.title.split(' ')[0])} ${s.no > 0 ? `(${s.no}✕)` : s.unanswered === 0 ? '✓' : `(${sec.items.length - s.unanswered}/${sec.items.length})`}</button>`;
          }).join('')}
        </div>
      </div>

      <!-- Audit Meta Details -->
      <div class="card card-pad mb-4">
        <div class="form-grid-2">
          <div class="field" style="margin-bottom:0">
            <label for="auditDateInput">Inspection Date</label>
            <input type="date" id="auditDateInput" class="input" value="${audit.date || getTodayDate()}" />
          </div>
          <div class="field" style="margin-bottom:0">
            <label for="auditMonthInput">Audit Month</label>
            <input type="month" id="auditMonthInput" class="input" value="${audit.month || getCurrentMonth()}" />
          </div>
        </div>
      </div>

      <!-- Checklist Sections -->
      ${CHECKLIST_SECTIONS.map((sec, secIdx) => {
        const s = stats.sectionStats[sec.id];
        const isCollapsed = !!state.collapsedSections[sec.id];
        return `
          <section class="audit-section ${isCollapsed ? 'collapsed' : ''}" id="sec_${sec.id}">
            <div class="audit-section-head" data-action="toggle-section" data-section-id="${sec.id}">
              <div class="audit-section-title-wrap">
                <span class="sec-num">${secIdx + 1}</span>
                <div>
                  <h2 class="audit-section-title">${escapeHtml(sec.title)}</h2>
                  <div class="text-sm text-muted">${s.yes} Yes &bull; ${s.no} No${s.na ? ` &bull; ${s.na} N/A` : ''}${s.photos ? ` &bull; ${s.photos} photo${s.photos === 1 ? '' : 's'}` : ''}</div>
                </div>
              </div>
              <div class="flex items-center gap-2 no-print">
                <button class="btn btn-soft btn-sm" data-action="mark-section-yes" data-section-id="${sec.id}" title="Mark all items in this section as Yes">All Yes</button>
                ${s.no > 0 ? `<span class="badge badge-fail">${s.no} issue${s.no === 1 ? '' : 's'}</span>` : s.unanswered === 0 ? `<span class="badge badge-pass">Done</span>` : `<span class="badge badge-na">${sec.items.length - s.unanswered}/${sec.items.length}</span>`}
                <span>${ICONS.chevronDown}</span>
              </div>
            </div>

            <div class="audit-section-body">
              ${sec.items.map((item, idx) => {
                const r = audit.responses[item.id] || { status: '', comment: '', severity: 'medium', photos: [] };
                const photos = Array.isArray(r.photos) ? r.photos : [];
                const showDetail = r.status === 'no' || !!state.expandedExtraItems[item.id] || (r.comment && r.comment.length > 0) || photos.length > 0;
                const isIssue = r.status === 'no';
                return `
                  <div class="checklist-item ${isIssue ? 'is-no' : ''}" data-item-id="${item.id}">
                    <div class="item-top-row">
                      <div class="item-label-wrap">
                        <span class="item-index">${idx + 1}.</span>
                        <span class="item-label">${escapeHtml(item.label)}</span>
                      </div>
                      <div class="status-group">
                        <button class="status-btn yes ${r.status === 'yes' ? 'active' : ''}" data-action="set-status" data-item-id="${item.id}" data-value="yes">Yes</button>
                        <button class="status-btn no ${r.status === 'no' ? 'active' : ''}" data-action="set-status" data-item-id="${item.id}" data-value="no">No</button>
                        <button class="status-btn na ${r.status === 'na' ? 'active' : ''}" data-action="set-status" data-item-id="${item.id}" data-value="na">N/A</button>
                      </div>
                    </div>

                    ${!showDetail ? `
                      <div class="item-extra-toggle no-print">
                        <button class="btn btn-ghost btn-sm" style="padding:2px 8px;font-size:12px;" data-action="expand-extra" data-item-id="${item.id}">+ Add note or photo</button>
                      </div>
                    ` : `
                      <div class="item-detail-panel ${isIssue ? '' : 'soft-panel detail-panel-note'}">
                        <div class="detail-header">
                          <span class="detail-label">${isIssue ? 'Issue Details & Photo Evidence' : 'Optional Note / Photo'}</span>
                          ${isIssue ? `
                            <div class="severity-group no-print" aria-label="Issue priority">
                              <button class="sev-btn low ${(r.severity || 'medium') === 'low' ? 'active' : ''}" data-action="set-severity" data-item-id="${item.id}" data-value="low">Low</button>
                              <button class="sev-btn medium ${(r.severity || 'medium') === 'medium' ? 'active' : ''}" data-action="set-severity" data-item-id="${item.id}" data-value="medium">Medium</button>
                              <button class="sev-btn high ${(r.severity || 'medium') === 'high' ? 'active' : ''}" data-action="set-severity" data-item-id="${item.id}" data-value="high">High</button>
                            </div>
                          ` : ''}
                        </div>

                        <textarea
                          class="textarea"
                          style="min-height:60px;"
                          data-comment-item="${item.id}"
                          placeholder="${isIssue ? 'Describe what is wrong (e.g. Fire extinguisher missing / AC not cooling)...' : 'Add observation or remark...'}"
                        >${escapeHtml(r.comment || '')}</textarea>

                        <div class="photo-actions no-print">
                          <label class="photo-btn">
                            ${ICONS.camera}<span>Take Photo</span>
                            <input type="file" accept="image/*" capture="environment" class="hidden-file-input" data-photo-item="${item.id}" />
                          </label>
                          <label class="photo-btn photo-btn-alt">
                            ${ICONS.upload}<span>Upload Gallery</span>
                            <input type="file" accept="image/*" multiple class="hidden-file-input" data-photo-item="${item.id}" />
                          </label>
                          ${photos.length ? `<span class="text-sm text-muted">${photos.length} photo${photos.length === 1 ? '' : 's'} attached</span>` : ''}
                        </div>

                        ${photos.length ? `
                          <div class="photo-grid">
                            ${photos.map((p) => `
                              <div class="photo-thumb" data-action="lightbox" data-src="${p.dataUrl}" data-cap="${escapeHtml(`${item.label}${r.comment ? ' — ' + r.comment : ''}`)}">
                                <img src="${p.dataUrl}" alt="Audit photo" />
                                <button type="button" class="photo-del-btn" title="Remove photo" data-action="delete-photo" data-item-id="${item.id}" data-photo-id="${p.id}">&times;</button>
                              </div>
                            `).join('')}
                          </div>
                        ` : ''}
                      </div>
                    `}
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        `;
      }).join('')}

      <!-- Overall Notes -->
      <div class="card card-pad mb-4">
        <div class="field" style="margin-bottom:0">
          <label for="overallNotesInput">Overall Audit Remarks / Follow-up Summary</label>
          <textarea id="overallNotesInput" class="textarea" placeholder="Summary notes for the owner (e.g., pending repairs, deadlines, standout staff)...">${escapeHtml(audit.overallNotes || '')}</textarea>
        </div>
      </div>

      <!-- Signatures (Matching PDF Page 2) -->
      <div class="card card-pad mb-4">
        <h2 class="card-title mb-3">Signatures</h2>
        <div class="sig-grid">
          <div class="sig-box">
            <div class="fw-bold" style="font-size:13.5px;">Shop Audit By</div>
            <div class="sig-canvas-wrap">
              <canvas class="sig-canvas" id="auditorSigCanvas"></canvas>
              <div class="sig-hint" id="auditorSigHint" style="${audit.auditorSignature ? 'display:none' : ''}">Sign here (finger or mouse)</div>
            </div>
            <div class="flex justify-between items-center mb-3 no-print">
              <span class="text-sm text-muted">Area Manager / Auditor</span>
              <button class="btn btn-ghost btn-sm" data-action="clear-sig" data-role="auditor">Clear</button>
            </div>
            <div class="form-grid-2">
              <input type="text" id="auditorNameInput" class="input" placeholder="Auditor Name" value="${escapeHtml(audit.auditorName || state.settings.auditorName || '')}" />
              <input type="date" id="auditorDateInput" class="input" value="${audit.auditorDate || audit.date || getTodayDate()}" />
            </div>
          </div>

          <div class="sig-box">
            <div class="fw-bold" style="font-size:13.5px;">Shop Manager</div>
            <div class="sig-canvas-wrap">
              <canvas class="sig-canvas" id="managerSigCanvas"></canvas>
              <div class="sig-hint" id="managerSigHint" style="${audit.managerSignature ? 'display:none' : ''}">Sign here (finger or mouse)</div>
            </div>
            <div class="flex justify-between items-center mb-3 no-print">
              <span class="text-sm text-muted">Branch Manager Acknowledgement</span>
              <button class="btn btn-ghost btn-sm" data-action="clear-sig" data-role="manager">Clear</button>
            </div>
            <div class="form-grid-2">
              <input type="text" id="managerNameInput" class="input" placeholder="Manager Name" value="${escapeHtml(audit.managerName || shop?.managerName || '')}" />
              <input type="date" id="managerDateInput" class="input" value="${audit.managerDate || audit.date || getTodayDate()}" />
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Action Bar -->
      <div class="flex flex-wrap justify-between gap-2 no-print">
        <button class="btn btn-secondary" data-action="save-draft">Save as Draft</button>
        <div class="flex flex-wrap gap-2">
          <button class="btn btn-secondary" data-action="download-single-audit" data-id="${audit.id}">${ICONS.download}<span>Download Branch Report</span></button>
          <button class="btn btn-primary" data-action="complete-audit">${ICONS.check}<span>${audit.status === 'completed' ? 'Save Completed Audit' : 'Complete Audit'}</span></button>
        </div>
      </div>
    `;

    // Initialize signature canvases on next frame so dimensions are settled
    requestAnimationFrame(() => {
      initSignaturePad('auditorSigCanvas', 'auditorSigHint', audit.auditorSignature, (dataUrl) => {
        if (!state.activeAudit) return;
        state.activeAudit.auditorSignature = dataUrl;
        scheduleSave();
      });
      initSignaturePad('managerSigCanvas', 'managerSigHint', audit.managerSignature, (dataUrl) => {
        if (!state.activeAudit) return;
        state.activeAudit.managerSignature = dataUrl;
        scheduleSave();
      });
    });
  }

  function updateAuditHeaderLive() {
    if (!state.activeAudit) return;
    const stats = computeAuditStats(state.activeAudit);
    const pill = document.getElementById('liveScorePill');
    const prog = document.getElementById('liveProgressText');
    if (pill) pill.textContent = stats.score !== null ? `${stats.score}%` : '—';
    if (prog) {
      prog.innerHTML = `<strong>${stats.answered}</strong>/${stats.total} &bull; <span style="color:${stats.no ? 'var(--fail)' : 'inherit'}"><strong>${stats.no}</strong> issues</span> &bull; <strong>${stats.photos}</strong> photos`;
    }
  }

  function scheduleSave(immediate = false) {
    if (!state.activeAudit) return;
    state.saveStatusText = 'Saving...';
    const el = document.getElementById('saveStatusText');
    if (el) el.textContent = 'Saving...';

    clearTimeout(state.savingTimer);
    const doSave = async () => {
      if (!state.activeAudit) return;
      state.activeAudit.updatedAt = new Date().toISOString();
      await FMStorage.saveAudit(state.activeAudit);
      const idx = state.audits.findIndex((a) => a.id === state.activeAudit.id);
      if (idx >= 0) state.audits[idx] = state.activeAudit;
      else state.audits.unshift(state.activeAudit);
      state.saveStatusText = `Saved ${formatTime(state.activeAudit.updatedAt)}`;
      const sEl = document.getElementById('saveStatusText');
      if (sEl) sEl.textContent = state.saveStatusText;
      updateStorageLabel();
    };
    if (immediate) doSave();
    else state.savingTimer = setTimeout(doSave, 350);
  }

  // Signature pad helper
  function initSignaturePad(canvasId, hintId, existingDataUrl, onChange) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const hint = document.getElementById(hintId);
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(260, Math.round(rect.width * dpr));
    canvas.height = Math.max(120, Math.round(rect.height * dpr));
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#1c2825';

    if (existingDataUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
      };
      img.src = existingDataUrl;
    }

    let drawing = false;
    let moved = false;

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    canvas.onpointerdown = (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      moved = false;
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      if (hint) hint.style.display = 'none';
    };

    canvas.onpointermove = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      moved = true;
    };

    const endDraw = () => {
      if (!drawing) return;
      drawing = false;
      if (moved) {
        onChange(canvas.toDataURL('image/png'));
      }
    };

    canvas.onpointerup = endDraw;
    canvas.onpointercancel = endDraw;
  }

  // =========================================================================
  // 5. OWNER REPORT VIEW (MONTHLY SHARE PACK + BACKUP)
  // =========================================================================
  function renderReport() {
    const month = state.selectedMonth;
    const monthAudits = state.audits.filter((a) => a.month === month);
    const enriched = monthAudits.map((a) => ({
      ...a,
      shop: getShopById(a.shopId),
      stats: computeAuditStats(a)
    }));
    const completed = enriched.filter((a) => a.status === 'completed');
    const scoreItems = enriched.filter((a) => a.stats.score !== null);
    const avgScore = scoreItems.length
      ? Math.round(scoreItems.reduce((s, a) => s + a.stats.score, 0) / scoreItems.length)
      : null;
    const totalIssues = enriched.reduce((s, a) => s + a.stats.no, 0);
    const totalPhotos = enriched.reduce((s, a) => s + a.stats.photos, 0);
    const targetShops = Math.max(state.shops.length, state.settings.targetShops || DEFAULT_TARGET_SHOPS);

    const visibleAudits = state.reportBranchFilter === 'ALL'
      ? enriched
      : enriched.filter((a) => a.id === state.reportBranchFilter);

    const allIssues = [];
    for (const a of visibleAudits) {
      for (const it of a.stats.issues) {
        allIssues.push({
          ...it,
          shopName: a.shop?.name || a.shopName || 'Branch',
          date: a.date
        });
      }
    }

    appRoot.innerHTML = `
      ${ownerReadOnlyBannerHtml()}
      <div class="page-header">
        <div>
          <h1 class="page-title">Owner Monthly Report</h1>
          <p class="page-subtitle">Share ${formatMonthLabel(month)} results — including issue photos, scores &amp; signatures — securely with the owner.</p>
        </div>
        <div class="header-actions">
          <label class="month-picker">
            <span class="text-sm fw-bold text-muted">Month</span>
            <input type="month" id="globalMonthPicker" value="${month}" />
          </label>
        </div>
      </div>

      <div class="export-grid no-print">
        <button class="export-tile secure" data-action="download-protected-html">
          <span class="export-tile-icon">${ICONS.lock}</span>
          <span class="export-tile-title">Encrypted Owner Report (.html)</span>
          <span class="export-tile-desc">Recommended! Password-locked AES-256 file with all photos &amp; scores. Safe to send on WhatsApp/Email.</span>
        </button>

        <button class="export-tile featured" data-action="download-owner-html">
          <span class="export-tile-icon">${ICONS.download}</span>
          <span class="export-tile-title">Standard Owner Report (.html)</span>
          <span class="export-tile-desc">Interactive offline report (no password) with branch summary, zoomable photos &amp; signatures.</span>
        </button>

        <button class="export-tile" data-action="share-whatsapp">
          <span class="export-tile-icon">${ICONS.share}</span>
          <span class="export-tile-title">Share WhatsApp Summary</span>
          <span class="export-tile-desc">Ready-made text summary of Chennai branch scores &amp; open issues for the owner.</span>
        </button>

        <button class="export-tile" data-action="print-page">
          <span class="export-tile-icon">${ICONS.printer}</span>
          <span class="export-tile-title">Print / Save PDF &amp; CSV</span>
          <span class="export-tile-desc">Clean A4 formatted PDF ready to print or archive. Use CSV button below for Excel.</span>
        </button>
      </div>

      <div class="print-only" style="margin-bottom:14px;border-bottom:2px solid #1e4d40;padding-bottom:8px;">
        <h1 style="margin:0;color:#1e4d40;">Foot Mantra – Monthly Audit Report (${formatMonthLabel(month)})</h1>
        <p style="margin:3px 0 0;">Prepared by: ${escapeHtml(state.settings.auditorName || 'Area Manager')}</p>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">Branches Audited</span>
          <span class="kpi-value primary">${completed.length} / ${targetShops}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Avg Compliance</span>
          <span class="kpi-value ${avgScore !== null && avgScore >= 85 ? 'pass' : ''}">${avgScore !== null ? `${avgScore}%` : '—'}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Total Issues (No)</span>
          <span class="kpi-value ${totalIssues > 0 ? 'fail' : 'pass'}">${totalIssues}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Evidence Photos</span>
          <span class="kpi-value">${totalPhotos}</span>
        </div>
      </div>

      <div class="flex flex-wrap justify-between items-center gap-2 mb-3 no-print">
        <div class="tabs" style="margin-bottom:0">
          <button class="tab-btn ${state.reportTab === 'summary' ? 'active' : ''}" data-action="report-tab" data-tab="summary">Executive Summary</button>
          <button class="tab-btn ${state.reportTab === 'issues' ? 'active' : ''}" data-action="report-tab" data-tab="issues">Issues &amp; Photos (${allIssues.length})</button>
          <button class="tab-btn ${state.reportTab === 'checklist' ? 'active' : ''}" data-action="report-tab" data-tab="checklist">Full Checklists</button>
        </div>

        <select class="select" id="reportBranchFilter" style="width:auto;min-width:170px;">
          <option value="ALL">All Audited Branches</option>
          ${enriched.map((a) => `<option value="${a.id}" ${state.reportBranchFilter === a.id ? 'selected' : ''}>${escapeHtml(a.shop?.name || a.shopName)}</option>`).join('')}
        </select>
      </div>

      ${state.reportTab === 'summary' ? `
        <div class="card mb-4">
          <div class="card-header">
            <h2 class="card-title">Branch-by-Branch Overview — ${formatMonthLabel(month)}</h2>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Branch</th>
                  <th>Manager</th>
                  <th>Audit Date</th>
                  <th>Status</th>
                  <th>Yes / No / N/A</th>
                  <th>Score</th>
                  <th>Photos</th>
                </tr>
              </thead>
              <tbody>
                ${state.shops.map((shop) => {
                  const a = enriched.find((x) => x.shopId === shop.id);
                  if (!a) {
                    return `<tr><td><strong>${escapeHtml(shop.name)}</strong><div class="text-sm text-muted">${escapeHtml(shop.code || '')}</div></td><td>${escapeHtml(shop.managerName || '—')}</td><td>—</td><td><span class="badge badge-na">Pending</span></td><td>—</td><td>—</td><td>—</td></tr>`;
                  }
                  return `<tr><td><strong>${escapeHtml(shop.name)}</strong><div class="text-sm text-muted">${escapeHtml(shop.code || '')}</div></td><td>${escapeHtml(a.managerName || shop.managerName || '—')}</td><td>${formatDate(a.date)}</td><td><span class="badge ${a.status === 'completed' ? 'badge-pass' : 'badge-warn'}">${a.status === 'completed' ? 'Completed' : 'Draft'}</span></td><td>${a.stats.yes} / <strong style="color:${a.stats.no ? 'var(--fail)' : 'inherit'}">${a.stats.no}</strong> / ${a.stats.na}</td><td>${getScoreBadge(a.stats.score)}</td><td>${a.stats.photos}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      ${state.reportTab === 'issues' || state.reportTab === 'summary' ? `
        <div class="card mb-4">
          <div class="card-header">
            <h2 class="card-title">Issues Found &amp; Photo Evidence</h2>
            <span class="badge ${allIssues.length ? 'badge-fail' : 'badge-pass'}">${allIssues.length} issue${allIssues.length === 1 ? '' : 's'}</span>
          </div>
          <div class="card-pad">
            ${allIssues.length === 0 ? `
              <p style="margin:0;color:var(--pass);font-weight:600;">No non-compliance issues reported for this selection.</p>
            ` : `
              <div class="issues-list">
                ${allIssues.map((it) => `
                  <div class="issue-card">
                    <div class="issue-card-top">
                      <span class="issue-title">${escapeHtml(it.shopName)} — ${escapeHtml(it.label)}</span>
                      <span class="badge ${it.severity === 'high' ? 'badge-fail' : it.severity === 'medium' ? 'badge-warn' : 'badge-na'}">${escapeHtml((it.severity || 'medium').toUpperCase())}</span>
                    </div>
                    <div class="issue-meta">${escapeHtml(it.sectionTitle)} &bull; ${formatDate(it.date)}</div>
                    ${it.comment ? `<div class="issue-comment">${escapeHtml(it.comment)}</div>` : ''}
                    ${it.photos.length ? `
                      <div class="photo-grid">
                        ${it.photos.map((p) => `
                          <div class="photo-thumb" data-action="lightbox" data-src="${p.dataUrl}" data-cap="${escapeHtml(`${it.shopName} • ${it.label}${it.comment ? ' — ' + it.comment : ''}`)}">
                            <img src="${p.dataUrl}" alt="Evidence photo" />
                          </div>
                        `).join('')}
                      </div>
                    ` : ''}
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      ` : ''}

      ${state.reportTab === 'checklist' ? `
        ${visibleAudits.length === 0 ? `
          <div class="card card-pad empty-state"><h3>No audits for ${formatMonthLabel(month)}</h3><p>Complete a shop audit to preview the full 45-item checklist here.</p></div>
        ` : visibleAudits.map((a) => `
          <div class="card mb-4">
            <div class="card-header">
              <div>
                <h2 class="card-title">${escapeHtml(a.shop?.name || a.shopName)} — Full Checklist</h2>
                <div class="card-sub">Date: ${formatDate(a.date)} &bull; ${a.stats.yes} Yes &bull; ${a.stats.no} No &bull; ${a.stats.na} N/A</div>
              </div>
              ${getScoreBadge(a.stats.score)}
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Section</th><th>Checklist Item</th><th>Status</th><th>Comments</th></tr></thead>
                <tbody>
                  ${CHECKLIST_SECTIONS.map((sec) => sec.items.map((item) => {
                    const r = a.responses?.[item.id] || {};
                    const stBadge = r.status === 'yes'
                      ? '<span class="badge badge-pass">Yes</span>'
                      : r.status === 'no'
                        ? '<span class="badge badge-fail">No</span>'
                        : r.status === 'na'
                          ? '<span class="badge badge-na">N/A</span>'
                          : '<span class="badge badge-na">—</span>';
                    return `<tr><td class="text-muted">${escapeHtml(sec.title)}</td><td>${escapeHtml(item.label)}</td><td>${stBadge}</td><td>${escapeHtml(r.comment || '')}</td></tr>`;
                  }).join('')).join('')}
                </tbody>
              </table>
            </div>
            <div class="card-pad" style="border-top:1px solid var(--border);">
              <div class="sig-grid">
                <div>
                  <div class="text-sm text-muted fw-bold">SHOP AUDIT BY</div>
                  ${a.auditorSignature ? `<img src="${a.auditorSignature}" class="report-sig-preview" alt="Auditor signature" />` : `<div style="height:36px;" class="text-sm text-muted">Not signed</div>`}
                  <div class="fw-bold">${escapeHtml(a.auditorName || 'Area Manager')}</div>
                  <div class="text-sm text-muted">${formatDate(a.auditorDate || a.date)}</div>
                </div>
                <div>
                  <div class="text-sm text-muted fw-bold">SHOP MANAGER</div>
                  ${a.managerSignature ? `<img src="${a.managerSignature}" class="report-sig-preview" alt="Manager signature" />` : `<div style="height:36px;" class="text-sm text-muted">Not signed</div>`}
                  <div class="fw-bold">${escapeHtml(a.managerName || 'Shop Manager')}</div>
                  <div class="text-sm text-muted">${formatDate(a.managerDate || a.date)}</div>
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      ` : ''}

      <!-- Backup & Sync Strip -->
      <div class="card card-pad no-print">
        <div class="flex flex-wrap justify-between items-center gap-3">
          <div>
            <h3 class="card-title">Backup, Excel &amp; Security</h3>
            <p class="text-sm text-muted" style="margin:3px 0 0;">Export spreadsheet CSV, save an encrypted/plain backup JSON monthly, or configure your passcode lock.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button class="btn btn-secondary btn-sm" data-action="download-csv">${ICONS.table}<span>Export CSV</span></button>
            <button class="btn btn-secondary btn-sm" data-action="backup-json">${ICONS.download}<span>Backup JSON</span></button>
            ${!isOwnerReadOnly() ? `<button class="btn btn-secondary btn-sm" data-action="backup-encrypted">${ICONS.lock}<span>Encrypted Backup</span></button>` : ''}
            ${!isOwnerReadOnly() ? `<button class="btn btn-secondary btn-sm" data-action="restore-json">${ICONS.upload}<span>Restore JSON</span></button>` : ''}
            <button class="btn btn-ghost btn-sm" data-action="open-security">${ICONS.shield}<span>Security</span></button>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // MODALS: Shop Form, New Audit Picker, Settings, WhatsApp Preview
  // =========================================================================
  function openShopModal(existing = null) {
    const nextNum = state.shops.length + 1;
    const defaultCode = `FM-${String(nextNum).padStart(2, '0')}`;
    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">${existing ? 'Edit Branch' : 'Add Foot Mantra Branch'}</h3>
        <button class="btn btn-ghost btn-icon" data-action="close-modal">&times;</button>
      </div>
      <form id="shopForm">
        <div class="modal-body">
          <div class="form-grid-2">
            <div class="field">
              <label for="shopName">Branch Name *</label>
              <input id="shopName" class="input" required placeholder="e.g. Velachery" value="${escapeHtml(existing?.name || '')}" />
            </div>
            <div class="field">
              <label for="shopCode">Branch Code</label>
              <input id="shopCode" class="input" placeholder="e.g. FM-02" value="${escapeHtml(existing?.code || defaultCode)}" />
            </div>
          </div>
          <div class="field">
            <label for="shopArea">Area / Locality</label>
            <input id="shopArea" class="input" placeholder="e.g. Velachery, Chennai" value="${escapeHtml(existing?.area || '')}" />
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label for="shopManager">Shop Manager Name</label>
              <input id="shopManager" class="input" placeholder="Manager name" value="${escapeHtml(existing?.managerName || '')}" />
            </div>
            <div class="field">
              <label for="shopPhone">Phone Number</label>
              <input id="shopPhone" class="input" placeholder="+91 ..." value="${escapeHtml(existing?.phone || '')}" />
            </div>
          </div>
          <div class="field" style="margin-bottom:0">
            <label for="shopAddress">Address (Optional)</label>
            <textarea id="shopAddress" class="textarea" style="min-height:60px;" placeholder="Full street address">${escapeHtml(existing?.address || '')}</textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          ${!existing ? `<button type="submit" class="btn btn-soft" data-add-another="true">Save &amp; Add Another</button>` : ''}
          <button type="submit" class="btn btn-primary">${existing ? 'Save Changes' : 'Save Branch'}</button>
        </div>
      </form>
    `);

    const form = document.getElementById('shopForm');
    let addAnother = false;
    form.querySelectorAll('button[type="submit"]').forEach((btn) => {
      btn.addEventListener('click', () => { addAnother = btn.dataset.addAnother === 'true'; });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('shopName').value.trim();
      if (!name) return;
      const shop = {
        id: existing?.id || uid('shop'),
        name,
        code: document.getElementById('shopCode').value.trim(),
        area: document.getElementById('shopArea').value.trim(),
        managerName: document.getElementById('shopManager').value.trim(),
        phone: document.getElementById('shopPhone').value.trim(),
        address: document.getElementById('shopAddress').value.trim(),
        createdAt: existing?.createdAt || new Date().toISOString(),
        isSample: false
      };
      await FMStorage.saveShop(shop);
      await reloadData();
      toast(existing ? `${shop.name} updated` : `${shop.name} added!`, 'success');
      if (addAnother) {
        openShopModal(null);
      } else {
        closeModal();
        render();
      }
    });
  }

  function openNewAuditModal(preselectedShopId = '') {
    if (state.shops.length === 0) {
      toast('Add a shop first to start an audit.', 'error');
      openShopModal(null);
      return;
    }
    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">Start Monthly Audit</h3>
        <button class="btn btn-ghost btn-icon" data-action="close-modal">&times;</button>
      </div>
      <form id="newAuditForm">
        <div class="modal-body">
          <div class="field">
            <label for="newAuditShop">Select Branch</label>
            <select id="newAuditShop" class="select" required>
              ${state.shops.map((s) => `<option value="${s.id}" ${s.id === preselectedShopId ? 'selected' : ''}>${escapeHtml(s.name)}${s.code ? ` (${escapeHtml(s.code)})` : ''}</option>`).join('')}
            </select>
          </div>
          <div class="form-grid-2">
            <div class="field" style="margin-bottom:0">
              <label for="newAuditMonth">Audit Month</label>
              <input type="month" id="newAuditMonth" class="input" required value="${state.selectedMonth}" />
            </div>
            <div class="field" style="margin-bottom:0">
              <label for="newAuditDate">Inspection Date</label>
              <input type="date" id="newAuditDate" class="input" required value="${getTodayDate()}" />
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Open Checklist</button>
        </div>
      </form>
    `);

    document.getElementById('newAuditForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const shopId = document.getElementById('newAuditShop').value;
      const month = document.getElementById('newAuditMonth').value;
      const date = document.getElementById('newAuditDate').value;
      closeModal();
      await startOrResumeAudit(shopId, month, date);
    });
  }

  async function startOrResumeAudit(shopId, month = state.selectedMonth, date = getTodayDate()) {
    const existing = state.audits.find((a) => a.shopId === shopId && a.month === month);
    if (existing) {
      openAuditEditor(existing.id);
      toast('Opened existing audit for this month.');
      return;
    }
    const shop = getShopById(shopId);
    const responses = {};
    for (const item of ALL_CHECKLIST_ITEMS) {
      responses[item.id] = { status: '', comment: '', severity: 'medium', photos: [] };
    }
    const newAudit = {
      id: uid('audit'),
      shopId,
      shopName: shop?.name || 'Branch',
      month,
      date,
      status: 'draft',
      responses,
      overallNotes: '',
      auditorName: state.settings.auditorName || 'Area Manager',
      auditorDate: date,
      auditorSignature: '',
      managerName: shop?.managerName || '',
      managerDate: date,
      managerSignature: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await FMStorage.saveAudit(newAudit);
    state.audits.unshift(newAudit);
    state.selectedMonth = month;
    openAuditEditor(newAudit.id);
  }

  function openAuditEditor(auditId) {
    const audit = state.audits.find((a) => a.id === auditId);
    if (!audit) return;
    // Clone so live edits stay clean
    state.activeAudit = JSON.parse(JSON.stringify(audit));
    state.collapsedSections = {};
    state.expandedExtraItems = {};
    state.saveStatusText = 'All changes saved';
    state.view = 'audit-edit';
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openSettingsModal() {
    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">Audit Settings</h3>
        <button class="btn btn-ghost btn-icon" data-action="close-modal">&times;</button>
      </div>
      <form id="settingsForm">
        <div class="modal-body">
          <div class="field">
            <label for="setAuditorName">Your Name (Default Area Manager / Auditor)</label>
            <input id="setAuditorName" class="input" value="${escapeHtml(state.settings.auditorName || '')}" placeholder="Area Manager" />
          </div>
          <div class="field" style="margin-bottom:0">
            <label for="setTargetShops">Total Number of Shops to Audit Monthly</label>
            <input id="setTargetShops" type="number" min="1" max="200" class="input" value="${state.settings.targetShops || DEFAULT_TARGET_SHOPS}" />
          </div>
        </div>
        <div class="modal-footer" style="justify-content:space-between;">
          <button type="button" class="btn btn-danger btn-sm" data-action="reset-all-data">Clear All Data</button>
          <div class="flex gap-2">
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Settings</button>
          </div>
        </div>
      </form>
    `);

    document.getElementById('settingsForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      state.settings = {
        ...state.settings,
        auditorName: document.getElementById('setAuditorName').value.trim() || 'Area Manager',
        targetShops: Math.max(1, parseInt(document.getElementById('setTargetShops').value, 10) || DEFAULT_TARGET_SHOPS)
      };
      await FMStorage.saveSettings(state.settings);
      closeModal();
      toast('Settings saved.', 'success');
      render();
    });
  }

  function openWhatsAppModal() {
    const summary = FMReport.generateWhatsAppSummary({
      month: state.selectedMonth,
      shops: state.shops,
      audits: state.audits
    });
    openModal(`
      <div class="modal-header">
        <h3 class="modal-title">WhatsApp Owner Summary</h3>
        <button class="btn btn-ghost btn-icon" data-action="close-modal">&times;</button>
      </div>
      <div class="modal-body">
        <p class="text-sm text-muted" style="margin-top:0">Copy this summary or open WhatsApp directly. Tip: also attach the downloaded <strong>Owner Report (.html)</strong> file so the owner can view all issue photos!</p>
        <textarea id="waSummaryText" class="textarea" style="min-height:220px;font-family:monospace;font-size:12.5px;">${escapeHtml(summary)}</textarea>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" id="copyWaBtn">Copy Text</button>
        <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(summary)}">Open WhatsApp</a>
      </div>
    `);
    document.getElementById('copyWaBtn').addEventListener('click', async () => {
      const txt = document.getElementById('waSummaryText').value;
      try {
        await navigator.clipboard.writeText(txt);
        toast('Summary copied!', 'success');
      } catch {
        document.getElementById('waSummaryText').select();
        document.execCommand('copy');
        toast('Summary copied!', 'success');
      }
    });
  }

  // =========================================================================
  // GLOBAL EVENT DELEGATION
  // =========================================================================
  document.addEventListener('click', async (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      navigate(navBtn.dataset.nav);
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;

    // Prevent section toggle when clicking buttons inside header
    if (action === 'toggle-section' && e.target.closest('button')) return;

    // Read-only guard for Owner View
    const mutatingActions = new Set([
      'open-add-shop', 'open-edit-shop', 'delete-shop', 'open-new-audit',
      'start-audit-shop', 'edit-audit', 'delete-audit', 'save-draft',
      'complete-audit', 'mark-section-yes', 'set-status', 'set-severity',
      'delete-photo', 'clear-sig', 'backup-encrypted', 'restore-json',
      'reset-all-data', 'load-chennai-branches'
    ]);
    if (isOwnerReadOnly() && mutatingActions.has(action)) {
      toast('Read-Only Owner View. Unlock with Auditor passcode to edit.', 'error');
      return;
    }

    switch (action) {
      case 'close-modal': closeModal(); break;
      case 'open-security': openSecurityModal(); break;
      case 'lock-now': closeModal(); lockPortalNow(); break;
      case 'load-chennai-branches': {
        const added = await FMStorage.loadOfficialChennaiBranches(false);
        await reloadData();
        toast(added > 0 ? `Added ${added} official Chennai branch(es)!` : 'All 10 official Chennai branches synced!', 'success');
        render();
        break;
      }
      case 'download-protected-html': openProtectedReportModal(); break;
      case 'backup-encrypted': {
        const pwd = prompt('Enter a password to encrypt your backup JSON (min 4 characters):');
        if (!pwd || pwd.length < 4) { toast('Backup cancelled (password min 4 chars).', 'error'); break; }
        const data = await FMStorage.exportAllData();
        const enc = await FMSecurity.encryptString(JSON.stringify(data), pwd);
        downloadBlob(
          JSON.stringify({ app: 'FootMantraAudit', encrypted: true, payload: enc }, null, 2),
          `FootMantra-ENCRYPTED-Backup-${getTodayDate()}.json`,
          'application/json'
        );
        toast('AES-256 encrypted backup downloaded!', 'success');
        break;
      }
      case 'go-report': navigate('report'); break;
      case 'open-add-shop': openShopModal(null); break;
      case 'open-edit-shop': {
        const s = getShopById(actionEl.dataset.id);
        if (s) openShopModal(s);
        break;
      }
      case 'delete-shop': {
        const id = actionEl.dataset.id;
        const s = getShopById(id);
        if (!s) return;
        const count = state.audits.filter((a) => a.shopId === id).length;
        const msg = count
          ? `Delete "${s.name}" and its ${count} audit record(s)?`
          : `Delete branch "${s.name}"?`;
        if (!confirm(msg)) return;
        await FMStorage.deleteShop(id);
        for (const a of state.audits.filter((x) => x.shopId === id)) {
          await FMStorage.deleteAudit(a.id);
        }
        await reloadData();
        toast(`Deleted ${s.name}`);
        render();
        break;
      }
      case 'open-new-audit': openNewAuditModal(); break;
      case 'start-audit-shop': {
        const shopId = actionEl.dataset.shopId;
        await startOrResumeAudit(shopId, state.selectedMonth, getTodayDate());
        break;
      }
      case 'edit-audit': openAuditEditor(actionEl.dataset.id); break;
      case 'delete-audit': {
        if (!confirm('Delete this audit record? This cannot be undone.')) return;
        await FMStorage.deleteAudit(actionEl.dataset.id);
        await reloadData();
        toast('Audit deleted.');
        render();
        break;
      }
      case 'close-audit': {
        if (state.activeAudit) await scheduleSave(true);
        navigate('dashboard');
        break;
      }
      case 'save-draft': {
        if (!state.activeAudit) return;
        state.activeAudit.status = 'draft';
        await scheduleSave(true);
        toast('Draft saved.', 'success');
        break;
      }
      case 'complete-audit': {
        if (!state.activeAudit) return;
        const stats = computeAuditStats(state.activeAudit);
        const missingComments = stats.issues.filter((i) => !i.comment.trim() && i.photos.length === 0).length;
        if (stats.unanswered > 0) {
          if (!confirm(`${stats.unanswered} checklist item(s) are still unanswered. Mark audit as completed anyway?`)) return;
        } else if (missingComments > 0) {
          if (!confirm(`${missingComments} "No" issue(s) have no comment or photo yet. Complete anyway?`)) return;
        }
        state.activeAudit.status = 'completed';
        await scheduleSave(true);
        toast('Audit completed & ready for owner report!', 'success');
        navigate('dashboard');
        break;
      }
      case 'toggle-section': {
        const sid = actionEl.dataset.sectionId;
        state.collapsedSections[sid] = !state.collapsedSections[sid];
        const secEl = document.getElementById(`sec_${sid}`);
        if (secEl) secEl.classList.toggle('collapsed', state.collapsedSections[sid]);
        break;
      }
      case 'jump-section': {
        const sid = actionEl.dataset.sectionId;
        state.collapsedSections[sid] = false;
        const secEl = document.getElementById(`sec_${sid}`);
        if (secEl) {
          secEl.classList.remove('collapsed');
          secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        break;
      }
      case 'mark-section-yes': {
        e.stopPropagation();
        const sid = actionEl.dataset.sectionId;
        const sec = CHECKLIST_SECTIONS.find((x) => x.id === sid);
        if (!sec || !state.activeAudit) return;
        for (const item of sec.items) {
          if (!state.activeAudit.responses[item.id]) {
            state.activeAudit.responses[item.id] = { status: 'yes', comment: '', severity: 'low', photos: [] };
          } else {
            state.activeAudit.responses[item.id].status = 'yes';
          }
        }
        scheduleSave();
        renderAuditEditor();
        toast(`Marked all items in ${sec.title} as Yes`);
        break;
      }
      case 'set-status': {
        if (!state.activeAudit) return;
        const itemId = actionEl.dataset.itemId;
        const value = actionEl.dataset.value;
        if (!state.activeAudit.responses[itemId]) {
          state.activeAudit.responses[itemId] = { status: value, comment: '', severity: 'medium', photos: [] };
        } else {
          state.activeAudit.responses[itemId].status = value;
        }
        scheduleSave();
        const scrollY = window.scrollY;
        renderAuditEditor();
        window.scrollTo({ top: scrollY, behavior: 'instant' });
        break;
      }
      case 'set-severity': {
        if (!state.activeAudit) return;
        const itemId = actionEl.dataset.itemId;
        state.activeAudit.responses[itemId].severity = actionEl.dataset.value;
        scheduleSave();
        const scrollY = window.scrollY;
        renderAuditEditor();
        window.scrollTo({ top: scrollY, behavior: 'instant' });
        break;
      }
      case 'expand-extra': {
        state.expandedExtraItems[actionEl.dataset.itemId] = true;
        const scrollY = window.scrollY;
        renderAuditEditor();
        window.scrollTo({ top: scrollY, behavior: 'instant' });
        break;
      }
      case 'delete-photo': {
        e.stopPropagation();
        if (!state.activeAudit) return;
        const itemId = actionEl.dataset.itemId;
        const photoId = actionEl.dataset.photoId;
        const resp = state.activeAudit.responses[itemId];
        if (resp && Array.isArray(resp.photos)) {
          resp.photos = resp.photos.filter((p) => p.id !== photoId);
        }
        scheduleSave();
        const scrollY = window.scrollY;
        renderAuditEditor();
        window.scrollTo({ top: scrollY, behavior: 'instant' });
        toast('Photo removed');
        break;
      }
      case 'clear-sig': {
        const role = actionEl.dataset.role;
        if (!state.activeAudit) return;
        if (role === 'auditor') {
          state.activeAudit.auditorSignature = '';
          initSignaturePad('auditorSigCanvas', 'auditorSigHint', '', (d) => {
            if (!state.activeAudit) return;
            state.activeAudit.auditorSignature = d;
            scheduleSave();
          });
          document.getElementById('auditorSigHint').style.display = 'grid';
        } else {
          state.activeAudit.managerSignature = '';
          initSignaturePad('managerSigCanvas', 'managerSigHint', '', (d) => {
            if (!state.activeAudit) return;
            state.activeAudit.managerSignature = d;
            scheduleSave();
          });
          document.getElementById('managerSigHint').style.display = 'grid';
        }
        scheduleSave();
        break;
      }
      case 'lightbox': {
        openLightbox(actionEl.dataset.src, actionEl.dataset.cap || '');
        break;
      }
      case 'print-page': window.print(); break;
      case 'report-tab': {
        state.reportTab = actionEl.dataset.tab;
        renderReport();
        break;
      }
      case 'download-owner-html': {
        const monthAudits = state.audits.filter((a) => a.month === state.selectedMonth);
        if (monthAudits.length === 0) {
          toast('No audits in this month yet.', 'error');
          return;
        }
        await FMReport.downloadOwnerHTML({
          month: state.selectedMonth,
          shops: state.shops,
          audits: state.audits,
          settings: state.settings
        });
        toast('Owner Report (.html) downloaded!', 'success');
        break;
      }
      case 'download-single-audit': {
        const audit = (state.activeAudit && state.activeAudit.id === actionEl.dataset.id)
          ? state.activeAudit
          : state.audits.find((a) => a.id === actionEl.dataset.id);
        if (!audit) return;
        const shop = getShopById(audit.shopId);
        await FMReport.downloadSingleAuditHTML(audit, shop, state.settings);
        toast('Branch report downloaded!', 'success');
        break;
      }
      case 'share-whatsapp': openWhatsAppModal(); break;
      case 'download-csv': {
        const monthAudits = state.audits.filter((a) => a.month === state.selectedMonth);
        if (monthAudits.length === 0) {
          toast('No audits in this month yet.', 'error');
          return;
        }
        FMReport.downloadCSV({
          month: state.selectedMonth,
          shops: state.shops,
          audits: state.audits
        });
        toast('CSV exported!', 'success');
        break;
      }
      case 'backup-json': {
        const data = await FMStorage.exportAllData();
        downloadBlob(JSON.stringify(data, null, 2), `FootMantra-Backup-${getTodayDate()}.json`, 'application/json');
        toast('Full backup JSON downloaded!', 'success');
        break;
      }
      case 'restore-json': {
        document.getElementById('restoreJsonInput').click();
        break;
      }
      case 'open-settings': openSettingsModal(); break;
      case 'reset-all-data': {
        if (!confirm('Delete ALL shops, audits, and photos from this browser? Make sure you downloaded a Backup JSON first!')) return;
        await FMStorage.clearAllData();
        await reloadData();
        closeModal();
        toast('All local data cleared.');
        navigate('dashboard');
        break;
      }
    }
  });

  // Delegated Input / Change handlers
  document.addEventListener('change', async (e) => {
    const t = e.target;

    if (t.id === 'globalMonthPicker') {
      state.selectedMonth = t.value || getCurrentMonth();
      state.reportBranchFilter = 'ALL';
      render();
      return;
    }

    if (t.id === 'auditFilterShop') { state.auditFilterShop = t.value; renderAudits(); return; }
    if (t.id === 'auditFilterMonth') { state.auditFilterMonth = t.value; renderAudits(); return; }
    if (t.id === 'auditFilterStatus') { state.auditFilterStatus = t.value; renderAudits(); return; }
    if (t.id === 'reportBranchFilter') { state.reportBranchFilter = t.value; renderReport(); return; }

    if (t.id === 'auditDateInput' && state.activeAudit) { state.activeAudit.date = t.value; scheduleSave(); return; }
    if (t.id === 'auditMonthInput' && state.activeAudit) { state.activeAudit.month = t.value; state.selectedMonth = t.value; scheduleSave(); return; }
    if (t.id === 'auditorDateInput' && state.activeAudit) { state.activeAudit.auditorDate = t.value; scheduleSave(); return; }
    if (t.id === 'managerDateInput' && state.activeAudit) { state.activeAudit.managerDate = t.value; scheduleSave(); return; }

    // Camera / Gallery photo upload
    if (t.dataset && t.dataset.photoItem && state.activeAudit) {
      const itemId = t.dataset.photoItem;
      const files = Array.from(t.files || []);
      if (!files.length) return;
      toast(`Compressing ${files.length} photo${files.length === 1 ? '' : 's'}...`);
      try {
        if (!state.activeAudit.responses[itemId]) {
          state.activeAudit.responses[itemId] = { status: '', comment: '', severity: 'medium', photos: [] };
        }
        const resp = state.activeAudit.responses[itemId];
        if (!Array.isArray(resp.photos)) resp.photos = [];
        for (const file of files) {
          const compressed = await compressImageFile(file);
          resp.photos.push(compressed);
        }
        scheduleSave(true);
        const scrollY = window.scrollY;
        renderAuditEditor();
        window.scrollTo({ top: scrollY, behavior: 'instant' });
        toast(`${files.length} photo${files.length === 1 ? '' : 's'} attached!`, 'success');
      } catch (err) {
        toast('Could not add photo: ' + err.message, 'error');
      }
      t.value = '';
      return;
    }

    // Restore JSON backup (supports plain AND AES-256 encrypted backups)
    if (t.id === 'restoreJsonInput') {
      const file = t.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        let payload = JSON.parse(text);
        if (payload && payload.encrypted && payload.payload) {
          const pwd = prompt('This backup is encrypted. Enter its password to decrypt:');
          if (!pwd) { t.value = ''; return; }
          const decryptedText = await FMSecurity.decryptString(payload.payload, pwd);
          payload = JSON.parse(decryptedText);
        }
        const replace = confirm('Click OK to REPLACE current data with backup, or Cancel to MERGE with existing data.');
        await FMStorage.importAllData(payload, replace ? 'replace' : 'merge');
        await reloadData();
        toast('Backup restored successfully!', 'success');
        render();
      } catch (err) {
        toast('Could not restore backup: ' + (err.message || 'Wrong password or invalid file'), 'error');
      }
      t.value = '';
    }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!state.activeAudit) return;

    if (t.dataset && t.dataset.commentItem) {
      const itemId = t.dataset.commentItem;
      if (!state.activeAudit.responses[itemId]) {
        state.activeAudit.responses[itemId] = { status: '', comment: '', severity: 'medium', photos: [] };
      }
      state.activeAudit.responses[itemId].comment = t.value;
      scheduleSave();
      return;
    }
    if (t.id === 'overallNotesInput') { state.activeAudit.overallNotes = t.value; scheduleSave(); return; }
    if (t.id === 'auditorNameInput') { state.activeAudit.auditorName = t.value; scheduleSave(); return; }
    if (t.id === 'managerNameInput') { state.activeAudit.managerName = t.value; scheduleSave(); return; }
  });

  // Modal & Lightbox dismissal
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('mobileQuickAuditBtn').addEventListener('click', () => openNewAuditModal());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeModal();
    }
  });

  // Boot with Security Gate
  (async function boot() {
    await FMStorage.initIfEmpty();
    await reloadData();
    const sessionRole = FMSecurity.getSessionRole();

    if (state.security.enabled) {
      if (sessionRole === 'auditor' || sessionRole === 'owner') {
        state.role = sessionRole;
        FMSecurity.startIdleWatcher(state.settings.autoLockMinutes, lockPortalNow);
        updateSecurityBadges();
        render();
      } else {
        showLockScreen('unlock');
      }
    } else if (!state.security.skipped && FMSecurity.isCryptoAvailable()) {
      render();
      showLockScreen('setup');
    } else {
      state.role = 'auditor';
      updateSecurityBadges();
      render();
    }
  })();
})();
