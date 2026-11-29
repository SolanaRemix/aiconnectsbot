import { createFileRoute } from "@tanstack/react-router";
import { AppFrame } from "@/components/connect/chrome";

export const Route = createFileRoute("/app")({ component: AppFrame });
