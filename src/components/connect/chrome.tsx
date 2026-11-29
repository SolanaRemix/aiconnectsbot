import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Bell, Compass, Gem, Heart, House, MessageCircle, Settings, Sparkles, UserRound } from "lucide-react";
import { RedirectToSignIn, UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { getApp, recordPageView } from "@/lib/connect/api";
import type { AppSnapshot } from "@/lib/connect/domain";
import { cn } from "@/lib/cn";

const AppContext = createContext<{ snapshot: AppSnapshot | null; loading: boolean; error: string | null; reload: () => void } | null>(null);

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("App state is missing.");
  return value;
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const { user } = useCurrentUserState();
  const [snapshot, setSnapshot] = useState<AppSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(() => {
    if (!user) return;
    setLoading(true);
    getApp()
      .then((result) => {
        if (result.ok) {
          setSnapshot(result.data);
          setError(null);
        } else setError(result.error);
      })
      .catch(() => setError("Could not load your account."))
      .finally(() => setLoading(false));
  }, [user?.id]);

  useEffect(() => {
    reload();
  }, [reload]);

  return <AppContext.Provider value={{ snapshot, loading, error, reload }}>{children}</AppContext.Provider>;
}

export function btnClass(kind: "primary" | "ghost" | "danger" | "accent" = "primary") {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition disabled:opacity-50",
    kind === "primary" && "bg-primary text-bg hover:brightness-110",
    kind === "accent" && "bg-accent text-fg hover:brightness-110",
    kind === "ghost" && "border border-line bg-surface/70 text-fg hover:border-primary",
    kind === "danger" && "bg-danger text-fg",
  );
}

export function SiteHeader() {
  const { user, isPending } = useCurrentUserState();
  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="font-display text-lg tracking-wide text-fg">
          GODS <span className="text-primary">CONNECT</span>
        </Link>
        <nav className="hidden items-center gap-4 text-sm text-muted md:flex">
          <Link to="/how-it-works">How it works</Link>
          <Link to="/safety">Safety</Link>
          <Link to="/membership">Membership</Link>
          <Link to="/faq">FAQ</Link>
        </nav>
        <div className="flex items-center gap-2">
          {isPending ? <div className="h-11 w-24 rounded-full bg-surface" /> : null}
          {!isPending && user ? (
            <Link to="/app" className={btnClass()}>Open app</Link>
          ) : null}
          {!isPending && !user ? (
            <Link to="/login" className={btnClass()}>Sign in</Link>
          ) : null}
        </div>
      </div>
      <nav className="mx-auto flex max-w-6xl gap-4 overflow-x-auto px-4 pb-3 text-sm text-muted md:hidden">
        <Link to="/how-it-works" className="shrink-0">How it works</Link>
        <Link to="/safety" className="shrink-0">Safety</Link>
        <Link to="/membership" className="shrink-0">Membership</Link>
        <Link to="/faq" className="shrink-0">FAQ</Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-4 py-10 text-sm text-muted">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        <div>
          <p className="font-display text-base text-fg">GODS CONNECT AI</p>
          <p className="mt-1 text-primary">Meet beyond boundaries.</p>
          <p className="mt-2">Adults discovering dating, friendship, and language exchange. Policies need legal review before a public launch.</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/cookies">Cookies</Link>
          <Link to="/guidelines">Community guidelines</Link>
          <Link to="/refunds">Payments and refunds</Link>
          <Link to="/deletion">Account deletion</Link>
        </div>
        <div className="flex flex-col gap-2">
          <Link to="/international-dating">International dating</Link>
          <Link to="/global-friendships">Global friendships</Link>
          <Link to="/language-exchange">Language exchange</Link>
          <Link to="/ai-introductions">AI introductions</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/safety">Meeting safely</Link>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    recordPageView({ data: { path: pathname } }).catch(() => undefined);
  }, [pathname]);
  return (
    <div className="min-h-screen">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

const PRIMARY = [
  { to: "/app", label: "Home", icon: House, exact: true },
  { to: "/app/discover", label: "Discover", icon: Compass, exact: false },
  { to: "/app/matches", label: "Matches", icon: Heart, exact: false },
  { to: "/app/messages", label: "Messages", icon: MessageCircle, exact: false },
  { to: "/app/profile", label: "Profile", icon: UserRound, exact: false },
] as const;

const MORE = [
  { to: "/app/likes", label: "Likes", icon: Sparkles, exact: false },
  { to: "/app/notifications", label: "Notifications", icon: Bell, exact: false },
  { to: "/app/settings", label: "Settings", icon: Settings, exact: false },
  { to: "/app/premium", label: "Membership", icon: Gem, exact: false },
] as const;

const DESKTOP = [...PRIMARY, ...MORE];

export function AppFrame() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <div className="min-h-screen bg-bg" />;
  if (!user) return <RedirectToSignIn />;
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  );
}

function AppShell() {
  const { snapshot } = useApp();
  return (
    <div className="min-h-screen md:grid md:grid-cols-[220px_1fr]">
      <aside className="hidden border-r border-line md:flex md:flex-col md:gap-1 md:px-3 md:py-6">
        <Link to="/" className="mb-4 px-3 font-display text-lg">GODS <span className="text-primary">CONNECT</span></Link>
        {DESKTOP.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact }}
            className="flex min-h-11 items-center gap-2 rounded-2xl px-3 text-sm text-muted"
            activeProps={{ className: "flex min-h-11 items-center gap-2 rounded-2xl bg-surface px-3 text-sm text-primary" }}
          >
            <item.icon className="size-5" />
            {item.label}
            {item.to === "/app/notifications" && snapshot && snapshot.unreadNotifications > 0 ? <span className="ml-auto text-xs text-primary">{snapshot.unreadNotifications}</span> : null}
            {item.to === "/app/messages" && snapshot && snapshot.unreadMessages > 0 ? <span className="ml-auto text-xs text-primary">{snapshot.unreadMessages}</span> : null}
          </Link>
        ))}
      </aside>
      <div className="mx-auto w-full max-w-3xl px-4 pb-36 pt-4 md:pb-10">
        <ProfileGate />
      </div>
      <div className="fixed inset-x-0 bottom-16 z-20 flex gap-2 overflow-x-auto border-t border-line/70 bg-bg/95 px-3 py-2 backdrop-blur md:hidden">
        {MORE.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact }}
            className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-line px-3 text-xs text-muted"
            activeProps={{ className: "inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-primary px-3 text-xs text-primary" }}
          >
            <item.icon className="size-4" />
            {item.label}
          </Link>
        ))}
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-bg/95 px-1 py-1 backdrop-blur md:hidden">
        {PRIMARY.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact }}
            className="flex min-h-12 flex-col items-center justify-center text-xs text-muted"
            activeProps={{ className: "flex min-h-12 flex-col items-center justify-center text-xs text-primary" }}
          >
            <item.icon className="size-5" />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

function ProfileGate() {
  const { snapshot, loading, error } = useApp();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (loading) return <div className="glass h-40 animate-pulse rounded-card" />;
  if (error) return <p className="text-danger">{error}</p>;
  const ready = snapshot?.profile?.status === "active";
  const allowed = ["/app/onboarding", "/app/support", "/app/delete", "/app/privacy", "/app/settings"].some((path) => pathname.startsWith(path));
  if (!ready && !allowed) {
    return (
      <div className="glass rounded-card p-6">
        <h1 className="text-2xl">Finish your profile</h1>
        <p className="mt-2 text-muted">Discovery stays closed until you confirm you are an adult and publish a profile.</p>
        <Link to="/app/onboarding" className={`${btnClass()} mt-4`}>Continue</Link>
      </div>
    );
  }
  return <Outlet />;
}

export function Panel({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="glass rounded-card p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function AccountChip() {
  return (
    <div className="text-fg">
      <UserButton />
    </div>
  );
}
