import { useState } from "react";
import { UserX, UserCheck, AlertTriangle } from "lucide-react";

const users = [
  { id: 1, name: "Bima Pratama", nis: "1234567893", kelas: "XII TKJ 2", violations: 3, totalFine: 25000, reason: "Terlambat mengembalikan 3x", blacklisted: true, since: "01 Jun 2026" },
  { id: 2, name: "Rina Safitri", nis: "1234567894", kelas: "XI TKJ 1", violations: 2, totalFine: 15000, reason: "Alat dikembalikan dalam kondisi rusak", blacklisted: true, since: "15 May 2026" },
  { id: 3, name: "Doni Setiawan", nis: "1234567892", kelas: "X TKJ 1", violations: 1, totalFine: 5000, reason: "Terlambat 1x", blacklisted: false, since: "-" },
  { id: 4, name: "Sari Indah", nis: "1234567891", kelas: "XI TKJ 2", violations: 0, totalFine: 0, reason: "-", blacklisted: false, since: "-" },
  { id: 5, name: "Andi Saputra", nis: "1234567895", kelas: "XII TKJ 1", violations: 4, totalFine: 40000, reason: "Tidak mengembalikan alat tepat waktu, merusak alat", blacklisted: true, since: "10 May 2026" },
];

export function BlacklistPage() {
  const [statuses, setStatuses] = useState<Record<number, boolean>>(Object.fromEntries(users.map(u => [u.id, u.blacklisted])));

  const blacklisted = users.filter(u => statuses[u.id]);
  const active = users.filter(u => !statuses[u.id]);

  return (
    <div className="p-6 space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Blacklist", value: blacklisted.length.toString(), color: "var(--danger)", bg: "var(--danger-light)" },
          { label: "Total Pelanggaran", value: users.reduce((s, u) => s + u.violations, 0).toString(), color: "var(--warning)", bg: "var(--warning-light)" },
          { label: "Total Denda", value: `Rp ${users.reduce((s, u) => s + u.totalFine, 0).toLocaleString("id")}`, color: "var(--primary)", bg: "var(--info-light)" },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-2xl border text-center" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="font-bold text-lg" style={{ fontFamily: "var(--font-sans)", color: s.color }}>{s.value}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Blacklisted Users */}
      <div>
        <h3 className="mb-3 flex items-center gap-2" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>
          <UserX size={16} style={{ color: "var(--danger)" }} /> Pengguna Diblacklist ({blacklisted.length})
        </h3>
        <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--danger-light)" }}>
                  {["Nama", "NIS", "Kelas", "Pelanggaran", "Total Denda", "Sejak", "Alasan", "Aksi"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold whitespace-nowrap" style={{ color: "var(--danger)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {blacklisted.map((u, i) => (
                  <tr key={u.id} className="border-t hover:bg-red-50 transition-colors" style={{ borderColor: "var(--border)" }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "var(--danger-light)", color: "var(--danger)" }}>{u.name.charAt(0)}</div>
                        <span className="font-semibold text-xs" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>{u.nis}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--foreground)" }}>{u.kelas}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="px-2 py-0.5 rounded-lg text-xs font-bold" style={{ background: "var(--danger-light)", color: "var(--danger)" }}>{u.violations}x</span>
                    </td>
                    <td className="px-4 py-3 text-xs font-bold" style={{ color: "var(--danger)" }}>Rp {u.totalFine.toLocaleString("id")}</td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{u.since}</td>
                    <td className="px-4 py-3 text-xs max-w-xs" style={{ color: "var(--muted-foreground)" }}>{u.reason}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setStatuses(prev => ({ ...prev, [u.id]: false }))} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold" style={{ background: "var(--success-light)", color: "var(--success)" }}>
                        <UserCheck size={12} /> Aktifkan
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Active Users */}
      <div>
        <h3 className="mb-3 flex items-center gap-2" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>
          <UserCheck size={16} style={{ color: "var(--success)" }} /> Pengguna Aktif ({active.length})
        </h3>
        <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--muted)" }}>
                {["Nama", "NIS", "Kelas", "Pelanggaran", "Total Denda", "Aksi"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {active.map((u, i) => (
                <tr key={u.id} className="border-t hover:bg-gray-50" style={{ borderColor: "var(--border)" }}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "var(--success-light)", color: "var(--success)" }}>{u.name.charAt(0)}</div>
                      <span className="font-semibold text-xs" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>{u.nis}</td>
                  <td className="px-4 py-3 text-xs" style={{ color: "var(--foreground)" }}>{u.kelas}</td>
                  <td className="px-4 py-3 text-center">
                    <span className="px-2 py-0.5 rounded-lg text-xs" style={{ background: u.violations > 0 ? "var(--warning-light)" : "var(--muted)", color: u.violations > 0 ? "var(--warning)" : "var(--muted-foreground)" }}>{u.violations}x</span>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: u.totalFine > 0 ? "var(--warning)" : "var(--muted-foreground)" }}>
                    {u.totalFine > 0 ? `Rp ${u.totalFine.toLocaleString("id")}` : "-"}
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => setStatuses(prev => ({ ...prev, [u.id]: true }))} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold" style={{ background: "var(--danger-light)", color: "var(--danger)" }}>
                      <AlertTriangle size={12} /> Blacklist
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
