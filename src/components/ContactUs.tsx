import React, { useState } from 'react';
import { Mail, Phone, Clock, Send, Sparkles, MessageSquare, ShieldCheck, Stethoscope } from 'lucide-react';

interface ContactUsProps {
  onOpenDemo: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const ContactUs: React.FC<ContactUsProps> = ({ onOpenDemo, onOpenAuth }) => {
  const [formState, setFormState] = useState<'default' | 'loading' | 'success' | 'error'>('default');
  
  // Form fields state
  const [fullName, setFullName] = useState('');
  const [practiceName, setPracticeName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [city, setCity] = useState('');
  const [practiceType, setPracticeType] = useState('Individual Doctor');
  const [doctorsCount, setDoctorsCount] = useState('1 Doctor');
  const [discussTopic, setDiscussTopic] = useState('Request a Demo');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !practiceName || !mobileNumber || !emailAddress || !city) {
      setFormState('error');
      return;
    }

    setFormState('loading');
    
    // Simulate submission
    setTimeout(() => {
      setFormState('success');
      // Reset form
      setFullName('');
      setPracticeName('');
      setMobileNumber('');
      setEmailAddress('');
      setCity('');
      setMessage('');
    }, 1200);
  };

  const scrollToForm = () => {
    const el = document.getElementById('contact-form-anchor');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSupport = () => {
    const el = document.getElementById('support-info-anchor');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="contact" className="bg-slate-50 border-t border-slate-200">
      
      {/* ==================== PAGE HERO ==================== */}
      <div className="py-16 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            CONTACT MYCLINIC ONE
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans'] leading-tight">
            Let's Talk About Your Practice.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            "Have questions about MyClinic One, want to see how it fits your clinic, or ready to explore the platform? Talk to our team and we'll help you find the right setup for your practice."
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={scrollToForm}
              className="w-full sm:w-auto inline-flex items-center justify-center text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 px-6 py-3 rounded-xl shadow-xs transition-colors"
            >
              Request a Demo
            </button>
            <button
              onClick={scrollToSupport}
              className="w-full sm:w-auto inline-flex items-center justify-center text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-6 py-3 rounded-xl transition-colors"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>

      {/* ==================== MAIN CONTACT LAYOUT ==================== */}
      <div id="contact-form-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT SIDE: How Can We Help */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
                How Can We Help?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                "Whether you're a solo doctor or managing a growing clinic, our team can help you understand MyClinic One and how it fits into your daily workflow."
              </p>
            </div>

            {/* 3 Contact Cards */}
            <div className="space-y-4">
              
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 font-bold border border-rose-100">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Request a Demo</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    "See how MyClinic One helps manage patients, appointments, cases, staff, prescriptions, follow-ups, and billing."
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 font-bold border border-teal-100">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Product Questions</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    "Ask about features, clinic workflows, staff permissions, or available plans."
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 font-bold border border-orange-100">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Support & Assistance</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    "Need help with your account or setup? Contact our support team."
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE: Premium Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-lg">
              
              <div className="mb-6">
                <h3 className="text-lg font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
                  Tell Us About Your Practice
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Please provide your details below.</p>
              </div>

              {formState === 'success' ? (
                <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto font-bold text-lg">✓</div>
                  <h4 className="font-bold text-slate-900 text-sm">Submission Successful!</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    "Thank you! Your enquiry has been received. Our team will contact you shortly."
                  </p>
                  <button 
                    onClick={() => setFormState('default')}
                    className="mt-2 text-xs font-bold text-rose-600 hover:text-rose-700 underline"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  
                  {formState === 'error' && (
                    <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl font-medium">
                      "Something went wrong. Please try again or contact our support team."
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Full Name *</label>
                      <input
                        type="text"
                        placeholder="e.g. Dr. Rajesh Mehta"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-rose-500 font-medium"
                        required
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Clinic / Practice Name *</label>
                      <input
                        type="text"
                        placeholder="e.g. Shree Care Clinic"
                        value={practiceName}
                        onChange={(e) => setPracticeName(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-rose-500 font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-rose-500 font-medium"
                        required
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Email Address *</label>
                      <input
                        type="email"
                        placeholder="e.g. contact@shreecare.com"
                        value={emailAddress}
                        onChange={(e) => setEmailAddress(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-rose-500 font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">City *</label>
                    <input
                      type="text"
                      placeholder="e.g. Ahmedabad, Gujarat"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-rose-500 font-medium"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Practice Type *</label>
                      <select
                        value={practiceType}
                        onChange={(e) => setPracticeType(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden font-medium"
                      >
                        <option value="Individual Doctor">Individual Doctor</option>
                        <option value="Small Clinic">Small Clinic</option>
                        <option value="Multi-Doctor Clinic">Multi-Doctor Clinic</option>
                        <option value="Multi-Specialty Clinic">Multi-Specialty Clinic</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Number of Doctors *</label>
                      <select
                        value={doctorsCount}
                        onChange={(e) => setDoctorsCount(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden font-medium"
                      >
                        <option value="1 Doctor">1 Doctor</option>
                        <option value="2–3 Doctors">2–3 Doctors</option>
                        <option value="4–10 Doctors">4–10 Doctors</option>
                        <option value="10+ Doctors">10+ Doctors</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">What would you like to discuss?</label>
                    <select
                      value={discussTopic}
                      onChange={(e) => setDiscussTopic(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden font-medium"
                    >
                      <option value="Request a Demo">Request a Demo</option>
                      <option value="Pricing">Pricing</option>
                      <option value="Product Features">Product Features</option>
                      <option value="Account / Setup">Account / Setup</option>
                      <option value="Support">Support</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Message</label>
                    <textarea
                      placeholder="Tell us a little about your practice or what you'd like to know about MyClinic One."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-rose-500 font-medium h-24 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState === 'loading'}
                    className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    {formState === 'loading' ? (
                      <span>Sending request...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Request a Demo</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-slate-400">
                    "We'll use your information only to respond to your enquiry."
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* ==================== CONTACT INFORMATION ==================== */}
      <div id="support-info-anchor" className="bg-white border-t border-slate-200/60 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
              We're Here to Help.
            </h3>
            <p className="text-xs text-slate-500">Reach out to us directly for general or operational inquiries.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Email Support</span>
              <a href="mailto:support@myclinicone.com" className="font-extrabold text-slate-900 hover:text-rose-600 text-sm transition-colors">
                support@myclinicone.com
              </a>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Phone</span>
              <span className="font-extrabold text-slate-900 text-sm">
                +91 XXXXX XXXXX
              </span>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Business Hours</span>
              <span className="font-bold text-slate-800 text-sm">
                Monday – Saturday
              </span>
              <span className="text-xs text-slate-500 font-medium -mt-1">
                9:00 AM – 6:00 PM IST
              </span>
            </div>

          </div>
        </div>
      </div>

      {/* ==================== BOTTOM CTA ==================== */}
      <div className="py-16 lg:py-24 bg-slate-900 text-white text-center border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-block text-xs font-bold text-rose-400 bg-slate-800 border border-slate-700 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            READY TO GET STARTED?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
            Ready to Simplify Your Clinic Workflow?
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xl mx-auto">
            "See how MyClinic One can help your team manage everyday clinic operations from one simple platform."
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto inline-flex items-center justify-center text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 px-6 py-3.5 rounded-xl shadow-xs transition-colors"
            >
              Get Started
            </button>
            <button
              onClick={scrollToForm}
              className="w-full sm:w-auto inline-flex items-center justify-center text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-6 py-3.5 rounded-xl transition-colors"
            >
              Request a Demo
            </button>
          </div>
        </div>
      </div>

    </section>
  );
};
