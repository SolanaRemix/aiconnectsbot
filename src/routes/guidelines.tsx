import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/connect/legal-page";

export const Route = createFileRoute("/guidelines")({ component: () => <LegalPage id="guidelines" /> });
