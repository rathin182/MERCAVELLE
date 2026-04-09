"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

export function Contact() {
  return (
    <section className="py-32 px-16 md:px-32 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
        <div>
          <span className="text-primary text-[10px] tracking-widest font-bold uppercase mb-8 block">INITIATION PROTOCOL</span>
          <h2 className="text-6xl md:text-8xl font-serif italic mb-12">
            The <span className="text-primary not-italic font-sans font-black">ENQUIRY</span>
          </h2>
          <p className="text-foreground/50 max-w-sm mb-12">
            Accessing the architectural ghost requires intent. Define your vision, and we shall provide the structure.
          </p>
        </div>

        <div className="space-y-24">
          <div className="space-y-12">
            <div className="flex gap-8 items-start">
              <span className="text-4xl font-serif italic text-foreground/20">01.</span>
              <div className="flex-1 space-y-4">
                <h4 className="text-xl tracking-widest font-medium uppercase italic">The Contact</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="border-b border-white/10 pb-2">
                    <span className="text-[10px] text-foreground/30 uppercase block mb-2">Legal Name</span>
                    <input type="text" className="bg-transparent border-none outline-none w-full text-sm py-1" placeholder="GIOVANNI ROSSI" />
                  </div>
                  <div className="border-b border-white/10 pb-2">
                    <span className="text-[10px] text-foreground/30 uppercase block mb-2">Digital Address</span>
                    <input type="email" className="bg-transparent border-none outline-none w-full text-sm py-1" placeholder="COMMUNICATIONS@VOID.IO" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <span className="text-4xl font-serif italic text-foreground/20">02.</span>
              <div className="flex-1 space-y-4">
                <h4 className="text-xl tracking-widest font-medium uppercase italic">The Vision</h4>
                <div className="border-b border-white/10 pb-2">
                  <span className="text-[10px] text-foreground/30 uppercase block mb-2">Project Brief</span>
                  <textarea className="bg-transparent border-none outline-none w-full text-sm py-1 resize-none h-24" placeholder="DESCRIBE THE UNSEEN..." />
                </div>
              </div>
            </div>
          </div>

          <button className="w-full py-6 bg-foreground text-background font-bold tracking-[0.4em] text-[10px] flex items-center justify-center gap-4 hover:bg-primary transition-all group uppercase">
            TRANSMIT INQUIRY
            <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          
          <p className="text-[8px] text-foreground/20 tracking-widest uppercase text-center">
            * Submission constitutes acceptance of the Mercavelle Ghost Protocol.
          </p>
        </div>
      </div>
    </section>
  );
}
