import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { appealDecision, prepareTelegramLink, saveMyProfile, verifyTelegramLink } from "@/lib/connect/api";
import { EXPECTED_BOT_USERNAME } from "@/lib/connect/telegram-bot";
import { AccountChip, btnClass, useApp } from "@/components/connect/chrome";

export const Route = createFileRoute("/app/settings")({ component: Settings });

function Settings() {
  const { snapshot, reload } = useApp();
  const profile = snapshot?.profile;
  const [code, setCode] = useState<string | null>(null);
  const [appeal, setAppeal] = useState("");
  useEffect(() => {
    const telegram = (window as Window & { Telegram?: { WebApp?: { ready: () => void; initData?: string } } }).Telegram?.WebApp;
    if (!telegram?.initData) return;
    telegram.ready();
    verifyTelegramLink({ data: { initData: telegram.initData } }).then((result) => {
      if (!result.ok) toast.error(result.error);
      else {
        toast.success("Telegram account linked.");
        reload();
      }
    });
  }, [reload]);
  return (
    <div className="space-y-4">
      <h1 className="text-4xl">Settings</h1>
      <AccountChip />
      <p className="text-sm text-muted">Existing bot: @{EXPECTED_BOT_USERNAME}. Bot API: {snapshot?.integrations.telegram ? "secrets present, not verified until Register succeeds" : "not configured — no webhook or Stars charge will be sent"}. AI: {snapshot?.integrations.ai ? "key present, not a verified reply" : "unavailable"}.</p>
      <p className="text-sm text-muted">Email: {snapshot?.emailVerified ? "the sign-in provider marked this address verified" : "not verified"}. {snapshot?.emailVerificationRequired ? "Publication requires a verified email." : "Publication is not gated on email verification until the operator turns that on and connects a mailer. No verified badge is shown."}</p>
      <p className="text-sm text-muted">Telegram link: {snapshot?.telegram.linked ? snapshot.telegram.label || "linked" : "not linked"}. Linking does not create a website session. Sign in with Google, X, or email, then link Telegram.</p>
      {profile ? (
        <div className="glass space-y-3 rounded-card p-4 text-sm">
          <Toggle label="Pause discovery" checked={profile.discoveryPaused} onChange={(discoveryPaused) => save({ discoveryPaused })} />
          <Toggle label="Hide my profile" checked={profile.profileHidden} onChange={(profileHidden) => save({ profileHidden })} />
          <Toggle label="Private browsing (Premium)" checked={profile.browsePrivately} onChange={(browsePrivately) => save({ browsePrivately })} />
          <Toggle label="Discovery reminders (stored only — not sent automatically)" checked={profile.discoveryReminders} onChange={(discoveryReminders) => save({ discoveryReminders })} />
          <Toggle label="Require a shared language (Premium)" checked={profile.requireSharedLanguage} onChange={(requireSharedLanguage) => save({ requireSharedLanguage })} />
        </div>
      ) : null}
      <button type="button" className={btnClass("ghost")} onClick={async () => {
        const result = await prepareTelegramLink();
        if (!result.ok) toast.error(result.error);
        else setCode(result.data);
      }}>Create a Telegram link code</button>
      {code ? <p className="text-sm">Send <strong>/link {code}</strong> to @{EXPECTED_BOT_USERNAME} within 15 minutes. The code binds that Telegram account to this signed-in user. Opening the Mini App does not sign you in by itself, because Telegram cannot mint a website session.</p> : null}
      <form className="space-y-2" onSubmit={async (event) => {
        event.preventDefault();
        const result = await appealDecision({ data: { note: appeal } });
        if (!result.ok) toast.error(result.error);
        else toast.success("Appeal sent to moderators.");
      }}>
        <textarea className="w-full rounded-xl border border-line bg-bg px-3 py-3" placeholder="Appeal a rejection or suspension" value={appeal} onChange={(event) => setAppeal(event.target.value)} />
        <button className={btnClass("ghost")} type="submit">Submit appeal</button>
      </form>
    </div>
  );

  async function save(data: Parameters<typeof saveMyProfile>[0]["data"]) {
    const result = await saveMyProfile({ data });
    if (!result.ok) toast.error(result.error);
    else reload();
  }
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex min-h-11 items-center justify-between gap-3">
      {label}
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}
