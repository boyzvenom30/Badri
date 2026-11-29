export interface ServicePillar {
  id: string;
  code: string;
  categoryLabel: string;
  title: string;
  tagline: string;
  description: string;
  sla: string;
  audience: string;
  deliverables: string[];
  accent: 'slate' | 'rose' | 'sage' | 'olive' | 'oatmeal';
}

export interface MedicalSpecialty {
  id: string;
  name: string;
  category: 'Critical & Surgical' | 'Organ & Metabolic' | 'Vision, Ortho & Neuro' | 'Family & Preventive';
  waitReduction: string;
  experienceFloor: string;
  conditions: string[];
  hubs: string[];
  note: string;
}

export interface CityHub {
  city: string;
  role: string;
  specialists: string;
  highlights: string;
  isHQ?: boolean;
}

export interface CareStep {
  step: string;
  title: string;
  duration: string;
  detail: string;
}

export const CONTACT_INFO = {
  brand: "S. Badri's Medical Assist",
  enterprise: 'An Initiative of The Joyful Enterprise',
  phoneDisplay: '+91 98407 19686',
  phoneRaw: '919840719686',
  email: 'info@thesbadrimedicalassistfromindia.com',
  address: 'No. 3, Neelakanta Mehta Street, T. Nagar, Chennai - 600017, Tamil Nadu, India',
  domain: 'thesbadrimedicalassistfromindia.com',
};

export const HERO_METRICS = [
  { label: 'Network Specialists', value: '500+', sub: 'Private, Trust & Govt. Institutes' },
  { label: 'Clinical Experience', value: '25+ Yrs', sub: 'Senior Consultants & HODs' },
  { label: 'Coordination Fee', value: '₹0', sub: 'Free Patient Guidance Service' },
  { label: 'Indian Metro Hubs', value: '5 Cities', sub: 'Chennai HQ & Pan-India Reach' },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'priority-specialist',
    code: 'SVC-01',
    categoryLabel: 'Specialist Access',
    title: 'Priority Senior Specialist Access',
    tagline: 'Bypass 4–8 week appointment backlogs',
    description:
      'Direct scheduling with senior consultants, heads of department, and super-specialists across premier Indian hospitals, clinics, and renowned charitable medical trusts.',
    sla: 'Same-Day – 48 Hrs Slot Coordination',
    audience: 'Patients needing rapid senior clinical evaluation',
    deliverables: [
      'Direct slot coordination with 25+ yr experienced doctors',
      'Cross-hospital availability checks (Private, Trust & Govt.)',
      'Pre-visit diagnostic checklist so consults are decisive',
    ],
    accent: 'slate',
  },
  {
    id: 'emergency-triage',
    code: 'SVC-02',
    categoryLabel: 'Urgent Routing',
    title: 'Critical & Emergency Escalation',
    tagline: 'Rapid clinical routing when every hour counts',
    description:
      'Urgent coordination for acute neurological, cardiac, vascular, or trauma cases—connecting families immediately with the right tertiary center and emergency admitting team.',
    sla: 'Immediate Callback & Triage Routing',
    audience: 'Families facing urgent admissions or critical symptoms',
    deliverables: [
      'Priority escalation to Neuro, Cardio & Critical Care units',
      'Bed & ICU availability verification before transit',
      'Direct handoff to on-ground hospital PRO desks',
    ],
    accent: 'rose',
  },
  {
    id: 'second-opinion',
    code: 'SVC-03',
    categoryLabel: 'Second Opinion',
    title: 'Surgical & Second-Opinion Board',
    tagline: 'Clarity before major procedures or interventions',
    description:
      'Structured case review and multi-disciplinary second opinions so patients and caregivers understand every surgical, non-surgical, and conservative option before deciding.',
    sla: '24 – 72 Hrs Multi-Specialist Review',
    audience: 'Patients advised surgery, oncology, or complex therapy',
    deliverables: [
      'Case dossier organization (scans, labs, discharge summaries)',
      'Unbiased comparison across 2–3 senior department leads',
      'Transparent procedural cost & recovery timeline estimates',
    ],
    accent: 'sage',
  },
  {
    id: 'pro-logistics',
    code: 'SVC-04',
    categoryLabel: 'Campus Escort',
    title: 'Dedicated PRO & Hospital Navigation',
    tagline: 'Personal coordination from arrival to discharge',
    description:
      'Assigned secretaries and Public Relations Officers (PROs) guide patients through registration, diagnostic queues, specialist consultations, and billing clarity on campus.',
    sla: 'End-to-End On-Site & Remote Support',
    audience: 'Senior citizens, outstation families & solo travelers',
    deliverables: [
      'Dedicated coordinator / PRO escort at partner hospitals',
      'Streamlined lab, imaging & diagnostic scheduling',
      'Clear communication bridge between family and care team',
    ],
    accent: 'oatmeal',
  },
  {
    id: 'budget-matching',
    code: 'SVC-05',
    categoryLabel: 'Financial Alignment',
    title: 'Budget-Aligned & Charitable Care',
    tagline: 'World-class clinical care matched to your means',
    description:
      'Ethical guidance tailored to each family’s financial comfort—spanning flagship private hospitals, non-profit trust institutions, and government centers, with free support for the underprivileged.',
    sla: '₹0 Service Fee · Direct Hospital Billing',
    audience: 'Every family seeking honest, zero-commission care',
    deliverables: [
      'Zero facilitation fee—pay doctors & hospitals directly',
      'Trust & charitable institution pathways where eligible',
      'Itemized pre-admission estimate reviews with zero hidden markups',
    ],
    accent: 'olive',
  },
  {
    id: 'international-care',
    code: 'SVC-06',
    categoryLabel: 'Global Patients',
    title: 'International Patient & Visa Concierge',
    tagline: 'Seamless medical travel to India from anywhere',
    description:
      'Complete cross-border medical facilitation covering e-Medical Visa invitations, airport reception, nearby stay curation, language interpretation, and post-return tele-follow-ups.',
    sla: 'Dedicated Global Care Desk',
    audience: 'International patients & NRI families visiting India',
    deliverables: [
      'Official hospital invitation letters for e-Medical Visas',
      'Airport pickup/drop & patient-friendly accommodation',
      'Medical record translation, interpreter & tele-follow-up',
    ],
    accent: 'slate',
  },
];

export const MEDICAL_SPECIALTIES: MedicalSpecialty[] = [
  {
    id: 'cardiology',
    name: 'Cardiology & Cardiothoracic',
    category: 'Critical & Surgical',
    waitReduction: 'Fast-tracked within 24–48 hrs',
    experienceFloor: '25–35+ Yrs Senior Cardiologists',
    conditions: ['Interventional Angioplasty', 'CABG Bypass', 'Heart Failure', 'Valve Repair', 'Arrhythmia'],
    hubs: ['Chennai', 'Hyderabad', 'Bengaluru', 'Mumbai', 'Delhi'],
    note: 'Direct triage to tertiary cardiac centers and senior interventional leads.',
  },
  {
    id: 'neurology',
    name: 'Neurology & Neurosurgery',
    category: 'Vision, Ortho & Neuro',
    waitReduction: 'Priority acute & elective slots',
    experienceFloor: '25+ Yrs Neuro Specialists',
    conditions: ['Stroke Recovery', 'Spine & Disc Surgery', 'Epilepsy', 'Movement Disorders', 'Brain Tumors'],
    hubs: ['Chennai', 'Bengaluru', 'Hyderabad', 'Delhi'],
    note: 'Rapid emergency neuro-routing and multidisciplinary neuro-rehab guidance.',
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology & Super-Specialty Eye Care',
    category: 'Vision, Ortho & Neuro',
    waitReduction: 'Streamlined trust & private access',
    experienceFloor: 'Legacy Eye Care Network',
    conditions: ['Retinal Disorders', 'Glaucoma', 'Corneal Transplant', 'Pediatric Eye Care', 'Complex Cataract'],
    hubs: ['Chennai', 'Hyderabad', 'Bengaluru'],
    note: 'Deeply inspired by India’s premier non-profit ophthalmic traditions in Chennai.',
  },
  {
    id: 'oncology',
    name: 'Medical, Surgical & Radiation Oncology',
    category: 'Critical & Surgical',
    waitReduction: '48–72 Hr Tumor Board Review',
    experienceFloor: 'Senior Organ-Specific Oncologists',
    conditions: ['Breast & Gynec Oncology', 'GI & Thoracic Cancers', 'Hematology', 'Targeted Immunotherapy'],
    hubs: ['Chennai', 'Mumbai', 'Bengaluru', 'Delhi', 'Hyderabad'],
    note: 'Coordinated multi-modality opinions across leading cancer institutes.',
  },
  {
    id: 'orthopaedics',
    name: 'Orthopaedics & Joint Replacement',
    category: 'Vision, Ortho & Neuro',
    waitReduction: '48 Hr Surgical Consults',
    experienceFloor: '25+ Yrs Arthroplasty Surgeons',
    conditions: ['Robotic Knee/Hip Replacement', 'Complex Trauma', 'Sports Ligament Injury', 'Deformity Correction'],
    hubs: ['Chennai', 'Hyderabad', 'Mumbai', 'Bengaluru'],
    note: 'Budget-matched implant options and structured post-op physiotherapy plans.',
  },
  {
    id: 'nephrology',
    name: 'Nephrology & Urology',
    category: 'Organ & Metabolic',
    waitReduction: '24–48 Hr Specialist Match',
    experienceFloor: 'Senior Renal & Transplant Teams',
    conditions: ['CKD Management', 'Renal Transplant Evaluation', 'Dialysis Planning', 'Robotic Uro-Surgery'],
    hubs: ['Chennai', 'Hyderabad', 'Delhi', 'Mumbai'],
    note: 'Transparent transplant workup coordination and donor-recipient guidance.',
  },
  {
    id: 'vascular',
    name: 'Vascular & Endovascular Surgery',
    category: 'Critical & Surgical',
    waitReduction: 'Urgent limb-salvage priority',
    experienceFloor: 'Super-Specialist Vascular Leads',
    conditions: ['Diabetic Foot & Limb Salvage', 'Aortic Aneurysm', 'DVT & Venous Care', 'AV Fistula'],
    hubs: ['Chennai', 'Hyderabad', 'Bengaluru'],
    note: 'Timely intervention to prevent complications in high-risk diabetic & vascular cases.',
  },
  {
    id: 'endocrinology',
    name: 'Endocrinology & Diabetology',
    category: 'Organ & Metabolic',
    waitReduction: 'Same-week senior consults',
    experienceFloor: '20–30+ Yrs Metabolic Experts',
    conditions: ['Complex Diabetes', 'Thyroid & Parathyroid', 'Pituitary & Adrenal Care', 'Metabolic Bone Disease'],
    hubs: ['Chennai', 'Bengaluru', 'Mumbai', 'Delhi'],
    note: 'Holistic long-term management connected with dietetics and vascular screening.',
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics & Neonatology',
    category: 'Family & Preventive',
    waitReduction: 'Priority child care slots',
    experienceFloor: 'Senior Pediatric Sub-Specialists',
    conditions: ['Pediatric Cardiology', 'Developmental Care', 'NICU Escalation', 'Pediatric Surgery'],
    hubs: ['Chennai', 'Hyderabad', 'Bengaluru', 'Mumbai'],
    note: 'Compassionate, child-first hospital navigation for anxious parents.',
  },
  {
    id: 'gynecology',
    name: 'Gynecology & High-Risk Obstetrics',
    category: 'Family & Preventive',
    waitReduction: '24–48 Hr Consult Access',
    experienceFloor: 'Senior Maternal & Laparoscopic Leads',
    conditions: ['High-Risk Pregnancy', 'Minimally Invasive Hysterectomy', 'Fibroid Care', 'Fertility Guidance'],
    hubs: ['Chennai', 'Bengaluru', 'Hyderabad', 'Delhi'],
    note: 'Dedicated women’s health coordination with privacy and comfort first.',
  },
  {
    id: 'geriatrics',
    name: 'Geriatrics & Multi-Morbidity Care',
    category: 'Family & Preventive',
    waitReduction: 'Home-to-hospital coordination',
    experienceFloor: 'Senior Geriatric Physicians',
    conditions: ['Memory & Dementia Care', 'Fall Prevention', 'Polypharmacy Review', 'Palliative Support'],
    hubs: ['Chennai', 'Bengaluru', 'Mumbai'],
    note: 'Tailored for elders needing coordinated multi-specialist visits in one plan.',
  },
  {
    id: 'dermatology',
    name: 'Dermatology & Autoimmune Skin Care',
    category: 'Organ & Metabolic',
    waitReduction: '48–72 Hr Appointment Access',
    experienceFloor: '20+ Yrs Clinical Dermatologists',
    conditions: ['Psoriasis & Eczema', 'Autoimmune Blistering', 'Pediatric Dermatology', 'Dermato-Pathology'],
    hubs: ['Chennai', 'Mumbai', 'Delhi'],
    note: 'Evidence-based clinical dermatology beyond cosmetic clinics.',
  },
];

export const CITY_HUBS: CityHub[] = [
  {
    city: 'Chennai',
    role: 'National Command Headquarters',
    specialists: '220+ Senior Consultants',
    highlights: 'T. Nagar coordination center; deep roots across quaternary hospitals, Sankara Nethralaya–inspired eye centers & trust institutes.',
    isHQ: true,
  },
  {
    city: 'Hyderabad',
    role: 'Deccan Tertiary Care Hub',
    specialists: '85+ Senior Consultants',
    highlights: 'Cardiology, Gastroenterology, Oncology, Robotic Orthopaedics & International Medical Travel corridors.',
  },
  {
    city: 'Bengaluru',
    role: 'Neuro, Oncology & Tech-Care Hub',
    specialists: '80+ Senior Consultants',
    highlights: 'Neurosurgery, Bone Marrow & Oncology boards, Pediatric super-specialties & Transplant institutes.',
  },
  {
    city: 'Mumbai',
    role: 'Western Quaternary Network',
    specialists: '65+ Senior Consultants',
    highlights: 'Premier cancer institutes, Cardiac centers, Hepatobiliary & Complex Surgical second opinions.',
  },
  {
    city: 'New Delhi / NCR',
    role: 'Northern Referral Network',
    specialists: '55+ Senior Consultants',
    highlights: 'Multi-organ transplants, Vascular, Neurology & Government/Private tertiary referrals.',
  },
];

export const CARE_JOURNEY: CareStep[] = [
  {
    step: '01',
    title: 'Share Clinical Context',
    duration: '5 Minutes',
    detail:
      'Send a brief summary of symptoms, current diagnosis, preferred city, and budget comfort via our Triage Builder, WhatsApp (+91 98407 19686), or email.',
  },
  {
    step: '02',
    title: 'Senior Specialist Matching',
    duration: 'Within 2–12 Hours',
    detail:
      'Mr. S. Badri’s coordination desk matches your case to verified specialists with 25+ years of experience across private, trust, or government centers.',
  },
  {
    step: '03',
    title: 'Fast-Track Slot & PRO Handover',
    duration: 'Same Day – 48 Hours',
    detail:
      'Long waiting lists are bypassed. An assigned coordinator or PRO aligns your appointment, diagnostic checklist, and hospital entry logistics.',
  },
  {
    step: '04',
    title: 'Direct Care & Zero Facilitation Fee',
    duration: 'Ongoing Follow-Up',
    detail:
      'You pay standard consultation and treatment fees directly to the doctor or hospital. Our core guidance and coordination remain free for patients.',
  },
];
