import React from 'react';

export default function Contact() {
  return (
    <section className="py-32 px-8 flex items-center justify-center relative overflow-hidden bg-background">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 right-0 w-3/4 h-1/2 bg-primary/5 blur-[120px] rounded-tl-full pointer-events-none"></div>

      <div className="relative z-10 max-w-xl w-full bg-surface-container p-12 space-y-10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-heading text-inverse-surface">Protocol Initiation</h2>
          <p className="font-body text-inverse-surface/60">Secure channel to launchpad engineering operations.</p>
        </div>

        <form className="space-y-8" onSubmit={e => e.preventDefault()}>
          <div className="space-y-3">
            <label className="font-label text-xs uppercase tracking-[0.1em] text-primary">Operative ID (Email)</label>
            <input 
              type="email" 
              className="w-full bg-surface-container-highest text-inverse-surface p-4 outline-none border-l-[3px] border-transparent focus:border-primary transition-colors font-body placeholder-inverse-surface/30"
              placeholder="sysadmin@void.net"
            />
          </div>
          
          <div className="space-y-3">
            <label className="font-label text-xs uppercase tracking-[0.1em] text-primary">Transmission Payload</label>
            <textarea 
              rows="5" 
              className="w-full bg-surface-container-highest text-inverse-surface p-4 outline-none border-l-[3px] border-transparent focus:border-primary transition-colors font-body resize-none placeholder-inverse-surface/30"
              placeholder="Enter cryptographic payload..."
            ></textarea>
          </div>

          <button className="w-full py-4 mt-4 bg-gradient-to-r from-primary to-primary-container text-[#00363d] font-heading font-medium tracking-wide shadow-[0_0_40px_rgba(0,218,243,0.8)] hover:shadow-[0_0_80px_rgba(0,218,243,1),0_0_120px_rgba(0,218,243,0.5)] transition-all duration-500 hover:-translate-y-1">
            Transmit Signal
          </button>
        </form>
      </div>
    </section>
  );
}
