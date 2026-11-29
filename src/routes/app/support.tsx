import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { openSupport } from "@/lib/connect/api";
import { btnClass } from "@/components/connect/chrome";

export const Route = createFileRoute("/app/support")({ component: Support });

function Support() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  return (
    <form className="space-y-3" onSubmit={async (event) => {
      event.preventDefault();
      const result = await openSupport({ data: { subject, body } });
      if (!result.ok) toast.error(result.error);
      else {
        toast.success("Ticket saved for a person to read.");
        setSubject("");
        setBody("");
      }
    }}>
      <h1 className="text-4xl">Support</h1>
      <input className="w-full rounded-xl border border-line bg-bg px-3 py-3" placeholder="Subject" value={subject} onChange={(event) => setSubject(event.target.value)} />
      <textarea className="w-full rounded-xl border border-line bg-bg px-3 py-3" rows={6} placeholder="What do you need?" value={body} onChange={(event) => setBody(event.target.value)} />
      <button className={btnClass()} type="submit">Send ticket</button>
    </form>
  );
}
