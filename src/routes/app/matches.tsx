import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { closeMatch, getMatches } from "@/lib/connect/api";
import { btnClass } from "@/components/connect/chrome";

export const Route = createFileRoute("/app/matches")({ component: Matches });

function Matches() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof load>>>([]);
  async function load() {
    const result = await getMatches();
    return result.ok ? result.data : [];
  }
  useEffect(() => {
    load().then(setRows);
  }, []);
  return (
    <div className="space-y-4">
      <h1 className="text-3xl">Matches</h1>
      {rows.length === 0 ? <p className="text-muted">When someone you like likes you back, the match shows up here. Practice profiles do not match.</p> : null}
      {rows.map((row) => (
        <article key={row.conversationId} className="glass flex items-center justify-between gap-3 rounded-card p-3">
          <Link to="/app/messages/$conversationId" params={{ conversationId: row.conversationId }}>
            <strong>{row.person.displayName}</strong>
            <p className="text-sm text-muted">{row.person.city} {row.person.country}</p>
          </Link>
          <button
            type="button"
            className={btnClass("ghost")}
            onClick={async () => {
              const result = await closeMatch({ data: { conversationId: row.conversationId } });
              if (!result.ok) toast.error(result.error);
              else setRows(await load());
            }}
          >
            Unmatch
          </button>
        </article>
      ))}
    </div>
  );
}
