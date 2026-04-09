"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center px-16 md:px-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Architectural Backdrop"
          fill
          className="object-cover opacity-60 grayscale"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-primary text-xs tracking-[0.4em] font-medium uppercase mb-6 block">
            Commercial Transformation
          </span>
          <h1 className="text-6xl md:text-8xl font-serif italic leading-tight mb-8">
            Elevate Your <br />
            <span className="pl-12 md:pl-24">Commercial Aura</span>
          </h1>
          
          <div className="flex items-start gap-12 mt-12">
            <p className="text-sm text-foreground/50 max-w-sm leading-relaxed">
              The intersection of architectural precision and digital ghosting. 
              We build foundations for the world's most silent brands.
            </p>
            
            <button className="px-10 py-4 bg-foreground/10 backdrop-blur-md border border-white/20 text-[10px] tracking-[0.2em] font-bold hover:bg-foreground hover:text-background transition-all uppercase">
              START THE PROTOCOL
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute left-16 top-1/2 -translate-y-1/2 h-48 w-px bg-white/10 hidden md:block" />
    </section>
  );
}
