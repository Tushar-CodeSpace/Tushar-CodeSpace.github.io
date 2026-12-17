import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, FileText, Mail, MapPin, Radio } from 'lucide-react';
import { HudNavbar } from './components/HudNavbar';
import { HeroHud } from './components/HeroHud';
import { TriadMatrix } from './components/TriadMatrix';
import { MissionProjects } from './components/MissionProjects';
import { JarvisTerminal } from './components/JarvisTerminal';
import { ServiceTimeline } from './components/ServiceTimeline';
import { TechArsenal } from './components/TechArsenal';
import {
  CommandPaletteModal,
  ContactUplinkModal,
  DossierModal,
  PaletteAction,
  ProjectInspectorModal,
} from './components/Modals';
import { ARCHITECT_PROFILE, PROJECTS } from './data/starkData';
import { DomainFocus, StarkProject } from './types';
import { playStarkChime, speakJarvisBrief } from './utils/jarvisAudio';

export default function App() {
  const [focus, setFocus] = useState<DomainFocus>('ALL');
  const [overdrive, setOverdrive] = useState<boolean>(false);
  const [voiceActive, setVoiceActive] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  const [selectedProject, setSelectedProject] = useState<StarkProject | null>(null);
  const [dossierOpen, setDossierOpen] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(id);
  }, [toast]);

  const toggleOverdrive = useCallback(() => {
    setOverdrive((prev) => {
      const next = !prev;
      playStarkChime(next ? 'overdrive' : 'ack');
      showToast(next ? 'ARC CORE: OVERDRIVE ENGAGED' : 'ARC CORE: NOMINAL OUTPUT');
      return next;
    });
  }, [showToast]);

  const handlePulseReactor = useCallback(() => {
    playStarkChime('scan');
    showToast('J.A.R.V.I.S.: Diagnostics nominal across IT, Robotics & PLC telemetry.');
  }, [showToast]);

  const handleSpeakBrief = useCallback(() => {
    playStarkChime('ack');
    const summary =
      'Good evening. You are viewing Tushar Kanti Acharyya — Stark Labs Command Interface. ' +
      'All subsystems across Linux and Go engineering, warehouse robotics, and industrial PLC automation are synchronized at 99.98 percent availability.';
    const spoken = speakJarvisBrief(summary);
    setVoiceActive(true);
    showToast(
      spoken
        ? 'J.A.R.V.I.S.: Voice briefing active'
        : 'J.A.R.V.I.S.: Visual briefing synced (speech unavailable in browser)'
    );
    setTimeout(() => setVoiceActive(false), 6000);
  }, [showToast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSelectedProject(null);
        setDossierOpen(false);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const paletteActions = useMemo<PaletteAction[]>(
    () => [
      { id: 'focus-all', label: 'Focus: All Subsystems (IT + Robotics + Automation)', hint: 'MODE', run: () => setFocus('ALL') },
      { id: 'focus-it', label: 'Focus: IT & Distributed Systems', hint: 'MODE', run: () => setFocus('IT') },
      { id: 'focus-rob', label: 'Focus: Robotics & Hardware Control', hint: 'MODE', run: () => setFocus('ROBOTICS') },
      { id: 'focus-auto', label: 'Focus: PLC & CI/CD Automation', hint: 'MODE', run: () => setFocus('AUTOMATION') },
      { id: 'overdrive', label: overdrive ? 'Deactivate Arc Reactor Overdrive' : 'Engage Arc Reactor Overdrive', hint: 'POWER', run: toggleOverdrive },
      { id: 'voice', label: 'Play J.A.R.V.I.S. Status Briefing', hint: 'AUDIO', run: handleSpeakBrief },
      { id: 'inspect-geckoo', label: 'Inspect Project: geckoo NOC Daemon', hint: 'PROJECT', run: () => setSelectedProject(PROJECTS[0]) },
      { id: 'inspect-rtx', label: 'Inspect Project: rtx Go TUI Framework', hint: 'PROJECT', run: () => setSelectedProject(PROJECTS[1]) },
      { id: 'inspect-dws', label: 'Inspect Project: YANTRIK DWS-S01 Robotics', hint: 'PROJECT', run: () => setSelectedProject(PROJECTS[2]) },
      { id: 'jump-jarvis', label: 'Jump to J.A.R.V.I.S. Command Console', hint: '#jarvis', run: () => document.getElementById('jarvis')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'open-dossier', label: 'Open Verified Architect Dossier / Resume', hint: 'PDF', run: () => setDossierOpen(true) },
      { id: 'open-uplink', label: 'Open Encrypted Contact Uplink', hint: 'MAIL', run: () => setContactOpen(true) },
    ],
    [overdrive, toggleOverdrive, handleSpeakBrief]
  );

  return (
    <div className="min-h-screen bg-stark-void text-slate-100 relative overflow-x-hidden">
      {/* Background HUD Grid & Subtle Scanlines */}
      <div className="fixed inset-0 hud-grid pointer-events-none z-0" />
      <div className="fixed inset-0 hud-scanlines pointer-events-none z-0 opacity-60" />

      <div className="relative z-10">
        <HudNavbar
          overdrive={overdrive}
          onToggleOverdrive={toggleOverdrive}
          onSpeakBrief={handleSpeakBrief}
          voiceActive={voiceActive}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setDossierOpen(true)}
        />

        {/* HUD Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl hud-panel border border-cyan-400/60 font-mono text-xs text-cyan-200 shadow-2xl flex items-center gap-2 no-print">
            <Radio className="w-4 h-4 text-cyan-300 animate-pulse" />
            <span>{toast}</span>
          </div>
        )}

        <main>
          <HeroHud
            focus={focus}
            onChangeFocus={setFocus}
            overdrive={overdrive}
            onPulseReactor={handlePulseReactor}
            onOpenContact={() => setContactOpen(true)}
          />

          <TriadMatrix focus={focus} onSelectFocus={setFocus} />

          <MissionProjects onSelectProject={setSelectedProject} />

          <JarvisTerminal
            overdrive={overdrive}
            onTriggerOverdrive={toggleOverdrive}
            onSpeakBrief={handleSpeakBrief}
          />

          <ServiceTimeline />

          <TechArsenal />

          {/* Uplink & Profile Footer Section */}
          <section id="uplink" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="hud-panel rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-3 flex justify-center lg:justify-start">
                  <div className="relative p-1.5 rounded-2xl border border-cyan-400/50 bg-stark-void shadow-[0_0_28px_rgba(0,229,255,0.2)]">
                    <img
                      src="./assets/tushar-profile.jpg"
                      alt={ARCHITECT_PROFILE.fullName}
                      className="w-40 h-40 sm:w-44 sm:h-44 object-cover rounded-xl"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    <div className="mt-2 text-center font-mono text-[10px] text-cyan-300 tracking-widest">
                      ID // TUSHAR-CS
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-9 space-y-4">
                  <div className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase">
                    // ESTABLISH DIRECT UPLINK
                  </div>
                  <h2 className="font-hud text-2xl sm:text-3xl font-bold text-white">
                    READY TO ARCHITECT YOUR NEXT SYSTEM
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                    Whether it&apos;s autonomous warehouse robotics, zero-CGO Go telemetry tooling, or hardened cloud
                    Kubernetes automation—let&apos;s engineer systems that feel one step ahead.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5 text-cyan-300">
                      <MapPin className="w-4 h-4" />
                      {ARCHITECT_PROFILE.location}
                    </span>
                    <a
                      href={`mailto:${ARCHITECT_PROFILE.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-cyan-400" />
                      {ARCHITECT_PROFILE.email}
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => setContactOpen(true)}
                      className="hud-chamfer px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-hud text-xs font-bold tracking-wider inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      <span>SEND TRANSMISSION</span>
                    </button>
                    <button
                      onClick={() => setDossierOpen(true)}
                      className="px-4 py-2.5 rounded border border-cyan-500/35 bg-stark-void hover:border-cyan-400 text-cyan-200 font-mono text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      <span>OPEN DOSSIER</span>
                    </button>
                    <a
                      href={ARCHITECT_PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded border border-slate-700 bg-stark-void hover:border-cyan-400/60 text-slate-200 font-mono text-xs inline-flex items-center gap-1.5"
                    >
                      <span>GITHUB</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={ARCHITECT_PROFILE.aptUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded border border-emerald-500/35 bg-emerald-950/20 hover:border-emerald-400 text-emerald-300 font-mono text-xs inline-flex items-center gap-1.5"
                    >
                      <span>GECKOO APT REPO</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-cyan-500/15 py-6 text-center font-mono text-[11px] text-slate-500 no-print">
          STARK-HUD PORTFOLIO // ENGINEERED BY {ARCHITECT_PROFILE.fullName.toUpperCase()} • IT + ROBOTICS + AUTOMATION
        </footer>
      </div>

      <ProjectInspectorModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <DossierModal open={dossierOpen} onClose={() => setDossierOpen(false)} />
      <ContactUplinkModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <CommandPaletteModal open={paletteOpen} actions={paletteActions} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
