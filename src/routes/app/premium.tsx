import { createFileRoute } from "@tanstack/react-router";
import { MembershipOffer } from "@/components/connect/membership-offer";

export const Route = createFileRoute("/app/premium")({
  component: () => <MembershipOffer productId="premium" />,
});
