# tushar — IT, Robotics & Automation Portfolio

Minimal pitch-black (`#000000`) engineering portfolio for **Tushar Kanti Acharyya**, built with **React 19 + TypeScript + Vite 6 + Tailwind CSS** and deployed automatically to **GitHub Pages** via **GitHub Actions**.

[![Deploy Vite to GitHub Pages](https://github.com/Tushar-CodeSpace/Tushar-CodeSpace.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/Tushar-CodeSpace/Tushar-CodeSpace.github.io/actions/workflows/deploy.yml)
[![Live Site](https://img.shields.io/badge/Live_Site-tushar--codespace.github.io-7293F3?style=flat&logo=github)](https://tushar-codespace.github.io)

## Live Site

**[https://tushar-codespace.github.io](https://tushar-codespace.github.io)**

## Design & Architecture

- **Pitch-Black Editorial Design (`#000000`)**: Built with `Be Vietnam Pro` + `JetBrains Mono`, sharp `0px` architectural geometry (`rounded-none`) across cards, buttons, and modals, `#161820` hairlines, and `#7293F3` highlights.
- **Cursor-Spotlight Hero (`src/components/HeroSection.tsx`)**: Full-viewport hero with a radial cursor-revealed architectural grid, discipline lens filters (`All disciplines`, `IT & Cloud`, `Robotics`, `Automation`), and live node latency indicators.
- **Engineered Systems (`src/components/ProjectsGrid.tsx`)**: Filterable showcase covering `Systems & Go`, `Robotics & PLC`, and `Cloud & DevOps`:
  - **`geckoo`** — Always-on agentless Go monitor, `systemd` daemon, SQLite WAL, Unix socket TUI attach, and signed APT repo (with copyable installer snippet)
  - **`rtx`** — Zero-dependency React-inspired declarative Terminal UI framework in Go (with copyable `go get` snippet)
  - **`YANTRIK DWS-S01`** — Static Dimensioning, Weighing & Scanning robotics workstation
  - **`Warehouse Sorter Orchestrator`** — High-speed PLC/WCS conveyor sorting platform (`10,000 units/hr`, `< 15 ms` loop)
  - **`Action-Engine & MeshCore`** — Event-driven automation engine + distributed Go mesh networking
  - **`OcTyn & GliTch Platforms`** — GitOps CI/CD workflows & self-hosted PaaS tooling
- **Vision & Disciplines (`src/components/DisciplinesGrid.tsx`)**: Three-pillar overview uniting **IT & Distributed Systems**, **Robotics & Hardware Integration**, and **Control & CI/CD Automation**.
- **Impact & Career Progression (`src/components/ExperienceSection.tsx`)**:
  - At-a-glance metrics (`5+ yrs` Production Engineering, `10k/hr` Sorter Throughput, `< 15 ms` PLC Control Loop, `132+` Repos Automated, `99.98%` System Availability)
  - Expandable experience timeline for **Nido Machineries Pvt Ltd** (`2024 — Present`) and **Flipkart Automation** (`2021 — 2024`)
- **Interactive Console (`src/components/DeveloperConsole.tsx`)**: In-page CLI (`tushar@host:~$`) supporting `whoami`, `scan`, `robotics`, `geckoo`, `rtx`, `projects`, `skills`, `experience`, `contact`, and `clear`.
- **Technical Capabilities (`src/components/TechStackSection.tsx`)**: Categorized matrix across Systems & Languages, Robotics & Industrial Control, Cloud & Orchestration, and Observability, Data & CI/CD.
- **Modals & Command Palette (`src/components/Modals.tsx`)**: Architecture modal with signal flow diagrams, printable Resume / PDF viewer, direct contact modal, `⌘K` / `Ctrl+K` command search, and circular studio portrait with rotating `#7293F3` orbital rings (`src/App.tsx`).

## Project Structure

```text
├── public/assets/           # Static images (including studio portrait tushar-profile.jpg)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsGrid.tsx
│   │   ├── DisciplinesGrid.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── DeveloperConsole.tsx
│   │   ├── TechStackSection.tsx
│   │   └── Modals.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── template.html
├── tailwind.config.js
└── vite.config.ts
```

## Local Development

```bash
# Install dependencies
npm ci

# Start local dev server
npm run dev

# Type-check and build production bundle (updates dist/ and root assets/)
npm run build

# Preview production build locally at http://localhost:4173/
npm run preview
```

## Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies via `npm ci`, builds with Vite, and publishes to GitHub Pages.
