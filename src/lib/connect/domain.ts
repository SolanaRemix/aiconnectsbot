export const APP_NAME = "GODS CONNECT AI";

export const GENDERS = [
  { id: "woman", label: "Woman" },
  { id: "man", label: "Man" },
  { id: "nonbinary", label: "Non-binary" },
  { id: "other", label: "Another gender" },
] as const;

export const INTENTIONS = [
  { id: "dating", label: "Dating" },
  { id: "friendship", label: "Friendship" },
  { id: "language", label: "Language exchange" },
] as const;

export const GEO_MODES = [
  { id: "anywhere", label: "Anywhere" },
  { id: "country", label: "My country" },
  { id: "city", label: "My city" },
] as const;

export const INTERESTS = [
  "Travel",
  "Cooking",
  "Coffee",
  "Film",
  "Music",
  "Hiking",
  "Reading",
  "Photography",
  "Languages",
  "Fitness",
  "Art",
  "Gaming",
  "Startups",
  "Football",
  "Running",
  "Yoga",
  "Design",
  "Markets",
  "Volunteering",
  "Live music",
  "Cycling",
  "Museums",
  "Writing",
  "Dancing",
  "Beach",
  "Mountains",
  "Pets",
  "Science",
  "Fashion",
] as const;

export const LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "Portuguese",
  "German",
  "Italian",
  "Arabic",
  "Mandarin",
  "Japanese",
  "Korean",
  "Hindi",
  "Russian",
  "Turkish",
  "Dutch",
  "Swedish",
  "Polish",
  "Ukrainian",
  "Vietnamese",
  "Thai",
  "Indonesian",
  "Greek",
  "Hebrew",
  "Romanian",
  "Czech",
  "Hungarian",
  "Finnish",
  "Danish",
  "Norwegian",
  "Swahili",
  "Filipino",
] as const;

export const COUNTRIES = [
  "Argentina",
  "Australia",
  "Austria",
  "Belgium",
  "Brazil",
  "Canada",
  "Chile",
  "China",
  "Colombia",
  "Czechia",
  "Denmark",
  "Egypt",
  "Finland",
  "France",
  "Germany",
  "Ghana",
  "Greece",
  "Hungary",
  "India",
  "Indonesia",
  "Ireland",
  "Israel",
  "Italy",
  "Japan",
  "Jordan",
  "Kenya",
  "Malaysia",
  "Mexico",
  "Morocco",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Philippines",
  "Poland",
  "Portugal",
  "Romania",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sweden",
  "Switzerland",
  "Taiwan",
  "Thailand",
  "Turkey",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Vietnam",
] as const;

export const REPORT_REASONS = [
  { id: "harassment", label: "Harassment" },
  { id: "impersonation", label: "Impersonation" },
  { id: "scam", label: "Scam or financial exploitation" },
  { id: "spam", label: "Spam" },
  { id: "underage", label: "May be under 18" },
  { id: "nonconsensual", label: "Non-consensual content" },
  { id: "other", label: "Something else" },
] as const;

export type GenderId = (typeof GENDERS)[number]["id"];
export type IntentionId = (typeof INTENTIONS)[number]["id"];
export type GeoMode = (typeof GEO_MODES)[number]["id"];
export type Role = "owner" | "super_admin" | "moderator" | "support" | "analyst";
export type Action =
  | "view_metrics"
  | "view_users"
  | "view_user_email"
  | "moderate"
  | "suspend_user"
  | "view_payments"
  | "edit_plans"
  | "edit_business"
  | "grant_entitlement"
  | "refund"
  | "view_support"
  | "reply_support"
  | "view_audit"
  | "manage_roles"
  | "ai_settings"
  | "view_referrals"
  | "manage_growth";

const PERMISSIONS: Record<Role, readonly Action[]> = {
  owner: [
    "view_metrics",
    "view_users",
    "view_user_email",
    "moderate",
    "suspend_user",
    "view_payments",
    "edit_plans",
    "edit_business",
    "grant_entitlement",
    "refund",
    "view_support",
    "reply_support",
    "view_audit",
    "manage_roles",
    "ai_settings",
    "view_referrals",
    "manage_growth",
  ],
  super_admin: [
    "view_metrics",
    "view_users",
    "view_user_email",
    "moderate",
    "suspend_user",
    "view_payments",
    "edit_plans",
    "edit_business",
    "grant_entitlement",
    "refund",
    "view_support",
    "reply_support",
    "view_audit",
    "manage_roles",
    "ai_settings",
    "view_referrals",
    "manage_growth",
  ],
  moderator: ["view_metrics", "view_users", "moderate", "suspend_user", "view_referrals"],
  support: ["view_users", "view_user_email", "view_support", "reply_support"],
  analyst: ["view_metrics", "view_referrals"],
};

export function can(role: string | null | undefined, action: Action): boolean {
  if (!role || !(role in PERMISSIONS)) return false;
  return PERMISSIONS[role as Role].includes(action);
}

export type Candidate = {
  userId: string;
  interests: string[];
  languages: string[];
  intentions: string[];
  country: string;
  city: string;
  gender: string;
  lookingFor: string[];
  age: number;
  isPractice: boolean;
  boosted: boolean;
};

export type Seeker = {
  interests: string[];
  languages: string[];
  intentions: string[];
  country: string;
  city: string;
  gender: string;
  lookingFor: string[];
  geoMode: GeoMode;
  ageMin: number;
  ageMax: number;
  requireSharedLanguage: boolean;
};

export function isEligible(seeker: Seeker, candidate: Candidate): boolean {
  if (candidate.age < 18 || candidate.age > 120) return false;
  if (candidate.age < seeker.ageMin || candidate.age > seeker.ageMax) return false;
  if (!seeker.lookingFor.includes(candidate.gender)) return false;
  if (!candidate.lookingFor.includes(seeker.gender)) return false;
  if (seeker.intentions.length > 0 && candidate.intentions.length > 0) {
    const overlap = seeker.intentions.some((item) => candidate.intentions.includes(item));
    if (!overlap) return false;
  }
  if (seeker.geoMode === "country" && seeker.country && candidate.country !== seeker.country) {
    return false;
  }
  if (
    seeker.geoMode === "city" &&
    seeker.city &&
    candidate.city.toLowerCase() !== seeker.city.toLowerCase()
  ) {
    return false;
  }
  if (seeker.requireSharedLanguage) {
    const shared = seeker.languages.some((language) => candidate.languages.includes(language));
    if (!shared) return false;
  }
  return true;
}

export function scoreCandidate(seeker: Seeker, candidate: Candidate): number {
  const sharedInterests = seeker.interests.filter((item) => candidate.interests.includes(item)).length;
  const sharedLanguages = seeker.languages.filter((item) => candidate.languages.includes(item)).length;
  const sharedIntentions = seeker.intentions.filter((item) => candidate.intentions.includes(item)).length;
  let score = sharedInterests * 3 + sharedLanguages * 2 + sharedIntentions * 2;
  if (seeker.country && candidate.country === seeker.country) score += 2;
  if (seeker.city && candidate.city.toLowerCase() === seeker.city.toLowerCase()) score += 2;
  if (candidate.boosted) score += 4;
  if (candidate.isPractice) score -= 3;
  return score;
}

export function rankCandidates(seeker: Seeker, candidates: Candidate[]): Candidate[] {
  return candidates
    .filter((candidate) => isEligible(seeker, candidate))
    .sort((a, b) => {
      const delta = scoreCandidate(seeker, b) - scoreCandidate(seeker, a);
      if (delta !== 0) return delta;
      return a.userId < b.userId ? -1 : a.userId > b.userId ? 1 : 0;
    });
}

export function shared(left: string[], right: string[]): string[] {
  return left.filter((item) => right.includes(item));
}

export function ageFromDob(dob: string, today = new Date()): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const born = new Date(Date.UTC(year, month - 1, day));
  if (
    born.getUTCFullYear() !== year ||
    born.getUTCMonth() !== month - 1 ||
    born.getUTCDate() !== day
  ) {
    return null;
  }
  const now = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  let age = now.getUTCFullYear() - year;
  const monthDelta = now.getUTCMonth() - (month - 1);
  if (monthDelta < 0 || (monthDelta === 0 && now.getUTCDate() < day)) age -= 1;
  return age;
}

export function pairKey(a: string, b: string): [string, string] | null {
  if (!a || !b || a === b) return null;
  return a < b ? [a, b] : [b, a];
}

const REVIEW_PATTERNS: { reason: string; pattern: RegExp }[] = [
  { reason: "link", pattern: /https?:\/\//i },
  { reason: "off-platform contact or payment", pattern: /\b(t\.me|telegram\.me|whatsapp|cash\s*app|venmo|paypal|wire\s+transfer|crypto)\b/i },
  { reason: "possible minor reference", pattern: /\b(underage|under\sage|jailbait|preteen)\b/i },
  { reason: "long number", pattern: /\b\d{7,}\b/ },
];

export function reviewReasons(text: string): string[] {
  return REVIEW_PATTERNS.filter((item) => item.pattern.test(text)).map((item) => item.reason);
}

const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,30}$/u;

export function validateDisplayName(name: string): string | null {
  const trimmed = name.trim().replace(/\s+/g, " ");
  if (!NAME_PATTERN.test(trimmed)) return "Use 2–31 letters. You can include spaces, apostrophes, and hyphens.";
  if (reviewReasons(trimmed).length) return "That name needs a different wording.";
  return null;
}

export function validateDob(dob: string, today = new Date()): string | null {
  const age = ageFromDob(dob, today);
  if (age === null) return "Enter a real date of birth.";
  if (age < 18) return "GODS CONNECT is for adults 18 and older.";
  if (age > 100) return "Check the date of birth.";
  return null;
}

export function memberOf<T extends string>(value: string, allowed: readonly T[]): value is T {
  return (allowed as readonly string[]).includes(value);
}

export function formatMoney(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}

export function labelFor(list: readonly { id: string; label: string }[], id: string): string {
  return list.find((item) => item.id === id)?.label ?? id;
}

export function portraitDataUrl(label: string, hue: number): string {
  const mark = label.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "GC";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="hsl(${hue} 78% 52%)"/><stop offset="100%" stop-color="hsl(${(hue + 46) % 360} 62% 28%)"/></linearGradient></defs><rect width="400" height="520" fill="#101629"/><rect x="24" y="24" width="352" height="472" rx="36" fill="url(#g)"/><circle cx="200" cy="188" r="58" fill="none" stroke="rgba(245,247,255,.85)" stroke-width="3"/><path d="M96 392c18-72 62-104 104-104s86 32 104 104" fill="none" stroke="rgba(245,247,255,.85)" stroke-width="3"/><text x="200" y="204" text-anchor="middle" font-family="sans-serif" font-size="40" fill="#F5F7FF">${mark}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export type PracticeSeed = {
  userId: string;
  displayName: string;
  dateOfBirth: string;
  gender: GenderId;
  city: string;
  country: string;
  bio: string;
  intentions: IntentionId[];
  languages: string[];
  interests: string[];
  hue: number;
};

export const PRACTICE_PROFILES: PracticeSeed[] = [
  {
    userId: "practice-mara",
    displayName: "Mara Ellison",
    dateOfBirth: "1997-04-12",
    gender: "woman",
    city: "Lisbon",
    country: "Portugal",
    bio: "Practice profile for trying the deck. Not a real member. I would talk about food, film, and learning Portuguese.",
    intentions: ["dating", "language"],
    languages: ["English", "Portuguese"],
    interests: ["Travel", "Cooking", "Film", "Languages"],
    hue: 190,
  },
  {
    userId: "practice-kenji",
    displayName: "Kenji Sato",
    dateOfBirth: "1995-06-02",
    gender: "man",
    city: "Osaka",
    country: "Japan",
    bio: "Practice profile for trying the deck. Not a real member. Design, coffee, and slow weekend rides would be the real topics.",
    intentions: ["friendship", "language"],
    languages: ["Japanese", "English"],
    interests: ["Design", "Coffee", "Cycling", "Art"],
    hue: 262,
  },
  {
    userId: "practice-amira",
    displayName: "Amira Haddad",
    dateOfBirth: "1999-01-20",
    gender: "woman",
    city: "Amman",
    country: "Jordan",
    bio: "Practice profile for trying the deck. Not a real member. Poetry, hiking, and long conversations would be the point.",
    intentions: ["dating"],
    languages: ["Arabic", "English", "French"],
    interests: ["Hiking", "Writing", "Travel", "Museums"],
    hue: 18,
  },
  {
    userId: "practice-luca",
    displayName: "Luca Bianchi",
    dateOfBirth: "1992-09-15",
    gender: "man",
    city: "Milan",
    country: "Italy",
    bio: "Practice profile for trying the deck. Not a real member. Cooking, football, and live music are the stand-ins.",
    intentions: ["friendship"],
    languages: ["Italian", "English"],
    interests: ["Cooking", "Football", "Live music", "Travel"],
    hue: 140,
  },
  {
    userId: "practice-sofia",
    displayName: "Sofia Nguyen",
    dateOfBirth: "2000-03-08",
    gender: "woman",
    city: "Melbourne",
    country: "Australia",
    bio: "Practice profile for trying the deck. Not a real member. Language exchange, markets, and photography would be the offer.",
    intentions: ["language", "friendship"],
    languages: ["Vietnamese", "English"],
    interests: ["Languages", "Markets", "Photography", "Coffee"],
    hue: 320,
  },
  {
    userId: "practice-jonah",
    displayName: "Jonah Adeyemi",
    dateOfBirth: "1996-11-11",
    gender: "man",
    city: "Accra",
    country: "Ghana",
    bio: "Practice profile for trying the deck. Not a real member. Music, running, and early-stage ideas would be the conversation.",
    intentions: ["dating", "friendship"],
    languages: ["English"],
    interests: ["Music", "Running", "Startups", "Travel"],
    hue: 42,
  },
  {
    userId: "practice-noor",
    displayName: "Noor Rahman",
    dateOfBirth: "1998-07-19",
    gender: "nonbinary",
    city: "Berlin",
    country: "Germany",
    bio: "Practice profile for trying the deck. Not a real member. Museums, writing, and friendship across cities would be the draw.",
    intentions: ["friendship", "language"],
    languages: ["English", "German"],
    interests: ["Museums", "Writing", "Art", "Languages"],
    hue: 210,
  },
];

export type PublicPlan = {
  id: string;
  name: string;
  priceCents: number;
  currency: string;
  starsAmount: number;
  dailyLikes: number;
  bonusLikes: number;
  aiMonthlyAllowance: number;
  durationDays: number | null;
  kind: string;
  perks: string[];
};

export type PublicSite = {
  legalName: string;
  supportEmail: string;
  address: string;
  botUsername: string;
  publicAppUrl: string;
  plans: PublicPlan[];
  integrations: { telegram: boolean; ai: boolean };
  legalReviewRequired: true;
};

export type Photo = { id: string; dataUrl: string };

export type SelfProfile = {
  userId: string;
  displayName: string;
  dateOfBirth: string | null;
  age: number | null;
  gender: string;
  bio: string;
  country: string;
  city: string;
  showCity: boolean;
  intentions: string[];
  languages: string[];
  interests: string[];
  lookingFor: string[];
  geoMode: GeoMode;
  ageMin: number;
  ageMax: number;
  requireSharedLanguage: boolean;
  discoveryPaused: boolean;
  profileHidden: boolean;
  browsePrivately: boolean;
  status: string;
  moderationStatus: string;
  moderationNote: string;
  isPractice: boolean;
  adultConfirmed: boolean;
  policiesAccepted: boolean;
  photos: Photo[];
  discoveryReminders: boolean;
};

export type PublicCard = {
  userId: string;
  displayName: string;
  age: number;
  gender: string;
  bio: string;
  country: string;
  city: string | null;
  intentions: string[];
  languages: string[];
  interests: string[];
  sharedInterests: string[];
  sharedLanguages: string[];
  photos: string[];
  isPractice: boolean;
  boosted: boolean;
};

export type AppSnapshot = {
  profile: SelfProfile | null;
  tier: "free" | "premium" | "vip";
  planName: string;
  likesRemaining: number;
  likesLimit: number;
  bonusLikes: number;
  aiRemaining: number | null;
  unreadNotifications: number;
  unreadMessages: number;
  adminRole: string | null;
  referralCode: string | null;
  telegram: { linked: boolean; label: string | null };
  integrations: { telegram: boolean; ai: boolean };
  boostUntil: string | null;
  canClaimOwner: boolean;
  emailVerified: boolean;
  emailVerificationRequired: boolean;
};

export type ProfileInput = {
  displayName?: string;
  dateOfBirth?: string;
  gender?: string;
  lookingFor?: string[];
  country?: string;
  city?: string;
  bio?: string;
  interests?: string[];
  languages?: string[];
  intentions?: string[];
  geoMode?: GeoMode;
  ageMin?: number;
  ageMax?: number;
  requireSharedLanguage?: boolean;
  showCity?: boolean;
  discoveryPaused?: boolean;
  profileHidden?: boolean;
  browsePrivately?: boolean;
  adultConfirmed?: boolean;
  acceptPolicies?: boolean;
  discoveryReminders?: boolean;
};

export type Result<T> = { ok: true; data: T } | { ok: false; error: string };

export function operatorLabel(name: string): string {
  const trimmed = name.trim();
  return trimmed || "the operator (legal entity not yet provided)";
}
