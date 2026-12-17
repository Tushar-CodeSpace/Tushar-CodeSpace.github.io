import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE, TELEMETRY_NODES } from '../data/portfolioData';
import { DomainFocus } from '../types';

interface HeroSectionProps {
  focus: DomainFocus;
  onChangeFocus: (f: DomainFocus) => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  focus,
  onChangeFocus,
  onOpenContact,
}) => {
  const [pointer, setPointer] = useState({ x: 55, y: 42 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-[calc(100dvh-76px)] flex flex-col justify-center overflow-hidden bg-black border-b border-[#161820]"
    >
      {/* Subtle architectural line grid revealed by cursor spotlight — Pitch Black dark adaptation */}
      <div
        className="absolute inset-0 eternal-grid-bg pointer-events-none transition-opacity duration-500"
        style={{
          WebkitMaskImage: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 42%, transparent 78%)`,
          maskImage: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 42%, transparent 78%)`,
        }}
      />

      {/* Ambient Pitch Black Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(114,147,243,0.08),_transparent_60%)] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-10 py-20 lg:py-24 relative z-10">
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-light tracking-wide text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{PROFILE.name}</span>
            <span className="text-zinc-600">—</span>
            <span className="text-[#7293F3] font-normal">IT, Robotics &amp; Automation</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extralight tracking-tight text-white leading-[1.08]">
            Powering reliable systems across{' '}
            <span className="font-semibold text-white">software</span>,{' '}
            <span className="font-semibold text-[#7293F3]">robotics</span>, and{' '}
            <span className="font-semibold text-white">automation</span>.
          </h1>

          <p className="text-base sm:text-xl font-light text-zinc-400 leading-relaxed max-w-2xl">
            {PROFILE.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#systems"
              className="px-7 py-3.5 rounded-none bg-white hover:bg-zinc-200 text-black text-sm font-medium inline-flex items-center gap-2.5 transition-colors"
            >
              <span>Explore systems</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenContact}
              className="px-7 py-3.5 rounded-none border border-[#232734] bg-[#07080b] hover:border-[#7293F3] text-white text-sm font-light transition-colors cursor-pointer"
            >
              Get in touch
            </button>
          </div>
        </div>

        {/* Quiet bottom telemetry bar matching Eternal's spacious bottom edge */}
        <div className="mt-16 lg:mt-24 pt-8 border-t border-[#161820] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex flex-wrap gap-2">
            {(['ALL', 'IT', 'ROBOTICS', 'AUTOMATION'] as DomainFocus[]).map((lens) => {
              const active = focus === lens;
              return (
                <button
                  key={lens}
                  onClick={() => onChangeFocus(lens)}
                  className={`px-3.5 py-1.5 rounded-none text-xs transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#7293F3]/15 border-[#7293F3] text-white font-medium'
                      : 'bg-transparent border-[#1b1e28] text-zinc-500 hover:text-zinc-200 font-light'
                  }`}
                >
                  {lens === 'ALL'
                    ? 'All disciplines'
                    : lens === 'IT'
                      ? 'IT & Cloud'
                      : lens === 'ROBOTICS'
                        ? 'Robotics'
                        : 'Automation'}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TELEMETRY_NODES.map((n) => {
              const dim = focus !== 'ALL' && n.layer !== focus;
              return (
                <div
                  key={n.id}
                  className={`transition-opacity duration-300 ${dim ? 'opacity-30' : 'opacity-100'}`}
                >
                  <div className="font-mono text-[11px] text-zinc-500 truncate">{n.name}</div>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-sm font-medium text-white">{n.latencyMs.toFixed(1)}ms</span>
                    <span className="text-[11px] text-emerald-400">{n.status}</span>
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
