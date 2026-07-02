"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/information", label: "Patient Information" },
  { href: "/analysis", label: "Analysis" },
  { href: "/lists", label: "Resources" },
  { href: "/settings", label: "Settings" },
  { href: "/test", label: "AI Test" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#050B1F]/90 backdrop-blur">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
        <Link
          href="/"
          className="text-xl font-bold tracking-wide text-blue-300"
        >
          MedNavigator AI
        </Link>

        <div className="flex flex-wrap gap-6 text-sm">
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition ${
                  active
                    ? "text-blue-300 font-semibold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}