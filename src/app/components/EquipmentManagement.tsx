import { useState } from "react";
import { Plus, Edit, Trash2, QrCode, X, Search } from "lucide-react";

const inventory = [
  { id: "MKR-001", name: "Mikroskop Binokuler", cat: "Biologi", stock: 8, total: 10, condition: "Baik", status: "Tersedia", location: "Lab Biologi Lt.2" },
  { id: "GUK-002", name: "Gelas Ukur 500ml", cat: "Kimia", stock: 15, total: 20, condition: "Baik", status: "Tersedia", location: "Lab Kimia Lt.1" },
  { id: "ERL-003", name: "Labu Erlenmeyer", cat: "Kimia", stock: 12, total: 15, condition: "Baik", status: "Tersedia", location: "Lab Kimia Lt.1" },
  { id: "RTR-004", name: "Rak Tabung Reaksi", cat: "Kimia", stock: 0, total: 8, condition: "Baik", status: "Dipinjam", location: "Lab Kimia Lt.1" },
  { id: "MLT-005", name: "Multimeter Digital", cat: "Elektronika", stock: 6, total: 12, condition: "Baik", status: "Tersedia", location: "Lab Elektronika Lt.3" },
  { id: "OSC-006", name: "Osiloskop Digital", cat: "Elektronika", stock: 2, total: 5, condition: "Baik", status: "Tersedia", location: "Lab Elektronika Lt.3" },
  { id: "PSU-007", name: "Power Supply DC", cat: "Elektronika", stock: 0, total: 8, condition: "Maintenance", status: "Maintenance", location: "Lab Elektronika Lt.3" },
  { id: "CAL-008", name: "Digital Caliper", cat: "Fisika", stock: 5, total: 6, condition: "Baik", status: "Tersedia", location: "Lab Fisika Lt.2" },
  { id: "SLD-009", name: "Solder Station", cat: "Elektronika", stock: 3, total: 4, condition: "Baik", status: "Tersedia", location: "Lab Elektronika Lt.3" },
  { id: "MKT-010", name: "Mikrotik RB4011", cat: "Jaringan Komputer", stock: 4, total: 6, condition: "Baik", status: "Tersedia", location: "Lab Jaringan Lt.3" },
];

const statusStyle: Record<string, { bg: string; color: string }> = {
  "Tersedia": { bg: "var(--success-light)", color: "var(--success)" },
  "Dipinjam": { bg: "var(--warning-light)", color: "var(--warning)" },
  "Maintenance": { bg: "var(--danger-light)", color: "var(--danger)" },
};

export function EquipmentManagement() {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = inventory.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-5">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
          <input type="text" placeholder="Cari alat atau kode..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
            style={{ background: "white", border: "1.5px solid var(--border)", color: "var(--foreground)" }} />
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
          style={{ background: "var(--primary)", color: "white" }}>
          <Plus size={16} /> Tambah Alat Baru
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ["Total Alat", inventory.length.toString(), "var(--primary)"],
          ["Tersedia", inventory.filter(e => e.status === "Tersedia").length.toString(), "var(--success)"],
          ["Dipinjam", inventory.filter(e => e.status === "Dipinjam").length.toString(), "var(--warning)"],
          ["Maintenance", inventory.filter(e => e.status === "Maintenance").length.toString(), "var(--danger)"],
        ].map(([l, v, c]) => (
          <div key={l} className="p-4 rounded-2xl border text-center" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="font-bold text-xl" style={{ fontFamily: "var(--font-sans)", color: c as string }}>{v}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--muted)" }}>
                {["Kode Alat", "Nama Alat", "Kategori", "Lokasi", "Stok", "Kondisi", "Status", "Aksi"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => {
                const st = statusStyle[e.status] || statusStyle["Tersedia"];
                return (
                  <tr key={e.id} className="border-t hover:bg-gray-50 transition-colors" style={{ borderColor: "var(--border)" }}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold" style={{ color: "var(--primary)" }}>{e.id}</td>
                    <td className="px-4 py-3 font-semibold text-xs whitespace-nowrap" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{e.name}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-md text-xs" style={{ background: "var(--info-light)", color: "var(--primary)" }}>{e.cat}</span></td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{e.location}</td>
                    <td className="px-4 py-3 text-xs font-semibold" style={{ color: e.stock === 0 ? "var(--danger)" : "var(--success)" }}>{e.stock}/{e.total}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--foreground)" }}>{e.condition}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-lg text-xs font-semibold" style={{ background: st.bg, color: st.color }}>{e.status}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors" style={{ color: "var(--primary)" }} title="QR Code"><QrCode size={14} /></button>
                        <button className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors" style={{ color: "var(--secondary)" }} title="Edit"><Edit size={14} /></button>
                        <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors" style={{ color: "var(--danger)" }} title="Hapus"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-lg rounded-2xl p-6 shadow-2xl" style={{ background: "white" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "1.1rem" }}>Tambah Alat Baru</h3>
              <button onClick={() => setShowModal(false)}><X size={20} style={{ color: "var(--muted-foreground)" }} /></button>
            </div>
            <div className="space-y-3">
              {[
                { label: "Nama Alat", placeholder: "Contoh: Mikroskop Binokuler" },
                { label: "Kode Alat", placeholder: "Contoh: MKR-001" },
                { label: "Lokasi Penyimpanan", placeholder: "Contoh: Lab Biologi Lt.2" },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--foreground)" }}>{f.label}</label>
                  <input type="text" placeholder={f.placeholder} className="w-full px-3 py-2.5 rounded-xl text-sm outline-none" style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }} />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--foreground)" }}>Kategori</label>
                  <select className="w-full px-3 py-2.5 rounded-xl text-sm outline-none" style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }}>
                    {["Kimia", "Biologi", "Fisika", "Elektronika", "Jaringan Komputer"].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "var(--foreground)" }}>Jumlah Unit</label>
                  <input type="number" placeholder="0" className="w-full px-3 py-2.5 rounded-xl text-sm outline-none" style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: "var(--foreground)" }}>Kondisi</label>
                <select className="w-full px-3 py-2.5 rounded-xl text-sm outline-none" style={{ background: "var(--input-background)", border: "1.5px solid var(--border)", color: "var(--foreground)" }}>
                  {["Baik", "Rusak Ringan", "Rusak Berat", "Maintenance"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold border" style={{ borderColor: "var(--border)", color: "var(--foreground)", background: "white" }}>Batal</button>
                <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "var(--primary)", color: "white" }}>
                  <QrCode size={14} className="inline mr-1.5" />Simpan & Generate QR
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
