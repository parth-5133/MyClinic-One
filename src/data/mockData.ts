import { 
  Patient, 
  Appointment, 
  Prescription, 
  MedicalCase, 
  StaffMember, 
  Invoice, 
  PricingPlan, 
  Testimonial, 
  FAQItem 
} from '../types';

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'PAT-101',
    name: 'Ananya Roy',
    age: 34,
    gender: 'Female',
    phone: '6355048196',
    email: 'ananya.roy@example.com',
    bloodGroup: 'O+',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    address: '42 Pine Crest Ave, Suite 2B',
    lastVisit: '2026-08-09',
    totalVisits: 6,
    allergies: ['Penicillin', 'Dust Mites'],
    activeCase: 'CAS-892 (Chronic Migraine Management)',
    vitals: {
      bp: '118/76 mmHg',
      pulse: '72 bpm',
      temp: '98.4 °F',
      spO2: '99%',
      weight: '62 kg'
    },
    medicalHistory: ['Hypertension (Mild)', 'Seasonal Allergies', 'Migraine Aura']
  },
  {
    id: 'PAT-102',
    name: 'Marcus Vance',
    age: 48,
    gender: 'Male',
    phone: '6355048196',
    email: 'm.vance@example.com',
    bloodGroup: 'A+',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    address: '108 Oakridge Boulevard',
    lastVisit: '2026-08-10',
    totalVisits: 11,
    allergies: ['Sulfa Drugs'],
    activeCase: 'CAS-904 (Type-2 Diabetes Follow-up)',
    vitals: {
      bp: '128/82 mmHg',
      pulse: '76 bpm',
      temp: '98.6 °F',
      spO2: '98%',
      weight: '81 kg'
    },
    medicalHistory: ['Type-2 Diabetes', 'Hyperlipidemia', 'Appendectomy (2018)']
  },
  {
    id: 'PAT-103',
    name: 'Sophia Patel',
    age: 29,
    gender: 'Female',
    phone: '6355048196',
    email: 'sophia.p@example.com',
    bloodGroup: 'B+',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    address: '15 High Street, Apt 4C',
    lastVisit: '2026-08-01',
    totalVisits: 3,
    allergies: ['None Reported'],
    activeCase: 'CAS-911 (Acute Pharyngitis)',
    vitals: {
      bp: '112/70 mmHg',
      pulse: '80 bpm',
      temp: '99.1 °F',
      spO2: '99%',
      weight: '55 kg'
    },
    medicalHistory: ['Asthma (Mild Exercise-Induced)']
  },
  {
    id: 'PAT-104',
    name: 'Robert Chen',
    age: 62,
    gender: 'Male',
    phone: '6355048196',
    email: 'r.chen@example.com',
    bloodGroup: 'AB+',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    address: '77 Meadow Lane',
    lastVisit: '2026-08-08',
    totalVisits: 18,
    allergies: ['Aspirin'],
    activeCase: 'CAS-810 (Osteoarthritis Knee Evaluation)',
    vitals: {
      bp: '134/86 mmHg',
      pulse: '68 bpm',
      temp: '98.2 °F',
      spO2: '97%',
      weight: '78 kg'
    },
    medicalHistory: ['Osteoarthritis', 'Coronary Stent (2021)']
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-1001',
    patientId: 'PAT-101',
    patientName: 'Ananya Roy',
    patientAge: 34,
    patientGender: 'Female',
    phone: '6355048196',
    doctorName: 'Dr. Sarah Jenkins (General Practitioner)',
    time: '09:00 AM',
    type: 'Follow-up',
    status: 'In Consultation',
    tokenNumber: 1,
    notes: 'Checking migraine frequency post-prophylaxis medication.'
  },
  {
    id: 'APT-1002',
    patientId: 'PAT-102',
    patientName: 'Marcus Vance',
    patientAge: 48,
    patientGender: 'Male',
    phone: '6355048196',
    doctorName: 'Dr. Sarah Jenkins (General Practitioner)',
    time: '09:30 AM',
    type: 'General Checkup',
    status: 'Waiting',
    tokenNumber: 2,
    notes: 'Quarterly HbA1c lab review and prescription renewal.'
  },
  {
    id: 'APT-1003',
    patientId: 'PAT-103',
    patientName: 'Sophia Patel',
    patientAge: 29,
    patientGender: 'Female',
    phone: '6355048196',
    doctorName: 'Dr. Alan Vance (Internal Medicine)',
    time: '10:00 AM',
    type: 'General Checkup',
    status: 'Checked In',
    tokenNumber: 3,
    notes: 'Sore throat and mild fever since yesterday morning.'
  },
  {
    id: 'APT-1004',
    patientId: 'PAT-104',
    patientName: 'Robert Chen',
    patientAge: 62,
    patientGender: 'Male',
    phone: '6355048196',
    doctorName: 'Dr. Alan Vance (Internal Medicine)',
    time: '10:30 AM',
    type: 'Lab Results Review',
    status: 'Scheduled',
    tokenNumber: 4,
    notes: 'Review knee joint X-ray and discuss physio regimen.'
  },
  {
    id: 'APT-1005',
    patientId: 'PAT-105',
    patientName: 'Elena Rostova',
    patientAge: 41,
    patientGender: 'Female',
    phone: '6355048196',
    doctorName: 'Dr. Sarah Jenkins (General Practitioner)',
    time: '11:15 AM',
    type: 'Follow-up',
    status: 'Scheduled',
    tokenNumber: 5,
    notes: 'Post-op wound check up and suture review.'
  },
  {
    id: 'APT-1006',
    patientId: 'PAT-106',
    patientName: 'David K. Miller',
    patientAge: 55,
    patientGender: 'Male',
    phone: '6355048196',
    doctorName: 'Dr. Sarah Jenkins (General Practitioner)',
    time: '08:30 AM',
    type: 'General Checkup',
    status: 'Completed',
    tokenNumber: 0,
    notes: 'Annual executive health check completed. Vitals stable.'
  }
];

export const INITIAL_PRESCRIPTION: Prescription = {
  id: 'RX-7721',
  rxNumber: 'RX-2026-0811-092',
  patientName: 'Ananya Roy',
  patientAge: 34,
  patientGender: 'Female',
  doctorName: 'Dr. Sarah Jenkins, MD',
  doctorQualification: 'MBBS, MD (Internal Medicine) • Reg No. MED-88412',
  date: '2026-08-11',
  diagnosis: 'G43.009 - Migraine without aura, intractable, with status migrainosus',
  items: [
    {
      id: 'MED-1',
      medicineName: 'Propranolol SR 40mg Capsule',
      dosage: '40 mg',
      frequency: '1 - 0 - 0',
      duration: '30 Days',
      timing: 'After Food',
      instructions: 'Take every morning with water. Do not skip doses.'
    },
    {
      id: 'MED-2',
      medicineName: 'Sumatriptan 50mg Tablet',
      dosage: '50 mg',
      frequency: 'As Needed',
      duration: '10 Days',
      timing: 'As Needed',
      instructions: 'Take 1 tablet at the onset of severe headache onset. Max 2 tabs/24hr.'
    },
    {
      id: 'MED-3',
      medicineName: 'Magnesium Glycinate 400mg',
      dosage: '400 mg',
      frequency: '0 - 0 - 1',
      duration: '60 Days',
      timing: 'After Food',
      instructions: 'Take at night before sleep for neurovascular prophylaxis.'
    }
  ],
  followUpDate: '2026-09-10',
  doctorNotes: 'Patient advised to maintain a headache diary. Avoid triggering factors (excessive caffeine, sleep deprivation).'
};

export const INITIAL_MEDICAL_CASES: MedicalCase[] = [
  {
    id: 'CAS-892',
    caseNumber: 'CASE-2026-892',
    patientName: 'Ananya Roy',
    patientId: 'PAT-101',
    startDate: '2026-05-14',
    chiefComplaint: 'Unilateral throbbing headache with photophobia and mild nausea',
    status: 'Active',
    diagnosis: 'Chronic Migraine without Aura',
    treatingDoctor: 'Dr. Sarah Jenkins',
    visitCount: 4,
    timeline: [
      {
        date: '2026-08-11',
        doctor: 'Dr. Sarah Jenkins',
        notes: 'Headache frequency reduced from 4x/week to 1x/week. Renewing prophylaxis.',
        vitals: 'BP: 118/76 | Pulse: 72 | SpO2: 99%',
        prescriptionId: 'RX-7721'
      },
      {
        date: '2026-07-12',
        doctor: 'Dr. Sarah Jenkins',
        notes: 'Patient reports moderate relief with Propranolol. Blood pressure monitored.',
        vitals: 'BP: 120/78 | Pulse: 74 | SpO2: 98%'
      },
      {
        date: '2026-05-14',
        doctor: 'Dr. Sarah Jenkins',
        notes: 'Initial workup. CT Brain clear. Diagnosed chronic migraine.',
        vitals: 'BP: 124/80 | Pulse: 82 | SpO2: 99%'
      }
    ]
  },
  {
    id: 'CAS-904',
    caseNumber: 'CASE-2026-904',
    patientName: 'Marcus Vance',
    patientId: 'PAT-102',
    startDate: '2026-02-10',
    chiefComplaint: 'Polyuria, polydipsia and fatigue over 2 months',
    status: 'Active',
    diagnosis: 'Type-2 Diabetes Mellitus with Metabolic Syndrome',
    treatingDoctor: 'Dr. Alan Vance',
    visitCount: 6,
    timeline: [
      {
        date: '2026-08-10',
        doctor: 'Dr. Alan Vance',
        notes: 'HbA1c down to 6.8% (previously 7.9%). Metformin dosage maintained.',
        vitals: 'BP: 128/82 | Pulse: 76 | SpO2: 98%'
      }
    ]
  }
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: 'STF-01',
    name: 'Dr. Sarah Jenkins',
    role: 'Doctor',
    department: 'General Medicine',
    email: 'sarah.j@clinicpulse.com',
    phone: '6355048196',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    permissions: ['Full Clinical Access', 'Write Prescriptions', 'Case Management', 'View Analytics', 'Order Labs']
  },
  {
    id: 'STF-02',
    name: 'Dr. Alan Vance',
    role: 'Doctor',
    department: 'Internal Medicine',
    email: 'alan.v@clinicpulse.com',
    phone: '6355048196',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    permissions: ['Full Clinical Access', 'Write Prescriptions', 'Case Management', 'View Analytics']
  },
  {
    id: 'STF-03',
    name: 'Elena Rostova, RN',
    role: 'Nurse',
    department: 'Nursing & Triage',
    email: 'elena.r@clinicpulse.com',
    phone: '6355048196',
    avatar: 'https://images.unsplash.com/photo-1594824813571-27a3f060ee06?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    permissions: ['Record Vitals', 'Queue Management', 'Patient Profiles', 'Update Case Notes']
  },
  {
    id: 'STF-04',
    name: 'Jessica Alba',
    role: 'Receptionist',
    department: 'Front Desk',
    email: 'jessica.a@clinicpulse.com',
    phone: '6355048196',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    permissions: ['Book Appointments', 'Patient Check-in', 'Queue Sorting', 'Basic Patient Lookup']
  },
  {
    id: 'STF-05',
    name: 'David Sterling',
    role: 'Accountant',
    department: 'Billing & Finance',
    email: 'david.s@clinicpulse.com',
    phone: '6355048196',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    permissions: ['Invoicing', 'Payment Processing', 'Revenue Analytics', 'Tax Reports Export']
  },
  {
    id: 'STF-06',
    name: 'Dr. Michael Chang',
    role: 'Clinic Admin',
    department: 'Administration',
    email: 'admin@clinicpulse.com',
    phone: '6355048196',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80',
    status: 'Active',
    permissions: ['Global Admin Rights', 'Staff Management', 'Audit Logs', 'Subscription & Billing']
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'INV-3021',
    invoiceNumber: 'INV-2026-0811',
    patientName: 'Ananya Roy',
    date: '2026-08-11',
    doctorName: 'Dr. Sarah Jenkins',
    items: [
      { description: 'Specialist Consultation Fee', amount: 80 },
      { description: 'Neurological Vital Evaluation', amount: 35 },
      { description: 'E-Prescription & Follow-up Plan', amount: 15 }
    ],
    subtotal: 130,
    discount: 10,
    tax: 6,
    total: 126,
    paidAmount: 126,
    status: 'Paid',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'INV-3022',
    invoiceNumber: 'INV-2026-0810',
    patientName: 'Marcus Vance',
    date: '2026-08-10',
    doctorName: 'Dr. Alan Vance',
    items: [
      { description: 'Internal Medicine Follow-up', amount: 75 },
      { description: 'Fasting Blood Glucose Point-of-Care', amount: 25 },
      { description: 'HbA1c Lab Panel', amount: 45 }
    ],
    subtotal: 145,
    discount: 0,
    tax: 7.25,
    total: 152.25,
    paidAmount: 152.25,
    status: 'Paid',
    paymentMethod: 'UPI / Online'
  },
  {
    id: 'INV-3023',
    invoiceNumber: 'INV-2026-0809',
    patientName: 'Sophia Patel',
    date: '2026-08-09',
    doctorName: 'Dr. Sarah Jenkins',
    items: [
      { description: 'General Outpatient Consultation', amount: 60 },
      { description: 'Rapid Throat Swab Antigen Test', amount: 30 }
    ],
    subtotal: 90,
    discount: 0,
    tax: 4.50,
    total: 94.50,
    paidAmount: 0,
    status: 'Pending',
    paymentMethod: 'Cash'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For Individual Doctors',
    priceMonthly: { USD: 10, INR: 799, EUR: 9 },
    priceAnnual: { USD: 8, INR: 659, EUR: 7 },
    userLimit: '1 Doctor • 2 Staff',
    patientLimit: 'Patient Management',
    features: [
      'Appointment Management',
      'Patient Medical History',
      'Doctor Consultation',
      'Medical Case Management',
      'Digital Prescriptions',
      'Follow-up Management',
      'Basic Billing',
      'Patient Documents',
      'Basic Dashboard'
    ],
    ctaText: 'Start 14-Day Free Trial'
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'For Small Clinics',
    popular: true,
    priceMonthly: { USD: 18, INR: 1499, EUR: 16 },
    priceAnnual: { USD: 15, INR: 1249, EUR: 13 },
    userLimit: 'Up to 3 Doctors • Up to 5 Staff',
    patientLimit: 'Everything in Starter, plus:',
    features: [
      'Multi-Doctor Appointment Management',
      'Staff Roles & Permissions',
      'Waiting Queue',
      'Advanced Case Management',
      'Clinical Notes & Vitals',
      'Prescription Templates',
      'Advanced Billing',
      'Payment Tracking',
      'Reports & Analytics',
      'Doctor Schedule Management',
      'Activity History'
    ],
    ctaText: 'Start 14-Day Free Trial'
  },
  {
    id: 'practice_plus',
    name: 'Practice Plus',
    tagline: 'For Growing Clinics',
    priceMonthly: { USD: 30, INR: 2499, EUR: 28 },
    priceAnnual: { USD: 25, INR: 2079, EUR: 23 },
    userLimit: 'Up to 5 Doctors • Up to 10 Staff',
    patientLimit: 'Everything in Professional, plus:',
    features: [
      'Advanced Practice Analytics',
      'Advanced Reports',
      'Custom Clinical Workflows',
      'Multiple Department Support',
      'Advanced Staff Management',
      'Advanced Document Management',
      'Priority Support',
      'Additional Practice Settings'
    ],
    ctaText: 'Contact Sales'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: "MyClinic One makes it easier to manage patient history, consultations, prescriptions, and follow-ups without switching between different tools.",
    doctorName: "Dr. Rajesh Mehta, MBBS",
    specialty: "General Physician",
    clinicName: "Shree Care Clinic",
    location: "Ahmedabad, Gujarat",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    metrics: "Sample Customer Story"
  },
  {
    id: 't2',
    quote: "Having the patient's medical history and case timeline in one place makes it much easier to review previous visits and continue treatment.",
    doctorName: "Dr. Amit Patel, MD",
    specialty: "Consulting Physician",
    clinicName: "HealthFirst Clinic",
    location: "Vadodara, Gujarat",
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    metrics: "Sample Customer Story"
  },
  {
    id: 't3',
    quote: "Our reception and clinic staff can manage appointments, waiting queues, patient records, and billing from one simple system.",
    doctorName: "Dr. Neha Shah, MBBS",
    specialty: "Family Physician",
    clinicName: "WellCare Clinic",
    location: "Surat, Gujarat",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    metrics: "Sample Customer Story"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is MyClinic One?',
    answer: 'MyClinic One is a medical practice management platform designed for individual doctors and small clinics. It helps manage patients, appointments, consultations, medical cases, prescriptions, staff, billing, and daily clinic operations from one place.'
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'Can an individual doctor use MyClinic One?',
    answer: 'Yes. Individual doctors can manage patients, appointments, consultations, medical records, prescriptions, follow-ups, and billing without needing a complex hospital management system.'
  },
  {
    id: 'faq-3',
    category: 'Staff & Security',
    question: 'Can I add my clinic staff?',
    answer: 'Yes. You can add receptionists, nurses, assistants, accountants, and other authorized staff with role-based permissions.'
  },
  {
    id: 'faq-4',
    category: 'Appointments',
    question: 'How are appointments managed?',
    answer: 'Authorized doctors and staff can create, reschedule, cancel, check in, and manage appointments. Patients do not need to book appointments themselves through the platform.'
  },
  {
    id: 'faq-5',
    category: 'Clinical',
    question: 'Can I manage complete patient medical history?',
    answer: 'Yes. Patient profiles can contain personal information, medical history, previous visits, diagnoses, prescriptions, documents, cases, and follow-up information.'
  },
  {
    id: 'faq-6',
    category: 'Clinical',
    question: 'How does Medical Case Management work?',
    answer: "Doctors can manage each patient's medical cases separately with symptoms, clinical notes, diagnosis, treatment plans, prescriptions, follow-ups, and case history."
  },
  {
    id: 'faq-7',
    category: 'Clinical',
    question: 'Can doctors create digital prescriptions?',
    answer: 'Yes. Doctors can create professional prescriptions with medicines, dosage, frequency, duration, and instructions, with options for printing or PDF use.'
  },
  {
    id: 'faq-8',
    category: 'Billing',
    question: 'Can I manage billing and payments?',
    answer: 'Yes. You can manage consultation charges, invoices, payments, pending amounts, receipts, and basic revenue tracking.'
  },
  {
    id: 'faq-9',
    category: 'General',
    question: 'Does the patient need to log in?',
    answer: 'No. MyClinic One is primarily designed for doctors and clinic staff. Patients do not need to log in or use the system to manage their appointments.'
  },
  {
    id: 'faq-10',
    category: 'Clinical',
    question: 'Can I manage follow-ups and patient documents?',
    answer: 'Yes. Doctors can schedule follow-ups and authorized staff can manage relevant patient documents such as medical reports, prescriptions, scans, and other clinical files.'
  }
];

export const CHART_DATA_WEEKLY = [
  { day: 'Mon', appointments: 24, completed: 22, revenue: 1420 },
  { day: 'Tue', appointments: 32, completed: 30, revenue: 1890 },
  { day: 'Wed', appointments: 28, completed: 27, revenue: 1650 },
  { day: 'Thu', appointments: 35, completed: 33, revenue: 2150 },
  { day: 'Fri', appointments: 41, completed: 39, revenue: 2580 },
  { day: 'Sat', appointments: 18, completed: 18, revenue: 1100 },
  { day: 'Sun', appointments: 8, completed: 8, revenue: 520 }
];

export const CHART_DATA_PATIENT_GROWTH = [
  { month: 'Jan', newPatients: 45, totalPatients: 820 },
  { month: 'Feb', newPatients: 52, totalPatients: 872 },
  { month: 'Mar', newPatients: 68, totalPatients: 940 },
  { month: 'Apr', newPatients: 74, totalPatients: 1014 },
  { month: 'May', newPatients: 89, totalPatients: 1103 },
  { month: 'Jun', newPatients: 95, totalPatients: 1198 },
  { month: 'Jul', newPatients: 112, totalPatients: 1310 },
  { month: 'Aug', newPatients: 124, totalPatients: 1434 }
];

