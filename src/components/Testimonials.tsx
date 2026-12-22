import React from 'react';
import { Star, Stethoscope, Quote, Building2, MapPin } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Trusted by Doctors and Small Clinics
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            Designed for Doctors. Built for Clinical Teams.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            "MyClinic One brings patients, appointments, consultations, medical cases, prescriptions, follow-ups, and billing into one simple workflow for doctors and clinic staff."
          </p>
        </div>

        {/* Testimonials Cards */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-xs hover:border-rose-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5 bg-rose-50/80 border border-rose-100 text-[10px] font-bold text-rose-700 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {t.metrics}
                  </div>
                  <Quote className="w-6 h-6 text-rose-200" />
                </div>

                <p className="text-xs text-slate-700 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center gap-3.5">
                <img
                  src={t.avatar}
                  alt={t.doctorName}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-rose-200"
                />
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm font-['Plus_Jakarta_Sans']">
                    {t.doctorName}
                  </h4>
                  <p className="text-xs text-rose-700 font-semibold">{t.specialty}</p>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {t.clinicName} • {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
