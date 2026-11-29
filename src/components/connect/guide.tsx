import { Link } from "@tanstack/react-router";
import { pageJsonLd, seoPage } from "@/lib/connect/seo";
import { SiteFrame, btnClass } from "./chrome";

export function Guide({ path }: { path: string }) {
  const page = seoPage(path);
  if (!page?.h1) return null;
  const jsonLd = pageJsonLd(path);
  return (
    <SiteFrame>
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        {jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /> : null}
        <p className="text-sm font-semibold tracking-wide text-primary">GODS CONNECT AI</p>
        <h1 className="text-4xl leading-tight md:text-5xl">{page.h1}</h1>
        <p className="text-lg text-muted">{page.lede}</p>
        {(page.sections ?? []).map((section) => (
          <section key={section.heading} className="glass space-y-3 rounded-card p-5">
            <h2 className="text-2xl">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-6 text-muted">{paragraph}</p>
            ))}
          </section>
        ))}
        <div className="flex flex-wrap gap-2">
          {(page.links ?? []).map((item) => (
            <a key={item.to} href={item.to} className={btnClass("ghost")}>{item.label}</a>
          ))}
          <Link to="/login" className={btnClass()}>Create your profile</Link>
        </div>
      </main>
    </SiteFrame>
  );
}
