import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/connect/legal-page";

export const Route = createFileRoute("/cookies")({ component: () => <LegalPage id="cookies" /> });
