export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  type?: string;
  status?: string;
  description: string;
  additional?: string;
  modules?: string[];
  technologies: string[];
  liveUrl?: string;
  previewUrl?: string;
  githubUrl?: string;
  isPrivateRepo?: boolean;
  featured?: boolean;
  metrics?: string;
  /** The three-line story shown on featured projects. */
  problem?: string;
  built?: string;
  result?: string;
  /** The system in order, drawn as the diagram on highlighted projects. */
  flow?: string[];
  /** Short bullets shown when a highlighted project's details are opened. */
  points?: string[];
  /** Named links shown on a highlighted project. */
  links?: { label: string; href: string }[];
}

export interface ResearchItem {
  id: string;
  title: string;
  institution: string;
  timeline: string;
  supervisor?: string;
  status: string;
  description: string;
  hasGithub?: boolean;
  githubUrl?: string;
  tags: string[];
  disclaimer?: string;
  /** Short, concrete results shown as a list under the description. */
  findings?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  locationType: string;
  companyContext?: string;
  description: string;
  points?: string[];
  highlight?: string;
  achievement?: string;
  additional?: string;
  technologies: string[];
  stepLevel?: number;
  badge?: string;
}

export interface VolunteerItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  tagline?: string;
  description?: string;
  tags?: string[];
}

export interface SkillCategory {
  name: string;
  categoryCode: string;
  skills: string[];
}

export const PORTFOLIO_DATA = {
  identity: {
    name: "HOSSAIN AHMMED TAUFIQ",
    shortName: "TAUFIQ",
    title: "Applied AI Engineer · Backend AI Engineer",
    location: "Dhaka, Bangladesh",
    /** Shown as the availability badge in the hero. Edit or clear to change it. */
    availability: "Open to backend and AI engineering roles",
    email: "hossainahmmedtaufiq22@gmail.com",
    phone: "+880 1728-360834",
    links: {
      linkedin: "https://www.linkedin.com/in/hossain-ahmmed-129b29253",
      github: "https://github.com/hossaintaufiq",
      portfolio: "#",
      resume: "/resume.pdf",
      softlligence: "https://www.softlligence.tech",
    },
    summary:
      "Software Engineer with experience building scalable full-stack web applications, backend services, and AI-powered products.",
    founderTitle: "Founder of Softlligence Technologies",
    currentStatus:
      "B.Sc. Computer Science & Engineering student at North South University, while conducting research in Multimodal RAG and Deep Learning.",
    statusBadges: [
      "FOUNDER @ SOFTLLIGENCE TECHNOLOGIES",
      "BACKEND-FOCUSED ENGINEER",
      "AI/ML SYSTEMS BUILDER",
      "CS STUDENT @ NSU",
      "RESEARCHER IN MULTIMODAL RAG & DEEP LEARNING",
    ],
  },

  experience: [
    {
      id: "exp-edumax",
      role: "Software Engineer, Backend AI",
      company: "Edumax Consultancy",
      period: "Nov 2026 – Present",
      locationType: "Dhaka, Bangladesh",
      description: "Building a self-hosted IELTS speaking exam service.",
      points: [
        "Chaining speech-to-text, an LLM examiner on vLLM and Ollama, and Kokoro text-to-speech in Python, exposed as an API for the company's websites.",
        "Replacing a paid third-party service with local inference, targeting a cost cut from 26 taka to under 5 taka per session.",
        "Designing GPU use and request scheduling for a target of 3,000+ concurrent exam takers.",
      ],
      technologies: ["Python", "vLLM", "Ollama", "Speech-to-Text", "Kokoro TTS"],
    },
    {
      id: "exp-softlligence",
      role: "Founder",
      company: "Softlligence Technologies",
      period: "Apr 2026 – Present",
      locationType: "Dhaka, Bangladesh",
      description: "Leading a 15-member team delivering software for business and education clients.",
      points: [
        "Own architecture, code review and delivery.",
        "Set the backend stack used across company projects: TypeScript, Node.js, Express, Prisma and PostgreSQL on AWS.",
      ],
      technologies: ["TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "AWS"],
    },
    {
      id: "exp-mev",
      role: "Software Engineer",
      company: "MEV (Mango Electric Vehicle)",
      period: "Jan 2026 – Jul 2026",
      locationType: "On-site",
      description: "CRM, internal systems and software for locally built electric vehicles.",
      points: [
        "Built and maintained CRM, customer-facing tools and internal management systems with Next.js, Express.js, PostgreSQL and TypeScript.",
        "Developed software for MEV's electric vehicles on the in-house vehicle platform.",
      ],
      technologies: ["Next.js", "Express.js", "PostgreSQL", "TypeScript"],
    },
    {
      id: "exp-americares",
      role: "Associate Web Developer",
      company: "Americares",
      period: "Nov 2024 – Dec 2025",
      locationType: "Remote",
      description: "Content management and learning management systems for a global health nonprofit.",
      points: [
        "Developed the website CMS: backend modules for content publishing, page management and editor workflows.",
        "Built LMS features for course delivery, enrollment and progress tracking on relational data models and REST APIs.",
      ],
      technologies: ["REST APIs", "CMS", "LMS"],
    },
    {
      id: "exp-brooksource",
      role: "Full-Stack Developer",
      company: "Brooksource",
      period: "Apr 2023 – Sep 2024",
      locationType: "Remote",
      description: "React and TypeScript applications for Fortune 500 clients.",
      points: [
        "Developed production React.js and TypeScript applications with Redux for high-traffic enterprise clients.",
        "Cut front-end load time by 20% through code splitting, lazy loading and bundle optimisation.",
        "Designed API integration layers that reduced cross-service latency.",
      ],
      technologies: ["React.js", "TypeScript", "Redux"],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "vesperyn",
      title: "VESPERYN",
      category: "AIOPS PLATFORM",
      subtitle: "AI-powered AIOps and incident intelligence",
      status: "In development",
      description:
        "An incident intelligence platform that links logs, metrics, traces and deployments, then has an agent on a local LLM investigate and rank likely root causes with the evidence for and against each.",
      flow: ["Logs, metrics, traces, deploys", "Detect and correlate", "Agent investigates, read-only", "Ranked root causes with evidence", "Human approves any change"],
      points: [
        "Six modules: ingestion, detection, correlation, agent, knowledge and remediation.",
        "The agent has 8 read-only tools, with step, time and token limits.",
        "Building a 50-scenario benchmark across 8 fault types, with a held-out set and a rules-only baseline.",
        "Every state-changing fix needs human approval; telemetry is treated as data and secrets are redacted.",
      ],
      technologies: ["Python", "FastAPI", "OpenTelemetry", "Ollama", "PostgreSQL", "Prometheus", "Loki", "Tempo", "Redis", "Next.js", "Docker"],
      githubUrl: "https://github.com/hossaintaufiq/VESPERYN",
    },
    {
      id: "corvexa",
      title: "CORVEXA",
      category: "FRAUD INTELLIGENCE",
      subtitle: "Graph-based fraud intelligence engine",
      status: "In development",
      description:
        "Models accounts, transactions, devices and merchants as a graph that changes over time, to find fraud rings rather than single suspicious payments.",
      flow: ["Accounts, transactions, devices, merchants", "Temporal graph", "Features and anomaly detection", "XGBoost against graph neural nets", "Explained risk score for an analyst"],
      points: [
        "Graph feature engineering, anomaly detection and explainable risk scoring.",
        "Evaluated with PR-AUC, Precision@K and Recall@K on time-based splits to prevent leakage.",
        "An analyst-facing graph view for flagged networks.",
      ],
      technologies: ["Python", "NetworkX", "scikit-learn", "XGBoost", "PyTorch Geometric", "FastAPI", "PostgreSQL", "Next.js", "Docker"],
      githubUrl: "https://github.com/hossaintaufiq/CORVEXA",
    },
    {
      id: "softlligence-cloud",
      title: "SOFTLLIGENCE MANUFACTURING CLOUD",
      flow: ["Sector apps in Next.js", "Tenant, sign-in and role check", "Shared business modules", "Cache and database, isolated per tenant"],
      points: [
        "Modules for authentication, inventory, manufacturing, commerce and reporting.",
        "Role-based access control with tenant isolation.",
        "A reusable industry-template framework adds a new manufacturing sector on the same core.",
      ],
      links: [{ label: "Live demo", href: "https://softlligence-manufacturing-cloud.vercel.app" }],
      category: "ENTERPRISE ERP / MIS SAAS",
      subtitle: "Enterprise Manufacturing ERP/MIS SaaS",
      featured: true,
      problem:
        "Steel mills, garment factories and local businesses all need ERP software, but each sector works differently and one customer's data must never touch another's.",
      built:
        'Four Next.js apps on one Express backend, with tenant resolution, authentication and RBAC on every request, Redis caching, Cloudflare R2 storage and a reusable industry-template framework.',
      result:
        'A new manufacturing sector becomes configuration, not a rebuild, and tenant data stays isolated.',
      description:
        "Built a multi-tenant Manufacturing ERP/MIS platform for industrial businesses. Four Next.js apps, for steel mills, garments, inventory and local businesses, run on a single Express backend with modular architecture and enterprise-grade scalability.",
      modules: [
        "Authentication",
        "Multi-tenancy",
        "RBAC",
        "Inventory",
        "Manufacturing",
        "Commercial Operations",
        "Reporting",
      ],
      additional:
        "Layered the platform with tenant resolution, authentication and RBAC on every request, Redis caching for fast reads, and Cloudflare R2 for object storage. A reusable industry-template framework supports multiple manufacturing sectors with secure tenant isolation and AI-ready platform integration.",
      technologies: [
        "AWS",
        "Next.js",
        "Node.js",
        "Express",
        "TailwindCSS",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "Cloudflare R2",
        "TypeScript",
      ],
      liveUrl: "https://softlligence-manufacturing-cloud.vercel.app",
      githubUrl: "https://github.com/hossaintaufiq/Softlligence_Manufacturing_Cloud",
    },
    {
      id: "kia-bangladesh",
      title: "KIA BANGLADESH",
      flow: ["3D models and 2D-to-3D images", "Next.js site", "Express API", "SSLCommerz payments"],
      points: [
        "A Three.js 3D showroom with an in-house 2D-to-3D image engine.",
        "Models built in Blender, choreographed with GSAP and Framer Motion.",
        "Assets stored in Cloudflare R2 and served through the Cloudflare CDN.",
        "Payments through SSLCommerz.",
      ],
      links: [{ label: "Live site", href: "https://kia-bangladesh.vercel.app" }],
      category: "AUTOMOTIVE PLATFORM",
      subtitle: "A 3D car showroom",
      problem:
        'A car showroom is something you want to see and turn around, not read about.',
      built:
        'An immersive 3D site: Blender models rendered with Three.js, choreographed with GSAP and Framer Motion, on an Express and PostgreSQL backend with assets on the Cloudflare CDN and R2.',
      result:
        'Live at kia-bangladesh.vercel.app.',
      description:
        "An immersive 3D site for KIA Bangladesh: a Three.js showroom built from Blender models and animated with GSAP, with SSLCommerz payments.",
      additional:
        "Assets are served through the Cloudflare CDN and stored in Cloudflare R2 for fast delivery.",
      technologies: [
        "Next.js",
        "Node.js",
        "Tailwind CSS",
        "Framer Motion",
        "GSAP",
        "Three.js",
        "Blender",
        "Express.js",
        "Cloudflare CDN",
        "Cloudflare R2",
        "PostgreSQL",
        "SSLCommerz",
      ],
      liveUrl: "https://kia-bangladesh.vercel.app",
      githubUrl: "https://github.com/hossaintaufiq/kia_bangladesh",
    },
    {
      id: "femur-physio",
      title: "FEMUR PHYSIO",
      flow: ["Patient website", "Appointment booking", "CMS and CRM", "SSLCommerz payments"],
      points: [
        "Appointment booking for a physiotherapy clinic.",
        "A CMS for the clinic's content and a CRM for its patients.",
        "Payments through SSLCommerz.",
      ],
      links: [{ label: "Live site", href: "https://www.femurphysio.com" }],
      category: "HEALTHCARE PLATFORM",
      subtitle: "A physiotherapy clinic platform",
      description:
        "A platform for the Femur Physio clinic in Uttara, Dhaka: appointment booking, content management and CRM, with SSLCommerz payments.",
      technologies: ["Next.js", "Node.js", "Express.js", "SSLCommerz"],
      liveUrl: "https://www.femurphysio.com",
    },
    {
      id: "shorborno-cloud",
      title: "SHORBORNO CLOUD",
      category: "EDUCATION SAAS",
      subtitle: "Cloud-Based School Management Software",
      problem:
        "Schools need dependable software to run their administration, without having to host or maintain it themselves.",
      built:
        "A multi-tenant school management SaaS and its website on PHP and Laravel: microservices behind an API gateway, role-based access control per school, a relational database on AWS, and Cloudflare for the CDN, security and R2 storage.",
      result: "More than 200 schools use it.",
      description:
        "Built Shorborno Cloud, a cloud-based school management SaaS used by more than 200 schools, together with its Laravel website, at ZeroDevs Ltd.",
      modules: [
        "Multi-tenant, one tenant per school",
        "Role-based access control",
        "Microservices behind an API gateway",
        "Cloudflare CDN, security and R2 storage",
        "AWS hosting and relational database",
        "Laravel application and website",
      ],
      additional:
        "Among the most complex systems I have built: strict separation between schools, permissions that follow each person's role, and services that can grow independently as more schools join.",
      technologies: ["PHP", "Laravel", "AWS", "Cloudflare", "Cloudflare R2", "Microservices", "RBAC"],
      liveUrl: "https://shorborno.cloud",
      isPrivateRepo: true,
    },
    {
      id: "playpen-school",
      title: "PLAYPEN SCHOOL WEBSITE",
      category: "EDUCATION PORTAL",
      subtitle: "School Website, CMS, Admissions & Payments Platform",
      status: "Ongoing",
      problem:
        "A school needs admissions, tuition payments, events and parent updates in one place, and its staff need to change the website themselves without waiting for a developer.",
      built:
        "A parent-facing Next.js site and a CMS for staff, on an Express and PostgreSQL backend, with online admissions, tuition payments through a payment gateway, live updates published from the CMS, and a detailed custom design.",
      result:
        "In progress: a production-ready platform for the school, built around the CMS, payments and live updates.",
      description:
        "Building the complete school platform: a content management system for staff, online admissions, tuition payments through a payment gateway, event management and parent engagement, with live updates that publish from the CMS to the site.",
      modules: [
        "CMS for school staff",
        "Online admissions",
        "Tuition payments (payment gateway)",
        "Live content updates",
        "Event management",
        "Parent engagement",
      ],
      additional:
        "Wrote reusable UI components for a complex, detailed visual design, and secure backend services in TypeScript and Express.js to keep the platform maintainable as features grow.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Tailwind CSS",
        "PostgreSQL",
        "Express.js",
        "AWS",
        "Payment Gateway",
      ],
      liveUrl: "https://github.com/hossaintaufiq",
      previewUrl: "https://github.com/hossaintaufiq",
      githubUrl: "https://github.com/hossaintaufiq",
    },
    {
      id: "mango-ev",
      title: "MANGO ELECTRIC VEHICLE WEBSITE",
      category: "AUTOMOTIVE PLATFORM",
      subtitle: "Full-Stack EV Reservation & Inquiries System",
      problem:
        'Buyers needed one place to explore electric vehicles, reserve one and ask questions, and the team needed to manage all of it.',
      built:
        'A server-rendered Next.js site on an Express API with role-based reservations, inquiry management and payment integration, backed by PostgreSQL.',
      result:
        'Fast pages tuned for Core Web Vitals through image optimisation, caching and SEO.',
      description:
        "Engineered a scalable full-stack platform using Next.js, Express.js, and PostgreSQL, implementing secure reservation workflows, inquiry management, payment integration, and role-based backend APIs.",
      additional:
        "Optimized Core Web Vitals through server-side rendering, image optimization, caching strategies, and SEO best practices, delivering a fast, responsive, and accessible user experience.",
      technologies: [
        "Node.js",
        "Tailwind CSS",
        "PostgreSQL",
        "Express.js",
        "Next.js",
        "TypeScript",
        "AWS",
        "Framer Motion",
      ],
      liveUrl: "https://github.com/hossaintaufiq",
      isPrivateRepo: true,
    },
    {
      id: "focusflow-app",
      title: "FOCUSFLOW — DESKTOP APP",
      category: "OFFLINE PRODUCTIVITY",
      subtitle: "Modular Python/PySide6 Desktop Application",
      description:
        "Architected a fully offline productivity application using Python and PySide6, integrating task management, habit tracking, calendar scheduling, note-taking, analytics, and automated backup systems.",
      additional:
        "Designed a modular desktop architecture with local data persistence and interactive data visualization, providing a fast, privacy-focused productivity solution without cloud dependencies.",
      technologies: ["Python", "PySide6", "Matplotlib"],
      githubUrl: "https://github.com/hossaintaufiq",
    },
    {
      id: "handtrack-studio",
      title: "HANDTRACK STUDIO — DUAL-HAND JIGSAW",
      category: "COMPUTER VISION / AI",
      subtitle: "Real-Time Dual-Hand Tracking & Gesture Puzzle Engine",
      description:
        "Architected an interactive computer vision application using MediaPipe and OpenCV that transforms live webcam input into a dual-hand gesture-controlled jigsaw puzzle engine with sub-pixel landmark tracking.",
      modules: [
        "MediaPipe Hand Landmarker",
        "Dual-Hand Tracking (2 Hands)",
        "Temporal Smoothing (EMA)",
        "Pinch & Frame Detection",
        "Interactive Jigsaw Physics",
        "Snap-to-Grid Placement",
      ],
      additional:
        "Engineered exponential moving average (EMA) temporal smoothing to eliminate hand tremor jitter, implemented independent dual-pointer state tracking, and designed custom real-time HUD overlays.",
      technologies: [
        "Python",
        "OpenCV",
        "MediaPipe",
        "NumPy",
        "Computer Vision",
        "Gesture Recognition",
      ],
      githubUrl: "https://github.com/hossaintaufiq/Hand_Tracking",
    },
    {
      id: "lucy-ai-assistant",
      title: "LUCY — AUTONOMOUS AI ASSISTANT",
      category: "AUTONOMOUS AI AGENTS",
      subtitle: "Local-First J.A.R.V.I.S.-Style Voice & AI Companion on CPU",
      problem:
        'Voice assistants usually depend on cloud services and a GPU.',
      built:
        'Whisper speech-to-text, a local Ollama model and Kokoro speech, streamed over FastAPI WebSockets with editable markdown memory.',
      result:
        'A full voice assistant that runs on an ordinary CPU laptop, with nothing leaving the machine.',
      description:
        "Engineered an end-to-end local-first personal AI assistant with bidirectional live voice (Whisper STT + Kokoro TTS), on-device CPU LLM inference via Ollama, streaming WebSocket APIs, and customizable markdown memory.",
      modules: [
        "Local LLM Serving (Ollama / Qwen3 0.6B)",
        "Live Voice Talk Loop (Mic → STT → TTS)",
        "faster-whisper (int8 CPU)",
        "Kokoro Neural TTS",
        "FastAPI & Streaming WebSockets",
        "React 19 + Vite 6 + Tailwind 4 UI",
        "Persistent Markdown Soul & Memory",
      ],
      additional:
        "Engineered zero-cloud local inference optimized for standard laptops without discrete GPUs, custom Windows packaging with one-click bat/PowerShell launchers, and real-time streaming telemetry views.",
      technologies: [
        "Python",
        "FastAPI",
        "React 19",
        "TypeScript",
        "Ollama",
        "faster-whisper",
        "Kokoro TTS",
        "WebSockets",
        "Tailwind CSS 4",
        "SQLite",
      ],
      githubUrl: "https://github.com/hossaintaufiq/Autonomous_Ai_Agents",
    },
    {
      id: "uni-admission-portal",
      title: "PRIVATE UNIVERSITY ADMISSION PORTAL",
      category: "EDUCATION PORTAL",
      subtitle: "University Comparison, Tuition Analytics & Test Prep Platform",
      description:
        "Engineered a comprehensive web platform for prospective university students, providing real-time admission deadlines, program & curriculum comparisons, tuition breakdown analytics, university rankings, and sample entrance exam question banks.",
      modules: [
        "Admission Deadline Tracker",
        "Cross-University Subject Comparison",
        "Tuition & Fee Breakdown Analytics",
        "University Rankings Matrix",
        "Sample Admission Test Bank",
        "Program Offerings Explorer",
      ],
      additional:
        "Designed an intuitive student-centric comparison interface with structured data filtering to help candidates make data-driven university admission decisions.",
      technologies: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "REST APIs",
        "Data Analytics",
      ],
      githubUrl: "https://github.com/hossaintaufiq/University_Admission_Helper",
    },
    {
      id: "neptune-shorts",
      title: "NEPTUNE SHORTS — LOCAL AI VIDEO-TO-SHORTS",
      category: "AI VIDEO & COMPUTER VISION",
      subtitle: "100% Private, Local Video-to-Shorts Generator with Face-Tracking & Whisper",
      description:
        "Architected a desktop web application running 100% locally and privately to convert horizontal videos into viral 9:16 vertical shorts. Combines local faster-whisper speech-to-text, semantic moment selection (15–20s windowing), OpenCV Haar Cascade face-tracking with EMA smoothing, local Ollama clickbait titling, and FFmpeg audio normalization (EBU R128 + FFT denoiser).",
      modules: [
        "Local faster-whisper STT (CTranslate2)",
        "Semantic Moment Selection (15-20s)",
        "OpenCV Face Tracking & Reframing (9:16)",
        "EMA Coordinate Smoothing (Anti-Jitter)",
        "Local Ollama / NLP Clickbait Titler",
        "EBU R128 Normalizer & FFT Denoiser",
        "CUDA GPU (nvenc) / CPU (int8) Pipeline",
        "FastAPI Backend + React/Vite UI",
      ],
      additional:
        "Features auto-detecting hardware acceleration for NVIDIA CUDA (float16 + h264_nvenc) with seamless CPU int8 quantization fallback. Complete full-stack local workflow with automated one-click launcher (run.py).",
      technologies: [
        "Python",
        "FastAPI",
        "React",
        "Vite",
        "Tailwind CSS 4",
        "OpenCV",
        "faster-whisper",
        "FFmpeg",
        "Ollama",
        "PyTorch / CUDA",
      ],
      githubUrl: "https://github.com/hossaintaufiq/Youtube_Video_Generator",
    },
    {
      id: "dhaka-road-network",
      title: "DHAKA ROAD NETWORK — GRAPH ROUTING & DISPATCH",
      category: "BACKEND & ALGORITHMS",
      subtitle: "Graph Algorithms & Shortest-Path Navigation Engine for Urban Delivery Logistics",
      description:
        "Engineered a high-performance graph routing and spatial pathfinding backend designed for on-demand delivery platforms (Foodpanda, local couriers) navigating Dhaka city's complex road network. Implements optimized graph data structures, Dijkstra / A* shortest-path algorithms, one-way street constraints, and dynamic traffic weight heuristics to fast-track rider dispatch and ETA computation.",
      modules: [
        "Dhaka Urban Road Graph Modeling",
        "Dijkstra & A* Shortest Path Algorithms",
        "Dynamic Traffic & Turn Restriction Weights",
        "Delivery Rider Fast-Track Routing",
        "Spatial Coordinate Geocoding & Indexing",
        "High-Throughput Dispatch REST APIs",
      ],
      additional:
        "Designed for low-latency routing across dense metropolitan networks with hundreds of intersections and multi-constraint road topologies. Provides scalable REST endpoints for real-time rider dispatch and trip ETA optimization.",
      technologies: [
        "Python",
        "Graph Algorithms",
        "Dijkstra / A*",
        "Data Structures",
        "FastAPI",
        "Spatial Indexing",
        "REST APIs",
        "Routing Engine",
      ],
      githubUrl: "https://github.com/hossaintaufiq/DhakaRoadNetwork",
    },
    {
      id: "acumens-media",
      title: "ACUMENS MEDIA INC — AI MEDIA PLATFORM",
      category: "FRONTEND & AI MEDIA",
      subtitle: "Modern AI Media Agency & Creative Production Web Platform",
      description:
        "Engineered the modern, high-converting frontend web platform for AcuMens Media Inc, an AI-powered media production agency. Built with React and Vite, featuring smooth scroll interactions, responsive service showcase modules, pricing calculators, interactive portfolio reels, and high Core Web Vitals optimization.",
      modules: [
        "AI Media Services Showcase",
        "Interactive Creative Portfolio Reel",
        "Dynamic Pricing & Package Estimator",
        "Lead Generation & Client Inquiry Workflows",
        "Responsive Fluid Layouts & Micro-Animations",
        "High-Performance Vite Asset Optimization",
      ],
      additional:
        "Delivered a slick, responsive agency interface with modular component architecture, tailored micro-animations, and fast page load times across all mobile and desktop devices.",
      technologies: [
        "React.js",
        "Vite",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Responsive UI",
        "Web Performance",
      ],
      githubUrl: "https://github.com/hossaintaufiq/AcuMens-Media-Inc",
    },
  ] as Project[],

  research: [
    {
      id: "res-rag",
      title: "MULTIMODAL RAG WITH CROSS-MODAL HALLUCINATION REDUCTION",
      institution: "North South University",
      timeline: "Aug 2025 – Present",
      supervisor: "Dr. Nabil Bin Hannan",
      status: "Preparing for conference submission",
      description:
        "Designed and implemented a multimodal Retrieval-Augmented Generation (RAG) framework integrating text, images, and tables, applying cross-modal hallucination reduction techniques to improve factual consistency and reliability in LLM-generated responses.",
      tags: [
        "Multimodal RAG",
        "Hallucination Mitigation",
        "LLMs",
        "NLP & Computer Vision",
        "Cross-Modal Fusion",
      ],
    },
    {
      id: "res-multitask",
      title: "MULTI-TASK ML FOR BAND GAP & FORMATION ENERGY PREDICTION",
      institution: "North South University",
      timeline: "Sept 2025 – Jan 2026",
      status: "Publication",
      description:
        "Developed a multi-task deep learning model for simultaneous band gap classification and formation energy prediction, achieving higher predictive performance and computational efficiency compared to single-task baseline models.",
      tags: [
        "Deep Learning",
        "Multi-Task Learning",
        "Material Science ML",
        "Predictive Modeling",
      ],
    },
    {
      id: "res-stock",
      title: "VALIDATING STOCK MARKET PRICE PREDICTING ALGORITHMS",
      institution: "North South University",
      timeline: "Mar 2026 – Present",
      status: "Publication",
      hasGithub: true,
      githubUrl: "https://github.com/hossaintaufiq",
      description:
        "Built an end-to-end machine learning pipeline for stock price forecasting using financial time-series and news sentiment analysis, evaluating: ARIMA, LSTM, Random Forest, XGBoost, and LightGBM. Random Forest achieved the best predictive accuracy in this project.",
      disclaimer: "Documented research project result. Not financial advice.",
      tags: [
        "Time-Series Forecasting",
        "Sentiment Analysis",
        "Random Forest (Best Accuracy)",
        "LSTM",
        "XGBoost",
        "LightGBM",
        "ARIMA",
      ],
    },
    {
      id: "res-neptune",
      title: "NEPTUNE: AUTONOMOUS QUANTITATIVE MARKET INTELLIGENCE & PAPER TRADING PLATFORM",
      institution: "Independent research project",
      timeline: "2026 – Present",
      status: "Ongoing, paper trading only",
      hasGithub: true,
      githubUrl: "https://github.com/hossaintaufiq/Trading_Bot",
      description:
        "Built a cryptocurrency quantitative research platform around ten specialist AI agents coordinated by a central state-machine brain, with every paper trade gated by an independent risk manager, Monte Carlo simulation and a strict zero look-ahead rule. Only the strategy agent is implemented so far. The platform never places live orders or holds keys.",
      findings: [
        "Found a look-ahead bias in the original intraday strategy, fixed it and documented the correction. After the fix it was not profitable: +$35.70 gross over 189 trades (t = 0.66), and -$12.01 net after costs.",
        "Replaced it with a long-only daily trend rule, chosen on 2018 to 2023 data only and evaluated once on 2024 to 2026. On BTC, ETH and BNB it returned +25.6% net against +55.6% for buy and hold.",
        "Across 36 coins including delisted ones, it returned +52% against -44% for buy and hold, with a 37% maximum drawdown.",
        "Limits stated openly: survivorship bias, few independent trends, 25 to 45% drawdowns, and only 17 of 36 coins individually profitable.",
      ],
      disclaimer:
        "Research and paper trading only. Backtest results are not a profitability claim and not financial advice.",
      tags: [
        "Quantitative Research",
        "Paper Trading Only",
        "Zero Look-Ahead Bias",
        "Multi-Agent Systems",
        "FastAPI",
        "Next.js",
        "Backtesting",
      ],
    },
  ] as ResearchItem[],

  skills: [
    { name: "Backend", categoryCode: "back", skills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Microservices", "WebSockets", "Background jobs", "Prisma", "JWT", "RBAC", "Multi-tenancy"] },
    { name: "Applied AI and ML", categoryCode: "ai", skills: ["LLM integration", "vLLM", "Ollama", "RAG", "PyTorch", "scikit-learn", "XGBoost", "LightGBM", "faster-whisper", "Kokoro TTS", "OpenCV", "CUDA", "Model evaluation"] },
    { name: "Languages", categoryCode: "lang", skills: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "C++"] },
    { name: "Data", categoryCode: "data", skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Schema design", "ML and media pipelines"] },
    { name: "Cloud and DevOps", categoryCode: "cloud", skills: ["AWS", "Docker", "Git", "GitHub Actions", "CI/CD", "Cloudflare", "Vercel"] },
    { name: "Frontend", categoryCode: "front", skills: ["React.js", "Next.js", "Redux", "Tailwind CSS", "Vite", "Three.js", "GSAP", "Framer Motion"] },
  ],

  education: [
    {
      id: "nsu",
      degree: "B.Sc. Computer Science & Engineering",
      institution: "North South University, Dhaka",
      timeline: "Expected: December 2026",
      cgpa: "3.83 / 4.00",
      coursework: [
        "DSA",
        "Machine Learning",
        "AI",
        "Software Engineering",
        "Database Systems",
        "Web Development",
      ],
      researchFocus: [
        "Epilepsy Detection (Deep Learning)",
        "Multimodal RAG (NLP/CV)",
      ],
    },
    {
      id: "ndc",
      degree: "HSC, Science",
      institution: "Notre Dame College, Dhaka",
      timeline: "Jan 2020",
      cgpa: "5.00 / 5.00 (GPA)",
      additional:
        "Volunteered in organizing and hosting college events. Developed teamwork, leadership, public speaking, and event management skills.",
    },
  ],

  certifications: [
    { name: "Full-Stack Web Dev", issuer: "Programming Hero" },
    { name: "DSA", issuer: "Udemy & Phitron" },
    { name: "AI & ML", issuer: "GP Academy, Programming Hero, Udemy" },
    { name: "Public Speaking", issuer: "BYLC" },
    { name: "Bash Scripting", issuer: "freeCodeCamp" },
    { name: "Arduino", issuer: "Gobeshona" },
  ],

  volunteering: [
    {
      id: "vol-nsu-acm",
      role: "Coordinator Web Group & Moderator Research and Development Group",
      organization: "NSU ACM Student Chapter",
      period: "Oct 18, 2024 – Present",
      location: "Dhaka, Bangladesh",
      tagline: "Web Architecture, Research Guidance & Event Operations",
      description:
        "Leading and coordinating the web technical group while moderating research and development tracks, organizing hackathons, technical workshops, and developer mentoring.",
      tags: ["Web Architecture", "Research Moderation", "Student Leadership", "ACM"],
    },
    {
      id: "vol-bylc",
      role: "Volunteer",
      organization: "Bangladesh Youth Leadership Center (BYLC)",
      period: "Oct 20, 2022 – Oct 2023",
      location: "Dhaka, Bangladesh",
      tagline: "Be the next leader",
      description:
        "Participated in the 'Be the next leader' youth development initiative, facilitating leadership workshops, community outreach programs, and public engagement events.",
      tags: ["Leadership", "Community Outreach", "Public Speaking", "BYLC"],
    },
    {
      id: "vol-ndnsc",
      role: "Vice President, Dep of Administration",
      organization: "Notre Dame Nature Study Club (NDNSC)",
      period: "Jul 15, 2018 – Jun 14, 2020",
      location: "Dhaka, Bangladesh",
      tagline: "Administrative Leadership & National Festival Management",
      description:
        "Directed club administration, team governance, and logistical operations for nationwide environmental conventions, exhibitions, and student competitions.",
      tags: ["Administration", "Event Logistics", "Executive Leadership", "Notre Dame College"],
    },
  ] as VolunteerItem[],

  languages: [
    { name: "Bangla", proficiency: "Native" },
    { name: "English", proficiency: "Professional Fluency (written & spoken)" },
  ],
};
