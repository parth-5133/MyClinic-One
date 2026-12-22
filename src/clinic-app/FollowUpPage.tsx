import { useState, useEffect, FormEvent } from "react";
import { Link } from "./nextShim";
import { useRouter } from "./nextShim";
import {
  AppointmentItem,
  ClinicAccount,
  PatientRecord,
  PrescriptionRecord,
  getActiveClinicAccount,
  loadClinicList,
  saveClinicList,
} from "./opdData";

const TOKEN_KEY = "clinic_accounts_token";

const FOLLOWUP_REASONS = [
  "Routine Follow-up",
  "Lab Report Review",
  "Repeat Medicines",
  "Symptoms Not Improved",
  "Dose Adjustment",
];

export default function FollowUpVisitPage() {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [clinicAccount, setClinicAccount] = useState<ClinicAccount | null>(null);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [prescriptions, setPrescriptions] = useState<PrescriptionRecord[]>([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(
    null
  );

  // Minimal-typing check-in fields
  const [selectedReason, setSelectedReason] = useState(
    "Routine Follow-up"
  );
  const [extraNote, setExtraNote] = useState("");
  const [bp, setBp] = useState("");
  const [temp, setTemp] = useState("");
  const [spo2, setSpo2] = useState("");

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
      const patientId = params.get("patientId");
      if (patientId) {
        const found = storedPatients.find((p) => p.id === patientId);
        if (found) setSelectedPatient(found);
      } else if (storedPatients.length > 0) {
        setSelectedPatient(storedPatients[0]);
      }

      setHydrated(true);
    });

    return () => {
      active = false;
    };
  }, [router]);

  const filteredPatients = patients.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q) ||
      p.uhid.toLowerCase().includes(q) ||
      p.condition.toLowerCase().includes(q)
    );
  });

  const lastRx = selectedPatient
    ? prescriptions.find(
        (rx) =>
          rx.patientName.toLowerCase() === selectedPatient.name.toLowerCase()
      ) || null
    : null;

  const nextTokenNo = `OPD-${101 + appointments.length}`;

  const composedVitals = [
    bp.trim() ? `BP ${bp.trim()}` : "",
    temp.trim() ? `Temp ${temp.trim()}` : "",
    spo2.trim() ? `SpO2 ${spo2.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" • ");

  const handleConfirmFollowUp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedPatient || !clinicAccount) return;

    const nowTime = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    const notesText = [selectedReason, extraNote.trim()]
      .filter(Boolean)
      .join(" — ");

    const newApt: AppointmentItem = {
      id: `apt-${crypto.randomUUID()}`,
      clinicId: clinicAccount.id,
      tokenNo: nextTokenNo,
      patientName: selectedPatient.name,
      ageGender: selectedPatient.ageGender,
      phone: selectedPatient.phone,
      vitals: composedVitals || selectedPatient.vitals || "Pending check",
      visitType: "Follow-up Consultation",
      timeSlot: nowTime,
      status: "Waiting",
      notes: notesText,
    };

    const nextApts = [newApt, ...appointments];
    saveClinicList(clinicAccount.id, "appointments", nextApts);

    if (composedVitals) {
      const nextPatients = patients.map((p) =>
        p.id === selectedPatient.id
          ? { ...p, vitals: composedVitals, lastVisit: `Today, ${nowTime}` }
          : p
      );
      saveClinicList(clinicAccount.id, "patients", nextPatients);
    }

    router.push(`/dashboard/consult?id=${newApt.id}`);
  };

  if (!hydrated) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
        Loading Existing Patients...
      </main>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Search returning patient by Name, Mobile, or UHID &amp; check in with 1 click
        </p>
        <span className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 font-mono text-xs font-bold text-rose-800">
          Next Token: {nextTokenNo}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 5 Columns: Search & Select Existing Patient */}
          <section className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
              <label
                htmlFor="followup-search"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                1. Find Returning Patient
              </label>
              <input
                id="followup-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, phone, or UHID (CC-2026...)"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-rose-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-600/20"
              />

              <div className="max-h-[430px] overflow-y-auto divide-y divide-slate-100 pr-1">
                {filteredPatients.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <p className="text-xs font-semibold text-slate-700">
                      No matching patient found
                    </p>
                    <Link
                      href="/dashboard/new-appointment"
                      className="inline-block rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                    >
                      + Register as New Patient
                    </Link>
                  </div>
                ) : (
                  filteredPatients.map((p) => {
                    const isSelected = selectedPatient?.id === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPatient(p)}
                        className={`w-full text-left px-3 py-3 rounded-xl transition cursor-pointer ${
                          isSelected
                            ? "bg-rose-50 border border-rose-300"
                            : "hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-slate-900">
                            {p.name}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-rose-700">
                            {p.uhid}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {p.ageGender} &bull; {p.phone}
                        </p>
                        <p className="text-[11px] text-slate-600 mt-1">
                          Last: {p.lastVisit} &bull;{" "}
                          <span className="font-medium text-slate-800">
                            {p.condition}
                          </span>
                        </p>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </section>

          {/* Right 7 Columns: Selected Patient History + Follow-up Check-in */}
          <section className="lg:col-span-7">
            {!selectedPatient ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
                Select an existing patient from the left list to view their
                history and check them in for follow-up.
              </div>
            ) : (
              <form
                onSubmit={handleConfirmFollowUp}
                className="space-y-5"
              >
                {/* Patient History & Last Rx Summary */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-slate-900">
                          {selectedPatient.name}
                        </h2>
                        <span className="rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 font-mono text-xs font-semibold text-rose-800">
                          {selectedPatient.uhid}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {selectedPatient.ageGender} &bull;{" "}
                        {selectedPatient.phone}
                      </p>
                    </div>
                    <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
                      Returning Patient
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-slate-500">Last Visit</p>
                      <p className="mt-0.5 font-semibold text-slate-900">
                        {selectedPatient.lastVisit}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-slate-500">Previous Diagnosis</p>
                      <p className="mt-0.5 font-semibold text-slate-900">
                        {selectedPatient.condition}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-slate-500">Last Recorded Vitals</p>
                      <p className="mt-0.5 font-semibold text-slate-900">
                        {selectedPatient.vitals}
                      </p>
                    </div>
                  </div>

                  {lastRx && (
                    <div className="rounded-xl border border-rose-100 bg-rose-50/50 p-3.5 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-rose-900">
                          Previous Prescription ({lastRx.rxNumber})
                        </span>
                        <span className="text-rose-700">{lastRx.issuedAt}</span>
                      </div>
                      <ul className="space-y-1 text-slate-700">
                        {lastRx.medicines.map((m) => (
                          <li key={m.id} className="flex justify-between gap-2">
                            <span className="font-medium">{m.name}</span>
                            <span className="font-mono text-rose-800">
                              {m.dosage.split(" ")[0]} &bull; {m.duration}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Follow-up Check-in Details */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                    2. Today&apos;s Follow-up Reason &amp; Vitals
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {FOLLOWUP_REASONS.map((reason) => (
                      <button
                        key={reason}
                        type="button"
                        onClick={() => setSelectedReason(reason)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          selectedReason === reason
                            ? "border-rose-600 bg-rose-600 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white"
                        }`}
                      >
                        {reason}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Today&apos;s BP (Optional)
                      </label>
                      <input
                        type="text"
                        value={bp}
                        onChange={(e) => setBp(e.target.value)}
                        placeholder="e.g. 120/80"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-rose-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Temperature (Optional)
                      </label>
                      <input
                        type="text"
                        value={temp}
                        onChange={(e) => setTemp(e.target.value)}
                        placeholder="e.g. 98.6°F"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-rose-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        SpO2 (Optional)
                      </label>
                      <input
                        type="text"
                        value={spo2}
                        onChange={(e) => setSpo2(e.target.value)}
                        placeholder="e.g. 99%"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-rose-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      value={extraNote}
                      onChange={(e) => setExtraNote(e.target.value)}
                      placeholder="Optional note (e.g. Patient says BP machine reading was high)..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-rose-600 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <Link
                      href="/dashboard"
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Cancel
                    </Link>
                    <button
                      type="submit"
                      className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-rose-700 cursor-pointer"
                    >
                      Confirm Follow-up ({nextTokenNo})
                    </button>
                  </div>
                </div>
              </form>
            )}
          </section>
        </div>
    </div>
  );
}



