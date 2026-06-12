import { Package, ClipboardList, Activity, AlertTriangle, UserX, ArrowRight, TrendingUp } from "lucide-react";

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

const recentActivity = [
  { user: "Ahmad Sulaiman", action: "Mengajukan peminjaman", tool: "Mikroskop Binokuler", time: "10 menit lalu", status: "Pending" },
  { user: "Rini Wulandari", action: "Mengembalikan", tool: "Gelas Ukur 500ml", time: "35 menit lalu", status: "Selesai" },
  { user: "Deni Kurniawan", action: "Peminjaman disetujui", tool: "Osiloskop Digital", time: "1 jam lalu", status: "Disetujui" },
  { user: "Sari Indah", action: "Mengajukan peminjaman", tool: "Digital Caliper", time: "2 jam lalu", status: "Pending" },
  { user: "Bima Pratama", action: "Terlambat mengembalikan", tool: "Multimeter Digital", time: "3 jam lalu", status: "Terlambat" },
];

const pendingApprovals = [
  { id: "TXN-010", name: "Ahmad Sulaiman", kelas: "XII TKJ 1", tool: "Mikroskop Binokuler", date: "15 Jun 2026", submitted: "12 Jun 2026" },
  { id: "TXN-011", name: "Sari Indah", kelas: "XI TKJ 2", tool: "Digital Caliper", date: "16 Jun 2026", submitted: "12 Jun 2026" },
  { id: "TXN-012", name: "Doni Setiawan", kelas: "X TKJ 1", tool: "Solder Station", date: "14 Jun 2026", submitted: "11 Jun 2026" },
];

const statusStyle: Record<string, { bg: string; color: string }> = {
  "Pending": { bg: "var(--warning-light)", color: "var(--warning)" },
  "Selesai": { bg: "var(--muted)", color: "var(--muted-foreground)" },
  "Disetujui": { bg: "var(--success-light)", color: "var(--success)" },
  "Terlambat": { bg: "var(--danger-light)", color: "var(--danger)" },
};

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const stats = [
    { label: "Total Alat", value: "142", icon: <Package size={22} />, color: "var(--primary)", bg: "var(--info-light)", sub: "+5 baru bulan ini" },
    { label: "Total Peminjaman", value: "487", icon: <ClipboardList size={22} />, color: "var(--secondary)", bg: "var(--info-light)", sub: "Sepanjang tahun" },
    { label: "Peminjaman Aktif", value: "24", icon: <Activity size={22} />, color: "var(--success)", bg: "var(--success-light)", sub: "Saat ini" },
    { label: "Alat Rusak", value: "7", icon: <AlertTriangle size={22} />, color: "var(--warning)", bg: "var(--warning-light)", sub: "Perlu perhatian" },
    { label: "Blacklist User", value: "3", icon: <UserX size={22} />, color: "var(--danger)", bg: "var(--danger-light)", sub: "Akun dibatasi" },
    { label: "Pending Approval", value: "8", icon: <TrendingUp size={22} />, color: "var(--accent)", bg: "var(--info-light)", sub: "Menunggu review" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome */}
      <div className="rounded-2xl p-5 text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))" }}>
        <div className="absolute right-0 top-0 w-40 h-40 rounded-full opacity-10" style={{ background: "white", transform: "translate(30%, -30%)" }} />
        <p className="text-sm opacity-75">Selamat Datang,</p>
        <h2 style={{ fontFamily: "var(--font-sans)", fontSize: "1.3rem", fontWeight: 700 }}>Budi Santoso — Laboran</h2>
        <p className="text-sm mt-1 opacity-75">Jumat, 12 Juni 2026 · Lab SMKN 2 Palembang</p>
        <div className="flex gap-2 mt-3">
          <button onClick={() => onNavigate("approval")} className="px-3 py-1.5 rounded-xl text-xs font-semibold" style={{ background: "rgba(255,255,255,0.2)" }}>
            8 Approval Pending →
          </button>
          <button onClick={() => onNavigate("return-management")} className="px-3 py-1.5 rounded-xl text-xs font-semibold" style={{ background: "rgba(255,255,255,0.2)" }}>
            3 Pengembalian →
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map(s => (
          <div key={s.label} className="p-5 rounded-2xl border hover:shadow-md transition-all" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.bg, color: s.color }}>
                {s.icon}
              </div>
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: "1.5rem", fontWeight: 700, color: "var(--foreground)" }}>{s.value}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--foreground)", fontWeight: 600 }}>{s.label}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Pending Approvals */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Pending Approval</h3>
            <button onClick={() => onNavigate("approval")} className="text-xs font-semibold flex items-center gap-1" style={{ color: "var(--primary)" }}>
              Lihat semua <ArrowRight size={12} />
            </button>
          </div>
          <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
            {pendingApprovals.map((item, i) => (
              <div key={item.id} className="flex items-center gap-4 px-4 py-3.5" style={{ borderTop: i > 0 ? "1px solid var(--border)" : "none" }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0" style={{ background: "var(--info-light)", color: "var(--primary)", fontFamily: "var(--font-sans)" }}>
                  {item.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-xs" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{item.name}</div>
                  <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>{item.tool} · {item.kelas}</div>
                </div>
                <div className="flex gap-1.5">
                  <button className="px-2.5 py-1 rounded-lg text-xs font-semibold" style={{ background: "var(--success-light)", color: "var(--success)" }}>✓</button>
                  <button className="px-2.5 py-1 rounded-lg text-xs font-semibold" style={{ background: "var(--danger-light)", color: "var(--danger)" }}>✗</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Aktivitas Terbaru</h3>
          </div>
          <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
            {recentActivity.map((item, i) => {
              const st = statusStyle[item.status] || statusStyle["Selesai"];
              return (
                <div key={i} className="flex items-center gap-3 px-4 py-3" style={{ borderTop: i > 0 ? "1px solid var(--border)" : "none" }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0" style={{ background: "var(--muted)", color: "var(--foreground)", fontFamily: "var(--font-sans)" }}>
                    {item.user.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)" }}>
                      <span>{item.user}</span> <span style={{ color: "var(--muted-foreground)", fontWeight: 400 }}>{item.action}</span>
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{item.tool}</span>
                      <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>·</span>
                      <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{item.time}</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-lg text-xs font-semibold flex-shrink-0" style={{ background: st.bg, color: st.color }}>{item.status}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
