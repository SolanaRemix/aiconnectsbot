import { createFileRoute } from "@tanstack/react-router";
import { Guide } from "@/components/connect/guide";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/meet-worldwide")({
  head: () => pageHead("/meet-worldwide"),
  component: () => <Guide path="/meet-worldwide" />,
});
