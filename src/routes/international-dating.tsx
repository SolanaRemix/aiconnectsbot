import { createFileRoute } from "@tanstack/react-router";
import { Guide } from "@/components/connect/guide";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/international-dating")({
  head: () => pageHead("/international-dating"),
  component: () => <Guide path="/international-dating" />,
});
