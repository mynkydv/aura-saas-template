import React from 'react';

export default function HeroComponent() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans antialiased relative overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-indigo-600/20 to-transparent blur-[120px] pointer-events-none" />

      {/* 1. Sticky Navigation Bar */}
      <nav className="sticky top-0 z-50 max-w-7xl mx-auto px-6 h-16 flex items-center justify-between border-b border-neutral-900 backdrop-blur-xl bg-[#0A0A0A]/70">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-indigo-500 flex items-center justify-center font-bold text-sm text-black">A</div>
          <span className="font-semibold tracking-tight text-lg">Aura AI</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm text-neutral-400">
          <a href="#features" className="hover:text-white transition-colors duration-200">Features</a>          
          <a href="#testimonials" className="hover:text-white transition-colors duration-200">Testimonials</a>
          <a href="#pricing" className="hover:text-white transition-colors duration-200">Pricing</a>
        </div>

        <button className="bg-white text-black hover:bg-neutral-200 transition-colors duration-200 px-4 py-1.5 rounded-full text-sm font-medium tracking-tight shadow-sm">
          Get Started
        </button>
      </nav>

      {/* 2. Hero Section */}
      <main className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center flex flex-col items-center relative z-10">
        
        {/* Animated Capsule Tag */}
        <div className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-full px-3.5 py-1 text-xs text-indigo-400 font-medium tracking-wide mb-6 shadow-inner">
          <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Introducing Aura 2.0
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-[1.1] bg-gradient-to-b from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent">
          The intelligent layer for team calendars.
        </h1>

        {/* Sub-headline */}
        <p className="mt-6 text-base sm:text-lg text-neutral-400 max-w-2xl leading-relaxed">
          Aura automatically syncs with your ecosystem, predicts availability, and completely eliminates the back-and-forth scheduling nightmare.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 transition-all duration-200 text-white font-medium px-8 py-3 rounded-xl shadow-lg shadow-indigo-600/20 text-sm tracking-tight">
            Try Aura Free — It's Fast
          </button>
          <button className="w-full sm:w-auto bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 font-medium px-6 py-3 rounded-xl text-sm transition-colors duration-200">
            Book a Demo
          </button>
        </div>

        {/* 3. Interactive App Preview Mockup Box */}
        <div className="mt-16 w-full rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 backdrop-blur-sm shadow-2xl relative group">
          <div className="w-full h-64 sm:h-96 rounded-xl border border-neutral-800/80 bg-[#0E0E0E] flex flex-col overflow-hidden">
            {/* Browser Top Bar */}
            <div className="h-10 border-b border-neutral-900 bg-neutral-900/50 flex items-center px-4 gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <div className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <div className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
            </div>
            
            {/* Workspace Placeholder */}
            <div className="flex-1 p-6 flex flex-col justify-center items-center text-neutral-600 border-dashed border-2 border-neutral-900 m-4 rounded-lg">
              <p className="text-xs uppercase tracking-widest font-mono text-neutral-500">Interactive Dashboard Showcase</p>
              <p className="text-sm mt-1 text-neutral-600">Next.js + Tailwind Portfolio Layout</p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
