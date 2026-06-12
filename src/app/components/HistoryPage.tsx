import { useState } from "react";
import { Download } from "lucide-react";

const historyData = [
  { id: "TXN-001", tool: "Labu Erlenmeyer 500ml", code: "ERL-003", borrowed: "10 Jun 2026", returned: "17 Jun 2026", status: "Dipinjam", fine: "-" },
  { id: "TXN-002", tool: "Multimeter Digital", code: "MLT-005", borrowed: "01 Jun 2026", returned: "05 Jun 2026", status: "Terlambat", fine: "Rp 15.000" },
  { id: "TXN-003", tool: "Gelas Ukur 500ml", code: "GUK-002", borrowed: "20 May 2026", returned: "27 May 2026", status: "Selesai", fine: "-" },
  { id: "TXN-004", tool: "Mikroskop Binokuler", code: "MKR-001", borrowed: "10 May 2026", returned: "17 May 2026", status: "Selesai", fine: "-" },
  { id: "TXN-005", tool: "Solder Station", code: "SLD-009", borrowed: "01 May 2026", returned: "03 May 2026", status: "Selesai", fine: "-" },
  { id: "TXN-006", tool: "Rak Tabung Reaksi", code: "RTR-004", borrowed: "20 Apr 2026", returned: "-", status: "Ditolak", fine: "-" },
];

const filters = ["Semua", "Aktif", "Selesai", "Terlambat"];

const statusStyle: Record<string, { bg: string; color: string }> = {
  "Dipinjam": { bg: "var(--success-light)", color: "var(--success)" },
  "Selesai": { bg: "var(--muted)", color: "var(--muted-foreground)" },
  "Terlambat": { bg: "var(--danger-light)", color: "var(--danger)" },
  "Ditolak": { bg: "var(--warning-light)", color: "var(--warning)" },
};

export function HistoryPage() {
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filtered = historyData.filter(h => {
    if (activeFilter === "Semua") return true;
    if (activeFilter === "Aktif") return h.status === "Dipinjam";
    if (activeFilter === "Selesai") return h.status === "Selesai";
    if (activeFilter === "Terlambat") return h.status === "Terlambat";
    return true;
  });

  const totalFine = "Rp 15.000";

  return (
    <div className="p-6 space-y-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Peminjaman", value: "14", color: "var(--primary)", bg: "var(--info-light)" },
          { label: "Aktif", value: "2", color: "var(--success)", bg: "var(--success-light)" },
          { label: "Selesai", value: "11", color: "var(--muted-foreground)", bg: "var(--muted)" },
          { label: "Total Denda", value: totalFine, color: "var(--danger)", bg: "var(--danger-light)" },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-2xl border" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="w-2 h-2 rounded-full mb-3" style={{ background: s.color }} />
            <div className="font-bold" style={{ fontFamily: "var(--font-sans)", color: s.color, fontSize: "1.2rem" }}>{s.value}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters & Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex gap-2">
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
              style={{
                background: activeFilter === f ? "var(--primary)" : "white",
                color: activeFilter === f ? "white" : "var(--muted-foreground)",
                border: "1px solid var(--border)",
              }}>
              {f}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border" style={{ background: "white", borderColor: "var(--border)", color: "var(--foreground)" }}>
          <Download size={14} /> Export Excel
        </button>
      </div>

      {/* Table */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--muted)" }}>
                {["ID", "Nama Alat", "Kode", "Tgl Pinjam", "Tgl Kembali", "Status", "Denda"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => {
                const st = statusStyle[row.status] || statusStyle["Selesai"];
                return (
                  <tr key={row.id} className="border-t hover:bg-gray-50 transition-colors" style={{ borderColor: "var(--border)" }}>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--primary)" }}>{row.id}</td>
                    <td className="px-4 py-3 font-semibold text-xs whitespace-nowrap" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{row.tool}</td>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>{row.code}</td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{row.borrowed}</td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{row.returned}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-lg text-xs font-semibold" style={{ background: st.bg, color: st.color }}>{row.status}</span>
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold" style={{ color: row.fine !== "-" ? "var(--danger)" : "var(--muted-foreground)" }}>{row.fine}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
