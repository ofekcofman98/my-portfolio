"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Project } from "@/src/types/portfolio";
import { Github, ExternalLink, Play, X, Youtube, FileText } from "lucide-react";
import { fadeInUp } from "@/src/data/portfolio";

interface ProjectCardProps {
  project: Project;
  isExpanded: boolean;
  onExpand: () => void;
  onCollapse: () => void;
}

const ProjectSummary = ({ project }: { project: Project }) => (
  <>
    <p className="text-muted mb-3 text-base font-semibold leading-relaxed">
      {project.description}
    </p>
    {project.bullets && project.bullets.length > 0 && (
      <ul className="text-muted mb-4 text-sm leading-relaxed space-y-1.5 list-disc list-inside">
        {project.bullets.map((bullet, index) => (
          <li key={index}>{bullet}</li>
        ))}
      </ul>
    )}
    <div className="flex flex-wrap gap-2 mb-4">
      {project.tech.map((tech) => (
        <span
          key={tech}
          className="px-3 py-1 bg-surface-base rounded-full text-xs text-muted border border-line-subtle"
        >
          {tech}
        </span>
      ))}
    </div>
  </>
);

const GithubLinks = ({ project }: { project: Project }) => {
  const links = [];
  if (project.github) links.push({ url: project.github, label: "" });
  if (project.githubClient) links.push({ url: project.githubClient, label: "Client" });
  if (project.githubBackend) links.push({ url: project.githubBackend, label: "Backend" });
  if (project.githubFrontend) links.push({ url: project.githubFrontend, label: "Frontend" });

  return (
    <>
      {links.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-surface-base rounded-lg hover:bg-surface-card transition-colors text-sm border border-line-subtle"
        >
          <Github className="w-4 h-4" />
          GitHub {link.label}
        </a>
      ))}
    </>
  );
};

export const ProjectCard = ({ project, isExpanded, onExpand, onCollapse }: ProjectCardProps) => {
  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCollapse();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isExpanded, onCollapse]);

  const panelId = `project-panel-${project.title.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={!isExpanded ? { y: -10 } : {}}
      className={`bg-surface-card rounded-lg border border-line-subtle hover:border-line-strong p-6 transition-all duration-300 flex flex-col ${isExpanded ? 'md:col-span-2 lg:col-span-3' : ''}`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold">{project.title}</h3>
        {isExpanded && (
          <button
            onClick={onCollapse}
            className="text-muted hover:text-foreground transition-colors p-1"
            aria-label={`Close ${project.title}`}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {!isExpanded ? (
        <>
          <div className="flex-grow">
            <ProjectSummary project={project} />
          </div>
          <div className="flex gap-3 mt-auto flex-wrap">
            {project.embedUrl && (
              <button
                onClick={onExpand}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 text-sm font-semibold"
              >
                <Play className="w-4 h-4" />
                Play Game
              </button>
            )}
            {project.videoEmbedUrl && (
              <button
                onClick={onExpand}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                className="flex items-center gap-2 px-4 py-2 bg-[#FF0000] text-white rounded-lg hover:bg-[#CC0000] transition-all duration-300 text-sm font-semibold"
              >
                <Play className="w-4 h-4" />
                Watch Demo
              </button>
            )}
            {!project.videoEmbedUrl && project.youtubeUrl && (
              <a
                href={project.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-[#FF0000] text-white rounded-lg hover:bg-[#CC0000] transition-all duration-300 text-sm font-semibold"
              >
                <Youtube className="w-4 h-4" />
                Watch Gameplay
              </a>
            )}
            <GithubLinks project={project} />
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg hover:opacity-90 transition-colors text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4" />
                Watch Demo
              </a>
            )}
            {project.slug && project.caseStudy && (
              <Link
                href={`/projects/${project.slug}`}
                className="flex items-center gap-2 px-4 py-2 bg-surface-base rounded-lg hover:bg-surface-card transition-colors text-sm border border-line-subtle"
              >
                <FileText className="w-4 h-4" />
                Case Study
              </Link>
            )}
          </div>
        </>
      ) : (
        <div id={panelId} className="w-full">
          <div className="mb-4">
            <ProjectSummary project={project} />
          </div>
          {project.embedUrl && (
            <>
              <div className="relative w-full bg-surface-base rounded-lg overflow-hidden border border-line-subtle" style={{ paddingBottom: '64.58%' }}>
                <iframe
                  src={project.embedUrl}
                  className="absolute top-0 left-0 w-full h-full"
                  allowFullScreen
                  title={`${project.title} Game`}
                />
              </div>
              <p className="text-xs text-muted mt-2">Available for PC only.</p>
            </>
          )}
          {project.videoEmbedUrl && (
            <div className="relative w-full bg-surface-base rounded-lg overflow-hidden border border-line-subtle" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src={project.videoEmbedUrl}
                className="absolute top-0 left-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={`${project.title} Demo`}
              />
            </div>
          )}
          <div className="flex gap-3 mt-4 flex-wrap">
            {project.gameUrl && (
              <a
                href={project.gameUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg hover:opacity-90 transition-colors text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4" />
                Play on itch.io
              </a>
            )}
            {project.youtubeUrl && (
              <a
                href={project.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-[#FF0000] text-white rounded-lg hover:bg-[#CC0000] transition-all duration-300 text-sm font-semibold"
              >
                <Youtube className="w-4 h-4" />
                Watch on YouTube
              </a>
            )}
            <GithubLinks project={project} />
          </div>
        </div>
      )}
    </motion.div>
  );
};
