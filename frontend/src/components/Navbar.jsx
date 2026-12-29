import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Languages, Menu, X } from "lucide-react";

const links = [
  ["#detect", "Detector"],
  ["#how", "How it works"],
  ["#results", "Results"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const items = links.map(([href, label]) => (
    <a key={href} href={href} onClick={() => setOpen(false)}
       className="py-2 text-muted transition-colors hover:text-ink">
      {label}
    </a>
  ));

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#detect" className="flex items-center gap-2 text-xl font-extrabold">
          <Languages aria-hidden className="size-6 text-urdu" /> Zubaan
        </a>
        <div className="hidden gap-8 sm:flex">{items}</div>
        <button className="p-2 sm:hidden" onClick={() => setOpen(!open)}
                aria-expanded={open} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                      className="overflow-hidden sm:hidden">
            <div className="flex flex-col border-t border-line px-5 py-2">{items}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
