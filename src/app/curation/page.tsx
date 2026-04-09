"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Search, Filter, Layers, Zap, ShieldCheck } from "lucide-react";

export default function CurationPage() {
  const pillars = [
    {
      title: "Extraction",
      id: "P-01",
      desc: "We dig deep into the brand DNA to isolate the unique essence that cannot be replicated. Pure essence, refined.",
      icon: Search,
      image: "/features-1.png"
    },
    {
      title: "Architecting",
      id: "P-02",
      desc: "Building the framework. Where logic meets aesthetics. We design the infrastructure of the experience.",
      icon: Layers,
      image: "/features-2.png"
    },
    {
      title: "Manifestation",
      id: "P-03",
      desc: "The final output becomes fluid. The final digital or physical output is released into the world with intentional focus.",
      icon: Zap,
      image: "/manifesto.png"
    }
  ];

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <Sidebar />

      <main className="md:pl-16 pt-32">
        <header className="px-8 md:px-24 mb-32">
          <span className="text-primary text-[10px] tracking-[0.5em] font-bold uppercase mb-4 block">THE METHODOLOGY</span>
          <h1 className="text-6xl md:text-9xl font-serif italic mb-12 tracking-tighter">Elite Service <br /> Pillars</h1>
        </header>

        <section className="px-8 md:px-24 space-y-48 pb-48">
          {pillars.map((pillar, index) => (
            <div key={pillar.id} className={`grid grid-cols-1 md:grid-cols-2 gap-24 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
               <motion.div 
                 initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ duration: 1 }}
                 viewport={{ once: true }}
                 className={index % 2 !== 0 ? 'md:order-2' : ''}
               >
                 <div className="flex items-center gap-6 mb-8">
                    <span className="text-6xl font-serif italic text-primary/20">{pillar.id}</span>
                    <pillar.icon className="text-primary" size={32} strokeWidth={1} />
                 </div>
                 <h2 className="text-4xl md:text-6xl font-serif italic mb-8">{pillar.title}</h2>
                 <p className="text-xl text-foreground/50 leading-relaxed mb-12 max-w-lg">
                   {pillar.desc}
                 </p>
                 <button className="px-8 py-3 border border-white/10 text-[10px] tracking-widest font-bold uppercase hover:bg-primary hover:text-background transition-all">
                   EXPLORE PROTOCOL
                 </button>
               </motion.div>

               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 1.2 }}
                 viewport={{ once: true }}
                 className={`relative aspect-video md:aspect-square overflow-hidden border border-white/5 ${index % 2 !== 0 ? 'md:order-1' : ''}`}
               >
                 <Image
                   src={pillar.image}
                   alt={pillar.title}
                   fill
                   className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                 />
                 <div className="absolute inset-0 bg-background/20" />
               </motion.div>
            </div>
          ))}
        </section>

        <section className="bg-muted/10 py-48 px-8 md:px-24 border-t border-white/5">
          <div className="max-w-4xl mx-auto text-center">
            <ShieldCheck className="mx-auto text-primary mb-8" size={64} strokeWidth={0.5} />
            <h2 className="text-5xl font-serif italic mb-8 italic">Guaranteed Silence</h2>
            <p className="text-lg text-foreground/40 leading-relaxed uppercase tracking-tighter">
              All projects are handled with the highest level of confidentiality. Our clients are ghosts, and we are their architects.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
