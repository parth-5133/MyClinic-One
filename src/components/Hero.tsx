import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Play,
  Stethoscope,
  Activity,
  FileText,
  Clock,
  Printer,
  Sparkles,
} from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
}

const PREVIEW_QUEUE = [
  {
    token: 'OPD-01',
    name: 'Aarav Mehta',
    ageGender: '34M',
    status: 'In Consultation',
    statusStyle: 'bg-sky-500/15 text-sky-700 border-sky-200',
    vitals: 'BP 122/80 • Temp 99.4°F • SpO2 98%',
    symptoms: ['Fever', 'Body Ache'],
    rx: 'Tab. Paracetamol 650mg — 1-0-1 (Morning-Night) • After Food • 3 Days',
  },
  {
    token: 'OPD-02',
    name: 'Priya Desai',
    ageGender: '28F',
    status: 'Waiting',
    statusStyle: 'bg-amber-500/15 text-amber-700 border-amber-200',
    vitals: 'BP 118/76 • Temp 98.6°F • SpO2 99%',
    symptoms: ['Cough & Cold', 'Throat Pain'],
    rx: 'Tab. Cetirizine 10mg — 0-0-1 (Night) • After Food • 5 Days',
  },
  {
    token: 'OPD-03',
    name: 'Kiran Joshi',
    ageGender: '52M',
    status: 'Completed',
    statusStyle: 'bg-emerald-500/15 text-emerald-700 border-emerald-200',
    vitals: 'BP 134/84 • Temp 98.4°F • SpO2 98%',
    symptoms: ['BP / Sugar Checkup'],
    rx: 'Tab. Pantoprazole 40mg — 1-0-0 (Morning) • Empty Stomach • 7 Days',
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenDemo }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activePatient = PREVIEW_QUEUE[selectedIdx];

  return (
    <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden bg-slate-50">
      {/* 2027 Ambient Mesh & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[56rem] h-[26rem] rounded-full bg-gradient-to-tr from-rose-500/20 via-orange-400/15 to-transparent blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 lg:space-y-16">
        {/* Hero Copy */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md text-rose-700 px-4 py-1.5 rounded-full text-xs font-bold border border-rose-200/80 shadow-2xs">
            <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
            <span>OPD QUEUE • E-PRESCRIPTIONS • PATIENT RECORDS • NO REGISTRATION</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-slate-900 tracking-tight leading-[1.06] font-['Plus_Jakarta_Sans']">
            Run Your Medical Practice{' '}
            <span className="bg-gradient-to-r from-rose-600 via-rose-500 to-orange-500 bg-clip-text text-transparent">
              Smarter.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
            Manage today&apos;s OPD queue, walk-in &amp; follow-up appointments, vitals, digital e-prescriptions, Rx history, and clinic timings in one fast workspace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-rose-600 to-orange-600 hover:brightness-110 px-8 py-4 rounded-2xl shadow-lg shadow-rose-600/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Book a Demo</span>
            </button>

            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-slate-800 bg-white/90 backdrop-blur-md hover:bg-white border border-slate-200/90 px-8 py-4 rounded-2xl shadow-xs transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Open Clinic Workspace</span>
              <ChevronRight className="w-5 h-5 text-rose-600" />
            </button>
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Instant Browser Demo
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Direct Login (No Registration)
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Printable e-Prescriptions
            </span>
          </div>
        </div>

        {/* 2027 Interactive Bento Dashboard Preview */}
        <div className="relative max-w-6xl mx-auto">
          <div className="rounded-3xl bg-white/80 backdrop-blur-2xl border border-slate-200/90 shadow-[0_24px_80px_-15px_rgba(15,23,42,0.12)] overflow-hidden">
            {/* Window Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-900 text-slate-200 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5 text-rose-400" />
                  CliniCore Workspace Preview
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/10 text-rose-200 px-2.5 py-1 rounded-full border border-white/10">
                  <Sparkles className="w-3 h-3 text-rose-400" />
                  Interactive Preview — Click a patient
                </span>
              </div>
            </div>

            {/* Bento Grid Content */}
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 bg-slate-50/70">
              {/* Left: Today's OPD Queue */}
              <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/80 p-4 space-y-3 shadow-2xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-rose-600" />
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Today&apos;s OPD Queue
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full">
                    3 Tokens
                  </span>
                </div>

                <div className="space-y-2">
                  {PREVIEW_QUEUE.map((item, idx) => (
                    <button
                      key={item.token}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        selectedIdx === idx
                          ? 'bg-rose-50/70 border-rose-300 shadow-xs'
                          : 'bg-slate-50/70 border-slate-200/70 hover:bg-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono font-bold text-rose-600">
                            {item.token}
                          </span>
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {item.name}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            ({item.ageGender})
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          {item.symptoms.join(' • ')}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.statusStyle}`}
                      >
                        {item.status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Vitals + e-Prescription Bento */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-rose-600" />
                      <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                        Patient Vitals &amp; Intake
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 font-mono">
                      {activePatient.vitals}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activePatient.symptoms.map((sym) => (
                      <span
                        key={sym}
                        className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200/70"
                      >
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex-1 rounded-2xl bg-white border border-slate-200/80 p-4 shadow-2xs flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-rose-600" />
                        <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                          Digital e-Prescription (Rx)
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                        <Printer className="w-3.5 h-3.5 text-rose-600" />
                        Printable Slip
                      </span>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                      <p className="text-[11px] font-semibold text-slate-500 mb-1">
                        Prescribed for {activePatient.name} ({activePatient.token})
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900">
                        {activePatient.rx}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                    <span className="text-[11px] text-slate-500">
                      Browser-isolated session • Auto-clears on tab close
                    </span>
                    <button
                      type="button"
                      onClick={onOpenDemo}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-rose-600 px-4 py-2 rounded-xl transition-colors cursor-pointer"
                    >
                      <span>Launch Full Dashboard</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
