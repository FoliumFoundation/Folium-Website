export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://folium.innvt.in').replace(/\/+$/, '');

export const IS_PREVIEW_HOST =
  SITE_URL.includes('dev.') || SITE_URL.includes('stage.') || SITE_URL.includes('localhost');

export const SITE_CONFIG = {
  name: 'Folium',
  tagline: 'Global ID & Genuine Portfolio — built on verified proof, not claims.',
  shortSub: 'Global ID · Genuine Portfolio',
  applicationId: 'com.folium.app',
  snapName: 'folium',
  foundation: 'FoliumFoundation',
  ecosystem: 'Innvt',
  description:
    'Global ID & Genuine Portfolio — built on verified proof, not claims. Local-first cryptographic Global ID, W3C VC 2.0, OpenBadges 3.0, DigiLocker Bridge, Godha Proofs, and MemKernel U > T > A.',
} as const;

export type ShowcaseMode = 'portfolio' | 'enterprise';
export type ShowcaseLanguage = 'en' | 'hi' | 'ml' | 'ur';

export interface ShowcaseEntry {
  readonly dir: 'ltr' | 'rtl';
  readonly eyebrow: string;
  readonly title: string;
  readonly body: string;
  readonly badges: readonly string[];
}

export const SHOWCASE_MODES: readonly { id: ShowcaseMode; label: string }[] = [
  { id: 'portfolio', label: 'Genuine Portfolio [T / Peer / A]' },
  { id: 'enterprise', label: 'Enterprise Batch Audit' },
];

export const SHOWCASE_LANGUAGES: readonly { id: ShowcaseLanguage; label: string }[] = [
  { id: 'en', label: 'EN' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'ml', label: 'മലയാളം' },
  { id: 'ur', label: 'اردو (RTL)' },
];

export const SHOWCASE_PREVIEWS: Record<ShowcaseMode, Record<ShowcaseLanguage, ShowcaseEntry>> = {
  portfolio: {
    en: {
      dir: 'ltr',
      eyebrow: 'VERIFIED ISSUER [T] · MINIMAL SELECTIVE DISCLOSURE [U]',
      title: 'B.Tech Computer Science & Engineering · IIT Madras Registrar',
      body: 'Ed25519 signature PASS · SHA-256 PDF anchor matched · Sensitive Aadhaar, PAN, DOB & raw semester marks excluded by default [U]. Self-declared [A] drafts stay dashed and never receive verified seals.',
      badges: ['[T] W3C VC 2.0', '[U] Zero-Excess QR', '[A] Drafts Separated'],
    },
    hi: {
      dir: 'ltr',
      eyebrow: 'सत्यापित जारीकर्ता [T] · न्यूनतम चयनात्मक प्रकटीकरण [U]',
      title: 'बी.टेक कंप्यूटर साइंस · आईआईटी मद्रास रजिस्ट्रार',
      body: 'Ed25519 हस्ताक्षर सत्यापित · SHA-256 दस्तावेज़ हैश मिलान · आधार, पैन और व्यक्तिगत विवरण डिफ़ॉल्ट रूप से सुरक्षित [U]।',
      badges: ['[T] W3C VC 2.0', '[U] सुरक्षित साझाकरण', '22 भारतीय भाषाएँ'],
    },
    ml: {
      dir: 'ltr',
      eyebrow: 'സ്ഥിരീകരിച്ച പ്രമാണം [T] · കുറഞ്ഞ വെളിപ്പെടുത്തൽ [U]',
      title: 'ബി.ടെക് കമ്പ്യൂട്ടർ സയൻസ് · ഐഐടി മദ്രാസ് രജിസ്ട്രാർ',
      body: 'Ed25519 ഒപ്പ് ഓഫ്‌ലൈൻ സ്ഥിരീകരിച്ചു · ഗോദ കായിക നേട്ടങ്ങളും W3C VC 2.0 പ്രമാണങ്ങളും സുരക്ഷിതം.',
      badges: ['[T] W3C VC 2.0', 'ഗോദ പ്രൂഫ്', '[U] സ്വകാര്യത'],
    },
    ur: {
      dir: 'rtl',
      eyebrow: 'تصدیق شدہ سند [T] · کم از کم انتخابی انکشاف [U]',
      title: 'بی ٹیک کمپیوٹر سائنس · آئی آئی ٹی مدراس رجسٹرار',
      body: 'Ed25519 دستخط آف لائن تصدیق شدہ · اصل شناختی نمبر اور ذاتی تفصیلات محفوظ [U] · ذاتی مسودے [A] الگ دکھائے جاتے ہیں۔',
      badges: ['[T] W3C VC 2.0', '[U] کم از کم انکشاف', 'RTL اردو'],
    },
  },
  enterprise: {
    en: {
      dir: 'ltr',
      eyebrow: 'ENTERPRISE HIRING DESK · OFFLINE BATCH AUDIT',
      title: '45 Candidate Bundles Audited Locally in 182 ms · Zero Raw Govt IDs Stored',
      body: '38 Clean [T] Pass · 5 Mixed [T] + Self-Declared [A] Flagged · 2 Tampered/Revoked Quarantined via W3C Bitstring Status List · 0 Opaque AI Trust Scores.',
      badges: ['Dual-Key did:web', 'W3C Bitstring v1.0', 'DPDP Act 2023'],
    },
    hi: {
      dir: 'ltr',
      eyebrow: 'एंटरप्राइज़ सत्यापन डेस्क · ऑफ़लाइन बैच ऑडिट',
      title: '45 उम्मीदवारों के प्रमाण 182 ms में सत्यापित · कोई कच्चा सरकारी ID संग्रहीत नहीं',
      body: 'Ed25519 हस्ताक्षर और बिटस्ट्रिंग निरस्तीकरण जांच 100% स्थानीय रूप से पूरी हुई।',
      badges: ['ऑफ़लाइन बैच ऑडिट', 'W3C Bitstring', '0 कच्चा PII'],
    },
    ml: {
      dir: 'ltr',
      eyebrow: 'എന്റർപ്രൈസ് പരിശോധന ഡെസ്ക് · ഓഫ്‌ലൈൻ ബാച്ച് ഓഡിറ്റ്',
      title: '45 ഉദ്യോഗാർത്ഥികളുടെ പ്രമാണങ്ങൾ 182 ms-ൽ ഓഫ്‌ലൈൻ പരിശോധിച്ചു',
      body: 'കൃത്രിമം കാണിച്ച രേഖകൾ ഉടനടി തിരിച്ചറിഞ്ഞു · സ്വകാര്യ തിരിച്ചറിയൽ രേഖകൾ ശേഖരിക്കാതെ തന്നെ.',
      badges: ['ഓഫ്‌ലൈൻ പരിശോധന', 'W3C VC 2.0', 'DPDP സുരക്ഷ'],
    },
    ur: {
      dir: 'rtl',
      eyebrow: 'انٹرپرائز تصدیقی ڈیسک · آف لائن بیچ آڈٹ',
      title: '45 امیدواروں کے اسناد 182 ملی سیکنڈ میں آف لائن تصدیق شدہ',
      body: 'جعلی یا تبدیل شدہ اسناد فوری طور پر علیحدہ کی گئیں · صفر سرکاری شناختی نمبر محفوظ کیے گئے۔',
      badges: ['آف لائن بیچ آڈٹ', 'W3C Bitstring', 'صفر خام PII'],
    },
  },
};

export interface PillarCard {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly body: string;
  readonly tone: 'teal' | 'peer' | 'platinum';
}

export const PRODUCT_PILLARS: readonly PillarCard[] = [
  {
    id: 'global-id',
    eyebrow: 'ANCHOR · SELF-SOVEREIGN ID',
    title: 'Hardware-Backed Global ID',
    body: 'Local Ed25519 did:key custody sealed inside native OS secure storage & AES-256 SQLCipher on your device. Works 100% offline with 24-word recovery & 2-of-3 Shamir shards — zero platform lock-in.',
    tone: 'teal',
  },
  {
    id: 'proof-honesty',
    eyebrow: 'DISCLOSE · ZERO-EXCESS PRIVACY',
    title: 'Multi-Tier Proof Honesty Ledger',
    body: 'Visually and cryptographically separates Verified Issuer Proofs [T], Peer Co-Signed Attestations, and Self-Declared Drafts [A]. Minimal selective-disclosure QR presentations by default.',
    tone: 'peer',
  },
  {
    id: 'enterprise-desk',
    eyebrow: 'VERIFY · ENTERPRISE & SOCIAL',
    title: 'Instant Batch Verification Desk',
    body: 'Universities, sports federations & employers issue dual-key W3C VC 2.0 credentials and audit candidate proof bundles offline in milliseconds with privacy-preserving W3C Bitstring revocation.',
    tone: 'platinum',
  },
];

export const PROOF_TIERS = [
  {
    tier: 'Tier 1 · Verified Issuer [T]',
    summary: 'Cryptographically signed degrees, employer records, DigiLocker bridges, and Godha dual-key championship/belt credentials.',
    badge: 'VERIFIED SEAL',
    style: 'tier-teal',
  },
  {
    tier: 'Tier 2 · Peer Co-Signed',
    summary: 'Authentic peer attestations, project co-authorship, and SHA-256 anchored work artifacts without vanity counters.',
    badge: 'PEER CO-SIGNED',
    style: 'tier-peer',
  },
  {
    tier: 'Tier 3 · Self-Declared Draft [A]',
    summary: 'Unverified notes and offline local OCR drafts remain visually dashed and can NEVER receive cryptographic trust badges.',
    badge: 'UNVERIFIED DRAFT',
    style: 'tier-draft',
  },
] as const;

export const OPEN_STANDARDS = [
  { label: 'W3C VC 2.0', tone: 'teal' },
  { label: 'OpenBadges 3.0', tone: 'teal' },
  { label: 'DigiLocker Bridge', tone: 'platinum' },
  { label: 'Godha Proofs', tone: 'peer' },
  { label: 'NSA CNSA 2.0 PQC', tone: 'teal' },
  { label: '22 Indic Languages + RTL', tone: 'platinum' },
] as const;
