import React, { useState } from 'react';
import { Search, Target, PenTool, CheckCircle, ArrowRight, ClipboardCheck, Award } from 'lucide-react';
import { processTimeline } from '../data/portfolioData';

export default function ProcessSection() {
  const [activeStage, setActiveStage] = useState<'discover' | 'define' | 'develop' | 'deliver'>('discover');

  const icons = {
    discover: Search,
    define: Target,
    develop: PenTool,
    deliver: CheckCircle,
  };

  const currentStageData = processTimeline.find(item => item.phase === activeStage)!;

  return (
    <section id="process" className="py-20 md:py-32 bg-[#0a0a0a] border-y border-white/10 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-sm border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-mono text-blue-400">
            <Award className="h-3.5 w-3.5" />
            Methodology & Process
          </div>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-light tracking-tight text-white">
            The <span className="font-serif italic text-blue-400">Double Diamond</span> Framework in Action
          </h2>
          <p className="mt-4 text-white/60 leading-relaxed text-sm md:text-base">
            I believe great design is the outcome of a structured, continuous validation process. 
            I do not skip steps: I navigate from deep problem understanding to pixel-perfect visual execution.
          </p>
        </div>

        {/* Double Diamond Interactive Visualization */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Diamond Buttons */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {processTimeline.map((step) => {
              const IconComponent = icons[step.phase];
              const isSelected = activeStage === step.phase;
              return (
                <button
                  key={step.phase}
                  onClick={() => setActiveStage(step.phase)}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-white/5 border-blue-500/40 shadow-lg shadow-blue-500/5 translate-x-2'
                      : 'bg-[#0d0d0d]/40 hover:bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-sm transition-all ${
                      isSelected ? 'bg-blue-400 text-[#0a0a0a]' : 'bg-white/5 text-zinc-400'
                    }`}>
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className={`font-display font-medium text-base transition-colors ${
                        isSelected ? 'text-white' : 'text-zinc-400'
                      }`}>
                        {step.title}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Expanded Stage View Panel */}
          <div className="lg:col-span-7 bg-[#0d0d0d] p-8 md:p-10 rounded-2xl border border-white/10 relative overflow-hidden min-h-[460px] flex flex-col justify-between">
            <div>
              {/* Header inside Panel */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-white/40">
                    {activeStage === 'discover' || activeStage === 'define' ? 'Problem Space (Exploration Stage)' : 'Solution Space (Execution Stage)'}
                  </span>
                  <h3 className="font-display text-2xl font-light text-white mt-1">
                    {currentStageData.title}
                  </h3>
                </div>
                <div className="hidden sm:block font-mono text-7xl font-light text-white/5 select-none leading-none">
                  {activeStage === 'discover' && '01'}
                  {activeStage === 'define' && '02'}
                  {activeStage === 'develop' && '03'}
                  {activeStage === 'deliver' && '04'}
                </div>
              </div>

              <p className="mt-4 text-white/70 leading-relaxed text-sm md:text-base border-b border-white/10 pb-6">
                {currentStageData.description}
              </p>

              {/* Activities & Deliverables */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-white flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-blue-400" />
                    Core Activities
                  </h4>
                  <ul className="mt-3 space-y-2 text-white/60 text-xs md:text-sm">
                    {currentStageData.activities.map((activity, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-white flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-blue-400" />
                    Typical Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2 text-zinc-400 text-xs md:text-sm">
                    {currentStageData.deliverables.map((deliverable, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/20 mt-1.5 shrink-0" />
                        <span className="text-white/70 font-medium">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Quick Summary Statement */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-white/40">
              <span>Focus: {activeStage === 'discover' && 'Broad user research and technical immersion.'}
                    {activeStage === 'define' && 'Synthesis, insight modeling, and business alignment.'}
                    {activeStage === 'develop' && 'Pixel-perfect UI design, prototyping, and user testing.'}
                    {activeStage === 'deliver' && 'Quality assurance, metric monitoring, and developer handover.'}</span>
              <span className="font-mono text-white/50 uppercase font-semibold tracking-wider text-[9px]">Horizon Framework</span>
            </div>
          </div>
        </div>

        {/* Methodological Adaptation Grid */}
        <div className="mt-20 md:mt-32 pt-16 border-t border-white/10">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-[10px] tracking-widest uppercase text-blue-400 font-bold bg-blue-500/10 px-2.5 py-1 rounded-sm border border-blue-500/20 inline-block mb-3">
              Adaptable Frameworks
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-light text-white leading-tight">
              Tailoring Processes to <span className="font-serif italic text-blue-400">Project Dynamics</span>
            </h3>
            <p className="mt-3 text-white/60 text-xs md:text-sm leading-relaxed">
              Different projects demand different operational cadences. I adapt my design approach based on the specific speed, scale, and constraints of your business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 border border-white/10 bg-white/5 rounded-xl hover:bg-white/[0.08] hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">01 / EMPATHY & STRATEGY</span>
                <h4 className="font-display font-medium text-base text-white">Design Thinking</h4>
                <p className="text-white/50 text-xs mt-3 leading-relaxed">
                  Focusing on human-centered design through rigorous problem mapping, continuous experimentation, and validating user feedback to align project objectives with real needs.
                </p>
              </div>
              <div className="mt-6 font-mono text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded inline-block self-start">
                User-Centric Discovery
              </div>
            </div>

            <div className="p-6 border border-white/10 bg-white/5 rounded-xl hover:bg-white/[0.08] hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">02 / SPEED & VALIDATION</span>
                <h4 className="font-display font-medium text-base text-white">Design Sprints</h4>
                <p className="text-white/50 text-xs mt-3 leading-relaxed">
                  A structured 5-day cycle to map critical challenges, ideate solutions, build rapid interactive prototypes, and validate hypotheses with target users to minimize risk early.
                </p>
              </div>
              <div className="mt-6 font-mono text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded inline-block self-start">
                Rapid Risk Mitigation
              </div>
            </div>

            <div className="p-6 border border-white/10 bg-white/5 rounded-xl hover:bg-white/[0.08] hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">03 / CONTINUOUS VELOCITY</span>
                <h4 className="font-display font-medium text-base text-white">Agile (Scrum / Kanban)</h4>
                <p className="text-white/50 text-xs mt-3 leading-relaxed">
                  Integrating into cross-functional tech squads with continuous sprint deliveries, active backlog refinements, grooming sessions, daily standups, and retrospective alignments.
                </p>
              </div>
              <div className="mt-6 font-mono text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded inline-block self-start">
                Sprint-Ready Hand-offs
              </div>
            </div>

            <div className="p-6 border border-white/10 bg-white/5 rounded-xl hover:bg-white/[0.08] hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">04 / PHASED COHERENCE</span>
                <h4 className="font-display font-medium text-base text-white">Waterfall</h4>
                <p className="text-white/50 text-xs mt-3 leading-relaxed">
                  Meticulous end-to-end planning with structured design specification documents, fully mapped sitemaps, and thorough information architecture for complex enterprise projects.
                </p>
              </div>
              <div className="mt-6 font-mono text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded inline-block self-start">
                Meticulous Documentation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
