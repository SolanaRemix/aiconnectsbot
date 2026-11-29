import type { ReactNode } from "react";
import { SiteFrame } from "./chrome";

export function StaticPage({ title, lede, children }: { title: string; lede: string; children: ReactNode }) {
  return (
    <SiteFrame>
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-12">
        <h1 className="text-4xl">{title}</h1>
        <p className="text-lg text-muted">{lede}</p>
        <div className="space-y-4 text-sm leading-6 text-fg/90">{children}</div>
      </main>
    </SiteFrame>
  );
}
