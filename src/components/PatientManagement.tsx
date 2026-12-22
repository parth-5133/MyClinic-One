import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  CheckCircle2, 
  ShieldAlert, 
  Phone, 
  Mail, 
  MapPin, 
  FileSpreadsheet
} from 'lucide-react';

interface LocalVitals {
  bp: string;
  pulse: string;
  temp: string;
  spO2: string;
  weight: string;
}

interface LocalPatient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  bloodGroup: string;
  phone: string;
  email: string;
  address: string;
  totalVisits: number;
  allergies: string[];
  vitals: LocalVitals;
  medicalHistory: string[];
  activeCase: string;
  avatar: string;
}

const LOCAL_PATIENTS: LocalPatient[] = [
  {
    id: 'PAT-1024',
    name: 'Ananya Patel',
    age: 32,
    gender: 'Female',
    bloodGroup: 'B+',
    phone: '6355048196',
    email: 'ananya.patel@email.com',
    address: 'Ahmedabad, Gujarat',
    totalVisits: 8,
    allergies: ['Penicillin', 'Dust'],
    vitals: { bp: '118/76', pulse: '72', temp: '98.4', spO2: '99', weight: '58 kg' },
    medicalHistory: ['Migraine Aura', 'Mild Asthma'],
    activeCase: 'Chronic Migraine management.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'PAT-1025',
    name: 'Rahul Shah',
    age: 45,
    gender: 'Male',
    bloodGroup: 'O+',
    phone: '6355048196',
    email: 'rahul.shah@email.com',
    address: 'Ahmedabad, Gujarat',
    totalVisits: 4,
    allergies: ['Sulfa'],
    vitals: { bp: '120/80', pulse: '76', temp: '98.6', spO2: '98', weight: '72 kg' },
    medicalHistory: ['Hypertension'],
    activeCase: 'Blood Pressure tracking.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'PAT-1026',
    name: 'Priya Mehta',
    age: 28,
    gender: 'Female',
    bloodGroup: 'A+',
    phone: '6355048196',
    email: 'priya.mehta@email.com',
    address: 'Ahmedabad, Gujarat',
    totalVisits: 2,
    allergies: ['None'],
    vitals: { bp: '110/70', pulse: '70', temp: '98.1', spO2: '99', weight: '52 kg' },
    medicalHistory: ['Seasonal Allergies'],
    activeCase: 'Acute Sinusitis.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'PAT-1027',
    name: 'Amit Joshi',
    age: 50,
    gender: 'Male',
    bloodGroup: 'AB+',
    phone: '6355048196',
    email: 'amit.joshi@email.com',
    address: 'Ahmedabad, Gujarat',
    totalVisits: 12,
    allergies: ['Aspirin'],
    vitals: { bp: '128/84', pulse: '74', temp: '98.5', spO2: '97', weight: '80 kg' },
    medicalHistory: ['Type 2 Diabetes'],
    activeCase: 'Diabetic routine checkup.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  }
];

export const PatientManagement: React.FC = () => {
  const [selectedPatient, setSelectedPatient] = useState<LocalPatient>(LOCAL_PATIENTS[0]);
  const [activeSubTab, setActiveSubTab] = useState<'vitals' | 'history' | 'visits' | 'cases' | 'prescriptions' | 'documents' | 'followups'>('vitals');

  return (
    <section id="patient-management" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Split Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Product Showcase Copy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-700 text-xs font-bold px-3.5 py-1.5 rounded-full border border-rose-100">
              <Users className="w-3.5 h-3.5 text-rose-600" />
              <span>PATIENT RECORDS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans'] leading-tight">
              Everything About Your Patient, Organized in One Place.
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              "Access patient demographics, medical history, previous visits, active cases, prescriptions, documents, and follow-up information from one unified patient profile."
            </p>

            {/* List of Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                '✓ Patient Profile & MRN',
                '✓ Complete Medical History',
                '✓ Previous Visit History',
                '✓ Active Medical Cases',
                '✓ Prescription History',
                '✓ Patient Documents',
                '✓ Allergy Information',
                '✓ Follow-up History'
              ].map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold border border-rose-100">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-slate-900 block">Quick Patient Search</span>
                <span className="text-slate-500">Find patients quickly by name, mobile number, or MRN.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Realistic Interactive Patient Profile Dashboard Mockup */}
          <div className="lg:col-span-7 bg-slate-900 p-3 sm:p-4 rounded-3xl shadow-2xl border border-slate-800">
            
            {/* Header / Selector */}
            <div className="bg-slate-800 p-3 rounded-2xl mb-3 flex flex-wrap items-center justify-between gap-3 text-white">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-mono text-slate-300">Select Patient Profile:</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {LOCAL_PATIENTS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPatient(p)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                      selectedPatient.id === p.id
                        ? 'bg-rose-600 text-white shadow-xs font-bold'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {p.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Inner Dashboard Canvas */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 space-y-5 text-slate-900">
              
              {/* Profile Main Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3.5">
                  <img
                    src={selectedPatient.avatar}
                    alt={selectedPatient.name}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-rose-100 shadow-sm"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-extrabold text-slate-900">
                        {selectedPatient.name}
                      </h3>
                      <span className="text-xs font-bold text-rose-800 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                        {selectedPatient.id}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {selectedPatient.age} Years • {selectedPatient.gender} • Blood Group: <span className="font-bold text-rose-600">{selectedPatient.bloodGroup}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Active File
                  </span>
                  <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-semibold">
                    Visits: {selectedPatient.totalVisits}
                  </span>
                </div>
              </div>

              {/* Patient Contact & Allergy Alert Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                    <Phone className="w-3.5 h-3.5 text-slate-400" /> {selectedPatient.phone}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                    <Mail className="w-3.5 h-3.5 text-slate-400" /> {selectedPatient.email}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {selectedPatient.address}
                  </div>
                </div>

                <div className="bg-rose-50/70 p-3 rounded-xl border border-rose-200/80 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-rose-800 font-bold">
                    <ShieldAlert className="w-4 h-4 text-rose-600" /> Allergy Information:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPatient.allergies.map((all, idx) => (
                      <span key={idx} className="bg-white text-rose-700 text-[11px] font-bold px-2 py-0.5 rounded border border-rose-200">
                        ⚠️ {all}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-rose-950/85 font-medium leading-tight">
                    Allergy alerts assist clinic staff in identifying documented reactions.
                  </p>
                </div>
              </div>

              {/* Subtabs inside profile preview */}
              <div className="border-b border-slate-200 flex gap-4 text-xs font-bold text-slate-600 overflow-x-auto pb-1">
                <button
                  onClick={() => setActiveSubTab('vitals')}
                  className={`pb-2 border-b-2 transition-colors whitespace-nowrap ${
                    activeSubTab === 'vitals' ? 'border-sky-600 text-sky-600' : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveSubTab('history')}
                  className={`pb-2 border-b-2 transition-colors whitespace-nowrap ${
                    activeSubTab === 'history' ? 'border-sky-600 text-sky-600' : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  Medical History
                </button>
                <button
                  onClick={() => setActiveSubTab('visits')}
                  className={`pb-2 border-b-2 transition-colors whitespace-nowrap ${
                    activeSubTab === 'visits' ? 'border-sky-600 text-sky-600' : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  Visits
                </button>
                <button
                  onClick={() => setActiveSubTab('cases')}
                  className={`pb-2 border-b-2 transition-colors whitespace-nowrap ${
                    activeSubTab === 'cases' ? 'border-sky-600 text-sky-600' : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  Active Cases
                </button>
                <button
                  onClick={() => setActiveSubTab('prescriptions')}
                  className={`pb-2 border-b-2 transition-colors whitespace-nowrap ${
                    activeSubTab === 'prescriptions' ? 'border-sky-600 text-sky-600' : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  Prescriptions
                </button>
                <button
                  onClick={() => setActiveSubTab('documents')}
                  className={`pb-2 border-b-2 transition-colors whitespace-nowrap ${
                    activeSubTab === 'documents' ? 'border-sky-600 text-sky-600' : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  Documents
                </button>
                <button
                  onClick={() => setActiveSubTab('followups')}
                  className={`pb-2 border-b-2 transition-colors whitespace-nowrap ${
                    activeSubTab === 'followups' ? 'border-sky-600 text-sky-600' : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  Follow-ups
                </button>
              </div>

              {/* Tab Content */}
              {activeSubTab === 'vitals' && (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                  <div className="bg-sky-50/80 p-2.5 rounded-xl border border-sky-100">
                    <span className="text-[10px] text-slate-500 font-bold block">BP (mmHg)</span>
                    <span className="font-extrabold text-slate-900 text-sm">{selectedPatient.vitals.bp}</span>
                  </div>
                  <div className="bg-sky-50/80 p-2.5 rounded-xl border border-sky-100">
                    <span className="text-[10px] text-slate-500 font-bold block">Pulse Rate</span>
                    <span className="font-extrabold text-slate-900 text-sm">{selectedPatient.vitals.pulse}</span>
                  </div>
                  <div className="bg-sky-50/80 p-2.5 rounded-xl border border-sky-100">
                    <span className="text-[10px] text-slate-500 font-bold block">Temp (°F)</span>
                    <span className="font-extrabold text-slate-900 text-sm">{selectedPatient.vitals.temp}</span>
                  </div>
                  <div className="bg-sky-50/80 p-2.5 rounded-xl border border-sky-100">
                    <span className="text-[10px] text-slate-500 font-bold block">Oxygen SpO2</span>
                    <span className="font-extrabold text-emerald-600 text-sm">{selectedPatient.vitals.spO2}</span>
                  </div>
                  <div className="bg-sky-50/80 p-2.5 rounded-xl border border-sky-100 col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-slate-500 font-bold block">Weight</span>
                    <span className="font-extrabold text-slate-900 text-sm">{selectedPatient.vitals.weight}</span>
                  </div>
                </div>
              )}

              {activeSubTab === 'history' && (
                <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1.5 border border-slate-200/80">
                  <span className="font-bold text-slate-800 block">Diagnosed Chronic Conditions:</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedPatient.medicalHistory.map((h, i) => (
                      <span key={i} className="bg-white px-2.5 py-1 rounded border border-slate-200 font-medium text-slate-700">
                        • {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeSubTab === 'visits' && (
                <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1.5 border border-slate-200/80">
                  <span className="font-bold text-slate-800 block">Previous Visits Summary:</span>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    Patient has {selectedPatient.totalVisits} visits logged. Last visited on 11 Aug 2026. Attended by Dr. Rajesh Mehta.
                  </p>
                </div>
              )}

              {activeSubTab === 'cases' && (
                <div className="p-3 bg-amber-50/80 rounded-xl text-xs border border-amber-200/80 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-amber-900 block">Active Ongoing Case:</span>
                    <p className="text-amber-800 font-medium">{selectedPatient.activeCase || 'No ongoing active chronic case file.'}</p>
                  </div>
                  <span className="bg-amber-100 text-amber-900 font-bold px-2 py-1 rounded text-[10px]">
                    Open File
                  </span>
                </div>
              )}

              {activeSubTab === 'prescriptions' && (
                <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1.5 border border-slate-200/80">
                  <span className="font-bold text-slate-800 block">Active Prescriptions:</span>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    Propranolol SR 40mg (1-0-0) - 14 Days. Instructions: Take in morning after food.
                  </p>
                </div>
              )}

              {activeSubTab === 'documents' && (
                <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1.5 border border-slate-200/80">
                  <span className="font-bold text-slate-800 block">Patient Documents:</span>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    Lipid Profile Lab Report PDF (12 Jul 2026), Chest X-Ray Scan JPEG (05 Jan 2026).
                  </p>
                </div>
              )}

              {activeSubTab === 'followups' && (
                <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1.5 border border-slate-200/80">
                  <span className="font-bold text-slate-800 block">Scheduled Follow-ups:</span>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    Follow-up scheduled on 10 Sep 2026. Note: Review vitals log and headache frequency.
                  </p>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

