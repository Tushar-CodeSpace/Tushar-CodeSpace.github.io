/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./template.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        stark: {
          void: '#02060d',
          panel: '#050d1a',
          surface: '#091526',
          line: '#0e2a47',
          cyan: '#00e5ff',
          sky: '#38bdf8',
          amber: '#f59e0b',
          gold: '#fbbf24',
          emerald: '#10b981',
          crimson: '#f43f5e',
        },
      },
      fontFamily: {
        hud: ['Orbitron', 'Rajdhani', 'sans-serif'],
        tech: ['Rajdhani', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'spin-reverse': 'spin-rev 20s linear infinite',
        'pulse-hud': 'pulse 3.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 6s linear infinite',
      },
      keyframes: {
        'spin-rev': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
      },
    },
  },
  plugins: [],
}
