# Foot Mantra – Area Manager Audit Portal (Chennai)

A **100% free**, mobile-friendly inspection checklist web app branded with the **official Foot Mantra theme & logo** from [footmantra.in](https://footmantra.in/), pre-loaded with all **10 distinct Chennai branches**, issue photo capture, passcode lock, and **AES-256-GCM encrypted Owner Reports**.

## Included Chennai Branches (from footmantra.in)

1. **FM-01 — Tambaram** (West Tambaram · `+91-8870088039`)
2. **FM-02 — Adyar** (Gandhi Nagar · `+91-8939400005`)
3. **FM-03 — Alwarpet / Teynampet** (Eldams Rd · `+91-8939455556`)
4. **FM-04 — Anna Nagar / Mogappair / Padi** (Anna Nagar West Ext · `+91-8939459233`)
5. **FM-05 — Guindy (Uptown @ Kathipara – 24/7)** (Urban Square · `+91-8939400055`)
6. **FM-06 — Nungambakkam** (Nungambakkam High Rd · `+91-8939400098`)
7. **FM-07 — Perumbakkam** (Hospital Rd · `+91-8939455506`)
8. **FM-08 — Porur** (Sakthi Nagar · `+91-8939400010`)
9. **FM-09 — Vadapalani** (Arcot Rd · `+91-8939400016`)
10. **FM-10 — Velachery** (Velachery Bypass Rd · `+91-8939400008`)

*(You can still add, edit, or delete branches anytime inside **Chennai Shops (10)**.)*

## Security Features Included

- **Passcode Portal Lock (PBKDF2-SHA256, 120,000 iterations + random salt)** — No plain-text passwords stored anywhere in code or GitHub.
- **Two Access Roles**:
  - **Auditor Passcode** — Full edit access (conduct audits, capture photos, manage shops).
  - **Owner Passcode (Optional)** — **Read-Only View** (inspect scores, photos, signatures, and reports without accidental edits).
- **Brute-Force Cooldown & Auto-Lock** — 30s lockout after 5 wrong attempts + configurable idle auto-lock (5 / 15 / 30 min).
- **Strict Content Security Policy (CSP)** & `no-referrer` meta headers + full HTML escaping against XSS.
- **AES-256-GCM Encrypted Owner Report (`.html`)** — Password-locks the entire standalone HTML report (including photos & signatures). Even if forwarded on WhatsApp or Email, nobody can read it without the password!
- **AES-256 Encrypted Backup JSON** — Keep your backups protected too.

> **Honest Security Note:** GitHub Pages is static hosting, so data stays locally in the device browser (`IndexedDB`) — not on a shared server. That keeps your client's data private from the public internet. To share securely with the owner on another device, send the **Encrypted Owner Report (`.html`)** and share the password separately (e.g., via phone call or SMS).

## Upload to GitHub Pages (Important: Include `assets/`!)

When uploading to your GitHub repository, include **all** files **and** the `assets/` folder:
- `index.html`
- `styles.css`
- `data.js`
- `security.js`
- `storage.js`
- `report.js`
- `app.js`
- `manifest.json`
- `README.md`
- `assets/foot-mantra-logo.png`
- `assets/favicon.png`
