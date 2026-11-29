import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getSite } from "@/lib/connect/api";
import { formatMoney, portraitDataUrl, type PublicSite } from "@/lib/connect/domain";
import { SiteFrame, btnClass } from "@/components/connect/chrome";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "GODS CONNECT AI — Real people. Real connections." },
      { name: "description", content: "Meet adults for dating, friendship, and language exchange. Matching works without AI. Memberships never promise a relationship." },
    ],
  }),
});

function Home() {
  const [site, setSite] = useState<PublicSite | null>(null);
  useEffect(() => {
    getSite().then(setSite).catch(() => setSite(null));
  }, []);
  const premium = site?.plans.find((plan) => plan.id === "premium");
  return (
    <SiteFrame>
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-sm font-semibold text-primary">International · Adults 18+</p>
            <h1 className="mt-3 text-5xl leading-none text-fg md:text-6xl">Real people. Real connections.</h1>
            <p className="mt-4 max-w-xl text-lg text-muted">GODS CONNECT AI is a social discovery home for dating, friendship, and language exchange. The deck is honest: practice cards are labeled, and a match exists only when both people say yes.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/login" className={btnClass()}>Create your profile</Link>
              <Link to="/how-it-works" className={btnClass("ghost")}>How it works</Link>
            </div>
          </div>
          <div className="glass relative overflow-hidden rounded-card">
            <img src={portraitDataUrl("Mara", 198)} alt="" className="h-80 w-full object-cover" />
            <div className="space-y-2 p-4">
              <p className="text-xs text-warning">Example card — not a real member</p>
              <h2 className="text-2xl">Mara, 29</h2>
              <p className="text-sm text-muted">Lisbon · Dating and language exchange</p>
              <p className="text-sm">Shared interests would appear here only when they are actually shared with you.</p>
            </div>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-16 md:grid-cols-3">
          {[
            ["Dating", "Meaningful relationships, without a fake compatibility percentage."],
            ["Friendship", "People in other cities and cultures, on purpose."],
            ["Language exchange", "Practice a language with someone who asked for that."],
          ].map(([title, copy]) => (
            <article key={title} className="glass rounded-card p-5">
              <h2 className="text-xl text-primary">{title}</h2>
              <p className="mt-2 text-sm text-muted">{copy}</p>
            </article>
          ))}
        </section>
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="glass rounded-card p-6 md:flex md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl">Membership is access, not a promise.</h2>
              <p className="mt-2 max-w-2xl text-muted">Premium is a hypothesis at {premium ? formatMoney(premium.priceCents) : "the operator's price"} per month, or {premium?.starsAmount ?? "—"} Telegram Stars when Stars checkout is configured. It is not configured until the operator adds a bot token and webhook secret.</p>
            </div>
            <Link to="/membership" className={`${btnClass()} mt-4`}>See plans</Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
