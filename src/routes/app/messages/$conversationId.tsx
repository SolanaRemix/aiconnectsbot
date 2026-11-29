import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { askAssistant, getThread, postMessage, removeMessage } from "@/lib/connect/api";
import { btnClass } from "@/components/connect/chrome";

export const Route = createFileRoute("/app/messages/$conversationId")({ component: Thread });

function Thread() {
  const { conversationId } = Route.useParams();
  const [rows, setRows] = useState<{ id: string; mine: boolean; body: string; deleted: boolean; createdAt: string; readAt: string | null }[]>([]);
  const [text, setText] = useState("");
  const [draft, setDraft] = useState<string | null>(null);

  async function load() {
    const result = await getThread({ data: { conversationId } });
    if (result.ok) setRows(result.data);
  }

  useEffect(() => {
    load();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, 8000);
    return () => window.clearInterval(timer);
  }, [conversationId]);

  return (
    <div className="space-y-3">
      <h1 className="text-3xl">Conversation</h1>
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.id} className={row.mine ? "ml-8 rounded-2xl bg-primary/15 p-3" : "mr-8 rounded-2xl bg-surface p-3"}>
            <p>{row.deleted ? "Message deleted" : row.body}</p>
            <p className="mt-1 text-xs text-muted">{row.mine && row.readAt ? "Read" : row.createdAt.slice(0, 16).replace("T", " ")}</p>
            {row.mine && !row.deleted ? (
              <button type="button" className="text-xs text-muted" onClick={async () => { await removeMessage({ data: { messageId: row.id } }); load(); }}>Delete</button>
            ) : null}
          </div>
        ))}
      </div>
      {draft ? (
        <div className="rounded-card border border-accent/40 p-3 text-sm">
          <p className="text-accent-2">Draft from Grok — review before you send. It was not sent.</p>
          <p className="mt-2">{draft}</p>
          <button type="button" className={`${btnClass("ghost")} mt-2`} onClick={() => { setText(draft); setDraft(null); }}>Use this draft</button>
        </div>
      ) : null}
      <form
        className="flex gap-2"
        onSubmit={async (event) => {
          event.preventDefault();
          const result = await postMessage({ data: { conversationId, body: text } });
          if (!result.ok) toast.error(result.error);
          else {
            setText("");
            load();
          }
        }}
      >
        <input className="min-h-11 flex-1 rounded-full border border-line bg-bg px-4" value={text} onChange={(event) => setText(event.target.value)} placeholder="Write a message" />
        <button className={btnClass()} type="submit">Send</button>
      </form>
      <button
        type="button"
        className={btnClass("ghost")}
        onClick={async () => {
          const result = await askAssistant({ data: { feature: "conversation_starters", content: "Write one respectful opener for a new match. Do not invent private facts. Keep it under 30 words." } });
          if (!result.ok) toast.error(result.error);
          else setDraft(result.data.text);
        }}
      >
        Suggest a starter
      </button>
    </div>
  );
}
