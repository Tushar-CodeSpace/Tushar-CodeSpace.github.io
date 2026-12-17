import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { SERVICE_RECORDS } from '../data/starkData';

export const ServiceTimeline: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(SERVICE_RECORDS[0].id);

  return (
    <section id="service" className="py-20 border-b border-cyan-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <div className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
            // FIELD OPERATIONS RECORD
          </div>
          <h2 className="font-hud text-2xl sm:text-4xl font-bold text-white tracking-tight">
            DEPLOYMENT &amp; AUTOMATION HISTORY
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l border-cyan-500/30 space-y-6">
          {SERVICE_RECORDS.map((rec, idx) => {
            const isOpen = expandedId === rec.id;
            return (
              <div key={rec.id} className="relative">
                {/* Timeline node */}
                <span
                  className={`absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full border-2 ${
                    idx === 0
                      ? 'bg-cyan-400 border-stark-void shadow-[0_0_12px_#00e5ff]'
                      : 'bg-stark-panel border-cyan-400/70'
                  }`}
                />

                <div
                  onClick={() => setExpandedId(isOpen ? '' : rec.id)}
                  className="hud-panel rounded-2xl p-6 cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5 font-mono text-[11px]">
                        <span className="text-cyan-300 font-semibold">{rec.code}</span>
                        <span className="text-slate-600">|</span>
                        <span className="text-amber-300">{rec.period}</span>
                        <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/25 text-cyan-200 text-[10px]">
                          {rec.focusTag}
                        </span>
                      </div>
                      <h3 className="font-hud text-xl font-bold text-white">
                        {rec.role} <span className="text-cyan-300">@ {rec.company}</span>
                      </h3>
                    </div>

                    <button
                      type="button"
                      className="self-start sm:self-center p-2 rounded border border-slate-800 text-cyan-300 hover:border-cyan-400/60"
                      aria-label="Toggle deployment details"
                    >
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {rec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="text-cyan-400 font-mono mt-0.5">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {isOpen && (
                    <div className="mt-5 pt-4 border-t border-cyan-500/15 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {rec.highlights.map((hl) => (
                          <div
                            key={hl}
                            className="bg-stark-void/80 border border-emerald-500/25 rounded-xl p-3 flex items-start gap-2.5 text-xs text-emerald-200"
                          >
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {rec.stack.map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 font-mono text-[11px] text-cyan-200"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
