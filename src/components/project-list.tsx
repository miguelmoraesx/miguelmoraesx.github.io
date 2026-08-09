import type { Project } from "@/data/portfolio";
import { ArrowUpRight } from "./icons";

export function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="border-t border-[var(--line-strong)]">
      {projects.map((project, index) => (
        <article key={project.title} className="grid gap-5 border-b border-[var(--line-strong)] py-9 sm:grid-cols-[72px_1fr] lg:grid-cols-[80px_minmax(0,1.45fr)_minmax(220px,.65fr)] lg:gap-10 lg:py-11">
          <span className="font-mono text-xs text-[var(--muted)]">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                {project.categories.join(" · ")}
              </p>
              <span className="font-mono text-[10px] text-[var(--muted)]">{project.period}</span>
            </div>
            <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em] sm:text-3xl">{project.title}</h3>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
              {project.summary}
            </p>
            {project.metric && <p className="mt-4 text-sm font-medium text-[var(--foreground)]">{project.metric}</p>}
          </div>
          <div className="flex flex-col justify-between gap-6 sm:pl-[72px] lg:pl-0">
            <p className="text-xs leading-5 text-[var(--muted)]">{project.technologies.join(" · ")}</p>
            {project.link && (
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link focus-ring"
              >
                {project.link.label}
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
