import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { claimAdmin, loadAdmin, loadAdminModule, runAdminAction } from "@/lib/connect/api";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { btnClass } from "@/components/connect/chrome";

export const Route = createFileRoute("/admin")({ component: Admin });

const MODULES = ["users", "cases", "payments", "plans", "tickets", "audit", "business"] as const;

function Admin() {
  const { user, isPending } = useCurrentUserState();
  const [home, setHome] = useState<Awaited<ReturnType<typeof loadAdmin>> | null>(null);
  const [module, setModule] = useState<(typeof MODULES)[number] | "overview">("overview");
  const [payload, setPayload] = useState<Record<string, unknown[]> | null>(null);
  const [query, setQuery] = useState("");
  const [secret, setSecret] = useState("");

  async function refresh() {
    const result = await loadAdmin();
    setHome(result);
  }

  useEffect(() => {
    if (user) refresh();
  }, [user?.id]);

  if (isPending) return <main className="min-h-screen bg-bg" />;
  if (!user) return <RedirectToSignIn />;

  const data = home && home.ok ? home.data : null;

  return (
    <main className="min-h-screen bg-bg px-4 py-6 text-fg">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl">Admin</h1>
          <Link to="/app" className="text-sm text-primary">Back to app</Link>
          <Link to="/admin/growth" className="text-sm text-primary">Growth</Link>
        </div>
        {home && !home.ok ? <p className="text-danger">{home.error}</p> : null}
        {data?.canClaim ? (
          <form className="glass space-y-3 rounded-card p-4" onSubmit={async (event) => {
            event.preventDefault();
            const result = await claimAdmin({ data: { secret } });
            setSecret("");
            if (!result.ok) toast.error(result.error);
            else {
              toast.success("Owner access provisioned. Bootstrap will refuse the next claim.");
              refresh();
            }
          }}>
            <h2 className="text-lg">Provision the owner</h2>
            <p className="text-sm text-muted">The first visitor is not an owner. Enter the one-time OPERATOR_BOOTSTRAP_SECRET from the host secret store. It is not saved in the app and it is not written to the audit log.</p>
            {data.bootstrapConfigured ? null : <p className="text-sm text-warning">Bootstrap is not configured. Set OPERATOR_BOOTSTRAP_SECRET on the host before this form can succeed.</p>}
            <input className="min-h-11 w-full rounded-full border border-line bg-bg px-4" type="password" autoComplete="off" value={secret} onChange={(event) => setSecret(event.target.value)} placeholder="Bootstrap secret" />
            <button className={btnClass()} type="submit">Provision owner</button>
          </form>
        ) : null}
        {data?.role ? <p className="text-sm text-muted">Signed in as {data.role}. Moderators cannot change prices. Support cannot read private messages. Analysts see totals only.</p> : null}
        {data?.telegram ? (
          <article className="glass space-y-2 rounded-card p-4 text-sm">
            <h2 className="text-lg">Existing bot @{data.expectedBot}</h2>
            <p className="text-muted">{data.telegram.ready ? "Token, webhook secret, and public HTTPS URL are present. Register confirms Telegram accepted them. A key alone is not a connection." : "Not connected. Nothing is simulated."}</p>
            <ul className="list-disc space-y-1 pl-5 text-muted">
              {data.telegram.blocked.map((line) => <li key={line}>{line}</li>)}
            </ul>
            {data.role === "owner" || data.role === "super_admin" ? (
              <PublicUrlForm onSaved={refresh} />
            ) : null}
            {data.role === "owner" || data.role === "super_admin" ? (
              <button type="button" className={btnClass()} onClick={async () => {
                const result = await runAdminAction({ data: { kind: "sync_telegram" } });
                if (!result.ok) toast.error(result.error);
                else if (!result.data.telegram?.ok) toast.error(result.data.telegram?.blocked[0] || "Telegram did not accept the registration.");
                else toast.success("Existing bot registered. Webhook confirmed.");
                refresh();
              }}>Register @{data.expectedBot}</button>
            ) : null}
          </article>
        ) : null}
        {data?.integrations ? (
          <article className="glass space-y-2 rounded-card p-4 text-sm">
            <h2 className="text-lg">Integrations</h2>
            <p className="text-muted">A stored key is never shown as connected. Status changes only after a confirmed provider result.</p>
            <ul className="space-y-2">
              {data.integrations.map((row) => (
                <li key={row.id} className="rounded-2xl border border-line px-3 py-2">
                  <p className="flex items-center justify-between gap-3"><span>{row.label}</span><span className={stateClass(row.state)}>{row.state}</span></p>
                  <p className="text-muted">{row.detail}</p>
                </li>
              ))}
            </ul>
          </article>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btnClass(module === "overview" ? "primary" : "ghost")} onClick={() => setModule("overview")}>Overview</button>
          {MODULES.map((item) => (
            <button key={item} type="button" className={btnClass(module === item ? "primary" : "ghost")} onClick={async () => {
              setModule(item);
              const result = await loadAdminModule({ data: { module: item, query } });
              if (!result.ok) toast.error(result.error);
              else setPayload(JSON.parse(result.data.json) as Record<string, unknown[]>);
            }}>{item}</button>
          ))}
        </div>
        {module === "overview" && data?.overview ? <Overview overview={data.overview} /> : null}
        {module === "users" ? (
          <form className="flex gap-2" onSubmit={async (event) => {
            event.preventDefault();
            const result = await loadAdminModule({ data: { module: "users", query } });
            if (!result.ok) toast.error(result.error);
            else setPayload(JSON.parse(result.data.json) as Record<string, unknown[]>);
          }}>
            <input className="min-h-11 flex-1 rounded-full border border-line bg-surface px-4" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name or email" />
            <button className={btnClass()} type="submit">Search</button>
          </form>
        ) : null}
        <AdminTables module={module} payload={payload} onDone={async () => {
          const result = await loadAdminModule({ data: { module, query } });
          if (result.ok) setPayload(JSON.parse(result.data.json) as Record<string, unknown[]>);
          refresh();
        }} />
      </div>
    </main>
  );
}

function stateClass(state: string) {
  if (state === "VERIFIED" || state === "CONNECTED" || state === "TESTED") return "text-success";
  if (state === "CONFIGURED") return "text-primary";
  if (state === "BLOCKED") return "text-danger";
  return "text-muted";
}

function PublicUrlForm({ onSaved }: { onSaved: () => void }) {
  const [url, setUrl] = useState("");
  return (
    <form className="flex flex-col gap-2 sm:flex-row" onSubmit={async (event) => {
      event.preventDefault();
      const result = await runAdminAction({ data: { kind: "public_url", url } });
      if (!result.ok) toast.error(result.error);
      else {
        toast.success("Public URL saved. It is not a webhook until you register the bot.");
        onSaved();
      }
    }}>
      <input className="min-h-11 flex-1 rounded-full border border-line bg-bg px-4" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://your-deployed-domain" />
      <button className={btnClass("ghost")} type="submit">Save public URL</button>
    </form>
  );
}

function Overview({ overview }: { overview: { registrations: number; published: number; activeToday: number; likesToday: number; activeMatches: number; messages: number; subscribers: number; expiredMemberships: number; starsGross: number; starsRefunded: number; refundCount: number; referralConversions: number; aiRequestsMonth: number; aiTokensMonth: number; openCases: number } }) {
  const rows = [
    ["Registrations", overview.registrations],
    ["Published profiles", overview.published],
    ["Active today", overview.activeToday],
    ["Likes today", overview.likesToday],
    ["Active matches", overview.activeMatches],
    ["Messages", overview.messages],
    ["Paid subscribers", overview.subscribers],
    ["Expired memberships", overview.expiredMemberships],
    ["Stars collected", overview.starsGross],
    ["Stars refunded", overview.starsRefunded],
    ["Refund count", overview.refundCount],
    ["Referral conversions", overview.referralConversions],
    ["AI requests this month", overview.aiRequestsMonth],
    ["AI tokens this month", overview.aiTokensMonth],
    ["Open cases", overview.openCases],
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {rows.map(([label, value]) => (
        <article key={String(label)} className="glass rounded-card p-4">
          <p className="text-xs text-muted">{label}</p>
          <p className="text-2xl tabular-nums">{String(value ?? 0)}</p>
        </article>
      ))}
      <p className="text-xs text-muted sm:col-span-3">Stars totals are gross amounts reported by Telegram. Fees and net proceeds are not estimated. Practice profiles are excluded from registrations.</p>
    </div>
  );
}

function AdminTables({ module, payload, onDone }: { module: string; payload: Record<string, unknown[]> | null; onDone: () => void }) {
  const record = payload ?? {};
  if (module === "cases") {
    return (
      <div className="space-y-3">
        {(record.cases ?? []).map((item) => {
          const row = item as { id: string; display_name: string; reason: string; status: string; notes: string; target_user_id: string };
          return (
            <article key={row.id} className="glass rounded-card p-3 text-sm">
              <p>{row.display_name} · {row.reason || row.status}</p>
              <p className="text-muted">{row.notes}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(["approve", "reject", "suspend", "reinstate"] as const).map((action) => (
                  <button key={action} type="button" className={btnClass("ghost")} onClick={() => act({ kind: "profile", userId: row.target_user_id, action, note: action }, onDone)}>{action}</button>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    );
  }
  if (module === "payments") {
    return (
      <div className="space-y-2 text-sm">
        {(record.payments ?? []).map((item) => {
          const row = item as { id: string; product_id: string; amount: number; currency: string; status: string; provider: string };
          return (
            <div key={row.id} className="glass flex items-center justify-between rounded-card p-3">
              <span>{row.provider} {row.product_id} {row.amount} {row.currency} {row.status}</span>
              {row.status === "paid" || row.status === "admin_grant" ? <button type="button" className={btnClass("ghost")} onClick={() => act({ kind: "refund", paymentId: row.id }, onDone)}>Refund</button> : null}
            </div>
          );
        })}
      </div>
    );
  }
  if (module === "users") {
    return (
      <div className="space-y-2 text-sm">
        {((record.users ?? []) as { id: string; email: string | null; displayName: string | null; role: string | null; status: string | null }[]).map((row) => (
          <div key={row.id} className="glass space-y-2 rounded-card p-3">
            <p>{row.displayName || "No profile"} {row.email ? `· ${row.email}` : ""} · {row.status || "no profile"} · {row.role || "member"}</p>
            <div className="flex flex-wrap gap-2">
              {(["moderator", "support", "analyst", "super_admin"] as const).map((role) => (
                <button key={role} type="button" className={btnClass("ghost")} onClick={() => act({ kind: "role", userId: row.id, role }, onDone)}>{role}</button>
              ))}
              <button type="button" className={btnClass("ghost")} onClick={() => act({ kind: "grant", userId: row.id, productId: "premium" }, onDone)}>Grant Premium</button>
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (module === "tickets") {
    return (
      <div className="space-y-2 text-sm">
        {(record.tickets ?? []).map((item) => {
          const row = item as { id: string; subject: string; body: string; status: string };
          return (
            <article key={row.id} className="glass space-y-2 rounded-card p-3">
              <p className="font-semibold">{row.subject}</p>
              <p>{row.body}</p>
              <button type="button" className={btnClass("ghost")} onClick={() => act({ kind: "ticket", ticketId: row.id, note: "Reviewed", status: "closed" }, onDone)}>Close</button>
            </article>
          );
        })}
      </div>
    );
  }
  if (!payload || module === "overview") return null;
  return <pre className="overflow-auto rounded-card bg-surface p-3 text-xs">{JSON.stringify(payload, null, 2)}</pre>;
}

async function act(data: Record<string, unknown>, onDone: () => void) {
  const result = await runAdminAction({ data });
  if (!result.ok) toast.error(result.error);
  else {
    toast.success("Saved.");
    onDone();
  }
}
