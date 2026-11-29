import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getSite } from "@/lib/connect/api";
import { formatMoney, type PublicSite } from "@/lib/connect/domain";
import { SiteFrame, btnClass } from "@/components/connect/chrome";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/membership")({
  component: Membership,
  head: () => pageHead("/membership"),
});

function Membership() {
  const [site, setSite] = useState<PublicSite | null>(null);
  useEffect(() => {
    getSite().then(setSite).catch(() => setSite(null));
  }, []);
  return (
    <SiteFrame>
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-12">
        <h1 className="text-4xl">Membership</h1>
        <p className="text-muted">Prices are operator settings, not a charge on this website. Card checkout is not enabled. Telegram Stars works only after the bot and webhook are configured. Stars status: {site?.integrations.telegram ? "configured" : "not configured"}.</p>
        <div className="grid gap-4 md:grid-cols-3">
          {(site?.plans ?? []).filter((plan) => plan.kind === "membership").map((plan) => (
            <article key={plan.id} className="glass rounded-card p-5">
              <h2 className="text-2xl">{plan.name}</h2>
              <p className="mt-2 text-primary">{plan.priceCents === 0 ? "Free" : `${formatMoney(plan.priceCents)} / ${plan.starsAmount} Stars`}</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {plan.perks.map((perk) => <li key={perk}>{perk}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <Link to="/app/premium" className={btnClass()}>Review Premium in the app</Link>
      </main>
    </SiteFrame>
  );
}
