/**
 * Foot Mantra – Area Manager Audit Checklist Schema
 * Transcribed 1:1 from the official 2-page PDF form (8 sections, 45 items).
 */
const CHECKLIST_SECTIONS = [
  {
    id: 'exterior_branding',
    title: 'Exterior & Branding',
    icon: 'storefront',
    items: [
      { id: 'ext_1', label: 'Signboard clean and illuminated' },
      { id: 'ext_2', label: 'Entrance area clean and welcoming' },
      { id: 'ext_3', label: 'Glass doors/windows clean' },
      { id: 'ext_4', label: 'Correct branding and logo displayed' },
      { id: 'ext_5', label: 'Parking / entry area clean' },
      { id: 'ext_6', label: 'Promotional posters updated' }
    ]
  },
  {
    id: 'reception_customer',
    title: 'Reception & Customer Experience',
    icon: 'smile',
    items: [
      { id: 'rec_1', label: 'Reception desk clean and organized' },
      { id: 'rec_2', label: 'Staff greeting customers properly' },
      { id: 'rec_3', label: 'Waiting area neat and comfortable' },
      { id: 'rec_4', label: 'Drinking water available' },
      { id: 'rec_5', label: 'Air conditioning working properly' },
      { id: 'rec_6', label: 'Background music appropriate' },
      { id: 'rec_7', label: 'Aroma / ambience maintained' }
    ]
  },
  {
    id: 'hygiene_cleanliness',
    title: 'Hygiene & Cleanliness',
    icon: 'sparkles',
    items: [
      { id: 'hyg_1', label: 'Floors clean and dry' },
      { id: 'hyg_2', label: 'No bad odor in premises' },
      { id: 'hyg_3', label: 'Dustbins available and emptied' },
      { id: 'hyg_4', label: 'Towels washed and properly stored' },
      { id: 'hyg_5', label: 'Staff uniforms clean' },
      { id: 'hyg_6', label: 'Handwash / sanitizer available' },
      { id: 'hyg_7', label: 'Washrooms clean and stocked' }
    ]
  },
  {
    id: 'therapy_area',
    title: 'Therapy Area',
    icon: 'lotus',
    items: [
      { id: 'thp_1', label: 'Massage chairs in good condition' },
      { id: 'thp_2', label: 'Foot tubs clean and disinfected' },
      { id: 'thp_3', label: 'Tools sanitized after every customer' },
      { id: 'thp_4', label: 'Proper lighting in therapy area' },
      { id: 'thp_5', label: 'Disposable items used where required' },
      { id: 'thp_6', label: 'Towels changed after every session' }
    ]
  },
  {
    id: 'staff_grooming',
    title: 'Staff Grooming & Behaviour',
    icon: 'users',
    items: [
      { id: 'stf_1', label: 'Staff in uniform' },
      { id: 'stf_2', label: 'Hair neat and groomed' },
      { id: 'stf_3', label: 'Nails clean and trimmed' },
      { id: 'stf_4', label: 'Staff polite with customers' },
      { id: 'stf_5', label: 'No mobile phone usage during service' },
      { id: 'stf_6', label: 'Therapy explained properly to customers' }
    ]
  },
  {
    id: 'billing_cash',
    title: 'Billing & Cash Management',
    icon: 'receipt',
    items: [
      { id: 'bil_1', label: 'All services billed properly' },
      { id: 'bil_2', label: 'No manual billing without approval' },
      { id: 'bil_3', label: 'Cash tallies with system' },
      { id: 'bil_4', label: 'UPI / card machines working' },
      { id: 'bil_5', label: 'Daily sales report maintained' }
    ]
  },
  {
    id: 'safety_maintenance',
    title: 'Safety & Maintenance',
    icon: 'shield',
    items: [
      { id: 'saf_1', label: 'Electrical fittings safe' },
      { id: 'saf_2', label: 'No water leakage' },
      { id: 'saf_3', label: 'CCTV working' },
      { id: 'saf_4', label: 'Fire extinguisher available' },
      { id: 'saf_5', label: 'Emergency exits clear' }
    ]
  },
  {
    id: 'customer_feedback',
    title: 'Customer Feedback',
    icon: 'message',
    items: [
      { id: 'fdb_1', label: 'Customer feedback collected' },
      { id: 'fdb_2', label: 'Google review encouraged' },
      { id: 'fdb_3', label: 'Complaints resolved properly' }
    ]
  }
];

const ALL_CHECKLIST_ITEMS = CHECKLIST_SECTIONS.flatMap((section) =>
  section.items.map((item) => ({
    ...item,
    sectionId: section.id,
    sectionTitle: section.title
  }))
);

const TOTAL_CHECKLIST_COUNT = ALL_CHECKLIST_ITEMS.length; // 45
const DEFAULT_TARGET_SHOPS = 10;

function createSeedData() {
  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const sampleDate = `${currentMonth}-06`;

  const tambaramShop = {
    id: 'shop_tambaram_sample',
    name: 'Tambaram',
    code: 'FM-01',
    area: 'Tambaram, Chennai',
    managerName: 'Shop Manager',
    phone: '',
    address: '',
    targetFrequency: 'Monthly',
    createdAt: now.toISOString(),
    isSample: true
  };

  // Pre-populate the exact inspection result from the shared Tambaram PDF
  const responses = {};
  for (const item of ALL_CHECKLIST_ITEMS) {
    if (item.id === 'saf_4') {
      responses[item.id] = {
        status: 'no',
        comment: 'Not available',
        severity: 'high',
        photos: []
      };
    } else {
      responses[item.id] = {
        status: 'yes',
        comment: '',
        severity: 'low',
        photos: []
      };
    }
  }

  const tambaramAudit = {
    id: 'audit_tambaram_sample',
    shopId: tambaramShop.id,
    shopName: tambaramShop.name,
    month: currentMonth,
    date: sampleDate,
    status: 'completed',
    responses,
    overallNotes: 'Sample audit imported from your uploaded Foot Mantra checklist (Tambaram). Edit or delete this anytime.',
    auditorName: 'Area Manager',
    auditorDate: sampleDate,
    auditorSignature: '',
    managerName: 'Shop Manager',
    managerDate: sampleDate,
    managerSignature: '',
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    isSample: true
  };

  return {
    shops: [tambaramShop],
    audits: [tambaramAudit]
  };
}

function computeAuditStats(audit) {
  let yes = 0;
  let no = 0;
  let na = 0;
  let unanswered = 0;
  let photos = 0;
  let highIssues = 0;

  const sectionStats = {};
  const issues = [];

  for (const section of CHECKLIST_SECTIONS) {
    const secStat = {
      id: section.id,
      title: section.title,
      total: section.items.length,
      yes: 0,
      no: 0,
      na: 0,
      unanswered: 0,
      photos: 0
    };

    for (const item of section.items) {
      const r = audit?.responses?.[item.id];
      const status = r?.status || '';
      const itemPhotos = Array.isArray(r?.photos) ? r.photos : [];
      photos += itemPhotos.length;
      secStat.photos += itemPhotos.length;

      if (status === 'yes') {
        yes++;
        secStat.yes++;
      } else if (status === 'no') {
        no++;
        secStat.no++;
        const sev = r?.severity || 'medium';
        if (sev === 'high') highIssues++;
        issues.push({
          itemId: item.id,
          sectionId: section.id,
          sectionTitle: section.title,
          label: item.label,
          comment: r?.comment || '',
          severity: sev,
          photos: itemPhotos
        });
      } else if (status === 'na') {
        na++;
        secStat.na++;
      } else {
        unanswered++;
        secStat.unanswered++;
      }
    }

    const secApplicable = secStat.yes + secStat.no;
    secStat.score = secApplicable > 0 ? Math.round((secStat.yes / secApplicable) * 100) : null;
    sectionStats[section.id] = secStat;
  }

  const applicable = yes + no;
  const score = applicable > 0 ? Math.round((yes / applicable) * 100) : null;
  const answered = yes + no + na;

  return {
    total: TOTAL_CHECKLIST_COUNT,
    answered,
    unanswered,
    yes,
    no,
    na,
    applicable,
    score,
    photos,
    highIssues,
    issues,
    sectionStats
  };
}
