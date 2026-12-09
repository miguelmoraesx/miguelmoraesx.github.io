import type { Project } from "@/data/content";
import { ArrowUpRight } from "./icons";

export function ProjectList({ projects }: { projects: readonly Project[] }) {
  return <div className="border-t border-[var(--line-strong)]">{projects.map((project, index) => <article key={project.title} className={`project-row relative grid gap-5 border-b border-[var(--line-strong)] py-9 sm:grid-cols-[72px_1fr] lg:grid-cols-[80px_minmax(0,1.4fr)_minmax(220px,.6fr)] lg:gap-10 ${project.featured ? "lg:py-16" : "lg:py-11"}`}>
    <span className="relative font-mono text-xs text-[var(--muted)]">{String(index + 1).padStart(2, "0")}</span>
    <div className="relative"><p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">{project.kicker}</p><h3 className={`mt-3 font-medium tracking-[-0.045em] ${project.featured ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}>{project.title}</h3><p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">{project.summary}</p></div>
    <div className="relative flex flex-col justify-between gap-6 sm:pl-[72px] lg:pl-0"><p className="text-xs leading-5 text-[var(--muted)]">{project.technologies.join(" · ")}</p><a href={project.href} target={project.href.startsWith("http") ? "_blank" : undefined} rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined} className="text-link focus-ring">{project.hrefLabel}<ArrowUpRight className="size-4" /></a></div>
  </article>)}</div>;
}
