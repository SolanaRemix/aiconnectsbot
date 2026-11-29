import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getThreads } from "@/lib/connect/api";

export const Route = createFileRoute("/app/messages/")({ component: Threads });

function Threads() {
  const [rows, setRows] = useState<{ id: string; name: string; lastBody: string | null; unread: number }[]>([]);
  useEffect(() => {
    getThreads().then((result) => {
      if (result.ok) setRows(result.data);
    });
  }, []);
  return (
    <div className="space-y-3">
      <h1 className="text-3xl">Messages</h1>
      {rows.length === 0 ? <p className="text-muted">Conversations open after a mutual like.</p> : null}
      {rows.map((row) => (
        <Link key={row.id} to="/app/messages/$conversationId" params={{ conversationId: row.id }} className="glass block rounded-card p-4">
          <span className="font-semibold">{row.name}</span>
          {row.unread ? <span className="ml-2 text-primary">{row.unread} new</span> : null}
          <p className="text-sm text-muted">{row.lastBody || "No messages yet"}</p>
        </Link>
      ))}
    </div>
  );
}
