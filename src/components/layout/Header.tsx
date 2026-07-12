"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#hero", label: "الرئيسية" },
  { href: "#attendance", label: "الحضور الذكي" },
  { href: "#fingerprint-scan", label: "البصمة" },
  { href: "#parent", label: "لوحة الأهل" },
  { href: "#teacher", label: "لوحة المعلم" },
  { href: "#principal", label: "لوحة المدير" },
  { href: "#emergency", label: "الطوارئ" },
  { href: "#rewards", label: "لوحة الشرف" },
  { href: "#features", label: "المميزات" },
];

/** Sticky header with logo and mobile navigation */
export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/90 backdrop-blur-md">
      <div className="container-app flex items-center justify-between px-4 py-3 sm:px-6">
        <Link href="#hero" className="flex items-center gap-2">
          <Image src="/logo.png" alt="EduPrint" width={40} height={40} className="rounded-lg" />
          <span className="text-lg font-bold text-navy">
            <span className="text-navy">Edu</span>
            <span className="text-gold">Print</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-navy/80 transition hover:bg-navy/5 hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="rounded-lg p-2 text-navy lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="القائمة"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav drawer */}
      {open && (
        <nav className="border-t border-gray-100 bg-white px-4 py-3 lg:hidden animate-fade-in">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-navy hover:bg-navy/5"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
