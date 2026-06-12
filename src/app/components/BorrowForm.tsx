import { useState } from "react";
import { Check, Upload, ChevronRight } from "lucide-react";

interface BorrowFormProps {
  onNavigate: (page: string) => void;
}

const steps = ["Pilih Alat", "Data Peminjam", "Upload Dokumen", "Konfirmasi"];

export function BorrowForm({ onNavigate }: BorrowFormProps) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ nama: "Ahmad Sulaiman", nis: "1234567890", kelas: "XII TKJ 1", hp: "082112345678", email: "ahmad@gmail.com", alasan: "", alat: "Mikroskop Binokuler", jumlah: "1", tglPinjam: "2026-06-15", tglKembali: "2026-06-22" });
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const handleNext = () => { if (step < 3) setStep(s => s + 1); };
  const handleBack = () => { if (step > 0) setStep(s => s - 1); };

  const equipment = [
    { id: "MKR-001", name: "Mikroskop Binokuler", cat: "Biologi", stock: 8 },
    { id: "MLT-005", name: "Multimeter Digital", cat: "Elektronika", stock: 6 },
    { id: "GUK-002", name: "Gelas Ukur 500ml", cat: "Kimia", stock: 15 },
    { id: "CAL-008", name: "Digital Caliper", cat: "Fisika", stock: 5 },
  ];

  const [selectedEquip, setSelectedEquip] = useState("MKR-001");

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Step Indicator */}
      <div className="flex items-center gap-0">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                style={{
                  background: i < step ? "var(--success)" : i === step ? "var(--primary)" : "var(--muted)",
                  color: i <= step ? "white" : "var(--muted-foreground)",
                }}
              >
                {i < step ? <Check size={16} /> : i + 1}
              </div>
              <span className="text-xs font-semibold hidden sm:block" style={{ color: i === step ? "var(--primary)" : "var(--muted-foreground)" }}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 mt-[-14px]" style={{ background: i < step ? "var(--success)" : "var(--muted)" }} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="rounded-2xl border p-6" style={{ background: "white", borderColor: "var(--border)" }}>
        {/* Step 1: Pilih Alat */}
        {step === 0 && (
          <div className="space-y-4">
            <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Pilih Alat yang Akan Dipinjam</h3>
            <div className="space-y-3">
              {equipment.map(e => (
                <label key={e.id} className="flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all" style={{
                  borderColor: selectedEquip === e.id ? "var(--primary)" : "var(--border)",
                  background: selectedEquip === e.id ? "var(--info-light)" : "white",
                }}>
                  <input type="radio" name="equipment" value={e.id} checked={selectedEquip === e.id} onChange={() => setSelectedEquip(e.id)} className="accent-blue-700" />
                  <div className="flex-1">
                    <div className="font-semibold text-sm" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{e.name}</div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{e.id} · {e.cat} · Stok: {e.stock} unit</div>
                  </div>
                  {selectedEquip === e.id && <Check size={16} style={{ color: "var(--primary)" }} />}
                </label>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>Tanggal Pinjam</label>
                <input type="date" value={form.tglPinjam} onChange={e => setForm(f => ({ ...f, tglPinjam: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>Tanggal Kembali</label>
                <input type="date" value={form.tglKembali} onChange={e => setForm(f => ({ ...f, tglKembali: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }} />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Data Peminjam */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Data Peminjam</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { key: "nama", label: "Nama Lengkap", type: "text" },
                { key: "nis", label: "NIS / NIP", type: "text" },
                { key: "kelas", label: "Kelas / Jabatan", type: "text" },
                { key: "hp", label: "No. HP / WhatsApp", type: "tel" },
                { key: "email", label: "Email", type: "email" },
              ].map(f => (
                <div key={f.key} className={f.key === "email" ? "sm:col-span-2" : ""}>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>{f.label}</label>
                  <input
                    type={f.type}
                    value={(form as any)[f.key]}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                    style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }}
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>Alasan Peminjaman</label>
                <textarea
                  value={form.alasan}
                  onChange={e => setForm(f => ({ ...f, alasan: e.target.value }))}
                  placeholder="Jelaskan keperluan peminjaman alat ini..."
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none resize-none"
                  style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Upload Dokumen */}
        {step === 2 && (
          <div className="space-y-5">
            <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Upload Dokumen Pendukung</h3>
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>Upload dokumen yang diperlukan untuk mendukung pengajuan peminjaman Anda.</p>
            {["Surat Tugas / Penugasan", "Surat Izin Praktikum"].map((docType, i) => (
              <div key={docType}>
                <label className="block text-xs font-semibold mb-2" style={{ color: "var(--foreground)" }}>{docType}</label>
                <div
                  className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all hover:border-blue-400"
                  style={{ borderColor: uploadedFiles[i] ? "var(--success)" : "var(--border)", background: uploadedFiles[i] ? "var(--success-light)" : "var(--input-background)" }}
                  onClick={() => setUploadedFiles(prev => { const n = [...prev]; n[i] = `dokumen_${i+1}.pdf`; return n; })}
                >
                  {uploadedFiles[i] ? (
                    <div className="flex items-center justify-center gap-2" style={{ color: "var(--success)" }}>
                      <Check size={20} />
                      <span className="text-sm font-semibold">{uploadedFiles[i]}</span>
                    </div>
                  ) : (
                    <div>
                      <Upload size={28} className="mx-auto mb-2" style={{ color: "var(--muted-foreground)" }} />
                      <p className="text-sm font-semibold mb-1" style={{ color: "var(--foreground)" }}>Klik untuk upload atau drag & drop</p>
                      <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>PDF, JPG, PNG — Maks. 5MB</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 4: Konfirmasi */}
        {step === 3 && (
          <div className="space-y-5">
            <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Konfirmasi Pengajuan</h3>
            <div className="p-4 rounded-2xl" style={{ background: "var(--info-light)", border: "1px solid var(--accent)" }}>
              <p className="text-sm font-semibold mb-3" style={{ color: "var(--primary)" }}>Ringkasan Peminjaman</p>
              <div className="space-y-2 text-sm">
                {[
                  ["Alat", equipment.find(e => e.id === selectedEquip)?.name || "-"],
                  ["Kode Alat", selectedEquip],
                  ["Peminjam", form.nama],
                  ["NIS/NIP", form.nis],
                  ["Kelas", form.kelas],
                  ["Tanggal Pinjam", form.tglPinjam],
                  ["Tanggal Kembali", form.tglKembali],
                  ["Durasi", "7 hari"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <span style={{ color: "var(--muted-foreground)" }}>{k}</span>
                    <span className="font-semibold text-right" style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-3 rounded-xl" style={{ background: "var(--warning-light)", border: "1px solid var(--warning)" }}>
              <p className="text-xs" style={{ color: "var(--warning)" }}>
                ⚠ Dengan mengklik "Kirim Pengajuan", Anda menyetujui syarat dan ketentuan peminjaman alat laboratorium SMKN 2 Palembang. Keterlambatan pengembalian akan dikenai denda Rp 5.000/hari.
              </p>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--muted)" }}>
              <input type="checkbox" id="agree" className="w-4 h-4" />
              <label htmlFor="agree" className="text-xs cursor-pointer" style={{ color: "var(--foreground)" }}>
                Saya menyetujui syarat dan ketentuan peminjaman alat laboratorium
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={handleBack}
          disabled={step === 0}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all disabled:opacity-40"
          style={{ background: "white", borderColor: "var(--border)", color: "var(--foreground)" }}
        >
          Kembali
        </button>
        {step < 3 ? (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "var(--primary)", color: "white" }}
          >
            Lanjut <ChevronRight size={16} />
          </button>
        ) : (
          <button
            onClick={() => onNavigate("borrow-status")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90 shadow-md"
            style={{ background: "var(--success)", color: "white" }}
          >
            <Check size={16} /> Kirim Pengajuan
          </button>
        )}
      </div>
    </div>
  );
}
