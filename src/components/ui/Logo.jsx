import Link from "next/link";
import "@/styles/ui/logo.css";

export default function Logo() {
  return (
    <Link href="/" className="logo">
      Wild<span className="highlight">Nest</span>
    </Link>
  );
}
