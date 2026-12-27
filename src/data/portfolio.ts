import { TechStackCategory, Project, Experience, Education, AnimationVariants, Profile } from "@/src/types/portfolio";

export const profile: Profile = {
  name: "Ofek Cofman",
  title: "AI & Full-Stack Developer",
  tagline: "Building AI-powered products end to end with Python/Django, React and TypeScript.",
  summary: [
    "I'm an AI & Full-Stack Developer building AI-powered products end to end with Python/Django, React and TypeScript.",
    "I have hands-on production experience with LLM agents, third-party integrations and AI-assisted development.",
    "Former data team lead in Unit 8200, with strong ownership from problem to shipped solution.",
  ],
};

export const techStackByCategory: TechStackCategory = {
  Languages: [
    { name: "Python", icon: "Python" },
    { name: "TypeScript", icon: "TypeScript" },
    { name: "JavaScript", icon: "JavaScript" },
    { name: "SQL", icon: "SQL" },
    { name: "C#", icon: "C#" },
  ],
  AI: [
    { name: "LLM Agents", icon: "LLM Agents" },
    { name: "MCP", icon: "MCP" },
    { name: "Function Calling", icon: "Function Calling" },
    { name: "Vector Search", icon: "Vector Search" },
    { name: "Speech-to-Text", icon: "Speech-to-Text" },
    { name: "Claude API", icon: "Claude API" },
    { name: "OpenAI API", icon: "OpenAI API" },
    { name: "Claude Code", icon: "Claude Code" },
  ],
  Backend: [
    { name: "Django", icon: "Django" },
    { name: "Django REST Framework", icon: "Django REST Framework" },
    { name: "Celery", icon: "Celery" },
    { name: "Node.js", icon: "Node.js" },
    { name: "ASP.NET Core", icon: "ASP.NET Core" },
    { name: "REST APIs", icon: "REST APIs" },
    { name: "Kafka", icon: "Kafka" },
  ],
  Frontend: [
    { name: "React", icon: "React" },
    { name: "Next.js", icon: "Next.js" },
    { name: "TanStack Query", icon: "TanStack Query" },
    { name: "Tailwind CSS", icon: "Tailwind CSS" },
    { name: "HTML", icon: "HTML" },
    { name: "CSS", icon: "CSS" },
  ],
  Databases: [
    { name: "PostgreSQL", icon: "PostgreSQL" },
    { name: "Redis", icon: "Redis" },
    { name: "MongoDB", icon: "MongoDB" },
    { name: "SQL Server", icon: "SQL Server" },
    { name: "Supabase", icon: "Supabase" },
  ],
  "Testing & DevOps": [
    { name: "pytest", icon: "pytest" },
    { name: "Vitest", icon: "Vitest" },
    { name: "Playwright", icon: "Playwright" },
    { name: "Docker", icon: "Docker" },
    { name: "GitHub Actions", icon: "GitHub Actions" },
    { name: "GCP", icon: "GCP" },
    { name: "Git", icon: "Git" },
  ],
};

export const projects: Project[] = [
  {
    title: "VocalGrid",
    slug: "vocalgrid",
    description: "AI-powered data entry platform that turns voice input into structured data",
    bullets: [
      "Built an AI-powered product that turns voice input into structured data, automating a previously manual workflow.",
      "Designed a 4-tier matching pipeline (exact → phonetic → fuzzy → vector) with LLM fallback.",
      "Implemented real-time workflows with TanStack Query, optimistic updates and validation-gated AI actions.",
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
    liveTable: true,
    youtubeUrl: "https://youtu.be/C5Gj356zfqU",
    caseStudy: {
      problem:
        "Getting structured data into a dynamic table was a manual, previously by-hand process — someone had to read, interpret, and type each entry into the right fields.",
      approach: [
        "Turn spoken input into structured table data end-to-end, rather than just transcribing speech and leaving the user to file it in manually.",
        "Layer the matching so the system degrades gracefully: exact, phonetic and fuzzy matching first, then semantic search over locally hosted embeddings that work across Hebrew and English, with an LLM as the final fallback.",
        "Build the interaction loop — including validation and the resulting database actions — as real-time, so the person speaking can see and correct results immediately rather than after a batch step.",
      ],
      decisions: [
        "Deterministic-first, LLM-last matching keeps the common case fast and cheap, while still handling ambiguous input the rule-based layers can't.",
        "AI-proposed table edits are written only after the user confirms them, using function calling with structured outputs.",
      "TanStack Query for the data layer, on top of Next.js/React and Supabase — separating server-state caching from UI state.",
      ],
    },
  },
  {
    title: "Multi-Agent AI Orchestration Platform",
    slug: "multi-agent-orchestration",
    description: "Extensible multi-agent system with LLM-based routing and orchestration",
    bullets: [
      "Built an extensible multi-agent system with LLM-based routing and orchestration.",
      "Implemented isolated parallel agents with single, joint, and unrouted execution modes.",
      "Built custom Claude Code commands for agent scaffolding and pre-push verification.",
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
    },
  },
  {
    title: "SQL Detective",
    slug: "sql-detective",
    description: "Interactive SQL learning game with a Unity client and an ASP.NET Core backend",
    bullets: [
      "Developed and deployed an end-to-end SQL learning platform with a Unity client and ASP.NET Core backend, enabling real-time query execution and validation.",
      "Built the ASP.NET Core backend, with services for query validation, sessions and mission logic.",
      "Designed a modular SQL query engine and dynamic mission system with complex state management.",
    ],
    tech: ["C#", "ASP.NET Core", "Unity", "REST APIs", "PostgreSQL", "Docker"],
    featured: true,
    githubClient: "https://github.com/ofekcofman98/SQL-Detective-Game",
    githubBackend: "https://github.com/ofekcofman98/SQL-Detective-Backend",
    demo: null,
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
        "Dedicated backend services for query validation, session state and mission logic, instead of a simpler client-only game — so the rules live in one place and the client stays focused on presentation.",
        "PostgreSQL as the backing database, matching the SQL dialect players are actually practicing against.",
      ],
    },
  },
  {
    title: "Event-Driven Data Platform",
    slug: "event-driven-data-platform",
    description: "Event-driven order processing with Kafka and .NET services.",
    bullets: [
      "Designed a distributed event-driven system using Kafka for decoupled, async communication between services.",
      "Containerized services with Docker and orchestrated environments using Docker Compose.",
      "Added unit tests (xUnit, Moq) to validate service behavior and event flows.",
    ],
    tech: ["C#", ".NET", "Kafka", "Docker", "xUnit", "Moq"],
    featured: false,
    demo: null,
  },
];

export const education: Education[] = [
  {
    id: "computer-science",
    degree: "Bachelor's Degree in Computer Science",
    institution: "The Academic College of Tel Aviv-Yaffo",
    period: "2022 - 2025",
    description: "Relevant Coursework: Data Structures, Algorithms, C#, Design Patterns, Machine Learning, Event-Driven Architecture",
  },
  {
    id: "wix-jumpstart",
    degree: "Jumpstart Tech Training Program",
    institution: "Wix",
    period: "2026",
    description: "Hands-on training program covering modern web development topics including: AI agent workflows, React component architecture, async JavaScript, API integration, state management, CI/CD and deployment.",
  },
  {
    id: "techtroop-bootcamp",
    degree: "Full-Stack AI Bootcamp",
    institution: "TechTroop, Elevation",
    period: "2026",
    description: "An intensive 3-month Full-Stack (MERN) Bootcamp covering React, Node.js, Express, MongoDB, OOP, REST APIs, Context Engineering, RAG, MCP, AI Agents, and Claude Code.",
  },
];

export const experience: Experience[] = [
  {
    id: "eye-level-ai",
    role: "AI Full Stack Developer",
    company: "Eye Level AI (practice-ai.co.il)",
    period: "2026",
    bullets: [
      "Owned features end to end in a small team, from specification through Django APIs and React UI to production.",
      "Integrated third-party services such as Calendly and Notion into an LLM-based WhatsApp assistant, using REST APIs, MCP and OAuth, with user approval before sensitive actions.",
      "Reduced prompt-injection risk by enforcing permissions in code and passing only allowed fields to the model.",
      "Delivered dark mode across the entire website using semantic color tokens, automated contrast tests and a CI check that blocks new hard-coded colors.",
      "Built a Claude Code workflow: a failing test before each fix, then security and independent AI reviews before merge.",
    ],
  },
  {
    id: "maccabi",
    role: "Data Analyst",
    company: "Maccabi Healthcare Services",
    period: "2021 - 2022",
    bullets: [
      "Developed and automated data pipelines using Python, SQL and Excel, improving data quality and enabling KPI-driven decisions by senior leadership and the Ministry of Health.",
    ],
  },
  {
    id: "unit-8200",
    role: "Data Team Lead & Data Analyst",
    company: "Unit 8200",
    period: "2017 - 2020",
    bullets: [
      "Led a team building and optimizing large-scale data analysis and automation systems using SQL and Python.",
      "Increased intelligence output for national-scale missions by optimizing data pipelines and search algorithms.",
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

