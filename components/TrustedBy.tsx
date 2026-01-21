"use client";
import { motion } from "framer-motion";
import { 
  Triangle, 
  Hexagon, 
  Box, 
  Circle, 
  Command, 
  Cpu 
} from "lucide-react";

const companies = [
  { 
    name: "Acme AI", 
    icon: <Triangle className="w-5 h-5 fill-current" />, 
    color: "text-cyan-500",
    hoverBorder: "group-hover:border-cyan-500/50"
  },
  { 
    name: "Quantum", 
    icon: <Hexagon className="w-5 h-5 fill-current" />, 
    color: "text-purple-500",
    hoverBorder: "group-hover:border-purple-500/50"
  },
  { 
    name: "EchoScale", 
    icon: <Circle className="w-5 h-5 fill-current" />, 
    color: "text-emerald-500",
    hoverBorder: "group-hover:border-emerald-500/50"
  },
  { 
    name: "Vertex", 
    icon: <Box className="w-5 h-5 fill-current" />, 
    color: "text-blue-500",
    hoverBorder: "group-hover:border-blue-500/50"
  },
  { 
    name: "Command", 
    icon: <Command className="w-5 h-5" />, 
    color: "text-orange-500",
    hoverBorder: "group-hover:border-orange-500/50"
  },
  { 
    name: "SysCore", 
    icon: <Cpu className="w-5 h-5" />, 
    color: "text-pink-500",
    hoverBorder: "group-hover:border-pink-500/50"
  },
];

// Duplicate list for infinite scroll
const logos = [...companies, ...companies, ...companies];

export default function TrustedBy() {
  return (
    <section className="py-24 bg-slate-950 overflow-hidden relative border-y border-white/5">
      {/* Background Spotlight Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 mb-12 text-center relative z-10">
        <p className="text-sm text-slate-500 font-medium tracking-widest uppercase">
          Trusted by engineering teams at
        </p>
      </div>

      {/* Gradient Masks */}
      <div className="absolute top-0 bottom-0 left-0 w-32 z-10 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-32 z-10 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none" />

      {/* Marquee Container */}
      <div className="flex relative z-0">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            duration: 50,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex gap-6 items-center whitespace-nowrap px-10"
        >
          {logos.map((company, index) => (
            <div
              key={index}
              className={`
                group relative flex items-center gap-3 px-6 py-3 
                bg-slate-900/40 border border-slate-800/60 rounded-xl backdrop-blur-sm
                transition-all duration-300 cursor-pointer
                ${company.color} hover:text-white hover:bg-slate-800/60 hover:-translate-y-1
                ${company.hoverBorder}
              `}
            >
              {/* Logo Icon */}
              <div className="transition-transform duration-300 group-hover:scale-110">
                {company.icon}
              </div>
              {/* Logo Name */}
              <span className="text-lg font-bold tracking-tight">{company.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}