import React from 'react';
import { Sparkles, Stethoscope, ShieldCheck, Layers } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: 'Easy to Use',
      desc: 'Simple workflows designed for doctors and clinic staff.'
    },
    {
      icon: Stethoscope,
      title: 'Built for Doctors',
      desc: 'Manage consultations, patient cases, prescriptions, and follow-ups in one workspace.'
    },
    {
      icon: ShieldCheck,
      title: 'Secure & Reliable',
      desc: 'Keep patient and clinic information protected with role-based access and secure infrastructure.'
    },
    {
      icon: Layers,
      title: 'Manage Your Practice in One Place',
      desc: 'Patients, appointments, cases, staff, prescriptions, follow-ups, and billing in one system.'
    }
  ];

  return (
    <section className="bg-white border-y border-slate-200/80 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div 
                key={idx}
                className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-rose-200 hover:bg-rose-50/40 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 font-bold">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-['Plus_Jakarta_Sans']">
                    {b.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
