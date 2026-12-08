/* ==========================================================================
   VitaCore IS — Shared State, Navigation & Helper Utilities
   TECH 120 – Technology and the Individual | Fall 2026 | AUM
   ========================================================================== */

const STORAGE_KEY = 'vitacore_v1';
const AREA_SUFFIX = '_TECH120_Fa26';

const COURSE_INFO = {
  course: 'TECH 120: Technology and the Individual',
  semester: 'Fall 2026',
  section: 'M1',
  instructor: 'Dr. Ahmed Shdefat'
};

const FUNCTIONAL_AREAS = [
  {
    code: 'PatientRegistration',
    title: 'Patient Registration & Triage',
    file: 'PatientRegistration_TECH120_Fa26.html',
    desc: 'Intake, triage priority scoring, and patient ID generation.'
  },
  {
    code: 'AppointmentScheduling',
    title: 'Appointment Scheduling',
    file: 'AppointmentScheduling_TECH120_Fa26.html',
    desc: 'Doctor availability, department booking, and queue status.'
  },
  {
    code: 'ElectronicHealthRecords',
    title: 'Electronic Health Records',
    file: 'ElectronicHealthRecords_TECH120_Fa26.html',
    desc: 'Clinical notes, diagnosis history, and lab test results.'
  },
  {
    code: 'PharmacyInventory',
    title: 'Pharmacy & Inventory',
    file: 'PharmacyInventory_TECH120_Fa26.html',
    desc: 'Medication stock tracking, restocking, and prescription dispensing.'
  },
  {
    code: 'BillingInsurance',
    title: 'Billing & Insurance',
    file: 'BillingInsurance_TECH120_Fa26.html',
    desc: 'Invoice calculation, insurance coverage, and payment settlement.'
  }
];

const DEFAULT_DATA = {
  patients: [
    { id: 'PT-1001', name: 'Layla Al-Mansoor', age: 34, phone: '+965 5512 3401', triage: 'Standard', department: 'Cardiology', registeredAt: '2026-12-06 09:15' },
    { id: 'PT-1002', name: 'Omar Al-Kandari', age: 52, phone: '+965 5589 1120', triage: 'Urgent', department: 'Emergency', registeredAt: '2026-12-06 09:42' },
    { id: 'PT-1003', name: 'Noura Al-Sabah', age: 27, phone: '+965 6640 8872', triage: 'Routine', department: 'General Medicine', registeredAt: '2026-12-06 10:05' }
  ],
  appointments: [
    { id: 'APT-201', patientId: 'PT-1001', patientName: 'Layla Al-Mansoor', doctor: 'Dr. Tariq Al-Rashid', department: 'Cardiology', date: '2026-12-07', time: '10:30', status: 'Confirmed' },
    { id: 'APT-202', patientId: 'PT-1002', patientName: 'Omar Al-Kandari', doctor: 'Dr. Sara Haddad', department: 'Emergency', date: '2026-12-06', time: '11:00', status: 'In Progress' },
    { id: 'APT-203', patientId: 'PT-1003', patientName: 'Noura Al-Sabah', doctor: 'Dr. Khaled Nassar', department: 'General Medicine', date: '2026-12-08', time: '14:00', status: 'Scheduled' }
  ],
  records: [
    { id: 'EHR-301', patientId: 'PT-1001', patientName: 'Layla Al-Mansoor', diagnosis: 'Mild Hypertension', labTest: 'Lipid Panel & ECG', labResult: 'Normal Sinus Rhythm', medication: 'Amlodipine 5mg', updatedAt: '2026-12-06' },
    { id: 'EHR-302', patientId: 'PT-1002', patientName: 'Omar Al-Kandari', diagnosis: 'Acute Bronchitis', labTest: 'Chest X-Ray & CBC', labResult: 'Elevated WBC', medication: 'Azithromycin 500mg', updatedAt: '2026-12-06' }
  ],
  inventory: [
    { sku: 'MED-01', name: 'Amlodipine 5mg', category: 'Cardiovascular', stock: 120, minLevel: 30, unitPrice: 4.50 },
    { sku: 'MED-02', name: 'Azithromycin 500mg', category: 'Antibiotic', stock: 18, minLevel: 25, unitPrice: 8.20 },
    { sku: 'MED-03', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 340, minLevel: 50, unitPrice: 1.75 },
    { sku: 'MED-04', name: 'Insulin Glargine', category: 'Endocrine', stock: 14, minLevel: 20, unitPrice: 22.00 }
  ],
  invoices: [
    { id: 'INV-501', patientId: 'PT-1001', patientName: 'Layla Al-Mansoor', service: 'Cardiology Consultation + ECG', total: 85.00, coveragePct: 80, patientDue: 17.00, status: 'Paid' },
    { id: 'INV-502', patientId: 'PT-1002', patientName: 'Omar Al-Kandari', service: 'Emergency Triage + Chest X-Ray', total: 140.00, coveragePct: 70, patientDue: 42.00, status: 'Pending' }
  ]
};

function getStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
      return structuredClone(DEFAULT_DATA);
    }
    return JSON.parse(raw);
  } catch (e) {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Storage unavailable:', e);
  }
}

function resetStore() {
  saveStore(structuredClone(DEFAULT_DATA));
  window.location.reload();
}

// Generates the next unique ID (e.g. PT-1004) from the highest existing number,
// so IDs never repeat even after records are added or deleted.
function nextId(list, key, prefix, start, pad) {
  const max = list.reduce((m, item) => {
    const n = parseInt(String(item[key]).replace(prefix, ''), 10);
    return Number.isNaN(n) ? m : Math.max(m, n);
  }, start - 1);
  const num = String(max + 1);
  return prefix + (pad ? num.padStart(pad, '0') : num);
}

function showAlert(elementId, message) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 4000);
}

function renderHeader(activeFile) {
  const header = document.getElementById('site-header');
  if (!header) return;

  const moduleLinks = FUNCTIONAL_AREAS.map(area => `
    <a href="${area.file}" class="nav-link ${activeFile === area.file ? 'active' : ''}" ${activeFile === area.file ? 'aria-current="page"' : ''}>
      <span>${area.title}</span>
      <span class="nav-link-code">${area.code}${AREA_SUFFIX}</span>
    </a>
  `).join('');

  header.innerHTML = `
    <div class="header-inner">
      <a href="index.html" class="brand">
        <div class="brand-logo" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2v20M2 12h20" opacity="0.25"/>
            <path d="M3 12h4l3-7 4 14 3-7h4"/>
          </svg>
        </div>
        <div class="brand-text">
          <span class="brand-title">Vita<span>Core</span> IS</span>
          <span class="brand-sub">TECH 120 • Fall 2026</span>
        </div>
      </a>

      <button class="mobile-toggle" type="button" id="mobile-menu-btn" aria-label="Open navigation menu" aria-controls="main-nav" aria-expanded="false">
        <span class="menu-icon" aria-hidden="true"><span></span><span></span><span></span></span>
        <span>Menu</span>
      </button>

      <nav class="main-nav" id="main-nav" aria-label="Main navigation">
        <a href="index.html" class="nav-link ${activeFile === 'index.html' ? 'active' : ''}" ${activeFile === 'index.html' ? 'aria-current="page"' : ''}>Home</a>
        <div class="nav-section-label">Functional areas</div>
        ${moduleLinks}
        <div class="nav-divider" aria-hidden="true"></div>
        <a href="contact.html" class="nav-link ${activeFile === 'contact.html' ? 'active' : ''}" ${activeFile === 'contact.html' ? 'aria-current="page"' : ''}>Contact Us</a>
      </nav>
    </div>
  `;

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  if (mobileBtn && mainNav) {
    const setMenuOpen = (isOpen) => {
      mainNav.classList.toggle('open', isOpen);
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
      mobileBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    };

    mobileBtn.addEventListener('click', () => {
      setMenuOpen(mobileBtn.getAttribute('aria-expanded') !== 'true');
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', event => {
      if (!header.contains(event.target)) setMenuOpen(false);
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mobileBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        mobileBtn.focus();
      }
    });
  }
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  footer.innerHTML = `
    <div class="footer-inner">
      <div>
        <strong>VitaCore IS</strong> — Intelligent Healthcare Information System Prototype<br>
        <span>${COURSE_INFO.course} • ${COURSE_INFO.semester} • Section ${COURSE_INFO.section} • Instructor: ${COURSE_INFO.instructor}</span><br>
        <span>American University of the Middle East (AUM)</span>
      </div>
      <div class="footer-links">
        <a href="index.html">Home</a>
        <a href="PatientRegistration_TECH120_Fa26.html">Registration</a>
        <a href="AppointmentScheduling_TECH120_Fa26.html">Appointments</a>
        <a href="ElectronicHealthRecords_TECH120_Fa26.html">EHR</a>
        <a href="PharmacyInventory_TECH120_Fa26.html">Pharmacy</a>
        <a href="BillingInsurance_TECH120_Fa26.html">Billing</a>
        <a href="contact.html">Contact Us</a>
      </div>
    </div>
  `;
}
