"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/learn", label: "Trilha" },
  { href: "/practice", label: "Treino" },
  { href: "/progress", label: "Progresso" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
      <Link href="/" className="group flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl border border-teal-300/30 bg-teal-300/10 text-teal-200">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" />
            <path d="M7 12h10M12 7.5c2.4 1.8 2.4 7.2 0 9M12 7.5c-2.4 1.8-2.4 7.2 0 9" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
        <span>
          <span className="display block text-lg font-semibold tracking-[0.22em]">LIGUAGE</span>
          <span className="hud text-[10px] text-teal-200/70">English protocol</span>
        </span>
      </Link>
      <nav className="glass flex items-center gap-1 rounded-full px-2 py-1">
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm transition ${
                active ? "bg-white/10 text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
