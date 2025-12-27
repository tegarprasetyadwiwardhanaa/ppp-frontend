/**
 * Halaman Analitik (AnalyticsPage)
 * ================================
 * UI TIDAK DIUBAH
 * Data sekarang berasal dari BACKEND
 */

import { useState, useEffect } from "react";
import { Card, CardContent } from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  TrendingDown,
  PieChart,
  Calendar,
  Activity,
  Wallet,
} from "lucide-react";
import {
  PieChart as RechartPie,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { motion } from "motion/react";
import { getFinance } from "@/lib/finance";

/* ================= TYPES ================= */

interface Transaction {
  id: string;
  type: "expense";
  title: string;
  amount: number;
  category: string;
  date: string;
}

interface AnalyticsPageProps {
  userEmail: string;
}

/* ================= COLORS ================= */

const COLORS = [
  "#37352F",
  "#EA4335",
  "#FBBC04",
  "#34A853",
  "#1A73E8",
  "#8B5CF6",
  "#F43F5E",
  "#10B981",
  "#6366F1",
];

export function AnalyticsPage({ userEmail }: AnalyticsPageProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [period, setPeriod] =
    useState<"this_month" | "last_month" | "this_year">("this_month");
  const [isLoading, setIsLoading] = useState(true);

  /* ================= LOAD FROM BACKEND ================= */

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);

      const data = await getFinance();

      const mapped: Transaction[] = data
        .filter((f: any) => f.type === "expense" && !f.archived)
        .map((f: any) => ({
          id: f._id,
          type: "expense",
          title: f.name,
          amount: f.amount,
          category: f.category,
          date: f.datetime,
        }));

      setTransactions(mapped);
      setIsLoading(false);
    };

    load();
  }, [userEmail]);

  /* ================= FILTER LOGIC (ASLI) ================= */

  const getFilteredTransactions = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return transactions.filter((t) => {
      const tDate = new Date(t.date);
      if (period === "this_month") {
        return (
          tDate.getMonth() === currentMonth &&
          tDate.getFullYear() === currentYear
        );
      } else if (period === "last_month") {
        const lastMonthDate = new Date(
          now.getFullYear(),
          now.getMonth() - 1,
          1
        );
        return (
          tDate.getMonth() === lastMonthDate.getMonth() &&
          tDate.getFullYear() === lastMonthDate.getFullYear()
        );
      } else {
        return tDate.getFullYear() === currentYear;
      }
    });
  };

  const filtered = getFilteredTransactions();

  /* ================= METRICS (ASLI) ================= */

  const totalExpense = filtered.reduce((sum, t) => sum + t.amount, 0);
  const txCount = filtered.length;
  const daysInPeriod = period === "this_year" ? 365 : 30;
  const avgDaily = totalExpense / (filtered.length > 0 ? daysInPeriod : 1);
  const maxTx =
    filtered.length > 0
      ? filtered.reduce((p, c) => (p.amount > c.amount ? p : c))
      : null;

  /* ================= CHART DATA (ASLI) ================= */

  const categoryData = filtered.reduce((acc: any[], t) => {
    const existing = acc.find((i) => i.name === t.category);
    if (existing) existing.value += t.amount;
    else acc.push({ name: t.category, value: t.amount });
    return acc;
  }, []);

    const getDailyTrend = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    // Jumlah hari dalam bulan
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Init semua hari = 0
    const dailyMap = new Map<string, number>();
    for (let day = 1; day <= daysInMonth; day++) {
        dailyMap.set(day.toString(), 0);
    }

    // Isi dengan data transaksi
    filtered.forEach((t) => {
        const d = new Date(t.date);
        const key = d.getDate().toString();
        dailyMap.set(key, dailyMap.get(key)! + t.amount);
    });

    return Array.from(dailyMap.entries()).map(([name, amount]) => ({
        name,
        amount,
    }));
    };


  const trendData = getDailyTrend();
  const hasData = filtered.length > 0;

  /* ================= LOADING ================= */

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-[#E9E9E7] border-t-[#37352F] rounded-full animate-spin" />
      </div>
    );
  }

  /* ================= UI (TIDAK DIUBAH) ================= */

 return (
    <div className="space-y-6 pb-20 max-w-5xl mx-auto">
      {/* BAGIAN HEADER & FILTER */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-[#37352F] text-xl font-semibold tracking-tight">Analitik Pengeluaran</h1>
          <p className="text-[#9B9A97] text-sm mt-0.5">Ringkasan aktivitas keuangan Anda</p>
        </div>
        
        {/* Dropdown Pilihan Periode */}
        <Select value={period} onValueChange={(val: any) => setPeriod(val)}>
          <SelectTrigger className="w-[180px] bg-white border-[#E9E9E7] text-[#37352F] h-10 rounded-lg shadow-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#9B9A97]" />
              <SelectValue />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="this_month">Bulan Ini</SelectItem>
            <SelectItem value="last_month">Bulan Lalu</SelectItem>
            <SelectItem value="this_year">Tahun Ini</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      {/* BAGIAN KARTU RINGKASAN (SUMMARY CARDS) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         {/* Kartu 1: Total Pengeluaran */}
         <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
         >
            <Card className="border-[#E9E9E7] shadow-sm bg-white hover:shadow-md transition-all duration-300">
                <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
                            <TrendingDown className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-medium text-[#5F6368]">Total Pengeluaran</span>
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-2xl font-semibold text-[#37352F] tracking-tight">
                            Rp {totalExpense.toLocaleString("id-ID")}
                        </h3>
                        <p className="text-xs text-[#9B9A97]">
                            {txCount} transaksi tercatat
                        </p>
                    </div>
                </CardContent>
            </Card>
         </motion.div>

         {/* Kartu 2: Rata-rata Harian */}
         <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
         >
            <Card className="border-[#E9E9E7] shadow-sm bg-white hover:shadow-md transition-all duration-300">
                <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
                            <Activity className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-medium text-[#5F6368]">Rata-rata / Hari</span>
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-2xl font-semibold text-[#37352F] tracking-tight">
                            Rp {Math.round(avgDaily).toLocaleString("id-ID")}
                        </h3>
                        <p className="text-xs text-[#9B9A97]">
                            Estimasi harian
                        </p>
                    </div>
                </CardContent>
            </Card>
         </motion.div>

         {/* Kartu 3: Pengeluaran Terbesar */}
         <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
         >
            <Card className="border-[#E9E9E7] shadow-sm bg-white hover:shadow-md transition-all duration-300">
                <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                            <Wallet className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-medium text-[#5F6368]">Pengeluaran Terbesar</span>
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-2xl font-semibold text-[#37352F] tracking-tight truncate">
                            {maxTx ? `Rp ${maxTx.amount.toLocaleString("id-ID")}` : "-"}
                        </h3>
                        <p className="text-xs text-[#9B9A97] truncate">
                            {maxTx ? maxTx.title : "Belum ada data"}
                        </p>
                    </div>
                </CardContent>
            </Card>
         </motion.div>
      </div>

      {/* BAGIAN GRAFIK (CHARTS) */}
      {!hasData ? (
          // Tampilan saat data kosong
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white border border-[#E9E9E7] rounded-xl p-12 text-center"
          >
             <div className="w-16 h-16 bg-[#F5F5F4] rounded-full flex items-center justify-center mx-auto mb-4">
                 <PieChart className="w-8 h-8 text-[#9B9A97]" />
             </div>
             <h3 className="text-[#37352F] font-medium mb-1">Belum ada data analitik</h3>
             <p className="text-[#9B9A97] text-sm">Mulai catat pengeluaran Anda untuk melihat grafik.</p>
          </motion.div>
      ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Grafik 1: Tren Pengeluaran (Area Chart) */}
            <motion.div 
                className="lg:col-span-2 bg-white border border-[#E9E9E7] rounded-xl p-6 shadow-sm overflow-hidden"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
            >
                <div className="mb-6">
                    <h3 className="text-[#37352F] font-semibold">Tren Pengeluaran</h3>
                    <p className="text-xs text-[#9B9A97]">Grafik visualisasi pengeluaran harian</p>
                </div>
                {/* Container Grafik - minWidth=0 dan relative sangat penting untuk layout Grid */}
                <div className="w-full h-[300px] relative min-w-0">
                    <ResponsiveContainer width="99%" height="100%" minWidth={0}>
                        <AreaChart data={trendData}>
                            <defs>
                                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#E11D48" stopOpacity={0.1}/>
                                    <stop offset="95%" stopColor="#E11D48" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F5F5F4" />
                            <XAxis 
                                dataKey="name" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#9B9A97', fontSize: 12 }} 
                                dy={10}
                            />
                            <YAxis 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#9B9A97', fontSize: 12 }}
                                tickFormatter={(value) => `${value / 1000}k`}
                            />
                            <Tooltip 
                                contentStyle={{ 
                                    backgroundColor: '#fff', 
                                    border: '1px solid #E9E9E7', 
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                                }}
                                itemStyle={{ color: '#37352F', fontSize: '13px', fontWeight: 500 }}
                                formatter={(value: number) => [`Rp ${value.toLocaleString("id-ID")}`, "Pengeluaran"]}
                                labelStyle={{ color: '#9B9A97', fontSize: '11px', marginBottom: '4px' }}
                            />
                            <Area 
                                type="monotone" 
                                dataKey="amount" 
                                stroke="#E11D48" 
                                strokeWidth={2} 
                                fillOpacity={1} 
                                fill="url(#colorAmount)" 
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            {/* Grafik 2: Distribusi Kategori (Pie Chart) */}
            <motion.div 
                className="bg-white border border-[#E9E9E7] rounded-xl p-6 shadow-sm flex flex-col overflow-hidden"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
            >
                <div className="mb-4">
                    <h3 className="text-[#37352F] font-semibold">Kategori</h3>
                    <p className="text-xs text-[#9B9A97]">Distribusi pengeluaran</p>
                </div>
                
                {/* Chart Container */}
                <div className="w-full h-[200px] relative min-w-0 mb-4">
                    <ResponsiveContainer width="99%" height="100%" minWidth={0}>
                        <RechartPie>
                            <Pie
                                data={categoryData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                                ))}
                            </Pie>
                            <Tooltip 
                                contentStyle={{ 
                                    backgroundColor: '#fff', 
                                    border: '1px solid #E9E9E7', 
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                                }}
                                itemStyle={{ color: '#37352F', fontSize: '13px' }}
                                formatter={(value: number) => `Rp ${value.toLocaleString("id-ID")}`}
                            />
                        </RechartPie>
                    </ResponsiveContainer>
                    {/* Teks di tengah Donat */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center">
                             <p className="text-[10px] text-[#9B9A97] uppercase tracking-widest">Total</p>
                             <p className="text-sm font-bold text-[#37352F]">{categoryData.length}</p>
                        </div>
                    </div>
                </div>

                {/* Daftar Legend Kustom */}
                <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                    {categoryData.map((item, index) => (
                        <div key={index} className="flex items-center justify-between text-sm group">
                            <div className="flex items-center gap-2">
                                <div 
                                    className="w-2.5 h-2.5 rounded-full flex-shrink-0" 
                                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                />
                                <span className="text-[#5F6368] truncate max-w-[100px]">{item.name}</span>
                            </div>
                            <div className="text-right">
                                <span className="text-[#37352F] font-medium block">
                                    {Math.round((item.value / totalExpense) * 100)}%
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
          </div>
      )}
    </div>
  );
}

