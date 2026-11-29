import { useState } from "react";
import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { authClient, GROK_PROVIDERS, signIn } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { SiteFrame, btnClass } from "@/components/connect/chrome";

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({ meta: [{ title: "Sign in — GODS CONNECT AI" }] }),
});

function Login() {
  const { user, isPending } = useCurrentUserState();
  const [mode, setMode] = useState<"in" | "up">("up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (isPending) return <SiteFrame><main className="min-h-[50vh]" /></SiteFrame>;
  if (user) return <Navigate to="/app" />;

  return (
    <SiteFrame>
      <main className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-10">
        <div className="glass w-full space-y-4 rounded-card p-6">
          <h1 className="text-3xl">Enter GODS CONNECT</h1>
          <p className="text-sm text-muted">Google, X, or email. Email delivery for verification is not connected, so the password is stored hashed and ownership of the inbox is not proven yet.</p>
          <div className="grid gap-2">
            {GROK_PROVIDERS.map((provider) => (
              <button key={provider.providerId} type="button" className={btnClass("ghost")} onClick={() => signIn(provider.providerId, { callbackURL: "/app" })}>
                Continue with {provider.label}
              </button>
            ))}
          </div>
          <form
            className="space-y-3"
            onSubmit={async (event) => {
              event.preventDefault();
              setError(null);
              if (password.length < 10 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
                setError("Use at least 10 characters with a letter and a number.");
                return;
              }
              setPending(true);
              const result = mode === "up"
                ? await authClient.signUp.email({ email, password, name: name.trim() || email.split("@")[0] || "Member", callbackURL: "/app" })
                : await authClient.signIn.email({ email, password, callbackURL: "/app" });
              setPending(false);
              if (result.error) setError(result.error.message ?? "Could not sign in.");
              else window.location.assign("/app");
            }}
          >
            {mode === "up" ? <input className="w-full rounded-xl border border-line bg-bg px-3 py-3" placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} /> : null}
            <input className="w-full rounded-xl border border-line bg-bg px-3 py-3" type="email" required placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
            <input className="w-full rounded-xl border border-line bg-bg px-3 py-3" type="password" required placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} />
            {error ? <p className="text-sm text-danger">{error}</p> : null}
            <button className={btnClass()} type="submit" disabled={pending}>{mode === "up" ? "Create account" : "Sign in with email"}</button>
          </form>
          <button type="button" className="text-sm text-primary" onClick={() => setMode(mode === "up" ? "in" : "up")}>
            {mode === "up" ? "I already have an account" : "Create an account"}
          </button>
          <p className="text-xs text-muted">By continuing you agree to review the <Link to="/terms" className="text-primary">terms</Link> and <Link to="/privacy" className="text-primary">privacy policy</Link> before publishing a profile.</p>
        </div>
      </main>
    </SiteFrame>
  );
}
