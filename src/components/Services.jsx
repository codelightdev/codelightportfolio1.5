import { servicesData } from '../data/portfolioData';
import { Code2, Database, Globe, Layers, Server, Zap } from 'lucide-react';

const ICON_MAP = {
  Code2,
  Layers,
  Globe,
  Database,
  Zap,
  Server,
};

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/50">
            What I Provide
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
            Specialized Development & Architectural Services
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Tailored engineering solutions delivered with high speed, scalability, and strict standards.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => {
            const IconComponent = ICON_MAP[service.icon] || Code2;
            return (
              <div
                key={service.title}
                className="glass-panel glass-panel-hover rounded-2xl p-8 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-cyan-400 transition-all">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center text-xs font-mono text-cyan-400 font-semibold gap-1">
                  <span>DEPLOYMENT READY</span>
                  <span>&rarr;</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}