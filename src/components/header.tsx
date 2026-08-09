import type { NavigationItem, PortfolioLink } from "@/data/portfolio";
import { ArrowUpRight, Moon, Sun } from "./icons";

type HeaderProps = {
  brand: string;
  navigation: NavigationItem[];
  github: PortfolioLink;
  linkedin: PortfolioLink;
  resume: PortfolioLink;
  accessibility: {
    primaryNavigation: string;
    mobileNavigation: string;
    openMenu: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
  };
};

const menuScript = `
  (() => {
    const button = document.getElementById('mobile-menu-trigger');
    const menu = document.getElementById('mobile-navigation');
    if (!button || !menu) return;

    const firstLink = menu.querySelector('a');
    const close = (restoreFocus = false) => {
      menu.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', button.dataset.openLabel || 'Open navigation');
      if (restoreFocus) button.focus();
    };

    button.addEventListener('click', () => {
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      button.setAttribute('aria-expanded', String(willOpen));
      button.setAttribute('aria-label', willOpen
        ? (button.dataset.closeLabel || 'Close navigation')
        : (button.dataset.openLabel || 'Open navigation'));
      if (willOpen) firstLink?.focus();
    });

    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) close();
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.hidden) close(true);
    });
  })();
`;

const themeToggleScript = `
  (() => {
    const root = document.documentElement;
    const buttons = Array.from(document.querySelectorAll('[data-theme-toggle]'));
    if (!buttons.length) return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const storedTheme = () => {
      try {
        const value = localStorage.getItem('theme');
        return value === 'light' || value === 'dark' ? value : null;
      } catch {
        return null;
      }
    };

    const applyTheme = (theme) => {
      root.dataset.theme = theme;
      buttons.forEach((button) => {
        const label = theme === 'dark'
          ? (button.dataset.lightLabel || 'Switch to light theme')
          : (button.dataset.darkLabel || 'Switch to dark theme');
        button.setAttribute('aria-label', label);
        button.setAttribute('title', label);
      });
    };

    applyTheme(root.dataset.theme || (media.matches ? 'dark' : 'light'));

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem('theme', theme);
        } catch {}
        applyTheme(theme);
      });
    });

    const followSystemTheme = (event) => {
      if (!storedTheme()) applyTheme(event.matches ? 'dark' : 'light');
    };

    if (media.addEventListener) media.addEventListener('change', followSystemTheme);
    else media.addListener(followSystemTheme);
  })();
`;

function ThemeToggle({ switchToLight, switchToDark }: { switchToLight: string; switchToDark: string }) {
  return (
    <button
      type="button"
      data-theme-toggle
      data-light-label={switchToLight}
      data-dark-label={switchToDark}
      aria-label="Toggle color theme"
      className="theme-toggle focus-ring inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[var(--muted-strong)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
    >
      <Moon className="theme-icon-moon size-4" />
      <Sun className="theme-icon-sun size-4" />
    </button>
  );
}

export function Header({ brand, navigation, github, linkedin, resume, accessibility }: HeaderProps) {
  const externalLinks = [github, linkedin];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:var(--header)] backdrop-blur-xl">
      <div className="page-container flex h-17 items-center justify-between gap-6">
        <a href="#top" className="focus-ring text-sm font-semibold tracking-[-0.01em]">
          {brand}<span className="text-[var(--accent)]">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          <nav aria-label={accessibility.primaryNavigation} className="flex items-center gap-6">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="nav-link focus-ring">
                {item.label}
              </a>
            ))}
          </nav>
          <span aria-hidden="true" className="h-4 w-px bg-[var(--line-strong)]" />
          <div className="flex items-center gap-5">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link focus-ring gap-1.5"
              >
                {link.label}
                <ArrowUpRight className="size-3" />
              </a>
            ))}
            <ThemeToggle
              switchToLight={accessibility.switchToLight}
              switchToDark={accessibility.switchToDark}
            />
            <a
              href={resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring border border-[var(--line-strong)] px-3 py-2 text-xs font-medium hover:border-[var(--foreground)]"
            >
              {resume.label}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle
            switchToLight={accessibility.switchToLight}
            switchToDark={accessibility.switchToDark}
          />
          <button
            id="mobile-menu-trigger"
            type="button"
            aria-expanded="false"
            aria-controls="mobile-navigation"
            aria-label={accessibility.openMenu}
            data-open-label={accessibility.openMenu}
            data-close-label={accessibility.closeMenu}
            className="focus-ring relative inline-flex size-10 items-center justify-center rounded-full"
          >
            <span className="sr-only">{accessibility.openMenu}</span>
            <span className="menu-line menu-line-top" />
            <span className="menu-line menu-line-bottom" />
          </button>
        </div>
      </div>

      <nav
        hidden
        id="mobile-navigation"
        aria-label={accessibility.mobileNavigation}
        className="border-t border-[var(--line)] bg-[var(--background)] px-5 py-7 lg:hidden"
      >
        <div className="mx-auto flex max-w-[1180px] flex-col">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring border-b border-[var(--line)] py-3 text-xl tracking-[-0.02em]"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {[...externalLinks, resume].map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link focus-ring"
              >
                {link.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            ))}
          </div>
        </div>
      </nav>
      <script dangerouslySetInnerHTML={{ __html: menuScript }} />
      <script dangerouslySetInnerHTML={{ __html: themeToggleScript }} />
    </header>
  );
}
