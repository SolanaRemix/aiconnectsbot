import { createFileRoute } from "@tanstack/react-router";
import { StaticPage } from "@/components/connect/static-page";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead("/about"),
  component: () => (
    <StaticPage title="About" lede="Built for people who actually want to talk.">
      <p>GODS CONNECT AI is for international communities, expats, and adults curious about other cultures. English is the first language. The profile model already stores multiple languages so more interface languages can be added later.</p>
      <p>The operator's legal name, address, and support email appear here after they are saved in the admin settings. Until then, do not treat this site as a launched company.</p>
    </StaticPage>
  ),
});
