"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
  { name: "ARCHIVE", href: "/archive" },
  { name: "CURATION", href: "/curation" },
  { name: "MANIFESTO", href: "/manifesto" },
  { name: "ENQUIRE", href: "/enquire", highlight: true },
];

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 bg-background/80 backdrop-blur-sm border-b border-white/5">
      <div className="text-2xl font-serif tracking-tighter">
        <Link href="/">MERCAVELLE</Link>
      </div>
      
      <div className="flex items-center gap-12">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`text-xs tracking-[0.2em] font-medium transition-colors hover:text-primary ${
              item.highlight ? "text-primary border-b border-primary/40 pb-1" : "text-foreground/60"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      {/* <Link href="/enquire">
        <button className="px-6 py-2 bg-foreground text-background text-[10px] tracking-widest font-bold hover:bg-primary hover:text-background transition-all">
          GET IN TOUCH
        </button>
      </Link> */}
    </nav>
  );
}

