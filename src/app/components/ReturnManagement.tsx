import { useState } from "react";
import { Check, Camera, AlertTriangle } from "lucide-react";

const returnList = [
  { id: "TXN-001", name: "Ahmad Sulaiman", kelas: "XII TKJ 1", tool: "Labu Erlenmeyer 500ml", code: "ERL-003", borrowed: "10 Jun 2026", deadline: "17 Jun 2026", returned: "12 Jun 2026", late: false, days: 0, condition: "Baik", hasPhoto: true },
  { id: "TXN-002", name: "Bima Pratama", kelas: "XII TKJ 2", tool: "Multimeter Digital", code: "MLT-005", borrowed: "01 Jun 2026", deadline: "05 Jun 2026", returned: "12 Jun 2026", late: true, days: 7, condition: "Ada Goresan Ringan", hasPhoto: true },
  { id: "TXN-003", name: "Rini Wulandari", kelas: "XI TKJ 1", tool: "Gelas Ukur 500ml", code: "GUK-002", borrowed: "05 Jun 2026", deadline: "12 Jun 2026", returned: "12 Jun 2026", late: false, days: 0, condition: "Baik", hasPhoto: false },
];

export function ReturnManagement() {
  const [verified, setVerified] = useState<Record<string, boolean>>({});

  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-3 gap-4 mb-2">
        {[
          { label: "Menunggu Verifikasi", value: returnList.filter(r => !verified[r.id]).length.toString(), color: "var(--warning)" },
          { label: "Terlambat", value: returnList.filter(r => r.late).length.toString(), color: "var(--danger)" },
          { label: "Sudah Diverifikasi", value: Object.keys(verified).length.toString(), color: "var(--success)" },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-2xl border text-center" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="font-bold text-xl" style={{ fontFamily: "var(--font-sans)", color: s.color }}>{s.value}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {returnList.map(r => (
          <div key={r.id} className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: r.late ? "var(--danger)" : "var(--border)" }}>
            <div className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: "var(--border)", background: r.late ? "var(--danger-light)" : "var(--muted)" }}>
              <div className="flex items-center gap-3">
                {r.late && <AlertTriangle size={16} style={{ color: "var(--danger)" }} />}
                <div>
                  <span className="font-mono text-xs font-semibold" style={{ color: "var(--primary)" }}>{r.id}</span>
                  <span className="ml-2 text-xs" style={{ color: "var(--muted-foreground)" }}>·</span>
                  <span className="ml-2 font-semibold text-xs" style={{ color: r.late ? "var(--danger)" : "var(--foreground)" }}>
                    {r.late ? `TERLAMBAT ${r.days} hari (Denda: Rp ${(r.days * 5000).toLocaleString("id")})` : "Tepat Waktu"}
                  </span>
                </div>
              </div>
              {verified[r.id] && (
                <span className="px-2.5 py-1 rounded-xl text-xs font-bold" style={{ background: "var(--success-light)", color: "var(--success)" }}>✓ Terverifikasi</span>
              )}
            </div>
            <div className="p-5">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2 text-sm">
                  {[
                    ["Peminjam", r.name],
                    ["Kelas", r.kelas],
                    ["Alat", r.tool],
                    ["Kode", r.code],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-3">
                      <span className="w-20 flex-shrink-0 text-xs" style={{ color: "var(--muted-foreground)" }}>{k}</span>
                      <span className="font-semibold text-xs" style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)" }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    ["Tgl Pinjam", r.borrowed],
                    ["Deadline", r.deadline],
                    ["Dikembalikan", r.returned],
                    ["Kondisi", r.condition],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-3">
                      <span className="w-24 flex-shrink-0 text-xs" style={{ color: "var(--muted-foreground)" }}>{k}</span>
                      <span className="font-semibold text-xs" style={{ color: k === "Kondisi" && v !== "Baik" ? "var(--warning)" : "var(--foreground)", fontFamily: "var(--font-sans)" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Camera size={16} style={{ color: r.hasPhoto ? "var(--success)" : "var(--muted-foreground)" }} />
                  <span className="text-xs" style={{ color: r.hasPhoto ? "var(--success)" : "var(--muted-foreground)" }}>
                    {r.hasPhoto ? "Foto bukti tersedia" : "Belum ada foto"}
                  </span>
                </div>
                {!verified[r.id] && (
                  <button
                    onClick={() => setVerified(prev => ({ ...prev, [r.id]: true }))}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                    style={{ background: "var(--primary)", color: "white" }}
                  >
                    <Check size={14} /> Verifikasi Pengembalian
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
