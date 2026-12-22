import React, { useState } from 'react';
import { 
  FileWarning, 
  Clock, 
  History, 
  Users2, 
  Receipt, 
  CheckCircle2, 
  XCircle,
  ArrowRight
} from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const [activeCard, setActiveCard] = useState<number>(0);

  const problems = [
    {
      id: 0,
      icon: FileWarning,
      title: 'Scattered Patient Records',
      problem: 'Patient information, previous visits, medical history, and active cases are often difficult to find when everything is managed across separate files and registers.',
      solution: 'Keep patient profiles, medical history, visits, cases, prescriptions, and follow-ups organized in one place.',
      tag: 'Data Organization'
    },
    {
      id: 1,
      icon: Clock,
      title: 'Appointment & Waiting Queue Challenges',
      problem: 'Managing appointments, doctor schedules, check-ins, and waiting queues manually can create confusion at the front desk.',
      solution: 'Create staff-managed appointments, assign doctors, track check-ins, and manage the waiting queue from one workspace.',
      tag: 'Front-Desk Flow'
    },
    {
      id: 2,
      icon: History,
      title: 'Keeping Patient Cases Organized',
      problem: 'Previous symptoms, diagnoses, treatment notes, prescriptions, and follow-ups can be difficult to track across multiple patient visits.',
      solution: 'Keep the complete patient case history connected across consultations, treatment, prescriptions, and follow-ups.',
      tag: 'Clinical Care'
    },
    {
      id: 3,
      icon: Users2,
      title: 'Staff Coordination Issues',
      problem: 'Doctors and clinic staff need different information and responsibilities, making it difficult to keep everyone working from the same workflow.',
      solution: 'Assign role-based access so doctors, receptionists, nurses, assistants, and accountants can access the tools they need.',
      tag: 'Team Operations'
    },
    {
      id: 4,
      icon: Receipt,
      title: 'Billing Complexity',
      problem: 'Managing consultation charges, invoices, payments, and pending dues manually can make clinic billing difficult to track.',
      solution: 'Record consultations, generate invoices, track payments, and manage pending dues from one billing workspace.',
      tag: 'Clinic Revenue'
    }
  ];

  return (
    <section id="problems" className="py-16 lg:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            COMMON CLINIC CHALLENGES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            Running a Medical Practice Shouldn't Feel Complicated.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            "Small clinics often manage patients, appointments, clinical cases, staff, and billing across disconnected processes. MyClinic One brings these everyday workflows together in one simple system."
          </p>
        </div>

        {/* Interactive Grid Cards */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = activeCard === idx;

            return (
              <div
                key={item.id}
                onClick={() => setActiveCard(idx)}
                className={`p-6 rounded-2xl transition-all duration-200 cursor-pointer border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-rose-400 shadow-xl ring-2 ring-rose-500/20 scale-[1.02]'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold border border-rose-100">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-3 font-['Plus_Jakarta_Sans']">
                    {item.title}
                  </h3>

                  {/* Problem Red Box */}
                  <div className="p-3 bg-rose-50 rounded-xl border border-rose-100 mb-3 text-xs text-rose-900 flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-rose-700">The Problem:</span>
                      <p className="mt-0.5 leading-relaxed">{item.problem}</p>
                    </div>
                  </div>

                  {/* Solution Green Box */}
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-xs text-emerald-900 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-emerald-700">The MyClinic One Way:</span>
                      <p className="mt-0.5 leading-relaxed">{item.solution}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-rose-600">
                  <span>Explore Feature Solution →</span>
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
