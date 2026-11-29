import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { getReferral } from "@/lib/connect/api";
import { btnClass } from "@/components/connect/chrome";

export const Route = createFileRoute("/app/referral")({ component: Referral });

function Referral() {
  const [stats, setStats] = useState<{ code: string; counts: Record<string, number> } | null>(null);
  useEffect(() => {
    getReferral().then((result) => {
      if (result.ok) setStats(result.data);
    });
  }, []);
  const link = stats && typeof window !== "undefined" ? `${window.location.origin}/r/${stats.code}` : "";
  return (
    <div className="space-y-3">
      <h1 className="text-4xl">Referral</h1>
      <p className="text-muted">Rewards stay at zero until an owner sets them. Duplicate accounts are not paid twice. This does not message anyone for you.</p>
      <p className="font-display text-2xl text-primary">{stats?.code ?? "…"}</p>
      <p className="break-all text-sm text-muted">{link}</p>
      <button type="button" className={btnClass("ghost")} onClick={async () => {
        await navigator.clipboard.writeText(link);
        toast.success("Link copied.");
      }}>Copy link</button>
      <p className="text-sm">Clicks {stats?.counts.click ?? 0} · Published profiles {stats?.counts.profile_published ?? 0}</p>
    </div>
  );
}
