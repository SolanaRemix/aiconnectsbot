import { createFileRoute } from "@tanstack/react-router";
import { StaticPage } from "@/components/connect/static-page";
import { pageHead } from "@/lib/connect/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () => pageHead("/how-it-works"),
  component: () => (
    <StaticPage title="How it works" lede="Three steps. No fake likes from the product.">
      <p>1. Confirm you are 18 or older and publish a profile with a photo, an introduction, interests, languages, and what you are here for.</p>
      <p>2. Discover shows only eligible people: adults, compatible preferences, not blocked, not hidden, and approved. Practice cards are labeled and never message you.</p>
      <p>3. When two people like each other, one match and one conversation open. Either person can unmatch, block, or report.</p>
    </StaticPage>
  ),
});
