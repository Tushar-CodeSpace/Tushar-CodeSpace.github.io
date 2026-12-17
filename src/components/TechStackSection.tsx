import React from 'react';
import { STACK_CATEGORIES } from '../data/portfolioData';

export const TechStackSection: React.FC = () => {
  return (
    <section id="stack" className="py-24 lg:py-32 bg-black border-b border-[#161820]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-white">
            Technical capabilities
          </h2>
          <p className="text-sm font-light text-zinc-400 max-w-md">
            Production technologies across compiled backends, edge hardware, and cloud platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STACK_CATEGORIES.map((cat) => (
            <div key={cat.title} className="eternal-card rounded-none p-6 sm:p-7">
              <h3 className="text-lg font-medium text-white">{cat.title}</h3>
              <p className="text-xs font-light text-zinc-500 mt-1 mb-6 pb-4 border-b border-[#161820]">
                {cat.subtitle}
              </p>

              <div className="space-y-3">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-2 text-xs font-light text-zinc-300"
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                      {item.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
