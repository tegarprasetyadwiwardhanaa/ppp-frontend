import { useEffect, useRef, useState } from "react";
import { Toaster } from "sonner";

import { getMe } from "./lib/auth";
import { getNotes } from "@/lib/notes";
import { getFinance } from "@/lib/finance";

import AuthLogin from "./components/auth-login";
import { AppSidebar } from "./components/app-sidebar";
import { Dashboard } from "./components/dashboard";
import { NotesPage } from "./components/notes-page";
import { FinancePage } from "./components/finance-page";
import { AnalyticsPage } from "./components/analytics-page";
import { ArchivePage } from "./components/archive-page";
import { SettingsPage } from "./components/settings-page";

/* ================= TYPES ================= */

type Page =
  | "dashboard"
  | "notes"
  | "finance"
  | "analytics"
  | "archive"
  | "settings";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [recentItems, setRecentItems] = useState<any[]>([]);


  const [dashboardStats, setDashboardStats] = useState({
    notesToday: 0,
    expenseMonth: 0,
  });

  const didCheckAuth = useRef(false);

  /* =============================
   * AUTH CHECK (ONCE)
   * ============================= */
  useEffect(() => {
    if (didCheckAuth.current) return;
    didCheckAuth.current = true;

    const checkAuth = async () => {
      try {
        const user = await getMe();
        if (user) {
          setIsAuthenticated(true);
          setUserName(user.name);
          setUserEmail(user.email);
        } else {
          setIsAuthenticated(false);
        }
      } catch {
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
  if (!isAuthenticated) return;

  const loadRecent = async () => {
    const [notes, finance] = await Promise.all([
      getNotes(),
      getFinance(),
    ]);

    const recentNotes = notes
      .sort((a: any, b: any) =>
        new Date(b.updatedAt || b.createdAt).getTime() -
        new Date(a.updatedAt || a.createdAt).getTime()
      )
      .slice(0, 2)
      .map((n: any) => ({
        type: "note",
        title: n.title || "Catatan Tanpa Judul",
        date: n.updatedAt || n.createdAt,
      }));

    const recentFinance = finance
      .filter((f: any) => !f.archived)
      .sort(
        (a: any, b: any) =>
          new Date(b.datetime).getTime() -
          new Date(a.datetime).getTime()
      )
      .slice(0, 1)
      .map((f: any) => ({
        type: "finance",
        title: f.name,
        date: f.datetime,
      }));

    setRecentItems([...recentNotes, ...recentFinance]);
  };

  loadRecent();
}, [isAuthenticated, currentPage]);


  /* =============================
   * LOAD DASHBOARD STATS
   * ============================= */
  useEffect(() => {
    if (!isAuthenticated) return;

    const loadDashboardStats = async () => {
      try {
        const [notes, finance] = await Promise.all([
          getNotes(),
          getFinance(),
        ]);

        const today = new Date();

        const notesToday = notes.filter((n: any) => {
          const d = new Date(n.createdAt);
          return d.toDateString() === today.toDateString();
        }).length;

        const expenseMonth = finance
          .filter((f: any) => {
            const d = new Date(f.datetime);
            return (
              f.type === "expense" &&
              !f.archived &&
              d.getMonth() === today.getMonth() &&
              d.getFullYear() === today.getFullYear()
            );
          })
          .reduce((sum: number, f: any) => sum + f.amount, 0);

        setDashboardStats({
          notesToday,
          expenseMonth,
        });
      } catch {
        // silent fail
      }
    };

    loadDashboardStats();
  }, [isAuthenticated]);

  /* =============================
   * SIMPLE NAVIGATION WRAPPER
   * (INI KUNCI SOLUSI)
   * ============================= */
  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  /* =============================
   * REFRESH AUTH (AFTER LOGIN)
   * ============================= */
  const refreshAuth = async () => {
    setIsLoading(true);
    try {
      const user = await getMe();
      setIsAuthenticated(true);
      setUserName(user.name);
      setUserEmail(user.email);
    } finally {
      setIsLoading(false);
    }
  };

  /* =============================
   * RENDER
   * ============================= */
  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <AuthLogin onAuthSuccess={refreshAuth} />
        <Toaster richColors />
      </>
    );
  }

  return (
    <div className="flex h-screen">
      <AppSidebar
        userName={userName}
        userEmail={userEmail}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={() => {
          setIsAuthenticated(false);
          setCurrentPage("dashboard");
        }}
      />

      <main className="flex-1 p-6 overflow-y-auto">
        {currentPage === "dashboard" && (
          <Dashboard
            userName={userName}
            onNavigate={handleNavigate}
            onLogout={() => setIsAuthenticated(false)}
            stats={dashboardStats}
            recentItems={recentItems}
          />
        )}

        {currentPage === "notes" && (
          <NotesPage
            userEmail={userEmail}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === "finance" && (
          <FinancePage
            userEmail={userEmail}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === "analytics" && (
          <AnalyticsPage userEmail={userEmail} />
        )}

        {currentPage === "archive" && (
          <ArchivePage userEmail={userEmail} />
        )}

        {currentPage === "settings" && (
          <SettingsPage
            userName={userName}
            userEmail={userEmail}
            onUpdateUser={(name: string) => setUserName(name)}
            onLogout={() => setIsAuthenticated(false)}
          />
        )}
      </main>

      <Toaster richColors />
    </div>
  );
}

export default App;
