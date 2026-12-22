export type QueueStatus = "Waiting" | "In Consultation" | "Completed";

export interface ClinicAccount {
  id: string;
  full_name: string;
  clinic_type?: string | null;
  email: string;
  phone: string;
  license_id?: string | null;
  is_active: boolean;
  created_at: string;
}

export interface MedicineItem {
  id: string;
  name: string;
  dosage: string;
  timing: string;
  duration: string;
}

export interface AppointmentItem {
  id: string;
  clinicId: string;
  tokenNo: string;
  patientName: string;
  ageGender: string;
  phone?: string;
  vitals?: string;
  fee?: string;
  visitType: string;
  timeSlot: string;
  status: QueueStatus;
  notes: string;
  rxId?: string;
}

export interface PatientRecord {
  id: string;
  clinicId: string;
  uhid: string;
  name: string;
  ageGender: string;
  phone: string;
  lastVisit: string;
  vitals: string;
  condition: string;
}

export interface PrescriptionRecord {
  id: string;
  clinicId: string;
  rxNumber: string;
  patientName: string;
  ageGender?: string;
  vitals?: string;
  diagnosis: string;
  medicines: MedicineItem[];
  labOrder: string;
  advice?: string;
  followUp?: string;
  issuedAt: string;
}

export interface ClinicProfileSettings {
  address: string;
  regYear: string;
  morningOpd: string;
  eveningOpd: string;
  services: string[];
}

export const DEFAULT_PROFILE_SETTINGS: ClinicProfileSettings = {
  address: "204, MedSquare Plaza, SG Highway, Ahmedabad - 380054",
  regYear: "2019",
  morningOpd: "Mon–Sat: 09:30 AM – 01:30 PM",
  eveningOpd: "Mon–Sat: 05:00 PM – 08:30 PM",
  services: [
    "General Consultation",
    "Follow-up Care",
    "BP & Diabetes Screening",
    "ECG & Vitals Check",
    "Preventive Health Checkup",
  ],
};

export type ClinicResource =
  | "appointments"
  | "patients"
  | "prescriptions"
  | "profile";

export const TOKEN_KEY = "clinic_accounts_token";
export const USER_KEY = "clinic_accounts_user";

export function getClinicStorageKey(
  clinicId: string,
  resource: ClinicResource
): string {
  return `clinicore_clinic_${clinicId}_${resource}`;
}

export function createBrowserSession(
  email: string,
  fullName?: string,
  clinicType?: string
): ClinicAccount {
  const cleanEmail = email.trim().toLowerCase();
  const safeId =
    cleanEmail.replace(/[^a-z0-9]/g, "").slice(0, 16) || "clinicdemo";
  const inferredName =
    fullName?.trim() ||
    cleanEmail
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()) ||
    "Clinic Doctor";

  const account: ClinicAccount = {
    id: `demo_${safeId}`,
    full_name: inferredName.startsWith("Dr") ? inferredName : `Dr. ${inferredName}`,
    clinic_type: clinicType?.trim() || "General Clinical Practice",
    email: cleanEmail,
    phone: "6355048196",
    license_id: "DEMO-CLINIC-01",
    is_active: true,
    created_at: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    sessionStorage.setItem(TOKEN_KEY, `browser_session_${account.id}`);
    sessionStorage.setItem(USER_KEY, JSON.stringify(account));
    seedDemoClinicDataIfNeeded(account.id);
  }

  return account;
}

export function seedDemoClinicDataIfNeeded(clinicId: string): void {
  if (typeof window === "undefined" || !clinicId) return;
  const seededKey = `clinicore_clinic_${clinicId}_seeded`;
  if (sessionStorage.getItem(seededKey)) return;

  const existingApts = loadClinicList<AppointmentItem>(clinicId, "appointments");
  const existingPatients = loadClinicList<PatientRecord>(clinicId, "patients");
  const existingRx = loadClinicList<PrescriptionRecord>(clinicId, "prescriptions");

  if (existingApts.length > 0 || existingPatients.length > 0 || existingRx.length > 0) {
    sessionStorage.setItem(seededKey, "1");
    return;
  }

  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  const todayIso = new Date(now).toISOString();
  const yesterdayIso = new Date(now - dayMs).toISOString();
  const twoDaysAgoIso = new Date(now - 2 * dayMs).toISOString();

  const dummyAppointments: AppointmentItem[] = [
    {
      id: `apt-${clinicId}-1`,
      clinicId,
      tokenNo: "OPD-01",
      patientName: "Aarav Mehta",
      ageGender: "34M",
      phone: "6355048196",
      vitals: "BP 122/80 • Temp 99.4°F • SpO2 98%",
      fee: "₹300",
      visitType: "New OPD Visit",
      timeSlot: "09:45 AM",
      status: "In Consultation",
      notes: "Fever, Body Ache since 2 days",
    },
    {
      id: `apt-${clinicId}-2`,
      clinicId,
      tokenNo: "OPD-02",
      patientName: "Priya Desai",
      ageGender: "28F",
      phone: "6355048196",
      vitals: "BP 118/76 • Temp 98.6°F • SpO2 99%",
      fee: "₹300",
      visitType: "New OPD Visit",
      timeSlot: "10:05 AM",
      status: "Waiting",
      notes: "Cough & Cold, Throat Pain",
    },
    {
      id: `apt-${clinicId}-3`,
      clinicId,
      tokenNo: "OPD-03",
      patientName: "Rohan Patel",
      ageGender: "45M",
      phone: "6355048196",
      vitals: "BP 134/86 • Temp 98.4°F • SpO2 98%",
      fee: "₹200",
      visitType: "Follow-up Visit",
      timeSlot: "10:25 AM",
      status: "Waiting",
      notes: "Routine Follow-up • BP / Sugar Checkup",
    },
    {
      id: `apt-${clinicId}-4`,
      clinicId,
      tokenNo: "OPD-04",
      patientName: "Meera Shah",
      ageGender: "39F",
      phone: "6355048196",
      vitals: "BP 120/78 • Temp 98.2°F • SpO2 99%",
      fee: "₹300",
      visitType: "Completed Visit",
      timeSlot: "09:15 AM",
      status: "Completed",
      notes: "Acidity / Stomach Pain",
      rxId: `rx-${clinicId}-1`,
    },
    {
      id: `apt-${clinicId}-5`,
      clinicId,
      tokenNo: "OPD-05",
      patientName: "Kiran Joshi",
      ageGender: "56M",
      phone: "6355048196",
      vitals: "BP 138/88 • Temp 98.5°F • SpO2 97%",
      fee: "₹200",
      visitType: "Follow-up Visit",
      timeSlot: "09:30 AM",
      status: "Completed",
      notes: "Joint / Back Pain",
      rxId: `rx-${clinicId}-2`,
    },
  ];

  const dummyPatients: PatientRecord[] = [
    {
      id: `pat-${clinicId}-1`,
      clinicId,
      uhid: "UHID-1001",
      name: "Aarav Mehta",
      ageGender: "34M",
      phone: "6355048196",
      lastVisit: todayIso,
      vitals: "BP 122/80 • Temp 99.4°F • SpO2 98%",
      condition: "Viral Fever & Body Ache",
    },
    {
      id: `pat-${clinicId}-2`,
      clinicId,
      uhid: "UHID-1002",
      name: "Priya Desai",
      ageGender: "28F",
      phone: "6355048196",
      lastVisit: todayIso,
      vitals: "BP 118/76 • Temp 98.6°F • SpO2 99%",
      condition: "Upper Respiratory Tract Infection",
    },
    {
      id: `pat-${clinicId}-3`,
      clinicId,
      uhid: "UHID-1003",
      name: "Rohan Patel",
      ageGender: "45M",
      phone: "6355048196",
      lastVisit: yesterdayIso,
      vitals: "BP 134/86 • Temp 98.4°F • SpO2 98%",
      condition: "Hypertension Monitoring",
    },
    {
      id: `pat-${clinicId}-4`,
      clinicId,
      uhid: "UHID-1004",
      name: "Meera Shah",
      ageGender: "39F",
      phone: "6355048196",
      lastVisit: todayIso,
      vitals: "BP 120/78 • Temp 98.2°F • SpO2 99%",
      condition: "Acid Reflux & Gastritis",
    },
    {
      id: `pat-${clinicId}-5`,
      clinicId,
      uhid: "UHID-1005",
      name: "Kiran Joshi",
      ageGender: "56M",
      phone: "6355048196",
      lastVisit: twoDaysAgoIso,
      vitals: "BP 138/88 • Temp 98.5°F • SpO2 97%",
      condition: "Osteoarthritis & Lower Back Pain",
    },
  ];

  const dummyPrescriptions: PrescriptionRecord[] = [
    {
      id: `rx-${clinicId}-1`,
      clinicId,
      rxNumber: "RX-2026-001",
      patientName: "Meera Shah",
      ageGender: "39F",
      vitals: "BP 120/78 • Temp 98.2°F • SpO2 99%",
      diagnosis: "Acute Gastritis & Acid Reflux",
      medicines: [
        {
          id: "m-1",
          name: "Tab. Pantoprazole 40mg",
          dosage: "1-0-0 (Morning)",
          timing: "Empty Stomach",
          duration: "7 Days",
        },
        {
          id: "m-2",
          name: "Tab. Ondansetron 4mg",
          dosage: "SOS (As Needed)",
          timing: "Before Food",
          duration: "3 Days",
        },
      ],
      labOrder: "None",
      advice: "Avoid oily & spicy food",
      followUp: "After 7 Days",
      issuedAt: todayIso,
    },
    {
      id: `rx-${clinicId}-2`,
      clinicId,
      rxNumber: "RX-2026-002",
      patientName: "Kiran Joshi",
      ageGender: "56M",
      vitals: "BP 138/88 • Temp 98.5°F • SpO2 97%",
      diagnosis: "Lumbar Strain & Joint Pain",
      medicines: [
        {
          id: "m-3",
          name: "Tab. Aceclofenac + Paracetamol",
          dosage: "1-0-1 (Morning-Night)",
          timing: "After Food",
          duration: "5 Days",
        },
        {
          id: "m-4",
          name: "Tab. Pantoprazole 40mg",
          dosage: "1-0-0 (Morning)",
          timing: "Empty Stomach",
          duration: "5 Days",
        },
      ],
      labOrder: "X-Ray Spine",
      advice: "Take proper rest",
      followUp: "After 5 Days",
      issuedAt: todayIso,
    },
    {
      id: `rx-${clinicId}-3`,
      clinicId,
      rxNumber: "RX-2026-003",
      patientName: "Rohan Patel",
      ageGender: "45M",
      vitals: "BP 134/86 • Temp 98.4°F • SpO2 98%",
      diagnosis: "Essential Hypertension Follow-up",
      medicines: [
        {
          id: "m-5",
          name: "Tab. Amlodipine 5mg",
          dosage: "1-0-0 (Morning)",
          timing: "After Food",
          duration: "30 Days",
        },
      ],
      labOrder: "Lipid Profile, RBS / FBS",
      advice: "Low salt & low sugar diet",
      followUp: "After 15 Days",
      issuedAt: yesterdayIso,
    },
    {
      id: `rx-${clinicId}-4`,
      clinicId,
      rxNumber: "RX-2026-004",
      patientName: "Priya Desai",
      ageGender: "28F",
      vitals: "BP 118/76 • Temp 98.6°F • SpO2 99%",
      diagnosis: "Allergic Rhinitis & Cough",
      medicines: [
        {
          id: "m-6",
          name: "Tab. Cetirizine 10mg",
          dosage: "0-0-1 (Night)",
          timing: "After Food",
          duration: "5 Days",
        },
        {
          id: "m-7",
          name: "Syp. Ambroxol + Terbutaline (10ml)",
          dosage: "1-0-1 (Morning-Night)",
          timing: "After Food",
          duration: "5 Days",
        },
      ],
      labOrder: "CBC",
      advice: "Steam inhalation twice daily, Drink warm water",
      followUp: "After 5 Days",
      issuedAt: yesterdayIso,
    },
    {
      id: `rx-${clinicId}-5`,
      clinicId,
      rxNumber: "RX-2026-005",
      patientName: "Aarav Mehta",
      ageGender: "34M",
      vitals: "BP 122/80 • Temp 99.4°F • SpO2 98%",
      diagnosis: "Acute Viral Pyrexia",
      medicines: [
        {
          id: "m-8",
          name: "Tab. Paracetamol 650mg",
          dosage: "1-0-1 (Morning-Night)",
          timing: "After Food",
          duration: "3 Days",
        },
      ],
      labOrder: "CBC, Dengue NS1",
      advice: "Drink warm water, Take proper rest",
      followUp: "After 3 Days",
      issuedAt: twoDaysAgoIso,
    },
  ];

  saveClinicList(clinicId, "appointments", dummyAppointments);
  saveClinicList(clinicId, "patients", dummyPatients);
  saveClinicList(clinicId, "prescriptions", dummyPrescriptions);
  saveClinicProfile(clinicId, DEFAULT_PROFILE_SETTINGS);
  sessionStorage.setItem(seededKey, "1");
}

export function clearBrowserSession(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}

export function getActiveClinicAccount(): ClinicAccount | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as ClinicAccount;
    return parsed && parsed.id ? parsed : null;
  } catch {
    return null;
  }
}

export function loadClinicList<T extends { clinicId?: string }>(
  clinicId: string,
  resource: Exclude<ClinicResource, "profile">
): T[] {
  if (typeof window === "undefined" || !clinicId) return [];
  try {
    const raw = sessionStorage.getItem(getClinicStorageKey(clinicId, resource));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Strict tenant isolation: only return records belonging to this clinicId
    return parsed.filter((item) => item && item.clinicId === clinicId);
  } catch {
    return [];
  }
}

export function saveClinicList<T extends { clinicId: string }>(
  clinicId: string,
  resource: Exclude<ClinicResource, "profile">,
  items: T[]
): void {
  if (typeof window === "undefined" || !clinicId) return;
  const scoped = items.filter((item) => item.clinicId === clinicId);
  sessionStorage.setItem(
    getClinicStorageKey(clinicId, resource),
    JSON.stringify(scoped)
  );
}

export function loadClinicProfile(clinicId: string): ClinicProfileSettings {
  if (typeof window === "undefined" || !clinicId) {
    return DEFAULT_PROFILE_SETTINGS;
  }
  try {
    const raw = sessionStorage.getItem(getClinicStorageKey(clinicId, "profile"));
    if (!raw) return DEFAULT_PROFILE_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ClinicProfileSettings>;
    return {
      address: parsed.address ?? "",
      regYear: parsed.regYear ?? "",
      morningOpd: parsed.morningOpd ?? DEFAULT_PROFILE_SETTINGS.morningOpd,
      eveningOpd: parsed.eveningOpd ?? DEFAULT_PROFILE_SETTINGS.eveningOpd,
      services: Array.isArray(parsed.services)
        ? parsed.services
        : DEFAULT_PROFILE_SETTINGS.services,
    };
  } catch {
    return DEFAULT_PROFILE_SETTINGS;
  }
}

export function saveClinicProfile(
  clinicId: string,
  profile: ClinicProfileSettings
): void {
  if (typeof window === "undefined" || !clinicId) return;
  sessionStorage.setItem(
    getClinicStorageKey(clinicId, "profile"),
    JSON.stringify(profile)
  );
}

