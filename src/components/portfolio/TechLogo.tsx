import { Bot, Braces, Database, FunctionSquare, Mic, SearchCode, Webhook, type LucideIcon } from "lucide-react";
import { brandIconPaths, type BrandIconName } from "@/src/data/brandIcons";

interface TechLogoProps {
  name: string;
}

// No color = follow the text color, for logos that are black or white and would
// disappear on one of the two themes.
const brandLogos: Record<string, { icon: BrandIconName; color?: string }> = {
  "ASP.NET Core": { icon: "dotnet", color: "#7C5CE0" },
  "C#": { icon: "csharp", color: "#A35BC9" },
  "CSS": { icon: "css", color: "#8A5CC2" },
  "Celery": { icon: "celery", color: "#37814A" },
  "Claude API": { icon: "claude", color: "#D97757" },
  "Claude Code": { icon: "claude", color: "#D97757" },
  "Django": { icon: "django", color: "#2BA977" },
  "Django REST Framework": { icon: "django", color: "#2BA977" },
  "Docker": { icon: "docker", color: "#2496ED" },
  "GCP": { icon: "googlecloud", color: "#4285F4" },
  "Git": { icon: "git", color: "#F05032" },
  "GitHub Actions": { icon: "githubactions", color: "#2088FF" },
  "HTML": { icon: "html5", color: "#E34F26" },
  "JavaScript": { icon: "javascript", color: "#D9B900" },
  "Kafka": { icon: "apachekafka" },
  "MCP": { icon: "modelcontextprotocol" },
  "MongoDB": { icon: "mongodb", color: "#47A248" },
  "Next.js": { icon: "nextdotjs" },
  "Node.js": { icon: "nodedotjs", color: "#5FA04E" },
  "OpenAI API": { icon: "openai" },
  "Playwright": { icon: "playwright", color: "#2EAD33" },
  "PostgreSQL": { icon: "postgresql", color: "#4F86B8" },
  "Python": { icon: "python", color: "#4584B6" },
  "React": { icon: "react", color: "#2AB4D9" },
  "Redis": { icon: "redis", color: "#FF4438" },
  "SQL Server": { icon: "microsoftsqlserver", color: "#CC2927" },
  "Supabase": { icon: "supabase", color: "#2FB77C" },
  "Tailwind CSS": { icon: "tailwindcss", color: "#06B6D4" },
  "TanStack Query": { icon: "reactquery", color: "#FF4154" },
  "TypeScript": { icon: "typescript", color: "#3178C6" },
  "Vitest": { icon: "vitest", color: "#6E9F18" },
  "pytest": { icon: "pytest", color: "#0A9EDC" },
};

// Concepts have no brand logo, so they get a generic icon rather than an
// unrelated company's logo.
const conceptIcons: Record<string, { icon: LucideIcon; color: string }> = {
  "Function Calling": { icon: FunctionSquare, color: "#3178C6" },
  "LLM Agents": { icon: Bot, color: "#D97757" },
  "REST APIs": { icon: Webhook, color: "#2BA977" },
  "SQL": { icon: Database, color: "#4F86B8" },
  "Speech-to-Text": { icon: Mic, color: "#A35BC9" },
  "Vector Search": { icon: SearchCode, color: "#2FB77C" },
};

// Decorative: the name is always shown next to the icon.
export const TechLogo = ({ name }: TechLogoProps) => {
  const brand = brandLogos[name];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-8 h-8"
        fill="currentColor"
        style={brand.color ? { color: brand.color } : undefined}
        aria-hidden="true"
      >
        <path d={brandIconPaths[brand.icon]} />
      </svg>
    );
  }

  const concept = conceptIcons[name] ?? { icon: Braces, color: "currentColor" };
  const Icon = concept.icon;
  return <Icon className="w-8 h-8" style={{ color: concept.color }} aria-hidden="true" />;
};
