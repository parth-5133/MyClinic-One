import {
  useState,
  useEffect,
  useCallback,
  Suspense,
  ReactNode,
} from "react";
import { Link, useRouter, usePathname, useSearchParams } from "./nextShim";
import {
  AppointmentItem,
  ClinicAccount,
  TOKEN_KEY,
  clearBrowserSession,
  getActiveClinicAccount,
  loadClinicList,
  seedDemoClinicDataIfNeeded,
} from "./opdData";

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "CU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function DashboardShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [account, setAccount] = useState<ClinicAccount | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [opdBadgeCount, setOpdBadgeCount] = useState(0);

  const signOut = useCallback(() => {
    clearBrowserSession();
    router.replace("/login");
  }, [router]);

  useEffect(() => {
    const token = sessionStorage.getItem(TOKEN_KEY);
    const activeAccount = getActiveClinicAccount();

    if (!token || !activeAccount) {
      router.replace("/login");
      return;
    }

    seedDemoClinicDataIfNeeded(activeAccount.id);
    setAccount(activeAccount);
    const storedApts = loadClinicList<AppointmentItem>(
      activeAccount.id,
      "appointments"
    );
    setOpdBadgeCount(
      storedApts.filter(
        (a) => a.status === "Waiting" || a.status === "In Consultation"
      ).length
    );
    setLoadingAuth(false);
  }, [router, pathname]);

  if (loadingAuth || !account) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
        <div className="flex items-center gap-3 text-sm font-medium">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-rose-600 border-t-transparent" />
          Loading your clinical workspace...
        </div>
      </main>
    );
  }

  const currentTab = searchParams.get("tab") || "overview";

  const isNavActive = (key: string) => {
    if (key === "patient-history") {
      return pathname === "/dashboard/patient-history";
    }
    if (
      pathname === "/dashboard/consult" ||
      pathname === "/dashboard/new-appointment" ||
      pathname === "/dashboard/follow-up"
    ) {
      return key === "appointments";
    }
    if (pathname === "/dashboard") {
      return currentTab === key;
    }
    return false;
  };

  const getHeaderTitle = () => {
    if (pathname === "/dashboard/new-appointment") return "New OPD Appointment";
    if (pathname === "/dashboard/follow-up")
      return "Existing Patient — Follow-up";
    if (pathname === "/dashboard/consult") return "Consult & Write Rx";
    if (pathname === "/dashboard/patient-history")
      return "Patient Consultation & Rx History";
    if (currentTab === "appointments") return "OPD Queue & Appointments";
    if (currentTab === "patients") return "Registered Patients";
    if (currentTab === "prescriptions") return "e-Prescriptions & Labs";
    if (currentTab === "profile") return "Clinic Profile";
    return "Overview";
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden print:hidden"
        />
      )}

      {/* Midnight Slate Dark Sidebar (Persistent across all /dashboard/* pages) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-800 bg-slate-900 text-slate-100 transition-all duration-200 lg:static lg:translate-x-0 print:hidden ${
          sidebarCollapsed ? "lg:w-20" : "lg:w-64"
        } w-64 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-4">
          <Link
            href="/dashboard"
            className={`flex items-center gap-2.5 overflow-hidden ${
              sidebarCollapsed ? "lg:justify-center lg:w-full" : ""
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500 text-white shadow-xs">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <span className="block text-base font-bold tracking-tight text-white">
                  CliniCore
                </span>
                <span className="block text-[11px] font-medium text-rose-400">
                  Clinical Workspace
                </span>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-xs font-bold text-slate-300 hover:bg-slate-700 hover:text-white transition cursor-pointer"
          >
            {sidebarCollapsed ? "»" : "«"}
          </button>
        </div>

        {!sidebarCollapsed && (
          <div className="px-3.5 py-4">
            <div className="rounded-xl border border-slate-700/80 bg-slate-800/80 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-400">
                Active Clinic
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-200 line-clamp-2">
                {account.clinic_type || "General Clinical Practice"}
              </p>
              <p className="mt-1.5 text-[10px] font-mono text-slate-400">
                Session: {account.id.slice(0, 12)}
              </p>
            </div>
          </div>
        )}

        <nav className={`flex-1 space-y-1.5 px-3 ${sidebarCollapsed ? "pt-4" : ""}`}>
          {[
            {
              key: "overview",
              href: "/dashboard",
              label: "Overview",
              icon: (
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
              ),
            },
            {
              key: "appointments",
              href: "/dashboard?tab=appointments",
              label: "OPD Queue",
              badge: opdBadgeCount,
              icon: (
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15 14" />
                </svg>
              ),
            },
            {
              key: "patients",
              href: "/dashboard?tab=patients",
              label: "Patients",
              icon: (
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ),
            },
            {
              key: "prescriptions",
              href: "/dashboard?tab=prescriptions",
              label: "e-Prescriptions",
              icon: (
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              ),
            },
            {
              key: "patient-history",
              href: "/dashboard/patient-history",
              label: "Rx History (By Date)",
              icon: (
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              ),
            },
            {
              key: "profile",
              href: "/dashboard?tab=profile",
              label: "Clinic Profile",
              icon: (
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18" />
                  <path d="M5 21V7l8-4v18" />
                  <path d="M19 21V11l-6-4" />
                  <path d="M9 9v.01" />
                  <path d="M9 12v.01" />
                  <path d="M9 15v.01" />
                </svg>
              ),
            },
          ].map((item) => {
            const active = isNavActive(item.key);
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                title={sidebarCollapsed ? item.label : undefined}
                className={`relative flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  sidebarCollapsed ? "lg:justify-center" : "justify-between"
                } ${
                  active
                    ? "bg-rose-600 text-white shadow-xs"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  {item.icon}
                  {!sidebarCollapsed && (
                    <span className="truncate">{item.label}</span>
                  )}
                </span>

                {!sidebarCollapsed &&
                  typeof item.badge === "number" &&
                  item.badge > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-rose-500/20 text-rose-300"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}

                {sidebarCollapsed &&
                  typeof item.badge === "number" &&
                  item.badge > 0 && (
                    <span className="hidden lg:block absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-400" />
                  )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-800 p-3.5 space-y-2.5">
          <div
            className={`flex items-center gap-3 ${
              sidebarCollapsed ? "lg:justify-center" : ""
            }`}
          >
            <div
              title={account.full_name}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-xs font-bold text-rose-400"
            >
              {getInitials(account.full_name)}
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {account.full_name}
                </p>
                <p className="truncate text-xs text-slate-400">{account.email}</p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={signOut}
            title={sidebarCollapsed ? "Sign out" : undefined}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition cursor-pointer"
          >
            {sidebarCollapsed ? "Out" : "Sign out"}
          </button>
          <Link
            href="/"
            title={sidebarCollapsed ? "Back to Website" : undefined}
            className="block w-full text-center rounded-lg border border-slate-800 px-3 py-1.5 text-[11px] font-medium text-slate-400 hover:text-white hover:border-slate-700 transition"
          >
            {sidebarCollapsed ? "Home" : "← Back to MyClinic One"}
          </Link>
        </div>
      </aside>

      {/* Main Content Wrapper with Consistent Top Header */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 py-3.5 backdrop-blur-sm sm:px-6 lg:px-8 print:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden cursor-pointer"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                {getHeaderTitle()}
              </h1>
              <p className="hidden sm:block text-xs text-slate-500">
                {new Intl.DateTimeFormat("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }).format(new Date())}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/dashboard/follow-up"
              className="hidden sm:inline-block rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 transition"
            >
              Follow-up Visit
            </Link>
            <Link
              href="/dashboard/new-appointment"
              className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-rose-700 transition"
            >
              + New Appointment
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
          Loading clinical workspace...
        </main>
      }
    >
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}

