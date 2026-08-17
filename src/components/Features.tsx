import React from 'react';

export default function FeaturesComponent() {
  return (
    <section id="features" className="bg-[#0A0A0A] text-white py-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
            Built for velocity. Engineered for scale.
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base">
            Everything your remote or hybrid team needs to protect deep-focus work blocks and align disparate calendars instantly.
          </p>
        </div>

        {/* 4-Card Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[220px]">
          
          {/* Card 1: Wide (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 md:row-span-1 rounded-2xl border border-neutral-900 bg-neutral-900/30 p-6 backdrop-blur-sm flex flex-col justify-between group hover:border-neutral-800 transition-colors duration-300">
            <div>
              <div className="text-indigo-400 font-medium text-xs uppercase tracking-wider mb-2">Optimization</div>
              <h3 className="text-lg font-semibold text-neutral-200">Smart Time-Zone Collapsing</h3>
              <p className="text-neutral-400 text-xs mt-1 max-w-md">Automatically merges global team availability graphs into a singular, unified timeline dashboard.</p>
            </div>
            <div className="h-10 mt-4 bg-[#0E0E0E] rounded-lg border border-neutral-800/60 flex items-center px-4 gap-4 text-[10px] font-mono text-neutral-500 overflow-hidden">
              <span className="text-indigo-400">LON 14:00</span>
              <span className="text-neutral-700">|</span>
              <span className="text-emerald-400">NYC 09:00</span>
              <span className="text-neutral-700">|</span>
              <span className="text-amber-400">BLR 18:30</span>
            </div>
          </div>

          {/* Card 2: Tall (Spans 1 column wide, 2 rows high) */}
          <div className="md:col-span-1 md:row-span-2 rounded-2xl border border-neutral-900 bg-neutral-900/30 p-6 backdrop-blur-sm flex flex-col justify-between group hover:border-neutral-800 transition-colors duration-300">
            <div>
              <div className="text-indigo-400 font-medium text-xs uppercase tracking-wider mb-2">Automated Funnels</div>
              <h3 className="text-lg font-semibold text-neutral-200">Instant Booking</h3>
              <p className="text-neutral-400 text-xs mt-1">Eliminate external scheduling apps. Generate native booking systems right inside your active workspace layouts.</p>
            </div>
            <div className="flex-1 flex items-center justify-center mt-6">
              <div className="w-full bg-[#0E0E0E] border border-neutral-800/80 rounded-xl p-3 text-center text-xs text-neutral-400 shadow-inner group-hover:scale-[1.02] transition-transform duration-300">
                <div className="font-medium text-neutral-200">Sync Completed</div>
                <div className="text-[10px] text-neutral-500 mt-0.5">Confirmed via Aura Link</div>
              </div>
            </div>
          </div>

          {/* Card 3: Square (Spans 1 column) */}
          <div className="md:col-span-1 md:row-span-1 rounded-2xl border border-neutral-900 bg-neutral-900/30 p-6 backdrop-blur-sm flex flex-col justify-between group hover:border-neutral-800 transition-colors duration-300">
            <div>
              <div className="text-indigo-400 font-medium text-xs uppercase tracking-wider mb-2">Integrations</div>
              <h3 className="text-lg font-semibold text-neutral-200">1-Click Eco Sync</h3>
              <p className="text-neutral-400 text-xs mt-1">Native pathways to Google, Outlook, and Apple architectures.</p>
            </div>
            <div className="flex gap-2 text-[10px] font-mono text-neutral-400">
              <span className="bg-neutral-900 px-2 py-1 rounded border border-neutral-800">CalDAV</span>
              <span className="bg-neutral-900 px-2 py-1 rounded border border-neutral-800">OAuth2</span>
            </div>
          </div>

          {/* Card 4: Wide (Spans 2 columns) */}
          <div className="md:col-span-2 md:row-span-1 rounded-2xl border border-neutral-900 bg-neutral-900/30 p-6 backdrop-blur-sm flex flex-col justify-between group hover:border-neutral-800 transition-colors duration-300">
            <div>
              <div className="text-indigo-400 font-medium text-xs uppercase tracking-wider mb-2">Core Engine</div>
              <h3 className="text-lg font-semibold text-neutral-200">AI Buffer Management</h3>
              <p className="text-neutral-400 text-xs mt-1 max-w-sm">Learns your peak mental capacity thresholds to automatically inject micro-recovery windows between client sync calls.</p>
            </div>
            <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden mt-4 border border-neutral-900">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full w-[78%]" />
            </div>
          </div>

        </div>
                {/* --- TESTIMONIALS SECTION --- */}
        <div id="testimonials" className="mt-32 pt-16 border-t border-neutral-900/60">
          
          {/* Sub Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-indigo-400 font-medium text-xs uppercase tracking-widest bg-indigo-500/5 px-3 py-1 rounded-full border border-indigo-500/10">
              Social Proof
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-4 text-neutral-200">
              Trusted by operators at scale.
            </h2>
          </div>

          {/* 3-Column Quote Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className="rounded-2xl border border-neutral-900 bg-neutral-950/40 p-6 flex flex-col justify-between backdrop-blur-sm">
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-normal">
                "Aura completely restructured how our product engineering pods sync. We eliminated roughly 4 hours of weekly standup deadlock overhead within the first 10 days of deployment."
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-neutral-900/80 pt-4">
                <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-[10px] text-white">
                  DB
                </div>
                <div>
                  <div className="text-xs font-semibold text-neutral-200">Devon Lane</div>
                  <div className="text-[10px] text-neutral-500 font-mono">VP of Product, Linear Inc</div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-neutral-900 bg-neutral-950/40 p-6 flex flex-col justify-between backdrop-blur-sm relative">
              {/* Highlight badge for center card */}
              <div className="absolute top-0 right-4 -translate-y-1/2 bg-indigo-500/10 text-indigo-400 text-[9px] font-mono tracking-wider px-2 py-0.5 rounded border border-indigo-500/20">
                RECOMMENDED
              </div>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-normal">
                "The time-zone collapsing matrix is pure wizardry. Managing sync schedules across London, Bengaluru, and New York used to be a logistical nightmare. Now it takes a single click."
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-neutral-900/80 pt-4">
                <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center font-bold text-[10px] text-white">
                  AM
                </div>
                <div>
                  <div className="text-xs font-semibold text-neutral-200">Arjun Mehta</div>
                  <div className="text-[10px] text-neutral-500 font-mono">Operations Lead, Calo Labs</div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-neutral-900 bg-neutral-950/40 p-6 flex flex-col justify-between backdrop-blur-sm">
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-normal">
                "As an agency handling over 30 active retainer clients, the AI buffer management rules saved our creative team from absolute burnout. Highly optimized architecture."
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-neutral-900/80 pt-4">
                <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center font-bold text-[10px] text-white">
                  SK
                </div>
                <div>
                  <div className="text-xs font-semibold text-neutral-200">Sarah K.</div>
                  <div className="text-[10px] text-neutral-500 font-mono">Managing Director, Studio-X</div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
