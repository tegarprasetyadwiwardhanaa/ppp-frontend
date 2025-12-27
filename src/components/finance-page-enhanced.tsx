"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  Search,
  TrendingDown,
  Archive,
  Calendar,
  Edit2,
} from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { TooltipProvider } from "./ui/tooltip";

import {
  getFinance,
  createFinance,
  updateFinance,
  deleteFinance,
} from "@/lib/finance";

/* ================= TYPES ================= */

interface Transaction {
  _id: string;
  name: string;
  amount: number;
  category: string;
  note?: string;
  datetime: string;
  archived?: boolean;

  // ⬇️ dipakai UI
  date: string;
  time: string;
}

interface Props {
  userEmail: string;
}

/* ================= CONSTANT ================= */

const categories = [
  "Makan",
  "Transportasi",
  "Hiburan",
  "Belanja",
  "Tagihan",
  "Tabungan",
  "Kesehatan",
  "Pendidikan",
  "Lainnya",
];

const quickAmounts = [10000, 20000, 50000, 100000];

/* ================= COMPONENT ================= */

export function FinancePageEnhanced({ userEmail }: Props) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("Semua Kategori");
  const [filterDate, setFilterDate] = useState("this_month");

  const [showDialog, setShowDialog] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Transaction | null>(null);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState(new Date().toTimeString().slice(0, 5));
  const [note, setNote] = useState("");

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getFinance();

        const normalized = data
          .filter((t: any) => !t.archived)
          .map((t: any) => {
            const dt = new Date(t.datetime);
            return {
              ...t,
              date: dt.toISOString().split("T")[0],
              time: dt.toTimeString().slice(0, 5),
            };
          });

        setTransactions(normalized);
      } catch {
        toast.error("Gagal memuat data pengeluaran");
      }
    };

    load();
  }, []);

  /* ================= HELPERS ================= */

  const resetForm = () => {
    setEditing(null);
    setName("");
    setAmount("");
    setCategory("");
    setDate(new Date().toISOString().split("T")[0]);
    setTime(new Date().toTimeString().slice(0, 5));
    setNote("");
    setShowDialog(false);
  };

  const openCreateDialog = () => {
    resetForm();
    setShowDialog(true);
  };

  const openEditDialog = (t: Transaction) => {
    setEditing(t);
    setName(t.name);
    setAmount(t.amount.toString());
    setCategory(t.category);
    setDate(t.date);
    setTime(t.time);
    setNote(t.note || "");
    setShowDialog(true);
  };

  const handleQuickAdd = (val: number) => {
    setAmount((prev) => (Number(prev || 0) + val).toString());
  };

  /* ================= SAVE ================= */

  const saveTransaction = async () => {
    if (!name || !amount || !category) {
      toast.error("Lengkapi data");
      return;
    }

    try {
      if (editing) {
        const updated = await updateFinance(editing._id, {
          name,
          amount: Number(amount),
          category,
          note,
          date,
          time,
        });

        const dt = new Date(updated.datetime);

        setTransactions((prev) =>
          prev.map((t) =>
            t._id === updated._id
              ? {
                  ...updated,
                  date: dt.toISOString().split("T")[0],
                  time: dt.toTimeString().slice(0, 5),
                }
              : t
          )
        );

        toast.success("Pengeluaran diperbarui");
      } else {
        const created = await createFinance({
          name,
          amount: Number(amount),
          category,
          note,
          date,
          time,
          type: "expense",
        });

        const dt = new Date(created.datetime);

        setTransactions((prev) => [
          {
            ...created,
            date: dt.toISOString().split("T")[0],
            time: dt.toTimeString().slice(0, 5),
          },
          ...prev,
        ]);

        toast.success("Pengeluaran ditambahkan");
      }

      resetForm();
    } catch {
      toast.error("Gagal menyimpan data");
    }
  };

  /* ================= DELETE & ARCHIVE ================= */

  const deleteTransaction = async () => {
    if (!deleteConfirm) return;

    try {
      await deleteFinance(deleteConfirm._id);
      setTransactions((prev) =>
        prev.filter((t) => t._id !== deleteConfirm._id)
      );
      setDeleteConfirm(null);
      toast.success("Data dihapus");
    } catch {
      toast.error("Gagal menghapus data");
    }
  };

  const archiveTransaction = async (t: Transaction) => {
    try {
      await updateFinance(t._id, { archived: true });
      setTransactions((prev) => prev.filter((x) => x._id !== t._id));
      toast.success("Diarsipkan");
    } catch {
      toast.error("Gagal mengarsipkan");
    }
  };

  /* ================= FILTER ================= */

  const filtered = transactions.filter((t) => {
    const matchSearch = t.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchCategory =
      filterCategory === "Semua Kategori" ||
      t.category === filterCategory;

    let matchDate = true;
    if (filterDate === "this_month") {
      const d = new Date(`${t.date}T00:00:00`);
      const now = new Date();
      matchDate =
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear();
    }

    return matchSearch && matchCategory && matchDate;
  });

  const total = filtered.reduce((sum, t) => sum + t.amount, 0);

  /* ================= UI ================= */

    return (
    <TooltipProvider>
      <div className="space-y-6 pb-20">
        {/* HEADER & TOOLBAR */}
        <div className="space-y-4">
          {/* Baris 1: Pencarian & Tombol Tambah Baru */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#5F6368]" />
              <Input
                placeholder="Cari pengeluaran..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-white border-transparent shadow-sm rounded-lg focus:shadow-md transition-all placeholder:text-[#9B9A97]"
              />
            </div>
            <Button 
              onClick={openCreateDialog}
              size="lg"
              className="bg-[#1A1A1A] hover:bg-black text-white shadow-sm h-12 px-6 rounded-full"
            >
              <Plus className="w-5 h-5 mr-2" />
              Baru
            </Button>
          </div>

          {/* Baris 2: Filter & Ringkasan */}
          <div className="flex gap-2 flex-wrap items-center">
            {/* Filter Waktu */}
            <Select value={filterDate} onValueChange={setFilterDate}>
              <SelectTrigger className="border-[#E9E9E7] bg-white w-40 h-9 rounded-md text-[#37352F]">
                 <Calendar className="w-4 h-4 mr-2 text-[#9B9A97]" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Waktu</SelectItem>
                <SelectItem value="this_year">Tahun Ini</SelectItem>
                <SelectItem value="this_month">Bulan Ini</SelectItem>
                <SelectItem value="last_month">Bulan Lalu</SelectItem>
                <SelectItem value="two_months_ago">2 Bulan Lalu</SelectItem>
              </SelectContent>
            </Select>

            {/* Filter Kategori */}
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="border-[#E9E9E7] bg-white w-44 h-9 rounded-md text-[#37352F]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Badge Total Pengeluaran */}
            <div className="ml-auto flex items-center gap-2 bg-[#FEF2F2] px-3 py-1.5 rounded-md text-rose-700 border border-rose-100">
                <TrendingDown className="w-4 h-4" />
                <span className="font-medium text-sm">Total: Rp {total.toLocaleString("id-ID")}</span>
            </div>
          </div>
        </div>

        {/* TABEL DATA TRANSAKSI */}
        <div className="bg-white rounded-xl border border-[#E9E9E7] overflow-hidden shadow-sm">
          {filtered.length === 0 ? (
            // Empty State
            <div className="text-center py-20 px-4 opacity-60">
               <div className="w-16 h-16 bg-[#F5F5F4] rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingDown className="w-8 h-8 text-[#9B9A97]" />
               </div>
               <p className="text-[#5F6368]">Belum ada pengeluaran</p>
            </div>
          ) : (
            // Table View
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-[#E9E9E7]">
                  <TableHead className="w-[180px] text-[#9B9A97] font-medium text-xs uppercase tracking-wider">Tanggal & Waktu</TableHead>
                  <TableHead className="text-[#9B9A97] font-medium text-xs uppercase tracking-wider">Nama</TableHead>
                  <TableHead className="w-[160px] text-[#9B9A97] font-medium text-xs uppercase tracking-wider">Kategori</TableHead>
                  <TableHead className="hidden md:table-cell text-[#9B9A97] font-medium text-xs uppercase tracking-wider">Catatan</TableHead>
                  <TableHead className="text-right text-[#9B9A97] font-medium text-xs uppercase tracking-wider">Jumlah</TableHead>
                  <TableHead className="w-[100px] text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((transaction) => {
                   const d = new Date(transaction.date);
                   const isValidDate = !isNaN(d.getTime());
                   const dateStr = isValidDate ? d.toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' }) : 'Invalid Date';
                   const timeStr = isValidDate ? d.toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' }).replace('.', ':') : '';

                   return (
                  <TableRow 
                    key={transaction._id} 
                    className="group cursor-default hover:bg-[#FAFAF9] border-[#E9E9E7] transition-colors"
                  >
                    <TableCell className="font-medium text-[#37352F] text-sm">
                       {dateStr} <span className="text-[#9B9A97] ml-1 font-normal">{timeStr}</span>
                    </TableCell>
                    <TableCell className="text-[#37352F] text-sm">
                       {transaction.name}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-[#F5F5F4] text-[#5F6368]">
                        {transaction.category}
                      </span>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-[#9B9A97] text-sm truncate max-w-[200px]">
                      {transaction.note || "-"}
                    </TableCell>
                    <TableCell className="text-right font-medium text-rose-600 text-sm">
                      Rp {transaction.amount.toLocaleString("id-ID")}
                    </TableCell>
                    <TableCell className="text-right">
                      {/* Action Buttons (Show on Hover) */}
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(transaction)}
                          className="h-8 w-8 text-[#9B9A97] hover:text-[#37352F] hover:bg-[#EFEFED]"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => archiveTransaction(transaction)}
                          className="h-8 w-8 text-[#9B9A97] hover:text-[#37352F] hover:bg-[#EFEFED]"
                        >
                          <Archive className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteConfirm(transaction)}
                          className="h-8 w-8 text-[#9B9A97] hover:text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )})}
              </TableBody>
            </Table>
          )}
        </div>

        {/* DIALOG FORM TRANSAKSI (CREATE / EDIT) */}
        <Dialog open={showDialog} onOpenChange={(open: boolean) => setShowDialog(open)} >
          <DialogContent className="sm:max-w-md border-none shadow-2xl rounded-xl p-6">
            <DialogHeader>
              <DialogTitle className="text-[#202124] text-xl">
                {editing ? "Edit Pengeluaran" : "Catat Pengeluaran"}
              </DialogTitle>
              <DialogDescription className="hidden">Form transaksi</DialogDescription>
            </DialogHeader>
            
            <div className="space-y-5 mt-4">
              {/* Input Jumlah (Main Focus) */}
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-[#9B9A97] font-medium ml-1">Jumlah (Rp)</Label>
                <Input
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="text-3xl font-medium border-none shadow-none border-b border-[#E9E9E7] rounded-none px-1 h-12 focus-visible:ring-0 placeholder:text-[#E9E9E7]"
                  autoFocus={!editing}
                />
                {/* Quick Add Buttons */}
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                  {quickAmounts.map((val) => (
                    <button
                      key={val}
                      onClick={() => handleQuickAdd(val)}
                      className="flex-shrink-0 px-3 py-1 rounded-full bg-[#F7F7F5] hover:bg-[#EFEFED] text-xs font-medium text-[#5F6368] transition-colors"
                    >
                      +{val.toLocaleString("id-ID")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Nama */}
              <div className="space-y-1">
                <Label className="text-xs uppercase tracking-wider text-[#9B9A97] font-medium ml-1">Nama</Label>
                <Input
                  placeholder="Beli apa?"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-[#F7F7F5] border-transparent focus:bg-white focus:border-[#E9E9E7] transition-all"
                />
              </div>

              {/* Input Kategori, Tanggal, Waktu */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1 col-span-3 sm:col-span-1">
                    <Label className="text-xs uppercase tracking-wider text-[#9B9A97] font-medium ml-1">Kategori</Label>
                    <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="bg-[#F7F7F5] border-transparent focus:ring-0">
                        <SelectValue placeholder="Pilih" />
                    </SelectTrigger>
                    <SelectContent>
                        {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                            {cat}
                        </SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
                </div>
                <div className="space-y-1 col-span-2 sm:col-span-1">
                    <Label className="text-xs uppercase tracking-wider text-[#9B9A97] font-medium ml-1">Tanggal</Label>
                    <Input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-[#F7F7F5] border-transparent focus:bg-white focus:border-[#E9E9E7] transition-all block"
                    />
                </div>
                <div className="space-y-1 col-span-1 sm:col-span-1">
                    <Label className="text-xs uppercase tracking-wider text-[#9B9A97] font-medium ml-1">Waktu</Label>
                    <Input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="bg-[#F7F7F5] border-transparent focus:bg-white focus:border-[#E9E9E7] transition-all block"
                    />
                </div>
              </div>

              {/* Input Catatan */}
              <div className="space-y-1">
                <Label className="text-xs uppercase tracking-wider text-[#9B9A97] font-medium ml-1">Catatan</Label>
                <Input
                  placeholder="Opsional"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="bg-[#F7F7F5] border-transparent focus:bg-white focus:border-[#E9E9E7] transition-all"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <Button 
                    variant="ghost"
                    onClick={resetForm}
                    className="text-[#5F6368] hover:bg-[#F1F3F4]"
                >
                    Batal
                </Button>
                <Button 
                    onClick={saveTransaction}
                    className="bg-[#1A1A1A] hover:bg-black text-white rounded-lg px-6"
                >
                    Simpan
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* DIALOG KONFIRMASI HAPUS */}
        <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
          <AlertDialogContent className="border-none shadow-xl rounded-lg max-w-sm">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-[#202124]">Hapus data ini?</AlertDialogTitle>
              <AlertDialogDescription className="text-[#5F6368]">
                Data pengeluaran akan dihapus permanen.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-none hover:bg-[#F1F3F4] text-[#202124]">Batal</AlertDialogCancel>
              <AlertDialogAction onClick={deleteTransaction}
              className="bg-rose-600 hover:bg-rose-700 text-white border-none">
                Hapus
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </TooltipProvider>
  );
}
