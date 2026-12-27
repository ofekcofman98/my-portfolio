import { education, experience, projects } from "./portfolio";
import { getSourceLink, getTechBySource, type SourceId, type SourceLink } from "./techEvidence";

export interface SearchResult extends SourceLink {
  snippet: string;
}

interface Line {
  text: string;
  words: string[];
  weight: number;
}

const ignored = new Set(["a", "an", "and", "at", "for", "in", "of", "on", "the", "to", "with"]);

// "Next.js" is found by next.js, nextjs and js; "Full-Stack" by full-stack, fullstack and stack.
const toWords = (text: string): string[] =>
  text
    .toLowerCase()
    .split(/[\s/]+/)
    .map((word) => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}#+]+$/gu, ""))
    .filter(Boolean)
    .flatMap((word) => [word, word.replace(/[.-]/g, ""), ...word.split(/[.-]/)])
    .filter(Boolean);

const line = (text: string, weight: number, extra = ""): Line => ({
  text,
  weight,
  words: toWords(`${text} ${extra}`),
});

const aliases: Record<string, string> = {
  "C#": "csharp dotnet",
  "ASP.NET Core": "dotnet",
  "JavaScript": "js",
  "TypeScript": "ts",
  "PostgreSQL": "sql postgres",
  "SQL Server": "tsql",
  "LLM Agents": "ai",
  "Claude API": "ai llm anthropic",
  "OpenAI API": "ai llm gpt",
  "GitHub Actions": "ci cd",
  "GCP": "google cloud platform",
};

const techLines = (id: SourceId) =>
  getTechBySource(id).map(({ name, note }) => line(`${name}: ${note}`, 3, aliases[name]));

const index: { link: SourceLink; summary: string; lines: Line[] }[] = [
  ...experience.map((job) => ({
    link: getSourceLink(job.id as SourceId),
    summary: `${job.role}, ${job.period}`,
    lines: [
      line(`${job.role}, ${job.period}`, 4, job.company),
      ...techLines(job.id as SourceId),
      ...job.bullets.map((bullet) => line(bullet, 2)),
    ],
  })),
  ...projects.map((project) => ({
    link: getSourceLink(project.slug as SourceId),
    summary: project.description,
    lines: [
      line(project.description, 4, `${project.title} project`),
      ...techLines(project.slug as SourceId),
      ...(project.bullets ?? []).map((bullet) => line(bullet, 2)),
      line(project.description, 1, project.tech.join(" ")),
      ...[...(project.caseStudy?.approach ?? []), ...(project.caseStudy?.decisions ?? [])].map((text) =>
        line(text, 1)
      ),
    ],
  })),
  ...education.map((course) => ({
    link: getSourceLink(course.id as SourceId),
    summary: `${course.institution}, ${course.period}`,
    lines: [
      line(`${course.institution}, ${course.period}`, 4, `${course.degree} education`),
      ...techLines(course.id as SourceId),
      line(course.description, 2),
    ],
  })),
];

// Every word must appear somewhere in the item. The snippet is its best matching line.
export const search = (query: string): SearchResult[] => {
  const raw = query
    .toLowerCase()
    .split(/[\s/]+/)
    .map((word) => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}#+]+$/gu, ""))
    .filter(Boolean);
  const meaningful = raw.filter((word) => !ignored.has(word));
  const terms = meaningful.length > 0 ? meaningful : raw;
  if (terms.length === 0) return [];

  return index
    .map(({ link, summary, lines }) => {
      const matched = new Set<string>();
      let best = { score: 0, text: summary };
      for (const { text, words, weight } of lines) {
        const hits = terms.filter((term) => words.some((word) => word.startsWith(term)));
        hits.forEach((term) => matched.add(term));
        const exact = hits.filter((term) => words.includes(term)).length;
        // Prefer the line about the technology itself over one that only mentions it.
        const leads = terms.some((term) => text.toLowerCase().startsWith(term)) ? 2 : 0;
        const score = hits.length * 10 + exact * 5 + (hits.length > 0 ? weight + leads : 0);
        if (score > best.score) best = { score, text };
      }
      return { ...link, snippet: best.text, score: matched.size === terms.length ? best.score : 0 };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ score: _score, ...result }) => result);
};
