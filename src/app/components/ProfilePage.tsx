import { useState } from "react";
import { Edit, Key, Camera, CheckCircle, AlertTriangle } from "lucide-react";

interface ProfilePageProps {
  role: string;
}

export function ProfilePage({ role }: ProfilePageProps) {
  const [editing, setEditing] = useState(false);

  const userData = role === "admin"
    ? { name: "Budi Santoso", id: "LAB-001", email: "budi.santoso@smkn2palembang.sch.id", hp: "082187654321", roleLabel: "Laboran/Admin", blacklisted: false }
    : role === "guru"
    ? { name: "Ratna Dewi, S.Pd.", id: "198501012010011001", email: "ratna.dewi@smkn2palembang.sch.id", hp: "082198765432", roleLabel: "Guru", blacklisted: false }
    : { name: "Ahmad Sulaiman", id: "1234567890", email: "ahmad.sulaiman@siswa.smkn2plg.sch.id", hp: "082112345678", roleLabel: "Siswa - XII TKJ 1", blacklisted: false };

  const stats = role === "siswa"
    ? [["Total Peminjaman", "14"], ["Aktif", "2"], ["Selesai", "11"], ["Denda", "Rp 15.000"]]
    : [["Total Disetujui", "142"], ["Ditolak", "8"], ["Alat Dikelola", "52"], ["Laporan", "6"]];

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-5">
      {/* Profile Card */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: "white", borderColor: "var(--border)" }}>
        <div className="h-24 relative" style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))" }}>
          <div className="absolute bottom-0 left-6 translate-y-1/2">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center font-bold text-2xl border-4 border-white" style={{ background: "var(--accent)", color: "white", fontFamily: "var(--font-sans)" }}>
                {userData.name.charAt(0)}
              </div>
              <button className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "var(--primary)" }}>
                <Camera size={12} className="text-white" />
              </button>
            </div>
          </div>
        </div>
        <div className="pt-14 px-6 pb-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)", fontSize: "1.25rem", fontWeight: 700 }}>{userData.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2 py-0.5 rounded-md text-xs font-semibold" style={{ background: "var(--info-light)", color: "var(--primary)" }}>{userData.roleLabel}</span>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{userData.id}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(!editing)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all hover:border-blue-400" style={{ borderColor: "var(--border)", color: "var(--foreground)", background: "white" }}>
                <Edit size={13} /> {editing ? "Batal" : "Edit"}
              </button>
              <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90" style={{ background: "var(--primary)", color: "white" }}>
                <Key size={13} /> Ubah Password
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3 mb-5">
            {stats.map(([l, v]) => (
              <div key={l} className="p-3 rounded-xl text-center" style={{ background: "var(--muted)" }}>
                <div className="font-bold" style={{ fontFamily: "var(--font-sans)", color: "var(--primary)" }}>{v}</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{l}</div>
              </div>
            ))}
          </div>

          {/* Info Fields */}
          <div className="space-y-3">
            {[
              { label: "Nama Lengkap", value: userData.name, key: "name" },
              { label: role === "siswa" ? "NIS" : role === "guru" ? "NIP" : "ID Laboran", value: userData.id, key: "id" },
              { label: "Email", value: userData.email, key: "email" },
              { label: "No. HP", value: userData.hp, key: "hp" },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-xs font-semibold mb-1" style={{ color: "var(--muted-foreground)" }}>{f.label}</label>
                {editing && f.key !== "id" ? (
                  <input
                    type="text"
                    defaultValue={f.value}
                    className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                    style={{ background: "var(--input-background)", border: "1.5px solid var(--primary)", color: "var(--foreground)" }}
                  />
                ) : (
                  <p className="text-sm px-3 py-2.5 rounded-xl" style={{ background: "var(--muted)", color: "var(--foreground)" }}>{f.value}</p>
                )}
              </div>
            ))}
          </div>

          {editing && (
            <button className="w-full mt-4 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90" style={{ background: "var(--primary)", color: "white" }}>
              Simpan Perubahan
            </button>
          )}
        </div>
      </div>

      {/* Blacklist Status Card */}
      <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: userData.blacklisted ? "var(--danger)" : "var(--success)" }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: userData.blacklisted ? "var(--danger-light)" : "var(--success-light)" }}>
            {userData.blacklisted ? <AlertTriangle size={20} style={{ color: "var(--danger)" }} /> : <CheckCircle size={20} style={{ color: "var(--success)" }} />}
          </div>
          <div>
            <p className="font-bold text-sm" style={{ fontFamily: "var(--font-sans)", color: userData.blacklisted ? "var(--danger)" : "var(--success)" }}>
              {userData.blacklisted ? "Status: BLACKLIST" : "Status: Aktif & Baik"}
            </p>
            <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              {userData.blacklisted
                ? "Akun Anda dibatasi karena pelanggaran. Hubungi laboran untuk informasi lebih lanjut."
                : "Akun Anda dalam kondisi baik. Tidak ada pelanggaran yang tercatat."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
