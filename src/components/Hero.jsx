import React from 'react';

export default function Hero() {
  return (
    <section className="relative px-8 py-40 bg-gradient-to-b from-background to-surface-container-lowest overflow-hidden flex items-center justify-center min-h-[85vh]">
      {/* Background glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-surface-container border border-outline-variant/20">
          <span className="w-2 h-2 rounded-full bg-tertiary"></span>
          <span className="text-inverse-surface font-label text-xs tracking-[0.05em] uppercase">System Ready // v2.0 Live</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-heading text-inverse-surface leading-tight">
          Beyond a Dashboard. <br />
          <span className="text-primary">The Terminal Elite.</span>
        </h1>
        
        <p className="text-lg md:text-xl font-body text-inverse-surface/70 max-w-2xl mx-auto">
          High-performance digital cockpit for developers who demand speed, clarity, and technical sophistication. No decorative clutter, just surgical precision.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12">
          <button className="px-8 py-4 rounded bg-gradient-to-r from-primary to-primary-container text-[#00363d] font-heading font-medium tracking-wide border border-primary/20 hover:border-transparent shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_0_40px_rgba(0,218,243,0.8)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_0_80px_rgba(0,218,243,1),0_0_120px_rgba(0,218,243,0.5)] transition-all duration-500 hover:-translate-y-1 animate-pulse hover:animate-none">
            Initialize Workspace &rarr;
          </button>
          
          <button className="px-8 py-4 rounded bg-surface-container hover:bg-surface-container-high text-inverse-surface font-heading font-medium tracking-wide transition-colors">
            View Documentation
          </button>
        </div>
      </div>
    </section>
  );
}
