import { experienceTimeline } from '../data/portfolioData';
import { Calendar, CheckCircle2, Milestone } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/50">
            Career Trajectory
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
            ~6 Years of Professional Web Development
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central bar */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-600 -translate-x-1/2" />

          <div className="space-y-12">
            {experienceTimeline.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.organization}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Badge */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#07090e] border-2 border-cyan-400 flex items-center justify-center text-cyan-400 z-10">
                    <Milestone className="w-4 h-4" />
                  </div>

                  {/* Spacer for desktop alignment */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Content Box */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-10' : 'sm:pl-10'}`}>
                    <div className="glass-panel glass-panel-hover rounded-2xl p-6">
                      <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.period}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white">{item.role}</h3>
                      <h4 className="text-sm font-medium text-purple-400 mb-3">{item.organization}</h4>
                      <p className="text-slate-300 text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>
                      <ul className="space-y-2">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}