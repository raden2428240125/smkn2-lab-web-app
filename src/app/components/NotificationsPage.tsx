import { useState } from "react";
import { CheckCircle, Clock, AlertTriangle, RotateCcw, Bell } from "lucide-react";

const notifications = [
  { id: 1, type: "approval", icon: <CheckCircle size={18} />, title: "Peminjaman Disetujui", desc: "Pengajuan peminjaman Labu Erlenmeyer 500ml (ERL-003) telah disetujui oleh Laboran.", date: "12 Jun 2026, 09:15", read: false, color: "var(--success)", bg: "var(--success-light)" },
  { id: 2, type: "reminder", icon: <Clock size={18} />, title: "Pengingat Pengembalian", desc: "Deadline pengembalian Multimeter Digital (MLT-005) adalah besok, 13 Jun 2026. Segera kembalikan!", date: "12 Jun 2026, 08:00", read: false, color: "var(--warning)", bg: "var(--warning-light)" },
  { id: 3, type: "fine", icon: <AlertTriangle size={18} />, title: "Denda Keterlambatan", desc: "Anda memiliki denda keterlambatan sebesar Rp 15.000 untuk pengembalian Multimeter Digital.", date: "10 Jun 2026, 10:30", read: true, color: "var(--danger)", bg: "var(--danger-light)" },
  { id: 4, type: "return", icon: <RotateCcw size={18} />, title: "Pengembalian Terverifikasi", desc: "Pengembalian Gelas Ukur 500ml (GUK-002) telah diverifikasi oleh Laboran. Terima kasih!", date: "08 Jun 2026, 14:20", read: true, color: "var(--primary)", bg: "var(--info-light)" },
  { id: 5, type: "approval", icon: <CheckCircle size={18} />, title: "Peminjaman Ditolak", desc: "Pengajuan peminjaman Rak Tabung Reaksi (RTR-004) ditolak. Alasan: Alat sedang dalam maintenance.", date: "05 Jun 2026, 11:00", read: true, color: "var(--danger)", bg: "var(--danger-light)" },
  { id: 6, type: "reminder", icon: <Bell size={18} />, title: "Sistem Update", desc: "SMKN 2 Lab telah diperbarui ke versi terbaru. Nikmati fitur QR Code yang lebih cepat.", date: "01 Jun 2026, 07:00", read: true, color: "var(--muted-foreground)", bg: "var(--muted)" },
];

const categories = ["Semua", "Approval", "Reminder", "Denda", "Pengembalian"];

export function NotificationsPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [readStatus, setReadStatus] = useState<Record<number, boolean>>(
    Object.fromEntries(notifications.map(n => [n.id, n.read]))
  );

  const typeMap: Record<string, string> = { "Approval": "approval", "Reminder": "reminder", "Denda": "fine", "Pengembalian": "return" };

  const filtered = notifications.filter(n => {
    if (activeCategory === "Semua") return true;
    return n.type === typeMap[activeCategory];
  });

  const unread = Object.values(readStatus).filter(v => !v).length;

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold" style={{ background: "var(--danger)", color: "white" }}>{unread}</span>
          <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>notifikasi belum dibaca</span>
        </div>
        <button onClick={() => setReadStatus(Object.fromEntries(notifications.map(n => [n.id, true])))} className="text-xs font-semibold" style={{ color: "var(--primary)" }}>
          Tandai semua dibaca
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className="flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all"
            style={{
              background: activeCategory === cat ? "var(--primary)" : "white",
              color: activeCategory === cat ? "white" : "var(--muted-foreground)",
              border: "1px solid var(--border)",
            }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Notifications */}
      <div className="space-y-3">
        {filtered.map(n => (
          <div
            key={n.id}
            onClick={() => setReadStatus(prev => ({ ...prev, [n.id]: true }))}
            className="flex gap-4 p-4 rounded-2xl border cursor-pointer transition-all hover:shadow-md"
            style={{
              background: readStatus[n.id] ? "white" : "var(--info-light)",
              borderColor: readStatus[n.id] ? "var(--border)" : "var(--accent)",
              borderWidth: readStatus[n.id] ? "1px" : "1.5px",
            }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: n.bg, color: n.color }}>
              {n.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-bold text-sm" style={{ fontFamily: "var(--font-sans)", color: "var(--foreground)" }}>{n.title}</span>
                {!readStatus[n.id] && <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--primary)" }} />}
              </div>
              <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--muted-foreground)" }}>{n.desc}</p>
              <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{n.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
