import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { trackReferral } from "@/lib/connect/api";

export const Route = createFileRoute("/r/$code")({ component: ReferralLand });

function ReferralLand() {
  const { code } = Route.useParams();
  useEffect(() => {
    const normalized = code.toUpperCase();
    sessionStorage.setItem("gc_ref", normalized);
    trackReferral({ data: { code: normalized } }).finally(() => {
      window.location.assign("/login");
    });
  }, [code]);
  return <main className="grid min-h-screen place-items-center text-muted">Opening GODS CONNECT…</main>;
}
