import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { loadGrowth, runGrowthAction } from "@/lib/connect/api";
import { CONTENT_KINDS } from "@/lib/connect/growth";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { btnClass } from "@/components/connect/chrome";

export const Route = createFileRoute("/admin/growth")({
  head: () => ({ meta: [{ title: "Growth — GODS CONNECT AI" }, { name: "robots", content: "noindex" }] }),
  component: GrowthDesk,
});

type GrowthHome = Awaited<ReturnType<typeof loadGrowth>>;

function GrowthDesk() {
  const { user, isPending } = useCurrentUserState();
  const [home, setHome] = useState<GrowthHome | null>(null);
  const [brief, setBrief] = useState("Adults looking for language exchange in another country. No fake testimonials.");
  const [kind, setKind] = useState<(typeof CONTENT_KINDS)[number]>("telegram");
  const [channel, setChannel] = useState("");
  const [when, setWhen] = useState("");

  useEffect(() => {
    if (!user) return;
    loadGrowth().then((result) => {
      setHome(result);
      if (result.ok) setChannel(result.data.channel);
    });
  }, [user]);

  async function reload() {
    const result = await loadGrowth();
    setHome(result);
    if (result.ok) setChannel(result.data.channel);
  }

  if (isPending) return <main className="min-h-screen bg-bg" />;
  if (!user) return <RedirectToSignIn />;
  const data = home && home.ok ? home.data : null;

  return (
    <main className="min-h-screen bg-bg px-4 py-6 text-fg">
      <div className="mx-auto max-w-5xl space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl">Growth</h1>
          <Link to="/admin" className="text-sm text-primary">Admin</Link>
        </div>
        {home && !home.ok ? <p className="text-danger">{home.error}</p> : null}
        {data ? (
          <>
            <section className="glass space-y-3 rounded-card p-4 text-sm">
              <h2 className="text-lg">Measured</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {Object.entries({
                  "Page loads": data.measured.pageLoads,
                  "Referral clicks": data.measured.referralClicks,
                  "Referral profiles": data.measured.referralConversions,
                  Registrations: data.measured.registrations,
                  "Published profiles": data.measured.publishedProfiles,
                  "Active matches": data.measured.activeMatches,
                  "Star memberships": data.measured.starMemberships,
                  "Stars collected": data.measured.starsGross,
                  "Stars refunded": data.measured.starsRefunded,
                  "AI requests": data.measured.aiRequestsMonth,
                  "AI tokens": data.measured.aiTokensMonth,
                }).map(([label, value]) => (
                  <article key={label} className="rounded-2xl border border-line px-3 py-2">
                    <p className="text-xs text-muted">{label}</p>
                    <p className="text-2xl tabular-nums">{value}</p>
                  </article>
                ))}
              </div>
              <ul className="list-disc space-y-1 pl-5 text-muted">
                {data.unavailable.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </section>
            <section className="glass space-y-2 rounded-card p-4 text-sm">
              <h2 className="text-lg">Social integrations</h2>
              {data.social.map((row) => (
                <p key={row.id}><span className="text-primary">{row.state}</span> · {row.label}. {row.detail}</p>
              ))}
            </section>
            <section className="glass space-y-3 rounded-card p-4 text-sm">
              <h2 className="text-lg">Automation</h2>
              <p className="text-muted">Paused by default. Publishing still needs an approved draft and an explicit send. AI: {data.aiConfigured ? "key present, not a verified campaign" : "not configured — drafts will not be invented"}.</p>
              {data.canEdit ? (
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={btnClass(data.automationEnabled ? "primary" : "ghost")} onClick={() => act({ kind: "automation", enabled: !data.automationEnabled }, reload)}>
                    {data.automationEnabled ? "Pause automation" : "Allow reviewed publishing"}
                  </button>
                  <button type="button" className={btnClass("ghost")} onClick={() => act({ kind: "due" }, reload)}>Send due posts</button>
                </div>
              ) : <p className="text-muted">You can view totals. Editing the studio needs an owner or super admin.</p>}
              {data.canEdit ? (
                <form className="flex flex-col gap-2 sm:flex-row" onSubmit={(event) => {
                  event.preventDefault();
                  act({ kind: "channel", channel }, reload);
                }}>
                  <input className="min-h-11 flex-1 rounded-full border border-line bg-bg px-4" value={channel} onChange={(event) => setChannel(event.target.value)} placeholder="@yourchannel" />
                  <button className={btnClass("ghost")} type="submit">Save channel</button>
                </form>
              ) : null}
            </section>
            {data.canEdit ? (
              <section className="glass space-y-3 rounded-card p-4 text-sm">
                <h2 className="text-lg">Content studio</h2>
                <form className="space-y-2" onSubmit={(event) => {
                  event.preventDefault();
                  act({ kind: "generate", contentKind: kind, brief, locale: "en" }, reload);
                }}>
                  <select className="min-h-11 w-full rounded-full border border-line bg-bg px-4" value={kind} onChange={(event) => setKind(event.target.value as typeof kind)}>
                    {CONTENT_KINDS.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                  <textarea className="min-h-28 w-full rounded-2xl border border-line bg-bg px-3 py-3" value={brief} onChange={(event) => setBrief(event.target.value)} />
                  <button className={btnClass()} type="submit">Generate draft</button>
                </form>
                <label className="block text-muted">Schedule time
                  <input className="mt-1 min-h-11 w-full rounded-full border border-line bg-bg px-4" type="datetime-local" value={when} onChange={(event) => setWhen(event.target.value)} />
                </label>
              </section>
            ) : null}
            <section className="space-y-2">
              {(data.drafts).map((draft) => (
                <article key={draft.id} className="glass space-y-2 rounded-card p-4 text-sm">
                  <p className="text-primary">{draft.status} · {draft.kind}</p>
                  <h3 className="text-lg">{draft.title}</h3>
                  <p className="whitespace-pre-wrap text-muted">{draft.preview}</p>
                  {data.canEdit ? (
                    <div className="flex flex-wrap gap-2">
                      <button type="button" className={btnClass("ghost")} onClick={() => act({ kind: "review", id: draft.id, status: "approved" }, reload)}>Approve</button>
                      <button type="button" className={btnClass("ghost")} onClick={() => act({ kind: "review", id: draft.id, status: "rejected" }, reload)}>Reject</button>
                      <button type="button" className={btnClass()} onClick={() => act({ kind: "publish", id: draft.id }, reload)}>Publish</button>
                      <button type="button" className={btnClass("ghost")} onClick={() => act({ kind: "schedule", id: draft.id, when }, reload)}>Schedule</button>
                    </div>
                  ) : null}
                </article>
              ))}
            </section>
            <section className="glass space-y-2 rounded-card p-4 text-sm">
              <h2 className="text-lg">Publishing history</h2>
              {(data.jobs).map((job) => (
                <p key={job.id}>{job.status} · {job.target} {job.sentAt ?? ""} {job.error ?? ""}</p>
              ))}
              {data.jobs.length === 0 ? <p className="text-muted">No posts have been sent.</p> : null}
            </section>
            <section className="glass space-y-3 rounded-card p-4 text-sm">
              <h2 className="text-lg">Brand assets</h2>
              <p className="text-muted">Templates only. They do not include testimonials or member photos.</p>
              <div className="grid gap-3 md:grid-cols-3">
                <a href="/brand/story.svg" className="rounded-2xl border border-line p-3">Story frame</a>
                <a href="/brand/banner.svg" className="rounded-2xl border border-line p-3">Banner</a>
                <a href="/brand/thumb.svg" className="rounded-2xl border border-line p-3">Thumbnail</a>
              </div>
            </section>
          </>
        ) : null}
      </div>
    </main>
  );
}

async function act(data: Record<string, unknown>, onDone: () => void) {
  const result = await runGrowthAction({ data });
  if (!result.ok) toast.error(result.error);
  else {
    toast.success("Saved.");
    onDone();
  }
}
