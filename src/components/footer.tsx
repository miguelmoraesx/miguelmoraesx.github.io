import type { PortfolioLink } from "@/data/portfolio";
import { ArrowUpRight } from "./icons";

type FooterProps = {
  name: string;
  location: string;
  links: PortfolioLink[];
};

export function Footer({ name, location, links }: FooterProps) {
  return (
    <footer className="border-t border-[var(--line)] py-8 sm:py-10">
      <div className="page-container flex flex-col gap-5 text-xs text-[var(--muted)] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-4">
          <span className="font-medium text-[var(--foreground)]">{name}</span>
          <span>{location}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="focus-ring inline-flex items-center gap-1 text-[var(--foreground)] hover:text-[var(--accent)]"
            >
              {link.label}
              {link.external && <ArrowUpRight className="size-3" />}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
