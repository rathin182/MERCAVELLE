"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Features() {
  return (
    <section className="py-32 px-16 md:px-32 flex flex-col gap-48">
      {/* Strategic Foundation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-md"
        >
          <h2 className="text-4xl font-serif italic mb-12">Strategic Foundation</h2>
          
          <div className="space-y-16">
            <div>
              <span className="text-primary text-[10px] tracking-widest font-bold block mb-4">RE-ADAPTED</span>
              <h3 className="text-2xl font-serif mb-4 italic">Algorithmic Movement</h3>
              <p className="text-sm text-foreground/50 leading-relaxed">
                Custom a. poly-chair architectures that vanish into the background of your operation.
              </p>
            </div>
            
            <div>
              <span className="text-primary text-[10px] tracking-widest font-bold block mb-4">02 / LOGISTICS</span>
              <h3 className="text-2xl font-serif mb-4 italic">Spatial Deployment</h3>
              <p className="text-sm text-foreground/50 leading-relaxed">
                Mapping the commercial landscape with surgical precision and silence.
              </p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="relative aspect-square md:aspect-[4/5] overflow-hidden"
        >
          <Image
            src="/features-1.png"
            alt="Strategic Foundation"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>
      </div>

      {/* Creative Identity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="relative aspect-square md:aspect-[4/5] overflow-hidden order-2 md:order-1"
        >
          <Image
            src="/features-2.png"
            alt="Creative Identity"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-md ml-auto order-1 md:order-2"
        >
          <span className="text-primary text-[10px] tracking-widest font-bold block mb-4">VISUAL PROTOCOL</span>
          <h2 className="text-4xl font-serif italic mb-12">Creative Identity</h2>
          
          <p className="text-lg text-foreground/70 leading-relaxed mb-12 italic">
            We curate the visual ghosts that haunt the modern consumer. 
            High-contrast photography and cinematic video that whispers luxury.
          </p>

          <div className="grid grid-cols-2 gap-8 border-t border-white/5 pt-12">
            <div>
              <h4 className="text-3xl font-serif italic mb-1">8K</h4>
              <span className="text-[10px] tracking-widest text-foreground/30 uppercase font-bold">Resolution</span>
            </div>
            <div>
              <h4 className="text-3xl font-serif italic mb-1">35mm</h4>
              <span className="text-[10px] tracking-widest text-foreground/30 uppercase font-bold">Aesthetic</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
