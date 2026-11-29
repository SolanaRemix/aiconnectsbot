import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { openSupport } from "@/lib/connect/api";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { SiteFrame, btnClass } from "@/components/connect/chrome";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("/contact"),
  component: Contact,
});

function Contact() {
  const { user, isPending } = useCurrentUserState();
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  return (
    <SiteFrame>
      <main className="mx-auto max-w-xl space-y-4 px-4 py-12">
        <h1 className="text-4xl">Contact</h1>
        <p className="text-muted">Support email is whatever the operator saved in admin. Until then, signed-in members can open a ticket here. It is stored for a person to read. It is not an instant reply.</p>
        {isPending ? <div className="h-11 rounded-full bg-surface" /> : null}
        {!isPending && !user ? <Link to="/login" className={btnClass()}>Sign in to write</Link> : null}
        {user ? (
          <form
            className="glass space-y-3 rounded-card p-4"
            onSubmit={async (event) => {
              event.preventDefault();
              const result = await openSupport({ data: { subject, body } });
              if (!result.ok) toast.error(result.error);
              else {
                toast.success("Ticket saved.");
                setSubject("");
                setBody("");
              }
            }}
          >
            <input className="w-full rounded-xl border border-line bg-bg px-3 py-3" placeholder="Subject" value={subject} onChange={(event) => setSubject(event.target.value)} />
            <textarea className="w-full rounded-xl border border-line bg-bg px-3 py-3" rows={5} placeholder="What happened?" value={body} onChange={(event) => setBody(event.target.value)} />
            <button className={btnClass()} type="submit">Send</button>
          </form>
        ) : null}
      </main>
    </SiteFrame>
  );
}
