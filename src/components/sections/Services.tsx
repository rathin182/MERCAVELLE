"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Laptop, Cpu } from "lucide-react";

const services = [
  {
    title: "E-Commerce Mastery",
    description: "Precision-engineered strategies for Amazon and Plated. We translate brand soul into algorithmic supremacy.",
    icon: ShoppingBag,
    items: ["Listing Optimization", "High-Velocity SEO", "Ad-Spend Guidance"],
  },
  {
    title: "Creative Excellence",
    description: "Art direction and visual assets that lend health into static concepts. We material-design the digital experience.",
    icon: Laptop,
    cta: "VIEW ALL",
  },
  {
    title: "Digital Craftsmanship",
    description: "Bespoke high-performance websites that serve as the silent architecture of your digital empire. Zero frameworks, zero bloat, pure code.",
    icon: Cpu,
    image: "/features-1.png", // Reusing for aesthetic
  },
];

export function Services() {
  return (
    <section className="py-32 px-16 md:px-32 bg-muted/30">
      <div className="text-center mb-24">
        <span className="text-primary text-[10px] tracking-widest font-bold uppercase mb-4 block">E-Commerce Execution</span>
        <h2 className="text-6xl md:text-8xl font-serif italic text-foreground/10 tracking-tighter">The Art of Scale</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-white/5 border border-white/5">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-background p-12 flex flex-col group hover:bg-accent/20 transition-colors"
          >
            <service.icon className="text-primary mb-8 opacity-40 group-hover:opacity-100 transition-opacity" size={32} strokeWidth={1} />
            
            <h3 className="text-3xl font-serif italic mb-6">{service.title}</h3>
            <p className="text-sm text-foreground/50 leading-relaxed mb-8">
              {service.description}
            </p>

            {service.items && (
              <ul className="space-y-3 mb-8">
                {service.items.map((item) => (
                  <li key={item} className="text-[10px] tracking-widest text-primary font-bold flex items-center gap-3">
                    <span className="w-1 h-1 bg-primary rounded-full" />
                    {item.toUpperCase()}
                  </li>
                ))}
              </ul>
            )}

            {service.cta && (
              <button className="mt-auto text-[10px] tracking-widest font-bold text-foreground/40 hover:text-primary transition-colors text-left uppercase">
                {service.cta} —→
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
