import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { blockMember, likeMember, passMember, reportMember } from "@/lib/connect/api";
import { REPORT_REASONS, GENDERS, labelFor, type PublicCard } from "@/lib/connect/domain";
import { btnClass } from "./chrome";

export function MemberCard({
  card,
  onDone,
}: {
  card: PublicCard;
  onDone?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("spam");
  const [details, setDetails] = useState("");
  const [pending, setPending] = useState(false);

  async function act(kind: "like" | "pass") {
    setPending(true);
    if (kind === "like") {
      const result = await likeMember({ data: { userId: card.userId } });
      setPending(false);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      if (result.data.matched) toast.success("It's a match.");
      if (card.isPractice) toast("Practice profiles never like you back.");
      onDone?.();
      return;
    }
    const result = await passMember({ data: { userId: card.userId } });
    setPending(false);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    onDone?.();
  }

  return (
    <article className="glass overflow-hidden rounded-card">
      <div className="relative aspect-[3/4] max-h-[28rem] bg-surface">
        {card.photos[0] ? (
          <img src={card.photos[0]} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-muted">No photo</div>
        )}
        {card.isPractice ? (
          <p className="absolute left-3 top-3 rounded-full bg-bg/80 px-3 py-1 text-xs text-warning">Practice profile — not a real member</p>
        ) : null}
      </div>
      <div className="space-y-3 p-4">
        <div>
          <h2 className="text-2xl">{card.displayName}, {card.age}</h2>
          <p className="text-sm text-muted">{[card.city, card.country].filter(Boolean).join(", ")} · {labelFor(GENDERS, card.gender)}</p>
        </div>
        <p className="text-sm text-fg/90">{card.bio}</p>
        <div className="flex flex-wrap gap-2 text-xs">
          {card.intentions.map((item) => <span key={item} className="rounded-full border border-line px-2 py-1 text-primary">{item}</span>)}
          {card.languages.map((item) => <span key={item} className="rounded-full border border-line px-2 py-1 text-muted">{item}</span>)}
        </div>
        {card.sharedInterests.length ? <p className="text-sm text-accent-2">Shared interests: {card.sharedInterests.join(", ")}</p> : null}
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className={btnClass("ghost")} disabled={pending} onClick={() => act("pass")}>Pass</button>
          <button type="button" className={btnClass()} disabled={pending} onClick={() => act("like")}>Like</button>
        </div>
        <div className="flex gap-3 text-sm">
          <Link to="/app/people/$userId" params={{ userId: card.userId }} className="text-primary">View profile</Link>
          <button type="button" className="text-muted" onClick={() => setOpen(true)}>Report or block</button>
        </div>
      </div>
      {open ? (
        <form
          className="space-y-3 border-t border-line p-4"
          onSubmit={async (event) => {
            event.preventDefault();
            const result = await reportMember({ data: { userId: card.userId, reason, details } });
            if (!result.ok) toast.error(result.error);
            else {
              toast.success("Report sent. The reporter stays private.");
              setOpen(false);
            }
          }}
        >
          <label className="block text-sm">
            Reason
            <select className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3" value={reason} onChange={(event) => setReason(event.target.value)}>
              {REPORT_REASONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label className="block text-sm">
            Details, optional
            <textarea className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3" value={details} onChange={(event) => setDetails(event.target.value)} />
          </label>
          <div className="flex flex-wrap gap-2">
            <button className={btnClass()} type="submit">Send report</button>
            <button
              className={btnClass("danger")}
              type="button"
              onClick={async () => {
                const result = await blockMember({ data: { userId: card.userId } });
                if (!result.ok) toast.error(result.error);
                else {
                  toast.success("Blocked.");
                  onDone?.();
                }
              }}
            >
              Block
            </button>
          </div>
        </form>
      ) : null}
    </article>
  );
}
