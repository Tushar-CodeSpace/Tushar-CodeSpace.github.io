import React from 'react';
import { ArrowRight, Bot, Cpu, Mail, Radio, Server } from 'lucide-react';
import { ARCHITECT_PROFILE } from '../data/starkData';
import { DomainFocus } from '../types';
import { ArcReactorCanvas } from './ArcReactorCanvas';

interface HeroHudProps {
  focus: DomainFocus;
  onChangeFocus: (f: DomainFocus) => void;
  overdrive: boolean;
  onPulseReactor: () => void;
  onOpenContact: () => void;
}

const FOCUS_OPTIONS: Array<{ id: DomainFocus; label: string; icon: React.ReactNode }> = [
  { id: 'ALL', label: 'ALL SYSTEMS', icon: <Radio className="w-3.5 h-3.5" /> },
  { id: 'IT', label: 'IT & CLOUD', icon: <Server className="w-3.5 h-3.5" /> },
  { id: 'ROBOTICS', label: 'ROBOTICS', icon: <Bot className="w-3.5 h-3.5" /> },
  { id: 'AUTOMATION', label: 'AUTOMATION', icon: <Cpu className="w-3.5 h-3.5" /> },
];

export const HeroHud: React.FC<HeroHudProps> = ({
  focus,
  onChangeFocus,
  overdrive,
  onPulseReactor,
  onOpenContact,
}) => {
  return (
    <section id="hud" className="relative pt-10 pb-20 border-b border-cyan-500/15 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,229,255,0.12),_transparent_55%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(245,158,11,0.08),_transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Identity & Command Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3 py-1.5 rounded border border-cyan-400/30 bg-cyan-500/10 font-mono text-[11px] tracking-wider text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>J.A.R.V.I.S. // NEURAL HUD ONLINE</span>
              <span className="text-slate-500">|</span>
              <span className="text-amber-300">{ARCHITECT_PROFILE.inspiration.toUpperCase()}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs tracking-[0.22em] text-cyan-400/90 uppercase">
                {ARCHITECT_PROFILE.location} • {ARCHITECT_PROFILE.availability}
              </p>
              <h1 className="font-hud text-3xl sm:text-5xl xl:text-6xl font-black tracking-tight text-white leading-[1.08] text-hud-glow">
                {ARCHITECT_PROFILE.fullName}
              </h1>
              <div className="font-tech text-xl sm:text-2xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-amber-300">
                IT • ROBOTICS • INDUSTRIAL AUTOMATION ARCHITECT
              </div>
            </div>

            <p className="text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-2xl">
              {ARCHITECT_PROFILE.heroSummary}
            </p>

            {/* Interactive Subsystem Mode Switcher */}
            <div className="space-y-2">
              <div className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                Telemetry Focus Filter (Updates Core &amp; Triad)
              </div>
              <div className="flex flex-wrap gap-2">
                {FOCUS_OPTIONS.map((opt) => {
                  const active = focus === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => onChangeFocus(opt.id)}
                      className={`px-3 py-2 rounded font-mono text-xs flex items-center gap-1.5 border transition-all cursor-pointer ${
                        active
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_16px_rgba(0,229,255,0.28)]'
                          : 'bg-stark-panel/80 border-slate-800 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-200'
                      }`}
                    >
                      {opt.icon}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#systems"
                className="hud-chamfer px-6 py-3 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-hud text-xs font-bold tracking-wider flex items-center gap-2 transition-all shadow-[0_0_24px_rgba(0,229,255,0.35)]"
              >
                <span>INSPECT DEPLOYED SYSTEMS</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#jarvis"
                className="px-5 py-3 rounded border border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 font-mono text-xs font-semibold tracking-wider transition-all"
              >
                OPEN J.A.R.V.I.S. CONSOLE
              </a>

              <button
                onClick={onOpenContact}
                className="px-5 py-3 rounded border border-cyan-500/30 bg-stark-panel hover:border-cyan-400 text-cyan-200 font-mono text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>UPLINK</span>
              </button>
            </div>
          </div>

          {/* Right Holographic Arc Core Pod */}
          <div className="lg:col-span-5">
            <div className="hud-panel rounded-2xl p-4 sm:p-5 relative overflow-hidden">
              <div className="flex items-center justify-between font-mono text-[11px] border-b border-cyan-500/20 pb-2.5 mb-3">
                <span className="text-cyan-300 font-semibold">STARK // HOLO-TELEMETRY CORE</span>
                <span className={overdrive ? 'text-amber-300 animate-pulse' : 'text-emerald-400'}>
                  ● {overdrive ? 'SURGE ACTIVE' : 'SYNCHRONIZED'}
                </span>
              </div>

              <ArcReactorCanvas focus={focus} overdrive={overdrive} onPulse={onPulseReactor} />

              <div className="mt-3 pt-3 border-t border-cyan-500/15 grid grid-cols-3 gap-2 font-mono text-[10px]">
                <div className="bg-stark-void/80 border border-slate-800 rounded p-2">
                  <div className="text-slate-500">PRIMARY STACK</div>
                  <div className="text-cyan-300 font-bold mt-0.5">Go • Python • K8s</div>
                </div>
                <div className="bg-stark-void/80 border border-slate-800 rounded p-2">
                  <div className="text-slate-500">HARDWARE</div>
                  <div className="text-amber-300 font-bold mt-0.5">PLC • SCADA • DWS</div>
                </div>
                <div className="bg-stark-void/80 border border-slate-800 rounded p-2">
                  <div className="text-slate-500">PROFILE</div>
                  <div className="text-emerald-300 font-bold mt-0.5">@Tushar-CodeSpace</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Metrics Bar */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {ARCHITECT_PROFILE.stats.map((st) => (
            <div
              key={st.label}
              className="hud-panel rounded-xl px-4 py-3 flex flex-col justify-between border-l-2 border-l-cyan-400"
            >
              <div className="font-mono text-[10px] tracking-widest text-slate-400">{st.label}</div>
              <div className="font-hud text-xl sm:text-2xl font-bold text-white mt-1">{st.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
