import { useState } from "react";
import { FlaskConical, QrCode, CheckCircle, Bell, BarChart2, ChevronRight, Menu, X, MapPin, Phone, Mail, Microscope, Zap, Shield } from "lucide-react";

interface LandingPageProps {
  onNavigate: (page: string, role?: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    { icon: <BarChart2 size={24} />, title: "Real Time Inventory", desc: "Monitor stok alat laboratorium secara langsung dan akurat setiap saat." },
    { icon: <QrCode size={24} />, title: "QR Code Tracking", desc: "Setiap alat memiliki QR Code unik untuk validasi serah terima yang cepat." },
    { icon: <CheckCircle size={24} />, title: "Approval Laboran", desc: "Sistem persetujuan berlapis memastikan penggunaan alat yang bertanggung jawab." },
    { icon: <Bell size={24} />, title: "Notifikasi Otomatis", desc: "Pengingat otomatis untuk deadline pengembalian dan status peminjaman." },
    { icon: <BarChart2 size={24} />, title: "Statistik Penggunaan", desc: "Laporan lengkap penggunaan alat untuk mendukung keputusan pengelolaan lab." },
    { icon: <Shield size={24} />, title: "Aman & Terintegrasi", desc: "Data tersimpan aman dengan sistem akses berbasis peran yang ketat." },
  ];

  const equipment = [
    { name: "Mikroskop Binokuler", cat: "Biologi", stock: 8, img: "https://images.unsplash.com/photo-1762507499714-e0060c6b6a13?w=300&h=200&fit=crop&auto=format" },
    { name: "Multimeter Digital", cat: "Elektronika", stock: 12, img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=300&h=200&fit=crop&auto=format" },
    { name: "Labu Erlenmeyer", cat: "Kimia", stock: 20, img: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=300&h=200&fit=crop&auto=format" },
    { name: "Osiloskop Digital", cat: "Elektronika", stock: 5, img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&h=200&fit=crop&auto=format" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "var(--primary)" }}>
                <FlaskConical size={20} className="text-white" />
              </div>
              <div>
                <div className="font-bold leading-none" style={{ color: "var(--primary)", fontFamily: "var(--font-sans)", fontSize: "1rem" }}>SMKN 2 LAB</div>
                <div className="text-xs leading-none" style={{ color: "var(--muted-foreground)" }}>Sistem Peminjaman Alat</div>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              {["Home", "Tentang Sistem", "Katalog Alat", "Panduan"].map(item => (
                <a key={item} href="#" className="text-sm hover:opacity-80 transition-opacity" style={{ color: "var(--foreground)" }}>{item}</a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate("login")}
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-90 active:scale-95"
                style={{ background: "var(--primary)", color: "white" }}
              >
                Login
              </button>
              <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-white px-4 py-4 flex flex-col gap-3">
            {["Home", "Tentang Sistem", "Katalog Alat", "Panduan"].map(item => (
              <a key={item} href="#" className="text-sm py-2" style={{ color: "var(--foreground)" }}>{item}</a>
            ))}
            <button
              onClick={() => onNavigate("login")}
              className="mt-2 px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ background: "var(--primary)", color: "white" }}
            >Login</button>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0D47A1 0%, #1565C0 50%, #1976D2 100%)" }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full" style={{ background: "var(--accent)" }} />
          <div className="absolute bottom-10 right-20 w-96 h-96 rounded-full" style={{ background: "white" }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6" style={{ background: "rgba(255,255,255,0.15)" }}>
                <Zap size={12} />
                SMK Negeri 2 Palembang
              </div>
              <h1 className="mb-6 leading-tight" style={{ fontFamily: "var(--font-sans)", fontSize: "2.75rem", fontWeight: 800, lineHeight: 1.15 }}>
                Sistem Peminjaman<br />Alat Laboratorium<br /><span style={{ color: "#90CAF9" }}>Digital</span>
              </h1>
              <p className="mb-8 leading-relaxed" style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.1rem" }}>
                Platform digital untuk mengelola peminjaman alat laboratorium secara cepat, aman, dan terintegrasi. Efisienkan pengelolaan lab sekolahmu.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate("login")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg"
                  style={{ background: "white", color: "var(--primary)" }}
                >
                  Masuk <ChevronRight size={16} />
                </button>
                <button
                  onClick={() => onNavigate("catalog")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 border-2 border-white/40"
                  style={{ color: "white" }}
                >
                  Lihat Katalog
                </button>
              </div>
              <div className="mt-10 flex items-center gap-8">
                {[["150+", "Alat Lab"], ["500+", "Transaksi/Bulan"], ["99%", "Uptime"]].map(([val, lbl]) => (
                  <div key={lbl}>
                    <div className="font-bold" style={{ fontFamily: "var(--font-sans)", fontSize: "1.5rem" }}>{val}</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl" style={{ border: "4px solid rgba(255,255,255,0.2)" }}>
                  <img
                    src="https://images.unsplash.com/photo-1758685734153-132c8620c1bd?w=600&h=420&fit=crop&auto=format"
                    alt="Students in laboratory"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-5" style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)" }}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.2)" }}>
                        <Microscope size={16} className="text-white" />
                      </div>
                      <span className="text-white font-semibold text-sm">Peminjaman Aktif</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[["24", "Dipinjam"], ["8", "Pending"], ["142", "Total Alat"]].map(([n, l]) => (
                        <div key={l} className="rounded-xl p-2 text-center" style={{ background: "rgba(255,255,255,0.1)" }}>
                          <div className="text-white font-bold">{n}</div>
                          <div className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>{l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20" style={{ background: "var(--background)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4" style={{ background: "var(--info-light)", color: "var(--info)" }}>
              Fitur Unggulan
            </div>
            <h2 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Kelola Lab Lebih Cerdas</h2>
            <p className="mt-3 max-w-2xl mx-auto" style={{ color: "var(--muted-foreground)" }}>
              Semua fitur yang dibutuhkan untuk manajemen peminjaman alat laboratorium sekolah yang modern dan efisien.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="p-6 rounded-2xl border transition-all hover:shadow-lg hover:-translate-y-0.5 group" style={{ background: "white", borderColor: "var(--border)" }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors" style={{ background: "var(--info-light)", color: "var(--primary)" }}>
                  {f.icon}
                </div>
                <h3 className="mb-2" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "1rem" }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>Katalog Alat Laboratorium</h2>
              <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>Temukan alat yang tersedia di laboratorium kami</p>
            </div>
            <button onClick={() => onNavigate("catalog")} className="hidden sm:flex items-center gap-1 text-sm font-semibold" style={{ color: "var(--primary)" }}>
              Lihat semua <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {equipment.map(e => (
              <div key={e.name} className="rounded-2xl overflow-hidden border hover:shadow-lg transition-all hover:-translate-y-0.5" style={{ background: "white", borderColor: "var(--border)" }}>
                <div className="h-40 overflow-hidden bg-gray-100">
                  <img src={e.img} alt={e.name} className="w-full h-full object-cover" onError={(ev) => (ev.currentTarget.src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300&h=200&fit=crop")} />
                </div>
                <div className="p-4">
                  <span className="inline-block px-2 py-0.5 rounded-md text-xs font-medium mb-2" style={{ background: "var(--info-light)", color: "var(--primary)" }}>{e.cat}</span>
                  <h4 className="font-semibold text-sm mb-1" style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)" }}>{e.name}</h4>
                  <p className="text-xs mb-3" style={{ color: "var(--muted-foreground)" }}>Stok tersedia: <b>{e.stock}</b> unit</p>
                  <button onClick={() => onNavigate("login")} className="w-full py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90" style={{ background: "var(--primary)", color: "white" }}>
                    Pinjam Sekarang
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #0D47A1, #1976D2)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 style={{ fontFamily: "var(--font-sans)", fontSize: "2rem", fontWeight: 700 }}>Mulai Gunakan SMKN 2 Lab Sekarang</h2>
          <p className="mt-3 mb-8" style={{ color: "rgba(255,255,255,0.8)" }}>Daftar sebagai siswa, guru, atau laboran dan nikmati kemudahan pengelolaan laboratorium digital.</p>
          <button onClick={() => onNavigate("login")} className="px-8 py-3.5 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg" style={{ background: "white", color: "var(--primary)" }}>
            Masuk ke Sistem
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12" style={{ background: "#0a2d6e", color: "rgba(255,255,255,0.8)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <FlaskConical size={20} className="text-white" />
                <span className="font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>SMKN 2 LAB</span>
              </div>
              <p className="text-sm leading-relaxed">Sistem Peminjaman Alat Laboratorium SMK Negeri 2 Palembang</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Kontak</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2"><MapPin size={14} />Jl. Demang Lebar Daun, Palembang</div>
                <div className="flex items-center gap-2"><Phone size={14} />(0711) 352 XXX</div>
                <div className="flex items-center gap-2"><Mail size={14} />lab@smkn2palembang.sch.id</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Laboratorium</h4>
              <div className="space-y-1 text-sm">
                {["Lab Kimia", "Lab Biologi", "Lab Fisika", "Lab Elektronika", "Lab Komputer & Jaringan"].map(l => (
                  <div key={l}>{l}</div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t pt-6 text-center text-sm" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
            © 2026 SMKN 2 Lab — Sistem Peminjaman Alat Laboratorium SMK Negeri 2 Palembang. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
