import { useState } from "react";
import { Search, Bell, Menu, X } from "lucide-react";
import { Sidebar } from "./Sidebar";

interface TopBarProps {
  role: string;
  currentPage: string;
  title: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function TopBar({ role, currentPage, title, onNavigate, onLogout }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center gap-4 px-6 h-16 border-b" style={{ background: "white", borderColor: "var(--border)" }}>
        <button className="lg:hidden" onClick={() => setMobileMenuOpen(true)}>
          <Menu size={20} style={{ color: "var(--muted-foreground)" }} />
        </button>
        <div className="flex-1">
          <h1 className="hidden sm:block" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "1.1rem", fontWeight: 700 }}>{title}</h1>
        </div>
        <div className="relative hidden sm:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
          <input
            type="text"
            placeholder="Cari alat, peminjaman..."
            className="pl-9 pr-4 py-2 rounded-xl text-sm outline-none w-64"
            style={{ background: "var(--input-background)", border: "1px solid var(--border)", color: "var(--foreground)" }}
          />
        </div>
        <button className="relative w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "var(--input-background)" }}>
          <Bell size={17} style={{ color: "var(--muted-foreground)" }} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "var(--danger)" }} />
        </button>
        <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white" style={{ background: "var(--primary)", fontFamily: "var(--font-sans)" }}>
          {role === "admin" ? "B" : role === "guru" ? "R" : "A"}
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 h-full">
            <div className="relative">
              <button
                className="absolute top-4 right-[-40px] z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={16} />
              </button>
              <Sidebar
                role={role}
                currentPage={currentPage}
                onNavigate={(p) => { onNavigate(p); setMobileMenuOpen(false); }}
                onLogout={onLogout}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
