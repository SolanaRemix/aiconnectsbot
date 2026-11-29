import { createFileRoute } from "@tanstack/react-router";
import { Guide } from "@/components/connect/guide";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/ai-introductions")({
  head: () => pageHead("/ai-introductions"),
  component: () => <Guide path="/ai-introductions" />,
});
