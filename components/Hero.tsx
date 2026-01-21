"use client";
import { motion, Variants } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import Typewriter from "./Typewriter";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0, 
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 pt-32 pb-32 text-white">
      {/* Background Gradient Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-md text-sm text-purple-300 mb-8">
              ✨ The Unified AI Interface for Developers
            </span>
          </motion.div>
          
          {/* Main Headline - STATIC NAME */}
          <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
             <span className="bg-linear-to-r from-white via-slate-200 to-slate-400 text-transparent bg-clip-text">
                Kidjig Platform
             </span>
          </motion.h1>

          {/* Sub Headline - ANIMATED WORK */}
          <motion.div variants={itemVariants} className="text-2xl md:text-4xl font-semibold text-slate-300 mb-8 h-12">
            Build <Typewriter /> faster.
          </motion.div>
          
          {/* Description Text */}
          <motion.p variants={itemVariants} className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Access leading LLMs, OCR, and Image Generation models through a single, 
            powerful API. Stop managing multiple keys and focus on shipping.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-slate-950 px-8 py-3 rounded-lg font-bold hover:bg-slate-200 transition-all flex items-center gap-2 shadow-lg shadow-purple-500/20"
            >
              Start Building <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-lg font-semibold border border-slate-700 text-slate-300 hover:bg-slate-900/50 hover:border-slate-600 transition-all flex items-center gap-2 backdrop-blur-sm"
            >
              <Terminal className="w-4 h-4" /> Read the Docs
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}