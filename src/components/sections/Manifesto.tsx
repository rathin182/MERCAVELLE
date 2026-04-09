"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Manifesto() {
  return (
    <section className="relative py-48 px-16 md:px-32 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/manifesto.png"
          alt="Ghostly Smoke"
          fill
          className="object-cover opacity-30 grayscale"
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      <div className="relative z-10 max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        >
          <span className="text-primary text-[10px] tracking-widest font-bold uppercase mb-8 block">INTRODUCTION</span>
          <h2 className="text-7xl md:text-9xl font-serif italic mb-8 -ml-12 md:-ml-24">
            The Soul of <br />
            <span className="pl-24">The Ghost</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <p className="text-xl md:text-2xl text-foreground/80 font-serif italic leading-relaxed">
            "Luxury is the absence of everything that is not essential. It is the surgical removal of the unnecessary until only the soul remains."
          </p>
          
          <p className="text-sm text-foreground/50 leading-relaxed">
            At Mercavelle, we don't build brands. We excavate them. We believe every entity possesses an inherent architectural ghost—a structural truth that has been buried under the noise of modern excess.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
