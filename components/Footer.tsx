"use client";
import { Sparkles, Github, Twitter, Linkedin, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 pt-12 pb-8">
      <div className="container mx-auto px-4">
        
        {/* Main Grid: 2 Columns on Mobile, 4 Columns on Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          
          {/* 1. Brand Section (Full width on mobile, 1 col on desktop) */}
          <div className="col-span-2 md:col-span-1 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <div className="bg-purple-600 p-1.5 rounded-lg">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              Kidjig
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              The unified interface for modern AI engineering. Ship faster.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 2. Product Links (1 column) */}
          <div className="col-span-1">
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-purple-400 transition-colors">AI Agents</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">LLM API</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Image Gen</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* 3. Company Links (1 column) */}
          <div className="col-span-1">
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-purple-400 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* 4. Newsletter (Full width on mobile, 1 col on desktop) */}
          <div className="col-span-2 md:col-span-1 mt-4 md:mt-0">
            <h4 className="font-bold text-white mb-4 text-center md:text-left">Stay Updated</h4>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-slate-900 border border-slate-800 text-white px-4 py-2.5 rounded-lg text-sm w-full focus:outline-hidden focus:border-purple-500 transition-colors"
              />
              <button className="bg-purple-600 hover:bg-purple-500 text-white px-3 rounded-lg transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Stacked neatly on mobile */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 text-center">
          <p>© 2026 Kidjig Platform. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
