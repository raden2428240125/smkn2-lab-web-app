import { useState } from "react";
import { MapPin, Package, Cpu, ChevronLeft, QrCode, Calendar, ClipboardList } from "lucide-react";

interface EquipmentDetailProps {
  onNavigate: (page: string) => void;
}

export function EquipmentDetail({ onNavigate }: EquipmentDetailProps) {
  const [borrowDate, setBorrowDate] = useState("2026-06-15");
  const [returnDate, setReturnDate] = useState("2026-06-22");
  const [purpose, setPurpose] = useState("");

  const specs = [
    ["Merek", "Olympus"],
    ["Model", "CX23"],
    ["Pembesaran", "40x - 1000x"],
    ["Lensa Okuler", "10x / 22mm"],
    ["Lensa Objektif", "4x, 10x, 40x, 100x"],
    ["Sumber Cahaya", "LED, 3W"],
    ["Berat", "2.9 kg"],
  ];

  const availabilityDays = [
    { date: "13", available: true }, { date: "14", available: true }, { date: "15", available: false },
    { date: "16", available: false }, { date: "17", available: true }, { date: "18", available: true },
    { date: "19", available: true }, { date: "20", available: false }, { date: "21", available: true },
    { date: "22", available: true }, { date: "23", available: true }, { date: "24", available: false },
    { date: "25", available: true }, { date: "26", available: true },
  ];

  return (
    <div className="p-6 space-y-6">
      <button onClick={() => onNavigate("catalog")} className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--primary)" }}>
        <ChevronLeft size={16} /> Kembali ke Katalog
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left - Image & Info */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl overflow-hidden border" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="h-72 overflow-hidden bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1762507499714-e0060c6b6a13?w=800&h=400&fit=crop&auto=format"
                alt="Mikroskop Binokuler"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md text-xs font-medium mb-2" style={{ background: "var(--info-light)", color: "var(--primary)" }}>Biologi</span>
                  <h2 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "1.4rem", fontWeight: 700 }}>Mikroskop Binokuler</h2>
                </div>
                <span className="px-3 py-1 rounded-xl text-sm font-semibold flex-shrink-0" style={{ background: "var(--success-light)", color: "var(--success)" }}>Tersedia</span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
                {[
                  { icon: <Package size={16} />, label: "Kode Alat", value: "MKR-001" },
                  { icon: <MapPin size={16} />, label: "Lokasi", value: "Lab Biologi Lt. 2" },
                  { icon: <Cpu size={16} />, label: "Stok Tersedia", value: "8 / 10 unit" },
                  { icon: <Package size={16} />, label: "Kondisi", value: "Baik" },
                ].map(item => (
                  <div key={item.label} className="p-3 rounded-xl" style={{ background: "var(--muted)" }}>
                    <div className="flex items-center gap-1.5 mb-1" style={{ color: "var(--muted-foreground)" }}>
                      {item.icon}
                      <span className="text-xs">{item.label}</span>
                    </div>
                    <div className="font-semibold text-sm" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="mb-5">
                <h3 className="mb-2" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Deskripsi</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  Mikroskop binokuler Olympus CX23 adalah mikroskop biologis yang dirancang untuk penggunaan pendidikan. Dilengkapi dengan sistem optik UIS2 (Universal Infinity System), memberikan kejernihan gambar yang luar biasa untuk pengamatan spesimen biologis, histologi, dan sitologi.
                </p>
              </div>

              <div className="mb-5">
                <h3 className="mb-3" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Spesifikasi Teknis</h3>
                <div className="rounded-xl overflow-hidden border" style={{ borderColor: "var(--border)" }}>
                  {specs.map(([k, v], i) => (
                    <div key={k} className="flex text-sm" style={{ background: i % 2 === 0 ? "var(--muted)" : "white", borderTop: i > 0 ? "1px solid var(--border)" : "none" }}>
                      <div className="w-44 flex-shrink-0 px-4 py-2.5 font-semibold" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-sans)" }}>{k}</div>
                      <div className="px-4 py-2.5" style={{ color: "var(--foreground)" }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* QR Code Section */}
              <div className="flex items-center gap-6 p-4 rounded-2xl border" style={{ borderColor: "var(--border)", background: "var(--muted)" }}>
                <div className="w-20 h-20 flex items-center justify-center rounded-xl" style={{ background: "white" }}>
                  <QrCode size={48} style={{ color: "var(--primary)" }} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>QR Code Alat</h4>
                  <p className="text-xs mb-2" style={{ color: "var(--muted-foreground)" }}>Scan QR Code ini untuk validasi peminjaman dan pengembalian alat</p>
                  <p className="font-mono text-xs px-2 py-1 rounded-lg inline-block" style={{ background: "var(--primary)", color: "white" }}>MKR-001-SMKN2LAB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Availability Calendar */}
          <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={18} style={{ color: "var(--primary)" }} />
              <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Ketersediaan Juni 2026</h3>
            </div>
            <div className="flex gap-4 mb-3">
              <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--muted-foreground)" }}>
                <div className="w-3 h-3 rounded" style={{ background: "var(--success-light)", border: "1px solid var(--success)" }} /> Tersedia
              </div>
              <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--muted-foreground)" }}>
                <div className="w-3 h-3 rounded" style={{ background: "var(--danger-light)", border: "1px solid var(--danger)" }} /> Habis
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {availabilityDays.map(d => (
                <div
                  key={d.date}
                  className="aspect-square rounded-lg flex items-center justify-center text-xs font-semibold"
                  style={{
                    background: d.available ? "var(--success-light)" : "var(--danger-light)",
                    color: d.available ? "var(--success)" : "var(--danger)",
                  }}
                >
                  {d.date}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right - Loan Form */}
        <div>
          <div className="rounded-2xl border p-5 sticky top-20" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="flex items-center gap-2 mb-5">
              <ClipboardList size={18} style={{ color: "var(--primary)" }} />
              <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Form Peminjaman</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>Tanggal Pinjam</label>
                <input type="date" value={borrowDate} onChange={e => setBorrowDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>Tanggal Kembali</label>
                <input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>Jumlah Unit</label>
                <select className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }}>
                  {[1,2,3,4,5].map(n => <option key={n}>{n} unit</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>Tujuan Peminjaman</label>
                <textarea
                  value={purpose}
                  onChange={e => setPurpose(e.target.value)}
                  placeholder="Jelaskan tujuan peminjaman alat ini..."
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none resize-none"
                  style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }}
                />
              </div>

              <div className="p-3 rounded-xl" style={{ background: "var(--warning-light)", border: "1px solid var(--warning)" }}>
                <p className="text-xs font-semibold mb-1" style={{ color: "var(--warning)" }}>Perhatian</p>
                <p className="text-xs" style={{ color: "var(--warning)" }}>Peminjaman maks. 7 hari. Keterlambatan dikenai denda Rp 5.000/hari.</p>
              </div>

              <button
                onClick={() => onNavigate("borrow-form")}
                className="w-full py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
                style={{ background: "var(--primary)", color: "white" }}
              >
                Ajukan Peminjaman
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
