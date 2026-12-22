import React, { useState } from 'react';
import { 
  Stethoscope, 
  CheckCircle2, 
  ChevronRight, 
  History
} from 'lucide-react';

export const DoctorConsultation: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(4); // 0: Patient, 1: Symptoms, 2: Vitals, 3: Notes, 4: Diagnosis, 5: Treatment, 6: Prescription, 7: Follow-up
  const [chiefComplaint, setChiefComplaint] = useState('Throbbing headache on the right side with photophobia.');
  const [diagnosis, setDiagnosis] = useState('Migraine');
  const [treatmentPlan, setTreatmentPlan] = useState('Rest in a dark room. Drink adequate fluids. Take prescribed medication as directed.');
  const [followUpDate, setFollowUpDate] = useState('2026-09-10');
  const [vitals, setVitals] = useState({ bp: '118/76', pulse: '72', temp: '98.4', spO2: '99' });

  const steps = [
    { num: 1, label: 'Patient', subtitle: 'Ananya Patel (34F)' },
    { num: 2, label: 'Symptoms', subtitle: 'Migraine' },
    { num: 3, label: 'Vitals', subtitle: '118/76 mmHg' },
    { num: 4, label: 'Clinical Notes', subtitle: 'Aura present' },
    { num: 5, label: 'Diagnosis', subtitle: 'Migraine' },
    { num: 6, label: 'Treatment', subtitle: 'Rest & fluids' },
    { num: 7, label: 'Prescription', subtitle: 'RX-2026-0892' },
    { num: 8, label: 'Follow-up', subtitle: '10 Sep 2026' }
  ];

  const timelineItems = [
    { date: '11 Aug 2026', doctor: 'Dr. Rajesh Mehta', notes: 'Migraine checkup. Symptoms recorded. Vitals logged.', vitals: 'BP: 118/76, Temp: 98.4' },
    { date: '28 Jul 2026', doctor: 'Dr. Rajesh Mehta', notes: 'Initial complaint of recurring headache. Recommended lifestyle changes.', vitals: 'BP: 120/80, Temp: 98.6' }
  ];

  return (
    <section id="clinical-workspace" className="py-16 lg:py-24 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-300 bg-rose-950/80 px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-rose-500/30">
            CLINICAL WORKSPACE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
            Manage Every Patient Case From One Unified Clinical Workspace.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            "Give doctors a structured workspace to review patient history, record symptoms and vitals, manage medical cases, document diagnoses and treatment plans, create prescriptions, and plan follow-ups."
          </p>
        </div>

        {/* CLINICAL STEPPER FLOW BAR */}
        <div className="mt-12 overflow-x-auto pb-4">
          <div className="flex items-center justify-between min-w-[800px] bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
            {steps.map((st, idx) => {
              const isCurrent = activeStep === idx;
              const isDone = idx < activeStep;

              return (
                <div key={st.num} className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveStep(idx)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
                      isCurrent
                        ? 'bg-rose-600 text-white font-bold shadow-lg shadow-rose-600/30'
                        : isDone
                        ? 'bg-slate-700 text-emerald-400 font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      isCurrent ? 'bg-white text-rose-700' : isDone ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700 text-slate-300'
                    }`}>
                      {isDone ? '✓' : st.num}
                    </span>
                    <div className="text-left text-xs">
                      <span className="block font-bold leading-none">{st.label}</span>
                      <span className="text-[10px] opacity-80">{st.subtitle}</span>
                    </div>
                  </button>
                  {idx < steps.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* MAIN WORKSPACE CANVAS */}
        <div className="mt-6 bg-slate-800/90 rounded-3xl border border-slate-700 p-6 lg:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Active Consultation Workspace */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center font-bold">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white">
                    Active Clinical Consultation
                  </h3>
                  <p className="text-xs text-slate-400">
                    Patient: <span className="text-sky-300 font-bold">Ananya Patel</span> • Case: <span className="text-teal-300 font-bold">CASE-2026-0892</span>
                  </p>
                </div>
              </div>

              <span className="text-xs font-bold bg-slate-700/80 text-sky-300 px-3 py-1 rounded-full border border-slate-600 flex items-center gap-1.5">
                Clinical Workspace Demo
              </span>
            </div>

            {/* Vitals Recording Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-900/80 p-4 rounded-2xl border border-slate-700/80">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">BP (mmHg)</label>
                <input
                  type="text"
                  value={vitals.bp}
                  onChange={(e) => setVitals({ ...vitals, bp: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 text-white font-mono font-bold text-sm px-2.5 py-1.5 rounded-lg focus:outline-hidden focus:border-sky-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Pulse (bpm)</label>
                <input
                  type="text"
                  value={vitals.pulse}
                  onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 text-white font-mono font-bold text-sm px-2.5 py-1.5 rounded-lg focus:outline-hidden focus:border-sky-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Temp (°F)</label>
                <input
                  type="text"
                  value={vitals.temp}
                  onChange={(e) => setVitals({ ...vitals, temp: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 text-white font-mono font-bold text-sm px-2.5 py-1.5 rounded-lg focus:outline-hidden focus:border-sky-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">SpO2 (%)</label>
                <input
                  type="text"
                  value={vitals.spO2}
                  onChange={(e) => setVitals({ ...vitals, spO2: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 text-emerald-400 font-mono font-bold text-sm px-2.5 py-1.5 rounded-lg focus:outline-hidden focus:border-sky-500"
                />
              </div>
            </div>

            {/* Chief Complaint & Clinical Notes */}
            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">Chief Complaint & Symptoms:</label>
                <textarea
                  rows={2}
                  value={chiefComplaint}
                  onChange={(e) => setChiefComplaint(e.target.value)}
                  className="w-full p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-slate-200 font-sans focus:outline-hidden focus:border-sky-500 text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Diagnosis:</label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-teal-300 font-mono font-bold focus:outline-hidden focus:border-sky-500 text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Treatment Plan:</label>
                <textarea
                  rows={2}
                  value={treatmentPlan}
                  onChange={(e) => setTreatmentPlan(e.target.value)}
                  className="w-full p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-slate-200 font-sans focus:outline-hidden focus:border-sky-500 text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Follow-up Details (Date & Notes):</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="w-full p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-slate-200 font-mono focus:outline-hidden focus:border-sky-500 text-xs"
                  />
                  <input
                    type="text"
                    value="Plan follow-up consultation in 30 days"
                    disabled
                    className="w-full p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-slate-400 font-sans focus:outline-hidden focus:border-sky-500 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-700">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Sample Consultation Record</span>
              </div>

              <a
                href="#prescriptions"
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 bg-teal-400 hover:bg-teal-300 px-5 py-2.5 rounded-xl shadow-md transition-all"
              >
                <span>Create Prescription</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: Historical Clinical Case Timeline */}
          <div className="lg:col-span-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-700/90 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-700">
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <History className="w-4 h-4 text-sky-400" /> Case History Timeline
                </h4>
                <span className="text-[10px] font-bold text-amber-300 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                  2 Visits
                </span>
              </div>

              {/* Vertical Timeline */}
              <div className="mt-4 space-y-4 text-xs">
                {timelineItems.map((item, idx) => (
                  <div key={idx} className="relative pl-5 border-l-2 border-sky-500/40 space-y-1">
                    <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-sky-500 border-2 border-slate-900" />
                    <div className="flex items-center justify-between font-bold text-sky-300">
                      <span>{item.date}</span>
                      <span className="text-[10px] text-slate-400">{item.doctor}</span>
                    </div>
                    <p className="text-slate-300 font-sans leading-relaxed text-[11px]">
                      {item.notes}
                    </p>
                    <span className="text-[10px] text-slate-400 font-mono block">
                      Vitals: {item.vitals}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-400 text-center">
              All consultations are indexed chronologically for instant doctor reference.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
