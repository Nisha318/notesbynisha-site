import React from "react";
import { Github, ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { projects, type Project } from "../config/content";
import { githubUrl } from "../config/site";
import portfolioCatalog from "../config/portfolio.generated.json";

const portfolioUrl = `${githubUrl}/technology-engineering-portfolio`;

type DisplayProject = Project & {
  id?: string;
  href?: string;
  discipline?: string;
  environment?: string;
};

const portfolioProjects: DisplayProject[] =
  portfolioCatalog.projects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    tags: project.technologies,
    discipline: project.discipline,
    environment: project.environment,
    status: project.status === "Complete" ? "Complete" : "In progress",
    href: `${portfolioUrl}/tree/main/${project.path}`,
  }));

const allProjects: DisplayProject[] = [
  ...portfolioProjects,
  ...projects,
];

const Projects: React.FC = () => (
  <Section
    id="projects"
    eyebrow="Work"
    title="Projects"
    className="bg-void-surface/40"
  >
    <div className="grid gap-6 md:grid-cols-2">
      {allProjects.map((p) => {
        const href = p.href || (p.repo ? `${githubUrl}/${p.repo}` : "");

        return (
          <article
            key={p.id ?? p.title}
            className="flex flex-col rounded-xl border border-vibranium/20 bg-void-surface p-6 transition-colors duration-200 hover:border-vibranium/60"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                {p.discipline && (
                  <p className="text-xs font-semibold text-vibranium-glow mb-1">
                    {p.discipline}
                  </p>
                )}

                <h3 className="text-xl font-semibold text-ink">
                  {p.title}
                </h3>
              </div>

              {p.status && (
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    p.status === "Complete"
                      ? "bg-wakanda/15 text-wakanda"
                      : "bg-vibranium/20 text-vibranium-glow"
                  }`}
                >
                  {p.status}
                </span>
              )}
            </div>

            <p className="text-silver leading-relaxed mb-5">
              {p.description}
            </p>

            {p.environment && (
              <p className="text-sm text-silver mb-4">
                {p.environment} environment
              </p>
            )}

            <ul
              className="mt-auto flex flex-wrap gap-2 mb-5"
              aria-label="Technologies"
            >
              {p.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-md bg-void-hover px-2.5 py-1 text-xs font-medium text-silver"
                >
                  {t}
                </li>
              ))}
            </ul>

            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${p.title} on GitHub`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-vibranium-glow hover:text-wakanda transition-colors duration-200"
              >
                <Github size={16} aria-hidden="true" />
                View on GitHub
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </article>
        );
      })}
    </div>

    <div className="mt-10 space-y-3">
      <a
        href={portfolioUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-vibranium/40 px-5 py-3 font-semibold text-vibranium-glow hover:border-vibranium-glow transition-colors"
      >
        <Github size={20} aria-hidden="true" />
        View Technology Engineering Portfolio
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>

      <p className="text-silver">
        Explore additional projects on{" "}
        <a
          href={`${githubUrl}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-vibranium-glow hover:text-wakanda transition-colors duration-200"
        >
          my GitHub profile
        </a>
        .
      </p>
    </div>
  </Section>
);

export default Projects;
