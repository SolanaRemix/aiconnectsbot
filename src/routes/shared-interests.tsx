import { createFileRoute } from "@tanstack/react-router";
import { Guide } from "@/components/connect/guide";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/shared-interests")({
  head: () => pageHead("/shared-interests"),
  component: () => <Guide path="/shared-interests" />,
});
