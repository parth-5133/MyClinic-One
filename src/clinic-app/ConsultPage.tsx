import { useState, useEffect, FormEvent } from "react";
import { Link } from "./nextShim";
import { useRouter } from "./nextShim";
import {
  AppointmentItem,
  ClinicAccount,
  MedicineItem,
  PatientRecord,
  PrescriptionRecord,
  QueueStatus,
  getActiveClinicAccount,
  loadClinicList,
  saveClinicList,
} from "./opdData";

const TOKEN_KEY = "clinic_accounts_token";

const QUICK_DIAGNOSES = [
  "Acute Viral Fever",
  "URTI / Cough & Cold",
  "Acute Pharyngitis",
  "Acute Gastritis / Acidity",
  "Body Ache / Myalgia",
  "Essential Hypertension",
  "Type 2 Diabetes Mellitus",
  "Skin Allergy / Urticaria",
];

const COMMON_MEDICINES = [
  "Tab. Paracetamol 650mg",
  "Tab. Pantoprazole 40mg",
  "Cap. Amoxicillin + Clavulanate 625mg",
  "Tab. Azithromycin 500mg",
  "Tab. Cetirizine 10mg",
  "Tab. Aceclofenac + Paracetamol",
  "Tab. Ondansetron 4mg",
  "Syp. Ambroxol + Terbutaline (10ml)",
];

const DOSAGE_OPTIONS = [
  "1-0-1 (Morning-Night)",
  "1-1-1 (Morning-Afternoon-Night)",
  "1-0-0 (Morning)",
  "0-1-0 (Afternoon)",
  "0-0-1 (Night)",
  "1-1-0 (Morning-Afternoon)",
  "SOS (As Needed)",
];

const TIMING_OPTIONS = [
  "After Food",
  "Before Food",
  "Empty Stomach",
  "At Bedtime",
  "With Warm Water",
];

const DURATION_OPTIONS = [
  "3 Days",
  "5 Days",
  "7 Days",
  "10 Days",
  "15 Days",
  "30 Days",
];

const LAB_TEST_CHIPS = [
  "CBC",
  "RBS / FBS",
  "Urine R/M",
  "Dengue NS1",
  "Malaria (MP)",
  "Lipid Profile",
  "LFT / KFT",
  "X-Ray Chest",
];

const ADVICE_CHIPS = [
  "Drink warm water",
  "Take proper rest",
  "Avoid oily & spicy food",
  "Steam inhalation twice daily",
  "Low salt & low sugar diet",
];

const FOLLOWUP_OPTIONS = [
  "After 3 Days",
  "After 5 Days",
  "After 7 Days",
  "After 15 Days",
  "After 1 Month",
  "SOS (If symptoms persist)",
];

export default function ConsultAndWriteRxPage() {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [clinicUser, setClinicUser] = useState<ClinicAccount | null>(null);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [prescriptions, setPrescriptions] = useState<PrescriptionRecord[]>([]);
  const [activeApt, setActiveApt] = useState<AppointmentItem | null>(null);

  // Vitals & Clinical Examination
  const [bp, setBp] = useState("");
  const [temp, setTemp] = useState("");
  const [pulse, setPulse] = useState("");
  const [spo2, setSpo2] = useState("");
  const [weight, setWeight] = useState("");
  const [clinicalNotes, setClinicalNotes] = useState("");

  // Diagnosis
  const [diagnosis, setDiagnosis] = useState("");

  // Medicines (Rx)
  const [medicines, setMedicines] = useState<MedicineItem[]>([
    {
      id: "med-init-1",
      name: "",
      dosage: "1-0-1 (Morning-Night)",
      timing: "After Food",
      duration: "3 Days",
    },
  ]);

  // Investigations, Advice & Follow-up
  const [selectedLabs, setSelectedLabs] = useState<string[]>([]);
  const [customLab, setCustomLab] = useState("");
  const [selectedAdvice, setSelectedAdvice] = useState<string[]>([]);
  const [customAdvice, setCustomAdvice] = useState("");
  const [followUp, setFollowUp] = useState("After 5 Days");

  const [savedRx, setSavedRx] = useState<PrescriptionRecord | null>(null);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;

      const token =
        sessionStorage.getItem(TOKEN_KEY);
      const clinic = getActiveClinicAccount();
      if (!token || !clinic) {
        router.replace("/login");
        return;
      }

      setClinicUser(clinic);

      const storedApts = loadClinicList<AppointmentItem>(
        clinic.id,
        "appointments"
      );
      const storedPatients = loadClinicList<PatientRecord>(
        clinic.id,
        "patients"
      );
      const storedRx = loadClinicList<PrescriptionRecord>(
        clinic.id,
        "prescriptions"
      );

      setAppointments(storedApts);
      setPatients(storedPatients);
      setPrescriptions(storedRx);

      const params = new URLSearchParams(window.location.search);
      const aptId = params.get("id");
      const target =
        (aptId ? storedApts.find((a) => a.id === aptId) : null) ||
        storedApts.find((a) => a.status !== "Completed") ||
        storedApts[0] ||
        null;

      if (target) {
        setActiveApt(target);
        if (target.status === "Waiting") {
          const updated = storedApts.map((a) =>
            a.id === target.id
              ? { ...a, status: "In Consultation" as QueueStatus }
              : a
          );
          setAppointments(updated);
          saveClinicList(clinic.id, "appointments", updated);
        }
        // Parse pre-existing vitals if available
        if (target.vitals) {
          const bpMatch = target.vitals.match(/BP\s+([^\s•]+)/i);
          const tempMatch = target.vitals.match(/Temp\s+([^\s•]+)/i);
          const spo2Match = target.vitals.match(/SpO2\s+([^\s•]+)/i);
          if (bpMatch) setBp(bpMatch[1]);
          if (tempMatch) setTemp(tempMatch[1]);
          if (spo2Match) setSpo2(spo2Match[1]);
        }
      }

      setHydrated(true);
    });

    return () => {
      active = false;
    };
  }, [router]);

  const addMedicineRow = (presetName = "") => {
    setMedicines((prev) => {
      // If first row is empty and preset is clicked, fill it instead of adding blank
      if (presetName && prev.length === 1 && !prev[0].name.trim()) {
        return [{ ...prev[0], name: presetName }];
      }
      return [
        ...prev,
        {
          id: `med-${crypto.randomUUID()}`,
          name: presetName,
          dosage: "1-0-1 (Morning-Night)",
          timing: "After Food",
          duration: "3 Days",
        },
      ];
    });
  };

  const updateMedicine = (
    id: string,
    field: keyof Omit<MedicineItem, "id">,
    value: string
  ) => {
    setMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const removeMedicine = (id: string) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  const toggleChip = (
    value: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    setter(
      list.includes(value) ? list.filter((i) => i !== value) : [...list, value]
    );
  };

  const composedVitals = [
    bp.trim() ? `BP ${bp.trim()}` : "",
    temp.trim() ? `Temp ${temp.trim()}` : "",
    pulse.trim() ? `Pulse ${pulse.trim()}` : "",
    spo2.trim() ? `SpO2 ${spo2.trim()}` : "",
    weight.trim() ? `Wt ${weight.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" • ");

  const composedLab = [selectedLabs.join(", "), customLab.trim()]
    .filter(Boolean)
    .join(", ");

  const composedAdvice = [selectedAdvice.join("; "), customAdvice.trim()]
    .filter(Boolean)
    .join("; ");

  const validMedicines = medicines.filter((m) => m.name.trim());

  const handleSaveRx = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeApt || !clinicUser) return;

    const nowTime = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    const rxId = `rx-${crypto.randomUUID()}`;
    const rxNumber = `RX-${8842 + prescriptions.length}`;

    const newRx: PrescriptionRecord = {
      id: rxId,
      clinicId: clinicUser.id,
      rxNumber,
      patientName: activeApt.patientName,
      ageGender: activeApt.ageGender,
      vitals: composedVitals || activeApt.vitals,
      diagnosis: diagnosis.trim() || activeApt.notes,
      medicines: validMedicines,
      labOrder: composedLab || "None",
      advice: composedAdvice || undefined,
      followUp,
      issuedAt: `Today, ${nowTime}`,
    };

    const nextRxList = [newRx, ...prescriptions];
    setPrescriptions(nextRxList);
    saveClinicList(clinicUser.id, "prescriptions", nextRxList);

    const nextApts = appointments.map((apt) =>
      apt.id === activeApt.id
        ? {
            ...apt,
            status: "Completed" as QueueStatus,
            vitals: composedVitals || apt.vitals,
            notes: diagnosis.trim() || apt.notes,
            rxId,
          }
        : apt
    );
    setAppointments(nextApts);
    saveClinicList(clinicUser.id, "appointments", nextApts);

    const nextPatients = patients.map((p) =>
      p.name.toLowerCase() === activeApt.patientName.toLowerCase()
        ? {
            ...p,
            vitals: composedVitals || p.vitals,
            condition: diagnosis.trim() || p.condition,
            lastVisit: `Today, ${nowTime}`,
          }
        : p
    );
    setPatients(nextPatients);
    saveClinicList(clinicUser.id, "patients", nextPatients);

    setSavedRx(newRx);
  };

  const matchedPatient = activeApt
    ? patients.find(
        (p) => p.name.toLowerCase() === activeApt.patientName.toLowerCase()
      ) || null
    : null;

  if (!hydrated) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
        Loading Consultation &amp; Rx Pad...
      </main>
    );
  }

  if (!activeApt) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center space-y-4">
        <p className="text-base font-bold text-slate-900">
          No OPD patient selected
        </p>
        <Link
          href="/dashboard"
          className="rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-rose-700"
        >
          Back to Dashboard
        </Link>
      </main>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-rose-50 border border-rose-200 px-2.5 py-1 font-mono text-xs font-bold text-rose-800">
            {activeApt.tokenNo}
          </span>
          <span className="text-sm font-semibold text-slate-700">
            {activeApt.patientName} ({activeApt.ageGender})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/dashboard/patient-history?name=${encodeURIComponent(activeApt.patientName)}`}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            Past Rx by Date &rarr;
          </Link>
          {savedRx && (
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
            >
              Print Rx Slip
            </button>
          )}
        </div>
      </div>

      {savedRx && (
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900 print:hidden">
            <div>
              <p className="font-bold">
                Prescription {savedRx.rxNumber} saved &amp; OPD marked Completed!
              </p>
              <p className="text-xs text-emerald-800 mt-0.5">
                You can print the prescription slip below or return to the OPD Queue.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
              >
                Print Prescription
              </button>
              <Link
                href="/dashboard?tab=appointments"
                className="rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
              >
                Back to OPD Queue
              </Link>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Left 7 Columns: Clinical & Rx Entry Form */}
          <form
            onSubmit={handleSaveRx}
            className="xl:col-span-7 space-y-5 print:hidden"
          >
            {/* Patient Profile Summary Card */}
            <section className="rounded-2xl border border-rose-200/80 bg-white p-4 shadow-2xs flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900">
                    {activeApt.patientName}
                  </h2>
                  {matchedPatient?.uhid && (
                    <span className="rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-rose-800">
                      {matchedPatient.uhid}
                    </span>
                  )}
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                    {activeApt.ageGender}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Phone:</span>{" "}
                  {activeApt.phone || matchedPatient?.phone || "Not provided"}{" "}
                  &bull;{" "}
                  <span className="font-semibold text-slate-800">Visit:</span>{" "}
                  {activeApt.visitType} &bull;{" "}
                  <span className="font-semibold text-slate-800">
                    Complaint:
                  </span>{" "}
                  {activeApt.notes}
                </p>
              </div>
              <span className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
                In Consultation
              </span>
            </section>

            {/* 1. Vitals & Clinical Findings */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                1. Vitals &amp; Examination
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    BP (mmHg)
                  </label>
                  <input
                    type="text"
                    value={bp}
                    onChange={(e) => setBp(e.target.value)}
                    placeholder="120/80"
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Temp (°F)
                  </label>
                  <input
                    type="text"
                    value={temp}
                    onChange={(e) => setTemp(e.target.value)}
                    placeholder="98.6°F"
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Pulse (/min)
                  </label>
                  <input
                    type="text"
                    value={pulse}
                    onChange={(e) => setPulse(e.target.value)}
                    placeholder="76 bpm"
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    SpO2 (%)
                  </label>
                  <input
                    type="text"
                    value={spo2}
                    onChange={(e) => setSpo2(e.target.value)}
                    placeholder="99%"
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Weight (kg)
                  </label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="65 kg"
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium focus:border-rose-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Clinical Findings / Examination Notes (Optional)
                </label>
                <input
                  type="text"
                  value={clinicalNotes}
                  onChange={(e) => setClinicalNotes(e.target.value)}
                  placeholder="e.g. Throat mild congested, chest clear, no pallor..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-rose-600 focus:outline-none"
                />
              </div>
            </section>

            {/* 2. Diagnosis */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                2. Diagnosis
              </h2>

              <div className="flex flex-wrap gap-1.5">
                {QUICK_DIAGNOSES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDiagnosis(d)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                      diagnosis === d
                        ? "border-rose-600 bg-rose-600 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-rose-300 hover:bg-white"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

              <input
                type="text"
                required
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="Type or select diagnosis above..."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600/20"
              />
            </section>

            {/* 3. Prescribed Medicines (Rx) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    3. Rx — Prescribed Medicines
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Tap common medicines or type custom medicine, dosage &amp; timing
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addMedicineRow("")}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                >
                  + Add Medicine
                </button>
              </div>

              {/* Quick-Add Indian Clinic Medicines */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-slate-500 mr-1">
                  Quick Add:
                </span>
                {COMMON_MEDICINES.map((medName) => (
                  <button
                    key={medName}
                    type="button"
                    onClick={() => addMedicineRow(medName)}
                    className="rounded-md border border-rose-200 bg-rose-50/70 px-2.5 py-1 text-[11px] font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
                  >
                    + {medName}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {medicines.map((med, idx) => (
                  <div
                    key={med.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-400 w-5">
                        {idx + 1}.
                      </span>
                      <input
                        type="text"
                        value={med.name}
                        onChange={(e) =>
                          updateMedicine(med.id, "name", e.target.value)
                        }
                        placeholder="Medicine name (e.g. Tab. Paracetamol 650mg)"
                        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 focus:border-rose-600 focus:outline-none"
                      />
                      {medicines.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeMedicine(med.id)}
                          aria-label="Remove medicine"
                          className="rounded-lg px-2 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          &times;
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pl-7">
                      <select
                        aria-label="Dosage"
                        value={med.dosage}
                        onChange={(e) =>
                          updateMedicine(med.id, "dosage", e.target.value)
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium focus:border-rose-600 focus:outline-none"
                      >
                        {DOSAGE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>

                      <select
                        aria-label="Meal Timing"
                        value={med.timing}
                        onChange={(e) =>
                          updateMedicine(med.id, "timing", e.target.value)
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium focus:border-rose-600 focus:outline-none"
                      >
                        {TIMING_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>

                      <select
                        aria-label="Duration"
                        value={med.duration}
                        onChange={(e) =>
                          updateMedicine(med.id, "duration", e.target.value)
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium focus:border-rose-600 focus:outline-none"
                      >
                        {DURATION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Lab Investigations, Advice & Follow-up */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                4. Lab Tests, Advice &amp; Follow-up
              </h2>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  Lab / Pathology Tests (Optional)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LAB_TEST_CHIPS.map((test) => {
                    const active = selectedLabs.includes(test);
                    return (
                      <button
                        key={test}
                        type="button"
                        onClick={() =>
                          toggleChip(test, selectedLabs, setSelectedLabs)
                        }
                        className={`rounded-md border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                          active
                            ? "border-rose-600 bg-rose-600 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {test}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={customLab}
                  onChange={(e) => setCustomLab(e.target.value)}
                  placeholder="Other lab test (if any)..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-rose-600 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  General Advice / Instructions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ADVICE_CHIPS.map((adv) => {
                    const active = selectedAdvice.includes(adv);
                    return (
                      <button
                        key={adv}
                        type="button"
                        onClick={() =>
                          toggleChip(adv, selectedAdvice, setSelectedAdvice)
                        }
                        className={`rounded-md border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                          active
                            ? "border-rose-600 bg-rose-600 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {adv}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={customAdvice}
                  onChange={(e) => setCustomAdvice(e.target.value)}
                  placeholder="Additional advice..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-rose-600 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  Next Follow-up Visit
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {FOLLOWUP_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFollowUp(opt)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        followUp === opt
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <div className="flex items-center justify-end gap-3">
              <Link
                href="/dashboard?tab=appointments"
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-emerald-700 cursor-pointer"
              >
                Save Rx &amp; Complete OPD
              </button>
            </div>
          </form>

          {/* Right 5 Columns: Live Indian Clinic Rx Pad Preview */}
          <aside className="xl:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              {/* Letterhead */}
              <div className="flex items-start justify-between border-b-2 border-rose-600 pb-3">
                <div>
                  <p className="text-base font-bold text-rose-800">
                    {clinicUser?.full_name || "CliniCore Clinic"}
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    {clinicUser?.clinic_type || "General Clinical Practice"}
                  </p>
                </div>
                <div className="text-right text-[11px] text-slate-500">
                  <p className="font-mono font-bold text-rose-700">
                    {savedRx ? savedRx.rxNumber : activeApt.tokenNo}
                  </p>
                  {clinicUser?.license_id && <p>Reg: {clinicUser.license_id}</p>}
                  {clinicUser?.phone && <p>Ph: {clinicUser.phone}</p>}
                </div>
              </div>

              {/* Patient Info */}
              <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-900">
                    {activeApt.patientName} ({activeApt.ageGender})
                  </span>
                  <span className="text-slate-500">
                    {savedRx ? savedRx.issuedAt : "Today"}
                  </span>
                </div>
                <p className="text-slate-600">
                  <span className="font-semibold">Vitals:</span>{" "}
                  {composedVitals || activeApt.vitals || "—"}
                </p>
                <p className="text-slate-800">
                  <span className="font-semibold">Diagnosis:</span>{" "}
                  {diagnosis.trim() || "—"}
                </p>
                {clinicalNotes.trim() && (
                  <p className="text-slate-600">
                    <span className="font-semibold">Notes:</span>{" "}
                    {clinicalNotes.trim()}
                  </p>
                )}
              </div>

              {/* Rx Table */}
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-rose-800">Rx</p>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-[11px]">
                    <thead className="bg-slate-50 font-semibold text-slate-500 uppercase">
                      <tr>
                        <th className="px-2.5 py-2">#</th>
                        <th className="px-2.5 py-2">Medicine</th>
                        <th className="px-2.5 py-2">Dose</th>
                        <th className="px-2.5 py-2">Time</th>
                        <th className="px-2.5 py-2">Days</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {validMedicines.length === 0 ? (
                        <tr>
                          <td
                            colSpan={5}
                            className="px-3 py-4 text-center text-slate-400"
                          >
                            Medicines added on the left will appear here...
                          </td>
                        </tr>
                      ) : (
                        validMedicines.map((m, i) => (
                          <tr key={m.id}>
                            <td className="px-2.5 py-2 text-slate-400">
                              {i + 1}
                            </td>
                            <td className="px-2.5 py-2 font-semibold text-slate-900">
                              {m.name}
                            </td>
                            <td className="px-2.5 py-2 font-mono text-rose-700">
                              {m.dosage.split(" ")[0]}
                            </td>
                            <td className="px-2.5 py-2 text-slate-600">
                              {m.timing.split(" (")[0]}
                            </td>
                            <td className="px-2.5 py-2 text-slate-700">
                              {m.duration}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {(composedLab || composedAdvice || followUp) && (
                <div className="border-t border-slate-100 pt-3 space-y-1 text-xs text-slate-700">
                  {composedLab && (
                    <p>
                      <span className="font-semibold text-slate-900">
                        Lab Tests:{" "}
                      </span>
                      {composedLab}
                    </p>
                  )}
                  {composedAdvice && (
                    <p>
                      <span className="font-semibold text-slate-900">
                        Advice:{" "}
                      </span>
                      {composedAdvice}
                    </p>
                  )}
                  {followUp && (
                    <p>
                      <span className="font-semibold text-slate-900">
                        Follow-up:{" "}
                      </span>
                      {followUp}
                    </p>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
    </div>
  );
}



