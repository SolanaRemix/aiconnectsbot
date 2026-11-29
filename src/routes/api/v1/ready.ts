import { createFileRoute } from "@tanstack/react-router";
import { dbSource, getSql } from "@/lib/db";

export const Route = createFileRoute("/api/v1/ready")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const sql = await getSql();
          await sql`select 1 as ok`;
          return Response.json({ ok: true, database: dbSource === "neon" ? "postgres" : "preview" });
        } catch {
          return Response.json({ ok: false }, { status: 503 });
        }
      },
    },
  },
});
