import React, { useState } from 'react';
import { 
  X, 
  Stethoscope, 
  User, 
  Lock, 
  Building2, 
  Mail, 
  ShieldCheck, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AuthModalProps {
  isOpen: boolean;
  mode: 'login' | 'signup';
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, mode, onClose }) => {
  const [currentMode, setCurrentMode] = useState<'login' | 'signup'>(mode);
  const [role, setRole] = useState<'Doctor' | 'Receptionist' | 'Admin'>('Doctor');
  const [clinicName, setClinicName] = useState('HeartCare Family Practice');
  const [email, setEmail] = useState('doctor@heartcare.com');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg font-['Plus_Jakarta_Sans']">
                  {currentMode === 'login' ? 'Sign In to MyClinic One' : 'Start Your 14-Day Free Practice Trial'}
                </h3>
                <p className="text-xs text-slate-500">
                  {currentMode === 'login' ? 'Doctor & Authorized Staff Portal' : 'No credit card required • Instant setup'}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              
              {currentMode === 'signup' && (
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Clinic / Practice Name:</label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={clinicName}
                      onChange={(e) => setClinicName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 focus:outline-hidden focus:border-rose-500"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="font-bold text-slate-700 block mb-1">Select Staff Role:</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['Doctor', 'Receptionist', 'Admin'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        role === r
                          ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Professional Email:</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 focus:outline-hidden focus:border-rose-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Password:</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    defaultValue="••••••••••••"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 focus:outline-hidden focus:border-rose-500"
                    required
                  />
                </div>
              </div>

              <div className="p-3 bg-rose-50 rounded-xl text-[11px] text-rose-800 font-medium border border-rose-200 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Protected by bank-grade encrypted SSL & role authentication.</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-extrabold rounded-xl shadow-md transition-colors text-sm"
              >
                {currentMode === 'login' ? `Sign In as ${role}` : 'Create Practice Account'}
              </button>
            </form>

            <div className="pt-2 text-center text-xs text-slate-500">
              {currentMode === 'login' ? (
                <p>
                  Don't have a clinic account?{' '}
                  <button onClick={() => setCurrentMode('signup')} className="text-rose-600 font-bold underline">
                    Start 14-day trial
                  </button>
                </p>
              ) : (
                <p>
                  Already registered?{' '}
                  <button onClick={() => setCurrentMode('login')} className="text-rose-600 font-bold underline">
                    Sign in here
                  </button>
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
              Welcome to MyClinic One!
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed">
              Authenticated as <strong className="text-slate-900">{role}</strong> for <strong className="text-rose-700">{clinicName}</strong>. Your clinical dashboard workspace is ready.
            </p>

            <button
              onClick={() => {
                setIsSuccess(false);
                onClose();
              }}
              className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow-xs"
            >
              Enter Practice Workspace
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
