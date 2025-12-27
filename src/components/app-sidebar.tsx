
import { Home, FileText, Wallet, BarChart3, Settings, LogOut, Target, Archive, Menu, X, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

interface AppSidebarProps {
  userName: string;
  userEmail: string;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function AppSidebar({ userName, userEmail, currentPage, onNavigate, onLogout }: AppSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close mobile menu when navigating
  const handleNavigate = (page: string) => {
    onNavigate(page);
    if (isMobile) {
      setIsMobileOpen(false);
    }
  };

  const menuItems = [
    { id: "dashboard", label: "Beranda", icon: Home, color: "text-gray-600" },
    { id: "notes", label: "Catatan", icon: FileText, color: "text-blue-600" },
    { id: "finance", label: "Pengeluaran", icon: Wallet, color: "text-rose-600" },
    { id: "analytics", label: "Analitik", icon: BarChart3, color: "text-purple-600" },
    { id: "archive", label: "Arsip", icon: Archive, color: "text-gray-500" },
  ];

  const sidebarVariants = {
    closed: { x: "-100%", opacity: 0 },
    open: { 
      x: 0, 
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 350, 
        damping: 40,
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    },
    exit: { 
      x: "-100%", 
      opacity: 0,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 30,
        staggerChildren: 0.05, 
        staggerDirection: -1
      }
    }
  };

  const itemVariants = {
    closed: { x: -20, opacity: 0 },
    open: { x: 0, opacity: 1 },
    exit: { x: -20, opacity: 0 }
  };

  // Mobile Hamburger Button (Fixed Top Left)
  if (isMobile) {
    return (
      <TooltipProvider>
        {/* Mobile Menu Button - Floating glass effect */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsMobileOpen(true)}
          className="fixed top-4 left-4 z-40 h-10 w-10 p-0 hover:bg-white/80 rounded-full bg-white/60 backdrop-blur-sm border border-black/5 shadow-sm lg:hidden transition-all duration-300"
        >
          <Menu className="w-5 h-5 text-[#37352F]" />
        </Button>

        {/* Backdrop with Blur */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-[#37352F]/20 backdrop-blur-[2px] z-50 lg:hidden"
              onClick={() => setIsMobileOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Mobile Drawer - Premium Notion Style */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.aside
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="exit"
              className="fixed top-0 left-0 h-screen w-[280px] bg-[#FFFCF8] z-50 flex flex-col shadow-2xl lg:hidden border-r border-[#E9E9E7]"
            >
              {/* Header */}
              <div className="h-16 flex items-center justify-between px-5 border-b border-[#E9E9E7]">
                <div className="flex items-center gap-3">
                   <div className="w-7 h-7 bg-[#37352F] rounded flex items-center justify-center text-white font-serif italic text-lg font-bold">
                    N
                   </div>
                   <h2 className="text-[#37352F] font-semibold text-lg tracking-tight">Notaiku</h2>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMobileOpen(false)}
                  className="h-8 w-8 p-0 hover:bg-[#EFEFED] rounded text-[#9B9A97] hover:text-[#37352F]"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* User Profile Button (Direct Navigation to Settings) */}
              <motion.div variants={itemVariants} className="p-4">
                <div 
                  onClick={() => handleNavigate("settings")}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#EFEFED] transition-colors cursor-pointer border border-transparent hover:border-[#E9E9E7] w-full"
                >
                  <Avatar className="w-9 h-9 flex-shrink-0 border border-[#E9E9E7]">
                    <AvatarFallback className="bg-white text-[#37352F] font-serif">
                      {userName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 overflow-hidden text-left">
                    <p className="text-[#37352F] text-sm font-medium truncate">{userName}</p>
                    <p className="text-[#9B9A97] text-xs truncate">{userEmail}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#9B9A97]" />
                </div>
              </motion.div>

              <Separator className="bg-[#E9E9E7] mx-5 w-auto" />

              {/* Navigation */}
              <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  
                  return (
                    <motion.div key={item.id} variants={itemVariants}>
                        <Button
                          variant="ghost"
                          onClick={() => handleNavigate(item.id)}
                          className={`w-full justify-start gap-3 h-10 px-3 rounded font-medium transition-all duration-200 ${
                            isActive 
                              ? 'bg-[#EFEFED] text-[#37352F]' 
                              : 'text-[#5F6368] hover:bg-[#EFEFED] hover:text-[#37352F]'
                          }`}
                        >
                          <Icon className={`w-4 h-4 flex-shrink-0 transition-colors ${isActive ? item.color : 'text-[#9B9A97]'}`} />
                          <span className="text-sm">{item.label}</span>
                        </Button>
                    </motion.div>
                  );
                })}
              </nav>
            </motion.aside>
          )}
        </AnimatePresence>
      </TooltipProvider>
    );
  }

  // Desktop Sidebar
  return (
    <TooltipProvider>
      <motion.aside
        className="h-screen bg-[#F7F7F5] border-r border-[#E9E9E7] flex flex-col relative hidden lg:flex"
        animate={{ width: isCollapsed ? 72 : 240 }}
        transition={{ duration: 0.2, ease: [0.4, 0.0, 0.2, 1] }}
      >
        {/* Header */}
        <div className="h-14 flex items-center justify-between px-4">
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-2"
              >
               <div className="w-6 h-6 bg-[#37352F] rounded flex items-center justify-center text-white font-serif italic text-sm font-bold">
                    N
               </div>
               <span className="text-[#37352F] font-medium text-sm tracking-tight">Notaiku</span>
              </motion.div>
            )}
          </AnimatePresence>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="h-8 w-8 p-0 hover:bg-[#EFEFED] rounded text-[#9B9A97] hover:text-[#37352F]"
          >
            <Menu className="w-4 h-4" />
          </Button>
        </div>

        {/* User Profile Button (Direct Navigation to Settings) */}
        <div className="px-2 mb-2">
            <Button
                variant="ghost"
                onClick={() => onNavigate("settings")}
                className={`w-full justify-start gap-3 h-auto py-2 px-2 rounded hover:bg-[#EFEFED] transition-colors ${isCollapsed ? 'justify-center px-0' : ''}`}
            >
                <Avatar className="w-6 h-6 flex-shrink-0">
                    <AvatarFallback className="bg-[#EFEFED] text-[#37352F] text-xs font-serif border border-[#E9E9E7]">
                    {userName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                </Avatar>
                <AnimatePresence mode="wait">
                    {!isCollapsed && (
                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.15 }}
                            className="flex-1 overflow-hidden text-left"
                        >
                            <p className="text-[#37352F] text-sm font-medium truncate">{userName}</p>
                        </motion.div>
                    )}
                </AnimatePresence>
                {!isCollapsed && <ChevronRight className="w-4 h-4 text-[#9B9A97]" />}
            </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            const buttonContent = (
              <Button
                variant="ghost"
                onClick={() => onNavigate(item.id)}
                className={`w-full justify-start gap-3 h-9 px-3 rounded font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-[#EFEFED] text-[#37352F]' 
                    : 'text-[#5F6368] hover:bg-[#EFEFED] hover:text-[#37352F]'
                }`}
              >
                <Icon className={`w-4 h-4 flex-shrink-0 transition-colors ${isActive ? item.color : 'text-[#9B9A97]'}`} />
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-sm"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            );

            if (isCollapsed) {
              return (
                <Tooltip key={item.id} delayDuration={0}>
                  <TooltipTrigger asChild>
                    {buttonContent}
                  </TooltipTrigger>
                  <TooltipContent side="right" className="bg-[#37352F] text-white border-none text-xs">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return <div key={item.id}>{buttonContent}</div>;
          })}
        </nav>
      </motion.aside>
    </TooltipProvider>
  );
}
