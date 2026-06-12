import { FlaskConical, LayoutDashboard, BookOpen, ClipboardList, History, QrCode, RotateCcw, Bell, User, LogOut, ChevronRight, Package, CheckSquare, Users, BarChart2, AlertTriangle } from "lucide-react";

interface SidebarProps {
  role: string;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  collapsed?: boolean;
}

const studentMenu = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "catalog", label: "Katalog Alat", icon: BookOpen },
  { id: "borrow-form", label: "Ajukan Peminjaman", icon: ClipboardList },
  { id: "borrow-status", label: "Status Peminjaman", icon: CheckSquare },
  { id: "history", label: "Riwayat", icon: History },
  { id: "qr-scanner", label: "QR Scanner", icon: QrCode },
  { id: "return", label: "Pengembalian", icon: RotateCcw },
  { id: "notifications", label: "Notifikasi", icon: Bell },
  { id: "profile", label: "Profil", icon: User },
];

const adminMenu = [
  { id: "admin-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "equipment-management", label: "Manajemen Alat", icon: Package },
  { id: "approval", label: "Approval", icon: CheckSquare },
  { id: "return-management", label: "Kelola Pengembalian", icon: RotateCcw },
  { id: "blacklist", label: "Blacklist", icon: AlertTriangle },
  { id: "statistics", label: "Statistik & Laporan", icon: BarChart2 },
  { id: "catalog", label: "Katalog Alat", icon: BookOpen },
  { id: "notifications", label: "Notifikasi", icon: Bell },
  { id: "profile", label: "Profil", icon: User },
];

export function Sidebar({ role, currentPage, onNavigate, onLogout }: SidebarProps) {
  const menu = role === "admin" ? adminMenu : studentMenu;
  const userName = role === "admin" ? "Budi Santoso" : role === "guru" ? "Ibu Ratna" : "Ahmad Sulaiman";
  const userRole = role === "admin" ? "Laboran" : role === "guru" ? "Guru" : "Siswa";
  const userSub = role === "admin" ? "LAB-001" : role === "guru" ? "NIP 198501..." : "NIS 1234567890";

  return (
    <div className="h-screen flex flex-col w-64 flex-shrink-0" style={{ background: "var(--primary)" }}>
      {/* Logo */}
      <div className="p-5 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <FlaskConical size={20} className="text-white" />
          </div>
          <div>
            <div className="font-bold text-white text-sm" style={{ fontFamily: "var(--font-sans)" }}>SMKN 2 LAB</div>
            <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>Sistem Peminjaman</div>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
        <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.1)" }}>
          <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: "rgba(255,255,255,0.2)", color: "white", fontFamily: "var(--font-sans)" }}>
            {userName.charAt(0)}
          </div>
          <div className="min-w-0">
            <div className="text-white font-semibold text-sm truncate" style={{ fontFamily: "var(--font-sans)" }}>{userName}</div>
            <div className="text-xs truncate" style={{ color: "rgba(255,255,255,0.6)" }}>{userRole} · {userSub}</div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto py-3 px-3">
        <div className="space-y-0.5">
          {menu.map(item => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left"
                style={{
                  background: active ? "rgba(255,255,255,0.18)" : "transparent",
                  color: active ? "white" : "rgba(255,255,255,0.7)",
                  fontFamily: "var(--font-sans)",
                }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                <Icon size={17} />
                <span className="flex-1">{item.label}</span>
                {active && <ChevronRight size={14} />}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-3 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
          style={{ color: "rgba(255,255,255,0.7)" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,0,0,0.15)"; (e.currentTarget as HTMLElement).style.color = "#ff8a80"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)"; }}
        >
          <LogOut size={17} />
          Keluar
        </button>
      </div>
    </div>
  );
}
