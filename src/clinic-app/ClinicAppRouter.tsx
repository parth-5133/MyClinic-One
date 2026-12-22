import React from "react";
import { usePathname } from "./nextShim";
import LoginPage from "./LoginPage";
import DashboardLayout from "./DashboardLayout";
import DashboardPage from "./DashboardPage";
import ConsultPage from "./ConsultPage";
import FollowUpPage from "./FollowUpPage";
import NewAppointmentPage from "./NewAppointmentPage";
import PatientHistoryPage from "./PatientHistoryPage";

export const ClinicAppRouter: React.FC = () => {
  const pathname = usePathname();

  const renderPage = () => {
    if (pathname === "/login") {
      return <LoginPage />;
    }

    if (pathname === "/dashboard/consult") {
      return (
        <DashboardLayout>
          <ConsultPage />
        </DashboardLayout>
      );
    }

    if (pathname === "/dashboard/follow-up") {
      return (
        <DashboardLayout>
          <FollowUpPage />
        </DashboardLayout>
      );
    }

    if (pathname === "/dashboard/new-appointment") {
      return (
        <DashboardLayout>
          <NewAppointmentPage />
        </DashboardLayout>
      );
    }

    if (pathname === "/dashboard/patient-history") {
      return (
        <DashboardLayout>
          <PatientHistoryPage />
        </DashboardLayout>
      );
    }

    return (
      <DashboardLayout>
        <DashboardPage />
      </DashboardLayout>
    );
  };

  return (
    <div className="font-['Plus_Jakarta_Sans',sans-serif] antialiased selection:bg-rose-500 selection:text-white">
      {renderPage()}
    </div>
  );
};

