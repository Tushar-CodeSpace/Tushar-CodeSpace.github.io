import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenPalette: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#systems', label: 'Systems' },
  { href: '#vision', label: 'Vision' },
  { href: '#experience', label: 'Experience' },
  { href: '#console', label: 'Console' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenPalette, onOpenResume }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_ITEMS[i].href);
        if (el instanceof HTMLElement && el.offsetTop <= scrollY) {
          setActiveHref(NAV_ITEMS[i].href);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-[76px] border-b border-[#161820] bg-black/90 backdrop-blur-md no-print">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 h-full flex items-center justify-between gap-6">
        <a href="#home" className="inline-flex items-center gap-2 shrink-0 group">
          <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            {PROFILE.shortName.toLowerCase()}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#7293F3] group-hover:scale-125 transition-transform" />
        </a>

        <nav className="hidden lg:flex items-center gap-10 text-[15px] font-light text-zinc-400">
          {NAV_ITEMS.map((item) => {
            const active = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`relative py-1 transition-colors ${
                  active ? 'text-white font-normal' : 'hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 bottom-[-4px] h-[1px] w-full bg-[#7293F3] transition-transform duration-500 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenPalette}
            title="Command menu (Ctrl/Cmd + K)"
            className="px-3 py-1.5 rounded-none border border-[#1f232d] bg-[#07080b] hover:border-[#7293F3]/60 text-zinc-400 hover:text-white font-mono text-xs transition-colors cursor-pointer"
          >
            ⌘K
          </button>

          <button
            onClick={onOpenResume}
            className="px-4 py-2 rounded-none bg-white hover:bg-zinc-200 text-black text-xs font-medium tracking-wide transition-colors cursor-pointer"
          >
            Resume
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-zinc-400 hover:text-white cursor-pointer"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-b border-[#161820] bg-black px-6 py-5 space-y-3 text-sm font-light">
          <div className="grid grid-cols-2 gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveHref(item.href);
                  setMobileOpen(false);
                }}
                className="py-2 text-zinc-300 hover:text-white border-b border-[#161820]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="flex-1 py-2.5 rounded-none border border-[#1f232d] text-zinc-300 font-mono text-xs"
            >
              ⌘K Search
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2.5 rounded-none bg-white text-black font-medium text-xs"
            >
              Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
