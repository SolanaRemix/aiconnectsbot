import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getLikes } from "@/lib/connect/api";
import type { PublicCard } from "@/lib/connect/domain";

export const Route = createFileRoute("/app/likes")({ component: Likes });

function Likes() {
  const [data, setData] = useState<{ outgoing: PublicCard[]; incoming: PublicCard[] } | null>(null);
  useEffect(() => {
    getLikes().then((result) => {
      if (result.ok) setData(result.data);
    });
  }, []);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Likes</h1>
      <List title="People who liked you" cards={data?.incoming} />
      <List title="People you liked" cards={data?.outgoing} />
    </div>
  );
}

function List({ title, cards }: { title: string; cards?: PublicCard[] }) {
  return (
    <section>
      <h2 className="text-xl">{title}</h2>
      <div className="mt-3 space-y-2">
        {(cards ?? []).map((card) => (
          <Link key={card.userId} to="/app/people/$userId" params={{ userId: card.userId }} className="glass flex items-center gap-3 rounded-card p-3">
            {card.photos[0] ? <img src={card.photos[0]} alt="" className="h-14 w-14 rounded-xl object-cover" /> : null}
            <span>{card.displayName}, {card.age}{card.isPractice ? " · Practice" : ""}</span>
          </Link>
        ))}
        {cards && cards.length === 0 ? <p className="text-sm text-muted">None yet.</p> : null}
      </div>
    </section>
  );
}
