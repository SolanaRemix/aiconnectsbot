import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import type { ProfileInput, PublicPlan, Result } from "./domain";
import { can } from "./domain";
import { EXPECTED_BOT_USERNAME, telegramReadiness } from "./telegram-bot";
import { integrationBoard } from "./integrations";

function fail(error: unknown): Result<never> {
  const message = error instanceof Error ? error.message : "Something went wrong. Try again.";
  if (/syntax error|relation |column |duplicate key/i.test(message)) {
    console.error(JSON.stringify({ level: "error", event: "db_error", message }));
    return { ok: false, error: "Something went wrong. Try again." };
  }
  return { ok: false, error: message };
}

async function wrap<T>(work: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, data: await work() };
  } catch (error) {
    return fail(error);
  }
}

export const getSite = createServerFn({ method: "GET" }).handler(async () => {
  const { getPublicSite } = await import("./repo.server.ts");
  return getPublicSite();
});

export const trackReferral = createServerFn({ method: "POST" })
  .validator((input: { code?: string }) => ({ code: String(input?.code ?? "") }))
  .handler(async ({ data }) => {
    const { trackReferralClick } = await import("./repo.server.ts");
    await trackReferralClick(data.code);
    return { ok: true as const };
  });

export const getApp = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { getSnapshot } = await import("./repo.server.ts");
    return wrap(() => getSnapshot(context.userId));
  });

export const saveMyProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: ProfileInput) => input ?? {})
  .handler(async ({ context, data }) => {
    const { saveProfile } = await import("./repo.server.ts");
    return wrap(() => saveProfile(context.userId, data));
  });

export const publishMyProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { referralCode?: string }) => ({ referralCode: input?.referralCode?.slice(0, 16) }))
  .handler(async ({ context, data }) => {
    const { publishProfile } = await import("./repo.server.ts");
    return wrap(() => publishProfile(context.userId, data.referralCode));
  });

export const uploadMyPhoto = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { dataUrl: string }) => ({ dataUrl: String(input?.dataUrl ?? "") }))
  .handler(async ({ context, data }) => {
    const { addPhoto } = await import("./repo.server.ts");
    return wrap(() => addPhoto(context.userId, data.dataUrl));
  });

export const deleteMyPhoto = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { photoId: string }) => ({ photoId: String(input?.photoId ?? "") }))
  .handler(async ({ context, data }) => {
    const { removePhoto } = await import("./repo.server.ts");
    return wrap(() => removePhoto(context.userId, data.photoId));
  });

export const reorderMyPhotos = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { ids: string[] }) => ({ ids: Array.isArray(input?.ids) ? input.ids.map(String).slice(0, 4) : [] }))
  .handler(async ({ context, data }) => {
    const { reorderPhotos } = await import("./repo.server.ts");
    return wrap(() => reorderPhotos(context.userId, data.ids));
  });

export const getDeck = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { discover } = await import("./repo.server.ts");
    return wrap(() => discover(context.userId));
  });

export const getMember = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string }) => ({ userId: String(input?.userId ?? "") }))
  .handler(async ({ context, data }) => {
    const { getPerson } = await import("./repo.server.ts");
    return wrap(() => getPerson(context.userId, data.userId));
  });

export const likeMember = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string }) => ({ userId: String(input?.userId ?? "") }))
  .handler(async ({ context, data }) => {
    const { recordLike } = await import("./repo.server.ts");
    return wrap(() => recordLike(context.userId, data.userId));
  });

export const passMember = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string }) => ({ userId: String(input?.userId ?? "") }))
  .handler(async ({ context, data }) => {
    const { recordPass } = await import("./repo.server.ts");
    return wrap(() => recordPass(context.userId, data.userId));
  });

export const undoAction = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { undoLast } = await import("./repo.server.ts");
    return wrap(() => undoLast(context.userId));
  });

export const getLikes = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { listLikes } = await import("./repo.server.ts");
    return wrap(() => listLikes(context.userId));
  });

export const getMatches = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { listMatches } = await import("./repo.server.ts");
    return wrap(() => listMatches(context.userId));
  });

export const closeMatch = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { conversationId: string }) => ({ conversationId: String(input?.conversationId ?? "") }))
  .handler(async ({ context, data }) => {
    const { unmatch } = await import("./repo.server.ts");
    return wrap(() => unmatch(context.userId, data.conversationId));
  });

export const getThreads = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { listConversations } = await import("./repo.server.ts");
    return wrap(() => listConversations(context.userId));
  });

export const getThread = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { conversationId: string }) => ({ conversationId: String(input?.conversationId ?? "") }))
  .handler(async ({ context, data }) => {
    const { listMessages } = await import("./repo.server.ts");
    return wrap(() => listMessages(context.userId, data.conversationId));
  });

export const postMessage = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { conversationId: string; body: string }) => ({
    conversationId: String(input?.conversationId ?? ""),
    body: String(input?.body ?? ""),
  }))
  .handler(async ({ context, data }) => {
    const { sendMessage } = await import("./repo.server.ts");
    return wrap(() => sendMessage(context.userId, data.conversationId, data.body));
  });

export const removeMessage = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { messageId: string }) => ({ messageId: String(input?.messageId ?? "") }))
  .handler(async ({ context, data }) => {
    const { deleteOwnMessage } = await import("./repo.server.ts");
    return wrap(() => deleteOwnMessage(context.userId, data.messageId));
  });

export const blockMember = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string }) => ({ userId: String(input?.userId ?? "") }))
  .handler(async ({ context, data }) => {
    const { blockUser } = await import("./repo.server.ts");
    return wrap(() => blockUser(context.userId, data.userId));
  });

export const reportMember = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string; reason: string; details: string }) => ({
    userId: String(input?.userId ?? ""),
    reason: String(input?.reason ?? ""),
    details: String(input?.details ?? ""),
  }))
  .handler(async ({ context, data }) => {
    const { reportUser } = await import("./repo.server.ts");
    return wrap(() => reportUser(context.userId, data.userId, data.reason, data.details));
  });

export const getNotes = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { listNotifications } = await import("./repo.server.ts");
    return wrap(() => listNotifications(context.userId));
  });

export const readNotes = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { markNotifications } = await import("./repo.server.ts");
    return wrap(() => markNotifications(context.userId));
  });

export const openSupport = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { subject: string; body: string }) => ({
    subject: String(input?.subject ?? ""),
    body: String(input?.body ?? ""),
  }))
  .handler(async ({ context, data }) => {
    const { createTicket } = await import("./repo.server.ts");
    return wrap(() => createTicket(context.userId, data.subject, data.body));
  });

export const appealDecision = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { note: string }) => ({ note: String(input?.note ?? "") }))
  .handler(async ({ context, data }) => {
    const { submitAppeal } = await import("./repo.server.ts");
    return wrap(() => submitAppeal(context.userId, data.note));
  });

export const removeAccount = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { confirm: string }) => ({ confirm: String(input?.confirm ?? "") }))
  .handler(async ({ context, data }) => {
    const { deleteAccount } = await import("./repo.server.ts");
    return wrap(() => deleteAccount(context.userId, data.confirm));
  });

export const getReferral = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { referralStats } = await import("./repo.server.ts");
    return wrap(() => referralStats(context.userId));
  });

export const prepareTelegramLink = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { createLinkCode } = await import("./repo.server.ts");
    return wrap(() => createLinkCode(context.userId));
  });

export const verifyTelegramLink = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { initData: string }) => ({ initData: String(input?.initData ?? "").slice(0, 4000) }))
  .handler(async ({ context, data }) =>
    wrap(async () => {
      const { linkTelegram } = await import("./repo.server.ts");
      const { verifyTelegramInitData } = await import("./telegram.ts");
      const token = process.env.TELEGRAM_BOT_TOKEN?.trim() ?? "";
      const checked = verifyTelegramInitData(data.initData, token);
      if (!checked.ok) throw new Error(checked.error);
      await linkTelegram(context.userId, checked.user.id, checked.user.username, checked.hash);
      return { username: checked.user.username };
    }),
  );

export const askAssistant = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { feature: string; content: string }) => ({
    feature: String(input?.feature ?? ""),
    content: String(input?.content ?? ""),
  }))
  .handler(async ({ context, data }) => {
    try {
      const { roleOf, aiAllowance } = await import("./repo.server.ts");
      const { runAssist } = await import("./ai.server.ts");
      const role = await roleOf(context.userId);
      const moderator = data.feature === "moderation_assist" && can(role, "moderate");
      if (data.feature === "moderation_assist" && !moderator) {
        return { ok: false as const, error: "Only moderators can use that assist." };
      }
      const allowance = await aiAllowance(context.userId);
      return await runAssist({
        userId: context.userId,
        feature: data.feature,
        content: data.content,
        allowance,
        bypassAllowance: moderator,
      });
    } catch (error) {
      return fail(error);
    }
  });

export const startStarsCheckout = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { productId: string }) => ({ productId: String(input?.productId ?? "") }))
  .handler(async ({ context, data }) =>
    wrap(async () => {
      const { openInvoice } = await import("./repo.server.ts");
      const invoice = await openInvoice(context.userId, data.productId);
      const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
      if (!token || !process.env.TELEGRAM_WEBHOOK_SECRET?.trim()) {
        throw new Error("Telegram Stars is not configured. No membership was granted.");
      }
      const response = await fetch(`https://api.telegram.org/bot${token}/createInvoiceLink`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          title: invoice.title,
          description: invoice.description,
          payload: invoice.payload,
          currency: "XTR",
          prices: [{ label: invoice.title, amount: invoice.amount }],
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error("Telegram did not create an invoice. No membership was granted.");
      const body = (await response.json()) as { ok?: boolean; result?: string };
      if (!body.ok || !body.result) throw new Error("Telegram did not create an invoice. No membership was granted.");
      return { url: body.result, amount: invoice.amount, product: invoice.title };
    }),
  );

export const claimAdmin = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { secret?: string }) => ({ secret: String(input?.secret ?? "").slice(0, 200) }))
  .handler(async ({ context, data }) => {
    const { claimOwner } = await import("./repo.server.ts");
    return wrap(() => claimOwner(context.userId, data.secret));
  });

export const loadAdmin = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) =>
    wrap(async () => {
      const { getSnapshot, adminOverview, getPublicSite, telegramWebhookVerified } = await import("./repo.server.ts");
      const snapshot = await getSnapshot(context.userId);
      if (!snapshot.adminRole && !snapshot.canClaimOwner) throw new Error("You do not have admin access.");
      const site = await getPublicSite();
      const token = Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim());
      const secret = Boolean(process.env.TELEGRAM_WEBHOOK_SECRET?.trim());
      return {
        role: snapshot.adminRole,
        canClaim: snapshot.canClaimOwner,
        bootstrapConfigured: Boolean(process.env.OPERATOR_BOOTSTRAP_SECRET?.trim()),
        expectedBot: EXPECTED_BOT_USERNAME,
        telegram: telegramReadiness({
          token,
          secret,
          publicAppUrl: site.publicAppUrl,
        }),
        integrations: integrationBoard({
          telegramToken: token,
          telegramSecret: secret,
          publicHttps: /^https:\/\//i.test(site.publicAppUrl),
          telegramWebhookVerified: await telegramWebhookVerified(),
          xaiKey: Boolean(process.env.XAI_API_KEY?.trim()),
          emailProvider: Boolean(process.env.RESEND_API_KEY?.trim() || process.env.SMTP_HOST?.trim() || process.env.EMAIL_PROVIDER?.trim()),
          objectStorage: Boolean(process.env.S3_BUCKET?.trim() && (process.env.S3_SECRET_ACCESS_KEY?.trim() || process.env.AWS_SECRET_ACCESS_KEY?.trim())),
          ageProvider: Boolean(process.env.AGE_ASSURANCE_PROVIDER?.trim()),
        }),
        overview: snapshot.adminRole && can(snapshot.adminRole, "view_metrics") ? await adminOverview(context.userId) : null,
      };
    }),
  );

export const loadAdminModule = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { module: string; query?: string }) => ({
    module: String(input?.module ?? ""),
    query: String(input?.query ?? ""),
  }))
  .handler(async ({ context, data }) =>
    wrap(async () => {
      const repo = await import("./repo.server.ts");
      if (data.module === "users") return { json: JSON.stringify({ users: await repo.adminSearchUsers(context.userId, data.query || "a") }) };
      if (data.module === "cases") return { json: JSON.stringify({ cases: await repo.adminCases(context.userId) }) };
      if (data.module === "payments") return { json: JSON.stringify({ payments: await repo.adminPayments(context.userId) }) };
      if (data.module === "plans") return { json: JSON.stringify({ plans: await repo.adminPlans(context.userId) }) };
      if (data.module === "tickets") return { json: JSON.stringify({ tickets: await repo.adminTickets(context.userId) }) };
      if (data.module === "audit") return { json: JSON.stringify({ audit: await repo.adminAudit(context.userId) }) };
      if (data.module === "business") return { json: JSON.stringify({ business: await repo.adminBusiness(context.userId) }) };
      throw new Error("Unknown admin module.");
    }),
  );

export const runAdminAction = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: Record<string, unknown>) => input ?? {})
  .handler(async ({ context, data }) =>
    wrap(async () => {
      const repo = await import("./repo.server.ts");
      const kind = String(data.kind ?? "");
      if (kind === "profile") {
        await repo.adminSetProfile(context.userId, String(data.userId), data.action as "approve", String(data.note ?? ""));
        return { done: true };
      }
      if (kind === "grant") {
        await repo.adminGrant(context.userId, String(data.userId), String(data.productId));
        return { done: true };
      }
      if (kind === "refund") {
        const payment = await repo.markRefunded(context.userId, String(data.paymentId));
        if (payment.provider === "telegram_stars" && payment.chargeId && payment.telegramUserId) {
          const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
          if (!token) throw new Error("The ledger was marked refunded, but Telegram is not configured to return Stars.");
          const response = await fetch(`https://api.telegram.org/bot${token}/refundStarPayment`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              user_id: Number(payment.telegramUserId),
              telegram_payment_charge_id: payment.chargeId,
            }),
            signal: AbortSignal.timeout(8000),
          });
          const body = (await response.json()) as { ok?: boolean; description?: string };
          if (!body.ok) throw new Error(body.description || "Telegram refused the refund. The ledger is already marked refunded.");
        }
        return { done: true };
      }
      if (kind === "plan") {
        await repo.adminUpdatePlan(context.userId, data.plan as PublicPlan);
        return { done: true };
      }
      if (kind === "ticket") {
        await repo.adminReplyTicket(context.userId, String(data.ticketId), String(data.note ?? ""), data.status === "closed" ? "closed" : "open");
        return { done: true };
      }
      if (kind === "role") {
        await repo.adminSetRole(context.userId, String(data.userId), data.role ? String(data.role) : null);
        return { done: true };
      }
      if (kind === "business") {
        await repo.adminSaveBusiness(context.userId, data.business as never);
        return { done: true };
      }
      if (kind === "sync_telegram") {
        const { syncExistingBot } = await import("./telegram-sync.server.ts");
        const telegram = await syncExistingBot(context.userId);
        return { done: telegram.ok, telegram };
      }
      if (kind === "public_url") {
        const url = await repo.adminSetPublicUrl(context.userId, String(data.url ?? ""));
        return { done: true, url };
      }
      throw new Error("Unknown admin action.");
    }),
  );

export const recordPageView = createServerFn({ method: "POST" })
  .validator((input: { path?: string }) => ({ path: String(input?.path ?? "").slice(0, 80) }))
  .handler(async ({ data }) => {
    const { recordPageView: record } = await import("./growth.server.ts");
    await record(data.path);
    return { ok: true as const };
  });

export const loadGrowth = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { growthSnapshot } = await import("./growth.server.ts");
    return wrap(() => growthSnapshot(context.userId));
  });

export const runGrowthAction = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: Record<string, unknown>) => input ?? {})
  .handler(async ({ context, data }) =>
    wrap(async () => {
      const growth = await import("./growth.server.ts");
      const kind = String(data.kind ?? "");
      if (kind === "generate") {
        const draft = await growth.generateDraft(context.userId, String(data.contentKind ?? ""), String(data.brief ?? ""), String(data.locale ?? "en"));
        return { done: true, draft };
      }
      if (kind === "review") {
        await growth.reviewDraft(context.userId, String(data.id ?? ""), data.status === "rejected" ? "rejected" : "approved");
        return { done: true };
      }
      if (kind === "publish") {
        const job = await growth.publishDraft(context.userId, String(data.id ?? ""));
        return { done: true, job };
      }
      if (kind === "schedule") {
        const job = await growth.scheduleDraft(context.userId, String(data.id ?? ""), String(data.when ?? ""));
        return { done: true, job };
      }
      if (kind === "channel") {
        const channel = await growth.saveChannel(context.userId, String(data.channel ?? ""));
        return { done: true, channel };
      }
      if (kind === "automation") {
        await growth.setAutomation(context.userId, data.enabled === true);
        return { done: true };
      }
      if (kind === "due") {
        const result = await growth.releaseDuePosts(context.userId);
        return { done: true, result };
      }
      throw new Error("Unknown growth action.");
    }),
  );
