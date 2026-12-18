import React, { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types';

interface ProjectsGridProps {
  onSelectProject: (p: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['ALL', 'Systems & Native', 'Robotics & PLC', 'Cloud & DevOps'];

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({ onSelectProject }) => {
  const [category, setCategory] = useState<ProjectCategory>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible = category === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  const copyCommand = (e: React.MouseEvent, id: string, cmd: string) => {
    e.stopPropagation();
    void navigator.clipboard?.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section id="systems" className="py-24 lg:py-32 bg-black border-b border-[#161820]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        {/* Eternal-style split editorial header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-white">
            Engineered systems
          </h2>

          <div className="space-y-4 max-w-xl">
            <p className="text-base font-light text-zinc-400 leading-relaxed">
              Independent platforms and tools built across compiled Rust and Go systems, automated
              warehouse robotics, and cloud infrastructure.
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-none text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-black border-white font-medium'
                        : 'bg-transparent border-[#1d202b] text-zinc-400 hover:text-white font-light'
                    }`}
                  >
                    {cat === 'ALL' ? 'All' : cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean dark editorial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((proj) => (
            <div
              key={proj.id}
              onClick={() => onSelectProject(proj)}
              className="eternal-card rounded-none p-7 sm:p-8 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="text-xs font-normal tracking-wide text-[#7293F3]">
                    {proj.category}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {proj.metrics[0]?.value}
                  </span>
                </div>

                <h3 className="text-2xl font-medium tracking-tight text-white group-hover:text-[#7293F3] transition-colors mb-3">
                  {proj.title}
                </h3>

                <p className="text-sm font-light text-zinc-400 leading-relaxed mb-6">
                  {proj.summary}
                </p>

                {proj.installCommand && (
                  <div
                    onClick={(e) => copyCommand(e, proj.id, proj.installCommand!)}
                    className="mb-6 bg-black border border-[#1d212b] hover:border-[#7293F3]/50 rounded-none px-3.5 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-300"
                    title="Copy command"
                  >
                    <code className="truncate">{proj.installCommand}</code>
                    {copiedId === proj.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    )}
                  </div>
                )}
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {proj.tags.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-none bg-black border border-[#1a1d26] text-[11px] font-light text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#151821] flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-white font-normal group-hover:text-[#7293F3] transition-colors">
                    <span>Explore architecture</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>

                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-zinc-500 hover:text-white inline-flex items-center gap-1"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3 h-3" />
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
