"use client";
import { Cpu, Image as ImageIcon, MessageSquare, ScanText } from "lucide-react";
import { motion, Variants } from "framer-motion"; // <--- 1. Import Variants

const features = [
  {
    icon: <MessageSquare className="w-8 h-8 text-blue-400" />,
    title: "Unified Chat API",
    desc: "Switch between GPT-4, Claude, and Llama with one line of code.",
    span: "col-span-1 md:col-span-2",
    delay: 0
  },
  {
    icon: <ScanText className="w-8 h-8 text-green-400" />,
    title: "Advanced OCR",
    desc: "Extract text from complex documents instantly.",
    span: "col-span-1",
    delay: 0.1
  },
  {
    icon: <ImageIcon className="w-8 h-8 text-purple-400" />,
    title: "Image Generation",
    desc: "Create assets on the fly with Stable Diffusion & DALL-E.",
    span: "col-span-1",
    delay: 0.2
  },
  {
    icon: <Cpu className="w-8 h-8 text-amber-400" />,
    title: "AI Agents",
    desc: "Deploy autonomous agents that can plan and execute tasks.",
    span: "col-span-1 md:col-span-2",
    delay: 0.3
  },
];

const containerVariants: Variants = { // <--- 2. Add type annotation
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = { // <--- 3. Add type annotation
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export default function Features() {
  return (
    <section className="bg-slate-950 py-24 px-4 relative overflow-hidden">
       {/* Background decorative blob */}
       <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Everything you need to <span className="text-purple-400">ship AI</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A complete toolkit for the AI-native developer. Stop wrestling with different docs and start building.
          </p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {features.map((item, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`${item.span} group relative bg-slate-900/50 border border-slate-800 p-8 rounded-3xl hover:border-purple-500/30 hover:bg-slate-900/80 transition-all duration-300`}
            >
              {/* Inner Glow Effect on Hover (Updated for Tailwind v4) */}
              <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
              
              <div className="relative z-10">
                <div className="bg-slate-800/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-slate-800 transition-all duration-300 border border-slate-700/50">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 text-lg leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}