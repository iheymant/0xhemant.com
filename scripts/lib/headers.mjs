import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { themeScript } from "./head.mjs";

export function writeHeaders() {
  const code = themeScript.replace(/^<script>|<\/script>$/g, "");
  const hash = createHash("sha256").update(code).digest("base64");
  const headers = [
    `Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-${hash}'; img-src 'self' data:; connect-src 'self' https://api.github.com https://raw.githubusercontent.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`,
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy: strict-origin-when-cross-origin",
    "X-Frame-Options: DENY",
    "Permissions-Policy: camera=(), microphone=(), geolocation=()",
  ];
  writeFileSync("_headers", `/*\n${headers.map((header) => `  ${header}`).join("\n")}\n\n/assets/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
}
