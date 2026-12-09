import type { Experience } from "@/data/content";

export function ExperienceList({ items }: { items: readonly Experience[] }) {
  return <div className="experience-list">
    {items.map((item, index) => <article key={`${item.org}-${item.role}`} className="experience-entry">
      <div className="experience-meta">
        <span className="entry-number">{String(index + 1).padStart(2, "0")}</span>
        <p>{item.period}</p>
        <p>{item.org}</p>
      </div>
      <div className="experience-content">
        <h3>{item.role}</h3>
        <p className="experience-summary">{item.summary}</p>
        <div className="experience-focus">
          {item.focus.map(focus => <div key={focus.title}>
            <h4>{focus.title}</h4>
            <p>{focus.text}</p>
          </div>)}
        </div>
        <ul className="tag-list" aria-label={`${item.role} technologies and areas`}>
          {item.technologies.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </article>)}
  </div>;
}
