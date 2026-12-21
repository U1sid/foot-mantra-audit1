/**
 * Foot Mantra – Branded & Encrypted Report Generator
 * Official Theme: Espresso #692D1A · Plum Charcoal #2E2A39 · Gold Sand #E4C891 · Ivory #FDFBF7
 *
 * Exports:
 *  1. Standard Self-Contained Interactive Owner Report (.html)
 *  2. AES-256-GCM Password-Protected Owner Report (.html) — truly encrypted offline!
 *  3. Single-Branch Report (.html)
 *  4. WhatsApp Text Summary
 *  5. CSV / Excel Export
 */
const FMReport = (() => {
  let cachedLogoDataUrl = null;

  async function getLogoDataUrl() {
    if (cachedLogoDataUrl !== null) return cachedLogoDataUrl;
    try {
      const res = await fetch('assets/foot-mantra-logo.png');
      if (!res.ok) throw new Error('logo fetch failed');
      const blob = await res.blob();
      cachedLogoDataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve('');
        reader.readAsDataURL(blob);
      });
    } catch {
      cachedLogoDataUrl = '';
    }
    return cachedLogoDataUrl;
  }

  function buildReportPayload({ month, shops, audits, settings }) {
    const monthAudits = audits.filter((a) => a.month === month);
    const enriched = monthAudits.map((a) => {
      const shop = shops.find((s) => s.id === a.shopId);
      const stats = computeAuditStats(a);
      return {
        ...a,
        shopName: shop?.name || a.shopName || 'Unknown Branch',
        shopCode: shop?.code || '',
        shopArea: shop?.area || '',
        stats
      };
    });

    const completed = enriched.filter((a) => a.status === 'completed');
    const scoreItems = enriched.filter((a) => a.stats.score !== null);
    const avgScore = scoreItems.length
      ? Math.round(scoreItems.reduce((sum, a) => sum + a.stats.score, 0) / scoreItems.length)
      : null;
    const totalIssues = enriched.reduce((sum, a) => sum + a.stats.no, 0);
    const totalPhotos = enriched.reduce((sum, a) => sum + a.stats.photos, 0);
    const totalShops = Math.max(shops.length, settings?.targetShops || DEFAULT_TARGET_SHOPS);

    return {
      month,
      monthLabel: formatMonthLabel(month),
      generatedAt: new Date().toLocaleString('en-IN'),
      auditorName: settings?.auditorName || 'Area Manager',
      totalShops,
      registeredShops: shops.length,
      auditedCount: completed.length,
      draftCount: enriched.length - completed.length,
      avgScore,
      totalIssues,
      totalPhotos,
      shops,
      audits: enriched,
      sections: CHECKLIST_SECTIONS
    };
  }

  function sharedStyles() {
    return `
  *{box-sizing:border-box}
  body{margin:0;font-family:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#fdfbf7;color:#2e2a39;line-height:1.5}
  .wrap{max-width:1080px;margin:0 auto;padding:24px 16px 48px}
  header{background:linear-gradient(135deg,#2e2a39 0%,#4b2519 100%);color:#fdfbf7;border-radius:16px;padding:22px 24px;margin-bottom:20px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;align-items:center;border-bottom:3px solid #e4c891}
  .h-brand{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
  .logo-box{background:#fdfbf7;padding:8px 14px;border-radius:12px;border:1px solid #e4c891;display:inline-flex;align-items:center}
  .logo-box img{height:40px;width:auto;display:block}
  header h1{margin:0;font-size:21px;letter-spacing:-0.01em;color:#fff}
  header p{margin:3px 0 0;color:#e4c891;font-size:12.5px}
  .print-btn{background:#e4c891;color:#2e2a39;border:none;padding:9px 16px;border-radius:9px;font-weight:700;cursor:pointer;font-size:13px}
  .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:20px}
  .kpi{background:#fff;border:1px solid #e8dec9;border-radius:14px;padding:16px}
  .kpi-l{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#827a84;font-weight:700}
  .kpi-v{font-size:27px;font-weight:700;margin-top:4px;color:#2e2a39}
  .kpi-v.pass{color:#1b7f5c}.kpi-v.fail{color:#c82828}
  .card{background:#fff;border:1px solid #e8dec9;border-radius:14px;margin-bottom:18px;overflow:hidden}
  .card-h{padding:14px 18px;background:#f8f2e8;border-bottom:1px solid #e8dec9;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}
  .card-h h2{margin:0;font-size:15.5px;color:#692d1a}
  .card-b{padding:16px 18px}
  .table-wrap{overflow-x:auto}
  table{width:100%;border-collapse:collapse;font-size:13px}
  th,td{text-align:left;padding:10px 12px;border-bottom:1px solid #efe7d8}
  th{font-size:11px;text-transform:uppercase;color:#827a84;background:#fbf7ef}
  .badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:700}
  .b-pass{background:#e6f5ee;color:#1b7f5c}.b-fail{background:#fdecec;color:#c82828}
  .b-warn{background:#fef4e4;color:#b4690e}.b-na{background:#efedf1;color:#615a68}
  .issue{border:1px solid #f0d0cd;border-left:4px solid #c82828;border-radius:10px;padding:12px 14px;margin-bottom:10px;background:#fff;break-inside:avoid}
  .comment{margin:6px 0 0;background:#fdecec;padding:7px 10px;border-radius:7px;font-size:12.5px;color:#8c1d1d}
  .photos{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
  .photos img{width:110px;height:110px;object-fit:cover;border-radius:8px;border:1px solid #d5c5a8;cursor:zoom-in}
  .tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
  .tab{padding:7px 14px;border-radius:99px;border:1px solid #d5c5a8;background:#fff;font-size:12.5px;font-weight:600;cursor:pointer;color:#2e2a39}
  .tab.active{background:#692d1a;border-color:#692d1a;color:#fff}
  .sigs{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:14px}
  .sig{border:1px solid #e8dec9;border-radius:10px;padding:12px;background:#f8f2e8}
  .sig img{max-height:70px;margin:6px 0;display:block}
  .lb{position:fixed;inset:0;background:rgba(20,16,24,.94);display:none;align-items:center;justify-content:center;flex-direction:column;padding:20px;z-index:99}
  .lb.open{display:flex}
  .lb img{max-width:94vw;max-height:80vh;border-radius:10px}
  .lb p{color:#fdfbf7;font-size:14px;margin-top:12px;text-align:center}
  .lb button{position:absolute;top:18px;right:18px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.15);color:#fff;font-size:22px;cursor:pointer}
  .lock-overlay{position:fixed;inset:0;background:radial-gradient(circle at top,#4b2519 0%,#2e2a39 58%,#1d1924 100%);display:flex;align-items:center;justify-content:center;padding:20px;z-index:120}
  .lock-box{width:100%;max-width:420px;background:#fdfbf7;border:1px solid #e4c891;border-radius:18px;padding:28px 24px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.45)}
  .lock-box img{height:58px;margin:0 auto 14px;display:block}
  .lock-box h2{margin:0 0 6px;color:#692d1a;font-size:19px}
  .lock-box p{margin:0 0 18px;font-size:13px;color:#5a525f}
  .lock-box input{width:100%;padding:11px 14px;border:1.5px solid #d5c5a8;border-radius:10px;font-size:14px;margin-bottom:10px;background:#fff;color:#2e2a39}
  .lock-box button{width:100%;padding:11px 16px;border:none;border-radius:10px;background:#692d1a;color:#fff;font-size:14px;font-weight:700;cursor:pointer}
  .lock-box .err{color:#c82828;font-size:12.5px;font-weight:600;margin:6px 0 0;min-height:18px}
  .footer{text-align:center;color:#827a84;font-size:12px;margin-top:28px}
  @media print{
    body{background:#fff}
    .print-btn,.tabs,.lock-overlay{display:none!important}
    .card{break-inside:avoid}
    header{-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .badge{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  }`;
  }

  function rendererScript() {
    return `
let activeShop = 'ALL';
function esc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function fmtDate(d){if(!d)return '—';const p=String(d).slice(0,10).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:d;}
function openLb(src,cap){document.getElementById('lbImg').src=src;document.getElementById('lbCap').textContent=cap||'';document.getElementById('lb').classList.add('open');}
function scoreBadge(s){if(s===null||s===undefined)return '<span class="badge b-na">—</span>';if(s>=90)return '<span class="badge b-pass">'+s+'%</span>';if(s>=75)return '<span class="badge b-warn">'+s+'%</span>';return '<span class="badge b-fail">'+s+'%</span>';}

function renderReport(REPORT){
  const visibleAudits = activeShop === 'ALL' ? REPORT.audits : REPORT.audits.filter(a => a.id === activeShop);
  const allIssues = [];
  visibleAudits.forEach(a => a.stats.issues.forEach(it => allIssues.push({ ...it, shopName: a.shopName, date: a.date })));

  let html = '';
  const logoHtml = REPORT.logo ? '<div class="logo-box"><img src="'+REPORT.logo+'" alt="Foot Mantra" /></div>' : '';
  html += '<header><div class="h-brand">'+logoHtml+'<div><h1>Monthly Audit Report</h1><p>'+esc(REPORT.monthLabel)+' &bull; Prepared by '+esc(REPORT.auditorName)+' &bull; '+esc(REPORT.generatedAt)+'</p></div></div><button class="print-btn" onclick="window.print()">Print / Save PDF</button></header>';

  html += '<div class="kpis">';
  html += '<div class="kpi"><div class="kpi-l">Branches Audited</div><div class="kpi-v">'+REPORT.auditedCount+' / '+REPORT.totalShops+'</div></div>';
  html += '<div class="kpi"><div class="kpi-l">Avg Compliance</div><div class="kpi-v '+(REPORT.avgScore!==null&&REPORT.avgScore>=85?'pass':'')+'">'+(REPORT.avgScore!==null?REPORT.avgScore+'%':'—')+'</div></div>';
  html += '<div class="kpi"><div class="kpi-l">Issues Found (No)</div><div class="kpi-v '+(REPORT.totalIssues>0?'fail':'pass')+'">'+REPORT.totalIssues+'</div></div>';
  html += '<div class="kpi"><div class="kpi-l">Evidence Photos</div><div class="kpi-v">'+REPORT.totalPhotos+'</div></div>';
  html += '</div>';

  html += '<div class="card"><div class="card-h"><h2>Branch Summary ('+esc(REPORT.monthLabel)+')</h2></div><div class="table-wrap"><table><thead><tr><th>Branch</th><th>Date</th><th>Status</th><th>Yes / No / N/A</th><th>Score</th><th>Issues</th><th>Photos</th></tr></thead><tbody>';
  REPORT.shops.forEach(s => {
    const a = REPORT.audits.find(x => x.shopId === s.id);
    if (!a) {
      html += '<tr><td><strong>'+esc(s.name)+'</strong><div style="font-size:11.5px;color:#827a84">'+esc(s.code||s.area||'')+'</div></td><td>—</td><td><span class="badge b-na">Pending</span></td><td>—</td><td>—</td><td>—</td><td>—</td></tr>';
    } else {
      html += '<tr><td><strong>'+esc(s.name)+'</strong><div style="font-size:11.5px;color:#827a84">'+esc(s.code||s.area||'')+'</div></td><td>'+fmtDate(a.date)+'</td><td><span class="badge '+(a.status==='completed'?'b-pass':'b-warn')+'">'+(a.status==='completed'?'Completed':'Draft')+'</span></td><td>'+a.stats.yes+' / '+a.stats.no+' / '+a.stats.na+'</td><td>'+scoreBadge(a.stats.score)+'</td><td>'+(a.stats.no>0?'<span class="badge b-fail">'+a.stats.no+'</span>':'0')+'</td><td>'+a.stats.photos+'</td></tr>';
    }
  });
  html += '</tbody></table></div></div>';

  if (REPORT.audits.length > 0) {
    html += '<div class="tabs"><button class="tab '+(activeShop==='ALL'?'active':'')+'" data-shop="ALL">All Audited Branches ('+REPORT.audits.length+')</button>';
    REPORT.audits.forEach(a => {
      html += '<button class="tab '+(activeShop===a.id?'active':'')+'" data-shop="'+esc(a.id)+'">'+esc(a.shopName)+' ('+(a.stats.score??'—')+'%)</button>';
    });
    html += '</div>';
  }

  html += '<div class="card"><div class="card-h"><h2>Issues Found &amp; Photo Evidence</h2><span class="badge '+(allIssues.length?'b-fail':'b-pass')+'">'+allIssues.length+' issue(s)</span></div><div class="card-b">';
  if (!allIssues.length) {
    html += '<p style="margin:0;color:#1b7f5c;font-weight:600">No non-compliance issues reported for this selection.</p>';
  } else {
    allIssues.forEach(it => {
      html += '<div class="issue"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px"><strong>'+esc(it.shopName)+' — '+esc(it.label)+'</strong><span class="badge '+(it.severity==='high'?'b-fail':it.severity==='medium'?'b-warn':'b-na')+'">'+esc((it.severity||'medium').toUpperCase())+'</span></div>';
      html += '<div style="font-size:12px;color:#827a84;margin-top:2px">'+esc(it.sectionTitle)+' &bull; '+fmtDate(it.date)+'</div>';
      if (it.comment) html += '<div class="comment">'+esc(it.comment)+'</div>';
      if (it.photos && it.photos.length) {
        html += '<div class="photos">';
        it.photos.forEach((p, idx) => {
          const cap = it.shopName+' • '+it.label+(it.comment?' — '+it.comment:'');
          html += '<img src="'+p.dataUrl+'" alt="Issue photo '+(idx+1)+'" data-cap="'+esc(cap)+'" />';
        });
        html += '</div>';
      }
      html += '</div>';
    });
  }
  html += '</div></div>';

  visibleAudits.forEach(a => {
    html += '<div class="card"><div class="card-h"><div><h2>'+esc(a.shopName)+' — Full Checklist</h2><div style="font-size:12px;color:#827a84">Audit Date: '+fmtDate(a.date)+' &bull; '+a.stats.yes+' Yes &bull; '+a.stats.no+' No &bull; '+a.stats.na+' N/A</div></div>'+scoreBadge(a.stats.score)+'</div><div class="card-b">';
    html += '<div class="table-wrap"><table><thead><tr><th>Section</th><th>Checklist Item</th><th>Status</th><th>Comments</th></tr></thead><tbody>';
    REPORT.sections.forEach(sec => {
      sec.items.forEach(item => {
        const r = a.responses && a.responses[item.id] || {};
        const st = r.status === 'yes' ? '<span class="badge b-pass">Yes</span>' : r.status === 'no' ? '<span class="badge b-fail">No</span>' : r.status === 'na' ? '<span class="badge b-na">N/A</span>' : '<span class="badge b-na">—</span>';
        html += '<tr><td style="color:#5a525f">'+esc(sec.title)+'</td><td>'+esc(item.label)+'</td><td>'+st+'</td><td>'+esc(r.comment||'')+'</td></tr>';
      });
    });
    html += '</tbody></table></div>';
    if (a.overallNotes) html += '<p style="margin:12px 0 0;font-size:13px;background:#f8f2e8;padding:10px 12px;border-radius:8px;border:1px solid #e8dec9"><strong>Auditor Notes:</strong> '+esc(a.overallNotes)+'</p>';
    html += '<div class="sigs">';
    html += '<div class="sig"><div class="kpi-l">Shop Audit By</div>'+(a.auditorSignature?'<img src="'+a.auditorSignature+'" alt="Auditor signature" />':'<div style="height:40px;color:#827a84;font-size:12px;padding-top:12px">(Not signed)</div>')+'<div><strong>'+esc(a.auditorName||'Area Manager')+'</strong></div><div style="font-size:12px;color:#827a84">'+fmtDate(a.auditorDate||a.date)+'</div></div>';
    html += '<div class="sig"><div class="kpi-l">Shop Manager</div>'+(a.managerSignature?'<img src="'+a.managerSignature+'" alt="Manager signature" />':'<div style="height:40px;color:#827a84;font-size:12px;padding-top:12px">(Not signed)</div>')+'<div><strong>'+esc(a.managerName||'Shop Manager')+'</strong></div><div style="font-size:12px;color:#827a84">'+fmtDate(a.managerDate||a.date)+'</div></div>';
    html += '</div></div></div>';
  });

  html += '<div class="footer">Foot Mantra &bull; Confidential Internal Audit Report &bull; Tap any issue photo to zoom in</div>';
  const root = document.getElementById('root');
  root.innerHTML = html;
  window.__CURRENT_REPORT = REPORT;
}

document.getElementById('root').addEventListener('click', function(e) {
  const tab = e.target.closest('.tab[data-shop]');
  if (tab && window.__CURRENT_REPORT) { activeShop = tab.getAttribute('data-shop'); renderReport(window.__CURRENT_REPORT); return; }
  const img = e.target.closest('.photos img[data-cap]');
  if (img) { openLb(img.src, img.getAttribute('data-cap') || ''); }
});`;
  }

  function generateOwnerReportHTML(ctx, logoDataUrl = '') {
    const data = buildReportPayload(ctx);
    data.logo = logoDataUrl;
    const payload = JSON.stringify(data).replace(/</g, '\\u003c');

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="referrer" content="no-referrer" />
<title>Foot Mantra – Monthly Audit Report (${escapeHtml(data.monthLabel)})</title>
<style>${sharedStyles()}</style>
</head>
<body>
<div class="wrap" id="root"></div>
<div class="lb" id="lb" onclick="if(event.target===this)this.classList.remove('open')">
  <button onclick="document.getElementById('lb').classList.remove('open')">&times;</button>
  <img id="lbImg" src="" alt="" />
  <p id="lbCap"></p>
</div>
<script>
${rendererScript()}
renderReport(${payload});
</script>
</body>
</html>`;
  }

  async function generateProtectedOwnerReportHTML(ctx, password) {
    if (!password || password.length < 4) {
      throw new Error('Password must be at least 4 characters.');
    }
    const logo = await getLogoDataUrl();
    const data = buildReportPayload(ctx);
    data.logo = logo;
    const encrypted = await FMSecurity.encryptString(JSON.stringify(data), password);
    const encJson = JSON.stringify(encrypted).replace(/</g, '\\u003c');
    const safeLogo = logo || '';

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="referrer" content="no-referrer" />
<title>Foot Mantra – Protected Audit Report (${escapeHtml(data.monthLabel)})</title>
<style>${sharedStyles()}</style>
</head>
<body>
<div class="lock-overlay" id="lockOverlay">
  <form class="lock-box" id="unlockForm">
    ${safeLogo ? `<img src="${safeLogo}" alt="Foot Mantra" />` : '<h2 style="margin-bottom:10px">FOOT MANTRA</h2>'}
    <h2>Confidential Audit Report</h2>
    <p>${escapeHtml(data.monthLabel)} &bull; AES-256 Encrypted.<br/>Enter the password shared with you to view.</p>
    <input type="password" id="pwd" placeholder="Enter report password" autocomplete="off" required />
    <button type="submit" id="unlockBtn">Unlock Report</button>
    <div class="err" id="errMsg"></div>
  </form>
</div>
<div class="wrap" id="root" style="display:none"></div>
<div class="lb" id="lb" onclick="if(event.target===this)this.classList.remove('open')">
  <button onclick="document.getElementById('lb').classList.remove('open')">&times;</button>
  <img id="lbImg" src="" alt="" />
  <p id="lbCap"></p>
</div>
<script>
const ENCRYPTED = ${encJson};
function fromB64(b){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;}
async function decryptPayload(env, pwd){
  const enc=new TextEncoder();
  const km=await crypto.subtle.importKey('raw',enc.encode(pwd),{name:'PBKDF2'},false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:fromB64(env.salt),iterations:env.iters||120000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(env.iv)},key,fromB64(env.data));
  return JSON.parse(new TextDecoder().decode(plain));
}
${rendererScript()}
document.getElementById('unlockForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const pwd = document.getElementById('pwd').value;
  const btn = document.getElementById('unlockBtn');
  const err = document.getElementById('errMsg');
  err.textContent = '';
  btn.disabled = true;
  btn.textContent = 'Decrypting...';
  try {
    const data = await decryptPayload(ENCRYPTED, pwd);
    document.getElementById('lockOverlay').style.display = 'none';
    document.getElementById('root').style.display = 'block';
    renderReport(data);
  } catch (ex) {
    err.textContent = 'Wrong password. Please try again.';
    btn.disabled = false;
    btn.textContent = 'Unlock Report';
  }
});
</script>
</body>
</html>`;
  }

  async function downloadOwnerHTML(ctx) {
    const logo = await getLogoDataUrl();
    const html = generateOwnerReportHTML(ctx, logo);
    downloadBlob(html, `FootMantra-Owner-Report-${ctx.month}.html`, 'text/html;charset=utf-8');
  }

  async function downloadProtectedOwnerHTML(ctx, password) {
    const html = await generateProtectedOwnerReportHTML(ctx, password);
    downloadBlob(html, `FootMantra-PROTECTED-Report-${ctx.month}.html`, 'text/html;charset=utf-8');
  }

  async function downloadSingleAuditHTML(audit, shop, settings) {
    const logo = await getLogoDataUrl();
    const html = generateOwnerReportHTML(
      {
        month: audit.month,
        shops: shop ? [shop] : [{ id: audit.shopId, name: audit.shopName }],
        audits: [audit],
        settings: { ...settings, targetShops: 1 }
      },
      logo
    );
    const safeName = (shop?.name || audit.shopName || 'branch').replace(/[^a-z0-9]+/gi, '-');
    downloadBlob(html, `FootMantra-Audit-${safeName}-${audit.date || audit.month}.html`, 'text/html;charset=utf-8');
  }

  function generateWhatsAppSummary({ month, shops, audits }) {
    const monthAudits = audits.filter((a) => a.month === month);
    const enriched = monthAudits.map((a) => ({
      ...a,
      shopName: shops.find((s) => s.id === a.shopId)?.name || a.shopName || 'Branch',
      stats: computeAuditStats(a)
    }));
    const avg = enriched.filter((a) => a.stats.score !== null);
    const avgScore = avg.length ? Math.round(avg.reduce((s, a) => s + a.stats.score, 0) / avg.length) : null;
    const totalIssues = enriched.reduce((s, a) => s + a.stats.no, 0);

    const lines = [
      `*Foot Mantra – Monthly Audit Report (Chennai)*`,
      `Month: ${formatMonthLabel(month)}`,
      `Branches Audited: ${enriched.filter((a) => a.status === 'completed').length}/${shops.length}`,
      `Avg Compliance: ${avgScore !== null ? avgScore + '%' : '—'}`,
      `Total Issues (No): ${totalIssues}`,
      ``
    ];

    if (enriched.length === 0) {
      lines.push('No audits recorded yet for this month.');
    } else {
      lines.push('*Branch Scores:*');
      for (const a of enriched) {
        const icon = (a.stats.score ?? 0) >= 90 ? '✅' : (a.stats.score ?? 0) >= 75 ? '⚠️' : '🔴';
        lines.push(`${icon} ${a.shopName}: ${a.stats.score ?? '—'}% (${a.stats.no} issue${a.stats.no === 1 ? '' : 's'}, ${a.stats.photos} photo${a.stats.photos === 1 ? '' : 's'})`);
        for (const it of a.stats.issues) {
          lines.push(`   • ${it.label}${it.comment ? ` — ${it.comment}` : ''}`);
        }
      }
    }

    const pending = shops.filter((s) => !enriched.some((a) => a.shopId === s.id));
    if (pending.length) {
      lines.push('', `Pending branches: ${pending.map((s) => s.name).join(', ')}`);
    }

    lines.push('', '_Password-protected full report with issue photos shared separately._');
    return lines.join('\n');
  }

  function downloadCSV({ month, shops, audits }) {
    const monthAudits = audits.filter((a) => a.month === month);
    const escCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = [['Month', 'Audit Date', 'Branch', 'Branch Status', 'Section', 'Checklist Item', 'Result', 'Severity', 'Comment', 'Photo Count', 'Auditor', 'Shop Manager']];

    for (const a of monthAudits) {
      const shopName = shops.find((s) => s.id === a.shopId)?.name || a.shopName || 'Branch';
      for (const sec of CHECKLIST_SECTIONS) {
        for (const item of sec.items) {
          const r = a.responses?.[item.id] || {};
          rows.push([
            a.month,
            a.date || '',
            shopName,
            a.status,
            sec.title,
            item.label,
            r.status ? r.status.toUpperCase() : '',
            r.status === 'no' ? (r.severity || 'medium').toUpperCase() : '',
            r.comment || '',
            Array.isArray(r.photos) ? r.photos.length : 0,
            a.auditorName || '',
            a.managerName || ''
          ]);
        }
      }
    }

    const csv = '\uFEFF' + rows.map((row) => row.map(escCsv).join(',')).join('\r\n');
    downloadBlob(csv, `FootMantra-Audit-${month}.csv`, 'text/csv;charset=utf-8');
  }

  return {
    generateOwnerReportHTML,
    generateProtectedOwnerReportHTML,
    downloadOwnerHTML,
    downloadProtectedOwnerHTML,
    downloadSingleAuditHTML,
    generateWhatsAppSummary,
    downloadCSV
  };
})();
