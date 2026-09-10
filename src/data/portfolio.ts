import { TechStackCategory, Project, Experience, Education, AnimationVariants, Profile } from "@/src/types/portfolio";

export const profile: Profile = {
  name: "Ofek Cofman",
  title: "AI & Full-Stack Developer",
  tagline: "Building and shipping AI-powered products, workflows, and automations end-to-end.",
  summary: [
    "I'm an AI & Full-Stack Developer who builds and ships AI-powered products, workflows, and automations end-to-end — across frontend, backend, and data layers.",
    "I work with LLMs, AI agents, and AI-native development tools, with a strong focus on turning ambiguous problems into working solutions.",
    "Former Team Lead in Unit 8200, bringing ownership, analytical thinking, and an experimentation-and-execution mindset into every project.",
  ],
};

export const techStackByCategory: TechStackCategory = {
  Languages: [
    { name: "Typescript", icon: "Typescript" },
    { name: "Javascript", icon: "Javascript" },
    { name: "Python", icon: "Python" },
    { name: "C#", icon: "C#" },
    { name: "SQL", icon: "SQL" },
  ],
  AI: [
    { name: "LLM Agents", icon: "LLM Agents" },
    { name: "Claude API", icon: "Claude API" },
    { name: "OpenAI API", icon: "OpenAI" },
    { name: "Function Calling", icon: "Function Calling" },
    { name: "Structured Outputs", icon: "Structured Outputs" },
    { name: "Vector Search", icon: "Vector Search" },
    { name: "Claude Code", icon: "Claude Code" },
    { name: "Prompt Engineering", icon: "Prompt Engineering" },
  ],
  Frontend: [
    { name: "React", icon: "React" },
    { name: "Next.js", icon: "Next.js" },
    { name: "HTML", icon: "HTML" },
    { name: "CSS", icon: "CSS" },
  ],
  Backend: [
    { name: "Node.js", icon: "Node.js" },
    { name: "REST APIs", icon: "API" },
    { name: "ASP.NET Core", icon: "ASP.NET Core" },
    { name: "RabbitMQ", icon: "RabbitMQ" },
    { name: "Kafka", icon: "Kafka" },
  ],
  Database: [
    { name: "PostgreSQL", icon: "PostgreSQL" },
    { name: "MongoDB", icon: "MongoDB" },
    { name: "SQL Server", icon: "SQL Server" },
    { name: "Supabase", icon: "Supabase" },
  ],
  Cloud : [
    { name: "GCP", icon: "GCP" },
    { name: "Docker", icon: "Docker" },
    { name: "Git", icon: "Git" },
  ]
};

export const projects: Project[] = [
  {
    title: "VocalGrid",
    slug: "vocalgrid",
    description: "AI-powered data entry platform that turns voice input into structured data",
    bullets: [
      "Built an AI-powered product that turns voice input into structured data, automating a previously manual workflow.",
      "Designed an AI-driven workflow combining semantic search, deterministic matching, and LLM fallback.",
      "Built the product end-to-end, including real-time interactions, validation, and AI-powered actions.",
    ],
    tech: [
      "TypeScript",
      "Node.js",
      "Next.js",
      "TanStack Query",
      "React",
      "Supabase",
      "OpenAI"
    ],
    featured: true,
    github: "https://github.com/ofekcofman98/v-and-x-project",
    videoEmbedUrl: "https://www.youtube.com/embed/C5Gj356zfqU",
    youtubeUrl: "https://youtu.be/C5Gj356zfqU",
    caseStudy: {
      problem:
        "Getting structured data into a dynamic table was a manual, previously by-hand process — someone had to read, interpret, and type each entry into the right fields.",
      approach: [
        "Turn spoken input into structured table data end-to-end, rather than just transcribing speech and leaving the user to file it in manually.",
        "Layer three matching strategies so the system degrades gracefully: try deterministic matching first, fall back to semantic search, and use an LLM as the final fallback when neither resolves the input confidently.",
        "Build the interaction loop — including validation and the resulting database actions — as real-time, so the person speaking can see and correct results immediately rather than after a batch step.",
      ],
      decisions: [
        "Deterministic-first, LLM-last matching keeps the common case fast and cheap, while still handling ambiguous input the rule-based layers can't.",
        "TanStack Query for the data layer, on top of Next.js/React and Supabase — separating server-state caching from UI state.",
      ],
      note: "This case study is a high-level summary based on the CV description of the project; a deeper architecture write-up may follow.",
    },
  },
  {
    title: "Multi-Agent AI Orchestration Platform",
    slug: "multi-agent-orchestration",
    description: "Extensible multi-agent system with LLM-based routing and orchestration",
    bullets: [
      "Built an extensible multi-agent system with LLM-based routing and orchestration.",
      "Implemented isolated parallel agents with single, joint, and unrouted execution modes.",
      "Built Claude Code workflows for agent scaffolding and verification, while evaluating AI-generated code for reliability.",
    ],
    tech: ["TypeScript", "Claude API", "Zod", "Vitest", "Claude Code"],
    featured: true,
    github: "https://github.com/ofekcofman98/multi-agent-router",
    caseStudy: {
      problem:
        "A single LLM call doesn't scale well to requests that need different specialists, or that can be handled independently and in parallel — routing and isolation have to be designed in, not bolted on.",
      approach: [
        "Built the routing layer to decide, per request, which agent(s) should handle it using the LLM itself as the router.",
        "Supported three execution modes — single agent, joint (multiple agents contributing to one response), and unrouted — rather than forcing every request through the same pipeline.",
        "Ran agents in isolated, parallel execution so one agent's state or failure doesn't leak into another's.",
        "Used Claude Code itself as part of the build process: scaffolding new agents and verifying/evaluating AI-generated code for reliability before it shipped.",
      ],
      decisions: [
        "Zod for schema validation at the boundaries between agents and between the router and the LLM's structured output — catching malformed responses before they propagate.",
        "Vitest for testing the routing and execution logic, since correctness here (an agent invoked when it shouldn't be, or not invoked when it should) is easy to get wrong silently.",
      ],
      note: "This case study is a high-level summary based on the CV description of the project; a deeper architecture write-up may follow.",
    },
  },
  {
    title: "SQL Detective",
    slug: "sql-detective",
    description: "Cross-Platform Client-Server Software System with ASP.NET Core and Unity",
    bullets: [
      "Designed and implemented a complex client-server software system in C#, utilizing REST API for seamless communication between the frontend and backend.",
      "Built production-grade, cloud-integrated backend services for data access, session handling, and state synchronization, focusing on clean architecture, scalability, and clear separation of concerns.",
    ],
    tech: ["C#", ".NET", "REST API", "Unity", "PostgreSQL"],
    featured: true,
    githubClient: "https://github.com/ofekcofman98/SQL-Detective-Game",
    githubBackend: "https://github.com/ofekcofman98/SQL-Detective-Backend",
    demo: null,
    embedUrl: "https://itch.io/embed-upload/16346123?color=45281f",
    gameUrl: "https://ofekcofman98.itch.io/sql-detective-real",
    youtubeUrl: "https://www.youtube.com/watch?v=9zejBFtsaI8",
    caseStudy: {
      problem:
        "SQL is normally learned by reading syntax and running queries against a static schema — there's little that makes it feel like an active, investigative skill.",
      approach: [
        "Built an interactive learning game where players write and execute real SQL queries to progress, turning query-writing into the core gameplay loop rather than a side exercise.",
        "Split the system into a Unity client and an ASP.NET Core backend communicating over REST, so query execution, session state, and game logic are cleanly separated from presentation.",
        "Designed a modular query engine and a dynamic mission system, so new missions/queries can be added without reworking the core execution path.",
      ],
      decisions: [
        "Cloud-integrated backend services for data access, session handling, and state synchronization — chosen for clean architecture, scalability, and separation of concerns over a simpler client-only prototype.",
        "PostgreSQL as the backing database, matching the SQL dialect players are actually practicing against.",
      ],
      note: "This case study is a high-level summary based on the CV description of the project; a deeper architecture write-up may follow.",
    },
  },
  {
    title: "Event-Driven Data Platform",
    description: "Distributed, event-driven microservices architecture for order processing.",
    bullets: [
      "Designed and implemented a distributed, event-driven Microservices architecture for order processing.",
      "Leveraged Asynchronous messaging via RabbitMQ and Kafka to ensure system resilience and decoupling",
      "Built a containerized environment using Docker and Docker Compose, ensuring high availability and clear separation of service boundaries.",
    ],
    tech: ["C#", ".NET", "RabbitMQ", "Kafka", "Docker", "Microservices"],
    featured: false,
    github: "https://github.com/ofekcofman98/EDA-commerce-platform",
    demo: null,
  },
  {
    title: "Leads Management",
    description: "Full-stack application with backend routing system for assigning leads based on business rules.",
    bullets: [
      "Built backend routing system for assigning leads based on business rules, availability, and constraints",
      "Built and maintained a client-side application using React and TypeScript, implementing forms, data views, and API integrations to support backend workflows",
    ],
    tech: ["Python", "React", "TypeScript", "PostgreSQL", "FastAPI"],
    featured: false,
    githubBackend: "https://github.com/kobt45/tb2-backend-ofek",
    githubFrontend: "https://github.com/ofekcofman98/tb2-leads-frontend",
    demo: null,
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor's Degree in Computer Science",
    institution: "The Academic College of Tel-Aviv, Yaffo",
    period: "2022 - 2025",
    description: "Relevant Coursework: Data Structures, Algorithms, C#, Design Patterns, Machine Learning, Event-Driven Architecture",
  },
  {
    degree: "Jumpstart Tech Training Program",
    institution: "Wix",
    period: "2026",
    description: "Hands-on training program covering modern web development topics including: AI agent workflows, React component architecture, async JavaScript, API integration, state management, CI/CD and deployment.",
  },

];

export const experience: Experience[] = [
  {
    role: "Data Team Lead (Analytics & Automation)",
    company: "Unit 8200",
    period: "2017 - 2020",
    bullets: [
      "Led a team in the end-to-end design and deployment of mission-critical backend tools and high-scale analytical systems.",
      "Developed Python-based data services, supporting real-time operations under high-pressure constraints.",
      "Delivered a significant increase in intelligence output for national-scale missions by optimizing data processing pipelines and search algorithms.",
    ],
  },
  {
    role: "Data Analyst",
    company: "Maccabi Health Care Services",
    period: "2021 - 2022",
    bullets: [
      "Built automated Python-based data pipelines using SQL, improving data quality and availability, and enabling KPI tracking for operational and managerial decision-making.",
      "Designed dashboards and data workflows and integrations adopted by senior leadership and the Ministry of Health.",
    ],
  },
];

export const fadeInUp: AnimationVariants = {
  initial: { opacity: 0, y: 60 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 },
  },
};

export const staggerContainer: AnimationVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

