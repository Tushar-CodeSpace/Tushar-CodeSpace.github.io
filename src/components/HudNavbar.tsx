import React, { useEffect, useState } from 'react';
import { Command, FileText, Menu, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { ARCHITECT_PROFILE } from '../data/starkData';

interface HudNavbarProps {
  overdrive: boolean;
  onToggleOverdrive: () => void;
  onSpeakBrief: () => void;
  voiceActive: boolean;
  onOpenPalette: () => void;
  onOpenResume: () => void;
}

export const HudNavbar: React.FC<HudNavbarProps> = ({
  overdrive,
  onToggleOverdrive,
  onSpeakBrief,
  voiceActive,
  onOpenPalette,
  onOpenResume,
}) => {
  const [clock, setClock] = useState<string>(() => new Date().toISOString().slice(11, 19));
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setClock(new Date().toISOString().slice(11, 19));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const links = [
    { href: '#hud', label: 'HUD' },
    { href: '#triad', label: 'TRIAD' },
    { href: '#systems', label: 'SYSTEMS' },
    { href: '#jarvis', label: 'J.A.R.V.I.S.' },
    { href: '#service', label: 'SERVICE' },
    { href: '#arsenal', label: 'ARSENAL' },
    { href: '#uplink', label: 'UPLINK' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/20 bg-stark-void/90 backdrop-blur-md no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#hud" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-9 h-9 flex items-center justify-center">
            <svg viewBox="0 0 40 40" className="w-9 h-9 animate-spin-slow">
              <circle
                cx="20"
                cy="20"
                r="17"
                fill="none"
                stroke={overdrive ? '#f59e0b' : '#00e5ff'}
                strokeWidth="1.5"
                strokeDasharray="7 4"
              />
            </svg>
            <span
              className={`absolute w-3 h-3 rounded-full ${
                overdrive ? 'bg-amber-400 shadow-[0_0_12px_#f59e0b]' : 'bg-cyan-400 shadow-[0_0_12px_#00e5ff]'
              }`}
            />
          </div>
          <div>
            <div className="font-hud text-sm sm:text-base font-bold tracking-widest text-white">
              {ARCHITECT_PROFILE.codename}
            </div>
            <div className="font-mono text-[10px] tracking-wider text-cyan-400/80">
              MARK VII // UTC {clock}
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-5 font-mono text-xs tracking-wider text-slate-400">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-cyan-300 transition-colors py-1 border-b border-transparent hover:border-cyan-400/60"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            onClick={onSpeakBrief}
            title="J.A.R.V.I.S. Audio Briefing"
            className={`px-2.5 py-1.5 rounded border font-mono text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer ${
              voiceActive
                ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-300'
                : 'bg-stark-panel border-cyan-500/25 text-cyan-300 hover:border-cyan-400/60'
            }`}
          >
            {voiceActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden xl:inline">J.A.R.V.I.S.</span>
          </button>

          <button
            onClick={onToggleOverdrive}
            title="Toggle Reactor Overdrive"
            className={`px-2.5 py-1.5 rounded border font-mono text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer ${
              overdrive
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.35)]'
                : 'bg-stark-panel border-slate-700 text-slate-300 hover:border-amber-400/60 hover:text-amber-300'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">{overdrive ? 'OVERDRIVE' : 'NOMINAL'}</span>
          </button>

          <button
            onClick={onOpenPalette}
            title="Open Command Palette (Ctrl/Cmd + K)"
            className="px-2.5 py-1.5 rounded border border-slate-700 bg-stark-panel text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300 font-mono text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Command className="w-3.5 h-3.5" />
            <span>⌘K</span>
          </button>

          <button
            onClick={onOpenResume}
            className="px-3.5 py-1.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 text-cyan-200 font-mono text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>DOSSIER</span>
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-cyan-300 hover:text-white cursor-pointer"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-cyan-500/20 bg-stark-panel px-4 py-4 space-y-2 font-mono text-xs">
          <div className="grid grid-cols-2 gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded border border-cyan-500/15 bg-stark-void/70 text-slate-300 hover:text-cyan-300"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="flex-1 py-2 rounded border border-slate-700 text-slate-200"
            >
              ⌘K Palette
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2 rounded bg-cyan-500/20 border border-cyan-400/60 text-cyan-200 font-bold"
            >
              View Dossier
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
