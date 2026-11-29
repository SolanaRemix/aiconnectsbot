import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getNotes, readNotes } from "@/lib/connect/api";

export const Route = createFileRoute("/app/notifications")({ component: Notes });

function Notes() {
  const [rows, setRows] = useState<{ id: string; title: string; body: string; href: string | null; read_at: string | null }[]>([]);
  useEffect(() => {
    getNotes().then(async (result) => {
      if (result.ok) setRows(result.data);
      await readNotes();
    });
  }, []);
  return (
    <div className="space-y-3">
      <h1 className="text-3xl">Notifications</h1>
      {rows.length === 0 ? <p className="text-muted">Nothing new. Discovery reminders are off unless you opt in, and this version does not send them automatically.</p> : null}
      {rows.map((row) => (
        <article key={row.id} className="glass rounded-card p-4">
          <h2 className="text-lg">{row.title}</h2>
          <p className="text-sm text-muted">{row.body}</p>
          {row.href ? <a href={row.href} className="text-sm text-primary">Open</a> : null}
        </article>
      ))}
    </div>
  );
}
