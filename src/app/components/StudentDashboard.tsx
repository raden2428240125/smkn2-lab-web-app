import { ClipboardList, Clock, History, AlertCircle, ArrowRight, QrCode, RotateCcw } from "lucide-react";

interface StudentDashboardProps {
  onNavigate: (page: string) => void;
}

const activeBorrows = [
  { id: "TXN-001", tool: "Mikroskop Binokuler", toolCode: "MKR-001", borrowed: "10 Jun 2026", deadline: "17 Jun 2026", status: "Dipinjam", urgent: false },
  { id: "TXN-002", tool: "Multimeter Digital", toolCode: "MLT-005", borrowed: "12 Jun 2026", deadline: "13 Jun 2026", status: "Terlambat", urgent: true },
];

const availableTools = [
  { name: "Labu Erlenmeyer 500ml", cat: "Kimia", stock: 15, img: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=200&h=150&fit=crop&auto=format" },
  { name: "Rak Tabung Reaksi", cat: "Kimia", stock: 8, img: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=200&h=150&fit=crop&auto=format" },
  { name: "Digital Caliper", cat: "Fisika", stock: 6, img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=150&fit=crop&auto=format" },
  { name: "Solder Station", cat: "Elektronika", stock: 4, img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=200&h=150&fit=crop&auto=format" },
];

export function StudentDashboard({ onNavigate }: StudentDashboardProps) {
  const stats = [
    { label: "Peminjaman Aktif", value: "2", icon: <ClipboardList size={22} />, color: "var(--primary)", bg: "var(--info-light)" },
    { label: "Menunggu Approval", value: "1", icon: <Clock size={22} />, color: "var(--warning)", bg: "var(--warning-light)" },
    { label: "Riwayat Peminjaman", value: "14", icon: <History size={22} />, color: "var(--success)", bg: "var(--success-light)" },
    { label: "Total Denda", value: "Rp 15.000", icon: <AlertCircle size={22} />, color: "var(--danger)", bg: "var(--danger-light)" },
  ];

  const quickActions = [
    { label: "Ajukan Peminjaman", icon: <ClipboardList size={20} />, page: "borrow-form", color: "var(--primary)" },
    { label: "Scan QR Code", icon: <QrCode size={20} />, page: "qr-scanner", color: "var(--secondary)" },
    { label: "Riwayat", icon: <History size={20} />, page: "history", color: "var(--success)" },
    { label: "Pengembalian", icon: <RotateCcw size={20} />, page: "return", color: "var(--warning)" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome */}
      <div className="rounded-2xl p-6 text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))" }}>
        <div className="absolute right-0 top-0 w-48 h-48 rounded-full opacity-10" style={{ background: "white", transform: "translate(30%, -30%)" }} />
        <div className="absolute right-16 bottom-0 w-32 h-32 rounded-full opacity-10" style={{ background: "white", transform: "translateY(40%)" }} />
        <div className="relative">
          <p className="text-sm opacity-75 mb-1">Selamat Datang,</p>
          <h2 style={{ fontFamily: "var(--font-sans)", fontSize: "1.4rem", fontWeight: 700 }}>Ahmad Sulaiman</h2>
          <p className="text-sm mt-1 opacity-75">Kelas XII TKJ 1 · NIS 1234567890</p>
          <div className="flex items-center gap-2 mt-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(255,255,255,0.2)" }}>
              Status: Aktif ✓
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(255,255,255,0.2)" }}>
              Senin, 12 Jun 2026
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="p-5 rounded-2xl border" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.bg, color: s.color }}>
                {s.icon}
              </div>
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: "1.4rem", fontWeight: 700, color: "var(--foreground)" }}>{s.value}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="mb-3" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Aksi Cepat</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map(a => (
            <button
              key={a.label}
              onClick={() => onNavigate(a.page)}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all hover:shadow-md hover:-translate-y-0.5"
              style={{ background: "white", borderColor: "var(--border)" }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: a.color }}>
                {a.icon}
              </div>
              <span className="text-xs font-semibold text-center" style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)" }}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Borrows */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Peminjaman Aktif</h3>
          <button onClick={() => onNavigate("history")} className="text-xs font-semibold flex items-center gap-1" style={{ color: "var(--primary)" }}>
            Lihat semua <ArrowRight size={12} />
          </button>
        </div>
        <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--muted)" }}>
                  {["ID Transaksi", "Nama Alat", "Tgl Pinjam", "Deadline", "Status"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeBorrows.map((b, i) => (
                  <tr key={b.id} className="border-t" style={{ borderColor: "var(--border)" }}>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--primary)" }}>{b.id}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-xs" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{b.tool}</div>
                      <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>{b.toolCode}</div>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--muted-foreground)" }}>{b.borrowed}</td>
                    <td className="px-4 py-3 text-xs font-semibold" style={{ color: b.urgent ? "var(--danger)" : "var(--foreground)" }}>{b.deadline}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-semibold" style={{
                        background: b.status === "Terlambat" ? "var(--danger-light)" : "var(--success-light)",
                        color: b.status === "Terlambat" ? "var(--danger)" : "var(--success)",
                      }}>
                        {b.status === "Terlambat" && "⚠ "}{b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Available Tools */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Alat Tersedia Hari Ini</h3>
          <button onClick={() => onNavigate("catalog")} className="text-xs font-semibold flex items-center gap-1" style={{ color: "var(--primary)" }}>
            Lihat katalog <ArrowRight size={12} />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {availableTools.map(t => (
            <div key={t.name} className="rounded-2xl border overflow-hidden hover:shadow-md transition-all hover:-translate-y-0.5" style={{ background: "white", borderColor: "var(--border)" }}>
              <div className="h-32 overflow-hidden bg-gray-100">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=200&h=150&fit=crop")} />
              </div>
              <div className="p-3">
                <span className="inline-block px-2 py-0.5 rounded-md text-xs font-medium mb-1" style={{ background: "var(--info-light)", color: "var(--primary)" }}>{t.cat}</span>
                <div className="font-semibold text-xs mb-1" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{t.name}</div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>Stok: {t.stock}</span>
                  <button onClick={() => onNavigate("borrow-form")} className="px-2 py-1 rounded-lg text-xs font-semibold" style={{ background: "var(--primary)", color: "white" }}>
                    Pinjam
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
