import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Pause,
  Play,
  Terminal,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';

interface ProjectsGridProps {
  onSelectProject: (p: ProjectItem) => void;
}

const AUTOPLAY_MS = 7500;

interface BladeTheme {
  accentText: string;
  accentDot: string;
  accentLine: string;
  glowBg: string;
  activeBorder: string;
  badgeBg: string;
  codeName: string;
  terminalLines: { prompt?: string; out: string; tone?: 'ok' | 'dim' | 'accent' }[];
}

const BLADE_THEMES: Record<string, BladeTheme> = {
  geckoo: {
    accentText: 'text-emerald-400',
    accentDot: 'bg-emerald-400',
    accentLine: 'bg-emerald-400',
    glowBg: 'radial-gradient(520px circle at 85% 15%, rgba(16,185,129,0.16), transparent 62%)',
    activeBorder: 'border-emerald-400/35',
    badgeBg: 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300',
    codeName: 'GO · SYSTEMD · OBSERVABILITY',
    terminalLines: [
      { prompt: '$ sudo systemctl status geckoo', out: 'active (running) · /run/geckoo/geckoo.sock', tone: 'ok' },
      { out: 'node-01   cpu  41°C   http 200   12ms   ● up', tone: 'dim' },
      { out: 'edge-ipc  cpu  48°C   snmp ok    18ms   ● up', tone: 'dim' },
      { out: 'storage   sqlite WAL · 0 dropped probes', tone: 'accent' },
    ],
  },
  rpm2: {
    accentText: 'text-amber-400',
    accentDot: 'bg-amber-400',
    accentLine: 'bg-amber-400',
    glowBg: 'radial-gradient(520px circle at 85% 15%, rgba(245,158,11,0.16), transparent 62%)',
    activeBorder: 'border-amber-400/35',
    badgeBg: 'bg-amber-500/10 border-amber-400/30 text-amber-300',
    codeName: 'RUST · SUPERVISOR · RATATUI',
    terminalLines: [
      { prompt: '$ rpm ls', out: '0  api-srv    fork   pid 4120   ● online   14.2mb', tone: 'ok' },
      { out: '1  worker-py  venv   pid 4188   ● online   48.6mb', tone: 'dim' },
      { out: 'daemon: ~/.rpm/rpm.sock · 4.1mb RSS · <10ms boot', tone: 'dim' },
      { out: 'logrotate: ● on · max 10mb · daily · retain 3', tone: 'accent' },
    ],
  },
  bluekee: {
    accentText: 'text-[#7293F3]',
    accentDot: 'bg-[#7293F3]',
    accentLine: 'bg-[#7293F3]',
    glowBg: 'radial-gradient(520px circle at 85% 15%, rgba(114,147,243,0.20), transparent 62%)',
    activeBorder: 'border-[#7293F3]/45',
    badgeBg: 'bg-[#7293F3]/10 border-[#7293F3]/35 text-[#a9bef9]',
    codeName: 'RUST · CANDLE · LOCAL LLM',
    terminalLines: [
      { prompt: '$ bluekee doctor', out: '6 cores · safe cap 3.8 GB · quant-embd ready', tone: 'dim' },
      { prompt: '$ bluekee run qwen2.5:0.5b -v "hi"', out: 'Hello! How can I assist you today?', tone: 'ok' },
      { out: '[load 575ms | gen 35.7 tok/s | 566.8 MB RSS]', tone: 'accent' },
      { out: 'stream mode: 3b in 1.24 GB · zero C++ deps', tone: 'dim' },
    ],
  },
  flamingoo: {
    accentText: 'text-orange-400',
    accentDot: 'bg-orange-400',
    accentLine: 'bg-orange-400',
    glowBg: 'radial-gradient(520px circle at 85% 15%, rgba(249,115,22,0.18), transparent 62%)',
    activeBorder: 'border-orange-400/40',
    badgeBg: 'bg-orange-500/10 border-orange-400/30 text-orange-300',
    codeName: 'RUST · AXUM · CI/CD DAG',
    terminalLines: [
      { prompt: '$ curl -s localhost:8080/api/v1/healthz', out: '{"status":"ok","version":"0.1.2"}', tone: 'ok' },
      { prompt: '$ flamingoo-cli validate ci.yml', out: 'valid: jobs=4 layers=3 · sqlite WAL queue', tone: 'dim' },
      { out: 'vault: XChaCha20-Poly1305 · streaming redactor on', tone: 'accent' },
      { out: 'ui: bundled /usr/share/flamingoo/ui · signed APT', tone: 'dim' },
    ],
  },
};

const FALLBACK_THEME: BladeTheme = BLADE_THEMES.bluekee;

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({ onSelectProject }) => {
  const [activeIndex, setActiveIndex] = useState<number>(2); // Spotlight bluekee, or cycle cleanly
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [autoplay, setAutoplay] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const count = PROJECTS.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  const goTo = useCallback(
    (idx: number) => {
      if (count <= 1) return;
      setActiveIndex(((idx % count) + count) % count);
    },
    [count]
  );

  const handleNext = useCallback(() => goTo(safeIndex + 1), [goTo, safeIndex]);
  const handlePrev = useCallback(() => goTo(safeIndex - 1), [goTo, safeIndex]);

  useEffect(() => {
    if (!autoplay || isPaused || count <= 1) return;
    const t = window.setTimeout(handleNext, AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [autoplay, isPaused, count, safeIndex, handleNext]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const copyCommand = (e: React.MouseEvent, id: string, cmd: string) => {
    e.stopPropagation();
    void navigator.clipboard?.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section
      id="systems"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="py-24 lg:py-32 bg-black border-b border-[#161820] focus:outline-none"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#7293F3] mb-3">
              <span className="w-6 h-[1px] bg-[#7293F3]" />
              <span>Flagship Systems · 0{safeIndex + 1} / 0{count}</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-white">
              Engineered systems
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <p className="hidden lg:block text-sm font-light text-zinc-500 mr-4 max-w-xs text-right leading-relaxed">
              Three open-source native tools built for Linux servers, edge hardware, and local CPUs.
            </p>
            <button
              onClick={() => setAutoplay((v) => !v)}
              aria-label={autoplay ? 'Pause showcase' : 'Play showcase'}
              title={autoplay ? 'Pause auto-cycle' : 'Resume auto-cycle'}
              className="w-10 h-10 border border-[#1f2330] hover:border-[#7293F3] text-zinc-400 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {autoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={handlePrev}
              aria-label="Previous system"
              className="w-10 h-10 border border-[#1f2330] hover:border-[#7293F3] text-zinc-300 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next system"
              className="w-10 h-10 border border-[#1f2330] hover:border-[#7293F3] text-zinc-300 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Creative Kinetic Blade Stage (Server-Blade Accordion Slider) */}
        <div
          className="flex flex-col lg:flex-row gap-3 lg:h-[540px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          {PROJECTS.map((proj, idx) => {
            const isActive = idx === safeIndex;
            const theme = BLADE_THEMES[proj.id] ?? FALLBACK_THEME;
            const indexLabel = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={proj.id}
                onClick={() => !isActive && goTo(idx)}
                style={
                  isActive
                    ? { backgroundImage: theme.glowBg }
                    : undefined
                }
                className={`relative border overflow-hidden transition-[flex-grow,border-color,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? `lg:flex-[5] bg-[#06070a] ${theme.activeBorder}`
                    : 'lg:flex-[0.62] bg-[#040507] border-[#171a22] hover:border-zinc-700 hover:bg-[#080a0f] cursor-pointer group'
                }`}
              >
                {/* Architectural grid texture inside active blade */}
                {isActive && (
                  <div className="absolute inset-0 eternal-grid-bg opacity-[0.14] pointer-events-none" />
                )}

                {/* Oversized ghost watermark number */}
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -right-4 -top-8 font-mono font-extralight text-[150px] sm:text-[210px] leading-none text-white/[0.03] tracking-tighter"
                  >
                    {indexLabel}
                  </div>
                )}

                {/* COLLAPSED SPINE VIEW (Desktop vertical blade / Mobile compact bar) */}
                {!isActive && (
                  <div className="h-full px-5 py-4 lg:py-8 lg:px-0 flex flex-row lg:flex-col items-center justify-between gap-4">
                    <div className="flex items-center gap-3 lg:flex-col lg:gap-2">
                      <span className="font-mono text-xs text-zinc-500 group-hover:text-white transition-colors">
                        {indexLabel}
                      </span>
                      <span className={`w-1.5 h-1.5 ${theme.accentDot} opacity-70 group-hover:opacity-100`} />
                    </div>

                    <div className="lg:[writing-mode:vertical-rl] lg:rotate-180 text-base lg:text-xl font-light tracking-wide text-zinc-400 group-hover:text-white transition-colors whitespace-nowrap">
                      {proj.title}
                    </div>

                    <span className="font-mono text-[10px] text-zinc-600 group-hover:text-zinc-300 transition-colors lg:hidden xl:block">
                      {proj.metrics[0]?.value}
                    </span>
                  </div>
                )}

                {/* EXPANDED SPOTLIGHT VIEW */}
                {isActive && (
                  <div
                    key={`active-${proj.id}`}
                    className="relative z-10 h-full p-7 sm:p-10 lg:p-12 flex flex-col justify-between blade-content-in"
                  >
                    {/* Top meta row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 border font-mono text-[10px] uppercase tracking-[0.16em] ${theme.badgeBg}`}
                      >
                        <span className={`w-1.5 h-1.5 ${theme.accentDot} animate-pulse`} />
                        {theme.codeName}
                      </span>

                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono text-xs text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    {/* Main split: Narrative + Live Terminal Stage */}
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center my-auto">
                      <div className="xl:col-span-6 space-y-5">
                        <h3
                          onClick={() => onSelectProject(proj)}
                          className="text-4xl sm:text-5xl font-light tracking-tight text-white cursor-pointer hover:opacity-90 transition-opacity"
                        >
                          {proj.title}
                        </h3>

                        <p className="text-sm sm:text-base font-light text-zinc-400 leading-relaxed">
                          {proj.summary}
                        </p>

                        {/* 3-stat inline telemetry strip */}
                        <div className="grid grid-cols-3 border border-[#1a1e28] bg-black/60 divide-x divide-[#1a1e28]">
                          {proj.metrics.map((m) => (
                            <div key={m.label} className="px-3 py-2.5">
                              <div className={`font-mono text-sm font-medium ${theme.accentText} truncate`}>
                                {m.value}
                              </div>
                              <div className="text-[10px] text-zinc-500 font-light truncate">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Styled Live Terminal Preview */}
                      <div className="xl:col-span-6 border border-[#1d212d] bg-[#020305]/95 shadow-2xl">
                        <div className="px-3.5 py-2 border-b border-[#161923] flex items-center justify-between bg-[#080a0f]">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-zinc-700" />
                            <span className="w-2 h-2 rounded-full bg-zinc-700" />
                            <span className={`w-2 h-2 rounded-full ${theme.accentDot}`} />
                          </div>
                          <span className="font-mono text-[10px] text-zinc-500 inline-flex items-center gap-1">
                            <Terminal className="w-3 h-3" />
                            {proj.id}
                          </span>
                        </div>
                        <div className="p-4 font-mono text-[11px] sm:text-xs leading-6 space-y-1.5 overflow-x-auto">
                          {theme.terminalLines.map((line, li) => (
                            <div key={li}>
                              {line.prompt && (
                                <div className="text-zinc-200 whitespace-nowrap">{line.prompt}</div>
                              )}
                              <div
                                className={`whitespace-nowrap ${
                                  line.tone === 'ok'
                                    ? 'text-emerald-400'
                                    : line.tone === 'accent'
                                      ? theme.accentText
                                      : 'text-zinc-400'
                                }`}
                              >
                                {line.out}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom rail: APT Install Bar + Inspect Button */}
                    <div className="pt-6 mt-6 border-t border-[#151822] flex flex-col sm:flex-row sm:items-center gap-3">
                      {proj.installCommand && (
                        <div
                          onClick={(e) => copyCommand(e, proj.id, proj.installCommand!)}
                          className="flex-1 min-w-0 bg-black border border-[#1d212b] hover:border-zinc-500 px-3.5 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-300 cursor-pointer transition-colors"
                          title="Copy APT install command"
                        >
                          <code className="truncate">$ {proj.installCommand}</code>
                          {copiedId === proj.id ? (
                            <span className="inline-flex items-center gap-1 text-emerald-400 text-[10px] shrink-0">
                              <Check className="w-3.5 h-3.5" />
                              Copied
                            </span>
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                          )}
                        </div>
                      )}

                      <button
                        onClick={() => onSelectProject(proj)}
                        className="shrink-0 px-5 py-2.5 bg-white hover:bg-zinc-200 text-black text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>Inspect architecture</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Bottom laser autoplay progress bar */}
                {isActive && autoplay && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#141720]">
                    <div
                      key={`prog-${proj.id}-${isPaused ? 'p' : 'r'}`}
                      className={`h-full ${theme.accentLine} slider-progress-fill`}
                      style={{
                        animationDuration: `${AUTOPLAY_MS}ms`,
                        animationPlayState: isPaused ? 'paused' : 'running',
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Minimal indicator strip */}
        <div className="mt-5 flex items-center justify-between text-[11px] font-mono text-zinc-600">
          <div className="flex items-center gap-4">
            {PROJECTS.map((proj, idx) => {
              const active = idx === safeIndex;
              const theme = BLADE_THEMES[proj.id] ?? FALLBACK_THEME;
              return (
                <button
                  key={proj.id}
                  onClick={() => goTo(idx)}
                  className={`inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-zinc-600 hover:text-zinc-300'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 ${active ? theme.accentDot : 'bg-zinc-700'}`} />
                  <span>{proj.id}</span>
                </button>
              );
            })}
          </div>
          <span className="hidden sm:inline">← → keys · hover to pause</span>
        </div>
      </div>
    </section>
  );
};
