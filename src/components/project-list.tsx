import type { Project } from "@/data/content";
import { ArrowUpRight } from "./icons";

export function ProjectList({ projects, compact = false }: { projects: readonly Project[]; compact?: boolean }) {
  return <div className={`project-list ${compact ? "project-list-compact" : ""}`}>{projects.map((project, index) => <article key={project.title} className="project-row">
    <div className="project-meta"><span className="entry-number">{String(index + 1).padStart(2, "0")}</span><p>{project.kicker}</p>{project.status && <p className="project-status">{project.status}</p>}</div>
    <div className="project-content"><h3>{project.title}</h3><p className="project-summary">{project.summary}</p><ul className="project-details">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div>
    <div className="project-actions"><ul className="tag-list" aria-label={`${project.title} technologies`}>{project.technologies.map(item => <li key={item}>{item}</li>)}</ul><a href={project.href} target="_blank" rel="noopener noreferrer" className="text-link focus-ring">{project.hrefLabel}<ArrowUpRight className="size-4" /></a></div>
  </article>)}</div>;
}
