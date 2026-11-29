import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/connect/legal-page";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("/terms"),
  component: () => <LegalPage id="terms" />,
});
