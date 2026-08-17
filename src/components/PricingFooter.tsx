import React from 'react';

export default function PricingFooterComponent() {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-16 pb-24 px-6 border-t border-neutral-900 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* --- PRICING SECTION --- */}
        <div id="pricing" className="max-w-md mx-auto text-center mb-24">
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/20 p-8 backdrop-blur-sm relative group hover:border-neutral-700/60 transition-all duration-300">
            {/* Subtle glow highlight on card */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
            
            <span className="bg-indigo-500/10 text-indigo-400 text-xs font-semibold px-3 py-1 rounded-full border border-indigo-500/20 uppercase tracking-wider">
              Pro Growth Plan
            </span>
            
            <div className="mt-6 flex items-baseline justify-center gap-1">
              <span className="text-5xl font-extrabold tracking-tight">$19</span>
              <span className="text-sm font-medium text-neutral-400">/ user / mo</span>
            </div>
            
            <p className="mt-4 text-xs text-neutral-400">
              Perfect for scaling hybrid product development teams and agencies.
            </p>

            <ul className="mt-8 space-y-3.5 text-left text-xs text-neutral-300 border-t border-neutral-900 pt-6">
              <li className="flex items-center gap-2.5">
                <span className="text-indigo-400 font-bold">✓</span> Unlimited dynamic scheduling links
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-indigo-400 font-bold">✓</span> Advanced AI buffer routing architecture
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-indigo-400 font-bold">✓</span> Custom white-label client branding
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-indigo-400 font-bold">✓</span> Priority 24/7 localized Slack support
              </li>
            </ul>

            <button className="w-full mt-8 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] transition-all duration-200 text-white font-medium py-3 rounded-xl text-sm tracking-tight shadow-md shadow-indigo-600/10">
              Upgrade to Pro
            </button>
          </div>
        </div>

        {/* --- CREDENTIAL FOOTER (YOUR SECRET WEAPON) --- */}
        <div className="border-t border-neutral-900 pt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 text-xs text-neutral-500">
          
          <div>
            <div className="flex items-center gap-2 text-neutral-400 font-semibold mb-1">
              <div className="h-4 w-4 rounded bg-indigo-500 flex items-center justify-center text-[10px] text-black font-bold">A</div>
              Aura AI Template
            </div>
            <p className="max-w-xs leading-relaxed">A pre-optimized SaaS conversion funnel landing page engineered for peak digital metrics.</p>
          </div>

          {/* Technical Spec Box */}
          <div className="bg-neutral-950/80 border border-neutral-900 rounded-xl p-4 font-mono text-[11px] leading-relaxed w-full md:w-auto">
            <span className="text-indigo-400 font-bold block mb-1.5">⚡ SYSTEM PERFORMANCE MATRIX</span>
            <div><span className="text-neutral-400">Core Engine:</span> Next.js 15 (App Router) + Tailwind CSS v4</div>
            <div><span className="text-neutral-400">Layout Optimization:</span> 100% Fluid Mobile Breakpoints</div>
            <div><span className="text-neutral-400">PageSpeed Score:</span> 100/100 Mobile Efficiency</div>
            <div><span className="text-neutral-400">Development Type:</span> Fully Componentized Production Build</div>
          </div>

        </div>

      </div>
    </footer>
  );
}
