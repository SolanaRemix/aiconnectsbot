import { createFileRoute } from "@tanstack/react-router";
import { StaticPage } from "@/components/connect/static-page";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/safety")({
  head: () => pageHead("/safety"),
  component: () => (
    <StaticPage title="Meeting safely" lede="A profile is not a background check.">
      <p>Meet in a public place the first time. Tell a friend where you are going and when you expect to leave. Use your own transport. Do not send money, gift cards, or crypto.</p>
      <p>A video call first is reasonable. Leave if the person pressures you, refuses to respect a boundary, or does not match the profile.</p>
      <p>Report harassment, impersonation, scams, and anyone who may be under 18. An under-18 report hides that profile until a person reviews it. There is no verified badge in this version because no identity provider is connected.</p>
    </StaticPage>
  ),
});
