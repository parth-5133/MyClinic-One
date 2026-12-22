import React, { useState } from 'react';
import {
  Users,
  CalendarPlus,
  Stethoscope,
  Clock,
  FileText,
  Building2,
  CheckCircle,
  ArrowRight,
  X,
} from 'lucide-react';

export const PlatformOverview: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  const features = [
    {
      id: 1,
      title: 'OPD Queue & Overview',
      icon: Clock,
      badge: 'Live Queue',
      span: 'lg:col-span-2',
      shortDesc: 'Track today’s OPD waiting queue, active consultations, and completed visits in real time.',
      details: [
        'Token number generation',
        'Waiting, In Consultation & Completed status',
        'Quick search across queue',
        'One-click Consult & Write Rx',
        'Live OPD badge count in sidebar',
      ],
      previewStat: 'Real-Time Queue Tracking',
    },
    {
      id: 2,
      title: 'New OPD & Follow-Up Intake',
      icon: CalendarPlus,
      badge: 'Appointments',
      span: 'lg:col-span-1',
      shortDesc: 'Register walk-in patients or check in existing follow-up patients in seconds.',
      details: [
        'Quick symptom chips (Fever, Cough, Headache, etc.)',
        'Vitals capture (BP, Temp, SpO2)',
        'Consultation fee entry',
        'Existing patient search for follow-ups',
        'Automatic UHID & token assignment',
      ],
      previewStat: 'Fast Walk-in & Follow-up',
    },
    {
      id: 3,
      title: 'Doctor Consultation & e-Rx',
      icon: Stethoscope,
      badge: 'Clinical Rx',
      span: 'lg:col-span-1',
      shortDesc: 'Record vitals, diagnosis, prescribed medicines, lab orders, and print clean Rx slips.',
      details: [
        'Quick diagnosis & medicine presets',
        'Dosage (1-0-1, 1-1-1, SOS) & timing options',
        'Lab test chips & custom investigations',
        'Patient advice & follow-up schedule',
        'Printable digital e-Prescription slip',
      ],
      previewStat: 'Digital e-Prescriptions',
    },
    {
      id: 4,
      title: 'Registered Patients Directory',
      icon: Users,
      badge: 'Patient Records',
      span: 'lg:col-span-2',
      shortDesc: 'Keep every patient’s UHID, contact details, latest vitals, and primary condition organized.',
      details: [
        'Auto-saved UHID patient records',
        'Age, gender & phone number',
        'Last visit date & recorded vitals',
        'Primary condition summary',
        'Instant search by name or UHID',
      ],
      previewStat: 'Organized Patient Registry',
    },
    {
      id: 5,
      title: 'Rx History (By Date)',
      icon: FileText,
      badge: 'History',
      span: 'lg:col-span-2',
      shortDesc: 'Browse past consultations and prescriptions grouped by date with printable slips.',
      details: [
        'Date-wise prescription archive',
        'Diagnosis & medicine breakdown',
        'Recorded vitals & lab orders',
        'Filter by patient or Rx number',
        'Re-open or print any past Rx',
      ],
      previewStat: 'Date-Wise Rx Archive',
    },
    {
      id: 6,
      title: 'Clinic Profile & OPD Timings',
      icon: Building2,
      badge: 'Clinic Setup',
      span: 'lg:col-span-1',
      shortDesc: 'Manage your clinic address, registration year, morning/evening OPD hours, and services.',
      details: [
        'Clinic address & registration year',
        'Morning & evening OPD schedule',
        'Editable list of clinic services',
        'Displayed on printed Rx slips',
        'Saved in your browser session',
      ],
      previewStat: 'Customizable Settings',
    },
  ];

  const activeFeatureObj = features.find((f) => f.id === selectedFeature);

  return (
    <section id="features" className="py-16 lg:py-24 bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200/80 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            INSIDE THE CLINICAL WORKSPACE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            Everything Inside Your Clinic Dashboard.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every module below is live inside the Book a Demo workspace—running directly in your browser session.
          </p>
        </div>

        {/* 2027 Bento Grid */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                onClick={() => setSelectedFeature(feat.id)}
                className={`group relative bg-gradient-to-b from-slate-50/90 to-white hover:from-white hover:to-rose-50/20 p-6 sm:p-7 rounded-3xl border border-slate-200/90 hover:border-rose-300 shadow-2xs hover:shadow-[0_20px_50px_-15px_rgba(225,29,72,0.12)] transition-all duration-300 cursor-pointer flex flex-col justify-between ${feat.span}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-600/10 to-orange-500/10 text-rose-600 border border-rose-200/60 flex items-center justify-center group-hover:from-rose-600 group-hover:to-orange-600 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-200/80 uppercase tracking-wider">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 font-['Plus_Jakarta_Sans'] group-hover:text-rose-700 transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {feat.shortDesc}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {feat.details.slice(0, 3).map((d, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-rose-600">
                  <span>{feat.previewStat}</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Details <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {activeFeatureObj && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in duration-200">
              <button
                onClick={() => setSelectedFeature(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-600 to-orange-600 text-white flex items-center justify-center">
                  <activeFeatureObj.icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">
                    {activeFeatureObj.badge}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
                    {activeFeatureObj.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                {activeFeatureObj.shortDesc}
              </p>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 mb-6">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Included Capabilities:
                </h4>
                <ul className="space-y-2">
                  {activeFeatureObj.details.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedFeature(null)}
                  className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-rose-600 transition-colors cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
