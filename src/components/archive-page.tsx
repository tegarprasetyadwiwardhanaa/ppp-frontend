"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArchiveRestore,
  Trash2,
  FileText,
  Wallet,
  Search,
} from "lucide-react";
import { toast } from "sonner";

import { getNotes, updateNote, deleteNote } from "@/lib/notes";
import {
  getFinance,
  updateFinance,
  deleteFinance,
} from "@/lib/finance";

/* ================= TYPES ================= */

interface Note {
  _id: string;
  title: string;
  content: string;
  color: string;
  archived: boolean;
  updatedAt?: string;
}

interface Finance {
  _id: string;
  name: string;
  amount: number;
  category: string;
  note?: string;
  datetime: string;
  archived?: boolean;
}

interface ArchivePageProps {
  userEmail: string;
}

/* ================= COMPONENT ================= */

export function ArchivePage({ userEmail }: ArchivePageProps) {
  const [activeTab, setActiveTab] = useState<"notes" | "finance">("notes");
  const [search, setSearch] = useState("");

  const [notes, setNotes] = useState<Note[]>([]);
  const [finance, setFinance] = useState<Finance[]>([]);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    const load = async () => {
      try {
        const [noteData, financeData] = await Promise.all([
          getNotes(),
          getFinance(),
        ]);

        setNotes(noteData.filter((n: Note) => n.archived));
        setFinance(financeData.filter((f: Finance) => f.archived));
      } catch {
        toast.error("Gagal memuat arsip");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  /* ================= RESTORE ================= */

  const restoreNote = async (note: Note) => {
    try {
      await updateNote(note._id, { archived: false });
      setNotes((prev) => prev.filter((n) => n._id !== note._id));
      toast.success("Catatan dikembalikan");
    } catch {
      toast.error("Gagal mengembalikan catatan");
    }
  };

  const restoreFinance = async (item: Finance) => {
    try {
      await updateFinance(item._id, { archived: false });
      setFinance((prev) => prev.filter((f) => f._id !== item._id));
      toast.success("Pengeluaran dikembalikan");
    } catch {
      toast.error("Gagal mengembalikan pengeluaran");
    }
  };

  /* ================= DELETE ================= */

  const removeNote = async (note: Note) => {
    try {
      await deleteNote(note._id);
      setNotes((prev) => prev.filter((n) => n._id !== note._id));
      toast.success("Catatan dihapus");
    } catch {
      toast.error("Gagal menghapus catatan");
    }
  };

  const removeFinance = async (item: Finance) => {
    try {
      await deleteFinance(item._id);
      setFinance((prev) => prev.filter((f) => f._id !== item._id));
      toast.success("Pengeluaran dihapus");
    } catch {
      toast.error("Gagal menghapus pengeluaran");
    }
  };

  /* ================= FILTER ================= */

  const filteredNotes = useMemo(() => {
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.content.toLowerCase().includes(search.toLowerCase())
    );
  }, [notes, search]);

  const filteredFinance = useMemo(() => {
    return finance.filter(
      (f) =>
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        (f.note || "").toLowerCase().includes(search.toLowerCase())
    );
  }, [finance, search]);

  /* ================= UI ================= */

  if (loading) return <p>Loading...</p>;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-serif italic">Arsip</h1>
          <p className="text-sm text-muted-foreground">
            Item yang telah Anda arsipkan
          </p>
        </div>

        <div className="relative w-64">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            placeholder="Cari di arsip..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border"
          />
        </div>
      </div>

      {/* TABS */}
      <div className="flex items-center gap-6 border-b">
        <button
          onClick={() => setActiveTab("notes")}
          className={`flex items-center gap-2 pb-2 text-sm ${
            activeTab === "notes"
              ? "border-b-2 border-black font-medium"
              : "text-muted-foreground"
          }`}
        >
          <FileText size={14} />
          Catatan
          <span className="text-xs">{filteredNotes.length}</span>
        </button>

        <button
          onClick={() => setActiveTab("finance")}
          className={`flex items-center gap-2 pb-2 text-sm ${
            activeTab === "finance"
              ? "border-b-2 border-black font-medium"
              : "text-muted-foreground"
          }`}
        >
          <Wallet size={14} />
          Pengeluaran
          <span className="text-xs">{filteredFinance.length}</span>
        </button>
      </div>

      {/* CONTENT */}
      {activeTab === "notes" ? (
        filteredNotes.length === 0 ? (
          <p className="text-center text-muted-foreground mt-12">
            Tidak ada arsip catatan
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredNotes.map((note) => (
              <div
                key={note._id}
                className="rounded-xl border p-4 relative"
                style={{ backgroundColor: note.color }}
              >
                <h3 className="font-medium mb-1">{note.title}</h3>
                <p className="text-sm whitespace-pre-wrap mb-4">
                  {note.content}
                </p>

                <div className="flex justify-end gap-3 text-xs">
                  <button onClick={() => restoreNote(note)}>
                    <ArchiveRestore size={14} />
                  </button>
                  <button
                    onClick={() => removeNote(note)}
                    className="text-red-500"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : filteredFinance.length === 0 ? (
        <p className="text-center text-muted-foreground mt-12">
          Tidak ada arsip pengeluaran
        </p>
      ) : (
        <div className="space-y-3">
          {filteredFinance.map((f) => (
            <div
              key={f._id}
              className="flex items-center justify-between rounded-xl border p-4"
            >
              <div>
                <p className="font-medium">{f.name}</p>
                <p className="text-xs text-muted-foreground">
                  {f.category}
                </p>
                {f.note && (
                  <p className="text-xs mt-1">{f.note}</p>
                )}
              </div>

              <div className="flex items-center gap-4">
                <p className="font-semibold text-red-600">
                  Rp {f.amount.toLocaleString("id-ID")}
                </p>

                <button onClick={() => restoreFinance(f)}>
                  <ArchiveRestore size={14} />
                </button>

                <button
                  onClick={() => removeFinance(f)}
                  className="text-red-500"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
