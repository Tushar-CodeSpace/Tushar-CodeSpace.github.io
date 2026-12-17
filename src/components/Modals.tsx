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
import { EXPERIENCES, PROFILE, PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-[#07080b] border border-[#1f232e] rounded-none max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-none bg-black border border-[#1f232e] text-zinc-400 hover:text-white cursor-pointer"
          aria-label="Close project details"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-xs font-normal text-[#7293F3] mb-1">{project.category}</div>
        <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-3">
          {project.title}
        </h3>
        <p className="text-sm font-light text-zinc-300 leading-relaxed mb-6">
          {project.fullDescription}
        </p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-black border border-[#171a22] rounded-none p-3.5">
              <div className="text-[11px] font-light text-zinc-500">{m.label}</div>
              <div className="text-base font-medium text-white mt-0.5">{m.value}</div>
            </div>
          ))}
        </div>

        <div className="bg-black border border-[#171a22] rounded-none p-4 mb-6">
          <div className="font-mono text-xs text-zinc-500 mb-2.5 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#7293F3]" />
            <span>System Flow</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {project.architecture.map((node, i) => (
              <React.Fragment key={node}>
                <span className="px-2.5 py-1 rounded-none bg-[#0b0d12] border border-[#1f232e] text-zinc-200">
                  {node}
                </span>
                {i < project.architecture.length - 1 && <span className="text-zinc-600">→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="space-y-2 mb-6">
          {project.features.map((f) => (
            <div key={f} className="flex items-start gap-2.5 text-sm font-light text-zinc-300">
              <CheckCircle2 className="w-4 h-4 text-[#7293F3] shrink-0 mt-0.5" />
              <span>{f}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#171a22]">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="px-2.5 py-0.5 rounded-none bg-black border border-[#1c202a] text-[11px] font-light text-zinc-400"
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-none bg-white hover:bg-zinc-200 text-black text-xs font-medium inline-flex items-center gap-1.5"
          >
            <span>Open GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-[#07080b] border border-[#1f232e] rounded-none max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-none bg-black border border-[#1f232e] text-zinc-400 hover:text-white cursor-pointer no-print"
          aria-label="Close resume"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="border-b border-[#171a22] pb-4 mb-5">
          <h3 className="text-2xl font-medium text-white">{PROFILE.name}</h3>
          <p className="text-sm font-light text-[#7293F3] mt-0.5">
            {PROFILE.role} • {PROFILE.location}
          </p>
          <p className="font-mono text-xs text-zinc-500 mt-1">
            {PROFILE.email} • github.com/Tushar-CodeSpace
          </p>
        </div>

        <div className="space-y-5 text-sm">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2.5">
              Experience
            </h4>
            <div className="space-y-3">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="bg-black border border-[#171a22] rounded-none p-3.5">
                  <div className="flex flex-wrap justify-between gap-2 font-medium text-white text-xs sm:text-sm">
                    <span>
                      {exp.role} — {exp.company}
                    </span>
                    <span className="font-mono text-[#7293F3] text-xs">{exp.period}</span>
                  </div>
                  <p className="text-xs font-light text-zinc-400 mt-1">
                    {exp.summaryPoints.join(' • ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2.5">
              Featured Systems
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {PROJECTS.slice(0, 4).map((p) => (
                <div key={p.id} className="bg-black border border-[#171a22] rounded-none p-3">
                  <div className="font-medium text-white">{p.title}</div>
                  <div className="font-light text-zinc-400 mt-0.5">
                    {p.tags.slice(0, 4).join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#171a22] flex justify-end no-print">
          <button
            onClick={() => window.print()}
            className="px-5 py-2.5 rounded-none bg-white hover:bg-zinc-200 text-black text-xs font-medium inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${form.name}`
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-[#07080b] border border-[#1f232e] rounded-none max-w-lg w-full p-6 sm:p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-none bg-black border border-[#1f232e] text-zinc-400 hover:text-white cursor-pointer"
          aria-label="Close contact dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="text-xl font-medium text-white mb-1">Get in touch</h3>
        <p className="text-xs font-light text-zinc-400 mb-5">Direct transmission to {PROFILE.email}</p>

        {sent ? (
          <div className="p-4 rounded-none bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs text-center">
            <CheckCircle2 className="w-7 h-7 mx-auto mb-2" />
            Opening your email client...
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4 text-xs">
            <div>
              <label className="block text-zinc-400 mb-1.5 font-light">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name or organization"
                className="w-full bg-black border border-[#1f232e] rounded-none p-3 text-white focus:border-[#7293F3] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-zinc-400 mb-1.5 font-light">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full bg-black border border-[#1f232e] rounded-none p-3 text-white focus:border-[#7293F3] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-zinc-400 mb-1.5 font-light">Message</label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Role, infrastructure or robotics automation scope..."
                className="w-full bg-black border border-[#1f232e] rounded-none p-3 text-white focus:border-[#7293F3] focus:outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-none bg-white hover:bg-zinc-200 text-black font-medium text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send message</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

interface CommandMenuProps {
  open: boolean;
  actions: PaletteAction[];
  onClose: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({ open, actions, onClose }) => {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-[#07080b] border border-[#1f232e] rounded-none max-w-lg w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3.5 border-b border-[#171a22] flex items-center gap-2.5">
          <Command className="w-4 h-4 text-zinc-500" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, filter disciplines, or open resume..."
            className="w-full bg-transparent text-sm text-white focus:outline-none"
          />
          <button onClick={onClose} className="text-zinc-500 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-72 overflow-y-auto p-2 space-y-1 bg-black">
          {filtered.map((a) => (
            <button
              key={a.id}
              onClick={() => {
                onClose();
                setQuery('');
                a.run();
              }}
              className="w-full px-3 py-2.5 rounded-none flex items-center justify-between text-left hover:bg-[#0d0f14] text-xs font-light text-zinc-200 transition-colors cursor-pointer"
            >
              <span>{a.label}</span>
              <span className="font-mono text-[10px] text-[#7293F3]">{a.hint}</span>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="p-4 text-center text-xs text-zinc-500">No matching commands.</div>
          )}
        </div>
      </div>
    </div>
  );
};
