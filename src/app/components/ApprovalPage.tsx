import { useState } from "react";
import { Check, X, Eye, Search } from "lucide-react";

const requests = [
  { id: "TXN-010", name: "Ahmad Sulaiman", nis: "1234567890", kelas: "XII TKJ 1", tool: "Mikroskop Binokuler", toolCode: "MKR-001", date: "15 Jun 2026", returnDate: "22 Jun 2026", submitted: "12 Jun 2026 09:00", purpose: "Praktikum biologi sel untuk tugas akhir semester", status: "Pending" },
  { id: "TXN-011", name: "Sari Indah", nis: "1234567891", kelas: "XI TKJ 2", tool: "Digital Caliper", toolCode: "CAL-008", date: "16 Jun 2026", returnDate: "20 Jun 2026", submitted: "12 Jun 2026 08:30", purpose: "Pengukuran presisi untuk mata pelajaran fisika terapan", status: "Pending" },
  { id: "TXN-012", name: "Doni Setiawan", nis: "1234567892", kelas: "X TKJ 1", tool: "Solder Station", toolCode: "SLD-009", date: "14 Jun 2026", returnDate: "15 Jun 2026", submitted: "11 Jun 2026 14:00", purpose: "Latihan menyolder untuk mata pelajaran elektronika dasar", status: "Pending" },
  { id: "TXN-009", name: "Bima Pratama", nis: "1234567893", kelas: "XII TKJ 2", tool: "Osiloskop Digital", toolCode: "OSC-006", date: "18 Jun 2026", returnDate: "25 Jun 2026", submitted: "10 Jun 2026 10:15", purpose: "Analisis sinyal untuk proyek tugas akhir Pemrograman Jaringan", status: "Pending" },
];

const history = [
  { id: "TXN-008", name: "Rini Wulandari", tool: "Gelas Ukur 500ml", date: "10 Jun 2026", status: "Disetujui", by: "Budi Santoso", time: "10 Jun 2026 08:00" },
  { id: "TXN-007", name: "Andi Saputra", tool: "Rak Tabung Reaksi", date: "08 Jun 2026", status: "Ditolak", by: "Budi Santoso", time: "08 Jun 2026 09:30" },
];

export function ApprovalPage() {
  const [statuses, setStatuses] = useState<Record<string, string>>(Object.fromEntries(requests.map(r => [r.id, "Pending"])));
  const [selected, setSelected] = useState<typeof requests[0] | null>(null);
  const [search, setSearch] = useState("");

  const handleApprove = (id: string) => setStatuses(prev => ({ ...prev, [id]: "Disetujui" }));
  const handleReject = (id: string) => setStatuses(prev => ({ ...prev, [id]: "Ditolak" }));

  const pending = requests.filter(r => statuses[r.id] === "Pending" && (r.name.toLowerCase().includes(search.toLowerCase()) || r.tool.toLowerCase().includes(search.toLowerCase())));
  const processed = requests.filter(r => statuses[r.id] !== "Pending");

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Menunggu Review", value: pending.length.toString(), color: "var(--warning)", bg: "var(--warning-light)" },
          { label: "Disetujui Hari Ini", value: "5", color: "var(--success)", bg: "var(--success-light)" },
          { label: "Ditolak Hari Ini", value: "1", color: "var(--danger)", bg: "var(--danger-light)" },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-2xl border text-center" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="font-bold text-xl" style={{ fontFamily: "var(--font-sans)", color: s.color }}>{s.value}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
        <input type="text" placeholder="Cari peminjam atau alat..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none max-w-md"
          style={{ background: "white", border: "1.5px solid var(--border)", color: "var(--foreground)" }} />
      </div>

      {/* Pending Table */}
      <div>
        <h3 className="mb-3" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Menunggu Approval ({pending.length})</h3>
        <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--muted)" }}>
                  {["ID", "Peminjam", "Alat", "Tgl Pinjam", "Tgl Kembali", "Diajukan", "Aksi"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pending.length === 0 ? (
                  <tr><td colSpan={7} className="px-4 py-8 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>Tidak ada pengajuan yang menunggu</td></tr>
                ) : pending.map(r => (
                  <tr key={r.id} className="border-t hover:bg-gray-50 transition-colors" style={{ borderColor: "var(--border)" }}>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--primary)" }}>{r.id}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-xs" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{r.name}</div>
                      <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>{r.kelas} · {r.nis}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-xs" style={{ color: "var(--foreground)" }}>{r.tool}</div>
                      <div className="text-xs font-mono" style={{ color: "var(--muted-foreground)" }}>{r.toolCode}</div>
                    </td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: "var(--foreground)" }}>{r.date}</td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: "var(--foreground)" }}>{r.returnDate}</td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{r.submitted}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => setSelected(r)} className="p-1.5 rounded-lg" style={{ background: "var(--info-light)", color: "var(--primary)" }} title="Detail"><Eye size={14} /></button>
                        <button onClick={() => handleApprove(r.id)} className="px-2.5 py-1 rounded-lg text-xs font-semibold" style={{ background: "var(--success-light)", color: "var(--success)" }}>
                          <Check size={12} className="inline" /> Setuju
                        </button>
                        <button onClick={() => handleReject(r.id)} className="px-2.5 py-1 rounded-lg text-xs font-semibold" style={{ background: "var(--danger-light)", color: "var(--danger)" }}>
                          <X size={12} className="inline" /> Tolak
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Processed */}
      {processed.length > 0 && (
        <div>
          <h3 className="mb-3" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Sudah Diproses</h3>
          <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
            <table className="w-full text-sm">
              <tbody>
                {processed.map((r, i) => (
                  <tr key={r.id} className="border-t" style={{ borderColor: "var(--border)", borderTop: i === 0 ? "none" : undefined }}>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--primary)" }}>{r.id}</td>
                    <td className="px-4 py-3 font-semibold text-xs" style={{ color: "var(--foreground)" }}>{r.name}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--foreground)" }}>{r.tool}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-lg text-xs font-semibold" style={{
                        background: statuses[r.id] === "Disetujui" ? "var(--success-light)" : "var(--danger-light)",
                        color: statuses[r.id] === "Disetujui" ? "var(--success)" : "var(--danger)",
                      }}>{statuses[r.id]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelected(null)} />
          <div className="relative w-full max-w-md rounded-2xl p-6 shadow-2xl" style={{ background: "white" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Detail Pengajuan</h3>
              <button onClick={() => setSelected(null)}><X size={18} style={{ color: "var(--muted-foreground)" }} /></button>
            </div>
            <div className="space-y-2.5 text-sm mb-5">
              {[
                ["ID Transaksi", selected.id],
                ["Peminjam", selected.name],
                ["NIS", selected.nis],
                ["Kelas", selected.kelas],
                ["Alat", selected.tool],
                ["Kode Alat", selected.toolCode],
                ["Tgl Pinjam", selected.date],
                ["Tgl Kembali", selected.returnDate],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <span style={{ color: "var(--muted-foreground)" }}>{k}</span>
                  <span className="font-semibold" style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)" }}>{v}</span>
                </div>
              ))}
              <div className="pt-2">
                <p className="text-xs font-semibold mb-1" style={{ color: "var(--muted-foreground)" }}>Tujuan Peminjaman</p>
                <p className="text-xs p-3 rounded-xl" style={{ background: "var(--muted)", color: "var(--foreground)" }}>{selected.purpose}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => { handleReject(selected.id); setSelected(null); }} className="flex-1 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "var(--danger-light)", color: "var(--danger)" }}>
                <X size={14} className="inline mr-1" /> Tolak
              </button>
              <button onClick={() => { handleApprove(selected.id); setSelected(null); }} className="flex-1 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "var(--success)", color: "white" }}>
                <Check size={14} className="inline mr-1" /> Setujui
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
