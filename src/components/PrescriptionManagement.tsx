import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Trash2, 
  Printer, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Download,
  QrCode
} from 'lucide-react';
import { PrescriptionItem } from '../types';
import { INITIAL_PRESCRIPTION } from '../data/mockData';

export const PrescriptionManagement: React.FC = () => {
  const [patientName, setPatientName] = useState(INITIAL_PRESCRIPTION.patientName);
  const [patientAge, setPatientAge] = useState(INITIAL_PRESCRIPTION.patientAge);
  const [patientGender, setPatientGender] = useState(INITIAL_PRESCRIPTION.patientGender);
  const [diagnosis, setDiagnosis] = useState(INITIAL_PRESCRIPTION.diagnosis);
  const [medications, setMedications] = useState<PrescriptionItem[]>(INITIAL_PRESCRIPTION.items);
  const [followUpDate, setFollowUpDate] = useState(INITIAL_PRESCRIPTION.followUpDate);
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  // New drug item state
  const [newMedName, setNewMedName] = useState('Pantoprazole 40mg Tablet');
  const [newDosage, setNewDosage] = useState('40 mg');
  const [newFreq, setNewFreq] = useState('1 - 0 - 0');
  const [newDuration, setNewDuration] = useState('14 Days');
  const [newTiming, setNewTiming] = useState<'Before Food' | 'After Food' | 'With Food' | 'As Needed'>('Before Food');

  const addMedication = () => {
    if (!newMedName) return;
    const item: PrescriptionItem = {
      id: `MED-${Date.now()}`,
      medicineName: newMedName,
      dosage: newDosage,
      frequency: newFreq,
      duration: newDuration,
      timing: newTiming,
      instructions: 'Take as directed.'
    };
    setMedications([...medications, item]);
    setNewMedName('');
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter(m => m.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="prescriptions" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Digital E-Prescription Suite
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            Create Professional Digital Prescriptions in Seconds.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Eliminate illegible handwriting and prescription errors. Generate legally compliant, branded digital Rx documents with standard dosage shortcuts and instant PDF printing.
          </p>
        </div>

        {/* Split Builder & Interactive Preview Canvas */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form Builder */}
          <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-5">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <FileText className="w-5 h-5 text-sky-600" /> E-Prescription Builder
              </h3>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                Active Doctor Mode
              </span>
            </div>

            {/* Patient Header Details */}
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Patient Name:</label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-800 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Age / Gender:</label>
                <div className="flex gap-1">
                  <input
                    type="number"
                    value={patientAge}
                    onChange={(e) => setPatientAge(Number(e.target.value))}
                    className="w-1/2 p-2 bg-slate-50 border border-slate-200 rounded-lg text-center font-semibold text-slate-800"
                  />
                  <select
                    value={patientGender}
                    onChange={(e) => setPatientGender(e.target.value)}
                    className="w-1/2 p-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-800"
                  >
                    <option value="Female">F</option>
                    <option value="Male">M</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Follow-up Date:</label>
                <input
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-800"
                />
              </div>
            </div>

            {/* Diagnosis */}
            <div className="text-xs">
              <label className="font-bold text-slate-700 block mb-1">Clinical Diagnosis:</label>
              <input
                type="text"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
              />
            </div>

            {/* Add Medication Box */}
            <div className="p-4 bg-sky-50/70 border border-sky-100 rounded-2xl space-y-3">
              <span className="text-xs font-bold text-sky-900 block">Add Medicine to Rx:</span>
              
              <div className="space-y-2 text-xs">
                <input
                  type="text"
                  placeholder="Medicine Name (e.g. Amoxicillin 500mg)"
                  value={newMedName}
                  onChange={(e) => setNewMedName(e.target.value)}
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg font-medium"
                />

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block">Dosage:</span>
                    <input
                      type="text"
                      value={newDosage}
                      onChange={(e) => setNewDosage(e.target.value)}
                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg font-medium"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block">Frequency:</span>
                    <select
                      value={newFreq}
                      onChange={(e) => setNewFreq(e.target.value)}
                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg font-medium"
                    >
                      <option value="1 - 0 - 1">1 - 0 - 1 (Twice daily)</option>
                      <option value="1 - 0 - 0">1 - 0 - 0 (Morning)</option>
                      <option value="0 - 0 - 1">0 - 0 - 1 (Night)</option>
                      <option value="1 - 1 - 1">1 - 1 - 1 (Thrice daily)</option>
                      <option value="As Needed">As Needed (PRN)</option>
                    </select>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block">Duration:</span>
                    <input
                      type="text"
                      value={newDuration}
                      onChange={(e) => setNewDuration(e.target.value)}
                      className="w-full p-1.5 bg-white border border-slate-200 rounded-lg font-medium"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={addMedication}
                  className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Drug to Prescription
                </button>
              </div>
            </div>

            {/* List of current medications in builder */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Prescribed Medicines ({medications.length}):</span>
              {medications.map((m) => (
                <div key={m.id} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">{m.medicineName}</span>
                    <span className="text-slate-500 text-[11px] font-mono">{m.dosage} • {m.frequency} • {m.duration} ({m.timing})</span>
                  </div>
                  <button
                    onClick={() => removeMedication(m.id)}
                    className="p-1 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

          </div>

          {/* Right Live Printable Prescription Preview */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-300 shadow-xl space-y-6 print:shadow-none print:border-none">
            
            {/* Header Header */}
            <div className="flex items-start justify-between pb-4 border-b-2 border-slate-800">
              <div>
                <h3 className="font-black text-xl text-slate-900 font-['Plus_Jakarta_Sans']">
                  DR. SARAH JENKINS, MD
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Internal Medicine & General Practice
                </p>
                <p className="text-[11px] text-slate-500 font-mono">
                  Reg No: MED-88412 • MyClinic One Medical Clinic
                </p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-black font-serif text-sky-800 block">Rx</span>
                <span className="text-[10px] font-mono text-slate-400">Date: {new Date().toLocaleDateString()}</span>
              </div>
            </div>

            {/* Patient Header */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs grid grid-cols-2 gap-2 font-mono">
              <div>
                <span className="text-slate-500 font-bold block">PATIENT NAME:</span>
                <span className="font-bold text-slate-900 text-sm">{patientName}</span>
              </div>
              <div>
                <span className="text-slate-500 font-bold block">AGE / GENDER:</span>
                <span className="font-bold text-slate-900 text-sm">{patientAge} Yrs / {patientGender}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-500 font-bold block">DIAGNOSIS:</span>
                <span className="font-bold text-sky-800">{diagnosis}</span>
              </div>
            </div>

            {/* Prescribed List Table */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1">
                Prescribed Medications
              </h4>
              <div className="space-y-2">
                {medications.map((m, idx) => (
                  <div key={m.id} className="pb-2 border-b border-slate-100 flex items-start justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-900 text-sm block">
                        {idx + 1}. {m.medicineName}
                      </span>
                      <p className="text-slate-600 text-[11px] italic mt-0.5">
                        Instructions: {m.instructions} ({m.timing})
                      </p>
                    </div>
                    <div className="text-right font-mono">
                      <span className="font-bold text-sky-700 block">{m.frequency}</span>
                      <span className="text-[11px] text-slate-500">{m.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Follow-Up & Signature */}
            <div className="pt-4 border-t border-slate-200 flex items-end justify-between text-xs">
              <div>
                <span className="font-bold text-slate-700 block">Follow-up Date:</span>
                <span className="font-extrabold text-sky-700 text-sm">{followUpDate}</span>
              </div>

              <div className="text-center">
                <div className="w-32 h-10 border-b border-slate-400 mb-1 flex items-center justify-center font-serif italic text-slate-400 text-xs">
                  Dr. S. Jenkins
                </div>
                <span className="text-[10px] font-bold text-slate-500 block">Doctor Signature</span>
              </div>
            </div>

            {/* Footer QR Verification */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
              <div className="flex items-center gap-1.5">
                <QrCode className="w-5 h-5 text-slate-600" />
                <span>Digitally Verified E-Prescription • RX-2026-0811</span>
              </div>
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-colors flex items-center gap-1.5 print:hidden shadow-md"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Export PDF
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
