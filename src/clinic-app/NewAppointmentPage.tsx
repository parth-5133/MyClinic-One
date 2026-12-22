import { useState, useEffect, FormEvent } from "react";
import { Link } from "./nextShim";
import { useRouter } from "./nextShim";
import {
  AppointmentItem,
  ClinicAccount,
  PatientRecord,
  getActiveClinicAccount,
  loadClinicList,
  saveClinicList,
} from "./opdData";

const TOKEN_KEY = "clinic_accounts_token";

const VISIT_TYPES = [
  "New OPD Visit",
  "Follow-up Consultation",
  "Lab Report Review",
  "Emergency / Urgent",
] as const;

const GENDER_OPTIONS = ["M", "F", "Other"] as const;
const AGE_PRESETS = ["5", "18", "28", "35", "45", "60"] as const;

const SYMPTOM_CHIPS = [
  "Fever",
  "Cough & Cold",
  "Throat Pain",
  "Body Ache",
  "Headache",
  "Acidity / Stomach Pain",
  "BP / Sugar Checkup",
  "Weakness / Dizziness",
  "Skin Allergy / Rash",
  "Joint / Back Pain",
];

export default function NewAppointmentPage() {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [clinicAccount, setClinicAccount] = useState<ClinicAccount | null>(null);
  const [existingAppointments, setExistingAppointments] = useState<
    AppointmentItem[]
  >([]);
  const [existingPatients, setExistingPatients] = useState<PatientRecord[]>([]);

  // Minimal-typing form state
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("30");
  const [gender, setGender] = useState<"M" | "F" | "Other">("M");
  const [phone, setPhone] = useState("");
  const [visitType, setVisitType] = useState<string>("New OPD Visit");
  const [bp, setBp] = useState("");
  const [temp, setTemp] = useState("");
  const [spo2, setSpo2] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [extraNote, setExtraNote] = useState("");
  const [error, setError] = useState<string | null>(null);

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
      setClinicAccount(clinic);
      setExistingAppointments(
        loadClinicList<AppointmentItem>(clinic.id, "appointments")
      );
      setExistingPatients(
        loadClinicList<PatientRecord>(clinic.id, "patients")
      );
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, [router]);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((item) => item !== symptom)
        : [...prev, symptom]
    );
  };

  const nextTokenNo = `OPD-${101 + existingAppointments.length}`;

  const composedVitals = [
    bp.trim() ? `BP ${bp.trim()}` : "",
    temp.trim() ? `Temp ${temp.trim()}` : "",
    spo2.trim() ? `SpO2 ${spo2.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" • ");

  const composedNotes = [selectedSymptoms.join(", "), extraNote.trim()]
    .filter(Boolean)
    .join(" — ");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = patientName.trim();
    if (!trimmedName) {
      setError("Please enter or select a patient name.");
      return;
    }

    const nowTime = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    const ageGenderLabel = `${age.trim() || "Adult"}${age.trim() ? "y" : ""} • ${gender}`;
    const finalVitals = composedVitals || "Pending check";
    const finalNotes = composedNotes || "Walk-in clinical consultation.";
    const finalPhone = phone.trim() || "Not provided";

    if (!clinicAccount) return;

    const newAppointment: AppointmentItem = {
      id: `apt-${crypto.randomUUID()}`,
      clinicId: clinicAccount.id,
      tokenNo: nextTokenNo,
      patientName: trimmedName,
      ageGender: ageGenderLabel,
      phone: finalPhone,
      vitals: finalVitals,
      visitType,
      timeSlot: nowTime,
      status: "Waiting",
      notes: finalNotes,
    };

    const updatedAppointments = [newAppointment, ...existingAppointments];
    saveClinicList(clinicAccount.id, "appointments", updatedAppointments);

    const exists = existingPatients.some(
      (p) => p.name.toLowerCase() === trimmedName.toLowerCase()
    );
    const updatedPatients = exists
      ? existingPatients.map((p) =>
          p.name.toLowerCase() === trimmedName.toLowerCase()
            ? {
                ...p,
                phone: finalPhone !== "Not provided" ? finalPhone : p.phone,
                vitals: finalVitals,
                lastVisit: `Today, ${nowTime}`,
              }
            : p
        )
      : [
          {
            id: `pat-${crypto.randomUUID()}`,
            clinicId: clinicAccount.id,
            uhid: `CC-2026-0${420 + existingPatients.length}`,
            name: trimmedName,
            ageGender: ageGenderLabel,
            phone: finalPhone,
            lastVisit: `Today, ${nowTime}`,
            vitals: finalVitals,
            condition: finalNotes,
          },
          ...existingPatients,
        ];

    saveClinicList(clinicAccount.id, "patients", updatedPatients);
    router.push(`/dashboard/consult?id=${newAppointment.id}`);
  };

  if (!hydrated) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
        Loading OPD Registration...
      </main>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Quick 1-tap patient intake &amp; token generation
        </p>
        <span className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 font-mono text-xs font-bold text-rose-800">
          Next Token: {nextTokenNo}
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-6 lg:grid-cols-3"
      >
          {/* Left 2 Columns: Minimal-Typing Intake Form */}
          <div className="lg:col-span-2 space-y-5">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Patient Basic Details */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                1. Patient Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="apt-patient-name"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Patient Full Name *
                  </label>
                  <input
                    id="apt-patient-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Type patient name..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="apt-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Mobile Number (Optional)
                  </label>
                  <input
                    id="apt-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="6355048196"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Age with Quick Chips */}
                <div>
                  <label
                    htmlFor="apt-age"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Age (Years)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="apt-age"
                      type="number"
                      min={0}
                      max={120}
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-20 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold focus:border-rose-600 focus:outline-none"
                    />
                    <div className="flex flex-wrap gap-1">
                      {AGE_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setAge(preset)}
                          className={`rounded-md px-2 py-1 text-xs font-semibold cursor-pointer ${
                            age === preset
                              ? "bg-rose-600 text-white"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          }`}
                        >
                          {preset}y
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Gender 1-Click Toggle */}
                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-1">
                    Gender
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {GENDER_OPTIONS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`rounded-lg border py-1.5 text-xs font-semibold transition cursor-pointer ${
                          gender === g
                            ? "border-rose-600 bg-rose-600 text-white"
                            : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {g === "M" ? "Male" : g === "F" ? "Female" : "Other"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Vitals (Text Boxes) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                2. Quick Vitals
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="vitals-bp"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Blood Pressure (BP)
                  </label>
                  <input
                    id="vitals-bp"
                    type="text"
                    value={bp}
                    onChange={(e) => setBp(e.target.value)}
                    placeholder="e.g. 120/80"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="vitals-temp"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Temperature
                  </label>
                  <input
                    id="vitals-temp"
                    type="text"
                    value={temp}
                    onChange={(e) => setTemp(e.target.value)}
                    placeholder="e.g. 98.6°F"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="vitals-spo2"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    SpO2 (Oxygen)
                  </label>
                  <input
                    id="vitals-spo2"
                    type="text"
                    value={spo2}
                    onChange={(e) => setSpo2(e.target.value)}
                    placeholder="e.g. 99%"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600/20"
                  />
                </div>
              </div>
            </section>

            {/* Chief Complaints / Symptoms Quick Chips */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                3. Chief Complaints / Symptoms (Tap to Select)
              </h2>

              <div className="flex flex-wrap gap-2">
                {SYMPTOM_CHIPS.map((symptom) => {
                  const active = selectedSymptoms.includes(symptom);
                  return (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => toggleSymptom(symptom)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "border-rose-600 bg-rose-600 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-rose-300 hover:bg-white"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {symptom}
                    </button>
                  );
                })}
              </div>

              <div>
                <input
                  type="text"
                  value={extraNote}
                  onChange={(e) => setExtraNote(e.target.value)}
                  placeholder="Optional extra note (if any)..."
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-xs focus:border-rose-600 focus:outline-none"
                />
              </div>
            </section>

            {/* Visit Type (1-Click) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                4. Visit Type
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {VISIT_TYPES.map((vt) => (
                  <button
                    key={vt}
                    type="button"
                    onClick={() => setVisitType(vt)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                      visitType === vt
                        ? "border-rose-600 bg-rose-50 text-rose-800"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {vt}
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Live OPD Token Preview & Submit */}
          <aside className="space-y-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    OPD Token Preview
                  </p>
                  <p className="font-mono text-xl font-bold text-rose-700">
                    {nextTokenNo}
                  </p>
                </div>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  Waiting
                </span>
              </div>

              <dl className="space-y-2.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Patient</dt>
                  <dd className="font-semibold text-slate-900 text-right">
                    {patientName.trim() || "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Age / Gender</dt>
                  <dd className="font-semibold text-slate-900">
                    {age || "—"}y &bull; {gender}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Visit Type</dt>
                  <dd className="font-semibold text-slate-900 text-right">
                    {visitType}
                  </dd>
                </div>
                <div className="border-t border-slate-100 pt-2">
                  <dt className="text-slate-500 mb-1">Vitals</dt>
                  <dd className="font-medium text-slate-800">
                    {composedVitals || "Pending check"}
                  </dd>
                </div>
                <div className="border-t border-slate-100 pt-2">
                  <dt className="text-slate-500 mb-1">Complaints</dt>
                  <dd className="font-medium text-slate-800">
                    {composedNotes || "Walk-in clinical consultation"}
                  </dd>
                </div>
              </dl>

              <button
                type="submit"
                className="w-full rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-xs hover:bg-rose-700 transition cursor-pointer"
              >
                Confirm &amp; Add to OPD Queue
              </button>

              <Link
                href="/dashboard"
                className="block w-full rounded-xl border border-slate-300 py-2.5 text-center text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Cancel
              </Link>
            </div>
          </aside>
        </form>
    </div>
  );
}



