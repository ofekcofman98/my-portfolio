"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, fadeInUp, staggerContainer } from "@/src/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Github } from "lucide-react";

export const Projects = () => {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl font-bold mb-12 text-center"
          >
            Projects
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                isExpanded={expandedProject === project.title}
                onExpand={() => setExpandedProject(project.title)}
                onCollapse={() => setExpandedProject(null)}
              />
            ))}
          </div>

          {more.length > 0 && (
            <>
              <motion.h3
                variants={fadeInUp}
                className="text-xl font-semibold mt-16 mb-6 text-muted"
              >
                More projects
              </motion.h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {more.map((project) => {
                  const links = [];
                  if (project.github) links.push({ url: project.github, label: "" });
                  if (project.githubClient) links.push({ url: project.githubClient, label: "Client" });
                  if (project.githubBackend) links.push({ url: project.githubBackend, label: "Backend" });
                  if (project.githubFrontend) links.push({ url: project.githubFrontend, label: "Frontend" });

                  return (
                    <div key={project.title} id={project.slug} className="scroll-mt-24">
                      <motion.div
                        variants={fadeInUp}
                        className="h-full bg-surface-raised rounded-lg border border-line-subtle p-5"
                      >
                        <h4 className="font-semibold mb-1">{project.title}</h4>
                        <p className="text-muted text-sm mb-3">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 bg-surface-base rounded-full text-xs text-muted border border-line-subtle"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-3 flex-wrap">
                          {links.map((link, index) => (
                            <a
                              key={index}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
                            >
                              <Github className="w-4 h-4" />
                              GitHub {link.label}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
};
