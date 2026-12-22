import React, { useState } from 'react';
import { 
  User, 
  Building2, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

export const PracticeSolutions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'doctor' | 'clinic' | 'growing'>('clinic');

  const solutions = [
    {
      id: 'doctor',
      title: 'Individual Doctors',
      icon: User,
      subtitle: 'For Solo Doctors',
      description: 'Manage your patients, consultations, medical cases, prescriptions, follow-ups, and billing from one simple workspace.',
      benefits: [
        'Patient Management',
        'Appointment Management',
        'Patient Medical History',
        'Doctor Consultation',
        'Medical Case Management',
        'Digital Prescriptions',
        'Follow-up Tracking',
        'Basic Billing'
      ],
      ctaText: 'Explore Doctor Workflow'
    },
    {
      id: 'clinic',
      title: 'Small Clinics',
      icon: Building2,
      subtitle: 'For Small Clinic Teams',
      description: 'Coordinate doctors and clinic staff while keeping patients, appointments, consultations, cases, and billing organized.',
      benefits: [
        'Multi-Doctor Appointment Management',
        'Staff Roles & Permissions',
        'Waiting Queue',
        'Patient Records',
        'Case Management',
        'Doctor Schedules',
        'Billing & Payments',
        'Practice Reports'
      ],
      ctaText: 'Explore Clinic Workflow'
    },
    {
      id: 'growing',
      title: 'Growing Practices',
      icon: TrendingUp,
      subtitle: 'For Growing Clinics',
      description: 'Start with a simple workflow and expand your practice with additional doctors, staff, reports, and management capabilities.',
      benefits: [
        'Additional Doctors & Staff',
        'Advanced Staff Management',
        'Advanced Reports & Analytics',
        'Follow-up Management',
        'Advanced Billing',
        'Document Management',
        'Practice Insights',
        'Flexible Practice Settings'
      ],
      ctaText: 'Explore Growth Workflow'
    }
  ];

  return (
    <section id="solutions" className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            BUILT FOR YOUR PRACTICE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            Everything Your Practice Needs. Nothing You Don't.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            "Whether you're a solo doctor or managing a small clinic team, MyClinic One keeps your daily practice workflow simple and organized."
          </p>
        </div>

        {/* 3 Solution Cards */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((sol) => {
            const Icon = sol.icon;
            const isSelected = activeTab === sol.id;

            return (
              <div
                key={sol.id}
                onClick={() => setActiveTab(sol.id as any)}
                className={`p-8 rounded-3xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-800 shadow-2xl scale-[1.02]'
                    : 'bg-slate-50 text-slate-900 border-slate-200/90 hover:bg-white hover:border-slate-300 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${
                      isSelected ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30' : 'bg-sky-100 text-sky-700'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {sol.id === 'clinic' && (
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
                        isSelected ? 'bg-emerald-950 text-emerald-300 border-emerald-800' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}>
                        Primary Target
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-extrabold font-['Plus_Jakarta_Sans'] mb-2">
                    {sol.title}
                  </h3>

                  <p className={`text-xs font-semibold mb-4 ${isSelected ? 'text-sky-300' : 'text-slate-500'}`}>
                    {sol.subtitle}
                  </p>

                  <p className={`text-xs leading-relaxed mb-6 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                    {sol.description}
                  </p>

                  <ul className="space-y-2 text-xs">
                    {sol.benefits.map((b, i) => (
                      <li key={i} className="flex items-center gap-2 font-medium">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSelected ? 'text-teal-400' : 'text-emerald-600'}`} />
                        <span className={isSelected ? 'text-slate-200' : 'text-slate-700'}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`mt-8 pt-4 border-t flex items-center justify-between text-xs font-bold ${
                  isSelected ? 'border-slate-800 text-sky-400' : 'border-slate-200 text-sky-600'
                }`}>
                  <span>{sol.ctaText} →</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
