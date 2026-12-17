import React, { useState } from 'react';
import {
  CheckCircle2,
  Command,
  Download,
  ExternalLink,
  Layers,
  Send,
  X,
} from 'lucide-react';
import { ARCHITECT_PROFILE, PROJECTS, SERVICE_RECORDS } from '../data/starkData';
import { StarkProject } from '../types';

/* ------------------- Project Schematic Inspector Modal ------------------- */
interface ProjectModalProps {
  project: StarkProject | null;
  onClose: () => void;
}

export const ProjectInspectorModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="hud-panel rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-stark-void border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="font-mono text-xs text-cyan-400 mb-1">
          {project.code} // {project.category}
        </div>
        <h3 className="font-hud text-2xl sm:text-3xl font-bold text-white mb-3">{project.title}</h3>
        <p className="text-sm text-slate-300 leading-relaxed mb-6">{project.fullDescription}</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-stark-void/90 border border-slate-800 rounded-xl p-3">
              <div className="font-mono text-[10px] text-slate-500 uppercase">{m.label}</div>
              <div className="font-hud text-base font-bold text-cyan-300 mt-0.5">{m.value}</div>
            </div>
          ))}
        </div>

        <div className="bg-stark-void/80 border border-slate-800 rounded-xl p-4 mb-6">
          <div className="font-mono text-xs text-cyan-300 mb-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>EXECUTION PIPELINE</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {project.pipeline.map((node, i) => (
              <React.Fragment key={node}>
                <span className="px-2.5 py-1 rounded bg-stark-surface border border-cyan-500/25 text-cyan-200">
                  {node}
                </span>
                {i < project.pipeline.length - 1 && <span className="text-slate-600">→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="space-y-2 mb-6">
          <div className="font-mono text-xs text-slate-400">KEY CAPABILITIES</div>
          {project.features.map((f) => (
            <div key={f} className="flex items-start gap-2.5 text-sm text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{f}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 text-cyan-200 font-mono text-xs font-bold inline-flex items-center gap-1.5"
          >
            <span>Open Repository</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

/* ------------------- Dossier / Resume Modal ------------------- */
interface DossierModalProps {
  open: boolean;
  onClose: () => void;
}

export const DossierModal: React.FC<DossierModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="hud-panel rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-stark-void border border-slate-800 text-slate-400 hover:text-white cursor-pointer no-print"
          aria-label="Close dossier"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="border-b border-cyan-500/20 pb-4 mb-5">
          <div className="font-mono text-xs text-cyan-400">ARCHITECT DOSSIER // VERIFIED</div>
          <h3 className="font-hud text-2xl font-bold text-white mt-1">{ARCHITECT_PROFILE.fullName}</h3>
          <p className="font-mono text-xs text-amber-300 mt-1">
            {ARCHITECT_PROFILE.designation} • {ARCHITECT_PROFILE.location}
          </p>
          <p className="font-mono text-xs text-slate-400 mt-1">
            {ARCHITECT_PROFILE.email} • github.com/Tushar-CodeSpace
          </p>
        </div>

        <div className="space-y-5 text-sm">
          <div>
            <h4 className="font-mono text-xs tracking-widest text-cyan-300 mb-2">EXPERIENCE</h4>
            <div className="space-y-3">
              {SERVICE_RECORDS.map((r) => (
                <div key={r.id} className="bg-stark-void/70 border border-slate-800 rounded-xl p-3">
                  <div className="flex flex-wrap justify-between gap-2 font-semibold text-white text-xs sm:text-sm">
                    <span>
                      {r.role} — {r.company}
                    </span>
                    <span className="font-mono text-amber-300 text-xs">{r.period}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{r.bullets.join(' • ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-widest text-cyan-300 mb-2">FLAGSHIP SYSTEMS</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {PROJECTS.slice(0, 4).map((p) => (
                <div key={p.id} className="bg-stark-void/70 border border-slate-800 rounded-lg p-2.5">
                  <div className="font-bold text-white">{p.title}</div>
                  <div className="text-slate-400 mt-0.5">{p.tags.slice(0, 4).join(' • ')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end no-print">
          <button
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-hud text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>PRINT / SAVE PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ------------------- Contact Uplink Modal ------------------- */
interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactUplinkModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    const mailto = `mailto:${ARCHITECT_PROFILE.email}?subject=${encodeURIComponent(
      `[STARK-HUD Uplink] Message from ${form.name}`
    )}&body=${encodeURIComponent(`From: ${form.name} <${form.email}>\n\n${form.message}`)}`;
    window.location.href = mailto;
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
      onClose();
    }, 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="hud-panel rounded-2xl max-w-lg w-full p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-stark-void border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close contact form"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="font-mono text-xs text-cyan-400 mb-1">// SECURE COMMS</div>
        <h3 className="font-hud text-xl font-bold text-white mb-5">INITIATE ENCRYPTED UPLINK</h3>

        {sent ? (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-mono text-xs text-center">
            <CheckCircle2 className="w-7 h-7 mx-auto mb-2" />
            Transmission ready — opening mail client...
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-slate-400 mb-1">CALLSIGN / NAME</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name or organization"
                className="w-full bg-stark-void border border-slate-800 rounded-lg p-3 text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">RETURN FREQUENCY (EMAIL)</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@domain.com"
                className="w-full bg-stark-void border border-slate-800 rounded-lg p-3 text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">MISSION BRIEF</label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Robotics automation, Go/Linux systems, DevOps role..."
                className="w-full bg-stark-void border border-slate-800 rounded-lg p-3 text-white focus:border-cyan-400 focus:outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-hud text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>TRANSMIT PAYLOAD</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

/* ------------------- Stark Command Palette (⌘K) ------------------- */
export interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

interface CommandPaletteModalProps {
  open: boolean;
  actions: PaletteAction[];
  onClose: () => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({ open, actions, onClose }) => {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="hud-panel rounded-2xl max-w-lg w-full overflow-hidden border border-cyan-400/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-cyan-500/20 flex items-center gap-2.5 bg-stark-panel">
          <Command className="w-4 h-4 text-cyan-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="J.A.R.V.I.S. Command Palette — jump, overdrive, inspect..."
            className="w-full bg-transparent text-sm text-white font-mono focus:outline-none"
          />
          <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-72 overflow-y-auto p-2 space-y-1 bg-stark-void/95">
          {filtered.map((a) => (
            <button
              key={a.id}
              onClick={() => {
                onClose();
                setQuery('');
                a.run();
              }}
              className="w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-left hover:bg-cyan-500/15 border border-transparent hover:border-cyan-500/30 font-mono text-xs text-slate-200 transition-colors cursor-pointer"
            >
              <span>{a.label}</span>
              <span className="text-[10px] text-cyan-400">{a.hint}</span>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="p-4 text-center font-mono text-xs text-slate-500">No matching commands.</div>
          )}
        </div>
      </div>
    </div>
  );
};
