"use client";

import "@/styles/ui/signinBtn.css";
import { useRouter } from "next/navigation";

export default function SigninButton() {
  const router = useRouter();

  return (
    <button onClick={() => router.push("/login")} className="signinBtn">
      Sign In
    </button>
  );
}
