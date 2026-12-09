export function SkillsGrid({ groups }: { groups: readonly { title: string; description: string; items: readonly string[] }[] }) {
  return <div className="skills-grid">
    {groups.map((group, index) => <article key={group.title} className="skill-group">
      <span className="entry-number">{String(index + 1).padStart(2, "0")}</span>
      <h3>{group.title}</h3>
      <p>{group.description}</p>
      <ul className="tag-list" aria-label={group.title}>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
    </article>)}
  </div>;
}
