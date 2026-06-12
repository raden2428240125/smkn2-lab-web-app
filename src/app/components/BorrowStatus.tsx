import { Check, Clock, Package, RotateCcw, X, QrCode } from "lucide-react";

interface BorrowStatusProps {
  onNavigate: (page: string) => void;
}

const transactions = [
  {
    id: "TXN-003", tool: "Mikroskop Binokuler", toolCode: "MKR-001", borrowed: "15 Jun 2026", deadline: "22 Jun 2026", submitted: "12 Jun 2026",
    status: "Pending", steps: ["submitted", "pending", "approved", "borrowed", "returned"],
    currentStep: 1,
  },
  {
    id: "TXN-001", tool: "Labu Erlenmeyer 500ml", toolCode: "ERL-003", borrowed: "10 Jun 2026", deadline: "17 Jun 2026", submitted: "08 Jun 2026",
    status: "Dipinjam", steps: ["submitted", "pending", "approved", "borrowed", "returned"],
    currentStep: 3,
  },
  {
    id: "TXN-000", tool: "Gelas Ukur 250ml", toolCode: "GUK-002", borrowed: "01 Jun 2026", deadline: "08 Jun 2026", submitted: "30 May 2026",
    status: "Dikembalikan", steps: ["submitted", "pending", "approved", "borrowed", "returned"],
    currentStep: 4,
  },
];

const stepLabels = ["Diajukan", "Menunggu Approval", "Disetujui", "Dipinjam", "Dikembalikan"];
const stepIcons = [Check, Clock, Check, Package, RotateCcw];

const statusStyle: Record<string, { bg: string; color: string }> = {
  "Pending": { bg: "var(--warning-light)", color: "var(--warning)" },
  "Disetujui": { bg: "var(--info-light)", color: "var(--primary)" },
  "Dipinjam": { bg: "var(--success-light)", color: "var(--success)" },
  "Dikembalikan": { bg: "var(--muted)", color: "var(--muted-foreground)" },
  "Ditolak": { bg: "var(--danger-light)", color: "var(--danger)" },
};

export function BorrowStatus({ onNavigate }: BorrowStatusProps) {
  return (
    <div className="p-6 space-y-5">
      <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>Pantau status pengajuan peminjaman alat Anda secara real-time.</p>

      {transactions.map(txn => {
        const st = statusStyle[txn.status] || statusStyle["Pending"];
        return (
          <div key={txn.id} className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "var(--border)", background: "var(--muted)" }}>
              <div>
                <span className="font-mono text-xs font-semibold" style={{ color: "var(--primary)" }}>{txn.id}</span>
                <h4 className="font-bold" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>{txn.tool}</h4>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{txn.toolCode}</span>
              </div>
              <span className="px-3 py-1.5 rounded-xl text-xs font-bold" style={{ background: st.bg, color: st.color }}>
                {txn.status}
              </span>
            </div>

            <div className="p-5">
              {/* Timeline */}
              <div className="flex items-start mb-6">
                {stepLabels.map((label, i) => {
                  const Icon = stepIcons[i];
                  const done = i <= txn.currentStep;
                  const current = i === txn.currentStep;
                  return (
                    <div key={label} className="flex items-center flex-1 last:flex-none">
                      <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                          style={{
                            background: done ? (current && txn.status === "Pending" ? "var(--warning)" : "var(--success)") : "var(--muted)",
                            color: done ? "white" : "var(--muted-foreground)",
                          }}
                        >
                          <Icon size={14} />
                        </div>
                        <span className="text-xs text-center leading-tight hidden sm:block" style={{ color: current ? "var(--foreground)" : "var(--muted-foreground)", fontWeight: current ? 600 : 400, maxWidth: "70px" }}>{label}</span>
                      </div>
                      {i < stepLabels.length - 1 && (
                        <div className="flex-1 h-0.5 mx-1 mt-[-20px]" style={{ background: i < txn.currentStep ? "var(--success)" : "var(--muted)" }} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Info */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  { label: "Diajukan", value: txn.submitted },
                  { label: "Tgl Pinjam", value: txn.borrowed },
                  { label: "Deadline", value: txn.deadline },
                  { label: "Durasi", value: "7 hari" },
                ].map(item => (
                  <div key={item.label} className="p-3 rounded-xl" style={{ background: "var(--muted)" }}>
                    <div className="text-xs mb-0.5" style={{ color: "var(--muted-foreground)" }}>{item.label}</div>
                    <div className="font-semibold text-xs" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{item.value}</div>
                  </div>
                ))}
              </div>

              {/* QR + Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--info-light)" }}>
                    <QrCode size={20} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold" style={{ color: "var(--foreground)" }}>QR Code</div>
                    <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>{txn.toolCode}-SMKN2</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {txn.status === "Dipinjam" && (
                    <button onClick={() => onNavigate("return")} className="px-3 py-2 rounded-xl text-xs font-semibold" style={{ background: "var(--warning-light)", color: "var(--warning)" }}>
                      Kembalikan
                    </button>
                  )}
                  {txn.status === "Pending" && (
                    <button className="px-3 py-2 rounded-xl text-xs font-semibold" style={{ background: "var(--danger-light)", color: "var(--danger)" }}>
                      <X size={12} className="inline mr-1" />Batalkan
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
