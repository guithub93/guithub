import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Clock, TrendingUp, Search, Layers, CheckCircle, ArrowLeft } from 'lucide-react';
import { CaseStudy } from '../types';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

type TabType = 'overview' | 'research' | 'execution' | 'results';

export default function CaseStudyModal({ caseStudy, onClose }: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (caseStudy) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [caseStudy]);

  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0a0a0a]/90 backdrop-blur-sm flex justify-end">
      {/* Drawer Container */}
      <div className="w-full max-w-5xl bg-[#0a0a0a] min-h-screen border-l border-white/15 shadow-2xl flex flex-col relative transition-transform duration-300">
        
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-20 bg-[#0d0d0d]/90 backdrop-blur-md border-b border-white/10 px-6 md:px-10 py-4 flex items-center justify-between">
          <button 
            onClick={onClose}
            className="group flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-blue-400 transition-colors focus:outline-none cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
          </button>
          
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white transition-colors focus:outline-none cursor-pointer"
            title="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Hero Section of Case Study */}
        <div className="bg-[#0a0a0a] border-b border-white/10 text-white px-6 md:px-10 py-12 md:py-16 relative">
          {/* Subtle decorative grid effect overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
          
          <div className="max-w-3xl relative z-10">
            <span className="inline-block px-3 py-1 border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-widest rounded-sm mb-4">
              Project Details / {caseStudy.client}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
              {caseStudy.title}
            </h1>
            <p className="mt-4 text-white/60 text-base md:text-lg font-medium leading-relaxed">
              {caseStudy.subtitle}
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="sticky top-[61px] z-20 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-white/10 px-6 md:px-10">
          <div className="flex items-center gap-6 overflow-x-auto scrollbar-none py-1.5">
            {[
              { id: 'overview' as const, label: 'Overview', icon: Layers },
              { id: 'research' as const, label: 'Research & Insights', icon: Search },
              { id: 'execution' as const, label: 'Strategy & Execution', icon: CheckCircle },
              { id: 'results' as const, label: 'Results & Impact', icon: TrendingUp },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-3 px-1 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'border-blue-400 text-blue-400 font-bold'
                      : 'border-transparent text-zinc-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto px-6 md:px-10 py-10 bg-[#0a0a0a]">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Main Info */}
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white border-b border-white/10 pb-2">
                    Project Context
                  </h3>
                  <p className="mt-3 text-white/60 leading-relaxed text-sm md:text-base">
                    {caseStudy.context}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-display text-lg font-semibold text-white border-b border-white/10 pb-2">
                    The Business Challenge
                  </h3>
                  <p className="mt-3 text-white/60 leading-relaxed text-sm md:text-base">
                    {caseStudy.challenge}
                  </p>
                </div>
              </div>

              {/* Sidebar with Meta Details & High Level Metrics */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                  <h4 className="font-mono font-bold text-white/50 text-xs uppercase tracking-wider mb-4">
                    Project Metadata
                  </h4>
                  <div className="space-y-4 text-sm text-white/70">
                    <div className="flex items-center gap-3">
                      <User className="h-4 w-4 text-blue-400 shrink-0" />
                      <div>
                        <span className="font-mono font-semibold block text-[10px] text-white/40 uppercase tracking-wider">Role</span>
                        <span className="text-white">{caseStudy.role}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-blue-400 shrink-0" />
                      <div>
                        <span className="font-mono font-semibold block text-[10px] text-white/40 uppercase tracking-wider">Duration</span>
                        <span className="text-white">{caseStudy.duration}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-blue-400 shrink-0" />
                      <div>
                        <span className="font-mono font-semibold block text-[10px] text-white/40 uppercase tracking-wider">Organization</span>
                        <span className="text-white">{caseStudy.client}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Primary Metrics Column Card */}
                <div className="bg-[#111111] border border-white/10 text-white p-6 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                  <h4 className="font-mono font-bold text-white/40 text-[10px] uppercase tracking-wider mb-4">
                    Key Outcomes Achieved
                  </h4>
                  <div className="space-y-6 relative z-10">
                    {caseStudy.mainMetrics.map((metric, i) => (
                      <div key={i} className="border-b border-white/10 last:border-0 pb-4 last:pb-0">
                        <div className="font-mono text-3xl font-bold text-white">
                          {metric.value}
                        </div>
                        <div className="font-bold text-xs text-blue-400 mt-0.5 uppercase tracking-wider">
                          {metric.label}
                        </div>
                        <div className="text-xs text-white/50 mt-1 leading-relaxed">
                          {metric.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RESEARCH */}
          {activeTab === 'research' && (
            <div className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Qualitative */}
                <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10">
                  <h3 className="font-display text-base font-bold text-white flex items-center gap-2.5 border-b border-white/10 pb-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-[10px] font-bold">QL</span>
                    Qualitative Research
                  </h3>
                  <ul className="mt-4 space-y-3 text-white/70 text-sm">
                    {caseStudy.research.qualitative.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quantitative */}
                <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10">
                  <h3 className="font-display text-base font-bold text-white flex items-center gap-2.5 border-b border-white/10 pb-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-[10px] font-bold">QT</span>
                    Quantitative Research
                  </h3>
                  <ul className="mt-4 space-y-3 text-white/70 text-sm">
                    {caseStudy.research.quantitative.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Key Insights Bento */}
              <div className="bg-[#111111] border border-white/10 text-white p-6 md:p-8 rounded-2xl">
                <h3 className="font-display text-lg font-semibold text-white border-b border-white/10 pb-3">
                  Key Design Insights
                </h3>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {caseStudy.research.insights.map((insight, index) => (
                    <div key={index} className="bg-white/5 p-5 rounded-xl border border-white/10 hover:border-blue-500/20 transition-colors">
                      <div className="font-mono text-[10px] text-blue-400 uppercase font-bold tracking-widest">
                        Insight 0{index + 1}
                      </div>
                      <p className="mt-2.5 text-white/80 text-sm leading-relaxed">
                        {insight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EXECUTION */}
          {activeTab === 'execution' && (
            <div className="space-y-10">
              <div className="max-w-3xl">
                <h3 className="font-display text-xl font-bold text-white">
                  Strategic Direction
                </h3>
                <p className="mt-3 text-white/60 leading-relaxed text-sm md:text-base">
                  {caseStudy.strategy}
                </p>
              </div>

              {/* Execution Steps */}
              <div className="space-y-8 mt-6">
                {caseStudy.execution.map((section, index) => (
                  <div key={index} className="border border-white/10 p-6 md:p-8 rounded-2xl hover:border-blue-500/30 transition-all bg-white/5">
                    <div className="flex items-start gap-4">
                      <div className="h-8 w-8 rounded-sm bg-blue-500/10 text-blue-400 border border-blue-500/30 font-mono text-sm font-bold flex items-center justify-center shrink-0">
                        {index + 1}
                      </div>
                      <div className="space-y-4 flex-1">
                        <div>
                          <h4 className="font-display text-base md:text-lg font-bold text-white">
                            {section.title}
                          </h4>
                          <p className="text-white/60 text-sm mt-1.5 leading-relaxed">
                            {section.description}
                          </p>
                        </div>
                        <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                          <h5 className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase font-bold mb-2">
                            Actions & Technical Details
                          </h5>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs md:text-sm text-white/70">
                            {section.points.map((pt, pIdx) => (
                              <li key={pIdx} className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-blue-400 shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: RESULTS */}
          {activeTab === 'results' && (
            <div className="space-y-10">
              <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10">
                <h3 className="font-display text-xl font-bold text-white border-b border-white/10 pb-3">
                  Overall Impact Summary
                </h3>
                <p className="mt-3 text-white/60 leading-relaxed text-sm md:text-base">
                  {caseStudy.results.text}
                </p>
              </div>

              {/* Large Metric Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {caseStudy.results.metrics.map((metric, index) => (
                  <div key={index} className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:border-blue-500/20 transition-colors">
                    <span className="font-mono text-4xl md:text-5xl font-bold text-white block">
                      {metric.value}
                    </span>
                    <span className="font-bold text-xs text-blue-400 uppercase tracking-widest block mt-2">
                      {metric.label}
                    </span>
                    <p className="text-white/40 text-xs mt-2 leading-relaxed">
                      {metric.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Learning section */}
              <div className="bg-[#111111] text-white p-6 md:p-8 rounded-2xl border border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/2 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 max-w-3xl">
                  <h4 className="font-display text-lg font-semibold text-white border-b border-white/10 pb-2">
                    Key Learnings & Takeaways
                  </h4>
                  <p className="mt-4 text-white/60 text-sm md:text-base leading-relaxed">
                    {caseStudy.learning}
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Fixed Footer inside Drawer */}
        <div className="border-t border-white/10 bg-[#0d0d0d] px-6 md:px-10 py-4 flex justify-between items-center text-xs text-white/40">
          <span>{caseStudy.client} • Project Overview</span>
          <span>© Guilherme Schmitt</span>
        </div>

      </div>
    </div>
  );
}
