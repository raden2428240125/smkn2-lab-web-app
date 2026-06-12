import { useState } from "react";
import { QrCode, CheckCircle, X, Scan, Zap } from "lucide-react";

export function QRScanner({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
    }, 2000);
  };

  const scannedTool = {
    name: "Mikroskop Binokuler",
    code: "MKR-001",
    status: "Dipinjam",
    borrower: "Ahmad Sulaiman",
    deadline: "22 Jun 2026",
  };

  return (
    <div className="p-6 max-w-lg mx-auto space-y-6">
      <div className="text-center">
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Scan QR Code alat untuk validasi serah terima peminjaman
        </p>
      </div>

      {/* Scanner Area */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
        <div
          className="relative flex items-center justify-center cursor-pointer transition-all"
          style={{ height: "320px", background: scanning ? "#0d1b2a" : "var(--muted)" }}
          onClick={!scanned ? handleScan : undefined}
        >
          {scanning ? (
            <div className="text-center text-white">
              <div className="w-48 h-48 border-4 border-dashed rounded-2xl mx-auto mb-4 flex items-center justify-center relative" style={{ borderColor: "var(--accent)" }}>
                <div className="absolute inset-0 border-2 rounded-2xl animate-ping opacity-30" style={{ borderColor: "var(--accent)" }} />
                <QrCode size={64} style={{ color: "var(--accent)" }} />
                <div className="absolute w-full h-0.5 animate-bounce top-1/2" style={{ background: "var(--accent)" }} />
              </div>
              <p className="text-sm font-semibold" style={{ color: "var(--accent)" }}>Memindai QR Code...</p>
            </div>
          ) : scanned ? (
            <div className="text-center">
              <CheckCircle size={64} className="mx-auto mb-3" style={{ color: "var(--success)" }} />
              <p className="font-bold text-lg" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>QR Code Terdeteksi!</p>
              <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>Data alat berhasil dimuat</p>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-48 h-48 border-4 border-dashed rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ borderColor: "var(--border)" }}>
                <QrCode size={64} style={{ color: "var(--muted-foreground)" }} />
              </div>
              <p className="font-semibold" style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)" }}>Klik untuk Mensimulasikan Scan</p>
              <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>Arahkan kamera ke QR Code alat</p>
            </div>
          )}

          {/* Corner markers */}
          {!scanning && !scanned && (
            <>
              {[["top-4 left-4", "border-t-2 border-l-2"], ["top-4 right-4", "border-t-2 border-r-2"], ["bottom-4 left-4", "border-b-2 border-l-2"], ["bottom-4 right-4", "border-b-2 border-r-2"]].map(([pos, cls]) => (
                <div key={pos} className={`absolute w-8 h-8 ${pos} ${cls} rounded-sm`} style={{ borderColor: "var(--primary)" }} />
              ))}
            </>
          )}
        </div>

        {/* Instructions */}
        <div className="p-4 border-t" style={{ borderColor: "var(--border)" }}>
          <div className="flex gap-2">
            {[
              { icon: <Scan size={14} />, text: "Posisikan QR Code dalam frame" },
              { icon: <Zap size={14} />, text: "Scan otomatis dalam 2 detik" },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-1.5 flex-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                {item.icon} {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Result Card */}
      {scanned && (
        <div className="rounded-2xl border p-5 space-y-4" style={{ background: "white", borderColor: "var(--success)", boxShadow: "0 0 0 2px var(--success-light)" }}>
          <div className="flex items-center justify-between">
            <h4 className="font-bold" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Hasil Scan</h4>
            <span className="px-2 py-0.5 rounded-lg text-xs font-semibold" style={{ background: "var(--success-light)", color: "var(--success)" }}>
              ✓ Terverifikasi
            </span>
          </div>
          <div className="space-y-2.5">
            {[
              ["Nama Alat", scannedTool.name],
              ["Kode Alat", scannedTool.code],
              ["Status", scannedTool.status],
              ["Peminjam", scannedTool.borrower],
              ["Deadline", scannedTool.deadline],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm">
                <span style={{ color: "var(--muted-foreground)" }}>{k}</span>
                <span className="font-semibold" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{v}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-2">
            <button
              onClick={() => setScanned(false)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border transition-all"
              style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", background: "white" }}
            >
              <X size={15} /> Batal
            </button>
            <button
              onClick={() => onNavigate("return")}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
              style={{ background: "var(--primary)", color: "white" }}
            >
              Konfirmasi Serah Terima
            </button>
          </div>
        </div>
      )}

      {!scanned && (
        <button
          onClick={handleScan}
          disabled={scanning}
          className="w-full py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-60"
          style={{ background: "var(--primary)", color: "white" }}
        >
          {scanning ? "Memindai..." : "Mulai Scan QR Code"}
        </button>
      )}
    </div>
  );
}
