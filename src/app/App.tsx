import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { LoginPage } from "./components/LoginPage";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { StudentDashboard } from "./components/StudentDashboard";
import { CatalogPage } from "./components/CatalogPage";
import { EquipmentDetail } from "./components/EquipmentDetail";
import { BorrowForm } from "./components/BorrowForm";
import { BorrowStatus } from "./components/BorrowStatus";
import { HistoryPage } from "./components/HistoryPage";
import { QRScanner } from "./components/QRScanner";
import { ReturnPage } from "./components/ReturnPage";
import { NotificationsPage } from "./components/NotificationsPage";
import { ProfilePage } from "./components/ProfilePage";
import { AdminDashboard } from "./components/AdminDashboard";
import { EquipmentManagement } from "./components/EquipmentManagement";
import { ApprovalPage } from "./components/ApprovalPage";
import { ReturnManagement } from "./components/ReturnManagement";
import { BlacklistPage } from "./components/BlacklistPage";
import { StatisticsPage } from "./components/StatisticsPage";

// MARKER-MAKE-KIT-INVOKED

type Page =
  | "landing" | "login"
  | "dashboard" | "catalog" | "equipment-detail" | "borrow-form" | "borrow-status"
  | "history" | "qr-scanner" | "return" | "notifications" | "profile"
  | "admin-dashboard" | "equipment-management" | "approval" | "return-management"
  | "blacklist" | "statistics";

const pageTitles: Record<string, string> = {
  landing: "Beranda",
  login: "Masuk",
  dashboard: "Dashboard Siswa",
  catalog: "Katalog Alat",
  "equipment-detail": "Detail Alat",
  "borrow-form": "Form Peminjaman",
  "borrow-status": "Status Peminjaman",
  history: "Riwayat Peminjaman",
  "qr-scanner": "QR Code Scanner",
  return: "Pengembalian Alat",
  notifications: "Notifikasi",
  profile: "Profil Pengguna",
  "admin-dashboard": "Dashboard Laboran",
  "equipment-management": "Manajemen Alat",
  approval: "Approval Peminjaman",
  "return-management": "Kelola Pengembalian",
  blacklist: "Manajemen Blacklist",
  statistics: "Statistik & Laporan",
};

export default function App() {
  const [page, setPage] = useState<Page>("landing");
  const [role, setRole] = useState<string>("siswa");

  const handleLogin = (selectedRole: string) => {
    setRole(selectedRole);
    setPage(selectedRole === "admin" ? "admin-dashboard" : "dashboard");
  };

  const handleNavigate = (targetPage: string) => {
    setPage(targetPage as Page);
  };

  const handleLogout = () => {
    setPage("landing");
    setRole("siswa");
  };

  if (page === "landing") return <LandingPage onNavigate={handleNavigate} />;
  if (page === "login") return <LoginPage onLogin={handleLogin} onBack={() => setPage("landing")} />;

  const title = pageTitles[page] || "SMKN 2 Lab";

  const renderContent = () => {
    switch (page) {
      case "dashboard": return <StudentDashboard onNavigate={handleNavigate} />;
      case "catalog": return <CatalogPage onNavigate={handleNavigate} />;
      case "equipment-detail": return <EquipmentDetail onNavigate={handleNavigate} />;
      case "borrow-form": return <BorrowForm onNavigate={handleNavigate} />;
      case "borrow-status": return <BorrowStatus onNavigate={handleNavigate} />;
      case "history": return <HistoryPage />;
      case "qr-scanner": return <QRScanner onNavigate={handleNavigate} />;
      case "return": return <ReturnPage onNavigate={handleNavigate} />;
      case "notifications": return <NotificationsPage />;
      case "profile": return <ProfilePage role={role} />;
      case "admin-dashboard": return <AdminDashboard onNavigate={handleNavigate} />;
      case "equipment-management": return <EquipmentManagement />;
      case "approval": return <ApprovalPage />;
      case "return-management": return <ReturnManagement />;
      case "blacklist": return <BlacklistPage />;
      case "statistics": return <StatisticsPage />;
      default: return <StudentDashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--background)" }}>
      <div className="hidden lg:block flex-shrink-0">
        <Sidebar
          role={role}
          currentPage={page}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      </div>
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          role={role}
          currentPage={page}
          title={title}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
