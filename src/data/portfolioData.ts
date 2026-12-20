import {
  DisciplineItem,
  ExperienceItem,
  ProjectItem,
  StackCategory,
  TelemetryNode,
} from '../types';

export const PROFILE = {
  name: 'Tushar Kanti Acharyya',
  shortName: 'Tushar',
  brand: 'tushar.acharyya',
  role: 'IT, Robotics & Automation Engineer',
  headline: 'Engineering systems where IT, Robotics, and Automation operate as one.',
  subheadline:
    'I design resilient cloud & Go infrastructure, integrate physical warehouse robotics, and automate industrial PLC/SCADA workflows—turning complex hardware-software stacks into reliable production platforms.',
  location: 'Nashik / Mumbai, India',
  availability: 'Available for remote & hybrid roles',
  email: 'tushar.codespace@gmail.com',
  github: 'https://github.com/Tushar-CodeSpace',
  linkedin: 'https://linkedin.com/in/tushar-acharyya',
  aptRepo: 'https://tushar-codespace.github.io/geckoo',
  metrics: [
    { value: '5+ yrs', label: 'Production Engineering' },
    { value: '10k/hr', label: 'Sorter Throughput' },
    { value: '< 15 ms', label: 'PLC Control Loop' },
    { value: '132+', label: 'Repos Automated' },
    { value: '99.98%', label: 'System Availability' },
  ],
};

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'IT',
    number: '01',
    title: 'IT & Distributed Systems',
    subtitle: 'Go Tooling • Kubernetes • Linux Infrastructure',
    description:
      'Building lightweight, dependency-minimal systems software in Go alongside resilient AWS, Azure, and Linux Kubernetes fleets.',
    highlights: [
      'Pure-Go & Rust static binaries (`geckoo`, `rpm2`, `bluekee`, `rtx`) & Unix socket IPC',
      'Kubernetes (EKS / AKS / K3s), Docker, Helm, WireGuard',
      'SQLite WAL, PostgreSQL, Redis & systemd service design',
      'Signed Debian/Ubuntu APT packaging & release engineering',
    ],
    metricLabel: 'Primary Stack',
    metricValue: 'Rust • Go • Python • Linux',
  },
  {
    id: 'ROBOTICS',
    number: '02',
    title: 'Robotics & Hardware Integration',
    subtitle: 'DWS Workstations • Sorter Lines • Edge Sensors',
    description:
      'Connecting dimensioning lasers, calibrated load cells, barcode camera arrays, and motorized sorting diverters to deterministic edge software.',
    highlights: [
      'YANTRIK DWS-S01 Static Dimensioning, Weighing & Scanning',
      'High-speed warehouse sorting hardware & conveyor actuators',
      'Sub-second sensor synchronization & fault recovery paths',
      'Edge ARM64 & industrial IPC Linux controller tuning',
    ],
    metricLabel: 'Line Capacity',
    metricValue: '10,000+ units / hr',
  },
  {
    id: 'AUTOMATION',
    number: '03',
    title: 'Control & CI/CD Automation',
    subtitle: 'PLC / SCADA • WMS / WCS • GitOps Pipelines',
    description:
      'Automating both shop-floor machine control loops and cloud software delivery—eliminating manual toil and catching regressions before deploy.',
    highlights: [
      'PLC & SCADA telemetry over low-latency TCP / Serial',
      'WMS & WCS real-time routing orchestration',
      'GitHub Actions CI/CD, Terraform & Ansible automation',
      'Prometheus, Grafana, govulncheck & CodeQL security gates',
    ],
    metricLabel: 'Response Loop',
    metricValue: '< 15 ms PLC sync',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'geckoo',
    title: 'geckoo',
    category: 'Systems & Native',
    accent: 'emerald',
    summary:
      'Agentless infrastructure & thermal monitor running continuously as a systemd daemon with `/etc/geckoo/config.yml`, SQLite WAL, Unix socket IPC, and signed APT repo.',
    fullDescription:
      'Built in pure Go (`CGO_ENABLED=0`) for continuous observability across Linux hosts, SSH targets, HTTP/TLS endpoints, TCP services, ICMP, and SNMP hardware. Runs as a 24/7 systemd service and lets operators attach an interactive terminal UI over `/run/geckoo/geckoo.sock` without interrupting collection.',
    tags: ['Go 1.27', 'systemd', 'SQLite WAL', 'Unix Socket', 'APT Packaging', 'SSH / SNMP'],
    features: [
      'Always-on background daemon with `SIGHUP` live config reload and scheduled pruning',
      'Automatic Linux hwmon / thermal_zone & SSH remote CPU temperature collection',
      'Distributed via GPG-signed GitHub Pages APT repository (`apt install geckoo`)',
      'Protected by a unified GitHub Actions pipeline with `-race`, `govulncheck`, and CodeQL',
    ],
    architecture: ['/etc/geckoo/config.yml', 'systemd Daemon', 'Async Probe Jobs', 'SQLite WAL', 'Unix Socket TUI'],
    metrics: [
      { label: 'Runtime', value: 'CGO-Free Go' },
      { label: 'Persistence', value: 'SQLite WAL' },
      { label: 'Delivery', value: 'Signed APT' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/geckoo',
    installCommand: 'curl -fsSL https://tushar-codespace.github.io/geckoo/install-apt.sh | sudo bash',
  },
  {
    id: 'rpm2',
    title: 'rpm2 (rpm)',
    category: 'Systems & Native',
    accent: 'amber',
    summary:
      'PM2-compatible Linux process manager in native Rust with split-brain Unix socket daemon, interactive ratatui monit TUI, default log rotation, and SQLite env store.',
    fullDescription:
      'Built in Rust with Tokio for Linux servers and industrial edge IPCs with zero runtime dependencies (no Node.js or Python needed to run the supervisor). Uses a single split-brain binary: short-lived CLI commands auto-spawn a detached `rpm __daemon` over `~/.rpm/rpm.sock` guarded by `flock`, managing child process trees via `setpgid`, automatic Node/Python `.venv` detection, built-in LogRotate, SQLite WAL env overrides, and signed Debian/Ubuntu APT packaging.',
    tags: ['Rust', 'Tokio', 'ratatui TUI', 'SQLite WAL', 'Unix Socket', 'APT Packaging'],
    features: [
      'PM2-compatible lifecycle commands (`start`, `reload`, `scale`, `monit`, `save`, `resurrect`, `ecosystem.config.json`)',
      'Built-in LogRotate on by default (`10 MB` + daily UTC rollover, `rpm logrotate` live tuning, optional gzip)',
      'Per-instance SQLite WAL environment store (`rpm env`) editable via CLI or in-TUI modals',
      'Distributed via GPG-signed GitHub Pages APT repository (`apt install rpm2`) for amd64 & arm64',
    ],
    architecture: ['CLI Client', '~/.rpm/rpm.sock', 'rpm __daemon (flock)', 'setpgid Supervisors', 'LogRotate + SQLite WAL'],
    metrics: [
      { label: 'Daemon RSS', value: '~3–8 MB' },
      { label: 'Startup', value: '< 10 ms' },
      { label: 'Delivery', value: 'Signed APT' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/rpm2',
    installCommand: 'curl -fsSL https://tushar-codespace.github.io/rpm2/install-apt.sh | sudo bash',
  },
  {
    id: 'bluekee',
    title: 'bluekee',
    category: 'Systems & Native',
    accent: 'emerald',
    summary:
      'Pure-Rust, CPU-first local LLM runtime and Ollama drop-in replacement powered by Candle, featuring an 11 MB binary, layer-by-layer disk streaming, and MoE support.',
    fullDescription:
      'Engineered to run local GGUF language models cleanly on CPU-only and low-RAM laptops with zero C++/CMake build dependencies. Ships Ollama-compatible (`/api/*`) and OpenAI-compatible (`/v1/*`) HTTP APIs, Modelfile support, automatic read-only reuse of existing `~/.ollama/models` blobs, multi-turn KV-cache continuation (`ChatKvState`), a live `/proc/meminfo` planner (`bluekee doctor`), and AirLLM-style layer-by-layer disk streaming with scoped background prefetch so models larger than RAM still run without OOMing.',
    tags: ['Rust', 'Candle', 'GGUF', 'Ollama API', 'OpenAI API', 'AVX2 / CPU'],
    features: [
      '11 MB pure-Rust binary (~236× smaller than Ollama snap) with 7.1 MB idle server RSS',
      'Layer-by-layer disk streaming (`--streaming`) with LRU layer cache & scoped background prefetch',
      'Multi-turn KV-cache continuation cutting Turn-2 prefill 6× on `qwen2.5:0.5b`',
      'Drop-in Ollama & OpenAI REST APIs, Modelfiles, `bluekee doctor`, and `bluekee bench`',
    ],
    architecture: ['CLI / HTTP APIs', 'EngineManager (KV)', 'Memory Planner', 'Full-RAM / StreamingModel', 'ModelStore (GGUF)'],
    metrics: [
      { label: 'Binary Size', value: '11 MB' },
      { label: 'Idle RSS', value: '7.1 MB' },
      { label: '3B Stream RSS', value: '1.71 GB' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/bluekee',
    installCommand: 'cargo install --git https://github.com/Tushar-CodeSpace/bluekee.git',
  },
  {
    id: 'rtx',
    title: 'rtx',
    category: 'Systems & Native',
    accent: 'sky',
    summary:
      'Zero-dependency React-inspired declarative Terminal UI framework for Go featuring a keyed reconciler, hooks, flex layout solver, and diffed ANSI renderer.',
    fullDescription:
      'Designed from scratch with zero third-party packages so Go engineers can build fast, composable terminal dashboards with functional components, hooks (`UseState`, `UseReducer`, `UseContext`, `UseEffectOnce`), mouse/keyboard handling, and deterministic virtual TTY integration tests.',
    tags: ['Go', 'Zero Dependencies', 'Hooks API', 'Flexbox Layout', 'ANSI Renderer'],
    features: [
      'Predictable component tree & keyed state reconciliation',
      'Built-in UI primitives: Sparkline, ProgressBar, Modal, Badge, Spinner, Table',
      'Headless `testkit` harness verified under `go test -race`',
      'Production-proven powering the `geckoo` observability console',
    ],
    architecture: ['Components', 'Hooks State', 'Flex Layout Engine', 'Cell Diff Buffer', 'ANSI Output'],
    metrics: [
      { label: 'External Deps', value: 'Zero' },
      { label: 'Layout', value: 'Flexbox' },
      { label: 'Render', value: 'Diff Buffer' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/rtx',
    installCommand: 'go get github.com/Tushar-CodeSpace/rtx@latest',
  },
  {
    id: 'yantrik-dws',
    title: 'YANTRIK DWS-S01',
    category: 'Robotics & PLC',
    accent: 'amber',
    summary:
      'Static Dimensioning, Weighing & Scanning workstation software synchronizing volumetric sensors, load cells, and barcode arrays with warehouse pipelines.',
    fullDescription:
      'Industrial automation software controlling multi-sensor fulfillment workstations. Captures volumetric parcel geometry, calibrated scale weight, and optical barcode reads in a single sub-second cycle with local fault resilience.',
    tags: ['Python', 'DWS Hardware', 'Serial / TCP', 'Edge Linux', 'WMS Integration'],
    features: [
      'Millisecond acquisition across depth sensors, scales, and optical scanners',
      'Offline-resilient local queueing during upstream WMS connectivity drops',
      'Built-in hardware calibration diagnostics and error telemetry',
      'Engineered for continuous high-volume fulfillment operations',
    ],
    architecture: ['Optical Array', 'Load Cell / Depth', 'Python Edge Core', 'Validator', 'WMS API'],
    metrics: [
      { label: 'Cycle Time', value: '< 1.2 s' },
      { label: 'Integration', value: 'Multi-Sensor' },
      { label: 'Reliability', value: 'Local Buffer' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/yantrik-dws',
  },
  {
    id: 'sorter-wcs',
    title: 'Warehouse Sorter Orchestrator',
    category: 'Robotics & PLC',
    accent: 'amber',
    summary:
      'High-throughput sorting line platform coordinating shop-floor PLC controllers, conveyor diverters, WMS/WCS routers, and containerized edge nodes.',
    fullDescription:
      'Production deployment architecture for automated industrial sorting systems. Bridges physical PLC control boards and edge Linux servers with sub-15ms actuation latency and automated Prometheus observability.',
    tags: ['Python', 'PLC / SCADA', 'Docker', 'WMS / WCS', 'Prometheus'],
    features: [
      'Bidirectional low-latency socket communication between PLC boards and WCS',
      'Automatic fallback routing paths eliminating sorting bottlenecks',
      'Containerized edge updates across distributed industrial Linux gateways',
      'Real-time dashboards for lane throughput and fault detection',
    ],
    architecture: ['PLC Sorter', 'TCP Socket Bridge', 'Edge Gateway', 'WCS Engine', 'Grafana'],
    metrics: [
      { label: 'Throughput', value: '10,000 / hr' },
      { label: 'PLC Latency', value: '< 15 ms' },
      { label: 'Uptime', value: '99.98%' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace',
  },
  {
    id: 'action-mesh',
    title: 'Action-Engine & MeshCore',
    category: 'Systems & Native',
    accent: 'indigo',
    summary:
      'Event-driven automation runner (`Action-Engine`, Python) paired with peer-to-peer Go node coordination (`MeshCore`) and `HA_AGENT`.',
    fullDescription:
      'Modular tooling for connecting physical automation triggers, distributed lab nodes, and background agents across heterogeneous Linux and embedded environments.',
    tags: ['Go', 'Python', 'Automation', 'Mesh Networking', 'Edge Agents'],
    features: [
      'Rule-driven task execution connecting system events to hardware actions',
      'Lightweight node communication and state coordination in Go',
      'Built cleanly for single-board computers and automation testbeds',
    ],
    architecture: ['Trigger Event', 'Action-Engine', 'MeshCore Node', 'Target Action'],
    metrics: [
      { label: 'Languages', value: 'Go + Python' },
      { label: 'Topology', value: 'Distributed' },
      { label: 'Overhead', value: 'Minimal' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/Action-Engine',
  },
  {
    id: 'octyn-glitch',
    title: 'OcTyn & GliTch Platforms',
    category: 'Cloud & DevOps',
    accent: 'sky',
    summary:
      'GitOps CI/CD automation platform and self-hosted PaaS portal standardizing Kubernetes rollouts, Nginx SSL ingress, and multi-cloud observability.',
    fullDescription:
      'End-to-end DevOps tooling designed to streamline cluster provisioning, container deployments, automated TLS certificates, and Prometheus/Grafana monitoring across AWS, Azure, and bare-metal servers.',
    tags: ['TypeScript', 'Kubernetes', 'GitHub Actions', 'Docker', 'AWS', 'Nginx'],
    features: [
      'Standardized reusable GitHub Actions workflows across 132+ repositories',
      'Automated Nginx reverse proxy generation & Let’s Encrypt SSL lifecycle',
      'One-click isolated environments and database snapshot automation',
    ],
    architecture: ['GitHub Push', 'CI Pipeline', 'Registry', 'Kubernetes / Docker', 'Prometheus'],
    metrics: [
      { label: 'Deploy Time', value: '< 3 mins' },
      { label: 'Repos Migrated', value: '132+' },
      { label: 'Clouds', value: 'AWS / Azure' },
    ],
    githubUrl: 'https://github.com/Tushar-CodeSpace/OcTyn-DevOps-Services',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'nido',
    period: '2024 — Present',
    role: 'Senior DevOps Engineer',
    company: 'Nido Machineries Pvt Ltd',
    location: 'India',
    domain: 'Industrial Robotics Infrastructure & Cloud',
    summaryPoints: [
      'Architected CI/CD pipelines and containerized edge deployments for WMS/WCS machinery software',
      'Integrated edge Linux gateways directly with industrial sorting machines and conveyor PLC networks',
      'Built 24/7 Prometheus and Grafana observability covering 50+ live production nodes',
    ],
    impactMetrics: [
      'Reduced deployment turnaround from hours to under 15 minutes',
      'Automated backups, secure VPN access, and daemon failover recovery',
    ],
    stack: ['Docker', 'Kubernetes', 'Linux', 'Python', 'Go', 'WMS/WCS', 'Prometheus', 'Grafana'],
  },
  {
    id: 'flipkart',
    period: '2021 — 2024',
    role: 'Automation Engineer',
    company: 'Flipkart Automation',
    location: 'India',
    domain: 'Automated Warehouse Sorting Systems',
    summaryPoints: [
      'Led on-site and remote commissioning of high-speed automated warehouse sorting machines',
      'Integrated barcode camera telemetry, dimensioning, and weighing systems with backend databases',
      'Resolved critical hardware-to-software timing issues during peak fulfillment volume',
    ],
    impactMetrics: [
      'Supported sorting lines operating at 10,000+ parcels/hour',
      'Trained field engineering & operations teams on diagnostic workflows',
    ],
    stack: ['Sorting Robotics', 'Python', 'Linux', 'PLC Telemetry', 'Hardware Integration'],
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    title: 'Systems & Languages',
    subtitle: 'Compiled binaries, daemons & automation',
    items: [
      { name: 'Rust (Tokio / ratatui / CLI)', level: 'Core' },
      { name: 'Go (CGO-Free / CLI / TUI)', level: 'Core' },
      { name: 'Python (Telemetry & Edge)', level: 'Core' },
      { name: 'Bash / POSIX Shell', level: 'Core' },
      { name: 'TypeScript & React', level: 'Proficient' },
    ],
  },
  {
    title: 'Robotics & Industrial Control',
    subtitle: 'Physical hardware & machine loops',
    items: [
      { name: 'PLC & SCADA Integration', level: 'Core' },
      { name: 'WMS / WCS Orchestration', level: 'Core' },
      { name: 'DWS Scanners & Load Cells', level: 'Production' },
      { name: 'ARM64 Edge & Serial / TCP', level: 'Production' },
    ],
  },
  {
    title: 'Cloud & Orchestration',
    subtitle: 'Containers, IaC & networking',
    items: [
      { name: 'Docker & Kubernetes (K3s / EKS)', level: 'Core' },
      { name: 'AWS & Microsoft Azure', level: 'Production' },
      { name: 'Terraform & Ansible', level: 'Production' },
      { name: 'Nginx & WireGuard Mesh', level: 'Proficient' },
    ],
  },
  {
    title: 'Observability, Data & CI/CD',
    subtitle: 'Monitoring, storage & pipelines',
    items: [
      { name: 'GitHub Actions & GitOps', level: 'Core' },
      { name: 'Prometheus, Grafana & ELK', level: 'Core' },
      { name: 'SQLite WAL, PostgreSQL & Redis', level: 'Production' },
      { name: 'CodeQL, govulncheck & APT', level: 'Core' },
    ],
  },
];

export const TELEMETRY_NODES: TelemetryNode[] = [
  {
    id: 'n-edge',
    layer: 'ROBOTICS',
    name: 'yantrik-dws-s01',
    protocol: 'serial/tcp-ipc',
    latencyMs: 4.2,
    status: 'Synced',
    note: 'Volumetric laser + load cell calibrated',
  },
  {
    id: 'n-plc',
    layer: 'AUTOMATION',
    name: 'plc-sorter-01',
    protocol: 'wcs/socket',
    latencyMs: 11.8,
    status: 'Optimal',
    note: 'Conveyor diverter loop at 10k parcels/hr',
  },
  {
    id: 'n-daemon',
    layer: 'IT',
    name: 'geckoo-daemon',
    protocol: 'unix-sock/wal',
    latencyMs: 0.4,
    status: 'Healthy',
    note: 'systemd active • /etc/geckoo • 46.2°C',
  },
  {
    id: 'n-k8s',
    layer: 'IT',
    name: 'k3s-prod-mesh',
    protocol: 'https/tls-1.3',
    latencyMs: 18.5,
    status: 'Healthy',
    note: 'GitHub Actions + govulncheck green',
  },
];
