import React, { useState } from 'react';
import { 
  X, 
  Stethoscope, 
  CheckCircle2, 
  Calendar, 
  FileText, 
  Receipt, 
  Sparkles, 
  ArrowRight,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';



interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSignup: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose, onOpenSignup }) => {
  const [step, setStep] = useState<number>(1);
  const [patientName, setPatientName] = useState('Ananya Roy');
  const [selectedMed, setSelectedMed] = useState('Propranolol 40mg SR');
  const [completedDemo, setCompletedDemo] = useState(false);

  if (!isOpen) return null;

  const triggerFinish = () => {
    setCompletedDemo(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in duration-200">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-slate-900 text-base font-['Plus_Jakarta_Sans']">
                1-Minute Interactive Clinic Sandbox
              </h3>
              <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 uppercase">
                Live Simulator
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Experience how doctors & receptionists manage workflow in 3 simple clicks.
            </p>
          </div>
        </div>

        {/* Stepper Progress */}
        {!completedDemo ? (
          <div className="py-6 space-y-6">
            
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 border-b border-slate-100 pb-3">
              <span className={step === 1 ? 'text-rose-600 font-extrabold' : ''}>1. Front-Desk Check-in</span>
              <span className={step === 2 ? 'text-rose-600 font-extrabold' : ''}>2. Doctor E-Prescription</span>
              <span className={step === 3 ? 'text-rose-600 font-extrabold' : ''}>3. Billing Receipt</span>
            </div>

            {/* Step 1: Receptionist Check-In */}
            {step === 1 && (
              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs">
                <div className="flex items-center gap-2 text-rose-800 font-bold">
                  <UserCheck className="w-4 h-4 text-rose-600" />
                  <span>Receptionist Front-Desk Queue View:</span>
                </div>
                <p className="text-slate-600">
                  Patient <strong className="text-slate-900">{patientName}</strong> has arrived at your clinic. Click below to mark checked-in and assign Token #1:
                </p>

                <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 block">{patientName} (34F)</span>
                    <span className="text-[11px] text-slate-500">Appointment: 09:00 AM • Follow-up</span>
                  </div>
                  <span className="bg-amber-50 text-amber-700 border border-amber-200 font-bold px-2.5 py-1 rounded-full text-[11px]">
                    Waiting in Lobby
                  </span>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <span>Check-In Patient & Pass to Doctor Room</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Step 2: Doctor Prescription */}
            {step === 2 && (
              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs">
                <div className="flex items-center gap-2 text-rose-800 font-bold">
                  <FileText className="w-4 h-4 text-rose-600" />
                  <span>Doctor Consultation Workspace:</span>
                </div>
                <p className="text-slate-600">
                  Select medication for <strong className="text-slate-900">{patientName}</strong>:
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {['Propranolol 40mg SR', 'Sumatriptan 50mg', 'Amoxicillin 500mg', 'Paracetamol 650mg'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setSelectedMed(m)}
                      className={`p-2.5 rounded-xl text-left font-bold border transition-all ${
                        selectedMed === m
                          ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setStep(3)}
                  className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <span>Attach Drug & Generate Digital Rx</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Step 3: Billing & Finish */}
            {step === 3 && (
              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs">
                <div className="flex items-center gap-2 text-rose-800 font-bold">
                  <Receipt className="w-4 h-4 text-rose-600" />
                  <span>Billing & Invoice Generation:</span>
                </div>
                <p className="text-slate-600">
                  Itemized Bill generated for <strong className="text-slate-900">{patientName}</strong>:
                </p>

                <div className="bg-white p-3 rounded-xl border border-slate-200 font-mono space-y-1">
                  <div className="flex justify-between">
                    <span>Consultation Fee:</span>
                    <span className="font-bold">$80.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Prescription ({selectedMed}):</span>
                    <span className="font-bold">$15.00</span>
                  </div>
                  <div className="flex justify-between font-extrabold text-rose-700 border-t border-slate-200 pt-1">
                    <span>Total Bill:</span>
                    <span>$95.00</span>
                  </div>
                </div>

                <button
                  onClick={triggerFinish}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Complete Workflow Test</span>
                </button>
              </div>
            )}

          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
              Demo Completed Successfully!
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
              You just checked in a patient, prescribed <strong className="text-slate-900">{selectedMed}</strong>, and generated an itemized bill in under 60 seconds!
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => {
                  onClose();
                  onOpenSignup();
                }}
                className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md text-sm"
              >
                Start 14-Day Free Practice Trial
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm"
              >
                Close Sandbox
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
