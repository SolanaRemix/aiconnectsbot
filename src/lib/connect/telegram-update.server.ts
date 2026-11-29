import { createTicket } from "./repo.server.ts";
import { telegramApi } from "./telegram-api.server.ts";
import { BOT_WELCOME } from "./brand.ts";

async function telegramRequest(method: string, body: Record<string, unknown>) {
  const result = await telegramApi(method, body);
  if (!result.ok && result.description !== "Telegram is not configured.") {
    console.error(JSON.stringify({ level: "error", event: "telegram_reply_failed", method }));
  }
}

export async function handleTelegramUpdate(update: Record<string, unknown>): Promise<void> {
  const { precheckout, applyPayment, consumeLinkCode, findUserByTelegram, getPublicSite } = await import("./repo.server.ts");
  const site = await getPublicSite();
  const appUrl = site.publicAppUrl || "";
  const message = update.message as
    | {
        text?: string;
        chat?: { id?: number };
        from?: { id?: number; username?: string };
        successful_payment?: {
          currency?: string;
          total_amount?: number;
          invoice_payload?: string;
          telegram_payment_charge_id?: string;
        };
      }
    | undefined;
  const pre = update.pre_checkout_query as
    | { id?: string; currency?: string; total_amount?: number; invoice_payload?: string }
    | undefined;

  if (pre?.id) {
    const decision = await precheckout(String(pre.invoice_payload ?? ""), Number(pre.total_amount ?? 0), String(pre.currency ?? ""));
    await telegramRequest("answerPreCheckoutQuery", {
      pre_checkout_query_id: pre.id,
      ok: decision.ok,
      error_message: decision.ok ? undefined : decision.error,
    });
    return;
  }

  const chatId = message?.chat?.id;
  const fromId = message?.from?.id ? String(message.from.id) : "";
  if (!chatId) return;

  if (message?.successful_payment) {
    const payment = message.successful_payment;
    const result = await applyPayment({
      payload: String(payment.invoice_payload ?? ""),
      amount: Number(payment.total_amount ?? 0),
      currency: String(payment.currency ?? ""),
      chargeId: String(payment.telegram_payment_charge_id ?? ""),
      telegramUserId: fromId,
    });
    const text =
      result === "granted"
        ? "Payment received. The membership or boost is active in GODS CONNECT. This does not guarantee a match."
        : result === "duplicate"
          ? "That payment was already recorded."
          : "Payment received but it did not match an open invoice. It was not applied. Contact support with /paysupport.";
    await telegramRequest("sendMessage", { chat_id: chatId, text });
    return;
  }

  const text = message?.text?.trim() ?? "";
  const [commandRaw, arg] = text.split(/\s+/, 2);
  const command = commandRaw.split("@")[0]?.toLowerCase() ?? "";
  const linked = fromId ? await findUserByTelegram(fromId) : null;
  const lines: Record<string, string> = {
    "/start": BOT_WELCOME,
    "/help": "Commands: /app /profile /discover /matches /likes /settings /premium /referral /privacy /terms /support /report /paysupport /deleteaccount",
    "/app": appUrl ? `Open the app: ${appUrl}/app` : "Open GODS CONNECT from the website once the operator sets the public URL.",
    "/profile": "Profiles are edited in the app. A date of birth is stored privately and never shown in full.",
    "/discover": "Discovery only shows eligible, visible adults. It works without AI.",
    "/matches": "A match is created only after both people like each other.",
    "/likes": "Daily likes depend on your membership. Prices are set by the operator.",
    "/settings": "Pause discovery, hide your profile, or manage privacy inside the app.",
    "/premium": "Premium and VIP are digital access passes. They do not guarantee matches or relationships.",
    "/referral": "Share your code from the app. Rewards, if any, are configured by the operator and skip duplicate accounts.",
    "/privacy": appUrl ? `Privacy policy: ${appUrl}/privacy` : "Read the privacy policy on the GODS CONNECT website.",
    "/terms": appUrl ? `Terms: ${appUrl}/terms` : "Read the terms on the GODS CONNECT website.",
    "/support": "Use /support plus a short note after your account is linked, or open Support in the app.",
    "/report": "Report someone from their profile inside the app. Do not put private details in this chat.",
    "/paysupport": "For a Stars purchase, open Support in the app and include the payment time. Refunds are reviewed. They are not automatic.",
    "/deleteaccount": "Deletion is confirmed inside the app, not from this chat, so someone else cannot delete your account.",
  };

  if (command === "/start" && arg?.startsWith("link_")) {
    const linkedResult = await consumeLinkCode(arg.slice(5), fromId, message?.from?.username ?? null);
    await telegramRequest("sendMessage", {
      chat_id: chatId,
      text: linkedResult.ok ? "Telegram is linked to your GODS CONNECT account." : linkedResult.error,
    });
    return;
  }
  if (command === "/start" && arg?.startsWith("ref_")) {
    await telegramRequest("sendMessage", {
      chat_id: chatId,
      text: appUrl
        ? `Create your account, then this referral will be waiting: ${appUrl}/r/${arg.slice(4)}`
        : `Referral code: ${arg.slice(4)}. Enter it when you publish your profile.`,
    });
    return;
  }
  if (command === "/link" && arg) {
    const linkedResult = await consumeLinkCode(arg, fromId, message?.from?.username ?? null);
    await telegramRequest("sendMessage", {
      chat_id: chatId,
      text: linkedResult.ok ? "Telegram is linked to your GODS CONNECT account." : linkedResult.error,
    });
    return;
  }
  if (command === "/referral" && linked) {
    const { referralStats } = await import("./repo.server.ts");
    const stats = await referralStats(linked);
    const deep = `https://t.me/AiConnectsBot?start=ref_${stats.code}`;
    await telegramRequest("sendMessage", {
      chat_id: chatId,
      text: `Your link: ${deep}\nClicks are counted. A reward, if the operator set one, is added only after the invited adult publishes an approved profile. You cannot refer yourself.`,
    });
    return;
  }
  if (command === "/premium" && linked) {
    await telegramRequest("sendMessage", {
      chat_id: chatId,
      text: `${lines["/premium"]} Checkout stays inside Telegram Stars from the Premium screen. You are linked${message?.from?.username ? ` as @${message.from.username}` : ""}.`,
    });
    return;
  }
  if (command === "/support" && linked && arg) {
    await createTicket(linked, "Telegram support", text.slice(0, 2000));
    await telegramRequest("sendMessage", { chat_id: chatId, text: "Support request saved. A person will review it. This chat is not a live agent." });
    return;
  }
  const reply = lines[command] ?? "Use /help to see commands. GODS CONNECT will not message you unless you start the bot or opt in.";
  await telegramRequest("sendMessage", { chat_id: chatId, text: reply });
}
