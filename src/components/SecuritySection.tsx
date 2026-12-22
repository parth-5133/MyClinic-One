import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Key, 
  Server, 
  History, 
  CloudCheck
} from 'lucide-react';

export const SecuritySection: React.FC = () => {
  const securityFeatures = [
    {
      icon: Lock,
      title: 'Secure Login',
      desc: 'Secure authentication helps protect doctor and staff accounts from unauthorized access.'
    },
    {
      icon: Key,
      title: 'Role-Based Access',
      desc: 'Give doctors, receptionists, nurses, accountants, and other staff access based on their responsibilities.'
    },
    {
      icon: ShieldCheck,
      title: 'Protected Patient Records',
      desc: 'Keep patient information, medical history, cases, prescriptions, and documents protected within the practice system.'
    },
    {
      icon: History,
      title: 'Activity Tracking',
      desc: 'Track important actions performed by authorized users across your clinic.'
    },
    {
      icon: CloudCheck,
      title: 'Data Backups',
      desc: "Regular backups help protect your clinic's information and support reliable data recovery."
    },
    {
      icon: Server,
      title: 'Secure Cloud Access',
      desc: 'Access your practice management system securely from supported devices and locations.'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-300 bg-rose-950/80 px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-rose-500/30">
            SECURITY & PRIVACY
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
            Your Patients' Data Deserves to Be Protected.
          </h2>
          <p className="text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            "MyClinic One is designed with practical security and privacy controls to help doctors and clinics protect sensitive patient information."
          </p>
        </div>

        {/* Security Feature Grid */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFeatures.map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/80 hover:border-rose-500/50 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center font-bold mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-['Plus_Jakarta_Sans']">
                  {sec.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {sec.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 p-4 bg-slate-800/90 rounded-2xl border border-slate-700 flex items-center justify-center text-center text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-slate-200">
              Privacy-focused practice management designed for doctors and clinic teams.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
