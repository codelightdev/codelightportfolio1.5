import { useState } from 'react';
import { skillsData } from '../data/portfolioData';
import { Database, Layout, Wrench } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <section id="skills" className="py-24 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/50">
            Technical Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
            Specialized Skills & Verified Competencies
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Honest breakdown of technologies I actively utilize in production software development.
          </p>
        </div>

        {/* Skill Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          
          {/* Frontend Card */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Layout className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Frontend Engineering</h3>
                <p className="text-xs text-slate-400">User interfaces & interactivity</p>
              </div>
            </div>
            <div className="space-y-4">
              {skillsData.frontend.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-slate-200">{skill.name}</span>
                    <span className="text-cyan-400">{skill.exp}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Card */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Backend & Databases</h3>
                <p className="text-xs text-slate-400">Data persistence & APIs</p>
              </div>
            </div>
            <div className="space-y-4">
              {skillsData.backend.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-slate-200">{skill.name}</span>
                    <span className="text-purple-400">{skill.exp}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Workflow Card */}
          <div className="glass-panel rounded-2xl p-6 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Tools & Operations</h3>
                <p className="text-xs text-slate-400">Toolchains & deployment</p>
              </div>
            </div>
            <div className="space-y-4">
              {skillsData.tools.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-slate-200">{skill.name}</span>
                    <span className="text-emerald-400">Proficient</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Capabilities Tag Cloud */}
        <div className="glass-panel rounded-2xl p-6">
          <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4 text-center">
            Broad Engineering Competencies
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {skillsData.coreCompetencies.map((comp) => (
              <span
                key={comp}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-slate-900 border border-slate-700/80 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-all cursor-default"
              >
                {comp}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}