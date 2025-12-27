// import { useState } from "react";
// import { resetPassword } from "@/lib/auth";
// import { toast } from "sonner";

// interface ResetPasswordProps {
//   onDone: () => void;
// }

// export default function ResetPassword({ onDone }: ResetPasswordProps) {
//   const [password, setPassword] = useState("");

//   const handleReset = async () => {
//     try {
//       await resetPassword("dummy-token", password); // DEV
//       toast.success("Password berhasil diubah");
//       onDone();
//     } catch {
//       toast.error("Reset password gagal");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <div className="w-[360px]">
//         <h1 className="text-xl font-semibold mb-4">Password Baru</h1>

//         <input
//           type="password"
//           className="border w-full p-2 mb-3"
//           placeholder="Password baru"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button
//           className="w-full bg-black text-white p-2"
//           onClick={handleReset}
//         >
//           Reset Password
//         </button>
//       </div>
//     </div>
//   );
// }
