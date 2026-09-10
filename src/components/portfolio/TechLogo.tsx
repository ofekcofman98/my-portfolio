"use client";

import { Database, Bot, FunctionSquare, Braces, SearchCode, MessagesSquare, type LucideIcon } from "lucide-react";

interface TechLogoProps {
  name: string;
}

// Branded tech resolves to a real logo via the Iconify simple-icons set.
// Conceptual/non-branded terms (agents, function calling, prompt engineering, etc.)
// have no company logo of their own, so they render a generic lucide icon instead —
// mapping them to an unrelated brand's logo (e.g. Postgres for "Vector Search") is misleading.
export const TechLogo = ({ name }: TechLogoProps) => {
  const logoMap: { [key: string]: { icon: string; color: string } } = {
    "C#": { icon: "csharp", color: "#9a15c2" },
    "Python": { icon: "python", color: "#3776ab" },
    ".NET": { icon: "dotnet", color: "#512BD4" },
    "ASP.NET Core": { icon: "dotnet", color: "#512BD4" },
    "FastAPI": { icon: "fastapi", color: "#009688" },
    "PostgreSQL": { icon: "postgresql", color: "#336791" },
    "MongoDB": { icon: "mongodb", color: "#47A248" },
    "GCP": { icon: "googlecloud", color: "#4285F4" },
    "Supabase": { icon: "supabase", color: "#3ECF8E" },
    "Docker": { icon: "docker", color: "#2496ED" },
    "Git": { icon: "git", color: "#F05032" },
    "RabbitMQ": { icon: "rabbitmq", color: "#FF6600" },
    "Kafka": { icon: "apachekafka", color: "#ffffff" },
    "React": { icon: "react", color: "#61DAFB" },
    "Typescript": { icon: "typescript", color: "#3178C6" },
    "HTML": { icon: "html5", color: "#E34F26" },
    "Unity": { icon: "unity", color: "#ffffff" },
    "Javascript": { icon: "javascript", color: "#F7DF1E" },
    "Node.js": { icon: "nodedotjs", color: "#339933" },
    "Next.js": { icon: "nextdotjs", color: "#ffffff" },
    "CSS": { icon: "css3", color: "#1572B6" },
    "Claude API": { icon: "claude", color: "#ff7043" },
    "Claude Code": { icon: "claude", color: "#ff7043" },
    "OpenAI": { icon: "openai", color: "#ffffff" },
    "SQL Server": { icon: "microsoftsqlserver", color: "#CC2927" },
    "API": { icon: "fastapi", color: "#009688" },
  };

  // Conceptual terms with no real brand logo — use a generic lucide icon instead.
  const conceptIconMap: { [key: string]: { icon: LucideIcon; color: string } } = {
    "SQL": { icon: Database, color: "#336791" },
    "LLM Agents": { icon: Bot, color: "#ff7043" },
    "Function Calling": { icon: FunctionSquare, color: "#3178C6" },
    "Structured Outputs": { icon: Braces, color: "#3178C6" },
    "Vector Search": { icon: SearchCode, color: "#3ECF8E" },
    "Prompt Engineering": { icon: MessagesSquare, color: "#ff7043" },
  };

  const concept = conceptIconMap[name];
  if (concept) {
    const Icon = concept.icon;
    return <Icon className="w-8 h-8" style={{ color: concept.color }} />;
  }

  const tech = logoMap[name] || { icon: "github", color: "#ffffff" };

  // Using Iconify API for colored logos
  const iconUrl = `https://api.iconify.design/simple-icons:${tech.icon}.svg?color=${encodeURIComponent(tech.color)}`;

  return (
    <div className="w-8 h-8 flex items-center justify-center">
      <img
        src={iconUrl}
        alt={name}
        className="w-8 h-8"
        onError={(e) => {
          // Fallback to colored text if image fails
          const target = e.target as HTMLImageElement;
          target.style.display = "none";
          const parent = target.parentElement;
          if (parent) {
            parent.innerHTML = `<span style="color: ${tech.color}; font-weight: bold; font-size: 0.75rem;">${name.substring(0, 2)}</span>`;
          }
        }}
      />
    </div>
  );
};

