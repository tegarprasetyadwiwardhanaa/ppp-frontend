import { useState } from "react";
import type { FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { login, register } from "@/lib/auth";

interface AuthLoginProps {
  onAuthSuccess: () => void;
}

export default function AuthLogin({ onAuthSuccess }: AuthLoginProps) {
  // =========================
  // STATE UI
  // =========================
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // =========================
  // STATE LOGIC
  // =========================
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const hasInput = isLogin
    ? email.trim().length > 0 && password.trim().length > 0
    : name.trim().length > 0 &&
      email.trim().length > 0 &&
      password.trim().length > 0;

  // =========================
  // HANDLER
  // =========================
  const toggleMode = () => {
    setIsLogin((prev) => !prev);
    setError("");
  };

  const handleAuth = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (!isLogin && !name.trim()) {
        setError("Full name is required");
        setIsLoading(false);
        return;
      }

      if (isLogin) {
        await login(email, password);
      } else {
        await register(name, email, password);
        await login(email, password);
      }

      // 🔥 KUNCI UTAMA
      onAuthSuccess();

    } catch (err: any) {
      setError(err.response?.data?.message || "Autentikasi gagal");
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================
  // C. RETURN UI (ASLI PUNYAMU)
  // ==========================

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#FDFBF9] relative overflow-hidden font-sans text-[#333]">
      
      {/* Creamy Background System */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,237,213,0.4)_0%,rgba(255,255,255,0)_70%)] blur-[80px] opacity-60" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(231,229,228,0.4)_0%,rgba(255,255,255,0)_70%)] blur-[80px] opacity-60" />
      </div>

      <motion.div
        layout
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, layout: { duration: 0.3 } }}
        className="w-full max-w-[400px] px-6 relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-8">
            <motion.div 
                layout
                className="mx-auto w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4 shadow-md"
            >
               <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
               </svg>
            </motion.div>
            
            <motion.div layout>
                <h1 className="text-[28px] font-serif text-[#1C1917] mb-2 tracking-tight italic">
                    {isLogin ? (
                        <>Log in to <span className="font-normal not-italic">Notaiku</span></>
                    ) : (
                        <>Join <span className="font-normal not-italic">Notaiku</span></>
                    )}
                </h1>
                <p className="text-[#666] text-[15px] font-light tracking-wide">
                    {isLogin ? "Welcome back to your workspace" : "Create your workspace today"}
                </p>
            </motion.div>
        </div>

        {/* Card */}
        <motion.div 
            layout
            className="bg-white rounded-xl p-1 shadow-sm border border-[#E5E5E5]"
        >
           <div className="p-7">
              <form onSubmit={handleAuth} className="space-y-5">
                
                <AnimatePresence initial={false} mode="popLayout">
                    {!isLogin && (
                        <motion.div
                            key="name-field"
                            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                            animate={{ opacity: 1, height: "auto", marginBottom: 20 }}
                            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-1.5 overflow-hidden"
                        >
                          <Label htmlFor="name" className="text-[12px] font-medium text-black ml-0.5">
                            Full Name
                          </Label>
                          <div className={`relative group transition-all duration-200 rounded-lg ${
                              focusedField === "name" ? "ring-2 ring-black" : "hover:ring-1 hover:ring-[#B3B3B3]"
                            }`}>
                            <Input
                              id="name"
                              type="text"
                              placeholder="Your full name"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              onFocus={() => setFocusedField("name")}
                              onBlur={() => setFocusedField(null)}
                              className="h-[40px] px-3 bg-white border border-[#E5E5E5] rounded-lg text-[14px] text-black placeholder:text-[#999] focus:outline-none focus:border-transparent focus:ring-0 shadow-none transition-colors"
                            />
                          </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-[12px] font-medium text-black ml-0.5">
                    Email
                  </Label>
                  <div className={`relative group transition-all duration-200 rounded-lg ${
                      focusedField === "email" ? "ring-2 ring-black" : "hover:ring-1 hover:ring-[#B3B3B3]"
                    }`}>
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      className="h-[40px] px-3 bg-white border border-[#E5E5E5] rounded-lg text-[14px] text-black placeholder:text-[#999] focus:outline-none focus:border-transparent focus:ring-0 shadow-none transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-[12px] font-medium text-black ml-0.5">
                      Password
                    </Label>
                    {isLogin && (
                        <a href="#" className="text-[12px] text-[#666] hover:text-black hover:underline transition-all">
                        Forgot password?
                        </a>
                    )}
                  </div>
                  <div className={`relative group transition-all duration-200 rounded-lg ${
                      focusedField === "password" ? "ring-2 ring-black" : "hover:ring-1 hover:ring-[#B3B3B3]"
                    }`}>
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusedField("password")}
                      onBlur={() => setFocusedField(null)}
                      className="h-[40px] px-3 bg-white border border-[#E5E5E5] rounded-lg text-[14px] text-black pr-9 focus:outline-none focus:border-transparent focus:ring-0 shadow-none transition-colors"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999] hover:text-black transition-colors"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    className={`w-full h-[40px] rounded-lg font-medium text-[14px] transition-all duration-200 ${
                      hasInput 
                        ? "bg-black hover:bg-black/90 text-white shadow-sm" 
                        : "bg-[#F0F0F0] text-[#999] hover:bg-[#F0F0F0] cursor-not-allowed"
                    }`}
                    disabled={isLoading || !hasInput}
                  >
                    {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        isLogin ? "Log in" : "Create account"
                    )}
                  </Button>
                </div>
              </form>

              <div className="mt-6 mb-6 relative">
                 <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-[#E5E5E5]"></span>
                 </div>
                 <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-[#888]">Or</span>
                 </div>
              </div>

              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 h-[40px] bg-white border border-[#E5E5E5] rounded-lg hover:border-[#333] transition-all duration-200 text-[14px] font-medium text-black"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>
           </div>
           
           <div className="bg-[#FAFAFA] px-7 py-4 rounded-b-xl border-t border-[#F0F0F0] flex justify-center transition-colors duration-300">
              <p className="text-[#666] text-[13px]">
                 {isLogin ? "No account? " : "Have an account? "}
                 <button 
                    onClick={toggleMode} 
                    className="font-medium text-black hover:underline outline-none focus:underline"
                 >
                    {isLogin ? "Create one" : "Log in"}
                 </button>
              </p>
           </div>
        </motion.div>
        
        <div className="mt-8 text-center">
             <div className="inline-flex items-center gap-1.5 text-[#999] px-3 py-1.5 rounded-full bg-white/50 backdrop-blur-sm border border-white/50">
                <ShieldCheck size={12} />
                <span className="text-[10px] font-medium uppercase tracking-wider">Secured by Notaiku</span>
             </div>
        </div>
      </motion.div>
    </div>
  );
}

