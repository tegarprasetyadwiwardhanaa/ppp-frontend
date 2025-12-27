import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";

interface NoteInputProps {
  onSave: (note: {
    title: string;
    content: string;
    pinned: boolean;
    color: string;
  }) => void;
}

const COLORS = [
  "#FFFFFF",
  "#F28B82",
  "#FBBC04",
  "#FFF475",
  "#CCFF90",
  "#A7FFEB",
  "#CBF0F8",
  "#AECBFA",
  "#D7AEFB",
  "#FDCFE8",
];

export function NoteInput({ onSave }: NoteInputProps) {
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [pinned, setPinned] = useState(false);
  const [color, setColor] = useState("#FFFFFF");

  const reset = () => {
    setTitle("");
    setContent("");
    setPinned(false);
    setColor("#FFFFFF");
    setExpanded(false);
  };

  const handleSave = () => {
    if (!content.trim() && !title.trim()) return;

    onSave({
      title: title.trim(),
      content: content.trim(),
      pinned,
      color,
    });

    reset();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        layout
        className="rounded-xl border shadow-sm bg-white"
        style={{ backgroundColor: color }}
      >
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Input
                placeholder="Judul"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-0 focus-visible:ring-0 text-base font-medium"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <Textarea
          placeholder="Tulis catatan..."
          value={content}
          onFocus={() => setExpanded(true)}
          onChange={(e) => setContent(e.target.value)}
          className="border-0 resize-none focus-visible:ring-0"
        />

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-between p-2"
            >
              {/* COLOR PICKER */}
              <div className="flex gap-1">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-6 h-6 rounded-full border ${
                      color === c ? "ring-2 ring-black" : ""
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>

              {/* ACTION */}
              <Button size="sm" onClick={handleSave}>
                <Plus className="w-4 h-4 mr-1" />
                Simpan
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
