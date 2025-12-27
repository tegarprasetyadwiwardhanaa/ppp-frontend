// import { useState } from "react";
// import type { FormEvent } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
// import { Button } from "./ui/button";
// import { Input } from "./ui/input";
// import { Label } from "./ui/label";
// import { login, register } from "@/lib/auth";

// interface AuthPageProps {
//   onForgotPassword: () => void;
// }

// export default function AuthPage({ onForgotPassword }: AuthPageProps) {
//   // =========================
//   // STATE UI
//   // =========================
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [name, setName] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [focusedField, setFocusedField] = useState<string | null>(null);

//   // =========================
//   // STATE LOGIC
//   // =========================
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");

//   const hasInput =
//     email.trim().length > 0 && password.trim().length > 0;

//   // =========================
//   // HANDLER
//   // =========================
//   const toggleMode = () => {
//     setIsLogin((prev) => !prev);
//     setError("");
//   };

//   const handleAuth = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError("");

//     try {
//       if (isLogin) {
//         await login(email, password);
//         window.location.reload();
//       } else {
//         await register(name, email, password);
//         await login(email, password);
//         window.location.reload();
//       }
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Autentikasi gagal");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // ==========================
//   // RETURN UI (ASLI + FIX)
//   // ==========================
//   return (
//     <div className="min-h-screen w-full flex items-center justify-center bg-[#FDFBF9] relative overflow-hidden font-sans text-[#333]">
      
//       {/* Background */}
//       <div className="absolute inset-0 w-full h-full pointer-events-none">
//         <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,237,213,0.4)_0%,rgba(255,255,255,0)_70%)] blur-[80px] opacity-60" />
//         <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(231,229,228,0.4)_0%,rgba(255,255,255,0)_70%)] blur-[80px] opacity-60" />
//       </div>

//       <motion.div
//         layout
//         initial={{ opacity: 0, y: 15 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, layout: { duration: 0.3 } }}
//         className="w-full max-w-[400px] px-6 relative z-10"
//       >
//         {/* Header */}
//         <div className="text-center mb-8">
//           <motion.div className="mx-auto w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4 shadow-md">
//             <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="w-6 h-6">
//               <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
//             </svg>
//           </motion.div>

//           <h1 className="text-[28px] font-serif text-[#1C1917] mb-2 italic">
//             {isLogin ? <>Log in to <span className="not-italic">Notaiku</span></> : <>Join <span className="not-italic">Notaiku</span></>}
//           </h1>
//           <p className="text-[#666] text-[15px]">
//             {isLogin ? "Welcome back to your workspace" : "Create your workspace today"}
//           </p>
//         </div>

//         {/* Card */}
//         <div className="bg-white rounded-xl p-7 shadow-sm border">
//           <form onSubmit={handleAuth} className="space-y-5">

//             {/* Full Name */}
//             <AnimatePresence>
//               {!isLogin && (
//                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
//                   <Label>Full Name</Label>
//                   <Input value={name} onChange={(e) => setName(e.target.value)} />
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             <div>
//               <Label>Email</Label>
//               <Input value={email} onChange={(e) => setEmail(e.target.value)} />
//             </div>

//             <div>
//               <div className="flex justify-between items-center">
//                 <Label>Password</Label>

//                 {/* 🔥 FIX UTAMA DI SINI */}
//                 {isLogin && (
//                   <button
//                     type="button"
//                     onClick={onForgotPassword}
//                     className="text-[12px] text-[#666] hover:underline"
//                   >
//                     Forgot password?
//                   </button>
//                 )}
//               </div>

//               <div className="relative">
//                 <Input
//                   type={showPassword ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2"
//                 >
//                   {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                 </button>
//               </div>
//             </div>

//             <Button disabled={!hasInput || isLoading} className="w-full">
//               {isLoading ? <Loader2 className="animate-spin" /> : isLogin ? "Log in" : "Create account"}
//             </Button>
//           </form>
//         </div>

//         <div className="mt-8 text-center text-xs text-[#999] flex items-center justify-center gap-1">
//           <ShieldCheck size={12} />
//           Secured by Notaiku
//         </div>
//       </motion.div>
//     </div>
//   );
// }
