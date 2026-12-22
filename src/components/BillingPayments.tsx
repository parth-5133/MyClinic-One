import React, { useState } from 'react';
import { 
  Receipt, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  DollarSign
} from 'lucide-react';

interface InvoiceItem {
  description: string;
  amount: number;
}

interface LocalInvoice {
  id: string;
  patientName: string;
  invoiceNumber: string;
  date: string;
  doctorName: string;
  total: number;
  status: 'Paid' | 'Pending';
  paymentMethod: string;
  items: InvoiceItem[];
}

const SAMPLE_INVOICES: LocalInvoice[] = [
  {
    id: 'inv1',
    patientName: 'Rahul Patel',
    invoiceNumber: 'INV-2026-0081',
    date: '11 Aug 2026',
    doctorName: 'Dr. Rajesh Mehta',
    total: 500,
    status: 'Paid',
    paymentMethod: 'UPI',
    items: [
      { description: 'General Consultation', amount: 500 }
    ]
  },
  {
    id: 'inv2',
    patientName: 'Priya Shah',
    invoiceNumber: 'INV-2026-0082',
    date: '11 Aug 2026',
    doctorName: 'Dr. Amit Patel',
    total: 800,
    status: 'Pending',
    paymentMethod: 'UPI',
    items: [
      { description: 'Consultation & Basic Dressing', amount: 800 }
    ]
  }
];

export const BillingPayments: React.FC = () => {
  const [invoices, setInvoices] = useState<LocalInvoice[]>(SAMPLE_INVOICES);
  const [selectedInvoice, setSelectedInvoice] = useState<LocalInvoice>(SAMPLE_INVOICES[0]);

  const formatRupee = (val: number) => {
    return `₹${val.toLocaleString('en-IN')}`;
  };

  const markPaid = (id: string) => {
    setInvoices(prev =>
      prev.map(inv => inv.id === id ? { ...inv, status: 'Paid' } : inv)
    );
    if (selectedInvoice.id === id) {
      setSelectedInvoice(prev => ({ ...prev, status: 'Paid' }));
    }
  };

  return (
    <section id="billing" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            SIMPLE CLINIC BILLING
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
            Simple, Transparent Billing for Your Practice.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            "Create bills for consultations and clinic services, record payments, track pending amounts, and provide patients with clear receipts."
          </p>
        </div>

        {/* Top Financial Stat Widgets */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-500 font-bold uppercase block">Today's Collections</span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block">{formatRupee(12500)}</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-500 font-bold uppercase block">Monthly Revenue</span>
              <span className="text-2xl font-extrabold text-slate-900 mt-1 block">{formatRupee(124500)}</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-500 font-bold uppercase block">Pending Payments</span>
              <span className="text-2xl font-extrabold text-amber-700 mt-1 block">{formatRupee(8750)}</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Invoice Split Container */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Invoices Table */}
          <div className="lg:col-span-7 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Receipt className="w-5 h-5 text-sky-600" /> Recent Invoices
              </h3>
              <span className="text-xs font-semibold text-slate-500">
                {invoices.length} Records
              </span>
            </div>

            <div className="divide-y divide-slate-100 space-y-2">
              {invoices.map((inv) => {
                const isSelected = selectedInvoice.id === inv.id;
                return (
                  <div
                    key={inv.id}
                    onClick={() => setSelectedInvoice(inv)}
                    className={`p-3.5 rounded-2xl cursor-pointer transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-sky-50/80 border border-sky-300 shadow-xs'
                        : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{inv.patientName}</span>
                        <span className="text-xs font-mono text-slate-400">({inv.invoiceNumber})</span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {inv.date} • Dr. {inv.doctorName}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="font-extrabold text-slate-900 text-sm block">
                        {formatRupee(inv.total)}
                      </span>
                      <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                        inv.status === 'Paid'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {inv.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Selected Invoice Digital Receipt */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Official Receipt</span>
                <h4 className="font-extrabold text-slate-900 text-base">{selectedInvoice.invoiceNumber}</h4>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                selectedInvoice.status === 'Paid'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}>
                {selectedInvoice.status}
              </span>
            </div>

            <div className="text-xs space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
              <div className="flex justify-between">
                <span className="text-slate-500">Clinic Name:</span>
                <span className="font-bold text-slate-900">MyClinic One Demo</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Patient Name:</span>
                <span className="font-bold text-slate-900">{selectedInvoice.patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Attending Doctor:</span>
                <span className="font-semibold text-slate-800">{selectedInvoice.doctorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Receipt Date:</span>
                <span className="font-mono text-slate-700">{selectedInvoice.date}</span>
              </div>
            </div>

            {/* Line items */}
            <div className="space-y-2 text-xs">
              <span className="font-bold text-slate-700 block uppercase tracking-wider text-[10px]">Consultation / Service:</span>
              <div className="space-y-1.5 border-b border-slate-200 pb-3">
                {selectedInvoice.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-slate-700">
                    <span>{item.description}</span>
                    <span className="font-mono font-bold">{formatRupee(item.amount)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1 font-mono text-xs pt-1">
                <div className="flex justify-between font-extrabold text-sm text-slate-900 pt-1">
                  <span>Total Amount:</span>
                  <span className="text-sky-700">{formatRupee(selectedInvoice.total)}</span>
                </div>
              </div>
            </div>

            {selectedInvoice.status === 'Pending' && (
              <button
                onClick={() => markPaid(selectedInvoice.id)}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Mark Paid ({formatRupee(selectedInvoice.total)})
              </button>
            )}

            <div className="pt-2 text-center text-[11px] text-slate-500 font-semibold">
              Payment Methods: Cash • UPI • Card
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
