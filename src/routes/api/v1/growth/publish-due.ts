import { createFileRoute } from "@tanstack/react-router";
import { safeEqual } from "@/lib/connect/telegram";

export const Route = createFileRoute("/api/v1/growth/publish-due")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env.CRON_SECRET?.trim() ?? "";
        if (!secret) return Response.json({ ok: false, error: "Scheduled publishing is not configured." }, { status: 503 });
        const header = request.headers.get("x-cron-secret") ?? "";
        if (!safeEqual(header, secret)) return Response.json({ ok: false }, { status: 401 });
        const { releaseDuePosts } = await import("@/lib/connect/growth.server.ts");
        const result = await releaseDuePosts("cron");
        return Response.json({ ok: true, ...result });
      },
    },
  },
});
