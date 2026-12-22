import React, { useState } from 'react';
import {
  LogIn,
  UserPlus,
  Stethoscope,
  FileText,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(2);

  const steps = [
    {
      step: '01',
      title: 'Direct Clinic Login',
      desc: 'Open Book a Demo and sign in directly without any registration or backend setup.',
      icon: LogIn,
      highlights: [
        'No Registration Required',
        'Browser Session Isolation',
        'Instant Dashboard Access',
      ],
    },
    {
      step: '02',
      title: 'Add OPD or Follow-Up Patient',
      desc: 'Register a new walk-in patient or check in an existing patient with vitals and symptoms.',
      icon: UserPlus,
      highlights: [
        'Automatic Token Number',
        'Vitals (BP, Temp, SpO2)',
        'Quick Symptom Chips',
      ],
    },
    {
      step: '03',
      title: 'Consult & Write e-Rx',
      desc: 'Enter diagnosis, prescribe medicines with dosage and timing, order labs, and print the Rx slip.',
      icon: Stethoscope,
      highlights: [
        'Dosage & Timing Presets',
        'Lab Orders & Advice',
        'Printable e-Prescription',
      ],
    },
    {
      step: '04',
      title: 'Track Records & Clinic Profile',
      desc: 'Review registered patients, browse date-wise Rx history, and configure OPD timings.',
      icon: FileText,
      highlights: [
        'Registered Patients List',
        'Date-Wise Rx History',
        'Clinic Timings & Services',
      ],
    },
  ];

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200/80 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            HOW THE DASHBOARD WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            From Check-In to Printed Rx in Four Steps.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            A streamlined clinical workflow designed for fast daily OPD consultations.
          </p>
        </div>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isSelected = activeStep === idx;

            return (
              <div
                key={s.step}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-rose-400 shadow-[0_20px_50px_-15px_rgba(225,29,72,0.18)] ring-2 ring-rose-500/20 -translate-y-1'
                    : 'bg-white/80 backdrop-blur-xs border-slate-200/90 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-2xl font-black bg-gradient-to-r from-rose-600 to-orange-500 bg-clip-text text-transparent font-mono">
                      {s.step}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-2xl border flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-gradient-to-br from-rose-600 to-orange-600 text-white border-transparent shadow-sm'
                          : 'bg-rose-50 text-rose-600 border-rose-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 font-['Plus_Jakarta_Sans']">
                    {s.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-5">
                    {s.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  {s.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                  {idx < steps.length - 1 && (
                    <div className="hidden lg:flex items-center justify-end pt-2 text-rose-400">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
