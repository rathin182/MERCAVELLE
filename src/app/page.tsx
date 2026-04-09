import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Services } from "@/components/sections/Services";
import { Manifesto } from "@/components/sections/Manifesto";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <Sidebar />
      
      <main className="md:pl-16">
        <Hero />
        <Features />
        <Services />
        <Manifesto />
        <Contact />
        
        <footer className="py-12 px-16 md:px-32 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-serif">MERCAVELLE</div>
          <p className="text-[10px] tracking-[0.3em] text-foreground/20 uppercase font-medium">
            © 2024 MERCAVELLE LTD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] tracking-widest text-foreground/40 font-bold uppercase">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Protocol</a>
            <a href="#" className="hover:text-primary transition-colors">Cookies</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

