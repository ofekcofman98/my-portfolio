import { education, experience, projects } from "./portfolio";

// Where each technology was actually used. Keys match the names in
// techStackByCategory; a technology without an entry is shown but not clickable.
export type SourceId =
  | "eye-level-ai"
  | "maccabi"
  | "unit-8200"
  | "vocalgrid"
  | "multi-agent-orchestration"
  | "sql-detective"
  | "event-driven-data-platform"
  | "techtroop-bootcamp"
  | "wix-jumpstart"
  | "computer-science";

const evidence: Record<string, [SourceId, string][]> = {
  // Languages
  "Python": [
    ["eye-level-ai", "Django APIs and tools for a WhatsApp AI assistant."],
    ["maccabi", "Automated data pipelines and KPI reporting."],
    ["unit-8200", "Large-scale data analysis and automation systems."],
  ],
  "TypeScript": [
    ["eye-level-ai", "React UI for a live membership platform."],
    ["vocalgrid", "The whole product, from UI to API routes."],
    ["multi-agent-orchestration", "The router, the agents and their tests."],
  ],
  "JavaScript": [
    ["techtroop-bootcamp", "Full-stack MERN projects."],
    ["wix-jumpstart", "Async JavaScript and API integration."],
  ],
  "SQL": [
    ["sql-detective", "A game where players solve cases by writing real SQL queries."],
    ["maccabi", "Extracting, cleaning and analyzing large healthcare datasets."],
    ["unit-8200", "Large-scale data analysis systems."],
  ],
  "C#": [
    ["sql-detective", "The Unity client and the ASP.NET Core backend."],
    ["event-driven-data-platform", ".NET services that communicate through events."],
  ],
  // AI
  "LLM Agents": [
    ["eye-level-ai", "A WhatsApp assistant that uses tools and asks for approval before sensitive actions."],
    ["multi-agent-orchestration", "LLM-based routing between isolated agents that run in parallel."],
  ],
  "MCP": [
    ["eye-level-ai", "Connected third-party services to the WhatsApp assistant."],
    ["techtroop-bootcamp", "Part of the AI agents curriculum."],
  ],
  "Function Calling": [
    ["vocalgrid", "Table edits proposed by the model and written only after the user confirms."],
    ["eye-level-ai", "Assistant tools for travel directions and business search."],
  ],
  "Vector Search": [
    ["vocalgrid", "Semantic matching across Hebrew and English with locally hosted embeddings."],
  ],
  "Speech-to-Text": [["vocalgrid", "Turns spoken input into structured table data."]],
  "Claude API": [["multi-agent-orchestration", "Powers the router and the agents."]],
  "OpenAI API": [["vocalgrid", "Speech transcription and the LLM fallback in the matching pipeline."]],
  "Claude Code": [
    ["eye-level-ai", "A workflow with a failing test before each fix, then security and independent AI reviews."],
    ["multi-agent-orchestration", "Custom commands for agent scaffolding and pre-push verification."],
  ],
  // Backend
  "Django": [["eye-level-ai", "Backend features from specification to production."]],
  "Django REST Framework": [["eye-level-ai", "APIs with explicit permissions, tested for allowed and denied access."]],
  "Celery": [["eye-level-ai", "Background tasks in the platform's backend."]],
  "Node.js": [
    ["vocalgrid", "Backend services that connect external APIs, validation and AI actions."],
    ["techtroop-bootcamp", "REST APIs with Express."],
  ],
  "ASP.NET Core": [["sql-detective", "Services for query validation, sessions and mission logic."]],
  "REST APIs": [
    ["eye-level-ai", "Integrations with third-party services such as Calendly."],
    ["sql-detective", "Communication between the Unity client and the backend."],
  ],
  "Kafka": [["event-driven-data-platform", "Decoupled, asynchronous communication between services."]],
  // Frontend
  "React": [
    ["eye-level-ai", "Product features and dark mode across the entire website."],
    ["vocalgrid", "A real-time table interface with optimistic updates."],
  ],
  "Next.js": [["vocalgrid", "The framework behind both the UI and the API routes."]],
  "TanStack Query": [["vocalgrid", "Server-state caching and optimistic updates."]],
  "Tailwind CSS": [["vocalgrid", "Styling for the whole interface."]],
  "HTML": [["eye-level-ai", "An accessible, right-to-left Hebrew interface."]],
  "CSS": [["eye-level-ai", "Dark mode built on semantic color tokens."]],
  // Databases
  "PostgreSQL": [
    ["eye-level-ai", "The platform's main database."],
    ["sql-detective", "The database players run their queries against."],
  ],
  "Redis": [["eye-level-ai", "Part of the platform's backend stack."]],
  "MongoDB": [["techtroop-bootcamp", "The database layer in MERN projects."]],
  "SQL Server": [["maccabi", "Automated data pipelines with T-SQL and stored procedures."]],
  "Supabase": [["vocalgrid", "The product's database."]],
  // Testing & DevOps
  "pytest": [["eye-level-ai", "Regression tests that fail before each fix."]],
  "Vitest": [
    ["multi-agent-orchestration", "Tests for the routing and execution logic."],
    ["vocalgrid", "Automated tests for the product."],
  ],
  "Playwright": [["eye-level-ai", "Screenshot reviews of light and dark themes on mobile and desktop."]],
  "Docker": [
    ["event-driven-data-platform", "Containerized services run together with Docker Compose."],
    ["sql-detective", "Containerized backend."],
  ],
  "GCP": [
    ["eye-level-ai", "Google Places API for the WhatsApp assistant, with API key restrictions and a daily quota."],
  ],
  "GitHub Actions": [["eye-level-ai", "CI checks that block hard-coded colors and verify contrast."]],
  "Git": [
    ["eye-level-ai", "Daily team work through pull requests and code review."],
    ["vocalgrid", "Public source code on GitHub."],
  ],
};

export interface SourceLink {
  title: string;
  kind: "Work" | "Project" | "Education";
  href: string;
}

export interface TechUsage extends SourceLink {
  note: string;
}

export const getSourceLink = (id: SourceId): SourceLink => {
  const project = projects.find((item) => item.slug === id);
  if (project) {
    return {
      title: project.title,
      kind: "Project",
      href: project.caseStudy ? `/projects/${id}` : `#${id}`,
    };
  }
  const job = experience.find((item) => item.id === id);
  if (job) return { title: job.company, kind: "Work", href: `#${id}` };

  const course = education.find((item) => item.id === id);
  if (course) return { title: course.degree, kind: "Education", href: `#${id}` };

  throw new Error(`techEvidence: unknown source "${id}"`);
};

export const getTechUsage = (name: string): TechUsage[] =>
  (evidence[name] ?? []).map(([id, note]) => ({ ...getSourceLink(id), note }));

export const getTechBySource = (id: SourceId): { name: string; note: string }[] =>
  Object.entries(evidence).flatMap(([name, uses]) =>
    uses.filter(([source]) => source === id).map(([, note]) => ({ name, note }))
  );
