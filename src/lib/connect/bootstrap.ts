import { safeEqual } from "./telegram.ts";

export function decideOwnerBootstrap(owners: number, provided: string, configured: string): { ok: true } | { ok: false; error: string } {
  if (owners > 0) return { ok: false, error: "An owner already exists." };
  if (!configured.trim()) {
    return {
      ok: false,
      error: "Owner bootstrap is not configured. Set OPERATOR_BOOTSTRAP_SECRET in the host secret store. The first visitor cannot become owner.",
    };
  }
  if (!safeEqual(provided.trim(), configured.trim())) {
    return { ok: false, error: "Bootstrap secret did not match. Owner access was not granted." };
  }
  return { ok: true };
}
