import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/connect/legal-page";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("/privacy"),
  component: () => <LegalPage id="privacy" />,
});
