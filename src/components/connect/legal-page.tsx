import { useEffect, useState } from "react";
import { getSite } from "@/lib/connect/api";
import { legalDocument, type LegalId } from "@/lib/connect/legal";
import { SiteFrame } from "./chrome";

export function LegalPage({ id }: { id: LegalId }) {
  const [copy, setCopy] = useState(() => legalDocument(id, { legalName: "", supportEmail: "", address: "" }));
  useEffect(() => {
    getSite().then((site) => {
      setCopy(legalDocument(id, { legalName: site.legalName, supportEmail: site.supportEmail, address: site.address }));
    }).catch(() => undefined);
  }, [id]);
  return (
    <SiteFrame>
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        <p className="rounded-card border border-warning/40 bg-warning/10 p-4 text-sm text-warning">{copy.banner}</p>
        <h1 className="text-4xl">{copy.title}</h1>
        {copy.sections.map((section) => (
          <section key={section.heading} className="space-y-2">
            <h2 className="text-2xl">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm leading-6 text-muted">{paragraph}</p>)}
          </section>
        ))}
      </main>
    </SiteFrame>
  );
}
