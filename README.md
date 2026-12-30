# Folium Showcase Website (`folium-website`)

Official **Showcase-Only** Next.js `16.5.3` App Router (`output: 'standalone'`) landing website for **Folium** (*Global ID & Genuine Portfolio — built on verified proof, not claims.*).

- **Locked Product Identity:** `Folium` · Bundle/Package ID `com.folium.app` · Ubuntu Snap `folium`
- **Design System:** Sovereign Verified Teal & Cryptographic Platinum Glassmorphism (Dark `#070E0E` / `#2DD4BF` + Light `#F8FAFA` / `#0F766E`, WCAG 2.1 AA/AAA)
- **Strict Showcase-Only Boundary:** Presents Folium's cryptographic trust model (W3C VC 2.0, OpenBadges 3.0, DigiLocker Bridge, Godha Proofs, MemKernel `U > T > A`) and multilingual showcase (`EN`, `हिन्दी`, `മലയാളം`, `اردو` RTL). Never embeds key custody, SQLCipher vaults, or native application runtime in the browser, and never links unverified binary downloads.
- **License & Security:** Apache-2.0 (`LICENSE`) · NSA CNSA 2.0 Post-Quantum Security Policy (`SECURITY.md`)

## Commands

```bash
npm ci
npm run type-check
npm run lint
npm test
npm run build        # NEXT_TELEMETRY_DISABLED=1 next build --webpack
npm run start        # node .next/standalone/server.js
npm run docker:build # Multi-stage non-root node:22-alpine (UID 1001, /api/health)
```

## Health Endpoint

- `GET /api/health` → HTTP `200` JSON (`{ ok: true, service: "folium-website", ... }`, `Cache-Control: no-store`).
