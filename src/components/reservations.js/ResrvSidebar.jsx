"use client";

import "@/styles/components/reservations/sidebar.css";
import { CalendarDays, Settings, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SignOutBtn from "../ui/SingOutBtn";

export default function ResrvSidebar() {
  const pathname = usePathname();

  const navList = [
    {
      label: "Reservations",
      icon: <CalendarDays size={20} />,
      href: "/reservations",
    },
    {
      label: "Profile",
      icon: <UserRound size={20} />,
      href: "/reservations/profile",
    },
    {
      label: "Settings",
      icon: <Settings size={20} />,
      href: "/reservations/settings",
    },
  ];

  return (
    <nav className="sidebar">
      <ul className="sidebarLists">
        {navList.map((n) => (
          <li key={n.label}>
            <Link
              href={n.href}
              className={`sidebarList ${pathname === n.href ? "active" : ""}`}>
              <span className="sidebarList_icon">{n.icon}</span>
              <span className="sidebarList_label">{n.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <SignOutBtn />
    </nav>
  );
}
