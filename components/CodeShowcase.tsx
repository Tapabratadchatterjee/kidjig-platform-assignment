"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

const codeSnippet = `import { Kidjig } from '@kidjig/sdk';

const client = new Kidjig({
  apiKey: process.env.KIDJIG_API_KEY,
});

async function generate() {
  const response = await client.chat.completions.create({
    model: 'gpt-4-turbo',
    messages: [{ role: 'user', content: 'Hello world!' }],
  });

  console.log(response.choices[0].message);
}

generate();`;

export default function CodeShowcase() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="bg-slate-950 py-24 px-4 overflow-hidden">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Side: Text */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Integrate in <span className="text-purple-400">seconds</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Our SDK handles the complexity. Whether you need streaming, 
            function calling, or embeddings—it's just a few lines of code.
          </p>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold">1</div>
              <div className="text-left">
                <div className="text-white font-semibold">Install SDK</div>
                <code className="text-sm text-slate-500">npm install @kidjig/sdk</code>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">2</div>
              <div className="text-left">
                <div className="text-white font-semibold">Get API Key</div>
                <div className="text-sm text-slate-500">Free tier available immediately</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Code Window */}
        <div className="flex-1 w-full max-w-lg relative group">
          {/* Glowing Backlight */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative rounded-xl bg-[#0d1117] border border-slate-800 shadow-2xl">
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="text-xs text-slate-500 font-mono">example.ts</div>
              <button 
                onClick={copyToClipboard}
                className="text-slate-500 hover:text-white transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Code Content */}
            <div className="p-4 overflow-x-auto">
              <pre className="font-mono text-sm leading-relaxed">
                <code className="block text-slate-300">
                  <span className="text-purple-400">import</span> {"{"} Kidjig {"}"} <span className="text-purple-400">from</span> <span className="text-green-400">'@kidjig/sdk'</span>;
                  {"\n\n"}
                  <span className="text-purple-400">const</span> client = <span className="text-purple-400">new</span> <span className="text-yellow-300">Kidjig</span>({"{"}
                  {"\n"}  apiKey: process.env.KIDJIG_API_KEY,
                  {"\n"});
                  {"\n\n"}
                  <span className="text-purple-400">async function</span> <span className="text-blue-400">generate</span>() {"{"}
                  {"\n"}  <span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> client.chat.completions.<span className="text-blue-400">create</span>({"{"}
                  {"\n"}    model: <span className="text-green-400">'gpt-4-turbo'</span>,
                  {"\n"}    messages: [{"{"} role: <span className="text-green-400">'user'</span>, content: <span className="text-green-400">'Hello!'</span> {"}"}],
                  {"\n"}  {"}"});
                  {"\n\n"}  console.<span className="text-blue-400">log</span>(response);
                  {"\n"}{"}"}
                </code>
              </pre>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}