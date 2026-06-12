import { useState } from "react";
import { AlertTriangle, Upload, Check, Camera } from "lucide-react";

interface ReturnPageProps {
  onNavigate: (page: string) => void;
}

export function ReturnPage({ onNavigate }: ReturnPageProps) {
  const [condition, setCondition] = useState("Baik");
  const [notes, setNotes] = useState("");
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const isLate = true;
  const daysLate = 3;
  const finePerDay = 5000;
  const totalFine = daysLate * finePerDay;

  const conditions = ["Baik", "Ada Goresan Ringan", "Rusak Ringan", "Rusak Berat"];

  if (confirmed) {
    return (
      <div className="p-6 max-w-lg mx-auto">
        <div className="rounded-2xl border p-10 text-center" style={{ background: "white", borderColor: "var(--border)" }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--success-light)" }}>
            <Check size={40} style={{ color: "var(--success)" }} />
          </div>
          <h3 className="mb-2" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "1.25rem" }}>Pengembalian Dikonfirmasi!</h3>
          <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>
            Alat <b>Multimeter Digital (MLT-005)</b> telah berhasil dikembalikan. Laboran akan memverifikasi kondisi alat.
          </p>
          {isLate && (
            <div className="mb-5 p-4 rounded-xl" style={{ background: "var(--danger-light)", border: "1px solid var(--danger)" }}>
              <p className="text-sm font-semibold" style={{ color: "var(--danger)" }}>Denda Keterlambatan</p>
              <p className="mt-1" style={{ fontFamily: "var(--font-sans)", fontSize: "1.5rem", fontWeight: 700, color: "var(--danger)" }}>
                Rp {totalFine.toLocaleString("id")}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>{daysLate} hari × Rp {finePerDay.toLocaleString("id")}/hari</p>
            </div>
          )}
          <button onClick={() => onNavigate("dashboard")} className="w-full py-3 rounded-xl font-semibold text-sm" style={{ background: "var(--primary)", color: "white" }}>
            Kembali ke Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-lg mx-auto space-y-5">
      {/* Late Warning */}
      {isLate && (
        <div className="p-4 rounded-2xl flex items-start gap-3" style={{ background: "var(--danger-light)", border: "1px solid var(--danger)" }}>
          <AlertTriangle size={20} style={{ color: "var(--danger)", flexShrink: 0, marginTop: 1 }} />
          <div>
            <p className="font-bold text-sm" style={{ color: "var(--danger)" }}>Pengembalian Terlambat!</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--danger)" }}>
              Terlambat {daysLate} hari. Total denda: <b>Rp {totalFine.toLocaleString("id")}</b> (Rp {finePerDay.toLocaleString("id")}/hari)
            </p>
          </div>
        </div>
      )}

      {/* Equipment Summary */}
      <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--border)" }}>
        <h4 className="font-bold mb-3" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Ringkasan Peminjaman</h4>
        <div className="space-y-2 text-sm">
          {[
            ["Nama Alat", "Multimeter Digital"],
            ["Kode Alat", "MLT-005"],
            ["ID Transaksi", "TXN-002"],
            ["Tanggal Pinjam", "01 Jun 2026"],
            ["Batas Kembali", "05 Jun 2026"],
            ["Dikembalikan", "12 Jun 2026"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <span style={{ color: "var(--muted-foreground)" }}>{k}</span>
              <span className="font-semibold" style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Condition Form */}
      <div className="rounded-2xl border p-5 space-y-4" style={{ background: "white", borderColor: "var(--border)" }}>
        <h4 className="font-bold" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Kondisi Saat Dikembalikan</h4>

        <div className="grid grid-cols-2 gap-2">
          {conditions.map(c => (
            <button
              key={c}
              onClick={() => setCondition(c)}
              className="p-3 rounded-xl text-xs font-semibold text-left border transition-all"
              style={{
                borderColor: condition === c ? "var(--primary)" : "var(--border)",
                background: condition === c ? "var(--info-light)" : "white",
                color: condition === c ? "var(--primary)" : "var(--foreground)",
              }}
            >
              {condition === c && <Check size={12} className="inline mr-1" />}
              {c}
            </button>
          ))}
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>Catatan Kerusakan / Keterangan</label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Tuliskan kondisi alat secara detail (opsional jika kondisi baik)..."
            rows={3}
            className="w-full px-3 py-2.5 rounded-xl text-sm outline-none resize-none"
            style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }}
          />
        </div>

        {/* Photo Upload */}
        <div>
          <label className="block text-xs font-semibold mb-2" style={{ color: "var(--foreground)" }}>Foto Bukti Kondisi Alat</label>
          <div
            className="border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all"
            style={{
              borderColor: photoUploaded ? "var(--success)" : "var(--border)",
              background: photoUploaded ? "var(--success-light)" : "var(--input-background)",
            }}
            onClick={() => setPhotoUploaded(true)}
          >
            {photoUploaded ? (
              <div className="flex items-center justify-center gap-2" style={{ color: "var(--success)" }}>
                <Check size={18} />
                <span className="text-sm font-semibold">foto_kondisi_alat.jpg</span>
              </div>
            ) : (
              <div>
                <Camera size={28} className="mx-auto mb-2" style={{ color: "var(--muted-foreground)" }} />
                <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Upload foto kondisi alat</p>
                <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>JPG, PNG — Maks. 5MB</p>
              </div>
            )}
          </div>
        </div>

        {/* Fine Calculation */}
        {isLate && (
          <div className="p-4 rounded-xl" style={{ background: "var(--danger-light)", border: "1px solid var(--danger)" }}>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--danger)" }}>Kalkulasi Denda Keterlambatan</p>
            <div className="space-y-1 text-xs" style={{ color: "var(--danger)" }}>
              <div className="flex justify-between"><span>Keterlambatan</span><span>{daysLate} hari</span></div>
              <div className="flex justify-between"><span>Denda/hari</span><span>Rp {finePerDay.toLocaleString("id")}</span></div>
              <div className="flex justify-between font-bold pt-1 border-t" style={{ borderColor: "rgba(211,47,47,0.3)" }}>
                <span>Total Denda</span><span>Rp {totalFine.toLocaleString("id")}</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold border" style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", background: "white" }}>
            <Upload size={14} className="inline mr-1" />Simpan Dokumentasi
          </button>
          <button
            onClick={() => setConfirmed(true)}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "var(--primary)", color: "white" }}
          >
            Konfirmasi Pengembalian
          </button>
        </div>
      </div>
    </div>
  );
}
