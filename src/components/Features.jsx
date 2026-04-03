import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function Features() {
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
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) observer.observe(sectionRef.current);
    
    return () => observer.disconnect();
  }, []);

  const revealClass = isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12";

  const mainFeatures = [
    { title: "Universal CLI", desc: "Command your entire infrastructure from a single, intuitive terminal interface. Zero-config deployment at your fingertips." },
    { title: "Toxic Real-time", desc: "Sub-millisecond telemetry visualization. Monitor health metrics and performance bottlenecks before they impact production." },
    { title: "Shield Protocol", desc: "Enterprise-grade security defaults. Automatic TLS, encrypted secrets management, and granular RBAC built-in." }
  ];

  const subFeatures = [
    { title: "Multi-Cloud Orchestration", desc: "Deploy across AWS, GCP, and Azure with a single configuration file. Our engine abstracts the complexity." },
    { title: "Edge Deployment", desc: "Global presence in 140+ POPs" },
    { title: "Auto-Scale", desc: "Zero config scaling" },
    { title: "Snapshots", desc: "Instant point-in-time recovery" }
  ];

  return (
    <section className="py-32 px-8 bg-surface-container-lowest" ref={sectionRef}>
      <div className="max-w-6xl mx-auto space-y-24">
        
        <div className={`text-center max-w-3xl mx-auto space-y-6 transform transition-all duration-1000 ease-out ${revealClass}`} style={{ transitionDelay: '100ms' }}>
          <h2 className="text-4xl md:text-5xl font-heading text-inverse-surface">Telemetry & Command</h2>
          <p className="text-lg font-body text-inverse-surface/70">
            Every feature is machined for technical excellence, removing the friction between your code and your users.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {mainFeatures.map((f, i) => (
            <div 
              key={i} 
              className={`bg-surface-container p-10 space-y-6 transform transition-all duration-1000 ease-out ${revealClass}`}
              style={{ transitionDelay: `${(i + 2) * 150}ms` }}
            >
              <div className="w-12 h-12 bg-background flex items-center justify-center text-primary font-heading text-xl">
                0{i+1}
              </div>
              <div>
                <h3 className="text-2xl font-heading text-inverse-surface mb-3">{f.title}</h3>
                <p className="font-body text-inverse-surface/70 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div 
          className={`w-full h-[400px] border-l-2 border-primary relative transform transition-all duration-1000 ease-out ${revealClass} shadow-[0_0_40px_rgba(0,0,0,0.5)]`}
          style={{ transitionDelay: '600ms' }}
        >
          <div className="absolute top-6 left-6 z-[1000] pointer-events-none max-w-sm">
            <h3 className="text-2xl font-heading text-inverse-surface mb-2 drop-shadow-md">Spatial Precision</h3>
            <p className="font-body text-sm text-inverse-surface/90 bg-background/80 backdrop-blur border-l-2 border-primary p-3 shadow-lg">
              Monitor global edge networks in absolutely real-time. Sub-millisecond latency tracking across 140+ presence points.
            </p>
          </div>
          
          <MapContainer center={[20, 0]} zoom={2} scrollWheelZoom={false} className="w-full h-full bg-background" zoomControl={false}>
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; CARTO'
            />
          </MapContainer>
        </div>

        <div 
          className={`grid xl:grid-cols-4 md:grid-cols-2 gap-6 transform transition-all duration-1000 ease-out ${revealClass}`}
          style={{ transitionDelay: '800ms' }}
        >
          {subFeatures.map((f, i) => (
            <div key={i} className="bg-background p-8 hover:bg-surface-container transition-colors">
              <h4 className="font-label text-sm text-primary uppercase tracking-widest mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-tertiary"></span> {f.title}
              </h4>
              <p className="font-body text-sm text-inverse-surface/60">{f.desc}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
