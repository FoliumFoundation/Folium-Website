/* eslint-disable @next/next/no-img-element */
import ThemeToggle from '@/components/ThemeToggle';
import { SITE_CONFIG } from '@/lib/site-config';

export default function SiteHeader() {
  return (
    <header className="topbar-glass">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a href="#top" className="flex items-center gap-3 no-underline">
          <img
            className="folium-logo-slot h-8 w-8 rounded-lg"
            src="/brand/folium-logo.svg"
            width={32}
            height={32}
            alt="Folium Logo Slot"
          />
          <span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
            {SITE_CONFIG.name}
          </span>
          <span className="hidden text-xs font-medium text-[var(--text-muted)] sm:inline">
            {SITE_CONFIG.shortSub}
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="flex flex-wrap items-center gap-5">
          <a
            href="#pillars"
            className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            Individuals
          </a>
          <a
            href="#proof-showcase"
            className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            Enterprise
          </a>
          <a
            href="#standards"
            className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            Proof Standards
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
