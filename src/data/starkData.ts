import { ArsenalGroup, DiagnosticTarget, ServiceRecord, StarkProject, TriadPillar } from '../types';

export const ARCHITECT_PROFILE = {
  codename: 'TUSHAR // STARK-LABS',
  fullName: 'Tushar Kanti Acharyya',
  shortName: 'Tushar',
  designation: 'IT, Robotics & Automation Architect',
  inspiration: 'Inspired by Tony Stark & J.A.R.V.I.S.',
  email: 'tushar.codespace@gmail.com',
  github: 'https://github.com/Tushar-CodeSpace',
  linkedin: 'https://linkedin.com/in/tushar-acharyya',
  aptUrl: 'https://tushar-codespace.github.io/geckoo',
  location: 'Nashik / Mumbai, India',
  availability: 'ONLINE // OPEN TO HIGH-IMPACT MISSIONS',
  heroSummary:
    'I architect cohesive systems where Cloud/Go infrastructure, autonomous robotics workstations, and industrial PLC/SCADA automation operate as one intelligent nervous system.',
  stats: [
    { value: '4+ YRS', label: 'FIELD + CLOUD' },
    { value: '10K/HR', label: 'PARCEL THROUGHPUT' },
    { value: '<15MS', label: 'PLC CONTROL LOOP' },
    { value: '132+', label: 'CI/CD REPOS' },
    { value: '99.98%', label: 'FLEET SLA' },
  ],
};

export const TRIAD_PILLARS: TriadPillar[] = [
  {
    id: 'IT',
    code: 'SUBSYSTEM // 01',
    title: 'IT & Distributed Systems',
    subtitle: 'Go Daemons • React TUI • Kubernetes • Cloud',
    accent: 'cyan',
    description:
      'Zero-dependency systems tooling, hardened Linux servers, pure-Go SQLite persistence, signed APT distribution, and resilient multi-cluster orchestration.',
    capabilities: [
      'Go static binaries (rtx TUI framework, geckoo NOC daemon)',
      'Kubernetes (EKS/AKS/K3s), Docker, Helm, WireGuard meshes',
      'Systemd services, Unix socket IPC, zero-downtime GitOps',
      'AWS, Azure, Terraform, PostgreSQL, Redis, SQLite WAL',
    ],
    telemetryLabel: 'CORE RUNTIME',
    telemetryValue: 'GO 1.27 // LINUX',
  },
  {
    id: 'ROBOTICS',
    code: 'SUBSYSTEM // 02',
    title: 'Robotics & Hardware Systems',
    subtitle: 'Sorting Arrays • Dimensioning • Optical Sensors',
    accent: 'amber',
    description:
      'Bridging physical actuators, volumetric scanners, calibrated load cells, and high-speed warehouse robotics directly to deterministic edge software.',
    capabilities: [
      'YANTRIK DWS-S01 Static Dimensioning, Weighing & Scanning',
      'High-speed automated warehouse sorting machines & diverters',
      'Camera/barcode array synchronization & hardware diagnostics',
      'Edge ARM64 & industrial IPC Linux controller tuning',
    ],
    telemetryLabel: 'ACTUATOR SYNC',
    telemetryValue: '10,000 UNIT/HR',
  },
  {
    id: 'AUTOMATION',
    code: 'SUBSYSTEM // 03',
    title: 'Control & CI/CD Automation',
    subtitle: 'PLC/SCADA • WMS/WCS • Self-Healing Loops',
    accent: 'emerald',
    description:
      'From millisecond electrical control loops on factory floors to automated GitHub Actions release pipelines, security scanners, and anomaly alerts.',
    capabilities: [
      'PLC & SCADA integration with low-latency TCP/Serial telemetry',
      'WMS / WCS pipeline orchestration & automated fault failover',
      'Agentless thermal/SSH/SNMP monitoring & webhook alerting',
      'CI/CD migration (132+ repos), CodeQL, govulncheck & APT builds',
    ],
    telemetryLabel: 'LOOP LATENCY',
    telemetryValue: '< 15.0 MS',
  },
];

export const PROJECTS: StarkProject[] = [
  {
    id: 'geckoo',
    code: 'MK-01 // NOC DAEMON',
    title: 'geckoo',
    category: 'SYSTEMS & GO',
    accent: 'emerald',
    summary:
      'Always-on agentless infrastructure & hardware thermal monitor with systemd daemon, Unix socket IPC, signed APT repo, and PitchGreen real-time HUD.',
    fullDescription:
      'An agentless infrastructure observability suite built in pure Go (`CGO_ENABLED=0`). Runs 24/7 as a background systemd service configured via `/etc/geckoo/config.yml`, persists check runs & alerts in pure-Go SQLite (`WAL`), and lets operators attach an interactive `rtx` HUD anytime over `/run/geckoo/geckoo.sock` without interrupting background telemetry.',
    tags: ['Go 1.27', 'rtx TUI', 'SQLite WAL', 'systemd', 'Signed APT', 'SSH/SNMP/ICMP'],
    features: [
      'Independent real-time probe streams across SSH, HTTP/TLS, TCP, ICMP, SNMP & local sensors',
      'Automatic Linux hwmon / thermal_zone & remote SSH CPU temperature collection',
      'Distributed via signed GitHub Pages APT repository (`apt install geckoo` / `apt upgrade`)',
      'Hardened master CI/CD pipeline with `-race`, `govulncheck`, and CodeQL security gates',
    ],
    pipeline: ['/etc/geckoo/config.yml', 'geckoo --daemon', 'Runner Jobs', 'SQLite WAL', 'Unix Socket HUD'],
    metrics: [
      { label: 'CGO Dependency', value: '0 (Static)' },
      { label: 'Config Model', value: '/etc/geckoo' },
      { label: 'Distribution', value: 'APT + Go' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/geckoo',
    liveCommand: 'curl -fsSL https://tushar-codespace.github.io/geckoo/install-apt.sh | sudo bash',
    featured: true,
  },
  {
    id: 'rtx',
    code: 'MK-02 // UI ENGINE',
    title: 'rtx',
    category: 'SYSTEMS & GO',
    accent: 'cyan',
    summary:
      'Zero-dependency, React-inspired declarative Terminal UI framework in Go with fiber hooks, flex layout engine, and double-buffered ANSI rendering.',
    fullDescription:
      'Engineered from scratch with zero third-party dependencies so developers can compose real-time terminal mission-control dashboards using familiar declarative components (`UseState`, `UseReducer`, `UseContext`, `UseEffectOnce`, `UseWindowSize`, `ErrorBoundary`, and mouse/keyboard events).',
    tags: ['Go', 'Zero Dependencies', 'Hooks Reconciler', 'Flexbox Layout', 'ANSI Renderer', 'Mouse/Keys'],
    features: [
      'Keyed reconciliation & fiber hooks modeled cleanly for deterministic 60fps terminal apps',
      'Built-in UI primitives: Sparkline, ProgressBar, Modal, Badge, Spinner, Table & ErrorBoundary',
      'Headless deterministic virtual screen `testkit` for race-tested TUI integration assertions',
      'Powers the live PitchGreen `geckoo` mission-control dashboard',
    ],
    pipeline: ['Component Tree', 'Fiber Hooks', 'Flex Layout Solver', 'Cell Diff Buffer', 'Raw ANSI TTY'],
    metrics: [
      { label: 'Dependencies', value: '0 External' },
      { label: 'Render Model', value: 'Diff Buffer' },
      { label: 'Testability', value: 'Virtual TTY' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/rtx',
    liveCommand: 'go get github.com/Tushar-CodeSpace/rtx@latest',
    featured: true,
  },
  {
    id: 'yantrik-dws',
    code: 'MK-03 // ROBOTICS UNIT',
    title: 'YANTRIK DWS-S01',
    category: 'ROBOTICS & PLC',
    accent: 'amber',
    summary:
      'Industrial Static Dimensioning, Weighing & Optical Scanning robotics workstation integrating hardware sensors directly with WMS pipelines.',
    fullDescription:
      'Production workstation software controlling volumetric dimensioning sensors, calibrated industrial weigh scales, and multi-angle optical scanners. Synchronizes millisecond hardware frames into structured WCS/WMS payloads with automated anomaly rejection.',
    tags: ['Python', 'Robotics', 'DWS Sensors', 'Serial / TCP', 'WMS Integration', 'Linux Edge'],
    features: [
      'Sub-second acquisition fusing volumetric dimensions, parcel weight & optical barcode reads',
      'Deterministic hardware fault recovery and calibration verification workflows',
      'Zero-loss local buffering during upstream WMS network interruptions',
      'Operator telemetry console built for high-throughput fulfillment hubs',
    ],
    pipeline: ['Optical Scanner', 'Depth / Load Cell', 'YANTRIK Edge Core', 'Validation Engine', 'WMS API'],
    metrics: [
      { label: 'Cycle Time', value: '< 1.2s' },
      { label: 'Sensor Sync', value: 'Real-Time' },
      { label: 'Environment', value: 'Fulfillment' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/yantrik-dws',
    featured: true,
  },
  {
    id: 'nidoworkz',
    code: 'MK-04 // SORTER CORE',
    title: 'NIDOWORKZ Sorter Mesh',
    category: 'ROBOTICS & PLC',
    accent: 'amber',
    summary:
      'High-throughput automated warehouse sorting orchestration uniting PLC control boards, conveyor actuators, WMS/WCS routers & edge Linux gateways.',
    fullDescription:
      'Enterprise industrial automation architecture engineered for heavy-duty parcel sorting lines. Coordinates real-time PLC actuation loops with containerized edge microservices, redundant failover routing, and 24/7 Grafana observability.',
    tags: ['Python', 'PLC / SCADA', 'Docker', 'Edge Linux', 'WMS/WCS', 'Prometheus'],
    features: [
      'Low-latency bidirectional socket bridge between shop-floor PLCs and WCS logic',
      'Automated conveyor diverter routing with < 15ms hardware loop response',
      'Containerized edge updates with instant rollback protection during peak load',
      'Real-time sorting throughput, jam diagnostics, and lane utilization telemetry',
    ],
    pipeline: ['PLC Controller', 'Socket Bridge', 'Edge Gateway', 'WCS Routing Logic', 'Prometheus / DB'],
    metrics: [
      { label: 'Throughput', value: '10,000 / hr' },
      { label: 'PLC Loop', value: '< 15 ms' },
      { label: 'Line Uptime', value: '99.98%' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace',
    featured: true,
  },
  {
    id: 'action-mesh',
    code: 'MK-05 // AUTOMATION',
    title: 'Action-Engine & MeshCore',
    category: 'SYSTEMS & GO',
    accent: 'cyan',
    summary:
      'Event-driven automation execution engine (`Action-Engine`, Python) paired with distributed Go mesh communication (`MeshCore`) and `HA_AGENT`.',
    fullDescription:
      'Modular building blocks for autonomous task dispatch, hardware triggers, and decentralized node communication across lab devices, home automation sensors, and edge servers.',
    tags: ['Go', 'Python', 'Automation Engine', 'Mesh Networking', 'Hardware Agents'],
    features: [
      'Rule-triggered execution pipelines bridging digital events to device actions',
      'Decentralized node discovery & low-overhead telemetry sync in Go (`MeshCore`)',
      'Designed cleanly for embedded SBCs, lab rigs, and homelab automation fleets',
    ],
    pipeline: ['Event Trigger', 'Action-Engine', 'MeshCore Peer', 'Edge Actuator'],
    metrics: [
      { label: 'Languages', value: 'Go + Python' },
      { label: 'Topology', value: 'Mesh / Edge' },
      { label: 'Footprint', value: 'Lightweight' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/Action-Engine',
    featured: false,
  },
  {
    id: 'octyn-glitch',
    code: 'MK-06 // CLOUD OPS',
    title: 'OcTyn & GliTch Cloud',
    category: 'CLOUD & DEVOPS',
    accent: 'sky',
    summary:
      'GitOps CI/CD control plane and self-hosted PaaS portal automating Kubernetes rollouts, Nginx SSL ingress, and multi-server observability.',
    fullDescription:
      'Production DevOps platforms crafted for rapid, zero-downtime cluster orchestration across AWS, Azure, and bare-metal VPS nodes—turning complex deployment workflows into repeatable automated pipelines.',
    tags: ['TypeScript', 'Kubernetes', 'GitHub Actions', 'Docker', 'AWS', 'Nginx'],
    features: [
      'Reusable GitHub Actions CI/CD templates powering 132+ migrated repositories',
      'Automated SSL lifecycle, reverse proxy generation, and S3 database snapshots',
      'Unified Prometheus + Grafana telemetry wiring out of the box',
    ],
    pipeline: ['Git Push', 'Actions CI', 'Container Registry', 'K8s / Docker Host', 'Observability'],
    metrics: [
      { label: 'Deploy Speed', value: '< 3 mins' },
      { label: 'Migrated', value: '132+ Repos' },
      { label: 'Cloud Targets', value: 'AWS / Azure' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/OcTyn-DevOps-Services',
    featured: false,
  },
];

export const SERVICE_RECORDS: ServiceRecord[] = [
  {
    id: 'nido',
    code: 'OP-03 // CURRENT',
    period: '2024 — PRESENT',
    role: 'Senior DevOps Engineer',
    company: 'Nido Machineries Pvt Ltd',
    location: 'India',
    focusTag: 'WMS / WCS + ROBOTICS INFRA',
    bullets: [
      'Orchestrated CI/CD pipelines, edge Linux servers & automated deployments for industrial machinery',
      'Integrated Warehouse Management (WMS/WCS) software cleanly with conveyor PLC networks',
      'Built 24/7 Prometheus & Grafana telemetry pipelines across 50+ live industrial edge nodes',
    ],
    highlights: [
      'Cut deployment turnaround from hours to under 15 minutes across production robotics sites',
      'Implemented automated backups, VPN tunnels & self-healing daemon failover protocols',
    ],
    stack: ['Docker', 'Kubernetes', 'Linux', 'Python', 'Go', 'WMS/WCS', 'Prometheus', 'Grafana'],
  },
  {
    id: 'flipkart',
    code: 'OP-02 // AUTOMATION',
    period: '2021 — 2024',
    role: 'Automation Engineer',
    company: 'Flipkart Automation',
    location: 'India',
    focusTag: 'SORTING ROBOTICS & TELEMETRY',
    bullets: [
      'Commissioned high-speed warehouse sorting machines & dimensioning/weighing robotics systems',
      'Integrated hardware barcode arrays & PLC telemetry with central fulfillment databases',
      'Executed on-site & remote high-priority diagnostics during peak traffic surges',
    ],
    highlights: [
      'Maintained sub-second hardware-to-software signal sync on 10,000+ parcels/hr sorting lines',
      'Trained field operations engineers on emergency recovery & diagnostic tooling',
    ],
    stack: ['Sorting Machines', 'Python', 'Linux', 'PLC Telemetry', 'Hardware Integration', 'Diagnostics'],
  },
  {
    id: 'nedo',
    code: 'OP-01 // CONTROL SYSTEMS',
    period: '2019 — 2021',
    role: 'Technical Support Engineer',
    company: 'Nedo Automation',
    location: 'India',
    focusTag: 'PLC • SCADA • SENSORS',
    bullets: [
      'Installed, wired, and calibrated PLC & SCADA industrial control systems at client facilities',
      'Performed electrical loop testing, field sensor troubleshooting & hardware commissioning',
    ],
    highlights: [
      'Sustained 99.5%+ uptime across mission-critical industrial automation lines',
      'Authored SOP diagnostic playbooks bridging mechanical, electrical, and software layers',
    ],
    stack: ['PLC', 'SCADA', 'Industrial Sensors', 'Control Loops', 'Linux', 'Field SOPs'],
  },
];

export const ARSENAL_GROUPS: ArsenalGroup[] = [
  {
    sector: 'Systems & Robotics Code',
    code: 'LANG // 01',
    accent: 'cyan',
    items: [
      { name: 'Go (CGO-Free / TUI / Daemons)', tier: 'CORE' },
      { name: 'Python (Telemetry & Edge)', tier: 'CORE' },
      { name: 'Bash / Linux Shell', tier: 'CORE' },
      { name: 'TypeScript / React', tier: 'ACTIVE' },
    ],
  },
  {
    sector: 'Robotics & Control Layer',
    code: 'CTRL // 02',
    accent: 'amber',
    items: [
      { name: 'PLC & SCADA Integration', tier: 'CORE' },
      { name: 'WMS / WCS Orchestration', tier: 'CORE' },
      { name: 'DWS Scanners & Load Cells', tier: 'DEPLOYED' },
      { name: 'ARM64 Edge & Serial/TCP IPC', tier: 'ACTIVE' },
    ],
  },
  {
    sector: 'Cloud, Containers & IaC',
    code: 'INFRA // 03',
    accent: 'cyan',
    items: [
      { name: 'Docker & Kubernetes (K3s/EKS)', tier: 'CORE' },
      { name: 'AWS & Microsoft Azure', tier: 'ACTIVE' },
      { name: 'Terraform & Ansible', tier: 'ACTIVE' },
      { name: 'Nginx & WireGuard Mesh', tier: 'DEPLOYED' },
    ],
  },
  {
    sector: 'Observability, Data & CI/CD',
    code: 'OPS // 04',
    accent: 'emerald',
    items: [
      { name: 'GitHub Actions & GitOps', tier: 'CORE' },
      { name: 'Prometheus, Grafana & ELK', tier: 'CORE' },
      { name: 'geckoo NOC & SQLite WAL', tier: 'CORE' },
      { name: 'PostgreSQL & Redis', tier: 'ACTIVE' },
    ],
  },
];

export const JARVIS_SCAN_TARGETS: DiagnosticTarget[] = [
  {
    node: 'arc-core-host',
    domain: 'SYSTEMS',
    protocol: 'geckoo/unix-sock',
    latency: '0.4ms',
    status: 'ONLINE',
    detail: 'Thermal 46.2°C | SQLite WAL synced | systemd active',
  },
  {
    node: 'plc-sorter-array-01',
    domain: 'ROBOTICS',
    protocol: 'tcp/modbus-ipc',
    latency: '11.8ms',
    status: 'NOMINAL',
    detail: 'Diverter gates armed | 10,000 units/hr loop stable',
  },
  {
    node: 'yantrik-dws-s01',
    domain: 'HARDWARE',
    protocol: 'serial/optic',
    latency: '4.2ms',
    status: 'NOMINAL',
    detail: 'Volumetric laser + load cell calibrated | 0 drift',
  },
  {
    node: 'k3s-edge-cluster',
    domain: 'CLOUD',
    protocol: 'https/tls-1.3',
    latency: '18.5ms',
    status: 'SECURED',
    detail: '132+ repos automated | CodeQL + govulncheck green',
  },
];
