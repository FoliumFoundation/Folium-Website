'use client';

import { useState } from 'react';
import {
  SHOWCASE_LANGUAGES,
  SHOWCASE_MODES,
  SHOWCASE_PREVIEWS,
  type ShowcaseLanguage,
  type ShowcaseMode,
} from '@/lib/site-config';

export default function ProofShowcase() {
  const [mode, setMode] = useState<ShowcaseMode>('portfolio');
  const [lang, setLang] = useState<ShowcaseLanguage>('en');

  const entry = SHOWCASE_PREVIEWS[mode][lang];

  return (
    <section
      id="proof-showcase"
      className="glass-card glass-card-teal p-6 sm:p-8"
      aria-label="Interactive Proof Honesty and Multilingual Showcase"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Showcase Workspace Mode">
          {SHOWCASE_MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              data-mode={item.id}
              className="seg-btn"
              aria-pressed={mode === item.id}
              onClick={() => setMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Showcase Language Preview">
          {SHOWCASE_LANGUAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              data-lang={item.id}
              className="seg-btn"
              aria-pressed={lang === item.id}
              onClick={() => setLang(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div
        id="preview-stage"
        dir={entry.dir}
        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass-subtle)] p-5 sm:p-6"
      >
        <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)]">
          {entry.eyebrow}
        </p>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
          {entry.title}
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {entry.body}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {entry.badges.map((badge) => (
            <span key={badge} className="pill pill-teal">
              {badge}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-[var(--text-muted)]">
        Showcase illustration only — cryptographic key custody, SQLCipher vault storage, and offline
        Ed25519 / W3C VC 2.0 verification execute exclusively inside the native local-first Folium
        application (never in browser storage).
      </p>
    </section>
  );
}
