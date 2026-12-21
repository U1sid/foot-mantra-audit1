# Foot Mantra – Area Manager Audit Web App

A **100% free**, mobile-friendly inspection checklist web app built for **Foot Mantra** monthly audits across **10+ branches**. Designed to run directly on **GitHub Pages** with zero server or database fees.

## Features Included

- **Exact Official Checklist (8 Sections, 45 Items)** transcribed from the Foot Mantra Area Manager Audit PDF:
  1. Exterior & Branding (6 items)
  2. Reception & Customer Experience (7 items)
  3. Hygiene & Cleanliness (7 items)
  4. Therapy Area (6 items)
  5. Staff Grooming & Behaviour (6 items)
  6. Billing & Cash Management (5 items)
  7. Safety & Maintenance (5 items)
  8. Customer Feedback (3 items)
- **Issue Photo Capture** — Marking any item **No** opens the issue panel with **Take Photo** (mobile rear camera), **Upload Gallery**, **Comments**, and **Priority (Low / Medium / High)**. Photos are automatically compressed so they load fast and stay compact.
- **Manage All 10+ Shops** — Add, edit, and remove Foot Mantra branches anytime (with a quick **Save & Add Another** button).
- **Digital Signatures** — Touch / mouse signature pads for **Shop Audit By** and **Shop Manager**, plus dates.
- **Owner Monthly Reports (Multiple Ways to Share)**:
  - **Download Owner Report (.html)** — Single self-contained interactive report file with all branches, compliance scores, issue gallery, zoomable photos, and signatures. Send it on WhatsApp/Email/Google Drive — the owner opens it with one tap (works offline!).
  - **Print / Save as PDF** — Clean A4 printable report.
  - **Share WhatsApp Summary** — Formatted text summary ready to paste/send.
  - **Export Excel / CSV** — Full spreadsheet export of all checklist rows.
- **Backup & Restore JSON** — Since all data is stored locally in IndexedDB (free, private, works offline), use **Backup JSON** monthly or when switching between phone and laptop.
- **Add to Home Screen (PWA)** — Install directly onto Android or iPhone like an app.

## Free Hosting on GitHub Pages (2 Minutes)

1. Go to [github.com](https://github.com) and sign in (free account).
2. Click **New repository** (e.g., `foot-mantra-audit`), keep it **Public**, and click **Create repository**.
3. Click **uploading an existing file** and drag in all files from this folder:
   - `index.html`
   - `styles.css`
   - `data.js`
   - `storage.js`
   - `report.js`
   - `app.js`
   - `manifest.json`
4. Click **Commit changes**.
5. Open **Settings → Pages**.
6. Under **Build and deployment → Source**, choose **Deploy from a branch**.
7. Select branch **main**, folder **/ (root)**, and click **Save**.
8. Wait ~1 minute — GitHub will give you a free permanent link like:
   `https://<your-username>.github.io/foot-mantra-audit/`

> **Tip:** Open that link on your phone, tap your browser menu → **Add to Home Screen** for instant one-tap access during branch visits.

## Note on Sample Data

The **Tambaram** branch and sample inspection matching your uploaded PDF form (with *Fire extinguisher available* marked **No** — `"Not available"`) are pre-loaded so you can see the dashboard and Owner Report immediately. Edit or delete them anytime from **My Shops** or **Audits**.
