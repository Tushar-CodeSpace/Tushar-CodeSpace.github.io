import React from 'react';
import { ARSENAL_GROUPS } from '../data/starkData';

export const TechArsenal: React.FC = () => {
  const tierBadge = (tier: 'CORE' | 'ACTIVE' | 'DEPLOYED') => {
    switch (tier) {
      case 'CORE':
        return 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40';
      case 'DEPLOYED':
        return 'bg-amber-500/15 text-amber-300 border-amber-400/40';
      default:
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40';
    }
  };

  return (
    <section id="arsenal" className="py-20 border-b border-cyan-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
              // CAPABILITY ARSENAL
            </div>
            <h2 className="font-hud text-2xl sm:text-4xl font-bold text-white tracking-tight">
              TECH STACK &amp; CONTROL MATRIX
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-400">
            Production-hardened across edge hardware, cloud Kubernetes clusters, and Go binaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ARSENAL_GROUPS.map((grp) => (
            <div key={grp.sector} className="hud-panel rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-slate-400 mb-2">
                  <span>{grp.code}</span>
                  <span className="text-cyan-400">READY</span>
                </div>
                <h3 className="font-hud text-base font-bold text-white mb-4 pb-3 border-b border-slate-800">
                  {grp.sector}
                </h3>

                <div className="space-y-2.5">
                  {grp.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-2 bg-stark-void/75 border border-slate-800/80 rounded-lg px-3 py-2"
                    >
                      <span className="text-xs text-slate-200 font-medium">{item.name}</span>
                      <span className={`px-1.5 py-0.5 rounded border font-mono text-[9px] font-bold shrink-0 ${tierBadge(item.tier)}`}>
                        {item.tier}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
