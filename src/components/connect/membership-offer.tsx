import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { getSite, startStarsCheckout } from "@/lib/connect/api";
import { formatMoney, type PublicPlan } from "@/lib/connect/domain";
import { btnClass, useApp } from "./chrome";

export function MembershipOffer({ productId }: { productId: "premium" | "vip" }) {
  const { snapshot } = useApp();
  const [plan, setPlan] = useState<PublicPlan | null>(null);
  const [boost, setBoost] = useState<PublicPlan | null>(null);
  const [pack, setPack] = useState<PublicPlan | null>(null);
  useEffect(() => {
    getSite().then((site) => {
      setPlan(site.plans.find((item) => item.id === productId) ?? null);
      setBoost(site.plans.find((item) => item.id === "boost_24h") ?? null);
      setPack(site.plans.find((item) => item.id === "likes_pack") ?? null);
    });
  }, [productId]);
  async function buy(id: string) {
    const result = await startStarsCheckout({ data: { productId: id } });
    if (!result.ok) toast.error(result.error);
    else window.open(result.data.url, "_blank", "noopener,noreferrer");
  }
  return (
    <div className="space-y-4">
      <h1 className="text-4xl">{plan?.name ?? "Membership"}</h1>
      <p className="text-muted">You are on {snapshot?.planName}. A plan does not guarantee a match. Current access ends {snapshot?.boostUntil ? `and a boost runs until ${snapshot.boostUntil}` : "when the paid period ends"}.</p>
      <article className="glass space-y-3 rounded-card p-4">
        <p className="text-primary">{plan ? `${formatMoney(plan.priceCents)} target · ${plan.starsAmount} Stars` : "Loading price"}</p>
        <ul className="space-y-1 text-sm text-muted">{plan?.perks.map((perk) => <li key={perk}>{perk}</li>)}</ul>
        <button type="button" className={btnClass()} disabled={!snapshot?.integrations.telegram} onClick={() => buy(productId)}>
          {snapshot?.integrations.telegram ? "Pay with Telegram Stars" : "Stars checkout is not configured"}
        </button>
      </article>
      {productId === "premium" && boost ? (
        <article className="glass space-y-3 rounded-card p-4">
          <h2 className="text-xl">24-hour boost</h2>
          <p className="text-sm text-muted">{boost.starsAmount} Stars. Higher placement only. Not a guaranteed introduction.</p>
          <button type="button" className={btnClass("accent")} disabled={!snapshot?.integrations.telegram} onClick={() => buy("boost_24h")}>Boost</button>
        </article>
      ) : null}
      {productId === "premium" && pack ? (
        <article className="glass space-y-3 rounded-card p-4">
          <h2 className="text-xl">Extra likes</h2>
          <p className="text-sm text-muted">{pack.starsAmount} Stars. {pack.bonusLikes} additional likes, used after the daily allowance. Not a guaranteed match.</p>
          <button type="button" className={btnClass("ghost")} disabled={!snapshot?.integrations.telegram} onClick={() => buy("likes_pack")}>Buy extra likes</button>
        </article>
      ) : null}
      <Link to="/refunds" className="text-sm text-primary">Payment and refund policy</Link>
    </div>
  );
}
