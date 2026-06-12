import { useState } from "react";
import { Search, SlidersHorizontal, Eye, ClipboardList } from "lucide-react";

interface CatalogPageProps {
  onNavigate: (page: string) => void;
}

const allEquipment = [
  { id: "MKR-001", name: "Mikroskop Binokuler", cat: "Biologi", stock: 8, total: 10, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1762507499714-e0060c6b6a13?w=300&h=200&fit=crop&auto=format" },
  { id: "GUK-002", name: "Gelas Ukur 500ml", cat: "Kimia", stock: 15, total: 20, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=300&h=200&fit=crop&auto=format" },
  { id: "ERL-003", name: "Labu Erlenmeyer", cat: "Kimia", stock: 12, total: 15, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=300&h=200&fit=crop&auto=format" },
  { id: "RTR-004", name: "Rak Tabung Reaksi", cat: "Kimia", stock: 0, total: 8, condition: "Baik", status: "Dipinjam", img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=300&h=200&fit=crop&auto=format" },
  { id: "MLT-005", name: "Multimeter Digital", cat: "Elektronika", stock: 6, total: 12, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=300&h=200&fit=crop&auto=format" },
  { id: "OSC-006", name: "Osiloskop Digital", cat: "Elektronika", stock: 2, total: 5, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&h=200&fit=crop&auto=format" },
  { id: "PSU-007", name: "Power Supply DC", cat: "Elektronika", stock: 0, total: 8, condition: "Maintenance", status: "Maintenance", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&auto=format" },
  { id: "CAL-008", name: "Digital Caliper", cat: "Fisika", stock: 5, total: 6, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300&h=200&fit=crop&auto=format" },
  { id: "SLD-009", name: "Solder Station", cat: "Elektronika", stock: 3, total: 4, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&h=200&fit=crop&auto=format" },
  { id: "MKT-010", name: "Mikrotik RB4011", cat: "Jaringan Komputer", stock: 4, total: 6, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop&auto=format" },
  { id: "PSC-011", name: "Power Supply AC", cat: "Fisika", stock: 3, total: 5, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300&h=200&fit=crop&auto=format" },
  { id: "GBG-012", name: "Gelas Beaker 250ml", cat: "Kimia", stock: 20, total: 25, condition: "Baik", status: "Tersedia", img: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=300&h=200&fit=crop&auto=format" },
];

const categories = ["Semua", "Kimia", "Fisika", "Biologi", "Elektronika", "Jaringan Komputer"];

const statusStyle: Record<string, { bg: string; color: string }> = {
  "Tersedia": { bg: "var(--success-light)", color: "var(--success)" },
  "Dipinjam": { bg: "var(--warning-light)", color: "var(--warning)" },
  "Maintenance": { bg: "var(--danger-light)", color: "var(--danger)" },
};

export function CatalogPage({ onNavigate }: CatalogPageProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = allEquipment.filter(e => {
    const matchCat = activeCategory === "Semua" || e.cat === activeCategory;
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
          <input
            type="text"
            placeholder="Cari nama alat atau kode..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
            style={{ background: "white", border: "1.5px solid var(--border)", color: "var(--foreground)" }}
            onFocus={e => (e.target.style.borderColor = "var(--primary)")}
            onBlur={e => (e.target.style.borderColor = "var(--border)")}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border" style={{ background: "white", borderColor: "var(--border)", color: "var(--foreground)" }}>
          <SlidersHorizontal size={16} /> Filter
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: activeCategory === cat ? "var(--primary)" : "white",
              color: activeCategory === cat ? "white" : "var(--muted-foreground)",
              border: activeCategory === cat ? "none" : "1px solid var(--border)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Menampilkan <b style={{ color: "var(--foreground)" }}>{filtered.length}</b> alat
        </p>
        <div className="flex gap-1">
          {(["grid", "list"] as const).map(v => (
            <button key={v} onClick={() => setViewMode(v)} className="p-2 rounded-lg text-xs" style={{ background: viewMode === v ? "var(--primary)" : "white", color: viewMode === v ? "white" : "var(--muted-foreground)", border: "1px solid var(--border)" }}>
              {v === "grid" ? "⊞" : "≡"}
            </button>
          ))}
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(e => {
            const st = statusStyle[e.status] || statusStyle["Tersedia"];
            return (
              <div key={e.id} className="rounded-2xl border overflow-hidden hover:shadow-lg transition-all hover:-translate-y-0.5 group" style={{ background: "white", borderColor: "var(--border)" }}>
                <div className="h-40 overflow-hidden bg-gray-100 relative">
                  <img src={e.img} alt={e.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onError={(ev) => (ev.currentTarget.src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300&h=200&fit=crop")} />
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-lg text-xs font-semibold" style={{ background: st.bg, color: st.color }}>
                    {e.status}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-md text-xs font-medium mb-1" style={{ background: "var(--info-light)", color: "var(--primary)" }}>{e.cat}</span>
                      <h4 className="font-semibold text-sm leading-snug" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{e.name}</h4>
                    </div>
                  </div>
                  <div className="space-y-1 mb-3">
                    <div className="flex justify-between text-xs">
                      <span style={{ color: "var(--muted-foreground)" }}>Kode</span>
                      <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>{e.id}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span style={{ color: "var(--muted-foreground)" }}>Stok</span>
                      <span className="font-semibold" style={{ color: e.stock === 0 ? "var(--danger)" : "var(--success)" }}>{e.stock}/{e.total}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span style={{ color: "var(--muted-foreground)" }}>Kondisi</span>
                      <span style={{ color: "var(--foreground)" }}>{e.condition}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => onNavigate("equipment-detail")} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-semibold border transition-all hover:bg-gray-50" style={{ borderColor: "var(--border)", color: "var(--foreground)" }}>
                      <Eye size={13} /> Detail
                    </button>
                    <button
                      onClick={() => onNavigate("borrow-form")}
                      disabled={e.status !== "Tersedia"}
                      className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                      style={{ background: "var(--primary)", color: "white" }}
                    >
                      <ClipboardList size={13} /> Pinjam
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--muted)" }}>
                {["Kode", "Nama Alat", "Kategori", "Stok", "Kondisi", "Status", "Aksi"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => {
                const st = statusStyle[e.status] || statusStyle["Tersedia"];
                return (
                  <tr key={e.id} className="border-t hover:bg-gray-50 transition-colors" style={{ borderColor: "var(--border)" }}>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--primary)" }}>{e.id}</td>
                    <td className="px-4 py-3 font-semibold text-xs" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{e.name}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-md text-xs" style={{ background: "var(--info-light)", color: "var(--primary)" }}>{e.cat}</span></td>
                    <td className="px-4 py-3 text-xs font-semibold" style={{ color: e.stock === 0 ? "var(--danger)" : "var(--success)" }}>{e.stock}/{e.total}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--foreground)" }}>{e.condition}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-lg text-xs font-semibold" style={{ background: st.bg, color: st.color }}>{e.status}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => onNavigate("equipment-detail")} className="px-2 py-1 rounded-lg text-xs border" style={{ borderColor: "var(--border)", color: "var(--foreground)" }}>Detail</button>
                        <button onClick={() => onNavigate("borrow-form")} disabled={e.status !== "Tersedia"} className="px-2 py-1 rounded-lg text-xs disabled:opacity-40" style={{ background: "var(--primary)", color: "white" }}>Pinjam</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
