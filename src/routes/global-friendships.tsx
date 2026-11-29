import { createFileRoute } from "@tanstack/react-router";
import { Guide } from "@/components/connect/guide";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/global-friendships")({
  head: () => pageHead("/global-friendships"),
  component: () => <Guide path="/global-friendships" />,
});
