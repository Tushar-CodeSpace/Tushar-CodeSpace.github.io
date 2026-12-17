import React, { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon, Volume2, Zap } from 'lucide-react';
import { ARCHITECT_PROFILE, JARVIS_SCAN_TARGETS, PROJECTS } from '../data/starkData';

interface LogEntry {
  text: string;
  tone: 'cmd' | 'info' | 'ok' | 'warn';
}

interface JarvisTerminalProps {
  overdrive: boolean;
  onTriggerOverdrive: () => void;
  onSpeakBrief: () => void;
}

const QUICK_CMDS = ['scan fleet', 'robotics', 'geckoo', 'rtx', 'arc overdrive', 'voice', 'whois tushar', 'clear'];

export const JarvisTerminal: React.FC<JarvisTerminalProps> = ({
  overdrive,
  onTriggerOverdrive,
  onSpeakBrief,
}) => {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    { text: 'jarvis@stark-labs:~$ geckoo --status --fleet', tone: 'cmd' },
    { text: '[J.A.R.V.I.S.] Good evening, Architect. All telemetry & robotics buses synchronized.', tone: 'info' },
    { text: '  ● arc-core-host       geckoo/unix   0.4ms   ONLINE   Thermal 46.2°C | SQLite WAL', tone: 'ok' },
    { text: '  ● plc-sorter-array    tcp/modbus   11.8ms   NOMINAL  10,000 units/hr loop armed', tone: 'warn' },
    { text: '  ● yantrik-dws-s01     serial/opt    4.2ms   NOMINAL  Laser dimensioning calibrated', tone: 'ok' },
    { text: 'Type "help" or click any diagnostic shortcut below.', tone: 'info' },
  ]);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [logs]);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    if (cmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    }

    const added: LogEntry[] = [{ text: `jarvis@stark-labs:~$ ${trimmed}`, tone: 'cmd' }];

    if (cmd === 'help') {
      added.push({
        text: 'Commands: whois tushar | scan fleet | robotics | geckoo | rtx | projects | skills | arc overdrive | voice | contact | clear',
        tone: 'info',
      });
    } else if (cmd === 'whois tushar' || cmd === 'about') {
      added.push({
        text: `${ARCHITECT_PROFILE.fullName} (${ARCHITECT_PROFILE.location}) — ${ARCHITECT_PROFILE.designation}. Merging Linux/Go systems, warehouse robotics & PLC automation.`,
        tone: 'ok',
      });
    } else if (cmd === 'scan fleet' || cmd === 'scan') {
      added.push({ text: '[SCANNING 4 SUBSYSTEMS...]', tone: 'info' });
      JARVIS_SCAN_TARGETS.forEach((t) => {
        added.push({
          text: `  ▸ ${t.node.padEnd(20)} ${t.protocol.padEnd(16)} ${t.latency.padEnd(7)} ${t.status.padEnd(8)} ${t.detail}`,
          tone: t.status === 'NOMINAL' ? 'warn' : 'ok',
        });
      });
    } else if (cmd === 'robotics') {
      added.push({
        text: '[ROBOTICS STACK] YANTRIK DWS-S01 volumetric/weighing workstation, high-speed diverter sorters (10k/hr), PLC/SCADA loops (<15ms), optical scanners.',
        tone: 'warn',
      });
    } else if (cmd === 'geckoo') {
      added.push({
        text: 'geckoo: Pure-Go agentless monitor + systemd daemon + /etc/geckoo/config.yml + signed APT repo.',
        tone: 'ok',
      });
      added.push({
        text: 'Install: curl -fsSL https://tushar-codespace.github.io/geckoo/install-apt.sh | sudo bash',
        tone: 'info',
      });
    } else if (cmd === 'rtx') {
      added.push({
        text: 'rtx: Zero-dependency React-inspired declarative TUI framework in Go (hooks, flex layout, ANSI diff buffer).',
        tone: 'ok',
      });
    } else if (cmd === 'projects') {
      added.push({
        text: PROJECTS.map((p) => `${p.code}: ${p.title} (${p.category})`).join(' | '),
        tone: 'info',
      });
    } else if (cmd === 'skills') {
      added.push({
        text: 'Go, Python, Bash, TypeScript | PLC, SCADA, WMS/WCS, DWS Sensors | Kubernetes, Docker, AWS, Azure, Terraform, Prometheus, Grafana.',
        tone: 'ok',
      });
    } else if (cmd === 'arc overdrive' || cmd === 'overdrive') {
      onTriggerOverdrive();
      added.push({
        text: overdrive
          ? '[ARC CORE] Returning reactor output to nominal 99.98% baseline.'
          : '[ARC CORE] OVERDRIVE ENGAGED! Auxiliary power routed to robotics & edge bus.',
        tone: 'warn',
      });
    } else if (cmd === 'voice') {
      onSpeakBrief();
      added.push({
        text: '[J.A.R.V.I.S.] Initiating audio status briefing...',
        tone: 'info',
      });
    } else if (cmd === 'contact') {
      added.push({
        text: `Direct Uplink: ${ARCHITECT_PROFILE.email} | GitHub: ${ARCHITECT_PROFILE.github}`,
        tone: 'ok',
      });
    } else if (cmd === 'sudo deploy' || cmd === 'sudo hire') {
      onTriggerOverdrive();
      added.push({
        text: 'ACCESS GRANTED [MARK VII CLEARANCE]. Ready to build resilient IT, Robotics & Automation systems together.',
        tone: 'ok',
      });
    } else {
      added.push({
        text: `jarvis: unrecognized directive "${trimmed}". Type "help" for valid commands.`,
        tone: 'warn',
      });
    }

    setLogs((prev) => [...prev, ...added]);
    setInput('');
  };

  const toneClass = (tone: LogEntry['tone']) => {
    switch (tone) {
      case 'cmd':
        return 'text-cyan-300 font-semibold';
      case 'ok':
        return 'text-emerald-300';
      case 'warn':
        return 'text-amber-300';
      default:
        return 'text-slate-300';
    }
  };

  return (
    <section id="jarvis" className="py-20 border-b border-cyan-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
              // INTERACTIVE DIAGNOSTIC SHELL
            </div>
            <h2 className="font-hud text-2xl sm:text-4xl font-bold text-white tracking-tight">
              J.A.R.V.I.S. COMMAND CONSOLE
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onTriggerOverdrive}
              className={`px-3 py-1.5 rounded border font-mono text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
                overdrive
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-stark-panel border-amber-500/30 text-amber-300 hover:bg-amber-500/15'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{overdrive ? 'DEACTIVATE OVERDRIVE' : 'ENGAGE OVERDRIVE'}</span>
            </button>
            <button
              onClick={onSpeakBrief}
              className="px-3 py-1.5 rounded border border-cyan-500/35 bg-stark-panel text-cyan-300 hover:bg-cyan-500/15 font-mono text-xs flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>VOICE BRIEF</span>
            </button>
          </div>
        </div>

        <div className="hud-panel rounded-2xl overflow-hidden border border-cyan-500/30">
          {/* Terminal Chrome */}
          <div className="px-4 py-3 bg-stark-panel border-b border-cyan-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2.5 font-mono text-xs text-cyan-300">
              <TerminalIcon className="w-4 h-4" />
              <span>STARK-HUD // jarvis@stark-labs</span>
            </div>
            <div className="font-mono text-[10px] text-emerald-400">● IPC: ACTIVE</div>
          </div>

          {/* Scrollable Telemetry Log */}
          <div
            ref={bodyRef}
            className="p-4 sm:p-5 h-72 overflow-y-auto bg-stark-void/95 font-mono text-xs sm:text-[13px] space-y-1.5"
          >
            {logs.map((entry, idx) => (
              <div key={idx} className={`whitespace-pre-wrap break-words ${toneClass(entry.tone)}`}>
                {entry.text}
              </div>
            ))}
          </div>

          {/* Input & Quick Chips */}
          <div className="px-4 py-3 bg-stark-panel/90 border-t border-cyan-500/20 space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                execute(input);
              }}
              className="flex items-center gap-2 font-mono text-xs sm:text-sm"
            >
              <span className="text-cyan-400 font-bold shrink-0">jarvis@stark-labs:~$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type command (e.g. "scan fleet", "robotics", "geckoo", "arc overdrive")...'
                className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none"
              />
            </form>

            <div className="flex flex-wrap gap-1.5">
              {QUICK_CMDS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => execute(q)}
                  className="px-2.5 py-1 rounded bg-stark-void border border-slate-800 hover:border-cyan-400/60 text-slate-300 hover:text-cyan-200 font-mono text-[11px] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
