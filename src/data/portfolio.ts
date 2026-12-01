export interface ArchitectureHighlight {
  title: string;
  description: string;
}

export interface MetricPill {
  value: string;
  label: string;
}

export interface WebSystemProject {
  id: string;
  title: string;
  flagship?: boolean;
  status: 'Live';
  year: string;
  description: string;
  metrics?: MetricPill[];
  highlights?: ArchitectureHighlight[];
  tags: string[];
  liveUrl: string;
  sourceUrl?: string;
}

export interface NativeAppProject {
  id: string;
  title: string;
  platform: 'macOS' | 'Android';
  platformBadge: string;
  status: 'Live' | 'Source';
  meta: string;
  description: string;
  highlights?: ArchitectureHighlight[];
  tags: string[];
  githubPageUrl?: string;
  sourceUrl: string;
}

export interface CourseworkProject {
  id: string;
  title: string;
  status: 'Live' | 'Source';
  meta: string;
  description: string;
  highlights?: ArchitectureHighlight[];
  tags: string[];
  liveUrl?: string;
  sourceUrl: string;
}

export interface EditorialEntry {
  id: string;
  meta: string;
  title: string;
  organization: string;
  description?: string;
  bullets?: { label: string; text: string }[];
}

export interface SkillRow {
  label: string;
  prose?: string;
  tags?: string[];
}

export const PROFILE = {
  monogram: 'MH',
  shortName: 'Monowar Husain',
  fullName: 'Monowar Husain Omi',
  eyebrow: 'B.Sc. CSE @ BRAC University · Computer Vision & Distributed Systems',
  subtitle: 'Prospective PhD Student & Undergraduate Researcher · Lifelong Learner',
  bio: 'I am an undergraduate student in Computer Science & Engineering at BRAC University (BRACU) focusing on scalable distributed systems, privacy-preserving AI, and computer vision. I possess a strong foundation in computational mathematics and medical image processing.',
  email: 'monowarhusainomi@gmail.com',
  links: {
    github: 'https://github.com/MonowarHusain',
    linkedin: 'https://www.linkedin.com/in/monowarhusain',
    twitter: 'https://twitter.com/MonowarHusain',
    blog: 'https://monowarhusain.github.io/iMono-blog/',
  },
  heroSpecs: [
    { label: 'Primary Focus', value: '3D Medical Imaging & Scalable Systems' },
    { label: 'Flagship Systems', value: 'MonoRx · GoMono · MonoBond · CGPACalc' },
    { label: 'Base & Status', value: 'Dhaka, BD · Prospective PhD Researcher' },
  ],
};

export const WEB_SYSTEMS: WebSystemProject[] = [
  {
    id: 'monorx',
    title: 'MonoRx',
    flagship: true,
    status: 'Live',
    year: '2026',
    description:
      'Full-stack Hospital Information System (HIS) and clinical operations platform built with Next.js, TypeScript, and Firebase. Integrates an offline-first 21,714-medicine Bangladesh MedEx catalog, priority-based RBAC governance, OPD-to-pharmacy clinical workflows, QR-verified medical records, and SLA engineering ticketing.',
    metrics: [
      { value: '21,714', label: 'MedEx Drug Index' },
      { value: '8-Role', label: 'Priority RBAC' },
      { value: '<5ms', label: 'Offline Search' },
    ],
    highlights: [
      {
        title: 'Offline-First 21.7k MedEx Catalog & Safety Engine',
        description:
          'Compiles 21,714 commercial medicines into a compressed indexed JSON engine for sub-5ms multi-token autocomplete, generic brand equivalents, BDT pricing, and real-time drug-allergy cross-reactivity alerts.',
      },
      {
        title: '8-Role Priority RBAC & Immutable Audit Trail',
        description:
          'Enforces a 0-indexed authority hierarchy (P0 Super Admin, P1 read-only Admin Oversight, and P2–P7 departmental workstations) backed by Firestore security rules and tamper-proof login, print, and CRUD audit logs.',
      },
      {
        title: 'End-to-End Clinical, Billing & SLA Suite',
        description:
          'Connects OPD queue management, digital prescriptions, gender-aware pathology reporting, batch pharmacy inventory, BDT invoicing, zero-auth public QR document verification, and Alt+T biomedical/IT SLA ticketing.',
      },
    ],
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    liveUrl: 'https://rx.mono.bro.bd',
  },
  {
    id: 'gomono',
    title: 'GoMono',
    status: 'Live',
    year: '2026',
    description:
      'High-performance, zero-storage URL shortening and link intelligence platform built with Next.js, TypeScript, and Firebase. Pairs dynamic device-based smart routing and click analytics with a client-side Custom QR Studio and an interactive CSV Grid Engine without server-side file storage.',
    highlights: [
      {
        title: 'Zero-Storage QR Studio',
        description:
          'Generates customizable, vector-branded QR codes (Wi-Fi, vCard, App Store, URL) with instant high-res PNG and SVG exports entirely client-side.',
      },
      {
        title: 'Standalone CSV Studio & Grid Engine',
        description:
          'Virtualized browser-based spreadsheet editor supporting bulk sanitization, deduplication, batch QR ZIP exports, and one-click URL shortening.',
      },
      {
        title: 'Smart Routing & Security Suite',
        description:
          'User-agent device routing (iOS/Android/Desktop), password-protected link interception, automated date/click expiration, and real-time click analytics.',
      },
    ],
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    liveUrl: 'https://go.mono.bro.bd/',
  },
  {
    id: 'monobond',
    title: 'MonoBond',
    status: 'Live',
    year: '2026',
    description:
      'Full-stack financial utility automating digital vault management and quarterly draw verification for Bangladesh Bank 100 Taka Prize Bonds, with automated email win alerts, searchable public draw archives, member-gated support ticketing, and an AI-assisted admin console.',
    highlights: [
      {
        title: 'Automated Prize Bond Vault',
        description:
          'Enables users to store up to 1,000 zero-padded 7-digit prize bonds via single or bulk import with automated matching against official Bangladesh Bank draw results.',
      },
      {
        title: 'Enterprise Admin & Security Console',
        description:
          'Features an AI-assisted CSV draw importer with strict tier validation, automated transactional win alerts, OAuth authentication with step-up OTP security, and an integrated support ticket system.',
      },
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Auth.js', 'Tailwind CSS'],
    liveUrl: 'https://bond.mono.bro.bd/',
  },
  {
    id: 'cgpacalc',
    title: 'CGPACalc.pro',
    status: 'Live',
    year: '2024 – Present',
    description:
      'Client-side computational utility that securely parses raw university transcripts into interactive degree audits via PDF.js with zero server-side data transmission, integrating algorithmic retake calculations and dynamic track detection.',
    tags: ['JavaScript', 'PDF.js', 'Chart.js', 'RegEx'],
    liveUrl: 'https://cgpacalc.pro.bd',
    sourceUrl: 'https://github.com/MonowarHusain/bracu_cgpacalc',
  },
];

export const MACOS_APPS: NativeAppProject[] = [
  {
    id: 'clean-keys',
    title: 'Clean Keys',
    platform: 'macOS',
    platformBadge: 'macOS · Utility',
    status: 'Live',
    meta: 'v1.0.0 · 2026',
    description:
      'Native macOS keyboard and input lock utility designed for safe physical hardware cleaning. Temporarily intercepts and blocks accidental keystrokes while keeping trackpad input active with a deterministic unlock control so MacBook keyboards can be wiped down without triggering shortcuts.',
    highlights: [
      {
        title: 'System-Level Event Interception',
        description:
          'Captures and suppresses hardware keyboard events cleanly at the macOS input layer while keeping trackpad gestures and an unmistakable menu bar unlock control active.',
      },
      {
        title: 'Zero-Telemetry Native Footprint',
        description:
          'Built in pure Swift as a universal Apple Silicon & Intel binary with instant launch, minimal memory overhead, and zero background network activity.',
      },
    ],
    tags: ['Swift', 'macOS', 'AppKit', 'GitHub Pages'],
    githubPageUrl: 'https://monowarhusain.github.io/CleanKeys/',
    sourceUrl: 'https://github.com/MonowarHusain/CleanKeys',
  },
  {
    id: 'mac-stats',
    title: 'Mac Stats',
    platform: 'macOS',
    platformBadge: 'macOS · System Monitor',
    status: 'Live',
    meta: 'v1.0.0 · 2026',
    description:
      'Native macOS hardware telemetry and system resource monitor providing real-time visibility into CPU utilization, Apple Silicon GPU activity, memory pressure, battery health, thermal state, and network throughput in a notch-safe menu bar pill (~55 MB footprint).',
    highlights: [
      {
        title: 'Low-Overhead Kernel & IOKit Sampling',
        description:
          'Polls macOS CPU, IOAccelerator GPU, vm_stat memory compression, thermal pressure, and Bluetooth metrics directly across 9 offline collectors with minimal CPU wakeups.',
      },
      {
        title: 'Utilitarian Native Interface',
        description:
          'Presents tabular monospace metrics (tabular-nums) alongside a hardened 127.0.0.1 telemetry dashboard, /api/stats JSON endpoint, and 365-day SQLite WAL peak store.',
      },
    ],
    tags: ['Python', 'macOS', 'SQLite', 'GitHub Pages'],
    githubPageUrl: 'https://monowarhusain.github.io/mac-stats/',
    sourceUrl: 'https://github.com/MonowarHusain/mac-stats',
  },
  {
    id: 'agui-monitor',
    title: 'AGUI Monitor',
    platform: 'macOS',
    platformBadge: 'macOS · Developer Tool',
    status: 'Live',
    meta: '2026',
    description:
      'Native macOS companion monitor for Antigravity IDE (agy) agent workflows, tracking active sessions, rolling 5-hour quota resets, token splits, and 1-year usage telemetry in a clean local-first desktop utility.',
    highlights: [
      {
        title: 'Real-Time Agent & Workspace Telemetry',
        description:
          'Monitors local ~/.gemini/**/*.jsonl transcripts, active CLI/IDE processes, and execution states via stat caching without interrupting ongoing coding queues.',
      },
      {
        title: 'Native macOS Integration',
        description:
          'Pairs a PyObjC macOS menu bar ticker with a 127.0.0.1:4599 telemetry dashboard and persistent 365-day SQLite history ledger matching Light and Dark appearance modes.',
      },
    ],
    tags: ['Python', 'PyObjC', 'SQLite', 'macOS', 'GitHub Pages'],
    githubPageUrl: 'https://monowarhusain.github.io/agy-monitor/',
    sourceUrl: 'https://github.com/MonowarHusain/agy-monitor',
  },
];

export const ANDROID_APPS: NativeAppProject[] = [
  {
    id: 'bashacare',
    title: 'BashaCare',
    platform: 'Android',
    platformBadge: 'Android · Kotlin',
    status: 'Source',
    meta: "CSE489 · Fall '26",
    description:
      'Apartment building maintenance management ecosystem pairing a native Kotlin Android application with a Next.js administrative web dashboard and Firebase Authentication/Firestore. Streamlines flat-owner issue reporting, building-manager dispatch, and technician workflow tracking.',
    highlights: [
      {
        title: 'Role-Based Maintenance Workflow',
        description:
          'Enables flat owners to log maintenance tickets with real-time status updates while empowering building managers to triage, assign, and record technician workflow progress directly without requiring a separate technician app.',
      },
      {
        title: 'Cross-Platform Firebase Sync',
        description:
          'Synchronizes resident complaints, building notices, and resolution logs in real time between the Android client and Next.js management portal via Cloud Firestore.',
      },
    ],
    tags: ['Kotlin', 'Android Studio', 'Firebase Auth', 'Firestore', 'Next.js'],
    sourceUrl: 'https://github.com/MonowarHusain/BashaCare',
  },
  {
    id: 'vangtichai',
    title: 'VangtiChai',
    platform: 'Android',
    platformBadge: 'Android · Kotlin',
    status: 'Source',
    meta: 'CSE489',
    description:
      'Interactive Bangladeshi Taka denomination and change-breakdown utility engineered in Kotlin for Android. Features adaptive portrait and landscape layouts alongside integrated Media3 ExoPlayer multimedia playback.',
    highlights: [
      {
        title: 'Greedy Denomination Breakdown Engine',
        description:
          'Computes exact note counts across BDT denominations (৳1000 down to ৳1) in real time with state preservation across configuration changes.',
      },
      {
        title: 'Adaptive Dual-Orientation UI & Media3',
        description:
          'Delivers distinct, ergonomic XML/Compose layouts for portrait and landscape viewports paired with native Media3 ExoPlayer audio/video integration.',
      },
    ],
    tags: ['Kotlin', 'Android SDK', 'Media3 ExoPlayer', 'Material Design'],
    sourceUrl: 'https://github.com/MonowarHusain/CSE489Assignment2',
  },
  {
    id: 'biggernumber',
    title: 'BiggerNumberGame',
    platform: 'Android',
    platformBadge: 'Android · Kotlin',
    status: 'Source',
    meta: 'CSE489',
    description:
      'Native Android number comparison game built in Kotlin focusing on event-driven UI state management, randomized bound generation, and responsive feedback mechanics.',
    tags: ['Kotlin', 'Android Studio', 'Android SDK'],
    sourceUrl: 'https://github.com/MonowarHusain/BiggerNumberGame',
  },
];

export const COURSEWORK_PROJECTS: CourseworkProject[] = [
  {
    id: 'meal-distribution',
    title: 'Meal Distribution System: Scalable Logistics & Payment Infrastructure',
    status: 'Live',
    meta: "2026 · Database Systems Coursework - Spring'26",
    description:
      'Full-stack institutional catering and logistics orchestration platform built with Next.js App Router, Neon Serverless PostgreSQL, and Tailwind CSS. Features a 3NF relational architecture powering four role-segregated portals, a multi-stage kitchen order state machine, simulated bKash/Card payment processing, customer item reviews, and an instant zero-friction demo role switcher.',
    highlights: [
      {
        title: 'Serverless PostgreSQL & 3NF Relational Layer',
        description:
          'Backed by Neon Serverless PostgreSQL with pooled connections, normalized 3NF schemas (Order, Order_History, Payment), idempotent migrations, and automatic casing normalization for resilient serverless execution.',
      },
      {
        title: 'Four-Tier RBAC & Lifecycle State Machine',
        description:
          'Enforces role governance across Customer, Kitchen, Delivery, and Admin domains using HTTP-only session cookies and proxy middleware. Tracks order progression through strict chronological stages (Pending → Kitchen_Accepted → Cooking_Done → Dispatched → Delivered).',
      },
      {
        title: 'Instant Demo Switcher & Commerce Engine',
        description:
          'Incorporates a floating, zero-logout role switcher for recruiter evaluations, a reactive menu catalog with cart state management, simulated digital checkout, and verified post-delivery star-rating feedback loops.',
      },
    ],
    tags: ['Next.js', 'PostgreSQL (Neon)', 'Tailwind CSS', 'Node.js'],
    liveUrl: 'https://meal-distribution.vercel.app/',
    sourceUrl: 'https://github.com/MonowarHusain/meal-distribution',
  },
  {
    id: 'medical-sos',
    title: 'Medical SOS: Real-Time Emergency Dispatch & Telemedicine System',
    status: 'Live',
    meta: "2025 · Database Systems Coursework - Fall'25",
    description:
      'Full-stack emergency healthcare, telemedicine, and pharmacy management platform built with Next.js App Router, TypeScript, Prisma, Neon Serverless PostgreSQL, and Tailwind CSS. Features one-tap emergency SOS dispatch with GPS fallback, digital doctor consultation queues with prescription issuance, multi-item pharmacy ordering with rider fulfillment, and an instant live database role switcher.',
    highlights: [
      {
        title: 'Relational PostgreSQL Architecture & Connection Resiliency',
        description:
          'Backed by Neon Serverless PostgreSQL and Prisma ORM with connection pooling, dual serverless binary targets (native, rhel-openssl-3.0.x), and strict foreign key relations modeling emergency calls, appointments, multi-item orders, and user health cards.',
      },
      {
        title: 'Five-Role RBAC & Lifecycle State Machine',
        description:
          'Enforces deterministic role routing across Patient, Doctor, Driver, Delivery, and Admin domains using Next.js Server Actions, tracking chronological status progressions from SOS dispatch to doctor prescription completion and doorstep pharmacy package delivery.',
      },
      {
        title: 'Live Demo Switcher & Graceful Geolocation',
        description:
          'Features an on-screen instant database role mutator and one-click account switcher for viva evaluations, paired with automated central Dhaka GPS fallback (23.8103, 90.4125) ensuring uninterrupted distress signaling when browser geolocation is unavailable.',
      },
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL (Neon)', 'Prisma', 'Tailwind CSS'],
    liveUrl: 'https://medical-sos-one.vercel.app/',
    sourceUrl: 'https://github.com/MonowarHusain/medical-sos',
  },
  {
    id: 'tank-battle-3d',
    title: 'Tank-Battle-3D',
    status: 'Source',
    meta: '2023 · Computer Graphics Coursework',
    description:
      'Programmed interactive graphical simulations utilizing raw OpenGL bindings, entirely bypassing commercial rendering engines. Emphasis was placed on foundational implementations of Midpoint Line algorithms, matrix transformations, and multi-perspective rendering pipelines.',
    tags: ['Python', 'OpenGL'],
    sourceUrl: 'https://github.com/MonowarHusain/Tank-Battle-3D',
  },
];

export const EDUCATION_ENTRIES: EditorialEntry[] = [
  {
    id: 'bracu-bsc',
    meta: 'Expected May 2027',
    title: 'Bachelor of Science in Computer Science',
    organization: 'BRAC University (BRACU) — Dhaka, Bangladesh',
    bullets: [
      { label: 'Minor', text: 'Economics' },
      {
        label: 'Core Coursework',
        text: 'Data Structures, Algorithms, Database Systems, Computer Networks, Automata & Computability, Computer Graphics, Linear Algebra, Fourier Analysis, Pattern Recognition, Numerical Methods, Computer Vision.',
      },
    ],
  },
];

export const SKILL_ROWS: SkillRow[] = [
  {
    label: 'Research Domains',
    prose:
      'Machine Learning, Artificial Intelligence, Natural Language Processing, Distributed Systems, Computational Graphics, Computer Vision, Bioinformatics, Pattern Recognition and Medical Image Processing.',
  },
  {
    label: 'Languages',
    tags: ['Python', 'C', 'C++', 'Java', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'Bash', 'HTML/CSS', 'LaTeX'],
  },
  {
    label: 'Frameworks & APIs',
    tags: ['React', 'Next.js', 'Node.js', 'Full-Stack Development', 'OpenGL', 'Tailwind CSS', 'Flutter'],
  },
  {
    label: 'Backend & Databases',
    tags: ['PostgreSQL', 'MySQL', 'Firebase', 'MongoDB', 'Supabase'],
  },
  {
    label: 'Tools & Infrastructure',
    tags: ['Git', 'Linux (Arch / Ubuntu)', 'UNIX environments', 'Networking (Cisco / OpenWrt)', 'Overleaf'],
  },
  {
    label: 'Spoken Languages',
    tags: ['Bengali (Native)', 'English (Professional Working)', 'Chinese (Elementary)'],
  },
];

export const SERVICE_ENTRIES: EditorialEntry[] = [
  {
    id: 'buhc',
    meta: 'Aug 2025 – Present',
    title: 'Executive (HR) · General Member (Mar 2025 – Aug 2025)',
    organization: 'BRAC University History Club (BUHC) — Dhaka, Bangladesh',
    description:
      'Manage recruitment pipelines, onboarding protocols, and internal communications for university club operations.',
  },
  {
    id: 'mlsa',
    meta: 'Sep 2024 – Present',
    title: 'Microsoft Learn Student Ambassador',
    organization: 'Microsoft Learn',
    description:
      'Promote Microsoft learning resources and events, engage with student cohorts, organize technical workshops on cloud infrastructure, and act as a technical liaison between Microsoft and students.',
  },
  {
    id: 'iaac',
    meta: 'Mar 2024 – Present',
    title: 'Ambassador',
    organization: 'International Astronomy and Astrophysics Competition (IAAC) — Dhaka, Bangladesh',
    description:
      'Advocate for scientific literacy and global engagement in applied astrophysics, coordinating student cohorts within an international academic framework.',
  },
  {
    id: 'searcheverything',
    meta: 'Mar 2022 – Present',
    title: 'Co-Founder & Technical Lead',
    organization: 'searcheverything.net — Dhaka, Bangladesh',
    description:
      'Direct the technical architecture and scaling strategy for a digital services platform, focusing on backend infrastructure availability and modular tool deployment.',
  },
  {
    id: 'flixmx',
    meta: 'Aug 2021 – Present',
    title: 'Co-Founder',
    organization: 'Flixmx.com (PSD Explores) — Savar, Dhaka, Bangladesh',
    description:
      'Co-founded digital content and media systems platform, driving technical direction and infrastructure availability.',
  },
  {
    id: 'frii',
    meta: 'Oct 2015 – Feb 2019',
    title: 'Founder Member',
    organization: 'Faizur Rahman Ideal Institute (FRII) Science Club — Dhaka, Bangladesh',
    description:
      'Co-founded the school science club, organizing annual science fairs, STEM workshops, and student exhibitions.',
  },
];

export const CERTIFICATION_ENTRIES: EditorialEntry[] = [
  {
    id: 'hackerrank-python',
    meta: 'Technical',
    title: 'Python (Basic)',
    organization: 'HackerRank Certification',
    description:
      'Verified core computational competency in Python syntax, data structures, and algorithmic logic.',
  },
  {
    id: 'english-cert',
    meta: 'Communication',
    title: 'Business English & English Fundamental',
    organization: 'Professional English Certifications',
    description:
      'Certified in professional written/spoken communication, academic English fundamentals, and Secondary 2 Young Learners.',
  },
  {
    id: 'frii-science-fair',
    meta: 'Honors',
    title: 'Certificate of Participation – Science Fair',
    organization: 'Faizur Rahman Ideal Institute (FRII)',
    description:
      'Awarded for competitive science project presentation and demonstration at the institutional science exhibition.',
  },
];
