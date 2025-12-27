// import { useState } from "react";
// import { forgotPassword } from "@/lib/auth";
// import { toast } from "sonner";

// interface ForgotPasswordProps {
//   onBack: () => void;
// }

// export default function ForgotPassword({ onBack }: ForgotPasswordProps) {
//   const [email, setEmail] = useState("");

//   const handleSubmit = async () => {
//     try {
//       const res = await forgotPassword(email);
//       console.log(res.resetUrl); // DEV
//       toast.success("Link reset dikirim (cek console)");
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Gagal");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <div className="w-[360px]">
//         <h1 className="text-xl font-semibold mb-4">Reset Password</h1>

//         <input
//           className="border w-full p-2 mb-3"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <button
//           className="w-full bg-black text-white p-2 mb-3"
//           onClick={handleSubmit}
//         >
//           Kirim Link Reset
//         </button>

//         <button
//           onClick={onBack}
//           className="text-sm text-muted-foreground hover:underline"
//         >
//           ← Kembali ke login
//         </button>
//       </div>
//     </div>
//   );
// }
