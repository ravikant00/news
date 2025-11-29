"use client";

import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Nav() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", href: "/" },
    { label: "Latest", href: "/" },
    { label: "Science", href: "/" },
    { label: "Space", href: "/" },
    { label: "Technology", href: "/" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-red-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">

        <Link href="/" className="text-2xl font-bold tracking-wide">
          News Portal
        </Link>
        <div className="hidden md:flex gap-6 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hover:text-yellow-300 transition"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-red-700 px-4 py-3 space-y-2">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block py-1 text-sm hover:text-yellow-300"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
