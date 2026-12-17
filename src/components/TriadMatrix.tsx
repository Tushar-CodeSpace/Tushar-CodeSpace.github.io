import React from 'react';
import { Bot, CheckCircle2, Cpu, Server } from 'lucide-react';
import { TRIAD_PILLARS } from '../data/starkData';
import { DomainFocus } from '../types';

interface TriadMatrixProps {
  focus: DomainFocus;
  onSelectFocus: (f: DomainFocus) => void;
}

export const TriadMatrix: React.FC<TriadMatrixProps> = ({ focus, onSelectFocus }) => {
  const iconFor = (id: string) => {
    if (id === 'IT') return <Server className="w-5 h-5 text-cyan-300" />;
    if (id === 'ROBOTICS') return <Bot className="w-5 h-5 text-amber-300" />;
    return <Cpu className="w-5 h-5 text-emerald-300" />;
  };

  return (
    <section id="triad" className="py-20 border-b border-cyan-500/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
              // ARCHITECTURAL CONVERGENCE
            </div>
            <h2 className="font-hud text-2xl sm:text-4xl font-bold text-white tracking-tight">
              THE TRIAD: <span className="text-cyan-300">IT</span> +{' '}
              <span className="text-amber-300">ROBOTICS</span> +{' '}
              <span className="text-emerald-300">AUTOMATION</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-400 max-w-md">
            From millisecond PLC sorting loops and volumetric scanners to zero-CGO Go daemons and cloud Kubernetes fleets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TRIAD_PILLARS.map((pillar) => {
            const highlighted = focus === 'ALL' || focus === pillar.id;
            const ringStyle =
              pillar.accent === 'amber'
                ? 'border-amber-400/50 shadow-[0_0_30px_-10px_rgba(245,158,11,0.35)]'
                : pillar.accent === 'emerald'
                  ? 'border-emerald-400/50 shadow-[0_0_30px_-10px_rgba(16,185,129,0.35)]'
                  : 'border-cyan-400/50 shadow-[0_0_30px_-10px_rgba(0,229,255,0.35)]';

            return (
              <div
                key={pillar.id}
                onClick={() => onSelectFocus(focus === pillar.id ? 'ALL' : pillar.id)}
                className={`hud-panel rounded-2xl p-6 cursor-pointer flex flex-col justify-between transition-all ${
                  highlighted ? ringStyle : 'opacity-45 hover:opacity-85'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[11px] tracking-widest text-slate-400">
                      {pillar.code}
                    </span>
                    <div className="p-2.5 rounded-xl bg-stark-void/90 border border-slate-800">
                      {iconFor(pillar.id)}
                    </div>
                  </div>

                  <h3 className="font-hud text-xl font-bold text-white mb-1">{pillar.title}</h3>
                  <div className="font-mono text-xs text-cyan-300/90 mb-4">{pillar.subtitle}</div>
                  <p className="text-sm text-slate-300/90 leading-relaxed mb-5">
                    {pillar.description}
                  </p>

                  <ul className="space-y-2.5">
                    {pillar.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/90 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-slate-500">{pillar.telemetryLabel}</span>
                  <span className="text-cyan-300 font-semibold">{pillar.telemetryValue}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
