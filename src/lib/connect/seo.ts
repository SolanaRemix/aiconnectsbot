import { BRAND_NAME, BRAND_TAGLINE } from "./brand.ts";
import { EXPECTED_PUBLIC_URL } from "./telegram-bot.ts";

export type GuideSection = { heading: string; paragraphs: string[] };

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  h1?: string;
  lede?: string;
  sections?: GuideSection[];
  links?: { to: string; label: string }[];
};

const brand = `${BRAND_NAME} — ${BRAND_TAGLINE}`;

export const SEO_PAGES: SeoPage[] = [
  {
    path: "/",
    title: `${brand} Adults worldwide.`,
    description: "Meet adults for dating, friendship, and language exchange. A match exists only when both people like each other. AI drafts stay unsent until you approve them.",
  },
  {
    path: "/international-dating",
    title: "International dating for adults — GODS CONNECT AI",
    description: "How adults use one profile to meet people in other countries for dating, without a fake compatibility score or a promised relationship.",
    h1: "International dating, without a scripted match.",
    lede: "Distance is a preference, not a personality test. You choose who you want to meet, and nothing becomes a match until both people like each other.",
    sections: [
      { heading: "What you actually control", paragraphs: ["Set the country or city you are open to, the ages you want to see, and whether you are here for dating, friendship, or language exchange. The other person's preferences have to include you as well.", "There is no hidden compatibility percentage. Shared interests are listed only when they are the same words both of you chose."] },
      { heading: "Before you travel or meet", paragraphs: ["Use the safety guide before a first meeting. A profile is not a background check, and a membership does not mean the other person has been verified.", "Keep the conversation in the app until you decide otherwise. The product will not email your matches for you."] },
    ],
    links: [
      { to: "/safety", label: "Meeting safely" },
      { to: "/meet-worldwide", label: "Meeting people worldwide" },
      { to: "/membership", label: "Membership" },
    ],
  },
  {
    path: "/global-friendships",
    title: "Global friendships — GODS CONNECT AI",
    description: "Find adults who asked for friendship across cities and cultures. Friendship is a stated intention, not a leftover from dating search.",
    h1: "Friendship is a choice on the profile, not a leftover.",
    lede: "People can say they are here for friendship, dating, language exchange, or more than one. Discovery hides people whose intentions do not overlap with yours.",
    sections: [
      { heading: "How a friendship profile is treated", paragraphs: ["If you select friendship, you are shown people who also selected it and who fit the age and gender preferences you both set. You are not scored as more or less friend-like.", "Practice cards in the deck are labeled examples. They do not like you back and they are not counted as members."] },
      { heading: "Conversation stays mutual", paragraphs: ["You can message after a mutual like. Either person can unmatch or block. A block removes the match."] },
    ],
    links: [
      { to: "/shared-interests", label: "Shared interests" },
      { to: "/language-exchange", label: "Language exchange" },
      { to: "/how-it-works", label: "How matching works" },
    ],
  },
  {
    path: "/meet-worldwide",
    title: "Meet people worldwide — GODS CONNECT AI",
    description: "A practical guide to meeting adults in other places: what the profile shows, what stays private, and what the product refuses to promise.",
    h1: "Meeting people worldwide starts with a public profile.",
    lede: "Your city can be shown or hidden. Your date of birth is used to confirm you are an adult and is not printed in full on your card.",
    sections: [
      { heading: "What other people see", paragraphs: ["Display name, age, gender, introduction, languages, interests, intentions, and the photos you add. Country, and city only if you leave that visible.", "They do not see your email, your exact birth date, or who else you liked."] },
      { heading: "What this page is not", paragraphs: ["This is not a ranking of destinations and not a claim that someone is waiting in every city. If few people have published profiles, the deck says so by showing labeled practice cards.", "Search engines are not promised any position for this page."] },
    ],
    links: [
      { to: "/international-dating", label: "International dating" },
      { to: "/safety", label: "Safety and privacy" },
      { to: "/login", label: "Create a profile" },
    ],
  },
  {
    path: "/language-exchange",
    title: "Language exchange for adults — GODS CONNECT AI",
    description: "Practice a language with an adult who also asked for language exchange. Shared-language filtering is a premium preference, not a fluency test.",
    h1: "Language exchange with people who asked for it.",
    lede: "Add the languages you speak. You can require a shared language on paid plans. The app does not grade fluency and does not invent a teacher.",
    sections: [
      { heading: "A useful first conversation", paragraphs: ["Say which language you want to practice and which one you can offer. AI can suggest topics after you ask. Those suggestions stay on your screen until you send them yourself.", "Translation help is a draft. Check it before you rely on it."] },
      { heading: "Boundaries", paragraphs: ["Language exchange is still a social product for adults. Harassment and requests involving anyone under 18 are reportable, and an under-18 report hides that profile until a person reviews it."] },
    ],
    links: [
      { to: "/ai-introductions", label: "AI-assisted introductions" },
      { to: "/global-friendships", label: "Friendships" },
      { to: "/guidelines", label: "Community guidelines" },
    ],
  },
  {
    path: "/ai-introductions",
    title: "AI-assisted introductions — GODS CONNECT AI",
    description: "Optional xAI drafts for introductions, rewrites, and translations. Nothing is sent automatically, and no reply is invented when AI is unavailable.",
    h1: "AI writes a draft. You decide whether to use it.",
    lede: "Introductions, conversation starters, and translations run only after you ask. If the provider is not configured, the screen says so instead of filling in fake text.",
    sections: [
      { heading: "What the draft is allowed to do", paragraphs: ["It can rewrite words you supply or suggest a first message from the interests you both listed. It is not allowed to claim it is you, and it is not allowed to promise a relationship.", "Staff can ask for moderation help. A machine suggestion is not enough, by itself, for a severe ban."] },
      { heading: "What it will not do", paragraphs: ["It does not browse people for you in the background, and it does not message matches while you are away. Monthly use is capped."] },
    ],
    links: [
      { to: "/shared-interests", label: "Shared-interest discovery" },
      { to: "/membership", label: "Allowances by plan" },
      { to: "/privacy", label: "Privacy" },
    ],
  },
  {
    path: "/shared-interests",
    title: "Shared-interest discovery — GODS CONNECT AI",
    description: "Discovery explains overlap with interests, languages, intentions, and place. The number is not shown, because it is not a compatibility verdict.",
    h1: "Shared interests are listed. They are not a score.",
    lede: "You pick interests from a fixed list. When someone else picked the same ones, those words can be shown on the card. Nothing private is inferred from them.",
    sections: [
      { heading: "Why there is no percentage", paragraphs: ["A percentage would look like a scientific match. The ordering is simpler than that: shared interests, languages, intentions, and an optional boost. Practice profiles are ranked lower and labeled.", "You can pass, and on a paid plan you can undo a recent pass. A like that already became a match cannot be undone that way."] },
      { heading: "Empty decks", paragraphs: ["If nobody nearby fits, you will not see invented members. The labeled practice cards are the honest placeholder until real profiles exist."] },
    ],
    links: [
      { to: "/how-it-works", label: "How discovery works" },
      { to: "/international-dating", label: "Dating across countries" },
      { to: "/login", label: "Add your interests" },
    ],
  },
  {
    path: "/safety",
    title: "Safety and privacy — GODS CONNECT AI",
    description: "How to meet more safely, how reports hide a profile, and why there is no verified-age badge until an age-assurance provider is connected.",
  },
  {
    path: "/membership",
    title: "Premium membership — GODS CONNECT AI",
    description: "Free, Premium, and VIP change daily likes and AI allowance. Prices are operator settings. Stars are charged only after Telegram confirms payment.",
  },
  {
    path: "/how-it-works",
    title: "How GODS CONNECT AI works",
    description: "Create a profile, discover eligible adults, and match only on a mutual like. Practice cards are labeled and never match.",
  },
  {
    path: "/about",
    title: "About GODS CONNECT AI",
    description: "An adults-only social discovery product for dating, friendship, and language exchange, on the web and in the existing Telegram bot.",
  },
  {
    path: "/faq",
    title: "FAQ — GODS CONNECT AI",
    description: "Answers about matches, AI drafts, memberships, Telegram, and what the product does not promise.",
  },
  {
    path: "/contact",
    title: "Contact — GODS CONNECT AI",
    description: "How to reach support. The business address stays blank until the operator publishes it.",
  },
  {
    path: "/privacy",
    title: "Privacy policy draft — GODS CONNECT AI",
    description: "Draft privacy notice for counsel review. It describes profiles, messages, payments, and AI prompts that are actually collected.",
  },
  {
    path: "/terms",
    title: "Terms of service draft — GODS CONNECT AI",
    description: "Draft terms for adults using GODS CONNECT AI. Not legal advice and not a production launch approval.",
  },
  {
    path: "/cookies",
    title: "Cookies — GODS CONNECT AI",
    description: "Essential sign-in cookies, plus anonymous daily page counts. No advertising cookies and no sale of browsing profiles.",
  },
  {
    path: "/guidelines",
    title: "Community guidelines — GODS CONNECT AI",
    description: "Rules against harassment, scams, and anyone under 18. Reports are reviewed by a person.",
  },
  {
    path: "/refunds",
    title: "Payments and refunds — GODS CONNECT AI",
    description: "Telegram Stars are recorded only after a verified payment. Refunds are reviewed. Card checkout is not enabled here.",
  },
  {
    path: "/deletion",
    title: "Account deletion — GODS CONNECT AI",
    description: "How account deletion anonymizes a profile and clears message bodies while payment records remain.",
  },
];

const byPath = new Map(SEO_PAGES.map((page) => [page.path, page]));

export function seoPage(path: string): SeoPage | undefined {
  return byPath.get(path);
}

export function publicIndexPaths(): string[] {
  return SEO_PAGES.map((page) => page.path);
}

export function pageHead(path: string): { meta: { title?: string; name?: string; content?: string }[]; links: { rel: string; href: string }[] } {
  const page = byPath.get(path);
  const title = page?.title ?? BRAND_NAME;
  const description = page?.description ?? "Adults-only social discovery for dating, friendship, and language exchange.";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: `${EXPECTED_PUBLIC_URL}${path === "/" ? "" : path}` }],
  };
}

export function pageJsonLd(path: string): Record<string, unknown> | null {
  const page = byPath.get(path);
  if (!page) return null;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.h1 ?? page.title,
    description: page.description,
    url: `${EXPECTED_PUBLIC_URL}${path === "/" ? "" : path}`,
    isPartOf: {
      "@type": "WebSite",
      name: BRAND_NAME,
      url: EXPECTED_PUBLIC_URL,
    },
    about: path === "/" ? { "@type": "Organization", name: BRAND_NAME, sameAs: ["https://t.me/AiConnectsBot"] } : undefined,
  };
}
