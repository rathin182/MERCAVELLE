"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { useState } from "react";

const projects = [
  { id: "M-001", title: "Brutalist Sanctum", category: "Residential", image: "/archive-1.png", size: "tall" },
  { id: "M-002", title: "Digital Ghosting", category: "Digital", image: "/features-1.png", size: "square" },
  { id: "M-003", title: "The Void Pavilion", category: "Commercial", image: "/hero.png", size: "wide" },
  { id: "M-004", title: "Minimalist Grid", category: "Exhibition", image: "/features-2.png", size: "tall" },
  { id: "M-005", title: "Structural Silence", category: "Residential", image: "/enquiry.png", size: "square" },
  { id: "M-006", title: "Monolithic Flow", category: "Commercial", image: "/manifesto.png", size: "wide" },
];

export default function ArchivePage() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <Sidebar />

      <main className="md:pl-16 pt-32 px-8 md:px-24">
        <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-xl">
            <span className="text-primary text-[10px] tracking-[0.5em] font-bold uppercase mb-4 block">EXHUMED WORKS</span>
            <h1 className="text-6xl md:text-8xl font-serif italic mb-8">The Archive</h1>
            <p className="text-foreground/50 text-sm leading-relaxed uppercase tracking-widest font-medium">
              A collection of architectural ghosts exhumed from the void. Each entry represents a structural truth discovered through strategic erasure.
            </p>
          </div>

          <div className="flex gap-6 border-b border-white/5 pb-2 overflow-x-auto w-full md:w-auto">
            {["All", "Residential", "Commercial", "Exhibition", "Digital"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] tracking-widest font-bold uppercase transition-all whitespace-nowrap ${
                  filter === cat ? "text-primary border-b border-primary" : "text-foreground/30 hover:text-foreground/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-32">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group overflow-hidden bg-muted/20 border border-white/5 ${
                project.size === "wide" ? "md:col-span-2 aspect-[16/9]" : 
                project.size === "tall" ? "aspect-[3/4]" : "aspect-square"
              }`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end">
                <span className="text-primary text-[10px] font-bold tracking-widest mb-2">{project.id} — {project.category.toUpperCase()}</span>
                <h3 className="text-2xl font-serif italic">{project.title}</h3>
                <div className="mt-4 pt-4 border-t border-white/10 opacity-60">
                   <button className="text-[10px] tracking-[0.3em] font-bold text-foreground">VIEW PROTOCOL —→</button>
                </div>
              </div>
              
              {/* Corner deco */}
              <div className="absolute top-4 right-4 text-[8px] font-mono opacity-20 group-hover:opacity-100 transition-opacity">
                {project.id}
              </div>
            </motion.div>
          ))}
        </section>
      </main>
    </div>
  );
}
