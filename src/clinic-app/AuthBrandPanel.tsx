import { Link } from "./nextShim";

interface AuthBrandPanelProps {
  subtitle: string;
}

const CLINICAL_FEATURES = [
  {
    title: "Patient & EHR Management",
    description: "Centralized medical history, vitals, and diagnostic reports.",
  },
  {
    title: "Smart Appointments",
    description: "Streamlined OPD scheduling, queue tracking, and reminders.",
  },
  {
    title: "e-Prescriptions & Billing",
    description: "Fast digital prescriptions, lab orders, and clinic invoicing.",
  },
];

export default function AuthBrandPanel({ subtitle }: AuthBrandPanelProps) {
  return (
    <aside className="relative hidden lg:flex flex-col justify-between bg-gradient-to-br from-rose-700 via-rose-600 to-orange-600 p-10 text-white overflow-hidden">
      {/* Subtle decorative medical grid/circles */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-orange-400/15 blur-2xl" />

      <div className="relative z-10">
        <Link href="/" className="inline-flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 shadow-sm group-hover:bg-white/20 transition">
            <svg
              className="h-6 w-6 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
          <div>
            <span className="block text-xl font-bold tracking-tight">CliniCore</span>
            <span className="block text-xs text-rose-100/90 uppercase tracking-wider">
              Clinical Management System
            </span>
          </div>
        </Link>
      </div>

      <div className="relative z-10 my-auto space-y-8 py-8">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-rose-50 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-rose-200" />
            Browser Demo Workspace
          </span>
          <h2 className="text-3xl font-bold leading-tight tracking-tight">
            {subtitle}
          </h2>
          <p className="text-sm leading-relaxed text-rose-100/90 max-w-md">
            Designed for doctors, nurses, receptionists, and clinic administrators to
            deliver coordinated, accurate patient care.
          </p>
        </div>

        <ul className="space-y-4">
          {CLINICAL_FEATURES.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-3 rounded-xl bg-white/10 p-3.5 backdrop-blur-sm border border-white/10"
            >
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-rose-100/85 mt-0.5">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-rose-100/80">
        <span>Browser-Isolated Session Storage</span>
        <span>v1.0 Frontend</span>
      </div>
    </aside>
  );
}

