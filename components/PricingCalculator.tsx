"use client";
import { useState } from "react";
import { Check } from "lucide-react";

export default function PricingCalculator() {
  const [tokens, setTokens] = useState(1); // Default 1 million tokens

  // Logic: $2 per million tokens
  const cost = (tokens * 2).toFixed(2);

  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Transparent Usage Pricing</h2>
          <p className="text-slate-400">Pay only for what you use. No hidden fees.</p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl backdrop-blur-sm relative overflow-hidden">
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left: Slider Controls */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-4">
                Monthly Token Usage
              </label>
              <div className="text-5xl font-bold text-white mb-8 tracking-tight">
                {tokens} <span className="text-lg text-slate-500 font-normal">Million Tokens</span>
              </div>
              
              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={tokens}
                onChange={(e) => setTokens(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 transition-all"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                <span>1M</span>
                <span>100M</span>
              </div>
            </div>

            {/* Right: Cost Card */}
            <div className="bg-slate-950 rounded-xl p-6 border border-slate-800/60 shadow-inner">
              <div className="flex justify-between items-end mb-4 border-b border-slate-800 pb-4">
                <span className="text-slate-400 font-medium">Estimated Cost</span>
                <span className="text-3xl font-bold text-white">${cost}<span className="text-sm text-slate-500 font-normal">/mo</span></span>
              </div>
              
              <ul className="space-y-3 text-sm text-slate-300 mb-6">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-400" /> All AI Models Included</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-400" /> 99.99% Uptime SLA</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-400" /> 24/7 Developer Support</li>
              </ul>

              <button className="w-full bg-white text-slate-950 py-3 rounded-lg font-bold hover:bg-slate-200 transition-all shadow-lg shadow-purple-500/10">
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}