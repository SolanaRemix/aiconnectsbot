import { createFileRoute } from "@tanstack/react-router";
import { Guide } from "@/components/connect/guide";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/language-exchange")({
  head: () => pageHead("/language-exchange"),
  component: () => <Guide path="/language-exchange" />,
});
