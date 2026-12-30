import { SITE_CONFIG } from '@/lib/site-config';

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
        <p>
          <strong className="text-[var(--text-primary)]">{SITE_CONFIG.name}</strong> ·{' '}
          <code className="font-mono text-[var(--accent)]">{SITE_CONFIG.applicationId}</code> ·
          Ubuntu Snap <code className="font-mono text-[var(--accent)]">{SITE_CONFIG.snapName}</code>{' '}
          · Built on verified proof, not claims.
        </p>
        <p>
          {SITE_CONFIG.foundation} · {SITE_CONFIG.ecosystem} Ecosystem · Apache-2.0 Open Source ·
          NSA CNSA 2.0 PQC Standard
        </p>
      </div>
    </footer>
  );
}
