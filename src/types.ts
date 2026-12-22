export type Currency = 'USD' | 'INR' | 'EUR';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  bloodGroup: string;
  avatar: string;
  address: string;
  lastVisit: string;
  totalVisits: number;
  allergies: string[];
  activeCase?: string;
  vitals: {
    bp: string;
    pulse: string;
    temp: string;
    spO2: string;
    weight: string;
  };
  medicalHistory: string[];
}

export type AppointmentStatus = 
  | 'Scheduled' 
  | 'Checked In' 
  | 'Waiting' 
  | 'In Consultation' 
  | 'Completed' 
  | 'Cancelled' 
  | 'No Show';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  phone: string;
  doctorName: string;
  time: string;
  type: 'General Checkup' | 'Follow-up' | 'Vaccination' | 'Lab Results Review' | 'Emergency';
  status: AppointmentStatus;
  tokenNumber: number;
  notes?: string;
}

export interface PrescriptionItem {
  id: string;
  medicineName: string;
  dosage: string; // e.g. "500mg"
  frequency: string; // e.g. "1 - 0 - 1"
  duration: string; // e.g. "5 Days"
  timing: 'Before Food' | 'After Food' | 'With Food' | 'As Needed';
  instructions?: string;
}

export interface Prescription {
  id: string;
  rxNumber: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  doctorName: string;
  doctorQualification: string;
  date: string;
  diagnosis: string;
  items: PrescriptionItem[];
  followUpDate: string;
  doctorNotes: string;
}

export interface MedicalCase {
  id: string;
  caseNumber: string;
  patientName: string;
  patientId: string;
  startDate: string;
  chiefComplaint: string;
  status: 'Active' | 'Under Observation' | 'Resolved' | 'Closed';
  diagnosis: string;
  treatingDoctor: string;
  visitCount: number;
  timeline: {
    date: string;
    doctor: string;
    notes: string;
    vitals: string;
    prescriptionId?: string;
  }[];
}

export interface StaffMember {
  id: string;
  name: string;
  role: 'Doctor' | 'Receptionist' | 'Nurse' | 'Assistant' | 'Accountant' | 'Clinic Admin';
  department: string;
  email: string;
  phone: string;
  avatar: string;
  status: 'Active' | 'On Leave' | 'Offline';
  permissions: string[];
}

export interface InvoiceItem {
  description: string;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  patientName: string;
  date: string;
  doctorName: string;
  items: InvoiceItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paidAmount: number;
  status: 'Paid' | 'Pending' | 'Partial' | 'Overdue';
  paymentMethod: 'Cash' | 'Credit Card' | 'UPI / Online' | 'Insurance';
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: { USD: number; INR: number; EUR: number };
  priceAnnual: { USD: number; INR: number; EUR: number };
  popular?: boolean;
  userLimit: string;
  patientLimit: string;
  features: string[];
  ctaText: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  doctorName: string;
  specialty: string;
  clinicName: string;
  location: string;
  avatar: string;
  rating: number;
  metrics: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Appointments' | 'Clinical' | 'Billing' | 'Staff & Security';
}
