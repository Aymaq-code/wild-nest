"use client";

import "@/styles/ui/singoutBtn.css";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SignOutBtn() {
  // ✅ اصلاح نام (با 'gn')
  const router = useRouter();

  async function handleLogout() {
    await signOut({ redirect: false });
    router.push("/");
  }

  return (
    <button onClick={handleLogout} className="signout-btn">
      <LogOut className="signout-btn-icon" size={20} />
      <span>Sign Out</span>
    </button>
  );
}
