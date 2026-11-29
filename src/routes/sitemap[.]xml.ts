import { createFileRoute } from "@tanstack/react-router";
import { publicIndexPaths } from "@/lib/connect/seo";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${publicIndexPaths().map((path) => `<url><loc>${origin}${path === "/" ? "" : path}</loc></url>`).join("")}</urlset>`;
        return new Response(body, { headers: { "content-type": "application/xml" } });
      },
    },
  },
});
