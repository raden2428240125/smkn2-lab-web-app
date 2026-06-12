import { Download, FileText } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";

const monthlyData = [
  { month: "Jan", peminjaman: 38, pengembalian: 35 },
  { month: "Feb", peminjaman: 42, pengembalian: 40 },
  { month: "Mar", peminjaman: 55, pengembalian: 52 },
  { month: "Apr", peminjaman: 48, pengembalian: 47 },
  { month: "Mei", peminjaman: 61, pengembalian: 58 },
  { month: "Jun", peminjaman: 52, pengembalian: 49 },
];

const topEquipment = [
  { name: "Mikroskop Binokuler", count: 78 },
  { name: "Multimeter Digital", count: 64 },
  { name: "Labu Erlenmeyer", count: 59 },
  { name: "Digital Caliper", count: 45 },
  { name: "Osiloskop Digital", count: 38 },
  { name: "Solder Station", count: 32 },
];

const categoryData = [
  { name: "Elektronika", value: 35, color: "#0D47A1" },
  { name: "Kimia", value: 28, color: "#1976D2" },
  { name: "Biologi", value: 20, color: "#42A5F5" },
  { name: "Fisika", value: 12, color: "#2e7d32" },
  { name: "Jaringan", value: 5, color: "#f57c00" },
];

const utilizationData = [
  { name: "Mikroskop", utilitas: 78 },
  { name: "Multimeter", utilitas: 64 },
  { name: "Osiloskop", utilitas: 45 },
  { name: "Caliper", utilitas: 38 },
  { name: "Solder", utilitas: 32 },
];

const fineData = [
  { month: "Jan", denda: 35000 },
  { month: "Feb", denda: 25000 },
  { month: "Mar", denda: 55000 },
  { month: "Apr", denda: 20000 },
  { month: "Mei", denda: 45000 },
  { month: "Jun", denda: 30000 },
];

export function StatisticsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Peminjaman 2026", value: "296", sub: "+12% vs 2025", color: "var(--primary)" },
          { label: "Rata-rata/Bulan", value: "49", sub: "Peminjaman aktif", color: "var(--secondary)" },
          { label: "Tingkat Pengembalian", value: "96.6%", sub: "Tepat waktu", color: "var(--success)" },
          { label: "Total Denda", value: "Rp 210rb", sub: "Semester ini", color: "var(--danger)" },
        ].map(s => (
          <div key={s.label} className="p-5 rounded-2xl border" style={{ background: "white", borderColor: "var(--border)" }}>
            <div className="font-bold mb-0.5" style={{ fontFamily: "var(--font-sans)", fontSize: "1.4rem", color: s.color }}>{s.value}</div>
            <div className="text-xs font-semibold" style={{ color: "var(--foreground)" }}>{s.label}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Export Buttons */}
      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all hover:bg-red-50" style={{ background: "white", borderColor: "var(--border)", color: "var(--danger)" }}>
          <FileText size={15} /> Export PDF
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all hover:bg-green-50" style={{ background: "white", borderColor: "var(--border)", color: "var(--success)" }}>
          <Download size={15} /> Export Excel
        </button>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Monthly Loans */}
        <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--border)" }}>
          <h3 className="mb-4" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Peminjaman per Bulan (2026)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
              <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px", border: "1px solid var(--border)" }} />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="peminjaman" fill="#0D47A1" radius={[4, 4, 0, 0]} name="Peminjaman" />
              <Bar dataKey="pengembalian" fill="#42A5F5" radius={[4, 4, 0, 0]} name="Pengembalian" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--border)" }}>
          <h3 className="mb-4" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Kategori Terpopuler</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" cx="50%" cy="50%" outerRadius={80} innerRadius={40}>
                  {categoryData.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {categoryData.map(c => (
                <div key={c.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: c.color }} />
                  <div className="flex-1 text-xs" style={{ color: "var(--foreground)" }}>{c.name}</div>
                  <div className="font-bold text-xs" style={{ color: c.color }}>{c.value}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Equipment */}
        <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--border)" }}>
          <h3 className="mb-4" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Alat Paling Sering Dipinjam</h3>
          <div className="space-y-3">
            {topEquipment.map((e, i) => (
              <div key={e.name} className="flex items-center gap-3">
                <span className="w-5 text-xs font-bold" style={{ color: i < 3 ? "var(--primary)" : "var(--muted-foreground)" }}>#{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold" style={{ color: "var(--foreground)" }}>{e.name}</span>
                    <span style={{ color: "var(--muted-foreground)" }}>{e.count}x</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: "var(--muted)" }}>
                    <div className="h-full rounded-full" style={{ width: `${(e.count / 78) * 100}%`, background: i === 0 ? "var(--primary)" : i === 1 ? "var(--secondary)" : "var(--accent)" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fine Chart */}
        <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--border)" }}>
          <h3 className="mb-4" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "0.95rem" }}>Jumlah Denda per Bulan</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={fineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickFormatter={v => `${v / 1000}rb`} />
              <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px" }} formatter={(v: number) => [`Rp ${v.toLocaleString("id")}`, "Denda"]} />
              <Line type="monotone" dataKey="denda" stroke="#d32f2f" strokeWidth={2} dot={{ r: 4, fill: "#d32f2f" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
