import React, { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { PROFILE, PROJECTS, TELEMETRY_NODES } from '../data/portfolioData';

interface LogLine {
  text: string;
  tone: 'cmd' | 'info' | 'ok' | 'warn';
}

const SHORTCUTS = ['whoami', 'scan', 'robotics', 'geckoo', 'rpm2', 'flamingoo', 'rtx', 'projects', 'skills', 'contact', 'clear'];

export const DeveloperConsole: React.FC = () => {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogLine[]>([
    { text: 'tushar@host:~$ geckoo --status', tone: 'cmd' },
    { text: 'daemon: active (systemd) | config: /etc/geckoo/config.yml | store: sqlite/wal', tone: 'info' },
    { text: '  ● yantrik-dws-s01    serial/tcp-ipc    4.2ms   Synced    Volumetric + scale calibrated', tone: 'ok' },
    { text: '  ● plc-sorter-01      wcs/socket       11.8ms   Optimal   10,000 units/hr loop', tone: 'warn' },
    { text: '  ● k3s-prod-mesh      https/tls-1.3    18.5ms   Healthy   CI/CD + govulncheck green', tone: 'ok' },
  ]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    if (cmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    }

    const next: LogLine[] = [{ text: `tushar@host:~$ ${trimmed}`, tone: 'cmd' }];

    if (cmd === 'help') {
      next.push({
        text: 'Commands: whoami | scan | robotics | geckoo | rpm2 | flamingoo | rtx | projects | skills | experience | contact | clear',
        tone: 'info',
      });
    } else if (cmd === 'whoami' || cmd === 'about') {
      next.push({
        text: `${PROFILE.name} — ${PROFILE.role} (${PROFILE.location}). 5+ years across IT infrastructure, warehouse robotics, and industrial automation.`,
        tone: 'ok',
      });
    } else if (cmd === 'scan') {
      TELEMETRY_NODES.forEach((n) => {
        next.push({
          text: `  ● ${n.name.padEnd(18)} ${n.protocol.padEnd(16)} ${n.latencyMs.toFixed(1).padStart(5)}ms  ${n.status.padEnd(9)} ${n.note}`,
          tone: n.layer === 'ROBOTICS' || n.layer === 'AUTOMATION' ? 'warn' : 'ok',
        });
      });
    } else if (cmd === 'robotics') {
      next.push({
        text: 'Robotics & Hardware: YANTRIK DWS-S01 (dimensioning/weighing/scanning), automated sorters (10k/hr), PLC/SCADA loops (<15ms).',
        tone: 'warn',
      });
    } else if (cmd === 'geckoo') {
      next.push({
        text: 'geckoo: Pure-Go agentless monitor + systemd service + /etc/geckoo/config.yml + signed APT repo.',
        tone: 'ok',
      });
      next.push({
        text: 'Install: curl -fsSL https://tushar-codespace.github.io/geckoo/install-apt.sh | sudo bash',
        tone: 'info',
      });
    } else if (cmd === 'rpm2' || cmd === 'rpm') {
      next.push({
        text: 'rpm2 (rpm): PM2-compatible Rust process manager with ratatui TUI, default LogRotate, SQLite WAL env store & signed APT repo.',
        tone: 'ok',
      });
      next.push({
        text: 'Install: curl -fsSL https://tushar-codespace.github.io/rpm2/install-apt.sh | sudo bash',
        tone: 'info',
      });
    } else if (cmd === 'flamingoo') {
      next.push({
        text: 'flamingoo: Self-hosted Rust CI/CD server with YAML DAG pipelines, SQLite WAL queue, XChaCha20 secrets, React UI & signed APT repo.',
        tone: 'ok',
      });
      next.push({
        text: 'Install: curl -fsSL https://tushar-codespace.github.io/flamingoo/install-apt.sh | sudo bash',
        tone: 'info',
      });
    } else if (cmd === 'rtx') {
      next.push({
        text: 'rtx: Zero-dependency React-inspired declarative Terminal UI framework in Go.',
        tone: 'ok',
      });
    } else if (cmd === 'projects') {
      next.push({
        text: PROJECTS.map((p) => `${p.title} (${p.category})`).join(' • '),
        tone: 'info',
      });
    } else if (cmd === 'skills') {
      next.push({
        text: 'Go, Python, Bash, TypeScript | PLC, SCADA, WMS/WCS, DWS | Kubernetes, Docker, AWS, Azure, Terraform, Prometheus, Grafana.',
        tone: 'ok',
      });
    } else if (cmd === 'experience') {
      next.push({
        text: 'Nido Machineries (Senior DevOps, 2024–Present) -> Flipkart Automation (Automation Eng, 2021–2024).',
        tone: 'info',
      });
    } else if (cmd === 'contact') {
      next.push({
        text: `Email: ${PROFILE.email} | GitHub: ${PROFILE.github}`,
        tone: 'ok',
      });
    } else {
      next.push({
        text: `command not found: ${trimmed}. Type "help" for available commands.`,
        tone: 'warn',
      });
    }

    setLogs((prev) => [...prev, ...next]);
    setInput('');
  };

  const toneStyle = (t: LogLine['tone']) => {
    switch (t) {
      case 'cmd':
        return 'text-[#7293F3]';
      case 'ok':
        return 'text-emerald-400';
      case 'warn':
        return 'text-amber-300';
      default:
        return 'text-zinc-400';
    }
  };

  return (
    <section id="console" className="py-24 lg:py-32 bg-black border-b border-[#161820]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-white">
            Interactive console
          </h2>
          <p className="text-sm font-light text-zinc-400 max-w-md">
            Query architecture telemetry, robotics stack details, or APT installation directly.
          </p>
        </div>

        <div className="eternal-card rounded-none overflow-hidden">
          <div className="px-5 py-3.5 bg-[#050608] border-b border-[#161820] flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
              <Terminal className="w-4 h-4 text-[#7293F3]" />
              <span>tushar@host — bash</span>
            </div>
            <span className="font-mono text-[11px] text-emerald-400">ready</span>
          </div>

          <div
            ref={containerRef}
            className="p-5 sm:p-6 h-60 overflow-y-auto bg-black font-mono text-xs sm:text-[13px] space-y-1.5"
          >
            {logs.map((entry, idx) => (
              <div key={idx} className={`whitespace-pre-wrap break-words ${toneStyle(entry.tone)}`}>
                {entry.text}
              </div>
            ))}
          </div>

          <div className="px-5 py-4 bg-[#050608] border-t border-[#161820] space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 font-mono text-xs sm:text-sm"
            >
              <span className="text-[#7293F3] shrink-0">tushar@host:~$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type a command ("scan", "robotics", "geckoo", "whoami")...'
                className="w-full bg-transparent text-white placeholder-zinc-600 focus:outline-none"
              />
            </form>

            <div className="flex flex-wrap gap-1.5">
              {SHORTCUTS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="px-3 py-1 rounded-none bg-black border border-[#1b1e28] hover:border-[#7293F3]/60 text-zinc-400 hover:text-white font-mono text-[11px] transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
