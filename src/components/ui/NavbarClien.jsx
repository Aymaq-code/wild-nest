"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import SigninButton from "./SigninButton";
import Avatar from "./Avatar";
import "@/styles/ui/header.css";

export default function NavbarClient({ session }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("nav-open");
    } else {
      document.body.classList.remove("nav-open");
    }
    return () => document.body.classList.remove("nav-open");
  }, [isOpen]);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Navigation links
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/cabins", label: "Cabins" },
    { href: "/about", label: "About" },
    { href: "/reservations", label: "Reservations" },
    { href: "/contact", label: "Contact us" },
  ];

  return (
    <>
      {/* Overlay */}
      <div
        className={`navbar-overlay ${isOpen ? "open" : ""}`}
        onClick={closeMenu}
      />

      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <Logo />

        <ul className={`navList ${isOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={pathname === link.href ? "active" : ""}
                onClick={closeMenu}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar-auth">
          {/* Show Avatar if logged in, otherwise SigninButton */}
          {session ? <Avatar /> : <SigninButton />}

          {/* Hamburger Toggle */}
          <button
            className={`navbar-toggle ${isOpen ? "open" : ""}`}
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </>
  );
}
