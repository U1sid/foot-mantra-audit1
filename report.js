/**
 * Foot Mantra – Branded Owner Report Generator
 * Official Theme: Espresso #692D1A · Plum Charcoal #2E2A39 · Gold Sand #E4C891 · Ivory #FDFBF7
 *
 * Exports:
 *  1. Self-Contained Interactive Owner Report (.html) with inline logo & zoomable photos
 *  2. Single-Branch Report (.html)
 *  3. WhatsApp Text Summary
 *  4. CSV / Excel Export
 */
const FMReport = (() => {
  function getLogo() {
    return typeof FM_LOGO_DATA_URL === 'string' ? FM_LOGO_DATA_URL : '';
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

    return {
      month,
      monthLabel: formatMonthLabel(month),
      generatedAt: new Date().toLocaleString('en-IN'),
      auditorName: settings?.auditorName || 'Area Manager',
      totalShops: shops.length,
      auditedCount: completed.length,
      draftCount: enriched.length - completed.length,
      avgScore,
      totalIssues,
      totalPhotos,
      shops,
      audits: enriched,
      sections: CHECKLIST_SECTIONS,
      logo: getLogo()
    };
  }

  function sharedStyles() {
    return `
  *{box-sizing:border-box}
  body{margin:0;font-family:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#fdfbf7;color:#2e2a39;line-height:1.5}
  .wrap{max-width:1080px;margin:0 auto;padding:18px 14px 48px}
  header{background:linear-gradient(135deg,#2e2a39 0%,#4b2519 100%);color:#fdfbf7;border-radius:16px;padding:18px 20px;margin-bottom:18px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px;align-items:center;border-bottom:3px solid #e4c891}
  .h-brand{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
  .logo-box{background:#fdfbf7;padding:7px 12px;border-radius:11px;border:1px solid #e4c891;display:inline-flex;align-items:center}
  .logo-box img{height:38px;width:auto;display:block}
  header h1{margin:0;font-size:19px;letter-spacing:-0.01em;color:#fff}
  header p{margin:3px 0 0;color:#e4c891;font-size:12px}
  .print-btn{background:#e4c891;color:#2e2a39;border:none;padding:9px 15px;border-radius:9px;font-weight:700;cursor:pointer;font-size:13px}
  .kpis{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:18px}
  @media(min-width:680px){.kpis{grid-template-columns:repeat(4,1fr);gap:12px}}
  .kpi{background:#fff;border:1px solid #e8dec9;border-radius:14px;padding:14px}
  .kpi-l{font-size:10.5px;text-transform:uppercase;letter-spacing:.05em;color:#827a84;font-weight:700}
  .kpi-v{font-size:24px;font-weight:700;margin-top:4px;color:#2e2a39}
  .kpi-v.pass{color:#1b7f5c}.kpi-v.fail{color:#c82828}
  .card{background:#fff;border:1px solid #e8dec9;border-radius:14px;margin-bottom:16px;overflow:hidden}
  .card-h{padding:13px 16px;background:#f8f2e8;border-bottom:1px solid #e8dec9;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}
  .card-h h2{margin:0;font-size:15px;color:#692d1a}
  .card-b{padding:14px 16px}
  .table-wrap{overflow-x:auto}
  table{width:100%;border-collapse:collapse;font-size:13px}
  th,td{text-align:left;padding:9px 11px;border-bottom:1px solid #efe7d8}
  th{font-size:11px;text-transform:uppercase;color:#827a84;background:#fbf7ef;white-space:nowrap}
  .badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:11px;font-weight:700}
  .b-pass{background:#e6f5ee;color:#1b7f5c}.b-fail{background:#fdecec;color:#c82828}
  .b-warn{background:#fef4e4;color:#b4690e}.b-na{background:#efedf1;color:#615a68}
  .issue{border:1px solid #f0d0cd;border-left:4px solid #c82828;border-radius:10px;padding:12px 14px;margin-bottom:10px;background:#fff;break-inside:avoid}
  .comment{margin:6px 0 0;background:#fdecec;padding:7px 10px;border-radius:7px;font-size:12.5px;color:#8c1d1d}
  .photos{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
  .photos img{width:106px;height:106px;object-fit:cover;border-radius:8px;border:1px solid #d5c5a8;cursor:zoom-in}
  .tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
  .tab{padding:7px 13px;border-radius:99px;border:1px solid #d5c5a8;background:#fff;font-size:12.5px;font-weight:600;cursor:pointer;color:#2e2a39}
  .tab.active{background:#692d1a;border-color:#692d1a;color:#fff}
  .sigs{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:14px}
  .sig{border:1px solid #e8dec9;border-radius:10px;padding:12px;background:#f8f2e8}
  .sig img{max-height:70px;margin:6px 0;display:block}
  .lb{position:fixed;inset:0;background:rgba(20,16,24,.94);display:none;align-items:center;justify-content:center;flex-direction:column;padding:20px;z-index:99}
  .lb.open{display:flex}
  .lb img{max-width:94vw;max-height:80vh;border-radius:10px}
  .lb p{color:#fdfbf7;font-size:14px;margin-top:12px;text-align:center}
  .lb button{position:absolute;top:18px;right:18px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.15);color:#fff;font-size:22px;cursor:pointer}
  .footer{text-align:center;color:#827a84;font-size:12px;margin-top:24px}
  @media print{
    body{background:#fff}
    .print-btn,.tabs{display:none!important}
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

  html += '<div class="footer">Foot Mantra &bull; Monthly Area Manager Audit Report &bull; Tap any issue photo to zoom in</div>';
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

  function generateOwnerReportHTML(ctx) {
    const data = buildReportPayload(ctx);
    const payload = JSON.stringify(data).replace(/</g, '\\u003c');

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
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

  function downloadOwnerHTML(ctx) {
    const html = generateOwnerReportHTML(ctx);
    downloadBlob(html, `FootMantra-Owner-Report-${ctx.month}.html`, 'text/html;charset=utf-8');
  }

  function downloadSingleAuditHTML(audit, shop, settings) {
    const html = generateOwnerReportHTML({
      month: audit.month,
      shops: shop ? [shop] : [{ id: audit.shopId, name: audit.shopName }],
      audits: [audit],
      settings
    });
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
      `*Foot Mantra – Monthly Audit Report*`,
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

    lines.push('', '_Full report with issue photos attached separately._');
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
    downloadOwnerHTML,
    downloadSingleAuditHTML,
    generateWhatsAppSummary,
    downloadCSV
  };
})();
