import { ArrowUpRight, Moon, Sun } from "./icons";

type Props = {
  brand: string;
  nav: readonly (readonly [string, string])[];
  languageLabel: string;
  languageHref: string;
  theme: { light: string; dark: string };
  menu: { open: string; close: string };
  homeHref: string;
  linkedin: string;
  github: string;
};

const interactionScript = `
(() => {
  const init = () => {
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('[data-theme-toggle]');
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeButtons.forEach((button) => {
      const label = theme === 'dark' ? button.dataset.lightLabel : button.dataset.darkLabel;
      if (label) { button.setAttribute('aria-label', label); button.setAttribute('title', label); }
    });
  };
  themeButtons.forEach((button) => button.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', theme); } catch {}
    applyTheme(theme);
  }));
  applyTheme(root.dataset.theme || 'light');
  const trigger = document.getElementById('mobile-menu-trigger');
  const nav = document.getElementById('mobile-navigation');
  if (!trigger || !nav) return;
  const close = (focus = false) => {
    nav.hidden = true; trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-label', trigger.dataset.openLabel || 'Open navigation');
    if (focus) trigger.focus();
  };
  trigger.addEventListener('click', () => {
    const open = nav.hidden; nav.hidden = !open; trigger.setAttribute('aria-expanded', String(open));
    trigger.setAttribute('aria-label', open ? (trigger.dataset.closeLabel || 'Close navigation') : (trigger.dataset.openLabel || 'Open navigation'));
    if (open) nav.querySelector('a')?.focus();
  });
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) close(); });
  window.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !nav.hidden) close(true); });
  };
  if (document.readyState === 'complete') setTimeout(init, 0);
  else window.addEventListener('load', init, { once: true });
})();`;

function ThemeToggle({ theme }: { theme: Props["theme"] }) {
  return <button type="button" data-theme-toggle data-light-label={theme.light} data-dark-label={theme.dark} aria-label={theme.dark} className="theme-toggle focus-ring inline-flex size-9 items-center justify-center rounded-full text-[var(--muted-strong)] hover:bg-[var(--surface)]"><Moon className="theme-icon-moon size-4" /><Sun className="theme-icon-sun size-4" /></button>;
}

export function Header({ brand, nav, languageLabel, languageHref, theme, menu, homeHref, linkedin, github }: Props) {
  return <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:var(--header)] backdrop-blur-xl">
    <div className="page-container flex h-17 items-center justify-between gap-6">
      <a href={homeHref} className="focus-ring text-sm font-semibold tracking-[-0.02em]">{brand}<span className="text-[var(--accent)]">.</span></a>
      <div className="hidden items-center gap-6 lg:flex">
        <nav aria-label="Primary navigation" className="flex items-center gap-6">{nav.map(([label, href]) => <a key={href} href={href} className="nav-link focus-ring">{label}</a>)}</nav>
        <span aria-hidden="true" className="h-4 w-px bg-[var(--line-strong)]" />
        <a href={languageHref} className="nav-link focus-ring">{languageLabel}</a><ThemeToggle theme={theme} />
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="nav-link focus-ring gap-1.5">LinkedIn <ArrowUpRight className="size-3" /></a>
        <a href={github} target="_blank" rel="noopener noreferrer" className="nav-link focus-ring gap-1.5">GitHub <ArrowUpRight className="size-3" /></a>
      </div>
      <div className="flex items-center gap-1 lg:hidden">
        <a href={languageHref} className="focus-ring px-2 text-xs font-medium">{languageLabel}</a><ThemeToggle theme={theme} />
        <button id="mobile-menu-trigger" type="button" aria-expanded="false" aria-controls="mobile-navigation" aria-label={menu.open} data-open-label={menu.open} data-close-label={menu.close} className="focus-ring relative inline-flex size-10 items-center justify-center rounded-full"><span className="menu-line menu-line-top" /><span className="menu-line menu-line-bottom" /></button>
      </div>
    </div>
    <nav hidden id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-[var(--line)] bg-[var(--background)] px-5 py-7 lg:hidden"><div className="mx-auto flex max-w-[1180px] flex-col">
      {nav.map(([label, href]) => <a key={href} href={href} className="focus-ring border-b border-[var(--line)] py-3 text-xl tracking-[-0.02em]">{label}</a>)}
      <div className="mt-6 flex flex-wrap gap-5"><a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-link focus-ring">LinkedIn <ArrowUpRight className="size-4" /></a><a href={github} target="_blank" rel="noopener noreferrer" className="text-link focus-ring">GitHub <ArrowUpRight className="size-4" /></a></div>
    </div></nav>
    <script dangerouslySetInnerHTML={{ __html: interactionScript }} />
  </header>;
}
