import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Pause,
  Play,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types';

interface ProjectsGridProps {
  onSelectProject: (p: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['ALL', 'Systems & Native', 'Robotics & PLC', 'Cloud & DevOps'];
const AUTOPLAY_MS = 6500;

const ACCENT_STYLES: Record<
  ProjectItem['accent'],
  { dot: string; text: string; border: string; bar: string }
> = {
  sky: {
    dot: 'bg-sky-400',
    text: 'text-sky-400',
    border: 'border-sky-400/35',
    bar: 'bg-sky-400',
  },
  emerald: {
    dot: 'bg-emerald-400',
    text: 'text-emerald-400',
    border: 'border-emerald-400/35',
    bar: 'bg-emerald-400',
  },
  amber: {
    dot: 'bg-amber-400',
    text: 'text-amber-400',
    border: 'border-amber-400/35',
    bar: 'bg-amber-400',
  },
  indigo: {
    dot: 'bg-[#7293F3]',
    text: 'text-[#7293F3]',
    border: 'border-[#7293F3]/40',
    bar: 'bg-[#7293F3]',
  },
};

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({ onSelectProject }) => {
  const [category, setCategory] = useState<ProjectCategory>('ALL');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [autoplay, setAutoplay] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const dragStartX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const visible = useMemo(
    () => (category === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === category)),
    [category]
  );

  const count = visible.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const current = visible[safeIndex];
  const accent = ACCENT_STYLES[current?.accent ?? 'indigo'];

  const goTo = useCallback(
    (nextIdx: number, dir?: 'next' | 'prev') => {
      if (count <= 1) return;
      const normalized = ((nextIdx % count) + count) % count;
      setDirection(dir ?? (nextIdx >= safeIndex ? 'next' : 'prev'));
      setActiveIndex(normalized);
    },
    [count, safeIndex]
  );

  const handleNext = useCallback(() => goTo(safeIndex + 1, 'next'), [goTo, safeIndex]);
  const handlePrev = useCallback(() => goTo(safeIndex - 1, 'prev'), [goTo, safeIndex]);

  const handleCategoryChange = (cat: ProjectCategory) => {
    setCategory(cat);
    setDirection('next');
    setActiveIndex(0);
  };

  // Auto-advance timer (resets cleanly whenever activeIndex/category/pause changes)
  useEffect(() => {
    if (!autoplay || isPaused || count <= 1) return;
    const timer = window.setTimeout(() => {
      handleNext();
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, isPaused, count, safeIndex, category, handleNext]);

  // Keyboard navigation when focused inside the slider section
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  // Pointer/touch swipe support
  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const copyCommand = (e: React.MouseEvent, id: string, cmd: string) => {
    e.stopPropagation();
    void navigator.clipboard?.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  if (!current) return null;

  const formattedIdx = String(safeIndex + 1).padStart(2, '0');
  const formattedTotal = String(count).padStart(2, '0');

  return (
    <section
      id="systems"
      ref={sectionRef}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="py-24 lg:py-32 bg-black border-b border-[#161820] focus:outline-none"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7293F3] mb-3">
              Selected Work · {formattedIdx} / {formattedTotal}
            </div>
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-white">
              Engineered systems
            </h2>
          </div>

          <div className="space-y-4 max-w-xl">
            <p className="text-base font-light text-zinc-400 leading-relaxed">
              Independent platforms and tools built across compiled Rust and Go systems, automated
              warehouse robotics, and cloud infrastructure.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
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

        {/* Single-Project Spotlight Stage */}
        <div
          className="relative border border-[#1a1d26] bg-[#050608] overflow-hidden select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          {/* Top hairline autoplay progress bar */}
          <div className="h-[2px] w-full bg-[#13161f] overflow-hidden">
            {autoplay && count > 1 && (
              <div
                key={`${category}-${safeIndex}-${isPaused ? 'p' : 'r'}`}
                className={`h-full ${accent.bar} ${isPaused ? 'opacity-40' : 'slider-progress-fill'}`}
                style={{
                  animationDuration: `${AUTOPLAY_MS}ms`,
                  animationPlayState: isPaused ? 'paused' : 'running',
                }}
              />
            )}
          </div>

          {/* Animated Slide Body */}
          <div
            key={`${category}-${current.id}`}
            className={`grid grid-cols-1 lg:grid-cols-12 min-h-[440px] ${
              direction === 'next' ? 'slider-enter-next' : 'slider-enter-prev'
            }`}
          >
            {/* Left Editorial Narrative (7 cols) */}
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-14 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                  <div className="inline-flex items-center gap-2.5">
                    <span className={`w-2 h-2 ${accent.dot}`} />
                    <span className={`text-xs font-mono uppercase tracking-wider ${accent.text}`}>
                      {current.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 tracking-wider">
                    SYSTEM {formattedIdx} OF {formattedTotal}
                  </span>
                </div>

                <h3
                  onClick={() => onSelectProject(current)}
                  className="text-3xl sm:text-5xl font-light tracking-tight text-white hover:text-[#7293F3] transition-colors mb-5 cursor-pointer"
                >
                  {current.title}
                </h3>

                <p className="text-base sm:text-lg font-light text-zinc-400 leading-relaxed max-w-2xl mb-7">
                  {current.summary}
                </p>

                {/* Highlight bullet preview */}
                <ul className="space-y-2 mb-8">
                  {current.features.slice(0, 2).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm font-light text-zinc-300"
                    >
                      <span className={`mt-2 w-1.5 h-[1px] shrink-0 ${accent.dot}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {current.installCommand && (
                  <div
                    onClick={(e) => copyCommand(e, current.id, current.installCommand!)}
                    className="mb-8 max-w-xl bg-black border border-[#1d212b] hover:border-[#7293F3]/60 px-4 py-3 flex items-center justify-between gap-3 font-mono text-xs text-zinc-300 cursor-pointer transition-colors"
                    title="Copy install command"
                  >
                    <code className="truncate">$ {current.installCommand}</code>
                    {copiedId === current.id ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px] shrink-0">
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </span>
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    )}
                  </div>
                )}
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#141720]">
                <button
                  onClick={() => onSelectProject(current)}
                  className="px-6 py-3 bg-white hover:bg-zinc-200 text-black text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer group"
                >
                  <span>Explore architecture</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <a
                  href={current.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="px-5 py-3 border border-[#232734] bg-transparent hover:border-[#7293F3] text-zinc-200 text-sm font-light inline-flex items-center gap-2 transition-colors"
                >
                  <span>View source</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                </a>
              </div>
            </div>

            {/* Right Architectural Blueprint Panel (5 cols) */}
            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#161922] bg-black/70 relative flex flex-col justify-between p-8 sm:p-10 overflow-hidden">
              <div className="absolute inset-0 eternal-grid-bg opacity-25 pointer-events-none" />

              {/* Metrics Strip */}
              <div className="relative z-10 mb-8">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-3">
                  Key Telemetry
                </div>
                <div className="grid grid-cols-3 border border-[#1c202b] bg-[#07080c]/90 divide-x divide-[#1c202b]">
                  {current.metrics.map((m) => (
                    <div key={m.label} className="p-3.5">
                      <div className="font-mono text-sm sm:text-base font-medium text-white truncate">
                        {m.value}
                      </div>
                      <div className="text-[10px] font-light text-zinc-500 mt-0.5 truncate">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Flow Schematic */}
              <div className="relative z-10 mb-8 flex-1 flex flex-col justify-center">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-3">
                  System Pipeline
                </div>
                <div className="space-y-0">
                  {current.architecture.map((step, i) => (
                    <React.Fragment key={step}>
                      <div
                        className={`px-4 py-2.5 bg-[#080a0f]/95 border ${
                          i === 0 || i === current.architecture.length - 1
                            ? accent.border
                            : 'border-[#1c202b]'
                        } flex items-center justify-between gap-3`}
                      >
                        <span className="font-mono text-xs text-zinc-200">{step}</span>
                        <span className="font-mono text-[10px] text-zinc-600">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      {i < current.architecture.length - 1 && (
                        <div className="flex items-center pl-5 h-3.5">
                          <span className="w-[1px] h-full bg-[#262b38]" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div className="relative z-10 flex flex-wrap gap-1.5">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-[#07080c] border border-[#1a1e28] font-mono text-[10px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Control Bar: Prev/Next + Autoplay + Interactive Rail */}
          <div className="border-t border-[#161922] bg-[#040507] px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Numbered quick-jump rail */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
              {visible.map((proj, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={proj.id}
                    onClick={() => goTo(idx)}
                    aria-label={`Show ${proj.title}`}
                    className={`relative px-3 py-2 text-xs whitespace-nowrap transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-[#0c0f16] border-[#7293F3]/60 text-white font-medium'
                        : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-200 hover:border-[#1d212b] font-light'
                    }`}
                  >
                    <span className="font-mono text-[10px] mr-1.5 opacity-60">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{proj.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Playback & Arrow Controls */}
            {count > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setAutoplay((v) => !v)}
                  aria-label={autoplay ? 'Pause auto-slide' : 'Resume auto-slide'}
                  title={autoplay ? 'Pause auto-slide' : 'Resume auto-slide'}
                  className="w-9 h-9 border border-[#1f2330] hover:border-[#7293F3] text-zinc-400 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  {autoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-9 h-9 border border-[#1f2330] hover:border-[#7293F3] text-zinc-300 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-9 h-9 border border-[#1f2330] hover:border-[#7293F3] text-zinc-300 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
