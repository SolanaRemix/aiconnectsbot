/** Pure admission rules. No I/O, no invented provider results. */

export function publicationEmailGate(input: {
  requireVerified: boolean;
  emailProvider: boolean;
  emailVerified: boolean;
}): { ok: true } | { ok: false; error: string } {
  if (!input.requireVerified) return { ok: true };
  if (!input.emailProvider) {
    return {
      ok: false,
      error: "Verified email is required before publication, but no email provider is configured. Publication stays closed.",
    };
  }
  if (!input.emailVerified) {
    return { ok: false, error: "Verify your email before publishing a public profile." };
  }
  return { ok: true };
}

export function classifyCharge(input: {
  hasInvoice: boolean;
  invoiceAmount: number;
  invoiceCurrency: string;
  amount: number;
  currency: string;
  inserted: boolean;
}): "mismatch" | "duplicate" | "granted" {
  if (!input.hasInvoice || input.currency !== "XTR" || input.invoiceCurrency !== "XTR" || input.invoiceAmount !== input.amount) {
    return "mismatch";
  }
  if (!input.inserted) return "duplicate";
  return "granted";
}

export function duplicateUpdateDecision(status: string | null | undefined): "duplicate" | "process" {
  return status === "ok" ? "duplicate" : "process";
}

export function messageRateDecision(recentCount: number, limit = 20): "allow" | "limit" {
  return recentCount >= limit ? "limit" : "allow";
}

export function reportRateDecision(recentCount: number, limit = 5): "allow" | "limit" {
  return recentCount >= limit ? "limit" : "allow";
}
