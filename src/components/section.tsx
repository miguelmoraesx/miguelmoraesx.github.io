import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, index, title, intro, children, className = "" }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-20 py-24 sm:py-32 ${className}`}>
      <div className="page-container">
        <header className="section-heading">
          <div className="flex items-baseline gap-3">
            <span className="section-index">{index}</span>
            <h2 id={`${id}-title`} className="section-title">
              {title}
            </h2>
          </div>
          {intro && <p className="max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
