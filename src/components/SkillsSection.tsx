import React from 'react';
import { Target, Shield, Zap, Code, LayoutGrid, HeartHandshake, Eye, GraduationCap } from 'lucide-react';

export default function SkillsSection() {
  const competencies = [
    {
      title: 'Product Strategy',
      description: 'Aligning business goals with user needs, impact-driven prioritization, and product metric definition.',
      icon: Target,
    },
    {
      title: 'Interaction & UI Design',
      description: 'Crafting clean, highly-usable interfaces with elegant micro-interactions and consistent logical flows.',
      icon: Zap,
    },
    {
      title: 'UX Research & Analytics',
      description: 'Conducting usability testing, funnel mapping, qualitative user interviews, and quantitative product analysis.',
      icon: Eye,
    },
    {
      title: 'Design Systems',
      description: 'Creating, scaling, and governing unified component libraries closely integrated with front-end codebases.',
      icon: LayoutGrid,
    },
  ];

  const tools = [
    { name: 'Figma', category: 'Interface & Prototyping' },
    { name: 'FigJam', category: 'Collaboration' },
    { name: 'Jira & Confluence', category: 'Agile & Docs' },
    { name: 'Bitbucket', category: 'Dev QA & Code' },
    { name: 'Asana', category: 'Task Management' },
    { name: 'Adobe Creative Suite', category: 'Visual Design' },
    { name: 'WordPress', category: 'CMS & Web' },
    { name: 'React & Tailwind', category: 'Code Prototyping' },
  ];

  const education = [
    {
      degree: 'Master in Information Technology',
      institution: 'Academies Australasia Polytechnic',
      location: 'Australia',
    },
    {
      degree: 'Postgraduate Degree in UI/UX',
      institution: 'IADE',
      location: 'Portugal',
    },
    {
      degree: 'Bachelor of Design',
      institution: 'UFSC',
      location: 'Brazil',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Brief Bio & Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-sm border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-mono text-blue-400">
              <Shield className="h-3.5 w-3.5" />
              About Me & Values
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-light tracking-tight text-white leading-tight">
              Uniting <span className="font-serif italic text-blue-400">Business Objectives</span> with Impeccable Experiences
            </h2>
            <p className="text-white/60 text-sm md:text-base leading-relaxed">
              Hi! I'm Guilherme Schmitt, a Product Designer focused on building high-impact digital solutions that precisely balance user pain points with sustainable business growth.
            </p>
            <p className="text-white/60 text-sm md:text-base leading-relaxed">
              With extensive experience in competitive markets like Fintech and B2B SaaS, I leverage analytical data combined with qualitative user research to ground all aesthetic and functional design decisions.
            </p>
            
            <div className="border-t border-white/10 pt-6 mt-8">
              <h4 className="font-display font-semibold text-sm text-white flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-blue-400" />
                My Work Philosophy
              </h4>
              <p className="text-white/50 text-xs md:text-sm mt-2 leading-relaxed">
                Design is not just how a screen looks. It is the silent logic by which a user solves a problem. If design doesn't improve a quantifiable metric, it is not done yet.
              </p>
            </div>
          </div>

          {/* Right Column: Competencies & Tools Bento-style layout */}
          <div className="lg:col-span-7 space-y-10">
            {/* Competencies Grid */}
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-white/40 font-bold mb-5">
                Core Competencies
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {competencies.map((comp, index) => {
                  const Icon = comp.icon;
                  return (
                    <div 
                      key={index} 
                      className="p-5 border border-white/10 bg-white/5 rounded-xl hover:bg-white/[0.08] hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all"
                    >
                      <div className="p-2 rounded-sm bg-blue-500/10 inline-block border border-blue-500/30 text-blue-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h4 className="font-display font-medium text-sm text-white mt-3">
                        {comp.title}
                      </h4>
                      <p className="text-white/50 text-xs mt-1.5 leading-relaxed">
                        {comp.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tools Grid */}
            <div className="pt-6 border-t border-white/10">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-white/40 font-bold mb-5 flex items-center gap-2">
                <Code className="h-4 w-4 text-blue-400" />
                Tools & Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, index) => (
                  <div 
                    key={index} 
                    className="px-3.5 py-2 border border-white/10 rounded-lg bg-white/5 text-xs hover:border-blue-500/30 transition-colors flex items-center gap-2"
                  >
                    <span className="font-semibold text-white">{tool.name}</span>
                    <span className="text-[10px] text-zinc-400 font-mono uppercase bg-black/40 px-1.5 py-0.5 rounded border border-white/10">
                      {tool.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Management & Developer Collaboration Experience */}
            <div className="pt-6 border-t border-white/10">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-white/40 font-bold mb-4">
                Operational & Collaboration Experience
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-white/5 bg-[#0d0d0d]/60 rounded-xl hover:border-blue-500/10 transition-all">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider">Jira & Asana</h4>
                  </div>
                  <p className="text-white/50 text-[11px] mt-2 leading-relaxed">
                    Extensive experience managing and grooming backlog tasks, estimating story points, detailing UX behavior in user stories, tracking sprints, and orchestrating cross-functional campaigns with marketers and stakeholders.
                  </p>
                </div>

                <div className="p-4 border border-white/5 bg-[#0d0d0d]/60 rounded-xl hover:border-blue-500/10 transition-all">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    <h4 className="font-display font-medium text-xs text-white uppercase tracking-wider">Confluence & Bitbucket</h4>
                  </div>
                  <p className="text-white/50 text-[11px] mt-2 leading-relaxed">
                    Documenting comprehensive design specifications and information architectures in shared knowledge hubs, while utilizing Git workflows in repositories to review pull requests for Design QA and code-level interface fidelity.
                  </p>
                </div>
              </div>
            </div>

            {/* Education Stack */}
            <div className="pt-6 border-t border-white/10">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-white/40 font-bold mb-5 flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-blue-400" />
                Education & Credentials
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {education.map((edu, index) => (
                  <div key={index} className="p-4 border border-white/10 bg-white/5 rounded-xl hover:border-blue-500/30 transition-all flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] text-blue-400 font-mono uppercase bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 inline-block mb-2 font-bold tracking-wider">
                        {edu.location}
                      </span>
                      <h4 className="font-display font-medium text-xs text-white leading-snug">
                        {edu.degree}
                      </h4>
                    </div>
                    <p className="text-zinc-500 text-[10px] mt-2 font-mono uppercase tracking-wider">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
