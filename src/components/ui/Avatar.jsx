import "@/styles/ui/avatar.css";
import Image from "next/image";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { auth } from "@/lib/auth";

export default function Avatar() {
  const { data: session } = useSession();

  if (!session) return null;

  return (
    <Link href="/reservations/profile" className="avatar">
      <Image
        src={session.user.image}
        fill
        className="avatar_image"
        alt={`${session.user.name || "User"} photo`}
        sizes="(max-width: 768px) 40px, 50px"
        priority
      />
    </Link>
  );
}
