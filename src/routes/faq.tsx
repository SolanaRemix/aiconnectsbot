import { createFileRoute } from "@tanstack/react-router";
import { StaticPage } from "@/components/connect/static-page";
import { pageHead } from "@/lib/connect/seo";

const ITEMS = [
  ["Is the match score real?", "There is no public compatibility percentage. Order uses shared interests, languages, intentions, and general location."],
  ["Are the sample people real?", "No. Practice profiles are seeded so you can try the deck. They are labeled and cannot message you."],
  ["Does AI like people for me?", "No. AI only drafts text you approve. Matching works with AI turned off."],
  ["Can I pay on the website?", "Not in this version. Digital goods inside Telegram use Stars. Nothing is granted until Telegram confirms the payment."],
  ["Who can see my birthday?", "Nobody. Only your age is shown."],
];

export const Route = createFileRoute("/faq")({
  head: () => pageHead("/faq"),
  component: () => (
    <StaticPage title="FAQ" lede="Straight answers.">
      {ITEMS.map(([question, answer]) => (
        <details key={question} className="glass rounded-card p-4" open>
          <summary className="cursor-pointer font-semibold">{question}</summary>
          <p className="mt-2 text-muted">{answer}</p>
        </details>
      ))}
    </StaticPage>
  ),
});
