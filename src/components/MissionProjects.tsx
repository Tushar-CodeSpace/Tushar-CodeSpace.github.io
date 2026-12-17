import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink, Layers } from 'lucide-react';
import { PROJECTS } from '../data/starkData';
import { ProjectCategory, StarkProject } from '../types';

interface MissionProjectsProps {
  onSelectProject: (p: StarkProject) => void;
}

const CATEGORIES: ProjectCategory[] = ['ALL', 'SYSTEMS & GO', 'ROBOTICS & PLC', 'CLOUD & DEVOPS'];

export const MissionProjects: React.FC<MissionProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<ProjectCategory>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible = filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const copyInstall = (e: React.MouseEvent, id: string, cmd: string) => {
    e.stopPropagation();
    void navigator.clipboard?.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const badgeStyle = (accent: StarkProject['accent']) => {
    switch (accent) {
      case 'amber':
        return 'bg-amber-500/10 text-amber-300 border-amber-400/35';
      case 'emerald':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-400/35';
      case 'sky':
        return 'bg-sky-500/10 text-sky-300 border-sky-400/35';
      default:
        return 'bg-cyan-500/10 text-cyan-300 border-cyan-400/35';
    }
  };

  return (
    <section id="systems" className="py-20 border-b border-cyan-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div>
            <div className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
              // MARK SERIES DEPLOYMENTS
            </div>
            <h2 className="font-hud text-2xl sm:text-4xl font-bold text-white tracking-tight">
              ENGINEERED SYSTEMS &amp; ROBOTICS
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded font-mono text-xs border transition-all cursor-pointer ${
                    active
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-stark-panel border-slate-800 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((proj) => (
            <div
              key={proj.id}
              onClick={() => onSelectProject(proj)}
              className="hud-panel rounded-2xl p-6 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-mono text-[11px] tracking-widest text-slate-400">
                    {proj.code}
                  </span>
                  <span className={`px-2.5 py-1 rounded border font-mono text-[10px] font-semibold ${badgeStyle(proj.accent)}`}>
                    {proj.category}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-hud text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {proj.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-300 shrink-0 transition-colors" />
                </div>

                <p className="text-sm text-slate-300/90 leading-relaxed mb-5">{proj.summary}</p>

                {/* Data Pipeline Strip */}
                <div className="bg-stark-void/80 border border-slate-800/90 rounded-xl p-3 mb-5">
                  <div className="font-mono text-[10px] text-slate-500 mb-2 flex items-center gap-1.5">
                    <Layers className="w-3 h-3 text-cyan-400" />
                    <span>SIGNAL TOPOLOGY</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                    {proj.pipeline.map((step, i) => (
                      <React.Fragment key={step}>
                        <span className="px-2 py-0.5 rounded bg-stark-surface border border-cyan-500/20 text-cyan-200">
                          {step}
                        </span>
                        {i < proj.pipeline.length - 1 && <span className="text-slate-600">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {proj.liveCommand && (
                  <div
                    onClick={(e) => copyInstall(e, proj.id, proj.liveCommand!)}
                    className="mb-4 bg-emerald-950/25 border border-emerald-500/30 hover:border-emerald-400/60 rounded-lg px-3 py-2 flex items-center justify-between gap-2 font-mono text-[11px] text-emerald-300"
                    title="Copy install command"
                  >
                    <code className="truncate">$ {proj.liveCommand}</code>
                    {copiedId === proj.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-emerald-400/80 shrink-0" />
                    )}
                  </div>
                )}
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4 font-mono text-[11px]">
                    {proj.metrics.slice(0, 2).map((m) => (
                      <span key={m.label} className="text-slate-400">
                        {m.label}: <strong className="text-cyan-300">{m.value}</strong>
                      </span>
                    ))}
                  </div>

                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono text-xs text-cyan-300 hover:text-white inline-flex items-center gap-1"
                  >
                    <span>SOURCE</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
