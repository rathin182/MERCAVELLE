"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

export default function ManifestoPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };


  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <Sidebar />

      <main className="md:pl-16 pt-32">
        {/* Full screen header */}
        <div className="relative h-[90vh] flex items-center justify-center px-8 md:px-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/manifesto.png"
              alt="Manifesto Background"
              fill
              className="object-cover opacity-20 grayscale scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
          </div>

          <motion.div 
            className="relative z-10 text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={itemVariants} className="text-primary text-[10px] tracking-[0.5em] font-bold uppercase mb-8 block">
              THE PHILOSOPHY
            </motion.span>
            <motion.h1 variants={itemVariants} className="text-7xl md:text-[12rem] font-serif italic mb-12 tracking-tighter leading-none">
              The soul <br />
              <span className="md:pl-32">of the Ghost.</span>
            </motion.h1>
          </motion.div>
        </div>

        {/* Deep Dive Content */}
        <section className="py-32 px-8 md:px-48 max-w-7xl mx-auto space-y-48">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
            <motion.div 
              className="sticky top-48"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif italic mb-8 underline decoration-primary/30 underline-offset-8">Surgical removal of the generic.</h2>
              <p className="text-lg text-foreground/60 leading-relaxed italic">
                In a world of excessive noise, silence is the ultimate power. We do not design for the masses; we design for the discerning few who understand that true impact is felt in the space between the elements.
              </p>
            </motion.div>

            <div className="space-y-24 pt-24">
              <p className="text-sm text-foreground/40 leading-relaxed uppercase tracking-widest font-medium">
                Our approach is rooted in the belief that every structure, every brand, every space has a pre-existing essence—a ghost—that needs to be exhumed rather than constructed.
              </p>
              
              <div className="relative aspect-[4/5] w-full grayscale border border-white/5 overflow-hidden group">
                <Image
                  src="/features-2.png"
                  alt="Minimalist Design"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
            </div>
          </div>

          {/* Three Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/5 pt-32">
            {[
              { 
                title: "INCINERATION", 
                desc: "The destruction of traditional boundaries. We burn away the 'loud-verbose' mentality to reveal the raw narrative.",
                icon: "01"
              },
              { 
                title: "EXTRACTION", 
                desc: "The isolation of light and shadow. We extract the essential vibration of the brand, leaving only the architectural core.",
                icon: "02"
              },
              { 
                title: "MANIFESTATION", 
                desc: "The physical crystallization of the void. A residence that breathes, moves, and haunts the landscape it inhabits.",
                icon: "03"
              }
            ].map((pillar) => (
              <motion.div 
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <span className="text-primary font-serif italic text-4xl opacity-20">{pillar.icon}</span>
                <h3 className="text-2xl font-serif italic">{pillar.title}</h3>
                <p className="text-sm text-foreground/50 leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center py-48 border-t border-white/5">
            <h2 className="text-6xl font-serif italic mb-12">Are you ready to see the ghost?</h2>
            <div className="flex justify-center gap-8">
              <button className="px-12 py-5 bg-foreground text-background font-bold tracking-[0.4em] text-[10px] uppercase hover:bg-primary transition-all">
                INITIATE PROTOCOL
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-8 md:px-32 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xl font-serif">MERCAVELLE</div>
        <p className="text-[10px] tracking-[0.3em] text-foreground/20 uppercase font-medium">
          © 2024 MERCAVELLE LTD. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
}
