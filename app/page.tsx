import ProofShowcase from '@/components/ProofShowcase';
import {
  OPEN_STANDARDS,
  PRODUCT_PILLARS,
  PROOF_TIERS,
  SITE_CONFIG,
} from '@/lib/site-config';

export default function HomePage() {
  return (
    <div id="top" className="mx-auto max-w-6xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
      {/* Hero */}
      <section aria-labelledby="hero-title" className="space-y-6">
        <div className="flex flex-wrap gap-2.5">
          <span className="pill pill-teal">100% OFFLINE VERIFIABLE · ED25519</span>
          <span className="pill pill-platinum">W3C VC 2.0 · OPENBADGES 3.0 · MEMKERNEL U &gt; T &gt; A</span>
          <span className="pill pill-peer">INDIA 22 LANGUAGES + GLOBAL</span>
        </div>

        <h1
          id="hero-title"
          className="max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
        >
          Global ID &amp; Genuine Portfolio —{' '}
          <span className="text-[var(--accent)]">built on verified proof, not claims.</span>
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          Carry a single local-first Global ID anchored to cryptographically signed degrees, work
          artifacts, employer credentials, and Godha championship medals. Share minimal
          selective-disclosure QR proofs privately — and let enterprises verify portfolios offline
          in milliseconds.
        </p>

        <div className="flex flex-wrap items-center gap-3.5 pt-1">
          <a href="#standards" className="btn-primary">
            Native Local-First App · macOS, Windows, Linux, iOS &amp; Android
          </a>
          <a href="#proof-showcase" className="btn-secondary">
            Explore Proof Honesty &amp; Enterprise Desk →
          </a>
        </div>
      </section>

      {/* Core Product Pillars */}
      <section
        id="pillars"
        aria-label="Core Product Pillars"
        className="grid gap-5 md:grid-cols-3"
      >
        {PRODUCT_PILLARS.map((pillar) => {
          const cardTone =
            pillar.tone === 'teal'
              ? 'glass-card-teal'
              : pillar.tone === 'peer'
                ? 'glass-card-peer'
                : 'glass-card-platinum';
          const eyebrowTone =
            pillar.tone === 'teal'
              ? 'text-[var(--accent)]'
              : pillar.tone === 'peer'
                ? 'text-[var(--peer)]'
                : 'text-[var(--platinum)]';

          return (
            <article key={pillar.id} className={`glass-card ${cardTone} flex flex-col gap-3 p-6`}>
              <p className={`font-mono text-xs font-semibold tracking-wider ${eyebrowTone}`}>
                {pillar.eyebrow}
              </p>
              <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                {pillar.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{pillar.body}</p>
            </article>
          );
        })}
      </section>

      {/* Three-Tier Proof Honesty Law */}
      <section aria-label="Cryptographic Proof Honesty Tiers" className="glass-card p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)]">
              CRYPTOGRAPHIC PROOF HONESTY LAW
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Every claim is labeled by its mathematical provenance
            </h2>
          </div>
          <span className="pill pill-draft">ZERO VANITY COUNTERS · ZERO OPAQUE AI SCORES</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {PROOF_TIERS.map((item) => (
            <div key={item.tier} className={`rounded-xl border p-4 ${item.style}`}>
              <span className="font-mono text-[11px] font-bold tracking-wider text-[var(--text-primary)]">
                {item.badge}
              </span>
              <h3 className="mt-1.5 text-base font-bold text-[var(--text-primary)]">{item.tier}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Multilingual & Workspace Mode Showcase */}
      <ProofShowcase />

      {/* Open Standards & Native Ecosystem Architecture */}
      <section
        id="standards"
        aria-label="Open Cryptographic Standards and Native App Architecture"
        className="glass-card glass-card-platinum flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center"
      >
        <div className="max-w-2xl space-y-2.5">
          <span className="pill pill-teal">[T] VERIFIED OPEN STANDARDS</span>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Local-First Native Architecture · Zero Browser Key Custody
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Built for macOS, Windows, Linux, iOS, and Android (
            <code className="font-mono text-[var(--accent)]">{SITE_CONFIG.applicationId}</code>,
            Ubuntu Snap <code className="font-mono text-[var(--accent)]">{SITE_CONFIG.snapName}</code>
            ) with AES-256 SQLCipher encrypted storage, offline Indic OCR, and MemKernel{' '}
            <code className="font-mono text-[var(--accent)]">U &gt; T &gt; A</code> policy
            isolation. Official signed releases publish exclusively through verified foundation
            channels.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
          {OPEN_STANDARDS.map((item) => {
            const pillClass =
              item.tone === 'teal'
                ? 'pill-teal'
                : item.tone === 'peer'
                  ? 'pill-peer'
                  : 'pill-platinum';
            return (
              <span key={item.label} className={`pill ${pillClass}`}>
                {item.label}
              </span>
            );
          })}
        </div>
      </section>
    </div>
  );
}
