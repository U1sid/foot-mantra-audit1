/**
 * Foot Mantra – Area Manager Audit Checklist Schema & Official Chennai Branches
 * Checklist: Transcribed 1:1 from the official 2-page PDF form (8 sections, 45 items).
 * Branches: 10 distinct Chennai locations sourced from https://footmantra.in/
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

/**
 * All 10 distinct Chennai Foot Mantra branches sourced from https://footmantra.in/
 * (Note: Mogappair/Padi share the Anna Nagar address; Teynampet shares the Alwarpet address.)
 */
const OFFICIAL_CHENNAI_BRANCHES = [
  {
    id: 'shop_fm_tambaram',
    code: 'FM-01',
    name: 'Tambaram',
    area: 'West Tambaram, Chennai',
    phone: '+91-8870088039',
    hours: '11:00 AM – 9:00 PM',
    managerName: '',
    address: '1st Floor (No Lift), 33, Alagesan St, West Tambaram, Tambaram, Chennai, Tamil Nadu 600045',
    sourceUrl: 'https://footmantra.in/pages/foot-mantra-tambaram'
  },
  {
    id: 'shop_fm_adyar',
    code: 'FM-02',
    name: 'Adyar',
    area: 'Gandhi Nagar, Adyar, Chennai',
    phone: '+91-8939400005',
    hours: '11:00 AM – 9:00 PM',
    managerName: '',
    address: 'New No. 50, Old No. 65, 2nd Floor, B Ramachandra Adithanar Rd, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020',
    sourceUrl: 'https://footmantra.in/pages/foot-massage-in-adyar'
  },
  {
    id: 'shop_fm_alwarpet',
    code: 'FM-03',
    name: 'Alwarpet / Teynampet',
    area: 'Eldams Rd, Alwarpet, Chennai',
    phone: '+91-8939455556',
    hours: '11:00 AM – 9:00 PM',
    managerName: '',
    address: '1st Floor, Close to Samco Hotel, Door 104, Eldams Square, 12 Eldams Rd, Vannia Teynampet, Alwarpet, Chennai, Tamil Nadu 600018',
    sourceUrl: 'https://footmantra.in/pages/foot-massage-in-alwarpet'
  },
  {
    id: 'shop_fm_annanagar',
    code: 'FM-04',
    name: 'Anna Nagar / Mogappair',
    area: 'Anna Nagar West Ext, Chennai',
    phone: '+91-8939459233',
    hours: '11:00 AM – 9:00 PM',
    managerName: '',
    address: 'R48Q, TVS Ave Main Rd, TVS Colony, Anna Nagar West Ext, Chennai, Tamil Nadu 600101',
    sourceUrl: 'https://footmantra.in/pages/best-foot-massage-in-anna-nagar-foot-mantra'
  },
  {
    id: 'shop_fm_guindy',
    code: 'FM-05',
    name: 'Guindy (Uptown @ Kathipara)',
    area: 'Urban Square, Kathipara, Chennai',
    phone: '+91-8939400055',
    hours: 'Open 24 Hours',
    managerName: '',
    address: 'Zone 3A, Urban Square, 39A & 38B, Ramapuram, Viralur, Kathipara, Guindy, St. Thomas Mount, Chennai, Tamil Nadu 600016',
    sourceUrl: 'https://footmantra.in/pages/foot-mantra-urbansquare-uptown-guindy-open-24-hours'
  },
  {
    id: 'shop_fm_nungambakkam',
    code: 'FM-06',
    name: 'Nungambakkam',
    area: 'Nungambakkam High Rd, Chennai',
    phone: '+91-8939400098',
    hours: '11:00 AM – 9:00 PM',
    managerName: '',
    address: '4th Floor, Door 405, Kaveri Complex, 366W, Nungambakkam High Rd, Subba Road Avenue, Nungambakkam, Chennai, Tamil Nadu 600034',
    sourceUrl: 'https://footmantra.in/pages/foot-mantra-nungambakkam'
  },
  {
    id: 'shop_fm_perumbakkam',
    code: 'FM-07',
    name: 'Perumbakkam',
    area: 'Hospital Rd, Perumbakkam, Chennai',
    phone: '+91-8939455506',
    hours: '11:00 AM – 9:00 PM',
    managerName: '',
    address: '1st Floor, Plot No. 19, Hospital Rd, Indira Priyadharshini Nagar, Perumbakkam, Chennai, Tamil Nadu 600100',
    sourceUrl: 'https://footmantra.in/pages/foot-massage-in-perumbakkam'
  },
  {
    id: 'shop_fm_porur',
    code: 'FM-08',
    name: 'Porur',
    area: 'Sakthi Nagar, Porur, Chennai',
    phone: '+91-8939400010',
    hours: '11:00 AM – 9:00 PM',
    managerName: '',
    address: 'No. 5, F1, 1st Floor, AKS Towers, Sakthi Nagar Main Rd, Sakthi Nagar, Porur, Chennai, Tamil Nadu 600116',
    sourceUrl: 'https://footmantra.in/pages/foot-massage-in-porur'
  },
  {
    id: 'shop_fm_vadapalani',
    code: 'FM-09',
    name: 'Vadapalani',
    area: 'Arcot Rd, Vadapalani, Chennai',
    phone: '+91-8939400016',
    hours: '11:00 AM – 9:00 PM',
    managerName: '',
    address: 'Door No. 84, 3rd Floor (with Lift Access), Arcot Rd, Saligramam Village, Vadapalani, Chennai, Tamil Nadu 600093',
    sourceUrl: 'https://footmantra.in/pages/foot-massage-in-vadapalani'
  },
  {
    id: 'shop_fm_velachery',
    code: 'FM-10',
    name: 'Velachery',
    area: 'Velachery Bypass Rd, Chennai',
    phone: '+91-8939400008',
    hours: '11:00 AM – 9:00 PM',
    managerName: '',
    address: '125, 2nd Floor, Velachery Bypass Rd (above Green Trends), Velachery, Chennai, Tamil Nadu 600042',
    sourceUrl: 'https://footmantra.in/pages/foot-massage-in-velachery'
  }
];

function createSeedData() {
  const now = new Date();
  // December 2026 audit is completed (matching uploaded Tambaram form dated 06/12/26);
  // app opens on January 2027 for the next audit cycle.
  const sampleMonth = '2026-12';
  const sampleDate = '2026-12-06';

  const shops = OFFICIAL_CHENNAI_BRANCHES.map((b) => ({
    ...b,
    targetFrequency: 'Monthly',
    createdAt: now.toISOString(),
    isOfficialSeed: true
  }));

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
    shopId: 'shop_fm_tambaram',
    shopName: 'Tambaram',
    month: sampleMonth,
    date: sampleDate,
    status: 'completed',
    responses,
    overallNotes: 'December 2026 audit record imported from your uploaded Foot Mantra checklist (Tambaram).',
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
    shops,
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
