import { useState } from "react";
import { FlaskConical, Eye, EyeOff, ChevronLeft } from "lucide-react";

interface LoginPageProps {
  onLogin: (role: string) => void;
  onBack: () => void;
}

export function LoginPage({ onLogin, onBack }: LoginPageProps) {
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState("siswa");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const roles = [
    { value: "siswa", label: "Siswa" },
    { value: "guru", label: "Guru" },
    { value: "admin", label: "Laboran/Admin" },
  ];

  const handleLogin = () => {
    onLogin(role);
  };

  return (
    <div className="min-h-screen flex" style={{ background: "var(--background)" }}>
      {/* Left Panel - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0D47A1 0%, #1565C0 60%, #1976D2 100%)" }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1780265916999-f4ca0b0e7fd9?w=800&h=1000&fit=crop&auto=format"
            alt="Laboratory"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <button onClick={onBack} className="flex items-center gap-2 text-sm opacity-80 hover:opacity-100 w-fit">
            <ChevronLeft size={16} /> Kembali ke Beranda
          </button>
          <div>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(255,255,255,0.15)" }}>
              <FlaskConical size={32} />
            </div>
            <h1 style={{ fontFamily: "var(--font-sans)", fontSize: "2.25rem", fontWeight: 800, lineHeight: 1.2 }}>
              Selamat Datang di<br /><span style={{ color: "#90CAF9" }}>SMKN 2 Lab</span>
            </h1>
            <p className="mt-4 leading-relaxed" style={{ color: "rgba(255,255,255,0.8)", maxWidth: "360px" }}>
              Platform digital peminjaman alat laboratorium SMK Negeri 2 Palembang. Cepat, aman, dan terintegrasi.
            </p>
            <div className="mt-10 space-y-3">
              {[
                "✓ Pengajuan peminjaman online 24/7",
                "✓ Tracking status real-time",
                "✓ Notifikasi otomatis via sistem",
                "✓ QR Code untuk validasi cepat",
              ].map(item => (
                <p key={item} className="text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>{item}</p>
              ))}
            </div>
          </div>
          <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
            © 2026 SMK Negeri 2 Palembang
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile back */}
          <button onClick={onBack} className="lg:hidden flex items-center gap-1 text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>
            <ChevronLeft size={16} /> Kembali
          </button>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6 lg:hidden">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "var(--primary)" }}>
                <FlaskConical size={18} className="text-white" />
              </div>
              <span className="font-bold" style={{ color: "var(--primary)", fontFamily: "var(--font-sans)" }}>SMKN 2 LAB</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "1.75rem", fontWeight: 700 }}>Masuk ke Akun Anda</h2>
            <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>Pilih peran dan masukkan kredensial Anda</p>
          </div>

          <div className="p-8 rounded-2xl shadow-xl" style={{ background: "white", border: "1px solid var(--border)" }}>
            {/* Role Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--foreground)" }}>Masuk Sebagai</label>
              <div className="grid grid-cols-3 gap-2 p-1 rounded-xl" style={{ background: "var(--muted)" }}>
                {roles.map(r => (
                  <button
                    key={r.value}
                    onClick={() => setRole(r.value)}
                    className="py-2 rounded-lg text-sm font-semibold transition-all"
                    style={{
                      background: role === r.value ? "var(--primary)" : "transparent",
                      color: role === r.value ? "white" : "var(--muted-foreground)",
                    }}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Username */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>
                {role === "siswa" ? "NIS" : role === "guru" ? "NIP" : "Username"}
              </label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder={role === "siswa" ? "Masukkan NIS Anda" : role === "guru" ? "Masukkan NIP Anda" : "Masukkan username"}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: "var(--input-background)",
                  border: "1.5px solid var(--border)",
                  color: "var(--foreground)",
                }}
                onFocus={e => (e.target.style.borderColor = "var(--primary)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>Password</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Masukkan password Anda"
                  className="w-full px-4 py-3 pr-12 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "var(--input-background)",
                    border: "1.5px solid var(--border)",
                    color: "var(--foreground)",
                  }}
                  onFocus={e => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <div className="flex justify-end mt-2">
                <button className="text-xs font-semibold" style={{ color: "var(--primary)" }}>Lupa Password?</button>
              </div>
            </div>

            <button
              onClick={handleLogin}
              className="w-full py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95 shadow-md"
              style={{ background: "var(--primary)", color: "white" }}
            >
              Masuk
            </button>

            <div className="mt-6 p-4 rounded-xl" style={{ background: "var(--info-light)" }}>
              <p className="text-xs font-semibold mb-2" style={{ color: "var(--primary)" }}>Demo Akun:</p>
              <div className="space-y-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                <p>Siswa: NIS <b>1234567890</b> | Password: <b>siswa123</b></p>
                <p>Guru: NIP <b>198501012010011001</b> | Password: <b>guru123</b></p>
                <p>Admin: <b>laboran01</b> | Password: <b>admin123</b></p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-xs" style={{ color: "var(--muted-foreground)" }}>
            Butuh bantuan? Hubungi laboran di{" "}
            <a href="mailto:lab@smkn2palembang.sch.id" className="font-semibold" style={{ color: "var(--primary)" }}>
              lab@smkn2palembang.sch.id
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
