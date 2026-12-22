import { useState, useEffect, useCallback, Suspense, FormEvent } from "react";
import { Link } from "./nextShim";
import { useRouter, useSearchParams } from "./nextShim";
import {
  AppointmentItem,
  ClinicAccount,
  DEFAULT_PROFILE_SETTINGS,
  MedicineItem,
  PatientRecord,
  PrescriptionRecord,
  QueueStatus,
  TOKEN_KEY,
  clearBrowserSession,
  getActiveClinicAccount,
  loadClinicList,
  loadClinicProfile,
  saveClinicList,
  saveClinicProfile,
  seedDemoClinicDataIfNeeded,
} from "./opdData";

type NavSection =
  | "overview"
  | "appointments"
  | "patients"
  | "prescriptions"
  | "profile";

const COMMON_INDIAN_MEDICINES = [
  "Tab. Paracetamol 650mg",
  "Tab. Pantoprazole 40mg",
  "Tab. Azithromycin 500mg",
  "Cap. Amoxicillin 500mg",
  "Tab. Cetirizine 10mg",
  "Tab. Aceclofenac + Paracetamol",
];

const STATUS_STYLE: Record<QueueStatus, string> = {
  Waiting: "bg-amber-50 text-amber-800 border-amber-200",
  "In Consultation": "bg-sky-50 text-sky-800 border-sky-200",
  Completed: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "CU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatDate(iso?: string) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function ClinicDashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [account, setAccount] = useState<ClinicAccount | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const tabParam = searchParams.get("tab");
  const activeNav: NavSection =
    tabParam === "appointments" ||
    tabParam === "patients" ||
    tabParam === "prescriptions" ||
    tabParam === "profile"
      ? tabParam
      : "overview";

  const setActiveNav = (next: NavSection) => {
    router.push(next === "overview" ? "/dashboard" : `/dashboard?tab=${next}`);
  };

  // Interactive OPD Queue, Patients & Prescriptions state (strictly per-clinic)
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [prescriptions, setPrescriptions] = useState<PrescriptionRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<"All" | QueueStatus>("All");

  // Step 1: New OPD Patient Intake Modal state
  const [newAptOpen, setNewAptOpen] = useState(false);
  const [newPatientName, setNewPatientName] = useState("");
  const [newAgeGender, setNewAgeGender] = useState("");
  const [newPatientPhone, setNewPatientPhone] = useState("");
  const [newPatientVitals, setNewPatientVitals] = useState("");
  const [newPatientFee, setNewPatientFee] = useState("₹300");
  const [newVisitType, setNewVisitType] = useState("New OPD Visit");
  const [newNotes, setNewNotes] = useState("");

  // Step 2: Doctor Consultation & Medicines Rx Modal state
  const [consultTarget, setConsultTarget] = useState<AppointmentItem | null>(null);
  const [consultVitals, setConsultVitals] = useState("");
  const [consultDiagnosis, setConsultDiagnosis] = useState("");
  const [consultLabOrder, setConsultLabOrder] = useState("");
  const [consultAdvice, setConsultAdvice] = useState("");
  const [consultFollowUp, setConsultFollowUp] = useState("After 5 days");
  const [consultMedicines, setConsultMedicines] = useState<MedicineItem[]>([]);

  // Step 3: View / Print Prescription Slip Modal state
  const [viewRxTarget, setViewRxTarget] = useState<PrescriptionRecord | null>(null);

  // Demo 1 Clinic Profile UI state (strictly per-clinic)
  const [clinicAddress, setClinicAddress] = useState(
    DEFAULT_PROFILE_SETTINGS.address
  );
  const [regYear, setRegYear] = useState(DEFAULT_PROFILE_SETTINGS.regYear);
  const [morningOpd, setMorningOpd] = useState(
    DEFAULT_PROFILE_SETTINGS.morningOpd
  );
  const [eveningOpd, setEveningOpd] = useState(
    DEFAULT_PROFILE_SETTINGS.eveningOpd
  );
  const [services, setServices] = useState<string[]>(
    DEFAULT_PROFILE_SETTINGS.services
  );
  const [newServiceInput, setNewServiceInput] = useState("");
  const [editingContact, setEditingContact] = useState(false);
  const [editingTimings, setEditingTimings] = useState(false);
  const [addingService, setAddingService] = useState(false);

  const signOut = useCallback(() => {
    clearBrowserSession();
    router.replace("/login");
  }, [router]);

  useEffect(() => {
    const token = sessionStorage.getItem(TOKEN_KEY);
    const cached = getActiveClinicAccount();

    if (!token || !cached) {
      router.replace("/login");
      return;
    }

    seedDemoClinicDataIfNeeded(cached.id);
    setAccount(cached);
    setAppointments(loadClinicList<AppointmentItem>(cached.id, "appointments"));
    setPatients(loadClinicList<PatientRecord>(cached.id, "patients"));
    setPrescriptions(
      loadClinicList<PrescriptionRecord>(cached.id, "prescriptions")
    );
    const prof = loadClinicProfile(cached.id);
    setClinicAddress(prof.address);
    setRegYear(
      prof.regYear || new Date(cached.created_at).getFullYear().toString()
    );
    setMorningOpd(prof.morningOpd);
    setEveningOpd(prof.eveningOpd);
    setServices(prof.services);
    setLoadingAuth(false);
  }, [router]);

  const handleQueueStatusChange = (id: string, nextStatus: QueueStatus) => {
    if (!account) return;
    setAppointments((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      );
      saveClinicList(account.id, "appointments", next);
      return next;
    });
  };

  const persistProfileSettings = (
    overrides?: Partial<{
      address: string;
      regYear: string;
      morningOpd: string;
      eveningOpd: string;
      services: string[];
    }>
  ) => {
    if (!account) return;
    saveClinicProfile(account.id, {
      address: overrides?.address ?? clinicAddress,
      regYear: overrides?.regYear ?? regYear,
      morningOpd: overrides?.morningOpd ?? morningOpd,
      eveningOpd: overrides?.eveningOpd ?? eveningOpd,
      services: overrides?.services ?? services,
    });
  };

  const openConsultModal = (apt: AppointmentItem) => {
    // Move Waiting patient to In Consultation when doctor starts
    if (apt.status === "Waiting") {
      handleQueueStatusChange(apt.id, "In Consultation");
    }
    setConsultTarget(apt);
    setConsultVitals(apt.vitals || "BP 120/80 • Temp 98.6°F");
    setConsultDiagnosis("");
    setConsultLabOrder("");
    setConsultAdvice("Drink plenty of water & take adequate rest.");
    setConsultFollowUp("After 5 days");
    setConsultMedicines([
      {
        id: `med-${crypto.randomUUID()}`,
        name: "",
        dosage: "1-0-1",
        timing: "After Food",
        duration: "3 Days",
      },
    ]);
  };

  const handleAddMedicineRow = (presetName = "") => {
    setConsultMedicines((prev) => [
      ...prev,
      {
        id: `med-${Date.now()}-${prev.length}`,
        name: presetName,
        dosage: "1-0-1",
        timing: "After Food",
        duration: "3 Days",
      },
    ]);
  };

  const handleUpdateMedicine = (
    id: string,
    field: keyof Omit<MedicineItem, "id">,
    value: string
  ) => {
    setConsultMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const handleRemoveMedicine = (id: string) => {
    setConsultMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  const handleSaveConsultation = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consultTarget || !account) return;

    const validMeds = consultMedicines.filter((m) => m.name.trim());
    const nowTime = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    const rxId = `rx-${crypto.randomUUID()}`;
    const rxNumber = `RX-${8842 + prescriptions.length}`;

    const newRx: PrescriptionRecord = {
      id: rxId,
      clinicId: account.id,
      rxNumber,
      patientName: consultTarget.patientName,
      ageGender: consultTarget.ageGender,
      vitals: consultVitals.trim() || consultTarget.vitals,
      diagnosis: consultDiagnosis.trim() || consultTarget.notes,
      medicines: validMeds,
      labOrder: consultLabOrder.trim() || "None",
      advice: consultAdvice.trim(),
      followUp: consultFollowUp.trim(),
      issuedAt: `Today, ${nowTime}`,
    };

    setPrescriptions((prev) => {
      const next = [newRx, ...prev];
      saveClinicList(account.id, "prescriptions", next);
      return next;
    });

    setAppointments((prev) => {
      const next = prev.map((apt) =>
        apt.id === consultTarget.id
          ? {
              ...apt,
              status: "Completed" as QueueStatus,
              vitals: consultVitals.trim() || apt.vitals,
              notes: consultDiagnosis.trim() || apt.notes,
              rxId,
            }
          : apt
      );
      saveClinicList(account.id, "appointments", next);
      return next;
    });

    setPatients((prev) => {
      const next = prev.map((p) =>
        p.name.toLowerCase() === consultTarget.patientName.toLowerCase()
          ? {
              ...p,
              vitals: consultVitals.trim() || p.vitals,
              condition: consultDiagnosis.trim() || p.condition,
              lastVisit: `Today, ${nowTime}`,
            }
          : p
      );
      saveClinicList(account.id, "patients", next);
      return next;
    });

    setConsultTarget(null);
    setViewRxTarget(newRx);
  };

  const handleAddAppointment = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newPatientName.trim() || !account) return;

    const nextNum = 101 + appointments.length;
    const nowTime = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    const trimmedName = newPatientName.trim();
    const trimmedAgeGender = newAgeGender.trim() || "Adult";
    const trimmedPhone = newPatientPhone.trim() || "Not provided";
    const trimmedVitals = newPatientVitals.trim() || "Pending check";

    const created: AppointmentItem = {
      id: `apt-${crypto.randomUUID()}`,
      clinicId: account.id,
      tokenNo: `OPD-${nextNum}`,
      patientName: trimmedName,
      ageGender: trimmedAgeGender,
      phone: trimmedPhone,
      vitals: trimmedVitals,
      fee: newPatientFee.trim() || "₹300",
      visitType: newVisitType,
      timeSlot: nowTime,
      status: "Waiting",
      notes: newNotes.trim() || "Walk-in clinical registration.",
    };

    setAppointments((prev) => {
      const next = [created, ...prev];
      saveClinicList(account.id, "appointments", next);
      return next;
    });

    // Also register patient in Patients Directory if not already present
    setPatients((prev) => {
      const exists = prev.some(
        (p) => p.name.toLowerCase() === trimmedName.toLowerCase()
      );
      if (exists) return prev;
      const newPat: PatientRecord = {
        id: `pat-${crypto.randomUUID()}`,
        clinicId: account.id,
        uhid: `CC-2026-0${420 + prev.length}`,
        name: trimmedName,
        ageGender: trimmedAgeGender,
        phone: trimmedPhone,
        lastVisit: `Today, ${nowTime}`,
        vitals: trimmedVitals,
        condition: newNotes.trim() || "OPD Consultation",
      };
      const next = [newPat, ...prev];
      saveClinicList(account.id, "patients", next);
      return next;
    });

    setNewPatientName("");
    setNewAgeGender("");
    setNewPatientPhone("");
    setNewPatientVitals("");
    setNewPatientFee("₹300");
    setNewVisitType("New OPD Visit");
    setNewNotes("");
    setNewAptOpen(false);
    setActiveNav("appointments");
  };

  if (loadingAuth || !account) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
        <div className="flex items-center gap-3 text-sm font-medium">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-rose-600 border-t-transparent" />
          Loading your clinical workspace...
        </div>
      </main>
    );
  }

  const waitingCount = appointments.filter((a) => a.status === "Waiting").length;
  const inConsultCount = appointments.filter(
    (a) => a.status === "In Consultation"
  ).length;
  const completedCount = appointments.filter(
    (a) => a.status === "Completed"
  ).length;

  const filteredAppointments = appointments.filter((a) => {
    if (statusFilter !== "All" && a.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return (
        a.patientName.toLowerCase().includes(q) ||
        a.tokenNo.toLowerCase().includes(q) ||
        a.visitType.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const filteredPatients = patients.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.uhid.toLowerCase().includes(q) ||
      p.condition.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Search bar for Patients / Queue */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search patients, UHID, or OPD tokens..."
          className="w-full sm:w-80 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600/20"
        />
      </div>
          {/* OVERVIEW SECTION */}
          {activeNav === "overview" && (
            <>
              {/* Welcome Banner */}
              <section className="rounded-2xl bg-gradient-to-r from-rose-700 via-rose-600 to-emerald-600 p-6 text-white shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-rose-50">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      Active Staff Session
                    </span>
                    <h2 className="text-2xl font-bold tracking-tight">
                      Welcome back, {account.full_name}
                    </h2>
                    <p className="text-sm text-rose-100">
                      You have{" "}
                      <span className="font-semibold text-white">
                        {waitingCount} patients waiting
                      </span>{" "}
                      and{" "}
                      <span className="font-semibold text-white">
                        {inConsultCount} in consultation
                      </span>{" "}
                      today.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveNav("appointments")}
                      className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-rose-800 shadow-xs hover:bg-rose-50 transition cursor-pointer"
                    >
                      Open OPD Queue
                    </button>
                    <Link
                      href="/dashboard/follow-up"
                      className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition"
                    >
                      Follow-up Patient
                    </Link>
                    <Link
                      href="/dashboard/new-appointment"
                      className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition"
                    >
                      Add Walk-in Patient
                    </Link>
                  </div>
                </div>
              </section>

              {/* KPI Cards */}
              <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Total OPD Today
                  </p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {appointments.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Scheduled &amp; walk-in visits
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-5 shadow-2xs">
                  <p className="text-xs font-medium uppercase tracking-wider text-amber-800">
                    Patients Waiting
                  </p>
                  <p className="mt-2 text-3xl font-bold text-amber-900">
                    {waitingCount}
                  </p>
                  <p className="mt-1 text-xs text-amber-700">
                    Ready for consultation
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-200/80 bg-sky-50/40 p-5 shadow-2xs">
                  <p className="text-xs font-medium uppercase tracking-wider text-sky-800">
                    In Consultation
                  </p>
                  <p className="mt-2 text-3xl font-bold text-sky-900">
                    {inConsultCount}
                  </p>
                  <p className="mt-1 text-xs text-sky-700">
                    Currently being seen
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-5 shadow-2xs">
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-800">
                    Completed Today
                  </p>
                  <p className="mt-2 text-3xl font-bold text-emerald-900">
                    {completedCount}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    e-Rx &amp; notes finalized
                  </p>
                </div>
              </section>

              {/* Queue Preview + Quick Actions */}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <section className="xl:col-span-2 rounded-2xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
                  <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Today&apos;s OPD Queue
                      </h3>
                      <p className="text-xs text-slate-500">
                        Update patient consultation status in real time
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav("appointments")}
                      className="text-xs font-semibold text-rose-700 hover:underline cursor-pointer"
                    >
                      View all &rarr;
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {appointments.slice(0, 4).map((apt) => (
                      <div
                        key={apt.id}
                        className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/70"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                              {apt.tokenNo}
                            </span>
                            <span className="font-semibold text-slate-900">
                              {apt.patientName}
                            </span>
                            <span className="text-xs text-slate-500">
                              ({apt.ageGender})
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">
                            {apt.timeSlot} &bull; {apt.visitType} &bull;{" "}
                            {apt.notes}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                              STATUS_STYLE[apt.status]
                            }`}
                          >
                            {apt.status}
                          </span>
                          {(apt.status === "Waiting" || apt.status === "In Consultation") && (
                            <Link
                              href={`/dashboard/consult?id=${apt.id}`}
                              className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                            >
                              Consult &amp; Rx
                            </Link>
                          )}
                          {apt.status === "Completed" && apt.rxId && (
                            <button
                              type="button"
                              onClick={() => {
                                const found = prescriptions.find(
                                  (r) => r.id === apt.rxId
                                );
                                if (found) setViewRxTarget(found);
                              }}
                              className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
                            >
                              View Rx
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
                    <h3 className="text-base font-bold text-slate-900">
                      Quick Actions
                    </h3>
                    <div className="grid grid-cols-1 gap-2.5">
                      <Link
                        href="/dashboard/new-appointment"
                        className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-800 hover:border-rose-300 hover:bg-rose-50/50 transition"
                      >
                        <span>Register Walk-in Patient</span>
                        <span className="text-rose-700">+</span>
                      </Link>
                      <Link
                        href="/dashboard/follow-up"
                        className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-800 hover:border-rose-300 hover:bg-rose-50/50 transition"
                      >
                        <span>Existing Patient Follow-up</span>
                        <span className="text-rose-700">&rarr;</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveNav("patients")}
                        className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-800 hover:border-rose-300 hover:bg-rose-50/50 transition cursor-pointer"
                      >
                        <span>Browse Patient Records</span>
                        <span className="text-rose-700">&rarr;</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveNav("prescriptions")}
                        className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-slate-800 hover:border-rose-300 hover:bg-rose-50/50 transition cursor-pointer"
                      >
                        <span>Recent e-Prescriptions</span>
                        <span className="text-rose-700">&rarr;</span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Credential Summary
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {account.full_name}
                    </p>
                    <p className="text-xs text-slate-600">
                      License ID:{" "}
                      <span className="font-mono font-medium text-slate-800">
                        {account.license_id || "Not provided"}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveNav("profile")}
                      className="pt-1 text-xs font-semibold text-rose-700 hover:underline cursor-pointer"
                    >
                      View full clinic profile &rarr;
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}

          {/* APPOINTMENTS / OPD QUEUE SECTION */}
          {activeNav === "appointments" && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="flex flex-wrap items-center gap-2">
                  {(["All", "Waiting", "In Consultation", "Completed"] as const).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setStatusFilter(tab)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          statusFilter === tab
                            ? "bg-rose-600 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                        }`}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>
                <Link
                  href="/dashboard/new-appointment"
                  className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  + Add Walk-in
                </Link>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-5 py-3.5">Token</th>
                        <th className="px-5 py-3.5">Patient</th>
                        <th className="px-5 py-3.5">Visit Type</th>
                        <th className="px-5 py-3.5">Time</th>
                        <th className="px-5 py-3.5">Clinical Notes</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredAppointments.map((apt) => (
                        <tr key={apt.id} className="hover:bg-slate-50/70">
                          <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-700">
                            {apt.tokenNo}
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-semibold text-slate-900">
                              {apt.patientName}
                            </p>
                            <p className="text-xs text-slate-500">
                              {apt.ageGender}
                            </p>
                          </td>
                          <td className="px-5 py-4 text-xs text-slate-700">
                            <p className="font-medium">{apt.visitType}</p>
                            {apt.vitals && (
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                {apt.vitals}
                              </p>
                            )}
                          </td>
                          <td className="px-5 py-4 text-xs text-slate-600 whitespace-nowrap">
                            <p>{apt.timeSlot}</p>
                            {apt.fee && (
                              <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">
                                Fee: {apt.fee}
                              </p>
                            )}
                          </td>
                          <td className="px-5 py-4 text-xs text-slate-600 max-w-xs">
                            {apt.notes}
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap">
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                STATUS_STYLE[apt.status]
                              }`}
                            >
                              {apt.status}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              {apt.status !== "Completed" ? (
                                <Link
                                  href={`/dashboard/consult?id=${apt.id}`}
                                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                                >
                                  Consult &amp; Write Rx
                                </Link>
                              ) : (
                                apt.rxId && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const found = prescriptions.find(
                                        (r) => r.id === apt.rxId
                                      );
                                      if (found) setViewRxTarget(found);
                                    }}
                                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
                                  >
                                    View / Print Rx
                                  </button>
                                )
                              )}
                              <select
                                aria-label={`Change status for ${apt.patientName}`}
                                value={apt.status}
                                onChange={(e) =>
                                  handleQueueStatusChange(
                                    apt.id,
                                    e.target.value as QueueStatus
                                  )
                                }
                                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 focus:border-rose-600 focus:outline-none"
                              >
                                <option value="Waiting">Waiting</option>
                                <option value="In Consultation">
                                  In Consultation
                                </option>
                                <option value="Completed">Completed</option>
                              </select>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* PATIENTS DIRECTORY SECTION */}
          {activeNav === "patients" && (
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <div className="border-b border-slate-100 px-5 py-4">
                <h2 className="text-base font-bold text-slate-900">
                  Registered Patients
                </h2>
                <p className="text-xs text-slate-500">
                  Quick access to patient UHID, recent vitals, and primary condition
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5">UHID</th>
                      <th className="px-5 py-3.5">Patient Name</th>
                      <th className="px-5 py-3.5">Phone</th>
                      <th className="px-5 py-3.5">Latest Vitals</th>
                      <th className="px-5 py-3.5">Condition</th>
                      <th className="px-5 py-3.5">Last Visit</th>
                      <th className="px-5 py-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredPatients.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="px-5 py-4 font-mono text-xs font-semibold text-rose-700">
                          {p.uhid}
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-900">{p.name}</p>
                          <p className="text-xs text-slate-500">{p.ageGender}</p>
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-700 whitespace-nowrap">
                          {p.phone}
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-600">
                          {p.vitals}
                        </td>
                        <td className="px-5 py-4">
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-800">
                            {p.condition}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-500 whitespace-nowrap">
                          {p.lastVisit}
                        </td>
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <Link
                              href={`/dashboard/patient-history?patientId=${p.id}`}
                              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                            >
                              Past Rx (By Date)
                            </Link>
                            <Link
                              href={`/dashboard/follow-up?patientId=${p.id}`}
                              className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 transition"
                            >
                              Book Follow-up
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* PRESCRIPTIONS SECTION */}
          {activeNav === "prescriptions" && (
            <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {prescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-rose-50 border border-rose-200/80 px-2.5 py-0.5 font-mono text-xs font-semibold text-rose-800">
                        {rx.rxNumber}
                      </span>
                      <span className="text-xs text-slate-400">{rx.issuedAt}</span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {rx.patientName}
                      </h3>
                      <p className="text-xs font-medium text-slate-600">
                        {rx.diagnosis}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3 space-y-1.5 text-xs">
                      <p className="font-semibold text-slate-900">
                        Medicines ({rx.medicines.length}):
                      </p>
                      <ul className="space-y-1 text-slate-700">
                        {rx.medicines.map((m) => (
                          <li key={m.id} className="flex justify-between gap-2">
                            <span className="font-medium truncate">{m.name}</span>
                            <span className="shrink-0 font-mono text-[11px] text-rose-700">
                              {m.dosage} &bull; {m.duration}
                            </span>
                          </li>
                        ))}
                      </ul>
                      {rx.labOrder && rx.labOrder !== "None" && (
                        <p className="pt-1 border-t border-slate-200/70 text-slate-600">
                          <span className="font-semibold text-slate-900">
                            Labs:{" "}
                          </span>
                          {rx.labOrder}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewRxTarget(rx)}
                    className="w-full rounded-xl border border-rose-200 bg-rose-50/70 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 transition cursor-pointer"
                  >
                    View &amp; Print Rx Slip
                  </button>
                </div>
              ))}
            </section>
          )}

          {/* PROFILE SECTION (Demo 1: Classic Split-Card & Credential View) */}
          {activeNav === "profile" && (
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Left Column: Clinic Identity + Registration & License */}
              <div className="space-y-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xs space-y-4">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-600 to-emerald-600 text-2xl font-bold text-white shadow-sm">
                    {getInitials(account.full_name)}
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-lg font-bold text-slate-900">
                      {account.full_name}
                    </h2>
                    <p className="text-xs font-medium text-slate-500">
                      {account.clinic_type || "General Clinical Practice"}
                    </p>
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Verified &amp; Active
                    </span>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (editingContact) {
                          persistProfileSettings();
                        }
                        setEditingContact((prev) => !prev);
                      }}
                      className="w-full rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-rose-700 transition cursor-pointer"
                    >
                      {editingContact ? "Save Clinic Info" : "Edit Clinic Info"}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3 text-xs">
                  <p className="font-bold uppercase tracking-wider text-slate-500">
                    Registration &amp; License
                  </p>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500">License ID</span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono font-semibold text-slate-800">
                      {account.license_id || "Not provided"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500">Reg. Year</span>
                    {editingContact ? (
                      <input
                        type="text"
                        value={regYear}
                        onChange={(e) => setRegYear(e.target.value)}
                        className="w-20 rounded-md border border-slate-300 px-2 py-0.5 text-right text-xs font-semibold text-slate-900 focus:border-rose-600 focus:outline-none"
                      />
                    ) : (
                      <span className="font-semibold text-slate-900">{regYear}</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Member Since</span>
                    <span className="font-semibold text-slate-900">
                      {formatDate(account.created_at)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact & Address + OPD Timings & Services */}
              <div className="lg:col-span-2 space-y-5">
                {/* Contact & Address Details */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Contact &amp; Address Details
                      </h3>
                      <p className="text-xs text-slate-500">
                        Primary communication channels and clinic location
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (editingContact) {
                          persistProfileSettings();
                        }
                        setEditingContact((prev) => !prev);
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                    >
                      {editingContact ? "Save" : "Edit"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                        Work Email
                      </p>
                      <p className="mt-1 font-semibold text-slate-900 break-all">
                        {account.email}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                        Phone Number
                      </p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {account.phone}
                      </p>
                    </div>
                    <div className="sm:col-span-2 rounded-xl bg-slate-50 p-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                        Clinic Address
                      </p>
                      {editingContact ? (
                        <input
                          type="text"
                          value={clinicAddress}
                          onChange={(e) => setClinicAddress(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-rose-600 focus:outline-none"
                        />
                      ) : (
                        <p className="mt-1 font-semibold text-slate-900">
                          {clinicAddress || "Not set — click Edit to add clinic address"}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* OPD Timings & Services */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        OPD Timings &amp; Services
                      </h3>
                      <p className="text-xs text-slate-500">
                        Consultation hours and clinical services offered
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (editingTimings) {
                          persistProfileSettings();
                        }
                        setEditingTimings((prev) => !prev);
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                    >
                      {editingTimings ? "Save Timings" : "Manage Timings"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-rose-700">
                        Morning OPD
                      </p>
                      {editingTimings ? (
                        <input
                          type="text"
                          value={morningOpd}
                          onChange={(e) => setMorningOpd(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-rose-600 focus:outline-none"
                        />
                      ) : (
                        <p className="text-sm font-semibold text-slate-900">
                          {morningOpd}
                        </p>
                      )}
                    </div>
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-rose-700">
                        Evening OPD
                      </p>
                      {editingTimings ? (
                        <input
                          type="text"
                          value={eveningOpd}
                          onChange={(e) => setEveningOpd(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-rose-600 focus:outline-none"
                        />
                      ) : (
                        <p className="text-sm font-semibold text-slate-900">
                          {eveningOpd}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Services Offered
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {services.map((service) => (
                        <span
                          key={service}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800"
                        >
                          {service}
                          <button
                            type="button"
                            aria-label={`Remove ${service}`}
                            onClick={() =>
                              setServices((prev) => {
                                const next = prev.filter(
                                  (item) => item !== service
                                );
                                persistProfileSettings({ services: next });
                                return next;
                              })
                            }
                            className="text-rose-600 hover:text-rose-900 cursor-pointer"
                          >
                            &times;
                          </button>
                        </span>
                      ))}

                      {addingService ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const trimmed = newServiceInput.trim();
                            if (trimmed && !services.includes(trimmed)) {
                              setServices((prev) => {
                                const next = [...prev, trimmed];
                                persistProfileSettings({ services: next });
                                return next;
                              });
                            }
                            setNewServiceInput("");
                            setAddingService(false);
                          }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <input
                            type="text"
                            autoFocus
                            value={newServiceInput}
                            onChange={(e) => setNewServiceInput(e.target.value)}
                            placeholder="Service name..."
                            className="w-36 rounded-lg border border-slate-300 px-2.5 py-1 text-xs focus:border-rose-600 focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                          >
                            Add
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setNewServiceInput("");
                              setAddingService(false);
                            }}
                            className="rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </form>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setAddingService(true)}
                          className="rounded-lg border border-dashed border-slate-300 px-3 py-1 text-xs font-semibold text-slate-600 hover:border-rose-400 hover:text-rose-700 transition cursor-pointer"
                        >
                          + Add Service
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
      {/* Step 1: New OPD Patient Intake Modal */}
      {newAptOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-apt-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 id="new-apt-title" className="text-lg font-bold text-slate-900">
                  OPD Patient Registration
                </h2>
                <p className="text-xs text-slate-500">
                  Step 1: Enter patient details &amp; vitals to generate OPD token
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNewAptOpen(false)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleAddAppointment} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Patient Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newPatientName}
                    onChange={(e) => setNewPatientName(e.target.value)}
                    placeholder="e.g. Aarav Joshi"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={newPatientPhone}
                    onChange={(e) => setNewPatientPhone(e.target.value)}
                    placeholder="6355048196"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Age &amp; Gender
                  </label>
                  <input
                    type="text"
                    value={newAgeGender}
                    onChange={(e) => setNewAgeGender(e.target.value)}
                    placeholder="e.g. 32y • M"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Visit Type
                  </label>
                  <select
                    value={newVisitType}
                    onChange={(e) => setNewVisitType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  >
                    <option value="New OPD Visit">New OPD Visit</option>
                    <option value="Follow-up Consultation">
                      Follow-up Consultation
                    </option>
                    <option value="Lab Report Review">Lab Report Review</option>
                    <option value="Emergency / Urgent">
                      Emergency / Urgent
                    </option>
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    OPD Fee (₹)
                  </label>
                  <input
                    type="text"
                    value={newPatientFee}
                    onChange={(e) => setNewPatientFee(e.target.value)}
                    placeholder="₹300"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Initial Vitals (BP / Temp / Pulse / Weight)
                </label>
                <input
                  type="text"
                  value={newPatientVitals}
                  onChange={(e) => setNewPatientVitals(e.target.value)}
                  placeholder="e.g. BP 120/80 • Temp 99.4°F • Wt 68 kg"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Chief Complaint / Symptoms
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Fever, cough, body ache since 2 days..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewAptOpen(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                >
                  Generate Token &amp; Add to Queue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Step 2: Doctor Consultation & Medicines Rx Modal */}
      {consultTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consult-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-5 max-h-[92vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 font-mono text-xs font-bold text-rose-800">
                    {consultTarget.tokenNo}
                  </span>
                  <h2
                    id="consult-modal-title"
                    className="text-lg font-bold text-slate-900"
                  >
                    OPD Consultation &amp; Prescription — {consultTarget.patientName}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {consultTarget.ageGender} &bull; {consultTarget.visitType} &bull;{" "}
                  Complaint: {consultTarget.notes}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConsultTarget(null)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSaveConsultation} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Updated Vitals
                  </label>
                  <input
                    type="text"
                    value={consultVitals}
                    onChange={(e) => setConsultVitals(e.target.value)}
                    placeholder="BP 120/80 • Temp 98.6°F • SpO2 99%"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Diagnosis / Clinical Impression *
                  </label>
                  <input
                    type="text"
                    required
                    value={consultDiagnosis}
                    onChange={(e) => setConsultDiagnosis(e.target.value)}
                    placeholder="e.g. Acute Viral Fever / URTI"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Medicines Section */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Rx — Prescribed Medicines
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Add medicines, dosage (1-0-1), meal timing, and duration
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddMedicineRow("")}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                  >
                    + Add Medicine
                  </button>
                </div>

                {/* Quick-pick common Indian medicines */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-500 mr-1">
                    Quick Add:
                  </span>
                  {COMMON_INDIAN_MEDICINES.map((medName) => (
                    <button
                      key={medName}
                      type="button"
                      onClick={() => handleAddMedicineRow(medName)}
                      className="rounded-md border border-rose-200 bg-white px-2 py-0.5 text-[11px] font-medium text-rose-800 hover:bg-rose-50 cursor-pointer"
                    >
                      + {medName}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {consultMedicines.map((med, idx) => (
                    <div
                      key={med.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-xl border border-slate-200 bg-white p-2.5"
                    >
                      <div className="sm:col-span-5">
                        <input
                          type="text"
                          value={med.name}
                          onChange={(e) =>
                            handleUpdateMedicine(med.id, "name", e.target.value)
                          }
                          placeholder={`Medicine #${idx + 1} (e.g. Tab. Paracetamol 650mg)`}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium focus:border-rose-600 focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <select
                          aria-label="Dosage"
                          value={med.dosage}
                          onChange={(e) =>
                            handleUpdateMedicine(med.id, "dosage", e.target.value)
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs focus:border-rose-600 focus:outline-none"
                        >
                          <option value="1-0-1">1-0-1 (M-N)</option>
                          <option value="1-1-1">1-1-1 (TDS)</option>
                          <option value="1-0-0">1-0-0 (OD Morn)</option>
                          <option value="0-0-1">0-0-1 (OD Night)</option>
                          <option value="SOS">SOS (As needed)</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <select
                          aria-label="Meal Timing"
                          value={med.timing}
                          onChange={(e) =>
                            handleUpdateMedicine(med.id, "timing", e.target.value)
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs focus:border-rose-600 focus:outline-none"
                        >
                          <option value="After Food">After Food</option>
                          <option value="Before Food">Before Food</option>
                          <option value="Empty Stomach">Empty Stomach</option>
                          <option value="With Warm Water">With Water</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          value={med.duration}
                          onChange={(e) =>
                            handleUpdateMedicine(med.id, "duration", e.target.value)
                          }
                          placeholder="5 Days"
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs focus:border-rose-600 focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-1 text-right">
                        {consultMedicines.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveMedicine(med.id)}
                            aria-label="Remove medicine"
                            className="rounded-md px-2 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            &times;
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Lab Tests (Optional)
                  </label>
                  <input
                    type="text"
                    value={consultLabOrder}
                    onChange={(e) => setConsultLabOrder(e.target.value)}
                    placeholder="e.g. CBC, Urine R/M"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Doctor Advice
                  </label>
                  <input
                    type="text"
                    value={consultAdvice}
                    onChange={(e) => setConsultAdvice(e.target.value)}
                    placeholder="Rest, hydration..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Next Follow-up
                  </label>
                  <input
                    type="text"
                    value={consultFollowUp}
                    onChange={(e) => setConsultFollowUp(e.target.value)}
                    placeholder="After 5 days"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-rose-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setConsultTarget(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  Save Rx &amp; Complete OPD
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Step 3: View / Print Indian Clinic Prescription Slip Modal */}
      {viewRxTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rx-slip-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-5 max-h-[92vh] overflow-y-auto">
            {/* Clinic Letterhead */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b-2 border-rose-600 pb-4">
              <div>
                <h2 id="rx-slip-title" className="text-xl font-bold text-rose-800">
                  {account.full_name}
                </h2>
                <p className="text-xs font-semibold text-slate-600">
                  {account.clinic_type || "General Clinical Practice"}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{clinicAddress}</p>
              </div>
              <div className="text-left sm:text-right text-xs text-slate-600 space-y-0.5">
                <p className="font-mono font-bold text-rose-800">
                  {viewRxTarget.rxNumber}
                </p>
                <p>Reg: {account.license_id || "Verified Clinic"}</p>
                <p>Ph: {account.phone}</p>
                <p className="text-slate-400">{viewRxTarget.issuedAt}</p>
              </div>
            </div>

            {/* Patient & Diagnosis Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
              <div>
                <p className="text-slate-500">Patient Name</p>
                <p className="font-bold text-sm text-slate-900">
                  {viewRxTarget.patientName}{" "}
                  {viewRxTarget.ageGender ? (
                    <span className="font-normal text-xs text-slate-500">
                      ({viewRxTarget.ageGender})
                    </span>
                  ) : null}
                </p>
                {viewRxTarget.vitals && (
                  <p className="text-slate-600 mt-0.5">
                    Vitals: {viewRxTarget.vitals}
                  </p>
                )}
              </div>
              <div>
                <p className="text-slate-500">Diagnosis</p>
                <p className="font-semibold text-slate-900">
                  {viewRxTarget.diagnosis}
                </p>
                {viewRxTarget.labOrder && viewRxTarget.labOrder !== "None" && (
                  <p className="text-slate-600 mt-0.5">
                    Lab Tests: {viewRxTarget.labOrder}
                  </p>
                )}
              </div>
            </div>

            {/* Medicines Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                <thead className="bg-slate-50 font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-3.5 py-2.5">#</th>
                    <th className="px-3.5 py-2.5">Medicine</th>
                    <th className="px-3.5 py-2.5">Dosage</th>
                    <th className="px-3.5 py-2.5">Timing</th>
                    <th className="px-3.5 py-2.5">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {viewRxTarget.medicines.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3.5 py-4 text-center text-slate-400"
                      >
                        No medicines added to this prescription.
                      </td>
                    </tr>
                  ) : (
                    viewRxTarget.medicines.map((m, i) => (
                      <tr key={m.id}>
                        <td className="px-3.5 py-2.5 text-slate-500">{i + 1}</td>
                        <td className="px-3.5 py-2.5 font-semibold text-slate-900">
                          {m.name}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono font-semibold text-rose-700">
                          {m.dosage}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-700">
                          {m.timing}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-700">
                          {m.duration}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {(viewRxTarget.advice || viewRxTarget.followUp) && (
              <div className="flex flex-col sm:flex-row sm:justify-between gap-2 text-xs text-slate-700 border-t border-slate-100 pt-3">
                {viewRxTarget.advice && (
                  <p>
                    <span className="font-semibold text-slate-900">Advice: </span>
                    {viewRxTarget.advice}
                  </p>
                )}
                {viewRxTarget.followUp && (
                  <p>
                    <span className="font-semibold text-slate-900">
                      Follow-up:{" "}
                    </span>
                    {viewRxTarget.followUp}
                  </p>
                )}
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2 print:hidden">
              <button
                type="button"
                onClick={() => setViewRxTarget(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
              >
                Print Prescription
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ClinicDashboardPage() {
  return (
    <Suspense fallback={<div className="text-sm text-slate-500">Loading...</div>}>
      <ClinicDashboardContent />
    </Suspense>
  );
}


