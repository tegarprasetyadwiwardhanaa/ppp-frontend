import { FileText, Wallet, TrendingDown, CheckCircle2, Settings } from "lucide-react";
import { motion } from "motion/react";

interface DashboardProps {
  userName: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  stats: {
    notesToday: number;
    expenseMonth: number;
  };
  recentItems?: {
    type: "note" | "finance";
    title: string;
    date: string;
  }[];
}

export function Dashboard({
  userName,
  onNavigate,
  stats,
  recentItems = [],
}: DashboardProps) {
  // Greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Selamat Pagi";
    if (hour < 15) return "Selamat Siang";
    if (hour < 18) return "Selamat Sore";
    return "Selamat Malam";
  };

  const pages = [
    { title: "Catatan Pribadi", icon: FileText, page: "notes", color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Pengeluaran", icon: Wallet, page: "finance", color: "text-rose-600", bg: "bg-rose-100" },
    { title: "Analitik", icon: TrendingDown, page: "analytics", color: "text-purple-600", bg: "bg-purple-100" },
  ];

  return (
    <div className="max-w-4xl mx-auto pb-20 font-sans text-[#37352F] px-2 md:px-0">

      {/* ================= HERO ================= */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-4 mb-8"
      >
        <div className="text-[72px] leading-none select-none mb-4">🌤️</div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          {getGreeting()}, {userName}
        </h1>
      </motion.div>

      {/* ================= OVERVIEW ================= */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="px-4 mb-10"
      >
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#E9E9E7]">
          <h3 className="text-xs font-semibold text-[#9B9A97] uppercase tracking-wider">
            Overview
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#E9E9E7] border border-[#E9E9E7] rounded overflow-hidden">
          <div className="bg-white p-4 hover:bg-[#F7F7F5] transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <FileText size={14} className="text-blue-600 opacity-70" />
              <span className="text-xs font-medium text-[#9B9A97]">
                Catatan Baru
              </span>
            </div>
            <div className="font-medium text-[15px]">
              {stats.notesToday} Item
            </div>
          </div>

          <div className="bg-white p-4 hover:bg-[#F7F7F5] transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <TrendingDown size={14} className="text-rose-600 opacity-70" />
              <span className="text-xs font-medium text-[#9B9A97]">
                Pengeluaran Bulan Ini
              </span>
            </div>
            <div className="font-medium text-[15px]">
              Rp {stats.expenseMonth.toLocaleString("id-ID")}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ================= WORKSPACE ================= */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="px-4 mb-10"
      >
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-[#E9E9E7]">
          <h3 className="text-xs font-semibold text-[#9B9A97] uppercase tracking-wider">
            Workspace
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1">
          {pages.map((p, i) => (
            <div
              key={i}
              onClick={() => onNavigate(p.page)}
              className="group flex items-center gap-3 p-2 -mx-2 rounded-md hover:bg-[#EFEFED] cursor-pointer"
            >
              <div className={`w-8 h-8 rounded flex items-center justify-center ${p.bg} ${p.color}`}>
                <p.icon size={16} />
              </div>
              <span className="font-medium text-[15px]">
                {p.title}
              </span>
            </div>
          ))}

          <div
            onClick={() => onNavigate("settings")}
            className="group flex items-center gap-3 p-2 -mx-2 rounded-md hover:bg-[#EFEFED] cursor-pointer"
          >
            <div className="w-8 h-8 rounded flex items-center justify-center bg-gray-100 text-gray-600">
              <Settings size={16} />
            </div>
            <span className="font-medium text-[15px]">
              Pengaturan
            </span>
          </div>
        </div>
      </motion.div>

      {/* ================= RECENTLY VIEWED ================= */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="px-4"
      >
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-[#E9E9E7]">
          <h3 className="text-xs font-semibold text-[#9B9A97] uppercase tracking-wider">
            Recently Viewed
          </h3>
        </div>

        <div className="space-y-0.5">
          {recentItems.length === 0 ? (
            <p className="text-sm text-[#9B9A97]">Belum ada aktivitas</p>
          ) : (
            recentItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 px-2 -ml-2 rounded hover:bg-[#EFEFED] cursor-pointer group text-sm"
              >
                <div className="flex items-center gap-3">
                  {item.type === "note" ? (
                    <FileText size={16} className="text-[#9B9A97]" />
                  ) : (
                    <TrendingDown size={16} className="text-[#9B9A97]" />
                  )}
                  <span className="font-medium">
                    {item.title}
                  </span>
                </div>
                <span className="text-xs text-[#9B9A97]">
                  {new Date(item.date).toLocaleDateString("id-ID")}
                </span>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
