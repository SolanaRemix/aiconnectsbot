import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getDeck, undoAction } from "@/lib/connect/api";
import type { PublicCard } from "@/lib/connect/domain";
import { MemberCard } from "@/components/connect/member-card";
import { btnClass, useApp } from "@/components/connect/chrome";
import { toast } from "sonner";

export const Route = createFileRoute("/app/discover")({ component: Discover });

function Discover() {
  const { snapshot, reload } = useApp();
  const [cards, setCards] = useState<PublicCard[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getDeck().then((result) => {
      if (result.ok) setCards(result.data);
      else setError(result.error);
    }).catch(() => setError("Discovery failed."));
  }, [snapshot?.profile?.status]);
  const card = cards?.[0];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Discover</h1>
        {snapshot?.tier !== "free" ? (
          <button
            type="button"
            className={btnClass("ghost")}
            onClick={async () => {
              const result = await undoAction();
              if (!result.ok) toast.error(result.error);
              else {
                toast.success("Last action removed.");
                const next = await getDeck();
                if (next.ok) setCards(next.data);
                reload();
              }
            }}
          >
            Undo
          </button>
        ) : null}
      </div>
      {error ? <p className="text-warning">{error}</p> : null}
      {!error && !card ? <p className="text-muted">No one else fits your preferences right now.</p> : null}
      {card ? (
        <MemberCard
          card={card}
          onDone={() => {
            setCards((current) => current?.slice(1) ?? []);
            reload();
          }}
        />
      ) : null}
    </div>
  );
}
