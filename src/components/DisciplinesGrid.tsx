import React from 'react';
import { DISCIPLINES } from '../data/portfolioData';
import { DomainFocus } from '../types';

interface DisciplinesGridProps {
  focus: DomainFocus;
  onSelectFocus: (f: DomainFocus) => void;
}

export const DisciplinesGrid: React.FC<DisciplinesGridProps> = ({ focus, onSelectFocus }) => {
  return (
    <section id="vision" className="py-24 lg:py-32 bg-black border-b border-[#161820]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 space-y-24">
        {/* Eternal-style Vision & Mission Statement Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-mono tracking-widest uppercase text-[#7293F3]">Vision</div>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight text-white leading-tight">
              Physical hardware and cloud software moving as a{' '}
              <span className="font-semibold">single system</span>.
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-mono tracking-widest uppercase text-zinc-500">Mission</div>
            <p className="text-lg sm:text-xl font-light text-zinc-400 leading-relaxed">
              From shop-floor sorting robotics, volumetric sensors, and PLC loops to zero-dependency
              Go daemons and Kubernetes clusters—build engineering foundations that stay measurable,
              observable, and resilient at scale.
            </p>
          </div>
        </div>

        {/* 3 Clean Pillar Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {DISCIPLINES.map((item) => {
            const active = focus === 'ALL' || focus === item.id;
            return (
              <div
                key={item.id}
                onClick={() => onSelectFocus(focus === item.id ? 'ALL' : item.id)}
                className={`eternal-card rounded-none p-8 cursor-pointer flex flex-col justify-between transition-opacity ${
                  active ? 'opacity-100' : 'opacity-40 hover:opacity-80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-zinc-500">{item.number}</span>
                    <span className="font-mono text-xs text-[#7293F3]">{item.metricValue}</span>
                  </div>

                  <h3 className="text-2xl font-medium text-white mb-2">{item.title}</h3>
                  <p className="text-sm font-light text-zinc-400 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <ul className="space-y-2.5 text-xs font-light text-zinc-300">
                    {item.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5">
                        <span className="text-[#7293F3] mt-0.5">—</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-[#151821] text-xs font-light text-zinc-500">
                  {item.subtitle}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
