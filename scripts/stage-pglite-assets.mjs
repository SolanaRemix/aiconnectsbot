import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

// Nitro inlines @electric-sql/pglite but the runtime still loads
// pglite.data / pglite.wasm / initdb.wasm beside the bundled file.
// Without them, `vite preview` dies before the first request.
const dist = join(process.cwd(), "node_modules/@electric-sql/pglite/dist");
const dest = join(process.cwd(), ".vercel/output/functions/__server.func/_libs");
if (!existsSync(dest)) {
  console.error("[pglite] server bundle directory is missing; build first");
  process.exit(1);
}
for (const name of ["pglite.data", "pglite.wasm", "initdb.wasm"]) {
  const from = join(dist, name);
  if (!existsSync(from)) {
    console.error(`[pglite] missing ${from}`);
    process.exit(1);
  }
  copyFileSync(from, join(dest, name));
}
console.log("[pglite] staged data and wasm next to the server bundle");
