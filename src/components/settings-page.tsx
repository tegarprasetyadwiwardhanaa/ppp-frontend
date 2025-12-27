import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Switch } from "./ui/switch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import {
  LogOut,
  Trash2,
  Moon,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { updateProfile } from "@/lib/auth";
import { getTheme, setDarkMode } from "@/lib/theme";
import { deleteAccount } from "@/lib/auth";



interface SettingsPageProps {
  userName: string;
  userEmail: string;
  onUpdateUser: (name: string) => void;
  onLogout: () => void;
}

export function SettingsPage({
  userName,
  userEmail,
  onUpdateUser,
  onLogout,
}: SettingsPageProps) {
  const [name, setName] = useState(userName);
  const [isEditingName, setIsEditingName] = useState(false);
  const [loading, setLoading] = useState(false);

  // UI-only states (tetap lokal)
  const [darkMode, setDarkModeState] = useState(getTheme());
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    setName(userName);
  }, [userName]);

  const toggleDarkMode = () => {
    const root = document.documentElement;

    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };


  const handleSaveName = async () => {
    if (!name.trim()) {
      toast.error("Nama tidak boleh kosong");
      return;
    }

    try {
      setLoading(true);
      const res = await updateProfile(name.trim());
      onUpdateUser(res.user.name);
      setIsEditingName(false);
      toast.success("Nama berhasil diperbarui");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Gagal memperbarui nama");
    } finally {
      setLoading(false);
    }
  };

  const deleteAllData = async () => {
    try {
      await deleteAccount();

      toast.success("Akun berhasil dihapus");

      // logout & reset app
      localStorage.removeItem("token");
      localStorage.removeItem("theme");

      window.location.href = "/";
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Gagal menghapus akun"
      );
    }
  };


  return (
    <div className="max-w-4xl mx-auto pb-20 font-sans text-[#37352F] px-4 md:px-0">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="text-[72px] leading-none mb-4">⚙️</div>
        <h1 className="text-4xl md:text-5xl font-bold">Pengaturan</h1>
      </motion.div>

      {/* Akun */}
      <div className="mb-10">
        <h3 className="text-xs font-semibold text-[#9B9A97] uppercase mb-3">
          Akun
        </h3>

        <div className="group flex items-center justify-between p-3 -mx-3 rounded-md hover:bg-[#EFEFED]">
          <div className="flex items-center gap-4">
            <Avatar className="w-10 h-10 border">
              <AvatarImage />
              <AvatarFallback>
                {userName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div>
              {isEditingName ? (
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-7 text-sm"
                  autoFocus
                  disabled={loading}
                  onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
                />
              ) : (
                <p
                  className="font-medium cursor-pointer"
                  onClick={() => setIsEditingName(true)}
                >
                  {userName}
                </p>
              )}
              <p className="text-xs text-[#9B9A97]">{userEmail}</p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={isEditingName ? handleSaveName : () => setIsEditingName(true)}
            disabled={loading}
          >
            {isEditingName ? "Simpan" : "Edit"}
          </Button>
        </div>

        <div
          onClick={onLogout}
          className="group flex items-center gap-3 p-3 -mx-3 rounded-md hover:bg-[#EFEFED] cursor-pointer"
        >
          <LogOut size={16} />
          <span className="flex-1 font-medium">Keluar</span>
          <ChevronRight size={16} />
        </div>
      </div>

      {/* Preferensi */}
      <div className="mb-10">
        <h3 className="text-xs font-semibold text-[#9B9A97] uppercase mb-3">
          Preferensi
        </h3>

        <div className="group flex items-center justify-between p-3 -mx-3 rounded-md hover:bg-[#EFEFED]">
          <div className="flex items-center gap-3">
            <Moon size={16} />
            <span className="font-medium">Mode Gelap</span>
          </div>
          <Switch checked={darkMode} onCheckedChange={toggleDarkMode} />
        </div>

        <div className="group flex items-center justify-between p-3 -mx-3 rounded-md opacity-60">
          <div className="flex items-center gap-3">
            <Sparkles size={16} />
            <span className="font-medium">Kurangi Animasi</span>
          </div>
          <Switch disabled />
        </div>
      </div>

      {/* Danger Zone */}
      <div>
        <h3 className="text-xs font-semibold text-rose-500 uppercase mb-3">
          Area Berbahaya
        </h3>

        <div
          onClick={() => setShowDeleteDialog(true)}
          className="group flex items-center gap-3 p-3 -mx-3 rounded-md hover:bg-rose-50 cursor-pointer"
        >
          <Trash2 size={16} className="text-rose-600" />
          <span className="text-rose-600 font-medium">Hapus Akun</span>
        </div>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Akun?</AlertDialogTitle>
            <AlertDialogDescription>
              Semua data akan dihapus permanen.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={deleteAllData}>
              Ya, Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
