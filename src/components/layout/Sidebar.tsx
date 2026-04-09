"use client";

import { Folder, Share2, Library, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const sidebarIcons = [
  { icon: Folder, label: "Projects" },
  { icon: Share2, label: "Share" },
  { icon: Library, label: "Archive" },
  { icon: MapPin, label: "Location" },
];

export function Sidebar() {
  return (
    // <aside className="fixed left-0 top-0 h-full w-16 z-40 border-r border-white/5 flex flex-col items-center py-24 gap-12 bg-background hidden md:flex">
    //   {sidebarIcons.map((item, index) => (
    //     <motion.div
    //       key={index}
    //       whileHover={{ scale: 1.1, color: "#00ff00" }}
    //       className="text-foreground/40 cursor-pointer transition-colors"
    //     >
    //       <item.icon size={20} strokeWidth={1.5} />
    //     </motion.div>
    //   ))}
      
    //   <div className="mt-auto pb-12">
    //     <div className="rotate-180 [writing-mode:vertical-lr] text-[10px] tracking-[0.3em] font-medium text-foreground/20 uppercase">
    //       PROTOCOL — 2024
    //     </div>
    //   </div>
    // </aside>

    <></>
  );
}
