import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/connect/legal-page";

export const Route = createFileRoute("/refunds")({ component: () => <LegalPage id="refunds" /> });
