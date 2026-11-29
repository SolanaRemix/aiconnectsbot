import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getMember } from "@/lib/connect/api";
import type { PublicCard } from "@/lib/connect/domain";
import { MemberCard } from "@/components/connect/member-card";

export const Route = createFileRoute("/app/people/$userId")({ component: Person });

function Person() {
  const { userId } = Route.useParams();
  const [card, setCard] = useState<PublicCard | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getMember({ data: { userId } }).then((result) => {
      if (result.ok) setCard(result.data);
      else setError(result.error);
    });
  }, [userId]);
  if (error) return <p className="text-danger">{error}</p>;
  if (!card) return <div className="glass h-40 animate-pulse rounded-card" />;
  return <MemberCard card={card} />;
}
