import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Lock
} from 'lucide-react';

interface LocalStaff {
  id: string;
  name: string;
  role: 'Doctor' | 'Receptionist' | 'Nurse' | 'Assistant' | 'Accountant' | 'Clinic Admin';
  department: string;
  avatar: string;
  permissions: string[];
}

const LOCAL_STAFF: LocalStaff[] = [
  {
    id: 's1',
    name: 'Dr. Rajesh Mehta',
    role: 'Doctor',
    department: 'Ahmedabad',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
    permissions: [
      'Patient Records',
      'Medical History',
      'Consultations',
      'Medical Cases',
      'Prescriptions',
      'Follow-ups'
    ]
  },
  {
    id: 's2',
    name: 'Priya Shah',
    role: 'Receptionist',
    department: 'Ahmedabad',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    permissions: [
      'Patient Registration',
      'Appointments',
      'Check-in',
      'Waiting Queue',
      'Basic Patient Information',
      'Billing'
    ]
  },
  {
    id: 's3',
    name: 'Neha Patel',
    role: 'Nurse',
    department: 'Ahmedabad',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
    permissions: [
      'Patient Information',
      'Appointments',
      'Check-in',
      'Vitals',
      'Clinical Support'
    ]
  },
  {
    id: 's4',
    name: 'Amit Joshi',
    role: 'Assistant',
    department: 'Ahmedabad',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80',
    permissions: [
      'Patient Information',
      'Appointments',
      'Documents',
      'Follow-ups'
    ]
  },
  {
    id: 's5',
    name: 'Kunal Shah',
    role: 'Accountant',
    department: 'Ahmedabad',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    permissions: [
      'Billing',
      'Invoices',
      'Payments',
      'Pending Payments',
      'Billing Reports'
    ]
  },
  {
    id: 's6',
    name: 'Riya Mehta',
    role: 'Clinic Admin',
    department: 'Ahmedabad',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    permissions: [
      'Doctor Management',
      'Staff Management',
      'Roles & Permissions',
      'Clinic Settings',
      'Practice Reports'
    ]
  }
];

export const StaffManagement: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string>('All');
  const [inspectStaff, setInspectStaff] = useState<LocalStaff>(LOCAL_STAFF[0]);

  const roles = ['All', 'Doctor', 'Receptionist', 'Nurse', 'Assistant', 'Accountant', 'Clinic Admin'];

  const filteredStaff = selectedRole === 'All'
    ? LOCAL_STAFF
    : LOCAL_STAFF.filter(s => s.role === selectedRole);

  return (
    <section id="staff" className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            STAFF MANAGEMENT & PERMISSIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            Give Every Team Member the Right Access.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            "Manage doctors and clinic staff with role-based permissions, so everyone can access only the information and tools they need for their work."
          </p>
        </div>

        {/* Role Matrix Controls */}
        <div className="mt-10 flex items-center justify-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-500 mr-2">Filter Role:</span>
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRole(r)}
              className={`text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all ${
                selectedRole === r
                  ? 'bg-slate-900 text-white shadow-xs font-extrabold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Staff Cards & RBAC Matrix Display */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Staff Roster */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredStaff.map((staff) => {
              const isSelected = inspectStaff.id === staff.id;
              const isDoctor = staff.role === 'Doctor';
              return (
                <div
                  key={staff.id}
                  onClick={() => setInspectStaff(staff)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-rose-50/80 border-rose-400 shadow-lg shadow-rose-500/10 ring-2 ring-rose-500/20'
                      : isDoctor
                      ? 'bg-slate-50 border-rose-100 hover:bg-white hover:border-rose-300'
                      : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={staff.avatar}
                      alt={staff.name}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-sm">{staff.name}</h4>
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      </div>
                      <span className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded inline-block mt-0.5">
                        {staff.role}
                      </span>
                      <p className="text-[11px] text-slate-500 font-medium mt-1">{staff.department}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
                    <span>{staff.permissions.length} Active Permissions</span>
                    <span className="font-bold text-rose-600">Inspect RBAC →</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Role-Based Access Inspector Card */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <img
                  src={inspectStaff.avatar}
                  alt={inspectStaff.name}
                  className="w-12 h-12 rounded-xl object-cover border-2 border-sky-400"
                />
                <div>
                  <h4 className="font-extrabold text-base text-white">{inspectStaff.name}</h4>
                  <p className="text-xs text-sky-300 font-bold">{inspectStaff.role} • {inspectStaff.department}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-300 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                Active Staff
              </span>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Granted Permissions:
              </h5>
              <div className="space-y-2 text-xs">
                {inspectStaff.permissions.map((perm, idx) => (
                  <div key={idx} className="p-2.5 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-between">
                    <span className="font-semibold text-slate-200">{perm}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-xs text-center text-slate-400">
              Access is based on the user's assigned role and clinic permissions.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
