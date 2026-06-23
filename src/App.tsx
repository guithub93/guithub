import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CaseStudyModal from './components/CaseStudyModal';
import ProcessSection from './components/ProcessSection';
import SkillsSection from './components/SkillsSection';
import GmailDashboard from './components/GmailDashboard';
import ContactForm from './components/ContactForm';
import { portfolioProjects, careerExperience, corePhilosophy } from './data/portfolioData';
import { ProjectCard, CaseStudy } from './types';
import { TrendingUp, Layers, Briefcase, ExternalLink, ChevronRight, FileText } from 'lucide-react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [activeSection, setActiveSection] = useState<string>('projects');

  // List of unique categories for filtering
  const categories = ['All', ...Array.from(new Set(portfolioProjects.map(p => p.category)))];

  // Filtered projects
  const filteredProjects = selectedCategory === 'All'
    ? portfolioProjects
    : portfolioProjects.filter(p => p.category === selectedCategory);

  // Monitor scrolling to highlight active header links
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['projects', 'process', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500 selection:text-black">
      {/* Header */}
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a0a0a] py-20 md:py-32 border-b border-white/10">
        {/* Ambient grids and glow spots */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-sm border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-mono text-blue-400">
              <TrendingUp className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
              Data-Driven Product Design & Impact
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-[1.1]">
              Creating high-converting digital products through <span className="font-serif italic text-blue-400">rigorous usability</span> and real metrics.
            </h1>
            
            <p className="max-w-2xl text-white/60 text-sm md:text-lg leading-relaxed">
              I'm Guilherme Schmitt, a Product Designer focused on detailed case studies, conversion funnel optimization, and strategic alignment between UX, business, and tech.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center rounded-sm bg-blue-500 hover:bg-blue-400 text-[#0a0a0a] font-bold py-3.5 px-6 text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                View My Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center rounded-sm border border-white/15 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                Work Together
              </button>
            </div>
          </div>

          {/* Quick Metrics Banner */}
          <div className="mt-16 md:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-12">
            <div>
              <span className="font-mono text-4xl md:text-5xl font-bold text-white block">
                +25%
              </span>
              <span className="font-bold text-xs text-blue-400 uppercase tracking-widest block mt-1">
                Scheduling Speed
              </span>
              <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed">
                Streamlining operations and clinical workflows in the My Care CRM project.
              </p>
            </div>
            <div>
              <span className="font-mono text-4xl md:text-5xl font-bold text-white block">
                -35%
              </span>
              <span className="font-bold text-xs text-blue-400 uppercase tracking-widest block mt-1">
                Reporting Latency
              </span>
              <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed">
                Optimizing data-collection and remote field work in the Ground Check App.
              </p>
            </div>
            <div>
              <span className="font-mono text-4xl md:text-5xl font-bold text-white block">
                90+
              </span>
              <span className="font-bold text-xs text-blue-400 uppercase tracking-widest block mt-1">
                Pages Redesigned
              </span>
              <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed">
                Consolidating and re-architecting complex portal sitemaps for educational portals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section id="projects" className="py-20 md:py-32 bg-[#0a0a0a] relative">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-sm border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-mono text-blue-400">
                <Briefcase className="h-3.5 w-3.5" />
                My Projects
              </div>
              <h2 className="mt-4 font-display text-3xl md:text-4xl font-light tracking-tight text-white">
                Proven Experience, <span className="font-serif italic text-blue-400">Measurable Results</span>
              </h2>
              <p className="mt-3 text-white/60 text-sm md:text-base leading-relaxed">
                A curated collection of real-world projects spanning SaaS product design, complex mobile utility apps, information architectures, and visual campaigns.
              </p>
            </div>

            {/* Filtering buttons */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedCategory === category
                      ? 'border border-blue-500/40 bg-blue-500/10 text-blue-400'
                      : 'border border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {category === 'All' ? 'All Projects' : category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout for Project Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <article 
                key={project.id} 
                className="group flex flex-col justify-between bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-350"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-[#0d0d0d] border-b border-white/10">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block rounded-sm bg-[#0a0a0a]/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono tracking-widest text-white uppercase font-bold border border-white/15">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-1">
                      <div className="font-mono text-[10px] tracking-widest text-blue-400 uppercase font-bold">
                        {project.metricsSummary}
                      </div>
                      <h3 className="font-display text-xl font-medium text-white tracking-tight group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-white/60 text-xs md:text-sm leading-relaxed line-clamp-2">
                      {project.tagline}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <span key={idx} className="bg-white/5 text-zinc-400 border border-white/5 text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer action button inside card */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => setActiveCaseStudy(project.caseStudy)}
                    className="w-full flex items-center justify-center gap-2 rounded-sm border border-blue-500/30 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 font-bold py-2.5 text-xs transition-all cursor-pointer"
                  >
                    <span>View Project Details</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Double Diamond Process Section */}
      <ProcessSection />

      {/* Design Philosophy & Pillars */}
      <section className="py-20 md:py-32 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 font-bold">
              How I Work
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-light tracking-tight text-white">
              Three Pillars of My <span className="font-serif italic text-blue-400">Professional Manifesto</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {corePhilosophy.map((item, index) => (
              <div 
                key={index} 
                className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 hover:bg-white/[0.08] hover:border-blue-500/20 transition-all"
              >
                <div className="font-mono text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                  Pillar 0{index + 1}
                </div>
                <h3 className="font-display text-lg font-medium text-white mt-4">
                  {item.title}
                </h3>
                <p className="mt-3 text-white/50 text-xs md:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Bento Bio */}
      <SkillsSection />

      {/* Professional Experience History Timeline */}
      <section className="py-20 md:py-32 bg-[#0a0a0a] border-t border-white/10 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/[0.02] rounded-full blur-[110px] pointer-events-none" />

        <div className="mx-auto max-w-4xl px-6 relative z-10">
          <div className="text-center space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 font-bold">
              Professional History
            </span>
            <h2 className="font-display text-3xl font-light tracking-tight text-white">
              Career Journey & Achievements
            </h2>
          </div>

          <div className="mt-16 relative border-l border-white/10 pl-6 sm:pl-8 ml-4 sm:ml-8 space-y-12">
            {careerExperience.map((exp, index) => (
              <div key={index} className="relative group">
                {/* Visual marker dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full bg-blue-500 border-4 border-[#0a0a0a] group-hover:scale-110 transition-all" />
                
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="font-display font-medium text-lg text-white">
                        {exp.role}
                      </h3>
                      <span className="text-sm font-semibold text-zinc-400">{exp.company}</span>
                    </div>
                    <span className="font-mono text-xs text-white/80 bg-white/5 border border-white/10 px-2.5 py-1 rounded-sm self-start sm:self-center">
                       {exp.period}
                    </span>
                  </div>

                  <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="bg-black/40 p-4 rounded-xl border border-white/10 mt-2 space-y-2">
                    <h5 className="font-mono text-[9px] uppercase tracking-widest text-blue-400 font-bold">
                      Key Quantitative Impacts
                    </h5>
                    <ul className="space-y-1.5 text-xs text-white/70">
                      {exp.achievements.map((achievement, actIdx) => (
                        <li key={actIdx} className="flex items-start gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gmail Workspace Hub */}
      <GmailDashboard />

      {/* Contact Form */}
      <ContactForm />

      {/* Global Footer */}
      <footer className="bg-[#0d0d0d] text-zinc-500 border-t border-white/10 py-12 text-center text-xs">
        <div className="mx-auto max-w-7xl px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <span className="font-serif font-bold text-white text-lg italic">GS.</span>
            <p className="text-[9px] font-mono tracking-widest uppercase mt-1 text-zinc-500">Guilherme Schmitt • Product Design</p>
          </div>
          <div className="flex gap-4 font-mono text-[10px] uppercase tracking-wider">
            <a href="#projects" className="hover:text-blue-400 transition-colors">My Projects</a>
            <span>•</span>
            <a href="#process" className="hover:text-blue-400 transition-colors">Methodology</a>
            <span>•</span>
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
          </div>
          <div className="text-zinc-600">
            <p>© 2026 Guilherme Schmitt. Crafted with metrics and pragmatic design.</p>
          </div>
        </div>
      </footer>

      {/* Case Study Detailed Modal Overlay */}
      <CaseStudyModal 
        caseStudy={activeCaseStudy} 
        onClose={() => setActiveCaseStudy(null)} 
      />
    </div>
  );
}

