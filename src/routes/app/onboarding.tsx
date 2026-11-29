import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/connect/onboarding";

export const Route = createFileRoute("/app/onboarding")({ component: Onboarding });
