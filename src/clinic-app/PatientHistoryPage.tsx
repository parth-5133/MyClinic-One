import { useState, useEffect } from "react";
import { Link } from "./nextShim";
import { useRouter } from "./nextShim";
import {
  ClinicAccount,
  PatientRecord,
  PrescriptionRecord,
  getActiveClinicAccount,
  loadClinicList,
} from "./opdData";

const TOKEN_KEY = "clinic_accounts_token";

export default function PatientHistoryPage() {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [prescriptions, setPrescriptions] = useState<PrescriptionRecord[]>([]);
  const [clinicUser, setClinicUser] = useState<ClinicAccount | null>(null);

  const [patientSearch, setPatientSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(
    null
  );
  const [selectedDateFilter, setSelectedDateFilter] = useState("");
  const [selectedRxId, setSelectedRxId] = useState<string | null>(null);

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

      const storedPatients = loadClinicList<PatientRecord>(
        clinic.id,
        "patients"
      );
      const storedRx = loadClinicList<PrescriptionRecord>(
        clinic.id,
        "prescriptions"
      );

      setPatients(storedPatients);
      setPrescriptions(storedRx);

      const params = new URLSearchParams(window.location.search);
      const patientId = params.get("patientId");
      const patientNameParam = params.get("name");

      let initialPatient: PatientRecord | null = null;
      if (patientId) {
        initialPatient = storedPatients.find((p) => p.id === patientId) || null;
      } else if (patientNameParam) {
        initialPatient =
          storedPatients.find(
            (p) => p.name.toLowerCase() === patientNameParam.toLowerCase()
          ) || null;
      }
      if (!initialPatient && storedPatients.length > 0) {
        initialPatient = storedPatients[0];
      }

      setSelectedPatient(initialPatient);
      if (initialPatient) {
        const firstRx = storedRx.find(
          (rx) =>
            rx.patientName.toLowerCase() === initialPatient!.name.toLowerCase()
        );
        if (firstRx) setSelectedRxId(firstRx.id);
      }

      setHydrated(true);
    });

    return () => {
      active = false;
    };
  }, [router]);

  const filteredPatients = patients.filter((p) => {
    if (!patientSearch.trim()) return true;
    const q = patientSearch.trim().toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.uhid.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q)
    );
  });

  const patientRxList = selectedPatient
    ? prescriptions.filter(
        (rx) =>
          rx.patientName.toLowerCase() === selectedPatient.name.toLowerCase()
      )
    : [];

  const dateFilteredRxList = patientRxList.filter((rx) => {
    if (!selectedDateFilter.trim()) return true;
    const formattedTarget = new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(selectedDateFilter));
    const todayIso = new Date().toISOString().slice(0, 10);
    if (selectedDateFilter === todayIso && rx.issuedAt.startsWith("Today")) {
      return true;
    }
    return rx.issuedAt.toLowerCase().includes(formattedTarget.toLowerCase());
  });

  const activeRx =
    dateFilteredRxList.find((rx) => rx.id === selectedRxId) ||
    dateFilteredRxList[0] ||
    null;

  const handleSelectPatient = (p: PatientRecord) => {
    setSelectedPatient(p);
    setSelectedDateFilter("");
    const first = prescriptions.find(
      (rx) => rx.patientName.toLowerCase() === p.name.toLowerCase()
    );
    setSelectedRxId(first ? first.id : null);
  };

  if (!hydrated) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
        Loading Patient Rx History...
      </main>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="text-xs text-slate-500">
          Select any patient and date to view their past consultation &amp; medicines
        </p>
        {selectedPatient && (
          <Link
            href={`/dashboard/follow-up?patientId=${selectedPatient.id}`}
            className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700 transition"
          >
            + New Follow-up for {selectedPatient.name}
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Column 1: Patient Picker */}
          <aside className="lg:col-span-3 space-y-3 print:hidden">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Select Patient
              </p>
              <input
                type="search"
                value={patientSearch}
                onChange={(e) => setPatientSearch(e.target.value)}
                placeholder="Search name, UHID, phone..."
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs focus:border-rose-600 focus:bg-white focus:outline-none"
              />
              <div className="max-h-[460px] overflow-y-auto divide-y divide-slate-100">
                {filteredPatients.map((p) => {
                  const isSel = selectedPatient?.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPatient(p)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl transition cursor-pointer ${
                        isSel
                          ? "bg-rose-50 border border-rose-300"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">
                        {p.name}
                      </p>
                      <p className="text-[11px] font-mono text-rose-700">
                        {p.uhid}
                      </p>
                      <p className="text-[11px] text-slate-500">{p.phone}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Column 2: Date-wise Visits / Prescriptions List */}
          <section className="lg:col-span-3 space-y-3 print:hidden">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  2. Select Visit Date
                </p>
                {selectedDateFilter && (
                  <button
                    type="button"
                    onClick={() => setSelectedDateFilter("")}
                    className="text-[11px] font-semibold text-rose-700 hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              <input
                type="date"
                aria-label="Filter visits by date"
                value={selectedDateFilter}
                onChange={(e) => setSelectedDateFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-rose-600 focus:outline-none"
              />

              <div className="space-y-2 max-h-[420px] overflow-y-auto">
                {dateFilteredRxList.length === 0 ? (
                  <p className="py-6 text-center text-xs text-slate-400">
                    No consultations found for this date.
                  </p>
                ) : (
                  dateFilteredRxList.map((rx) => {
                    const isActive = activeRx?.id === rx.id;
                    return (
                      <button
                        key={rx.id}
                        type="button"
                        onClick={() => setSelectedRxId(rx.id)}
                        className={`w-full text-left rounded-xl border p-3 transition cursor-pointer ${
                          isActive
                            ? "border-rose-600 bg-rose-600 text-white shadow-xs"
                            : "border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-mono font-bold">
                            {rx.rxNumber}
                          </span>
                          <span
                            className={
                              isActive ? "text-rose-100" : "text-slate-500"
                            }
                          >
                            {rx.issuedAt}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-semibold line-clamp-1">
                          {rx.diagnosis}
                        </p>
                        <p
                          className={`mt-0.5 text-[11px] ${
                            isActive ? "text-rose-100" : "text-slate-500"
                          }`}
                        >
                          {rx.medicines.length} medicine(s)
                        </p>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </section>

          {/* Column 3: Selected Date's Full Consult & Rx View */}
          <section className="lg:col-span-6">
            {!activeRx ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-2">
                <p className="text-sm font-semibold text-slate-800">
                  No Prescription Selected
                </p>
                <p className="text-xs text-slate-500">
                  Select a patient and a visit date on the left to view their
                  consultation &amp; medicines.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
                {/* Letterhead */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b-2 border-rose-600 pb-4">
                  <div>
                    <h2 className="text-lg font-bold text-rose-800">
                      {clinicUser?.full_name || "CliniCore Clinic"}
                    </h2>
                    <p className="text-xs font-medium text-slate-600">
                      {clinicUser?.clinic_type || "General Clinical Practice"}
                    </p>
                  </div>
                  <div className="text-left sm:text-right text-xs text-slate-500">
                    <p className="font-mono font-bold text-rose-700">
                      {activeRx.rxNumber}
                    </p>
                    <p>{activeRx.issuedAt}</p>
                    {clinicUser?.license_id && (
                      <p>Reg: {clinicUser.license_id}</p>
                    )}
                  </div>
                </div>

                {/* Patient & Diagnosis */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4 text-xs">
                  <div>
                    <p className="text-slate-500">Patient</p>
                    <p className="font-bold text-sm text-slate-900">
                      {activeRx.patientName}{" "}
                      {activeRx.ageGender ? (
                        <span className="font-normal text-xs text-slate-500">
                          ({activeRx.ageGender})
                        </span>
                      ) : null}
                    </p>
                    {activeRx.vitals && (
                      <p className="text-slate-600 mt-0.5">
                        Vitals: {activeRx.vitals}
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-slate-500">Diagnosis</p>
                    <p className="font-semibold text-slate-900">
                      {activeRx.diagnosis}
                    </p>
                    {activeRx.labOrder && activeRx.labOrder !== "None" && (
                      <p className="text-slate-600 mt-0.5">
                        Lab Tests: {activeRx.labOrder}
                      </p>
                    )}
                  </div>
                </div>

                {/* Medicines Table */}
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-rose-800">
                    Prescribed Medicines (Rx)
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                      <thead className="bg-slate-50 font-semibold uppercase text-slate-500">
                        <tr>
                          <th className="px-3.5 py-2.5">#</th>
                          <th className="px-3.5 py-2.5">Medicine</th>
                          <th className="px-3.5 py-2.5">Dosage</th>
                          <th className="px-3.5 py-2.5">Timing</th>
                          <th className="px-3.5 py-2.5">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeRx.medicines.map((m, idx) => (
                          <tr key={m.id}>
                            <td className="px-3.5 py-2.5 text-slate-400">
                              {idx + 1}
                            </td>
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
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {(activeRx.advice || activeRx.followUp) && (
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                    {activeRx.advice && (
                      <p>
                        <strong className="text-slate-900">Advice:</strong>{" "}
                        {activeRx.advice}
                      </p>
                    )}
                    {activeRx.followUp && (
                      <p>
                        <strong className="text-slate-900">Follow-up:</strong>{" "}
                        {activeRx.followUp}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-end gap-2.5 pt-2 print:hidden">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                  >
                    Print Prescription
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
    </div>
  );
}



