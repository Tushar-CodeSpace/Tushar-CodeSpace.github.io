import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  return (
    <section id="experience" className="py-24 lg:py-32 bg-black border-b border-[#161820]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 space-y-24">
        {/* Eternal "At a glance" clean KPI bar */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-white">
              Impact at a glance
            </h2>
            <p className="text-base font-light text-zinc-400 max-w-md">
              Production engineering across automated fulfillment robotics and distributed cloud infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 border-t border-b border-[#161820] divide-y lg:divide-y-0 lg:divide-x divide-[#161820]">
            {PROFILE.metrics.map((m) => (
              <div key={m.label} className="py-8 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  {m.value}
                </div>
                <div className="text-xs font-light text-zinc-400 mt-2">{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Expandable Career Timeline */}
        <div>
          <div className="mb-10">
            <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-white">
              Career progression
            </h3>
          </div>

          <div className="divide-y divide-[#161820] border-t border-b border-[#161820]">
            {EXPERIENCES.map((exp) => {
              const isOpen = expandedId === exp.id;
              return (
                <div
                  key={exp.id}
                  onClick={() => setExpandedId(isOpen ? '' : exp.id)}
                  className="py-8 cursor-pointer group transition-colors hover:bg-[#050608] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-none"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                    <div className="lg:col-span-3 font-mono text-xs text-zinc-400 pt-1">
                      {exp.period}
                    </div>

                    <div className="lg:col-span-8 space-y-3">
                      <div>
                        <div className="text-xs font-normal text-[#7293F3] mb-1">
                          {exp.domain}
                        </div>
                        <h4 className="text-xl sm:text-2xl font-medium text-white group-hover:text-[#7293F3] transition-colors">
                          {exp.role} <span className="font-light text-zinc-400">— {exp.company}</span>
                        </h4>
                      </div>

                      <ul className="space-y-2 text-sm font-light text-zinc-400">
                        {exp.summaryPoints.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>

                      {isOpen && (
                        <div className="pt-4 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {exp.impactMetrics.map((imp) => (
                              <div
                                key={imp}
                                className="bg-[#07080b] border border-[#1a1d26] rounded-none p-3.5 text-xs font-light text-zinc-200"
                              >
                                {imp}
                              </div>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-0.5 rounded-none bg-black border border-[#1c202a] text-[11px] font-light text-zinc-400"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-1 flex justify-end text-zinc-500 group-hover:text-white pt-1">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
