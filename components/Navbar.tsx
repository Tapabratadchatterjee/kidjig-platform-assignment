"use client";
import { useState } from "react";
import { Sparkles, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-xl text-white">
          <div className="bg-purple-600 p-1.5 rounded-lg shadow-lg shadow-purple-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          Kidjig
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
          {['Products', 'Solutions', 'Docs', 'Pricing'].map((item) => (
            <a key={item} href="#" className="hover:text-white hover:text-purple-400 transition-colors">
              {item}
            </a>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-4">
          <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Log in</button>
          <button className="bg-white text-slate-950 px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-200 transition-colors">Sign Up</button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-300 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950 border-b border-slate-800 overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-4 text-center">
              {['Products', 'Solutions', 'Docs', 'Pricing'].map((item) => (
                <a key={item} href="#" className="block py-2 text-slate-400 hover:text-white font-medium">
                  {item}
                </a>
              ))}
              <div className="h-px bg-slate-800 my-2" />
              <button className="w-full text-slate-300 py-2 font-medium">Log in</button>
              <button className="w-full bg-white text-slate-950 py-3 rounded-lg font-bold">Sign Up</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}