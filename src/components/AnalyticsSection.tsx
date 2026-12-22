import React from 'react';
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  FolderKanban,
  TrendingUp
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  AreaChart,
  Area,
  LineChart,
  Line
} from 'recharts';

export const AnalyticsSection: React.FC = () => {
  // Mock Data for the 4 charts
  const CHART_DATA_APPOINTMENTS = [
    { day: 'Mon', scheduled: 20, completed: 18 },
    { day: 'Tue', scheduled: 25, completed: 22 },
    { day: 'Wed', scheduled: 22, completed: 21 },
    { day: 'Thu', scheduled: 30, completed: 28 },
    { day: 'Fri', scheduled: 28, completed: 25 },
    { day: 'Sat', scheduled: 15, completed: 14 },
    { day: 'Sun', scheduled: 5, completed: 5 }
  ];

  const CHART_DATA_PATIENTS = [
    { month: 'Mar', new: 30, returning: 120 },
    { month: 'Apr', new: 40, returning: 140 },
    { month: 'May', new: 35, returning: 160 },
    { month: 'Jun', new: 50, returning: 180 },
    { month: 'Jul', new: 45, returning: 210 },
    { month: 'Aug', new: 55, returning: 240 }
  ];

  const CHART_DATA_CASES = [
    { month: 'Mar', active: 25, completed: 12 },
    { month: 'Apr', active: 30, completed: 18 },
    { month: 'May', active: 35, completed: 22 },
    { month: 'Jun', active: 32, completed: 25 },
    { month: 'Jul', active: 38, completed: 28 },
    { month: 'Aug', active: 42, completed: 35 }
  ];

  const CHART_DATA_BILLING = [
    { month: 'Mar', billing: 80000, revenue: 75000 },
    { month: 'Apr', billing: 95000, revenue: 90000 },
    { month: 'May', billing: 110000, revenue: 100000 },
    { month: 'Jun', billing: 125000, revenue: 120000 },
    { month: 'Jul', billing: 140000, revenue: 135000 },
    { month: 'Aug', billing: 150000, revenue: 145000 }
  ];

  const formatRupee = (val: number) => {
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <section id="analytics" className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            PRACTICE OVERVIEW
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            See Your Practice at a Glance.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            "Track patients, appointments, consultations, active cases, follow-ups, and billing from one simple dashboard."
          </p>
        </div>

        {/* Recharts Analytics Dashboard */}
        <div className="mt-10 bg-slate-50 border border-slate-200 rounded-3xl p-6 lg:p-8 shadow-xl space-y-8">
          
          {/* Top Key Performance Metric Strip */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">Total Patients</span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block">1,248</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">Today's Appointments</span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block">18</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">Active Cases</span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block">42</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">Follow-ups Due</span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block">12</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">Revenue This Month</span>
              <span className="text-2xl font-extrabold text-sky-700 mt-1 block">{formatRupee(124500)}</span>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Chart 1: Appointment Overview */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 text-sm sm:text-base font-['Plus_Jakarta_Sans']">
                  Appointment Overview
                </h4>
                <p className="text-xs text-slate-500">Scheduled vs Completed appointments</p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CHART_DATA_APPOINTMENTS}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                    />
                    <Bar dataKey="scheduled" fill="#fb7185" radius={[4, 4, 0, 0]} name="Scheduled" />
                    <Bar dataKey="completed" fill="#0d9488" radius={[4, 4, 0, 0]} name="Completed" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Patient Overview */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 text-sm sm:text-base font-['Plus_Jakarta_Sans']">
                  Patient Overview
                </h4>
                <p className="text-xs text-slate-500">New vs Returning Patients</p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CHART_DATA_PATIENTS}>
                    <defs>
                      <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#e11d48" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorReturning" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="new" stroke="#e11d48" strokeWidth={2} fillOpacity={1} fill="url(#colorNew)" name="New Patients" />
                    <Area type="monotone" dataKey="returning" stroke="#0d9488" strokeWidth={2} fillOpacity={1} fill="url(#colorReturning)" name="Returning Patients" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 3: Case Overview */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 text-sm sm:text-base font-['Plus_Jakarta_Sans']">
                  Case Overview
                </h4>
                <p className="text-xs text-slate-500">Active vs Completed Cases</p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CHART_DATA_CASES}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                    />
                    <Bar dataKey="active" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Active Cases" />
                    <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} name="Completed Cases" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 4: Billing & Revenue Overview */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 text-sm sm:text-base font-['Plus_Jakarta_Sans']">
                  Billing & Revenue Overview
                </h4>
                <p className="text-xs text-slate-500">Monthly billing and revenue</p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={CHART_DATA_BILLING}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
                    <YAxis tickFormatter={(v) => `₹${(v / 1000)}k`} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
                    <Tooltip 
                      formatter={(value: any) => formatRupee(Number(value))}
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                    />
                    <Line type="monotone" dataKey="billing" stroke="#f97316" strokeWidth={3} name="Total Billed" dot={false} />
                    <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} name="Collected Revenue" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
