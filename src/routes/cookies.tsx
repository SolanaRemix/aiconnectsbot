import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/connect/legal-page";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/cookies")({
  head: () => pageHead("/cookies"),
  component: () => <LegalPage id="cookies" />,
});
