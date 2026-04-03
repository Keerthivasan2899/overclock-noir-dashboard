import React, { useEffect, useRef, useState } from 'react';

export default function Pricing() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  const revealBase = "transform transition-all duration-1000 ease-out";
  const revealState = isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12";

  return (
    <section className="py-32 px-8 bg-background" ref={sectionRef}>
      <div className="max-w-6xl mx-auto space-y-16">
        <div className={`text-center space-y-4 ${revealBase} ${revealState}`}>
          <h2 className="text-4xl md:text-5xl font-heading text-inverse-surface">Compute Licensing</h2>
          <p className="font-body text-inverse-surface/70">Select the bandwidth parameters for your deployment.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Plan 1 */}
          <div className={`${revealBase} ${revealState} delay-100`}>
            <div className="bg-surface-container p-12 space-y-10 hover:bg-surface-container-high transition-colors h-full flex flex-col">
              <div>
                <h3 className="font-label text-sm text-primary uppercase tracking-widest mb-2">Instance // Alpha</h3>
                <div className="text-4xl font-heading text-inverse-surface">$29<span className="text-lg text-inverse-surface/50">/mo</span></div>
              </div>
              <ul className="space-y-4 font-body text-inverse-surface/80 flex-grow">
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> 10,000 requests/sec
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> 500GB SSD Storage
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> Community Support
                </li>
              </ul>
              <button className="w-full py-3 rounded bg-surface-container-highest text-inverse-surface hover:text-primary transition-colors font-heading tracking-wide mt-auto">
                Deploy Alpha
              </button>
            </div>
          </div>

          {/* Plan 2 - Highlighted */}
          <div className={`${revealBase} ${revealState} delay-300`}>
            <div className="bg-surface-container-highest p-12 space-y-10 relative shadow-[0_0_40px_rgba(0,218,243,0.05)] h-full flex flex-col">
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary px-3 py-1 text-[#00363d] font-label text-xs uppercase tracking-widest">
                Recommended Process
              </div>
              <div>
                <h3 className="font-label text-sm text-primary uppercase tracking-widest mb-2">Instance // Omega</h3>
                <div className="text-4xl font-heading text-inverse-surface">$99<span className="text-lg text-inverse-surface/50">/mo</span></div>
              </div>
              <ul className="space-y-4 font-body text-inverse-surface/80 flex-grow">
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> Unlimited requests
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> 5TB NVMe Storage
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> Dedicated Terminal
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> Priority Node Access
                </li>
              </ul>
              <button className="w-full py-3 rounded bg-gradient-to-r from-primary to-primary-container text-[#00363d] shadow-[0_0_40px_rgba(0,218,243,0.8)] hover:shadow-[0_0_80px_rgba(0,218,243,1),0_0_120px_rgba(0,218,243,0.5)] transition-all duration-500 hover:-translate-y-1 font-heading tracking-wide font-medium mt-auto">
                Deploy Omega
              </button>
            </div>
          </div>

          {/* Plan 3 */}
          <div className={`${revealBase} ${revealState} delay-500`}>
            <div className="bg-surface-container p-12 space-y-10 hover:bg-surface-container-high transition-colors h-full flex flex-col">
              <div>
                <h3 className="font-label text-sm text-primary uppercase tracking-widest mb-2">Instance // Nexus</h3>
                <div className="text-4xl font-heading text-inverse-surface">Custom</div>
              </div>
              <ul className="space-y-4 font-body text-inverse-surface/80 flex-grow">
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> Custom Architecture
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> Bare Metal Access
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary">&gt;</span> Network Isolation
                </li>
              </ul>
              <button className="w-full py-3 rounded bg-surface-container-highest text-inverse-surface hover:text-primary transition-colors font-heading tracking-wide mt-auto">
                Contact Engineering
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
