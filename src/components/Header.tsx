import React from 'react';
import { Briefcase, User, Layers, MessageSquare, Linkedin, Mail } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const navItems = [
    { id: 'projects', label: 'My Projects', icon: Briefcase },
    { id: 'process', label: 'My Process', icon: Layers },
    { id: 'about', label: 'About Me', icon: User },
    { id: 'contact', label: 'Let\'s Talk', icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="group flex items-center gap-3 focus:outline-none cursor-pointer"
        >
          <span className="font-serif text-2xl font-bold tracking-tighter text-white group-hover:text-blue-400 transition-colors italic">
            GS.
          </span>
          <div className="h-4 w-px bg-white/15 hidden sm:block" />
          <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase hidden sm:inline-block">
            Product Designer
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive 
                    ? 'text-blue-400 font-bold' 
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Social Quick Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="mailto:guischmitt93@gmail.com"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
            title="E-mail"
          >
            <Mail className="h-4 w-4" />
          </a>
          <button
            onClick={() => onNavigate('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-sm border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-blue-400 hover:bg-blue-500/20 transition-all cursor-pointer"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </header>
  );
}
