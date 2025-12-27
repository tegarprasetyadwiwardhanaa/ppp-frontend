"use client";

import { useEffect, useMemo, useState } from "react";
import { Pin, Archive, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { NoteInput } from "./note-input";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote as deleteNoteApi,
} from "@/lib/notes";

export interface Note {
  id: string;
  title: string;
  content: string;
  pinned: boolean;
  color: string;
  createdAt?: string;
  updatedAt?: string;
}

interface NotesPageProps {
  userEmail: string;
  onNavigate: (page: string) => void;
}

export function NotesPageEnhanced({ userEmail }: NotesPageProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");

  // =========================
  // LOAD NOTES (BACKEND)
  // =========================
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const data = await getNotes();

        const mapped: Note[] = data
          .filter((n: any) => !n.archived)
          .map((n: any) => ({
            id: n._id,
            title: n.title,
            content: n.content,
            pinned: n.pinned ?? false,
            color: n.color ?? "#FFFFFF",
            createdAt: n.createdAt,
            updatedAt: n.updatedAt,
          }));

        setNotes(mapped);
      } catch {
        toast.error("Gagal memuat catatan");
      }
    };

    loadNotes();
  }, []);

  // =========================
  // CREATE NOTE
  // =========================
  const handleCreateNote = async (data: {
    title: string;
    content: string;
    pinned: boolean;
    color: string;
  }) => {
    try {
      const saved = await createNote({
        title: data.title,
        content: data.content,
        pinned: data.pinned,
        color: data.color,
      });

      const mapped: Note = {
        id: saved._id,
        title: saved.title,
        content: saved.content,
        pinned: saved.pinned ?? false,
        color: saved.color ?? "#FFFFFF",
        createdAt: saved.createdAt,
        updatedAt: saved.updatedAt,
      };

      setNotes((prev) => [mapped, ...prev]);
      toast.success("Catatan dibuat");
    } catch {
      toast.error("Gagal membuat catatan");
    }
  };

  // =========================
  // UPDATE NOTE (PIN)
  // =========================
  const saveNote = async (note: Note) => {
    try {
      const updated = await updateNote(note.id, {
        pinned: note.pinned,
        color: note.color,
      });

      setNotes((prev) =>
        prev.map((n) =>
          n.id === note.id
            ? {
                ...n,
                pinned: updated.pinned ?? note.pinned,
                color: updated.color ?? note.color,
                updatedAt: updated.updatedAt,
              }
            : n
        )
      );
    } catch {
      toast.error("Gagal memperbarui catatan");
    }
  };

  // =========================
  // ARCHIVE
  // =========================
  const archiveNote = async (note: Note) => {
    try {
      await updateNote(note.id, { archived: true });
      setNotes((prev) => prev.filter((n) => n.id !== note.id));
      toast.success("Catatan diarsipkan");
    } catch {
      toast.error("Gagal mengarsipkan");
    }
  };

  // =========================
  // DELETE
  // =========================
  const deleteNote = async (note: Note) => {
    try {
      await deleteNoteApi(note.id);
      setNotes((prev) => prev.filter((n) => n.id !== note.id));
      toast.success("Catatan dihapus");
    } catch {
      toast.error("Gagal menghapus");
    }
  };

  // =========================
  // FILTER & SPLIT
  // =========================
  const filteredNotes = useMemo(() => {
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.content.toLowerCase().includes(search.toLowerCase())
    );
  }, [notes, search]);

  const pinnedNotes = filteredNotes.filter((n) => n.pinned);
  const otherNotes = filteredNotes.filter((n) => !n.pinned);

  // =========================
  // NOTE CARD
  // =========================
  const renderNote = (note: Note) => (
    <div
      key={note.id}
      className="break-inside-avoid rounded-lg border p-4 shadow relative"
      style={{ backgroundColor: note.color }}
    >
      {note.pinned && (
        <Pin
          size={16}
          className="absolute top-2 right-2 cursor-pointer"
          onClick={() =>
            saveNote({ ...note, pinned: false })
          }
        />
      )}

      {note.title && (
        <h3 className="font-medium mb-1">{note.title}</h3>
      )}

      <p className="text-sm whitespace-pre-wrap mb-3">
        {note.content}
      </p>

      <div className="flex gap-3 text-xs">
        {!note.pinned && (
          <button
            onClick={() =>
              saveNote({ ...note, pinned: true })
            }
          >
            <Pin size={14} />
          </button>
        )}

        <button onClick={() => archiveNote(note)}>
          <Archive size={14} />
        </button>

        <button onClick={() => deleteNote(note)}>
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );

  // =========================
  // UI
  // =========================
  return (
    <div className="space-y-6">
      <NoteInput onSave={handleCreateNote} />

      <input
        type="text"
        placeholder="Cari catatan..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-2 rounded-lg border bg-background"
      />

      {/* PINNED */}
      {pinnedNotes.length > 0 && (
        <>
          <p className="text-xs font-semibold text-muted-foreground">
            PINNED
          </p>
          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {pinnedNotes.map(renderNote)}
          </div>
        </>
      )}

      {/* OTHERS */}
      {otherNotes.length > 0 && (
        <>
          <p className="text-xs font-semibold text-muted-foreground mt-6">
            OTHERS
          </p>
          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {otherNotes.map(renderNote)}
          </div>
        </>
      )}

      {filteredNotes.length === 0 && (
        <p className="text-center text-muted-foreground">
          Tidak ada catatan
        </p>
      )}
    </div>
  );
}
