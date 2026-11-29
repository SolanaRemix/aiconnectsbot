import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/connect/legal-page";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/deletion")({
  head: () => pageHead("/deletion"),
  component: () => <LegalPage id="deletion" />,
});
