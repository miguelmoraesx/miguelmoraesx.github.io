import { ArrowUpRight } from "./icons";

export function Footer({ name, location, email, linkedin, github }: { name: string; location: string; email: string; linkedin: string; github: string }) {
  const links = [["Email", `mailto:${email}`], ["GitHub", github], ["LinkedIn", linkedin]];
  return <footer className="border-t border-[var(--line)] py-8 sm:py-10"><div className="page-container flex flex-col gap-5 text-xs text-[var(--muted)] lg:flex-row lg:items-center lg:justify-between">
    <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-4"><span className="font-medium text-[var(--foreground)]">{name}</span><span>{location}</span><span>© {new Date().getFullYear()}</span></div>
    <div className="flex flex-wrap gap-x-4 gap-y-2">{links.map(([label, href]) => <a key={href} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="focus-ring inline-flex items-center gap-1 text-[var(--foreground)] hover:text-[var(--accent)]">{label}{href.startsWith("http") && <ArrowUpRight className="size-3" />}</a>)}</div>
  </div></footer>;
}
