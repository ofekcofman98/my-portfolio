import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { projects } from "@/src/data/portfolio";

export function generateStaticParams() {
  return projects
    .filter((project) => project.slug && project.caseStudy)
    .map((project) => ({ slug: project.slug as string }));
}

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug && project.caseStudy);
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study | Ofek Cofman`,
    description: project.description,
  };
}

export default function ProjectCaseStudy({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project || !project.caseStudy) notFound();

  const links = [];
  if (project.github) links.push({ url: project.github, label: "GitHub" });
  if (project.githubClient) links.push({ url: project.githubClient, label: "GitHub (Client)" });
  if (project.githubBackend) links.push({ url: project.githubBackend, label: "GitHub (Backend)" });
  if (project.githubFrontend) links.push({ url: project.githubFrontend, label: "GitHub (Frontend)" });

  return (
    <main className="min-h-screen bg-background text-foreground px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-8 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to projects
        </Link>

        <h1 className="text-4xl font-bold mb-3">{project.title}</h1>
        <p className="text-lg text-muted mb-6">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-surface-card rounded-full text-xs text-muted border border-line-subtle"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-3 flex-wrap mb-12">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-surface-card rounded-lg hover:bg-surface-raised transition-colors text-sm border border-line-subtle"
            >
              <Github className="w-4 h-4" />
              {link.label}
            </a>
          ))}
          {project.youtubeUrl && (
            <a
              href={project.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg hover:opacity-90 transition-colors text-sm font-semibold"
            >
              <ExternalLink className="w-4 h-4" />
              Watch
            </a>
          )}
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">The problem</h2>
          <p className="text-muted leading-relaxed">{project.caseStudy.problem}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Approach</h2>
          <ul className="text-muted leading-relaxed space-y-2 list-disc list-inside">
            {project.caseStudy.approach.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-3">Key decisions</h2>
          <ul className="text-muted leading-relaxed space-y-2 list-disc list-inside">
            {project.caseStudy.decisions.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </section>

        {project.caseStudy.note && (
          <p className="text-sm text-muted italic border-t border-line-subtle pt-6">
            {project.caseStudy.note}
          </p>
        )}
      </div>
    </main>
  );
}
