"use client";

import { motion } from "framer-motion";
import { Send, ArrowRight, User, Mail, MessageSquare, Briefcase, Globe } from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { useState } from "react";

export default function EnquirePage() {
  const [step, setStep] = useState(1);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <Sidebar />

      <main className="md:pl-16 pt-32 min-h-screen flex flex-col md:flex-row">
        {/* Background Decorative Element */}
        <div className="fixed top-0 right-0 w-1/3 h-full z-0 opacity-20 pointer-events-none">
          <Image
            src="/enquiry.png"
            alt="Decorative Sculpture"
            fill
            className="object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background" />
        </div>

        <motion.div 
          className="relative z-10 flex-1 px-8 md:px-24 py-12 flex flex-col justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={itemVariants} className="text-primary text-[10px] tracking-[0.5em] font-bold uppercase mb-4">
            Phase 0{step} / 03
          </motion.span>
          <motion.h1 variants={itemVariants} className="text-5xl md:text-8xl font-serif italic mb-12 tracking-tighter">
            Initiate the <br />
            <span className="not-italic font-sans font-black text-primary">PROTOCOL</span>
          </motion.h1>

          <form className="max-w-xl space-y-16">
            {step === 1 && (
              <motion.div variants={itemVariants} className="space-y-12">
                <div className="space-y-6">
                  <h3 className="text-xl tracking-widest font-medium uppercase italic flex items-center gap-4">
                    <User size={20} className="text-primary/40" strokeWidth={1} />
                    01. The Identity
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="group border-b border-white/10 focus-within:border-primary transition-colors pb-2">
                      <span className="text-[10px] text-foreground/30 uppercase block mb-1">Legal Name</span>
                      <input type="text" className="bg-transparent border-none outline-none w-full text-lg py-1 font-serif italic" placeholder="Giovanni Rossi" />
                    </div>
                    <div className="group border-b border-white/10 focus-within:border-primary transition-colors pb-2">
                      <span className="text-[10px] text-foreground/30 uppercase block mb-1">Digital Address</span>
                      <input type="email" className="bg-transparent border-none outline-none w-full text-lg py-1 font-serif italic" placeholder="comms@void.io" />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl tracking-widest font-medium uppercase italic flex items-center gap-4">
                    <Globe size={20} className="text-primary/40" strokeWidth={1} />
                    02. The Origin
                  </h3>
                  <div className="group border-b border-white/10 focus-within:border-primary transition-colors pb-2">
                    <span className="text-[10px] text-foreground/30 uppercase block mb-1">Location / Timezone</span>
                    <input type="text" className="bg-transparent border-none outline-none w-full text-lg py-1 font-serif italic" placeholder="Milan, Italy (GMT+1)" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div variants={itemVariants} className="space-y-12">
                 <div className="space-y-6">
                  <h3 className="text-xl tracking-widest font-medium uppercase italic flex items-center gap-4">
                    <Briefcase size={20} className="text-primary/40" strokeWidth={1} />
                    03. The Mission
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {["Residential", "Exhibition", "Commercial", "Digital"].map((cat) => (
                      <button key={cat} type="button" className="py-4 border border-white/10 text-[10px] tracking-widest uppercase hover:border-primary hover:text-primary transition-all font-bold">
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-6">
                  <h3 className="text-xl tracking-widest font-medium uppercase italic flex items-center gap-4">
                    <MessageSquare size={20} className="text-primary/40" strokeWidth={1} />
                    04. The Vision
                  </h3>
                  <div className="group border-b border-white/10 focus-within:border-primary transition-colors pb-2">
                    <span className="text-[10px] text-foreground/30 uppercase block mb-1">Project Brief</span>
                    <textarea className="bg-transparent border-none outline-none w-full text-lg py-1 font-serif italic h-32 resize-none" placeholder="Describe the unseen ghost..." />
                  </div>
                </div>
              </motion.div>
            )}

            <div className="flex gap-4 pt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-8 py-4 border border-white/10 text-[10px] tracking-widest font-bold hover:bg-white/5 transition-all uppercase"
                >
                  Back
                </button>
              )}
              {step < 2 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="flex-1 py-4 bg-foreground text-background font-bold tracking-[0.4em] text-[10px] flex items-center justify-center gap-4 hover:bg-primary transition-all group uppercase"
                >
                  PROCEED
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex-1 py-4 bg-primary text-background font-bold tracking-[0.4em] text-[10px] flex items-center justify-center gap-4 hover:bg-white transition-all group uppercase"
                >
                  TRANSMIT ENQUIRY
                  <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              )}
            </div>
          </form>
        </motion.div>

        {/* Info Column */}
        <div className="relative z-10 w-full md:w-80 bg-muted/20 backdrop-blur-3xl px-8 py-24 border-l border-white/5 flex flex-col gap-12">
          <div>
            <h4 className="text-[10px] tracking-widest text-primary font-bold uppercase mb-4 underline">Protocol Status</h4>
            <p className="text-xs text-foreground/40 leading-relaxed uppercase font-medium">
              We are currently accepting new architectural challenges for the upcoming quarters. Response time: <span className="text-foreground">48 Hours</span>.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] tracking-widest text-primary font-bold uppercase mb-4 underline">Direct Link</h4>
            <p className="text-xs text-foreground/40 font-medium tracking-wider">
              HELLO@MERCAVELLE.GHOST
              <br />
              +44 20 7946 0958
            </p>
          </div>

          <div className="mt-auto">
            <div className="text-[10px] tracking-[0.3em] font-medium text-foreground/20 uppercase rotate-180 [writing-mode:vertical-lr] mb-8">
              STRICTLY CONFIDENTIAL
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
