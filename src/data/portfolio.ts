export type ProjectCategory = 'All' | 'Full-Stack & AI' | 'Backend & QA' | 'Systems & Linux';

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  note?: string;
  metrics?: string;
  stack: string[];
  links: ProjectLink[];
}

export interface SystemsLab {
  name: string;
  description: string;
  metric: string;
  repoUrl: string;
  tags: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const RESUME_URL = 'https://drive.google.com/file/d/11Xb7JDarbsY2JCyfaFiUZNbOwGMUUkHs/view';

export const PROFILE = {
  eyebrow: '2026 B.Tech CSE (AI) · Open to Remote Roles (India / APAC)',
  name: 'Yash Sudheer Dixit',
  headline: 'Full-Stack, Applied AI & Reliability Engineer.',
  subheadline:
    'I build production-ready web apps, automated QA frameworks, and resilient backend systems — from Next.js & FastAPI to Java, PostgreSQL, and Linux.',
  location: 'Chandrapur, Maharashtra, India (Remote — India / APAC)',
  email: 'yashsudhirdixit16@gmail.com',
  phone: '+91 8767671624',
  github: 'https://github.com/yashsudheerdixit',
  linkedin: 'https://www.linkedin.com/in/yashsudheerdixit/',
};

export const FILTER_TABS: ProjectCategory[] = [
  'All',
  'Full-Stack & AI',
  'Backend & QA',
  'Systems & Linux',
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'nightreel',
    title: 'NightReel',
    category: 'Full-Stack & AI',
    summary:
      'Full-stack Next.js 15 web application with TypeScript, Tailwind CSS, Gemini/Groq AI fallback routing, XSS-safe HTML export, and automated CI.',
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'Groq', 'CI'],
    links: [
      { label: 'Live', href: 'https://nightreel.onrender.com', primary: true },
      { label: 'Code', href: 'https://github.com/yashsudheerdixit/nightreel' },
    ],
  },
  {
    id: 'sentinel-qe',
    title: 'Sentinel QE',
    category: 'Backend & QA',
    summary:
      'End-to-end UI & API test automation framework with AI root-cause analysis, CI integration, and live reporting dashboard.',
    metrics: '24/24 Playwright (Chromium + Firefox) · 10/10 Pytest · 189.44 RPS · 109.16 ms p95',
    stack: ['Playwright', 'TypeScript', 'Pytest', 'k6', 'AI RCA', 'CI'],
    links: [
      {
        label: 'Live Dashboard',
        href: 'https://yashsudheerdixit.github.io/sentinel-qe-framework/',
        primary: true,
      },
      {
        label: 'Test Report',
        href: 'https://yashsudheerdixit.github.io/sentinel-qe-framework/playwright-report/',
      },
      { label: 'Code', href: 'https://github.com/yashsudheerdixit/sentinel-qe-framework' },
    ],
  },
  {
    id: 'signalscout',
    title: 'SignalScout',
    category: 'Full-Stack & AI',
    summary:
      'Asynchronous FastAPI prospect-discovery backend with 9 data connectors, entity deduplication, Docker packaging, and interactive Swagger docs.',
    metrics: '9 Connectors · 12/12 Pytest · Docker + CI Green',
    stack: ['FastAPI', 'Python', 'AsyncIO', 'Gemini API', 'Docker', 'Pytest'],
    links: [
      {
        label: 'Live UI',
        href: 'https://ai-prospect-discovery-e7xj.onrender.com',
        primary: true,
      },
      {
        label: 'Swagger Docs',
        href: 'https://ai-prospect-discovery-e7xj.onrender.com/docs',
      },
      { label: 'Code', href: 'https://github.com/yashsudheerdixit/ai-prospect-discovery' },
    ],
  },
  {
    id: 'revolut-ledger-service',
    title: 'Revolut Ledger Service',
    category: 'Backend & QA',
    summary:
      'Multi-currency wallet & atomic double-entry transfer API built with canonical FOR UPDATE locking, Redis idempotency, Lua velocity limits, JWT/API-key auth, least-privilege DB role, and Gitleaks CI.',
    note: 'Independent / academic project.',
    metrics: '18/18 Spock TDD & Security Tests · Docker + CI Green',
    stack: ['Java 21', 'SparkJava', 'jOOQ', 'PostgreSQL 16', 'Redis 7', 'Spock'],
    links: [
      {
        label: 'Code',
        href: 'https://github.com/yashsudheerdixit/revolut-ledger-service',
        primary: true,
      },
    ],
  },
];

export const SYSTEMS_LABS: SystemsLab[] = [
  {
    name: 'cpp-packet-lpm-engine',
    description:
      'Zero-dependency C++20 L2–L4 .pcap parser & 32-bit binary Radix Trie LPM — 50,000 prefixes / 1,000,000 lookups in 152.16 ms.',
    metric: '152.16 ns/lookup · 6.57 MLPS · ASan+UBSan green',
    repoUrl: 'https://github.com/yashsudheerdixit/cpp-packet-lpm-engine',
    tags: ['C++20', 'CMake', 'CTest', 'ASan/UBSan'],
  },
  {
    name: 'l3-routing-telemetry-lab',
    description:
      '3-router FRRouting OSPF Area 0 + eBGP Containerlab topology with Python failover & telemetry verification.',
    metric: '6/6 BGP Established · 244.38 ms failover · 11/11 pytest',
    repoUrl: 'https://github.com/yashsudheerdixit/l3-routing-telemetry-lab',
    tags: ['FRRouting', 'OSPF', 'BGP', 'Containerlab'],
  },
  {
    name: 'k3s-linux-telemetry-lab',
    description:
      '2-node K3s cluster with default-deny L3/L4 NetworkPolicy, Prometheus + Grafana, and graceful SIGTERM shutdown cutting pod-deletion MTTR from 30,730 ms to 3,500.53 ms.',
    metric: '3,500.53 ms MTTR · 4.75 ms p95 · 10/10 pytest',
    repoUrl: 'https://github.com/yashsudheerdixit/k3s-linux-telemetry-lab',
    tags: ['K3s', 'NetworkPolicy', 'Prometheus', 'Grafana'],
  },
  {
    name: 'linux-tcp-fault-diagnostics',
    description:
      'Isolated Linux ip netns + tc netem + iperf3 TCP fault-injection & auto-triage harness covering packet loss and PMTU blackhole scenarios.',
    metric: '56,070.70 → 9,226.45 Mbps @ 2% loss · 6/6 pytest',
    repoUrl: 'https://github.com/yashsudheerdixit/linux-tcp-fault-diagnostics',
    tags: ['ip netns', 'tc netem', 'iperf3', 'Python'],
  },
  {
    name: 'netconf-config-drift-agent',
    description:
      'Intent-based YAML golden-config auditor against live FRR vtysh JSON detecting 3 drifts and executing 8 idempotent rollback commands.',
    metric: '690.69 ms detect · 892.23 ms rollback · 7/7 pytest',
    repoUrl: 'https://github.com/yashsudheerdixit/netconf-config-drift-agent',
    tags: ['FRRouting', 'YAML', 'Python', 'CI'],
  },
];

export const ADDITIONAL_REPOS = [
  'rag-eval-bench',
  'sql-warehouse-dq-monitor',
  'medallion-lakehouse-etl',
  'ml-churn-serving-api',
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Full Stack Developer Intern',
    company: 'SS Infotech Pvt. Ltd., Nagpur',
    period: 'Dec 2025 – May 2026',
    bullets: [
      'Built full-stack features and REST API integrations in React, Node.js, Express.js, and MongoDB for Rajdarbar Unlocking Doors.',
      'Owned debugging, regression testing, and technical documentation in an Agile workflow.',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Tech, Computer Science & Engineering (AI)',
  institution: 'G.H. Raisoni College of Engineering (GHRCE), Nagpur',
  period: 'Nov 2022 – Jun 2026',
  grade: 'CGPA: 7.26 / 10 (~65.1%)',
};

export const CREDENTIALS = [
  'Research Paper Presenter, ICCCNet 2026 — "Brain Box" (AI-powered dual-portal exam management system)',
  'McKinsey Forward Program',
  'Team Captain, Capgemini AgentifAI Buildathon',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Java 21', 'SQL', 'Bash', 'C++20'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js 15', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    label: 'Backend & Data',
    items: [
      'FastAPI',
      'Node.js',
      'Express.js',
      'SparkJava',
      'jOOQ',
      'PostgreSQL 16',
      'MongoDB',
      'Redis 7',
      'ChromaDB',
      'LangChain',
    ],
  },
  {
    label: 'Testing & DevOps',
    items: [
      'Playwright',
      'Pytest',
      'Spock (TDD)',
      'Docker',
      'K3s/Kubernetes',
      'GitHub Actions CI/CD',
      'Linux',
      'Git',
      'Postman/cURL',
    ],
  },
];
