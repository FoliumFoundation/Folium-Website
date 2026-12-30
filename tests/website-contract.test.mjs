// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 FoliumFoundation / InnvtFoundation contributors.

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const read = (rel) => fs.readFileSync(path.join(rootDir, rel), "utf8");

const pkg = JSON.parse(read("package.json"));
const nextConfig = read("next.config.ts");
const healthRoute = read("app/api/health/route.ts");
const dockerfile = read("Dockerfile");
const dockerignore = read(".dockerignore");
const css = read("app/globals.css");
const layoutTsx = read("app/layout.tsx");
const pageTsx = read("app/page.tsx");
const headerTsx = read("components/SiteHeader.tsx");
const footerTsx = read("components/SiteFooter.tsx");
const showcaseTsx = read("components/ProofShowcase.tsx");
const themeToggleTsx = read("components/ThemeToggle.tsx");
const siteConfigTs = read("lib/site-config.ts");
const svg = read("public/brand/folium-logo.svg");
const license = read("LICENSE");
const security = read("SECURITY.md");
const codeowners = read(".github/CODEOWNERS");
const gitignore = read(".gitignore");

test("Step 12 Next.js 16.5.3 standalone, OWASP security headers, /api/health, and non-root Dockerfile contract", () => {
  assert.equal(pkg.dependencies.next, "16.5.3");
  assert.equal(pkg.dependencies.react, "19.2.4");
  assert.equal(pkg.dependencies["react-dom"], "19.2.4");
  assert.equal(pkg.devDependencies["eslint-config-next"], "16.5.3");
  assert.match(pkg.devDependencies.tailwindcss, /^\^?4\./);
  assert.match(pkg.scripts.build, /next build --webpack/);

  assert.match(nextConfig, /output:\s*'standalone'/);
  assert.match(nextConfig, /poweredByHeader:\s*false/);
  assert.match(nextConfig, /Content-Security-Policy/);
  assert.match(nextConfig, /Strict-Transport-Security/);
  assert.match(nextConfig, /X-Frame-Options/);
  assert.match(nextConfig, /X-Content-Type-Options/);
  assert.match(nextConfig, /Referrer-Policy/);
  assert.match(nextConfig, /Permissions-Policy/);

  assert.match(healthRoute, /ok:\s*true/);
  assert.match(healthRoute, /service:\s*'folium-website'/);
  assert.match(healthRoute, /'Cache-Control':\s*'no-store'/);

  assert.match(dockerfile, /FROM node:22-alpine AS base/);
  assert.match(dockerfile, /--gid 1001/);
  assert.match(dockerfile, /--uid 1001/);
  assert.match(dockerfile, /USER nextjs/);
  assert.match(dockerfile, /HEALTHCHECK[\s\S]*http:\/\/127\.0\.0\.1:3000\/api\/health/);
  assert.match(dockerignore, /node_modules/);
  assert.match(dockerignore, /\.next/);
});

test("W01 Website locks Sovereign Verified Teal & Cryptographic Platinum WCAG AA/AAA tokens", () => {
  assert.match(css, /@import\s+'tailwindcss';/);

  // Dark Mode (Deep Obsidian-Teal)
  assert.match(css, /--canvas:\s*#070E0E/i);
  assert.match(css, /--accent:\s*#2DD4BF/i);
  assert.match(css, /--accent-hover:\s*#5EEAD4/i);
  assert.match(css, /--on-accent:\s*#041A18/i);
  assert.match(css, /--platinum:\s*#94A3B8/i);

  // Light Mode (Pure Ledger White)
  assert.match(css, /--canvas:\s*#F8FAFA/i);
  assert.match(css, /--accent:\s*#0F766E/i);
  assert.match(css, /--accent-hover:\s*#115E59/i);
  assert.match(css, /--on-accent:\s*#FFFFFF/i);
  assert.match(css, /--platinum:\s*#334155/i);

  // Spatial Glassmorphism v3 & Accessibility rules
  assert.match(css, /backdrop-filter:\s*blur\(24px\)/);
  assert.match(css, /prefers-reduced-transparency:\s*reduce/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test("W01 Website is strictly Showcase-Only with semantic landmarks, zero-raster SVG logo, standards, and zero fake downloads", () => {
  assert.match(headerTsx, /<header\b/);
  assert.match(layoutTsx, /<main\b/);
  assert.match(footerTsx, /<footer\b/);
  assert.match(headerTsx, /folium-logo-slot/);
  assert.match(headerTsx, /\/brand\/folium-logo\.svg/);
  assert.match(pageTsx, /built on verified proof, not claims\./);
  assert.match(siteConfigTs, /com\.folium\.app/);
  assert.match(siteConfigTs, /W3C VC 2\.0/);
  assert.match(siteConfigTs, /OpenBadges 3\.0/);
  assert.match(siteConfigTs, /DigiLocker Bridge/);
  assert.match(siteConfigTs, /Godha Proofs/);
  assert.match(themeToggleTsx, /Toggle Dark and Light Theme/);

  assert.match(svg, /viewBox="0 0 1024 1024"/);
  assert.doesNotMatch(svg, /<image\b/i);

  // Zero fake binary downloads, zero external CDN links, zero embedded wallet/SQLCipher/FFI runtime
  const allUi = [layoutTsx, pageTsx, headerTsx, footerTsx, showcaseTsx, themeToggleTsx, siteConfigTs].join("\n");
  assert.doesNotMatch(allUi, /href="[^"]*\.(dmg|pkg|exe|msi|msix|apk|ipa|snap|AppImage)"/i);
  assert.doesNotMatch(allUi, /<script[^>]+src="https?:\/\//i);
  assert.doesNotMatch(allUi, /<link[^>]+href="https?:\/\//i);
  assert.doesNotMatch(allUi, /libava_mobile_ffi|e_sqlcipher|IndexedDB|crypto\.subtle\.generateKey/i);
});

test("W01 Website supports interactive Portfolio/Enterprise modes, EN/HI/ML/UR(RTL), governance files, and zero legacy hits", () => {
  for (const mode of ["portfolio", "enterprise"]) {
    assert.match(siteConfigTs, new RegExp(`id:\\s*'${mode}'`));
    assert.match(siteConfigTs, new RegExp(`\\b${mode}:`));
  }
  for (const lang of ["en", "hi", "ml", "ur"]) {
    assert.match(siteConfigTs, new RegExp(`id:\\s*'${lang}'`));
    assert.match(siteConfigTs, new RegExp(`\\b${lang}:`));
  }
  assert.match(siteConfigTs, /dir:\s*'rtl'/);
  assert.match(showcaseTsx, /dir=\{entry\.dir\}/);

  assert.match(license, /Apache License/);
  assert.match(license, /FoliumFoundation/);
  assert.match(security, /NSA CNSA 2\.0/);
  assert.match(codeowners, /\*\s+@jirankurian/);
  assert.doesNotMatch(codeowners, /A0018/i);
  assert.match(gitignore, /libava_mobile_ffi/);
  assert.match(gitignore, /\.next\//);

  const bannedA = String.fromCharCode(106, 111, 118, 105, 116, 104);
  const bannedB = String.fromCharCode(97, 110, 107, 97, 116, 104, 97, 116, 116, 117);
  for (const [name, content] of [
    ["package.json", JSON.stringify(pkg)],
    ["next.config.ts", nextConfig],
    ["app/globals.css", css],
    ["app/layout.tsx", layoutTsx],
    ["app/page.tsx", pageTsx],
    ["components/ProofShowcase.tsx", showcaseTsx],
    ["lib/site-config.ts", siteConfigTs],
    ["public/brand/folium-logo.svg", svg],
  ]) {
    const low = content.toLowerCase();
    assert.equal(low.includes(bannedA), false, `${name} must not contain retired legacy identifier`);
    assert.equal(low.includes(bannedB), false, `${name} must not contain pre-rename identifier`);
  }
});
