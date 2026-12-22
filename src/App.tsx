import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, FileText, Mail } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsGrid } from './components/ProjectsGrid';
import { DisciplinesGrid } from './components/DisciplinesGrid';
import { ExperienceSection } from './components/ExperienceSection';
import { DeveloperConsole } from './components/DeveloperConsole';
import { TechStackSection } from './components/TechStackSection';
import {
  CommandMenu,
  ContactModal,
  PaletteAction,
  ProjectModal,
  ResumeModal,
} from './components/Modals';
import { PROFILE, PROJECTS } from './data/portfolioData';
import { DomainFocus, ProjectItem } from './types';

export default function App() {
  const [focus, setFocus] = useState<DomainFocus>('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSelectedProject(null);
        setResumeOpen(false);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const paletteActions = useMemo<PaletteAction[]>(
    () => [
      { id: 'focus-all', label: 'Filter: All disciplines', hint: 'Lens', run: () => setFocus('ALL') },
      { id: 'focus-it', label: 'Filter: IT & Cloud Systems', hint: 'Lens', run: () => setFocus('IT') },
      { id: 'focus-rob', label: 'Filter: Robotics & Hardware', hint: 'Lens', run: () => setFocus('ROBOTICS') },
      { id: 'focus-auto', label: 'Filter: PLC & CI/CD Automation', hint: 'Lens', run: () => setFocus('AUTOMATION') },
      { id: 'proj-geckoo', label: 'Inspect: geckoo Monitoring Daemon', hint: 'System', run: () => setSelectedProject(PROJECTS[0]) },
      { id: 'proj-rpm2', label: 'Inspect: rpm2 Rust Process Manager', hint: 'System', run: () => setSelectedProject(PROJECTS[1]) },
      { id: 'proj-bluekee', label: 'Inspect: bluekee Pure-Rust LLM Runtime', hint: 'System', run: () => setSelectedProject(PROJECTS[2]) },
      { id: 'proj-flamingoo', label: 'Inspect: flamingoo Self-Hosted CI/CD Server', hint: 'System', run: () => setSelectedProject(PROJECTS[3]) },
      { id: 'jump-console', label: 'Jump to Interactive Console', hint: '#console', run: () => document.getElementById('console')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'open-resume', label: 'Open Resume / Printable PDF', hint: 'CV', run: () => setResumeOpen(true) },
      { id: 'open-contact', label: 'Send a Direct Message', hint: 'Email', run: () => setContactOpen(true) },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      <Navbar
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection
          focus={focus}
          onChangeFocus={setFocus}
          onOpenContact={() => setContactOpen(true)}
        />

        <ProjectsGrid onSelectProject={setSelectedProject} />

        <DisciplinesGrid focus={focus} onSelectFocus={setFocus} />

        <ExperienceSection />

        <DeveloperConsole />

        <TechStackSection />

        {/* Eternal-style Editorial Contact & Multi-column Pitch Black Footer */}
        <section id="contact" className="py-24 lg:py-32 bg-black border-b border-[#161820]">
          <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-6">
                <div className="text-xs font-mono uppercase tracking-widest text-[#7293F3]">
                  Get in touch
                </div>
                <h2 className="text-4xl sm:text-5xl font-extralight tracking-tight text-white leading-tight">
                  Let&apos;s build resilient <span className="font-semibold">infrastructure</span> &amp;{' '}
                  <span className="font-semibold">automation</span>.
                </h2>
                <p className="text-base font-light text-zinc-400 max-w-2xl leading-relaxed">
                  {PROFILE.location} • Open to DevOps, Platform Engineering, and Robotics Automation roles.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => setContactOpen(true)}
                    className="px-7 py-3.5 rounded-none bg-white hover:bg-zinc-200 text-black text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send a message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setResumeOpen(true)}
                    className="px-6 py-3.5 rounded-none border border-[#232734] bg-[#07080b] hover:border-[#7293F3] text-white text-sm font-light inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Resume</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center group">
                  {/* Subtle atmospheric bluish glow behind circular frame */}
                  <div className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(114,147,243,0.22)_0%,transparent_70%)] blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Outer counter-rotating hairline precision arc */}
                  <svg
                    viewBox="0 0 240 240"
                    className="absolute inset-0 w-full h-full portrait-outer-arc pointer-events-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="orbitBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#7293F3" stopOpacity="0.95" />
                        <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#7293F3" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="120"
                      cy="120"
                      r="116"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                    <circle
                      cx="120"
                      cy="120"
                      r="116"
                      fill="none"
                      stroke="url(#orbitBlueGrad)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeDasharray="135 595"
                    />
                  </svg>

                  {/* Primary smooth clockwise rotating bluish light ring */}
                  <div className="absolute inset-[10px] rounded-full p-[2px] portrait-blue-sweep pointer-events-none shadow-[0_0_28px_-6px_rgba(114,147,243,0.45)]">
                    <div className="w-full h-full rounded-full bg-black" />
                  </div>

                  {/* Crisp pitch-black circular inset & static studio portrait */}
                  <div className="relative z-10 w-[calc(100%-30px)] h-[calc(100%-30px)] rounded-full p-[3px] bg-black ring-1 ring-white/10 overflow-hidden">
                    <img
                      src="./assets/tushar-profile.jpg"
                      alt={PROFILE.name}
                      className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-[1.03]"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black py-16 no-print">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#161820]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2">
                <span className="text-2xl font-semibold tracking-tight text-white">tushar</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#7293F3]" />
              </div>
              <p className="text-xs font-light text-zinc-500 leading-relaxed">
                {PROFILE.role} • {PROFILE.location}
              </p>
            </div>

            <div className="space-y-3 text-sm font-light">
              <div className="text-xs font-medium text-white uppercase tracking-wider">Systems</div>
              <div className="flex flex-col gap-2 text-zinc-400">
                <a href="https://github.com/Tushar-CodeSpace/geckoo" target="_blank" rel="noreferrer" className="hover:text-white">geckoo</a>
                <a href="https://github.com/Tushar-CodeSpace/rpm2" target="_blank" rel="noreferrer" className="hover:text-white">rpm2</a>
                <a href="https://github.com/Tushar-CodeSpace/flamingoo" target="_blank" rel="noreferrer" className="hover:text-white">flamingoo</a>
                <a href="https://github.com/Tushar-CodeSpace/rtx" target="_blank" rel="noreferrer" className="hover:text-white">rtx</a>
                <a href="https://github.com/Tushar-CodeSpace/yantrik-dws" target="_blank" rel="noreferrer" className="hover:text-white">YANTRIK DWS-S01</a>
              </div>
            </div>

            <div className="space-y-3 text-sm font-light">
              <div className="text-xs font-medium text-white uppercase tracking-wider">Navigate</div>
              <div className="flex flex-col gap-2 text-zinc-400">
                <a href="#systems" className="hover:text-white">Engineered Systems</a>
                <a href="#vision" className="hover:text-white">Vision &amp; Disciplines</a>
                <a href="#experience" className="hover:text-white">Experience</a>
                <a href="#console" className="hover:text-white">Interactive Console</a>
              </div>
            </div>

            <div className="space-y-3 text-sm font-light">
              <div className="text-xs font-medium text-white uppercase tracking-wider">Connect</div>
              <div className="flex flex-col gap-2 text-zinc-400">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-white inline-flex items-center gap-1">
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href={PROFILE.aptRepo} target="_blank" rel="noreferrer" className="hover:text-white inline-flex items-center gap-1">
                  <span>geckoo APT Repo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://tushar-codespace.github.io/rpm2" target="_blank" rel="noreferrer" className="hover:text-white inline-flex items-center gap-1">
                  <span>rpm2 APT Repo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://tushar-codespace.github.io/flamingoo" target="_blank" rel="noreferrer" className="hover:text-white inline-flex items-center gap-1">
                  <span>flamingoo APT Repo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href={`mailto:${PROFILE.email}`} className="hover:text-white">{PROFILE.email}</a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs font-light text-zinc-600">
            <span>© 2026 {PROFILE.name}</span>
            <span>IT • Robotics • Automation</span>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <CommandMenu open={paletteOpen} actions={paletteActions} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
