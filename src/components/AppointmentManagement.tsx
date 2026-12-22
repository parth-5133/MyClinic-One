import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Plus, 
  Filter, 
  Info
} from 'lucide-react';

export type LocalAppointmentStatus = 'Scheduled' | 'Checked In' | 'Waiting' | 'In Consultation' | 'Completed' | 'Cancelled';

interface LocalAppointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  phone: string;
  doctorName: string;
  time: string;
  type: 'General Consultation' | 'Follow-up' | 'New Patient Consultation' | 'Routine Check-up';
  status: LocalAppointmentStatus;
  tokenNumber: number;
  notes: string;
}

const SAMPLE_APPOINTMENTS: LocalAppointment[] = [
  {
    id: 'apt-1',
    patientId: 'PAT-001',
    patientName: 'Ananya Patel',
    patientAge: 34,
    patientGender: 'Female',
    phone: '6355048196',
    doctorName: 'Dr. Rajesh Mehta (General Physician)',
    time: '10:00 AM',
    type: 'General Consultation',
    status: 'In Consultation',
    tokenNumber: 1,
    notes: 'Logged by staff.'
  },
  {
    id: 'apt-2',
    patientId: 'PAT-002',
    patientName: 'Rahul Shah',
    patientAge: 42,
    patientGender: 'Male',
    phone: '6355048196',
    doctorName: 'Dr. Amit Patel (Internal Medicine)',
    time: '10:15 AM',
    type: 'Follow-up',
    status: 'Waiting',
    tokenNumber: 2,
    notes: 'Waiting in queue.'
  },
  {
    id: 'apt-3',
    patientId: 'PAT-003',
    patientName: 'Priya Mehta',
    patientAge: 28,
    patientGender: 'Female',
    phone: '6355048196',
    doctorName: 'Dr. Rajesh Mehta (General Physician)',
    time: '10:30 AM',
    type: 'New Patient Consultation',
    status: 'Checked In',
    tokenNumber: 3,
    notes: 'Arrived at front-desk.'
  },
  {
    id: 'apt-4',
    patientId: 'PAT-004',
    patientName: 'Amit Joshi',
    patientAge: 50,
    patientGender: 'Male',
    phone: '6355048196',
    doctorName: 'Dr. Amit Patel (Internal Medicine)',
    time: '11:00 AM',
    type: 'Routine Check-up',
    status: 'Scheduled',
    tokenNumber: 4,
    notes: 'Scheduled slot.'
  },
  {
    id: 'apt-5',
    patientId: 'PAT-005',
    patientName: 'Neha Patel',
    patientAge: 31,
    patientGender: 'Female',
    phone: '6355048196',
    doctorName: 'Dr. Rajesh Mehta (General Physician)',
    time: '11:15 AM',
    type: 'Follow-up',
    status: 'Completed',
    tokenNumber: 5,
    notes: 'Consultation done.'
  },
  {
    id: 'apt-6',
    patientId: 'PAT-006',
    patientName: 'Kunal Shah',
    patientAge: 45,
    patientGender: 'Male',
    phone: '6355048196',
    doctorName: 'Dr. Amit Patel (Internal Medicine)',
    time: '11:30 AM',
    type: 'General Consultation',
    status: 'Cancelled',
    tokenNumber: 6,
    notes: 'Cancelled by staff.'
  }
];

export const AppointmentManagement: React.FC = () => {
  const [appointments, setAppointments] = useState<LocalAppointment[]>(SAMPLE_APPOINTMENTS);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPatientName, setNewPatientName] = useState('');
  const [newTime, setNewTime] = useState('11:45 AM');
  const [newDoctor, setNewDoctor] = useState('Dr. Rajesh Mehta (General Physician)');
  const [newType, setNewType] = useState<'General Consultation' | 'Follow-up' | 'New Patient Consultation' | 'Routine Check-up'>('General Consultation');

  const updateAppointmentStatus = (id: string, status: LocalAppointmentStatus) => {
    setAppointments(prev =>
      prev.map(apt => (apt.id === id ? { ...apt, status } : apt))
    );
  };

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName) return;

    const newApt: LocalAppointment = {
      id: `apt-${Date.now()}`,
      patientId: `PAT-00${appointments.length + 1}`,
      patientName: newPatientName,
      patientAge: 35,
      patientGender: 'Male',
      phone: '6355048196',
      doctorName: newDoctor,
      time: newTime,
      type: newType,
      status: 'Scheduled',
      tokenNumber: appointments.length + 1,
      notes: 'Added by receptionist.'
    };

    setAppointments([...appointments, newApt]);
    setNewPatientName('');
    setShowAddModal(false);
  };

  const filteredAppointments = appointments.filter(apt => {
    if (filterStatus === 'ALL') return true;
    return apt.status === filterStatus;
  });

  const getStatusBadge = (status: LocalAppointmentStatus) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Checked In':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'Waiting':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'In Consultation':
        return 'bg-orange-50 text-orange-700 border-orange-200 animate-pulse';
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <section id="appointments" className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Explicit Rule Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            STAFF-MANAGED APPOINTMENTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            Manage Appointments and Keep Your Clinic Moving.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            "Doctors and authorized clinic staff can create appointments, manage check-ins, organize the waiting queue, and keep each appointment moving through the clinic workflow."
          </p>

          {/* Explicit Clarification Notice */}
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 p-3 rounded-2xl text-xs text-amber-900 text-left">
            <Info className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <span className="font-bold block">Important Product Note:</span>
              <span>"Appointments are created and managed by authorized doctors and clinic staff. Patients do not book appointments directly through MyClinic One."</span>
            </div>
          </div>
        </div>

        {/* Calendar / Queue Interactive Component Container */}
        <div className="mt-12 bg-slate-50 border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-xl">
          
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-slate-500" /> Filter Status:
              </span>
              {['ALL', 'Scheduled', 'Checked In', 'Waiting', 'In Consultation', 'Completed', 'Cancelled'].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-lg transition-all ${
                    filterStatus === st
                      ? 'bg-rose-600 text-white font-bold shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              title="Create an appointment for a patient and assign a doctor."
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 px-3.5 py-2 rounded-xl shadow-xs transition-colors self-end sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Book Staff Appointment</span>
            </button>
          </div>

          {/* Queue List Table */}
          <div className="mt-4 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/80 text-[11px] font-bold text-slate-500 uppercase border-b border-slate-200">
                    <th className="py-3 px-4">Token #</th>
                    <th className="py-3 px-4">Patient</th>
                    <th className="py-3 px-4">Appointment Time</th>
                    <th className="py-3 px-4">Assigned Doctor</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Staff Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8 text-slate-400">
                        No appointments match the selected filter.
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-sky-50/40 transition-colors">
                        <td className="py-3 px-4 font-extrabold text-slate-900">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center inline-flex">
                            #{apt.tokenNumber}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900 text-sm">{apt.patientName}</div>
                          <div className="text-[11px] text-slate-500">{apt.patientAge}y, {apt.patientGender} • {apt.phone}</div>
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-800">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-sky-600" />
                            <span>{apt.time}</span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-normal">{apt.type}</span>
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-700">
                          {apt.doctorName}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border ${getStatusBadge(apt.status)}`}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1 justify-end">
                            {apt.status === 'Scheduled' && (
                              <button
                                onClick={() => updateAppointmentStatus(apt.id, 'Checked In')}
                                className="bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 font-bold px-2.5 py-1 rounded-lg transition-colors text-[11px]"
                              >
                                Check In
                              </button>
                            )}
                            {apt.status === 'Checked In' && (
                              <button
                                onClick={() => updateAppointmentStatus(apt.id, 'Waiting')}
                                className="bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 font-bold px-2.5 py-1 rounded-lg transition-colors text-[11px]"
                              >
                                Move to Waiting
                              </button>
                            )}
                            {apt.status === 'Waiting' && (
                              <button
                                onClick={() => updateAppointmentStatus(apt.id, 'In Consultation')}
                                className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold px-2.5 py-1 rounded-lg transition-colors text-[11px]"
                              >
                                Call Patient
                              </button>
                            )}
                            {apt.status === 'In Consultation' && (
                              <button
                                onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold px-2.5 py-1 rounded-lg transition-colors text-[11px]"
                              >
                                Mark Complete
                              </button>
                            )}
                            {apt.status === 'Completed' && (
                              <span className="text-slate-400 text-[11px] font-semibold pr-2">View Case</span>
                            )}
                            {apt.status === 'Cancelled' && (
                              <span className="text-slate-400 text-[11px] font-semibold pr-2">No Action</span>
                            )}
                            
                            <select
                              value={apt.status}
                              onChange={(e) => updateAppointmentStatus(apt.id, e.target.value as LocalAppointmentStatus)}
                              className="text-[11px] bg-white border border-slate-200 rounded-lg px-2 py-1 font-medium text-slate-700 hover:border-slate-300"
                            >
                              <option value="Scheduled">Scheduled</option>
                              <option value="Checked In">Checked In</option>
                              <option value="Waiting">Waiting</option>
                              <option value="In Consultation">In Consultation</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

      {/* Staff Add Appointment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Calendar className="w-5 h-5 text-sky-600" /> Book Staff Appointment
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-800 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddAppointment} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Patient Full Name:</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Shah"
                  value={newPatientName}
                  onChange={(e) => setNewPatientName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-sky-500 text-slate-900 font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Time Slot:</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-sky-500 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Doctor:</label>
                  <select
                    value={newDoctor}
                    onChange={(e) => setNewDoctor(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden font-medium"
                  >
                    <option value="Dr. Rajesh Mehta (General Physician)">Dr. Rajesh Mehta</option>
                    <option value="Dr. Amit Patel (Internal Medicine)">Dr. Amit Patel</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Appointment Type:</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden font-medium"
                >
                  <option value="General Consultation">General Consultation</option>
                  <option value="Follow-up">Follow-up</option>
                  <option value="New Patient Consultation">New Patient Consultation</option>
                  <option value="Routine Check-up">Routine Check-up</option>
                </select>
              </div>

              <div className="p-2.5 bg-sky-50 rounded-xl text-[11px] text-sky-800 font-medium border border-sky-200">
                Logged as receptionist front-desk entry. Patient token will be automatically assigned.
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-xs"
                >
                  Add to Queue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

